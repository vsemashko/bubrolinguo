import test from 'node:test';
import assert from 'node:assert/strict';
import { progress, type Session } from '../src/concert/engine.ts';

const session = (log: [string, 'correct' | 'retry'][], queue: string[], result?: string) =>
  ({
    log: log.map(([id, verdict]) => ({ id, verdict })),
    queue,
    result: result && { verdict: result },
  }) as unknown as Session;

test('the bar moves with a right answer, not one exercise later', () => {
  assert.deepEqual(progress(session([], ['a', 'b', 'c'])), { value: 0, total: 3 });
  assert.deepEqual(progress(session([], ['a', 'b', 'c'], 'correct')), { value: 1, total: 3 });
  assert.deepEqual(progress(session([['a', 'correct']], ['b', 'c'])), { value: 1, total: 3 });
});

test('a mistake neither moves the bar nor makes the lesson look longer', () => {
  assert.deepEqual(progress(session([], ['a', 'b'], 'retry')), { value: 0, total: 2 });
  assert.deepEqual(progress(session([['a', 'retry']], ['b', 'a'])), { value: 0, total: 2 });
  const last = session(
    [
      ['a', 'retry'],
      ['b', 'correct'],
    ],
    ['a'],
    'correct'
  );
  assert.deepEqual(progress(last), { value: 2, total: 2 });
});

test('an exercise that will not come back is behind the learner', () => {
  assert.deepEqual(progress(session([['a', 'retry']], ['b'])), { value: 1, total: 2 });
  assert.deepEqual(progress(session([], ['a', 'b'], 'compare')), { value: 1, total: 2 });
});
