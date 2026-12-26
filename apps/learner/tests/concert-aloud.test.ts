import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  acted,
  arriving,
  beside,
  echoOf,
  isLetter,
  laidOut,
  solved,
} from '../src/concert/aloud.ts';
import type { Line, Task } from '../src/concert/schema.ts';
import { framed } from '../src/concert/tale.ts';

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

test('the answer that is read again has the spelling of its author, and a recording if there is one', () => {
  const t: Task = { ...translation, answers: ['Pasuje mi czwartek.', 'Czwartek mi pasuje.'] };
  const none = () => false;
  assert.equal(echoOf(t, 'pasuje mi czwartek', none), 'Pasuje mi czwartek.');
  assert.equal(echoOf(t, 'czwartek mi pasuje', none), 'Czwartek mi pasuje.');
  const only = (text: string) => text === 'Pasuje mi czwartek.';
  assert.equal(echoOf(t, 'czwartek mi pasuje', only), 'Pasuje mi czwartek.');
  assert.equal(echoOf(t, 'mi czwartek pasuje', none), 'mi czwartek pasuje');
  assert.equal(echoOf(gap, '', none), 'Umówiłem się do fryzjera.');
  assert.equal(echoOf({ ...gap, listen: 'Dzień dobry.' }, '', only), undefined);
});

test('a talk is a picture of a comic: they stand in the order of speaking, each under his words', () => {
  const lines: Line[] = [
    ['narrator', 'Jest ósma.'],
    ['dzejson', 'Halo?'],
    ['karolina', 'Gdzie jesteś?'],
    ['dzejson', 'Dopiero wychodzę!'],
  ];
  const picture = framed(lines)!;
  assert.deepEqual(picture.on, ['dzejson', 'karolina']);
  assert.deepEqual(picture.sides, [undefined, 'left', 'right', 'left']);
  const three = framed([...lines, ['teodor', 'Cicho!']])!;
  assert.deepEqual(three.on, ['dzejson', 'karolina', 'teodor']);
  assert.deepEqual(three.sides, [undefined, 'left', 'middle', 'left', 'right']);
  const alone = framed(lines.slice(0, 2))!;
  assert.deepEqual([alone.on, alone.sides], [['dzejson'], [undefined, 'middle']]);
});

test('a talk that is too long, or has too many people, stays a list', () => {
  assert.equal(framed([['narrator', 'Cisza.']]), undefined);
  assert.equal(
    framed([
      ['teodor', 'a'.repeat(150)],
      ['rudek', 'b'.repeat(80)],
    ]),
    undefined
  );
  const four = (['teodor', 'rudek', 'bociana', 'karolina'] as const).map(
    (who): Line => [who, 'Tak.']
  );
  assert.equal(framed(four), undefined);
});

test('a letter is read by the learner, and laid out like a letter', () => {
  const text =
    'Szanowni Państwo! ' +
    'Proszę o zwrot drabiny, którą ktoś pożyczył w poniedziałek i której do dziś nie oddał. '.repeat(
      3
    ) +
    'Z poważaniem, Rudek';
  const letter = { ...gap, context: text };
  assert.equal(isLetter(letter), true);
  assert.equal(arriving(letter), undefined, 'nobody reads it aloud before the learner does');
  assert.equal(beside(letter), text, 'but a tap plays it');
  const page = laidOut(text);
  assert.equal(page.length, text.length, 'the words keep their places');
  assert.match(page, /^Szanowni Państwo!\nProszę/);
  assert.match(page, /oddał\.\nZ poważaniem, Rudek$/);
  assert.equal(isLetter({ ...gap, context: 'Pasuje mi czwartek.' }), false);
});

test('a long written alternative uses the full width on short screens and gaps stay editable', () => {
  const message = { ...gap, context: 'Proszę o zwrot drabiny. '.repeat(7) };
  assert(!isLetter(message));
  assert(isLetter(message, true));
  assert(!isLetter({ ...gap, context: message.context + '___' }, true));
});

test('a talk is acted by itself when everybody in it has a voice of his own', () => {
  const lines: Line[] = [
    ['narrator', 'Piątek.'],
    ['dzejson', 'Boli mnie ząb.'],
    ['karolina', 'Znowu?'],
  ];
  const talk: Task = { ...gap, context: undefined, prompt: 'Co boli Dzejsona?', lines };
  const all = () => true;
  assert.equal(acted(talk, all), lines);
  assert.equal(
    acted(talk, (who) => who !== 'karolina'),
    undefined,
    'the voice of the browser would break the scene'
  );
  assert.equal(acted({ ...talk, lines: lines.slice(1, 2) }, all), undefined, 'see arriving');
  assert.equal(acted({ ...talk, listen: 'Halo?' }, all), undefined, 'a recording starts anyway');
  assert.equal(acted(gap, all), undefined);
});
