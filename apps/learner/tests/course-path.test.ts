import test from 'node:test';
import assert from 'node:assert/strict';
import { nextLesson, path, unitOf } from '../src/course/course.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import type { Lesson } from '../src/concert/schema.ts';
import { topic } from './course-fixtures.ts';

const t01 = topic('t01');
const t02 = topic('t02');
const lessons = path([t01, t02]);

function wrong(lesson: Lesson, profile: Profile, preview = false) {
  const session = start(lesson, profile, { preview });
  return advance(
    profile,
    { ...session, input: { ...session.input, picks: [1] } },
    { verdict: 'retry' },
    lessons
  );
}

test('lessons follow one another across units and topics', () => {
  assert.equal(lessons.length, 60);
  assert.equal(nextLesson([t01], [])?.id, 't01u1l1');
  assert.equal(nextLesson([t01], ['t01u1l1', 't01u1l3'])?.id, 't01u1l2');
  assert.equal(
    nextLesson(
      [t01, t02],
      path([t01]).map((l) => l.id)
    )?.id,
    't02u1l1'
  );
  assert.equal(
    nextLesson(
      [t01],
      path([t01]).map((l) => l.id)
    ),
    undefined
  );
});

test('a unit is found by any of its lessons', () => {
  assert.equal(unitOf([t01, t02], 't02u3l4')?.id, 't02u3');
  assert.equal(unitOf([t01], 'jump'), undefined);
});

test('finishing a course lesson completes it, a lesson outside the course does not count', () => {
  const lesson = { ...lessons[0], tasks: lessons[0].tasks.slice(0, 1) };
  const done = advance(
    initial('ru'),
    start(lesson, initial('ru')),
    { verdict: 'correct' },
    lessons
  );
  assert.deepEqual(done.profile.completed, ['t01u1l1']);
  const other = { ...lesson, id: 'elsewhere' };
  const free = advance(initial('ru'), start(other, initial('ru')), { verdict: 'correct' }, lessons);
  assert.deepEqual(free.profile.completed, []);
});

test('a mistake returns at the end of a lesson, but a story or radio only remembers it', () => {
  const [plain, story] = lessons;
  const again = wrong(plain, initial('ru'));
  assert.equal(again.session.queue.at(-1), plain.tasks[0].id);
  const once = wrong(story, initial('ru'));
  assert.equal(once.session.queue.includes(story.tasks[0].id), false);
  assert.deepEqual(once.profile.mistakes, [story.tasks[0].id]);
});

test('looking ahead changes neither progress nor mistakes', () => {
  const before = initial('ru');
  for (const lesson of lessons.slice(6, 8)) {
    const after = wrong(lesson, before, true);
    assert.deepEqual(after.profile.completed, before.completed);
    assert.deepEqual(after.profile.mistakes, before.mistakes);
    assert.deepEqual(after.profile.drafts, before.drafts);
  }
});
