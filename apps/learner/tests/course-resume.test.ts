import test from 'node:test';
import assert from 'node:assert/strict';
import {
  begunIn,
  currentTask,
  initial,
  open,
  resume,
  start,
  type Answer,
  type Profile,
  type Session,
} from '../src/concert/engine.ts';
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

const holding = (session: Session): Profile => ({
  ...initial('ru'),
  sessions: { [lesson.id]: session },
});

test('a lesson that was begun for real stays real when the path has moved back behind it', () => {
  // During a pause for listening the path passes over the radio. After it the radio is next again.
  const real = { ...start(lesson, initial('ru')), queue: [lesson.tasks[9].id] };
  const again = open(holding(real), lesson, true);
  assert(!again.preview);
  assert.deepEqual(again.queue, real.queue);
});

test('a look ahead is over as soon as the lesson is next', () => {
  const ahead = open(initial('ru'), lesson, true);
  assert.equal(ahead.preview, true);
  const half = { ...ahead, queue: ahead.queue.slice(5) };
  assert.deepEqual(open(holding(half), lesson, true).queue, half.queue, 'the look goes on');
  // A review is put together when it is opened, so the old one has the wrong exercises.
  const tasks = lesson.tasks.map((t) => ({ ...t, id: t.id + 'b' }));
  const now = open(holding(half), { ...lesson, tasks }, false);
  assert(!now.preview);
  assert.deepEqual(
    now.queue,
    tasks.map((t) => t.id)
  );
});

test('a look ahead does not choose the exercises of the real lesson', () => {
  const ahead = open(initial('ru'), lesson, true);
  assert.equal(begunIn(holding(ahead), lesson, true), ahead);
  assert.equal(begunIn(holding(ahead), lesson, false), undefined);
  const real = start(lesson, initial('ru'));
  assert.equal(begunIn(holding(real), lesson, true), real);
});

test('a lesson remembers what was known when it began', () => {
  const p = { ...initial('ru'), mistakes: ['a'], memory: { już: { step: 0, due: 1 } } };
  const session = start(lesson, p);
  const more = { ...p, mistakes: [], memory: { ...p.memory, jeszcze: { step: 0, due: 1 } } };
  const again = open({ ...more, sessions: { [lesson.id]: session } }, lesson, false);
  assert.deepEqual(again.before, { mistakes: ['a'], memory: p.memory });
});
