// The end of the road: the next part of the town is being built. The road ends at 0,0 behind a
// barrier, up is negative, and a crane reaches over it. The architect stands on the left.
import { box, brush, disc } from './brush.mjs';

const range = (count) => Array.from({ length: count }, (_, i) => i);

/** How far the site goes up and down, and how high the hook hangs. */
export const size = { high: 318, low: 30, hook: 276 };

/** The wall goes up in steps: where one begins, where it ends, and its upper edge. */
const steps = [
  [56, 84, 100],
  [84, 124, 118],
  [124, 170, 136],
  [170, 198, 118],
  [198, 240, 100],
  [240, 276, 82],
  [276, 318, 64],
  [318, 348, 40],
];
const wall = `M56 0${steps.map(([, to, high]) => `V${-high}H${to}`).join('')}V0Z`;
const courses = range(8)
  .map((row) => {
    const y = -128 + row * 18;
    const joints = range(12).map((i) => `M${50 + i * 28 + (row % 2) * 14} ${y}v18`);
    return `M50 ${y}H350${joints.join('')}`;
  })
  .join('');
const bricks = [
  [0, 0],
  [24, 0],
  [48, 0],
  [12, -11],
  [36, -11],
  [24, -22],
];

/** What has collected on an edge that looks up. */
const cap = (from, to, y, high = 7) =>
  `M${from - 2} ${y + 3}C${from - 3} ${y - high} ${from + 5} ${y - high} ${(from + to) / 2} ${y - high + 1}` +
  `S${to + 3} ${y - high} ${to + 2} ${y + 3}Q${from + (to - from) * 0.8} ${y - 1} ${from + (to - from) * 0.6} ${y + 2}` +
  `T${from + (to - from) * 0.25} ${y + 1}T${from - 2} ${y + 3}Z`;

/** Bars that cross between two edges. */
const lattice = (count, one) =>
  range(count)
    .map((i) => one(i, i % 2))
    .join('');

function crane(b) {
  const mast = lattice(13, (i, odd) => `${i ? 'L' : 'M'}${odd ? 226 : 210} ${-4 - i * 22}`);
  const arm = lattice(19, (i, odd) => `${i ? 'L' : 'M'}${-40 + i * 20} ${odd ? -292 : -282}`);
  return (
    b.line('M218-316L-30-292M218-316L310-292', 'iron', 2) +
    b.line(mast + arm, 'gold', 2.6) +
    b.line('M210 0V-290M226 0V-290M-44-292H324M-40-282H320', 'gold', 4.4) +
    b.line('M210-290L218-318L226-290', 'gold', 4.4) +
    b.solid(box(292, -290, 32, 26, 4), 'iron', 4) +
    b.solid(box(203, -286, 30, 28, 6), 'sky', 4) +
    b.line('M218-285V-259', 'gold', 2.4) +
    b.solid(box(-16, -287, 32, 9, 3), 'iron', 2)
  );
}

function house(b, winter) {
  const hole = (x, y, w, h) =>
    b.fill(box(x - 5, y - 5, w + 10, h + 8, 3), 'wood') + b.fill(box(x, y, w, h, 2), 'sky');
  const pole = (x, top) => b.line(`M${x} ${top}V0`, 'steel', 5);
  const plank = (y, from, to) =>
    b.solid(box(from, y, to - from, 9, 3), 'wood', 2.5) +
    (winter ? b.fill(cap(from + 8, to - 4, y, 5), 'snow') : '');
  return (
    b.solid(wall, 'brick', 7) +
    b.inside(wall, b.line(courses, 'plaster', 2.2, 0.55)) +
    (winter ? b.fill(steps.map(([from, to, y]) => cap(from, to, -y)).join(''), 'snow') : '') +
    hole(82, -74, 38, 34) +
    hole(200, -66, 36, 30) +
    b.fill('M136 0V-54Q136-70 152-70T168-54V0Z', 'sky') +
    b.line('M133 0V-54Q133-73 152-73T171-54V0', 'wood', 6) +
    pole(46, -158) +
    pole(178, -162) +
    pole(274, -130) +
    plank(-100, 36, 186) +
    plank(-80, 170, 286) +
    b.line('M50 2L80-96M66 2L96-96M55-14H71M61-32H77M66-50H82M71-68H87', 'wood', 4) +
    b.at(
      238,
      -100,
      b.solid('M-12 20L-9 2H9L12 20Z', 'blue', 3) + b.line('M-9 2Q0-12 9 2', 'steel', 2.4)
    )
  );
}

function barrier(b, winter) {
  const stripes = range(6)
    .map((i) => `M${-52 + i * 20}-34h10l-9 18h-10Z`)
    .join('');
  return (
    b.line('M-38-6L-46 14M-38-6L-30 14M38-6L30 14M38-6L46 14M-38-16V-4M38-16V-4', 'iron', 5) +
    b.inside(
      box(-54, -34, 108, 18, 5),
      b.fill(box(-54, -34, 108, 18, 5), 'cream') +
        b.fill(stripes, 'red') +
        b.fill(box(-54, -20, 108, 4, 2), '#4a1533', 0.12)
    ) +
    (winter ? b.fill(cap(-24, 50, -34, 6), 'snow') : '') +
    b.solid(box(-46, -42, 16, 8, 2), 'iron', 2) +
    b.alive(
      'blink',
      -38,
      -50,
      b.glow(-38, -51, 26, '#ffcb52', 0.9) + b.solid(disc(-38, -51, 8), 'gold', 2)
    )
  );
}

/** Snow or grass at the foot of whatever has just been put here. */
const foot = (b, from, to, y, winter) =>
  winter
    ? b.fill(
        `M${from} ${y + 6}C${from + 6} ${y - 6} ${from + 24} ${y - 8} ${from + 40} ${y - 3}` +
          `S${to - 50} ${y - 12} ${to - 34} ${y - 3}S${to - 4} ${y - 6} ${to} ${y + 6}Q${(from + to) / 2} ${y + 15} ${from} ${y + 6}Z`,
        'snow'
      )
    : b.line(
        lattice(Math.floor((to - from) / 26), (i, odd) => {
          const x = from + 10 + i * 26;
          return `M${x} ${y + 4}q-1-8-5-${odd ? 9 : 12}M${x + 4} ${y + 4}q0-9 3-${odd ? 13 : 10}`;
        }),
        'leaf',
        2.6
      );

/** `sand`: a heap of it, and somebody has left a spade there. */
function sand(b, winter) {
  return (
    b.ground(40) +
    b.line('M10-20L30-66', 'wood', 4) +
    b.line('M24-70L38-64', 'wood', 5) +
    b.solid('M-38 2C-30-14-18-30 0-30S30-12 38 2Q0 8-38 2Z', 'plaster', 6) +
    (winter
      ? b.fill('M-22-14C-14-26-8-31 1-31S16-24 23-13Q14-17 6-12T-9-13T-22-14Z', 'snow')
      : b.fill(disc(-12, -8, 2) + disc(4, -16, 2) + disc(14, -5, 2), '#a8764a', 0.5))
  );
}

/** Around the end of the road at 0,0. `winter`: it has snowed on everything. */
export function site(scope, { winter } = {}) {
  const b = brush(scope);
  const art =
    crane(b) +
    b.at(200, 2, b.ground(170)) +
    house(b, winter) +
    foot(b, 44, 356, 0, winter) +
    b.at(306, 18, sand(b, winter)) +
    b.at(146, 22, b.ground(42, 36) + bricks.map(([x, y]) => brick(b, x, y)).join('')) +
    (winter ? b.at(146, 22, b.fill(cap(24, 47, -33, 5) + cap(60, 71, -11, 4), 'snow')) : '') +
    b.at(82, 26, cone(b)) +
    b.at(0, 4, barrier(b, winter)) +
    foot(b, -62, 62, 18, winter);
  return b.defs() + art + evening(b);
}

const brick = (b, x, y) => b.solid(box(x, y - 11, 23, 10, 2), 'brick', 2);
const cone = (b) =>
  b.ground(15) +
  b.fill(box(-13, -5, 26, 6, 2), 'red') +
  b.solid('M-9-4L-3-30Q0-33 3-30L9-4Z', 'coral', 3) +
  b.fill('M-6.4-14H6.4L4.8-21H-4.8Z', 'cream');

/** The windows are lit, and so are the lamps on the scaffold. */
function evening(b) {
  const window = (x, y, w, h) =>
    b.glow(x + w / 2, y + h / 2, w, '#ffc163', 0.6) + b.fill(box(x, y, w, h, 2), '#ffd98a');
  const bulbs = [52, 90, 128, 166, 200, 236, 270]
    .map((x, i) => [x, (i < 4 ? -86 : -66) + (i % 2) * 5])
    .map(([x, y]) => b.glow(x, y, 15, '#ffcb52', 0.8) + b.fill(disc(x, y, 3), '#fff3c4'));
  return b.lit(
    window(82, -74, 38, 34) +
      window(200, -66, 36, 30) +
      bulbs.join('') +
      b.glow(-38, -47, 40, '#ffcb52', 0.7) +
      b.glow(218, -322, 20, '#ff6b5a', 0.8) +
      b.fill(disc(218, -322, 3), '#ff8f7d')
  );
}

/** What moves on the site. */
export const css = `
.sc-blink{animation:sc-blink 2.4s ease-in-out infinite}
@keyframes sc-blink{0%,55%,100%{opacity:1}70%,85%{opacity:.45}}
`;
