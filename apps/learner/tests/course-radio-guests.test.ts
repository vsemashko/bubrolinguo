import assert from 'node:assert/strict';
import test from 'node:test';
import { currentTask, initial, pause, progress, resume, start } from '../src/concert/engine.ts';
import { hostOf, castOf, minutesOf } from '../src/concert/finish/opening-facts.ts';
import { isHeard, needs } from '../src/concert/pause.ts';
import { tracks } from '../src/concert/radio-tracks.ts';
import { guestNames, isGuest, type Guest, type Task } from '../src/concert/schema.ts';
import { isActor, onAir } from '../src/concert/tale.ts';
import { followTrack } from '../src/concert/voice-track.ts';
import { path } from '../src/course/course.ts';
import { radioProblems } from '../src/course/radio-check.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const lessons = path([topic01, topic02]);
const shows = lessons.filter((l) => l.kind === 'radio');
const call = (t: Task) => t.lines?.some(([who]) => isGuest(who));
const p = initial('ru');

test('ten different callers give the listener one new question inside each broadcast', () => {
  const met = new Set<Guest>();
  assert.equal(shows.length, 10);
  for (const l of shows) {
    const calls = l.tasks.filter(call);
    assert.equal(calls.length, 1, l.id);
    const [guest] = calls;
    assert.equal(guest.id, l.id + '.08');
    assert(guest.byEar && isHeard(guest, 'review') && needs(guest, l.kind, 'listen'));
    assert.equal(l.tasks[0].kind, 'pairs');
    assert(l.tasks.indexOf(guest) > 1 && l.tasks.indexOf(guest) < l.tasks.length - 1);
    const lines = guest.lines!;
    const people = lines.map(([who]) => who);
    const visitor = people.find(isGuest)!;
    assert(isGuest(visitor) && !isActor(visitor));
    assert(!met.has(visitor), l.id);
    met.add(visitor);
    assert(
      lines.some(([, text]) => text.includes(guestNames[visitor])),
      l.id
    );
    assert(people.filter((who) => who === visitor).length >= 2);
    assert(people.every((who, i) => i === 0 || who !== people[i - 1]));
    const host = people.find(isActor)!;
    assert.deepEqual(onAir(lines, hostOf(l))?.on, [host]);
    assert(castOf(l).every(isActor));
    assert.equal(hostOf(l), 'karolina');
    assert(guest.kind === 'choice' && guest.options.length === 3 && guest.correct.length === 1);
    assert.equal(guest.context, undefined);
    assert.equal(guest.fill, undefined);
  }
  assert.deepEqual([...met].sort(), Object.keys(guestNames).sort());
});

test('each radio piece has a real duration and a full set of ordered speaker cues', () => {
  for (const l of shows) {
    const scenes = l.tasks.filter((t) => t.lines);
    assert.equal(scenes.length, 7);
    let elapsed = 0;
    for (const t of scenes) {
      const recorded = tracks[t.id];
      assert(recorded, t.id);
      const lines = t.lines!;
      const visited = [lines[0]];
      const timeline = followTrack(lines, false, recorded, (line) => visited.push(line))!;
      assert(timeline, t.id);
      for (const at of recorded.starts) timeline.sync(at / 1000);
      assert.deepEqual(visited, lines);
      assert(!followTrack(lines, true, recorded, () => {}));
      elapsed += recorded.ms;
    }
    assert.equal(minutesOf(l), Math.round((elapsed / 1000 + l.tasks.length * 13) / 60));
  }
});

test('older sessions resume where they were and a listening pause preserves the radio queue', () => {
  for (const l of shows) {
    const regular = l.tasks.filter((t) => !call(t));
    assert.deepEqual(
      regular.map((t) => t.id),
      Array.from({ length: 7 }, (_, i) => l.id + '.0' + (i + 1))
    );
    const old = start({ ...l, tasks: regular }, p);
    const saved = { ...old, queue: old.queue.slice(3) };
    const again = resume(saved, l);
    assert.deepEqual(again.queue, saved.queue);
    assert.equal(currentTask(again).id, regular[3].id);
    assert.deepEqual(progress(again), progress(saved));
    const s = start(l, p);
    const caller = l.tasks.find(call)!;
    s.queue = s.queue.slice(s.queue.indexOf(caller.id));
    const out = pause(p, s, 'listen', 12345, lessons);
    assert(out.leave);
    assert.equal(currentTask(out.session).id, caller.id);
    assert.deepEqual(out.profile.completed, []);
    assert.deepEqual(out.profile.mistakes, []);
  }
});

test('a guest cannot replace the hosts or the final twist', () => {
  const l = shows[0];
  const guest = l.tasks.find(call)!;
  const expressions = topic01.units[0].expressions;
  const others = l.tasks.filter((t) => t !== guest);
  assert(
    radioProblems({ ...l, tasks: [...others, guest] }, expressions).some((e) =>
      e.includes('ending')
    )
  );
  const alone = { ...guest, lines: guest.lines!.filter(([a]) => isGuest(a)) };
  const problems = radioProblems(
    { ...l, tasks: l.tasks.map((t) => (t === guest ? alone : t)) },
    expressions
  );
  assert(problems.some((e) => e.includes('member of the cast')));
});
