import test from 'node:test';
import assert from 'node:assert/strict';
import {
  currentTask,
  enter,
  initial,
  lessons,
  pause,
  placement,
  start,
  type Answer,
  type Profile,
} from '../src/concert/engine.ts';
import { needs, PAUSE, still, waits } from '../src/concert/pause.ts';
import type { Lesson, Task } from '../src/concert/schema.ts';
import { topic01 } from '../src/course/topic-01/index.ts';

const help = { prompt: 'Co?', hint: 'x', why: 'x' };
const read = (id: string): Task => ({
  ...help,
  id,
  kind: 'choice',
  options: ['a', 'b'],
  correct: [0],
});
const hear = (id: string): Task => ({ ...read(id), listen: 'Pasuje mi środa.' }) as Task;
const say = (id: string): Task => ({ ...help, id, kind: 'speak', answers: ['Pasuje mi środa'] });
const make = (tasks: Task[], over: Partial<Lesson> = {}): Lesson => ({
  id: 'x1',
  kind: 'mixed',
  actor: 'karolina',
  title: 'x',
  goal: 'x',
  tasks,
  ...over,
});
const mixed = make([read('1'), hear('2'), say('3'), hear('4'), read('5')]);
const radio = make([hear('1'), hear('2')], { kind: 'radio' });
const answered: Answer = { id: '1', picks: [0], text: '', helped: false, verdict: 'correct' };
const now = 1_000_000;
const quiet = (paused: Profile['paused']): Profile => ({ ...initial('ru'), paused });
const course = [mixed];

test('listening means that the text is hidden, speaking that the answer is said', () => {
  assert(needs(hear('1'), 'mixed', 'listen'));
  assert(!needs(read('1'), 'radio', 'listen'), 'a question without a recording');
  const talk = { ...read('1'), lines: [['karolina', 'Cześć!']] } as Task;
  assert(needs(talk, 'radio', 'listen'));
  assert(!needs(talk, 'story', 'listen'), 'a story can be read');
  const clips = { ...read('1'), options: [{ audio: 'Tak' }, { audio: 'Nie' }] } as Task;
  assert(needs(clips, 'mixed', 'listen'));
  assert(needs(say('1'), 'mixed', 'speak'));
  const typed = { ...say('1'), kind: 'type' } as Task;
  assert(!needs(typed, 'mixed', 'speak'), 'typing is enough');
});

test('one tap puts off every such exercise for fifteen minutes and costs nothing', () => {
  const session = { ...start(mixed, initial('ru')), queue: ['2', '3', '4', '5', '2'] };
  const out = pause(initial('ru'), session, 'listen', now, course);
  assert.deepEqual(out.session.queue, ['3', '5']);
  assert.deepEqual(out.profile.paused, { listen: now + PAUSE });
  assert.equal(PAUSE, 15 * 60 * 1000);
  assert.deepEqual(out.profile.mistakes, []);
  assert.equal(out.leave, false);
  const both = pause(out.profile, out.session, 'speak', now + 5, course);
  assert.deepEqual(both.session.queue, ['5']);
  assert.deepEqual(both.profile.paused, { listen: now + PAUSE, speak: now + 5 + PAUSE });
});

test('the next exercise starts empty', () => {
  const session = start(mixed, initial('ru'));
  const used = { ...session, queue: ['2', '5'], input: { picks: [1], text: 'a', helped: true } };
  const { session: next } = pause(initial('ru'), used, 'listen', now, course);
  assert.equal(currentTask(next).id, '5');
  assert.deepEqual(next.input, { picks: [], text: '', helped: false });
});

test('a lesson whose last exercise is put off is finished', () => {
  const session = { ...start(mixed, initial('ru')), queue: ['4'], log: [answered] };
  const out = pause(initial('ru'), session, 'listen', now, course);
  assert.deepEqual(out.session.queue, []);
  assert.deepEqual(out.profile.completed, ['x1']);
});

test('a lesson of nothing else is left for later, exactly where it was', () => {
  const session = { ...start(radio, initial('ru')), queue: ['2'], log: [answered] };
  const out = pause(initial('ru'), session, 'listen', now, [radio]);
  assert.equal(out.leave, true);
  assert.equal(out.session, session);
  assert.deepEqual(out.profile.completed, []);
  assert.deepEqual(out.profile.paused, { listen: now + PAUSE });
});

test('new and paused lessons come without the exercises that were put off', () => {
  const p = quiet({ listen: now + 1000 });
  const fresh = enter(p, start(mixed, p), now);
  assert.deepEqual(fresh.session.queue, ['1', '3', '5']);
  assert.deepEqual(fresh.profile.paused, p.paused);
  const kept = {
    ...start(mixed, p),
    queue: ['5', '4'],
    input: { picks: [1], text: '', helped: false },
  };
  const again = enter(p, kept, now).session;
  assert.deepEqual(again.queue, ['5']);
  assert.deepEqual(again.input.picks, [1], 'an answer in progress stays');
});

test('choosing a lesson of nothing else ends that pause, and only that one', () => {
  const p = quiet({ listen: now + 1000, speak: now + 2000 });
  const out = enter(p, start(radio, p), now);
  assert.deepEqual(out.session.queue, ['1', '2']);
  assert.deepEqual(out.profile.paused, { speak: now + 2000 });
  const call = make([say('1')]);
  assert.deepEqual(enter(p, start(call, p), now).profile.paused, { listen: now + 1000 });
});

test('the words before a broadcast wait together with it', () => {
  const words: Task = { ...help, id: '0', kind: 'pairs', pairs: [['środa', 'среда']] };
  assert(needs(words, 'radio', 'listen'));
  assert(!needs(words, 'mixed', 'listen'), 'elsewhere pairs are only read');
  const show = make([words, hear('1'), hear('2')], { kind: 'radio' });
  assert(waits(show, { listen: 1 }), 'the path goes on without it');
  const met: Answer = { ...answered, id: '0' };
  const session = { ...start(show, initial('ru')), queue: ['1', '2'], log: [met] };
  const out = pause(initial('ru'), session, 'listen', now, [show]);
  assert.equal(out.leave, true, 'nobody has heard it yet, so it is not done');
  assert.deepEqual(out.profile.completed, []);
  const p = quiet({ listen: now + 1000 });
  assert.deepEqual(enter(p, start(show, p), now).session.queue, ['0', '1', '2']);
});

test('after fifteen minutes everything is back', () => {
  assert.deepEqual(still({ listen: now, speak: now + 1 }, now), { speak: now + 1 });
  assert.deepEqual(still(undefined, now), {});
  const p = quiet({ listen: now });
  const out = enter(p, start(mixed, p), now);
  assert.equal(out.session.queue.length, 5);
  assert.deepEqual(out.profile.paused, {});
});

test('a clock that was moved back cannot stretch the pause', () => {
  assert.deepEqual(still({ listen: now + PAUSE + 1 }, now), {});
});

test('a test and a timed game stay the same for everyone', () => {
  const p = quiet({ listen: now + 1000, speak: now + 1000 });
  const jump = start(placement, p);
  assert.equal(enter(p, jump, now).session, jump);
  const timed = { ...start(mixed, p), deadline: now + 60_000 };
  assert.equal(enter(p, timed, now).session, timed);
});

test('radio waits for the pause to end, other lessons do not', () => {
  const [unit] = topic01.units;
  const waiting = (paused: Profile['paused']) =>
    unit.lessons.filter((l) => waits(l, paused)).map((l) => l.kind);
  assert.deepEqual(waiting({ listen: 1 }), ['radio']);
  assert.deepEqual(waiting({}), []);
  assert.deepEqual(waiting(undefined), []);
  assert(!waits(make([]), { listen: 1 }), 'a review is still empty');
  assert(lessons.some((l) => waits(l, { speak: 1 })));
});
