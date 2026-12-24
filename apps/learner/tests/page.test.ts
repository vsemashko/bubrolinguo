import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

test('on a phone the page ends above the browser bar, so the tabs stay in sight', () => {
  const heights = [...page.matchAll(/height: ([^;]+);/g)].map((m) => m[1]);
  assert.equal(heights.at(-1), '100dvh', 'the height that is really visible wins');
  assert(heights.includes('100%'), 'older browsers need a height too');
  assert.match(page, /name="viewport"[^>]*viewport-fit=cover/, 'without it safe areas are 0');
});
