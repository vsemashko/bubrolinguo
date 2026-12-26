import test from 'node:test';
import assert from 'node:assert/strict';
import { practiceSets } from '../src/course/practice.ts';
import { path } from '../src/course/course.ts';
import type { Forms } from '../src/course/dictionary.ts';
import { books } from '../src/course/themes/index.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { courseWords, knownWords } from '../src/course/vocabulary.ts';
import { wordLesson } from '../src/course/word-lesson.ts';
import { advance, initial, start, type Profile } from '../src/concert/engine.ts';
import { local, type Task } from '../src/concert/schema.ts';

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

const drawnIn = (tasks: Task[]) =>
  tasks.filter(
    (t) => t.kind === 'choice' && t.options.some((o) => typeof o === 'object' && 'shows' in o)
  );

test('a new word with a clear picture is found among four pictures', () => {
  const p = after(6);
  const looks = drawnIn(wordLesson(topics, p, now, () => []).tasks);
  assert(looks.length >= 4 && looks.length <= 6, 'half of the new words, so the sentences stay');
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
  const p = after(6);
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

test('a wrong picture is among the mistakes', () => {
  const p = after(1);
  const clear = () => [];
  const words = practiceSets(topics, p, now, clear).find((s) => s.lesson.id === 'words')!.lesson;
  const look = drawnIn(words.tasks)[0];
  const session = { ...start(words, p), queue: [look.id, ...words.tasks.map((t) => t.id)] };
  const wrong = advance(p, session, { verdict: 'retry' }, all).profile;
  assert.equal(practiceSets(topics, wrong, now, clear)[0].lesson.tasks[0].id, look.id);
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
