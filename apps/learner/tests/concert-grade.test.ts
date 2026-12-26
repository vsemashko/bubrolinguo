import assert from 'node:assert/strict';
import test from 'node:test';
import { bank, begins, gradeAnswer, matchWord } from '../src/concert/grade.ts';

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

test('another form is named even when the end of the word looks right', () => {
  for (const [typed, key] of [
    ['Jutro nie może', 'Jutro nie mogę'],
    ['Jutro nie moze', 'Jutro nie mogę'],
  ]) {
    assert.deepEqual(grade(typed, [key]), { ok: true, note: 'form', answer: key });
    assert.equal(grade(typed, [key], true).ok, false);
  }
});

test('a man and a woman say it each in their own way, and both are right', () => {
  for (const [typed, key] of [
    ['Nie odpisałam ci wczoraj', 'Nie odpisałem ci wczoraj'],
    ['Przyszłam za późno', 'Przyszedłem za późno'],
    ['Zacząłem bez ciebie', 'Zaczęłam bez ciebie'],
    ['Mogłabym przyjść jutro', 'Mógłbym przyjść jutro'],
    ['Gdzie byłeś w piątek?', 'Gdzie byłaś w piątek?'],
    ['Mieliśmy inne plany', 'Miałyśmy inne plany'],
    ['Nie zrozumielibyśmy tego', 'Nie zrozumiałybyśmy tego'],
  ]) {
    assert.deepEqual(grade(typed, [key]), { ok: true, answer: key }, typed);
    assert.deepEqual(grade(key, [typed]), { ok: true, answer: typed }, key);
  }
  assert.equal(grade('odpisałam', ['odpisałem'], true).ok, false, 'here the form is asked for');
  assert.notDeepEqual(grade('Karolina był', ['Karolina była']), {
    ok: true,
    answer: 'Karolina była',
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

test('a slip that makes another real word is no slip', () => {
  for (const [typed, key] of [
    ['wyłączyć prąd', 'włączyć prąd'],
    ['wylaczyc prad', 'włączyć prąd'],
    ['Zmienisz się ze mną?', 'Zamienisz się ze mną?'],
    ['wrócił mi książkę', 'zwrócił mi książkę'],
    ['Pociąg przejedzie o ósmej', 'Pociąg przyjedzie o ósmej'],
    ['Jutro nie moje', 'Jutro nie mogę'],
    ['Dzieci za zaproszenie', 'Dzięki za zaproszenie'],
    ['Czy mąż czas?', 'Czy masz czas?'],
  ])
    assert.equal(grade(typed, [key]).ok, false, typed);
  for (const [typed, key] of [
    ['włączyc prad', 'włączyć prąd'],
    ['włącyć prąd', 'włączyć prąd'],
    ['zwrcił mi książkę', 'zwrócił mi książkę'],
    ['Pociąg przyjedzie o ósmje', 'Pociąg przyjedzie o ósmej'],
  ])
    assert.equal(grade(typed, [key]).ok, true, typed);
});

test('a known change of meaning is protected whichever word the exercise asks for', () => {
  for (const [a, b] of [
    ['Idę spać.', 'Idę spaść.'],
    ['Włącz światło.', 'Wyłącz światło.'],
    ['Chcę malować.', 'Chcę całować.'],
  ]) {
    assert(!grade(a, [b]).ok, a);
    assert(!grade(b, [a]).ok, b);
  }
  assert(grade('Ide spac.', ['Idę spać.']).ok);
  assert(!grade('Ide spasc.', ['Idę spać.']).ok);
  assert(!grade('Wylacz swiatlo.', ['Włącz światło.']).ok);
  assert(grade('Idę spaść.', ['Idę spać.', 'Idę spaść.']).ok);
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

test('of two tiles that differ in a mark none jumps before it is clear which one is meant', () => {
  const words = ['druga', 'Mam', 'drugą', 'trzecią'];
  assert.equal(matchWord('drugą', words, []), 2);
  assert.equal(matchWord('druga', words, []), -1, 'perhaps there is no ą on this keyboard');
  assert.equal(matchWord('druga', words, [], true), 0, 'a space says that it is what it is');
  assert.equal(matchWord('Druga', words, [0]), 2, 'the other one is taken already');
  assert.deepEqual(
    words.filter((word) => begins(word, 'Drug')),
    ['druga', 'drugą']
  );
  assert.deepEqual(
    words.filter((word) => begins(word, 'trzecia')),
    ['trzecią']
  );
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

test('punctuation of the answer sticks to no tile, a time of day stays whole', () => {
  const words = bank('x', 'Rudek się przesłyszał: śledź, nie miedź, o 17:30.', []);
  assert.deepEqual([...words].sort(), [
    '17:30',
    'Rudek',
    'miedź',
    'nie',
    'o',
    'przesłyszał',
    'się',
    'śledź',
  ]);
});
