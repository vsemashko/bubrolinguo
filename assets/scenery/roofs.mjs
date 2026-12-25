// The roof over the window of a unit, with something on it that tells who lives below. It is as wide
// as the house and a little more. The ridge is at 0, the eaves at 44, and what stands on it goes up.
import { box, brush, disc, shades } from './brush.mjs';

const range = (count) => Array.from({ length: count }, (_, i) => i);
/** Who has which tiles. The colour goes through the whole unit. */
const tiles = {
  'wydra-karolina': 'tealTile',
  'teodor-mostowski': 'slateTile',
  'pan-rudek': 'amberTile',
  'dzejson-kabanos': 'brickTile',
  'profesor-zubrowski': 'mossTile',
  szarlotka: 'roseTile',
  bociana: 'plumTile',
};
export const tileOf = (host) => tiles[host] ?? 'brickTile';

const smoke = (b, x, y) =>
  range(3)
    .map((i) =>
      b
        .alive('smoke', x, y, b.fill(disc(x, y, 7), 'var(--lip)'))
        .replace('style="', `style="animation-delay:${-i * 1.6}s;`)
    )
    .join('');
const chimney = (b, x, tile, high = 30) =>
  b.solid(box(x - 11, 8 - high, 22, high + 14, 2), tile, 5) +
  b.solid(box(x - 14, 2 - high, 28, 9, 3), 'cream', 2);

/** What stands on the roof of each of them, around x = 0. */
const signs = {
  // A mast that is on the air.
  'wydra-karolina': (b) =>
    b.line('M-9 16L0-30L9 16M-5.6-2H5.6M-3-16H3', 'iron', 3.4) +
    b.line(
      'M-10-38a12 12 0 0 1 0-15M10-38a12 12 0 0 0 0-15M-16-33a20 20 0 0 1 0-25M16-33a20 20 0 0 0 0-25',
      'coral',
      3
    ) +
    b.alive(
      'blink',
      0,
      -45,
      b.glow(0, -45, 16, '#ff8f78', 0.8) +
        b.solid(disc(0, -45, 5.4), 'red', 1.6) +
        b.lit(b.glow(0, -45, 26, '#ff6a52', 0.7) + b.fill(disc(0, -45, 5), '#ffa08c'))
    ),
  // Straight, as it should be, and a crane for what is still missing.
  'teodor-mostowski': (b) =>
    b.line('M0 16V-44M-26-38H22M0-52L-22-38M0-52L18-38M-18-38V-24', 'gold', 4) +
    b.solid(box(-26, -24, 16, 10, 2), '#dd8260', 2),
  // A cat looks where the wind comes from.
  'pan-rudek': (b) =>
    b.line('M0 14V-28M-20-20H16', 'iron', 3) +
    b.fill('M15-26L26-20L15-14Z', 'iron') +
    b.line('M-18-40C-27-41-30-51-24-58', 'orange', 5) +
    b.solid(
      box(-21, -47, 34, 15, 7.4) +
        [-19, -11.5, 1, 8].map((x) => box(x, -37, 5, 10, 2.3)).join('') +
        disc(15.5, -49, 9, 8.2) +
        'M8-52L8.6-63L16-57ZM15.6-57L23-63L23.6-52Z',
      'orange',
      3
    ) +
    b.line('M-12-46.4V-42M-5-46.6V-41.6M2-46.4V-42', 'wood', 2.4) +
    b.line('M12.4-49.4Q14-47.6 15.6-49.4M19-49.4Q20.4-47.8 22-49.4', '#33202a', 1.6),
  'dzejson-kabanos': (b) =>
    b.line('M0 14V-30', 'iron', 4) +
    b.at(
      0,
      -32,
      b.solid(box(-13, -3, 26, 6, 2), 'steel', 1.6) +
        b.solid(box(-23, -13, 11, 26, 4) + box(12, -13, 11, 26, 4), 'iron', 3) +
        b.solid(box(-30, -8, 8, 16, 3) + box(22, -8, 8, 16, 3), 'red', 2),
      { angle: -9 }
    ),
  // He watches the stars from here.
  'profesor-zubrowski': (b) =>
    b.solid('M-24 14V-2A24 24 0 0 1 24-2V14Z', 'steel', 5) +
    b.fill('M-3-25H8L10 6H-1Z', '#474f73') +
    b.at(
      4,
      -18,
      b.solid(box(-6, -36, 13, 34, 3), 'gold', 3) + b.solid(box(-8, -42, 17, 9, 3), 'iron', 2),
      { angle: 38 }
    ),
  szarlotka: (b) => smoke(b, 0, -28) + chimney(b, 0, 'roseTile'),
  bociana: (b) =>
    b.line('M0 14V-20', 'iron', 3.4) +
    b.solid(
      'M-14-20C-14-24-6-24-6-20C-6-15-14-14-14-20ZM8-26C8-30 16-30 16-26C16-21 8-20 8-26Z',
      'plum',
      1.6
    ) +
    b.line('M-6-20V-46L16-52V-26M-6-39L16-45', 'plum', 4),
};

/** Snow on the ridge. Its lower edge hangs down in soft waves, and no two are alike. */
function snow(w) {
  const count = 2 * Math.round((w - 48) / 76);
  const step = (w - 48) / count;
  const edge = range(count + 1).map((i) => [
    w - 24 - i * step,
    i % 2 ? 13 + ((i * 5) % 7) * 0.7 : i % count ? 5 + ((i * 3) % 5) * 0.6 : 7,
  ]);
  const waves = edge.slice(1).map(([x, y], i) => {
    const [before, high] = edge[i];
    return `C${before - step * 0.5} ${high} ${x + step * 0.5} ${y} ${x} ${y}`;
  });
  return `M24 7Q29-5 40-5H${w - 40}Q${w - 29}-5 ${w - 24} 7${waves.join('')}Z`;
}

/** `width` is the width of the house. The drawing goes 8 further on both sides and 64 up. */
export function roof(host, width, scope, { winter } = {}) {
  const b = brush(scope);
  const [light, tile, dark] = shades(tileOf(host));
  const [w, h] = [width + 16, 40];
  const shape = `M38 0H${w - 38}Q${w - 28} 0 ${w - 23} 8L${w - 3} ${h - 8}Q${w + 1} ${h} ${w - 8} ${h}H8Q-1 ${h} 3 ${h - 8}L23 8Q28 0 38 0Z`;
  const row = (y, shift, color) =>
    range(Math.ceil(w / 24) + 2)
      .map((i) => `M${i * 24 - 24 + shift} ${y - 9}v9a12 8 0 0 0 24 0v-9Z`)
      .join('')
      .replace(/^/, `<path fill="${color}" d="`) + '"/>';
  const rows = [46, 34, 22, 10]
    .map((y, i) => row(y + 3, i % 2 ? 12 : 0, dark) + row(y, i % 2 ? 12 : 0, i % 2 ? tile : light))
    .join('');
  const art =
    b.at(w * 0.24, 0, (signs[host] ?? (() => ''))(b)) +
    b.at(
      w * 0.8,
      0,
      host === 'szarlotka' || host === 'wydra-karolina' ? '' : chimney(b, 0, tileOf(host), 22)
    ) +
    `<path d="${shape}" fill="${dark}"/>` +
    b.inside(shape, rows + `<path d="M0 0H${w}V7H0Z" fill="#fff" opacity=".22"/>`) +
    (winter ? b.fill(snow(w), 'snow') : '');
  return b.defs() + art;
}

/** A bank from one x to another at the foot of a wall: humps of different sizes, thin at its ends. */
function bank(from, to) {
  const count = Math.max(2, Math.round((to - from) / 58));
  const step = (to - from - 6) / count;
  const humps = range(count).map((i) => {
    const high = 8 + ((i * 5 + count) % 4) * 2.4;
    return `c${step * 0.12} ${-high} ${step * 0.86} ${-high} ${step} 0`;
  });
  return `M${from} 8.6Q${from} 5 ${from + 3} 5${humps.join('')}Q${to} 5 ${to} 8.6Q${(from + to) / 2} 15 ${from} 8.6Z`.replace(
    /\d+\.\d+/g,
    (v) => String(Math.round(v * 10) / 10)
  );
}
/**
 * What lies at the foot of a house: snow, or grass and flowers. In the middle a step leads down to
 * the road. The wall ends at 0, and the drawing goes 8 further on both sides, 20 up and 14 down.
 */
export function foot(width, scope, { winter } = {}) {
  const b = brush(scope);
  const middle = width / 2;
  const banks = [bank(-9, middle - 27), bank(middle + 27, width + 9)];
  const step =
    b.fill(box(middle - 34, 1, 68, 11, 4), '#1f3c48', 0.12) +
    b.solid(box(middle - 32, -4, 64, 11, 3.5), 'steel', 3);
  if (winter) {
    const snow = banks.map((d) => b.fill(d, 'snow')).join('');
    return b.defs() + step + snow;
  }
  const flowers = range(Math.round(width / 46))
    .map((i) => 14 + i * 46 + ((i * 17) % 13))
    .filter((x) => Math.abs(x - middle) > 42)
    .map(
      (x, i) =>
        b.line(`M${x} 4V${-5 - (i % 3) * 3}`, 'leaf', 2) +
        b.fill(disc(x, -7 - (i % 3) * 3, 3.6), ['pink', 'gold', 'plum'][i % 3]) +
        b.fill(disc(x, -7 - (i % 3) * 3, 1.3), '#fff6d8')
    );
  const art = step + banks.map((d) => b.fill(d, 'leaf')).join('') + flowers.join('');
  return b.defs() + art;
}

/**
 * The lower edge of a roof, 22 high. While the house of a unit is out of sight, it hangs over the
 * street like the valance over a stage.
 */
export function valance(host, width) {
  const [light, tile, dark] = shades(tileOf(host));
  const count = Math.round(width / 28);
  const step = width / count;
  const half = Math.round(step * 50) / 100;
  /** A row of flaps from the edge down to `low`: every one, or every second one. */
  const row = (color, low, { shift = 0, from = 0, every = 1, much = 1 } = {}) =>
    `<path fill="${color}" fill-opacity="${much}" d="` +
    range(Math.ceil((count - from + 1) / every))
      .map((i) => Math.round((from + i * every + shift) * step * 100) / 100)
      .map((x) => `M${x} 0V${low - 9}a${half} 9 0 0 0 ${2 * half} 0V0Z`)
      .join('') +
    '"/>';
  // A soft shade on the ground. A filter would do the same, but Safari leaves dirt around it.
  const shade = [36, 33, 30, 27, 24].map((low) => row('#102018', low, { shift: -0.5, much: 0.03 }));
  return (
    shade.join('') +
    row(dark, 21, { shift: -0.5 }) +
    row(dark, 18.5) +
    row(light, 15.5, { every: 2 }) +
    row(tile, 15.5, { from: 1, every: 2 }) +
    `<path d="M0 0H${width}V4H0Z" fill="#22382d" opacity=".14"/>`
  );
}

export const css = `
.sc-smoke{animation:sc-smoke 4.8s linear infinite;opacity:0}
@keyframes sc-smoke{0%{opacity:0;transform:none}15%{opacity:.8}100%{opacity:0;transform:translate(14px,-34px) scale(1.9)}}
`;
