// Pan Rudek. All moving objects and limbs share the character's local space.
// Positive y points down. Positive rotation is clockwise, in degrees.
import { beat, held, isDoing, isMood, presence, swing } from './presence.mjs';
import { kit } from './props.mjs';

const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const root = { x: 85, y: 93.7, scale: 0.95 };
const props = kit('ru-', '#246e51');
// A green phone would be lost on the burgundy cardigan.
const blue = kit('ru-blue-', '#3b86c8');
const clamp = (x) => Math.min(1, Math.max(0, x));
const mix = (a, b, t) => a + (b - a) * t;
const sum = ([x, y], [u, v]) => [x + u, y + v];
const move = ([x, y], [u, v], t) => [mix(x, u, t), mix(y, v, t)];
const around = ([x, y], angle) => {
  const c = Math.cos(angle * rad),
    s = Math.sin(angle * rad);
  return [x * c - y * s, x * s + y * c];
};
const point = (frame, p) => sum(frame.origin, around(p, frame.angle));
const pivot = (at, anchor, angle) => ({
  origin: sum(at, around([-anchor[0], -anchor[1]], angle)),
  angle,
});
const world = ([x, y]) => [root.x + root.scale * x, root.y + root.scale * y];
const num = (x) => Math.round(x * 100) / 100;
const xy = (p) => p.map(num).join(' ');
const place = (frame, art) =>
  `<g transform="translate(${xy(frame.origin)}) rotate(${num(frame.angle)})">${art}</g>`;
const turn = (p, angle, art) => `<g transform="rotate(${num(angle)} ${xy(p)})">${art}</g>`;
const local = (p, angle, art) => place({ origin: p, angle }, art);
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const ink = (d, color, width, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${num(opacity)}"/>`;
const oval = (x, y, rx, ry, fill) =>
  `<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${fill}"/>`;
const paint = (id) => 'url(#ru-' + id + ')';
function dye(id, colors, direction = 'x1="0" y1="0" x2="0.2" y2="1"') {
  return `<linearGradient id="ru-${id}" ${direction}>${colors
    .map((c, i) => `<stop offset="${num(i / (colors.length - 1))}" stop-color="${c}"/>`)
    .join('')}</linearGradient>`;
}
const defs = [
  dye('coat', ['#cb5d16', '#e87e2b', '#df7020', '#da6f22']),
  dye('ruff', ['#fff0d1', '#ffe0b4', '#ffd7a0']),
  dye('fur', ['#b84c12', '#de7021', '#fa9b40']),
  dye('toes', ['#ffda9d', '#ffb467']),
  dye('ear', ['#f68c5e', '#ffad7d']),
  dye('sleeve', ['#943327', '#7e241b', '#6d2017']),
  dye('knit', ['#6c2019', '#912f23', '#80261c', '#80281e']),
  dye('hem', ['#591c16', '#78251d']),
  dye('paw', ['#ffbc69', '#f6933d', '#d86c24']),
  dye('iris', ['#37301a', '#566435', '#7c8e42']),
  dye('tail', ['#ffda9e', '#f09440', '#de6f1c']),
  dye(
    'china',
    ['#e4cba3', '#fff7d9', '#ffefd2', '#f4e4be', '#d5b994'],
    'x1="0" y1="0" x2="1" y2="0"'
  ),
  dye(
    'green',
    ['#224736', '#46745a', '#366347', '#27503d', '#214432'],
    'x1="0" y1="0" x2="1" y2="0"'
  ),
  dye('coffee', ['#361909', '#62351a', '#884e25']),
].join('');

/** Goes round for as long as it is needed: an act beside an exercise, or a mood after an answer. */
const lasts = (event) => isDoing(event) || isMood(event);

function acting(event, t, gaze) {
  t = clamp(t);
  const ramp = (a, b) => {
    const x = clamp((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const hold = (a, b, c, d) => ramp(a, b) * (1 - ramp(c, d));
  const beat = (a, b, c) => hold(a, b, b, c);
  const wave = (count, phase = 0) => Math.sin(tau * (count * t + phase));
  const breath = hold(0, 0.15, 0.82, 1);
  const blink = (start, span = 0.075) =>
    hold(start, start + 0.35 * span, start + 0.53 * span, start + span);
  const m = {
    event,
    t,
    dx: 0,
    dy: -1.6 * breath * wave(1.7, -0.2),
    lean: 0,
    turn: 0,
    nod: 0,
    lookX: 0,
    lookY: 0,
    blink: 0,
    wink: 0,
    brow: 0,
    smile: 0,
    jaw: 0,
    pucker: 0,
    raise: 0,
    left: 0,
    right: 0,
    sweep: 0,
    clap: 0,
    cup: 0,
    sip: 0,
    steam: 0,
    flick: 0,
    twitch: 0,
    bow: 0,
    flourish: 0,
    worry: 0,
    earDrop: 0,
    slump: 0,
    shake: 0,
    frown: 0,
    yawn: 0,
    blow: 0,
    asleep: 0,
    bliss: 0,
    beam: 0,
    quirk: 0,
    tail: 7 * breath * wave(1.07, -0.2),
    tip: 6 * breath * wave(1.07, -0.29),
  };
  switch (event) {
    case 'signature': {
      // Look at the cup before moving it. Arrive, tilt against the muzzle,
      // swallow and breathe out before setting both paws back down.
      const inspect = hold(0.018, 0.138, 0.236, 0.375);
      const sip = hold(0.388, 0.472, 0.515, 0.583);
      const swallow = beat(0.507, 0.556, 0.614);
      const settle = beat(0.775, 0.858, 0.965);
      const enjoy = beat(0.593, 0.699, 0.879);
      m.cup = hold(0.142, 0.38, 0.58, 0.84);
      m.sip = sip;
      m.steam = 1 - hold(0.205, 0.36, 0.606, 0.77);
      m.turn = 9 * inspect + 5 * m.cup - 8.5 * sip - 7 * enjoy + 3 * settle;
      m.nod = 4 * inspect + 2 * swallow - 3 * enjoy;
      m.lean = 2.2 * inspect - 1.6 * sip - 1.5 * enjoy;
      m.dx = 2 * inspect - 3 * sip;
      m.dy += 3 * inspect - 3 * m.cup + 3 * swallow + 3 * settle;
      m.lookY = 6 * hold(0.02, 0.091, 0.336, 0.405) + 2 * settle;
      m.lookX = 5 * hold(0.015, 0.095, 0.34, 0.43) - 2 * settle;
      m.blink = hold(0.298, 0.373, 0.63, 0.739) + blink(0.898, 0.055);
      m.brow = 2 * inspect - 1.7 * enjoy;
      m.smile = hold(0.603, 0.679, 0.8, 0.951);
      m.pucker = hold(0.263, 0.37, 0.584, 0.656);
      m.jaw = 0.11 * enjoy;
      m.tail += 11 * beat(0.1, 0.39, 0.66) - 13 * beat(0.48, 0.667, 0.899);
      m.tip += 9 * beat(0.3, 0.54, 0.75);
      m.flick = beat(0.558, 0.628, 0.746) - 0.35 * beat(0.66, 0.728, 0.81);
      m.twitch = beat(0.067, 0.1, 0.159);
      break;
    }
    case 'welcome': {
      // Tail first, then a late, economical wave.
      const shrug = beat(0.05, 0.2, 0.4);
      const hello = hold(0.17, 0.395, 0.67, 0.91);
      const wag = wave(3.55, -0.24) * hold(0.333, 0.442, 0.645, 0.775);
      m.left = hello;
      m.sweep = wag;
      m.turn = 3 * shrug - 8 * hello + 2 * beat(0.765, 0.856, 0.97);
      m.lean = 3.1 * hello;
      m.dx = 3 * hello;
      m.dy += 4 * shrug - 3 * hello + 2 * beat(0.752, 0.85, 0.98);
      m.lookX = 6 * beat(0.01, 0.131, 0.279);
      m.lookY = 2 * shrug;
      m.blink = blink(0.13, 0.091);
      m.wink = hold(0.442, 0.51, 0.59, 0.664);
      m.brow = 5 * hello;
      m.smile = 0.72 * hello;
      m.tail += -19 * beat(0, 0.169, 0.478) + 11 * beat(0.307, 0.51, 0.746);
      m.tip += -15 * beat(0.068, 0.232, 0.405) + 9 * beat(0.33, 0.56, 0.79);
      m.flick = beat(0.091, 0.147, 0.255);
      break;
    }
    case 'correct': {
      // The second clap opens straight into a hand-over-heart bow.
      const approval = beat(0.153, 0.244, 0.33) + 0.8 * beat(0.345, 0.463, 0.54);
      const bend = hold(0.525, 0.708, 0.751, 0.938);
      m.raise = hold(0.025, 0.143, 0.56, 0.72);
      m.clap = hold(0.15, 0.213, 0.246, 0.333) + hold(0.341, 0.424, 0.455, 0.555);
      m.bow = hold(0.467, 0.662, 0.79, 0.98);
      m.turn = 5 * approval - 4 * m.raise + 15 * bend - 3 * beat(0.83, 0.931, 1);
      m.lean = 0.6 * approval + 7 * bend;
      m.dx = 4 * bend;
      m.dy += 3.1 * approval - 2.7 * m.raise + 11 * bend;
      m.nod = 2 * approval + 10 * bend;
      m.blink = blink(0.173, 0.094) + hold(0.563, 0.653, 0.792, 0.869);
      m.brow = 5 * beat(0.305, 0.435, 0.558);
      m.lookY = 1.6 * beat(0.16, 0.27, 0.38);
      m.smile = 0.79 * hold(0.409, 0.536, 0.835, 0.982);
      m.flick = beat(0.211, 0.267, 0.322) + beat(0.423, 0.494, 0.601) - 1.15 * bend;
      m.tail += 10 * beat(0.18, 0.316, 0.469) - 21 * bend;
      m.tip += 11 * beat(0.254, 0.386, 0.518) - 14 * beat(0.55, 0.768, 0.922);
      break;
    }
    case 'try_again': {
      // The face registers first. Let the body settle a beat later and
      // keep the eyes open through the soft side-to-side "not quite".
      const worry = hold(0.008, 0.146, 0.548, 0.724);
      const slump = hold(0.055, 0.213, 0.531, 0.725);
      const shake = hold(0.17, 0.244, 0.466, 0.562) * wave(3.9, 0.21);
      const nod = beat(0.691, 0.772, 0.859);
      const offer = hold(0.586, 0.76, 0.863, 1);
      m.worry = worry;
      m.earDrop = hold(0.04, 0.196, 0.548, 0.747);
      m.slump = slump;
      m.shake = shake;
      m.frown = hold(0.012, 0.137, 0.567, 0.707);
      m.left = hold(0.588, 0.741, 0.817, 0.983);
      m.right = offer;
      m.turn = 13.2 * slump + 4.5 * shake + 5.3 * nod - 3.5 * offer;
      m.nod = 14 * slump + 3 * nod;
      m.lean = 3.1 * slump - 2.6 * offer;
      m.dx = 1.8 * slump + 1.6 * shake;
      m.dy += 14 * slump + 4 * beat(0.081, 0.22, 0.351) - 3.5 * offer + 3 * nod;
      m.lookY = 9.5 * hold(0.043, 0.155, 0.527, 0.657) - 1.9 * offer;
      m.lookX = 5 * worry - 2.3 * shake + 1.7 * offer;
      m.blink = blink(0.551, 0.112);
      m.brow = 2.8 * beat(0.008, 0.093, 0.179) + 3.6 * offer;
      m.smile = hold(0.642, 0.769, 0.867, 0.985);
      m.jaw = 0.21 * hold(0.697, 0.765, 0.834, 0.941);
      m.flick = 0.76 * beat(0.642, 0.736, 0.844);
      m.tail += 41 * hold(0.066, 0.289, 0.54, 0.876) + 24 * beat(0.647, 0.834, 0.987);
      m.tip += 36 * hold(0.145, 0.343, 0.565, 0.898) + 13 * beat(0.711, 0.858, 1);
      break;
    }
    case 'lesson_complete': {
      const wind = beat(0.015, 0.14, 0.278);
      const stretch = hold(0.126, 0.377, 0.481, 0.692);
      const arch = hold(0.212, 0.41, 0.464, 0.621);
      const settle = beat(0.523, 0.657, 0.79);
      // Let the stretch collapse into a theatrical one-paw presentation.
      const flourish = hold(0.468, 0.686, 0.771, 0.967);
      m.flourish = flourish;
      m.left = stretch;
      m.right = hold(0.143, 0.396, 0.512, 0.834);
      m.raise = arch;
      m.turn = 7 * wind - 9 * stretch + 10 * settle - 8 * beat(0.637, 0.81, 0.949);
      m.nod = 4 * wind - 4.3 * arch;
      m.lean = -2 * stretch + 2.2 * arch - 4.5 * flourish;
      m.dx = -3 * stretch + 6 * arch;
      m.dy += 9 * wind - 12 * stretch - 4 * arch + 6 * settle;
      m.blink = hold(0.11, 0.225, 0.485, 0.598);
      m.wink = hold(0.714, 0.769, 0.805, 0.864);
      m.smile = hold(0.142, 0.362, 0.825, 0.97);
      m.jaw = 0.63 * hold(0.21, 0.41, 0.472, 0.603);
      m.brow = 3 * arch + 5 * flourish;
      m.lookX = 8 * beat(0.513, 0.654, 0.783);
      m.lookY = -4 * stretch;
      m.flick = beat(0.71, 0.801, 0.915);
      m.tail += -17 * stretch + 19 * settle - 16 * beat(0.659, 0.777, 0.927);
      m.tip += 12 * beat(0.293, 0.51, 0.689) - 14 * beat(0.685, 0.813, 0.963);
      break;
    }
    case 'rest':
    case 'talk': {
      const { mouth, stress, sway, blink, glance, rise } = presence(event, t, gaze);
      m.jaw = mouth(0, 0, 0.62);
      m.nod = 3.5 * stress - 4 * rise;
      m.turn = 3 * sway + 4 * glance;
      m.dx = 2 * sway;
      m.dy += 1.5 * stress;
      m.blink = blink;
      m.brow = 2.4 * stress;
      m.lookX = 7 * glance;
      m.lookY = -6 * rise;
      m.flick = 0.4 * stress;
      m.tail += 6 * sway;
      m.tip += 8 * sway;
      break;
    }
    case 'idle': {
      const yawn = hold(0.24, 0.441, 0.535, 0.709),
        sigh = beat(0.58, 0.735, 0.901);
      m.left = hold(0.182, 0.373, 0.585, 0.802);
      m.turn = 5 * beat(0.04, 0.185, 0.347) - 8.4 * yawn + 8 * sigh;
      m.nod = 2.5 * sigh - 2.1 * yawn;
      m.dy += 2 * beat(0.03, 0.14, 0.288) - 5 * yawn + 5 * sigh;
      m.lean = -2 * yawn + 2 * sigh;
      m.jaw = yawn;
      m.blink = hold(0.144, 0.29, 0.715, 0.866);
      m.smile = 0.42 * sigh;
      m.brow = 1.6 * yawn;
      m.lookX = 4.8 * beat(0.01, 0.095, 0.291);
      m.flick = beat(0.738, 0.8, 0.863) - 0.33 * beat(0.798, 0.87, 0.949);
      m.tail += 7 * beat(0.22, 0.526, 0.739);
      m.tip -= 12 * sigh;
      break;
    }
  }
  return m;
}

// The head pivots at the neck. Every location used for a physical contact
// is computed in the same frame that draws the feature.
function pose(event, t, gaze, on) {
  const m = lasts(event) ? doing(event, t, gaze, on) : acting(event, t, gaze);
  const chest = pivot([149 + m.dx, 350 + m.dy], [149, 350], m.lean);
  const head = pivot(point(chest, [157 + 7 * m.shake, 219 + m.nod]), [157, 219], m.turn + m.lean);
  return { m, chest, head };
}

/** Normalized expression and posture channels from the live retry rig. */
export function rudekRetry(t) {
  const { m, head } = pose('try_again', t);
  return {
    worry: m.worry,
    earDrop: m.earDrop,
    slump: m.slump,
    shake: m.shake,
    frown: m.frown,
    blink: m.blink,
    gazeY: m.lookY,
    offer: m.right,
    smile: m.smile,
    turn: head.angle,
    head: world(point(head, [145, 125])),
  };
}

const mouthPoint = [192, 156];
const handleGrip = [-72, 34],
  bowlGrip = [46, 53];
const handOffset = [-3, 3],
  oppositeOffset = [-2, -3];
function mugPose({ m, head, chest }) {
  const mouth = point(head, mouthPoint);
  const down = point(chest, [175, 272 + 2 * Math.sin(m.t * 2 * tau)]);
  const rim = move(down, mouth, m.cup);
  const ry = 11 - 6.4 * m.sip;
  const mug = pivot(rim, [0, -ry], m.lean - 1.6 + 2 * m.cup - 10 * m.sip);
  const left = pivot(point(mug, handleGrip), handOffset, mug.angle + 3 * m.cup);
  const right = pivot(point(mug, bowlGrip), oppositeOffset, mug.angle - 4 * m.cup);
  return { mug, ry, mouth, left, right };
}

/**
 * Screen-left and screen-right contact pairs in the 500 × 540 viewBox.
 * Arms, paw artwork and cup use these exact local pivots. During the sip
 * (0.38–0.58), the high point of the back lip coincides with the mouth.
 */
export function rudekContact(t) {
  const { mug, ry, mouth, left, right } = mugPose(pose('signature', t));
  return {
    left: { paw: world(point(left, handOffset)), handle: world(point(mug, handleGrip)) },
    right: { paw: world(point(right, oppositeOffset)), bowl: world(point(mug, bowlGrip)) },
    mouth: world(mouth),
    rim: world(point(mug, [0, -ry])),
  };
}

function tail(m) {
  // The root stays behind the hips. The upper curl follows the lower turn,
  // then the pale tip catches up. The stripes use the same local frames.
  const base = pivot([215, 378], [215, 378], m.tail * 0.42);
  const mid = pivot(point(base, [301, 352]), [301, 352], base.angle + m.tail * 0.55);
  const tip = pivot(point(mid, [323, 300]), [323, 300], mid.angle + m.tip * 0.94);
  const a = (x, y) => xy(point(base, [x, y]));
  const b = (x, y) => xy(point(mid, [x, y]));
  const c = (x, y) => xy(point(tip, [x, y]));
  const outline = `M${a(197, 367)} C${a(229, 391)} ${b(296, 372)} ${b(290, 316)}
   C${b(289, 302)} ${c(278, 294)} ${c(272, 284)}
   C${c(256, 257)} ${c(286, 240)} ${c(309, 248)}
   C${c(348, 259)} ${b(355, 310)} ${b(334, 354)}
   C${b(315, 396)} ${a(274, 419)} ${a(198, 397)}Z`;
  return (
    `<clipPath id="ru-tail-mask">${path(outline, '#fff')}</clipPath>` +
    path(outline, paint('tail')) +
    `<g clip-path="url(#ru-tail-mask)">` +
    path(
      `M${c(277, 297)} Q${c(311, 261)} ${c(356, 279)} L${b(358, 321)} Q${b(330, 295)} ${b(284, 312)}Z`,
      '#bc5413'
    ) +
    path(
      `M${b(282, 326)} Q${b(325, 328)} ${b(346, 357)} L${b(322, 389)} Q${b(299, 351)} ${b(274, 343)}Z`,
      '#bb5011'
    ) +
    path(
      `M${b(270, 352)} Q${a(294, 372)} ${a(295, 407)} L${a(262, 418)} Q${a(261, 390)} ${a(249, 362)}Z`,
      '#bb5011'
    ) +
    path(
      `M${a(232, 362)} Q${a(249, 391)} ${a(230, 420)} L${a(188, 418)} L${a(186, 373)}Z`,
      '#a7440a'
    ) +
    path(
      `M${c(272, 267)} Q${c(254, 275)} ${b(282, 326)} Q${a(270, 381)} ${a(205, 371)}
      L${a(194, 389)} Q${a(290, 407)} ${b(302, 334)} Q${b(308, 310)} ${c(272, 267)}`,
      '#93420a',
      'opacity=".13"'
    ) +
    '</g>'
  );
}

function feet({ m }) {
  const x = m.dx * 0.46,
    y = m.dy * 0.6;
  return (
    path(
      `M${132 + x} ${364 + y} L${237 + x} ${357 + y} Q${233 + x} 385 213 408
    C234 432 202 431 186 430 Q158 430 153 422 L142 399Z`,
      '#b75212'
    ) +
    path(
      'M174 428 C171 415 194 406 209 408 C226 410 232 426 217 428 Q191 432 174 428Z',
      '#f8b263'
    ) +
    ink('M206 414 Q213 418 212 426', '#dd7c32', 2.1) +
    path(
      `M${55 + x} ${358 + y} L${167 + x} ${376 + y}
      C164 387 144 399 133 424 C129 439 76 437 70 427 Q65 420 75 405 Q${62 + x} 381 ${55 + x} ${358 + y}Z`,
      paint('fur')
    ) +
    path('M82 431 Q85 411 112 413 Q136 414 130 427 Q123 438 82 431Z', '#ffc783') +
    ink('M110 418 Q117 424 114 432', '#e78b3d', 2.2)
  );
}

function cardigan({ m, chest }) {
  // When he is sorry he sits so low that the hem would throw its shade on the floor and not on him.
  const shade = m.event === 'sorry' ? `opacity="${num(0.32 * (1 - m.on))}"` : 'opacity=".32"';
  return place(
    chest,
    path(
      'M60 338 Q116 314 231 328 Q248 340 239 371 Q214 398 165 398 C112 398 67 386 58 371Z',
      '#8a300d',
      shade
    ) +
      path(
        'M69 245 Q120 207 174 207 C226 202 239 228 235 297 C233 328 248 348 235 368 C190 402 65 391 51 363 C41 343 47 275 69 245Z',
        paint('knit')
      ) +
      path('M50 337 Q125 367 175 352 L176 371 L51 350Z', '#671911') +
      path(
        'M51 346 Q119 375 175 361 Q208 369 238 349 L237 368 C194 400 69 392 51 363Z',
        paint('hem')
      ) +
      ink(
        'M82 358 L79 373 M108 365 L104 382 M144 367 L140 387 M202 362 L199 382',
        '#581a13',
        2,
        0.52
      ) +
      path(
        'M209 221 Q236 236 234 295 L238 347 Q224 360 176 361 L181 307 L200 277Z',
        '#903226',
        'opacity=".43"'
      ) +
      ink('M204 257 Q190 275 179 296 C170 310 183 337 170 389', '#611b16', 4) +
      path(
        'M54 264 Q84 265 96 298 Q89 261 54 264Z M93 284 Q104 270 103 258 Q99 269 89 277Z',
        '#601d16'
      ) +
      oval(194, 322, 7.8, 9.3, '#6c1f14') +
      oval(193, 319, 7.5, 9, '#f77c43') +
      path(
        'M83 214 Q111 226 133 253 L146 244 Q176 279 186 298 Q208 270 216 238 L226 243 Q224 219 211 209 L102 198Z',
        paint('ruff')
      ) +
      path('M81 204 Q92 223 122 242 Q160 216 188 241 Q199 219 214 204Z', '#d16421') +
      path(
        'M82 216 Q93 224 98 233 Q151 207 189 241 Q202 217 215 214 L210 205Z',
        '#9a370d',
        'opacity=".26"'
      )
  );
}

// A brow is three quadratic segments. Its outer end drops while the
// thicker, inner end rises. A simple rotation would point both ends up.
function brow(relaxed, concerned, amount, dy) {
  const at = (i) => mix(relaxed[i], concerned[i], amount);
  const p = (i) => at(i) + ' ' + (at(i + 1) + dy);
  return `M${p(0)} Q${p(2)} ${p(4)} Q${p(6)} ${p(8)} Q${p(10)} ${p(0)}Z`;
}

/** The near ear, in the frame of the head. */
function nearEar(m) {
  return turn(
    [58, 112],
    -(7 * m.flick + 5 * m.twitch + 1.6 * m.raise + 55 * m.earDrop),
    path(
      m.earDrop
        ? 'M32 152 C8 138 1 89 7 52 Q9 44 76 65 Q100 73 109 111 Q116 153 85 169Z'
        : 'M32 152 C8 138 1 89 7 52 Q9 44 87 69Z',
      '#bb550f'
    ) +
      path('M32 151 C13 137 0 93 6 55 Q36 65 57 89 L60 117Z', paint('ear')) +
      path('M25 99 Q36 91 61 99 L58 115 L25 120 L41 108Z', '#a14710')
  );
}

function face(p) {
  const { m, head } = p;
  const rightEar = -8 * m.flick + 4 * m.twitch - 3 * m.raise + 46 * m.earDrop;
  const skin = paint('coat');
  return place(
    head,
    nearEar(m) +
      turn(
        [181, 67],
        rightEar,
        path(
          m.earDrop
            ? 'M128 97 Q134 66 146 54 C157 34 180 9 193 1 Q198 -3 207 12 Q235 44 233 94 L173 119Z'
            : 'M146 54 C157 34 180 9 193 1 Q198 -3 207 12 Q235 44 233 94Z',
          '#ba5411'
        ) +
          path('M182 58 Q185 24 198 3 Q228 29 234 94Z', paint('ear')) +
          path('M173 73 Q193 50 203 44 L199 55 L211 55 L190 73Z', '#a6460c')
      ) +
      path(
        'M0 166 C36 158 33 132 58 100 Q85 63 130 54 Q125 48 114 46 Q129 45 137 51 L130 39 Q149 39 153 51 Q210 49 231 88 Q247 102 270 96 Q273 104 264 117 Q274 115 281 117 Q278 143 264 157 L274 159 C257 204 225 214 178 214 Q153 222 112 231 Q44 244 10 205 L6 196 L23 189 Q4 182 0 166Z',
        skin
      ) +
      path(
        'M76 78 Q91 64 136 53 Q124 45 114 46 Q135 44 147 80 Q128 63 106 64 Q86 69 76 78Z',
        '#ad4a0b'
      ) +
      path(
        'M0 166 Q29 175 62 151 Q47 183 21 189 Q2 180 0 166Z M11 205 Q33 215 63 192 Q54 216 33 221 Q18 218 11 205Z M54 230 Q74 221 83 209 Q81 223 74 234Z',
        '#a4400b'
      ) +
      path('M178 214 Q233 206 248 179 Q223 212 178 214Z', '#be5416') +
      eye(m, false) +
      eye(m, true) +
      turn(
        [105, 99],
        m.brow * 0.8,
        path(
          brow(
            [86, 115, 91, 91, 109, 88, 120, 86, 122, 94, 108, 93],
            [86, 106, 107, 98, 126, 78, 139, 71, 137, 87, 114, 112],
            m.worry * (1 - 0.75 * m.quirk),
            -m.brow - 17 * m.quirk
          ),
          '#4e1b06'
        )
      ) +
      turn(
        [189, 72],
        m.brow * -1.1,
        path(
          brow(
            [175, 77, 172, 68, 185, 65, 195, 63, 202, 74, 190, 68],
            [170, 74, 167, 60, 181, 67, 200, 77, 220, 85, 186, 88],
            m.worry,
            m.brow * 0.25
          ),
          '#4c1d08'
        )
      ) +
      muzzle(m) +
      turn(
        [115, 171],
        -2 * m.smile + 1.6 * m.jaw - 13 * m.worry,
        ink('M63 178 Q86 164 119 165 M85 193 Q102 177 121 173', '#ffdfb5', 3.3)
      ) +
      turn(
        [239, 134],
        2 * m.smile - 2 * m.jaw + 13 * m.worry,
        ink('M233 134 Q259 119 281 117 M239 141 Q260 135 285 142', '#ffe2b7', 3.1)
      )
  );
}

function eye(m, far) {
  const id = 'ru-eye' + (far ? 'R' : 'L');
  const blink = clamp(m.blink + (far ? 0 : m.wink));
  const open = 1 - blink;
  const lift =
    2.2 * m.smile + 1.5 * m.brow + 1.8 * m.pucker + 14 * m.worry + (far ? 0 : 5 * m.quirk);
  const closeY = 2 - 4 * m.smile;
  const outer = far ? 22 : -34;
  const inner = far ? -21 : 28;
  // The closed lids of a happy cat curve up, those of a sleeper hang down. Bliss bends them into
  // arches, but an eye that is still open keeps its shape.
  const arch = m.bliss * blink ** 3;
  const top = mix(-11.5 - lift, closeY - 8 + 17 * m.asleep - (far ? 11 : 16) * arch, blink);
  const start = mix(-4 + 1.6 * Number(!far) + 10 * m.worry, closeY + 2 + 6 * arch, blink);
  const end = mix(-6 - 4 * m.worry, closeY + (far ? 2 : 6) * arch, blink);
  const lower = mix(20 + 8 * m.worry, closeY - 5, blink);
  const lid = `M${outer} ${start} C${outer * 0.57} ${top} ${inner * 0.5} ${top - 1} ${inner} ${end}`;
  const white = lid + ` C${inner * 0.97} ${lower} ${outer * 0.73} ${lower + 4} ${outer} ${start}Z`;
  const irisX = (far ? -7.5 : -8) + m.lookX * (far ? 0.75 : 1),
    irisY = -0.45 + m.lookY;
  const radius = 1 + 0.21 * m.worry;
  const wing = (far ? 7 : -9) * (1 - 0.75 * m.worry - 0.6 * arch);
  return local(
    far ? [204, 114] : [121, 140],
    far ? -27 : -15,
    (open > 0.08
      ? `<clipPath id="${id}">${path(white, '#fff')}</clipPath>` +
        `<g clip-path="url(#${id})">` +
        path(white, '#fff2d6') +
        oval(irisX, irisY, radius * (far ? 14.5 : 17), radius * (far ? 18 : 19), paint('iris')) +
        oval(
          irisX - 2,
          irisY - 4,
          radius * (far ? 10.3 : 12.4),
          radius * (far ? 14 : 14.5),
          '#351809'
        ) +
        oval(irisX + 1, irisY - 4, 4.2 + 1.6 * m.worry, 4.7 + 1.4 * m.worry, '#fff9e9') +
        '</g>'
      : '') +
      path(
        lid +
          ` C${inner * 0.48} ${top - 6 - 4 * arch} ${outer * 0.55} ${top - 2 - 6 * arch} ${outer + wing} ${start - 4} Q${outer + wing * 0.66} ${start + 2} ${outer} ${start}Z`,
        '#391303'
      ) +
      ink(lid, '#391303', 2.1)
  );
}

function muzzle(m) {
  const u = m.jaw,
    q = m.pucker,
    b = m.beam,
    grin = m.smile;
  const tired = m.event === 'idle' ? u : m.yawn;
  const l = 156 + 30 * q + 14 * tired + 3 * m.frown - 12 * b,
    r = 211 - 13 * q - 5 * tired + 5 * m.frown + 9 * b;
  const y = 164 - 5 * grin - 6 * q + 21 * m.frown - 4 * b;
  const bottom = 174 + 26 * u - 11 * q + 23 * tired;
  const mouth = `M${l} ${y} Q${177 + 12 * q - 9 * m.frown - 7 * b} ${177 - 13 * q - 17 * m.frown + 14 * b} 192 156 Q${206 - 12 * q - 1 * m.frown + 4 * b} ${164 - 6 * q - 13 * m.frown + 10 * b} ${r} ${151 + 5 * q + 18 * m.frown - 7 * b}`;
  const nose =
    path(
      'M171 139 Q167 135 174 132 Q188 126 197 129 Q201 132 197 140 Q195 147 188 146 Q177 145 171 139Z',
      '#8d3316'
    ) + path('M173 140 Q181 137 189 146 Q180 145 173 140Z', '#62200e');
  return (
    path(
      `M${148 - 11 * b} ${167 - 2 * b} C${147 - 9 * b} ${146 - 2 * b} 166 135 184 142 C193 123 ${217 + 4 * b} 125 ${225 + 5 * b} 139 C${233 + 4 * b} 158 219 ${196 + 5 * u} 189 ${206 + 5 * u} C156 ${219 + 6 * u} 120 ${199 + 4 * u} ${136 - 3 * b} 178 Q${140 - 3 * b} 171 ${148 - 11 * b} ${167 - 2 * b}Z`,
      paint('ruff')
    ) +
    (u > 0.01
      ? path(mouth + ` Q${181 - 8 * u + 11 * tired} ${bottom + 29 * u} ${l} ${y}Z`, '#541d0d') +
        (u > 0.4
          ? path(
              `M170 ${166 + 10 * u} Q184 ${161 + 10 * u} ${193 + 4 * u} ${167 + 6 * u} Q183 ${172 + 20 * u} 170 ${166 + 10 * u}Z`,
              '#e48060'
            )
          : '')
      : '') +
    ink(mouth, '#72280e', 3.6 + 3.6 * m.frown + 1.8 * b, 1 - m.blow) +
    (m.blow > 0.01 ? oval(190, 165, 9.5 * m.blow, 11 * m.blow, '#541d0d') : '') +
    ink('M187 141 Q192 149 192 156', '#71250d', 3.5) +
    nose
  );
}

function armPose(p, near, drink) {
  const { chest, m } = p;
  const side = near ? 1 : -1;
  const shoulder = point(chest, near ? [80, 261] : [216, 259]);
  const home = point(chest, near ? [96, 339] : [230, 335]);
  const elbowRest = point(chest, near ? [49, 307] : [242, 303]);
  let hand = home,
    elbow = elbowRest,
    angle = side * 129,
    curl = 0,
    palm = 0;
  const set = (amount, h, e, turn, spread = 0, pads = 0) => {
    hand = move(home, h, amount);
    elbow = move(elbowRest, e, amount);
    angle = mix(side * 129, turn, amount);
    curl = spread * amount;
    palm = pads * amount;
  };
  switch (m.event) {
    case 'signature':
      hand = point(near ? drink.left : drink.right, [0, 0]);
      elbow = near
        ? point(chest, [43 + 17 * m.cup, 302 - 37 * m.cup])
        : point(chest, [254 + 9 * m.cup + 18 * Math.sin(m.cup * Math.PI), 298 - 21 * m.cup]);
      break;
    case 'welcome':
      if (near) {
        set(m.left, [-7 + 12 * m.sweep, 225 + 6 * m.sweep], [23, 288], 346 + 22 * m.sweep, 1, 1);
        hand[0] -= 38 * Math.sin(m.left * Math.PI);
        hand[1] += 54 * Math.sin(m.left * Math.PI);
      }
      break;
    case 'correct': {
      const touch = 158 + 2 * m.clap;
      set(
        m.raise,
        [touch - side * (17 + 39 * (1 - m.clap)), 296 + 4 * m.clap + side * 2],
        near ? [52, 319] : [263 + 10 * Math.sin(m.raise * Math.PI), 317],
        side * (12 - 12 * m.clap),
        0.84
      );
      hand = move(hand, point(chest, near ? [152, 267] : [286, 287]), m.bow);
      elbow = move(elbow, point(chest, near ? [77, 302] : [248, 332]), m.bow);
      angle = mix(angle, near ? 47 : 69, m.bow);
      curl = mix(curl, near ? 0.25 : 0.84, m.bow);
      if (!near && m.bow > 0 && m.t > 0.74) {
        const arc = Math.sin(Math.PI * m.bow);
        hand[0] += 22 * arc;
        hand[1] += 32 * arc;
        angle = mix(231, 69, m.bow);
      }
      break;
    }
    case 'try_again': {
      // Both paws sink with the shoulders. One comes to the heart as
      // the other rolls up, keeping the wrist outside the elbow.
      set(
        m.slump,
        point(chest, near ? [78, 364] : [236, 361]),
        point(chest, near ? [44, 312] : [249, 310]),
        side * 165,
        0.09
      );
      if (near) {
        hand = move(hand, point(chest, [141, 279]), m.left);
        elbow = move(elbow, point(chest, [68, 315]), m.left);
        angle = mix(angle, 59, m.left);
        curl = mix(curl, 0.21, m.left);
      } else {
        const arc = Math.sin(m.right * Math.PI);
        hand = move(hand, [302 - 6 * m.smile, 236 - 5 * m.smile], m.right);
        hand[0] += 23 * arc;
        hand[1] += 39 * arc;
        elbow = move(elbow, [259, 315], m.right);
        angle = mix(angle, -286, m.right);
        curl = mix(curl, 0.93, m.right);
        palm = 0.65 * m.right;
      }
      break;
    }
    case 'lesson_complete': {
      const a = near ? m.left : m.right;
      set(
        a,
        near ? [-21, 117 - 15 * m.raise] : [309, 114 - 14 * m.raise],
        near ? [23, 188] : [266, 181],
        side * (335 + 16 * m.raise),
        1,
        0.85
      );
      hand[0] -= side * 68 * Math.sin(Math.PI * a);
      hand[1] += 60 * Math.sin(Math.PI * a);
      elbow[0] -= side * 8 * Math.sin(Math.PI * a);
      elbow[1] += 12 * Math.sin(Math.PI * a);
      if (!near) {
        hand = move(hand, [324, 222], m.flourish);
        elbow = move(elbow, [262, 278], m.flourish);
        angle = mix(angle, -302, m.flourish);
        curl = mix(curl, 0.94, m.flourish);
        palm = mix(palm, 0.7, m.flourish);
        if (m.t > 0.71) {
          const arc = Math.sin(Math.PI * m.flourish);
          hand[0] += 35 * arc;
          hand[1] += 32 * arc;
        }
      }
      break;
    }
    case 'idle':
      if (near) set(m.left, point(p.head, [167, 193]), [106, 264], 38, 0.24);
      break;
  }
  return {
    shoulder,
    elbow,
    hand,
    angle,
    curl,
    palm,
    near,
    meet: m.event === 'correct' ? m.raise : 0,
  };
}

function span(a, b, wrap = false) {
  const x = b[0] - a[0],
    y = b[1] - a[1];
  const angle = Math.atan2(y, x) / rad;
  return { length: Math.hypot(x, y), angle: wrap && angle < -90 ? angle + 360 : angle };
}

/** Burgundy is hard to see on burgundy, so a sleeve that is at work catches more light. */
const lighter = (shape, light) => (light ? path(shape, '#e0694a', `opacity="${num(light)}"`) : '');

function upper(arm) {
  const { shoulder, elbow } = arm;
  const { length: L, angle } = span(shoulder, elbow, arm.wrap);
  const a = L * 0.5;
  const shape = `M0 -29 C${a} -32 ${L} -28 ${L + 12} -21 C${L + 31} -10 ${L + 29} 14 ${L + 12} 22
      Q${L - 6} 32 ${a} 29 Q-28 33 -26 0 Q-25 -27 0 -29Z`;
  return local(
    shoulder,
    angle,
    path(shape, paint('sleeve')) +
      lighter(shape, arm.light) +
      path(`M7 -28 Q${a} -32 ${L + 16} -18 Q${a} -21 7 -28Z`, '#5b1c16', 'opacity=".28"')
  );
}
function fore(arm) {
  const { elbow, hand } = arm;
  const { length: L, angle } = span(elbow, hand, arm.wrap && !arm.near);
  const cuff = Math.min(23, L * 0.38);
  const v = L - 9,
    r = v - cuff;
  const shape = `M-8 -24 C0 -27 ${L * 0.4} -29 ${v} -20 L${v} 20 C${L * 0.55} 27 -3 29 -15 20 C-32 5 -25 -19 -8 -24Z`;
  return local(
    elbow,
    angle,
    path(shape, paint('sleeve')) +
      lighter(shape, arm.light) +
      path(`M-19 15 Q-11 20 ${v} 17 L${v} 21 Q-10 33 -19 15Z`, '#631d16', 'opacity=".56"') +
      path(
        `M${r} -24 Q${r + cuff * 0.62} -26 ${v} -22 Q${v + 9} -2 ${v} 22 Q${r + cuff * 0.7} 25 ${r - 1} 24 Q${r + 5} 0 ${r} -24Z`,
        paint('hem')
      ) +
      ink(
        `M${r + 4} -12 l${cuff * 0.66} 1 M${r + 5} -1 l${cuff * 0.67} 0 M${r + 4} 11 l${cuff * 0.68} -1`,
        '#552018',
        1.8,
        0.58
      )
  );
}

function freePaw({ hand, angle, curl: e, palm, near, meet, paw = 1, thumb = 0 }) {
  const fingers = -13 - e * 18;
  return local(
    hand,
    angle,
    `<g transform="scale(${num(near ? paw : -paw)} ${num(paw)})">` +
      (thumb > 0 ? thumbUp(thumb) : '') +
      path(
        `M-16 8 Q-20 1 -18 -8
      C-20 ${fingers - 2} -14 ${fingers - 4} -8 ${fingers}
      C-5 ${fingers - 7} 4 ${fingers - 6} 6 ${fingers}
      C10 ${fingers - 4} 17 ${fingers + 1} 16 ${fingers + 8}
      L${16 + meet} -8 Q${mix(21 + 9 * e, 17.4, meet)} ${mix(-12 - 5 * e, -6, meet)} ${mix(21 + 5 * e, 17.4, meet)} 0 Q${18 - meet} 18 2 19 Q-11 19 -16 8Z`,
        paint('paw')
      ) +
      path(
        `M-16 8 Q-11 22 5 19 Q18 17 ${21 - 4 * meet} 3 Q7 19 -16 8Z`,
        '#bf5d1a',
        'opacity=".35"'
      ) +
      ink(
        `M-8 ${fingers} l1 ${5 + e * 5} M6 ${fingers} l-1 ${5 + e * 4}`,
        '#a94b18',
        1.65,
        0.57 * (1 - thumb)
      ) +
      (thumb > 0 ? folded(thumb) : '') +
      (meet > 0
        ? `<g opacity="${num(meet)}">` +
          path('M-16 12 Q-26 7 -20 -6 Q-18 -14 -10 -11 L-5 -3 Q-4 5 -8 6Z', paint('paw')) +
          ink('M-19 -9 Q-11 -15 -7 -6', '#c16b25', 1.8) +
          '</g>'
        : '') +
      (palm > 0.01
        ? `<g opacity="${palm}">` +
          oval(-1, -1, 10, 8, '#ffcb94') +
          oval(-13, fingers + 5, 3.8, 5, '#ffcb94') +
          oval(-1, fingers + 2, 4.4, 5.6, '#ffcb94') +
          oval(11, fingers + 6, 3.8, 5.2, '#ffcb94') +
          oval(20, -3, 3.1, 4.4, '#ffcb94') +
          '</g>'
        : '') +
      '</g>'
  );
}

/** A thumb that grows out of the side of the paw. It bends back a little, as satisfied ones do. */
function thumbUp(way) {
  const tip = 15 + 27 * way;
  const base = `C${tip - 12} 12 ${tip - 17} 11 9 17`;
  return (
    path(
      `M9 -9 C${tip - 14} -10 ${tip - 8} -8 ${tip} -6 C${tip + 13} -3 ${tip + 9} 16 ${tip - 4} 14 ${base} L4 4Z`,
      paint('paw')
    ) +
    path(
      `M${tip + 6.7} -1.3 C${tip + 10.4} 5.2 ${tip + 5.7} 15.5 ${tip - 4} 14 ${base} L9 13 Q${tip - 8} 5 ${tip - 1} 7 Q${tip + 6} 7 ${tip + 6.7} -1.3Z`,
      '#bf5d1a',
      'opacity=".35"'
    )
  );
}
/** The other fingers lie folded in the palm. */
const folded = (way) =>
  ink('M-8 -13 Q-4 -4 -7 4 M6 -13 Q9 -5 6 3 M17 -9 Q20 -2 16 5', '#a94b18', 2.2, 0.75 * way);

function steam(m) {
  if (m.steam < 0.001) return '';
  return [0, 1, 2]
    .map((i) => {
      const phase = (((m.t * 2) % 1) + i / 3) % 1;
      const x = -19 + i * 17 + 2 * Math.cos(tau * phase);
      const y = -15 - 42 * phase;
      return ink(
        `M${x} ${y} c14 -12 -13 -14 0 -29`,
        '#fff8e9',
        3.3,
        m.steam * 0.83 * Math.sin(Math.PI * phase)
      );
    })
    .join('');
}
function chinaware({ mug, ry }, m) {
  return place(
    mug,
    path('M-48 17 C-91 0 -94 74 -44 58 L-43 45 C-76 56 -74 19 -47 29Z', '#d4b992') +
      path('M-48 14 C-92 -1 -91 69 -44 55 L-43 45 C-72 56 -76 14 -47 26Z', paint('china')) +
      path('M-29 69 Q-34 83 0 84 Q31 83 30 69Z', '#cdb18a') +
      path(`M-54 0 L-49 43 C-46 67 -34 79 0 79 Q47 79 50 42 L54 0Z`, paint('china')) +
      path('M-50 37 Q0 54 50 37 Q49 45 47 50 Q0 65 -47 50Z', paint('green')) +
      path('M-42 22 Q-44 15 -39 15 L-35 16 L-33 34 L-39 33Z', '#ffffea', 'opacity=".67"') +
      oval(0, 0, 54, ry, '#ffffe9') +
      oval(0, 0.1, 49, ry * 0.78, '#b69066') +
      oval(0, ry * 0.14, 47, ry * 0.64, paint('coffee')) +
      ink(`M-33 ${ry * 0.15} Q-25 ${-ry * 0.37} -10 ${-ry * 0.25}`, '#e3b57c', 1.65, 0.84) +
      steam(m)
  );
}

// The back of the hand sits behind the mug. Hook the near thumb over the
// handle and let the opposite fingers overlap the glaze and underside.
function gripBack({ left, right }) {
  return (
    place(left, oval(-4, 3, 23, 21, paint('paw'))) + place(right, oval(3, 0, 23, 23, paint('paw')))
  );
}
function gripFront({ left, right }) {
  return (
    place(
      left,
      path(
        'M-23 7 C-26 -8 -16 -18 -7 -19 C4 -23 12 -14 9 -9 Q7 -5 0 -6 C13 -4 13 3 6 6 C17 12 6 20 -4 20 Q-18 20 -23 7Z',
        paint('paw')
      ) +
        ink('M-13 -6 Q-9 -9 1 -6 M-13 6 Q-5 3 6 6', '#ac4d16', 1.8, 0.63) +
        path('M-23 7 Q-14 20 7 15 Q3 21 -10 19 Q-21 17 -23 7Z', '#c3661b', 'opacity=".55"')
    ) +
    place(
      right,
      path(
        'M17 3 Q18 14 6 20 Q-4 26 -18 23 C-26 21 -23 14 -16 12 C-25 7 -21 1 -12 0 C-19 -5 -11 -15 -3 -12 Q9 -10 17 3Z',
        paint('paw')
      ) + ink('M-16 12 Q-7 12 -3 9 M-12 0 Q-6 2 0 0', '#b35c17', 1.9, 0.61)
    )
  );
}

// What he does while the learner works. Everything has to cost him as little as possible, so the
// tail does much of the work, and it also shows what he really thinks. `pose` gives the channels
// that differ from the resting pose, `hands` where the paws go (none: into the pocket), and `draw`
// the props with the arms, listed from back to front. The last two are the moods after an answer.
const rise = (t, a, b) => held(t, a, b, 2, 3);
const fade = (v, art) => (v < 0.01 ? '' : `<g opacity="${num(clamp(v))}">${art}</g>`);
const sized = (art, size) => `<g transform="scale(${num(size)})">${art}</g>`;

/** The eyes are on the prop at x y, and by `amount` on what the learner points at. */
function look(gaze, amount, [x, y], [turn, nod]) {
  const a = 0.12 + 0.88 * amount;
  return {
    lookX: mix(x, 7 * gaze.x, a),
    lookY: mix(y, 6 * gaze.y, a),
    turn: turn + 4 * gaze.x * a,
    nod: nod + 4 * gaze.y * a,
  };
}

/** The point `length` away from a, on the way to b. */
const towards = (a, b, length) => sum(a, around([length, 0], span(a, b).angle));

/** Where the elbow goes, so that both halves of the arm keep their length. */
function elbowOf(shoulder, hand, [upper, lower], bend) {
  const { length, angle } = span(shoulder, hand);
  const far = Math.min(Math.max(length, Math.abs(upper - lower) + 0.01), upper + lower);
  const along = (upper ** 2 - lower ** 2 + far ** 2) / (2 * far);
  const out = Math.sqrt(Math.max(0, upper ** 2 - along ** 2));
  return sum(shoulder, around([along, out * bend], angle));
}

/**
 * An arm on its way from the pocket to its work. `bend` is the side of the elbow: 1 is the one of
 * the resting pose, and between 1 and -1 it points at the learner. `via` makes the way round. With
 * `lean` the elbow stays at that place of the body, and the shoulder gives way instead. `elbow`
 * puts it at one place of the stage. `paw` is the size of the paw, `thumb` how far its thumb is up,
 * `light` how much more light falls on the sleeve, and `way` how far the paw has come, for one that
 * only brings something and goes back.
 */
function reach(p, near, goal) {
  const rest = armPose(p, near);
  if (!goal) return rest;
  const { at, angle, curl = 0, bend = 1, via = [0, 0], size = [62, 68], lean } = goal;
  const { paw = 1, thumb = 0, light = 0.24, way = p.m.on } = goal;
  const arc = Math.sin(Math.PI * way);
  const bent = () => elbowOf(rest.shoulder, at, size, near ? bend : -bend);
  const elbow = goal.elbow ?? (lean ? towards(at, lean, size[1]) : bent());
  const shoulder = lean ? towards(elbow, rest.shoulder, size[0]) : rest.shoulder;
  return {
    ...rest,
    on: way,
    shoulder: move(rest.shoulder, shoulder, way),
    hand: sum(move(rest.hand, at, way), [via[0] * arc, via[1] * arc]),
    elbow: move(rest.elbow, elbow, way),
    angle: mix(rest.angle, angle, way),
    curl: curl * way,
    thumb,
    paw: mix(1, paw, way),
    light: light * way,
    // These halves work around the left. Their angle must not leap from -180 to 180 there.
    wrap: true,
  };
}

/**
 * The upper arm in front of the chest. It grows from its outer side, where the same arm is seen
 * behind the chest, so it comes round the edge like a shoulder that turns.
 */
function inFront(arm) {
  const { length, angle } = span(arm.shoulder, arm.elbow, arm.wrap);
  const [x, y] = sum(arm.shoulder, around([length / 2, -18], angle));
  return local([x, y], 0, sized(local([-x, -y], 0, upper(arm)), arm.on));
}

/** A prop in a paw, held at `grip`. On its way in it grows out of that paw. */
function carry({ hand, on }, art, { grip = [0, 0], angle = 0, size = 1 }) {
  const s = size * mix(0.35, 1, on);
  const frame = pivot(hand, [grip[0] * s, grip[1] * s], angle);
  return fade(4 * on, place(frame, sized(art, s)));
}

// Where the near cup of the headphones sits on the head, and where the paw holds it.
const nearCup = [44, 118];
const cupGrip = [-14, 36];

const acts = {
  /**
   * A newspaper. Three lines are enough to nod off. He starts up, looks as if nothing had happened,
   * and blows the page over, because a paw would be an effort.
   */
  read: {
    pose(t, gaze) {
      const line = scan(t, 0.02, 0.41, 3);
      const tired = held(t, 0.12, 0.38, 0.53, 0.56);
      const nap = held(t, 0.4, 0.5, 0.53, 0.56);
      const start = beat(t, 0.52, 0.64);
      const over = held(t, 0.54, 0.58, 0.67, 0.73);
      const inhale = beat(t, 0.71, 0.83);
      const puff = held(t, 0.8, 0.83, 0.9, 0.94);
      const turn = 9 + 1.6 * line + 5 * nap - 6 * over - 6 * inhale + 4 * puff;
      const nod = 9 + 13 * nap - 6 * start - 6 * over - 7 * inhale + 4 * puff;
      return {
        ...look(gaze, over, [5 * line - 8 * puff, 8], [turn, nod]),
        nap,
        blink: Math.max(0.42 + 0.2 * tired + 0.4 * nap - 0.36 * over, beat(t, 0.94, 1)),
        asleep: nap,
        brow: 8 * over + 4 * inhale - 3 * puff,
        pucker: puff,
        blow: puff,
        air: clamp((t - 0.815) / 0.13),
        page: 1 - rise(t, 0.835, 0.965),
        lean: 1.5 * nap + 1.5 * puff - 1.5 * inhale - start,
        dy: 4 * nap - 4 * start + 2 * puff - 3 * inhale,
        earDrop: 0.01 + 0.12 * nap,
        twitch: 1.4 * start,
        flick: -0.9 * puff,
        tail: 6 * swing(t) + 8 * nap - 20 * start,
        tip:
          10 * swing(t, 1, -0.12) + 12 * nap - 30 * beat(t, 0.54, 0.7) + 14 * beat(t, 0.84, 0.99),
      };
    },
    hands({ m, chest }) {
      const paper = { origin: point(chest, [150, 338 + 10 * m.nap]), angle: m.lean };
      return {
        left: { at: point(paper, [-72, -2]), angle: 40, via: [38, -12] },
        right: { at: point(paper, [72, -2]), angle: -40, via: [-38, -10] },
      };
    },
    draw({ m, head }, { left, right }) {
      const paper = { origin: move(left.hand, right.hand, 0.5), angle: m.lean };
      // It stays folded until the paws have met.
      const apart = span(left.hand, right.hand).length / 144;
      const open = Math.min(apart, 0.44 + 1.12 * Math.max(0, m.on - 0.5));
      const news = place(paper, sized(props.newspaper(m.page % 1), open));
      const gusts = gust(point(head, [172, 168]), point(paper, [-96, -128]), m.air);
      const air = fade(2 * m.on - 1, gusts);
      return {
        over: [left.sleeve, right.sleeve, fade(5 * m.on - 0.6, news), left.paw, right.paw, air],
      };
    },
  },

  /** Headphones. He would never admit that he likes it, but the tail dances until he is caught. */
  listen: {
    pose(t, gaze) {
      const caught = held(t, 0.43, 0.46, 0.64, 0.72);
      const free = 1 - caught;
      // Two swings a round. In the middle the tail stands still for as long as he feels watched.
      const swings = (x) => {
        const u = (x + 1) % 1;
        return u < 0.42 ? (1.25 * u) / 0.42 : u < 0.7 ? 1.25 : 1.25 + (0.75 * (u - 0.7)) / 0.3;
      };
      const sway = Math.sin(tau * swings(t));
      const bob = (1 - Math.cos(2 * tau * swings(t))) / 2;
      return {
        ...look(gaze, caught, [2, 0], [free * (1 - 5 * sway) - 2 * caught, 7 * bob * free]),
        blink: free,
        wink: caught,
        smile: 0.55 * free,
        brow: 5 * caught,
        lean: 2 * sway * free,
        dx: 4 * sway * free,
        dy: 3 * bob * free,
        tail: 18 * sway,
        tip: 30 * Math.sin(tau * swings(t - 0.035)),
        earDrop: 0.1,
        flick: 0.7 * beat(t, 0.44, 0.52),
      };
    },
    // One paw brings them to the near ear, and is back in its pocket when the music starts.
    hands: ({ m, head }) => ({
      left: {
        at: point(head, sum(nearCup, cupGrip)),
        angle: 6,
        curl: 0.7,
        bend: -1,
        size: [62, 68],
        via: [24, 0],
        way: Math.sin(Math.PI * m.on),
      },
    }),
    draw({ m, head }, { left, right }) {
      const set = props.headphones(nearCup, [244, 80], [118, 50], 36);
      const brought = m.on < 0.5;
      const size = mix(0.4, 1, rise(m.on, 0, 0.94));
      // Half way the near cup is at the ear, and the paw lets go of it.
      const hold = mix(0.5, 1, rise(m.on, 0, 0.5));
      const cup = brought
        ? sum(left.hand, around([-cupGrip[0] * hold, -cupGrip[1] * hold], head.angle))
        : point(head, nearCup);
      // The band stands up beside the cheek, swings over the head and closes on the far ear.
      const angle = head.angle - 104 * (1 - rise(m.on, 0.36, 0.96));
      const frame = pivot(cup, [nearCup[0] * size, nearCup[1] * size], angle);
      const wear = (art) => fade(6 * m.on - 0.3, place(frame, sized(art, size)));
      const notes = local(point(head, [264, 104]), 0, sized(props.sound(m.t), 0.9));
      // The far cup goes behind the head while it is above it.
      return {
        behind: [right.sleeve, right.paw, brought ? '' : wear(set.behind)],
        over: [
          brought ? wear(set.behind) : '',
          left.sleeve,
          wear(set.over),
          left.paw,
          fade(2 * m.on - 1, notes),
        ],
      };
    },
  },

  /** Three blocks. One lazy paw does it all, and then pushes the last block away like any cat. */
  build: {
    pose(t, gaze) {
      const joined = rise(t, 0.1, 0.27);
      const knock = beat(t, 0.25, 0.35);
      const content = held(t, 0.3, 0.36, 0.44, 0.52);
      const innocent = held(t, 0.5, 0.57, 0.86, 0.95);
      const away = (rise(t, 0.6, 0.67) + rise(t, 0.73, 0.8) + rise(t, 0.86, 0.93)) / 3;
      const gap = 1 - joined + away;
      // It leans over with every push, most with the last one, and back when it is pulled in.
      const rock = beat(t, 0.59, 0.71) + beat(t, 0.72, 0.84) + 2 * beat(t, 0.85, 0.98);
      const nod = 9 - 5 * innocent + 3 * knock;
      return {
        ...look(gaze, innocent, [4 * gap - 2, 8], [8 + 3 * gap - 6 * innocent, nod]),
        gap,
        knock,
        rock: 5 * rock - 4 * beat(t, 0.1, 0.24),
        blink: Math.max(0.42 - 0.24 * innocent, content, beat(t, 0.95, 1)),
        smile: 0.7 * content + 0.5 * innocent,
        brow: 5 * innocent,
        lean: 3 * gap - 1.5,
        dx: 4 * gap - 2,
        tail: 6 * swing(t) + 9 * innocent * swing(t, 5),
        tip: 10 * swing(t, 1, -0.1) + 20 * innocent * swing(t, 5, -0.1),
        twitch: 1.1 * knock,
      };
    },
    hands: ({ m }) => ({
      left: { at: [72, 345], angle: 160 },
      right: { at: point(last(m), [8, -93]), angle: -168 + m.rock },
    }),
    draw({ m }, { left, right }) {
      // The left paw sets down two blocks at once, the right paw only one.
      const size = mix(0.35, 1, m.on);
      const row = ['T', 'A', 'K'].map((letter, i) => {
        const [x, y] = i < 2 ? left.hand : right.hand;
        const angle = i < 2 ? 0 : last(m).angle;
        const under = around(i < 2 ? [76 * i - 4 * m.knock, 93] : [-8, 93], angle);
        const at = sum([x, y], [under[0] * size, under[1] * size]);
        return fade(4 * m.on, local(at, angle, sized(props.block(letter, i), 0.82 * size)));
      });
      return { over: [...row, left.sleeve, left.paw, right.sleeve, right.paw] };
    },
  },

  /** Two puzzle pieces. He pushes, it does not fit, so he sighs and turns one of them. */
  match: {
    pose(t, gaze) {
      const push = held(t, 0.05, 0.11, 0.14, 0.19);
      const bump = beat(t, 0.1, 0.19);
      const sigh = held(t, 0.15, 0.21, 0.24, 0.31);
      const straight = held(t, 0.25, 0.33, 0.84, 0.98);
      const joined = held(t, 0.32, 0.395, 0.76, 0.84);
      const click = beat(t, 0.38, 0.47);
      const show = held(t, 0.46, 0.53, 0.64, 0.71);
      const pop = beat(t, 0.77, 0.92);
      const turn = 9 + 2 * push + 4 * sigh - 8 * show - 5 * pop;
      const nod = 9 + 3 * bump + 7 * sigh + 3 * click - 6 * show - 5 * pop;
      return {
        ...look(gaze, show, [4 - 6 * joined, 8], [turn, nod]),
        gap: 1 - joined - 0.68 * push + 0.14 * bump,
        slant: 1 - straight,
        blink: Math.max(0.44 - 0.34 * show, sigh, beat(t, 0.64, 0.73)),
        brow: 6 * show + 5 * pop - 3 * sigh,
        asleep: 0.7 * sigh,
        smile: 0.7 * held(t, 0.41, 0.48, 0.68, 0.76),
        frown: 0.3 * held(t, 0.11, 0.16, 0.26, 0.35),
        lean: 1.2 * push - 2.4 * pop,
        dx: 2 * push - 3 * pop,
        dy: 7 * sigh - 3 * beat(t, 0.12, 0.2) - 2 * pop,
        earDrop: 0.01 + 0.18 * sigh,
        flick: -0.8 * bump - 0.6 * pop,
        twitch: 1.2 * click,
        tail: 5 * swing(t) + 14 * bump - 14 * click + 12 * pop,
        tip: 9 * swing(t, 1, -0.1) + 24 * sigh - 18 * beat(t, 0.41, 0.62),
      };
    },
    hands(p) {
      const [near, far] = pieces(p);
      return {
        left: { at: point(near, [-42, -12]), angle: 58 },
        right: { at: point(far, [42, -12]), angle: -58 + 0.6 * far.angle },
      };
    },
    draw(p, { left, right }) {
      const [near, far] = pieces(p).map(({ angle }) => ({ angle, size: 0.9 }));
      const red = carry(left, props.puzzle('left'), { ...near, grip: [-46.7, -13.3] });
      const sky = carry(right, props.puzzle('right'), { ...far, grip: [46.7, -13.3] });
      return { over: [left.sleeve, right.sleeve, red, sky, left.paw, right.paw] };
    },
  },

  /** A notebook. Three words, and he has earned a yawn. */
  write: {
    pose(t, gaze) {
      const written = clamp((t - 0.1) / 0.36);
      const glance = held(t, 0.44, 0.47, 0.5, 0.54);
      const yawn = held(t, 0.5, 0.6, 0.69, 0.79);
      const flip = rise(t, 0.82, 0.96);
      const nib = pencilOn(written, flip);
      const head = [8 + nib[0] / 20 - 17 * yawn, 10 - 10 * yawn];
      return {
        ...look(gaze, glance, [-3 + nib[0] / 14, 8], head),
        written,
        flip,
        nib,
        yawn,
        jaw: yawn,
        blink: Math.max(0.42 - 0.3 * glance, yawn, beat(t, 0.9, 0.97)),
        brow: 3 * yawn,
        earDrop: 0.22 * yawn,
        lean: -2.5 * yawn,
        dy: -3 * yawn,
        smile: 0.5 * beat(t, 0.72, 0.92),
        tail: 5 * swing(t) + 26 * yawn,
        tip: 8 * swing(t, 1, -0.1) + 22 * held(t, 0.54, 0.64, 0.71, 0.83),
      };
    },
    hands(p) {
      const { pad, angle, tip } = writing(p);
      return {
        left: { at: point(pad, [-52, -30]), angle: 50 },
        right: { at: sum(tip, around([0, -42], angle)), angle: -70 },
      };
    },
    draw(p, { left, right }) {
      const { pad, angle } = writing(p);
      const { written, flip } = p.m;
      const page = { grip: [-56.5, -32.6], angle: pad.angle, size: 0.92 };
      const notes = carry(left, props.notebook(written, flip), page);
      const pencil = carry(right, props.pencil(), { grip: [0, -52.5], angle, size: 0.8 });
      return {
        behind: [inFront(right)],
        over: [left.sleeve, notes, left.paw, right.sleeve, pencil, right.paw],
      };
    },
  },

  /** A microphone, as heavy as a sack of coal. It sinks until the tail catches it. */
  mic: {
    pose(t, gaze) {
      const sag = clamp((t - 0.16) / 0.38) ** 1.7 * (1 - rise(t, 0.68, 0.78));
      const land = beat(t, 0.53, 0.63);
      const pleased = held(t, 0.56, 0.6, 0.64, 0.68);
      const hoist = beat(t, 0.68, 0.88);
      const ask = 1 - held(t, 0.18, 0.32, 0.76, 0.84);
      const turn = 8 * sag - 5 * hoist - 2 * ask;
      const nod = 8 * sag + 3 * land - 6 * hoist;
      return {
        ...look(gaze, Math.max(ask, 0.8 * pleased), [7, 7 * sag], [turn, nod]),
        sag,
        land,
        blink: Math.max(0.5 * sag, beat(t, 0.9, 0.97)),
        brow: 5 * ask + 6 * hoist,
        lean: 4 * sag - 3 * hoist,
        dx: 5 * sag - 2 * hoist,
        dy: 6 * sag + 2 * land - 4 * hoist,
        smile: 0.3 * ask + 0.6 * pleased,
        tail: 45 + 5 * land - 30 * held(t, 0.67, 0.78, 0.8, 0.97),
        tip: 2 * swing(t, 2) * ask,
        twitch: 1.3 * hoist,
      };
    },
    hands({ m }) {
      const at = [314 - 6 * m.sag, 256 + 60 * m.sag + 5 * m.land];
      return { right: { at, angle: 4 + 40 * m.sag, bend: -1, via: [10, 12] } };
    },
    draw({ m }, { left, right }) {
      const mic = carry(right, props.microphone(), { angle: 16 + 42 * m.sag });
      return { over: [left.sleeve, left.paw, right.sleeve, mic, right.paw] };
    },
  },

  /** A paw behind the ear and a slow nod. More than that would be an effort. */
  hear: {
    pose(t, gaze) {
      const nod = 0.7 * beat(t, 0.12, 0.27) + 0.5 * beat(t, 0.27, 0.4) + beat(t, 0.72, 0.9);
      const learner = held(t, 0.42, 0.47, 0.64, 0.72);
      const agreed = held(t, 0.72, 0.79, 0.86, 0.95);
      return {
        ...look(gaze, learner, [-5, 2], [-9 + 9 * nod - 3 * learner, 5 + 13 * nod - 3 * learner]),
        blink: Math.max(0.34 - 0.3 * learner, 0.8 * beat(t, 0.13, 0.26), agreed),
        brow: 7 * learner,
        lean: -5 + 2 * nod - learner,
        dx: 12 + 3 * nod,
        dy: 5 * nod - 2 * learner,
        smile: 0.3 + 0.6 * agreed,
        twitch: 1.2 + 2.4 * beat(t, 0.43, 0.51) + 1.8 * beat(t, 0.52, 0.6),
        tail: 4 + 6 * swing(t, 1, 0.1),
        tip: 16 * swing(t, 2),
      };
    },
    hands({ head }) {
      // On its way up the paw passes in front of the chest, so the arm never folds into itself.
      const at = point(head, [4, 159]);
      return {
        left: { at, angle: -2, curl: 1, bend: -1, size: [68, 70], paw: 1.2, via: [46, -8] },
      };
    },
    draw(p, { left, right }) {
      // The stage ends at -89, and the widest wave has to fit in.
      const [x, y] = point(p.head, [-26, 106]);
      const waves = local([Math.max(x, -26), y], 0, sized(props.waves(1 - p.m.t, -1), 0.8));
      return {
        behind: [right.sleeve, right.paw],
        over: [left.sleeve, left.paw, earOver(p), fade(2 * p.m.on - 1, waves)],
      };
    },
  },

  /** A paw at the chin and a thought in the air. Sooner or later it turns into coffee. */
  think: {
    pose(t, gaze) {
      const tap = beat(t, 0.06, 0.14) + beat(t, 0.16, 0.24) + beat(t, 0.32, 0.4);
      const dream = held(t, 0.5, 0.58, 0.78, 0.86);
      const caught = held(t, 0.84, 0.88, 0.93, 0.99);
      const nod = 2 - 3 * dream + 3 * caught + 0.8 * tap;
      return {
        ...look(gaze, caught, [8, -7], [-3 - 5 * dream + 4 * caught, nod]),
        tap,
        dream,
        blink: Math.max(0.16, 0.62 * dream, beat(t, 0.26, 0.32), beat(t, 0.83, 0.88)),
        brow: 5 - 4 * dream + 2 * caught,
        smile: dream,
        frown: 0.16 * (1 - dream),
        tail: 2 + 5 * swing(t) - 12 * dream,
        tip: 9 * swing(t, 1, -0.1) - 24 * dream + 14 * caught,
        twitch: 1.1 * caught,
      };
    },
    hands: ({ m, chest, head }) => ({
      left: { at: sum(point(head, [142, 213]), [0, 4 * m.tap]), angle: 26, size: [46, 76] },
      right: { at: point(chest, [134, 318]), angle: -94, size: [66, 70] },
    }),
    draw({ m, head }, { left, right }) {
      // The bubble follows the head a little, so it seems to hang on it.
      const from = move([276, 96], sum(point(head, [238, 60]), [40, 36]), 0.4);
      const idea = props.thought(m.t) + coffee(m);
      const bubble = fade(4 * m.on, local(from, 0, sized(idea, mix(0.22, 1.12, m.on))));
      return {
        behind: [inFront(right)],
        over: [right.sleeve, right.paw, left.sleeve, left.paw, bubble],
      };
    },
  },

  /** A word card. The tail comes round and flicks it over, so the paws can rest. */
  card: {
    pose(t, gaze) {
      const ask = held(t, 0.16, 0.23, 0.38, 0.46);
      const known = held(t, 0.62, 0.68, 0.76, 0.83);
      // The tail swings back, touches the edge of the card and pushes. Later it does so once more.
      const wind = beat(t, 0.34, 0.5) + 0.8 * beat(t, 0.7, 0.85);
      const touch = held(t, 0.44, 0.52, 0.57, 0.68) + held(t, 0.79, 0.87, 0.92, 1);
      const push = held(t, 0.52, 0.58, 0.6, 0.67) + held(t, 0.87, 0.93, 0.95, 1);
      const head = [8 - 7 * ask - 5 * known, 8 - 6 * ask - 4 * known];
      return {
        ...look(gaze, Math.max(ask, known), [5, 8], head),
        face: rise(t, 0.52, 0.65) + rise(t, 0.87, 1),
        nudge: beat(t, 0.51, 0.6) + beat(t, 0.86, 0.95),
        blink: Math.max(0.44 - 0.38 * Math.max(ask, known), beat(t, 0.5, 0.57)),
        wink: held(t, 0.68, 0.71, 0.74, 0.78),
        brow: 7 * ask + 3 * known,
        smile: 0.8 * known,
        tail: 4 + 18 * wind - 24 * touch - 20 * push,
        tip: 6 * swing(t) + 22 * wind + 4 * touch + 10 * push,
        twitch: 0.9 * push,
      };
    },
    hands: ({ m, chest }) => ({
      right: { at: point(chest, [202 - 3 * m.nudge, 342]), angle: -52 },
    }),
    draw({ m }, { left, right }) {
      const grip = { grip: [0, 2], angle: 2 - 4 * m.nudge, size: 0.92 };
      const card = carry(right, props.card(m.face % 2), grip);
      return { over: [left.sleeve, left.paw, right.sleeve, card, right.paw, tailOver(m)] };
    },
  },

  /**
   * A phone in one paw and coffee in the other. Three dots are all he has to say, then he drinks.
   * The answer pleases him, but only the tail shows it.
   */
  chat: {
    pose(t, gaze) {
      const taps = [0.1, 0.2, 0.41, 0.9].reduce((s, a) => s + beat(t, a, a + 0.08), 0);
      const glance = held(t, 0.28, 0.33, 0.4, 0.44);
      const cup = held(t, 0.42, 0.53, 0.64, 0.75);
      const ping = beat(t, 0.55, 0.64);
      const awake = held(t, 0.56, 0.59, 0.73, 0.8);
      const glad = held(t, 0.6, 0.67, 0.86, 0.95);
      const turn = 9 - 6 * glance - 7 * cup + 2 * glad;
      const nod = 9 - 5 * glance - 4 * cup - 3 * ping + 1.5 * taps;
      return {
        ...look(gaze, glance, [2 + 5 * awake, 9 - 6 * awake], [turn, nod]),
        taps,
        ping,
        cup,
        sip: held(t, 0.5, 0.55, 0.6, 0.66),
        pucker: held(t, 0.48, 0.53, 0.63, 0.69),
        answer: clamp((t - 0.55) / 0.37),
        blink: Math.max(0.46 + 0.2 * cup - 0.3 * glance - 0.6 * awake, beat(t, 0.8, 0.88)),
        brow: 7 * awake,
        smile: 0.8 * glad,
        twitch: 1.8 * ping,
        lean: -2 * cup,
        dy: -3 * ping,
        tail: 4 + 4 * swing(t) + 12 * glad * swing(t, 5),
        tip: 8 * swing(t, 1, -0.1) + 28 * glad * swing(t, 5, -0.1),
      };
    },
    hands(p) {
      // The elbow drops, then it points at the learner. An elbow that keeps to the lengths of the
      // arm would whip round while the cup passes the shoulder.
      const { cup } = p.m;
      const swung = move([19, 272], [118, 260], cup);
      const elbow = point(p.chest, sum(swung, [0, 34 * Math.sin(Math.PI * cup)]));
      return {
        left: { at: point(teacup(p).mug, [-46, 21]), angle: 40, curl: 0.5, elbow },
        right: { at: point(p.chest, [202, 340]), angle: -66 },
      };
    },
    draw(p, { left, right }) {
      const { m } = p;
      const angle = 5 + 5 * m.ping * swing(m.t, 30) + 2 * m.taps;
      const glow = 0.55 + 0.45 * Math.min(1, m.ping + m.smile);
      const phone = carry(right, blue.phone(glow), { grip: [23, 11], angle, size: 0.88 });
      const { mug, ry } = teacup(p);
      const china = chinaware({ mug: { origin: [0, 0], angle: 0 }, ry }, m) + wisps(m.t, 1 - m.cup);
      const coffee = carry(left, china, { grip: [-72, 33], angle: mug.angle, size: 0.64 });
      const news = fade(2 * m.on - 1, typing(m.t) + message(m.answer));
      return { over: [right.sleeve, phone, right.paw, left.sleeve, coffee, left.paw, news] };
    },
  },

  /** A magnifying glass. The eye behind it is huge, and just as sleepy until it finds something. */
  search: {
    pose(t, gaze) {
      const seek = held(t, 0, 0.06, 0.4, 0.5) * Math.sin((tau * t) / 0.42);
      const learner = held(t, 0.3, 0.35, 0.42, 0.47);
      const found = held(t, 0.5, 0.54, 0.68, 0.78);
      const head = [2 + 4 * seek + 5 * found, 4 + 5 * found];
      return {
        ...look(gaze, learner, [2 + 9 * seek, 3 + 3 * found], head),
        seek,
        found,
        blink: Math.max(0.52 - 0.52 * found, beat(t, 0.46, 0.52), beat(t, 0.76, 0.86)),
        brow: 8 * found,
        smile: 0.7 * held(t, 0.66, 0.74, 0.86, 0.96),
        lean: 2 * seek + 3 * found,
        dx: 3 * seek + 3 * found,
        twitch: 1.6 * beat(t, 0.5, 0.58) + 1.2 * beat(t, 0.6, 0.67),
        tail: 6 * swing(t) - 14 * found,
        tip: 10 * swing(t, 1, -0.1) + 52 * found,
      };
    },
    // The paw is close to the shoulder, so the elbow leans on the body and does not flap.
    hands(p) {
      const lean = point(p.chest, [44, 303]);
      return { left: { at: lens(p).grip, angle: 8, lean, size: [55, 84], via: [34, 0] } };
    },
    draw(p, { left, right }) {
      const { angle, size, x, y } = lens(p);
      // The fur in the glass is lighter than the face around it, or nobody would see the glass.
      const near = path('M20 40H230V240H20Z', '#f9b578') + eye(p.m, false);
      const large = `rotate(${num(p.head.angle - angle)}) scale(1.7) translate(${xy([-x, -y])})`;
      const seen = `<g transform="${large}">${near.replaceAll('ru-eyeL', 'ru-lens')}</g>`;
      // Below the chin there is no eye to be seen in it.
      const view = fade((p.m.on - 0.68) / 0.26, seen);
      const glass = carry(left, props.magnifier() + glassOver(view), { angle, size });
      return { over: [right.sleeve, right.paw, left.sleeve, glass, left.paw] };
    },
  },

  /** What he does best. The tail is the pillow, and it knows how to put the head back. */
  doze: {
    pose(t) {
      const breath = (1 - swing(t, 2, 0.25)) / 2;
      const snore = held(t, 0.27, 0.32, 0.43, 0.5) + 0.8 * held(t, 0.55, 0.58, 0.64, 0.69);
      const sink = held(t, 0.08, 0.64, 0.68, 0.76);
      const shove = beat(t, 0.68, 0.84);
      const mumble = beat(t, 0.79, 0.86) + beat(t, 0.86, 0.93);
      return {
        blink: 1,
        asleep: 1,
        brow: -2 + 3 * shove,
        dx: 2 + 2 * sink,
        dy: 35 - 3.5 * breath,
        lean: 2 + 1.5 * sink - 2 * shove,
        turn: 17 + 7 * sink - 9 * shove,
        nod: 13 - 3 * breath + 6 * sink - 6 * shove,
        pucker: snore,
        blow: snore,
        jaw: 0.2 * mumble,
        smile: 0.4 + 0.5 * mumble,
        earDrop: 0.14 + 0.08 * sink + 0.1 * shove,
        flick: 0.7 * beat(t, 0.27, 0.32) + 0.5 * beat(t, 0.33, 0.38) + 0.9 * shove,
        tail: 2 + 13 * sink - 13 * shove,
        tip: 2 + 8 * sink - 6 * shove + 9 * beat(t, 0.4, 0.5),
      };
    },
    hands: ({ chest }) => ({
      left: { at: point(chest, [136, 324]), angle: 86 },
      right: { at: point(chest, [168, 319]), angle: -92 },
    }),
    draw(p, { left, right }) {
      const snore = local(point(p.head, [236, 74]), 0, sized(props.sleep(p.m.t), 1.1));
      return {
        floor: [toes(p)],
        over: [left.sleeve, left.paw, right.sleeve, right.paw, fade(2 * p.m.on - 1, snore)],
      };
    },
  },

  /** One thumb. He has weighed it up: two would be an exaggeration. */
  glad: {
    pose(t, gaze) {
      const yes = beat(t, 0.1, 0.46);
      // One eye makes sure that the learner has seen the thumb.
      const peek = held(t, 0.54, 0.6, 0.72, 0.8);
      return {
        ...look(gaze, 0.6 * peek, [2, 0], [1 + 8 * yes - 2 * peek, -1 + 11 * yes - 2 * peek]),
        yes,
        peek,
        blink: 1,
        wink: -0.6 * peek,
        bliss: 1,
        beam: 1,
        smile: 1,
        brow: 4 + 4 * peek - 2 * yes,
        flick: 0.7 * beat(t, 0.5, 0.58),
        lean: -2,
        dx: 2 * swing(t),
        dy: -4 + 2 * yes,
        tail: -16 + 5 * swing(t),
        tip: 14 + 44 * swing(t, 1, -0.12),
      };
    },
    hands: ({ m }) => ({
      left: {
        at: [-40 - 2 * m.peek, 260 - 8 * m.peek + 3 * m.yes],
        angle: 270 - 9 * m.peek,
        bend: -1,
        via: [-14, 44],
        paw: 1.3,
        // The paw is out of the pocket first, so nobody ever sees a thumb that points down.
        thumb: rise(m.on, 0.4, 0.98),
        light: 0.08,
      },
    }),
    draw: (_, { left, right }) => ({
      behind: [right.sleeve, right.paw],
      over: [left.sleeve, left.paw],
    }),
  },

  /**
   * His cheek in one paw and the elbow in the other, like a granny on a bench. He looks at what went
   * wrong, rocks his head, "oh dear, oh dear", and one brow says that worse things happen.
   */
  sorry: {
    pose(t, gaze) {
      // The app cuts to the first frame from "try_again", where he stands taller and just blinks. So
      // a round begins with shut eyes on top of a deep breath, and he sinks from there.
      const sigh = 1 - held(t, 0.015, 0.15, 0.82, 0.985);
      const shut = 1 - held(t, 0.025, 0.075, 0.95, 0.985);
      const answers = held(t, 0.44, 0.5, 0.58, 0.64);
      const rock = held(t, 0.6, 0.68, 0.84, 0.96) * swing(t, 5);
      const wry = held(t, 0.64, 0.7, 0.84, 0.94);
      const turn = 3 + 1.5 * swing(t) + 6 * answers + 3 * rock;
      return {
        ...look(gaze, 0.4 * (1 - answers), [14 * answers, 9 * answers], [turn, 14 + 6 * answers]),
        worry: 1,
        frown: 0.8,
        pucker: 0.4,
        blink: Math.max(0.14 * answers, shut, beat(t, 0.28, 0.35), beat(t, 0.605, 0.665)),
        asleep: 1,
        brow: 2,
        quirk: 0.12 + 0.88 * wry,
        earDrop: 0.99 - 0.12 * sigh,
        flick: 0.9 * beat(t, 0.68, 0.76),
        lean: swing(t) + 0.8 * rock,
        dx: 1.5 * swing(t),
        dy: 32 - 11 * sigh,
        tail: 63 + 2 * swing(t) - 11 * sigh,
        tip: 50 - 16 * beat(t, 0.66, 0.9),
      };
    },
    hands: ({ chest, head }) => ({
      left: {
        at: point(head, [60, 215]),
        angle: 28 + head.angle,
        curl: 0.3,
        lean: point(chest, [86, 320]),
        size: [50, 92],
        via: [38, -6],
        paw: 1.2,
      },
      right: { at: point(chest, [112, 334]), angle: -94, size: [66, 70] },
    }),
    draw(p, { left, right }) {
      const shade = local(left.hand, left.angle, oval(5, -2, 22, 27, '#7d2a08'));
      return {
        floor: [toes(p)],
        behind: [inFront(right)],
        over: [right.sleeve, right.paw, left.sleeve, fade(p.m.on - 0.65, shade), left.paw],
      };
    },
  },
};

/** Eyes that read: slowly along each line and quickly back. 1 is where a line starts. */
function scan(t, a, b, count) {
  const x = clamp((t - a) / (b - a)) * count;
  const u = x - Math.min(count - 1, Math.floor(x));
  return u < 0.8 ? 1 - 2.5 * u : -1 + 2 * rise(u, 0.8, 1);
}

/** A puff of air: three streaks leave the mouth one after the other and take the page along. */
function gust(from, to, way) {
  if (way <= 0 || way >= 1) return '';
  const streak = (i) => {
    const at = (u) =>
      sum(move(from, to, u), [0, (i - 1) * (9 + 15 * u) - 16 * Math.sin(Math.PI * u)]);
    const [a, b] = [1.7 * way - 0.52, 1.7 * way].map((u) => clamp(u - 0.12 * i));
    if (b - a < 0.01) return '';
    return ink(`M${xy(at(a))}Q${xy(at((a + b) / 2))} ${xy(at(b))}`, '#fffaf0', 7 - i);
  };
  return fade(1.4 * Math.sin(Math.PI * way), [0, 1, 2].map(streak).join(''));
}

/** The last block. It rocks on one of its lower corners. */
function last({ gap, rock }) {
  const corner = 37 * Math.sign(rock);
  return pivot([224 + 66 * gap + corner, 438], [corner, 0], rock);
}

/** The two pieces. At `gap` 0 the knob sits in the hole. `slant` tilts the right one. */
function pieces({ m, chest }) {
  return [
    { origin: point(chest, [108 - 24 * m.gap, 356 + 3 * m.gap]), angle: -8 * m.gap },
    { origin: point(chest, [190.8 + 30 * m.gap, 356 - 14 * m.slant]), angle: 26 * m.slant },
  ];
}

/** Where the pencil is on the pad. It takes the full page up and comes back to a clean one. */
function pencilOn(written, flip) {
  const { x, y, lift } = props.nib(written);
  const start = props.nib(0);
  return [
    mix(x, start.x, rise(flip, 0.3, 1)),
    mix(y - 16 * lift, start.y, flip) - 30 * Math.sin(Math.PI * flip),
  ];
}
/** The pad and the tip of the pencil on it. During the yawn the pencil hangs beside the pad. */
function writing({ m, chest }) {
  const pad = { origin: point(chest, [105, 377]), angle: -7 };
  const paper = point(pad, [0.92 * m.nib[0], 0.92 * m.nib[1]]);
  return { pad, tip: move(paper, point(chest, [170, 348]), m.yawn), angle: 56 - 18 * m.yawn };
}

/** The cup that takes the place of the dots in the thought. In the end it bursts like a bubble. */
function coffee(m) {
  const grown = rise(m.t, 0.5, 0.58);
  const gone = rise(m.t, 0.79, 0.85);
  const patch =
    dye('cloud', ['#d8ebf9', '#c3dff4'], 'x1="0" y1="0" x2="0" y2="1"') +
    oval(0, 0, 44 * grown, 17 * grown, paint('cloud'));
  const mug = chinaware({ mug: { origin: [16, -38], angle: 0 }, ry: 11 }, m);
  const art = patch + sized(mug, (0.55 + 0.16 * gone) * grown);
  return fade(grown * (1 - gone), local([58, -82], 3 * swing(m.t, 3), art));
}

/** Steam from a resting cup. A wisp that has faded is left out, so it can start again below. */
function wisps(t, amount) {
  return [0, 1, 2]
    .map((i) => {
      const u = (2 * t + i / 3) % 1;
      const v = amount * Math.sin(Math.PI * u);
      const x = 17 * (i - 1) + 2 * Math.cos(tau * u);
      return v < 0.12
        ? ''
        : ink(`M${num(x)} ${num(-15 - 42 * u)}c14-12-13-14 0-29`, '#fff8e9', 4, v);
    })
    .join('');
}

/** The cup beside the phone, on its way to the mouth. Its origin is the middle of the rim. */
function teacup({ m, chest, head }) {
  const ry = 11 - 5 * m.sip;
  const rim = move(point(chest, [112, 300]), point(head, mouthPoint), m.cup);
  return { mug: pivot(rim, [0, -0.64 * ry * m.cup], m.lean - 12 * m.sip), ry };
}

/** A speech bubble. Its tail is at the lower left, or with side -1 at the lower right. */
function balloon(color, shine, side = 1) {
  const bubble = 'M-40-30Q-40-46-24-46H24Q40-46 40-30V0Q40 16 24 16H-12L-34 32L-28 15Q-40 13-40 0Z';
  return `<g transform="scale(${side} 1)">${path(bubble, color)}</g>${ink('M-31-30Q-30-37-23-38', shine, 4.5)}`;
}

/** His own message. Every tap adds a dot, and the last tap sends it. */
function typing(t) {
  // It is begun at the end of a round, so a round opens with the first dot.
  const u = (t + 0.1) % 1;
  const sent = rise(u, 0.57, 0.66);
  const dots = [0.04, 0.24, 0.34].map((a, i) => {
    const r = 8 * rise(u, a, a + 0.05);
    return oval(22 * (i - 1), -15, r, r, '#fff1d2');
  });
  const art = balloon('#246e51', '#7fb79c', -1) + dots.join('');
  return fade(1 - sent, local([-40, 218 - 26 * sent], 0, sized(art, rise(u, 0, 0.06))));
}

/** The answer has a heart. It leaves the phone, stays in the air for a while and fades. */
function message(way) {
  if (way <= 0 || way >= 1) return '';
  const at = move([206, 262], [340, 168 - 18 * way], rise(way, 0, 0.3));
  const size = rise(way, 0, 0.22) + 0.14 * beat(way, 0.12, 0.42);
  const heart = 'M0 6C-22-8-20-32-7-32Q-1-32 0-25Q1-32 7-32C20-32 22-8 0 6Z';
  const art = balloon('#e7553e', '#ffb39f') + path(heart, '#fff1d2');
  return fade(1 - rise(way, 0.8, 1), local(at, 5 * swing(way, 3), sized(art, size)));
}

/**
 * What the glass shows, on top of the milky glass of the kit, and a blue handle, because a wooden
 * one would be lost on the burgundy sleeve.
 */
function glassOver(art) {
  const { x, y, r } = props.lens;
  const edge = `<clipPath id="ru-glass"><circle r="${r - 2}"/></clipPath>`;
  const shine =
    ink('M-30-13A33 33 0 0 1-9-32', '#fff', 7, 0.9) +
    ink('M27 18A33 33 0 0 1 17 28', '#fff', 5, 0.7);
  return (
    dye('grip', ['#5a9fdb', '#8cc4f0', '#3b86c8', '#2c6396'], 'x1="0" y1="0" x2="1" y2="0"') +
    path('M-12-27Q0-31 12-27L13 28Q13 39 0 39Q-13 39-13 28Z', paint('grip')) +
    local([x, y], 0, `${edge}<g clip-path="url(#ru-glass)">${art}</g>${shine}`)
  );
}

/** The glass: over the near eye at x y, and closer to the learner when something turns up. */
function lens({ m, head }) {
  const [x, y] = [121 + 5 * m.seek, 140 - 3 * m.found];
  const size = 1 + 0.12 * m.found;
  const angle = 30 - 4 * m.seek;
  const grip = sum(point(head, [x, y]), around([0, -props.lens.y * size], angle));
  return { x, y, size, angle, grip };
}

/** The near ear once more, in front of a paw, but not where the fur of the head covers its root. */
function earOver({ m, head }) {
  const clear = path('M85 63L58 100C33 132 36 158 0 166L-60 190V0H85Z', '#fff');
  const ear = `<g clip-path="url(#ru-ear-clear)">${nearEar(m)}</g>`;
  return place(head, `<clipPath id="ru-ear-clear">${clear}</clipPath>` + ear);
}

/** The tail once more, in front of the elbow and the card. Its root stays behind the hip. */
function tailOver(m) {
  const art = tail(m).replaceAll('ru-tail-mask', 'ru-tail-over');
  const front = path('M190 200H430V430H246V330H190Z', '#fff');
  const shown = `<clipPath id="ru-tail-front">${front}</clipPath><g clip-path="url(#ru-tail-front)">${art}</g>`;
  return fade(2.5 * m.on - 1, shown);
}

/** The feet once more, in front of the hem that comes down over them when he sits. */
function toes(p) {
  const soles = oval(101, 423, 33, 14, '#fff') + oval(200, 420, 32, 13, '#fff');
  return `<clipPath id="ru-soles">${soles}</clipPath><g clip-path="url(#ru-soles)">${feet(p)}</g>`;
}

/** The resting pose with an act on top of it, as deep as `on` says. A round ends where it began. */
function doing(event, t, gaze = { x: 0, y: 0 }, on = 1) {
  const phase = t % 1;
  const rest = acting('rest', phase, gaze);
  // With earDrop above 0 the ears get a wider base, so nothing gapes when one of them twitches.
  const goal = { earDrop: 0.01, ...acts[event].pose(phase, gaze) };
  // Whatever he does, he breathes.
  goal.dy = rest.dy + (goal.dy ?? 0);
  const m = { ...rest, ...goal, event, on };
  for (const key in rest) if (typeof goal[key] === 'number') m[key] = mix(rest[key], goal[key], on);
  return m;
}

/** A frame of an act. Its props lie between the sleeves and the paws that hold them. */
function scene(event, t, gaze, on) {
  const p = pose(event, t, gaze, on);
  const goal = acts[event].hands(p);
  const [left, right] = [true, false].map((near) => {
    const arm = reach(p, near, near ? goal.left : goal.right);
    return { ...arm, sleeve: fore(arm), paw: freePaw(arm) };
  });
  const { floor = [], behind = [], over } = acts[event].draw(p, { left, right });
  const body = [tail(p.m), feet(p), upper(right), cardigan(p), ...floor, upper(left)];
  const art = [...body, ...behind, face(p), ...over].join('');
  return (
    `<defs>${defs}</defs>${event === 'chat' ? blue.defs : props.defs}` +
    `<g transform="translate(${root.x} ${root.y}) scale(${root.scale})">${art}</g>`
  );
}

/**
 * Full-body vector performance. One normalized cycle; no baked stage or shadow. `on` is how deep
 * he is in an act of presence.mjs. At 0 it is still the resting pose.
 */
export function rudek(event, t, take, gaze, on = 1) {
  if (lasts(event)) return on > 0 ? scene(event, t, gaze, on) : rudek('rest', t, take, gaze);
  const p = pose(event, t, gaze),
    { m } = p;
  const drink = event === 'signature' ? mugPose(p) : null;
  const left = armPose(p, true, drink),
    right = armPose(p, false, drink);
  const leftFront = fore(left) + (drink ? '' : freePaw(left));
  const rightFront = fore(right) + (drink ? '' : freePaw(right));
  const cover = drink || event === 'idle' || event === 'correct';
  return (
    `<defs>${defs}</defs><g transform="translate(${root.x} ${root.y}) scale(${root.scale})">` +
    tail(m) +
    feet(p) +
    upper(right) +
    cardigan(p) +
    upper(left) +
    (cover ? '' : rightFront + leftFront) +
    face(p) +
    (cover ? rightFront + leftFront : '') +
    (drink ? gripBack(drink) + chinaware(drink, m) + gripFront(drink) : '') +
    '</g>'
  );
}
