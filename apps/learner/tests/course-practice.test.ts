import test from 'node:test';
import assert from 'node:assert/strict';
import { practiceSets, type Practice } from '../src/course/practice.ts';
import { path, tasksOf } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import {
  advance,
  arguable,
  enter,
  initial,
  modeOf,
  start,
  type Profile,
} from '../src/concert/engine.ts';
import { companion } from '../src/concert/voice-profiles.ts';
import { isHeard, PAUSE } from '../src/concert/pause.ts';
import type { Lesson } from '../src/concert/schema.ts';

const topics = [topic01];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
/** The first lessons are done. */
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const sets = (p: Profile) =>
  Object.fromEntries(practiceSets(topics, p, now).map((s) => [s.lesson.id, s])) as Record<
    string,
    Practice
  >;
const ids = (s: Practice) => s.lesson.tasks.map((t) => t.id);
/** The exercise in a lesson that this one was made of. */
const origin = (id: string) => id.replace(/^(ear|repeat)\./, '');

test('mistakes come newest first, from stories and broadcasts too, ten at a time', () => {
  const mistakes = ['t01u1l4.02', 't01u1l1.03', 'gone', 't01u1l2.01'];
  const { mistakes: set } = sets(after(4, { mistakes }));
  assert.equal(set.count, 3);
  assert.deepEqual(ids(set), ['t01u1l4.02', 't01u1l1.03', 't01u1l2.01']);
  assert(set.lesson.tasks.every((t) => !isHeard(t, set.lesson.kind)));
  const many = all.slice(0, 6).flatMap((l) => l.tasks.map((t) => t.id));
  const long = sets(after(6, { mistakes: many })).mistakes;
  assert.equal(long.count, many.length);
  assert.deepEqual(ids(long), many.slice(0, 10));
});

test('after a finished unit each mistake brings a new sentence like it', () => {
  const p = after(6, { mistakes: ['t01u1l1.02'] });
  const tasks = sets(p).mistakes.lesson.tasks;
  assert.equal(tasks.length, 2);
  assert(tasks[1].id.startsWith('t01u1r.'));
  assert(tasks[1].about?.some((name) => tasks[0].about?.includes(name)));
  assert.equal(sets({ ...p, seen: { [tasks[1].id]: 1 } }).mistakes.count, 1);
  assert(!ids(sets({ ...p, seen: { [tasks[1].id]: 1 } }).mistakes).includes(tasks[1].id));
});

test('a mistake leaves the list when it is solved at the first try', () => {
  const p = after(1, { mistakes: ['t01u1l1.03', 't01u1l1.02'] });
  const session = start(sets(p).mistakes.lesson, p);
  const right = advance(p, session, { verdict: 'correct' }, all);
  assert.deepEqual(right.profile.mistakes, ['t01u1l1.02']);
  const wrong = advance(p, session, { verdict: 'retry' }, all);
  const again = advance(
    wrong.profile,
    { ...wrong.session, queue: ['t01u1l1.03'] },
    { verdict: 'correct' },
    all
  );
  assert.deepEqual(again.profile.mistakes, ['t01u1l1.03', 't01u1l1.02']);
});

test('an answer that was not checked waits in practice with its words, unlike a call', () => {
  const p = after(6);
  assert.equal(sets(p).drafts, undefined, 'usually there are none');
  const own = all[5].tasks.find((t) => t.kind === 'write')!;
  const call = topic01.units[0].call!;
  const session = (lesson: Lesson, id: string, text: string) => {
    const s = start(lesson, p);
    return { ...s, queue: [id], input: { ...s.input, text } };
  };
  let later = advance(p, session(all[5], own.id, 'Nie dam rady.'), { verdict: 'compare' }, all);
  later = advance(
    later.profile,
    session(call, call.tasks[0].id, 'Czwartek!'),
    { verdict: 'compare' },
    all
  );
  const { drafts } = sets(later.profile);
  assert.deepEqual(ids(drafts), [own.id]);
  assert.equal(drafts.count, 1);
  const again = start(drafts.lesson, later.profile);
  assert.equal(again.input.text, 'Nie dam rady.');
  const { profile } = advance(later.profile, again, { verdict: 'correct' }, all);
  assert.equal(sets(profile).drafts, undefined);
});

test('a sentence of tiles waits for its check as a text', () => {
  const p = after(6);
  const t = all[0].tasks.find((x) => x.kind === 'order')!;
  const s = { ...start(all[0], p), queue: [t.id] };
  const picks = [2, 0, 1];
  const later = advance(p, { ...s, input: { ...s.input, picks } }, { verdict: 'compare' }, all);
  const { input } = start(sets(later.profile).drafts.lesson, later.profile);
  assert.equal(input.text, picks.map((i) => t.words[i]).join(' '));
  assert.equal(modeOf(t, input), 'keys');
});

test('without mistakes there is nothing to correct', () => {
  assert.equal(sets(after(3)).mistakes.count, 0);
  assert.equal(sets(after(3)).mistakes.lesson.tasks.length, 0);
});

test('listening and speaking use finished lessons only and take what was met longest ago', () => {
  for (const n of [1, 6, 12]) {
    const p = after(n);
    const { listen, speak } = sets(p);
    const open = topic01.units.filter((u) => u.lessons.every((l) => p.completed.includes(l.id)));
    const known = [
      ...all.slice(0, n).flatMap(tasksOf),
      ...open.flatMap((u) => [...u.reserve, ...(u.extra?.tasks ?? [])]),
    ].map((t) => t.id);
    for (const set of [listen, speak]) {
      assert(ids(set).every((id) => known.includes(origin(id))));
      assert.equal(new Set(ids(set)).size, ids(set).length);
      assert(ids(set).length >= 4 && ids(set).length <= 10, set.lesson.id + ' after ' + n);
    }
    assert(listen.lesson.tasks.every((t) => t.listen || isHeard(t, listen.lesson.kind)));
    assert(speak.lesson.tasks.every((t) => t.kind === 'speak'));
  }
  const first = sets(after(12));
  const seen = Object.fromEntries(
    [...ids(first.listen), ...ids(first.speak)].map((id, i) => [id, i + 1])
  );
  const second = sets(after(12, { seen }));
  assert(!ids(second.listen).some((id) => ids(first.listen).includes(id)));
  assert(!ids(second.speak).some((id) => ids(first.speak).includes(id)));
});

test('a set comes from many places, not from the variants of one', () => {
  const { listen, speak } = sets(after(12));
  for (const set of [listen, speak]) {
    const places = ids(set)
      .filter((id) => !id.startsWith('repeat.'))
      .map((id) => origin(id).replace(/[a-z]$/, ''));
    assert.equal(new Set(places).size, set === speak ? 5 : 10, set.lesson.id);
    assert(new Set(places.map((id) => id.split('.')[0])).size >= 4, places.join(' '));
  }
});

test('speaking repeats short recordings before asking for the same phrases from memory', () => {
  for (const n of [1, 6, 12, 30, all.length]) {
    const p = after(n);
    const { lesson } = sets(p).speak;
    const half = lesson.tasks.length / 2;
    assert.equal(half, 5);
    const recall = lesson.tasks.slice(half);
    for (const [i, t] of recall.entries()) {
      const repeat = lesson.tasks[i];
      assert(t.kind === 'speak' && repeat.kind === 'speak');
      assert(t.context && typeof t.context !== 'string');
      assert(!t.listen && !repeat.context && !repeat.about);
      assert.equal(repeat.id, 'repeat.' + t.id);
      assert.equal(repeat.actor, companion(t));
      assert.equal(repeat.listen, t.answers[0]);
      assert.deepEqual(repeat.answers, [repeat.listen]);
      if (i) assert(lesson.tasks[i - 1].listen!.length <= repeat.listen!.length);
      assert(t.answers[0].split(/\s+/).length <= 6, t.id);
      assert.doesNotMatch(t.answers[0], /[.!?…]\s*\S/);
      assert(!arguable(repeat, { picks: [], text: 'Inny tekst', helped: false }));
    }
    const paused = { ...p, paused: { listen: now + PAUSE } };
    assert.deepEqual(
      enter(paused, start(lesson, p), now).session.queue,
      recall.map((t) => t.id)
    );
    const wrong = advance(p, start(lesson, p), { verdict: 'retry' }, all);
    assert.deepEqual(sets(wrong.profile).mistakes.lesson.tasks[0], lesson.tasks[0]);
  }
});

test('practice follows the level of the learner too', () => {
  const levels = (level: number) => {
    const { listen, speak } = sets(after(30, { level }));
    return [...listen.lesson.tasks, ...speak.lesson.tasks].map((t) => t.level ?? 2);
  };
  assert(!levels(1.2).includes(3));
  assert(!levels(2.8).includes(1));
  assert.equal(new Set(levels(2)).size, 3);
});

test('a dictation hides the text and does not count as knowing the expression', () => {
  const tasks = sets(after(6)).listen.lesson.tasks.filter((t) => t.kind === 'order');
  assert(tasks.length >= 3);
  for (const t of tasks) {
    assert(t.kind === 'order');
    assert.deepEqual(t.answers, [t.listen], 'what was not said is not right');
    assert.equal(t.context, undefined);
    assert.equal(t.about, undefined);
    // Another order has the same words, but nobody has said it.
    const picks = [...t.words.keys()].filter((i) => t.answers[0].includes(t.words[i]));
    assert(!arguable(t, { picks, text: '', helped: false }));
  }
});

test('a dictation is a mistake of its own, and does not solve the translation', () => {
  const dictated = (p: Profile) => sets(p).listen.lesson.tasks.find((t) => t.kind === 'order')!;
  const p = after(6);
  const heard = dictated(p);
  const translation = all.concat(topic01.units[0].reserve as never[]);
  assert(!translation.some((x) => x.id === heard.id));
  const session = start(sets(p).listen.lesson, p);
  const wrong = advance(p, { ...session, queue: [heard.id] }, { verdict: 'retry' }, all).profile;
  assert.deepEqual(sets(wrong).mistakes.lesson.tasks[0], heard, 'it comes back as it was');
});

test('a pause leaves its exercises out of mistakes, but a list of nothing else stays', () => {
  const heard = topic01.units[0].lessons.flatMap((l) => l.tasks).find((t) => t.listen)!.id;
  const paused = { listen: now + PAUSE / 2 };
  const some = sets(after(6, { mistakes: [heard, 't01u1l1.02'], paused })).mistakes;
  assert(!ids(some).includes(heard));
  assert(ids(sets(after(6, { mistakes: [heard], paused })).mistakes).includes(heard));
});

test('practice that was left halfway goes on, even when nothing new would be in it', () => {
  const p = after(1, { mistakes: ['t01u1l1.03'] });
  const { lesson } = sets(p).mistakes;
  const saved = { ...start(lesson, p), queue: [] };
  const later = { ...after(1), sessions: { mistakes: saved } };
  assert.equal(ids(sets(after(1)).mistakes).length, 0);
  assert.deepEqual(ids(sets(later).mistakes), ids({ lesson, count: 1 }));
  assert.equal(sets(later).mistakes.count, 0, 'the number still says how many are left');
});
