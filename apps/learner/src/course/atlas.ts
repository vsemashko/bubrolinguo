import type { Label, Lesson, LessonKind } from '../concert/schema.ts';
import { firstTasks, route, type Topic, type Unit } from './course.ts';
import { plan, SIX, UNITS, type PlannedPart, type PlannedTopic } from './plan.ts';
import { stateOf, type StoneState } from './road/road.ts';
import type { Word } from './vocabulary.ts';

/** `planned`: it is still being built. */
export type AtlasState = StoneState | 'planned';
export type AtlasLesson = { kind: LessonKind; state: AtlasState; tasks: number; lesson?: Lesson };
export type AtlasUnit = {
  id: string;
  n: number;
  /** A unit of a later part has no aim of its own yet. */
  title?: Label;
  goal?: Label;
  grammar?: Label;
  example?: string;
  fresh?: true;
  lessons: AtlasLesson[];
  /** What is behind it, when it is ready. */
  unit?: Unit;
};
export type AtlasTopic = Omit<PlannedTopic, 'units'> & {
  id: string;
  n: number;
  ready: boolean;
  units: AtlasUnit[];
};
export type AtlasPart = Omit<PlannedPart, 'topics'> & { n: number; topics: AtlasTopic[] };

/** One continuous path per module. The outline includes future units, the road only ready ones. */
export function roadPage(topics: Topic[], next?: Lesson, selected?: string) {
  const { sections: all } = route(topics);
  const current =
    (next && all.find(({ unit }) => unit.lessons.some((l) => l.id === next.id))) ?? all.at(-1)!;
  const chosen = all.find(({ unit }) => unit.id === selected) ?? current;
  const sections = all
    .filter((entry) => entry.module === chosen.module)
    .map((entry) => ({ ...entry, behind: !next || entry.place < current.place }));
  return {
    module: chosen.module,
    sections,
    current: current.unit,
    unit: chosen.unit,
    n: chosen.n - 1,
    following: all.at(sections.at(-1)!.place + 1)?.unit,
  };
}

/** A review is written when it opens, and has ten exercises then. */
const REVIEW = 10;

/** The whole course as it is planned, with the topics that are ready in their places. */
export function atlas(
  topics: Topic[],
  p: { completed: string[]; next?: string },
  canOpen: (l: Lesson) => boolean
): AtlasPart[] {
  const built = (l: Lesson): AtlasLesson => ({
    kind: l.kind,
    state: stateOf(l.id, p, canOpen(l)),
    tasks: firstTasks(l).length || REVIEW,
    lesson: l,
  });
  const six = SIX.map((l): AtlasLesson => ({ ...l, state: 'planned' }));
  const withGrammar = [{ ...six[0], kind: 'grammar' as const }, ...six.slice(1)];
  const numbers = new Map(route(topics).sections.map(({ unit, n }) => [unit, n]));
  let place = -1;
  return plan.map((part, i) => ({
    ...part,
    n: i + 1,
    topics: part.topics.map(({ units, ...topic }, j): AtlasTopic => {
      place += 1;
      const ready: Topic | undefined = topics[place];
      const id = `p${i + 1}t${j + 1}`;
      return {
        ...topic,
        id,
        n: j + 1,
        ready: !!ready,
        units: Array.from({ length: UNITS }, (_, k): AtlasUnit => {
          const unit = ready?.units[k];
          const aim = units?.[k];
          return {
            ...aim,
            id: unit?.id ?? id + 'u' + (k + 1),
            n: unit ? numbers.get(unit)! : j * UNITS + k + 1,
            // The aim is all that is known of a planned one, so it is its name.
            title: unit?.title ?? aim?.goal,
            goal: unit?.goal,
            lessons: unit ? unit.lessons.map(built) : aim?.fresh ? withGrammar : six,
            unit,
          };
        }),
      };
    }),
  }));
}

/** How much there is, how much of it is ready, and how many lessons are done. */
export function sums(parts: AtlasPart[]) {
  const count = (topics: AtlasTopic[]) => {
    const units = topics.flatMap((t) => t.units);
    const lessons = units.flatMap((u) => u.lessons);
    return {
      topics: topics.length,
      units: units.length,
      lessons: lessons.length,
      tasks: lessons.reduce((sum, l) => sum + l.tasks, 0),
    };
  };
  const topics = parts.flatMap((part) => part.topics);
  const all = topics.flatMap((t) => t.units).flatMap((u) => u.lessons);
  return {
    whole: { parts: parts.length, ...count(topics) },
    ready: count(topics.filter((t) => t.ready)),
    done: all.filter((l) => l.state === 'done').length,
  };
}

export type Expression = Word & { name: string };
/** What a unit teaches, each expression once and in a sentence, and the other words it brings. */
export function guideOf({ unit }: AtlasUnit): { expressions: Expression[]; words: Word[] } {
  const all = unit?.vocabulary ?? [];
  const expressions = Object.keys(unit?.expressions ?? {}).flatMap((name): Expression[] => {
    const word = all.find((w) => w.about === name) ?? all.find((w) => w.pl === name);
    return word ? [{ ...word, name }] : [];
  });
  return { expressions, words: all.filter((w) => !expressions.some((e) => e.pl === w.pl)) };
}
