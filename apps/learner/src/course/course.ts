import type { Label, Lesson, Task } from '../concert/schema.ts';

export type Unit = {
  id: string;
  title: Label;
  goal: Label;
  /** Lesson, story, lesson, radio, review, unit test. The review is filled when it opens. */
  lessons: Lesson[];
  /** Other sentences with the same difficulty, for reviews and repeated mistakes. */
  reserve: Task[];
  /** An optional task in the learner's own words. It never blocks the path. */
  extra?: Lesson;
};
export type Topic = { id: string; title: Label; units: Unit[] };

export const path = (topics: Topic[]) =>
  topics.flatMap((t) => t.units).flatMap((unit) => unit.lessons);

export const nextLesson = (topics: Topic[], completed: string[]) =>
  path(topics).find((l) => !completed.includes(l.id));

export const unitOf = (topics: Topic[], lessonId: string) =>
  topics.flatMap((t) => t.units).find((unit) => unit.lessons.some((l) => l.id === lessonId));
