import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { hasArchive } from './archive.mjs';
import { exportMascots } from './export-mascots.mjs';

const counts = { welcome: 1, correct: 3, try_again: 3, lesson_complete: 3, idle: 3, encourage: 1 };

const options = { skip: !hasArchive && 'the original cast is archived outside git' };
test('all seven characters export their 14 original clips and only the referenced PNGs', options, (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'bubrolinguo-mascots-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  exportMascots(dir);
  const cast = JSON.parse(readFileSync(join(dir, 'cast.json'), 'utf8'));
  assert.equal(cast[0].id, 'teodor-mostowski');
  assert.equal(cast.length, 7);
  assert.equal(new Set(cast.map(({ id }) => id)).size, cast.length);

  const files = new Set(['cast.json']);
  function png(path) {
    assert.match(path, /^media\/[\w./-]+\.png$/);
    assert.ok(!files.has(path), `Duplicate PNG: ${path}`);
    files.add(path);
    const bytes = readFileSync(join(dir, path));
    assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a', path);
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  }

  for (const { id, name, avatar, clips } of cast) {
    assert.ok(name);
    const [w, h] = png(avatar);
    assert.ok(w === h && w > 0, avatar);
    assert.equal(clips.length, 14);
    for (const [event, n] of Object.entries(counts)) {
      const variants = clips.filter((clip) => clip.event === event).map((clip) => clip.variant);
      assert.deepEqual(
        variants,
        Array.from({ length: n }, (_, i) => i + 1),
        id + '.' + event
      );
    }
    for (const clip of clips) {
      assert.equal(clip.id, `${id}.${clip.event}.0${clip.variant}`);
      assert.ok(clip.label && clip.durationMs > 0 && clip.frames.length > 1, clip.id);
      const [width, height] = png(clip.atlas);
      const [stillWidth, stillHeight] = png(clip.still);
      assert.ok(stillWidth > 0 && stillHeight > 0, clip.still);
      assert.equal(clip.frames[0].timeMs, 0, clip.id);
      let previous = -1;
      for (const frame of clip.frames) {
        assert.ok(frame.timeMs > previous && frame.timeMs <= clip.durationMs, clip.id);
        previous = frame.timeMs;
        assert.ok([frame.x, frame.y, frame.width, frame.height].every(Number.isInteger), clip.id);
        assert.ok(frame.width > 0 && frame.height > 0, clip.id);
        assert.ok(frame.x >= 0 && frame.x + frame.width <= width, clip.id);
        assert.ok(frame.y >= 0 && frame.y + frame.height <= height, clip.id);
        assert.equal(frame.width * stillHeight, frame.height * stillWidth, clip.id);
      }
      // Some artists sampled the endpoint. Others hold their final frame until the end.
      const lastInterval = previous - clip.frames.at(-2).timeMs;
      assert.ok(clip.durationMs - previous <= lastInterval + 0.001, clip.id);
    }
  }
  const exported = readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(dir.length + 1));
  assert.deepEqual(new Set(exported), files);
});
