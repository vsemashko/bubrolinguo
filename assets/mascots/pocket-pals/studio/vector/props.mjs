// What the seven characters read, hold, wear and dream of while the learner works on an exercise.
// Every character makes a kit of its own. Its prefix starts each paint id, because pose() rewrites
// that prefix to keep ids apart on a page. A held prop stands upright with its grip at 0 0, so it
// only has to be moved to the paw and turned there. Distances are stage pixels.

const tau = 2 * Math.PI;
const cream = '#fff1d2';
const navy = '#2b2f45';
const n = (v) => Math.round(v * 100) / 100;
const xy = (x, y) => n(x) + ' ' + n(y);
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => clamp(v) ** 2 * (3 - 2 * clamp(v));
/** The phase within a round. It counts whole millionths, so 1.3 is exactly 0.3 again. */
const within = (phase) => (((Math.round(phase * 1e6) % 1e6) + 1e6) % 1e6) / 1e6;

const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, rx, ry, fill) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => oval(x, y, r, r, fill);
const box = (x, y, w, h, r, fill) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${fill}"/>`;
const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
const at = (x, y, art, angle = 0, scale = 1) =>
  group(`translate(${xy(x, y)}) rotate(${n(angle)}) scale(${n(scale)})`, art);
// Nothing is left of an invisible part, so a drifting note can start again without a jump.
const fade = (v, art) => (v < 0.02 ? '' : `<g opacity="${n(clamp(v))}">${art}</g>`);

const channels = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
/** Mixes two colours written as #rrggbb. */
function blend(a, b, t) {
  const to = channels(b);
  const mixed = channels(a).map((v, i) => Math.round(mix(v, to[i], t)));
  return '#' + mixed.map((v) => v.toString(16).padStart(2, '0')).join('');
}
const light = (color, t) => blend(color, '#ffffff', t);
const dark = (color, t) => blend(color, '#2a0c12', t);
/** The ink for a coloured ground: the given bright one, or navy when the ground is pale. */
function inkOn(color, bright) {
  const [r, g, b] = channels(color);
  return 0.3 * r + 0.59 * g + 0.11 * b > 165 ? navy : bright;
}

const slanted = {
  page: ['#fff9ea', '#fff1d2', '#efd09a'],
  leaf: ['#fffdf6', '#f3d7a4'],
  news: ['#fdfbf4', '#eae2d1'],
  newsFar: ['#f4eddf', '#d9cdb6'],
  coral: ['#f57f66', '#e7553e', '#cc4030'],
  gold: ['#ffdf86', '#efb33d', '#cf8a22'],
  sky: ['#a4d4f7', '#74b6ea', '#4f93cd'],
  cloud: ['#eef7fd', '#cfe6f7', '#a9cfec'],
  dream: ['#93bdf0', '#5179c6'],
};
// Round things are lit from the left, so their light runs across.
const across = {
  steel: ['#a5afba', '#f4f6f5', '#c4ccd2', '#8792a0'],
  grip: ['#4b5170', '#5b6283', '#2b2f45', '#1f2234'],
  wood: ['#a45f2b', '#d8935a', '#b06a35', '#7f431b'],
  pencil: ['#ffe28a', '#ffd257', '#efb33d', '#d18f24'],
};

function paints(prefix, accent) {
  const dye = (kind, id, colors, way = '') =>
    `<${kind}Gradient id="${prefix}kit-${id}"${way}>` +
    colors
      .map((c, i) => `<stop offset="${n(i / (colors.length - 1))}" stop-color="${c}"/>`)
      .join('') +
    `</${kind}Gradient>`;
  const all = (table, way) =>
    Object.entries(table).map(([id, colors]) => dye('linear', id, colors, way));
  const own = {
    accent: [light(accent, 0.2), accent, dark(accent, 0.16)],
    shade: [dark(accent, 0.26), dark(accent, 0.42)],
  };
  return [
    '<defs>',
    ...all({ ...own, ...slanted }, ' x1=".2" y1="0" x2=".5" y2="1"'),
    ...all(across),
    dye(
      'linear',
      'glass',
      ['#a6dcfb80', '#d9f2ff1a', '#a6dcfb4d'],
      ' x1=".1" y1=".1" x2=".9" y2=".9"'
    ),
    dye('radial', 'halo', ['#c9ecfff2', '#9fd8fb99', '#83bfeb00']),
    `<clipPath id="${prefix}kit-lens"><circle r="${lens.r}"/></clipPath>`,
    '</defs>',
  ].join('');
}

// Capitals drawn with one thick line, 56 px high around 0 0. A font would look different on every
// device, and the picture must not wait for one.
const letters = {
  A: 'M-20 28L0-28L20 28M-12 10H12',
  B: 'M-16-1H3A13.5 13.5 0 0 0 3-28H-16V28H5A14.5 14.5 0 0 0 5-1',
  C: 'M19-17A24 28 0 1 0 19 17',
  D: 'M-17-28V28H-5A25 28 0 0 0-5-28Z',
  E: 'M16-28H-14V28H16M-14 0H11',
  F: 'M16-28H-14V28M-14 1H10',
  G: 'M19-17A24 28 0 1 0 22 11V3H6',
  H: 'M-18-28V28M18-28V28M-18 0H18',
  I: 'M0-28V28',
  J: 'M12-28V11A15 17 0 0 1-17 15',
  K: 'M-16-28V28M17-28L-16 6M-4-5L18 28',
  L: 'M-14-28V28H17',
  Ł: 'M-12-28V28H19M-24 9L6-10',
  M: 'M-23 28V-28L0 8L23-28V28',
  N: 'M-18 28V-28L18 28V-28',
  O: 'M0-28A24 28 0 1 1 0 28A24 28 0 1 1 0-28Z',
  P: 'M-15 28V-28H3A15.5 15.5 0 0 1 3 3H-15',
  R: 'M-15 28V-28H3A15 15 0 0 1 3 2H-15M3 2L18 28',
  S: 'M17-19C10-32-17-31-17-14C-17 4 18-4 18 14C18 32-13 32-19 18',
  T: 'M-20-28H20M0-28V28',
  U: 'M-18-28V9A18 19 0 0 0 18 9V-28',
  W: 'M-27-28L-14 28L0-12L14 28L27-28',
  Y: 'M-19-28L0 1L19-28M0 1V28',
  Z: 'M-18-28H18L-18 28H18',
  '?': 'M-16-15C-15-33 17-34 17-13C17 2 0-1 0 13M0 28V28.1',
  '!': 'M0-28V9M0 28V28.1',
};
// The marks of the Polish letters. A letter shrinks and moves to make room for its mark.
const acute = { mark: 'M-3-42L8-53', width: 13, size: 0.8, drop: 10 };
const above = { mark: 'M0-48V-48.1', width: 16, size: 0.8, drop: 10 };
const tail = { mark: 'M18 30C6 39 9 51 22 47', width: 8, size: 0.84, drop: -6 };
const marked = {
  Ą: ['A', tail],
  Ć: ['C', acute],
  Ę: ['E', tail],
  Ń: ['N', acute],
  Ó: ['O', acute],
  Ś: ['S', acute],
  Ź: ['Z', acute],
  Ż: ['Z', above],
};

/** One capital around x y. */
function capital(letter, x, y, color, scale = 1) {
  const [base, extra] = marked[letter] ?? [letter];
  if (!letters[base]) throw Error('The prop kit has no letter ' + letter);
  const { mark, width, size, drop } = extra ?? { size: 1, drop: 0 };
  const drawn = line(letters[base], color, 13) + (mark ? line(mark, color, width) : '');
  return at(x, y + drop * scale, drawn, 0, size * scale);
}

// A sheet on its way to the other half. The learner faces the reader, so what goes from right to
// left for the reader goes from left to right here.
function sheet(turn, { width, foot, climb }, fill, edge) {
  if (turn <= 0 || turn >= 1) return '';
  const fold = Math.PI * turn;
  // The free edge trails behind, so the paper stays curved and is seen even when it stands up.
  const trail = fold - 1.1 * Math.sin(fold);
  const go = (angle, length, rise) => [
    -length * Math.cos(angle),
    -length * (rise + 0.4 * Math.sin(angle)),
  ];
  const [x, y] = go((fold + trail) / 2, width, climb);
  const [a, b] = go(fold, width / 3, 3.6 * climb);
  const [c, d] = go(trail, width / 3, -0.8 * climb);
  const top = `M0 ${foot}C${xy(a, foot + b)} ${xy(x - c, foot + y - d)} ${xy(x, foot + y)}`;
  return path(`${top}V${foot + 30}H0Z`, fill) + line(top, edge, 3);
}

function star(x, y, r, fill) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const far = r * (i % 2 ? 0.52 : 1);
    return xy(x + far * Math.sin((i * tau) / 10), y - far * Math.cos((i * tau) / 10));
  });
  return `<path d="M${points.join('L')}Z" fill="${fill}" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/>`;
}

function book(paint, turn, gilt) {
  const both = (art) => art + group('scale(-1 1)', art);
  const edge = '#dcb477';
  const pages =
    path('M0-88C18-114 54-122 82-115Q87-114 87-108V-60H0Z', paint('page')) +
    line('M5-92C24-109 56-114 84-107', edge, 2);
  const cover =
    path('M0-84C22-96 56-102 80-102Q92-102 92-90V-12Q92-1 81-1C56 0 22 4 0 14Z', paint('accent')) +
    line('M16-74C34-82 56-86 78-86V-17C56-16 34-12 16-5Z', gilt, 3);
  return (
    path('M20 0H36V38L28 30L20 38Z', paint('gold')) +
    both(pages) +
    sheet(turn, { width: 84, foot: -88, climb: 0.3 }, paint('leaf'), edge) +
    both(cover) +
    star(48, -50, 16, gilt) +
    path('M-9-88Q0-82 9-88V10Q0 18-9 10Z', paint('shade')) +
    line('M-7-70Q0-65 7-70M-7-6Q0-1 7-6', gilt, 4)
  );
}

const type = { bold: '#453d4a', fine: '#a89c88' };

function frontPage(paint) {
  return (
    path('M0-113H88Q95-113 94-106L92-2Q92 4 86 4H0Z', paint('news')) +
    box(10, -103, 74, 17, 3, type.bold) +
    box(10, -77, 40, 42, 4, paint('sky')) +
    path('M10-46L24-60L34-50L40-55L50-46V-39Q50-35 46-35H14Q10-35 10-39Z', '#3f8a5f') +
    line('M60-73H82M60-61H82M60-49H82M60-38H76M13-21H82', type.fine, 5)
  );
}

/** The back page. Its corner has flopped over, which no book does. */
function backPage(paint) {
  return (
    path('M0-113H54L94-76L92-2Q92 4 86 4H0Z', paint('newsFar')) +
    path('M55-108L92-72Q74-73 57-68Q59-90 55-108Z', '#2a0c1230') +
    path('M54-113L94-76Q74-79 58-76Q61-94 54-113Z', '#fffdf6') +
    line('M13-98H42', type.bold, 9) +
    box(54, -62, 32, 40, 4, paint('accent')) +
    line('M12-82H40M12-70H46M12-58H36M12-46H46M12-34H40M13-21H44', type.fine, 5)
  );
}

function newspaper(paint, turn) {
  // Both halves are drawn flat and then lean back from the fold.
  const half = (side, art) => group(`matrix(${side} -.15 0 1 0 0)`, art);
  const inside =
    path('M0-121H90V-60H0Z', '#c9bb9b') +
    path('M0-117H90V-60H0Z', paint('newsFar')) +
    line('M64-105H82M74-94H82', type.fine, 5);
  return (
    half(1, inside) +
    half(-1, inside) +
    sheet(turn, { width: 90, foot: -114, climb: 0.15 }, paint('leaf'), '#cdbf9f') +
    half(1, frontPage(paint)) +
    half(-1, backPage(paint)) +
    line('M0-111V3', '#b9a988', 3)
  );
}

const point = (p) => (Array.isArray(p) ? p : [p.x, p.y]);

function headphones(paint, near, far, top, r) {
  const [ear, other, crown] = [near, far, top].map(point);
  // In the frame of the head the near ear is 0 0 and the far ear lies straight to the right.
  const side = other[0] < ear[0] ? -1 : 1;
  const [dx, dy] = [side * (other[0] - ear[0]), other[1] - ear[1]];
  const [u, v] = [side * (crown[0] - ear[0]), crown[1] - ear[1]];
  const wide = Math.hypot(dx, dy);
  const [x, y] = [(u * dx + v * dy) / wide, (v * dx - u * dy) / wide];
  const angle = (Math.atan2(dy, dx) * 360) / tau;
  const frame = (art) =>
    group(`translate(${xy(...ear)}) scale(${side} 1) rotate(${n(angle)})`, art);
  // From an ear the band rises like a quarter of an oval, then it lies flat on the crown.
  const low = -0.5 * r;
  const rise = mix(low, y, 0.55);
  const band = `M0 ${n(low)}C${xy(0, rise)} ${xy(0.45 * x, y)} ${xy(x, y)}C${xy(mix(x, wide, 0.55), y)} ${xy(wide, rise)} ${xy(wide, low)}`;
  const cup = (place, art) => at(place, 0, art, 0, r / 40);
  return {
    behind: frame(
      cup(wide, box(-20, -34, 26, 68, 13, paint('grip')) + oval(8, 0, 20, 38, paint('shade')))
    ),
    over: frame(
      line(band, paint('shade'), r * 0.5) +
        at(0, -0.07 * r, line(band, paint('accent'), r * 0.4)) +
        cup(
          0,
          oval(8, 0, 34, 42, paint('grip')) +
            oval(-2, 0, 34, 40, paint('accent')) +
            oval(-5, 0, 19, 24, paint('shade')) +
            line('M-28-10Q-24-26-11-31', cream, 5)
        )
    ),
  };
}

// The toy colours: the faces of a block that catch more and less light, and its letter.
const toys = [
  { id: 'coral', top: '#fba78f', side: '#b2392a', color: cream },
  { id: 'gold', top: '#ffe59a', side: '#bd7b1c', color: '#7a3410' },
  { id: 'sky', top: '#bfe2fa', side: '#3f7cb4', color: '#fffaf0' },
];

function block(paint, letter, tone) {
  const { id, top, side, color } = toys[tone];
  return (
    path('M40.7-86.7l14-14A18 18 0 0 1 60-88V-32A18 18 0 0 1 54.7-19.3L40.7-5.3Z', side) +
    path('M-40.7-86.7l14-14A18 18 0 0 1-14-106H42A18 18 0 0 1 54.7-100.7L40.7-86.7Z', top) +
    box(-46, -92, 92, 92, 18, paint(id)) +
    line('M-39-72Q-38-84-26-85', '#fffaf0', 4.5) +
    capital(letter, 0, -45, color)
  );
}

// Which side of a piece has a knob (1) or a hole (-1), clockwise from the top.
const jigsaw = { left: [1, 1, 0, -1], right: [-1, 1, 0, -1] };
const sides = [
  (s, out) => [s - 46, -92 - out],
  (s, out) => [46 + out, s - 92],
  (s, out) => [46 - s, out],
  (s, out) => [-46 - out, -s],
];

/** The outline of a piece. A knob and a hole are the same curve, so two pieces fit exactly. */
function outline(bumps) {
  const edge = (bump, i) => {
    const p = (s, out) => xy(...sides[i](s, out));
    const q = (s, out) => p(s, out * bump);
    const sweep = bump > 0 ? 1 : 0;
    const knob = `L${q(29, 0)}C${q(37, 0)} ${q(41, 2.5)} ${q(37, 5.5)}A15 15 0 1 ${sweep} ${q(55, 5.5)}C${q(51, 2.5)} ${q(55, 0)} ${q(63, 0)}`;
    return `${bump ? knob : ''}L${p(82, 0)}Q${p(92, 0)} ${p(92, -10)}`;
  };
  return 'M-36-92' + bumps.map(edge).join('') + 'Z';
}

function puzzle(paint, side, tone) {
  return (
    path(outline(jigsaw[side]), paint(toys[tone].id)) +
    path('M-46-16V-10Q-46 0-36 0H36Q46 0 46-10V-16Q46-8 36-8H-36Q-46-8-46-16Z', '#2a0c1238') +
    line('M-37-70Q-36-83-24-84', '#fffaf0', 4.5)
  );
}

// Handwriting, stroke by stroke: how high it goes above the row or below it. 0 is a gap.
const hand = [
  [12, -5, 8, -5, 14, 0, 9, -5],
  [8, -5, 13, 0, 9, -5, 13, -5],
  [13, -5, 0, 9, -5],
];
const step = 9.5;
const margin = -38;
const rowY = (row) => -97 + 30 * row;
/** The height of a stroke after a part of it. */
const arc = (height, part) => 4 * height * part * (1 - part);

/** How far the text is: the row, its strokes, and the way back to the start of the next one. */
function progress(written) {
  const way = 2.5;
  const last = hand.length - 1;
  let left = clamp(written) * (hand.flat().length + way * last);
  let row = 0;
  while (row < last && left >= hand[row].length + way) left -= hand[row++].length + way;
  const strokes = Math.min(left, hand[row].length);
  return { row, strokes, back: (left - strokes) / way };
}

function nib(written) {
  const { row, strokes, back } = progress(written);
  const i = Math.min(Math.floor(strokes), hand[row].length - 1);
  const height = hand[row][i];
  const go = ease(back);
  return {
    x: n(mix(margin + step * strokes, margin, go)),
    y: n(mix(rowY(row) - arc(height, strokes - i), rowY(row + 1), go)),
    lift: n(height ? Math.sin(Math.PI * back) : arc(0.5, strokes - i)),
  };
}

/** The text so far. Its last stroke is cut exactly where the pencil is. */
function script(written) {
  const { row, strokes } = progress(written);
  const stroke = (height, part) =>
    height
      ? `q${xy((step * part) / 2, -2 * height * part)} ${xy(step * part, -arc(height, part))}`
      : `m${n(step * part)} 0`;
  return hand
    .slice(0, row + 1)
    .map((heights, r) => {
      const drawn = r < row ? heights.length : strokes;
      const done = heights.slice(0, Math.ceil(drawn));
      return (
        `M${margin} ${rowY(r)}` + done.map((h, i) => stroke(h, Math.min(1, drawn - i))).join('')
      );
    })
    .join('');
}

function notebook(paint, written, flip) {
  const ruled = hand.map((_, row) => `M-42 ${rowY(row) + 9}H42`).join('');
  const blank = box(-50, -130, 100, 126, 8, paint('page')) + line(ruled, '#a9cfec', 2.5);
  const used = blank + (written > 0 ? line(script(written), navy, 5) : '');
  // The used sheet lifts towards the learner, goes over the rings and drops behind the pad.
  const up = Math.cos(Math.PI * clamp(flip));
  const over = up < 0 ? 58 * Math.sin(Math.PI * (2 * flip - 1)) : 0;
  const lifted = flip > 0 && up > 0.02;
  const rings = (top, foot) => [-36, -18, 0, 18, 36].map((x) => `M${x} ${foot}V${top}`).join('');
  return (
    (over > 0.5 ? box(-52, -134 - over, 104, over + 20, 8, paint('leaf')) : '') +
    box(-60, -138, 120, 146, 14, paint('shade')) +
    box(-60, -138, 120, 142, 14, paint('accent')) +
    (flip > 0 ? blank : used) +
    (lifted ? group(`translate(0 -130) scale(1 ${n(up)}) translate(0 130)`, used) : '') +
    line(rings(-142, -126), navy, 7) +
    line(rings(-141, -130), '#c4ccd2', 3.4)
  );
}

function pencil(paint) {
  return (
    path('M0 0L-12-32H12Z', '#f7cf9b') +
    path('M0 0L-12-32H-3Z', '#ffe3bd') +
    path('M0 0L-4.7-12.5Q0-9 4.7-12.5Z', navy) +
    path('M-12-32Q-8-25-4-32Q0-25 4-32Q8-25 12-32V-100H-12Z', paint('pencil')) +
    line('M-5.5-40V-93', '#fff2bd', 4.5) +
    path('M-12-112H12V-120Q12-131 0-131Q-12-131-12-120Z', '#e7553e') +
    line('M-5.5-117V-122', '#ffab93', 4.5) +
    box(-13, -113, 26, 15, 3, paint('steel'))
  );
}

function microphone(paint) {
  const mesh =
    'M-23-99L23-53M-8-107Q19-95 31-68M-31-84Q-19-57 8-45M23-99L-23-53M8-107Q-19-95-31-68M31-84Q19-57-8-45';
  return (
    path('M-15-36H15L11 54Q11 64 0 64Q-11 64-11 54Z', paint('grip')) +
    line('M-7-26L-5 50', '#8c94b5', 4) +
    dot(0, -76, 37, paint('steel')) +
    line(mesh, '#6f7b8b99', 3) +
    box(-23, -51, 46, 17, 8, paint('accent')) +
    line('M-24-92Q-18-103-8-105', '#ffffff', 6)
  );
}

function phone(paint, glow) {
  const eye = (x, y) => dot(x, y, 7.5, '#5b6283') + dot(x - 1.5, y - 2, 3, '#d9f2ff');
  return (
    fade(glow, oval(-14, -34, 92, 104, paint('halo'))) +
    box(-45, -92, 78, 136, 17, '#7cc6f2') +
    fade(glow, box(-45, -92, 78, 136, 17, '#eafaff')) +
    box(-36, -89, 74, 135, 16, paint('shade')) +
    box(-36, -92, 74, 134, 16, paint('accent')) +
    box(-28, -84, 39, 39, 12, navy) +
    eye(-17, -73) +
    eye(0, -56) +
    dot(0, -73, 4, '#ffe9a6') +
    line('M29-76V-34', '#fffaf0', 4)
  );
}

const lens = { x: 0, y: -94, r: 44 };

function magnifier(paint, behind) {
  const { x, y, r } = lens;
  const ring = (radius, color, width) =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  return (
    (behind && at(x, y, `<g clip-path="${paint('lens')}">${behind}</g>`)) +
    dot(x, y, r, paint('glass')) +
    box(-8, -44, 16, 20, 3, paint('gold')) +
    path('M-12-27Q0-31 12-27L13 28Q13 39 0 39Q-13 39-13 28Z', paint('wood')) +
    ring(r + 5, paint('gold'), 13) +
    ring(r - 0.5, '#9a6114', 3) +
    line('M-30-108A34 34 0 0 1-8-124', '#ffffff', 7) +
    line('M27-76A33 33 0 0 1 18-66', '#ffffff', 5) +
    line('M-47-108A49 49 0 0 1-24-137', '#fff3c4', 4)
  );
}

// A picture and the first letter of its Polish word: jabłko, dom, słońce.
const pictures = {
  apple: [
    'J',
    path(
      'M0-14C-10-26-36-22-36 5C-36 27-17 40-8 40C-3 40-3 37 0 37C3 37 3 40 8 40C17 40 36 27 36 5C36-22 10-26 0-14Z',
      '#e7553e'
    ) +
      line('M0-14Q0-26 7-33', '#7a3410', 6) +
      path('M7-23C14-41 32-40 38-37C34-22 18-16 7-23Z', '#3f8a5f') +
      line('M-24 2Q-23-9-14-12', '#ffc9b4', 6),
  ],
  house: [
    'D',
    path('M-28-6H28V36H-28Z', '#fff6e0') +
      line('M-34-2L0-32L34-2', '#e7553e', 12) +
      path('M-8 36V14Q-8 6 0 6Q8 6 8 14V36Z', '#7a3410') +
      dot(0, -9, 5.5, '#83bfeb'),
  ],
  sun: [
    'S',
    line(
      'M0-34V-31M24-24L22-22M34 0H31M24 24L22 22M0 34V31M-24 24L-22 22M-34 0H-31M-24-24L-22-22',
      '#efb33d',
      9
    ) +
      dot(0, 0, 21, '#efb33d') +
      line('M-12-3Q-10-12-2-13', '#fff3c4', 5),
  ],
};

function card(paint, turn, picture, ink) {
  const [letter, art] = pictures[picture];
  const c = Math.cos(Math.PI * turn);
  const front = c >= 0;
  // Seen from the side there is still the thickness of the cardboard, so it never vanishes. It
  // shows at the side that has come nearer, and that side is also a little lower.
  const wide = Math.max(Math.abs(c), 0.02);
  const edge = 7 * Math.abs(Math.sin(Math.PI * turn));
  const near = Math.sin(tau * turn);
  const lean = n(-0.09 * near);
  const shift = n((Math.sign(near) * edge) / 2);
  const face =
    box(-52, -132, 104, 140, 15, paint('page')) +
    box(-42, -122, 84, 120, 9, front ? '#cfe6f7' : paint('accent')) +
    (front ? at(0, -64, art) : capital(letter, 0, -62, ink, 1.2));
  return (
    group(
      `matrix(1 ${lean} 0 1 0 0)`,
      box(-52 * wide - edge / 2, -130, 104 * wide + edge, 140, 15 * wide + 2, '#c79a5c')
    ) + group(`matrix(${n(wide)} ${lean} 0 1 ${shift} 0)`, face)
  );
}

function thought(paint, phase, side) {
  const cloud =
    'M-38 28A24 24 0 0 1-46-15A28 28 0 0 1 3-31A25 25 0 0 1 46-14A22 22 0 0 1 40 28A28 28 0 0 1 1 32A28 28 0 0 1-38 28Z';
  // Four beats a round: one for each dot and one for a pause.
  const lamp = (i) => {
    const lit = Math.max(0, Math.cos(tau * (within(phase) - (i + 1) / 4)));
    const [x, y, r] = [26 * (i - 1), 1 - 6 * lit, 8.5 + 3 * lit];
    return dot(x, y, r, '#8fb9dc') + fade(lit, dot(x, y, r, '#e7553e'));
  };
  return (
    dot(6 * side, -7, 7, paint('cloud')) +
    dot(22 * side, -26, 11.5, paint('cloud')) +
    at(
      58 * side,
      -82,
      path(cloud, paint('cloud')) +
        line('M-37-23A20 20 0 0 1-23-37', '#ffffff', 5) +
        [0, 1, 2].map(lamp).join('')
    )
  );
}

/** Three things on one way, a third of a round apart. Each appears, moves on and fades. */
function drift(phase, draw) {
  return [0, 1, 2]
    .map((i) => {
      const u = within(phase + i / 3);
      return fade(ease(u / 0.18) * ease((1 - u) / 0.3), draw(u, i));
    })
    .join('');
}

const single = (color) =>
  path('M4 16V-20Q4-25 9-22C13-13 27-13 20 6Q18 9 17 5Q16-4 9-6V16Z', color) +
  at(-3, 16, oval(0, 0, 13, 9.5, color), -20);
const pair = (color) =>
  path('M-14 14V-15Q-14-20-10-21L18-28Q23-29 23-24V8H17V-13L-8-7V14Z', color) +
  at(-19, 14, oval(0, 0, 11.5, 8.5, color), -20) +
  at(12, 8, oval(0, 0, 11.5, 8.5, color), -20);
// Each note leaves in a direction of its own, so they never cover each other.
const notes = [
  { art: single('#e7553e'), out: 26 },
  { art: pair('#2f5a46'), out: 78 },
  { art: single('#3f7cb4'), out: -4 },
];

function sound(phase, side) {
  return drift(phase, (u, i) => {
    const sway = Math.sin(tau * u);
    const x = side * (14 + notes[i].out * u + 7 * sway);
    return at(x, -12 - 158 * u, notes[i].art, 12 * sway, 0.8 + 0.3 * u);
  });
}

function waves(phase, side) {
  const spread = 0.75;
  const ripple = (u) => {
    const r = 16 + 62 * u;
    const [x, y] = [r * Math.cos(spread), r * Math.sin(spread)];
    return line(`M${xy(x, -y)}A${xy(r, r)} 0 0 1 ${xy(x, y)}`, '#e7553e', 9);
  };
  return group(`scale(${side} 1)`, drift(phase, ripple));
}

function sleep(paint, phase, side) {
  const z = line('M-14-14H14L-14 14H14', paint('dream'), 11);
  return drift(phase, (u) => {
    const sway = Math.sin(tau * u);
    const x = side * (8 + 74 * u + 7 * sway);
    return at(x, -12 - 138 * u, z, side * (4 + 7 * sway), 0.62 + 0.62 * u);
  });
}

/**
 * The props of one character. `prefix` is the one of its paint ids, such as "ka-", and `accent` a
 * #rrggbb colour for covers, cases and cups. Draw `defs` once a frame, next to the props.
 */
export function kit(prefix, accent = '#e7553e') {
  const paint = (id) => `url(#${prefix}kit-${id})`;
  return {
    defs: paints(prefix, accent),
    /** An open book. turn 0…1 moves a page over. Origin: between the paws, which go to x ±64. */
    book: (turn = 0) => book(paint, turn, inkOn(accent, '#ffd778')),
    /** An open newspaper. turn 0…1 moves a sheet over. Origin: between the paws, at x ±72. */
    newspaper: (turn = 0) => newspaper(paint, turn),
    /** Returns { behind, over } for a head. Ears and top: stage points [x, y] or { x, y }. r: cup. */
    headphones: (near, far, top, r = 38) => headphones(paint, near, far, top, r),
    /** A cube with a capital, also Ą or Ż. tone 0 coral, 1 gold, 2 sky. Origin: mid lower edge. */
    block: (letter, tone = 0) => block(paint, letter, tone),
    /** A jigsaw piece, "left" or "right". Origin: mid lower edge. The two fit when 92 px apart. */
    puzzle: (side, tone = side === 'left' ? 0 : 2) => puzzle(paint, side, tone),
    /** A pad. written 0…1 fills it, then flip 0…1 opens a clean page. Origin: mid lower edge. */
    notebook: (written = 1, flip = 0) => notebook(paint, written, flip),
    /** Where the pencil tip is on the pad after written 0…1: { x, y, lift }, lift 0 on the paper. */
    nib,
    /** A pencil that points down. Origin: its tip. The fingers hold it at 0 -50. */
    pencil: () => pencil(paint),
    /** A hand microphone. Origin: the grip. The middle of its head is 0 -76. */
    microphone: () => microphone(paint),
    /** The back of a phone, lit at its left edge. glow 0…1 is the screen. Origin: the grip. */
    phone: (glow = 1) => phone(paint, glow),
    /** A magnifying glass. behind is art in the lens, drawn around 0 0. Origin: the grip. */
    magnifier: (behind = '') => magnifier(paint, behind),
    /** { x, y, r } of the lens in the frame of the magnifier. */
    lens,
    /** A card. turn 0 shows an apple, house or sun, 1 its Polish letter, 2 is 0. Origin: the grip. */
    card: (turn = 0, picture = 'apple') => card(paint, turn, picture, inkOn(accent, cream)),
    /** A thought whose dots light up in turn. phase 1 is 0. side -1 goes left. Origin: the head. */
    thought: (phase, side = 1) => thought(paint, phase, side),
    /** Notes that float up. phase 1 is 0. side -1 goes left. Origin: where they come from. */
    sound: (phase, side = 1) => sound(phase, side),
    /** Sound that spreads in arcs. phase 1 is 0. side -1 goes left. Origin: where it comes from. */
    waves: (phase, side = 1) => waves(phase, side),
    /** Letters z that float up. phase 1 is 0. side -1 goes left. Origin: the nose. */
    sleep: (phase, side = 1) => sleep(paint, phase, side),
  };
}
