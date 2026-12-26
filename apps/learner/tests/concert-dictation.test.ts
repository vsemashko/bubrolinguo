import test from 'node:test';
import assert from 'node:assert/strict';
import { dictate, phrasePause, spokenAnswer, speechFirst } from '../src/concert/dictation.ts';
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

const translation = { ...bank, kind: 'speak' as const, answers: ['Pasuje mi czwartek.'] };

test('a learner recalling a phrase gets more thinking time until the last word', () => {
  const repeat = { ...translation, listen: translation.answers[0] };
  for (const text of ['', 'Pasuje mi.', 'Krawlik, Benzie.']) {
    assert.equal(phrasePause(repeat, text), 3000);
    assert.equal(phrasePause(translation, text), 5000);
  }
  for (const text of ['Pasuje mu czwartek.', 'Pasuje mi czwatrek.']) {
    assert.equal(phrasePause(translation, text), 3000);
    const answer = spokenAnswer(translation, blank, text);
    assert.equal(answer.result, undefined, 'only a clean match can advance automatically');
    assert(ready(translation, answer.input), 'a full take can be reviewed');
  }
});

test('an unfinished recording survives a reload without becoming a wrong answer', () => {
  const part = spokenAnswer(translation, { ...blank, helped: true }, 'Pasuje mi.');
  assert.equal(part.result, undefined);
  assert.equal(part.input.text, 'Pasuje mi.');
  assert(!ready(translation, JSON.parse(JSON.stringify(part.input))));
  const whole = spokenAnswer(translation, part.input, 'czwartek.');
  assert.equal(whole.input.text, 'Pasuje mi czwartek.');
  assert(whole.input.helped);
  assert(ready(translation, whole.input));
  assert.equal(whole.result?.verdict, 'correct');
  assert.equal(
    spokenAnswer(translation, part.input, 'Pasuje mi czwartek.').result?.verdict,
    'correct'
  );
  assert.equal(spokenAnswer(translation, part.input, '  ').input, part.input);
  const repeated = { ...translation, answers: ['Tak, tak!'] };
  const start = spokenAnswer(repeated, blank, 'Tak.');
  assert.equal(spokenAnswer(repeated, start.input, 'Tak!').result?.verdict, 'correct');
});

test('shorter alternatives and a short answer with missing marks can still be checked', () => {
  const t = { ...translation, answers: ['Dam sobie radę.', 'Zdołać'] };
  assert.equal(spokenAnswer(t, blank, 'Zdołać.').result?.verdict, 'correct');
  assert(ready(t, spokenAnswer(t, blank, 'zdolac').input));
  assert.equal(spokenAnswer(t, blank, 'Mogę', ['Mogę']).result?.verdict, 'correct');
  assert.equal(spokenAnswer(t, blank, 'Dam').input.partial, true);
});

test('a complete spoken card is checked with its new text, including alternative answers', () => {
  const card = topic01.units[0].extra!.tasks[0];
  const draft: Input = { ...blank, text: 'Pasuje', mode: 'words', helped: true };
  for (const text of ['Pasuje mi!', 'Mnie pasuje.', 'Odpowiada mi']) {
    const answer = spokenAnswer(card, draft, text, ['odpowiada mi']);
    assert.deepEqual(answer.result, { verdict: 'correct' });
    assert.deepEqual(answer.input, { ...draft, text, mode: 'keys' });
  }
  for (const text of ['Pasuje', 'Ta godzina wszystkim pasuje.', 'Pasuję mi.', 'Pasuje mi jutro.']) {
    const answer = spokenAnswer(card, draft, text);
    assert.equal(answer.result, undefined, text);
    assert.equal(answer.input.text, text);
  }
  assert.equal(spokenAnswer(card, { ...blank, text: 'Pasuje mi' }, '  ').result, undefined);
});

test('a spoken translation keeps the hint and tiles, and a spoken shortcut uses its written answer', () => {
  const built: Input = { text: '', mode: 'bank', picks: [2, 1], helped: true };
  const answer = spokenAnswer(bank, built, bank.answers[1]);
  assert.deepEqual(answer.result, { verdict: 'correct' });
  assert.deepEqual(answer.input, { ...built, mode: 'keys', text: bank.answers[1] });
  const turn = first.find((t) => t.kind === 'type')!;
  assert.equal(spokenAnswer(turn, blank, 'Czwartek ci pasuje').result?.verdict, 'correct');
  const shortcut = { ...bank, kind: 'flash' as const, answers: ['nwm'], expansion: 'nie wiem' };
  const short = spokenAnswer(shortcut, blank, 'Nie wiem.');
  assert.equal(short.input.text, 'nwm');
  assert.equal(short.result?.verdict, 'correct');
});

test('a free response stays editable even if the learner dictates the sample word for word', () => {
  assert('sample' in free);
  assert.equal(spokenAnswer(free, blank, free.sample).result, undefined);
  const answer = spokenAnswer(free, { ...blank, text: 'Hej!' }, 'Pasuje mi.');
  assert.equal(answer.input.text, 'Hej! Pasuje mi.');
  assert.equal(answer.result, undefined);
});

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
