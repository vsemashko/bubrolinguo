import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { recordTake, takeCount, type ReactionTakes } from '../src/reaction-takes.ts';

const base = new URL('../../../assets/mascots/pocket-pals/', import.meta.url);

test('successive answers rotate independently and repeated renders keep the same take', () => {
  let history: ReactionTakes = {};
  for (const [i, expected] of [0, 1, 2, 0].entries()) {
    const id = 'answer-' + i;
    history = recordTake(history, 'correct', 'learning', id);
    assert.equal(history.correct?.learning?.index, expected);
    assert.equal(recordTake(history, 'correct', 'learning', id), history);
    if (i === 0) history = recordTake(history, 'try_again', 'learning', 'mistake');
  }
  assert.equal(history.try_again?.learning?.index, 0);
  history = recordTake(history, 'try_again', 'learning', 'another-mistake');
  assert.equal(history.try_again?.learning?.index, 1);
});

test('switching slots preserves a pending take and sync does not advance completion', () => {
  let history = recordTake({}, 'lesson_complete', 'learning', 'first');
  history = recordTake(history, 'lesson_complete', 'practice', 'second');
  assert.equal(history.lesson_complete?.practice?.index, 1);
  assert.equal(recordTake(history, 'lesson_complete', 'learning', 'first'), history);
  assert.equal(history.lesson_complete?.learning?.index, 0);
  history = recordTake(history, 'lesson_complete', 'learning', 'third');
  assert.equal(history.lesson_complete?.learning?.index, 2);
});

test('all Teodor takes and stills fit the offline player and have smooth playback', () => {
  const file = (name: string) => readFileSync(new URL('studio/learner/' + name, base));
  const { grid, tile, durations } = JSON.parse(file('playback.json').toString());
  assert.equal(file('rest.png').readUInt32BE(16), 288);
  const reactions = ['welcome', 'correct', 'try_again', 'lesson_complete'];
  assert.deepEqual(Object.keys(durations).sort(), reactions.sort());
  for (const event of reactions) {
    assert.ok((grid * grid * 1000) / durations[event] >= 45);
    assert.ok(grid * tile <= 2048);
    assert.equal(file(event + '-still.png').readUInt32BE(16), 288);
    const images: Buffer[] = [];
    for (let index = 0; index < takeCount; index++) {
      const suffix = index === 0 ? '' : '-' + (index + 1);
      const data = file(event + suffix + '.png');
      assert.equal(data.readUInt32BE(16), grid * tile);
      assert.equal(data.readUInt32BE(20), grid * tile);
      assert.ok(images.every((other: Buffer) => !other.equals(data)));
      images.push(data);
    }
  }
});
