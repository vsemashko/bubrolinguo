import test from 'node:test';
import assert from 'node:assert/strict';
import { answerTime, record } from '../src/concert/stats.ts';
import { initial, start, type Session } from '../src/concert/engine.ts';
import { path, type Topic } from '../src/course/course.ts';
import { recallLesson } from '../src/course/review.ts';
import { topic01 } from '../src/course/topic-01/index.ts';

const DAY = 24 * 3600 * 1000;
const day0 = Date.UTC(2027, 0, 5);
const [lesson] = path([topic01]);

function finished(over: Partial<Session> = {}): Session {
  const s = start(lesson, initial('ru'));
  const answer = { picks: [], text: '', helped: false };
  return {
    ...s,
    queue: [],
    ms: 90_000,
    log: [
      { ...answer, id: 'a', verdict: 'correct' },
      { ...answer, id: 'b', verdict: 'retry' },
      { ...answer, id: 'b', verdict: 'correct' },
    ],
    ...over,
  };
}
/** The topic is finished at the given moment. */
function done(topic: Topic, at: number) {
  const ids = path([topic]).map((l) => l.id);
  const stats = Object.fromEntries(ids.map((id) => [id, { at, ms: 1, wrong: [] }]));
  return { ...initial('ru'), completed: ids, stats };
}

test('time per answer ignores breaks and a clock that was moved back', () => {
  assert.equal(answerTime(1000, 4000), 3000);
  assert.equal(answerTime(1000, 500), 0);
  assert.equal(answerTime(0, 3_600_000), 120_000);
});

test('the first finish of a lesson is measured, a repeat and a look ahead are not', () => {
  const p = record(initial('ru'), finished(), day0);
  assert.deepEqual(p.stats, { [lesson.id]: { at: day0, ms: 90_000, wrong: ['b'] } });
  assert.equal(record(p, finished({ ms: 1 }), day0 + DAY), p);
  assert.equal(record(initial('ru'), finished({ preview: true }), day0).stats, undefined);
  assert.equal(record(initial('ru'), finished({ queue: ['c'] }), day0).stats, undefined);
});

test('a week after a topic ten expressions are asked without any options', () => {
  const p = done(topic01, day0);
  assert.equal(recallLesson([topic01], p, day0 + 6 * DAY), undefined);
  const l = recallLesson([topic01], p, day0 + 7 * DAY)!;
  assert.equal(l.tasks.length, 10);
  assert.equal(new Set(l.tasks.map((t) => t.id)).size, 10);
  assert(l.tasks.every((t) => t.kind === 'flash'));
  assert(l.once);
});

test('the check waits for the whole topic, happens once and survives a wrong clock', () => {
  const p = done(topic01, day0);
  const part = { ...p, completed: p.completed.slice(1) };
  assert.equal(recallLesson([topic01], part, day0 + 30 * DAY), undefined);
  assert.equal(recallLesson([topic01], p, day0 - 30 * DAY), undefined);
  const id = recallLesson([topic01], p, day0 + 7 * DAY)!.id;
  const passed = { ...p, stats: { ...p.stats, [id]: { at: day0 + 8 * DAY, ms: 1, wrong: [] } } };
  assert.equal(recallLesson([topic01], passed, day0 + 30 * DAY), undefined);
  assert.equal(recallLesson([topic01], { ...p, stats: undefined }, day0 + 30 * DAY), undefined);
});
