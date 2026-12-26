import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectVoices, validateVoices } from './course-voices.mjs';
import { greeting, tickled, unheard } from '../src/concert/call/call-phrases.ts';
import { isGuest } from '../src/concert/schema.ts';
import { clipKey, companion } from '../src/concert/voice-profiles.ts';
import { linesOf } from '../src/concert/tale.ts';
import { continuation } from '../src/course/continuations.ts';
import { tasksOf } from '../src/course/course.ts';
import { topic01 } from '../src/course/topic-01/index.ts';
import { topic02 } from '../src/course/topic-02/index.ts';
import { readings } from '../src/concert/pronunciation.ts';

const topics = [topic01, topic02];
const all = collectVoices(topics);
const keys = new Set(all.map((line) => clipKey(...line)));

test('the five pronunciation prompts have models in the original course cast', () => {
  for (const [actor, phrase] of readings) assert(keys.has(clipKey(actor, phrase)), phrase);
});

test('the listening pack contains exactly the selected scenes and their variants', () => {
  const wanted = new Set();
  for (const u of topics.flatMap((t) => t.units)) {
    for (const t of [...u.lessons.flatMap(tasksOf), ...u.reserve]) {
      if (!t.byEar || t.lines?.some(([who]) => isGuest(who))) continue;
      if (t.listen) wanted.add(clipKey(t.actor, t.listen));
      for (const line of t.lines ?? []) wanted.add(clipKey(...line));
    }
  }
  const selected = collectVoices(topics, /./, true).map((line) => clipKey(...line));
  assert.deepEqual(new Set(selected), wanted);
  assert(selected.length && selected.every((k) => keys.has(k)));
  const first = collectVoices(topics, /^t01u1$/, true);
  assert(first.length > 0 && first.length < selected.length);
  assert.deepEqual(first, collectVoices([{ units: [topic01.units[0]] }], /./, true));
});

test('radio guest conversations stay in the radio pack, including the host turns', () => {
  const radio = topic01.units[0].lessons.find((l) => l.kind === 'radio');
  const guest = radio.tasks.find((t) => t.lines?.some(([who]) => isGuest(who)));
  assert(guest.lines.some(([who]) => !isGuest(who)));
  const scene = [
    { units: [{ id: 'guest', lessons: [{ ...radio, tasks: [guest] }], reserve: [] }] },
  ];
  assert.deepEqual(collectVoices(scene), []);
  assert.deepEqual(collectVoices(scene, /./, true), []);
});

test('every local line of the stories, the radio, the debuts and the calls has a voice', () => {
  for (const u of topics.flatMap((t) => t.units)) {
    for (const l of u.lessons)
      for (const t of [...(l.debut ?? []), ...l.tasks]) {
        if (t.lines?.some(([who]) => isGuest(who))) continue;
        for (const [who, text] of linesOf(t)) assert(keys.has(clipKey(who, text)), t.id);
      }
    for (const t of u.call?.tasks ?? [])
      for (const [who, text] of t.lines) assert(keys.has(clipKey(who, text)), t.id);
    if (u.call) assert(keys.has(clipKey(u.call.actor, u.call.bye)), u.call.id);
  }
  assert.equal(keys.size, all.length, 'nobody says the same thing twice');
});

test('a sentence that is built is said by the one who stands beside it', () => {
  const t = topic01.units[1].lessons[0].debut.find(({ kind }) => kind === 'order');
  assert(keys.has(clipKey(companion(t), t.answers[0])));
  const gap = topic01.units[1].lessons[0].tasks.find((x) => /___/.test(x.context ?? ''));
  const whole = gap.context.replace(/_{2,}/, gap.options[gap.correct[0]]);
  assert(keys.has(clipKey(companion(gap), whole)));
});

test('optional lessons, follow-ups and call asides keep their own speakers within a unit', () => {
  for (const u of topics.flatMap((t) => t.units)) {
    const unit = new Set(
      collectVoices(topics, new RegExp('^' + u.id + '$')).map((l) => clipKey(...l))
    );
    for (const l of [u.extra, ...u.lessons.map(continuation)].filter(Boolean))
      for (const t of l.tasks)
        for (const line of linesOf(t)) assert(unit.has(clipKey(...line)), t.id);
    if (u.call) {
      const { actor } = u.call;
      for (const text of [greeting(actor), tickled(actor), unheard])
        assert(unit.has(clipKey(actor, text)), u.call.id + ' ' + text);
    }
  }
  const card = topic01.units[0].extra.tasks[0];
  assert(keys.has(clipKey(companion(card), card.answers[0])));
});

test('the first unit comes first, and what is met first comes before the stock', () => {
  const at = (text) => all.findIndex(([, line]) => line === text);
  const [first] = topic01.units;
  const story = first.lessons[1].tasks[0].lines[0][1];
  assert(at(story) < at(topic02.units[0].lessons[1].tasks[0].lines[0][1]));
  const only = collectVoices(topics, /^t02u5/);
  assert(only.length > 50 && only.length < all.length / 3);
});

test('a recording that is damaged, unknown or missing its file does not go out', () => {
  const folder = mkdtempSync(join(tmpdir(), 'voices-'));
  const bytes = Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from('ftypM4A mp4a moov mdat')]);
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20);
  const [who, text] = all[0];
  const save = (url, key = clipKey(who, text)) =>
    writeFileSync(join(folder, 'index.json'), JSON.stringify({ [key]: url }));
  writeFileSync(join(folder, `${who}-${hash}.m4a`), bytes);
  save(`/course-audio/${who}-${hash}.m4a`);
  assert.deepEqual(validateVoices(all, folder), { ready: 1, missing: all.length - 1, unused: [] });
  save(`/course-audio/${who}-${hash}.m4a`, clipKey(who, 'Tego nikt nie mówi.'));
  assert.equal(validateVoices(all, folder).unused.length, 1);
  save(`/course-audio/${who}-${'0'.repeat(20)}.m4a`);
  assert.throws(() => validateVoices(all, folder), /Missing file/);
  writeFileSync(join(folder, `${who}-${'0'.repeat(20)}.m4a`), bytes);
  assert.throws(() => validateVoices(all, folder), /checksum/);
});
