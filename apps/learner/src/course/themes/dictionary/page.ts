import type { Entry, Phrase } from '../../dictionary.ts';

/** Polish, Russian, English. */
type Row = [pl: string, ru: string, en: string];
const phrase = ([pl, ru, en]: Row): Phrase => ({ pl, ru, en });

/** A page of the dictionary, written in rows. */
export const page = (
  plain: Row,
  uses: Row[],
  examples: Row[],
  together: Row[],
  careful?: [ru: string, en: string]
): Entry => ({
  plain: phrase(plain),
  uses: uses.map(phrase),
  examples: examples.map(phrase),
  together: together.map(phrase),
  ...(careful && { careful: { ru: careful[0], en: careful[1] } }),
});
