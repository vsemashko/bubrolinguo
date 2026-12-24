import test from 'node:test';
import assert from 'node:assert/strict';
import { dropIndex, moveTo } from '../src/concert/reorder.ts';

// Two rows of tiles, as they stand while another one is being dragged.
const row = (y: number, ...widths: number[]) => {
  let x = 0;
  return widths.map((width) => {
    const box = { x, y, width, height: 46 };
    x += width + 8;
    return box;
  });
};
const boxes = [...row(100, 60, 100, 40), ...row(154, 80, 80)];

test('a tile lands before the first one whose middle it has not passed', () => {
  assert.equal(dropIndex(boxes, -20, 120), 0);
  assert.equal(dropIndex(boxes, 29, 120), 0);
  assert.equal(dropIndex(boxes, 31, 120), 1);
  assert.equal(dropIndex(boxes, 130, 120), 2);
  assert.equal(dropIndex(boxes, 500, 120), 3, 'the end of the first row');
});

test('the row under the pointer decides, and anything below it is the end', () => {
  assert.equal(dropIndex(boxes, -20, 177), 3);
  assert.equal(dropIndex(boxes, 100, 177), 4);
  assert.equal(dropIndex(boxes, -20, 400), 5);
  assert.equal(dropIndex(boxes, 500, 20), 0);
  assert.equal(dropIndex([], 10, 10), 0);
});

test('a moved tile keeps the others in order', () => {
  assert.deepEqual(moveTo([4, 2, 7, 1], 1, 0), [1, 4, 2, 7]);
  assert.deepEqual(moveTo([4, 2, 7, 1], 4, 2), [2, 7, 4, 1]);
  assert.deepEqual(moveTo([4, 2, 7, 1], 2, 9), [4, 7, 1, 2]);
  const same = [4, 2, 7];
  assert.equal(moveTo(same, 2, 1), same, 'nothing changes, so nothing is drawn again');
});
