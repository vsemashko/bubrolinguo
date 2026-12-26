import test from 'node:test';
import assert from 'node:assert/strict';
import { marks, spokenWords } from '../src/concert/marks.ts';

const shown = (key: { text: string; missed: boolean }[]) =>
  key.map(({ text, missed }) => (missed ? '[' + text + ']' : text)).join(' ');

test('live speech shows the matched words without disclosing the rest of the model', () => {
  const phrase = ['Nie płacz, damy radę.'];
  assert.equal(shown(spokenWords('Nie płacz. Damy.', phrase, false)), 'Nie płacz, damy [___]');
  assert.equal(shown(spokenWords('NIE   płacz. Damy.', phrase, true)), 'Nie płacz, damy [radę.]');
  assert.equal(shown(spokenWords('damy damy', phrase, false)), '[___] [___] damy [___]');
  const variants = ['Pasuje mi czwartek.', 'Czwartek mi pasuje.'];
  assert.equal(shown(spokenWords('Czwartek mi', variants, false)), 'Czwartek mi [___]');
  assert.equal(shown(spokenWords('Pasuje', variants, true)), 'Pasuje [mi] [czwartek.]');
});

test('what is missing is marked in the key, and what is right stays right', () => {
  const { right, key } = marks(['mi', 'czwartek'], ['Pasuje mi czwartek.']);
  assert.deepEqual(right, [true, true]);
  assert.equal(shown(key), '[Pasuje] mi czwartek.');
});

test('a wrong form is wrong, and the right one is marked', () => {
  const { right, key } = marks(['Pasuje', 'mnie', 'czwartek'], ['Pasuje mi czwartek.']);
  assert.deepEqual(right, [true, false, true]);
  assert.equal(shown(key), 'Pasuje [mi] czwartek.');
});

test('the answer is compared with the key that is nearest to it', () => {
  const keys = ['Dam radę w czwartek.', 'W czwartek dam radę.'];
  assert.equal(shown(marks(['W', 'czwartek', 'dam'], keys).key), 'W czwartek dam [radę.]');
  assert.equal(shown(marks(['Dam', 'radę', 'w', 'środę'], keys).key), 'Dam radę w [czwartek.]');
  assert.equal(shown(marks([], keys).key), '[Dam] [radę] [w] [czwartek.]');
});

test('in a wrong order as much as possible stays right', () => {
  const { right } = marks(['jutro', 'mi', 'pasuje'], ['Pasuje mi jutro.']);
  assert.equal(right.filter(Boolean).length, 1);
  assert.deepEqual(marks(['nie', 'dam', 'nie', 'radę'], ['Nie dam rady.']).right, [
    true,
    true,
    false,
    false,
  ]);
});

test('a tile of several words is right as a whole', () => {
  const { right } = marks(['dam radę', 'o piątej'], ['Dam radę o szóstej.']);
  assert.deepEqual(right, [true, false]);
});
