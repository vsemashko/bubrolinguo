import test from 'node:test';
import assert from 'node:assert/strict';
import { actors, type Actor } from '../src/concert/schema.ts';
import { praise } from '../src/concert/praise.ts';

const everyone = Object.keys(actors) as Actor[];

test('everybody praises in their own words, and not with the same ones twice in a row', () => {
  const all = new Map<string, Actor>();
  for (const actor of everyone) {
    const words = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => praise(actor, n, 1));
    for (let i = 1; i < words.length; i++) assert.notEqual(words[i], words[i - 1]);
    assert(new Set(words).size >= 5, actor);
    for (const text of new Set(words)) {
      assert(text.length <= 18, `“${text}” does not fit beside the buttons on a phone`);
      assert.equal(all.get(text) ?? actor, actor, `“${text}” belongs to somebody else`);
      all.set(text, actor);
    }
  }
});

test('five and ten in a row are worth a word of their own', () => {
  assert.equal(praise('rudek', 3, 5), 'Pięć z rzędu!');
  assert.equal(praise('bociana', 9, 10), 'Dziesięć z rzędu!');
  assert.notEqual(praise('rudek', 3, 6), 'Pięć z rzędu!');
});
