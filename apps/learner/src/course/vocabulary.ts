import type { Profile } from '../concert/engine.ts';
import { dueDay } from '../concert/memory.ts';
import { blocked } from '../concert/pause.ts';
import { bi, type Lesson, type Task } from '../concert/schema.ts';
import type { Words } from '../concert/words.ts';
import { finished, type Topic, type Unit } from './course.ts';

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
  /** Words so close in meaning that they cannot stand beside it as a wrong answer. */
  like?: string[];
};
type Exercise = 'meaning' | 'ear' | 'pick' | 'card';
export type KnownWord = Word & {
  /** What the memory calls it. */
  name: string;
  unit: Unit;
  like: string[];
  tasks: Record<Exercise, Task>;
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

/** Two wrong answers of the same kind, from the same unit if it has enough of them. */
function others(word: Word, own: Word[], all: Word[]): Word[] {
  const close = (a: Word) =>
    a.pl === word.pl || a.like?.includes(word.pl) || word.like?.includes(a.pl);
  const fits = (list: Word[]) => list.filter((a) => a.kind === word.kind && !close(a));
  const near = fits(own);
  const pool = near.length > 2 ? near : fits(all);
  const i = own.indexOf(word);
  const first = pool[i % pool.length];
  const rest = pool.filter((a) => !close(a) && a !== first && !first.like?.includes(a.pl));
  return [first, rest[(i * 3 + 1) % rest.length]];
}

function exercises(word: Word, i: number, unit: Unit, all: Word[]): Record<Exercise, Task> {
  const { pl, ru, en, also = [], example } = word;
  const id = unit.id + 'w.' + pl + '.';
  const about = [word.about ?? pl];
  const three = [word, ...others(word, unit.vocabulary!, all)];
  // The right answer has no pattern, and it moves between the exercises of one word.
  const place = [...pl].reduce((n, c) => n * 31 + c.charCodeAt(0), i) % 3;
  const order = places[place];
  const turned = places[(place + 1) % 3];
  const correct = [order.indexOf(0)];
  const translations = order.map((n) => bi(three[n].ru, three[n].en));
  const why = bi(pl + ' – ' + ru, pl + ': ' + en);
  const seen = bi('В примере: ' + plain(example), 'In a sentence: ' + plain(example));
  return {
    meaning: {
      id: id + 'meaning',
      kind: 'choice',
      prompt: bi('Что значит „' + pl + '”?', 'What does „' + pl + '” mean?'),
      context: plain(example),
      noGloss: [example.split('*')[1]],
      options: translations,
      correct,
      hint: bi('Подумай, какой перевод подходит к примеру.', 'Which one fits the example?'),
      why,
    },
    ear: {
      id: id + 'ear',
      kind: 'choice',
      prompt: bi('Что это значит?', 'What does it mean?'),
      listen: pl,
      noGloss: [pl],
      options: translations,
      correct,
      hint: seen,
      why,
    },
    pick: {
      id: id + 'pick',
      kind: 'choice',
      about,
      prompt: bi('Как это по-польски?', 'How do you say it in Polish?'),
      context: bi(ru, en),
      options: turned.map((n) => three[n].pl),
      correct: [turned.indexOf(0)],
      hint: bi('Начинается на „' + pl[0] + '”.', 'It starts with „' + pl[0] + '”.'),
      why: seen,
    },
    card: {
      id: id + 'card',
      kind: 'flash',
      about,
      prompt: bi(ru[0].toLocaleUpperCase('ru') + ru.slice(1), en[0].toUpperCase() + en.slice(1)),
      answers: [pl, ...also],
      hint: bi(
        'Начинается на „' + pl.slice(0, 2) + '…”',
        'It starts with „' + pl.slice(0, 2) + '…”'
      ),
      why: seen,
    },
  };
}

function describe(unit: Unit, all: Word[]): KnownWord[] {
  return (unit.vocabulary ?? []).map((word, i) => {
    const like = all.filter((a) => a.like?.includes(word.pl) || word.like?.includes(a.pl));
    return {
      ...word,
      unit,
      name: word.about ?? word.pl,
      like: like.flatMap((a) => [a.pl, a.ru]),
      tasks: exercises(word, i, unit, all),
    };
  });
}

/** Every word of the course with its exercises. */
export function courseWords(topics: Topic[]): KnownWord[] {
  const units = topics.flatMap((t) => t.units);
  const all = units.flatMap((u) => u.vocabulary ?? []);
  return units.flatMap((u) => describe(u, all));
}

/** The words of the units the learner has started. */
export const knownWords = (topics: Topic[], p: Pick<Profile, 'completed'>) =>
  courseWords(topics).filter(({ unit }) => finished(unit, p).length);

/** From 0, never answered, to 5, which is asked about once in a month. */
export const level = ({ memory }: Pick<Profile, 'memory'>, name: string) =>
  memory?.[name] ? memory[name].step + 1 : 0;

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
 * Five words, new ones and those that are due: first in a sentence or by ear, then all in pairs,
 * then in Polish. A new word is chosen from three, a familiar one is recalled.
 */
export function wordLesson(topics: Topic[], p: Profile, now: number): Lesson {
  const words = knownWords(topics, p);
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
  const first = batch.filter((w) => w !== best).map((w) => w.tasks[heard(w) ? 'ear' : 'meaning']);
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
    tasks: batch.length ? [...first, pairs, ...last] : [],
  };
}
