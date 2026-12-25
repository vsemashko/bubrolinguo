import test from 'node:test';
import assert from 'node:assert/strict';
import { reveal } from '../src/concert/reveal.ts';
import { completed, faces, linesOf, onAir, playersOf, stageAfter } from '../src/concert/tale.ts';
import { path } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import type { Line, Stage, Task } from '../src/concert/schema.ts';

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
const stories = path([topic01, topic02]).filter((l) => l.kind === 'story');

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

test('the right option completes the next line, and the line stays in the story', () => {
  const gap: Task = { ...tasks[0], fill: ['teodor', 'Mam ___, Karolino.'] };
  assert.deepEqual(completed(gap), ['teodor', 'Mam a, Karolino.']);
  assert.equal(completed(tasks[0]), undefined);
  assert.deepEqual(
    linesOf(gap).map(([, text]) => text),
    ['1', '2', 'Mam a, Karolino.']
  );
  assert.deepEqual(reveal([gap, tasks[1]], 1, 1).past.at(-1), ['teodor', 'Mam a, Karolino.']);
  const stage: Stage = { at: 'teodor', on: ['teodor'] };
  assert.deepEqual(completed({ ...gap, fill: ['narrator', '___', stage] }), [
    'narrator',
    'a',
    stage,
  ]);
});

const home: Stage = { at: 'karolina', on: ['karolina', 'teodor'] };
const call: Stage = { ...home, far: { at: 'stairs', on: ['rudek'] } };
const told: Line[] = [
  ['narrator', 'Poniedziałek.', home],
  ['karolina', 'Cześć!'],
  ['narrator', 'Dzwoni telefon.', call],
  ['rudek', 'Halo?'],
];

test('the stage stays as it is until a line changes it', () => {
  assert.equal(stageAfter(told.slice(0, 2)), home);
  assert.equal(stageAfter(told), call);
  assert.equal(stageAfter([line('1')]), undefined);
  assert.deepEqual(playersOf([question(...told)]), ['karolina', 'teodor', 'rudek']);
});

test('everybody looks at the one who speaks, and the speaker at the others', () => {
  const three: Stage = { at: 'cafe', on: ['karolina', 'teodor', 'rudek'] };
  assert.deepEqual(faces(three.on, 'karolina'), ['right', 'left', 'left']);
  assert.deepEqual(faces(three.on, 'teodor'), ['right', 'right', 'left']);
  assert.deepEqual(faces(three.on, 'rudek'), ['right', 'right', 'left']);
  assert.deepEqual(faces(['karolina', 'teodor'], 'narrator'), ['right', 'left']);
  assert.deepEqual(faces(['karolina'], 'karolina'), ['right']);
  assert.deepEqual(faces(['karolina', 'teodor'], 'rudek', 'left'), ['left', 'left']);
  assert.deepEqual(faces(['rudek'], 'karolina', 'left'), ['left']);
});

test('those who talk in a recording stand on both sides of it, the host always first', () => {
  const talk: Line[] = [
    ['rudek', 'Halo?'],
    ['karolina', 'Tu radio.'],
    ['rudek', 'Nie zamawiałem.'],
  ];
  assert.deepEqual(onAir(talk, 'karolina'), {
    at: 'karolina',
    on: ['karolina'],
    far: { at: 'karolina', on: ['rudek'] },
  });
  assert.deepEqual(onAir(talk)?.on, ['rudek']);
  assert.deepEqual(onAir(talk, 'bociana')?.at, 'bociana', 'her studio, although she is silent');
  assert.deepEqual(onAir(talk, 'bociana')?.on, ['rudek']);
  assert.equal(onAir(talk.slice(0, 1), 'karolina'), undefined, 'one voice is no talk');
});

test('every story of the course can be read to the end one line at a time', () => {
  assert.equal(stories.length, 10);
  for (const story of stories) {
    let read = 0;
    story.tasks.forEach((_, i) => {
      let shown = 1;
      while (!reveal(story.tasks, i, shown).ready) shown++;
      read += reveal(story.tasks, i, shown).current.length;
    });
    assert.equal(read, story.tasks.flatMap((t) => t.lines ?? []).length);
  }
});
