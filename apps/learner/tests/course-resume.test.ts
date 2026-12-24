import test from 'node:test';
import assert from 'node:assert/strict';
import { currentTask, initial, resume, start, type Answer } from '../src/concert/engine.ts';
import { path } from '../src/course/course.ts';
import { topic } from './course-fixtures.ts';

const [lesson] = path([topic('t01')]);

test('a paused lesson gets corrected texts when its exercises still exist', () => {
  const session = start(lesson, initial('ru'));
  const tasks = lesson.tasks.map((t) => ({ ...t, hint: 'Nowa podpowiedź' }));
  const fresh = resume(session, { ...lesson, tasks });
  assert.equal(currentTask(fresh).hint, 'Nowa podpowiedź');
  assert.deepEqual(fresh.queue, session.queue);
});

test('a paused lesson is played out as it was when an exercise is gone', () => {
  const session = start(lesson, initial('ru'));
  const fresh = resume(session, { ...lesson, tasks: lesson.tasks.slice(1) });
  assert.equal(currentTask(fresh).id, lesson.tasks[0].id);
});

test('a paused review keeps the exercises it was opened with', () => {
  const session = start(lesson, initial('ru'));
  assert.equal(resume(session, { ...lesson, tasks: [] }), session);
});

test('a paused lesson that was longer is played out as it was', () => {
  const session = start(lesson, initial('ru'));
  const { id } = lesson.tasks[0];
  const answered: Answer = { id, picks: [0], text: '', helped: false, verdict: 'correct' };
  const later = { ...session, queue: session.queue.slice(1), log: [answered] };
  const shorter = { ...lesson, tasks: lesson.tasks.slice(1) };
  assert.equal(resume(later, shorter), later);
});
