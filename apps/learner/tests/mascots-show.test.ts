import test from 'node:test';
import assert from 'node:assert/strict';
import {
  friendsOf,
  gazeAt,
  opening,
  onEnd,
  onNews,
  stays,
  type Show,
} from '../src/mascots/show.ts';
import { doingFor } from '../src/mascots/doing.ts';
import type { Task } from '../src/concert/schema.ts';
import { doings } from '../../../assets/mascots/pocket-pals/studio/vector/presence.mjs';
import { mascotIds } from '../src/mascots/assignment.ts';
import { castMembers, pose } from '../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { loops, speech } from '../../../assets/mascots/pocket-pals/studio/vector/presence.mjs';
import { doingMs, presenceMs } from '../src/mascots/show.ts';

const play = (show: Show, times: number) => {
  const acts = [show.act];
  for (let i = 0; i < times; i++) acts.push((show = onEnd(show)).act);
  return acts;
};

test('a character left alone is never still, and its big scene is rare', () => {
  const acts = play(opening(), 11);
  assert.equal(acts[0], 'rest');
  assert(acts.includes('idle') && acts.includes('signature'));
  assert(acts.filter((a) => a === 'signature').length <= 2);
  assert(acts.every((a, i) => a === 'rest' || acts[i + 1] === undefined || acts[i + 1] === 'rest'));
});

test('it speaks for as long as the voice does, then falls silent at once', () => {
  let show = onNews(opening(), { talking: true });
  assert.equal(show.act, 'talk');
  assert.equal(onEnd(show).act, 'talk');
  show = onNews(show, { talking: false });
  assert.equal(show.act, 'rest');
});

test('an answer gets its reaction once, even in the middle of a line', () => {
  let show = onNews(opening(), { talking: true });
  show = onNews(show, { talking: true, cue: { act: 'correct', id: '3' } });
  assert.equal(show.act, 'correct');
  assert.equal(onNews(show, { talking: true, cue: { act: 'correct', id: '3' } }), show);
  assert.equal(onNews(show, { talking: false, cue: { act: 'correct', id: '3' } }).act, 'correct');
  assert.equal(onEnd(show).act, 'talk');
  assert.notEqual(onNews(show, { talking: true, cue: { act: 'try_again', id: '4' } }).n, show.n);
});

test('a tap is answered at once and does not bring an old answer back', () => {
  const cue = { act: 'correct', id: '3' } as const;
  let show = onNews(opening(), { talking: false, cue });
  assert.equal(show.act, 'correct');
  show = onNews(show, { talking: false, cue, pokes: 1 });
  assert.equal(show.act, 'welcome');
  assert.equal(onNews(show, { talking: false, cue, pokes: 1 }), show);
  assert.equal(onNews(show, { talking: false, cue, pokes: 2 }).act, 'signature');
  assert.equal(onEnd(show).act === 'correct', false);
});

test('it looks where the learner is pointing, and wanders when nothing happens', () => {
  const box = { x: 100, y: 100, width: 100, height: 100 };
  const at = (x: number, y: number, ago = 0) => gazeAt(0, 9000, { x, y, at: 9000 - ago }, box);
  assert(at(900, 150).x > 0.8 && Math.abs(at(900, 150).y) < 0.01);
  assert(at(150, 800).y > 0.8 && at(-500, 150).x < -0.7);
  for (const v of [at(5000, 5000), at(-5000, -5000)])
    assert(Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1);
  assert.deepEqual(at(150, 150), { x: 0, y: 0 });
  assert.deepEqual(at(900, 150, 5000), gazeAt(0, 9000));
  const places = new Set(Array.from({ length: 8 }, (_, n) => JSON.stringify(gazeAt(n, 9000))));
  assert(places.size >= 4);
});

test('beside an exercise a character does what the exercise is about', () => {
  assert.deepEqual(doingMs, doings);
  for (const start of [0, 1, 2, 5]) assert.equal(opening(start, 'write').act, 'write');
  let show = opening(0, 'write');
  const acts = [show.act];
  for (let i = 0; i < 8; i++) acts.push((show = onEnd(show, { doing: 'write' })).act);
  assert(acts.filter((a) => a === 'write').length >= 4);
  assert(acts.includes('rest') && acts.includes('idle') && acts.includes('signature'));
});

test('it listens for as long as the learner speaks, and thinks while the answer is checked', () => {
  const doing = 'mic';
  let show = onNews(opening(0, doing), { talking: false, busy: 'hear' });
  assert.equal(show.act, 'hear');
  assert(stays(show, 9), 'however long it takes');
  assert.equal(onNews(show, { talking: false, busy: 'hear' }), show);
  const over = onNews(show, { talking: false });
  assert.equal(over.act, 'hear', 'it leaves the pose by itself');
  assert.equal(over.n, show.n);
  assert(!stays(over, 0));
  assert.equal(onEnd(over, { doing }).act, 'mic');
  show = onNews(over, { talking: false, busy: 'think' });
  assert.equal(show.act, 'think');
  show = onNews(show, { talking: false, cue: { act: 'correct', id: '1' } });
  assert.equal(show.act, 'correct', 'the result comes first');
});

test('an exercise act runs two rounds, and a nap until somebody moves', () => {
  const show = opening(0, 'build');
  assert(stays(show, 0.5) && stays(show, 1.9) && !stays(show, 2));
  const nap = onEnd(show, { doing: 'build', asleep: true });
  assert.equal(nap.act, 'doze');
  assert(stays(nap, 50) && !stays(nap, 0.1, true));
  assert.equal(onEnd(nap, { doing: 'build' }).act, 'build');
  assert.equal(onNews(nap, { talking: true }).act, 'talk', 'a voice wakes it too');
});

test('every kind of exercise has its act', () => {
  const task = (kind: string, more = {}) => ({ kind, ...more }) as unknown as Task;
  const act = (t: Task, kind = 'mixed') => doingFor(t, kind as 'mixed');
  assert.equal(act(task('choice')), 'read');
  assert.equal(act(task('choice', { listen: 'Cześć!' })), 'listen');
  assert.equal(act(task('order', { listen: 'Cześć!' })), 'listen');
  assert.equal(act(task('choice', { lines: [] }), 'radio'), 'listen');
  assert.equal(act(task('order')), 'build');
  assert.equal(act(task('pairs')), 'match');
  assert.equal(act(task('type')), 'write');
  assert.equal(act(task('write')), 'write');
  assert.equal(act(task('speak')), 'mic');
  assert.equal(act(task('flash')), 'card');
  assert.equal(act(task('talk')), 'chat');
});

test('two different friends join the one who finished the lesson', () => {
  for (const id of mascotIds) {
    const friends = friendsOf(id);
    assert.equal(new Set([id, ...friends]).size, 3);
  }
});

test('every character can rest and speak, starting and ending in the same pose', () => {
  assert.deepEqual(presenceMs, loops);
  assert.equal(speech(0), 0);
  assert(speech(0.25) > 0.5);
  assert(speech(1) < 0.01);
  for (const member of castMembers) {
    const still = pose(member, 'rest', 0);
    for (const act of ['rest', 'talk']) {
      assert.equal(pose(member, act, 0), still, member.id + ' ' + act);
      assert.notEqual(pose(member, act, 0.25), still, member.id + ' ' + act);
      assert(!pose(member, act, 0.5).includes('NaN'), member.id + ' ' + act);
      const sides = [-1, 0, 1].map((x) => pose(member, act, 0.5, { gaze: { x, y: x } }));
      assert.equal(new Set(sides).size, 3, member.id + ' ' + act);
    }
  }
});

test('who is glad and reads the sentence aloud is glad again right after the last word', () => {
  const news = { talking: false, busy: 'glad', cue: { act: 'correct', id: 'answer' } } as const;
  const jumps = onNews(opening(0, 'read'), news);
  assert.equal(jumps.act, 'correct');
  const speaks = onEnd(onNews(jumps, { ...news, talking: true }), { doing: 'read' });
  assert.equal(speaks.act, 'talk');
  assert.equal(onNews(speaks, news).act, 'glad');
});
