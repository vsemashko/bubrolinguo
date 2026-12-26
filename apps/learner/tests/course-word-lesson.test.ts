import test from 'node:test';
import assert from 'node:assert/strict';
import { path } from '../src/course/course.ts';
import { study } from '../src/course/study.ts';
import { books, themes } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords, knownWords, type KnownWord } from '../src/course/vocabulary.ts';
import {
  lessonOf,
  lessonWith,
  moreAfter,
  SIZE,
  wordLesson,
  wordsIn,
} from '../src/course/word-lesson.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import { dayOf, remember } from '../src/concert/memory.ts';
import { PAUSE } from '../src/concert/pause.ts';
import type { Lesson, Task } from '../src/concert/schema.ts';

const topics = books([topic01, topic02]);
const all = path(topics);
const now = Date.UTC(2027, 0, 5, 12);
const DAY = 24 * 3600 * 1000;
/** Every picture is clear, as most of them are. */
const clear = () => [];
const after = (n: number, more: Partial<Profile> = {}): Profile => ({
  ...initial('ru'),
  completed: all.slice(0, n).map((l) => l.id),
  ...more,
});
const words = courseWords(topics, clear);
const one = (pl: string) => words.find((w) => w.pl === pl)!;
const make = (p: Profile, at = now) => wordLesson(topics, p, at, clear);
const namesOf = (l: Lesson) => wordsIn(l, words).map((w) => w.pl);
/** What an exercise asks: look, meaning, ear, pick, gap or card. */
const what = (t: Task) => (t.kind === 'pairs' ? 'pairs' : t.id.split('.').at(-1)!);
/** The places of a lesson in which a word is asked about. */
const places = ({ tasks }: Lesson, w: KnownWord) =>
  tasks.flatMap((t, i) => {
    const said =
      t.kind === 'pairs'
        ? t.pairs.map(([pl]) => (typeof pl === 'object' && 'audio' in pl ? pl.audio : pl))
        : [];
    return said.includes(w.pl) || Object.values(w.tasks).some((x) => x.id === t.id) ? [i] : [];
  });
/** Every word is known this well, and so many of them are due. */
const known = (p: Profile, step: number, due = Infinity): Profile => ({
  ...p,
  memory: Object.fromEntries(
    knownWords(topics, p).map((w, i) => [w.name, { step, due: dayOf(now) + (i < due ? 0 : 4) }])
  ),
});
/** The same learner a few answers later. Every lesson is put together anew. */
const moods = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ seen: { x: n + 1 } }));

test('a lesson has ten words, and each of them is met three times in three different ways', () => {
  for (const mood of moods)
    for (const p of [after(12, mood), known(after(30, mood), 1), known(after(30, mood), 4)]) {
      const lesson = make(p);
      assert.equal(lesson.tasks.length, 22);
      const own = wordsIn(lesson, words);
      assert.equal(own.length, SIZE);
      for (const w of own) {
        const at = places(lesson, w);
        assert.equal(at.length, 3, w.pl);
        assert.equal(new Set(at.map((i) => what(lesson.tasks[i]))).size, 3, w.pl);
        assert(at[1] - at[0] + (at[2] - at[1]) > 2, w.pl + ' has no rest: ' + at);
      }
      assert.equal(new Set(lesson.tasks.map((t) => t.id)).size, lesson.tasks.length);
    }
});

test('a word is recognised first, and recalled at the end: only that moves its memory', () => {
  const lesson = make(known(after(30), 1));
  for (const w of wordsIn(lesson, words)) {
    const [first, pairs, last] = places(lesson, w).map((i) => lesson.tasks[i]);
    assert(['look', 'meaning', 'ear'].includes(what(first)) && !first.about, first.id);
    assert.equal(pairs.kind, 'pairs');
    assert(['pick', 'gap', 'card'].includes(what(last)), last.id);
    assert.deepEqual(last.about, [w.name]);
  }
});

test('the exercises are mixed: many kinds, and never three of a kind in a row', () => {
  for (const mood of moods)
    for (const p of [after(12, mood), known(after(30, mood), 2)]) {
      const kinds = make(p).tasks.map(what);
      assert(new Set(kinds).size >= 5, kinds.join(' '));
      assert(
        !kinds.some((k, i) => i > 1 && k === kinds[i - 1] && k === kinds[i - 2]),
        kinds.join(' ')
      );
      const gaps = kinds.filter((k) => k === 'gap').length;
      assert(gaps >= 4 && gaps <= 7, gaps + ' sentences with a gap');
    }
});

test('the next lesson is another one, but nothing changes by itself', () => {
  const ids = (p: Profile) => make(p).tasks.map((t) => t.id);
  const lessons = moods.map((mood) => ids(known(after(30, mood), 2)));
  assert.equal(new Set(lessons.map(String)).size, moods.length);
  assert.deepEqual(ids(after(12, moods[3])), ids(after(12, moods[3])));
});

test('one card per half, even on the first day, after seeing the Polish spelling', () => {
  for (const mood of moods)
    for (const p of [after(12, mood), known(after(30, mood), 3)]) {
      const lesson = make(p);
      const { tasks } = lesson;
      const cards = tasks.filter((t) => t.kind === 'flash');
      assert.equal(cards.length, 2);
      const second = tasks.findLastIndex((t) => t.kind === 'pairs');
      assert(tasks.indexOf(cards[0]) < second && tasks.indexOf(cards[1]) > second);
      for (const card of cards) {
        const w = one(card.shows!);
        assert.deepEqual(card.about, [w.name]);
        const first = tasks[places(lesson, w)[0]];
        if (!p.memory?.[w.name]) assert(['look', 'meaning'].includes(what(first)), first.id);
      }
    }
});

test('the first ten words in a theme also have two cards, with sound on or off', () => {
  for (const paused of [{}, { listen: now + PAUSE, speak: now + PAUSE }])
    for (const theme of themes) {
      const { tasks } = lessonOf(topics, after(0, { paused }), now, theme);
      const cards = tasks.filter((t) => t.kind === 'flash');
      assert.equal(cards.length, 2, theme.id);
      for (const card of cards)
        assert(
          tasks.some((t) => t.id === one(card.shows!).tasks.meaning.id),
          card.id
        );
    }
});

test('a first lesson about an everyday situation includes a phrase to assemble', () => {
  for (const theme of themes.filter((t) => t.section === 'poland'))
    for (const mood of moods) {
      const { tasks } = lessonOf(topics, after(0, mood), now, theme);
      assert.equal(tasks.length, 22, theme.id);
      assert(
        tasks.some((t) => t.kind === 'flash' && t.shows?.includes(' ')),
        theme.id
      );
    }
});

test('a short lesson recalls one word by card, once, and never repeats an exercise', () => {
  for (let n = 1; n <= 5; n++) {
    const lesson = make(study(after(0), words.slice(0, n), true));
    assert.equal(lesson.tasks.filter((t) => t.kind === 'flash').length, 1);
    assert.equal(new Set(lesson.tasks.map((t) => t.id)).size, lesson.tasks.length);
  }
});

test('a new word is not asked by ear alone, but its pair is heard', () => {
  const { tasks } = make(after(12));
  assert(!tasks.some((t) => t.listen));
  const pairs = tasks.filter((t) => t.kind === 'pairs');
  assert.equal(pairs.length, 2);
  const heard = pairs.map(({ pairs: list }) => typeof list[0][0] !== 'string');
  assert.deepEqual(heard, [false, true]);
  assert(make(known(after(30), 2)).tasks.some((t) => t.listen));
});

test('whoever cannot listen now has everything to read', () => {
  const paused = { listen: now + PAUSE / 2 };
  const { tasks } = make(known(after(30, { paused }), 2));
  assert.equal(tasks.length, 22);
  assert(!tasks.some((t) => t.listen));
  for (const t of tasks)
    if (t.kind === 'pairs') assert(t.pairs.every(([pl]) => typeof pl === 'string'));
});

test('words that slip away come first, and there is room for new ones', () => {
  const p = known(after(6), 1);
  const fresh = Object.fromEntries(all.slice(6, 12).map((l) => [l.id, true]));
  const later = { ...p, completed: [...p.completed, ...Object.keys(fresh)] };
  const own = wordsIn(make(later), words);
  assert.equal(own.filter((w) => p.memory![w.name]).length, 6);
  assert.equal(own.filter((w) => !p.memory![w.name]).length, 4);
  // Without new ones the lesson is full all the same.
  assert.equal(namesOf(make(p)).length, SIZE);
});

test('words that the learner has added alternate with those of the lessons', () => {
  const health = themes.find((t) => t.id === 'health')!;
  const p = study(
    after(6),
    words.filter((w) => health.words.includes(w.pl)),
    true
  );
  const own = wordsIn(make(p), words);
  assert.equal(own.filter((w) => !w.lesson || !p.completed.includes(w.lesson)).length, 5);
});

test('after the first lesson there are as many words as it has brought', () => {
  const p = after(1);
  const lesson = make(p);
  const own = knownWords(topics, p).map((w) => w.pl);
  assert(own.length > 2 && own.length < SIZE);
  assert.deepEqual(namesOf(lesson).sort(), own.sort());
  assert(lesson.tasks.length >= 2 * own.length);
  assert.deepEqual(make(after(0)).tasks, []);
});

test('with five words or less each of them is recalled twice, so the lesson is not too short', () => {
  const p = study(after(0), ['kran', 'rura', 'sufit', 'wiadro', 'latarka'].map(one), true);
  const lesson = make(p);
  assert.equal(lesson.tasks.length, 16);
  for (const w of wordsIn(lesson, words)) assert.equal(places(lesson, w).length, 4, w.pl);
  const two = make(study(after(0), [one('kran'), one('rura')], true));
  assert(!two.tasks.some((t) => t.kind === 'pairs'), 'two pairs would be a guess');
  assert.equal(two.tasks.length, 6);
});

test('two words that are close in meaning never stand in the same pairs', () => {
  for (let n = 0; n < 40; n++) {
    const { tasks } = make(known(after(60, { seen: { x: n } }), 2, 30 + n));
    for (const t of tasks) {
      if (t.kind !== 'pairs') continue;
      const own = t.pairs.map(([pl]) =>
        one(typeof pl === 'string' ? pl : (pl as { audio: string }).audio)
      );
      assert.equal(new Set(own.map((w) => w.ru)).size, own.length);
      for (const w of own) assert(!own.some((x) => x !== w && w.like.includes(x.pl)), w.pl);
    }
  }
});

test('practising one word is a lesson of ten with this word in it', () => {
  const p = known(after(30), 2);
  const lesson = lessonWith(topics, p, now, 'okienko', clear);
  assert.equal(lesson.id, 'word.okienko');
  assert.equal(lesson.tasks.length, 22);
  const own = namesOf(lesson);
  assert.equal(own.length, SIZE);
  assert(own.includes('okienko'));
});

test('opening a lesson from a word puts it first and makes it the first card', () => {
  for (const mood of moods)
    for (const pl of ['okienko', 'w', 'umówić się, że']) {
      const p = known(after(30, mood), 2);
      const { tasks } = lessonWith(topics, p, now, pl, clear);
      assert.equal(tasks.find((t) => t.kind === 'flash')?.id, one(pl).tasks.card.id, pl);
      assert(Object.values(one(pl).tasks).includes(tasks[0]), pl);
      assert.equal(tasks.filter((t) => t.id === one(pl).tasks.card.id).length, 1, pl);
    }
});

test('a word that is still asleep brings its neighbours, and wakes up', () => {
  const p = after(0);
  const lesson = lessonWith(topics, p, now, 'kaucja', clear);
  const own = wordsIn(lesson, words);
  assert.equal(own.length, SIZE);
  assert(own.every((w) => w.unit === one('kaucja').unit));
  let step = { profile: p, session: start(lesson, p) };
  while (step.session.queue.length) {
    const task = lesson.tasks.find((t) => t.id === step.session.queue[0])!;
    const profile = remember(step.profile, task, 'correct', now);
    step = advance(profile, step.session, { verdict: 'correct' }, all);
  }
  assert(knownWords(topics, step.profile).some((w) => w.pl === 'kaucja'));
  assert.deepEqual(step.profile.completed, [], 'the path does not move');
});

test('a lesson about a theme has only its words, and leaves out those taken off', () => {
  const health = themes.find((t) => t.id === 'health')!;
  const lesson = lessonOf(topics, after(0), now, health, clear);
  assert.equal(lesson.id, 'words.health');
  const own = namesOf(lesson);
  assert.equal(own.length, SIZE);
  assert(own.every((pl) => health.words.includes(pl)));
  const less = study(study(after(0), health.words.map(one), true), [one('lek')], false);
  const off = { ...less, study: { ...less.study, lek: false } };
  for (const mood of moods)
    assert(!namesOf(lessonOf(topics, { ...off, ...mood }, now, health, clear)).includes('lek'));
});

test('what was left halfway goes on, whatever would be in a new lesson', () => {
  const p = known(after(30), 2);
  const health = themes.find((t) => t.id === 'health')!;
  for (const open of [
    (x: Profile, at: number) => lessonWith(topics, x, at, 'okienko', clear),
    (x: Profile, at: number) => lessonOf(topics, x, at, health, clear),
  ]) {
    const lesson = open(p, now);
    const later = { ...p, seen: { x: 9 }, sessions: { [lesson.id]: start(lesson, p) } };
    assert.deepEqual(open(later, now + DAY), lesson);
  }
});

test('ten words are known the next day, and wait for their time', () => {
  let p = after(12);
  const lesson = make(p);
  for (const t of lesson.tasks) p = remember(p, t, 'correct', now);
  const own = wordsIn(lesson, words);
  for (const w of own) assert.deepEqual(p.memory![w.name], { step: 0, due: dayOf(now) + 1 });
  const again = wordsIn(make(p), words);
  assert(!again.some((w) => own.some((x) => x.pl === w.pl)), 'not due today');
  const back = wordsIn(make(p, now + DAY), words);
  assert.equal(back.filter((w) => own.some((x) => x.pl === w.pl)).length, 6);
});

test('after a lesson there is more of the same, as long as something is new or due', () => {
  const health = themes.find((t) => t.id === 'health')!;
  const id = (p: Profile, from: string) => moreAfter(topics, p, now, from, clear)?.id;
  assert.equal(id(after(12), 'words'), 'words');
  assert.equal(id(after(12), 'word.okienko'), 'words');
  assert.equal(id(after(12), 'words.health'), 'words.health');
  assert.equal(id(after(12), 't01u1l1'), undefined);
  assert.equal(id(known(after(12), 2, 0), 'words'), undefined, 'all is known, and nothing is due');
  const memory = Object.fromEntries(
    health.words.map((pl) => [one(pl).name, { step: 1, due: dayOf(now) + 2 }])
  );
  assert.equal(id(after(12, { memory }), 'words.health'), undefined);
});
