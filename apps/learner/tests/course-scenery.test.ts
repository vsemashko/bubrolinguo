import test from 'node:test';
import assert from 'node:assert/strict';
import * as brush from '../../../assets/scenery/brush.mjs';
import * as edges from '../../../assets/scenery/edge.mjs';
import * as ground from '../../../assets/scenery/land.mjs';
import * as roofs from '../../../assets/scenery/roofs.mjs';
import * as road from '../../../assets/scenery/road.mjs';
import * as sites from '../../../assets/scenery/site.mjs';
import * as towns from '../../../assets/scenery/town.mjs';
import { actors } from '../src/concert/schema.ts';
import { palette } from '../src/ui/palette.ts';

const files = [brush, edges, ground, roofs, road, sites, towns];
const css = files.map((file) => file.css).join('');
const hosts = Object.values(actors);
const spots = Array.from({ length: 5 }, (_, i) => ({ x: 40 + i * 60, y: 90 }));
const far = (['houses', 'grove', 'birches'] as const).map((name, i) => ({
  name,
  x: i * 90,
  y: 90,
}));
const hills = [
  { x: 180, y: 44, fall: 20 },
  { x: 60, y: 300, side: -1 as const },
];

/** Every drawing along the road, in one season. */
const drawings = (winter: boolean): Record<string, (scope: string) => string> => ({
  town: (scope) => towns.town(scope, 390, { winter }),
  post: (scope) => towns.post(scope, { winter }),
  cap: () => towns.cap,
  pool: (scope) => ground.pool(scope, { x: 90, y: 90, wide: 200, high: 190 }),
  edge: (scope) => edges.edge(spots, far, scope, { winter }),
  woods: (scope) => edges.woods(scope, 390, { winter }),
  site: (scope) => sites.site(scope, { winter }),
  foot: (scope) => roofs.foot(358, scope, { winter }),
  ...Object.fromEntries(
    hosts.flatMap((host) => [
      ['roof of ' + host, (scope: string) => roofs.roof(host, 358, scope, { winter })],
      ['valance of ' + host, () => roofs.valance(host, 390)],
      [
        'land of ' + host,
        (scope: string) =>
          ground.land(scope, {
            ...{ width: 390, height: 900, from: 16, to: 374 },
            ...{ hills, host, winter },
          }),
      ],
    ])
  ),
  ...Object.fromEntries(
    Object.keys(road.sizes).map((name) => [
      name,
      (scope: string) => road.thing(name, scope, { winter, hour: 17, minute: 42 }),
    ])
  ),
});
const all = [true, false].flatMap((winter) =>
  Object.entries(drawings(winter)).map(([name, art]) => ({
    name: `${name} in ${winter ? 'winter' : 'summer'}`,
    art: art('here-'),
  }))
);
const found = (text: string, what: RegExp) => [...text.matchAll(what)].map(([, one]) => one);

test('every drawing along the road is whole', () => {
  for (const { name, art } of all) {
    assert(!/NaN|undefined|Infinity|null/.test(art), name);
    const ids = found(art, /\bid="([^"]+)"/g);
    // Several drawings live on one page.
    for (const id of ids) assert(id.startsWith('here-'), `${name}: ${id}`);
    for (const id of found(art, /(?:url\(|href=")#([^)"]+)/g))
      assert(ids.includes(id), `${name}: nothing is called ${id}`);
  }
});

test('every colour of the scenery is known by day and in the evening', () => {
  const known = (dark: boolean) =>
    new Set([
      ...found(css, dark ? /(--[\w-]+):/g : /(?<=:root\{[^}]*)(--[\w-]+):/g),
      ...Object.keys(palette).map((name) => '--' + name),
    ]);
  for (const { name, art } of all)
    for (const color of found(art, /var\((--[\w-]+)\)/g))
      for (const dark of [false, true]) assert(known(dark).has(color), `${name}: ${color}`);
  const day = new Map(brush.paints(false));
  for (const [color, evening] of brush.paints(true)) {
    const light = (hex: string) =>
      [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0);
    assert(light(evening) < light(day.get(color)!), color + ' does not get darker');
  }
});

test('what moves in the scenery is described in its styles', () => {
  for (const { name, art } of all)
    for (const names of found(art, /class="([^"]+)"/g))
      for (const one of names.split(' ')) assert(css.includes('.' + one), `${name}: ${one}`);
});
