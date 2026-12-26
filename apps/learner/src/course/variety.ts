import { currentTask, type Profile, type Session, type Verdict } from '../concert/engine.ts';
import type { Lesson, Option, Task } from '../concert/schema.ts';
import { tasksOf } from './course.ts';

/** Where a new learner starts: in the middle, between 1 and 3. */
export const START = 2;
/** One wrong answer in five keeps the level where it is. */
const UP = 0.05;
const DOWN = 0.2;
const levelOf = (t: Task) => t.level ?? 2;

/** Move the level after the first answer to an exercise. Hints and second tries say little. */
export function rate(p: Profile, s: Session, verdict: Verdict['verdict']): Profile {
  const t = currentTask(s);
  const first = !s.log.some((a) => a.id === t.id);
  if (!t.part || !first || s.preview || verdict === 'compare') return p;
  const right = verdict === 'correct';
  if (right && s.input.helped) return p;
  const now = p.level ?? START;
  const harder = Math.max(-1, Math.min(1, levelOf(t) - now));
  const step = right ? UP * 2 ** harder : -DOWN * 2 ** -harder;
  return { ...p, level: Math.min(3, Math.max(1, now + step)) };
}

/** How often easier, usual and harder exercises come at the levels 1, 2 and 3. */
const chances = [
  [0.6, 0.4, 0],
  [0.25, 0.5, 0.25],
  [0, 0.4, 0.6],
];
function chance(t: Task, level: number) {
  const i = levelOf(t) - 1;
  const low = Math.min(1, Math.floor(level) - 1);
  const high = level - 1 - low;
  return chances[low][i] * (1 - high) + chances[low + 1][i] * high;
}

/** One of the exercises for a place: an unmet one first, then the one met longest ago. */
function pick(row: Task[], p: Pick<Profile, 'seen' | 'level'>, random: () => number): Task {
  const seen = (t: Task) => p.seen?.[t.id] ?? 0;
  const fresh = row.filter((t) => !seen(t));
  if (!fresh.length) {
    const [a, b] = [...row].sort((x, y) => seen(x) - seen(y));
    return b && random() < 0.2 ? b : a;
  }
  // Rounding leaves a little for the levels that do not fit: they are better than a repetition.
  const alike = (t: Task) => fresh.filter((x) => levelOf(x) === levelOf(t)).length;
  const weights = fresh.map((t) => chance(t, p.level ?? START) / alike(t) + 0.01);
  let left = random() * weights.reduce((a, b) => a + b, 0);
  return fresh.find((_, i) => (left -= weights[i]) < 0) ?? fresh[fresh.length - 1];
}

/** The options in another order. The key moves with its option. */
function shuffled(t: Task, random: () => number): Task {
  if (t.kind !== 'choice' || t.branch) return t;
  const order = t.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...t,
    options: order.map((i) => t.options[i]),
    correct: t.correct.map((i) => order.indexOf(i)),
  };
}

/** The story of a lesson has been heard to its end. It may be younger than the first round. */
const isTold = (l: Lesson, p: Pick<Profile, 'seen' | 'completed'>) =>
  p.completed.includes(l.id) && !!l.debut?.some((t) => p.seen?.[t.id]);

/**
 * The lesson as it is played this time. At first it tells its story. After that every place keeps
 * what it trains and takes one of several exercises, so the same lesson is never the same twice, and
 * it follows the learner's level.
 */
export function compose(
  l: Lesson,
  p: Pick<Profile, 'seen' | 'level' | 'completed'>,
  random: () => number = Math.random
): Lesson {
  const { variants, debut, ...rest } = l;
  if (debut && !isTold(l, p)) return { ...rest, tasks: debut.map((t) => shuffled(t, random)) };
  if (!variants) return l;
  const tasks = l.tasks.map((t, i) =>
    shuffled(pick([t, ...(variants[i] ?? [])], p, random), random)
  );
  // Later rounds have no fixed dialogue. Offer one of their translations aloud instead.
  const oral = tasks.findLastIndex((t) => t.kind === 'order' && t.part === 'tiles' && !!t.context);
  if (debut && oral >= 0) tasks[oral] = { ...tasks[oral], byVoice: true };
  return { ...rest, tasks };
}

const text = (o: Option) => JSON.stringify(o);

/** A paused lesson keeps its own exercises. Their texts may have been corrected meanwhile. */
export function renew(saved: Lesson, l: Lesson): Lesson {
  const { variants, debut, ...rest } = l;
  if (!variants && !debut) return l;
  const now = new Map(tasksOf(l).map((t) => [t.id, t]));
  return {
    ...rest,
    tasks: saved.tasks.map((old) => {
      const t = now.get(old.id);
      if (!t) return old;
      if (t.kind === 'order' && old.byVoice) return { ...t, byVoice: true };
      if (t.kind !== 'choice' || old.kind !== 'choice') return t;
      const order = old.options.map((o) => t.options.findIndex((x) => text(x) === text(o)));
      if (order.includes(-1) || order.length !== t.options.length) return t;
      return {
        ...t,
        options: old.options,
        correct: t.correct.map((i) => order.indexOf(i)),
      };
    }),
  };
}
