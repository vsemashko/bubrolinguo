import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateBundle } from '../../../packages/content-contracts/src/index.ts';
import { gradeExercise } from '../../../packages/learning-domain/src/index.ts';
const fixture = JSON.parse(
  readFileSync(new URL('../../../supabase/fixture.json', import.meta.url), 'utf8')
);
const bundle = () => ({
  contractVersion: '0.1.0',
  bundleId: 'fixture.b',
  accountId: 'fixture.a',
  sessionId: 'fixture.s',
  kind: 'lesson',
  sourceLanguage: 'en',
  timezone: 'Europe/Warsaw',
  dayBucketId: 'day1',
  newWordReservations: [],
  schedulerVersion: 'fixture-only',
  contentVersion: 'fixture-e1-v1',
  gradingVersion: 'pl-normalize-v1',
  issuedAt: '2026-09-12T10:00:00Z',
  exercises: structuredClone(fixture.exercises),
  media: structuredClone(fixture.media),
});
test('current server fixture imports and canonical answer is graded without duplicate accepted variant', () => {
  const b = bundle();
  validateBundle(b);
  assert.equal(gradeExercise(b.exercises[0], 'czesc').correct, true);
});
test('content missing explanation, invalid status/language/kind and non-text answer variants reject at import', () => {
  for (const mutate of [
    (b: any) => delete b.exercises[0].explanation,
    (b: any) => (b.exercises[0].answer.accepted = [123]),
    (b: any) => (b.exercises[0].targetLanguage = 'xx'),
    (b: any) => (b.exercises[0].status = 'ready'),
    (b: any) => (b.kind = 'unknown'),
    (b: any) => (b.timezone = 'fake/zone'),
    (b: any) => (b.media[0].sha256 = '0'.repeat(64)),
  ]) {
    const b = bundle();
    mutate(b);
    assert.throws(() => validateBundle(b));
  }
});
test('incomplete listening and unknown correct choice IDs reject', () => {
  const b = bundle();
  b.exercises[2].mediaIds = [];
  assert.throws(() => validateBundle(b));
  const c = bundle();
  c.exercises[1].answer.correctOptionIds = ['not-an-option'];
  assert.throws(() => validateBundle(c));
});

test('practice bundles require exact unique source mappings for every exercise', () => {
  const b: any = bundle();
  b.kind = 'practice';
  assert.throws(() => validateBundle(b));
  const sources = b.exercises.map((e: any, i: number) => ({
    exerciseId: e.exerciseId,
    mistakeId: 'source-' + i,
  }));
  b.practiceSources = sources;
  validateBundle(b);
  sources[1].mistakeId = sources[0].mistakeId;
  assert.throws(() => validateBundle(b));
});
