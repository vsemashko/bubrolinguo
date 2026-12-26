import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { Readable, PassThrough, Writable } from 'node:stream';
import { createReviewer, createTutor } from './concert-tutor.mjs';

const request = {
  lang: 'ru',
  actor: 'karolina',
  conversation: true,
  prompt: 'Pasuje ci środa?',
  goal: 'Confirm Wednesday.',
  sample: 'Środa mi pasuje.',
  answer: 'Tak, środa mi pasuje.',
  history: [{ question: 'Kiedy?', answer: 'W środę.' }],
};
const output = { verdict: 'correct', feedback: 'День согласован.', reply: 'Do zobaczenia!' };
const soon = () => AbortSignal.timeout(1000);
function fakeServer(options = {}) {
  const calls = [];
  const children = [];
  let turns = 0;
  function launch(bin, args, setup) {
    const child = new EventEmitter();
    children.push(child);
    calls.push({ bin, args, setup });
    child.stdout = new PassThrough();
    child.kill = () => {
      if (!child.killed) {
        child.killed = true;
        child.stdout.end();
        child.emit('close');
      }
    };
    const send = (obj) => child.stdout.write(JSON.stringify(obj) + '\n');
    child.stdin = new Writable({
      write(chunk, _, done) {
        const message = JSON.parse(chunk.toString());
        calls.push(message);
        const { id, method } = message;
        if (method === 'initialize' && !options.silent) send({ id, result: {} });
        if (method === 'account/read')
          send({ id, result: { account: { type: options.auth ?? 'chatgpt' } } });
        if (method === 'account/rateLimits/read')
          send({
            id,
            result: { ordinaryUsageAllowed: !options.exhausted && !(turns && options.runsOut) },
          });
        if (method === 'thread/start')
          send({
            id,
            result: {
              thread: { id: 'thread', ephemeral: true },
              isolatedDynamicTools: !options.withTools,
              modelProvider: 'openai',
              approvalPolicy: 'never',
              sandbox: { type: 'readOnly', networkAccess: false },
            },
          });
        if (method === 'turn/start') {
          turns++;
          send({ id, result: { turn: { id: 'turn' } } });
          if (options.toolRequest) send({ id: 42, method: 'item/tool/call', params: {} });
          if (options.stall) {
            done();
            return;
          }
          const params = { threadId: 'thread', turnId: 'turn' };
          send({
            method: 'item/completed',
            params: {
              ...params,
              item: { type: 'agentMessage', phase: 'commentary', text: 'not the result' },
            },
          });
          send({
            method: 'item/completed',
            params: {
              ...params,
              item: {
                type: 'agentMessage',
                phase: 'final_answer',
                text: JSON.stringify(options.output ?? output),
              },
            },
          });
          send({
            method: 'turn/completed',
            params: {
              ...params,
              turn: { id: options.turn ?? 'turn', status: 'completed', items: [] },
            },
          });
        }
        done();
      },
    });
    return child;
  }
  return { launch, calls, children };
}

test('asks only an isolated ChatGPT subscription thread for a bounded, structured answer', async () => {
  const { launch, calls } = fakeServer();
  const reviewer = createReviewer(launch);
  assert.deepEqual(await reviewer.review(request, soon()), output);
  const [{ bin, args, setup }, ...messages] = calls;
  assert.equal(bin, 'codex');
  assert.equal(args[args.indexOf('--forced-login-method') + 1], 'chatgpt');
  assert.equal(setup.shell, false);
  assert.ok(!('OPENAI_API_KEY' in setup.env));
  assert.notEqual(setup.cwd, process.cwd());
  assert.deepEqual(
    messages.slice(0, 6).map((x) => x.method),
    [
      'initialize',
      'initialized',
      'account/read',
      'account/rateLimits/read',
      'thread/start',
      'turn/start',
    ]
  );
  const thread = messages[4].params;
  assert.equal(thread.ephemeral, true);
  assert.equal(thread.isolatedDynamicTools, true);
  assert.deepEqual(thread.dynamicTools, []);
  assert.deepEqual(thread.environments, []);
  assert.equal(thread.sandbox, 'read-only');
  assert.equal(thread.allowProviderModelFallback, false);
  assert.match(thread.developerInstructions, /Russian/);
  const turn = messages[5].params;
  assert.equal(turn.outputSchema.additionalProperties, false);
  assert.deepEqual(turn.outputSchema.required, ['verdict', 'feedback', 'reply']);
  assert.deepEqual(JSON.parse(turn.input[0].text), request);
  reviewer.close();
});

test('in a call the reply leads to the next line, which is fixed', async () => {
  const next = 'To o której się widzimy?';
  const { launch, calls } = fakeServer();
  const reviewer = createReviewer(launch);
  await reviewer.review({ ...request, next }, soon());
  await reviewer.review(request, soon());
  const [call, chat] = calls
    .filter((x) => x.method === 'thread/start')
    .map((x) => x.params.developerInstructions);
  assert.match(call, /"next"/);
  assert.match(call, /one short sentence/);
  assert.match(call, /not repeat it.*not answer it/);
  assert.doesNotMatch(call, /missing, ask/, 'a question of its own would hang in the air');
  assert.match(chat, /missing, ask/);
  // Nobody has told the character whether it speaks with a man or a woman.
  for (const reply of [call, chat]) assert.match(reply, /«powiedziałeś».*«pan» nor «pani»/);
  assert.doesNotMatch(chat, /"next"/);
  // The line is exercise data like the rest, so it never gets into the instructions.
  assert(!call.includes(next));
  const [turn] = calls.filter((x) => x.method === 'turn/start');
  assert.equal(JSON.parse(turn.params.input[0].text).next, next);
  assert.deepEqual(turn.params.outputSchema.required, ['verdict', 'feedback', 'reply']);
  reviewer.close();
});

test('answers share one warm process but never a thread', async () => {
  const { launch, calls, children } = fakeServer();
  const reviewer = createReviewer(launch);
  await reviewer.warm();
  assert(!calls.some((x) => x.method === 'thread/start'));
  await reviewer.review(request, soon());
  await reviewer.review(request, soon());
  assert.equal(children.length, 1);
  assert.equal(calls.filter((x) => x.method === 'initialize').length, 1);
  assert.equal(calls.filter((x) => x.method === 'thread/start').length, 2);
  reviewer.close();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(children[0].killed, true);
  assert.deepEqual(await reviewer.review(request, soon()), output);
  assert.equal(children.length, 2);
  reviewer.close();
});

test('a process that died in between is replaced without failing the answer', async () => {
  const { launch, children } = fakeServer();
  const reviewer = createReviewer(launch);
  await reviewer.review(request, soon());
  children[0].kill();
  assert.deepEqual(await reviewer.review(request, soon()), output);
  assert.equal(children.length, 2);
  reviewer.close();
});

test('stops when the quota runs out between two answers', async () => {
  const { launch, calls } = fakeServer({ runsOut: true });
  const reviewer = createReviewer(launch);
  await reviewer.review(request, soon());
  await new Promise((resolve) => setImmediate(resolve));
  await assert.rejects(reviewer.review(request, soon()));
  assert.equal(calls.filter((x) => x.method === 'turn/start').length, 1);
});

test('allows a retry verdict without dialogue for written exercises', async () => {
  const result = { verdict: 'retry', feedback: 'Clarify which day.' };
  const { launch, calls } = fakeServer({ output: result });
  const reviewer = createReviewer(launch);
  assert.deepEqual(
    await reviewer.review({ ...request, conversation: false, lang: 'en' }, soon()),
    result
  );
  assert.deepEqual(calls.find((x) => x.method === 'turn/start').params.outputSchema.required, [
    'verdict',
    'feedback',
  ]);
  reviewer.close();
});

test('coaching chooses one point for the same draft while preserving semantic grading', async (t) => {
  const focuses = ['meaning', 'grammar', 'naturalness', 'register'];
  for (const focus of focuses) {
    const conversation = focus === 'meaning';
    const result = conversation
      ? { verdict: 'retry', feedback: 'Добавь день встречи.', reply: 'A w jaki dzień?', focus }
      : { verdict: 'correct', feedback: 'A polite way to confirm a day.', focus };
    const { launch, calls } = fakeServer({ output: result });
    const reviewer = createReviewer(launch);
    t.after(() => reviewer.close());
    const data = {
      ...request,
      conversation,
      lang: conversation ? 'ru' : 'en',
      coaching: true,
    };
    assert.deepEqual(await reviewer.review(data, soon()), result);
    const { developerInstructions: prompt } = calls.find((x) => x.method === 'thread/start').params;
    assert.match(prompt, conversation ? /Russian/ : /English/);
    assert.match(prompt, /verdict is about meaning/);
    assert.match(prompt, /Do not infer pronunciation/);
    assert.match(prompt, /same draft/);
    assert.match(prompt, /one most useful/);
    if (conversation) assert.match(prompt, /missing, ask/);
    const { outputSchema, input } = calls.find((x) => x.method === 'turn/start').params;
    assert.deepEqual(JSON.parse(input[0].text), data);
    assert.deepEqual(outputSchema.properties.focus, { type: 'string', enum: focuses });
    assert.deepEqual(outputSchema.required.toSorted(), Object.keys(result).toSorted());
    assert.equal(outputSchema.additionalProperties, false);
  }
});

test('a coaching answer needs exactly one known focus and the expected dialogue fields', async () => {
  for (const result of [
    output,
    { ...output, focus: 'pronunciation' },
    { ...output, focus: ['grammar', 'register'] },
    { ...output, focus: null },
    { ...output, focus: 'grammar', reply: '' },
    { ...output, focus: 'grammar', replacement: 'Środa mi pasuje.' },
  ]) {
    const { launch } = fakeServer({ output: result });
    await assert.rejects(createReviewer(launch).review({ ...request, coaching: true }, soon()));
  }
  const { launch } = fakeServer({ output: { ...output, focus: 'grammar' } });
  await assert.rejects(createReviewer(launch).review(request, soon()));
});

test('refuses other billing, exhausted quota or missing isolation before sending exercise data', async () => {
  for (const options of [{ auth: 'apiKey' }, { exhausted: true }, { withTools: true }]) {
    const { launch, calls, children } = fakeServer(options);
    await assert.rejects(createReviewer(launch).review(request, soon()));
    assert.equal(
      calls.some((x) => x.method === 'turn/start'),
      false
    );
    assert.equal(children[0].killed, true);
  }
});

test('discards mismatched turns, unexpected tools and malformed output', async () => {
  for (const options of [
    { turn: 'stale' },
    { toolRequest: true },
    { output: { ...output, verdict: 'pass' } },
    { output: { ...output, reply: '' } },
    { output: { ...output, extra: true } },
  ]) {
    const { launch, children } = fakeServer(options);
    await assert.rejects(createReviewer(launch).review(request, soon()));
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(children[0].killed, true);
  }
});

test('a process that never greets is stopped with the question', async () => {
  const { launch, children } = fakeServer({ silent: true });
  const reviewer = createReviewer(launch);
  for (let i = 0; i < 2; i++)
    await assert.rejects(reviewer.review(request, AbortSignal.timeout(20)));
  assert.equal(children.length, 2);
  assert(
    children.every((child) => child.killed),
    'none of them is left behind'
  );
  void reviewer.warm().catch(() => undefined);
  reviewer.close();
  assert.equal(children[2].killed, true);
});

test('cancellation stops the running process', async () => {
  const { launch, children } = fakeServer({ stall: true });
  const controller = new AbortController();
  const result = createReviewer(launch).review(request, controller.signal);
  await new Promise((resolve) => setTimeout(resolve, 20));
  controller.abort();
  await assert.rejects(result);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(children[0].killed, true);
});

async function post(
  handler,
  payload = request,
  headers = {},
  peer = '127.0.0.1',
  url = '/concert/tutor'
) {
  const req = Readable.from([Buffer.from(JSON.stringify(payload))]);
  req.method = 'POST';
  req.url = url;
  req.headers = {
    host: '127.0.0.1:8086',
    origin: 'http://127.0.0.1:8086',
    'content-type': 'application/json',
    ...headers,
  };
  req.socket = { remoteAddress: peer, localAddress: '127.0.0.1', localPort: 8086 };
  const res = new EventEmitter();
  res.writeHead = (status, headers) => {
    res.status = status;
    res.headers = headers;
  };
  res.end = (body) => {
    res.body = JSON.parse(body);
  };
  await handler(req, res);
  return res;
}

test('local HTTP boundary validates both origin and body before dispatch', async () => {
  let warmed = 0;
  const handler = createTutor({
    review: async () => output,
    warm: async () => void warmed++,
  });
  const ok = await post(handler);
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.body, output);
  assert.equal(ok.headers['Cache-Control'], 'no-store');
  assert.equal((await post(handler, request, { origin: undefined })).status, 403);
  assert.equal((await post(handler, request, { origin: 'https://example.invalid' })).status, 403);
  assert.equal(
    (await post(handler, request, { origin: 'http://example.invalid', host: 'example.invalid' }))
      .status,
    403
  );
  assert.equal((await post(handler, request, {}, '10.0.0.2')).status, 403);
  assert.equal((await post(handler, {}, {}, '10.0.0.2', '/concert/tutor/warm')).status, 403);
  assert.equal(warmed, 0);
  assert.equal((await post(handler, {}, {}, '127.0.0.1', '/concert/tutor/warm')).status, 202);
  assert.equal(warmed, 1);
  assert.equal((await post(handler, request, { 'content-type': 'text/plain' })).status, 415);
  assert.equal((await post(handler, { ...request, answer: 'a'.repeat(25000) })).status, 413);
  for (const data of [
    { actor: 'constructor' },
    { answer: '' },
    { lang: 'pl' },
    { history: [{ answer: 'abc' }] },
    { model: 'other' },
    { sample: null },
    { next: '' },
    { next: null },
    { next: ['Pa!'] },
    { next: 'a'.repeat(2001) },
    { coaching: false },
    { coaching: 'true' },
    { coaching: null },
    { coaching: true, next: 'Pa!' },
  ]) {
    assert.equal((await post(handler, { ...request, ...data })).status, 400);
  }
  assert.equal((await post(handler, { ...request, next: 'Pa!' })).status, 200);
});

test('the local endpoint passes through opted-in response coaching for text and dialogue', async () => {
  for (const conversation of [false, true]) {
    const data = { ...request, conversation, coaching: true };
    const result = { ...output, focus: 'naturalness' };
    if (!conversation) delete result.reply;
    const handler = createTutor({
      review: async (received) => {
        assert.deepEqual(received, data);
        return result;
      },
    });
    const res = await post(handler, data);
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, result);
  }
});

test('rate limits across tabs, releases after completion and exposes no raw provider errors', async () => {
  const pending = Promise.withResolvers();
  const started = Promise.withResolvers();
  const handler = createTutor({
    review: () => {
      started.resolve();
      return pending.promise;
    },
  });
  const first = post(handler);
  await started.promise;
  assert.equal((await post(handler)).status, 429);
  pending.resolve(output);
  assert.equal((await first).status, 200);
  for (let n = 0; n < 11; n++) assert.equal((await post(handler)).status, 200);
  assert.equal((await post(handler)).status, 429);
  const bad = await post(
    createTutor({
      review: async () => {
        throw Error('private data');
      },
    })
  );
  assert.equal(bad.status, 503);
  assert.deepEqual(bad.body, { error: 'unavailable' });
});
