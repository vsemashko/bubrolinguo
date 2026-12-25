import type { Profile } from '../../concert/engine.ts';
import { tied } from '../../concert/finish/finish-facts.ts';
import { dayOf, dueDay, STEPS } from '../../concert/memory.ts';
import { blocked } from '../../concert/pause.ts';
import { actors, bi, type Actor, type Label, type Lesson } from '../../concert/schema.ts';
import { finished, type Topic, type Unit } from '../course.ts';
import { formsIn, lookup, type Forms } from '../dictionary.ts';
import { courseWords, level, type Clear, type KnownWord } from '../vocabulary.ts';

/** Where the learner is with a word. It sleeps until its unit begins. */
export type Stage = 'asleep' | 'fresh' | 'due' | 'known';
export type AlbumWord = KnownWord & {
  stage: Stage;
  /** From 0, never answered, to 5. */
  level: number;
};
export type AlbumUnit = { unit: Unit; n: number; words: AlbumWord[] };
export const filters = ['all', 'fresh', 'due', 'known'] as const;
export type Filter = (typeof filters)[number];
export const LEVELS = STEPS.length;
/** What a card is called on the page, so that the one in the middle can be found. */
export const cardId = (name: string) => 'card-' + name;

/** Every word of the course, unit by unit, and what the learner knows about it. */
export function album(topics: Topic[], p: Profile, now: number, clear?: Clear): AlbumUnit[] {
  const words = courseWords(topics, clear).map((w): AlbumWord => {
    const known = level(p, w.name);
    const stage = known
      ? dueDay(p, w.name, now) === undefined
        ? 'known'
        : 'due'
      : finished(w.unit, p).length
        ? 'fresh'
        : 'asleep';
    return { ...w, level: known, stage };
  });
  return topics
    .flatMap((t) => t.units)
    .map((unit, i) => ({ unit, n: i + 1, words: words.filter((w) => w.unit === unit) }))
    .filter((u) => u.words.length);
}

/** The words of one kind. Units without any are left out. */
export const shelves = (units: AlbumUnit[], filter: Filter) =>
  units
    .map((u) => ({ ...u, words: u.words.filter((w) => filter === 'all' || w.stage === filter) }))
    .filter((u) => u.words.length);

/** How people type when they are in a hurry: no capitals, no marks above and below the letters. */
const bare = (text: string) =>
  text
    .toLocaleLowerCase('pl')
    .replaceAll('ł', 'l')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
const starts = (text: string, query: string) => (' ' + text).includes(' ' + query);

/** A word that was found. `form` is the form the learner has typed, if it is not the basic one. */
export type Found = AlbumWord & { form?: string };

/** Finds a word by the word itself, by any form of it or of its partner, and by a translation. */
export function search(units: AlbumUnit[], forms: Record<string, Forms>) {
  const index = units
    .flatMap((u) => u.words)
    .map((word) => ({
      word,
      name: bare(word.pl),
      meanings: [word.ru, word.en].map(bare),
      forms: [word.pl, word.pair]
        .flatMap((name) => (name ? [name, ...(forms[name] ? formsIn(forms[name]) : [])] : []))
        .map((form) => ({ form, bare: bare(form) })),
    }));
  type Entry = (typeof index)[number];
  function match({ name, meanings, forms }: Entry, query: string) {
    if (name === query) return { rank: 0 };
    const whole = forms.find((f) => f.bare === query);
    if (whole) return { rank: 1, form: whole.form };
    if (meanings.includes(query)) return { rank: 1 };
    if (name.startsWith(query)) return { rank: 2 };
    if (starts(name, query)) return { rank: 3 };
    if (meanings.some((m) => starts(m, query))) return { rank: 4 };
    const begun = forms.find((f) => f.bare.startsWith(query));
    return begun && { rank: 5, form: begun.form };
  }
  return (text: string): Found[] => {
    const query = bare(text);
    if (!query) return [];
    return index
      .flatMap((entry) => {
        const found = match(entry, query);
        return found ? [{ word: entry.word, ...found }] : [];
      })
      .sort((a, b) => a.rank - b.rank)
      .map(({ word, form }) => ({ ...word, form }));
  };
}

/** The Russian noun follows the number: 1 слово, 2 слова, 5 слов. */
export function agree(n: number, one: string, few: string, many: string) {
  const [last, two] = [n % 10, n % 100];
  if (two > 10 && two < 20) return many;
  return last === 1 ? one : last > 1 && last < 5 ? few : many;
}
/** With a space that never ends a line. */
export const counted = (n: number, one: string, few: string, many: string) =>
  n + '\u00a0' + agree(n, one, few, many);

/** How well a word is known, from 0 to 5. */
export const strengths: Label[] = [
  bi('Новое слово', 'New word'),
  bi('Первое знакомство', 'Just met'),
  bi('Запоминается', 'Sinking in'),
  bi('Уже в памяти', 'You know it'),
  bi('Держится крепко', 'You know it well'),
  bi('Не забудется', 'It’s yours for good'),
];

/** When a word returns by itself. */
export function comesBack(w: AlbumWord, p: Profile, now: number): Label {
  if (w.stage === 'asleep')
    return bi('Проснётся, когда начнёшь его раздел', 'Wakes up when you start its unit');
  if (w.stage === 'fresh') return bi('Ещё не в памяти', 'Not in your memory yet');
  if (w.stage === 'due') return bi('Пора вспомнить', 'Time to recall it');
  const days = p.memory![w.name].due - dayOf(now);
  if (days === 1) return bi('Вспомним завтра', 'Coming back tomorrow');
  if (days === 7) return bi('Вспомним через неделю', 'Coming back in a week');
  return bi(
    'Вспомним через ' + counted(days, 'день', 'дня', 'дней'),
    'Coming back in ' + counted(days, 'day', 'days', 'days')
  );
}

/**
 * The words of a word lesson, the ones that cannot wait first. Before the first lesson of the course
 * they are the ones that will wake up first.
 */
export function batchOf(lesson: Lesson, units: AlbumUnit[]): AlbumWord[] {
  const words = units.flatMap((u) => u.words);
  if (words.every((w) => w.stage === 'asleep')) return words.slice(0, 5);
  return lesson.tasks
    .flatMap((t) => (t.kind === 'pairs' ? t.pairs : []))
    .flatMap(([pl]) => words.find((w) => w.pl === pl) ?? []);
}

/**
 * Which cards of a grid take two places, so that no row ends with a hole. One of them begins a row,
 * and there are two in a row only when nothing else can fill it.
 */
export function doubles(cards: number, columns: number): boolean[] {
  let twos = Math.min(cards, (columns - (cards % columns)) % columns);
  let ones = cards - twos;
  const places: boolean[] = [];
  while (places.length < cards) {
    const enough = ones >= twos * (columns - 2);
    const first = Math.min(twos, enough ? 1 : Math.floor(columns / 2));
    const rest = Math.min(ones, columns - 2 * first);
    places.push(...Array(first).fill(true), ...Array(rest).fill(false));
    twos -= first;
    ones -= rest;
  }
  return places;
}

/** What the next words are: some that slip away, new ones, old friends, or all asleep. */
export function nextUp(words: AlbumWord[]): { title: Label; note?: Label; action: Label } {
  const count = (stage: Stage) => words.filter((w) => w.stage === stage).length;
  const [due, fresh] = [count('due'), count('fresh')];
  if (count('asleep'))
    return {
      title: bi('Все слова ещё спят', 'All the words are asleep'),
      note: bi('Их разбудит первый урок.', 'The first lesson will wake them.'),
      action: bi('К первому уроку', 'To the first lesson'),
    };
  if (due)
    return {
      title: bi(
        counted(due, 'слово', 'слова', 'слов') +
          ' вот-вот ' +
          agree(due, 'забудется', 'забудутся', 'забудутся'),
        counted(due, 'word is', 'words are', 'words are') + ' about to slip away'
      ),
      ...(fresh && {
        note: bi(
          'И ещё ' + counted(fresh, 'новое', 'новых', 'новых') + ' на закуску.',
          'Plus ' + fresh + ' new for dessert.'
        ),
      }),
      action: bi(
        'Вспомнить ' + counted(due, 'слово', 'слова', 'слов'),
        'Recall ' + counted(due, 'word', 'words', 'words')
      ),
    };
  if (fresh)
    return {
      title: bi('Новые слова на сегодня', 'New words for today'),
      note: bi('Увидеть, услышать, вспомнить.', 'See them, hear them, recall them.'),
      action: bi(
        'Учить ' + counted(fresh, 'новое слово', 'новых слова', 'новых слов'),
        'Learn ' + counted(fresh, 'new word', 'new words', 'new words')
      ),
    };
  const all = words.length;
  return {
    title: bi('Давно не виделись', 'Long time no see'),
    note: bi('Эти слова уже в памяти. Освежим?', 'You know these words. A quick refresh?'),
    action: bi(
      'Освежить ' + counted(all, 'слово', 'слова', 'слов'),
      'Refresh ' + counted(all, 'word', 'words', 'words')
    ),
  };
}

/** The place of a word in its unit, and the words beside it. */
export function neighbours(units: AlbumUnit[], pl: string) {
  const { words } = units.find((u) => u.words.some((w) => w.pl === pl))!;
  const i = words.findIndex((w) => w.pl === pl);
  return {
    n: i + 1,
    of: words.length,
    ...(i > 0 && { before: words[i - 1].pl }),
    ...(i + 1 < words.length && { next: words[i + 1].pl }),
  };
}

/** A short lesson about one word: in a picture or a sentence, by ear, from three, from memory. */
export function wordTraining(w: KnownWord, { paused }: Pick<Profile, 'paused'>): Lesson {
  const { look, meaning, ear, pick, card } = w.tasks;
  return {
    id: 'word.' + w.pl,
    kind: 'words',
    actor: 'szarlotka',
    title: w.pl,
    goal: bi('Четыре упражнения с одним словом.', 'Four exercises with one word.'),
    tasks: [look ?? meaning, ear, pick, card].filter((t) => !blocked(t, 'words', paused)),
  };
}

const names: Record<Actor, RegExp> = {
  teodor: /teodor/i,
  karolina: /karolin/i,
  rudek: /rudek|rudk/i,
  professor: /profesor|żubrowsk/i,
  szarlotka: /szarlot/i,
  bociana: /bocian/i,
  dzejson: /dzejson/i,
};
const men: Actor[] = ['teodor', 'rudek', 'professor', 'dzejson'];
/** "Utknąłem", "jestem zajęty". The other pattern is for "utknęłam" and "jestem zajęta". */
const his = /\p{L}łem(?!\p{L})|jestem \*?\p{L}+[yi](?!\p{L})/u;
const hers = /\p{L}łam(?!\p{L})|jestem \*?\p{L}+a(?!\p{L})/u;

/**
 * Who says each of the sentences: somebody else every time. The voice has to fit the verbs, and
 * nobody talks about himself by name. `first` is known when the first one comes from a story.
 */
export function tellers(texts: string[], n: number, first?: Actor): Actor[] {
  const cast = Object.keys(actors) as Actor[];
  const picked: Actor[] = [];
  for (const text of texts) {
    const fits = (actor: Actor) =>
      !names[actor].test(text) && !(men.includes(actor) ? hers : his).test(text);
    const free = cast.filter((actor) => fits(actor) && !picked.includes(actor));
    const all = free.length ? free : cast.filter(fits);
    picked.push((!picked.length && first) || all[n % all.length]);
  }
  return picked;
}

/** The story or the broadcast in which the sentence of a word was said, and by whom. */
export function origin({ unit, example }: KnownWord) {
  const sentence = example.replaceAll('*', '');
  for (const lesson of unit.lessons)
    for (const [actor, line] of lesson.tasks.flatMap((t) => t.lines ?? []))
      if (lesson.once && line.includes(sentence)) return { lesson, actor };
}

/** Leads from any form in a lesson to the word that has a page. */
export function wordFinder(topics: Topic[]) {
  const words = topics.flatMap((t) => t.units).flatMap((u) => u.vocabulary ?? []);
  const find = lookup(words, Object.assign({}, ...topics.map((t) => t.forms)));
  const withPage = new Set(topics.flatMap((t) => Object.keys(t.pages ?? {})));
  return (text: string) => {
    const name = find(text);
    return name && withPage.has(name) ? name : undefined;
  };
}

/** Whole sentences: a short word stays with the next one, and a dash with the one before it. */
export const prose = (text: string) => tied(text).replaceAll(' –', '\u00a0–');
