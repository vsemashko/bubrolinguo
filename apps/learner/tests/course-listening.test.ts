import assert from 'node:assert/strict';
import test from 'node:test';
import {
  advance,
  currentTask,
  enter,
  evaluate,
  initial,
  open,
  pause,
  progress,
  restore,
  score,
  start,
} from '../src/concert/engine.ts';
import { needs, PAUSE, waits } from '../src/concert/pause.ts';
import type { Lesson, Task } from '../src/concert/schema.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { compose, renew } from '../src/course/variety.ts';

const course = path([topic01, topic02]);
const ordinary = course.filter((l) => l.debut);
const now = 1_000_000;
const p = initial('ru');
const quiet = { ...p, paused: { listen: now + PAUSE } };
const heard = (lesson: Lesson) => lesson.tasks.filter((t) => needs(t, lesson.kind, 'listen'));
const words = (t: Task) => t.lines ?? t.listen ?? t.context;

test('every ordinary lesson has two separate listening questions on its first and later visits', () => {
  assert.equal(ordinary.length, 30);
  for (const lesson of ordinary) {
    const first = compose(lesson, p);
    const questions = heard(first);
    assert.equal(first.tasks.length, 10);
    assert.equal(questions.length, 2, lesson.id);
    assert(first.tasks.indexOf(questions[1]) - first.tasks.indexOf(questions[0]) > 1, lesson.id);
    for (const t of questions) {
      assert(t.kind === 'choice' && !t.fill && t.lines && t.lines.length >= 2, t.id);
      assert.equal(t.context, undefined);
    }
    const positions = heard(lesson);
    assert.equal(positions.length, 2, lesson.id);
    for (const [i, row] of lesson.variants!.entries()) {
      for (const t of [lesson.tasks[i], ...row]) {
        const byEar = needs(t, lesson.kind, 'listen');
        assert.equal(byEar, positions.includes(lesson.tasks[i]), t.id);
        if (byEar) {
          assert(t.kind === 'choice' && !t.fill && (t.lines?.length || t.listen), t.id);
          assert.equal(t.context, undefined, t.id);
        }
      }
    }
  }
});

test('quiet mode replaces both listening tasks in place and keeps every question and answer', () => {
  for (const lesson of ordinary) {
    const done = { ...p, completed: [lesson.id], seen: { [lesson.debut![0].id]: 1 } };
    for (const round of [compose(lesson, p), compose(lesson, done), lesson]) {
      const session = start(round, quiet);
      const out = enter(quiet, session, now);
      assert.deepEqual(out.session.queue, session.queue, lesson.id);
      assert.equal(heard(out.session.lesson).length, 0, lesson.id);
      assert.equal(heard(round).length, 2, 'the original is still available with sound');
      assert.deepEqual(out.profile.paused, quiet.paused);
      for (const t of heard(round)) {
        const reading = out.session.lesson.tasks.find((x) => x.id === t.id)!;
        assert(t.kind === 'choice' && reading.kind === 'choice');
        assert.deepEqual(words(reading), words(t));
        assert.deepEqual(reading.prompt, t.prompt);
        assert.deepEqual(reading.options, t.options);
        assert.deepEqual(reading.about, t.about);
        assert.deepEqual(reading.correct, t.correct);
        assert.equal(reading.listen, undefined);
      }
    }
  }
});

test('switching a playing scene to reading costs no turn, no hint and no point', () => {
  const first = compose(ordinary[0], p);
  const [a, b] = heard(first);
  assert(a && b);
  const s = start(first, p);
  const session = { ...s, queue: [a.id, b.id] };
  const out = pause(p, session, 'listen', now, course);
  assert(!out.leave);
  assert.deepEqual(out.session.queue, session.queue);
  assert.deepEqual(out.session.log, []);
  assert.deepEqual(progress(out.session), progress(session));
  assert.deepEqual(out.profile.completed, []);
  assert.deepEqual(out.profile.mistakes, []);
  const t = currentTask(out.session);
  assert(t.kind === 'choice' && !needs(t, first.kind, 'listen'));
  const answered = { ...out.session, input: { ...out.session.input, picks: t.correct } };
  const next = advance(out.profile, answered, evaluate(t, answered.input), course);
  assert.equal(score(next.session), 1);
  assert.equal(currentTask(next.session).id, b.id);
  assert(!needs(currentTask(next.session), first.kind, 'listen'));
  const retry = advance(next.profile, next.session, { verdict: 'retry' }, course);
  assert.deepEqual(retry.session.queue, [b.id]);
  assert.deepEqual(retry.profile.mistakes, [b.id]);
  assert(!needs(currentTask(retry.session), first.kind, 'listen'));
});

test('an unfinished scene stays readable on resume, the next lesson gets sound after the pause', () => {
  const first = compose(ordinary[0], p);
  const [a] = heard(first);
  assert(a);
  const input = { text: '', picks: [1], helped: true };
  const s = { ...start(first, p), queue: [a.id], input };
  const out = pause(p, s, 'listen', now, course);
  const saved = restore(
    JSON.stringify({ ...out.profile, sessions: { [first.id]: out.session } }),
    'ru'
  );
  const again = renew(saved.sessions[first.id].lesson, ordinary[0]);
  const resumed = enter(saved, open(saved, again, false), now + 1);
  assert.deepEqual(resumed.session.input, input);
  assert.deepEqual(resumed.session.queue, [a.id]);
  assert.equal(heard(resumed.session.lesson).length, 0);
  assert.deepEqual(currentTask(resumed.session).lines, a.lines);
  const next = start(compose(ordinary[1], p), saved);
  assert.equal(heard(enter(saved, next, now + PAUSE - 1).session.lesson).length, 0);
  assert.equal(heard(enter(saved, next, now + PAUSE).session.lesson).length, 2);
});

test('an all-listening practice session is still put off, as is radio', () => {
  const first = compose(ordinary[0], p);
  const listen: Lesson = { ...first, kind: 'listen', id: 'listen', tasks: heard(first) };
  for (const l of [listen, course.find((l) => l.kind === 'radio')!]) {
    assert(waits(l, quiet.paused));
    const s = start(l, p);
    const out = pause(p, s, 'listen', now, course);
    assert(out.leave);
    assert.equal(out.session, s);
    assert.deepEqual(out.profile.completed, []);
  }
});

test('a unit review also keeps its recorded questions when listening is paused', () => {
  const first = topic01.units[0].lessons[4];
  const questions = heard(first);
  assert.equal(questions.length, 2);
  const all = [topic01, topic02].flatMap((t) => t.units).flatMap((u) => u.reserve);
  const extra = all.filter((t) => t.part === 'context');
  assert(extra.length > 0);
  for (const t of [...questions, ...extra]) {
    assert(needs(t, 'review', 'listen'), t.id);
    const lesson = { ...first, tasks: [t] };
    const s = start(lesson, p);
    const out = pause(p, s, 'listen', now, course);
    assert(!out.leave, t.id);
    assert.deepEqual(out.session.queue, [t.id]);
    assert.equal(heard(out.session.lesson).length, 0);
    assert.deepEqual(words(currentTask(out.session)), words(t));
  }
});
