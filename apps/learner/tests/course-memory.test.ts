import test from 'node:test';
import assert from 'node:assert/strict';
import { dayOf, isDue, remember, STEPS } from '../src/concert/memory.ts';
import { about } from '../src/course/author.ts';
import { path, type Topic } from '../src/course/course.ts';
import { reviewTasks } from '../src/course/review.ts';
import { initial, type Profile } from '../src/concert/engine.ts';
import type { Task } from '../src/concert/schema.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic } from './course-fixtures.ts';

const DAY = 24 * 3600 * 1000;
const noon = new Date(2027, 0, 5, 12).getTime();
const help = { prompt: 'Co?', hint: 'x', why: 'x' };
const task = (...expressions: string[]): Task => ({
  ...help,
  id: 'x',
  kind: 'type',
  answers: ['Nie dam rady'],
  about: expressions,
});
const right = (p: Profile, now: number, t = task('okienko')) => remember(p, t, 'correct', now);
const wrong = (p: Profile, now: number, t = task('okienko')) => remember(p, t, 'retry', now);

test('an expression comes back the next day, and each time it is known, much later', () => {
  assert.deepEqual(STEPS, [1, 3, 7, 16, 35]);
  let p = right(initial('ru'), noon);
  let now = noon;
  for (const days of [...STEPS, 35]) {
    assert(!isDue(p, 'okienko', now + (days - 1) * DAY), days + ' is early');
    now += days * DAY;
    assert(isDue(p, 'okienko', now), days + ' is due');
    p = right(p, now);
  }
});

test('the next day begins at midnight, not after twenty-four hours', () => {
  const evening = new Date(2027, 0, 5, 23, 30).getTime();
  const p = right(initial('ru'), evening);
  assert(isDue(p, 'okienko', evening + 9 * 3600 * 1000));
  assert.equal(dayOf(evening + 3600 * 1000), dayOf(evening) + 1);
});

test('more practice on the same day does not push the expression away', () => {
  const p = right(initial('ru'), noon);
  assert.equal(right(p, noon + 1000), p);
});

test('a mistake starts the expression again', () => {
  let p = right(right(initial('ru'), noon), noon + DAY);
  assert(!isDue(p, 'okienko', noon + 3 * DAY));
  p = wrong(p, noon + 2 * DAY);
  assert(isDue(p, 'okienko', noon + 3 * DAY));
  // The correction at the end of the same lesson is not a success yet.
  assert.equal(right(p, noon + 2 * DAY + 1000), p);
});

test('an answer without a verdict or an expression changes nothing', () => {
  const p = initial('ru');
  assert.equal(remember(p, task('okienko'), 'compare', noon), p);
  assert.equal(remember(p, { ...task(), about: undefined }, 'correct', noon), p);
  assert(!isDue(p, 'okienko', noon), 'nothing to repeat before it is met');
});

test('the expression is found in what the learner has to know, not in the rest of the scene', () => {
  const known = { 'dać radę': ['dam rady', 'dasz radę'], dopiero: ['dopiero'], już: ['już'] };
  const find = about(known);
  const of = (t: object) => find({ ...help, id: 'x', ...t } as Task);
  assert.deepEqual(of({ kind: 'type', answers: ['Dziś nie dam rady.'] }), ['dać radę']);
  assert.deepEqual(
    of({
      kind: 'choice',
      part: 'form',
      context: 'Kończę ___ o ósmej, już wiem.',
      options: ['już', 'dopiero'],
      correct: [1],
    }),
    ['dopiero']
  );
  assert.deepEqual(
    of({ kind: 'choice', part: 'meaning', noGloss: ['dopiero'], options: ['a'], correct: [0] }),
    ['dopiero']
  );
  assert.deepEqual(
    of({ kind: 'choice', part: 'context', listen: 'Już idę', options: ['a'], correct: [0] }),
    []
  );
  assert.deepEqual(of({ kind: 'type', answers: ['Jurek śpi'] }), [], 'whole words only');
});

/** A topic whose every tile exercise is about its own unit. */
function tagged(): Topic {
  const t = topic('t01');
  const units = t.units.map((u) => {
    const mark = (x: Task): Task => (x.part === 'context' ? x : { ...x, about: [u.id] });
    return {
      ...u,
      lessons: u.lessons.map((l) => ({ ...l, tasks: l.tasks.map(mark) })),
      reserve: u.reserve.map(mark),
    };
  });
  return { ...t, units };
}

test('a review asks what is due first, then goes on with the rest', () => {
  const t = tagged();
  const before = path([t]).filter((l) => l.id < 't01u5');
  const ids = before.flatMap((l) => l.tasks.map((x) => x.id));
  const now = noon + 10 * DAY;
  const memory = {
    t01u1: { step: 0, due: dayOf(now) - 5 },
    t01u2: { step: 1, due: dayOf(now) },
    t01u3: { step: 2, due: dayOf(now) + 1 },
    t01u4: { step: 0, due: dayOf(now) + 3 },
  };
  const p = {
    ...initial('ru'),
    completed: before.map((l) => l.id),
    seen: Object.fromEntries(ids.map((id, i) => [id, i + 1])),
    memory,
  };
  const units = (now: number) => reviewTasks([t], 't01u5', p, now).flatMap((x) => x.about ?? []);
  const today = units(now);
  assert.equal(today[0], 't01u1', 'the one that has waited longest');
  assert.equal(today[1], 't01u2');
  assert(today.includes('t01u3') || today.includes('t01u4'), 'one expression does not fill it');
  assert.equal(reviewTasks([t], 't01u5', p, now).length, 10);
});

test('every expression of the first topic is met in its unit and has a new sentence for later', () => {
  for (const unit of topic01.units) {
    for (const name of Object.keys(unit.expressions)) {
      const has = (t: Task) => !!t.about?.includes(name);
      const lessons = unit.lessons.flatMap((l) => l.tasks).filter(has).length;
      assert(lessons >= 2, unit.id + ' ' + name + ' ' + lessons);
      assert(unit.reserve.some(has), unit.id + ' has no spare sentence for ' + name);
    }
  }
});
