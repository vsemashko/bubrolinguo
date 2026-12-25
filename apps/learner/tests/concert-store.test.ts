import test from 'node:test';
import assert from 'node:assert/strict';
import { load, onSaved, save } from '../src/concert/store.web.ts';

test('a tab hears what another one has saved, and looks for it when it wakes up', () => {
  const kept = new Map<string, string>();
  const window = new EventTarget();
  const document = Object.assign(new EventTarget(), { hidden: false });
  const localStorage = {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => kept.set(key, value),
  };
  Object.assign(globalThis, { window, document, localStorage });
  const news: string[] = [];
  const stop = onSaved('course', (value) => news.push(value));
  const tell = (key: string, newValue: string | null) =>
    window.dispatchEvent(Object.assign(new Event('storage'), { key, newValue }));

  tell('course', 'one');
  tell('something else', 'x');
  tell('course', null);
  assert.deepEqual(news, ['one']);

  // A sleeping tab on a phone is told nothing.
  save('course', 'two');
  assert.equal(load('course'), 'two');
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.deepEqual(news, ['one']);
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.deepEqual(news, ['one', 'two']);

  stop();
  tell('course', 'three');
  document.dispatchEvent(new Event('visibilitychange'));
  assert.deepEqual(news, ['one', 'two']);
});
