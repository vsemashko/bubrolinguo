import test from 'node:test';
import assert from 'node:assert/strict';
import { sessionStorageKey, slotForKind } from '../src/session-slots.ts';
const a = '00000000-0000-4000-8000-000000000001';
const b = '00000000-0000-4000-8000-000000000002';
test('existing learning keys stay readable while Practice has its own account key', () => {
  assert.equal(sessionStorageKey(a, 'learning'), a);
  assert.notEqual(sessionStorageKey(a, 'practice'), a);
  assert.notEqual(sessionStorageKey(a, 'practice'), sessionStorageKey(b, 'practice'));
  assert.notEqual(sessionStorageKey(a, 'practice'), sessionStorageKey(b, 'learning'));
});
test('practice cannot be routed to the ordinary lesson/word slot', () => {
  assert.equal(slotForKind('practice'), 'practice');
  for (const kind of ['lesson', 'words', 'assessment'] as const)
    assert.equal(slotForKind(kind), 'learning');
});
test('untrusted key-shaped identities cannot collide with another slot', () => {
  assert.throws(() => sessionStorageKey(a + ':practice', 'learning'));
  assert.throws(() => sessionStorageKey('', 'practice'));
});
