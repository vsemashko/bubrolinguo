import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advance,
  evaluate,
  initial,
  modeOf,
  open,
  ready,
  restore,
  said,
  start,
  type Input,
} from '../src/concert/engine.ts';
import { blocked } from '../src/concert/pause.ts';
import { local, type Lesson } from '../src/concert/schema.ts';
import { letterBoard, undoLetter, wordToSpell } from '../src/concert/spelling.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords } from '../src/course/vocabulary.ts';

const words = courseWords(books([topic01, topic02]));
const card = (pl: string) => words.find((w) => w.pl === pl)!.tasks.card;
const input = (text: string, mode: Input['mode'] = 'letters'): Input => ({
  text,
  mode,
  picks: [],
  helped: false,
});

test('every word and expression can be built, undone and checked without entering separators', () => {
  for (const { pl, tasks } of words) {
    const t = tasks.card;
    assert.equal(wordToSpell(t), pl);
    let text = '';
    for (const ch of pl.match(/[\p{L}\p{N}]/gu)!) {
      const board = letterBoard(pl, text, ready(t, input(text)));
      assert(
        board.keys.some((k) => k.letter === ch && k.left > 0),
        pl + ' after ' + text
      );
      const next = board.add(ch);
      assert.equal(undoLetter(next), text, pl);
      text = next;
    }
    assert.equal(text, pl);
    assert.equal(ready(t, input(text)), true, pl);
    assert.equal(evaluate(t, input(text)).verdict, 'correct', pl);
    assert.equal(letterBoard(pl, text).add('a'), text);
  }
});

test('repeated letters share a stable key, run out, and return on undo', () => {
  const keys = (text: string) => letterBoard('sąsiad', text).keys;
  const left = (text: string) => keys(text).find((key) => key.letter === 's')!.left;
  assert.equal(left(''), 2);
  assert.equal(left('Są'), 1);
  assert.equal(left('sąs'), 0);
  assert.equal(letterBoard('sąsiad', 'sąs').add('s'), 'sąs');
  assert.equal(letterBoard('sąsiad', 'sąs').add('x'), 'sąs');
  assert.equal(left(undoLetter('sąs')), 1);
  for (const draft of ['s', 'sąsi', 'sąsiad'])
    assert.deepEqual(
      keys(draft).map((k) => k.letter),
      keys('').map((k) => k.letter)
    );
  assert.deepEqual(keys('są'), keys('sa\u0328'));
});

test('a short word is a choice and the keyboard does not spell the answer in order', () => {
  assert(letterBoard('w', '').keys.length >= 3);
  for (const { pl } of words) {
    if (pl.length < 2 || pl.includes(' ')) continue;
    const row = letterBoard(pl, '')
      .keys.map((k) => k.letter)
      .join('');
    assert(!row.startsWith(pl), pl);
  }
});

test('a letter at the end of one word opens the next, even when typing came first', () => {
  const phrase = 'umówić się, że';
  const next = letterBoard(phrase, 'Umówić si').add('ę');
  assert.equal(next, 'Umówić się, ');
  assert.equal(undoLetter(next), 'Umówić si');
  assert.equal(letterBoard(phrase, 'Umówić się').add('ż'), next + 'ż');
  assert.equal(letterBoard(phrase, 'Umówić się').prefix, 'Umówić się');
  assert.equal(letterBoard(phrase, next).rest, '__');
  assert.equal(undoLetter(''), '');
});

test('a short first word is not the length of the whole expression', () => {
  const phrase = card('na wszelki wypadek');
  assert.equal(local(phrase.hint, 'ru'), 'В первом слове две буквы.');
  assert.equal(local(phrase.hint, 'en'), 'The first word has two letters.');
});

test('an unfinished spelling cannot pass as a typo, but a shorter synonym can still be checked', () => {
  const t = card('pączek');
  for (const text of ['', 'pą', 'pącze']) {
    assert.equal(ready(t, input(text)), false);
    assert.equal(evaluate(t, input(text)).verdict, 'retry');
  }
  assert.equal(evaluate(t, input('kecząp')).verdict, 'retry');
  const short = card('dać radę');
  const draft = input('zdołać');
  assert(ready(short, draft));
  assert.equal(evaluate(short, draft).verdict, 'correct');
  const board = letterBoard('dać radę', draft.text, ready(short, draft));
  assert.equal(board.prefix, draft.text);
  assert.equal(board.rest, '');
  const plain = input('zdolac');
  assert(ready(short, plain));
  assert.deepEqual(evaluate(short, plain), evaluate(short, input('zdolac', 'keys')));
  assert.equal(ready(short, input('zdlać')), false, 'a typo is not a complete synonym');
  assert.equal(letterBoard('tutaj', 'tu', true).add('t'), 'tut');
  assert.equal(ready(t, input('pąk'), ['pąk']), true);
});

test('a dictated or typed word and a built word use the same Polish answer and memory key', () => {
  const t = card('pączek');
  for (const mode of ['keys', 'letters'] as const) {
    assert.equal(evaluate(t, input('PĄCZEK.', mode)).verdict, 'correct');
    assert.equal(evaluate(t, input('paczek', mode)).note, 'marks');
    assert.equal(said(t, input('pączek', mode)), 'pączek');
    assert.equal(evaluate(t, input('pączki', mode)).verdict, 'retry');
  }
  assert.equal(blocked(t, 'words', { listen: 1, speak: 1 }), false);
  assert.equal(modeOf(t, input('')), 'letters');
  assert.equal(modeOf(t, { text: '', picks: [], helped: false }), 'keys');
  const review = { ...t, shows: undefined };
  assert.equal(wordToSpell(review), undefined);
  assert.equal(modeOf(review, input('')), 'keys');
});

test('a paused card keeps its draft, a mistake returns empty, and a correction is logged once', () => {
  const task = card('pączek');
  const lesson: Lesson = {
    id: 'words',
    kind: 'words',
    title: 'Words',
    goal: 'Recall',
    actor: 'szarlotka',
    tasks: [task],
  };
  const p = initial('ru');
  const session = { ...start(lesson, p), input: input('pąc') };
  const saved = restore(JSON.stringify({ ...p, sessions: { words: session } }), 'ru');
  const back = open(saved, lesson, false);
  assert.deepEqual(back.input, session.input);
  const mistake = { ...back, input: input('kecząp') };
  const retry = advance(saved, mistake, evaluate(task, mistake.input));
  assert.deepEqual(retry.session.queue, [task.id]);
  assert.equal(retry.session.input.text, '');
  assert.deepEqual(retry.profile.mistakes, [task.id]);
  const fixed = { ...retry.session, input: input('pączek', 'keys') };
  const end = advance(retry.profile, fixed, evaluate(task, fixed.input));
  assert.equal(end.session.queue.length, 0);
  assert.deepEqual(
    end.session.log.map((a) => [a.id, a.verdict]),
    [
      [task.id, 'retry'],
      [task.id, 'correct'],
    ]
  );
});
