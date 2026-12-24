import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { ActiveSession, Bundle } from '@bubrolinguo/content-contracts';
import { mascotFor, mascotIds } from '../src/mascots/assignment.ts';

const root = new URL('../../../assets/mascots/pocket-pals/studio/learner/cast/', import.meta.url);
const fixture = JSON.parse(
  readFileSync(new URL('../../../supabase/fixture.json', import.meta.url), 'utf8')
);
const [teodor, rudek, karolina, dzejson, profesor, szarlotka, bociana] = mascotIds;
const session = (sessionId: string, lessonId?: string): ActiveSession => ({
  bundle: {
    ...fixture,
    kind: 'lesson',
    sessionId,
    lessonId,
    exercises: fixture.exercises.map((exercise: Bundle['exercises'][number], i: number) => ({
      ...exercise,
      exerciseId: 'question.' + i,
    })),
  },
  cursor: 0,
  retryIds: [],
  attempts: [],
  mediaUris: {},
  offlineReady: true,
});
const speakers = (s: ActiveSession) =>
  s.bundle.exercises.map((_, cursor) => mascotFor({ ...s, cursor }));
const runs = Array.from({ length: 64 }, (_, i) => 'run-' + i);

test('a general lesson draws a small recurring cast from all seven, independent of language and format', () => {
  const casts = runs.map((id) => speakers(session(id)));
  assert.deepEqual(new Set(casts.flat()), new Set(mascotIds));
  assert.ok(new Set(casts.map((ids) => ids.join())).size > 10);
  const a = session('a');
  a.bundle.exercises = Array.from({ length: 10 }, (_, i) => ({
    ...a.bundle.exercises[0],
    exerciseId: 'test.' + i,
  }));
  const order = speakers(a);
  assert.equal(new Set(order).size, 3);
  assert.ok(order.every((id, i) => i === 0 || id !== order[i - 1]));
  const b = structuredClone(a);
  b.bundle.kind = 'words';
  b.bundle.sourceLanguage = 'ru';
  b.bundle.exercises.forEach((e) => {
    e.type = 'listening';
    e.prompt = { en: 'another prompt', ru: 'ещё один вопрос' };
  });
  assert.deepEqual(speakers(b), order);
});

test('scenes bring back familiar pairs alongside different guests', () => {
  const guests = new Set();
  for (const id of runs) {
    const cafe = speakers(session(id, 'lesson.pl.a1.introductions.08'));
    assert.deepEqual(new Set(cafe.slice(0, 2)), new Set([karolina, rudek]));
    assert.equal(new Set(cafe).size, 3);
    guests.add(cafe[2]);
    const home = speakers(session(id, 'lesson.pl.a1.introductions.06'));
    assert.deepEqual(new Set(home.slice(0, 2)), new Set([bociana, teodor]));
  }
  assert.deepEqual(guests, new Set([teodor, dzejson, profesor, szarlotka, bociana]));
});

test('the mixed sample uses context in lessons, Words and Practice, with room for all seven', () => {
  const seen = new Set();
  for (const id of runs) {
    const s = session(id, fixture.lessonId);
    s.bundle.exercises = fixture.exercises;
    const cast = speakers(s);
    assert.ok(cast[0] === karolina || cast[0] === szarlotka);
    assert.ok(cast[1] === teodor || cast[1] === dzejson);
    assert.equal(new Set(cast).size, 3);
    cast.forEach((actor) => seen.add(actor));
    s.bundle.kind = 'words';
    delete s.bundle.lessonId;
    assert.deepEqual(speakers(s), cast);
    s.bundle.kind = 'practice';
    s.bundle.exercises = [fixture.exercises[1]];
    assert.equal(mascotFor(s), cast[1]);
  }
  assert.deepEqual(seen, new Set(mascotIds));
});

test('the original presenter returns for a retry, offline resume, and the opening character closes the lesson', () => {
  const s = session('retry', 'lesson.pl.a1.introductions.08');
  const cast = speakers(s);
  s.cursor = s.bundle.exercises.length;
  s.retryIds = ['question.1', 'question.0'];
  const original = structuredClone(s);
  assert.equal(mascotFor(s), cast[1]);
  assert.equal(mascotFor(structuredClone(s)), cast[1]);
  assert.deepEqual(s, original);
  s.retryIds.shift();
  assert.equal(mascotFor(s), cast[0]);
  s.retryIds = [];
  s.completion = {
    eventId: 'last',
    accountId: 'a',
    sessionId: 'retry',
    bundleId: 'b',
    contentVersion: '1',
    kind: 'completion',
    completedAt: '2026-12-20T00:00:00Z',
    attempts: [],
  };
  assert.equal(mascotFor(s), cast[0]);
  s.acknowledgement = { eventId: 'last', sessionId: 'retry' };
  assert.equal(mascotFor(s), cast[0]);
});

test('the native registry covers the entire cast, all six scenes and the extra Teodor takes', () => {
  const meta = JSON.parse(readFileSync(new URL('meta.json', root), 'utf8'));
  const source = readFileSync(new URL('native.ts', root), 'utf8');
  const registered = new Set(
    [...source.matchAll(/require\('([^']+\.png)'\)/g)].map((match) => match[1])
  );
  const check = (path: string, side: number, height = side) => {
    const data = readFileSync(new URL(path, root));
    assert.equal(data.readUInt32BE(16), side, path);
    assert.equal(data.readUInt32BE(20), height, path);
    if (!path.endsWith('avatar.png') && path !== 'lineup.png')
      assert.ok(registered.delete(path), path);
  };
  assert.deepEqual(
    meta.members.map(({ id }: { id: string }) => id),
    mascotIds
  );
  assert.deepEqual(Object.keys(meta.durations).sort(), [
    'correct',
    'idle',
    'lesson_complete',
    'signature',
    'try_again',
    'welcome',
  ]);
  check('lineup.png', 1400, 260);
  for (const id of mascotIds) {
    check('./' + id + '/avatar.png', 192);
    check('./' + id + '/rest.png', 288);
    check('./' + id + '/intro.png', 288);
    for (const event of Object.keys(meta.durations)) {
      const grid = meta.grids[event];
      assert.ok((grid * grid * 1000) / meta.durations[event] >= 45);
      assert.equal(2016 % grid, 0);
      const original = id === mascotIds[0] && event !== 'signature' && event !== 'idle';
      const prefix = (original ? '../' : './' + id + '/') + event;
      check(prefix + '-still.png', 288);
      for (const suffix of original ? ['', '-2', '-3'] : [''])
        check(prefix + suffix + '.png', 2016);
    }
  }
  assert.equal(registered.size, 0);
});
