/**
 * Unit 5, the first half: who pays for what, and how to settle it without a quarrel. The creatures and
 * things that only live here come first, word by word. Below, each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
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
  const { look = [0, 0], shut = 0, joy = 0, wide = 1, lid = 0, slant = 0 } = options;
  const { skin = brown, ink = brown } = options;
  const curve = (side, bow) =>
    k.line(
      k.d`M${x - r} ${y + side * r}Q${x} ${y + bow * r} ${x + r} ${y + side * r}`,
      ink,
      0.4 * r
    );
  if (joy > 0.5) return curve(0.35, -1.05);
  const open = Math.max(0, wide * (1 - Math.max(shut, 1.8 * joy)));
  if (open < 0.22) return curve(-0.1, 0.95);
  const h = 1.16 * r * open;
  const [ix, iy] = [x + 0.24 * r * look[0], y + 0.24 * r * look[1]];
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
        k.oval(ix + 0.18 * r, iy + 0.36 * r, 0.3 * r, 0.2 * r, '#8a4a2a', 0.8) +
        k.oval(ix - 0.24 * r, iy - 0.32 * r, 0.25 * r, 0.27 * r, '#ffffff') +
        (lid > 0.02 ? k.path(cover, skin) : '')
    ) +
    k.line(lash, ink, 0.24 * r)
  );
}

/** Grows from nothing to its size, with a small bounce at the end. */
const swell = (k, t, a, b) => 0.25 * k.pop(t, a, b) + 0.75 * k.ramp(t, a, b);

/** All of a scene but its backdrop, a little smaller, so that nothing comes too near to the edge. */
const smaller = (k, scale, art) => k.at(240 * (1 - scale), 330 * (1 - scale), art, { scale });

/** A thick line in the colour `tone` with its shade `deep` below: arms and legs. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

/** A wing with white feathers, to the right of 0 0. */
const wing = (k) =>
  k.solid(
    'M-4 6C6-30 36-56 74-52C78-42 74-34 66-30C76-26 76-14 66-10C70-2 62 8 50 8C48 16 34 20 24 16C12 18 0 16-4 6Z',
    '#ffffff',
    5,
    '#9fb4dd'
  ) + k.line('M20-6Q38-26 62-30M20 6Q38-6 60-10', '#bccbe8', 3, 0.8);

// ---- skoro: a capybara under a lemon tree ----

/** A lemon around 0 0, 62 px long. */
const lemon = (k) =>
  k.solid(
    'M-26 7C-31 6-32-4-26-6C-17-21 12-22 21-10C26-9 32-6 32 0C32 6 26 9 21 10C12 22-17 21-26 7Z',
    'lemon',
    [4, 5],
    '#d9891a'
  ) + k.line('M-13-11Q-5-16 5-15', '#fffde6', 5, 0.9);

/** Two leaves with their twig: a lemon hangs below 0 0. */
const twig = (k) =>
  k.line('M0-16V2', '#5f7d3a', 4.5) +
  k.solid('M0-2C-10-18-32-20-46-10C-36 6-14 10 0-2Z', 'foliage', 3) +
  k.solid('M0-2C8-18 28-24 44-16C36 0 14 8 0-2Z', 'foliage', 3) +
  k.line('M-6-4Q-18-11-32-9M6-4Q18-12 30-14', '#d8f5c8', 1.8, 0.5);

/** The crown of the tree along the top of the stage. */
function crown(k, sway) {
  const far =
    'M-20-20H500V34A40 34 0 0 1 440 62A44 36 0 0 1 362 70A50 34 0 0 1 276 60A46 32 0 0 1 196 66A48 36 0 0 1 112 84A52 40 0 0 1 24 92A44 40 0 0 1-20 96Z';
  const near =
    'M-20-20H500V8A44 32 0 0 1 428 34A46 32 0 0 1 344 38A50 30 0 0 1 256 30A46 30 0 0 1 172 38A46 34 0 0 1 88 52A50 38 0 0 1 4 62A30 30 0 0 1-20 66Z';
  const tufts = [
    [46, 28, -8],
    [130, 14, 10],
    [214, 22, -14],
    [300, 8, 6],
    [386, 18, -6],
    [456, 8, 12],
    [84, 72, 14],
    [236, 52, 4],
    [404, 54, -10],
  ].map(([x, y, angle]) =>
    k.at(
      x,
      y,
      k.path('M0 7C-8-5-22-8-32-2C-25 8-10 12 0 7C8-5 22-8 32-2C25 8 10 12 0 7Z', '#a9e29a', 0.4),
      { angle }
    )
  );
  return k.at(
    2 * sway,
    0,
    k.solid(far, 'shadeleaf', 8) + k.solid(near, 'foliage', 7) + tufts.join('')
  );
}

/** The lemon press for the head: a dish with a long beak on the right, and the cone in its middle. */
function lemonPress(k, juice) {
  const cone = 'M-25-3C-23-27-9-43 0-47C9-43 23-27 25-3Q0 6-25-3Z';
  return (
    k.solid(
      'M-64-8C-60 14-36 25 0 25C28 25 46 19 58 6L118 21Q127 22 128 15Q128 8 120 5L64-8Z',
      'paper',
      6,
      '#8fa3c4'
    ) +
    k.oval(0, -8, 64, 14.5, '#ffffff') +
    k.oval(1, -7, 56, 11, '#dbe3ee') +
    (juice > 0.02
      ? k.oval(1, -6, 56 * juice, 10.5 * juice, '#ffd93b') +
        k.line(k.d`M52 -3L${k.lerp(56, 122, juice)} ${k.lerp(-2, 13, juice)}`, '#ffd93b', 7 * juice)
      : '') +
    k.solid(cone, 'paper', 5, '#8fa3c4') +
    k.line('M0-44V1M-8-38Q-15-22-15 0M8-38Q15-22 15 0', '#b9c5d8', 2.8, 0.9)
  );
}

/**
 * A capybara that sits with its feet at 0 0, 212 px tall. `lid` 0…1 lowers its lids, `joy` closes the
 * eyes in bliss, `cross` lowers the brows and `suck` rounds the mouth for a straw. `reach` 0…1 puts a
 * paw around `cup`, art on its right, and `hat` is art on its head.
 */
function capybara(
  k,
  { look, lid, joy = 0, shut = 0, cross = 0, suck = 0, reach = 0, hat = '', cup = '' }
) {
  const [fur, dark] = ['#bb8049', '#7c4c2a'];
  const foot = (side) =>
    k.solid(k.pill(side * 45, -11, 62, 30, 15), 'capydeep', 4) +
    k.line(k.d`M${side * 45 - 10} -8v7M${side * 45 + 9} -8v7`, brown, 3, 0.45);
  const arm = (side) => {
    const far = side > 0 ? reach : 0;
    const [hx, hy] = [side * k.lerp(28, 99, far), k.lerp(-52, -42, far)];
    return (
      limb(
        k,
        k.d`M${side * 58} -94Q${side * k.lerp(80, 96, far)} ${k.lerp(-58, -76, far)} ${hx} ${hy}`,
        fur,
        dark,
        25
      ) + k.line(k.d`M${hx - 3 * side} ${hy - 5}v10M${hx + 5 * side} ${hy - 6}v10`, brown, 2.6, 0.4)
    );
  };
  const ear = (side) =>
    k.solid(
      k.d`M${side * 42} -196C${side * 44} -214 ${side * 60} -218 ${side * 69} -208C${side * 76} -198 ${side * 70} -180 ${side * 58} -176Z`,
      'capy',
      3
    ) + k.oval(side * 60, -198, 6, 8, dark, 0.75);
  const dots = both((side) => k.d`M${side * 36} -118v.1M${side * 46} -112v.1M${side * 34} -106v.1`);
  return (
    k.shadow(0, 0, 104) +
    k.solid(
      'M0-134C46-134 66-108 76-74C90-28 78 4 46 4H-46C-78 4-90-28-76-74C-66-108-46-134 0-134Z',
      'capy',
      10
    ) +
    k.oval(0, -44, 46, 42, '#e3b27c', 0.7) +
    both(foot) +
    arm(-1) +
    both(ear) +
    k.solid(
      'M-44-200C-34-212 34-212 44-200C58-186 66-164 70-136C74-102 56-82 0-82C-56-82-74-102-70-136C-66-164-58-186-44-200Z',
      'capy',
      8
    ) +
    k.path(
      'M0-176C24-176 44-166 52-148C64-128 64-104 50-94C40-87 20-84 0-84C-20-84-40-87-50-94C-64-104-64-128-52-148C-44-166-24-176 0-176Z',
      'capydeep'
    ) +
    k.path('M-36-152C-36-172 36-172 36-152C36-140 16-136 0-136C-16-136-36-140-36-152Z', '#4d2a19') +
    both((side) => k.at(side * 20, -151, k.oval(0, 0, 9, 5.4, '#1f0c08'), { angle: side * 18 })) +
    k.line('M-20-163Q-6-168 10-167', '#ffffff', 3.2, 0.35) +
    k.line(dots, '#3a1a10', 3, 0.5) +
    (suck > 0.5
      ? k.line('M0-136V-122', brown, 3.6) + k.oval(3, -112, 9, 8, throat)
      : k.line('M0-136V-118M-24-112Q-12-104 0-118Q12-104 24-112', brown, 4)) +
    both((side) => k.oval(side * 60, -134, 9, 7, blush, 0.8)) +
    both((side) =>
      eye(k, side * 43, -174, 11.5, { look, joy, shut, lid, slant: side * 0.1, skin: '#a66c3a' })
    ) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 56} ${-192 + 2 * cross}Q${side * 44} ${-195 + 4 * cross} ${side * 32} ${-192 + 9 * cross}`
      ),
      brown,
      4.4
    ) +
    k.at(0, -204, hat) +
    cup +
    arm(1)
  );
}

/** A tumbler that stands at 0 0, 84 px high. `full` 0…1 is the lemonade in it, `drinker` its straw. */
function tumbler(k, full, t, drinker) {
  const glass = 'M-34-84H34L27-6Q26 0 20 0H-20Q-26 0-27-6Z';
  const top = -6 - 66 * full;
  const ice = (x, dy, shift, angle) =>
    k.at(x, top + dy + 1.5 * k.swing(t, 3, shift), k.solid(k.pill(0, 0, 18, 18, 5), '#eefaff', 3), {
      angle,
    });
  return (
    k.shadow(3, 0, 40) +
    k.path(glass, '#ffffff', 0.5) +
    (full > 0.03 ? k.clip(glass, k.path(k.d`M-40 ${top}H40V4H-40Z`, 'lemon')) : '') +
    drinker +
    (full > 0.03
      ? k.clip(
          glass,
          k.path(k.d`M-40 ${top}H40V4H-40Z`, 'lemon', 0.55) +
            k.oval(0, top, 26 + 8 * full, 5, '#fff3a6') +
            ice(-12, 7, 0, -16) +
            ice(9, 11, 0.3, 20)
        )
      : '') +
    k.path('M-29-78H-19L-15-8H-22Z', '#ffffff', 0.55) +
    k.line('M-34-84L-27-6Q-26 0-20 0H20Q26 0 27-6L34-84', '#ffffff', 4, 0.9)
  );
}

/** A striped straw from `a` to `d`. It bends like a curve with the handles `b` and `c`. */
function straw(k, [a, b, c, d]) {
  const point = (u) => {
    const v = 1 - u;
    return [0, 1].map(
      (i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]
    );
  };
  const way = k.d`M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`;
  const rings = range(11).map((i) => {
    const [[x, y], [nx, ny]] = [point((i + 0.35) / 11), point((i + 0.72) / 11)];
    return k.d`M${x} ${y}L${nx} ${ny}`;
  });
  return (
    k.at(1.5, 2, k.line(way, brown, 9, 0.25)) +
    k.line(way, '#fffdf6', 8.5) +
    // The rings end straight, and not round like all other lines.
    `<path d="${rings.join('')}" fill="none" stroke="#e8543f" stroke-width="8.5"/>`
  );
}

/** Where something is that jumps from place to place. Each leg is [from when, to when, x, y, x, y, how high]. */
function leaps(t, legs) {
  const leg = legs.find(([, until]) => t < until);
  if (!leg || t < legs[0][0]) return null;
  const [a, b, ax, ay, bx, by, high] = leg;
  const u = (t - a) / (b - a);
  return [ax + (bx - ax) * u, ay + (by - ay) * u - 4 * high * u * (1 - u)];
}

/** A slice of lemon on the rim of a glass and a straw: the small picture of a lemonade around 0 0, 66 px high. */
const lemonade = (k) => {
  const glass = 'M-19-26H19L15 27Q14.5 32 9 32H-9Q-14.5 32-15 27Z';
  return (
    k.line('M4 20L13-40L23-43', '#e8543f', 5) +
    k.path(glass, '#ffffff', 0.9) +
    k.clip(
      glass,
      k.path('M-24-14H24V40H-24Z', 'lemon') +
        k.oval(0, -14, 18, 3.6, '#fff7b8') +
        k.at(-5, -3, k.path(k.pill(0, 0, 11, 11, 3), '#ffffff', 0.75), { angle: 18 }) +
        k.at(5, 9, k.path(k.pill(0, 0, 11, 11, 3), '#ffffff', 0.6), { angle: -14 })
    ) +
    k.line('M-19-26L-15 27Q-14.5 32-9 32H9Q14.5 32 15 27L19-26', '#8fb6dd', 3.4, 0.9) +
    k.at(
      -19,
      -26,
      k.solid(k.disc(0, 0, 11), 'lemon', 2, '#d9891a') +
        k.path(k.disc(0, 0, 7.5), '#fffbd2') +
        k.line('M0-5V5M-4.5-2.5L4.5 2.5M-4.5 2.5L4.5-2.5', '#f2b41f', 1.6)
    )
  );
};

// ---- powinien: a pig in the mud and its good angel ----

/**
 * The head of a pig around 0 0, 128 px wide. `skin` is its paint, `droop` 0…1 lets the ears hang, `guilt`
 * lifts the brows and bends the mouth, `strict` knits the brows, `grin` 0…1 opens the mouth.
 */
function pigHead(k, options) {
  const {
    skin = 'pig',
    look = [0, 0],
    shut = 0,
    joy = 0,
    droop = 0,
    guilt = 0,
    strict = 0,
  } = options;
  const ear = (side) =>
    k.at(
      side * 38,
      -38,
      k.solid(
        'M-20 14C-26-14-16-40 8-46C26-42 30-14 20 12Q0 24-20 14Z',
        skin,
        [side > 0 ? 5 : 3, 4],
        '#c95574'
      ) + k.path('M-9 9C-12-10-6-28 8-34C18-28 20-8 13 8Q2 14-9 9Z', '#e4738c', 0.75),
      { angle: side * (24 + 62 * droop), sx: side }
    );
  const brow = (side) =>
    k.d`M${4 + side * 40} ${-27 + 5 * guilt - 4 * strict}Q${4 + side * 29} ${-34 - guilt + 2 * strict} ${4 + side * 18} ${-29 - 6 * guilt + 9 * strict}`;
  const mouth = strict
    ? k.line('M-8 41Q6 34 20 41', brown, 4.4)
    : guilt > 0.5
      ? k.line('M-14 41q7-7 13 0t13 0t12-2', brown, 4.4)
      : k.path('M-18 35Q6 45 30 35Q28 54 6 54Q-15 54-18 35Z', throat) +
        k.path('M-6 49Q6 42 18 49Q13 54 6 54Q-2 54-6 49Z', blush);
  return (
    both(ear) +
    k.solid(
      'M0-52C34-54 62-34 64-2C66 32 40 58 2 58C-38 58-66 32-64-2C-62-32-36-52 0-52Z',
      skin,
      8,
      '#c95574'
    ) +
    both((side) => k.oval(4 + side * 44, 16, 11, 8, '#ff7d86', 0.7)) +
    k.solid(k.pill(6, 14, 56, 39, 19), 'snout', 5, '#c95574') +
    both((side) => k.oval(6 + side * 10, 14, 5, 7.5, '#a33b56')) +
    k.line('M-9 3Q-2-1 8-1', '#ffe9ea', 4, 0.8) +
    mouth +
    both((side) => eye(k, 4 + side * 29, -10, 11.5, { look, shut, joy })) +
    k.line(both(brow), brown, 5)
  );
}

/** A lump of mud that sticks somewhere around 0 0 and runs down a little. */
const blob = (k) =>
  k.solid(
    'M-22-4C-20-16-4-14 2-18C12-22 24-14 22-4C30 0 26 10 18 9C16 16 17 24 12 25C6 26 7 16 4 11C-2 14-6 12-8 9C-10 14-14 20-18 17C-22 14-17 8-19 5C-28 4-28-2-22-4Z',
    'mud',
    3
  );

// The puddle around 0 0. The pig lies in it up to y = 0, and the near half of the mud is in front of it.
const puddle = {
  all: 'M-176 4C-182-14-152-30-114-32C-86-46-32-42 2-37C46-49 106-42 130-28C164-26 184-10 176 4C180 24 146 33 112 35C82 50 34 48 0 43C-40 53-96 47-122 36C-158 34-182 22-176 4Z',
  near: 'M-176 4C-152-7-142 8-114 2C-86-6-72 8-42 4C-12-2 4 10 34 4C62-2 74 10 104 3C132-4 152 8 176 4C180 24 146 33 112 35C82 50 34 48 0 43C-40 53-96 47-122 36C-158 34-182 22-176 4Z',
  above:
    'M-280-300H280V4H176C180 24 146 33 112 35C82 50 34 48 0 43C-40 53-96 47-122 36C-158 34-182 22-176 4H-280Z',
};

/** A fly around 0 0 that looks to the right. `beat` -1…1 moves its wings. */
const fly = (k, beat) =>
  both((side) =>
    k.at(side * 2, -5, k.path('M0 0C-8-4-9-19 0-19C9-19 8-4 0 0Z', '#a9cbe6', 0.85), {
      angle: side * (30 + 14 * beat),
    })
  ) +
  k.solid(k.pill(-1, 1, 21, 14, 7), '#6a5480', [2, 2.5], '#3d2c50') +
  k.line('M-6-4Q-4 1-6 6M-1-5Q1 1-1 7', '#3d2c50', 2.2, 0.55) +
  k.oval(8, -2, 4.6, 5, '#ffffff') +
  k.oval(9.4, -1.6, 2.4, 2.9, brown);

/** The pig on its back in the puddle. `face` is its head, `tilt` turns it, `toes` moves the feet. */
function pigAtEase(k, { face, toes, tilt }) {
  const leg = (x, y, turn) =>
    k.at(
      x,
      y,
      k.solid('M-17 60C-18 20-16-6-13-20H13C16-6 18 20 17 60Z', 'pig', [5, 3], '#c95574') +
        k.solid('M-15-18C-16-36-10-42-2-41L0-32L2-41C10-42 16-36 15-18Q0-12-15-18Z', '#7b3f4d', 3),
      { angle: turn }
    );
  return (
    limb(k, 'M-98-52Q-160-84-116-142', '#f59eae', '#d6708a', 27) +
    leg(118, -26, 22 + 7 * toes) +
    leg(150, -18, 40 - 7 * toes) +
    k.solid(
      'M-134 60C-142-34-112-84-62-84C-10-104 60-96 92-46C104-24 108 20 106 60Z',
      'pig',
      [10, 6],
      '#c95574'
    ) +
    k.line('M-6-83C24-86 48-76 64-56', '#fff0f0', 8, 0.65) +
    k.at(44, -46, blob(k), { scale: 1.05 }) +
    k.at(-112, -40, blob(k), { scale: 0.8, angle: -14 }) +
    k.at(
      -70,
      -116,
      face +
        k.at(-4, -57, blob(k), { scale: 1.2, angle: -4 }) +
        k.at(-44, 34, blob(k), { scale: 0.52, angle: 20 }),
      { angle: tilt }
    ) +
    limb(k, 'M-52-50Q-18-20 16-32', '#f9a9b6', '#d6708a', 27) +
    k.at(16, -32, blob(k), { scale: 0.5 })
  );
}

/** The ring over the head of an angel, around 0 0. */
const ringOfLight = (k) => {
  const ring = 'M-30 0A30 9 0 1 1 30 0A30 9 0 1 1-30 0Z';
  return k.line(ring, '#d98c1c', 8) + k.at(0, -1.5, k.line(ring, '#ffd95c', 5.5));
};

/**
 * The good angel of the pig. It floats with the middle of its gown at 0 0. `point` 0…1 stretches an arm,
 * `reach` 0…1 a little more, `sigh` 0…1 shuts the eyes, `nod` turns the head and `flap` -1…1 the wings.
 */
function goodAngel(k, { point, flap, look, sigh, nod, reach }) {
  const [hx, hy] = [k.lerp(32, 82, point) + 9 * reach, k.lerp(24, 34, point) + 6 * reach];
  const [ex, ey] = [k.lerp(58, 46, point), k.lerp(2, -2, point)];
  // A trotter at the end of an arm, `turn` is where it points.
  const trotter = (x, y, turn) =>
    k.at(
      x,
      y,
      k.solid(
        'M-9-9H5C13-9 18-6 19-2L10 0L19 2C18 6 13 9 5 9H-9Q-12 0-9-9Z',
        '#b0607a',
        [2, 3],
        '#7d3c57'
      ),
      { angle: turn }
    );
  return (
    k.oval(0, -20, 118, 104, 'halo') +
    both((side) =>
      k.at(side * 16, -12, wing(k), {
        sx: side * (1 - 0.22 * flap),
        sy: 1 + 0.08 * flap,
        angle: side * (4 - 12 * flap),
      })
    ) +
    both((side) => k.solid(k.pill(side * 12, 54, 17, 20, 7), '#b0607a', 3)) +
    k.solid(
      'M-17-30C-28 4-38 30-42 44C-28 58-10 48 0 54C10 48 28 58 42 44C38 30 28 4 17-30Z',
      '#ffffff',
      6,
      '#9fb4dd'
    ) +
    trotter(-28, 21, 24) +
    limb(k, 'M-20-6Q-56 0-34 18', '#ffffff', '#c5d2ec', 18) +
    k.at(
      0,
      -24,
      k.at(
        0,
        -38,
        pigHead(k, { skin: 'angelpig', look, strict: 1, shut: sigh }) +
          k.at(2, -78, ringOfLight(k)),
        { scale: 0.68 }
      ),
      { angle: nod }
    ) +
    trotter(hx + k.lerp(-4, 9, point), hy + k.lerp(4, 8, point), k.lerp(142, 42, point)) +
    limb(k, k.d`M20 -6Q${ex} ${ey} ${hx} ${hy}`, '#ffffff', '#c5d2ec', 18)
  );
}

/** A wash tub that stands at 0 0, full of foam, with a duck. */
function washTub(k, t) {
  const tub = 'M-70-66H70L58-6Q56 2 46 3Q0 10-46 3Q-56 2-58-6Z';
  const foam = [
    [-58, -72, 17],
    [-34, -82, 21],
    [-2, -76, 20],
    [58, -72, 17],
    [32, -80, 20],
    [12, -68, 18],
    [-20, -66, 16],
  ];
  const seams = [-36, -12, 12, 36].map((x) => k.d`M${x} -58L${0.84 * x} 4`);
  return (
    k.shadow(0, 2, 78) +
    k.at(
      14,
      -88 + 2 * k.swing(t, 2),
      k.solid(
        'M-22 6C-30-6-26-16-14-14C-8-12-4-10 4-12C-2-30 28-32 27-12C27-6 25-2 22 4C18 18-14 20-22 6Z',
        'gold',
        4
      ) +
        k.solid('M25-18C34-20 40-16 40-13C38-9 30-8 25-10Z', 'orange', 2) +
        k.oval(17, -18, 2.8, 3.2, brown) +
        k.line('M-14-2Q-6 6 4-1', '#c8861c', 3, 0.7)
    ) +
    k.solid(tub, 'teal', 8) +
    k.line(seams.join(''), k.ink('teal'), 3, 0.4) +
    k.clip(tub, k.line('M-80-44Q0-36 80-44M-80-14Q0-4 80-14', 'gold', 9)) +
    k.solid(foam.map(([x, y, r]) => k.disc(x, y, r)).join(''), '#ffffff', 5, '#93b9e2') +
    k.line('M-44-90q6-6 13-5M22-90q6-5 12-3', '#cfe2f5', 3.4, 0.9)
  );
}

// ---- dogadać się: a knight and a dragon ----

/** Tongues of fire that blow from 0 0 to the left, `long` px far and `wide` px high. */
function flame(k, t, long, wide) {
  const lick = (far, high, shift) => {
    const [a, b] = [1 + 0.07 * k.swing(t, 17, shift), 1 + 0.12 * k.swing(t, 23, shift)];
    const [l, h] = [far * long * a, high * wide];
    return k.d`M4 0C${-0.16 * l} ${-0.5 * h * b} ${-0.5 * l} ${-0.62 * h} ${-0.7 * l} ${-0.34 * h * b}C${-0.78 * l} ${-0.3 * h} ${-0.86 * l} ${-0.36 * h} ${-l} ${-0.2 * h * b}C${-0.92 * l} ${0.02 * h} ${-0.98 * l} ${0.16 * h} ${-0.88 * l} ${0.3 * h * b}C${-0.66 * l} ${0.24 * h} ${-0.6 * l} ${0.6 * h} ${-0.4 * l} ${0.46 * h * b}C${-0.2 * l} ${0.5 * h} ${-0.1 * l} ${0.24 * h} 4 0Z`;
  };
  return (
    k.path(lick(1, 1, 0), 'fire') +
    k.path(lick(0.76, 0.7, 0.3), 'gold') +
    k.path(lick(0.5, 0.42, 0.6), '#fff6c9')
  );
}

/** A piece of popcorn around 0 0. */
const popcorn = (k) =>
  k.solid(
    'M-3-13C6-18 16-10 12-2C19 2 16 14 7 12C4 19-8 18-9 10C-18 11-20-1-12-4C-15-12-8-17-3-13Z',
    '#fff8e4',
    [3, 3.5],
    '#e3ab52'
  ) + k.path('M-5-1Q0-6 5-1Q3 5-1 4Q-5 3-5-1Z', '#f6c75a', 0.8);

/** An ear of corn that stands on its leaves at 0 0, 88 px high. `bare` 0…1 is how much has popped. */
function corn(k, bare = 0) {
  const ear = 'M0-88C15-86 21-62 20-38C19-16 13-2 0 0C-13-2-19-16-20-38C-21-62-15-86 0-88Z';
  const rows = range(7).map((i) => k.d`M-24 ${-80 + 12 * i}Q0 ${-72 + 12 * i} 24 ${-80 + 12 * i}`);
  return (
    k.solid(ear, k.blend('#f8c54c', '#e6cf9c', bare), 5, '#c9731a') +
    k.clip(
      ear,
      k.line(rows.join('') + 'M-10-90Q-16-40-9 2M0-90V2M10-90Q16-40 9 2', '#d98c1f', 2.6, 0.75)
    ) +
    k.line('M-8-72Q-13-52-12-34', '#fff6c9', 4.5, 0.75) +
    k.solid('M2 8C-22 4-32-18-30-44C-16-36-4-20 2 8Z', 'leaf', 4) +
    k.solid('M-2 8C20 6 32-12 32-36C16-30 4-16-2 8Z', 'leaf', 4)
  );
}

/** A sword whose grip is at 0 0. It points up, and corn may sit on its blade. */
const sword = (k, load) =>
  k.solid('M-7-14V-122L0-138L7-122V-14Z', 'steel', [5, 0]) +
  k.line('M0-20V-122', '#7f8ea5', 2, 0.6) +
  load +
  k.solid(k.pill(0, 0, 10, 34, 5), 'wood', 3) +
  k.solid(k.pill(0, -15, 46, 10, 5), 'gold', 3) +
  k.solid(k.disc(0, 19, 7.5), 'gold', 2.5);

/**
 * A rooster in armour with its feet at 0 0, 168 px tall. It looks to the right. Its comb is the plume of
 * the helmet. `cross` knits its brows, `soot` 0…1 is how black it is, `open` 0…1 opens the beak, `hold`
 * is where the grip of the sword is, `turn` its angle, `load` art on the blade and `hand` where the other
 * wing is.
 */
function roosterKnight(
  k,
  { cross = 0, soot = 0, joy = 0, shut = 0, look, hold, turn, load = '', hand, open = 0 }
) {
  const feather = (way, tone) => k.solid(way, tone, 4);
  const white = k.blend('#fff8ea', '#4b4048', soot);
  const shade = k.blend('#a9b4d6', '#241d28', soot);
  const metal = soot > 0.02 ? k.blend('#c6cfd8', '#6b6673', soot) : 'steel';
  const leg = (x) =>
    k.line(k.d`M${x} -34V-6M${x - 9} -3H${x + 14}M${x} -5L${x + 12} -9`, '#f0a02c', 6.5);
  const brow = (x, side) =>
    k.line(
      k.d`M${x - 8} ${-138 - side * 5 * cross + 4 * cross}Q${x} ${-143 + 6 * cross} ${x + 8} ${-138 + side * 5 * cross + 4 * cross}`,
      brown,
      4.2
    );
  return (
    k.shadow(0, 0, 60) +
    feather(
      'M-28-56C-58-54-80-76-76-108C-62-104-56-96-52-88C-58-108-50-124-38-128C-30-110-24-92-18-76Z',
      'wine'
    ) +
    feather('M-28-50C-54-34-74-42-84-62C-68-66-52-70-24-72Z', 'coral') +
    leg(-13) +
    leg(12) +
    // The wing with the sword is behind the body.
    limb(k, k.d`M18 -84Q${hold[0] - 22} ${hold[1] + 26} ${hold[0]} ${hold[1]}`, white, shade, 20) +
    k.solid(
      'M0-112C32-112 46-88 44-62C42-36 24-24 0-24C-26-24-44-38-44-62C-44-90-30-112 0-112Z',
      white,
      6,
      shade
    ) +
    k.solid('M-38-84C-20-76 22-76 40-86C48-60 36-28 0-26C-36-28-46-58-38-84Z', metal, 7) +
    k.line('M1-78V-30', '#8493aa', 3, 0.6) +
    k.line('M-26-68Q-28-52-18-42', '#ffffff', 6, 0.75) +
    k.path(k.pill(0, -28, 60, 9, 4.5), 'gold') +
    // The head: white cheeks, the beak, the helmet with its visor up.
    k.solid(
      'M2-166C32-166 44-146 42-124C40-100 24-88 0-88C-26-88-40-102-40-126C-40-150-24-166 2-166Z',
      white,
      6,
      shade
    ) +
    k.solid(
      'M22-96C30-100 40-94 38-84C36-74 24-72 20-80C18-86 18-92 22-96Z',
      soot > 0.5 ? '#5d3038' : 'red',
      3
    ) +
    (open > 0.05
      ? k.path('M24-112Q40-106 56-102Q42-92 26-98Z', '#c9641d') +
        k.path('M28-106Q38-104 46-101Q38-97 29-100Z', throat)
      : '') +
    k.solid(
      k.d`M20 -120C34 ${-126 - 4 * open} 54 ${-118 - 6 * open} 64 ${-108 - 7 * open}C50 -102 34 -101 21 -105Z`,
      'orange',
      3
    ) +
    k.oval(4, -104, 8, 6, blush, 0.85 * (1 - soot)) +
    eye(k, 7, -122, 11.5, { look, joy, shut }) +
    eye(k, 32, -126, 9.5, { look, joy, shut }) +
    brow(7, 1) +
    brow(31, -1) +
    k.solid(
      'M-34-98C-50-112-50-170 4-174C34-174 46-156 46-142C28-150-2-150-12-134C-18-122-16-106-20-92C-26-92-31-94-34-98Z',
      metal,
      6
    ) +
    k.line('M-32-128C-32-148-18-160-2-163', '#ffffff', 6, 0.8) +
    k.at(
      -20,
      -140,
      k.solid('M-4-6C16-30 44-40 66-36C70-28 62-20 54-18C38-18 22-10 8 8Z', metal, 4),
      { angle: -14 }
    ) +
    k.solid(k.disc(-18, -138, 6.5), 'gold', 2) +
    k.solid(
      'M-24-164C-34-172-32-188-20-188C-20-202-2-204 2-192C8-204 26-200 24-186C36-186 38-172 28-168C12-176-10-174-24-164Z',
      'red',
      4
    ) +
    k.at(...hold, sword(k, load), { angle: turn }) +
    // The feathers around the grip, and the other wing.
    k.at(
      ...hold,
      both((side) => k.solid(k.pill(1, side * 5.5, 25, 11, 5.5), white, 2.5, shade)),
      {
        angle: turn,
      }
    ) +
    limb(
      k,
      k.d`M16 -80Q${(16 + hand[0]) / 2} ${hand[1] + 16} ${hand[0]} ${hand[1]}`,
      white,
      shade,
      21
    )
  );
}

/**
 * A dragon that sits with its feet at 0 0 and looks to the left, 262 px tall with its horns. `open` 0…1
 * opens its mouth and `blow` only purses it, `cross` knits its brows, `reach` is where its hand is, `nod`
 * turns the head, `flap` lifts the wing, and `fire` is art before its lips.
 */
function dragon(
  k,
  { cross = 0, open = 0, blow = 0, joy = 0, shut = 0, look, reach, nod = 0, fire = '', flap = 0 }
) {
  const spike = (x, y, turn, size) =>
    k.at(x, y, k.solid('M-13 6C-9-8-4-18 2-25C6-16 11-6 14 6Z', 'orange', 3), {
      angle: turn,
      scale: size,
    });
  const foot = (x) =>
    k.solid(
      k.d`M${x - 40} 2C${x - 44} -16 ${x - 30} -28 ${x - 4} -28C${x + 22} -28 ${x + 34} -14 ${x + 30} 2Z`,
      'scale',
      5
    ) +
    k.path(
      [-34, -20, -6]
        .map(
          (dx) =>
            k.d`M${x + dx - 6} 3Q${x + dx - 6} -9 ${x + dx} -9Q${x + dx + 6} -9 ${x + dx + 6} 3Z`
        )
        .join(''),
      '#fff0cf'
    );
  const belly =
    'M-26-142C2-142 20-112 22-68C23-30 10-2-14 2H-40C-70 0-82-30-72-68C-64-106-50-142-26-142Z';
  const folds = [-108, -84, -60, -36].map((y) => k.d`M-86 ${y + 8}Q-28 ${y + 20} 26 ${y}`);
  const batWing =
    'M40-112C44-166 76-206 124-220C118-206 120-192 128-180C112-178 108-164 114-152C98-154 88-142 90-128C74-130 58-122 40-112Z';
  const [hx, hy] = reach;
  const jaw = 26 * open;
  const head =
    k.solid('M26-228C36-246 54-256 72-254C70-240 60-222 42-210Z', 'cream', 4) +
    k.solid('M-14-234C-8-252 6-264 22-266C24-250 18-232 8-224Z', 'cream', 4) +
    k.solid(
      'M40-194C56-206 76-206 88-196C82-190 82-184 86-176C74-174 72-168 72-160C58-160 46-168 38-178Z',
      'orange',
      4
    ) +
    // The lower jaw, the mouth and its fire, then the big upper half of the head.
    (open > 0.03
      ? k.solid(
          k.d`M-92 ${-160 + jaw}C-88 ${-140 + jaw} -66 ${-132 + jaw} -40 ${-134 + 0.6 * jaw}L4 -140L-8 -170L-90 -166Z`,
          'scale',
          4
        ) +
        k.path(
          k.d`M-88 -168L-84 ${-160 + jaw}Q-60 ${-150 + jaw} -30 ${-152 + 0.7 * jaw}L-10 -172Z`,
          throat
        ) +
        k.path(
          k.d`M-72 ${-156 + jaw}Q-52 ${-166 + jaw} -30 ${-158 + 0.8 * jaw}Q-44 ${-148 + jaw} -72 ${-156 + jaw}Z`,
          blush
        )
      : '') +
    k.solid(
      'M0-236C36-236 54-208 50-178C46-146 16-132-20-134H-64C-92-134-110-148-108-168C-106-188-86-198-64-200C-58-222-36-236 0-236Z',
      'scale',
      8
    ) +
    k.solid(
      'M-64-200C-84-198-104-188-108-170C-98-180-84-172-70-176C-58-180-52-194-64-200Z',
      'scale',
      3
    ) +
    both((side) => k.oval(-84 + side * 11, -184 - side * 3, 4.6, 3.6, '#124a48')) +
    k.clip(
      'M0-236C36-236 54-208 50-178C46-146 16-132-20-134H-64C-92-134-110-148-108-168C-106-188-86-198-64-200C-58-222-36-236 0-236Z',
      k.path('M-112-166C-96-150-60-148-26-156C-4-161 16-158 24-144L10-120H-120Z', '#b9f0c0', 0.5)
    ) +
    (blow > 0.02
      ? k.oval(-104, -158, 7, 9 * blow, throat)
      : open > 0.03
        ? both((side) => k.path(k.d`M${-68 + 17 * side} -153l6 13l6 -14Z`, '#fffaf0'))
        : k.line(
            cross > 0.5 ? 'M-98-148Q-66-160-30-148' : 'M-100-158Q-66-136-22-154Q-14-158-10-164',
            '#124a48',
            4.6
          )) +
    k.oval(4, -164, 12, 8, '#ff9f7c', 0.8) +
    eye(k, -50, -206, 12, { look, joy, shut }) +
    eye(k, -14, -202, 14, { look, joy, shut }) +
    k.line(
      k.d`M-62 ${-226 - 2 * cross}Q-52 ${-231 + 2 * cross} -42 ${-226 + 8 * cross}M-28 ${-222 + 9 * cross}Q-16 ${-232 + 3 * cross} 2 ${-226 - 4 * cross}`,
      '#124a48',
      5
    );
  return (
    k.shadow(8, 0, 118) +
    k.solid(
      'M50-56C84-52 104-34 112-54C118-70 112-82 102-90L124-96C142-80 146-52 134-28C124-6 104 4 82 4C60 4 40-6 34-26Z',
      'scale',
      7
    ) +
    k.solid(
      'M94-84C86-100 92-118 106-128C112-118 126-112 140-114C140-98 124-84 94-84Z',
      'orange',
      4
    ) +
    spike(74, -104, 66, 0.9) +
    spike(86, -66, 84, 1) +
    k.at(
      44,
      -104,
      k.at(
        -44,
        104,
        k.solid(batWing, 'plum', 6) +
          k.line('M44-116Q70-176 121-217M48-118Q80-152 124-179M52-118L110-150', '#e3cdf7', 4, 0.5)
      ),
      {
        angle: -14 * flap,
      }
    ) +
    foot(40) +
    k.solid(
      'M-6-156C44-156 82-116 88-66C92-26 70 2 30 4H-34C-72 2-86-28-76-68C-68-112-46-156-6-156Z',
      'scale',
      10
    ) +
    k.solid(belly, '#ffeebd', 5, '#d9a24a') +
    k.clip(belly, k.line(folds.join(''), '#d9a24a', 3, 0.6)) +
    foot(-44) +
    k.at(-10, -140, k.at(10, 140, fire + head), { angle: nod }) +
    limb(k, k.d`M-40 -112Q${(hx - 40) / 2 - 6} ${hy + 24} ${hx} ${hy}`, '#4cc092', '#1d7c70', 24) +
    both((side) => k.oval(hx - 9, hy + 7 * side, 7, 4.5, '#fff0cf'))
  );
}

// Where the popcorn lies between them: x, y and how it is turned. The first piece is the last one left.
const snack = [
  [0, 0, 0],
  [-27, 2, 50],
  [27, 1, 110],
  [-14, -17, 200],
  [14, -18, 20],
  [-46, 5, 150],
  [47, 4, 80],
  [0, -34, 260],
];

// ---- po połowie: a watermelon, a polar bear and a mouse ----

/**
 * The left half of a watermelon, 144 px high, with the middle of its cut at 0 0. `open` 0…1 turns the
 * cut to us, `eaten` 0…1 is how much of the red is gone.
 */
function melonHalf(k, { open, eaten = 0 }) {
  const [r, deep, wide] = [72, k.lerp(72, 66, open), 41 * open];
  const dome = k.d`M0 ${-r}C${-0.56 * deep} ${-r} ${-deep} ${-0.55 * r} ${-deep} 0C${-deep} ${0.55 * r} ${-0.56 * deep} ${r} 0 ${r}Z`;
  const stripes = [0.24, 0.56, 0.86].map((u) => {
    const x = -deep * u;
    return k.d`M0 ${-r}C${0.7 * x} ${-0.86 * r} ${1.12 * x} ${-0.5 * r} ${x} ${-0.26 * r}S${1.14 * x} ${0.1 * r} ${x} ${0.3 * r}S${0.7 * x} ${0.86 * r} 0 ${r}`;
  });
  const seeds = [
    [-0.36, -0.44],
    [0.34, -0.42],
    [0, -0.16],
    [-0.52, 0.02],
    [0.52, 0.04],
    [-0.24, 0.32],
    [0.26, 0.34],
    [0, 0.62],
  ];
  const [fx, fy] = [Math.max(0.1, wide - 9), r - 10];
  const red = k.d`M${-fx} 0A${fx} ${fy} 0 0 1 ${fx} 0A${fx} ${fy} 0 0 1 ${-fx} 0Z`;
  const level = k.lerp(-fy - 8, fy, eaten);
  const left = k.d`M-90 ${level}Q-24 ${level + 13} 0 ${level + 2}T90 ${level}V90H-90Z`;
  return (
    k.solid(dome, 'melon', 9) +
    k.clip(dome, k.line(stripes.join(''), '#1c6447', 8, 0.75)) +
    k.line(
      k.d`M${-0.6 * deep} ${-0.56 * r}Q${-0.78 * deep} ${-0.36 * r} ${-0.84 * deep} ${-0.12 * r}`,
      '#d7f5b4',
      6,
      0.7
    ) +
    (open > 0.02
      ? k.oval(0, 0, wide, r, '#2f7d4f') +
        k.oval(0, 0, Math.max(0.1, wide - 3), r - 3.5, '#d9f0b6') +
        k.path(red, '#fbeedd') +
        k.clip(
          red,
          k.clip(
            left,
            k.path(red, 'flesh') +
              seeds
                .map(([x, y]) =>
                  k.at(x * fx, y * fy, k.path('M0-6C4-2 4 4 0 5C-4 4-4-2 0-6Z', '#4a1a1e'), {
                    sx: 0.4 + 0.6 * open,
                  })
                )
                .join('') +
              k.line(
                k.d`M${-0.72 * fx} ${-0.3 * fy}Q${-0.6 * fx} ${-0.62 * fy} ${-0.32 * fx} ${-0.78 * fy}`,
                '#ffd2c9',
                5,
                0.7
              )
          )
        )
      : '')
  );
}

/** A spoon that points up from the end of its handle at 0 0, 104 px long. `load` 0…1 is what lies in it. */
const spoon = (k, load = 0) =>
  k.solid('M-4 0L-2.6-62H2.6L4 0Q0 5-4 0Z', 'steel', 2) +
  k.solid(
    'M0-104C14-104 18-88 16-78C14-66 6-60 0-60C-6-60-14-66-16-78C-18-88-14-104 0-104Z',
    'steel',
    3
  ) +
  k.oval(-1, -83, 9.5, 14, '#aebccb', 0.7) +
  k.line('M-7-88Q-6-96 0-98', '#ffffff', 3, 0.9) +
  (load > 0.02
    ? k.at(
        -1,
        -85,
        k.solid(k.pill(0, 0, 26, 24, 9), 'flesh', 3) +
          k.path('M-3-6C-1-3-1 1-3 2C-5 1-5-3-3-6Z', '#4a1a1e'),
        { scale: load }
      )
    : '');

/**
 * A polar bear that sits behind something, with its feet at 0 0, 252 px tall. `left` and `right` are where
 * its paws are, `chew` 0…1 moves its jaw, `gape` opens its mouth, `held` is art in the left paw.
 */
function polarBear(k, { look, joy = 0, shut = 0, chew = 0, gape = 0, left, right, held = '' }) {
  const [fur, dark] = ['#ffffff', '#b4c8e4'];
  const ear = (side) =>
    k.solid(k.disc(side * 47, -236, 17), 'bearfur', 4, '#8fa8d0') +
    k.oval(side * 47, -234, 9, 9, '#f3b9b4', 0.85);
  const napkin = 'M-50-150C-20-138 20-138 50-150C46-116 20-88 0-74C-20-88-46-116-50-150Z';
  return (
    k.shadow(0, 0, 112) +
    k.solid(
      'M0-170C54-170 86-132 96-82C104-32 86 4 50 6H-50C-86 4-104-32-96-82C-86-132-54-170 0-170Z',
      'bearfur',
      11,
      '#8fa8d0'
    ) +
    both((side) => k.solid(k.pill(side * 54, -12, 74, 38, 19), 'bearfur', 5, '#8fa8d0')) +
    k.solid(napkin, 'coral', 5) +
    k.clip(
      napkin,
      k.line(
        'M-60-136Q0-116 60-136M-60-116Q0-96 60-116M-30-160V-70M-8-160V-60M14-160V-70M36-160V-80',
        '#fff2e2',
        4.5,
        0.6
      )
    ) +
    both(ear) +
    k.solid(
      'M0-252C38-252 62-228 64-196C66-164 40-142 0-142C-40-142-66-164-64-196C-62-228-38-252 0-252Z',
      'bearfur',
      8,
      '#8fa8d0'
    ) +
    both((side) => k.oval(side * 44, -180, 11, 8, blush, 0.6)) +
    k.solid(
      k.d`M0 -203C20 -203 34 -190 34 -174C34 ${-160 + 6 * chew} 20 ${-150 + 8 * chew} 0 ${-150 + 8 * chew}C-20 ${-150 + 8 * chew} -34 ${-160 + 6 * chew} -34 -174C-34 -190 -20 -203 0 -203Z`,
      '#ffffff',
      5,
      '#9db5d8'
    ) +
    k.solid(
      'M-15-198C-10-206 10-206 15-198C15-189 7-184 0-184C-7-184-15-189-15-198Z',
      '#33272f',
      3
    ) +
    k.line('M-6-200Q-2-202 3-201', '#ffffff', 2.6, 0.6) +
    (gape > 0.3
      ? k.path('M-14-174Q0-170 14-174Q13-156 0-156Q-13-156-14-174Z', throat) +
        k.path('M-7-161Q0-168 7-161Q4-157 0-157Q-4-157-7-161Z', blush)
      : k.line(
          k.d`M0 -184V-175M-15 ${-172 + 2 * chew}Q-7 ${-164 + 4 * chew} 0 -174Q7 ${-164 + 4 * chew} 15 ${-172 + 2 * chew}`,
          brown,
          4
        )) +
    both((side) => eye(k, side * 27, -207, 11, { look, joy, shut })) +
    k.line(
      both((side) => k.d`M${side * 37} -225Q${side * 28} -231 ${side * 19} -227`),
      '#6d7ea3',
      4.6
    ) +
    limb(
      k,
      k.d`M72 -124Q${(right[0] + 104) / 2} ${(right[1] - 130) / 2 - 4} ${right[0]} ${right[1]}`,
      fur,
      dark,
      34
    ) +
    held +
    limb(
      k,
      k.d`M-72 -124Q${(left[0] - 72) / 2 - 34} ${(left[1] - 124) / 2 + 22} ${left[0]} ${left[1]}`,
      fur,
      dark,
      34
    ) +
    [left, right]
      .map(([x, y]) => k.line(k.d`M${x - 6} ${y - 1}v9M${x + 5} ${y - 1}v9`, '#8fa8d0', 3.4))
      .join('')
  );
}

// How high the middle of its head is, as `full` as it is.
const mouseHead = (k, full) => -21 - 2 * k.lerp(19, 40, full);

/**
 * A mouse who knows karate, with its feet at 0 0, 92 px tall. `full` 0…1 fills its belly, `left` and
 * `right` are where its hands are, and `held` is art in one of them.
 */
function karateMouse(
  k,
  {
    look,
    joy = 0,
    shut = 0,
    cross = 0,
    full = 0,
    left,
    right,
    held = '',
    chew = 0,
    tail = 0,
    gape = 0,
  }
) {
  const [fur, dark] = ['#b7adc9', '#7f7599'];
  const [wide, high] = [k.lerp(19, 47, full), k.lerp(19, 40, full)];
  const cy = -7 - high;
  const top = mouseHead(k, full);
  const ear = (side) =>
    k.solid(k.disc(side * 25, top - 22, 16), 'mousefur', 3) +
    k.oval(side * 25, top - 21, 9.5, 10, '#ffb3b0');
  const jacket = k.d`M${-wide} ${cy + 3}C${-wide} ${cy - high * 1.1} ${wide} ${cy - high * 1.1} ${wide} ${cy + 3}C${wide} ${cy + high * 1.25} ${-wide} ${cy + high * 1.25} ${-wide} ${cy + 3}Z`;
  return (
    k.line(
      k.d`M${wide - 6} -10C${wide + 22} -4 ${wide + 32} -20 ${wide + 24 + 6 * tail} ${-38 + 4 * tail}`,
      '#f2a3a3',
      5
    ) +
    both((side) => k.solid(k.pill(side * 11, -4, 20, 11, 5.5), '#f7b1ae', 2)) +
    k.solid(jacket, 'paper', 4, '#a9b6d2') +
    k.clip(
      jacket,
      k.line(k.d`M-9 ${cy - high}L3 ${cy + 2}M9 ${cy - high}L-1 ${cy - 4}`, '#b9c5de', 3) +
        k.line(
          k.d`M${-wide - 4} ${cy + 0.42 * high}Q0 ${cy + 0.62 * high} ${wide + 4} ${cy + 0.42 * high}`,
          '#383d60',
          7
        )
    ) +
    both(ear) +
    k.line(
      k.d`M-24 ${top - 11}Q-42 ${top - 18 + 3 * tail} -48 ${top - 6 + 4 * tail}M-24 ${top - 10}Q-38 ${top - 4} -42 ${top + 8 + 3 * tail}`,
      '#d03c37',
      5.5
    ) +
    k.solid(
      k.d`M0 ${top - 32}C20 ${top - 32} 30 ${top - 18} 29 ${top - 3}C28 ${top + 12} 16 ${top + 20} 0 ${top + 20}C-16 ${top + 20} -28 ${top + 12} -29 ${top - 3}C-30 ${top - 18} -20 ${top - 32} 0 ${top - 32}Z`,
      'mousefur',
      5
    ) +
    k.oval(0, top + 9, 15 + 3 * full, 10, '#efe7f3') +
    both((side) => k.oval(side * (20 + 2 * full), top + 5, 6.5 + 2 * full, 5, blush, 0.8)) +
    k.oval(0, top + 1, 5, 4, '#e8697a') +
    (gape > 0.3
      ? k.path(
          k.d`M-7 ${top + 8}Q0 ${top + 10} 7 ${top + 8}Q6 ${top + 18} 0 ${top + 18}Q-6 ${top + 18} -7 ${top + 8}Z`,
          throat
        )
      : k.line(
          k.d`M-6 ${top + 9 + chew}Q0 ${top + 14 + 2 * chew} 6 ${top + 9 + chew}`,
          brown,
          2.8
        )) +
    both((side) => eye(k, side * 11.5, top - 8, 6.6, { look, joy, shut })) +
    k.path(
      k.d`M-29.5 ${top - 13}C-22 ${top - 25} 22 ${top - 25} 29.5 ${top - 13}L28 ${top - 20}C20 ${top - 34} -20 ${top - 34} -28 ${top - 20}Z`,
      '#d03c37'
    ) +
    (cross > 0.05
      ? k.line(
          k.d`M-19 ${top - 18 - 2 * cross}L-6 ${top - 17 + 4 * cross}M19 ${top - 18 - 2 * cross}L6 ${top - 17 + 4 * cross}`,
          brown,
          3.2
        )
      : '') +
    held +
    [
      [-1, left],
      [1, right],
    ]
      .map(
        ([side, [x, y]]) =>
          limb(
            k,
            k.d`M${side * (wide - 5)} ${cy - 0.4 * high}Q${(x + side * wide) / 2 + 6 * side} ${(y + cy) / 2 + 6} ${x} ${y}`,
            '#fffdf8',
            '#b9c5de',
            11
          ) + k.solid(k.disc(x, y, 6), fur, 2, dark)
      )
      .join('')
  );
}

/** Something between two poses. A pose is a list of numbers: x and y of the hand, and an angle. */
const between = (k, from, to, u) => from.map((v, i) => k.lerp(v, to[i], u));

/** The pose of a spoon that goes to the melon and to the mouth, one bite long. */
const scoop = (k, bite, melon, mouth) =>
  between(
    k,
    melon,
    mouth,
    track(k, bite, [
      [0, 1],
      [0.12, 1],
      [0.38, 0],
      [0.5, 0],
      [0.8, 1],
    ])
  );

// ---- kaucja: a coin with wings in a cage that is a house ----

/**
 * A coin around 0 0 with a face, 104 px wide. `sad` and `glad` 0…1 move its brows and its mouth, `gasp`
 * 0…1 opens the mouth in a fright.
 */
function coin(k, { look = [0, 0], sad = 0, glad = 0, joy = 0, shut = 0, wide = 1, gasp = 0 }) {
  const ridges = range(28).map((i) => {
    const a = (Math.PI * i) / 14;
    return k.d`M${46 * Math.cos(a)} ${46 * Math.sin(a)}L${50.5 * Math.cos(a)} ${50.5 * Math.sin(a)}`;
  });
  const brow = (side) =>
    k.d`M${side * 25} ${-22 + 6 * sad - 3 * glad}Q${side * 17} ${-29 - 2 * glad} ${side * 8} ${-24 - 5 * sad - 2 * glad}`;
  const mouth =
    gasp > 0.3
      ? k.oval(0, 20, 5.5, 7 * gasp, throat)
      : glad > 0.5
        ? k.path('M-12 13Q0 19 12 13Q11 28 0 28Q-11 28-12 13Z', throat) +
          k.path('M-6 25Q0 19 6 25Q4 28 0 28Q-4 28-6 25Z', blush)
        : k.line(
            k.d`M-8 ${19 + 3 * sad}Q0 ${19 - 5 * sad + 4 * (1 - sad)} 8 ${19 + 3 * sad}`,
            brown,
            4
          );
  return (
    k.solid(k.disc(0, 0, 52), 'gold', 7, '#c9731a') +
    k.line(ridges.join(''), '#c9801f', 2.6, 0.75) +
    k.path(k.disc(0, 0, 42.5), '#dc982c') +
    k.path(k.disc(0.8, 1.2, 41), 'coinface') +
    k.line('M-30-17Q-22-32-7-35', '#fffbe0', 5.5, 0.9) +
    both((side) => k.oval(side * 26, 9, 8, 6, '#ff8a5c', 0.7)) +
    mouth +
    both((side) => eye(k, side * 15.5, -5, 10.5, { look, joy, shut, wide })) +
    k.line(both(brow), brown, 4.2)
  );
}

// The iron of the cage, and the light on it.
const [iron, glint] = ['#565a8a', '#eef0fb'];
const bar = (k, way, width) =>
  k.line(way, iron, width) + k.at(-0.2 * width, 0, k.line(way, glint, 0.4 * width, 0.9));

/** The far side of a cage around 0 0, the middle of its floor. */
const cageBack = (k) =>
  k.path('M-92-116H92V0H-92Z', '#6c53a6', 0.42) +
  k.line([-60, -30, 0, 30, 60].map((x) => k.d`M${x} -114V-6`).join(''), iron, 3.4, 0.45) +
  k.solid('M-94-13H94L104 5H-104Z', 'coral', 4);

/** Its front. Two bars give way to a face that is pressed between them, `bent` 0…1. */
const cageFront = (k, bent) =>
  [-70, 70].map((x) => bar(k, k.d`M${x} -114V-4`, 6)).join('') +
  both((side) =>
    bar(
      k,
      k.d`M${side * 34} -114C${side * 34} -98 ${side * k.lerp(34, 46, bent)} -92 ${side * k.lerp(34, 46, bent)} -60S${side * 34} -20 ${side * 34} -4`,
      6
    )
  ) +
  both((side) => bar(k, k.d`M${side * 92} -114V-2`, 9)) +
  k.solid(k.pill(0, 5, 218, 21, 9), 'coral', 4) +
  k.line('M-96 1H-34', '#ffd3bd', 4, 0.75);

/** Its roof, which is a lid. The hinge is on the left, `open` 0…1 lifts the right side. */
function cageLid(k, open) {
  const high = (x) => -120 - 88 * (1 - Math.abs(x) / 92);
  const tiles = both((side) =>
    range(5)
      .map((i) => k.d`M${side * (17 + 19 * i)} ${-215 + 17.8 * i}q${side * 3} 8 ${side * -3} 15`)
      .join('')
  );
  const roof =
    'M0-240C5-240 9-237 12-234L122-131C129-124 126-113 116-112C110-111 106-113 102-116L0-212L-102-116C-106-113-110-111-116-112C-126-113-129-124-122-131L-12-234C-9-237-5-240 0-240Z';
  return k.at(
    -92,
    -114,
    k.at(
      92,
      114,
      k.path('M-92-116L0-206L92-116Z', '#6c53a6', 0.42) +
        [-58, -29, 0, 29, 58].map((x) => bar(k, k.d`M${x} ${high(x)}V-118`, 5)).join('') +
        bar(k, 'M-94-116H94', 8) +
        k.solid('M46-190V-216H72V-166Z', 'wine', 4) +
        k.solid(k.pill(59, -216, 36, 11, 4), 'wine', 3) +
        k.solid(roof, 'coral', 6) +
        k.line(tiles, k.ink('coral'), 3.4, 0.35) +
        k.line('M-14-225L-106-139', '#ffd3bd', 4.5, 0.8)
    ),
    { angle: -47 * open }
  );
}

/** A padlock with the middle of its body at 0 0, `open` 0…1. */
const padlock = (k, open) =>
  k.at(
    0,
    -12 - 7 * open,
    k.line('M-10 4V-6C-10-22 10-22 10-6V4', '#7a86a0', 7) +
      k.line('M-11 3V-6C-11-20 7-21 9-8', '#eef2f6', 2.6, 0.9),
    { sx: 1 - 1.6 * open }
  ) +
  k.solid(k.pill(0, 4, 38, 32, 9), 'blue', 4) +
  k.line('M-12-5H-1', '#dcecff', 3.4, 0.8) +
  k.path('M0-3A5 5 0 0 1 3 6L5 14H-5L-3 6A5 5 0 0 1 0-3Z', '#1d2550');

/** A key with the middle of its bow at 0 0. It points down, 82 px long. */
const latchkey = (k) =>
  k.solid('M-5 12H5V46H18V55H5V60H15V69H5V72Q0 77-5 72Z', 'gold', 2.5, '#c9731a') +
  k.solid(
    'M0-19C13-19 20-11 20 0C20 11 13 18 0 18C-13 18-20 11-20 0C-20-11-13-19 0-19ZM0-9C-7-9-10-5-10 0C-10 5-7 8 0 8C7 8 10 5 10 0C10-5 7-9 0-9Z',
    'gold',
    3,
    '#c9731a'
  );

/** A little house on a string from 0 0. */
const houseTag = (k) =>
  k.line('M0 0V16', '#7a86a0', 3.4) +
  k.solid('M-18 38H18V68Q18 73 13 73H-13Q-18 73-18 68Z', 'cream', 3) +
  k.path('M-6 73V58Q-6 52 0 52Q6 52 6 58V73Z', 'teal') +
  k.solid('M-4 13Q0 10 4 13L27 35Q29 42 22 42H-22Q-29 42-27 35Z', 'coral', 3);

/** A point on a curve from `a` to `c` that is drawn towards `b`. */
const onCurve = (u, a, b, c) =>
  [0, 1].map((i) => a[i] * (1 - u) ** 2 + 2 * b[i] * u * (1 - u) + c[i] * u * u);

/**
 * A purse with a clasp that sits on the ground at 0 0, 124 px wide. `open` 0…1 opens its mouth, `inside` is
 * art in it around the middle of the opening, `hands` is where its two hands are, `sad` and `glad` 0…1 are
 * its mood.
 */
function purse(k, { open, inside = '', look, sad = 0, glad = 0, joy = 0, shut = 0, hands }) {
  const [back, front] = [-76 - 34 * open, -78 + 14 * open];
  const hem = k.d`M-53 -66Q0 ${front} 53 -66`;
  const upper = k.d`M-53 -66C-46 ${back} 46 ${back} 53 -66`;
  const top = -66 + 0.75 * (back + 66);
  const belly = k.d`M-53 -66Q0 ${front} 53 -66C68 -40 68 -6 38 0H-38C-68 -6 -68 -40 -53 -66Z`;
  const arm = ([x, y], side) =>
    limb(
      k,
      k.d`M${side * 54} -40Q${side * 54 + 0.5 * (x - side * 54)} ${Math.max(y, -40) + 12} ${x} ${y}`,
      '#6fd0c0',
      '#2b8a86',
      13
    ) + k.solid(k.disc(x, y, 8.5), 'pursetone', 2.5, '#1d6d72');
  return (
    k.shadow(0, 0, 74) +
    // The far half of its clasp, the lining, and whoever is in there.
    k.at(0, top, k.solid(k.disc(7, -6, 7), 'gold', 2, '#c9731a')) +
    k.path(`${upper}Q0 ${k.n(front)} -53 -66Z`, '#7a3f63') +
    k.line(upper, '#c9731a', 9) +
    k.at(-0.6, -1, k.line(upper, '#f8c54c', 6)) +
    inside +
    k.solid(belly, 'pursetone', 8, '#1d6d72') +
    k.line(
      'M-36-52Q-40-42-38-34M-14-49Q-16-40-15-33M14-49Q16-40 15-33M36-52Q40-42 38-34',
      '#1d6d72',
      3,
      0.3
    ) +
    k.line(hem, '#c9731a', 10) +
    k.at(-0.6, -1, k.line(hem, '#f8c54c', 6.5)) +
    k.at(-6, (front - 66) / 2 - 7, k.solid(k.disc(0, 0, 7), 'gold', 2, '#c9731a')) +
    both((side) => k.oval(side * 33, -20, 8, 6, blush, 0.75)) +
    both((side) => eye(k, side * 18, -32, 10, { look, joy, shut })) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 27} ${-45 + 5 * sad}Q${side * 19} ${-50 - 2 * glad} ${side * 11} ${-47 - 4 * sad}`
      ),
      brown,
      4
    ) +
    (glad > 0.5
      ? k.path('M-10-15Q0-10 10-15Q9-3 0-3Q-9-3-10-15Z', throat) +
        k.path('M-5-6Q0-10 5-6Q3-3 0-3Q-3-3-5-6Z', blush)
      : k.line(
          k.d`M-7 ${-10 + 3 * sad}Q0 ${-10 - 6 * sad + 5 * (1 - sad)} 7 ${-10 + 3 * sad}`,
          brown,
          3.8
        )) +
    arm(hands[0], -1) +
    arm(hands[1], 1)
  );
}

// ---- oddać: a dinosaur in the museum misses a bone ----

const boneShade = '#a8743c';

/** The outline of a bone from 0 0 down to 0 `long`, `w` px wide at its two knobs. */
function boneWay(k, long, w) {
  const [side, knob, low, dip] = [0.31 * w, 0.48 * w, 0.46 * w, 0.27 * w];
  const turn = (x, y) => k.d`A${knob} ${knob} 0 1 0 ${x} ${y}`;
  return (
    k.d`M${-side} ${low}V${long - low}${turn(0, long + dip)}${turn(side, long - low)}` +
    k.d`V${low}${turn(0, -dip)}${turn(-side, low)}Z`
  );
}

/** The same bone between two points. */
function bone(k, [ax, ay], [bx, by], w) {
  const angle = (Math.atan2(ax - bx, by - ay) * 180) / Math.PI;
  const [sin, cos] = [Math.sin((angle * Math.PI) / 180), Math.cos((angle * Math.PI) / 180)];
  const shade = [0.17 * w * (cos + sin), 0.17 * w * (cos - sin)];
  return k.at(
    ax,
    ay,
    k.solid(boneWay(k, Math.hypot(bx - ax, by - ay), w), 'bone', shade, boneShade),
    {
      angle,
    }
  );
}

/** One of the many round bones of its back at x y, with a spike on it. */
const vertebra = (k, x, y, r, angle) =>
  k.at(
    x,
    y,
    k.solid(
      k.d`M${-0.3 * r} ${-0.6 * r}C${-0.3 * r} ${-1.5 * r} ${0.1 * r} ${-2 * r} ${0.5 * r} ${-2.1 * r}C${0.8 * r} ${-1.6 * r} ${0.6 * r} ${-0.8 * r} ${0.7 * r} ${-0.5 * r}Z`,
      'bone',
      0.2 * r,
      boneShade
    ) + k.solid(k.pill(0, 0, 2 * r, 1.7 * r, 0.75 * r), 'bone', 0.28 * r, boneShade),
    { angle }
  );

/**
 * The skull with the joint of the jaw at 0 0. It looks to the left. `open` 0…1 drops the jaw and `sad` 0…1
 * lifts the brow.
 */
function skull(k, { look, open, joy = 0, shut = 0, sad = 0, wide = 1 }) {
  const hole = '#4a3550';
  const teeth = (xs, y, side) =>
    k.path(
      xs
        .map(
          (x) =>
            k.d`M${x - 6} ${y}Q${x - 5} ${y + side * 7} ${x - 0.5} ${y + side * 12}Q${x + 4} ${y + side * 7} ${x + 6} ${y}Z`
        )
        .join(''),
      '#ffffff'
    );
  const upper =
    'M8-6C20-28 18-70-10-84C-36-94-62-86-72-64C-92-62-114-54-124-36C-131-21-124-6-111-4C-84 0-48-2-22-2C-12 6 4 6 8-6Z';
  const lower = 'M6 0C-20 10-62 16-102 9C-114 9-113 23-102 27C-64 37-14 32 10 14Z';
  const ink = joy > 0.5 || shut > 0.7 ? '#fff3d8' : brown;
  return (
    k.at(0, 0, teeth([-98, -84, -70, -56], 14, -1) + k.solid(lower, 'bone', 5, boneShade), {
      angle: 10 - 30 * open,
    }) +
    teeth([-108, -93, -78, -63, -48, -34], -5, 1) +
    k.solid(upper, 'bone', 7, boneShade) +
    k.at(-108, -36, k.oval(0, 0, 6, 8.5, hole), { angle: 34 }) +
    k.path('M-86-23C-84-40-73-45-66-39C-60-34-63-21-69-17C-76-13-86-15-86-23Z', hole) +
    k.oval(-34, -39, 21.5, 21.5, hole) +
    k.line('M-62-68Q-52-80-34-81', '#ffffff', 4.5, 0.7) +
    eye(k, -35, -38, 14.5, { look, joy, shut, wide, ink }) +
    k.line(k.d`M-60 ${-60 - 9 * sad}Q-40 ${-72 - 2 * sad} -14 ${-63 + 4 * sad}`, '#b98a50', 6.5) +
    k.line('M3-24Q6-42-1-58', '#d8b47c', 4, 0.7)
  );
}

// The dinosaur from its neck to its tail: x, y, size and turn of each bone.
const backbone = {
  neck: [
    [272, 128, 11, 50],
    [286, 142, 11.5, 40],
    [301, 155, 12, 28],
  ],
  spine: [
    [316, 166, 13, 12],
    [337, 172, 13, 6],
    [358, 176, 13.5, 4],
    [380, 178, 14, -2],
  ],
  tail: [
    [402, 174, 12, -10],
    [421, 166, 11, -22],
    [437, 154, 10, -36],
    [448, 139, 9, -50],
    [455, 123, 8, -62],
    [458, 107, 7, -74],
  ],
};
// The shin that is missing goes from the knee to the foot.
const [knee, ankle] = [
  [340, 228],
  [322, 286],
];

/** Everything of it above its feet. `wag` -1…1 moves the tail, `wave` the little arm, `head` is art. */
function skeleton(k, { wag, wave, head }) {
  const ribs = range(4).map(
    (i) =>
      k.d`M${318 + 17 * i} ${176 + 2 * i}C${300 + 15 * i} 190 ${292 + 16 * i} ${214 + 2 * i} ${312 + 14 * i} ${230 - 3 * i}`
  );
  const each = (all) => all.map((one) => vertebra(k, ...one)).join('');
  const tail = backbone.tail.map(([x, y, r, angle], i) => {
    const far = wag * (i + 1) ** 1.5;
    return vertebra(k, x + 0.55 * far, y + 0.3 * Math.abs(far), r, angle + 3 * wag * i);
  });
  const hand =
    bone(k, [0, 0], [-20, -9], 9) +
    bone(k, [-21, -10], [-32, -4], 6) +
    bone(k, [-21, -10], [-30, -17], 6);
  return (
    bone(k, [388, 194], [400, 238], 18) +
    bone(k, [401, 244], [420, 282], 15) +
    each(backbone.neck) +
    tail.reverse().join('') +
    limb(k, ribs.join(''), '#f6e6c3', '#b98a50', 9) +
    each(backbone.spine) +
    k.solid(
      'M364 186C374 172 398 174 402 188C404 202 392 216 378 212C364 208 358 196 364 186Z',
      'bone',
      5,
      boneShade
    ) +
    bone(k, [370, 200], knee, 20) +
    k.at(314, 186, bone(k, [0, 0], [-20, 16], 11) + k.at(-20, 18, hand, { angle: 26 * wave }), {
      angle: 6 * wave,
    }) +
    head
  );
}

// The coat of the puppy in the light and in the shade.
const [coat, coatShade] = ['#fffaf2', '#d3b9a6'];

/**
 * A white puppy with a golden patch, that stands upright with its feet at 0 0, 166 px tall. It looks to the
 * right. `far` and `near` are where its two paws are, `held` is art between them, `grin` 0…1 opens the mouth,
 * `step` lifts one foot after the other, `wag` -1…1 moves the tail and `ears` lifts the ears.
 */
function puppy(
  k,
  {
    look,
    joy = 0,
    shut = 0,
    wide = 1,
    grin,
    far,
    near,
    held = '',
    step = 0,
    wag,
    ears = 0,
    nod = 0,
  }
) {
  const paw = ([x, y]) =>
    limb(k, k.d`M16 -68Q${0.5 * x + 4} ${Math.max(y, -66) + 14} ${x} ${y}`, coat, coatShade, 19) +
    k.line(k.d`M${x + 1} ${y - 4}v6M${x + 6} ${y - 3}v5`, '#c79a7c', 2.4, 0.8);
  const foot = (x, up) =>
    k.solid(
      k.d`M${x - 19} ${1 - up}C${x - 22} ${-19 - up} ${x + 14} ${-22 - up} ${x + 21} ${-8 - up}Q${x + 23} ${1 - up} ${x + 16} ${1 - up}Z`,
      'fur',
      4,
      '#b5937c'
    ) + k.line(k.d`M${x + 9} ${-6 - up}v5M${x + 15} ${-5 - up}v4`, '#c79a7c', 2.4, 0.8);
  const body = 'M0-96C26-94 40-68 40-42C40-14 26-5 0-5C-28-5-42-16-42-44C-42-72-26-97 0-96Z';
  const headWay =
    'M-2-166C26-168 46-150 50-128C62-126 76-119 77-107C78-92 62-84 44-83C28-76 6-76-12-81C-38-88-50-106-48-128C-46-152-28-165-2-166Z';
  const head =
    k.solid(headWay, 'fur', 7, '#b5937c') +
    k.clip(
      headWay,
      k.solid('M-8-172C18-176 32-152 27-130C22-110-4-104-20-114C-40-128-36-168-8-172Z', 'patchy', 4)
    ) +
    // The mouth, open for joy, with its tongue.
    (grin > 0.05
      ? k.path(
          k.d`M22 -99Q42 -90 66 -98Q64 ${-92 + 14 * grin} 44 ${-90 + 16 * grin}Q26 ${-90 + 13 * grin} 22 -99Z`,
          throat
        ) +
        k.path(
          k.d`M32 ${-91 + 6 * grin}Q46 ${-97 + 6 * grin} 58 ${-92 + 6 * grin}Q56 ${-90 + 14 * grin} 44 ${-90 + 15 * grin}Q34 ${-90 + 13 * grin} 32 ${-91 + 6 * grin}Z`,
          blush
        )
      : k.line('M24-98Q44-88 64-97', brown, 4)) +
    k.line('M20-101Q43-89 67-99', brown, 3.6) +
    k.oval(16, -106, 9, 6.5, blush, 0.75) +
    k.solid(
      'M58-124C62-131 78-128 80-119C80-111 72-107 66-109C60-111 56-118 58-124Z',
      '#3b2a35',
      3
    ) +
    k.line('M64-124Q69-126 73-123', '#ffffff', 2.8, 0.7) +
    eye(k, 6, -130, 11.5, { look, joy, shut, wide }) +
    eye(k, 38, -132, 9.5, { look, joy, shut, wide }) +
    k.line(
      k.d`M-6 ${-149 - 3 * ears}Q4 ${-155 - 3 * ears} 14 ${-150 - 3 * ears}M32 ${-150 - 3 * ears}Q39 ${-154 - 3 * ears} 46 ${-149 - 3 * ears}`,
      brown,
      4
    ) +
    k.at(
      -28,
      -150,
      k.solid('M6-8C-6-22-34-18-40 4C-44 24-34 44-22 48C-12 38 0 20 12 6Z', 'patchy', [3, 5]),
      { angle: 20 * ears }
    ) +
    k.at(
      28,
      -160,
      k.solid('M-8 0C-2-18 20-24 32-10C40 2 36 18 28 24C20 12 6 4-8 0Z', 'patchy', 4),
      { angle: -14 * ears }
    );
  return (
    k.at(
      -32,
      -36,
      limb(k, 'M0 0C-20 2-34-14-30-42', coat, coatShade, 15) +
        k.line('M-31-30Q-32-38-29-45', '#e09a38', 11),
      {
        angle: 20 * wag,
      }
    ) +
    paw(far) +
    foot(-16, 8 * Math.max(0, -step)) +
    foot(18, 8 * Math.max(0, step)) +
    k.solid(body, 'fur', 7, '#b5937c') +
    k.clip(body, k.path('M-50-88C-30-92-16-76-20-56C-24-40-40-34-54-40Z', 'patchy')) +
    k.at(2, -82, k.at(-2, 82, head), { angle: nod }) +
    k.line('M-24-84Q2-69 32-80', '#8f1f2b', 11) +
    k.line('M-24-85.5Q2-70.5 32-81.5', '#e34b43', 7.5) +
    k.solid(k.disc(9, -66, 8), 'gold', 2) +
    held +
    paw(near)
  );
}

// ---- właściciel: a house on a leash ----

/**
 * A house that is a dog, with its paws at 0 0, 190 px tall. `ears` -1…1 lets the ears hang or fly up,
 * `tongue` 0…1 is how far the carpet hangs out, `lift` raises the roof over the walls. `run` 0…1 is how
 * long its steps are and `steps` how many it has made, `blind` 0…1 lowers the blinds over its eyes and
 * `shy` 0…1 bends the mouth.
 */
function houseDog(k, { look, blind, ears, tongue, lift, run, steps, wag, shy }) {
  const leg = (x, i, far) => {
    const [dx, up] = [
      12 * run * k.swing(steps, 1, i / 4),
      10 * run * Math.max(0, k.swing(steps, 1, i / 4 + 0.25)),
    ];
    return (
      k.line(k.d`M${x} -36L${x + dx} ${-12 - up}`, far ? '#d6b27e' : '#f7e3c0', 24) +
      k.solid(
        k.d`M${x + dx - 19} ${1 - up}C${x + dx - 22} ${-18 - up} ${x + dx + 12} ${-20 - up} ${x + dx + 14} ${1 - up}Z`,
        far ? '#e6c691' : 'cream',
        3,
        '#b98745'
      ) +
      (far
        ? ''
        : k.line(k.d`M${x + dx - 10} ${-6 - up}v5M${x + dx - 2} ${-7 - up}v6`, '#c79a5e', 2.6))
    );
  };
  const wall = k.pill(0, -73, 128, 96, 16);
  const pane = (side) => {
    const x = 29 * side - 3;
    const glass = k.pill(x, -89, 31, 33, 7);
    return (
      k.solid(k.pill(x, -89, 41, 43, 10), 'teal', 3) +
      k.path(glass, '#fffaf0') +
      k.clip(
        glass,
        k.oval(x + 5.5 * look[0], -88 + 6 * look[1], 10.5, 12, brown) +
          k.oval(x + 5.5 * look[0] - 3.5, -93 + 6 * look[1], 3.6, 4, '#ffffff') +
          k.oval(x + 5.5 * look[0] + 3, -82 + 6 * look[1], 4, 2.6, '#8a4a2a', 0.8) +
          (blind > 0.02
            ? k.path(k.d`M${x - 20} -112H${x + 20}V${-106 + 34 * blind}H${x - 20}Z`, '#f3cf8e') +
              k.line(
                k.d`M${x - 20} ${-106 + 34 * blind}H${x + 20}M${x - 20} ${-108 + 20 * blind}H${x + 20}`,
                '#c79a5e',
                2.4
              )
            : '')
      )
    );
  };
  const ear = (side) =>
    k.at(
      side * 72,
      -122,
      k.solid(
        'M-13-8C-2-16 16-12 22 2C30 22 30 46 20 58C10 66-4 58-9 42C-13 26-18 8-13-8Z',
        'coral',
        [side > 0 ? 5 : 3, 5]
      ) + k.line('M-6 12q6 7 13 0t13 0M-3 30q6 7 12 0t11 0', k.ink('coral'), 3, 0.35),
      { sx: side, angle: side * (4 - 58 * Math.max(0, ears) + 10 * Math.min(0, ears)) }
    );
  const roof =
    'M-90-112C-94-118-90-124-86-128L-54-168Q-49-174-41-174H41Q49-174 54-168L86-128C90-124 94-118 90-112Q0-100-90-112Z';
  const rows = [
    [-158, 48],
    [-142, 62],
    [-126, 76],
  ].map(([y, half], i) => {
    const count = 6 + i;
    const step = (2 * half) / count;
    return `M${-half} ${y}` + k.d`q${step / 2} 11 ${step} 0`.repeat(count);
  });
  const smile = k.d`M-30 -56Q-2 ${-49 + 6 * shy} 26 -56Q26 -31 -2 -31Q-30 -31 -30 -56Z`;
  const carpet = k.d`M-13 -44H13V${-32 + 28 * tongue}Q13 ${-20 + 28 * tongue} 0 ${-20 + 28 * tongue}Q-13 ${-20 + 28 * tongue} -13 ${-32 + 28 * tongue}Z`;
  return (
    // The tail wags behind it.
    k.at(
      60,
      -52,
      limb(k, 'M0 0C26 2 40-14 40-40', '#f7e3c0', '#c79a5e', 15) +
        k.solid(k.disc(40, -42, 11), 'coral', 3),
      { angle: 16 * wag }
    ) +
    leg(-28, 1, true) +
    leg(30, 3, true) +
    leg(-46, 0, false) +
    leg(48, 2, false) +
    k.solid(wall, 'cream', 8, '#c98f4a') +
    k.path(k.pill(0, -112 - 0.5 * lift, 122, 16 + lift, 6), '#c98f4a', 0.4) +
    both(pane) +
    k.solid('M-15-68C-12-75 8-75 11-68C11-60 4-56-2-56C-8-56-15-60-15-68Z', '#3b2a35', 2.5) +
    k.line('M-8-70Q-4-72 1-71', '#ffffff', 2.4, 0.6) +
    both((side) => k.oval(side * 48 - 3, -58, 9, 6, blush, 0.65)) +
    k.path(smile, throat) +
    // The collar goes around the walls.
    k.solid('M-65-37Q0-26 65-37Q70-30 65-23Q0-12-65-23Q-70-30-65-37Z', 'blue', 3) +
    k.line('M-62-33Q-40-29-22-28', '#cfe5ff', 2.6, 0.7) +
    k.clip(
      k.pill(-2, -10, 60, 92, 1),
      k.at(
        -2,
        0,
        k.solid(carpet, 'red', 3) +
          k.line(
            k.d`M-8.5 -44V${-29 + 28 * tongue}M8.5 -44V${-29 + 28 * tongue}`,
            '#ffd06a',
            2.4,
            0.9
          )
      )
    ) +
    // Its medal shows whose house it is.
    k.at(
      38,
      -18,
      k.line('M0-9V-2', '#dc982c', 4) +
        k.solid(k.disc(0, 11, 14.5), 'gold', 2.5) +
        k.path(
          'M-9 3L-5 5.5Q0 4 5 5.5L9 3Q11 9 9.5 13Q7 20 0 20Q-7 20-9.5 13Q-11 9-9 3Z',
          '#9c4a12'
        ) +
        both((side) => k.oval(side * 4, 11.5, 1.9, 2.4, '#ffe9a8')) +
        k.path('M-2 15H2L0 17.4Z', '#ffe9a8')
    ) +
    k.at(
      0,
      -lift,
      k.solid(k.pill(46, -184, 24, 46, 4), 'wine', 4) +
        k.solid(k.pill(46, -206, 32, 11, 4), 'wine', 3) +
        k.solid(roof, 'coral', 8) +
        k.clip(roof, k.line(rows.join(''), k.ink('coral'), 3.2, 0.38)) +
        k.line('M-70-134L-46-162', '#ffd3bd', 6, 0.8) +
        both(ear)
    )
  );
}

/** A big ring with the keys of the whole house. It hangs from a paw at 0 0, `swing` -1…1 rattles it. */
function keyRing(k, swing) {
  const one = (angle, tone, long) =>
    k.at(
      0,
      31,
      k.solid(
        k.d`M-3.4 6H3.4V${long}H9.5V${long + 5}H3.4V${long + 9}H8V${long + 14}Q8 ${long + 16} 0 ${long + 16}Q-3.4 ${long + 16} -3.4 ${long + 13}Z`,
        tone,
        2
      ) +
        k.solid(
          k.d`M0 -9C7 -9 11 -5 11 1C11 7 7 11 0 11C-7 11 -11 7 -11 1C-11 -5 -7 -9 0 -9ZM0 -3C-2.5 -3 -4 -1.5 -4 1C-4 3.5 -2.5 5 0 5C2.5 5 4 3.5 4 1C4 -1.5 2.5 -3 0 -3Z`,
          tone,
          2.4
        ),
      { angle }
    );
  return (
    one(58 + 9 * swing, 'steel', 27) +
    one(-54 + 7 * swing, 'teal', 25) +
    one(29 + 8 * swing, 'gold', 31) +
    one(-26 + 10 * swing, 'coral', 29) +
    one(3 + 6 * swing, 'gold', 34) +
    k.line(k.disc(0, 16, 18), '#7f8ea5', 6) +
    k.at(-0.8, -0.8, k.line(k.disc(0, 16, 18), '#f1f4f5', 2.2))
  );
}

/** The fingers of the cat over something that it holds at x y. */
const catFist = (k, x, y, angle = 0) =>
  k.at(
    x,
    y,
    range(3)
      .map((i) => k.solid(k.pill(-6.5 + 6.5 * i, 0, 8, 14, 4), '#f7a452', 1.8, '#b9561a'))
      .join(''),
    { angle }
  );

// ---- lokator: a worm that lives in an apple ----

const appleWay =
  'M0-86C22-114 80-126 116-90C154-50 144 28 108 80C86 112 52 124 26 114C10 108-10 108-26 114C-52 124-86 112-108 80C-144 28-154-50-116-90C-80-126-22-114 0-86Z';

/** The apple around 0 0, 230 px high, with its stem and its leaf. The rest of the house comes on top. */
function appleHouse(k) {
  const dots = [
    [-96, 34],
    [-70, 74],
    [-20, 88],
    [104, -30],
    [92, -64],
    [20, 70],
    [118, 4],
    [-112, -14],
    [60, -92],
  ].map(([x, y]) => k.d`M${x} ${y}v.1`);
  return (
    k.solid('M2-112C26-150 78-166 126-146C112-108 58-90 2-112Z', 'leaf', 6) +
    k.line('M10-114Q58-136 108-142M44-128L58-148M70-136L76-116', '#d9f5d0', 3, 0.5) +
    k.solid(appleWay, 'applered', 13, '#8d1838') +
    k.clip(
      appleWay,
      k.oval(-60, -40, 96, 92, 'sunny') +
        k.oval(0, -100, 62, 32, '#8d1838', 0.32) +
        k.oval(0, -100, 44, 23, '#8d1838', 0.38)
    ) +
    k.solid('M-7-80C-6-100-8-120-16-134L4-140C10-124 12-100 9-80Q1-75-7-80Z', 'wood', 4) +
    k.line(dots.join(''), '#ffe3b0', 4, 0.6) +
    k.line('M-122-44C-118-66-104-84-86-90', '#fff3e4', 10, 0.75)
  );
}

/** The front door with two steps, on the ground at 0 0. */
const littleDoor = (k) =>
  k.solid(k.pill(4, -6, 74, 14, 4), 'steel', 3) +
  k.solid(k.pill(0, -17, 58, 12, 4), 'steel', 3) +
  k.solid('M-25-22V-74C-25-104 25-104 25-74V-22Z', 'cream', 4) +
  k.solid('M-18-22V-73C-18-95 18-95 18-73V-22Z', 'teal', 4) +
  k.path('M-10-66C-10-82 10-82 10-66V-58H-10Z', '#fff2bf') +
  k.line('M0-78V-58', 'teal', 2.6) +
  k.oval(10, -44, 3.6, 3.6, 'gold');

/**
 * The worm in its window. The middle of the sill is at 0 0 and `head` is where its head is, from there.
 * `cross` knits its brows, `fist` is where it shakes a hand, or null, and `gape` opens its mouth.
 */
function worm(k, options) {
  const {
    head,
    look,
    cross = 0,
    joy = 0,
    shut = 0,
    wide = 1,
    fist,
    sip = 0,
    gape = 0,
    turn = 0,
  } = options;
  const [skin, dark] = ['#b9df66', '#5f9a3c'];
  const [hx, hy] = head;
  // Its body leaves the window straight up and bends to the head.
  const [bx, by] = [0.1 * hx, 0.62 * hy];
  const body = (u) => {
    const v = 1 - u;
    return [2 * v * u * bx + u * u * hx, v * v * 14 + 2 * v * u * by + u * u * hy];
  };
  const way = k.d`M0 14Q${bx} ${by} ${hx} ${hy}`;
  const ring = (u, reach) => {
    const [[x, y], [nx, ny]] = [body(u), body(u + 0.01)];
    const s = reach / (Math.hypot(nx - x, ny - y) || 1);
    const [dx, dy] = [(ny - y) * s, (x - nx) * s];
    return k.d`M${x - dx} ${y - dy}Q${x - 0.34 * dy} ${y + 0.34 * dx} ${x + dx} ${y + dy}`;
  };
  const count = Math.max(1, Math.round((Math.hypot(hx, hy) - 52) / 19));
  const rings = range(count).map((i) =>
    ring((34 + 19 * (i + 0.5)) / (Math.hypot(hx, hy) + 14), 21)
  );
  const vest = (30 / (Math.hypot(hx, hy) + 14)) * 1.02;
  const [vx, vy] = body(vest);
  const hair = [-1, 0, 1].map(
    (i) => k.d`M${4 * i} -34Q${9 * i} -46 ${15 * i + 4} ${-50 + 4 * i * i}`
  );
  const brow = (side) =>
    k.d`M${side * 26} ${-23 - 5 * cross}Q${side * 16} ${-29 + 2 * cross} ${side * 5} ${-24 + 8 * cross}`;
  const mouth =
    gape > 0.3
      ? k.path(
          k.d`M-14 9Q0 5 14 9Q15 ${15 + 13 * gape} 0 ${15 + 13 * gape}Q-15 ${15 + 13 * gape} -14 9Z`,
          throat
        ) + k.path('M-9 9.5Q0 6.5 9 9.5V13H-9Z', '#ffffff')
      : sip > 0.5
        ? k.oval(0, 14, 4, 4, throat)
        : cross > 0.5
          ? k.line('M-9 16Q0 10 9 16', brown, 4)
          : k.line('M-11 10Q0 21 11 10', brown, 4);
  return (
    k.line(way, dark, 48) +
    k.at(-3.5, -2, k.line(way, 'wormskin', 40)) +
    k.line(rings.join(''), dark, 3, 0.55) +
    // A vest, like that of many gentlemen who look out of a window.
    k.line(k.d`M0 14L${vx} ${vy}`, '#c4cee2', 49) +
    k.at(-3, 0, k.line(k.d`M0 14L${vx} ${vy}`, '#ffffff', 41)) +
    k.at(
      hx,
      hy,
      k.line(hair.join(''), '#5f7a34', 3.6) +
        k.solid(
          'M0-37C23-37 37-20 37 0C37 22 22 35 0 35C-22 35-37 22-37 0C-37-20-23-37 0-37Z',
          'wormskin',
          7,
          dark
        ) +
        both((side) => k.oval(side * 26, 10, 8, 6, blush, 0.75)) +
        mouth +
        both((side) => eye(k, side * 15.5, -5, 12.5, { look, joy, shut, wide })) +
        k.line(both(brow), brown, 4.6),
      { angle: turn }
    ) +
    (fist
      ? limb(
          k,
          k.d`M${0.93 * hx + 10} ${hy + 38}Q${fist[0] + 6} ${fist[1] + 34} ${fist[0]} ${fist[1]}`,
          skin,
          dark,
          12
        ) + k.solid(k.disc(fist[0], fist[1], 10), '#cdeb85', 3, dark)
      : '')
  );
}

/** An arm of the worm that lies on the pillow, from the shoulder to the hand. */
const restingArm = (k, [ax, ay], [bx, by]) =>
  limb(k, k.d`M${ax} ${ay}Q${ax * 1.25} ${ay + 9} ${bx} ${by}`, '#b9df66', '#5f9a3c', 12) +
  k.solid(k.disc(bx, by, 8.5), '#cdeb85', 2.5, '#5f9a3c');

/** A pillow for the elbows, around 0 0. */
const pillow = (k) => {
  const way = 'M-56-12C-40-18 40-18 56-12C64-8 60 4 58 12C46 17-46 17-58 12C-60 4-64-8-56-12Z';
  return (
    k.solid(way, 'sky', 4) +
    k.clip(way, k.line('M-40-22V22M-14-22V22M12-22V22M38-22V22M-70-1H70', '#ffffff', 4.5, 0.6))
  );
};

/** A mug around 0 0, `full` of coffee. */
const mug = (k) =>
  k.line('M12-7C24-10 24 9 11 8', '#d9b98c', 5) +
  k.solid('M-14-15H14L12 12Q11 16 7 16H-7Q-11 16-12 12Z', 'coral', 3) +
  k.oval(0, -15, 14, 4, '#ffd9c2') +
  k.oval(0, -14.5, 11.5, 2.8, '#5b2f1c');

/** A small sock that hangs from 0 0. */
const babySock = (k, tone) =>
  k.solid('M-7 0H7V15C7 19 12 20 17 22C23 25 21 33 14 33H2C-5 33-7 27-7 20Z', tone, 2.5) +
  k.line('M-6 4.5H6', '#ffffff', 3, 0.7);

/**
 * The face of the apple, left of its lodger. `look` moves its eyes, `sour` 0…1 pulls its brows and its mouth
 * askew, `fear` 0…1 opens eyes and mouth, `glad` 0…1 lets it smile.
 */
function hostFace(k, { look, sour, fear, glad, joy = 0, shut = 0 }) {
  const mouth =
    fear > 0.4
      ? k.oval(-51, 33, 10 + 2 * fear, 8 + 8 * fear, throat) +
        k.oval(-51, 40 + 3 * fear, 7, 5, blush)
      : glad > 0.5
        ? k.path('M-76 19Q-52 31-27 17C-28 36-38 45-52 45C-66 45-75 36-76 19Z', throat) +
          k.path('M-66 38Q-53 27-38 37Q-44 45-52 45Q-61 44-66 38Z', blush)
        : k.line(k.d`M-68 ${26 + 5 * sour}Q-54 ${27 - 7 * sour} -36 ${25 - 6 * sour}`, brown, 5.5);
  const wide = 1 + 0.12 * fear;
  const brow = ([x, y], tilt) =>
    k.d`M${x - 15} ${y + 5 - tilt}Q${x} ${y - 6} ${x + 15} ${y + 3 + tilt}`;
  return (
    k.oval(-94, 8, 12, 9, blush, 0.8) +
    mouth +
    eye(k, -76, -24, 14.5, { look, joy, shut, wide, lid: 0.2 * sour, skin: '#e77a45' }) +
    eye(k, -32, -30, 15.5, { look, joy, shut, wide, lid: 0.32 * sour, skin: '#e26c40' }) +
    k.line(
      brow([-80, -50 - 8 * fear - 6 * sour], 2 * sour) +
        brow([-31, -56 - 7 * fear + 5 * sour], 3 * sour),
      brown,
      5.4
    )
  );
}

/** A bell with a picture of who lives here, around 0 0. */
const namePlate = (k) =>
  k.solid(k.pill(0, 0, 45, 27, 6), 'cream', 3) +
  k.at(
    -8,
    1,
    k.line('M-3-7L-5-12M3-7L5-12', '#5f7a34', 2) +
      k.solid(k.disc(0, 0, 9), 'wormskin', 2, '#5f9a3c') +
      both((side) => k.oval(side * 3.6, -1.5, 1.7, 2.2, brown)) +
      k.line('M-3 4Q0 6.5 3 4', brown, 1.6)
  ) +
  k.solid(k.disc(12.5, 0, 5.2), 'gold', 2);

// ---- umowa: a contract with very small print ----

/** The sign of a paragraph around 0 0, 78 px high. */
const paragraph = (k, tone) =>
  k.line(
    'M14-27C9-39-15-39-15-25C-15-11 17-9 17 6C17 15 7 18-1 14M-14 27C-9 39 15 39 15 25C15 11-17 9-17-6C-17-15-7-18 1-14',
    tone,
    9
  );

/** An empty page around 0 0, 312 px high, with a folded corner. */
const sheet = (k) =>
  k.solid(
    'M-112-156H92L122-126V146Q122 156 112 156H-112Q-122 156-122 146V-146Q-122-156-112-156Z',
    'paper',
    5
  ) + k.solid('M92-156L122-126H100Q92-126 92-134Z', 'cream', 3);

/** What is written on the contract, around the middle of its page. */
function clauses(k) {
  const rows = (y, ends) =>
    k.line(ends.map((to, i) => k.d`M-40 ${y + 14 * i}H${to}`).join(''), '#a9b0c6', 6);
  const dotted = (from, to) =>
    k.line(
      range(Math.round((to - from) / 8))
        .map((i) => k.d`M${from + 8 * i} 38h.1`)
        .join(''),
      '#6a7196',
      2.6
    );
  return (
    k.line('M-46-132H46', 'navy', 11) +
    k.line('M-26-117H26', '#a9b0c6', 5) +
    k.at(-88, -80, paragraph(k, 'coral'), { scale: 0.6 }) +
    k.write('1', -64, -80, 26, 'coral', 24) +
    rows(-95, [92, 96, 60]) +
    k.at(-88, -24, paragraph(k, 'coral'), { scale: 0.6 }) +
    k.write('2', -62, -24, 26, 'coral', 24) +
    rows(-39, [96, 88, 74]) +
    dotted(-96, -14) +
    dotted(16, 98) +
    k.line(
      'M-92 34C-88 12-76 8-78 22C-80 36-90 38-84 28C-76 16-66 16-68 26C-70 34-60 32-56 24C-52 18-46 20-48 28C-50 34-40 30-36 22C-32 16-26 26-16 20',
      'blue',
      4
    ) +
    k.line(
      'M20 28C28 6 40 4 36 20C33 32 24 36 30 26C38 14 50 12 48 24C47 32 56 30 60 22C62 16 68 18 66 26C65 32 76 30 80 18L74 38M70 22C80 18 88 18 98 12',
      'wine',
      4
    )
  );
}

/** A seal of red wax on two ribbons, around 0 0. */
const seal = (k) =>
  k.solid('M-20 8L-34 52L-18 44L-8 56L4 14Z', 'blue', 3) +
  k.solid('M20 8L34 52L18 44L8 56L-4 14Z', 'blue', 3) +
  k.solid(k.scallop(0, 0, 29, 11), 'red', 5) +
  k.path(k.disc(0, 0, 21), '#9c2430') +
  k.path(k.disc(1, 1.5, 20), 'red') +
  k.solid('M0-14L14-2H10V12H-10V-2H-14Z', '#ffb3a6', 2, '#c9524e') +
  k.path('M-3.5 12V5Q-3.5 1.5 0 1.5Q3.5 1.5 3.5 5V12Z', '#9c2430') +
  k.line('M-22-12Q-16-22-6-24', '#ffc9bd', 4, 0.8);

/**
 * An ant who writes contracts, with its feet at 0 0, 80 px tall. `write` -1…1 moves its pen, `caught` 0…1
 * opens its eyes and hides the pen behind its back, `greet` 0…1 lifts a hand and `wave` -1…1 moves it,
 * `whistle` rounds the mouth, and `sweat` 0…1 lets a drop run down.
 */
function antClerk(k, { caught, greet, wave, look, shut, whistle, write, sweat }) {
  const dark = '#5a211d';
  const leg = (way) => k.line(way, dark, 4.6);
  const pen = k.at(
    k.lerp(-25 + 3 * write, 28, caught),
    k.lerp(-20 + 2 * Math.abs(write), -40, caught),
    k.line('M0 14L3 2', '#3b2a35', 2.6) +
      k.solid('M2 6C-8-10 2-34 20-42C24-26 18-4 2 6Z', '#ffffff', 3, '#8fb0dd') +
      k.line('M4 2C6-14 10-26 17-36', '#9db5d8', 2),
    { angle: k.lerp(-14, 26, caught) }
  );
  const hand = [
    k.lerp(-20 + 3 * write, k.lerp(-16, -30, greet), caught),
    k.lerp(-22, k.lerp(-18, -48 - 3 * wave, greet), caught),
  ];
  return (
    k.oval(0, 0, 24, 4, dark, 0.22) +
    (caught > 0.85 ? pen : '') +
    leg('M-7-18Q-17-14-15 0M7-18Q17-14 15 0M-3-14Q-6-6-5 0M3-14Q6-6 5 0') +
    k.solid('M0-32C13-32 18-20 14-12C10-5-10-5-14-12C-18-20-13-32 0-32Z', 'antred', 4, dark) +
    leg('M11-30Q24-26 17-15') +
    k.solid('M0-40C10-40 13-32 10-26C7-22-7-22-10-26C-13-32-10-40 0-40Z', 'antred', 3, dark) +
    k.line('M-9-72Q-13-88-25-90M9-72Q13-88 25-90', dark, 3.6) +
    k.oval(-26, -90, 4, 4, 'antred') +
    k.oval(26, -90, 4, 4, 'antred') +
    k.solid(
      'M0-79C18-79 27-67 26-55C25-42 14-35 0-35C-14-35-25-42-26-55C-27-67-18-79 0-79Z',
      'antred',
      5,
      dark
    ) +
    both((side) => k.oval(side * 18, -47, 5.5, 4, '#ff9f86', 0.8)) +
    both((side) =>
      eye(k, side * 10.5, -58, 9 + 1.2 * caught, { look, shut, wide: 1 + 0.12 * caught })
    ) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 17} ${-73 - 3 * caught}Q${side * 11} ${-77 - 4 * caught} ${side * 5} ${-74 - 4 * caught}`
      ),
      brown,
      2.8
    ) +
    (whistle > 0.5
      ? k.oval(0, -43, 3, 3.4, throat)
      : greet > 0.5
        ? k.path('M-7-45Q0-42 7-45Q6-37 0-37Q-6-37-7-45Z', throat)
        : caught > 0.5
          ? k.line('M-5-42q2.5-3 5 0t5 0', brown, 2.6)
          : k.line('M-5-44Q0-40 5-44', brown, 2.6)) +
    k.solid('M0-34L-11-39V-28ZM0-34L11-39V-28Z', 'coral', 1.6) +
    (sweat > 0.02
      ? k.at(
          29,
          -70 + 12 * sweat,
          k.path('M0-7C4-1 5 1 5 3A5 5 0 0 1-5 3C-5 1-4-1 0-7Z', '#6cc0f5'),
          { opacity: k.hold(sweat, 0, 0.15, 0.8, 1) }
        )
      : '') +
    (caught > 0.15 ? '' : pen) +
    k.line(
      k.d`M-10 -31Q${(hand[0] - 10) / 2 - 6} ${(hand[1] - 31) / 2 + 6} ${hand[0]} ${hand[1]}`,
      dark,
      4.6
    ) +
    k.oval(hand[0], hand[1], 3.8, 3.8, 'antred')
  );
}

/** A magnifying glass around the middle of its lens. `art` is what one sees in it instead of the wall. */
function lens(k, r, art) {
  return (
    k.at(5, 9, k.line(k.disc(0, 0, r + 4), '#4a1533', 13, 0.16)) +
    k.at(
      0,
      0,
      k.solid(k.pill(0, r + 22, 13, 32, 4), 'gold', 3) +
        k.solid(k.pill(0, r + 84, 26, 104, 12), 'wood', 5) +
        k.solid(k.pill(0, r + 38, 30, 12, 5), 'gold', 3),
      { angle: -79 }
    ) +
    k.clip(
      k.disc(0, 0, r + 1),
      k.path(k.disc(0, 0, r + 2), '#f3a08f') + art + k.path(k.disc(0, 0, r + 2), '#bfe4ff', 0.07)
    ) +
    k.line(k.disc(0, 0, r + 3), '#b5711c', 12) +
    k.at(-0.8, -1, k.line(k.disc(0, 0, r + 3), 'gold', 9.5)) +
    k.at(
      -1.6,
      -2,
      k.line(
        k.d`M${-0.92 * r} ${-0.46 * r}A${1.04 * r} ${1.04 * r} 0 0 1 ${-0.2 * r} ${-1.02 * r}`,
        '#fff3c4',
        4
      )
    ) +
    k.line(
      k.d`M${-0.72 * r} ${-0.28 * r}A${0.78 * r} ${0.78 * r} 0 0 1 ${-0.3 * r} ${-0.72 * r}`,
      '#ffffff',
      6,
      0.85
    )
  );
}

/** Where x y is after a turn around 0 0 by `angle` degrees. */
function turned(x, y, angle) {
  const a = (angle * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

// ---- czynsz: the first of the month, and a squirrel with its savings ----

/** A plain coin around 0 0. */
const penny = (k, r = 14) =>
  k.solid(k.disc(0, 0, r), 'gold', 0.16 * r, '#c9731a') +
  k.line(k.disc(0, 0, 0.68 * r), '#d9962e', 0.14 * r) +
  k.line(
    k.d`M${-0.5 * r} ${-0.2 * r}Q${-0.36 * r} ${-0.5 * r} ${-0.08 * r} ${-0.56 * r}`,
    '#fffbe0',
    0.16 * r,
    0.9
  );

/**
 * A squirrel with its feet at 0 0, 176 px tall with its ears. `full` 0…1 is what it hides in its cheeks,
 * `press` 0…1 lifts its hands to them, `spit` 0…1 opens the mouth, `worry` 0…1 lifts the brows, `droop`
 * 0…1 lets the ears hang. Without `teeth` it keeps its lips shut.
 */
function squirrel(k, { full, press, look, wide, shut, joy, worry, droop, spit, tail, teeth }) {
  const [fur, dark] = ['#d97a3b', '#9a4722'];
  const [rx, ry] = [k.lerp(13, 33, full), k.lerp(12, 30, full)];
  const cheekX = k.lerp(24, 42, full);
  const cheekY = -96 + 3 * full;
  const ear = (side) =>
    k.at(
      side * 27,
      -148,
      k.solid('M-11 8C-14-8-8-24 2-36C12-24 16-8 11 8Z', 'rust', 3, dark) +
        k.path('M-4 4C-6-6-2-16 2-22C7-14 8-4 5 4Z', '#ffc9a0', 0.9) +
        k.line('M0-32L-2-44M3-33L4-46M6-31L10-42', dark, 3.4),
      { angle: side * (12 + 58 * droop), sx: side }
    );
  const cheek = (side) => {
    const x = side * cheekX;
    const way = k.d`M${x} ${cheekY - ry}A${rx} ${ry} 0 0 1 ${x} ${cheekY + ry}A${rx} ${ry} 0 0 1 ${x} ${cheekY - ry}Z`;
    // The edges of the coins show through the skin.
    const coins = [
      [-0.2, 0.3],
      [0.3, -0.25],
      [-0.35, -0.4],
    ].map(([a, b]) => k.d`M${x + a * rx - 9} ${cheekY + b * ry + 3}a10 10 0 0 1 18 -4`);
    return (
      k.solid(way, 'rustlight', 5, '#c9702f') +
      (full > 0.25 ? k.line(coins.join(''), '#d98f45', 3, 0.8 * k.ramp(full, 0.25, 0.6)) : '') +
      k.oval(x - 0.36 * rx, cheekY - 0.5 * ry, 0.28 * rx, 0.16 * ry, '#ffffff', 0.55) +
      k.oval(x, cheekY + 0.3 * ry, 0.42 * rx, 0.26 * ry, blush, 0.55)
    );
  };
  const hand = (side) => {
    const to = [
      side * k.lerp(15, cheekX + 0.72 * rx, press),
      k.lerp(-44, cheekY + 0.6 * ry, press),
    ];
    return (
      limb(
        k,
        k.d`M${side * 25} -66Q${side * k.lerp(44, 60, press)} ${k.lerp(-44, -56, press)} ${to[0]} ${to[1]}`,
        fur,
        dark,
        14
      ) + k.solid(k.disc(to[0], to[1], 8.5), 'rust', 2.5, dark)
    );
  };
  const brow = (side) =>
    k.d`M${side * 27} ${-141 + 3 * worry}Q${side * 18} ${-148 - worry} ${side * 9} ${-143 - 5 * worry}`;
  return (
    k.shadow(-8, 0, 66) +
    // The tail is as big as the rest of it.
    k.at(
      -14,
      -12,
      k.solid(
        'M0 6C-34 14-78 0-86-40C-94-78-66-96-68-126C-70-146-58-164-36-164C-10-164 4-142-6-120C-12-108-24-110-24-122C-36-118-34-104-28-92C-14-66-16-48-2-34Z',
        'rust',
        9,
        dark
      ) + k.line('M-62-128C-58-104-78-78-68-48C-64-34-52-22-38-16', '#ffc48c', 8, 0.5),
      { angle: 3 * tail }
    ) +
    both((side) =>
      k.solid(
        k.d`M${side * 20 - 18} 1C${side * 20 - 22} -14 ${side * 20 + 18} -16 ${side * 20 + 19} 1Z`,
        'rust',
        3,
        dark
      )
    ) +
    k.solid(
      'M0-92C26-92 38-66 38-42C38-16 24-3 0-3C-24-3-38-16-38-42C-38-66-26-92 0-92Z',
      'rust',
      6,
      dark
    ) +
    k.oval(0, -40, 23, 32, '#ffe9cd') +
    both(ear) +
    k.solid(
      'M0-163C27-163 42-144 41-121C40-98 24-82 0-82C-24-82-40-98-41-121C-42-144-27-163 0-163Z',
      'rust',
      6,
      dark
    ) +
    k.path(
      'M0-116C14-116 20-104 18-95C15-86 8-83 0-83C-8-83-15-86-18-95C-20-104-14-116 0-116Z',
      '#ffe9cd'
    ) +
    both(cheek) +
    (spit > 0.05
      ? k.oval(1, -95, 5 + 7 * spit, 5 + 8 * spit, throat)
      : k.line(k.d`M-7 ${-97 + 2 * worry}Q0 ${-92 - 7 * worry} 7 ${-97 + 2 * worry}`, brown, 3.4) +
        (teeth
          ? k.solid('M-5-95H5V-86Q5-84 3-84H-3Q-5-84-5-86Z', '#ffffff', 1.5, '#b9c5de') +
            k.line('M0-94V-85', '#c3cbdd', 1.6)
          : '')) +
    k.solid('M-7-111C-5-116 5-116 7-111C7-107 3-104 0-104C-3-104-7-107-7-111Z', '#5a2a1c', 2) +
    both((side) => eye(k, side * 17, -124, 11.5, { look, shut, joy, wide })) +
    k.line(both(brow), brown, 4.2) +
    both(hand)
  );
}

/**
 * The hand of the landlord from the side, its palm up and the wrist at 0 0. The arm goes to the right.
 * `coins` is how many lie in it.
 */
function openPalm(k, coins) {
  const dark = '#c05e1c';
  const pile = [
    [-38, -14],
    [-60, -15],
    [-49, -26],
    [-32, -28],
  ];
  return (
    k.solid('M4-22H190V26H4Z', 'wine', 6) +
    // The far side of the hand, what lies in it, and its near side.
    k.solid(
      'M10-18C-8-22-28-20-46-14C-58-11-66-16-72-23C-80-30-92-24-90-12C-88 2-70 12-46 12H10Z',
      '#e88a35',
      3,
      dark
    ) +
    range(coins)
      .map((i) => k.at(...pile[i], penny(k, 14), { sy: 0.74, angle: [-8, 10, -4, 14][i] }))
      .join('') +
    k.solid(
      'M12-8C-8-8-26-4-42-3C-58-2-66-8-73-14C-82-20-94-12-91 0C-87 18-66 27-42 27C-20 27-4 25 12 21Z',
      'catfur',
      6,
      dark
    ) +
    k.line('M-88 5Q-79 7-73 1M-77 16Q-68 16-62 9', dark, 3.4, 0.7) +
    k.solid('M9 6C5-8 3-22-6-31C-14-38-25-31-22-21C-20-11-15 2-7 11Z', 'catfur', 3.5, dark) +
    k.solid(k.pill(14, 2, 27, 57, 10), 'wine', 5)
  );
}

/** The house, on the ground at 0 0, with a calendar on its front. `lit` 0…1 is the light in its window. */
function rentHouse(k, { calendar, lit, open }) {
  const roof =
    'M-112-198C-118-206-114-212-108-218L-74-266Q-68-274-58-274H58Q68-274 74-266L108-218C114-212 118-206 112-198Q0-186-112-198Z';
  const rows = [
    [-256, 66],
    [-237, 80],
    [-218, 94],
  ].map(
    ([y, half], i) =>
      `M${-half} ${y}` + k.d`q${half / (6 + i)} 12 ${(2 * half) / (6 + i)} 0`.repeat(6 + i)
  );
  return (
    k.shadow(0, 2, 128) +
    k.solid(k.pill(60, -276, 30, 56, 4), 'coral', 4) +
    k.solid(k.pill(60, -302, 40, 12, 4), 'coral', 3) +
    k.solid(k.pill(0, -102, 196, 206, 12), 'wall', 8, '#cf9a55') +
    k.path('M-98-205H98V-190Q0-176-98-190Z', '#a8682c', 0.3) +
    k.solid(roof, 'teal', 8) +
    k.clip(roof, k.line(rows.join(''), k.ink('teal'), 3.4, 0.4)) +
    k.line('M-90-224L-64-259', '#d9fff6', 6, 0.75) +
    calendar +
    // The window lights up when the rent is paid.
    k.oval(56, -48, 46, 42, 'glow', 0.9 * lit) +
    k.solid(k.pill(56, -48, 54, 50, 7), 'paper', 3) +
    k.path(k.pill(56, -48, 42, 38, 4), k.blend('#5a618b', '#ffe08a', lit)) +
    k.line('M56-66V-30M36-48H76', 'paper', 4) +
    k.door(-46, 0, 88, { open, tone: 'plum', frame: 'paper', flip: true, room: 'navy' })
  );
}

// The days on the calendar: when a page is torn off, and what is under it.
const month = [
  [0.04, '1'],
  [0.775, '2'],
  [0.803, '6'],
  [0.829, '10'],
  [0.855, '15'],
  [0.881, '19'],
  [0.905, '24'],
  [0.928, '28'],
  [0.948, '30'],
  [0.968, '31'],
];

export const pictures = {
  // Lemons fall on its head all day long. Since it has lemons, it may as well have lemonade: first the
  // thought, then the press, then the straw.
  skoro: {
    ms: 6500,
    still: 0.31,
    draw(t, k) {
      const paints =
        k.gradient('capy', ['#d9a26b', '#b57c46', '#8a5730']) +
        k.gradient('capydeep', ['#a8703f', '#875530', '#683d22']) +
        k.gradient('lemon', ['#fff59a', '#ffdc3e', '#f2b41f']) +
        k.gradient('foliage', ['#8ed28c', '#4aa56a', '#2a7a58']) +
        k.gradient('shadeleaf', ['#3f9468', '#2d7a5b', '#1f5a4a']) +
        k.gradient('grass', ['#c3e69b', '#8ecb80', '#5fa86d'], 'x2="0" y2="1"');
      const [x, foot, size] = [128, 324, 0.93];
      const top = foot - 207 * size;
      // Two lemons hit the bare head. The second one stays there, and then it lands on the press. The last
      // one knocks the press off again.
      const [first, second, thinks, puts, lands, last] = [0.04, 0.115, 0.17, 0.42, 0.48, 0.94];
      const wears = k.pop(t, puts, puts + 0.055) * (t < last ? 1 : 0);
      const falls = (hit, from, to) => {
        const u = k.span(t, hit - 0.06, hit);
        return u > 0 && u < 1
          ? k.at(from + (x - from) * u, 26 + (to - 26) * u * u, lemon(k), { angle: 70 + 40 * u })
          : '';
      };
      // Off the head, once on the ground, and out of the picture.
      const rolls = (hit, side) => {
        const [near, far, out] = [x + side * 118, x + side * 196, x + side * 400];
        const place = leaps(t, [
          [hit, hit + 0.08, x, top - 16, near, 314, 52],
          [hit + 0.08, hit + 0.125, near, 314, far, 314, 26],
          [hit + 0.125, hit + 0.21, far, 314, out, 314, 8],
        ]);
        return place ? k.at(...place, lemon(k), { angle: 110 + side * 2.2 * (place[0] - x) }) : '';
      };
      const bonk = (hit) => k.beat(t, hit - 0.012, hit + 0.05);
      const bump = bonk(first) + bonk(second) + 0.5 * bonk(lands) + 0.8 * bonk(last);
      const stars = (hit) =>
        k.burst(x, top - 2, 42, k.span(t, hit - 0.004, hit + 0.06), {
          count: 7,
          tone: 'coral',
          width: 7,
          from: -0.3,
          to: 0.3,
        });

      // The lemon on its head: it wobbles there, hops up for the press, and is squeezed.
      const squeeze = k.ramp(t, lands + 0.02, 0.63);
      const turning = 16 * k.swing(t, 24) * k.hold(t, lands + 0.02, lands + 0.05, 0.6, 0.64);
      const hopping = k.span(t, puts - 0.01, lands);
      const onHead = t >= second && t < puts - 0.01;
      const onCone = t >= lands && t < 0.655;
      const wobble = 11 * k.shake(t, second, second + 0.14, 3);
      const fruit = onHead
        ? k.at(x + 0.5 * wobble, top - 17 + 5 * bonk(second), lemon(k), {
            angle: 4 + wobble,
            scale: 1.04,
            sy: 1 - 0.1 * bonk(second),
          })
        : hopping > 0 && hopping < 1
          ? k.at(
              x,
              k.lerp(top - 17, top - 60 * size, hopping) - 4 * 62 * hopping * (1 - hopping),
              lemon(k),
              { angle: 4 + 360 * hopping, scale: k.lerp(1.04, size, hopping) }
            )
          : '';
      const peel = leaps(t, [[0.655, 0.755, x, top - 50 * size, x - 230, 250, 60]]);
      const flows = k.hold(t, lands + 0.02, lands + 0.05, 0.62, 0.655);
      const squirt = k.span(t, lands, lands + 0.09);
      const juice =
        squirt > 0 && squirt < 1
          ? range(6)
              .map((i) => {
                const side = (i - 2.5) / 2.5;
                const high = -66 - 90 * squirt * (1 - 0.45 * Math.abs(side)) + 110 * squirt ** 2;
                return k.oval(74 * side * squirt, high, 5 - 2 * squirt, 5 - 2 * squirt, '#ffd93b');
              })
              .join('')
          : '';
      const hat =
        wears > 0.02
          ? k.at(
              0,
              0,
              lemonPress(k, flows) +
                (onCone
                  ? k.at(0, k.lerp(-60, -44, squeeze), lemon(k), {
                      angle: 8 + turning,
                      sx: 1 + 0.12 * squeeze,
                      sy: 1 - 0.42 * squeeze,
                    })
                  : '') +
                juice,
              { scale: wears }
            )
          : '';
      const off = leaps(t, [[last, last + 0.07, x, top, x - 260, 300, 70]]);

      // The tumbler comes and goes on the right.
      const here = k.ramp(t, puts + 0.005, puts + 0.06) * (1 - k.ramp(t, 0.9, 0.96));
      const full = 0.86 * k.ramp(t, lands + 0.04, 0.62) * (1 - 0.94 * k.ramp(t, 0.67, 0.885));
      const drinks = t > lands - 0.005 && t < 0.9;
      const cup =
        here > 0.01
          ? k.at(
              134 + 260 * (1 - here),
              -3,
              tumbler(
                k,
                full,
                t,
                straw(k, [
                  [12, -14],
                  [2, -128],
                  [-44, -150],
                  [-116, -98],
                ])
              ) +
                (flows > 0.02
                  ? k.line(k.d`M-13 -166Q-3 -164 -3 -140V${-6 - 66 * full}`, '#ffd93b', 8 * flows)
                  : ''),
              { scale: 1.12 }
            )
          : '';
      const bliss = k.hold(t, 0.68, 0.7, 0.86, 0.88);
      const up = k.hold(t, 0.075, 0.1, 0.15, 0.17);
      const blink = Math.max(bonk(first), bonk(second), bonk(last)) > 0.12 ? 1 : 0;

      // The thought, one thing after the other: a lemon, and so a lemonade.
      const idea = swell(k, t, thinks, thinks + 0.045) * (1 - k.ramp(t, puts - 0.03, puts + 0.005));
      const icon = (from, dx, dy, art, scale) =>
        k.at(dx, dy, art, { scale: scale * k.pop(t, from, from + 0.045) });
      const [hx, hy] = [x + 80, 150];
      const thought =
        idea > 0.02
          ? k.at(
              hx,
              hy,
              k.at(
                -hx,
                -hy,
                k.thought(
                  348,
                  172,
                  246,
                  156,
                  icon(0.19, -64, 0, k.at(0, 0, lemon(k), { angle: -18 }), 0.98) +
                    k.arrow(-25, 0, 21, 0, { width: 14, grow: k.ramp(t, 0.22, 0.255) }) +
                    icon(0.25, 60, 3, lemonade(k), 1.02),
                  { to: [hx - 22, hy] }
                )
              ),
              { scale: idea }
            )
          : '';
      const heap =
        k.shadow(418, 326, 50, 0.8) +
        [
          [396, 312, 14],
          [440, 312, -20],
        ]
          .map(([hx, hy, angle]) => k.at(hx, hy, lemon(k), { angle, scale: 0.86 }))
          .join('');
      return (
        k.backdrop('sky') +
        paints +
        k.path('M0 298Q240 276 480 298V360H0Z', 'grass') +
        k.oval(200, 318, 270, 34, 'glow', 0.35) +
        heap +
        falls(first, 124, top - 14) +
        falls(second, 144, top - 14) +
        falls(last, 138, top - 50) +
        crown(k, k.swing(t) + 2 * bump) +
        [
          [30, 104],
          [222, 76],
          [300, 68],
          [446, 70],
        ]
          .map(([hx, hy], i) =>
            k.at(hx, hy, twig(k) + k.at(0, 24, lemon(k), { angle: 84 }), {
              scale: 0.72,
              angle: 3 * k.swing(t, 1, i / 5) + 5 * bump * k.swing(t, 40),
            })
          )
          .join('') +
        stars(first) +
        stars(second) +
        stars(last) +
        k.at(
          x,
          foot,
          capybara(k, {
            look: [
              k.lerp(0, 0.75, k.hold(t, thinks, 0.21, puts - 0.01, puts + 0.03)),
              k.lerp(
                k.lerp(0.1, -0.9, up),
                -0.55,
                k.hold(t, thinks, 0.21, puts - 0.01, puts + 0.03)
              ),
            ],
            lid: k.lerp(0.45, 0.2, Math.max(up, k.hold(t, thinks, 0.21, puts - 0.01, puts + 0.03))),
            joy: bliss,
            shut: blink,
            cross: k.hold(t, first, first + 0.02, 0.17, 0.2),
            suck: drinks ? 1 : 0,
            reach: k.hold(t, puts + 0.05, lands + 0.01, 0.885, 0.925),
            hat,
            cup,
          }),
          { scale: size, sx: 1 + 0.03 * bump, sy: 1 - 0.05 * bump }
        ) +
        fruit +
        thought +
        (peel
          ? k.at(...peel, lemon(k), {
              angle: -500 * k.span(t, 0.655, 0.755),
              scale: size,
              sy: 0.55,
            })
          : '') +
        (off
          ? k.at(...off, lemonPress(k, 0), {
              angle: -260 * k.span(t, last, last + 0.07),
              scale: size,
            })
          : '') +
        rolls(first, 1) +
        rolls(last, 1) +
        rolls(last - 1, 1)
      );
    },
  },

  // It lies in the mud and is happy. But there is this small voice that knows what it should do now.
  powinien: {
    ms: 6400,
    still: 0.44,
    draw(t, k) {
      const paints =
        k.gradient('pig', ['#ffd0d4', '#f9a5b2', '#e07a92']) +
        k.gradient('angelpig', ['#ffe4e4', '#ffc7cd', '#f0a0b0']) +
        k.gradient('snout', ['#ffc4ca', '#f38ea3', '#dd6f8a']) +
        k.gradient('mud', ['#a06a44', '#7c4b2e', '#5a321f']) +
        k.gradient('mudfront', ['#94603c', '#774729', '#54301d'], 'x2=".2" y2="1"') +
        k.halo('halo', '#fffbe0', 0.95);
      const [comes, goes] = [0.045, 0.875];
      const angel = k.pop(t, comes, comes + 0.055) * (1 - k.ramp(t, goes, goes + 0.04));
      // It points at the tub again and again. Then it gives up.
      const point = k.hold(t, 0.16, 0.22, 0.79, 0.82);
      const jab = [0.25, 0.32, 0.39, 0.66, 0.73].reduce(
        (sum, at) => sum + k.beat(t, at, at + 0.06),
        0
      );
      const shakes = k.hold(t, 0.805, 0.82, 0.86, 0.88);
      // The pig would rather go down in the mud than into the tub.
      const down = k.hold(t, 0.5, 0.62, 0.89, 0.955);
      const guilt = k.hold(t, 0.125, 0.17, 0.89, 0.92);
      const bliss = t < 0.105 || t > 0.945;
      const look = [
        track(k, t, [
          [0.24, 0.9],
          [0.28, 0.95],
          [0.34, 0.9],
          [0.85, 0.9],
          [0.875, -0.8],
          [0.905, 0.8],
        ]),
        track(k, t, [
          [0.24, -0.6],
          [0.28, 0.7],
          [0.315, 0.7],
          [0.35, -0.6],
          [0.85, -0.6],
          [0.875, 0],
        ]),
      ];
      const breath = k.swing(t, 3);
      const blinks = k.beat(t, 0.23, 0.255) + k.beat(t, 0.7, 0.725);
      const bubbles = range(5).map((i) => {
        const u = k.span(t, 0.58 + 0.055 * i, 0.66 + 0.055 * i);
        const r = 9 * Math.sin((Math.PI / 2) * Math.min(1, 1.25 * u));
        const x = -64 + 24 * (((i * 2) % 5) - 2);
        return u > 0 && u < 0.8
          ? k.oval(x, 8 - 0.6 * r, r, r, 'mud') +
              k.oval(x - 3, 5 - 0.8 * r, 0.3 * r, 0.3 * r, '#d8a87c')
          : '';
      });
      // Two flies go round and round over its head, one in each direction.
      const flies = [
        [0, 1, 40],
        [0.5, -1, 68],
      ].map(([shift, way, high]) => {
        const a = 2 * Math.PI * (2 * t + shift);
        const x = 118 + 86 * Math.cos(a) + 8 * k.swing(t, 9, shift);
        const y = high + 20 * way * Math.sin(a) + 5 * k.swing(t, 11, shift);
        return k.at(x, y, fly(k, k.swing(t, 60)), {
          scale: 0.95,
          sx: way * Math.sin(a) > 0 ? -1 : 1,
        });
      });
      const [ax, ay] = [
        k.lerp(214, 312, k.pop(t, comes, comes + 0.07)),
        k.lerp(170, 146, k.ramp(t, comes, comes + 0.05)) + 5 * k.swing(t, 4),
      ];
      return (
        k.backdrop('mint') +
        paints +
        smaller(
          k,
          0.955,
          k.burst(312, 130, 96, k.span(t, comes, comes + 0.09), { count: 10, width: 8 }) +
            k.at(402, 316, washTub(k, t), { scale: 0.98 }) +
            k.at(
              180,
              290,
              k.solid(puddle.all, 'mud', 4) +
                k.clip(
                  puddle.above,
                  k.at(
                    0,
                    106 * down,
                    pigAtEase(k, {
                      toes: bliss ? k.swing(t, 9) : 0.3 * k.swing(t, 3),
                      tilt: -7 + 3 * k.hold(t, 0.13, 0.19, 0.5, 0.6) + (bliss ? 1.5 * breath : 0),
                      face: pigHead(k, {
                        look,
                        guilt,
                        joy: bliss ? 1 : 0,
                        shut: blinks,
                        droop: 0.7 * guilt,
                      }),
                    }),
                    { sy: 1 + 0.008 * breath }
                  )
                ) +
                k.solid(puddle.near, 'mudfront', 5) +
                k.line('M-132 19Q-104 28-70 27M26 31Q68 30 100 21', '#c08a60', 5, 0.55) +
                bubbles.join(''),
              { scale: 0.96 }
            ) +
            flies.join('') +
            (angel > 0.02
              ? k.at(
                  ax,
                  ay,
                  goodAngel(k, {
                    point,
                    flap: k.swing(t, 14),
                    look: [k.lerp(-0.85, 0.7, jab), k.lerp(0.7, 0.6, jab)],
                    sigh: k.hold(t, 0.8, 0.815, 0.9, 0.92),
                    nod: -4 * point + 5 * jab + 9 * shakes * k.swing(t, 14),
                    reach: jab,
                  }),
                  { scale: 0.86 * angel }
                )
              : '') +
            k.puff(312, 140, 62, k.span(t, goes + 0.01, goes + 0.115), { tone: '#ffffff' })
        )
      );
    },
  },

  // They ought to fight. But it has the fire, and he has the corn. So they shake hands on it, and they stay
  // friends until there is only one piece left.
  'dogadać się': {
    ms: 6500,
    still: 0.6,
    draw(t, k) {
      const paints =
        k.gradient('scale', ['#a4edb5', '#45ba8b', '#1e8072']) +
        k.gradient('fire', ['#ffc04d', '#f98332', '#e2502f'], 'x1="1" x2="0" y2=".2"') +
        k.halo('warmth', '#ffb057', 0.6);
      const [knightX, dragonX, floor, size] = [98, 344, 320, 0.93];
      // Fire, a black face, an idea, a handshake, popcorn. The last piece starts it all again.
      const [fires, ends, idea, shakes, cooks, stops, quarrel] = [
        0.05, 0.13, 0.18, 0.225, 0.36, 0.73, 0.955,
      ];

      const roar = k.hold(t, fires, fires + 0.02, ends - 0.03, ends);
      const small = k.hold(t, cooks, cooks + 0.03, stops - 0.02, stops);
      const soot = k.hold(t, fires + 0.015, fires + 0.04, shakes, shakes + 0.05);
      const deal = k.hold(t, shakes - 0.02, shakes + 0.035, quarrel - 0.005, quarrel + 0.025);
      const pumps =
        9 * k.swing(t, 24) * k.hold(t, shakes + 0.03, shakes + 0.05, 0.34, 0.36) +
        7 * k.swing(t, 9) * k.hold(t, stops + 0.03, stops + 0.07, 0.92, 0.94);
      const meet = [194, 262 + pumps];
      const loaded = k.pop(t, idea, idea + 0.05) * (t < stops + 0.03 ? 1 : 0);
      const bare = k.ramp(t, cooks + 0.03, stops);
      const meal = k.at(0, -42, corn(k, bare), { scale: loaded });
      // At last the bare cob flies away over the shoulder of the rooster.
      const cob = k.span(t, stops + 0.03, stops + 0.1);
      const hold = [
        track(k, t, [
          [0, 58],
          [0.05, 58],
          [0.1, 66],
          [idea, 72],
          [quarrel, 72],
          [1, 58],
        ]),
        track(k, t, [
          [0, -96],
          [idea, -100],
          [1, -96],
        ]) +
          1.5 * k.swing(t, 3),
      ];
      const turn = track(k, t, [
        [0, 42],
        [0.05, 42],
        [0.08, 24],
        [ends, 14],
        [idea, 10],
        [stops, 10],
        [stops + 0.08, -3],
        [quarrel, -3],
        [0.995, 42],
      ]);

      // Each piece jumps out of the fire at the cob, lands between the two and is eaten there. One is left
      // over. It lies there until the fire of the next round blows it away.
      const [popX, popY] = [206, 128];
      const pieces = snack.map(([dx, dy, angle], i) => {
        const [born, gone] = [
          cooks + 0.03 + 0.033 * ((i * 3) % 8),
          stops + 0.035 + 0.014 * ((i * 5) % 8),
        ];
        const [x, y] = [198 + dx, floor - 8 + dy];
        const lands = k.span(t, born, born + 0.13);
        const eaten = i === 0 ? 0 : k.ramp(t, gone, gone + 0.035);
        const old = i === 0 && t < fires + 0.02;
        if ((lands <= 0 && !old) || eaten >= 1) return '';
        if (lands > 0 && lands < 1) {
          const side = i % 2 ? -1 : 1;
          const bow = side * (26 + 2 * i) * Math.sin(Math.PI * lands);
          const high = (70 + 6 * (i % 3)) * Math.sin(Math.PI * Math.min(1, 1.25 * lands));
          return k.at(
            k.lerp(popX, x, lands) + bow,
            k.lerp(popY, y, lands ** 1.6) - high,
            popcorn(k),
            {
              angle: angle + 420 * side * (1 - lands),
              scale: k.lerp(0.3, 1, k.ramp(lands, 0, 0.25)),
            }
          );
        }
        const [mouthX, mouthY] = i % 2 ? [156, 216] : [246, 178];
        return k.at(
          k.lerp(x, mouthX, eaten),
          k.lerp(y, mouthY, eaten) - 40 * Math.sin(Math.PI * eaten),
          popcorn(k),
          {
            angle: angle + 200 * eaten,
            scale: 1 - 0.6 * eaten,
          }
        );
      });
      // A few more fly right through the picture.
      const extra = [92, 268, 150, 236, 116, 300, 180].map((toX, i) => {
        const u = k.span(t, cooks + 0.03 + 0.045 * i, cooks + 0.15 + 0.045 * i);
        if (u <= 0 || u >= 1) return '';
        return k.at(k.lerp(popX, toX, u), popY - 330 * u * (1 - u) - 14 * (i % 3), popcorn(k), {
          angle: 300 * u * (i % 2 ? 1 : -1),
          scale: 0.4 + 0.55 * Math.min(1, 3 * u),
          opacity: 1 - k.ramp(u, 0.8, 1),
        });
      });
      const chew = k.hold(t, stops + 0.04, stops + 0.06, 0.9, 0.915) * Math.abs(k.swing(t, 16));
      const happy = (from, to) => (t > from && t < to ? 1 : 0);
      const envy = k.hold(t, 0.936, 0.95, 0.968, 0.985);
      const peace = 1 - k.hold(t, 0.2, 0.25, quarrel, 0.985);
      const stunned = t > ends - 0.01 && t < idea + 0.02;
      const blinks = k.beat(t, 0.142, 0.158) + k.beat(t, 0.166, 0.182);
      return (
        k.backdrop('night', { to: 'lilac', by: 0.12 }) +
        paints +
        smaller(
          k,
          0.96,
          k.oval(208, 158, 96 + 60 * roar, 88 + 50 * roar, 'warmth', Math.min(1, small + roar)) +
            k.at(
              dragonX,
              floor,
              dragon(k, {
                cross: peace,
                open: Math.max(roar, 0.5 * chew),
                blow: small,
                joy: happy(0.27, 0.35) + happy(0.5, 0.7) + happy(0.8, 0.94),
                shut: k.beat(t, 0.4, 0.425),
                look: [-0.8, k.lerp(0.2, 0.9, envy) - 0.5 * small],
                reach: [
                  k.lerp(-84, (meet[0] - dragonX) / size, deal),
                  k.lerp(-86, (meet[1] - floor) / size, deal),
                ],
                nod:
                  track(k, t, [
                    [0, 9],
                    [0.04, 11],
                    [fires + 0.01, -5],
                    [ends, -5],
                    [idea, 0],
                    [stops, 0],
                    [0.93, -4],
                    [quarrel, -4],
                    [1, 9],
                  ]) +
                  1.5 * small * k.swing(t, 9),
                flap: 0.4 * k.swing(t, 2) + roar,
                fire: small > 0.02 ? k.at(-104, -158, flame(k, t, 76 * small, 46 * small)) : '',
              }),
              { scale: size }
            ) +
            k.at(
              knightX,
              floor,
              roosterKnight(k, {
                cross: 1 - k.hold(t, fires, fires + 0.01, quarrel, 0.985),
                soot,
                joy: happy(0.27, 0.35) + happy(0.62, 0.74) + happy(0.85, 0.94),
                shut: Math.max(roar, blinks),
                look: [0.8, 0.9 * envy - 0.7 * small],
                hold,
                turn: turn + 2 * small * k.swing(t, 12),
                load: meal,
                open: chew + (stunned ? 0.4 : 0),
                hand: [k.lerp(24, meet[0] - knightX, deal), k.lerp(-56, meet[1] - floor, deal)],
              })
            ) +
            (roar > 0.02
              ? k.at(268, 178, flame(k, t, 236 * roar, 158 * roar), { angle: -8, opacity: 0.93 })
              : '') +
            pieces.join('') +
            extra.join('') +
            (cob > 0 && cob < 1
              ? k.at(190 - 330 * cob, 150 - 60 * cob - 280 * cob * (1 - cob), corn(k, 1), {
                  angle: 10 - 300 * cob,
                })
              : '') +
            k.burst(meet[0], meet[1], 40, k.span(t, shakes + 0.035, shakes + 0.1), {
              count: 9,
              width: 7,
            }) +
            k.puff(92, 150, 46, k.span(t, ends - 0.01, ends + 0.1), {
              tone: '#8d86a3',
              opacity: 0.8,
            }) +
            k.puff(96, 296, 60, k.span(t, shakes, shakes + 0.1), { tone: '#5d5568', opacity: 0.7 })
        )
      );
    },
  },

  // One melon for two. The bear gets exactly half of it, and the mouse gets exactly half of it.
  'po połowie': {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('melon', ['#a5d977', '#4da65b', '#24764d']) +
        k.gradient('flesh', ['#ff8a80', '#f0484f', '#cf2f45']) +
        k.gradient('bearfur', ['#ffffff', '#f3f7fd', '#cddcf0']) +
        k.gradient('mousefur', ['#d9d0e6', '#b3a8c8', '#8a7ea6']);
      const [bearX, mouseX, middle, floor] = [122, 402, 260, 322];
      // A jump, a blow with the edge of the hand, and there are two halves. Both have a spoon.
      const [jumps, chops, back] = [0.1, 0.18, 0.27];
      const open = t > 0.93 ? 0 : k.ramp(t, chops + 0.02, 0.3);
      const apart = 48 * k.pop(t, chops + 0.02, 0.31);
      const rocks = 7 * k.shake(t, 0.28, 0.4, 2);
      const [eats, meal, rounds] = [0.44, 0.33, 4];
      const u = k.span(t, eats, eats + meal) * rounds;
      const bite = u >= rounds ? 1 : u % 1;
      const eaten = range(rounds).reduce(
        (sum, i) => sum + k.ramp(u, i + 0.38, i + 0.52) / rounds,
        0
      );
      const eating = t > eats && t < eats + meal;
      const load = eating ? k.hold(bite, 0.42, 0.5, 0.78, 0.84) : 0;
      const gape = eating ? k.hold(bite, 0.6, 0.7, 0.8, 0.86) : 0;
      const chew =
        (bite > 0.86 || bite < 0.34) && u > 0.5 && u < rounds ? Math.abs(k.swing(u, 4)) : 0;
      const full = eaten * (1 - k.ramp(t, 0.9, 0.98));

      // The rinds fly away to both sides, and the next melon falls from the sky.
      const throws = k.span(t, 0.85, 0.93);
      const halfAt = (side) => {
        const [x, y] = [middle + side * apart, floor - 70];
        return k.at(
          x + side * 350 * throws,
          y - 420 * throws * (1 - throws) + 40 * throws,
          melonHalf(k, { open, eaten }),
          { sx: -side, angle: side * (5 * open + 200 * throws) + rocks * side }
        );
      };
      const drop = k.span(t, 0.93, 0.965);
      const squash = k.beat(t, 0.958, 0.995) + 0.9 * k.beat(t, chops - 0.006, chops + 0.03);
      const whole = t < chops + 0.02 || t > 0.93;
      const melon = whole
        ? k.at(
            middle,
            t > 0.93 ? k.lerp(-90, floor - 70, drop * drop) : floor - 70,
            k.at(
              0,
              70,
              k.at(
                0,
                -70,
                k.at(0.7, 0, melonHalf(k, { open: 0 })) +
                  k.at(-0.7, 0, melonHalf(k, { open: 0 }), { sx: -1 }) +
                  (t >= chops && t < 0.5
                    ? k.line(
                        'M2-72L-7-46L7-20L-6 8L6 36L-1 72',
                        '#fff3d6',
                        7 * k.ramp(t, chops, chops + 0.012)
                      )
                    : '')
              ),
              { sx: 1 + 0.09 * squash, sy: 1 - 0.1 * squash }
            )
          )
        : '';
      // The left half stands before the bear, but its rind flies off behind him.
      const melonLeft = whole ? '' : halfAt(-1);

      // The mouse in the air: up in a high bow, down on the melon, back to its place.
      const [up, home] = [k.span(t, jumps, chops), k.span(t, chops, back)];
      const flies = t > jumps && t < back;
      const strike = [middle + 34, floor - 128];
      const [mx, my] = !flies
        ? [mouseX, floor]
        : t < chops
          ? [
              k.lerp(mouseX, strike[0], up),
              k.lerp(floor, strike[1], up ** 1.5) - 470 * up * (1 - up) * (1 - 0.35 * up),
            ]
          : [
              k.lerp(strike[0], mouseX, home),
              k.lerp(strike[1], floor, home) - 300 * home * (1 - home),
            ];
      const crouch =
        k.beat(t, jumps - 0.045, jumps + 0.005) + k.beat(t, back - 0.005, back + 0.035);
      const blow =
        t < chops ? k.ramp(up, 0.15, 0.6) - k.ramp(up, 0.86, 1) * 1.9 : -0.9 * (1 - home);

      // Both lift a spoon. The bear begins to eat, and the mouse throws its own into the other hand.
      const arms = k.pop(t, 0.29, 0.35);
      const cheer = 5 * k.swing(t, 14) * k.hold(t, 0.35, 0.37, 0.4, 0.42);
      const done = k.ramp(t, 0.78, 0.815);
      const spoons = Math.min(1.05, arms) * (1 - done);
      const [paws, idle] = [
        [-34, -74, -4],
        [-26, -36, 62],
      ];
      const bearSpoon = between(
        k,
        between(
          k,
          between(k, paws, [-88, -92 + cheer, -4], arms),
          scoop(k, bite, [22, -104, 92], [-38, -88, 30]),
          k.ramp(t, eats - 0.02, eats + 0.03)
        ),
        paws,
        done
      );
      const [throwing, caught] = [k.span(t, 0.422, 0.468), t > 0.468];
      const inMelon = [-48, -54, -62];
      const lifted = [44, -52 + cheer, 8];
      const thrown = between(k, lifted, [...inMelon.slice(0, 2), inMelon[2] - 360], throwing);
      thrown[1] -= 480 * throwing * (1 - throwing);
      const mouseSpoon = caught
        ? between(k, scoop(k, bite, inMelon, [-60, mouseHead(k, full) + 27, 62]), idle, done)
        : throwing > 0
          ? thrown
          : between(k, [26, -36, 8], lifted, arms);
      const mouseLeft = flies
        ? [k.lerp(-32, -30, blow), k.lerp(-44, -96, blow)]
        : caught
          ? mouseSpoon
          : between(k, between(k, [-26, -36], [-50, -58], arms), inMelon, throwing);
      const mouseRight = between(
        k,
        between(k, [26, -36], lifted, arms),
        [32, -36],
        k.ramp(t, 0.43, 0.46)
      );
      const glance = k.hold(t, 0.02, 0.035, 0.06, 0.08);
      const smile = k.hold(t, 0.33, 0.34, 0.43, 0.44) + k.hold(t, 0.79, 0.8, 0.86, 0.87);
      return (
        k.backdrop('butter') +
        paints +
        smaller(
          k,
          0.955,
          (throws > 0 ? melonLeft : '') +
            k.at(
              bearX,
              floor,
              polarBear(k, {
                look: [
                  k.lerp(0.75, 0.9, glance),
                  t < jumps ? 0.7 - 0.5 * glance : flies ? -0.2 : eating ? 0.6 : 0.2,
                ],
                joy: smile > 0.5 ? 1 : 0,
                shut: k.beat(t, chops - 0.005, chops + 0.03) + k.beat(t, 0.6, 0.62),
                chew,
                gape,
                left: bearSpoon,
                right: [k.lerp(58, 72, open), k.lerp(-84, -126, k.hold(t, 0.25, 0.32, 0.82, 0.88))],
                held:
                  spoons > 0.02
                    ? k.at(bearSpoon[0], bearSpoon[1], k.at(0, 12, spoon(k, load)), {
                        angle: bearSpoon[2],
                        scale: spoons,
                      })
                    : '',
              }),
              { scale: 0.92 }
            ) +
            (whole
              ? k.shadow(middle, floor, 62, t > 0.93 ? drop : 1)
              : k.shadow(middle - apart - 14, floor, 56, 1 - throws) +
                k.shadow(middle + apart + 14, floor, 56, 1 - throws)) +
            (whole ? melon : (throws > 0 ? '' : melonLeft) + halfAt(1)) +
            k.burst(middle, floor - 132, 66, k.span(t, chops, chops + 0.07), {
              count: 9,
              tone: 'coral',
              width: 9,
              from: -0.3,
              to: 0.3,
            }) +
            k.shadow(mx, floor, 36 + 30 * full, 1 - 0.004 * (floor - my)) +
            k.at(
              mx,
              my,
              karateMouse(k, {
                look: [-0.8, t < jumps ? -0.5 * glance : flies ? 0.6 : 0.1],
                joy: smile > 0.5 ? 1 : 0,
                shut: k.beat(t, 0.52, 0.54),
                cross: k.hold(t, 0.06, 0.09, back - 0.01, back),
                full,
                chew,
                gape: Math.max(gape, flies && t < chops + 0.02 ? 1 : 0),
                tail: k.swing(t, 5),
                left: mouseLeft,
                right: mouseRight,
                held:
                  spoons > 0.02
                    ? k.at(
                        mouseSpoon[0],
                        mouseSpoon[1],
                        k.at(0, k.lerp(34, 54, throwing), spoon(k, load)),
                        { angle: mouseSpoon[2], scale: spoons }
                      )
                    : '',
              }),
              {
                scale: 1.08,
                sx: 1 + 0.1 * crouch,
                sy: 1 - 0.14 * crouch,
                angle: flies
                  ? t < chops
                    ? -20 * k.beat(up, 0, 1)
                    : 24 * (1 - home) * home * 4
                  : 0,
              }
            )
        )
      );
    },
  },

  // This coin belongs to the purse. But as long as somebody lives in the flat, it is locked up in a house, and
  // only when the key comes back may it go home.
  kaucja: {
    ms: 6500,
    still: 0.3,
    draw(t, k) {
      const paints =
        k.gradient('coinface', ['#fff0a8', '#fbd35c', '#eeb03a']) +
        k.gradient('pursetone', ['#9be6d6', '#4fbfb1', '#2b8f92']);
      const [x, floor, bag] = [158, 302, [392, 316]];
      const [leaves, lands, shuts, locks, unlocks, lifts, off, back] = [
        0.02, 0.1, 0.155, 0.19, 0.765, 0.785, 0.81, 0.9,
      ];
      // The lid falls, bounces once and lies.
      const open =
        t < lands
          ? 1
          : Math.abs(1 - k.pop(t, lands + 0.005, shuts + 0.02)) + k.pop(t, lifts, lifts + 0.05);
      const closed = k.ramp(t, locks - 0.03, locks) * (1 - k.ramp(t, unlocks, unlocks + 0.015));
      const jolt =
        k.shake(t, shuts - 0.015, shuts + 0.06, 3) + 0.5 * k.shake(t, unlocks, unlocks + 0.05, 2);
      const waits = k.hold(t, 0.185, 0.225, 0.78, 0.8);
      const night = k.hold(t, 0.37, 0.46, 0.62, 0.7);
      const sleeps = k.hold(t, 0.45, 0.48, 0.655, 0.685);
      const sigh = k.beat(t, 0.315, 0.37);
      const gasp = k.hold(t, shuts - 0.005, shuts + 0.005, 0.2, 0.215);

      // The coin leaves the purse, and it flies back as soon as it can.
      const [into, away] = [k.span(t, leaves, lands), k.span(t, off, back)];
      const caged = t >= lands && t <= off;
      const cosy = t <= leaves || t >= back;
      const [cell, nest] = [
        [x, floor - 62],
        [bag[0], bag[1] - 92],
      ];
      const place = caged
        ? cell
        : cosy
          ? nest
          : t < lands
            ? onCurve(into, nest, [300, -90], cell)
            : onCurve(away * (0.4 + 0.6 * away), cell, [262, -120], nest);
      const near = caged ? 0 : cosy ? 1 : t < lands ? 1 - into : away;
      const flaps = caged || cosy ? 0 : k.swing(t, 26);
      const wingAt = (side) =>
        k.at(side * 40, 6, wing(k), {
          sx: side * (caged ? 0.5 : cosy ? 0.42 : 1),
          sy: caged ? 0.62 : cosy ? 0.6 : 1,
          angle: side * (caged ? 34 : cosy ? -30 : -14 - 30 * flaps),
        });
      const happy = 1 - k.ramp(t, shuts - 0.02, shuts) + k.ramp(t, lifts, lifts + 0.015);
      const together = k.hold(t, back + 0.01, back + 0.02, 0.985, 0.995);
      const money = (dx = 0, dy = 0) =>
        k.at(
          place[0] - dx,
          place[1] - dy - 3 * sigh + (caged ? 5 * k.shake(t, lands, lands + 0.08, 2) : 0),
          both(wingAt) +
            coin(k, {
              look:
                happy > 0.5
                  ? [cosy ? -0.2 : 0.3, cosy ? 0.7 : -0.3]
                  : [k.lerp(0.9, 0.3, sigh), k.lerp(0.35, 0.8, sigh)],
              sad: waits * (1 - 0.6 * sleeps),
              glad: happy,
              joy: together,
              gasp,
              wide: 1 + 0.12 * gasp - 0.2 * sigh,
              shut: sleeps + k.beat(t, 0.245, 0.262),
            }),
          {
            scale: k.lerp(0.98, 0.68, near),
            sy: 1 - 0.035 * sigh,
            angle: caged
              ? 0
              : cosy
                ? 4 * k.swing(t, 8) * together
                : t < lands
                  ? -16 * Math.sin(Math.PI * into)
                  : 14 * Math.sin(Math.PI * away),
          }
        );
      // It holds on to the bars like somebody in prison.
      const grip = both((side) =>
        range(3)
          .map((i) =>
            k.at(
              side * 70,
              -78 + 11 * i,
              k.solid(k.pill(0, 0, 19, 11, 5.5), '#ffffff', 2.5, '#9fb4dd'),
              { angle: side * 8 }
            )
          )
          .join('')
      );

      // The purse comes to the bars and waits there. When its coin is back, it dances.
      const visits = k.hold(t, 0.2, 0.25, 0.79, 0.83);
      const hop =
        9 * Math.abs(Math.sin(2 * Math.PI * k.span(t, 0.2, 0.25))) +
        8 * Math.abs(Math.sin(3 * Math.PI * k.span(t, back + 0.012, 0.985))) +
        6 * Math.abs(Math.sin(2 * Math.PI * k.span(t, 0.72, 0.785)));
      const catches = k.beat(t, back - 0.006, back + 0.03);
      const bagX = bag[0] - 26 * visits;
      const worry = k.hold(t, shuts, shuts + 0.02, lifts, lifts + 0.015);
      const opened = 1 - 0.55 * k.hold(t, 0.4, 0.46, 0.68, 0.74);
      const bars = [x + 96 - bagX, floor - 66 - bag[1]];
      const hands = [
        [
          k.lerp(
            k.lerp(-62, bars[0], visits),
            -70,
            k.ramp(t, off, off + 0.03) * (1 - k.ramp(t, back, back + 0.03))
          ),
          k.lerp(
            k.lerp(-20, bars[1], visits),
            -96,
            k.ramp(t, off, off + 0.03) * (1 - k.ramp(t, back, back + 0.03))
          ),
        ],
        [
          k.lerp(62, 72, k.ramp(t, off, off + 0.03) * (1 - k.ramp(t, back, back + 0.03))),
          k.lerp(
            k.lerp(-20, -34, visits * (1 - sleeps)),
            -96,
            k.ramp(t, off, off + 0.03) * (1 - k.ramp(t, back, back + 0.03))
          ),
        ],
      ];
      const owner = k.at(
        bagX,
        bag[1] - hop,
        purse(k, {
          open: opened,
          inside: cosy ? money(bagX, bag[1]) : '',
          look:
            t < shuts || (t > lifts && t < back)
              ? [
                  Math.max(-1, Math.min(1, (place[0] - bagX) / 120)),
                  Math.max(-1, Math.min(1, (place[1] - 270) / 90)),
                ]
              : cosy
                ? [0, -0.9]
                : [-0.9, -0.15],
          sad: worry * (1 - 0.6 * sleeps),
          glad: t < shuts - 0.02 || t > lifts ? 1 : 0,
          joy: together,
          shut: sleeps + k.beat(t, 0.27, 0.29),
          hands,
        }),
        { sx: 1 + 0.06 * catches, sy: 1 - 0.09 * catches - 0.012 * k.swing(t, 4) }
      );

      const works = k.hold(t, 0.665, 0.725, 0.785, 0.83);
      const twist = 84 * k.hold(t, 0.735, 0.76, 0.79, 0.81);
      const lock = [x + 99, floor - 96];
      const keyX = lock[0] + 78 + 260 * (1 - works);
      const drops = k.span(t, unlocks + 0.02, unlocks + 0.12);
      return (
        k.backdrop('lilac', { to: 'night', by: 0.86 * night }) +
        paints +
        (night > 0.05
          ? k.at(
              k.lerp(316, 352, k.span(t, 0.37, 0.7)),
              k.lerp(70, 54, k.beat(t, 0.37, 0.7)),
              k.moon(0, 0, 22),
              { opacity: night }
            )
          : '') +
        k.shadow(x, floor + 14, 128) +
        k.at(
          x,
          floor,
          cageBack(k) +
            (caged ? money(x, floor) : '') +
            cageFront(k, waits) +
            (waits > 0.5 ? grip : ''),
          { angle: 1.2 * jolt }
        ) +
        k.at(x, floor, cageLid(k, open), { angle: 1.2 * jolt }) +
        (sleeps > 0.05
          ? k.at(
              0,
              0,
              k.zzz(x + 34, floor - 118, 4 * t, { size: 18, tone: '#c9d4ff' }) +
                k.zzz(bagX + 34, floor - 78, 4 * t + 0.17, { size: 15, tone: '#c9d4ff' }),
              { opacity: sleeps }
            )
          : '') +
        (t > 0.115 && t < unlocks + 0.02
          ? k.at(
              lock[0],
              k.lerp(lock[1] - 30, lock[1], k.ramp(t, locks - 0.04, locks - 0.01)),
              padlock(k, 1 - closed),
              {
                angle: 5 * k.shake(t, locks, locks + 0.08, 2) + 6 * k.shake(t, 0.725, 0.75, 1),
                scale: 1.12 * k.pop(t, 0.115, 0.165),
              }
            )
          : drops > 0 && drops < 1
            ? k.at(
                lock[0] + 40 * drops,
                lock[1] + 230 * drops * drops - 60 * drops,
                padlock(k, 1),
                { angle: 90 * drops, scale: 1.12 }
              )
            : '') +
        k.burst(lock[0], lock[1], 40, k.span(t, locks, locks + 0.07), { count: 9, width: 7 }) +
        k.burst(lock[0], lock[1], 40, k.span(t, unlocks, unlocks + 0.07), { count: 9, width: 7 }) +
        (works > 0.01
          ? k.at(keyX + 6, lock[1] + 18, houseTag(k), { angle: 8 * k.swing(t, 9) }) +
            k.at(keyX, lock[1] + 8, latchkey(k), {
              angle: 90,
              sx: Math.max(0.24, Math.cos((twist * Math.PI) / 180)),
            }) +
            k.hand(keyX + 6, lock[1] + 8, 92, { pose: 'grab', whose: 'rudek', angle: -90 })
          : '') +
        owner +
        (caged || cosy ? '' : money()) +
        [
          [0.903, 340, 176, 13],
          [0.917, 446, 186, 10],
          [0.929, 392, 150, 11],
        ]
          .map(([from, hx, hy, r]) => {
            const u = k.span(t, from, from + 0.07);
            return u > 0 && u < 1
              ? k.at(hx, hy - 44 * u, k.heart(0, 0, r), {
                  scale: k.pop(u, 0, 0.3),
                  opacity: 1 - k.ramp(u, 0.7, 1),
                })
              : '';
          })
          .join('')
      );
    },
  },

  // A puppy brings a bone back to where it belongs. The dinosaur in the museum is whole again, and because it
  // was so nice, it throws the bone once more.
  oddać: {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('bone', ['#fffdf4', '#f8ebcd', '#ddbd88']) +
        k.gradient('hall', ['#a6e0d6', '#4fb0ad', '#2f8790'], 'x2=".7" y2="1"') +
        k.gradient('tiles', ['#2f7f88', '#1f5f6e'], 'x2="0" y2="1"') +
        k.gradient('fur', ['#ffffff', '#fff8ee', '#ead5c4']) +
        k.gradient('patchy', ['#ffd98a', '#f5b24a', '#d98a2b']);
      const [comes, offers, gives, clicks, winks, throws, turns, gone] = [
        0.115, 0.15, 0.46, 0.525, 0.765, 0.805, 0.85, 0.975,
      ];
      const whole = t >= clicks && t < throws;
      const stands = whole ? k.pop(t, clicks, clicks + 0.07) : 0;
      const kick = k.shake(t, throws, throws + 0.1, 2);
      const glad = k.hold(t, clicks + 0.02, clicks + 0.03, winks, winks + 0.01);
      const laugh = glad * (0.55 + 0.45 * k.swing(t, 14));
      const hopes = k.hold(t, offers, offers + 0.05, gives + 0.03, clicks);
      const nuzzle = k.hold(t, 0.61, 0.66, 0.735, 0.765);

      // The puppy: comes hopping, holds out the bone, dances, looks after the bone and runs.
      const [size, floor] = [0.93, 324];
      const steps = (from, to, count) => {
        const u = k.span(t, from, to);
        return u > 0 && u < 1 ? Math.abs(Math.sin(Math.PI * count * u)) : 0;
      };
      const runs = k.span(t, turns, gone);
      const x =
        runs > 0 ? k.lerp(94, -130, runs ** 1.2) : k.lerp(-104, 94, k.ramp(t, -0.01, comes));
      const hop =
        13 * steps(0.005, comes, 4) +
        20 * steps(clicks + 0.02, 0.605, 2) +
        17 * steps(turns, gone, 5);
      const here = t < gone;
      const offer = k.ramp(t, comes, offers + 0.02) * (1 - k.ramp(t, gives + 0.03, clicks));
      const cheer = k.hold(t, clicks, clicks + 0.02, 0.605, 0.63);
      const paws = (dx, dy, up) => [
        k.lerp(k.lerp(38 + dx, 66 + dx, offer), 48 + dx, cheer),
        k.lerp(k.lerp(-46 + dy, -64 + dy, offer), up, cheer),
      ];
      const [far, near] = [paws(-4, -4, -100), paws(16, 3, -84)];
      const seen = [k.span(t, throws, turns), t > throws];

      // Where the bone is: in its paws, in the air, in the leg, and in the air again.
      const long = Math.hypot(ankle[0] - knee[0], ankle[1] - knee[1]);
      const loose = (bx, by, angle) =>
        k.at(bx, by, k.at(0, -long / 2, k.solid(boneWay(k, long, 20), 'bone', [3, 3], boneShade)), {
          angle,
        });
      const home = [
        (knee[0] + ankle[0]) / 2,
        (knee[1] + ankle[1]) / 2,
        (Math.atan2(knee[0] - ankle[0], ankle[1] - knee[1]) * 180) / Math.PI,
      ];
      const grip = [(far[0] + near[0]) / 2 + 3, (far[1] + near[1]) / 2 - 13];
      const flies = k.ramp(t, gives, clicks);
      const [px, py] = [x + size * grip[0], floor - hop + size * grip[1]];
      const away = k.span(t, throws, throws + 0.075);
      const flying =
        t >= gives && t < clicks
          ? loose(
              k.lerp(px, home[0], flies),
              k.lerp(py, home[1], flies) - 130 * flies * (1 - flies),
              k.lerp(84, 360 + home[2], flies)
            )
          : away > 0 && away < 1
            ? loose(
                home[0] - 120 * away,
                home[1] - 330 * (1 - (1 - away) ** 1.5),
                home[2] - 420 * away
              )
            : '';
      const animal = k.at(
        410,
        300,
        k.at(
          -410,
          -300,
          skeleton(k, {
            wag: glad * k.swing(t, 12) + 0.25 * k.swing(t, 2),
            wave: Math.max(glad, 0.8 * hopes) * k.swing(t, 16) + 0.5 * k.swing(t, 4) * (1 - glad),
            head: k.at(
              262 - 6 * nuzzle,
              122 + 8 * nuzzle,
              skull(k, {
                look:
                  t < clicks
                    ? [-0.7, 0.8]
                    : t < throws
                      ? [-0.6, 0.6]
                      : [-1, k.lerp(-0.6, 0.5, k.ramp(t, throws, gone))],
                open: Math.max(
                  laugh * (1 - nuzzle),
                  0.34 * hopes,
                  0.6 * k.hold(t, throws, throws + 0.01, 0.92, 0.98),
                  0.12
                ),
                sad: 0.5 * (1 - k.hold(t, offers, offers + 0.04, 0.92, 0.99)),
                joy: glad > 0.5 ? 1 : 0,
                shut: k.beat(t, 0.06, 0.09) * 0,
                wide: 1 + 0.12 * hopes,
              }),
              {
                angle:
                  -9 +
                  3 * stands +
                  2.5 * glad * k.swing(t, 7) * (1 - nuzzle) +
                  1.5 * k.swing(t, 2) -
                  5 * nuzzle,
              }
            ),
          }) + (whole ? loose(...home) : '')
        ),
        { angle: -3.5 + 4.5 * stands - 4 * kick + 0.7 * k.swing(t, 2) * (1 - glad) }
      );
      const dog = here
        ? k.at(
            x,
            floor - hop,
            puppy(k, {
              look: seen[1]
                ? [k.lerp(0.9, 0.2, seen[0]), -0.8]
                : t < gives
                  ? [0.8, -0.6]
                  : [0.9, k.lerp(0.4, -0.5, k.ramp(t, gives, 0.56))],
              joy: Math.max(glad, 0) > 0.5 || (runs > 0.05 ? 1 : 0) ? 1 : 0,
              shut: k.beat(t, 0.29, 0.315),
              wide: 1 + 0.15 * (seen[1] ? 1 : 0),
              grin: Math.max(0.75, cheer),
              far,
              near,
              held: t < gives ? k.at(...grip, loose(0, 0, 84)) : '',
              step: hop > 0.5 ? k.swing(t, 16) : 0,
              wag: k.swing(t, 18),
              ears: 0.25 * hopes + 0.8 * cheer + (seen[1] ? 0.8 : 0),
              nod: -7 * offer - 10 * (seen[1] && !runs ? 1 - 2 * seen[0] : 0) - 6 * nuzzle,
            }),
            {
              scale: size,
              sx: runs > 0 ? -1 : 1,
              angle: runs > 0 ? -8 : 3 * steps(0.005, comes, 4),
            }
          )
        : '';

      const gap = whole ? 0 : 0.65 + 0.35 * k.swing(t, 6);
      const toes = (fx) =>
        k.at(
          fx,
          0,
          k.solid('M0 286C16 282 30 291 28 301H-32C-32 292-18 290 0 286Z', 'bone', 4, boneShade)
        );
      const lane = k.hold(t, offers + 0.045, offers + 0.115, gives + 0.01, gives + 0.04);
      const hearts = [
        [0.64, 118, 128, 13],
        [0.69, 84, 120, 9],
      ].map(([from, hx, hy, hr]) => {
        const u = k.span(t, from, from + 0.15);
        return u > 0 && u < 1
          ? k.at(hx - 8 * Math.sin(5 * u), hy - 52 * u, k.heart(0, 0, hr), {
              scale: k.pop(u, 0, 0.3),
              opacity: 1 - k.ramp(u, 0.7, 1),
            })
          : '';
      });
      return (
        k.backdrop('mint') +
        paints +
        k.path('M0 0H480V360H0Z', 'hall') +
        k.path(k.disc(330, 176, 172), '#ffffff', 0.13) +
        k.path(k.disc(330, 176, 124), '#ffffff', 0.13) +
        k.oval(90, 10, 300, 230, 'glow', 0.4) +
        k.path('M0 296Q240 276 480 296V360H0Z', 'tiles') +
        k.shadow(358, 338, 120, 0.8) +
        k.solid(k.pill(358, 318, 204, 36, 9), 'wine', 6) +
        k.line('M268 309H322', '#e39a8c', 4.5, 0.7) +
        k.solid(k.pill(362, 320, 58, 20, 5), 'gold', 2.5) +
        k.at(351, 319, k.path(boneWay(k, 22, 9), '#a8651a', 0.85), { angle: -90 }) +
        toes(420) +
        toes(322) +
        animal +
        // A dashed line shows what is not there.
        (whole
          ? ''
          : k.at(
              knee[0],
              knee[1],
              `<path d="${boneWay(k, long, 20)}" fill="#ffffff" fill-opacity="${k.n(0.16 * gap)}" stroke="#ffffff" stroke-width="3" stroke-dasharray="6.5 6" stroke-linecap="round" stroke-opacity="${k.n(0.55 + 0.45 * gap)}"/>`,
              { angle: home[2] }
            )) +
        (here ? k.shadow(x, floor, 46, 1 - hop / 60) : '') +
        (lane > 0.01
          ? k.at(
              0,
              0,
              k.arrow(206, 240, 306, 262, {
                bend: 22,
                tone: '#ffd95c',
                width: 12,
                grow: k.ramp(t, offers + 0.045, offers + 0.115),
              }),
              {
                opacity: t > gives ? lane : 1,
              }
            )
          : '') +
        k.burst(home[0], home[1], 40, k.span(t, clicks - 0.005, clicks + 0.08), {
          count: 10,
          width: 7,
        }) +
        dog +
        flying +
        k.burst(knee[0], knee[1], 26, k.span(t, throws, throws + 0.06), { count: 8, width: 6 }) +
        hearts.join('') +
        k.motion(x + 74, floor - 70, 36, {
          angle: 180,
          opacity: 0.8 * k.hold(runs, 0.02, 0.12, 0.8, 1),
        })
      );
    },
  },

  // Some people walk their dog. This gentleman owns a house, and nothing can hurry him.
  właściciel: {
    ms: 6500,
    still: 0.1,
    draw(t, k) {
      const [size, floor, big] = [226, 315, 1];
      // It sees something, runs, and pulls him over the ground. One tug, and it is a good house again.
      const [sees, runs, tight, tug, bumps, sits] = [0.2, 0.25, 0.36, 0.47, 0.525, 0.7];
      const catX = track(k, t, [
        [runs + 0.045, 112],
        [tight + 0.04, 138],
        [bumps - 0.004, 138],
        [bumps + 0.05, 112],
      ]);
      const houseX = track(k, t, [
        [runs, 342],
        [tight, 363],
        [tight + 0.03, 366],
        [tug + 0.01, 366],
        [bumps, 296],
        [bumps + 0.05, 274],
        [0.61, 274],
        [sits, 342],
      ]);
      const pull = k.hold(t, runs + 0.04, tight - 0.02, tug - 0.01, tug + 0.02);
      const yank = k.beat(t, tug - 0.02, tug + 0.05);
      const flight = k.span(t, tug + 0.01, bumps);
      const hop =
        34 * Math.sin(Math.PI * flight) +
        13 * Math.abs(Math.sin(3 * Math.PI * k.span(t, 0.61, sits)));
      const gallop = k.hold(t, runs - 0.01, runs + 0.02, tug - 0.02, tug);
      const squash =
        0.8 * k.beat(t, runs - 0.035, runs + 0.01) +
        k.beat(t, bumps - 0.005, bumps + 0.04) +
        0.6 * k.beat(t, sits - 0.005, sits + 0.03);
      const shy = k.hold(t, bumps, bumps + 0.03, 0.72, 0.78);
      const pants = (t > 0.8 || t < sees ? 1 : 0) * (0.5 + 0.5 * k.swing(t, 20));
      const excited = k.hold(t, sees, sees + 0.02, tug, tug + 0.01);
      const lean = -13 * pull + 7 * yank - 6 * k.beat(t, bumps - 0.004, bumps + 0.06);
      const rattle =
        k.hold(t, 0.76, 0.78, 0.84, 0.9) * k.swing(t, 30) +
        0.35 * k.swing(t, 3) +
        pull * k.swing(t, 14);
      const look = [
        track(k, t, [
          [0.14, -0.9],
          [sees, 0.9],
          [tug, 0.9],
          [tug + 0.03, -0.9],
          [0.56, -0.7],
          [0.6, 0.6],
          [0.66, 0.6],
          [sits, -0.9],
        ]),
        track(k, t, [
          [0.14, -0.7],
          [sees, -0.1],
          [tug, -0.1],
          [0.56, 0.6],
          [0.72, 0.6],
          [0.78, -0.7],
        ]),
      ];

      // The leash hangs, or it is as straight as a string.
      const rad = (lean * Math.PI) / 180;
      const paw = (dx, dy) => [
        catX + dx * Math.cos(rad) - dy * Math.sin(rad),
        floor + dx * Math.sin(rad) + dy * Math.cos(rad),
      ];
      const [px, py] = paw(38, -55);
      const [kx, ky] = paw(-31, -52);
      const [cx, cy] = [houseX - 66 * big, floor - hop - 29 * big - 7 * gallop];
      const far = Math.hypot(cx - px, cy - py);
      const slack = 0.62 * Math.sqrt(Math.max(0, 138 ** 2 - far ** 2));
      const low = Math.min(floor - 3, (py + cy) / 2 + slack);
      const leash = k.d`M${px} ${py}Q${(px + cx) / 2} ${2 * low - (py + cy) / 2} ${cx} ${cy}`;
      const dust = (at, x, r) => k.puff(x, floor - 4, r, k.span(t, at, at + 0.09));
      const smoke = range(3).map((i) => {
        const u = (3 * t + i / 3) % 1;
        return k.puff(
          houseX + 48 * big + 16 * u,
          floor - hop - 216 * big - 46 * u,
          9 + 9 * u,
          0.15 + 0.85 * u,
          { opacity: 0.75 }
        );
      });
      return (
        k.backdrop('mint', { to: 'sky', by: 0.55 }) +
        smoke.join('') +
        dust(runs, 300, 24) +
        dust(runs + 0.05, 322, 26) +
        dust(runs + 0.1, 304, 24) +
        dust(runs + 0.15, 326, 24) +
        dust(bumps, houseX + 60, 26) +
        k.shadow(houseX, floor, 100, 1 - hop / 70) +
        k.at(
          houseX,
          floor - hop,
          houseDog(k, {
            look,
            blind: 0.32 * shy + k.beat(t, 0.9, 0.93) + k.beat(t, 0.04, 0.07),
            ears:
              0.85 * Math.sin(Math.PI * flight) +
              excited * (0.27 + 0.25 * k.swing(t, 13)) -
              0.7 * shy,
            tongue: k.lerp(0.62 + 0.3 * pants, 0.95, excited) * (1 - 0.9 * shy) + 0.05,
            lift:
              7 * Math.max(0, k.shake(t, bumps, bumps + 0.08, 2)) +
              6 * gallop * Math.max(0, k.swing(t, 13)),
            run: gallop,
            steps: 13 * t,
            wag: (t > 0.78 || t < sees ? 1 : 0.35) * k.swing(t, 14),
            shy,
          }),
          {
            scale: big,
            sx: 1 + 0.06 * squash,
            sy: 1 - 0.08 * squash + 0.03 * gallop * k.swing(t, 26),
            angle: 3 * gallop * k.swing(t, 13) - 5 * yank,
          }
        ) +
        k.actor('rudek', 'rest', t, {
          x: catX,
          y: floor,
          height: size,
          lean,
          gaze: { x: 0.9, y: k.lerp(0.4, 0, pull) },
        }) +
        k.at(kx, ky, keyRing(k, rattle), { scale: 0.96 }) +
        catFist(k, kx, ky - 1, 4 + lean) +
        k.line(leash, '#24508f', 6.5) +
        k.at(-0.8, -1, k.line(leash, '#7fb0ee', 2.2)) +
        k.line(k.disc(px, py + 3, 9), '#24508f', 5) +
        catFist(k, px + 1, py - 3, -6 + lean) +
        k.burst(kx, ky + 30, 44, k.span(t, 0.775, 0.86), {
          count: 7,
          width: 6,
          from: 0.3,
          to: 0.92,
        }) +
        dust(tight - 0.04, 124, 22) +
        dust(tight, 140, 22)
      );
    },
  },

  // Somebody lives in this apple, and it is not the apple. It looks askance at its lodger. But when a paw comes
  // to take the whole house away, he can make very clear that it is taken.
  lokator: {
    ms: 6500,
    still: 0.09,
    draw(t, k) {
      const paints =
        k.gradient('applered', ['#ff8d6c', '#e5453f', '#b52a3c']) +
        k.gradient('wormskin', ['#e6f7a4', '#b9df66', '#8cc04a']) +
        k.gradient('flesh', ['#fff6d2', '#ffe7a6', '#f7c877']) +
        k.halo('sunny', '#ffc95c', 0.6);
      const [takes, lifts, scolds, returns, goes] = [0.23, 0.25, 0.37, 0.52, 0.6];
      const high = k.hold(t, lifts, lifts + 0.07, returns, returns + 0.06);
      const land = k.shake(t, returns + 0.055, returns + 0.13, 2);
      const fear = k.hold(t, scolds, scolds + 0.03, returns, returns + 0.05) * k.swing(t, 40);
      const up =
        (0.3 * k.pop(t, 0.315, scolds) + 0.7 * k.ramp(t, 0.315, 0.355)) *
        (1 - k.ramp(t, returns + 0.02, returns + 0.1));
      const rage = k.hold(t, 0.315, 0.335, returns + 0.02, returns + 0.05);
      const shock = k.hold(t, lifts + 0.005, lifts + 0.02, 0.32, 0.34);
      const grumpy = k.hold(t, returns, returns + 0.03, 0.665, 0.69);
      const breath = k.swing(t, 3);
      const sip = k.hold(t, 0.8, 0.83, 0.89, 0.92);
      const shout = rage * (0.55 + 0.45 * k.swing(t, 22));
      const [x, y] = [194 + 2 * fear, 202 - 28 * high + 5 * Math.max(0, land)];
      // The window is in the right cheek of the apple. All of the worm is measured from the middle of its sill.
      const [wx, wy, ws] = [56, 34, 0.86];

      const head = [
        k.lerp(0, 34, up),
        k.lerp(-62 + 1.2 * breath + 5 * shock, -138, up) + 3 * shout,
      ];
      const fist =
        up > 0.25 ? [head[0] + 48 + 9 * k.swing(t, 22), head[1] + 20 - 12 * k.swing(t, 22)] : null;
      const cup = [k.lerp(34, 13, sip), k.lerp(-16, -45, sip) + 0.8 * breath];
      // It looks at the paw, at the ground far below, after the paw, at the apple, or simply at its street.
      const chat = k.hold(t, 0.7, 0.72, 0.785, 0.8);
      const look =
        up > 0.2
          ? [-0.9, 0.1]
          : shock > 0.1
            ? [0.1, 0.9]
            : grumpy > 0.3
              ? [-0.4, -0.9]
              : [k.lerp(0.35, -0.9, chat), 0.1 - 0.3 * sip];
      const sill = k.at(
        wx,
        wy,
        k.clip(
          'M-320-500H320V2H-320Z',
          worm(k, {
            head,
            look,
            cross: Math.max(rage, 0.8 * grumpy),
            wide: 1 + 0.14 * shock,
            shut: k.beat(t, 0.12, 0.145),
            joy: sip > 0.6 || chat > 0.6 ? 1 : 0,
            gape: Math.max(shout, 0.6 * shock),
            sip,
            fist,
            turn: -5 * up + 2 * breath * (1 - up) - 4 * shout,
          })
        ) +
          k.at(0, 4, pillow(k)) +
          (up < 0.25 ? restingArm(k, [-30, -20], [k.lerp(-24, -38, shock), -4]) : '') +
          k.at(cup[0], cup[1], k.at(0, 0, mug(k), { sx: -1 }), {
            angle: 10 * shock * k.swing(t, 24) + 12 * sip,
          }) +
          (up < 0.25 ? restingArm(k, [32, -20], [cup[0] + 9, cup[1] + 6]) : ''),
        { scale: ws }
      );
      const spill = k.span(t, lifts + 0.01, lifts + 0.1);
      const drops =
        spill > 0 && spill < 1
          ? [
              [26, 60],
              [12, 74],
              [-8, 56],
            ]
              .map(([to, h]) =>
                k.oval(
                  x + 92 + to * spill,
                  y + 6 - h * spill * 2 + 190 * spill * spill,
                  4,
                  5,
                  '#6b3820'
                )
              )
              .join('')
          : '';

      // A worm has many feet, and so it has many socks.
      const pole = [446, 152];
      const hook = [x + 122, y - 142];
      const mid = [(pole[0] + hook[0]) / 2, (pole[1] + hook[1]) / 2 + 24 + 5 * land];
      const onLine = (u) =>
        [0, 1].map((i) => (1 - u) ** 2 * hook[i] + 2 * u * (1 - u) * mid[i] + u * u * pole[i]);
      const laundry =
        k.solid(k.pill(446, 236, 9, 176, 4), 'wood', 3) +
        k.solid(k.disc(446, 150, 8), 'gold', 2.5) +
        k.line(
          k.d`M${hook[0]} ${hook[1]}Q${mid[0]} ${mid[1]} ${pole[0]} ${pole[1]}`,
          '#8a7a5a',
          3
        ) +
        ['coral', 'sky', 'coral', 'plum']
          .map((tone, i) => {
            const [sx, sy] = onLine(0.26 + 0.17 * i);
            return k.at(sx, sy - 1, babySock(k, tone), {
              angle: 7 * k.swing(t, 2, 0.13 * i) + 12 * land - 14 * high * (1 - high),
            });
          })
          .join('');

      const comes = k.hold(t, 0.13, takes - 0.01, goes, goes + 0.08);
      const paw = k.hand(
        x - 6,
        y - 132 - 170 * (1 - comes) + 6 * k.beat(t, takes - 0.03, lifts),
        96,
        {
          pose: 'grab',
          whose: 'dzejson',
          angle: 180,
        }
      );
      const dust = k.span(t, returns + 0.055, returns + 0.13);
      const scared = k.hold(t, takes - 0.03, takes, returns + 0.05, returns + 0.09);
      const thanks = k.hold(t, returns + 0.05, returns + 0.09, 0.93, 0.98);
      const hostLook = [
        track(k, t, [
          [0.02, 0.95],
          [0.13, 0.95],
          [0.17, 0.4],
          [takes, 0.4],
          [lifts + 0.03, 0],
          [scolds, 0.9],
          [returns, 0.9],
          [goes, 0.1],
          [goes + 0.08, 0.1],
          [0.7, 0.95],
        ]),
        track(k, t, [
          [0.02, 0.15],
          [0.13, 0.15],
          [0.17, -0.9],
          [takes, -0.9],
          [lifts + 0.03, 0.9],
          [scolds, -0.4],
          [returns, -0.4],
          [goes, -0.8],
          [goes + 0.08, -0.8],
          [0.7, 0.1],
          [1, 0.15],
        ]),
      ];
      const heart = k.span(t, 0.7, 0.86);
      return (
        k.backdrop('butter', { to: 'mint', by: 0.55 }) +
        paints +
        k.shadow(194, 319, 118, 1 - 0.55 * high) +
        k.shadow(446, 324, 22, 0.8) +
        laundry +
        k.at(
          x,
          y,
          appleHouse(k) +
            k.at(60, 114, littleDoor(k), { scale: 0.6 }) +
            k.at(6, 80, namePlate(k)) +
            k.at(
              -4,
              0,
              hostFace(k, {
                look: hostLook,
                sour: Math.max(0, 1 - scared - thanks),
                fear: scared,
                glad: thanks,
                joy: k.hold(t, 0.72, 0.73, 0.83, 0.84),
                shut: k.beat(t, 0.055, 0.08) + k.beat(t, 0.66, 0.685),
              })
            ) +
            k.window(wx, wy - 40, 76, 74, {
              open: 1,
              shutters: 'leaf',
              inside:
                k.path('M-60-60H60V60H-60Z', 'flesh') +
                k.path('M-60-60H60V-30Q0-18-60-30Z', '#e0a052', 0.35),
            }) +
            sill,
          {
            sy: 1 - 0.03 * k.beat(t, returns + 0.05, returns + 0.09),
            angle: 3.5 * high * k.swing(t, 3),
          }
        ) +
        drops +
        (comes > 0.01 ? paw : '') +
        (rage > 0.3
          ? k.burst(x + wx + ws * head[0], y + wy + ws * head[1], 54, (12 * t) % 1, {
              count: 5,
              tone: 'coral',
              width: 6,
              from: 0.02,
              to: 0.36,
            })
          : '') +
        (heart > 0 && heart < 1
          ? k.at(98 - 8 * heart + 5 * Math.sin(9 * heart), 86 - 42 * heart, k.heart(0, 0, 13), {
              scale: k.pop(heart, 0, 0.3) * (1 - k.ramp(heart, 0.8, 1)),
            })
          : '') +
        k.puff(126, 318, 22, dust) +
        k.puff(270, 318, 22, dust)
      );
    },
  },

  // Everything in this contract is clear. But who writes the very, very small print?
  umowa: {
    ms: 6500,
    still: 0.45,
    draw(t, k) {
      const paints = k.gradient('antred', ['#d9705a', '#a8412f', '#742822']);
      const zoom = 2.3;
      // The glass reads line by line and then finds the clerk. It goes, comes back at once, and there he is.
      const [found, frozen, goes, again, home] = [0.33, 0.385, 0.6, 0.76, 0.91];
      const cx = track(k, t, [
        [0, -34],
        [0.1, 62],
        [0.14, -30],
        [0.24, 62],
        [found, 72],
        [goes, 72],
        [0.68, 200],
        [0.71, 200],
        [again, 92],
        [home, 92],
        [1, -34],
      ]);
      const cy = track(k, t, [
        [0.1, -80],
        [0.14, -26],
        [0.24, -26],
        [found, 97],
        [goes, 97],
        [0.68, 60],
        [0.71, 60],
        [again, 97],
        [home, 97],
        [1, -80],
      ]);
      const caught =
        k.hold(t, frozen, frozen + 0.008, 0.625, 0.64) +
        k.hold(t, again - 0.01, again, home + 0.02, home + 0.03);
      const second = t > 0.7 ? 1 : 0;
      const greet = k.hold(t, 0.49, 0.51, 0.6, 0.62);
      // As long as nobody looks, the third line of the small print grows.
      const written = track(k, t, [
        [0, 6],
        [frozen, 64],
        [0.64, 64],
        [again - 0.012, 84],
        [0.93, 84],
        [0.995, 6],
      ]);
      const fades = 1 - k.ramp(t, 0.94, 0.985);
      const writes = caught > 0.5 ? 0 : k.swing(t, 60);
      const ant = [written + 9, 141];
      const small =
        k.line('M-6 123H98M-6 131H96', '#a9b0c6', 2.2) +
        (t < 0.94 || t > 0.985
          ? k.line(k.d`M-6 139H${written}`, '#7c86ab', 2.2)
          : k.line('M-6 139H84', '#7c86ab', 2.2, fades));
      const page = sheet(k) + clauses(k) + k.at(-60, 90, seal(k), { scale: 0.95 }) + small;
      const clerk = antClerk(k, {
        caught,
        greet,
        wave: k.swing(t, 24),
        look:
          caught > 0.5
            ? second
              ? [k.lerp(-0.9, 0.9, k.ramp(t, 0.83, 0.86)), -0.8]
              : [0, 0]
            : [-0.7, 0.9],
        shut: k.beat(t, 0.465, 0.485),
        whistle: second,
        write: writes,
        sweat: second ? 0 : k.span(t, 0.4, 0.5),
      });
      // In the glass the page is larger, and the clerk is so large that we can see its face.
      const inside =
        k.at(-zoom * cx, -zoom * cy, page, { scale: zoom }) +
        k.at(zoom * (ant[0] - cx), zoom * (ant[1] - cy) - 57, clerk, {
          sy: 1 + 0.06 * k.beat(t, frozen, frozen + 0.03),
        });
      // The page lies a little askew, and so does what the glass shows of it.
      const [px, py, askew] = [200, 184, -3];
      const [dx, dy] = turned(cx, cy, askew);
      const tremble = 1.2 * k.swing(t, 50) * k.hold(t, frozen, frozen + 0.01, 0.43, 0.46);
      const [gx, gy] = [px + dx + tremble, py + dy];
      const [hx, hy] = turned(0, 122, -79);
      return (
        k.backdrop('dusk') +
        paints +
        k.at(
          px,
          py,
          k.at(7, 10, k.path(k.pill(0, 0, 244, 312, 10), '#4a1533', 0.16)) +
            page +
            k.at(ant[0], ant[1], clerk, { scale: 0.17 }),
          { angle: askew }
        ) +
        k.at(gx, gy, lens(k, 57, k.at(0, 0, inside, { angle: askew }))) +
        k.burst(gx, gy, 74, k.span(t, frozen, frozen + 0.06), {
          count: 11,
          tone: 'coral',
          width: 8,
        }) +
        k.burst(gx, gy, 74, k.span(t, again, again + 0.06), {
          count: 11,
          tone: 'coral',
          width: 8,
        }) +
        (second && caught > 0.5
          ? [0, 1]
              .map((i) => {
                const u = k.span(t, 0.785 + 0.055 * i, 0.865 + 0.055 * i);
                return u > 0 && u < 1
                  ? k.at(
                      gx + 20 + 40 * u,
                      gy - 40 - 60 * u,
                      k.note(0, 0, 13, i ? 'plum' : 'navy'),
                      { angle: 14 * k.swing(u, 1), opacity: k.hold(u, 0, 0.2, 0.7, 1) }
                    )
                  : '';
              })
              .join('')
          : '') +
        k.hand(gx + hx, gy + hy, 104, { pose: 'grab', whose: 'teodor', angle: -79 })
      );
    },
  },

  // Every month on the first the house holds out its hand, and the squirrel has to open its cheeks. And no,
  // three coins are not enough.
  czynsz: {
    ms: 6500,
    still: 0.311,
    draw(t, k) {
      const paints =
        k.gradient('rust', ['#f5a964', '#d97a3b', '#a94f25']) +
        k.gradient('rustlight', ['#ffd2a0', '#f2a566', '#d97f42']) +
        k.gradient('catfur', ['#ffc07a', '#f39a45', '#d97325']) +
        k.gradient('wall', ['#fff3d6', '#ffe2ae', '#f0bf7c']);
      const [homeX, eaterX, floor] = [358, 112, 321];
      const [first, opens, asks, slams] = [0.04, 0.085, 0.1, 0.71];

      // The page of the day. The torn one falls, and the next one is there already.
      const now = month.findLastIndex(([when]) => t >= when);
      const [since, day] = now < 0 ? [-1, '31'] : month[now];
      const before = now < 1 ? '31' : month[now - 1][1];
      const tear = k.span(t, since, since + (now === 0 ? 0.075 : 0.03));
      const calendar = k.calendar(
        31,
        -147,
        104,
        tear < 1 && now >= 0 ? { day: before, next: day, tear: Math.max(0.01, tear) } : { day }
      );

      const open = k.pop(t, opens, opens + 0.045) * (1 - k.ramp(t, slams, slams + 0.022));
      const out = k.pop(t, asks, asks + 0.05) * (1 - k.ramp(t, slams - 0.04, slams));
      const slam = k.shake(t, slams + 0.018, slams + 0.1, 3);

      // Three times it opens its mouth, and each time the cheeks lose some of their gold. Then it looks
      // innocent, but the hand wants the rest as well.
      const spits = [0.17, 0.228, 0.286, 0.615];
      const lands = spits.map((at) => at + 0.05);
      const lost = [0.1, 0.13, 0.2, 0.57].reduce(
        (sum, part, i) => sum + part * k.ramp(t, spits[i] - 0.008, spits[i] + 0.02),
        0
      );
      const gulps = [0.854, 0.902, 0.95];
      const gained = gulps.reduce(
        (sum, at, i) => sum + [0.36, 0.32, 0.32][i] * k.pop(t, at, at + 0.045),
        0
      );
      const full = Math.max(0, 1 - lost) * (t < 0.76 ? 1 : 0) + gained;
      const push = spits.reduce((sum, at) => sum + k.beat(t, at - 0.028, at + 0.02), 0);
      const spit = Math.max(
        ...spits.map((at) => k.hold(t, at - 0.012, at, at + 0.015, at + 0.035)),
        ...gulps.map((at) => k.hold(t, at - 0.045, at - 0.03, at, at + 0.012))
      );
      const mouth = [eaterX + 4, floor - 98 * 1.02];

      const beckon =
        k.hold(t, 0.43, 0.44, 0.56, 0.57) * (0.5 + 0.5 * k.swing(t, 24)) +
        lands.reduce((sum, at) => sum + k.beat(t, at - 0.004, at + 0.04), 0);
      const wrist = [homeX - 76 + 104 * (1 - out), 268 + 5 * beckon + 1.5 * k.swing(t, 3)];
      const lying = lands.filter((at) => t >= at).length;
      const palm =
        out > 0.02
          ? k.clip(
              k.d`M-200 -100H${homeX - 38 - 7 * (1 - open)}V460H-200Z`,
              k.at(wrist[0], wrist[1], openPalm(k, lying), { angle: -7 * beckon })
            )
          : '';
      const flying = spits.map((at, i) => {
        const u = k.span(t, at, lands[i]);
        if (u <= 0 || u >= 1) return '';
        const to = [homeX - 76 - 46, 252];
        return k.at(
          k.lerp(mouth[0] + 10, to[0], u),
          k.lerp(mouth[1], to[1], u) - 4 * 34 * u * (1 - u),
          penny(k, 15),
          { sx: 0.55 + 0.45 * Math.abs(Math.cos(2 * Math.PI * u + 0.4)), angle: 60 * u }
        );
      });
      const wages = gulps.map((at) => {
        const u = k.span(t, at - 0.075, at);
        return u > 0 && u < 1
          ? k.at(eaterX + 1, k.lerp(-45, mouth[1] - 4, u * u), penny(k, 15), {
              sx: Math.max(0.3, Math.abs(Math.cos(9 * u))),
            })
          : '';
      });

      const shock = k.hold(t, opens, opens + 0.012, 0.135, 0.15);
      const innocent = k.hold(t, 0.385, 0.4, 0.55, 0.565);
      const poor = k.hold(t, 0.63, 0.66, 0.78, 0.82);
      const rich = t < first + 0.01 || t > 0.977 ? 1 : 0;
      const look = [
        track(k, t, [
          [first, 0],
          [0.065, 0.9],
          [0.385, 0.9],
          [0.4, -0.9],
          [0.48, -0.9],
          [0.49, 0.9],
          [0.51, 0.9],
          [0.52, -0.9],
          [0.555, -0.9],
          [0.575, 0.9],
          [0.69, 0.9],
          [0.74, 0],
        ]),
        track(k, t, [
          [first, 0],
          [0.065, -0.5],
          [opens, -0.5],
          [0.1, 0.5],
          [0.385, 0.5],
          [0.4, -0.8],
          [0.48, -0.8],
          [0.49, 0.6],
          [0.51, 0.6],
          [0.52, -0.8],
          [0.555, -0.8],
          [0.575, 0.5],
          [0.69, 0.5],
          [0.74, 0.9],
          [0.785, 0.9],
          [0.81, -1],
          [0.956, -1],
          [0.975, 0],
        ]),
      ];
      const lit = 1 - k.hold(t, first, first + 0.05, slams + 0.02, slams + 0.05);
      return (
        k.backdrop('rose') +
        paints +
        smaller(
          k,
          0.955,
          k.at(homeX, floor, rentHouse(k, { calendar, lit, open }), {
            angle: 0.9 * slam,
            sx: 1 + 0.02 * k.beat(t, slams + 0.015, slams + 0.075),
            sy: 1 - 0.02 * k.beat(t, slams + 0.015, slams + 0.075),
          }) +
            k.puff(homeX + 62, floor - 326, 20, k.span(t, slams + 0.03, slams + 0.145)) +
            palm +
            k.at(
              eaterX,
              floor,
              squirrel(k, {
                full,
                press: k.hold(t, 0.1, 0.125, 0.635, 0.675),
                look,
                wide: 1 + 0.16 * shock,
                shut:
                  Math.max(...spits.map((at) => k.beat(t, at - 0.03, at + 0.012))) > 0.6
                    ? 1
                    : k.beat(t, 0.735, 0.765) + k.beat(t, 0.36, 0.385),
                joy: rich,
                worry: k.hold(t, opens, 0.1, 0.8, 0.84) * (1 - innocent),
                droop: poor,
                spit: Math.max(spit, 0.35 * shock, 0.16 * innocent),
                tail: k.swing(t, 2) + 3 * shock,
                teeth: innocent < 0.5,
              }),
              { scale: 1.02, sx: 1 - 0.03 * push, sy: 1 + 0.03 * push - 0.015 * poor }
            ) +
            flying.join('') +
            wages.join('') +
            k.burst(homeX - 52, 262, 56, k.span(t, opens + 0.005, opens + 0.08), {
              count: 7,
              tone: 'coral',
              width: 8,
              from: 0.5,
              to: 1,
            })
        )
      );
    },
  },
};
