// Check the pre-produced Polish voice pack without generating or changing any audio.
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessons, placement, practice, initial } from '../src/concert/engine.ts';
import { clipKey, profiles, soundcheck, taskActor } from '../src/concert/voice-profiles.ts';

export function collectLines(sets) {
  const lines = new Map();
  function add(actor, text) {
    if (!Object.hasOwn(profiles, actor) || !text?.trim()) throw Error('Missing speaker or line');
    lines.set(clipKey(actor, text), [actor, text]);
  }
  function collect(task, lesson) {
    const actor = taskActor(task, lesson);
    for (const [speaker, line] of task.lines ?? []) add(speaker, line);
    if (task.listen) add(actor, task.listen);
    for (const item of task.options ?? task.pairs?.flat() ?? []) {
      if (item.audio) add(actor, item.audio);
    }
    if (task.branch) collect({ ...task, ...task.branch.override, branch: undefined }, lesson);
  }
  for (const lesson of sets) for (const task of lesson.tasks) collect(task, lesson);
  return lines;
}

const dir = fileURLToPath(new URL('../public/concert-audio/', import.meta.url));

export function validatePack(clips = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))) {
  const script = collectLines([...lessons, placement, ...practice(initial('ru'), 'preview')]);
  for (const turn of soundcheck) script.set(clipKey(...turn), turn);
  if (!clips || typeof clips !== 'object' || Array.isArray(clips))
    throw Error('Invalid recording index');
  for (const key of Object.keys(clips)) {
    if (!script.has(key)) throw Error('Unexpected recording: ' + key);
  }
  for (const [key, [actor]] of script) {
    if (!Object.hasOwn(clips, key)) throw Error('Missing recording: ' + key);
    const url = clips[key];
    const match =
      typeof url === 'string' && /^\/concert-audio\/([a-z]+)-([0-9a-f]{20})\.m4a$/.exec(url);
    if (!match || match[1] !== actor) throw Error('Invalid recording path: ' + key);
    const path = join(dir, basename(url));
    if (!lstatSync(path, { throwIfNoEntry: false })?.isFile()) throw Error('Missing file: ' + url);
    const bytes = readFileSync(path);
    if (
      bytes.toString('ascii', 4, 8) !== 'ftyp' ||
      !bytes.includes('mp4a') ||
      !bytes.includes('mdat')
    )
      throw Error('Expected an M4A audio recording: ' + url);
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
    if (hash !== match[2]) throw Error('Recording checksum mismatch: ' + url);
  }
  return script.size;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write('Verified Polish clips: ' + validatePack() + '\n');
}
