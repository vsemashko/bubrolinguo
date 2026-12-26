import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import type { Line } from '../src/concert/schema.ts';
import { browserVoice } from '../src/concert/voice.web.ts';
import { clipKey, slowRate } from '../src/concert/voice-profiles.ts';
import type { VoiceTrack } from '../src/concert/voice-track.ts';

const lines: Line[] = [
  ['karolina', 'Chwileczkę…'],
  ['teodor', 'Co?'],
  ['karolina', 'Chwileczkę…'],
];
const clips = {
  [clipKey(...lines[0])]: '/karolina.m4a',
  [clipKey(...lines[1])]: '/teodor.m4a',
};
const track: VoiceTrack = { url: '/radio-audio/kawiarnia-01.m4a', starts: [0, 1200, 1700] };

function radio(t: TestContext) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] });
  const events: unknown[] = [];
  const turns: (Line | undefined)[] = [];
  const players: Audio[] = [];
  const sources: string[] = [];
  class Audio {
    src = '';
    currentTime = 0;
    duration = 3.7;
    playbackRate = 1;
    paused = false;
    ontimeupdate?: () => void;
    onerror!: () => void;
    onended!: () => void;
    reject!: () => void;
    play() {
      players.push(this);
      sources.push(this.src);
      this.paused = false;
      return new Promise<void>((_resolve, reject) => {
        this.reject = () => reject(Error('Unavailable'));
      });
    }
    pause() {
      this.paused = true;
    }
    at(seconds: number) {
      this.currentTime = seconds;
      this.ontimeupdate?.();
    }
  }
  const voice = browserVoice(
    { Audio } as unknown as Parameters<typeof browserVoice>[0],
    (mode, actor, line) => {
      events.push(actor ?? mode);
      turns.push(line);
    }
  );
  t.after(() => voice.dispose());
  return { voice, players, sources, events, turns };
}

test('one continuous take follows interruptions and returning voices on its own clock', (t) => {
  const { voice, players, sources, events, turns } = radio(t);
  voice.speak(lines, false, clips, track);
  assert.deepEqual(sources, [track.url]);
  const mix = players[0];
  assert.equal(turns[0], lines[0]);
  mix.at(0.6);
  assert.equal(voice.reached(), lines[0][1].length / 2);
  t.mock.timers.tick(1800);
  assert.deepEqual(events, ['karolina'], 'a buffering track does not advance by wall time');
  mix.at(1.2);
  assert.equal(turns.at(-1), lines[1]);
  assert.equal(voice.reached(), 0);
  mix.at(1.45);
  assert.equal(voice.reached(), lines[1][1].length / 2);
  mix.at(2.7);
  assert.equal(turns.at(-1), lines[2], 'even identical lines keep their own identity');
  assert.equal(voice.reached(), lines[2][1].length / 2);
  mix.onended();
  assert.equal(voice.reached(), undefined);
  assert.deepEqual(events, ['karolina', 'teodor', 'karolina', null]);
  assert.deepEqual(sources, [track.url]);
});

test('a one-line scene can have its own ambience and no separate clips', (t) => {
  const { voice, players, sources, events } = radio(t);
  voice.speak([lines[1]], false, {}, { ...track, starts: [0] });
  assert.deepEqual(sources, [track.url]);
  players[0].duration = NaN;
  assert.equal(voice.reached(), undefined);
  players[0].duration = 2;
  players[0].at(1);
  assert.equal(voice.reached(), 1.5);
  players[0].onended();
  assert.deepEqual(events, ['teodor', null]);
});

test('a late progress event can cross several cues or return to an exact millisecond', (t) => {
  const { voice, players, turns } = radio(t);
  voice.speak(lines, false, clips, { ...track, starts: [0, 1001, 2006] });
  const mix = players[0];
  mix.at(2.006);
  assert.equal(turns.at(-1), lines[2]);
  mix.at(1.001);
  assert.equal(turns.at(-1), lines[1]);
  assert.equal(voice.reached(), 0);
  mix.at(NaN);
  assert.equal(voice.reached(), undefined);
  assert.equal(turns.at(-1), lines[1]);
});

test('a short interruption is caught between browser events, and a stalled mix gives way', (t) => {
  const { voice, players, sources, turns } = radio(t);
  voice.speak(lines, false, clips, track);
  const mix = players[0];
  t.mock.timers.tick(5000);
  mix.currentTime = 1.3;
  t.mock.timers.tick(100);
  assert.equal(turns.at(-1), lines[1]);
  t.mock.timers.tick(5000);
  assert.deepEqual(sources, [track.url], 'the timeout counts from the last progress');
  t.mock.timers.tick(5000);
  assert(mix.paused);
  assert.deepEqual(sources, [track.url, '/teodor.m4a']);
  mix.at(2);
  assert.equal(turns.at(-1), lines[1]);
});

test('slow playback, an individual line and missing or invalid cues use the original clips', (t) => {
  const { voice, players, sources } = radio(t);
  voice.speak(lines, true, clips, track);
  assert.equal(players[0].playbackRate, slowRate);
  players[0].onended();
  assert.deepEqual(sources, ['/karolina.m4a', '/teodor.m4a']);
  voice.speak([lines[1]], false, clips, track);
  assert.equal(sources.at(-1), '/teodor.m4a');
  for (const candidate of [
    undefined,
    { ...track, url: '' },
    { ...track, url: 'https://example.com/radio-audio/bad.m4a' },
    ...[[], [0, 1], [1, 2, 3], [0, 2, 2], [0, 3, 2], [0, 2.5, 3], [0, 2, NaN]].map((starts) => ({
      ...track,
      starts,
    })),
  ]) {
    const before = sources.length;
    voice.speak(lines, false, clips, candidate);
    assert.equal(sources.length, before + 1);
    assert.equal(sources.at(-1), '/karolina.m4a');
    assert.equal(players.at(-1)?.playbackRate, 1);
  }
  const before = sources.length;
  voice.speak([], false, clips, { ...track, starts: [] });
  assert.equal(sources.length, before);
  assert(players.at(-1)?.paused);
});

test('stop, repeat and a new line leave no cue, failure or end from the previous mix', async (t) => {
  const { voice, players, sources, turns, events } = radio(t);
  voice.speak(lines, false, clips, track);
  const first = players[0];
  first.at(1.4);
  voice.stop();
  assert(first.paused);
  assert.equal(voice.reached(), undefined);
  voice.speak(lines, false, clips, track);
  assert.equal(turns.at(-1), lines[0]);
  first.at(2);
  first.onended();
  first.onerror();
  first.reject();
  await Promise.resolve();
  const second = players[1];
  voice.speak([lines[1]], false, clips);
  assert(second.paused);
  second.at(2);
  second.onerror();
  second.onended();
  players[2].onended();
  t.mock.timers.tick(120_000);
  assert.deepEqual(events, ['karolina', 'teodor', null, 'karolina', 'teodor', null]);
  assert.deepEqual(sources, [track.url, track.url, '/teodor.m4a']);
});

test('a failed mix resumes at its current turn once, even if play also rejects', async (t) => {
  const { voice, players, sources, turns, events } = radio(t);
  voice.speak(lines, false, clips, track);
  const mix = players[0];
  mix.at(1.45);
  const lateEnd = mix.onended;
  const lateFailure = mix.onerror;
  const reject = mix.reject;
  mix.onerror();
  assert.equal(turns.at(-1), lines[1]);
  lateEnd();
  lateFailure();
  reject();
  await Promise.resolve();
  assert.deepEqual(sources, [track.url, '/teodor.m4a']);
  players[1].onended();
  assert.equal(turns.at(-1), lines[2]);
  players[2].onended();
  assert.deepEqual(sources, [track.url, '/teodor.m4a', '/karolina.m4a']);
  assert.equal(events.at(-1), null);
});

test('a rejected mix starts the first dry line unless the learner has already left', async (t) => {
  const { voice, players, sources } = radio(t);
  voice.speak(lines, false, clips, track);
  players[0].reject();
  await Promise.resolve();
  assert.deepEqual(sources, [track.url, '/karolina.m4a']);
  voice.speak(lines, false, clips, track);
  players[2].reject();
  voice.dispose();
  await Promise.resolve();
  assert.deepEqual(sources, [track.url, '/karolina.m4a', track.url]);
});
