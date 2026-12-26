// Pipe --score to radio-mix.py in the existing course voice environment.
// Without arguments, validate every guest turn and every produced scene.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clipKey, taskActor } from '../src/concert/voice-profiles.ts';
import { isGuest } from '../src/concert/schema.ts';
import { tasksOf } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';

const dir = new URL('../public/', import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
const digest = (data) => createHash('sha256').update(data).digest('hex').slice(0, 20);

// An effect belongs to a particular scene, never to a person or a recurring word.
// Each room is heard only where it occurs in the story. Numbers count from zero.
const locations = {
  't01u1l3.s07': { street: [1, 2] },
  't01u1l6.s02': { cutIn: [3] },
  't01u2l3.10a': { street: [0] },
  't01u2l6.04': { phone: [0] },
  't01u2l6.04b': { hall: [0, 1] },
  't01u2l6.08a': { phone: [0] },
  't01u2l6.08c': { phone: [0] },
  't01u3l6.s04': { hall: [1] },
  't01u3l6.07a': { phone: [0] },
  't01u4l1.s04': { phone: [0] },
  't01u5l1.s02': { cutIn: [3] },
  't02u1l6.s02': { phone: [0] },
  't02u1l6.s09': { hall: [1] },
  't02u1l6.07a': { pa: [0] },
  't02u1l6.07c': { pa: [0] },
  't02u2l1.03a': { cutIn: [1] },
  't02u2l3.04': { phone: [0] },
  't02u2l3.10a': { phone: [0] },
  't02u2l6.s02': { cutIn: [2] },
  't02u2l6.07b': { platform: [0] },
  't02u3l1.s07': { hall: [1, 2, 3], cutIn: [2, 3] },
  't02u3l3.09': { phone: [0] },
  't02u3l6.s05': { hall: [1] },
  't02u3l6.07b': { cafe: [0] },
  't02u5l3.s06': { cutIn: [1, 2] },
  // Existing broadcasts, including the on-location interviews.
  't01u1l4.04': { phone: [0, 2] },
  't01u1l4.05': { phone: [0, 2, 3, 4] },
  't01u1l4.08': { cafe: [0] },
  't01u2l4.02': { street: [0] },
  't01u2l4.04': { hall: [1] },
  't01u2l4.08': { street: [0, 1] },
  't01u3l4.02': { phone: [1] },
  't01u3l4.04': { phone: [0, 2, 4] },
  't01u3l4.05': { phone: [0, 2, 4] },
  't01u4l4.02': { phone: [1] },
  't01u4l4.03': { phone: [1] },
  't01u4l4.05': { phone: [0], street: [0] },
  't01u4l4.08': { hall: [0] },
  't01u5l4.04': { phone: [0, 2, 3, 4] },
  't02u1l4.02': { hall: [0] },
  't02u1l4.05': { hall: [0, 1] },
  't02u1l4.08': { cutIn: [2] },
  't02u2l4.03': { phone: [0, 2, 4] },
  't02u2l4.07': { phone: [1, 3, 5] },
  't02u2l4.08': { cutIn: [4] },
  't02u3l4.04': { phone: [1, 3] },
  't02u3l4.08': { cutIn: [4] },
  't02u4l4.02': { hall: [0] },
  't02u4l4.04': { phone: [0, 2, 4] },
  't02u4l4.08': { street: [0], cutIn: [4] },
  't02u5l4.05': { phone: [0, 2, 4] },
  't02u5l4.08': { street: [0] },
};

export function score() {
  const result = {};
  const lessons = [topic01, topic02].flatMap((t) => t.units.flatMap((u) => u.lessons));
  for (const lesson of lessons) {
    for (const t of tasksOf(lesson)) {
      if (!(t.id in locations || (lesson.kind === 'radio' && t.lines))) continue;
      const lines = (t.lines ?? [[taskActor(t, lesson), t.listen]]).map(([who, text]) => [
        who,
        text,
      ]);
      if (!lines.every(([, text]) => !!text)) throw Error('Missing line: ' + t.id);
      const mix = { ...locations[t.id] };
      // Marek is standing next to the professor. The other guests phone in.
      const phone = lines.flatMap(([who], i) => (isGuest(who) && who !== 'marek' ? [i] : []));
      if (phone.length) mix.phone = phone;
      for (const row of Object.values(mix))
        if (row.some((n) => !lines[n])) throw Error('Missing cue: ' + t.id);
      result[t.id] = { lines, mix, script: digest(JSON.stringify(lines)) };
    }
  }
  for (const id of Object.keys(locations)) if (!result[id]) throw Error('Unknown scene: ' + id);
  return result;
}

export function validateRadio() {
  const tracks = read('radio-audio/tracks.json');
  const clips = read('radio-audio/index.json');
  const scripts = score();
  const used = new Set();
  function verify(url, prefix) {
    if (
      typeof url !== 'string' ||
      !url.startsWith('/radio-audio/' + prefix + '-') ||
      !/^\/radio-audio\/[a-z0-9.-]+\.m4a$/.test(url)
    )
      throw Error('Bad track: ' + prefix);
    const data = readFileSync(new URL('.' + url, dir));
    if (
      !data.includes('mp4a') ||
      !data.includes('mdat') ||
      !url.endsWith('-' + digest(data) + '.m4a')
    )
      throw Error('Bad audio: ' + url);
  }
  for (const [id, { lines, script }] of Object.entries(scripts)) {
    const track = tracks[id];
    if (
      !track ||
      track.script !== script ||
      track.starts.length !== lines.length ||
      track.starts[0] !== 0 ||
      !Number.isSafeInteger(track.ms) ||
      track.ms <= track.starts.at(-1) ||
      track.starts.some((n, i) => !Number.isSafeInteger(n) || (i > 0 && n <= track.starts[i - 1]))
    )
      throw Error('Retake required: ' + id);
    verify(track.url, id);
    if (!lines.some(([who]) => isGuest(who))) continue;
    for (const line of lines) {
      const key = clipKey(...line);
      used.add(key);
      verify(clips[key], line[0]);
    }
  }
  if (
    Object.keys(tracks).length !== Object.keys(scripts).length ||
    Object.keys(clips).length !== used.size
  )
    throw Error('Unexpected radio recordings');
  return { scenes: Object.keys(scripts).length, turns: used.size };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === '--score') process.stdout.write(JSON.stringify(score()) + '\n');
  else process.stdout.write(JSON.stringify(validateRadio()) + '\n');
}
