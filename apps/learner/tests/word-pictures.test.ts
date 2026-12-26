import test from 'node:test';
import assert from 'node:assert/strict';
import { pictures } from '../../../assets/words/index.mjs';
import { kit } from '../../../assets/words/kit.mjs';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { loadWordPictures, pictures as web } from '../src/ui/illustrations.web.ts';

const units = [topic01, topic02].flatMap((t) => t.units).map((u) => u.vocabulary!.map((w) => w.pl));
const words = units.flat();

test('the path starts with the units and the full album keeps their pictures', async () => {
  assert.equal(new Set(words).size, words.length);
  const initial = web;
  assert.deepEqual(
    Object.keys(initial)
      .filter((w) => !w.startsWith('practice.'))
      .sort(),
    [...words].sort()
  );
  await loadWordPictures();
  assert.equal(web, pictures);
  for (const name of Object.keys(initial)) assert.equal(web[name], initial[name], name);
  assert(Object.hasOwn(web, 'owoc'));
  assert(Object.hasOwn(web, 'wyślij pinezkę'));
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
  const stills = new Set<string>();
  const found = Object.entries(pictures).flatMap(([name, { ms, still, draw }]) => {
    const k = kit('scope');
    const first = draw(still, k);
    const frames = [first, ...[0, 0.2, 0.4, 0.6, 0.8, 0.99].map((t) => draw(t, k))];
    const original = !stills.has(first);
    stills.add(first);
    return Object.entries({
      'takes 3 to 6.5 seconds': ms >= 3000 && ms <= 6500,
      'has a still inside the loop': still >= 0 && still < 1,
      'has its own still': original,
      'moves during the loop': frames.some((frame) => frame !== first),
      'has numbers only': !/NaN|undefined|Infinity/.test(frames.join('')),
      'has whole paths': frames.every((f) =>
        [...f.matchAll(/ d="([^"]*)"/g)].every(([, d]) => wellFormed(d))
      ),
      'is light enough to move': Math.max(...frames.map((f) => f.length)) < 45_000,
      // The app draws the still and all that follows with one kit.
      'looks the same when it is drawn again': draw(still, k) === first,
      'has unique paint and clip IDs in its scope': frames.every((frame) => {
        const ids = [...frame.matchAll(/ id="([^"]*)"/g)].map(([, id]) => id);
        return new Set(ids).size === ids.length && ids.every((id) => id.startsWith('scope'));
      }),
    }).flatMap(([rule, kept]) => (kept ? [] : [name + ': ' + rule]));
  });
  assert.deepEqual(found, []);
});
