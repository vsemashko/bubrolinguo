import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';

const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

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
