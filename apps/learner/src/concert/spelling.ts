import type { Input } from './engine.ts';
import { bank, begins, matchWord, sameWords, split } from './grade.ts';
import type { Task } from './schema.ts';

/** Dictionary cards carry their Polish headword, even on a saved card without a drawing. */
export const wordToSpell = (task: Task) =>
  task.kind === 'flash' && task.shows ? task.answers[0] : undefined;

/** A saved draft wins. A single word can skip the word bank without changing the preference. */
export function cardInput(
  input: Input,
  answer: string | undefined,
  preferred: string | null
): Input {
  if (!answer || input.mode || input.text) return input;
  if (
    preferred === 'keys' ||
    preferred === 'letters' ||
    (preferred === 'words' && answer.includes(' '))
  )
    return { ...input, mode: preferred };
  return input;
}

/** One tile per word and some false ones, see `decoysFor`. An older saved card has whole phrases. */
function phraseTiles(answer: string, spares: string[]) {
  const parts = answer.split(' ');
  const count = parts.length < 5 ? 4 : 3;
  const extras: string[] = [];
  for (const phrase of [...spares, 'do', 'na', 'się', 'z']) {
    if (extras.length >= count) break;
    const spare = phrase
      .split(' ')
      .find((w) => !w.includes(',') && !extras.includes(w) && !parts.some((p) => sameWords(p, w)));
    if (spare) extras.push(spare);
  }
  const tiles = bank(answer, answer, extras, count);
  // A shuffle sometimes leaves a short answer in plain sight.
  if (sameWords(tiles.slice(0, parts.length).join(' '), answer)) tiles.push(tiles.shift()!);
  return tiles;
}

/**
 * Project an editable draft onto whole-word tiles. Remember which copy of a repeated word moved.
 * Unmatched fragments from typing or dictation stay removable in the answer only.
 */
export function phraseBoard(answer: string, input: Input, spares: string[] = []) {
  const offered = phraseTiles(answer, spares);
  const words = [...offered];
  const typed = input.text.trim().split(/\s+/).filter(Boolean);
  const picks: number[] = [];
  for (const word of typed) {
    const old = input.picks[picks.length];
    const i =
      words[old] && !picks.includes(old) && sameWords(words[old], word)
        ? old
        : matchWord(split(word).join(' '), offered, picks, true);
    const index = i < 0 ? words.length : i;
    words[index] = word;
    picks.push(index);
  }
  const parts = answer.split(' ');
  const last = picks.at(-1);
  function type(key: string) {
    const space = last !== undefined && last < offered.length && !/\s$/.test(input.text);
    return input.text + (space ? ' ' : '') + key;
  }
  function change(next: number[]): Input {
    // A tap on „umówić” can finish „umó”, even when the learner started with letters.
    if (
      last !== undefined &&
      last >= offered.length &&
      next.length > picks.length &&
      !/\s$/.test(input.text) &&
      begins(words[next.at(-1)!], words[last])
    )
      next = next.filter((i) => i !== last);
    const text = next
      .map((i, at) => {
        const part = parts[at];
        const word = words[i].replace(/[,!?.…]+$/u, '');
        return part?.endsWith(',') && sameWords(part, word) ? word + ',' : word;
      })
      .join(' ');
    return { ...input, mode: 'words', text, picks: next };
  }
  return { words, offered, picks, change, type };
}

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
