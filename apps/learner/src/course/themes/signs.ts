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

/** What nobody can draw is shown at work: „w”, „że”, „właśnie”. */
export const scenes: Record<string, Glimpse> = Object.fromEntries(
  vocabulary
    .flat()
    .filter(({ pl }) => !Object.hasOwn(signs, pl))
    .map(({ pl, example }) => [pl, glimpse(example)])
);
