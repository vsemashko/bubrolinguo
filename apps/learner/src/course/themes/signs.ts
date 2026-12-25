import type { Glyph } from '../../ui/Key';
import { parts } from './vocabulary.ts';

/** Until a word has a living picture of its own, this sign stands on its stage. */
export const signs: Record<string, Glyph> = Object.assign(
  {},
  ...Object.values(parts).map((part) => part.signs)
);
