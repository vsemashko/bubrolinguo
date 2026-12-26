import type { Profile } from '../concert/engine.ts';
import { dueDay } from '../concert/memory.ts';
import { bi, type Lesson, type Part, type Task } from '../concert/schema.ts';
import { firstTasks, path, route, tasksOf, type Topic, type Unit } from './course.ts';

/** Easier and harder exercises alternate, and two answers in own words never meet. */
const order: Part[] = [
  ...(['tiles', 'form', 'own', 'tiles', 'context'] as const),
  ...(['tiles', 'own', 'form', 'tiles', 'context'] as const),
];
export const REVIEW: Record<Part, number> = { meaning: 0, tiles: 0, form: 0, context: 0, own: 0 };
for (const part of order) REVIEW[part]++;

type Candidate = { task: Task; unit: Unit; current: boolean; rank: number };
function before(a: number[], b: number[]) {
  const i = a.findIndex((n, i) => n !== b[i]);
  return i >= 0 && a[i] < b[i];
}

/**
 * Ten exercises from finished units: mistakes, then expressions that are due today, then similar
 * new sentences, other new sentences and whatever was met longest ago. When nothing is due, every
 * third one is from this topic if there are others.
 */
export function reviewTasks(
  topics: Topic[],
  unitId: string,
  p: Pick<Profile, 'completed' | 'mistakes' | 'seen' | 'memory'>,
  now: number,
  /** Leaves out what the learner cannot do now. */
  fits: (t: Task) => boolean = () => true
): Task[] {
  const { sections } = route(topics);
  const at = sections.findIndex(({ unit }) => unit.id === unitId);
  if (at <= 0) return [];
  const here = sections[at].topic;
  const earlier = sections.slice(0, at).map(({ unit }) => unit);
  const done = earlier.filter((u) => u.lessons.some((l) => p.completed.includes(l.id)));
  const seen = p.seen ?? {};
  function candidates(unit: Unit): Candidate[] {
    const lessons = unit.lessons.flatMap(firstTasks);
    const more = [
      ...unit.reserve,
      ...unit.lessons.flatMap((l) => tasksOf(l).filter((t) => !firstTasks(l).includes(t))),
    ];
    const wrong = lessons.concat(more).filter((t) => p.mistakes.includes(t.id));
    const rank = (t: Task, spare: boolean) => {
      if (p.mistakes.includes(t.id)) return 0;
      if (!spare || seen[t.id]) return 3 + (seen[t.id] ?? 0);
      return wrong.some((m) => m.part === t.part) ? 1 : 2;
    };
    return [...lessons.map((t) => [t, false] as const), ...more.map((t) => [t, true] as const)]
      .filter(([t]) => t.part && !t.branch && t.kind !== 'talk' && fits(t))
      .map(([task, spare]) => ({
        task,
        unit,
        current: here.units.includes(unit),
        rank: rank(task, spare),
      }));
  }
  // Break ties across units, starting with the most recent ones.
  const pool = (done.length ? done : earlier).reverse().flatMap(candidates);
  const mixed = pool.some((c) => c.current) && pool.some((c) => !c.current);
  const picked: Task[] = [];
  const used = new Map<Unit, number>();
  function take(fits: (c: Candidate) => boolean, current: boolean) {
    const met = picked.flatMap((t) => t.about ?? []);
    /** Compared from the first number on. An expression is due only until it has been picked. */
    function cost({ task: { about = [] }, ...c }: Candidate) {
      const due = about.flatMap((name) => (met.includes(name) ? [] : (dueDay(p, name, now) ?? [])));
      return [
        c.rank && 1,
        Math.min(Infinity, ...due),
        mixed && c.current !== current ? 1 : 0,
        met.filter((name) => about.includes(name)).length,
        c.rank,
        used.get(c.unit) ?? 0,
      ];
    }
    const best = pool
      .filter((c) => !picked.includes(c.task) && fits(c))
      .map((c) => ({ c, cost: cost(c) }))
      .reduce<{ c: Candidate; cost: number[] } | undefined>(
        (a, b) => (a && !before(b.cost, a.cost) ? a : b),
        undefined
      );
    if (best) {
      picked.push(best.c.task);
      used.set(best.c.unit, (used.get(best.c.unit) ?? 0) + 1);
    }
  }
  order.forEach((part, i) => {
    const missed = (c: Candidate) => part === 'tiles' && c.task.part === 'meaning' && c.rank === 0;
    take((c) => c.task.part === part || missed(c), i % 3 === 0);
    if (picked.length <= i) take(() => true, i % 3 === 0);
  });
  return picked;
}

const WEEK = 7 * 24 * 3600 * 1000;

/**
 * What is left a week after a topic: ten expressions from memory, without options or tiles.
 * It is offered once.
 */
export function recallLesson(topics: Topic[], p: Profile, now: number): Lesson | undefined {
  for (const topic of topics) {
    const id = 'recall-' + topic.id;
    const lessons = path([topic]);
    const finished = Math.max(...lessons.map((l) => p.stats?.[l.id]?.at ?? Infinity));
    if (p.stats?.[id] || !lessons.every((l) => p.completed.includes(l.id))) continue;
    if (!(now - finished >= WEEK)) continue;
    const pools = topic.units.map((unit) =>
      [
        ...(unit.extra?.tasks ?? []),
        ...unit.reserve,
        ...unit.lessons.flatMap((l) => l.tasks),
      ].flatMap((t): Task[] =>
        t.kind === 'flash' || (t.kind === 'type' && t.part === 'own')
          ? [{ ...t, part: undefined, kind: 'flash' }]
          : []
      )
    );
    const tasks = Array.from({ length: 10 }, (_, i) =>
      pools.flatMap((pool) => pool[i] ?? [])
    ).flat();
    return {
      id,
      kind: 'review',
      actor: 'professor',
      once: true,
      title: bi('Что осталось через неделю', 'What’s left after a week'),
      goal: bi('Десять выражений по памяти, без вариантов.', 'Ten expressions from memory.'),
      tasks: tasks.slice(0, 10),
    };
  }
}
