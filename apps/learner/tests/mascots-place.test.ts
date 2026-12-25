import test from 'node:test';
import assert from 'node:assert/strict';
import { places } from '../../../assets/mascots/places/index.mjs';
import { placeIds } from '../src/mascots/sets.ts';
import { plainRoom } from '../src/mascots/plain-room.ts';

const room = plainRoom('#f6dcc4');

test('every character and every story has a place, or a plain room until it is drawn', () => {
  for (const id of placeIds) {
    const { draw } = places[id] ?? room;
    for (const night of [false, true]) {
      const svg = draw(0, 'here', { night });
      assert.match(svg, /^<[a-zA-Z]/, id);
      for (const [, name] of svg.matchAll(/ id="([^"]+)"/g)) assert.match(name, /^here/, id);
    }
  }
});

test('every room is also drawn for a wide stage', () => {
  for (const id of placeIds) {
    const { wide, draw } = places[id]!;
    assert(wide, id);
    const [square, broad] = [false, true].map((w) => draw(0, 'here', { wide: w }));
    assert.notEqual(square, broad, id);
    for (const t of [0, 0.3, 0.7])
      for (const night of [false, true]) {
        const svg = draw(t, 'here', { night, wide: true });
        assert.doesNotMatch(svg, /NaN|undefined|Infinity/, id);
        for (const [, name] of svg.matchAll(/ id="([^"]+)"/g)) assert.match(name, /^here/, id);
      }
  }
});

test('in the evening the plain room is darker, and it draws nothing that is not a colour', () => {
  const [day, night] = [false, true].map((on) => room.draw(0, 'a', { night: on }));
  assert.notEqual(day, night);
  assert.equal(room.draw(0.5, 'a'), day, 'nothing moves in it');
  for (const [, color] of (day + night).matchAll(/(?:stop-color|fill)="([^"]+)"/g))
    assert.match(color, /^(#[0-9a-f]{6}|url\(#a-[a-z]+\))$/);
});
