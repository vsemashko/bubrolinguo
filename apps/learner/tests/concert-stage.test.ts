import test from 'node:test';
import assert from 'node:assert/strict';
import {
  across,
  isLow,
  isWide,
  ROOM,
  standing,
  sunken,
} from '../src/concert/finish/stage-frame.ts';
import {
  amplifier,
  back,
  desk,
  drape,
  drum,
  glow,
  head,
  panel,
  seal,
  seated,
  seats,
  sign,
  ticket,
  valance,
} from '../src/concert/finish/stage-art.ts';
import { actors, type Actor } from '../src/concert/schema.ts';

const stages = [
  { width: 390, height: 300 },
  { width: 390, height: 470 },
  { width: 360, height: 270 },
  { width: 760, height: 380 },
  { width: 1000, height: 520 },
  { width: 1440, height: 560 },
];
type Spot = ReturnType<typeof standing>[number];
/** The feet of a figure are a little above the lower edge of its drawing. */
const feet = ({ bottom, size }: Spot) => bottom + (size * 35) / 540;
const middle = ({ left, size }: Spot) => left + (size * 250) / 540;
/** The face with its ears and its snout: the middle of it, and half of its width and height. */
const face = (spot: Spot) => ({
  x: middle(spot),
  y: feet(spot) + spot.size * 0.66,
  across: spot.size * 0.25,
  up: spot.size * 0.16,
});

test('everybody finds a place on every stage, the first one in front', () => {
  for (const stage of stages)
    for (const count of [1, 2, 3, 4]) {
      const where = `${count} on ${stage.width} × ${stage.height}`;
      const spots = standing(stage, count, { covered: 24, above: 40 });
      assert.equal(spots.length, count);
      for (const spot of spots) {
        const { size } = spot;
        const narrow = Math.min(stage.width, stage.height);
        assert(size <= spots[0].size && size > narrow * 0.38, where + ': somebody is a dwarf');
        assert(middle(spot) - size * 0.19 >= -1, where + ': somebody is cut off');
        assert(middle(spot) + size * 0.19 <= stage.width + 1, where + ': somebody is cut off');
        assert(feet(spot) > 24, where + ': somebody stands behind the sheet');
        assert(
          feet(spot) + size * 0.94 <= stage.height - 40 + size * 0.03,
          where + ': a head hits the curtain'
        );
      }
      const sides = spots.map(middle).sort((a, b) => a - b);
      for (let i = 1; i < count; i++)
        assert(sides[i] - sides[i - 1] > spots[0].size * 0.2, where + ': somebody hides');
    }
});

test('nobody’s snout is in another face', () => {
  for (const stage of [...stages, { width: 390, height: 545 }, { width: 430, height: 660 }])
    for (const count of [2, 3, 4]) {
      const faces = standing(stage, count).map(face);
      for (const [i, a] of faces.entries())
        for (const b of faces.slice(i + 1)) {
          // How much of the smaller face is behind the other one, across and up.
          const x = (a.across + b.across - Math.abs(a.x - b.x)) / (2 * b.across);
          const y = (a.up + b.up - Math.abs(a.y - b.y)) / (2 * b.up);
          assert(
            x < 0.1 || y < 0.35,
            `${count} on ${stage.width} × ${stage.height}: ${x.toFixed(2)}, ${y.toFixed(2)}`
          );
        }
    }
});

test('the first of three can throw up the arms without a paw in somebody’s face', () => {
  for (const stage of [{ width: 390, height: 480 }, { width: 360, height: 420 }, ...stages]) {
    const [first, ...others] = standing(stage, 3, { covered: 38, above: 100 });
    for (const other of others) {
      const room = Math.abs(middle(other) - middle(first)) - other.size * 0.2;
      assert(room >= first.size * 0.36, stage.width + ' × ' + stage.height + ': ' + room);
    }
  }
});

test('four stand in a line on a laptop, and two of them on drums on a phone', () => {
  const drums = (width: number, height: number, count = 4) =>
    standing({ width, height }, count, { covered: 58 }).filter((spot) => spot.lift > 0).length;
  assert.equal(drums(900, 520), 0);
  assert.equal(drums(1000, 600), 0);
  assert.equal(drums(1440, 600), 0);
  assert.equal(drums(390, 545), 2);
  assert.equal(drums(768, 720), 2);
  assert.equal(drums(390, 545, 3), 0);
});

test('three do not jump to another size while a window gets wider', () => {
  const size = (width: number) => standing({ width, height: 820 }, 3)[0].size;
  for (let width = 320; width < 1100; width += 10)
    assert(Math.abs(size(width + 10) - size(width)) <= 7, width + ': ' + size(width));
});

test('the result is beside the stage on a laptop, and under it on a phone', () => {
  const windows = [
    [390, 780, false, false],
    [820, 1100, false, false],
    [1000, 820, true, false],
    [1440, 900, true, false],
    [1280, 650, true, true],
    [780, 360, true, true],
  ] as const;
  for (const [width, height, wide, low] of windows) {
    assert.equal(isWide({ width, height }), wide, width + ' × ' + height);
    assert.equal(isLow({ width, height }), low, width + ' × ' + height);
  }
});

test('there is the same gap between any two in a line', () => {
  for (const [width, covered] of [
    [1000, 78],
    [1440, 78],
  ]) {
    const line = standing({ width, height: 560 }, 4, { covered }).sort((a, b) => a.left - b.left);
    const gaps = line
      .slice(1)
      .map((spot, i) => middle(spot) - middle(line[i]) - 0.24 * (spot.size + line[i].size));
    assert(Math.max(...gaps) - Math.min(...gaps) < 3, gaps.join(' '));
    // Nobody's mane is in front of somebody's eye.
    assert(Math.min(...gaps) > line[1].size * 0.06, gaps.join(' '));
  }
});

test('beside the stage there is always room for the ticket', () => {
  for (const width of [568, 667, 780, 844, 1000, 1440]) {
    const stage = across({ width, height: width / 2 });
    assert(width - stage >= 320, width + ': no room for the words');
    assert(stage <= width * 0.58 && stage > 240, width + ': the stage is ' + stage);
  }
});

test('they stand on the floor of the room, near its front, and look at each other', () => {
  for (const stage of stages)
    for (const covered of [0, 38]) {
      const side = Math.max(stage.width * ROOM.over, stage.height * ROOM.high);
      const line = (side * 140) / 900 - sunken(stage, covered);
      const spots = standing(stage, 3, { covered });
      for (const spot of spots) {
        assert(feet(spot) < line, stage.width + ': floats in the air');
        assert(feet(spot) < covered + 45, stage.width + ': stands far away');
      }
      assert.deepEqual(
        spots.map((s) => s.turned),
        [false, false, true]
      );
    }
});

test('the drawings are whole, and two of them can live on one page', () => {
  for (const draw of [
    ...[drape, panel, valance, seal, sign, glow, back, drum, amplifier],
    ...(Object.keys(actors) as Actor[]).map(head),
    (s: string) => seats(s, 1000),
    (s: string) => desk(s, 390),
    () => ticket(358, 80, 30, [184, 262]),
    () => ticket(358, 80, 30, []),
  ]) {
    const art = draw('x-');
    assert(!/NaN|undefined|Infinity/.test(art));
    for (const [, id] of art.matchAll(/ id="([^"]+)"/g)) assert(id.startsWith('x-'), id);
    for (const [, id] of art.matchAll(/url\(#([^)]+)\)/g)) assert(art.includes(`id="${id}"`), id);
  }
});

test('the hall seats everybody in the middle of the row', () => {
  assert.deepEqual(seated(3, 390), [195, 292, 98]);
  for (const x of seated(3, 390)) assert(x > 60 && x < 330);
});
