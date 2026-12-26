import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advance,
  currentTask,
  initial,
  open,
  restore,
  start,
  tutorRequest,
  type Session,
  type Verdict,
} from '../src/concert/engine.ts';
import { firstTries } from '../src/concert/finish/finish-facts.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { compose } from '../src/course/variety.ts';

const p = initial('ru');
const first = compose(topic01.units[0].lessons[0], p);
const last = first.tasks.at(-1)!;
const s: Session = {
  ...start(first, p),
  queue: [last.id, first.tasks[0].id],
  input: { text: 'Nie dam rady, bo pracuję.', picks: [], helped: false },
};
const retry: Verdict = {
  verdict: 'retry',
  feedback: 'Предложи другое время.',
  focus: 'meaning',
  reply: 'A kiedy ci pasuje?',
};

test('a free response is corrected in place, keeping text, feedback and first-try history across resume', () => {
  const { profile, session } = advance(p, s, retry, [first]);
  assert.equal(currentTask(session).id, last.id);
  assert.equal(session.input.text, s.input.text);
  assert.equal(session.input.mode, 'keys');
  assert.equal(session.log.at(-1)?.reply, retry.reply);
  assert.deepEqual(profile.mistakes, [last.id]);
  assert.deepEqual(profile.completed, []);
  const saved = restore(JSON.stringify({ ...profile, sessions: { [first.id]: session } }), 'ru');
  const edit = open(saved, first, false);
  assert.deepEqual(edit.input, session.input);
  const fixed = advance(
    saved,
    { ...edit, input: { ...edit.input, text: edit.input.text + ' Może w piątek?' } },
    { verdict: 'correct' },
    [first]
  );
  assert.deepEqual(fixed.session.queue, [first.tasks[0].id]);
  assert.deepEqual(firstTries(fixed.session), { right: 0, of: 1 });
  assert.equal(fixed.session.input.text, '');
  assert.deepEqual(fixed.profile.mistakes, [last.id]);
});

test('open conversation gets one coaching focus and the actual character, unlike a fixed call or translation', () => {
  const request = tutorRequest(s, 'ru');
  assert.equal(request.actor, 'karolina');
  assert.equal(request.coaching, true);
  assert.equal(request.conversation, true);
  const call = start(topic01.units[0].call!, p);
  assert.equal(tutorRequest(call, 'en').coaching, undefined);
  const task = first.tasks.find((t) => t.kind === 'type')!;
  assert.equal(tutorRequest({ ...s, queue: [task.id] }, 'ru').coaching, undefined);
});

test('a free response in a preview may be edited without changing real progress', () => {
  const { profile, session } = advance(p, { ...s, preview: true }, retry, [first]);
  assert.equal(session.input.text, s.input.text);
  assert.equal(currentTask(session).id, last.id);
  assert.deepEqual(profile.mistakes, []);
  assert.deepEqual(profile.drafts, {});
  assert.equal(profile.seen, undefined);
});
