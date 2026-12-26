// The voices of the characters in the course. `scripts/course-voices.py` speaks the lines that
// this list names, and this file checks what has come out.
//   node --experimental-strip-types scripts/course-voices.mjs           what is ready
//   … --missing [t01u1]    lines without a recording, one JSON per line, in the order of the course
//   … --missing-listening [t01u1]    listening questions from ordinary lessons and reviews
//   … --prune              forget recordings of lines that nobody says any more
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { arriving, solved } from '../src/concert/aloud.ts';
import { greeting, tickled, unheard } from '../src/concert/call/call-phrases.ts';
import { everyReply } from '../src/concert/call/call-replies.ts';
import { isGuest } from '../src/concert/schema.ts';
import { linesOf } from '../src/concert/tale.ts';
import { clipKey, companion, profiles, taskActor } from '../src/concert/voice-profiles.ts';
import { continuation } from '../src/course/continuations.ts';
import { tasksOf } from '../src/course/course.ts';

const dir = fileURLToPath(new URL('../public/course-audio/', import.meta.url));

/** Who says what, in the order in which a learner meets it. `only`: the units to take. */
export function collectVoices(topics, only = /./, listeningOnly = false) {
  const lines = new Map();
  function add(who, text) {
    if (!text?.trim()) return;
    if (!Object.hasOwn(profiles, who)) throw Error('Nobody is called ' + who);
    lines.set(clipKey(who, text), [who, text]);
  }
  function collect(t, lesson) {
    if (listeningOnly && !t.byEar) return;
    const turns = linesOf(t);
    // Radio guests and their hosts are recorded together in the separate radio-audio pack.
    if (turns.some(([who]) => isGuest(who))) return;
    for (const [who, text] of turns) add(who, text);
    if (t.listen) add(taskActor(t, lesson), t.listen);
    // The one the learner sees is the one who reads.
    const alone = !t.listen && !t.lines;
    if (alone) add(companion(t), arriving(t));
    add(alone ? companion(t) : taskActor(t, lesson), solved(t, t.answers?.[0] ?? ''));
  }
  const units = topics.flatMap((t) => t.units).filter((u) => only.test(u.id));
  for (const u of units)
    for (const l of u.lessons) for (const t of l.debut ?? l.tasks) collect(t, l);
  for (const { call } of units) {
    if (!call || listeningOnly) continue;
    for (const t of call.tasks) {
      collect(t, call);
      for (const text of everyReply(t)) add(call.actor, text);
    }
    add(call.actor, call.bye);
    add(call.actor, greeting(call.actor));
    add(call.actor, tickled(call.actor));
    add(call.actor, unheard);
  }
  for (const u of units) {
    for (const l of u.lessons) for (const t of tasksOf(l)) collect(t, l);
    for (const t of u.reserve) collect(t, u.lessons[0]);
    if (listeningOnly) continue;
    for (const l of [u.extra, ...u.lessons.map(continuation)])
      if (l) for (const t of tasksOf(l)) collect(t, l);
  }
  return [...lines.values()];
}

/** Every recording has to belong to a line and be the file that was made. */
export function validateVoices(lines, folder = dir) {
  const index = join(folder, 'index.json');
  const clips = existsSync(index) ? JSON.parse(readFileSync(index, 'utf8')) : {};
  const said = new Set(lines.map((line) => clipKey(...line)));
  for (const [key, url] of Object.entries(clips)) {
    const match = /^\/course-audio\/([a-z]+)-([0-9a-f]{20})\.m4a$/.exec(url);
    if (!match || match[1] !== JSON.parse(key)[0]) throw Error('Invalid path: ' + key);
    const path = join(folder, basename(url));
    if (!existsSync(path)) throw Error('Missing file: ' + url);
    const bytes = readFileSync(path);
    if (bytes.toString('ascii', 4, 8) !== 'ftyp' || !bytes.includes('mdat'))
      throw Error('Expected an M4A audio recording: ' + url);
    if (createHash('sha256').update(bytes).digest('hex').slice(0, 20) !== match[2])
      throw Error('Recording checksum mismatch: ' + url);
  }
  const unused = Object.keys(clips).filter((key) => !said.has(key));
  const ready = Object.keys(clips).length - unused.length;
  return { ready, missing: said.size - ready, unused };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { topic01 } = await import('../src/course/topic-01/index.ts');
  const { topic02 } = await import('../src/course/topic-02/index.ts');
  const topics = [topic01, topic02];
  const [mode, unit = '.'] = process.argv.slice(2);
  const index = join(dir, 'index.json');
  const clips = existsSync(index) ? JSON.parse(readFileSync(index, 'utf8')) : {};
  if (mode === '--missing' || mode === '--missing-listening') {
    for (const line of collectVoices(topics, new RegExp(unit), mode === '--missing-listening'))
      if (!Object.hasOwn(clips, clipKey(...line)))
        process.stdout.write(JSON.stringify(line) + '\n');
  } else {
    const { ready, missing, unused } = validateVoices(collectVoices(topics));
    if (mode === '--prune' && unused.length) {
      for (const key of unused) {
        const path = join(dir, basename(clips[key]));
        delete clips[key];
        if (existsSync(path)) unlinkSync(path);
      }
      writeFileSync(index, JSON.stringify(clips, null, 1) + '\n');
    }
    process.stdout.write(`Voices: ${ready} ready, ${missing} missing, ${unused.length} unused\n`);
  }
}
