import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advance,
  currentTask,
  enter,
  evaluate,
  initial,
  start,
  tiles,
  tutorRequest,
  type Session,
} from '../src/concert/engine.ts';
import { merge } from '../src/concert/merge.ts';
import { dayOf } from '../src/concert/memory.ts';
import { path } from '../src/course/course.ts';
import {
  followUp,
  practiceAfter,
  rememberAnswer,
  transfer,
  withTransfer,
} from '../src/course/production.ts';
import { practiceSets } from '../src/course/practice.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { compose } from '../src/course/variety.ts';

const topics = [topic01, topic02];
const lessons = path(topics);
const p = initial('ru');
const first = lessons[0];
const intro = compose(first, p);
const task = intro.tasks.at(-1)!;
const s: Session = {
  ...start(intro, p),
  queue: [task.id],
  input: {
    text: 'Jutro nie dam rady, bo pracuję. Może w piątek o dwunastej?',
    picks: [],
    helped: false,
  },
};
const done = advance(p, s, { verdict: 'correct' }, lessons);
const now = Date.UTC(2027, 0, 5, 12);
const day = 86400000;

test('only finished material appears in Practice, with the original 60 lessons unchanged', () => {
  assert.deepEqual(practiceAfter(lessons, p), []);
  const all = practiceAfter(lessons, { ...p, completed: lessons.map((l) => l.id) });
  assert.equal(new Set(all.map((l) => l.id)).size, 50);
  assert.equal(all.filter((l) => l.tasks.length === 2).length, 30);
  assert.equal(lessons.length, 60);
  assert.equal(practiceAfter(lessons, done.profile).length, 1);
  assert.equal(followUp(first, done.profile, { ...done.session, preview: true }), undefined);
});

test('from a finished ordinary lesson the learner’s own words reach the linked message and tutor', () => {
  const follow = followUp(first, done.profile, done.session)!;
  assert.equal(follow.tasks.length, 1);
  const t = follow.tasks[0];
  assert.equal(t.previous?.answer, s.input.text);
  assert('sample' in t);
  const active = start(follow, done.profile);
  const input = { ...active.input, text: t.sample };
  assert.equal(evaluate(t, input).verdict, 'compare', 'the example may refer to a different day');
  const req = tutorRequest({ ...active, input }, 'ru');
  assert.equal(req.history.length, 1);
  assert.equal(req.history[0].answer, s.input.text);
  assert.equal(req.conversation, false);
  assert.equal(req.coaching, true);
  assert.deepEqual(
    advance(done.profile, { ...active, input }, { verdict: 'correct' }, lessons).profile.completed,
    [first.id]
  );
  assert.equal(
    followUp(first, done.profile)!.tasks.at(-1)!.previous,
    undefined,
    'never mutate course data'
  );
});

test('an optional pair resumed from the hub keeps the preceding reply and any ungraded draft', () => {
  const pair = practiceAfter(lessons, done.profile)[0];
  const a = start(pair, done.profile);
  const second = advance(done.profile, { ...a, input: s.input }, { verdict: 'correct' }, lessons);
  const t = currentTask(second.session);
  assert.equal(t.previous?.answer, s.input.text);
  const text = 'Czy mogę przyjść w piątek o dwunastej?';
  const edit = { ...second.session, input: { ...second.session.input, text } };
  assert.equal(tutorRequest(edit, 'en').history.length, 1);
  const left = { ...second.profile, sessions: { [pair.id]: edit } };
  assert.deepEqual(practiceAfter(lessons, left)[0], edit.lesson);
  const { profile } = advance(second.profile, edit, { verdict: 'compare' }, lessons);
  const drafts = practiceSets(topics, profile, now).find(
    (set) => set.lesson.id === 'drafts'
  )!.lesson;
  const again = start(drafts, profile);
  assert.equal(again.input.text, text);
  assert.equal(currentTask(again).previous?.answer, s.input.text);
  const missed = advance(profile, again, { verdict: 'retry' }, lessons);
  assert.equal(practiceSets(topics, missed.profile, now)[0].lesson.tasks[0].id, t.id);
});

test('open answers only credit the expressions actually used, never a hint or the example alone', () => {
  const used = rememberAnswer(topics, p, s, { verdict: 'correct' }, now);
  assert.deepEqual(Object.keys(used.memory!), ['dać radę']);
  assert.equal(used.memory!['dać radę'].due, dayOf(now) + 1);
  assert.equal(rememberAnswer(topics, p, s, { verdict: 'compare' }, now), p);
  const other = { ...s, input: { ...s.input, text: 'O siódmej pracuję. Może w piątek?' } };
  assert.equal(rememberAnswer(topics, p, other, { verdict: 'correct' }, now), p);
  const hint = { ...s, input: { ...s.input, helped: true } };
  assert.equal(rememberAnswer(topics, p, hint, { verdict: 'correct' }, now), p);
  const miss = rememberAnswer(topics, p, other, { verdict: 'retry' }, now);
  assert.equal(miss.memory!['dać radę'].due, dayOf(now) + 1);
});

test('a difficult turn returns in different situations with growing intervals and no path credit', () => {
  let profile = rememberAnswer(topics, done.profile, s, { verdict: 'retry' }, now);
  assert.equal(transfer(topics, profile, now), undefined);
  const past = new Set([task.id]);
  let time = now;
  for (const days of [1, 3, 7]) {
    time += days * day;
    const recall = transfer(topics, profile, time)!;
    assert(recall);
    const x = recall.tasks[0];
    assert(!past.has(x.id), x.id);
    assert(x.about?.includes('dać radę'));
    past.add(x.id);
    assert('answers' in x);
    const active = { ...start(recall, profile), input: { ...s.input, text: x.answers[0] } };
    const result = evaluate(x, active.input);
    assert.equal(result.verdict, 'correct');
    profile = rememberAnswer(
      topics,
      advance(profile, active, result, lessons).profile,
      active,
      result,
      time
    );
    assert.equal(transfer(topics, profile, time), undefined);
    assert.deepEqual(profile.completed, [first.id]);
  }
});

test('all 30 endings can follow practice earlier that day without losing the next new situation', () => {
  for (const l of lessons.filter((lesson) => lesson.debut)) {
    const lesson = compose(l, p);
    const last = lesson.tasks.at(-1)!;
    assert('sample' in last && last.about?.length);
    const aim = last.about[0];
    const before = { ...p, completed: [l.id], memory: { [aim]: { step: 0, due: dayOf(now) + 1 } } };
    const session = {
      ...start(lesson, p),
      queue: [last.id],
      input: { ...s.input, text: last.sample },
    };
    const marked = rememberAnswer(topics, before, session, { verdict: 'correct' }, now);
    assert.deepEqual(marked.memory?.[aim], { ...before.memory[aim], from: last.id }, last.id);
    const next = transfer(topics, marked, now + day)!;
    assert(
      next?.tasks.some((t) => t.id !== last.id && t.about?.includes(aim)),
      last.id
    );
    assert.equal(tutorRequest(start(next, marked), 'ru').conversation, false);
    const tile = { ...intro.tasks[2], about: [aim] };
    const plain = start({ ...intro, tasks: [tile] }, marked);
    const closed = rememberAnswer(topics, marked, plain, { verdict: 'correct' }, now + day);
    assert.equal(closed.memory?.[aim]?.from, last.id);
    assert(transfer(topics, closed, now + day));
  }
});

test('the previous conversation still accompanies a mistake, even after its first correction', () => {
  const follow = followUp(first, done.profile, done.session)!;
  const startLetter = {
    ...start(follow, done.profile),
    input: { ...s.input, text: 'Dzień dobry!' },
  };
  const again = advance(done.profile, startLetter, { verdict: 'retry' }, lessons);
  const fixed = advance(
    again.profile,
    { ...again.session, input: { ...s.input, text: 'Czy mogę przyjść w piątek?' } },
    { verdict: 'correct' },
    lessons
  );
  const review = practiceSets(topics, fixed.profile, now)[0].lesson;
  const redo = start(review, fixed.profile);
  assert.equal(currentTask(redo).previous?.answer, s.input.text);
  const { profile } = advance(fixed.profile, redo, { verdict: 'correct' }, lessons);
  assert.equal(profile.draftTask?.[follow.tasks[0].id], undefined);
  assert.equal(profile.mistakes.length, 0);
});

test('a speaking pause keeps both parts of an optional exchange and permits a typed retelling', () => {
  const profile = { ...p, completed: lessons.map((l) => l.id), paused: { speak: now + 30000 } };
  const all = practiceAfter(lessons, profile);
  for (const lesson of all) {
    const opened = enter(profile, start(lesson, profile), now);
    assert.equal(opened.session.queue.length, lesson.tasks.length, lesson.id);
    assert.deepEqual(opened.profile.paused, profile.paused, lesson.id);
    if (lesson.id.endsWith('l2'))
      assert.equal(tutorRequest(opened.session, 'en').conversation, false);
  }
});

test('the fifth lesson can ask a due expression in another situation without adding a question or replacing mistakes', () => {
  const profile = rememberAnswer(topics, done.profile, s, { verdict: 'retry' }, now);
  const review = lessons[4].tasks;
  assert.equal(review.length, 10);
  const [a, b] = review.filter((t) => t.part === 'own');
  const due = transfer(topics, profile, now + day)!;
  const mixed = withTransfer(review, due, { ...profile, mistakes: [b.id] });
  assert.equal(mixed.length, review.length);
  assert.equal(mixed.filter((t) => t.part === 'own').length, 2);
  assert.equal(new Set(mixed.map((t) => t.id)).size, 10);
  assert(mixed.includes(b));
  assert(mixed.includes(due.tasks[0]));
  assert.equal(withTransfer(review, due, { ...profile, mistakes: [a.id, b.id] }), review);
  const x = due.tasks[0];
  assert('answers' in x);
  assert.deepEqual(tiles(x), []);
  const answer = {
    ...start({ ...lessons[4], tasks: mixed }, profile),
    queue: [x.id],
    input: { ...s.input, text: x.answers[0] },
  };
  const advanced = rememberAnswer(topics, profile, answer, { verdict: 'correct' }, now + day);
  assert.equal(advanced.memory!['dać radę'].step, 1);
  assert.equal(advanced.memory!['dać radę'].due, dayOf(now) + 4);
});

test('same-day updates on another device keep the open response as the source of a future review', () => {
  const before = { ...p, memory: { 'dać radę': { step: 0, due: dayOf(now) + 1 } } };
  const spoken = rememberAnswer(topics, before, s, { verdict: 'correct' }, now);
  for (const merged of [merge(before, spoken, before), merge(before, before, spoken)])
    assert.equal(merged.memory!['dać radę'].from, task.id);
});
