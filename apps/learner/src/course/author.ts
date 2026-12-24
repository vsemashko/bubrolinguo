import { bank } from '../concert/grade.ts';
import {
  bi,
  type Actor,
  type Lesson,
  type LessonKind,
  type Line,
  type Task,
} from '../concert/schema.ts';

/** Russian and English. */
export type Pair = readonly [string, string];
type Without<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type Draft = Without<Task, 'id'>;
/** What the learner reads or hears: a sentence, a dialogue, or a recording. */
type Scene = { context: string } | { lines: Line[] } | { listen: string; actor: Actor };

const both = ([ru, en]: Pair) => bi(ru, en);

export const group = (id: string, drafts: Draft[]) =>
  drafts.map((d, i) => ({ ...d, id: id + '.' + String(i + 1).padStart(2, '0') }) as Task);

export function lesson(
  id: string,
  kind: LessonKind,
  actor: Actor,
  title: Pair,
  goal: Pair,
  drafts: Draft[],
  more: Pick<Lesson, 'glossary' | 'once'> = {}
): Lesson {
  return {
    id,
    kind,
    actor,
    title: both(title),
    goal: both(goal),
    tasks: group(id, drafts),
    ...more,
  };
}

/** Pick the Polish definition. The expression itself has no tap translation. */
export const meaning = (
  prompt: string,
  scene: Scene,
  hide: string,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'meaning',
  kind: 'choice',
  prompt,
  ...scene,
  noGloss: [hide],
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

/** Build the translation. The first tile keeps its capital letter, so it shows where to start. */
export function tiles(
  source: Pair,
  answers: string | string[],
  spare: string,
  hint: Pair,
  why: Pair
): Draft {
  const all = [answers].flat();
  return {
    part: 'tiles',
    kind: 'order',
    prompt: bi('Собери перевод из слов.', 'Build the translation.'),
    context: both(source),
    words: bank(all[0], all[0], spare.split(' ')),
    answers: all,
    hint: both(hint),
    why: both(why),
  };
}

export const gap = (
  context: string,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'form',
  kind: 'choice',
  prompt: bi('Выбери подходящее слово.', 'Choose the word that fits.'),
  context,
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

/** Word order without a translation. */
export function sort(answers: string | string[], hint: Pair, why: Pair): Draft {
  const all = [answers].flat();
  return {
    part: 'form',
    kind: 'order',
    prompt: bi('Расставь слова по порядку.', 'Put the words in order.'),
    words: bank(all[0], all[0], []),
    answers: all,
    hint: both(hint),
    why: both(why),
  };
}

export const scene = (
  prompt: string | Pair,
  what: Scene,
  options: string[],
  correct: number,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'context',
  kind: 'choice',
  prompt: typeof prompt === 'string' ? prompt : both(prompt),
  ...what,
  options,
  correct: [correct],
  hint: both(hint),
  why: both(why),
});

export const translate = (source: Pair, answers: string[], hint: Pair, why: Pair): Draft => ({
  part: 'own',
  kind: 'type',
  prompt: bi('Скажи это по-польски.', 'Say it in Polish.'),
  context: both(source),
  answers,
  hint: both(hint),
  why: both(why),
});

/** A free answer. AI compares it with the goal, and the sample is shown without AI. */
export const write = (
  prompt: Pair,
  sample: string,
  goal: string,
  hint: Pair,
  why: Pair
): Draft => ({
  part: 'own',
  kind: 'write',
  prompt: both(prompt),
  sample,
  goal,
  hint: both(hint),
  why: both(why),
});

/** A word card for the optional practice after a unit. */
export const card = (source: Pair, answers: string[], hint: Pair, why: Pair): Draft => ({
  kind: 'flash',
  prompt: both(source),
  answers,
  hint: both(hint),
  why: both(why),
});
