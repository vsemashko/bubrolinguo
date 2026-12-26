import test from 'node:test';
import assert from 'node:assert/strict';
import { findEar, localEar } from '../src/concert/ear.web.ts';

test('a failed readiness check is retried and simultaneous callers share just one probe', async (t) => {
  const recorder = Object.getOwnPropertyDescriptor(globalThis, 'MediaRecorder');
  Object.defineProperty(globalThis, 'MediaRecorder', { configurable: true, value: class {} });
  t.after(() => {
    if (recorder) Object.defineProperty(globalThis, 'MediaRecorder', recorder);
    else Reflect.deleteProperty(globalThis, 'MediaRecorder');
  });
  const prior = Object.getOwnPropertyDescriptor(navigator, 'mediaDevices');
  Object.defineProperty(navigator, 'mediaDevices', {
    configurable: true,
    value: {
      getUserMedia() {
        throw Error('No microphone needed');
      },
    },
  });
  t.after(() =>
    prior
      ? Object.defineProperty(navigator, 'mediaDevices', prior)
      : Reflect.deleteProperty(navigator, 'mediaDevices')
  );
  const check = t.mock.method(globalThis, 'fetch', async (url: string): Promise<Response> => {
    assert.equal(url, '/speech/ready');
    throw Error('offline');
  });
  assert.deepEqual(await Promise.all([findEar(), findEar()]), [false, false]);
  assert.equal(check.mock.callCount(), 1);
  assert.equal(localEar(), undefined);
  check.mock.mockImplementation(async () => new Response(null, { status: 204 }));
  assert.equal(await findEar(), true);
  assert(localEar());
  assert.equal(await findEar(), true);
  assert.equal(check.mock.callCount(), 2);
});
