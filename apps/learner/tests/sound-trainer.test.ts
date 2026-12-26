import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  checkSound,
  groups,
  parts,
  remember,
  reminders,
  reminderKey,
  results,
  review,
  targets,
  type Check,
} from '../src/sounds/training.ts';

const [kasa, prosze] = groups;
const now = Date.UTC(2026, 11, 12);
const due = now + 3 * 86400000;
const missed = { target: 1, choice: 0 };

test('only the highlighted spelling changes between the words of a contrast', () => {
  assert.deepEqual(
    groups.map((g) => g.id),
    ['kasa', 'prosze', 'sok', 'sala', 'sanie']
  );
  assert.deepEqual(kasa.words.map(parts), [
    ['ka', 's', 'a'],
    ['ka', 'sz', 'a'],
    ['Ka', 'si', 'a'],
  ]);
  assert.deepEqual(parts(prosze.words[1]), ['pro', 'si', 'ę']);
  for (const { words } of groups) {
    assert.equal(new Set(words.map((w) => w.sound)).size, words.length);
    const surrounding = new Set<string>();
    for (const word of words) {
      const [before, letters, after] = parts(word);
      assert(word.ru && word.en && word.word && ['s', 'sz', 'ś'].includes(word.sound));
      assert.equal(before + letters + after, word.word);
      surrounding.add(before.toLowerCase() + '-' + after);
    }
    assert.equal(surrounding.size, 1);
  }
});

test('each Polish prompt has its own verified recording in the offline pack', () => {
  const clips = groups.flatMap((g) => g.words.flatMap((w) => [w.clip, w.fragment]));
  assert.equal(clips.length, 22);
  assert.equal(new Set(clips).size, clips.length);
  for (const path of clips) {
    assert.match(path, /^\/sound-audio\/[a-f0-9]{20}\.m4a$/);
    const bytes = readFileSync(new URL('../public' + path, import.meta.url));
    assert.equal(bytes.toString('ascii', 4, 8), 'ftyp');
    assert(bytes.includes('mp4a') && bytes.includes('mdat') && bytes.includes('moov'));
    assert.equal(
      path,
      '/sound-audio/' + createHash('sha256').update(bytes).digest('hex').slice(0, 20) + '.m4a'
    );
  }
});

test('each drill includes all sounds, and the blind drill is independent of the selected word', () => {
  for (const group of groups) {
    const ids = group.words.map((_, i) => i);
    for (const first of ids) {
      const say = targets(group, 'say', first);
      assert.equal(say[0], first);
      assert.deepEqual(say.sort(), ids);
      const hear = targets(group, 'hear', first, () => 0.41);
      assert.deepEqual(
        hear,
        targets(group, 'hear', 0, () => 0.41)
      );
      assert.notDeepEqual(
        hear,
        targets(group, 'hear', first, () => 0.99)
      );
      assert.deepEqual(hear.sort(), ids.concat(ids).sort());
    }
  }
});

test('the only input to a comparison is the same audio and group, never the requested answer', async () => {
  const blob = new Blob(['sample'], { type: 'audio/webm' });
  const ctl = new AbortController();
  const states: (Check | undefined)[] = [];
  let sent = 0;
  await checkSound(
    kasa,
    blob,
    ctl.signal,
    (v) => states.push(v),
    async (url, opts) => {
      sent++;
      assert.equal(url, '/speech/contrast');
      assert.equal(opts.body, blob);
      assert.deepEqual(opts.headers, { 'Content-Type': 'audio/webm', 'x-polish-group': 'kasa' });
      assert.equal(opts.cache, 'no-store');
      assert.equal(opts.redirect, 'error');
      return sent === 1
        ? new Response(null, { status: 503 })
        : Response.json({ contrast: { choice: 2 } });
    }
  );
  assert.equal(sent, 2);
  assert.deepEqual(states, ['pending', { choice: 2 }]);
  ctl.abort();
  assert.equal(states.at(-1), undefined);
});

test('uncertainty, malformed results, unavailable services and abandoned takes cannot turn into scores', async () => {
  const blob = new Blob(['sample']);
  const states: (Check | undefined)[] = [];
  const save = (v?: Check) => states.push(v);
  for (const contrast of [
    null,
    { choice: 2 },
    { choice: -1 },
    { choice: '0' },
    { choice: 0, transcript: 'text' },
    { reason: 'made up' },
  ]) {
    await checkSound(prosze, blob, new AbortController().signal, save, async () =>
      Response.json({ contrast })
    );
    assert.equal(states.at(-1), 'unavailable');
  }
  for (const reason of ['quiet', 'short', 'long', 'noise', 'bandwidth', 'uncertain', 'different']) {
    await checkSound(prosze, blob, new AbortController().signal, save, async () =>
      Response.json({ contrast: { reason } })
    );
    assert.deepEqual(states.at(-1), { reason });
  }
  const ctl = new AbortController();
  const pending = Promise.withResolvers<Response>();
  const abandoned = checkSound(prosze, blob, ctl.signal, save, () => pending.promise);
  ctl.abort();
  await checkSound(kasa, blob, new AbortController().signal, save, async () =>
    Response.json({ contrast: { choice: 1 } })
  );
  pending.resolve(Response.json({ contrast: { choice: 0 } }));
  await abandoned;
  assert.deepEqual(states.at(-1), { choice: 1 });
  await checkSound(kasa, blob, ctl.signal, save, () => assert.fail('cancelled take'));
});

test('a temporary connection or proxy failure retries the same take once while it is still active', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const first of ['network', 'gateway', 'aborted', 'forbidden'] as const) {
    const body = new Blob(['sample']);
    const ctl = new AbortController();
    const states: (Check | undefined)[] = [];
    let sent = 0;
    const request = checkSound(
      prosze,
      body,
      ctl.signal,
      (v) => states.push(v),
      async (_, init) => {
        assert.equal(init.body, body);
        if (++sent > 1) return Response.json({ contrast: { choice: 0 } });
        if (first === 'network') throw new TypeError('network');
        return new Response(null, { status: first === 'forbidden' ? 403 : 502 });
      }
    );
    await new Promise(setImmediate);
    if (first === 'aborted') ctl.abort();
    t.mock.timers.tick(1000);
    await request;
    const active = first === 'gateway' || first === 'network';
    assert.equal(sent, active ? 2 : 1);
    assert.deepEqual(
      states.at(-1),
      active ? { choice: 0 } : first === 'forbidden' ? 'unavailable' : undefined
    );
  }
});

test('skipped and unclear attempts stay outside the numerator, denominator and reminders', () => {
  assert.deepEqual(results([{ target: 1 }, missed, { target: 2, choice: 2 }]), {
    rated: 2,
    close: 1,
    retry: [missed],
  });
  assert.deepEqual(results([{ target: 0 }]), { rated: 0, close: 0, retry: [] });
  assert.deepEqual(remember([], kasa, { target: 0 }, now), []);
});

test('a later review uses another word and remembers recurring difficulty independently of lessons', () => {
  const notes = remember([], kasa, missed, now);
  assert.deepEqual(notes, [{ sound: 'sz', near: 's', group: 'kasa', due, count: 1 }]);
  assert.equal(review(notes, due - 1), undefined);
  const again = remember(
    remember(notes, kasa, { target: 2, choice: 1 }, now),
    kasa,
    missed,
    now + 1
  );
  assert.equal(again.length, 2);
  const next = review(again, due)!;
  assert.equal(next.due.count, 2);
  assert.notEqual(next.group.id, kasa.id);
  assert.equal(next.group.words[next.first].sound, 'sz');
  assert(next.group.words.some((w) => w.sound === 's'));
  assert.deepEqual(remember(notes, next.group, { target: next.first }, due), notes);
  assert.deepEqual(
    remember(notes, next.group, { target: next.first, choice: next.first }, due),
    []
  );
  assert.deepEqual(remember(notes, kasa, { target: 1, choice: 1 }, due), notes);
  for (const group of groups) {
    group.words.forEach((word, target) => {
      const next = review(remember([], group, { target, choice: target ? 0 : 1 }, now), due)!;
      assert.equal(next.group.words[next.first].sound, word.sound);
      assert.notEqual(next.group.words[next.first].word, word.word);
    });
  }
});

test('a broken local reminder cannot supply text, recordings or new groups', () => {
  const [good] = remember([], kasa, missed, now);
  assert.notEqual(reminderKey('guest'), reminderKey('other'));
  for (const raw of [
    null,
    '',
    '{',
    '[]',
    '{}',
    '[null]',
    JSON.stringify([{ ...good, group: 'other' }]),
    JSON.stringify([{ ...good, near: 'sz' }]),
    JSON.stringify([{ ...good, sound: 'unknown' }]),
  ])
    assert.deepEqual(reminders(raw), []);
  assert.deepEqual(reminders(JSON.stringify([{ ...good, recording: 'private' }, good])), [good]);
});
