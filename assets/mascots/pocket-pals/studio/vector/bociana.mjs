// Bociana balances on her back leg. Coordinates are in the bird's drawing
// space until the final translation to the stage. Positive angles turn right.
/** @typedef {number[]} Point A coordinate pair in drawing or stage space. */
/** @typedef {ReturnType<typeof performance>} Pose */
import { beat, doings, held, isDoing, isMood, moods, presence, swing } from './presence.mjs';
import { kit } from './props.mjs';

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
    squint: 0,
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
    lean: 0,
    flex: 0,
    wide: 0,
    lid: 0,
    sad: 0,
    crisp: 0,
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
  const open = pivot(outer, left ? shoulderLeft : shoulderRight, left ? m.left : m.right);
  const arm = left ? m.near : m.far;
  return arm ? folded(arm, open, folds.get(x + ' ' + y)) : open;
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
      (m.near ? path(traced(armEdge, p), paint('porcelain')) : '') +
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
/** The part behind her neck. */
const scarfBack = path('M169 228 Q154 191 206 185 C256 182 276 227 239 242Z', paint('wine'));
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
  return { map, displacement, flex: m.flex };
}
/** @param {ReturnType<typeof headFrame>} frame */
function neck(frame) {
  // In an act the head goes far. Then the neck arches over to it like a heron's: its upper end
  // turns with the way to the head, and not with the head itself.
  const [skull, base] = [
    [182, 104],
    [214, 216],
  ];
  const [u, v] = sub(frame.map(skull), base);
  const arch = 1.4 * (Math.atan2(u, -v) / rad + 16);
  /** @type {(p: Point, q: Point) => Point} */
  const top = (p, q) =>
    frame.flex ? lerp(q, add(frame.map(skull), rotate(sub(p, skull), arch)), frame.flex) : q;
  const left = top([162, 125], frame.map([162, 125])),
    right = top([205, 119], frame.map([205, 119]));
  const chin = top([177, 149], frame.map([177, 149]));
  /** @type {(p: Point, x: number, y: number) => Point} */
  const below = (p, x, y) => add(p, rotate([x, y], frame.flex * arch));
  const shape = `M${xy(left)} C${xy(below(left, 8, 36))} 188 176 189 211
    C201 226 227 231 238 222 C239 195 ${xy(below(right, 1, 39))} ${xy(right)}Z`;
  return (
    path(shape, paint('throat')) +
    `<clipPath id="bo-neck">${path(shape, '#fff')}</clipPath><g clip-path="url(#bo-neck)">` +
    path(
      `M${xy(left)} Q${xy(below(chin, 1, 3))} 187 189
    C179 144 ${xy(below(chin, 17, -2))} 224 177
    Q${xy(below(right, 1, 22))} ${xy(right)}Z`,
      paint('honey')
    ) +
    '</g>'
  );
}
const belly =
  'M104 305 C111 263 147 237 189 230 Q234 226 242 269 C243 311 204 353 151 344 Q108 338 104 305Z';
/** @param {Pose} m */
function body(m) {
  return (
    path(belly, paint('porcelain')) +
    fade(
      0.85 - 0.65 * step(m.left / 36 + m.flex),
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
  const close = clamp(m.blink + (far ? m.squint : m.wink));
  const open = 1 - close;
  const w = Math.max(m.worry, m.wide);
  const [x, y] = far ? [230 + 6 * m.turn, 77 + 5 * m.turn] : [181 - 10 * m.turn, 93 - 2 * m.turn];
  const r = far ? 10 + 6 * m.turn + 3 * w : 22 + 4 * w;
  const l = far ? 12 + 2 * m.turn + 5 * w : 15 + 7 * w;
  const lift = 2.5 * m.joy;
  // A shut eye smiles. When she is sad it hangs instead, and an open one is higher in the middle.
  const hang = m.sad * close;
  const slant = 3 * w + (far ? -6 : 6) * m.sad * open;
  const left = [-r, far ? -2 - 6 * hang : 3 + 4 * hang];
  const right = [r, far ? 4 + 4 * hang : -6 * hang];
  const shut = 24 * m.sad - 8;
  const top = mix(shut, (-l * 1.6 + w * 2) * (1 - m.lid), open);
  const low = mix(shut, l * 1.26 - lift, open);
  const lid = `M${xy(left)} C${xy([-r * 0.72, top + slant])} ${xy([r * 0.58, top - slant])} ${xy(right)}`;
  const white =
    lid + ` C${xy([r * 0.87, low + open * 2])} ${xy([-r * 0.53, low + open * 2])} ${xy(left)}Z`;
  const id = far ? 'bo-far' : 'bo-near';
  const irisX = (far ? 0.18 - 0.49 * w : -0.25 + 0.46 * w) * r + m.gazeX * (far ? 3.5 : 6);
  const irisY = 2 + m.gazeY * 7;
  const size = far ? 8.2 + m.turn * 3 + 2 * w : 13.9 + w * 2;
  const eyelash = far
    ? path(
        `M${xy([r * 0.58, top * 0.44])} Q${xy([r + 7, 4])} ${xy([r + 10, 24 * hang - 10])} Q${xy([r + 10, 1 + 6 * hang])} ${xy(right)}Z`,
        '#321b15'
      )
    : path(
        `M${xy([-r * 0.8, top * 0.52])} Q${xy([-r - 1, 5])} ${xy([-r - 18, 2 + 18 * hang])} Q${xy([-r - 10, 11 + 9 * hang])} ${xy([-r * 0.67, 6 + 3 * hang])}Z`,
        '#321b15'
      );
  const iris =
    oval(irisX, irisY, size, size * 1.16, paint('iris')) +
    oval(irisX - 0.6, irisY - 0.8, size * 0.65, size * 0.82, '#321b15') +
    oval(
      irisX + size * 0.31,
      irisY - size * 0.48,
      Math.min(4.4 + m.sad, size * 0.36),
      Math.min(4.3 + m.sad, size * 0.36),
      '#fffae9'
    ) +
    oval(irisX - size * 0.35, irisY + size * 0.5, 1.3 + 1.2 * m.sad, 1.1 + 1.2 * m.sad, '#be7654');
  // In a mood the lids stay on the way for so long that one would look through a fading eye.
  const seen = mix(open, step(open / 0.3), m.crisp);
  return group(
    [x, y],
    0,
    `<clipPath id="${id}">${path(white, '#fff')}</clipPath>` +
      fade(seen, path(white, '#fffaee') + `<g clip-path="url(#${id})">${iris}</g>`) +
      eyelash +
      stroke(lid, '#321b15', far ? 3.8 : 5.1 + close) +
      (!far
        ? path(
            `M${xy([-r, 1 + 5 * hang])} Q${xy([-r - 8, 5 + 6 * hang])} ${xy([-r - 15, 10 * hang - 2])} Q${xy([-r - 1, 2 + 5 * hang])} ${xy([-r + 3, 7 * hang - 2])}Z`,
            '#321b15'
          )
        : '')
  );
}
/** @param {Pose} m */
function brows(m) {
  const w = m.worry * (1 + 0.45 * m.sad),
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
/** The outline of her head. @param {Pose} m */
const skull = (m) =>
  `M111 81 Q123 75 131 60 C147 38 178 29 208 40 Q${num(224 + 7 * m.turn)} 44 ${num(227 + 9 * m.turn)} 57 C${num(247 + 10 * m.turn)} 70 ${num(250 + 10 * m.turn)} 98 238 116 C220 134 194 147 165 146 Q144 145 138 125 Q137 134 142 142 Q122 132 122 109 Q107 116 87 116 Q106 111 114 92 Q96 96 77 85 Q92 87 111 81Z`;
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
    path(skull(m), paint('porcelain')) +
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
/** @param {Pose} m @param {string} shadow Of something that lies on her head. */
function face(m, shadow = '') {
  return (
    plume(m) +
    shadow +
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

// ---- Beside an exercise ------------------------------------------------------------------------

/** @type {(d: string) => Point[]} */
const points = (d) => [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [+x, +y]);
/** The same outline with every point somewhere else.
 * @param {string} d @param {(x: number, y: number) => string} p
 */
const traced = (d, p) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => p(+x, +y));

// Her wing feathers are her hands: for an act the fan folds up into an arm with four fingers. Each
// outline is written twice, on the open fan and on a straight arm, where x runs along the bones
// from the shoulder and y across them, positive on the side of the loose feathers.
/** @type {Map<string, { x: number, y: number, turns: boolean }>} */
const folds = new Map();
/** @type {(open: string, arm: string, turns?: boolean) => string} */
function both(open, arm, turns = true) {
  const goals = points(arm);
  points(open).forEach((p, i) => folds.set(p.join(' '), { x: goals[i][0], y: goals[i][1], turns }));
  return open;
}
const fingers =
  'C128 -22 160 -26 178 -19 C197 -10 187 -2 153 -5 C210 -10 211 9 152 4 C206 11 198 28 147 12';
both(
  'M169 247 C120 251 49 296 36 331 C30 349 49 340 66 328 C44 366 60 395 101 333 C93 356 118 350 135 332 C129 359 180 337 190 285 Q194 253 169 239Z',
  'M104 -13 ' + fingers + ' C182 34 164 46 104 16 Q98 0 104 -11Z'
);
both(
  'M108 275 Q137 241 180 246 C199 269 192 309 166 318 Q155 319 159 306 C143 324 124 317 133 302 Q99 326 107 299 Q74 307 86 287Z',
  'M112 -16 Q60 -28 12 -12 C-2 16 20 38 56 32 Q72 34 70 27 C92 53 124 43 103 18 Q144 32 124 6 Q160 10 130 -12Z'
);
const sleeve = both(
  'M196 244 C173 219 104 260 87 284 C74 302 99 298 118 282 C91 312 117 317 140 292 C122 323 148 318 163 298 C149 330 187 318 191 280 Q206 263 196 244Z',
  'M0 -20 C40 -32 92 -28 126 -18 C150 -10 146 4 120 1 C146 9 134 26 103 14 C122 35 94 44 70 26 C80 50 18 48 2 22 Q-8 2 0 -18Z'
);
both('M105 278 Q139 245 168 246 Q148 237 105 278Z', 'M112 -18 Q60 -22 14 -20 Q60 -31 112 -18Z');
const farFeathers = both(
  'M222 232 C291 220 327 184 359 136 C370 119 385 150 364 181 C420 139 413 188 368 217 C411 203 384 250 342 262 C369 265 343 298 316 292 C332 310 298 322 277 304 C288 330 229 316 210 268Z',
  'M60 -14 ' + fingers + ' C182 34 164 46 110 22 C126 54 92 60 66 32 C62 44 34 44 10 14Z'
);
const farSleeve = both(
  'M214 221 C250 229 299 205 327 180 C348 159 347 191 322 208 C365 183 363 218 318 232 C359 228 334 267 299 254 C329 266 303 292 273 270 C301 307 229 282 217 252Z',
  'M0 -20 C40 -32 92 -28 126 -18 C150 -10 146 4 120 1 C146 9 134 26 103 14 C122 35 94 44 70 26 C84 50 48 54 34 32 C44 52 4 44 0 20Z'
);
both(
  'M219 219 Q259 225 304 196 Q264 224 273 241 Q246 246 282 281 Q245 286 216 247Z',
  'M2 -20 Q44 -30 96 -25 Q56 -12 60 4 Q34 8 62 34 Q20 44 0 14Z'
);
// The rest lies hidden on the open fan, clear of the notches between its feathers. First the
// feathers that hang from her forearm and elbow.
const loose = both(
  'M120 302 C104 330 86 328 84 312 C94 332 106 334 112 318 C122 338 136 336 142 314 C150 330 166 320 172 302 Q150 292 120 302Z',
  'M112 10 C142 28 134 54 90 28 C110 50 90 60 68 32 C80 54 58 58 44 32 C40 28 26 24 14 16 Q50 -4 112 10Z'
);
const elbowFeathers = both(
  'M150 270 C144 284 142 288 141 290 C146 300 152 304 160 298 L176 280 Q166 262 150 270Z',
  'M76 6 C84 46 50 60 40 36 C34 58 4 48 0 20 L10 -2 Q40 -10 76 6Z'
);
// Then the arm and the hand seen from their edge, which show while the wing turns over.
const armEdge = both(
  'M184 250 C150 249 122 262 104 278 L112 281 C126 284 158 292 186 286Z',
  'M6 15 C44 15 84 14 118 11 L118 -11 C84 -15 44 -17 6 -15Z',
  false
);
const handEdge = both(
  'M112 290 C90 300 60 314 42 328 C39 334 44 335 50 331 C48 334 55 333 62 326 C84 328 108 322 126 312Z',
  'M104 13 C124 17 160 18 182 14 C196 11 194 4 178 2 C197 4 214 -3 203 -8 C186 -15 124 -16 104 -13Z',
  false
);

// Along the arm: upper arm, elbow, forearm, wrist, and then the hand with its palm.
const bones = [36, 52, 34, 26];
const wristEnd = 148;
const palm = 164;

/** The way along an arc that starts straight ahead.
 * @param {number} length @param {number} turned @returns {Point}
 */
function arc(length, turned) {
  const half = (rad * turned) / 2;
  return rotate([half ? (length * Math.sin(half)) / half : length, 0], turned / 2);
}

/** A point of a bent wing. Elbow and wrist are round, so the feathers bend without a crease. */
function onArm({ root, angle, elbow, wrist, long }, [x, y]) {
  let p = root;
  let left = x;
  let ahead = angle;
  [0, elbow, 0, wrist].forEach((turned, i) => {
    const part = Math.min(left, bones[i]);
    const bent = (turned * part) / bones[i];
    p = add(p, rotate(arc(part * long, bent), ahead));
    ahead += bent;
    left -= part;
  });
  return add(p, rotate([left * long, y], ahead));
}

/** Where a point of the open fan is on its way to the arm. */
function folded(arm, open, { x, y, turns }) {
  const { root, rest, side, spread, grip, fold } = arm;
  const beyond = Math.max(0, x - 136);
  const across = y * (turns ? side * (1 + (spread * beyond) / 40) : Math.sqrt(1 - side * side));
  const flat = rotate(sub(open, root), -rest);
  return onArm(arm, lerp(flat, [x - 0.45 * grip * beyond, across], fold));
}

/** @type {(a: Point, b: Point) => number} */
const direction = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) / rad;
/** The same angle, not more than half a turn away from another one.
 * @type {(angle: number, to: number) => number}
 */
const closest = (angle, to) => angle - 360 * Math.round((angle - to) / 360);

/** The open wing as a pose. */
const fan = { elbow: 0, wrist: 0, spread: 0.4, grip: 0, fold: 0, front: 215, long: 1 };
/** Bends a wing so that its palm gets to a point.
 *
 * `side` is 1 when the wing shows its inside and -1 when it shows its back, and the elbow turns to
 * the other `way`. The feathers can `spread` like fingers or `grip`. From the place `front` on,
 * the wing comes before the things that she holds.
 */
function reach(root, middle, hand, angle, { side = 1, way = -side, ...how }) {
  const [upper, elbow, fore, wrist] = bones;
  // Seen from the middle of the elbow, for half of its angle.
  const chord = (h) => [
    elbow * (h ? Math.sin(h) / h : 1) + (upper + fore) * Math.cos(h),
    way * (fore - upper) * Math.sin(h),
  ];
  let half = 0;
  let start = 0;
  let ahead = direction(root, hand);
  // The place of the wrist depends on the forearm and the other way round. They soon agree.
  for (let i = 0; i < 10; i++) {
    const last = rotate(arc(wrist, closest(angle - ahead, 0)), ahead);
    const goal = sub(hand, add(last, rotate([palm - wristEnd, 0], angle)));
    const far = Math.hypot(...sub(goal, root));
    let [low, high] = [0, 1.45];
    for (let k = 0; k < 20; k++) {
      half = (low + high) / 2;
      if (Math.hypot(...chord(half)) > far) low = half;
      else high = half;
    }
    const [x, y] = chord(half);
    const straight = direction(root, goal) - Math.atan2(y, x) / rad;
    start = straight - (way * half) / rad;
    ahead = straight + (way * half) / rad;
  }
  const arm = {
    ...{ ...fan, fold: 1, root, side, ...how },
    angle: closest(start, middle),
    elbow: (2 * way * half) / rad,
    wrist: closest(angle - ahead, 0),
  };
  // At full stretch her feathers give a little.
  const [asked, got] = [hand, onArm(arm, [palm, 0])].map((p) => Math.hypot(...sub(p, root)));
  return { ...arm, long: Math.min(1.12, Math.max(1, asked / got)) };
}

/** From one pose of a wing to another. It turns in its joints, so it keeps its length. */
function swung(a, b, t) {
  const arm = { ...a };
  for (const key of ['angle', 'elbow', 'wrist', 'spread', 'grip', 'fold', 'long'])
    arm[key] = mix(a[key], b[key], t);
  // A wing that turns over comes towards us meanwhile, so it looks short. It turns quickly, and
  // in that moment it also comes before the thing in her hand or goes behind it.
  const turns = a.side * b.side < 0;
  const over = turns ? ramp(t, 0.25, 0.75) : t;
  if (turns) arm.long *= 1 - (b.short ?? 0.46) * Math.sin(Math.PI * t) ** 2;
  for (const key of ['side', 'front']) arm[key] = mix(a[key], b[key], over);
  return arm;
}

/** From a to b in a curve that bends towards a third value. */
const curve = (a, via, b, t) => mix(mix(a, via, t), mix(via, b, t), t);
/** Opens and closes n times between a and b, like a mouth or a tapping foot. */
const flaps = (t, a, b, n) => Math.abs(Math.sin(n * Math.PI * clamp((t - a) / (b - a))));
/** Goes from 0 to 1 between a and b, and stays there. */
const ramp = (t, a, b) => step((t - a) / (b - a));
/** @type {(size: number, art: string) => string} */
const scaled = (size, art) => `<g transform="scale(${num(size)})">${art}</g>`;
/** A prop that lies somewhere, turned and smaller. `grip` is where she holds it. */
const thing = (at, angle, size, grip = [0, 0]) => ({ at, angle, size, grip });
/** Where a point of a thing is, and by default the point that she holds. */
const onThing = ({ at, angle, size, grip }, [x, y] = grip) =>
  add(at, rotate([x * size, y * size], angle));

const props = kit('bo-', '#3b86c8');
const penSize = 0.92;
const glassSize = 0.9;
/** A microphone whose head is at a point. */
const micAt = (head, angle, size = 0.92) =>
  thing(sub(head, rotate([0, -76 * size], angle)), angle, size);

// Poses of the near wing that several acts share.
const atSide = (s) => s.near(s.place([54, 316]), 142, { side: -1, spread: 0.6 });
const flung = (s, up = 0) => s.near(s.place([34, 192 - up]), 200 + up / 2, { side: -1, spread: 1 });
const onHeart = (s, up = 0) => s.near(s.place([238, 272 - up]), -24, { spread: 0.5, front: 0 });

// An act gets the phase of its round and returns what is different from rest: the channels of
// performance, how much she heeds the learner instead of her prop, a point for the tip of her bill,
// and what the prop needs. The wings come last, when `s` knows where she is: it finds points of the
// body (`place`) and of the head, and bends a wing so that the hand gets to a point.
const acts = {
  /** An actress with her script: a line overwhelms her, and her bill turns the page. */
  read(t) {
    const line = Math.min(1.999, 2 * clamp(((t + 0.07) % 1) / 0.24)) % 1;
    const along = line < 0.8 ? 2.5 * line - 1 : 1 - 2 * step(5 * line - 4);
    const gasp = held(t, 0.17, 0.205, 0.25, 0.34);
    const drama = held(t, 0.19, 0.37, 0.45, 0.63);
    const sly = held(t, 0.53, 0.58, 0.65, 0.7);
    const dip = held(t, 0.65, 0.73, 0.84, 0.94);
    const calmly = 1 - Math.max(gasp, drama, sly, dip);
    const swells = drama * ramp(t, 0.33, 0.46);
    const spot = [292 - 6 * drama + 6 * dip, 346 - 4 * drama + 6 * dip];
    const book = thing(spot, 6 * drama + 1.5 * swing(t) + 4 * dip, 0.84, [44, -4]);
    // The upper corner of the page goes over the book, and the bill goes with it.
    const page = ramp(t, 0.73, 0.85);
    const bent = Math.PI * page - 0.55 * Math.sin(Math.PI * page);
    const corner = onThing(book, [-84 * Math.cos(bent), -116 - 34 * Math.sin(bent)]);
    const reads = (19 + 2.5 * along) * calmly + mix(56, 34, page) * dip;
    return {
      dx: 2 * swing(t) - 2 * drama + mix(-4, 6, page) * dip,
      dy: 3 - 5 * gasp + 2 * dip,
      lean: 3 * calmly - 3 * gasp - 6 * drama - 5 * swells + mix(0, 13, page) * dip,
      headX: 4 * along * calmly - 5 * gasp - 10 * drama,
      headY: 4 - 8 * gasp - 6 * drama,
      pitch: reads - 2 * gasp - 13 * drama - 9 * swells + 6 * sly,
      bill: { to: corner, by: dip },
      gazeX: (0.5 + 0.5 * along) * calmly + 0.7 * dip,
      gazeY: 0.9 * calmly + 0.9 * dip,
      heed: 0.12 + 0.88 * sly,
      jaw:
        0.06 +
        0.12 * calmly * flaps(t, 0, 1, 28) +
        0.42 * gasp +
        drama * (0.3 + 0.45 * flaps(t, 0.32, 0.54, 4)),
      wide: gasp,
      lid: 0.3 * calmly + 0.25 * dip,
      brow: 1.3 * gasp + 0.8 * drama + 0.7 * sly,
      blink: Math.max(held(t, 0.28, 0.32, 0.47, 0.53), beat(t, 0.05, 0.1), beat(t, 0.67, 0.72)),
      joy: 0.7 * drama + 0.8 * sly,
      crest: 12 * gasp + 5 * drama,
      toeX: 6 * swing(t) + 26 * drama + 14 * swells - 20 * dip,
      toeY: -12 * drama - 10 * swells,
      toeAngle: 8 * swing(t, 2) - 22 * drama,
      prop: { book, page },
      near(s) {
        const holds = s.near(onThing(book, [-68, -10]), 6, { spread: 0.5, grip: 0.5, front: 30 });
        const beats = 7 * swing(t, 4);
        const cries = s.near(s.place([52, 176 - beats]), 214 + beats, { side: -1, spread: 1.1 });
        return swung(holds, swung(flung(s, beats), cries, swells), drama);
      },
      far: (s) => s.far(onThing(book), book.angle - 34, { spread: 0.2, grip: 0.8 }),
    };
  },

  /** In a recording studio: she conducts, then sings along, and claps a wing over her bill. */
  listen(t) {
    const tap = 0.5 - 0.5 * Math.cos(12 * Math.PI * t);
    const side = swing(t, 3);
    const aria = held(t, 0.26, 0.37, 0.6, 0.67);
    const oops = held(t, 0.62, 0.68, 0.8, 0.9);
    const giggle = held(t, 0.76, 0.79, 0.86, 0.9) * swing(t, 18);
    const tremble = aria * swing(t, 26);
    return {
      dx: 4 * side * (1 - oops) - 3 * oops,
      dy: 4 * (1 - tap) - 5 * aria + 4 * oops + giggle,
      lean: 2 * side * (1 - oops) - 8 * aria + 4 * oops,
      headX: 2 * side * (1 - oops) - 6 * aria - 4 * oops,
      headY: 4 + 3 * (1 - tap) - 2 * aria + 5 * oops,
      pitch: 7 + 5 * (1 - tap) * (1 - aria) - 27 * aria - 2 * oops + tremble + giggle,
      gazeX: 0.5,
      gazeY: 0.3,
      heed: 0.2 + 0.8 * held(t, 0.65, 0.69, 0.86, 0.93),
      jaw: 0.04 + 0.06 * tap + aria * (0.74 + 0.04 * tremble) - 0.04 * oops,
      blink: Math.max(held(t, 0.06, 0.12, 0.6, 0.64), beat(t, 0.93, 0.98)),
      wink: held(t, 0.77, 0.8, 0.86, 0.9),
      wide: 0.9 * held(t, 0.61, 0.65, 0.74, 0.79),
      brow: 0.9 * aria + 1.2 * oops,
      joy: 0.7 * held(t, 0.05, 0.12, 0.6, 0.66) + 0.7 * held(t, 0.75, 0.79, 0.9, 0.96),
      crest: 9 * aria,
      toeX: 6 * side + 16 * aria,
      toeY: -10 * tap - 8 * aria,
      toeAngle: -14 * tap,
      near: (s) => s.near(s.head([110, 134]), 310, { side: -1, spread: 0.6 }),
      far(s) {
        const conducts = s.far(s.place([344 + 5 * side, 218 - 26 * tap]), -46 - 18 * tap, {
          spread: 0.5,
        });
        const sings = s.far(s.place([356, 164 + 2 * tremble]), -66 + 3 * tremble, { spread: 1.1 });
        const hush = s.far(s.head([258, 142]), -116, { spread: 0.5, front: 74 });
        return swung(swung(conducts, sings, aria), hush, oops);
      },
    };
  },

  /** A stork delivers: the last block hangs from her bill, rocks on the floor and is held still. */
  build(t) {
    const bow = held(t, 0.05, 0.22, 0.4, 0.56) + held(t, 0.67, 0.84, 0.84, 1);
    const low = held(t, 0.05, 0.22, 0.84, 1);
    const free = held(t, 0.225, 0.27, 0.78, 0.83);
    const gasp = held(t, 0.23, 0.27, 0.35, 0.39);
    const press = held(t, 0.345, 0.38, 0.41, 0.45);
    const bis = held(t, 0.47, 0.6, 0.67, 0.81);
    const hits = [0.55, 0.61, 0.67].map((at) => beat(t, at - 0.03, at + 0.06));
    // The bill holds the ribbon, and the block trails behind it. On the floor it rocks from corner
    // to corner.
    const stand = thing([404, 474], 0, 0.82, [7, -130]);
    const hangs = t < 0.225 || t > 0.84;
    const loop = lerp([322, 128], onThing(stand), low);
    const trails = 3 * swing(t, 2) * (1 - low) + 8 * beat(t, 0.06, 0.18) - 5 * beat(t, 0.14, 0.23);
    const rocks = 11 * clamp((0.385 - t) / 0.15) * swing((t - 0.225) / 0.085);
    const last = { ...stand, angle: hangs ? trails - 7 * beat(t, 0.86, 0.98) : rocks };
    last.at = hangs
      ? add(stand.at, sub(loop, onThing(last)))
      : pivot(stand.at, add(stand.at, [30 * Math.sign(rocks), 0]), rocks);
    const over = lerp(onThing(last, [16, -150]), onThing(last, [14, -101]), press);
    return {
      dx: -7 * bow,
      dy: 2 * bow - 5 * bis + 3 * press,
      lean: 30 * bow - 7 * bis - 4 * gasp,
      headX: 6 - 10 * bis,
      headY: 4,
      pitch: 7 + 48 * bow - 24 * bis - 6 * gasp + 3 * (hits[0] + hits[1] + hits[2]),
      bill: { to: lerp(loop, over, free), by: hangs ? 1 : bow },
      gazeX: 0.6,
      gazeY: 0.2 + 0.7 * bow,
      heed: 0.12 + 0.8 * bis,
      jaw:
        0.02 +
        0.2 * beat(t, 0.22, 0.29) +
        0.28 * gasp +
        0.12 * beat(t, 0.8, 0.85) +
        bis * (0.35 + 0.5 * Math.max(...hits)),
      wide: gasp,
      brow: 1.1 * gasp + 0.7 * bis,
      joy: bis,
      blink: Math.max(beat(t, 0.4, 0.46), held(t, 0.54, 0.57, 0.61, 0.65), beat(t, 0.9, 0.95)),
      crest: 8 * gasp + 6 * bis,
      toeX: -84 * bow + 26 * bis,
      toeY: -14 * bis,
      toeAngle: 34 * bow - 16 * bis,
      prop: { last, hits, hangs },
      near: (s) => swung(s.near(s.place([42, 236]), 200, { side: -1, spread: 0.8 }), flung(s), bis),
      far(s) {
        // It beats: open under the block, up behind her back, and wide for the applause.
        const under = s.far(s.place([336, 302]), 10, { spread: 0.7 });
        const back = s.far(s.place([142, 134]), s.m.pitch - 82, { spread: 0.9, way: 1 });
        const claps = s.far(s.place([358, 164]), -50, { spread: 1.1 });
        return swung(swung(under, back, bow), claps, bis);
      },
    };
  },

  /** An opera about two lovers: far apart, then face to face, and so much happiness is hard to bear. */
  match(t) {
    const come = held(t, 0.02, 0.22, 0.81, 1);
    const kiss = held(t, 0.29, 0.325, 0.8, 0.84);
    const spark = held(t, 0.32, 0.33, 0.37, 0.49);
    const far = 1 - come;
    const shy = come * (1 - kiss);
    const jump = beat(t, 0.31, 0.42);
    const bliss = held(t, 0.37, 0.47, 0.69, 0.79);
    const sly = held(t, 0.72, 0.77, 0.82, 0.87);
    const waltz = bliss * swing((t - 0.4) / 0.2);
    const lifts = Math.abs(waltz);
    const pair = thing(
      [234 + 15 * waltz, 360 - 34 * bliss - 8 * jump - 5 * lifts],
      9 * waltz,
      0.86
    );
    // Face to face they lean towards each other and do not dare.
    const gap = 17 * (1 - kiss) - 5 * beat(t, 0.22, 0.29);
    const left = thing(add(pair.at, [-0.4 * gap, 0]), pair.angle + 6 * shy, 0.86, [-34, -14]);
    const right = thing(
      add(onThing(pair, [92, 0]), [0.6 * gap, 0]),
      pair.angle - 6 * shy,
      0.86,
      [20, -6]
    );
    return {
      dx: 10 * waltz + 3 * shy,
      dy: 4 * come - 3 * bliss - 9 * jump - 5 * lifts,
      lean: 5 * shy + 8 * waltz - 3 * sly - 5 * far,
      headX: 8 * come - 5 * waltz - 8 * far,
      headY: 6 + 10 * shy + 8 * bliss - 10 * far,
      pitch: 12 + 15 * shy + 6 * bliss + 12 * waltz - 6 * sly - 10 * jump - 14 * far,
      gazeX: 0.5 * come - far * swing(t, 5, 0.25),
      gazeY: 0.9 * come + 0.4 * far,
      heed: 0.12 + 0.88 * sly,
      jaw: 0.05 + 0.2 * shy + 0.4 * beat(t, 0.32, 0.46) + 0.12 * bliss + 0.25 * sly + 0.4 * far,
      wide: 0.7 * shy,
      brow: 0.8 * shy + 0.9 * bliss + 0.6 * sly + 0.6 * far,
      worry: 0.25 * bliss + 0.6 * far,
      blink: Math.max(held(t, 0.41, 0.46, 0.68, 0.73), beat(t, 0.1, 0.16), beat(t, 0.88, 0.94)),
      wink: held(t, 0.765, 0.785, 0.82, 0.845),
      joy: bliss + sly,
      crest: 14 * jump,
      toeX: 4 + 18 * bliss - 14 * waltz + 20 * far,
      toeY: -10 * bliss - 12 * jump - 8 * lifts - 8 * far,
      toeAngle: 14 * waltz - 14 * bliss - 12 * far,
      prop: { left, right, pair, spark, come },
      near(s) {
        const holds = s.near(onThing(left), left.angle - 8, { grip: 0.6, front: -12 });
        const behind = { side: -1, grip: 0.5, front: fan.front };
        return swung(s.near(s.place([56, 206]), 196, behind), holds, come);
      },
      far(s) {
        const holds = s.far(onThing(right), right.angle - 30, { spread: 0.2, grip: 0.8 });
        return swung(s.far(s.place([386, 200]), -40, { spread: 0.2, grip: 0.8 }), holds, come);
      },
    };
  },

  /** An author: two lines, a knock on the bill, an idea, and then her own words move her. */
  write(t) {
    const written = 0.66 * clamp((t - 0.02) / 0.21) + 0.34 * clamp((t - 0.36) / 0.11);
    const muse = held(t, 0.23, 0.3, 0.32, 0.39);
    const idea = held(t, 0.32, 0.35, 0.39, 0.44);
    const moved = held(t, 0.47, 0.6, 0.76, 0.88);
    const sob = held(t, 0.56, 0.6, 0.68, 0.72) * swing((t - 0.56) / 0.16);
    const push = ramp(t, 0.86, 0.95);
    const knock = muse * flaps(t, 0.275, 0.355, 2);
    const calmly = 1 - Math.max(muse, moved);
    // She holds her work away from her, to see it as the world will see it.
    const pad = thing([316 + 22 * moved, 388 - 58 * moved], 4 + 7 * moved, 0.84, [44, -56]);
    // On its way back to the first line the pencil lifts the sheet, which then flies over the rings.
    const [text, start] = [props.nib(written), props.nib(0)];
    const line = lerp([text.x, text.y], [-24, -4], ramp(t, 0.6, 0.7));
    const tip = lerp(line, [start.x, start.y], push);
    const flip = mix(Math.acos(mix(1, 33 / 126, push)) / Math.PI, 1, ramp(t, 0.92, 0.985));
    const point = add(onThing(pad, tip), [0, -14 * text.lift * (1 - moved)]);
    const reads = (20 + 0.07 * tip[0]) * calmly;
    return {
      dx: -4 * moved,
      dy: 4 * calmly - 4 * idea - 2 * moved,
      lean: 6 * calmly - 10 * moved - 2 * muse + 2 * sob,
      headX: 2 + 0.08 * tip[0] * calmly - 10 * moved,
      headY: 5 * calmly,
      pitch: reads - 6 * muse - 12 * moved + 4 * sob,
      gazeX: 0.4 + (0.01 * tip[0] + 0.1) * calmly + 0.3 * muse + 0.4 * moved,
      gazeY: 0.95 * calmly - 0.95 * muse + 0.5 * moved,
      heed: 0.12 + 0.85 * held(t, 0.7, 0.74, 0.79, 0.84),
      jaw: 0.03 + 0.12 * muse + 0.34 * moved + 0.12 * sob,
      lid: 0.3 * calmly + 0.25 * moved,
      wide: 0.7 * idea,
      brow: 0.7 * muse + 1.2 * idea + 0.8 * moved,
      worry: 0.4 * held(t, 0.54, 0.6, 0.7, 0.76),
      blink: Math.max(held(t, 0.55, 0.59, 0.69, 0.73), beat(t, 0.13, 0.19), beat(t, 0.86, 0.92)),
      joy: 0.8 * moved,
      crest: 10 * idea + 4 * moved,
      toeX: 28 * moved,
      toeY: 5 * swing(t, 4) * calmly - 16 * moved,
      toeAngle: 8 * swing(t, 4) * calmly - 20 * moved,
      prop: { pad, written, flip },
      near(s) {
        const pen = (at, angle) => {
          const hand = add(at, rotate([0, -62 * penSize], angle));
          return s.near(hand, angle + 15, { spread: 0.2, grip: 0.9, front: -12 });
        };
        const chin = add(s.head([280, 134]), [-6, 131 * penSize - 9 * knock]);
        const writes = swung(pen(point, -20 - 0.2 * tip[0]), pen(chin, -4), muse);
        const heart = s.near(s.place([226, 280 - 5 * sob]), -12, {
          spread: 0.4,
          grip: 0.6,
          front: 40,
        });
        return swung(writes, heart, moved);
      },
      far: (s) => s.far(onThing(pad), pad.angle - 4, { spread: 0, grip: 1, way: 1 }),
    };
  },

  /** She shows how it is done, bows, and the spotlight goes to the learner, with a cue. */
  mic(t) {
    const out = held(t, 0.2, 0.34, 0.86, 0.98);
    const sing = held(t, 0, 0.05, 0.16, 0.22);
    const trill = sing * swing(t, 24);
    const curtsy = beat(t, 0.19, 0.39);
    // A deep breath with her wing in the air, and there is the beat.
    const cue = held(t, 0.37, 0.47, 0.49, 0.575);
    const down = beat(t, 0.5, 0.64);
    const urge = beat(t, 0.68, 0.8);
    const dreamy = Math.max(held(t, 0.02, 0.06, 0.15, 0.2), held(t, 0.24, 0.27, 0.31, 0.35));
    const mic = micAt(
      lerp([338, 184 + 2 * trill], [396 + 4 * down + 6 * urge, 250 - 8 * cue + 4 * down], out),
      mix(-22, 36, out) + 5 * down + 4 * urge
    );
    return {
      dx: -3 * (1 - out) + 7 * out - 3 * cue + 4 * down + 3 * urge,
      dy: 7 * curtsy + 4.2 * beat(t, 0.86, 0.99) - 5 * cue + 5 * down,
      lean: -5 * (1 - out) + 13 * out + 7 * curtsy - 7 * cue + 5 * down + 3 * urge,
      headX: 4 * out - 3 * cue,
      headY: -3 * sing + 5 * out - 5 * cue + 3 * down,
      pitch: 2 - 8 * sing + 1.5 * trill + 9 * out + 14 * curtsy - 13 * cue + 14 * down + 6 * urge,
      gazeX: 0.5 + 0.3 * out,
      gazeY: 0.5 * (1 - out),
      heed: 0.15 + 0.7 * out,
      jaw:
        0.08 +
        sing * (0.62 + 0.3 * flaps(t, 0.01, 0.2, 2)) +
        0.2 * out +
        0.3 * cue +
        0.35 * down +
        0.2 * urge,
      blink: Math.max(dreamy, beat(t, 0.5, 0.56), beat(t, 0.82, 0.88)),
      wink: held(t, 0.68, 0.7, 0.75, 0.78),
      wide: 0.5 * cue,
      brow: 0.6 * sing + 0.7 * out + 0.6 * cue + 0.4 * urge,
      joy: sing + 0.8 * out,
      crest: 7 * sing + 6 * cue,
      toeX: 8 * sing - 78 * out,
      toeY: -8 * sing - 16 * out - 8 * cue + 4 * down,
      toeAngle: 36 * out - 10 * sing,
      prop: { mic, out },
      near(s) {
        const yours = s.near(s.place([34, 240 + 34 * down]), 190 - 16 * down, {
          side: -1,
          spread: 0.9,
        });
        const raised = s.near(s.place([76, 126]), 256, { side: -1, spread: 1 });
        return swung(swung(flung(s, -3 * trill), yours, out), raised, cue);
      },
      far: (s) => s.far(onThing(mic), mix(-50, 0, out), { spread: 0.2, grip: 0.9, front: 122 }),
    };
  },

  /** All ears: she leans in as far as one leg allows, and soon she conducts what she hears. */
  hear(t) {
    const nods = beat(t, 0.04, 0.17) + 0.8 * beat(t, 0.17, 0.3) + 0.7 * beat(t, 0.9, 1);
    const charmed = held(t, 0.3, 0.42, 0.68, 0.78);
    const wow = held(t, 0.73, 0.78, 0.83, 0.89);
    const conducts = held(t, 0.3, 0.4, 0.82, 0.95);
    // Two long waves: up and out, and her whole body goes with them.
    const wave = 0.5 - 0.5 * Math.cos(4 * Math.PI * clamp((t - 0.36) / 0.42));
    const legato = charmed * (2 * wave - 1);
    const mic = micAt([378, 288 + 3 * nods - 4 * wow], 38 + 2 * swing(t));
    return {
      dx: 6 + 2 * swing(t) + 3 * charmed - 4 * legato,
      dy: 3 * nods - 4 * wow - 2 * charmed + 2 * legato,
      lean: 16 + 2 * nods - 4 * legato - 4 * charmed - 3 * wow,
      headX: 10 + 3 * charmed - 4 * legato,
      headY: 9 + 4 * nods - 5 * wow - 2 * charmed,
      pitch: 1 + 13 * nods - 9 * charmed - 7 * legato - 4 * wow,
      gazeX: 0.8,
      gazeY: 0.2,
      heed: 0.8 * (1 - charmed) + 0.15,
      jaw: 0.05 + 0.1 * nods + 0.16 * charmed + 0.45 * wow,
      wide: 0.25 * (1 - charmed) + 0.6 * wow,
      brow: 0.5 + 0.7 * charmed + 0.7 * wow,
      worry: 0.3 * charmed,
      blink: Math.max(held(t, 0.34, 0.4, 0.69, 0.74), beat(t, 0.1, 0.16), beat(t, 0.9, 0.95)),
      joy: 0.4 + 0.6 * charmed,
      crest: 8 * wow + 3 * charmed,
      toeX: -84 - 8 * legato,
      toeY: -24 + 6 * nods - 10 * charmed,
      toeAngle: 44 + 10 * swing(t, 2),
      prop: { mic },
      near(s) {
        const ear = s.near(s.head([99, 122]), 305, { side: -1, spread: 0.8 });
        const high = s.near(s.place([88, 122]), 262, { side: -1, spread: 0.6 });
        const out = s.near(s.place([26, 214]), 190, { side: -1, spread: 1.1 });
        return swung(ear, swung(high, out, wave), conducts);
      },
      far: (s) => s.far(onThing(mic), 2, { spread: 0.2, grip: 0.9, front: 122 }),
    };
  },

  /** Thinking is a pose: fingertips drum on her bill, then Hamlet speaks to the thought itself. */
  think(t) {
    const hamlet = held(t, 0.36, 0.5, 0.72, 0.9);
    const speaks = held(t, 0.48, 0.52, 0.65, 0.7);
    const peek = held(t, 0.68, 0.72, 0.78, 0.83);
    const calmly = 1 - hamlet;
    // Impatient fingers, and her foot keeps time with them.
    const drum = held(t, 0, 0.04, 0.3, 0.36) * flaps(t, 0, 0.36, 5);
    const verse = speaks * flaps(t, 0.48, 0.7, 3);
    const sway = calmly * swing(t, 2, 0.02);
    return {
      dx: -2 + 5 * hamlet + 4 * sway,
      dy: 2 - 4 * hamlet + 2 * drum,
      lean: 3 * sway - calmly - 9 * hamlet + 2 * verse,
      headX: -4 * calmly - 8 * hamlet - 3 * sway,
      headY: -4 * drum - 2 * hamlet,
      pitch: 10 * peek - 5 * calmly - 17 * hamlet - 5 * drum + 4 * sway + 5 * verse,
      // Her eyes go from dot to dot.
      gazeX: 0.2 + 0.8 * ramp(t, 0.08, 0.34) * calmly + 0.6 * hamlet,
      gazeY: -0.9 * calmly - 0.7 * hamlet,
      heed: 0.12 + 0.88 * peek,
      jaw: 0.02 + 0.2 * speaks + 0.55 * verse + 0.14 * peek,
      brow: 0.6 + 0.4 * hamlet + 0.5 * peek + 0.4 * drum,
      worry: 0.55 * speaks,
      blink: Math.max(beat(t, 0.2, 0.26), held(t, 0.39, 0.43, 0.46, 0.5), beat(t, 0.88, 0.94)),
      wink: held(t, 0.735, 0.75, 0.785, 0.805),
      crest: 5 * drum + 6 * hamlet,
      toeX: 34 * hamlet,
      toeY: -14 * drum - 14 * hamlet,
      toeAngle: -20 * drum - 18 * hamlet,
      prop: { hamlet },
      near: (s) => swung(atSide(s), flung(s, -46 + 8 * verse), hamlet),
      far: (s) =>
        swung(
          s.far(s.head([248, 153 - 13 * drum]), -118 + 12 * drum, { spread: 0.5, front: 74 }),
          s.far([366, 172 - 8 * verse], -52, { spread: 1.1 }),
          hamlet
        ),
    };
  },

  /** "Do not tell me!" She shuts her eyes to remember, peeks, and pecks the card round. */
  card(t) {
    t = (t + 0.88) % 1;
    const knows = held(t, 0.03, 0.16, 0.32, 0.45);
    const digs = held(t, 0.1, 0.15, 0.24, 0.3);
    const murmur = digs * flaps(t, 0.1, 0.3, 5);
    const peek = held(t, 0.24, 0.28, 0.33, 0.38);
    const pecks = beat(t, 0.4, 0.5) + beat(t, 0.85, 0.95);
    const jolt = beat(t, 0.44, 0.52) + beat(t, 0.89, 0.97);
    const turned = ramp(t, 0.45, 0.57) + ramp(t, 0.9, 1);
    const tada = held(t, 0.5, 0.64, 0.74, 0.9);
    const spot = [374 + 5 * jolt + 4 * knows, 322 - 12 * tada + 6 * knows];
    const card = thing(spot, 8 + 7 * jolt - 4 * tada + 5 * knows, 0.9, [-22, 2]);
    return {
      dx: -7 * knows + 5 * pecks - 2 * tada,
      dy: 3 + 5 * knows - 6 * tada - 2 * murmur,
      lean: 2 - 7 * knows + 6 * pecks - 6 * tada,
      headX: 2 - 14 * knows - 8 * tada,
      headY: 4 + 13 * knows - 4 * tada - 2 * murmur,
      pitch: 13 + 13 * digs - 12 * peek + 5 * murmur + 8 * pecks - 24 * tada,
      bill: { to: onThing(card, [-47 + 6 * jolt, -112]), by: pecks },
      gazeX: 0.9,
      gazeY: 0.7 - 0.3 * tada,
      heed: 0.12 + 0.88 * Math.max(peek, held(t, 0.62, 0.66, 0.74, 0.8)),
      jaw: 0.04 + 0.22 * murmur + 0.12 * peek + tada * (0.55 + 0.25 * flaps(t, 0.56, 0.8, 2)),
      // Only one eye opens to peek, and not all the way.
      squint: peek,
      lid: 0.3 * peek,
      worry: 0.7 * digs,
      brow: 0.9 * peek + 0.9 * tada,
      blink: Math.max(
        held(t, 0.06, 0.11, 0.24, 0.27),
        beat(t, 0.46, 0.51),
        held(t, 0.78, 0.8, 0.82, 0.85)
      ),
      joy: 0.6 * peek + tada,
      crest: 5 * digs + 9 * beat(t, 0.5, 0.64) + 4 * tada,
      toeX: 6 * swing(t) + 30 * tada,
      toeY: -14 * murmur - 16 * tada,
      toeAngle: -16 * murmur - 22 * tada,
      prop: { card, turned },
      near(s) {
        // "Silence!" says her wing, and its feathers search the air for the word.
        const air = s.place([78 + 6 * murmur, 118 + 8 * murmur]);
        const hush = s.near(air, 258 + 8 * murmur, { side: -1, spread: 1.2 - 0.6 * murmur });
        return swung(swung(atSide(s), hush, knows), flung(s, 10), tada);
      },
      far: (s) => s.far(onThing(card), card.angle - 50, { spread: 0.2, grip: 0.8 }),
    };
  },

  /** She types with her bill. Then the answer: a drama in one act. */
  chat(t) {
    const types = 1 - held(t, 0.19, 0.24, 0.9, 0.98);
    const pecks = types * flaps(t, -0.055, 0.22, 5);
    const waits = held(t, 0.21, 0.26, 0.32, 0.36);
    // Her foot is impatient meanwhile.
    const taps = waits * flaps(t, 0.22, 0.34, 3);
    const pling = held(t, 0.33, 0.35, 0.38, 0.44);
    const gasp = held(t, 0.35, 0.39, 0.48, 0.56);
    const swoon = held(t, 0.4, 0.56, 0.78, 0.93);
    const love = held(t, 0.5, 0.58, 0.8, 0.89);
    // "Did you see that?"
    const shares = held(t, 0.71, 0.75, 0.82, 0.88);
    const waltz = love * swing((t - 0.52) / 0.22);
    const buzz = 3 * pling * swing(t, 40);
    const spot = [338 + 22 * swoon, 300 - 22 * swoon - 2 * pecks - 6 * gasp];
    const phone = thing(spot, 9 + 7 * swoon + buzz, 0.94, [2, 8]);
    return {
      dx: 3 * types - 7 * swoon + 3 * waltz,
      dy: 4 * types - 4 * gasp + 4 * love,
      lean: 5 * types - 2 * gasp - 13 * swoon + 3 * waltz,
      headX: 4 * types - 4 * gasp - 14 * swoon,
      headY: 8 * types - 4 * gasp + 8 * love,
      pitch: 24 * types + 16 * waits - 6 * gasp - 16 * love + 3 * waltz + 9 * shares,
      // The bill hits the lit side of the phone.
      bill: { to: onThing(phone, [-61 + 14 * pecks, -82 + 16 * pecks]), by: types },
      gazeX: 0.8,
      gazeY: 0.8 - 0.4 * gasp,
      heed: 0.12 + 0.88 * shares,
      jaw: 0.02 + 0.8 * gasp + 0.3 * love + 0.15 * shares,
      wide: gasp,
      lid: 0.3 * waits,
      brow: 0.4 * waits + 1.4 * gasp + 0.8 * love + 0.4 * shares,
      worry: 0.35 * love * (1 - shares),
      blink: Math.max(held(t, 0.53, 0.58, 0.69, 0.74), beat(t, 0.25, 0.31), beat(t, 0.88, 0.93)),
      joy: love,
      crest: 14 * gasp + 4 * love,
      toeX: 34 * swoon,
      toeY: 3 * pecks - 9 * taps - 22 * swoon,
      toeAngle: -14 * taps - 26 * swoon,
      prop: { phone, buzz, glow: 0.35 + 0.3 * pecks + 0.65 * pling + 0.25 * swoon },
      near(s) {
        const holds = s.near(onThing(phone, [-40, 14]), -8, { spread: 0.4, grip: 0.4 });
        return swung(holds, onHeart(s, 6 * waltz), held(t, 0.36, 0.5, 0.79, 0.93));
      },
      far: (s) => s.far(onThing(phone), phone.angle - 48, { spread: 0.2, grip: 0.7, front: 88 }),
    };
  },

  /** She wades along with the glass over the ground, and what does a stork find there? A frog. */
  search(t) {
    const close = held(t, 0.41, 0.64, 0.74, 0.97);
    const low = 1 - close;
    // Once over it, back, and then she cannot believe her eyes.
    const along = held(t, 0.01, 0.14, 0.16, 0.26) + held(t, 0.26, 0.35, 0.86, 1);
    const found = held(t, 0.32, 0.36, 0.44, 0.51);
    const stare = held(t, 0.57, 0.62, 0.74, 0.79);
    // Down there the handle continues her arm. At the eye it lies across her hand.
    const across = mix(75, 105, close);
    const frog = {
      hop: beat(t, 0.62, 0.7),
      blink: Math.max(beat(t, 0.39, 0.44), beat(t, 0.73, 0.77)),
      up: held(t, 0.44, 0.5, 0.84, 0.9),
    };
    return {
      dx: (-12 + 8 * along) * low - 2 * close,
      dy: 4 * low - 3 * found,
      lean: 30 * low - 5 * close - 4 * found,
      headX: (16 + 8 * along) * low,
      headY: 44 * low - 14 * found,
      pitch: (40 - 4 * along) * low - 6 * found + 5 * close + 3 * swing(t, 3) * stare,
      gazeX: 0.6 * low + 0.7 * swing((t - 0.56) / 0.2) * stare,
      gazeY: 0.9 * low + 0.35 * close,
      heed: 0.12 + 0.5 * stare,
      jaw: 0.02 + 0.5 * found + 0.35 * held(t, 0.6, 0.64, 0.7, 0.76),
      wide: Math.max(found, 0.6 * stare),
      brow: 1.3 * found + 0.9 * close,
      blink: Math.max(
        beat(t, 0.13, 0.19),
        beat(t, 0.49, 0.56),
        beat(t, 0.68, 0.73),
        beat(t, 0.86, 0.92)
      ),
      crest: 14 * found + 6 * stare,
      toeX: 14 * close - 86 * low,
      toeY: -10 * low - 8 * close,
      toeAngle: 36 * low,
      prop: { across, close, frog },
      near: (s) => s.near(s.place([48, 230]), 200, { side: -1, spread: 0.7 }),
      far(s) {
        const glass = (middle, angle) => {
          const hand = sub(middle, rotate([0, props.lens.y * glassSize], angle));
          return s.far(hand, angle - across, { spread: 0.2, grip: 0.9, front: 122 });
        };
        const over = [326 + 76 * along, 436 + 14 * along - 12 * Math.sin(Math.PI * along)];
        // When she takes the glass, it comes in a curve close to her and does not leave the picture.
        const taken = 4 * s.on * (1 - s.on);
        const down = glass(lerp(over, [340, 330], taken), mix(128, 66, taken));
        const up = swung(down, glass(s.head([181, 94]), -42), close);
        // The same holds for the way up to her eye.
        return swung(up, glass([356, 250], 62), 3.6 * close * low);
      },
    };
  },

  /** On one leg, with her bill in her scarf. She tips over, saves herself, and nobody saw it. */
  doze(t) {
    const breath = 0.5 - 0.5 * Math.cos(4 * Math.PI * t);
    const tilt = held(t, 0.06, 0.6, 0.61, 0.655);
    const start = held(t, 0.6, 0.675, 0.72, 0.9);
    const alert = held(t, 0.6, 0.63, 0.7, 0.76);
    const looks = held(t, 0.69, 0.72, 0.8, 0.84);
    const wobble = held(t, 0.62, 0.64, 0.66, 0.8) * swing((t - 0.62) / 0.075);
    const lean = 2 + 15 * tilt - 7 * start + 6 * wobble;
    // The bill goes into the scarf from above and comes out the same way, like a sword.
    const tucked = 1 - held(t, 0.605, 0.65, 0.8, 0.96);
    const way = (awake, via, asleep) => curve(awake, via, asleep, tucked);
    return {
      dx: 9 * tilt - 6 * start - 2 * wobble,
      dy: 12 - 5 * breath + 4 * tilt - 16 * start,
      lean,
      headX: way(-4, -60, -31) + 2 * tilt,
      headY: way(-14, -40, 55) - 3 * breath * tucked,
      pitch: way(-2, 90, 43) + lean + 3 * wobble,
      via: { headX: -60 * tucked, headY: -40 * tucked, pitch: 90 * tucked },
      gazeX: looks * mix(-1, 1, held(t, 0.745, 0.765, 0.9, 1)),
      gazeY: 0.2 * looks,
      jaw: 0.25 * alert,
      blink: 1 - held(t, 0.605, 0.625, 0.84, 0.89),
      lid: 0.8 * held(t, 0.72, 0.76, 0.9, 0.95),
      wide: alert,
      brow: 1.4 * alert + 0.5 * looks,
      joy: 0.4,
      crest: 20 * alert - 2 * breath - 8,
      silk: 20,
      toeX: 72 * start - 26,
      toeY: 24 * start - 44,
      toeAngle: 6 - 34 * start,
      prop: { asleep: 1 - held(t, 0.6, 0.63, 0.86, 0.98) },
      near: (s) =>
        swung(
          s.near(s.place([82, 344]), 126, { side: -1, spread: 0.1 }),
          s.near(s.place([28, 236 + 10 * wobble]), 188, { side: -1, spread: 1.1 }),
          start
        ),
      far: (s) =>
        swung(
          s.far(s.place([246, 346]), 58, { spread: 0.1 }),
          s.far(s.place([352, 226 - 10 * wobble]), -14, { spread: 1.1 }),
          start
        ),
    };
  },

  // The last two are moods. They follow the scenes "correct" and "try_again" and need no prop.

  /** Her last note is for the learner: a wing on her heart, and then a look, a nod and a wink. */
  glad(t) {
    const you = held(t, 0.5, 0.61, 0.8, 0.95);
    const sings = 1 - you;
    const breath = sings * swing(t, 2, -0.1);
    const vibrato = sings * swing(t, 17);
    const nod = beat(t, 0.6, 0.72);
    return {
      dx: 2 * swing(t) + 3 * you,
      dy: 2 * nod - 5 * sings - 2.5 * breath,
      lean: -7 * sings - 2 * breath - you,
      headX: 2 * you - 11 * sings,
      headY: 2 * nod - 6 * sings - breath,
      pitch: 8 * nod - 30 * sings - 8 * you - 3 * breath + 0.8 * vibrato,
      gazeY: -0.3 * sings,
      heed: 0.15 + 0.85 * you,
      jaw: 0.76 * sings + 0.5 * you + 0.13 * breath + 0.03 * vibrato,
      blink: 1 - held(t, 0.54, 0.59, 0.86, 0.92),
      wink: held(t, 0.71, 0.735, 0.775, 0.8),
      brow: 0.9 + 0.3 * nod,
      joy: 1,
      crisp: 1,
      crest: 6 * sings,
      silk: -56 * sings - 34 * you,
      toeX: 26 * sings + 12 * you,
      toeY: -16 * sings - 8 * you - 3 * breath,
      toeAngle: -20 * sings - 6 * you - 4 * breath,
      near: (s) =>
        s.near(s.place([222, 276 - 3 * breath - 5 * nod]), -44, { spread: 0.6, short: 0.1 }),
      far(s) {
        // Half an open wing, half an arm: up in triumph, and then towards the learner.
        const how = { spread: 1 + 0.15 * breath, fold: 0.5 };
        const high = s.far(s.place([356, 164 - 4 * breath]), -54 - 5 * breath, how);
        return swung(high, s.far(s.place([380, 212]), -24, how), you);
      },
    };
  },

  /** A tragedy in one pose. Then one eye opens, to see how the learner is taking it. */
  sorry(t) {
    // The app cuts to the first frame from the blink of "try_again". So her eyes are shut here, and
    // her foot and the wing that hangs are where that scene leaves them.
    const peeps = held(t, 0.16, 0.21, 0.9, 0.96);
    // She forgets her part and looks with both eyes, at the learner and at the answers.
    const cares = held(t, 0.46, 0.58, 0.82, 0.98);
    const sees = held(t, 0.49, 0.54, 0.88, 0.94);
    const there = held(t, 0.62, 0.69, 0.75, 0.83);
    const plays = 1 - cares;
    const sigh = swing(t, 1, 0.2);
    // In "try_again" her head is still up. So she throws it back once a round and lets it sink again.
    const up = 1 - held(t, 0.02, 0.15, 0.87, 0.985);
    const no = (1 - peeps) * swing(t, 5);
    return {
      dx: 2 * there - 2 * plays,
      dy: 16 * plays + 11 * cares - 3 * sigh - 4 * up,
      lean: 3 * there - 6 * plays - 2 * cares - 1.5 * sigh,
      headX: 5 * there + 6 * plays - 2 * cares + 3 * no,
      headY: 60 * plays + 57 * cares + 2 * there - 2 * sigh - 26 * up,
      pitch: 13 * plays + 9 * cares + 8 * there + 2 * no - 6 * up,
      turn: 0.95,
      gazeX: there,
      gazeY: 0.9 * there,
      heed: 1 - 0.95 * there,
      lid: 0.22 * held(t, 0.1, 0.17, 0.26, 0.36),
      blink: Math.max(1 - peeps, beat(t, 0.63, 0.69)),
      squint: peeps * (1 - sees),
      worry: 1,
      sad: 1,
      crisp: 1,
      frown: 1.2,
      crest: -10,
      silk: 50,
      toeX: 24,
      toeY: 8 - 2 * sigh,
      toeAngle: -4,
      near(s) {
        const how = { side: -1, spread: 0.3, fold: 0.25, front: fan.front };
        return s.near(s.place([100, 362 - 4 * sigh]), 114, how);
      },
      far(s) {
        const forehead = s.head([245 + 15 * cares, 37 + 7 * cares]);
        return s.far(forehead, 218 + 8 * cares, { way: -1, spread: 0.4, front: 50 });
      },
    };
  },
};

/** Everything that an act may leave out. */
const calm = Object.fromEntries(
  'dx dy lean headX headY pitch turn gazeX gazeY heed jaw blink wink squint lid wide brow joy worry sad crisp frown crest silk ripple sway toeX toeY toeAngle'
    .split(' ')
    .map((key) => [key, 0])
);

const rounds = { ...doings, ...moods };

/** What an act asks for. Her eyes and her head lead, the scarf and the crest follow later. */
function asked(event, t, gaze) {
  const after = (ms) => ({ ...calm, ...acts[event]((t + 1 + ms / rounds[event]) % 1) });
  const [{ heed, ...act }, soon, late] = [0, 70, -140].map(after);
  for (const key of ['pitch', 'gazeX', 'gazeY']) act[key] = soon[key];
  const [dx, dy, lean, pitch] = ['dx', 'dy', 'lean', 'pitch'].map((key) => act[key] - late[key]);
  act.silk += 0.8 * act.lean + 1.4 * lean - 1.2 * dy + 4 * swing(t, 2);
  act.ripple += 4 * swing(t, 2, -0.15) + dx;
  act.sway += lean + 1.2 * dx - 0.65 * act.lean + 1.5 * swing(t, 2, -0.1);
  act.crest -= 0.5 * pitch;
  // When her head is turned to the learner, her eyes have to come round as well.
  act.gazeX = mix(act.gazeX, 0.9 * gaze.x - 0.5 * act.turn, heed);
  act.gazeY = mix(act.gazeY, 0.9 * gaze.y, heed);
  act.headX += 7 * heed * gaze.x;
  act.pitch += 9 * heed * gaze.y;
  act.turn = Math.min(1.15, act.turn + 0.6 * heed * Math.max(0, -gaze.x));
  return act;
}

const hip = [176, 318];
/** Her body leans over the hip, and her feet stay where they are. */
const bird = (m, art) => group([m.dx, m.dy], 0, turn(hip, m.lean, art));

/** What a mood changes first: the smile is gone before her wing gets to her forehead. */
const features = new Set(
  'turn gazeX gazeY jaw blink wink squint lid wide brow joy worry sad crisp frown'.split(' ')
);

/** Her pose in an act: the resting pose, taken towards what the act asks for. */
function perform(event, t, gaze = { x: 0, y: 0 }, on) {
  const m = performance('rest', t, gaze);
  const { near, far, prop, bill, via = {}, ...act } = asked(event, t, gaze);
  for (const [key, goal] of Object.entries(act)) {
    const by = isMood(event) && features.has(key) ? ramp(on, 0, 0.4) : on;
    m[key] = key in via ? curve(m[key], via[key], goal, by) : mix(m[key], goal, by);
  }
  m.pitch -= m.lean;
  m.flex = on;
  // From the drawing of the bird to the floor, and back.
  const place = (p) => add([m.dx, m.dy], pivot(p, hip, m.lean));
  const inside = (p) => pivot(sub(p, [m.dx, m.dy]), hip, -m.lean);
  const { upperTip } = billPoints(m);
  if (bill) {
    const way = sub(inside(bill.to), pivot(upperTip, headPivot, m.pitch));
    [m.headX, m.headY] = lerp([m.headX, m.headY], way, bill.by * on);
  }
  const frame = headFrame(m);
  const head = (p) => place(frame.map(p));
  const wing = (root, middle, front) => (hand, angle, how) =>
    reach(root, middle, inside(hand), angle - m.lean, { front, ...how });
  const s = { m, on, frame, prop, place, head, tip: head(upperTip) };
  // The near wing is nearer to us than her head. The far one lies behind what it does not hold.
  s.near = wing(shoulderLeft, 110, 60);
  s.far = wing(shoulderRight, -20, fan.front);
  // A wing comes from the open fan. She holds a thing with it, so what counts is where her hand
  // is and where it points. Nothing ever covers the end of the far wing, so its fingers can lie on
  // a thing from the start.
  const hand = (root, angle, side, goal) => {
    const front = side > 0 ? goal.front : fan.front;
    const arm = swung({ ...fan, root, rest: angle, angle, side, front }, goal, on);
    const at = place(onArm(arm, [palm, 0]));
    return { arm, at, angle: arm.angle + arm.elbow + arm.wrist + m.lean };
  };
  // In a mood her head goes far, and halfway it can be out of reach. So her wings set out at once for
  // the place where it will be in the end.
  const end = isMood(event) && on < 1 ? perform(event, t, gaze, 1) : s;
  s.nearHand = hand(shoulderLeft, 143 + m.left, -1, near(end));
  s.farHand = hand(shoulderRight, m.right - 27, 1, far(end));
  m.near = s.nearHand.arm;
  m.far = s.farHand.arm;
  return s;
}

/** A thing comes into view at once, and grows a little until she has it where she wants it. */
function appearing(on, from, to, art) {
  const seen = ramp(on, from, from + 0.12);
  return seen ? fade(seen, scaled(mix(0.45, 1, ramp(on, from, to)), art)) : '';
}
/** A thing in her hand goes wherever the hand goes. */
const carried = ({ at }, on, { angle, size, grip: [x, y] }, art) =>
  group(at, angle, appearing(on, 0.05, 0.75, scaled(size, group([-x, -y], 0, art))));

/** Fingertips that come from behind over the edge of a thing at x y. */
const tips = (x, y, angle) => {
  const finger = (across, long) =>
    path(
      `M-11 ${across} C-11 ${across - 9} 12 ${across - 9} ${long} ${across - 1} C${long + 2} ${across + 7} -11 ${across + 9} -11 ${across}Z`,
      paint('ebony')
    );
  return group([x, y], angle, finger(-21, 14) + finger(-7, 19) + finger(7, 18) + finger(20, 12));
};

const heart = path(
  'M0 16C-26 -3 -16 -20 -7 -18Q-2 -17 0 -11Q2 -17 7 -18C16 -20 26 -3 0 16Z',
  '#e7553e'
);
const dots = [-18, 0, 18].map((x) => oval(x, -2, 6.5, 6.5, '#fff1d2')).join('');
/** From an admirer. */
const rose =
  stroke('M-1 -2C3 8 -3 14 1 25', '#2f5a46', 5) +
  path('M1 18C9 6 20 10 24 5C23 20 12 24 1 20Z', '#3f8a5f') +
  path(
    'M-17 -13C-20 -30 -7 -29 0 -25C7 -29 20 -30 17 -13C16 3 7 7 0 7C-7 7 -16 3 -17 -13Z',
    '#e7553e'
  ) +
  stroke('M-9 -15Q0 -23 8 -15Q9 -5 0 -5Q-6 -6 -4 -11', '#9c241c', 3.6);
/** A message on its way. */
function bubble(at, size, fill, art) {
  const shape =
    'M-24 -34H24A17 17 0 0 1 41 -17V14A17 17 0 0 1 24 31H-10L-36 47L-28 30A17 17 0 0 1 -41 14V-17A17 17 0 0 1 -24 -34Z';
  return size ? group(at, 0, scaled(size, path(shape, fill) + art)) : '';
}

/** The colour of the shadow that index.mjs draws under her. */
const shade = '#1f130a33';
/** Two shadows do not add up, so the one of a thing leaves out the place where hers already is. */
const beside = (art) =>
  '<clipPath id="bo-beside"><path clip-rule="evenodd" d="M0 430H520V520H0ZM68 472A110 17 0 0 0 288 472A110 17 0 0 0 68 472Z"/></clipPath>' +
  `<g clip-path="url(#bo-beside)">${art}</g>`;

/** What a stork looks for. It comes in two hops, and looks up at her when she does not see it. */
function frog({ hop, blink, up }, come) {
  if (!come) return '';
  const [skin, dark] = ['#62b05a', '#3f8a4f'];
  const high = Math.max(hop, 1.5 * Math.abs(Math.sin(2 * Math.PI * come)));
  const long = 13 * Math.min(1, high);
  const eye = (x) =>
    oval(x, -33, 11, 11, skin) +
    oval(x, -33, 8.5, 9 * (1 - blink) + 0.6, '#fffaee') +
    oval(x - 1 - 2 * up, -32.5 - 3 * up, 4.6, 5.4 * (1 - blink) + 0.4, '#262a22');
  const art =
    stroke(`M-20 -8V${num(long - 3)}M20 -8V${num(long - 3)}`, dark, 8) +
    path('M-26 0C-34 -14 -22 -22 -14 -18H14C22 -22 34 -14 26 0Z', dark) +
    path('M-20 -30C-27 -20 -21 -4 0 -4C21 -4 27 -20 20 -30Q0 -40 -20 -30Z', skin) +
    eye(-10) +
    eye(10) +
    stroke('M-11 -17Q0 -9 11 -17', '#2f5a46', 3) +
    group([0, long], 0, path('M-26 1Q-20 -7 -10 1ZM10 1Q20 -7 26 1Z', skin));
  const shadow = oval(0, 1, 34 - 8 * high, 6, shade);
  return group([532 - 130 * come, 473], 0, shadow + group([0, -26 * high], 0, art));
}

// The light comes out of the dark, so the upper edge of the picture does not cut it off.
const beamPaint =
  '<defs><linearGradient id="bo-beam" x2="0" y2="1"><stop stop-color="#ffdc7a00"/><stop offset=".08" stop-color="#ffdc7a00"/><stop offset=".34" stop-color="#ffdc7a90"/><stop offset="1" stop-color="#ffe59a38"/></linearGradient></defs>';
/** The spotlight: 0 falls on her, 1 on the place where the learner is. */
function spotlight(goes) {
  const [x, wide, from, lamp] = [
    [196, 128, 212, 40],
    [396, 62, 338, 17],
  ].reduce((hers, yours) => hers.map((v, i) => mix(v, yours[i], goes)));
  const beam = `M${num(from - lamp)} -40H${num(from + lamp)}L${num(x + wide)} 474H${num(x - wide)}Z`;
  return beamPaint + path(beam, paint('beam')) + oval(x, 474, wide, 0.15 * wide, '#ffdc7a80');
}

// What an act shows besides her, by depth: `back` behind her, `mid` before her body, `tool` before
// that and behind her hands, and `top` before everything. `worn` goes around her head, and
// `shadow` lies on it.
const holds = {
  read: ({ prop: { book, page }, farHand }, on) => ({
    mid: carried(farHand, on, book, props.book(page) + tips(52, -2, -78)),
  }),
  listen({ m, head }, on, t) {
    const { behind, over } = props.headphones([139, 104], [251 + 4 * m.turn, 62], [190, 24], 28);
    // They come down on her from above.
    const size = ramp(on, 0.1, 0.8);
    const wear = (art) => {
      const small = scaled(mix(0.4, 1, size), group([-184, -60], 0, art));
      return size ? fade(4 * size, group([184, 60 - 70 * (1 - size)], 0, small)) : '';
    };
    return {
      worn: (face) => wear(behind) + face + wear(over),
      top: fade(ramp(on, 0.6, 1), group(head([96, 88]), 0, scaled(0.62, props.sound(t, -1)))),
    };
  },
  build({ prop: { last, hits, hangs }, tip }, on) {
    const put = (letter, i, block, art = '') => {
      const late = 0.12 * i;
      const size = last.size * mix(0.45, 1, ramp(on, late, 0.7 + late));
      // The ribbon is in her bill, however small the block still is.
      const drop = hangs && block === last ? sub(tip, onThing({ ...last, size })) : [0, 0];
      const at = add(add(block.at, drop), [0, -15 * hits[i]]);
      const drawn = group(at, block.angle, scaled(size, art + props.block(letter, i)));
      return fade(ramp(on, late, late + 0.12), drawn);
    };
    const silk = stroke('M-5 -98 C-6 -112 -2 -128 7 -132 C16 -128 20 -112 19 -98', '#efb33d', 6);
    const [first, second] = [thing([240, 474], 0), thing([322, 474], 0)];
    // One shadow under the row, and the last block makes it longer when it comes down.
    const end = mix(374, 458, ramp(last.at[1], 330, 474));
    const shadow = beside(oval((200 + end) / 2, 477, (end - 200) / 2, 9, shade));
    return {
      back: fade(ramp(on, 0.2, 0.8), shadow),
      mid: put('B', 0, first) + put('I', 1, second) + put('S', 2, last, silk),
    };
  },
  match({ prop: { left, right, pair, spark, come }, nearHand, farHand }, on, t) {
    // Nothing is left of an invisible thing, so it can come back somewhere else.
    const seen = (a, art) => (a < 0.01 ? '' : fade(ramp(on, 0.7, 1) * a, art));
    const rays = 'M46 -128V-150M12 -116L0 -132M80 -116L92 -132M46 20V38M14 14L4 28M78 14L88 28';
    const love = [0, 1].map((i) => {
      const up = clamp((t - 0.42 - 0.08 * i) / 0.3);
      const at = [376 + 34 * i + 8 * Math.sin(8 * up), 268 - 30 * i - 116 * up];
      const art = group(at, 16 * Math.cos(8 * up), scaled(1.35 - 0.35 * i, heart));
      return seen(step(up / 0.2) * step((1 - up) / 0.4), art);
    });
    const shine = group(pair.at, pair.angle, scaled(pair.size, stroke(rays, '#efb33d', 9)));
    // At the ends of her open wings the lovers stretch out for each other.
    const one = {
      ...left,
      angle: mix(-14, left.angle, come),
      grip: lerp([10, -20], left.grip, come),
    };
    const other = { ...right, angle: mix(14, right.angle, come) };
    const fingers = come < 0.5 ? tips(46, -40, 180) : '';
    return {
      mid:
        carried(nearHand, on, one, props.puzzle('left', 1) + fingers) +
        carried(farHand, on, other, props.puzzle('right') + tips(20, 0, -88)),
      top: seen(spark, shine) + love.join(''),
    };
  },
  write({ prop: { pad, written, flip }, nearHand: { at, angle }, farHand }, on) {
    const pencil = scaled(penSize, group([0, 62], 0, props.pencil()));
    return {
      mid: carried(farHand, on, pad, props.notebook(written, flip) + tips(60, -50, 184)),
      tool: group(at, angle - 15, appearing(on, 0.05, 0.75, pencil)),
    };
  },
  mic: ({ prop: { mic, out }, farHand }, on) => ({
    back: fade(on, spotlight(out)),
    mid: carried(farHand, on, mic, props.microphone()),
  }),
  hear: ({ prop: { mic }, farHand }, on, t) => ({
    back: fade(0.75 * on, spotlight(1)),
    mid: carried(farHand, on, mic, props.microphone()),
    // The learner's voice.
    top: fade(
      ramp(on, 0.8, 1),
      group(onThing(mic, [16, -92]), 14, scaled(0.62, props.waves(1 - t)))
    ),
  }),
  think({ prop: { hamlet } }, on, t) {
    const at = [350 + 6 * hamlet, 102 + 3 * swing(t) + 14 * hamlet];
    return { top: group(at, 0, appearing(on, 0.3, 0.95, scaled(0.95, props.thought(t)))) };
  },
  card({ prop: { card, turned }, farHand }, on) {
    // She turns it between her fingertips, not around its middle.
    const aside = 1 - Math.abs(Math.cos(Math.PI * turned));
    const face = group([-24 * aside, 0], 0, props.card(turned));
    return { mid: carried(farHand, on, card, face + tips(-24, 8, -88)) };
  },
  chat({ prop: { phone, glow, buzz }, farHand }, on, t) {
    const sent = clamp((t - 0.18) / 0.18);
    const mine = 0.62 * step(sent / 0.25) * step((1 - sent) / 0.3);
    const answer = held(t, 0.32, 0.37, 0.77, 0.86);
    return {
      mid: carried(farHand, on, phone, props.phone(glow)),
      top: fade(
        on,
        bubble([404 + 42 * step(sent), 196 - 150 * sent ** 1.5], mine, '#3b86c8', dots) +
          bubble([414, 118 - 5 * answer + buzz], answer, '#cfe6f7', rose)
      ),
    };
  },
  search({ m, prop, farHand }, on) {
    const size = glassSize * mix(0.45, 1, ramp(on, 0.05, 0.75));
    // She brings it upright, and only then turns it to the ground.
    const angle = farHand.angle + mix(-30, prop.across, on);
    // The glass shows what is behind it, larger and upright: the frog down there, her eye up here.
    const [x, y] = add(farHand.at, rotate([0, props.lens.y * size], angle));
    const behind = prop.close < 0.5 ? '<use href="#bo-frog"/>' : bird(m, '<use href="#bo-head"/>');
    const larger = scaled(1.75 / size, group([-x, -y], 0, behind));
    const view = oval(0, 0, 46, 46, '#e9f5fb') + group([0, 0], -angle, larger);
    const glass = group(farHand.at, angle, scaled(size, props.magnifier(view)));
    return {
      mid: `<g id="bo-frog">${frog(prop.frog, ramp(on, 0.3, 0.95))}</g>`,
      tool: fade(ramp(on, 0.05, 0.17), glass),
    };
  },
  doze: ({ prop: { asleep } }, on, t) => ({
    top: fade(ramp(on, 0.7, 1) * asleep, group([264, 112], 0, scaled(0.85, props.sleep(t)))),
  }),
  glad: () => ({}),
  // Her far wing lies on her forehead, but the bill comes before it. Both the wing and the head are
  // white, so there has to be a shadow between them.
  sorry({ m, frame }, on) {
    const inHead = (x, y) =>
      xy(pivot(sub(wingPoint(m, false, x, y), frame.displacement), headPivot, -m.pitch));
    const edge = stroke(traced(farSleeve + farFeathers, inHead), '#dba981', 14);
    return {
      shadow:
        `<clipPath id="bo-skull">${path(skull(m), '#fff')}</clipPath>` +
        `<g clip-path="url(#bo-skull)">${fade(0.5 * on, edge)}</g>`,
      top: bird(m, group(frame.displacement, 0, turn(headPivot, m.pitch, beak(m)))),
    };
  },
};

// How far her feathers get to both sides of the bones, on the way to the fingertips.
const fringe = [
  [32, 32, 34, 42, 54, 36],
  [62, 62, 66, 74, 74, 44],
];
/** The part of a wing that comes before the props, from a place on the arm to the fingertips. */
function before(arm, id) {
  const { front, side, grip } = arm;
  if (front > 205) return '';
  const thick = 18 * Math.sqrt(1 - side * side);
  const edge = (way) =>
    fringe[side * way < 0 ? 0 : 1].map((y, i) =>
      onArm(arm, [mix(front, 212 - 26 * grip, i / 5), way * (y * Math.abs(side) + thick)])
    );
  const outline = [...edge(-1), ...edge(1).reverse()].map(xy).join('L');
  return (
    `<clipPath id="bo-${id}-hand"><path d="M${outline}Z"/></clipPath>` +
    `<g clip-path="url(#bo-${id}-hand)"><use href="#bo-${id}-wing"/></g>`
  );
}

/** The drawing during an act. */
function busy(event, t, gaze, on) {
  const s = perform(event, t, gaze, on);
  const { m, frame } = s;
  const extra = holds[event](s, on, t);
  const { back = '', mid = '', tool = '', top = '', shadow: cast, worn = (art) => art } = extra;
  const along = (d) => traced(d, (x, y) => xy(wingPoint(m, true, x, y)));
  // Her wing is as white as her body, so it needs a shadow there.
  const shadow =
    `<clipPath id="bo-belly">${path(belly, '#fff')}</clipPath><g clip-path="url(#bo-belly)">` +
    fade(0.5 * on, stroke(along(sleeve + armEdge), '#dba981', 14)) +
    '</g>';
  const wing =
    path(along(handEdge + loose), paint('ebony')) +
    feathers(m, true) +
    path(along(elbowFeathers), paint('porcelain'));
  const tilted = turn(headPivot, m.pitch, worn(face(m, cast)));
  const head = `<g id="bo-head">${group(frame.displacement, 0, tilted)}</g>`;
  const art =
    `<g id="bo-far-wing">${feathers(m, false)}</g>` +
    body(m) +
    shadow +
    scarfTrail(m) +
    `<g id="bo-near-wing">${wing}</g>` +
    scarfBack +
    neck(frame) +
    // Asleep she has her bill in the scarf.
    (event === 'doze' ? head + scarf(m) : scarf(m) + head);
  const hands = before(m.far, 'far') + before(m.near, 'near');
  const scene = back + legs(m) + bird(m, art) + mid + tool + bird(m, hands) + top;
  return `<defs>${colors}</defs>` + props.defs + group(stage, 0, scene);
}

/** Contents of the shared 500 × 540 stage, with no background or cast shadow.
 * @param {string} event @param {number} t
 */
export function bociana(event, t, take, gaze, on = 1) {
  const acting = isDoing(event) || isMood(event);
  // The end of a round is its beginning again, to the last digit.
  if (acting && on > 0) return busy(event, t % 1, gaze, on);
  const m = performance(acting ? 'rest' : event, t, gaze);
  const frame = headFrame(m);
  const art =
    feathers(m, false) +
    body(m) +
    scarfTrail(m) +
    feathers(m, true) +
    scarfBack +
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
