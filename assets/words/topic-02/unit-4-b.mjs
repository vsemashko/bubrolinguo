/**
 * Topic 2, unit 4, second half: a household and its chores. First come the brushes that several
 * pictures share, then word by word the creatures and things that only live here. Below, each picture
 * starts with its idea. A picture mixes its own paints before it draws with them.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
const both = (part) => part(-1) + part(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);
const radians = Math.PI / 180;

/** Goes softly from value to value. Each key is [when, value]. */
function track(k, t, keys) {
  const next = keys.findIndex(([when]) => when > t);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys.at(-1)[1];
  const [[a, from], [b, to]] = [keys[next - 1], keys[next]];
  return k.lerp(from, to, k.ramp(t, a, b));
}

/** Points on their way from one shape to another. */
const between = (k, a, b, u) => a.map((p, i) => p.map((v, j) => k.lerp(v, b[i][j], u)));

/** A soft line through points, as path data. `closed` leads it back to its start. */
function through(k, points, closed = false) {
  const count = points.length;
  const p = (i) => points[closed ? (i + count) % count : Math.max(0, Math.min(count - 1, i))];
  const steps = range(closed ? count : count - 1).map((i) => {
    const [[ax, ay], [x, y], [bx, by], [cx, cy]] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    return k.d`C${x + (bx - ax) / 6} ${y + (by - ay) / 6} ${bx - (cx - x) / 6} ${by - (cy - y) / 6} ${bx} ${by}`;
  });
  return k.d`M${points[0][0]} ${points[0][1]}` + steps.join('') + (closed ? 'Z' : '');
}

/** Spots on a soft line through points: where they are, u from 0 to 1, and what is to the left. */
function along(points, count = 14) {
  const last = points.length - 1;
  const p = (i) => points[Math.max(0, Math.min(last, i))];
  const at = (u) => {
    const i = Math.min(Math.floor(u * last), last - 1);
    const v = u * last - i;
    return [0, 1].map((j) => {
      const [a, b, c, d] = [p(i - 1)[j], p(i)[j], p(i + 1)[j], p(i + 2)[j]];
      const [square, cube] = [2 * a - 5 * b + 4 * c - d, 3 * b - a - 3 * c + d];
      return 0.5 * (2 * b + (c - a) * v + square * v * v + cube * v ** 3);
    });
  };
  return range(count).map((i) => {
    const u = i / (count - 1);
    const [[x, y], [ax, ay], [bx, by]] = [
      at(u),
      at(Math.max(0, u - 0.01)),
      at(Math.min(1, u + 0.01)),
    ];
    const far = Math.hypot(bx - ax, by - ay) || 1;
    return { x, y, u, left: [(by - ay) / far, (ax - bx) / far] };
  });
}
/** Lets a ribbon end round: the share of its width that is left at u, from `from` on. */
const taper = (u, from) => Math.sqrt(Math.max(0, 1 - Math.max(0, (u - from) / (1 - from)) ** 2));
/** A closed shape along such a line. `wide` is half its width at u. */
function ribbon(k, points, wide, count) {
  const spots = along(points, count);
  const edge = (side) =>
    spots.map(({ x, y, u, left }) => [x + side * wide(u) * left[0], y + side * wide(u) * left[1]]);
  return through(k, [...edge(1), ...edge(-1).reverse()], true);
}

/** Art that a frame needs many times: it is drawn once, and `again` puts it to x y. */
const once = (k, name, art) => `<defs><g id="${k.id(name)}">${art}</g></defs>`;
const again = (k, name, x, y) => `<use href="#${k.id(name)}" x="${k.n(x)}" y="${k.n(y)}"/>`;

/** A thick line with its shade below and a paler ridge: arms, legs, tails. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down. `shut` closes
 * it, `joy` lets it laugh, `wide` opens it more, `lid` 0…1 lowers the upper lid in the colour `skin`,
 * and `slant` tips that lid to the right.
 */
function eye(k, x, y, r, options = {}) {
  const { look = [0, 0], shut = 0, joy = 0, wide = 1, lid = 0, slant = 0, skin = brown } = options;
  const { ink = brown } = options;
  const curve = (end, bow) =>
    k.line(k.d`M${x - r} ${y + end * r}Q${x} ${y + bow * r} ${x + r} ${y + end * r}`, ink, 0.4 * r);
  if (joy > 0.5) return curve(0.35, -1.05);
  const open = Math.max(0, wide * (1 - Math.max(shut, 1.8 * joy)));
  if (open < 0.22) return curve(-0.1, 0.95);
  const h = 1.16 * r * open;
  const [ix, iy] = [x + 0.25 * r * look[0], y + 0.25 * r * look[1]];
  const ball = k.d`M${x - r} ${y}A${r} ${h} 0 0 1 ${x + r} ${y}A${r} ${h} 0 0 1 ${x - r} ${y}Z`;
  // The edge of the lid: its height at the middle of the eye, and how much it tips.
  const [edge, tip] = [y - h + 2 * h * lid, 0.6 * r * slant];
  const lies = (from, side) => k.lerp(from, edge + side * tip, Math.min(1, 4 * lid));
  const [end, bow] = [y - 0.25 * h, y - 1.25 * h];
  const lash = k.d`M${x - r} ${lies(end, -1)}C${x - 0.8 * r} ${lies(bow, -0.8)} ${x + 0.8 * r} ${lies(bow, 0.8)} ${x + r} ${lies(end, 1)}`;
  const cover = k.d`M${x - 2 * r} ${edge - 2 * tip}L${x + 2 * r} ${edge + 2 * tip}V${y - 3 * r}H${x - 2 * r}Z`;
  return (
    k.path(ball, '#fffaf0') +
    k.clip(
      ball,
      k.oval(ix, iy, 0.74 * r, 0.84 * r, brown) +
        k.oval(ix + 0.18 * r, iy + 0.38 * r, 0.3 * r, 0.2 * r, '#8a4a2a', 0.8) +
        k.oval(ix - 0.24 * r, iy - 0.32 * r, 0.25 * r, 0.27 * r, '#ffffff') +
        (lid > 0.02 ? k.path(cover, skin) : '')
    ) +
    k.line(lash, ink, 0.24 * r)
  );
}

// ---- worek: a bin bag, and a cat in it ----

// The right half of the bag from its foot to its neck: tied up, and open, when it slumps.
const tied = [
  [0, 7],
  [58, 6],
  [101, -2],
  [121, -32],
  [117, -74],
  [91, -110],
  [54, -136],
  [23, -155],
  [15, -168],
];
const untied = [
  [0, 7],
  [62, 6],
  [110, -2],
  [134, -32],
  [131, -66],
  [116, -92],
  [101, -106],
  [92, -113],
  [89, -119],
];
// What is above the string, from the left to the right.
const twoEars = [
  [-24, -184],
  [-42, -206],
  [-58, -227],
  [-45, -230],
  [-30, -219],
  [-14, -204],
  [0, -198],
  [14, -204],
  [30, -219],
  [45, -230],
  [58, -227],
  [42, -206],
  [24, -184],
];
const wideRim = [
  [-97, -130],
  [-110, -146],
  [-124, -166],
  [-100, -150],
  [-72, -147],
  [-40, -132],
  [-4, -137],
  [32, -131],
  [66, -145],
  [96, -148],
  [125, -168],
  [111, -147],
  [97, -130],
];
const farRim = [
  [-124, -166],
  [-94, -177],
  [-60, -172],
  [-22, -184],
  [18, -178],
  [56, -186],
  [94, -176],
  [125, -168],
];

/**
 * A bin bag with the middle of its foot at 0 0. `open` 0…1 unties it, `bumps` are knocks from inside,
 * each [the direction in degrees from the top, how far]. Gives back what is behind somebody who sits
 * in it and what is in front of him.
 */
function binBag(k, { open, bumps = [] }) {
  const pushed = ([x, y]) => {
    const [dx, dy] = [x, y + 78];
    const [far, turn] = [Math.hypot(dx, dy) || 1, Math.atan2(dx, -dy) / radians];
    const push = bumps.reduce(
      (sum, [at, size]) => sum + size * Math.exp(-(((turn - at) / 26) ** 2)),
      0
    );
    return [x + (push * dx) / far, y + (push * dy) / far];
  };
  const half = between(k, tied, untied, open);
  const side = (mirror) =>
    half.map(([x, y], i) => (i && i < 8 ? pushed([mirror * x, y]) : [mirror * x, y]));
  const neck = half.at(-1);
  const dip = k.lerp(-166, -100, open);
  const low = k.lerp(neck[1], dip, 0.75);
  const front = [
    [0.55 * neck[0], low],
    [0, dip],
    [-0.55 * neck[0], low],
  ];
  const body = through(k, [...side(1), ...front, ...side(-1).slice(1).reverse()], true);
  const rim = between(k, twoEars, wideRim, open);
  const collar = through(k, [[-neck[0], neck[1]], ...rim, neck, ...front], true);
  // Folds that start at the string, below it and above it.
  const folds = [-0.92, -0.55, -0.15, 0.3, 0.66, 0.95].map((u, i) => {
    const [x, y] = [u * neck[0], k.lerp(neck[1], dip, 1 - u * u) + 4];
    const [a, b] = [u * k.lerp(84, 112, open), k.lerp(-96, -66, open) + 22 * ((i % 2) + u * u)];
    return k.d`M${x} ${y}Q${0.4 * x + 0.6 * a - 5} ${(y + b) / 2} ${a} ${b}`;
  });
  const pleats = rim
    .filter((_, i) => i % 2)
    .map(([x, y]) => {
      const [a, b] = [k.lerp(0.2 * x, 0.84 * x, open), k.lerp(-172, y + 30, open)];
      return k.d`M${x} ${y}L${a} ${b}`;
    });
  const [w, h] = [neck[0] + 1, dip - neck[1]];
  const string = k.d`M${-w} ${neck[1]}C${-0.6 * w} ${neck[1] + 1.35 * h} ${0.6 * w} ${neck[1] + 1.35 * h} ${w} ${neck[1]}`;
  const loop =
    k.solid('M2 0C14-22 42-26 46-12C48 2 22 8 2 4Z', 'gold', 3) +
    k.path('M12-2C20-12 34-15 37-9C36-2 22 3 12 2Z', '#a8661a', 0.55);
  const size = 1 - 0.55 * open;
  const deep = '#0e1026';
  return [
    k.shadow(4, 2, 142 + 14 * open) +
      (open > 0.1
        ? k.path(
            through(
              k,
              [
                ...farRim.map(([x, y]) => [x * (0.4 + 0.6 * open), k.lerp(-214, y, open)]),
                // It ends below the rim, so that no light comes through between them.
                ...rim
                  .slice(3, -3)
                  .map(([x, y]) => [x, y + 8])
                  .reverse(),
              ],
              true
            ),
            'depth'
          )
        : ''),
    k.solid(body, 'plastic', [11, 7], deep) +
      k.clip(
        body,
        k.line(folds.join(''), deep, 7, 0.45) +
          k.at(-3.5, -1, k.line(folds.join(''), '#9aa2d6', 3, 0.5)) +
          k.line(
            k.d`M${k.lerp(-95, -107, open)} -24C-108 -48 ${k.lerp(-96, -112, open)} -70 ${k.lerp(-74, -99, open)} ${k.lerp(-106, -86, open)}`,
            '#b9c0ec',
            9,
            0.6
          ) +
          k.line('M-86-10v.1', '#b9c0ec', 9, 0.6) +
          k.line('M-54 1C-30-8 10-6 34-12M58-22C76-24 88-34 96-46', '#9aa2d6', 3.4, 0.35)
      ) +
      k.solid(collar, 'plastic', [4, 3], deep) +
      k.clip(collar, k.line(pleats.join(''), deep, 5, 0.45)) +
      k.line(through(k, rim.slice(2, -2)), '#9aa2d6', 2.6, 0.7 * Math.max(0, Math.min(1, open))) +
      k.line(string, '#8a5214', k.lerp(15, 11, open)) +
      k.at(-0.6, -1.4, k.line(string, 'gold', k.lerp(11.5, 8, open))) +
      k.at(
        0,
        dip,
        both((x) => k.at(0, 0, loop, { sx: x, scale: size, angle: 40 * open * x })) +
          k.line('M-2 4C-8 14-6 24-14 32M3 4C10 14 8 22 17 30', '#e9a93a', 6.5) +
          k.solid(k.pill(0, 1, 15, 14, 6), 'gold', 3)
      ),
  ];
}

// The tail of an actor, which is drawn before the rest of him: its shape, and its stripes in it.
const ownTail =
  /<clipPath id="([^"]+)"><path[^>]*><\/clipPath><path[^>]*><g clip-path="url\(#\1\)">.*?<\/g>/;

/** The tail of the cat through a hole in the bag, which is at 0 0. */
function catTail(k, sway) {
  const spine = [
    [-6, 4],
    [34, 10],
    [62, -14 - 4 * sway],
    [58 + 10 * sway, -56],
    [76 + 20 * sway, -86],
  ];
  const wide = (u) => (14 - 2.5 * u) * taper(u, 0.9);
  const spots = along(spine, 41);
  const at = (i, side) => {
    const { x, y, u, left } = spots[i];
    return [x + side * (wide(u) + 1) * left[0], y + side * (wide(u) + 1) * left[1]];
  };
  const stripe = (i) => {
    const [a, b, c, e] = [at(i, 1), at(i, -1), at(i + 4, -1), at(i + 4, 1)];
    return k.d`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}L${e[0]} ${e[1]}Z`;
  };
  const shape = ribbon(k, spine, wide, 24);
  return (
    k.path('M-10-15C-2-20 12-16 13-2C14 12 4 22-8 18C-16 8-17-6-10-15Z', '#0e1026', 0.9) +
    k.solid(shape, 'orange', [5, 4]) +
    k.clip(
      shape,
      k.path([8, 15, 22, 29].map(stripe).join(''), '#c9601c', 0.9) + k.path(stripe(36), '#ffd9a0')
    ) +
    k.line('M-9-15C-16-6-16 9-8 18', '#9aa2d6', 4, 0.8)
  );
}

// ---- zmywać: a raccoon, who washes everything ----

/** Foam or wool: round things that have run together. Each spot is [x, y, r]. */
function foam(k, spots, [shade, light, curl] = ['#b9cdec', '#fbfdff', '#d3e1f6']) {
  const all = (dx, dy, less) =>
    spots.map(([x, y, r]) => k.disc(x + dx, y + dy, Math.max(1, r - less))).join('');
  const rims = spots.map(([x, y, r], i) => {
    const u = (i % 2 ? 0.62 : 0.5) * r;
    return k.d`M${x + 0.2 * u} ${y - u}A${u} ${u} 0 0 1 ${x + 0.9 * u} ${y + 0.4 * u}`;
  });
  return (
    k.path(all(0, 0, 0), shade) + k.path(all(-2.4, -3, 1.6), light) + k.line(rims.join(''), curl, 3)
  );
}
/** A bubble that floats in the air. */
const bubble = (k, x, y, r) =>
  k.oval(x, y, r, r, '#ffffff', 0.28) +
  k.line(k.disc(x, y, r), '#ffffff', 0.16 * r + 1, 0.85) +
  k.line(
    k.d`M${x - 0.55 * r} ${y - 0.1 * r}Q${x - 0.5 * r} ${y - 0.52 * r} ${x - 0.1 * r} ${y - 0.58 * r}`,
    '#ffffff',
    0.2 * r + 0.6
  );

/** What was on a plate for dinner: tomatoes, an egg and a leaf. */
const leftovers = [
  { x: -22, y: -20, r: 17, tone: '#e2543c' },
  { x: 20, y: -26, r: 13, tone: '#f3a92f' },
  { x: 27, y: 12, r: 16, tone: '#e2543c' },
  { x: -4, y: 28, r: 14, tone: '#7aa84c' },
  { x: -32, y: 14, r: 11, tone: '#f3a92f' },
];
/** A plate around 0 0 that turns its face to us. `spots` are the shares of the dinner still on it. */
function plate(k, r, spots = []) {
  const stains = spots.map((u, i) => {
    const { x, y, r: size, tone } = leftovers[i];
    if (u < 0.05) return '';
    const blob = k.scallop(0, 0, size * u, 5 + (i % 3));
    return k.at(
      (x * r) / 54,
      (y * r) / 54,
      k.solid(blob, tone, 2.4) +
        k.oval(-0.3 * size, -0.35 * size, 0.26 * size, 0.16 * size, '#ffffff', 0.5 * u),
      {
        angle: 40 * i,
        sy: 0.86,
      }
    );
  });
  return (
    k.solid(k.disc(0, 0, r), '#fdfbf7', 0.1 * r, '#8a94c0') +
    k.line(k.disc(0, 0, 0.87 * r), '#5b9fdb', 0.075 * r) +
    k.oval(0, 0, 0.64 * r, 0.64 * r, '#d9e2f1') +
    k.oval(-0.015 * r, -0.02 * r, 0.61 * r, 0.61 * r, '#f7f9fd') +
    stains.join('') +
    k.line(
      k.d`M${-0.44 * r} ${-0.1 * r}Q${-0.42 * r} ${-0.4 * r} ${-0.12 * r} ${-0.47 * r}`,
      '#ffffff',
      0.09 * r
    )
  );
}
/** The same plate from the side, for a pile. `stain` hangs over its edge. */
const sidePlate = (k, stain = '') =>
  k.solid(
    'M-54-8C-54-12-52-13-48-13H48C52-13 54-12 54-8C47 2 34 6 26 6H-26C-34 6-47 2-54-8Z',
    '#fdfbf7',
    [6, 4],
    '#8a94c0'
  ) +
  k.line('M-47-7H47', '#5b9fdb', 3.6) +
  stain;
const stains = {
  red: (k) =>
    k.path(
      'M-38-12C-26-17-6-17 6-13C4-4 1 4-4 1C-8-3-11-2-13 7C-16 14-22 13-23 5C-25-3-29-2-32 1C-37 3-41-5-38-12Z',
      '#e2543c'
    ),
  gold: (k) =>
    k.path(
      'M8-13C18-17 34-16 42-12C42-3 36 3 32-2C28-6 25-3 24 4C22 9 17 8 16 2C14-5 7-5 8-13Z',
      '#f3a92f'
    ),
  green: (k) =>
    k.path('M-22-13C-14-17 2-17 8-12C8-5 2-2-2-5C-7-8-9 1-14 0C-20 0-24-7-22-13Z', '#7aa84c'),
};

/** A sponge around 0 0. `black` 0…1 is what it has taken off. */
const sponge = (k, black = 0) =>
  k.solid(k.pill(0, 0, 52, 32, 9), 'pink', 4) +
  k.clip(k.pill(0, 0, 52, 32, 9), k.path('M-30 5H30V20H-30Z', 'leaf')) +
  k.line('M-15-7v.1M-4-4v.1M8-9v.1M17-4v.1', '#d9607c', 5, 0.7) +
  (black > 0.03
    ? k.oval(4, -4, 21 * black, 11 * black, '#35304c', 0.85) +
      k.oval(-9, 3, 8 * black, 5 * black, '#35304c', 0.85)
    : '');

/** A rubber glove around the middle of its palm. Its fingers point up. */
const glove = (k) =>
  k.solid('M-15 12C-30 11-38-1-34-10C-29-17-21-11-14-3Z', 'gold', 3) +
  k.solid(
    'M-19 22C-25 6-26-10-21-19C-17-27-8-27-6-18C-4-29 7-29 9-18C12-26 21-24 22-14C24-2 22 10 18 22Z',
    'gold',
    5
  ) +
  k.line('M-6-16V-4M9-16V-5', '#c98a26', 3, 0.7) +
  k.solid(k.pill(0, 26, 48, 15, 7), 'gold', 4);

/**
 * The head of a raccoon around the space between its eyes. `mask` 0…1 is how much of the black around
 * its left eye is still there, `tongue` sticks out when it works hard, `gasp` opens its mouth.
 */
function raccoon(
  k,
  { look, joy = 0, wide = 1, shut = 0, mask = 1, tongue = 0, gasp = 0, tilt = 0 }
) {
  const ear = (side) =>
    k.at(
      60 * side,
      -50,
      k.solid('M-24 16C-28-10-20-36 4-42C26-36 34-8 26 18Z', 'coon', [4 * side, 4]) +
        k.path('M-13 14C-16-8-9-27 4-31C17-26 21-6 16 14Z', '#4a4666'),
      { angle: 18 * side, sx: side }
    );
  const patch = 'M7-8C14-27 36-34 54-25C70-16 84 1 87 17C79 26 62 28 47 26C29 23 13 13 7-8Z';
  const brow = (side) =>
    k.at(
      0,
      0,
      k.path(
        'M12-22C24-44 52-50 72-32C80-24 84-14 84-6C74-22 58-33 40-32C28-31 18-27 12-22Z',
        '#f8f5fb'
      ),
      { sx: side }
    );
  const oneEye = (side) =>
    eye(k, 37 * side, 1, 14.5, {
      ...{ look, joy, wide, shut },
      ink: joy > 0.5 && (side > 0 || mask > 0.5) ? '#d9d2f0' : '#1d1830',
    });
  const black = (side, art) => k.at(0, 0, art, { sx: side });
  // The bare side shows where the sponge has been: from the outside to the nose.
  const left =
    mask < 0.02
      ? ''
      : k.clip(
          k.d`M${-88 * mask - 2} -60H0V60H${-88 * mask - 2}Z`,
          black(-1, k.path(patch, 'coal'))
        );
  return k.at(
    0,
    0,
    both(ear) +
      k.solid(
        'M0-68C26-70 52-60 66-40C80-26 90-8 96 8L104 16L93 21L98 32L84 34C66 54 34 64 0 64C-34 64-66 54-84 34L-98 32L-93 21L-104 16L-96 8C-90-8-80-26-66-40C-52-60-26-70 0-68Z',
        'coon',
        9
      ) +
      k.path('M-11-67C-8-44-6-26 0-10C6-26 8-44 11-67Q0-70-11-67Z', '#6a708f', 0.8) +
      both(brow) +
      k.path(
        'M-86 18C-60 34-40 20-20 24C-10 14 10 14 20 24C40 20 60 34 86 18L84 34C66 54 34 64 0 64C-34 64-66 54-84 34Z',
        '#f8f5fb'
      ) +
      (mask < 0.98 ? black(-1, k.path(patch, '#ece8f3')) : '') +
      left +
      black(1, k.path(patch, 'coal')) +
      both((side) => k.oval(70 * side, 32, 12, 8, blush, 0.8)) +
      oneEye(-1) +
      oneEye(1) +
      k.solid('M-15 14C-13 6 13 6 15 14C14 23 6 29 0 30C-6 29-14 23-15 14Z', '#33202a', 3) +
      k.oval(-5, 14, 5, 2.6, '#ffffff', 0.7) +
      (joy > 0.5
        ? k.path('M-18 36Q0 45 18 36Q15 56 0 56Q-15 56-18 36Z', throat) + k.oval(0, 52, 9, 5, blush)
        : gasp > 0.5
          ? k.oval(0, 44, 7, 9, throat)
          : k.line('M0 30V36M-14 40Q-6 45 0 36Q6 45 14 40', brown, 4)) +
      (tongue > 0.5 ? k.solid('M4 41C6 52 18 53 18 42Z', blush, 2) : ''),
    { angle: tilt }
  );
}

// ---- odkurzacz: a vacuum cleaner that eats everything ----

/**
 * The body of a vacuum cleaner that looks to the right, with the middle of its foot at 0 0. `on` 0…1 is
 * its power, the rest is for its face.
 */
function vacuum(k, { on, look = [0, 0], joy = 0, wide = 1, gasp = 0 }) {
  const hull = 'M-118-42C-122-96-90-134-36-142C24-150 78-134 102-98C116-78 122-58 120-42Z';
  const lid = 0.62 * (1 - on);
  const wheel = (x, r) =>
    k.at(
      x,
      -r + 2,
      k.solid(k.disc(0, 0, r), 'navy', 0.14 * r) +
        k.solid(k.disc(0, 0, 0.56 * r), 'steel', 0.12 * r) +
        k.line(k.d`M0 ${-0.3 * r}V${0.3 * r}M${-0.3 * r} 0H${0.3 * r}`, '#8391a5', 0.12 * r)
    );
  const mouth =
    gasp > 0.5
      ? k.oval(66, -58, 8, 10, throat)
      : joy > 0.5
        ? k.path('M44-66Q64-56 84-64Q82-44 64-44Q48-45 44-66Z', throat) +
          k.oval(65, -48, 9, 4, blush)
        : k.line(on > 0.5 ? 'M52-62Q64-54 76-61' : 'M54-56Q64-63 75-56', brown, 5);
  return (
    k.line('M-72-134C-66-168 2-176 16-140', '#24284a', 17) +
    k.line('M-73-136C-67-168 0-176 14-142', '#4b5180', 10) +
    k.solid(hull, 'blue', 10) +
    k.line('M-100-74C-96-104-74-122-46-128', '#ffffff', 8, 0.5) +
    k.line('M-104-52H-82M-102-66H-84', k.ink('blue'), 6, 0.5) +
    k.solid('M-126-46H126C130-30 122-14 106-14H-106C-122-14-130-30-126-46Z', 'cream', 6) +
    k.solid(k.disc(-30, -108, 15), 'coral', 4) +
    k.oval(0, -124, 7, 7, on > 0.5 ? '#8ff0a0' : '#2c5490') +
    (on > 0.5 ? k.oval(0, -124, 15, 15, 'lamp', 0.9) : '') +
    both((side) => k.oval(66 + 32 * side, -72 + 3 * side, 9, 6.5, blush, 0.85)) +
    eye(k, 46, -96, 17, { look, joy, wide, lid, skin: '#6ea6e4', shut: on < 0.08 ? 1 : 0 }) +
    eye(k, 84, -92, 15.5, { look, joy, wide, lid, skin: '#5f98da', shut: on < 0.08 ? 1 : 0 }) +
    mouth +
    wheel(-68, 37) +
    wheel(82, 18)
  );
}

/** Its nozzle, the middle of its mouth on the floor at 0 0. */
const nozzle = (k) =>
  k.path(k.pill(2, -1, 92, 9, 4), '#24284a') +
  k.solid(k.pill(0, -34, 26, 24, 8), 'navy', 4) +
  k.solid('M-46-3C-48-20-34-30-16-32H16C34-30 48-20 46-3Q46 0 42 0H-42Q-46 0-46-3Z', 'coral', 5) +
  k.line('M-32-14C-28-20-22-23-14-24', '#ffe3d6', 5, 0.8);

/** A dust bunny with its foot at 0 0. */
const dustBunny = (k, { gasp = 0, joy = 0, look = [0, 0] }) =>
  k.at(-6, -30, k.solid('M-5 4C-11-10-9-28-1-32C6-27 7-9 4 4Z', 'dust', 2), { angle: -14 }) +
  k.at(6, -30, k.solid('M-5 4C-9-10-7-28 1-32C9-27 9-9 4 4Z', 'dust', 2), { angle: 16 }) +
  k.solid(k.scallop(0, -18, 17, 10), 'dust', 4) +
  both((side) => eye(k, 7 * side, -20, 5.4, { look, joy })) +
  (gasp > 0.5 ? k.oval(0, -10, 3.4, 4.4, throat) : k.line('M-4-11Q0-7 4-11', brown, 2.6));

/** A plug with its two pins at 0 0. It points up, its cable leaves at 0 34. */
const plug = (k) =>
  k.line('M-6 0V9M6 0V9', '#9aa7b8', 5) +
  k.solid(
    'M-14 10H14Q17 10 16 15L12 27Q10 33 4 33H-4Q-10 33-12 27L-16 15Q-17 10-14 10Z',
    'paper',
    4
  );

// ---- pranie: a mountain that never gets lower ----

/** A piece of clothing in a heap: its outline, its tone, its folds, and what is printed on it. */
const cloth = (k, way, tone, folds = '', print = '') =>
  k.solid(way, tone, 7) +
  (print || folds ? k.clip(way, print + k.line(folds, k.ink(tone), 4.4, 0.4)) : '');
const stripes = (k, from, count, gap, tone, width = 7) =>
  k.line(
    range(count)
      .map((i) => k.d`M-200 ${from + gap * i}Q0 ${from + gap * i + 16} 200 ${from + gap * i - 6}`)
      .join(''),
    tone,
    width
  );
/** A sock that hangs from 0 0, 74 px long. */
const sock = (k, tone, trim) => {
  const way = 'M-13 0H13L14 34C16 42 30 46 32 56C34 68 24 74 12 73C-4 72-14 64-14 50Z';
  return (
    k.solid(way, tone, 4) +
    k.clip(
      way,
      k.path(
        'M-20-4H20V9H-20ZM10 74C16 60 26 54 40 52V80ZM-20 16H20V23H-20ZM-20 30H20V37H-20Z',
        trim
      )
    )
  );
};

/** The basket and the heap in it. The middle of its foot is at 0 0, its summit at 0 -216. */
function laundry(k) {
  const denim = 'M-140-84C-124-94-100-92-88-82C-90-54-92-32-94-10H-140C-143-36-145-60-140-84Z';
  const slots = [-118, -86, -54, -22, 10, 42, 74, 106, 134]
    .map((x) => k.pill(0.96 * x, -48, 15, 24, 7) + k.pill(0.9 * x, -19, 15, 24, 7))
    .join('');
  const dots = 'M-30-138v.1M-6-152v.1M20-146v.1M42-138v.1M6-128v.1M-18-120v.1M30-120v.1';
  // A sleeve of the green pullover, with its ribbed cuff.
  const sleeve =
    'M-92-146C-70-150-58-136-64-122C-76-108-98-96-118-80L-146-98C-134-118-112-136-92-146Z';
  const cuff = 'M-122-78L-150-97C-157-93-160-88-158-84L-130-65C-125-68-122-73-122-78Z';
  return (
    k.shadow(0, 2, 168) +
    k.path(
      'M-148-60C-136-110-92-130-66-160C-46-186-22-212 0-212C22-212 46-186 68-158C94-128 138-108 150-60Z',
      '#5a4390'
    ) +
    cloth(k, 'M-156-64C-162-94-134-120-104-116C-70-112-40-96-38-62Z', 'blue') +
    cloth(
      k,
      'M34-62C36-98 74-124 108-120C142-114 162-94 156-64Z',
      'paper',
      'M78-108C88-96 90-80 86-64M124-108C128-94 126-80 120-66',
      stripes(k, -120, 5, 17, '#e2563f', 8)
    ) +
    cloth(
      k,
      'M-64-54C-68-94-36-120 2-120C38-118 64-92 60-54Z',
      'gold',
      'M-34-102C-26-88-26-74-30-62M22-108C30-92 30-78 26-64',
      stripes(k, -112, 2, 14, '#fffaf0', 6)
    ) +
    cloth(
      k,
      'M-122-100C-126-132-94-156-64-152C-34-150-14-132-18-102C-42-90-92-88-122-100Z',
      'leaf',
      'M-52-146C-46-132-46-116-50-104M-34-136C-30-126-30-114-32-104'
    ) +
    k.solid(sleeve, 'leaf', 6) +
    k.solid(cuff, '#a9dfae', 3) +
    k.line('M-131-86L-139-73M-141-93L-149-80', '#55ab72', 3, 0.8) +
    // A T-shirt with the place for the head.
    cloth(
      k,
      'M16-102C12-138 44-156 74-150C104-144 128-126 120-98C94-86 42-88 16-102Z',
      'plum',
      'M44-122C48-114 48-106 46-98M104-134C108-122 106-110 102-100',
      k.oval(74, -141, 25, 13, '#4c3278') +
        k.line('M49-141C50-124 98-124 99-141', '#c9b0ea', 5) +
        k.star(76, -110, 13, 'gold')
    ) +
    cloth(
      k,
      'M-52-124C-46-158-22-170 6-168C34-166 54-150 56-124C32-106-28-106-52-124Z',
      'orange',
      'M-20-158C-12-144-12-130-16-118',
      k.line(dots, '#fffaf0', 9)
    ) +
    cloth(
      k,
      'M-68-146C-66-176-42-192-20-188C-4-184 4-168-2-150C-24-138-50-136-68-146Z',
      'pink',
      'M-54-166C-50-158-50-150-52-142',
      k.line('M-26-162v.1M-28-150v.1', '#fffaf0', 6)
    ) +
    cloth(
      k,
      'M-2-150C0-180 22-194 44-184C64-174 72-158 66-144C46-134 14-136-2-150Z',
      'teal',
      'M26-184C34-172 36-158 32-146'
    ) +
    k.at(100, -128, sock(k, 'coral', '#fffaf0'), { angle: -24 }) +
    // What lies on top looks like snow.
    k.solid(
      'M-50-164C-40-192-20-220 1-222C22-220 42-192 54-162C48-154 40-164 34-158C27-148 21-151 14-162C8-168 3-160-1-150C-7-142-14-148-17-160C-23-168-30-158-36-155C-43-154-48-159-50-164Z',
      'paper',
      6,
      '#8a94c0'
    ) +
    k.line('M-12-206C-20-194-25-184-28-174M12-204C18-192 22-180 24-172', '#b9c4e2', 4, 0.8) +
    k.solid('M-158-70H158L138-6Q135 4 124 4H-124Q-135 4-138-6Z', 'cream', 9) +
    k.path(slots, '#b98a5c', 0.75) +
    k.solid(k.pill(0, -70, 336, 21, 10), 'cream', 5) +
    k.line('M-140-75H-40', '#ffffff', 5, 0.9) +
    cloth(k, denim, 'blue', 'M-116-78C-114-56-114-36-116-18') +
    k.line('M-134-76C-137-56-137-34-134-16', '#ffd98a', 2.6, 0.9) +
    k.solid(k.pill(-117, -12, 52, 15, 6), '#a9cdf3', 4) +
    k.at(112, -80, sock(k, 'teal', '#d9fbf2'))
  );
}

/** Underpants on a pole that stands at 0 0: the flag of whoever got there first. `t` lets it wave. */
function flag(k, t) {
  const wave = (x) => 5 * Math.sin(2 * Math.PI * (3 * t - x / 60)) * (x / 60);
  const p = (x, y) => k.d`${x} ${y + wave(x)}`;
  const pants = `M${p(3, -98)}L${p(24, -99)}L${p(44, -99)}L${p(66, -98)}L${p(68, -76)}Q${p(52, -76)} ${p(46, -56)}L${p(36, -56)}L${p(26, -56)}Q${p(18, -76)} ${p(3, -76)}Z`;
  return (
    k.line('M0 4V-104', '#8a4f2a', 7) +
    k.line('M-1 3V-103', '#d9965a', 4) +
    k.solid(k.disc(0, -107, 6), 'gold', 2) +
    k.solid(pants, 'paper', 4, '#8a94c0') +
    k.clip(
      pants,
      [
        [18, -86],
        [36, -80],
        [54, -88],
        [36, -64],
      ]
        .map(([x, y]) => k.heart(x, y + wave(x), 5.5, 'red'))
        .join('') + k.line(`M${p(0, -95)}L${p(24, -96)}L${p(44, -96)}L${p(70, -95)}`, '#e2563f', 4)
    )
  );
}

/** One more armful. 0 0 is the middle of its foot. Gives back what is behind somebody in it and before. */
const armful = (k) => [
  cloth(
    k,
    'M-88-14C-110-60-78-112-30-114C-10-130 34-126 52-110C92-106 110-58 88-14Z',
    'coral',
    'M-54-92C-46-80-44-66-48-52M56-94C62-80 62-66 56-54'
  ),
  cloth(
    k,
    'M-96-2C-108-34-92-60-66-60C-40-64-18-44-18-16C-28 12-74 20-96-2Z',
    'gold',
    'M-70-50C-62-38-60-24-64-10'
  ) +
    cloth(
      k,
      'M18-16C18-46 44-64 70-58C98-54 108-28 96-2C74 18 30 12 18-16Z',
      'sky',
      'M50-50C58-38 60-24 56-10',
      k.line('M34-36v.1M54-44v.1M76-38v.1M92-24v.1M42-18v.1M66-16v.1M84-6v.1', '#ffffff', 8)
    ) +
    k.at(-74, -6, sock(k, 'plum', '#ffd98a'), { angle: 24, scale: 0.86 }),
];

// ---- zlew: a kitchen sink with its mouth full ----

/** A tap on the wall that is a pair of eyes and a nose. 0 0 is the place where they meet. */
function tapFace(
  k,
  { look = [0, 0], lid = 0, wide = 1, joy = 0, hurt = 0, worry = 0, sniff = 0, drip = 0 }
) {
  const handle = (side) => {
    const x = 74 * side;
    const pinch = k.d`M${x + 15 * side} -13L${x - 11 * side} 0L${x + 15 * side} 13`;
    return (
      k.oval(x + 4, 7, 38, 38, '#4a1533', 0.13) +
      k.solid(k.disc(x, 0, 38), 'steel', 6) +
      k.solid(k.disc(x, 0, 30), side < 0 ? 'red' : 'blue', 4) +
      k.oval(x, 0, 24.5, 24.5, '#eef2f5') +
      (hurt > 0.5
        ? k.line(pinch, brown, 7)
        : eye(k, x, 1, 20, {
            look,
            joy,
            wide,
            lid,
            slant: 0.5 * side * (lid - worry),
            skin: '#b9c4d0',
          })) +
      k.line(
        k.d`M${x + 26 * side} ${-46 + 6 * worry + 9 * hurt}Q${x + 4 * side} ${-60 + 4 * hurt} ${x - 20 * side} ${-50 - 9 * worry + 14 * hurt}`,
        brown,
        8
      )
    );
  };
  return (
    k.at(3, 6, k.line('M-60 0H60', '#4a1533', 22, 0.13)) +
    k.line('M-60 0H60', '#8f9db0', 22) +
    k.line('M-60-2H60', '#d5dde4', 13) +
    both(handle) +
    k.at(
      0,
      -22,
      k.oval(6, 50, 28, 54, '#4a1533', 0.12) +
        k.solid(
          'M-25 4C-26-26 26-26 25 4C24 34 22 60 22 84H-22C-22 60-24 34-25 4Z',
          'steel',
          [8, 4]
        ) +
        k.line('M-12 0C-13 24-11 44-11 62', '#ffffff', 7, 0.9) +
        k.solid(k.pill(0, 84, 56, 18, 8), 'steel', 4) +
        k.oval(0, 93, 17, 4.5, '#4d5a72') +
        (drip > 0.02
          ? k.at(
              0,
              95,
              k.path('M0-4C7 8 10 12 10 17A10 10 0 0 1-10 17C-10 12-7 8 0-4Z', '#4a9ce0') +
                k.line('M-4 15Q-4 20 0 22', '#ffffff', 2.6, 0.9),
              { scale: drip }
            )
          : ''),
      { sy: 1 - 0.13 * sniff, sx: 1 + 0.07 * sniff }
    )
  );
}

// The dishes in the sink, from the back to the front: where they stand, and how high they jump.
const dishes = [
  { x: -84, y: -2, jump: 62, turn: -9, art: (k) => plate(k, 50, [0.9, 0, 0, 0.8]) },
  { x: -4, y: 0, jump: 84, turn: 7, art: (k) => plate(k, 52, [0, 0.9, 1, 0, 0.8]) },
  {
    x: 86,
    y: 34,
    jump: 40,
    turn: -3,
    art: (k) =>
      k.line('M-54-24H-65V-8H-52M54-24H63V-8H52', '#8c2a2c', 8) +
      k.solid('M-56-44H56L50 40H-50Z', 'coral', 7) +
      k.solid(k.pill(0, -44, 122, 13, 6), 'coral', 3) +
      k.path(
        'M-46-40C-34-44 6-44 14-40C14-22 8-16 4-22C0-30-6-26-8-14C-12-4-20-8-20-18C-22-28-30-28-34-22C-42-18-48-30-46-40Z',
        '#ffd98a'
      ),
  },
  {
    x: 26,
    y: 42,
    jump: 104,
    turn: 12,
    art: (k) =>
      k.line('M8-26L18-72M-6-26L-16-64', '#8f9db0', 6) +
      k.solid('M10-70C4-88 12-104 22-103C32-100 32-82 25-68Z', 'steel', 3) +
      k.line('M-22-62L-26-84M-16-64L-19-87M-10-64L-11-86M-23-64Q-16-56-10-64', '#8f9db0', 4) +
      k.cup(0, 34, 62, { tone: 'teal', band: '' }),
  },
  {
    x: -56,
    y: 50,
    jump: 72,
    turn: -12,
    art: (k) =>
      k.line('M-20-30L-56-78', '#8a5a38', 11) +
      k.at(-60, -84, k.solid(k.pill(0, 0, 24, 36, 11), 'wood', 4), { angle: -37 }) +
      k.solid('M-52-26H52C52 8 30 30 0 30C-30 30-52 8-52-26Z', 'gold', 7) +
      k.oval(0, -26, 52, 9, '#c98a2c') +
      k.path(
        'M-40-24C-20-32 20-32 40-24C34-12 26-14 20-20C10-24 8-8 0-8C-8-8-8-22-18-20C-26-14-36-14-40-24Z',
        '#7aa84c'
      ),
  },
];
// The rim of the sink, with the hole in it.
const sinkHole =
  'M92 249C92 292 116 304 150 304H330C364 304 388 292 388 249C388 204 364 194 330 194H150C116 194 92 204 92 249Z';
const sinkRim =
  'M127 176H353C392 176 413 208 413 249C413 292 392 322 353 322H127C88 322 67 292 67 249C67 208 88 176 127 176Z';

// ---- bałagan: what a spaniel does when she is alone at home ----

/** A feather around 0 0. */
const feather = (k) =>
  k.path('M-1 13C-9 4-9-7 1-15C9-8 10 3 3 11Z', '#ffffff') +
  k.path('M-1 13C-9 4-9-7 1-15C-4-6-4 4-1 13Z', '#d8dcf0') +
  k.line('M0 16L1-8', '#b4bbdc', 1.8);

/** A torn pillow that lies on the floor, its middle at 0 0. `press` 0…1 is somebody who lands on it. */
function pillow(k, press) {
  const way =
    'M-94-26C-110-42-104-54-88-44C-58-37-26-48 0-48C26-48 58-37 88-44C104-54 110-42 94-26C88-8 88 10 94 24C110 40 102 52 86 40C58 35 28 42 0 42C-28 42-58 35-86 40C-102 52-110 40-94 24C-88 10-88-8-94-26Z';
  const fluff = k.disc(26, -10, 9) + k.disc(40, -18, 11) + k.disc(56, -14, 10) + k.disc(68, -20, 9);
  return k.at(
    0,
    0,
    k.solid(way, 'sky', 9) +
      k.clip(
        way,
        k.line(
          'M-70-60C-76-20-76 20-70 60M-34-60C-37-20-37 20-34 60M2-60V60M38-60C41-20 41 20 38 60M74-60C80-20 80 20 74 60',
          '#ffffff',
          7,
          0.45
        )
      ) +
      k.line(
        'M-82-30C-66-22-58-20-46-20M82 26C66 20 58 18 46 18M-80 26C-68 22-62 20-52 20',
        '#4f8fcc',
        4,
        0.5
      ) +
      k.path(
        'M14-12C22-30 34-22 44-30C54-36 62-26 78-32C84-14 74-2 62 0C52 8 42 0 32 4C20 6 12-2 14-12Z',
        '#3a6fae'
      ) +
      k.path(fluff, '#ffffff') +
      [
        [30, -20, -34],
        [48, -26, 4],
        [66, -22, 38],
      ]
        .map(([x, y, angle]) => k.at(x, y, feather(k), { angle }))
        .join(''),
    { sx: 1 + 0.1 * press, sy: 1 - 0.3 * press }
  );
}

/** A stool that stands on its head at 0 0. */
const stool = (k) =>
  k.line('M-32-14L-44-86M32-14L44-86', '#8a4f2a', 13) +
  k.line('M-33-16L-45-86M31-16L43-86', '#d9965a', 8) +
  k.line('M-12-12L-18-74M12-12L18-74', '#a8683a', 10) +
  k.solid(k.pill(0, -10, 104, 22, 10), 'coral', 5);

/** A roll of paper that has run away: it lies at the first of the `points`, its paper goes along them. */
const paperRoll = (k, points) => {
  const [[x, y]] = points;
  const cuts = along(points, 13)
    .slice(1, -1)
    .map(
      ({ x: a, y: b, left: [c, d] }) => k.d`M${a + 7 * c} ${b + 7 * d}L${a - 7 * c} ${b - 7 * d}`
    );
  const strip = (half) => ribbon(k, points, () => half, 15);
  return (
    k.path(strip(10.5), '#c5cbe6') +
    k.at(-1, -2.4, k.path(strip(9.5), '#ffffff') + k.line(cuts.join(''), '#d3d8ee', 2)) +
    k.solid(k.disc(x - 2, y + 20, 24), 'paper', 5, '#8a94c0') +
    k.oval(x - 2, y + 20, 9, 9, '#c7a27c') +
    k.oval(x - 1, y + 21, 5.5, 5.5, '#7a4a2a')
  );
};

/** A plant that lies on its side: its pot at 0 0, its leaves on the right. */
const fallenPlant = (k, sway) => {
  const leaf = (angle, long, tone, dark) =>
    k.at(
      14,
      0,
      k.path(
        k.d`M0 0C${0.3 * long} -26 ${0.75 * long} -20 ${long} 0C${0.7 * long} 20 ${0.3 * long} 22 0 0Z`,
        tone
      ) +
        k.path(
          k.d`M0 0C${0.35 * long} 4 ${0.7 * long} 4 ${long} 0C${0.7 * long} 20 ${0.3 * long} 22 0 0Z`,
          dark,
          0.45
        ) +
        k.line(k.d`M${0.1 * long} 0H${0.78 * long}`, '#d9f2c8', 2.2, 0.5),
      { angle: angle + 4 * sway }
    );
  return (
    k.path('M-14 12C-30 26 6 34 30 28C54 30 62 14 34 10C20 2-2 2-14 12Z', '#7a4a2a') +
    leaf(-62, 62, 'pine', '#1a3f3a') +
    leaf(58, 60, 'pine', '#1a3f3a') +
    leaf(-34, 76, 'leaf', '#2f6f58') +
    leaf(30, 76, 'leaf', '#2f6f58') +
    leaf(-3, 84, 'leaf', '#2f6f58') +
    k.solid('M12-28V28L-34 20Q-40 18-40 12V-12Q-40-18-34-20Z', 'coral', 6) +
    k.solid(k.pill(12, 0, 15, 70, 5), 'coral', 4)
  );
};

/** The print of a muddy paw around 0 0. */
const pawPrint = (k) =>
  k.oval(0, 5, 10, 8.5, '#8a5a3c') +
  k.path(
    k.disc(-11, -5, 4.2) + k.disc(-4, -11, 4.4) + k.disc(5, -11, 4.4) + k.disc(12, -4, 4.2),
    '#8a5a3c'
  );

/** A picture that hangs by one corner, the nail at 0 0. */
const crookedPicture = (k) => {
  const glass = k.pill(52, 40, 88, 62, 5);
  return (
    k.at(4, 6, k.path(k.pill(52, 40, 112, 86, 9), '#4a1533', 0.15)) +
    k.solid(k.pill(52, 40, 112, 86, 9), 'gold', 6) +
    k.inset(
      glass,
      'sky',
      4,
      k.path('M0 80C14 40 34 34 48 54C60 34 84 40 104 80Z', 'leaf') +
        k.oval(76, 24, 9, 9, '#ffe596')
    ) +
    k.line('M34 8L46 30L38 38L54 56M46 30L62 24', '#ffffff', 2.6, 0.9)
  );
};

/** A floor lamp without its shade that has fallen over: its foot at 0 0, its bulb on the right. */
const bareLamp = (k) =>
  k.line('M0 0L150-6', '#24284a', 11) +
  k.line('M0-1.6L150-7.6', '#6a72a6', 5) +
  k.solid(k.pill(-3, 0, 14, 74, 7), 'navy', 4) +
  k.oval(176, -7, 34, 34, 'glow', 0.7) +
  k.solid(k.pill(154, -6, 18, 20, 4), 'steel', 3) +
  k.solid(k.disc(176, -7, 17), '#ffe9a0', 4) +
  k.oval(171, -13, 5, 4, '#ffffff', 0.9);

/** A book that lies on its face at 0 0, like a tent. */
const book = (k, tone) =>
  k.solid('M0-28L48 6H-48Z', '#f3e2c6', 2) +
  k.solid('M-2-36Q0-38 3-36L56 2Q57 8 50 8L2-22L-50 8Q-57 8-56 2Z', tone, 4);

/** A boot that somebody has chewed, its sole at 0 0. */
const boot = (k) =>
  k.solid(
    'M-26-66C-14-72 0-70 8-66L10-36C24-32 40-28 42-10Q42-4 36-4H-24Q-30-4-30-10Z',
    'leaf',
    5
  ) +
  k.solid(k.pill(4, -3, 78, 11, 5), 'pine', 3) +
  k.path('M8-66C0-74-2-62-8-68C-14-74-18-62-26-66L-24-54H8Z', '#fff3dc') +
  k.line('M-22-30H6', '#fff3dc', 4, 0.6);

/** A ball of paper around 0 0. */
const crumple = (k) =>
  k.solid(
    k.soft(
      [
        [-15, -6],
        [-4, -16],
        [10, -13],
        [17, 0],
        [9, 13],
        [-7, 14],
      ],
      5
    ),
    'paper',
    4,
    '#8a94c0'
  ) + k.line('M-8-4L2 0L8-8M2 0L0 9', '#b9c4e2', 2.6);

/** Somebody who has just come home, as a shadow on the wall. The middle of his feet is at 0 0. */
const housemate = (k) => {
  const arm = k.line('M40-88C62-82 74-70 66-60C60-52 48-50 40-50', '#6a3f78', 17);
  return k.at(
    0,
    0,
    k.path(
      'M-34 0V-14C-50-26-54-50-48-72C-46-92-34-104 0-104C34-104 46-92 48-72C54-50 50-26 34-14V0H8V-8H-8V0Z',
      '#6a3f78'
    ) +
      k.at(-68, -26, k.oval(0, 0, 32, 20, '#6a3f78'), { angle: 24 }) +
      arm +
      k.at(0, 0, arm, { sx: -1 }) +
      k.path(
        k.disc(-46, -160, 13) +
          k.disc(46, -160, 13) +
          'M0-176C34-176 54-160 54-134C54-112 34-96 0-96C-34-96-54-112-54-134C-54-160-34-176 0-176Z',
        '#6a3f78'
      ) +
      k.line('M-50-128L-72-134M-50-120L-72-118M50-128L72-134M50-120L72-118', '#6a3f78', 4) +
      k.at(
        -8,
        -176,
        k.path(
          'M-54 6C-66-8-44-26-4-28C36-30 62-20 60-6C58 6 34 12 0 12C-28 12-48 12-54 6Z',
          '#6a3f78'
        ) + k.line('M0-26L4-38', '#6a3f78', 8),
        { angle: -9 }
      ),
    { opacity: 0.62 }
  );
};

// ---- domofon: three little pigs, and somebody at the door ----

/** The face of a pig around 0 0, 44 px wide. `awake` 0…1 opens its eyes, `cross` lowers its brows. */
function piglet(k, { awake = 0, cross = 0, shout = 0, hat }) {
  const ear = k.solid('M-19-8C-24-20-20-28-14-28C-6-26-3-19-4-13Z', 'pink', 2);
  const shut = k.line('M-12-3Q-8 0-4-3M4-3Q8 0 12-3', brown, 2.8);
  const brows = k.line('M-14-11L-5-7M14-11L5-7', brown, 3);
  return (
    ear +
    k.at(0, 0, ear, { sx: -1 }) +
    k.solid(k.disc(0, 0, 21), 'pink', 3) +
    both((side) => k.oval(14 * side, 5, 4.6, 3.4, '#ff7f8a', 0.8)) +
    (awake > 0.5
      ? both(
          (side) =>
            k.oval(8 * side + 0.8, -4, 3.7, 4.6 - 1.6 * cross, brown) +
            k.oval(8 * side - 0.2, -6 + cross, 1.3, 1.3, '#ffffff')
        ) + (cross > 0.5 ? brows : '')
      : shut) +
    k.solid('M-10 5C-10-1 10-1 10 5C10 12-10 12-10 5Z', '#ef7f93', 1.6) +
    k.line('M-3.4 5.4v.1M3.4 5.4v.1', '#a8405a', 3.4) +
    (shout > 0.5 ? k.oval(0, 15.5, 5.5, 4.4, throat) : '') +
    hat(k)
  );
}
// What each of them wears tells what his house is made of: straw, wood and bricks.
const pigHats = [
  (k) =>
    k.solid(
      'M-26-15C-18-21-12-21-11-27C-8-34 8-34 11-27C12-21 18-21 26-15C16-9-16-9-26-15Z',
      'gold',
      2
    ),
  (k) =>
    k.solid('M-20-15C-22-36 22-36 20-15Q0-22-20-15Z', 'leaf', 3) +
    k.solid(k.disc(0, -32, 4), 'paper', 1),
  (k) =>
    k.solid('M-19-15C-20-34 20-34 19-15Z', 'red', 3) + k.solid(k.pill(0, -14, 48, 7, 3), 'red', 2),
];

/** The panel at the door with the middle of its foot at 0 0. `on` is the light of its last label. */
function intercom(k, { on, pressed, cross, shout, t }) {
  const label = (i) => {
    const y = -152 + 54 * i;
    const [rung, lit] = [i === 2, i === 2 ? on : 0];
    const field = k.pill(-22, y, 112, 46, 10);
    return (
      (lit > 0.02 ? k.oval(-22, y, 92, 52, 'lamp', 0.9 * lit) : '') +
      k.path(k.pill(-22, y, 120, 54, 13), '#6d7b92') +
      k.inset(
        field,
        '#3a4274',
        5,
        k.path(field, '#ffe9a6', lit) +
          k.at(-44, y + 4, piglet(k, { awake: lit, cross, shout: lit * shout, hat: pigHats[i] }), {
            opacity: 0.45 + 0.55 * lit,
            scale: 0.92 + 0.06 * lit * shout * k.swing(t, 40),
          }) +
          k.line(k.d`M-10 ${y - 7}H22M-10 ${y + 7}H10`, lit > 0.5 ? '#c98a4a' : '#7f8ac0', 5, 0.8)
      ) +
      k.path(k.disc(63, y, 21), '#6d7b92') +
      k.solid(k.disc(63, y, 17 - (rung ? 2 * pressed : 0)), lit > 0.5 ? 'leaf' : 'coral', 4) +
      k.line(k.d`M57 ${y - 8}Q61 ${y - 11} 66 ${y - 10}`, '#ffffff', 3.4, 0.6)
    );
  };
  const holes = range(5).flatMap((row) => {
    const half = [2, 3, 3, 3, 2][row];
    return range(2 * half + 1).map((i) => k.d`M${11 * (i - half)} ${-228 + 11 * (row - 2)}v.1`);
  });
  return (
    k.at(9, 9, k.path(k.pill(0, -142, 200, 284, 28), '#0e1026', 0.4)) +
    k.solid(k.pill(0, -142, 200, 284, 28), 'steel', 8) +
    k.line('M-84-60V-256Q-84-268-72-268H-20', '#ffffff', 5, 0.75) +
    k.line('M-86-270v.1M86-270v.1M-86-14v.1M86-14v.1', '#7f8ca2', 8) +
    k.inset(k.disc(0, -228, 44), '#aeb9c7', 5, k.line(holes.join(''), '#3a4160', 6.4)) +
    range(3).map(label).join('')
  );
}

const fleece = ['#c9bfe0', '#fffaf4', '#e3dbf0'];
/** The costume of a lamb, around the middle of the head of whoever is in it. */
const lamb = (k) => {
  const ear =
    k.solid('M-4-7C12-18 34-16 44-2C36 12 14 14-2 8Z', '#f0b9a8', 3) +
    k.path('M8-4C18-9 30-8 36-2C28 4 16 5 8 3Z', '#dd8a80', 0.8);
  return (
    foam(
      k,
      [
        [-34, 76, 30],
        [4, 72, 32],
        [44, 70, 32],
        [78, 92, 30],
        [-52, 116, 30],
        [98, 134, 32],
        [-58, 160, 32],
        [104, 180, 32],
        [-56, 206, 32],
        [100, 224, 32],
        [20, 120, 56],
        [66, 146, 52],
        [0, 176, 58],
        [60, 214, 66],
        [-6, 236, 60],
      ],
      fleece
    ) +
    k.at(66, -36, ear, { angle: 24 }) +
    k.at(-46, -52, ear, { sx: -1, angle: -28 }) +
    foam(
      k,
      [
        [-40, -52, 20],
        [-18, -68, 23],
        [14, -74, 25],
        [44, -62, 24],
        [64, -38, 23],
        [72, -8, 22],
        [70, 22, 21],
        [58, 46, 20],
      ],
      fleece
    )
  );
};

/**
 * A wolf who looks to the left, the middle of his head at 0 0. `blown` 0…1 is the wind in his face,
 * `sly` lowers his lids, `gasp` opens his eyes, `say` moves his mouth, `wool` is what he wears.
 */
function wolf(k, { blown = 0, sly = 0, gasp = 0, say = 0, look = [-1, 0], wool = '' }) {
  const ear = (x, y, angle) =>
    k.at(
      x,
      y,
      k.solid('M-20 14C-18-16-8-44 4-52C16-42 24-14 22 14Z', 'wolf', [5, 4]) +
        k.path('M-9 10C-8-12-2-30 5-36C12-28 14-10 12 10Z', '#e59a9c'),
      { angle }
    );
  const jaw = 5 * say + 9 * blown;
  const flap = 3 * blown;
  return (
    k.solid('M-26 40C-56 90-62 160-56 270H104C112 160 92 90 54 36Z', 'wolf', 10) +
    k.path('M-24 58C-44 100-44 170-34 270H40C44 170 34 100 14 58Z', '#d5dcec', 0.9) +
    ear(-22, -46, -14 + 62 * blown) +
    ear(28, -44, 14 + 64 * blown) +
    // The lower jaw, then the head with its long snout.
    k.solid(
      k.d`M-86 ${32 + jaw}C-98 ${40 + jaw}-86 ${56 + jaw}-66 ${56 + jaw}C-40 ${58 + jaw} -10 60 10 50L-6 24Z`,
      '#dfe5f1',
      4,
      '#6b769b'
    ) +
    (jaw > 3
      ? k.path(k.d`M-84 30L-82 ${36 + jaw}Q-60 ${42 + jaw} -24 40L-14 24Z`, throat) +
        k.path(
          k.d`M-70 ${38 + jaw}Q-54 ${28 + jaw} -36 ${38 + 0.6 * jaw}Q-52 ${42 + jaw} -70 ${38 + jaw}Z`,
          blush
        )
      : '') +
    k.solid(
      k.d`M-16-54C18-64 52-48 62-18L74-8L62 2L72 18L58 20L62 38L44 38C30 54 8 54-8 44C-20 36-40 38-58 40C-84 ${44 - flap}-108 ${40 - flap}-112 ${20 - flap}C-114 ${6 - flap}-100-2-82-4C-62-6-54-14-48-28C-42-44-32-50-16-54Z`,
      'wolf',
      8
    ) +
    k.path(
      k.d`M-108 ${28 - flap}C-90 ${8 - flap}-60 4-36 14C-22 20-12 32-8 44C-20 36-40 38-58 40C-84 ${44 - flap}-104 ${40 - flap}-108 ${28 - flap}Z`,
      '#e9edf6'
    ) +
    k.path('M-76 40L-70 54L-63 40ZM-52 39L-47 51L-41 38Z', '#ffffff') +
    k.oval(-103, 8 - flap, 13, 10, '#2a2236') +
    k.oval(-107, 4 - flap, 5, 3, '#ffffff', 0.7) +
    k.oval(22, 20, 13, 9, blush, 0.6) +
    (blown > 0.4
      ? k.line('M-44-26L-26-16L-44-6M14-28L-4-17L14-7', '#231a33', 6)
      : eye(k, -36, -16, 12, {
          look,
          lid: 0.36 * sly,
          slant: 0.7 * sly,
          wide: 1 + 0.2 * gasp,
          skin: '#8895b8',
          ink: '#231a33',
        }) +
        eye(k, 3, -19, 13.5, {
          look,
          lid: 0.36 * sly,
          slant: -0.7 * sly,
          wide: 1 + 0.2 * gasp,
          skin: '#7c89ad',
          ink: '#231a33',
        })) +
    k.line(
      k.d`M-52 ${-34 - 8 * gasp}L-28 ${-32 + 5 * sly - 8 * gasp}M-10 ${-36 + 5 * sly - 8 * gasp}L20 ${-40 - 8 * gasp}`,
      '#3c4467',
      6
    ) +
    wool
  );
}

/** The arm of the wolf from his shoulder to a claw that points to the left at x y. */
const wolfArm = (k, [sx, sy], [x, y]) =>
  limb(
    k,
    k.d`M${sx} ${sy}Q${(sx + x) / 2 + 10} ${Math.max(sy, y) + 42} ${x + 44} ${y + 5}`,
    '#8895b8',
    '#4f5a80',
    29
  ) +
  k.at(
    x,
    y,
    k.solid(
      'M4-7C-3-7-3 7 4 7L26 8C22 18 32 26 46 24C60 22 66 10 62-4C58-18 40-20 30-12L24-7Z',
      'wolf',
      4
    ) +
      k.path('M5-5L-6 0L5 5Z', '#fffaf0') +
      k.line('M34 4Q40 8 48 6M34 14Q41 17 48 14', '#4f5a80', 3, 0.6)
  );

// ---- posprzątać: a broom, and a cow that nobody has combed for years ----

/** A broom that stands on the floor at 0 0. Its stick leaves the stage at the top. */
const broom = (k, bend) =>
  k.line('M0-60V-340', '#8a4f2a', 13) +
  k.line('M-2-60V-340', '#dc9a5e', 8) +
  k.solid(
    k.d`M-15-78H15C20-50 ${44 + bend}-26 ${52 + bend} 0Q${bend} 9 ${-52 + bend} 0C${-44 + bend}-26-20-50-15-78Z`,
    'gold',
    7
  ) +
  k.line(
    [-34, -18, 0, 18, 34].map((x) => k.d`M${0.3 * x}-56Q${0.62 * x}-30 ${x + bend}-5`).join(''),
    '#c98a26',
    3.4,
    0.75
  ) +
  k.solid(k.pill(0, -72, 38, 13, 6), 'coral', 4) +
  k.solid(k.pill(0, -57, 46, 11, 5), 'coral', 3);

/** A floor lamp with its foot at 0 0. `lean` tips it over, and `hat` tips its shade. */
const floorLamp = (k, { on, lean, hat }) =>
  k.at(
    0,
    0,
    k.solid(k.pill(0, -5, 64, 12, 6), 'wood', 3) +
      k.line('M0-8V-168', '#8a4f2a', 8) +
      k.line('M-1.6-8V-168', '#dc9a5e', 4.4) +
      k.at(
        0,
        -170,
        (on ? k.oval(0, 6, 92, 82, 'shine') : '') +
          k.solid('M-20-34H20L42 24Q0 34-42 24Z', on ? '#ffdf7d' : '#d9a05c', 6) +
          k.line('M-40 21Q0 31 40 21', on ? '#fff6d6' : '#b97f45', 5),
        { angle: hat }
      ),
    { angle: lean }
  );

/** A picture of a hill around 0 0, 92 px wide. */
const landscape = (k) => {
  const glass = k.pill(0, 0, 74, 54, 4);
  return (
    k.at(3, 5, k.path(k.pill(0, 0, 94, 74, 8), '#1d3b46', 0.14)) +
    k.solid(k.pill(0, 0, 94, 74, 8), 'cream', 5) +
    k.inset(
      glass,
      '#a9dcf8',
      4,
      k.oval(18, -11, 8, 8, '#ffd45e') +
        k.path('M-44 34C-26-10-8-12 6 12C16-2 34 0 46 34Z', '#6bbd86')
    )
  );
};

// The books on the shelf: how thick and how tall they are.
const library = [
  ['red', 19, 62],
  ['orange', 17, 57],
  ['gold', 20, 52],
  ['leaf', 16, 47],
  ['blue', 19, 42],
];
const spine = (k, tone, w, h) =>
  k.solid(k.d`M0 0V${-h + 3}Q0 ${-h} 3 ${-h}H${w - 3}Q${w} ${-h} ${w} ${-h + 3}V0Z`, tone, 3) +
  k.line(k.d`M4 ${-h + 11}H${w - 4}M4 -9H${w - 4}`, '#fff6dc', 3, 0.7);
/** A shelf on the wall, its board from 0 0 to the right. */
function shelf(k, tidy) {
  const board = k.solid(k.pill(56, 6, 124, 13, 5), 'wood', 4);
  if (tidy) {
    let x = 4;
    return (
      k.path(k.pill(60, 17, 116, 13, 5), '#1d3b46', 0.14) +
      board +
      library
        .map(([tone, w, h]) => {
          x += w + 2;
          return k.at(x - w - 2, 0, spine(k, tone, w, h));
        })
        .join('')
    );
  }
  return (
    k.line('M4 8L-3-8', '#7f8ca2', 5) +
    k.at(
      0,
      0,
      board +
        k.at(8, 0, spine(k, 'red', 19, 62), { angle: 27 }) +
        k.at(50, 0, spine(k, 'gold', 20, 52), { angle: 62 }) +
        k.at(118, -1, spine(k, 'blue', 19, 42), { angle: -90 }),
      { angle: 17 }
    )
  );
}

/** A leaf of the plant from 0 0 upwards. It is drawn once and then used for the whole plant. */
const foliage = (k) =>
  ['#2c6f5e', 'leaf']
    .map((tone, i) =>
      once(
        k,
        'leaf' + i,
        k.path('M0 0C-15-16-21-52 0-84C21-52 15-16 0 0Z', tone) +
          k.path('M0 0C15-16 21-52 0-84C5-56 5-24 0 0Z', '#123f3a', 0.2) +
          k.line('M0-10Q-2-42 0-68', '#d8f3cf', 3, 0.55)
      )
    )
    .join('');
/** A plant in a pot that stands on 0 0, 120 px high. `limp` 0…1 lets its leaves hang. */
const potted = (k, sway, limp = 0) =>
  [
    [0, -34, 0.9],
    [0, 34, 0.9],
    [0, 0, 1.02],
    [1, -72, 0.82],
    [1, 72, 0.82],
    [1, -20, 0.86],
    [1, 24, 0.84],
  ]
    .map(([i, angle, scale]) =>
      k.at(0, -44, again(k, 'leaf' + i, 0, 0), {
        angle: angle * (1 + 0.5 * limp) + 3 * sway,
        scale,
      })
    )
    .join('') +
  k.solid('M-27-46H27L20-5Q19 0 13 0H-13Q-19 0-20-5Z', 'coral', 6) +
  k.solid(k.pill(0, -48, 66, 17, 6), 'coral', 4);

/** A cobweb in the corner on the top right, which is at 0 0, and its owner on a thread. */
const cobweb = (k, sway) =>
  k.line(
    'M0 0L-78 6M0 0L-66 38M0 0L-36 66M0 0L-5 80M-54 4Q-52 18-46 27Q-34 34-26 46Q-14 46-4 54M-32 2Q-31 11-27 16Q-20 20-15 27Q-8 27-2 32',
    '#ffffff',
    2.6,
    0.85
  ) +
  k.at(
    -52,
    18,
    k.line('M0 0V54', '#ffffff', 2, 0.8) +
      k.line(
        'M-13 50Q-17 58-12 66M13 50Q17 58 12 66M-15 58Q-20 64-18 70M15 58Q20 64 18 70',
        '#3b3550',
        2.6
      ) +
      k.solid(k.disc(0, 60, 10), '#57507a', 3) +
      k.oval(-3.4, 60, 2.6, 3, '#ffffff') +
      k.oval(4, 60, 2.6, 3, '#ffffff') +
      k.oval(-3, 61, 1.4, 1.6, brown) +
      k.oval(4.2, 61, 1.4, 1.6, brown),
    { angle: 6 * sway }
  );

/**
 * A cow from the Highlands in an armchair, around the space between its eyes. What nobody can comb is
 * here: its face, its horns and its muzzle. `sniff` 0…1 lifts its nose, `sneeze` opens its mouth.
 */
function cowFace(k, { look, wide, shut, joy, sniff = 0, sneeze = 0 }) {
  const horn = (side) =>
    k.at(
      0,
      0,
      k.solid('M34-46C54-56 76-60 88-92C96-104 104-98 104-86C104-52 78-26 46-22Z', '#fff0d2', [
        4 * side,
        4,
      ]) + k.path('M85-86C92-106 104-100 104-86C104-78 102-71 99-64C97-74 92-81 85-86Z', '#7a5a4a'),
      { sx: side }
    );
  const muzzle = -5 * sniff;
  return (
    both(horn) +
    k.solid(
      'M0-62C38-62 56-40 54-8C52 20 44 46 40 62C34 82 20 90 0 90C-20 90-34 82-40 62C-44 46-52 20-54-8C-56-40-38-62 0-62Z',
      'ginger',
      8
    ) +
    both((side) => eye(k, 27 * side, -4, 14, { look, wide, shut, joy })) +
    both((side) => k.oval(40 * side, 22, 10, 7, blush, 0.85)) +
    k.at(
      0,
      muzzle,
      k.solid(
        'M0 34C32 32 48 46 47 64C46 84 26 94 0 94C-26 94-46 84-47 64C-48 46-32 32 0 34Z',
        '#ffd9c4',
        6
      ) +
        k.oval(-18, 56, 6.5, 8.5 + 3 * sniff, '#9a5a4c') +
        k.oval(18, 56, 6.5, 8.5 + 3 * sniff, '#9a5a4c') +
        (sneeze > 0.5
          ? k.path('M-20 72Q0 64 20 72Q18 90 0 90Q-18 90-20 72Z', throat)
          : k.line(
              joy > 0.5 ? 'M-20 74Q0 88 20 74' : k.d`M-13 77Q0 ${82 - 8 * sniff} 13 77`,
              brown,
              4.4
            ))
    )
  );
}
/** Its coat and its hair, combed and with a bow, or as it always was. */
function cowHair(k, tidy, sway = 0) {
  const ear = (side) =>
    k.at(
      50 * side,
      -22,
      k.at(
        0,
        0,
        tidy
          ? k.solid('M-6-9C14-20 40-18 52-4C42 12 14 16-6 9Z', 'ginger', [3 * side, 4]) +
              k.path('M8-4C20-10 34-9 42-3C34 6 20 8 8 5Z', '#f3b3a0')
          : k.solid(
              'M-6-9C14-20 38-22 56-10L46-5L58 4L44 4L50 16L36 11L34 22L22 12L14 18L-6 9Z',
              'ginger',
              [3 * side, 4]
            ),
        { sx: side }
      ),
      { angle: side * (tidy ? 12 : 20) }
    );
  if (tidy)
    return {
      behind:
        k.solid('M-58 60C-92 84-100 120-98 150H98C100 120 92 84 58 60Q0 100-58 60Z', 'ginger', 9) +
        k.line(
          'M-70 92Q-78 120-78 160M-44 104Q-50 132-50 168M44 104Q50 132 50 168M70 92Q78 120 78 160',
          '#a9562a',
          3.6,
          0.45
        ) +
        both(ear),
      before:
        k.solid(
          'M4-68C-34-78-66-54-66-18C-66-2-62 10-56 18C-54-12-40-34-8-44C-4-46 2-50 6-54C16-40 44-26 52-2C54 6 56 12 58 18C66-2 68-30 52-50C40-64 24-70 4-68Z',
          'mane',
          5
        ) +
        k.line('M-6-60C-32-58-50-42-57-16M16-58C36-50 50-34 56-14', '#fff0c8', 4, 0.6) +
        k.at(
          0,
          112,
          k.solid('M-3-3C-16-16-34-17-40-12C-44-4-44 8-40 14C-32 18-16 14-3 5Z', 'coral', 4) +
            k.solid('M3-3C16-16 34-17 40-12C44-4 44 8 40 14C32 18 16 14 3 5Z', 'coral', 4) +
            k.solid(k.pill(0, 1, 16, 18, 6), 'coral', 3)
        ),
    };
  const s = 3 * sway;
  return {
    behind:
      k.solid(
        'M-58 60C-92 78-108 100-112 120L-102 118L-112 142L-98 140V152H98V140L112 142L102 118L112 120C108 100 92 78 58 60Q0 100-58 60Z',
        'ginger',
        9
      ) +
      k.line(
        'M-84 100L-90 122M-66 112L-76 140M-36 118L-42 146M0 122L-4 152M36 118L46 146M66 112L74 142M86 100L92 124',
        '#a9562a',
        5,
        0.5
      ) +
      both(ear),
    before:
      k.solid(
        k.d`M-8-84L2-72L18-86L20-70C44-70 66-50 70-22L80-8L69-4L${72 + s} 20L60 12L${56 + s} 38L45 16L${36 + s} 42L26 16L${14 + s} 46L5 18L${-8 + s} 44L-16 16L${-28 + s} 42L-36 14L${-48 + s} 38L-55 12L${-70 + s} 22L-68-4L-80-6L-70-22C-66-52-44-70-24-70L-28-84L-14-72Z`,
        'mane',
        6
      ) +
      k.line(
        k.d`M-46-46Q-60-16 ${-56 + s} 8M-24-54Q-34-14 ${-30 + s} 22M0-58Q0-14 ${-6 + s} 26M22-54Q28-14 ${20 + s} 22M44-46Q56-18 ${54 + s} 12`,
        '#a9562a',
        4,
        0.5
      ),
  };
}

/** What lies on the floor before anybody cleans up. 0 0 is the middle of the room. */
const litter = (k) =>
  k.at(-190, 28, sock(k, 'plum', '#ffd98a'), { angle: 96, scale: 0.8 }) +
  again(k, 'ball', -136, 46) +
  k.at(-78, 42, book(k, 'leaf'), { angle: -5, scale: 0.86 }) +
  // The skin of a banana.
  k.at(
    22,
    46,
    k.solid(
      'M-4-20C2-24 8-20 6-14C10 0 26 6 34 14C20 18 6 14 2 4C2 14-2 22-12 24C-12 14-10 6-8 0C-14 8-26 10-36 6C-24 0-12-8-8-18Z',
      '#ffd45e',
      4
    )
  ) +
  k.at(80, 50, again(k, 'ball', 0, 0), { angle: 50, scale: 0.9 });
/** And on the right, where the broom comes last: a mountain of it. The same origin. */
const heapOfThings = (k) =>
  k.shadow(178, 58, 74) +
  k.at(
    214,
    22,
    k.line('M0 0L18-74', '#8a5a38', 9) +
      k.at(19, -80, k.solid(k.pill(0, 0, 26, 38, 12), 'wood', 4), { angle: 14 })
  ) +
  cloth(
    k,
    'M112 54C108 20 132-4 160-6C168-22 196-24 206-8C232-4 246 22 240 54Z',
    'coral',
    'M150 4C156 18 156 32 150 46M196 2C204 16 206 32 202 46'
  ) +
  cloth(
    k,
    'M176 56C174 32 192 18 212 20C234 22 248 36 246 56Z',
    'sky',
    'M206 28C212 38 212 46 208 54',
    k.line('M190 40v.1M204 34v.1M222 36v.1M236 46v.1M200 50v.1M218 50v.1', '#ffffff', 7)
  ) +
  k.at(150, -8, k.cup(0, 0, 30, { tone: 'leaf', band: '' }), { angle: -24 }) +
  k.at(126, 50, book(k, 'orange'), { angle: 7, scale: 0.86 }) +
  k.at(184, 24, sock(k, 'plum', '#ffd98a'), { angle: 62, scale: 0.62 });

// ---- wynieść: a skunk, and something that smells worse ----

/** A wooden clothes peg that bites with its lower end at 0 0. */
const peg = (k) =>
  k.at(-4.5, 0, k.solid('M-4 2C-6-8-5-22-8-36Q-8-40-4-40H1V-2Q0 4-4 2Z', 'wood', 2), {
    angle: -4,
  }) +
  k.at(4.5, 0, k.solid('M4 2C6-8 5-22 8-36Q8-40 4-40H-1V-2Q0 4 4 2Z', '#f0bd82', 2), { angle: 4 }) +
  k.line('M-7-17H7M-7-13H7', '#7f8b9c', 3);

/** A dustbin with the middle of its foot at 0 0, 96 px high. `rattle` -1…1 lets its lid hop. */
const dustbin = (k, rattle) => {
  const can = 'M-42-92H42L36-6Q35 0 28 0H-28Q-35 0-36-6Z';
  return (
    // What was for dinner last week.
    k.at(
      -14,
      -96,
      k.line('M0 8V-34', '#f3ead6', 5) +
        k.line('M-10-6Q0-12 10-6M-9-16Q0-22 9-16M-7-26Q0-31 7-26', '#f3ead6', 4.4) +
        k.solid('M-13-36C-14-54-4-62 0-64C4-62 14-54 13-36Q0-30-13-36Z', '#f8f1e0', 3) +
        k.line('M-7-50L-1-44M-1-50L-7-44', '#8a7a68', 3),
      { angle: -16 }
    ) +
    k.solid('M4-92C2-116 22-124 34-112C46-104 42-92 36-88Z', '#8fae52', 4) +
    k.solid(can, 'steel', 8) +
    k.clip(can, k.line('M-24-90L-20 4M-8-90L-7 4M8-90L7 4M24-90L20 4', '#8593a8', 5, 0.55)) +
    k.solid(k.pill(0, -91, 94, 13, 6), 'steel', 3) +
    k.solid(
      'M28-90C40-94 53-86 52-72C47-64 43-75 37-76C32-78 32-63 26-58C21-69 22-84 28-90Z',
      '#ffd45e',
      3
    ) +
    k.at(
      14,
      -106 - 6 * Math.abs(rattle),
      k.solid('M-46 4C-40-14-16-20 0-20C16-20 40-14 46 4Q0 12-46 4Z', 'steel', 5) +
        k.line('M-9-20C-9-30 9-30 9-20', '#7f8b9c', 5),
      { angle: 15 + 5 * rattle }
    )
  );
};

/** Bad air that rises from 0 0. `u` is its phase. */
const stench = (k, u, tone = '#9ab83c') => {
  const s = Math.sin(2 * Math.PI * u) * 5;
  return k.line(
    k.d`M0 0C${-14 + s}-14 ${14 + s}-24 0-38C${-14 - s}-52 ${12 - s}-60 2-72`,
    tone,
    8.5,
    0.75 * k.hold(u, 0, 0.25, 0.6, 1)
  );
};
/** A fly around 0 0. */
const fly = (k, flap) =>
  k.oval(-4, -5 - flap, 5, 3.4, '#ffffff', 0.8) +
  k.oval(4, -5 - flap, 5, 3.4, '#ffffff', 0.8) +
  k.oval(0, 0, 5, 4, '#2b2440');

// The outline of its tail around its root, and of the white stripe in it.
const plumeEdge = [
  [14, 12],
  [-26, 20],
  [-60, 6],
  [-82, -30],
  [-88, -74],
  [-82, -114],
  [-92, -144],
  [-116, -158],
  [-98, -176],
  [-62, -176],
  [-36, -152],
  [-28, -112],
  [-32, -70],
  [-26, -40],
  [-10, -26],
  [14, -22],
];
const plumeStripe = [
  [6, 2],
  [-30, 6],
  [-58, -10],
  [-73, -44],
  [-76, -84],
  [-72, -118],
  [-84, -146],
  [-116, -158],
  [-92, -164],
  [-66, -152],
  [-52, -120],
  [-54, -82],
  [-52, -46],
  [-36, -20],
  [6, -12],
];
/**
 * A skunk who walks to the right with its feet at 0 0 and holds something in front of it. `step` is the
 * phase of its walk, `held` what is in its paws. Its snout is in the grip of a peg.
 */
function skunk(k, step, held) {
  const cry = (2 * step) % 1;
  const pace = Math.sin(2 * Math.PI * step);
  const bob = 4 * Math.abs(pace);
  const sway = Math.sin(2 * Math.PI * step + 0.8);
  const plume = through(k, plumeEdge, true);
  const stripe = through(k, plumeStripe, true);
  const foot = (side) => {
    const lift = Math.max(0, side * pace);
    return k.at(
      14 * side * Math.cos(2 * Math.PI * step) + 2,
      -9 * lift,
      k.line('M0-24V-8', '#231f3a', 24) +
        k.solid('M-15-13C-14-20 8-20 18-12C24-6 20 0 14 0H-10C-16 0-17-6-15-13Z', 'coat', 3),
      { angle: -10 * lift }
    );
  };
  const body =
    'M-6-122C26-124 40-94 42-62C44-32 30-12 2-12C-28-12-42-34-40-64C-38-96-28-120-6-122Z';
  const arm = (dy, tone, deep) =>
    limb(k, k.d`M10 ${-96 + dy}Q50 ${-72 + dy} 92 ${-86 + dy}`, tone, deep, 22) +
    k.solid(k.disc(92, -87 + dy, 13), 'coat', 3);
  return (
    foot(-1) +
    k.at(
      0,
      -bob,
      k.at(-20, -30, k.solid(plume, 'coat', 9) + k.path(stripe, '#fbf8ff'), {
        angle: 3.5 * sway - 2,
      }) +
        arm(-6, '#3a3458', '#1d1932') +
        held +
        k.solid(body, 'coat', 8) +
        k.clip(body, k.path('M-44-130C-20-126-16-90-22-60C-26-40-30-30-50-28Z', '#fbf8ff')) +
        k.at(
          2,
          -120,
          k.solid(k.disc(-22, -62, 13), 'coat', 3) +
            k.solid(k.disc(14, -70, 13), 'coat', 3) +
            k.solid(
              'M-38-24C-42-58-14-76 14-70C38-66 50-48 60-36C74-30 80-16 70-9C56 4 36 10 12 10C-16 10-36 0-38-24Z',
              'coat',
              8
            ) +
            k.path(
              'M66-34C48-54 30-72 4-72C-22-72-42-54-40-22C-38-8-34 0-26 6C-30-24-24-50 0-54C24-58 50-48 66-34Z',
              '#fbf8ff'
            ) +
            eye(k, 10, -27, 11.5, {
              look: [0.9, 0.2],
              lid: 0.3,
              slant: 0.5,
              skin: '#57507c',
              ink: '#120f22',
            }) +
            eye(k, 40, -29, 10.5, {
              look: [0.9, 0.2],
              lid: 0.3,
              slant: -0.5,
              skin: '#4b4570',
              ink: '#120f22',
            }) +
            // It holds its breath, and its eyes water.
            k.at(
              3,
              -11 + 5 * cry,
              k.path('M0-8C5-2 7 1 7 4A7 7 0 0 1-7 4C-7 1-5-2 0-8Z', '#7cc4f2') +
                k.line('M-3 3Q-3 6-0.5 7', '#ffffff', 2, 0.9),
              { opacity: 1 - 0.6 * cry }
            ) +
            k.line('M30 4Q38-2 47 1', '#fbf8ff', 4) +
            k.oval(74, -22, 8, 7, '#0f0c1c') +
            k.at(69, -26, peg(k), { angle: 9 + 4 * sway, scale: 1.2 }),
          { angle: -9 + 2.5 * sway }
        ) +
        arm(0, '#4d4670', '#231f3a')
    ) +
    foot(1)
  );
}

/** A tulip in a vase on a little table that stands at 0 0. `droop` 0…1 lets it hang its head. */
const tulip = (k, droop) => {
  const a = (4 + 128 * droop) * radians;
  const [cx, cy] = [10 * Math.sin(a), -150 - 34];
  const [x, y] = [44 * Math.sin(a) * (0.6 + 0.4 * droop), cy - 26 * Math.cos(a) + 6 * droop];
  return (
    k.line('M-26 0L-18-66M26 0L18-66', '#8a4f2a', 9) +
    k.solid(k.pill(0, -70, 84, 14, 6), 'wood', 4) +
    k.line(k.d`M0-104C0-140 ${cx} ${cy} ${x} ${y}`, '#4f9c68', 7) +
    k.solid(
      k.d`M2-116C${18 + 14 * droop}-140 ${30 + 12 * droop} ${-142 + 34 * droop} ${40 + 6 * droop} ${-150 + 52 * droop}C${36 + 6 * droop} ${-124 + 34 * droop} 20-110 2-116Z`,
      'leaf',
      3
    ) +
    k.at(
      x,
      y,
      k.solid(
        'M-18-2C-24-20-20-34-16-40L-7-28L0-42L7-28L16-40C20-34 24-20 18-2C12 10-12 10-18-2Z',
        'coral',
        5
      ) +
        (droop > 0.4
          ? k.line('M-10-12Q-6-9-3-12M4-12Q7-9 11-12M-4-3Q0-6 5-3', brown, 2.8)
          : k.line('M-10-11Q-7-15-3-11M4-11Q7-15 11-11M-4-5Q0-1 5-5', brown, 2.8)),
      { angle: a / radians }
    ) +
    k.solid(
      'M-15-116C-10-110-10-106-17-98C-24-88-20-77-10-77H10C20-77 24-88 17-98C10-106 10-110 15-116Z',
      'sky',
      4
    ) +
    k.line('M-12-94Q-14-88-11-84', '#ffffff', 3.4, 0.9)
  );
};

// ---- podlać: a sunflower that gets more than it asked for ----

/**
 * A sunflower around the middle of its face. `fresh` 0…1 lets it bloom, `dive` 0…1 puts a mask and a
 * snorkel on it.
 */
function sunflower(k, { fresh, dive, look, joy = 0, wide = 1, lid = 0, mood }) {
  const ring = (count, shift, r, tone, size) =>
    range(count)
      .map((i) => {
        const angle = (360 * i) / count + shift;
        const a = angle * radians;
        return k.at(r * Math.sin(a), -r * Math.cos(a), again(k, tone, 0, 0), {
          angle,
          scale: size * k.lerp(0.72, 1, fresh),
        });
      })
      .join('');
  const mouths = {
    thirsty: () =>
      k.path('M-14 22Q0 14 14 22Q12 32 0 32Q-12 32-14 22Z', '#4a1a0e') +
      k.solid('M-6 27C-7 44 11 46 10 27Z', blush, 2),
    glad: () =>
      k.path('M-18 18Q0 26 18 18Q15 38 0 38Q-15 38-18 18Z', '#4a1a0e') + k.oval(0, 34, 8, 4, blush),
    enough: () => k.oval(0, 26, 8, 9, '#4a1a0e'),
    under: () => k.line('M-12 26H8', '#4a1a0e', 5),
  };
  const strap = k.line('M-50-8Q0-22 50-8', '#24284a', 9);
  const frame =
    'M-40-24C-40-32-34-34-26-34H26C34-34 40-32 40-24V-2C40 10 32 13 22 13C10 13 8 5 0 5C-8 5-10 13-22 13C-32 13-40 10-40-2Z';
  const glass =
    'M-33-22C-33-26-30-27-26-27H26C30-27 33-26 33-22V-3C33 4 28 6 22 6C12 6 10-2 0-2C-10-2-12 6-22 6C-28 6-33 4-33-3Z';
  const mask = () =>
    k.at(
      0,
      -110 * (1 - dive),
      strap +
        k.solid(frame, 'coral', 4) +
        k.path(glass, '#bfe9f6') +
        k.line('M-26-20L-20-24M10-20L18-25', '#ffffff', 4, 0.9) +
        k.line('M10 26C34 32 54 26 54 4V-62', '#24284a', 13) +
        k.line('M10 25C33 31 52 25 52 4V-60', '#5a628f', 6) +
        k.solid(k.pill(54, -66, 17, 24, 6), 'coral', 3),
      { opacity: Math.min(1, 2 * dive) }
    );
  const under = dive > 0.85;
  return (
    ring(12, 15, 40, 'petal-far', 1.04) +
    ring(12, 0, 38, 'petal-near', 1) +
    k.at(0, 0, fresh < 0.98 ? ring(12, 0, 38, 'petal-dry', 0.98) : '', {
      opacity: Math.min(1, 1.15 * (1 - fresh)),
    }) +
    k.solid(k.disc(0, 0, 47), 'seed', 6) +
    k.line(k.disc(0, 0, 41), '#8a4b25', 3, 0.4) +
    both((side) => k.oval(30 * side, 13, 8, 5.6, '#f0785c', 0.7)) +
    mouths[mood]() +
    (dive > 0.02 ? mask() : '') +
    // The eyes stay where they are, whether the mask comes or goes.
    both((side) =>
      eye(k, 17 * side, under ? -10 : -6, under ? 10 : 11.5, {
        ...{ look, joy, wide, slant: under ? 0 : 0.4 * side },
        ...{ lid: under ? 0.42 : lid, skin: under ? '#8ccfe4' : '#c07a3f', ink: '#4a1a0e' },
      })
    )
  );
}

/** A watering can that looks to the left, its handle around 0 0. The rose of its spout is at -150 34. */
const wateringCan = (k) =>
  k.line('M34-6C44-64-52-66-48-8', '#1f6f78', 14) +
  k.line('M33-8C41-60-49-62-46-10', '#5cc4bd', 8) +
  k.line('M34 8C78-4 84 66 34 66', '#1f6f78', 13) +
  k.line('M34 7C74-3 80 62 34 64', '#5cc4bd', 7) +
  k.solid('M-44 44C-84 50-104 34-128 14L-140 22C-116 54-92 82-44 78Z', 'teal', 5) +
  k.at(
    -138,
    16,
    k.solid('M-20-8C-20-14 20-14 20-8L10 14H-10Z', 'teal', 3) +
      k.solid('M-22-9C-20-18 20-18 22-9C20-2-20-2-22-9Z', 'gold', 2),
    { angle: -52 }
  ) +
  k.solid('M-50-8H38L44 86Q44 94 36 94H-48Q-56 94-56 86Z', 'teal', 8) +
  k.solid(k.pill(-6, -8, 98, 14, 6), 'teal', 4) +
  k.line('M-40 10L-44 74', '#e2fff7', 6, 0.6) +
  k.at(0, 44, k.heart(0, 0, 14, 'coral'));

/** A bee with a straw hat around the middle of its body. It looks to the left. */
function bee(k, flap) {
  const body = 'M-30 2C-30-20-8-28 12-24C32-20 42-6 42 4C42 14 30 26 10 26C-12 26-30 20-30 2Z';
  const wing = (x, angle, size) =>
    k.at(
      x,
      -20,
      k.path('M0 2C-22-12-22-48 0-54C22-48 22-12 0 2Z', '#ffffff', 0.72) +
        k.line('M0-6V-40', '#c9d8f2', 3),
      {
        angle: angle + 16 * flap,
        scale: size,
      }
    );
  return (
    wing(14, 36, 0.78) +
    k.path('M40 0L56 4L40 9Z', '#3a2333') +
    k.solid(body, 'gold', 6) +
    k.clip(
      body,
      k.path(
        'M8-40C16-20 16 10 8 40H20C28 10 28-20 20-40ZM30-40C37-20 37 10 30 40H42V-40Z',
        '#3a2333'
      )
    ) +
    k.solid(k.disc(-24, -2, 21), 'gold', 4) +
    k.line('M-34-20C-40-34-48-36-54-32M-22-22C-24-36-30-42-38-42', '#3a2333', 3.6) +
    k.solid(k.disc(-55, -31, 4.4), '#3a2333', 1) +
    k.solid(k.disc(-39, -43, 4.4), '#3a2333', 1) +
    eye(k, -34, -4, 7, { look: [-0.9, 0.7] }) +
    eye(k, -17, -4, 7, { look: [-0.9, 0.7] }) +
    k.oval(-10, 7, 5, 3.6, blush) +
    k.path('M-32 7Q-26 10-20 7Q-21 14-26 14Q-31 14-32 7Z', throat) +
    k.at(
      -20,
      -21,
      k.solid('M-32 4C-24-4 24-4 32 4C22 11-22 11-32 4Z', '#f2cf86', 3) +
        k.solid('M-16 2C-18-20 18-20 16 2Q0 7-16 2Z', '#f2cf86', 3) +
        k.line('M-15 0Q0 5 15 0', 'coral', 5),
      { angle: -10 }
    ) +
    wing(2, 6, 0.9)
  );
}

export const pictures = {
  // A cat in a sack: many languages know it. Nobody has put this one there. It is warm, dark and quiet.
  worek: {
    ms: 6000,
    still: 0.73,
    draw(t, k) {
      const paints =
        k.gradient('plastic', ['#6d73a3', '#363a62', '#1c1f3f']) +
        k.gradient('depth', ['#15172f', '#23264a', '#3a3f6b'], 'x2="0" y2="1"');
      const [out, back] = [0.31, 0.8];
      const open = k.pop(t, out, out + 0.08) * (1 - k.ramp(t, back + 0.02, back + 0.08));
      // He pops up, but not so high that his legs come out of the bag.
      const rise = 1 - k.pop(t, out, out + 0.11);
      const down = 170 * (rise * (rise < 0 ? 0.25 : 1) + k.ramp(t, back - 0.02, back + 0.06));
      const jump = k.shake(t, out, out + 0.14, 2) - 0.7 * k.shake(t, back + 0.07, back + 0.15, 2);
      const knock = (at, turn) => [turn, 30 * k.beat(t, at, at + 0.07)];
      const bumps = [
        knock(0.02, -72),
        knock(0.075, 66),
        knock(0.13, -40),
        knock(0.18, 48),
        knock(0.23, -10),
      ];
      const wobble = 0.14 * bumps.reduce((sum, [turn, push]) => sum + Math.sign(turn) * push, 0);
      const [behind, front] = binBag(k, { open, bumps });
      // His tail is the one in the hole, and nobody has two.
      const cat = k
        .actor('rudek', 'signature', k.span(t, 0.36, 0.84), {
          ...{ x: 0, y: -74, height: 205, shadow: 0 },
        })
        .replace(ownTail, '');
      // The neck of the bag is narrow at first: below its corners nobody looks out at the sides.
      const [neck, corner] = [k.lerp(15, 89, open), k.lerp(-227, -166, open)];
      const mouth = k.d`M-150-420H150V${corner}H${neck}V-100H${-neck}V${corner}H-150Z`;
      return (
        k.backdrop('mint') +
        paints +
        k.at(
          224,
          321,
          behind +
            (down < 150 ? k.clip(mouth, k.at(0, down, cat)) : '') +
            front +
            k.at(k.lerp(111, 122, open), -48, catTail(k, k.swing(t, 2))),
          { sx: 1 + 0.05 * jump, sy: 1 - 0.06 * jump, angle: wobble }
        )
      );
    },
  },

  // What a raccoon gets hold of, it washes, until it is white. Even its own mask.
  zmywać: {
    ms: 6500,
    still: 0.14,
    draw(t, k) {
      const paints =
        k.gradient('coon', ['#d3d8e6', '#a3abc4', '#737b9f']) +
        k.gradient('coal', ['#4b4568', '#332e4c', '#241f3a']) +
        k.gradient('tub', ['#7fdad0', '#37a8a8', '#21777f']) +
        Object.entries(stains)
          .map(([name, stain]) => once(k, 'dish-' + name, sidePlate(k, stain(k))))
          .join('') +
        once(k, 'dish-clean', sidePlate(k));
      const go = (...keys) => track(k, t, keys);
      const [taken, landed] = [0.865, 0.84];
      const work = k.hold(t, 0.03, 0.06, 0.4, 0.43);
      const turn = 2 * Math.PI * 3.25 * k.span(t, 0.04, 0.42) - 2.2;

      // The plate: clean on its way to the right, or dirty on its way from the left.
      const [high, low] = [182, 234];
      const old = t >= landed;
      const show = k.hold(t, 0.42, 0.46, 0.7, 0.75);
      const dish = old
        ? {
            x: go([taken, 66], [0.925, 240]),
            y: go([taken, high - 2], [0.925, 112], [0.945, 112], [0.99, 224]),
            flat: go([taken, 0.17], [0.915, 1]),
          }
        : {
            x: go([0.74, 240], [landed, 416]),
            y:
              go([0.42, 224], [0.46, 214], [0.7, 214], [0.75, 206], [landed, low - 17]) -
              26 * k.beat(t, 0.74, landed),
            flat: go([0.77, 1], [landed, 0.17]),
          };
      const spots = leftovers.map((_, i) =>
        old ? 1 : 1 - k.ramp(t, 0.1 + 0.062 * i, 0.135 + 0.062 * i)
      );

      const rub = [dish.x + 27 * Math.cos(turn) - 6, dish.y + 24 * Math.sin(turn) + 4];
      const free = [
        go(
          [0, 150],
          [0.045, 204],
          [0.42, 204],
          [0.47, 158],
          [0.5, 150],
          [0.53, 148],
          [0.6, 224],
          [0.645, 146],
          [0.79, 146],
          [0.82, 150],
          [0.86, 104],
          [taken + 0.002, 104],
          [0.925, 188],
          [0.945, 188],
          [0.985, 186],
          [1, 150]
        ),
        go(
          [0, 330],
          [0.045, 224],
          [0.42, 224],
          [0.47, 226],
          [0.5, 150],
          [0.53, 84],
          [0.6, 88],
          [0.645, 196],
          [0.78, 196],
          [0.82, 330],
          [0.86, high + 6],
          [taken + 0.002, high + 6],
          [0.925, 124],
          [0.945, 124],
          [0.985, 226],
          [1, 330]
        ),
      ];
      const left = [0, 1].map((i) => k.lerp(free[i], rub[i], work));
      const right = [
        go([0.74, 294], [landed, 430], [0.87, 420], [0.94, 300], [1, 294]),
        go(
          [0.42, 232],
          [0.46, 222],
          [0.7, 222],
          [0.75, 214],
          [landed, low - 22],
          [0.87, 200],
          [0.94, 240],
          [1, 232]
        ) -
          26 * k.beat(t, 0.74, landed),
      ];
      const black = k.ramp(t, 0.535, 0.59) * (t < 0.83 ? 1 : 0);
      const armed = t < 0.81 || t > 0.985;

      /** An arm in a glove from the shoulder to a hand. The elbow is given from the hand. */
      const arm = (shoulder, hand, [ex, ey], held = '') => {
        const elbow = [hand[0] + ex, hand[1] + ey];
        const far = Math.hypot(ex, ey) || 1;
        const wrist = [hand[0] + (28 * ex) / far, hand[1] + (28 * ey) / far];
        const angle = Math.atan2(-ey, -ex) / radians + 90;
        return (
          limb(
            k,
            k.d`M${shoulder[0]} ${shoulder[1]}Q${elbow[0]} ${elbow[1]} ${wrist[0]} ${wrist[1]}`,
            '#aab2ca',
            '#6a7196',
            31
          ) + k.at(...hand, k.at(2, -20, held) + glove(k), { angle, scale: 1.02 })
        );
      };
      const leftElbow = [
        go(
          [0.42, -62],
          [0.47, -40],
          [0.53, -52],
          [0.6, -84],
          [0.645, -14],
          [0.8, -14],
          [0.86, 40],
          [0.92, -30],
          [0.98, -58]
        ),
        go(
          [0.42, 34],
          [0.47, 60],
          [0.53, 60],
          [0.6, 44],
          [0.645, 62],
          [0.8, 62],
          [0.86, 40],
          [0.92, 66],
          [0.98, 36]
        ),
      ];

      // On the left somebody brings the next one, on the right the pile sinks into the foam.
      const pile = ['red', 'gold', 'green', 'red', 'gold', 'red', 'green', 'gold', 'red', 'gold'];
      const heap = pile.map((name, i) =>
        i === 0 && t >= taken
          ? ''
          : again(k, 'dish-' + name, 64 + [2, -6, 5, -3, 7, -4, 3, -7, 0, 4][i], high + 15 * i)
      );
      const brings = k.hold(t, 0.915, 0.955, 0.97, 0.995);
      const thrown = 64 + 2 - 170 * (1 - k.ramp(t, 0.915, 0.955));
      const guest =
        brings > 0.01
          ? (t < 0.97
              ? again(k, 'dish-red', thrown, high - 22 * (1 - k.ramp(t, 0.94, 0.965)))
              : '') +
            k.hand(66 - 170 * (1 - brings) - 14, high - 8 - 22 * (1 - k.ramp(t, 0.94, 0.965)), 62, {
              pose: 'grab',
              angle: 90,
              whose: 'szarlotka',
            })
          : '';
      const clink = t >= landed ? 2.4 * k.shake(t, landed, landed + 0.05, 2) : 0;
      const sink = 15 * k.ramp(t, 0.9, 0.99);
      const clean = range(8).map((i) =>
        i === 0 && !old
          ? ''
          : again(k, 'dish-clean', 416 + (i % 2 ? clink : -clink), low + 15 * (i - 1) + sink)
      );

      const bob = 2.5 * work * k.swing(t, 13) + 1.5 * k.swing(t, 1);
      const seen = k.hold(t, 0.645, 0.66, 0.76, 0.78);
      const face = raccoon(k, {
        mask: 1 - k.ramp(t, 0.525, 0.6) + k.ramp(t, 0.926, 0.956),
        look:
          seen > 0.4
            ? [-0.9, 0.9]
            : t > 0.79 && t < landed
              ? [1, 0.7]
              : t >= landed && t < 0.9
                ? [-1, 0.5]
                : [0.1 * Math.cos(turn) * work, 0.95],
        joy: k.hold(t, 0.43, 0.435, 0.61, 0.615),
        wide: 1 + 0.25 * seen,
        tongue: work,
        gasp: k.hold(t, 0.655, 0.66, 0.77, 0.775),
        tilt:
          4 * work * k.swing(t, 6.5) +
          go([0.5, 0], [0.55, 5], [0.62, 0], [0.66, -5], [0.76, -5], [0.8, 0]),
      });
      const shines = k.beat(t, 0.43, 0.5);
      const suds = range(9).map((i) => {
        const u = (t * 2 + i * 0.37) % 1;
        const from = i % 2 ? 122 + ((i * 17) % 42) : 318 + ((i * 13) % 46);
        return bubble(
          k,
          from + 14 * Math.sin(6 * u + i),
          280 - 190 * u,
          (4 + ((i * 5) % 7)) * k.hold(u, 0, 0.15, 0.8, 0.98) + 0.01
        );
      });
      const swell = 2 * k.swing(t, 2);
      return (
        k.backdrop('butter', { to: 'mint', by: 0.62, ground: 284 }) +
        paints +
        heap.reverse().join('') +
        (t >= 0.97 ? again(k, 'dish-red', 66, high) : '') +
        clean.reverse().join('') +
        k.solid(
          'M178 178C160 220 150 270 152 330H328C330 270 320 220 302 178C280 156 200 156 178 178Z',
          'coon',
          9
        ) +
        k.solid(
          'M196 176C190 230 184 280 184 330H296C296 280 290 230 284 176Q240 206 196 176Z',
          'blue',
          7
        ) +
        k.line('M212 214v.1M240 226v.1M268 214v.1M226 250v.1M254 250v.1', '#cfe4fb', 8) +
        k.at(240, 106 + bob, face) +
        arm([300, 190], right, [48, 26]) +
        k.at(dish.x, dish.y, plate(k, 54, spots), {
          sy: dish.flat,
          scale: 1 + 0.05 * show,
          angle: 3 * work * k.swing(t, 13),
        }) +
        k.sparkle(dish.x - 40, dish.y - 40, 28 * shines, '#ffd45e') +
        k.sparkle(dish.x + 42, dish.y + 20, 19 * k.beat(t, 0.46, 0.53), '#ffd45e') +
        // Its hand goes into the foam, and nobody sees it come out below.
        k.clip(
          'M-20-20H500V312H-20Z',
          arm([180, 190], left, leftElbow, armed ? sponge(k, black) : '')
        ) +
        k.solid('M112 300H368L352 380H128Z', 'tub', 9) +
        k.solid(k.pill(240, 302, 276, 20, 10), 'tub', 4) +
        foam(k, [
          [128, 300, 22],
          [160, 290, 25 + swell],
          [196, 284, 27],
          [236, 288, 25 - swell],
          [276, 284, 28],
          [314, 290, 25 + swell],
          [350, 300, 22],
          [182, 306, 24],
          [220, 308, 22],
          [262, 308, 24],
          [300, 310, 21],
          [30, 330, 22],
          [66, 324, 25],
          [102, 328, 24],
          [378, 328, 23],
          [414, 322, 26],
          [450, 330, 22],
        ]) +
        suds.join('') +
        guest
      );
    },
  },

  // It eats everything on its way: the dust, and then its own cable. That was the end of the meal.
  odkurzacz: {
    ms: 6500,
    still: 0.485,
    draw(t, k) {
      const paints =
        k.halo('lamp', '#8ff0a0', 0.8) + k.gradient('dust', ['#d9d3e6', '#b3abc8', '#857ba3']);
      const go = (...keys) => track(k, t, keys);
      const [pops, dies, wakes] = [0.46, 0.54, 0.945];
      const on =
        t < dies
          ? 1
          : t < wakes
            ? 1 - k.ramp(t, dies, dies + 0.05)
            : k.ramp(t, wakes, wakes + 0.02);
      const hum = on * k.swing(t, 60);

      // The nozzle, and the bend above it.
      const x = go(
        [0.02, 318],
        [0.075, 334],
        [0.13, 352],
        [0.17, 374],
        [0.24, 392],
        [0.8, 392],
        [0.93, 318]
      );
      const limp = 1 - on;
      const top = [
        go([0.02, 296], [0.24, 330], [0.8, 330], [0.93, 296]) + 14 * limp,
        92 + 34 * limp + 0.8 * hum,
      ];
      const foot = [x, 318 - 40];
      const root = [252, 253 + 6 * limp];
      const hose = [
        root,
        [284 + 4 * limp, 260 + 12 * limp],
        [298 + 2 * limp, 212 + 26 * limp],
        [top[0] - 50, 152 + 34 * limp],
        [top[0] - 47, top[1] + 10],
        [top[0] - 25, top[1] - 19],
        [top[0] - 1, top[1] - 6],
        [top[0] + 6, top[1] + 18],
      ];
      // What it has swallowed goes through the hose as a lump.
      const meals = [
        [0.105, 12],
        [0.195, 12],
        [0.285, 8],
        [0.32, 8],
        [0.355, 8],
        [0.39, 8],
        [0.425, 8],
      ].map(([at, size]) => [k.span(t, at, at + 0.11), size]);
      const lump = (u) =>
        meals.reduce((sum, [v, size]) => {
          const off = (1 - u - (1.5 * v - 0.25)) / 0.085;
          return v > 0 && v < 1 ? sum + size * Math.exp(-off * off) : sum;
        }, 0);
      // The bend at the top is tight and has less room for it.
      const room = (u) => 1 - 0.6 * Math.exp(-(((u - 0.74) / 0.14) ** 2));
      const wide = (u) => (14 + room(u) * lump(u)) * taper(u, 0.93) * taper(1 - u, 0.93);
      const ribs = along(hose, 28)
        .slice(1, -2)
        .map(({ x: px, y: py, u, left }) => {
          const w = wide(u) - 1.5;
          return k.d`M${px + w * left[0]} ${py + w * left[1]}L${px - w * left[0]} ${py - w * left[1]}`;
        });
      const tube = k.d`M${top[0]} ${top[1]}L${foot[0]} ${foot[1]}`;

      // The cable from the back of the machine over the floor to the wall. It gets tight.
      const grab = k.ramp(t, 0.235, 0.26) * (1 - k.ramp(t, 0.84, 0.93));
      const tight = k.ramp(t, 0.26, 0.45) * (1 - k.ramp(t, 0.8, 0.93));
      const bite = [k.lerp(424, x + 26, grab), k.lerp(338, 315, grab)];
      const socket = [421, 168];
      const slack = [[24, 268], [10, 306], [60, 340], [190, 345], [320, 341], bite];
      const taut = [[24, 268], [14, 300], [70, 324], [190, 326], [310, 322], bite];
      const out = t >= pops && t < 0.93;
      const flies = k.span(t, pops, pops + 0.035);
      const brings = k.ramp(t, 0.82, 0.93);
      const hung = [x + 40, 309];
      const spot = out
        ? t < 0.82
          ? [
              k.lerp(socket[0], hung[0], flies),
              k.lerp(socket[1], hung[1], flies ** 2) - 30 * Math.sin(Math.PI * flies),
            ]
          : [
              k.lerp(hung[0], socket[0], brings),
              k.lerp(hung[1], socket[1], brings) - 20 * Math.sin(Math.PI * brings),
            ]
        : [socket[0] + tight * 1.2 * k.swing(t, 70) * (t < pops ? 1 : 0), socket[1]];
      const turn = out ? (t < 0.82 ? 235 * flies : k.lerp(235, 360, brings)) : 0;
      const end = [
        spot[0] - 32 * Math.sin(turn * radians),
        spot[1] + 32 * Math.cos(turn * radians),
      ];
      const loose = 1 - (t < pops ? tight : t < 0.82 ? 1 : 1 - brings);
      const half = [
        k.lerp((bite[0] + end[0]) / 2, 462, loose),
        k.lerp((bite[1] + end[1]) / 2, 312, loose),
      ];
      // Behind a plug that falls, and behind one that lies there, the cable makes an arch.
      const arch = out ? k.ramp(flies, 0.3, 0.75) * (1 - k.ramp(t, 0.82, 0.86)) : 0;
      const lies = k.ramp(flies, 0.7, 1);
      const last = [
        [0, 448 - end[0], 246 - end[1], 436 - end[0], 276 - end[1]],
        [0.5, 22, 5, -2, -29],
        [0.8, 13, -15, 16, -15],
      ].map(([u, fx, fy, lx, ly]) => [
        k.lerp(k.lerp(half[0], end[0], u), end[0] + k.lerp(fx, lx, lies), arch),
        k.lerp(k.lerp(half[1], end[1], u), end[1] + k.lerp(fy, ly, lies), arch),
      ]);
      const way = through(k, [...between(k, slack, taut, tight), ...last, end]);
      const cable = k.line(way, '#a83a32', 9) + k.at(-1, -1.4, k.line(way, '#f0694b', 6));

      // Two dust bunnies: into the nozzle, and out again when the lights are out.
      const bunnies = [
        [372, 0.055, 0.67],
        [420, 0.145, 0.73],
      ].map(([home, goes, comes], i) => {
        const [gone, back] = [k.span(t, goes, goes + 0.05), k.span(t, comes, comes + 0.09)];
        if (gone >= 1 && back <= 0) return '';
        const u = back > 0 ? 1 - back : gone * gone;
        const hop = back > 0 ? 40 * Math.sin(Math.PI * back) : 0;
        const fear = back > 0 || t > 0.94 ? 0 : 1;
        const shiver = fear * 1.6 * k.swing(t, 40, i / 2);
        return k.at(
          k.lerp(home, x, u) + shiver,
          318 - hop,
          dustBunny(k, {
            gasp: fear * (t > goes - 0.03 ? 1 : 0),
            joy: back > 0 && t < 0.92 ? 1 : 0,
            look: [-0.9, 0],
          }),
          { sx: 1 - 0.75 * u, sy: 1 - 0.5 * u }
        );
      });
      const shock = k.hold(t, 0.4, 0.42, dies, dies + 0.01);
      const face = {
        on,
        look: t < 0.5 ? [0.9, 0.5 - 0.3 * shock] : [0.9, -0.1],
        joy:
          k.hold(t, 0.115, 0.12, 0.14, 0.145) +
          k.hold(t, 0.205, 0.21, 0.23, 0.235) +
          k.hold(t, 0.28, 0.285, 0.39, 0.395),
        wide: 1 + 0.25 * shock,
        gasp: shock,
      };
      const gulp = [0.205, 0.295].reduce((sum, at) => sum + k.beat(t, at, at + 0.05), 0);
      return (
        k.backdrop('butter') +
        paints +
        k.path(k.pill(socket[0] + 3, socket[1] + 5, 66, 66, 16), '#8a5214', 0.2) +
        k.solid(k.pill(socket[0], socket[1], 64, 64, 16), 'paper', 5) +
        k.inset(
          k.disc(socket[0], socket[1], 22),
          '#f3e6cf',
          5,
          k.line(k.d`M${socket[0] - 6} ${socket[1]}v.1M${socket[0] + 6} ${socket[1]}v.1`, brown, 6)
        ) +
        k.shadow(134, 320, 150) +
        k.shadow(x, 320, 56) +
        k.burst(socket[0], socket[1], 44, k.span(t, pops - 0.012, pops + 0.11), {
          count: 9,
          tone: 'coral',
          width: 8,
        }) +
        bunnies.join('') +
        k.at(134, 320 + 5 * limp, vacuum(k, face), {
          sx: 1 + 0.03 * gulp + 0.004 * hum,
          sy: 1 - 0.035 * limp + 0.045 * gulp,
        }) +
        cable +
        k.at(...spot, plug(k), { angle: turn }) +
        k.line(tube, '#6d7b92', 17) +
        k.at(-1.6, -1, k.line(tube, '#c6cfd8', 11)) +
        k.at(-3.4, -1, k.line(tube, '#ffffff', 3, 0.9)) +
        k.at(x, 318, nozzle(k), { angle: 1.2 * hum }) +
        k.solid(ribbon(k, hose, wide, 26), 'navy', 5) +
        k.line(ribs.join(''), '#7f88b8', 3.4, 0.55) +
        k.at(248, 254 + 5 * limp, k.solid(k.pill(0, 0, 24, 46, 10), 'gold', 5)) +
        k.at(
          ...foot.map((v, i) => k.lerp(top[i], v, 0.16)),
          k.solid(k.pill(0, 0, 24, 52, 10), 'coral', 4),
          {
            angle: Math.atan2(top[0] - foot[0], foot[1] - top[1]) / radians,
          }
        ) +
        (t > 0.79 && t < 0.99
          ? k.hand(
              spot[0] + 8 + 110 * (1 - k.ramp(t, 0.79, 0.825) + k.ramp(t, 0.945, 0.985)),
              spot[1] + 24,
              74,
              { pose: 'grab', angle: 270, whose: 'teodor' }
            )
          : '')
      );
    },
  },

  // The first otter on the summit. And then somebody brings another armful.
  pranie: {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const go = (...keys) => track(k, t, keys);
      const [lands, sinks] = [0.625, 0.89];
      const thud = k.shake(t, lands, lands + 0.13, 2);
      const up = k.ramp(t, 0.05, 0.17);
      const top = -214;
      const [behind, before] = armful(k);
      const falls = k.span(t, lands - 0.07, lands) ** 2;
      const sunk = k.ramp(t, sinks, 0.985);
      const heap = [0, top + 42 - 330 * (1 - falls) + 160 * sunk];
      const heapSize = { sx: (1 + 0.1 * thud) * (1 - 0.4 * sunk), sy: 1 - 0.12 * thud };
      const out = Math.min(1.03, k.pop(t, 0.7, 0.76));
      const hat = k.at(2, 6, sock(k, 'coral', '#fffaf0'), { scale: 0.58, angle: 156 });
      const climber = () =>
        k.actor('karolina', 'lesson_complete', k.span(t, 0.2, 0.56), {
          ...{ x: -12, y: top + 6 + 112 * (1 - up), height: 100, shadow: 0 },
          sy: 1 - 0.4 * k.ramp(t, lands - 0.02, lands),
          gaze: { x: 0, y: t > 0.56 ? -1 : 0 },
        });
      const found = () =>
        k.clip(
          'M-120-220H120V-24H-120Z',
          k.actor('karolina', 'try_again', 0.42, {
            ...{ x: -2, y: -10 + 90 * (1 - out), height: 116, shadow: 0, wear: hat },
          })
        );
      // The flag stands on the summit. Then it sticks out of the armful.
      const pole =
        t < lands
          ? [30, top + 8 + 112 * (1 - up), go([0.17, 14], [0.22, 5])]
          : [heap[0] + 58, heap[1] - 40, 38 + 5 * thud];
      const cloud = (x, y, w, i) => k.cloud(x + 5 * k.swing(t, 1, i), y, w);
      return (
        k.backdrop('sky') +
        cloud(66, 116, 92, 0) +
        cloud(420, 158, 80, 0.4) +
        k.at(
          240,
          330,
          (up > 0.02 && sunk < 1 ? k.at(pole[0], pole[1], flag(k, t), { angle: pole[2] }) : '') +
            (up > 0.02 && t < lands ? climber() : '') +
            (t > lands - 0.07 && sunk < 1
              ? k.at(...heap, behind + (t > 0.69 ? found() : '') + before, heapSize)
              : '') +
            laundry(k),
          { sx: 1 + 0.02 * thud, sy: 1 - 0.035 * thud }
        ) +
        k.puff(140, 150, 34, k.span(t, lands, lands + 0.13)) +
        k.puff(342, 150, 34, k.span(t, lands, lands + 0.13))
      );
    },
  },

  // Its mouth is full, and everybody has just one more cup for it. Until it has to sneeze.
  zlew: {
    ms: 6000,
    still: 0.29,
    draw(t, k) {
      const paints =
        k.gradient('bowl', ['#6b7a90', '#8d9bae', '#b4c0cd'], 'x2="0" y2="1"') +
        k.gradient('china', ['#ffffff', '#f3f5fa', '#c9d2e4']);
      const go = (...keys) => track(k, t, keys);
      const [put, bang] = [0.26, 0.565];
      const strain = k.ramp(t, 0.36, 0.54) * (1 - k.ramp(t, bang, bang + 0.02));
      const shiver = strain * k.swing(t, 45);
      const flight = k.span(t, bang, bang + 0.13);
      const clatter =
        k.shake(t, bang + 0.13, bang + 0.22, 3) + 0.5 * k.shake(t, put, put + 0.06, 2);
      const pile = dishes.map(({ x, y, jump, turn, art }, i) => {
        const late = Math.min(1, flight * (1.5 - 0.1 * i));
        const high = 4 * late * (1 - late);
        return k.at(x + 1.4 * shiver * (i % 2 ? 1 : -1), y - jump * high - 9 * strain, art(k), {
          angle: turn + 26 * Math.sign(turn) * high + 2.4 * clatter * (i % 2 ? 1 : -1),
        });
      });
      // One more cup comes from above, and goes back there.
      const spot = [98, -40];
      const [far, near] = [go([0.07, 1], [put, 0]), k.span(t, bang, bang + 0.16)];
      const cup =
        t > 0.07 && near < 1
          ? k.at(
              spot[0] + 90 * far + 40 * near,
              spot[1] - 9 * strain - 210 * far - 420 * near + 60 * near * near,
              k.cup(0, 30, 58, { tone: 'plum', band: 'gold' }),
              { angle: 5 + 14 * far + 2 * clatter * (near ? 0 : 1) + 420 * near }
            )
          : '';
      const gone = go([put + 0.02, 0], [0.38, 1]);
      const paw = (u) => [240 + spot[0] + 12 + 90 * u, 250 + spot[1] - 12 - 210 * u];
      const gust = k.span(t, bang - 0.005, bang + 0.12);
      const drops = range(16).map((i) => {
        const a = (-84 + 11.2 * i) * radians;
        const speed = (120 + 26 * ((i * 5) % 6)) * (1 - (1 - gust) ** 2);
        const size = 0.42 + 0.13 * ((i * 7) % 5);
        return k.at(
          speed * Math.sin(a),
          0.7 * speed * Math.cos(a) + 60 * gust * gust,
          k.path('M0-11C6-3 8 1 8 4A8 8 0 0 1-8 4C-8 1-6-3 0-11Z', '#58aaea') +
            k.line('M-3.5 3Q-3.5 6-0.5 7.5', '#ffffff', 2.4, 0.85),
          { angle: -84 + 11.2 * i, scale: size * 1.5, opacity: 1 - gust ** 4 }
        );
      });
      const scared = k.hold(t, 0.12, 0.17, 0.4, 0.46);
      const face = tapFace(k, {
        look: [
          go([0.07, 0], [0.12, 0.9], [0.38, 0.8], [0.46, 0]),
          go(
            [0.07, 0.3],
            [0.12, -0.9],
            [0.17, -0.6],
            [put, 0.9],
            [0.4, 0.9],
            [0.46, 0.2],
            [0.8, 0.3]
          ),
        ],
        wide: 1 + 0.16 * scared,
        lid: go(
          [0, 0.42],
          [0.08, 0.42],
          [0.12, 0],
          [0.36, 0],
          [0.53, 0.55],
          [0.78, 0],
          [0.9, 0.42]
        ),
        worry: Math.max(scared, strain),
        hurt: k.hold(t, bang - 0.012, bang - 0.01, bang + 0.12, bang + 0.125),
        joy: k.hold(t, bang + 0.125, bang + 0.13, 0.82, 0.83),
        sniff: strain * (1 + 0.25 * k.swing(t, 24)) - 0.8 * k.beat(t, bang - 0.01, bang + 0.09),
        drip:
          t < bang
            ? k.lerp(0.35, 1, k.ramp(t, 0, 0.5)) * (1 + 0.06 * shiver)
            : k.ramp(t, 0.86, 1) * 0.35,
      });
      const tiles = k.line(
        'M0 34H480M0 112H480M60-10V34M156-10V34M252-10V34M348-10V34M444-10V34M12 34V112M108 34V112M204 34V112M300 34V112M396 34V112M60 112V190M156 112V190M348 112V190M444 112V190',
        '#fff6f2',
        4,
        0.55
      );
      const full = { sx: 1 + 0.035 * strain, sy: 1 + 0.05 * strain };
      // The rim goes around the dishes: its far half is behind them, its near half before them.
      const rim = k.solid(sinkRim + sinkHole, 'steel', 7);
      return (
        k.backdrop('rose', { ground: 0 }) +
        paints +
        tiles +
        k.path('M-10 176H490V370H-10Z', '#e9d2b5') +
        k.path('M-10 176H490V184H-10Z', '#fff4e0', 0.8) +
        k.solid('M-10 336H490V380H-10Z', 'wood', 4) +
        k.at(
          240,
          249,
          k.at(
            -240,
            -249,
            k.at(8, 9, k.path(sinkRim, '#4a1533', 0.14)) +
              k.path(sinkRim, 'steel') +
              k.inset(sinkHole, 'bowl', 9) +
              rim
          ),
          full
        ) +
        k.at(240, 96 + 0.9 * shiver, face) +
        k.clip(
          'M-40-200H520V249H388C388 292 364 304 330 304H150C116 304 92 292 92 249H-40Z',
          k.at(240, 249, cup + pile.join(''))
        ) +
        k.at(
          240,
          249,
          k.at(
            -240,
            -249,
            k.clip('M40 249H440V340H40Z', rim) +
              k.line('M84 262C92 294 114 311 142 313H246', '#ffffff', 5, 0.85) +
              both((side) => k.oval(240 + 154 * side, 284, 15, 10, blush, 0.8))
          ),
          full
        ) +
        k.burst(240, 176, 74, k.span(t, bang - 0.005, bang + 0.09), {
          ...{ count: 8, tone: '#ffffff', width: 9, from: 0.27, to: 0.73 },
        }) +
        (gust > 0 && gust < 1 ? k.at(240, 178, drops.join('')) : '') +
        (t > 0.07 && gone < 1
          ? k.hand(...paw(Math.max(far, 1.15 * gone)), 80, {
              pose: 'grab',
              angle: 203,
              whose: 'dzejson',
            })
          : '')
      );
    },
  },

  // She was alone for ten minutes. Then somebody opens the door.
  bałagan: {
    ms: 6500,
    still: 0.55,
    draw(t, k) {
      const paints =
        once(k, 'feather', feather(k)) +
        once(k, 'print', pawPrint(k)) +
        once(k, 'ball', crumple(k));
      const caught = 0.42;
      const light = k.hold(t, caught - 0.03, caught, 0.86, 0.92);
      const lands = [0.175, 0.305];
      const press = lands.reduce(
        (sum, at) =>
          sum + k.ramp(t, at - 0.012, at + 0.008) * (1 - k.ramp(t, at + 0.012, at + 0.05)),
        0
      );
      const jolt = lands.reduce((sum, at) => sum + k.shake(t, at, at + 0.09, 3), 0);
      const shade =
        k.solid('M-26 14L-14-22H12L23 14Q-2 22-26 14Z', 'gold', 2.6) +
        k.line('M-25 13Q-2 21 22 13', '#fff1c4', 3.4) +
        k.line('M-14-21H12', '#fff1c4', 3);
      const place = {
        ...{ x: 246, y: 256 + 10 * press, height: 160, shadow: 0 },
        wear: k.at(-1, -11, shade, { angle: 9 + 3 * jolt }),
      };
      const dog =
        t < caught
          ? k.actor('szarlotka', 'lesson_complete', k.span(t, 0, 0.4), place)
          : k.actor('szarlotka', 'try_again', k.span(t, caught, 0.88), place);
      const float = (x, y, angle, scale = 1) =>
        k.at(x, y, again(k, 'feather', 0, 0), { angle, scale });
      // Feathers come down all the time, and more of them fly up with every landing. In the middle they
      // stay behind her and leave her face free.
      const homes = range(13).map((i) => 26 + ((i * 97) % 430));
      const falling = (behind) =>
        homes
          .map((home, i) => {
            if (Math.abs(home - 246) < 92 !== behind) return '';
            const u = (t + i * 0.618) % 1;
            const sway = (shift) => Math.sin(2 * Math.PI * (2 * u + i / 5 + shift));
            const x = home + 24 * sway(0);
            return float(x, -24 + 340 * u, 60 * sway(0.2) + 30 * i, 0.85 + 0.1 * (i % 4));
          })
          .join('');
      const shot = lands.flatMap((at, j) =>
        range(9).map((i) => {
          const u = k.span(t, at, at + 0.2 + 0.014 * ((i * 4) % 9));
          if (u <= 0 || u >= 1) return '';
          const side = (i - 4) / 4;
          const [x, y] = [1 - (1 - u) ** 2, 1.5 * u * (1 - u)];
          return float(
            246 + 185 * side * x,
            272 - (300 - 90 * Math.abs(side)) * y + 40 * u,
            200 * u * (i % 2 ? 1 : -1) + 40 * i + 90 * j,
            1.05 * (1 - k.ramp(u, 0.9, 1))
          );
        })
      );
      const prints = [
        [268, 52, 20],
        [296, 32, 28],
        [326, 60, 24],
        [356, 30, 34],
      ].map(([x, y, angle]) => k.at(x, y, again(k, 'print', 0, 0), { angle, scale: 0.8 }));
      return (
        k.backdrop('lilac', { to: 'night', by: 0.14, ground: 238 }) +
        paints +
        (light > 0.02
          ? k.path('M34 16L200 2L206 244H42Z', '#fff0bd', 0.9 * light) +
            k.path('M42 244L206 242L330 370H60Z', '#fff0bd', 0.55 * light) +
            k.at(122, 246, housemate(k), { opacity: light })
          : '') +
        prints.join('') +
        k.at(
          356,
          68,
          crookedPicture(k) + k.at(84, 74, sock(k, 'teal', '#d9fbf2'), { angle: -30, scale: 0.72 }),
          { angle: 26 + 3 * jolt }
        ) +
        falling(true) +
        k.at(300, 292, bareLamp(k), { angle: -21 + jolt }) +
        k.shadow(66, 270, 62) +
        k.at(64, 270, stool(k), { angle: -11 + 2 * jolt }) +
        k.shadow(246, 294, 112) +
        k.at(246, 272, pillow(k, press)) +
        dog +
        k.shadow(280, 344, 50) +
        paperRoll(k, [
          [286, 318],
          [236, 326],
          [186, 316],
          [146, 330],
          [108, 312],
          [96, 262],
          [72, 206],
          [30, 184],
          [14, 214],
        ]) +
        k.shadow(400, 330, 76) +
        k.at(386, 302, fallenPlant(k, jolt), { angle: 9 }) +
        k.shadow(160, 344, 50) +
        k.at(168, 338, book(k, 'plum'), { angle: 6 }) +
        k.at(54, 338, boot(k), { angle: -76 }) +
        again(k, 'ball', 232, 340) +
        k.at(330, 338, again(k, 'ball', 0, 0), { angle: 70, scale: 0.8 }) +
        shot.join('') +
        falling(false)
      );
    },
  },

  // A lamb? At this hour? The third little pig has heard better stories. And louder ones.
  domofon: {
    ms: 6500,
    still: 0.3,
    draw(t, k) {
      const paints =
        k.halo('lamp', '#ffe08a', 0.75) +
        k.gradient('wolf', ['#a9b5d0', '#7a87ab', '#535e86']) +
        k.gradient('wall', ['#7c5b96', '#5f457f', '#453263']);
      const go = (...keys) => track(k, t, keys);
      const [ring, roar] = [0.09, 0.53];
      const on = k.hold(t, ring + 0.015, ring + 0.04, 0.74, 0.78);
      const pressed = k.hold(t, ring - 0.01, ring, 0.44, 0.46);
      const gale = k.hold(t, roar, roar + 0.03, 0.7, 0.735);
      const shiver = gale * k.swing(t, 50);
      const off = k.ramp(t, roar + 0.015, roar + 0.11);
      const back = k.ramp(t, 0.86, 0.97);
      // The wind takes the costume away. In the end he puts it on again.
      const wool =
        t < roar + 0.11
          ? k.at(220 * off, -60 * off, lamb(k), {
              angle: 36 * off + 1.5 * shiver,
              scale: 1 + 0.1 * off,
            })
          : t > 0.86
            ? k.at(0, -470 * (1 - back), lamb(k))
            : '';
      const hand = [
        go(
          [0.02, 330],
          [ring - 0.01, 212],
          [0.45, 212],
          [0.52, 300],
          [0.6, 340],
          [0.93, 340],
          [1, 330]
        ),
        go(
          [0.02, 330],
          [ring - 0.01, 279],
          [0.45, 279],
          [0.52, 236],
          [0.6, 330],
          [0.93, 330],
          [1, 330]
        ),
      ];
      const says = Math.min(1.04, k.pop(t, 0.18, 0.24)) * (1 - k.ramp(t, 0.44, 0.47));
      const sheep = k.at(
        0,
        2,
        foam(
          k,
          [
            [-22, -4, 11],
            [-10, -14, 12],
            [6, -15, 12],
            [20, -8, 11],
            [22, 5, 10],
            [10, 11, 11],
            [-6, 12, 11],
            [-20, 7, 11],
            [0, -2, 14],
          ],
          ['#9d90c4', '#ece6f8', '#c4b8e2']
        ) +
          k.line('M-10 20V27M10 20V27', '#5a4a5e', 5) +
          k.solid('M-38-6C-36-16-20-16-18-6C-17 4-22 12-28 12C-34 12-39 4-38-6Z', '#f0b9a8', 2) +
          k.line('M-33-4v.1M-24-4v.1', brown, 4)
      );
      const lean = go(
        [0.03, 0],
        [ring, -3],
        [0.44, -2],
        [roar, -4],
        [roar + 0.04, 15],
        [0.7, 15],
        [0.78, 0]
      );
      const bricks = range(7).flatMap((row) =>
        range(3).map((i) => {
          const x = -24 + 130 * i + (row % 2 ? 62 : 0);
          return (row * 5 + i * 3) % 4 < 2 ? k.pill(x + 30, 24 + 54 * row, 78, 26, 8) : '';
        })
      );
      const waves = (from, to, count, tone, far, wide) =>
        range(count)
          .map((i) => {
            const u = (t * 9 + i / count) % 1;
            const r = 52 + far * u;
            return k.line(
              k.d`M${130 + r * Math.cos(-0.62)} ${92 + r * Math.sin(-0.62)}A${r} ${r} 0 0 1 ${130 + r * Math.cos(0.72)} ${92 + r * Math.sin(0.72)}`,
              tone,
              wide * (1 - 0.4 * u),
              k.hold(t, from, from + 0.02, to - 0.03, to) * k.hold(u, 0, 0.2, 0.6, 1)
            );
          })
          .join('');
      return (
        k.backdrop('night', { ground: 0 }) +
        paints +
        k.moon(446, 42, 22) +
        k.path('M-10-10H262V370H-10Z', 'wall') +
        k.clip('M-10-10H262V370H-10Z', k.path(bricks.join(''), '#9a78b4', 0.3)) +
        k.path('M262-10H274V370H262Z', '#2b2147', 0.8) +
        k.at(
          130 + 1.6 * shiver,
          322,
          intercom(k, { on, pressed, cross: k.ramp(t, 0.44, 0.47), shout: gale, t })
        ) +
        k.at(
          392,
          360,
          k.at(
            -4,
            -196,
            wolf(k, {
              ...{ wool, blown: gale, sly: k.hold(t, 0.16, 0.22, 0.44, 0.48) },
              gasp: k.hold(t, 0.48, 0.5, roar, roar + 0.01) + k.hold(t, 0.73, 0.75, 0.86, 0.9),
              say: says * (0.5 + 0.5 * k.swing(t, 14)),
              look: [-1, go([0, 0.1], [0.5, 0], [0.75, 0.5], [0.86, 0.5], [0.95, 0])],
            })
          ),
          { angle: lean }
        ) +
        wolfArm(k, [402 + 24 * k.hold(t, roar, roar + 0.04, 0.7, 0.78), 262], hand) +
        (wool
          ? k.at(
              t > 0.86 ? 0 : 220 * off,
              t > 0.86 ? -470 * (1 - back) : -60 * off,
              foam(
                k,
                [
                  [400, 246, 25],
                  [424, 262, 25],
                  [404, 276, 24],
                ],
                fleece
              )
            )
          : '') +
        (says > 0.02
          ? k.at(270, 160, k.speech(26, -108, 104, 74, k.at(4, -2, sheep), { to: [2, 4] }), {
              scale: says,
            })
          : '') +
        waves(ring, 0.19, 2, '#ffe08a', 46, 7) +
        waves(roar, 0.72, 4, '#ff9d7c', 150, 13)
      );
    },
  },

  // One broom goes through the room, and everything behind it is neat. Even the cow.
  posprzątać: {
    ms: 6500,
    still: 0.212,
    draw(t, k) {
      const paints =
        k.gradient('ginger', ['#f4b26c', '#dc8440', '#ab5a2c']) +
        k.gradient('mane', ['#ffcf8c', '#eb9c4e', '#c06d30']) +
        k.halo('shine', '#fff2b8', 0.9) +
        once(k, 'ball', crumple(k)) +
        foliage(k);
      const go = (...keys) => track(k, t, keys);
      // Four strokes of the broom. Then one sneeze, and it was all for nothing.
      const x = go(
        [0.03, -90],
        [0.1, 136],
        [0.135, 136],
        [0.195, 288],
        [0.235, 288],
        [0.295, 416],
        [0.33, 416],
        [0.4, 640]
      );
      const [tickles, bang] = [0.62, 0.765];
      const [hx, hy] = [146, 240];
      const wave = 420 * k.span(t, bang, bang + 0.055) ** 0.8;
      const [bursts, over] = [t >= bang, wave > 415];
      const cloud = k.span(t, bang, bang + 0.15);
      // What its last bristles have left behind is neat.
      const swept = x - 52;
      const [neat, wild] = bursts
        ? [
            'M-20-20V380H500V-20Z' + k.disc(hx, hy, wave),
            over ? 'M0 0H480V360H0Z' : k.disc(hx, hy, wave),
          ]
        : [k.d`M-20-20H${swept}V380H-20Z`, k.d`M${swept}-20H500V380H${swept}Z`];
      /** A thing from `from` to `to` as it is after the broom and before it, if one can see it. */
      const change = (from, to, after, before) => {
        const near = Math.max(0, from - hx, hx - to);
        const far = Math.hypot(Math.max(hx - from, to - hx), 220);
        const [done, not] = bursts ? [wave < far, wave > near] : [swept > from, swept < to];
        return (
          (done && after ? k.clip(neat, after()) : '') +
          (not && before ? k.clip(wild, before()) : '')
        );
      };
      const sniff = k.ramp(t, tickles + 0.03, bang) * (1 - k.ramp(t, bang, bang + 0.02));
      const sway = k.swing(t, 3);
      const jolt = k.shake(t, bang, bang + 0.14, 4) * (t > bang ? 1 : 0);
      const face = {
        look: [
          go([0.16, 1], [0.42, 1], [0.46, 0.2], [0.52, 0.2], [0.56, 0], [tickles, 0]),
          go([0.5, 0], [tickles, 0], [tickles + 0.03, 0.9]),
        ],
        wide: 1 + 0.18 * k.hold(t, 0.16, 0.19, 0.42, 0.46),
        shut: Math.max(k.beat(t, 0.43, 0.465), k.beat(t, 0.51, 0.535), k.ramp(t, 0.7, 0.74)),
        joy: k.hold(t, 0.545, 0.55, 0.62, 0.625),
        sniff,
        sneeze: k.hold(t, bang - 0.005, bang, 0.82, 0.83),
      };
      const combed = cowHair(k, true);
      const shaggy = cowHair(k, false, sway + 2 * jolt);
      // The cow and its armchair, drawn in a big room, stand on the left of this one.
      const small = (art) => k.at(hx, 326, k.at(-240, -326, art), { scale: 0.56 });
      const dips = 150 - 5 * sniff + 14 * k.beat(t, bang - 0.01, bang + 0.09);
      const cow = (part) => small(k.at(240, dips, part));
      const spark = (sx, sy, r, at) => k.sparkle(sx, sy, r * k.beat(t, at, at + 0.11));
      // A bit of dust that comes back for a last visit.
      const mote = k.span(t, 0.56, 0.72);
      const cushion = (way) => k.solid(way, 'plum', 9);
      return (
        k.backdrop('sky', { to: 'mint', by: 0.55, ground: 262 }) +
        paints +
        // Everything is a little darker where nobody has been yet.
        (bursts || swept < 480
          ? k.clip(wild, k.path('M0 0H480V360H0Z', '#7a5a3c', 0.3) + k.at(480, 0, cobweb(k, sway)))
          : '') +
        (over
          ? ''
          : k.clip(
              neat,
              k.line(
                'M232 340L266 306M254 344L278 320M308 330L342 296M330 336L354 312',
                '#ffffff',
                6,
                0.5
              )
            )) +
        change(
          0,
          134,
          () => k.at(54, 270, floorLamp(k, { on: 1, lean: 0, hat: 0 })),
          () => k.at(40, 276, floorLamp(k, { on: 0, lean: 12 + 2 * jolt, hat: 22 }))
        ) +
        change(
          110,
          252,
          () => k.at(176, 80, landscape(k), { scale: 1.12 }),
          () => k.at(170, 92, landscape(k), { angle: -24 + 4 * jolt, scale: 1.12 })
        ) +
        change(
          300,
          480,
          () => k.at(306, 120, shelf(k, true), { scale: 1.12 }),
          () => k.at(302, 96, shelf(k, false), { angle: 2 * jolt, scale: 1.12 })
        ) +
        k.shadow(hx, 324, 88) +
        small(cushion('M138 312V160C138 104 176 82 240 82C304 82 342 104 342 160V312Z')) +
        change(
          68,
          228,
          () => cow(combed.behind),
          () => cow(shaggy.behind)
        ) +
        small(
          cushion('M160 262H320V322Q320 330 312 330H168Q160 330 160 322Z') +
            cushion('M108 224C108 200 160 200 160 224V322Q160 332 150 332H118Q108 332 108 322Z') +
            cushion('M320 224C320 200 372 200 372 224V322Q372 332 362 332H330Q320 332 320 322Z') +
            k.solid(k.pill(134, 216, 42, 30, 13), '#6d4a3c', 5) +
            k.solid(k.pill(346, 216, 42, 30, 13), '#6d4a3c', 5)
        ) +
        cow(cowFace(k, face)) +
        change(
          78,
          223,
          () => cow(combed.before),
          () => cow(shaggy.before)
        ) +
        change(
          340,
          480,
          () => k.shadow(404, 328, 46) + k.at(404, 328, potted(k, sway)),
          () => k.at(374, 318, potted(k, sway, 1), { angle: -29 + 3 * jolt })
        ) +
        change(0, 340, null, () => k.at(240, 300, litter(k))) +
        change(330, 480, null, () => k.at(230, 296, heapOfThings(k), { scale: 1.06 })) +
        (mote > 0 && mote < 1
          ? k.at(
              300 - 156 * mote + 16 * Math.sin(9 * mote),
              318 - 58 * mote - 40 * Math.sin(Math.PI * mote),
              k.path(k.scallop(0, 0, 6, 6), '#ffffff', 0.95)
            )
          : '') +
        spark(30, 134, 20, 0.12) +
        spark(120, 40, 16, 0.18) +
        spark(214, 176, 20, 0.175) +
        spark(250, 230, 20, 0.27) +
        spark(330, 60, 20, 0.33) +
        spark(436, 76, 20, 0.42) +
        spark(352, 250, 22, 0.44) +
        spark(60, 110, 16, 0.47) +
        spark(444, 222, 18, 0.5) +
        (x > -88 && x < 620
          ? k.puff(x + 78, 312, 34, (t * 14) % 1) +
            k.puff(x + 108, 326, 24, (t * 14 + 0.5) % 1) +
            k.at(
              x,
              338,
              broom(k, 15 * k.swing(t, 11)) +
                k.hand(3, -222, 66, { pose: 'grab', angle: 180, whose: 'teodor' }),
              { angle: 5 * k.swing(t, 11), scale: 1.32 }
            )
          : '') +
        (cloud > 0 && cloud < 1
          ? once(k, 'cloud', k.puff(0, 0, 48, cloud)) +
            range(8)
              .map((i) => {
                const a = ((i + 0.3) / 8) * 2 * Math.PI;
                const [far, high] = [40 + 250 * cloud, 30 + 160 * cloud];
                return again(k, 'cloud', hx + 6 + far * Math.cos(a), hy + high * Math.sin(a));
              })
              .join('')
          : '')
      );
    },
  },

  // It smells so bad that even a skunk has a peg on its nose. Inside they breathe again, outside not.
  wynieść: {
    ms: 6500,
    still: 0.48,
    draw(t, k) {
      const paints =
        k.gradient('coat', ['#4c4670', '#2c2747', '#1a162e']) +
        k.gradient('room', ['#ffe3cf', '#f9c0ae', '#eda292']) +
        k.gradient('boards', ['#d99a62', '#b06c3e'], 'x2="0" y2="1"') +
        k.gradient('brick', ['#c9785e', '#a85745']) +
        k.halo('haze', '#a4c03c', 0.62);
      const floor = 316;
      const x = k.lerp(-180, 610, k.span(t, 0, 0.9));
      const step = 11 * k.span(t, 0, 0.9);
      const rattle = Math.sin(4 * Math.PI * step);
      const held = k.at(
        134,
        -50,
        dustbin(k, rattle) +
          range(3)
            .map((i) =>
              k.at(-34 + 26 * i, -130 - 8 * (i % 2), stench(k, (5 * t + i / 3) % 1), { angle: -20 })
            )
            .join('') +
          range(2)
            .map((i) => {
              const a = 2 * Math.PI * (4 * t + i / 2);
              return k.at(
                2 + 46 * Math.cos(a),
                -166 + 14 * Math.sin(2 * a),
                fly(k, 2 * k.swing(t, 60)),
                { scale: 0.8 }
              );
            })
            .join(''),
        { angle: 3 + 2 * rattle }
      );
      // What the bad air does to those whom it meets.
      const droop = k.ramp(t, 0.06, 0.15) * (1 - k.pop(t, 0.56, 0.68));
      const faints = k.ramp(t, 0.5, 0.56) * (1 - k.ramp(t, 0.9, 0.95));
      // The smell stays in the air for a while.
      const trail = range(7).map((i) => {
        const at = 0.1 * i + 0.02;
        const u = k.span(t, at, at + 0.26);
        if (u <= 0 || u >= 1) return '';
        const from = k.lerp(-180, 610, at / 0.9) + 70 - 40 * u;
        return k.oval(
          from,
          170 - 34 * u + 22 * (i % 2),
          66 + 34 * u,
          46 + 22 * u,
          'haze',
          0.9 * k.hold(u, 0, 0.2, 0.4, 1)
        );
      });
      const fresh = (sx, sy, r, at) => k.sparkle(sx, sy, r * k.beat(t, at, at + 0.12));
      const tilt = -100 * faints;
      return (
        k.backdrop('sky', { ground: 0 }) +
        paints +
        k.sun(436, 46, 20, t) +
        k.path('M250 300C320 268 420 262 490 280V370H250Z', '#8ed08f') +
        k.path('M250 318C330 300 420 300 490 312V370H250Z', '#6dbb7c') +
        // The fence with somebody on it.
        k.line('M382 268H490', '#fffaf0', 9) +
        [408, 444, 480]
          .map((px) =>
            k.solid(k.d`M${px - 9} 312V246L${px} 236L${px + 9} 246V312Z`, 'paper', 3, '#8a94c0')
          )
          .join('') +
        k.bird(447 - 24 * faints, 238 + 70 * faints ** 2, 44, {
          ...{ tone: 'coral', flip: true, angle: -tilt, blink: faints > 0.2 ? 1 : 0 },
          open: k.hold(t, 0.44, 0.47, 0.5, 0.52),
        }) +
        // The room, and the wall with its open door.
        k.path('M-10-10H254V370H-10Z', 'room') +
        k.path('M-10 300H254V370H-10Z', 'boards') +
        k.path('M-10 292H254V302H-10Z', '#fff3e4') +
        k.line('M-10 334H251', '#8f5230', 3, 0.4) +
        k.at(48, 312, tulip(k, droop)) +
        k.solid('M282 92H372V312H282Z', 'teal', 6) +
        [
          [146, 72],
          [252, 88],
        ]
          .map(
            ([y, h]) =>
              k.path(k.pill(327, y, 60, h, 8), k.ink('teal'), 0.4) +
              k.solid(k.pill(327, y, 48, h - 12, 6), 'teal', 4)
          )
          .join('') +
        k.solid(k.disc(361, 206, 8), 'gold', 3) +
        k.solid('M250-10H284V90H250Z', 'brick', 5) +
        k.line('M252 14H282M252 44H282M252 74H282M267-10V14M267 44V74', '#e6a58c', 3, 0.7) +
        k.solid(k.pill(267, 94, 48, 14, 5), 'cream', 3) +
        k.solid(k.pill(267, 317, 54, 12, 5), 'cream', 3) +
        fresh(150, 90, 22, 0.62) +
        fresh(96, 190, 15, 0.68) +
        fresh(200, 200, 18, 0.72) +
        (x > -175 && x < 600
          ? k.shadow(x + 6, floor + 6, 62) +
            trail.join('') +
            k.at(x, floor + 6, skunk(k, step, held))
          : '')
      );
    },
  },

  // A busy bee waters its flower. For the seventh time today, and the flower is ready for it.
  podlać: {
    ms: 6500,
    still: 0.72,
    draw(t, k) {
      const petal = 'M-13 0C-17-22-8-38 0-44C8-38 17-22 13 0Z';
      const paints =
        k.gradient('seed', ['#d99a58', '#bd7a3f', '#8f5228']) +
        k.gradient('sun', ['#ffe58c', '#fbc53f', '#ee9d2b'], 'x2="0" y2="1"') +
        k.gradient('late', ['#ffc75a', '#f3a030', '#d97c22'], 'x2="0" y2="1"') +
        once(k, 'petal-near', k.path(petal, 'sun') + k.line('M0-8V-26', '#e08f28', 2.4, 0.5)) +
        once(k, 'petal-far', k.path(petal, 'late')) +
        once(k, 'petal-dry', k.path(petal, '#c98f4a') + k.line('M0-8V-26', '#a06a30', 2.4, 0.5));
      const go = (...keys) => track(k, t, keys);
      const pours = k.hold(t, 0.17, 0.2, 0.83, 0.85);
      const life = k.ramp(t, 0.25, 0.42) * (1 - k.ramp(t, 0.9, 1));
      const spring = life + 0.12 * k.shake(t, 0.41, 0.56, 2);
      const dive = Math.min(1.02, k.pop(t, 0.6, 0.65)) * (1 - k.ramp(t, 0.885, 0.92));
      // First the pot is full, then there is a pool around it.
      const full = k.ramp(t, 0.44, 0.56) * (1 - k.ramp(t, 0.87, 0.97));
      const pool = k.ramp(t, 0.53, 0.65) * (1 - k.ramp(t, 0.87, 0.97));
      const shakes = k.hold(t, 0.53, 0.545, 0.575, 0.59) * k.swing(t, 26);

      // The stem stands up, and its head with it.
      const foot = [176, 246];
      const lean = 150 * (1 - spring);
      const a = (-lean + 5 * shakes + 1.5 * k.swing(t, 2)) * radians;
      const long = k.lerp(92, 112, life);
      const mid = [foot[0] + 26 * Math.sin(a * 0.35), foot[1] - k.lerp(76, 62, life)];
      const head = [
        mid[0] + (long - 62) * Math.sin(a * 0.9) - 34 * (1 - life),
        mid[1] - (long - 62) * Math.cos(a * 0.62) - 12 * life + 34 * (1 - life),
      ];
      const stem = k.d`M${foot[0]} ${foot[1] + 14}C${foot[0]} ${foot[1] - 30} ${mid[0]} ${mid[1] + 10} ${mid[0]} ${mid[1]}S${head[0] + 10 * (1 - life)} ${head[1] - 10} ${head[0]} ${head[1]}`;
      const leaf = (side, y, up) =>
        k.at(
          foot[0],
          foot[1] + y,
          k.solid('M0 0C14-22 44-28 66-14C54 8 22 14 0 0Z', 'leaf', [3 * side, 4]) +
            k.line('M8-2Q30-14 52-13', '#d9f2c8', 2.6, 0.6),
          { sx: side, angle: side * up }
        );
      const wave = shakes * 16;
      const mood =
        life < 0.35 ? 'thirsty' : dive > 0.5 ? 'under' : t > 0.52 && t < 0.62 ? 'enough' : 'glad';

      // The bee brings the can, and does not stop.
      const x = go([0.02, 700], [0.15, 392], [0.86, 392], [0.98, 700]);
      const y =
        134 + 5 * k.swing(t, 5) - 24 * (1 - k.ramp(t, 0.02, 0.15)) - 40 * k.ramp(t, 0.86, 0.98);
      const tip = -25 * k.hold(t, 0.14, 0.19, 0.84, 0.88);
      const [cos, sin] = [Math.cos(tip * radians), Math.sin(tip * radians)];
      const rose = [x - 0.95 * (146 * cos + 8 * sin), y - 0.95 * (146 * sin - 8 * cos)];
      const [rim, wide] = [246, 62];
      // Six jets out of the rose, each a row of drops on its way down.
      const jets = range(6).map((i) => {
        const side = i / 5 - 0.5;
        const from = [rose[0] - 3 + 9 * side, rose[1] + 32 * side];
        const to = [foot[0] + 28 + 62 * side, rim - 2 + 6 * Math.abs(side)];
        const at = (u) => [
          k.lerp(from[0], to[0], u),
          k.lerp(from[1], to[1], 0.35 * u + 0.65 * u * u),
        ];
        const parts = range(4).map((j) => {
          const u = (t * 15 + j / 4 + 0.37 * i) % 1;
          const [a, m, b] = [
            at(Math.min(1, u)),
            at(Math.min(1, u + 0.07)),
            at(Math.min(1, u + 0.14)),
          ];
          return k.d`M${a[0]} ${a[1]}Q${2 * m[0] - (a[0] + b[0]) / 2} ${2 * m[1] - (a[1] + b[1]) / 2} ${b[0]} ${b[1]}`;
        });
        return k.line(parts.join(''), i % 2 ? '#a5dafc' : '#3f97e2', 6.4, pours);
      });
      const splash = range(4).map((i) => {
        const u = (t * 15 + i / 4) % 1;
        const side = i % 2 ? 1 : -1;
        return k.oval(
          foot[0] + 30 + side * (10 + 26 * u),
          rim - 8 - 34 * u + 44 * u * u,
          4 - 2 * u,
          4.6 - 2 * u,
          '#7cc4f4',
          pours
        );
      });
      const swell = 1.4 * k.swing(t, 9);
      // The water that comes over the rim: in front as drops, and at the sides down to the floor. All of
      // it is one sheet, so its parts do not shine through each other. `u` is how much there is of it.
      const overflow = (u) => {
        const p = (dx, dy) => k.d`${foot[0] + dx} ${rim - 7 + dy}`;
        const [a, b] = [34 + 3 * swell, 34 - 3 * swell];
        return `M${p(-66, 4)}Q${p(-65, 0.5)} ${p(-59, 0.5)}H${foot[0] + 59}Q${p(65, 0.5)} ${p(66, 4)}L${p(64, 16 * u)}C${p(50, 22 * u)} ${p(46, 14 * u)} ${p(38, 18 * u)}C${p(32, 22 * u)} ${p(32, b * u)} ${p(24, b * u)}C${p(16, b * u)} ${p(18, 18 * u)} ${p(8, 20 * u)}C${p(-6, 22 * u)} ${p(-10, 16 * u)} ${p(-18, 20 * u)}C${p(-24, 24 * u)} ${p(-22, a * u)} ${p(-31, a * u)}C${p(-40, a * u)} ${p(-36, 20 * u)} ${p(-46, 18 * u)}C${p(-54, 16 * u)} ${p(-58, 22 * u)} ${p(-64, 16 * u)}Z`;
      };
      const spill = (side, u) => {
        const [top, end] = [foot[0] + side * (wide - 4), k.lerp(rim, 328, u)];
        const p = (dx, py) => k.d`${top + side * (dx - 0.2 * Math.max(0, py - rim - 16))} ${py}`;
        const low = k.lerp(rim, end, 0.62);
        const glints = range(3).map((i) => {
          const v = (t * 11 + i / 3) % 1;
          const py = k.lerp(rim + 2, end, v);
          return py < end - 16 ? `M${p(8, py)}L${p(7.4, py + 9)}` : '';
        });
        return {
          shape: `M${p(-30, rim - 5)}C${p(-4, rim - 9)} ${p(16, rim - 8)} ${p(16, rim + 14)}C${p(16, rim + 26)} ${p(12, low - 6)} ${p(12 + swell, low)}Q${p(14, end)} ${p(5, end)}Q${p(-5, end)} ${p(-1 - swell, low)}C${p(2, low - 10)} ${p(4, rim + 26)} ${p(-10, rim + 18)}Z`,
          shine:
            k.line(glints.join(''), '#d9f1ff', 3.6, 0.9) +
            (u > 0.9 ? k.oval(top + side * -8, 328, 17 + swell, 5, '#d9f1ff', 0.8) : ''),
        };
      };
      const over = k.ramp(t, 0.5, 0.57) * (1 - k.ramp(t, 0.87, 0.95));
      const sides = [
        [-1, k.ramp(t, 0.5, 0.58) * (1 - k.ramp(t, 0.86, 0.93))],
        [1, k.ramp(t, 0.48, 0.56) * (1 - k.ramp(t, 0.86, 0.93))],
      ]
        .filter(([, u]) => u > 0.03)
        .map(([side, u]) => spill(side, u));
      const sheet =
        (over > 0.03 ? k.path(overflow(over), '#62b2ef') : '') +
        sides.map(({ shape }) => k.path(shape, '#62b2ef')).join('');
      // The water in the pot stands higher than its rim, with a light on its left shoulder.
      const hill = (40 + swell) * full;
      const shoulder = (u, v) =>
        k.d`${foot[0] - 62 + 62 * (u + v)} ${rim - 1 - hill * (u + v - 2 * u * v)}`;
      return (
        k.backdrop('dusk') +
        paints +
        k.oval(foot[0] + 8, 328, 50 + 112 * pool, 8 + 14 * pool, '#4f9fe0', Math.min(1, 4 * pool)) +
        k.oval(foot[0] + 6, 326, 46 + 108 * pool, 7 + 12 * pool, '#7cc4f4', Math.min(1, 4 * pool)) +
        k.line(
          k.d`M${foot[0] - 118 * pool} 330Q${foot[0] - 90 * pool} 336 ${foot[0] - 58 * pool} 338M${foot[0] + 104 * pool} 317Q${foot[0] + 130 * pool} 319 ${foot[0] + 140 * pool} 325`,
          '#ffffff',
          3.4,
          0.8 * pool
        ) +
        k.shadow(foot[0] + 6, 324, 84, 1 - 0.7 * pool) +
        k.oval(foot[0], rim - 8, 66, 13, '#b5653c') +
        k.oval(foot[0], rim - 7, 57, 9, '#6b3a24') +
        k.line(stem, '#2f7a55', 14) +
        k.at(-1.6, -1, k.line(stem, '#63b57a', 8)) +
        leaf(-1, -28, k.lerp(74, -10, life) + wave) +
        leaf(1, -18, k.lerp(70, 2, life) - wave) +
        (full > 0.02
          ? k.path(
              k.d`M${foot[0] - 62} ${rim - 6}Q${foot[0]} ${rim - 6 - hill} ${foot[0] + 62} ${rim - 6}V${rim}H${foot[0] - 62}Z`,
              '#62b2ef',
              0.88
            ) +
            k.line(
              `M${shoulder(0.17, 0.17)}Q${shoulder(0.17, 0.4)} ${shoulder(0.4, 0.4)}`,
              '#d9f1ff',
              3.6,
              0.9 * full
            )
          : '') +
        k.solid(
          k.d`M${foot[0] - 60} ${rim}H${foot[0] + 60}L${foot[0] + 46} 316Q${foot[0] + 44} 325 ${foot[0] + 34} 325H${foot[0] - 34}Q${foot[0] - 44} 325 ${foot[0] - 46} 316Z`,
          'cream',
          9
        ) +
        k.solid(k.pill(foot[0], rim + 6, 136, 24, 8), 'cream', 5) +
        k.line(k.d`M${foot[0] - 45} 286H${foot[0] + 44}`, 'coral', 9) +
        k.line(k.d`M${foot[0] - 54} ${rim + 2}H${foot[0] - 14}`, '#ffffff', 4.4, 0.9) +
        k.at(0, 0, sheet, { opacity: 0.92 }) +
        sides.map(({ shine }) => shine).join('') +
        k.at(
          ...head,
          sunflower(k, {
            fresh: Math.max(0, spring),
            dive,
            mood,
            joy: k.hold(t, 0.42, 0.425, 0.515, 0.52),
            wide: 1 + 0.22 * k.hold(t, 0.52, 0.53, 0.6, 0.61),
            lid: 0.45 * (1 - life),
            look:
              t < 0.6
                ? [k.lerp(0.4, 0.9, life), k.lerp(0.6, -0.4, life)]
                : [go([0.66, 0.9], [0.7, 0]), go([0.66, -0.4], [0.7, 0.1])],
          }),
          { angle: k.lerp(-46, 0, spring) + 7 * shakes }
        ) +
        (pours > 0.02 ? jets.join('') + splash.join('') : '') +
        (x < 660
          ? k.at(x + 22, y - 62, bee(k, k.swing(t, 70)), { scale: 0.92 }) +
            k.at(x, y, wateringCan(k), { angle: tip, scale: 0.95 })
          : '')
      );
    },
  },
};
