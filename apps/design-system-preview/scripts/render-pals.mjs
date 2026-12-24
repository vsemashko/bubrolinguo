// Offline art tooling. Run after the gallery export, with a scratch output directory.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import sharp from 'sharp';
import { sampleMotion } from '../mascots/motion.mjs';

export { sampleMotion };
const gallery = resolve(import.meta.dirname, '../dist/mascots');
const sceneFile = resolve(import.meta.dirname, '../../../assets/mascots/pocket-pals/scene.json');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const cell = 320;
const stride = (cell + 2) * 4;
const width = 1536;
const height = 1024;
const fps = 60;

/** Isolate each tile with a transparent border and premultiply before filtering. */
async function loadTiles(file, columns) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.width !== columns * cell || info.height !== columns * cell || info.channels !== 4) {
    throw Error('Unexpected atlas dimensions: ' + file);
  }
  return Array.from({ length: columns ** 2 }, (_, index) => {
    const sourceX = (index % columns) * cell;
    const sourceY = Math.floor(index / columns) * cell;
    const pixels = Buffer.alloc(stride * (cell + 2));
    let left = cell,
      top = cell,
      right = 0,
      bottom = 0;
    for (let y = 0; y < cell; y++) {
      for (let x = 0; x < cell; x++) {
        const i = ((y + sourceY) * info.width + sourceX + x) * 4;
        const alpha = data[i + 3];
        if (!alpha) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x + 1);
        bottom = Math.max(bottom, y + 1);
        const j = (y + 1) * stride + (x + 1) * 4;
        for (let k = 0; k < 3; k++) pixels[j + k] = Math.round((data[i + k] * alpha) / 255);
        pixels[j + 3] = alpha;
      }
    }
    return { pixels, left, top, right, bottom };
  });
}

/** Read the gallery's exact clip timings and share a single prop sheet across the cast. */
export async function loadCast(dir = gallery) {
  const cast = readJson(join(dir, 'pocket-pals.json'));
  const props = join(dir, 'pals/props.png');
  const objects = existsSync(props) ? await loadTiles(props, 4) : [];
  for (const actor of cast) {
    const parts = await loadTiles(join(dir, actor.clips[0].atlas), 3);
    actor.tiles = parts.concat(objects);
  }
  return cast;
}

function paintLayer(dst, w, h, tile, transform, scale, ox, oy) {
  const { a, b, c, d, x, y, opacity = 1 } = transform;
  const determinant = a * d - b * c;
  if (opacity <= 0 || Math.abs(determinant) < 1e-10) return;
  if (!tile) throw Error('Missing layer ' + transform.layer);
  const { pixels, left, top, right, bottom } = tile;
  if (right <= left) return;
  const tx = ox + scale * x,
    ty = oy + scale * y;
  // Restrict work to the projected nontransparent area, including its antialiased edge.
  const corners = [
    [left - 1, top - 1],
    [right + 1, top - 1],
    [left - 1, bottom + 1],
    [right + 1, bottom + 1],
  ];
  const xs = corners.map(([u, v]) => tx + scale * (a * u + c * v));
  const ys = corners.map(([u, v]) => ty + scale * (b * u + d * v));
  const x0 = Math.max(0, Math.floor(Math.min(...xs))),
    x1 = Math.min(w, Math.ceil(Math.max(...xs)));
  const y0 = Math.max(0, Math.floor(Math.min(...ys))),
    y1 = Math.min(h, Math.ceil(Math.max(...ys)));
  // Inverse mapping supports reflection, rotation and prop scaling. Sample at pixel centers.
  const inv = 1 / (scale * determinant);
  for (let row = y0; row < y1; row++) {
    const dy = row + 0.5 - ty;
    for (let col = x0; col < x1; col++) {
      const dx = col + 0.5 - tx;
      const u = (d * dx - c * dy) * inv + 0.5;
      const v = (a * dy - b * dx) * inv + 0.5;
      if (u < 0 || v < 0 || u >= cell + 1 || v >= cell + 1) continue;
      const ix = Math.floor(u),
        iy = Math.floor(v);
      const i = iy * stride + ix * 4;
      const j = (row * w + col) * 4;
      const fx = u - ix,
        fy = v - iy;
      const tl = (1 - fx) * (1 - fy),
        tr = fx * (1 - fy),
        bl = (1 - fx) * fy,
        br = fx * fy;
      let remaining = 0;
      for (let k = 3; k >= 0; k--) {
        const p = i + k;
        const value =
          opacity *
          (tl * pixels[p] +
            tr * pixels[p + 4] +
            bl * pixels[p + stride] +
            br * pixels[p + stride + 4]);
        if (k === 3) {
          if (!value) break;
          remaining = 1 - value / 255;
        }
        dst[j + k] = Math.min(255, Math.round(value + remaining * dst[j + k]));
      }
    }
  }
}

function shadow(dst, w, h, cx, cy, scale, lift) {
  const rx = (88 - lift * 0.5) * scale,
    ry = 9 * scale;
  for (let y = Math.max(0, Math.floor(cy - ry)); y < Math.min(h, cy + ry); y++) {
    for (let x = Math.max(0, Math.floor(cx - rx)); x < Math.min(w, cx + rx); x++) {
      const radius = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      const alpha = Math.max(0, Math.min(1, (1 - radius) * 11)) * (0.15 - lift / 600);
      const j = (y * w + x) * 4;
      for (let k = 0; k < 3; k++)
        dst[j + k] = Math.round(dst[j + k] * (1 - alpha) + [116, 72, 32][k] * alpha);
      dst[j + 3] = Math.round(dst[j + 3] * (1 - alpha) + 255 * alpha);
    }
  }
}

/** Composite onto a premultiplied RGBA buffer. Offsets refer to the upper left of the cell. */
export function paint(dst, w, h, actor, clip, ms, scale = 1, ox = 0, oy = 0, withShadow = true) {
  const { layers, lift = 0, shift = 0 } = sampleMotion(actor.rig, clip, ms);
  if (withShadow) shadow(dst, w, h, ox + scale * (160 + shift), oy + scale * 299, scale, lift);
  for (const layer of layers) paintLayer(dst, w, h, actor.tiles[layer.layer], layer, scale, ox, oy);
}

/** A transparent straight-alpha 320×320 RGBA image at a single instant. */
export function renderCel(actor, clip, ms) {
  const pixels = Buffer.alloc(cell * cell * 4);
  paint(pixels, cell, cell, actor, clip, ms, 1, 0, 0, false);
  for (let i = 0; i < pixels.length; i += 4) {
    const alpha = pixels[i + 3];
    if (alpha && alpha < 255) {
      for (let k = 0; k < 3; k++)
        pixels[i + k] = Math.min(255, Math.round((pixels[i + k] * 255) / alpha));
    }
  }
  return pixels;
}

function findClip(actor, event, variant = 1) {
  const clip = actor.clips.find((c) => c.event === event && c.variant === variant);
  if (!clip) throw Error(`Missing clip: ${actor.id} / ${event} / ${variant}`);
  return clip;
}

/** Render 1536×1024 RGBA, placing each actor by the center of its foot baseline. */
export function renderScene(cast, scene, ms) {
  const image = Buffer.alloc(width * height * 4, Buffer.from([255, 246, 231, 255]));
  for (const { id, x, y, size, events } of scene.actors) {
    const actor = cast.find((c) => c.id === id);
    if (!actor) throw Error('Unknown character: ' + id);
    const [start, event, take] = events.findLast(([at]) => at <= ms) ?? [ms, 'welcome', 1];
    const clip = findClip(actor, event, take);
    const scale = size / cell;
    paint(
      image,
      width,
      height,
      actor,
      clip,
      Math.min(ms - start, clip.durationMs),
      scale,
      x - 160 * scale,
      y - 300 * scale
    );
  }
  return image;
}

async function bakeLearner(cast, out) {
  const teodor = cast.find((actor) => actor.id === 'teodor-mostowski');
  const timing = {};
  const size = 192,
    grid = 8;
  for (const event of ['welcome', 'correct', 'try_again', 'lesson_complete']) {
    timing[event] = [];
    for (const variant of [1, 2, 3]) {
      const clip = findClip(teodor, event, variant);
      timing[event].push(clip.durationMs);
      const tiles = [];
      for (let f = 0; f < grid * grid; f++) {
        const pixels = renderCel(teodor, clip, (clip.durationMs * f) / (grid * grid - 1));
        const raw = { width: cell, height: cell, channels: 4 };
        const input = await sharp(pixels, { raw }).resize(size).raw().toBuffer();
        tiles.push({
          input,
          raw: { width: size, height: size, channels: 4 },
          left: (f % grid) * size,
          top: Math.floor(f / grid) * size,
        });
      }
      const create = {
        width: grid * size,
        height: grid * size,
        channels: 4,
        background: '#00000000',
      };
      const file = variant === 1 ? event : `${event}-${variant}`;
      const png = await sharp({ create })
        .composite(tiles)
        .png({ palette: true, dither: 0, effort: 5 })
        .toBuffer();
      writeFileSync(join(out, file + '.png'), png, { flag: 'wx' });
    }
  }
  writeFileSync(join(out, 'playback.json'), JSON.stringify(timing, null, 2) + '\n', { flag: 'wx' });
}

async function encode(cast, scene, out) {
  const encoder = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-n',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      '-s',
      `${width}x${height}`,
      '-r',
      String(fps),
      '-i',
      'pipe:0',
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '15',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      join(out, 'pocket-pals.mp4'),
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] }
  );
  function* frames() {
    for (let n = 0; n * 1000 < scene.durationMs * fps; n++)
      yield renderScene(cast, scene, (n * 1000) / fps);
  }
  const [[status]] = await Promise.all([once(encoder, 'close'), pipeline(frames(), encoder.stdin)]);
  if (status !== 0) throw Error('FFmpeg failed with exit code ' + status);
}

if (import.meta.main) {
  const [command, out, at] = process.argv.slice(2);
  if (
    !out ||
    !['learner', 'video', 'frame'].includes(command) ||
    (command === 'frame' && (!Number.isFinite(Number(at)) || Number(at) < 0))
  ) {
    throw Error('Usage: node scripts/render-pals.mjs learner|video|frame OUTPUT_DIR [TIME_MS]');
  }
  mkdirSync(out, { recursive: true });
  const cast = await loadCast();
  if (command === 'learner') await bakeLearner(cast, out);
  else {
    const scene = readJson(sceneFile);
    if (command === 'video') await encode(cast, scene, out);
    else {
      const pixels = renderScene(cast, scene, Number(at));
      const image = await sharp(pixels, { raw: { width, height, channels: 4 } })
        .png()
        .toBuffer();
      writeFileSync(join(out, `frame-${Number(at)}.png`), image, { flag: 'wx' });
    }
  }
}
