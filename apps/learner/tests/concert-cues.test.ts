import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { cueSpeaker } from '../src/concert/cues.web.ts';

const settle = () => new Promise((done) => setImmediate(done));

/** A browser that keeps a list of everything that is played, and how. */
function browser(t: TestContext) {
  const log: string[] = [];
  const contexts: Context[] = [];
  class Context {
    state = 'suspended';
    destination = {};
    constructor() {
      contexts.push(this);
    }
    resume() {
      this.state = 'running';
      return Promise.resolve();
    }
    suspend() {
      this.state = 'suspended';
      return Promise.resolve();
    }
    decodeAudioData = (data: string) => Promise.resolve(data);
    createConstantSource = () => ({ offset: { value: 1 }, connect: () => {}, start: () => {} });
    createBufferSource() {
      const source = {
        buffer: '',
        playbackRate: { value: 1 },
        onended: () => {},
        connect: () => {},
        start: () => log.push(source.buffer + ' × ' + source.playbackRate.value),
        stop: () => log.push('stop'),
      };
      return source;
    }
  }
  class Audio {
    constructor(path: string) {
      log.push('file ' + path);
    }
    play = () => Promise.resolve();
    pause = () => {};
  }
  Object.assign(globalThis, { Audio });
  t.after(() => Reflect.deleteProperty(globalThis, 'Audio'));
  const fetch = (path: string) =>
    Promise.resolve({
      ok: true,
      arrayBuffer: () => Promise.resolve(path.replace(/.*\/|\.wav/g, '')),
    });
  const speaker = cueSpeaker({ AudioContext: Context, fetch } as never);
  t.after(() => speaker.rest());
  return { log, contexts, speaker };
}
const ignore = () => undefined;

test('in a lesson a cue is loaded before it is needed and starts in the same moment', async (t) => {
  const { log, contexts, speaker } = browser(t);
  speaker.wake();
  await settle();
  const stop = speaker.play('right', 1.5, ignore);
  assert.deepEqual(log, ['right × 1.5']);
  stop();
  assert.deepEqual(log, ['right × 1.5', 'stop']);
  speaker.wake();
  assert.equal(contexts.length, 1);
});

test('a cue that is not ready yet is played as a file', async (t) => {
  const { log, speaker } = browser(t);
  speaker.play('wrong', 1, ignore)();
  assert.deepEqual(log, ['file /concert-cues/wrong.wav']);
  await settle();
  speaker.play('wrong', 1, ignore);
  assert.equal(log.at(-1), 'wrong × 1', 'and the next one is ready');
});

test('after a lesson the loudspeaker may sleep', async (t) => {
  const { contexts, speaker } = browser(t);
  speaker.rest();
  assert.equal(contexts.length, 0);
  speaker.wake();
  await settle();
  speaker.rest();
  assert.equal(contexts[0].state, 'suspended');
});

test('a browser without Web Audio plays files', (t) => {
  const { log } = browser(t);
  const speaker = cueSpeaker({} as never);
  speaker.wake();
  speaker.play('finished', 1, ignore)();
  assert.deepEqual(log, ['file /concert-cues/finished.wav']);
});
