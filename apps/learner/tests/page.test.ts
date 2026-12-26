import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

/** Before Expo runs, only the HTML and the browser's network events are available. */
function boot(language = 'ru', type = 'navigate', missing = true) {
  const script = page.match(/<script id="startup-script">([\s\S]*?)<\/script>/);
  assert(script);
  const startup = { isConnected: true, lang: 'ru' };
  const status = { textContent: '' };
  const retry = { hidden: true, onclick: () => {} };
  const elements: Record<string, unknown> = {
    startup,
    'startup-status': status,
    'startup-retry': retry,
  };
  let timeout = () => {};
  let error: ((event: { target: { src: string; tagName: string } }) => Promise<void>) | undefined;
  let reloads = 0;
  runInNewContext(script[1], {
    document: { getElementById: (id: string) => elements[id] },
    navigator: { language, onLine: true },
    location: { reload: () => reloads++ },
    performance: { getEntriesByType: () => [{ type }] },
    fetch: async () => {
      if (!missing) throw Error('Disconnected');
      return { status: 404 };
    },
    addEventListener: (_: string, handler: typeof error) => (error = handler),
    removeEventListener: () => (error = undefined),
    setTimeout: (callback: () => void) => (timeout = callback),
    clearTimeout: () => (timeout = () => {}),
  });
  return {
    startup,
    status,
    retry,
    wait: () => timeout(),
    fail: () =>
      error?.({
        target: { src: 'http://localhost/_expo/static/js/web/index-old.js', tagName: 'SCRIPT' },
      }),
    reloads: () => reloads,
  };
}

test('slow starts offer a manual retry without interrupting the download', () => {
  assert.match(page, /<div id="root">\s*<main id="startup"/);
  const app = boot('en-US');
  assert.equal(app.startup.lang, 'en');
  assert(app.retry.hidden);
  app.wait();
  assert.equal(app.reloads(), 0);
  assert.equal(app.retry.hidden, false);
  app.retry.onclick();
  assert.equal(app.reloads(), 1);
});

test('a missing export requests new HTML once, then leaves the retry to the learner', async () => {
  const first = boot();
  await first.fail();
  await first.fail();
  assert.equal(first.reloads(), 1);
  const again = boot('ru', 'reload');
  await again.fail();
  again.wait();
  assert.equal(again.reloads(), 0);
  assert.match(again.status.textContent, /Не удалось/);
  assert.equal(again.retry.hidden, false);
});

test('a lost connection keeps the retry button on the screen', async () => {
  const app = boot('ru', 'navigate', false);
  await app.fail();
  assert.equal(app.reloads(), 0);
  assert.equal(app.retry.hidden, false);
});

test('late failures cannot reload a running app', async () => {
  const app = boot();
  app.startup.isConnected = false;
  await app.fail();
  app.wait();
  assert.equal(app.reloads(), 0);
  assert(app.retry.hidden);
});

test('on a phone the page ends above the browser bar, so the tabs stay in sight', () => {
  const heights = [...page.matchAll(/height: ([^;]+);/g)].map((m) => m[1]);
  assert.equal(heights.at(-1), '100dvh', 'the height that is really visible wins');
  assert(heights.includes('100%'), 'older browsers need a height too');
  assert.match(page, /name="viewport"[^>]*viewport-fit=cover/, 'without it safe areas are 0');
});

test('Safari before 16.4 can read the whole app, so an older iPhone does not stay empty', () => {
  const root = new URL('../../../', import.meta.url);
  const files = globSync(['apps/learner/src/**/*.{ts,tsx}', 'assets/**/*.mjs'], { cwd: root });
  assert(files.length > 150);
  // One lookbehind anywhere, and that browser runs nothing at all. A new method stops only the
  // screen that calls it.
  const unknown = /\(\?<[=!]|\.(toReversed|toSorted|toSpliced)\(|Object\.groupBy|withResolvers/;
  const broken = files.filter((file) => unknown.test(readFileSync(new URL(file, root), 'utf8')));
  assert.deepEqual(broken, []);
});
