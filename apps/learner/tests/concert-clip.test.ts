import assert from 'node:assert/strict';
import { test, type TestContext } from 'node:test';
import { playClip } from '../src/concert/clip.web.ts';
import { browserVoice } from '../src/concert/voice.web.ts';

/** A browser with one voice that everybody shares. */
function browser(t: TestContext) {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 5000 });
  const log: string[] = [];
  let current: { text: string; onend?: () => void } | undefined;
  const window = {
    SpeechSynthesisUtterance: class {
      text: string;
      constructor(text: string) {
        this.text = text;
      }
    },
    speechSynthesis: {
      speak(utterance: { text: string }) {
        current = utterance;
        log.push(utterance.text);
      },
      cancel: () => log.push('cancel'),
    },
  };
  Object.assign(globalThis, { window, ...window });
  t.after(() => {
    for (const name of ['window', ...Object.keys(window)]) Reflect.deleteProperty(globalThis, name);
  });
  return { log, end: () => current?.onend?.(), wait: (ms: number) => t.mock.timers.tick(ms) };
}

test('a word that has come to its end takes nothing away from the line after it', (t) => {
  const { log, end } = browser(t);
  let ended = 0;
  playClip(undefined, 'próba', () => ended++);
  end();
  assert.equal(ended, 1);
  assert.deepEqual(log, ['próba']);
});

test('a line that cuts off a word waits until the browser is ready, although it is another voice', (t) => {
  const { log, wait } = browser(t);
  const voice = browserVoice(globalThis.window, () => undefined);
  const stop = playClip(undefined, 'próba', assert.fail);
  stop();
  voice.speak([['karolina', 'Super!']]);
  assert.deepEqual(log, ['próba', 'cancel']);
  wait(60);
  assert.deepEqual(log, ['próba', 'cancel', 'Super!']);
});
