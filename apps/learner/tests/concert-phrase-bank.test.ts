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
import { dictate } from '../src/concert/dictation.ts';
import type { Lesson, Task } from '../src/concert/schema.ts';
import { cardInput, phraseBoard } from '../src/concert/spelling.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords } from '../src/course/vocabulary.ts';

const words = courseWords(books([topic01, topic02]));
const card = (pl: string) => words.find((w) => w.pl === pl)!.tasks.card;
const blank: Input = { text: '', picks: [], helped: false };
const board = (task: Task, input: Input) => {
  assert(task.kind === 'flash');
  return phraseBoard(task.answers[0], input, task.spares);
};
function choose(task: Task, input: Input, word: string, last = false): Input {
  const b = board(task, input);
  const available = b.words.flatMap((w, i) => (w === word && !b.picks.includes(i) ? [i] : []));
  assert(available.length, task.id + ' missing ' + word + ' after ' + input.text);
  const i = last ? available.at(-1)! : available[0];
  return { ...input, ...b.change([...b.picks, i]) };
}

test('the first answer method is whole words only for dictionary expressions', () => {
  const t = card('dać radę');
  assert.equal(modeOf(t, blank), 'words');
  assert.equal(modeOf(t, { ...blank, text: 'dać' }), 'keys', 'preserve an old typed draft');
  for (const mode of ['keys', 'letters'] as const)
    assert.equal(modeOf(t, { ...blank, mode }), mode);
  assert.equal(modeOf(card('pączek'), blank), 'keys');
  assert.equal(modeOf({ ...t, shows: undefined }, blank), 'keys', 'no tiles in one-week recall');
  assert.equal(modeOf(card('pączek'), { ...blank, mode: 'words' }), 'keys');
});

test('only a new card takes the last chosen method, and a single word cannot offer tiles', () => {
  const phrase = card('dać radę');
  const word = card('pączek');
  for (const mode of ['keys', 'letters', 'words']) {
    assert.equal(modeOf(phrase, cardInput(blank, 'dać radę', mode)), mode);
    assert.equal(modeOf(word, cardInput(blank, 'pączek', mode)), mode === 'words' ? 'keys' : mode);
    assert.equal(cardInput(blank, undefined, mode), blank);
  }
  for (const mode of [null, 'bank', 'invalid'])
    assert.equal(cardInput(blank, 'dać radę', mode), blank);
  for (const draft of [
    { ...blank, text: 'dać' },
    { ...blank, mode: 'keys' as const },
  ])
    assert.equal(cardInput(draft, 'dać radę', 'letters'), draft);
  const started = cardInput(blank, 'dać radę', 'letters');
  assert.equal(ready(phrase, { ...started, text: 'd' }), false);
});

test('each dictionary expression takes one tap per word, including repeats, accents and punctuation', () => {
  let total = 0;
  for (const {
    pl,
    tasks: { card: task },
  } of words) {
    if (!pl.includes(' ')) continue;
    total++;
    const tokens = pl.split(' ').map((w) => w.replace(/[,!?]+$/u, ''));
    const first = board(task, blank);
    assert.deepEqual(board(task, blank).words, first.words);
    assert.notDeepEqual(first.words.slice(0, tokens.length), tokens, pl);
    let input = blank;
    for (const word of tokens) input = choose(task, input, word);
    assert.equal(new Set(input.picks).size, tokens.length, pl);
    assert.equal(modeOf(task, input), 'words');
    assert.equal(said(task, input), pl);
    assert(ready(task, input), pl);
    assert.equal(evaluate(task, input).verdict, 'correct', pl);
  }
  assert(total >= 450);
});

test('tap to remove, drag to reorder, and undo the right copy of a repeated word', () => {
  const t = card('nie mój cyrk, nie moje małpy');
  let input = choose(t, blank, 'nie', true);
  const first = input.picks[0];
  assert.equal(first, board(t, input).words.lastIndexOf('nie'));
  input = choose(t, input, 'cyrk');
  input = choose(t, input, 'mój');
  const [a, b, c] = input.picks;
  input = { ...input, ...board(t, input).change([a, c, b]) };
  assert.equal(input.text, 'nie mój cyrk,');
  input = choose(t, input, 'nie');
  assert.notEqual(input.picks.at(-1), first);
  input = { ...input, ...board(t, input).change(input.picks.slice(1)) };
  assert.equal(input.text, 'mój cyrk nie');
  assert.equal(board(t, input).picks.at(-1), input.picks.at(-1));
});

test('switches keep text and hints, a matching tile finishes a word, and speech stays editable', () => {
  const t = card('umówić się, że');
  const typed: Input = { ...blank, text: 'umówi', mode: 'keys', helped: true };
  const b = board(t, typed);
  assert.equal(b.words[b.picks[0]], 'umówi');
  assert(b.picks[0] >= b.offered.length);
  assert.equal(b.type('ć'), 'umówić');
  assert.equal(board(t, blank).type('U'), 'U');
  let input = choose(t, typed, 'umówić');
  assert.equal(input.text, 'umówić');
  assert.equal(board(t, input).type('s'), 'umówić s');
  assert.equal(ready(t, input), false);
  assert.equal(evaluate(t, input).verdict, 'retry');
  input = choose(t, input, 'się');
  assert.equal(said(t, { ...input, mode: 'keys' }), 'umówić się,');
  const voice = dictate(t, input, 'Umówić się, że.');
  assert.equal(voice.mode, 'keys');
  assert.equal(voice.helped, true);
  assert.equal(evaluate(t, voice).verdict, 'correct');
  assert.equal(board(t, voice).picks.length, 3);
  assert.equal(ready(card('dać radę'), { ...blank, text: 'zdolac', mode: 'words' }), true);
});

test('a different ending on a whole tile is not a typing slip', () => {
  const task = card('wyciąg z konta');
  const draft: Input = { ...blank, mode: 'words', text: 'wyciąg z konto' };
  assert.equal(evaluate(task, draft).verdict, 'retry');
  assert.equal(evaluate(task, { ...draft, text: 'wyciag z konta' }).note, 'marks');
  assert.equal(evaluate(task, { ...draft, text: 'wyciąg bankowy' }).verdict, 'correct');
});

test('a saved word selection resumes as a single answer and a wrong order can be retried', () => {
  const t = card('bułka z masłem');
  const lesson: Lesson = {
    id: 'words',
    kind: 'words',
    actor: 'szarlotka',
    title: 'Words',
    goal: '',
    tasks: [t],
  };
  const p = initial('ru');
  const input = choose(t, blank, 'masłem');
  const paused = { ...start(lesson, p), input };
  const saved = restore(JSON.stringify({ ...p, sessions: { words: paused } }), 'ru');
  const back = open(saved, lesson, false);
  assert.deepEqual(back.input, input);
  const wrong = choose(t, choose(t, input, 'z'), 'bułka');
  assert(ready(t, wrong));
  assert.equal(evaluate(t, wrong).verdict, 'retry');
  const out = advance(p, { ...back, input: wrong }, evaluate(t, wrong));
  assert.deepEqual(out.session.queue, [t.id]);
  assert.equal(out.session.log.length, 1);
  assert.deepEqual(out.session.input, blank);
});
