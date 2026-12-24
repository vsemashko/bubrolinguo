import test from 'node:test';
import assert from 'node:assert/strict';
import { practiceSets } from '../src/course/practice.ts';
import { path } from '../src/course/course.ts';
import { knownWords, level, wordLesson } from '../src/course/vocabulary.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import { dayOf, remember } from '../src/concert/memory.ts';
import { local, type Task } from '../src/concert/schema.ts';

const topics = [topic01];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const lesson = (p: Profile, at = now) => wordLesson(topics, p, at).tasks;
const names = (tasks: Task[]) => [...new Set(tasks.flatMap((t) => t.about ?? []))];

test('words come from the units the learner has started', () => {
  assert.equal(knownWords(topics, after(0)).length, 0);
  assert.equal(lesson(after(0)).length, 0);
  const one = knownWords(topics, after(1)).length;
  assert.equal(one, topic01.units[0].vocabulary!.length);
  assert.equal(knownWords(topics, after(7)).length, one + topic01.units[1].vocabulary!.length);
});

test('a lesson teaches five new words: by example, in pairs, then in Polish', () => {
  const tasks = lesson(after(1));
  assert.equal(tasks.length, 10);
  assert.equal(names(tasks).length, 5);
  const pairs = tasks.find((t) => t.kind === 'pairs');
  assert(pairs?.kind === 'pairs' && pairs.pairs.length === 5);
  const [first, second] = [tasks.slice(0, 4), tasks.slice(5)];
  assert(first.every((t) => t.kind === 'choice' && t.context && !t.about));
  assert(second.every((t) => t.kind === 'choice' && t.about?.length === 1));
  assert.equal(names(second).length, 5);
  assert(!tasks.some((t) => t.kind === 'flash'), 'nothing to type on the first day');
});

test('the next day the same words are heard and recalled, and new ones join them', () => {
  let p = after(1);
  for (const t of lesson(p)) p = remember(p, t, 'correct', now);
  const learned = Object.keys(p.memory!);
  assert.equal(learned.length, 5);
  assert.equal(names(lesson(p)).filter((n) => learned.includes(n)).length, 0, 'not due today');
  const tomorrow = lesson(p, now + 24 * 3600 * 1000);
  const back = names(tomorrow).filter((n) => learned.includes(n));
  assert.equal(back.length, 3);
  for (const name of back) {
    const own = tomorrow.filter((t) => t.about?.includes(name));
    assert.deepEqual(
      own.map((t) => t.kind),
      ['flash']
    );
  }
  assert(tomorrow.some((t) => t.listen));
  assert(!lesson({ ...p, paused: { listen: now + 60_000 } }, now + 1000).some((t) => t.listen));
});

test('when every word is known, the ones that are due first return', () => {
  const words = knownWords(topics, after(1));
  const memory = Object.fromEntries(
    words.map((w, i) => [w.name, { step: 2, due: dayOf(now) + 2 + ((i * 7) % 5) }])
  );
  const tasks = lesson(after(1, { memory }));
  assert.equal(tasks.length, 10);
  assert(
    names(tasks).every((n) => memory[n].due === dayOf(now) + 2 || memory[n].due < dayOf(now) + 4)
  );
  assert.equal(level(after(1, { memory }), words[0].name), 3);
  assert.equal(level(after(1), words[0].name), 0);
});

test('every word has fair exercises', () => {
  const seen = new Set<string>();
  for (const unit of topic01.units) {
    assert(unit.vocabulary!.length >= 15, unit.id);
    for (const w of unit.vocabulary!) {
      assert(!seen.has(w.pl), w.pl + ' is there twice');
      seen.add(w.pl);
      assert.equal(w.example.split('*').length, 3, w.pl + ': mark the word in its example');
    }
  }
  for (const word of knownWords(topics, after(30))) {
    const { meaning, ear, pick, card } = word.tasks;
    for (const t of [meaning, ear, pick]) {
      assert(t.kind === 'choice');
      const options = t.options.map((o) => local(o as string, 'ru'));
      assert.equal(new Set(options).size, 3, t.id + ' ' + options);
      const english = t.options.map((o) => local(o as string, 'en'));
      assert.equal(new Set(english).size, 3, t.id + ' ' + english);
      const same = word.like.filter((l) => options.includes(l));
      assert.deepEqual(same, [], t.id + ' has a synonym');
    }
    assert('correct' in meaning && 'correct' in pick && meaning.correct[0] !== pick.correct[0]);
    assert(card.kind === 'flash' && card.answers[0] === word.pl);
    assert(!local(card.hint, 'ru').includes(word.pl));
  }
  const places = knownWords(topics, after(30)).map(
    (w) => 'correct' in w.tasks.meaning && w.tasks.meaning.correct[0]
  );
  for (const i of [0, 1, 2]) assert(places.filter((n) => n === i).length > places.length / 5);
});

test('every expression of the course is among the words, so it keeps coming back', () => {
  for (const unit of topic01.units) {
    const own = unit.vocabulary!.map((w) => w.about ?? w.pl);
    for (const name of Object.keys(unit.expressions))
      assert(own.includes(name), unit.id + ' ' + name);
  }
});

test('a word answered wrong is among the mistakes', () => {
  const p = after(1);
  const words = practiceSets(topics, p, now).find((s) => s.lesson.id === 'words')!.lesson;
  const session = start(words, p);
  const wrong = advance(p, session, { verdict: 'retry' }, all).profile;
  const mistakes = practiceSets(topics, wrong, now)[0];
  assert.equal(mistakes.count, 1);
  assert.equal(mistakes.lesson.tasks[0].id, words.tasks[0].id);
});
