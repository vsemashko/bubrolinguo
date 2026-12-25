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

const drawnIn = (tasks: Task[]) =>
  tasks.filter(
    (t) => t.kind === 'choice' && t.options.some((o) => typeof o === 'object' && 'shows' in o)
  );

test('a new word with a clear picture is found among four pictures', () => {
  const p = after(1);
  const tasks = wordLesson(topics, p, now, () => []).tasks;
  assert.equal(tasks.length, 10);
  const looks = drawnIn(tasks);
  assert.equal(looks.length, 2, 'half of the new words, so that the sentences stay');
  for (const t of looks) {
    assert(t.kind === 'choice' && typeof t.context === 'string' && t.noGloss?.length === 1);
    const shown = t.options.map((o) => (typeof o === 'object' && 'shows' in o ? o.shows : ''));
    assert.equal(new Set(shown).size, 4, t.id + ' ' + shown);
    assert(!shown.includes(''));
    const word = knownWords(topics, p).find((w) => w.pl === shown[t.correct[0]])!;
    assert(local(t.prompt, 'ru').includes(word.pl));
    assert.deepEqual(
      word.like.filter((l) => shown.includes(l)),
      [],
      t.id + ' has a synonym'
    );
  }
});

test('an unclear picture is not asked about, and two that fit never stand side by side', () => {
  const p = after(1);
  assert.equal(drawnIn(wordLesson(topics, p, now).tasks).length, 0);
  const own = topic01.units[0].vocabulary!.map((w) => w.pl);
  const [asked, doubles] = [own.slice(0, 9), own.slice(5, -3)];
  const lookUp = (word: string) => (asked.includes(word) ? doubles : undefined);
  const looks = drawnIn(wordLesson(topics, p, now, lookUp).tasks);
  assert(looks.length > 0);
  for (const t of looks) {
    assert(t.kind === 'choice');
    const shown = t.options.map((o) => (typeof o === 'object' && 'shows' in o ? o.shows : ''));
    const [word] = shown.splice(t.correct[0], 1);
    assert(asked.includes(word), word);
    assert(!shown.some((other) => doubles.includes(other)), t.id + ' ' + shown);
  }
  const alone = drawnIn(wordLesson(topics, p, now, () => own.slice(2)).tasks);
  assert.equal(alone.length, 0, 'three pictures are not enough');
});

test('one or two words are not enough for pairs', () => {
  const memory = { 'mieć okienko': { step: 0, due: dayOf(now) } };
  const alone = lesson({ ...initial('ru'), memory });
  assert(alone.length > 0);
  assert(!alone.some((t) => t.kind === 'pairs'));
});

test('the word one has to say in Polish is shown in a picture', () => {
  for (const { pl, tasks } of knownWords(topics, after(30))) {
    assert.equal(tasks.pick.shows, pl);
    assert.equal(tasks.card.shows, pl);
    assert.equal(tasks.meaning.shows, undefined, 'it would give the meaning away');
    assert.equal(tasks.ear.shows, undefined);
  }
});

test('a wrong picture is among the mistakes', () => {
  const p = after(1);
  const clear = () => [];
  const words = practiceSets(topics, p, now, clear).find((s) => s.lesson.id === 'words')!.lesson;
  const look = drawnIn(words.tasks)[0];
  const session = { ...start(words, p), queue: [look.id, ...words.tasks.map((t) => t.id)] };
  const wrong = advance(p, session, { verdict: 'retry' }, all).profile;
  assert.equal(practiceSets(topics, wrong, now, clear)[0].lesson.tasks[0].id, look.id);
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

test('the answer moves from one exercise about a word to the next', () => {
  for (const { pl, tasks } of knownWords(topics, after(30))) {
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
