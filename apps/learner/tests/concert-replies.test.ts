import test from 'node:test';
import assert from 'node:assert/strict';
import { everyReply, replyTo } from '../src/concert/call/call-replies.ts';
import { bi, type Reply, type Task } from '../src/concert/schema.ts';

const turn = (question: string, ...replies: Reply[]): Task => ({
  id: 't01u1v.01',
  kind: 'talk',
  prompt: bi('Ответь.', 'Answer.'),
  lines: [['karolina', question]],
  sample: 'Pasuje mi czwartek.',
  goal: 'Any answer.',
  hint: bi('Pasuje mi…', 'Pasuje mi…'),
  why: bi('Pasuje mi + что?', 'Pasuje mi + what?'),
  replies,
});
/** What the character hears in each answer, or nothing. */
const hears = (t: Task, ...answers: string[]) => answers.map((a) => replyTo(t, a));

test('the character repeats the day it has heard, in any form of the word', () => {
  const t = turn('Kiedy masz czas?', ['@day', '{}? Odważnie!']);
  assert.deepEqual(
    hears(t, 'Pasuje mi czwartek po pracy', 'może w środę', 'W SOBOTE', 'do wtorku', 'Piątek.'),
    ['Czwartek? Odważnie!', 'Środa? Odważnie!', 'Sobota? Odważnie!', 'Wtorek? Odważnie!'].concat(
      'Piątek? Odważnie!'
    )
  );
  // O czwartej is an hour, w środku is a place, and nie is not niedziela.
  assert.deepEqual(hears(t, 'O czwartej', 'O piątej', 'W środku', 'Nie wiem', ''), [
    ...Array<undefined>(5),
  ]);
});

test('of two days nobody knows which one is meant, but the day of the question does not count', () => {
  const t = turn('Mam okienko w niedzielę. Dasz radę?', ['@day', '{}!']);
  assert.deepEqual(hears(t, 'W piątek pracuję, wolę sobotę', 'W niedzielę nie, może w sobotę'), [
    undefined,
    'Sobota!',
  ]);
  assert.equal(replyTo(t, 'Niedziela mi pasuje'), undefined);
});

test('an hour is heard as a word or as a figure', () => {
  const t = turn('Przyjdziesz o siódmej?', ['@hour', '{}!']);
  assert.deepEqual(
    hears(
      t,
      'Dopiero po szóstej',
      'o drugiej',
      'wrócę o 16:00',
      'do 8',
      'O siódmej śpię, o ósmej nie'
    ),
    ['Szósta!', 'Druga!', 'Szesnasta!', 'Ósma!', 'Ósma!']
  );
  assert.deepEqual(
    hears(t, 'Mam 2 godziny', 'wpół do ósmej', 'o 8:30', 'za kwadrans ósma', 'o siódmej', 'o 7:00'),
    Array(6).fill(undefined)
  );
});

test('agreeing is more than a word: „nie dam rady” is no yes, „nie ma sprawy” is one', () => {
  const t = turn('Dasz radę?', ['@yes', 'Super!'], ['', 'Szkoda!']);
  assert.deepEqual(
    hears(t, 'Tak, dam radę!', 'Jasne', 'Nie ma sprawy', 'może być').concat(
      hears(t, 'Nie dam rady', 'Niestety, dobrze by było', 'Raczej nie', 'Muszę iść')
    ),
    [...Array(4).fill('Super!'), ...Array(4).fill('Szkoda!')]
  );
});

test('words, beginnings of words, phrases and two words at once', () => {
  const t = turn(
    'Przyjdziesz?',
    ['drabin*+lod*', 'both'],
    ['drabin*', 'ladder'],
    ['nie lubię|śpi*', 'no'],
    ['bar', 'bar']
  );
  assert.deepEqual(
    hears(t, 'Po co drabina i jakie lody?', 'Po co mi drabina?', 'Nie, nie lubię', 'Spię jeszcze'),
    ['both', 'ladder', 'no', 'no']
  );
  assert.deepEqual(hears(t, 'Bar!', 'Bardzo chętnie', 'Lubię, nie?'), [
    'bar',
    undefined,
    undefined,
  ]);
});

test('the first reply that fits is said, and the empty one fits anything', () => {
  const t = turn('Kiedy?', ['jutro', 'Tak szybko?'], ['', 'Dobra!']);
  assert.deepEqual(hears(t, 'Jutro!', 'Kiedyś', ''), ['Tak szybko?', 'Dobra!', 'Dobra!']);
  assert.equal(replyTo({ ...t, replies: undefined }, 'Jutro!'), undefined);
});

test('everything that can be said is known beforehand, with every day and every hour', () => {
  const t = turn('Kiedy?', ['@day', '{}?'], ['@hour', '{}!'], ['', 'Dobra!']);
  const all = everyReply(t);
  assert.equal(all.length, 7 + 20 + 1);
  assert(all.includes('Niedziela?') && all.includes('Dwudziesta!') && all.includes('Dobra!'));
  assert.deepEqual(everyReply({ ...t, replies: undefined }), []);
});
