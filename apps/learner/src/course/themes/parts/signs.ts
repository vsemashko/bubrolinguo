import type { Glyph } from '../../../ui/Key';
import type { glyphs } from '../../../ui/signs/glyphs.ts';

/** The name of a sign: from our own font when there is a colon in it, or else from Ionicons. */
export type Sign = Glyph | keyof typeof glyphs;
