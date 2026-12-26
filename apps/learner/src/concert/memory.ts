import type { Profile, Verdict } from './engine.ts';
import type { Task } from './schema.ts';

/** Days until an expression comes back. Each time it is known, the gap grows. */
export const STEPS = [1, 3, 7, 16, 35];
const DAY = 24 * 3600 * 1000;
/** The number of the local day. Rounding absorbs the hour lost or gained in spring and autumn. */
export const dayOf = (now: number) => Math.round(new Date(now).setHours(0, 0, 0, 0) / DAY);

/** The day an expression is due, or nothing while it can wait. */
export function dueDay({ memory }: Pick<Profile, 'memory'>, name: string, now: number) {
  const due = memory?.[name]?.due;
  const today = dayOf(now);
  // A day further away than the longest gap was set by a wrong clock.
  if (due !== undefined && (due <= today || due > today + STEPS.at(-1)!)) return due;
}
export const isDue = (p: Pick<Profile, 'memory'>, name: string, now: number) =>
  dueDay(p, name, now) !== undefined;

/** Plan the next meeting with the expressions of an answered exercise. */
export function remember(
  p: Profile,
  t: Task,
  verdict: Verdict['verdict'],
  now: number,
  from?: string
): Profile {
  const memory = { ...p.memory };
  let changed = false;
  for (const name of verdict === 'compare' ? [] : (t.about ?? [])) {
    const known = memory[name];
    const right = verdict === 'correct';
    // Keep an oral or written recall pending even if a choice or tile exercise came first.
    if (right && known && (!isDue(p, name, now) || (known.from && !from))) {
      if (from && from !== known.from) {
        memory[name] = { ...known, from };
        changed = true;
      }
      continue;
    }
    const step = right && known ? Math.min(known.step + 1, STEPS.length - 1) : 0;
    const source = from ?? known?.from;
    memory[name] = { step, due: dayOf(now) + STEPS[step], ...(source && { from: source }) };
    changed = true;
  }
  return changed ? { ...p, memory } : p;
}
