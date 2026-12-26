import test from 'node:test';
import assert from 'node:assert/strict';
import { isOpen, nextLesson, path, unitOf } from '../src/course/course.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import type { Lesson } from '../src/concert/schema.ts';
import { roadPage } from '../src/course/atlas.ts';
import { topic } from './course-fixtures.ts';

const t01 = topic('t01');
const t02 = topic('t02');
const topics = [t01, t02];
const lessons = path(topics);
const [a1, a2, a3, a4, a5] = t01.units;
const [b1, b2, b3, b4, b5] = t02.units;
const units = [a1, a2, b1, b2, a3, b3, a4, b4, a5, b5];

test('topics start in pairs and return one unit at a time without splitting lessons', () => {
  assert.deepEqual(
    lessons,
    units.flatMap((u) => u.lessons)
  );
  assert.deepEqual(t01.units, [a1, a2, a3, a4, a5]);
  assert.deepEqual(t02.units, [b1, b2, b3, b4, b5]);
  const third = topic('t03');
  const [c1, c2, c3, c4, c5] = third.units;
  assert.deepEqual(
    path([...topics, third]),
    [a1, a2, b1, b2, a3, c1, c2, b3, a4, c3, b4, a5, c4, b5, c5].flatMap((u) => u.lessons)
  );
});

test('each step unlocks the following one in the same order as the road', () => {
  const completed: string[] = [];
  for (const [i, expected] of units.flatMap((u) => u.lessons).entries()) {
    assert.equal(nextLesson(topics, completed), expected);
    assert(isOpen(topics, completed, expected));
    if (i + 1 < lessons.length) assert(!isOpen(topics, completed, lessons[i + 1]));
    completed.unshift(expected.id);
  }
  assert.equal(nextLesson(topics, completed), undefined);
});

test('the page includes every ready unit of the same module across topic boundaries', () => {
  for (const [i, lesson] of lessons.entries()) {
    const page = roadPage(topics, lesson);
    assert.deepEqual(
      page.sections.map((s) => s.unit),
      units
    );
    assert.equal(page.n, Math.floor(i / 6));
    assert.equal(page.sections[page.n].unit, page.current);
    assert.equal(page.sections[page.n].topic, t01.units.includes(page.current) ? t01 : t02);
    assert.equal(page.sections.filter((s) => s.behind).length, page.n);
    assert.equal(page.module, 1);
    assert.equal(page.following, undefined);
  }
});

test('a full module keeps up to four topics in progress, in their own order, with gaps for practice', () => {
  const topics = Array.from({ length: 20 }, (_, i) => topic('test' + i));
  const { sections } = roadPage(topics);
  assert.equal(sections.length, 100);
  const active = new Set<typeof t01>();
  const last = new Map<typeof t01, number>();
  let most = 0;
  for (const [i, { topic, unit }] of sections.entries()) {
    const within = topic.units.indexOf(unit);
    const previous = last.get(topic);
    if (within === 0) active.add(topic);
    else {
      assert(previous !== undefined);
      assert.equal(sections[previous].unit, topic.units[within - 1]);
      if (within === 1) assert.equal(previous, i - 1);
      else assert(i - previous >= 2 && i - previous <= 6, 'leave one to five other units');
    }
    last.set(topic, i);
    most = Math.max(most, active.size);
    if (within === 4) active.delete(topic);
  }
  assert.equal(last.size, 20);
  assert.equal(most, 4);
  assert.equal(active.size, 0);
});

test('a module holds 100 sections and the next module starts counting from one', () => {
  const topics = Array.from({ length: 21 }, (_, i) => topic('test' + i));
  const next = topics[20].units[0].lessons[0];
  const first = roadPage(topics, next, topics[19].units[4].id);
  assert.equal(first.sections.length, 100);
  assert.equal(first.n, 99);
  assert.equal(first.following, first.current);
  assert(first.sections.every((s) => s.behind));
  const second = roadPage(topics, next);
  assert.equal(second.module, 2);
  assert.equal(second.n, 0);
  assert.equal(second.sections.length, 5);
  assert.equal(second.sections[0].place, 100);
  assert.equal(second.sections[0].behind, false);
});

test('browsing or an unknown selection never changes the next lesson', () => {
  const next = lessons[12];
  const earlier = roadPage(topics, next, 't01u2');
  assert.equal(earlier.current.id, 't02u1');
  assert.equal(earlier.n, 1);
  const future = roadPage(topics, next, 't02u4');
  assert.equal(future.unit.id, 't02u4');
  assert.equal(future.current, earlier.current);
  assert.equal(roadPage(topics, next, 'planned').unit, earlier.current);
  const end = roadPage(topics, undefined);
  assert.equal(end.unit, t02.units.at(-1));
  assert(end.sections.every((s) => s.behind));
});

test('progress saved in topic order keeps every credit and fills gaps in road order', () => {
  const old = topics.flatMap((t) => t.units).flatMap((u) => u.lessons);
  for (let count = 0; count <= old.length; count++) {
    const completed = old
      .slice(0, count)
      .map((l) => l.id)
      .reverse();
    const remaining = units.flatMap((u) => u.lessons).filter((l) => !completed.includes(l.id));
    for (const lesson of old.slice(0, count)) assert(isOpen(topics, completed, lesson));
    for (const lesson of remaining) {
      assert.equal(nextLesson(topics, completed), lesson);
      completed.unshift(lesson.id);
    }
    assert.equal(nextLesson(topics, completed), undefined);
  }
});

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

test('a lesson that has to wait does not hold up the path', () => {
  const radio = lessons.findIndex((l) => l.kind === 'radio');
  const before = lessons.slice(0, radio).map((l) => l.id);
  const later = (l: Lesson) => l.kind === 'radio';
  const open = (i: number, completed: string[], wait?: typeof later) =>
    isOpen([t01, t02], completed, lessons[i], wait);
  assert.equal(nextLesson([t01, t02], before, later)?.id, lessons[radio + 1].id);
  assert(open(radio, before, later), 'it can still be chosen');
  assert(open(radio + 1, before, later));
  assert(!open(radio + 2, before, later));
  // The pause is over: radio is next again, and what was done meanwhile stays open.
  const after = [...before, lessons[radio + 1].id];
  assert.equal(nextLesson([t01, t02], after)?.id, lessons[radio].id);
  assert(open(radio + 1, after));
  assert(!open(radio + 2, after));
  // With nothing else left it is offered anyway.
  const all = path([t01]).flatMap((l) => (l.kind === 'radio' ? [] : l.id));
  assert.equal(nextLesson([t01], all, later)?.kind, 'radio');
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
