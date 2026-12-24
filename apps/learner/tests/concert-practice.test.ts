import test from 'node:test';
import assert from 'node:assert/strict';
import { placement, practiceLessons, timers } from '../src/concert/practice.ts';
import { bi, local, type Lesson, type Task } from '../src/concert/schema.ts';

function task(id: string): Task {
  return {
    id,
    kind: 'type',
    prompt: 'Próba ___ środę.',
    answers: ['w'],
    hint: 'Kiedy?',
    why: 'w środę',
  };
}
function lesson(id: string, tasks: Task[]): Lesson {
  return {
    id,
    kind: 'mixed',
    actor: 'teodor',
    tasks,
    title: bi('Встреча', 'Meeting'),
    goal: 'Kiedy?',
  };
}

const lessons = [
  lesson('01a', [task('a'), task('b'), task('c')]),
  lesson('09c', [
    task('d'),
    task('e'),
    task('f'),
    task('g'),
    task('h'),
    task('09.11'),
    { ...task('branch'), branch: { after: 'a', choice: 1, override: {} } },
    {
      id: 'chat',
      kind: 'talk',
      prompt: 'Co dalej?',
      sample: 'Nie wiem.',
      goal: 'Powiedz.',
      hint: '…',
      why: '…',
    },
  ]),
];

test('the 04a entry check has ten scorable items and keeps its audio answers hidden', () => {
  assert.equal(placement.id, 'jump');
  assert.deepEqual(
    placement.tasks.map((t) => t.id),
    Array.from({ length: 10 }, (_, i) => 'J' + (i + 1))
  );
  assert.deepEqual(
    placement.tasks.filter((t) => t.listen).map((t) => t.id),
    ['J3', 'J9']
  );
  const keys = placement.tasks.map((t) => {
    if (t.kind === 'choice') {
      assert.equal(t.correct.length, 1);
      return t.options[t.correct[0]];
    }
    assert.equal(t.kind, 'type');
    return t.answers[0];
  });
  assert.deepEqual(keys, [
    'Nie',
    'We wtorek',
    '8.30',
    'na',
    'przystanku',
    '13.25',
    'biblioteki',
    'kina',
    'Prawa',
    'Spóźnię się.',
  ]);
});

test('practice is usable before completing any path node and does not unlock daily review early', () => {
  const opening = practiceLessons(lessons, [], [], '2026-03-16');
  assert.ok(opening.find((l) => l.id === 'words')?.tasks.every((t) => t.kind === 'flash'));
  assert.ok(!opening.some((l) => ['review', 'daily', 'mistakes'].includes(l.id)));
  assert.deepEqual(Object.keys(timers).sort(), [
    'duel',
    'frenzy',
    'lightning',
    'match',
    'ramp',
    'rapid',
  ]);
  for (const id of Object.keys(timers)) {
    const round = opening.find((l) => l.id === id);
    assert.ok(round && round.kind === 'challenge' && timers[id] > 0);
    assert.ok(round.tasks.length >= 3 && round.tasks.length <= 8);
    assert.ok(round.tasks.every((t) => !['talk', 'write', 'respond'].includes(t.kind)));
    assert.ok(local(round.title, 'ru') && local(round.title, 'en'));
  }
  const partial = practiceLessons(lessons, ['01a'], [], '2026-03-16');
  assert.ok(!partial.some((l) => l.id === 'daily'));
  assert.ok(partial.find((l) => l.id === 'review')?.tasks.includes(lessons[0].tasks[0]));
  assert.ok(!partial.some((l) => l.tasks.includes(lessons[1].tasks[0])));
});

test('mistakes keep original IDs, support practice cards and omit duplicates, unknown IDs and scene-only tasks', () => {
  const day = '2026-04-04';
  const word = practiceLessons(lessons, [], [], day).find((l) => l.id === 'words')!.tasks[0];
  const issues = ['gone', 'a', 'a', 'branch', 'chat', '09.11', word.id];
  const missed = practiceLessons(lessons, [], issues, day).find((l) => l.id === 'mistakes')!;
  assert.equal(missed.tasks[0], lessons[0].tasks[0]);
  assert.equal(missed.tasks[1], word);
  assert.ok(missed.tasks.every((t) => !['branch', 'chat', 'gone', '09.11'].includes(t.id)));
  assert.equal(new Set(missed.tasks.map((t) => t.id)).size, missed.tasks.length);
  assert.ok(!practiceLessons(lessons, [], ['gone'], day).some((l) => l.id === 'mistakes'));
});

test('daily selection changes with the date, prioritises mistakes and never edits source data', () => {
  const before = structuredClone(lessons);
  const daily = (day: string) =>
    practiceLessons(lessons, ['01a', '09c'], ['g'], day).find((l) => l.id === 'daily')!.tasks;
  const today = daily('2026-04-16');
  assert.equal(today[0].id, 'g');
  assert.deepEqual(today, daily('2026-04-16'));
  assert.notDeepEqual(today, daily('2026-04-17'));
  assert.ok(today.every((t) => !['09.11', 'branch', 'chat'].includes(t.id)));
  assert.equal(new Set(today.map((t) => t.id)).size, today.length);
  assert.deepEqual(lessons, before);
});

test('listening and speaking share distinct, unmodified originals before path completion', () => {
  const spoken: Task = {
    id: '01.10',
    kind: 'speak',
    prompt: 'Powtórz',
    answers: ['Środa'],
    hint: 'Ś…',
    why: 'Środa',
  };
  const heard = { ...task('02.06'), listen: 'Próba w środę.' };
  const sets = practiceLessons([lesson('sample', [spoken, heard])], [], [], '2026-03-16');
  assert.deepEqual(sets.find((l) => l.id === 'listen')?.tasks, [heard]);
  assert.deepEqual(sets.find((l) => l.id === 'speak')?.tasks, [spoken]);
  const seen = new Map<string, Task>();
  for (const { tasks } of sets) {
    for (const item of tasks) {
      if (seen.has(item.id)) assert.deepEqual(item, seen.get(item.id));
      seen.set(item.id, item);
    }
  }
});

test('daily practice draws from several lessons instead of replaying one whole scene', () => {
  const path = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) =>
    lesson(
      id,
      Array.from({ length: 4 }, (_, n) => task(id + n))
    )
  );
  const sets = practiceLessons(
    path,
    path.map((l) => l.id),
    [],
    '2026-03-16'
  );
  const daily = sets.find((l) => l.id === 'daily')!;
  assert.equal(new Set(daily.tasks.map((t) => t.id[0])).size, 6);
});
