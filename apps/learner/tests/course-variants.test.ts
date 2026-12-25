import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate } from '../src/concert/engine.ts';
import { split } from '../src/concert/grade.ts';
import type { Task } from '../src/concert/schema.ts';
import { translation } from '../src/concert/words.ts';
import { tasksOf } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { files } from '../src/course/topic-01/variants/index.ts';

const lessons = topic01.units.flatMap((u) => u.lessons);
const ordinary = lessons.filter((l) => /l[136]$/.test(l.id));

test('every place of an ordinary lesson has three more exercises, one for each level', () => {
  assert.equal(ordinary.length, 15);
  for (const l of ordinary) {
    assert.equal(l.variants?.length, l.tasks.length, l.id);
    for (const row of l.variants!)
      assert.deepEqual(
        row.map((t) => t.level ?? 2),
        [1, 2, 3],
        row[0].id
      );
  }
});

test('a word means in its lesson what the author of the exercise has written', () => {
  for (const [name, { words }] of Object.entries(files)) {
    const l = lessons.find(({ id }) => id === 't01' + name)!;
    for (const [key, [ru, en]] of Object.entries(words))
      assert.deepEqual(translation(key, l, topic01.words), { ru, en }, name + ' ' + key);
  }
});

/** The tiles of a sentence, one after the other. */
function build(t: Extract<Task, { kind: 'order' }>, answer: string) {
  const picks: number[] = [];
  let left = split(answer).join(' ');
  while (left) {
    const i = t.words.findIndex(
      (w, k) => !picks.includes(k) && (left + ' ').startsWith(split(w).join(' ') + ' ')
    );
    assert.notEqual(i, -1, t.id + ' has no tile for: ' + left);
    picks.push(i);
    left = left.slice(split(t.words[i]).join(' ').length).trimStart();
  }
  return picks;
}

test('every order that an author accepts can be laid and is accepted', () => {
  const tasks = topic01.units.flatMap((u) => [...u.lessons.flatMap(tasksOf), ...u.reserve]);
  const orders = tasks.filter((t) => t.kind === 'order');
  assert(orders.length > 150);
  for (const t of orders)
    for (const answer of t.answers) {
      const input = { picks: build(t, answer), text: '', helped: false };
      assert.equal(evaluate(t, input).verdict, 'correct', t.id + ' ' + answer);
    }
});
