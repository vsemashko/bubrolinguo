import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { mkdtempSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { createLog, summary } from './course-log.mjs';

const mistake = { kind: 'task', task: 't01u1l1.04', answer: 'Dziś', verdict: 'retry', lang: 'ru' };
const lesson = { kind: 'lesson', lesson: 't01u1l1', ms: 240000, tasks: 15, wrong: ['t01u1l1.04'] };

async function post(handler, payload, headers = {}) {
  const req = Readable.from([Buffer.from(JSON.stringify(payload))]);
  req.method = 'POST';
  req.url = '/course/log';
  req.headers = {
    host: '127.0.0.1:8086',
    origin: 'http://127.0.0.1:8086',
    'content-type': 'application/json',
    ...headers,
  };
  req.socket = { remoteAddress: '127.0.0.1', localAddress: '127.0.0.1', localPort: 8086 };
  const res = new EventEmitter();
  res.writeHead = (status) => (res.status = status);
  res.end = () => undefined;
  await handler(req, res);
  return res.status;
}
const place = () => join(mkdtempSync(join(tmpdir(), 'course-log-')), 'log.jsonl');

test('a report and a finished lesson are appended one per line', async () => {
  const file = place();
  const log = createLog(file, () => 0);
  assert.equal(await post(log, mistake), 204);
  assert.equal(await post(log, lesson), 204);
  const lines = readFileSync(file, 'utf8').trim().split('\n').map(JSON.parse);
  assert.deepEqual(lines, [
    { at: '1970-01-01T00:00:00.000Z', ...mistake },
    { at: '1970-01-01T00:00:00.000Z', ...lesson },
  ]);
});

test('an exercise about a word is named after the word', async () => {
  const log = createLog(place());
  for (const task of ['t01u1w.dać radę.pick', 't01u3w.dobrze rozumiem, że.card', 'ear.t01u1l1.04b'])
    assert.equal(await post(log, { ...mistake, task }), 204, task);
});

test('other sites, large bodies and unknown fields never reach the file', async () => {
  const file = place();
  const log = createLog(file);
  assert.equal(await post(log, mistake, { origin: 'https://example.invalid' }), 403);
  assert.equal(await post(log, { ...mistake, answer: 'a'.repeat(5000) }), 413);
  assert.equal(await post(log, { ...mistake, path: '/etc/passwd' }), 400);
  assert.equal(await post(log, { ...mistake, task: '../x' }), 400);
  assert.equal(await post(log, { ...lesson, ms: 'long' }), 400);
  assert.equal(await post(log, []), 400);
  assert.equal(await post(log, { ...mistake, kind: { toString: 1, valueOf: 1 } }), 400);
  assert.equal(existsSync(file), false);
});

test('spoken sentences are kept as text and show who understands the learner better', async () => {
  const file = place();
  const log = createLog(file, () => 0);
  const spoken = { kind: 'speech', task: 't01u1l1.s08', expected: 'Nie dam rady.' };
  const entry = { ...spoken, browser: 'nie dam rana', own: 'Nie dam rady' };
  assert.equal(await post(log, entry), 204);
  assert.equal(await post(log, { ...entry, own: 'a'.repeat(2001) }), 400);
  assert.equal(await post(log, { ...entry, audio: 'AAAA' }), 400);
  const text = summary([entry, { ...entry, browser: 'nie dam rady' }, { ...entry, expected: '' }]);
  assert.match(text, /spoken sentences: 2/);
  assert.match(text, /browser got right: 1/);
  assert.match(text, /Whisper got right: +2/);
});

test('the summary shows minutes, mistakes and reported exercises', () => {
  const at = '2027-01-05T10:00:00.000Z';
  const text = summary([
    { at, ...lesson },
    { at, ...lesson, lesson: 't01u1l2', ms: 90000, tasks: 5, wrong: [] },
    { at, ...mistake },
  ]);
  assert.match(text, /t01u1l1\s+4\.0\s+7%/);
  assert.match(text, /t01u1\s+5\.5\s+5%/);
  assert.match(text, /t01u1l1\.04.*Dziś/);
});
