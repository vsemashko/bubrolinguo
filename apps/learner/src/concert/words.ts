import type { Lesson, Option, Task } from './schema.ts';

export const wordKey = (text: string) =>
  text
    .normalize('NFC')
    .toLocaleLowerCase('pl')
    .trim()
    .replace(/^[„"«(]+|[.,!?:;”"»)]+$/gu, '')
    .replace(/\s+/gu, ' ');

/** Localized labels, pictures and recordings have their own presentation. */
export function tileWord(option: Option, pair = false) {
  if (typeof option !== 'string') return;
  const key = wordKey(option);
  if (!/\p{L}/u.test(key) || (!pair && key.includes(' '))) return;
  return key.replace(/\s*_{2,}/g, '').trim();
}

type Part = { text: string; key?: string };

/** Preserve the original spacing and punctuation. Hidden spans also block overlapping phrases. */
export function glossParts(text: string, lesson: Lesson, task: Task): Part[] {
  const { glossary } = lesson;
  if (!glossary || lesson.id === 'jump') return [{ text }];
  const tokens = [...text.matchAll(/[\p{L}\p{M}\p{N}]+(?:-[\p{L}\p{M}\p{N}]+)*/gu)];
  const hidden = new Set(task.noGloss?.map(wordKey));
  const keys = [...Object.keys(glossary), ...hidden];
  const longest = Math.max(1, ...keys.map((k) => k.split(' ').length));
  const blocked = tokens.map(() => false);
  const matches = new Map<number, { key: string; end: number }[]>();
  for (let i = 0; i < tokens.length; i++) {
    for (let j = i; j < Math.min(i + longest, tokens.length); j++) {
      const end = tokens[j].index + tokens[j][0].length;
      const key = wordKey(text.slice(tokens[i].index, end));
      if (hidden.has(key)) {
        blocked.fill(true, i, j + 1);
      } else if (Object.hasOwn(glossary, key)) {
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
    if (!match) continue;
    const start = tokens[i].index;
    if (cursor < start) parts.push({ text: text.slice(cursor, start) });
    i = match.end;
    cursor = tokens[i].index + tokens[i][0].length;
    parts.push({ text: text.slice(start, cursor), key: match.key });
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor) });
  return parts;
}
