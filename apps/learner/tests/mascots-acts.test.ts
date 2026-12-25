import test from 'node:test';
import assert from 'node:assert/strict';
import { castMembers, pose } from '../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { doings } from '../../../assets/mascots/pocket-pals/studio/vector/presence.mjs';

const acts = Object.keys(doings);
const gaze = { x: 0.3, y: -0.2 };
const numbers = (art: string) => (art.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);

for (const member of castMembers) {
  test(member.id + ' has a prop or a posture of its own for every kind of exercise', () => {
    const seen = new Set<string>();
    for (const act of acts) {
      const name = member.id + ' ' + act;
      const middle = pose(member, act, 0.4, { gaze });
      assert.notEqual(middle, pose(member, 'rest', 0.4, { gaze }), name + ' only rests');
      assert(!/NaN|undefined|Infinity/.test(middle), name + ' is broken');
      assert(middle.length < 60_000, name + ' is too heavy to draw thirty times a second');
      seen.add(middle);
    }
    assert.equal(seen.size, acts.length, member.id + ' repeats itself');
  });

  test(member.id + ' slips into an act and out of it at any moment', () => {
    for (const act of acts)
      for (const t of [0, 0.31, 0.77])
        assert.equal(
          pose(member, act, t, { gaze, on: 0 }),
          pose(member, 'rest', t, { gaze }),
          member.id + ' ' + act + ' at ' + t + ': on = 0 has to be the resting pose'
        );
  });

  test(member.id + ' goes round without a seam or a jump', () => {
    for (const act of acts) {
      const name = member.id + ' ' + act;
      assert.equal(pose(member, act, 0, { gaze }), pose(member, act, 1, { gaze }), name);
      let last: number[] | undefined;
      let jumps = 0;
      for (let i = 0; i <= 120; i++) {
        const now = numbers(pose(member, act, i / 120, { gaze }));
        // The number of shapes may change when something is hidden. That is not a jump.
        if (last && last.length === now.length && now.some((n, k) => Math.abs(n - last![k]) > 40))
          jumps++;
        last = now;
      }
      assert(jumps <= 2, name + ' jumps ' + jumps + ' times');
    }
  });

  test(member.id + ' keeps looking at the learner while it is busy', () => {
    for (const act of acts.filter((a) => a !== 'doze')) {
      const looks = [-1, 1].map((x) => pose(member, act, 0.5, { gaze: { x, y: 0 } }));
      assert.notEqual(looks[0], looks[1], member.id + ' ' + act);
    }
  });
}
