// What lives and grows at the edge of the road. Small things stand beside it on a phone too, and on a
// laptop there are groves and old houses on both sides. Feet at 0,0, up is negative.
import { box, brush, disc } from './brush.mjs';

const range = (count) => Array.from({ length: count }, (_, i) => i);

/** A fir with as many skirts as it is high, and snow on each of them. */
function fir(b, high, wide, winter) {
  const skirts = high > 50 ? 3 : 2;
  const part = (high * 0.9) / skirts;
  const tier = (i, much, low) => {
    const half = (wide / 2) * (0.62 + (0.38 * (skirts - 1 - i)) / (skirts - 1)) * much;
    const y = -high * 0.09 - i * part * 0.82;
    const top = y - part * 1.18;
    return { half, y, top, foot: y - (y - top) * low };
  };
  const skirt = (i) => {
    const { half, y, top } = tier(i, 1, 0);
    return `M0 ${top}C${half * 0.2} ${top + part * 0.5} ${half * 0.7} ${y - part * 0.24} ${half} ${y - part * 0.08}Q${half * 0.5} ${y + part * 0.1} 0 ${y + part * 0.08}T${-half} ${y - part * 0.08}C${-half * 0.7} ${y - part * 0.24} ${-half * 0.2} ${top + part * 0.5} 0 ${top}Z`;
  };
  const snow = (i) => {
    const { half, top, foot } = tier(i, 0.72, 0.36);
    const drop = part * 0.16;
    return `M0 ${top}C${half * 0.24} ${top + part * 0.44} ${half * 0.72} ${foot - part * 0.2} ${half} ${foot}Q${half * 0.7} ${foot + drop} ${half * 0.42} ${foot - drop * 0.6}T0 ${foot}T${-half * 0.5} ${foot - drop * 0.3}T${-half} ${foot}C${-half * 0.72} ${foot - part * 0.2} ${-half * 0.24} ${top + part * 0.44} 0 ${top}Z`;
  };
  return (
    b.solid(box(-wide * 0.07, -high * 0.12, wide * 0.14, high * 0.13, 1), 'bark', 1.4) +
    range(skirts)
      .map(
        (i) =>
          b.solid(tidy(skirt(i)), 'pine', wide * 0.1) +
          (winter ? b.fill(tidy(snow(i)), 'snow') : '')
      )
      .join('')
  );
}
const tidy = (d) => d.replace(/-?\d+\.\d+/g, (v) => String(Math.round(v * 10) / 10));

function firs(b, winter) {
  return (
    b.ground(21, 1) + b.at(11, 0, fir(b, 24, 20, winter)) + b.at(-7, 1, fir(b, 36, 27, winter))
  );
}

/** A bullfinch sits on a stump. He comes to town when it snows. */
function finch(b) {
  return (
    b.ground(18) +
    b.solid('M-13 0C-11-5-12-9-12-13H12C12-9 11-5 13 0Q0 3-13 0Z', 'bark', 3) +
    b.line('M-6-3V-9M3-2V-9', '#5f3826', 1.4, 0.5) +
    b.fill('M-14-13C-13-18-6-17 0-18S13-18 14-13Q8-10 4-13T-5-12T-14-13Z', 'snow') +
    b.line('M-1-18V-15M3-18V-15', '#5f3826', 1.2) +
    b.fill('M5-26L17-20L14-17L4-20Z', '#3a3d55') +
    b.solid(
      'M-9-25C-10-33-4-36 1-34C7-32 10-26 7-21C4-17-3-16-6-19C-8-21-9-23-9-25Z',
      'dove',
      1.6
    ) +
    b.fill('M-9-26C-10-20-7-17-3-17C1-18 1-24-2-28C-5-30-9-29-9-26Z', '#f0694b') +
    b.fill('M-9-28C-9-34-4-36 0-34.6C2-32 0-29-3-29C-5-28-7-27-9-28Z', '#2f3148') +
    b.fill('M-8.6-30.6L-12.4-28.4L-8.4-27.4Z', '#2f3148') +
    b.fill(disc(-4.6, -31.4, 1), '#fff')
  );
}

/** A bush with red berries under a cap of snow, or with leaves. */
function berries(b, winter) {
  const bush = 'M-20 0C-26-8-20-17-12-17C-9-25 6-26 10-19C19-20 25-9 20 0Q0 3-20 0Z';
  const dots = [
    [-12, -6],
    [-4, -11],
    [4, -5],
    [12, -9],
    [-1, -3],
    [15, -3],
  ];
  return (
    b.ground(22) +
    b.solid(bush, winter ? 'pine' : 'leaf', 4) +
    (winter
      ? b.fill(
          'M-18.6-13C-17-16.4-14-17.4-12-17C-9-25 6-26 10-19C15-20 18.6-17 20-13Q15-10 11-13T2-13T-7-12T-18.6-13Z',
          'snow'
        )
      : b.fill(disc(-9, -13, 4) + disc(3, -18, 5), '#d3f3b4', 0.3)) +
    b.fill(dots.map(([x, y]) => disc(x, y, 2.3)).join(''), '#e2483d') +
    b.fill(dots.map(([x, y]) => disc(x - 0.7, y - 0.8, 0.7)).join(''), '#ffd3c8')
  );
}

/** Somebody has left a sledge here. */
function sledge(b) {
  return (
    b.ground(25) +
    b.line('M-20 0H17C22 0 24-4 21-8', 'red', 2.6) +
    b.line('M-13 0V-8M0 0V-8M12 0V-8', 'wood', 2.4) +
    b.solid(box(-19, -12, 36, 4.6, 2.2), 'wood', 1.6) +
    b.line('M-15-10.4H13', '#ffe0b0', 1, 0.7) +
    b.line('M21-8C25-14 14-17 6-12', '#c9a26c', 1.3) +
    b.fill('M-15-12C-14-16-7-15-2-15.4S7-16 9-12Q2-10.4-4-12T-15-12Z', 'snow')
  );
}

/** A hare has run by. */
function tracks(b) {
  const step = (x, y) =>
    disc(x - 3, y - 4, 1.5, 2.8) +
    disc(x + 3, y - 4, 1.5, 2.8) +
    disc(x - 1.4, y + 3, 1.3, 1.6) +
    disc(x + 1.8, y + 5, 1.3, 1.6);
  return b.fill(step(-18, -4) + step(-4, -14) + step(11, -22), 'var(--tracks)');
}

/** Poppies and cornflowers. */
function flowers(b) {
  const poppy = (x, y, r) =>
    b.fill(
      disc(x - r * 0.5, y, r * 0.8) + disc(x + r * 0.5, y, r * 0.8) + disc(x, y - r * 0.4, r * 0.8),
      '#ee5a45'
    ) + b.fill(disc(x, y + r * 0.1, r * 0.36), '#3b2130');
  const cornflower = (x, y) =>
    b.fill(
      range(7)
        .map((i) => disc(x + 3.6 * Math.sin(i * 0.9), y - 3.6 * Math.cos(i * 0.9), 1.9))
        .join(''),
      '#5b7fe0'
    ) + b.fill(disc(x, y, 2), '#34439a');
  return (
    b.ground(20) +
    b.line(
      'M-12 0Q-13-12-15-19M-3 0Q-3-16 0-27M8 0Q9-9 14-15M2 0Q5-13 8-22M-8 0Q-12-6-19-7M12 0Q16-4 21-5',
      'leaf',
      2.2
    ) +
    tidy(poppy(-15, -20, 6) + poppy(1, -28, 6.4) + cornflower(9, -23) + cornflower(15, -15))
  );
}

/** One must not eat them. */
function toadstools(b) {
  const one = (x, y, r) =>
    b.solid(
      `M${x - r * 0.3} ${y}C${x - r * 0.22} ${y - r * 0.6} ${x - r * 0.22} ${y - r} ${x - r * 0.26} ${y - r * 1.3}H${x + r * 0.26}C${x + r * 0.22} ${y - r} ${x + r * 0.22} ${y - r * 0.6} ${x + r * 0.34} ${y}Q${x} ${y + 2} ${x - r * 0.3} ${y}Z`,
      'cream',
      1.6
    ) +
    b.solid(
      `M${x - r} ${y - r * 1.1}C${x - r} ${y - r * 2.4} ${x + r} ${y - r * 2.4} ${x + r} ${y - r * 1.1}Q${x} ${y - r * 0.76} ${x - r} ${y - r * 1.1}Z`,
      'red',
      r * 0.24
    ) +
    b.fill(
      disc(x - r * 0.4, y - r * 1.6, r * 0.18) +
        disc(x + r * 0.2, y - r * 1.82, r * 0.15) +
        disc(x + r * 0.44, y - r * 1.34, r * 0.17) +
        disc(x - r * 0.08, y - r * 1.28, r * 0.13),
      '#fff6e8'
    );
  return b.ground(20) + tidyAll(one(-5, 0, 14) + one(12, 1, 9));
}
const tidyAll = (art) => art.replace(/-?\d+\.\d{2,}/g, (v) => String(Math.round(v * 10) / 10));

/** He has found an apple. */
function hedgehog(b) {
  const spikes = range(9)
    .map((i) => {
      const a = Math.PI * (0.12 + i * 0.1);
      const [x, y] = [3 + 17 * Math.cos(a), -9 - 14 * Math.sin(a)];
      return `M${3 + 12 * Math.cos(a - 0.16)} ${-9 - 9 * Math.sin(a - 0.16)}L${x} ${y}L${3 + 12 * Math.cos(a + 0.16)} ${-9 - 9 * Math.sin(a + 0.16)}Z`;
    })
    .join('');
  return (
    b.ground(22) +
    tidyAll(b.fill(spikes, 'bark')) +
    b.solid('M-14-2C-16-14-6-21 4-20C15-19 20-9 18-1Q2 2-14-2Z', 'bark', 3.4) +
    b.solid('M-22-4C-20-10-14-14-9-13C-5-10-5-3-8 0H-16C-19 0-21-2-22-4Z', 'cream', 1.4) +
    b.fill(disc(-22, -4.6, 1.9), '#33202a') +
    b.fill(disc(-14.6, -8, 1.3), '#33202a') +
    b.fill(disc(-9.6, -5, 1.9, 1.3), '#ff9d9a', 0.7) +
    b.line('M-10 0V1.4M9 0V1.4', '#5f3826', 2.6) +
    b.solid(disc(6, -23, 6, 5.6), 'red', 1.6) +
    b.line('M6-28Q6.4-31 9-31.6', '#5f3826', 1.4)
  );
}

function grass(b) {
  return (
    b.ground(20) +
    b.line('M-10 0Q-12-11-18-15M-4 0Q-4-14-8-24M2 0Q3-15 8-22M8 0Q11-9 18-13', 'leaf', 3) +
    // A butterfly rests.
    b.at(
      8,
      -25,
      b.fill('M0 0C-5-8-11-6-9-1C-10 4-4 5 0 0ZM0 0C3-9 10-8 9-3C11 2 5 5 0 0Z', '#f8c54c') +
        b.line('M0-2.4V3', '#5f3826', 1.4),
      { angle: 14 }
    )
  );
}

const kinds = { firs, finch, berries, sledge, tracks, flowers, toadstools, hedgehog, grass };
const winters = ['firs', 'finch', 'tracks', 'berries', 'sledge'];
const summers = ['flowers', 'hedgehog', 'grass', 'toadstools', 'berries'];

/** Old houses of the town, side by side. At night somebody is at home. */
function houses(b, winter) {
  const house = (x, w, h, wall, tile, gable) => {
    const roof = {
      point: `M${x - 3} ${-h}L${x + w / 2} ${-h - w * 0.66}L${x + w + 3} ${-h}Z`,
      step: `M${x} ${-h}v${-w * 0.2}h${w * 0.17}v${-w * 0.2}h${w * 0.17}v${-w * 0.2}h${w * 0.32}v${w * 0.2}h${w * 0.17}v${w * 0.2}h${w * 0.17}v${w * 0.2}Z`,
    }[gable];
    const cap = {
      point: `M${x + w * 0.16} ${-h - w * 0.24}L${x + w / 2} ${-h - w * 0.72}L${x + w * 0.84} ${-h - w * 0.24}Q${x + w * 0.7} ${-h - w * 0.14} ${x + w * 0.58} ${-h - w * 0.28}T${x + w * 0.34} ${-h - w * 0.26}T${x + w * 0.16} ${-h - w * 0.24}Z`,
      step: `M${x + w * 0.32} ${-h - w * 0.56}q${w * 0.18} ${-w * 0.16} ${w * 0.36} 0ZM${x - 1} ${-h - w * 0.17}q${w * 0.09} ${-w * 0.1} ${w * 0.18} 0ZM${x + w * 0.83} ${-h - w * 0.17}q${w * 0.09} ${-w * 0.1} ${w * 0.18} 0Z`,
    }[gable];
    const rows = Math.floor((h - 26) / 20);
    const panes = range(rows).flatMap((i) =>
      [0, 1].map((k) => [x + w * 0.2 + k * w * 0.36, -h + 8 + i * 20])
    );
    const pane = ([px, py]) => box(px, py, w * 0.22, 11, 2);
    return (
      b.solid(box(x, -h, w, h, 1), wall, 4) +
      b.solid(roof, tile, 3) +
      (winter ? b.fill(cap, 'snow') : '') +
      b.fill(panes.map(pane).join(''), 'var(--pane)') +
      b.lit(
        b.fill(
          panes
            .filter((_, i) => (i * 5 + rows) % 3)
            .map(pane)
            .join(''),
          '#ffd98a'
        )
      ) +
      b.solid(
        `M${x + w * 0.36} 0V-12Q${x + w * 0.36} -17 ${x + w * 0.5} -17T${x + w * 0.64} -12V0Z`,
        'bark',
        1.6
      )
    );
  };
  return (
    b.lit(b.glow(0, -40, 62, '#ffd98a', 0.3)) +
    b.ground(40) +
    tidyAll(
      house(-37, 25, 62, 'plaster', 'brickTile', 'step') +
        house(12, 26, 54, 'pink', 'slateTile', 'step') +
        house(-13, 27, 76, 'cream', 'mossTile', 'point')
    ) +
    (winter ? b.fill('M-42 3C-40-4-30-3-22-3S10-5 18-3S40-5 43 3Q0 8-42 3Z', 'snow') : '')
  );
}

function grove(b, winter) {
  return (
    b.ground(38) +
    b.at(-20, -5, fir(b, 62, 42, winter)) +
    b.at(20, -3, fir(b, 54, 38, winter)) +
    b.at(1, 2, fir(b, 82, 52, winter))
  );
}

function birches(b, winter) {
  const birch = (x, h, lean) =>
    b.solid(`M${x - 3.4} 0L${x - 2 + lean} ${-h}H${x + 2 + lean}L${x + 3.8} 0Z`, 'snow', 1.6) +
    b.line(
      range(Math.floor(h / 15))
        .map((i) => `M${x - 2 + (lean * (i + 0.6) * 15) / h + (i % 2) * 2} ${-8 - i * 15}h3`)
        .join(''),
      '#4d5474',
      1.7
    );
  // In winter there is frost on every twig.
  const crown = (x, y, r) =>
    b.solid(
      disc(x, y, r, r * 1.2) +
        disc(x - r * 0.6, y + r * 0.5, r * 0.66) +
        disc(x + r * 0.6, y + r * 0.4, r * 0.7),
      winter ? 'snow' : 'leaf',
      r * 0.24
    ) +
    (winter
      ? b.line(
          `M${x} ${y + r}V${y - r * 0.3}M${x} ${y + r * 0.5}L${x - r * 0.55} ${y - r * 0.1}M${x} ${y + r * 0.2}L${x + r * 0.55} ${y - r * 0.4}`,
          'dove',
          1.8,
          0.6
        )
      : '');
  return (
    b.ground(32) +
    tidyAll(
      birch(-15, 62, -3) +
        crown(-18, -70, 17) +
        birch(15, 54, 3) +
        crown(18, -61, 15) +
        birch(1, 78, 1) +
        crown(2, -86, 19)
    )
  );
}

/** An old tower of the town wall. Its clock has stopped at five to twelve. */
function tower(b, winter) {
  const pane = (x, y) => `M${x - 3} ${y}v-8q0-3.4 3-3.4t3 3.4v8Z`;
  return (
    b.lit(b.glow(0, -44, 50, '#ffd98a', 0.26)) +
    b.ground(24) +
    b.solid(box(-16, -66, 32, 66, 1), 'brick', 5) +
    b.line('M-14-14H-6M6-22H14M-14-34H-8M7-44H14M-4-24H2M-12-52H-8', 'plaster', 1.6, 0.7) +
    b.solid(box(-19, -71, 38, 7, 2), 'plaster', 2) +
    b.solid('M-20-70L-1.6-102Q0-104 1.6-102L20-70Z', 'tealTile', 6) +
    b.line('M0-101V-113', 'iron', 2.2) +
    b.fill('M0-113H9V-110H0Z', '#fffaf0') +
    b.fill('M0-110H9V-107H0Z', '#d8433b') +
    b.fill(disc(0, -55, 7), 'cream') +
    b.line('M0-55V-60M0-55L-2.4-58.4', '#474f73', 1.5) +
    b.fill(pane(-7, -30) + pane(7, -30), 'var(--pane)') +
    b.lit(b.fill(pane(7, -30), '#ffd98a')) +
    b.solid('M-6 0V-10Q-6-16 0-16T6-10V0Z', 'bark', 2) +
    (winter
      ? b.fill(
          'M-21-69.6L-14.6-81.4Q-10-76-6-79T3-77T10-79T14.6-81.4L21-69.6Q11-66 0-69T-21-69.6ZM-21 3C-20-4-12-4-6-3S10-5 21 3Q0 7-21 3Z',
          'snow'
        )
      : '')
  );
}

/** Ice in winter, and somebody has left a stick and a puck on it. In summer there is a duck. */
function pond(b, winter) {
  const shore = b.fill(disc(0, -13, 47, 15), winter ? 'snow' : 'leaf');
  const water = b.fill(disc(0, -12.4, 42, 11.4), 'sky');
  if (winter)
    return (
      b.ground(46) +
      shore +
      water +
      b.line('M-32-12C-24-21-12-19-6-12S8-5 16-11M-14-17C-4-21 6-20 12-16', '#ffffff', 1.4, 0.8) +
      b.line('M30-27L20-9L13-8', 'wood', 2.4) +
      b.solid(disc(4, -9, 3.4, 2), 'iron', 1)
    );
  return (
    b.ground(46) +
    shore +
    water +
    b.line('M-30-9H-18M12-6H26M-6-18H4', '#ffffff', 1.4, 0.7) +
    b.line('M33-10V-30M38-9V-25M29-9V-23', 'leaf', 2) +
    b.line('M33-30V-36M38-25V-31', 'wood', 3.4) +
    b.solid('M-9-12C-12-20-2-20 2-18L9-22C10-14 5-8-1-8S-8-9-9-12Z', 'cream', 1.8) +
    b.fill(disc(-8.4, -20, 4.4), 'cream') +
    b.fill('M-12-21L-17-19.4L-12-18Z', 'orange') +
    b.fill(disc(-9.6, -21, 0.9), '#33202a')
  );
}

const large = { houses, grove, birches, tower, pond };
/** A drawing that is kept, and the same one again somewhere else. */
const keep = (id, art) => `<g id="${id}">${art}</g>`;
const again = (id, x, y, scale) =>
  `<use href="#${id}" transform="translate(${x} ${y}) scale(${scale})"/>`;

/**
 * Small things at these spots, up to 50 wide and 38 high, and groves and houses at the `far` ones, up
 * to 90 wide and 110 high. `turn` is another beginning of the same round.
 */
export function edge(spots, far, scope, { winter, scale = 1, turn = 0 } = {}) {
  const b = brush(scope);
  const round = winter ? winters : summers;
  const small = spots.map(({ x, y }, i) =>
    b.at(x, y, kinds[round[(i + turn * 2) % round.length]](b, winter), { flip: i % 2 > 0, scale })
  );
  // On a wide page there are many of the large ones, so each kind is drawn once.
  const kept = [...new Set(far.map(({ name }) => name))].map((name) =>
    keep(scope + name, large[name](b, winter))
  );
  const rest = far.map(({ x, y, name, size = 1 }) => again(scope + name, x, y, size));
  return b.defs() + `<defs>${kept.join('')}</defs>` + rest.join('') + small.join('');
}

/**
 * The page ends at a wood: firs from edge to edge in two rows, with their feet at 0. Three of them
 * are drawn, and the rest are the same ones.
 */
export function woods(scope, width, { winter, scale = 1 } = {}) {
  const b = brush(scope);
  const kinds = [58, 74, 92].map((high, i) =>
    keep(scope + 'fir' + i, fir(b, high, high * 0.66, winter))
  );
  const row = (step, first, y, size) =>
    range(Math.ceil(width / step) + 1)
      .map((i) => {
        const luck = ((i + 1) * 0.618034 + first) % 1;
        const x = Math.round((i + first + (luck - 0.5) * 0.4) * step);
        const kind = Math.floor(((i + 1) * 0.381966 + first) * 9) % 3;
        const by = Math.round(size * (0.88 + 0.24 * luck) * 100) / 100;
        return again(scope + 'fir' + kind, x, y, by);
      })
      .join('');
  const [light, low] = winter ? ['snowTop', 'snowLow'] : ['grassTop', 'grass'];
  const waves = range(Math.ceil(width / 130)).map(
    (i) => `t65 ${i % 2 ? -7 : 7}t65 ${i % 2 ? 5 : -5}`
  );
  const ground = (id, y, name) =>
    `<path id="${scope}${id}" d="M-10 ${y}q32-9 65-3${waves.join('')}t80 0V60H-10Z" fill="var(--${name})"/>`;
  return (
    `<defs>${kinds.join('')}</defs>${b.defs()}` +
    row(46 * scale, 0.1, -12 * scale, 0.74 * scale) +
    ground('back', -14 * scale, low) +
    row(58 * scale, 0.55, 0, scale) +
    ground('front', -4 * scale, light)
  );
}

/** The page needs this once. */
export const css = `
:root{--pane:#9cc3dc;--tracks:#a9c4d3}
:root[data-theme=dark]{--pane:#36486a;--tracks:#56737f}
`;
