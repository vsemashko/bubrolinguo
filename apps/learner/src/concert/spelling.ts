import { bank, begins } from './grade.ts';
import type { Task } from './schema.ts';

/** Dictionary cards carry their Polish headword, even on a saved card without a drawing. */
export const wordToSpell = (task: Task) =>
  task.kind === 'flash' && task.shows ? task.answers[0] : undefined;

const letters = (s: string) => s.normalize('NFC').match(/[\p{L}\p{N}]/gu) ?? [];
export const filled = (answer: string, text: string) =>
  letters(text).length >= letters(answer).length;

/** Remove one letter, including any punctuation added with it at a word boundary. */
export const undoLetter = (text: string) =>
  text.normalize('NFC').replace(/[\p{L}\p{N}][^\p{L}\p{N}]*$/u, '');

/**
 * The same draft can come from typing or dictation. Only the current word needs a keyboard.
 * A repeated letter keeps its key until all its copies have been used.
 */
export function letterBoard(answer: string, text: string, ready = false) {
  const target = answer.normalize('NFC').toLocaleLowerCase('pl');
  const given = letters(text);
  let i = 0;
  const shape = target.replace(/[\p{L}\p{N}]/gu, () => given[i++] ?? '_');
  const next = shape.indexOf('_');
  // Keep a shorter synonym intact. A valid start such as „tu” can still grow into „tutaj”.
  const complete = next === -1 || (ready && !begins(target, text.trim()));
  const prefix = complete ? text : shape.slice(0, next);
  const rest = complete ? '' : shape.slice(next);
  // A separator after a typed word belongs to the guide until the next tap.
  const pending = prefix.startsWith(text) ? prefix.slice(text.length) : '';

  const words = [...target.matchAll(/[\p{L}\p{N}]+/gu)];
  const current = words.find((w) => !complete && w.index + w[0].length > next) ?? words.at(-1);
  const word = current?.[0] ?? '';
  const start = current?.index ?? 0;
  // Short words such as „w” and „to” still need a choice.
  const pool = word.length < 5 ? [...'aeioukmlnrstwz'] : [];
  const keys = bank(target + start, [...word].join(' '), pool);
  const counts = new Map<string, number>();
  for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
  for (const letter of prefix.slice(start).toLocaleLowerCase('pl')) {
    const left = counts.get(letter);
    if (left) counts.set(letter, left - 1);
  }
  const order = [...counts.keys()];
  if (word.length > 1 && order.join('').startsWith(word)) order.reverse();

  return {
    prefix: text,
    rest: pending + rest,
    keys: order.map((letter) => ({ letter, left: complete ? 0 : counts.get(letter)! })),
    add(letter: string) {
      if (complete || !counts.get(letter)) return text;
      // The next tap goes straight to the next word. A space or comma is never a separate key.
      return prefix + letter + rest.slice(1).split('_', 1)[0];
    },
  };
}
