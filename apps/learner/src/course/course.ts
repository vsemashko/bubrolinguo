import type { Profile } from '../concert/engine.ts';
import type { Label, Lesson, Task } from '../concert/schema.ts';
import type { Words } from '../concert/words.ts';
import type { Entry, Forms } from './dictionary.ts';
import type { Word } from './vocabulary.ts';

export type Unit = {
  id: string;
  title: Label;
  goal: Label;
  /**
   * New words, a story, practice, radio, a review and the unit test. The review is filled when it
   * opens.
   */
  lessons: Lesson[];
  /** What the unit teaches, with the forms that count as knowing it. */
  expressions: Record<string, string[]>;
  /** Other sentences with the same difficulty, for reviews and repeated mistakes. */
  reserve: Task[];
  /** The words to keep from this unit, in their basic forms. */
  vocabulary?: Word[];
  /** An optional task in the learner's own words. It never blocks the path. */
  extra?: Lesson;
  /** A video call from one of the characters. It is optional too. */
  call?: Lesson;
};
export type Topic = {
  id: string;
  title: Label;
  units: Unit[];
  /** A translation for every Polish word that can be tapped. */
  words: Words;
  /** The pages of the dictionary and all endings, by the basic form of a word. */
  pages?: Record<string, Entry>;
  forms?: Record<string, Forms>;
  /** Pages that are too many for the start. Those of one unit come when somebody needs them. */
  later?: (unit: string) => Promise<Record<string, Entry>>;
};

export const path = (topics: Topic[]) =>
  topics.flatMap((t) => t.units).flatMap((unit) => unit.lessons);

/** Everything a lesson can ask, with the exercises it may pick next time. */
export const tasksOf = (l: Lesson) => [
  ...(l.debut ?? []),
  ...l.tasks,
  ...(l.variants?.flat() ?? []),
];
/** What the learner meets in a lesson the first time. */
export const firstTasks = (l: Lesson) => l.debut ?? l.tasks;

/** Lessons the learner cannot do right now wait without holding up the path. */
type Later = (l: Lesson) => boolean;
const never: Later = () => false;

export function nextLesson(topics: Topic[], completed: string[], later = never) {
  const left = path(topics).filter((l) => !completed.includes(l.id));
  return left.find((l) => !later(l)) ?? left[0];
}

/** Done, or everything before it is done or waits. */
export function isOpen(topics: Topic[], completed: string[], l: Lesson, later = never) {
  const lessons = path(topics);
  const done = (x: Lesson) => completed.includes(x.id);
  const before = lessons.slice(
    0,
    lessons.findIndex((x) => x.id === l.id)
  );
  return done(l) || before.every((x) => done(x) || later(x));
}

/** The unit of a lesson or of a call. The path goes on after both. */
export const unitOf = (topics: Topic[], lessonId: string) =>
  topics
    .flatMap((t) => t.units)
    .find(({ lessons, call }) => [...lessons, call].some((l) => l?.id === lessonId));

type Done = { completed: string[] };
export const finished = (unit: Unit, { completed }: Done) =>
  unit.lessons.filter((l) => completed.includes(l.id));
export const isWhole = (unit: Unit, p: Done) => finished(unit, p).length === unit.lessons.length;

/**
 * Where the path opens: at the unit of the next lesson, or at the call just before it that rings or
 * waits on the line. Without an answer it opens at the top.
 */
export function opensAt(
  topics: Topic[],
  p: Parameters<typeof callState>[1],
  next?: Lesson
): { unit: Unit; call: boolean } | undefined {
  const units = topics.flatMap((t) => t.units);
  const at = next
    ? units.findIndex(({ lessons }) => lessons.some((l) => l.id === next.id))
    : units.length;
  const [before, unit]: (Unit | undefined)[] = [units[at - 1], units[at]];
  const begins = !unit || unit.lessons[0].id === next?.id;
  if (before?.call && begins && ['rings', 'begun'].includes(callState(before, p)))
    return { unit: before, call: true };
  return before && unit ? { unit, call: false } : undefined;
}

/** A call rings when its unit is done. It can be taken earlier as well, but does not ask for it. */
export function callState(
  { call, ...unit }: Unit,
  p: Pick<Profile, 'completed' | 'sessions' | 'stats'>
) {
  if (call && p.sessions[call.id]?.log.length) return 'begun';
  if (call && p.stats?.[call.id]) return 'done';
  return isWhole(unit, p) ? 'rings' : 'later';
}
