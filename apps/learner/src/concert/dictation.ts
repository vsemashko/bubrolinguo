import { evaluate, type Input } from './engine.ts';
import { sameLetters, sameWords, split } from './grade.ts';
import type { Task } from './schema.ts';

/** A suggested oral turn still counts when the learner answers by keyboard. */
export const speechFirst = (t: Task) =>
  t.byVoice ||
  t.kind === 'speak' ||
  t.kind === 'respond' ||
  t.kind === 'talk' ||
  (t.kind === 'type' && t.part === 'own' && !!t.lines?.length);

/** Allow extra thinking time when translating a phrase from memory. */
export function phrasePause(t: Task, text: string) {
  return 'answers' in t && !t.listen && split(text).length < split(t.answers[0]).length
    ? 5000
    : 3000;
}

/** A continuation can also be the whole phrase again. Ignore punctuation inserted at the pause. */
function continued(t: Task, before: string, words: string) {
  if ('answers' in t && t.answers.some((answer) => sameWords(answer, words))) return words;
  return before.replace(/[.!?…]+$/u, '') + ' ' + words;
}

/** Keep the bank intact. A new take continues an unfinished phrase or an open draft. */
export function dictate(t: Task, input: Input, transcript: string): Input {
  const words = transcript.trim();
  if (!words) return input;
  // Saying “nie wiem” is a way to enter “nwm” on that card only.
  if (t.kind === 'flash' && t.expansion && sameLetters(split(words).join(' '), t.expansion))
    return { ...input, text: t.answers[0], mode: 'keys' };
  const { partial, ...draft } = input;
  const before = input.text.trimEnd();
  const text = partial
    ? continued(t, before, words)
    : 'sample' in t && before
      ? before + ' ' + words
      : words;
  return { ...draft, text: text.slice(0, 2000), mode: 'keys' };
}

/** Stop on a full answer. A near match can still change as the recognizer finishes a word. */
export function spokenAnswer(t: Task, draft: Input, text: string, accepted?: string[]) {
  const input = dictate(t, draft, text);
  if (input === draft || !('answers' in t) || t.transcribe) return { input };
  const result = evaluate(t, input, accepted);
  if (result.verdict === 'correct') return { input, result: result.note ? undefined : result };
  if (split(input.text).length < split(t.answers[0]).length) input.partial = true;
  return { input };
}
