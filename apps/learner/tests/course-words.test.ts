import test from 'node:test';
import assert from 'node:assert/strict';
import { practiceSets } from '../src/course/practice.ts';
import { path } from '../src/course/course.ts';
import type { Forms } from '../src/course/dictionary.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords, knownWords, lemmas, wordCounts } from '../src/course/vocabulary.ts';
import { wordLesson } from '../src/course/word-lesson.ts';
import { advance, initial, restore, start, type Profile } from '../src/concert/engine.ts';
import { local } from '../src/concert/schema.ts';

const topics = [topic01];
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
/** All words, also those that only the themes have. */
const every = books([topic01, topic02]);

test('practice and the dictionary share exercises without picture answers', () => {
  const p = after(2);
  const words = courseWords(topics);
  const sets = practiceSets(topics, p, now);
  const practice = sets.find((s) => s.lesson.id === 'words')!;
  assert.equal(practice.count, wordCounts(topics, p, now).due);
  assert.deepEqual(lemmas(topics)['zajęty'], ['занят', 'busy']);
  const tasks = words.flatMap((w) => Object.values(w.tasks));
  assert(tasks.includes(practice.lesson.tasks[0]));
  for (const { tasks } of courseWords(every)) {
    assert(!('look' in tasks));
    for (const t of Object.values(tasks))
      if ('options' in t)
        assert(!t.options.some((o) => typeof o === 'object' && 'shows' in o), t.id);
  }
});

test('saved picture questions and retries disappear without losing other work', () => {
  const id = 't01u1w.zajęty.look';
  const p = after(6);
  const lesson = wordLesson(topics, p, now);
  const session = start(lesson, p);
  const [kept] = session.queue;
  const old = { id, kind: 'choice', options: [{ shows: 'zajęty' }], correct: [0] };
  const saved = {
    ...session,
    lesson: { ...lesson, tasks: [old, ...lesson.tasks] },
    queue: [id, ...session.queue, id],
    input: { ...session.input, picks: [0] },
    result: { verdict: 'retry' },
    log: [{ id, verdict: 'retry' }],
  };
  const mistakes = { ...saved, lesson: { ...saved.lesson, id: 'mistakes' }, queue: [id] };
  const raw = JSON.stringify({
    ...p,
    mistakes: [id, kept],
    sessions: { words: saved, mistakes },
    last: 'mistakes',
  });
  const clean = restore(raw, 'ru');
  assert.deepEqual(clean.mistakes, [kept]);
  assert.equal(clean.last, 'words');
  assert.equal(clean.sessions.mistakes, undefined);
  assert.deepEqual(clean.sessions.words, JSON.parse(JSON.stringify(session)));
  assert.deepEqual(restore(JSON.stringify(clean), 'ru'), clean);
  assert.equal(practiceSets(topics, clean, now)[0].lesson.tasks[0].id, kept);
});

test('removing a later picture question preserves the current answer and earlier results', () => {
  const id = 't01u1w.zajęty.look';
  const p = after(6, { mistakes: [id] });
  const lesson = wordLesson(topics, p, now);
  const { session } = advance(p, start(lesson, p), { verdict: 'correct' }, all);
  const saved = {
    ...session,
    lesson: { ...lesson, tasks: [...lesson.tasks, { id }] },
    queue: [...session.queue, id],
    input: { ...session.input, picks: [1] },
    result: { verdict: 'correct' },
  };
  const raw = JSON.stringify({ ...p, sessions: { words: saved } });
  const restored = restore(raw, 'ru').sessions.words;
  assert.deepEqual(restored.queue, session.queue);
  assert.deepEqual(restored.input, saved.input);
  assert.deepEqual(restored.result, saved.result);
  assert.deepEqual(restored.log, session.log);
  assert.deepEqual(restored.before?.mistakes, []);
});

test('an adjective stands among adjectives, so that its ending does not give it away', () => {
  const forms: Record<string, Forms> = Object.assign({}, ...every.map((t) => t.forms));
  const isAdjective = (pl: string) => forms[pl]?.kind === 'adjective';
  const words = courseWords(every);
  assert(words.filter((w) => isAdjective(w.pl)).length > 15);
  for (const { pl, kind, tasks } of words) {
    if (kind !== 'other') continue;
    assert(tasks.pick.kind === 'choice');
    for (const option of tasks.pick.options)
      assert.equal(isAdjective(option as string), isAdjective(pl), pl + ': ' + String(option));
  }
});

test('the word one has to say in Polish is shown in a picture', () => {
  for (const { pl, tasks } of courseWords(every)) {
    assert.equal(tasks.pick.shows, pl);
    assert.equal(tasks.card.shows, pl);
    assert.equal(tasks.meaning.shows, undefined, 'it would give the meaning away');
    assert.equal(tasks.ear.shows, undefined);
  }
});

test('every word has fair exercises', () => {
  const seen = new Set<string>();
  for (const unit of every.flatMap((t) => t.units)) {
    assert(unit.vocabulary!.length >= (unit.lessons.length ? 15 : 7), unit.id);
    for (const w of unit.vocabulary!) {
      assert(!seen.has(w.pl), w.pl + ' is there twice');
      seen.add(w.pl);
      assert.equal(w.example.split('*').length, 3, w.pl + ': mark the word in its example');
    }
  }
  for (const word of courseWords(every)) {
    const { meaning, ear, pick, card } = word.tasks;
    for (const t of [meaning, ear, pick]) {
      assert(t.kind === 'choice');
      const options = t.options.map((o) => local(o as string, 'ru'));
      assert.equal(new Set(options).size, 3, t.id + ' ' + options);
      const english = t.options.map((o) => local(o as string, 'en'));
      assert.equal(new Set(english).size, 3, t.id + ' ' + english);
      // „Naraz” and „jednocześnie” have one translation, and it is the right answer to both.
      // In a chat exercise the correct choice can itself be the full Polish expression.
      const same = options.filter(
        (label, i) => !t.correct.includes(i) && word.like.includes(label)
      );
      assert.deepEqual(same, [], t.id + ' has a synonym');
    }
    assert('correct' in meaning && 'correct' in pick && meaning.correct[0] !== pick.correct[0]);
    assert(card.kind === 'flash' && card.answers[0] === word.pl);
    assert(!local(card.hint, 'ru').includes(word.pl));
  }
  const places = courseWords(every).map(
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

test('the answer moves from one exercise about a word to the next', () => {
  for (const { pl, tasks } of courseWords(every)) {
    const { meaning, ear, pick } = tasks;
    assert(meaning.kind === 'choice' && ear.kind === 'choice' && pick.kind === 'choice');
    const places = [meaning, ear, pick].map((t) => t.correct[0]);
    assert.equal(new Set(places).size, 3, pl + ' ' + places);
  }
});

test('English has one word for both verbs of a pair, so the card names the one it wants', () => {
  const cards = knownWords(topics, after(30)).filter((w) => w.pair);
  assert(cards.length > 20);
  const english = (pl: string) => local(cards.find((w) => w.pl === pl)!.tasks.card.prompt, 'en');
  assert.equal(english('odwołać'), 'To cancel (done once)');
  for (const { pl, tasks } of cards) {
    assert.match(english(pl), / \((done once|in progress or often)\)$/, pl);
    assert.doesNotMatch(local(tasks.card.prompt, 'ru'), /\(/, 'in Russian the verbs differ');
  }
});
