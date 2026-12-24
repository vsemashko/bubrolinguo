import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectWords, validateWords } from './word-audio.mjs';

test('cover tile forms, generated banks, branches and glossary phrases once', () => {
  const words = collectWords();
  for (const key of ['próba', 'umówmy się', 'szóstej', 'tak', 'wpół', 'plecak', 'znajduje się'])
    assert.ok(words.includes(key), key);
  assert.equal(validateWords(), new Set(words).size);
  assert.deepEqual(
    collectWords([
      {
        tasks: [
          { kind: 'choice', options: ['Tak', 'Tak.'], branch: { override: { options: ['Nie'] } } },
        ],
      },
    ]),
    ['nie', 'tak']
  );
});

test('reject missing entries and missing or damaged audio', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'concert-words-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const index = JSON.parse(
    readFileSync(new URL('../public/word-audio/index.json', import.meta.url))
  );
  const url = index['próba'];
  writeFileSync(join(dir, 'index.json'), JSON.stringify({ próba: url }));
  assert.throws(() => validateWords(['środa'], dir), /Missing word/);
  assert.throws(() => validateWords(['próba'], dir), /Missing file/);
  const bytes = readFileSync(new URL('../public' + url, import.meta.url));
  bytes[bytes.length - 1] ^= 1;
  writeFileSync(join(dir, url.split('/').pop()), bytes);
  assert.throws(() => validateWords(['próba'], dir), /checksum/);
});
