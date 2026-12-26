import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { createFiles } from './static-files.mjs';

const script = 'const words = ["okienko"];'.repeat(400);
const folder = mkdtempSync(join(tmpdir(), 'static-files-'));
const root = join(folder, 'dist');
mkdirSync(join(root, '_expo/static'), { recursive: true });
writeFileSync(join(folder, 'secret.json'), '{}');
writeFileSync(join(root, 'index.html'), '<title>Bubrolinguo</title>');
writeFileSync(join(root, '_expo/static/index-61cdd6.js'), script);
writeFileSync(join(root, 'line.m4a'), Buffer.from(Array.from({ length: 5000 }, (_, i) => i % 256)));

const files = createFiles(root);
async function get(url, headers = {}, from = files) {
  const out = {};
  await from(
    { url, headers },
    {
      writeHead: (status, head) => Object.assign(out, { status, head }),
      end: (body) => (out.body = body),
    }
  );
  return out;
}

test('a file comes with its type, and a folder with its page', async () => {
  const sound = await get('/line.m4a?again=1');
  assert.equal(sound.status, 200);
  assert.equal(sound.head['Content-Type'], 'audio/mp4');
  assert.equal(sound.body.length, 5000);
  const page = await get('/');
  assert.equal(page.head['Content-Type'], 'text/html; charset=utf-8');
  assert.match(String(page.body), /Bubrolinguo/);
});

test('Safari plays a recording only when it knows how long the file is', async () => {
  for (const url of ['/', '/line.m4a', '/_expo/static/index-61cdd6.js'])
    for (const headers of [{}, { 'accept-encoding': 'gzip' }]) {
      const { head, body } = await get(url, headers);
      assert.equal(head['Content-Length'], body.length, url);
    }
});

test('a player may ask for a part of a recording', async () => {
  const part = async (range) => {
    const { status, head, body } = await get('/line.m4a', { range });
    return [status, head['Content-Range'], body?.length, body?.[0]];
  };
  assert.deepEqual(await part('bytes=0-1'), [206, 'bytes 0-1/5000', 2, 0]);
  assert.deepEqual(await part('bytes=4990-'), [206, 'bytes 4990-4999/5000', 10, 4990 % 256]);
  assert.deepEqual(await part('bytes=-5'), [206, 'bytes 4995-4999/5000', 5, 4995 % 256]);
  assert.deepEqual(await part('bytes=4998-9000'), [206, 'bytes 4998-4999/5000', 2, 4998 % 256]);
  assert.deepEqual(await part('bytes=5000-'), [416, 'bytes */5000', undefined, undefined]);
  assert.equal((await part('bytes=0-1,4-5'))[0], 200, 'several parts at once are not needed');
  assert.equal((await part('bytes=-'))[0], 200);
  // A packed text has other bytes than the file.
  const text = { range: 'bytes=0-1', 'accept-encoding': 'gzip' };
  assert.equal((await get('/_expo/static/index-61cdd6.js', text)).status, 200);
});

test('nothing outside the folder is given away', async () => {
  assert.equal((await get('/nothing.js')).status, 404);
  assert.equal((await get('/..%2fsecret.json')).status, 403);
  assert.equal((await get('/%')).status, 404);
});

test('texts travel packed to whoever can unpack them', async () => {
  const url = '/_expo/static/index-61cdd6.js';
  const packed = await get(url, { 'accept-encoding': 'gzip, deflate, br' });
  assert.equal(packed.head['Content-Encoding'], 'gzip');
  assert.equal(packed.head.Vary, 'Accept-Encoding');
  assert.ok(packed.body.length < script.length / 10);
  assert.equal(String(gunzipSync(packed.body)), script);
  assert.equal(String((await get(url)).body), script);
  const sound = await get('/line.m4a', { 'accept-encoding': 'gzip' });
  assert.equal(sound.head['Content-Encoding'], undefined);
});

test('a new export is seen at once, and a name with a hash is loaded once', async () => {
  const all = { 'accept-encoding': 'gzip' };
  assert.equal((await get('/', all)).head['Cache-Control'], 'no-cache');
  assert.match((await get('/_expo/static/index-61cdd6.js')).head['Cache-Control'], /immutable/);
  writeFileSync(join(root, 'index.html'), '<title>Bubrolinguo 2</title>');
  assert.match(String(gunzipSync((await get('/', all)).body)), /Bubrolinguo 2/);
});

test('a page opened during an export can still load its hashed scripts, never old HTML', async () => {
  const previous = join(folder, 'dist-old');
  const scripts = join(previous, '_expo/static/js/web');
  mkdirSync(scripts, { recursive: true });
  const url = '/_expo/static/js/web/__common-' + 'e'.repeat(32) + '.js';
  writeFileSync(join(previous, url), script);
  writeFileSync(join(previous, 'gone.html'), 'old page');
  writeFileSync(join(previous, 'app-61cdd6.js'), 'not a chunk');
  writeFileSync(join(scripts, 'app.js'), 'not hashed');
  writeFileSync(join(scripts, 'app-61cdd6.html'), 'old page');
  const from = createFiles(root, {}, previous);
  const packed = await get(url + '?again', { 'accept-encoding': 'gzip' }, from);
  assert.equal(packed.status, 200);
  assert.equal(String(gunzipSync(packed.body)), script);
  assert.equal(String((await get(url, {}, from)).body), script);
  for (const name of [
    '/gone.html',
    '/app-61cdd6.js',
    '/_expo/static/js/web/app.js',
    '/_expo/static/js/web/app-61cdd6.html',
    '/_expo/static/..%2f..%2fapp-61cdd6.js',
  ])
    assert.equal((await get(name, {}, from)).status, 404, name);
  mkdirSync(join(root, '_expo/static/js/web'), { recursive: true });
  writeFileSync(join(root, url), 'current');
  assert.equal(String((await get(url, {}, from)).body), 'current');
});

test('the first request reuses the gzip bytes prepared at export', async () => {
  const url = '/_expo/static/index-' + 'b'.repeat(32) + '.js';
  const packed = gzipSync(script, { level: 1 });
  writeFileSync(join(root, url), script);
  writeFileSync(join(root, url + '.gz'), packed);
  const sent = await get(url, { 'accept-encoding': 'gzip' });
  assert.deepEqual(sent.body, packed);
  assert.equal(sent.head['Content-Type'], 'text/javascript');
  assert.equal(String((await get(url)).body), script);
});

test('recordings are heard as soon as they are made, without a new export', async () => {
  const made = join(folder, 'public/course-audio');
  mkdirSync(made, { recursive: true });
  mkdirSync(join(root, 'course-audio'));
  writeFileSync(join(root, 'course-audio/index.json'), '{"old":1}');
  const live = createFiles(root, { '/course-audio/': made });
  assert.equal((await get('/course-audio/index.json', {}, live)).status, 404);
  writeFileSync(join(made, 'index.json'), '{"new":1}');
  const { status, head, body } = await get('/course-audio/index.json', {}, live);
  assert.deepEqual([status, head['Cache-Control'], String(body)], [200, 'no-cache', '{"new":1}']);
  const snapshot = await get('/course-audio/index.json?export', {}, live);
  assert.equal(String(snapshot.body), '{"old":1}');
  assert.equal((await get('/course-audio/..%2findex.html?export', {}, live)).status, 403);
  assert.match(String((await get('/', {}, live)).body), /Bubrolinguo/);
  assert.equal((await get('/course-audio/..%2f..%2fsecret.json', {}, live)).status, 403);
});
