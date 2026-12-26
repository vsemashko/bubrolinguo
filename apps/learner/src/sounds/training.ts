import pack from '../../public/sound-audio/index.json' with { type: 'json' };
import { compareTake, type Post } from '../concert/compare.ts';
import { contrastOf, type Contrast } from './contrast.ts';

export type Mode = 'hear' | 'say';
const sounds = [
  ['s', 'sz', 'ś'],
  ['c', 'cz', 'ć'],
  ['z', 'ż', 'ź'],
  ['l', 'ł'],
  ['y', 'i'],
] as const;
export type Sound = (typeof sounds)[number][number];
export type Example = {
  word: string;
  sound: Sound;
  ru: string;
  en: string;
  clip: string;
  fragment: string;
};
export type Group = { id: string; words: Example[] };
export const groups: Group[] = Object.entries(pack).map(([id, words]) => ({
  id,
  words: words as Example[],
}));

/** The family chooses the sound contrast. The arrows choose words for that contrast. */
export type Family = { sounds: readonly Sound[]; groups: Group[] };
export const families: Family[] = sounds
  .map((row) => ({
    sounds: row,
    groups: groups.filter((g) => row.some((s) => s === g.words[0].sound)),
  }))
  .filter((f) => f.groups.length);

export function familyOf(group: Group) {
  return families.find((f) => f.groups.includes(group))!;
}

export function adjacent(group: Group, step: number) {
  const list = familyOf(group).groups;
  return list[(list.indexOf(group) + step + list.length) % list.length];
}

/** Before another vowel the soft consonants ś, ć and ź are spelled si, ci and zi. */
const soft: Partial<Record<Sound, string>> = { ś: 'si', ć: 'ci', ź: 'zi' };
export function parts({ word, sound }: Example) {
  const letters = word.includes(sound) ? sound : (soft[sound] ?? sound);
  const at = word.indexOf(letters);
  return [word.slice(0, at), letters, word.slice(at + letters.length)];
}

/** A pronounceable key for each cut, also used by the speech fallback if a clip cannot play. */
export function syllable(item: Example) {
  const [before, letters, after] = parts(item);
  if (item.sound === 'y' || item.sound === 'i' || !/^[aąeęiouóy]/.test(after))
    return before.slice(-1) + letters;
  return letters + after[0];
}

/** Hear each option twice in unpredictable order. For speech start with the selected word. */
export function targets(group: Group, mode: Mode, first = 0, random = Math.random) {
  const order = group.words.map((_, i) => i);
  if (mode === 'say') return order.slice(first).concat(order.slice(0, first));
  const queue = order.concat(order);
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
  return queue;
}

export type Check = Contrast | 'pending' | 'unavailable';

/** The target is deliberately absent. A new take or a hidden page invalidates the old answer. */
export async function checkSound(
  group: Group,
  audio: Blob,
  signal: AbortSignal,
  show: (result?: Check) => void,
  post?: Post
) {
  if (signal.aborted) return;
  signal.addEventListener('abort', () => show(), { once: true });
  show('pending');
  const reply = await compareTake(audio, signal, { group: group.id }, post);
  if (!signal.aborted) show(contrastOf(reply, group.words.length) ?? 'unavailable');
}

export type Turn = { target: number; choice?: number };
export function results(turns: Turn[]) {
  const rated = turns.filter((t) => t.choice !== undefined);
  const retry = rated.filter((t) => t.target !== t.choice);
  return { rated: rated.length, close: rated.length - retry.length, retry };
}

/** A reminder holds no recordings or transcripts. Hearing scores stay in their own round. */
type Reminder = { sound: Sound; near: Sound; group: string; due: number; count: number };
export type Reminders = Reminder[];
export const reminderKey = (owner: string) => 'bubrolinguo:sound-trainer:v1:' + owner;
const later = 3 * 24 * 60 * 60 * 1000;

export function reminders(raw: string | null): Reminders {
  if (!raw) return [];
  try {
    const rows = JSON.parse(raw);
    if (!Array.isArray(rows) || rows.length > sounds.flat().length) return [];
    const safe: Reminders = [];
    for (const row of rows) {
      if (!row || typeof row !== 'object') continue;
      const { sound, near, group, due, count } = row;
      const set = groups.find((g) => g.id === group);
      if (
        set?.words.some((w) => w.sound === sound) &&
        set.words.some((w) => w.sound === near && near !== sound) &&
        !safe.some((r) => r.sound === sound) &&
        Number.isSafeInteger(due) &&
        due > 0 &&
        Number.isSafeInteger(count) &&
        count > 0
      )
        safe.push({ sound, near, group, due, count });
    }
    return safe;
  } catch {
    return [];
  }
}

/** Record only the final, confirmed comparison. A different word tests whether the sound carries over. */
export function remember(notes: Reminders, group: Group, { target, choice }: Turn, now: number) {
  if (choice === undefined) return notes;
  const sound = group.words[target].sound;
  const near = group.words[choice].sound;
  const old = notes.find((r) => r.sound === sound);
  const rest = notes.filter((r) => r !== old);
  if (sound === near) return old && old.group !== group.id && old.due <= now ? rest : notes;
  const due = old && old.due > now ? old.due : now + later;
  return [...rest, { sound, near, group: group.id, due, count: (old?.count ?? 0) + 1 }];
}

export function review(notes: Reminders, now: number, list = groups) {
  const due = notes
    .filter((r) => r.due <= now && list.some((g) => g.id === r.group))
    .sort((a, b) => b.count - a.count || a.due - b.due)[0];
  if (!due) return;
  const other = list.filter(
    (g) => g.id !== due.group && g.words.some((w) => w.sound === due.sound)
  );
  const group = other.find((g) => g.words.some((w) => w.sound === due.near)) ?? other[0];
  if (group) return { group, first: group.words.findIndex((w) => w.sound === due.sound), due };
}
