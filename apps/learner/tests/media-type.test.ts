import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extensionFor } from '../src/media-type.ts';

test('downloaded clips keep an extension that matches their format', () => {
  assert.equal(extensionFor('audio/mp4'), '.m4a');
  assert.equal(extensionFor('audio/wav'), '.wav');
  assert.equal(extensionFor('image/png'), '.bin');
});
