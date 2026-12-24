import test from 'node:test';
import assert from 'node:assert/strict';
import { practiceSets, type Practice } from '../src/course/practice.ts';
import { counted } from '../src/course/counted.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import { isHeard, PAUSE } from '../src/concert/pause.ts';
import { dayOf } from '../src/concert/memory.ts';

const topics = [topic01];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
/** The first lessons are done. */
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const sets = (p: Profile) =>
  Object.fromEntries(practiceSets(topics, p, now).map((s) => [s.lesson.id, s])) as Record<
    string,
    Practice
  >;
const ids = (s: Practice) => s.lesson.tasks.map((t) => t.id);

test('mistakes come newest first, from stories and broadcasts too, ten at a time', () => {
  const mistakes = ['t01u1l4.02', 't01u1l1.03', 'gone', 't01u1l2.01'];
  const { mistakes: set } = sets(after(4, { mistakes }));
  assert.equal(set.count, 3);
  assert.deepEqual(ids(set), ['t01u1l4.02', 't01u1l1.03', 't01u1l2.01']);
  assert(set.lesson.tasks.every((t) => !isHeard(t, set.lesson.kind)));
  const many = all.slice(0, 6).flatMap((l) => l.tasks.map((t) => t.id));
  const long = sets(after(6, { mistakes: many })).mistakes;
  assert.equal(long.count, many.length);
  assert.deepEqual(ids(long), many.slice(0, 10));
});

test('after a finished unit each mistake brings a new sentence like it', () => {
  const p = after(6, { mistakes: ['t01u1l1.02'] });
  const tasks = sets(p).mistakes.lesson.tasks;
  assert.equal(tasks.length, 2);
  assert(tasks[1].id.startsWith('t01u1r.'));
  assert(tasks[1].about?.some((name) => tasks[0].about?.includes(name)));
  assert.equal(sets({ ...p, seen: { [tasks[1].id]: 1 } }).mistakes.count, 1);
  assert(!ids(sets({ ...p, seen: { [tasks[1].id]: 1 } }).mistakes).includes(tasks[1].id));
});

test('a mistake leaves the list when it is solved at the first try', () => {
  const p = after(1, { mistakes: ['t01u1l1.03', 't01u1l1.02'] });
  const session = start(sets(p).mistakes.lesson, p);
  const right = advance(p, session, { verdict: 'correct' }, all);
  assert.deepEqual(right.profile.mistakes, ['t01u1l1.02']);
  const wrong = advance(p, session, { verdict: 'retry' }, all);
  const again = advance(
    wrong.profile,
    { ...wrong.session, queue: ['t01u1l1.03'] },
    { verdict: 'correct' },
    all
  );
  assert.deepEqual(again.profile.mistakes, ['t01u1l1.03', 't01u1l1.02']);
});

test('without mistakes there is nothing to correct', () => {
  assert.equal(sets(after(3)).mistakes.count, 0);
  assert.equal(sets(after(3)).mistakes.lesson.tasks.length, 0);
});

test('listening and speaking use finished lessons only and take what was met longest ago', () => {
  for (const n of [1, 6, 12]) {
    const p = after(n);
    const { listen, speak } = sets(p);
    const open = topic01.units.filter((u) => u.lessons.every((l) => p.completed.includes(l.id)));
    const known = [
      ...all.slice(0, n).flatMap((l) => l.tasks),
      ...open.flatMap((u) => [...u.reserve, ...(u.extra?.tasks ?? [])]),
    ].map((t) => t.id);
    for (const set of [listen, speak]) {
      assert(ids(set).every((id) => known.includes(id)));
      assert.equal(new Set(ids(set)).size, ids(set).length);
      assert(ids(set).length >= 4 && ids(set).length <= 10, set.lesson.id + ' after ' + n);
    }
    assert(listen.lesson.tasks.every((t) => t.listen || isHeard(t, listen.lesson.kind)));
    assert(speak.lesson.tasks.every((t) => t.kind === 'speak'));
  }
  const first = sets(after(12));
  const seen = Object.fromEntries(
    [...ids(first.listen), ...ids(first.speak)].map((id, i) => [id, i + 1])
  );
  const second = sets(after(12, { seen }));
  assert(!ids(second.listen).some((id) => ids(first.listen).includes(id)));
  assert(!ids(second.speak).some((id) => ids(first.speak).includes(id)));
});

test('a dictation hides the text and does not count as knowing the expression', () => {
  const tasks = sets(after(6)).listen.lesson.tasks.filter((t) => t.kind === 'order');
  assert(tasks.length >= 3);
  for (const t of tasks) {
    assert(t.kind === 'order' && t.answers[0] === t.listen);
    assert.equal(t.context, undefined);
    assert.equal(t.about, undefined);
  }
});

test('expressions that are due come back, whichever unit is open', () => {
  const memory = {
    'dać radę': { step: 0, due: dayOf(now) },
    najwcześniej: { step: 1, due: dayOf(now) - 2 },
    'pasuje mi': { step: 2, due: dayOf(now) + 4 },
  };
  const { recall } = sets(after(12, { memory }));
  assert.equal(recall.count, 2);
  assert.equal(recall.lesson.tasks.length, 10);
  const about = recall.lesson.tasks.slice(0, 4).flatMap((t) => t.about ?? []);
  assert(about.includes('dać radę') && about.includes('najwcześniej'));
  assert(sets(after(3)).recall.lesson.tasks.length >= 5);
  assert.equal(sets(after(0)).recall.lesson.tasks.length, 0);
});

test('a pause leaves its exercises out of mistakes, but a list of nothing else stays', () => {
  const heard = topic01.units[0].lessons.flatMap((l) => l.tasks).find((t) => t.listen)!.id;
  const paused = { listen: now + PAUSE / 2 };
  const some = sets(after(6, { mistakes: [heard, 't01u1l1.02'], paused })).mistakes;
  assert(!ids(some).includes(heard));
  assert(ids(sets(after(6, { mistakes: [heard], paused })).mistakes).includes(heard));
});

test('numbers agree with their words', () => {
  const ru = (n: number) =>
    counted(n, 'ru', ['ошибка', 'ошибки', 'ошибок'], ['mistake', 'mistakes']);
  assert.deepEqual(
    [1, 3, 5, 11, 12, 21, 24, 30, 111].map(ru),
    '1 ошибка,3 ошибки,5 ошибок,11 ошибок,12 ошибок,21 ошибка,24 ошибки,30 ошибок,111 ошибок'.split(
      ','
    )
  );
  assert.equal(counted(1, 'en', ['', '', ''], ['mistake', 'mistakes']), '1 mistake');
});
