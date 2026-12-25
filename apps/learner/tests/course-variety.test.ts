import test from 'node:test';
import assert from 'node:assert/strict';
import { compose, rate, renew, START } from '../src/course/variety.ts';
import { tasksOf } from '../src/course/course.ts';
import { initial, start, type Profile } from '../src/concert/engine.ts';
import { bi, type Lesson, type Task } from '../src/concert/schema.ts';

const make = (id: string, level?: 1 | 2 | 3): Task => ({
  id,
  part: 'form',
  kind: 'choice',
  prompt: bi('Выбери.', 'Choose.'),
  context: id + ' ___',
  options: [id + 'x', id + 'y', id + 'z'],
  correct: [0],
  hint: bi('а', 'a'),
  why: bi('а', 'a'),
  ...(level && { level }),
});
const slots = Array.from({ length: 10 }, (_, i) => 'l1.' + String(i + 1).padStart(2, '0'));
const lesson: Lesson = {
  id: 'l1',
  kind: 'mixed',
  actor: 'karolina',
  title: bi('Урок', 'Lesson'),
  goal: bi('Цель', 'Goal'),
  tasks: slots.map((id) => make(id)),
  variants: slots.map((id) => [make(id + 'a', 1), make(id + 'b', 2), make(id + 'c', 3)]),
};
const person = (more: Partial<Profile> = {}): Profile => ({ ...initial('ru'), ...more });
/** The same numbers every time. */
function dice(seed: number) {
  let n = seed * 7919;
  return () => {
    n = (n * 48271 + 11) % 2147483647;
    return n / 2147483647;
  };
}
const ids = (l: Lesson) => l.tasks.map((t) => t.id);
const played = (p: Profile, seed: number) => ids(compose(lesson, p, dice(seed)));

test('the same lesson is another one each time, and every place keeps its purpose', () => {
  const rounds = [1, 2, 3, 4, 5, 6].map((seed) => played(person(), seed));
  assert.equal(new Set(rounds.map(String)).size, rounds.length);
  for (const round of rounds) {
    assert.equal(round.length, 10);
    round.forEach((id, i) => assert.equal(id.slice(0, 5), slots[i]));
  }
  assert.equal(compose(lesson, person(), dice(1)).variants, undefined, 'the stock is not saved');
});

test('what has been met waits until the rest has been met too', () => {
  let p = person();
  const met: string[] = [];
  for (let round = 0; round < 4; round++) {
    const now = played(p, 7 + round);
    met.push(...now);
    p = {
      ...p,
      seen: { ...p.seen, ...Object.fromEntries(now.map((id, i) => [id, round * 10 + i + 1])) },
    };
  }
  assert.equal(new Set(met).size, 40, 'four rounds without one repetition');
  const again = played(p, 99);
  assert(again.filter((id) => met.slice(0, 20).includes(id)).length >= 8, 'then the oldest first');
});

test('easier exercises for a shaky learner, harder ones for a sure one', () => {
  const share = (level: number, wanted: string) => {
    const all = Array.from({ length: 40 }, (_, seed) => played(person({ level }), seed + 1)).flat();
    return all.filter((id) => id.endsWith(wanted)).length / all.length;
  };
  assert(share(1, 'a') > 0.45 && share(1, 'c') < 0.05);
  assert(share(3, 'c') > 0.45 && share(3, 'a') < 0.05);
  assert(share(2, 'a') > 0.1 && share(2, 'c') > 0.1);
});

test('the answer has no fixed place', () => {
  const places = [1, 2, 3, 4].flatMap((seed) =>
    compose(lesson, person(), dice(seed)).tasks.map((t) => {
      assert(t.kind === 'choice');
      assert.equal(t.options[t.correct[0]], t.id + 'x', 'the key moves with its option');
      return t.correct[0];
    })
  );
  for (const i of [0, 1, 2]) assert(places.filter((n) => n === i).length > 6);
});

test('a lesson is told from beginning to end first, and other exercises come after that', () => {
  const told = ['s01', 's02', 's03'].map((n) => make('l1.' + n));
  const l: Lesson = { ...lesson, debut: told };
  const first = compose(l, person(), dice(1));
  assert.deepEqual(ids(first), ['l1.s01', 'l1.s02', 'l1.s03'], 'nothing is mixed in');
  assert.deepEqual([first.debut, first.variants], [undefined, undefined]);
  assert.equal(tasksOf(l).length, 43, 'mistakes and practice know them too');
  const seen = { 'l1.s01': 1, 'l1.s02': 2 };
  assert.equal(ids(compose(l, person({ seen }), dice(1)))[0], 'l1.s01', 'it was broken off');
  const later = compose(l, person({ seen, completed: ['l1'] }), dice(1));
  assert.equal(later.tasks.length, 10);
  assert(!ids(later).some((id) => id.includes('s0')), 'nobody is told the same story twice');
  const before = compose(l, person({ completed: ['l1'] }), dice(1));
  assert.equal(ids(before)[0], 'l1.s01', 'done before the story was written');
  const saved = renew(first, { ...l, debut: told.map((t) => ({ ...t, why: bi('н', 'n') })) });
  assert.deepEqual(
    saved.tasks.map((t) => t.why),
    told.map(() => bi('н', 'n'))
  );
});

test('a lesson without variants stays as it was written', () => {
  const plain = { ...lesson, variants: undefined };
  assert.equal(compose(plain, person(), dice(1)), plain);
});

test('a paused lesson goes on with its own exercises and their corrected texts', () => {
  const saved = compose(lesson, person(), dice(3));
  const fixed: Lesson = {
    ...lesson,
    tasks: lesson.tasks.map((t) => ({ ...t, why: bi('новое', 'new') })),
    variants: lesson.variants!.map((row) => row.map((t) => ({ ...t, why: bi('новое', 'new') }))),
  };
  const next = renew(saved, fixed);
  assert.deepEqual(ids(next), ids(saved));
  next.tasks.forEach((t, i) => {
    const old = saved.tasks[i];
    assert(t.kind === 'choice' && old.kind === 'choice');
    assert.deepEqual(t.why, bi('новое', 'new'));
    assert.deepEqual(t.options, old.options);
    assert.deepEqual(t.correct, old.correct);
  });
});

test('first answers move the level, later ones and other lessons do not', () => {
  const p = person();
  const s = start(lesson, p);
  const up = rate(p, s, 'correct');
  const down = rate(p, s, 'retry');
  assert(up.level! > START && down.level! < START);
  assert(START - down.level! > 3 * (up.level! - START), 'about four right answers for one wrong');
  const again = { ...s, log: [{ ...s.input, id: s.queue[0], verdict: 'retry' as const }] };
  assert.equal(rate(p, again, 'correct'), p, 'the same exercise a second time');
  assert.equal(rate(p, { ...s, input: { ...s.input, helped: true } }, 'correct'), p, 'with a hint');
  assert.equal(rate(p, s, 'compare'), p);
  let best = p;
  for (let i = 0; i < 200; i++) best = rate(best, s, 'correct');
  assert.equal(best.level, 3);
});

test('a hard exercise says more when it goes right, an easy one when it goes wrong', () => {
  const at = (level: 1 | 3) => start({ ...lesson, tasks: [make('l1.01', level)] }, person());
  const move = (level: 1 | 3, verdict: 'correct' | 'retry') =>
    Math.abs(rate(person(), at(level), verdict).level! - START);
  assert(move(3, 'correct') > move(1, 'correct'));
  assert(move(1, 'retry') > move(3, 'retry'));
});

test('mistakes, practice and checks see the variants as well', () => {
  assert.equal(tasksOf(lesson).length, 40);
  assert.equal(tasksOf({ ...lesson, variants: undefined }).length, 10);
});
