import type { Profile } from '../../concert/engine.ts';
import { dayOf, dueDay, STEPS } from '../../concert/memory.ts';
import { actors, bi, type Actor, type Label, type Lesson } from '../../concert/schema.ts';
import { canSay, isActor, linesOf } from '../../concert/tale.ts';
import type { Topic, Unit } from '../course.ts';
import { formsIn, lookup, type Forms } from '../dictionary.ts';
import { isStudied, level } from '../study.ts';
import { hundreds, wordsOf, type Theme } from '../themes/index.ts';
import { often } from '../themes/often.ts';
import { courseWords, type Clear, type KnownWord } from '../vocabulary.ts';
import { wordsIn } from '../word-lesson.ts';

/** Where the learner is with a word. It sleeps until a lesson or the learner wakes it. */
export type Stage = 'asleep' | 'fresh' | 'due' | 'known';
export type AlbumWord = KnownWord & {
  stage: Stage;
  /** From 0, never answered, to 5. */
  level: number;
};
/** `n`: its place on the path. The words that only a theme has are no unit of the path. */
export type AlbumUnit = { unit: Unit; n?: number; words: AlbumWord[] };
export const filters = ['all', 'fresh', 'due', 'known'] as const;
export type Filter = (typeof filters)[number];
export const LEVELS = STEPS.length;
/** What a card is called on the page, so that the one in the middle can be found. */
export const cardId = (name: string) => 'card-' + name;

/** Every word of the course, unit by unit, and what the learner knows about it. */
export function album(topics: Topic[], p: Profile, now: number, clear?: Clear): AlbumUnit[] {
  const words = courseWords(topics, clear).map((w): AlbumWord => {
    const known = level(p, w.name);
    const stage = !isStudied(w, p)
      ? 'asleep'
      : !known
        ? 'fresh'
        : dueDay(p, w.name, now) === undefined
          ? 'known'
          : 'due';
    return { ...w, level: known, stage };
  });
  return topics
    .flatMap((t) => t.units)
    .map((unit, i) => ({
      unit,
      ...(unit.lessons.length && { n: i + 1 }),
      words: words.filter((w) => w.unit === unit),
    }))
    .filter((u) => u.words.length);
}

/**
 * The words of one kind. Units without any are left out. Words that only a theme has are shown once
 * somebody has added them: until then they wait in their theme.
 */
export const shelves = (units: AlbumUnit[], filter: Filter) =>
  units
    .map((u) => ({
      ...u,
      words: u.words.filter((w) =>
        filter === 'all' ? u.n !== undefined || w.stage !== 'asleep' : w.stage === filter
      ),
    }))
    .filter((u) => u.words.length);

/**
 * What a shelf shows at first. Somebody who has added a thousand words wants to see the units too,
 * so a part shows a few of its words. `whole`: the parts that the learner has opened.
 */
export const firstOf = ({ unit, n, words }: AlbumUnit, few: number, whole: string[]) =>
  n !== undefined || whole.includes(unit.id) || words.length <= few + 2
    ? words
    : words.slice(0, few);

const flat = new WeakMap<AlbumUnit[], AlbumWord[]>();
/** All words of the album. It is one and the same list, as long as nothing in them changes. */
export function allWords(units: AlbumUnit[]): AlbumWord[] {
  const words = flat.get(units) ?? units.flatMap((u) => u.words);
  flat.set(units, words);
  return words;
}

/** The words of a theme, how many of them are learned, and how many are in the memory already. */
export function themeOf(theme: Theme, units: AlbumUnit[]) {
  const words = wordsOf(theme, allWords(units));
  const studied = words.filter((w) => w.stage !== 'asleep');
  return { words, studied: studied.length, known: studied.filter((w) => w.level).length };
}

/** The first of the hundreds that still has words to add. When there is none, the last one. */
export function hundredAt(units: AlbumUnit[]) {
  const at = hundreds.findIndex((t) => themeOf(t, units).words.some((w) => w.stage === 'asleep'));
  return at < 0 ? hundreds.length - 1 : at;
}

const places = new Map(often.map((pl, i) => [pl, i]));
/** Its place among the most used words. All those that are not there stand behind them. */
const placeOf = ({ pl }: { pl: string }) => places.get(pl) ?? often.length;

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

/** What a word can be found by. */
type Entry = { name: string; meanings: string[]; forms: { form: string; bare: string }[] };
const entries = new WeakMap<Record<string, Forms>, Map<string, Entry>>();
/** There are thousands of words with dozens of forms, so each of them is read only once. */
function entryOf(word: AlbumWord, forms: Record<string, Forms>): Entry {
  const known = entries.get(forms) ?? new Map<string, Entry>();
  entries.set(forms, known);
  const entry = known.get(word.pl) ?? {
    name: bare(word.pl),
    meanings: [word.ru, word.en, ...(word.expansion ? [word.expansion] : [])].map(bare),
    forms: [word.pl, word.pair]
      .flatMap((name) => (name ? [name, ...(forms[name] ? formsIn(forms[name]) : [])] : []))
      .map((form) => ({ form, bare: bare(form) })),
  };
  known.set(word.pl, entry);
  return entry;
}

/** Finds a word by the word itself, by any form of it or of its partner, and by a translation. */
export function search(units: AlbumUnit[], forms: Record<string, Forms>) {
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
    return allWords(units)
      .flatMap((word) => {
        const found = match(entryOf(word, forms), query);
        return found ? [{ word, ...found }] : [];
      })
      .sort((a, b) => a.rank - b.rank || placeOf(a.word) - placeOf(b.word))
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
  if (p.study?.[w.pl] === false) return bi('Снято с изучения', 'You’ve taken it off your list');
  if (w.stage === 'asleep')
    return w.lesson
      ? bi('Проснётся, когда встретится в уроке', 'Wakes up when you meet it in a lesson')
      : bi('Пока не изучается', 'Not on your list yet');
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

const urgency: Stage[] = ['due', 'fresh', 'known', 'asleep'];
/**
 * The words of a word lesson, the ones that cannot wait first. Before the first lesson of the course
 * they are the ones that will wake up first.
 */
export function batchOf(lesson: Lesson, units: AlbumUnit[]): AlbumWord[] {
  const words = units.flatMap((u) => u.words);
  if (words.every((w) => w.stage === 'asleep') && !lesson.tasks.length) return words.slice(0, 5);
  const rank = (w: AlbumWord) => urgency.indexOf(w.stage);
  return wordsIn(lesson, words).sort((a, b) => rank(a) - rank(b));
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

/** One word, though it has a hyphen: the line must not end in the middle of it. */
export const SOON = 'вот-\u2060вот';

/** What the next words are: some that slip away, new ones, old friends, or all asleep. */
export function nextUp(words: AlbumWord[]): { title: Label; note?: Label; action: Label } {
  const count = (stage: Stage) => words.filter((w) => w.stage === stage).length;
  const [due, fresh] = [count('due'), count('fresh')];
  if (count('asleep'))
    return {
      title: bi('Все слова ещё спят', 'All the words are asleep'),
      note: bi(
        'Их разбудит первый урок. Или начни с темы ниже.',
        'The first lesson will wake them. Or start with a theme below.'
      ),
      action: bi('К первому уроку', 'To the first lesson'),
    };
  if (due)
    return {
      title: bi(
        counted(due, 'слово', 'слова', 'слов') +
          ` ${SOON} ` +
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

/** The place of a word in its unit or in the theme one looks at, and the words beside it. */
export function neighbours(units: AlbumUnit[], pl: string, theme?: string[]) {
  const unit = units.find((u) => u.words.some((w) => w.pl === pl))!;
  const words = theme?.includes(pl) ? theme : unit.words.map((w) => w.pl);
  const i = words.indexOf(pl);
  return {
    n: i + 1,
    of: words.length,
    ...(i > 0 && { before: words[i - 1] }),
    ...(i + 1 < words.length && { next: words[i + 1] }),
  };
}

/**
 * Who says each of the sentences: somebody else every time. The voice has to fit the verbs, and
 * nobody talks about himself by name. `first` is known when the first one comes from a story.
 */
export function tellers(texts: string[], n: number, first?: Actor): Actor[] {
  const cast = Object.keys(actors) as Actor[];
  const picked: Actor[] = [];
  for (const text of texts) {
    const fits = (actor: Actor) => canSay(actor, text);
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
    for (const [who, line] of lesson.tasks.flatMap(linesOf))
      if (lesson.once && line.includes(sentence))
        return { lesson, ...(isActor(who) && { actor: who }) };
}

/**
 * Leads from any form in a lesson to the word that has a page. When a form belongs to two words, the
 * one that a unit teaches comes first, and then the one that is used more.
 */
export function wordFinder(topics: Topic[]) {
  const wordsIn = (t: Topic) => t.units.flatMap((u) => u.vocabulary ?? []);
  const words = [
    ...topics.filter((t) => !t.later).flatMap(wordsIn),
    ...topics
      .filter((t) => t.later)
      .flatMap(wordsIn)
      .sort((a, b) => placeOf(a) - placeOf(b)),
  ];
  const find = lookup(words, Object.assign({}, ...topics.map((t) => t.forms)));
  const withPage = new Set(
    topics.flatMap((t) =>
      t.later
        ? t.units.flatMap((u) => (u.vocabulary ?? []).map((w) => w.pl))
        : Object.keys(t.pages ?? {})
    )
  );
  return (text: string) => {
    const name = find(text);
    return name && withPage.has(name) ? name : undefined;
  };
}
