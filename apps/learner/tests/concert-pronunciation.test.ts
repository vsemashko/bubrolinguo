import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assessment,
  pronunciationFor,
  rateTake,
  readings,
  tally,
  type Rating,
} from '../src/concert/pronunciation.ts';
import { initial, start, evaluate, type Input } from '../src/concert/engine.ts';
import type { Task } from '../src/concert/schema.ts';
import { topic01 } from '../src/course/topic-01/index.ts';

const first = topic01.units[0].lessons[0];
const closed = first.debut!.find((t) => t.kind === 'type')!;
const free = first.debut!.at(-1)!;
const blob = new Blob(['recording'], { type: 'audio/webm;codecs=opus' });
const reference = 'pasuje ci czwartek';

test('the reference follows the accepted Polish wording, including variant order and accents', () => {
  assert('answers' in closed);
  for (const answer of closed.answers)
    assert.equal(typeof pronunciationFor(closed, answer), 'string', answer);
  assert.equal(pronunciationFor(closed, 'Czy czwartek ci pasuje?'), 'czy czwartek ci pasuje');
  assert.equal(pronunciationFor(closed, 'Zgadzasz się?', ['Zgadzasz się?']), 'zgadzasz się');
  assert.equal(pronunciationFor(free, '  Może w piątek?  '), 'może w piątek');
  assert.equal(pronunciationFor(free, 'Jutro, po szkole!'), 'jutro po szkole');
  assert.equal(pronunciationFor(free, 'S\u0301roda…'), 'środa');
});

test('different words, unsupported input and very short takes cannot get a fabricated score', () => {
  const word = { ...closed, kind: 'flash', answers: ['kasa'] } as Task;
  assert.deepEqual(pronunciationFor(word, 'kasza'), { band: 'unclear', reason: 'different' });
  assert.deepEqual(pronunciationFor(free, 'w'), { band: 'unclear', reason: 'short' });
  for (const raw of [
    'o 17:20',
    'в пятницу',
    '[[rate 20]]',
    '✺',
    'a'.repeat(321),
    'kto '.repeat(51),
  ])
    assert.equal(typeof pronunciationFor(free, raw), 'object');
});

test('a word suggestion must name a real word in this take', () => {
  assert.deepEqual(assessment({ band: 'fair', word: 2 }, reference), {
    band: 'fair',
    word: 'czwartek',
  });
  assert.deepEqual(assessment({ band: 'close' }, reference), { band: 'close' });
  assert.deepEqual(assessment({ band: 'fair', word: 1 }, 'jutro w południe'), { band: 'fair' });
  assert.deepEqual(assessment({ band: 'unclear', reason: 'noise' }, reference), {
    band: 'unclear',
    reason: 'noise',
  });
  for (const invalid of [
    null,
    {},
    false,
    { band: 'perfect' },
    { band: 'fair', word: -1 },
    { band: 'practice', word: 3 },
    { band: 'unclear', reason: 'invented' },
  ])
    assert.equal(assessment(invalid, reference), undefined);
});

test('one local audio request, never the editable text, and no effect on the answer grade', async () => {
  const controller = new AbortController();
  const states: (Rating | undefined)[] = [];
  const input: Input = { text: 'Czy czwartek ci pasuje?', helped: false, picks: [] };
  const draft = start(first, initial('ru'));
  const original = JSON.stringify(draft);
  await rateTake(
    blob,
    reference,
    controller.signal,
    (state) => states.push(state),
    async (url, opts) => {
      assert.equal(url, '/speech/pronunciation');
      assert.equal(opts.body, blob);
      assert.equal(
        new Headers(opts.headers).get('x-polish-reference'),
        encodeURIComponent(reference)
      );
      assert.equal(opts.redirect, 'error');
      return Response.json({ pronunciation: { band: 'practice', word: 2 } });
    }
  );
  assert.deepEqual(states, [{ band: 'pending' }, { band: 'practice', word: 'czwartek' }]);
  assert.equal(JSON.stringify(draft), original);
  assert.equal(evaluate(closed, input).verdict, 'correct');
  controller.abort();
  assert.equal(states.at(-1), undefined);
});

test('an edit or a second take invalidates even a delayed response for identical words', async () => {
  const old = new AbortController();
  const next = new AbortController();
  const pending = Promise.withResolvers<Response>();
  const states: (Rating | undefined)[] = [];
  const save = (state?: Rating) => states.push(state);
  const request = rateTake(blob, reference, old.signal, save, () => pending.promise);
  old.abort();
  await rateTake(blob, reference, next.signal, save, async () =>
    Response.json({ pronunciation: { band: 'fair' } })
  );
  pending.resolve(Response.json({ pronunciation: { band: 'close' } }));
  await request;
  assert.deepEqual(states.at(-1), { band: 'fair' });
});

test('bad audio and absent or malformed services leave the learner free to continue', async () => {
  for (const reply of [
    new Response('', { status: 503 }),
    Response.json({ pronunciation: { band: 'bogus' } }),
    new Response('bad json'),
  ]) {
    const states: (Rating | undefined)[] = [];
    await rateTake(
      blob,
      reference,
      new AbortController().signal,
      (state) => states.push(state),
      async () => reply
    );
    assert.equal(states.at(-1)?.band, 'unavailable');
  }
  await rateTake(
    blob,
    { band: 'unclear', reason: 'different' },
    new AbortController().signal,
    (x) => assert.equal(x?.band, 'unclear'),
    () => assert.fail('must not send a different phrase')
  );
});

test('five read-aloud prompts come from different existing speakers and only rated takes count', () => {
  assert.equal(readings.length, 5);
  assert.equal(new Set(readings.map(([who]) => who)).size, 5);
  for (const [, phrase] of readings) {
    assert.equal(typeof pronunciationFor(free, phrase), 'string');
  }
  assert.deepEqual(
    tally([undefined, { band: 'unclear', reason: 'noise' }, { band: 'unavailable' }]),
    { close: 0, judged: 0, skipped: 3 }
  );
  assert.deepEqual(
    tally([
      { band: 'fair' },
      { band: 'practice' },
      { band: 'close' },
      { band: 'close' },
      undefined,
    ]),
    { close: 2, judged: 4, skipped: 1 }
  );
});

test('a cold model may take longer than twelve seconds, but a stalled comparison still ends', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const result: (Rating | undefined)[] = [];
  const request = rateTake(
    blob,
    reference,
    new AbortController().signal,
    (value) => result.push(value),
    async (_, options) =>
      new Promise<Response>((_, reject) => {
        options.signal!.addEventListener('abort', () => reject(new Error('timeout')), {
          once: true,
        });
      })
  );
  t.mock.timers.tick(15000);
  await new Promise(setImmediate);
  assert.deepEqual(result, [{ band: 'pending' }]);
  t.mock.timers.tick(8000);
  await request;
  assert.equal(result.at(-1)?.band, 'unavailable');
});

test('one transient local 503 retries the same take, but a busy or cancelled request never retries', async () => {
  for (const [status, cancel, expected] of [
    [503, false, 2],
    [429, false, 1],
    [503, true, 1],
  ] as const) {
    const controller = new AbortController();
    const results: (Rating | undefined)[] = [];
    let requests = 0;
    await rateTake(
      blob,
      reference,
      controller.signal,
      (r) => results.push(r),
      async (_, options) => {
        requests++;
        assert.equal(options.body, blob);
        if (cancel) controller.abort();
        return requests === 1
          ? new Response(null, { status })
          : Response.json({ pronunciation: { band: 'close' } });
      }
    );
    assert.equal(requests, expected);
    assert.equal(
      results.at(-1)?.band,
      cancel ? undefined : status === 503 ? 'close' : 'unavailable'
    );
  }
});
