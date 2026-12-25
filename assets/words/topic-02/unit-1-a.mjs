/**
 * Unit 1, the first half: the water has to be turned off, and in time. Every word has its own animal
 * here. The creatures and things come first, word by word. Below, each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush] = ['#3a1a10', '#ff8f78'];
const both = (part) => part(-1) + part(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);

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
 * the lid, `joy` lets it laugh, `lid` lowers the upper lid in the colour `skin` and `slant` tips it.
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
  const [ix, iy] = [x + 0.24 * r * look[0], y + 0.24 * r * look[1]];
  const ball = k.d`M${x - r} ${y}A${r} ${h} 0 0 1 ${x + r} ${y}A${r} ${h} 0 0 1 ${x - r} ${y}Z`;
  // The edge of the lid: its height at the middle of the eye, and how much it tips.
  const edge = y - h + 2 * h * lid;
  const tip = 0.6 * r * slant;
  // The lash bows over the open eye, and lies flat on a lid that has come down.
  const flat = Math.min(1, 4 * lid);
  const [end, bow] = [y - 0.25 * h, y - 1.25 * h];
  const lies = (from, side) => k.lerp(from, edge + side * tip, flat);
  const lash = k.d`M${x - r} ${lies(end, -1)}C${x - 0.8 * r} ${lies(bow, -0.8)} ${x + 0.8 * r} ${lies(bow, 0.8)} ${x + r} ${lies(end, 1)}`;
  return (
    k.path(ball, '#fffaf0') +
    k.clip(
      ball,
      k.oval(ix, iy, 0.74 * r, 0.84 * r, brown) +
        k.oval(ix + 0.18 * r, iy + 0.36 * r, 0.3 * r, 0.2 * r, '#8a4a2a', 0.8) +
        k.oval(ix - 0.24 * r, iy - 0.32 * r, 0.25 * r, 0.27 * r, '#ffffff') +
        (lid > 0.02
          ? k.path(
              k.d`M${x - 2 * r} ${edge - 2 * tip}L${x + 2 * r} ${edge + 2 * tip}V${y - 3 * r}H${x - 2 * r}Z`,
              skin
            )
          : '')
    ) +
    k.line(lash, brown, 0.24 * r)
  );
}

/** A thick line with its shade below and a paler ridge: arms and legs. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

// ---- zanim: a vampire and the sun ----

/**
 * A small vampire with its feet at 0 0, 160 px tall with its ears. `wings` 0…1 opens the cape, `flap`
 * -1…1 beats with it, `flow` lets it fly to the left, `step` -1…1 moves its feet, `turn` -1…1 turns its
 * face. `left` and `right` are where its paws are. `nod` turns the head on the neck, for when the whole
 * of it is tipped over.
 */
function vampire(k, options) {
  const { wings = 0, flap = 0, flow = 0, step = 0, turn = 0, look = [0, 0] } = options;
  const { gasp = 0, shut = 0, joy = 0, perk = 0, nod = 0, left, right } = options;
  const f = 8 * turn;
  const m = 1.35 * f;
  const ear = (side) =>
    k.at(
      side * 25 - 0.4 * f,
      -112,
      k.solid('M-20 12C-27-14-16-44 11-56C16-40 24-18 18 14Z', 'bat', [4 * side, 4]) +
        k.path('M-10 9C-15-10-7-30 8-41C11-28 14-12 11 9Z', '#f59aa8') +
        k.line('M-3 6C-6-8-2-18 4-27', '#d9738a', 2.6, 0.6),
      { angle: side * (22 - 14 * perk), sx: side, sy: 1 + 0.12 * perk }
    );
  // The cape hangs down or flies behind it. Its hem is cut in bows, like the wing of a bat.
  const blow = 48 * flow;
  const corners = [
    [40 - 0.3 * blow, -3],
    [15 - 0.62 * blow, 4],
    [-14 - 0.95 * blow, 2 - 8 * flow],
    [-40 - 1.35 * blow, -3 - 18 * flow],
  ];
  const bows = corners.slice(1).map(([x, y], i) => {
    const [px, py] = corners[i];
    return k.d`Q${(px + x) / 2 + 2} ${(py + y) / 2 - 15} ${x} ${y}`;
  });
  const hanging =
    k.d`M18-64C32-58 40-44 ${corners[0][0]} -3${bows.join('')}` +
    k.d`C${-40 - 0.7 * blow} ${-44 - 6 * flow}-32-58-18-64Z`;
  const wing = (side) => {
    const way =
      'M8-62C30-92 62-108 96-100C92-84 92-72 95-58C78-62 66-54 62-38C50-46 38-40 32-24C24-30 16-28 8-18Z';
    const bones = 'M10-56C32-78 60-92 90-94M12-52C30-64 48-60 61-44M12-48C22-50 28-42 32-30';
    return k.at(
      0,
      0,
      k.at(
        0,
        -56,
        k.at(
          0,
          56,
          k.solid(way, 'cape', [5 * side, 5]) +
            k.at(2, -3, k.path(way, 'red'), { scale: 0.93 }) +
            k.line(bones, '#8c2430', 3, 0.5)
        ),
        {
          angle: -20 * flap,
          sy: 1 - 0.12 * flap,
        }
      ),
      { sx: side * wings, sy: 0.4 + 0.6 * wings }
    );
  };
  const collar = (side) =>
    k.at(
      0,
      0,
      k.solid('M4-46C22-52 34-72 49-104C59-86 54-56 36-42C24-34 10-36 4-46Z', 'cape', [
        3 * side,
        3,
      ]) + k.path('M12-49C26-55 36-72 47-92C51-76 47-59 34-48C26-42 16-43 12-49Z', 'red'),
      { sx: side }
    );
  const foot = (side) => {
    const up = 9 * Math.max(0, side * step);
    return (
      limb(k, k.d`M${10 * side} -20V${-8 - up}`, '#8a74c0', '#58458f', 11) +
      k.solid(k.pill(11 * side + 2, -5 - up, 25, 12, 6), 'bat', 3)
    );
  };
  const brow = (side) =>
    k.d`M${f + 26 * side} ${-103 - 5 * gasp}Q${f + 17 * side} ${-109 - 7 * gasp} ${f + 8 * side} ${-104 - 9 * gasp}`;
  const fang = (x, y) => k.d`M${x - 3.4} ${y}H${x + 3.4}L${x} ${y + 9}Z`;
  const mouth =
    gasp > 0.5
      ? k.path(
          k.d`M${m - 11} -67C${m - 11} -77 ${m + 11} -77 ${m + 11} -67C${m + 11} -53 ${m - 11} -53 ${m - 11} -67Z`,
          '#7a2418'
        ) + k.path(fang(m - 5.5, -73) + fang(m + 5.5, -73), '#ffffff')
      : joy > 0.5
        ? k.path(
            k.d`M${m - 13} -71Q${m} -66 ${m + 13} -71Q${m + 11} -56 ${m} -56Q${m - 11} -56 ${m - 13} -71Z`,
            '#7a2418'
          ) + k.path(fang(m - 7, -69.5) + fang(m + 7, -69.5), '#ffffff')
        : k.path(fang(m - 7, -68) + fang(m + 7, -68), '#ffffff') +
          k.line(k.d`M${m - 13} -70Q${m} -63 ${m + 13} -70`, brown, 3.8);
  const arm = (side, to) => {
    if (!to) return '';
    const bend = [(19 * side + to[0]) / 2 + 7 * side, (to[1] - 46) / 2 + 10];
    return (
      limb(
        k,
        k.d`M${19 * side} -46Q${bend[0]} ${bend[1]} ${to[0]} ${to[1]}`,
        '#8a74c0',
        '#58458f',
        12
      ) + k.solid(k.disc(to[0], to[1], 8.4), 'bat', 3)
    );
  };
  const skull =
    'M0-128C30-128 45-110 43-88C41-66 22-54 0-54C-22-54-41-66-43-88C-45-110-30-128 0-128Z';
  const head =
    both(ear) +
    k.solid(skull, 'pale', 7) +
    // Its hair grows down to a point between the brows.
    k.clip(
      skull,
      k.path(
        k.d`M-50-140H50V-88C42-98 36-113 26-117C16-120 ${f + 7}-114 ${f}-101C${f - 7}-114-16-120-26-117C-36-113-42-98-50-88Z`,
        '#33305c'
      ) + k.line('M-24-122Q-12-126 0-125', '#8d89c6', 4, 0.8)
    ) +
    both((side) => k.oval(1.1 * f + 29 * side, -75, 8.5, 6, blush, 0.8)) +
    both((side) => eye(k, f + 16 * side, -88, 11, { look, shut, joy, wide: 1 + 0.14 * gasp })) +
    k.line(brow(-1) + brow(1), brown, 4) +
    k.oval(1.5 * f, -77, 5, 3.6, '#c78fb4') +
    mouth;
  return (
    (wings > 0.05 ? both(wing) : '') +
    (wings < 0.6 ? k.solid(hanging, 'cape', 6) : '') +
    (flow > 0.03 ? k.at(-3 * flow, -5, k.path(hanging, 'red'), { sx: 0.86, sy: 0.9 }) : '') +
    both(foot) +
    k.solid('M0-64C22-64 28-44 27-28C26-10-26-10-27-28C-28-44-22-64 0-64Z', 'bat', 5) +
    k.path('M-13-60H13L6-24Q0-18-6-24Z', '#fffaf0') +
    both(collar) +
    k.at(0, -58, k.at(0, 58, head), { angle: nod }) +
    k.at(
      0.3 * f,
      -49,
      k.solid('M0 0C-9-9-17-8-17 0C-17 8-9 9 0 0C9 9 17 8 17 0C17-8 9-9 0 0Z', 'red', 2) +
        k.oval(0, 0, 4.4, 4.4, '#b52f34')
    ) +
    arm(-1, left) +
    arm(1, right)
  );
}

// Where the lid hangs on its box, and its corners from the top, clockwise.
const hinge = 78;
const coffinEdge = [
  [-52, -286],
  [52, -286],
  [95, -210],
  [60, 0],
  [-60, 0],
  [-95, -210],
];
const inner = (far) =>
  coffinEdge.map(([x, y]) => [x * (1 - far / 88), -146 + (y + 146) * (1 - far / 146)]);

/** The bed of a vampire: a box that stands at 0 0, with its pillow. */
function coffin(k) {
  const satin = k.soft(inner(15), 9);
  const seams = range(9).map(
    (i) => k.d`M${-190 + 42 * i} -290L${-20 + 42 * i} 0M${190 - 42 * i} -290L${20 - 42 * i} 0`
  );
  const buttons = range(4).flatMap((row) =>
    range(row % 2 ? 4 : 5).map(
      (i) => k.d`M${-84 + 42 * i + (row % 2 ? 21 : 0)} ${-218 + 36 * 2 * row}v.1`
    )
  );
  return (
    k.shadow(8, 2, 96) +
    k.at(9, 0, k.path(k.soft(coffinEdge, 13), '#3a1a2e')) +
    k.solid(k.soft(coffinEdge, 13), 'coffin', [6, 4]) +
    k.line('M-80-206L-45-272', '#ffd9b0', 4, 0.4) +
    k.inset(
      satin,
      'satin',
      9,
      k.line(seams.join(''), '#e06c86', 2.6, 0.4) + k.line(buttons.join(''), '#c9506e', 5, 0.5)
    ) +
    k.solid(
      'M-34-246C-36-262-20-264 0-262C20-264 36-262 34-246C36-230 22-230 0-231C-22-230-36-230-34-246Z',
      'paper',
      4
    )
  );
}

/**
 * Its lid. `open` 0…1 swings it towards us and to the right. `peep` 0…1 lets somebody look out of the
 * hole in it, to `look`.
 */
function lid(k, open, { peep = 0, shut = 0, look = 0 } = {}) {
  const a = 1.8 * open;
  const place = ([x, y], back = 0) => {
    const u = hinge - x;
    const near = 900 / (900 - u * Math.sin(a) - back * Math.cos(a));
    const px = hinge - u * Math.cos(a) + back * Math.sin(a);
    return [px * near, -146 + (y + 146) * near];
  };
  const face = (far, r) =>
    k.soft(
      inner(far).map((p) => place(p)),
      r
    );
  const whole = k.soft(
    coffinEdge.map((p) => place(p)),
    13
  );
  const rim = k.path(
    k.soft(
      coffinEdge.map((p) => place(p, 13)),
      13
    ),
    '#5a2c2a'
  );
  if (Math.cos(a) < 0)
    return (
      rim +
      k.solid(whole, 'coffin', 4) +
      k.path(face(13, 9), 'satin') +
      k.path(whole, '#4a1533', 0.12)
    );
  const flat = Math.max(0.02, Math.cos(a));
  // The hole is a heart, like in the door of an old privy.
  const hole = heartShape(k, 21);
  const eyes = both(
    (side) =>
      k.oval(9.5 * side, -4, 7, 9 * (1 - shut), '#fffaf0') +
      k.oval(9.5 * side + 2.6 * look, -3.4, 4.2, 5.4 * (1 - shut), brown)
  );
  return (
    rim +
    k.solid(whole, 'coffin', [6 * flat, 5]) +
    k.path(face(15, 9), k.ink('coffin'), 0.35) +
    k.path(face(18, 9), 'coffin') +
    k.at(
      ...place([0, -192]),
      k.at(1.5, 3, k.path(heartShape(k, 29), brown, 0.3)) +
        k.heart(0, 0, 29, 'gold') +
        k.clip(hole, k.path(hole, '#2a1626') + (peep > 0.02 ? k.at(0, 26 * (1 - peep), eyes) : '')),
      { sx: flat }
    ) +
    k.path(whole, '#4a1533', 0.25 * Math.sin(a))
  );
}
const heartShape = (k, r) => {
  const p = (a, b) => k.d`${a * r} ${b * r}`;
  return `M${p(0, 0.92)}C${p(-0.42, 0.62)} ${p(-1.06, 0.16)} ${p(-1.06, -0.32)}C${p(-1.06, -0.98)} ${p(-0.24, -1.1)} ${p(0, -0.46)}C${p(0.24, -1.1)} ${p(1.06, -0.98)} ${p(1.06, -0.32)}C${p(1.06, 0.16)} ${p(0.42, 0.62)} ${p(0, 0.92)}Z`;
};

const vampirePaints = (k) =>
  k.gradient('bat', ['#a591d6', '#7b66b4', '#54428a']) +
  k.gradient('cape', ['#565b94', '#2e315c', '#1a1c3b']) +
  k.gradient('pale', ['#fff7ff', '#f0e0f5', '#cdb2db']) +
  k.gradient('coffin', ['#b06a4c', '#7f4235', '#552a2c']) +
  k.gradient('satin', ['#ffc6cb', '#f58ea0', '#d9627f']) +
  // The morning, as far as it has come.
  k.gradient('dawn', ['#ffe08a', '#ffc877', '#ffa983'], 'x2="1" y2=".7"') +
  k.gradient('meadow', ['#d98a86', '#b0627f'], 'x2="0" y2="1"') +
  k.halo('blaze', '#fff6c4', 0.95);

// ---- zakręcić: a giraffe and the tap of the rain ----

/** The handle of a tap around 0 0, seen from the front: four spokes with a ball at each end. */
function handle(k, r, angle) {
  const spokes = range(4).map((i) =>
    k.at(
      0,
      0,
      k.line(k.d`M0 0V${-0.72 * r}`, '#9c2a2e', 0.3 * r) +
        k.line(k.d`M${-0.03 * r} 0V${-0.72 * r}`, 'red', 0.2 * r) +
        k.solid(k.disc(0, -0.8 * r, 0.24 * r), 'red', 0.06 * r) +
        k.oval(-0.07 * r, -0.88 * r, 0.07 * r, 0.06 * r, '#ffd9c8', 0.9),
      { angle: angle + 90 * i }
    )
  );
  return (
    spokes.join('') +
    k.solid(k.disc(0, 0, 0.32 * r), 'red', 0.07 * r) +
    k.solid(k.disc(0, 0, 0.17 * r), 'gold', 0.05 * r)
  );
}

/**
 * A tap around the middle of its body. It hangs on a pipe on the right, and its spout ends at -44 42.
 * The handle has its place at 0 0.
 */
function tap(k, tone, long = 60) {
  const spout = 'M4 0H-20C-38 0-44 10-44 34';
  return (
    k.solid(k.pill(long / 2 + 6, 0, long, 25, 4), tone, [0, 6]) +
    k.line(k.d`M20-7H${long}`, '#ffffff', 4, 0.7) +
    k.line(spout, k.ink(tone), 28) +
    k.at(-1.6, -2, k.line(spout, tone, 23)) +
    k.line('M-14-7C-32-8-39-2-41 14', '#ffffff', 4.5, 0.75) +
    k.solid(k.pill(-44, 36, 37, 13, 5), tone, 3.5) +
    k.solid(k.disc(0, 0, 24), tone, 5) +
    k.line('M-15-9Q-12-16-3-18', '#ffffff', 4, 0.8)
  );
}

/**
 * The shower of a rain cloud around the middle of its body, on a pipe on the right. The rose is 62 px
 * wide, and the water comes out of it at -44 60. The handle has its place at 0 0.
 */
function rose(k, tone, long = 60) {
  const spout = 'M4 0H-20C-38 0-44 10-44 30';
  return (
    k.solid(k.pill(long / 2 + 6, 0, long, 25, 4), tone, [0, 6]) +
    k.line(k.d`M20-7H${long}`, '#ffffff', 4, 0.7) +
    k.line(spout, k.ink(tone), 28) +
    k.at(-1.6, -2, k.line(spout, tone, 23)) +
    k.line('M-14-7C-32-8-39-2-41 14', '#ffffff', 4.5, 0.75) +
    k.solid('M-57 26H-31C-29 38-17 42-13 52H-75C-71 42-59 38-57 26Z', tone, [5, 3]) +
    k.line('M-54 34C-56 41-63 43-66 48', '#ffffff', 4, 0.75) +
    k.solid(k.pill(-44, 54, 66, 11, 5.5), tone, 3) +
    k.line('M-70 59v.1M-57 60v.1M-44 60v.1M-31 60v.1M-18 59v.1', k.ink(tone), 5) +
    k.solid(k.disc(0, 0, 24), tone, 5) +
    k.line('M-15-9Q-12-16-3-18', '#ffffff', 4, 0.8)
  );
}

/**
 * The right half of a rainbow around x y. It fades in where the cloud ends, at `x + 40`; `u` 0…1 lets it
 * grow down to the ground.
 */
function rainbow(k, x, y, far, u) {
  if (u < 0.02) return '';
  const tones = ['#f0705f', '#fbae4e', '#fddc6c', '#7fca8c', '#4f97e6', '#9a7fd6'];
  return tones
    .map((tone, i) => {
      const r = far - 13 * i;
      const p = (a) => k.d`${x + r * Math.sin(a)} ${y - r * Math.cos(a)}`;
      const paint = `<linearGradient id="${k.id('bow' + i)}" gradientUnits="userSpaceOnUse" x1="${x + 40}" y1="0" x2="${x + 96}" y2="0"><stop stop-color="${tone}" stop-opacity="0"/><stop offset="1" stop-color="${tone}"/></linearGradient>`;
      return paint + k.line(k.d`M${p(0.2)}A${r} ${r} 0 0 1 ${p(0.2 + 1.44 * u)}`, 'bow' + i, 13.6);
    })
    .join('');
}

/** A drop of water, 26 px high, around 0 0. */
const drop = (k) =>
  k.solid('M0-14C7-4 10 1 10 5A10 10 0 0 1-10 5C-10 1-7-4 0-14Z', 'water', 3) +
  k.line('M-4.5 4Q-4.5 8-1 10', '#ffffff', 2.8, 0.85);
const water = (k) => k.gradient('water', ['#a9dcfb', '#5fb0ee', '#3a86d0']);

/**
 * The head of a giraffe around 0 0, that looks to the right, on a neck that goes down to `foot`. `lids`
 * lowers its lids, `shut` presses them together, `joy` lets its eyes laugh. `cross` draws its brows
 * down, `sad` the corners of its mouth, `ears` -1…1 lifts its ears, `lick` opens its mouth.
 */
function giraffe(k, options) {
  const { foot, tilt = 0, look = [0, 0], lids = 0, shut = 0, joy = 0 } = options;
  const { cross = 0, sad = 0, ears = 0, lick = false } = options;
  const [fx, fy] = foot;
  // The neck follows a curve from the head to the edge of the stage. Its patches lie along it.
  const spine = (u) => [k.lerp(-9, fx, u) - 17 * Math.sin(Math.PI * u), k.lerp(4, fy, u)];
  const wide = (u) => k.lerp(25, 54, u ** 0.85);
  const side = (s, more = 0) =>
    range(7).map((i) => {
      const u = i / 6;
      const [x, y] = spine(u);
      return [x + s * (wide(u) + more), y];
    });
  const smooth = (points) =>
    points
      .slice(1)
      .map(([x, y], i) => {
        const [px, py] = points[i];
        const [ax, ay] = points[i - 1] ?? points[i];
        const [bx, by] = points[i + 2] ?? points[i + 1];
        return k.d`C${px + (x - ax) / 6} ${py + (y - ay) / 6} ${x - (bx - px) / 6} ${y - (by - py) / 6} ${x} ${y}`;
      })
      .join('');
  const [left, right] = [side(-1), side(1).reverse()];
  const neck = k.d`M${left[0][0]} ${left[0][1]}${smooth(left)}L${right[0][0]} ${right[0][1]}${smooth(right)}Z`;
  const spots = range(12).map((i) => {
    const row = Math.floor(i / 2);
    const u = 0.2 + row * 0.15 + (i % 2 ? 0.075 : 0);
    const [x, y] = spine(u);
    const [w, h] = [0.44 * wide(u), 0.082 * (fy - 16)];
    const s = i % 2 ? 1 : -1;
    const j = (a) => 3 * Math.sin(7 * i + a);
    return k.soft(
      [
        [x + s * 0.47 * wide(u) - w + j(1), y - h + j(2)],
        [x + s * 0.47 * wide(u) + 0.8 * w + j(3), y - 0.9 * h + j(4)],
        [x + s * 0.47 * wide(u) + w + j(5), y + 0.4 * h + j(6)],
        [x + s * 0.47 * wide(u) + 0.2 * w, y + h + j(7)],
        [x + s * 0.47 * wide(u) - w + j(8), y + 0.7 * h + j(9)],
      ],
      9
    );
  });
  const tufts = range(9).map((i) => {
    const u = 0.03 + 0.11 * i;
    const [x, y] = spine(u);
    const at = x - wide(u) + 9;
    return k.d`M${at + 3} ${y - 9}C${at - 13} ${y - 7} ${at - 17} ${y + 6} ${at - 12} ${y + 22}C${at - 7} ${y + 15} ${at} ${y + 14} ${at + 4} ${y + 16}Z`;
  });
  const horn = (x, y, angle) =>
    k.at(x, y, k.solid('M-7 6L-6-28H6L7 6Z', 'hide', 3) + k.solid(k.disc(0, -32, 10), 'patch', 3), {
      angle,
    });
  const ear = (x, y, angle, size) =>
    k.at(
      x,
      y,
      k.solid('M4 8C-14 20-44 14-56-4C-42-20-12-20 4-8Z', 'hide', 4) +
        k.path('M-6 5C-18 11-36 8-46-2C-34-11-16-11-6-5Z', '#f7a99a'),
      { angle, scale: size }
    );
  const skull =
    'M-40-6C-43-38-18-53 8-51C32-49 47-36 53-16C58-2 78-1 90 12C103 28 98 51 80 57C62 63 40 59 26 48C8 53-14 48-27 34C-36 23-39 8-40-6Z';
  const brow = (x, y, w, up) =>
    k.d`M${x - w} ${y - 4 * cross - 4 * sad * up}Q${x} ${y - 7 + 3 * cross - 2 * sad} ${x + w} ${y + 6 * cross + 4 * sad * up}`;
  const lashes =
    joy > 0.5 || shut > 0.5
      ? ''
      : k.line('M1-20L-6-25M3-26L-1-32M49-21L55-25M47-26L51-31', brown, 3);
  const mouth = lick
    ? k.path('M52 43C64 50 84 49 95 37C97 47 90 55 80 57C68 60 56 53 52 43Z', '#7a2418')
    : joy > 0.5
      ? k.path('M50 42C62 47 82 46 95 35C97 50 88 58 76 58C62 58 52 52 50 42Z', '#7a2418') +
        k.path('M60 53C68 47 82 46 90 49C86 56 80 58 75 58C68 58 63 56 60 53Z', blush)
      : k.line(
          k.d`M52 ${46 - 2 * cross + 5 * sad}C64 ${49 - 4 * cross - 10 * sad} 82 ${48 - 3 * cross - 11 * sad} 94 ${37 + 5 * cross + 9 * sad}`,
          brown,
          4.6
        );
  return (
    k.path(tufts.join(''), '#9c5628') +
    k.solid(neck, 'hide', 11) +
    k.clip(neck, k.path(spots.join(''), 'patch')) +
    k.at(
      0,
      0,
      ear(34, -34, 158 + 16 * ears, 0.8) +
        horn(24, -46, 9) +
        horn(-8, -48, -7) +
        k.solid(skull, 'hide', 8) +
        k.clip(
          skull,
          k.oval(80, 36, 40, 33, '#fff1d2') +
            k.path(k.disc(-30, 20, 9) + k.disc(-14, 34, 7) + k.disc(-24, -36, 8), 'patch')
        ) +
        k.solid(
          'M-12-49C-18-64-4-72 4-66C10-74 24-68 20-56C16-48 8-50 4-46C-2-44-8-44-12-49Z',
          '#9c5628',
          3
        ) +
        k.oval(24, 14, 11, 8, blush, 0.85) +
        k.oval(76, 13, 4, 5.5, '#a8683a') +
        k.oval(91, 20, 3.4, 5, '#a8683a') +
        eye(k, 42, -14, 10.5, { look, lid: lids, slant: 0.5 * cross, shut, joy, skin: '#f0b54a' }) +
        eye(k, 12, -13, 13.5, { look, lid: lids, slant: 0.6 * cross, shut, joy, skin: '#f0b54a' }) +
        lashes +
        k.line(brow(11, -36, 12, -1) + brow(43, -34, 8, 1), brown, 5) +
        mouth +
        ear(-32, -26, -14 + 22 * ears, 0.95),
      { angle: tilt }
    )
  );
}
const giraffePaints = (k) =>
  k.gradient('hide', ['#ffe7a3', '#f9c65a', '#e39c3c']) +
  k.gradient('patch', ['#cf8a4c', '#a9602f', '#84431f']);

/** An arrow that goes round 0 0 with the clock, from one turn to another. 0 is at the top. */
function round(k, r, from, to, { tone = 'coral', width = 10 } = {}) {
  if (Math.abs(to - from) < 0.02) return '';
  const p = (turn) => [r * Math.sin(2 * Math.PI * turn), -r * Math.cos(2 * Math.PI * turn)];
  const way = Math.sign(to - from);
  const [[ax, ay], [bx, by]] = [p(from), p(to)];
  const arc = k.d`M${ax} ${ay}A${r} ${r} 0 ${Math.abs(to - from) > 0.5 ? 1 : 0} ${way > 0 ? 1 : 0} ${bx} ${by}`;
  const head = k.soft(
    [
      [-0.5 * width, -1.45 * width],
      [2 * width, 0],
      [-0.5 * width, 1.45 * width],
    ],
    0.4 * width
  );
  const tip = k.at(bx, by, k.path(head, k.colors[tone] ?? tone), {
    angle: 360 * to + (way > 0 ? 0 : 180),
  });
  return (
    k.at(1.5, 2.5, k.line(arc, '#4a1533', width), { opacity: 0.16 }) +
    k.line(arc, tone, width) +
    tip
  );
}

/** The cloud that rains, around 0 0, 270 px wide. `glad` 0…1 makes it white and lets it smile. */
function rainCloud(k, { name, glad, gasp = 0, look = [0, 0] }) {
  const way =
    'M-112 50C-150 50-158 4-122-8C-128-48-82-64-58-42C-42-86 34-88 48-44C78-62 120-40 110-4C148 2 142 50 108 50C96 60 78 58 70 50C58 62 34 62 24 50C10 62-14 62-26 50C-38 62-62 60-72 50C-82 60-102 58-112 50Z';
  const [dark, light] = [
    ['#b9c3e4', '#97a5d1', '#7281b8'],
    ['#ffffff', '#fbfbff', '#d5dcf2'],
  ];
  const tones = dark.map((c, i) => k.blend(c, light[i], glad));
  const brow = (side) =>
    k.d`M${side * 34} ${-22 + 2 * (1 - glad) - 6 * gasp}Q${side * 24} ${-29 + 4 * (1 - glad) - 6 * gasp} ${side * 13} ${-24 + 7 * (1 - glad) - 9 * gasp}`;
  return (
    k.gradient(name, tones) +
    k.at(5, 9, k.path(way, '#4a1533', 0.12)) +
    k.solid(way, name, [0, 9]) +
    k.line(
      'M-104-12C-104-34-84-42-70-36M-44-50C-34-68-10-72 4-66',
      '#ffffff',
      7,
      0.4 + 0.5 * glad
    ) +
    both((side) => k.oval(34 * side, 14, 11, 7.5, blush, 0.45 + 0.35 * glad)) +
    both((side) =>
      eye(k, 21 * side, 0, 10.5, {
        look,
        joy: glad > 0.9 && gasp < 0.1 ? 1 : 0,
        wide: 1 + 0.2 * gasp,
        lid: 0.3 * (1 - glad) * (1 - gasp),
        slant: -0.5 * side,
        skin: tones[1],
      })
    ) +
    k.line(brow(-1) + brow(1), brown, 4.4) +
    (gasp > 0.5
      ? k.oval(0, 20, 6, 7.5, '#7a2418')
      : glad > 0.5
        ? k.path('M-10 14Q0 19 10 14Q8 27 0 27Q-8 27-10 14Z', '#7a2418')
        : k.line('M-9 23Q0 14 9 23', brown, 4.4))
  );
}

// Places from 0 to 1 that look scattered and are the same in every frame.
const loose = (i, seed = 0) => {
  const v = 43758.5453 * Math.sin(12.9898 * i + 78.233 * seed + 4.1);
  return v - Math.floor(v);
};

/**
 * Drops that leave a rose at x y in a fan and fall down to `floor`. `open` tells how far the tap was
 * open when a drop left it, so the last ones still fall when it is shut.
 */
function shower(k, t, [x, y], floor, open) {
  const [count, long] = [300, 0.095];
  const drops = [[], []];
  const splash = [];
  range(count).forEach((i) => {
    const born = i / count;
    const u = k.after(t, born) / long;
    if (u > 1.4 || open(born) <= loose(i, 1)) return;
    // Evenly spread, but not in rows.
    const aside = ((0.618034 * i) % 1) * 2 - 1 + 0.25 * (loose(i, 2) - 0.5);
    const land = floor + 26 * loose(i, 3);
    const at = (v) => [x + (30 + 66 * v ** 0.8) * aside, k.lerp(y, land, v ** 1.3)];
    if (u <= 1) {
      const [[ax, ay], [bx, by]] = [at(Math.max(0, u - 0.12)), at(u)];
      drops[i % 2].push(k.d`M${ax} ${ay}L${bx} ${by}`);
    } else if (i % 2 === 0) {
      const [bx, by] = at(1);
      const v = (u - 1) / 0.4;
      splash.push(k.d`M${bx - 4 - 9 * v} ${by - 7 * v}l-3-4M${bx + 4 + 9 * v} ${by - 7 * v}l3-4`);
    }
  });
  return (
    k.line(splash.join(''), '#e8f6ff', 3.4) +
    k.line(drops[1].join(''), '#8cc6f4', 7) +
    k.line(drops[0].join(''), '#4f9be0', 5.5)
  );
}

// ---- odkręcić: a lion, a mouse and a garden hose ----

/**
 * A mouse with its feet at 0 0, 118 px tall. `left` and `right` are where its paws are, `kick` -1…1
 * swings its legs, `turn` -1…1 turns its face, `cross` draws its brows down.
 */
function mouse(k, t, options = {}) {
  const { left = [-24, -34], right = [24, -34], kick = 0, turn = 0, look = [0, 0] } = options;
  const { joy = 0, shut = 0, gasp = 0, cross = 0, laugh = 0 } = options;
  const f = 8 * turn;
  const m = 1.5 * f;
  const [fur, dark] = ['#cbbbb5', '#978480'];
  const ear = (side) =>
    k.at(
      28 * side - 0.4 * f,
      -99,
      k.solid(k.disc(0, -3, 21), 'mouse', 4) + k.oval(0.5 * f, -1, 13.5, 14, '#ffb0a6'),
      { angle: 8 * side }
    );
  // An arm that goes up passes behind the head.
  const arm = (side, [x, y]) => {
    const [ax, ay] = [16 * side, -44];
    const out = 0.2 * Math.max(0, 60 - Math.hypot(x - ax, y - ay));
    const bend =
      y < -96
        ? [46 * side, 0.5 * (ay + y)]
        : [(ax + x) / 2 + side * (5 + out), (ay + y) / 2 + 0.6 * out];
    return (
      limb(k, k.d`M${ax} ${ay}Q${bend[0]} ${bend[1]} ${x} ${y}`, fur, dark, 11) +
      k.solid(k.disc(x, y, 7), '#ffc4b4', 2)
    );
  };
  const arms = [
    [-1, left],
    [1, right],
  ];
  const seen = (up) => arms.map(([side, to]) => (to[1] < -96 === up ? arm(side, to) : '')).join('');
  const foot = (side) =>
    limb(k, k.d`M${10 * side} -16L${11 * side + 6 * kick} -6`, fur, dark, 11) +
    k.solid(k.pill(13 * side + 8 * kick, -5 - 2 * side * kick, 23, 10, 5), '#ffc4b4', 2.5);
  const brow = (side) =>
    k.d`M${f + 21 * side} ${-91 - 3 * gasp - 2 * cross}Q${f + 14 * side} ${-95 - 3 * gasp + cross} ${f + 7 * side} ${-91 - 4 * gasp + 5 * cross}`;
  const mouth =
    laugh > 0.5
      ? k.path(
          k.d`M${m - 10} -62Q${m} -58 ${m + 10} -62Q${m + 8} -48 ${m} -48Q${m - 8} -48 ${m - 10} -62Z`,
          '#7a2418'
        ) + k.path(k.d`M${m - 3} -60H${m + 3}V-56H${m - 3}Z`, '#ffffff')
      : gasp > 0.5
        ? k.oval(m, -56, 4.6, 6, '#7a2418')
        : k.line(
            k.d`M${m - 7} ${-59 + 4 * cross}Q${m} ${-54 - 6 * cross} ${m + 7} ${-59 + 4 * cross}`,
            brown,
            3.2
          );
  return (
    k.line(
      k.d`M10-10C36-2 50-12 ${46 + 3 * k.swing(t, 3)} ${-30 + 3 * k.swing(t, 3, 0.25)}`,
      '#ff9f94',
      5
    ) +
    both(foot) +
    seen(true) +
    k.solid('M0-58C20-58 28-34 26-20C24-2-24-2-26-20C-28-34-20-58 0-58Z', 'mouse', 5) +
    k.oval(0.4 * f, -24, 15, 15, '#fff3e8', 0.95) +
    both(ear) +
    k.solid(
      'M0-106C26-106 38-88 37-74C35-56 19-46 0-46C-19-46-35-56-37-74C-38-88-26-106 0-106Z',
      'mouse',
      6
    ) +
    k.oval(1.2 * f, -59, 19, 12, '#fff3e8') +
    both((side) => k.oval(0.8 * f + 26 * side, -64, 7.5, 5.6, blush, 0.85)) +
    both((side) => eye(k, f + 13.5 * side, -76, 9, { look, joy, shut, wide: 1 + 0.15 * gasp })) +
    k.line(brow(-1) + brow(1), brown, 3.4) +
    k.oval(1.7 * f, -66.5, 5.6, 4.2, '#ff7f7a') +
    mouth +
    seen(false)
  );
}

/**
 * The mane of a lion around 0 0, as a ring of tufts. The wind blows it to the right, water lets it hang
 * down, `puff` makes it fluffy, `far` 1 is the darker ring behind.
 */
function mane(k, { wind, wet, puff, far }) {
  const count = far ? 14 : 12;
  const step = (2 * Math.PI) / count;
  const root = (a, r = (far ? 66 : 58) - 14 * wet) => [
    r * Math.sin(a) + 6 * wind,
    -r * Math.cos(a) + 3 * wet,
  ];
  const tuft = (i) => {
    const a = (i + (far ? 0.5 : 0)) * step;
    const r = (far ? 106 : 88) * (1 + 0.05 * (i % 2)) * (1 + 0.14 * puff);
    // The tufts are not straight, they all lean a little to one side.
    const dry = [r * Math.sin(a + 0.1), -r * Math.cos(a + 0.1)];
    const blown = [
      0.63 * r * Math.sin(a) + 42 + 11 * (i % 2),
      6 * (i % 3) - 5 - 0.76 * r * Math.cos(a),
    ];
    const hangs = [73 * Math.sin(a), Math.max(-56, 44 + 10 * (i % 3) - 60 * Math.cos(a))];
    const tip = dry.map((v, j) => k.lerp(k.lerp(v, blown[j], wind), hangs[j], wet));
    const [from, to, base] = [root(a - step / 2), root(a + step / 2), root(a)];
    const by = (p, u, s) => [0, 1].map((j) => k.lerp(base[j], tip[j], u) + s * (p[j] - base[j]));
    const [a1, a2, b1, b2] = [
      by(from, 0.45, 1.25),
      by(from, 0.92, 0.5),
      by(to, 0.95, 0.2),
      by(to, 0.5, 0.75),
    ];
    return k.d`C${a1[0]} ${a1[1]} ${a2[0]} ${a2[1]} ${tip[0]} ${tip[1]}C${b1[0]} ${b1[1]} ${b2[0]} ${b2[1]} ${to[0]} ${to[1]}`;
  };
  const [x, y] = root((far ? 0 : -0.5) * step);
  return k.d`M${x} ${y}${range(count).map(tuft).join('')}Z`;
}

/**
 * A lion that sits at 0 176, around the middle of its face. `turn` -1…1 turns the face, `hit` 0…1 is
 * the water in it, `peek` shuts one eye, `flat` is the look of somebody who has got wet.
 */
function lion(k, t, options) {
  const { wind = 0, wet = 0, puff = 0, turn = 0, tilt = 0, look = [0, 0] } = options;
  const { hit = 0, peek = 0, flat = 0, puzzled = 0 } = options;
  const f = 13 * turn;
  const m = 1.5 * f;
  const ear = (side) =>
    k.at(
      50 * side - 0.3 * f + 4 * wind,
      -54 + 6 * wet,
      k.solid(k.disc(0, 0, 21), 'lion', 4) + k.oval(0.3 * f, 3, 12, 12, '#f2a083'),
      { angle: side * 22 * wet }
    );
  const lids = { look, lid: 0.42 * flat, skin: '#f3b552' };
  const brow = (side) => {
    const up = side < 0 ? 6 * peek + 4 * puzzled : 3 * puzzled - 5 * peek;
    return k.d`M${f + side * 38} ${-31 - up + 2 * hit}Q${f + side * 26} ${-40 - up + 8 * hit} ${f + side * 13} ${-33 - up + 12 * hit}`;
  };
  const mouth =
    hit > 0.5
      ? k.path(
          k.d`M${m - 22} 34Q${m} 25 ${m + 22} 34Q${m + 20} 58 ${m} 58Q${m - 20} 58 ${m - 22} 34Z`,
          '#7a2418'
        ) +
        k.path(
          k.d`M${m - 12} 53Q${m} 44 ${m + 13} 53Q${m + 6} 58 ${m} 58Q${m - 6} 58 ${m - 12} 53Z`,
          blush
        )
      : k.line(
          k.d`M${m} 16V24M${m - 20} ${28 + 5 * flat}Q${m - 10} ${36 - 4 * flat} ${m} ${25 + 5 * flat}Q${m + 10} ${36 - 4 * flat} ${m + 20} ${28 + 5 * flat}`,
          brown,
          5
        );
  // A quiff, or a fringe that hangs over its eyes.
  const locks = [-27, -9, 9, 27].map((x, i) => {
    const root = -61 + 0.011 * x * x;
    const up = [1.5 * x + 10 + 40 * wind, -92 - 7 * (i % 2) + 0.012 * x * x + 14 * wind - 8 * puff];
    const low = [1.5 * x + 2, -4 + 9 * (i % 2) - 0.012 * x * x];
    const [tx, ty] = up.map((v, j) => k.lerp(v, low[j], wet));
    return k.d`M${x - 14} ${root + 2}C${x - 17} ${k.lerp(root, ty, 0.5)} ${tx - 12} ${k.lerp(root, ty, 0.8)} ${tx} ${ty}C${tx + 9} ${k.lerp(root, ty, 0.8)} ${x + 15} ${k.lerp(root, ty, 0.5)} ${x + 14} ${root + 2}Q${x} ${root + 7} ${x - 14} ${root + 2}Z`;
  });
  const quiff = k.line(locks.join(''), '#8f431d', 4) + k.path(locks.join(''), 'mane');
  const head =
    k.line(mane(k, { wind, wet, puff, far: 1 }), '#7a3617', 7) +
    k.solid(mane(k, { wind, wet, puff, far: 1 }), 'mane', 5) +
    k.line(mane(k, { wind, wet, puff, far: 0 }), '#cf7431', 7) +
    k.path(mane(k, { wind, wet, puff, far: 0 }), '#cf7431') +
    both(ear) +
    (wet > 0.5 ? '' : quiff) +
    k.solid(
      'M0-60C37-60 61-35 60-3C59 35 36 57 0 57C-36 57-59 35-60-3C-61-35-37-60 0-60Z',
      'lion',
      9
    ) +
    both((side) => k.oval(0.9 * f + 45 * side, 16, 11, 8, blush, 0.85)) +
    eye(k, f - 24, -9, 14, { ...lids, shut: hit }) +
    eye(k, f + 24, -9, 14, { ...lids, shut: Math.max(hit, peek) }) +
    k.line(brow(-1) + brow(1), brown, 6) +
    k.solid(
      k.d`M${m} 5C${m + 18} -3 ${m + 39} 4 ${m + 39} 23C${m + 39} 41 ${m + 20} 46 ${m} 43C${m - 20} 46 ${m - 39} 41 ${m - 39} 23C${m - 39} 4 ${m - 18} -3 ${m} 5Z`,
      '#fff1d2',
      5
    ) +
    mouth +
    k.solid(
      k.d`M${m - 14} 3C${m - 13} -6 ${m + 13} -6 ${m + 14} 3C${m + 13} 11 ${m + 5} 16 ${m} 16C${m - 5} 16 ${m - 13} 11 ${m - 14} 3Z`,
      '#9a3f30',
      3
    ) +
    k.oval(m - 5, 1, 4.4, 2.4, '#ffffff', 0.6) +
    (wet > 0.5 ? quiff : '');
  const swish = 5 * k.swing(t, 2);
  const tail = k.d`M50 158C92 172 108 142 ${94 + swish} 112`;
  return (
    k.line(tail, '#c47c2e', 13) +
    k.at(-1, -1, k.line(tail, '#f0ae48', 9)) +
    k.at(94 + swish, 110, k.solid('M-4 8C-17-4-15-25 3-37C16-25 18-6 8 8Z', 'mane', 3), {
      angle: 12 + swish,
    }) +
    k.solid('M-46 40C-68 92-76 140-66 166C-58 180 58 180 66 166C76 140 68 92 46 40Z', 'lion', 10) +
    k.path('M-28 50C-40 100-32 146 0 150C32 146 40 100 28 50Z', '#ffedc4', 0.85) +
    both(
      (side) =>
        k.solid(k.pill(42 * side, 164, 46, 32, 16), 'lion', 5) +
        k.line(k.d`M${42 * side - 7} 156v8M${42 * side + 6} 156v8`, '#c27a30', 3.4, 0.7)
    ) +
    limb(k, 'M47 76C64 92 66 112 52 126', '#f0ae48', '#c47c2e', 23) +
    k.at(0, 0, head, { angle: tilt })
  );
}

/** A point on the curve through four points, 0 at its start and 1 at its end. */
const along = ([a, b, c, d], u) => {
  const v = 1 - u;
  return [0, 1].map(
    (i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]
  );
};

/** Water that hits something at 0 0 and flies apart, no two jets of it alike. `size` 0…1 is how hard. */
function splash(k, t, size) {
  const crown = (count, near, far, seed, tone) => {
    const p = (turn, r) => {
      const a = 2 * Math.PI * turn;
      return k.d`${r * Math.sin(a)} ${-r * Math.cos(a)}`;
    };
    const tips = range(count).map((i) => {
      const at = (i + 0.7 * (loose(i, seed) - 0.5)) / count;
      const r =
        k.lerp(near + 6, far, loose(i, seed + 1)) +
        4 * k.swing(t, 11 + 3 * (i % 3), loose(i, seed + 2));
      const low = near * (0.8 + 0.3 * loose(i, seed + 3));
      return `Q${p(at - 0.16 / count, k.lerp(near, r, 0.35))} ${p(at, r)}Q${p(at + 0.16 / count, k.lerp(near, r, 0.35))} ${p((i + 0.5) / count, low)}`;
    });
    const way = `M${p(-0.5 / count, near)}${tips.join('')}Z`;
    return k.line(way, tone, 9) + k.path(way, tone);
  };
  const flying = range(13).map((i) => {
    const u = (9 * t + loose(i, 5)) % 1;
    const a = 2 * Math.PI * loose(i, 6);
    const r = 38 + 72 * u;
    return k.at(r * Math.sin(a), 34 * u * u - 0.9 * r * Math.cos(a), drop(k), {
      angle: (a * 180) / Math.PI + 180 * u,
      scale: (0.55 + 0.45 * loose(i, 9)) * (1 - 0.7 * u),
    });
  });
  return k.at(
    0,
    0,
    flying.join('') +
      crown(10, 22, 54, 1, '#4f9fe4') +
      k.at(-2, -3, crown(9, 15, 37, 12, '#93cff7')) +
      k.at(-3, -4, crown(6, 7, 17, 21, '#f2fbff')),
    { scale: size }
  );
}

/** A soft lump in a pipe or a hose: an ellipse around x y, `a` long along `angle` and `b` high. */
function lump(k, [x, y], angle, a, b, tone) {
  const [dx, dy] = [a * Math.cos(angle), a * Math.sin(angle)];
  // An outline without a transform, so that it takes the paint of the whole pipe from the same place.
  const half = (side) =>
    k.d`A${a} ${b} ${(180 / Math.PI) * angle} 1 1 ${x + side * dx} ${y + side * dy}`;
  return k.path(k.d`M${x - dx} ${y - dy}${half(1)}${half(-1)}Z`, tone);
}

const lionPaints = (k) =>
  k.gradient('lion', ['#ffe39c', '#f7bb52', '#dc8b34']) +
  k.gradient('mane', ['#b8602a', '#8f431d', '#66290f']) +
  k.gradient('mouse', ['#e9dfd9', '#c6b6b0', '#9d8882']) +
  // The hose and the lumps in it share one paint across the stage.
  k.gradient(
    'hose',
    ['#b897db', '#8764b7', '#634592'],
    'gradientUnits="userSpaceOnUse" x1="150" y1="190" x2="230" y2="330"'
  );

// ---- zalać: a mole and the flowers above it ----

/** A watering can around the middle of its body. Its rose is at -104 -34, the grip at 58 -8. */
function wateringCan(k) {
  const spout = 'M-26 34L-34 2L-92-46L-104-30L-44 32Z';
  return (
    k.line('M34-26C78-34 78 26 36 24', k.ink('teal'), 13) +
    k.at(-1, -1.5, k.line('M34-26C78-34 78 26 36 24', 'teal', 9.5)) +
    k.solid(spout, 'teal', 4) +
    k.at(
      -100,
      -40,
      k.solid('M-10-22C4-20 14-12 14 0C14 12 4 20-10 22C-17 10-17-10-10-22Z', 'gold', 3),
      {
        angle: 40,
      }
    ) +
    k.solid('M-37-32H37L43 32Q43 39 36 39H-36Q-43 39-43 32Z', 'teal', 8) +
    k.oval(0, -32, 37, 8, 'teal') +
    k.oval(0, -32, 37, 8, '#ffffff', 0.3) +
    k.oval(1, -31, 30, 5.5, k.ink('teal')) +
    k.line('M-27-18L-30 20', '#ffffff', 6, 0.6) +
    k.path('M-41.5 12H41.5L43 25H-43Z', 'gold')
  );
}

/** A daisy that grows at 0 0. `up` 0…1 lets it stand up straight. */
function daisy(k, up) {
  const [x, y] = [k.lerp(26, 0, up), k.lerp(-38, -58, up)];
  const petals = range(9).map((i) =>
    k.at(0, 0, k.solid('M0-7C-9-12-9-25 0-27C9-25 9-12 0-7Z', '#ffffff', 2.5, '#c9b6e8'), {
      angle: 40 * i,
    })
  );
  return (
    k.line(k.d`M0 4C-2 -24 ${0.3 * x} ${1.15 * y} ${x} ${y}`, '#3f8f5e', 7) +
    k.path('M0-6C-10-22-26-20-30-14C-22-4-10 0 0-6Z', 'leaf') +
    k.at(x, y, petals.join('') + k.solid(k.disc(0, 0, 11), 'gold', 3), { angle: 70 * (1 - up) })
  );
}

/** An armchair whose feet stand at 0 0, as [what is behind somebody in it, what is in front]. */
const armchair = (k) => [
  k.line('M-50-14V-4M50-14V-4', '#7a4526', 12) +
    k.solid('M-62-20C-70-90-62-138 0-140C62-138 70-90 62-20Z', 'coral', 9) +
    k.line('M-44-60C-48-98-40-122-12-125', '#ffd0bd', 5, 0.7) +
    k.line('M-20-104v.1M20-104v.1M0-82v.1', '#c9452f', 7, 0.7),
  k.solid(k.pill(0, -35, 116, 34, 13), 'coral', 6) +
    k.solid(k.pill(-64, -44, 34, 66, 16), 'coral', 6) +
    k.solid(k.pill(64, -44, 34, 66, 16), 'coral', 6) +
    k.line('M-72-60V-44M56-60V-44', '#ffd0bd', 5, 0.7) +
    k.path(k.pill(0, -17, 150, 14, 6), 'wood'),
];

/**
 * A mole that sits with its bottom at 0 0. `up` 0…1 lifts its paws, and with them the cup. `gasp` opens
 * its mouth, `cross` draws its brows down, `look` moves its eyes behind the glasses.
 */
function mole(k, { up = 0, gasp = 0, cross = 0, look = [0, 0], shut = 0, joy = 0, tilt = 0 }) {
  const claw =
    'M-13 10C-17-2-14-14-9-15C-5-15-5-9-5-6C-5-13-3-18 1-18C5-18 6-12 5-6C7-12 10-16 13-14C17-12 15 2 11 10C7 17-9 17-13 10Z';
  const paw = (side, x, y, angle) =>
    limb(
      k,
      k.d`M${33 * side} -58Q${52 * side} ${(y - 50) / 2} ${x} ${y}`,
      '#6a6187',
      '#443d5e',
      20
    ) +
    k.at(x, y, k.solid(claw, '#ffb3a4', 3) + k.line('M-6 2V-4M2 1V-6', '#e0857c', 2.4, 0.8), {
      angle,
      sx: side,
    });
  const lens = (side) =>
    k.path(k.disc(19 * side, -99, 17.5), '#eaf6ff') +
    eye(k, 19 * side, -98, 11.5, { look, shut, joy, wide: 1 + 0.12 * gasp }) +
    k.line(k.disc(19 * side, -99, 17.5), '#f3b23f', 5);
  const brow = (side) =>
    k.d`M${31 * side} ${-122 - 5 * gasp - 3 * cross}Q${20 * side} ${-128 - 6 * gasp + 3 * cross} ${9 * side} ${-123 - 7 * gasp + 7 * cross}`;
  return [
    k.solid('M0-88C36-88 52-54 50-22C48 6-48 6-50-22C-52-54-36-88 0-88Z', 'mole', 8) +
      k.path('M0-64C22-64 30-42 28-20C26 2-26 2-28-20C-30-42-22-64 0-64Z', '#a79cc4', 0.55) +
      k.at(
        0,
        0,
        both(
          (side) =>
            k.solid(k.disc(38 * side, -122, 9), 'mole', 2) +
            k.oval(38 * side, -121, 5, 5, '#ff9f98')
        ) +
          k.solid(
            'M0-140C34-140 50-118 48-92C46-66 26-52 0-52C-26-52-46-66-48-92C-50-118-34-140 0-140Z',
            'mole',
            8
          ) +
          k.line('M-26-128Q-16-135-4-135', '#b3a9d4', 5, 0.7) +
          k.path('M-7-138C-10-152 0-156 3-148C8-154 16-148 9-138Z', '#5a5177') +
          k.oval(0, -70, 27, 17, '#d8cfe8') +
          both((side) => k.oval(35 * side, -76, 8, 6, blush, 0.8)) +
          k.line('M-3-101Q0-104 3-101', '#f3b23f', 5) +
          both(lens) +
          k.line(brow(-1) + brow(1), '#2c2540', 5) +
          (gasp > 0.5
            ? k.oval(0, -62, 6.5, 8, '#7a2418')
            : k.line(
                k.d`M-10 ${-64 + 4 * cross}Q0 ${-58 - 6 * cross} 10 ${-64 + 4 * cross}`,
                brown,
                4
              )) +
          k.solid(k.disc(0, -79, 11), '#ff8f8a', 3) +
          k.oval(-4, -83, 3.6, 2.8, '#ffffff', 0.8),
        { angle: tilt }
      ),
    // The cup is in the paw on the right, and stands on it when it is high up.
    // A cup in the air throws no shade under itself, so that is cut off.
    k.at(
      k.lerp(28, 72, up),
      k.lerp(-24, -101, up),
      k.clip('M-24-42H42V-1L15 9H-11L-24-10Z', k.cup(2, 9, 34, { band: 'coral' }))
    ) +
      paw(1, k.lerp(26, 68, up), k.lerp(-28, -80, up), k.lerp(-20, 6, up)) +
      paw(-1, k.lerp(-24, -58, up), k.lerp(-26, -74, up), k.lerp(-20, 24, up)),
  ];
}
/** A slipper that lies on its sole at 0 0. */
const slipper = (k) =>
  k.solid('M-24 0C-28-16-16-24 0-20C16-17 26-12 26-4C26 0 22 0 18 0Z', 'plum', 4) +
  k.path('M-22-5C-24-14-14-18-4-15C2-10-4-3-10-3Z', '#4b3278') +
  k.solid(k.scallop(12, -16, 7, 7), 'paper', 2);

/** A floor lamp that stands at 0 0. */
const floorLamp = (k) =>
  k.oval(0, -132, 92, 78, 'glow', 0.85) +
  k.line('M0-4V-122', '#7a4526', 8) +
  k.solid(k.pill(0, -4, 48, 10, 5), 'wood', 3) +
  k.solid(
    'M-20-158H20Q24-158 26-154L38-120Q39-114 33-114H-33Q-39-114-38-120L-26-154Q-24-158-20-158Z',
    'gold',
    6
  ) +
  k.line('M-17-150L-27-122', '#ffffff', 5, 0.6);

/** The surface of water between two walls, a little restless. */
const waves = (t, k, level, high) => {
  const y = (x) => level + high * (k.swing(t, 5, x / 190) + 0.5 * k.swing(t, 8, -x / 110));
  const points = range(13).map((i) => [30 + 35 * i, y(30 + 35 * i)]);
  return points
    .slice(1)
    .map(
      ([x, py], i) =>
        k.d`Q${points[i][0] + 9} ${points[i][1] - 2.5} ${(points[i][0] + x) / 2} ${(points[i][1] + py) / 2}T${x} ${py}`
    )
    .reduce((way, part) => way + part, k.d`M${points[0][0]} ${points[0][1]}`);
};

const molePaints = (k) =>
  k.gradient('mole', ['#8d83ad', '#645a83', '#453d61']) +
  k.gradient('soil', ['#b8764c', '#94593a', '#6b3c2b'], 'x2=".1" y2="1"') +
  k.gradient('cosy', ['#fff0c2', '#ffd894', '#f3b56e'], 'x2=".1" y2="1"') +
  k.gradient('pool', ['#8fd0f7', '#4f9fe4', '#2f73bd'], 'x2="0" y2="1"');

// ---- ciec: a goldfish and its bowl ----

/**
 * A fin that grows out of the fish at `from` and ends in a soft fan at `to`. It can get very long.
 */
function fin(k, from, to, root, wide) {
  const far = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [dx, dy] = [(to[0] - from[0]) / far, (to[1] - from[1]) / far];
  // A place along the fin, and to its side.
  const p = (u, side, more = 0) =>
    k.d`${from[0] + u * (to[0] - from[0]) + more * dx - side * dy} ${from[1] + u * (to[1] - from[1]) + more * dy + side * dx}`;
  const lobe = (a, b) => `Q${p(1, 0.62 * (a + b), 0.42 * wide)} ${p(1, b, -0.05 * wide)}`;
  const edge = [-1, -0.36, 0.36, 1].map((v) => v * wide);
  const way =
    `M${p(0, -root)}C${p(0.4, -0.8 * root)} ${p(0.62, -0.5 * wide)} ${p(1, -wide)}` +
    edge
      .slice(1)
      .map((b, i) => lobe(edge[i], b))
      .join('') +
    `C${p(0.62, 0.5 * wide)} ${p(0.4, 0.8 * root)} ${p(0, root)}Q${p(0, 0, -1.3 * root)} ${p(0, -root)}Z`;
  const rays = [-0.5, 0, 0.5].map((v) => `M${p(0.72, 0.62 * v * wide)}L${p(0.98, 1.1 * v * wide)}`);
  return k.solid(way, 'fin', [2, 4]) + k.line(rays.join(''), '#c9501f', 2.6, 0.5);
}

/**
 * A goldfish around the middle of its body, that looks at us. `left`, `right` and `tail` are where its
 * fins and its tail end. `squash` pulls it wide, `look` moves its eyes.
 */
function goldfish(k, options) {
  const { left, right, tail, look = [0, 0], shut = 0, joy = 0, gasp = 0, fear = 0 } = options;
  const { squash = 0 } = options;
  const [rx, ry] = [47 + 7 * squash, 43 - 5 * squash];
  const body = k.d`M0 ${-ry}C${0.75 * rx} ${-ry} ${rx} ${-0.5 * ry} ${rx} ${0.06 * ry}C${rx} ${0.72 * ry} ${0.55 * rx} ${ry} 0 ${ry}C${-0.55 * rx} ${ry} ${-rx} ${0.72 * ry} ${-rx} ${0.06 * ry}C${-rx} ${-0.5 * ry} ${-0.75 * rx} ${-ry} 0 ${-ry}Z`;
  const rays = [-0.16, 0.08, 0.3].map(
    (v) => k.d`M${v * rx} ${-1.1 * ry}L${(v + 0.08) * rx} ${-1.34 * ry}`
  );
  const brow = (side) =>
    k.d`M${side * 29} ${-27 - 3 * gasp + 4 * fear}Q${side * 19} ${-34 - 4 * gasp} ${side * 8} ${-28 - 5 * gasp - 4 * fear}`;
  const mouth =
    joy > 0.5
      ? k.path('M-9 11Q0 15 9 11Q8 24 0 24Q-8 24-9 11Z', '#7a2418')
      : gasp > 0.5
        ? k.solid(k.disc(0, 17, 10), '#ffb08a', 2) + k.oval(0, 17, 5.5, 6.5, '#7a2418')
        : k.line(
            k.d`M-10 ${15 + 4 * fear}Q${-5} ${19 - 9 * fear} 0 ${15 + 2 * fear}T10 ${15 + 4 * fear}`,
            brown,
            4
          );
  return (
    fin(k, [0.45 * rx, 0.2 * ry], tail, 12, 25) +
    k.solid(
      k.d`M${-0.5 * rx} ${-0.74 * ry}C${-0.4 * rx} ${-1.5 * ry} ${0.1 * rx} ${-1.72 * ry} ${0.52 * rx} ${-1.5 * ry}C${0.34 * rx} ${-1.2 * ry} ${0.6 * rx} ${-0.9 * ry} ${0.5 * rx} ${-0.72 * ry}Z`,
      'fin',
      3
    ) +
    k.line(rays.join(''), '#c9501f', 2.6, 0.5) +
    k.solid(body, 'goldy', 8) +
    k.clip(body, k.oval(0, 0.86 * ry, 0.78 * rx, 0.62 * ry, '#fff0d2', 0.95)) +
    k.line(
      k.d`M${-0.86 * rx} ${-0.12 * ry}Q${-0.87 * rx} ${-0.36 * ry} ${-0.74 * rx} ${-0.53 * ry}`,
      '#fff1cf',
      5,
      0.85
    ) +
    both((side) => k.oval(33 * side, 10, 8, 5.6, '#ff6f61', 0.6)) +
    both((side) => eye(k, 18 * side, -8, 14, { look, shut, joy, wide: 1 + 0.12 * gasp })) +
    k.line(brow(-1) + brow(1), brown, 4.4) +
    mouth +
    fin(k, [-0.8 * rx, 0.28 * ry], left, 9, 16) +
    fin(k, [0.8 * rx, 0.28 * ry], right, 9, 16)
  );
}

/** Two strips of plaster over a leak at 0 0. */
const plaster = (k) =>
  [38, -42]
    .map((angle) =>
      k.at(
        0,
        0,
        k.solid(k.pill(0, 0, 40, 14, 7), '#ffd2ad', 2.5) +
          k.path(k.pill(0, 0, 13, 14, 2), '#f4ae84') +
          k.line('M-13-2v.1M-13 3v.1M13-2v.1M13 3v.1', '#e39a6c', 2),
        { angle }
      )
    )
    .join('');

/** A soft way that starts at the first of its points, bends towards the others and ends at the last. */
const soften = (k, points) =>
  points
    .slice(1, -1)
    .map(([x, y], i) => {
      const [nx, ny] = points[i + 2];
      const u = i === points.length - 3 ? 1 : 0.5;
      return k.d`Q${x} ${y} ${k.lerp(x, nx, u)} ${k.lerp(y, ny, u)}`;
    })
    .join('');

/**
 * Water that shoots out of a hole at x y and falls to the floor `reach` further on. Of its way only the
 * part from `u0` to `u1` is there, so that it can start and break off. It stays one stream down to the
 * floor, for single drops are what a tap does.
 */
function jet(k, t, [x, y], reach, floor, u0, u1) {
  if (u1 <= 0 || u0 >= 1) return '';
  const fall = floor - y;
  // A place on its way, `aside` from the middle.
  const at = (u, aside = 0) => {
    const [dx, dy] = [reach, 2 * fall * u];
    const v = Math.hypot(dx, dy);
    return [x + reach * u - (aside * dy) / v, y + fall * u * u + (aside * dx) / v];
  };
  const end = Math.min(u1, 0.97);
  // The stream has bulges that run down with the water.
  const thick = (u) => k.lerp(9.4, 7, u) * (1 + 0.13 * k.swing(t, -8, 2.2 * u));
  const stream = (size) => {
    const us = range(8).map((i) => k.lerp(u0, end, i / 7));
    const edge = (side) => us.map((u) => at(u, side * size * thick(u)));
    const [one, other] = [edge(1), edge(-1).reverse()];
    const turn = (u, [px, py]) => k.d`A${size * thick(u)} ${size * thick(u)} 0 0 0 ${px} ${py}`;
    return (
      k.d`M${one[0][0]} ${one[0][1]}${soften(k, one)}${turn(end, other[0])}` +
      `${soften(k, other)}${turn(u0, one[0])}Z`
    );
  };
  const spray = range(9).map((i) => {
    const u = (10 * t + i / 9) % 1;
    const side = (i % 2 ? 1 : -1) * (0.4 + 0.6 * loose(i, 3));
    return u1 >= 1
      ? k.d`M${x + reach + 36 * side * u} ${floor - 4 - 26 * Math.sin(Math.PI * u)}v.1`
      : '';
  });
  return (
    (end > u0
      ? k.path(stream(1), '#4f9fe4') + k.at(-0.5, -1.6, k.path(stream(0.46), '#c4e8fd'))
      : '') +
    (u1 >= 1
      ? k.oval(x + reach, floor, 24, 7.5, '#8fd0f7') +
        k.oval(x + reach - 1, floor - 1.5, 13 + 2 * k.swing(t, 9), 4, '#f2fbff')
      : '') +
    k.line(spray.join(''), '#7cc3f3', 7)
  );
}

/** A jug around its middle, with its lip at -40 -34 and the grip at 46 0. */
const jug = (k) =>
  k.line('M28-22C66-30 66 32 28 24', k.ink('teal'), 13) +
  k.at(-1, -1.5, k.line('M28-22C66-30 66 32 28 24', 'teal', 9.5)) +
  k.solid(
    'M-42-38C-30-34-26-40-20-40H28C32-40 32-34 30-28C26-8 34 6 34 22C34 40 24 46 0 46C-24 46-34 40-34 22C-34 4-22-14-42-38Z',
    'teal',
    7
  ) +
  k.path('M-31 8C-14 16 14 16 32 8L34 22C14 30-14 30-34 22Z', 'gold') +
  k.line('M-18-20C-22-10-24-2-25 4', '#ffffff', 5, 0.6);

const goldfishPaints = (k) =>
  k.gradient('goldy', ['#ffce7a', '#fb9440', '#e8662b']) +
  k.gradient('fin', ['#ffb25e', '#f57a33', '#d9541f']) +
  k.gradient('bowl', ['#c9ecff', '#86cbf4', '#5cacdf'], 'x2=".25" y2="1"');

// ---- na wszelki wypadek: a camel that thinks of everything ----

/**
 * An umbrella for rainy days. Its crook is at 0 0 and it points up. `open` 0 is rolled up and 150 px
 * long, 1 is open and 280 px wide.
 */
function umbrella(k, open) {
  const crook = 'M0-36V2A12 12 0 0 1-24 2V-5';
  const wood = (way) => k.line(way, '#9a4a1c', 11) + k.at(-0.8, -0.6, k.line(way, '#f0a24e', 6.5));
  if (open < 0.04)
    return (
      k.line('M0-126V-146', 'steel', 6.5) +
      wood(crook) +
      k.solid(
        'M0-32L-7-26L-12-33L-17-29C-23-52-17-90-6-132Q0-140 6-132C17-90 23-52 17-29L12-33L7-26Z',
        'blue',
        5
      ) +
      k.line('M-4-36C-10-64-8-98-1-128M8-36C10-64 8-98 2-126', '#2c569c', 3, 0.7) +
      k.line('M-13-46C-15-62-12-82-8-98', '#ffffff', 4, 0.6) +
      k.path(k.pill(0, -72, 37, 10, 4), 'gold')
    );
  const [edge, high, wide] = [k.lerp(-34, -66, open), k.lerp(96, 92, open), k.lerp(20, 140, open)];
  const top = edge - high;
  const sag = 17 * open;
  const xs = [-1, -0.67, -0.335, 0, 0.335, 0.67, 1].map((v) => v * wide);
  const rib = (x, back) =>
    back ? k.d`Q${0.95 * x} ${top + 6} 0 ${top}` : k.d`Q${0.95 * x} ${top + 6} ${x} ${edge}`;
  const panels = xs.slice(1).map((x, i) => {
    const from = xs[i];
    const way = k.d`M0 ${top}${rib(from)}Q${(from + x) / 2} ${edge - sag} ${x} ${edge}${rib(x, true)}Z`;
    return k.path(way, i % 2 ? '#6aa3e4' : 'blue');
  });
  const hem = xs
    .slice(1)
    .map((x, i) => k.d`Q${(xs[i] + x) / 2} ${edge - sag} ${x} ${edge}`)
    .join('');
  const whole = k.d`M0 ${top}${rib(-wide)}${hem}${rib(wide, true)}Z`;
  return (
    k.line(k.d`M0 ${top + 6}V${top - 14}`, 'steel', 6) +
    k.line(k.d`M0 ${edge - 12}V-30`, '#76829a', 6) +
    wood(crook) +
    k.at(0, 0, k.at(0, edge + 9, k.at(0, -edge, k.path(whole, '#4a1533', 0.2))), {
      sx: 0.97,
      sy: 0.97,
    }) +
    panels.join('') +
    k.path(whole, 'dim') +
    k.line(xs.map((x) => k.d`M${x} ${edge - 1}v4`).join(''), '#e6ebef', 5) +
    k.line(
      k.d`M${-0.74 * wide} ${edge - 0.46 * high}Q${-0.6 * wide} ${edge - 0.74 * high} ${-0.34 * wide} ${edge - 0.85 * high}`,
      '#ffffff',
      6,
      0.6
    )
  );
}

/** The halves of a lifebelt around 0 0, [behind somebody's neck, in front of it]. */
function lifebelt(k) {
  const half = (way) => {
    const stripes = way > 0 ? 'M-38 10L-27 17M-6 21H6M38 10L27 17' : 'M-20-16L-12-18M20-16L12-18';
    const bow = k.d`M-43 0A43 20 0 0 ${way > 0 ? 0 : 1} 43 0`;
    return (
      k.at(0, 3, k.line(bow, '#a83a34', 22)) +
      k.line(bow, '#d9d2e4', 21) +
      k.at(-0.6, -1.4, k.line(bow, '#fffaf4', 17)) +
      k.line(stripes, 'coral', way > 0 ? 17 : 14)
    );
  };
  return [half(-1), half(1)];
}

/** A red rubber boot whose sole is at 0 0. */
const welly = (k, far) =>
  k.solid('M-15-44H15V-20C28-19 36-12 36-3Q36 0 32 0H-11Q-15 0-15-4Z', far ? 'wine' : 'red', 5) +
  k.path('M-15-6H36V-3Q36 0 32 0H-11Q-15 0-15-4Z', '#6b1f2b') +
  k.solid(k.pill(0, -43, 36, 10, 4), far ? 'red' : 'coral', 2.5) +
  k.line('M-8-32V-16', '#ffffff', 4, far ? 0.3 : 0.6);

/**
 * A camel with two humps, its feet at 0 0, that looks to the right. `chew` -1…1 moves its jaw, `smug`
 * 0…1 lifts its brows, `nod` turns its head. It carries its umbrella with its tail. `raise` 0…1 brings
 * it up between the humps, `open` 0…1 opens it. `paw` 0…1 lifts a front foot and shows the boot.
 */
function camel(k, t, options) {
  const { chew = 0, smug = 0, look = [0, 0], shut = 0, nod = 0 } = options;
  const { raise = 0, open = 0, paw = 0 } = options;
  const [skin, dark] = ['#d9a066', '#9c6236'];
  const leg = (x, far) =>
    k.line(
      k.d`M${x} -96C${x + 4} -76 ${x - 3} -60 ${x} -44`,
      far ? dark : '#b57a45',
      far ? 24 : 26
    ) +
    (far ? '' : k.at(-2, -1, k.line(k.d`M${x} -96C${x + 4} -76 ${x - 3} -60 ${x} -44`, skin, 19))) +
    k.at(x, 0, welly(k, far));
  const neck = 'M66-112C104-74 134-92 128-164';
  const j = 5 * chew;
  const lids = { look, shut, joy: 0, lid: k.lerp(0.42, 0.3, smug), slant: 0, skin: '#c88d55' };
  const brow = (x, y, w) =>
    k.d`M${x - w} ${y - 5 * smug}Q${x} ${y - 7 - 8 * smug} ${x + w} ${y - 1 - 6 * smug}`;
  const head =
    // The jaw goes round and round, below a big soft lip.
    k.at(j, 0.5 * Math.abs(j), k.solid('M6 14C10 34 34 42 52 34C62 28 62 18 56 14Z', 'camel', 4)) +
    k.solid(
      'M-30-8C-30-34-8-44 12-42C32-41 38-24 46-14C62-14 78-4 76 14C74 28 56 30 40 26C24 28 6 30-10 24C-24 18-30 6-30-8Z',
      'camel',
      7
    ) +
    k.clip(
      'M-30-8C-30-34-8-44 12-42C32-41 38-24 46-14C62-14 78-4 76 14C74 28 56 30 40 26C24 28 6 30-10 24C-24 18-30 6-30-8Z',
      k.oval(66, 10, 27, 23, '#f7d9ac')
    ) +
    k.oval(54, -1, 3.6, 5, '#9c6236') +
    k.oval(68, 1, 3.2, 4.6, '#9c6236') +
    k.line(k.d`M40 26C52 ${30 - 4 * smug} 66 ${30 - 5 * smug} 75 ${18 - 6 * smug}`, brown, 4) +
    k.oval(12, 9, 9, 6.5, blush, 0.85) +
    eye(k, 31, -14, 9.5, lids) +
    eye(k, 5, -13, 12, lids) +
    k.line('M-6-17L-13-20M-5-12L-12-12M41-17L47-21', brown, 3) +
    // A hat for bad weather: short in front, long behind. The brows are drawn over its brim.
    k.at(
      0,
      -7,
      k.solid(
        'M-44-20C-56-14-62-4-58 4C-50 2-42-8-34-24C-6-36 26-38 50-28C54-34 50-38 44-40C40-66 20-76 0-74C-24-72-38-52-36-30Z',
        'gold',
        6
      ) +
        k.line('M-24-54Q-15-66 0-67', '#ffffff', 5, 0.75) +
        k.line('M-35-27C-8-40 22-43 45-37', '#c98325', 3.6, 0.7)
    ) +
    k.line(brow(4, -32, 11) + brow(33, -31, 7), brown, 4.6);
  // Where the tail holds the umbrella: beside the hind leg, or in a wide bow up over the back.
  const by = (a, b, c) => (1 - raise) ** 2 * a + 2 * (1 - raise) * raise * b + raise ** 2 * c;
  const grip = [by(-128, -152, -14), by(-141, -220, -164)];
  const angle = k.lerp(180 + 3 * k.swing(t, 3), 366, raise);
  const a = (Math.PI / 180) * angle;
  // The middle of its crook, where the tail goes through.
  const hook = [
    grip[0] - 12 * Math.cos(a) - 6 * Math.sin(a),
    grip[1] - 12 * Math.sin(a) + 6 * Math.cos(a),
  ];
  const tail = k.d`M-86 -124C${by(-98, -120, -112)} ${by(-164, -190, -196)} ${hook[0] - by(10, -20, 40)} ${hook[1] - by(30, 10, 34)} ${hook[0]} ${hook[1]}`;
  const carried =
    k.line(tail, '#8a5a34', 11) +
    k.at(-0.8, -1, k.line(tail, '#c98f58', 7.5)) +
    k.at(...hook, k.solid('M-6-4C-11 5-9 17-1 24C8 17 11 5 6-4Z', '#8a5130', 2), {
      angle: by(-20, 60, 118),
    }) +
    // Halfway it points at us, so it looks shorter.
    k.at(...grip, umbrella(k, open), { angle, sy: 1 - 0.5 * Math.sin(Math.PI * raise) });
  const [behind, before] = lifebelt(k);
  return (
    leg(-36, true) +
    leg(86, true) +
    carried +
    k.at(122, -112, behind, { angle: -7 }) +
    k.line(neck, '#a96f3d', 44) +
    k.at(-3, -2, k.line(neck, 'camel', 36)) +
    k.solid(
      'M-94-96C-108-126-94-148-78-152C-72-194-34-196-26-156C-18-150-6-150 2-154C10-196 48-196 54-154C72-146 88-134 92-114C96-90 88-76 66-70C20-60-44-60-70-70C-84-76-90-84-94-96Z',
      'camel',
      10
    ) +
    k.path(
      'M-73-160C-68-190-38-190-30-160C-42-170-62-170-73-160ZM6-162C14-190 42-190 50-160C40-170 18-171 6-162Z',
      '#a96f3d',
      0.8
    ) +
    k.line('M-82-124Q-80-138-70-142', '#ffe9c4', 5, 0.6) +
    leg(-66, false) +
    k.at(58, -90, k.at(-58, 90, leg(58, false)), { angle: -15 * paw }) +
    k.at(122, -112, before, { angle: -7 }) +
    k.at(130, -186, head, { angle: nod - 5 * smug })
  );
}
/**
 * A lizard on holiday in a deckchair that stands at 0 0, and looks to the left. `lifted` 0…1 pushes the
 * sunglasses up, `laugh` opens its mouth, `wet` 0…1 lets everything hang.
 */
function sunbather(k, t, { lifted = 0, laugh = 0, wet = 0, gasp = 0, sip = 0 }) {
  const [green, dark] = ['#6fc08a', '#2f7a5c'];
  const cloth =
    'M44-84C30-52 4-30-22-26C-34-24-44-26-50-30L-54-20C-44-12-30-12-18-14C12-20 42-44 56-78Z';
  const shakes = laugh * 1.6 * k.swing(t, 16);
  const tail = k.d`M20 -40C44 -46 64 -34 60 -16Q${58 + 5 * k.swing(t, 3)} -6 ${68 + 5 * k.swing(t, 3)} -4`;
  const head =
    k.solid(
      'M22 0C22-18 8-27-7-26C-26-25-39-13-40 2C-41 13-30 18-15 18H6C16 18 22 10 22 0Z',
      'lizard',
      5
    ) +
    k.oval(-34, -3, 1.8, 1.8, dark) +
    k.oval(4, 6, 6.5, 4.6, blush, 0.8) +
    (gasp > 0.5
      ? k.oval(-24, 8, 6, 5.5, '#7a2418')
      : laugh > 0.5
        ? k.path('M-39 4C-28 7-14 6-3 1C-4 12-14 16-24 15C-32 15-38 11-39 4Z', '#7a2418') +
          k.path('M-31 13C-26 8-16 7-11 11C-16 15-26 16-31 13Z', blush)
        : k.line(
            k.d`M-38 ${5 + 4 * wet}C-28 ${9 - 5 * wet} -14 ${9 - 3 * wet} -4 ${4 + 5 * wet}`,
            brown,
            3.4
          )) +
    (lifted > 0.3 || wet > 0.3
      ? eye(k, -11, -8, 8.5, { look: [-1, -0.2], wide: 1 + 0.2 * gasp })
      : '') +
    k.at(
      4 * lifted,
      -16 * lifted + 11 * wet,
      k.line('M-6-10L18-13', '#24284a', 4) +
        k.solid('M-26-14H1C3-14 3-2-6 0C-14 2-24-2-26-14Z', 'navy', 2) +
        k.line('M-26-12L-31-11', '#24284a', 4) +
        k.at(-31, -13, k.path('M0 0H-7C-7 8-4 10-1 9C1 8 1 4 0 0Z', '#24284a'), {
          sx: 1 - 0.6 * lifted,
        }) +
        k.line('M-20-11L-15-4', '#ffffff', 2.8, 0.7),
      { angle: 10 * lifted - 14 * wet }
    );
  // The glass stands on its belly, or comes up to its mouth.
  const glass = [k.lerp(-26, -13, sip), k.lerp(-46, -52, sip)];
  const drink =
    k.line('M2-20L7-36', 'coral', 4) +
    k.solid('M-12-24H12L8 0Q7 3 4 3H-4Q-7 3-8 0Z', '#ffd27a', 3) +
    k.oval(0, -24, 12, 3.4, '#fff1c4') +
    k.solid(k.disc(-11, -25, 7), 'orange', 2);
  return (
    k.shadow(0, 0, 58) +
    k.line('M-46-2L40-62M34-2L-30-34', '#7a4a2a', 7) +
    k.line(tail, dark, 13) +
    k.at(-1, -1, k.line(tail, green, 9)) +
    k.solid(cloth, 'paper', 4) +
    k.clip(
      cloth,
      k.line('M58-62L40-78M38-34L22-54M10-14L0-32M-22-6L-26-32M-48-8L-44-34', 'coral', 11)
    ) +
    k.at(
      shakes,
      0,
      limb(k, 'M-2-38C-22-52-32-40-42-38', green, dark, 13) +
        k.solid('M34-66C40-46 20-24-6-24C-20-24-24-34-12-40C4-46 8-62 18-72Z', 'lizard', 5) +
        k.path('M20-62C20-44 4-34-10-32C-2-40 8-50 12-64Z', '#e4f7d0', 0.9) +
        limb(k, 'M-4-32C-22-40-30-28-46-46', green, dark, 13) +
        k.solid('M-54-50C-56-58-48-60-44-54L-38-44C-38-38-46-36-50-42Z', 'lizard', 2.5) +
        k.at(26, -80, head, { angle: -4 * laugh + 6 * wet + 3 * shakes }) +
        k.at(...glass, drink, { angle: 6 - 16 * sip }) +
        limb(
          k,
          k.d`M24-56C16-40 ${glass[0] + 12} ${glass[1] + 22} ${glass[0] + 7} ${glass[1] - 2}`,
          green,
          dark,
          11
        )
    )
  );
}

const camelPaints = (k) =>
  // The far side of the canopy lies in the shade.
  `<linearGradient id="${k.id('dim')}"><stop offset=".55" stop-color="#8a4f9e" stop-opacity="0"/><stop offset="1" stop-color="#5a3a8e" stop-opacity=".36"/></linearGradient>` +
  k.gradient('camel', ['#f3cb93', '#d9a066', '#ab7241']) +
  k.gradient('lizard', ['#a5e09c', '#5fb983', '#348468']) +
  k.gradient('sand', ['#ffdf9e', '#f6b96a', '#e0904a'], 'x2=".2" y2="1"');

// ---- zawór: a valve with the sea on one side, and who is in charge of it ----

/** A path around an ellipse with its middle at 0 0. */
const loop = (k, rx, ry) => k.d`M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0Z`;

/** The hand wheel of a valve around 0 0, seen from a little above. It goes round with `turn`. */
function handWheel(k, rx, ry, turn) {
  const p = (i, far) => {
    const a = 2 * Math.PI * (turn + i);
    return [far * rx * Math.cos(a), far * ry * Math.sin(a)];
  };
  const spokes = range(5)
    .map((i) => k.d`M0 0L${p(i / 5, 1)[0]} ${p(i / 5, 1)[1]}`)
    .join('');
  const notches = range(12)
    .map((i) => {
      const [[ax, ay], [bx, by]] = [p((i + 0.5) / 12, 0.93), p((i + 0.5) / 12, 1.07)];
      return k.d`M${ax} ${ay}L${bx} ${by}`;
    })
    .join('');
  const ring = loop(k, rx, ry);
  return (
    k.at(0, 8, k.line(ring, '#7d1f29', 16)) +
    k.at(0, 5, k.line(spokes, '#8f262d', 10)) +
    k.line(spokes, '#d8453e', 8) +
    k.line(ring, '#8f262d', 17) +
    k.at(-0.5, -1.5, k.line(ring, '#d8453e', 13)) +
    k.at(-0.5, -1.5, k.line(notches, '#8f262d', 3.6, 0.6)) +
    k.solid(loop(k, 22, 9), '#c0823a', 0) +
    k.at(0, -5, k.solid(loop(k, 22, 9), 'gold', 3)) +
    k.line(
      k.d`M${-0.96 * rx} ${0.14 * ry}Q${-0.86 * rx} ${0.62 * ry} ${-0.5 * rx} ${0.84 * ry}`,
      '#ffb3a1',
      4.5,
      0.85
    )
  );
}

/**
 * A hamster with its feet at 0 0 that runs to the right. `step` is the phase of its legs, `pace` 0…1 how
 * far they reach.
 */
function hamster(k, { step = 0, pace = 1, joy = 0, shut = 0, tilt = 0, look = [0.8, -0.1] }) {
  const dark = '#b87238';
  const leg = (x, shift, far) => {
    const fx = x + 15 * pace * Math.sin(2 * Math.PI * (step + shift));
    const up = 9 * pace * Math.max(0, Math.cos(2 * Math.PI * (step + shift)));
    return (
      k.line(k.d`M${x} -22L${fx} ${-6 - up}`, far ? '#a8642f' : dark, 13) +
      k.solid(k.pill(fx + 4, -4 - up, 21, 10, 5), far ? '#e08f86' : '#ffb7a6', 2)
    );
  };
  const head =
    k.solid(k.disc(-6, -84, 12), 'hamster', 3) +
    k.oval(-5, -83, 7, 7.5, '#ffab9d') +
    k.solid(k.disc(36, -87, 10), 'hamster', 3) +
    k.oval(37, -86, 5.6, 6, '#ffab9d') +
    k.solid(
      'M16-94C44-94 60-76 62-54C63-32 46-22 20-22C-8-22-22-36-22-56C-22-78-8-94 16-94Z',
      'hamster',
      6
    ) +
    k.path(
      'M30-56C46-58 62-52 61-42C58-28 42-23 24-24C4-24-6-32-2-44C4-54 18-52 30-56Z',
      '#fff3df'
    ) +
    k.oval(1, -44, 9, 7, blush, 0.8) +
    k.oval(54, -46, 6.5, 5.6, blush, 0.8) +
    eye(k, 14, -61, 9.5, { look, joy, shut }) +
    eye(k, 38, -61, 8.5, { look, joy, shut }) +
    k.path('M-20-68C0-84 38-86 58-70L60-61C38-76 0-75-22-58Z', 'blue') +
    k.line('M-21-63C-1-79 38-81 59-65.500', '#ffffff', 2.6, 0.9) +
    k.oval(28, -50, 5.4, 4.2, '#e8736f') +
    k.path('M18-44Q29-40 40-44Q39-31 29-31Q19-31 18-44Z', '#7a2418') +
    k.path('M25-43.4H35V-38Q30-36 25-38Z', '#ffffff');
  return (
    leg(18, 0.5, true) +
    leg(-22, 0, true) +
    k.solid(k.disc(-46, -28, 8), 'hamster', 2) +
    k.solid(
      'M-4-66C26-66 38-48 36-30C34-10 16-6-8-6C-34-6-48-18-48-34C-48-54-30-66-4-66Z',
      'hamster',
      6
    ) +
    k.path('M28-22C20-10 4-8-12-8C-26-8-36-12-40-20C-24-26 8-30 28-22Z', '#fff3df') +
    leg(20, 0, false) +
    leg(-20, 0.5, false) +
    k.at(16, -40, k.at(-16, 40, head), { angle: tilt })
  );
}

/**
 * Somebody in the crowd behind the valve: a fish around 0 0 that swims to the right, 70 px long. `flat`
 * 0…1 presses its face against a wall, `wag` -1…1 moves its tail.
 */
function crowdFish(k, tone, { look = [0.7, 0], flat = 0, joy = 0, wag = 0 }) {
  const nose = k.lerp(34, 25, flat);
  const cheek = k.lerp(14, 23, flat);
  // There are many of them, so they have to do with a simpler eye.
  const x = k.lerp(12, 9, flat);
  const sight = joy
    ? eye(k, x, -6, 9.5, { joy })
    : k.oval(x, -6, 9.5, 11, '#fffaf0') +
      k.oval(x + 2.2 * look[0], -6 + 2.2 * look[1], 6.8, 7.8, brown) +
      k.oval(x - 2.2 + 2.2 * look[0], -9 + 2.2 * look[1], 2.5, 2.7, '#ffffff') +
      k.line(k.d`M${x - 9.5} -9C${x - 7.5} -20 ${x + 7.5} -20 ${x + 9.5} -9`, brown, 2.3);
  return (
    k.at(-20, 1, k.path('M4 0C-6-10-14-24-26-21C-21-8-21 9-26 22C-14 25-6 11 4 0Z', tone), {
      sx: 1 - 0.28 * Math.abs(wag),
      angle: 9 * wag,
    }) +
    k.path('M-8-20C-6-34 8-38 18-33C13-28 14-22 16-18Z', tone) +
    k.solid(
      k.d`M-26 1C-20 -20 0 -27 ${cheek - 4} -24C${nose - 3} -22 ${nose} -12 ${nose} 1C${nose} 14 ${nose - 4} 23 ${cheek - 6} 24C-2 26 -20 20 -26 1Z`,
      tone,
      6
    ) +
    k.path('M-10 6C-20 6-24 14-22 20C-12 22-4 16-2 9Z', '#ffffff', 0.35) +
    k.oval(3, 9, 6.5, 4.8, blush, 0.8) +
    sight +
    (flat > 0.5
      ? k.oval(nose - 3, 8, 3.2, 6, '#7a2418')
      : k.line(k.d`M${nose - 13} 9Q${nose - 7} 13 ${nose - 3} 7`, brown, 3))
  );
}

/**
 * A frog that waits for the wave, with its feet at 0 0, 74 px tall. `ride` 0…1 spreads its arms,
 * `carry` 0…1 holds them up.
 */
function surfer(k, { look = [-1, 0], joy = 0, shut = 0, ride = 0, carry = 0, step = 0 }) {
  const [green, deep] = ['#7fcf86', '#3f8f5e'];
  const arm = (side) => {
    const rest = [side * 25, -13];
    const wide = [side * 34, -36 - 6 * side];
    const high = [side * 24, -72];
    const to = rest.map((v, i) => k.lerp(k.lerp(v, wide[i], ride), high[i], carry));
    const bend = [
      side * (27 + 4 * Math.max(ride, carry)),
      k.lerp(-26, -40, Math.max(0.4 * ride, carry)),
    ];
    return (
      limb(k, k.d`M${side * 14} -29Q${bend[0]} ${bend[1]} ${to[0]} ${to[1]}`, green, deep, 9) +
      k.solid(k.disc(to[0], to[1], 5.5), 'frog', 1.5)
    );
  };
  const leg = (side) => {
    const up = 5 * Math.max(0, side * step);
    return (
      limb(k, k.d`M${side * 11} -14Q${side * 22} -12 ${side * 13} ${-4 - up}`, green, deep, 10) +
      k.solid(k.pill(side * 16, -3 - up, 21, 8, 4), 'frog', 1.5)
    );
  };
  return (
    both(leg) +
    k.solid('M0-40C15-40 20-28 19-19C18-8-18-8-19-19C-20-28-15-40 0-40Z', 'frog', 4) +
    k.clip(
      'M0-40C15-40 20-28 19-19C18-8-18-8-19-19C-20-28-15-40 0-40Z',
      k.path('M-24-20H24V0H-24Z', 'coral') +
        k.line('M-16-13v.1M-4-15v.1M8-13v.1M17-16v.1', '#ffe3c8', 4)
    ) +
    both(
      (side) =>
        k.solid(k.disc(14 * side, -64, 11), 'frog', 2.5) +
        eye(k, 14 * side, -64, 7.8, { look, joy, shut })
    ) +
    k.solid(
      'M0-63C18-63 29-55 29-46C29-35 14-31 0-31C-14-31-29-35-29-46C-29-55-18-63 0-63Z',
      'frog',
      4
    ) +
    both((side) => k.oval(21 * side, -45, 5, 3.6, blush, 0.85)) +
    (joy > 0.5
      ? k.path('M-15-48Q0-43 15-48Q12-35 0-35Q-12-35-15-48Z', '#7a2418')
      : k.line('M-15-46Q0-37 15-46', '#2f6b47', 3)) +
    both(arm)
  );
}
/** Its board, 96 px long, around 0 0. */
const surfboard = (k) =>
  k.solid('M-48 0C-40-7-10-7 14-6C32-5 44-3 48 0C44 4 32 6 14 6C-10 7-40 7-48 0Z', 'gold', 2.5) +
  k.path('M-14-6.4H-4V6.500H-14ZM4-6.2H9V6.3H4Z', 'coral');

/** The brass body of a valve on a pipe with its axis at 0 0. The window in it is 104 px wide. */
const valveBody = (k) =>
  k.solid(
    'M-92-60C-74-60-66-74-52-88C-38-100-29-104-28-122H28C29-104 38-100 52-88C66-74 74-60 92-60V60C74 60 66 68 52 78C26 96-26 96-52 78C-66 68-74 60-92 60Z',
    'brass',
    [9, 10]
  ) +
  k.line('M-66-58C-52-74-36-86-27-94', '#fff6d2', 7, 0.8) +
  k.solid(k.pill(0, -120, 74, 20, 7), 'brass', 4) +
  k.line('M-26-124H-4', '#fff6d2', 4, 0.8);

const valvePaints = (k) =>
  k.gradient('hamster', ['#ffdca3', '#f0b062', '#c67d3b']) +
  k.gradient('frog', ['#b4e8a4', '#7fcf86', '#4fa56c']) +
  k.gradient('brass', ['#ffe594', '#f1b845', '#c07d2b']) +
  k.gradient('sea', ['#8fd3f8', '#4f9fe4', '#2f76c2'], 'x2="0" y2="1"') +
  k.gradient('dry', ['#e6e0ef', '#fbf3e6', '#f3dfc6'], 'x2="0" y2="1"');

// ---- pokrętło: the knob of a radio and who lives behind it ----

/** A knob, 128 px wide, around 0 0. `turn` is where it points, 0 is up. */
function knob(k, turn) {
  const grooves = range(24).map((i) => {
    const a = (2 * Math.PI * i) / 24;
    return k.d`M${52 * Math.sin(a)} ${-52 * Math.cos(a)}L${61 * Math.sin(a)} ${-61 * Math.cos(a)}`;
  });
  return (
    k.at(6, 9, k.path(k.disc(0, 0, 63), '#4a1533', 0.22)) +
    k.solid(k.disc(0, 0, 64), '#c23f35', 7) +
    k.at(0, 0, k.line(grooves.join(''), '#8e2a29', 5), { angle: 360 * turn }) +
    k.at(1.5, 3, k.path(k.disc(0, 0, 49), '#7d1f23', 0.45)) +
    k.solid(k.disc(-1, -1.5, 48), 'coral', 7) +
    k.line('M-34-17C-30-29-21-36-10-39', '#ffd6c4', 7, 0.85) +
    k.at(0, 0, k.line('M0-15V-38', '#a83227', 12.5) + k.line('M-0.6-15.6V-38.4', '#fff8ea', 9), {
      angle: 360 * turn,
    })
  );
}

/** A radio with its loudspeaker on the left and the scale of its knob around `dial`. */
function radio(k, [dx, dy], beat) {
  const p = (turn, far) => [
    dx + far * Math.sin(2 * Math.PI * turn),
    dy - far * Math.cos(2 * Math.PI * turn),
  ];
  const where = (i) => -0.36 + 0.072 * i;
  const ticks = range(11).map((i) => {
    const [[ax, ay], [bx, by]] = [p(where(i), 74), p(where(i), i % 2 ? 80 : 85)];
    return k.d`M${ax} ${ay}L${bx} ${by}`;
  });
  const numbers = [0, 2, 4, 6, 8, 10].map((v) => k.write(v, ...p(where(v), 100), 17, 'navy', 24));
  const slats = range(9).map((i) => k.d`M40 ${108 + 17 * i}H210`);
  return (
    k.line('M78 306L68 326M402 306L412 326', '#7a4526', 15) +
    k.at(6, 12, k.path(k.pill(240, 176, 436, 268, 46), '#4a1533', 0.16)) +
    k.solid(k.pill(240, 176, 436, 268, 46), 'cabinet', 13) +
    k.line('M58 58H190', '#ffe3bd', 7, 0.6) +
    k.inset(k.pill(240, 178, 396, 226, 28), 'cream', 7) +
    k.solid(k.disc(125, 178, 80), 'teal', 7) +
    k.inset(
      k.disc(125, 178, 68),
      '#1f5a63',
      6,
      k.line(slats.join(''), '#2f7d84', 8) +
        k.at(125, 178, k.oval(0, 0, 34, 34, '#174a53') + k.solid(k.disc(0, 0, 20), 'teal', 4), {
          scale: 1 + 0.12 * beat,
        })
    ) +
    k.line(ticks.join(''), 'navy', 5) +
    numbers.join('')
  );
}

/** A cap that keeps the hair dry, on a head whose top is at 0 0. */
const showerCap = (k) =>
  k.solid('M-33 22C-38-6-22-24 0-24C22-24 38-6 33 22Z', 'sky', 4) +
  k.line('M-14-10v.1M8-14v.1M20 2v.1M-22 6v.1M-2 4v.1', '#ffffff', 6, 0.9) +
  k.line('M-33 22Q-28 14-22 22T-11 22T0 22T11 22T22 22T33 22', '#ffffff', 7);

const radioPaints = (k) =>
  k.gradient('cabinet', ['#e8a765', '#b96c3a', '#824423']) +
  k.gradient('mouse', ['#e9dfd9', '#c6b6b0', '#9d8882']) +
  k.gradient('home', ['#a9e3dc', '#56b7b4', '#2a848b']);

// ---- kran: a swan and the love of its life ----

/**
 * A swan that swims with its chest at 196 262 and looks to the right. `bow` 0…1 bends its neck into one
 * half of a heart, `love` 0…1 makes it blush, `gasp` opens its beak, `ruffled` 0…1 wets its head.
 */
function swan(k, t, options) {
  const {
    bow,
    love = 0,
    gasp = 0,
    joy = 0,
    shut = 0,
    ruffled = 0,
    look = [0, 0],
    tall = 0,
  } = options;
  const lilac = '#b9a6cf';
  const from = [190, 266, 124, 214, 212, 170, 184, 104 - 16 * tall];
  const to = [190, 266, 88, 196, 104, 36, 192, 86];
  const n = from.map((v, i) => k.lerp(v, to[i], bow));
  const neck = k.d`M${n[0]} ${n[1]}C${n[2]} ${n[3]} ${n[4]} ${n[5]} ${n[6]} ${n[7]}`;
  const lift = 2.5 * k.swing(t, 3) + 9 * ruffled;
  // A folded wing: its front is round, its back ends in three long feathers.
  const wing =
    k.solid(
      'M186 248C200 268 180 290 146 290C126 290 110 284 98 274C86 274 74 264 66 252C52 246 42 232 36 212C52 226 70 232 88 232C116 224 164 222 186 248Z',
      'plume',
      7,
      lilac
    ) + k.line('M98 273C112 274 126 270 136 262M67 251C84 256 104 254 118 246', '#cdbcdd', 4, 0.8);
  // Wet feathers that stick out behind its head.
  const wisps = range(3).map((i) => {
    const [px, py] = [-18 + 7 * i, -14 - 5 * i];
    return k.d`M${px} ${py}Q${px - 10} ${py - 8} ${px - 15 + 5 * i} ${py - 20 + 3 * k.swing(t, 9, 0.2 * i)}`;
  });
  const head =
    (ruffled > 0.05 ? k.at(0, 0, k.line(wisps.join(''), '#d9cbe6', 6), { opacity: ruffled }) : '') +
    k.at(12, 8, k.solid('M0 0C10 4 24 6 36 5C30 13 12 16-2 10Z', '#d9702a', 2), {
      angle: 22 * gasp,
    }) +
    k.solid(
      'M2-24C18-24 28-12 27 2C26 16 13 23-1 22C-17 21-27 12-27-2C-27-16-15-24 2-24Z',
      'plume',
      5,
      lilac
    ) +
    k.path('M13-14C22-14 27-6 26 4C24 12 18 15 11 14C17 8 18-6 13-14Z', '#3a2b3c') +
    k.solid('M17-10C30-11 44-2 54 8C44 13 28 14 16 11C20 4 20-4 17-10Z', 'orange', [2, 3]) +
    k.line('M29-3L33-2', '#9c4a14', 3) +
    k.oval(-6, 11, 9, 6.4, blush, 0.4 + 0.55 * love) +
    eye(k, -1, -5, 10.5, { look, joy, shut, wide: 1 + 0.18 * gasp }) +
    (joy > 0.5 || shut > 0.6 ? '' : k.line('M-10-12L-16-17M-12-7L-18-9', brown, 2.8));
  return (
    k.solid('M78 272C48 268 24 252 14 228C36 236 70 236 98 250Z', 'plume', 4, lilac) +
    k.line(neck, '#cbbada', 33) +
    k.at(-2.5, -2, k.line(neck, '#fffaf9', 26)) +
    k.solid(
      'M44 268C50 236 98 222 146 230C170 216 216 224 216 258C216 304 60 320 44 268Z',
      'plume',
      10,
      lilac
    ) +
    k.at(176, 262, k.at(-176, -262, wing), { angle: lift }) +
    k.at(n[6], n[7], head, { angle: k.lerp(-3, 38, bow) + 2.5 * k.swing(t, 2), scale: 1.28 })
  );
}

/**
 * The tap: a neck like that of a swan, the other half of the heart, and a handle for the cold and one for
 * the hot water. It stands at 290 306. `turn` in degrees opens them.
 */
function swanTap(k, turn = 0) {
  const neck = 'M290 284V262C390 192 376 34 290 72C268 82 262 98 262 118';
  const handleOf = (x, tone) =>
    k.line(k.d`M${x} 282V262`, '#76829a', 15) +
    k.at(-1, 0, k.line(k.d`M${x} 282V262`, 'chrome', 11)) +
    k.at(
      x,
      256,
      k.at(1.5, 3, k.path(k.scallop(0, 0, 20, 6), '#4a1533', 0.16)) +
        k.solid(k.scallop(0, 0, 20, 6), 'plume', 4, '#a99bc4') +
        k.solid(k.disc(0, 0, 10.5), tone, 2.5) +
        k.oval(-3.4, -3.6, 3, 2.2, '#ffffff', 0.7),
      { angle: turn }
    );
  return (
    k.line(neck, '#76829a', 40) +
    k.at(-1, -1.5, k.line(neck, 'chrome', 34)) +
    k.line('M314 232C358 184 356 110 334 82M324 73C310 62 288 66 275 82', '#ffffff', 7.5, 0.95) +
    k.solid(k.pill(262, 122, 50, 20, 7), 'chrome', 4) +
    k.line('M246 119H262', '#ffffff', 4, 0.9) +
    k.solid(k.pill(290, 281, 138, 26, 13), 'chrome', 6) +
    k.line('M236 275H262', '#ffffff', 5, 0.9) +
    k.solid('M264 306V276C264 256 316 256 316 276V306Z', 'chrome', 7) +
    k.line('M275 270V292', '#ffffff', 6, 0.85) +
    k.solid(k.pill(290, 303, 84, 17, 8), 'chrome', 4) +
    handleOf(234, 'blue') +
    handleOf(346, 'red')
  );
}

const swanPaints = (k) =>
  k.gradient('plume', ['#ffffff', '#fffafa', '#dccfe8']) +
  k.gradient('chrome', ['#f8fbfc', '#c3cfdb', '#8a99ae']) +
  k.gradient('tub', ['#ffffff', '#fdf3ee', '#e3c9cf'], 'x2="0" y2="1"');

// ---- rura: a dachshund in a bent pipe ----

/** A shape along a curve through three points that gets thinner from `w0` to `w1`: a tail. */
function taper(k, [a, b, c], w0, w1) {
  const steps = 8;
  const at = (u) => [0, 1].map((i) => (1 - u) ** 2 * a[i] + 2 * (1 - u) * u * b[i] + u * u * c[i]);
  const edge = (side) =>
    range(steps + 1).map((i) => {
      const u = i / steps;
      const [p, q] = [at(Math.max(0, u - 0.02)), at(Math.min(1, u + 0.02))];
      const far = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const w = (side * k.lerp(w0, w1, u)) / 2;
      const [x, y] = at(u);
      return [x - (w * (q[1] - p[1])) / far, y + (w * (q[0] - p[0])) / far];
    });
  const [one, other] = [edge(1), edge(-1).reverse()];
  const start = k.d`M${one[0][0]} ${one[0][1]}${soften(k, one)}`;
  return `${start}${k.d`A${w1 / 2} ${w1 / 2} 0 0 0 ${other[0][0]} ${other[0][1]}`}${soften(k, other)}Z`;
}

/**
 * The head of a dachshund around 0 0, that looks to the right. `hunt` 0…1 draws its brows down, `open`
 * its mouth, `yelp` lets it howl, `perk` lifts its ears.
 */
function dachshund(k, t, options) {
  const { look = [0, 0], hunt = 0, open = 0, yelp = 0, perk = 0, joy = 0, shut = 0 } = options;
  const jaw = 26 * Math.max(open, yelp);
  const ear = (x, y, size, tone) =>
    k.at(
      x,
      y,
      k.solid('M8-6C-8-16-26-6-34 16C-42 40-38 62-24 64C-10 64 0 44 6 26C12 12 14 2 8-6Z', tone, 5),
      {
        angle: 34 * perk + 3 * k.swing(t, 4),
        scale: size,
      }
    );
  const skull =
    'M-32-2C-34-32-10-44 12-38C27-34 32-22 42-16C58-13 76-9 82 2C87 13 78 22 64 22C48 23 34 24 18 28C-10 34-30 22-32-2Z';
  const brow = (x, y, w, up) =>
    k.d`M${x - w} ${y - 4 * hunt - 3 * yelp * up}Q${x} ${y - 5 + 2 * hunt - 5 * yelp} ${x + w} ${y + 6 * hunt + 3 * yelp * up}`;
  return (
    ear(20, -26, 0.8, '#2a2433') +
    k.at(
      20,
      16,
      k.solid('M-6-2C10 6 32 6 48 0C52 6 46 14 36 15C20 17 0 14-8 8Z', 'tan', 3) +
        (jaw > 3 ? k.path('M0 1C14 7 30 6 42 1C40 8 30 11 20 11C10 11 2 7 0 1Z', '#f0837c') : ''),
      { angle: jaw }
    ) +
    (jaw > 3
      ? k.path(
          k.d`M18 14L64 12L${56 - 0.3 * jaw} ${20 + 0.62 * jaw}C40 ${20 + 0.4 * jaw} 26 24 18 14Z`,
          '#6e1f22'
        )
      : '') +
    k.solid(skull, 'soot', 7) +
    k.clip(
      skull,
      k.path('M26 2C40-8 70-10 92 2V34H6C12 20 14 10 26 2Z', 'tan') + k.oval(10, 34, 26, 15, 'tan')
    ) +
    k.oval(79, -3, 11, 9, '#241c28') +
    k.oval(75, -6.5, 4, 2.6, '#ffffff', 0.75) +
    k.oval(16, 11, 8.5, 6, blush, 0.85) +
    eye(k, 36, -15, 9.5, {
      look,
      joy,
      shut,
      wide: 1 + 0.15 * yelp,
      lid: 0.22 * hunt,
      slant: 0.6 * hunt,
      skin: '#37303f',
    }) +
    eye(k, 9, -13, 12.5, {
      look,
      joy,
      shut,
      wide: 1 + 0.15 * yelp,
      lid: 0.22 * hunt,
      slant: 0.6 * hunt,
      skin: '#37303f',
    }) +
    (joy > 0.5 || shut > 0.6 ? k.line('M-4-10Q9-26 22-10M27-13Q36-25 45-13', '#f0b06c', 4.6) : '') +
    k.line(brow(8, -32, 10, -1) + brow(36, -31, 7, 1), '#e09a55', 6) +
    (jaw > 3 ? '' : k.line('M34 17C48 21 62 20 72 13', brown, 3.8)) +
    ear(-14, -20, 1, 'soot')
  );
}

const pipePaints = (k) =>
  water(k) +
  k.gradient('copper', ['#ffc79b', '#ea9058', '#b75f36'], 'x2=".25" y2="1"') +
  // The pipe and the lump in it share one paint across the stage.
  k.gradient(
    'long',
    ['#ffcfa6', '#ea9058', '#ad5830'],
    'gradientUnits="userSpaceOnUse" x1="150" y1="50" x2="196" y2="310"'
  ) +
  k.gradient('soot', ['#5f566c', '#3b3447', '#26202e']) +
  k.gradient('tan', ['#ffcf94', '#e6a05c', '#c07838']);

export const pictures = {
  // A vampire has to be in bed before the sun gets there. Every morning it is a close thing: the light
  // comes across the country, and he has only as much night left as there is in front of him.
  zanim: {
    ms: 6500,
    still: 0.402,
    draw(t, k) {
      const paints = vampirePaints(k);
      const [opens, sees, runs, leaps, lands, slams] = [0.02, 0.2, 0.27, 0.36, 0.45, 0.475];
      const [bedX, bedY, bed] = [354, 324, 0.88];
      const size = 1.16;
      const rise = k.ramp(t, 0.13, 0.5) * (1 - k.ramp(t, 0.83, 0.95));
      const sunY = k.lerp(420, 212, rise);
      const open =
        0.93 * k.ramp(t, opens, opens + 0.05) * (1 - k.span(t, slams - 0.03, slams) ** 2);

      // He flies out to the moon. Then he runs, for in the air there is too much light, and leaps.
      const leap = k.span(t, leaps, lands);
      const x = track(k, t, [
        [opens + 0.04, bedX],
        [0.14, 156],
        [runs, 156],
        [leaps, 214],
        [lands, bedX],
      ]);
      const flies = k.hold(t, opens + 0.04, 0.12, sees + 0.01, runs - 0.01);
      const steps = k.span(t, runs, leaps);
      const dive = k.hold(t, leaps - 0.01, leaps + 0.025, lands - 0.025, lands);
      const y =
        k.lerp(326, 318, k.ramp(Math.abs(x - bedX), 60, 0)) -
        44 * size -
        (54 + 7 * k.swing(t, 14)) * flies -
        14 * Math.abs(Math.sin(2 * Math.PI * steps)) -
        44 * 4 * leap * (1 - leap);
      const hurry = k.hold(t, runs, runs + 0.03, lands - 0.02, lands);
      const fear = k.hold(t, sees, sees + 0.02, slams, slams + 0.02);
      const inside = k.ramp(t, lands - 0.02, lands);
      const paw = (side) => {
        const tremble = 4 * k.swing(t, 14);
        const rest = [
          k.lerp(47, 20, inside) * side,
          k.lerp(side < 0 ? -76 : -58, -46, inside) + tremble * side,
        ];
        const ahead = side < 0 ? [60, -78] : [48, -101];
        // On their way they pass below the chin, not across the face.
        const low = side < 0 ? 34 * 4 * dive * (1 - dive) : 0;
        return rest.map((v, i) => k.lerp(v, ahead[i], dive) + i * low);
      };
      const him = vampire(k, {
        wings: flies,
        flap: k.swing(t, 14, 0.25),
        flow: hurry,
        gasp: fear,
        perk: Math.max(fear * (1 - dive), 0.4 * flies),
        joy: flies > 0.4 && fear < 0.5 ? 1 : 0,
        look: fear > 0.3 ? [k.lerp(-1, 0.9, dive), 0.3] : [-0.8, -0.8],
        turn: k.lerp(-0.5 * flies, 0.7, hurry),
        step: hurry * k.swing(steps, 2) * (1 - dive),
        nod: -46 * dive,
        left: fear > 0.5 ? paw(-1) : undefined,
        right: fear > 0.5 ? paw(1) : undefined,
      });

      // The light is a dome around the sun and grows. It touches the tip of his cape, and never him.
      const sunX = 70;
      const far = track(k, t, [
        [0.13, 0],
        [0.24, 84],
        [runs, 104],
        [leaps, 150],
        [lands, 232],
        [slams, 280],
        [0.56, 700],
        [0.82, 700],
        [0.95, 0],
      ]);
      const hill = 'M0 298Q240 276 480 298V360H0Z';
      const soft = Math.min(1, far / 80);
      const rings = (faint) =>
        [
          [66, '#74509c', 0.55],
          [42, '#c4628f', 0.6],
          [20, '#ff9c84', 0.85],
        ]
          .map(([more, tone, strong]) => {
            const r = far + more * soft;
            return k.oval(sunX, sunY, r, r, tone, faint * strong);
          })
          .join('');
      const beams = range(11).map((i) => {
        const turn = (Math.PI * (i + 0.5 + k.swing(t, 1))) / 11;
        const p = (r, a) => k.d`${sunX - r * Math.cos(turn + a)} ${sunY - r * Math.sin(turn + a)}`;
        return `M${p(66, -0.03)}L${p(700, -0.055)}L${p(700, 0.055)}L${p(66, 0.03)}Z`;
      });
      const morning =
        far > 1
          ? rings(1) +
            k.path(hill, 'floor') +
            k.clip(hill, rings(0.45)) +
            k.clip(
              k.disc(sunX, sunY, far),
              k.path('M-10-10H490V370H-10Z', 'dawn') +
                k.oval(sunX, sunY, 330, 290, 'blaze') +
                k.path(beams.join(''), '#fffbe0', 0.4) +
                k.sun(sunX, sunY, 60, t) +
                k.path(hill, 'meadow')
            )
          : '';

      // The tip of his cape is still outside, and it has begun to smoke.
      const bang = k.shake(t, slams, slams + 0.12, 3);
      const caught = t > slams - 0.012 ? 1 - k.ramp(t, 0.6, 0.62) : 0;
      const tip =
        caught > 0
          ? k.at(
              bedX - 53,
              bedY - 34,
              k.solid('M8-22L-46-4Q-32 4-34 12Q-16 8 8 14Z', 'cape', 3) +
                k.path('M8-16L-30-3Q-18 1-20 7Q-10 5 8 9Z', 'red'),
              { sx: caught, angle: 4 * k.swing(t, 16) }
            )
          : '';
      const smoke = (px, py, from) =>
        range(3)
          .map((i) => {
            const u = k.span(t, from + 0.03 * i, from + 0.03 * i + 0.13);
            return k.puff(px - 6 * i, py - 46 * u, 17, u, { tone: '#e8dcea', opacity: 0.95 });
          })
          .join('');
      // One o'clock when he comes out, a few minutes to six when he leaps, and six when he is in bed.
      const alarm = k.clock(0, 0, 25, {
        time: track(k, t, [
          [0.1, 1],
          [0.36, 5.75],
          [slams, 6],
          [0.8, 6],
          [1, 13],
        ]),
        bells: true,
        tone: 'teal',
        ring: k.hold(t, slams + 0.03, slams + 0.05, 0.61, 0.64),
        t,
      });
      const box = (art) => k.at(bedX, bedY, art, { angle: 1.6 * bang, scale: bed });
      return (
        k.backdrop('night') +
        paints +
        k.moon(74, 70, 30) +
        morning +
        k.at(bedX, bedY - 286 * bed - 29 - 3 * Math.abs(bang), alarm, { angle: 5 * bang }) +
        box(coffin(k)) +
        (t > 0.07 && t < lands ? k.shadow(x, 328, 48 - 16 * Math.max(flies, dive), 0.8) : '') +
        smoke(x - 100, y - 16, 0.33) +
        k.at(x, y, k.at(0, 44, him), {
          angle: 11 * hurry * (1 - dive) + 58 * dive,
          scale: size,
          sx: 1 - 0.06 * inside,
        }) +
        smoke(x - 88, y - 22, 0.37) +
        tip +
        box(lid(k, open, { peep: k.hold(t, 0.63, 0.66, 0.79, 0.82), look: k.swing(t, 6) })) +
        smoke(bedX - 96, bedY - 42, 0.52) +
        k.puff(bedX - 68, 322, 26, k.span(t, slams, slams + 0.12)) +
        k.puff(bedX + 68, 322, 26, k.span(t, slams, slams + 0.12))
      );
    },
  },

  // Only she can get at the shower of the rain, and so she turns it off, for her child is getting wet.
  zakręcić: {
    ms: 6500,
    still: 0.585,
    draw(t, k) {
      const paints = giraffePaints(k) + water(k);
      const [grips, turns, off, lets] = [0.2, 0.22, 0.44, 0.66];
      const [next, here] = [0.79, 0.905];
      const [tapX, tapY, big] = [288, 118, 1.2];
      const spout = [tapX - 44 * big, tapY + 58 * big];
      const dry = k.ramp(t, off - 0.1, off + 0.06) * (1 - k.ramp(t, next + 0.03, here));
      const turned = k.ramp(t, turns, off);

      // The old cloud goes, and the next one is already on its way.
      const clouds = [
        {
          name: 'old',
          dx: 330 * k.ramp(t, next - 0.02, here),
          glad: k.ramp(t, off, off + 0.08),
          gasp: k.hold(t, off, off + 0.01, off + 0.07, off + 0.09),
          angle: 40 + 540 * turned,
          open: (born) => (born > 0.7 ? Number(t < 0.5) : 1 - k.ramp(born, turns, off - 0.03)),
        },
        { name: 'new', dx: -560 * (1 - k.ramp(t, next, here)), glad: 0, angle: 40, open: () => 1 },
      ].slice(0, t > next ? 2 : 1);
      const sky = clouds.map(({ dx, angle, ...cloud }) =>
        k.at(
          dx,
          0,
          k.at(400, 84 + 3 * k.swing(t, 1), rainCloud(k, { ...cloud, look: [-0.8, 0.5] }), {
            scale: 0.95,
          }) + k.at(tapX, tapY, rose(k, 'steel', 50) + handle(k, 36, angle), { scale: big })
        )
      );
      const rain = clouds.map(({ dx, open }) => k.at(dx, 0, shower(k, t, spout, 302, open)));

      // The tongue holds on to one of the four balls and goes round with it.
      const works = k.hold(t, turns, turns + 0.02, off, off + 0.02);
      const crank = (Math.PI / 180) * (40 + 540 * turned);
      const ball = [tapX + 35 * Math.sin(crank), tapY - 35 * Math.cos(crank)];
      const [headX, headY] = [
        90 + 5 * works * Math.sin(crank),
        136 - 5 * works * Math.cos(crank) + 2 * k.swing(t, 2),
      ];
      const out = k.ramp(t, grips - 0.06, grips) * (1 - k.ramp(t, lets - 0.05, lets));
      const mouth = [headX + 80, headY + 46];
      const tip = [k.lerp(mouth[0], ball[0], out), k.lerp(mouth[1], ball[1], out)];
      const bow = [k.lerp(mouth[0], tip[0], 0.5), k.lerp(mouth[1], tip[1], 0.5) + 26 * out];
      const lick = k.d`M${mouth[0]} ${mouth[1]}Q${bow[0]} ${bow[1]} ${tip[0]} ${tip[1]}`;
      const tongue =
        k.line(lick, '#7d3f7e', 17) +
        k.at(-1.2, -1.8, k.line(lick, '#bd74b5', 12.5)) +
        k.line(lick, '#8f4d8d', 3, 0.6);
      const glad = k.hold(t, lets - 0.02, lets, next + 0.02, next + 0.05);

      // What is left of the rain: a last drop on the nose of the little one, and a puddle.
      const falls = k.span(t, off + 0.005, off + 0.06);
      const plop = k.span(t, off + 0.06, off + 0.14);
      const puddle = 1 - 0.75 * k.hold(t, off, next, next + 0.02, 1);
      const wet = k.hold(k.after(t, 0.86), 0, 0.03, 0.56, 0.59);
      const child = {
        foot: [-34, 190],
        look: [0.7, -1],
        shut: wet,
        sad: wet,
        ears: -wet + 0.8 * k.hold(t, off + 0.02, off + 0.05, 0.82, 0.86),
        joy: k.hold(t, off + 0.08, off + 0.09, 0.82, 0.83),
        tilt: -9 * k.hold(t, off, off + 0.05, 0.82, 0.86) + 1.2 * wet * k.swing(t, 40),
      };
      const bright = k.ramp(t, off + 0.01, off + 0.11) * (1 - k.ramp(t, next - 0.055, next));
      return (
        k.backdrop('lilac', { to: 'sky', by: dry }) +
        paints +
        k.at(0, 0, rainbow(k, 252, 288, 208, k.ramp(t, off + 0.01, off + 0.11)), {
          opacity: 0.9 * bright,
        }) +
        k.at(0, 0, k.sun(k.lerp(290, 214, dry), k.lerp(110, 50, dry), 28, t), {
          opacity: k.ramp(dry, 0.1, 0.5),
        }) +
        k.oval(262, 326, 156 * puddle, 17 * puddle, '#5fa9e8', 0.55) +
        k.oval(238, 322, 96 * puddle, 7 * puddle, '#d9f0ff', 0.6) +
        sky.join('') +
        k.at(tapX, tapY, round(k, 58, 0.03, 0.03 + 0.36 * turned, { width: 10 }), {
          opacity: 1 - k.ramp(t, lets, lets + 0.04),
        }) +
        k.at(290, 284, giraffe(k, child), { sx: -0.6, sy: 0.6 }) +
        rain.join('') +
        (falls > 0 && falls < 1
          ? k.at(spout[0], k.lerp(spout[1] + 6, 288, falls * falls), drop(k), { scale: 1.1 })
          : '') +
        k.burst(spout[0], 296, 14, plop, {
          count: 5,
          from: -0.25,
          to: 0.25,
          tone: '#5fb0ee',
          width: 5,
        }) +
        k.at(
          headX,
          headY,
          giraffe(k, {
            foot: [-30, 250],
            lick: out > 0.02,
            look: out > 0.02 ? [0.9, 0.1] : [0.6, 0.9],
            cross: works,
            lids: 0.25 * works,
            sad: k.hold(k.after(t, 0.83), 0, 0.04, 0.29, 0.33),
            joy: glad,
            ears: 0.6 * glad + 0.1 * k.swing(t, 3),
          })
        ) +
        (out > 0.02 ? tongue : '')
      );
    },
  },

  // The oldest joke about a garden hose: the tap is turned on when somebody looks into the other end.
  odkręcić: {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const paints = lionPaints(k) + water(k);
      const [grabs, swings, open, hits, stops, shakes] = [0.14, 0.17, 0.26, 0.39, 0.62, 0.87];
      const [tapX, tapY, big] = [106, 134, 1.2];

      // The mouse hangs on to one of the balls, and its weight turns the tap.
      const pulls = k.span(t, swings, open) ** 2 * (1 - k.ramp(t, stops - 0.03, stops + 0.01));
      const angle = -180 * pulls - 7 * k.shake(t, open, open + 0.12, 2);
      const turned = (Math.PI / 180) * angle;
      const far = 0.8 * 36 * big;
      const ball = [tapX + far * Math.sin(turned), tapY - far * Math.cos(turned)];
      const jumps = k.ramp(t, grabs - 0.03, grabs + 0.02);
      const leaves = k.ramp(t, stops - 0.1, stops - 0.03);
      const hangs = jumps * (1 - leaves);
      const glee = 1 - k.hold(t, 0.04, 0.06, open - 0.01, open + 0.01);
      const prankster = mouse(k, t, {
        left: hangs > 0.6 ? [-7, -124] : [-13, -48],
        right: hangs > 0.6 ? [7, -124] : [13, -48],
        kick: hangs * k.swing(t, 10),
        turn: 0.7,
        look: [1, 0.1],
        laugh: glee,
        joy: glee,
      });
      const place = [
        k.lerp(46, ball[0], hangs),
        k.lerp(118, ball[1] + 88, hangs) -
          22 * (Math.sin(Math.PI * jumps) + Math.sin(Math.PI * leaves)) -
          3 * glee * (1 - hangs) * Math.abs(k.swing(t, 9)),
      ];

      // The end of the hose: down by his knee, or right in front of his eye.
      const jet = k.ramp(t, hits, hits + 0.02) * (1 - k.ramp(t, stops, stops + 0.03));
      const near = k.ramp(t, 0.1, 0.22) * (1 - k.ramp(t, stops + 0.03, 0.74));
      const rattle =
        4 * k.hold(t, 0.01, 0.03, 0.07, 0.09) * k.swing(t, 26) + 2 * jet * k.swing(t, 34);
      const end = [k.lerp(262, 280, near) - 18 * jet + rattle, k.lerp(234, 202, near) + 12 * jet];
      const aim = (Math.PI / 180) * k.lerp(-34, -47, near);
      const tip = [end[0] + 27 * Math.cos(aim), end[1] + 27 * Math.sin(aim)];
      const from = [tapX + 44 * big, tapY + 50 * big];
      const parts = [
        [from, [from[0], from[1] + 70], [138, 318], [190, 318]],
        [[190, 318], [254, 318], [end[0] - 40, end[1] + 62], end],
      ];
      const hose = parts
        .map(
          ([p, q, r, z]) => k.d`M${p[0]} ${p[1]}C${q[0]} ${q[1]} ${r[0]} ${r[1]} ${z[0]} ${z[1]}`
        )
        .join('');
      // The water on its way: three lumps run through the hose.
      const lumps = [0, 0.03, 0.06].map((late, i) => {
        const u = k.span(t, open + late, open + late + 0.09);
        if (u <= 0 || u >= 1) return null;
        const [part, v] = [parts[u < 0.5 ? 0 : 1], (2 * u) % 1];
        const [p, q] = [along(part, Math.max(0, v - 0.02)), along(part, Math.min(1, v + 0.02))];
        const high = (9 - 1.5 * i) * k.hold(u, 0, 0.12, 0.9, 1);
        return { at: along(part, v), angle: Math.atan2(q[1] - p[1], q[0] - p[0]), high };
      });
      const swollen = (r, tone) =>
        lumps
          .map((one) => (one ? lump(k, one.at, one.angle, r + 13, r + one.high, tone) : ''))
          .join('');

      const [lionX, lionY, tall] = [354 + 7 * jet, 158, 0.93];
      const blown = k.ramp(t, hits, hits + 0.025) * (1 - k.ramp(t, stops, stops + 0.05));
      const soaked =
        k.ramp(t, hits + 0.08, stops + 0.04) * (1 - k.ramp(t, shakes + 0.02, shakes + 0.06));
      const shiver =
        k.hold(t, shakes - 0.02, shakes, shakes + 0.04, shakes + 0.07) * k.swing(t, 38);
      const facing = k.hold(t, stops + 0.03, stops + 0.08, 0.95, 1);
      const face = {
        wind: blown * (1 + 0.05 * k.swing(t, 30)) + 0.35 * shiver,
        wet: soaked * (1 - blown),
        puff: k.pop(t, shakes + 0.04, shakes + 0.09) * (1 - k.ramp(t, 0.95, 1)),
        hit: k.hold(t, hits - 0.004, hits + 0.004, stops + 0.03, stops + 0.04),
        peek: k.hold(t, 0.18, 0.2, hits - 0.01, hits),
        flat: k.hold(t, stops + 0.04, stops + 0.05, shakes - 0.02, shakes),
        puzzled: 1 - k.ramp(t, hits - 0.03, hits) + k.ramp(t, 0.96, 1),
        turn: k.lerp(-0.85, 0, facing) + 0.7 * shiver,
        look: t > stops && t < 0.96 ? [0.1, 0.25] : [-0.9, k.lerp(1, 0.6, near)],
        tilt: -5 * near * (1 - jet) + 8 * jet + 3 * shiver,
      };
      const nose = [lionX - 30, lionY + 23];
      const stream = k.d`M${tip[0]} ${tip[1]}L${nose[0]} ${nose[1]}`;
      const flood =
        jet > 0.02
          ? k.line(stream, '#4f9fe4', 22 * jet) +
            k.line(stream, '#a9dcfb', 12 * jet) +
            k.at(...nose, splash(k, t, jet))
          : '';
      const flung = range(16).map((i) => {
        const late = 0.004 * (i % 5);
        const u = k.span(t, shakes + late, shakes + late + 0.09);
        if (u <= 0 || u >= 1) return '';
        const a = 2 * Math.PI * loose(i, 11);
        const d = 84 + 110 * u;
        return k.at(lionX + d * Math.sin(a), lionY - d * Math.cos(a) + 60 * u * u, drop(k), {
          scale: 0.9 * (1 - u),
          angle: 400 * u,
        });
      });
      const drips = [
        [-60, 66],
        [48, 78],
        [-16, 92],
        [68, 56],
        [-46, 70],
        [20, 90],
      ].map(([dx, dy], i) => {
        const late = stops + 0.05 + 0.03 * i;
        const u = k.span(t, late, late + 0.07);
        return u > 0 && u < 1
          ? k.at(lionX + dx, k.lerp(lionY + dy, 322, u * u), drop(k), { scale: 0.75 })
          : '';
      });

      const pipe = k.d`M42 298V150Q42 ${tapY} 58 ${tapY}H${tapX}`;
      const arm = k.d`M${lionX - 41} ${lionY + 74}Q${lionX - 74} ${lionY + 102} ${end[0] - 1} ${end[1] + 8}`;
      return (
        k.backdrop('mint') +
        paints +
        k.shadow(44, 310, 34) +
        k.shadow(200, 328, 92, 0.5) +
        k.shadow(354, 322, 82) +
        k.line(pipe, k.ink('steel'), 30) +
        k.at(-1.5, -2, k.line(pipe, 'steel', 25)) +
        k.line(k.d`M35 294V150Q35 ${tapY - 8} 58 ${tapY - 8}`, '#ffffff', 5, 0.7) +
        k.solid(k.pill(42, 306, 50, 14, 6), 'steel', 4) +
        k.at(tapX, tapY, tap(k, 'steel', 40) + handle(k, 36, -angle), { sx: -big, sy: big }) +
        k.oval(350, 322, 100, 10, '#7cc0ea', 0.75 * k.hold(t, hits + 0.06, stops, 0.9, 0.99)) +
        k.at(lionX, lionY, lion(k, t, face), { scale: tall }) +
        k.line(hose, '#5a3d88', 25) +
        swollen(12.5, '#5a3d88') +
        k.at(-1.5, -2, k.line(hose, 'hose', 20) + swollen(10, 'hose')) +
        k.at(-4, -5, k.line(hose, '#cdb3ec', 4, 0.85)) +
        k.solid(k.pill(from[0], from[1] - 4, 42, 17, 6), 'gold', 4) +
        flood +
        k.at(...end, k.solid('M-8-14H8L28-10V10L8 14H-8Z', 'gold', [2, 5]), {
          angle: (180 / Math.PI) * aim,
        }) +
        limb(k, arm, '#f0ae48', '#c47c2e', 23) +
        k.solid(k.disc(end[0] - 3, end[1] + 3, 16), 'lion', 4) +
        k.at(
          tapX,
          tapY,
          round(k, 62, -0.02, -0.02 - 0.32 * k.ramp(t, swings, open), { width: 10 }),
          {
            opacity: 1 - k.ramp(t, stops - 0.06, stops - 0.02),
          }
        ) +
        k.at(...place, prankster, { scale: 0.72 }) +
        drips.join('') +
        flung.join('')
      );
    },
  },

  // Somebody means well with the flowers, and one floor below it is time to lift the cup.
  zalać: {
    ms: 6500,
    still: 0.57,
    draw(t, k) {
      const paints = molePaints(k) + water(k);
      const [pours, drips, breaks, full, ends, drains] = [0.12, 0.23, 0.31, 0.55, 0.64, 0.76];
      const [floor, high, ceiling] = [336, 247, 152];
      const flood = k.ramp(t, breaks, full) * (1 - k.ramp(t, drains, 0.92));
      const level = k.lerp(floor + 8, high, flood);

      // Above: the can comes, pours far too much, and goes.
      const here = k.ramp(t, 0.02, pours - 0.01) * (1 - k.ramp(t, ends + 0.02, ends + 0.1));
      const tilt =
        k.ramp(t, pours - 0.02, pours + 0.02) * (1 - k.ramp(t, ends - 0.02, ends + 0.02));
      const [canX, canY] = [k.lerp(650, 322, here), 50 - 6 * tilt];
      const canTilt = -6 - 26 * tilt + 2 * tilt * k.swing(t, 9);
      const turn = (Math.PI / 180) * canTilt;
      const onCan = (x, y) => [
        canX + 0.92 * (x * Math.cos(turn) - y * Math.sin(turn)),
        canY + 0.92 * (x * Math.sin(turn) + y * Math.cos(turn)),
      ];
      const [roseX, roseY] = onCan(-110, -30);
      const [gripX, gripY] = onCan(66, -4);
      const pouring = range(26).map((i) => {
        const u = (14 * t + i * 0.381966) % 1;
        const lane = ((i % 7) - 3) / 3;
        const at = (v) => [
          roseX - 6 * lane - (34 + 20 * lane) * v,
          roseY + 7 * lane + (118 - roseY - 7 * lane) * v * v,
        ];
        const [[ax, ay], [bx, by]] = [at(Math.max(0, u - 0.16)), at(u)];
        return k.d`M${ax} ${ay}L${bx} ${by}`;
      });

      // Below: he drinks his tea, gets a drop on his nose, and off he floats.
      const [cx, size] = [224, 0.79];
      const bottom = Math.min(floor, level + 54);
      const afloat = k.ramp(floor - bottom, 0, 16);
      const rock = afloat * (2.4 * k.swing(t, 5) + 1.4 * k.swing(t, 3, 0.3));
      const alarmed = k.hold(t, breaks - 0.02, breaks, full + 0.12, full + 0.15);
      const angry = k.hold(t, full + 0.12, full + 0.16, 0.93, 0.97);
      const plips = [drips, drips + 0.03, drips + 0.055].reduce(
        (sum, at) => sum + k.beat(t, at + 0.02, at + 0.045),
        0
      );
      const lifts = k.ramp(t, breaks, breaks + 0.05) * (1 - k.ramp(t, 0.9, 0.97));
      const [him, paws] = mole(k, {
        up: lifts,
        gasp: alarmed,
        cross: angry,
        look: t > drips && t < 0.94 ? [0.1, -1] : [0.5, 0.8],
        shut: Math.min(1, plips),
        joy: k.hold(k.after(t, 0.95), 0, 0.02, 0.24, 0.26),
        tilt: 2 * k.swing(t, 2) + 3 * plips,
      });
      const [back, front] = armchair(k);
      const nose = [cx - 0.5, floor - size * 119];
      const falling = [drips, drips + 0.03, drips + 0.055].map((at) => {
        const u = k.span(t, at, at + 0.022);
        return u > 0 && u < 1
          ? k.at(nose[0], k.lerp(ceiling, nose[1], u * u), drop(k), { scale: 0.75 })
          : '';
      });

      const leak = (x, wide, from, till, end = level + 4) => {
        const w = wide * k.ramp(t, from, from + 0.05) * (1 - k.ramp(t, till, till + 0.04));
        if (w < 0.5) return '';
        const down = k.lerp(ceiling, end, k.span(t, from, from + 0.025) ** 2);
        const way = k.d`M${x} ${ceiling - 8}V${down}`;
        const glints = range(4).map((i) => {
          const y = k.lerp(ceiling - 6, down - 14, (6 * t + i / 4) % 1);
          return k.d`M${x + (i % 2 ? 0.16 : -0.2) * w} ${y}v9`;
        });
        const rings = range(6).map((i) => {
          const u = (8 * t + i / 6) % 1;
          const side = i % 2 ? 1 : -1;
          return k.d`M${x + side * (6 + 20 * u)} ${down - 4 - 22 * Math.sin(Math.PI * u)}v.1`;
        });
        return (
          k.line(way, '#4f9fe4', w) +
          k.line(way, '#a9dcfb', 0.5 * w) +
          k.line(glints.join(''), '#ffffff', 0.18 * w, 0.9) +
          k.line(rings.join(''), '#d9f0ff', 6)
        );
      };
      // One of them hits the cup, which has long been full.
      const slope = (Math.PI / 180) * rock;
      const cupX = cx + size * (74 * Math.cos(slope) + 155 * Math.sin(slope));
      const cupY = bottom + size * (74 * Math.sin(slope) - 155 * Math.cos(slope));
      const brim = k.hold(t, breaks + 0.09, breaks + 0.12, 0.7, 0.72);
      const spill = (side) => {
        const [top, foot] = [cupY - 6, level + 4];
        const at = (v) => [cupX + side * (12 + 17 * v), top - 44 * v + (foot - top + 44) * v * v];
        const way = k.d`M${cupX + 12 * side} ${top}Q${cupX + 20.5 * side} ${top - 22} ${cupX + 29 * side} ${foot}`;
        const glints = range(3).map((i) => {
          const v = 0.86 * ((7 * t + i / 3) % 1);
          const [[ax, ay], [bx, by]] = [at(v), at(v + 0.13)];
          return k.d`M${ax} ${ay}L${bx} ${by}`;
        });
        return k.line(way, '#5aa9ea', 7 * brim) + k.line(glints.join(''), '#e4f5ff', 3 * brim);
      };
      const spills = brim > 0.05 ? both(spill) : '';
      const float = (x, rest, shift) => {
        const y = Math.min(floor - 2, level + 6);
        return k.at(x, y + 2 * k.swing(t, 3, shift), slipper(k), {
          angle: k.lerp(rest, 7 * k.swing(t, 3, shift), afloat),
        });
      };
      const room =
        k.path(k.d`M0 ${floor}H480V360H0Z`, '#c57f46') +
        k.at(
          112,
          212,
          k.solid(k.pill(0, 0, 52, 60, 7), 'wood', 4) +
            k.path(k.pill(0, 0, 37, 45, 4), '#fff8ea') +
            k.heart(0, 1, 12, 'coral'),
          { angle: -3 + 3 * afloat * k.swing(t, 3) }
        ) +
        k.at(372, floor + 2, floorLamp(k)) +
        k.at(cx, bottom, back + k.at(0, -40, him + paws) + front, { scale: size, angle: rock }) +
        float(134, 0, 0) +
        float(318, 0, 0.4) +
        leak(150, 17, breaks - 0.02, 0.69) +
        leak(cupX, 12, breaks + 0.05, 0.7, cupY) +
        spills +
        k.path(waves(t, k, level, 3.4 * flood) + 'V370H30Z', 'pool', 0.78) +
        k.line(waves(t, k, level, 3.4 * flood), '#d9f0ff', 5, flood > 0.02 ? 0.95 : 0) +
        falling.join('');

      const damp = k.ramp(t, pours + 0.03, breaks) * (1 - k.ramp(t, 0.8, 0.98));
      const cave = k.pill(240, 246, 376, 194, 74);
      const blades = range(33).map((i) => {
        const x = -4 + 15 * i;
        const h = 9 + 7 * loose(i, 3);
        return k.d`M${x} 116Q${x + 2} ${112 - h} ${x + 5 + 4 * loose(i, 4)} ${110 - h}Q${x + 11} ${114 - 0.4 * h} ${x + 15} 116Z`;
      });
      const stones = [
        [28, 176, 13, 9],
        [452, 206, 14, 10],
        [30, 300, 16, 11],
        [456, 318, 13, 9],
        [404, 132, 12, 7],
        [60, 134, 10, 6],
      ].map(
        ([x, y, rx, ry]) =>
          k.oval(x, y, rx, ry, '#c98d62', 0.8) +
          k.oval(x - 0.2 * rx, y - 0.25 * ry, 0.6 * rx, 0.5 * ry, '#e2b088', 0.8)
      );
      const cheers = k.ramp(t, pours + 0.03, pours + 0.12) * (1 - k.ramp(t, 0.86, 1));
      return (
        k.backdrop('sky', { ground: 0, shape: false }) +
        paints +
        k.cloud(70, 38, 84, '#ffffff') +
        k.path('M-5 112H485V365H-5Z', 'soil') +
        stones.join('') +
        k.path(
          'M96 112C100 138 122 158 160 162H300C330 156 316 126 262 112Z',
          '#5d3324',
          0.6 * damp
        ) +
        k.inset(cave, 'cosy', 9, room) +
        k.line(
          'M143 112C142 124 130 128 128 140M143 112C148 126 158 130 162 142M143 116V134',
          '#7d4a30',
          4
        ) +
        k.path(
          'M-5 104H485V121Q470 128 455 121T425 121T395 121T365 121T335 121T305 121T275 121T245 121T215 121T185 121T155 121T125 121T95 121T65 121T35 121T5 121H-5Z',
          'leaf'
        ) +
        k.path(blades.join(''), 'leaf') +
        k.at(144, 108, daisy(k, cheers), { scale: 1.06, angle: 3 * cheers * k.swing(t, 4) }) +
        (tilt > 0.5 ? k.line(pouring.join(''), '#5aa9ea', 4.4) : '') +
        k.oval(182, 112, 62 * damp, 5, '#8fd0f7', 0.8 * damp) +
        k.at(canX, canY, wateringCan(k), { angle: canTilt, scale: 0.92 }) +
        k.hand(gripX + 2, gripY, 66, { pose: 'grab', whose: 'szarlotka', angle: -78 })
      );
    },
  },

  // It has two fins and a tail, and the bowl has one leak too many.
  ciec: {
    ms: 6500,
    still: 0.7,
    draw(t, k) {
      const paints = goldfishPaints(k) + water(k);
      const [cx, cy, rx, ry] = [240, 164, 122, 108];
      const [floor, rim] = [322, 72];
      const on = (degrees, far = 1) => {
        const a = (Math.PI / 180) * degrees;
        return [cx + far * rx * Math.cos(a), cy + far * ry * Math.sin(a)];
      };
      const refill = [0.8, 0.92];
      // Where it leaks, from when, and until something is held against it.
      const leaks = [
        { at: 174, opens: 0.08, shut: 0.17, reach: -78 },
        { at: -12, opens: 0.2, shut: 0.28, reach: 76 },
        { at: 52, opens: 0.32, shut: 0.39, reach: 108 },
        { at: 146, opens: 0.46, shut: 0.9, reach: -98 },
        { at: 17, opens: 0.54, shut: 0.915, reach: 88 },
        { at: 124, opens: 0.605, shut: 0.905, reach: -58 },
      ];
      const level = track(k, t, [
        [0.08, 90],
        [0.17, 97],
        [0.2, 97],
        [0.39, 108],
        [0.46, 108],
        [refill[0], 150],
        [refill[1], 90],
      ]);
      const half = rx * Math.sqrt(1 - ((level - cy) / ry) ** 2);
      const bowl = k.d`M${cx - 64} ${rim}A${rx} ${ry} 0 1 0 ${cx + 64} ${rim}Z`;

      const [a, b, c, d, e] = leaks;
      const calm = k.ramp(t, 0.93, 0.97) + 1 - k.ramp(t, a.opens, a.opens + 0.02);
      const shivers =
        1.6 * k.hold(t, d.opens, d.opens + 0.03, refill[0], refill[0] + 0.03) * k.swing(t, 36);
      const fx =
        track(k, t, [
          [0.09, 246],
          [a.shut, 208],
          [b.opens + 0.01, 208],
          [b.shut, 238],
          [0.93, 238],
          [1, 246],
        ]) + shivers;
      const fy = 182 + 4 * calm * k.swing(t, 2) - 12 * k.hold(t, 0.93, 0.97, 0.98, 1);
      const flap = k.swing(t, calm > 0.5 ? 6 : 20);
      const rel = ([x, y]) => [x - fx, y - fy];
      const fan = (rest, { at, shut }) => {
        const u = k.pop(t, shut - 0.045, shut + 0.02) * (1 - k.ramp(t, 0.93, 0.97));
        const hole = rel(on(at, 0.87)).map((v) => v / 1.1);
        return rest.map((v, i) => k.lerp(v, hole[i], u));
      };
      const look = track(k, t, [
        [0.08, 0.2],
        [0.095, -1],
        [b.opens, -1],
        [b.opens + 0.015, 1],
        [0.4, 1],
        [0.42, 0],
        [d.opens, 0],
        [d.opens + 0.015, -1],
        [e.opens, -1],
        [e.opens + 0.015, 1],
        [0.61, 1],
        [0.64, 0],
      ]);
      const relief = k.hold(t, 0.41, 0.42, d.opens - 0.005, d.opens);
      const down =
        t > 0.4 && t < 0.41
          ? 1
          : k.hold(t, c.opens, c.opens + 0.015, 0.4, 0.42) +
            k.hold(t, d.opens, d.opens + 0.015, 0.6, 0.63) -
            k.hold(t, 0.7, 0.72, 0.92, 0.94);
      const fish = goldfish(k, {
        left: fan([-62, 22 + 9 * flap], a),
        right: fan([62, 22 - 9 * flap], b),
        tail: fan([72 + 5 * k.swing(t, 5), 34 + 12 * k.swing(t, 5, 0.2)], c),
        look: [look, down],
        gasp:
          k.hold(t, a.opens, a.opens + 0.005, 0.4, 0.41) +
          k.hold(t, d.opens, d.opens + 0.005, 0.9, 0.91),
        joy: t > 0.94 || t < a.opens ? 1 : 0,
        shut: relief,
        fear: 1 - Math.min(1, calm),
        squash: k.hold(t, b.shut, b.shut + 0.03, 0.93, 0.96) * (0.6 + 0.3 * k.swing(t, 9)),
      });

      const jets = leaks.map(({ at, opens, shut, reach }) =>
        jet(
          k,
          t,
          on(at),
          reach,
          floor,
          k.span(t, shut, shut + 0.03),
          k.span(t, opens, opens + 0.03)
        )
      );
      // The plasters fly off one after the other. New ones come at the end, and hold for a second.
      const plasters = leaks.map(({ at, opens, reach }, i) => {
        const [x, y] = on(at);
        const u = k.span(t, opens - 0.004, opens + 0.075);
        const fresh = k.pop(t, 0.9 + 0.012 * i, 0.93 + 0.012 * i);
        const lies = [[52, 432, 392, 86, 404, 118][i], floor + [14, 12, 20, 24, 26, 12][i]];
        const away = k.at(
          k.lerp(x, lies[0], u),
          k.lerp(y, lies[1], u * u) - 60 * Math.sin(Math.PI * u) * (1 - u),
          k.at(0, 0, plaster(k), { angle: 230 * u * Math.sign(reach) }),
          {
            sy: k.lerp(1, 0.45, k.ramp(u, 0.7, 1)),
            opacity: 1 - k.ramp(t, 0.84, 0.88),
          }
        );
        return (
          (t < 0.88 ? away : '') + (t > 0.9 ? k.at(x, y, plaster(k), { scale: 0.95 * fresh }) : '')
        );
      });

      const pours =
        k.ramp(t, refill[0], refill[0] + 0.02) * (1 - k.ramp(t, refill[1] - 0.02, refill[1]));
      const here = k.ramp(t, 0.74, 0.79) * (1 - k.ramp(t, 0.93, 0.98));
      const jugAt = [k.lerp(560, 322, here), 24];
      const fill = k.d`M${jugAt[0] - 52} ${jugAt[1] + 17}Q250 ${jugAt[1] + 20} 248 ${rim - 4}V${level}`;
      const puddle = track(k, t, [
        [0.1, 0],
        [0.3, 0.3],
        [0.8, 1],
        [0.88, 1],
        [0.98, 0],
      ]);
      const bubbles = range(5).map((i) => {
        const u = (3 * t + 0.21 * i) % 1;
        const [x, y] = [fx + 6 + 14 * k.swing(i, 0.37), k.lerp(fy - 40, level + 6, u)];
        return y > level ? k.d`M${x + 4 * k.swing(u, 2)} ${y}v.1` : '';
      });
      return (
        k.backdrop('butter') +
        paints +
        k.table(cx, 326, 190, 54) +
        k.oval(
          cx,
          floor + 6,
          40 + 190 * puddle,
          5 + 15 * puddle,
          '#7cc3f3',
          Math.min(0.8, 4 * puddle)
        ) +
        k.oval(
          cx - 30,
          floor + 3,
          20 + 120 * puddle,
          2 + 7 * puddle,
          '#c4e6fb',
          Math.min(0.8, 3 * puddle)
        ) +
        k.at(cx + 5, cy + 9, k.at(-cx, -cy, k.path(bowl, '#4a1533', 0.1))) +
        k.path(bowl, '#ffffff', 0.4) +
        (pours > 0.02
          ? k.line(fill, '#5fb0ee', 16 * pours) + k.line(fill, '#bfe6fd', 8 * pours)
          : '') +
        k.clip(
          bowl,
          k.path(k.d`M0 ${level}H480V300H0Z`, 'bowl') +
            k.oval(cx, level, half, 9, '#dcf4ff') +
            k.path(
              'M140 280C144 246 174 252 188 256C204 240 224 254 238 252C256 242 270 254 284 250C300 242 336 246 340 280Z',
              '#e9c08a'
            ) +
            k.oval(204, 263, 16, 8, '#f7dcb4') +
            k.oval(274, 263, 18, 8, '#f7dcb4') +
            k.oval(238, 266, 14, 6, '#d39f66')
        ) +
        k.line(bubbles.join(''), '#e9f8ff', 6, 0.9) +
        k.at(fx, fy, fish, { scale: 1.1 }) +
        k.line(bowl, '#ffffff', 7, 0.7) +
        k.line(
          k.d`M${cx - 100} ${cy - 32}Q${cx - 89} ${cy - 66} ${cx - 61} ${cy - 82}M${cx - 105} ${cy - 5}v.1`,
          '#ffffff',
          9,
          0.85
        ) +
        k.oval(cx, rim - 2, 71, 9.5, '#ffffff', 0.95) +
        k.oval(cx, rim - 1, 60, 5.8, '#bfe0ee') +
        (pours > 0.02
          ? k.clip(
              k.d`M0 -60H480V${rim}H0Z`,
              k.line(fill, '#5fb0ee', 16 * pours) + k.line(fill, '#bfe6fd', 8 * pours)
            )
          : '') +
        jets.join('') +
        plasters.join('') +
        k.at(...jugAt, jug(k), { angle: -62 * here }) +
        (here > 0.01
          ? k.hand(jugAt[0] + 34, jugAt[1] - 30, 70, { pose: 'grab', whose: 'teodor', angle: -110 })
          : '')
      );
    },
  },

  // No cloud for a thousand miles, and he has put on his rubber boots, all four of them. He has also
  // taken his umbrella and a lifebelt. Just in case.
  'na wszelki wypadek': {
    ms: 6500,
    still: 0.27,
    draw(t, k) {
      const paints = camelPaints(k) + water(k);
      const [stares, laughs, comes, pours, stops, goes] = [0.13, 0.18, 0.37, 0.48, 0.63, 0.68];
      const laugh = k.hold(t, laughs, laughs + 0.01, comes + 0.04, comes + 0.05);
      const wet = k.ramp(t, pours + 0.03, pours + 0.06) * (1 - k.ramp(t, 0.9, 0.94));
      const rainy = k.ramp(t, comes, pours - 0.02) * (1 - k.ramp(t, stops + 0.02, goes + 0.08));
      const cloudX =
        t < stops
          ? k.lerp(600, 402, k.ramp(t, comes, pours - 0.02))
          : k.lerp(402, 610, k.ramp(t, goes, goes + 0.1));

      // It only rains on the one who has laughed.
      const drops = range(520).map((i) => {
        const born = i / 520;
        const u = k.after(t, born) / 0.05;
        if (u > 1 || born < pours || born > stops) return '';
        const x = cloudX + 10 + 54 * (2 * ((0.618034 * i) % 1) - 1);
        const y = k.lerp(104, 312, u ** 1.3);
        return k.d`M${x - 1.5 * u} ${y}l-1.5 13`;
      });
      const hops = range(8).map((i) => {
        const u = (9 * t + i / 8) % 1;
        const side = 2 * loose(i, 4) - 1;
        return k.d`M${394 + 64 * side + 14 * side * u} ${(i % 2 ? 246 : 306) - 18 * Math.sin(Math.PI * u)}v.1`;
      });
      const falls = k.hold(t, pours + 0.015, pours + 0.03, stops + 0.02, stops + 0.04);

      const proud = k.hold(t, stops + 0.02, stops + 0.05, 0.9, 0.94);
      const beast = camel(k, t, {
        chew: (1 - 0.8 * proud) * k.swing(t, 8),
        smug: 0.35 + 0.65 * proud,
        shut: k.hold(t, stops + 0.06, stops + 0.08, 0.84, 0.87) + k.beat(t, 0.06, 0.1),
        look: [
          k.lerp(0.2, 1, k.ramp(t, laughs, laughs + 0.04)),
          0.3 + 0.3 * k.ramp(t, laughs, laughs + 0.04),
        ],
        nod: 5 * k.beat(t, stops + 0.06, stops + 0.13) + 5 * k.beat(t, stops + 0.13, stops + 0.2),
        // He is laughed at, and shows his boots. When the cloud comes, he has one thing more to show.
        paw:
          k.hold(t, 0.21, 0.24, 0.31, 0.34) +
          0.12 * k.swing(t, 24) * k.hold(t, 0.24, 0.25, 0.3, 0.31),
        raise: k.ramp(t, 0.385, 0.445) * (1 - k.ramp(t, 0.85, 0.92)),
        open: k.pop(t, 0.44, 0.49) * (1 - k.ramp(t, 0.82, 0.85)),
      });
      const guest = sunbather(k, t, {
        lifted: k.hold(t, stares, stares + 0.03, comes + 0.05, comes + 0.08),
        laugh,
        gasp: k.hold(t, pours + 0.01, pours + 0.02, stops, stops + 0.01),
        wet,
        sip:
          k.hold(k.after(t, 0.94), 0, 0.03, 0.14, 0.17) *
          (1 - 0.35 * k.beat(k.after(t, 0.94), 0.05, 0.14)),
      });
      // And ten minutes later everything is dry again.
      const dries = [0, 0.02, 0.04].map((late, i) =>
        k.puff(
          376 + 24 * i,
          252 - 30 * k.span(t, 0.86 + late, 0.97 + late),
          20,
          k.span(t, 0.86 + late, 0.97 + late)
        )
      );
      const drips = [
        [364, 268],
        [426, 262],
        [390, 292],
        [438, 280],
      ].map(([x, y], i) => {
        const late = stops + 0.03 + 0.035 * i;
        const u = k.span(t, late, late + 0.06);
        return u > 0 && u < 1 ? k.at(x, k.lerp(y, 324, u * u), drop(k), { scale: 0.6 }) : '';
      });
      return (
        k.backdrop('peach') +
        paints +
        k.sun(416, 64, 34 + 1.2 * k.swing(t, 4), t) +
        k.path('M250 300C320 256 420 262 500 290V360H200Z', 'sand', 0.75) +
        k.path('M-20 300C60 262 160 268 260 304C340 292 420 296 500 306V370H-20Z', 'sand') +
        k.line(
          'M36 344Q70 336 104 344M250 348Q284 340 318 348M300 330Q318 326 336 330',
          '#d98c46',
          4,
          0.45
        ) +
        k.shadow(172, 324, 104) +
        k.at(166, 324, beast, { scale: 0.92 }) +
        k.oval(398, 330, 64 * wet, 8 * wet, '#7cc3f3', 0.75) +
        k.at(398, 326, guest) +
        k.line(drops.join(''), '#5fa8e6', 5) +
        (falls > 0.01 ? k.line(hops.join(''), '#bfe6fd', 6, falls) : '') +
        k.at(cloudX, 74, rainCloud(k, { name: 'small', glad: 1 - rainy, look: [-0.4, 1] }), {
          scale: 0.62,
          sy: 1 + 0.03 * falls * k.swing(t, 24),
        }) +
        drips.join('') +
        dries.join('')
      );
    },
  },

  // Behind the red gate there is the whole sea, in front of it a dry pipe with somebody who would love
  // to go surfing. It all depends on whether the hamster goes for his run.
  zawór: {
    ms: 6500,
    still: 0.05,
    draw(t, k) {
      const paints = valvePaints(k);
      const axis = 226;
      const [runs, opens, closes, shut] = [0.1, 0.2, 0.47, 0.57];
      const gate = k.ramp(t, runs + 0.02, opens) * (1 - k.ramp(t, closes, shut) ** 1.5);

      // He runs to the left and the gate goes up, to the right and it comes down again.
      const turn = -1.5 * k.ramp(t, runs, opens + 0.01) + 1.5 * k.ramp(t, closes - 0.01, shut);
      const pace =
        k.hold(t, runs, runs + 0.02, opens - 0.01, opens + 0.01) +
        k.hold(t, closes - 0.01, closes + 0.01, shut - 0.01, shut + 0.01);
      const left = k.span(t, 0.084, 0.096) * (1 - k.span(t, closes - 0.036, closes - 0.024));
      const boss = k.at(
        0,
        0,
        hamster(k, {
          step: 9 * Math.abs(turn),
          pace,
          joy: k.hold(t, opens + 0.04, opens + 0.05, closes - 0.05, closes - 0.04),
          shut: k.beat(t, 0.66, 0.69) + k.beat(t, 0.9, 0.93),
          look: [0.8, k.hold(t, opens, opens + 0.02, closes - 0.04, closes)],
          tilt: 3 * k.swing(t, 2) * (1 - pace),
        }),
        { scale: 0.74, sx: 1 - 2 * left, sy: 1 + 0.03 * pace * k.swing(turn, 9) }
      );

      // The crowd: it comes in groups of six, and two of them get through every time.
      const flow = 2 * 212 * k.ramp(t, opens - 0.03, shut - 0.005);
      const gone = 420 * k.ramp(t, shut - 0.02, shut + 0.16);
      const pushes =
        (1 - k.ramp(t, runs, runs + 0.03)) * Math.max(0, k.swing(t, 21)) +
        k.ramp(t, shut + 0.02, shut + 0.05) * Math.max(0, k.swing(t, 21));
      const group = [
        [0, 6, 'coral', 1.16],
        [-52, -26, 'gold', 0.86],
        [-56, 24, 'pink', 0.9],
        [-108, 2, 'plum', 1.1],
        [-160, -24, 'leaf', 0.88],
        [-158, 26, 'orange', 0.84],
      ];
      const crowd = range(4).flatMap((g) =>
        group.map(([x0, y0, tone, size], i) => {
          const s = x0 - 212 * g + flow;
          const through = s > 1;
          const x = 205 + s * (through ? 1.6 : 1) + (through ? gone : 0);
          if (x < -46 || x > 530) return '';
          const first = i === 0 && Math.abs(s) < 3 && gate < 0.4;
          const calm = 1 - k.hold(t, opens - 0.03, opens, closes, shut);
          return k.at(
            x + (first ? 2.5 * pushes : 0),
            axis + y0 + 2.4 * k.swing(t, 3, 0.17 * i) + (through ? 4 : 0),
            crowdFish(k, tone, {
              flat: first ? 1 : 0,
              wag: k.swing(t, 14, 0.21 * i),
              joy: through ? 1 : 0,
              look: first ? [1, 0.2] : [0.8, -0.2 + 0.4 * (i % 2)],
            }),
            { scale: size, angle: (1 - calm) * 5 * k.swing(t, 6, 0.3 * i) }
          );
        })
      );

      // The wave, from where it ends to where it has come. The last of it runs off along the floor.
      const from = 236 + 360 * k.ramp(t, shut - 0.01, shut + 0.15);
      const thin = k.ramp(t, shut - 0.01, shut + 0.05);
      const to = 253 + 290 * k.ramp(t, opens - 0.05, opens + 0.07);
      const wave =
        to - from > 20
          ? k.path(
              k.d`M${from + 70 * thin} ${axis - 70}C${from + 40 * thin} ${axis - 10} ${from - 20 * thin} ${axis + 34} ${from - 90 * thin} ${axis + 70}H${to}C${to + 26} ${axis + 40} ${to - 14} ${axis + 10} ${to + 12} ${axis - 14}C${to + 22} ${axis - 40} ${to - 4} ${axis - 52} ${to - 6} ${axis - 70}Z`,
              'sea'
            ) +
            range(7)
              .map((i) =>
                k.oval(
                  to + 6 + 9 * Math.sin(2.3 * i + 9 * t),
                  axis - 46 + 15 * i,
                  11 - (i % 3),
                  10 - (i % 3),
                  '#f2fbff',
                  0.95
                )
              )
              .join('')
          : '';
      const bubbles = range(9).map((i) => {
        const x = -20 + ((61 * i + flow * 1.2) % 270);
        return x < 220 || gate > 0.5 ? k.d`M${x} ${axis - 38 + ((37 * i) % 76)}v.1` : '';
      });

      // He waits, he is off, and he comes back on foot for more.
      const off = k.ramp(t, opens - 0.005, opens + 0.09) ** 1.4;
      const back = k.ramp(t, 0.73, 0.9);
      const carries = k.hold(t, 0.72, 0.721, 0.905, 0.935);
      const place = t < 0.6 ? 402 + 170 * off : k.lerp(572, 402, back);
      const rides = k.hold(t, opens - 0.01, opens + 0.01, 0.4, 0.41);
      const floor = axis + 48;
      const hop = 9 * k.beat(t, opens - 0.03, opens + 0.01) + 12 * k.beat(t, 0.91, 0.95);
      const walks = k.swing(k.span(t, 0.73, 0.9), 5);
      const guest =
        k.at(place, k.lerp(floor - 6 - 10 * rides, floor - 77 * 0.9 - 4, carries), surfboard(k), {
          angle: -7 * rides * (1 + 0.4 * k.swing(t, 11)),
        }) +
        k.at(
          place,
          floor - 11 * (1 - carries) - 10 * rides - hop - 2.5 * carries * Math.abs(walks),
          surfer(k, {
            ride: rides,
            carry: carries,
            step: carries * walks,
            joy: Math.max(rides, k.hold(t, 0.72, 0.73, 0.9, 0.92)),
            look: [-1, 0.1],
            shut: k.beat(t, 0.03, 0.05) + k.beat(t, 0.965, 0.985),
          }),
          { scale: 0.9, angle: -6 * rides + 3 * carries * walks }
        );

      const plate = k.pill(246, axis - 4 - 112 * gate, 28, 128, 7);
      const holes =
        k.d`M-20 ${axis - 50}H150V${axis + 50}H-20Z` +
        k.disc(240, axis, 52) +
        k.d`M330 ${axis - 50}H500V${axis + 50}H330Z`;
      const inside =
        k.path(k.d`M-20 ${axis - 70}H500V${axis + 70}H-20Z`, 'dry') +
        k.path(k.d`M330 ${axis + 40}H500V${axis + 60}H330Z`, '#d9bfa3', 0.5) +
        k.path(k.d`M-20 ${axis - 70}H${gate > 0.01 ? 262 : 246}V${axis + 70}H-20Z`, 'sea') +
        wave +
        k.line(bubbles.join(''), '#e9f8ff', 7, 0.75) +
        guest +
        crowd.join('') +
        k.solid(plate, 'red', [6, 5]) +
        k.line(k.d`M239 ${axis - 56 - 112 * gate}V${axis + 30 - 112 * gate}`, '#ffb3a1', 4.5, 0.8);

      const rail = (y, way) =>
        k.line(k.d`M-20 ${y}H160M320 ${y}H500`, k.ink('teal'), 17) +
        k.at(0, -way, k.line(k.d`M-20 ${y}H160M320 ${y}H500`, 'teal', 13));
      const flange = (x) =>
        k.solid(k.pill(x, axis, 30, 148, 9), 'teal', [6, 8]) +
        [-54, 0, 54].map((dy) => k.solid(k.disc(x, axis + dy, 7), 'gold', 2.5)).join('');
      const top = axis - 156;
      return (
        k.backdrop('lilac') +
        paints +
        k.shadow(240, 322, 210, 0.7) +
        k.solid(k.pill(240, 312, 84, 24, 8), 'brass', 4) +
        k.at(240, axis, valveBody(k)) +
        k.path(k.disc(240, axis, 64), '#8a5418', 0.55) +
        k.clip(holes, inside) +
        rail(axis - 54, 2) +
        rail(axis + 54, 1) +
        k.line(k.d`M4 ${axis - 38}H112M352 ${axis - 38}H452`, '#ffffff', 7, 0.55) +
        flange(146) +
        flange(334) +
        k.line(k.disc(240, axis, 58), '#b0701f', 13) +
        k.at(-0.8, -1.2, k.line(k.disc(240, axis, 58), '#ffd569', 9)) +
        k.line(k.d`M206 ${axis - 26}A42 42 0 0 1 232 ${axis - 42}`, '#ffffff', 7, 0.7) +
        k.line(k.d`M240 ${axis - 128}V${top + 6}`, '#76829a', 19) +
        k.at(-1.5, 0, k.line(k.d`M240 ${axis - 128}V${top + 6}`, '#d5dce3', 13)) +
        k.at(240, top, handWheel(k, 108, 27, turn)) +
        k.oval(238, top + 26, 32, 5, '#4a1533', 0.35) +
        k.at(238, top + 26, boss)
      );
    },
  },

  // A little louder, please… The knob comes off, and it was somebody's front door.
  pokrętło: {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const paints = radioPaints(k);
      const dial = [316, 176];
      const [holds, off, away, grabs, slams, leaves] = [0.12, 0.36, 0.43, 0.67, 0.74, 0.8];

      // Up and down it goes, once too often.
      const turn = track(k, t, [
        [0, -0.2],
        [holds, -0.2],
        [0.2, 0.14],
        [0.24, 0.14],
        [0.29, -0.02],
        [0.33, 0.22],
        [slams - 0.05, 0.22],
        [slams, -0.2],
        [1, -0.2],
      ]);
      const out = k.pop(t, off, away) * (1 - k.span(t, grabs + 0.03, slams) ** 2);
      const strain = 3 * k.hold(t, 0.32, 0.34, off - 0.005, off) * k.swing(t, 40);
      const [kx, ky] = [dial[0] + 86 * out + strain, dial[1] + 80 * out + strain];
      const size = 1 + 0.12 * out;

      const comes = k.ramp(t, 0.02, holds - 0.01) * (1 - k.ramp(t, leaves, leaves + 0.1));
      const lost = t > slams - 0.015 ? 1 : 0;
      const wrist = -36 + 70 * (turn + 0.2) * (1 - out);
      const at = (Math.PI / 180) * (wrist + 171);
      const [px, py] = lost
        ? [dial[0] + 104 + 18 * k.pop(t, slams, slams + 0.08), dial[1] + 104]
        : [
            kx + 40 * size * Math.sin(at + 0.02) * 1.15,
            ky - 40 * size * Math.cos(at + 0.02) * 1.05,
          ];
      const paw = k.hand(px + 260 * (1 - comes), py + 200 * (1 - comes), 104, {
        pose: lost ? 'open' : 'grab',
        whose: 'szarlotka',
        angle: lost ? -24 : wrist,
      });

      // Whoever lives there was just having a bath.
      const shock = k.hold(t, off + 0.02, off + 0.03, 0.56, 0.57);
      const cross = k.hold(t, 0.56, 0.58, slams, slams + 0.02);
      const seen = off - 0.01 < t && t < slams;
      const reach = k.ramp(t, grabs - 0.05, grabs) * (1 - k.span(t, grabs + 0.03, slams) ** 2);
      const hop = 7 * k.beat(t, off + 0.02, off + 0.09);
      const ball = (x, y, r) => k.solid(k.disc(x, y, r), '#ffffff', 3, '#9cc6ee');
      const foam = range(9).map((i) =>
        ball(-50 + 12.5 * i, 45 - 7 * (i % 2) + 1.5 * k.swing(t, 4, 0.3 * i), 13 + 2 * (i % 3))
      );
      const bubbles = range(4).map((i) => {
        const u = (3 * t + i / 4) % 1;
        return k.oval(
          -38 + 25 * i + 4 * k.swing(u, 1),
          28 - 60 * u,
          5 * (1 - 0.5 * u),
          5 * (1 - 0.5 * u),
          '#ffffff',
          0.8 * (1 - u)
        );
      });
      const bather =
        k.at(
          0,
          -hop,
          k.at(
            0,
            72,
            mouse(k, t, {
              gasp: shock,
              cross,
              left: [-31, -54 - 8 * shock],
              // The arm that reaches for the door is drawn on its own.
              right: reach > 0.03 ? [20, -30] : [31, -54 - 8 * shock],
              look: [0.7, 0.7],
              turn: 0.3,
            }),
            { scale: 0.88 }
          ) + k.at(1, -37.5, showerCap(k), { scale: 0.9, sy: 0.86 })
        ) +
        foam.join('') +
        bubbles.join('');
      // Its arm comes out of the foam and pulls the door back.
      const from = [14, 34];
      const grip = [kx - 46 * size, ky - 36 * size].map((v, i) => v - dial[i]);
      const tip = grip.map((v, i) => k.lerp(from[i], v, reach));
      const arm = k.d`M${from[0]} ${from[1]}Q${(from[0] + tip[0]) / 2 + 4} ${Math.min(from[1], tip[1]) - 40 * reach} ${tip[0]} ${tip[1]}`;
      const long = reach > 0.03 ? limb(k, arm, '#cbbbb5', '#978480', 12) + ball(13, 37, 13) : '';
      const fist = reach > 0.03 && out > 0.7 ? k.solid(k.disc(...tip, 9), '#ffc4b4', 2.5) : '';

      // The music gets louder with the knob, and stops when there is none.
      const plays = 1 - k.hold(t, off - 0.005, off, slams + 0.03, slams + 0.05);
      const loud = k.lerp(0.45, 1, k.span(turn, -0.2, 0.2));
      const beat = plays * loud * Math.abs(k.swing(t, 9));
      const notes = range(5).map((i) => {
        const u = (3 * t + i / 5) % 1;
        const born = k.after(t, u / 3);
        if (born > off - 0.01 && born < slams + 0.03) return '';
        const strength = k.lerp(0.45, 1.15, k.hold(born, 0.14, 0.2, off, off + 0.02));
        return k.at(
          132 + 54 * ((i * 0.618) % 1) + 12 * k.swing(u, 1),
          156 - 104 * u,
          k.note(0, 0, 24, ['plum', 'coral', 'navy', 'gold', 'plum'][i], i % 2 === 1),
          {
            scale: strength * k.pop(u, 0, 0.25),
            opacity: 1 - k.ramp(u, 0.75, 1),
            angle: 10 * k.swing(u, 1),
          }
        );
      });
      const bang = k.shake(t, slams, slams + 0.1, 3);
      const art =
        k.at(
          240,
          326,
          k.at(
            -240,
            -326,
            radio(k, dial, beat) +
              notes.join('') +
              (seen ? k.at(...dial, k.inset(k.disc(0, 0, 57), 'home', 8, bather)) : '') +
              k.burst(...dial, 60, k.span(t, off, off + 0.14), {
                count: 12,
                tone: 'coral',
                width: 7,
              })
          ),
          { angle: 1.2 * bang + 0.5 * beat * k.swing(t, 18) }
        ) +
        k.at(...dial, long) +
        k.at(kx, ky, knob(k, turn), { scale: size, angle: 5 * bang }) +
        k.at(...dial, fist) +
        k.puff(dial[0] - 60, dial[1] + 50, 22, k.span(t, slams, slams + 0.12)) +
        k.puff(dial[0] + 62, dial[1] - 40, 22, k.span(t, slams, slams + 0.12)) +
        (comes > 0 ? paw : '');
      // So close that the knob is the biggest thing in the picture.
      return k.backdrop('rose') + paints + k.at(-108, -34, art, { scale: 1.18 });
    },
  },

  // Such a neck! He has never seen anybody so beautiful in his bath. A little cold, perhaps.
  kran: {
    ms: 6500,
    still: 0.47,
    draw(t, k) {
      const paints = swanPaints(k) + water(k);
      const [sees, comes, meets, kiss, cold, ends] = [0.1, 0.18, 0.38, 0.65, 0.75, 0.86];
      const near = k.ramp(t, comes, meets) * (1 - k.ramp(t, cold + 0.03, cold + 0.12));
      const bow =
        k.ramp(t, comes + 0.06, meets + 0.02) * (1 - k.ramp(t, cold + 0.015, cold + 0.06));
      const shock = k.hold(t, cold, cold + 0.01, ends + 0.03, ends + 0.05);
      const shiver = k.hold(t, cold + 0.06, cold + 0.08, 0.93, 0.96) * k.swing(t, 40);
      const drift = -40 * (1 - near) + 2 * shiver;
      const wonders = k.hold(t, kiss - 0.05, kiss - 0.04, kiss + 0.035, kiss + 0.045);
      const bird = swan(k, t, {
        bow,
        love: k.hold(t, sees, comes, cold, cold + 0.02),
        gasp: shock,
        joy: k.hold(t, meets, meets + 0.01, cold - 0.002, cold) * (1 - wonders),
        ruffled: k.hold(t, cold, cold + 0.02, 0.95, 0.99),
        tall: k.hold(t, sees, sees + 0.03, comes + 0.02, comes + 0.08),
        look: [
          k.lerp(0.1, 1, k.hold(t, sees - 0.02, sees, 0.95, 0.99)),
          k.lerp(k.lerp(0.3, -0.2, k.ramp(t, sees, comes)), 0.6, wonders),
        ],
        shut: k.beat(t, 0.03, 0.07) + k.beat(t, 0.93, 0.97),
      });

      // What the tap has to say: a rumble, a soap bubble on the beak, and then a cold shower.
      const rumble = k.hold(t, 0.53, 0.55, kiss - 0.04, kiss - 0.02) * k.swing(t, 38);
      const grown = k.ramp(t, 0.54, kiss - 0.03);
      const floats = k.ramp(t, kiss - 0.035, kiss);
      const pops = k.span(t, kiss, kiss + 0.08);
      const bubble =
        grown > 0.03 && pops === 0
          ? k.at(
              k.lerp(262, 243, floats),
              k.lerp(136 + 15 * grown, 142, floats),
              k.oval(0, 0, 17, 17, '#ffffff', 0.34) +
                k.line(k.disc(0, 0, 16), '#ffffff', 2.6, 0.95) +
                k.line('M7 9Q11 5 11 0', '#f4a6d8', 3, 0.9) +
                k.line('M-10-3Q-9-9-3-10', '#ffffff', 4),
              { scale: grown }
            )
          : '';
      const gush = k.ramp(t, cold, cold + 0.012) * (1 - k.ramp(t, ends, ends + 0.03));
      // First it hits the beak, and when he draws back it runs into the bath.
      const past = k.ramp(t, cold + 0.045, cold + 0.075);
      const stream = k.d`M262 134V${k.lerp(k.lerp(130, 138, k.span(t, cold, cold + 0.02)), 298, past)}`;
      const glints = range(5).map(
        (i) => k.d`M${262 + 4 * ((i % 3) - 1) * gush} ${140 + 150 * ((7 * t + i / 5) % 1)}v12`
      );
      const cascade =
        gush > 0.02
          ? k.line(stream, '#5fb0ee', 26 * gush) +
            k.line(stream, '#bfe6fd', 15 * gush) +
            (past < 1 ? '' : k.line(glints.join(''), '#ffffff', 4 * gush)) +
            (past < 0.95 ? k.at(252, 148, splash(k, t, gush), { scale: 1.1 * (1 - past) }) : '') +
            (past > 0.5
              ? k.at(262, 296, splash(k, t, gush), { scale: 0.62 * k.ramp(past, 0.5, 1) })
              : '')
          : '';

      const beats = k.pop(t, meets + 0.03, meets + 0.11) * (1 - k.ramp(t, cold, cold + 0.03));
      const thump = 1 + 0.07 * Math.max(0, k.swing(t, 11)) + 0.2 * k.beat(t, kiss, kiss + 0.07);
      const little = range(5).map((i) => {
        const u = (3 * t + i / 5) % 1;
        const born = k.after(t, u / 3);
        if (born < sees + 0.02 || born > cold - 0.02) return '';
        const x = born < meets ? 168 + drift : 236;
        const aside = [-0.9, 0.5, -0.3, 1, 0.1][i];
        return k.at(
          x + 74 * aside * u ** 0.7,
          (born < meets ? 76 : 64) - 50 * u,
          k.heart(0, 0, 11 + (i % 3) * 3, i % 2 ? 'coral' : '#f4748b'),
          {
            scale: k.pop(u, 0, 0.3),
            opacity: 1 - k.ramp(u, 0.55, 1),
            angle: 16 * k.swing(u + i / 5),
          }
        );
      });
      // How it shines, when one has just fallen in love with it.
      const gleam = (at) => k.beat(t, at, at + 0.13);
      const foam = [
        [20, 298, 15],
        [44, 304, 12],
        [2, 306, 13],
        [440, 300, 17],
        [468, 304, 15],
        [416, 306, 11],
      ].map(([x, y, r], i) =>
        k.solid(k.disc(x, y + 1.5 * k.swing(t, 2, 0.23 * i), r), '#ffffff', 3, '#9cc6ee')
      );
      const ripple = k.d`M-10 ${284 + 1.5 * k.swing(t, 2)}Q50 278 110 284T230 284T350 284T490 284V330H-10Z`;
      return (
        k.backdrop('dusk', { ground: 0 }) +
        paints +
        k.gradient('bath', ['#d3f0ff', '#93d0f4', '#62aee4'], 'x2="0" y2="1"') +
        k.path(ripple, 'bath') +
        k.at(22, 0, k.at(drift, 2.5 * k.swing(t, 2), bird) + little.join('')) +
        k.path(
          k.d`M-10 ${298 + k.swing(t, 2, 0.3)}Q50 292 110 298T230 298T350 298T490 298V330H-10Z`,
          '#a9dcf7',
          0.9
        ) +
        foam.join('') +
        k.at(22, 0, cascade) +
        k.path('M-10 318H490V370H-10Z', 'tub') +
        k.solid(k.pill(240, 314, 520, 26, 11), 'tub', [0, 5]) +
        k.line('M30 309H180M196 309v.1', '#ffffff', 5, 0.9) +
        k.at(
          22,
          0,
          k.at(rumble, 0.6 * rumble, swanTap(k, 90 * gush)) +
            k.at(236, 196, k.heart(0, 0, 32, 'red'), { scale: beats * thump }) +
            bubble +
            k.burst(240, 142, 13, pops, { count: 9, tone: '#ffffff', width: 5 }) +
            k.sparkle(343, 82, 24 * (gleam(0.09) + gleam(0.41))) +
            k.sparkle(374, 112, 13 * (gleam(0.12) + gleam(0.44)))
        )
      );
    },
  },

  // So long is he that he hunts his own tail. And that it takes a while until the bite arrives.
  rura: {
    ms: 6500,
    still: 0.31,
    draw(t, k) {
      const paints = pipePaints(k);
      const [y1, y2, end, bend] = [106, 258, 304, 138];
      const [sees, stalks, bites, arrives, calms] = [0.12, 0.2, 0.4, 0.58, 0.75];

      // The pain runs from one end of the pipe to the other, for he is a very long dog.
      const runs = k.span(t, bites + 0.04, arrives);
      const [straight, half] = [end - bend, (y2 - y1) / 2];
      const curve = Math.PI * half;
      const length = 2 * straight + curve;
      const far = runs * length;
      const swell = 17 * k.hold(runs, 0, 0.1, 0.9, 1);
      // Inside the bend there is hardly any room for it.
      const tight = k.hold(
        far,
        straight - 40,
        straight + 20,
        length - straight - 20,
        length - straight + 40
      );
      // A place on the pipe: how far from its lower end, and how far out from its middle.
      const place = (way, out) => {
        const a = (way - straight) / half;
        if (a < 0) return [end - way, y2 + out];
        if (a > Math.PI) return [bend + way - straight - curve, y1 - out];
        return [bend - (half + out) * Math.sin(a), y1 + half + (half + out) * Math.cos(a)];
      };
      const pain = (r, tone) => {
        if (swell < 0.5) return '';
        const edge = (side, high) =>
          range(13).map((i) => {
            const way = Math.max(-8, Math.min(length + 8, far + 13 * (i - 6)));
            return place(way, side * (r + high * Math.sin((Math.PI * i) / 12) ** 2));
          });
        const [one, other] = [edge(1, swell), edge(-1, swell * (1 - 0.85 * tight)).reverse()];
        const [[ax, ay], [bx, by]] = [one[0], other[0]];
        return k.path(k.d`M${ax} ${ay}${soften(k, one)}L${bx} ${by}${soften(k, other)}Z`, tone);
      };

      // Where his head is, moment after moment.
      const when = [
        0,
        sees,
        stalks,
        0.36,
        bites,
        bites + 0.02,
        arrives - 0.01,
        arrives + 0.015,
        0.71,
        calms,
        0.86,
        1,
      ];
      const keys = (values) =>
        track(
          k,
          t,
          values.map((v, i) => [when[i], v])
        );
      const sniff = 2.5 * k.hold(t, stalks, stalks + 0.02, 0.34, 0.36) * k.swing(t, 16);
      const howl = k.hold(t, arrives - 0.004, arrives + 0.01, 0.7, 0.72);
      const hx = keys([378, 378, 380, 374, 368, 380, 380, 380, 380, 376, 378, 378]) + sniff;
      const hy =
        keys([102, 102, 116, 110, 104, 164, 164, 98, 100, 112, 102, 102]) +
        1.5 * howl * k.swing(t, 30);
      const angle = keys([-4, -4, 38, 46, 40, 60, 60, -32, -28, 34, -4, -4]) + sniff;
      const glad = k.hold(k.after(t, 0.85), 0, 0.02, 0.23, 0.26);
      const waits = k.hold(t, bites + 0.035, bites + 0.045, arrives - 0.01, arrives - 0.004);

      // The tail, which does not know who it belongs to.
      const free = 1 - k.hold(t, bites, bites + 0.01, 0.72, 0.76);
      const wag =
        k.lerp(1, 0.3, k.hold(t, stalks, stalks + 0.04, 0.8, 0.86)) * free * k.swing(t, 9);
      const tip = [406 + 17 * wag, 202 - 4 * Math.abs(wag) + 22 * (1 - free)];
      const tail = taper(k, [[308, y2 + 6], [384 + 4 * wag, y2 + 20], tip], 28, 9);
      const hurt = k.pop(t, 0.72, 0.77) * (1 - k.ramp(t, 0.94, 0.99));

      const way = k.d`M${end - 32} ${y1}H${bend}A${half} ${half} 0 0 0 ${bend} ${y2}H${end - 32}`;
      const ring = (x, y, w, h) =>
        k.solid(k.pill(x, y, w, h, 8), 'copper', [5, 8]) +
        [-40, 0, 40].map((dy) => k.solid(k.disc(x, y + dy, 5.5), 'steel', 2)).join('');
      const hole = (y) =>
        k.oval(end + 14, y, 15, 43, '#7a3a26') + k.oval(end + 13, y, 11.5, 38, '#2f1622');
      // Whoever comes out of the pipe is seen in its mouth and to the right of it.
      const outside = (y) =>
        k.d`M${end + 13} ${y - 38}A11.5 38 0 0 0 ${end + 13} ${y + 38}V420H620V-120H${end + 13}Z`;
      const neck = (dy) =>
        k.d`M${end - 10} ${y1 + 4 + dy}C${end + 32} ${y1 - 2 + dy} ${hx - 38} ${hy - 4 + dy} ${hx - 10} ${hy + 6 + dy}`;
      const tears = range(4).map((i) => {
        const u = (6 * t + i / 4) % 1;
        const side = i % 2 ? 1 : -1;
        return howl > 0.5
          ? k.at(hx - 4 + side * (20 + 34 * u), hy - 20 - 26 * u + 60 * u * u, drop(k), {
              scale: 0.62 * (1 - 0.5 * u),
              angle: 40 * side,
            })
          : '';
      });
      const pipe =
        k.line(way, '#94482a', 92) +
        pain(46, '#94482a') +
        k.at(-1.5, -2.5, k.line(way, 'long', 85) + pain(42.5, 'long')) +
        k.line(
          k.d`M${end - 22} ${y1 - 24}H${bend}C${bend - 50} ${y1 - 24} ${bend - 88} ${y1 + 10} ${bend - 97} ${y1 + 56}`,
          '#fff1e2',
          10,
          0.75
        ) +
        k.line(k.d`M${bend + 22} ${y2 - 24}H${end - 22}`, '#fff1e2', 9, 0.6) +
        ring(bend + 4, y1, 24, 106) +
        ring(bend + 4, y2, 24, 106) +
        ring(end, y1, 30, 118) +
        ring(end, y2, 30, 118) +
        hole(y1) +
        hole(y2);
      return (
        k.backdrop('sky') +
        paints +
        k.shadow(182, 312, 176) +
        k.at(1.5 * howl * k.swing(t, 24), 0, pipe) +
        k.clip(outside(y2), k.line(tail, '#26202e', 7) + k.path(tail, 'soot')) +
        (hurt > 0.02
          ? k.at(tip[0] - 4, tip[1] + 17, plaster(k), { scale: 0.7 * hurt, angle: -20 })
          : '') +
        k.clip(outside(y1), k.line(neck(0), '#26202e', 54) + k.line(neck(-2), 'soot', 47)) +
        k.at(
          hx,
          hy,
          dachshund(k, t, {
            look: waits ? [0.2, -0.5] : t > sees && t < 0.84 ? [0.7, 0.9] : [0.4, 0],
            hunt: k.hold(t, stalks, stalks + 0.04, bites + 0.03, bites + 0.04),
            open:
              0.4 * glad * (0.7 + 0.3 * k.swing(t, 12)) + k.beat(t, bites - 0.05, bites + 0.025),
            yelp: howl,
            shut: howl,
            joy: glad,
            perk: 0.5 * k.hold(t, sees, sees + 0.03, bites - 0.02, bites) + howl,
          }),
          { angle, scale: 0.96 }
        ) +
        k.burst(404, 230, 28, k.span(t, bites, bites + 0.1), { count: 8, width: 6 }) +
        tears.join('')
      );
    },
  },
};
