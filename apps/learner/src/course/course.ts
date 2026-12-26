import type { Profile } from '../concert/engine.ts';
import type { Label, Lesson, Task } from '../concert/schema.ts';
import type { Words } from '../concert/words.ts';
import type { Entry, Forms } from './dictionary.ts';
import { plan } from './plan.ts';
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

type Section = {
  topic: Topic;
  unit: Unit;
  module: number;
  /** One-based number on the module sign and in the outline. */
  n: number;
  /** Zero-based position along the whole course. */
  place: number;
};
type Route = { sections: Section[]; lessons: Lesson[] };
const routes = new WeakMap<Topic[], Route>();

/**
 * Each round starts a topic with two units, then revisits the preceding topics one unit each,
 * newest first. With five units per topic, at most four topics are active. Finish the module
 * before starting the next one. The authored topics keep their own order for the outline.
 */
export function route(topics: Topic[]): Route {
  const known = routes.get(topics);
  if (known) return known;
  const sections: Section[] = [];
  let start = 0;
  for (const [i, part] of plan.entries()) {
    if (start >= topics.length) break;
    const group = topics.slice(start, start + part.topics.length);
    start += part.topics.length;
    const rounds: { topic: Topic; unit: Unit }[][] = [];
    for (let j = group.length - 1; j >= 0; j--) {
      const topic = group[j];
      for (const [k, unit] of topic.units.entries()) {
        if (!unit.lessons.length) continue; // Dictionary-only shelves.
        const round = j + Math.max(0, k - 1);
        (rounds[round] ??= []).push({ topic, unit });
      }
    }
    for (const [n, entry] of rounds.flat().entries())
      sections.push({ ...entry, module: i + 1, n: n + 1, place: sections.length });
  }
  const result = { sections, lessons: sections.flatMap(({ unit }) => unit.lessons) };
  routes.set(topics, result);
  return result;
}

export const path = (topics: Topic[]) => route(topics).lessons;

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
  route(topics).sections.find(
    ({ unit }) => unit.call?.id === lessonId || unit.lessons.some((l) => l.id === lessonId)
  )?.unit;

type Done = { completed: string[] };
export const finished = (unit: Unit, { completed }: Done) =>
  unit.lessons.filter((l) => completed.includes(l.id));
export const isWhole = (unit: Unit, p: Done) => finished(unit, p).length === unit.lessons.length;

/**
 * Open at the next lesson or at the call from the unit just finished. Older progress can
 * already include units between the two. A call left on hold still belongs to its own unit.
 */
export function opensAt(
  topics: Topic[],
  p: Parameters<typeof callState>[1],
  next?: Lesson
): { unit: Unit; call: boolean } | undefined {
  const units = route(topics).sections.map(({ unit }) => unit);
  const at = next
    ? units.findIndex(({ lessons }) => lessons.some((l) => l.id === next.id))
    : units.length;
  const [before, unit]: (Unit | undefined)[] = [units[at - 1], units[at]];
  const begins = !unit || unit.lessons[0].id === next?.id;
  if (before && begins) {
    // Replaying a lesson moves it to the front of completed, but its first finish stays put.
    const time = (id: string) => p.stats?.[id]?.at ?? 0;
    const latest = p.completed.reduce((a, b) => (time(a) < time(b) ? b : a), p.completed[0]);
    const last = units.findIndex((u) => u.lessons.some((l) => l.id === latest));
    let caller: Unit | undefined = before;
    if (last >= 0 && callState(before, p) !== 'begun') {
      if (last >= at) caller = undefined;
      else if (units[last].lessons.at(-1)?.id === latest) caller = units[last];
    }
    if (caller?.call && ['rings', 'begun'].includes(callState(caller, p)))
      return { unit: caller, call: true };
  }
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
