import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('./shell-worker.js', import.meta.url), 'utf8');
const sum = (text) => createHash('sha256').update(text).digest('hex');

/** A browser's storage that outlives the workers. */
function storage() {
  const all = new Map();
  return {
    all,
    keys: async () => [...all.keys()],
    delete: async (name) => all.delete(name),
    open: async (name) => {
      if (!all.has(name)) all.set(name, new Map());
      const files = all.get(name);
      return {
        match: async (url) => files.get(url)?.clone(),
        put: async (url, response) => void files.set(url, response.clone()),
      };
    },
  };
}

/** One version of the app, installed in a browser. `sent`: what the server really gives out. */
function version(name, app, caches, { sent = app, broken } = {}) {
  const asked = [];
  /** How many files are on their way at the same time. */
  const line = { now: 0, most: 0 };
  const on = {};
  const self = {
    addEventListener: (event, run) => (on[event] = run),
    skipWaiting: async () => {},
    clients: { claim: async () => {}, matchAll: async () => [] },
    location: { origin: 'http://localhost' },
  };
  const FILES = Object.entries(app).map(([url, text]) => ({ url, sha256: sum(text) }));
  vm.runInNewContext(source, {
    ...{ self, caches, crypto, URL, Uint8Array, Error, setTimeout },
    SHELL: 'bubrolinguo-app-' + name,
    FILES,
    fetch: async (url) => {
      asked.push(url);
      line.most = Math.max(line.most, ++line.now);
      await new Promise((done) => setTimeout(done));
      line.now--;
      if (url === broken) throw Error('No connection');
      return new Response(sent[url]);
    },
  });
  const run = async (event) => {
    let done;
    on[event]({ waitUntil: (work) => (done = work) });
    await done;
  };
  return { asked, line, install: () => run('install'), activate: () => run('activate') };
}
const saved = async (caches, name) =>
  Object.fromEntries(
    await Promise.all(
      [...caches.all.get('bubrolinguo-app-' + name)].map(async ([url, r]) => [
        url,
        await r.clone().text(),
      ])
    )
  );

const first = { '/index.html': 'one', '/voice.m4a': 'miau', '/app-1.js': '1' };
const second = { '/index.html': 'two', '/voice.m4a': 'miau', '/app-2.js': '2' };

test('the first version is brought whole', async () => {
  const caches = storage();
  const one = version('1', first, caches);
  await one.install();
  assert.deepEqual(one.asked.sort(), Object.keys(first).sort());
  assert.deepEqual(await saved(caches, '1'), first);
});

test('several files come at the same time, but not all of them', async () => {
  const many = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`/${i}.js`, String(i)]));
  const caches = storage();
  const one = version('1', many, caches);
  await one.install();
  assert(one.line.most > 3 && one.line.most <= 6, one.line.most + ' at once');
  assert.deepEqual(await saved(caches, '1'), many);
});

test('a new version brings only what has changed, and the old one goes', async () => {
  const caches = storage();
  const one = version('1', first, caches);
  await one.install();
  await one.activate();
  const two = version('2', second, caches);
  await two.install();
  assert.deepEqual(two.asked.sort(), ['/app-2.js', '/index.html']);
  assert.deepEqual(await saved(caches, '2'), second);
  await two.activate();
  assert.deepEqual([...caches.all.keys()], ['bubrolinguo-app-2']);
});

test('a download that broke off goes on where it stopped', async () => {
  const caches = storage();
  await assert.rejects(version('1', first, caches, { broken: '/app-1.js' }).install());
  const again = version('1', first, caches);
  await again.install();
  assert.deepEqual(again.asked, ['/app-1.js']);
  assert.deepEqual(await saved(caches, '1'), first);
});

test('a saved file that is not the right one is brought again', async () => {
  const caches = storage();
  await version('1', { ...first, '/voice.m4a': 'mia' }, caches).install();
  const two = version('2', second, caches);
  await two.install();
  assert(two.asked.includes('/voice.m4a'));
  assert.deepEqual(await saved(caches, '2'), second);
});

test('a file that came damaged is not kept', async () => {
  const caches = storage();
  await version('1', first, caches).install();
  const damaged = version('2', second, caches, { sent: { ...second, '/app-2.js': '<html>' } });
  await assert.rejects(damaged.install(), /Incomplete/);
  assert(!('/app-2.js' in (await saved(caches, '2'))));
  assert.deepEqual(await saved(caches, '1'), first);
});
