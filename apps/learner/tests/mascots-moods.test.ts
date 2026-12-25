import test from 'node:test';
import assert from 'node:assert/strict';
import { castMembers, pose } from '../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { moods } from '../../../assets/mascots/pocket-pals/studio/vector/presence.mjs';
import { endsAt, isDoing, moodMs, onEnd, onNews, opening, stays } from '../src/mascots/show.ts';

const names = Object.keys(moods);
const gaze = { x: 0.3, y: -0.2 };
const numbers = (art: string) => (art.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);

test('after the reaction the mood lasts until the learner goes on', () => {
  assert.deepEqual(moodMs, moods);
  const cue = { act: 'try_again', id: 'answer' } as const;
  let show = onNews(opening(0, 'read'), { talking: false, busy: 'sorry', cue });
  assert.equal(show.act, 'try_again', 'first the start');
  show = onEnd(show, { doing: 'read' });
  assert.equal(show.act, 'sorry');
  assert(isDoing('sorry') && stays(show, 40));
  assert.equal(onEnd(show, { doing: 'read' }).act, 'sorry');
  const next = onNews(show, { talking: true, busy: 'sorry', cue });
  assert.equal(next.act, 'talk', 'a voice comes before the mood');
  assert.equal(onEnd(onNews(next, { talking: false, busy: 'sorry', cue })).act, 'sorry');
});

test('the mood does not go along to the next exercise', () => {
  const cue = { act: 'try_again', id: 'answer' } as const;
  for (const mood of ['glad', 'sorry'] as const) {
    let show = onEnd(onNews(opening(0, 'read'), { talking: false, busy: mood, cue }));
    show = onNews(show, { talking: false });
    assert.equal(stays(show, 0), false, mood + ' has to end at once');
    assert.equal(onEnd(show, { doing: 'read' }).act === mood, false);
  }
});

test('a sorry character does not smile between the start and the mood', () => {
  const wrong = { act: 'try_again', id: 'answer' } as const;
  const start = onNews(opening(0, 'read'), { talking: false, busy: 'sorry', cue: wrong });
  assert(endsAt(start) < 1, 'the scene has to stop before the smile at its end');
  const mood = onEnd(start);
  assert.equal(mood.act, 'sorry');
  assert.equal(mood.deep, true, 'the mood goes on from a sad pose');
  assert.equal(endsAt(mood), 1);
  assert(!onNews(mood, { talking: true, busy: 'sorry', cue: wrong }).deep);
  assert(!onEnd(mood).deep || onEnd(mood).act === 'sorry');
  // Without the mood, and after a right answer, the scene is played to its end.
  assert.equal(endsAt(onNews(opening(), { talking: false, cue: wrong })), 1);
  const right = { act: 'correct', id: 'answer' } as const;
  const joy = onNews(opening(), { talking: false, busy: 'glad', cue: right });
  assert.equal(endsAt(joy), 1);
  assert(!onEnd(joy).deep);
});

for (const member of castMembers) {
  test(member.id + ' can stay glad and sorry', () => {
    const middle = names.map((mood) => pose(member, mood, 0.4, { gaze }));
    assert.equal(new Set([...middle, pose(member, 'rest', 0.4, { gaze })]).size, 3);
    for (const mood of names) {
      const name = member.id + ' ' + mood;
      for (const t of [0, 0.31, 0.77]) {
        const off = pose(member, mood, t, { gaze, on: 0 });
        assert.equal(off, pose(member, 'rest', t, { gaze }), name + ' has to begin at rest');
      }
      assert.equal(pose(member, mood, 0, { gaze }), pose(member, mood, 1, { gaze }), name);
      const looks = [-1, 1].map((x) => pose(member, mood, 0.5, { gaze: { x, y: 0 } }));
      assert.notEqual(looks[0], looks[1], name + ' does not see the learner');
      let last: number[] | undefined;
      let jumps = 0;
      for (let i = 0; i <= 120; i++) {
        const art = pose(member, mood, i / 120, { gaze });
        assert(!/NaN|undefined|Infinity/.test(art) && art.length < 60_000, name);
        const now = numbers(art);
        // The number of shapes may change when something is hidden. That is not a jump.
        if (last && last.length === now.length && now.some((n, k) => Math.abs(n - last![k]) > 40))
          jumps++;
        last = now;
      }
      assert(jumps <= 2, name + ' jumps ' + jumps + ' times');
    }
  });
}
