// The stage, the light, the actors and the things that the word pictures share. Every helper returns
// SVG as a string. Distances are pixels of a stage of 480 × 360. The light is warm and comes from the
// top left: things are bright there, and their shade lies at the bottom right.
import { castMembers, pose } from '../mascots/pocket-pals/studio/vector/index.mjs';
import { isDoing, isPresence } from '../mascots/pocket-pals/studio/vector/presence.mjs';
import { kit as studioProps } from '../mascots/pocket-pals/studio/vector/props.mjs';

// Where the light falls on a colour, the colour itself, and where the light does not reach.
const shades = {
  coral: ['#ff9d7c', '#f0694b', '#cf4638'],
  red: ['#ee6a58', '#d03c37', '#a22932'],
  wine: ['#b84a46', '#8f2c32', '#681c2b'],
  orange: ['#ffbd6b', '#f39235', '#d66f22'],
  gold: ['#ffe596', '#f8c54c', '#dc982c'],
  leaf: ['#93d696', '#55ab72', '#368163'],
  pine: ['#4f8b6d', '#2f6451', '#1f473f'],
  teal: ['#8adccd', '#42b0a9', '#2a848b'],
  sky: ['#c6e8fc', '#88c6f2', '#5b9fdb'],
  blue: ['#84b9f0', '#4a87d3', '#3263ae'],
  navy: ['#5a618b', '#383d60', '#24284a'],
  plum: ['#b897db', '#8764b7', '#634592'],
  pink: ['#ffcbcd', '#f899a8', '#e0708c'],
  cream: ['#fffbf0', '#ffeed0', '#f0cf9e'],
  paper: ['#fffefa', '#fff8ea', '#f7e6ca'],
  wood: ['#e6aa6e', '#c57f46', '#97572f'],
  steel: ['#f1f4f5', '#c6cfd8', '#929fb0'],
};
/** The colour names every helper takes as a tone, with their middle shade. */
export const colors = Object.fromEntries(
  Object.entries(shades).map(([name, [, color]]) => [name, color])
);
const isColor = (tone) => /^#[0-9a-f]{6}$/i.test(tone);
/** The far side of a thing: its tail, its back legs. */
const deep = (tone) => shades[tone]?.[2] ?? (isColor(tone) ? blend(tone, inkOf(tone), 0.4) : tone);
// Shade on the backdrop is never black or grey, light is never pure white.
const dark = '#4a1533';
const shine = '#fff6dc';

// Backdrops: the air from the light corner to the far one, a big shape, a bigger one behind it, and
// the ground from its edge to the front.
const tones = {
  mint: ['#eefaf0', '#bfe8d5', '#abe0c8', '#cbeddc', '#8fd3b7', '#6bba9d'],
  peach: ['#fff4e2', '#ffd6b8', '#ffc7a2', '#ffdcc0', '#f9ae83', '#e68f65'],
  sky: ['#f0f9fd', '#bfe1f8', '#a6d4f4', '#cde8fa', '#8cc5ed', '#69a8dc'],
  butter: ['#fffae2', '#ffe7a6', '#ffdc83', '#ffedba', '#f9cb66', '#e8ab43'],
  lilac: ['#f8f1fb', '#dccdf3', '#ccb9ec', '#e4d8f7', '#baa3e1', '#9b81cb'],
  rose: ['#fff1ea', '#fccbd0', '#f9b5bd', '#fdd8da', '#ef9ba7', '#d87a8d'],
  dusk: ['#ffd9a8', '#f4a08e', '#ee8b86', '#f8b096', '#a8688f', '#7d4a7c'],
  night: ['#55609f', '#2d3365', '#46508f', '#373f77', '#262b5a', '#1c2049'],
};
const sunlight = { dusk: 0.35, night: 0.12 };

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const xy = (x, y) => n(x) + ' ' + n(y);
const clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v));
const range = (count) => Array.from({ length: count }, (_, i) => i);
/** A point on a circle around 0 0. Turns go clockwise from the top: 0.25 is on the right. */
const around = (turn, r) => [r * Math.sin(tau * turn), -r * Math.cos(tau * turn)];

const span = (t, a, b) => clamp((t - a) / (b - a));
const timing = {
  /** From a to b while u goes from 0 to 1. */
  lerp: (a, b, u) => a + (b - a) * u,
  /** 0 before a, 1 after b, at an even speed between. The phase for a scene of an actor. */
  span,
  /** The same, but it starts and stops softly. */
  ramp(t, a, b) {
    const u = span(t, a, b);
    return u * u * (3 - 2 * u);
  },
  /** Rises from a to b, stays at 1, falls from c to d. */
  hold: (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d)),
  /** One soft beat: 0 at a, 1 halfway, 0 at b. */
  beat: (t, a, b) => Math.sin(Math.PI * span(t, a, b)) ** 2,
  /** To and fro between -1 and 1. Whole turns close the round. */
  swing: (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift)),
  /** From 0 to 1 with a spring: quickly a little too far, then to rest. */
  pop(t, a, b) {
    const u = span(t, a, b);
    return 1 - (1 - u) ** 3 * Math.cos(2.5 * Math.PI * u);
  },
  /** Trembles between -1 and 1 and calms down: after a bump, a landing, a ring. */
  shake(t, a, b, times = 4) {
    const u = span(t, a, b);
    return Math.sin(tau * times * u) * (1 - u);
  },
  /** How long ago a moment was, also across the end of the round. */
  after: (t, moment) => (((t - moment) % 1) + 1) % 1,
};
const { lerp, ramp, hold, swing } = timing;

/** Mixes two colours written as #rrggbb. */
function blend(a, b, u) {
  const part = (color, i) => parseInt(color.slice(i, i + 2), 16);
  const mixed = [1, 3, 5].map((i) => Math.round(lerp(part(a, i), part(b, i), u)));
  return '#' + mixed.map((v) => v.toString(16).padStart(2, '0')).join('');
}

const inks = new Map();
/** What a colour turns to where the light does not reach: deeper, and never grey. */
function inkOf(color) {
  if (!inks.has(color)) {
    const parts = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
    const deeper = parts.map((v) => Math.round(255 * (v / 255) ** 2.2));
    const hex = '#' + deeper.map((v) => v.toString(16).padStart(2, '0')).join('');
    // Warm colours go down to a red brown, cool ones to the blue of the evening.
    const warm = parts[0] >= Math.max(...parts);
    inks.set(color, blend(hex, warm ? '#80351f' : '#2b2a62', 0.33));
  }
  return inks.get(color);
}

const outlines = {
  /** Path data with rounded numbers: d`M${x} ${y}L0 0`. */
  d: (parts, ...values) =>
    String.raw({ raw: parts }, ...values.map((v) => (typeof v === 'number' ? n(v) : v))),
  /** A circle. */
  disc(x, y, r) {
    const half = (to) => `A${n(r)} ${n(r)} 0 1 1 ${xy(x, to)}`;
    return `M${xy(x, y - r)}${half(y + r)}${half(y - r)}Z`;
  },
  /** A box with round corners around x y. */
  pill(x, y, w, h, r = 12) {
    const c = clamp(r, 0, Math.min(w, h) / 2);
    const [left, right, top, bottom] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2];
    const corner = (cx, cy) => `A${n(c)} ${n(c)} 0 0 1 ${xy(cx, cy)}`;
    return (
      `M${xy(left + c, top)}H${n(right - c)}${corner(right, top + c)}V${n(bottom - c)}` +
      `${corner(right - c, bottom)}H${n(left + c)}${corner(left, bottom - c)}V${n(top + c)}` +
      `${corner(left + c, top)}Z`
    );
  },
  /** A shape through [x, y] points, with its corners cut round. */
  soft(points, r = 8) {
    const count = points.length;
    const corner = ([x, y], i) => {
      const toward = ([a, b]) => {
        const u = Math.min(0.5, r / Math.max(0.01, Math.hypot(a - x, b - y)));
        return xy(lerp(x, a, u), lerp(y, b, u));
      };
      const [before, next] = [points[(i + count - 1) % count], points[(i + 1) % count]];
      return `${i ? 'L' : 'M'}${toward(before)}Q${xy(x, y)} ${toward(next)}`;
    };
    return points.map(corner).join('') + 'Z';
  },
  /** A round cookie with a wavy edge. */
  scallop(x, y, r, count = 9) {
    const p = (i) => {
      const [dx, dy] = around(i / count, r);
      return xy(x + dx, y + dy);
    };
    const bow = n(1.12 * r * Math.sin(Math.PI / count));
    const lobes = range(count).map((i) => `A${bow} ${bow} 0 0 1 ${p(i + 1)}`);
    return `M${p(0)}${lobes.join('')}Z`;
  },
};
const { d, disc, pill, soft, scallop } = outlines;

// The big soft shapes of each backdrop, the near one and the far one.
const shapes = {
  mint: [
    disc(262, 184, 146),
    'M480 92C410 78 372 128 320 184C250 256 160 214 96 238C54 254 24 262 0 268V360H480Z',
  ],
  peach: [disc(240, 286, 172), disc(240, 286, 238)],
  sky: [
    'M88 330A66 66 0 0 1 84 200A74 74 0 0 1 172 124A92 92 0 0 1 336 128A72 72 0 0 1 404 204A64 64 0 0 1 400 330Z',
    'M330 130A34 34 0 0 1 336 62A50 50 0 0 1 424 40A40 40 0 0 1 500 60V130Z',
  ],
  butter: ['M108 340V204A132 132 0 0 1 372 204V340Z', 'M52 340V204A188 188 0 0 1 428 204V340Z'],
  lilac: [
    'M262 52C350 52 418 112 418 196C418 280 332 330 246 330C150 330 74 280 74 204C74 116 170 52 262 52Z',
    'M266 8C380 8 468 90 468 196C468 300 360 352 246 352C120 352 20 300 20 206C20 90 140 8 266 8Z',
  ],
  rose: [scallop(248, 184, 128), scallop(248, 184, 184)],
};
const stars =
  'M52 58v.1M96 142v.1M150 34v.1M204 88v.1M268 26v.1M322 74v.1M372 32v.1M430 88v.1M396 146v.1M30 208v.1M452 196v.1M128 212v.1M352 196v.1';
shapes.dusk = shapes.peach;
shapes.night = shapes.mint;

// Digits and capitals of one thick line, 100 high around 0: how wide, and the way of the pen. A font
// would look different on every device, and a picture must not wait for one.
const signs = {
  ' ': [20, ''],
  0: [64, 'M0-50C-42-50-42 50 0 50C42 50 42-50 0-50Z'],
  1: [34, 'M-17-30L7-50L7 50'],
  2: [58, 'M-28-24C-28-60 30-60 29-20C28 6-6 22-29 50L31 50'],
  3: [58, 'M-26-46C-6-56 26-50 25-25C24-8 8-4-6-4C12-4 30 4 29 23C28 52-8 56-29 42'],
  4: [66, 'M8-50L-34 22L34 22M14-6L14 50'],
  5: [58, 'M25-50L-20-50L-24-6C-8-16 30-16 30 17C30 54-12 58-30 40'],
  6: [62, 'M18-50C-10-36-31-10-31 18C-31 61 31 61 31 18C31-20-26-20-31 14'],
  7: [56, 'M-28-50L29-50L-8 50'],
  8: [60, 'M0-5C-34-5-34-50 0-50C34-50 34-5 0-5C-42-5-42 50 0 50C42 50 42-5 0-5Z'],
  9: [62, 'M-18 50C10 36 31 10 31-18C31-61-31-61-31-18C-31 20 26 20 31-14'],
  ':': [8, 'M0-16L0-15M0 28L0 29'],
  '?': [54, 'M-26-28C-24-62 30-62 28-24C27 0 0-2 0 16M0 49L0 50'],
  '!': [8, 'M0-50L0 8M0 49L0 50'],
  '+': [52, 'M-26 6L26 6M0-20L0 32'],
  '-': [36, 'M-18 6L18 6'],
  '°': [26, 'M0-50C-18-50-18-22 0-22C18-22 18-50 0-50Z'],
  A: [66, 'M-33 50L0-50L33 50M-21 18L21 18'],
  B: [54, 'M-26-4L2-4C32-4 32-50 2-50L-26-50L-26 50L4 50C40 50 40-4 4-4'],
  C: [62, 'M30-32C10-62-32-50-32 0C-32 50 10 62 30 32'],
  D: [58, 'M-28-50L-28 50L-8 50C42 50 42-50-8-50Z'],
  E: [48, 'M25-50L-23-50L-23 50L25 50M-23-2L18-2'],
  F: [48, 'M25-50L-23-50L-23 50M-23 0L18 0'],
  G: [66, 'M30-32C10-62-33-50-33 0C-33 62 33 62 33 8L6 8'],
  H: [58, 'M-28-50L-28 50M28-50L28 50M-28 0L28 0'],
  I: [6, 'M0-50L0 50'],
  J: [44, 'M20-50L20 18C20 60-20 58-24 28'],
  K: [58, 'M-27-50L-27 50M28-50L-27 10M-6-10L30 50'],
  L: [48, 'M-23-50L-23 50L25 50'],
  Ł: [48, 'M-23-50L-23 50L25 50M-38 12L6-14'],
  M: [74, 'M-36 50L-36-50L0 14L36-50L36 50'],
  N: [60, 'M-29 50L-29-50L29 50L29-50'],
  O: [72, 'M0-50C-48-50-48 50 0 50C48 50 48-50 0-50Z'],
  P: [54, 'M-26 50L-26-50L2-50C38-50 38 6 2 6L-26 6'],
  R: [56, 'M-27 50L-27-50L2-50C36-50 36 2 2 2L-27 2M4 2L30 50'],
  S: [58, 'M27-34C12-60-28-54-28-26C-28 6 30-6 30 25C30 58-16 58-30 32'],
  Ś: [58, 'M27-34C12-60-28-54-28-26C-28 6 30-6 30 25C30 58-16 58-30 32M-3-74L10-88'],
  T: [60, 'M-30-50L30-50M0-50L0 50'],
  U: [60, 'M-29-50L-29 14C-29 62 29 62 29 14L29-50'],
  W: [90, 'M-45-50L-23 50L0-34L23 50L45-50'],
  X: [58, 'M-28-50L28 50M28-50L-28 50'],
  Y: [60, 'M-30-50L0 2L30-50M0 2L0 50'],
  Z: [56, 'M-27-50L27-50L-27 50L28 50'],
};

// The cast by first name. Everybody stands on a stage of the studio with the feet at 505, `tall` goes
// from there to the top of the hat, the ears or the horns. The head turns with the group that holds
// the paint `head`. In the resting pose `crown` is the place for a hat, `tilt` how it sits, and
// `mouth` the corner of the mouth or the middle of the beak.
const role = (id, tall, head, crown, tilt, mouth) => ({ id, tall, head, crown, tilt, mouth });
const cast = {
  karolina: role('wydra-karolina', 444, 'ka-scarf', [226, 124], -14, [312, 240]),
  teodor: role('teodor-mostowski', 453, 'te-hat', [236, 78], -8, [290, 252]),
  rudek: role('pan-rudek', 412, 'ru-coat', [212, 150], -14, [262, 246]),
  dzejson: role('dzejson-kabanos', 448, 'dz-eye', [246, 112], -8, [282, 240]),
  profesor: role('profesor-zubrowski', 442, 'pr-horn', [262, 92], -5, [300, 262]),
  szarlotka: role('szarlotka', 434, 'sz-blaze', [266, 80], -10, [308, 218]),
  bociana: role('bociana', 445, 'bo-blush', [186, 72], -4, [300, 152]),
};
// The paws of the cast: fur, sleeve and cuff. Two of them have bare arms.
const paws = {
  karolina: ['#9c5628'],
  teodor: ['#b05a20'],
  rudek: ['#f0903a', 'wine'],
  dzejson: ['#8d4a28', 'navy'],
  profesor: ['#7a4320', 'pine', '#c9a24a'],
  szarlotka: ['#ffd9a0', 'coral'],
};
function memberOf(name) {
  if (!cast[name]) throw Error(`Nobody is called ${name}. The cast: ${Object.keys(cast)}`);
  return castMembers.find((one) => one.id === cast[name].id);
}

// Transforms as [a, b, c, d, e, f], the numbers of an SVG matrix.
const degrees = Math.PI / 180;
const plain = [1, 0, 0, 1, 0, 0];
const chain = ([a, b, c, e, x, y], [p, q, r, s, u, v]) => [
  a * p + c * q,
  b * p + e * q,
  a * r + c * s,
  b * r + e * s,
  a * u + c * v + x,
  b * u + e * v + y,
];
const applied = ([a, b, c, e, x, y], [px, py]) => [a * px + c * py + x, b * px + e * py + y];
const undone = ([a, b, c, e, x, y]) => {
  const area = a * e - b * c;
  return [e, -b, -c, a, c * y - e * x, b * x - a * y].map((v) => v / area);
};
const shifted = (x, y = 0) => [1, 0, 0, 1, x, y];
const spun = (angle) => {
  const [cos, sin] = [Math.cos(angle * degrees), Math.sin(angle * degrees)];
  return [cos, sin, -sin, cos, 0, 0];
};
/** Reads "translate(…) rotate(…) scale(…)" as one matrix. */
function matrix(transform) {
  const steps = Array.from(transform.matchAll(/(\w+)\(([^)]*)\)/g), ([, kind, list]) => {
    const [a, b, c, ...rest] = list
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (kind === 'translate') return shifted(a, b);
    if (kind === 'scale') return [a, 0, 0, b ?? a, 0, 0];
    if (kind === 'rotate')
      return b === undefined ? spun(a) : [shifted(b, c), spun(a), shifted(-b, -c)].reduce(chain);
    return [a, b, c, ...rest];
  });
  return steps.reduce(chain, plain);
}
/** Where the group with the head has gone to. The rigs do not tell, but their drawing does. */
function headOf(art, paint) {
  const until = art.indexOf(paint + ')');
  if (until < 0) return null;
  const open = [plain];
  for (const [tag, transform] of art.slice(0, until).matchAll(/<\/?g(?: transform="([^"]*)")?/g))
    if (tag === '</g') open.pop();
    else open.push(transform ? chain(open.at(-1), matrix(transform)) : open.at(-1));
  return open.at(-1);
}
const resting = new Map();
/** The crown, the mouth and the place in front of it on the own stage, and how far the head leans. */
function faceOf(name, art) {
  const { head, crown, mouth, tilt } = cast[name];
  if (!resting.has(name)) {
    const rest = headOf(pose(memberOf(name), 'rest', 0, { shadow: false }), head);
    resting.set(name, undone(rest ?? plain));
  }
  const now = headOf(art, head);
  const move = now ? chain(now, resting.get(name)) : plain;
  return {
    crown: applied(move, crown),
    mouth: applied(move, mouth),
    voice: applied(move, [mouth[0] + 100, mouth[1] + 8]),
    angle: tilt + Math.atan2(move[1], move[0]) / degrees,
  };
}

// A character is drawn for a stage twice as big, so it can do with shorter numbers. Paints of things
// that it does not hold at the moment go too: a frame with three characters stays light. What it
// defines gets short names that start with `own`, so nobody takes the paints of somebody else.
function shorten(art, own) {
  const short = (digits) => (v) => String(Number(Number(v).toFixed(digits)));
  const used = new Set(Array.from(art.matchAll(/url\(#([^)]+)\)/g), ([, name]) => name));
  const names = new Map(
    Array.from(art.matchAll(/ id="([^"]+)"/g), ([, name], i) => [name, own + i.toString(36)])
  );
  const tight = art
    .replace(/<(linear|radial)Gradient id="([^"]+)".*?<\/\1Gradient>/gs, (all, _, name) =>
      used.has(name)
        ? all.replace(/ ([xy]1|offset)="0%?"/g, '').replace(/(\d+)%/g, (whole, v) => v / 100)
        : ''
    )
    .replace(/ d="([^"]*)"/g, (_, way) => {
      const steps = way.replace(/-?\d*\.\d+/g, short(1)).replace(/\s+/g, ' ');
      return ` d="${steps
        .replace(/ ?([a-z]) ?/gi, '$1')
        .replace(/ -/g, '-')
        .trim()}"`;
    })
    .replace(/-?\d*\.\d{3,}/g, short(2))
    .replace(
      /( id="|url\(#|href="#)([^")]+)/g,
      (_, before, name) => before + (names.get(name) ?? name)
    )
    .replace(/ stroke-line(cap|join)="round"/g, '')
    .replace(/ ?(scale\(1 1\)|rotate\(-?0( [^)]*)?\))| opacity="1"/g, '')
    .replace(/ transform=" *"/g, '')
    .replace(/\s+(\/?>)/g, '$1')
    .replace(/\s{2,}/g, ' ');
  return `<g stroke-linecap="round" stroke-linejoin="round">${tight}</g>`;
}

/** A short name for a text. The same outline gets the same id in every frame and in any order. */
function named(text) {
  let hash = 7;
  for (let i = 0; i < text.length; i++) hash = (Math.imul(hash, 31) + text.charCodeAt(i)) | 0;
  return 'o' + ((hash >>> 0) % 36 ** 5).toString(36);
}

// A scale with two decimals is too coarse: a big thing would jerk. So it is written in hundredths.
function sized(x, y) {
  if (Math.abs(x - 1) + Math.abs(y - 1) < 0.0005) return '';
  return n(x) === x && n(y) === y
    ? ` scale(${x} ${y})`
    : ` scale(${xy(100 * x, 100 * y)}) scale(.01)`;
}

function brushes(scope) {
  const id = (name) => scope + name;
  const url = (name) => `url(#${id(name)})`;
  const paint = (tone) => (/^(#|url|none)/.test(tone) ? tone : url(tone));
  const faint = (opacity, of = '') => (opacity < 1 ? ` ${of}opacity="${n(opacity)}"` : '');
  const defined = (name, way) =>
    `<clipPath id="${id(name)}"><path id="${id(name)}p" d="${way}"/></clipPath>`;
  const again = (name, more) => `<use href="#${id(name)}p" ${more}/>`;
  // The middle colours of the gradients that a picture defines itself.
  const mixed = {};
  const ink = (tone) => inkOf(colors[tone] ?? mixed[tone] ?? (isColor(tone) ? tone : dark));

  const k = {
    /** The colour of a tone where no light falls, for folds, grooves and creases on it. */
    ink,
    /** The id of a paint or a clip path of your own, so that many pictures can share a page. */
    id,
    /** The same id as a fill: url(#…). */
    url,
    /** Fills an outline. */
    path: (way, tone, opacity = 1) =>
      `<path d="${way}" fill="${paint(tone)}"${faint(opacity, 'fill-')}/>`,
    /** Draws a line with round ends, in the flat colour of the tone. */
    line: (way, tone, width = 6, opacity = 1) =>
      `<path d="${way}" fill="none" stroke="${colors[tone] ?? paint(tone)}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"${faint(opacity, 'stroke-')}/>`,
    /** An ellipse. */
    oval: (x, y, rx, ry, tone, opacity = 1) =>
      `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${paint(tone)}"${faint(opacity, 'fill-')}/>`,
    /** Puts art that is drawn around 0 0 to x y, turned, scaled, squashed or see-through. */
    at: (x, y, art, { angle = 0, scale = 1, sx = 1, sy = 1, opacity = 1 } = {}) =>
      !art || opacity < 0.01 || !scale
        ? ''
        : `<g transform="translate(${xy(x, y)})${n(angle) ? ` rotate(${n(angle)})` : ''}${sized(sx * scale, sy * scale)}"${faint(opacity)}>${art}</g>`,
    /**
     * A chubby thing: the light from the top left and a crescent of shade along the far edge. `shade`
     * is its width, or [x, y] for a thing that is turned later. The shade takes its colour from the
     * tone, `color` sets another one.
     */
    solid(way, tone, shade = 7, color = ink(tone)) {
      const name = named(way);
      const [far, low] = Array.isArray(shade) ? shade : [shade, shade];
      const fill = `fill="${paint(tone)}"`;
      return (
        `${defined(name, way)}<g clip-path="${url(name)}">${again(name, fill)}` +
        again(name, `fill="${color}" fill-opacity=".45"`) +
        `${again(name, `x="${n(-far)}" y="${n(-low)}" ${fill}`)}</g>`
      );
    },
    /** A hollow with art in it. Its near edge throws a shade inside. */
    inset(way, tone, depth = 5, art = '') {
      const name = named(way);
      const edge = `x="${n(0.41 * depth)}" y="${n(0.41 * depth)}" fill="none" stroke="${ink(tone)}" stroke-opacity=".45" stroke-width="${n(1.18 * depth)}"`;
      return `${defined(name, way)}<g clip-path="${url(name)}">${again(name, `fill="${paint(tone)}"`)}${art}${again(name, edge)}</g>`;
    },
    /** Only the part of the art inside an outline. */
    clip: (way, art) => `${defined(named(way), way)}<g clip-path="${url(named(way))}">${art}</g>`,
    /** The art without the part under an outline: a bite, a hole. */
    cut: (way, art) =>
      `<mask id="${id(named(way))}m"><path d="M-300-300H780V660H-300Z" fill="#fff"/><path d="${way}"/></mask>` +
      `<g mask="url(#${id(named(way))}m)">${art}</g>`,
    /** Defines a paint of your own from colours, light first. Then its name is a tone. */
    gradient(name, stops, direction = 'x2=".4" y2="1"') {
      mixed[name] = stops[Math.floor(stops.length / 2)];
      const stop = (c, i) =>
        `<stop${i ? ` offset="${n(i / (stops.length - 1))}"` : ''} stop-color="${c}"/>`;
      return `<linearGradient id="${id(name)}" ${direction}>${stops.map(stop).join('')}</linearGradient>`;
    },
    /** Defines a round glow of one colour that fades to its edge. Then its name is a tone. */
    halo: (name, color, strength = 0.8) =>
      `<radialGradient id="${id(name)}"><stop stop-color="${color}" stop-opacity="${n(strength)}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`,
    /** The soft shade of a thing that stands on the ground at x y. rx is half its width. */
    shadow: (x, y, rx, strength = 1) => k.oval(x, y, rx, 0.17 * rx, 'shade', strength),
    /** Digits, single capitals and ? ! : + - ° around x y. size is their height. */
    write(text, x, y, size, tone = 'navy', bold = 22) {
      const s = size / (100 + bold);
      const cells = [...String(text)].map((sign) => {
        if (!signs[sign]) throw Error('The kit cannot write ' + sign);
        return signs[sign];
      });
      const gap = bold + 14;
      let left = -(cells.reduce((sum, [w]) => sum + w, 0) + gap * (cells.length - 1)) / 2;
      const ways = cells.map(([w, way]) => {
        const middle = left + w / 2;
        left += w + gap;
        const move = (_, a, b) => ' ' + xy(x + s * (middle + Number(a)), y + s * b);
        return way.replace(/(-?[\d.]+) ?(-?[\d.]+)/g, move);
      });
      return k.line(ways.join(''), tone, s * bold);
    },
  };
  return k;
}

function stage(k, scope) {
  const paints =
    Object.entries(shades)
      .map(([name, stops]) => k.gradient(name, stops))
      .join('') +
    `<radialGradient id="${k.id('shade')}"><stop stop-color="${dark}" stop-opacity=".42"/><stop offset=".5" stop-color="${dark}" stop-opacity=".3"/><stop offset="1" stop-color="${dark}" stop-opacity="0"/></radialGradient>` +
    k.halo('glow', '#fffbe8', 0.95);

  function perform(name, act, t, { flip = false, on = 1, gaze = { x: 0, y: 0 }, take = 1 }) {
    const member = memberOf(name);
    const phase = isPresence(act) || isDoing(act) ? t - Math.floor(t) : clamp(t);
    const looks = { x: flip ? -gaze.x : gaze.x, y: gaze.y };
    const art = pose(member, act, phase, { shadow: false, take, gaze: looks, on });
    return { member, art, jump: member.lift?.(act, phase, take) ?? 0 };
  }

  return {
    /**
     * The coloured air with two big soft shapes and the ground, and the paints of all tones. Every
     * picture starts with it. `to` and `by` (0…1) blend it into another tone: day into dusk.
     */
    backdrop(tone, { ground = 292, shape = true, to = tone, by = 0 } = {}) {
      const [light, air, near, far, edge, front] = tones[tone].map((c, i) =>
        blend(c, tones[to][i], by)
      );
      const sun = lerp(sunlight[tone] ?? 0.7, sunlight[to] ?? 0.7, by);
      const [close, behind] = shapes[tone];
      const hill = `M0 ${n(ground + 6)}Q240 ${n(ground - 16)} 480 ${n(ground + 6)}V360H0Z`;
      const late = lerp(tone === 'night' ? 1 : 0, to === 'night' ? 1 : 0, by);
      return (
        `<defs>${paints}${k.gradient('air', [light, air], 'x2=".7" y2="1"')}${k.gradient('floor', [edge, front], 'x2="0" y2="1"')}</defs>` +
        k.path('M0 0H480V360H0Z', 'air') +
        (shape ? k.path(behind, far) + k.path(close, near) : '') +
        k.oval(90, 20, 300, 230, 'glow', sun) +
        (late > 0.5 ? k.line(stars, '#fff6dc', 3.4, 1.3 * late - 0.65) : '') +
        // Light falls on the ground where the actors stand.
        (ground
          ? k.path(hill, 'floor') +
            k.clip(hill, k.oval(215, ground + 26, 270, 44, 'glow', 0.4 * sun))
          : '')
      );
    },
    /**
     * A character with its feet at x y. `height` goes from the feet to the top of the head. `lift`
     * raises it above its shadow, `lean` tips it around the feet, `sx` and `sy` squash it, `wear` is
     * art around 0 0 at the top of the head, in hundredths of the height, that turns with the head.
     */
    actor(name, act, t, options = {}) {
      const { x = 240, y = 316, height = 200, flip = false, lift = 0, lean = 0 } = options;
      const { sx = 1, sy = 1, wear = '', shadow = 1 } = options;
      const { member, art, jump } = perform(name, act, t, options);
      const { tall } = cast[name];
      const scale = height / tall;
      const air = jump + lift / scale;
      const [middle, wide] = member.floor;
      // Two of the same character need different ids. They differ in their act or their place.
      const own = `${scope}${act[0]}${act.at(-1)}${Math.round(x / 60) + 9}${member.prefix}`;
      const face = wear && faceOf(name, art);
      const hat = wear && k.at(...face.crown, wear, { angle: face.angle, scale: tall / 100 });
      return (
        k.shadow(
          x,
          y,
          scale * Math.max(0.3 * wide, wide - 0.5 * air),
          shadow * Math.max(0.3, 1 - air / 260)
        ) +
        k.at(x, y - lift, k.at(-middle, -505, shorten(art, own) + hat), {
          angle: lean,
          sx: (flip ? -scale : scale) * sx,
          sy: scale * sy,
        })
      );
    },
    /**
     * Where the head of the same actor is: { crown, mouth, voice, angle }, the first three as { x, y }.
     * `voice` is just in front of the mouth: the tail of a speech bubble ends there and leaves the face
     * free. Pass the same options as to `actor`.
     */
    face(name, act, t, options = {}) {
      const { x = 240, y = 316, height = 200, flip = false, lift = 0, lean = 0 } = options;
      const { sx = 1, sy = 1 } = options;
      const { member, art } = perform(name, act, t, options);
      const { crown, mouth, voice, angle } = faceOf(name, art);
      const scale = height / cast[name].tall;
      const move = [
        shifted(x, y - lift),
        spun(lean),
        [(flip ? -scale : scale) * sx, 0, 0, scale * sy, 0, 0],
        shifted(-member.floor[0], -505),
      ].reduce(chain);
      const place = (p) => {
        const [px, py] = applied(move, p);
        return { x: px, y: py };
      };
      const tilted = lean + (flip ? -angle : angle);
      return { crown: place(crown), mouth: place(mouth), voice: place(voice), angle: tilted };
    },
    /**
     * A prop of the studio, made for a character 450 px tall, around its grip: book, newspaper,
     * block, puzzle, notebook, pencil, microphone, magnifier, phone, card, sound, waves. `details`
     * are its arguments in props.mjs, `accent` is the tone of its cover.
     */
    prop(name, details = [], accent = 'coral') {
      const props = studioProps('', colors[accent] ?? accent);
      return shorten(props.defs + props[name](...details), `${scope}${named(name + accent)}-`);
    },
  };
}

// What one sees through a window or an open door.
const views = {
  day: ['#d9f1fd', '#a8dbf8', '#7fc2ee'],
  dusk: ['#8a6bb0', '#ee8b86', '#ffd08a'],
  night: ['#262b5a', '#3b4380', '#5b67ab'],
  room: ['#fffdf0', '#fff0bd', '#ffd98a'],
};
// What a sign in a row of the planner stands for: a block of a colour.
const blocks = {
  c: 'coral',
  o: 'orange',
  g: 'gold',
  l: 'leaf',
  t: 'teal',
  s: 'sky',
  b: 'blue',
  n: 'navy',
  p: 'plum',
  k: 'pink',
  w: 'wine',
};

/**
 * A door or the wing of a window that swings towards us on its hinge. Points on it are given as
 * [from the hinge to the free edge, from the top to the bottom], both from 0 to 1.
 */
function wing({ hinge, w, top, bottom, open, eye, far, most, thick = 0 }) {
  const turn = most * open;
  const project = ([u, v, back = 0]) => {
    const near = far / (far - u * Math.abs(w) * Math.sin(turn) + back * Math.cos(turn));
    const px = hinge + u * w * Math.cos(turn) + Math.sign(w) * back * Math.sin(turn);
    return [eye[0] + (px - eye[0]) * near, eye[1] + (lerp(top, bottom, v) - eye[1]) * near];
  };
  const shape = (corners, r) => soft(corners.map(project), r);
  return {
    point: (u, v) => project([u, v]),
    /** Four corners on its front. */
    box: (u0, v0, u1, v1, r) => {
      const corners = [
        [u0, v0],
        [u1, v0],
        [u1, v1],
        [u0, v1],
      ];
      return shape(corners, r);
    },
    /** The narrow side at the free edge, which shows up as it opens. */
    side: (r) => {
      const corners = [
        [0.99, 0],
        [1, 0, thick],
        [1, 1, thick],
        [0.99, 1],
      ];
      return shape(corners, r);
    },
    dim: Math.sin(turn),
  };
}

function timepieces(k) {
  const { path, line, oval, at, solid, inset, write } = k;

  function dial(r, { time, hour = 10, minute = 10, since, numerals = false }) {
    const now = time ?? hour + minute / 60;
    const passed = since === undefined ? 0 : Math.min(now - since, 11.99);
    const tip = (turn, far) => xy(...around(turn, far * r));
    const hand = (turn, far, width) => line(`M0 0L${tip(turn, far)}`, 'navy', width * r);
    const ticks = (hours, from, to) =>
      hours.map((h) => `M${tip(h / 12, from)}L${tip(h / 12, to)}`).join('');
    const quarters = [12, 3, 6, 9];
    const [start, end] = [since / 12, (since + passed) / 12];
    const slice = `M0 0L${tip(start, 0.88)}A${n(0.88 * r)} ${n(0.88 * r)} 0 ${passed > 6 ? 1 : 0} 1 ${tip(end, 0.88)}Z`;
    return (
      inset(disc(0, 0, r), 'cream', 0.09 * r) +
      (passed > 0.01 ? path(slice, colors.coral, 0.6) : '') +
      (numerals
        ? quarters.map((h) => write(h, ...around(h / 12, 0.7 * r), 0.32 * r)).join('')
        : line(ticks(quarters, 0.7, 0.8), 'navy', 0.11 * r)) +
      line(ticks([1, 2, 4, 5, 7, 8, 10, 11], 0.78, 0.79), 'navy', 0.07 * r, 0.55) +
      hand(now / 12, 0.43, 0.155) +
      hand(time === undefined ? minute / 60 : time % 1, 0.68, 0.11) +
      oval(0, 0, 0.12 * r, 0.12 * r, 'coral')
    );
  }
  function rimmed(r, tone, options) {
    const [from, to] = [around(-0.19, 0.885 * r), around(-0.07, 0.885 * r)];
    const gleam = `M${xy(...from)}A${n(0.885 * r)} ${n(0.885 * r)} 0 0 1 ${xy(...to)}`;
    return (
      solid(disc(0, 0, r), tone, 0.09 * r) +
      line(gleam, shine, 0.07 * r, 0.75) +
      dial(0.77 * r, options)
    );
  }

  function block(sign, { x, y, w, h }) {
    const size = Math.min(w, h);
    const box = pill(x, y, w, h, 0.2 * size);
    if (blocks[sign]) {
      const bar = d`M${x - 0.28 * w} ${y - h / 2 + 0.22 * size}H${x + 0.08 * w}`;
      return solid(box, blocks[sign], 0.07 * w) + line(bar, shine, 0.1 * size, 0.75);
    }
    if (sign === '*')
      return (
        oval(x, y, 1.1 * w, 1.1 * h, 'glow') + path(box, '#fffdf4') + line(box, 'gold', 0.09 * size)
      );
    const empty = inset(box, sign === 'x' ? '#e3d5c3' : '#f3e2c6', 0.07 * w);
    const written = { x: k.cross, v: k.check, '?': k.question };
    return empty + (written[sign]?.(x, y, 0.32 * size) ?? '');
  }

  return {
    /**
     * A clock around x y. `hour` and `minute`, or `time` in hours: 2.5 is half past two. `since` (an
     * hour) paints the time that has passed up to now. `bells` make it an alarm clock that stands
     * 1.2 r below y, `ring` (0…1) shakes it in the rhythm of `t`.
     */
    clock(x, y, r, options = {}) {
      const { tone = 'coral', bells = false, ring = 0, t = 0, angle = 0 } = options;
      const stem = d`M0 ${0.22 * r}V0`;
      const dome = d`M${-0.44 * r} 0C${-0.44 * r} ${-0.56 * r} ${0.44 * r} ${-0.56 * r} ${0.44 * r} 0Q0 ${0.13 * r} ${-0.44 * r} 0Z`;
      const gleam = d`M${-0.3 * r} ${-0.14 * r}Q${-0.25 * r} ${-0.28 * r} ${-0.1 * r} ${-0.33 * r}`;
      const bell = (side) =>
        at(
          side * 0.58 * r,
          -0.92 * r,
          line(stem, 'navy', 0.14 * r) +
            oval(0, -0.42 * r, 0.075 * r, 0.07 * r, 'navy') +
            solid(dome, 'gold', 0.08 * r) +
            line(gleam, shine, 0.07 * r, 0.8),
          { angle: 34 * side }
        );
      const leg = (side) => d`M${side * 0.55 * r} ${0.8 * r}L${side * 0.72 * r} ${1.11 * r}`;
      const hammer =
        line(d`M0 0V${-0.26 * r}`, 'navy', 0.12 * r) +
        oval(0, -0.32 * r, 0.17 * r, 0.12 * r, 'navy');
      const alarm = () =>
        line(leg(-1) + leg(1), 'navy', 0.17 * r) +
        at(0, -r, hammer, { angle: 21 * ring * swing(t, 24) }) +
        bell(-1) +
        bell(1);
      return at(
        x,
        y,
        (bells ? alarm() : oval(0.1 * r, 0.16 * r, r, r, dark, 0.13)) + rimmed(r, tone, options),
        { angle: angle + 7 * ring * swing(t, 12) }
      );
    },
    /** A wrist watch around x y, 4.4 r high with its strap. Takes the time like the clock. */
    watch(x, y, r, options = {}) {
      const { tone = 'gold', strap = 'wine', angle = 0 } = options;
      const holes = [1.35, 1.62, 1.89].map((v) => d`M0 ${v * r}v.1`).join('');
      return at(
        x,
        y,
        solid(pill(0, 0, 1.15 * r, 4.4 * r, 0.42 * r), strap, 0.09 * r) +
          line(holes, dark, 0.13 * r, 0.45) +
          line(pill(0, -1.72 * r, 0.86 * r, 0.42 * r, 0.12 * r), 'gold', 0.12 * r) +
          path(pill(1.04 * r, 0, 0.26 * r, 0.34 * r, 0.09 * r), 'gold') +
          rimmed(r, tone, options),
        { angle }
      );
    },
    /** A phone around x y. `screen` is art around 0 0 in the middle of its glass, 0.45 h wide. */
    phone(x, y, h, { screen = '', tone = 'navy', glass = 'paper', angle = 0 } = {}) {
      const w = 0.54 * h;
      const gleam = d`M${-w / 2 + 0.022 * h} ${-0.24 * h}V${-0.36 * h}`;
      return at(
        x,
        y,
        path(pill(w / 2, -0.14 * h, 0.05 * h, 0.16 * h, 0.02 * h), deep(tone)) +
          solid(pill(0, 0, w, h, 0.11 * h), tone, 0.028 * h) +
          inset(pill(0, 0, w - 0.09 * h, 0.91 * h, 0.07 * h), glass, 0.025 * h, screen) +
          path(pill(0, -0.415 * h, 0.15 * h, 0.028 * h, 0.014 * h), 'navy') +
          line(gleam, shine, 0.014 * h, 0.6),
        { angle }
      );
    },
    /** A tear-off calendar around x y. `tear` (0…1) rips the page `day` off, `next` is under it. */
    calendar(x, y, w, { day = '7', next = '', tear = 0, tone = 'coral' } = {}) {
      const [h, head] = [1.12 * w, 0.27 * w];
      const middle = y + head / 2;
      const sheet = (dy, wide, color) =>
        path(pill(x, middle + dy * w, wide * w, h - head, 0.09 * w), color);
      const page = (sign) =>
        solid(pill(0, 0, w, h - head, 0.09 * w), 'paper', 0.035 * w) +
        write(sign, 0, 0.02 * w, 0.52 * w);
      const ring = (side, dx, end) =>
        d`M${x + (0.26 * side + dx) * w} ${y - h / 2 - 0.05 * w}V${y - h / 2 + end * w}`;
      const fall = tear * tear;
      return (
        path(pill(x + 0.05 * w, y + 0.09 * w, w, h, 0.12 * w), dark, 0.13) +
        sheet(0.07, 0.88, '#d9ab74') +
        sheet(0.035, 0.94, '#f0cf9e') +
        (tear > 0 ? at(x, middle, page(next)) : '') +
        at(x - 0.35 * w * fall, middle + 1.1 * w * fall, page(day), {
          angle: -34 * tear,
          opacity: 1 - ramp(tear, 0.65, 1),
        }) +
        solid(pill(x, y - h / 2 + 0.55 * head, 1.04 * w, 1.1 * head, 0.1 * w), tone, 0.04 * w) +
        line(ring(-1, 0, 0.12) + ring(1, 0, 0.12), '#7f8b9c', 0.075 * w) +
        line(ring(-1, -0.012, 0.1) + ring(1, -0.012, 0.1), '#eef2f4', 0.03 * w)
      );
    },
    /**
     * A week around x y. `days` are the letters of the columns. Each string in `rows` is a row, a sign
     * for each day: c coral, o orange, g gold, l leaf, t teal, s sky, b blue, n navy, p plum, k pink,
     * w wine, `.` free, `*` highlighted, `x` crossed out, `v` done, `?`. The same colour one below the
     * other is one long block.
     */
    planner(x, y, w, h, { days = 'PWŚCP', rows = [], tone = 'coral' } = {}) {
      const cell = (col, row) => k.cell(x, y, w, h, { days, rows }, col, row);
      const { gap, head } = cell(0, 0);
      const top = y - h / 2;
      // What shines comes last: its light falls on all its neighbours.
      const column = (col, shining) =>
        rows.map((week, row) => {
          const sign = week[col] ?? '.';
          const same = (other) => blocks[sign] && rows[other]?.[col] === sign;
          if (same(row - 1) || (sign === '*') !== shining) return '';
          let last = row;
          while (same(last + 1)) last++;
          const { h: high, ...place } = cell(col, row);
          const more = (last - row) * (high + gap);
          return block(sign, { ...place, y: place.y + more / 2, h: high + more });
        });
      const heads = [...days].map((day, col) => ({ day, x: cell(col, 0).x }));
      const ring = (dx, end) =>
        heads.map((one) => d`M${one.x + dx * w} ${top - 0.022 * w}V${top + end * w}`).join('');
      return (
        path(pill(x + 0.025 * w, y + 0.04 * w, w, h, 0.05 * w), dark, 0.13) +
        solid(pill(x, y, w, h, 0.05 * w), 'paper', 0.018 * w) +
        solid(pill(x, top + head / 2, w, head, 0.05 * w), tone, 0.014 * w) +
        heads
          .map((one) => write(one.day, one.x, top + 0.56 * head, 0.46 * head, '#fff8ea'))
          .join('') +
        line(ring(0, 0.012), '#7f8b9c', 0.028 * w) +
        line(ring(-0.004, 0.006), '#eef2f4', 0.01 * w) +
        [false, true].flatMap((last) => heads.flatMap((_, col) => column(col, last))).join('')
      );
    },
    /** Where a cell of the same planner lies: { x, y } of its middle and { w, h }. */
    cell(x, y, w, h, { days = 'PWŚCP', rows = [] }, col, row) {
      const [edge, gap, head] = [0.035 * w, 0.016 * w, 0.15 * w];
      const wide = (w - 2 * edge - (days.length - 1) * gap) / days.length;
      const high = (h - head - 2 * edge - (rows.length - 1) * gap) / rows.length;
      return {
        x: x - w / 2 + edge + wide / 2 + col * (wide + gap),
        y: y - h / 2 + head + edge + high / 2 + row * (high + gap),
        w: wide,
        h: high,
        gap,
        head,
      };
    },
  };
}

function papers(k) {
  const { path, line, at, clip, solid, ink } = k;
  const lifted = (way, w, h) => at(0.02 * w, 0.05 * h, path(way, dark, 0.13));
  const from = (to, x, y) => (Array.isArray(to) ? [to[0] - x, to[1] - y] : [to.x - x, to.y - y]);

  return {
    /** A speech bubble around x y with art around 0 0 in it. `to` is the tip of its tail, [x, y] or { x, y }. */
    speech(x, y, w, h, icon = '', { to = [x - 0.34 * w, y + 0.86 * h], tone = 'paper' } = {}) {
      const [tx, ty] = from(to, x, y);
      const [a, b, size] = [w / 2, h / 2, Math.min(w, h)];
      const [r, root] = [0.38 * size, 0.17 * size];
      const upright = Math.abs(ty) * w > Math.abs(tx) * h;
      const side = upright ? (ty > 0 ? 'down' : 'up') : tx > 0 ? 'right' : 'left';
      const reach = Math.max(0, (upright ? a : b) - r - root);
      const foot = clamp(0.5 * (upright ? tx : ty), -reach, reach);
      // The tail bends: it leaves the bubble straight and turns to the mouth on its way.
      const tail = (name, [px, py], [qx, qy]) => {
        if (side !== name) return '';
        const way = (vx, vy, u) =>
          upright
            ? xy(lerp(vx, tx, u), lerp(vy, ty, 0.62))
            : xy(lerp(vx, tx, 0.62), lerp(vy, ty, u));
        return `L${xy(px, py)}Q${way(px, py, 0.3)} ${xy(tx, ty)}Q${way(qx, qy, 0.3)} ${xy(qx, qy)}`;
      };
      const corner = (px, py) => `A${n(r)} ${n(r)} 0 0 1 ${xy(px, py)}`;
      const bubble =
        `M${xy(-a + r, -b)}${tail('up', [foot - root, -b], [foot + root, -b])}` +
        `H${n(a - r)}${corner(a, -b + r)}${tail('right', [a, foot - root], [a, foot + root])}` +
        `V${n(b - r)}${corner(a - r, b)}${tail('down', [foot + root, b], [foot - root, b])}` +
        `H${n(-a + r)}${corner(-a, b - r)}${tail('left', [-a, foot + root], [-a, foot - root])}` +
        `V${n(-b + r)}${corner(-a + r, -b)}Z`;
      return at(x, y, lifted(bubble, w, h) + solid(bubble, tone, 0.035 * h) + icon);
    },
    /** A thought around x y with art around 0 0 in it. Two small clouds lead to `to`, the head. */
    thought(x, y, w, h, icon = '', { to = [x - 0.5 * w, y + 0.95 * h], tone = 'paper' } = {}) {
      const [tx, ty] = from(to, x, y);
      const p = (i) => {
        const [px, py] = around((i + 0.5) / 8, 1);
        return [0.41 * w * px, 0.36 * h * py];
      };
      const puffs = range(8).map((i) => {
        const [[ax, ay], [bx, by]] = [p(i), p(i + 1)];
        const bow = n(0.6 * Math.hypot(bx - ax, by - ay));
        return `A${bow} ${bow} 0 0 1 ${xy(bx, by)}`;
      });
      const cloud = `M${xy(...p(0))}${puffs.join('')}Z`;
      const edge = 1 / Math.max(Math.abs(tx) / (0.5 * w), Math.abs(ty) / (0.47 * h), 1);
      const small = [0.25, 0.68].map((u, i) => {
        const r = h * (0.11 - 0.04 * i);
        return solid(disc(lerp(edge * tx, tx, u), lerp(edge * ty, ty, u), r), tone, 0.3 * r);
      });
      return at(x, y, lifted(cloud, w, h) + small.join('') + solid(cloud, tone, 0.05 * h) + icon);
    },
    /** An envelope around x y. `open` (0…1) lifts the flap and lets a page out, `sheet` is on it. */
    letter(x, y, w, { open = 0, sheet = '', tone = 'cream', seal = 'coral' } = {}) {
      const h = 0.68 * w;
      const [a, b] = [w / 2, h / 2];
      const out = ramp(open, 0.45, 1);
      const flap = Math.cos(Math.PI * ramp(open, 0, 0.5));
      const inner = ink(tone);
      const body = pill(0, 0, w, h, 0.07 * w);
      const lid = (reach, rise) =>
        soft(
          [
            [-reach * a, -b - rise * h],
            [reach * a, -b - rise * h],
            [0, -b + 0.64 * h * (flap || 0.01)],
          ],
          0.07 * w
        );
      const pocket = soft(
        [
          [-a, -0.48 * h],
          [0, 0.16 * h],
          [a, -0.48 * h],
          [a, b],
          [-a, b],
        ],
        0.07 * w
      );
      const page =
        solid(pill(0, 0, 0.84 * w, 0.9 * h, 0.04 * w), 'paper', 0.02 * w) + at(0, -0.16 * h, sheet);
      const fold = (side) => d`M${side * 0.45 * w} ${b - 0.05 * w}L${side * 0.09 * w} ${0.1 * h}`;
      const closed = () =>
        at(0, 0.035 * h, path(lid(1.14, 0.1), inner, 0.35)) + solid(lid(1.14, 0.1), tone, 0.02 * w);
      return at(
        x,
        y,
        at(0.03 * w, 0.05 * w, path(body, dark, 0.13)) +
          (flap < 0 ? solid(lid(0.97, -0.03), tone, 0.02 * w) : '') +
          path(body, tone) +
          path(body, inner, 0.62) +
          (out ? at(0, -0.62 * h * out, page) : '') +
          solid(pocket, tone, 0.035 * w) +
          line(fold(-1) + fold(1), inner, 0.012 * w, 0.4) +
          (flap >= 0 ? clip(body, closed()) : '') +
          (flap > 0 && seal
            ? at(0, -b + 0.56 * h * flap, k.heart(0, 0, 0.1 * w, seal), { sy: flap })
            : '')
      );
    },
    /** A ticket around x y. `mark` is art around 0 0 on it, a star by default. `torn` 0…1. */
    ticket(x, y, w, { tone = 'gold', mark = '', torn = 0, angle = 0 } = {}) {
      const [b, r, bite, cut] = [0.24 * w, 0.05 * w, 0.055 * w, 0.2 * w];
      const corner = (px, py) => `A${n(r)} ${n(r)} 0 0 1 ${xy(px, py)}`;
      const nick = (px, py) => `A${n(bite)} ${n(bite)} 0 0 0 ${xy(px, py)}`;
      const big =
        `M${xy(-w / 2 + r, -b)}H${n(cut - bite)}${nick(cut, -b + bite)}V${n(b - bite)}` +
        `${nick(cut - bite, b)}H${n(-w / 2 + r)}${corner(-w / 2, b - r)}V${n(-b + r)}` +
        `${corner(-w / 2 + r, -b)}Z`;
      const stub =
        `M${xy(cut + bite, -b)}H${n(w / 2 - r)}${corner(w / 2, -b + r)}V${n(b - r)}` +
        `${corner(w / 2 - r, b)}H${n(cut + bite)}${nick(cut, b - bite)}V${n(-b + bite)}` +
        `${nick(cut + bite, -b)}Z`;
      const rule = (side) => d`M${-0.4 * w} ${side * 0.158 * w}H${0.09 * w}`;
      const bars = [0.29, 0.34, 0.39].map((u) => d`M${u * w} ${-0.11 * w}V${0.11 * w}`);
      const holes = range(5).map((i) => d`M${cut} ${(-0.13 + 0.065 * i) * w}v.1`);
      const away = (art) => at(0.25 * w * torn, 0.04 * w * torn, art, { angle: 14 * torn });
      return at(
        x,
        y,
        at(0.02 * w, 0.045 * w, path(big, dark, 0.13) + away(path(stub, dark, 0.13))) +
          solid(big, tone, 0.035 * w) +
          line(rule(-1) + rule(1), shine, 0.022 * w, 0.7) +
          at(-0.155 * w, 0, mark || k.star(0, 0, 0.082 * w, shine)) +
          away(solid(stub, tone, 0.035 * w) + line(bars.join(''), shine, 0.022 * w, 0.8)) +
          (torn ? '' : line(holes.join(''), dark, 0.022 * w, 0.4)),
        { angle }
      );
    },
  };
}

function rooms(k) {
  const { path, line, oval, at, clip, solid, inset, shadow, ink } = k;
  // The view gets its own paint, next to the thing that shows it.
  const view = (name) => k.gradient('see-' + name, views[name], 'x2=".1" y2="1"');
  const lip = (way, dx, dy, tone, opacity) => at(dx, dy, path(way, tone, opacity));

  return {
    /**
     * A door on the ground at x y. `open` (0…1) swings it towards us and lets light out. The hinge is
     * on the left, on the right with `flip`. `room` is what is behind it: 'room', 'day', 'dusk',
     * 'night' or a tone. `inside` is art in there, around 0 0 in the middle of the doorstep.
     */
    door(x, y, h, options = {}) {
      const { open = 0, tone = 'coral', frame = 'cream', flip = false } = options;
      const { room = 'room', inside = '' } = options;
      const [w, edge, side] = [0.54 * h, 0.065 * h, flip ? -1 : 1];
      const place = { hinge: (-side * w) / 2, w: side * w, top: -h, bottom: 0, thick: 0.045 * h };
      const leaf = wing({ ...place, open, eye: [0, -0.5 * h], far: 4 * h, most: 1.25 });
      const r = 0.012 * h;
      const whole = leaf.box(0, 0, 1, 1, r);
      // A groove, and in it a field that stands out again.
      const panel = (v0, v1) => {
        const groove = leaf.box(0.15, v0, 0.85, v1, 0.035 * h);
        const field = leaf.box(0.22, v0 + 0.04, 0.78, v1 - 0.04, 0.022 * h);
        return (
          lip(groove, 0.006 * h, 0.007 * h, shine, 0.35) +
          path(groove, tone) +
          path(groove, ink(tone), 0.45) +
          path(field, tone)
        );
      };
      const [kx, ky] = leaf.point(0.89, 0.52);
      const thin = Math.cos(1.05 * open);
      const knob =
        oval(kx + 0.01 * h, ky + 0.016 * h, 0.04 * h * thin, 0.04 * h, dark, 0.28) +
        oval(kx, ky, 0.04 * h * thin, 0.04 * h, 'gold') +
        oval(kx - 0.012 * h * thin, ky - 0.014 * h, 0.012 * h * thin, 0.012 * h, shine, 0.9);
      const light = ramp(open, 0, 0.35);
      const floor = d`M${-w / 2} 0H${w / 2}L${0.92 * w} ${0.26 * h}H${-0.82 * w}Z`;
      const post = w / 2 + edge;
      const arch = 0.11 * h;
      const posts = d`M${-post} 0V${-h - edge + arch}Q${-post} ${-h - edge} ${-post + arch} ${-h - edge}H${post - arch}Q${post} ${-h - edge} ${post} ${-h - edge + arch}V0Z`;
      const hole = d`M${-w / 2} 0V${-h}H${w / 2}V0Z`;
      const step = pill(0, 0.004 * h, w + 3.4 * edge, 0.05 * h, 0.02 * h);
      const shown = views[room] ? 'see-' + room : room;
      return at(
        x,
        y,
        at(0.035 * h, 0.03 * h, path(posts, dark, 0.13)) +
          (light ? oval(0, -0.45 * h, 1.1 * w, 0.74 * h, 'glow', 0.6 * light) : '') +
          solid(posts, frame, 0.022 * h) +
          (open > 0.01
            ? (views[room] ? view(room) : '') + inset(hole, shown, 0.035 * h, inside)
            : '') +
          path(pill(0.01 * h, 0.03 * h, w + 3.4 * edge, 0.05 * h, 0.02 * h), dark, 0.2) +
          solid(step, frame, [0.02 * h, 0.018 * h]) +
          (light ? clip(floor, oval(0, 0, 1.25 * w, 0.29 * h, 'glow', light)) : '') +
          (open > 0.01 ? path(leaf.side(r), tone) + path(leaf.side(r), shine, 0.3) : '') +
          path(whole, tone) +
          panel(0.07, 0.43) +
          panel(0.58, 0.93) +
          (open > 0.01 ? path(whole, ink(tone), 0.3 * leaf.dim) : '') +
          knob
      );
    },
    /**
     * A window around x y with a sill. `open` (0…1) swings its wings out. `sky` is 'day', 'dusk' or
     * 'night', `inside` art around 0 0 behind the glass, `shutters` a tone for wooden wings.
     */
    window(x, y, w, h, options = {}) {
      const { open = 0, sky = 'day', inside = '', tone = 'cream', shutters } = options;
      const edge = 0.075 * w;
      const body = shutters ?? tone;
      const r = 0.02 * w;
      const half = (side) => {
        const place = { hinge: (side * w) / 2, w: (-side * w) / 2, top: -h / 2, bottom: h / 2 };
        const leaf = wing({ ...place, open, eye: [0, 0], far: 3 * w, most: 2.2 });
        const whole = leaf.box(0, 0, 1, 1, r);
        const slat = (i) => {
          const gap = leaf.box(0.18, 0.1 + 0.2 * i, 0.82, 0.24 + 0.2 * i, r);
          return lip(gap, 0, 0.022 * w, shine, 0.4) + path(gap, body) + path(gap, ink(body), 0.55);
        };
        const glass = () =>
          path(leaf.box(0.17, 0.09, 0.83, 0.91, r), sky === 'night' ? '#55609f' : '#cfeafb') +
          path(leaf.box(0.25, 0.15, 0.44, 0.56, r), '#ffffff', 0.7);
        return (
          (open > 0.3
            ? at(0.05 * w, 0.06 * w, path(whole, dark, 0.13 * ramp(open, 0.3, 0.6)))
            : '') +
          path(whole, body) +
          (open > 0.01 ? path(whole, ink(body), 0.22 * leaf.dim) : '') +
          (shutters ? range(4).map(slat).join('') : glass())
        );
      };
      const sill = (dy) => pill(0, h / 2 + dy * edge, w + 4 * edge, 1.25 * edge, 0.45 * edge);
      return at(
        x,
        y,
        path(pill(0.04 * w, 0.05 * w, w + 2 * edge, h + 2 * edge, 0.06 * w), dark, 0.13) +
          solid(pill(0, 0, w + 2 * edge, h + 2 * edge, 0.06 * w), tone, 0.035 * w) +
          view(sky) +
          inset(pill(0, 0, w, h, 0.02 * w), 'see-' + sky, 0.04 * w, inside) +
          half(-1) +
          half(1) +
          path(sill(1.85), dark, 0.2) +
          solid(sill(1.15), tone, 0.035 * w)
      );
    },
    /** A table that stands at x y. Things on it stand at y - h, the middle of its top. */
    table(x, y, w, h, { tone = 'wood' } = {}) {
      const [thick, deepness] = [0.085 * w, 0.052 * w];
      const [back, front] = [y - h - deepness, y - h + deepness];
      const leg = (side, up, down, foot, wide) =>
        soft(
          [
            [x + side * up * w - wide * w, front + 0.5 * thick],
            [x + side * up * w + wide * w, front + 0.5 * thick],
            [x + side * down * w + 0.75 * wide * w, foot],
            [x + side * down * w - 0.75 * wide * w, foot],
          ],
          0.03 * w
        );
      const far =
        leg(-1, 0.31, 0.33, y - 0.05 * w, 0.034) + leg(1, 0.31, 0.33, y - 0.05 * w, 0.034);
      const top = soft(
        [
          [x - 0.45 * w, back],
          [x + 0.45 * w, back],
          [x + 0.5 * w, front],
          [x - 0.5 * w, front],
        ],
        0.02 * w
      );
      return (
        shadow(x, y, 0.56 * w) +
        path(far, deep(tone)) +
        path(far, ink(tone), 0.35) +
        solid(leg(-1, 0.4, 0.43, y, 0.05), tone, 0.022 * w) +
        solid(leg(1, 0.4, 0.43, y, 0.05), tone, 0.022 * w) +
        path(pill(x, front + 1.35 * thick, 0.9 * w, 0.9 * thick, 0.02 * w), dark, 0.25) +
        solid(pill(x, front + 0.45 * thick, w, thick, 0.4 * thick), tone, 0.3 * thick) +
        path(top, tone) +
        path(top, shine, 0.35)
      );
    },
    /** A park bench that stands at x y. One sits on it at y - 0.26 w. */
    bench(x, y, w, { tone = 'wood', metal = 'navy' } = {}) {
      const plank = (up, high, wide = 1) =>
        solid(pill(x, y - up * w, wide * w, high * w, 0.04 * w), tone, 0.02 * w) +
        line(
          d`M${x - 0.44 * wide * w} ${y - (up + 0.2 * high) * w}H${x - 0.16 * w}`,
          shine,
          0.014 * w,
          0.55
        );
      const leg = (side) => {
        const [px, foot] = [x + side * 0.39 * w, side * 0.06 * w];
        return d`M${px} ${y - 0.24 * w}C${px} ${y - 0.12 * w} ${px + foot} ${y - 0.1 * w} ${px + foot} ${y - 0.02 * w}`;
      };
      // The rail goes from the back, over the seat, down to its front corner.
      const rail = (side) =>
        d`M${x + side * 0.4 * w} ${y - 0.48 * w}C${x + side * 0.49 * w} ${y - 0.47 * w} ${x + side * 0.51 * w} ${y - 0.4 * w} ${x + side * 0.47 * w} ${y - 0.25 * w}`;
      const seat = soft(
        [
          [x - 0.44 * w, y - 0.31 * w],
          [x + 0.44 * w, y - 0.31 * w],
          [x + 0.5 * w, y - 0.21 * w],
          [x - 0.5 * w, y - 0.21 * w],
        ],
        0.025 * w
      );
      return (
        shadow(x, y, 0.58 * w) +
        line(
          d`M${x - 0.34 * w} ${y - 0.62 * w}V${y - 0.25 * w}M${x + 0.34 * w} ${y - 0.62 * w}V${y - 0.25 * w}`,
          metal,
          0.04 * w
        ) +
        plank(0.61, 0.12, 0.94) +
        plank(0.46, 0.12, 0.94) +
        line(leg(-1) + leg(1), metal, 0.055 * w) +
        path(seat, tone) +
        path(seat, shine, 0.35) +
        line(d`M${x - 0.46 * w} ${y - 0.265 * w}H${x + 0.46 * w}`, ink(tone), 0.012 * w, 0.4) +
        path(pill(x, y - 0.135 * w, 0.86 * w, 0.05 * w, 0.02 * w), dark, 0.25) +
        solid(pill(x, y - 0.185 * w, w, 0.075 * w, 0.035 * w), tone, 0.02 * w) +
        line(rail(-1) + rail(1), metal, 0.05 * w)
      );
    },
    /** A cup that stands at x y. `band` is the tone of its stripe or '', `steam` a phase. */
    cup(x, y, h, { tone = 'cream', band = 'pine', drink = '#6b3820', steam } = {}) {
      const [a, foot, rim] = [0.56 * h, 0.36 * h, 0.14 * h];
      const body = d`M${-a} ${-h}C${-a} ${-0.42 * h} ${-0.52 * h} 0 ${-foot + 0.1 * h} 0H${foot - 0.1 * h}C${0.52 * h} 0 ${a} ${-0.42 * h} ${a} ${-h}Z`;
      const handle = d`M${0.48 * h} ${-0.78 * h}C${0.9 * h} ${-0.9 * h} ${0.92 * h} ${-0.24 * h} ${0.42 * h} ${-0.26 * h}`;
      const stripe = d`M${-h} ${-0.62 * h}Q0 ${-0.42 * h} ${h} ${-0.62 * h}V${-0.42 * h}Q0 ${-0.22 * h} ${-h} ${-0.42 * h}Z`;
      const gleam = d`M${-0.38 * h} ${-0.72 * h}Q${-0.38 * h} ${-0.46 * h} ${-0.28 * h} ${-0.22 * h}`;
      return at(
        x,
        y,
        shadow(0.06 * h, 0, 0.72 * h) +
          line(handle, ink(tone), 0.15 * h, 0.45) +
          at(-0.012 * h, -0.016 * h, line(handle, tone === 'cream' ? '#f3d9ab' : tone, 0.125 * h)) +
          solid(body, tone, [0.085 * h, 0.05 * h]) +
          (band ? clip(body, path(stripe, band)) : '') +
          oval(0, -h, a, rim, tone) +
          oval(0, -h, a, rim, shine, 0.4) +
          oval(0, -0.985 * h, 0.87 * a, 0.72 * rim, drink) +
          oval(-0.1 * h, -0.965 * h, 0.5 * a, 0.36 * rim, shine, 0.16) +
          line(gleam, '#ffffff', 0.06 * h, 0.7) +
          (steam === undefined ? '' : k.steam(0, -1.14 * h, steam, { size: 0.72 * h }))
      );
    },
    /** A plant in a pot that stands at x y. `sway` -1…1 moves its leaves, `droop` 0…1 lets them hang. */
    plant(x, y, h, { pot = 'coral', sway = 0, droop = 0 } = {}) {
      const top = 0.36 * h;
      // A leaf along a bent spine. It loses its strength, then its colour.
      const blade = (from, angle, long, tone) => {
        const side = Math.sign(angle);
        const turn = (a) => around((a + 3 * sway) / 360, long * h);
        const [mx, my] = turn(angle + 30 * side * droop).map((v) => 0.56 * v);
        const [ux, uy] = turn(angle + 10 * side);
        const low = [side * h * (0.12 + 0.36 * long), h * (0.62 * long - 0.06)];
        const [tx, ty] = [lerp(ux, low[0], droop), lerp(uy, low[1], droop)];
        const wide = (0.34 * long * h) / (Math.hypot(tx, ty) || 1);
        const [wx, wy] = [-ty * wide, tx * wide];
        const p = (a, b) => xy(from * h + a, -top - 0.02 * h + b);
        const leaf = `M${p(0, 0)}Q${p(mx + wx, my + wy)} ${p(tx, ty)}Q${p(mx - wx, my - wy)} ${p(0, 0)}Z`;
        const vein = `M${p(0.2 * mx, 0.2 * my)}Q${p(mx, my)} ${p(lerp(mx, tx, 0.7), lerp(my, ty, 0.7))}`;
        return (
          solid(leaf, tone, 0.018 * h) +
          (droop > 0.02 ? path(leaf, '#c79a3a', 0.5 * droop) : '') +
          line(vein, shine, 0.014 * h, 0.35)
        );
      };
      const body = d`M${-0.22 * h} ${-top}H${0.22 * h}L${0.165 * h} ${-0.04 * h}Q${0.158 * h} 0 ${0.12 * h} 0H${-0.12 * h}Q${-0.158 * h} 0 ${-0.165 * h} ${-0.04 * h}Z`;
      return at(
        x,
        y,
        shadow(0, 0, 0.32 * h) +
          blade(-0.03, -14, 0.62, 'pine') +
          blade(0.05, 22, 0.56, 'pine') +
          blade(-0.08, -42, 0.48, 'leaf') +
          blade(0.09, 48, 0.46, 'leaf') +
          blade(0.01, 4, 0.52, 'leaf') +
          solid(body, pot, 0.035 * h) +
          path(pill(0, -0.29 * h, 0.42 * h, 0.09 * h, 2), dark, 0.18) +
          solid(pill(0, -top, 0.54 * h, 0.11 * h, 0.035 * h), pot, 0.025 * h) +
          line(d`M${-0.2 * h} ${-0.375 * h}H${-0.07 * h}`, shine, 0.022 * h, 0.7) +
          blade(-0.13, -70, 0.36, 'leaf') +
          blade(0.13, 72, 0.34, 'leaf')
      );
    },
  };
}

function creatures(k) {
  const { path, line, oval, at, solid } = k;
  const eye = '#33202a';

  return {
    /**
     * A small bird with its feet at x y, looks to the right. For crowds, guests and messengers: it
     * costs a tenth of a character. `wing` 0…1 lifts the wing, `open` the beak, `blink` shuts the eye.
     */
    bird(x, y, h, options = {}) {
      const { tone = 'sky', flip = false, wing: lift = 0, open = 0, blink = 0 } = options;
      const { angle = 0, sx = 1, sy = 1 } = options;
      const s = h / 100;
      const beak = (way, color, turn) => at(38, -65, path(way, color), { angle: turn });
      const look =
        blink > 0.6
          ? line('M12-72Q18-68 24-72', eye, 4)
          : oval(18, -72, 6.6, 7.6 * (1 - 0.6 * blink), eye) + oval(20.4, -74.6, 2.4, 2.4, '#fff');
      return at(
        x,
        y,
        line('M-6-14V-3M12-14V-3', '#c8641f', 6) +
          line('M-10-2H2M8-2H20', '#c8641f', 5) +
          path(
            'M-22-48C-38-62-54-72-66-71C-73-66-70-55-60-49C-67-48-69-41-63-36C-52-31-38-28-24-26Z',
            deep(tone)
          ) +
          path(
            'M8-95C8-105 1-111-8-110C-5-106-5-102-7-99C-12-103-18-103-21-100C-16-97-13-93-11-88Z',
            tone
          ) +
          solid(
            'M-40-46C-42-82-16-99 8-98C34-97 45-80 43-58C41-28 26-9 0-9C-24-9-39-24-40-46Z',
            tone,
            6
          ) +
          path('M42-50C40-24 26-9 2-9C-10-10-14-18-10-28C-2-42 24-46 42-50Z', '#fff3dc', 0.9) +
          beak('M-7 0C2 3 11 3 17 2C12 9 3 10-5 7Z', '#d66f22', 15 * open) +
          beak('M-6-7C6-11 17-6 22 1C12 5 2 4-7 2C-8-1-8-4-6-7Z', 'orange', -10 * open) +
          at(
            -16,
            -56,
            path('M4-6C-14-8-34 6-38 26C-20 30 4 24 10 6Q10-4 4-6Z', deep(tone)) +
              line('M-29 20C-19 20-9 15-4 8', shine, 2.6, 0.35),
            { angle: 62 * lift }
          ) +
          look +
          oval(9, -58, 6.5, 4.6, '#ff8f78', 0.6),
        { angle, sx: (flip ? -s : s) * sx, sy: s * sy }
      );
    },
    /**
     * A paw that comes from outside the stage. `whose` is one of the cast and gives it its fur and its
     * sleeve. `pose` 'point': the tip of its finger is at x y. 'grab': it holds the thing at x y.
     * 'open': the tip of its fingers, seen from the palm. It points up, `angle` turns it: 90 right,
     * 180 down.
     */
    hand(x, y, size, options = {}) {
      const { pose: grip = 'point', whose = 'dzejson', angle = 0, flip = false } = options;
      const [coat, dress, hem] = paws[whose];
      const { skin = coat, sleeve = dress, cuff = hem } = options;
      const s = size / 100;
      // The arm is just long enough to leave the stage.
      const [dx, dy] = applied(spun(angle), [0, 1]);
      const exit = (from, end, way) =>
        Math.abs(way) < 0.01 ? Infinity : ((way < 0 ? 0 : end) - from) / way;
      const reach = Math.min(exit(x, 480, dx), exit(y, 360, dy)) + 0.7 * size;
      const long = clamp(reach, 260, 560) / s;
      const fur = 'fur-' + skin.slice(1);
      const furs = [blend(skin, '#ffd9a0', 0.3), skin, blend(skin, inkOf(skin), 0.35)];
      // Before the arm, which takes its shade from it.
      const paint = k.gradient(fur, furs);
      // The paw turns, but the light does not: the shade stays at the bottom right of the stage.
      const [right, down] = applied(spun(-angle), [1, 1]);
      const part = (way, tone, deepness) =>
        solid(way, tone, [(flip ? -right : right) * deepness, down * deepness]);
      const fold = (way) => line(way, inkOf(skin), 3.6, 0.75);
      const pad = parseInt(skin.slice(1, 3), 16) > 250 ? '#8f5a3c' : blend(skin, '#ffb765', 0.7);
      const arm = sleeve
        ? part(d`M-29 102H29L44 ${long}H-44Z`, sleeve, 8) +
          path(pill(0, 117, 58, 12, 5), dark, 0.18) +
          part(pill(0, 103, 72, 25, 12), cuff ?? sleeve, 7)
        : part(d`M-25 84C-27 130-34 180-40 ${long}H40C34 180 27 130 25 84Z`, fur, 7);
      const poses = {
        point: () =>
          at(14, 0, arm) +
          part(
            'M-19 74C-21 57-4 48 18 48C41 48 53 59 53 77C53 95 40 104 16 104C-10 104-18 94-19 74Z',
            fur,
            7
          ) +
          part(
            'M-17 88C-20 60-18 36-15.5 16C-14.5 5.5-8.5 0 0 0C8.5 0 14 5.5 15 16C16.5 36 19 62 20 88Z',
            fur,
            6
          ) +
          part(
            'M15 63C16 52 26 47 34 52C40 56 41 72 37 80C32 88 21 87 17 80C14 75 14 70 15 63Z',
            fur,
            4
          ) +
          part(
            'M34 66C35 57 45 54 50 59C56 63 57 75 53 81C49 87 40 86 36 80C33 76 33 72 34 66Z',
            fur,
            4
          ) +
          part(
            'M-25 85C-28 73-17 65-6 70L16 78C29 83 27 96 14 96L-5 97C-17 97-23 93-25 85Z',
            fur,
            5
          ) +
          line('M-6 11V19', '#ffffff', 5, 0.3),
        grab: () =>
          at(
            0,
            -20,
            arm +
              part('M-24 80C-40 80-52 68-51 55C-50 44-38 40-30 48L-14 66Z', fur, 5) +
              part(
                'M-35 62C-39 42-39 22-30 12C-23 4-13 6-10 14C-7 1 11 1 13 13C17 5 29 6 33 16C38 28 36 44 35 62C35 90 24 104 0 104C-24 104-34 90-35 62Z',
                fur,
                7
              ) +
              fold('M-10 17V36M13 16V36')
          ),
        open: () => {
          const toe = (tx, ty, turn, rx, ry) =>
            at(
              tx,
              ty,
              path(
                d`M0 ${-ry}C${rx} ${-ry} ${1.15 * rx} ${0.5 * ry} ${0.8 * rx} ${ry}H${-0.8 * rx}C${-1.15 * rx} ${0.5 * ry} ${-rx} ${-ry} 0 ${-ry}Z`,
                fur
              ) + oval(0, -0.36 * ry, 0.52 * rx, 0.36 * ry, pad),
              { angle: turn }
            );
          return (
            arm +
            toe(-40, 62, -58, 13, 20) +
            part(
              'M-32 62C-34 46-18 40 2 40C24 40 38 48 36 66C34 90 24 104 2 104C-20 104-30 88-32 62Z',
              fur,
              7
            ) +
            toe(-24, 34, -24, 14, 24) +
            toe(26, 34, 24, 14, 24) +
            toe(1, 25, 0, 15, 26) +
            path(
              'M2 62C16 62 24 70 23 80C22 89 12 92 2 92C-9 92-19 89-20 80C-21 70-11 62 2 62Z',
              pad
            )
          );
        },
      };
      return at(x, y, paint + poses[grip](), {
        angle,
        sx: flip ? -s : s,
        sy: s,
      });
    },
  };
}

function marks(k) {
  const { path, line, oval, at, solid, write } = k;
  // A thick stroke with a soft shade under it.
  const drawn = (way, tone, width) =>
    at(0.13 * width, 0.22 * width, line(way, dark, width), { opacity: 0.2 }) +
    line(way, tone, width);
  // The way of a pen through some points, as far as it has come: strokes follow one another.
  function written(ways, grow) {
    const steps = ways.map((way) =>
      way.slice(1).map((to, i) => [way[i], to, Math.hypot(to[0] - way[i][0], to[1] - way[i][1])])
    );
    let left = clamp(grow) * steps.flat().reduce((sum, [, , long]) => sum + long, 0);
    const stroke = ([from, to, long], i) => {
      if (left <= 0.5) return '';
      const u = Math.min(1, left / long);
      left -= long;
      const start = i ? '' : `M${xy(...from)}`;
      return `${start}L${xy(lerp(from[0], to[0], u), lerp(from[1], to[1], u))}`;
    };
    return steps.map((way) => way.map(stroke).join('')).join('');
  }
  const pen = (points, x, y, r) => points.map(([a, b]) => [x + a * r, y + b * r]);

  return {
    /** ✓ around x y. `grow` 0…1 writes it. */
    check(x, y, r, tone = 'leaf', grow = 1) {
      const way = [
        [-0.72, 0.06],
        [-0.2, 0.58],
        [0.76, -0.56],
      ];
      const done = written([pen(way, x, y, r)], grow);
      return done && drawn(done, tone, 0.42 * r);
    },
    /** ✗ around x y. `grow` 0…1 writes it. */
    cross(x, y, r, tone = 'red', grow = 1) {
      const way = (side) => [
        [-0.62 * side, -0.62],
        [0.62 * side, 0.62],
      ];
      const done = written([pen(way(1), x, y, r), pen(way(-1), x, y, r)], grow);
      return done && drawn(done, tone, 0.42 * r);
    },
    /** A fat question mark around x y, 2 r high. */
    question: (x, y, r, tone = 'coral') =>
      at(0.05 * r, 0.08 * r, write('?', x, y, 2.1 * r, dark, 26), { opacity: 0.2 }) +
      write('?', x, y, 2.1 * r, tone, 26),
    /** A fat exclamation mark around x y, 2 r high. */
    exclaim: (x, y, r, tone = 'coral') =>
      at(0.05 * r, 0.08 * r, write('!', x, y, 2.1 * r, dark, 30), { opacity: 0.2 }) +
      write('!', x, y, 2.1 * r, tone, 30),
    /** A heart around x y. */
    heart(x, y, r, tone = 'coral') {
      const p = (a, b) => xy(x + a * r, y + b * r);
      const half = (s) =>
        s < 0
          ? `C${p(-0.42, 0.62)} ${p(-1.06, 0.16)} ${p(-1.06, -0.32)}C${p(-1.06, -0.98)} ${p(-0.24, -1.1)} ${p(0, -0.46)}`
          : `C${p(0.24, -1.1)} ${p(1.06, -0.98)} ${p(1.06, -0.32)}C${p(1.06, 0.16)} ${p(0.42, 0.62)} ${p(0, 0.92)}`;
      return (
        solid(`M${p(0, 0.92)}${half(-1)}${half(1)}Z`, tone, 0.14 * r) +
        line(`M${p(-0.72, -0.24)}Q${p(-0.72, -0.56)} ${p(-0.46, -0.62)}`, shine, 0.17 * r, 0.8)
      );
    },
    /** A star with five points around x y. */
    star(x, y, r, tone = 'gold') {
      const points = range(10).map((i) => {
        const [dx, dy] = around(i / 10, i % 2 ? 0.5 * r : r);
        return [x + dx, y + dy];
      });
      const gleam = d`M${x - 0.24 * r} ${y - 0.24 * r}L${x - 0.08 * r} ${y - 0.6 * r}`;
      return solid(soft(points, 0.17 * r), tone, 0.13 * r) + line(gleam, shine, 0.13 * r, 0.8);
    },
    /** A glint with four points around x y. Let r come and go with `beat`. */
    sparkle(x, y, r, tone = '#fffdf0', opacity = 1) {
      if (r < 0.3) return '';
      const p = (a, b) => xy(x + a * r, y + b * r);
      const [e, f] = [0.16, -0.16];
      return path(
        `M${p(0, -1)}Q${p(e, f)} ${p(1, 0)}Q${p(e, e)} ${p(0, 1)}Q${p(f, e)} ${p(-1, 0)}Q${p(f, f)} ${p(0, -1)}Z`,
        tone,
        opacity
      );
    },
    /** A note around x y, or two with one beam. */
    note(x, y, r, tone = 'navy', double = false) {
      const p = (a, b) => xy(x + a * r, y + b * r);
      const head = (a, b) =>
        at(x + a * r, y + b * r, oval(0, 0, 0.42 * r, 0.31 * r, colors[tone] ?? tone), {
          angle: -22,
        });
      return double
        ? head(-0.62, 0.66) +
            head(0.52, 0.46) +
            line(
              `M${p(-0.28, 0.6)}L${p(-0.28, -0.66)}L${p(0.86, -0.9)}L${p(0.86, 0.4)}`,
              tone,
              0.17 * r
            ) +
            line(`M${p(-0.24, -0.5)}L${p(0.82, -0.74)}`, tone, 0.3 * r)
        : head(-0.26, 0.62) +
            line(
              `M${p(0.08, 0.56)}L${p(0.08, -0.9)}C${p(0.14, -0.5)} ${p(0.66, -0.5)} ${p(0.5, 0.06)}`,
              tone,
              0.18 * r
            );
    },
    /** An arrow from x1 y1 to x2 y2. `bend` bows it to its left, `grow` 0…1 draws it. */
    arrow(x1, y1, x2, y2, { bend = 0, tone = 'coral', width = 14, grow = 1 } = {}) {
      if (grow <= 0.02) return '';
      const far = Math.hypot(x2 - x1, y2 - y1) || 1;
      const [dx, dy] = [(x2 - x1) / far, (y2 - y1) / far];
      const middle = [(x1 + x2) / 2 + dy * bend, (y1 + y2) / 2 - dx * bend];
      const between = (a, b) => [lerp(a[0], b[0], grow), lerp(a[1], b[1], grow)];
      const first = between([x1, y1], middle);
      const tip = between(first, between(middle, [x2, y2]));
      const turn = Math.atan2(tip[1] - first[1], tip[0] - first[0]);
      const barb = (side) => {
        const long = 1.9 * width * Math.min(1, 3 * grow);
        const angle = turn + Math.PI + 0.72 * side;
        return xy(tip[0] + long * Math.cos(angle), tip[1] + long * Math.sin(angle));
      };
      const way = `M${xy(x1, y1)}Q${xy(...first)} ${xy(...tip)}M${barb(-1)}L${xy(...tip)}L${barb(1)}`;
      return drawn(way, tone, width);
    },
    /**
     * Rays that shoot out of a thing with radius r as u goes from 0 to 1: a ring, a landing, an idea.
     * Draw them before the thing. `from` and `to` are turns clockwise from the top, for a part of the
     * circle.
     */
    burst(x, y, r, u, { count = 8, tone = 'gold', width = 7, from = 0, to = 1 } = {}) {
      if (u <= 0 || u >= 1) return '';
      const near = r * (0.75 + 0.45 * ramp(u, 0.1, 1));
      const far = r * (0.75 + 0.75 * ramp(u, 0, 0.6));
      const steps = to - from === 1 ? count : Math.max(1, count - 1);
      const rays = range(count).map((i) => {
        const p = (reach) => {
          const [dx, dy] = around(lerp(from, to, i / steps), reach);
          return xy(x + dx, y + dy);
        };
        return `M${p(near)}L${p(far)}`;
      });
      return line(rays.join(''), tone, width * (1 - 0.5 * u), 1 - ramp(u, 0.6, 1));
    },
    /** A little cloud of dust or steam that swells and fades as u goes from 0 to 1. */
    puff(x, y, r, u, { tone = '#fffaf0', opacity = 0.9 } = {}) {
      if (u <= 0 || u >= 1) return '';
      const s = r * (0.35 + 0.8 * (1 - (1 - u) ** 2));
      const part = (a, b, c) => disc(x + a * s, y + b * s, c * s);
      const cloud =
        part(-0.62, 0.12, 0.5) +
        part(0.02, -0.24, 0.66) +
        part(0.66, 0.08, 0.48) +
        part(0.05, 0.3, 0.5);
      const shaded = blend(tone, '#a58fc0', 0.3);
      return at(0, 0, path(cloud, shaded) + at(-0.07 * s, -0.13 * s, path(cloud, tone)), {
        opacity: opacity * (1 - ramp(u, 0.4, 1)),
      });
    },
    /** Three lines behind something fast, which ends at x y and flies to the right or along `angle`. */
    motion(x, y, size, { angle = 0, tone = '#fffaf0', opacity = 0.9 } = {}) {
      const lines = d`M0 ${-0.42 * size}H${-0.7 * size}M${0.1 * size} 0H${-size}M0 ${0.42 * size}H${-0.6 * size}`;
      return at(x, y, line(lines, tone, 0.13 * size), { angle, opacity });
    },
  };
}

function weather(k) {
  const { path, line, oval, at, solid } = k;
  // Places from 0 to 1 that look scattered, but are spread evenly and are the same in every frame.
  const loose = (i) => (43758.5453 * Math.sin(12.9898 * i + 4.1)) % 1;
  const scattered = (count, seed) =>
    range(Math.round(count)).map((i) => [
      (i + 0.5 + 0.42 * loose(i + seed)) / count,
      (1 + 0.618034 * i + 0.13 * loose(i + seed + 50)) % 1,
    ]);

  return {
    /** Falling snow. Whole rounds of t close. `ground` is where it ends. */
    snow(t, { count = 42, ground = 372, tone = '#ffffff' } = {}) {
      const flakes = (near) =>
        scattered(count / 3, 7 * near).map(([across, down]) => {
          const u = (down + (1 + near) * t) % 1;
          const drift = (6 + 4 * near) * Math.sin(tau * (u + across));
          return d`M${480 * across + drift} ${-12 + (ground + 12) * u}v.1`;
        });
      return [6, 9, 13]
        .map((size, near) => line(flakes(near).join(''), tone, size, 0.6 + 0.15 * near))
        .join('');
    },
    /** Falling rain. Whole rounds of t close. */
    rain(t, { count = 52, ground = 372, tone = '#5f9fdc' } = {}) {
      const drops = (near) =>
        scattered(count / 2, 11 * near + 3).map(([across, down]) => {
          const u = (down + (3 + near) * t) % 1;
          return d`M${530 * across - 45 * u} ${-32 + (ground + 32) * u}l${-2.6 - near} ${19 + 8 * near}`;
        });
      return [4.5, 7]
        .map((size, near) => line(drops(near).join(''), tone, size, 0.5 + 0.35 * near))
        .join('');
    },
    /** Three letters z that float up from a nose at x y. side -1 goes to the left. */
    zzz(x, y, t, { size = 26, tone = 'blue', side = 1 } = {}) {
      const z = d`M${-0.36 * size} ${-0.4 * size}H${0.36 * size}L${-0.36 * size} ${0.4 * size}H${0.36 * size}`;
      return range(3)
        .map((i) => {
          const u = (t + i / 3) % 1;
          const sway = Math.sin(tau * u);
          return at(
            x + side * size * (0.2 + 2.7 * u + 0.2 * sway),
            y - size * (0.2 + 3.6 * u),
            line(z, tone, 0.26 * size),
            {
              angle: side * (4 + 9 * sway),
              scale: 0.5 + 0.7 * u,
              opacity: hold(u, 0, 0.15, 0.72, 1),
            }
          );
        })
        .join('');
    },
    /** Steam that rises from x y. */
    steam(x, y, t, { size = 40, tone = '#fffaf0', count = 3 } = {}) {
      return range(count)
        .map((i) => {
          const u = (t + i * 0.38 + 0.1) % 1;
          const [px, py] = [x + (i - (count - 1) / 2) * 0.46 * size, y - 0.75 * size * u];
          const [high, bow] = [size * (0.75 + 0.4 * u), 0.2 * size * (i % 2 ? -1 : 1)];
          // Thin where it starts and where it ends.
          const [w, tip] = [0.15 * size, px + 0.3 * bow];
          const wisp = d`M${px} ${py}C${px - 1.5 * bow - w} ${py - 0.36 * high} ${px + 1.5 * bow - w} ${py - 0.62 * high} ${tip} ${py - high}C${px + 1.5 * bow + w} ${py - 0.62 * high} ${px - 1.5 * bow + w} ${py - 0.36 * high} ${px} ${py}Z`;
          return path(wisp, tone, 0.85 * hold(u, 0, 0.3, 0.45, 1));
        })
        .join('');
    },
    /** The sun around x y. Its rays turn slowly with t. */
    sun(x, y, r, t = 0) {
      const rays = range(10).map((i) => {
        const p = (reach) => {
          const [dx, dy] = around((i + t) / 10, reach * r);
          return xy(x + dx, y + dy);
        };
        return `M${p(1.32)}L${p(1.62 + 0.06 * swing(t, 1, i / 2))}`;
      });
      const gleam = d`M${x - 0.66 * r} ${y - 0.18 * r}Q${x - 0.56 * r} ${y - 0.56 * r} ${x - 0.22 * r} ${y - 0.68 * r}`;
      return (
        line(rays.join(''), 'gold', 0.2 * r) +
        solid(disc(x, y, r), 'gold', 0.13 * r) +
        line(gleam, shine, 0.14 * r, 0.85)
      );
    },
    /** A young moon with a glow around x y. */
    moon(x, y, r) {
      const p = (a, b) => xy(x + a * r, y + b * r);
      const [out, back] = [n(r), n(0.8 * r)];
      const crescent = `M${p(0.35, -0.94)}A${out} ${out} 0 1 0 ${p(0.94, 0.35)}A${back} ${back} 0 0 1 ${p(0.35, -0.94)}Z`;
      return oval(x, y, 1.9 * r, 1.9 * r, 'glow', 0.3) + solid(crescent, '#ffe9ad', 0.12 * r);
    },
    /** A cloud around x y, w wide. */
    cloud(x, y, w, tone = 'paper') {
      const p = (a, b) => xy(x + a * w, y + b * w);
      const bow = (r, to) => `A${n(r * w)} ${n(r * w)} 0 0 1 ${to}`;
      const lobes =
        bow(0.16, p(-0.32, -0.11)) +
        bow(0.15, p(-0.13, -0.2)) +
        bow(0.2, p(0.21, -0.14)) +
        bow(0.15, p(0.36, 0.02)) +
        bow(0.1, p(0.36, 0.2));
      return solid(`M${p(-0.34, 0.2)}${lobes}Z`, tone, 0.035 * w);
    },
  };
}

/** The helpers `k` for one picture. The scope starts every id, so that many pictures share a page. */
export function kit(scope = '') {
  const own = scope.replace(/[^\w-]/g, '');
  const k = { colors, n, blend, ...timing, ...outlines, ...brushes(own) };
  const groups = [timepieces, papers, rooms, creatures, marks, weather];
  return Object.assign(k, stage(k, own), ...groups.map((group) => group(k)));
}
