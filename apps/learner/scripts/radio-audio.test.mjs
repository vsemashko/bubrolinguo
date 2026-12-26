import test from 'node:test';
import assert from 'node:assert/strict';
import { score, validateRadio } from './radio-audio.mjs';
import { tracks } from '../src/concert/radio-tracks.ts';

test('the published radio performances match the script, speaker order and files', () => {
  const { scenes, turns } = validateRadio();
  const all = Object.entries(score());
  assert.equal(all.filter(([id]) => id.includes('l4.')).length, 70);
  assert.equal(scenes, all.length);
  assert.equal(
    turns,
    all.filter(([id]) => id.endsWith('l4.08')).flatMap(([, s]) => s.lines).length
  );
  for (const [id, scene] of all) {
    assert.equal(
      tracks[id].effects,
      Object.keys(scene.mix).some((k) => k !== 'cutIn'),
      id
    );
  }
  for (const channel of ['cafe', 'platform', 'street', 'hall', 'phone', 'pa', 'cutIn'])
    assert(
      all.some(([id, s]) => !id.includes('l4.') && s.mix[channel]?.length),
      channel
    );
});
