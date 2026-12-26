import assert from 'node:assert/strict';
import test from 'node:test';
import { ownServer } from '../src/concert/own-server.ts';

test('the AI check is offered on this computer and in the tailnet, not elsewhere', () => {
  for (const host of ['localhost', '127.0.0.1', '[::1]', 'mac.tail1234.ts.net'])
    assert.equal(ownServer(host), true, host);
  for (const host of ['example.com', 'ts.net.example.com', 'fakets.net', '192.168.1.5'])
    assert.equal(ownServer(host), false, host);
});
