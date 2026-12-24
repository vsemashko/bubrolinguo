import type { Profile } from '../concert/engine.ts';
import type { Part, Task } from '../concert/schema.ts';
import type { Topic, Unit } from './course.ts';

/** Easier and harder exercises alternate, and two answers in own words never meet. */
const order: Part[] = [
  ...(['tiles', 'form', 'own', 'tiles', 'context'] as const),
  ...(['own', 'tiles', 'form', 'tiles', 'own'] as const),
  ...(['context', 'tiles', 'own', 'context', 'tiles'] as const),
];
export const REVIEW: Record<Part, number> = { meaning: 0, tiles: 0, form: 0, context: 0, own: 0 };
for (const part of order) REVIEW[part]++;

type Candidate = { task: Task; current: boolean; rank: number };

/**
 * Fifteen exercises from finished units: mistakes, similar new sentences, other new sentences,
 * then whatever was met longest ago. Every third one is from this topic when there are others.
 */
export function reviewTasks(
  topics: Topic[],
  unitId: string,
  p: Pick<Profile, 'completed' | 'mistakes' | 'seen'>
): Task[] {
  const units = topics.flatMap((t) => t.units);
  const here = topics.find((t) => t.units.some((u) => u.id === unitId));
  const before = units.slice(
    0,
    units.findIndex((u) => u.id === unitId)
  );
  const done = before.filter((u) => u.lessons.some((l) => p.completed.includes(l.id)));
  const seen = p.seen ?? {};
  function candidates(unit: Unit): Candidate[] {
    const lessons = unit.lessons.flatMap((l) => l.tasks);
    const wrong = lessons.concat(unit.reserve).filter((t) => p.mistakes.includes(t.id));
    const rank = (t: Task, spare: boolean) => {
      if (p.mistakes.includes(t.id)) return 0;
      if (!spare || seen[t.id]) return 3 + (seen[t.id] ?? 0);
      return wrong.some((m) => m.part === t.part) ? 1 : 2;
    };
    return [
      ...lessons.map((t) => [t, false] as const),
      ...unit.reserve.map((t) => [t, true] as const),
    ]
      .filter(([t]) => t.part && !t.branch && t.kind !== 'talk')
      .map(([task, spare]) => ({
        task,
        current: !!here?.units.includes(unit),
        rank: rank(task, spare),
      }));
  }
  const pool = (done.length ? done : before).flatMap(candidates);
  const mixed = pool.some((c) => c.current) && pool.some((c) => !c.current);
  const picked: Task[] = [];
  function take(fits: (c: Candidate) => boolean, current: boolean) {
    const cost = (c: Candidate) =>
      c.rank === 0 ? 0 : (mixed && c.current !== current ? 1e9 : 0) + c.rank;
    const best = pool
      .filter((c) => !picked.includes(c.task) && fits(c))
      .reduce<Candidate | undefined>((a, b) => (a && cost(a) <= cost(b) ? a : b), undefined);
    if (best) picked.push(best.task);
  }
  order.forEach((part, i) => {
    const missed = (c: Candidate) => part === 'tiles' && c.task.part === 'meaning' && c.rank === 0;
    take((c) => c.task.part === part || missed(c), i % 3 === 0);
    if (picked.length <= i) take(() => true, i % 3 === 0);
  });
  return picked;
}
