import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { findEar, localEar, localRecorder } from '../src/concert/ear.web.ts';
import { browserVoice } from '../src/concert/voice.web.ts';

const flush = () => new Promise(setImmediate);

/** The browser's microphone, with separate control of permission and the final 'stop' event. */
function studio(t: TestContext) {
  function install(target: object, key: string, value: unknown) {
    const before = Object.getOwnPropertyDescriptor(target, key);
    Object.defineProperty(target, key, { configurable: true, value });
    t.after(() => {
      if (before) Object.defineProperty(target, key, before);
      else Reflect.deleteProperty(target, key);
    });
  }
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const modes: unknown[] = [];
  const takes: boolean[] = [];
  const answers: string[] = [];
  const uploads: Blob[] = [];
  const heard: Blob[] = [];
  const requests: string[] = [];
  const revoked: string[] = [];
  const tracks: { stopped: boolean }[] = [];
  const captures: Recorder[] = [];
  const players: Player[] = [];
  const state = {
    permission: Promise.resolve(),
    broken: false,
    hold: false,
    rejected: false,
    transcript: 'W piątek.',
  };
  class Recorder extends EventTarget {
    state = 'inactive';
    mimeType = 'audio/webm';
    start() {
      if (state.broken) throw Error('Recorder unavailable');
      this.state = 'recording';
      captures.push(this);
    }
    part(text: string) {
      this.dispatchEvent(Object.assign(new Event('dataavailable'), { data: new Blob([text]) }));
    }
    stop() {
      this.state = 'inactive';
      if (!state.hold) queueMicrotask(() => this.finish());
    }
    finish() {
      this.part('koniec');
      this.dispatchEvent(new Event('stop'));
    }
  }
  class Recognition {
    static latest: Recognition;
    start() {
      Recognition.latest = this;
    }
    abort() {}
    onresult!: (event: unknown) => void;
    onerror!: (event: unknown) => void;
    hear(transcript: string) {
      this.onresult({ results: [[{ transcript }]] });
    }
  }
  class Player {
    src = '';
    paused = false;
    onended!: () => void;
    play() {
      players.push(this);
      return state.rejected ? Promise.reject(Error('Playback unavailable')) : Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
  }
  install(globalThis, 'MediaRecorder', Recorder);
  install(navigator, 'mediaDevices', {
    async getUserMedia() {
      await state.permission;
      const track = { stopped: false, stop: () => (track.stopped = true) };
      tracks.push(track);
      return { getTracks: () => [track] };
    },
  });
  t.mock.method(globalThis, 'fetch', async (path: string, options: RequestInit) => {
    requests.push(path);
    if (path === '/speech') uploads.push(options.body as Blob);
    return { status: 204, ok: true, json: () => ({ text: state.transcript }) };
  });
  t.mock.method(URL, 'createObjectURL', (blob: Blob) => 'blob:' + heard.push(blob));
  t.mock.method(URL, 'revokeObjectURL', (url: string) => revoked.push(url));
  function open(whisper = false, recognizer = true) {
    const voice = browserVoice(
      {
        Audio: Player,
        ...(recognizer && { SpeechRecognition: Recognition }),
      } as unknown as Parameters<typeof browserVoice>[0],
      (mode) => modes.push(mode),
      undefined,
      whisper ? localEar : undefined,
      (available) => takes.push(available)
    );
    t.after(() => voice.dispose());
    return voice;
  }
  const answer = (text: string) => answers.push(text);
  return {
    open,
    state,
    answer,
    modes,
    takes,
    answers,
    requests,
    uploads,
    tracks,
    heard,
    revoked,
    captures,
    players,
    mic: () => Recognition.latest,
    wait: (ms: number) => t.mock.timers.tick(ms),
  };
}

test('replay is opt-in and does not send the recording to a server when the browser dictates', async (t) => {
  const s = studio(t);
  const voice = s.open();
  voice.listen(s.answer);
  s.mic().hear('W środę.');
  voice.enough();
  await flush();
  assert.equal(s.tracks.length, 0);
  assert(!voice.canReplay);
  voice.listen(s.answer, { keepTake: true });
  await flush();
  s.captures[0].part('początek ');
  s.mic().hear('W piątek.');
  voice.enough();
  assert.equal(s.tracks[0].stopped, true, 'the microphone closes immediately');
  await flush();
  assert.deepEqual(s.answers, ['W środę.', 'W piątek.']);
  assert.deepEqual(s.takes, [true]);
  assert(voice.canReplay);
  voice.replay();
  assert.equal(s.modes.at(-1), 'replaying');
  assert.equal(await s.heard[0].text(), 'początek koniec');
  assert.equal(s.heard[0].type, 'audio/webm');
  s.players[0].onended();
  assert.deepEqual(s.revoked, ['blob:1']);
  assert.equal(s.modes.at(-1), null);
  voice.replay();
  voice.forgetTake();
  assert(s.players[1].paused);
  assert(!voice.canReplay);
  voice.replay();
  assert.deepEqual(s.takes, [true, false]);
  assert.deepEqual(s.revoked, ['blob:1', 'blob:2']);
  assert.deepEqual(s.requests, []);
});

test('Whisper and replay use the same microphone and blob even on an early match', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const voice = s.open(true);
  const compared: string[][] = [];
  voice.listen(s.answer, {
    keepTake: true,
    complete: () => true,
    compare: (...pair) => compared.push(pair),
  });
  await flush();
  s.mic().hear('w piątek');
  assert.deepEqual(s.answers, ['w piątek']);
  assert.equal(s.tracks.length, 1);
  assert(s.tracks[0].stopped);
  await flush();
  assert.deepEqual(compared, [['w piątek', 'W piątek.']]);
  voice.replay();
  assert.equal(s.uploads.length, 1);
  assert.equal(s.uploads[0], s.heard[0]);
  voice.listen(s.answer, { keepTake: true });
  assert.equal(s.players[0].paused, true);
  assert.deepEqual(s.revoked, ['blob:1']);
  assert(!voice.canReplay);
  s.players[0].onended();
  assert.equal(s.modes.at(-1), 'listening');
});

test('a learner can play a Whisper-only recording and dispose cleans up active audio', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const voice = s.open(true, false);
  voice.listen(s.answer, { keepTake: true });
  await flush();
  voice.enough();
  assert(s.tracks[0].stopped);
  await flush();
  assert.deepEqual(s.answers, ['W piątek.']);
  voice.replay();
  assert.equal(s.heard[0], s.uploads[0]);
  voice.dispose();
  assert.deepEqual(s.revoked, ['blob:1']);
  assert(!voice.canReplay);
});

test('a late recorder stop cannot replace the next answer or resurrect a discarded take', async (t) => {
  const s = studio(t);
  s.state.hold = true;
  const voice = s.open();
  for (const cleanup of [voice.forgetTake, () => voice.listen(s.answer), voice.dispose]) {
    voice.listen(s.answer, { keepTake: true });
    await flush();
    s.mic().hear('Nowa próba');
    voice.enough();
    cleanup();
    s.captures.at(-1)!.finish();
    await flush();
    assert(!voice.canReplay);
  }
  assert.deepEqual(s.takes, []);
  assert(s.tracks.every((track) => track.stopped));
});

test('denied, late or unsupported recording leaves browser-only dictation available', async (t) => {
  const s = studio(t);
  const voice = s.open();
  let grant!: () => void;
  s.state.permission = new Promise((resolve) => (grant = resolve));
  voice.listen(s.answer, { keepTake: true });
  voice.stop();
  grant();
  await flush();
  assert(s.tracks[0].stopped);
  s.state.permission = Promise.reject(Error('Permission denied'));
  voice.listen(s.answer, { keepTake: true });
  await flush();
  s.mic().hear('Jutro');
  voice.enough();
  s.state.permission = Promise.resolve();
  s.state.broken = true;
  voice.listen(s.answer, { keepTake: true });
  await flush();
  assert(s.tracks[1].stopped);
  s.mic().hear('Dzisiaj');
  voice.enough();
  await flush();
  assert.deepEqual(s.answers, ['Jutro', 'Dzisiaj']);
  assert(!voice.canReplay);
  assert.deepEqual(s.requests, []);
});

test('cancel, denial, silence and playback errors or timeouts all release the audio owner', async (t) => {
  const s = studio(t);
  const voice = s.open();
  for (const end of [
    voice.stop,
    () => s.mic().onerror({ error: 'not-allowed' }),
    () => s.wait(60_000),
  ]) {
    voice.listen(s.answer, { keepTake: true });
    await flush();
    end();
    assert(s.tracks.at(-1)?.stopped);
    assert(!voice.canReplay);
  }
  assert.deepEqual(s.answers, []);
  voice.listen(s.answer, { keepTake: true });
  await flush();
  s.mic().hear('O piątej');
  s.wait(1500);
  await flush();
  voice.replay();
  s.wait(60_000);
  assert.equal(s.modes.at(-1), 'audio');
  s.state.rejected = true;
  voice.replay();
  await flush();
  assert.deepEqual(s.revoked, ['blob:1', 'blob:2']);
  assert.equal(s.modes.at(-1), 'audio');
});

test('a fast match passes the original browser words and the same final blob to analysis', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const voice = s.open(true);
  const onTake = t.mock.fn((_blob: Blob, _words: string, _signal: AbortSignal) => {});
  const options = { onTake, complete: () => true, compare: () => {} };
  for (const keepTake of [true, false]) {
    const i = onTake.mock.callCount();
    voice.listen(s.answer, { ...options, keepTake });
    await flush();
    s.captures[i].part('początek ');
    s.mic().hear('w piątek');
    assert.equal(s.answers[i], 'w piątek', 'dictation does not have to wait for analysis');
    assert.equal(onTake.mock.callCount(), i, 'the recording still needs its last chunk');
    await flush();
    assert.equal(onTake.mock.callCount(), i + 1);
    const [blob, words, signal] = onTake.mock.calls[i].arguments;
    assert.equal(words, s.answers[i]);
    assert.equal(await blob.text(), 'początek koniec');
    assert.equal(blob, s.uploads[i]);
    assert.equal(signal.aborted, false);
    assert.equal(voice.canReplay, keepTake);
    if (keepTake) {
      voice.replay();
      assert.equal(s.heard[0], blob);
      voice.stop();
      assert.equal(signal.aborted, false);
    }
  }
  assert(onTake.mock.calls[0].arguments[2].aborted, 'identical words still make a new take');
  voice.dispose();
  assert(onTake.mock.calls[1].arguments[2].aborted);
  assert.equal(s.tracks.length, 2);
  assert.equal(s.uploads.length, 2);
});

test('Whisper alone delivers a raw take without replay, until undo or a hidden tab', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const voice = s.open(true, false);
  const onTake = t.mock.fn((_blob: Blob, _words: string, _signal: AbortSignal) => {});
  voice.listen(s.answer, { onTake });
  await flush();
  voice.enough();
  await flush();
  assert.equal(onTake.mock.callCount(), 1);
  const [blob, words, signal] = onTake.mock.calls[0].arguments;
  assert.equal(words, 'W piątek.');
  assert.equal(words, s.answers[0]);
  assert.equal(blob, s.uploads[0]);
  assert(!voice.canReplay);
  assert(!signal.aborted);
  voice.stop();
  voice.forgetTake();
  assert(signal.aborted);
});

test('analysis ignores discarded recordings whose final chunk arrives late', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const voice = s.open(true);
  const onTake = t.mock.fn();
  s.state.hold = true;
  for (const cleanup of [voice.forgetTake, () => voice.listen(s.answer), voice.dispose]) {
    voice.listen(s.answer, { onTake, complete: () => true });
    await flush();
    const recorder = s.captures.at(-1)!;
    s.mic().hear('Tak');
    cleanup();
    recorder.finish();
    await flush();
  }
  assert.equal(onTake.mock.callCount(), 0);
  assert.equal(s.uploads.length, 0);
});

test('analysis only sees a nonempty local take outside calls', async (t) => {
  const s = studio(t);
  assert(await findEar());
  const onTake = t.mock.fn();
  const browser = s.open();
  browser.listen(s.answer, { onTake, keepTake: true });
  await flush();
  s.mic().hear('Jutro');
  browser.enough();
  await flush();
  assert(browser.canReplay);
  const voice = s.open(true);
  voice.listen(s.answer, { onTake, stays: true });
  await flush();
  voice.enough();
  await flush();
  s.state.transcript = '';
  voice.listen(s.answer, { onTake });
  await flush();
  voice.enough();
  await flush();
  assert.equal(s.modes.at(-1), 'silent');
  voice.listen(s.answer, { onTake });
  await flush();
  s.mic().hear('Przerwa');
  voice.stop();
  voice.listen(s.answer, { onTake });
  await flush();
  s.mic().onerror({ error: 'not-allowed' });
  await flush();
  assert.equal(s.modes.at(-1), 'mic');
  assert.equal(onTake.mock.callCount(), 0);
  assert(s.tracks.every((track) => track.stopped));
});

test('a missing or failed recording never spoils the transcript or triggers analysis', async (t) => {
  const onTake = t.mock.fn();
  for (const take of [
    undefined,
    async () => new Blob(),
    async () => {
      throw Error('Recording failed');
    },
    () => {
      throw Error('Recorder was already released');
    },
  ]) {
    const answers: string[] = [];
    const voice = browserVoice(
      {},
      () => {},
      undefined,
      () => ({
        open: () => ({ text: async () => 'Jutro', take, drop: () => {} }),
      })
    );
    voice.listen((words) => answers.push(words), { onTake });
    voice.enough();
    await flush();
    assert.deepEqual(answers, ['Jutro']);
    voice.dispose();
  }
  assert.equal(onTake.mock.callCount(), 0);
});

test('reading a known phrase records once locally without starting a browser recognizer or transcribing', async (t) => {
  const s = studio(t);
  await findEar();
  const voice = s.open(true);
  const recorded: { audio: Blob; signal: AbortSignal }[] = [];
  voice.record((audio, signal) => recorded.push({ audio, signal }));
  await flush();
  assert.equal(s.mic(), undefined);
  s.captures[0].part('my ');
  voice.enough();
  voice.enough();
  await flush();
  assert(s.tracks[0].stopped);
  assert.equal(recorded.length, 1);
  assert.equal(await recorded[0].audio.text(), 'my koniec');
  assert(!recorded[0].signal.aborted);
  assert.equal(s.uploads.length, 0);
  voice.replay();
  assert.equal(s.heard[0], recorded[0].audio);
  voice.record(() => assert.fail('a cancelled capture must not be sent'));
  assert(recorded[0].signal.aborted);
  await flush();
  voice.stop();
  await flush();
  assert(s.tracks[1].stopped);
  assert(!voice.canReplay);
});

test('a microphone-free check cannot fall through to the browser or keep a late take', async (t) => {
  const s = studio(t);
  const absent = s.open();
  absent.record(() => assert.fail('no local service'));
  assert.equal(s.modes.at(-1), 'mic');
  assert.equal(s.mic(), undefined);
  await findEar();
  const voice = s.open(true);
  s.state.hold = true;
  voice.record(() => assert.fail('a late final chunk must be ignored'));
  await flush();
  voice.enough();
  voice.dispose();
  s.captures[0].finish();
  await flush();
  assert(!voice.canReplay);
  assert(s.tracks[0].stopped);
});

test('a failed transcription probe cannot hide the microphone or disable replay of a known word', async (t) => {
  const s = studio(t);
  const voice = browserVoice(
    {},
    () => {},
    undefined,
    () => undefined,
    undefined,
    localRecorder
  );
  t.after(() => voice.dispose());
  assert.equal(voice.canListen, false);
  const takes: Blob[] = [];
  voice.record((audio) => takes.push(audio));
  await flush();
  s.captures[0].part('sz');
  voice.enough();
  await flush();
  assert.equal(await takes[0].text(), 'szkoniec');
  assert(voice.canReplay);
  assert(s.tracks[0].stopped);
  assert.equal(s.uploads.length, 0);
});
