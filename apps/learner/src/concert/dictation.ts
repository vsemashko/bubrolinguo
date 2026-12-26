import type { Input } from './engine.ts';
import type { Task } from './schema.ts';

/** A suggested oral turn still counts when the learner answers by keyboard. */
export const speechFirst = (t: Task) =>
  t.byVoice ||
  t.kind === 'speak' ||
  t.kind === 'respond' ||
  t.kind === 'talk' ||
  (t.kind === 'type' && t.part === 'own' && !!t.lines?.length);

/** Keep the bank intact. A new take continues an open draft and replaces a short answer. */
export function dictate(t: Task, input: Input, transcript: string): Input {
  const words = transcript.trim();
  if (!words) return input;
  const before = 'sample' in t ? input.text.trimEnd() : '';
  const text = (before ? before + ' ' + words : words).slice(0, 2000);
  return { ...input, text, mode: 'keys' };
}
