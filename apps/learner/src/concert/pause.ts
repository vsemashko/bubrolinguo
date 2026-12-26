import type { Lesson, LessonKind, Option, Task } from './schema.ts';

/** What the learner may be unable to do for a while, on a bus or late at night. */
export type Skill = 'listen' | 'speak';
/** When the exercises of each kind come back. */
export type Paused = Partial<Record<Skill, number>>;
export const PAUSE = 15 * 60 * 1000;

const isClip = (o: Option) => typeof o === 'object' && 'audio' in o;
export const hasClips = (t: Task) =>
  ('options' in t ? t.options : 'pairs' in t ? t.pairs.flat() : []).some(isClip);
/** The lines are heard first. Their text opens on request or after the answer. */
export const isHeard = (t: Task, kind: LessonKind) =>
  !!t.lines &&
  (t.byEar === true ||
    ['radio', 'listen'].includes(kind) ||
    ['05.01', '05.02', '05.03', '02.10', '02.11'].includes(t.id));

/** A recording becomes a written message, a dialogue keeps its speakers and lines. */
export function readInstead(t: Task): Task {
  const { byEar: _, transcribe: _target, listen, ...written } = t;
  return listen ? { ...written, context: listen } : written;
}

/** In dedicated listening practice the point is to hear even a familiar scene. */
export function withReading(l: Lesson, graded?: string): Lesson {
  if (l.kind === 'listen' || l.kind === 'radio' || !l.tasks.some((t) => t.byEar)) return l;
  return {
    ...l,
    tasks: l.tasks.map((t) => (t.byEar && !(t.transcribe && t.id === graded) ? readInstead(t) : t)),
  };
}

export function needs(t: Task, kind: LessonKind, skill: Skill) {
  if (skill === 'speak') return !t.byVoice && ['speak', 'respond', 'talk'].includes(t.kind);
  // The words to listen for belong to the broadcast after them, so they wait with it.
  const before = kind === 'radio' && t.kind === 'pairs';
  return !!t.listen || before || isHeard(t, kind) || hasClips(t);
}

const skills = (paused?: Paused) => Object.keys(paused ?? {}) as Skill[];
/** The pauses that are not over. A clock that was moved back ends them too. */
export const still = (paused: Paused | undefined, now: number): Paused =>
  Object.fromEntries(
    Object.entries(paused ?? {}).filter(([, until]) => until > now && until <= now + PAUSE)
  );

export const blocked = (t: Task, kind: LessonKind, paused?: Paused) =>
  skills(paused).some((skill) => needs(t, kind, skill));
/** Nothing in the lesson can be done during the pause. */
export const waits = ({ tasks, kind }: Lesson, paused?: Paused) =>
  tasks.length > 0 && tasks.every((t) => blocked(t, kind, paused));
