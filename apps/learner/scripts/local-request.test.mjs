import test from 'node:test';
import assert from 'node:assert/strict';
import { createOwner, sameOrigin } from './local-request.mjs';

const here = { remoteAddress: '127.0.0.1', localAddress: '127.0.0.1', localPort: 8086 };
const own = { host: '127.0.0.1:8086', origin: 'http://127.0.0.1:8086' };
/** What `tailscale serve` hands over for a page that was opened on a phone. */
const tailnet = {
  host: 'mac.tail1234.ts.net:8086',
  origin: 'https://mac.tail1234.ts.net:8086',
  'x-forwarded-for': '100.64.0.2',
  'x-forwarded-proto': 'https',
  'tailscale-user-login': 'learner@example.com',
  'sec-fetch-site': 'same-origin',
};
const asked = (headers, owner, socket = here) => sameOrigin({ headers, socket, owner });

test('a page on this computer may call the server, with or without Tailscale', () => {
  assert.equal(asked(own), true);
  assert.equal(asked(own, 'learner@example.com'), true);
  assert.equal(asked({ ...own, 'x-forwarded-for': '10.0.0.1' }), false);
  assert.equal(asked({ ...own, origin: 'https://example.invalid' }), false);
});

test('the owner may call it from another device in the tailnet', () => {
  assert.equal(asked(tailnet, 'learner@example.com'), true);
  const plain = { ...tailnet, host: 'mac.tail1234.ts.net', origin: 'https://mac.tail1234.ts.net' };
  assert.equal(asked(plain, 'learner@example.com'), true);
});

test('nobody else in the tailnet may', () => {
  assert.equal(asked(tailnet, undefined), false);
  assert.equal(asked(tailnet, 'other@example.com'), false);
  // A tagged device and the open internet come without a name.
  const { 'tailscale-user-login': _, ...nameless } = tailnet;
  assert.equal(asked(nameless, undefined), false);
  assert.equal(asked(nameless, 'learner@example.com'), false);
});

test('another site or another address in the owner’s browser may not', () => {
  const me = 'learner@example.com';
  assert.equal(asked({ ...tailnet, origin: 'https://example.invalid' }, me), false);
  assert.equal(asked({ ...tailnet, origin: 'http://mac.tail1234.ts.net:8086' }, me), false);
  assert.equal(asked({ ...tailnet, 'sec-fetch-site': 'cross-site' }, me), false);
  const elsewhere = { host: 'ts.net.example.invalid', origin: 'https://ts.net.example.invalid' };
  assert.equal(asked({ ...tailnet, ...elsewhere }, me), false);
  assert.equal(asked(tailnet, me, { ...here, remoteAddress: '192.168.1.5' }), false);
});

test('Tailscale is asked for the owner once, and again when it was not running', async () => {
  const answers = [Error('not running'), 'learner@example.com', 'other@example.com'];
  const owner = createOwner(async () => {
    const next = answers.shift();
    if (next instanceof Error) throw next;
    return next;
  });
  assert.equal(await owner(), undefined);
  assert.equal(await owner(), 'learner@example.com');
  assert.equal(await owner(), 'learner@example.com');
});
