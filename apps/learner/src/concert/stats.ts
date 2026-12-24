import type { Profile, Session } from './engine.ts';

/** Time spent on one answer. Longer than two minutes is a break, not thinking. */
export const answerTime = (from: number, to: number) => Math.min(120_000, Math.max(0, to - from));

/** Remember how the first finish of a lesson went. */
export function record(p: Profile, s: Session, now: number): Profile {
  const { id } = s.lesson;
  if (s.queue.length || s.preview || s.expired || p.stats?.[id]) return p;
  const wrong = [...new Set(s.log.filter((a) => a.verdict === 'retry').map((a) => a.id))];
  return { ...p, stats: { ...p.stats, [id]: { at: now, ms: s.ms ?? 0, wrong } } };
}
