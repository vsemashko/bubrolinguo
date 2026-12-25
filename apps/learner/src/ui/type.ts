/** A space where no line may end. */
export const FAST = '\u00a0';
/** The longest quotation that is kept in one line. */
const QUOTED = 20;

/** They belong to the word before them. */
const PARTICLES = new Set(['ли', 'же', 'бы', 'ж', 'б']);

/**
 * Keeps together what must not be torn apart at the end of a line: a word of one or two letters with
 * the next word, a particle or a dash with the word before it, and a short quotation. Every letter
 * keeps its place.
 */
export const tied = (text: string) =>
  text
    .replace(/„[^„”]+”/g, (said) => (said.length > QUOTED ? said : said.replaceAll(' ', FAST)))
    .replace(/ (ли|же|бы|ж|б)(?![\p{L}\p{N}-])/gu, FAST + '$1')
    .replace(/[\p{L}\p{M}\p{N}’'-]+ /gu, (word) =>
      word.length > 3 || PARTICLES.has(word.slice(0, -1)) ? word : word.slice(0, -1) + FAST
    )
    .replace(/ ([–—]) /g, FAST + '$1 ');

const polish = /\p{Script=Latin}(?:[\p{Script=Latin}\p{N}\s.,!?…–’-]*\p{Script=Latin})?/gu;
/** Cuts a Russian text at its Polish words: `[text, polish]`. In an English one nobody can tell. */
export function polishIn(text: string): [string, boolean][] {
  if (!/\p{Script=Cyrillic}/u.test(text)) return [[text, false]];
  const parts: [string, boolean][] = [];
  let end = 0;
  for (const { 0: words, index } of text.matchAll(polish)) {
    if (index > end) parts.push([text.slice(end, index), false]);
    parts.push([words, true]);
    end = index + words.length;
  }
  if (end < text.length) parts.push([text.slice(end), false]);
  return parts;
}
