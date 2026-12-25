import assert from 'node:assert/strict';
import { test } from 'node:test';
import { arriving, beside, solved } from '../src/concert/aloud.ts';
import type { Task } from '../src/concert/schema.ts';

const rest = { id: 't.01', hint: '', why: '' };
const gap: Task = {
  ...rest,
  kind: 'choice',
  prompt: { ru: 'Выбери подходящее слово.', en: 'Choose the word that fits.' },
  context: 'Umówiłem się ___ fryzjera.',
  options: ['do', 'u', 'na'],
  correct: [0],
};
const translation: Task = {
  ...rest,
  kind: 'order',
  prompt: { ru: 'Собери перевод из слов.', en: 'Build the translation.' },
  context: { ru: 'Мне подходит четверг.', en: 'Thursday suits me.' },
  words: ['Pasuje', 'mi', 'czwartek', 'jest'],
  answers: ['Pasuje mi czwartek.'],
};

test('a sentence with a gap is not read before the gap is filled', () => {
  assert.equal(beside(gap), undefined);
  assert.equal(beside({ ...gap, context: 'Pasuje mi czwartek.' }), 'Pasuje mi czwartek.');
});

test('a question in Polish is read when there is nothing else beside the character', () => {
  assert.equal(beside({ ...gap, context: undefined, prompt: 'Co to jest?' }), 'Co to jest?');
  assert.equal(beside({ ...gap, context: undefined }), undefined);
});

test('a text in the language of the learner is not read', () => {
  assert.equal(beside(translation), undefined);
});

test('a recording and a talk have keys of their own', () => {
  assert.equal(beside({ ...gap, context: undefined, listen: 'Dzień dobry.' }), undefined);
  assert.equal(
    beside({ ...gap, context: undefined, prompt: 'Co?', lines: [['teodor', 'Cześć.']] }),
    undefined
  );
  assert.equal(solved({ ...gap, listen: 'Dzień dobry.' }, ''), undefined);
});

test('a solved gap is read as a whole sentence', () => {
  assert.equal(solved(gap, ''), 'Umówiłem się do fryzjera.');
  const typed: Task = { ...rest, kind: 'type', prompt: '', context: gap.context, answers: ['do'] };
  assert.equal(solved(typed, 'do'), 'Umówiłem się do fryzjera.');
});

test('a sentence with two gaps is not read, because the answer does not say what goes where', () => {
  const two: Task = {
    ...rest,
    kind: 'type',
    prompt: '',
    context: 'Wysiadam na ___ przystanku ___.',
    answers: ['następnym'],
  };
  assert.equal(solved(two, 'następnym'), undefined);
});

test('a right translation is read in the words of the learner', () => {
  assert.equal(solved(translation, 'Czwartek mi pasuje'), 'Czwartek mi pasuje');
});

test('nothing is read after one word, a picture or something the learner has said aloud', () => {
  assert.equal(solved(translation, 'Pasuje'), undefined);
  assert.equal(solved({ ...gap, context: 'Pasuje mi czwartek.' }, ''), undefined);
  assert.equal(solved({ ...gap, options: [{ shows: 'okienko' }] }, ''), undefined);
  assert.equal(
    solved({ ...rest, kind: 'speak', prompt: '', answers: ['Pasuje mi.'] }, 'Pasuje mi.'),
    undefined
  );
});

test('a character says its sentence when an exercise with options opens', () => {
  const plain = { ...gap, context: 'Pasuje mi czwartek.' };
  assert.equal(arriving(plain), 'Pasuje mi czwartek.');
  assert.equal(arriving({ ...gap, lines: [['teodor', 'Wracam o siódmej.']] }), 'Wracam o siódmej.');
});

test('nothing is said that would give the answer away or is heard anyway', () => {
  assert.equal(arriving(gap), undefined);
  assert.equal(arriving(translation), undefined);
  assert.equal(arriving({ ...translation, context: 'Kiedy masz czas?' }), undefined);
  assert.equal(arriving({ ...gap, context: undefined, listen: 'Dzień dobry.' }), undefined);
  const talk: Task['lines'] = [
    ['teodor', 'Cześć.'],
    ['karolina', 'Hej!'],
  ];
  assert.equal(arriving({ ...gap, lines: talk }), undefined, 'a talk is read line by line');
});
