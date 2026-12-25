import test from 'node:test';
import assert from 'node:assert/strict';
import { initial, start } from '../src/concert/engine.ts';
import {
  audience,
  castOf,
  hostOf,
  kinds,
  minutesOf,
  nextName,
  opens,
  troupeOf,
} from '../src/concert/finish/opening-facts.ts';
import {
  actors,
  type Actor,
  type Lesson,
  type LessonKind,
  type Task,
} from '../src/concert/schema.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';

const lessons = path([topic01]);
const told = lessons.filter((l) => ['story', 'radio'].includes(l.kind));
const task = (id: string, lines: [Actor, string][]): Task => ({
  id,
  kind: 'choice',
  prompt: 'Kto?',
  hint: 'Kto?',
  why: 'Kto?',
  lines,
  options: ['a', 'b'],
  correct: [0],
});
const lesson = (kind: LessonKind, tasks: Task[]): Lesson => ({
  id: 'x',
  kind,
  actor: 'karolina',
  title: 'Kto?',
  goal: 'Kto?',
  tasks,
});

test('a story and a broadcast begin with a title, and only at their beginning', () => {
  const s = start(told[0], initial('ru'));
  assert(opens(s));
  assert(
    !opens({ ...s, log: [{ id: 'a', verdict: 'correct', picks: [], text: '', helped: false }] })
  );
  assert(!opens(start(lessons[0], initial('ru'))));
  assert(!opens({ ...s, lesson: lesson('radio', []) }), 'nothing to announce');
});

test('the host stands first, then those who speak most, and nobody who is silent', () => {
  const lines: [Actor, string][] = [
    ['rudek', 'Raz.'],
    ['teodor', 'Dwa.'],
    ['teodor', 'Trzy.'],
    ['karolina', 'Cztery.'],
    ['dzejson', 'Pięć.'],
    ['bociana', 'Sześć.'],
  ];
  assert.deepEqual(castOf(lesson('story', [task('a', lines)])), [
    'karolina',
    'teodor',
    'rudek',
    'dzejson',
  ]);
  assert.deepEqual(castOf(lesson('story', [task('a', [['rudek', 'Raz.']])])), ['rudek']);
  for (const l of told) {
    const cast = castOf(l);
    assert(cast.length >= 2 && cast.length <= 4, l.id);
    assert.equal(new Set(cast).size, cast.length);
  }
});

test('a broadcast belongs to its presenter, whoever gives the lesson its name', () => {
  for (const l of told) assert.equal(hostOf(l), l.kind === 'radio' ? 'karolina' : l.actor, l.id);
});

test('three take the bow: the cast of a story, or the host with two friends', () => {
  for (const l of lessons) {
    const troupe = troupeOf(l);
    assert.equal(new Set(troupe).size, 3, l.id);
    assert.equal(troupe[0], actors[hostOf(l)]);
    const cast = castOf(l, 3).map((a) => actors[a]);
    if (told.includes(l)) assert.deepEqual(troupe.slice(0, cast.length), cast, l.id);
  }
});

test('whoever does not play watches', () => {
  const everyone = Object.keys(actors).length;
  for (const l of told) {
    const watching = audience(l);
    assert.equal(watching.length + castOf(l).length, everyone, l.id);
    assert(!watching.some((actor) => castOf(l).includes(actor)));
  }
});

test('the length of a story is a fair guess', () => {
  for (const l of told) {
    const minutes = minutesOf(l);
    assert(Number.isInteger(minutes) && minutes >= 2 && minutes <= 5, l.id + ': ' + minutes);
  }
  assert.equal(minutesOf(lesson('story', [task('a', [['rudek', 'Raz.']])])), 1);
});

test('every kind of lesson has a short name for the button that leads to it', () => {
  assert.equal(nextName(lesson('radio', []), 'ru'), 'Дальше: Радио');
  assert.equal(nextName(lesson('radio', []), 'en'), 'Next: Radio');
  for (const [kind, names] of Object.entries(kinds))
    for (const name of names) assert(name.length > 1 && name.length <= 12, kind + ': ' + name);
});
