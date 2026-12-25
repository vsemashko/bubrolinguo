import test from 'node:test';
import assert from 'node:assert/strict';
import { covers } from '../src/course/covers.ts';
import { advice, noteOf } from '../src/course/hub/hub.ts';
import { practiceSets } from '../src/course/practice.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { knownWords, wordCounts } from '../src/course/vocabulary.ts';
import { initial, type Profile } from '../src/concert/engine.ts';
import { dayOf } from '../src/concert/memory.ts';
import { PAUSE } from '../src/concert/pause.ts';
import { local } from '../src/concert/schema.ts';
import { pictures } from '../../../assets/words/index.mjs';

const topics = [topic01];
const all = path(topics);
const now = Date.now();
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const next = (p: Profile) =>
  advice(practiceSets(topics, p, now), wordCounts(topics, p, now), p.paused);
/** Every word is known, and the first of them are due. */
const known = (p: Profile, due = 0): Profile => ({
  ...p,
  memory: Object.fromEntries(
    knownWords(topics, p).map((w, i) => [w.name, { step: 2, due: dayOf(now) + (i < due ? 0 : 3) }])
  ),
});

test('one thing at a time: mistakes, then words that are due, new words, listening', () => {
  const mistakes = ['t01u1l1.03', 't01u1l1.02'];
  assert.equal(next(after(3, { mistakes })).lesson?.id, 'mistakes');
  assert.match(local(next(after(3, { mistakes })).said, 'ru'), /2\sошибки/);
  assert.match(local(next(after(3, { mistakes })).said, 'en'), /2\smistakes/);
  const due = next(known(after(3), 4));
  assert.equal(due.lesson?.id, 'words');
  assert.match(local(due.said, 'ru'), /^4\sслова вот-\u2060вот забудутся/);
  const fresh = next(after(3));
  assert.equal(fresh.lesson?.id, 'words');
  assert.match(local(fresh.said, 'ru'), /^13\sновых слов ждут\. Начнём с десяти/);
  assert.equal(next(known(after(3))).lesson?.id, 'listen');
});

test('nobody is asked to listen when that is impossible now', () => {
  const p = known(after(3, { paused: { listen: now + PAUSE / 2 } }));
  assert.equal(next(p).lesson?.id, 'speak');
});

test('nobody is sent to exercises that are on pause', () => {
  const listen = now + PAUSE / 2;
  const { id } = all.flatMap((l) => l.tasks).find((t) => t.listen)!;
  const heard = after(4, { mistakes: [id], paused: { listen } });
  assert.equal(next({ ...heard, paused: {} }).lesson?.id, 'mistakes');
  assert.notEqual(next(heard).lesson?.id, 'mistakes');
  // An exercise that can be read is left.
  assert.equal(next({ ...heard, mistakes: [id, 't01u1l1.03'] }).lesson?.id, 'mistakes');
  // Everything is on pause, and no word is due. Words can always be read.
  const quiet = known(after(6, { paused: { listen, speak: listen } }));
  assert.equal(next(quiet).lesson?.id, 'words');
});

test('before the first lesson there is nothing to practise, and the professor says so', () => {
  const nothing = next(after(0));
  assert.equal(nothing.lesson, undefined);
  assert.match(local(nothing.said, 'ru'), /с первого урока/);
});

test('one mistake and one word are counted in the singular', () => {
  const one = next(after(3, { mistakes: ['t01u1l1.03'] }));
  assert.match(local(one.said, 'ru'), /1\sошибка/);
  assert.match(local(one.said, 'en'), /1\smistake in .* fix it/);
  assert.match(local(next(known(after(3), 1)).said, 'en'), /^1\sword is about to slip away/);
  assert.match(local(next(known(after(3), 1)).said, 'ru'), /^1\sслово вот-\u2060вот забудется/);
});

test('the line under a kind explains the number on its card', () => {
  const note = (p: Profile, id: string) => {
    const sets = practiceSets(topics, p, now);
    const { lesson } = sets.find((set) => set.lesson.id === id)!;
    return local(noteOf(lesson, sets, wordCounts(topics, p, now), p.paused), 'ru');
  };
  assert.equal(note(after(3, { mistakes: ['t01u1l1.03'] }), 'mistakes'), 'Ещё одна попытка');
  assert.equal(note(after(3), 'mistakes'), 'Ни одной ошибки');
  assert.equal(note(known(after(3)), 'mistakes'), 'Ни одной ошибки');
  assert.equal(note(known(after(3), 4), 'words'), 'Пора вспомнить');
  assert.match(note(after(3), 'words'), /^13\sновых$/);
  assert.equal(note(known(after(3)), 'words'), 'Все уже знакомы');
  assert.equal(note(after(3), 'listen'), 'Диктанты и сценки');
  const quiet = after(3, { paused: { listen: now + PAUSE / 2 } });
  assert.equal(note(quiet, 'listen'), 'Пока на паузе');
});

test('before the first lesson the kinds say what they will be', () => {
  const sets = practiceSets(topics, after(0), now);
  const notes = sets.map((set) => local(noteOf(set.lesson, sets, { fresh: 0, due: 0 }), 'ru'));
  assert.deepEqual(notes, [
    'Ещё одна попытка',
    'Новые и забытые',
    'Диктанты и сценки',
    'Фразы из уроков',
  ]);
});

test('every kind of practice has its picture', () => {
  for (const id of [...practiceSets(topics, after(0), now).map((s) => s.lesson.id), 'clean'])
    assert(pictures['practice.' + id], id);
});

test('the cover of a story is a word of its topic, and no two are alike', () => {
  for (const { units } of [topic01, topic02]) {
    const words = units.flatMap((u) => u.vocabulary ?? []).map((w) => w.pl);
    for (const l of units.flatMap((u) => u.lessons).filter((l) => l.once))
      assert(words.includes(covers[l.id]), l.id + ' has no cover');
  }
  assert.equal(new Set(Object.values(covers)).size, Object.keys(covers).length);
});
