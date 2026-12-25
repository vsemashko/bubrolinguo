import { bi, type Lesson, type Option, type Task } from './schema.ts';

/** Translations for a whole course, Russian and English. A phrase has at most five words. */
export type Words = Record<string, readonly [string, string]>;

export const wordKey = (text: string) =>
  text
    .normalize('NFC')
    .toLocaleLowerCase('pl')
    .trim()
    .replace(/^[„"«(]+|[.,!?:;”"»)]+$/gu, '')
    .replace(/\s+/gu, ' ');

/** Localized labels, pictures and recordings have their own presentation. */
export function tileWord(option: Option, pair = false) {
  if (typeof option === 'object' && 'shows' in option) return option.shows;
  if (typeof option !== 'string') return;
  const key = wordKey(option);
  if (!/\p{L}/u.test(key) || (!pair && key.includes(' '))) return;
  return key.replace(/\s*_{2,}/g, '').trim();
}

/** `asked` marks the expression the exercise is about. It has no translation until the answer. */
type Part = { text: string; key?: string; asked?: true };

/** The lesson knows best what a word means in it, and the course knows the rest. */
export function translation(key: string, { glossary }: Lesson, words: Words) {
  if (glossary && Object.hasOwn(glossary, key)) return glossary[key];
  if (Object.hasOwn(words, key)) return bi(...words[key]);
}

/** Preserve the original spacing and punctuation. Hidden spans also block overlapping phrases. */
export function glossParts(text: string, lesson: Lesson, task: Task, words: Words = {}): Part[] {
  if (lesson.id === 'jump') return [{ text }];
  const tokens = [...text.matchAll(/[\p{L}\p{M}\p{N}]+(?:-[\p{L}\p{M}\p{N}]+)*/gu)];
  const hidden = new Set(task.noGloss?.map(wordKey));
  const keys = [...Object.keys(lesson.glossary ?? {}), ...hidden];
  const longest = Math.max(5, ...keys.map((k) => k.split(' ').length));
  const blocked = tokens.map(() => false);
  const asked = new Map<number, number>();
  const matches = new Map<number, { key: string; end: number }[]>();
  for (let i = 0; i < tokens.length; i++) {
    for (let j = i; j < Math.min(i + longest, tokens.length); j++) {
      const end = tokens[j].index + tokens[j][0].length;
      const key = wordKey(text.slice(tokens[i].index, end));
      if (hidden.has(key)) {
        blocked.fill(true, i, j + 1);
        asked.set(i, j);
      } else if (translation(key, lesson, words)) {
        const list = matches.get(i) ?? [];
        list.unshift({ key, end: j });
        matches.set(i, list);
      }
    }
  }
  const parts: Part[] = [];
  let cursor = 0;
  for (let i = 0; i < tokens.length; i++) {
    const match = matches.get(i)?.find(({ end }) => !blocked.slice(i, end + 1).includes(true));
    const end = asked.get(i) ?? match?.end;
    if (end === undefined) continue;
    const start = tokens[i].index;
    if (cursor < start) parts.push({ text: text.slice(cursor, start) });
    i = end;
    cursor = tokens[i].index + tokens[i][0].length;
    const word = text.slice(start, cursor);
    parts.push(match ? { text: word, key: match.key } : { text: word, asked: true });
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}

type Joined = Part & { before?: string; after?: string };

/** A word one can tap is a box, and a line may break beside a box. Punctuation goes with its word. */
export function joined(parts: Part[]): Joined[] {
  const rest = parts.map((p) => p.text);
  const words = parts.map((part, i) => {
    if (!part.key) return undefined;
    const before = parts[i - 1]?.key ? '' : (rest[i - 1]?.match(/[^\s]*$/)?.[0] ?? '');
    if (before) rest[i - 1] = rest[i - 1].slice(0, -before.length);
    const after = parts[i + 1]?.key ? '' : (rest[i + 1]?.match(/^[^\s\p{L}\p{N}_]*/u)?.[0] ?? '');
    if (after) rest[i + 1] = rest[i + 1].slice(after.length);
    return { before, text: part.text, key: part.key, after };
  });
  return parts.flatMap<Joined>(
    (part, i) => words[i] ?? (rest[i] ? { ...part, text: rest[i] } : [])
  );
}
