import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  gradeText,
  gradeExercise,
  recallGrade,
  replayReviews,
  queueWords,
  learningKey,
  assessmentResult,
} from '../src/index.ts';
import type { Exercise, Attempt } from '../../content-contracts/src/index.ts';
const fixture = JSON.parse(
  readFileSync(
    new URL('../../content-contracts/examples/handshake-v0.json', import.meta.url),
    'utf8'
  )
);
const exercise = fixture.exercise as Exercise;
const attempt = { ...fixture.completion.attempts[0] } as Attempt;
test('missing marks are accepted but incorrect marks and wrong words rejected', () => {
  for (const value of ['CZEŚĆ!', 'czesc', 'cześć', '  czesc  '])
    assert.equal(gradeText(value, ['cześć']).correct, true);
  for (const value of ['część', 'częsć', 'czes', 'dzień'])
    assert.equal(gradeText(value, ['cześć']).correct, false);
  assert.equal(gradeText('dzien dobry!', ['Dzień dobry']).spellingFeedback, true);
  assert.equal(gradeText('a-b', ['ab']).correct, false);
});
test('recognition is never unaided recall and reveal preserves self-report', () => {
  assert.equal(recallGrade({ ...exercise, type: 'choice' }, attempt, true), null);
  assert.equal(recallGrade(exercise, { ...attempt, hintUsed: true }, true), null);
  assert.equal(recallGrade(exercise, attempt, true), 3);
  assert.equal(
    recallGrade(
      { ...exercise, type: 'recall' },
      { ...attempt, revealed: true, selfRating: 'hard' },
      true
    ),
    2
  );
  assert.equal(recallGrade({ ...exercise, type: 'choice' }, attempt, false), null);
});
test('unknown choice identity rejected', () =>
  assert.throws(() =>
    gradeExercise(
      {
        ...exercise,
        type: 'choice',
        options: [
          { id: 'a', text: 'Hi' },
          { id: 'b', text: 'Bye' },
        ],
      },
      'forged'
    )
  ));
test('fixed oracle sequence, replay order and deduplication', () => {
  const o = JSON.parse(
    readFileSync(new URL('../decisions/scheduler-oracles.json', import.meta.url), 'utf8')
  );
  const events = o.sequence.map((x: any, i: number) => ({
    eventId: String(i),
    at: x.at,
    grade: x.grade,
  }));
  for (let i = 1; i <= events.length; i++)
    assert.deepEqual(
      JSON.parse(JSON.stringify(replayReviews(events.slice(0, i)))),
      o.sequence[i - 1].card
    );
  assert.deepEqual(replayReviews([...events].reverse()), replayReviews(events));
  assert.deepEqual(replayReviews([...events, events[0]]), replayReviews(events));
  assert.throws(() => replayReviews([...events, { ...events[0], grade: 1 }]));
});
test('early successful extra practice cannot extend recall interval', () => {
  const a = { eventId: 'a', at: '2026-09-12T10:00:00Z', grade: 3 as const };
  assert.deepEqual(
    replayReviews([a, { eventId: 'b', at: '2026-09-12T10:01:00Z', grade: 3 }]),
    replayReviews([a])
  );
  assert.equal(
    replayReviews(
      Array.from({ length: 100 }, (_, i) => ({
        eventId: String(i),
        at: '2026-09-12T10:00:00Z',
        grade: null,
      }))
    ),
    undefined
  );
});
test('overlapping packs have one history and due reviews precede new words', () => {
  const a = { wordId: 'a', meaningId: 'a.1' },
    b = { wordId: 'b', meaningId: 'b.1' },
    c = { wordId: 'c', meaningId: 'c.1' };
  assert.deepEqual(
    queueWords(
      [
        [b, a],
        [a, c],
      ],
      new Map([[learningKey(a), '2026-09-11T00:00Z']]),
      new Set([learningKey(a)]),
      1,
      '2026-09-12T00:00Z'
    ),
    [a, b]
  );
});
test('assessment 7 retains boundary; 8 unlocks only assessed plus immediate implemented successor', () => {
  assert.deepEqual(assessmentResult(7, ['1', '2', '3', '4'], ['1', '2'], '3', ['1']), ['1']);
  assert.deepEqual(assessmentResult(8, ['1', '2', '3', '4'], ['1', '2'], '3', ['1']), [
    '1',
    '2',
    '3',
  ]);
  assert.throws(() => assessmentResult(8, ['1', '2'], ['1', '2'], 'planned', ['1']));
  assert.throws(() => assessmentResult(8, ['1', '2', '3', '4'], ['1', '2'], '4', ['1']));
});
