import test from 'node:test';
import assert from 'node:assert/strict';
import { REVIEW, reviewTasks } from '../src/course/review.ts';
import { path, type Topic } from '../src/course/course.ts';
import { advance, initial, start } from '../src/concert/engine.ts';
import type { Task } from '../src/concert/schema.ts';
import { topic } from './course-fixtures.ts';

const t01 = topic('t01');
const t02 = topic('t02');
const now = Date.UTC(2027, 0, 5, 12);

/** Everything before the unit is done, in order. */
function progress(topics: Topic[], unitId: string, mistakes: string[] = []) {
  const course = path(topics);
  const before = course.slice(
    0,
    course.findIndex((l) => l.id.startsWith(unitId + 'l'))
  );
  const ids = before.flatMap((l) => l.tasks.map((t) => t.id));
  return {
    completed: before.map((l) => l.id),
    mistakes,
    seen: Object.fromEntries(ids.map((id, i) => [id, i + 1])),
  };
}
const ids = (tasks: Task[]) => tasks.map((t) => t.id);
const parts = (tasks: Task[]) => {
  const n = { meaning: 0, tiles: 0, form: 0, context: 0, own: 0 };
  for (const t of tasks) n[t.part!]++;
  return n;
};

test('a review has ten different exercises in the Duolingo mix', () => {
  for (const unit of ['t01u2', 't01u5']) {
    const tasks = reviewTasks([t01], unit, progress([t01], unit), now);
    assert.equal(new Set(ids(tasks)).size, 10);
    assert.deepEqual(parts(tasks), REVIEW);
    assert.equal(tasks[0].part, 'tiles');
    assert(tasks.every((t, i) => t.part !== 'own' || tasks[i + 1]?.part !== 'own'));
    assert(tasks.every((t) => t.id < unit));
  }
});

test('new sentences come before the ones already seen, and then the oldest', () => {
  const tasks = ids(reviewTasks([t01], 't01u2', progress([t01], 't01u2'), now));
  const { reserve } = t01.units[0];
  for (const t of reserve) if (t.part !== 'own') assert(tasks.includes(t.id), t.id);
  // The reserve has no scenes, so the two oldest ones return.
  assert(tasks.includes('t01u1l1.10') && tasks.includes('t01u1l2.01'));
});

test('what a lesson has not asked yet counts as new, and its story as met', () => {
  const told = topic('t01');
  const [first] = told.units[0].lessons;
  first.debut = first.tasks.slice(0, 3).map((t, i) => ({ ...t, id: 't01u1l1.s0' + (i + 1) }));
  const debut = ids(first.debut);
  const seen = Object.fromEntries(debut.map((id, i) => [id, i + 1]));
  const p = { completed: ['t01u1l1'], mistakes: [], seen };
  const tasks = ids(reviewTasks([told], 't01u2', p, now));
  assert(!tasks.some((id) => debut.includes(id)), tasks.join());
  assert(ids(reviewTasks([told], 't01u2', { ...p, mistakes: [debut[0]] }, now)).includes(debut[0]));
});

test('a mistake always returns, together with a similar new sentence', () => {
  const late = [...path([t01])].filter((l) => l.id.startsWith('t01u3l6'))[0].tasks[0].id;
  const p = progress([t01], 't01u5', [late, 't01u1l1.01']);
  const tasks = ids(reviewTasks([t01], 't01u5', p, now));
  assert(tasks.includes(late));
  assert(tasks.includes('t01u1l1.01'), 'a definition may take the place of tiles');
  assert(tasks.includes('t01u3r.01'));
  assert.equal(new Set(tasks).size, 10);
});

test('exercises removed from the course are skipped', () => {
  const p = progress([t01], 't01u2', ['t01u9l9.99', 'gone']);
  assert.equal(reviewTasks([t01], 't01u2', { ...p, seen: undefined }, now).length, 10);
});

test('four exercises come from this topic and six from earlier ones', () => {
  const tasks = ids(reviewTasks([t01, t02], 't02u3', progress([t01, t02], 't02u3'), now));
  assert.equal(tasks.length, 10);
  assert.equal(tasks.filter((id) => id.startsWith('t02')).length, 4);
});

test('returning to meetings reviews home vocabulary too, without drawing on unvisited units', () => {
  const topics = [t01, t02];
  const p = progress(topics, 't01u3', ['t02u1l1.01', 't02u3l1.01']);
  const practice = ids(reviewTasks(topics, 't01u3', p, now));
  assert.equal(practice.length, 10);
  assert(practice.includes('t02u1l1.01'));
  assert(practice.every((id) => /^t0[12]u[12]/.test(id)));
  const atHome = ids(reviewTasks(topics, 't02u1', initial('ru'), now));
  assert(atHome.length === 10 && atHome.every((id) => /^t01u[12]/.test(id)));
});

test('equally useful new sentences cover several units of both topics', () => {
  const topics = [t01, t02];
  const p = progress(topics, 't01u3');
  const practice = reviewTasks(topics, 't01u3', p, now);
  const count = (id: string) => practice.filter((t) => t.id.startsWith(id)).length;
  assert.deepEqual(parts(practice), REVIEW);
  assert.equal(count('t01'), 4);
  for (const id of ['t01u1', 't01u2', 't02u1', 't02u2']) assert(count(id) >= 1, id);
});

test('the first unit of a topic reviews only earlier topics, the very first has nothing to review', () => {
  const tasks = ids(reviewTasks([t01, t02], 't02u1', progress([t01, t02], 't02u1'), now));
  assert(tasks.length === 10 && tasks.every((id) => id.startsWith('t01')));
  assert.deepEqual(reviewTasks([t01], 't01u1', progress([t01], 't01u1'), now), []);
});

test('a look ahead still shows a review when nothing is finished', () => {
  assert.equal(reviewTasks([t01], 't01u3', initial('ru'), now).length, 10);
});

test('conversations and scenes that depend on an earlier choice never enter a review', () => {
  const unit = t01.units[0];
  const talk: Task = {
    id: 't01u1l6.98',
    part: 'own',
    kind: 'talk',
    prompt: 'Co dalej?',
    sample: 'Nie wiem.',
    goal: 'Powiedz.',
    hint: '…',
    why: '…',
  };
  const last = unit.lessons.at(-1)!;
  const lesson = { ...last, tasks: [...last.tasks, talk] };
  const changed = { ...t01, units: [{ ...unit, lessons: [lesson] }, ...t01.units.slice(1)] };
  const p = { ...initial('ru'), completed: [lesson.id], mistakes: [talk.id] };
  assert.equal(ids(reviewTasks([changed], 't01u2', p, now)).includes(talk.id), false);
});

test('a review leaves out what the learner cannot do now and stays as long', () => {
  const p = progress([t01], 't01u3', ['t01u1l1.10']);
  assert(ids(reviewTasks([t01], 't01u3', p, now)).includes('t01u1l1.10'));
  const tasks = reviewTasks([t01], 't01u3', p, now, (t) => t.part !== 'context');
  assert.equal(tasks.length, 10);
  assert(tasks.every((t) => t.part !== 'context'));
});

test('the profile remembers the order in which exercises were met, but not while looking ahead', () => {
  const lesson = t01.units[0].lessons[0];
  const course = path([t01]);
  let p = initial('ru');
  let s = start(lesson, p);
  for (let i = 0; i < 2; i++)
    ({ profile: p, session: s } = advance(p, s, { verdict: 'correct' }, course));
  assert.deepEqual(p.seen, { 't01u1l1.01': 1, 't01u1l1.02': 2 });
  const ahead = advance(p, start(lesson, p, { preview: true }), { verdict: 'correct' }, course);
  assert.deepEqual(ahead.profile.seen, p.seen);
});
