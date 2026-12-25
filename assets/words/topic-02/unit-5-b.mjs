/**
 * Unit 5, the second half: from the notice on a tree to the first evening in a new home. The creatures
 * and things that only live here come first, word by word. Below, each picture starts with its idea. A
 * picture mixes its own paints before it draws with them.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
const both = (part) => part(-1) + part(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);
const radians = Math.PI / 180;

/** Where a point goes when it is turned around 0 0, in degrees clockwise. */
function turned(x, y, angle) {
  const [cos, sin] = [Math.cos(angle * radians), Math.sin(angle * radians)];
  return [x * cos - y * sin, x * sin + y * cos];
}

/** Goes softly from value to value. Each key is [when, value]. */
function track(k, t, keys) {
  const next = keys.findIndex(([when]) => when > t);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys.at(-1)[1];
  const [[a, from], [b, to]] = [keys[next - 1], keys[next]];
  return k.lerp(from, to, k.ramp(t, a, b));
}

/** Grows from 0 to 1 and only a little too far: for big things, which must not jump at the eye. */
const swell = (k, t, a, b) => 0.25 * k.pop(t, a, b) + 0.75 * k.ramp(t, a, b);

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down. `shut` closes
 * the lid, `joy` lets it laugh, `wide` opens it more, `lid` 0…1 lowers the upper lid in the colour
 * `skin`, and `slant` tips that lid to the right.
 */
function eye(k, x, y, r, options = {}) {
  const { look = [0, 0], shut = 0, joy = 0, wide = 1, lid = 0, slant = 0, skin = brown } = options;
  const curve = (side, bow) =>
    k.line(
      k.d`M${x - r} ${y + side * r}Q${x} ${y + bow * r} ${x + r} ${y + side * r}`,
      brown,
      0.4 * r
    );
  if (joy > 0.5) return curve(0.35, -1.05);
  const open = Math.max(0, wide * (1 - Math.max(shut, 1.8 * joy)));
  if (open < 0.22) return curve(-0.1, 0.95);
  const h = 1.16 * r * open;
  const [ix, iy] = [x + 0.25 * r * look[0], y + 0.25 * r * look[1]];
  const ball = k.d`M${x - r} ${y}A${r} ${h} 0 0 1 ${x + r} ${y}A${r} ${h} 0 0 1 ${x - r} ${y}Z`;
  // The edge of the lid: its height at the middle of the eye, and how much it tips.
  const [edge, tip] = [y - h + 2 * h * lid, 0.6 * r * slant];
  // The lash bows over the open eye, and lies flat on a lid that has come down.
  const flat = Math.min(1, 4 * lid);
  const [end, bow] = [y - 0.25 * h, y - 1.25 * h];
  const lies = (from, side) => k.lerp(from, edge + side * tip, flat);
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
    k.line(lash, brown, 0.24 * r)
  );
}

/** A thick line with its shade below and a paler ridge: arms, legs, tails. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

/** Defines a thing that a picture shows many times. `printed` puts it to x y: that keeps a frame light. */
const stamp = (k, name, art) => `<defs><g id="${k.id(name)}">${art}</g></defs>`;
const printed = (k, name, x, y, { angle = 0, scale = 1, sx = 1, sy = 1 } = {}) =>
  `<use href="#${k.id(name)}" transform="${k.d`translate(${x} ${y})rotate(${angle})scale(${scale * sx} ${scale * sy})`}"/>`;

/** A dashed line: a seam, a place to tear. `pattern` is dash and gap. */
const dashes = (k, way, color, width, pattern, opacity = 1) =>
  `<path d="${way}" fill="none" stroke="${color}" stroke-width="${k.n(width)}" stroke-dasharray="${pattern}" stroke-linecap="round" stroke-opacity="${opacity}"/>`;

// ---- ogłoszenie: a sock looks for its other half ----

/** Its outline: from the cuff down to the heel and along the foot to the toe on the right. */
const sockShape =
  'M-27-112H27V-54C27-45 32-39 41-38C66-36 84-27 84-11C84 1 74 5 60 5H-4C-22 5-32-6-31-22C-30-34-27-42-27-54Z';

/**
 * A striped sock that stands with its heel at 0 0, 130 px tall. `sad`, `joy` and `laugh` are its mood,
 * `arms` tells where its hands are: the left one and the right one, as [x, y].
 */
function sock(
  k,
  { look = [0, 0], sad = 0, joy = 0, shut = 0, wide = 1, laugh = 0, arms, held = '' }
) {
  const hand = ([x, y], side) =>
    k.line(k.d`M${side * 25} -50Q${side * 38} ${0.4 * y - 24} ${x} ${y}`, 'yarn', 7) +
    k.oval(x, y, 7, 7, k.ink('yarn'), 0.6) +
    k.oval(x - 0.5, y - 0.6, 6.2, 6.2, '#ffe9cf');
  return (
    k.solid(sockShape, 'wool', 6) +
    k.clip(
      sockShape,
      k.path('M-40-103Q0-97 27-103V-94Q0-88-40-94Z', 'yarn') +
        k.path('M-40-39Q-6-31 27-41L34-36Q31-29 24-27Q-6-18-40-27Z', 'yarn') +
        k.path('M42-46C46-30 52-8 60 12H46C38-8 32-24 30-40Z', 'yarn', 0.9) +
        k.path('M62-46H96V14H66C73-4 72-28 62-46Z', 'yarn') +
        k.path('M-44-16C-26-16-15-6-14 12H-44Z', 'yarn')
    ) +
    k.solid(k.pill(0, -116, 66, 21, 8), 'yarn', 4) +
    k.line(
      'M-22-121V-111M-11-121V-111M0-121V-111M11-121V-111M22-121V-111',
      k.ink('yarn'),
      2.4,
      0.35
    ) +
    both((side) => k.oval(18.5 * side, -57, 6.4, 4.6, blush, 0.9)) +
    both((side) => eye(k, 11 * side, -71, 9, { look, joy, shut, wide })) +
    (sad > 0.02
      ? k.at(0, 0, k.line('M-20-84Q-14-89-7-91M20-84Q14-89 7-91', brown, 3.2), {
          opacity: Math.min(1, 2.5 * sad),
        })
      : '') +
    (laugh > 0.4
      ? k.path('M-8-57Q0-53 8-57Q8-45 0-45Q-8-45-8-57Z', throat) +
        k.path('M-4-48Q0-52 4-48Q3-45 0-45Q-3-45-4-48Z', blush)
      : k.line(k.d`M-6 ${-54 + 3 * sad}Q0 ${-48 - 9 * sad} 6 ${-54 + 3 * sad}`, brown, 3.4)) +
    (held ? k.at(...arms[1], held) : '') +
    hand(arms[0], -1) +
    hand(arms[1], 1)
  );
}

/** A receiver around 0 0, 26 px high: call here. */
const receiver = (k) =>
  k.line('M4-10C-6-4-6 4 4 10', 'coral', 5) + k.line('M3-11L8-10M3 11L8 10', 'coral', 8.5);

/**
 * The notice around 0 0: a sheet with a picture and seven strips to tear off. The wind moves them with
 * `t`, `torn` is the one that is gone.
 */
function notice(k, t, picture, torn) {
  const [half, top, cut, wide] = [105, -84, 62, 30];
  const strips = range(7).map((i) => {
    if (i === torn) return '';
    const x = -half + wide * i;
    const wind = 8 * k.swing(t, 3, -i / 8) + 4 * k.swing(t, 5, -i / 5);
    const low = cut + 74 - 0.05 * wind * wind;
    const side = (from) => k.d`Q${from} ${cut + 40} ${from + wind} ${low}`;
    const way = k.d`M${x} ${cut - 2}V${cut + 4}${side(x + 1)}H${x + wide - 1 + wind}Q${x + wide - 1} ${cut + 40} ${x + wide} ${cut + 4}V${cut - 2}Z`;
    return (
      k.at(3, 5, k.path(way, '#4a1533', 0.15)) +
      k.path(way, 'sheet') +
      k.path(
        k.d`M${x + wide - 6} ${cut - 2}V${cut + 4}Q${x + wide - 7} ${cut + 40} ${x + wide - 7 + wind} ${low}H${x + wide - 1 + wind}Q${x + wide - 1} ${cut + 40} ${x + wide} ${cut + 4}V${cut - 2}Z`,
        '#d8a878',
        0.4
      ) +
      k.at(x + wide / 2 - 1 + 0.4 * wind, cut + 38, receiver(k), { angle: 14 - 1.1 * wind }) +
      k.line(k.d`M${x + 8 + 0.85 * wind} ${cut + 62}h11`, '#c0a98f', 3.6, 0.8)
    );
  });
  const page = k.d`M${-half} ${top + 5}Q${-half} ${top} ${-half + 5} ${top}H${half - 30}L${half} ${top + 30}V${cut}H${-half}Z`;
  return (
    k.at(4, 7, k.path(page, '#4a1533', 0.17)) +
    strips.join('') +
    k.path(page, 'sheet') +
    k.path(
      k.d`M${half - 30} ${top}L${half} ${top + 30}H${half - 24}Q${half - 30} ${top + 30} ${half - 30} ${top + 24}Z`,
      '#e9c99b'
    ) +
    k.path(k.d`M${half} ${top + 30}V${cut}H${half - 5}V${top + 30}Z`, '#d8a878', 0.4) +
    dashes(k, k.d`M${-half + 4} ${cut + 1}H${half - 4}`, '#cdb394', 2.6, '1 7', 0.9) +
    picture
  );
}

/** The trunk of an old tree, its foot around 0 0. */
const oldTree = (k) =>
  k.shadow(4, 2, 124) +
  k.solid(
    'M-62-350H66C60-220 62-120 82-40C88-18 104-4 122 0Q98 12 72 2Q48 16 22 4Q-4 18-32 5Q-60 16-84 3Q-106 10-124 0C-104-6-90-20-84-42C-64-120-58-220-62-350Z',
    'trunk',
    12
  ) +
  k.line(
    'M-34-330C-30-260-34-210-40-150M34-330C30-290 34-262 30-236M-52-96C-56-70-64-46-74-28M44-88C48-60 54-40 64-22M4-52C2-36 0-26-6-14M-12-330C-14-300-10-290-12-276',
    k.ink('trunk'),
    5,
    0.32
  );

// ---- wynajmować: a moose lets the houses on his antlers ----

/** One of his antlers, from its root at 0 0 up to the right. */
const antler = (k) =>
  k.solid(
    'M-6 6C10-8 20-22 30-34C22-52 14-70 16-90C18-101 31-101 34-90C38-74 46-62 58-54C60-76 56-98 62-116C66-126 78-124 79-113C80-94 84-76 94-64C98-84 98-104 108-118C114-126 125-121 124-110C121-92 124-76 130-62C136-76 142-92 156-101C166-105 174-95 168-85C160-70 157-58 155-46C164-54 172-60 182-60C193-58 193-46 184-40C164-28 142-18 112-8C84 2 44 9 12 22Z',
    'horn',
    7
  ) + k.line('M22-4C48-20 88-26 128-30M46-24C52-32 56-38 64-42', k.ink('horn'), 4, 0.28);

/**
 * A birdhouse that stands on 0 0, 74 px high. `lamp` 0…1 lights its window, `inside` is art in the
 * window around the middle of its sill.
 */
const birdhouse = (k, tone, roof, lamp, inside = '') => {
  const pane = 'M-17-16V-31A17 17 0 0 1 17-31V-16Z';
  return (
    (lamp ? k.oval(0, -32, 56, 52, 'lamplight', 0.8 * lamp) : '') +
    k.solid('M-31-50L0-78L31-50V-3Q31 0 28 0H-28Q-31 0-31-3Z', tone, 6) +
    k.inset(pane, 'dusky', 4, lamp ? k.path(pane, 'lit', lamp) : '') +
    (inside ? k.clip('M-60-120H60V-15H-60Z', inside) : '') +
    k.solid(k.pill(0, -13, 46, 8, 4), 'cream', 2) +
    k.solid(
      'M-42-46L-4-83Q0-86 4-83L42-46Q46-39 38-38Q34-38 31-41L0-69L-31-41Q-34-38-38-38Q-46-39-42-46Z',
      roof,
      4
    )
  );
};

/** A big key that hangs from 0 0, with a little house on its ring. */
const houseKey = (k) =>
  k.line('M-6 26Q-16 32-18 42', '#a86a14', 2.6) +
  k.at(
    -19,
    54,
    k.solid('M-11-3L0-14L11-3V11H-11Z', 'sky', 2.5) +
      k.path('M-3.5 11V2H3.5V11Z', '#3a2c52') +
      k.line('M-13-2L0-14L13-2', '#d8452f', 5),
    { angle: 9 }
  ) +
  k.line(k.disc(0, 15, 14), '#a86a14', 10) +
  k.at(-0.8, -1, k.line(k.disc(0, 15, 14), 'gold', 7.4)) +
  k.solid('M-5 29H5V80Q5 84 0 84Q-5 84-5 80Z', 'gold', 2.5) +
  k.solid('M4 57H19V66H14V70H19V79H4Z', 'gold', 2.5) +
  k.line('M-1.5 33V74', '#fff2c0', 2.4, 0.8);

/** A banknote around 0 0, 62 px wide. `wave` lets it flutter. */
function banknote(k, wave) {
  const bow = (x, y) => y + 5 * Math.sin(0.075 * x + 6.3 * wave);
  const xs = range(9).map((i) => -31 + 7.75 * i);
  const way = `M${xs.map((x) => k.d`${x} ${bow(x, -16)}`).join('L')}L${[...xs]
    .reverse()
    .map((x) => k.d`${x} ${bow(x, 16)}`)
    .join('L')}Z`;
  const frame = `M${xs
    .slice(1, -1)
    .map((x) => k.d`${x * 1.07} ${bow(x, -10.5)}`)
    .join('L')}L${xs
    .slice(1, -1)
    .reverse()
    .map((x) => k.d`${x * 1.07} ${bow(x, 10.5)}`)
    .join('L')}Z`;
  return (
    k.at(2, 4, k.path(way, '#4a1533', 0.16)) +
    k.solid(way, 'money', 3) +
    k.line(frame, '#e3f7d8', 2.4, 0.85) +
    k.write('100', 0, bow(0, 0), 12.5, '#2c6b4a', 26)
  );
}

/**
 * A moose down to his chest, the middle of his eyes at 0 0. `joy` lets him laugh, `look` moves his
 * eyes, `chew` pushes his big lip.
 */
function moose(k, { look, joy, shut, chew = 0, ears = 0 }) {
  const ear = (side) =>
    k.at(
      side * 40,
      -6,
      k.solid('M0-9C16-22 44-24 58-10C46 6 16 12 0 7Z', 'pelt', 4) +
        k.path('M10-5C22-13 38-14 48-8C38 2 20 5 10 3Z', '#e79c84'),
      { angle: 8 + ears, sx: side }
    );
  return (
    // His waistcoat and collar.
    k.solid('M-46 70C-90 84-126 118-134 190H134C126 118 90 84 46 70Z', 'pelt', 9) +
    k.solid('M-52 78C-86 92-112 124-120 190H120C112 124 86 92 52 78L0 142Z', 'pine', 8) +
    k.path('M-38 84L0 140L38 84L30 190H-30Z', 'cream') +
    k.solid('M-34 74L-54 88L-22 122L-2 104Z', 'cream', 3) +
    k.solid('M34 74L54 88L22 122L2 104Z', 'cream', 3) +
    ear(-1) +
    ear(1) +
    k.solid(
      'M0-44C30-44 44-24 42 0C41 18 44 34 54 54C62 74 52 104 0 104C-52 104-62 74-54 54C-44 34-41 18-42 0C-44-24-30-44 0-44Z',
      'pelt',
      9
    ) +
    k.path(
      k.d`M0 42C30 42 52 54 56 74C58 ${98 + chew} 30 ${108 + chew} 0 ${108 + chew}C-30 ${108 + chew} -58 ${98 + chew} -56 74C-52 54 -30 42 0 42Z`,
      'snout'
    ) +
    both((side) => k.at(24 * side, 66, k.oval(0, 0, 8, 6, '#4a2418'), { angle: 24 * side })) +
    k.line(k.d`M-32 ${88 + chew}Q0 ${102 + chew} 32 ${88 + chew}`, brown, 4.4) +
    both((side) => k.oval(42 * side, 34, 9, 7, blush, 0.75)) +
    both((side) => eye(k, 20 * side, 4, 12, { look, joy, shut })) +
    k.line(
      both((side) => k.d`M${side * 32} -16Q${side * 21} -22 ${side * 10} -16`),
      brown,
      4.6
    ) +
    k.solid(
      'M-22-40C-26-60-8-58-4-68C2-58 24-62 20-40C14-26 8-32 2-22C-6-32-16-28-22-40Z',
      'tuft',
      3
    )
  );
}

/**
 * An arm of the moose that comes up from below, its hand at 0 0. `closed` 0…1 makes a fist of the flat
 * hand.
 */
const mooseArm = (k, closed, side) =>
  k.at(
    0,
    0,
    k.solid('M-16 12C-20 50-24 90-26 150H36C34 90 28 50 20 12Z', 'pine', 6) +
      k.solid(k.pill(2, 20, 48, 18, 7), 'cream', 3) +
      (closed > 0.5
        ? k.solid(
            'M-20-2C-22-18-10-25 3-24C18-24 25-14 24-2C23 10 14 16 2 16C-11 16-19 10-20-2Z',
            'pelt',
            5
          ) +
          k.line(
            'M-9-21C-11-14-10-8-8-4M3-23C1-16 2-10 4-6M14-20C12-14 13-9 14-6',
            k.ink('pelt'),
            3,
            0.5
          )
        : k.solid(
            'M-36-8C-38-18-28-20-20-15C-8-9 8-9 22-17C34-24 42-13 35-4C28 10 16 17 0 17C-18 17-34 8-36-8Z',
            'pelt',
            5
          )),
    { sx: side }
  );

// ---- przy okazji: an elephant has a shower, and its flowers have one too ----

/** Points along a smooth way through [x, y] points, `n` for each step. */
function smooth(points, n = 6) {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))];
  const curve = (a, b, c, d, u) =>
    0.5 *
    (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
  const way = points
    .slice(1)
    .flatMap((_, i) =>
      range(n).map((j) =>
        [0, 1].map((v) => curve(at(i - 1)[v], at(i)[v], at(i + 1)[v], at(i + 2)[v], j / n))
      )
    );
  return [...way, points.at(-1)];
}

// The trunk of the elephant: raised like a shower over its head, and stretched out in a sneeze.
const raised = [
  [0, -200],
  [4, -168],
  [28, -142],
  [68, -134],
  [104, -154],
  [122, -198],
  [122, -250],
  [106, -298],
  [74, -324],
  [40, -322],
  [22, -300],
];
const blowing = [
  [0, -200],
  [6, -170],
  [24, -146],
  [54, -134],
  [86, -132],
  [116, -138],
  [142, -150],
  [164, -166],
  [182, -180],
  [198, -190],
  [214, -196],
];

/** A splash of mud that sticks somewhere around 0 0 and runs down a little. */
const mudSpot = (k) =>
  k.solid(
    'M-22-4C-20-16-4-14 2-18C12-22 24-14 22-4C30 0 26 10 18 9C16 16 17 24 12 25C6 26 7 16 4 11C-2 14-6 12-8 9C-10 14-14 20-18 17C-22 14-17 8-19 5C-28 4-28-2-22-4Z',
    'mud',
    3
  );

/** Foam around 0 0, about 56 px wide. */
const foam = (k) =>
  k.solid(
    k.disc(-15, 3, 12) + k.disc(1, -5, 15) + k.disc(17, 2, 11) + k.disc(3, 9, 11),
    '#ffffff',
    4,
    '#9fc0ea'
  ) + k.line('M-8-11q5-5 11-4', '#d5e6fa', 3, 0.9);

/**
 * An elephant that stands upright with its feet at 0 0, 268 px tall without its trunk. `trunk` are the points
 * of it, `mud` 0…1 is how dirty it is and `lather` 0…1 how much foam it wears, `rub` -1…1 moves the sponge.
 */
function elephant(k, { trunk, mud, lather, rub, look, joy, shut, wide = 1, sing, ears, brow = 0 }) {
  const ear = (side) =>
    k.at(
      side * 52,
      -206,
      k.solid(
        'M-6-30C10-66 64-74 86-40C102-10 92 42 62 60C40 72 10 58 2 28Z',
        'elephant',
        [side > 0 ? 7 : 4, 6],
        '#5a68a8'
      ) + k.path('M8-24C22-48 60-54 74-30C86-6 78 32 56 45C40 53 20 42 13 20Z', '#ffb9c0', 0.9),
      { sx: side, angle: side * ears }
    );
  const foot = (side) =>
    k.solid(k.pill(side * 38, -30, 62, 64, 25), 'elephant', 6, '#5a68a8') +
    [-17, 0, 17].map((dx) => k.oval(side * 38 + dx, -5, 6.6, 5, '#fff3dc')).join('');
  const spots = [
    [-46, -92, 1.15, -12],
    [34, -52, 1, 16],
    [44, -168, 0.7, 30],
    [-34, -244, 0.8, -8],
    [-104, -206, 0.75, 10],
  ].map(([x, y, scale, angle], i) => {
    const gone = Math.max(0, Math.min(1, 1.6 * (1 - mud) - 0.15 * i));
    return gone < 1
      ? k.at(x, y + 26 * gone, mudSpot(k), {
          scale: scale * (1 - 0.3 * gone),
          angle,
          opacity: 1 - gone,
        })
      : '';
  });
  const suds = [
    [-62, -140, 1],
    [-30, -112, 0.8],
    [52, -112, 0.9],
    [58, -60, 0.8],
    [-60, -48, 0.9],
    [-92, -190, 0.7],
  ].map(([x, y, scale], i) => {
    const here = Math.max(0, Math.min(1, 1.8 * lather - 0.13 * i));
    return here > 0.02
      ? k.at(x, y + 30 * (lather < 0.99 && mud < 0.01 ? 1 - here : 0), foam(k), {
          scale: scale * here,
          angle: 40 * i,
        })
      : '';
  });
  const nose = smooth(trunk, 5);
  const thick = (i, n) =>
    k.lerp(25, 13.5, Math.min(1, i / (0.8 * n))) + (i > n - 4 ? 1.4 * (i - n + 4) : 0);
  const folds = range(9).map((i) => {
    const j = 9 + 4 * i;
    if (j >= nose.length - 2) return '';
    const [[x, y], [nx, ny]] = [nose[j], nose[j + 1]];
    const far = Math.hypot(nx - x, ny - y) || 1;
    const r = 0.62 * thick(j, nose.length);
    const [dx, dy] = [(-(ny - y) / far) * r, ((nx - x) / far) * r];
    return k.d`M${x + dx} ${y + dy}Q${x + 0.35 * dy + 0.4 * dx} ${y - 0.35 * dx + 0.4 * dy} ${x - 0.1 * dx} ${y - 0.1 * dy}`;
  });
  const [end, before] = [nose.at(-1), nose.at(-3)];
  const turn = Math.atan2(end[1] - before[1], end[0] - before[0]) / radians;
  const cap = 'M-60-238C-72-268-40-292 2-292C44-292 72-268 60-238Q0-222-60-238Z';
  return (
    k.shadow(0, 0, 96) +
    ear(-1) +
    ear(1) +
    k.solid(
      'M0-186C52-186 84-146 90-98C96-46 66-14 0-14C-66-14-96-46-90-98C-84-146-52-186 0-186Z',
      'elephant',
      11,
      '#5a68a8'
    ) +
    k.oval(-2, -76, 56, 50, '#e6ecff', 0.55) +
    both(foot) +
    k.solid(
      'M0-268C42-268 70-242 72-206C74-170 50-142 0-142C-50-142-74-170-72-206C-70-242-42-268 0-268Z',
      'elephant',
      9,
      '#5a68a8'
    ) +
    both((side) => k.oval(side * 49, -182, 11, 8, blush, 0.8)) +
    (sing > 0.05
      ? k.oval(-18, -157, 8, 3 + 7 * sing, throat) +
        k.oval(-18, -154 + 4 * sing, 5, 2.6 * sing, blush)
      : k.line('M-34-164Q-22-152-8-154', brown, 4.4)) +
    both((side) => eye(k, side * 32, -208, 11.5, { look, joy, shut, wide })) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 42} ${-226 - 3 * brow}Q${side * 32} ${-233 - 6 * brow} ${side * 22} ${-228 - 6 * brow}`
      ),
      brown,
      4.6
    ) +
    // Its shower cap.
    k.solid(cap, 'cap', 7) +
    k.clip(
      cap,
      k.path(
        [
          [-38, -262, 7],
          [-10, -276, 6],
          [-14, -250, 7],
          [16, -262, 7],
          [42, -272, 6],
          [44, -248, 6],
        ]
          .map((dot) => k.disc(...dot))
          .join(''),
        '#fffaf0',
        0.9
      )
    ) +
    k.solid(
      range(9)
        .map((i) => k.disc(-60 + 15 * i, -236 + 6.5 * Math.sin((Math.PI * i) / 8), 9.5))
        .join(''),
      '#fffaf0',
      3,
      '#e0a7ae'
    ) +
    spots.join('') +
    suds.join('') +
    limb(k, k.d`M-76 -138Q-108 -96 ${-52 - 4 * rub} -64`, '#a9b7e6', '#6a79b6', 34) +
    // The other arm rubs the belly with a sponge.
    k.at(
      -6 + 20 * rub,
      -84 + 12 * Math.cos(Math.asin(Math.max(-1, Math.min(1, rub)))),
      k.solid(k.pill(0, 0, 46, 28, 10), 'gold', 4) +
        k.line('M-12-4v.1M2 3v.1M12-5v.1M-4-8v.1', '#d98f2c', 4.5, 0.7),
      { angle: 8 * rub }
    ) +
    limb(
      k,
      k.d`M76 -138Q${96 + 6 * rub} -92 ${20 + 20 * rub} ${-82 + 10 * Math.cos(1.57 * rub)}`,
      '#a9b7e6',
      '#6a79b6',
      34
    ) +
    // The trunk is in front of all.
    k.solid(
      tube(k, nose, thick) + k.disc(trunk[0][0], trunk[0][1], 25),
      'trunk',
      [6, 5],
      '#5a68a8'
    ) +
    k.line(folds.join(''), '#6573b4', 3.2, 0.55) +
    k.at(end[0], end[1], k.oval(0, 0, 5.5, 15, '#5b3a63') + k.oval(1, 0, 3, 10, '#3b2445'), {
      angle: turn,
    })
  );
}

/** A flower that stands on 0 0, `high` px tall. `up` 0…1 is how far it has come up, `sway` bends it. */
function bloom(k, { high, tone, up, sway, joy = 0, blink = 0, side = 1, look = 0 }) {
  const open = k.lerp(0.62, 1, up);
  const [hx, hy] = [k.lerp(27 * side, 0, up) + 12 * sway * up, k.lerp(-0.34 * high, -high, up)];
  const stem = k.d`M0 0Q${k.lerp(-10 * side, 0, up)} ${k.lerp(-0.72 * high, -0.6 * high, up)} ${hx} ${hy}`;
  const petals = range(9)
    .map((i) => {
      const a = (2 * Math.PI * i) / 9;
      const [x, y] = [21 * Math.sin(a), -21 * Math.cos(a)];
      const [px, py] = [15 * Math.sin(a), -15 * Math.cos(a)];
      return k.d`M${x - px} ${y - py}A10 15 ${(360 * i) / 9} 1 1 ${x + px} ${y + py}A10 15 ${(360 * i) / 9} 1 1 ${x - px} ${y - py}Z`;
    })
    .join('');
  const leaf = (dir, y) =>
    k.at(0.25 * hx * (1 - up), y, k.solid('M0 0C8-18 28-26 46-20C42-2 20 10 0 0Z', 'leaf', 3), {
      sx: dir,
      angle: dir * k.lerp(52, -4 + 6 * sway, up),
      scale: k.lerp(0.75, 1, up),
    });
  const face = (dx) =>
    blink > 0.5 || up < 0.45
      ? k.line(k.d`M${dx - 4} -3Q${dx} 1 ${dx + 4} -3`, brown, 2.8)
      : joy > 0.5
        ? k.line(k.d`M${dx - 4} -1Q${dx} -7 ${dx + 4} -1`, brown, 2.8)
        : k.oval(dx + look, -3, 3.6, 4.4, brown) +
          k.oval(dx + look - 1.2, -4.6, 1.3, 1.4, '#ffffff');
  return (
    k.line(stem, k.ink('leaf'), 9) +
    k.at(-0.8, -0.8, k.line(stem, k.blend('#b9a860', '#5fb878', up), 6.5)) +
    leaf(-1, -0.2 * high * k.lerp(0.6, 1, up)) +
    leaf(1, -0.32 * high * k.lerp(0.6, 1, up)) +
    k.at(
      hx,
      hy,
      k.solid(petals, tone, 4) +
        k.solid(k.disc(0, 0, 16.5), 'gold', 3) +
        face(-6) +
        face(6) +
        k.oval(-10.5, 3.5, 3, 2.2, '#f0805a', 0.7) +
        k.oval(10.5, 3.5, 3, 2.2, '#f0805a', 0.7) +
        (up < 0.45
          ? k.line('M-3.5 7Q0 4 3.5 7', brown, 2.4)
          : k.path('M-5 4Q0 6 5 4Q4 11 0 11Q-4 11-5 4Z', throat)),
      { angle: k.lerp(122 * side, 7 * sway, up), scale: open }
    )
  );
}

/** The part from u0 to u1 of the way of a drop that starts at x y, goes `dx` far, and falls `dy`. `rise` throws it up. */
function jet(k, [x, y], [dx, dy, rise], u0, u1) {
  const at = (u) => [x + dx * u, y - rise * u + (dy + rise) * u * u];
  const [ax, ay] = at(u0);
  const [bx, by] = at(u1);
  const half = (u1 - u0) / 2;
  return k.d`M${ax} ${ay}Q${ax + dx * half} ${ay + (-rise + 2 * (dy + rise) * u0) * half} ${bx} ${by}`;
}

/** Where the parts of the trunk are between two ways of holding it. */
const held = (k, from, to, u) =>
  from.map(([a, b], i) => [k.lerp(a, to[i][0], u), k.lerp(b, to[i][1], u)]);

// ---- za darmo: a pelican at a strawberry stall ----

/** A strawberry with its middle at 0 0, 44 px high. */
const strawberry = (k) =>
  k.solid(
    'M0-14C9-20 22-15 22-3C22 8 9 22 2 24Q0 25-2 24C-9 22-22 8-22-3C-22-15-9-20 0-14Z',
    'berry',
    5
  ) +
  k.line('M-10 3v.1M0 0v.1M11 3v.1M-5 11v.1M6 11v.1M1 18v.1M-14-5v.1M15-5v.1', '#ffd98a', 3, 0.95) +
  k.line('M-15-5Q-14-10-10-12', '#ffffff', 3.4, 0.6) +
  `<path d="M0-13L-13-7L-8-14L-15-20L-5-18L0-26L5-18L15-20L8-14L13-7Z" fill="#4fa764" stroke="#4fa764" stroke-width="4" stroke-linejoin="round"/>` +
  k.line('M0-20Q1-26 5-28', '#368163', 4);

// Each strawberry: where it lies in the crate, from the middle of its bottom, and where it ends in the
// beak, from the corner of the mouth. They fly in this order.
const berries = [
  [0, -122, 56, -2],
  [27, -103, 92, -2],
  [-26, -104, 24, -3],
  [2, -101, 118, -4],
  [40, -84, 74, -14],
  [-40, -83, 41, -22],
  [14, -82, 109, -20],
  [-13, -84, 18, -20],
  [53, -62, 76, -36],
  [-52, -63, 122, -25],
  [27, -61, 50, -44],
  [-26, -62, 101, -46],
  [0, -60, 75, -64],
];

/** The wooden crate, its bottom at 0 0, 134 px wide. `art` lies in it. */
const crate = (k, art) =>
  k.shadow(0, 0, 78) +
  k.path('M-60-62H60V-6H-60Z', '#7b4a2b') +
  k.path('M-60-62H60V-48H-60Z', '#4a1533', 0.25) +
  k.clip('M-120-220H120V-30H-120Z', art) +
  [-40, -13]
    .map(
      (y) =>
        k.solid(k.pill(0, y, 136, 24, 6), 'wood', 4) +
        k.line(k.d`M-46 ${y - 4}H-8M14 ${y + 3}H44`, k.ink('wood'), 2.4, 0.3) +
        k.line(
          both((side) => k.d`M${side * 58} ${y - 5}v.1M${side * 58} ${y + 5}v.1`),
          '#7b4a2b',
          3.6,
          0.8
        )
    )
    .join('');

/**
 * A board on a stick that stands at 0 0. `cut` strikes the 15, `zero` lets the 0 grow under it, and
 * `turn` 0…1 flips the board to its other side, where the 15 is as good as new.
 */
function price(k, cut, zero, turn) {
  const fresh = turn > 0.5;
  const small = fresh ? 0 : Math.min(1, zero);
  const [up, size] = [k.lerp(0, -36, small), k.lerp(66, 42, small)];
  const wide = 0.68 * size;
  const board =
    k.at(5, 7, k.path(k.pill(0, 0, 118, 138, 16), '#4a1533', 0.16)) +
    k.solid(k.pill(0, 0, 118, 138, 16), 'paper', 5) +
    k.line(k.pill(0, 0, 101, 121, 10), 'coral', 4.5) +
    k.write('15', 0, up, size, 'navy', 20) +
    (cut > 0.02 && !fresh
      ? k.line(
          k.d`M${-wide} ${up + 0.3 * size}L${k.lerp(-wide, wide, cut)} ${up + k.lerp(0.3, -0.3, cut) * size}`,
          'red',
          0.16 * size
        )
      : '') +
    (zero > 0.02 && !fresh ? k.at(0, 20, k.write('0', 0, 0, 70, 'leaf', 26), { scale: zero }) : '');
  return (
    k.solid('M-6-160H6V26H-6Z', 'wood', 3) +
    k.at(0, -138, board, { sx: Math.max(0.04, Math.abs(Math.cos(Math.PI * turn))) })
  );
}

/**
 * The beak of the pelican, the corner of its mouth at 0 0. `gape` is the angle between its halves,
 * `full` 0…1 how much hangs in its pouch, `heap` what lies in it.
 */
function beak(k, { gape, full, heap }) {
  const deep = k.lerp(16, 120, full);
  const sag = 5 + 9 * full;
  // The pouch hangs between the corner of the mouth and the tip, which is hard and stays pointed.
  const rim = k.d`M-14 2C26 ${sag} 92 ${sag} 134 0L156 -5`;
  const under = k.d`C${120 + 6 * full} ${0.34 * deep} ${100 + 6 * full} ${0.8 * deep} ${60 + 2 * full} ${0.96 * deep}C${36 - 4 * full} ${1.05 * deep} ${-4 - 14 * full} ${1.02 * deep} ${-12 - 14 * full} ${0.62 * deep}C${-15 - 14 * full} ${0.4 * deep} ${-15 - 10 * full} ${0.16 * deep} -14 2Z`;
  const pouch = k.d`M-14 2C26 ${sag} 92 ${sag} 134 0` + under;
  const tight = k.hold(full, 0.4, 0.95, 2, 3);
  return (
    // The far side of the pouch, and the dark in it.
    k.path(
      k.d`M-14 2C10 ${-7 - 6 * full} 110 ${-9 - 6 * full} 148 -4C100 ${sag + 4} 26 ${sag + 4} -14 2Z`,
      '#a8431f'
    ) +
    k.at(
      -4,
      -4,
      k.path('M2 2C40-6 100-5 146 5C100 13 40 16 0 12Z', '#c9582a') +
        k.solid(
          'M-2-17C22-29 76-16 148-7C157-6 160 3 155 11C152 16 147 14 146 7C100 3 44 4 2 9C-10 5-13-10-2-17Z',
          'bill',
          6
        ) +
        k.line('M12-15C50-16 90-8 128-2', '#fff3c4', 4, 0.75) +
        k.path('M137-8C141-7 145-7 148-7C157-6 160 3 155 11C152 16 147 14 146 7L137 5Z', '#e8662a'),
      { angle: -gape }
    ) +
    k.clip(`M-60-240H220V${k.n(0.6 * sag)}H-60Z`, heap) +
    k.solid(pouch, 'pouch', 4 + 6 * full) +
    // It is full to bursting, so it shines.
    (tight > 0.02
      ? k.line(
          k.d`M${-14 * full} ${0.3 * deep}C${-14 * full} ${0.54 * deep} ${-9 * full} ${0.72 * deep} 5 ${0.82 * deep}M17 ${0.88 * deep}v.1`,
          '#fff3bd',
          7.5,
          0.7 * tight
        ) + k.line(k.d`M30 ${sag + 15}Q62 ${sag + 21} 98 ${sag + 12}`, '#fff3bd', 6, 0.4 * tight)
      : '') +
    k.line(rim, k.ink('bill'), 8) +
    k.at(-0.5, -1, k.line(rim, '#ffc93f', 5.6)) +
    k.solid('M130-7C142-9 154-11 160-9C165-7 163 0 158 1C150 4 140 6 131 7Z', 'orange', 2.5)
  );
}

/** The head of the pelican, its middle at 0 0, without its beak. */
const pelicanHead = (k, { look, joy, shut, wide, beg }) =>
  k.solid(
    'M-22-22C-44-30-56-24-62-13C-52-17-46-13-42-8C-52-8-60 1-60 12C-49 4-41 7-32 12Z',
    'down',
    3
  ) +
  k.solid(
    'M-3-41C24-41 42-24 42-1C42 23 24 39-3 39C-28 39-43 23-43-1C-43-24-28-41-3-41Z',
    'down',
    7
  ) +
  k.oval(-17, 14, 11, 8, blush, 0.85) +
  eye(k, 21, -15, 10.5, { look, joy, shut, wide }) +
  eye(k, -10, -12, 13, { look, joy, shut, wide }) +
  k.line(
    k.d`M-24 ${-34 + 4 * beg}Q-13 ${-41} -1 ${-35 - 5 * beg}M13 ${-35 - 5 * beg}Q22 ${-39} 31 ${-33 + 3 * beg}`,
    brown,
    4.2
  );

/** The body of the pelican, its middle at 0 0. `flap` lifts its wing, `near` 0…1 lets its head throw a shade. */
const pelicanBody = (k, flap, near) =>
  [-26, -8, 12]
    .map((angle, i) =>
      k.at(
        -50,
        4,
        k.solid('M4-11C-12-15-28-11-35-2C-28 9-12 12 4 9Z', i === 1 ? 'down' : 'quill', 3),
        { angle }
      )
    )
    .join('') +
  k.solid(
    'M-64 4C-62-32-24-48 14-46C48-44 66-18 60 12C54 40 14 50-20 45C-46 40-65 26-64 4Z',
    'down',
    9
  ) +
  (near > 0.02
    ? k.clip(
        'M-64 4C-62-32-24-48 14-46C48-44 66-18 60 12C54 40 14 50-20 45C-46 40-65 26-64 4Z',
        k.path(k.disc(40, -20, 49), '#8d99c9', 0.42 * near)
      )
    : '') +
  k.at(
    18,
    -14,
    k.solid(
      'M-26 30C-44 40-64 40-78 31C-66 30-58 26-54 20C-66 22-78 17-83 8C-70 11-60 5-52-4Z',
      'quill',
      3
    ) +
      k.solid('M4-16C22-10 22 16 2 28C-20 40-48 34-62 16C-44 10-30-20 4-16Z', 'down', 5) +
      k.line('M-40 18Q-30 26-18 26M-28 6Q-16 16-2 16', '#c3c7dc', 3.2, 0.8),
    { angle: 58 * flap }
  );

/** A leg from its hip to its foot, and the foot with its web. `turn` tips the foot. */
const webbed = (k, [ax, ay], [bx, by], turn) =>
  limb(k, k.d`M${ax} ${ay}L${bx} ${by - 4}`, '#ffa63d', '#c96a1c', 11) +
  k.at(bx, by, k.solid('M-7-10C2-12 8-8 13-5L27 1Q31 5 26 6L-7 6Q-12 5-11-1Z', 'orange', 3), {
    angle: turn,
  });

// ---- umeblowany: a kangaroo opens her pouch ----

// The room in her pouch, around its middle: how far it opens, and its shape for that.
const pouchRim = (k, open) => {
  const [w, up, low] = [k.lerp(74, 106, open), k.lerp(-46, -66, open), k.lerp(-34, 74, open)];
  return k.d`M${-w} ${up}C${-0.55 * w} ${k.lerp(-36, -58, open)} ${0.55 * w} ${k.lerp(-36, -58, open)} ${w} ${up}C${1.12 * w} ${k.lerp(up, low, 0.55)} ${0.86 * w} ${low} ${0.5 * w} ${low}H${-0.5 * w}C${-0.86 * w} ${low} ${-1.12 * w} ${k.lerp(up, low, 0.55)} ${-w} ${up}Z`;
};

/** The joey, sitting with its seat at 0 0, 84 px tall. `joy` closes its eyes, `lean` tips it back. */
function joey(k, { look = [0, 0], joy = 0, sad = 0, ears = 0, shut = 0, lazy = 0 }) {
  const ear = (side) =>
    k.at(
      13 * side,
      -66,
      k.solid('M-8 4C-13-12-8-34 0-40C8-34 13-12 8 4Z', 'roo', 3) +
        k.path('M-3.5 0C-6-12-3-24 0-29C3-24 6-12 3.5 0Z', '#ffb7a0'),
      { angle: side * (14 + 34 * ears) }
    );
  const arm = (side) =>
    limb(
      k,
      k.d`M${side * 14} -32Q${side * k.lerp(21, 30, lazy)} ${k.lerp(-20, -37, lazy)} ${side * k.lerp(8, 43, lazy)} ${k.lerp(-14, -20, lazy)}`,
      'roo',
      '#9c5a30',
      9.5
    );
  const foot = (side) =>
    k.solid(k.pill(side * 15, -3, 16, 30, 8), 'roo', 3) + k.oval(side * 15, 2, 4.5, 6, '#ffd9b0');
  return (
    ear(-1) +
    ear(1) +
    k.solid('M0-42C18-42 24-22 23-8C22 2 12 4 0 4C-12 4-22 2-23-8C-24-22-18-42 0-42Z', 'roo', 4) +
    k.oval(0, -14, 13, 15, '#ffe2bd') +
    foot(-1) +
    foot(1) +
    arm(-1) +
    arm(1) +
    k.solid(
      'M0-78C18-78 26-66 26-54C26-40 14-34 0-34C-14-34-26-40-26-54C-26-66-18-78 0-78Z',
      'roo',
      4
    ) +
    k.oval(0, -46, 13, 9.5, '#ffe2bd') +
    k.oval(0, -51, 5, 3.6, brown) +
    k.line(sad > 0.5 ? 'M-4.5-41Q0-45 4.5-41' : 'M-5-44Q0-39 5-44', brown, 2.6) +
    both((side) => k.oval(18 * side, -48, 4.6, 3.4, blush, 0.85)) +
    both((side) => eye(k, 11 * side, -58, 6, { look, joy, shut })) +
    (sad > 0.5 ? k.line('M-17-68Q-11-71-6-73M17-68Q11-71 6-73', brown, 2.6) : '')
  );
}

// What furnishes the pouch. Each stands or hangs around 0 0.
const armchair = (k) =>
  k.solid('M-37-10V-58Q-37-78-18-78H18Q37-78 37-58V-10Z', 'plum', 7) +
  k.line('M-24-64Q-20-70-10-70', '#ffffff', 4, 0.5) +
  k.oval(-13, -48, 2.4, 2.4, k.ink('plum'), 0.5) +
  k.oval(13, -48, 2.4, 2.4, k.ink('plum'), 0.5) +
  k.line('M-32-4V3M32-4V3', 'wood', 7) +
  k.solid(k.pill(0, -18, 66, 28, 9), 'plum', 5) +
  both((side) => k.solid(k.pill(40 * side, -25, 20, 44, 10), 'plum', 5));
const standardLamp = (k, light) =>
  (light > 0 ? k.oval(0, -92, 62, 62, 'glow', 0.75 * light) : '') +
  k.line('M0-2V-90', 'gold', 5.5) +
  k.solid(k.pill(0, -2, 32, 8, 4), 'gold', 2.5) +
  k.solid('M-14-118H14L27-84Q0-77-27-84Z', light > 0 ? 'orange' : 'wood', 4) +
  k.line('M-12-113L-19-91', '#ffffff', 3.6, 0.6);
/** A chest of drawers, 50 px high. */
const drawers = (k) =>
  k.line('M-17-4V3M17-4V3', 'wood', 6) +
  k.solid(k.pill(0, -26, 46, 46, 5), 'coral', 4) +
  k.solid(k.pill(0, -50, 53, 8, 3.5), 'coral', 2.5) +
  [-37, -23, -9].map((y) => k.solid(k.pill(-1, y, 36, 11, 3), '#ff9a7c', 2, '#c9482f')).join('') +
  k.line('M-1-37v.1M-1-23v.1M-1-9v.1', '#fff2bf', 5);
const familyPicture = (k) =>
  k.at(3, 4, k.path(k.pill(0, 0, 46, 40, 5), '#4a1533', 0.18)) +
  k.solid(k.pill(0, 0, 46, 40, 5), 'gold', 3) +
  k.inset(
    k.pill(0, 0, 33, 27, 2),
    'sky',
    3,
    k.path('M-20 16V9Q-8-2 2 6Q12-6 20 6V16Z', 'leaf') + k.oval(7, -6, 4.6, 4.6, 'gold')
  );

/**
 * A kangaroo with her feet at 0 0, 312 px tall. `open` 0…1 pulls the edge of her pouch down, `inside`
 * is art in it around the middle of the pouch. `wink` closes one eye.
 */
function kangaroo(k, { open, inside, look, joy, wink, ears, tail }) {
  const ear = (side) =>
    k.at(
      29 * side,
      -262,
      k.solid('M-14 8C-22-14-14-44 0-54C14-44 22-14 14 8Z', 'roo', 5) +
        k.path('M-6 2C-10-14-6-32 0-39C6-32 10-14 6 2Z', '#ffb7a0'),
      { angle: side * (15 + ears) }
    );
  const foot = (side) =>
    k.solid(
      k.d`M${side * 30} -22C${side * 40} -34 ${side * 74} -34 ${side * 92} -18C${side * 106} -6 ${side * 104} 4 ${side * 88} 4H${side * 36}C${side * 22} 4 ${side * 22} -12 ${side * 30} -22Z`,
      'roo',
      5
    ) +
    k.line(
      k.d`M${side * 84} -14Q${side * 90} -8 ${side * 88} -1M${side * 70} -17Q${side * 76} -10 ${side * 74} -2`,
      k.ink('roo'),
      3,
      0.5
    );
  const rim = pouchRim(k, open);
  const [hx, hy] = [k.lerp(70, 98, open), k.lerp(-158, -148, open)];
  const arm = (side) =>
    limb(
      k,
      k.d`M${side * 58} -194C${side * 96} -196 ${side * 124} -176 ${side * hx} ${hy}`,
      'roo',
      '#9c5a30',
      23
    ) +
    k.solid(k.disc(side * hx, hy, 14), 'roo', 4) +
    k.line(
      k.d`M${side * hx - 4} ${hy + 2}V${hy + 11}M${side * hx + 4} ${hy + 2}V${hy + 11}`,
      k.ink('roo'),
      2.8,
      0.55
    );
  return (
    k.solid(
      k.d`M70 -60C120 -40 150 -30 172 ${-50 - 6 * tail}C190 ${-70 - 10 * tail} 186 ${-100 - 10 * tail} 200 ${-104 - 12 * tail}C216 ${-106 - 12 * tail} 218 ${-70 - 10 * tail} 200 -42C176 -8 120 0 76 -8Z`,
      'roo',
      7
    ) +
    ear(-1) +
    ear(1) +
    k.solid(
      'M0-218C40-218 60-206 74-186C102-160 126-124 122-78C118-30 78-6 0-6C-78-6-118-30-122-78C-126-124-102-160-74-186C-60-206-40-218 0-218Z',
      'roo',
      13
    ) +
    k.path(
      'M0-196C34-196 52-180 70-158C92-130 100-104 96-74C90-36 56-16 0-16C-56-16-90-36-96-74C-100-104-92-130-70-158C-52-180-34-196 0-196Z',
      'belly'
    ) +
    foot(-1) +
    foot(1) +
    k.at(
      0,
      -96,
      k.at(0, 5, k.path(rim, k.ink('roo'), 0.5)) +
        k.inset(rim, 'wall', 7, inside) +
        // The soft edge of the pouch. In front it stands out.
        k.line(rim, '#a5623a', 9, 0.4) +
        k.at(-0.8, -1.4, k.line(rim, 'belly', 6.5))
    ) +
    k.solid(
      'M0-286C34-286 50-266 50-244C50-232 46-224 38-216C36-196 22-184 0-184C-22-184-36-196-38-216C-46-224-50-232-50-244C-50-266-34-286 0-286Z',
      'roo',
      7
    ) +
    k.oval(0, -207, 27, 20, 'belly') +
    k.solid('M-13-222C-13-230 13-230 13-222C13-214 6-209 0-209C-6-209-13-214-13-222Z', brown, 2.4) +
    k.oval(-4, -223, 4, 2, '#ffffff', 0.5) +
    k.line('M0-209V-203M-11-201Q0-191 11-201', brown, 3.8) +
    both((side) => k.oval(36 * side, -222, 8, 6, blush, 0.85)) +
    eye(k, -22, -244, 11, { look, joy }) +
    eye(k, 22, -244, 11, { look, joy: Math.max(joy, wink) }) +
    k.line('M-33-262Q-23-269-13-264M33-262Q23-269 13-264', brown, 4) +
    arm(-1) +
    arm(1)
  );
}
/** Lets a thing fall from above to 0 0 between a and b and settle there with a small bounce. */
const dropped = (k, t, a, b, art) => {
  const u = k.span(t, a, b);
  if (!u) return '';
  const high = 150 * (1 - Math.min(1, 1.35 * u) ** 2) + 9 * Math.sin(Math.PI * k.span(u, 0.74, 1));
  const flat = 0.13 * k.beat(t, a + 0.7 * (b - a), b + 0.02);
  return k.at(0, -high, art, { sx: 1 + flat, sy: 1 - flat });
};

// ---- rozłączyć się: Bociana sings out of a phone ----

/** The button that ends a call, with a receiver that lies on it, around 0 0. */
const hangUp = (k, pressed) =>
  k.at(2, 5 - 4 * pressed, k.path(k.disc(0, 0, 28), '#4a1533', 0.3)) +
  k.at(
    0,
    2 * pressed,
    k.solid(k.disc(0, 0, 28), 'red', 5) +
      k.line('M-12 2C-7-6 7-6 12 2', '#fff8ea', 7.5) +
      k.line('M-14 2L-12 7M14 2L12 7', '#fff8ea', 10.5),
    { scale: 1 - 0.1 * pressed }
  );

// Her notes: which share of the song is over when it leaves her beak, how steeply it climbs, its size,
// its colour, and whether it is a double one.
const aria = [
  [0.06, -34, 21, 'teal', 1],
  [0.17, 18, 17, 'coral', 0],
  [0.27, -50, 19, 'plum', 0],
  [0.38, -8, 23, 'navy', 1],
  [0.48, -58, 21, 'coral', 0],
  [0.6, 26, 22, 'teal', 0],
  [0.71, -26, 24, 'plum', 1],
  [0.81, -66, 19, 'navy', 0],
  [0.91, 8, 21, 'coral', 1],
];

/** The notes in the air. When the call ends at `over`, they stop and drop to the ground. */
function notesOf(k, t, [x, y], over) {
  return aria
    .map(([from, climb, size, tone, two], i) => {
      const u = (Math.min(t, over) - from * over) / 0.21;
      if (u <= 0 || u >= 1) return '';
      const at = [x + 158 * u ** 0.85, y + climb * u + 9 * Math.sin(9 * u + i)];
      // Falls, bounces once and lies there until the next call.
      const floor = 318 - 7 * (i % 3);
      const since = Math.max(0, (t - over - 0.012 * (i % 4)) / 0.085);
      const fall = Math.min(1, since) ** 2;
      const bounce = 16 * Math.sin(Math.PI * k.span(since, 1, 1.7));
      const gone = k.ramp(t, 0.77 + 0.01 * (i % 4), 0.83 + 0.01 * (i % 4));
      const lies = (i % 2 ? 1 : -1) * (70 + 9 * (i % 3));
      return k.at(at[0], k.lerp(at[1], floor, fall) - bounce, k.note(0, 0, size, tone, !!two), {
        angle: k.lerp(9 * k.swing(t, 9, i / 5) * (since ? 0 : 1), lies, Math.min(1, since)),
        scale: k.pop(u, 0, 0.3) * (0.6 + 0.5 * u) * (1 - 0.6 * gone),
        opacity: (since ? 1 : k.hold(u, 0, 0.05, 0.86, 1)) * (1 - gone),
      });
    })
    .join('');
}

// ---- szkoda: Szarlotka and the sofa ----

/** Stuffing that wells out of a hole at 0 0, about 60 px wide. */
const stuffing = (k) =>
  k.solid(
    'M-30 10C-40 4-38-12-26-12C-26-26-8-30-2-20C6-30 24-26 24-12C38-14 40 6 28 10C24 22 6 22 0 14C-8 22-26 20-30 10Z',
    'fluff',
    6,
    '#c9a3a0'
  ) + k.line('M-18-4Q-14-12-6-10M8-6Q14-12 20-6', '#d9b9b0', 2.8, 0.6);

/** A steel spring from 0 0 up, `high` px long. */
const spring = (k, high) => {
  const way = `M0 0${range(6)
    .map((i) => {
      const [a, b] = [-(high * (i + 0.5)) / 6, -(high * (i + 1)) / 6];
      const side = i % 2 ? -1 : 1;
      return k.d`C${side * 16} ${a + high / 12} ${side * 16} ${a - high / 12} 0 ${b}`;
    })
    .join('')}`;
  return k.line(way, '#6f7b8e', 7) + k.line(way, '#dfe6ec', 3.4);
};

const plume = (k) =>
  k.solid('M-15 2C-9-9 7-9 17-1C7 7-8 9-15 2Z', 'fluff', 2.5, '#c9a3a0') +
  k.line('M-21 4Q-2 1 10-1', '#d9b48c', 2);

/** A sofa that stands with its middle at 0 0, 370 px wide. `torn` shows what is left of it. */
function sofa(k, torn, boing = 0) {
  const cushion = (x, y, w, h, r) =>
    k.solid(k.pill(x, y, w, h, r), 'velvet', 7) +
    k.line(
      k.d`M${x - w / 2 + 14} ${y - h / 2 + 13}Q${x - w / 2 + 18} ${y - h / 2 + 8} ${x - w / 2 + 34} ${y - h / 2 + 8}`,
      '#ffffff',
      4,
      0.4
    );
  const leg = (x, angle) => k.at(x, -14, k.solid('M-9-6H9L6 14H-6Z', 'wood', 3), { angle });
  const back =
    k.solid('M-156-40V-142Q-156-170-128-170H128Q156-170 156-142V-40Z', 'velvet', 9) +
    cushion(-70, -112, 138, 92, 20) +
    cushion(72, -112, 138, 92, 20);
  const front =
    cushion(-71, -60, 142, 42, 15) +
    cushion(73, -60, 142, 42, 15) +
    k.solid(k.pill(0, -30, 300, 34, 9), 'velvet', 6) +
    both((side) => k.solid(k.pill(162 * side, -58, 50, 92, 22), 'velvet', 7));
  if (!torn) return leg(-124, 0) + leg(124, 0) + back + front;
  // Bites in its corner, a hole in its back, and what comes out of them.
  const bites = k.disc(152, -168, 30) + k.disc(112, -180, 24) + k.disc(168, -128, 20);
  const hole =
    'M34-140L48-134L58-148L74-138L90-150L98-132L114-128L106-112L118-98L100-92L92-78L76-86L58-76L52-92L34-96L42-112L28-124Z';
  const rip =
    'M-124-68L-112-62L-100-72L-86-62L-70-72L-56-62L-40-70L-34-58L-50-50L-66-56L-82-46L-98-54L-116-48Z';
  return (
    leg(-124, 0) +
    leg(118, 40) +
    k.cut(bites, back) +
    printed(k, 'stuffing', 132, -146, { scale: 0.62, angle: -30 }) +
    printed(k, 'stuffing', 104, -160, { scale: 0.42 }) +
    k.inset(hole, 'rip', 7) +
    printed(k, 'stuffing', 70, -104, { scale: 1.02, angle: -8 }) +
    printed(k, 'stuffing', 94, -120, { scale: 0.6, angle: 14 }) +
    front +
    k.path(rip, 'rip') +
    printed(k, 'stuffing', -92, -66, { scale: 0.72 }) +
    printed(k, 'stuffing', -56, -66, { scale: 0.66, angle: 12 }) +
    k.at(28, -70, k.at(0, 0, spring(k, 62 + 16 * boing)), { angle: 12 + 9 * boing }) +
    printed(k, 'stuffing', 4, -78, { scale: 0.5 }) +
    k.at(124, -70, spring(k, 44 - 12 * boing), { angle: 34 - 8 * boing }) +
    printed(k, 'stuffing', 116, -80, { scale: 0.44 }) +
    k.line(
      'M30-38L22-18M44-38L36-18M58-38L50-18M150-84L142-52M162-86L154-54M174-84L166-52',
      '#fff3dc',
      5,
      0.85
    )
  );
}

/** What she still has in her mouth: a piece of the sofa, its upper edge at 0 0. */
const evidence = (k) =>
  k.solid(
    'M-15-5L-4-9L7-6L18-9L22 6L16 15L22 27L12 24L4 33L-4 24L-14 28L-12 14L-19 6Z',
    'velvet',
    4
  ) + k.line('M-12 10L-6 26M-2-5L0 4', '#fff3dc', 2.4, 0.5);
/** One of her paws that comes out of the cloud. It points up from 0 0. */
const wildPaw = (k) =>
  k.solid(
    'M-15 34C-18 12-16-4-10-10C-16-24 2-32 8-24C20-28 26-14 18-6C20 4 18 18 17 34Z',
    '#ffe0ae',
    5,
    '#b9744a'
  ) + k.line('M-3-14V-22M7-13V-21', '#c98a5a', 3, 0.8);

/** The cloud of dust in which it happens, around 0 0. `size` 0…1, `t` makes it seethe. */
function brawl(k, t, size) {
  if (size < 0.02) return '';
  const balls = (from, count, wide, high, big) =>
    range(count)
      .map((i) => {
        const turn = (2 * Math.PI * (i + from)) / count + 4.4 * t;
        const r = big + 0.22 * big * k.swing(t, 15, 0.37 * i + from);
        return k.disc(wide * Math.cos(turn), high * Math.sin(turn), r);
      })
      .join('');
  const [outer, inner] = [
    balls(0, 11, 148, 66, 57),
    balls(0.5, 7, 88, 34, 45) + k.pill(0, 0, 170, 60, 30),
  ];
  // Now and then a paw comes out, or the sofa gives a star.
  const limbs = [
    [0.195, 0.25, -112, -120, -28],
    [0.25, 0.305, 92, -128, 20],
    [0.31, 0.365, -26, -140, -4],
    [0.22, 0.275, 204, -34, 66],
    [0.28, 0.335, -206, -30, -66],
  ].map(([a, b, x, y, turn]) => {
    const out = k.beat(t, a, b);
    const [dx, dy] = turned(0, 70 * (1 - out), turn);
    return out > 0.02
      ? k.at(x + dx, y + dy, wildPaw(k), { angle: turn + 16 * k.swing(t, 30) })
      : '';
  });
  const bangs = [
    [0.21, 142, -92, 20, 'gold'],
    [0.25, -58, -116, 15, 'coral'],
    [0.285, 178, 44, 17, 'gold'],
    [0.325, -156, -78, 18, 'gold'],
    [0.345, 44, -118, 14, 'coral'],
  ].map(([from, x, y, r, tone]) => {
    const u = k.span(t, from, from + 0.075);
    return u > 0 && u < 1
      ? k.at(x * (1 + 0.34 * u), y * (1 + 0.42 * u), k.star(0, 0, r, tone), {
          angle: 90 * u,
          scale: Math.sin(Math.PI * u) ** 0.6,
        })
      : '';
  });
  return k.at(
    0,
    0,
    limbs.join('') +
      bangs.join('') +
      k.at(6, 10, k.path(outer, '#d9a39c')) +
      k.path(outer + k.pill(0, 0, 250, 120, 60), '#fff0de') +
      k.at(3, 6, k.path(inner, '#efc9b4')) +
      k.path(inner, '#fffaf1'),
    { scale: size, angle: 4 * k.swing(t, 13) }
  );
}

// What flies out of the cloud: when, where to, and what.
const debris = [
  [0.19, -170, 150, 'plume'],
  [0.205, 160, 170, 'scrap'],
  [0.225, 60, 200, 'plume'],
  [0.245, -110, 190, 'scrap'],
  [0.265, 190, 130, 'plume'],
  [0.285, -190, 110, 'scrap'],
  [0.3, 110, 190, 'plume'],
  [0.32, -40, 210, 'plume'],
  [0.34, 170, 160, 'scrap'],
];

// ---- przytulny: a mitten in the snow ----

// The opening of the mitten: its middle, its rim and the hollow in it.
const door = { x: 300, y: 204 };
const hollow = (k, grow = 0) => {
  const [a, b] = [84 + grow, 94 + grow];
  return k.d`M${door.x - a} ${door.y}A${a} ${b} 0 0 1 ${door.x + a} ${door.y}A${a} ${b} 0 0 1 ${door.x - a} ${door.y}Z`;
};

/** The mitten lies on its side. Its thumb points up, its opening looks at us. */
function mitten(k) {
  const palm =
    'M300 84C250 74 196 74 150 88C80 108 22 166 24 240C26 298 84 322 148 324L292 322L300 200Z';
  const thumb =
    'M246 108C250 68 224 34 176 27C142 22 106 24 88 40C74 54 82 72 102 75C126 78 146 78 158 92C164 100 166 112 168 126C196 150 240 142 246 108Z';
  const row = (x, lean) => k.d`M${x} 60Q${x - lean} 200 ${x + 8} 340`;
  const zigzag = range(15).map(
    (i) =>
      k.d`${i ? 'L' : 'M'}${(i % 2 ? 124 : 106) - 26 * Math.sin((Math.PI * i) / 14)} ${82 + 18 * i}`
  );
  const hearts = [
    [148, 138, 15],
    [137, 190, 16],
    [140, 243, 16],
    [156, 294, 15],
  ].map(([x, y, size]) => k.at(x, y, k.heart(0, 0, size, 'knitwhite'), { angle: 8 }));
  const stitches = [
    [56, 190],
    [50, 222],
    [56, 254],
    [70, 284],
    [230, 116],
    [222, 150],
    [219, 184],
    [220, 218],
    [224, 252],
    [231, 286],
  ].map(([x, y]) => k.d`M${x - 7} ${y - 7}L${x} ${y}L${x - 7} ${y + 7}`);
  // The snow that has settled on it.
  const snowy =
    'M96 118C120 96 146 84 172 80C200 72 262 74 296 84C290 100 272 98 262 94C250 106 232 102 224 94C210 104 196 100 188 96C178 110 158 106 150 104C138 122 118 116 112 114C106 122 98 122 96 118Z';
  return (
    k.solid(thumb, 'wool', 8) +
    k.clip(thumb, k.line('M136 18Q122 50 132 86M160 18Q146 52 158 96', 'knitwhite', 7, 0.95)) +
    k.solid(
      'M82 46C94 26 128 21 164 26C196 29 224 44 238 66C230 72 220 66 214 58C206 66 194 60 188 50C178 58 166 52 160 46C150 54 138 50 132 44C122 52 110 48 106 44C98 52 84 54 82 46Z',
      'drift',
      4
    ) +
    k.solid(palm, 'wool', [4, 14]) +
    k.clip(
      palm,
      k.line(row(94, 30) + row(206, 30), 'knitwhite', 8) +
        k.line(zigzag.join(''), 'knitwhite', 6) +
        hearts.join('') +
        k.line(stitches.join(''), k.ink('wool'), 3.6, 0.35)
    ) +
    k.solid(snowy, 'drift', 4)
  );
}

/** Its cuff, ribbed and soft, as a ring around the hollow. */
function cuff(k) {
  const ribs = range(30).map((i) => {
    const turn = (2 * Math.PI * i) / 30;
    const p = (a, b) => k.d`${door.x + a * Math.cos(turn)} ${door.y + b * Math.sin(turn)}`;
    return `M${p(91, 101)}L${p(105, 116)}`;
  });
  return (
    k.cut(
      hollow(k),
      k.solid(hollow(k, 27), 'knitwhite', 7) + k.line(ribs.join(''), k.ink('knitwhite'), 5, 0.3)
    ) + k.line(hollow(k, 1), k.ink('knitwhite'), 3, 0.35)
  );
}

/** The wolf's head around 0 0, 112 px wide. */
function wolf(k, { shut, look, smile }) {
  const ear = (side) =>
    k.at(
      side * 34,
      -38,
      k.solid('M-17 14C-18-10-8-32 2-38C14-26 20-4 16 14Z', 'wolf', 4) +
        k.path('M-8 8C-8-6-2-20 2-24C8-16 10-4 8 8Z', '#f3b4ac'),
      { angle: side * 14, sx: side }
    );
  return (
    ear(-1) +
    ear(1) +
    k.solid(
      'M0-52C34-52 50-32 54-6C60 2 66 10 62 16C56 20 52 22 48 26C36 44 18 50 0 50C-18 50-36 44-48 26C-52 22-56 20-62 16C-66 10-60 2-54-6C-50-32-34-52 0-52Z',
      'wolf',
      7
    ) +
    k.path(
      'M0-4C10-20 34-20 40-4C46 4 50 14 46 24C34 40 18 46 0 46C-18 46-34 40-46 24C-50 14-46 4-40-4C-34-20-10-20 0-4Z',
      '#fff6ea'
    ) +
    k.path(
      'M0-52C8-52 12-40 8-26C6-18 3-12 0-8C-3-12-6-18-8-26C-12-40-8-52 0-52Z',
      k.ink('wolf'),
      0.35
    ) +
    both((side) => k.oval(35 * side, 14, 9, 6.5, blush, 0.85)) +
    both((side) => eye(k, 22 * side, -3, 11, { shut: side < 0 ? shut[0] : shut[1], look })) +
    k.solid('M-12 6C-12-2 12-2 12 6C12 14 5 18 0 18C-5 18-12 14-12 6Z', brown, 2.4) +
    k.oval(-4, 5, 4, 2, '#ffffff', 0.55) +
    k.line(
      k.d`M0 18V25M-14 ${25 - smile}Q-7 ${33 + smile} 0 25Q7 ${33 + smile} 14 ${25 - smile}`,
      brown,
      3.8
    )
  );
}

/** The hare's head around 0 0, 66 px wide. Its ears lie back. */
const hare = (k, { shut, look }) =>
  k.at(
    -12,
    -22,
    k.solid('M-8 6C-16-18-12-48 0-56C12-48 14-18 8 6Z', 'hare', 3) +
      k.path('M-3 0C-8-18-5-38 0-44C6-38 7-18 3 0Z', '#ffb7a8'),
    { angle: 8 }
  ) +
  k.at(
    12,
    -22,
    k.solid('M-8 6C-16-18-12-48 0-56C12-48 14-18 8 6Z', 'hare', 3) +
      k.path('M-3 0C-8-18-5-38 0-44C6-38 7-18 3 0Z', '#ffb7a8'),
    { angle: 48 }
  ) +
  k.solid(
    'M0-32C22-32 34-16 34 2C34 20 20 30 0 30C-20 30-34 20-34 2C-34-16-22-32 0-32Z',
    'hare',
    5,
    '#b98f8a'
  ) +
  both((side) => k.oval(21 * side, 9, 7, 5, blush, 0.85)) +
  both((side) => eye(k, 13 * side, -3, 8, { shut, look })) +
  k.solid('M-6 5C-6 1 6 1 6 5C6 9 2 11 0 11C-2 11-6 9-6 5Z', 'coral', 1.5) +
  k.line('M0 11V14M-7 14Q-3.5 19 0 14Q3.5 19 7 14', brown, 2.8);

/**
 * The quilt that covers them, up to `top`. Something under it makes a bump `high` at `bump`, `lift`
 * 0…1 opens it on the right.
 */
function quilt(k, top, { bump = 300, high = 0, lift = 0 }) {
  const patches = ['teal', 'gold', 'coral', 'plum', 'gold', 'coral', 'plum', 'teal'];
  const points = range(23).map((i) => {
    const x = 190 + 10 * i;
    return [
      x,
      top +
        7 * Math.cos((x - 190) / 26) +
        5 -
        high * Math.exp(-(((x - bump) / 24) ** 2)) +
        34 * lift * k.ramp(x, 310, 390),
    ];
  });
  const edge = `M${points.map(([x, y]) => k.d`${x} ${y}`).join('L')}`;
  const way = edge + 'V330H190Z';
  const fields = range(12).map((i) => {
    const [col, row] = [i % 4, Math.floor(i / 4)];
    return k.path(
      k.pill(218 + 42 * col + 7 * row, 272 + 36 * row, 41, 35, 3),
      patches[(i + 3 * row) % 8]
    );
  });
  const seams =
    [0, 1, 2].map((i) => k.d`M190 ${254 + 36 * i}H420`).join('') +
    range(5)
      .map((i) => k.d`M${195 + 42 * i} 236L${215 + 42 * i} 336`)
      .join('');
  return (
    k.at(0, -6, k.path(way, '#7a3a22', 0.22)) +
    k.clip(
      way,
      k.path('M180 180H420V340H180Z', 'plum') +
        fields.join('') +
        dashes(k, seams, '#fff6dc', 2.6, '5 6', 0.55)
    ) +
    k.line(edge, '#ecc9a0', 11) +
    k.at(-0.6, -1.6, k.line(edge, '#fff6e6', 8.5))
  );
}

/** Fairy lights along the upper rim of the hollow. They twinkle with `t`. */
function fairyLights(k, t) {
  const spots = range(7).map((i) => {
    const turn = -Math.PI * (0.13 + 0.123 * i);
    return [door.x + 74 * Math.cos(turn), door.y + 81 * Math.sin(turn) + 5 * (i % 2)];
  });
  return (
    k.line(`M${spots.map(([x, y]) => k.d`${x} ${y - 4}`).join('L')}`, '#8a4a3a', 2.6) +
    spots
      .map(([x, y], i) => {
        const glow = 0.75 + 0.25 * k.swing(t, 4, 0.31 * i);
        return (
          k.oval(x, y + 4, 15, 15, 'lamplight', glow) +
          k.solid(
            k.d`M${x - 4} ${y - 2}H${x + 4}C${x + 8} ${y + 5} ${x + 4} ${y + 12} ${x} ${y + 13}C${x - 4} ${y + 12} ${x - 8} ${y + 5} ${x - 4} ${y - 2}Z`,
            ['coral', 'gold', 'teal'][i % 3],
            2
          )
        );
      })
      .join('')
  );
}

// ---- podpisać: a hen signs a contract, "jak kura pazurem" ----

/**
 * The way of her pen: a big first letter, a scrawl that gets flatter, and a flourish back under it. It
 * lies on the paper, so it is flat. Points as [x, y] on the stage.
 */
const [signature, lettersEnd] = (() => {
  // Where each loop starts, how high it is and how wide.
  const loops = [
    [212, 27, 21],
    [252, 9, 10],
    [276, 21, 13],
    [306, 8, 10],
    [328, 15, 11],
    [352, 5, 9],
    [372, 11, 9],
    [394, 3, 8],
    [412, 1, 5],
  ];
  const points = loops.slice(1).flatMap(([x, high, wide], i) => {
    const [from, h, w] = loops[i];
    return range(16).map((j) => {
      const u = j / 16;
      const turn = 2 * Math.PI * u;
      const mix = (a, b) => a + (b - a) * u;
      return [
        mix(from, x) + mix(w, wide) * Math.sin(turn),
        308 - 6 * (i + u) * 0.125 - mix(h, high) * (1 - Math.cos(turn)),
      ];
    });
  });
  const [ex, ey] = points.at(-1);
  const flourish = range(24).map((j) => {
    const u = (j + 1) / 24;
    const v = 1 - u;
    const mix = (a, b, c, d) => v ** 3 * a + 3 * v * v * u * b + 3 * v * u * u * c + u ** 3 * d;
    return [mix(ex, ex + 50, 344, 206), mix(ey, 292, 326, 323)];
  });
  return [[...points, ...flourish], (points.length - 1) / (points.length + 23)];
})();

/** Where the pen is after the share u of its way, and the line up to there. */
function written(k, u) {
  const far = u * (signature.length - 1);
  const i = Math.min(signature.length - 2, Math.floor(far));
  const between = ([ax, ay], [bx, by], v) => [k.lerp(ax, bx, v), k.lerp(ay, by, v)];
  const tip = between(signature[i], signature[i + 1], far - i);
  const seen = [...signature.slice(0, i + 1), tip];
  const way = seen.map(([x, y], j) => {
    if (!j) return k.d`M${x} ${y}`;
    const [mx, my] = j < seen.length - 1 ? between([x, y], seen[j + 1], 0.5) : [x, y];
    return k.d`Q${x} ${y} ${mx} ${my}`;
  });
  return { tip, way: way.join('') };
}

/** The contract on the ground: a sheet that lies flat, with its lines, a place to sign and `art`. */
const contract = (k, art) =>
  k.at(5, 8, k.path('M92 226H436L474 338H22Z', '#4a1533', 0.17)) +
  k.path(
    k.soft(
      [
        [92, 224],
        [436, 224],
        [476, 336],
        [20, 336],
      ],
      7
    ),
    'leaflet'
  ) +
  k.path('M22 330H474L476 335Q477 337 473 337H23Q19 337 20 335Z', '#d8b592', 0.55) +
  k.line('M112 239H372M106 254H300', '#dccfc4', 5, 0.9) +
  k.line('M184 310H452', '#b7a69a', 3) +
  art;

/** A fountain pen that writes at 0 0 and leans to the right. */
const fountainPen = (k) =>
  k.at(
    0,
    0,
    k.solid('M0 0C-6-8-8-15-7-24H7C8-15 6-8 0 0Z', 'gold', 2.5) +
      k.line('M0-4V-16', '#8a5a1c', 1.8, 0.8) +
      k.solid('M-8-22H8L9-36H-9Z', 'navy', 3) +
      k.solid(k.pill(0, -39, 21, 8, 3), 'gold', 2) +
      k.solid('M-10-43H10L9-96Q8-104 0-104Q-8-104-9-96Z', 'coral', 4) +
      k.line('M-4.5-52V-86', '#ffffff', 3.4, 0.55),
    { angle: 24 }
  );

/** A leg from [ax, ay] over its knee to [bx, by]. `bow` says to which side the knee bends. */
function henLeg(k, [ax, ay], [bx, by], bow) {
  const [dx, dy] = [bx - ax, by - ay];
  const far = Math.min(126, Math.hypot(dx, dy) || 1);
  const high = Math.sqrt(Math.max(0, 64 * 64 - (far * far) / 4)) * bow;
  const [kx, ky] = [(ax + bx) / 2 + (dy / far) * high, (ay + by) / 2 - (dx / far) * high];
  const way = k.d`M${ax} ${ay}L${kx} ${ky}L${bx} ${by}`;
  return k.line(way, '#c96a1c', 11.5) + k.at(-1.2, -1.2, k.line(way, '#f9a53f', 8));
}

/** The three toes of a foot that stands at 0 0. */
const toes = (k) =>
  k.line('M0-6L-17 3M0-6L4 6M0-6L22 1', '#c96a1c', 9.5) +
  k.at(-0.8, -1, k.line('M0-6L-17 3M0-6L4 6M0-6L22 1', '#f9a53f', 6.5));

/**
 * The hen without her legs, her hip at 0 0. `look` moves her eyes, `joy` closes them, `bob` pushes her
 * head forward, `proud` lifts it, `flap` lifts her wing.
 */
function hen(k, { look, joy, shut = 0, bob, proud, flap }) {
  const feather = (angle, long, tone) =>
    k.at(
      -58,
      -66,
      k.solid(
        k.d`M-9 6C-15 ${-0.5 * long} -10 ${-0.9 * long} 0 ${-long}C10 ${-0.9 * long} 15 ${-0.5 * long} 9 6Z`,
        tone,
        4
      ),
      { angle }
    );
  const glass = (x, r) =>
    k.line(
      k.d`M${x - 0.62 * r} ${-138 - 0.1 * r}Q${x - 0.55 * r} ${-138 - 0.55 * r} ${x - 0.12 * r} ${-138 - 0.66 * r}`,
      '#ffffff',
      3,
      0.85
    ) + k.line(k.disc(x, -138, r), 'wine', 4.2);
  const head = k.at(
    36,
    -92,
    k.at(
      -36,
      92,
      k.solid(
        'M14-170C6-190 20-196 26-186C26-204 44-206 46-188C54-200 68-190 60-172C48-164 24-162 14-170Z',
        'red',
        4
      ) +
        k.solid('M66-108C78-106 80-88 70-84C60-82 56-96 58-106Z', 'red', 3) +
        k.solid(
          'M38-176C62-176 76-160 76-138C76-118 66-106 58-92C40-78 8-76-2-92C-4-108 0-120 2-138C4-160 18-176 38-176Z',
          'plumage',
          7
        ) +
        // Her collar, black and white.
        k.solid(
          'M-14-84C-8-104 6-110 12-112C26-98 48-98 62-108C70-98 72-88 70-78L58-88L50-72L38-86L28-68L18-84L6-68L0-84L-14-68Z',
          'tailcoat',
          3
        ) +
        k.oval(23, -119, 9, 6.5, blush, 0.85) +
        k.oval(66, -120, 6.5, 5.5, blush, 0.85) +
        eye(k, 34, -138, 11.5, { look, joy, shut }) +
        eye(k, 62, -138, 9.5, { look, joy, shut }) +
        glass(34, 17) +
        glass(63, 14) +
        k.line('M17-139C4-138-4-124-8-100', 'gold', 3, 0.95) +
        k.solid('M46-134C58-142 80-134 92-120C78-112 58-112 46-118Z', 'gold', 4) +
        k.path('M49-117C62-112 74-113 84-116C76-106 58-104 49-110Z', '#d9822a')
    ),
    { angle: 7 * bob - 13 * proud }
  );
  return (
    feather(-66, 74, 'tailcoat') +
    feather(-44, 88, 'tailcoat') +
    feather(-22, 92, 'tailcoat') +
    feather(-2, 80, 'plumage') +
    k.solid(
      'M-66-86C-44-106 30-108 58-88C84-68 80-24 52-4C26 12-22 12-50-6C-82-26-90-64-66-86Z',
      'plumage',
      10
    ) +
    k.line('M-24-6q7 7 14 0M0-2q7 7 14 0M24-8q7 7 14 0', '#d9b9b0', 3.4, 0.7) +
    k.at(
      -30,
      -66,
      k.solid(
        'M-6-10C24-14 50 0 54 22C44 26 40 24 36 22C36 34 26 36 20 32C16 44 4 42 0 36C-14 38-26 14-6-10Z',
        'plumage',
        6,
        '#c39a9c'
      ) + k.line('M8 6Q22 6 34 18M-2 16Q8 18 18 28', '#d9b9b0', 3.2, 0.7),
      { angle: -52 * flap }
    ) +
    head
  );
}
/** Her claw around the pen, its middle at 0 0. */
const claw = (k) =>
  k.line('M-9-8L8-3M-8 1L8 6M-10 9L6 13', '#c96a1c', 9) +
  k.at(-0.6, -0.8, k.line('M-9-8L8-3M-8 1L8 6M-10 9L6 13', '#f9a53f', 6));

// ---- wprowadzić się: a giraffe moves into a lighthouse ----

// The middle of the tower, where its walls end, and its doorway: left and right side, the top of its
// walls, its step.
const [axis, eaves] = [336, 156];
const gate = { left: 266, right: 332, wall: 249, step: 302 };
const archway = (more) => {
  const r = (gate.right - gate.left) / 2 + more;
  return `M${gate.left - more} ${gate.step}V${gate.wall}A${r} ${r} 0 0 1 ${gate.right + more} ${gate.wall}V${gate.step}Z`;
};

/** The leaf of the door. Its hinge is on the right, `open` 0…1 swings it out to us. */
function gateLeaf(k, open) {
  const turn = 2.05 * open;
  const wide = gate.right - gate.left;
  const place = ([u, y]) => [
    gate.right - wide * u * Math.cos(turn),
    254 + (y - 254) * (1 + 0.12 * u * Math.sin(turn)),
  ];
  const arch = range(11).map((i) => {
    const a = (Math.PI * i) / 10;
    return [0.5 - 0.5 * Math.cos(a), gate.wall - 0.5 * wide * Math.sin(a)];
  });
  const shape = (points) => `M${points.map((p) => k.d`${place(p)[0]} ${place(p)[1]}`).join('L')}Z`;
  const whole = shape([...arch, [1, gate.step], [0, gate.step]]);
  const pane = shape(arch.map(([u, y]) => [k.lerp(0.5, u, 0.56), k.lerp(246, y, 0.62)]));
  const [kx, ky] = place([0.84, 266]);
  return (
    k.path(whole, 'teal') +
    k.path(pane, open > 0.02 ? k.ink('teal') : 'glass', open > 0.02 ? 0.45 : 1) +
    k.line(
      shape([
        [0.2, 263],
        [0.72, 263],
        [0.72, 291],
        [0.2, 291],
      ]),
      k.ink('teal'),
      3.4,
      0.5
    ) +
    (open > 0.01 ? k.path(whole, k.ink('teal'), 0.28 * Math.sin(turn)) : '') +
    k.oval(kx, ky, 4.8 * (1 - 0.4 * Math.sin(turn)), 5, 'gold')
  );
}

/** The outline of a long soft body along [x, y] points. `thick` tells its radius at each of them. */
function tube(k, points, thick) {
  const sides = points.map(([x, y], i) => {
    const [ax, ay] = points[Math.max(0, i - 1)];
    const [bx, by] = points[Math.min(points.length - 1, i + 1)];
    const far = Math.hypot(bx - ax, by - ay) || 1;
    const r = thick(i, points.length);
    return [x, y, (r * (by - ay)) / far, (-r * (bx - ax)) / far];
  });
  const over = sides.map(([x, y, dx, dy]) => k.d`${x + dx} ${y + dy}`);
  const under = sides.map(([x, y, dx, dy]) => k.d`${x - dx} ${y - dy}`).reverse();
  return `M${[...over, ...under].join('L')}Z`;
}

/** Her neck along a bent way of four points, [x, y] each, from her chest to her head. */
function spottedNeck(k, [a, b, c, e]) {
  const count = 18;
  const points = range(count + 1).map((i) => {
    const [u, v] = [i / count, 1 - i / count];
    const at = (n) => v ** 3 * a[n] + 3 * v * v * u * b[n] + 3 * v * u * u * c[n] + u ** 3 * e[n];
    return [at(0), at(1)];
  });
  const thick = (i) => k.lerp(20, 13, Math.min(1, i / 9));
  const outline = tube(k, points, thick);
  // The patches lie on the skin: they keep their distance from the chest.
  let far = 0;
  const patches = [];
  points.slice(1).forEach(([x, y], i) => {
    const [px, py] = points[i];
    const step = Math.hypot(x - px, y - py);
    while (patches.length * 12.5 + 12 < far + step) {
      const n = patches.length;
      const u = (n * 12.5 + 12 - far) / step;
      const side = n % 2 ? 0.52 : -0.5;
      const turn = Math.atan2(y - py, x - px);
      const r = thick(i);
      patches.push(
        k.at(
          k.lerp(px, x, u) - side * r * Math.sin(turn),
          k.lerp(py, y, u) + side * r * Math.cos(turn),
          k.path('M-8-7Q0-11 8-6Q11 1 7 7Q-1 11-8 7Q-12 0-8-7Z', 'patch'),
          { angle: turn / radians + 9 * Math.sin(5 * n), scale: r / 15 }
        )
      );
    }
    far += step;
  });
  return k.solid(outline, 'hide', [3, 6]) + k.clip(outline, patches.join(''));
}

/**
 * Her head, that looks to the right. Her neck ends at 0 0. `joy` closes her eyes, `laugh` opens her
 * mouth, `ears` lifts her ears. With `back` the picture turns her round, so the shade changes sides.
 */
function giraffeFace(k, { look = [0, 0], joy = 0, shut = 0, laugh = 0, ears = 0, back = false }) {
  const shade = (v) => [back ? -v : v, v];
  const skull =
    'M-27 3C-32-26-15-46 9-45C28-44 39-34 45-21C51-13 68-14 79-5C91 6 89 27 75 34C58 40 40 36 27 31C10 36-9 33-19 23C-24 18-27 11-27 3Z';
  const horn = (x, lean) =>
    k.line(k.d`M${x} -38L${x + lean} -62`, k.ink('hide'), 10) +
    k.at(-1, 0, k.line(k.d`M${x} -38L${x + lean} -62`, 'hide', 7.5)) +
    k.solid(k.disc(x + lean, -66, 8), 'patch', shade(2.5));
  const ear = (x, y, angle, size) =>
    k.at(
      x,
      y,
      k.solid('M4 7C-12 17-36 13-48-3C-37-18-12-18 4-7Z', 'hide', shade(3)) +
        k.path('M-5 4C-16 9-31 7-39-2C-30-10-15-10-5-4Z', '#f7a99a'),
      { angle, scale: size }
    );
  return (
    ear(26, -32, 158 + 14 * ears, 0.72) +
    horn(22, 5) +
    horn(0, -3) +
    k.solid(skull, 'hide', shade(7)) +
    k.clip(
      skull,
      k.oval(74, 16, 33, 30, '#fff1d2') +
        k.path(k.disc(-20, 16, 8) + k.disc(-4, 27, 6) + k.disc(-19, -28, 8), 'patch')
    ) +
    k.solid(
      'M-7-41C-13-54-1-61 6-56C11-63 23-58 20-47C17-40 10-42 7-38C2-37-4-37-7-41Z',
      'patch',
      shade(2)
    ) +
    k.oval(23, 10, 9.5, 7, blush, 0.85) +
    k.oval(68, 3, 3.4, 4.6, '#a8683a') +
    k.oval(80, 8, 3, 4.2, '#a8683a') +
    eye(k, 37, -13, 9, { look, joy, shut }) +
    eye(k, 11, -12, 11.5, { look, joy, shut }) +
    k.line('M1-31Q10-36 19-31M31-31Q38-34 44-29', brown, 4) +
    (laugh > 0.4
      ? k.path('M43 24C55 29 71 28 83 19C86 32 78 42 67 42C54 43 45 35 43 24Z', throat) +
        k.path('M52 36C59 30 71 29 78 32C75 39 71 42 66 42C60 42 55 40 52 36Z', blush)
      : k.line('M46 25C56 31 71 29 82 20', brown, 4.2)) +
    ear(-20, -24, -10 + 20 * ears, 0.88)
  );
}

/** What she owns, piled up on her back. It stands on 0 0. */
const luggage = (k) =>
  k.line('M-19-70V-99', 'gold', 5) +
  k.solid('M-30-124H-9L1-99Q-19-93-40-99Z', 'pink', 4) +
  k.line('M-28-119L-34-104', '#ffffff', 3.2, 0.65) +
  k.at(12, -70, k.plant(0, 0, 56, { pot: 'gold' })) +
  k.solid(k.pill(0, -53, 66, 36, 4), 'wood', 5) +
  k.path('M-10-71H4V-56L0.5-59L-3-56L-6.5-59L-10-56Z', '#ffe9c4') +
  k.heart(20, -55, 7, 'coral') +
  k.line('M-12-36V-39Q-12-43-8-43H8Q12-43 12-39V-36', 'wine', 5) +
  k.solid(k.pill(0, -18, 78, 36, 8), 'plum', 5) +
  k.line('M-22-35V-1M22-35V-1', 'gold', 5) +
  k.star(0, -17, 9, 'gold');

/**
 * Her body without her neck. She stands on 0 0 and looks to the right. `step` is the phase of her walk,
 * `walk` 0…1 how far she lifts her legs, `wag` moves her tail, `sway` tips what she carries.
 */
function giraffeBody(k, { step, walk, wag, sway }) {
  const leg = (x, shift, tone, hoof) => {
    const angle = 21 * walk * Math.sin(step + shift);
    const lift = 7 * walk * Math.max(0, Math.cos(step + shift));
    return k.at(
      x,
      -58,
      k.solid(k.d`M-11 -8H11L8.5 ${48 - lift}H-8.5Z`, tone, 4) +
        k.solid(
          k.d`M-9 ${44 - lift}H9L12 ${56 - lift}Q12 ${59 - lift} 9 ${59 - lift}H-9Q-12 ${59 - lift} -12 ${56 - lift}Z`,
          hoof,
          3
        ),
      { angle }
    );
  };
  const trunk =
    'M-61-74C-62-98-40-109-6-108C18-108 34-122 52-117C72-110 74-70 58-55C40-43-34-42-49-49C-58-54-61-63-61-74Z';
  const [tx, ty] = turned(0, 44, 24 + 16 * wag);
  const tail = k.d`M-56 -88Q${-66 + 0.4 * tx} ${-84 + 0.4 * ty} ${-58 + tx} ${-86 + ty}`;
  return (
    leg(24, Math.PI, 'far', '#6b3a20') +
    leg(-24, 0, 'far', '#6b3a20') +
    k.line(tail, k.ink('hide'), 9) +
    k.line(tail, 'hide', 6) +
    k.at(-58 + tx, -86 + ty, k.solid('M-5-5C-13 6-10 18 0 24C10 18 13 6 5-5Z', 'patch', 3), {
      angle: 24 + 16 * wag,
    }) +
    leg(43, 0, 'hide', '#8a4d2a') +
    leg(-43, Math.PI, 'hide', '#8a4d2a') +
    k.solid(trunk, 'hide', 9) +
    k.clip(
      trunk,
      k.path(
        k.soft(
          [
            [-50, -98],
            [-34, -104],
            [-28, -88],
            [-44, -80],
          ],
          6
        ) +
          k.soft(
            [
              [-22, -106],
              [2, -108],
              [2, -90],
              [-18, -88],
            ],
            6
          ) +
          k.soft(
            [
              [-54, -72],
              [-36, -74],
              [-32, -58],
              [-48, -52],
            ],
            6
          ) +
          k.soft(
            [
              [-26, -78],
              [-6, -80],
              [-4, -62],
              [-22, -60],
            ],
            6
          ) +
          k.soft(
            [
              [10, -84],
              [30, -88],
              [32, -68],
              [14, -66],
            ],
            6
          ) +
          k.soft(
            [
              [12, -104],
              [32, -112],
              [34, -96],
              [16, -92],
            ],
            6
          ) +
          k.soft(
            [
              [42, -92],
              [60, -94],
              [62, -74],
              [44, -74],
            ],
            6
          ),
        'patch'
      ) + k.oval(-4, -44, 52, 11, '#fff1d2', 0.8)
    ) +
    k.line('M-34-106C-41-84-40-62-34-48M24-110C30-88 29-64 24-46', 'wine', 5) +
    k.at(-5, -106, luggage(k), { angle: 3.4 * sway })
  );
}

/** The roof of the lighthouse with the middle of its lower edge at 0 0. */
const dome = (k) =>
  k.solid(k.disc(0, -31, 5.5), 'gold', 2) +
  k.solid('M-45 0C-42-17-22-28 0-28C22-28 42-17 45 0Z', 'red', 6) +
  k.line('M-32-8Q-25-18-12-21', '#ffffff', 5, 0.5) +
  k.solid(k.pill(0, 1, 100, 10, 5), 'cream', 3);

export const pictures = {
  // A lonely sock has put up a notice: where is my other half? The other half reads it.
  ogłoszenie: {
    ms: 6500,
    still: 0.31,
    draw(t, k) {
      const paints =
        k.gradient('wool', ['#fffaf0', '#ffeed3', '#f2cfa2']) +
        k.gradient('yarn', ['#f47a66', '#db4440', '#ab2a38']) +
        k.gradient('trunk', ['#b07a4e', '#8c5a38', '#674028'], 'x2="1" y2=".25"') +
        k.gradient('sheet', ['#fffefa', '#fffaf0', '#fbeed8']);
      const frame = k.pill(-22, -10, 140, 122, 10);
      const picture =
        k.path(frame, 'sky') +
        k.clip(
          frame,
          k.path('M-120 34Q-20 16 80 34V80H-120Z', '#6fb3e6') +
            k.at(
              -3,
              40,
              sock(k, {
                arms: [
                  [-40, -30],
                  [42, -80],
                ],
                laugh: 1,
              }),
              { scale: 0.76, sx: -1 }
            )
        ) +
        k.question(76, 0, 31);
      // Both hop: where they are, and how high.
      const mine = track(k, t, [
        [0, -110],
        [0.1, 76],
        [0.64, 76],
        [0.7, 180],
        [0.83, 180],
        [0.965, -200],
      ]);
      const yours = track(k, t, [
        [0.42, 580],
        [0.52, 416],
        [0.64, 416],
        [0.7, 308],
        [0.83, 308],
        [0.965, -72],
      ]);
      const jump = (a, b, count, high) =>
        high * Math.abs(Math.sin(Math.PI * count * k.span(t, a, b)));
      const leaves = jump(0.83, 0.965, 4, 26);
      const [up, down] = [
        jump(0, 0.1, 2, 30) + jump(0.64, 0.7, 1, 46) + leaves,
        jump(0.42, 0.52, 2, 30) + jump(0.64, 0.7, 1, 46) + leaves,
      ];
      const found = k.ramp(t, 0.6, 0.615);
      const hug = k.hold(t, 0.67, 0.71, 0.82, 0.85);
      const together = k.ramp(t, 0.67, 0.7);
      const sigh = k.beat(t, 0.2, 0.34);
      const lonely = sock(k, {
        look: [k.lerp(0.9, 1, found), k.lerp(-0.75, 0.05, found)],
        // More hopeful than sad: it still believes in its notice.
        sad: 0.5 * (1 - found),
        joy: together,
        laugh: found,
        wide: 1 + 0.2 * k.beat(t, 0.6, 0.66),
        shut: k.beat(t, 0.36, 0.39) > 0.5 ? 1 : 0,
        arms: [
          [k.lerp(-34, -40, found), k.lerp(-26, -84, found * (1 - hug))],
          [
            k.lerp(k.lerp(38, 42, found), 62, hug),
            k.lerp(k.lerp(-88, -90, found), -56, hug) + 3 * sigh,
          ],
        ],
      });
      const strip = k.at(
        2,
        -4,
        k.path('M-13-4H13L11 58H-12Z', 'sheet') +
          k.path('M8-4H13L11 58H6Z', '#d8a878', 0.4) +
          k.at(0, 24, receiver(k)),
        { angle: -14 }
      );
      const other = sock(k, {
        look: [k.lerp(0.8, 1, found), k.lerp(-0.8, 0.05, found)],
        joy: together,
        laugh: Math.max(found, k.hold(t, 0.53, 0.55, 0.6, 0.62)),
        wide: 1 + 0.25 * k.hold(t, 0.525, 0.545, 0.6, 0.66),
        arms: [
          [k.lerp(-34, -40, found), k.lerp(-26, -84, found * (1 - hug))],
          [k.lerp(46, 62, hug), k.lerp(-86, -56, hug)],
        ],
        held: together < 0.5 ? strip : '',
      });
      const hearts = [
        [0.7, 244, 150, 15],
        [0.73, 206, 158, 10],
        [0.75, 286, 152, 12],
      ].map(([from, x, y, r]) => {
        const u = k.span(t, from, from + 0.16);
        return u > 0 && u < 1
          ? k.at(x, y - 66 * u, k.heart(0, 0, r), {
              scale: k.pop(u, 0, 0.35),
              opacity: 1 - k.ramp(u, 0.7, 1),
            })
          : '';
      });
      return (
        paints +
        k.backdrop('butter') +
        k.at(286, 318, oldTree(k)) +
        k.at(288, 138, notice(k, t, picture, 4), { angle: -3 + 0.6 * k.swing(t, 3) }) +
        k.oval(287, 66, 9, 6, '#4a1533', 0.25) +
        k.solid(k.disc(284, 60, 10.5), 'red', 3) +
        k.line('M279 57Q281 54 284 53', '#ffffff', 3, 0.7) +
        k.shadow(mine + 18, 324, 58 - 0.5 * up) +
        k.at(mine, 322 - up, lonely, { scale: 1.16, angle: 7 * hug }) +
        (yours < 560
          ? k.shadow(yours - 18, 324, 58 - 0.5 * down) +
            k.at(yours, 322 - down, other, { scale: 1.16, sx: -1, angle: -7 * hug })
          : '') +
        hearts.join('')
      );
    },
  },

  // A moose has a house to let, right on his head. The key goes one way, the money goes the other, and
  // some time later the key comes back.
  wynajmować: {
    ms: 6500,
    still: 0.33,
    draw(t, k) {
      const paints =
        k.gradient('pelt', ['#a8714a', '#80502f', '#5b3522']) +
        k.gradient('snout', ['#cfa27a', '#b3815a', '#8f603e']) +
        k.gradient('tuft', ['#6d4128', '#54301e', '#3d2116']) +
        k.gradient('horn', ['#fff4d8', '#f4d9a6', '#d4a86e']) +
        k.gradient('dusky', ['#4b3a63', '#3a2c52', '#2b203f']) +
        k.gradient('money', ['#c6ecb6', '#7fca86', '#4a9c68']) +
        k.gradient('lit', ['#fff6cf', '#ffe08a', '#f7b64a'], 'x2=".3" y2="1"') +
        k.halo('lamplight', '#ffd982', 0.8);
      // The bird comes, they swap, it flies up, lives there, and gives the key back on its way out.
      const [comes, swaps, deal, flies, home, leaves, gives, gone] = [
        0.115, 0.14, 0.27, 0.44, 0.54, 0.755, 0.86, 0.97,
      ];
      const [mx, my, size] = [154, 214, 0.84];
      const nod = 1.3 * k.swing(t, 2) + 2.4 * k.beat(t, 0.27, 0.36);
      // The house stands on his head and moves with it.
      const onHead = (x, y) => {
        const [dx, dy] = turned(size * x, size * (y - 110), nod);
        return [mx + dx, my + size * 110 + dy];
      };
      const window = onHead(0, -70);
      const hook = onHead(63, -106);

      // His hand: a fist around the key, then open for the money, down into the pocket, and up again.
      const down = 130 * k.hold(t, 0.685, 0.725, 0.75, 0.8);
      const lifted = 1 - k.hold(t, swaps + 0.02, swaps + 0.1, 0.725, 0.74);
      const hand = [k.lerp(246, 266, lifted), k.lerp(322, 252, lifted) + down + 2 * k.swing(t, 3)];
      const open = t > swaps + 0.035 && t < gives - 0.008;

      const wait = [398, 250];
      const wing = 0.5 + 0.5 * k.swing(t, 26);
      const hover = 5 * k.swing(t, 9);
      const [arrives, up, away, off] = [
        k.ramp(t, 0.005, comes),
        k.ramp(t, flies, home),
        k.ramp(t, leaves, gives - 0.02),
        k.ramp(t, gives + 0.005, gone),
      ];
      let [bx, by] = [k.lerp(560, wait[0], arrives), k.lerp(196, wait[1], arrives)];
      let tall = 100;
      if (up) {
        [bx, by] = [
          k.lerp(wait[0], window[0] + 6, up),
          k.lerp(wait[1], window[1] + 26, up) - 74 * Math.sin(Math.PI * up),
        ];
        tall = k.lerp(100, 58, k.ramp(up, 0.45, 1));
      }
      if (away) {
        [bx, by] = [
          k.lerp(window[0] + 6, 350, away),
          k.lerp(window[1] + 26, 214, away) - 66 * Math.sin(Math.PI * away),
        ];
        tall = k.lerp(58, 100, k.ramp(away, 0, 0.55));
      }
      if (off)
        [bx, by] = [k.lerp(350, 570, off), k.lerp(214, 170, off) - 20 * Math.sin(Math.PI * off)];
      const inHouse = t > home - 0.004 && t < leaves + 0.004;
      const left = t < leaves;
      const beak = [bx + (left ? -0.6 : 0.6) * tall, by - 0.63 * tall + hover];
      const bird =
        !inHouse && t > 0.005 && off < 1
          ? k.bird(bx, by + hover, tall, {
              tone: 'plum',
              flip: left,
              wing,
              angle: off ? 0 : 4 * k.swing(t, 9, 0.1),
            })
          : '';

      // Where the key is, and how it swings.
      const given = k.ramp(t, swaps, swaps + 0.085);
      const back = k.ramp(t, gives - 0.055, gives);
      const inFist = [hand[0] + 8, hand[1] - 8];
      let key = [...inFist, 6 * k.swing(t, 6), 1.2];
      if (given && !up)
        key = [
          k.lerp(inFist[0], beak[0] - 2, given),
          k.lerp(inFist[1], beak[1] - 6, given) - 30 * Math.sin(Math.PI * given),
          -30 * Math.sin(Math.PI * given) + 7 * k.swing(t, 9) * given,
          1.2,
        ];
      if (up)
        key = [
          k.lerp(beak[0], hook[0], k.ramp(up, 0.7, 1)),
          k.lerp(beak[1] - 4, hook[1], k.ramp(up, 0.7, 1)),
          14 * k.swing(t, 9) * (1 - up) + 9 * k.shake(t, home, home + 0.12, 3),
          k.lerp(1.2, 0.5, k.ramp(up, 0.45, 1)),
        ];
      if (away)
        key = [
          k.lerp(k.lerp(hook[0], beak[0], k.ramp(away, 0, 0.3)), inFist[0], back),
          k.lerp(k.lerp(hook[1], beak[1] - 4, k.ramp(away, 0, 0.3)), inFist[1], back),
          16 * k.swing(t, 9) * (1 - back),
          k.lerp(0.5, 1.2, k.ramp(away, 0, 0.55)),
        ];
      if (off) key = [...inFist, 6 * k.swing(t, 6) + 12 * k.shake(t, gives, gives + 0.1, 2), 1.2];
      const keyArt = k.at(key[0], key[1], houseKey(k), { angle: key[2], scale: key[3] });

      // The banknote hangs from its feet, sails into the open hand and goes into the pocket.
      const paid = k.ramp(t, swaps + 0.05, deal);
      const note = [
        k.lerp(bx + 10, hand[0] + 8, paid),
        k.lerp(by + hover + 22, hand[1] - 34, paid) + 26 * Math.sin(Math.PI * paid),
      ];
      const money =
        t > 0.005 && t < 0.735
          ? k.at(note[0], note[1], banknote(k, 7 * t * (1 - 0.7 * k.ramp(t, deal, deal + 0.03))), {
              scale: 1.5,
              angle: k.lerp(4, -8, paid) + 12 * Math.sin(3 * Math.PI * paid) * (1 - paid),
            })
          : '';
      const lane = (x1, y1, x2, from, tail) => {
        const seen = 1 - k.ramp(t, tail, tail + 0.03);
        return t > from && seen > 0.01
          ? k.at(
              0,
              0,
              k.arrow(x1, y1, x2, y1, {
                width: 15,
                tone: '#fff6dc',
                grow: k.ramp(t, from, from + 0.07),
              }),
              { opacity: seen }
            )
          : '';
      };
      const rich = Math.max(k.hold(t, 0.275, 0.285, 0.38, 0.39), k.hold(t, 0.61, 0.62, 0.71, 0.72));
      const lamp = k.hold(t, home, home + 0.03, leaves - 0.01, leaves + 0.02);
      const lodger = inHouse
        ? k.at(
            0,
            9,
            k.bird(0, 0, 47, {
              tone: 'plum',
              wing: 0.8 * k.hold(t, 0.6, 0.61, 0.69, 0.7) * (0.5 + 0.5 * k.swing(t, 24)),
              blink: k.beat(t, 0.57, 0.595),
            })
          )
        : '';
      return (
        paints +
        k.backdrop('dusk', { ground: 0 }) +
        lane(226, 226, 281, swaps + 0.01, flies - 0.045) +
        lane(384, 322, 318, swaps + 0.07, flies - 0.045) +
        k.at(
          mx,
          my + size * 110,
          k.at(
            0,
            -110,
            k.at(30, -34, antler(k), { scale: 0.69 }) +
              k.at(-30, -34, antler(k), { sx: -1, scale: 0.69 }) +
              moose(k, {
                look: [
                  track(k, t, [
                    [0.02, 0.9],
                    [0.2, 0.9],
                    [0.26, 0.7],
                    [0.4, 0.9],
                    [0.5, 0.2],
                    [0.6, 0.1],
                    [0.64, 0.7],
                    [0.72, 0.7],
                    [0.77, 0.3],
                    [0.84, 0.9],
                  ]),
                  track(k, t, [
                    [0.02, 0.1],
                    [0.18, 0.1],
                    [0.26, 0.9],
                    [0.4, 0],
                    [0.5, -0.9],
                    [0.6, -0.9],
                    [0.64, 0.9],
                    [0.72, 0.9],
                    [0.77, -0.8],
                    [0.84, 0.3],
                    [0.95, 0.1],
                  ]),
                ],
                joy: rich,
                shut: k.beat(t, 0.06, 0.09),
                chew: 2.5 * Math.abs(k.swing(t, 6)) * rich,
                ears: 5 * k.swing(t, 4),
              }) +
              k.at(0, -36, birdhouse(k, 'sky', 'coral', lamp, lodger), { scale: 1.62 })
          ),
          { angle: nod, scale: size }
        ) +
        (up >= 1 && !away ? keyArt : '') +
        k.at(...hand, mooseArm(k, open ? 0 : 1, 1), { angle: 8 }) +
        bird +
        money +
        (up >= 1 && !away ? '' : keyArt)
      );
    },
  },

  // An elephant has a shower, and while it is at it, its flowers are watered. One shower, two things done.
  'przy okazji': {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const paints =
        k.gradient('elephant', ['#d3dcf8', '#a3b2e4', '#7887c4']) +
        k.gradient('trunk', ['#dbe3fb', '#adbbe9', '#808fca']) +
        k.gradient('cap', ['#c4f3e6', '#62cbbb', '#35a09a']) +
        k.gradient('mud', ['#a06a44', '#7c4b2e', '#5a321f']) +
        k.gradient('soil', ['#a8714a', '#7f4f33', '#5c3626'], 'x2="0" y2="1"') +
        k.gradient('petal', ['#ff9d86', '#f0604f', '#c93c42']) +
        k.gradient('white', ['#ffffff', '#fff6ee', '#e9cfd2']);
      const [x, floor, size] = [168, 322, 0.86];
      // The water runs. It opens its eyes, and there is the second thing. Then the flowers tickle its nose.
      const [on, off, sees, tickles, sneezes, again] = [0.1, 0.6, 0.665, 0.855, 0.912, 0.958];
      const start = k.span(t, on, on + 0.055);
      const stop = k.span(t, off, off + 0.07);
      const spray = k.hold(t, on, on + 0.05, off, off + 0.04);
      const clean = t < again ? k.ramp(t, on + 0.05, 0.32) : 0;
      const grown = [0.21, 0.26, 0.31].map((from) =>
        t < again ? 0.3 * k.pop(t, from, from + 0.12) + 0.7 * k.ramp(t, from, from + 0.12) : 0
      );
      const inhale = k.hold(t, tickles, sneezes - 0.012, sneezes - 0.006, sneezes + 0.01);
      const blow = k.hold(t, sneezes - 0.004, sneezes + 0.012, 0.95, 0.992);
      const blast = k.hold(t, sneezes, sneezes + 0.012, 0.945, 0.965);
      const trunk = held(k, raised, blowing, blow).map(([a, b], i) => [
        a +
          (1.6 * spray * k.swing(t, 26, 0.1 * i) -
            1.6 * i * inhale +
            2.4 * blast * k.swing(t, 60, 0.12 * i)) *
            Math.min(1, i / 3),
        b + 1.2 * k.swing(t, 3, 0.05 * i) - 0.5 * i * inhale,
      ]);
      const tip = [x + size * trunk.at(-1)[0], floor + size * trunk.at(-1)[1]];
      // The ways of the water: how far to the right, how deep, and how high at first. The long ones reach the
      // flowers, and none of them runs over its eyes.
      const jets = [
        [
          [-130, 238, 24],
          [12, 44, 4],
          [-30, 50, 8],
          [128, 126, 20],
          [240, 104, 60],
        ],
        [
          [-112, 244, 20],
          [-12, 44, 6],
          [147, 116, 90],
          [182, 66, 24],
          [254, 116, 170],
        ],
        [
          [-150, 234, 28],
          [36, 60, 6],
          [200, 72, 120],
          [226, 112, 24],
          [106, 226, 24],
        ],
      ];
      const water =
        spray > 0.001 || (stop > 0 && stop < 1)
          ? jets
              .map((some, i) => {
                const way = some
                  .map((one) => jet(k, tip, one, k.lerp(0.02, 1, stop), k.lerp(0.02, 1, start)))
                  .join('');
                const [long, gap, wide] = [
                  [15, 21, 5],
                  [10, 20, 4],
                  [19, 23, 4.5],
                ][i];
                const run = -(long + gap) * (22 * t + 0.3 * i);
                return (
                  k.line(way, '#8bd0fc', 7.5, 0.72) +
                  `<path d="${way}" fill="none" stroke="#f1faff" stroke-width="${wide}" stroke-linecap="round" stroke-dasharray="${long} ${gap}" stroke-dashoffset="${k.n(run)}"/>`
                );
              })
              .join('')
          : '';
      const splashes =
        spray > 0.3
          ? [
              [75, 324],
              [57, 320],
              [37, 316],
              [292, 292],
              [326, 184],
              [378, 130],
              [428, 176],
              [186, 78],
            ]
              .map(([sx, sy], i) =>
                k.burst(sx, sy, 13, (26 * t + 0.37 * i) % 1, {
                  count: 5,
                  tone: '#cfeaff',
                  width: 4.4,
                  from: -0.24,
                  to: 0.24,
                })
              )
              .join('')
          : '';
      const bubbles = range(5).map((i) => {
        const u = (3 * t + i / 5) % 1;
        // They rise beside its face.
        const [bx, by] = [[30, 252, 66, 288, 98][i] + 7 * Math.sin(6 * u + i), 250 - 170 * u];
        const r = 6 + 3 * (i % 3);
        return spray > 0.05
          ? k.at(
              bx,
              by,
              k.oval(0, 0, r, r, '#ffffff', 0.45) +
                k.line(
                  k.d`M${-0.5 * r} ${-0.1 * r}Q${-0.4 * r} ${-0.5 * r} 0 ${-0.55 * r}`,
                  '#ffffff',
                  2.4
                ),
              { opacity: spray * k.hold(u, 0, 0.15, 0.8, 1) }
            )
          : '';
      });
      const wonder = k.hold(t, sees, sees + 0.012, 0.7, 0.715);
      const glad = k.hold(t, 0.705, 0.715, tickles, tickles + 0.01);
      const flower = (i, fx, high, tone, side) =>
        k.at(
          fx,
          floor - 4,
          bloom(k, {
            high,
            tone,
            side,
            up: grown[i],
            sway:
              0.6 * k.swing(t, 4, 0.2 * i) +
              0.5 * spray * k.swing(t, 17, 0.3 * i) +
              (3 + 0.5 * k.swing(t, 50)) * blast,
            joy: spray > 0.3 || glad > 0.5 ? 1 : 0,
            blink: blast,
          })
        );
      const petals = range(9).map((i) => {
        const u = k.span(t, sneezes + 0.004 * i, sneezes + 0.06 + 0.004 * i);
        return u > 0 && u < 1
          ? k.at(
              330 + 14 * i + 150 * u,
              220 - 13 * (i % 5) - 120 * u * (0.3 + 0.2 * (i % 3)) + 60 * u * u,
              k.solid('M0-9C7-5 7 5 0 9C-7 5-7-5 0-9Z', i % 3 ? 'petal' : 'white', 2),
              { angle: 400 * u + 50 * i }
            )
          : '';
      });
      const dust = [
        [250, 210, 74, 0],
        [330, 250, 84, 0.004],
        [420, 210, 86, 0.01],
        [380, 292, 80, 0.012],
        [170, 260, 92, 0.012],
        [90, 200, 84, 0.016],
        [110, 296, 80, 0.018],
        [230, 130, 74, 0.014],
        [150, 128, 78, 0.012],
      ].map(([px, py, r, late]) =>
        k.puff(
          px + 26 * k.span(t, sneezes, 1),
          py,
          r,
          k.span(t, sneezes + 0.004 + late, 0.985 + 0.6 * late),
          { tone: '#e9c7a4', opacity: 1 }
        )
      );
      const ticks = 1 - k.ramp(t, tickles - 0.01, tickles + 0.02);
      const tick = (tx, ty, from) =>
        t > from && ticks > 0.01
          ? k.at(tx, ty, k.check(0, 0, 25, 'leaf', k.span(t, from, from + 0.035)), { scale: ticks })
          : '';
      return (
        k.backdrop('peach') +
        paints +
        k.shadow(380, 327, 98, 0.8) +
        flower(1, 376, 158, 'white', 1) +
        k.solid(
          'M286 329C290 306 328 299 376 299C424 299 462 306 466 329Q376 339 286 329Z',
          'soil',
          5
        ) +
        k.line('M312 318h9M352 311h12M402 314h10M434 320h8', '#c8956b', 4, 0.6) +
        k.at(
          x,
          floor,
          elephant(k, {
            trunk,
            mud: 1 - clean,
            lather: k.hold(t, 0.15, 0.28, off, off + 0.06),
            rub: spray * k.swing(t, 14),
            look: [
              track(k, t, [
                [0.01, 0.5],
                [0.03, -0.3],
                [0.065, -0.3],
                [0.09, 0.4],
                [off, 0.4],
                [sees, 0.95],
              ]),
              track(k, t, [
                [0.01, 0.4],
                [0.03, 0.95],
                [0.065, 0.95],
                [0.09, 0.4],
                [sees, 0.55],
              ]),
            ],
            joy: (spray > 0.4 && t < 0.62) || glad > 0.5 ? 1 : 0,
            shut: Math.max(blast, inhale > 0.4 ? 0.62 : 0),
            wide: 1 + 0.18 * wonder,
            brow: wonder + 0.9 * inhale,
            sing: Math.max(spray * (0.5 + 0.5 * k.swing(t, 9)), 0.9 * wonder, inhale, blast),
            ears: 5 * k.swing(t, 4) + 9 * wonder - 8 * inhale + 20 * blast,
          }),
          { scale: size, angle: -4 * inhale + 5 * blast }
        ) +
        flower(0, 326, 104, 'petal', -1) +
        flower(2, 424, 112, 'petal', 1) +
        bubbles.join('') +
        water +
        splashes +
        tick(48, 92, 0.715) +
        tick(436, 104, 0.755) +
        petals.join('') +
        k.motion(tip[0] + 74, tip[1] + 4, 46, { angle: -12, opacity: 0.9 * blast }) +
        dust.join('')
      );
    },
  },

  // The 15 is crossed out and a 0 pops up. A pelican always has a shopping bag with it, and takes so much
  // that its feet leave the ground.
  'za darmo': {
    ms: 6500,
    still: 0.8,
    draw(t, k) {
      const paints =
        k.gradient('down', ['#ffffff', '#f6f4fa', '#ccd3ea']) +
        k.gradient('quill', ['#6f7bb0', '#4a5488', '#343c68']) +
        k.gradient('bill', ['#ffe07a', '#fdb93a', '#ee8f2b']) +
        k.gradient('pouch', ['#ffd66f', '#fdae3e', '#e9812c']) +
        k.gradient('berry', ['#ff7a68', '#ea3b40', '#bb2138']);
      const stall = [406, 334];
      const leaves = (i) => 0.292 + 0.021 * i;
      const lands = (i) => leaves(i) + 0.05;
      const gone = k.ramp(t, 0.865, 0.91);
      const got =
        berries.reduce((sum, _, i) => sum + swell(k, t, lands(i), lands(i) + 0.05), 0) /
        berries.length;
      const full = got * (1 - gone);

      // It bows over the stall, and the more it takes, the heavier the front of it gets.
      const open = k.hold(t, 0.215, 0.27, 0.835, 0.87);
      const heavy = k.ramp(t, 0.38, 0.6) * (1 - k.ramp(t, 0.875, 0.925));
      const tip = swell(k, t, 0.56, 0.66) * (1 - k.ramp(t, 0.885, 0.94));
      const kick = k.hold(t, 0.62, 0.66, 0.84, 0.88);
      const bounce = k.beat(t, 0.93, 0.98);
      const breath = k.swing(t, 4);
      const [bx, by, turn] = [
        k.lerp(102, 92, tip),
        k.lerp(236, 180, tip) + 5 * bounce + 1.2 * breath,
        k.lerp(-14, 36, tip) + 2.5 * kick * k.swing(t, 9),
      ];
      const eager = k.hold(t, 0.2, 0.25, 0.87, 0.95);
      const [hx, hy] = [
        k.lerp(k.lerp(142, 152, eager), 146, heavy),
        k.lerp(k.lerp(122, 114, eager), 190, heavy) +
          1.6 * breath +
          4 * bounce +
          2 * kick * k.swing(t, 9, 0.2),
      ];
      const nod = k.lerp(k.lerp(18, -5, eager), -4, heavy) + 5 * k.beat(t, 0.84, 0.9);
      const mouth = turned(33, 15, nod);
      const [mx, my] = [hx + mouth[0], hy + mouth[1]];
      const spot = (i) => {
        const [, , x, y] = berries[i];
        const [px, py] = turned(x, y, nod);
        return [mx + px, my + py];
      };
      const flying = berries.map(([x, y], i) => {
        const u = k.span(t, leaves(i), lands(i));
        if (u <= 0 || u >= 1) return '';
        const [ax, ay] = [stall[0] + x, stall[1] + y];
        const [tx, ty] = spot(i);
        return printed(
          k,
          'strawberry',
          k.lerp(ax, tx, u),
          k.lerp(ay, ty, u) - 66 * Math.sin(Math.PI * u),
          {
            angle: 40 * Math.sin(3 * i) + 170 * u,
            scale: 0.8,
          }
        );
      });
      // From the back to the front: the highest one last.
      const heap = [7, 9, 5, 6, 10, 8, 11, 12, 4, 2, 0, 1, 3]
        .map((i) => {
          if (t < lands(i) || gone >= 1) return '';
          const [, , x, y] = berries[i];
          const settled = swell(k, t, lands(i), lands(i) + 0.05);
          return printed(k, 'strawberry', x, y + 26 * (1 - got) + 80 * gone - 6 * (1 - settled), {
            angle: 165 + 50 * Math.sin(3 * i + 1),
            scale: 0.8,
          });
        })
        .join('');
      const pile = [9, 12, 11, 10, 8, 7, 6, 5, 4, 3, 2, 1, 0]
        .map((i) => {
          const [x, y] = berries[i];
          const back = swell(k, t, 0.93 + 0.0035 * (12 - i), 0.975);
          const here = t < leaves(i) ? 1 : back;
          return here > 0.02
            ? printed(k, 'strawberry', x, y + 70 * (1 - here), {
                angle: 40 * Math.sin(3 * i),
                scale: 0.8,
              })
            : '';
        })
        .join('');
      const pen = k.hold(t, 0.055, 0.1, 0.165, 0.215);
      const cut = k.ramp(t, 0.11, 0.155);

      const hip = (x, y) => {
        const [dx, dy] = turned(x, y, turn);
        return [bx + dx, by + dy];
      };
      const leg = (x, stands, phase) => {
        const from = hip(x, 38);
        const swing = (8 + 30 * k.swing(t, 11, phase) * kick) * radians;
        const loose = [from[0] - 46 * Math.sin(swing), from[1] + 46 * Math.cos(swing)];
        const u = Math.min(1, 1.25 * tip);
        const foot = [k.lerp(stands, loose[0], u), k.lerp(316, loose[1], u)];
        return webbed(k, from, foot, u * (46 + 30 * k.swing(t, 11, phase) * kick));
      };
      const front = hip(32, -8);
      const neck = k.d`M${front[0]} ${front[1]}C${front[0] + 16} ${front[1] - 20} ${hx - 14} ${hy + 44} ${hx - 4} ${hy + 8}`;
      const gulp = k.beat(t, 0.88, 0.94);
      const far = [
        k.lerp(0.95, 0.75, k.hold(t, 0.05, 0.08, 0.24, 0.28)),
        k.lerp(0.75, -0.35, k.hold(t, 0.05, 0.08, 0.24, 0.28)),
      ];
      const bliss = k.hold(t, 0.655, 0.67, 0.835, 0.845);
      const belly = k.hold(t, 0.9, 0.94, 0.965, 0.995);
      return (
        paints +
        stamp(k, 'strawberry', strawberry(k)) +
        k.backdrop('sky') +
        k.shadow(k.lerp(114, 96, tip), 318, k.lerp(62, 44, tip), 1 - 0.6 * tip) +
        k.shadow(mx + 70, 317, 88, heavy * Math.min(1, 1.4 * full)) +
        leg(16, 132, 0.83) +
        leg(-6, 102, 0.33) +
        k.line(neck, k.ink('down'), 41 + 12 * gulp) +
        k.at(-2, -2, k.line(neck, 'down', 36 + 12 * gulp)) +
        k.at(
          bx,
          by,
          pelicanBody(
            k,
            0.9 * k.beat(t, 0.57, 0.65) +
              0.8 * k.beat(t, 0.875, 0.94) +
              0.12 * kick * k.swing(t, 18),
            tip
          ),
          {
            angle: turn,
            sx: 1 + 0.1 * belly,
            sy: 1 + 0.16 * belly,
          }
        ) +
        k.at(
          ...stall,
          k.at(-2, -78, price(k, cut, k.pop(t, 0.175, 0.24), k.ramp(t, 0.9, 0.96)), {
            scale: 0.92,
            angle: 1.5 * k.shake(t, 0.175, 0.26, 3),
          }) + crate(k, pile)
        ) +
        k.at(
          hx,
          hy,
          pelicanHead(k, {
            look: far,
            joy: bliss,
            shut: k.hold(t, 0.845, 0.86, 0.9, 0.915),
            wide: 1 + 0.22 * k.hold(t, 0.19, 0.215, 0.62, 0.65),
            beg: 1 - k.ramp(t, 0.18, 0.2) + k.ramp(t, 0.955, 0.985),
          }) + k.at(33, 15, beak(k, { gape: open * k.lerp(32, 52, heavy), full, heap })),
          { angle: nod }
        ) +
        flying.join('') +
        (pen > 0.01
          ? k.at(
              k.lerp(560, 380 + 46 * cut, pen),
              k.lerp(68, 138 - 27 * cut, pen),
              k.solid('M-3-3L8-12L44-34L52-22L14-2L2 4Z', 'red', 3) +
                k.path('M-3-3L8-12L14-2L2 4Z', '#ffe3c2') +
                k.oval(-1, 0, 3.4, 3.4, 'red') +
                k.hand(40, -24, 62, { pose: 'grab', whose: 'rudek', angle: -108 })
            )
          : '')
      );
    },
  },

  // The pouch of a kangaroo: a bare room and a sad joey. She hops twice, and it is furnished.
  umeblowany: {
    ms: 6500,
    still: 0.7,
    draw(t, k) {
      const paints =
        k.gradient('roo', ['#e8ab6c', '#c97f45', '#9f5a30']) +
        k.gradient('belly', ['#fff0d2', '#ffe0b4', '#f3c48a']) +
        k.gradient('wall', ['#eefaff', '#c9e8fb', '#98cbee'], 'x2=".2" y2="1"');
      // While the pouch is shut, all of the furniture disappears again.
      const [shuts, bare, opens] = [0.86, 0.93, 0.94];
      const open = 1 - k.hold(t, shuts, shuts + 0.06, opens, 1);
      const now = t < bare ? t : 0;
      const light = k.hold(t, 0.535, 0.56, bare - 0.001, bare);
      const leap = (a, b) => Math.sin(Math.PI * k.span(t, a, b));
      const lift = 23 * leap(0.24, 0.335) + 23 * leap(0.39, 0.485);
      const crouch =
        k.hold(t, 0.19, 0.235, 0.238, 0.26) +
        k.beat(t, 0.33, 0.4) +
        k.beat(t, 0.48, 0.55) -
        0.4 * (leap(0.24, 0.335) + leap(0.39, 0.485));
      // The first hop throws the joey up, and it comes down in its armchair.
      const thrown = k.span(now, 0.285, 0.41);
      const [jx, jy] = [
        k.lerp(2, 5, thrown),
        k.lerp(60, 30, thrown) - 92 * Math.sin(Math.PI * thrown) + 4 * k.beat(t, 0.41, 0.45),
      ];
      const cub = k.at(
        jx,
        jy,
        joey(k, {
          sad: thrown ? 0 : 1,
          look: [0, thrown ? -0.4 : 0.3 - 1.1 * k.hold(now, 0.13, 0.16, 0.24, 0.25)],
          joy: k.ramp(now, 0.54, 0.56),
          lazy: k.ramp(now, 0.54, 0.58),
          ears: thrown ? 0.7 * leap(0.29, 0.44) : 0.9,
        }),
        { scale: 0.87, angle: 360 * k.ramp(thrown, 0.05, 0.95) }
      );
      const inside =
        k.path('M-126 34H126V90H-126Z', '#efbd78') +
        k.line('M-126 46H126M-126 61H126', '#d99c55', 2.6, 0.7) +
        k.line('M-126 34H126', '#ffffff', 5) +
        k.at(6, 62, dropped(k, now, 0.3, 0.375, k.oval(0, 0, 66, 8, '#5fb7a8'))) +
        k.at(-62, -25, dropped(k, now, 0.44, 0.515, familyPicture(k))) +
        k.at(73, 57, dropped(k, now, 0.455, 0.53, standardLamp(k, 0.6 * light)), { scale: 0.86 }) +
        k.at(-66, 58, dropped(k, now, 0.47, 0.55, drawers(k)), { scale: 1.04 }) +
        k.at(5, 58, dropped(k, now, 0.3, 0.375, armchair(k)), { scale: 1.02 }) +
        cub +
        (light < 1 ? k.path('M-140-90H140V90H-140Z', '#4a3a6c', 0.34 * (1 - light)) : '');
      const pose = {
        open,
        inside,
        look: [0, k.lerp(0.1, 0.9, 1 - k.hold(t, 0.5, 0.56, opens, 0.98))],
        joy: Math.max(k.hold(t, 0.25, 0.27, 0.315, 0.33), k.hold(t, 0.4, 0.415, 0.465, 0.48)),
        wink: k.hold(t, 0.58, 0.59, 0.78, 0.79),
        ears: 16 * (leap(0.27, 0.36) + leap(0.42, 0.51)) + 3 * k.swing(t, 3),
        tail: k.swing(t, 4),
      };
      return (
        paints +
        k.backdrop('lilac') +
        k.shadow(246, 332, 128 - 0.9 * lift, 1 - 0.008 * lift) +
        k.at(236, 332 - lift, kangaroo(k, pose), {
          sx: 0.96 * (1 + 0.045 * crouch),
          sy: 0.96 * (1 - 0.05 * crouch),
        }) +
        [
          [0.335, 0.44],
          [0.485, 0.59],
        ]
          .map(
            ([a, b]) =>
              k.puff(122, 326, 20, k.span(t, a, b)) + k.puff(356, 326, 20, k.span(t, a, b))
          )
          .join('')
      );
    },
  },

  // Bociana's opera comes right out of the phone. A paw presses the red button, and there is silence.
  'rozłączyć się': {
    ms: 6500,
    still: 0.463,
    draw(t, k) {
      const paints =
        k.gradient('salon', ['#a8e6da', '#58bdb4', '#2f868c'], 'x2=".2" y2="1"') +
        k.gradient('off', ['#454c7b', '#2a2f58', '#191c3d'], 'x2=".3" y2="1"');
      // The moment in which the paw presses.
      const over = 0.43;
      const [px, py, h] = [172, 174, 322];
      const w = 0.54 * h;
      const glass = k.pill(px, py, w - 0.09 * h, 0.91 * h, 0.07 * h);
      const singer = { x: 184, y: 312, height: 262 };
      const phase = 0.66 * k.span(t, 0, over + 0.01);
      // The picture falls together like that of an old television, and comes back with the next call.
      const [flat, thin] = [
        k.ramp(t, over + 0.025, over + 0.065),
        k.ramp(t, over + 0.065, over + 0.09),
      ];
      const back = swell(k, t, 0.9, 0.98);
      const calls = t < over + 0.095;
      const on = calls ? 1 : back;
      const squash = calls ? { sx: 1 - thin, sy: Math.max(0.015, 1 - flat) } : { scale: back };
      const loud = k.hold(t, 0.03, 0.09, over - 0.005, over + 0.005);
      const rings = k.hold(t, 0.84, 0.86, 0.915, 0.945);
      const jolt =
        0.8 * loud * k.swing(t, 16) +
        1.7 * rings * k.swing(t, 32) +
        2.6 * k.shake(t, over, over + 0.085, 2);
      const press = k.hold(t, over - 0.012, over, over + 0.045, over + 0.065);
      const bird =
        on > 0.01
          ? k.actor('bociana', 'signature', calls ? phase : 0, { ...singer, shadow: 0 })
          : '';
      const mouth = [300, 112];
      const shown = (art) => k.at(px, py, k.at(-px, -py, art), squash);
      const side = px + w / 2 - 16;
      // The paw makes up its mind, comes, presses and goes.
      const [fx, fy] = [
        track(k, t, [
          [over - 0.175, 470],
          [over - 0.085, 236],
          [over - 0.03, 240],
          [over, px + 8],
          [over + 0.075, px + 8],
          [over + 0.115, 250],
          [over + 0.195, 500],
        ]),
        track(k, t, [
          [over - 0.175, 420],
          [over - 0.085, 262],
          [over - 0.03, 254],
          [over, 288],
          [over + 0.075, 288],
          [over + 0.115, 272],
          [over + 0.195, 430],
        ]),
      ];
      const waves = range(3)
        .map((i) => {
          const u = (4 * (t / over) + i / 3) % 1;
          const r = 26 + 62 * u;
          return t < over
            ? k.line(
                k.d`M${mouth[0] - 22 + r * 0.82} ${mouth[1] - r * 0.57}A${r} ${r} 0 0 1 ${mouth[0] - 22 + r * 0.82} ${mouth[1] + r * 0.57}`,
                'coral',
                5.5,
                0.75 * loud * Math.sin(Math.PI * u)
              )
            : '';
        })
        .join('');
      const feather = k.span(t, over + 0.075, over + 0.345);
      return (
        paints +
        (bird ? stamp(k, 'singer', bird) : '') +
        k.backdrop('rose') +
        k.shadow(px + 4, 338, 112) +
        k.at(
          px,
          336,
          k.at(
            -px,
            -336,
            k.phone(px, py, h, {
              glass: 'off',
              screen: k.path('M-60-140H-10L-60-40Z', '#ffffff', 0.1),
            }) +
              k.clip(
                glass,
                shown(
                  k.path(glass, 'salon') +
                    k.oval(px + 10, 150, 110, 120, 'glow', 0.55) +
                    (bird ? printed(k, 'singer', 0, 0) : '')
                ) +
                  (flat > 0.55 && thin < 1
                    ? k.line(
                        k.d`M${px - 64 * (1 - thin)} ${py}H${px + 64 * (1 - thin)}`,
                        '#ffffff',
                        15 * (flat - 0.55)
                      )
                    : '')
              ) +
              (bird
                ? k.clip(
                    `M${k.n(side)}-300H780V332H${k.n(side)}Z`,
                    shown(printed(k, 'singer', 0, 0))
                  )
                : '') +
              k.path(k.pill(px, py - 0.415 * h, 0.15 * h, 0.028 * h, 0.014 * h), 'navy') +
              (calls && thin <= 0
                ? k.burst(px, 284, 34, k.span(t, over, over + 0.085), {
                    count: 11,
                    tone: '#fff2c4',
                    width: 7,
                  }) + k.at(px, 284, hangUp(k, press))
                : '') +
              (back ? k.at(px, 284, hangUp(k, 0), { scale: back }) : '')
          ),
          { angle: jolt }
        ) +
        waves +
        notesOf(k, t, mouth, over) +
        (feather > 0 && feather < 1
          ? k.at(
              306 + 46 * Math.sin(8.5 * feather) * (1 - 0.4 * feather),
              150 + 172 * feather,
              k.solid('M-30 5C-20-14 12-16 32-4C16 10-12 16-30 5Z', 'cream', 3) +
                k.line('M-38 8Q-6 2 20-3', '#d9b48c', 2.6),
              { angle: 34 * Math.cos(8.5 * feather), opacity: k.hold(feather, 0, 0.05, 0.92, 1) }
            )
          : '') +
        (t > over - 0.175 && t < over + 0.195
          ? k.hand(fx, fy, 104, { whose: 'rudek', angle: -50 })
          : '') +
        (rings > 0.02
          ? k.line('M54 70L30 52M46 116H18M290 70L314 52M298 116H326', 'coral', 8, rings)
          : '')
      );
    },
  },

  // Szarlotka has met the new sofa. Now she has a piece of it in her mouth and looks at you.
  szkoda: {
    ms: 6500,
    still: 0.8,
    draw(t, k) {
      const paints =
        k.gradient('velvet', ['#7fd8cf', '#3aa7a5', '#237a83']) +
        k.gradient('fluff', ['#ffffff', '#fff8ea', '#f3dfc6']) +
        k.gradient('rip', ['#1f5a63', '#17434f', '#10303c']);
      const torn = t > 0.3;
      const cloud = swell(k, t, 0.145, 0.205) * (1 - k.ramp(t, 0.385, 0.445));
      const slide = k.ramp(t, 0.875, 0.97);
      const settle = k.ramp(t, 0.6, 0.625);
      const boing = k.shake(t, 0.41, 0.56, 4) + k.shake(t, 0.61, 0.76, 4);
      // Before the deed she cannot wait, afterwards she cannot explain it.
      const phase =
        t < 0.82
          ? 0.2 * k.span(t, 0.41, 0.47) + 0.28 * k.span(t, 0.47, 0.82)
          : k.lerp(0.48, 1, k.span(t, 0.82, 0.985));
      const guilty = t > 0.3;
      const leap = k.span(t, 0.115, 0.175);
      const wait = k.beat(t, 0.085, 0.125);
      const her = {
        x: guilty ? 126 : k.lerp(126, 262, leap),
        y: 328,
        height: 212,
        lift: guilty
          ? 7 * k.beat(t, 0.6, 0.64)
          : 74 * Math.sin(0.72 * Math.PI * leap) +
            10 * Math.abs(Math.sin(2 * Math.PI * k.span(t, 0, 0.09))),
        lean: guilty ? 0 : 13 * k.ramp(t, 0.115, 0.14) - 7 * wait,
        sy: 1 - 0.07 * wait,
        gaze: { x: guilty ? 0.4 * k.hold(t, 0.66, 0.68, 0.74, 0.76) : 0, y: 0 },
      };
      const act = guilty ? 'try_again' : 'rest';
      const seen = guilty || leap < 1;
      const face = guilty && seen ? k.face('szarlotka', act, phase, her) : null;
      const drop = k.span(t, 0.835, 0.875);
      const lands = k.span(t, 0.47, 0.6);
      const old =
        torn && slide < 1
          ? k.at(
              264 - 560 * slide,
              318,
              k.at(0, 0, sofa(k, true, boing), {
                angle: 2.6 * settle + 0.7 * k.shake(t, 0.62, 0.72, 3),
              }),
              { sy: 1.18 }
            ) +
            printed(k, 'stuffing', 222 - 560 * slide, 326, { scale: 0.6 }) +
            printed(k, 'stuffing', 388 - 560 * slide, 334, { scale: 0.5, sx: -1 })
          : '';
      const fresh = t <= 0.3 ? 0 : 560 * (1 - k.ramp(t, 0.885, 0.965));
      return (
        paints +
        stamp(k, 'plume', plume(k)) +
        stamp(k, 'stuffing', stuffing(k)) +
        stamp(k, 'scrap', evidence(k)) +
        k.backdrop('peach') +
        (old ? k.shadow(264 - 560 * slide, 322, 196) + old : '') +
        (t <= 0.3 || t > 0.88
          ? k.shadow(264 + fresh, 322, 196) +
            k.at(264 + fresh, 318, sofa(k, false), {
              angle: 1.2 * cloud * k.swing(t, 27) - 2 * k.shake(t, 0.96, 0.999, 1),
              sy: 1.18 - 0.07 * k.beat(t, 0.165, 0.2),
            })
          : '') +
        (seen ? k.actor('szarlotka', act, guilty ? phase : t, her) : '') +
        (face && drop < 1
          ? k.at(face.mouth.x - 6, k.lerp(face.mouth.y, 330, drop * drop), evidence(k), {
              angle: 8 + 5 * k.swing(t, 7) * (1 - drop) + 40 * drop,
              opacity: 1 - k.ramp(t, 0.875, 0.89),
            })
          : '') +
        // One feather takes its time and comes down on her head.
        (face && lands > 0 && drop < 1
          ? k.at(
              lands < 1
                ? face.crown.x + 14 + 34 * Math.sin(9 * lands) * (1 - lands)
                : face.crown.x + 14,
              k.lerp(30, face.crown.y + 2, lands) + 120 * drop,
              printed(k, 'plume', 0, 0, { scale: 1.25 }),
              { angle: lands < 1 ? 30 * Math.cos(9 * lands) : 6 + face.angle, opacity: 1 - drop }
            )
          : '') +
        k.at(244, 226, brawl(k, t, cloud)) +
        debris
          .map(([from, dx, high, what], i) => {
            const u = k.span(t, from, from + 0.2);
            if (u <= 0 || u >= 1) return '';
            const [x, y] = [
              250 + dx * (1 - (1 - u) ** 1.6),
              214 - 4 * high * u * (1 - u) * 0.86 + 118 * u * u,
            ];
            return k.at(
              x,
              y,
              what === 'plume'
                ? printed(k, 'plume', 0, 0, { scale: 1.3 })
                : printed(k, 'scrap', 0, -10, { scale: 0.8 }),
              {
                angle: (i % 2 ? 1 : -1) * 420 * u,
                opacity: 1 - k.ramp(u, 0.86, 1),
              }
            );
          })
          .join('') +
        k.puff(404, 330, 26, k.span(t, 0.62, 0.74)) +
        k.puff(330, 334, 18, k.span(t, 0.625, 0.73))
      );
    },
  },

  // Snow outside, and one mitten full of light, wolf and hare. There is always room for one more.
  przytulny: {
    ms: 6500,
    still: 0.68,
    draw(t, k) {
      const paints =
        k.gradient('wool', ['#f47d66', '#d94743', '#a32a3b']) +
        k.gradient('knitwhite', ['#fffcf4', '#fff0da', '#eccfad']) +
        k.gradient('drift', ['#f8fbff', '#d3dff6', '#a5b7e2'], 'x2=".1" y2="1"') +
        k.gradient('nest', ['#fff1b8', '#ffd36b', '#f09a45'], 'x2=".2" y2="1"') +
        k.gradient('wolf', ['#b8bfd8', '#8c94b7', '#656c93']) +
        k.gradient('hare', ['#ffffff', '#fbf1ea', '#e3cbc4']) +
        k.halo('lamplight', '#ffd982', 0.85);
      // A small bird comes through the snow, blue with cold.
      const comes = k.span(t, 0.06, 0.28);
      const dive = k.span(t, 0.4, 0.46);
      const crawl = k.ramp(t, 0.46, 0.56);
      const peeps = k.pop(t, 0.55, 0.61) * (1 - k.ramp(t, 0.9, 0.96));
      const shiver = 1.6 * k.swing(t, 60) * (1 - k.ramp(t, 0.4, 0.42));
      const awake = k.hold(t, 0.28, 0.3, 0.6, 0.62);
      const lift = k.hold(t, 0.335, 0.385, 0.455, 0.49);
      const under = k.hold(t, 0.45, 0.47, 0.96, 0.985);
      const swell = 1 + 0.03 * k.shake(t, 0.46, 0.64, 2) + 0.007 * k.swing(t, 3);
      const cuddle = k.hold(t, 0.57, 0.62, 0.88, 0.95);
      const guest = k.at(
        dive ? k.lerp(424, 362, dive) : k.lerp(520, 424, comes) + shiver,
        dive
          ? k.lerp(328, 300, dive) - 58 * Math.sin(Math.PI * dive)
          : 328 - 9 * Math.abs(Math.sin(5 * Math.PI * comes)),
        k.bird(0, 0, 50, {
          tone: 'sky',
          flip: true,
          blink: k.beat(t, 0.3, 0.33),
          wing: dive ? 0.9 : 0.1,
        }) + k.at(-4, -47, k.solid('M-14 4C-16-6-4-9 0-7C6-10 16-5 14 4Q0 8-14 4Z', 'drift', 2)),
        { angle: dive ? -26 * Math.sin(Math.PI * dive) : 0 }
      );
      const hearts = [
        [0.6, 312, 106, 13],
        [0.66, 344, 112, 9],
        [0.73, 284, 108, 11],
      ].map(([from, x, y, r]) => {
        const u = k.span(t, from, from + 0.18);
        return u > 0 && u < 1
          ? k.at(x + 6 * Math.sin(6 * u), y - 74 * u, k.heart(0, 0, r), {
              scale: k.pop(u, 0, 0.3),
              opacity: 1 - k.ramp(u, 0.7, 1),
            })
          : '';
      });
      const inside =
        fairyLights(k, t) +
        k.at(
          266 + 3 * cuddle,
          192 + 1.5 * k.swing(t, 3),
          wolf(k, {
            shut: [1 - awake, 1 - awake * k.hold(t, 0.31, 0.33, 0.58, 0.6)],
            look: [0.9, 0.7],
            smile: 1 + cuddle,
          }),
          { angle: 4 + 3 * cuddle }
        ) +
        k.at(345 - 4 * cuddle, 212 + 1.5 * k.swing(t, 3, 0.2), hare(k, { shut: 1, look: [0, 0] }), {
          angle: -12 - 5 * cuddle,
        }) +
        (dive >= 1 && peeps > 0.01
          ? k.at(
              304,
              263 + 50 * (1 - peeps),
              k.bird(0, 0, 56, {
                tone: 'coral',
                flip: true,
                blink: k.hold(t, 0.63, 0.65, 0.98, 0.99),
              })
            )
          : '') +
        (dive > 0.62 && dive < 1 ? guest : '') +
        quilt(k, 242, {
          bump: k.lerp(352, 306, crawl),
          high: 15 * under * (1 - 0.7 * k.ramp(t, 0.55, 0.6)),
          lift,
        });
      return (
        paints +
        k.backdrop('night', { ground: 0 }) +
        k.path('M0 262Q110 232 250 252T480 244V360H0Z', '#8797cc', 0.55) +
        k.snow(t, { count: 40, ground: 330 }) +
        k.path('M0 300Q120 276 260 292T480 284V360H0Z', 'drift') +
        k.oval(334, 322, 178, 36, 'lamplight', 0.95) +
        k.shadow(186, 328, 182, 0.9) +
        k.at(
          200,
          326,
          k.at(
            -200,
            -326,
            mitten(k) +
              k.oval(door.x, door.y, 190, 176, 'lamplight', 0.5) +
              k.inset(hollow(k, 2), 'nest', 9, inside) +
              cuff(k)
          ),
          { sx: swell, sy: 2 - swell }
        ) +
        (dive <= 0.62 && comes > 0
          ? (dive < 0.02 ? k.shadow(k.lerp(520, 424, comes), 330, 24) : '') + guest
          : '') +
        hearts.join('')
      );
    },
  },

  // Like a hen with its claw, people say about such a hand. This one is proud of its signature.
  podpisać: {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const paints =
        k.gradient('plumage', ['#ffffff', '#fdf3ea', '#e6cbc2']) +
        k.gradient('tailcoat', ['#5f6796', '#3b4169', '#262b4e']) +
        k.gradient('leaflet', ['#ffffff', '#fffcf4', '#f6ead8']);
      // One hop for each loop, one slide for the flourish.
      const letters = k.span(t, 0.08, 0.5);
      const flourish = k.ramp(t, 0.525, 0.63);
      const u = letters < 1 ? lettersEnd * letters : k.lerp(lettersEnd, 1, flourish);
      const { tip, way } = written(k, u);
      const done = k.hold(t, 0.655, 0.7, 0.85, 0.9);
      const pull = k.ramp(t, 0.875, 0.965);
      const jump = Math.sin(Math.PI * k.span(t, 0.87, 0.975));
      const hop = letters > 0 && letters < 1 ? 11 * Math.abs(Math.sin(8 * Math.PI * letters)) : 0;
      const start = 130;
      const place = start + (tip[0] - 212) * 0.9;
      const hx = k.lerp(place, start, k.ramp(t, 0.88, 0.97));
      const ground = 266 - 13 * jump - hop;
      const writing = 1 - Math.max(done, k.ramp(t, 0.86, 0.88) * (1 - k.ramp(t, 0.975, 0.995)));
      const wave = k.swing(t, 9) * done;
      const nib = [
        k.lerp(hx + 104 + 9 * wave, t > 0.9 ? 212 : tip[0], writing),
        k.lerp(
          ground - 38 - 5 * wave,
          (t > 0.9 ? 308 : tip[1]) - (letters <= 0 ? 7 * k.hold(t, 0, 0.02, 0.05, 0.08) : 0),
          writing
        ),
      ];
      const tilt = k.lerp(-16, 0, writing);
      const [gx, gy] = turned(19, -43, tilt);
      const grip = [nib[0] + gx, nib[1] + gy];
      const lean = 5 * writing * (0.5 + 0.5 * k.hold(t, 0.04, 0.1, 0.86, 0.96)) - 3 * done;
      const hipY = ground - 64 + hop;
      const page = (art, dx) => (dx > -520 && dx < 520 ? k.at(dx, 0, contract(k, art)) : '');
      const tick = k.span(t, 0.65, 0.7);
      const signed =
        k.line(way, '#2f62c4', 6.5) +
        (tick ? k.check(150, 296, 17, 'leaf', tick) : k.cross(150, 297, 13, 'red'));
      return (
        paints +
        k.backdrop('butter', { to: 'mint', by: 0.55 }) +
        page(k.cross(150, 297, 13, 'red'), -520 * (1 - k.ramp(t, 0.89, 0.975))) +
        (pull < 1
          ? page(u > 0.001 ? signed : k.cross(150, 297, 13, 'red'), 520 * pull * pull)
          : '') +
        (done > 0.02
          ? k.sparkle(434, 276, 15 * k.beat(t, 0.67, 0.78)) +
            k.sparkle(206, 262, 12 * k.beat(t, 0.71, 0.82)) +
            k.sparkle(330, 330, 11 * k.beat(t, 0.75, 0.86))
          : '') +
        k.shadow(hx, 270, 38 - 0.3 * hop - 12 * jump) +
        k.at(hx, ground, toes(k)) +
        henLeg(k, [hx - 6, hipY + 4], [hx, ground - 4], 0.12 + 0.2 * jump) +
        k.at(
          hx,
          hipY - 2,
          hen(k, {
            look: [0.9 - 0.7 * k.hold(t, 0, 0.01, 0.03, 0.05), 0.9],
            joy: k.hold(t, 0.67, 0.68, 0.84, 0.85),
            bob:
              letters > 0 && letters < 1
                ? 0.7 + 0.8 * Math.sin(16 * Math.PI * letters)
                : 0.6 * writing,
            proud: done,
            flap:
              0.9 * flourish * (1 - k.ramp(t, 0.63, 0.67)) +
              0.9 * jump +
              (letters < 1 ? 0.25 * hop * 0.09 : 0),
          }),
          { angle: lean, scale: 0.9 }
        ) +
        henLeg(k, [hx + 22, hipY + 3], grip, 1) +
        k.at(...nib, fountainPen(k), { angle: tilt }) +
        k.at(...grip, claw(k), { angle: tilt })
      );
    },
  },

  // At last a house with a ceiling high enough: her head already lifts the roof, but her luggage is
  // still at the door.
  'wprowadzić się': {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      // She comes by day, and the evening finds her at home.
      const evening = k.hold(t, 0.3, 0.46, 0.9, 0.99);
      const late = 0.92 * evening;
      const dim = (tone, to) => k.blend(tone, to, late);
      const paints =
        k.gradient('hide', ['#ffe89f', '#fcc858', '#e79a3b']) +
        k.gradient('patch', ['#cf8447', '#ad602d', '#87431f']) +
        k.gradient('far', ['#eab454', '#d99a3f', '#bb7a30']) +
        k.gradient('turf', [
          dim('#cfe89a', '#6cb08c'),
          dim('#93cb7d', '#458c79'),
          dim('#5da468', '#2f6a68'),
        ]) +
        k.gradient('dark', ['#6b3a3a', '#552c38', '#432338']) +
        k.gradient('lit', ['#fff9dc', '#ffe48f', '#f9bd50'], 'x2=".3" y2="1"') +
        k.halo('lamplight', '#ffe79a', 0.75) +
        k.halo('sunset', '#fb8f98', 0.95) +
        k.gradient('glass', ['#e4f6fb', '#b5dfee', '#86bfdb']);
      const light = k.hold(t, 0.42, 0.46, 0.91, 0.95);
      const stairs = k.hold(t, 0.27, 0.32, 0.91, 0.95);

      // Outside: she trots in, bows and goes in with her head, and at the end the rest of her follows.
      const x = track(k, t, [
        [0.02, -166],
        [0.17, 96],
        [0.235, 100],
        [0.36, 152],
      ]);
      const pull = k.ramp(t, 0.71, 0.75);
      const gulp = k.span(t, 0.75, 0.805) ** 1.6;
      const walk = Math.max(
        k.hold(t, 0.02, 0.05, 0.14, 0.17),
        k.hold(t, 0.25, 0.28, 0.33, 0.36),
        0.8 * pull
      );
      const step = 0.062 * x + 24 * k.span(t, 0.71, 0.81);
      const bow = k.ramp(t, 0.165, 0.245);
      const inside = k.ramp(t, 0.235, 0.315);
      const chest = [x + 53, 210];
      const swing = k.lerp(-76, 27, bow) * radians;
      const reach = k.lerp(128, 138, bow) - 34 * Math.sin(Math.PI * bow);
      const head = [
        chest[0] + reach * Math.cos(swing) + 64 * inside,
        chest[1] + reach * Math.sin(swing) + 2 * walk * k.swing(step / 3.14),
      ];
      const neckWay = [
        chest,
        [chest[0] + k.lerp(12, 34, bow), chest[1] - k.lerp(46, 14, bow)],
        [head[0] - k.lerp(4, 52, bow), head[1] + k.lerp(48, -22, bow)],
        head,
      ];
      const body =
        gulp < 1
          ? k.at(
              x + 8 * pull + 262 * gulp,
              306 - 4 * gulp,
              giraffeBody(k, {
                step,
                walk,
                wag: k.swing(t, 9),
                sway: walk * Math.sin(step) - 1.6 * pull + 0.25 * k.swing(t, 6),
              }),
              {
                sx: 1 + 0.3 * k.beat(gulp, 0, 0.8) - 0.25 * gulp,
                sy: 1 - 0.6 * k.ramp(gulp, 0, 0.6),
                angle: 3 * pull,
              }
            )
          : '';
      const outside =
        gulp < 0.35
          ? spottedNeck(
              k,
              gulp > 0 ? neckWay.map(([a, b]) => [a + 90 * gulp, b + 60 * gulp]) : neckWay
            ) +
            (inside < 1
              ? k.at(
                  ...head,
                  giraffeFace(k, {
                    look: [0.7, k.lerp(-0.2, 0.3, bow)],
                    ears: walk * Math.sin(step),
                    shut: k.beat(t, 0.2, 0.225) > 0.5 ? 1 : 0,
                  }),
                  { scale: 0.85, angle: 12 * bow - 4 }
                )
              : '')
          : '';

      // Inside: up the stairs, past the window, and out at the top.
      const up = 1 - k.ramp(t, 0.915, 0.985);
      const climb = k.span(t, 0.3, 0.4);
      const out = swell(k, t, 0.4, 0.47);
      const laughing = k.hold(t, 0.47, 0.49, 0.87, 0.89);
      const nod = laughing * (0.5 + 0.5 * k.swing(t, 14));
      const top = k.lerp(330, k.lerp(k.lerp(330, 180, climb), 104, out) + 3 * nod, up);
      const peek = k.hold(t, 0.6, 0.63, 0.7, 0.72);
      const upstairs =
        top < 300 &&
        k.at(
          axis - 2,
          0,
          k.solid(k.d`M-13 ${top}H13V330H-13Z`, 'hide', [-4, 0]) +
            range(9)
              .map((i) => {
                const y = top + 34 + 15 * i;
                return y < 320
                  ? k.at(
                      i % 2 ? -6 : 7,
                      y,
                      k.path('M-7-7Q0-10 7-6Q9 1 6 7Q-1 9-7 6Q-10 0-7-7Z', 'patch'),
                      { angle: 14 * Math.sin(5 * i) }
                    )
                  : '';
              })
              .join('') +
            k.at(
              2,
              top,
              giraffeFace(k, {
                back: true,
                look: [0.5 + 0.4 * peek, 0.2 + 0.7 * peek],
                joy: laughing * (1 - k.hold(t, 0.59, 0.6, 0.74, 0.75)),
                laugh: laughing,
                ears: 0.6 * k.swing(t, 14) * laughing + k.beat(t, 0.4, 0.5),
              }),
              { sx: -0.85, sy: 0.85, angle: -3 + 9 * peek + 3 * laughing * k.swing(t, 7) }
            )
        );
      const seen = (d) => (upstairs ? k.clip(d, printed(k, 'upstairs', 0, 0)) : '');
      const slam = k.shake(t, 0.81, 0.92, 3);
      const bulge = k.beat(t, 0.77, 0.87);
      const lifted = Math.max(0, 122 - (top - 56));
      const roof = k.at(
        axis - 5 * Math.min(1, lifted / 40),
        122 - lifted - 9 * k.beat(t, 0.8, 0.86),
        dome(k),
        { angle: -7 * Math.min(1, lifted / 50) + 2.4 * laughing * k.swing(t, 7, 0.1) }
      );

      const tower = `M${axis - 74} 302L${axis - 53} ${eaves - 4}H${axis + 53}L${axis + 74} 302Z`;
      const band = (a, b) =>
        `M240 ${a}Q${axis} ${a + 12} 430 ${a}V${b}Q${axis} ${b + 12} 240 ${b}Z`;
      const porch = 'M317 207V187A22 22 0 0 1 361 187V207Z';
      const building =
        k.solid(tower, 'cream', 9) +
        k.clip(
          tower,
          k.path(band(140, 180) + band(214, 253), 'red') +
            k.path(`M${axis + 34} 130H430V310H${axis + 46}Z`, '#5b1530', 0.13) +
            k.path(`M${axis - 47} 130H${axis - 36}L${axis - 48} 310H${axis - 64}Z`, '#ffffff', 0.28)
        ) +
        k.solid('M311 209V187A28 28 0 0 1 367 187V209Z', 'cream', 3) +
        k.inset(porch, 'dark', 5, stairs > 0 ? k.path(porch, 'lit', stairs) : '') +
        seen(porch) +
        k.solid(k.pill(339, 210, 64, 8, 4), 'cream', 2.5) +
        k.solid(archway(9), 'cream', 4) +
        k.inset(archway(0), 'dark', 6, stairs > 0 ? k.path(archway(0), 'lit', stairs) : '');

      const room = `M${axis - 34} 148V122H${axis + 34}V148Z`;
      const lantern =
        k.path(room, 'glass') +
        (light > 0 ? k.path(room, 'lit', light) : '') +
        seen(room) +
        k.line(
          `M${axis - 34} 124V146M${axis + 34} 124V146M${axis - 34} 122H${axis + 34}`,
          'wine',
          5
        ) +
        k.solid(k.pill(axis, 151, 132, 12, 6), 'cream', 4);
      const beam = 'M0-9L330-96V34L0 9Z';
      const ray = Math.cos(2 * Math.PI * 3 * (t - 0.56));
      const beams = light
        ? k.at(axis, 134, k.path(beam, 'ray') + k.at(0, 0, k.path(beam, 'ray'), { sx: -1 }), {
            sx: ray || 0.01,
            opacity: light,
          })
        : '';
      const door = k.hold(t, 0.1, 0.17, 0.795, 0.835);
      return (
        paints +
        (upstairs ? stamp(k, 'upstairs', upstairs) : '') +
        `<linearGradient id="${k.id('ray')}"><stop stop-color="#fff3b8" stop-opacity=".85"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient>` +
        k.backdrop('sky', { to: 'night', by: late }) +
        (evening ? k.oval(300, 300, 430, 150, 'sunset', evening) : '') +
        beams +
        (light ? k.oval(axis, 116, 118, 112, 'lamplight', light) : '') +
        k.line('M424 318h26M446 334h30M408 346h22', '#ffffff', 4, 0.5) +
        k.solid(
          'M-30 306C60 290 330 286 402 298C440 306 436 330 396 336C300 350 80 352-30 350Z',
          'turf',
          8
        ) +
        k.shadow(axis + 10, 306, 96) +
        k.at(
          axis,
          302,
          k.at(
            -axis,
            -302,
            building + lantern + (top < 170 ? seen('M100-200H480V145H100Z') : '') + roof
          ),
          { sx: 1 + 0.05 * bulge + 0.03 * slam, sy: 1 - 0.03 * bulge - 0.025 * slam }
        ) +
        k.solid(k.pill(299, 306, 96, 10, 5), 'cream', 3) +
        (gulp < 1 ? k.shadow(x + 130 * gulp, 308, 66 * (1 - gulp)) : '') +
        k.clip(`M-300-300H${gate.right}V360H-300Z`, outside + body) +
        gateLeaf(k, door) +
        k.puff(214, 296, 30, k.span(t, 0.76, 0.9))
      );
    },
  },
};
