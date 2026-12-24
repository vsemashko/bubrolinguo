import type { Label, Lesson, Task } from '../concert/schema.ts';
import type { Words } from '../concert/words.ts';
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
};
export type Topic = {
  id: string;
  title: Label;
  units: Unit[];
  /** A translation for every Polish word that can be tapped. */
  words: Words;
};

export const path = (topics: Topic[]) =>
  topics.flatMap((t) => t.units).flatMap((unit) => unit.lessons);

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

export const unitOf = (topics: Topic[], lessonId: string) =>
  topics.flatMap((t) => t.units).find((unit) => unit.lessons.some((l) => l.id === lessonId));

type Done = { completed: string[] };
export const finished = (unit: Unit, { completed }: Done) =>
  unit.lessons.filter((l) => completed.includes(l.id));
export const isWhole = (unit: Unit, p: Done) => finished(unit, p).length === unit.lessons.length;
