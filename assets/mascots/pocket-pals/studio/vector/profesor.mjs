// Profesor Żubrowski. Coordinates follow the selected Pocket Pals drawing.
// A shadowless 500 × 540 stage starts at (302, 482), with hooves at y=988.
import { isPresence, presence } from './presence.mjs';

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
    gazeX: 0,
    gazeY: 0,
    brow: 0,
    ask: 0,
    smile: 0,
    jaw: 0,
    round: 0,
    worry: 0,
    frown: 0,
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
  const side = near ? -1 : 1;
  const closed = Math.max(s.blink, near ? s.wink : 0);
  const x = near ? 544 - 4 * s.worry : 628 + 8 * s.worry,
    y = near ? 682 - 6 * s.worry : 673 - 10 * s.worry;
  const w = (near ? 17.5 : 12.5) + 3 * s.worry + 2 * s.eyes;
  const a = 17 + 4 * s.worry + 2 * s.eyes;
  const top = mix(-1.32 * a, -10 + 18 * s.worry, closed);
  const bottom = mix(1.34 * a, -10 + 18 * s.worry, closed);
  const edge = 3 * closed;
  const d =
    'M' +
    n(-w) +
    ' ' +
    n(edge) +
    ' C' +
    n(-w) +
    ' ' +
    n(top) +
    ' ' +
    n(w) +
    ' ' +
    n(top) +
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
    oval(irisX, irisY, w * 0.88 + 1, a * 1.03, paint('eyes')) +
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
            n(top) +
            ' ' +
            n(w) +
            ' ' +
            n(top) +
            ' ' +
            n(w) +
            ' ' +
            n(edge),
          '#3a1609',
          1.8 + 3.1 * closed
        )
    ) + brow
  );
}

function muzzle(s) {
  const f = s.frown,
    o = s.round;
  // A single mouth shape changes curvature rather than fading between
  // a smile, gasp and frown. Each point of the upper lip has a matching
  // lower point, so opening the mouth never leaves a stray lip.
  const lips = (smile, concern, gasp) => lerp(lerp(smile, concern, f), gasp, o);
  const a = lips([566, 728 - 6 * s.smile], [567, 746], [593, 742]);
  const b = lips([578, 744 + 3 * s.smile], [575, 729], [593, 733]);
  const c = lips([598, 746 + 2 * s.smile], [589, 725], [599, 730]);
  const d = lips([615, 735 + 2 * s.smile], [605, 725], [605, 730]);
  const e = lips([625, 739 + 3 * s.smile], [621, 725], [612, 730]);
  const g = lips([637, 736 + 2 * s.smile], [635, 730], [618, 735]);
  const j = lips([641, 724 - 5 * s.smile], [641, 743], [618, 742]);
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
  const unhappy = fade(
    f + o,
    path('M562 724 Q565 699 598 698 C640 694 653 716 646 740 C639 762 585 771 567 750Z', '#e6823e')
  );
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
    fade(f, ink('M596 744Q604 739 614 743', '#bd5527', 2.6))
  );
}

function head(s) {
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
    path(
      'M484 660 C424 691 415 753 452 738 C446 767 465 776 477 759 Q489 790 509 782 C514 809 547 798 550 784 Q566 822 584 803 Q599 842 619 814 C640 826 661 806 649 769 C678 765 665 726 655 716 Q684 755 700 727 C716 696 663 660 639 648Z',
      paint('collar')
    ) +
      path(
        'M478 753 Q491 794 507 771 Q521 802 549 788 Q530 823 508 787 Q493 798 478 753Z',
        '#713011'
      )
  );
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
  const cheek = at(
    [s.yaw, s.pitch],
    0,
    oval(519, 711, 17.8, 12.6, paint('blush')) +
      oval(653, 694, 11.8, 10.8, paint('blush')) +
      eye(s, true) +
      eye(s, false) +
      muzzle(s)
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
  return mane + earL + earR + horns + sideFur + fur + horn + forelock + cheek;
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
function jacket({ suit, tie }) {
  return (
    suit.show(
      path(
        'M429 924 Q413 823 472 781 Q572 746 640 791 Q681 861 662 930 Q642 942 618 942 L559 942 Q519 954 462 938Z',
        '#2e351e',
        'opacity=".32"'
      ) +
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
        path('M643 792 Q664 812 673 840 L647 849 L651 870 L630 878 L632 803Z', '#29311b') +
        path('M638 801 L652 802 L663 821 L649 832 L659 849 L628 869Z', '#49532d') +
        path('M644 892 Q656 915 665 914 L666 883Z', '#222614')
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

function layout(event, t, gaze) {
  const s = acting(event, t, gaze);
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

function hoof({ e, hand, near, opening: o }) {
  const { angle } = span(e, hand);
  const finger = 23 + 12 * o;
  return at(
    hand,
    angle,
    group(
      'scale(1 ' + (near ? 1 : -1) + ')',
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
/** A single looping performance with no scene background or floor. */
export function profesor(event, t, take, gaze) {
  const p = layout(event, t, gaze);
  const { s, left, right, book } = p;
  const figure = feet(p) + upper(right) + upper(left) + jacket(p) + p.head.show(head(s));
  const arms = fore(left, book) + fore(right, book);
  const hands = book ? volume(p) + grip(left, book) + grip(right, book) : hoof(left) + hoof(right);
  return defs + group('translate(-302 -482)', figure + arms + hands);
}
