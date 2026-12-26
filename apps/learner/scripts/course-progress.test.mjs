import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { createProgress } from './course-progress.mjs';

const profile = (...completed) => ({
  lang: 'ru',
  completed,
  mistakes: [],
  drafts: {},
  sessions: {},
});
async function post(handler, payload, headers = {}, method = 'POST') {
  const req = Readable.from([Buffer.from(JSON.stringify(payload))]);
  req.method = method;
  req.headers = {
    host: '127.0.0.1:8086',
    origin: 'http://127.0.0.1:8086',
    'content-type': 'application/json',
    ...headers,
  };
  req.socket = { remoteAddress: '127.0.0.1', localAddress: '127.0.0.1', localPort: 8086 };
  const res = new EventEmitter();
  let sent = '';
  res.writeHead = (status) => (res.status = status);
  res.end = (text = '') => (sent = text);
  await handler(req, res);
  return { status: res.status, data: sent ? JSON.parse(sent) : undefined };
}
const place = () => join(mkdtempSync(join(tmpdir(), 'course-progress-')), 'progress');

test('a copy is kept, and given to whoever does not know it', async () => {
  const folder = place();
  const it = createProgress(folder);
  assert.equal((await post(it, { known: null })).status, 204);
  const first = await post(it, { known: null, profile: profile('a') });
  assert.equal(first.status, 200);
  assert.deepEqual(Object.keys(first.data), ['rev']);
  assert.equal((await post(it, { known: first.data.rev })).status, 204);
  // Another process of the server finds it.
  const other = await post(createProgress(folder), { known: null });
  assert.deepEqual(other.data, { rev: first.data.rev, profile: profile('a') });
});

test('nobody writes over what they have not seen', async () => {
  const it = createProgress(place());
  const { rev } = (await post(it, { known: null, profile: profile('a') })).data;
  for (const known of [null, 'something']) {
    const refused = await post(it, { known, profile: profile('b') });
    assert.deepEqual(refused.data, { rev, profile: profile('a') });
  }
  const next = await post(it, { known: rev, profile: profile('b', 'a') });
  assert.equal(next.status, 200);
  assert.notEqual(next.data.rev, rev);
  assert.deepEqual((await post(createProgress(place()), { known: rev })).data, { rev: null });
});

test('each day begins with a copy of the day before, and two weeks of them stay', async () => {
  const folder = place();
  let day = 1;
  const it = createProgress(folder, () => new Date(2027, 0, day, 12).getTime());
  let known = null;
  for (day = 1; day <= 20; day++)
    for (const part of ['', 'x'])
      known = (await post(it, { known, profile: profile(day + part) })).data.rev;
  const copies = readdirSync(folder).filter((name) => name !== 'now.json');
  assert.equal(copies.length, 14);
  assert.deepEqual(copies.sort().at(-1), '2027-01-20.json');
  const last = JSON.parse(readFileSync(join(folder, '2027-01-20.json'), 'utf8'));
  assert.deepEqual(last.completed, ['19x']);
});

test('other sites and other shapes never reach the file, and a broken file is not replaced', async () => {
  const folder = place();
  const it = createProgress(folder);
  const good = { known: null, profile: profile('a') };
  assert.equal((await post(it, good, { origin: 'https://example.invalid' })).status, 403);
  assert.equal((await post(it, good, {}, 'GET')).status, 405);
  for (const bad of [
    [],
    {},
    { known: 5 },
    { known: null, profile: 'x' },
    { known: null, profile: { ...profile(), completed: 'a' } },
    { known: null, profile: { ...profile(), sessions: undefined } },
    { ...good, path: '/etc/passwd' },
  ])
    assert.equal((await post(it, bad)).status, 400, JSON.stringify(bad));
  assert.equal(existsSync(folder), false);
  await post(it, good);
  writeFileSync(join(folder, 'now.json'), '{"completed":[');
  assert.equal((await post(it, { known: null, profile: profile('b') })).status, 500);
  assert.equal(readFileSync(join(folder, 'now.json'), 'utf8'), '{"completed":[');
});
