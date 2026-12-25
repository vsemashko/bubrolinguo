import test from 'node:test';
import assert from 'node:assert/strict';
import { clear } from '../../../assets/words/clear.mjs';
import { pictures } from '../../../assets/words/index.mjs';
import { kit } from '../../../assets/words/kit.mjs';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const units = [topic01, topic02].flatMap((t) => t.units).map((u) => u.vocabulary!.map((w) => w.pl));
const words = units.flat();

test('every word of the course has a picture of its own', () => {
  assert.equal(new Set(words).size, words.length);
  assert.deepEqual(
    words.filter((w) => !Object.hasOwn(pictures, w)),
    []
  );
});

test('a picture that is asked about knows which others one could take for it', () => {
  const named = Object.entries(clear);
  assert(named.length > words.length * 0.8, 'most of the pictures need no words');
  for (const [word, doubles] of named) {
    const unit = units.find((u) => u.includes(word));
    assert(unit, word + ' is not in the course');
    assert(!doubles.includes(word));
    assert.deepEqual(
      doubles.filter((w) => !unit.includes(w)),
      [],
      word
    );
    assert(unit.length - doubles.length > 3, word + ' has nothing to stand beside');
  }
});

/** How many numbers a command of a path takes. A browser draws nothing after a wrong one. */
const takes: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, Z: 0 };
const N = '(?:[\\s,]*[-+]?(?:\\d+\\.?\\d*|\\.\\d+))';
const number = RegExp(N, 'g');
/** The two flags of an arc may stand right before the next number: „0 0 1 0-29”. */
const arc = RegExp(`^(?:${N}{3}(?:[\\s,]*[01]){2}${N}{2})+\\s*$`);
const wellFormed = (d: string) =>
  [...d.matchAll(/([a-z])([^a-z]*)/gi)].every(([, letter, rest]) => {
    const command = letter.toUpperCase();
    if (command === 'A') return arc.test(rest);
    const count = rest.match(number)?.length ?? 0;
    return takes[command] ? count > 0 && count % takes[command] === 0 : command === 'Z' && !count;
  });

test('a picture can be drawn at every moment', () => {
  const found = Object.entries(pictures).flatMap(([name, { ms, still, draw }]) => {
    const k = kit('scope');
    const first = draw(still, k);
    const frames = [first, ...[0, 0.2, 0.4, 0.6, 0.8, 0.99].map((t) => draw(t, k))];
    return Object.entries({
      'takes 3 to 6.5 seconds': ms >= 3000 && ms <= 6500,
      'has numbers only': !/NaN|undefined|Infinity/.test(frames.join('')),
      'has whole paths': frames.every((f) =>
        [...f.matchAll(/ d="([^"]*)"/g)].every(([, d]) => wellFormed(d))
      ),
      'is light enough to move': Math.max(...frames.map((f) => f.length)) < 45_000,
      // The app draws the still and all that follows with one kit.
      'looks the same when it is drawn again': draw(still, k) === first,
      'keeps its paints apart from other pictures': [...first.matchAll(/ id="([^"]*)"/g)].every(
        ([, id]) => id.startsWith('scope')
      ),
    }).flatMap(([rule, kept]) => (kept ? [] : [name + ': ' + rule]));
  });
  assert.deepEqual(found, []);
});
