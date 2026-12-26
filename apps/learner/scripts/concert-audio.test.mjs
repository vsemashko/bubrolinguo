import test from 'node:test';
import assert from 'node:assert/strict';
import { actors, guestNames } from '../src/concert/schema.ts';
import { initial, lessons, placement, practice } from '../src/concert/engine.ts';
import {
  clipKey,
  examples,
  profiles,
  soundcheck,
  taskActor,
} from '../src/concert/voice-profiles.ts';
import { collectLines, validatePack } from './concert-audio.mjs';

test('every actor has a fallback profile and an actual sample from a lesson', () => {
  const keys = Object.keys(actors).sort();
  assert.deepEqual(
    Object.keys(profiles)
      .filter((who) => who !== 'narrator')
      .sort(),
    [...keys, ...Object.keys(guestNames)].sort()
  );
  assert.deepEqual(examples.map(([a]) => a).sort(), keys);
  const lines = collectLines(lessons);
  for (const [a, text] of examples) assert(lines.has(clipKey(a, text)));
});

test('both routes, word choices, tests and standalone listening use the original cast', () => {
  const practiceSets = practice(initial('ru'), 'preview');
  const clips = collectLines([...lessons, placement, ...practiceSets]);
  assert(clips.has(clipKey('professor', 'Brama zamknięta! Co mam teraz zrobić?')));
  assert(clips.has(clipKey('professor', 'Mijam piekarnię. Dobrze idę?')));
  assert(clips.has(clipKey('karolina', 'Prosię.')));
  assert(clips.has(clipKey('teodor', 'O wpół do dziewiątej rano.')));
  const listen = practiceSets.find((l) => l.id === 'listen');
  const professor = listen.tasks.find((t) => t.id === '08.01');
  assert.equal(taskActor(professor, listen), 'professor');
  assert(clips.has(clipKey('professor', professor.listen)));
  assert(!clips.has(clipKey('karolina', professor.listen)));
  const radio = lessons.find((l) => l.id === '02c').tasks[0].lines;
  for (const [a, line] of radio) assert(clips.has(clipKey(a, line)));
  assert(![...clips.values()].some(([, text]) => text === radio.map(([, text]) => text).join(' ')));
});

test('identical text in a dialogue has a separate cache entry for each speaker', () => {
  const scene = {
    actor: 'karolina',
    tasks: [
      {
        id: 'scene',
        lines: [
          ['karolina', 'Dobrze.'],
          ['teodor', 'Dobrze.'],
          ['teodor', 'Dobrze.'],
        ],
      },
    ],
  };
  assert.deepEqual([...collectLines([scene]).values()], scene.tasks[0].lines.slice(0, 2));
});

test('the shipped AAC files match the complete Polish script and content hashes', () => {
  const script = collectLines([...lessons, placement, ...practice(initial('ru'), 'preview')]);
  assert.deepEqual(
    [...new Set(soundcheck.map(([actor]) => actor))].sort(),
    Object.keys(actors).sort()
  );
  assert.equal(soundcheck[1][0], soundcheck.at(-1)[0]);
  assert.notEqual(soundcheck[1][1], soundcheck.at(-1)[1]);
  assert.equal(validatePack(), script.size + soundcheck.length);
});

test('the pack rejects missing lines, extra speakers and unsafe or mismatched paths', () => {
  const script = collectLines([...lessons, placement, ...practice(initial('ru'), 'preview')]);
  for (const turn of soundcheck) script.set(clipKey(...turn), turn);
  const clips = Object.fromEntries([...script.keys()].map((key) => [key, '']));
  const [key, [actor]] = script.entries().next().value;
  const name = actor + '-0123456789abcdef0123.m4a';
  assert.throws(() => validatePack({}), /Missing recording/);
  assert.throws(() => validatePack({ ...clips, stranger: 'extra' }), /Unexpected recording/);
  for (const bad of [
    null,
    '/concert-audio/other-0123456789abcdef0123.m4a',
    '/concert-audio/../' + name,
    '/concert-audio/' + name.toUpperCase(),
    '/concert-audio/' + name + '?x',
  ]) {
    assert.throws(() => validatePack({ ...clips, [key]: bad }), /Invalid recording path/);
  }
  assert.throws(() => validatePack({ ...clips, [key]: '/concert-audio/' + name }), /Missing file/);
});
