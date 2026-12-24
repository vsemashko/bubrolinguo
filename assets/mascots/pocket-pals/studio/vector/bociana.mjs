// Bociana balances on her back leg. Coordinates are in the bird's drawing
// space until the final translation to the stage. Positive angles turn right.
/** @typedef {number[]} Point A coordinate pair in drawing or stage space. */
/** @typedef {ReturnType<typeof performance>} Pose */
import { presence } from './presence.mjs';

const rad = Math.PI / 180;
const stage = [30, 33];
/** @type {(x: number) => number} */
const clamp = (x) => Math.min(1, Math.max(0, x));
/** @type {(x: number, y: number, t: number) => number} */
const mix = (x, y, t) => x + (y - x) * t;
/** @param {number} t */
function step(t) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}
/** @type {(a: Point, b: Point) => Point} */
const add = ([x, y], [u, v]) => [x + u, y + v];
/** @type {typeof add} */
const sub = ([x, y], [u, v]) => [x - u, y - v];
/** @type {(a: Point, b: Point, t: number) => Point} */
const lerp = ([x, y], [u, v], t) => [mix(x, u, t), mix(y, v, t)];
/** @type {(p: Point, a: number) => Point} */
const rotate = ([x, y], a) => [
  x * Math.cos(rad * a) - y * Math.sin(rad * a),
  x * Math.sin(rad * a) + y * Math.cos(rad * a),
];
/** @type {(pt: Point, c: Point, a: number) => Point} */
const pivot = (pt, c, a) => add(c, rotate(sub(pt, c), a));
/** @type {typeof clamp} */
const num = (x) => Math.round(x * 100) / 100;
/** @type {(pt: Point) => string} */
const xy = (pt) => pt.map(num).join(' ');
/** @type {(p: Point, a: number, art: string) => string} */
const group = (p, a, art) => `<g transform="translate(${xy(p)}) rotate(${num(a)})">${art}</g>`;
/** @type {typeof group} */
const turn = (p, a, art) => `<g transform="rotate(${num(a)} ${xy(p)})">${art}</g>`;
/** @type {(a: number, art: string) => string} */
const fade = (a, art) => `<g opacity="${num(clamp(a))}">${art}</g>`;
/** @type {(d: string, fill: string) => string} */
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
/** @type {(d: string, ink: string, width: number) => string} */
const stroke = (d, ink, width) =>
  `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${num(width)}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** @type {(x: number, y: number, rx: number, ry: number, c: string) => string} */
const oval = (x, y, rx, ry, c) =>
  `<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${c}"/>`;
/** @type {(id: string) => string} */
const paint = (id) => 'url(#bo-' + id + ')';
/** @type {(id: string, colors: string[]) => string} */
const gradient = (id, colors) =>
  `<linearGradient id="bo-${id}" x1=".2" y1="0" x2=".6" y2="1">` +
  colors
    .map((c, i) => `<stop offset="${num(i / (colors.length - 1))}" stop-color="${c}"/>`)
    .join('') +
  '</linearGradient>';
const colors = [
  gradient('porcelain', ['#fff8e9', '#ffeedb', '#ffe2c3']),
  gradient('cream', ['#fff7e8', '#ffebd4', '#f8d3b3']),
  gradient('honey', ['#f9daba', '#e2b798', '#efcbab']),
  gradient('ebony', ['#51312a', '#382527', '#53362e']),
  gradient('silk', ['#872022', '#b03336', '#902126', '#6f191f']),
  gradient('wine', ['#6b171a', '#aa2a2b', '#862025']),
  gradient('bill', ['#ee6740', '#de492e', '#c83422']),
  gradient('chin', ['#c13d22', '#ee613b', '#cc4226']),
  gradient('leg', ['#c13921', '#e4542f', '#c83c23']),
  gradient('shank', ['#9b2b1d', '#dd4b2a', '#db4b29']),
  gradient('support', ['#972718', '#c03923', '#dc4929']),
  gradient('throat', ['#e8b993', '#ffe9cf', '#ffe6c8']),
  gradient('iris', ['#261514', '#462417', '#5e2e1d']),
  gradient('blush', ['#ff9572', '#ffb18b']),
].join('');
const headPivot = [184, 110];
const shoulderLeft = [174, 249],
  shoulderRight = [222, 247];

/** @param {string} event @param {number} t */
function performance(event, t, gaze) {
  t = clamp(t);
  /** @param {number} a @param {number} b */
  const ramp = (a, b) => step((t - a) / (b - a));
  /** @param {number} a @param {number} b @param {number} c @param {number} d */
  const hold = (a, b, c, d) => ramp(a, b) * (1 - ramp(c, d));
  /** @param {number} a @param {number} b @param {number} c */
  const beat = (a, b, c) => hold(a, b, b, c);
  /** @param {number} a @param {number} b */
  const blink = (a, b) => hold(a, mix(a, b, 0.38), mix(a, b, 0.53), b);
  /** @param {number} n */
  const pulse = (n, phi = 0) => Math.sin(Math.PI * 2 * (n * t + phi));
  const live = hold(0, 0.15, 0.83, 1);
  const breath = live * pulse(1.62, -0.09),
    air = live * pulse(1.58, -0.2);
  const m = {
    dx: 0,
    dy: -2 * breath,
    lift: 0,
    headX: 0,
    headY: -2 * air,
    pitch: 0,
    turn: 0,
    crest: 0,
    gazeX: 0,
    gazeY: 0,
    blink: 0,
    wink: 0,
    brow: 0,
    jaw: 0.57,
    joy: 0,
    worry: 0,
    frown: 0,
    left: 1.9 * air,
    right: -2 * air,
    tipL: 1.7 * breath,
    tipR: -2 * breath,
    silk: 7 * air,
    ripple: 5 * live * pulse(1.58, -0.37),
    sway: 3 * air,
    toeX: 0,
    toeY: 1.5 * air,
    toeAngle: 0,
    kick: 0,
    droop: 0,
    offer: 0,
    preen: 0,
  };
  switch (event) {
    case 'signature': {
      // Breath, two light attacks, a long high note and a release.
      const breathIn = beat(0.005, 0.109, 0.203);
      const first = beat(0.127, 0.227, 0.332);
      const second = beat(0.293, 0.395, 0.5);
      const sustain = hold(0.43, 0.58, 0.69, 0.809);
      const vibrato = sustain * pulse(12.1, 0.12);
      const finish = beat(0.758, 0.861, 0.993);
      const sing = first + 0.92 * second + sustain;
      const spread = hold(0.332, 0.57, 0.67, 0.87);
      const rise = hold(0.127, 0.225, 0.689, 0.84);
      m.dx = 5 * breathIn - 6 * first + 6 * second - 5 * sustain + 7 * finish;
      m.dy += 10 * breathIn - 5 * first - 3 * second - 10 * sustain + 6 * finish;
      m.pitch = 9 * breathIn - 9 * first - 5 * second - 19 * sustain - 1.1 * vibrato + 8 * finish;
      m.headY += 5 * breathIn - 5 * sing - 3 * sustain + 5 * finish;
      m.headX = -7 * first + 5 * second - 10 * sustain;
      m.jaw =
        0.57 -
        0.55 * breathIn +
        0.32 * first +
        0.27 * second +
        0.42 * sustain +
        0.035 * vibrato -
        0.36 * finish;
      m.blink = blink(0.086, 0.145) + hold(0.45, 0.537, 0.712, 0.81);
      m.gazeY = -0.65 * first - 0.48 * second + 0.25 * finish;
      m.brow = first + 0.68 * second + 0.72 * sustain;
      m.joy = 0.78 * rise + 0.68 * finish;
      m.left += -17 * breathIn + 37 * first + 18 * second + 49 * spread - 21 * finish;
      m.right += 25 * breathIn + 10 * first + 21 * second + 3 * spread + 31 * finish;
      m.tipL += -12 * first + 9 * second + 17 * sustain - 12 * finish;
      m.tipR += 8 * first + 12 * second - 5 * sustain + 6 * finish;
      m.silk += 10 * breathIn - 11 * first - 12 * second - 81 * spread + 17 * finish;
      m.ripple += 14 * beat(0.24, 0.38, 0.53) + 18 * beat(0.54, 0.71, 0.88);
      m.sway += 9 * first - 9 * second + 14 * spread - 9 * finish;
      m.crest = 6 * sing;
      m.toeX = 12 * first - 8 * second + 25 * spread;
      m.toeY += 7 * breathIn - 7 * first - 18 * spread + 7 * finish;
      m.toeAngle = -11 * first + 11 * second - 18 * spread;
      break;
    }
    case 'welcome': {
      // A quick double fan of the near wing, with a wink on the second flick.
      const peek = beat(0.005, 0.14, 0.302);
      const wave = hold(0.148, 0.343, 0.656, 0.879);
      const first = beat(0.218, 0.354, 0.496);
      const second = beat(0.457, 0.594, 0.732);
      const lower = beat(0.736, 0.847, 0.982);
      m.dx = 7 * peek + 9 * wave - 4 * lower;
      m.dy += 6 * peek - 4 * wave + 5 * lower;
      m.headX = 10 * peek + 5 * wave;
      m.pitch = 12 * peek - 10 * first - 6 * second + 6 * lower;
      m.turn = 0.68 * wave;
      m.gazeX = -0.65 * peek - 0.35 * wave;
      m.gazeY = 0.47 * peek;
      m.brow = peek + 0.45 * wave;
      m.blink = blink(0.145, 0.213);
      m.wink = hold(0.45, 0.515, 0.59, 0.679);
      m.jaw = 0.57 - 0.4 * peek + 0.24 * first + 0.17 * second - 0.24 * lower;
      m.joy = wave;
      m.left += 58 * wave + 12 * first + 14 * second - 9 * lower;
      m.right += 17 * peek + 45 * wave - 5 * lower;
      m.tipL += -12 * wave + 30 * first + 30 * second;
      m.tipR += 15 * wave;
      m.silk += 9 * peek + 40 * wave;
      m.ripple += 11 * first - 9 * second;
      m.sway += -8 * wave + 9 * lower;
      m.toeX = 16 * wave;
      m.toeY += -9 * wave + 5 * lower;
      m.toeAngle = -9 * wave;
      break;
    }
    case 'correct': {
      // The wings mark two staccato beats before a little curtsy.
      const upbeat = beat(0.005, 0.126, 0.243);
      const down = beat(0.127, 0.243, 0.352);
      const again = beat(0.23, 0.36, 0.49);
      const two = beat(0.362, 0.465, 0.585);
      const salute = hold(0.49, 0.645, 0.735, 0.951);
      const approach = upbeat + 0.9 * again;
      const accent = down + 0.85 * two;
      m.dx = -3 * approach + 7 * accent + 10 * salute;
      m.dy += -6 * approach + 6 * accent + 17 * salute;
      m.headX = 4 * accent + 18 * salute;
      m.headY += -4 * approach + 6 * accent + 8 * salute;
      m.pitch = -6 * approach + 9 * accent + 27 * salute;
      m.blink = blink(0.204, 0.285) + hold(0.526, 0.621, 0.717, 0.816);
      m.brow = 0.8 * approach + 0.45 * salute;
      m.jaw = 0.57 + 0.18 * approach - 0.48 * accent - 0.42 * salute;
      m.joy = hold(0.08, 0.255, 0.81, 0.986);
      m.gazeY = -0.45 * approach + 0.5 * accent;
      m.left += 29 * approach - 7 * accent + 46 * salute;
      m.right += 3 * approach + 30 * accent + 58 * salute;
      m.tipL += 12 * upbeat - 10 * down + 11 * again - 8 * two + 14 * salute;
      m.tipR += -6 * approach + 9 * accent + 8 * salute;
      m.silk += 13 * accent - 34 * salute;
      m.sway += -6 * approach + 4 * accent + 13 * salute;
      m.toeX = -13 * approach + 6 * accent - 96 * salute;
      m.toeY += -5 * approach + 3 * accent + 12 * salute;
      m.toeAngle = 26 * salute;
      break;
    }
    case 'try_again': {
      const gasp = beat(0, 0.067, 0.175);
      const droop = hold(0.087, 0.208, 0.539, 0.712);
      const pause = beat(0.218, 0.379, 0.598);
      const shake = beat(0.178, 0.26, 0.366) - beat(0.348, 0.449, 0.555);
      const offer = hold(0.592, 0.757, 0.834, 0.981);
      const nod = beat(0.721, 0.808, 0.906);
      m.worry = hold(0.056, 0.179, 0.541, 0.694);
      m.frown = hold(0.077, 0.191, 0.556, 0.687);
      m.droop = droop;
      m.offer = offer;
      m.dx = -4 * gasp - 7 * droop + 7 * offer;
      m.dy += -6 * gasp + 18 * droop + 5 * pause - 4 * offer + 5 * nod;
      m.headX = -9 * gasp + 7 * shake - 14 * droop + 10 * offer;
      m.headY += -4 * gasp + 12 * droop + 5 * pause + 6 * nod;
      m.pitch = -7 * gasp + 6 * droop - 4 * shake - 8 * offer + 13 * nod;
      m.turn = 0.98 * droop + 0.84 * offer;
      m.gazeX = 0.3 * gasp - 0.42 * droop - 0.14 * shake - 0.32 * offer;
      m.gazeY = -0.48 * gasp + 0.89 * droop + 0.1 * pause - 0.13 * offer;
      m.blink = blink(0.114, 0.184) + blink(0.567, 0.654);
      m.brow = 0.97 * gasp + 0.38 * offer;
      m.jaw = 0.57 + 0.34 * gasp - 0.57 * m.frown - 0.34 * beat(0.56, 0.64, 0.73) + 0.08 * offer;
      m.joy = 0.85 * offer;
      m.left += 12 * gasp - 30 * droop + 13 * offer;
      m.right += -6 * gasp + 79 * droop + 28 * offer + 10 * nod;
      m.tipL += -10 * droop - 5 * offer;
      m.tipR += 12 * droop + 10 * offer - 10 * nod;
      m.silk += -20 * gasp + 64 * droop - 17 * offer;
      m.ripple += 7 * shake - 11 * offer;
      m.sway += 5 * gasp - 7 * droop + 8 * offer;
      m.crest = -10 * droop;
      m.toeX = 38 * droop + 11 * offer;
      m.toeY += -6 * gasp + 8 * droop - 5 * offer;
      m.toeAngle = -5 * droop;
      break;
    }
    case 'lesson_complete': {
      // Spring from one foot, open into a split, land, then hold an arabesque.
      const prep = beat(0.008, 0.188, 0.289);
      const fly = clamp((t - 0.259) / 0.235);
      const high = 4 * fly * (1 - fly);
      const split = hold(0.202, 0.349, 0.409, 0.536);
      const land = beat(0.407, 0.57, 0.707);
      const glide = hold(0.564, 0.71, 0.827, 0.988);
      const extension = hold(0.523, 0.736, 0.784, 0.993);
      const fan = hold(0.145, 0.327, 0.371, 0.574);
      m.lift = 36 * high;
      m.dx = -4 * prep + 18 * split + 11 * land + 3 * glide;
      m.dy += 24 * prep - 32 * high + 21 * land - 5 * glide;
      m.headX = 8 * prep - 6 * split + 17 * glide;
      m.headY += 11 * prep + 5 * high + 9 * land;
      m.pitch = 16 * prep - 8 * split + 14 * land + 8 * glide;
      m.jaw = 0.57 - 0.42 * prep + 0.31 * split - 0.23 * land + 0.22 * glide;
      m.joy = fan + glide;
      m.blink = blink(0.116, 0.219) + hold(0.304, 0.36, 0.438, 0.502) + blink(0.511, 0.596);
      m.gazeY = 0.4 * prep - 0.3 * glide;
      m.brow = glide;
      m.left += -21 * prep + 62 * fan - 22 * land + 56 * glide;
      m.right += 58 * prep + 6 * fan + 62 * land + 26 * glide;
      m.tipL += -11 * prep + 17 * split + 7 * glide;
      m.tipR += 10 * prep - 6 * split + 16 * land + 10 * glide;
      m.silk += 37 * prep - 40 * split + 23 * land - 32 * glide;
      m.ripple += -10 * fan + 13 * land;
      m.sway += -11 * prep + 16 * split - 12 * land + 15 * glide;
      m.crest = 7 * split;
      m.kick = step(high);
      m.toeX = 9 * prep + 82 * split + 20 * land - 154 * extension;
      m.toeY += 6 * prep - 27 * split + 3 * land - 23 * extension;
      m.toeAngle = -22 * split + 76 * extension;
      break;
    }
    case 'rest':
    case 'talk': {
      const { mouth, stress, sway, hand, blink, glance, rise } = presence(event, t, gaze);
      m.jaw = mouth(0.57, 0.08, 1);
      m.pitch = 6 * stress - 8 * rise;
      m.headX = 2.5 * sway + 8 * glance;
      m.dx = 2 * sway;
      m.gazeX = 0.8 * glance;
      m.gazeY = -0.9 * rise;
      m.turn = 0.6 * Math.max(0, -glance);
      m.blink = blink;
      m.brow = 0.6 * stress;
      m.joy = 0.4 * hand;
      m.left += 13 * hand;
      m.right += 20 * hand;
      m.tipR += 9 * hand;
      m.silk += 6 * sway + 4 * stress;
      break;
    }
    case 'idle': {
      // Look at a loose feather, groom its edge twice and let it spring back.
      const look = beat(0.01, 0.115, 0.298);
      const preen = hold(0.133, 0.306, 0.62, 0.795);
      const nibble = beat(0.307, 0.377, 0.447) + beat(0.448, 0.53, 0.617);
      const letGo = beat(0.692, 0.818, 0.99);
      m.preen = preen;
      m.dx = 4 * look + 9 * preen - 4 * letGo;
      m.dy += 6 * preen - 4 * letGo;
      m.headX = 5 * look - 4 * letGo;
      m.pitch = 12 * look + 35 * preen - 9 * letGo;
      m.gazeX = 0.77 * look + 0.6 * preen;
      m.gazeY = 0.94 * look + 0.91 * preen - 0.22 * letGo;
      m.blink = hold(0.26, 0.319, 0.568, 0.661) + blink(0.842, 0.905);
      m.brow = 0.54 * look;
      m.jaw = 0.57 - 0.31 * look - 0.47 * preen + 0.21 * nibble - 0.19 * letGo;
      m.joy = 0.58 * letGo;
      m.left += -16 * preen + 6 * letGo;
      m.right += -7 * preen + 4 * nibble + 11 * letGo;
      m.tipR += -4 * preen + 9 * nibble - 7 * letGo;
      m.silk += -17 * preen + 6 * letGo;
      m.sway += 6 * preen - 4 * letGo;
      m.toeX = -10 * preen + 6 * letGo;
      m.toeY += 7 * preen - 6 * letGo;
      break;
    }
  }
  m.jaw = clamp(m.jaw);
  return m;
}

/** Stage height of the lowest toe. The floor stays still when she bows.
 * @param {string} event @param {number} t
 */
export function bocianaLift(event, t) {
  return performance(event, t).lift;
}

/** Normalized expression channels and signed gazeY. Positive gazeY looks down.
 * @param {number} t
 */
export function bocianaRetry(t) {
  const { worry, frown, blink, gazeY, droop, offer } = performance('try_again', t);
  return { worry, frown, blink, gazeY, droop, offer };
}

// The shoulders rotate the whole fan. Only the flight feathers beyond the
// wrist follow the second rotation. The preening bill targets this same fan.
/** @param {Pose} m @param {boolean} left @param {number} x @param {number} y */
function wingPoint(m, left, x, y) {
  const wrist = left ? [108, 289] : [307, 216];
  const [u, v] = sub([x, y], wrist);
  const reach = step(((left ? -1 : 1) * (0.82 * u - 0.57 * v) + 13) / 45);
  const outer = pivot([x, y], wrist, reach * (left ? m.tipL : m.tipR));
  return pivot(outer, left ? shoulderLeft : shoulderRight, left ? m.left : m.right);
}
/** @param {Pose} m @param {boolean} left */
function feathers(m, left) {
  /** @param {number} x @param {number} y */
  const p = (x, y) => xy(wingPoint(m, left, x, y));
  if (left) {
    return (
      path(
        `M${p(169, 247)} C${p(120, 251)} ${p(49, 296)} ${p(36, 331)}
      C${p(30, 349)} ${p(49, 340)} ${p(66, 328)}
      C${p(44, 366)} ${p(60, 395)} ${p(101, 333)}
      C${p(93, 356)} ${p(118, 350)} ${p(135, 332)}
      C${p(129, 359)} ${p(180, 337)} ${p(190, 285)}
      Q${p(194, 253)} ${p(169, 239)}Z`,
        paint('ebony')
      ) +
      path(
        `M${p(108, 275)} Q${p(137, 241)} ${p(180, 246)}
      C${p(199, 269)} ${p(192, 309)} ${p(166, 318)}
      Q${p(155, 319)} ${p(159, 306)} C${p(143, 324)} ${p(124, 317)} ${p(133, 302)}
      Q${p(99, 326)} ${p(107, 299)} Q${p(74, 307)} ${p(86, 287)}Z`,
        '#362222'
      ) +
      path(
        `M${p(196, 244)} C${p(173, 219)} ${p(104, 260)} ${p(87, 284)}
      C${p(74, 302)} ${p(99, 298)} ${p(118, 282)}
      C${p(91, 312)} ${p(117, 317)} ${p(140, 292)}
      C${p(122, 323)} ${p(148, 318)} ${p(163, 298)}
      C${p(149, 330)} ${p(187, 318)} ${p(191, 280)}
      Q${p(206, 263)} ${p(196, 244)}Z`,
        paint('porcelain')
      ) +
      path(
        `M${p(105, 278)} Q${p(139, 245)} ${p(168, 246)} Q${p(148, 237)} ${p(105, 278)}Z`,
        '#fff9ed'
      )
    );
  }
  return (
    path(
      `M${p(222, 232)} C${p(291, 220)} ${p(327, 184)} ${p(359, 136)}
    C${p(370, 119)} ${p(385, 150)} ${p(364, 181)}
    C${p(420, 139)} ${p(413, 188)} ${p(368, 217)}
    C${p(411, 203)} ${p(384, 250)} ${p(342, 262)}
    C${p(369, 265)} ${p(343, 298)} ${p(316, 292)}
    C${p(332, 310)} ${p(298, 322)} ${p(277, 304)}
    C${p(288, 330)} ${p(229, 316)} ${p(210, 268)}Z`,
      paint('ebony')
    ) + farCoverts(p)
  );
}
/** @param {(x:number,y:number) => string} p */
function farCoverts(p) {
  const outline = `M${p(214, 221)} C${p(250, 229)} ${p(299, 205)} ${p(327, 180)}
    C${p(348, 159)} ${p(347, 191)} ${p(322, 208)}
    C${p(365, 183)} ${p(363, 218)} ${p(318, 232)}
    C${p(359, 228)} ${p(334, 267)} ${p(299, 254)}
    C${p(329, 266)} ${p(303, 292)} ${p(273, 270)}
    C${p(301, 307)} ${p(229, 282)} ${p(217, 252)}Z`;
  return (
    path(outline, paint('cream')) +
    `<clipPath id="bo-coverts">${path(outline, '#fff')}</clipPath><g clip-path="url(#bo-coverts)">` +
    path(
      `M${p(219, 219)} Q${p(259, 225)} ${p(304, 196)}
    Q${p(264, 224)} ${p(273, 241)} Q${p(246, 246)} ${p(282, 281)}
    Q${p(245, 286)} ${p(216, 247)}Z`,
      paint('honey')
    ) +
    '</g>'
  );
}

// Her hocks bend backwards while each ankle is pinned to its own target.
/** @param {Point} hip @param {Point} ankle @param {number} upper @param {number} lower @param {string} shade */
function leg(hip, ankle, upper, lower, shade) {
  const [u, v] = sub(ankle, hip);
  const distance = Math.hypot(u, v);
  const projection = (upper * upper - lower * lower + distance * distance) / (2 * distance);
  // A Hermite blend into full extension removes the speed spike a hard
  // square-root limit would produce at the top of each step.
  const height2 = upper * upper - projection * projection;
  const ease = clamp(0.5 + height2 / 1400);
  const bend = height2 >= 700 ? Math.sqrt(height2) : Math.sqrt(700) * ease * ease * (2 - ease);
  const knee = add(hip, [
    (projection * u - bend * v) / distance,
    (projection * v + bend * u) / distance,
  ]);
  return stroke(`M${xy(hip)} L${xy(knee)} ${xy(ankle)}`, paint(shade), 11.6);
}
/** @param {Pose} m */
function legs(m) {
  const pos = [m.dx, m.dy];
  const back = add(pos, [187, 315]);
  const support = [161 - 56 * m.kick, 454.85 - m.lift];
  const front = add(pos, [164, 322]);
  const toe = add(pos, [195 + m.toeX, 405 + m.toeY]);
  toe[1] = Math.min(toe[1], 438 - m.lift);
  const k = m.kick;
  return (
    leg(back, support, 71, 72, 'support') +
    group(
      support,
      0,
      path(
        `M-4 -5 C${-17 - 10 * k} -2 ${-26 - 10 * k} 5 ${-21 - 9 * k} 12
        Q${-19 - 12 * k} 14 ${-3 - 7 * k} 8
        C${8 - 14 * k} 16 ${17 - 14 * k} 20 ${20 - 14 * k} 16.8
        Q${23 - 13 * k} 13 ${10 - 10 * k} 6
        C${21 - 9 * k} 9 ${37 - 12 * k} 16 ${37 - 12 * k} 10 Q${37 - 13 * k} 1 4 -4Z`,
        paint('leg')
      )
    ) +
    leg(front, toe, 62, 69, 'shank') +
    group(
      toe,
      m.toeAngle,
      path(
        'M-8 -7 C0 -10 8 -6 13 0 C25 14 26 34 18 34 Q15 34 13 26 L7 14 C9 27 9 35 3 35 C-5 35 1 22 -6 11 Q-10 3 -8 -7Z',
        paint('leg')
      ) + path('M5 8 Q13 11 15 24 L7 14Z', '#b53820')
    )
  );
}

/** @param {Pose} m */
function scarfTrail(m) {
  const end = [39 + m.droop * 9 - 19 * step(-m.silk / 110), 257 + m.silk];
  const s = m.silk,
    r = m.ripple;
  return (
    path(
      `M174 221 C145 ${num(212 + s * 0.16)} 135 ${num(181 + s * 0.41 + r * 0.6)} 95 ${num(207 + s * 0.58 + r)}
   Q82 ${num(213 + s * 0.58 + r)} 82 ${num(231 + s * 0.71 + r)}
   Q63 ${num(244 + s * 0.82 + r * 0.65)} ${xy(end)}
   C${xy(add(end, [15, 21]))} 70 ${num(281 + s + r * 0.5)} 95 ${num(259 + s * 0.75 + r)}
   Q130 ${num(225 + s * 0.35 + r)} 171 237Z`,
      paint('silk')
    ) +
    path(
      `M166 222 Q144 ${num(211 + s * 0.21 + r * 0.51)} 127 ${num(217 + s * 0.48 + r * 0.76)}
   Q111 ${num(246 + s * 0.68 + r)} 95 ${num(259 + s * 0.75 + r)}
   Q128 ${num(223 + s * 0.33 + r)} 170 237Z`,
      '#851e22'
    ) +
    path(
      `M89 ${num(217 + s * 0.6 + r)} Q103 ${num(199 + s * 0.52 + r)} 132 ${num(203 + s * 0.36 + r * 0.59)}
   Q103 ${num(205 + s * 0.52 + r)} 89 ${num(217 + s * 0.6 + r)}Z`,
      '#c34440'
    )
  );
}
/** @param {Pose} m */
function scarf(m) {
  return (
    turn(
      [231, 252],
      m.sway * 0.75,
      path('M244 247 C254 258 265 306 251 333 C243 348 234 330 231 307 L222 252Z', paint('wine')) +
        path('M232 269 Q247 260 254 281 Q240 289 237 323Z', '#711b1d')
    ) +
    turn(
      [220, 250],
      m.sway,
      path('M217 254 C219 271 202 315 213 338 C220 354 242 338 238 297 L232 257Z', paint('wine')) +
        path('M217 264 L236 267 237 282 Q225 285 214 280Z', '#74191b')
    ) +
    path(
      'M167 204 C164 219 199 235 220 234 C247 233 253 206 238 192 C263 201 262 218 258 226 C272 257 241 282 213 274 C193 268 169 253 160 241 Q152 230 167 217Z',
      paint('silk')
    ) +
    path('M207 251 Q240 264 258 224 C256 258 232 264 207 251Z', '#72191c') +
    path('M167 217 Q191 246 230 231 C211 242 185 247 167 217Z', '#9a262b') +
    path('M171 246 Q213 277 237 267 Q209 282 171 246Z', '#b22f33')
  );
}

/** @param {Pose} m */
function headFrame(m) {
  // For a grooming stroke the upper tip follows one feather through its
  // springy motion. The neck bridges the chest and this moving skull.
  let displacement = [m.headX, m.headY];
  if (m.preen) {
    const feather = wingPoint(m, false, 329, 181);
    const fixed = sub(feather, pivot(billPoints(m).upperTip, headPivot, m.pitch));
    displacement = lerp(displacement, fixed, m.preen);
  }
  /** @param {Point} p */
  const map = (p) => add(displacement, pivot(p, headPivot, m.pitch));
  return { map, displacement };
}
/** @param {ReturnType<typeof headFrame>} frame */
function neck(frame) {
  const left = frame.map([162, 125]),
    right = frame.map([205, 119]);
  const chin = frame.map([177, 149]);
  const shape = `M${xy(left)} C${xy(add(left, [8, 36]))} 188 176 189 211
    C201 226 227 231 238 222 C239 195 ${xy(add(right, [1, 39]))} ${xy(right)}Z`;
  return (
    path(shape, paint('throat')) +
    `<clipPath id="bo-neck">${path(shape, '#fff')}</clipPath><g clip-path="url(#bo-neck)">` +
    path(
      `M${xy(left)} Q${xy(add(chin, [1, 3]))} 187 189
    C179 144 ${xy(add(chin, [17, -2]))} 224 177
    Q${xy(add(right, [1, 22]))} ${xy(right)}Z`,
      paint('honey')
    ) +
    '</g>'
  );
}
/** @param {Pose} m */
function body(m) {
  return (
    path(
      'M104 305 C111 263 147 237 189 230 Q234 226 242 269 C243 311 204 353 151 344 Q108 338 104 305Z',
      paint('porcelain')
    ) +
    fade(
      0.85 - 0.65 * step(m.left / 36),
      path(
        'M108 301 Q128 260 160 253 Q187 251 191 279 Q195 297 181 321 Q209 318 226 285 Q213 332 156 344 Q108 345 108 301Z',
        paint('honey')
      )
    ) +
    path('M158 344 Q194 334 218 311 Q202 338 158 344Z', '#f4cca9')
  );
}

/** @param {Pose} m @param {boolean} far */
function eye(m, far) {
  const close = clamp(m.blink + (far ? 0 : m.wink));
  const open = 1 - close;
  const w = m.worry;
  const [x, y] = far ? [230 + 6 * m.turn, 77 + 5 * m.turn] : [181 - 10 * m.turn, 93 - 2 * m.turn];
  const r = far ? 10 + 6 * m.turn + 3 * w : 22 + 4 * w;
  const l = far ? 12 + 2 * m.turn + 5 * w : 15 + 7 * w;
  const lift = 2.5 * m.joy;
  const left = [-r, far ? -2 : 3];
  const right = [r, far ? 4 : 0];
  const top = mix(-8, -l * 1.6 + w * 2, open);
  const low = mix(-8, l * 1.26 - lift, open);
  const lid = `M${xy(left)} C${xy([-r * 0.72, top + 3 * w])} ${xy([r * 0.58, top - 3 * w])} ${xy(right)}`;
  const white =
    lid + ` C${xy([r * 0.87, low + open * 2])} ${xy([-r * 0.53, low + open * 2])} ${xy(left)}Z`;
  const id = far ? 'bo-far' : 'bo-near';
  const irisX = (far ? 0.18 - 0.49 * w : -0.25 + 0.46 * w) * r + m.gazeX * (far ? 3.5 : 6);
  const irisY = 2 + m.gazeY * 7;
  const size = far ? 8.2 + m.turn * 3 + 2 * w : 13.9 + w * 2;
  const eyelash = far
    ? path(
        `M${xy([r * 0.58, top * 0.44])} Q${xy([r + 7, 4])} ${xy([r + 10, -10])} Q${xy([r + 10, 1])} ${xy(right)}Z`,
        '#321b15'
      )
    : path(
        `M${xy([-r * 0.8, top * 0.52])} Q${xy([-r - 1, 5])} ${xy([-r - 18, 2])} Q${xy([-r - 10, 11])} ${xy([-r * 0.67, 6])}Z`,
        '#321b15'
      );
  const iris =
    oval(irisX, irisY, size, size * 1.16, paint('iris')) +
    oval(irisX - 0.6, irisY - 0.8, size * 0.65, size * 0.82, '#321b15') +
    oval(
      irisX + size * 0.31,
      irisY - size * 0.48,
      Math.min(4.4, size * 0.36),
      Math.min(4.3, size * 0.36),
      '#fffae9'
    ) +
    oval(irisX - size * 0.35, irisY + size * 0.5, 1.3, 1.1, '#be7654');
  return group(
    [x, y],
    0,
    `<clipPath id="${id}">${path(white, '#fff')}</clipPath>` +
      fade(open, path(white, '#fffaee') + `<g clip-path="url(#${id})">${iris}</g>`) +
      eyelash +
      stroke(lid, '#321b15', far ? 3.8 : 5.1 + close) +
      (!far
        ? path(
            `M${xy([-r, 1])} Q${xy([-r - 8, 5])} ${xy([-r - 15, -2])} Q${xy([-r - 1, 2])} ${xy([-r + 3, -2])}Z`,
            '#321b15'
          )
        : '')
  );
}
/** @param {Pose} m */
function brows(m) {
  const w = m.worry,
    lift = 6 * m.brow,
    joy = 3 * m.joy;
  return (
    group(
      [-10 * m.turn + 4 * w, -lift - joy],
      0,
      path(
        `M146 ${num(72 - 3 * w)}
      C147 ${num(55 + 4 * w)} 159 ${num(44 + 11 * w)} ${xy([173 + 2 * w, 52 - 8 * w])}
      Q${xy([176 + 6 * w, 54 - 14 * w])} ${xy([172 + 9 * w, 56 - 8 * w])}
      C${xy([161 + 15 * w, 59 - 2 * w])} ${xy([154 + 5 * w, 62 - 2 * w])} 149 ${num(74 - 4 * w)}
      Q146 ${num(77 - 3 * w)} 146 ${num(72 - 3 * w)}Z`,
        '#43211b'
      )
    ) +
    fade(
      m.turn,
      group(
        [-3, -lift * 0.22],
        0,
        path(
          `M207 ${num(52 - 6 * w)} Q210 ${num(49 - 7 * w)} 213 ${num(50 - 4 * w)}
       Q220 ${num(50 + 3 * w)} 228 ${num(55 + 2 * w)}
       Q232 ${num(59 + 3 * w)} 226 ${num(58 + 2 * w)}
       Q206 ${num(57 - 1 * w)} 207 ${num(52 - 6 * w)}Z`,
          '#43211b'
        )
      )
    )
  );
}
/** @param {Pose} m */
function plume(m) {
  const a = m.crest;
  return (
    turn(
      [154, 61],
      a,
      path(
        'M198 50 Q188 28 150 27 Q143 27 136 32 C122 27 109 40 108 58 L121 52 Q108 70 85 62 C85 83 105 85 124 72 L155 59Z',
        paint('honey')
      )
    ) +
    turn(
      [131, 91],
      a * 0.78,
      path(
        'M128 81 C113 93 98 92 77 85 Q81 105 101 106 L121 88 L127 103 Q109 121 84 117 Q94 131 111 125 L123 109 Q117 129 109 137 Q122 146 136 131Z',
        paint('honey')
      )
    ) +
    path(
      'M129 75 C134 58 154 38 181 37 C224 33 242 64 246 90 C251 123 206 151 168 153 Q142 154 136 137 L147 149 Q121 141 121 114 Q112 106 129 75Z',
      paint('honey')
    ) +
    path(
      `M111 81 Q123 75 131 60 C147 38 178 29 208 40 Q${num(224 + 7 * m.turn)} 44 ${num(227 + 9 * m.turn)} 57 C${num(247 + 10 * m.turn)} 70 ${num(250 + 10 * m.turn)} 98 238 116 C220 134 194 147 165 146 Q144 145 138 125 Q137 134 142 142 Q122 132 122 109 Q107 116 87 116 Q106 111 114 92 Q96 96 77 85 Q92 87 111 81Z`,
      paint('porcelain')
    ) +
    path('M183 37 Q202 35 218 46 L204 44 L205 48 Q199 39 183 37Z', '#f1cfae') +
    path('M127 72 Q146 38 176 38 Q147 42 127 72Z', '#fffbec')
  );
}

/** @param {Pose} m */
function billPoints(m) {
  const hinge = [203 - 16 * m.turn, 110 + 12 * m.frown];
  const upperTip = [322 - 36 * m.turn, 118 + 24 * m.frown];
  const lowerTip = pivot(upperTip, hinge, m.jaw * 34.7);
  /** @param {Point} point */
  const corner = (point) => add(lerp(hinge, point, 0.45), [0, 6 - 44 * m.frown]);
  return { hinge, upperTip, lowerTip, upper: corner(upperTip), lower: corner(lowerTip) };
}
/** @param {Pose} m */
function beak(m) {
  const { hinge: h, upperTip: u, lowerTip: d, upper: c, lower: l } = billPoints(m);
  const b = [216 - 16 * m.turn, 84 + 3 * m.frown];
  const top = `M${xy(h)} Q${xy(c)} ${xy(u)}`;
  const fork = lerp(h, u, 0.97 - 0.54 * step(m.jaw / 0.5));
  const curl = lerp(h, c, 0.54);
  const corner = lerp(curl, lerp(c, u, 0.54), 0.54);
  const tongue = add(lerp(h, d, 0.5), [4, -14 * step(m.jaw / 0.55)]);
  const throat =
    path(
      `M${xy(h)} L${xy(add(fork, [0, -6]))} Q${xy(add(fork, [13, 10]))} ${xy(d)} Q${xy(l)} ${xy(h)}Z`,
      '#732016'
    ) +
    path(
      `M${xy(h)} L${xy(fork)} Q${xy(lerp(fork, d, 0.43))} ${xy(lerp(d, h, 0.13))} Q${xy(l)} ${xy(h)}Z`,
      '#491b13'
    ) +
    fade(
      step(m.jaw / 0.4),
      path(
        `M${xy(lerp(h, d, 0.3))} Q${xy(tongue)} ${xy(lerp(h, d, 0.91))} Q${xy(l)} ${xy(lerp(h, d, 0.3))}Z`,
        '#b33c29'
      )
    );
  return (
    fade(step(m.jaw / 0.055), throat) +
    path(
      `M${xy(h)} Q${xy(l)} ${xy(d)} Q${xy(add(d, [3, 3]))} ${xy(add(d, [-2, 3]))}
      Q${xy(add(l, [-10, 24]))} ${xy(h)}Z`,
      paint('chin')
    ) +
    path(
      top +
        ` Q${xy(add(u, [3, -1]))} ${xy(add(u, [-1, -3]))}
      Q${xy(add(lerp(u, b, 0.4), [0, -11]))} ${xy(add(b, [10, -2]))}
      C${xy(add(b, [-9, -5]))} ${xy(add(h, [24, -8]))} ${xy(h)}Z`,
      paint('bill')
    ) +
    stroke(top, '#ac3120', 1.3 + 4 * m.frown) +
    path(
      `M${xy(h)} Q${xy(add(curl, [0, -2.5]))} ${xy(corner)} Q${xy(add(curl, [0, 3.8]))} ${xy(add(h, [0, 1.3]))}Z`,
      '#752317'
    ) +
    oval(h[0], h[1], 1.6 + 1.6 * m.frown, 1.6 + 1.6 * m.frown, '#752317') +
    group(add(b, [12, 12]), -4 + 11 * m.frown, path('M0 0 Q0 -8 12 3 Q7 1 0 0Z', '#af3625')) +
    path(
      `M${xy(add(b, [3, 6]))} Q${xy(add(b, [5, -4]))} ${xy(add(b, [23, 2]))} Q${xy(add(b, [6, -1]))} ${xy(add(b, [3, 6]))}Z`,
      '#f77d4e'
    )
  );
}
/** @param {Pose} m */
function face(m) {
  return (
    plume(m) +
    fade(0.93, oval(165 - 11 * m.turn, 121, 15.4, 11.8, paint('blush'))) +
    fade(0.38 * m.turn, oval(233, 106, 11.8, 9.3, paint('blush'))) +
    brows(m) +
    eye(m, true) +
    eye(m, false) +
    beak(m)
  );
}

const score = [
  { start: 0.213, duration: 0.266, dx: 72, dy: 105, a: -12, color: '#276e70' },
  { start: 0.387, duration: 0.255, dx: 96, dy: 99, a: 17, color: '#b44630' },
  { start: 0.576, duration: 0.288, dx: 70, dy: 86, a: -8, color: '#276e70' },
];
/** @param {Pose} m */
function voice(m) {
  const head = headFrame(m);
  const offset = add(stage, [m.dx, m.dy]);
  /** @param {Point} p */
  const world = (p) => add(offset, head.map(p));
  const bill = billPoints(m);
  const upperTip = world(bill.upperTip),
    lowerTip = world(bill.lowerTip);
  return { hinge: world(bill.hinge), upperTip, lowerTip, mouth: lerp(upperTip, lowerTip, 0.5) };
}
const origins = score.map(({ start }) => voice(performance('signature', start)).mouth);
/** @param {number} t */
function melody(t) {
  return score.map(({ start, duration, dx, dy, a, color }, i) => {
    const progress = clamp((t - start) / duration);
    const origin = origins[i];
    const distance = Math.min(origin[1] - 38, dy);
    const center = add(origin, [
      dx * (1 - (1 - progress) ** 3) + 6 * Math.sin(2 * Math.PI * progress),
      -distance * (0.41 * progress + 0.59 * progress * progress),
    ]);
    const scale = step(progress / 0.19);
    const opacity = step((progress - 0.053) / 0.095) * step((1 - progress) / 0.23);
    const tilt = a * (1 - 2 * progress);
    return { start, progress, origin, center, opacity, scale, tilt, color };
  });
}

/** Stage-space bill endpoints, their midpoint, and notes born at that midpoint.
 * Each note carries its original mouth position and current center.
 * @param {number} t
 */
export function bocianaContact(t) {
  return { ...voice(performance('signature', t)), notes: melody(t) };
}
/** @param {number} t */
function notes(t) {
  return melody(t)
    .map(({ center, opacity, scale, tilt, color }, i) => {
      if (!opacity) return '';
      const eighth =
        path('M4 10 V-19 Q4 -23 8 -20 C11 -14 24 -14 18 -1 Q17 1 16 -2 Q14 -8 9 -9 L9 10Z', color) +
        turn([-1, 11], -20, oval(-1, 11, 10.5, 7.3, color));
      const pair =
        path('M-10 11 V-13 Q-10 -16 -7 -16 L15 -21 Q19 -22 19 -19 V6 H14 V-11 L-5 -7 V11Z', color) +
        turn([-14, 12], -23, oval(-14, 12, 9.6, 6.6, color)) +
        turn([10, 7], -23, oval(10, 7, 9.6, 6.6, color));
      return fade(
        opacity,
        group(center, tilt, `<g transform="scale(${num(scale)})">${i === 2 ? pair : eighth}</g>`)
      );
    })
    .join('');
}

/** Contents of the shared 500 × 540 stage, with no background or cast shadow.
 * @param {string} event @param {number} t
 */
export function bociana(event, t, take, gaze) {
  const m = performance(event, t, gaze);
  const frame = headFrame(m);
  const art =
    feathers(m, false) +
    body(m) +
    scarfTrail(m) +
    feathers(m, true) +
    path('M169 228 Q154 191 206 185 C256 182 276 227 239 242Z', paint('wine')) +
    neck(frame) +
    scarf(m) +
    group(frame.displacement, 0, turn(headPivot, m.pitch, face(m)));
  return (
    '<defs>' +
    colors +
    '</defs>' +
    group(stage, 0, legs(m) + group([m.dx, m.dy], 0, art)) +
    (event === 'signature' ? notes(t) : '')
  );
}
