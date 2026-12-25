import test from 'node:test';
import assert from 'node:assert/strict';
import { debutProblems } from '../src/course/debut-check.ts';
import {
  group,
  match,
  reply,
  scene,
  tiles,
  vary,
  write,
  type Draft,
} from '../src/course/author.ts';
import type { Line } from '../src/concert/schema.ts';
import { unit } from './course-fixtures.ts';

const help = [
  ['Когда?', 'When?'],
  ['В среду.', 'On Wednesday.'],
] as const;
const lines = (n = 1): Line[] =>
  Array.from({ length: n }, (_, i) => [i % 2 ? 'rudek' : 'dzejson', 'Pasuje mi środa.']);
const ask = (i: number) =>
  scene('Kto ma czas?', { lines: lines(2) }, ['Dzejson ma czas', 'Rudek', 'Oboje'], i % 3, ...help);
const build = () =>
  tiles(['Давай в среду.', 'Wednesday, then.'], 'Spotkajmy się w środę', 'środa na', ...help);
const drafts = (): Draft[] => [
  ask(1),
  ask(2),
  build(),
  ask(1),
  match([['środa', 'среда', 'Wednesday']], ...help),
  build(),
  ask(0),
  reply(['Ответь: подходит.', 'Say yes.'], lines(), ['Pasuje mi środa'], ...help),
  ask(2),
  write(['Откажись.', 'Say no.'], 'Nie mogę.', 'refuses', ...help, lines()),
];
const found = (change: (all: Draft[]) => void = () => undefined) => {
  const all = drafts();
  change(all);
  return debutProblems('t01u1l1', group('t01u1l1.s', all));
};
const one = (change: (all: Draft[]) => void, about: RegExp) => {
  const all = found(change);
  assert.equal(all.length, 1, JSON.stringify(all));
  assert.match(all[0], about);
};

test('a lesson that tells one story and ends in the learner’s own words has no problems', () => {
  assert.deepEqual(found(), []);
});

test('it climbs from understanding to speaking, and no kind comes three times in a row', () => {
  one((all) => all.splice(4, 0, ask(0)), /ten/);
  one((all) => all.splice(1, 2, build(), ask(2)), /begins with two questions/);
  one((all) => all.splice(9, 1, ask(1)), /ends/);
  one((all) => all.splice(7, 1, build()), /one line of the learner/);
  one((all) => all.splice(4, 2, ask(0), ask(1)), /three times/);
});

test('the same two or three characters carry it, and nobody lays a wall of tiles', () => {
  one((all) => {
    for (const t of all.slice(0, 9)) if (t.lines) t.lines = undefined;
  }, /tells nothing/);
  const long = 'Skoro już jesteś to zjedz z nami obiad i zostań na noc bo pada';
  one((all) => (all[2] = tiles(['Раз ты здесь.', 'x'], long, 'jest nas', ...help)), /tiles/);
  one((all) => {
    all[0].lines = [['dzejson', Array(95).fill('pada').join(' ')]];
  }, /words to read/);
});

test('the longest option is not always the right one', () => {
  one((all) => {
    for (const t of all)
      if (t.kind === 'choice') t.options[t.correct[0]] = 'Na pewno ma dużo czasu';
  }, /longest/);
});

test('a line of the learner answers somebody, by keyboard or by voice', () => {
  const t = reply(['Ответь: да.', 'Say yes.'], lines(), ['Tak'], ...help);
  assert.deepEqual([t.kind, t.part, t.lines], ['type', 'own', lines()]);
});

test('a debut brings its own title and stands before the stock of its lesson', () => {
  const debut = {
    title: ['Сказка', 'A tale'],
    goal: ['Скажи да.', 'Say yes.'],
    tasks: drafts(),
  } as const;
  const u = vary(unit('t01u1'), {}, {}, { t01u1l1: { ...debut, tasks: drafts() } });
  const [l, other] = u.lessons;
  assert.deepEqual(l.title, { ru: 'Сказка', en: 'A tale' });
  assert.equal(l.debut?.[9].id, 't01u1l1.s10');
  assert.equal(l.tasks[0].id, 't01u1l1.01', 'the stock keeps its numbers');
  assert.equal(other.debut, undefined);
});
