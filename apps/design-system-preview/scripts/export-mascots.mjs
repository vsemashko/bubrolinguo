import { constants, copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { archive } from './archive.mjs';

const root = resolve(import.meta.dirname, '../../..');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

// Some atlases list frame rectangles, others list timestamps on a regular grid.
function framesFor(dir, clip) {
  const atlas = clip.timingUri ? readJson(join(dir, clip.timingUri)) : clip.atlas;
  const frames = clip.frames ?? atlas.frames;
  if (frames) {
    let elapsed = 0;
    return frames.map(({ x, y, width, height, timeMs, atMs, durationMs }) => {
      const start = timeMs ?? atMs ?? elapsed;
      elapsed = start + durationMs;
      return { x, y, width, height, timeMs: start };
    });
  }
  const {
    columns,
    frameWidth: width,
    frameHeight: height,
    frameTimesMs,
  } = clip.frameTimesMs ? clip : atlas;
  return frameTimesMs.map((timeMs, i) => ({
    x: (i % columns) * width,
    y: Math.floor(i / columns) * height,
    width,
    height,
    timeMs,
  }));
}

/** Export the standalone animation gallery without exposing authoring files or other app data. */
export function exportMascots(output = resolve(import.meta.dirname, '../dist/mascots')) {
  const { characters } = readJson(join(root, 'docs/design/mascots/character-briefs-v02.json'));
  const cast = characters.map(({ id, name }) => {
    if (!/^[a-z-]+$/.test(id)) throw new Error(`Invalid mascot ID: ${id}`);
    const dir = join(archive, 'assets/mascots/characters', id, id === 'szarlotka' ? 'v02' : '');
    const manifest = readJson(join(dir, 'manifest.json'));
    if (manifest.characterId !== id) throw new Error(`Unexpected mascot in ${dir}`);
    mkdirSync(join(output, 'media', id), { recursive: true });

    function copyPng(source, filename) {
      if (!/^(?:[\w-]+\/)*[\w.-]+\.png$/.test(source)) {
        throw new Error(`Invalid mascot PNG path: ${source}`);
      }
      const url = `media/${id}/${filename}.png`;
      copyFileSync(join(dir, source), join(output, url), constants.COPYFILE_FICLONE);
      return url;
    }

    const portrait =
      manifest.avatar?.uri ?? (id === 'teodor-mostowski' ? 'avatar-v03.png' : 'avatar-v02.png');
    const avatar = copyPng(portrait, 'avatar');
    const clips = (manifest.variants ?? manifest.media).map((clip) => {
      // Karolina's encouragement shares the retry event in the app, but has its own clip.
      if (!clip.id.startsWith(id + '.') || !/^[a-z-]+\.[a-z_]+\.\d+$/.test(clip.id)) {
        throw new Error(`Invalid clip ID: ${clip.id}`);
      }
      const [, event, variant] = clip.id.split('.');
      return {
        id: clip.id,
        event,
        variant: Number(variant),
        label: clip.label ?? clip.name,
        durationMs: clip.durationMs,
        atlas: copyPng(clip.atlasUri ?? clip.atlas.uri ?? clip.atlas, `${event}-${variant}`),
        still: copyPng(
          clip.staticUri ?? clip.static.uri ?? clip.static,
          `${event}-${variant}-still`
        ),
        frames: framesFor(dir, clip),
      };
    });
    return { id, name, avatar, clips };
  });
  writeFileSync(join(output, 'cast.json'), JSON.stringify(cast));
  return cast;
}

if (import.meta.main) exportMascots();
