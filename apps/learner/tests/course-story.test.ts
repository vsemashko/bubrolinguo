import test from 'node:test';
import assert from 'node:assert/strict';
import { reveal } from '../src/concert/reveal.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import type { Line, Task } from '../src/concert/schema.ts';

const line = (text: string): Line => ['karolina', text];
const question = (...lines: Line[]): Task => ({
  id: lines.map((l) => l[1]).join(),
  kind: 'choice',
  prompt: 'Kto?',
  hint: '…',
  why: '…',
  options: ['a', 'b', 'c'],
  correct: [0],
  lines,
});
const tasks = [question(line('1'), line('2')), question(line('3'), line('4'), line('5'))];

test('the first line is open at once and the question waits for the last one', () => {
  assert.deepEqual(reveal(tasks, 0, 1), { past: [], current: [line('1')], ready: false });
  assert.deepEqual(reveal(tasks, 0, 2).ready, true);
});

test('lines of earlier questions stay on the screen', () => {
  assert.deepEqual(reveal(tasks, 1, 2), {
    past: [line('1'), line('2')],
    current: [line('3'), line('4')],
    ready: false,
  });
  assert.equal(reveal(tasks, 1, 9).current.length, 3);
  assert.equal(reveal(tasks, 1, 9).ready, true);
});

test('a question without lines is asked straight away', () => {
  assert.deepEqual(reveal([{ ...tasks[0], lines: undefined }], 0, 1), {
    past: [],
    current: [],
    ready: true,
  });
});

test('every story of the course can be read to the end one line at a time', () => {
  for (const unit of topic01.units) {
    const story = unit.lessons.find((l) => l.kind === 'story')!;
    let read = 0;
    story.tasks.forEach((_, i) => {
      let shown = 1;
      while (!reveal(story.tasks, i, shown).ready) shown++;
      read += reveal(story.tasks, i, shown).current.length;
    });
    assert.equal(read, story.tasks.flatMap((t) => t.lines ?? []).length);
  }
});
