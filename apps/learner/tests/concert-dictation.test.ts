import test from 'node:test';
import assert from 'node:assert/strict';
import { dictate, speechFirst } from '../src/concert/dictation.ts';
import {
  advance,
  initial,
  start,
  tutorRequest,
  evaluate,
  modeOf,
  ready,
  said,
  type Input,
} from '../src/concert/engine.ts';
import { compose, renew } from '../src/course/variety.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const lessons = path([topic01, topic02]).filter((l) => l.debut);
const blank: Input = { text: '', picks: [], helped: false };
const first = lessons[0].debut!;
const bank = first.find((t) => t.kind === 'order')!;
const free = first.at(-1)!;

test('one tap can dictate a translation without throwing away the existing tiles or a hint', () => {
  const built: Input = { text: '', mode: 'bank', picks: [2, 1], helped: true };
  const draft = dictate(bank, built, '  ' + bank.answers[0] + '  ');
  assert.equal(modeOf(bank, draft), 'keys');
  assert.equal(said(bank, draft), bank.answers[0]);
  assert.equal(evaluate(bank, draft).verdict, 'correct');
  assert.equal(draft.helped, true);
  assert.deepEqual(draft.picks, built.picks);
  assert.equal(said(bank, { ...draft, mode: 'bank' }), said(bank, built));
  assert.equal(ready(bank, { ...draft, text: '' }), false);
});

test('dictation replaces a short reply and grows a long answer one recording at a time', () => {
  const old = { ...blank, text: 'Nie dam rady.' };
  const draft = dictate(free, old, '  Może w czwartek?  ');
  assert.equal(draft.text, 'Nie dam rady. Może w czwartek?');
  assert.equal(dictate(bank, old, 'W piątek.').text, 'W piątek.');
  assert.equal(dictate(free, old, '  '), old);
  assert.equal(dictate(free, old, 'x'.repeat(2500)).text.length, 2000);
});

test('each debut offers an oral reply to a character without changing which tasks have keys', () => {
  assert.equal(lessons.length, 30);
  for (const l of lessons) {
    const turn = l.debut!.find((t) => t.kind === 'type')!;
    assert(speechFirst(turn), turn.id);
    assert.equal(modeOf(turn, blank), 'keys');
    assert(!speechFirst(bank));
    assert.equal(speechFirst(l.debut!.at(-1)!), !l.id.endsWith('l6'), l.id);
  }
});

test('switching back to the bank does not put an abandoned dictation in conversation history', () => {
  const built: Input = { mode: 'bank', text: 'Niewysłana próba', picks: [3, 5], helped: false };
  const p = initial('ru');
  const lesson = { ...lessons[0], tasks: [bank, free] };
  const { session } = advance(p, { ...start(lesson, p), input: built }, { verdict: 'correct' }, [
    lesson,
  ]);
  assert.equal(session.log[0].text, '');
  assert.deepEqual(tutorRequest(session, 'ru').history, []);
});

test('repeat lessons offer one translation aloud and keep both the bank and the voice preference on resume', () => {
  for (const l of lessons) {
    const p = { completed: [l.id], seen: { [l.debut![0].id]: 1 } };
    for (const seed of [0, 0.3, 0.9]) {
      const round = compose(l, p, () => seed);
      const spoken = round.tasks.filter((t) => t.kind === 'order' && speechFirst(t));
      assert.equal(spoken.length, 1, l.id);
      const [turn] = spoken;
      assert.equal(modeOf(turn, blank), 'keys');
      assert.equal(modeOf(turn, { ...blank, mode: 'bank' }), 'bank');
      assert.equal(renew(round, l).tasks.find((t) => t.id === turn.id)?.byVoice, true);
      assert.equal(round.tasks.length, 10);
    }
  }
});
