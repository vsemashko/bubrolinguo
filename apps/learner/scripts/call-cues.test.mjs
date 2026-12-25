import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cues } from './call-cues.mjs';

const published = (name) =>
  readFileSync(new URL('../public/concert-cues/' + name + '.wav', import.meta.url));
const samples = (wav) => new Int16Array(wav.buffer, wav.byteOffset + 44, (wav.length - 44) / 2);

test('the published sounds of a call are the ones this script makes', () => {
  assert.deepEqual(Object.keys(cues), ['ring', 'pickup', 'hangup']);
  for (const [name, made] of Object.entries(cues)) {
    const [old, now] = [published(name), made()];
    assert.equal(old.length, now.length, name);
    // The last bit of a sine may differ from one machine to another.
    assert(
      samples(old).every((v, i) => Math.abs(v - samples(now)[i]) <= 1),
      name
    );
  }
});

test('they are small mono files that start and end in silence and never clip', () => {
  for (const name of Object.keys(cues)) {
    const wav = published(name);
    assert(wav.length < 60_000, name + ' has ' + wav.length + ' bytes');
    assert.equal(wav.toString('latin1', 0, 4) + wav.toString('latin1', 8, 12), 'RIFFWAVE');
    assert.equal(wav.readUInt32LE(4), wav.length - 8);
    assert.equal(wav.readUInt16LE(20), 1, 'PCM');
    assert.equal(wav.readUInt16LE(22), 1, 'mono');
    assert.equal(wav.readUInt16LE(34), 16, 'bits');
    assert.equal(wav.readUInt32LE(40), wav.length - 44);
    const wave = samples(wav);
    const peak = Math.max(...wave.map(Math.abs)) / 32768;
    assert(peak > 0.15 && peak < 0.4, name + ' peaks at ' + peak);
    assert(Math.abs(wave[0]) < 200 && Math.abs(wave.at(-1)) < 200, name + ' clicks');
  }
});
