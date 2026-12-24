import assert from 'node:assert/strict';
import test from 'node:test';
import { bank, gradeAnswer, matchWord } from '../src/concert/grade.ts';

const sentence = ['Spotkajmy się w środę.'];
const grade = (input: string, accepted = sentence, strict = false) =>
  gradeAnswer(input, accepted, strict);

test('forgives marks, case, punctuation and one slip per word, and says which it was', () => {
  assert.deepEqual(grade('spotkajmy się w środę'), { ok: true, answer: sentence[0] });
  assert.deepEqual(grade('spotkajmy sie, w srode!'), {
    ok: true,
    note: 'marks',
    answer: sentence[0],
  });
  for (const typo of ['Spotkjamy się w środę', 'Spotkamy się w środę', 'Spotkajmyy się w środę'])
    assert.equal(grade(typo).note, 'typo', typo);
  assert.equal(
    grade('nie bo będze jeszcze pracowac', ['Nie, bo będzie jeszcze pracować']).ok,
    true
  );
});

test('a wrong ending inside a sentence counts, but is named so that it can come back later', () => {
  assert.deepEqual(grade('Spotkajmy się w środa'), {
    ok: true,
    note: 'form',
    answer: sentence[0],
  });
});

test('a wrong ending is an error where the exercise is about that ending', () => {
  for (const [typed, key] of [
    ['szatnie', 'szatni'],
    ['przystankiem', 'przystanku'],
    ['ze środy na sobotą', 'ze środy na sobotę'],
    ['szkołą sklepu', 'szkoły sklepu'],
  ])
    assert.equal(grade(typed, [key], true).ok, false, typed);
  assert.equal(grade('przystnaku', ['przystanku'], true).note, 'typo');
  assert.equal(grade('srody', ['środy'], true).note, 'marks');
});

test('never forgives another word, a missing word, a number or a contrast the answer relies on', () => {
  for (const wrong of [
    'Spotkajmy się w piątek',
    'Spotkajmy w środę',
    'Nie spotkajmy się w środę',
    '',
  ])
    assert.equal(grade(wrong).ok, false, wrong);
  assert.equal(grade('17.45', ['17.55']).ok, false);
  assert.equal(
    grade('Kasza jest obok baru, kasza jest w menu', ['Kasa jest obok baru. Kasza jest w menu.'])
      .ok,
    false
  );
  assert.equal(grade('kot', ['kto']).ok, false);
});

test('picks the closest accepted answer to show', () => {
  assert.equal(grade('to jest plecka', ['Plecak', 'To jest plecak']).answer, 'To jest plecak');
});

test('typing on the keyboard finds word tiles, marks optional, without stealing a longer word', () => {
  const words = ['Mogę', 'po', 'potem', 'szóstej', 'po szóstej'];
  assert.equal(matchWord('moge', words, []), 0);
  assert.equal(matchWord('mog', words, []), -1);
  assert.equal(matchWord('szostej', words, []), 3);
  assert.equal(matchWord('szostej', words, [3]), -1);
  assert.equal(matchWord('po', words, []), -1);
  assert.equal(matchWord('po', words, [], true), 1);
  assert.equal(matchWord('potem', words, []), 2);
  assert.equal(matchWord('', words, [], true), -1);
});

test('a word bank holds every word of the answer, some distractors and a stable order', () => {
  const words = bank('05.06', 'Przy szkole przesiądź się do tramwaju.', [
    'autobusu',
    'szkoła',
    'do',
    'na',
  ]);
  for (const w of ['Przy', 'szkole', 'przesiądź', 'się', 'do', 'tramwaju'])
    assert(words.includes(w));
  assert.equal(words.filter((w) => w === 'do').length, 1);
  assert(words.length > 6);
  assert.deepEqual(
    words,
    bank('05.06', 'Przy szkole przesiądź się do tramwaju.', ['autobusu', 'szkoła', 'do', 'na'])
  );
});
