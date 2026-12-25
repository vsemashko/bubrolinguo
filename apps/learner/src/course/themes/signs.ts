import type { Sign } from './parts/signs.ts';
import { parts } from './vocabulary.ts';

/** Until a word has a living picture of its own, this sign stands on its stage. */
export const signs: Record<string, Sign> = Object.assign(
  {},
  ...Object.values(parts).map((part) => part.signs)
);
