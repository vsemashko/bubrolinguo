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
        const { id, audio, reference, contrast } = JSON.parse(line);
        const said = answer(
          Buffer.from(audio, 'base64').toString(),
          child,
          reference,
          id,
          contrast
        );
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

const pronunciation = '/speech/pronunciation';
const phrase = 'Czy pasuje ci środa';
const reference = (words = phrase) => ({ 'x-polish-reference': encodeURIComponent(words) });
const assess = (ear, opts = {}) => send(ear, { url: pronunciation, headers: reference(), ...opts });
const available = { installed: () => true, canPronounce: () => true };

const contrast = (ear, group, options = {}) =>
  send(ear, { url: '/speech/contrast', headers: { 'x-polish-group': group }, ...options });

test('a cold sound group has time for several references, but a stalled worker is released', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { launch, started } = listener(() => undefined);
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  const first = contrast(ear, 'kasa');
  await new Promise(setImmediate);
  t.mock.timers.tick(26_000);
  assert.equal(started[0].killed, false);
  started[0].stdout.write(JSON.stringify({ id: 1, contrast: { choice: 0 } }) + '\n');
  assert.equal((await first).status, 200);
  const stuck = contrast(ear, 'kasa');
  await new Promise(setImmediate);
  t.mock.timers.tick(35_000);
  assert.equal((await stuck).status, 503);
  assert.equal(started[0].killed, true);
});

test('sound comparison is blind to the intended word and cannot transcribe a take', async (t) => {
  const calls = [];
  const { launch } = listener((sound, _, words, id, group) => {
    calls.push({ sound, words, group });
    return group ? { contrast: { choice: 2 }, text: 'private' } : { text: sound };
  });
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  assert.deepEqual(
    await contrast(ear, 'kasa', {
      headers: { 'x-polish-group': 'kasa', ...reference('kasza') },
    }),
    { status: 200, data: { contrast: { choice: 2 } } }
  );
  assert.deepEqual(calls, [{ group: 'kasa', words: undefined, sound: 'sound' }]);
  assert.equal((await contrast(ear, 'sok')).status, 503, 'no third choice in a pair');
  assert.equal((await send(ear, { headers: { 'x-polish-group': 'sok' } })).data.text, 'sound');
});

test('the sound check accepts a fixed group only, with the same protections as dictation', async (t) => {
  const { launch, started } = listener();
  const ear = createEar({ ...available, launch, limit: 6 });
  t.after(ear.close);
  for (const group of [
    undefined,
    '',
    ['kasa'],
    '__proto__',
    'constructor',
    'kasa/..',
    'kasza',
    'kasa,sok',
  ])
    assert.equal((await contrast(ear, group)).status, 400);
  for (const url of ['/speech/contrast/', '/speech/contrast?target=0'])
    assert.equal((await contrast(ear, 'kasa', { url })).status, 404);
  assert.equal((await contrast(ear, 'kasa', { method: 'GET' })).status, 405);
  assert.equal(
    (await contrast(ear, 'kasa', { headers: { origin: 'https://example.invalid' } })).status,
    403
  );
  assert.equal(
    (await contrast(ear, 'kasa', { headers: { 'content-type': 'text/plain' } })).status,
    415
  );
  assert.equal((await contrast(ear, 'kasa', { body: '1234567' })).status, 413);
  assert.equal((await contrast(ear, 'kasa', { body: '' })).status, 400);
  const missing = createEar({ ...available, launch, canPronounce: () => false });
  t.after(missing.close);
  assert.equal((await contrast(missing, 'kasa')).status, 503);
  assert.equal(started.length, 0);
});

test('only a choice or a known reason crosses the sound check boundary', async (t) => {
  const bad = [
    null,
    {},
    { choice: -1 },
    { choice: 1.5 },
    { choice: true },
    { choice: '1' },
    { choice: 1, text: 'private' },
    { choice: 1, reason: 'uncertain' },
    { reason: 'bogus' },
  ];
  const { launch } = listener((sound) => ({
    contrast: bad[Number(sound)] ?? (sound === 'skip' ? { reason: 'uncertain' } : null),
  }));
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  for (const i of bad.keys())
    assert.deepEqual(await contrast(ear, 'prosze', { body: String(i) }), {
      status: 503,
      data: undefined,
    });
  assert.deepEqual(await contrast(ear, 'sanie', { body: 'skip' }), {
    status: 200,
    data: { contrast: { reason: 'uncertain' } },
  });
});

test('only the exact pronunciation route passes a validated Polish reference to the child', async (t) => {
  const { launch, started } = listener((sound, _, words) =>
    words ? { pronunciation: { band: 'fair', word: 3 } } : { text: sound }
  );
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  assert.deepEqual(await assess(ear), {
    status: 200,
    data: { pronunciation: { band: 'fair', word: 3 } },
  });
  assert.deepEqual(await send(ear, { headers: reference() }), {
    status: 200,
    data: { text: 'sound' },
  });
  for (const url of [
    pronunciation + '/',
    pronunciation + '?a=1',
    '/other/ready',
    '/speech/other',
  ]) {
    assert.equal((await assess(ear, { url })).status, 404, url);
  }
  assert.equal(started.length, 1);
});

test('rejects malformed, oversized, foreign-origin and non-audio requests before opening the engine', async (t) => {
  const { launch, started } = listener();
  const ear = createEar({ ...available, launch, limit: 6 });
  t.after(ear.close);
  for (const words of [
    '',
    '   ',
    'x'.repeat(321),
    Array(51).fill('i').join(' '),
    '[[rate 10]]',
    '../../say',
    'tekst.',
    'słowo1',
    'ć\ny',
    'dzień\t',
    '\0',
    'абв',
  ]) {
    assert.equal((await assess(ear, { headers: reference(words) })).status, 400, words);
  }
  for (const value of [undefined, '%C4', ['a', 'b'], '%0D%0A', 'a+word']) {
    assert.equal((await assess(ear, { headers: { 'x-polish-reference': value } })).status, 400);
  }
  assert.equal(
    (await assess(ear, { headers: { ...reference(), origin: 'https://example.invalid' } })).status,
    403
  );
  assert.equal((await assess(ear, { method: 'GET' })).status, 405);
  assert.equal(
    (await assess(ear, { headers: { ...reference(), 'content-type': 'text/plain' } })).status,
    415
  );
  assert.equal((await assess(ear, { body: '1234567' })).status, 413);
  assert.equal((await assess(ear, { body: '' })).status, 400);
  assert.equal(started.length, 0);
});

test('an absent reference voice leaves ordinary dictation available', async (t) => {
  const { launch, started } = listener();
  const ear = createEar({ ...available, canPronounce: () => false, launch });
  t.after(ear.close);
  assert.equal((await assess(ear)).status, 503);
  assert.equal(started.length, 0);
  assert.equal((await send(ear, { url: '/speech/ready' })).status, 204);
  assert.equal((await send(ear, {})).data.text, 'usłyszane sound');
});

test('out-of-order transcription and pronunciation replies stay with their requests', async (t) => {
  const seen = [];
  const { launch, started } = listener((sound, child, words, id) => {
    seen.push({ sound, words, id });
  });
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  const a = assess(ear, { headers: reference('  Źdźbło   trawy  '), body: 'phrase' });
  const b = send(ear, { body: 'dictation' });
  await new Promise(setImmediate);
  const first = seen.find((r) => r.sound === 'phrase');
  const second = seen.find((r) => r.sound === 'dictation');
  assert.equal(first.words, 'Źdźbło trawy');
  assert.equal(second.words, undefined);
  const { stdout } = started[0];
  stdout.write(JSON.stringify({ id: second.id, text: 'Teodor' }) + '\n');
  stdout.write(
    JSON.stringify({ id: first.id, pronunciation: { band: 'practice', word: 0 } }) + '\n'
  );
  assert.deepEqual((await b).data, { text: 'Teodor' });
  assert.deepEqual((await a).data, { pronunciation: { band: 'practice', word: 0 } });
});

test('invalid assessments are never shown as scores or echoed back', async (t) => {
  const invalid = [
    null,
    [],
    'close',
    {},
    { band: 'perfect' },
    { band: 'fair', word: 4 },
    { band: 'close', word: -1 },
    { band: 'practice', word: 1.1 },
    { band: 'unclear', reason: 'whoops' },
    { band: 'close', transcript: 'private' },
  ];
  const { launch, started } = listener((sound, _, words) =>
    words ? { pronunciation: invalid[Number(sound)] } : { text: sound }
  );
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  for (const index of invalid.keys())
    assert.deepEqual(await assess(ear, { body: String(index) }), { status: 503, data: undefined });
  assert.equal((await send(ear, {})).data.text, 'sound');
  assert.equal(started.length, 1);
});

test('a late assessment does not cancel a newer dictation or resolve its promise', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { launch, started } = listener(() => undefined);
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  const a = assess(ear);
  await new Promise(setImmediate);
  t.mock.timers.tick(1000);
  const b = send(ear, {});
  await new Promise(setImmediate);
  t.mock.timers.tick(19_000);
  assert.equal((await a).status, 503);
  assert(!started[0].killed);
  started[0].stdout.write('{"id":1,"pronunciation":{"band":"close"}}\n{"id":2,"text":"Tak"}\n');
  assert.equal((await b).data.text, 'Tak');
});

test('a broken engine response leaves the next request free to start a fresh process', async (t) => {
  const { launch, started } = listener((sound, child) => {
    if (sound === 'invalid') return void child.stdout.write('broken\n');
    if (sound === 'exit') return void child.emit('close');
    if (sound === 'pipe') return void child.stdout.emit('error', new Error('pipe'));
    return { pronunciation: { band: 'unclear', reason: 'noise' } };
  });
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  for (const body of ['invalid', 'exit', 'pipe'])
    assert.equal((await assess(ear, { body })).status, 503);
  assert.deepEqual(await assess(ear), {
    status: 200,
    data: { pronunciation: { band: 'unclear', reason: 'noise' } },
  });
  assert.equal(started.length, 4);
});

test('the longest allowed Polish reference and the last word can be scored', async (t) => {
  const words = Array(50).fill('żółć').join(' ') + 'ę'.repeat(71);
  assert.equal(words.length, 320);
  const { launch } = listener(() => ({ pronunciation: { band: 'close', word: 49 } }));
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  assert.equal((await assess(ear, { headers: reference(words) })).status, 200);
  const without = createEar({ installed: () => false, launch });
  assert.equal((await assess(without)).status, 404);
});

test('a pending comparison cannot fill the queue in front of ordinary dictation', async (t) => {
  const { launch, started } = listener((sound, child, words) =>
    words ? undefined : { text: sound }
  );
  const ear = createEar({ ...available, launch });
  t.after(ear.close);
  const a = assess(ear);
  await new Promise(setImmediate);
  const b = assess(ear);
  await new Promise(setImmediate);
  assert.equal((await contrast(ear, 'kasa')).status, 429);
  const answer = await send(ear, { body: 'next turn' });
  assert.equal(answer.data.text, 'next turn');
  started[0].stdout.write(JSON.stringify({ id: 1, pronunciation: { band: 'close' } }) + '\n');
  started[0].stdout.write(JSON.stringify({ id: 2, pronunciation: { band: 'close' } }) + '\n');
  assert.equal((await a).status, 200);
  assert.equal((await b).status, 429);
});
