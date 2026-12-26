import type { Sign } from './parts/signs.ts';
import { parts, vocabulary } from './vocabulary.ts';

/** Until a word has a living picture of its own, this sign stands on its stage. */
export const signs: Record<string, Sign> = Object.assign(
  {},
  ...Object.values(parts).map((part) => part.signs)
);

type Glimpse = [before: string, word: string, after: string];
/** A word that leads to the next one is not the last. */
const leads = new Set('a i o u w z do na od po we za ze że'.split(' '));
/** So much is read at one glance, and has room on the smallest card. */
const LONGEST = 32;
/**
 * The marked word of a sentence and those beside it: „Klucze są *w* lodówce”. A sentence that ends
 * before the word, or anything that breaks off after it, does not belong to it.
 */
export function glimpse(example: string): Glimpse {
  const [start, word, end] = example.split('*');
  const before: string[] = [];
  for (const text of start.trim().split(' ').reverse()) {
    if (before.length === 2 || !text || /[.?!:;…–”]$/.test(text)) break;
    before.unshift(text.replace(/^[„(]/, ''));
  }
  const after: string[] = [];
  // Nothing follows when a sign stands right behind the word.
  for (const text of /^ /.test(end) ? end.trim().split(' ') : []) {
    if (after.length === 2 || text === '–') break;
    after.push(text.replace(/[.,:;…”)]+$/, ''));
    if (/[^\p{L}\p{N}]$/u.test(text)) break;
  }
  const whole = () => [...before, word, ...after].join(' ');
  while (whole().length > LONGEST && before.length + after.length)
    if (before.join(' ').length > after.join(' ').length) before.shift();
    else after.pop();
  while (leads.has(after.at(-1) ?? '')) after.pop();
  const [lead, rest] = [before.join(' '), after.join(' ')];
  return [lead && lead + ' ', word, rest && ' ' + rest];
}

/** A phrase of this length says enough itself. */
const ALONE = 11;

/** What nobody can draw is shown at work: „w”, „że”, „właśnie”. */
export const scenes: Record<string, Glimpse> = Object.fromEntries(
  vocabulary
    .flat()
    .filter(({ pl }) => !Object.hasOwn(signs, pl))
    .map(({ pl, example }) => [
      pl,
      pl.includes(' ') && pl.length >= ALONE ? ['', pl, ''] : glimpse(example),
    ])
);

/** The stage has so much room for letters, in hundredths of its height. */
const [WIDE, HIGH] = [112, 78];
/** Wide and narrow letters, in the size of the text: they break its lines at different words. */
const LETTERS = [0.6, 0.52];
/** Three lines of a card reach its button, unless they are as low as this or the first is short. */
const [LOW, SHORT] = [40, 130];

function fits(text: string, size: number, letter: number) {
  const inLine = Math.floor(WIDE / (size * letter));
  const lines: number[] = [];
  for (const { length } of text.split(' ')) {
    if (length > inLine) return false;
    const longer = lines.length ? lines.at(-1)! + 1 + length : length;
    if (lines.length && longer <= inLine) lines[lines.length - 1] = longer;
    else lines.push(length);
  }
  const high = lines.length * size * 1.2;
  return high <= HIGH && (lines.length < 3 || high <= LOW || lines[0] * size <= SHORT);
}

/**
 * How large a word is written on its stage, in hundredths of the height: as large as it can be when
 * no part of it is broken, all lines of a phrase are seen and none runs under the button.
 */
export function sizeOnStage(text: string) {
  let size = 19;
  while (size > 8 && !LETTERS.every((letter) => fits(text, size, letter))) size -= 0.5;
  return size;
}
