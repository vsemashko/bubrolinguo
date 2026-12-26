import test from 'node:test';
import assert from 'node:assert/strict';
import { initial } from '../src/concert/engine.ts';
import { share } from '../src/concert/share.web.ts';

const settled = () => new Promise((done) => setImmediate(done));

/** A browser on the page of the local server. */
function browser(hostname = '127.0.0.1', webdriver = false) {
  const kept = new Map([['course', JSON.stringify({ ...initial('ru'), completed: ['a'] })]]);
  const window = Object.assign(new EventTarget(), { location: { hostname } });
  const document = Object.assign(new EventTarget(), { hidden: false });
  const localStorage = {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => kept.set(key, value),
  };
  const sent: { known: string | null; profile?: { completed: string[] } }[] = [];
  const replies: object[] = [];
  const fetch = async (_: string, { body }: { body: Blob }) => {
    sent.push(JSON.parse(await body.text()));
    const reply = replies.shift();
    return new Response(reply ? JSON.stringify(reply) : null, { status: reply ? 200 : 204 });
  };
  Object.assign(globalThis, { window, document, localStorage, fetch });
  Object.defineProperty(globalThis, 'navigator', { value: { webdriver }, configurable: true });
  return { kept, window, document, sent, replies };
}
/** Reading a request takes several steps of the event loop. */
const rest = async () => {
  for (let i = 0; i < 10; i++) await settled();
};

test('it looks at the start and when the learner is back, but not all the time', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1_000_000 });
  const b = browser();
  b.replies.push({ rev: 'one' });
  const it = share('course', () => undefined);
  await rest();
  assert.deepEqual(b.sent[0].profile?.completed, ['a']);
  assert.equal(b.sent.length, 1);

  t.mock.timers.tick(3000);
  b.window.dispatchEvent(new Event('pointermove'));
  await rest();
  assert.equal(b.sent.length, 1);
  t.mock.timers.tick(60_000);
  await rest();
  assert.equal(b.sent.length, 1, 'a page that is left open keeps still');
  b.window.dispatchEvent(new Event('pointermove'));
  b.window.dispatchEvent(new Event('pointerdown'));
  await rest();
  assert.deepEqual(b.sent.slice(1), [{ known: 'one' }]);

  it.stop();
  t.mock.timers.tick(60_000);
  b.window.dispatchEvent(new Event('pointermove'));
  b.document.dispatchEvent(new Event('visibilitychange'));
  await rest();
  assert.equal(b.sent.length, 2);
});

test('an answer is sent soon, and at once when the page is put away', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1_000_000 });
  const b = browser();
  b.replies.push({ rev: 'one' }, { rev: 'two' }, { rev: 'three' });
  const it = share('course', () => undefined);
  await rest();
  const learn = (...completed: string[]) => {
    b.kept.set('course', JSON.stringify({ ...initial('ru'), completed }));
    it.changed();
  };
  learn('b', 'a');
  await rest();
  assert.equal(b.sent.length, 1);
  t.mock.timers.tick(1000);
  await rest();
  assert.deepEqual(b.sent[1].profile?.completed, ['b', 'a']);

  learn('c', 'b', 'a');
  b.document.hidden = true;
  b.document.dispatchEvent(new Event('visibilitychange'));
  await rest();
  assert.deepEqual(b.sent[2].profile?.completed, ['c', 'b', 'a']);
  b.document.dispatchEvent(new Event('visibilitychange'));
  await rest();
  assert.equal(b.sent.length, 3);
  it.stop();
});

test('news from another device reach the page', async () => {
  const b = browser('mac.tail1234.ts.net');
  b.replies.push({ rev: 'x', profile: { ...initial('ru'), completed: ['b'] } }, { rev: 'y' });
  const news: string[] = [];
  const it = share('course', (_, to) => news.push(to));
  await rest();
  assert.deepEqual(JSON.parse(news[0]).completed, ['a', 'b']);
  assert.equal(news.length, 1);
  assert.deepEqual(b.sent[1].profile?.completed, ['a', 'b']);
  it.stop();
});

test('another site and an automated browser send nothing', async () => {
  for (const [host, automated] of [
    ['example.com', false],
    ['127.0.0.1', true],
  ] as const) {
    const b = browser(host, automated);
    const it = share('course', () => undefined);
    it.changed();
    await rest();
    b.window.dispatchEvent(new Event('focus'));
    await rest();
    assert.equal(b.sent.length, 0, host);
    it.stop();
  }
});
