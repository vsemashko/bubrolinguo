/**
 * Topic 2, unit 2, second half: getting something fixed. First come the brushes that several pictures
 * share, then word by word the creatures and things that only live here. Below, each picture starts
 * with its idea. A picture mixes its own paints before it draws with them.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks its coral.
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

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down. `shut` closes
 * it, `joy` lets it laugh, `wide` opens it more, `lid` 0…1 lowers the upper lid in the colour `skin`,
 * and `slant` tips that lid to the right.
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
  const flat = Math.min(1, 4 * lid);
  const lies = (from, side) => k.lerp(from, edge + side * tip, flat);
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
    k.line(lash, brown, 0.24 * r)
  );
}

/** A thick line with its shade below and a paler ridge: arms, legs, pipes. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

// ---- hydraulik: a walrus in a flooded cellar ----

/** A copper pipe and the brass nut on it that leaks, at 0 0. */
function copperPipe(k, turn) {
  const flange = (y) =>
    k.solid(k.pill(0, y, 74, 17, 6), 'copper', 4) +
    k.solid(k.pill(0, y + 16, 66, 13, 5), 'copper', 4);
  const nut = range(6).map((i) => turned(0, -27, 60 * i + 30 + turn));
  return (
    k.at(9, 6, k.path('M-24-300H24V300H-24Z', '#4a1533', 0.13)) +
    k.path('M-24-300H24V300H-24Z', 'tube') +
    k.path('M-17-300H-9V300H-17Z', '#fff0d8', 0.55) +
    flange(-136) +
    k.solid(k.disc(0, 0, 45), 'copper', 7) +
    k.oval(0, 0, 36, 36, k.ink('copper'), 0.55) +
    k.solid(k.soft(nut, 6), 'gold', 6) +
    k.oval(-1, -1, 13, 13, k.ink('gold'), 0.35) +
    k.oval(0, 0, 10, 10, 'gold')
  );
}

/** A big spanner that holds the nut at 0 0. Its handle points to the right. */
const spanner = (k) =>
  k.solid(
    'M34-14C32-34 20-50-4-52C-22-53-38-46-42-37Q-42-29-33-28L0-29C38-28 38 28 0 29L-33 28Q-42 29-42 37C-38 46-22 53-4 52C20 50 32 34 34 14L92 13V-13Z',
    'steel',
    7
  ) +
  k.line('M-26-40C-10-46 8-43 18-32', '#ffffff', 5, 0.8) +
  k.solid(k.pill(138, 0, 108, 32, 15), 'navy', 6) +
  k.line('M96-7H160', '#a9b2dd', 5, 0.7) +
  k.oval(178, 0, 6, 6, '#a9b2dd', 0.7);

// The jets around the nut: how fast to the right and up, and how thick.
const jets = [
  [-205, 90, 9],
  [128, 60, 9],
  [-150, 270, 12],
  [-78, 400, 13],
  [44, 440, 15],
  [156, 400, 15],
  [205, 235, 11],
];
/** A drop of water around 0 0. */
const drop = (k) =>
  k.path('M0-11C6-3 8 1 8 4A8 8 0 0 1-8 4C-8 1-6-3 0-11Z', 'water') +
  k.line('M-3.5 3Q-3.5 6-0.5 7.5', '#ffffff', 2.4, 0.85);

/**
 * Water that shoots out around a nut at 0 0. `force` 0…1 is how far it gets, `floor` how deep down it
 * falls into the flood, `wall` is a place on the right that stops the highest jet while it is strong.
 */
function fountain(k, t, force, floor, wall) {
  if (force < 0.02) return '';
  const pull = 560;
  const jet = ([right, up, thick], i) => {
    const strong = Math.sqrt(force) * (1 + 0.035 * k.swing(t, 9, 0.17 * i));
    const [vx, vy] = [strong * right, -strong * up];
    const from = 30 / Math.hypot(right, up);
    const place = (s) => [from * right + vx * s, -from * up + vy * s + 0.5 * pull * s * s];
    const falls = (-vy + Math.sqrt(vy * vy + 2 * pull * (floor + from * up))) / pull;
    const stops = i === 5 && force > 0.8;
    const long = stops ? (wall - from * right) / vx : falls;
    const w = thick * (0.5 + 0.5 * force);
    // The stream gets thinner on its way. `from` and `to` are shares of its width.
    const stream = (from, to, end) => {
      const spots = range(23).map((j) => {
        const s = (end * long * j) / 22;
        const [[x, y], [dx, dy]] = [place(s), [vx, vy + pull * s]];
        const wide = (w * (1 - 0.018 * j)) / (Math.hypot(dx, dy) || 1);
        return [x, y, dy * wide, -dx * wide];
      });
      const edge = (u) => spots.map(([x, y, a, b]) => k.d`${x + u * a} ${y + u * b}`);
      return `M${[...edge(from), ...edge(to).reverse()].join('L')}Z`;
    };
    const drops = range(2).map((j) => {
      const [x, y] = place(long * (0.55 + 0.45 * ((4 * t + j / 2 + 0.37 * i) % 1)));
      return k.oval(x + 9 * (j ? 1 : -1), y, 0.27 * w, 0.32 * w, 'water');
    });
    const [x, y] = place(long);
    const splash = range(6).map((j) => {
      const u = (6 * t + (5 * j) / 6) % 1;
      const [a, b] = [(j - 3.4) * 15 * u, 40 * u * u - 34 * u];
      return k.oval(x + a, y + b, 5 - 2 * u, 5.4 - 2 * u, 'water');
    });
    const light = right > 0 ? [0.32, -0.02] : [0.02, -0.32];
    return (
      k.path(stream(0.5, -0.5, 1), '#4fa3e8') +
      k.path(stream(...light, 0.9), '#b3e0fc') +
      drops.join('') +
      (stops ? splash.join('') : k.oval(x, y, 12 * force + 6, 3.6, '#e9f7ff', 0.85))
    );
  };
  return jets.map(jet).join('');
}

/** Water across the stage with its waves at y, `t` lets them go by. */
function flood(k, t, y, tone, opacity, shift = 0) {
  const from = -240 * ((t + shift) % 1);
  const waves = k.d`M${from} ${y}q60-8 120 0t120 0t120 0t120 0t120 0t120 0`;
  return k.path(waves + 'V400H-300Z', tone, opacity) + k.line(waves, '#d9f1ff', 3, 0.7);
}

/** The flipper of a walrus closed around a handle, its middle at 0 0. */
const fist = (k) =>
  k.solid(
    'M-24-8C-25-24-12-30 2-29C18-29 27-20 26-3C26 14 18 26 1 26C-15 26-23 10-24-8Z',
    'hide',
    5
  ) + k.line('M-9-22C-12-14-12-7-10-1M4-24C2-15 2-7 4 0', k.ink('hide'), 3.4, 0.45);

/**
 * A walrus in dungarees, up to the waterline at 0 0, looks to the left. `effort` 0…1 presses its brows
 * down, `joy` lets its eyes laugh, `wide` opens them, `puff` lifts its moustache, `nod` tips its head.
 */
function walrus(k, { effort = 0, joy = 0, wide = 1, puff = 0, look = [0, 0], nod = 0 }) {
  const trousers = 'M-103-62Q0-38 103-62C120-24 114 40 100 76H-100C-114 40-120-24-103-62Z';
  const tusk = (side) =>
    k.at(
      17 * side,
      -139,
      k.solid('M-9 0C-11 24-7 46 1 60C8 46 11 24 9 0Z', 'ivory', [3, 2]) +
        k.line('M-3 8C-4 22-3 32-1 42', '#ffffff', 2.8, 0.9),
      { angle: -7 * side, sx: side }
    );
  const lobe = (side) =>
    k.at(
      0,
      -158 - 3 * puff,
      k.solid(
        'M-3-7C14-15 42-14 56 1C64 9 73 9 81 1C82 19 70 33 52 34C30 36 6 27-3 12Z',
        'whiskers',
        [5 * side, 6]
      ) +
        k.line(
          'M12 1C26 0 38 5 47 14M10 10C22 11 32 15 40 22M58 13C63 15 68 14 72 11',
          '#c58a5e',
          3,
          0.6
        ),
      { sx: side, angle: -10 * puff * side }
    );
  const brow = (side) =>
    k.d`M${side * 45} ${-211 - 5 * joy}Q${side * 31} ${-223 + 5 * effort - 6 * joy} ${side * 13} ${-212 + 10 * effort - 3 * joy}`;
  const face =
    both((side) => k.oval(58 * side, -162, 14, 10, blush, 0.85)) +
    both((side) => eye(k, 29 * side, -190, 12, { look, joy, wide: wide * (1 - 0.18 * effort) })) +
    k.line(brow(-1) + brow(1), 'whiskers', 9) +
    both(tusk) +
    both(lobe) +
    k.solid('M-20-174C-20-184 20-184 20-174C20-162 8-154 0-154C-8-154-20-162-20-174Z', brown, 3) +
    k.oval(-6, -175, 6, 3, '#ffffff', 0.6);
  const cap =
    k.solid('M-70-224C-74-270-42-298 2-298C48-298 76-268 72-222C46-238-38-242-70-224Z', 'teal', 8) +
    k.line('M-49-254C-43-270-32-279-16-283', '#ffffff', 6, 0.5) +
    k.solid(
      'M-74-222C-98-224-120-214-126-199C-96-206-36-214 34-221C50-223 68-218 72-222C52-244-42-246-74-222Z',
      'teal',
      5
    ) +
    k.at(
      -10,
      -264,
      k.solid(k.disc(0, 0, 18), 'paper', 3) +
        k.path('M0-13C7-4 10 1 10 5A10 10 0 0 1-10 5C-10 1-7-4 0-13Z', 'blue')
    );
  return (
    k.solid(
      'M-96 74C-122-14-116-110-76-140C-44-160 44-160 76-140C116-110 122-14 96 74Z',
      'hide',
      11
    ) +
    k.solid(trousers, 'coral', 11) +
    k.solid('M-46-112H46Q53-112 54-104L62-42Q0-28-62-42L-54-104Q-53-112-46-112Z', 'coral', 6) +
    k.line('M-44-108L-62-146M44-108L62-146', k.ink('coral'), 17, 0.8) +
    k.line('M-45-109L-63-146M43-109L61-146', 'coral', 14) +
    both((side) => k.solid(k.disc(43 * side, -100, 8.5), 'gold', 3)) +
    k.at(
      0,
      -120,
      k.at(
        0,
        120,
        k.solid(
          'M0-252C50-252 80-226 84-184C88-142 58-118 0-118C-58-118-88-142-84-184C-80-226-50-252 0-252Z',
          'hide',
          10
        ) +
          k.at(-11, 0, face) +
          cap
      ),
      { angle: nod }
    )
  );
}

// ---- złota rączka: a golden hand with four craftsmen ----

// Tools with their grip at 0 0. They point up.
const tools = {
  hammer: (k) =>
    k.solid(k.pill(0, -20, 11, 74, 5), 'wood', 3) +
    k.solid(
      'M-27-61C-20-70-10-71-2-70H16Q25-70 25-60Q25-50 16-50H-3C-12-50-20-52-27-61Z',
      'steel',
      4
    ) +
    k.line('M-12-65H12', '#ffffff', 3, 0.8),
  brush: (k) =>
    k.solid('M-5 18L-6-28H6L5 18Q0 23-5 18Z', 'wood', 3) +
    k.solid(k.pill(0, -32, 21, 14, 3), 'steel', 3) +
    k.solid('M-11-38H11C13-52 10-66 0-76C-3-66-13-58-11-38Z', 'cream', 3) +
    k.path('M-9.5-50C-4-54 4-46 12-52C11-62 7-70 0-76C-2.5-67-9-60-9.5-50Z', 'coral'),
  wrench: (k) =>
    k.solid(
      'M-6 20L-6-34C-17-38-23-50-18-63C-16-68-11-68-10-63L-8-50H8L10-63C11-68 16-68 18-63C23-50 17-38 6-34L6 20Q0 26-6 20Z',
      'steel',
      4
    ) + k.line('M-2-28V10', '#ffffff', 3, 0.75),
  saw: (k) =>
    k.solid(
      'M-9-8L-5-80Q-4-84 0-83L10-78L9-72L13-68L9-62L13-58L9-52L13-48L9-42L13-38L9-32L13-28L9-22L13-18L10-8Z',
      'steel',
      3
    ) +
    k.solid('M-13-12H15Q19-12 18-6L14 14Q12 20 6 20H-6Q-12 20-12 14Z', 'coral', 4) +
    k.oval(1, 4, 5.5, 7, k.ink('coral'), 0.6),
};

// Hats with the middle of their brim at 0 0, for a head 46 wide.
const hats = {
  helmet: (k, tone) =>
    k.solid('M-23 0C-24-24-10-31 0-31C10-31 24-24 23 0Z', tone, 4) +
    k.line('M0-30V-14M-11-27V-13M11-27V-13', k.ink(tone), 3, 0.35) +
    k.solid(k.pill(0, 0, 58, 9, 4.5), tone, 3) +
    k.line('M-17-12C-16-19-13-22-9-24', '#ffffff', 3.4, 0.75),
  paper: (k) =>
    k.solid('M-31 3L-3-32Q0-35 3-32L31 3Q0-6-31 3Z', 'paper', 4) +
    k.solid('M-27-2Q0-13 27-2L31 4Q0-5-31 4Z', 'paper', 2) +
    k.line('M-9-15H5M-13-8H14', '#a58fc0', 2.4, 0.6),
  cap: (k, tone) =>
    k.solid('M-23 0C-25-22-11-30 1-30C15-30 25-21 23 0Q0-7-23 0Z', tone, 4) +
    k.solid('M-3-3C12-9 32-6 39 3C27 2 12 3 2 5Z', tone, 3) +
    k.line('M-15-12C-14-19-10-22-5-24', '#ffffff', 3.4, 0.65),
};

// The fingers from the thumb on: where their roots are on the palm, how they lean, how long and wide
// they are, and who they are. `side` is where they hold their tool.
const crew = [
  { x: -44, y: 8, angle: -64, long: 84, wide: 46, tool: 'hammer', hat: 'helmet', tone: 'coral' },
  { x: -36, y: -42, angle: -20, long: 82, wide: 45, tool: 'brush', hat: 'paper', side: -1 },
  { x: 6, y: -52, angle: 4, long: 92, wide: 46, tool: 'wrench', hat: 'cap', tone: 'blue' },
  { x: 45, y: -36, angle: 29, long: 76, wide: 43, tool: 'saw', hat: 'helmet', tone: 'teal' },
];

/** The outline of the hand around the middle of its palm. `highs` tells how far up each finger is. */
function handOutline(k, highs) {
  const on = ({ x, y, angle }, right, up) => {
    const [dx, dy] = turned(right, -up, angle);
    return [x + dx, y + dy];
  };
  const p = ([x, y]) => k.d`${x} ${y}`;
  const fingers = crew.map((one, i) => {
    const [half, high] = [one.wide / 2, highs[i]];
    const [low, up] = [high + 1.3 * half, Math.min(high, 14)];
    const [end, next] = [on(one, half, up), crew[i + 1]];
    // Between two fingers the skin bows down to the palm.
    const web = next && on(next, -next.wide / 2, Math.min(highs[i + 1], 14));
    const dip = web && [0.46 * (end[0] + web[0]), 0.46 * (end[1] + web[1]) + (i ? 7 : 2)];
    return (
      `L${p(on(one, -half, high))}` +
      `C${p(on(one, -half, low))} ${p(on(one, half, low))} ${p(on(one, half, high))}L${p(end)}` +
      (web ? `Q${p(dip)} ${p(web)}` : '')
    );
  });
  const first = on(crew[0], -crew[0].wide / 2, Math.min(highs[0], 26));
  return `M-36 88C-44 66-58 60 ${p(first)}${fingers.join('')}C74 0 72 28 62 48C54 64 46 72 44 88Z`;
}

/**
 * What makes a finger a craftsman: his face, his hat and his tool. Its root is at 0 0, it points up and
 * is `high`. `grown` 0…1 lets him come out of it, `turn` and `push` move his tool.
 */
function craftsman(k, { hat, tone, tool, side = 1 }, options) {
  const { high, grown, turn = 0, push = 0, look = [0, 0], joy = 0, shut = 0 } = options;
  if (grown < 0.12) return '';
  const arm = k.d`M${side * 17} 14Q${side * 28} 18 ${side * 34} ${4 - push}`;
  const face =
    both((x) => k.oval(15.5 * x, -11, 5, 3.6, blush, 0.95)) +
    eye(k, -9.5, -21, 6, { look, joy, shut }) +
    eye(k, 9.5, -21, 6, { look, joy, shut }) +
    k.path('M-7-11Q0-8 7-11Q6-1 0-1Q-6-1-7-11Z', throat);
  return k.at(
    0,
    24 - high,
    k.at(side * 34, -push, tools[tool](k), { angle: turn, scale: 0.96 }) +
      k.line(arm, '#b8701c', 13) +
      k.at(-1, -1.5, k.line(arm, '#ffd34f', 9.5)) +
      face +
      k.at(0, -32, hats[hat](k, tone), { angle: -4 * side }),
    { scale: grown }
  );
}

// ---- śrubokręt: a screwdriver that dances ----

/**
 * What goes round with a thing that turns: `art` gets the place of each of `count` marks on its front,
 * from -1 on the left to 1 on the right, and how wide it looks there, 0…1.
 */
const aroundIt = (angle, count, art) =>
  range(count)
    .map((i) => {
      const turn = (angle + (360 * i) / count) * radians;
      return Math.cos(turn) > 0.04 ? art(Math.sin(turn), Math.cos(turn), i) : '';
    })
    .join('');

/**
 * A screwdriver that stands on the end of its blade at 0 0, 284 tall without its arms. `angle` is how far
 * it has turned: its face, its grooves and its arms go around with it. `elbow` and `hand` say how far out
 * and how high the arms are.
 */
function dancer(k, t, { angle, elbow, hand, joy, dizzy, look, wide, shut, happy, lift }) {
  const [cos, sin] = [Math.cos, Math.sin].map((f) => (from) => f((angle + from) * radians));
  // One sees its blade from the broad side and from the narrow one.
  const tip = 5 + 11 * Math.abs(cos(0));
  const handle =
    'M0-284C36-284 55-270 56-242C57-214 52-196 46-180C42-168 41-160 45-151C52-138 50-112 32-108H-32C-50-112-52-138-45-151C-41-160-42-168-46-180C-52-196-57-214-56-242C-55-270-36-284 0-284Z';
  // The face is on the smooth half of the handle, the grooves for the fingers are below it.
  const grooves = aroundIt(angle, 11, (x, near) =>
    k.line(k.d`M${44 * x} -174Q${38 * x} -158 ${42 * x} -142`, k.ink('coral'), 13 * near, 0.75)
  );
  // Every part of the face lies on the round handle and goes around with it.
  const part = (from, y, art) =>
    aroundIt(angle + from, 1, (x, near) => k.at(53 * x, y, art, { sx: near }));
  const swirl = k.at(
    0,
    0,
    k.line('M0 0C4-4 8 1 4 5.5C-1.5 11-11 5.5-8-3C-5.5-12 8-13.5 12-5', brown, 3.6),
    {
      angle: 1440 * t,
    }
  );
  const seen = (side) =>
    (dizzy > 0.5
      ? k.oval(0, 0, 14.5, 16, '#fffaf0') + swirl
      : eye(k, 0, 0, 14, { look, joy, wide, shut })) +
    k.line(
      k.d`M${-9 * side} ${-24 - lift}Q${2 * side} ${-29 - lift} ${11 * side} ${-23 - 0.6 * lift}`,
      brown,
      4.4
    );
  const mouth =
    dizzy > 0.5
      ? k.line('M-13 4q6.5-7 13 0t13 0', brown, 4.4)
      : happy > 0.4
        ? k.path(
            k.d`M-14-3Q0 3 14-3Q12 ${15 * happy} 0 ${15 * happy}Q-12 ${15 * happy}-14-3Z`,
            throat
          )
        : k.line('M-10 0Q0 8 10 0', brown, 4.4);
  const arm = (from) => {
    const at = ([out, up]) => k.d`${out * sin(from)} ${up}`;
    const art =
      limb(
        k,
        k.d`M${46 * sin(from)} -190` + `Q${at(elbow)} ${at(hand)}`,
        '#c8434f',
        '#8f2438',
        13
      ) + k.solid(k.disc(hand[0] * sin(from), hand[1], 14), 'paper', 4);
    return { art, before: cos(from) > -0.02 };
  };
  const arms = [arm(90), arm(-90)];
  const seenArms = (before) =>
    arms
      .filter((one) => one.before === before)
      .map(({ art }) => art)
      .join('');
  return (
    seenArms(false) +
    k.path(
      k.d`M-9-100V-30C-9-24 ${-tip} -22 ${-tip} -12V-2Q0 2 ${tip} -2V-12C${tip} -22 9-24 9-30V-100Z`,
      'steel'
    ) +
    k.path(k.d`M3-100V0Q${0.6 * tip} 0 ${tip} -2V-12C${tip} -22 9-24 9-30V-100Z`, '#7c8a9d', 0.6) +
    k.line('M-4-92V-30', '#ffffff', 4, 0.9) +
    k.solid(k.pill(0, -101, 46, 17, 6), 'steel', 4) +
    k.solid(handle, 'coral', 10) +
    k.clip(handle, grooves + k.path('M-70-300H70V-262Q0-248-70-262Z', 'gold')) +
    k.line('M-45-248C-46-240-46-232-45-224', '#fff1dc', 7, 0.8) +
    k.line('M-22-274C-31-271-38-267-42-261', '#ffffff', 5, 0.8) +
    both((side) => part(53 * side, -207, k.oval(0, 0, 10, 7, '#ffd0bd', 0.95))) +
    both((side) => part(26 * side, -227, seen(side))) +
    part(0, -201, mouth) +
    seenArms(true)
  );
}

/** An arrow around a shaft at 0 0, to the right as a screw turns. `front` is the half before the shaft. */
function turning(k, front, opacity) {
  const p = (from) => [62 * Math.sin(from * radians), 18 * Math.cos(from * radians)];
  const way = (from, to) => {
    const [[ax, ay], [bx, by]] = [p(from), p(to)];
    return k.d`M${ax} ${ay}A62 18 0 0 1 ${bx} ${by}`;
  };
  if (front) return k.line(way(90, -90), '#ffffff', 10, opacity);
  const [tx, ty] = p(-142);
  const barb = (side) => turned(-20, 0, -17 + 40 * side).map((v, i) => [tx, ty][i] + v);
  const [[ax, ay], [bx, by]] = [barb(-1), barb(1)];
  return k.line(
    way(128, 90) + way(-90, -142) + k.d`M${ax} ${ay}L${tx} ${ty}L${bx} ${by}`,
    '#ffffff',
    10,
    opacity
  );
}

/** A small screw in a board: 0 0 is where it goes in, `out` how far its head sticks out of the wood. */
function smallScrew(k, { out, angle }) {
  const top = -out;
  const thread = range(7)
    .map((i) => k.d`M-15 ${11 * i - 62}L15 ${11 * i - 68}`)
    .join('');
  const turn = angle * radians;
  return (
    k.clip(
      'M-60-300H60V0H15A15 4.5 0 0 1-15 0H-60Z',
      k.solid(k.d`M-11 ${top + 14}H11V60H-11Z`, 'steel', 4) +
        k.clip(
          k.d`M-40 ${top + 20}H40V60H-40Z`,
          k.line(thread, '#7c8a9d', 5) + k.at(0, -1.5, k.line(thread, '#eef2f4', 2.6))
        )
    ) +
    k.solid(
      k.d`M-32 ${top + 1}C-32 ${top + 10} -18 ${top + 13} -12 ${top + 24}H12C18 ${top + 13} 32 ${top + 10} 32 ${top + 1}Z`,
      'steel',
      5
    ) +
    k.oval(0, top, 32, 7.5, '#eef3f6') +
    k.line(
      k.d`M${-24 * Math.cos(turn)} ${top - 5 * Math.sin(turn)}L${24 * Math.cos(turn)} ${top + 5 * Math.sin(turn)}`,
      '#6d7a8f',
      5
    )
  );
}

/** A curl of wood that the screw has turned out, with its root at 0 0. It rolls up to the right. */
function curl(k, grown) {
  const way = 'M0 0C8-16 30-22 38-8C44 4 30 14 23 6C18-1 26-8 31-3';
  const art = k.line(way, '#b8703c', 9) + k.at(-1, -1.5, k.line(way, '#f4cb98', 6.4));
  return grown < 0.05 ? '' : k.at(0, 0, art, { scale: grown });
}

/** A thick board across the stage, its top from y - 14 to y + 14. */
const board = (k, y) =>
  k.path(k.d`M0 ${y - 14}H480V360H0Z`, 'wood') +
  k.path(k.d`M0 ${y - 14}H480V${y + 14}H0Z`, '#f3c48c') +
  k.line(
    k.d`M20 ${y - 5}H150M330 ${y - 6}H460M-10 ${y + 5}H96M300 ${y + 6}H400M430 ${y + 6}H490`,
    '#d99a5c',
    3,
    0.6
  ) +
  k.path(k.d`M0 ${y + 14}H480V${y + 20}H0Z`, '#ffe3b8', 0.55) +
  k.line(
    k.d`M-10 ${y + 32}C60 ${y + 26} 110 ${y + 42} 190 ${y + 34}S330 ${y + 28} 490 ${y + 38}M-10 ${y + 48}C90 ${y + 42} 150 ${y + 56} 260 ${y + 48}S420 ${y + 44} 490 ${y + 52}`,
    '#8a4a24',
    3,
    0.45
  );

// ---- żarówka: what is really in a light bulb ----

/** The glass of the bulb around 0 0, 236 tall. */
const glass =
  'M0-118C56-118 99-76 99-24C99 34 44 58 35 118H-35C-44 58-99 34-99-24C-99-76-56-118 0-118Z';

/**
 * A firefly on its perch at 0 0. `on` 0…1 is the light in its tail, `up` lifts the newspaper, `shut`
 * closes its eyes, `wide` opens them, `calm` lowers its lids, `nod` tips its head.
 */
function firefly(k, t, { on, up, shut, wide, calm, look, nod }) {
  const tail = 'M0-12C17-10 28 10 26 33C24 55 11 64 0 64C-11 64-24 55-26 33C-28 10-17-10 0-12Z';
  const [tip, top] = [30 + 2 * k.swing(t, 3), -100];
  const antennae = both(
    (side) => k.d`M${side * 9} -80C${side * 10} -96 ${side * 22} -104 ${side * tip} ${top}`
  );
  const wing = (side) =>
    k.at(side * 10, -36, k.path('M0 0C14-20 48-24 58-8C60 8 24 18 0 8Z', '#ffffff', 0.62), {
      sx: side,
      angle: side * (-12 + 3 * k.swing(t, 5)),
    });
  const leg = (side) =>
    k.line(k.d`M${side * 11} -2C${side * 27} 2 ${side * 27} 14 ${side * 27} 27`, '#4f3578', 7) +
    k.solid(k.pill(side * 30, 30, 19, 11, 5), 'coral', 2.5);
  const paper =
    k.solid('M-39-18L0-10V26L-39 18Z', 'paper', 2.5) +
    k.solid('M39-18L0-10V26L39 18Z', 'cream', 2.5) +
    k.line('M-32-10L-7-5', '#5d5578', 5, 0.85) +
    k.line('M-32 0L-7 5M-32 8L-16 11.5M7 5L18 3M7 13L32 8', '#8d86a8', 2.8, 0.8) +
    k.path('M7-6L32-11V-3L7 2Z', 'coral');
  const hold = k.lerp(7, -13, up);
  const face =
    both((side) => k.oval(23 * side, -54, 6.5, 4.8, blush, 0.95)) +
    both((side) =>
      eye(k, 12.5 * side, -64, 9, { look, shut, wide, lid: 0.28 * calm, skin: '#a184cf' })
    ) +
    (wide > 1.12 ? k.oval(0, -47.5, 3.6, 4.4, throat) : k.line('M-5-49Q0-45 5-49', brown, 3));
  return (
    both(wing) +
    k.oval(0, 34, 62, 62, 'glow', on) +
    k.path(tail, 'plum') +
    k.clip(
      tail,
      k.path('M-40 6Q0 18 40 6V80H-40Z', k.blend('#8a78b8', '#fffde8', on)) +
        k.line('M-30 22Q0 34 30 22M-28 41Q0 52 28 41', k.blend('#6a5a9a', '#ffd04a', on), 4.4)
    ) +
    k.line(tail, k.blend('#6a5a9a', '#ffc23a', on), 3) +
    both(leg) +
    k.solid('M0-46C18-46 22-30 20-14C18-4 8 0 0 0C-8 0-18-4-20-14C-22-30-18-46 0-46Z', 'plum', 5) +
    k.at(
      0,
      -40,
      k.at(
        0,
        40,
        k.line(antennae, '#4f3578', 5) +
          k.path(k.disc(-tip, top, 4.8) + k.disc(tip, top, 4.8), 'coral') +
          k.solid(
            'M0-90C22-90 34-76 33-61C32-46 18-38 0-38C-18-38-32-46-33-61C-34-76-22-90 0-90Z',
            'plum',
            6
          ) +
          face
      ),
      { angle: nod }
    ) +
    k.at(0, hold, paper, { sy: k.lerp(0.4, 1, up) }) +
    both((side) => k.solid(k.disc(39 * side, hold + 2, 6.5), 'plum', 2))
  );
}

/** A bulb in its socket around the middle of the glass. `on` 0…1 is its light, `art` lives in it. */
function bulb(k, on, art) {
  const lit =
    `<radialGradient id="${k.id('lit')}" cy=".6" r=".62"><stop stop-color="#fffff4"/>` +
    '<stop offset=".45" stop-color="#fff2ae"/><stop offset="1" stop-color="#ffc940"/></radialGradient>';
  const stem =
    k.path('M-17 118L-10 92H10L17 118Z', '#ffffff', 0.45) +
    k.line('M-7 94C-10 66-54 66-54 14V2M7 94C10 66 54 66 54 14V2', '#8d99ab', 4.4) +
    k.line('M-60 2H60', '#7f8b9c', 6.5) +
    k.line('M-59 0.5H59', '#eef2f4', 2.4);
  const thread = range(4).map((i) =>
    k.solid(k.pill(0, 124 + 10.5 * i, 76 - 2 * i, 13, 6), 'steel', 4)
  );
  return (
    lit +
    k.path(glass, '#a9b8ee', 0.3) +
    k.path(glass, 'lit', on) +
    stem +
    art +
    k.path(glass, '#2d3365', 0.3 * (1 - on)) +
    k.line(glass, k.blend('#8f9bd4', '#ffe9a8', on), 3, 0.7) +
    k.line('M-74-58C-62-84-42-98-18-102M-84-34V-26', '#ffffff', 9, k.lerp(0.5, 0.85, on)) +
    thread.join('') +
    // It stands on a little lamp, and its cable leaves the stage.
    k.line('M-60 205C-120 212-150 190-290 202', '#a8641a', 7) +
    k.line('M-60 203.6C-120 210.6-150 188.6-290 200.6', 'gold', 4.4) +
    k.solid(k.pill(0, 203, 156, 17, 8), 'gold', 5) +
    k.solid('M-42 160H42V188Q42 196 34 196H-34Q-42 196-42 188Z', 'gold', 7) +
    k.line('M-40 184H40', '#a8641a', 3.4, 0.55) +
    k.line('M-32 167V178', '#fff6d0', 6, 0.85)
  );
}

// ---- ładować: a phone that is thirsty ----

/** The place at u on a curve through four points, 0…1. */
const along = ([a, b, c, d], u) =>
  [0, 1].map(
    (i) =>
      (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i]
  );
const curved = (k, [a, b, c, d]) =>
  k.d`M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`;

/** A flash around 0 0, 2 high in units of r. */
const flash = (k, r, tone) =>
  k.path(
    k.soft(
      [
        [0.24 * r, -r],
        [-0.62 * r, 0.16 * r],
        [-0.06 * r, 0.16 * r],
        [-0.24 * r, r],
        [0.62 * r, -0.2 * r],
        [0.06 * r, -0.2 * r],
      ],
      0.12 * r
    ),
    tone
  );

/** Two sockets in the wall around 0 0. The lower one has a charger in it, whose cable starts at 0 88. */
function sockets(k) {
  const plate = k.pill(0, 0, 92, 158, 20);
  const hollow = (y) => k.inset(k.disc(0, y, 33), '#efd9b6', 7) + k.oval(0, y, 24, 24, '#f8e8cd');
  return (
    k.at(6, 9, k.path(plate, '#4a1533', 0.14)) +
    k.solid(plate, 'paper', 6) +
    hollow(-37) +
    k.path(k.disc(-10, -37, 5) + k.disc(10, -37, 5), 'navy') +
    k.solid(k.pill(0, -56, 5, 9, 2), 'steel', 1) +
    hollow(37) +
    k.at(3, 6, k.path(k.pill(0, 38, 46, 60, 13), '#4a1533', 0.18)) +
    k.solid(k.pill(0, 38, 46, 60, 13), 'navy', 6) +
    k.line('M-14 18V32', '#aab2dc', 4.5, 0.7) +
    k.at(1, 38, flash(k, 14, 'gold')) +
    k.solid(k.pill(0, 73, 18, 15, 5), 'steel', 3)
  );
}

/**
 * A phone with its feet at 0 0. It drinks power, `level` 0…1 is how much it has. `gulp` puffs up its
 * cheeks, `tired` 0…1 lowers its lids, `joy` lets it laugh, `slosh` -1…1 tips what is in its battery.
 */
function thirstyPhone(k, { level, gulp, tired, joy, slosh, look }) {
  const h = 246;
  const middle = -26 - h / 2;
  const power =
    level < 0.45
      ? k.blend('#e5483c', '#f8b93f', k.ramp(level, 0.12, 0.42))
      : k.blend('#f8b93f', '#4dbb6d', k.ramp(level, 0.45, 0.62));
  const [bw, bh] = [70, 92];
  const cell = k.pill(0, 0, bw - 14, bh - 14, 9);
  const surface = bh / 2 - 7 - (bh - 14) * level;
  const wave = 5 * slosh;
  const juice = k.d`M-60 ${surface + wave}Q-18 ${surface - 5 - wave} 0 ${surface}T60 ${surface - wave}V90H-60Z`;
  const gleam = k.d`M-22 ${bh / 2 - 16}V${Math.min(bh / 2 - 17, surface + 14)}`;
  const battery =
    k.path(k.pill(0, -bh / 2 - 5, 28, 14, 5), 'navy') +
    k.path(k.pill(0, 0, bw, bh, 16), 'navy') +
    k.path(cell, '#e9e4f2') +
    k.at(1, 0, flash(k, 24, '#bdb6da')) +
    k.clip(
      cell,
      k.clip(
        juice,
        k.path(cell, power) +
          k.line(gleam, '#ffffff', 6, 0.55) +
          k.at(1, 0, flash(k, 24, '#fffdf2'))
      )
    );
  const brow = (side) =>
    k.d`M${side * 43} ${-85 + 5 * tired - 4 * joy}Q${side * 29} ${-93 - 3 * tired - 5 * joy} ${side * 15} ${-86 - 6 * tired - 3 * joy}`;
  const cheek = 1 + 0.35 * gulp;
  const face =
    both((side) => k.oval(41 * side, -32, 13 * cheek, 9.5 * cheek, blush, 0.95)) +
    both((side) =>
      eye(k, 28 * side, -57, 15.5, {
        look,
        joy,
        shut: 0.75 * gulp,
        lid: 0.5 * tired,
        slant: 0.35 * side * tired,
        skin: '#bfc5e6',
      })
    ) +
    k.line(brow(-1) + brow(1), brown, 5.5);
  const leg = (side) =>
    k.line(k.d`M${side * 34} -34V-10`, 'navy', 15) +
    k.solid(
      k.d`M${side * 34 - 20} 0V-7Q${side * 34 - 18} -17 ${side * 34 - 2} -17Q${side * 34 + 20} -17 ${side * 34 + 22} 0Z`,
      'coral',
      3.5
    );
  const pane = k.blend('#c3c7e2', '#f4fbff', Math.min(1, 1.4 * level));
  return (
    k.shadow(2, 0, 84) +
    both(leg) +
    k.at(
      0,
      middle,
      k.path(k.pill(70, -58, 12, 38, 5), '#24284a') +
        k.solid(k.pill(0, 0, 144, h, 32), 'navy', 8) +
        k.inset(k.pill(0, 0, 122, h - 24, 21), pane, 5) +
        k.path(k.pill(0, -h / 2 + 20, 30, 7, 3.5), 'navy') +
        k.line(
          k.d`M-66 ${-h / 2 + 54}V${-h / 2 + 34}Q-64 ${-h / 2 + 12} -46 ${-h / 2 + 8}`,
          '#aab2dc',
          4.5,
          0.8
        ) +
        face +
        k.at(0, 57, battery)
    )
  );
}

/** The arm of the phone, from its side to what it holds, with a white glove. */
const gloved = (k, way, x, y) =>
  limb(k, way, '#5a618b', '#24284a', 13) +
  k.solid(k.disc(x, y, 13.5), 'paper', 4) +
  k.line(
    k.d`M${x - 6} ${y - 5}L${x + 7} ${y - 7}M${x - 6} ${y + 3}L${x + 8} ${y + 1}`,
    '#c9b0a0',
    2.6,
    0.8
  );

// ---- grzać: a heater and a mammoth in a block of ice ----

/** The heater with its foot at 0 0, turned to the left. `hot` 0…1 lets it glow. */
function heater(k, hot) {
  const wire = k.blend('#8d99ab', '#ffe9b0', 0.75 * hot);
  const dish = 'M0-92C34-92 58-50 58 0C58 50 34 92 0 92C-34 92-58 50-58 0C-58-50-34-92 0-92Z';
  const across = [-0.62, 0, 0.62].map((u) => {
    const half = 58 * Math.sqrt(1 - u * u);
    return k.d`M${-half} ${92 * u}H${half}`;
  });
  const grid = 'M0-92Q-70 0 0 92M0-92Q70 0 0 92' + across.join('');
  return (
    k.line('M20-10C60-4 80-16 130-8', '#8f2c32', 6) +
    k.shadow(6, 0, 72) +
    k.solid('M-58 0C-58-20-30-26 4-26C38-26 66-20 66 0Q66 5 58 5H-50Q-58 5-58 0Z', 'coral', 6) +
    k.line('M-36-14C-26-19-14-20-2-20', '#ffd2bd', 5, 0.8) +
    k.solid(k.pill(6, -44, 20, 54, 7), 'steel', 4) +
    k.at(
      6,
      -160,
      // The back of the dish bulges out to the right.
      k.solid('M0-100C66-104 92-52 92 0C92 52 66 104 0 100Z', 'coral', 9) +
        k.solid(
          'M0-102C40-102 68-56 68 0C68 56 40 102 0 102C-40 102-68 56-68 0C-68-56-40-102 0-102Z',
          'coral',
          7
        ) +
        k.path(dish, k.blend('#a8703c', '#ff9a3c', hot)) +
        k.path(dish, 'embers', hot) +
        k.line('M-6 0H26', k.blend('#7c8a9d', '#fff6c8', hot), 26) +
        k.line('M-12-9V9M-2-12V12M8-12V12M18-12V12', k.blend('#56607a', '#ff8a2b', hot), 5) +
        k.line(grid, wire, 4, 0.9) +
        k.line(dish, wire, 6) +
        k.line('M-52-62C-42-80-28-92-10-97', '#ffe3d6', 5, 0.8),
      { angle: 8 }
    )
  );
}

/**
 * The outline of a shaggy coat around 0 0. From a lock at the top `count` locks fall down on each side.
 * They stick out by `tuft`, and those at the bottom hang lower by `hang`.
 */
function shaggy(k, rx, ry, count, tuft, hang) {
  const at = (side, i, out) => {
    const a = ((0.35 + (i * (count - 0.35)) / count) / count - 0.5) * Math.PI;
    const down = Math.sin(a);
    return k.d`${side * (rx + out * tuft) * Math.cos(a)} ${(ry + out * tuft) * down + out * hang * Math.max(0, down)}`;
  };
  const right = range(count).map(
    (i) =>
      `Q${at(1, i + 0.4, 1.15)} ${at(1, i + 0.86, 1)}Q${at(1, i + 0.86, 0.3)} ${at(1, i + 1, 0)}`
  );
  const left = range(count).map(
    (i) =>
      `Q${at(-1, i + 0.86, 0.3)} ${at(-1, i + 0.86, 1)}Q${at(-1, i + 0.4, 1.15)} ${at(-1, i, 0)}`
  );
  const top = k.d`Q${-0.4 * tuft} ${-ry - 1.1 * tuft} ${0.8 * tuft} ${-ry - 1.4 * tuft}Q${0.5 * tuft} ${-ry - 0.6 * tuft} `;
  return `M${at(-1, 0, 0)}${top}${at(1, 0, 0)}${right.join('')}${left.reverse().join('')}Z`;
}

/** A trunk that begins at 0 0. It hangs down with a curl, or with `reach` 0…1 it stretches out to the right. */
function trunk(k, reach) {
  const steps = 12;
  const step = k.lerp(92, 156, reach) / steps;
  const bones = [];
  let [x, y] = [0, 0];
  for (let i = 0; i <= steps; i += 1) {
    const s = i / steps;
    const way = k.lerp(90 - 114 * k.ramp(s, 0.35, 1.1), 74 - 122 * s ** 0.7, reach) * radians;
    const half = k.lerp(20, 10, s ** 0.8);
    const [dx, dy] = [half * Math.sin(way), half * Math.cos(way)];
    bones.push({ x, y, left: [x + dx, y - dy], right: [x - dx, y + dy] });
    x += step * Math.cos(way);
    y += step * Math.sin(way);
  }
  const edge = [...bones.map((b) => b.left), ...bones.map((b) => b.right).reverse()];
  const middle = ([ax, ay], [bx, by]) => k.d`${(ax + bx) / 2} ${(ay + by) / 2}`;
  const round = edge.map((p, i) => k.d`Q${p[0]} ${p[1]} ` + middle(p, edge[(i + 1) % edge.length]));
  const tip = bones.at(-1);
  const folds = [3, 5, 7, 9].map(
    (i) =>
      k.d`M${bones[i].right[0]} ${bones[i].right[1]}Q${bones[i + 1].x} ${bones[i + 1].y} ${(bones[i].x + bones[i].left[0]) / 2} ${(bones[i].y + bones[i].left[1]) / 2}`
  );
  return (
    k.solid(`M${middle(edge.at(-1), edge[0])}${round.join('')}Z`, 'skin', 5) +
    k.line(folds.join(''), k.ink('skin'), 3, 0.45) +
    k.oval(tip.x, tip.y, 5.5, 4.5, '#6a3323', 0.8)
  );
}

/**
 * A mammoth baby with its feet at 0 0, 205 tall, that looks at us. `fluff` 0…1 turns its wet coat into
 * a ball, `reach` stretches its trunk out to the warmth, `joy` closes its eyes, `wide` opens them, and
 * `pale` 0…1 takes the colour from its cheeks.
 */
function mammoth(k, { fluff, reach, joy, wide, look, pale }) {
  const foot = (side) =>
    k.solid(k.pill(36 * side, -17, 50, 40, 15), 'skin', 5) +
    k.path(
      [-14, 0, 14]
        .map((x) => k.d`M${36 * side + x - 6} 2Q${36 * side + x} -13 ${36 * side + x + 6} 2Z`)
        .join(''),
      'ivory'
    );
  const ear = (side) =>
    k.at(
      k.lerp(54, 78, fluff) * side,
      -156,
      k.solid('M-10-14C6-26 32-18 36 4C39 26 22 40 8 32C-6 22-16-2-10-14Z', 'skin', [4 * side, 4]) +
        k.path('M0-6C10-12 24-8 26 6C27 18 18 26 10 22C2 14-6 2 0-6Z', '#8a4630', 0.45),
      { sx: side, angle: side * (10 - 16 * joy) }
    );
  const tusk = (side) =>
    k.at(
      21 * side,
      -106,
      k.solid(
        'M-9-4C-6 26 8 46 34 47C56 47 70 30 68 6C60 24 50 31 36 29C22 27 12 12 9-6Z',
        'ivory',
        [3 * side, 4]
      ) + k.line('M0 8C6 26 18 37 34 38', '#ffffff', 3.4, 0.9),
      { sx: side }
    );
  const mouth = 'M-27-108C-26-64 26-64 27-108Z';
  const [lift, spread] = [k.lerp(0, -8, fluff), k.lerp(1, 1.34, fluff)];
  return (
    k.at(
      0,
      k.lerp(-84, -91, fluff),
      k.solid(
        shaggy(
          k,
          k.lerp(68, 100, fluff),
          k.lerp(56, 74, fluff),
          10,
          k.lerp(8, 15, fluff),
          k.lerp(12, 0, fluff)
        ),
        'coat',
        10
      )
    ) +
    k.line(
      'M-50-66q5 14 1 28M-30-54q4 12 0 24M50-66q-5 14-1 28M30-54q-4 12 0 24',
      k.ink('coat'),
      4,
      0.5
    ) +
    k.path(k.pill(0, -20, 30, 34, 8), k.ink('coat')) +
    foot(-1) +
    foot(1) +
    k.at(
      0,
      -148,
      k.solid(
        shaggy(k, k.lerp(60, 98, fluff), k.lerp(48, 82, fluff), 9, k.lerp(8, 15, fluff), 4),
        'coat',
        9
      )
    ) +
    both(ear) +
    k.oval(0, -128, 48, 34, 'skin') +
    both((side) => k.oval(36 * side, -118, 10, 7, blush, 1 - pale)) +
    both((side) => eye(k, 25 * side, -138, 11, { look, joy, wide })) +
    (joy > 0.5 ? k.path(mouth, throat) + k.clip(mouth, k.oval(-3, -74, 14, 10, '#ff9a86')) : '') +
    both(tusk) +
    k.at(0, -126, trunk(k, reach)) +
    // The mop on its forehead.
    k.at(
      0,
      -162 + lift,
      k.solid(
        'M-52 6C-50-22-28-46 2-46C30-46 50-22 52 6C44 8 36 14 32 22C28 12 22 6 16 4C14 16 6 24-2 30C-4 18-10 10-16 6C-20 14-26 20-34 24C-36 14-42 8-52 6Z',
        'coat',
        5
      ) + k.line('M-20-26C-26-20-30-12-31-4M6-30C10-22 10-14 8-8', k.ink('coat'), 4, 0.5),
      { sx: spread, sy: k.lerp(1, 1.3, fluff) }
    )
  );
}

/** The ice around it, with 0 0 in the middle of its foot. `melt` 0…1 takes it away, first on the right. */
function iceBlock(k, melt) {
  if (melt > 0.985) return '';
  const left = k.lerp(-232, -8, melt ** 1.15);
  const right = k.lerp(-226, -4, melt ** 0.72);
  const middle = (left + right) / 2;
  const soft = 26 * Math.sin(Math.PI * melt);
  const [a, b] = [-104 - 6 * melt, 104 + 8 * melt];
  const [near, far] = [Math.min(16, 0.4 * (14 - left)), Math.min(24, 0.4 * (14 - right))];
  const way = k.d`M${a} 4V${left + near}Q${a} ${left} ${a + 18} ${left}Q${-46} ${left - 2 + 0.6 * soft} ${-12} ${middle - 6}T${b - 24} ${right}Q${b} ${right + 2} ${b} ${right + far}V4Q${b} 14 ${b - 12} 14H${a + 12}Q${a} 14 ${a} 4Z`;
  const high = -left;
  const block =
    k.at(0, 0, k.solid(way, 'ice', 12, '#5fa8dc'), { opacity: 0.66 }) +
    k.clip(
      way,
      k.path(
        k.d`M${a + 20} 20L${a + 70} ${left - 20}H${a + 108}L${a + 58} 20ZM${b - 62} 20L${b - 22} ${right - 60}H${b - 8}L${b - 48} 20Z`,
        '#ffffff',
        0.34
      )
    ) +
    k.line(way, '#f2fbff', 4, 0.85) +
    (high > 60
      ? k.line(
          k.d`M${a + 16} ${left + 52}V${left + 26}Q${a + 18} ${left + 14} ${a + 34} ${left + 13}`,
          '#ffffff',
          7,
          0.95
        )
      : '');
  // The last of it dissolves in the puddle.
  return k.at(0, 0, block, { opacity: 1 - k.ramp(melt, 0.84, 0.985) });
}

/** Warm air that comes from the heater at x y and goes to the left. */
const warmth = (k, t, x, y, hot) =>
  range(6)
    .map((i) => {
      const u = (3 * t + i / 6) % 1;
      const lane = (i % 3) - 1;
      return k.at(
        x - 34 - 104 * u,
        y + lane * (46 + 8 * u) + 8 * (i > 2),
        k.line('M-24 0q12-12 24 0t24 0', '#ff8a3c', 9),
        {
          opacity: 0.9 * hot * k.hold(u, 0.02, 0.2, 0.6, 1),
          scale: 0.7 + 0.35 * u,
          angle: -5 * lane,
        }
      );
    })
    .join('');

// ---- działać: a machine in the best of health ----

// Teeth of all wheels are this high above and below the circle where they meet.
const bite = 11;
/** The outline of a cog wheel around 0 0. `size` is the circle where it meets another wheel. */
function cogOutline(k, teeth, size, angle) {
  const step = 360 / teeth;
  const corners = range(teeth).flatMap((i) =>
    [
      [-0.29, 1 - bite],
      [-0.17, bite - 1],
      [0.17, bite - 1],
      [0.29, 1 - bite],
    ].map(([share, high]) => turned(0, -size - high, angle + step * (i + share)))
  );
  return k.soft(corners, 5);
}

/** A cog wheel around x y with its cap. `art` is on it. Its light and its shade do not turn with it. */
function cogWheel(k, x, y, { teeth, size, angle, tone, cap, art }) {
  const way = cogOutline(k, teeth, size, angle);
  const slot = [0, 60, 120].map((turn) => {
    const [dx, dy] = turned(0, -0.5 * cap, angle + turn);
    return k.d`M${-dx} ${-dy}L${dx} ${dy}`;
  });
  return k.at(
    x,
    y,
    k.at(5, 9, k.path(way, '#4a1533', 0.13)) +
      k.solid(way, tone, 7) +
      art +
      k.solid(k.disc(0, 0, cap), 'cream', 0.28 * cap) +
      k.line(slot.join(''), '#c9a06a', 0.17 * cap, 0.75)
  );
}

/** The angle at which a wheel fits between the teeth of another. `way` leads from the first to it. */
const meshed = (angle, teeth, others, way) =>
  way + 180 - (360 / others) * (0.5 - ((way - angle) * teeth) / 360);

/** The lamp that says that all is well, with the foot of its post at 0 0. `lit` is its glow. */
const allClear = (k, lit) =>
  k.shadow(0, 0, 40) +
  k.solid(k.pill(0, -4, 54, 14, 6), 'navy', 4) +
  k.solid(k.pill(0, -90, 13, 170, 5), 'navy', 4) +
  k.oval(0, -204, 84, 84, 'fine', lit) +
  k.solid(k.disc(0, -204, 37), 'navy', 5) +
  k.solid(k.disc(0, -204, 28.5), 'signal', 5) +
  k.line('M-17-214Q-13-222-5-224', '#ffffff', 5, 0.75) +
  k.line('M-12-203L-3-194L13-213', '#ffffff', 7.5);

/** The nightcap of a bird that is 100 tall, with 0 0 at its feet. Its end hangs down behind the head. */
const nightcap = (k) =>
  k.solid(
    'M34-80C36-104 14-118-6-112C-30-106-46-92-50-70C-38-82-28-86-18-84C0-86 18-86 34-80Z',
    'coral',
    4
  ) +
  k.line('M14-85L8-112M-8-85L-22-106', '#ffe3d6', 6) +
  k.line('M36-80C18-89-2-90-20-83', 'paper', 9) +
  k.solid(k.disc(-50, -65, 8), 'paper', 2.5);

// ---- zepsuć się: a toaster and its ghost ----

/** A steel spring from 0 0 to x y, with `turns` loops of the width r. */
function spring(k, x, y, turns, r) {
  const long = Math.hypot(x, y) || 1;
  const [ux, uy] = [x / long, y / long];
  const place = (u) => {
    const a = 2 * Math.PI * turns * u;
    const [to, off] = [long * u + 0.55 * r * (1 - Math.cos(a)), r * Math.sin(a)];
    return [ux * to - uy * off, uy * to + ux * off];
  };
  const count = turns * 8;
  const way = range(count).map((i) => {
    const [[ax, ay], [bx, by], [mx, my]] = [
      place(i / count),
      place((i + 1) / count),
      place((i + 0.5) / count),
    ];
    return k.d`${i ? '' : 'M' + k.n(ax) + ' ' + k.n(ay)}Q${2 * mx - (ax + bx) / 2} ${2 * my - (ay + by) / 2} ${bx} ${by}`;
  });
  return k.line(way.join(''), '#6d7a8f', 6.5) + k.at(-1, -1.4, k.line(way.join(''), '#eef2f4', 3));
}

const enamel =
  'M-106-4V-88C-106-124-86-140-54-140H54C86-140 106-124 106-88V-4Q106 6 96 6H-96Q-106 6-106-4Z';

/**
 * A toaster with its feet at 0 0, 156 tall. `dead` 0…1 crosses out its eyes and cracks it, `heat` lets it
 * glow, `fear` opens its eyes, `glad` lets it laugh, `lever` 0…1 is how far down its lever is. `art` is
 * what comes out of its slot, with 0 0 at the feet too.
 */
function toaster(k, { dead, heat, fear, glad, lever, look, art }) {
  const cross = (x) =>
    k.at(x, -84, k.line('M-11-11L11 11M11-11L-11 11', brown, 6.5), { scale: k.lerp(0.6, 1, dead) });
  const eyes =
    dead > 0.5
      ? cross(-36) + cross(36)
      : both((side) => eye(k, 36 * side, -84, 15, { look, joy: glad, wide: 1 + 0.2 * fear }));
  const mouth =
    dead > 0.5
      ? k.line('M-20-44Q-10-54 0-46T20-48', brown, 5.5) +
        k.solid('M4-47C10-50 18-50 20-47C22-36 18-28 12-28C6-28 3-36 4-47Z', '#ff8a80', 2.5)
      : fear > 0.4
        ? k.path('M-18-46Q-9-56 0-48T18-48Q20-36 0-36T-18-46Z', throat)
        : k.path('M-17-54Q0-46 17-54Q15-34 0-34Q-15-34-17-54Z', throat) +
          k.path('M-9-39Q0-46 9-39Q7-35 0-35Q-7-35-9-39Z', blush);
  const chrome = k.solid(k.pill(0, -139, 156, 21, 9), 'steel', 4);
  return (
    k.solid(k.pill(-72, -6, 40, 16, 7), 'navy', 3) +
    k.solid(k.pill(72, -6, 40, 16, 7), 'navy', 3) +
    k.at(
      0,
      -12,
      k.solid(enamel, 'lacquer', 11) +
        k.solid('M-106-24H106V-4Q106 6 96 6H-96Q-106 6-106-4Z', 'steel', 5) +
        k.line('M-92-86C-92-108-84-122-66-125', '#eafff8', 8, 0.85) +
        chrome +
        k.path(k.pill(0, -141, 126, 9, 4.5), k.blend('#24284a', '#ff8a3c', heat)) +
        // What comes out is behind the near edge of the slot.
        k.clip('M-400-500H400V-141H-400Z', k.at(0, 12, art)) +
        k.clip('M-90-138H90V-120H-90Z', chrome) +
        both((side) => k.oval(62 * side, -62, 12, 8.5, blush, 0.95 * (1 - 0.7 * dead))) +
        eyes +
        mouth +
        (dead > 0.05
          ? k.line('M70-128L58-108L74-98L62-78', '#24284a', 4.5, 0.85 * dead) +
            k.line('M58-108L46-104M74-98L86-92', '#24284a', 3.4, 0.7 * dead)
          : '') +
        k.path(k.pill(108, -72, 9, 74, 4), '#24284a') +
        (dead < 0.5 ? k.solid(k.pill(114, k.lerp(-98, -48, lever), 26, 17, 8), 'coral', 3.5) : '')
    )
  );
}

/** Its ghost, which rises out of the slot, around 0 0. `flap` -1…1 beats its wings. */
function ghost(k, t, { flap, look, wide = 1 }) {
  const veil =
    'M-52 34V-14C-52-36-42-44-24-44H24C42-44 52-36 52-14V34C46 42 38 42 34 34C28 26 22 26 17 34C12 42 5 42 0 34C-5 26-12 26-17 34C-22 42-28 42-34 34C-38 28-46 28-52 34Z';
  const wing = (side) =>
    k.at(
      48 * side,
      -6,
      k.solid(
        'M-4 6C6-24 34-40 58-36C62-28 58-22 52-20C54-12 48-6 40-5C40 2 32 8 24 7C16 14 4 14-4 6Z',
        '#ffffff',
        [3 * side, 4],
        '#8fa0dc'
      ) + k.line('M20-6C30-10 42-20 50-22M14 4C24 2 34-2 40-6', '#b9c5ec', 3, 0.8),
      { sx: side, angle: side * (-6 + 20 * flap) }
    );
  return (
    both(wing) +
    k.solid(veil, '#f6f8ff', 7, '#8fa0dc') +
    k.solid(k.pill(0, -44, 74, 11, 5), '#ffffff', 2.5, '#8fa0dc') +
    k.path(k.pill(0, -45, 58, 4.4, 2.2), '#9aa8dc') +
    k.at(
      0,
      -68 + 1.5 * k.swing(t, 6),
      '<ellipse rx="25" ry="7.5" fill="none" stroke="#e0982a" stroke-width="7"/>' +
        '<ellipse cy="-1" rx="25" ry="7.5" fill="none" stroke="#ffe08a" stroke-width="4"/>'
    ) +
    both((side) => k.oval(29 * side, 2, 6.5, 4.6, blush, 0.8)) +
    both((side) => eye(k, 16 * side, -10, 8, { look, wide, shut: wide > 1 ? 0 : 1 })) +
    (wide > 1 ? k.oval(0, 8, 4, 5, throat) : k.line('M-6 6Q0 12 6 6', brown, 3.2))
  );
}

/** A slice of toast around 0 0. `burnt` 0…1 turns it black. */
const toast = (k, burnt) =>
  k.solid(
    'M-28 28V-6C-40-14-36-32-20-32H20C36-32 40-14 28-6V28Q28 34 22 34H-22Q-28 34-28 28Z',
    k.blend('#c9813a', '#2b2230', burnt),
    4,
    k.blend('#7a4312', '#120c18', burnt)
  ) +
  k.path(
    'M-20 25V-9C-29-14-26-25-16-25H16C26-25 29-14 20-9V25Q20 27 18 27H-18Q-20 27-20 25Z',
    k.blend('#f6cd86', '#4a3a48', burnt)
  );

// ---- naprawić: a little plane and its propeller ----

/** A sticking plaster around 0 0, 104 long. */
const plaster = (k) =>
  k.at(2, 4, k.path(k.pill(0, 0, 104, 38, 19), '#4a1533', 0.2)) +
  k.solid(k.pill(0, 0, 104, 38, 19), 'band', 4) +
  k.path(k.pill(0, 0, 38, 37, 4), '#fff0dc', 0.75) +
  k.line(
    'M-9-8v.1M0-8v.1M9-8v.1M-9 1v.1M0 1v.1M9 1v.1M-9 10v.1M0 10v.1M9 10v.1M-34-7v.1M-34 5v.1M-42-1v.1M34-7v.1M34 5v.1M42-1v.1',
    '#b8704a',
    3.4,
    0.75
  );

/** The propeller around the nut that holds it, 136 px wide. `nut` is how far that nut has turned. */
function propeller(k, nut) {
  const blade = 'M2-11C18-16 36-21 52-18C64-15 70-6 67 3C64 13 52 16 40 13C28 11 16 10 2 11Z';
  const half = k.solid(blade, 'red', 4) + k.clip(blade, k.line('M50-26L56 24', '#fff3d6', 9));
  const corners = range(6).map((i) => turned(0, -21, 60 * i + nut));
  return (
    k.at(0, 0, half, { angle: 180 }) +
    half +
    k.solid(k.disc(0, 0, 24), 'red', 5) +
    k.solid(k.soft(corners, 4), 'gold', 5) +
    k.oval(0, 0, 9, 9, k.ink('gold'), 0.7) +
    k.oval(-1, -1, 6.5, 6.5, 'steel')
  );
}

/** The same propeller when it turns too fast to be seen. */
const whirl = (k, angle) =>
  k.oval(0, 0, 66, 66, '#fff6ea', 0.4) +
  k.at(
    0,
    0,
    k.line('M-58 0A58 58 0 0 1 0-58M58 0A58 58 0 0 1 0 58', '#e8503f', 13, 0.55) +
      k.line('M-38 0A38 38 0 0 1 0-38M38 0A38 38 0 0 1 0 38', '#fff6ea', 9, 0.6),
    { angle }
  ) +
  k.solid(k.disc(0, 0, 21), 'gold', 5) +
  k.oval(-6, -7, 5, 4, '#ffffff', 0.7);

/**
 * A plane from the front, around the middle of its round face. Its wheels stand 134 below, its nose is
 * at 0 22. `sad` 0…1 is how it feels, `art` is what sits on its nose.
 */
function plane(k, { look, wide, joy, shut, sad, gasp, flap, art }) {
  const wing = (side) => {
    const way = k.d`M${70 * side} 6C${110 * side} -4 ${150 * side} -16 ${174 * side} -20C${188 * side} -20 ${190 * side} -2 ${178 * side} 4C${150 * side} 16 ${112 * side} 32 ${70 * side} 40Z`;
    return k.at(
      70 * side,
      20,
      k.at(
        -70 * side,
        -20,
        k.solid(way, 'hull', 7) +
          k.clip(way, k.path(k.d`M${146 * side} -60H${220 * side}V60H${154 * side}Z`, 'red')) +
          k.line(k.d`M${92 * side} 4L${136 * side} -6`, '#ffffff', 5, 0.55)
      ),
      { angle: side * flap }
    );
  };
  const brow = (side) =>
    k.d`M${54 * side} ${-73 + 6 * sad - 3 * gasp}Q${38 * side} ${-83 - 2 * gasp} ${20 * side} ${-77 - 4 * sad - 5 * gasp}`;
  const mouth =
    gasp > 0.3
      ? k.path(
          k.d`M0 62C9 62 12 70 11 76C10 ${76 + 9 * gasp} -10 ${76 + 9 * gasp} -11 76C-12 70 -9 62 0 62Z`,
          throat
        )
      : sad > 0.45
        ? k.line(k.d`M-19 ${74 + 3 * sad}Q0 ${74 - 15 * sad} 19 ${74 + 3 * sad}`, brown, 5.5)
        : k.path('M-27 63Q0 70 27 63Q22 84 0 84Q-22 84-27 63Z', throat) +
          k.path('M-13 80Q0 71 13 80Q7 84 0 84Q-7 84-13 80Z', '#ff8f78');
  return (
    // Its tail, its cabin and its wheels are behind the face.
    k.solid('M-11-80L-8-140Q-7-150 0-150Q7-150 8-140L11-80Z', 'red', 4) +
    both((side) =>
      k.solid(
        k.d`M${40 * side} -78C${64 * side} -92 ${84 * side} -98 ${98 * side} -98C${110 * side} -98 ${110 * side} -84 ${100 * side} -78C${88 * side} -70 ${72 * side} -58 ${56 * side} -50Z`,
        'red',
        4
      )
    ) +
    both(
      (side) =>
        k.line(k.d`M${46 * side} 70L${58 * side} 112`, '#7c8a9d', 11) +
        k.solid(k.pill(59 * side, 112, 26, 44, 12), '#55506e', 5) +
        k.solid(k.pill(59 * side, 111, 11, 18, 5), 'steel', 2)
    ) +
    wing(-1) +
    wing(1) +
    k.at(-132, 3, plaster(k), { angle: -48 - flap, scale: 0.56 }) +
    k.at(-132, 3, plaster(k), { angle: 32 - flap, scale: 0.56 }) +
    k.solid('M-46-66C-46-108-24-122 0-122C24-122 46-108 46-66Z', 'pane', 6) +
    k.line('M-30-92C-26-104-18-110-8-112', '#ffffff', 6, 0.9) +
    k.solid(
      'M0-92C56-92 96-52 96 0C96 54 56 92 0 92C-56 92-96 54-96 0C-96-52-56-92 0-92Z',
      'hull',
      11
    ) +
    k.line('M-78-26C-72-46-60-62-44-72', '#ffffff', 8, 0.75) +
    k.oval(0, 48, 61, 40, 'snout') +
    k.oval(0, 22, 15, 15, '#7b4a3a') +
    k.solid(k.disc(0, 22, 8), 'steel', 2) +
    art +
    both((side) => k.oval(70 * side, 6, 13, 9, blush, 0.95)) +
    both((side) => eye(k, 34 * side, -42, 19, { look, wide, joy, shut })) +
    k.line(brow(-1) + brow(1), brown, 6) +
    mouth
  );
}

// ---- stukać: a koala below, a centipede above, and the ceiling between them ----

/** A layer of the ceiling from `top` to `bottom`. It bulges by `up` around x. */
function layer(k, top, bottom, x, up) {
  const edge = (y, side) =>
    k.d`${x - 90 * side} ${y}C${x - 42 * side} ${y} ${x - 36 * side} ${y - up} ${x} ${y - up}S${x + 42 * side} ${y} ${x + 90 * side} ${y}`;
  return `M-12 ${k.n(top)}L${edge(top, 1)}H492V${k.n(bottom)}L${edge(bottom, -1)}H-12Z`;
}

/** The place at 0 0 where something hits the ceiling from below: half a star. */
function impact(k, r, tone) {
  const points = range(11).map((i) => {
    const [a, far] = [(180 - 18 * i) * radians, i % 2 ? r : 0.5 * r];
    return k.d`${far * Math.cos(a)} ${far * Math.sin(a)}`;
  });
  return k.path(`M${points.join('L')}Z`, tone);
}

/** A broom with the end of its stick at 0 0. The brush is below. */
const broom = (k) =>
  k.solid(k.pill(0, 54, 12, 108, 6), 'wood', 3.5) +
  k.solid(
    'M-15 104C-20 120-32 138-37 156C-25 162-12 158 0 161C12 158 25 162 37 156C32 138 20 120 15 104Z',
    'gold',
    6
  ) +
  k.line('M-12 126L-19 151M0 124V152M12 126L19 151', k.ink('gold'), 4, 0.6) +
  k.solid(k.pill(0, 106, 38, 17, 7), 'coral', 4);

/** A row of clogs with their heels at the given points, toes to the right. */
function clogs(k, points, tone, deep) {
  const row = (art) => points.map(([x, y]) => art(x, y)).join('');
  return (
    k.path(
      row(
        (x, y) =>
          k.d`M${x - 9} ${y}C${x - 12} ${y - 9} ${x - 10} ${y - 16} ${x - 3} ${y - 16}C${x + 3} ${y - 16} ${x + 4} ${y - 11} ${x + 9} ${y - 10}C${x + 14} ${y - 9} ${x + 19} ${y - 13} ${x + 21} ${y - 9}C${x + 22} ${y - 3} ${x + 18} ${y} ${x + 14} ${y}Z`
      ),
      tone
    ) +
    k.line(
      row((x, y) => k.d`M${x - 8} ${y - 1.5}H${x + 14}`),
      deep,
      4
    ) +
    k.line(
      row((x, y) => k.d`M${x + 7} ${y - 7}H${x + 12}`),
      '#ffffff',
      2.4,
      0.6
    )
  );
}

/**
 * The head of the centipede around 0 0. `joy` closes its eyes, `wide` opens them, `sway` moves its
 * feelers, `wonder` 0…1 rounds its mouth, and `high` 0…1 is how far it has flown up.
 */
function centipedeHead(k, { joy, wide, look, sway, wonder, high }) {
  // The feelers lie down when the head flies up.
  const [out, up] = [k.lerp(23, 46, high), k.lerp(-46, -20, high)];
  const feeler = (side) =>
    k.line(
      k.d`M${k.lerp(11, 20, high) * side} -28Q${k.lerp(13, 36, high) * side + sway} ${k.lerp(-41, -36, high)} ${(out - 1) * side + 1.6 * sway} ${up + 2}`,
      '#2b5fa8',
      4.5
    ) + k.solid(k.disc(out * side + 1.7 * sway, up, 7), 'coral', 2.5);
  const mouth = 'M-13 10Q0 14 13 10C13 24 6 29 0 29C-6 29-13 24-13 10Z';
  return (
    both(feeler) +
    k.solid(k.disc(0, 0, 34), 'beads', 7) +
    k.line('M-21-17Q-15-26-5-28', '#ffffff', 5, 0.6) +
    both((side) => k.oval(23 * side, 8, 7, 5, blush, 0.95)) +
    both((side) => eye(k, 13 * side, -5, 9.5, { look, joy, wide })) +
    (wonder > 0.5
      ? k.oval(0, 17, 5, 6.5, throat)
      : k.path(mouth, throat) + k.clip(mouth, k.oval(0, 29, 9, 7, '#ff9a86')))
  );
}

/**
 * A koala in pyjamas that stands at 0 0, 168 tall. `rage` 0…1 lowers its brows and reddens its face,
 * `tired` lowers its lids, `calm` lets it smile, `ouch` squeezes its eyes, `dust` 0…1 powders its head.
 */
function koala(k, { rage, tired, calm, ouch, wide, look, nod, dust }) {
  const ear = (side) =>
    k.at(
      55 * side,
      -138,
      k.solid(k.scallop(0, 0, 30, 11), 'hide', [4 * side, 6]) +
        k.path(k.scallop(1, 3, 17, 9), '#f4d9e0', 0.95),
      { sx: side, angle: side * (6 * rage - 4 * calm) }
    );
  const foot = (side) =>
    k.solid(
      k.d`M${side * 25 - 24} -3C${side * 25 - 25} -16 ${side * 25 - 12} -20 ${side * 25} -20C${side * 25 + 14} -20 ${side * 25 + 25} -15 ${side * 25 + 24} -3Q${side * 25 + 22} 2 ${side * 25} 2Q${side * 25 - 22} 2 ${side * 25 - 24} -3Z`,
      'hide',
      4
    );
  const shirt = 'M-34-74C-46-60-52-34-50-12Q-26-4 0-4Q26-4 50-12C52-34 46-60 34-74Z';
  const brow = (side) =>
    k.line(
      k.d`M${side * 40} ${-133 - 7 * rage + 2 * calm}Q${side * 28} ${-136 - 2 * rage - 5 * calm} ${side * 15} ${-131 + 5 * rage}`,
      '#3b3650',
      7
    );
  const mask =
    'M-60-140C-40-158 40-158 60-140C58-126 46-119 32-120C18-121 10-130 0-130C-10-130-18-121-32-120C-46-119-58-126-60-140Z';
  const mouth =
    calm > 0.5
      ? k.line('M-13-79Q0-68 13-79', brown, 4.5)
      : k.line(k.d`M${-12 - 2 * rage} -73Q0 ${-82 - 4 * rage} ${12 + 2 * rage} -73`, brown, 4.5);
  const eyes =
    ouch > 0.5
      ? k.line('M-36-122L-20-113L-36-104M36-122L20-113L36-104', brown, 5)
      : both((side) =>
          eye(k, 27 * side, -113, 11.5, {
            look,
            joy: calm,
            wide,
            lid: 0.42 * tired,
            slant: 0.4 * side * tired,
            skin: '#a9a3bd',
          })
        ) +
        k.line(
          both((side) => k.d`M${side * 18} -100Q${side * 27} -94 ${side * 36} -100`),
          '#7b7394',
          3.4,
          0.75 * tired
        );
  const head =
    both(ear) +
    k.solid(
      'M0-160C36-160 62-138 62-110C62-82 40-62 0-62C-40-62-62-82-62-110C-62-138-36-160 0-160Z',
      'hide',
      9
    ) +
    k.path('M-30-76C-24-88 24-88 30-76C24-66 12-63 0-63C-12-63-24-66-30-76Z', '#f3eef6', 0.9) +
    k.clip(
      'M0-160C36-160 62-138 62-110C62-82 40-62 0-62C-40-62-62-82-62-110C-62-138-36-160 0-160Z',
      k.oval(0, -108, 62, 50, '#f0604a', 0.3 * rage)
    ) +
    both((side) => k.oval(42 * side, -93, 10, 7, blush, 0.85)) +
    eyes +
    both(brow) +
    mouth +
    k.solid(
      'M0-122C9-122 14-113 14-101C14-90 9-84 0-84C-9-84-14-90-14-101C-14-113-9-122 0-122Z',
      '#3f3a52',
      3
    ) +
    k.oval(-4, -112, 3.6, 5.5, '#ffffff', 0.55) +
    k.at(
      0,
      -13 - 5 * rage,
      k.solid(mask, 'plum', 5) +
        k.line(
          'M-43-137Q-32-128-21-137M21-137Q32-128 43-137M-38-131L-41-126M-26-131L-23-126M38-131L41-126M26-131L23-126',
          '#f3e6ff',
          3.4
        )
    ) +
    (dust > 0.02
      ? k.at(
          0,
          -170,
          k.solid(
            'M-40 14C-46 4-34-6-24-4C-18-14 0-16 8-8C18-14 34-8 34 2C44 4 44 16 34 16C20 12 6 18-6 14C-18 20-32 20-40 14Z',
            'paper',
            4
          ),
          { scale: dust }
        )
      : '');
  return (
    both(foot) +
    k.solid(shirt, 'cream', 8) +
    k.clip(
      shirt,
      k.line(
        'M-38-80Q-44-40-38 4M-19-80Q-22-40-19 4M19-80Q22-40 19 4M38-80Q44-40 38 4',
        'coral',
        6,
        0.75
      )
    ) +
    k.path(k.disc(0, -50, 3.6) + k.disc(0, -28, 3.6), 'coral') +
    k.at(0, -70, k.at(0, 70, head), { angle: nod })
  );
}

export const pictures = {
  // A walrus is born a plumber: he has the moustache, and he does not mind the water. He pulls three
  // times, and with every pull the fountain gets smaller. But the last word has the pipe.
  hydraulik: {
    ms: 6500,
    still: 0.3,
    draw(t, k) {
      const [nx, ny] = [92, 226];
      const [wx, wy] = [324, 308];
      const bursts = 0.94;
      const angle = track(k, t, [
        [0.1, -15],
        [0.13, -18],
        [0.18, -3],
        [0.27, -3],
        [0.3, -7],
        [0.35, 9],
        [0.44, 9],
        [0.47, 5],
        [0.53, 22],
        [bursts, 22],
        [0.975, -15],
      ]);
      const force = track(k, t, [
        [0.13, 1],
        [0.18, 0.62],
        [0.3, 0.62],
        [0.35, 0.27],
        [0.47, 0.27],
        [0.53, 0],
        [bursts, 0],
        [0.975, 1.1],
        [1, 1],
      ]);
      const pulls = [0.13, 0.3, 0.47].reduce(
        (sum, at) => sum + k.hold(t, at - 0.04, at - 0.01, at + 0.05, at + 0.08),
        0
      );
      const grip = (r) => {
        const [x, y] = turned(r, 0, angle);
        return [nx + x, ny + y];
      };
      // Done. One flipper goes to his cap, around the outside, so that it never hides his face.
      const salute = k.hold(t, 0.6, 0.69, 0.84, 0.91);
      const between = (a, b, c) =>
        (1 - salute) ** 2 * a + 2 * salute * (1 - salute) * b + salute ** 2 * c;
      const [ax, ay] = grip(120);
      const [gx, gy] = grip(165);
      const [bx, by] = [between(gx, 470, 408), between(gy, 280, 102)];
      const [ex, ey] = [k.lerp(378, 462, salute), k.lerp(270, 186, salute)];
      const pleased = k.hold(t, 0.63, 0.67, 0.86, 0.9);
      const startled = k.hold(t, bursts - 0.01, bursts + 0.01, 0.97, 0.995);
      const [hide, dark] = ['#c98f76', '#935646'];
      const [sag, falls] = [k.ramp(t, 0.55, 0.66), k.span(t, 0.66, 0.7)];
      const plop = k.span(t, 0.7, 0.8);
      return (
        k.backdrop('butter') +
        k.gradient('copper', ['#ffc795', '#dd8446', '#a9562a']) +
        k.gradient('tube', ['#e79a5c', '#f7b67c', '#c96f38', '#9c4c25'], 'x2="1" y2="0"') +
        k.gradient('hide', ['#eabfa6', '#c98f76', '#9d6251']) +
        k.gradient('whiskers', ['#9a5a34', '#74401f', '#4f2712']) +
        k.gradient('ivory', ['#fffdf4', '#fff3da', '#e8cf9f']) +
        k.gradient('water', ['#8fd0fa', '#4fa3e8']) +
        flood(k, t, 296, '#7cc3f2', 0.9, 0.5) +
        k.at(
          nx + 1.5 * k.shake(t, bursts, 1, 5),
          ny,
          copperPipe(k, angle) + fountain(k, t, force, 80, 170)
        ) +
        (sag > 0 && falls < 1
          ? k.at(nx, ny + 40 + 10 * sag + 40 * falls * falls, drop(k), { scale: sag })
          : '') +
        (plop > 0 && plop < 1
          ? k.oval(nx, ny + 84, 40 * plop, 8 * plop, '#e9f7ff', 0.8 * (1 - plop))
          : '') +
        k.at(
          wx,
          wy,
          walrus(k, {
            effort: pulls,
            joy: pleased,
            puff: pleased * (1 + 0.25 * k.swing(t, 14)),
            wide: 1 + 0.25 * startled,
            look: [-0.8, 0.4],
            nod: -4 * pulls + 5 * pleased - 4 * startled,
          }),
          { scale: 0.94 }
        ) +
        k.at(nx, ny, spanner(k), { angle }) +
        limb(k, k.d`M250 214C236 246 212 240 ${ax} ${ay}`, hide, dark, 44) +
        k.at(ax, ay, fist(k), { angle }) +
        limb(
          k,
          k.d`M394 216C${ex} ${ey} ${k.lerp(312, 440, salute)} ${k.lerp(270, 140, salute)} ${bx} ${by}`,
          hide,
          dark,
          46
        ) +
        k.at(bx, by, fist(k), { angle: k.lerp(angle, -38, salute) }) +
        flood(k, t, 312, 'blue', 0.8)
      );
    },
  },

  // In Polish, a handyman is a golden little hand. Here is why: every finger is a craftsman.
  'złota rączka': {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const all = 0.42;
      const out = crew.map((_, i) => {
        const up = k.pop(t, 0.07 + 0.075 * i, 0.17 + 0.075 * i);
        return Math.min(1.09, up) * (1 - k.ramp(t, 0.895 - 0.02 * i, 0.965 - 0.02 * i));
      });
      // When they are complete they cheer, and later once more.
      const cheer = k.beat(t, all, all + 0.07) + 0.7 * k.beat(t, 0.76, 0.83);
      const glad =
        k.hold(t, all, all + 0.02, all + 0.08, all + 0.1) + k.hold(t, 0.75, 0.77, 0.84, 0.86);
      const highs = crew.map((one, i) => k.lerp(5, one.long + 7 * cheer, out[i]));
      const open = out.reduce((sum, v) => sum + v, 0) / 4;
      const [px, py] = [232, 276 - 28 * Math.min(1, open) - 5 * cheer];

      const busy = k.hold(t, all + 0.08, all + 0.12, 0.72, 0.76);
      const knock = [0, 1, 2, 3].reduce((sum, i) => {
        const at = 0.56 + 0.045 * i;
        return sum + k.beat(t, at - 0.02, at + 0.02);
      }, 0);
      const doing = [
        { turn: -12 + 34 * knock, look: [0.5, -0.5] },
        { turn: -6 + 13 * busy * k.swing(t, 14), look: [-0.8, 0.2] },
        { turn: 8 + 20 * busy * k.swing(t, 9), look: [0.8, 0] },
        { turn: 4, push: 9 * busy * k.swing(t, 18), look: [0.7, 0.2] },
      ];
      const blink = k.beat(t, 0.5, 0.525) + k.beat(t, 0.68, 0.705);
      const men = crew.map((one, i) =>
        k.at(
          one.x,
          one.y,
          craftsman(k, one, {
            high: highs[i],
            grown: k.ramp(out[i], 0.25, 0.95) * Math.max(1, out[i]),
            joy: glad,
            shut: i % 2 ? blink : 0,
            ...doing[i],
          }),
          { angle: one.angle }
        )
      );
      const gleams = crew.map((one, i) =>
        k.at(
          one.x,
          one.y,
          k.line(k.d`M${9 - one.wide / 2} 8V${Math.min(4, 42 - highs[i])}`, '#fffbe6', 6, 0.85),
          { angle: one.angle }
        )
      );
      const sparkles = [
        [-92, -118, 13],
        [-18, -196, 12],
        [92, -176, 15],
        [138, -46, 12],
        [-150, 20, 11],
      ].map(([x, y, r], i) => {
        const lit =
          k.beat(t, all + 0.02 * i, all + 0.12 + 0.02 * i) +
          k.beat(t, 0.6 + 0.04 * i, 0.72 + 0.04 * i);
        return k.sparkle(px + x, py + y, r * lit, '#fff6c8');
      });
      // Light runs over the gold: over the fist before it opens, and over the hand when it is complete.
      const outline = handOutline(k, highs);
      const sheen = t < 0.3 ? k.span(t, 0, 0.09) : k.span(t, all, all + 0.13);
      const band = k.lerp(-210, 190, sheen);
      const light = k.d`M${band} 110L${band + 90}-210H${band + 128}L${band + 38} 110ZM${band + 54} 110L${band + 144}-210H${band + 156}L${band + 66} 110Z`;
      return (
        k.backdrop('lilac') +
        k.gradient('gilt', ['#fff6bf', '#ffd95a', '#f7b733', '#dc8b20']) +
        k.halo('shine', '#fff1b0', 0.9) +
        k.oval(px + 10, py - 40, 230, 210, 'shine', 0.35 + 0.65 * Math.min(1, open)) +
        k.burst(px + 12, py - 40, 150, k.span(t, all - 0.01, all + 0.14), {
          count: 11,
          width: 9,
          from: -0.3,
          to: 0.32,
        }) +
        k.at(
          px,
          py,
          k.solid('M-40 88H48L56 200H-50Z', 'navy', 8) +
            k.solid(outline, 'gilt', 7, '#b8641a') +
            k.clip(outline, k.path(light, '#fffdf0', 0.6)) +
            k.line(
              'M-42 26C-24 16-8 24-10 48C-11 58-16 66-20 74M-22-14C2-24 30-22 54-10M-2 12C14 2 36 0 58 6',
              '#b8701c',
              4,
              0.4
            ) +
            gleams.join('') +
            men.join('') +
            k.solid(k.pill(4, 86, 108, 28, 12), 'navy', 6)
        ) +
        sparkles.join('')
      );
    },
  },

  // It is born to turn. Four pirouettes to the right, and the screw is in the wood, but the stars go
  // round. So it takes four to the left.
  śrubokręt: {
    ms: 6500,
    still: 0.349,
    draw(t, k) {
      const [x, y] = [240, 326];
      const [from, to, again, end] = [0.12, 0.46, 0.65, 0.91];
      const right = k.ramp(t, from, to);
      const left = k.ramp(t, again, end);
      const windup = 40 * k.hold(t, 0.07, 0.115, from, from + 0.04);
      const unwind = 40 * k.hold(t, 0.6, 0.645, again, again + 0.04);
      const angle = windup - unwind - 1440 * right + 1440 * left;
      const out = 52 - 40 * right + 40 * left;

      const dizzy = k.hold(t, to - 0.005, to + 0.01, 0.6, 0.615);
      const reel = dizzy * (6 * k.swing(t, 8) + 2 * k.swing(t, 13));
      const bows = k.hold(t, 0.905, 0.935, 0.96, 0.995);
      // The arms are at its sides, in a ring over its head, or stretched out.
      const ring = Math.max(
        k.hold(t, 0.06, 0.11, to - 0.02, to + 0.02),
        k.hold(t, 0.595, 0.64, 0.905, 0.94)
      );
      const wide = Math.max(k.hold(t, to - 0.01, to + 0.025, 0.59, 0.625), bows);
      const waves = 16 * dizzy * k.swing(t, 11);
      const pose = (rest, up, side) => k.lerp(k.lerp(rest, side, wide), up, ring);
      const elbow = [pose(94, 124, 88), pose(-176, -262, -200 + waves)];
      // The hands go around the head and not across the face.
      const [far, high] = [pose(89, 94, 128), pose(-46, 82, 4 + 0.5 * waves) * radians];
      const hand = [far * Math.cos(high), -210 - far * Math.sin(high)];

      const speed = Math.max(
        k.hold(t, from + 0.03, from + 0.09, to - 0.1, to - 0.03),
        k.hold(t, again + 0.02, again + 0.07, end - 0.09, end - 0.03)
      );
      const grown = k.ramp(t, from + 0.04, to) * (1 - k.ramp(t, again + 0.02, end - 0.02));
      const foot = y - out;
      const size = 0.83;
      const orbit = range(4).map((i) => {
        const turn = 2 * Math.PI * (4 * t + i / 4);
        return {
          before: Math.cos(turn) > 0,
          art: k.at(
            x + 6 * reel + 78 * Math.sin(turn),
            foot - 244 + 15 * Math.cos(turn),
            k.star(0, 0, 13),
            {
              scale: dizzy * (1 + 0.2 * Math.cos(turn)),
            }
          ),
        };
      });
      const stars = (before) =>
        orbit
          .filter((one) => one.before === before)
          .map(({ art }) => art)
          .join('');
      const arrow = (before) =>
        k.at(x, foot - 46, turning(k, before, 0.95 * speed), { sx: t > 0.55 ? -1 : 1 });
      return (
        k.backdrop('mint', { ground: 0 }) +
        board(k, y) +
        k.oval(x + 6, y + 5, 46, 7, 'shade', 0.8) +
        k.oval(x, y, 16, 5, '#6e3819') +
        stars(false) +
        k.at(x, y, smallScrew(k, { out, angle })) +
        arrow(false) +
        k.at(
          x,
          foot + 1,
          dancer(k, t, {
            angle,
            elbow,
            hand,
            dizzy,
            joy: Math.max(ring * (t < 0.55 ? 1 : 0) * k.ramp(t, 0.1, 0.12), bows),
            look: [0, t > 0.55 && t < 0.66 ? -0.8 : 0],
            wide: 1 + 0.12 * k.hold(t, 0.6, 0.61, 0.65, 0.67),
            shut: k.beat(t, 0.025, 0.05),
            happy: Math.max(ring, bows),
            lift: 5 * Math.max(ring, dizzy),
          }),
          { scale: size, angle: reel - 9 * bows, sy: 1 - 0.05 * bows }
        ) +
        arrow(true) +
        k.at(x + 12 + 20 * grown, y + 5, curl(k, grown)) +
        k.at(x - 12 - 20 * grown, y + 5, curl(k, 0.9 * grown), { sx: -1 }) +
        stars(true)
      );
    },
  },

  // At last we see how it works. Somebody pulls the string, and a firefly has to put its light on. Well,
  // then it can read its newspaper.
  żarówka: {
    ms: 6500,
    still: 0.55,
    draw(t, k) {
      const [click, off] = [0.15, 0.9];
      const lit = Math.min(1.05, k.pop(t, 0.22, 0.3)) * (1 - k.ramp(t, off, off + 0.03));
      const on = Math.max(0, Math.min(1, lit));
      const [x, y] = [226, 140];
      const pull =
        k.hold(t, click - 0.02, click, click + 0.03, click + 0.05) +
        k.hold(t, off - 0.02, off, off + 0.02, off + 0.04);
      const loose =
        8 *
        (k.shake(t, click + 0.05, click + 0.2, 3) * (t > click + 0.05) +
          k.shake(t, off + 0.04, 1, 2) * (t > off + 0.04));
      const here =
        k.hold(t, 0.05, click - 0.04, click + 0.045, click + 0.1) +
        k.hold(t, off - 0.1, off - 0.04, off + 0.035, off + 0.085);
      const [sx, sy] = [410, 150 + 26 * pull];
      const startled = k.hold(t, click, click + 0.02, 0.24, 0.29);
      const awake = k.hold(t, click, click + 0.015, off + 0.045, off + 0.075);
      const reads = k.hold(t, 0.31, 0.38, off, off + 0.05);
      // Its eyes go along the lines.
      const line = (12 * t) % 1;
      const gaze = reads * k.lerp(-0.9, 0.9, line < 0.86 ? line / 0.86 : (1 - line) / 0.14);
      const rays = range(9).map((i) => {
        const turn = (-0.36 + 0.09 * i) * 2 * Math.PI;
        const far = 134 + 12 * lit + 3 * k.swing(t, 4, 0.31 * i);
        const p = (r) => k.d`${x + r * Math.sin(turn)} ${y - 18 - r * Math.cos(turn)}`;
        return `M${p(122)}L${p(far)}`;
      });
      return (
        k.backdrop('night', { to: 'dusk', by: 0.12 * on }) +
        k.path('M0 0H480V360H0Z', '#7a3f9a', 0.32 * on) +
        k.halo('light', '#ffb347', 0.85) +
        k.oval(x, y - 6, 240, 228, 'light', 0.55 * on) +
        k.oval(x, 340, 220, 30, 'light', 0.75 * on) +
        (lit > 0.05 ? k.line(rays.join(''), '#ffe48f', 9, on) : '') +
        k.shadow(x, 351, 92) +
        k.at(
          x,
          y,
          bulb(
            k,
            on,
            firefly(k, t, {
              on,
              up: reads,
              shut: 1 - awake,
              wide: 1 + 0.3 * startled,
              calm: reads,
              look: [Math.max(gaze, startled), 0.8 * reads],
              nod: 4 * reads * k.swing(t, 1, 0.3) + 7 * (1 - awake),
            })
          )
        ) +
        (awake < 1
          ? k.at(0, 0, k.zzz(x + 34, y - 62, 2 * t, { size: 15, tone: '#cdbdf3' }), {
              opacity: 1 - awake,
            })
          : '') +
        k.line(
          k.d`M${sx} -10Q${sx + loose} ${sy / 2} ${sx + 1.6 * loose} ${sy - 12}`,
          '#ffeed0',
          5
        ) +
        k.at(sx + 1.6 * loose, sy, k.solid('M-6-13H6L13 8Q13 16 0 16Q-13 16-13 8Z', 'coral', 4)) +
        (here > 0.01
          ? k.hand(sx + 6 + 150 * (1 - here), sy + 2, 74, {
              pose: 'grab',
              whose: 'szarlotka',
              angle: -82,
            })
          : '')
      );
    },
  },

  // The phone was nearly dead of thirst. Now it drinks power through its cable, gulp by gulp, until it is
  // full to the brim. That does not last long, as everybody knows.
  ładować: {
    ms: 6200,
    still: 0.4,
    draw(t, k) {
      const gulps = [0.18, 0.27, 0.36, 0.45, 0.54];
      const empty = k.ramp(t, 0.86, 0.985);
      const level =
        gulps.reduce((sum, at) => sum + 0.18 * k.ramp(t, at, at + 0.05), 0.08) * (1 - empty) +
        0.08 * empty;
      const gulp = gulps.reduce((sum, at) => sum + k.beat(t, at - 0.045, at + 0.035), 0);
      const slosh = gulps.reduce((sum, at) => sum + k.shake(t, at, at + 0.14, 2) * (t > at), 0);
      const full = 0.6;
      const joy = k.hold(t, full, full + 0.015, 0.83, 0.86);
      const hop = 24 * (k.beat(t, full, full + 0.075) + 0.7 * k.beat(t, full + 0.085, full + 0.15));
      const lands = k.beat(t, full + 0.065, full + 0.1) + k.beat(t, full + 0.145, full + 0.18);
      const tired = 1 - k.ramp(t, 0.17, 0.38) + k.ramp(t, 0.87, 0.985);

      const [x, y] = [160, 324 - hop];
      const [mx, my] = [x + 2, y - 173];
      const cable = [
        [mx, my],
        [mx + 116, my - 24],
        [250, 342],
        [350, 331],
      ];
      const rise = [
        [350, 331],
        [410, 324],
        [402, 270],
        [402, 212],
      ];
      // Two thirds of the way are in the first curve. A gulp needs a while to get to the mouth.
      const place = (u) => (u < 0.3 ? along(rise, 1 - u / 0.3) : along(cable, 1 - (u - 0.3) / 0.7));
      const swallowed = gulps.map((at) => {
        const u = k.span(t, at - 0.17, at - 0.01);
        if (u <= 0 || u >= 1) return '';
        const [px, py] = place(u * u * (1.6 - 0.6 * u));
        const big = Math.min(1, 8 * u, 9 * (1 - u));
        return (
          k.oval(px, py, 27 * big, 27 * big, 'power', 0.9) +
          k.solid(k.disc(px, py, 6 + 8 * big), 'paper', 3) +
          k.at(px, py, flash(k, 10, 'orange'), { scale: big })
        );
      });
      const [hx, hy] = along(cable, 0.3);
      return (
        k.backdrop('lilac', { to: 'rose', by: 0.6 }) +
        k.halo('power', '#ffd23e', 0.95) +
        k.at(402, 136, sockets(k)) +
        k.burst(x, y - 150, 150, k.span(t, full, full + 0.13), { count: 12, width: 9 }) +
        k.at(
          x,
          y,
          thirstyPhone(k, {
            level,
            gulp: Math.min(1, gulp),
            tired,
            joy,
            slosh,
            look: [0.55, 0.55 - 0.3 * tired],
          }) + gloved(k, 'M-68-120C-100-112-104-84-84-78', -80, -76),
          { sx: 1 + 0.05 * lands + 0.025 * gulp, sy: 1 - 0.06 * lands + 0.015 * gulp }
        ) +
        k.oval(mx, my, 11, 10, throat) +
        limb(k, curved(k, cable) + curved(k, rise), '#fff8f0', '#d98f9c', 12) +
        swallowed.join('') +
        k.at(mx + 9, my - 1.5, k.solid(k.pill(0, 0, 24, 18, 5), 'steel', 4), { angle: -10 }) +
        k.line(k.d`M${mx - 7} ${my - 10}Q${mx - 15} ${my} ${mx - 7} ${my + 10}`, brown, 4.5) +
        gloved(
          k,
          k.d`M${x + 68} ${y - 118}C${x + 104} ${y - 116} ${x + 108} ${y - 140} ${hx} ${hy + 2}`,
          hx,
          hy
        )
      );
    },
  },

  // Ten thousand years in the ice, and then somebody plugs in a heater. First his head thaws, then the
  // rest of him, and at last his coat gets dry. But woe to him when it goes out!
  grzać: {
    ms: 6500,
    still: 0.43,
    draw(t, k) {
      const hot = k.ramp(t, 0.05, 0.13) * (1 - k.ramp(t, 0.87, 0.9));
      const melt = t < 0.9 ? k.ramp(t, 0.13, 0.58) ** 0.9 : 1 - k.ramp(t, 0.915, 0.985);
      const warm = k.ramp(t, 0.1, 0.5) * (1 - k.ramp(t, 0.87, 0.98));
      const thawed = k.ramp(t, 0.32, 0.4) * (1 - k.ramp(t, 0.9, 0.94));
      const blissful = k.hold(t, 0.34, 0.38, 0.86, 0.88);
      // He shakes himself like a wet dog, and his coat is a ball.
      const shiver = t > 0.58 ? k.shake(t, 0.58, 0.67, 6) : 0;
      const fluff = k.pop(t, 0.655, 0.72) * (1 - k.ramp(t, 0.885, 0.915));
      const reach = k.hold(t, 0.72, 0.79, 0.885, 0.92);
      const alarmed = k.hold(t, 0.87, 0.885, 0.95, 0.98);
      const [x, y] = [158, 316];
      const drops = range(4).map((i) => {
        const u = k.after(7 * t, i / 4);
        const wet = k.hold(t, 0.15, 0.2, 0.54, 0.6);
        const side = [104, -100, 78, 40][i];
        const from = k.lerp(-226, -20, melt ** 0.72) + 14;
        return k.at(x + side, y + k.lerp(from, 2, u * u), drop(k), {
          scale: 0.75 * wet * k.hold(u, 0, 0.15, 0.9, 1),
        });
      });
      // The last water flies out of his coat.
      const u = k.span(t, 0.6, 0.7);
      const spray = range(u > 0 && u < 1 ? 8 : 0).map((i) => {
        const [way, far] = [(-170 + 160 * (i / 7)) * radians, 84 + (90 + 24 * (i % 3)) * u];
        return k.at(x + far * Math.cos(way), y - 110 + far * Math.sin(way) + 90 * u * u, drop(k), {
          angle: way / radians + 90,
          scale: 0.8 * k.hold(u, 0, 0.1, 0.7, 1),
        });
      });
      const crackle = k.span(t, 0.93, 1);
      return (
        k.backdrop('sky', { to: 'rose', by: warm }) +
        k.gradient('coat', ['#cf8450', '#a55c33', '#743c20']) +
        k.gradient('skin', ['#efc097', '#d3966b', '#a96a47']) +
        k.gradient('ivory', ['#fffef6', '#fbeecd', '#dcc08c']) +
        k.gradient('ice', ['#e9f9ff', '#b9e4fb', '#8ccaf2']) +
        k.gradient('water', ['#a9dcfb', '#4fa3e8']) +
        `<radialGradient id="${k.id('embers')}"><stop stop-color="#fff7c4"/><stop offset=".4" stop-color="#ffc24a"/><stop offset=".8" stop-color="#ff7d2e"/><stop offset="1" stop-color="#e2502a"/></radialGradient>` +
        k.halo('heat', '#ffc27a', 0.95) +
        k.oval(350, 170, 250, 210, 'heat', 0.85 * hot) +
        warmth(k, t, 360, 160, hot) +
        k.shadow(x, y + 6, 108) +
        k.oval(
          x + 6,
          y + 8,
          122 * k.ramp(melt, 0, 0.7),
          15 * k.ramp(melt, 0, 0.7),
          '#9ad6f7',
          0.85
        ) +
        k.at(
          x,
          y,
          mammoth(k, {
            fluff,
            reach,
            joy: blissful,
            wide: 1 + 0.2 * (1 - thawed) + 0.12 * alarmed,
            look: [0.9 * Math.max(alarmed, k.hold(t, 0.03, 0.06, 0.95, 1)), 0],
            pale: 1 - thawed,
          }),
          { angle: 4 * reach + 6 * shiver, sx: 1 + 0.05 * Math.abs(shiver) }
        ) +
        spray.join('') +
        [
          [-124, -196, 15],
          [92, -244, 13],
          [-78, -262, 10],
        ]
          .map(([dx, dy, r], i) =>
            k.sparkle(x + dx, y + dy, r * k.beat(t, 0.68 + 0.02 * i, 0.77 + 0.02 * i), '#ffffff')
          )
          .join('') +
        k.at(x, y, iceBlock(k, melt)) +
        drops.join('') +
        k.at(380, 322, heater(k, hot), { scale: 0.93 }) +
        k.sparkle(x - 86, y - 214, 15 * k.beat(crackle, 0.2, 0.9), '#ffffff') +
        k.sparkle(x + 92, y - 170, 12 * k.beat(crackle, 0.4, 1), '#ffffff') +
        (thawed > 0.1
          ? k.at(
              0,
              0,
              k.steam(x - 20, y - 215 + 60 * (1 - thawed) - 26 * fluff, 2 * t, { size: 30 }),
              {
                opacity: 0.9 * thawed,
              }
            )
          : '')
      );
    },
  },

  // All wheels turn, the lamp is green: it works. So well that the birds use it as a merry-go-round. One
  // of them does not even wake up.
  działać: {
    ms: 6500,
    still: 0.12,
    draw(t, k) {
      const away = ([x, y], far, way) => {
        const [dx, dy] = turned(far, 0, way);
        return [x + dx, y + dy];
      };
      const [toSmall, toGold] = [38, -52];
      const a = [140, 174];
      const b = away(a, 150, toSmall);
      const c = away(b, 112.5, toGold);
      // Angles start at the top, but the ways between the wheels on the right.
      const big = 360 * t;
      const small = meshed(big, 16, 8, toSmall + 90);
      const gold = meshed(small, 8, 10, toGold + 90);

      const riders = ['sky', 'gold', 'leaf', 'pink'].map((tone, i) => {
        const turn = big + 90 * i;
        const [x, y] = turned(0, -55, turn);
        // On top they cheer. The green one sleeps through all of it.
        const sleeps = i === 2;
        const high = sleeps ? 0 : Math.max(0, Math.cos(turn * radians)) ** 6;
        const bird = k.bird(0, 0, 100, { tone, open: high, wing: high, blink: sleeps ? 1 : 0 });
        const seat = k.at(
          x - 7,
          y + (sleeps ? 43 : 37) - 5 * high,
          bird + (sleeps ? nightcap(k) : ''),
          { scale: 0.6 }
        );
        return k.inset(k.disc(x, y, 26), '#3a2140', 6, seat);
      });
      const holes = (count, far, r, angle) =>
        range(count)
          .map((i) => {
            const [x, y] = turned(0, -far, angle + (360 * i) / count);
            return k.inset(k.disc(x, y, r), '#a9d3f0', 4);
          })
          .join('');

      // It stands on a tooth, rides with it over the top and hops back to the tooth after the next.
      const cycle = (8 * t) % 1;
      const first = meshed(meshed(0, 16, 8, toSmall + 90), 8, 10, toGold + 90);
      const start = ((((first + 42) % 36) + 36) % 36) - 42;
      const hop = k.ramp(cycle, 0.6, 0.98);
      const lean = start + 72 * cycle - 72 * hop;
      const [hx, hy] = turned(0, -73, lean);
      const up = 4 * hop * (1 - hop);
      const hopper = k.at(
        c[0] + hx,
        c[1] + hy - 30 * up,
        k.bird(0, 2, 60, { tone: 'blue', flip: true, wing: up, open: 0.8 * up }) +
          k.at(-6, -57, hats.helmet(k, 'paper'), { angle: -4, scale: 0.62 }),
        { angle: 0.7 * lean - 8 * up }
      );
      const post = ([x, y]) =>
        k.shadow(x, 326, 46) +
        k.line(k.d`M${x} ${y}V318`, 'navy', 20) +
        k.solid(k.pill(x, 320, 74, 15, 7), 'navy', 4);
      const pulse = 0.72 + 0.28 * k.swing(t, 4, 0.1);
      return (
        k.backdrop('sky') +
        k.gradient('signal', ['#a5f0a0', '#4fc46b', '#2a8f55']) +
        k.halo('fine', '#7be88a', 0.9) +
        post(a) +
        post(c) +
        k.line(k.d`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}`, 'navy', 18) +
        k.at(428, 326, allClear(k, pulse)) +
        cogWheel(k, ...a, {
          teeth: 16,
          size: 100,
          angle: big,
          tone: 'coral',
          cap: 18,
          art: riders.join(''),
        }) +
        cogWheel(k, ...b, { teeth: 8, size: 50, angle: small, tone: 'plum', cap: 15, art: '' }) +
        cogWheel(k, ...c, {
          teeth: 10,
          size: 62.5,
          angle: gold,
          tone: 'gold',
          cap: 15,
          art: holes(5, 34, 10, gold),
        }) +
        hopper
      );
    },
  },

  // The toaster gives up the ghost, and the ghost pops out like a slice of toast. But heaven does not take
  // toasters: back it goes, and all begins again.
  'zepsuć się': {
    ms: 6500,
    still: 0.66,
    draw(t, k) {
      const [bang, back] = [0.22, 0.905];
      const dead = k.span(t, bang, bang + 0.01) * (1 - k.span(t, back + 0.01, back + 0.02));
      const heat = k.ramp(t, 0.08, bang) * (1 - k.ramp(t, bang, bang + 0.06));
      const shakes = heat * heat * k.swing(t, 60);
      const lean =
        -5 * k.pop(t, bang, bang + 0.1) * (1 - k.ramp(t, back, back + 0.03)) + 2 * shakes;
      const jolt = k.beat(t, bang - 0.005, bang + 0.05) + k.beat(t, back, back + 0.05);
      const [x, y] = [222 + 2.5 * shakes, 322];

      // The ghost rises, looks down once more and waves. Then it falls back.
      const rise = k.ramp(t, 0.36, 0.6);
      const falls = k.span(t, 0.845, back) ** 2;
      const gx = 226 + 14 * k.swing(t, 2, 0.1) * rise * (1 - falls);
      const gy =
        k.lerp(k.lerp(262, 96, rise) - 10 * k.ramp(t, 0.72, 0.84), 262, falls) +
        4 * rise * (1 - falls) * k.swing(t, 5);
      const wide = k.hold(t, 0.835, 0.85, 0.95, 0.96);
      const [lx, ly] = turned(gx - x, gy - y, -lean);
      const soul =
        t > 0.35 && t < back + 0.02
          ? k.at(
              lx,
              ly,
              k.oval(0, 0, 104, 88, 'glow', 0.75) +
                ghost(k, t, {
                  flap: k.swing(t, 11),
                  look: [0, wide ? -1 : 0],
                  wide: 1 + 0.3 * wide,
                }),
              {
                angle: -lean * k.ramp(t, 0.42, 0.5),
                opacity: 0.94,
              }
            )
          : '';

      // Two slices of bread: down they go, and out they fly.
      const down = k.ramp(t, 0.03, 0.075);
      const again = k.ramp(t, 0.95, 0.995);
      const bread = both((side) =>
        k.at(31 * side, -146 + 44 * (t < 0.5 ? down : 1 - again), toast(k, 0), { scale: 0.84 })
      );
      const flies = k.span(t, bang, 0.36);
      const thrown = (side) => {
        const [tx, ty] =
          side < 0
            ? [k.lerp(190, 62, flies), k.lerp(170, 292, flies) - 620 * flies * (1 - flies)]
            : [k.lerp(256, 470, flies), k.lerp(160, 40, flies) - 700 * flies * (1 - flies)];
        const gone = k.ramp(t, back + 0.02, back + 0.045);
        const bounce = 9 * k.beat(t, 0.36, 0.395);
        return flies > 0 && gone < 1 && (side < 0 || flies < 1)
          ? (side < 0 ? k.shadow(64, 318, 40, flies) : '') +
              k.at(tx, ty - bounce, toast(k, 1), {
                angle: side < 0 ? -24 - 360 * (1 - flies) : 500 * flies,
                scale: 0.94 * (1 - gone),
              })
          : '';
      };
      const smoke = range(5).map((i) => {
        const u = k.after(4 * t, i / 5);
        const thick = k.hold(t, bang, bang + 0.02, 0.8, 0.9);
        return k.puff(
          x + 62 + 26 * u + 12 * k.swing(u, 0.7, i / 5),
          y - 160 - 138 * u,
          24 + 20 * u,
          u,
          {
            tone: '#7d6c92',
            opacity: 0.85 * thick,
          }
        );
      });
      const out = Math.min(1.35, k.pop(t, bang, bang + 0.12)) * (1 - k.ramp(t, back, back + 0.03));
      const nod = 5 * k.swing(t, 9) * k.hold(t, bang, bang + 0.05, back - 0.02, back);
      const [sx, sy] = [66 * out, -34 * out + nod];
      return (
        k.backdrop('dusk') +
        // It is teal, and gets yellow and then red when it is too hot.
        k.gradient(
          'lacquer',
          [
            ['#8adccd', '#ffe08c', '#ffa27c'],
            ['#42b0a9', '#f0b347', '#ee5b3c'],
            ['#2a848b', '#c4782c', '#b03030'],
          ].map(([cold, warm, hot]) =>
            heat < 0.5 ? k.blend(cold, warm, 2 * heat) : k.blend(warm, hot, 2 * heat - 1)
          )
        ) +
        k.shadow(x, y, 134) +
        smoke.join('') +
        k.burst(x, y - 90, 150, k.span(t, bang, bang + 0.12), {
          count: 14,
          width: 10,
          tone: '#fff1c4',
        }) +
        k.at(
          x,
          y,
          (out > 0.02
            ? k.at(
                104,
                -88,
                spring(k, sx, sy, 5, 11) +
                  k.at(sx + 8, sy - 3, k.solid(k.pill(0, 0, 26, 17, 8), 'coral', 3.5), {
                    angle: 30 - 4 * nod,
                  })
              )
            : '') +
            toaster(k, {
              dead,
              heat,
              fear: k.ramp(heat, 0.1, 0.4),
              glad: k.hold(t, back + 0.035, back + 0.045, 0.985, 0.995),
              lever: k.hold(t, 0.03, 0.06, 0.94, 0.97),
              look: [0, -0.5 * k.hold(t, 0.03, 0.06, 0.9, 0.95)],
              art: (t < bang || t > 0.945 ? bread : '') + soul,
            }),
          { angle: lean, sx: 1 + 0.05 * jolt, sy: 1 - 0.07 * jolt }
        ) +
        thrown(1) +
        thrown(-1) +
        k.puff(64, 290, 42, k.span(t, back + 0.02, back + 0.09)) +
        k.puff(x - 44, y - 170, 60, k.span(t, bang, bang + 0.14), { tone: '#7d6c92' })
      );
    },
  },

  // Without its propeller it is only a sad ball with wings. Three turns of the spanner, and it can fly
  // away. It does not stay up for long, but that is another repair.
  naprawić: {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      const paints =
        k.gradient('hull', ['#a5d6fb', '#559be6', '#2f68bd']) +
        k.gradient('pane', ['#f1fcff', '#bfe6f8', '#86bfe2']) +
        k.gradient('snout', ['#fffaf0', '#ffeccb', '#f3cf9f']) +
        k.gradient('band', ['#ffd9b8', '#f3b487', '#d98f62']);
      const [x, y] = [210, 184];
      const nose = [x, y + 22];
      const [sits, starts, tight, leaves, crash] = [0.15, 0.27, 0.51, 0.705, 0.87];

      // Three turns of the spanner to the right. Between them it goes back beside the nut.
      const strokes = [starts, starts + 0.085, starts + 0.17].map((from) => [from, from + 0.055]);
      const turns = strokes.map(([a, b]) => k.ramp(t, a, b));
      const nut = 60 * (turns[0] + turns[1] + turns[2]);
      const returns = strokes.slice(1).map(([a]) => [a - 0.03, a]);
      const angle = -30 + nut - 60 * returns.reduce((sum, [a, b]) => sum + k.ramp(t, a, b), 0);
      const beside = returns.reduce((sum, [a, b]) => sum + k.beat(t, a - 0.004, b + 0.004), 0);

      // Up it goes, out of the stage, and down again.
      const hovers = k.hold(t, 0.63, 0.67, crash, crash + 0.01);
      const soars = k.span(t, leaves, 0.79) ** 2;
      const falls = k.span(t, crash - 0.068, crash) ** 1.5;
      const lift = t < 0.8 ? -20 * hovers - 420 * soars : -420 * (1 - falls);
      const flying = k.hold(t, 0.63, 0.67, leaves + 0.05, leaves + 0.08);
      const bump = k.shake(t, crash, crash + 0.055, 2) * (t > crash);
      const sway =
        flying * (4 * k.swing(t, 9)) +
        0.9 * turns.reduce((sum, u) => sum + Math.sin(Math.PI * u), 0);

      // Where the propeller is: on the ground, in the paw, loose on the nose, fast, and on the ground.
      const place = [x + 156, 306];
      const carried = k.ramp(t, 0.075, sits - 0.01);
      const loose = track(k, t, [
        [sits, 0],
        [sits + 0.03, 27],
        [sits + 0.05, 14],
        [sits + 0.07, 23],
        [strokes[0][0], 20],
        [strokes[0][1], 11],
        [strokes[1][0], 11],
        [strokes[1][1], 0],
      ]);
      const speed = k.span(t, 0.59, 0.7);
      const spin = 1080 * speed ** 2;
      const fast = speed > 0.55;
      const lands = crash + 0.035;
      const drops = k.span(t, crash - 0.02, lands);
      const rolls = k.shake(t, lands, lands + 0.055, 2) * (t > lands);
      const flat = t > 0.5 ? k.ramp(t, lands - 0.01, lands + 0.01) : 1 - carried;
      const lying = k.at(
        k.lerp(place[0], nose[0], t > 0.5 ? 0 : carried),
        t > 0.5
          ? place[1] - 380 * (1 - drops ** 2) - 12 * rolls
          : k.lerp(place[1], nose[1], carried) - 26 * Math.sin(Math.PI * carried),
        propeller(k, 0),
        {
          angle: t > 0.5 ? 6 + 540 * (1 - drops) + 14 * rolls : 6 * (1 - carried),
          sy: 1 - 0.42 * flat,
        }
      );
      const mounted = t >= sits - 0.01 && t < 0.8;

      const sad =
        1 - 0.35 * turns[0] - 0.3 * turns[1] - 0.35 * turns[2] + k.ramp(t, crash, crash + 0.02);
      const gasp = Math.max(
        k.hold(t, crash - 0.068, crash - 0.06, crash, crash + 0.02),
        0.9 * k.hold(t, sits - 0.02, sits, sits + 0.03, sits + 0.05)
      );
      const look = [
        track(k, t, [
          [0.03, 0.9],
          [0.09, 0.9],
          [sits, 0],
          [0.2, 0.2],
          [0.235, 0.9],
          [starts, 0.1],
          [crash, 0],
          [crash + 0.045, 0.9],
        ]),
        track(k, t, [
          [0.09, 0.8],
          [sits, 0.9],
          [0.2, 0.7],
          [0.235, 0.2],
          [starts, 0.8],
          [tight, 0.6],
          [0.62, -0.7],
          [crash - 0.055, 0.6],
          [crash + 0.045, 0.8],
        ]),
      ];
      const smoke = k.hold(t, crash, crash + 0.055, 2, 3) + 1 - k.ramp(t, starts, tight);
      const aircraft = k.at(
        x,
        y + 134 + lift,
        k.at(
          0,
          -134,
          plane(k, {
            look,
            wide: 1 + 0.16 * gasp,
            joy: k.hold(t, 0.525, 0.535, 0.605, 0.615),
            shut: k.beat(t, 0.035, 0.06),
            sad: Math.min(1, sad),
            gasp,
            flap: 7 * flying * k.swing(t, 13) - 7 * Math.min(1, sad),
            art: mounted
              ? k.at(0, 22, fast ? whirl(k, 720 * t) : propeller(k, nut), {
                  angle: loose + (fast ? 0 : spin),
                })
              : '',
          })
        ),
        { angle: sway, sx: 1 + 0.07 * bump, sy: 1 - 0.09 * bump }
      );

      // The paw brings the propeller, then the spanner, and in the end it waves.
      const away = k.ramp(t, sits, sits + 0.04);
      const comes = k.ramp(t, 0.03, 0.07);
      const holds = [
        k.lerp(place[0] + 58, nose[0] + 58, carried) + 230 * (1 - comes) + 250 * away,
        k.lerp(place[1], nose[1], carried) - 26 * Math.sin(Math.PI * carried),
      ];
      const brings = k.ramp(t, 0.21, 0.255);
      const takes = k.ramp(t, 0.6, 0.64);
      const aside = 300 * (1 - brings) + 300 * takes + 15 * beside;
      const waves = k.hold(t, 0.7, 0.735, crash - 0.06, crash - 0.025);
      const paw =
        (t < sits + 0.05
          ? k.hand(...holds, 92, { pose: 'grab', angle: -90 + 14 * Math.sin(Math.PI * carried) })
          : '') +
        (t > 0.2 && t < 0.65
          ? k.at(
              nose[0] + aside,
              nose[1] - 0.2 * aside,
              k.at(0, 0, spanner(k), { angle, scale: 0.76 })
            ) +
            k.hand(
              nose[0] + aside + turned(108, 0, angle)[0],
              nose[1] - 0.2 * aside + turned(108, 0, angle)[1],
              96,
              { pose: 'grab', angle: -78 + 0.5 * angle }
            )
          : '') +
        (waves > 0
          ? k.hand(388 + 130 * (1 - waves), 196 + 60 * (1 - waves), 118, {
              pose: 'open',
              angle: -14 + 13 * k.swing(t, 13),
            })
          : '');
      const done =
        k.pop(t, tight + 0.01, tight + 0.045) * (1 - k.ramp(t, crash - 0.055, crash - 0.025));
      const low = 1 - Math.min(1, -lift / 300);
      const hit = k.span(t, crash - 0.004, crash + 0.07);
      return (
        k.backdrop('peach') +
        paints +
        k.shadow(x, 320, 112 * low) +
        (smoke > 0.02
          ? k.at(0, lift, k.steam(x - 62, y - 66, 5 * t, { size: 46, tone: '#8b7b8c' }), {
              opacity: 0.85 * Math.min(1, smoke),
            })
          : '') +
        (t > lands - 0.01 || t < 0.1 ? k.shadow(place[0], 318, 72 * flat) : '') +
        aircraft +
        (t < sits - 0.01 || t > crash - 0.02 ? lying : '') +
        paw +
        k.puff(x - 104, 312, 34, hit) +
        k.puff(x + 100, 312, 34, hit) +
        k.puff(x - 88, 314, 26, k.span(t, 0.63, 0.71)) +
        k.puff(x + 88, 314, 26, k.span(t, 0.63, 0.71)) +
        k.at(408, 72, k.check(0, 0, 36), { scale: done })
      );
    },
  },

  // The worst neighbour upstairs is a centipede in clogs. The koala bangs on the ceiling with a broom.
  // It gets quiet. Then sixteen clogs bang back: what a nice game!
  stukać: {
    ms: 6500,
    still: 0.375,
    draw(t, k) {
      const [floor, under] = [124, 150];
      const at = 296;
      const hits = [0.13, 0.24, 0.35];
      const answers = [0.6, 0.67];
      const sum = (moments, part) => moments.reduce((all, moment) => all + part(moment), 0);
      const force = (moment) => (moment === 0.35 ? 1.3 : 1);

      // Below: the broom goes down a little, shoots up and bounces back.
      const push = sum(
        hits,
        (h) =>
          k.ramp(t, h - 0.022, h) * (1 - k.ramp(t, h + 0.028, h + 0.07)) -
          0.35 * k.hold(t, h - 0.06, h - 0.035, h - 0.022, h)
      );
      const up = 12 * sum(hits, (h) => force(h) * k.beat(t, h - 0.01, h + 0.07));
      const boom = sum(answers, (h) => k.beat(t, h - 0.004, h + 0.06));
      const pleased = k.hold(t, 0.44, 0.47, 0.597, 0.604);
      const shock = k.hold(t, 0.597, 0.604, 0.7, 0.72);
      const furious = k.hold(t, 0.71, 0.75, 0.88, 0.94);
      const dusty = k.ramp(t, 0.625, 0.64) * (1 - k.ramp(t, 0.85, 0.88));
      const shakes = t > 0.83 ? k.shake(t, 0.83, 0.92, 4) : 0;

      // Above: the dance stops at the first knock and goes on after the answer.
      const dance = 1 - k.hold(t, hits[0], hits[0] + 0.02, 0.69, 0.72);
      const listens = k.hold(t, 0.42, 0.46, 0.52, 0.55);
      const leap = k.hold(t, 0.545, 0.58, 0.588, 0.6) + 0.6 * k.beat(t, 0.62, 0.672);
      const surprised = k.hold(t, hits[0], hits[0] + 0.01, 0.51, 0.53);
      const lift = (x) =>
        24 * leap +
        sum(hits, (h) => {
          const far = Math.abs(x - at) / 260;
          return (
            25 *
            force(h) *
            (1 - 0.6 * far) *
            k.beat(t, h + 0.05 * far - 0.005, h + 0.05 * far + 0.08)
          );
        });
      const slab = 4 * boom;
      const ground = (x) => floor + slab - up * Math.exp(-(((x - at) / 44) ** 2));
      const body = range(8).map((i) => 50 + 38 * i);
      const steps = (shift) =>
        body.map((x, i) => {
          const u = (12 * t + 0.25 * i + shift) % 1;
          return {
            x,
            step: 13 * dance * Math.max(0, Math.sin(2 * Math.PI * u)),
            tap: dance > 0.5 && u > 0.5 && u < 0.72,
          };
        });
      const [near, far] = [steps(0), steps(0.5)];
      const feet = (row, dx) => row.map(({ x, step }) => [x + dx, ground(x + dx) - step - lift(x)]);
      const legs = (row, dx) =>
        row
          .map(
            ({ x, step }) =>
              k.d`M${x + 0.5 * dx} ${ground(x) - 25 - lift(x)}L${x + dx - 3} ${ground(x + dx) - step - lift(x) - 11}`
          )
          .join('');
      const beads = body.map((x, i) => {
        const r = 19 + 0.8 * i;
        return [x, ground(x) - 19 - r - lift(x) + 2.5 * dance * k.swing(t, 12, 0.25 * i), r];
      });
      const [hx, hy] = [
        372,
        ground(372) - 58 - lift(372) + 3 * dance * k.swing(t, 12) + 20 * listens,
      ];
      const spine =
        beads.map(([x, y], i) => k.d`${i ? 'L' : 'M'}${x} ${y}`).join('') + k.d`L${hx} ${hy + 10}`;
      // What is heard below: a small wave for each clog, big ones for all of them.
      const bow = (x, r) =>
        k.d`M${x - 0.72 * r} ${under + 0.69 * r}A${r} ${r} 0 0 0 ${x + 0.72 * r} ${under + 0.69 * r}`;
      const taps = near.filter(({ tap }) => tap).map(({ x }) => bow(x + 9, 13));

      const noise = hits.map((h) => {
        const u = k.span(t, h - 0.004, h + 0.1);
        if (u <= 0 || u >= 1) return '';
        const arc = (r, side) => {
          const [a, b] = [16 * radians, 60 * radians];
          return k.d`M${at + side * r * Math.cos(a)} ${under + r * Math.sin(a)}A${r} ${r} 0 0 ${side > 0 ? 1 : 0} ${at + side * r * Math.cos(b)} ${under + r * Math.sin(b)}`;
        };
        const r = (72 + 22 * u) * force(h) ** 0.5;
        const size = 62 * force(h) * k.pop(u, 0, 0.25) * (1 - k.ramp(u, 0.42, 0.75));
        return (
          k.line(
            both((side) => arc(r, side) + arc(r + 24, side)),
            'coral',
            8,
            1 - k.ramp(u, 0.55, 1)
          ) + k.at(at, under - up, impact(k, size, 'gold') + impact(k, 0.62 * size, '#fff6d0'))
        );
      });
      const replies = answers.map((h) => {
        const u = k.span(t, h, h + 0.09);
        if (u <= 0 || u >= 1) return '';
        return (
          k.line(
            [76, 224, 372].map((x) => bow(x, 26 + 26 * u) + bow(x, 48 + 26 * u)).join(''),
            'coral',
            7,
            1 - k.ramp(u, 0.5, 1)
          ) +
          k.burst(28, floor - 6, 42, u, { count: 3, from: -0.24, to: -0.04, width: 7 }) +
          k.burst(366, floor - 6, 52, u, { count: 3, from: 0.08, to: 0.25, width: 7 })
        );
      });
      const crumbs = [
        ...hits.map((h, i) => [h, at + 26 + 30 * i, 1]),
        ...range(7).map((i) => [answers[i % 2], 36 + 68 * i, 1.6]),
      ].map(([when, x, size], i) => {
        const u = k.span(t, when, when + 0.17);
        return u > 0 && u < 1
          ? k.at(x + 8 * u, under + 6 + 180 * u * u, k.path('M-5-4L4-6L7 2L0 6L-6 3Z', '#fff6e2'), {
              angle: 200 * u + 50 * i,
              scale: size * k.hold(u, 0, 0.08, 0.85, 1),
            })
          : '';
      });
      const [x, y] = [158, 338];
      const lifted = Math.max(0, push);
      const tip = k.lerp(under + 32, under - 9, Math.max(-0.3, push)) + 4 * pleased;
      const hand = tip + 62;
      // The other paw is on his hip. Then it is a fist.
      const fury = k.hold(t, 0.7, 0.75, 0.86, 0.93);
      const [px, py] = [
        k.lerp(x - 54, x - 92, fury),
        k.lerp(y - 26, y - 112 + 7 * k.swing(t, 26), fury),
      ];
      const [cuff, sleeve] = ['#e7cfa6', '#fff1d6'];
      return (
        k.backdrop('mint', { to: 'night', by: 0.5 }) +
        k.gradient('hide', ['#dcd8e8', '#b4aec8', '#857d9f']) +
        k.gradient('beads', ['#a9d6ff', '#5fa6ec', '#3470c0']) +
        k.gradient('wall', ['#fff3cf', '#ffe3a3', '#ffd07f']) +
        k.path(k.d`M0 0H480V${floor + 12}H0Z`, 'wall') +
        k.path(
          'M40 0H68V140H40ZM136 0H164V140H136ZM232 0H260V140H232ZM328 0H356V140H328ZM424 0H452V140H424Z',
          '#ffffff',
          0.22
        ) +
        k.inset(
          k.pill(416, 236, 72, 84, 10),
          'navy',
          4,
          k.moon(433, 217, 10) + k.star(397, 252, 4, '#ffe9b0') + k.star(394, 212, 3, '#ffe9b0')
        ) +
        k.line('M380 194H452V278H380ZM416 194V278M380 236H452', 'cream', 7) +
        noise.join('') +
        replies.join('') +
        k.line(legs(far, -12), '#234a86', 6) +
        clogs(k, feet(far, -14), '#b8402f', '#7d2520') +
        k.line(spine, '#4a8bd6', 26) +
        beads.map(([bx, by, r]) => k.solid(k.disc(bx, by, r), 'beads', 5)).join('') +
        k.at(
          0,
          slab,
          k.solid(layer(k, floor, under - 6, at, up), 'wood', 5) +
            k.path(layer(k, under - 9, under + 3, at, up), '#fff3dc')
        ) +
        k.line(taps.join(''), 'coral', 5, 0.9) +
        k.line(legs(near, 8), '#2d5fa8', 6.5) +
        clogs(k, feet(near, 6), 'coral', '#a5342a') +
        k.at(
          hx,
          hy,
          centipedeHead(k, {
            joy: 1 - surprised,
            wide: 1 + 0.2 * surprised,
            look: [-0.7, 0.9],
            sway: 5 * dance * k.swing(t, 6) - 4 * surprised,
            wonder: surprised,
            high: Math.min(1, lift(372) / 25),
          }),
          { angle: 5 * dance * k.swing(t, 6) - 14 * listens }
        ) +
        k.shadow(x, y, 66) +
        k.shadow(at, y, 36, 0.8) +
        limb(
          k,
          k.d`M${x - 32} ${y - 60}Q${k.lerp(x - 100, x - 84, fury)} ${k.lerp(y - 46, y - 56, fury)} ${px} ${py}`,
          sleeve,
          cuff,
          25
        ) +
        k.at(
          x + 2.5 * shakes,
          y - 4 * lifted,
          koala(k, {
            rage: Math.max(0.75 * (1 - pleased) * (1 - shock), furious),
            tired: (1 - pleased) * (1 - shock) * (1 - furious),
            calm: pleased,
            ouch: shock,
            wide: 1 + 0.2 * furious,
            look: [0.55, -0.9],
            nod: 4 * lifted - 5 * pleased + 7 * shakes,
            dust: dusty,
          }),
          { sy: 1 + 0.03 * lifted - 0.05 * shock }
        ) +
        k.at(px, py, fist(k), { angle: k.lerp(60, -20, fury), scale: 0.72 }) +
        k.at(at, tip, broom(k)) +
        limb(
          k,
          k.d`M${x + 34} ${y - 58 - 4 * lifted}Q${x + 84} ${k.lerp(y - 40, y - 62, lifted)} ${at - 6} ${hand + 5}`,
          sleeve,
          cuff,
          25
        ) +
        k.at(at, hand, fist(k), { angle: 78, scale: 0.76 }) +
        crumbs.join('')
      );
    },
  },
};
