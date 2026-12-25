import type { Task } from './schema.ts';

/** The place of a word that is missing in a sentence. */
export const gap = /_{2,}/;

const written = (t: Task) => {
  const text = t.context ?? t.prompt;
  // A recording and a talk are heard already.
  return typeof text === 'string' && !t.listen && !t.lines ? text : undefined;
};

/** The Polish sentence beside the character. Before the answer nobody can read a gap aloud. */
export function beside(t: Task) {
  const text = written(t);
  return text && !gap.test(text) ? text : undefined;
}

/**
 * What the character says by itself when an exercise opens. Somebody who builds or types an answer
 * is thinking of his own words, and a sentence with a gap cannot be read yet.
 */
export function arriving(t: Task) {
  if (t.kind !== 'choice' && t.kind !== 'action') return undefined;
  return t.lines?.length === 1 && !t.listen ? t.lines[0][1] : beside(t);
}

/**
 * What is worth hearing after a right answer. `given`: the answer of the learner as a text. With two
 * gaps nobody knows which word of it goes where.
 */
export function solved(t: Task, given: string): string | undefined {
  const option = 'options' in t ? t.options[t.correct[0]] : undefined;
  const word = 'answers' in t ? given : typeof option === 'string' ? option : undefined;
  if (!word || t.listen || t.lines) return undefined;
  const text = written(t);
  const gaps = text ? text.split(gap).length - 1 : 0;
  if (gaps) return gaps > 1 ? undefined : text!.replace(gap, word);
  // Who has just said it aloud does not need an echo.
  return 'answers' in t && t.kind !== 'speak' && word.includes(' ') ? word : undefined;
}
