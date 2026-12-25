import type { Profile } from '../concert/engine.ts';
import { dueDay } from '../concert/memory.ts';
import { blocked } from '../concert/pause.ts';
import { bi, type Lesson, type Task } from '../concert/schema.ts';
import type { Words } from '../concert/words.ts';
import { finished, type Topic, type Unit } from './course.ts';
import type { Forms } from './dictionary.ts';

/** A word worth keeping, in its basic form. */
export type Word = {
  pl: string;
  ru: string;
  en: string;
  /** A sentence with the word between asterisks: 'Mam *suszarkę*!' */
  example: string;
  kind: 'noun' | 'verb' | 'other';
  /** The expression of the unit it belongs to, when that is written differently. */
  about?: string;
  /** Other answers to accept. */
  also?: string[];
  /** The same verb in the other aspect. */
  pair?: string;
  /** Words so close in meaning that they cannot stand beside it as a wrong answer. */
  like?: string[];
};
type Exercise = 'meaning' | 'ear' | 'pick' | 'card';
/**
 * The pictures one could take for the picture of this word. Nothing when it does not say by itself
 * which word it is.
 */
export type Clear = (word: string) => readonly string[] | undefined;
const none: Clear = () => undefined;
export type KnownWord = Word & {
  /** What the memory calls it. */
  name: string;
  unit: Unit;
  like: string[];
  /** A word is looked for among pictures only when its own one is clear. */
  tasks: Record<Exercise, Task> & { look?: Task };
};

export const WORDS = 'words';
const NEW = 5;
/** The rest of the lesson is for new words, however many old ones are waiting. */
const OLD = 3;
const places = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
];

const plain = (example: string) => example.replaceAll('*', '');

const close = (a: Word, b: Word) =>
  a.pl === b.pl || !!a.like?.includes(b.pl) || !!b.like?.includes(a.pl);

/** Two wrong answers of the same kind, from the same unit if it has enough of them. */
function others(word: Word, own: Word[], all: Word[]): Word[] {
  const fits = (list: Word[]) => list.filter((a) => a.kind === word.kind && !close(a, word));
  const near = fits(own);
  const pool = near.length > 2 ? near : fits(all);
  const i = own.indexOf(word);
  const first = pool[i % pool.length];
  const rest = pool.filter((a) => a !== first && !first.like?.includes(a.pl));
  return [first, rest[(i * 3 + 1) % rest.length]];
}

/** Four pictures of a unit, and only one of them can be the word. */
function gallery(word: Word, own: Word[], clear: Clear): Word[] | undefined {
  const doubles = clear(word.pl);
  const pool = own.filter((a) => !close(a, word) && !doubles?.includes(a.pl));
  if (!doubles || pool.length < 3) return;
  const from = own.indexOf(word) % pool.length;
  const four = [...pool.slice(from), ...pool.slice(0, from)].slice(0, 3);
  four.splice(word.pl.length % 4, 0, word);
  return four;
}

/** English has one word for both verbs of a pair, so a card has to say which one it wants. */
const wanted = (word: Word, forms?: Forms) =>
  word.pair && forms?.kind === 'verb'
    ? ' (' + (forms.aspect === 'perf' ? 'done once' : 'in progress or often') + ')'
    : '';

function exercises(
  word: Word,
  i: number,
  unit: Unit,
  all: Word[],
  forms: Topic['forms'],
  clear: Clear
): KnownWord['tasks'] {
  const { pl, ru, en, also = [], example } = word;
  const id = unit.id + 'w.' + pl + '.';
  const about = [word.about ?? pl];
  const three = [word, ...others(word, unit.vocabulary!, all)];
  // The right answer has no pattern, and it moves between the exercises of one word.
  const place = [...pl].reduce((n, c) => n * 31 + c.charCodeAt(0), i) % 3;
  /** The three words in one of three orders. The right one stands in another place in each. */
  const turned = (by: number) => places[(place + by) % 3];
  const translated = (by: number) => ({
    options: turned(by).map((n) => bi(three[n].ru, three[n].en)),
    correct: [turned(by).indexOf(0)],
  });
  const why = bi(pl + ' – ' + ru, pl + ': ' + en);
  const seen = bi('В примере: ' + plain(example), 'In a sentence: ' + plain(example));
  const four = gallery(word, unit.vocabulary!, clear);
  return {
    ...(four && {
      look: {
        id: id + 'look',
        kind: 'choice',
        prompt: bi('Где здесь „' + pl + '”?', 'Which one is „' + pl + '”?'),
        context: plain(example),
        noGloss: [example.split('*')[1]],
        options: four.map((w) => ({ shows: w.pl })),
        correct: [four.indexOf(word)],
        hint: bi('Пример рядом говорит, о чём это слово.', 'The sentence tells what it is about.'),
        why,
      },
    }),
    meaning: {
      id: id + 'meaning',
      kind: 'choice',
      prompt: bi('Что значит „' + pl + '”?', 'What does „' + pl + '” mean?'),
      context: plain(example),
      noGloss: [example.split('*')[1]],
      ...translated(0),
      hint: bi('Подумай, какой перевод подходит к примеру.', 'Which one fits the example?'),
      why,
    },
    ear: {
      id: id + 'ear',
      kind: 'choice',
      prompt: bi('Что это значит?', 'What does it mean?'),
      listen: pl,
      noGloss: [pl],
      ...translated(1),
      hint: seen,
      why,
    },
    pick: {
      id: id + 'pick',
      kind: 'choice',
      about,
      prompt: bi('Как это по-польски?', 'How do you say it in Polish?'),
      context: bi(ru, en),
      shows: pl,
      options: turned(2).map((n) => three[n].pl),
      correct: [turned(2).indexOf(0)],
      hint: bi('Начинается на „' + pl[0] + '”.', 'It starts with „' + pl[0] + '”.'),
      why: seen,
    },
    card: {
      id: id + 'card',
      kind: 'flash',
      about,
      prompt: bi(
        ru[0].toLocaleUpperCase('ru') + ru.slice(1),
        en[0].toUpperCase() + en.slice(1) + wanted(word, forms?.[pl])
      ),
      shows: pl,
      answers: [pl, ...also],
      hint: bi(
        'Начинается на „' + pl.slice(0, 2) + '…”',
        'It starts with „' + pl.slice(0, 2) + '…”'
      ),
      why: seen,
    },
  };
}

function describe(unit: Unit, all: Word[], forms: Topic['forms'], clear: Clear): KnownWord[] {
  return (unit.vocabulary ?? []).map((word, i) => {
    const like = all.filter((a) => a.like?.includes(word.pl) || word.like?.includes(a.pl));
    return {
      ...word,
      unit,
      name: word.about ?? word.pl,
      like: like.flatMap((a) => [a.pl, a.ru]),
      tasks: exercises(word, i, unit, all, forms, clear),
    };
  });
}

/** Every word of the course with its exercises. */
export function courseWords(topics: Topic[], clear = none): KnownWord[] {
  const all = topics.flatMap((t) => t.units).flatMap((u) => u.vocabulary ?? []);
  return topics.flatMap((t) => t.units.flatMap((u) => describe(u, all, t.forms, clear)));
}

/** From 0, never answered, to 5, which is asked about once in a month. */
export const level = ({ memory }: Pick<Profile, 'memory'>, name: string) =>
  memory?.[name] ? memory[name].step + 1 : 0;

/** The words of the units the learner has started, and those practised early in the dictionary. */
export const knownWords = (
  topics: Topic[],
  p: Pick<Profile, 'completed' | 'memory'>,
  clear = none
) => courseWords(topics, clear).filter((w) => finished(w.unit, p).length || level(p, w.name));

/** Translations of the basic forms, for a tap after the answer. */
export const lemmas = (topics: Topic[]): Words =>
  Object.fromEntries(courseWords(topics).map(({ pl, ru, en }) => [pl.toLowerCase(), [ru, en]]));

/** How many words are new and how many are due. */
export function wordCounts(topics: Topic[], p: Profile, now: number) {
  const words = knownWords(topics, p);
  return {
    all: words.length,
    fresh: words.filter((w) => !level(p, w.name)).length,
    due: words.filter((w) => dueDay(p, w.name, now) !== undefined).length,
  };
}

/**
 * Five words, new ones and those that are due: first in a sentence, in a picture or by ear, then
 * all in pairs, then in Polish. A new word is chosen from three, a familiar one is recalled.
 */
export function wordLesson(topics: Topic[], p: Profile, now: number, clear = none): Lesson {
  const words = knownWords(topics, p, clear);
  const day = (w: KnownWord) => p.memory?.[w.name]?.due ?? 0;
  const sooner = (a: KnownWord, b: KnownWord) => day(a) - day(b);
  const fresh = words.filter((w) => !level(p, w.name));
  const due = words.filter((w) => dueDay(p, w.name, now) !== undefined).sort(sooner);
  const later = words
    .filter((w) => level(p, w.name) && dueDay(p, w.name, now) === undefined)
    .sort(sooner);
  const batch = [...due.slice(0, OLD), ...fresh, ...due.slice(OLD), ...later].slice(0, NEW);
  const known = (w: KnownWord) => level(p, w.name) > 0;
  const best = batch.reduce<KnownWord | undefined>(
    (a, b) => (a && level(p, a.name) >= level(p, b.name) ? a : b),
    undefined
  );
  const heard = (w: KnownWord) => known(w) && !blocked(w.tasks.ear, 'words', p.paused);
  const opening = batch.filter((w) => w !== best);
  // Every other word is found among pictures, so that the translations are read as well.
  const drawn = opening.filter((w) => !heard(w) && w.tasks.look).filter((_, i) => i % 2 === 0);
  const first = opening.map(
    (w) => (drawn.includes(w) ? w.tasks.look : undefined) ?? w.tasks[heard(w) ? 'ear' : 'meaning']
  );
  const pairs: Task = {
    id: 'words.pairs',
    kind: 'pairs',
    prompt: bi('Составь пары.', 'Match the pairs.'),
    pairs: batch.map(({ pl, ru, en }) => [pl, bi(ru, en)]),
    hint: bi('Начни со слов, в которых нет сомнений.', 'Start with the words you’re sure of.'),
    why: bi('Все пять слов вместе.', 'All five words together.'),
  };
  const shifted = [...batch.slice(2), ...batch.slice(0, 2)];
  const last = shifted.map((w) => w.tasks[known(w) ? 'card' : 'pick']);
  return {
    id: WORDS,
    kind: 'words',
    actor: 'szarlotka',
    title: bi('Слова', 'Words'),
    goal: bi('Выучи новые и вспомни старые.', 'Learn new ones and recall the old ones.'),
    // Two pairs would be a guess, and one is none at all.
    tasks: [...first, ...(batch.length > 2 ? [pairs] : []), ...last],
  };
}
