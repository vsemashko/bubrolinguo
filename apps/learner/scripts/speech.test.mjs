import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough, Readable } from 'node:stream';
import { createEar } from './speech.mjs';

async function send(handler, { url = '/speech', body = 'sound', headers = {}, method = 'POST' }) {
  const req = Readable.from([Buffer.from(body)]);
  Object.assign(req, {
    method,
    url,
    headers: {
      host: '127.0.0.1:8086',
      origin: 'http://127.0.0.1:8086',
      'content-type': 'audio/webm;codecs=opus',
      ...headers,
    },
    socket: { remoteAddress: '127.0.0.1', localAddress: '127.0.0.1', localPort: 8086 },
  });
  const res = new EventEmitter();
  let sent = '';
  res.writeHead = (status) => (res.status = status);
  res.end = (text = '') => (sent = text);
  await handler(req, res);
  return { status: res.status, data: sent ? JSON.parse(sent) : undefined };
}

/** A process that writes down „usłyszane <sound>” for every recording. */
function listener(answer = (audio) => ({ text: 'usłyszane ' + audio })) {
  const started = [];
  return {
    started,
    launch() {
      const child = Object.assign(new EventEmitter(), {
        stdin: new PassThrough(),
        stdout: new PassThrough(),
        killed: false,
        kill() {
          child.killed = true;
          child.emit('close');
        },
      });
      child.stdin.on('data', (line) => {
        const { id, audio } = JSON.parse(line);
        const said = answer(Buffer.from(audio, 'base64').toString(), child);
        if (said) child.stdout.write(JSON.stringify({ id, ...said }) + '\n');
      });
      started.push(child);
      return child;
    },
  };
}

test('a recording comes back as text, and one process serves all of them', async (t) => {
  const { launch, started } = listener();
  const ear = createEar({ installed: () => true, launch });
  t.after(ear.close);
  assert.deepEqual(await send(ear, { body: 'raz' }), {
    status: 200,
    data: { text: 'usłyszane raz' },
  });
  const both = await Promise.all([send(ear, { body: 'dwa' }), send(ear, { body: 'trzy' })]);
  assert.deepEqual(
    both.map(({ data }) => data.text),
    ['usłyszane dwa', 'usłyszane trzy']
  );
  assert.equal(started.length, 1);
});

test('the page learns whether there is anybody to listen, and the model loads meanwhile', async (t) => {
  const { launch, started } = listener();
  const without = createEar({ installed: () => false, launch });
  assert.equal((await send(without, { url: '/speech/ready' })).status, 404);
  assert.equal((await send(without, { url: '/speech/warm' })).status, 404);
  assert.equal((await send(without, {})).status, 404);
  assert.equal(started.length, 0);
  const ear = createEar({ installed: () => true, launch });
  t.after(ear.close);
  assert.equal((await send(ear, { url: '/speech/ready' })).status, 204);
  assert.equal(started.length, 0, 'a question alone does not fill the memory');
  assert.equal((await send(ear, { url: '/speech/warm' })).status, 204);
  assert.equal(started.length, 1);
});

test('only this page may send a recording, and only a short one', async (t) => {
  const { launch, started } = listener();
  const ear = createEar({ installed: () => true, launch, limit: 10 });
  t.after(ear.close);
  assert.equal((await send(ear, { headers: { origin: 'https://example.invalid' } })).status, 403);
  assert.equal((await send(ear, { method: 'GET' })).status, 405);
  assert.equal((await send(ear, { headers: { 'content-type': 'text/plain' } })).status, 415);
  assert.equal((await send(ear, { body: 'a'.repeat(11) })).status, 413);
  assert.equal((await send(ear, { body: '' })).status, 400);
  assert.equal(started.length, 0);
});

test('a process that breaks down or says nothing is replaced for the next recording', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { launch, started } = listener((audio, child) => {
    if (audio === 'crash') return void child.emit('close');
    return audio === 'mute' ? undefined : { text: audio };
  });
  const ear = createEar({ installed: () => true, launch });
  t.after(ear.close);
  assert.equal((await send(ear, { body: 'crash' })).status, 503);
  const waiting = send(ear, { body: 'mute' });
  await new Promise(setImmediate);
  t.mock.timers.tick(20_000);
  assert.equal((await waiting).status, 503);
  assert.equal(started[1].killed, true);
  assert.deepEqual((await send(ear, { body: 'znowu' })).data, { text: 'znowu' });
  assert.equal(started.length, 3);
});

test('the model leaves the memory when nobody has spoken for a while', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { launch, started } = listener();
  const ear = createEar({ installed: () => true, launch });
  await send(ear, {});
  t.mock.timers.tick(16 * 60_000);
  assert.equal(started[0].killed, true);
});
