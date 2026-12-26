import test from 'node:test';
import assert from 'node:assert/strict';
import { everyReply, replyTo } from '../src/concert/call/call-replies.ts';
import { advance, enter, initial, start } from '../src/concert/engine.ts';
import { bi, type Lesson, type Task } from '../src/concert/schema.ts';
import { callState, isWhole, opensAt, path, unitOf, type Unit } from '../src/course/course.ts';
import { problems, wordProblems } from '../src/course/check.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const lines = [
  'No nareszcie! Kiedy masz czas w tym tygodniu?',
  'A o której?',
  'Szósta to dla mnie środek nocy.',
  'To gdzie się spotkamy?',
  'A kto przyniesie ciasto?',
];
const sample = (): Lesson => ({
  id: 't01u1v',
  kind: 'call',
  actor: 'karolina',
  title: bi('Каролина звонит', 'Karolina is calling'),
  goal: bi('Договорись о встрече.', 'Agree on a time.'),
  tasks: lines.map(
    (line, i): Task => ({
      id: 't01u1v.0' + (i + 1),
      kind: 'talk',
      prompt: bi('Ответь Каролине.', 'Answer Karolina.'),
      lines: [['karolina', line]],
      sample: 'Pasuje mi czwartek.',
      goal: 'Any answer.',
      hint: bi('Pasuje mi…', 'Pasuje mi…'),
      why: bi('Pasuje mi и день.', 'Pasuje mi and a day.'),
    })
  ),
  bye: 'No to do zobaczenia!',
});
const [first, ...rest] = topic01.units;
const plain: Unit = { ...first, call: undefined };

/** The first unit with the sample call after one thing in it has been spoiled. */
function spoil(change: (l: Lesson) => void) {
  const call = sample();
  change(call);
  return problems({ ...plain, call });
}
function one(change: (l: Lesson) => void, id: string, about: RegExp) {
  const found = spoil(change);
  assert.equal(found.length, 1, JSON.stringify(found));
  assert(found[0].startsWith(id + ':'), found[0]);
  assert.match(found[0], about);
}

test('a call is checked like the optional lesson, and the caller has the last word', () => {
  assert.deepEqual(problems(plain), []);
  assert.deepEqual(problems({ ...plain, call: sample() }), []);
  one((l) => (l.tasks[1].why = 'Pasuje mi'), 't01u1v.02', /both languages/);
  one((l) => (l.tasks[1].hint = bi('Ты сказал где?', 'Where?')), 't01u1v.02', /gender/);
  one((l) => (l.tasks[1].id = 't01u1x.02'), 't01u1x.02', /id/);
  one((l) => (l.kind = 'roleplay'), 't01u1v', /kind/);
  one((l) => (l.title = 'Karolina dzwoni'), 't01u1v', /both languages/);
  one((l) => (l.bye = undefined), 't01u1v', /last words/);
  one((l) => l.tasks.pop(), 't01u1v', /4 turns/);
  one((l) => (l.tasks[2].lines = undefined), 't01u1v.03', /caller/);
  one((l) => (l.tasks[2].lines = [['rudek', 'Hm.']]), 't01u1v.03', /caller/);
});

test('the lines of a call and its last words have a translation on tap', () => {
  const words = Object.fromEntries(
    Object.entries(topic01.words).filter(([key]) => !['ciasto', 'zobaczenia'].includes(key))
  );
  const call = sample();
  call.tasks[4].lines = [['karolina', 'Hipopotam?']];
  call.bye = 'No to pa, krokodylu!';
  const topic = (unit: Unit) => ({ ...topic01, words, units: [unit, ...rest] });
  const missing = (unit: Unit) =>
    wordProblems(topic(unit)).find((p) => p.includes('no translation')) ?? '';
  assert.match(missing({ ...plain, call }), /"hipopotam".*"krokodylu"/);
  assert.doesNotMatch(missing(plain), /"hipopotam"|"krokodylu"/);
});

test('a call stands beside the path and never on it', () => {
  const topic = { ...topic01, units: [{ ...plain, call: sample() }, ...rest] };
  assert(!path([topic]).some((l) => l.id === 't01u1v'));
  const p = { ...initial('ru'), completed: plain.lessons.map((l) => l.id) };
  assert(isWhole(topic.units[0], p));
  assert.equal(unitOf([topic], 't01u1v')?.id, 't01u1', 'the next lesson can follow it');
});

test('a call rings after the unit, waits when it was left, and can be repeated', () => {
  const call = sample();
  const unit = { ...plain, call };
  const p = initial('ru');
  assert.equal(callState(unit, p), 'later');
  const done = { ...p, completed: unit.lessons.map((l) => l.id) };
  assert.equal(callState(unit, done), 'rings');
  const declined = { ...done, sessions: { [call.id]: start(call, done) } };
  assert.equal(callState(unit, declined), 'rings', 'declining is not a beginning');
  const begun = { ...done, sessions: { [call.id]: talk(call, 1) } };
  assert.equal(callState(unit, begun), 'begun');
  const stats = { [call.id]: { at: 1, ms: 1, wrong: [] } };
  assert.equal(callState(unit, { ...p, stats }), 'done');
  assert.equal(callState(unit, { ...begun, stats }), 'begun', 'the second time');
  assert.equal(callState(unit, { ...p, sessions: { [call.id]: talk(call, 2) } }), 'begun');
});

test('the path opens at a call that has just begun to ring or waits on the line', () => {
  const topic = { ...topic01, units: [{ ...plain, call: sample() }, ...rest] };
  const lessons = path([topic]);
  const last = topic.units.at(-1)!;
  const at = (n: number, over: string[] = []) => {
    const stats = Object.fromEntries(over.map((id) => [id, { at: 1, ms: 1, wrong: [] }]));
    const p = { ...initial('ru'), stats, completed: lessons.slice(0, n).map((l) => l.id) };
    const place = opensAt([topic], p, lessons[n]);
    return place && [place.unit.id, place.call];
  };
  assert.equal(at(0), undefined, 'the first unit is at the top anyway');
  assert.equal(at(3), undefined);
  assert.deepEqual(at(6), ['t01u1', true]);
  assert.deepEqual(at(6, ['t01u1v']), ['t01u2', false], 'the call is over');
  assert.deepEqual(at(7), ['t01u2', false], 'the learner has gone on without it');
  const waits = { ...initial('ru'), completed: lessons.slice(0, 6).map((l) => l.id) };
  waits.sessions = { t01u1v: talk(sample(), 1) };
  assert(opensAt([topic], waits, lessons[6])?.call, 'it was left in the middle');
  assert.deepEqual(at(lessons.length), [last.id, true], 'nothing follows the last one');
  assert.equal(at(lessons.length, [last.call!.id]), undefined);
});

test('a topic switch keeps the call from the unit just finished on the road', () => {
  const topics = [topic01, topic02];
  const [a1, a2, a3] = topic01.units;
  const [b1, b2, b3] = topic02.units;
  const after = (units: Unit[]) => ({
    ...initial('ru'),
    completed: units.flatMap((u) => u.lessons.map((l) => l.id)).reverse(),
  });
  const first = opensAt(topics, after([a1, a2]), b1.lessons[0]);
  assert(first?.call && first.unit === a2);
  const second = opensAt(topics, after([a1, a2, b1, b2]), a3.lessons[0]);
  assert(second?.call && second.unit === b2);
  // An older path has already credited all of Meetings, including the intervening unit.
  const legacy = after([...topic01.units, b1, b2]);
  const skipped = opensAt(topics, legacy, b3.lessons[0]);
  assert(skipped?.call && skipped.unit === b2);
  const answered = { ...legacy, stats: { [b2.call!.id]: { at: 1, ms: 1, wrong: [] } } };
  assert.equal(opensAt(topics, answered, b3.lessons[0])?.call, false);
  const replay = {
    ...legacy,
    completed: ['t01u1l6', ...legacy.completed.filter((id) => id !== 't01u1l6')],
    stats: { t01u1l6: { at: 1, ms: 1, wrong: [] }, t02u2l6: { at: 2, ms: 1, wrong: [] } },
  };
  assert.equal(
    opensAt(topics, replay, b3.lessons[0])?.unit.id,
    b2.id,
    'replaying an old unit does not move its call'
  );
});

test('moving an unfinished topic ahead of old progress does not ring an old call', () => {
  const topics = [topic01, topic02];
  const meetings = path([topic01]);
  const firstAtHome = topic02.units[0].lessons[0];
  for (let count = 13; count <= meetings.length; count++) {
    const completed = meetings
      .slice(0, count)
      .map((l) => l.id)
      .reverse();
    const p = { ...initial('ru'), completed };
    const at = opensAt(topics, p, firstAtHome);
    assert.equal(at?.unit.id, 't02u1', 'completed ' + count);
    assert.equal(at?.call, false);
  }
});

test('without the tutor a caller still hears what was said', () => {
  const calls = topic01.units.map((unit) => unit.call!);
  const own = [];
  for (const { id, tasks } of calls) {
    const all = tasks.flatMap(everyReply);
    assert.equal(new Set(all).size, all.length, id + ' says something twice');
    for (const reply of all) {
      // The next line follows at once. Nobody could answer a question or wants to wait long.
      assert.doesNotMatch(reply, /\?$/, id);
      assert(reply.length <= 52, reply);
    }
    for (const t of tasks) {
      const [heard, anything] = t.replies!.at(-1)!;
      assert.equal(heard, '', t.id + ' has nothing for a surprising answer');
      if (replyTo(t, 'sample' in t ? t.sample : '') !== anything) own.push(t.id);
    }
  }
  assert(own.length >= 20, 'most samples get a reply of their own: ' + own.length);
});

/** The call after some answers. */
function talk(call: Lesson, answers: number) {
  let session = start(call, initial('ru'));
  for (let i = 0; i < answers; i++)
    session = advance(initial('ru'), session, { verdict: 'correct' }, []).session;
  return session;
}

test('answering a call ends the pause for speaking', () => {
  const now = 1_000_000;
  const p = { ...initial('ru'), paused: { speak: now + 1000 } };
  const out = enter(p, start(sample(), p), now);
  assert.equal(out.session.queue.length, 5);
  assert.deepEqual(out.profile.paused, {});
});
