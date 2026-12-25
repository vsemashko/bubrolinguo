import { isHeard } from '../concert/pause.ts';
import type { LessonKind, Task } from '../concert/schema.ts';
import type { Doing } from './show.ts';

const doings: Record<Task['kind'], Doing> = {
  choice: 'read',
  multi: 'read',
  action: 'read',
  order: 'build',
  pairs: 'match',
  type: 'write',
  write: 'write',
  speak: 'mic',
  respond: 'mic',
  flash: 'card',
  talk: 'chat',
};

/** What a character does beside an exercise while the learner thinks. */
export const doingFor = (t: Task, kind: LessonKind): Doing =>
  t.listen || isHeard(t, kind) ? 'listen' : doings[t.kind];
