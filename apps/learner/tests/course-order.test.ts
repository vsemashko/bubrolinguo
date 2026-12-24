import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advance,
  arguable,
  evaluate,
  initial,
  start,
  tutorRequest,
  type Input,
} from '../src/concert/engine.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import type { Task } from '../src/concert/schema.ts';

const isRudek = (t: Task) => t.kind === 'order' && t.answers[0].startsWith('Rudek');
const lesson = path([topic01]).find((l) => l.tasks.some(isRudek))!;
const task = lesson.tasks.find(isRudek)!;
if (task.kind !== 'order') throw Error();
const pick = (...words: string[]): Input => ({
  picks: words.map((w) => task.words.indexOf(w)),
  text: '',
  helped: false,
});
// The list has three orders of this sentence, and this is not one of them.
const other = pick('Rudek', 'zajęty', 'jest', 'do', 'dwunastej');

test('the right words in an order that is not listed are worth asking about', () => {
  assert.equal(evaluate(task, other).verdict, 'retry');
  assert(arguable(task, other));
  assert(!arguable(task, pick('Rudek', 'jest', 'zajęty', 'do', 'dwunasta')), 'another word');
  assert(!arguable(task, pick('Rudek', 'jest', 'zajęty', 'do')), 'a missing word');
});

test('AI is told that only the order is in question', () => {
  const session = { ...start(lesson, initial('ru')), queue: [task.id], input: other };
  const request = tutorRequest(session, 'ru');
  assert.equal(request.answer, 'Rudek zajęty jest do dwunastej');
  assert.match(request.goal, /order/);
  assert.match(request.goal, /Rudek jest zajęty do dwunastej/);
});

test('an order accepted once is accepted at once next time', () => {
  const session = { ...start(lesson, initial('ru')), queue: [task.id], input: other };
  const { profile } = advance(initial('ru'), session, { verdict: 'correct', learn: true });
  assert.equal(evaluate(task, other, profile.accepted?.[task.id]).verdict, 'correct');
});
