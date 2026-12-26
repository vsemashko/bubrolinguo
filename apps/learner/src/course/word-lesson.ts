import type { Profile } from '../concert/engine.ts';
import { dayOf, dueDay } from '../concert/memory.ts';
import { blocked } from '../concert/pause.ts';
import { bi, type Label, type Lesson, type Task } from '../concert/schema.ts';
import type { Topic } from './course.ts';
import { added, isStudied, level } from './study.ts';
import { themeById, wordsOf, type Theme } from './themes/index.ts';
import { courseWords, type Clear, type KnownWord } from './vocabulary.ts';

export const WORDS = 'words';
/**
 * Ten words and three meetings with each of them are 22 exercises. A tap takes five to twelve
 * seconds, so this is a lesson of four to five minutes, and mistakes make it a little longer.
 */
export const SIZE = 10;
/** The rest of the lesson is for new words, however many old ones are waiting. */
const DUE = 6;
/** More pairs than this do not fit on a phone. */
const PAIRS = 5;

type Random = () => number;
/** The same numbers for the same seed, so a lesson does not change while one looks at it. */
function dice(seed: number): Random {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let x = Math.imul(state ^ (state >>> 15), 1 | state);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
/** Every answer changes it, and so does a new day. */
const seedOf = (p: Profile, now: number, id: string) =>
  [...id].reduce(
    (n, c) => Math.imul(n, 31) + c.charCodeAt(0),
    dayOf(now) * 1009 + Math.max(0, ...Object.values(p.seen ?? {}))
  );
function shuffled<T>(list: T[], random: Random): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
/** One from the first list, one from the second, and so on. */
const inTurn = <T>(a: T[], b: T[]) =>
  Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [
    ...a.slice(i, i + 1),
    ...b.slice(i, i + 1),
  ]).flat();

/**
 * The most urgent words first: those that are due, then new ones, then those that could wait. What
 * the learner has added and what the lessons have brought take turns.
 */
function byNeed(words: KnownWord[], p: Profile, now: number): KnownWord[] {
  const day = (w: KnownWord) => p.memory?.[w.name]?.due ?? 0;
  const sooner = (a: KnownWord, b: KnownWord) => day(a) - day(b);
  const isDue = (w: KnownWord) => dueDay(p, w.name, now) !== undefined;
  const fresh = words.filter((w) => !level(p, w.name));
  const own = added(fresh, p);
  const due = words.filter(isDue).sort(sooner);
  const later = words.filter((w) => level(p, w.name) && !isDue(w)).sort(sooner);
  return [
    ...due.slice(0, DUE),
    ...inTurn(
      own,
      fresh.filter((w) => !own.includes(w))
    ),
    ...due.slice(DUE),
    ...later,
  ];
}

const alike = (a: KnownWord, b: KnownWord) => a.like.includes(b.pl) || b.like.includes(a.pl);
/** Two halves, so that words close in meaning do not meet among the same pairs. */
function halves(words: KnownWord[]): KnownWord[][] {
  if (words.length <= PAIRS) return [words];
  const half = Math.ceil(words.length / 2);
  const groups: [KnownWord[], KnownWord[]] = [[], []];
  const close = (w: KnownWord) => words.filter((x) => x !== w && alike(w, x)).length;
  // Those with a rival take their places first.
  for (const word of [...words].sort((a, b) => close(b) - close(a))) {
    const free = groups.filter((g) => g.length < half);
    (free.find((g) => !g.some((w) => alike(w, word))) ?? free[0]).push(word);
  }
  return groups;
}

type Kind = keyof KnownWord['tasks'];
type Asked = { word: KnownWord; kind: Kind; task: Task };
/** How often each exercise comes. The sentence with a gap is the one that shows a word at work. */
const share: Record<Kind, number> = { look: 1, meaning: 1, ear: 1, gap: 1.5, pick: 1, card: 1 };
/** One exercise for every word, all kinds in turn. */
function deal(words: KnownWord[], kindsOf: (w: KnownWord) => Kind[], random: Random): Asked[] {
  const used: Partial<Record<Kind, number>> = {};
  return words.map((word) => {
    const cost = (kind: Kind) => ((used[kind] ?? 0) + 1) / share[kind];
    const [kind] = shuffled(kindsOf(word), random).sort((a, b) => cost(a) - cost(b));
    used[kind] = (used[kind] ?? 0) + 1;
    return { word, kind, task: word.tasks[kind]! };
  });
}
/** Nearly the same order, but two exercises of one kind stand side by side only when they must. */
function spread(asked: Asked[]): Asked[] {
  const left = [...asked];
  const out: Asked[] = [];
  while (left.length) {
    const next = left.findIndex(({ kind }) => kind !== out.at(-1)?.kind);
    out.push(...left.splice(Math.max(0, next), 1));
  }
  return out;
}

const pairsOf = (words: KnownWord[], id: string, heard: boolean): Task => ({
  id,
  kind: 'pairs',
  prompt: heard
    ? bi('Послушай и составь пары.', 'Listen and match the pairs.')
    : bi('Составь пары.', 'Match the pairs.'),
  pairs: words.map(({ pl, ru, en, expansion }) => [
    expansion ? bi(pl, pl) : heard ? { audio: pl } : pl,
    bi(ru, en),
  ]),
  hint: bi('Начни со слов, в которых нет сомнений.', 'Start with the words you’re sure of.'),
  why: bi('Все эти слова вместе.', 'All of these words together.'),
});

/**
 * The exercises for some words. Each word is recognised first, by its picture, in a sentence or by
 * ear, then it stands among pairs, and at last it has to be found in Polish. Only this last answer
 * counts for its memory. The second half of the words comes in while the first is being recalled.
 */
function exercisesFor(batch: KnownWord[], p: Profile, random: Random, focus?: KnownWord): Task[] {
  const quiet = (t: Task) => blocked(t, 'words', p.paused);
  const known = (w: KnownWord) => level(p, w.name) > 0;
  const recognise = (w: KnownWord, card: KnownWord): Kind[] => [
    ...(w.tasks.look ? (['look'] as const) : []),
    'meaning',
    // See a new word in writing at least once before being asked to spell it.
    ...((known(w) || (!w.tasks.look && w !== card)) && !quiet(w.tasks.ear)
      ? (['ear'] as const)
      : []),
  ];
  const recall = (w: KnownWord, not?: Kind): Kind[] =>
    [...(w.tasks.gap ? (['gap'] as const) : []), 'pick' as const].filter((kind) => kind !== not);
  /** `before`: another exercise than last time. */
  function found(words: KnownWord[], card?: KnownWord, before: Asked[] = []) {
    const last = (w: KnownWord) => before.find((a) => a.word === w)?.kind;
    const asked = deal(words, (w) => (w === card ? ['card'] : recall(w, last(w))), random);
    return spread(asked);
  }
  // The chosen word opens the lesson and comes back as its first card, after the pairs.
  const groups = halves(shuffled(batch, random));
  if (focus && groups[1]?.includes(focus)) groups.reverse();
  if (focus) groups[0] = [focus, ...groups[0].filter((w) => w !== focus)];
  // One card per half. Rotate the words, preferring familiar ones with some spelling to do.
  const seen = (w: KnownWord) => p.seen?.[w.tasks.card.id] ?? 0;
  // When the words are equally fresh, practise both a phrase and a single word if possible.
  const phrase = (w: KnownWord) => w.pl.includes(' ');
  const phraseRound = groups.findIndex((group) => group.some(phrase));
  const rounds = groups.map((words, i) => {
    const preferred = (w: KnownWord) => Number(phrase(w) === (i === phraseRound));
    const card =
      (i === 0 && focus) ||
      [...words].sort(
        (a, b) =>
          seen(a) - seen(b) ||
          Number(a.pl.length < 3) - Number(b.pl.length < 3) ||
          level(p, b.name) - level(p, a.name) ||
          preferred(b) - preferred(a)
      )[0];
    const first = spread(deal(words, (w) => recognise(w, card), random));
    const order = first.map((a) => a.word);
    const apart = order.filter((w, n) => !order.slice(0, n).some((x) => alike(x, w)));
    const heard = i > 0 && !p.paused?.listen && !apart.some((w) => w.expansion);
    return {
      first,
      // Two pairs would be a guess, and one is none at all.
      pairs: apart.length > 2 ? [pairsOf(apart, WORDS + '.pairs' + (i || ''), heard)] : [],
      last: found(order, card),
    };
  });
  const tasks = (asked: Asked[]) => asked.map((a) => a.task);
  const [a, b] = rounds;
  if (!b) {
    const again = found(
      a.last.map((x) => x.word),
      undefined,
      a.last
    );
    return [...tasks(a.first), ...a.pairs, ...tasks(a.last), ...tasks(again)];
  }
  return [
    ...tasks(a.first),
    ...a.pairs,
    ...inTurn(tasks(b.first), tasks(a.last)),
    ...b.pairs,
    ...tasks(b.last),
  ];
}

/** A lesson about these words. One that was left halfway goes on. */
function compose(
  id: string,
  title: Label,
  words: KnownWord[],
  p: Profile,
  now: number,
  focus?: KnownWord
): Lesson {
  const saved = p.sessions[id]?.lesson;
  if (saved) return saved;
  return {
    id,
    kind: 'words',
    actor: 'szarlotka',
    title,
    goal: bi('Выучи новые и вспомни старые.', 'Learn new ones and recall the old ones.'),
    tasks: exercisesFor(words.slice(0, SIZE), p, dice(seedOf(p, now, id)), focus),
  };
}

/** Ten of the words the learner learns. */
export function wordLesson(topics: Topic[], p: Profile, now: number, clear?: Clear): Lesson {
  const words = courseWords(topics, clear).filter((w) => isStudied(w, p));
  return compose(WORDS, bi('Слова', 'Words'), byNeed(words, p, now), p, now);
}

/** Words of one theme, also those that no lesson has brought yet. */
export function lessonOf(
  topics: Topic[],
  p: Profile,
  now: number,
  theme: Pick<Theme, 'id' | 'title' | 'words'>,
  clear?: Clear
): Lesson {
  const own = wordsOf(theme, courseWords(topics, clear)).filter((w) => p.study?.[w.pl] !== false);
  return compose(WORDS + '.' + theme.id, theme.title, byNeed(own, p, now), p, now);
}

/**
 * A usual lesson with this word in it. As long as the learner has few words, its neighbours keep it
 * company.
 */
export function lessonWith(
  topics: Topic[],
  p: Profile,
  now: number,
  pl: string,
  clear?: Clear
): Lesson {
  const all = courseWords(topics, clear);
  const word = all.find((w) => w.pl === pl)!;
  const own = all.filter((w) => w.unit === word.unit && p.study?.[w.pl] !== false);
  const from = own.indexOf(word) + 1;
  const near = [...own.slice(from), ...own.slice(0, from)];
  const learned = byNeed(
    all.filter((w) => isStudied(w, p)),
    p,
    now
  );
  return compose('word.' + pl, pl, [...new Set([word, ...learned, ...near])], p, now, word);
}

/** What goes on after a lesson about words: more of the same, if something in it is new or due. */
export function moreAfter(
  topics: Topic[],
  p: Profile,
  now: number,
  /** The lesson that is over. */
  id: string,
  clear?: Clear
): Lesson | undefined {
  const theme = id.startsWith(WORDS + '.') ? themeById(id.slice(WORDS.length + 1)) : undefined;
  if (!theme && id !== WORDS && !id.startsWith('word.')) return;
  const all = courseWords(topics, clear);
  const waits = (theme ? wordsOf(theme, all) : all).some(
    (w) =>
      (theme ? p.study?.[w.pl] !== false : isStudied(w, p)) &&
      (!level(p, w.name) || dueDay(p, w.name, now) !== undefined)
  );
  if (!waits) return;
  return theme ? lessonOf(topics, p, now, theme, clear) : wordLesson(topics, p, now, clear);
}

/** The words that a lesson is about. */
export function wordsIn<W extends KnownWord>({ tasks }: Lesson, words: W[]): W[] {
  const ids = new Set(tasks.map((t) => t.id));
  return words.filter((w) => Object.values(w.tasks).some((t) => ids.has(t.id)));
}
