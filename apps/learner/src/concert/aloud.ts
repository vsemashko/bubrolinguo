import { sameWords } from './grade.ts';
import type { Speaker, Task } from './schema.ts';

/** The place of a word that is missing in a sentence. */
export const gap = /_{2,}/;

const written = (t: Task) => {
  const text = t.context ?? t.prompt;
  // A text shortcut is meant to be read on screen, even after its gap is filled.
  if (t.expansion) return;
  // A recording and a talk are heard already.
  return typeof text === 'string' && !t.listen && !t.lines ? text : undefined;
};

/** The Polish sentence beside the character. Before the answer nobody can read a gap aloud. */
export function beside(t: Task) {
  const text = written(t);
  return text && !gap.test(text) ? text : undefined;
}

/** A long message gets the full width of the page, sooner on a small phone. */
export const isLetter = (t: Task, compact = false) =>
  (beside(t)?.length ?? 0) > (compact ? 80 : 220);
/** The greeting and the signature get lines of their own. Every letter keeps its place. */
export const laidOut = (text: string) =>
  text
    .replace(/^((?:Szanown|Drod|Droga|Drogi|Uwaga|Kochani)[^.!?,:]*[.!?,:]) /, '$1\n')
    .replace(/ (?=(?:Z poważaniem|Z wyrazami|Pozdrawiam|Z góry dziękuję)[^.!?]*$)/, '\n');

/**
 * What the character says by itself when an exercise opens. Somebody who builds or types an answer
 * is thinking of his own words, and a sentence with a gap cannot be read yet.
 */
export function arriving(t: Task) {
  if (t.kind !== 'choice' && t.kind !== 'action') return undefined;
  if (isLetter(t)) return undefined;
  return t.lines?.length === 1 && !t.listen ? t.lines[0][1] : beside(t);
}

/**
 * A talk that begins by itself, because everybody in it has been recorded. Whoever has to answer in
 * his own words hears even a single line: it is said to him.
 */
export function acted(t: Task, recorded: (who: Speaker, text: string) => boolean) {
  if (!t.lines || t.listen || (t.kind === 'choice' && t.lines.length < 2)) return undefined;
  return t.lines.every(([who, text]) => recorded(who, text)) ? t.lines : undefined;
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

/**
 * The same in the spelling of the author: tiles have neither capitals nor commas. A sentence can be
 * right in many orders, but only the first one is recorded in the voice of the character.
 */
export function echoOf(t: Task, given: string, recorded: (text: string) => boolean) {
  const answers = 'answers' in t ? t.answers : [];
  const own = solved(t, answers.find((a) => sameWords(a, given)) ?? given);
  const main = answers.length ? solved(t, answers[0]) : own;
  return own && !recorded(own) && main && recorded(main) ? main : own;
}
