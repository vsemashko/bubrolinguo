// Profesor Żubrowski. Coordinates follow the selected Pocket Pals drawing.
// A shadowless 500 × 540 stage starts at (302, 482), with hooves at y=988.
import { beat, held, isDoing, isMood, isPresence, presence, swing } from './presence.mjs';
import { kit } from './props.mjs';

const rad = Math.PI / 180;
const tau = Math.PI * 2;
const n = (v) => Math.round(v * 100) / 100;
const clamp = (t) => Math.max(0, Math.min(1, t));
const mix = (a, b, t) => a + (b - a) * t;
const lerp = ([x, y], [u, v], t) => [mix(x, u, t), mix(y, v, t)];
const xy = ([x, y]) => n(x) + ' ' + n(y);
const stage = ([x, y]) => [x - 302, y - 482];
const offset = ([x, y], dx, dy) => [x + dx, y + dy];
function ease(t) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}
const ramp = (t, a, b) => ease((t - a) / (b - a));
const path = (d, fill, attr = '') => '<path d="' + d + '" fill="' + fill + '" ' + attr + '/>';
const ink = (d, color, width, alpha = 1) =>
  path(
    d,
    'none',
    'stroke="' +
      color +
      '" stroke-width="' +
      n(width) +
      '" stroke-linecap="round" stroke-linejoin="round" opacity="' +
      n(alpha) +
      '"'
  );
const oval = (x, y, w, h, fill) =>
  '<ellipse cx="' +
  n(x) +
  '" cy="' +
  n(y) +
  '" rx="' +
  n(w) +
  '" ry="' +
  n(h) +
  '" fill="' +
  fill +
  '"/>';
const dot = (x, y, r, fill) => oval(x, y, r, r, fill);
const hoop = (x, y, rx, ry, c, w) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  rx +
  '" ry="' +
  ry +
  '" fill="none" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '"/>';
const group = (tx, art) => '<g transform="' + tx + '">' + art + '</g>';
const at = (p, a, art) => group('translate(' + xy(p) + ') rotate(' + n(a) + ')', art);
const tilt = (x, y, a, art) => group('rotate(' + n(a) + ' ' + x + ' ' + y + ')', art);
const fade = (v, art) => (v < 0.001 ? '' : '<g opacity="' + n(clamp(v)) + '">' + art + '</g>');
const paint = (id) => 'url(#pr-' + id + ')';
function mask(id, d, art) {
  return (
    '<clipPath id="pr-' +
    id +
    '">' +
    path(d, 'black') +
    '</clipPath><g clip-path="url(#pr-' +
    id +
    ')">' +
    art +
    '</g>'
  );
}
function space([x, y], angle, cx = 0, cy = 0) {
  const c = Math.cos(angle * rad),
    s = Math.sin(angle * rad);
  return {
    angle,
    map: (u, v) => [x + (u - cx) * c - (v - cy) * s, y + (u - cx) * s + (v - cy) * c],
    show: (art) => at([x, y], angle, group('translate(' + -cx + ' ' + -cy + ')', art)),
  };
}

const palette = {
  mane: ['#8c4317', '#703413', '#622d11'],
  collar: ['#934516', '#863b12', '#733410'],
  copper: ['#ad4f16', '#c96521', '#b45719'],
  tuft: ['#c6611d', '#b65518'],
  forelock: ['#d06a24', '#b85617', '#b55719'],
  curl: ['#a34913', '#8f3d10'],
  ear: ['#783715', '#6d310f', '#4e230e'],
  horn: ['#ffdfb4', '#f7cfa1', '#edb784'],
  shine: ['#ffe6c4', '#f7c893'],
  lip: ['#ed9a54', '#da7533'],
  nose: ['#a95035', '#854128', '#70311c'],
  nostril: ['#401b0b', '#220e07'],
  eyes: ['#361306', '#4c230e', '#682d11'],
  blush: ['#fa9050', '#ef7841'],
  jacket: ['#49522f', '#364124', '#515936'],
  sleeve: ['#3c4629', '#485331', '#444c2f'],
  cuff: ['#ccac53', '#bda056', '#a68944'],
  shirt: ['#fff1c8', '#fddaac'],
  pants: ['#773412', '#8e4516', '#753615'],
  hoof: ['#4b200c', '#653013', '#54230e'],
  paw: ['#733413', '#642c10', '#54220b'],
  tie: ['#9e3026', '#7c201e', '#631716'],
  leather: ['#285e79', '#164366', '#112e56'],
  leatherFar: ['#367493', '#1a5072', '#173550'],
  pages: ['#fff6d5', '#fae5b3', '#e6ba71'],
  sky: ['#2f87a2', '#23687b', '#155372'],
  gold: ['#ffe791', '#ffc458', '#c07825'],
  planet: ['#ffce69', '#fa8737', '#de4f23'],
};
const defs =
  '<defs>' +
  Object.entries(palette)
    .map(
      ([id, colors]) =>
        '<linearGradient id="pr-' +
        id +
        '" x1="25%" y1="0%" x2="53%" y2="100%">' +
        colors
          .map((c, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + c + '"/>')
          .join('') +
        '</linearGradient>'
    )
    .join('') +
  '</defs>';

function acting(event, t, gaze) {
  const h = (a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
  const pulse = (a, b, c) => h(a, b, b, c);
  const sine = (cycles, start = 0) => Math.sin(tau * (cycles * t + start));
  const blink = (a, b, c) => pulse(a, b, c);
  const breath = h(0, 0.15, 0.82, 1) * sine(1.35);
  const s = {
    event,
    t,
    dx: 0,
    dy: -1.6 * breath,
    lift: 0,
    lean: 0,
    turn: 0,
    nod: -1.6 * breath,
    yaw: 0,
    pitch: 0,
    mane: -1.1 * breath,
    curl: 0.8 * breath,
    ear: 0,
    flick: 0,
    beard: 1.6 * breath,
    eyes: 0,
    blink: 0,
    wink: 0,
    peer: 0,
    drowse: 0,
    gazeX: 0,
    gazeY: 0,
    brow: 0,
    ask: 0,
    smile: 0,
    jaw: 0,
    round: 0,
    worry: 0,
    frown: 0,
    beam: 0,
    sad: 0,
    lick: 0,
    slump: 0,
    greet: 0,
    offer: 0,
    lapel: 0,
    fix: 0,
    stroke: 0,
    rub: 0,
    tie: 0,
    tieY: 0,
    bow: 0,
    raise: 0,
    step: 0,
    kick: 0,
    shoe: 0,
    open: 0,
    bookTilt: 0,
    bookY: 0,
    bookX: 0,
    leaf: 0,
    tip: 0,
    planet: 0,
    orbit: 0,
    glint: 0,
  };
  if (event === 'signature') {
    const read = h(0.015, 0.154, 0.393, 0.585);
    const surprise = pulse(0.31, 0.46, 0.575);
    const delight = h(0.436, 0.568, 0.719, 0.909);
    const follow = pulse(0.719, 0.818, 0.958);
    const page = ramp(t, 0.166, 0.394);
    s.leaf = page;
    s.tip = h(0.111, 0.16, 0.199, 0.269);
    s.planet = h(0.341, 0.557, 0.717, 0.918);
    s.orbit = pulse(0.529, 0.588, 0.689) - 0.33 * pulse(0.62, 0.694, 0.776);
    s.glint = h(0.531, 0.603, 0.69, 0.785);
    s.bookY = -9 * read + 6 * surprise + 4 * delight - 4 * follow;
    s.bookX = 6 * read + 10 * delight;
    s.bookTilt = 2.2 * read + 1.5 * s.tip - 3 * delight;
    s.lean = 1.6 * read + 1.9 * delight;
    s.dx = 3 * read + 10 * delight;
    s.dy += 6 * read - 5 * delight + 3 * follow;
    s.turn = 6.9 * read - 9.2 * delight + 3.1 * follow;
    s.nod = 7 * read - 8 * surprise + 4 * follow;
    s.pitch = 6.8 * read - 2 * surprise;
    s.yaw = 5 * read - 18 * delight - 6 * follow;
    s.gazeX = 0.7 * read - 1.6 * page * read - 1.28 * delight - 0.8 * follow;
    s.gazeY = 1.3 * read + 0.65 * surprise - 0.14 * delight + 1.1 * follow;
    s.eyes = 0.78 * surprise;
    s.brow = -6 * surprise - 2 * delight + 2 * read;
    s.ask = read;
    s.round = 0.89 * surprise;
    s.jaw = 0.11 * read + 0.78 * delight;
    s.smile = delight;
    s.blink = Math.max(
      blink(0.068, 0.086, 0.117),
      blink(0.268, 0.291, 0.32),
      blink(0.83, 0.851, 0.894)
    );
    s.ear = 9 * surprise + 5 * delight;
    s.flick = 10 * pulse(0.36, 0.443, 0.536) - 5 * pulse(0.487, 0.546, 0.612);
    s.curl = 6 * read - 9 * surprise + 5 * delight;
    s.mane += 5 * read - 3.1 * delight;
    s.beard -= 3 * read + 5 * delight;
  } else if (event === 'welcome') {
    // A formal bow, with one hoof on his heart and an invitation to join.
    const tip = pulse(0.044, 0.144, 0.277);
    s.bow = h(0.118, 0.34, 0.452, 0.715);
    s.greet = h(0.028, 0.231, 0.673, 0.929);
    s.offer = h(0.199, 0.525, 0.745, 0.979);
    const rise = pulse(0.462, 0.67, 0.842);
    s.dx = 4 * tip + 8 * s.bow - 4 * rise;
    s.dy += -4 * tip + 12 * s.bow - 4 * rise;
    s.lean = 5 * s.bow - 2 * rise;
    s.nod = 12 * s.bow - 3 * rise;
    s.turn = 4 * s.bow - 5 * rise;
    s.pitch = 11 * s.bow - 2 * rise;
    s.curl += -4 * tip + 7 * s.bow - 5 * rise;
    s.mane += 5 * s.bow - 3 * rise;
    s.beard += 4 * rise;
    s.ear = -5 * s.bow + 4 * rise;
    s.flick = pulse(0.51, 0.667, 0.784) * 8;
    s.blink = h(0.205, 0.288, 0.452, 0.578);
    s.gazeY = 1 * s.bow;
    s.jaw = 0.6 * h(0.477, 0.629, 0.762, 0.922);
    s.smile = h(0, 0.227, 0.728, 1);
    s.brow = -3 * tip - 4 * rise;
    s.open = s.offer;
    s.tie = -6 * s.bow + 3 * rise;
  } else if (event === 'correct') {
    // Straighten the bow tie, give a deliberately emphatic nod.
    s.fix = h(0.026, 0.205, 0.415, 0.635);
    const tug = pulse(0.179, 0.292, 0.438);
    const nod = pulse(0.374, 0.54, 0.69);
    const approval = h(0.423, 0.565, 0.692, 0.939);
    s.tie = -9 * pulse(0.054, 0.192, 0.331) + 5 * pulse(0.296, 0.401, 0.56) - 1.4 * nod;
    s.tieY = -5 * s.fix + 7 * tug;
    s.lapel = tug;
    s.lean = 1.9 * s.fix - 1.6 * approval;
    s.dy += 3.8 * tug + 7 * nod - 3 * approval;
    s.turn = 5 * s.fix + 4 * nod - 6 * approval;
    s.nod = 5 * s.fix + 7 * nod - 4 * approval;
    s.pitch = 4.5 * s.fix + 4 * nod;
    s.gazeY = 1.1 * s.fix - 0.1 * approval;
    s.gazeX = -0.43 * s.fix;
    s.ear = -2 * tug + 6 * approval;
    s.curl += 6 * nod - 5 * pulse(0.536, 0.662, 0.796);
    s.mane += 3 * tug - 4 * approval;
    s.beard += 5 * tug - 3 * approval;
    s.blink = blink(0.035, 0.076, 0.115);
    s.wink = h(0.435, 0.531, 0.674, 0.77);
    s.brow = -4 * approval;
    s.smile = approval;
    s.jaw = 0.53 * approval;
  } else if (event === 'try_again') {
    const intake = pulse(0.002, 0.056, 0.129);
    const drop = h(0.043, 0.195, 0.499, 0.709);
    const sigh = pulse(0.191, 0.316, 0.48);
    const reset = pulse(0.531, 0.686, 0.856);
    const nod = pulse(0.705, 0.799, 0.912);
    s.worry = h(0.006, 0.141, 0.552, 0.721);
    s.frown = h(0.055, 0.175, 0.561, 0.717);
    s.slump = drop;
    s.dx = -4 * intake - 5 * drop + 3 * reset;
    s.dy += -6 * intake + 12 * drop + 3 * sigh - 5 * reset + 3 * nod;
    s.turn = 3.1 * intake + 4 * drop - 5 * reset + 3.3 * nod;
    s.lean = -1.2 * drop + 2 * reset;
    s.nod = -4 * intake + 15 * drop + 4 * sigh - 4 * reset + 4 * nod;
    s.yaw = -8 * drop + 4 * nod;
    s.pitch = 5.8 * drop - 2 * intake + 1.7 * nod;
    s.round = 0.88 * intake;
    s.ear = -23 * h(0.032, 0.202, 0.531, 0.738);
    s.flick = 5 * intake + 4 * reset;
    s.beard += -6 * drop + 3 * reset;
    s.mane += -2 * intake + 3.5 * sigh;
    s.curl += -4 * intake + 6 * sigh - 5 * reset;
    s.brow = 3 * drop - 3 * intake;
    s.gazeY = 1.11 * h(0.056, 0.2, 0.509, 0.675) - 0.29 * reset;
    s.gazeX = -0.6 * pulse(0.13, 0.28, 0.461) + 0.11 * nod;
    s.blink = Math.max(blink(0.084, 0.119, 0.152), blink(0.547, 0.621, 0.685));
    s.greet = h(0.55, 0.723, 0.844, 0.987);
    s.offer = h(0.546, 0.745, 0.814, 0.998);
    s.open = 0.78 * s.offer;
    s.smile = h(0.627, 0.781, 0.867, 0.991);
    s.jaw = 0.26 * s.smile;
  } else if (event === 'lesson_complete') {
    const dip = pulse(0.022, 0.151, 0.269);
    const hop = clamp((t - 0.302) / 0.238);
    const air = 4 * hop * (1 - hop);
    const land = pulse(0.54, 0.603, 0.704);
    const left = pulse(0.075, 0.217, 0.34);
    const right = pulse(0.577, 0.737, 0.909);
    s.lift = 27 * air;
    s.step = left;
    s.kick = right;
    s.shoe = air;
    s.dx = 12 * left - 10 * right - 4 * air;
    s.dy += 8 * dip - 7 * left + 12 * land - 6 * right;
    s.turn = -7 * left + 7 * right + 2 * land;
    s.lean = 4 * left - 5 * right;
    s.nod = 5 * dip - 3 * air + 5 * land;
    s.pitch = 5 * dip - 2 * air + 5 * land;
    s.ear = 7 * left + 10 * air - 6 * land + 6 * right;
    s.flick = -4 * left + 5 * right;
    s.curl += 5 * dip - 9 * left + 5 * air + 9 * land - 7 * right;
    s.mane += -4 * left + 5 * right;
    s.beard += -7 * left + 6 * right;
    s.raise = h(0.151, 0.364, 0.497, 0.681);
    s.tie = 11 * left - 7 * air - 8 * right;
    s.blink = Math.max(
      blink(0.091, 0.142, 0.19),
      h(0.262, 0.36, 0.509, 0.603),
      blink(0.72, 0.769, 0.817)
    );
    s.smile = h(0.124, 0.312, 0.747, 0.96);
    s.jaw = 0.92 * h(0.128, 0.337, 0.755, 0.961);
    s.gazeY = -0.65 * air;
    s.brow = -6 * s.raise;
    s.open = s.raise;
  } else if (isPresence(event)) {
    const { mouth, stress, sway, hand, blink, glance, rise } = presence(event, t, gaze);
    s.jaw = mouth(0, 0, 0.72);
    s.smile = 0.25 * hand;
    s.nod += 5 * stress - 5 * rise;
    s.turn = 2.5 * sway + 3 * glance;
    s.dx = 3 * sway;
    s.yaw = 9 * glance;
    s.blink = blink;
    s.brow = -4 * stress;
    s.gazeX = 1.2 * glance;
    s.gazeY = -1.1 * rise;
    s.beard += 5 * stress + 3 * sway;
    s.flick = 5 * stress;
    s.offer = 0.4 * hand;
  } else {
    // A small question followed by a thoughtful stroke of his beard.
    const ponder = h(0.092, 0.303, 0.694, 0.878);
    s.stroke = h(0.137, 0.319, 0.686, 0.907);
    s.rub = pulse(0.246, 0.364, 0.5) + 0.72 * pulse(0.483, 0.618, 0.769);
    s.dx = -6 * ponder;
    s.dy += 3 * ponder - 4 * s.rub;
    s.lean = -1.7 * ponder;
    s.turn = -6 * ponder + 3 * s.rub;
    s.yaw = -9 * ponder;
    s.nod = 4 * ponder - 3 * s.rub;
    s.pitch = -1.5 * ponder;
    s.gazeX = -1.09 * h(0.05, 0.178, 0.52, 0.71) + 0.55 * pulse(0.599, 0.737, 0.907);
    s.gazeY = -0.74 * ponder;
    s.blink = Math.max(blink(0.134, 0.164, 0.206), blink(0.617, 0.645, 0.681));
    s.brow = -2 * ponder;
    s.ask = ponder;
    s.flick = 9 * pulse(0.06, 0.126, 0.217) + 6 * pulse(0.65, 0.766, 0.861);
    s.beard += 8 * s.rub - 2 * ponder;
    s.curl += 3 * ponder;
  }
  return s;
}

// The brow and actual lid contours change together. Keep the iris and its
// two highlights behind the lid so blinks close without fading the eyes.
function eye(s, near) {
  const { iris = 1 } = s;
  const side = near ? -1 : 1;
  const closed = Math.max(s.blink, near ? s.wink : s.peer);
  const x = near ? 544 - 4 * s.worry : 628 + 8 * s.worry,
    y = near ? 682 - 6 * s.worry : 673 - 10 * s.worry;
  const w = (near ? 17.5 : 12.5) + 3 * s.worry + 2 * s.eyes + 4 * s.beam;
  const a = 17 + 4 * s.worry + 2 * s.eyes;
  const lid = -10 + 18 * s.worry + 19 * s.drowse - 8 * s.beam;
  const top = mix(-1.32 * a, lid, closed);
  // Sad lids hang at the temples. A laugh pushes the lower ones up.
  const [left, right] = [near, !near].map((temple) => (temple ? 1 - 0.55 * s.sad : 1) * top);
  const bottom = mix((1.34 - 0.5 * s.beam) * a, lid, closed);
  const edge = 3 * closed;
  const d =
    'M' +
    n(-w) +
    ' ' +
    n(edge) +
    ' C' +
    n(-w) +
    ' ' +
    n(left) +
    ' ' +
    n(w) +
    ' ' +
    n(right) +
    ' ' +
    n(w) +
    ' ' +
    n(edge) +
    ' C' +
    n(w) +
    ' ' +
    n(bottom) +
    ' ' +
    n(-w) +
    ' ' +
    n(bottom) +
    ' ' +
    n(-w) +
    ' ' +
    n(edge) +
    'Z';
  const irisX = -3 + s.gazeX * (near ? 6 : 5) - 1.4 * side * s.worry;
  const irisY = 1 + s.gazeY * 6;
  const pupil =
    oval(irisX, irisY, (w * 0.88 + 1) * iris, a * 1.03 * iris, paint('eyes')) +
    dot(irisX + 5, irisY - 6, 5.25 + 1.6 * s.worry, '#fff9e4') +
    fade(
      s.worry,
      dot(irisX - 4, irisY + 4, 3.55, '#fff2d5') +
        ink('M' + n(irisX - 6) + ' ' + n(irisY + 10) + 'q5 4 11 .5', '#bd6626', 2.2)
    );
  const browLift = s.brow + (near ? -5 : 2) * s.ask - 2 * s.worry;
  const bow = near
    ? 'M-18 10 C-17 -9 5 -21 15 -7 C19 -2 9 -5 0 -2 Q-10 2 -18 10Z'
    : 'M-14 -7 C-5 -19 11 -9 14 8 Q5 -3 -12 -3 Q-17 -3 -14 -7Z';
  const brow = at(
    [x - 3 - s.worry * side * 3, y - 28 + browLift],
    side * (s.ask * 10 + s.worry * 19),
    group(
      'scale(' + n(1 + s.worry * 0.04) + ' ' + n(1 + 0.06 * s.worry) + ')',
      path(bow, '#401909')
    )
  );
  return (
    at(
      [x, y],
      (near ? -7 : 4) + 8 * side * s.worry,
      path(d, '#fff1d2') +
        mask(near ? 'eye-l' : 'eye-r', d, pupil) +
        ink(
          'M' +
            n(-w) +
            ' ' +
            n(edge) +
            'C' +
            n(-w) +
            ' ' +
            n(left) +
            ' ' +
            n(w) +
            ' ' +
            n(right) +
            ' ' +
            n(w) +
            ' ' +
            n(edge),
          '#3a1609',
          1.8 + (3.1 + 2.2 * s.beam) * closed
        )
    ) + brow
  );
}

/** It wets a finger, and peeks out when he takes great care. */
function tongueTip(corner, out) {
  if (out <= 0) return '';
  const tip = path('M-12 -5 C-14 8 -11 19 0 19 C11 19 14 8 12 -5Z', '#ed8758');
  return at(corner, 16, group('scale(1 ' + n(out) + ')', tip + ink('M0 -1V9', '#c9603c', 2.4)));
}

function muzzle(s) {
  const f = s.frown,
    o = s.round;
  // A single mouth shape changes curvature rather than fading between
  // a smile, gasp and frown. Each point of the upper lip has a matching
  // lower point, so opening the mouth never leaves a stray lip. A beaming
  // smile runs into the cheeks, and a sad frown is a small one.
  const lips = (smile, concern, gasp, small) =>
    lerp(lerp(smile, lerp(concern, small, s.sad), f), gasp, o);
  const wide = s.beam;
  const a = lips(
    [566 - 12 * wide, 728 - 6 * s.smile - 6 * wide],
    [567, 746],
    [593, 742],
    [579, 755]
  );
  const b = lips([578 - 4 * wide, 744 + 3 * s.smile], [575, 729], [593, 733], [583, 741]);
  const c = lips([598, 746 + 2 * s.smile], [589, 725], [599, 730], [593, 735]);
  const d = lips([615, 735 + 2 * s.smile], [605, 725], [605, 730], [604, 735]);
  const e = lips([625, 739 + 3 * s.smile], [621, 725], [612, 730], [614, 735]);
  const g = lips([637 + 4 * wide, 736 + 2 * s.smile], [635, 730], [618, 735], [624, 741]);
  const j = lips(
    [641 + 10 * wide, 724 - 5 * s.smile - 6 * wide],
    [641, 743],
    [618, 742],
    [630, 754]
  );
  const depth = 10 * f + 24 * o + 20 * s.jaw;
  const bottom = offset(d, -8 * s.jaw, depth);
  const line =
    'M' + xy(a) + 'C' + xy(b) + ' ' + xy(c) + ' ' + xy(d) + 'C' + xy(e) + ' ' + xy(g) + ' ' + xy(j);
  const aperture =
    line +
    'C' +
    xy(offset(g, 0, depth * 0.72)) +
    ' ' +
    xy(offset(e, 0, depth)) +
    ' ' +
    xy(bottom) +
    'C' +
    xy(offset(c, 0, depth)) +
    ' ' +
    xy(offset(b, 0, depth * 0.59)) +
    ' ' +
    xy(a) +
    'Z';
  const tongue = fade(
    s.jaw + 0.76 * o,
    mask('tongue', aperture, oval(bottom[0], bottom[1] + 3, 16 + 3 * s.jaw, 10, '#ed8758'))
  );
  const nose =
    path('M566 704 C582 678 624 674 642 695 Q635 722 590 716Z', paint('lip')) +
    path(
      'M566 703 C578 692 599 714 636 694 C648 686 651 716 634 730 Q627 738 615 734 C598 747 568 738 565 723 Q561 710 566 703Z',
      paint('nose')
    ) +
    path(
      'M566 704 C553 735 591 749 590 728 Q591 723 581 718 C574 715 566 710 573 702Z',
      '#c75a39'
    ) +
    path('M571 698 C581 686 602 678 621 683 Q590 682 571 698Z', '#a24413') +
    path(
      'M580 712 C587 707 605 713 602 721 Q599 727 584 721 C578 718 578 714 580 712Z',
      paint('nostril')
    ) +
    path('M625 718 C622 712 632 699 639 702 C645 705 634 719 625 718Z', paint('nostril'));
  const chin = (cheek = '') =>
    path(
      'M562 724 Q565 699 598 698 C640 694 653 716 646 740 C639 762 585 771 567 750' + cheek + 'Z',
      '#e6823e'
    );
  // Half open it would show as a patch, so the acts do without the pale chin. When he is sorry, it
  // comes down from behind his nose.
  const drop = 'translate(0 706) scale(1 ' + n(s.sad) + ') translate(0 -706)';
  const unhappy = s.goal
    ? fade(50 * s.sad, group(drop, chin(' Q556 739 562 724')))
    : fade(f + o, chin());
  return (
    unhappy +
    fade(
      (1 - f) * (1 - o) * s.jaw * 5,
      path('M568 720 L636 720 Q632 742 604 737 Q581 747 568 720', '#46180a')
    ) +
    group(
      'translate(603 ' +
        n(705 - 14 * f - 9 * o) +
        ') scale(' +
        n(1 - 0.12 * f) +
        ' ' +
        n(1 - 0.18 * f) +
        ') translate(-603 -705)',
      nose
    ) +
    path(aperture, '#46180a') +
    ink(line, '#4c1b09', 3.65 + 2.6 * f) +
    tongue +
    tongueTip(lerp(a, b, 0.7), s.lick) +
    fade(f, ink('M596 744Q604 739 614 743', '#bd5527', 2.6))
  );
}

/** The fur below his face. */
const beard =
  'M484 660 C424 691 415 753 452 738 C446 767 465 776 477 759 Q489 790 509 782 C514 809 547 798 550 784 Q566 822 584 803 Q599 842 619 814 C640 826 661 806 649 769 C678 765 665 726 655 716 Q684 755 700 727 C716 696 663 660 639 648Z';
const fur =
  path(
    'M483 623 Q510 561 607 595 C644 606 652 634 658 665 C660 674 675 675 687 690 Q664 681 649 683 Q685 701 673 724 Q665 718 654 715 Q677 753 650 771 L632 753 Q635 782 607 793 L604 779 Q597 794 593 794 Q586 769 573 757 C565 790 538 765 535 737 Q533 745 522 753 Q505 745 507 725 Q493 734 487 739 Q474 727 493 695 L467 702 Q468 687 484 677Z',
    paint('copper')
  ) +
  path('M484 677 Q501 642 528 630 Q493 636 483 627Z', '#a85015') +
  path(
    'M492 677 Q471 690 471 701 L494 694 Q480 710 483 728 Q476 714 486 699 L469 703 C463 707 470 683 492 677Z',
    '#74320e'
  ) +
  path('M657 722 Q669 734 661 754 Q662 739 657 722Z', '#a44910');

/** Everything in the face that moves with a glance. */
function features(s) {
  return at(
    [s.yaw, s.pitch],
    0,
    oval(519, 711, 17.8, 12.6, paint('blush')) +
      oval(653, 694, 11.8, 10.8, paint('blush')) +
      eye(s, true) +
      eye(s, false) +
      muzzle(s)
  );
}

function head(s, worn) {
  const earL = tilt(
    478,
    658,
    s.ear + s.flick,
    path(
      'M486 642 C474 644 449 623 428 631 C401 642 414 674 443 684 Q471 699 486 642Z',
      paint('ear')
    ) +
      path(
        'M476 659 C464 673 438 653 428 665 C420 678 444 688 455 681 Q470 675 476 659Z',
        '#4a1f0a'
      )
  );
  const earR = tilt(
    636,
    651,
    -s.ear + 0.38 * s.flick,
    path('M635 644 Q661 635 691 645 C715 652 690 684 667 678Z', paint('ear')) +
      path('M653 660 Q684 659 691 673 Q659 690 653 660Z', '#52210c')
  );
  const mane = tilt(
    551,
    716,
    s.mane,
    path(
      'M507 592 C480 590 468 609 454 637 Q380 691 409 712 L417 716 C389 751 411 770 429 756 C423 781 441 806 473 785 Q485 803 507 785 Q559 848 582 818 C601 845 617 819 619 809 C648 829 686 805 674 778 C698 782 706 752 690 730 C716 731 697 693 665 674 Q650 605 607 604Z',
      paint('mane')
    ) +
      path(
        'M481 662 Q426 701 421 737 C431 731 440 722 447 712 Q429 763 462 756 Q449 787 475 785 Q492 783 486 717Z',
        '#843a12'
      )
  );
  const horns =
    path(
      'M631 607 C688 624 654 573 655 564 C655 550 698 588 697 609 C697 632 672 649 642 643Z',
      paint('horn')
    ) + path('M643 623 C660 637 689 620 697 601 C697 630 672 650 642 643Z', '#e6a970');
  const sideFur = tilt(
    559,
    717,
    s.beard,
    path(beard, paint('collar')) +
      path(
        'M478 753 Q491 794 507 771 Q521 802 549 788 Q530 823 508 787 Q493 798 478 753Z',
        '#713011'
      )
  );
  const horn =
    path(
      'M498 609 C463 607 464 596 481 552 C478 544 431 577 429 604 C424 629 448 649 484 640 C494 635 501 620 498 609Z',
      paint('shine')
    ) +
    path('M429 599 C429 630 466 633 496 624 C488 652 423 649 429 599Z', '#e8aa73') +
    path('M481 553 Q454 598 470 601 Q464 594 481 553Z', '#dd9b62');
  const forelock = tilt(
    565,
    596,
    s.curl,
    path(
      'M489 608 C488 584 516 555 557 558 Q603 543 619 580 Q645 577 646 597 Q651 624 633 631 C626 639 616 634 611 636 Q596 668 552 648 Q535 639 532 631 Q510 639 507 618 Q486 621 489 608Z',
      paint('curl')
    ) +
      path(
        'M496 599 C484 569 516 540 547 557 C561 538 592 542 596 563 C614 556 635 567 633 581 C654 574 664 603 641 613 C641 626 621 637 609 623 Q596 655 562 639 C541 637 535 631 536 620 Q516 622 514 606 Q499 606 496 599Z',
        paint('forelock')
      ) +
      path(
        'M547 557 Q553 559 556 568 Q550 560 543 556 M514 606 Q516 578 542 584 Q517 585 518 612 M558 601 Q565 568 596 563 Q585 570 577 587 Q566 590 558 601 M633 581 Q624 582 617 599 Q631 594 633 581',
        '#9c4210'
      ) +
      path(
        'M559 601 C570 577 599 584 605 602 C604 578 568 576 559 601 M537 615 C538 647 591 632 574 610 C591 616 569 651 543 633 Q534 627 537 615Z M609 623 C619 630 641 625 634 606 Q648 621 632 629 Q618 635 609 623',
        '#8d3c10'
      )
  );
  if (!worn) return mane + earL + earR + horns + sideFur + fur + horn + forelock + features(s);
  // The band of the headphones runs behind both horns, but over the curls between them.
  const front = 'M484 480H652V652H484Z M370 648H484V760H370Z';
  return (
    worn.behind +
    mane +
    earL +
    earR +
    worn.over +
    horns +
    sideFur +
    fur +
    horn +
    forelock +
    mask('band', front, worn.over) +
    features(s)
  );
}

function feet(p) {
  const { s, suit } = p;
  const draw = (near) => {
    const dir = near ? -1 : 1;
    const kick = near ? s.step : s.kick;
    const ankle = [
      (near ? 507 : 595) + dir * (29 * kick - 5 * s.shoe),
      988 - s.lift - 30 * kick - (near ? 8 : 4) * s.shoe,
    ];
    const hip = suit.map(near ? 507 : 595, 920);
    const [x, y] = ankle;
    const angle = (s.shoe * 10 + kick * 22) * dir;
    const turn = space(ankle, angle);
    const boot = at(
      ankle,
      angle,
      path(
        'M-28 -35 Q-28 -10 -24 -3 Q-19 1 -3 0 L0 -10 L2 0 Q21 1 24 -4 Q27 -11 27 -35Z',
        paint('hoof')
      ) +
        path('M-26 -21Q0 -17 26 -20L26 -30H-28Z', '#431b0a') +
        path('M-1 -13L2 -1H-2Z', '#391707')
    );
    return (
      boot +
      path(
        'M' +
          xy(offset(hip, -49, -29)) +
          ' Q' +
          xy(offset([x, y], -49, -52)) +
          ' ' +
          xy(turn.map(-38, -24)) +
          ' Q' +
          xy(turn.map(0, -18)) +
          ' ' +
          xy(turn.map(40, -23)) +
          ' Q' +
          xy(offset([x, y], 48, -37)) +
          ' ' +
          xy(offset(hip, 51, -35)) +
          'Z',
        paint('pants')
      )
    );
  };
  return (
    suit.show(path('M472 890H641V933Q566 952 472 933Z', paint('pants'))) + draw(false) + draw(true)
  );
}
function jacket({ s, suit, tie, on = 0 }) {
  // A raised arm uncovers the sides of the shade. On a light page they would show as grey strips.
  const sides = 'M429 924Q413 823 472 781L520 800V930Z M640 791Q681 861 662 930H640Z';
  const lapel =
    path('M643 792 Q664 812 673 840 L647 849 L651 870 L630 878 L632 803Z', '#29311b') +
    path('M638 801 L652 802 L663 821 L649 832 L659 849 L628 869Z', '#49532d') +
    path('M644 892 Q656 915 665 914 L666 883Z', '#222614');
  return (
    suit.show(
      path(
        'M429 924 Q413 823 472 781 Q572 746 640 791 Q681 861 662 930 Q642 942 618 942 L559 942 Q519 954 462 938Z',
        '#2e351e',
        'opacity=".32"'
      ) +
        fade(on, path(sides, '#2e351e')) +
        path('M483 783 L642 786 L647 900 Q559 914 476 896Z', paint('shirt')) +
        path('M524 803 L553 848 L571 838 L596 840 L626 833 L642 798Z', '#ffedc8') +
        ink('M591 847Q595 881 591 903', '#d69e58', 2, 0.65) +
        oval(603, 878, 4.7, 6.2, '#d7883a') +
        path(
          'M429 925 Q420 857 448 812 Q466 783 493 771 Q535 785 548 851 Q560 900 556 945 Q487 946 429 925Z',
          paint('jacket')
        ) +
        path(
          'M455 843L478 787L519 773L530 807L497 794L477 822L509 828L500 848L528 869Z',
          '#29311b'
        ) +
        path('M485 786 Q504 786 527 800 L543 844 L520 863 L502 850 L512 827 L477 822Z', '#49532c') +
        path(
          'M429 916 Q506 942 536 905 Q532 943 517 944 Q457 939 429 925Z',
          '#273016',
          'opacity=".53"'
        ) +
        path(
          'M639 785 Q676 808 662 930 Q647 941 618 941 Q623 897 631 851 L636 804Z',
          paint('jacket')
        ) +
        // When he is glad he holds the far lapel himself, and his arm throws no shade below it.
        (on && s.event === 'glad' ? fade(1 - on, lapel) : lapel)
    ) +
    tie.show(
      path('M-5 -9 C-42 -38 -40 2 -33 17 Q-29 28 -4 9Z', paint('tie')) +
        path('M5 -8 C36 -34 39 -10 32 12 Q28 26 6 9Z', paint('tie')) +
        path('M-19 -5L-5 -2L-18 6L-11 -1Z M17 -6L5 0L17 6L12 -1Z', '#601913') +
        path('M-8 -8 Q0 -15 7 -8 Q11 -2 8 8 Q1 14 -8 8 Q-12 0 -8 -8Z', '#8a2720') +
        ink('M-7 -7Q-1 -11 5 -8', '#b83c2e', 2)
    )
  );
}

// All destinations are computed in the local space of the touched object.
// Lead with the eyes; the elbow follows the hand along a separate arc.
function armPose(p, near) {
  const { s, suit, tie, head, book } = p;
  const a = suit.map(near ? 469 : 636, near ? 820 : 816);
  let e = suit.map(near ? 438 : 676, near ? 865 : 861);
  let hand = suit.map(near ? 523 : 645, near ? 887 : 873);
  let opening = 0;
  function reach(k, goal, joint, bias = 0, bend = 0, open = 0) {
    if (k === 0) return;
    const arc = Math.sin(k * Math.PI);
    hand = offset(lerp(hand, goal, k), 0, bias * arc);
    e = offset(lerp(e, suit.map(...joint), k), 0, bend * arc);
    opening = mix(opening, open, k);
  }
  if (book) {
    hand = book.rig.map(near ? -98 : 98, near ? 27 : 23);
    e = suit.map(near ? 405 : 705, near ? 868 : 863);
  } else if (s.event === 'correct') {
    reach(
      s.fix,
      tie.map(near ? -37 - s.lapel * 4 : 34 + s.lapel * 4, 4),
      near ? [482, 871] : [686, 871],
      near ? -4 : -12
    );
  } else if (s.event === 'lesson_complete') {
    const out = near ? s.step : s.kick;
    reach(out, suit.map(near ? 420 : 699, 795), near ? [420, 854] : [682, 860], -40, 4);
    if (!near) hand = offset(hand, -23 * Math.sin(Math.PI * out), 0);
    reach(
      s.raise,
      suit.map(near ? 375 : 738, near ? 726 : 733),
      near ? [411, 794] : [693, 797],
      -13,
      1,
      0.96
    );
    if (!near) hand = offset(hand, -32 * Math.sin(Math.PI * s.raise), 0);
  } else if (s.event === 'idle' && near) {
    reach(s.stroke, head.map(521 + 17 * s.rub, 770 + 27 * s.rub), [470, 852], -4);
  } else {
    const droop =
      !near && s.event === 'try_again'
        ? ramp(s.t, 0.043, 0.195) * (1 - ramp(s.t, 0.75, 0.812))
        : s.slump;
    reach(droop, suit.map(near ? 448 : 664, near ? 928 : 922), near ? [429, 874] : [680, 870], 10);
    if (near) reach(s.greet, suit.map(541, 846), [463, 874], -14);
    else if (s.offer > 0) {
      // Rotate the forearm around the elbow instead of passing straight
      // through it on the way from a hanging hoof to the invitation.
      const wave = s.event === 'welcome' ? s.offer : 0;
      const flourish = wave * Math.sin(tau * (3.25 * s.t + 0.23)) * ramp(s.t, 0.46, 0.566);
      const joint = suit.map(686 + 5 * wave, 855 - 32 * wave);
      const tip = suit.map(731 - 10 * wave + 13 * flourish, 808 - 47 * wave + 3 * flourish);
      const start = span(e, hand),
        finish = span(joint, tip);
      const phi = mix(start.angle, finish.angle, s.offer) * rad;
      const length = mix(start.length, finish.length, s.offer);
      e = lerp(e, joint, s.offer);
      if (wave > 0) {
        const fold = Math.sin(wave * Math.PI);
        e = offset(e, -26 * fold, 10 * fold);
      }
      hand = offset(e, length * Math.cos(phi), length * Math.sin(phi));
      opening = s.open;
    }
  }
  return { a, e, hand, opening, near };
}

function layout(event, t, gaze, on) {
  const s = goesRound(event) ? engaged(event, t % 1, gaze, on) : acting(event, t, gaze);
  const suit = space([553 + s.dx, 910 + s.dy - s.lift], s.lean, 553, 910);
  const head = space(offset(suit.map(553, 772), 0, s.nod), s.lean + s.turn, 553, 772);
  const tie = space(suit.map(592, 844 + s.tieY), s.lean + s.tie);
  const book = event === 'signature' ? atlas(s) : null;
  const p = { s, suit, head, tie, book };
  return { ...p, left: armPose(p, true), right: armPose(p, false) };
}

function span(a, b) {
  const x = b[0] - a[0],
    y = b[1] - a[1];
  return { angle: Math.atan2(y, x) / rad, length: Math.hypot(x, y) };
}
function upper({ a, e }) {
  const { angle, length: d } = span(a, e);
  return at(
    a,
    angle,
    path(
      'M-8 -37 Q' +
        n(d / 2) +
        ' -43 ' +
        n(d + 10) +
        ' -37 C' +
        n(d + 52) +
        ' -23 ' +
        n(d + 49) +
        ' 23 ' +
        n(d + 10) +
        ' 36 Q' +
        n(d / 2) +
        ' 42 -8 39 Q-47 35 -38 -3 Q-35 -32 -8 -37Z',
      paint('sleeve')
    )
  );
}

function fore({ e, hand, near }, gripping) {
  const { angle, length: d } = span(e, hand);
  const end = d - (gripping ? 8 : 12),
    cuff = end - 19;
  return at(
    e,
    angle,
    group(
      'scale(1 ' + (near ? 1 : -1) + ')',
      path(
        'M0 -37 Q' +
          n(d * 0.25) +
          ' -39 ' +
          n(end) +
          ' -29 Q' +
          n(end + 5) +
          ' 0 ' +
          n(end) +
          ' 27 Q' +
          n(0.4 * d) +
          ' 38 -3 37 C-50 32 -54 -26 0 -37Z',
        paint('sleeve')
      ) +
        path(
          'M-32 19 Q-11 40 ' +
            n(cuff) +
            ' 25 L' +
            n(end) +
            ' 19 L' +
            n(end) +
            ' 29 Q-13 51 -32 19Z',
          '#2a311c',
          'opacity=".52"'
        ) +
        path(
          'M' +
            n(cuff) +
            ' -30 Q' +
            n((cuff + end) * 0.5) +
            ' -32 ' +
            n(end) +
            ' -30 Q' +
            n(end - 6) +
            ' -1 ' +
            n(end + 1) +
            ' 28 Q' +
            n((end + cuff) / 2) +
            ' 31 ' +
            n(cuff) +
            ' 30 Q' +
            n(cuff - 7) +
            ' 0 ' +
            n(cuff) +
            ' -30Z',
          paint('cuff')
        ) +
        ink(
          'M' + n(cuff + 1) + ' -26Q' + n(cuff - 5) + ' -3 ' + n(cuff + 1) + ' 22',
          '#ffe198',
          1.8,
          0.33
        )
    )
  );
}

/** Where a hoof points. In the acts its wrist can be bent. */
const pointing = ({ e, hand, twist = 0 }) => span(e, hand).angle + twist;

/** `point` stretches out the index finger, from 0 to 1. */
function hoof(arm) {
  const { hand, near, opening: o, point = 0 } = arm;
  const finger = 23 + 12 * o;
  const index = 'M4 -13L' + n(14 + 24 * point) + ' -14';
  const stretched =
    ink(index, '#54220b', 20) +
    ink(index, '#733413', 16.5) +
    ink('M' + n(9 + 24 * point) + ' -18l5 1', '#a45225', 4);
  return at(
    hand,
    pointing(arm),
    group(
      'scale(1 ' + (near ? 1 : -1) + ')',
      (point > 0 ? stretched : '') +
        path(
          'M-14 -25 Q-1 -30 11 -27 C' +
            n(finger) +
            ' -27 ' +
            n(finger + 6) +
            ' -12 ' +
            n(finger) +
            ' -3 Q' +
            n(finger + 4) +
            ' 3 ' +
            n(finger - 1) +
            ' 13 Q' +
            n(finger - 4) +
            ' 28 7 28 Q-7 30 -14 24 Q-19 2 -14 -25Z',
          paint('paw')
        ) +
        path(
          'M4 -13 Q' +
            n(finger - 4) +
            ' -9 ' +
            n(finger) +
            ' -3 Q' +
            n(finger - 5) +
            ' -14 4 -13 M6 6Q' +
            n(finger - 4) +
            ' 7 ' +
            n(finger - 1) +
            ' 13 Q' +
            n(finger - 4) +
            ' 4 6 6',
          '#4c1d08'
        ) +
        (o > 0
          ? path(
              'M-10 -17 C-3 ' +
                n(-22 - 16 * o) +
                ' 7 ' +
                n(-23 - 19 * o) +
                ' 14 ' +
                n(-19 - 19 * o) +
                ' C22 ' +
                n(-17 - 12 * o) +
                ' 12 -23 9 -15Z',
              paint('paw')
            ) +
            oval(5, 1, 11 * o, 14 * o, '#98461c') +
            oval(finger - 6, -13, 4 * o, 6 * o, '#a45225') +
            oval(finger - 5, 4, 4 * o, 6 * o, '#a45225') +
            oval(finger - 9, 18, 4 * o, 5 * o, '#a45225')
          : '')
    )
  );
}

// A small astronomical atlas. The spine is the stationary edge of the
// moving leaf. Its free corner describes a half turn in the page plane.
function corner(u) {
  const x = Math.PI * u;
  return [91 * Math.cos(x), -13 - 34 * Math.sin(x)];
}

function atlas(s) {
  const rig = space([561 + s.dx + s.bookX, 844 + s.dy + s.bookY], s.lean + s.bookTilt);
  const hinge = [0, -14];
  const edge = corner(s.leaf);
  const release = 0.199;
  const touching = s.t >= 0.16 && s.t <= release;
  const touch = lerp([86, 24], corner(ramp(Math.min(s.t, release), 0.166, 0.394)), s.tip);
  const lift = s.planet;
  const show = Math.sin((lift * Math.PI) / 2);
  const elbow = offset(hinge, -89 * show, -42 * lift * lift);
  const hub = offset(elbow, -70 * lift * lift + 5 * s.orbit, -91 * lift - 8 * s.orbit);
  return { rig, hinge, elbow, hub, edge, touch, touching, lift };
}

function pentagram(x, y, r, fill) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5,
      k = r * (i % 2 ? 0.46 : 1);
    return xy([x + k * Math.sin(a), y - k * Math.cos(a)]);
  });
  return path('M' + points.join('L') + 'Z', fill);
}

function pageTurn({ edge }, s) {
  if (s.leaf === 0 || s.leaf === 1) return '';
  const [x, y] = edge;
  const high = Math.sin(Math.PI * s.leaf);
  const curl = 23 * high;
  const rear = [x + 7 * high, y - 39 + 21 * high];
  const outline =
    'M0 0 L0 -41 Q' +
    xy([x * 0.46 + curl, -62 - 12 * high]) +
    ' ' +
    xy(rear) +
    ' Q' +
    xy([x + curl, y - 20]) +
    ' ' +
    xy(edge) +
    ' Q' +
    xy([0.51 * x + curl, -22 - 20 * high]) +
    ' 0 0Z';
  const lines = [0, 1, 2]
    .map((j) => {
      const v = j * 7;
      return ink(
        'M' +
          xy([4, -30 + v]) +
          ' Q' +
          xy([0.5 * x + curl, -56 + v - 11 * high]) +
          ' ' +
          xy([x, -41 + v - 14 * high]),
        '#c5934b',
        2,
        0.58
      );
    })
    .join('');
  return (
    path(outline, paint('pages'), 'stroke="#dba354" stroke-width="1.5"') +
    mask('lines', outline, lines) +
    ink('M0 0Q' + xy([0.51 * x + curl, -22 - 40 * high]) + ' ' + xy(edge), '#fff4c9', 2.4)
  );
}

function armature({ hinge, elbow, hub, lift }, s) {
  if (!lift) return '';
  const beam = 'M' + xy(hinge) + 'L' + xy(elbow) + 'L' + xy(hub);
  const radius = 40 * lift;
  const ring = -22 + 13 * s.orbit + 3.2 * Math.sin(s.t * tau * 5);
  const shade = 6 * Math.sin(s.t * tau * 4);
  // Bands roll across the sphere, then the front half of the ring covers
  // them. The brass elbow and both pins remain attached as it unfolds.
  const sphere = 'M-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0Z';
  const bands = group(
    'translate(0 ' + n(shade) + ')',
    path('M-42 -34 Q-8 -14 42 -26 L42 -13 Q-5 -3 -42 -20Z', '#ffe4a0') +
      path('M-45 0 Q4 27 44 2 L42 15 Q-4 35 -43 11Z', '#dd4e28') +
      ink('M-39 16 Q-6 39 40 19', '#f9a53b', 4)
  );
  const planet = at(
    hub,
    ring,
    group(
      'scale(' + n(radius / 40) + ')',
      hoop(0, 0, 66, 14, '#91ece3', 10) +
        path(sphere, paint('planet')) +
        mask('bands', sphere, bands) +
        ink('M-24 -22 Q-17 -32 -3 -34', '#fff5c3', 4.3, 0.82) +
        ink('M-65 -3C-77 19 75 23 66 -2', '#196f87', 12) +
        ink('M-65 -3C-77 16 75 21 66 -2', '#6fdcd8', 8) +
        ink('M-52 6 Q-9 19 48 10', '#e3ffff', 2.3) +
        fade(
          s.glint,
          at(
            [59, 5],
            -ring,
            group(
              'scale(' + n(0.25 + 0.75 * s.glint) + ')',
              path('M0 -17Q1 -2 14 0Q2 1 0 16Q-2 2 -15 0Q-1 -2 0 -17Z', '#ffed99')
            )
          )
        )
    )
  );
  return (
    ink(beam, '#9b5521', 11) +
    ink(beam, '#ffd77d', 6) +
    at(
      elbow,
      0,
      dot(0, 0, 8, '#894116') + dot(0, 0, 6, paint('gold')) + dot(0, 0, 2.4, '#894116')
    ) +
    planet
  );
}

function cover(near) {
  const side = near ? -1 : 1;
  const decoration = near
    ? group(
        'translate(47 31) rotate(13)',
        hoop(0, 0, 18, 18, '#ffd681', 2.1) +
          ink('M-7 -4 C-48 -17 -31 17 26 3 Q40 -3 13 -4', '#ffe597', 3.3) +
          pentagram(4, -3, 11, '#ffe899')
      )
    : group(
        'translate(44 31)',
        ink('M-20 1 L-9 -12 L5 3 L21 -8 L17 16 L-7 12 L-20 1', '#6dbac4', 1.8) +
          dot(-9, -12, 3.8, '#fff5b4') +
          dot(-20, 1, 3.3, '#fff5b4') +
          dot(5, 3, 4, '#fff5b4') +
          dot(21, -8, 3.8, '#fff5b4') +
          dot(17, 16, 3.2, '#fff5b4') +
          pentagram(-7, 12, 8, '#ffde87')
      );
  return group(
    'scale(' + side + ' 1)',
    path('M0 2 Q40 -17 104 -12 L101 66 Q43 62 0 82Z', paint(near ? 'leather' : 'leatherFar')) +
      path('M0 70 Q34 55 102 56 L101 67 Q42 63 0 82Z', '#123255') +
      ink('M7 6 Q48 -9 95 -6 L94 56 Q46 55 7 70Z', '#e7b864', 2.3) +
      path('M80 -13 L104 -12 L103 6Z M81 66 L101 46 L101 66Z', paint('gold')) +
      decoration
  );
}

function volume({ s, book }) {
  const leaf = (side) =>
    group(
      'scale(' + side + ' 1)',
      path('M0 -42 Q43 -63 103 -53 L104 -9 L0 2Z', '#193c5e') +
        path('M0 -38 Q43 -60 96 -50 L98 -6 L0 4Z', paint('pages')) +
        path('M0 1L0 -41 Q40 -63 91 -52 L91 -13 Q40 -25 0 1Z', '#fff2c7') +
        ink(
          'M12 -37Q41 -49 80 -46 M10 -30 Q46 -42 61 -39 M11 -24 Q35 -35 83 -32 M11 -18 Q36 -28 67 -27',
          '#d9ad65',
          2.35,
          0.76
        ) +
        ink('M0 -5 Q35 -26 99 -12', '#c18a48', 2, 0.75)
    );
  const anchor = at(
    book.hinge,
    0,
    dot(0, 0, 8, '#894116') + dot(0, 0, 6, paint('gold')) + dot(0, 0, 2.4, '#894116')
  );
  return book.rig.show(
    leaf(-1) +
      leaf(1) +
      anchor +
      pageTurn(book, s) +
      armature(book, s) +
      path('M-100 -15 Q-46 -22 0 -1 Q50 -19 103 -11 L102 10H-101Z', paint('pages')) +
      cover(false) +
      cover(true) +
      path('M-9 0 Q0 -3 9 0L9 79 Q0 86 -9 79Z', paint('leatherFar')) +
      ink('M-7 9 H7 M-7 15 H7 M-7 66 H7 M-7 72 H7', '#ffcf69', 3) +
      pentagram(0, 40, 8, '#ffe28a') +
      path('M31 70 V95 L39 88 L48 94 V65Z', '#ca3d29')
  );
}

// The knuckles sit outside the covers. Each curled finger overlaps the
// leather, and the flipping thumb follows the free edge before releasing.
function grip({ hand, near }, book) {
  const x = near ? -98 : 98;
  const y = near ? 27 : 23;
  const q = near ? [13, 0] : [x - book.touch[0], book.touch[1] - y];
  const line = 'M-4 2Q' + xy([q[0] - 9, q[1] * 0.67]) + ' ' + xy(q);
  return at(
    hand,
    book.rig.angle,
    group(
      'scale(' + (near ? 1 : -1) + ' 1)',
      path('M-1 -23 C-31 -26 -36 9 -20 21 C-13 29 -6 28 1 25 Q8 20 2 -2Z', paint('hoof')) +
        ink(line, '#4e1f09', 21) +
        ink(line, '#813e16', 18) +
        ink('M' + xy(offset(q, -3, -5)) + 'l4 2', '#b0612a', 2.5) +
        path(
          'M-14 -7 C-1 -12 12 -5 10 5 Q15 14 8 19 C10 31 -8 34 -19 22 Q-29 17 -24 7 Q-27 0 -14 -7Z',
          paint('paw')
        ) +
        ink('M-15 4 Q-3 1 9 7 M-14 16 Q1 14 8 19', '#49200c', 2.15)
    )
  );
}

/** Contact coordinates on the 500 × 540 stage, sampled from the live rig. */
export function profesorContact(t) {
  const { s, book, left, right } = layout('signature', t);
  const point = ([x, y]) => stage(book.rig.map(x, y));
  const grasp = (arm, x, y) => {
    const { hand } = arm;
    const finger = space(hand, book.rig.angle);
    const dx = x < 0 ? 6 : -6;
    return { hoof: stage(finger.map(dx, 5)), cover: point([x + dx, y + 5]) };
  };
  return {
    left: grasp(left, -98, 27),
    right: grasp(right, 98, 23),
    thumb: stage(space(right.hand, book.rig.angle).map(book.touch[0] - 98, book.touch[1] - 23)),
    corner: point(book.edge),
    touching: book.touching,
    page: s.leaf,
    unfold: s.planet,
    hinge: point([0, -14]),
    rod: point(book.hinge),
    hub: point(book.hub),
  };
}

export function profesorLift(event, t) {
  return acting(event, t).lift;
}
export function profesorRetry(t) {
  const s = acting('try_again', t);
  return {
    worry: s.worry,
    frown: s.frown,
    blink: s.blink,
    gazeY: s.gazeY,
    slump: s.slump,
    offer: s.offer,
    smile: s.smile,
  };
}
// While the learner works on an exercise he is busy with a prop, round after round, and after the
// answer he is glad or sorry in the same way. `poses` tells what his body and face do, `scenes`
// where his hooves and props are and what covers what.
const goesRound = (event) => isDoing(event) || isMood(event);
const props = kit('pr-', '#e7553e');
// Coral would get lost in his fur.
const phones = kit('pr-blue-', '#3b86c8');

const absorbed = { nod: 8, pitch: 7, turn: 4, gazeY: 1.3, brow: 1 };
const uplifted = { nod: -7, dy: -4, pitch: -5, turn: -5, ear: 7 };
const beaming = { brow: -7, eyes: 0.6, gazeY: -0.4, smile: 1, jaw: 0.55 };
const nothing = Object.fromEntries(Object.keys(acting('rest', 0)).map((key) => [key, 0]));

/**
 * Adds up a pose. Each row is a beat of the round: how strong it is right now, and what it does to
 * him at full strength. `own` holds numbers for the scene alone. `shake` turns his head from side
 * to side while his eyes stay where they are.
 */
function posed(own, ...beats) {
  const pose = { ...nothing, peek: 0, shake: 0, ...own };
  for (const [strength, changes] of beats)
    for (const key in changes) pose[key] += strength * changes[key];
  return pose;
}

/** Blinks at some moments. `half` is half the length of one, as a part of the round. */
const blinks = (t, half, ...moments) => [
  moments.reduce((sum, m) => sum + beat(t, m - half, m + half), 0),
  { blink: 1 },
];

/** Eyes on a line of text rest and jump, and fly back at its end. 1 is the right side. */
function reading(lines) {
  const u = lines % 1;
  if (u > 0.86) return -1 + 2 * ramp(u, 0.86, 1);
  const word = (u / 0.86) * 4;
  return 1 - (Math.floor(word) + ramp(word % 1, 0.55, 1)) / 2;
}

const poses = {
  // What does it say there? He leans in, licks a finger, turns the page and is delighted.
  read(t) {
    const hm = held(t, 0.17, 0.195, 0.23, 0.3);
    const closer = held(t, 0.25, 0.31, 0.38, 0.46);
    const lick = held(t, 0.47, 0.525, 0.585, 0.64);
    const leaf = ramp(t, 0.685, 0.815);
    const joy = held(t, 0.83, 0.87, 0.94, 0.995);
    const alone = held(t, 0.4, 0.47, 0.8, 0.88);
    const eyes = t < 0.384 ? reading(t / 0.128) : 1 - 2 * ramp(t, 0.42, 0.5) + 2 * leaf;
    return posed(
      { leaf, alone, joy },
      [1, absorbed],
      [1, { lean: 1.2, ask: 1 }],
      [swing(t, 1), { dx: 2 }],
      [eyes, { gazeX: 0.9, yaw: 3.5, turn: 1.5 }],
      [hm, { nod: -9, turn: -5, pitch: -4, brow: -7, eyes: 1, ear: 10, round: 0.7 }],
      [closer, { nod: 5, turn: 3, pitch: 3, lean: 1, brow: 2 }],
      [held(t, 0, 0.03, 0.14, 0.17) * Math.abs(swing(t, 13)), { jaw: 0.2 }],
      [lick, { lick: 1, nod: -5, pitch: -3, turn: 2, yaw: -4, gazeY: -0.4, jaw: 0.4, peek: 0.8 }],
      [joy, uplifted],
      [joy, { ...beaming, ask: -1 }],
      [joy * swing(t, 22), { nod: 1.8 }],
      blinks(t, 0.02, 0.13, 0.315, 0.42, 0.66, 0.975)
    );
  },
  // A hoof on his heart, he beats time. At the best bit he shuts his eyes and conducts with both arms.
  listen(t) {
    const swell = held(t, 0.42, 0.55, 0.86, 0.99);
    const sway = swing(t, 2);
    return posed(
      { swell },
      [1, { nod: 1.5, gazeY: -0.7, brow: -3, smile: 0.5, kick: 0.09 }],
      [swing(t, 4, -0.25), { nod: 4.5, dy: 2.5, pitch: 1.5, kick: -0.09 }],
      [sway, { dx: 3, lean: 1.4, turn: 2.5, yaw: 3 }],
      [swing(t, 1), { gazeX: 0.9 }],
      [swell, { nod: -6, pitch: -3, turn: -2, brow: -4, smile: 0.5, jaw: 0.5, blink: 1 }],
      [swell * sway, { dx: 2, turn: 4, tie: 4 }],
      [held(t, 0.04, 0.09, 0.26, 0.34), { peek: 1 }],
      blinks(t, 0.03, 0.3)
    );
  },
  // The last letter closes the gap, but it stands crooked. He taps it straight. And now the bow tie!
  build(t) {
    const lift = 1 - ramp(t, 0.1, 0.27) + ramp(t, 0.9, 1);
    const thud = beat(t, 0.25, 0.35);
    const taps = beat(t, 0.53, 0.61) + beat(t, 0.6, 0.68);
    const straight = 0.5 * ramp(t, 0.56, 0.58) + 0.5 * ramp(t, 0.63, 0.65);
    const weighs = (1 - ramp(t, 0.08, 0.16) + ramp(t, 0.94, 1)) * swing(t, 5);
    const tug = beat(t, 0.745, 0.81);
    const proud = held(t, 0.775, 0.81, 0.86, 0.91);
    return posed(
      { lift, thud, taps, tug, crooked: ramp(t, 0.23, 0.27) - straight },
      [1, absorbed],
      [lift, { nod: -4, pitch: -4, turn: -4, gazeY: -0.3 }],
      [1 - lift, { dy: 4 }],
      [weighs, { turn: 3, gazeX: 0.9 }],
      [thud, { nod: 4, dy: 3 }],
      [ramp(t, 0.26, 0.29) - ramp(t, 0.765, 0.785), { tie: 18, tieY: 5 }],
      [held(t, 0.35, 0.395, 0.5, 0.56), { wink: 1, turn: 6, yaw: 5, lean: 1.5, ask: 1 }],
      [held(t, 0.35, 0.4, 0.62, 0.67), { lick: 0.55 }],
      [taps, { nod: 3, turn: 2, gazeX: 0.3 }],
      [held(t, 0.67, 0.71, 0.75, 0.79), { pitch: 3, nod: 2, gazeY: 0.3, brow: -3 }],
      [tug, { nod: -5 }],
      [proud, uplifted],
      [proud, { ...beaming, peek: 1 }],
      blinks(t, 0.025, 0.3, 0.69, 0.92)
    );
  },
  // The pieces bump. One eye shut, he compares them, turns one, and click: a professor's nod.
  match(t) {
    const bump = held(t, 0.08, 0.2, 0.22, 0.32);
    const puzzled = held(t, 0.22, 0.3, 0.42, 0.52);
    const click = held(t, 0.46, 0.57, 0.86, 0.99);
    const joy = held(t, 0.57, 0.62, 0.8, 0.9);
    const gap = 1 - Math.max(click, 0.76 * bump);
    const tilt = 1 - ramp(t, 0.33, 0.46) + ramp(t, 0.86, 1);
    const approves = held(t, 0.655, 0.69, 0.74, 0.79);
    return posed(
      { joy, gap, tilt, shine: (t - 0.565) / 0.12 },
      [1, absorbed],
      [swing(t, 1), { turn: 2, gazeX: 0.4 }],
      [beat(t, 0.17, 0.27), { nod: 3 }],
      [puzzled, { wink: 1, turn: 4, yaw: 4, gazeX: 0.6, ask: 1, round: 0.3 }],
      // From one piece to the other, and back.
      [puzzled * swing(t, 5), { yaw: 5, turn: 2, gazeX: 0.7 }],
      [beat(t, 0.55, 0.65), { nod: 4, dy: 4 }],
      [joy, uplifted],
      [joy, beaming],
      [approves, { blink: 1, eyes: -0.6, jaw: -0.35 }],
      [beat(t, 0.67, 0.75) + 0.6 * beat(t, 0.74, 0.81), { nod: 10, pitch: 5, tie: 5 }],
      [held(t, 0.79, 0.82, 0.86, 0.92), { peek: 0.85 }],
      blinks(t, 0.026, 0.21, 0.93)
    );
  },
  // Between two lines he conducts a thought with the pencil. A firm full stop, and proudly on.
  write(t) {
    const muse = held(t, 0.44, 0.52, 0.6, 0.68);
    const stop = beat(t, 0.79, 0.845);
    const flips = held(t, 0.845, 0.89, 0.95, 1);
    const care = (1 - held(t, 0.41, 0.46, 0.68, 0.72)) * (1 - flips);
    const written = 0.64 * clamp(t / 0.43) + 0.36 * clamp((t - 0.665) / 0.135);
    return posed(
      { muse, stop, written, flip: ramp(t, 0.85, 0.995) },
      [1, absorbed],
      [1, { lean: 1.5, yaw: -4, gazeX: -0.35, ask: 0.4 }],
      [swing(t, 1), { dx: 2 }],
      [care, { lick: 0.5 }],
      [muse, { nod: -9, pitch: -9, turn: -8, yaw: 10, gazeX: 1.35, gazeY: -2.2 }],
      [muse, { brow: -5, ask: 0.6, smile: 0.4 }],
      [stop, { nod: 7, dy: 2 }],
      [flips, { nod: -13, turn: -5, pitch: -5, brow: -5, smile: 1, jaw: 0.3, ear: 7 }],
      [held(t, 0.5, 0.54, 0.58, 0.63), { peek: 0.6 }],
      blinks(t, 0.026, 0.2, 0.45, 0.66, 0.87)
    );
  },
  // Attention, a question! Then he hands over the microphone like a conductor giving a cue.
  mic(t) {
    const ask = held(t < 0.5 ? t + 1 : t, 0.84, 0.94, 1.17, 1.28);
    const wait = held(t, 0.3, 0.4, 0.52, 0.6);
    const pleased = held(t, 0.56, 0.63, 0.74, 0.82);
    const words = ask * Math.abs(swing(t, 6));
    return posed(
      { give: 1 - ask, wait, words },
      [1, { dx: -6, lean: 1.5, nod: 2, turn: 3, yaw: 5, gazeX: 0.6, brow: -4, smile: 0.5, ear: 5 }],
      [ask, { lean: -1, dx: 2, nod: -4, turn: -7, pitch: -4, yaw: -6, gazeX: -0.6, ear: -5 }],
      [ask, { jaw: 0.3 }],
      [words, { jaw: 0.55, nod: -2 }],
      [wait, { lean: 2, dx: 3, nod: -2, turn: 4, pitch: -2, brow: -4, ask: 1, ear: 7 }],
      [beat(t, 0.58, 0.68) + 0.8 * beat(t, 0.67, 0.77), { nod: 8, pitch: 4 }],
      [pleased, { blink: 1, turn: -3, smile: 0.5, jaw: 0.3 }],
      [held(t, 0.3, 0.37, 0.52, 0.6), { peek: 0.85 }],
      blinks(t, 0.03, 0.26)
    );
  },
  // With his ear trumpet he strains to hear, understands, and nods the learner on.
  hear(t) {
    const strain = held(t < 0.5 ? t + 1 : t, 0.86, 0.98, 1.24, 1.34);
    const got = held(t, 0.29, 0.33, 0.37, 0.43);
    const nods = beat(t, 0.4, 0.55) + 0.8 * beat(t, 0.54, 0.69) + 0.5 * beat(t, 0.68, 0.83);
    return posed(
      { strain, nods },
      [1, { dx: 20, lean: -2, turn: -5, nod: 3, yaw: 2, brow: -3, smile: 0.9, ear: 6 }],
      [strain, { dx: -2, lean: -1, turn: -4, pitch: -1, yaw: -2, gazeX: 0.9, gazeY: -0.5 }],
      [strain, { brow: -5, ask: 1, smile: -0.7, ear: 7 }],
      [got, { nod: -5, turn: 3, brow: -5, eyes: 1, jaw: 0.4, ear: 8 }],
      [nods, { nod: 11, dy: 2, turn: 2, pitch: 5, ear: -4 }],
      [held(t, 0.42, 0.48, 0.64, 0.71), { blink: 1, jaw: 0.25 }],
      [beat(t, 0.76, 0.9), { flick: 7 }],
      [held(t, 0.26, 0.32, 0.84, 0.96), { peek: 0.9 }],
      blinks(t, 0.035, 0.12, 0.88)
    );
  },
  // A finger taps his chin, the other hoof conducts the three dots of his thought. Well?
  think(t) {
    const count = beat(t, 0.13, 0.37) + beat(t, 0.38, 0.62) + beat(t, 0.63, 0.87);
    const dot = ramp(t, 0.31, 0.44) + ramp(t, 0.56, 0.69) - 2 * ramp(t, 0.86, 1) - 1;
    const well = held(t, 0.84, 0.9, 0.95, 1);
    return posed(
      { count, dot, tap: beat(t, 0.02, 0.1) + beat(t, 0.09, 0.17) },
      [1, { dx: -10, lean: -1.5, turn: -6, nod: 1, yaw: 7, pitch: -2, gazeX: 0.9, gazeY: -0.95 }],
      [1, { ask: 1, brow: -2 }],
      [dot, { turn: 4, gazeX: 0.3, dx: 4 }],
      [count, { nod: -5, pitch: -2, brow: -5, beard: 5 }],
      [well, { turn: 7, nod: 3, yaw: -4, brow: -4, peek: 0.9 }],
      blinks(t, 0.03, 0.375, 0.86)
    );
  },
  // What is this? His pencil taps the picture. He waits, turns the card with a flourish and beams.
  card(t) {
    const taps = beat(t, 0.06, 0.13) + beat(t, 0.12, 0.19);
    const wait = held(t, 0.22, 0.3, 0.42, 0.5);
    const tada = held(t, 0.47, 0.57, 0.78, 0.89);
    return posed(
      { taps, side: ramp(t, 0.42, 0.56) + ramp(t, 0.84, 0.97) },
      [1, { dx: -5, lean: -1.5, nod: 3, yaw: 6, gazeX: 1.1, gazeY: 0.4, smile: 0.2 }],
      [taps, { nod: 3, brow: -4 }],
      [wait, { turn: 7, lean: 1, dx: 4, ask: 1, brow: -4, yaw: -4, gazeX: -0.6, gazeY: -0.4 }],
      [tada, { ...beaming, dx: 2, lean: -1, nod: -5, turn: -5, yaw: -3, ear: 6 }],
      [beat(t, 0.6, 0.72), { nod: 5 }],
      [held(t, 0.24, 0.3, 0.38, 0.44) + held(t, 0.62, 0.67, 0.77, 0.83), { peek: 0.9 }],
      blinks(t, 0.028, 0.21, 0.45, 0.83)
    );
  },
  // One finger, one letter at a time, with the ceremony of a pianist. The answer is a star. For him!
  chat(t) {
    const keys = [0.1, 0.21, 0.32];
    const letters = keys.map((m) => ramp(t, m, m + 0.03));
    const send = held(t, 0.35, 0.41, 0.42, 0.49);
    const peck = blinks(t, 0.045, ...keys)[0] + beat(t, 0.42, 0.55);
    const touched = held(t, 0.64, 0.7, 0.9, 0.98);
    // The question grows and flies off, the answer pops up and makes the phone buzz.
    const asks = { size: ramp(t, 0.05, 0.1), gone: ramp(t, 0.49, 0.62) };
    const answer = ramp(t, 0.61, 0.66) + 0.25 * beat(t, 0.63, 0.71) - ramp(t, 0.93, 0.985);
    const buzz = beat(t, 0.59, 0.69) * swing(t, 25);
    return posed(
      { letters, send, peck, touched, asks, answer, buzz },
      [1, { lean: -2.5, nod: -2, pitch: -3, turn: -1, gazeX: -0.35, gazeY: 1.35 }],
      [1 - touched, { ask: 1, brow: -2, blink: 0.3 }],
      [send, { nod: -4, brow: -4, ear: 5 }],
      [peck, { nod: 3 }],
      [beat(t, 0.6, 0.72), { eyes: 1, brow: -6, ear: 9, ask: -1 }],
      [touched, { ...beaming, nod: 3, dy: -2, pitch: 2, turn: 5, lean: 2, ear: 7 }],
      [touched, { yaw: 5, gazeX: 1.4, gazeY: -1.6 }],
      [held(t, 0.78, 0.83, 0.88, 0.94), { peek: 0.8 }],
      blinks(t, 0.03, 0.155, 0.54, 0.76)
    );
  },
  // One enormous eye looks for mistakes, and finds one.
  search(t) {
    const found = held(t, 0.42, 0.47, 0.56, 0.64);
    const aside = held(t, 0.6, 0.7, 0.84, 0.95);
    const scan = Math.sin(tau * 2.5 * clamp(t / 0.4)) * held(t, 0, 0.04, 0.36, 0.42);
    return posed(
      { found, aside },
      [1, { lean: 1.5, turn: 3, nod: 5, pitch: 3, gazeY: 0.4 }],
      [1 - found - aside, { peer: 0.6 }],
      [scan, { dx: 4, turn: 3, yaw: 3, gazeX: 1.1 }],
      [beat(t, 0.41, 0.52), { round: 0.7 }],
      [found, { lean: 1.5, turn: 3, nod: 5, pitch: 3, eyes: 1.2, brow: -7, ear: 9 }],
      [aside, { dx: 3, turn: -4, nod: -5, pitch: -2, yaw: 3, gazeX: 0.7, gazeY: 0.2 }],
      [aside, { brow: -5, smile: 1, jaw: 0.55, eyes: 0.4 }],
      [held(t, 0.7, 0.75, 0.82, 0.88), { peek: 0.9 }],
      blinks(t, 0.024, 0.2, 0.62, 0.95)
    );
  },
  // Asleep over his book. His breath lifts the page. His own nod wakes him: asleep? Who, me?
  doze(t) {
    const breath = 0.5 - 0.5 * swing(t, 2, 0.25);
    const jerk = held(t, 0.6, 0.622, 0.72, 0.86);
    const wide = held(t, 0.6, 0.622, 0.69, 0.77);
    const sink = ramp(t, 0.08, 0.59) * (1 - ramp(t, 0.6, 0.625));
    return posed(
      { breath, jerk, sink, hop: beat(t, 0.6, 0.67) },
      [1, { dy: 7, nod: 18, turn: 6, pitch: 7, ear: -14, brow: 2, gazeY: 0.3 }],
      [1, { drowse: 1, blink: 1 }],
      [breath * (1 - jerk), { dy: -5, nod: -4, beard: 4, jaw: 0.25 }],
      [sink, { nod: 15, turn: 9, lean: 2, pitch: 5, ear: -5 }],
      [jerk, { nod: -19, turn: -8, pitch: -8, ear: 21, brow: -7, blink: -0.5, round: 0.4 }],
      [wide, { blink: -0.5, eyes: 0.9, drowse: -1 }],
      [beat(t, 0.6, 0.67), { dy: -9 }],
      // He looks round, and then very busily into his book.
      [held(t, 0.62, 0.64, 0.7, 0.76) * swing(t, 8), { gazeX: 1.2 }],
      [held(t, 0.72, 0.76, 0.86, 0.9), { gazeY: 1 }]
    );
  },
  // Bravo! His hooves at his lapels, he rocks from foot to foot and laughs with his eyes shut. Once
  // a round he looks at the learner, tugs at the jacket, nods and chuckles: that was good.
  glad(t) {
    const rock = swing(t, 2);
    const look = held(t, 0.41, 0.47, 0.64, 0.7);
    const tug = held(t, 0.43, 0.49, 0.53, 0.63);
    const chuckle = held(t, 0.68, 0.74, 0.88, 0.96) * swing(t, 6) ** 2;
    return posed(
      { tug },
      [1, { dy: -6, nod: -9, pitch: -9, turn: -4, ear: 7, brow: -6 }],
      [1, { smile: 1, jaw: 1.35, beam: 1, blink: 1, peek: 0.3 }],
      [rock, { dx: 5, lean: 2.2, turn: 2.5, yaw: 2 }],
      [Math.max(0, rock) ** 2, { step: 0.13 }],
      [Math.max(0, -rock) ** 2, { kick: 0.13 }],
      [swing(t, 4, -0.25), { dy: 1.5 }],
      [look, { blink: -1, peek: 0.5, eyes: 0.6 }],
      [tug, { nod: -2, dy: -4, tieY: -3 }],
      [beat(t, 0.53, 0.65), { nod: 8, pitch: 4 }],
      [beat(t, 0.6, 0.72), { flick: 8 }],
      [chuckle, { jaw: -0.3, nod: 1.5, dy: 1 }]
    );
  },
  // Oh dear, oh dear. A finger at his lips, he slowly shakes his head, and even his bow tie hangs.
  // Then a look at the answers: ouch, that hurts him too.
  sorry(t) {
    const no = swing(t, 3) * held(t < 0.5 ? t + 1 : t, 0.64, 0.75, 1.24, 1.33);
    const answers = held(t, 0.3, 0.36, 0.59, 0.66);
    const ouch = held(t, 0.445, 0.475, 0.55, 0.585);
    // The app cuts to the first frame from "try_again", where he stands taller and just blinks. So a
    // round begins with shut eyes on top of a deep breath, and he sinks from there.
    const sigh = 1 - held(t, 0.015, 0.15, 0.84, 0.985);
    const shut = 1 - held(t, 0.025, 0.075, 0.95, 0.985);
    return posed(
      { shake: 8 * no },
      [1, { dx: -2, dy: 12, lean: -2, nod: 17, turn: 13, pitch: 11, yaw: -5, ear: -24, tie: 17 }],
      [1, { worry: 1, frown: 1, sad: 1, peek: 0.6 }],
      [sigh, { dy: -7, nod: -8, turn: -5, pitch: -3 }],
      [shut, { blink: 1 }],
      [no, { turn: 2, dx: 1.5 }],
      [no * no, { jaw: 0.3 }],
      [answers, { gazeX: 1.4, gazeY: 1.1, yaw: 11, turn: 3, peek: -0.5 }],
      [ouch, { wink: 1, worry: -0.1, brow: 4, nod: 4, dy: 2 }],
      blinks(t, 0.025, 0.24, 0.66)
    );
  },
};

/** The resting pose at the same phase, led over into the pose of an act by `on`. */
function engaged(act, t, gaze = { x: 0, y: 0 }, on = 1) {
  const rest = acting('rest', t, gaze);
  const goal = poses[act](t);
  const past = poses[act](t < 0.03 ? t + 0.97 : t - 0.03);
  // Hair, beard and ears are late: they still show how the head has moved a moment ago.
  const turned = goal.turn + goal.lean - past.turn - past.lean;
  const sunk = goal.nod + goal.dy - past.nod - past.dy;
  const awake = act !== 'doze';
  const breath = awake ? swing(t, 2) : 0;
  // His eyes are on his prop. Only for a part of the round they follow the learner's hand.
  const peek = awake ? Math.max(0.1, goal.peek) : 0;
  const look = {
    ...goal,
    dy: goal.dy - 1.6 * breath,
    nod: goal.nod - 1.4 * breath + 5 * peek * gaze.y,
    turn: goal.turn + 3 * peek * gaze.x,
    beard: goal.beard + 1.6 * breath - turned,
    mane: -0.4 * turned,
    tie: goal.tie - 0.8 * turned,
    curl: 0.4 * sunk - 0.8 * turned,
    ear: goal.ear + 0.9 * sunk,
    blink: clamp(goal.blink),
    yaw: mix(goal.yaw, 9 * gaze.x, peek) + goal.shake,
    gazeX: mix(goal.gazeX, 1.2 * gaze.x, peek) - goal.shake / 12,
    gazeY: mix(goal.gazeY, 1.1 * gaze.y, peek),
  };
  const s = { event: act, t, goal };
  for (const key in rest) s[key] ??= mix(rest[key], look[key], on);
  return s;
}

/** The shorter way round from one angle to another. */
const shortest = (angle) => ((((angle + 180) % 360) + 360) % 360) - 180;
const ray = ([x, y], angle, length) => [
  x + length * Math.cos(angle * rad),
  y + length * Math.sin(angle * rad),
];

/**
 * Bends an arm so that the hoof arrives at its goal. The elbow is at `joint`, or on the given
 * `side` of the way there (1 is clockwise). `palm` is where the hoof points. With `finger`, an
 * angle too, a stretched finger touches the goal with its tip.
 */
function reach(arm, goal, { joint, side, finger, palm = finger, opening = -0.35, point = 0 }) {
  const [upperArm, forearm] = [60, 88];
  const touches = finger !== undefined;
  const hand = touches ? space(goal, finger).map(-44, arm.near ? 14 : -14) : goal;
  const { angle, length } = span(arm.a, hand);
  const d = Math.max(forearm - upperArm + 1, Math.min(length, upperArm + forearm - 0.5));
  const bend = Math.acos((upperArm ** 2 + d ** 2 - forearm ** 2) / (2 * upperArm * d)) / rad;
  const e = joint ?? ray(arm.a, angle + (side ?? (arm.near ? 1 : -1)) * bend, upperArm);
  const twist = palm === undefined ? 0 : shortest(palm - span(e, hand).angle);
  return { ...arm, e, hand, opening, twist, point: touches ? 1 : point };
}

/** Swings an arm from one pose into another around its joints, so it keeps its length. */
function swung(from, to, k) {
  const bone = (a, b, c, d) => {
    const [x, y] = [span(a, b), span(c, d)];
    return [x.angle + shortest(y.angle - x.angle) * k, mix(x.length, y.length, k)];
  };
  const e = ray(to.a, ...bone(from.a, from.e, to.a, to.e));
  const hand = ray(e, ...bone(from.e, from.hand, to.e, to.hand));
  const both = (key) => mix(from[key] ?? 0, to[key], k);
  return { ...to, e, hand, opening: both('opening'), twist: both('twist'), point: both('point') };
}

/** Leads an arm or a point through some places. A step may begin before the last one is over. */
const way = (t, first, steps) =>
  steps.reduce(
    (now, [from, to, next]) => (now.e ? swung : lerp)(now, next, ramp(t, from, to)),
    first
  );

/** The free upper corner of the page in the book of the prop kit. */
function leafCorner(turn) {
  const fold = Math.PI * turn;
  const middle = fold - 0.55 * Math.sin(fold);
  return [-84 * Math.cos(middle), -88 - 84 * (0.3 + 0.4 * Math.sin(middle))];
}

/**
 * A brass ear trumpet, the pride of an old school. Its tip in the ear is 0 0 and it opens to the
 * left. `swell` from 0 to 1 widens the bell when a wave of sound goes in.
 */
function earTrumpet(swell) {
  const r = n(38 + 5 * swell);
  return (
    path(`M4 -7C-34 -8 -62 -11 -90 -${r}V${r}C-62 11 -34 8 4 7Z`, paint('kit-gold')) +
    ink('M-10 -2C-44 -3 -64 -8 -82 -28', '#fff3c4', 4) +
    oval(-90, 0, 14, r, '#7a4410') +
    path(`M-90 -${r}a14 ${r} 0 0 1 0 ${2 * r}Q-101 0 -90 -${r}Z`, '#b8761f') +
    hoop(-90, 0, 14, r, '#ffd978', 6) +
    oval(2, 0, 5, 8, '#f6dca6')
  );
}

/** Golden rays around a point where something has just fallen into place. k goes from 0 to 1. */
function spark(point, k) {
  if (k <= 0 || k >= 1) return '';
  const rays = [-150, -120, -90, -60, -30].map((angle) => {
    const from = ray(point, angle, 12 + 26 * ease(k));
    return 'M' + xy(from) + 'L' + xy(ray(from, angle, 14 - 13 * k));
  });
  return ink(rays.join(''), '#ffc94d', 9 * (1 - k ** 3));
}

/** A speech bubble that pops up around a point. Its tail is at the right for side 1, else left. */
function bubble([x, y], side, size, fill, art) {
  const cloud =
    'M-24 -28H24Q42 -28 42 -10V8Q42 26 24 26L38 42Q14 38 6 26H-24Q-42 26 -42 8V-10Q-42 -28 -24 -28Z';
  const drawn = group('scale(' + side + ' 1)', path(cloud, fill)) + art;
  // It never is as small as a speck of dust.
  return fade(3 * size, at([x, y], 0, group('scale(' + n(0.4 + 0.6 * size) + ')', drawn)));
}

/**
 * Headphones that come from behind his mane. The cups are spread wide on their way over the horns,
 * so nobody sees how the near one changes from the back of the head to its front.
 */
function headset(on) {
  const out = ramp(on, 0, 0.55);
  const place = (hidden, spread, worn) => lerp(lerp(hidden, spread, out), worn, ramp(on, 0.5, 1));
  const { behind, over } = phones.headphones(
    place([486, 700], [360, 694], [440, 690]),
    place([640, 700], [748, 682], [684, 676]),
    place([566, 610], [566, 515], [568, 545]),
    mix(30, 42, out)
  );
  return on < 0.5 ? { behind: behind + over, over: '' } : { behind, over };
}

/** The part of his face around a point, as it looks in a lens that is held there. */
function enlarged(s, head, point, tilt, zoom) {
  const [dx, dy] = offset(point, ...head.map(0, 0).map((v) => -v));
  const [c, k] = [Math.cos(head.angle * rad), Math.sin(head.angle * rad)];
  const middle = [-dx * c - dy * k, dx * k - dy * c];
  // Clip paths are drawn a second time and need names of their own.
  const face = (fur + features({ ...s, iris: 0.76 })).replace(/pr-(eye-[lr]|tongue)/g, 'pr-big-$1');
  const turn = 'rotate(' + n(head.angle - tilt) + ') scale(' + n(zoom) + ')';
  return group(turn + ' translate(' + xy(middle) + ')', face);
}

/** His magnifying glass. The eye lies over the tint of the glass, so its white stays white. */
function magnifier(eye) {
  const glass = '<g clip-path="' + paint('kit-lens') + '">' + eye + '</g>';
  const shine =
    ink('M-29 -14A32 32 0 0 1 -8 -30', '#ffffff', 7) +
    ink('M27 18A32 32 0 0 1 18 27', '#ffffff', 5);
  const seen = group('translate(0 ' + props.lens.y + ') scale(.96)', glass + shine);
  return props.magnifier() + (eye && seen);
}

// A scene returns both arms at their goals and draws what is between the forearms and the hooves
// (`art`), or everything in front of the body in an order of its own (`front`).
const scenes = {
  read({ s, t, suit, head, near, far, leaf, alone, joy }) {
    const book = space(suit.map(566, 920 + 3 * alone - 4 * joy), s.lean + 1 + 2 * alone);
    const holds = near(book.map(-86, -26), { palm: -8, point: 0.3, joint: [414, 852] });
    const off = near(suit.map(406, 920), { palm: 60, opening: 0 });
    const wet = near(head.map(577 + s.yaw, 754 + s.pitch), { finger: -48 });
    const pulled = Math.min(leaf, 0.6);
    const pulls = near(book.map(...leafCorner(pulled)), {
      finger: 8 - 40 * pulled,
      joint: [392 + 90 * pulled, 852 + 20 * pulled],
    });
    // The hoof is clear of the book when it changes from its cover to the side of the pages.
    const beyond = t > 0.438 && t < 0.848;
    return {
      left: way(t, holds, [
        [0.385, 0.455, off],
        [0.43, 0.52, wet],
        [0.6, 0.675, pulls],
        [0.765, 0.845, off],
        [0.835, 0.9, holds],
      ]),
      right: far(book.map(86, -26), { palm: 188, point: 0.3, joint: [702, 852] }),
      front: ({ left, right, carry }) =>
        fore(left) +
        fore(right) +
        (beyond ? hoof(left) : '') +
        carry(right, book.angle, [86, -26], props.book(leaf)) +
        hoof(right) +
        (beyond ? '' : hoof(left)),
    };
  },
  listen({ t, suit, head, near, far, on, swell }) {
    // One down, two in, three out, four up. The hoof springs back after every beat.
    const i = Math.floor(8 * t);
    const follow = (path) => mix(path[i % 8], path[(i + 1) % 8], ease(8 * t - i));
    const x = (0.7 + 0.3 * swell) * follow([0, 0, -0.3, -0.7, 0, 1, 0.6, 0.1]);
    const y = (0.7 + 0.3 * swell) * follow([-1, 1, 0, 0.8, -0.1, 0.7, -0.4, 0.5]);
    const heart = near(suit.map(536, 866 + 2 * y), { palm: -18, opening: 0 });
    const wide = near(suit.map(394 - 16 * x, 788 + 20 * y), {
      joint: [414, 862],
      palm: -100 - 16 * x,
      opening: 0.9,
    });
    return {
      // Both hooves put the headphones on before they conduct.
      left: near(head.map(404, 728), { side: -1, opening: 0.2 }),
      right: far(head.map(708, 716), { side: 1, opening: 0.2 }),
      then: {
        left: swung(heart, wide, swell),
        right: far(suit.map(708 + 28 * x, 788 - 18 * swell + 30 * y), {
          side: 1,
          palm: -66 + 18 * x - 10 * y,
          point: 0.25,
        }),
      },
      worn: headset(on),
      kit: phones,
      art: ({ right, carry }) =>
        fade(on, at([402, 682], 0, group('scale(.88)', phones.sound(t, -1)))) +
        carry(right, pointing(right) - 90, [-13, -90], phones.pencil()),
    };
  },
  build({ t, suit, near, far, lift, thud, taps, tug, crooked }) {
    const floor = 1004;
    // The letter in the middle turns around its right lower corner, the others make room for it.
    const block = space([598, floor - 70 * lift], 6 * crooked + 3 * lift * swing(t, 2), 46);
    const beside = (side) =>
      space([552 + side * (147 + 5 * thud), floor], 3 * side * thud, 46 * side);
    const holds = near(block.map(-44, -82), { palm: 10, point: 0.3 });
    const leans = near(suit.map(438, 884), { palm: 30, joint: [400, 838] });
    const holdsToo = far(block.map(50, -84), { palm: 170, point: 0.3 });
    const ready = far(suit.map(664, 880), { palm: 196, point: 1, joint: [712, 848] });
    const hits = far(block.map(44, -98), { finger: 172, joint: [712, 852] });
    const tie = far(suit.map(630 + 6 * tug, 852 - 7 * tug), { palm: 190, joint: [688, 868] });
    return {
      left: way(t, holds, [
        [0.27, 0.37, leans],
        [0.83, 0.9, holds],
      ]),
      right: way(t, holdsToo, [
        [0.27, 0.38, swung(ready, hits, taps)],
        [0.69, 0.75, tie],
        [0.83, 0.9, holdsToo],
      ]),
      art: ({ grown }) =>
        grown([451, floor], beside(-1).show(props.block('Ł', 1))) +
        grown([552, floor], block.show(props.block('A', 0))) +
        grown([653, floor], beside(1).show(props.block('D', 2))),
    };
  },
  match({ s, suit, near, far, on, gap, tilt, joy, shine }) {
    const y = 912 - 20 * joy;
    const coral = space(suit.map(514 - 40 * gap, y), s.lean - 10 * gap);
    const sky = space(suit.map(606 + 40 * gap, y), s.lean + 16 * tilt);
    return {
      left: near(coral.map(-40, -24), { palm: 6, point: 0.3, joint: [400, 850] }),
      right: far(sky.map(44, -20), { palm: 174, point: 0.3, joint: [712, 850] }),
      art: ({ left, right, carry }) =>
        fade(on, spark(suit.map(562, y - 94), shine)) +
        carry(left, coral.angle, [-40, -24], props.puzzle('left')) +
        carry(right, sky.angle, [44, -20], props.puzzle('right')),
    };
  },
  write({ s, t, suit, near, far, muse, stop, written, flip }) {
    const pad = space(suit.map(518, 952 + 3 * stop), s.lean - 6);
    const nib = props.nib(written);
    const start = [props.nib(0).x, props.nib(0).y];
    // The pencil pushes the full sheet over the rings and lands where the first line begins.
    const sheet = [46, -133 + 126 * Math.cos(Math.PI * Math.min(flip, 0.56))];
    const tip = way(
      t,
      [nib.x, nib.y - 16 * nib.lift],
      [
        [0.825, 0.865, sheet],
        [0.93, 1, start],
      ]
    );
    const writes = far(space(pad.map(...tip), 60).map(0, -52), { palm: 188 });
    const conducts = far(suit.map(712 + 24 * swing(t, 6), 786 - 16 * swing(t, 6, 0.25)), {
      side: 1,
      palm: -76 + 16 * swing(t, 6, -0.1),
    });
    const slope = mix(60, 14 + 24 * swing(t, 6, -0.1), muse);
    return {
      left: near(pad.map(-56, -34), { palm: -5, point: 0.3, joint: [404, 862] }),
      right: swung(writes, conducts, muse),
      front: ({ left, right, carry }) =>
        fore(left) +
        carry(left, pad.angle, [-56, -34], props.notebook(written, flip)) +
        hoof(left) +
        fore(right) +
        carry(right, slope, [0, -52], props.pencil()) +
        hoof(right),
    };
  },
  mic({ s, t, suit, head, near, far, give, wait, words }) {
    const mouth = space(head.map(616 + s.yaw, 800 + s.pitch), -30);
    const asks = far(mouth.map(0, 72), { palm: 190, joint: [694, 874] });
    const gives = far(suit.map(708 + 4 * wait, 842 - 4 * wait), { palm: 12, joint: [670, 876] });
    // One finger up while he speaks. The same hoof then opens: over to you.
    const finger = near(suit.map(408, 806 - 12 * words), {
      joint: [430, 884],
      palm: -84,
      point: 1,
    });
    const [x, y] = [396 + 9 * wait * swing(t, 5), 848 - 9 * wait * swing(t, 5, 0.25)];
    const invites = near(suit.map(x, y), { joint: [424, 888], palm: -150, opening: 0.95 });
    const nearer = group('scale(' + n(1 + 0.14 * give) + ')', props.microphone());
    return {
      left: swung(finger, invites, give),
      right: swung(asks, gives, give),
      art: ({ right, carry }) => carry(right, mix(-30, 18 + 4 * wait, give), [0, 0], nearer),
    };
  },
  hear({ t, suit, head, near, far, on, strain, nods }) {
    const horn = space(head.map(462, 664), -6 + 8 * strain);
    // The other hoof turns in the air: go on, go on.
    const [x, y] = [700 + 18 * swing(t, 3), 846 - 10 * nods + 16 * swing(t, 3, 0.25)];
    const palm = -20 + 20 * swing(t, 3, 0.1);
    return {
      left: near(horn.map(-30, 6), { palm: -74, side: -1 }),
      right: far(suit.map(x, y), { palm, opening: 0.7, joint: [672, 884] }),
      art: ({ left, carry }) =>
        carry(left, horn.angle, [-30, 6], earTrumpet(0.5 + 0.5 * swing(t, 3))) +
        fade(
          ramp(on, 0.5, 1),
          at(horn.map(-100, 0), 0, group('scale(.55)', props.waves(1 - t, -1)))
        ),
    };
  },
  think({ s, t, suit, head, near, far, on, count, dot, tap }) {
    const chin = head.map(590 + s.yaw - 5 * tap, 754 + s.pitch + 9 * tap);
    const points = suit.map(722 + 28 * dot, 776 - 46 * count);
    return {
      left: near(chin, { finger: -56 }),
      right: far(points, { side: 1, palm: -58 + 16 * dot - 18 * count, point: 1 }),
      behind: fade(on, at([676, 650], 0, props.thought(t))),
    };
  },
  card({ s, t, suit, near, far, side, taps }) {
    const flourish = Math.sin(Math.PI * (side % 1));
    const card = space(suit.map(720, 832 - 16 * flourish), s.lean + 5 + 2 * taps - 10 * flourish);
    const tip = space(card.map(-40 + 18 * taps, -40 - 6 * taps), -22);
    const points = near(tip.map(-92, 0), { palm: -22 });
    // Tick, tock, says the pencil while he waits.
    const waits = near(suit.map(412, 808), { joint: [432, 884], palm: -88 + 11 * swing(t, 9) });
    const cheers = near(suit.map(390 + 7 * swing(t, 5), 804 + 7 * swing(t, 5, 0.25)), {
      joint: [424, 880],
      palm: -110 - 9 * swing(t, 5),
    });
    const left = way(t, points, [
      [0.21, 0.31, waits],
      [0.46, 0.56, cheers],
      [0.8, 0.94, points],
    ]);
    return {
      left,
      // The card is taken out low down, or it would sweep across his face.
      right: far(suit.map(706, 904), { side: 1, palm: -30, point: 0.4 }),
      then: { left, right: far(card.map(-4, 6), { side: 1, palm: -80, point: 0.4 }) },
      art: ({ left, right, carry }) =>
        carry(right, card.angle, [-4, 6], props.card(side, 'sun')) +
        carry(left, pointing(left) - 90, [0, -92], props.pencil()),
    };
  },
  chat({ s, suit, near, far, on, letters, send, peck, touched, asks, answer, buzz }) {
    const phone = space(suit.map(514, 906 - 6 * touched), s.lean - 4 + 4 * buzz);
    // The finger comes round the edge of the phone to its screen, which is on his side.
    const hovers = far(suit.map(660, 842), { palm: 204, point: 1, joint: [692, 878] });
    const lifts = far(suit.map(714, 792), { side: 1, palm: -78, point: 1 });
    const types = far(phone.map(12, -44), { finger: 182, joint: [658, 888] });
    const heart = far(suit.map(606, 874), { palm: 186, opening: 0, joint: [684, 872] });
    const dots = letters.map((k, i) => (k > 0 ? dot(24 * i - 24, -1, 8 * k, '#fffaf0') : ''));
    const above = suit.map(361, 752 - 80 * asks.gone);
    const question = bubble(above, 1, asks.size, paint('kit-sky'), dots.join(''));
    const star = pentagram(0, 0, 21, '#ffd257');
    return {
      left: near(phone.map(-26, 20), { palm: -14, point: 0.3 }),
      right: swung(swung(swung(hovers, lifts, send), types, peck), heart, touched),
      front: ({ left, right, carry }) =>
        fore(left) +
        fore(right) +
        hoof(right) +
        carry(left, phone.angle, [-26, 20], props.phone(0)) +
        hoof(left) +
        fade(on * (1 - asks.gone), question) +
        fade(on, bubble(suit.map(742, 742), -1, answer, paint('tie'), star)),
    };
  },
  search({ s, suit, head, near, far, found, aside }) {
    // A little beside the eye, so that the ring leaves the mouth free.
    const glass = offset(head.map(544 + s.yaw, 682 + s.pitch), -7, -3);
    const looks = near(space(glass, 14).map(0, -props.lens.y), { palm: -20 });
    const shows = near(suit.map(394, 826), { joint: [424, 886], palm: -64 });
    const akimbo = far(suit.map(660, 896), { joint: [706, 858], opening: 0 });
    const aha = far(suit.map(712, 782), { side: 1, palm: -72, point: 1 });
    const tilt = mix(14, -12, aside);
    return {
      left: swung(looks, shows, aside),
      right: swung(akimbo, aha, aside),
      art: ({ left, carry, size }) => {
        const lens = space(left.hand, tilt).map(0, props.lens.y * size);
        const big = enlarged(s, head, offset(lens, 7, 3), tilt, 1.95 + 0.3 * found);
        return carry(left, tilt, [0, 0], magnifier(fade(1 - ramp(aside, 0.1, 0.5), big)));
      },
    };
  },
  doze({ s, t, suit, near, far, on, breath, jerk, sink, hop }) {
    const book = space(suit.map(566, 932 + 6 * sink - 5 * hop), s.lean + 1 + 7 * sink);
    const page = props.book(0.3 * breath * (1 - jerk));
    return {
      left: near(book.map(-86, -26), { palm: -8, point: 0.3, joint: [414, 862] }),
      right: far(book.map(86, -26), { palm: 188, point: 0.3, joint: [702, 860] }),
      behind: fade(on * (1 - jerk), at(suit.map(734, 690), -18, props.sleep(t))),
      art: ({ right, carry }) => carry(right, book.angle, [86, -26], page),
    };
  },
  glad({ suit, near, far, on, tug }) {
    // Each fist holds an edge of the jacket and pulls it off the shirt.
    const edge = (x, fill) => {
      const out = 'Q' + xy([x, 814]) + ' ' + xy([x, 838]) + 'Q' + xy([x, 864]) + ' 554 908';
      return path('M536 806' + out + 'Q536 880 522 822Z', fill);
    };
    const lapel = edge(556 - 7 * tug, '#66733f') + edge(549 - 7 * tug, '#535f36');
    const lapels = lapel + group('translate(1182 0) scale(-1 1)', lapel);
    // With the tug his elbows go up like the wings of a proud rooster.
    const elbow = (low, high) => lerp(low, high, tug);
    return {
      left: near(suit.map(508, 834 - 6 * tug), {
        palm: -14,
        joint: elbow([398, 864], [390, 836]),
        opening: 0,
      }),
      right: far(suit.map(662, 830 - 6 * tug), {
        palm: 194,
        joint: elbow([724, 860], [732, 832]),
        opening: 0,
      }),
      art: () => fade(ramp(on, 0.4, 1), suit.show(lapels)),
    };
  },
  sorry({ s, suit, head, near, far, on }) {
    const [lip, finger] = [[592 + s.yaw, 758 + s.pitch], -58];
    // A brown hoof on a brown beard: the shade it throws there and the light on its edge lift it off.
    const fist = space(lip, finger - head.angle);
    const [x, y] = offset(fist.map(-44, 14), 6, 5);
    const cast = oval(2, 1, 27, 31, '#3d1505') + ink('M4 -13L38 -14', '#3d1505', 27);
    const shade = mask('beard', beard, at([x, y], fist.angle, cast));
    const edge = ({ hand, e, ...arm }) => {
      const here = hoof({ ...arm, hand: [0, 0], e: offset(e, -hand[0], -hand[1]) });
      const light = here.replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#c06a30"');
      return at(hand, 0, group('scale(1.09)', light));
    };
    return {
      left: near(head.map(...lip), { finger }),
      right: far(suit.map(650, 930), { palm: 92, joint: [674, 868], opening: 0 }),
      front: ({ left, right }) =>
        fade(0.5 * ramp(on, 0.7, 1), head.show(shade)) +
        fore(left) +
        fore(right) +
        fade(ramp(on, 0.7, 1), edge(left)) +
        hoof(left) +
        hoof(right),
    };
  },
};

function busy(act, p) {
  const { s, suit, on } = p;
  const limb = (arm) => (goal, options) =>
    reach(arm, goal, { ...options, joint: options.joint && suit.map(...options.joint) });
  const hooves = { near: limb(p.left), far: limb(p.right) };
  const scene = scenes[act]({ ...p, ...s.goal, t: s.t, ...hooves });
  // A hoof that has something to put on or to steer past his face gets to its goal in two steps.
  const settle = (side) =>
    scene.then
      ? swung(swung(p[side], scene[side], ramp(on, 0, 0.55)), scene.then[side], ramp(on, 0.5, 1))
      : swung(p[side], scene[side], on);
  const [left, right] = [settle('left'), settle('right')];
  // Props grow a little while he takes them out: from the hoof that holds them, or from the floor.
  const size = n(mix(0.35, 1, ease(on / 0.8)));
  const taken = (place, angle, [x, y], art) => {
    const grown = group('scale(' + size + ') translate(' + xy([-x, -y]) + ')', art);
    return fade(on * 8, at(place, angle, grown));
  };
  const hands = {
    ...{ left, right, size },
    carry: ({ hand }, angle, grip, art) => taken(hand, angle, grip, art),
    grown: (foot, art) => taken(foot, 0, foot, art),
  };
  const { behind = '', worn, kit = props, art = () => '' } = scene;
  const figure = feet(p) + upper(right) + upper(left) + jacket(p) + p.head.show(head(s, worn));
  const front =
    scene.front?.(hands) ?? fore(left) + fore(right) + art(hands) + hoof(left) + hoof(right);
  return defs + kit.defs + group('translate(-302 -482)', behind + figure + front);
}

/** A single looping performance with no scene background or floor. */
export function profesor(event, t, take, gaze, on = 1) {
  const p = layout(event, t, gaze, on);
  if (goesRound(event) && on > 0) return busy(event, { ...p, on });
  const { s, left, right, book } = p;
  const figure = feet(p) + upper(right) + upper(left) + jacket(p) + p.head.show(head(s));
  const arms = fore(left, book) + fore(right, book);
  const hands = book ? volume(p) + grip(left, book) + grip(right, book) : hoof(left) + hoof(right);
  return defs + group('translate(-302 -482)', figure + arms + hands);
}
