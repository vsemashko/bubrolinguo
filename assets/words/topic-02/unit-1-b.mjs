/**
 * Unit 1, the second half: an old house and the water in it. The creatures and things that only live
 * here come first, word by word. Below, each picture starts with its idea in a sentence or two.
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
 * the lid, `joy` lets it laugh, `ouch` squeezes it together, `wide` opens it, `tiny` leaves a small
 * pupil.
 */
function eye(k, x, y, r, { look = [0, 0], shut = 0, joy = 0, ouch = 0, wide = 1, tiny = 0 } = {}) {
  const lid = (edge, bow) =>
    k.line(
      k.d`M${x - r} ${y + edge * r}Q${x} ${y + bow * r} ${x + r} ${y + edge * r}`,
      brown,
      0.42 * r
    );
  if (ouch) {
    const s = Math.sign(ouch);
    return k.line(
      k.d`M${x - 0.8 * s * r} ${y - 0.75 * r}L${x + 0.75 * s * r} ${y}L${x - 0.8 * s * r} ${y + 0.75 * r}`,
      brown,
      0.42 * r
    );
  }
  if (joy > 0.5) return lid(0.35, -1.05);
  const open = Math.max(0, wide * (1 - Math.max(shut, 1.8 * joy)));
  if (open < 0.22) return lid(-0.1, 0.95);
  const h = 1.16 * r * open;
  const [ix, iy] = [x + 0.24 * r * look[0], y + 0.24 * r * look[1]];
  const ball = k.d`M${x - r} ${y}A${r} ${h} 0 0 1 ${x + r} ${y}A${r} ${h} 0 0 1 ${x - r} ${y}Z`;
  return (
    k.path(ball, '#fffaf0') +
    k.clip(
      ball,
      tiny > 0.5
        ? k.oval(ix, iy, 0.3 * r, 0.32 * r, brown)
        : k.oval(ix, iy, 0.74 * r, 0.84 * r, brown) +
            k.oval(ix + 0.18 * r, iy + 0.36 * r, 0.3 * r, 0.2 * r, '#8a4a2a', 0.8) +
            k.oval(ix - 0.24 * r, iy - 0.32 * r, 0.25 * r, 0.27 * r, '#ffffff')
    ) +
    k.line(
      k.d`M${x - r} ${y - 0.25 * h}C${x - 0.8 * r} ${y - 1.25 * h} ${x + 0.8 * r} ${y - 1.25 * h} ${x + r} ${y - 0.25 * h}`,
      brown,
      0.24 * r
    )
  );
}

/** A ball around 0 0 with pointed tufts. `long` is how far they stand out, in parts of its radius. */
function tufts(k, r, long, count = 20, turn = 0) {
  const p = (u, far) => {
    const a = 2 * Math.PI * (u + turn);
    return k.d`${r * far * Math.sin(a)} ${-r * far * Math.cos(a)}`;
  };
  const one = (_, i) => {
    const own = long * [1, 0.68, 1.2, 0.8, 1.06][i % 5];
    const [a, b, c] = [i / count, (i + 0.5) / count, (i + 1) / count];
    return `Q${p(a + 0.3 / count, 1 + 0.25 * own)} ${p(b, 1 + own)}Q${p(c - 0.3 / count, 1 + 0.25 * own)} ${p(c, 1)}`;
  };
  return `M${p(0, 1)}${Array.from({ length: count }, one).join('')}Z`;
}

// ---- kamienica: an old house and the seven who live in it ----

const dusky = '#54294d';
/**
 * The neighbours as one sees them from the street: dark against the light of their rooms. Each stands
 * on 0 50 in a window that is 100 wide and 104 tall. `u` is the beat of what it is doing, -1…1.
 */
const neighbours = {
  /** The stork sings. */
  bociana: (k, u) =>
    k.path('M-14 34C-40 24-58 0-56-26C-36-18-14 4-2 26Z', dusky) +
    k.oval(-6, 46, 27, 24, dusky) +
    k.line('M-8 34C-26 14 6 0-6-20', dusky, 12) +
    k.line('M-17 20Q-6 27 7 18M4 20L14 36', '#c7404c', 9) +
    k.oval(-3, -24, 12, 11, dusky) +
    k.line('M-12-30Q-22-34-26-28M-9-34Q-16-42-24-40', dusky, 4) +
    k.at(4, -24, k.path('M0-7L48-12L2 3Z', '#e0603c'), { angle: -14 - 9 * u }) +
    k.at(4, -21, k.path('M0-3L40 0L-2 7Z', '#c94a30'), { angle: 10 + 12 * u }),
  /** The boar trains. */
  dzejson(k, u) {
    const bar = -28 + 15 * u;
    return (
      k.path('M-30 60C-34 26-20 14 0 14C20 14 34 26 30 60Z', dusky) +
      k.line(k.d`M-22 28L-32 ${bar + 4}M22 28L32 ${bar + 4}`, dusky, 12) +
      k.path('M-22-2C-24-22-8-30 6-28C24-26 28-10 24 6C20 20-18 20-22-2Z', dusky) +
      k.path('M-20-14L-26-26L-12-22L-14-35L-2-26L2-38L9-26L18-32L16-18Z', dusky) +
      k.oval(22, 2, 11, 9, '#b4586a') +
      k.line(k.d`M-48 ${bar}H48`, '#7c5570', 5) +
      k.path(
        both((side) => k.pill(38 * side, bar, 10, 40, 4) + k.pill(48 * side, bar, 8, 28, 4)),
        dusky
      )
    );
  },
  /** The beaver puts up a picture. */
  teodor: (k, u) =>
    k.path('M34-44H50V-16H34Z', '#e9b25c') +
    k.path('M-34 60C-36 28-24 16-8 16C10 16 22 28 20 60Z', dusky) +
    k.path('M-34 54C-58 50-60 26-44 22C-32 22-28 36-28 48Z', dusky) +
    k.oval(-6, 0, 22, 20, dusky) +
    k.path('M-34-10C-34-30-6-36 14-26C22-22 18-14 8-13C-8-14-20-12-34-10Z', '#33203f') +
    k.line('M-6-28V-34', '#33203f', 4) +
    k.at(
      12,
      30,
      k.line('M0 0L22-20', dusky, 11) +
        k.at(
          22,
          -20,
          k.line('M0 6V-22', '#c98a52', 6) + k.path(k.pill(3, -24, 26, 13, 4), '#7c5570'),
          { angle: 10 }
        ),
      {
        angle: -18 + 26 * u,
      }
    ),
  /** The otter dances with her headphones on. */
  karolina: (k, u) =>
    k.at(
      0,
      50,
      k.path('M-20 10C-26-18-14-34 0-34C14-34 26-18 20 10Z', dusky) +
        k.line(
          k.d`M-14 -26Q-34 ${-34 - 12 * u} -38 ${-54 - 14 * u}M14 -26Q34 ${-34 + 12 * u} 38 ${-54 + 14 * u}`,
          dusky,
          10
        ) +
        k.oval(0, -52, 22, 20, dusky) +
        k.path(
          'M-3-70C-22-90-34-86-30-72C-22-66-10-66-3-68ZM3-70C20-90 34-86 30-72C22-66 10-66 3-68Z',
          '#d5454a'
        ) +
        k.line('M-21-60Q0-74 21-60', '#d5454a', 7) +
        k.path(k.pill(-22, -50, 10, 18, 5) + k.pill(22, -50, 10, 18, 5), '#33203f'),
      { angle: 9 * u }
    ),
  /** The spaniel jumps, because there is so much going on. */
  szarlotka: (k, u) =>
    k.at(
      0,
      22 - 42 * Math.abs(u),
      k.path('M-20 70C-26 36-14 24 0 24C14 24 26 36 20 70Z', '#8d3a3f') +
        k.oval(0, 6, 22, 21, dusky) +
        both((side) =>
          k.at(
            17 * side,
            -4,
            k.path('M-8-8C10-14 24 4 22 26C20 42 0 42-4 24C-6 10-8 4-8-8Z', dusky),
            { sx: side, angle: -side * 66 * (1 - Math.abs(u)) }
          )
        )
    ),
  /** The bison looks at the stars. */
  profesor: (k) =>
    k.at(
      -9,
      6,
      k.path('M-40 60C-44 22-24 4 0 4C24 4 44 22 40 60Z', dusky) +
        k.path(
          'M-27 2C-29-20-14-28 0-28C14-28 29-20 27 2C27 24 14 40 0 42C-14 40-27 24-27 2Z',
          dusky
        ) +
        k.line('M-22-16Q-36-18-34-36M22-16Q36-18 34-36', '#b98a63', 8)
    ),
  /**
   * The cat has his peace. `u` 0…1 makes him get up and knock on the ceiling with a broom, `sip` lifts
   * his cup.
   */
  rudek: (k, u, knock, sip) =>
    k.path('M-46 60V6C-46-14-34-22-16-22H16C34-22 46-14 46 6V60Z', '#a5434a') +
    k.at(
      0,
      -20 * u,
      k.path('M-26 70C-30 34-18 20 0 20C18 20 30 34 26 70Z', dusky) +
        k.path('M-26-4L-28-34L-8-20H8L28-34L26-4C26 14 14 24 0 24C-14 24-26 14-26-4Z', dusky) +
        k.line('M-12 2Q-7 6-2 2M12 2Q7 6 2 2', '#f3c57f', 3, 1 - u) +
        k.line('M-13-4L-4 0M13-4L4 0', '#f3c57f', 3.5, u)
    ) +
    (u < 0.5
      ? k.line(k.d`M26 54L${31 - 14 * sip} ${38 - 15 * sip}`, dusky, 10) +
        k.at(
          21 - 17 * sip,
          35 - 17 * sip,
          k.path('M-11-9H11L8 9H-8Z', '#fff1d6') + k.line('M11-5Q19-3 9 5', '#fff1d6', 4),
          { angle: -22 * sip }
        )
      : k.line(k.d`M30 60V${-28 - 9 * knock}`, '#e0a35e', 6) +
        k.path(k.d`M16 ${-28 - 9 * knock}H44L40 ${-42 - 9 * knock}H20Z`, '#e9b25c') +
        k.line(k.d`M12 40L30 ${18 - 9 * knock}`, dusky, 11)),
};

// ---- sufit: two hedgehogs and what is above them ----

/** A lamp on its cord. The hook in the ceiling is at 0 0. */
const lamp = (k) =>
  k.line('M0 0V54', '#4c3d78', 4) +
  k.oval(0, 100, 96, 74, 'glow', 0.65) +
  k.oval(0, 93, 16, 13, '#fff3b0') +
  k.solid('M-9 50C-36 54-50 70-52 90Q-52 96-45 96H45Q52 96 52 90C50 70 36 54 9 50Z', 'teal', 7) +
  k.solid(k.pill(0, 49, 22, 12, 5), 'gold', 3) +
  k.line('M-37 82C-34 71-26 64-16 61', '#e4fff8', 5, 0.8);

// The plaster that spines knock out of a ceiling, and the cracks that start at its corners.
const patch = [
  [-46, 1],
  [-30, -11],
  [-9, -9],
  [8, -15],
  [31, -10],
  [47, -1],
  [34, 8],
  [15, 9],
  [-4, 14],
  [-27, 9],
];
const cracks = [
  [-44, 1, -66, -5, -84, 4, -112, -2],
  [45, -1, 63, 6, 82, -2, 110, 5],
  [-29, -10, -46, -19, -58, -18, -78, -29],
  [30, -9, 42, -20, 60, -21, 72, -31],
  [-26, 8, -48, 18, -60, 17, -84, 27],
  [33, 7, 50, 19, 66, 19, 86, 29],
];
/** The hole around 0 0 with its cracks, which get thinner the further they go. */
function crack(k) {
  const way = cracks.map((numbers) => {
    const points = range(numbers.length / 2).map((i) => numbers.slice(2 * i, 2 * i + 2));
    const last = points.length - 1;
    const edge = (sign) => points.map(([x, y], j) => [x, y + sign * 3.2 * (1 - j / last)]);
    return [...edge(-1), ...edge(1).reverse()]
      .map(([x, y], j) => k.d`${j ? 'L' : 'M'}${x} ${y}`)
      .join('');
  });
  const hole = k.soft(patch, 3);
  return (
    k.path(way.join('Z') + 'Z', '#c99a5c') +
    k.at(0, 2.5, k.path(hole, '#fffdf4')) +
    k.path(hole, '#c08a50') +
    k.clip(hole, k.at(1, 5, k.path(hole, '#dcae74')))
  );
}

/**
 * A hedgehog around the middle of its face that looks at us, 150 px tall. `arms` and `legs` are how far
 * the left and the right one swing, `lids` 0…1 lets it look bored, `gape` opens its mouth and its eyes.
 */
function hedgehog(k, options) {
  const {
    look = [0, 0],
    joy = 0,
    shut = 0,
    gape = 0,
    lids = 0,
    arms = [0, 0],
    legs = [0, 0],
  } = options;
  const tan = '#dd9f62';
  const limb = (way) => k.line(way, '#b0703c', 15) + k.at(-1, -1.5, k.line(way, tan, 11));
  const arm = (side, up) =>
    limb(
      k.d`M${44 * side} 22Q${side * 60} ${28 - 10 * up} ${side * (58 + 6 * up)} ${46 - 44 * up}`
    );
  const leg = (side, swing) =>
    k.at(
      side * 20,
      54,
      k.solid('M-9-6H9L10 12C20 14 20 26 8 26H-10C-20 26-20 14-10 12Z', tan, 4, '#b0703c'),
      { angle: side * -5 + 22 * swing }
    );
  return (
    // None of the spines looks out between its legs.
    k.clip(
      'M-120-120H120V116L0 40L-120 116Z',
      k.path(tufts(k, 62, 0.36, 26, 0.02), '#5f3622') +
        k.path(tufts(k, 57, 0.28, 24), '#93592f') +
        k.path(tufts(k, 50, 0.26, 22, 0.02), '#bd8349')
    ) +
    leg(-1, legs[0]) +
    leg(1, legs[1]) +
    both(
      (side) =>
        k.solid(k.disc(43 * side, -27, 13), tan, 3) + k.oval(43 * side, -26, 7.5, 8, '#ffb3a0')
    ) +
    k.solid(
      'M0-38C32-38 51-14 51 14C51 44 31 62 0 62C-31 62-51 44-51 14C-51-14-32-38 0-38Z',
      'cream',
      8
    ) +
    // The spines come down over its forehead.
    k.path(
      'M-50-2C-54-34-34-56 0-56C34-56 54-34 50-2C48-14 42-22 34-28L30-14L20-33L11-17L1-36L-9-17L-19-33L-29-14L-34-28C-42-22-48-14-50-2Z',
      '#bd8349'
    ) +
    both((side) => k.oval(34 * side, 14, 9, 6.5, blush, 0.9)) +
    both((side) =>
      eye(k, 18 * side, -2, 11, {
        look,
        joy,
        shut: Math.max(shut, 0.46 * lids),
        wide: 1 + 0.2 * gape,
      })
    ) +
    k.oval(0, 17, 19, 13, '#ffdfae') +
    (gape > 0.3
      ? k.oval(0, 29, 7, 9 * gape, '#7a2418')
      : joy > 0.5
        ? k.path('M-11 22Q0 27 11 22Q9 38 0 38Q-9 38-11 22Z', '#7a2418') +
          k.path('M-6 34Q0 29 6 34Q3 38 0 38Q-3 38-6 34Z', blush)
        : k.line(k.d`M-9 ${26 + 2 * lids}Q0 ${31 - 3 * lids} 9 ${26 + 2 * lids}`, brown, 3.6)) +
    k.oval(0, 10, 9, 7, '#33202a') +
    k.oval(-3, 8, 3, 2.2, '#ffffff', 0.85) +
    arm(-1, arms[0]) +
    arm(1, arms[1])
  );
}

/**
 * A trampoline with the middle of its mat at 0 0. `dent` is how deep the mat sinks, `x` where. The
 * front of its rim belongs over whoever stands on it.
 */
function trampoline(k, dent, x) {
  const leg = (side) => k.d`M${side * 96} 4L${side * 103} 40M${side * 44} 14L${side * 49} 50`;
  const mat = k.d`M-108 0C-60 ${-19 + 0.6 * dent} 60 ${-19 + 0.6 * dent} 108 0C${x + 70} ${17 + 1.3 * dent} ${x - 70} ${17 + 1.3 * dent} -108 0Z`;
  return (
    k.shadow(0, 44, 126) +
    k.line(both(leg), '#7a6fa8', 9) +
    k.at(-1.5, -1, k.line(both(leg), '#c3b8e6', 4)) +
    k.path(mat, '#4b3d86') +
    k.oval(0, 5, 126, 25, '#6a55ab') +
    k.oval(0, 0, 126, 24, '#8f79d1') +
    k.oval(-8, -3, 118, 19, '#c9b8f2', 0.5) +
    k.oval(0, 0, 109, 17, '#4b3d86') +
    k.clip('M-109 0A109 17 0 0 1 109 0A109 17 0 0 1-109 0Z', k.path(mat, '#5f4f9e')) +
    k.line('M-112-9C-70-23-10-25 34-23', '#ffffff', 3.5, 0.6)
  );
}
const rim = (k) => {
  const ring = 'M-126 0A126 24 0 0 0 126 0H109A109 17 0 0 1-109 0Z';
  return (
    k.path('M-126 0V5A126 25 0 0 0 126 5V0A126 24 0 0 1-126 0Z', '#6a55ab') +
    k.path(ring, '#8f79d1') +
    k.clip(ring, k.oval(-8, -3, 118, 19, '#c9b8f2', 0.5))
  );
};

// ---- wiadro: a bucket and who lives in it ----

/** A drop of water, or of something else, 40 px tall, with its middle at 0 0. */
const drop = (k, tone = 'blue') =>
  k.path('M0-23C11-7 16 1 16 8A16 15 0 0 1-16 8C-16 1-11-7 0-23Z', tone) +
  k.line('M-8 7Q-8 14-1 17', '#ffffff', 4, 0.85);

/** A whale that looks out of the water at 0 0. Its flippers belong in front of the bucket. */
function whale(k, { look = [0, 0], joy = 0, shut = 0, full = 0 }) {
  const corner = 5 * joy;
  return k.at(
    0,
    0,
    k.solid('M-80 60C-90-24-66-100 0-100C66-100 90-24 80 60Z', 'whale', 9) +
      k.path('M-58 60C-64 24-66-2-60-26C-36-6 36-6 60-26C66-2 64 24 58 60Z', '#fff3dc') +
      k.line(
        'M-38-4Q-44 24-40 54M-14 1Q-17 26-15 56M14 1Q17 26 15 56M38-4Q44 24 40 54',
        '#e6c79f',
        4,
        0.8
      ) +
      k.line(k.d`M-62 ${-29 - corner}C-38 -6 38 -6 62 ${-29 - corner}`, '#1f4680', 5.5) +
      both((side) =>
        k.line(
          k.d`M${side * 66} ${-38 - corner}Q${side * 64} ${-30 - corner} ${side * 56} ${-27 - corner}`,
          '#1f4680',
          5
        )
      ) +
      both((side) =>
        k.oval((62 + 3 * full) * side, -46, 12 + 4 * full, 8.5 + 4 * full, '#ff9c94', 0.9)
      ) +
      both((side) => eye(k, 38 * side, -56, 13, { look, joy, shut })) +
      k.line('M-52-80C-42-88-32-92-22-94', '#d8efff', 6, 0.75) +
      k.oval(0, -97, 14, 4, '#1f4680', 0.75),
    { sx: 1 + 0.07 * full }
  );
}
/** One of its flippers, over the rim of the bucket at 0 0, on the right side or on the left, -1. */
const flipper = (k, side) =>
  k.at(
    0,
    0,
    k.solid(
      'M-30-4C-14-24 16-22 28 0C37 18 38 37 26 40C13 42 8 24-4 17C-16 12-26 10-30-4Z',
      'whale',
      [4 * side, 5]
    ),
    { sx: side }
  );

/** Its tail, when it dives. */
const fluke = (k) =>
  k.solid('M-30 60C-20 14-11-10-9-46H9C11-10 20 14 30 60Z', 'whale', 6) +
  k.solid(
    'M0-60C-9-76-30-92-56-98C-72-101-88-95-92-82C-73-80-60-68-46-54C-32-41-15-36 0-36C15-36 32-41 46-54C60-68 73-80 92-82C88-95 72-101 56-98C30-92 9-76 0-60Z',
    'whale',
    7
  ) +
  k.line('M-70-88C-56-88-42-82-32-74', '#d8efff', 5, 0.7);

/**
 * What it blows out, from 0 0 upwards. `u` lets the water rise, `t` lets it run. The two streams fall
 * down on both sides.
 */
function fountain(k, t, u) {
  const high = 58 * u;
  const stream = (side) =>
    k.d`M0 0C0 ${-0.7 * high} ${side * 6} ${-1.15 * high} ${side * 30 * u} ${-1.1 * high}C${side * 48 * u} ${-1.05 * high} ${side * 56 * u} ${-0.8 * high} ${side * 58 * u} ${-0.5 * high}`;
  const ways = both(stream);
  const falls = range(8).map((i) => {
    const v = (6 * t + i / 8) % 1;
    const side = i % 2 ? 1 : -1;
    return k.at(side * (58 + 16 * v) * u, -0.5 * high + 78 * v * v, drop(k), {
      scale: 0.36 * u * k.hold(v, 0, 0.1, 0.92, 1),
    });
  });
  return (
    k.line(ways, '#6db3ec', 17 * u) +
    k.at(-1.5, -2, k.line(ways, '#c4e6fd', 11 * u)) +
    k.line(ways, '#ffffff', 3.4 * u, 0.9) +
    falls.join('')
  );
}

/**
 * A bucket that stands at 0 0, 146 px tall, with a rim 216 px wide. `guest` is art around the middle
 * of the water, whose lower part is hidden in there, `lift` 0…1 throws up the handle.
 */
function bucket(k, t, { guest = '', front = '', lift = 0, wave = '' }) {
  const top = -146;
  const body = 'M-102-146L-76-14C-72 6 72 6 76-14L102-146Z';
  const water = k.d`M-94 ${top + 6}A94 17 0 0 0 94 ${top + 6}`;
  const handle = k.lerp(112, 26, lift);
  const wire = k.d`M-106 ${top + 14}C-108 ${top + 14 + handle} 108 ${top + 14 + handle} 106 ${top + 14}`;
  const grip = top + 14 + 0.75 * handle;
  return (
    k.shadow(4, 0, 106) +
    k.oval(0, top, 109, 25, '#a32a30') +
    k.oval(0, top + 1, 98, 19.5, '#7f1f2b') +
    k.oval(0, top + 6, 94, 17, 'pool') +
    k.oval(-26, top + 2, 40, 6, '#ffffff', 0.35) +
    wave +
    k.clip(
      k.d`${water}L112 ${top - 8}L210 ${top - 40}V-420H-210V${top - 40}L-112 ${top - 8}Z`,
      k.at(0, top + 6, guest)
    ) +
    k.solid(
      k.d`M-102 ${top}L-76-14C-72 6 72 6 76-14L102 ${top}A102 21 0 0 1-102 ${top}Z`,
      'bucket',
      12
    ) +
    k.clip(
      body,
      k.line(k.d`M-110 ${top + 34}Q0 ${top + 78} 110 ${top + 34}`, '#ffe3c8', 13, 0.95) +
        k.line(k.d`M-90 ${-34}Q0 0 90-34`, k.ink('coral'), 5, 0.35)
    ) +
    k.line(k.d`M-76 ${top + 62}L-62-34`, '#ffd9c8', 11, 0.65) +
    k.line(k.d`M-105.500 ${top + 1}A105.500 22.500 0 0 0 105.500 ${top + 1}`, '#c33c34', 9) +
    k.line(k.d`M-105.500 ${top - 1}A105.500 22.500 0 0 0 105.500 ${top - 1}`, '#ff9d83', 6) +
    both((side) => k.solid(k.disc(105 * side, top + 14, 10), 'steel', 3)) +
    k.line(wire, '#6f7b8e', 6.5) +
    k.at(-1, -1.5, k.line(wire, '#e6ebef', 2.6)) +
    k.at(
      0,
      grip,
      k.solid(k.pill(0, 0, 68, 21, 10), 'gold', 5) + k.line('M-22-5H8', '#fff6dc', 4, 0.8)
    ) +
    front
  );
}

// ---- latarka: a torch, a mouse, and what one sees on the wall ----

/** A torch that points to the right, the middle of its glass at 0 0. `on` 0…1 lights it. */
function torch(k, on) {
  const ribs = range(5).map((i) => k.d`M${-150 + 14 * i}-20V20`);
  return (
    k.solid(k.pill(-190, 0, 26, 44, 10), 'navy', 5) +
    k.solid(k.pill(-118, -29, 40, 16, 7), 'navy', 3) +
    k.solid(k.pill(-118 + 6 * on, -36 + 3 * on, 26, 13, 6), 'gold', 3) +
    k.solid(k.pill(-116, 0, 140, 56, 14), 'torch', [4, 9]) +
    k.line(ribs.join(''), k.ink('coral'), 5, 0.5) +
    k.line('M-176-18H-62', '#ffd9c8', 6, 0.75) +
    k.solid('M-58-28C-44-30-36-44-22-52V52C-36 44-44 30-58 28Z', 'torch', [3, 9]) +
    k.line('M-48-24C-40-30-35-36-29-40', '#ffd9c8', 5, 0.75) +
    k.solid(k.pill(-12, 0, 30, 118, 13), 'gold', [4, 9]) +
    k.line('M-17-48V-20', '#fff6dc', 5, 0.85) +
    k.oval(4, 0, 13, 52, '#8d99c4') +
    k.oval(4, 0, 13, 52, '#fffbe2', on) +
    k.oval(1, -16, 4, 22, '#ffffff', 0.6)
  );
}

/** A wedge of cheese, 40 px tall, with its tip up and the middle of its rind at 0 0. */
const wedge = (k) => {
  const way = k.soft(
    [
      [-20, 2],
      [2, -44],
      [19, 2],
    ],
    7
  );
  return (
    k.solid(way, 'gold', 4) +
    k.clip(way, k.oval(-3, -10, 5, 4.5, '#d9982f', 0.8) + k.oval(9, -3, 4, 3.5, '#d9982f', 0.8))
  );
};

/**
 * A mouse with its feet at 0 0, 105 px tall. `up` 0…1 lifts the cheese it holds from its sides to the
 * top of its head, where it hides the round ears.
 */
function mouse(k, t, { up, joy, gasp, look }) {
  const limb = (way) => k.line(way, '#6b7aac', 11) + k.at(-1, -1.2, k.line(way, '#9aa9d8', 8));
  const paw = (side) => [side * k.lerp(33, 27, up), k.lerp(-30, -88, up)];
  const arm = (side) => {
    const [x, y] = paw(side);
    return (
      limb(k.d`M${side * 15}-44Q${side * k.lerp(30, 44, up)} ${k.lerp(-40, -58, up)} ${x} ${y}`) +
      k.solid(k.disc(x, y, 7.5), '#ffc9bd', 2)
    );
  };
  const held = (side) => {
    const [x, y] = paw(side);
    return k.at(x + side * k.lerp(6, 0, up), y + k.lerp(8, 2, up), wedge(k), {
      angle: side * k.lerp(100, 10, up),
    });
  };
  const ear = (side) =>
    k.at(
      side * 25,
      -90,
      k.solid(k.disc(0, 0, 17), 'fur', 3.5) + k.oval(0, 1, 11, 11.5, '#ffb3ad'),
      { angle: side * (10 + 30 * gasp) }
    );
  return (
    k.line(k.d`M10-10C38 0 52-14 ${46 + 3 * k.swing(t, 3)} ${-34 + 14 * gasp * -1}`, '#ffa9a4', 5) +
    both((side) => k.solid(k.pill(12 * side, -4, 22, 10, 5), '#ffc9bd', 2.5)) +
    both(ear) +
    k.solid('M0-54C20-54 27-32 25-18C23 0-23 0-25-18C-27-32-20-54 0-54Z', 'fur', 4) +
    k.oval(0, -23, 14, 14, '#f3f0ff', 0.92) +
    k.solid(
      'M0-102C24-102 35-86 34-72C32-55 17-46 0-46C-17-46-32-55-34-72C-35-86-24-102 0-102Z',
      'fur',
      5
    ) +
    k.oval(3, -58, 17, 11, '#f3f0ff') +
    both((side) => k.oval(2 + 24 * side, -61, 7, 5.5, blush, 0.8)) +
    both((side) => eye(k, 2 + 12.5 * side, -73, 8.5, { look, joy, wide: 1 + 0.2 * gasp })) +
    (gasp > 0.5 ? k.oval(3, -53, 5, 6, '#7a2418') : k.line('M-3-57Q3-51 9-57', brown, 2.8)) +
    k.oval(4, -64.5, 5, 3.8, '#ff7f8a') +
    both(held) +
    both(arm)
  );
}

/**
 * The shadow of a mouse with pointed cheese on its head, 230 px tall, its chin at 0 0. `alive` opens
 * its eyes, `grin` its mouth.
 */
function shadowCat(k, { alive, grin }) {
  const ear = (side) =>
    k.soft(
      [
        [side * 14, -98],
        [side * 62, -160],
        [side * 72, -56],
      ],
      9
    );
  const shape =
    'M0-118C44-118 74-92 74-58C74-34 60-14 42-4C74 8 98 40 104 100H-104C-98 40-74 8-42-4C-60-14-74-34-74-58C-74-92-44-118 0-118Z';
  const smile = 'M-40-34Q0-14 40-34Q34-4 0-2Q-34-4-40-34Z';
  return (
    both((side) => k.path(ear(side), '#3b2f66')) +
    k.path(shape, '#3b2f66') +
    k.line('M-58-42L-98-52M-58-32L-100-30M58-42L98-52M58-32L100-30', '#3b2f66', 5) +
    catEyes(k, alive) +
    (grin > 0.02
      ? k.at(
          0,
          -30,
          k.at(
            0,
            30,
            k.path(smile, '#fffdf0') +
              k.line('M-26-29L-22-12M-9-25V-4M9-25V-4M26-29L22-12', '#3b2f66', 3.4)
          ),
          { sy: grin }
        )
      : '')
  );
}
/** The eyes of the shadow, for the same place. `open` 0…1. */
function catEyes(k, open) {
  const lid = (side) =>
    k.d`M${side * 11} -58Q${side * 26} ${-58 - 34 * open} ${side * 50} ${-70}Q${side * 40} ${-58 + 16 * open} ${side * 11} -58Z`;
  return open < 0.04
    ? ''
    : both(
        (side) =>
          k.path(lid(side), '#ffe04a') +
          k.clip(
            lid(side),
            k.oval(side * 29, -64, 5, 15, '#2a2148') + k.oval(side * 29 - 3, -70, 2.6, 3, '#ffffff')
          )
      );
}

// ---- prąd: three birds on a wire, and what runs through it ----

/**
 * A round bird that sits at 0 0 and looks at us, 86 px tall. `zap` 0…1 makes its feathers stand on
 * end, `soot` is what is left of that, `fear` and `joy` move its face, `flap` -1…1 its wings.
 */
function sitter(k, t, tone, options) {
  const {
    zap = 0,
    soot = 0,
    fear = 0,
    joy = 0,
    look = [0, 0],
    shut = 0,
    flap = 0,
    feet = 1,
  } = options;
  const r = 38 * (1 + 0.24 * zap);
  const long = 0.5 * zap + 0.16 * soot;
  const gapes = Math.max(zap, 0.8 * fear, joy);
  const crest = [-1, 0, 1].map((i) => {
    const [x, y] = [
      k.lerp(8 * i + 5, 17 * i, zap) + 3 * soot * i,
      -r - k.lerp(12 - 4 * i * i, 30 - 6 * i * i, zap) + 5 * soot * (i % 2 ? 1 : -0.4),
    ];
    return k.d`M${3 * i} ${4 - r}Q${5 * i} ${-r - 6} ${x} ${y}`;
  });
  const foot = (side) =>
    k.d`M${side * 12} -10V-1M${side * 12 - 7} 3L${side * 12 - 4} -3M${side * 12} 5V-2M${side * 12 + 7} 3L${side * 12 + 4} -3`;
  const wing = (side) =>
    k.at(
      side * (r - 5),
      -4,
      k.solid('M-6-10C8-14 20-2 22 14C22 24 14 26 6 20C-4 14-10 4-6-10Z', tone, [3 * side, 3]),
      { sx: side, angle: side * (-6 - 62 * Math.max(0, flap) - 30 * zap) }
    );
  return (
    (feet ? k.line(foot(-1) + foot(1), '#e8862c', 5) : '') +
    k.at(
      0,
      -44,
      (zap > 0.05 ? k.path(tufts(k, 1.12 * r, 0.56 * zap, 20, 0.02), '#fff0a0', 0.85 * zap) : '') +
        k.line(crest.join(''), tone, 7) +
        wing(-1) +
        wing(1) +
        k.solid(tufts(k, r, long), tone, 6) +
        k.oval(0, 16, 24, 19, '#fff3dc', 0.92 - 0.5 * soot) +
        both((side) => k.oval(25 * side, 2, 7, 5, blush, 0.85)) +
        both((side) =>
          eye(k, 13 * side, -10, 11 + 2 * zap, {
            look,
            joy,
            shut: Math.max(shut, 0.42 * k.ramp(soot, 0.2, 0.7) * (1 - k.ramp(zap, 0, 0.3))),
            wide: 1 + 0.25 * zap + 0.12 * fear,
            tiny: zap,
          })
        ) +
        (fear > 0.4 && zap < 0.1 ? k.line('M-26-23L-9-32M26-23L9-32', brown, 3.4) : '') +
        k.path(k.d`M-8 3Q0 ${3 + 22 * gapes} 8 3Z`, '#7a2418') +
        k.solid(
          k.d`M-9 3Q-6 ${-5 - 4 * gapes} 0 ${-6 - 4 * gapes}Q6 ${-5 - 4 * gapes} 9 3Q0 8 -9 3Z`,
          'orange',
          2
        ) +
        (gapes > 0.1
          ? k.path(
              k.d`M-6 ${5 + 9 * gapes}Q0 ${8 + 13 * gapes} 6 ${5 + 9 * gapes}Q0 ${3 + 9 * gapes} -6 ${5 + 9 * gapes}Z`,
              'orange'
            )
          : ''),
      { sy: 1 - 0.05 * soot }
    )
  );
}

/** The current: a bolt with a face that runs to the right, its feet at 0 0, 84 px tall. */
function bolt(k, step) {
  const way = k.soft(
    [
      [-6, -82],
      [27, -82],
      [12, -54],
      [30, -54],
      [-10, -6],
      [-2, -38],
      [-23, -38],
    ],
    6
  );
  const leg = (side) => {
    const lift = side * step;
    return k.d`M${-4 + 3 * side} -18Q${2 + 12 * lift} -12 ${-3 + 17 * lift} ${-2 - 9 * Math.max(0, -lift)}l7 1`;
  };
  return (
    k.oval(2, -44, 66, 66, 'spark') +
    k.line(leg(-1) + leg(1), '#c97a1c', 6) +
    k.line(way, '#fffbe0', 10) +
    k.solid(way, 'gold', 5) +
    both((side) => eye(k, 8 + 8.5 * side, -64, 6.5, { look: [1, 0] })) +
    k.line('M2-72L-3-75M14-72L19-75', brown, 2.6) +
    k.path('M2-54Q8-51 15-55Q13-46 8-46Q3-47 2-54Z', '#7a2418')
  );
}

/** The sign on the mast that warns of it, 78 px wide, its middle at 0 0. */
const warning = (k) => {
  const board = (r) =>
    k.soft(
      [-1, 0, 1].map((i) => [
        r * Math.sin((2 * Math.PI * i) / 3),
        6 - r * Math.cos((2 * Math.PI * i) / 3),
      ]),
      9
    );
  return (
    k.at(3, 4, k.path(board(47), '#12143a', 0.4)) +
    k.path(board(47), '#2b2340') +
    k.solid(board(38), 'gold', 4) +
    k.path('M5-22L-12 8H-2L-6 26L13-3H2L8-22Z', '#2b2340')
  );
};

// ---- piętro: a house that is a chest of drawers ----

// The house around x 240: its floors from below, where each one ends at the top, and its width.
const house = { wide: 196, floors: [262, 202, 142, 82], high: 60, eye: [240, 20] };

/** A window with its frame around x y. */
const pane = (k, x, y, w, h) =>
  k.path(k.pill(x + 1.5, y + 2.5, w + 11, h + 11, 6), '#4a1533', 0.16) +
  k.path(k.pill(x, y, w + 10, h + 10, 6), 'paper') +
  k.path(k.pill(x, y, w, h, 3), 'glass') +
  k.path(
    k.d`M${x - w / 2 + 4} ${y + h / 2 - 6}L${x + 2} ${y - h / 2 + 3}H${x + 9}L${x - w / 2 + 4} ${y + h / 2}Z`,
    '#ffffff',
    0.55
  ) +
  k.line(k.d`M${x} ${y - h / 2}V${y + h / 2}M${x - w / 2} ${y - 3}H${x + w / 2}`, '#fff8ea', 3.4);
const knob = (k, x, y) =>
  k.oval(x + 2, y + 3.5, 9, 9, '#4a1533', 0.3) +
  k.solid(k.disc(x, y, 9), 'gold', 3) +
  k.oval(x - 3, y - 3.5, 2.6, 2.2, '#fff6dc', 0.9);

/** A rubber duck that swims at 0 0, 30 px tall. */
const rubberDuck = (k) =>
  k.solid(
    'M-20-6C-22-14-14-16-8-12C-4-10-2-12-3-16C-6-28 14-32 16-18C17-12 14-9 13-6C20 0 14 10 0 10C-12 10-19 4-20-6Z',
    'gold',
    4
  ) +
  k.path('M14-21C20-23 25-20 26-17C22-13 17-13 14-15Z', 'orange') +
  k.oval(8, -20, 2.4, 2.8, brown) +
  k.line('M-11-3Q-4 3 3-3', '#dc982c', 3);

/** The front of a floor, `top` is its upper edge. The ground floor has a door in the place of a knob. */
function front(k, top, tone, door = false) {
  const { wide, high } = house;
  const y = top + high / 2;
  return (
    k.solid(k.pill(240, y, wide, high, 5), tone, 6) +
    k.line(k.d`M${240 - wide / 2 + 9} ${top + 7}H${240 + wide / 2 - 60}`, '#ffffff', 4, 0.5) +
    pane(k, 240 - 60, y + 2, 36, 31) +
    pane(k, 240 + 60, y + 2, 36, 31) +
    (door
      ? k.path(
          k.d`M218 ${top + high}V${top + 24}A22 18 0 0 1 262 ${top + 24}V${top + high}Z`,
          'paper'
        ) +
        k.path(
          k.d`M223 ${top + high}V${top + 26}A17 14 0 0 1 257 ${top + 26}V${top + high}Z`,
          'teal'
        ) +
        k.oval(251, top + 38, 3, 3, 'gold')
      : knob(k, 240, y))
  );
}

// ---- powódź: a street under water, and a bath that swims ----

/** Water below y, with waves that are `long` and go to the left with `u`: whole numbers close the round. */
function waves(k, y, high, long, u, tone, opacity = 1) {
  const from = -long - long * (u - Math.floor(u));
  const bows = range(Math.ceil((480 + 2 * long) / long) + 1)
    .map(() => k.d`q${long / 4} ${-high} ${long / 2} 0t${long / 2} 0`)
    .join('');
  return k.path(k.d`M${from} ${y}${bows}V372H${from}Z`, tone, opacity);
}

/** A roof whose eaves are at 0 0, `h` high and `w` wide. */
function roof(k, w, h, tone) {
  const [a, b] = [w / 2, 0.3 * w];
  const slope = k.soft(
    [
      [-a, 0],
      [-b, -h],
      [b, -h],
      [a, 0],
    ],
    9
  );
  const tiles = range(3).map((i) => {
    const y = -h + 20 + 18 * i;
    const half = k.lerp(b, a, (y + h) / h) - 7;
    const n = Math.round(half / 13);
    return (
      k.d`M${-half} ${y}` +
      range(2 * n)
        .map(() => k.d`q${half / n / 2} 9 ${half / n} 0`)
        .join('')
    );
  });
  return (
    k.solid(slope, tone, 8) +
    k.line(tiles.join(''), k.ink(tone), 3.4, 0.32) +
    k.path(k.pill(0, -h, 2 * b + 12, 11, 5.5), tone)
  );
}
const chimney = (k, x, y, tone) =>
  k.solid(k.pill(x, y, 26, 50, 4), tone, 6) + k.path(k.pill(x, y - 27, 36, 12, 5), 'paper');

/**
 * A house of a small town that stands on the street at 0 0, 290 px tall: a shop and a door below, and
 * two windows under the roof. `guest` is art around the middle of the ridge.
 */
function townHouse(k, { wall, top, door, chimneyAt = 40, guest = '' }) {
  const box = (x, y, w, h) => k.d`M${x - w / 2} ${y - h / 2}h${w}v${h}h${-w}Z`;
  const frames = both((side) => box(34 * side, -168, 48, 50) + box(34 * side, -142, 56, 9));
  const panes = both((side) => box(34 * side, -168, 38, 40));
  const bars = both((side) => k.d`M${34 * side} -188v40m-19-22h38`);
  return (
    chimney(k, chimneyAt, -264, wall) +
    k.solid(k.pill(0, -112, 148, 226, 4), wall, 8) +
    k.path(frames + box(0, -118, 160, 10), 'paper') +
    k.path(panes, 'pane') +
    k.line(bars, '#fff8ea', 3.6) +
    // The shop with its awning, and the front door.
    k.path(box(28, -46, 70, 56), 'paper') +
    k.path(box(28, -46, 60, 46), '#bfe3f7') +
    k.line('M12-32L30-62M26-30L38-50', '#ffffff', 5, 0.6) +
    k.path('M-12-98H68L74-74H-18Z', 'paper') +
    k.path('M-12-98H4L1-74H-18ZM20-98H36V-74H19ZM52-98H68L74-74H55Z', door) +
    k.path('M-58 0V-66A18 18 0 0 1-22-66V0Z', door) +
    k.path('M-52-46V-64A12 12 0 0 1-28-64V-46Z', '#bfe3f7') +
    k.oval(-28, -32, 3, 3, 'gold') +
    k.at(0, -222, roof(k, 176, 62, top)) +
    k.at(0, -289, guest)
  );
}

/** A street lamp that stands at 0 0, 206 px tall. */
const streetLamp = (k) =>
  k.oval(0, -164, 56, 56, 'glow', 0.75) +
  k.line('M0 0V-138', '#383d60', 10) +
  k.line('M-2.500-4V-136', '#6a719f', 3) +
  k.path('M-14 0C-13-16-7-20-6-28H6C7-20 13-16 14 0Z', 'navy') +
  k.path('M-18-186L-12-142H12L18-186Z', '#fff0b0') +
  k.line('M0-184V-144', '#383d60', 3) +
  k.path(k.pill(0, -140, 32, 9, 4), 'navy') +
  k.solid('M-24-184Q-19-203 0-206Q19-203 24-184Z', 'navy', 5);

/** A road sign that stands at 0 0, 184 px tall. */
const roadSign = (k) =>
  k.line('M0 0V-128', '#8d99ab', 8) +
  k.line('M-2 0V-128', '#e9edf0', 3) +
  k.at(
    0,
    -106,
    k.solid(
      k.soft(
        [
          [0, -80],
          [44, -4],
          [-44, -4],
        ],
        11
      ),
      'red',
      5
    ) +
      k.path(
        k.soft(
          [
            [0, -60],
            [28, -13],
            [-28, -13],
          ],
          7
        ),
        'paper'
      ) +
      k.write('!', 0, -30, 29, 'navy', 26)
  );

/** A fish around 0 0 that swims to the right, 62 px long. */
const fish = (k, tone = 'gold', fins = 'orange') =>
  k.path('M-14 0C-22-6-28-16-36-15C-34-6-34 6-36 15C-28 16-22 6-14 0Z', fins) +
  k.solid('M-18 0C-10-18 14-20 26-2C28 1 28 3 25 5C14 18-10 16-18 0Z', tone, 4) +
  k.path('M-2-12C2-22 12-20 14-12Z', fins) +
  k.path('M-4 4C-8 12-2 16 5 13C6 8 2 4-4 4Z', fins) +
  k.oval(13, -4, 6, 7, '#fffaf0') +
  k.oval(13.8, -4.6, 4.3, 5, brown) +
  k.oval(12.4, -6.4, 1.6, 1.7, '#ffffff') +
  k.line('M7-6C8-13 18-13 19-6', brown, 1.6) +
  k.line('M19 6Q22 6 25 3', brown, 2);

/** A small car on the street at 0 0 that drives to the right, 128 px long. A fish is at the wheel. */
function car(k, t) {
  const windows = 'M-33-40C-28-56-20-61-5-61V-40ZM3-61C18-61 25-55 32-40H3Z';
  const wheel = (x) =>
    k.oval(x, -11, 13, 13, 'navy') +
    k.at(x, -11, k.oval(0, 0, 6, 6, 'steel') + k.line('M0-5V5', '#76829a', 2.4), {
      angle: 1440 * t,
    });
  return (
    k.solid(
      'M-63-18C-64-34-56-38-42-41C-35-62-24-70 0-70C22-70 31-60 41-42C56-40 65-34 64-18Q63-11 55-11H-55Q-62-11-63-18Z',
      'coral',
      7
    ) +
    k.path(windows, '#d6effc') +
    k.clip(
      'M-33-40C-28-56-20-61-5-61H3C18-61 25-55 32-40Z',
      k.at(4, -46, fish(k), { scale: 0.92 })
    ) +
    k.line('M-1-62V-40', 'coral', 7) +
    k.line('M-52-31H52', '#ffd0bd', 4, 0.7) +
    k.oval(57, -28, 6, 6.5, '#fff0b0') +
    k.path(k.pill(0, -13, 132, 9, 4.5), 'steel') +
    wheel(-36) +
    wheel(36)
  );
}

/** A bath that is a boat, 236 px long. The middle of its rim is at 0 0, and `guest` sits in it. */
function bath(k, guest) {
  const hull = 'M-112-4C-112 40-92 74-56 78H58C96 74 114 36 118-10C84 0-84 4-112-4Z';
  const foot = (x, side) =>
    k.at(
      x,
      70,
      k.solid(
        'M-13-8H13C16 6 24 8 24 17C24 23 18 24 8 24H-8C-12 24-13 18-10 12C-7 6-12 0-13-8Z',
        'gold',
        [3 * side, 3]
      ),
      { sx: side }
    );
  return (
    k.clip('M-300-300H300V-12L120-2L-120 2L-300-2Z', guest) +
    foot(-62, -1) +
    foot(64, 1) +
    k.solid(hull, 'enamel', [11, 13]) +
    k.line('M-94 18C-90 40-80 56-64 62', '#ffffff', 8, 0.9) +
    k.solid(
      'M-119-13C-60-3 62-5 124-20Q134-20 133-10Q131-2 122-1C62 9-60 10-117 2Q-126-1-126-7Q-126-13-119-13Z',
      'enamel',
      5
    ) +
    k.line('M-112-8C-60 1 20 1 70-3', '#ffffff', 4, 0.9)
  );
}

// ---- kapać: drops that dive ----

/**
 * A drop in bathing trunks around 0 0, 82 px tall. `left` and `right` are where its paws are, `long`
 * pulls it to a longer shape, `trunks` is a tone, `kick` lets it kick its legs.
 */
function diver(k, options) {
  const { left = [-35, 18], right = [35, 18], long = 0, trunks = 'coral', kick = 0 } = options;
  const { look = [0, 0.4], joy = 0, ouch = 0, gasp = 0, shut = 0 } = options;
  const tip = -48 - 26 * long;
  const w = 29 - 4 * long;
  const body = k.d`M0 ${tip}C${0.5 * w} ${tip + 30} ${w} -4 ${w} 10A${w} 25 0 0 1 ${-w} 10C${-w} -4 ${-0.5 * w} ${tip + 30} 0 ${tip}Z`;
  const arm = (side, [x, y]) =>
    k.d`M${side * 22} 9Q${(side * 22 + x) / 2 + 4 * side} ${(9 + y) / 2 + 5} ${x} ${y}`;
  const leg = (side) =>
    k.d`M${side * 10} 28L${side * 12 + 5 * k.swing(kick, 2, 0.1 * side)} ${44 - 4 * side * k.swing(kick, 2)}`;
  const limb = (way) => k.line(way, '#2f7fd0', 9.5) + k.at(-0.8, -1, k.line(way, '#86ccf8', 6));
  return (
    limb(leg(-1) + leg(1)) +
    limb(arm(-1, left) + arm(1, right)) +
    k.solid(body, 'water', 6) +
    k.clip(
      body,
      k.solid('M-40 21Q0 28 40 21V60H-40Z', trunks, 0) +
        k.line('M-40 21Q0 28 40 21', '#fffaf0', 3.6)
    ) +
    k.line(k.d`M-7 ${tip + 26}C-14 ${tip + 38} -20 -8 -21 6`, '#ffffff', 5, 0.85) +
    both((side) => k.oval(18 * side, 8, 5.5, 3.8, blush, 0.85)) +
    both((side) => eye(k, 10 * side, -4, 8, { look, joy, shut, ouch: ouch ? -side : 0 })) +
    (joy || gasp
      ? k.path('M-7 9Q0 12 7 9Q6.500 19 0 19Q-6.500 19-7 9Z', '#7a2418')
      : k.line(k.d`M-5 ${12 + ouch}Q0 ${16 - 6 * ouch} 5 ${12 + ouch}`, brown, 2.8))
  );
}

/** The end of a tap that comes from the left, the hole at 0 0. `shine` is what one sees in it. */
const spout = (k) => {
  const way = 'M-290-78H-86C-40-78-14-54-13-16';
  return (
    k.line(way, '#7f8ba0', 56) +
    k.at(-3, -4, k.line(way, '#c3ccd6', 46)) +
    k.line('M-290-94H-88C-56-93-34-80-27-56', '#ffffff', 9, 0.9) +
    k.line('M-290-60H-90', '#8f9cb0', 5, 0.5) +
    k.solid(k.pill(-190, -118, 30, 46, 6), 'steel', 6) +
    k.solid(k.pill(-190, -146, 104, 26, 13), 'coral', 6) +
    k.solid(k.pill(-13, -8, 68, 20, 8), 'steel', 6) +
    k.line('M-38-12H-14', '#ffffff', 4.5, 0.9)
  );
};

/** An old enamel pot that stands at 0 0, 84 px tall. `inside` is art around the middle of the water. */
function pot(k, inside) {
  const top = -84;
  // White with red dots and a blue rim, like the one that everybody's grandmother has.
  const body = 'M-104-84C-104-40-100-14-86-6C-60 6 60 6 86-6C100-14 104-40 104-84Z';
  const dots = [
    [-78, -46],
    [-44, -36],
    [-8, -32],
    [30, -34],
    [66, -42],
    [-62, -18],
    [-26, -10],
    [12, -9],
    [48, -14],
    [82, -24],
  ].map(([x, y]) => k.disc(x, y, 5.5));
  const ear = (side) =>
    k.line(
      k.d`M${side * 98} -58C${side * 130} -66 ${side * 130} -30 ${side * 99} -34`,
      '#1f3f86',
      11
    ) +
    k.at(
      -1,
      -1.5,
      k.line(
        k.d`M${side * 98} -58C${side * 130} -66 ${side * 130} -30 ${side * 99} -34`,
        '#5b8ce0',
        5.5
      )
    );
  return (
    k.shadow(4, 0, 116) +
    both(ear) +
    k.oval(0, top, 108, 21, '#1f3f86') +
    k.oval(0, top, 100, 17, '#fff3dc') +
    k.oval(0, top + 4, 95, 14.5, 'pool') +
    k.clip(
      k.d`M-95 ${top + 4}A95 14.500 0 0 0 95 ${top + 4}V${top - 8}H140V-420H-140V${top - 8}H-95Z`,
      k.at(0, top + 4, inside)
    ) +
    k.solid(
      k.d`M-104 ${top}C-104-40-100-14-86-6C-60 6 60 6 86-6C100-14 104-40 104 ${top}A104 18 0 0 1-104 ${top}Z`,
      'enamelled',
      10
    ) +
    k.clip(body, k.path(dots.join(''), '#e8705a')) +
    k.line('M-88-54C-86-36-82-24-74-18', '#ffffff', 7, 0.9) +
    k.line(k.d`M-104 ${top}A104 18 0 0 0 104 ${top}`, '#17316c', 7.5) +
    k.line(k.d`M-104 ${top - 1.5}A104 18 0 0 0 104 ${top - 1.5}`, '#f4f8ff', 3.2, 0.85)
  );
}

// ---- segregator: a shelf where every binder is let ----

/**
 * A ring binder on a shelf at x y, seen from its back and a little from above, so that the paper in it
 * shows. `guest` is art around the middle of its hole: it leans out over the upper edge, and the lower
 * one hides the rest.
 */
function binder(k, x, y, w, h, tone, sign, guest = '') {
  const top = y - h;
  const [hx, hy, r] = [x, y - 62, 0.235 * w];
  const label = k.pill(x, top + 62, w - 26, 96, 5);
  const [from, to] = [x - w / 2 + 24, x + w / 2 - 24];
  // The upper end: two covers, and between them the sheets with their dividers.
  const far = top - 26;
  const deep = (side, inset) => [
    [x + side * (w / 2 - inset), top + 3],
    [x + side * (0.93 * w * 0.5 - 0.93 * inset), far],
  ];
  const block = (inset, tone2) => {
    const [[ax, ay], [bx, by]] = deep(-1, inset);
    const [[cx, cy], [dx]] = deep(1, inset);
    return k.path(k.d`M${ax} ${ay}L${bx} ${by}H${dx}L${cx} ${cy}Z`, tone2);
  };
  const sheet = (u) => {
    const at = (v) => k.lerp(-w / 2 + 9, w / 2 - 9, v);
    return k.d`M${x + at(u)} ${top + 1}L${x + 0.93 * at(u)} ${far + 3}`;
  };
  return (
    block(0, k.ink(tone)) +
    block(7, '#fffaf0') +
    k.line([0.14, 0.27, 0.4, 0.6, 0.73, 0.86].map(sheet).join(''), '#d9c5a6', 2.2) +
    k.line(sheet(0.34), 'coral', 4) +
    k.line(sheet(0.67), 'sky', 4) +
    k.solid(k.pill(x, y - h / 2, w, h, 6), tone, [7, 6]) +
    k.line(
      k.d`M${x - w / 2 + 8} ${top + 9}V${y - 12}M${x + w / 2 - 9} ${top + 9}V${y - 12}`,
      k.ink(tone),
      3,
      0.35
    ) +
    k.line(k.d`M${x - w / 2 + 13} ${top + 14}V${top + 0.62 * h}`, '#ffffff', 3.6, 0.35) +
    k.path(k.pill(x + 1.5, top + 64.5, w - 24, 98, 6), k.ink(tone), 0.45) +
    k.path(label, 'paper') +
    k.path(k.pill(x, top + 21, w - 26, 13, 4), 'coral') +
    k.write(sign, x, top + 53, 34) +
    k.line(
      k.d`M${from} ${top + 82}H${to}M${from} ${top + 92}H${to}M${from} ${top + 102}H${to - 14}`,
      '#d8c3a2',
      3.4
    ) +
    k.solid(k.pill(x, y - 5, w - 8, 9, 3), 'steel', 2) +
    k.solid(k.disc(hx, hy, r + 6), 'steel', 3.5) +
    k.path(k.disc(hx, hy, r), '#2b1c33') +
    k.oval(hx, hy + 5, 0.8 * r, 0.6 * r, '#4a3350') +
    (guest
      ? k.clip(
          k.d`M${x - 150} ${top - 60}H${x + 150}V${hy - 3}H${hx + r}A${r} ${r + 1} 0 0 1 ${hx - r} ${hy - 3}H${x - 150}Z`,
          k.at(hx, hy, guest)
        )
      : '')
  );
}

/** All that one sees of a lodger at home: two eyes in the dark of the hole at 0 0. */
const watcher = (k, open, look) =>
  open < 0.05
    ? ''
    : both(
        (side) =>
          k.oval(7.5 * side, 0, 5.4, 6.8 * open, '#fffaf0') +
          k.oval(7.5 * side + 2 * look, 0.6, 3, 4.2 * open, '#2b1c33')
      );

/**
 * Who lives there: a bookworm that looks out of the hole at 0 0. `out` 0…1 brings it up, `cross` makes
 * it angry, `talk` opens its mouth, `worn` is art on its head.
 */
function bookworm(k, tone, options) {
  const {
    out,
    look = [0, 0],
    cross = 0,
    talk = 0,
    shut = 0,
    tilt = 0,
    sway = 0,
    worn = '',
  } = options;
  if (out < 0.02) return '';
  const feeler = (side) =>
    k.line(k.d`M${7 * side} -38Q${9 * side} -52 ${17 * side} -55`, k.ink(tone), 4.5) +
    k.solid(k.disc(17 * side, -56, 5), tone, 1.5);
  return k.at(
    0,
    74 * (1 - out),
    k.solid(k.disc(0, 26, 19), tone, 4) +
      k.solid(k.disc(1.5 * sway, 8, 20), tone, 5) +
      k.at(
        3 * sway,
        2,
        (worn ? '' : both(feeler)) +
          k.solid(
            'M0-46C18-46 29-34 29-18C29-1 17 9 0 9C-17 9-29-1-29-18C-29-34-18-46 0-46Z',
            tone,
            6
          ) +
          k.line('M-17-32Q-11-38-3-39', '#ffffff', 4, 0.6) +
          both((side) => k.oval(20 * side, -9, 6.5, 4.6, blush, 0.9)) +
          both((side) => eye(k, 11 * side, -21, 9.5, { look, shut, wide: 1 - 0.16 * cross })) +
          (cross > 0.3 ? k.line('M-23-36L-5-28M23-36L5-28', brown, 4.4) : '') +
          (talk > 0.12
            ? k.path(
                k.d`M-12 -7Q0 ${-10} 12 -7Q${11} ${-5 + 14 * talk} 0 ${-4 + 15 * talk}Q-11 ${-5 + 14 * talk} -12 -7Z`,
                '#7a2418'
              ) + k.path('M-7-8.600H-1V-3.500H-7ZM1-8.600H7V-3.500H1Z', '#ffffff')
            : k.line(
                k.d`M-9 ${-4 + 3 * cross}Q0 ${1 - 8 * cross} 9 ${-4 + 3 * cross}`,
                brown,
                3.2
              )) +
          worn,
        { angle: tilt }
      )
  );
}

// ---- wytrzeć: a mop that wags its tail, and what was spilled ----

/**
 * A dog that looks like a mop, or the other way round. The middle of the floor under it is at 0 0, it is
 * 140 px tall. `wet` 0…1 soaks its cords with juice from below, `drag` pulls them behind, `fling` 0…1 throws them
 * out while `spin` -1…1 turns them, `face` 0…1 lets it look out, `wag` -1…1 moves its tail.
 */
function mopDog(k, { wet = 0, drag = 0, fling = 0, spin = 0, face = 0, wag = 0, blink = 0 }) {
  const cords = range(34).map((i) => {
    const a = (2 * Math.PI * (i + 0.35 * Math.sin(5 * i))) / 34;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const own = Math.sin(7 * i);
    const far = 1 + 0.42 * fling * (0.8 + 0.2 * own);
    const end = [
      100 * c * far - drag * (18 + 7 * own) + 30 * spin * s,
      23 * s + 4 * own - 58 * fling * (0.75 + 0.25 * own),
    ];
    const way = k.d`M${30 * c} ${-122 + 6 * s}C${88 * c + 14 * spin} ${-132 + 10 * s} ${106 * c * far + 24 * spin} ${-74 + 16 * s - 26 * fling} ${end[0]} ${end[1]}`;
    // The lower end of the same cord, where the water is, and as far as it has climbed.
    const tip = (long) => {
      const u = long / 74;
      return k.d`M${k.lerp(end[0], 105 * c * far + 24 * spin, u * 0.9)} ${end[1] - long}L${end[0]} ${end[1]}`;
    };
    return { s, i, way, tip: tip(15), more: tip(36) };
  });
  const layer = (from, to, tones) =>
    tones
      .map((tone, j) => {
        const mine = cords.filter(({ s, i }) => s >= from && s < to && i % tones.length === j);
        const juice = ['#f59a2c', '#ffbb57', '#ea8420'][j % 3];
        return (
          k.line(mine.map(({ way }) => way).join(''), tone, 17) +
          (wet > 0.02
            ? k.line(mine.map(({ more }) => more).join(''), juice, 17, 0.45 * wet) +
              k.line(mine.map(({ tip }) => tip).join(''), juice, 17, 0.75 * wet)
            : '')
        );
      })
      .join('');
  const tail = k.at(
    -78,
    -112,
    k.line('M0 0C-22-22-40-34-58-30M0 0C-16-34-32-52-52-54M0 0C-8-38-18-60-34-70', '#e6d7c6', 15) +
      k.line('M0 0C-20-28-36-44-56-43M0 0C-12-36-24-56-43-63', '#fffaf2', 13),
    { angle: 20 * wag }
  );
  const muzzle =
    k.path('M-9 12H11C13 30 10 40 1 40C-8 40-11 30-9 12Z', '#ff8f86') +
    k.line('M1 18V31', '#d65f66', 2.6, 0.7) +
    k.solid(
      'M0-14C16-16 27-6 25 6C23 17 9 18 1 11C-7 18-22 17-24 6C-26-6-15-16 0-14Z',
      '#fffdf8',
      4,
      '#c9b5a4'
    ) +
    k.solid('M-13-11C-8-18 9-18 14-11C15-3 7 3 0 3C-7 3-14-3-13-11Z', '#3b2c3a', 2.5) +
    k.oval(-4, -11, 4, 2.4, '#ffffff', 0.85);
  const eyes =
    face > 0.05
      ? both((side) =>
          eye(k, 1 + 15 * side, -28, 10, { look: [0, 0.1], shut: Math.max(blink, 1 - face) })
        )
      : '';
  // Its fringe falls over its eyes. It parts when it wants to see something.
  const fringe = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((j) => {
    const [px, py] = [
      j * 12.5 + Math.sign(j) * 21 * face,
      -17 - 2.6 * j * j + 4 * Math.sin(5 * j) + 7 * face,
    ];
    return k.d`M${3 * j} -70Q${1.15 * px} ${-66 - 3 * face} ${px} ${py}`;
  });
  const hair = (from, tone) => k.line(fringe.filter((_, i) => i % 3 === from).join(''), tone, 14.5);
  return (
    tail +
    layer(-1.1, -0.25, ['#d9c7b4', '#cdb9a6']) +
    k.path(
      k.d`M-84 ${-34 - 26 * fling}C-104 -76 -70 -136 0 -138C70 -136 104 -76 84 ${-34 - 26 * fling}Q0 ${-12 - 30 * fling} -84 ${-34 - 26 * fling}Z`,
      '#cdb9a6'
    ) +
    layer(-0.25, 1.1, ['#fffdf8', '#f3e7d8', '#e6d7c6']) +
    k.at(
      50 + 6 * spin,
      -58,
      eyes + muzzle + hair(1, '#e6d7c6') + hair(0, '#f3e7d8') + hair(2, '#fffdf8')
    )
  );
}

/** A glass of orange juice that fell over, 92 px long, its middle at 0 0 and its mouth on the left. */
const tumbler = (k) =>
  k.shadow(6, 27, 50, 0.7) +
  k.path('M-40-27L36-20C46-17 46 18 36 21L-40 27C-52 22-52-22-40-27Z', '#e3f6fb', 0.62) +
  k.path('M-41 27L36 21C42 19 44 13 44 7C20 13-14 14-49 9C-48 18-45 25-41 27Z', 'orange') +
  k.path('M34-20C46-17 46 18 36 21C29 12 28-12 34-20Z', '#ffffff', 0.75) +
  `<ellipse cx="-40" rx="9" ry="27" fill="#ffffff" fill-opacity=".28" stroke="#ffffff" stroke-width="4.5"/>` +
  k.line('M-22-17L20-13', '#ffffff', 5.5, 0.95);

/** The slice that sat on its rim, 38 px wide, around 0 0. */
const orangeSlice = (k) => {
  const spokes = range(4).map((i) => {
    const a = (Math.PI * i) / 4 + 0.3;
    return k.d`M${-12 * Math.cos(a)} ${-12 * Math.sin(a)}L${12 * Math.cos(a)} ${12 * Math.sin(a)}`;
  });
  return (
    k.solid(k.disc(0, 0, 19), 'orange', 3) +
    k.oval(0, 0, 15, 15, '#fff0cf') +
    k.oval(0, 0, 12.5, 12.5, '#ffb04a') +
    k.line(spokes.join(''), '#fff0cf', 2.4)
  );
};

export const pictures = {
  // Everybody in this house has a hobby, and everybody hears everything. Except for the one on the first
  // floor. He has a broom.
  kamienica: {
    ms: 6500,
    still: 0.47,
    draw(t, k) {
      const paints =
        k.gradient('facade', ['#74cfc2', '#43aca6', '#2c828a']) +
        k.gradient('stone', ['#f9e3c4', '#ecc9a2', '#cf9c7a']) +
        k.gradient('lamplight', ['#fff3bd', '#ffd976', '#ffc152'], 'x2="0" y2="1"');
      const [quiet, dark] = [0.6, 0.73];
      const beats = 14;
      const loud = k.ramp(t, 0.12, 0.36) * (1 - k.ramp(t, dark - 0.02, dark + 0.01));
      const u = k.swing(t, beats / 2);
      const hop = Math.abs(u);
      const rises = k.hold(t, quiet - 0.03, quiet, 0.8, 0.84);
      const knock = [0.635, 0.675, 0.715].reduce(
        (sum, at) => sum + k.beat(t, at - 0.018, at + 0.018),
        0
      );

      const sips = k.hold(t, 0.865, 0.9, 0.95, 0.985);

      // [who, x, y, when the light goes on, when it goes off]
      const flats = [
        ['bociana', 172, 154, 0.06, 0.735],
        ['karolina', 240, 154, 0.21, 0.755],
        ['teodor', 308, 154, 0.12, 0.745],
        ['dzejson', 172, 217, 0.16, 0.74],
        ['szarlotka', 308, 217, 0.26, 0.76],
        ['profesor', 240, 84, 0.3, 0.775],
      ];
      const [w, h] = [44, 46];
      const hole = (x, y, r = 4) => k.pill(x, y, w, h, r);
      const room = (x, y, on, art) =>
        k.path(hole(x, y), '#24405c') +
        k.path(
          k.d`M${x - 16} ${y + 18}L${x + 4} ${y - 18}H${x + 13}L${x - 7} ${y + 18}Z`,
          '#ffffff',
          0.12
        ) +
        (on > 0.02
          ? k.at(
              0,
              0,
              k.path(hole(x, y), 'lamplight') +
                k.clip(hole(x, y), k.at(x, y, art, { scale: 0.44 })),
              {
                opacity: on,
              }
            )
          : '');
      const frame = (x, y, top) =>
        k.path(k.pill(x + 2, y + 3, w + 13, h + 13, 6), '#123b4a', 0.3) +
        k.path(k.pill(x, y, w + 12, h + 12, 6), '#fff1d6') +
        k.path(k.pill(x, y + h / 2 + 7, w + 20, 8, 3), '#fff1d6') +
        k.path(k.pill(x, y + h / 2 + 11, w + 16, 3, 1.5), '#c99f7c', 0.7) +
        top;
      const bars = (x, y) =>
        k.line(
          k.d`M${x} ${y - h / 2}V${y - 11}M${x - w / 2} ${y - 11}H${x + w / 2}`,
          '#fff1d6',
          2.6
        );
      const peak = (x, y) =>
        k.path(
          k.soft(
            [
              [x - 32, y - 29],
              [x, y - 42],
              [x + 32, y - 29],
            ],
            4
          ),
          '#fff1d6'
        );
      const lit = flats.map(
        ([, , , on, off]) => k.ramp(t, on, on + 0.015) * (1 - k.ramp(t, off, off + 0.012))
      );
      const windows = flats.map(([who, x, y], i) => {
        const moves = lit[i] * (who === 'profesor' ? 0 : u);
        return (
          frame(x, y, i < 3 ? peak(x, y) : '') +
          room(x, y, lit[i], neighbours[who](k, moves)) +
          bars(x, y)
        );
      });
      const cat =
        frame(240, 217, '') +
        room(240, 217, 1, neighbours.rudek(k, rises, knock, sips)) +
        bars(240, 217);

      const quoins = both((side) =>
        range(7)
          .map((i) =>
            k.pill(240 + side * (i % 2 ? 105 : 108), 136 + 17 * i, i % 2 ? 18 : 12, 12, 2.5)
          )
          .join('')
      );
      const gable =
        'M146 122C148 100 174 104 178 84C181 68 198 72 203 56C212 36 226 30 240 30C254 30 268 36 277 56C282 72 299 68 302 84C306 104 332 100 334 122Z';
      const arch = (x, wide, high) =>
        k.d`M${x - wide} 322V${322 - high + wide}A${wide} ${wide} 0 0 1 ${x + wide} ${322 - high + wide}V322Z`;
      const shop = (x) =>
        k.path(arch(x, 25, 54), '#fff1d6') +
        k.path(arch(x, 19, 47), '#24405c') +
        k.path(k.d`M${x - 13} 314L${x} 284H${x + 7}L${x - 6} 314Z`, '#ffffff', 0.12) +
        k.path(k.pill(x, 313, 54, 18, 3), 'stone') +
        k.path(k.pill(x, 303, 58, 6, 2), '#fff1d6');
      const scope =
        lit[5] > 0.05
          ? k.at(
              252,
              88,
              k.solid(k.pill(15, 0, 30, 10, 4), '#7b4a86', 3) +
                k.solid(k.pill(37, 0, 22, 14, 4), 'gold', 4),
              { angle: -36 + 5 * k.swing(t, 3), scale: k.pop(t, 0.31, 0.35) * lit[5] }
            )
          : '';
      const nest =
        k.solid(k.pill(316, 74, 26, 54, 3), '#a8544a', 5) +
        k.solid(k.pill(316, 49, 35, 9, 3), '#fff1d6', 3) +
        k.at(
          316,
          42 - 6 * loud * Math.abs(k.swing(t, beats / 2, -0.06)),
          k.solid('M-26-8Q0-2 26-8C24 6 12 9 0 9C-12 9-24 6-26-8Z', '#b8793f', 4) +
            k.line('M-28-9L-18-3M27-10L16-3M-12 8L6 2M22-1L4 6', '#7c4a25', 3)
        );
      const body =
        k.path('M128 120L152 58H328L352 120Z', 'wine') +
        nest +
        k.solid(k.pill(240, 186, 228, 136, 4), 'facade', 9) +
        k.solid(k.pill(240, 286, 232, 78, 4), 'stone', 9) +
        k.line('M130 262H350M130 276H350M130 290H350M130 304H350', '#b98d72', 2.5, 0.4) +
        k.path(quoins, '#fff1d6') +
        k.solid(gable, 'facade', 8) +
        k.line(gable.slice(0, -1), '#fff1d6', 8) +
        k.solid(k.disc(240, 25, 8), '#fff1d6', 3) +
        k.solid(k.pill(240, 122, 250, 13, 5), '#fff1d6', 5) +
        k.path(k.pill(240, 185, 228, 6, 2), '#fff1d6') +
        windows.join('') +
        cat +
        k.solid(k.pill(240, 251, 246, 11, 4), '#fff1d6', 4) +
        k.line('M228 176L222 168M240 174V164M252 176L258 168', 'red', 5, knock) +
        // His balcony.
        k.line(
          range(8)
            .map((i) => k.d`M${212 + 8 * i} 232V246`)
            .join('') + 'M208 230H272',
          '#2e2a55',
          3.4
        ) +
        shop(168) +
        shop(312) +
        k.path(arch(240, 30, 66), '#fff1d6') +
        k.solid(arch(240, 24, 59), 'wine', 4) +
        k.line('M240 270V322M222 292H234M246 292H258', '#4a1828', 3, 0.7) +
        k.path('M217 286A23 23 0 0 1 263 286Z', 'lamplight') +
        k.line('M240 264V286M224 270L236 286M256 270L244 286', '#7a2b35', 3) +
        k.oval(247, 300, 2.6, 2.6, 'gold') +
        scope;

      // The houses next door, each with a gable of its own.
      const others =
        k.path(
          k.soft(
            [
              [-20, 330],
              [-20, 150],
              [2, 150],
              [2, 122],
              [26, 122],
              [26, 98],
              [84, 98],
              [84, 122],
              [108, 122],
              [108, 150],
              [130, 150],
              [130, 330],
            ],
            5
          ),
          '#e08d8f'
        ) +
        k.path(
          k.soft(
            [
              [350, 330],
              [350, 190],
              [424, 126],
              [500, 190],
              [500, 330],
            ],
            9
          ),
          '#d9858e'
        );
      const dim = (x, y) => k.pill(x, y, 20, 28, 3);
      const notes = [
        [150, 134, -58, -76, 0.02, 'wine'],
        [146, 150, -76, -30, 0.5, 'plum'],
        [252, 128, 62, -84, 0.27, 'navy'],
      ].map(([x, y, dx, dy, shift, tone], i) => {
        const v = (6 * t + shift) % 1;
        return k.at(x + dx * v, y + dy * v, k.note(0, 0, 14, tone, i === 2), {
          angle: 16 * k.swing(v, 1),
          scale: 0.6 + 0.5 * v,
          opacity: k.hold(v, 0, 0.15, 0.7, 1) * lit[i === 2 ? 1 : 0],
        });
      });
      const dust = range(beats).flatMap((i) => {
        const v = k.span(t, i / beats + 0.002, (i + 1) / beats);
        const at = (i + 0.5) / beats;
        const strong = k.ramp(at, 0.24, 0.36) * (1 - k.ramp(at, dark - 0.02, dark));
        return strong > 0.1
          ? both((side) =>
              k.puff(240 + side * (118 + 18 * v), 318, 17 * strong, v, { opacity: 0.8 })
            )
          : '';
      });
      return (
        k.backdrop('dusk', { ground: 300 }) +
        paints +
        others +
        k.path(
          dim(35, 180) +
            dim(75, 180) +
            dim(35, 234) +
            dim(75, 234) +
            dim(406, 216) +
            dim(442, 216) +
            dim(406, 268) +
            dim(442, 268),
          '#b8698a',
          0.75
        ) +
        k.shadow(240, 324, 140, 1 - 0.3 * loud * hop) +
        k.at(240, 322 - 9 * loud * hop, k.at(-240, -322, body), {
          sx: 1 + 0.022 * loud * (0.5 - hop),
          sy: 1 - 0.045 * loud * (0.5 - hop),
          angle: 1.5 * loud * u,
        }) +
        dust.join('') +
        notes.join('')
      );
    },
  },

  // Up and down, up and down, up and … not down. Now they hang there like two more lamps.
  sufit: {
    ms: 6500,
    still: 0.64,
    draw(t, k) {
      const paints =
        k.gradient('ceiling', ['#fffaf0', '#ffeec2', '#ffd98e'], 'x2="0" y2="1"') +
        k.gradient('plaster', ['#ffffff', '#fff3d6', '#f0d6a6']);
      const [mat, roof] = [300, 88];
      const [size, sizeToo] = [0.92, 0.58];
      // From standing on the mat to hanging with the spines in the ceiling.
      const reach = (s) => mat - roof - 133 * s;
      // How high somebody is: hops as [from, to, height], the way up to the ceiling and down again.
      const flight = ([hits, slips], hops, top, long = 0.045) => {
        if (t >= hits && t < slips) return top;
        if (t >= hits - long && t < hits) return top * k.span(t, hits - long, hits) ** 0.8;
        if (t >= slips && t < slips + 0.07) return top * (1 - k.span(t, slips, slips + 0.07) ** 2);
        const hop = hops.find(([from, to]) => t >= from && t < to);
        if (!hop) return 0;
        const u = k.span(t, hop[0], hop[1]);
        return 4 * hop[2] * u * (1 - u);
      };
      const [big, small] = [
        [0.35, 0.87],
        [0.49, 0.905],
      ];
      const up = flight(
        big,
        [
          [0.02, 0.125, 34],
          [0.155, 0.27, 68],
        ],
        reach(size)
      );
      const upToo = flight(
        small,
        [
          [0.03, 0.115, 34],
          [0.165, 0.255, 62],
          [0.315, 0.415, 82],
        ],
        reach(sizeToo)
      );
      // The mat gives way whenever somebody lands on it.
      const land = (from, to, deep) => deep * Math.sin(Math.PI * k.span(t, from, to));
      const dent =
        land(0.125, 0.155, 15) +
        land(0.27, 0.305, 26) +
        18 * Math.sin(Math.PI * k.span(k.after(t, 0.94), 0, 0.08));
      const dentToo = land(0.115, 0.165, 5) + land(0.255, 0.315, 7) + land(0.415, 0.445, 11);

      const jolt = k.shake(t, big[0], big[0] + 0.14, 4);
      const joltToo = k.shake(t, small[0], small[0] + 0.12, 4);
      const hangs = [big, small].map(([from, to]) => t >= from && t < to);
      const struggles = k.hold(t, 0.74, 0.76, big[1] - 0.01, big[1] + 0.005) * k.swing(t, 22);
      const flies = 1 - k.ramp(t, big[0] - 0.02, big[0]) + k.ramp(t, 0.955, 0.985);

      const [x1, x2] = [
        218,
        k.lerp(322, 366, k.ramp(t, small[0] - 0.05, small[0]) * (1 - k.ramp(t, 0.92, 0.96))),
      ];
      const grown = {
        joy: t < 0.31 || t > 0.975 ? 1 : 0,
        gape:
          k.hold(t, 0.32, 0.335, 0.4, 0.41) +
          k.ramp(t, big[1] - 0.005, big[1] + 0.01) * (1 - k.ramp(t, 0.945, 0.965)),
        lids: k.hold(t, 0.42, 0.44, big[1] - 0.02, big[1] - 0.01),
        shut: k.beat(t, 0.455, 0.485) + k.beat(t, 0.7, 0.73),
        look: [
          track(k, t, [
            [0.4, 0],
            [0.42, -0.6],
            [0.45, -0.6],
            [0.5, 1],
            [0.66, 1],
            [0.7, 0],
            [1, 0],
          ]),
          track(k, t, [
            [0.27, 0],
            [0.3, -1],
            [0.44, -1],
            [0.5, 0.1],
            [0.68, 0.1],
            [0.72, 0.9],
            [0.86, 0.9],
            [0.9, 0],
          ]),
        ],
        arms: [0.9 * flies + 0.35 * jolt, 0.9 * flies - 0.35 * jolt],
        legs: [0.5 * jolt + struggles, -0.5 * jolt + struggles],
      };
      const child = {
        joy: t < 0.44 || (t > 0.53 && t < 0.66) || t > 0.95 ? 1 : 0,
        gape: k.hold(t, 0.455, 0.47, 0.52, 0.53) + k.hold(t, small[1], small[1] + 0.01, 0.94, 0.95),
        look: [k.hold(t, 0.655, 0.67, 0.85, 0.87) * -1, 0.2],
        shut: k.beat(t, 0.72, 0.75),
        arms: hangs[1]
          ? [0.8 * k.hold(t, 0.54, 0.56, 0.64, 0.66) * (0.6 + 0.4 * k.swing(t, 18)), 0.5 * joltToo]
          : [0.9, 0.9],
        legs: [0.6 * joltToo + 0.3 * k.swing(t, 6), 0.6 * joltToo + 0.3 * k.swing(t, 6)],
      };
      // Their spines are in the ceiling as far as its edge, which bows up from below.
      const stuck = (x, wide, y, art) =>
        k.clip(k.d`M${x - wide} 372V${y}Q${x} ${y - 15} ${x + wide} ${y}V372Z`, art);
      const who = (i, x, rise, s, face, turn) => {
        const art = k.at(x, mat - rise - 78 * s, hedgehog(k, face), {
          scale: s,
          angle: turn,
          sy: hangs[i]
            ? 1 - 0.07 * [jolt, joltToo][i]
            : 1 - 0.006 * Math.max(0, [dent, dentToo][i]),
        });
        return hangs[i] ? stuck(x, 110 * s, roof + 3, art) : art;
      };
      const crumbs = [
        [x1, big[0], 1],
        [x1, big[0], -1],
        [366, small[0], 1],
        [x1, big[1], 1],
        [366, small[1], -1],
      ].flatMap(([x, at, side], j) =>
        range(4).map((i) => {
          const u = k.span(k.after(t, at + 0.004 * i), 0, 0.1 + 0.012 * ((i * 3 + j) % 4));
          if (u <= 0 || u >= 1) return '';
          const size = 4 + ((2 * i + j) % 4);
          const flake = k.soft(
            [
              [-1.3 * size, 0.5 * size],
              [-0.4 * size, -0.9 * size],
              [1.4 * size, -0.3 * size],
              [0.5 * size, 0.8 * size],
            ],
            1.2
          );
          return k.at(
            x + side * (26 + 17 * i) * (1 + 0.6 * u),
            94 - 24 * u + 270 * u * u,
            k.solid(flake, 'plaster', 2),
            { angle: 280 * u + 60 * i }
          );
        })
      );
      const swing = 11 * (jolt + 0.7 * joltToo);
      return (
        k.backdrop('lilac', { ground: 0 }) +
        paints +
        k.path('M0 100L58 146V360H0Z', '#8f74c4', 0.35) +
        k.path('M480 100L422 146V360H480Z', '#8f74c4', 0.5) +
        k.at(
          0,
          -4 * (jolt + 0.5 * joltToo),
          k.path('M0-20H480V100L422 146H58L0 100Z', 'ceiling') +
            // The boards run to the far wall.
            k.line(
              'M80-20L118 144M160-20L179 144M240-20V144M320-20L301 144M400-20L362 144',
              '#e9c57f',
              3,
              0.5
            ) +
            k.line('M-4 97L58 146H422L484 97', '#dcae6c', 13) +
            k.line('M-4 93L58 141H422L484 93', '#fffdf4', 7) +
            k.oval(93, 63, 52, 15, '#e3bd80', 0.8) +
            k.oval(92, 59, 49, 13.5, '#fffdf4') +
            k.oval(92, 59, 33, 8.5, '#f3dcae') +
            k.oval(92, 57, 30, 7.5, '#fffdf4') +
            k.at(218, 86, crack(k), { scale: 0.8 }) +
            k.at(366, 85, crack(k), { scale: 0.52 })
        ) +
        k.at(92, 58, lamp(k), { angle: swing, scale: 0.92 }) +
        k.at(254, mat, trampoline(k, dent + dentToo, dent > dentToo ? -40 : 50)) +
        k.burst(218, 102, 76, k.span(t, big[0], big[0] + 0.12), {
          count: 9,
          from: 0.24,
          to: 0.76,
          width: 9,
        }) +
        k.burst(366, 96, 50, k.span(t, small[0], small[0] + 0.1), {
          count: 7,
          from: 0.24,
          to: 0.76,
          width: 7,
        }) +
        who(1, x2, upToo - dentToo - 0.5 * dent, sizeToo, child, hangs[1] ? 5 * k.swing(t, 2) : 0) +
        who(0, x1, up - dent, size, grown, 3 * struggles) +
        k.at(254, mat, rim(k)) +
        crumbs.join('')
      );
    },
  },

  // One drop, two drops, and then somebody has moved in. This is what comes of a bucket that is left
  // standing under a leak for too long.
  wiadro: {
    ms: 6200,
    still: 0.56,
    draw(t, k) {
      const paints =
        k.gradient('whale', ['#8fc6f5', '#4f94dd', '#2f67b5']) +
        k.gradient('bucket', ['#ff9478', '#ee5f45', '#c33c34']) +
        k.gradient('pool', ['#9fd6f7', '#5aa9e6', '#3a7fc4'], 'x2="0" y2="1"');
      const [first, second, rises, blows, dives, waves, gone] = [
        0.085, 0.19, 0.29, 0.41, 0.68, 0.745, 0.905,
      ];
      const up = k.pop(t, rises, rises + 0.11) * (1 - k.ramp(t, dives, dives + 0.07));
      const tail = k.pop(t, waves, waves + 0.09) * (1 - k.ramp(t, gone - 0.05, gone));
      const jet = k.pop(t, blows, blows + 0.09) * (1 - k.ramp(t, dives - 0.045, dives));
      const full = k.ramp(t, 0.36, blows) * (1 - k.ramp(t, blows, blows + 0.05));
      const jolt =
        k.shake(t, rises, rises + 0.14, 3) + 0.6 * k.shake(t, dives + 0.05, dives + 0.16, 2);
      const stirs = k.hold(t, 0.225, 0.25, 0.28, 0.3) * k.swing(t, 34);

      const falls = (at) => {
        const u = k.span(t, at - 0.085, at);
        return u > 0 && u < 1 ? k.at(240, k.lerp(-30, 176, u * u), drop(k), { scale: 1.1 }) : '';
      };
      const ring = (at, wide, long = 0.12) => {
        const u = k.span(t, at, at + long);
        return u > 0 && u < 1
          ? `<ellipse cy="-140" rx="${k.n(8 + wide * u)}" ry="${k.n(1.5 + 0.17 * wide * u)}" fill="none" stroke="#ffffff" stroke-width="4" opacity="${k.n(1 - u)}"/>`
          : '';
      };
      const splash = (at, count, far, long = 0.13) =>
        range(count)
          .map((i) => {
            const u = k.span(t, at, at + long);
            const a = (i / (count - 1) - 0.5) * 2;
            return u > 0 && u < 1
              ? k.at(
                  240 + far * a * (0.4 + 0.6 * u) + 30 * a,
                  178 - (150 - 60 * Math.abs(a)) * u + 190 * u * u,
                  drop(k),
                  { scale: (0.5 - 0.14 * ((i * 2) % 3)) * (1 - 0.5 * u) }
                )
              : '';
          })
          .join('');
      const bubbles = range(5).map((i) => {
        const u = k.span(t, 0.21 + 0.015 * i, 0.27 + 0.015 * i);
        return u > 0 && u < 1
          ? k.oval([-30, 22, -4, 38, -46][i], -142, 9 * u, 6 * u, '#ffffff', 0.8 * (1 - u * u))
          : '';
      });
      const breath = k.swing(t, 4);
      const guest =
        (up > 0.02
          ? k.at(
              0,
              112 * (1 - up) + 1.5 * breath,
              k.at(0, -96, fountain(k, t, jet)) +
                whale(k, {
                  full,
                  joy: k.hold(t, blows + 0.015, blows + 0.045, dives - 0.03, dives - 0.005),
                  shut: Math.max(k.beat(t, 0.375, 0.42), k.ramp(t, dives, dives + 0.03)),
                  look: [0, k.lerp(-0.9, 0.2, k.ramp(t, 0.33, 0.37))],
                })
            )
          : '') +
        (tail > 0.02
          ? k.at(0, 120 * (1 - tail) + 10, fluke(k), { angle: 13 * k.swing(t, 11) * tail })
          : '');
      // The flippers fold over the rim as soon as it is high enough.
      const over = k.ramp(up, 0.45, 0.98);
      const paws =
        over > 0.02
          ? both((side) =>
              k.at(side * k.lerp(66, 82, over), k.lerp(-140, -146, over), flipper(k, side), {
                angle: side * (-3 * breath - 75 * (1 - over)),
                scale: 0.3 + 0.7 * over,
              })
            )
          : '';
      return (
        k.backdrop('butter') +
        paints +
        k.at(
          240,
          326,
          bucket(k, t, {
            guest,
            front: paws,
            lift:
              0.55 * k.beat(t, rises, rises + 0.1) + 0.3 * k.beat(t, dives + 0.04, dives + 0.12),
            wave:
              ring(first, 80) + ring(second, 80) + ring(gone - 0.02, 90, 0.11) + bubbles.join(''),
          }),
          { angle: 1.6 * jolt + 0.8 * stirs, sx: 1 + 0.035 * jolt, sy: 1 - 0.035 * jolt }
        ) +
        falls(first) +
        falls(second) +
        splash(first, 3, 22) +
        splash(second, 3, 22) +
        splash(rises + 0.01, 7, 108) +
        splash(gone - 0.03, 5, 60, 0.115)
      );
    },
  },
  // Two pieces of cheese make a splendid cat. Only the shadow looks back all of a sudden. Off with the
  // light! And then there are still two eyes in the dark.
  latarka: {
    ms: 6500,
    still: 0.585,
    draw(t, k) {
      const paints =
        k.gradient('wall', ['#7d5fa6', '#553f86', '#39295f']) +
        k.gradient('torch', ['#ff9478', '#ee5f45', '#c33c34'], 'x2="0" y2="1"') +
        k.gradient('fur', ['#b6c2e8', '#8b9ac9', '#6572a3']) +
        k.halo('shine', '#fffef2', 1) +
        `<linearGradient id="${k.id('beam')}" gradientUnits="userSpaceOnUse" x1="250" y1="224" x2="380" y2="130"><stop stop-color="#fff7c9" stop-opacity=".95"/><stop offset="1" stop-color="#fff2b0" stop-opacity=".42"/></linearGradient>`;
      const [clicks, lands, wakes, sees, flees, off] = [0.07, 0.21, 0.47, 0.53, 0.655, 0.755];
      const on = k.ramp(t, clicks, clicks + 0.025) * (1 - k.ramp(t, off, off + 0.025));
      const cast = k.ramp(t, lands, lands + 0.09);
      const alive =
        k.ramp(t, wakes, wakes + 0.035) *
        (1 - k.beat(t, 0.85, 0.885)) *
        (1 - k.ramp(t, 0.925, 0.95));
      const grin = k.ramp(t, sees + 0.005, sees + 0.05);
      const fun = k.hold(t, 0.29, 0.32, wakes - 0.02, wakes + 0.01);
      const sway = fun * k.swing(k.span(t, 0.29, 0.47), 3);
      const fear = k.hold(t, sees, sees + 0.012, 0.95, 0.98);

      // From the switch of the torch down into the light, and much faster back again.
      const [perch, stand] = [
        [118, 226],
        [322, 324],
      ];
      const there = t < 0.4 ? k.ramp(t, 0.13, lands) : 1 - k.span(t, flees, off);
      const hop =
        14 * k.beat(t, 0.03, clicks + 0.012) +
        (t < 0.4 ? 64 : 104) * 4 * there * (1 - there) +
        12 * k.beat(t, sees, sees + 0.04);
      const place = perch.map((v, i) => k.lerp(v, stand[i], there));
      const squash =
        k.beat(t, lands - 0.01, lands + 0.05) +
        k.beat(t, off - 0.01, off + 0.05) +
        k.beat(t, 0.62, flees + 0.01) +
        k.beat(t, 0.1, 0.14);
      const trembles = 1.6 * fear * k.swing(t, 60);

      // The light falls on the wall as a disc, and its beam touches the edge of the disc.
      const spot = [382, 122, 86, 94];
      const beam = 'M238 162L352 33L424 205L268 274Z';
      const bricks = [
        [44, 52],
        [96, 52],
        [70, 74],
        [208, 40],
        [234, 62],
        [182, 62],
        [440, 236],
        [412, 258],
        [464, 258],
        [58, 158],
        [32, 180],
      ].map(([x, y]) => k.pill(x, y, 46, 16, 5));
      const wall = (art) =>
        k.clip(
          k.d`M${spot[0] - spot[2]} ${spot[1]}A${spot[2]} ${spot[3]} 0 1 1 ${spot[0] + spot[2]} ${spot[1]}A${spot[2]} ${spot[3]} 0 1 1 ${spot[0] - spot[2]} ${spot[1]}Z`,
          art
        );
      const cat = [spot[0] - 2 + 9 * sway, spot[1] + 54 + 140 * (1 - cast)];
      return (
        k.backdrop('night', { shape: false }) +
        paints +
        k.path('M0 0H480V290Q240 276 0 290Z', 'wall') +
        k.path(bricks.join(''), '#9c82c9', 0.35) +
        (on > 0.01
          ? k.at(
              0,
              0,
              k.path(beam, 'beam') +
                k.oval(...spot, '#ffe798') +
                wall(
                  k.oval(...spot, 'shine') +
                    k.at(...cat, shadowCat(k, { alive, grin }), { angle: 5 * sway, scale: 0.69 })
                ) +
                k.oval(326, 316, 130, 20, 'glow', 0.4),
              { opacity: on }
            )
          : '') +
        k.shadow(130, 324, 118) +
        k.at(196, 326, wedge(k), { scale: 1.12, sx: 1.9, sy: 0.92 }) +
        k.at(250, 224, torch(k, on), { angle: -15, scale: 1.1 }) +
        k.shadow(place[0], there > 0.5 ? 324 : 400, 25, there) +
        k.at(
          place[0] + trembles,
          place[1] - hop,
          mouse(k, t, {
            up: k.ramp(t, lands + 0.01, 0.285) * (1 - k.ramp(t, flees, flees + 0.04)),
            joy: fun,
            gasp: fear,
            look: [k.lerp(0.2, 1, fear), k.lerp(0, -0.6, fear)],
          }),
          { scale: 0.8, angle: 7 * sway, sx: 1 + 0.12 * squash, sy: 1 - 0.14 * squash }
        ) +
        (on < 0.99 ? k.path('M0 0H480V360H0Z', '#1c2049', 0.42 * (1 - on)) : '') +
        (on < 0.6 && t > 0.5 ? k.at(...cat, catEyes(k, alive), { scale: 0.69 }) : '')
      );
    },
  },
  // It comes along the wire, and one can see where it is by the feathers. The third one is clever and
  // jumps. But whoever laughs first …
  prąd: {
    ms: 6500,
    still: 0.38,
    draw(t, k) {
      const [first, second, jump, back] = [0.13, 0.27, 0.425, 0.7];
      const wire = (x) => 250 + 80 * ((x + 10) / 500) * (1 - (x + 10) / 500);
      const places = [98, 218, 386];
      const size = 1.12;
      const zaps = [first, second, back].map((at) =>
        k.hold(t, at, at + 0.012, at + 0.118, at + 0.145)
      );
      const soots = [first, second, back].map((at) => k.hold(t, at + 0.1, at + 0.14, 0.93, 0.975));
      const airs = 92 * k.beat(t, jump, jump + 0.13);
      const laughs = k.hold(t, 0.575, 0.59, back - 0.01, back);
      const glance = [
        [k.lerp(0, 1, k.hold(t, 0.38, 0.41, 0.56, 0.6)) - k.hold(t, 0.06, 0.09, 0.12, 0.13), 0],
        [k.lerp(-k.hold(t, 0.07, 0.1, 0.25, 0.26), 1, k.hold(t, 0.4, 0.42, 0.56, 0.6)), 0],
        [-k.hold(t, 0.09, 0.12, 0.42, 0.45), k.hold(t, jump, jump + 0.02, jump + 0.1, jump + 0.12)],
      ];
      const fears = [
        k.hold(t, 0.07, 0.1, 0.13, 0.14),
        k.hold(t, 0.15, 0.17, 0.27, 0.28),
        k.hold(t, 0.16, 0.2, 0.52, 0.55),
      ];
      const tones = [
        ['#a9dcfb', '#5fb0ea', '#3a83c6'],
        ['#ffa184', '#ee6a50', '#c8443a'],
        ['#a5e0a2', '#5db877', '#388862'],
      ];
      const feathers = tones.map((stops, i) =>
        k.gradient(
          'bird' + i,
          stops.map((c, j) =>
            k.blend(
              k.blend(c, ['#7a7184', '#565064', '#3b364a'][j], 0.72 * soots[i] * (1 - zaps[i])),
              '#fff3b0',
              0.3 * zaps[i]
            )
          )
        )
      );
      const paints = feathers.join('') + k.halo('spark', '#fff1a0', 0.75);

      // It runs fast between the birds and stays for a moment in each of them.
      const runs = track(k, t, [
        [0.06, -60],
        [first, places[0]],
        [first + 0.06, places[0]],
        [second, places[1]],
        [second + 0.05, places[1]],
        [0.365, 298],
        [0.4, 302],
        [0.53, 570],
        [0.63, 570],
        [back, places[2]],
      ]);
      const left = t > 0.6;
      const inside = [0, 1, 2].some((i) => zaps[i] > 0.05 && Math.abs(runs - places[i]) < 16);
      const shown = (t > 0.06 && t < 0.53) || (t > 0.64 && t < back + 0.005);
      const sag = (x) =>
        zaps.reduce(
          (sum, zap, i) => sum + 9 * zap * Math.max(0, 1 - Math.abs(x - places[i]) / 120),
          0
        );
      const along = (from, to) =>
        range(25)
          .map((i) => {
            const x = k.lerp(from, to, i / 24);
            return k.d`${i ? 'L' : 'M'}${x} ${wire(x) + sag(x)}`;
          })
          .join('');
      const line = along(-10, 490);
      // The wire glows from where it came in to where it is.
      const live = [
        [k.hold(t, 0.06, 0.07, 0.49, 0.53), -10],
        [k.hold(t, 0.64, 0.65, back + 0.11, back + 0.145), 490],
      ]
        .map(([on, from]) => {
          if (on < 0.02) return '';
          const way = along(from, k.lerp(from, Math.max(-10, Math.min(490, runs)), 1));
          return k.line(way, '#ffd23a', 17, 0.28 * on) + k.line(way, '#fff2a8', 5, on);
        })
        .join('');
      const sparks = zaps
        .map((zap, i) => {
          if (zap < 0.05) return '';
          const [x, y] = [places[i], wire(places[i]) - 44 * size];
          return range(7)
            .map((j) => {
              const a = (2 * Math.PI * (j + 0.5)) / 7 + 0.35 * k.swing(t, 14, 0.3 * j);
              const reach = 86 + 7 * k.swing(t, 17, 0.21 * j);
              const flash = 'M-3-17L5-4L-1-3L4 16L-6 2L0 1Z';
              return k.at(
                x + reach * Math.sin(a),
                y - reach * Math.cos(a),
                k.line(flash, '#ffd23a', 6) + k.path(flash, '#fffbe0'),
                {
                  angle: (180 * a) / Math.PI,
                  scale: zap,
                }
              );
            })
            .join('');
        })
        .join('');
      const birds = places.map((x, i) => {
        const shiver = zaps[i] * 2.4 * k.swing(t, 70) + 1.2 * fears[i] * k.swing(t, 48);
        const lift = i === 2 ? airs : 0;
        return (
          (zaps[i] > 0.02 ? k.oval(x, wire(x) - 44 * size, 136, 128, 'spark', zaps[i]) : '') +
          k.at(
            x + shiver,
            wire(x) + sag(x) - lift - 5 * laughs * (i === 2 ? Math.abs(k.swing(t, 14)) : 0),
            sitter(k, t, 'bird' + i, {
              zap: zaps[i],
              soot: soots[i],
              fear: fears[i],
              joy: i === 2 ? laughs : 0,
              look: glance[i],
              shut:
                k.beat(t, 0.02 + 0.012 * i, 0.05 + 0.012 * i) +
                (soots[i] > 0.5 ? k.beat(t, 0.86 + 0.02 * i, 0.89 + 0.02 * i) : 0),
              flap:
                i === 2
                  ? Math.max(airs / 92, 0.7 * laughs) + 0.3 * k.swing(t, 20) * (airs / 92)
                  : 0.2 * fears[i],
            }),
            { scale: size, angle: fears[i] * (i === 2 ? 7 : 5) * (1 - zaps[i]) }
          )
        );
      });
      // Far away, where it comes from.
      const pylon = (x, y, h) =>
        k.at(
          x,
          y,
          k.line(
            'M-15 0L-5-62L-3-100M15 0L5-62L3-100M-15 0L7-34M15 0L-7-34M-7-34L5-62M7-34L-5-62M-24-66H24M-17-84H17',
            '#20245a',
            2.6,
            0.75
          ),
          { scale: h / 100 }
        );
      const smoke = [first, second, back].flatMap((at, i) =>
        [0, 0.07, 0.15, 0.23].map((later, j) => {
          const u = k.span(t, at + 0.12 + later, at + 0.27 + later);
          return at + 0.27 + later > 1
            ? ''
            : k.puff(
                places[i] + 8 * Math.sin(5 * u + 2 * j),
                wire(places[i]) - 110 - 60 * u,
                23,
                u,
                {
                  tone: '#d9d3e6',
                  opacity: 0.75,
                }
              );
        })
      );
      return (
        k.backdrop('night', { ground: 322 }) +
        pylon(394, 322, 284) +
        pylon(296, 324, 140) +
        paints +
        k.at(394, 92, warning(k)) +
        k.at(0, 3, k.line(line, '#17193a', 9)) +
        k.line(line, '#4a4f80', 7) +
        k.at(0, -1.5, k.line(line, '#98a0d4', 2.4)) +
        live +
        birds.join('') +
        sparks +
        (shown && !inside
          ? k.at(runs, wire(runs) - 3, bolt(k, k.swing(t, 34)), {
              angle: left ? -8 : 8,
              sx: left ? -1 : 1,
              scale: 1.1,
            })
          : '') +
        smoke.join('')
      );
    },
  },
  // Nought, one, two: here it is, the second floor. Whoever lives on it was not expecting anybody.
  piętro: {
    ms: 6500,
    still: 0.63,
    draw(t, k) {
      const paints =
        k.gradient('glass', ['#d9f1fd', '#8cc7ee'], 'x2="0" y2="1"') +
        k.gradient('block', ['#fbf7f2', '#e6e3ea', '#bfc3d6']);
      const counts = [0.07, 0.14, 0.21];
      const [grabs, pulls, sees, ducks, shut] = [0.27, 0.32, 0.53, 0.755, 0.83];
      const out = k.pop(t, pulls, pulls + 0.11) * (1 - k.span(t, shut - 0.06, shut) ** 2);
      const near = 1 + 0.26 * out;
      const [ex, ey] = house.eye;
      const far = (x, y, v = near) => [ex + (x - ex) * v, ey + (y - ey) * v];
      const slam = k.shake(t, shut, shut + 0.09, 3);

      const [left, right, top] = [
        240 - house.wide / 2 + 5,
        240 + house.wide / 2 - 5,
        house.floors[2],
      ];
      const box = [[left, top + 3], [right, top + 3], far(right, top + 5), far(left, top + 5)];
      const [, edge] = far(0, top);
      const [, low] = far(0, top + house.high);

      const act =
        t < sees
          ? ['talk', (2.5 * k.span(t, 0.3, sees)) % 1]
          : ['try_again', 0.33 * k.ramp(t, sees, sees + 0.05) + 0.025 * k.swing(t, 5)];
      const sinks =
        110 * (1 - k.ramp(t, pulls + 0.01, pulls + 0.08)) +
        140 * k.ramp(t, ducks - 0.03, ducks + 0.02);
      const jumps = 26 * k.pop(t, sees, sees + 0.07);
      const guest = {
        x: 236,
        y: edge + 88 + sinks - jumps,
        height: 196,
        shadow: 0,
        lean: t < sees ? 3 * k.swing(t, 10) : 0,
      };
      const foam = [
        [-80, 4, 14],
        [-62, -7, 19],
        [-39, -2, 18],
        [-15, -5, 17],
        [10, -1, 18],
        [36, -6, 20],
        [60, -3, 18],
        [80, 4, 14],
      ]
        .map(([x, y, r], i) =>
          k.disc(240 + x * near * 0.98, edge + y + 6 + 1.5 * k.swing(t, 3, 0.17 * i), r)
        )
        .join('');

      const lights = counts.map(
        (at, i) =>
          k.pop(t, at, at + 0.04) *
          (i < 2 ? 1 - k.ramp(t, counts[i + 1], counts[i + 1] + 0.03) : 1 - k.ramp(t, 0.86, 0.92))
      );
      const numbers = house.floors.map((y, i) => {
        const on = lights[i] ?? 0;
        const [px, py] = [92 - 8 * on, y + house.high / 2];
        return k.at(
          px,
          py,
          (on > 0.02 ? k.at(0, 0, k.solid(k.disc(0, 0, 29), 'coral', 5), { scale: on }) : '') +
            k.write(String(i), 0, 0, 38, on > 0.5 ? '#fffaf0' : '#3f7b69', 24),
          { scale: 1 + 0.18 * on }
        );
      });

      // The paw counts at the edge of the house, then it reaches for the knob.
      const step = counts.reduce((sum, at) => sum + k.ramp(t, at - 0.045, at), 0) - 1;
      const row = Math.max(0, step);
      const [kx, ky] = far(240, top + house.high / 2);
      const reach = k.span(t, grabs - 0.035, grabs) ** 1.6;
      const leaves = k.ramp(t, sees + 0.02, sees + 0.08);
      const comes = 1 - k.ramp(t, 0, 0.05);
      const paw =
        t < grabs
          ? k.hand(
              k.lerp(332, 276, reach) +
                190 * comes -
                8 * counts.reduce((sum, at) => sum + k.beat(t, at - 0.02, at + 0.025), 0),
              292 - house.high * row,
              74,
              { pose: 'point', whose: 'rudek', angle: -90 }
            )
          : k.hand(kx + 4 + 48 * (1 - k.span(t, grabs, grabs + 0.03)) ** 2 + 260 * leaves, ky, 78, {
              pose: 'grab',
              whose: 'rudek',
              angle: -90 + 20 * out,
            });
      const closed = out < 0.01;
      return (
        k.backdrop('mint') +
        paints +
        k.at(
          240,
          322,
          k.at(
            -240,
            -322,
            k.shadow(244, 322, 128) +
              // A flat roof with an aerial and the house of the lift: a block, and not an old house.
              k.line('M186 78V34M172 40H200M176 50H196', '#7b8aa0', 4.5) +
              k.solid(k.pill(290, 60, 56, 36, 4), 'block', 5) +
              k.solid(k.pill(290, 41, 66, 9, 4), 'paper', 3) +
              k.path(k.pill(290, 62, 26, 16, 3), 'glass') +
              front(k, house.floors[0], 'block', true) +
              front(k, house.floors[1], 'block') +
              front(k, house.floors[3], 'block') +
              k.solid(k.pill(240, 80, 216, 13, 5), 'paper', 3)
          ),
          { sx: 1 + 0.012 * slam, sy: 1 - 0.016 * slam }
        ) +
        numbers.join('') +
        (closed
          ? ''
          : k.clip(
              k.d`M${left - 5} ${low - 20}H${right + 5}V322H${left - 5}Z`,
              k.path(
                k.pill(246, low, house.wide * near, 34, 10),
                '#4a1533',
                0.24 * Math.min(1, out)
              )
            ) +
            k.path(k.soft(box, 3), '#7d4434') +
            k.path(
              k.soft([box[0], box[1], [right + 1, top + 14], [left - 1, top + 14]], 2),
              '#4a2030',
              0.45
            ) +
            k.clip(
              k.d`M0-60H480V${edge + 20}H0Z`,
              k.actor('karolina', ...act, guest) +
                k.at(
                  316,
                  edge - 13 + 2 * k.swing(t, 3, 0.4) + 60 * (1 - Math.min(1, out)),
                  rubberDuck(k),
                  { angle: 7 * k.swing(t, 3) + 18 * k.shake(t, sees, sees + 0.12, 2) }
                ) +
                k.path(foam, '#d3e6f3') +
                k.at(-2, -3, k.path(foam, '#ffffff'))
            )) +
        k.at(ex, ey, k.at(-ex, -ey, front(k, top, 'coral')), { scale: near }) +
        (leaves < 1 ? paw : '')
      );
    },
  },
  // Where the street was, he floats home. The only dry place in a flood is a bath, and the coffee is
  // still warm. Down there the traffic goes on, only with other drivers.
  powódź: {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('enamel', ['#ffffff', '#fdf6ee', '#dfd3dc'], 'x2=".3" y2="1"') +
        k.gradient('flood', ['#74c1f2', '#3f8cd6', '#235da8'], 'x2="0" y2="1"') +
        k.gradient('pane', ['#fff6cf', '#ffd98a'], 'x2="0" y2="1"') +
        k.gradient('pale', ['#c3ccee', '#a9b6e2', '#8fa0d2'], 'x2="0" y2="1"') +
        k.gradient('heavy', ['#a5b1de', '#8796cb', '#7182b9'], 'x2="0" y2="1"');
      const [street, level, long] = [350, 214, 800];
      const waving = (tone, flip, shift) =>
        k.bird(flip ? 22 : -22, 2, 38, {
          tone,
          flip,
          wing: 0.5 + 0.5 * k.swing(t, 9, shift),
          open: Math.max(0, k.swing(t, 9, shift)),
        });
      // The street, one house after another. It goes past from right to left.
      const town = [
        [
          52,
          () =>
            townHouse(k, {
              wall: '#ffe2ae',
              top: 'red',
              door: 'teal',
              guest: waving('coral', false, 0),
            }),
        ],
        [226, () => streetLamp(k)],
        [
          428,
          () =>
            townHouse(k, {
              wall: '#cfe6d6',
              top: 'plum',
              door: 'coral',
              chimneyAt: -38,
              guest: waving('sky', true, 0.7),
            }),
        ],
        [566, () => roadSign(k)],
        [
          690,
          () =>
            townHouse(k, {
              wall: '#ffd0c4',
              top: 'teal',
              door: 'plum',
              guest: waving('gold', true, 0.4),
            }),
        ],
      ];
      // Where something is that goes past, and comes back after `all` pixels. In the still at its place.
      const passes = (x0, all) => all * k.after((x0 + 150) / all - (t - 0.4), 0) - 150;
      const row = town.map(([x0, art]) => {
        const x = passes(x0, long);
        return x > -92 && x < 572 ? k.at(x, street, art()) : '';
      });
      const back = [
        [-60, 80, 50],
        [40, 66, 40],
        [130, 84, 54],
        [250, 60, 34],
        [330, 96, 58],
        [440, 72, 42],
      ].map(([x0, w, h]) => {
        const x = passes(x0, 660);
        return k.d`M${x - w / 2} 360V${176 - 0.35 * h}L${x} ${176 - h}L${x + w / 2} ${176 - 0.35 * h}V360Z`;
      });

      const bob = k.swing(t, 3);
      const rock = 2.4 * k.swing(t, 3, 0.2);
      const cat = { x: 6, y: 60, height: 194, shadow: 0, lean: -0.7 * rock };
      const boat = k.at(
        236,
        182 + 4 * bob,
        bath(k, k.actor('rudek', 'signature', k.span(t, 0.12, 0.72), cat)),
        { angle: rock }
      );
      const duckY = level - 3 + 3 * k.swing(t, 3, 0.35);

      // Who is on the road now.
      const drives = (from, to) => -110 + 700 * k.span(t, from, to);
      const carX = drives(0.12, 0.72);
      const bubbles = range(5).map((i) => {
        const u = (5 * t + i / 5) % 1;
        return carX > -100 && carX < 580
          ? k.d`M${carX - 74 - 30 * u} ${street - 22 - 46 * u + 3 * k.swing(u, 2)}v.1`
          : '';
      });
      const swimmers = [
        [0.62, 0.98, 268, 0.9, 'coral', 'pink'],
        [0.7, 1.06, 300, 0.7, 'leaf', 'teal'],
      ].map(([from, to, y, size, tone, fins]) => {
        const u = k.after(t, from) / (to - from);
        return u < 1
          ? k.at(-50 + 580 * u, y + 7 * k.swing(u, 3), fish(k, tone, fins), {
              scale: size,
              angle: 6 * k.swing(u, 3, 0.25),
            })
          : '';
      });
      const crests = [
        [40, 246, 30],
        [190, 300, 36],
        [330, 262, 34],
        [470, 312, 30],
        [560, 238, 34],
      ].map(([x0, y, w]) => k.d`M${passes(x0, 660)} ${y}q${w / 4} -6 ${w / 2} 0t${w / 2} 0`);
      return (
        k.backdrop('sky', { to: 'lilac', by: 0.55, ground: 0 }) +
        paints +
        k.path(back.join(''), '#a9b9e6', 0.8) +
        // One dark front of clouds, with a paler one behind it.
        k.path(
          'M-10-10H490V52C470 70 440 66 430 50C412 72 372 70 362 50C344 70 304 70 292 50C276 72 236 70 226 50C208 70 168 70 156 50C140 72 100 70 90 50C72 68 34 68 22 48C10 60-2 58-10 50Z',
          'pale'
        ) +
        k.path(
          'M-10-10H490V26C480 40 462 40 452 28C436 48 398 48 386 26C370 46 330 46 320 26C300 48 262 46 250 26C236 46 196 46 186 26C168 46 130 46 118 26C104 48 64 46 54 26C40 42 8 42-10 28Z',
          'heavy'
        ) +
        row.join('') +
        k.path(k.d`M0 ${street - 4}H480V360H0Z`, '#8a86a8') +
        k.rain(t, { count: 28, ground: level + 8 }) +
        k.line(k.d`M122 ${180 + 4 * bob}Q112 ${230 + 3 * bob} 80 ${duckY - 14}`, '#fff3dc', 4) +
        boat +
        k.at(56, duckY, rubberDuck(k), { scale: 1.6, angle: 5 * k.swing(t, 3, 0.1) }) +
        waves(k, level, 7, 96, 5 * t, 'flood', 0.6) +
        k.line(crests.join(''), '#d6eefc', 4.5, 0.5) +
        k.line(bubbles.join(''), '#e9f8ff', 9, 0.85) +
        k.at(carX, street + 2 - 1.5 * Math.abs(k.swing(t, 12)), car(k, t)) +
        swimmers.join('') +
        waves(k, level + 1, 7, 96, 5 * t, 'flood', 0.16) +
        k.line(
          (() => {
            const from = -96 - 96 * ((5 * t) % 1);
            return (
              k.d`M${from} ${level}` +
              range(8)
                .map(() => 'q24-7 48 0t48 0')
                .join('')
            );
          })(),
          '#e9f8ff',
          5,
          0.9
        )
      );
    },
  },
  // One after the other, all night long. Everyone has a style of its own, but nobody turns back.
  kapać: {
    ms: 6500,
    still: 0.648,
    draw(t, k) {
      const paints =
        k.gradient('water', ['#c4e9ff', '#6bb8f2', '#3280d2']) +
        k.gradient('pool', ['#a9dcfa', '#5fafe9', '#3b83cb'], 'x2="0" y2="1"') +
        k.gradient('enamelled', ['#ffffff', '#fdf4e6', '#ecd6c4']);
      const [hole, water] = [78, 264];
      const size = 1.12;
      const count = 5;
      const [leaves, lands, up, gone] = [0.2, 0.267, 0.32, 0.49];
      const styles = [
        { trunks: 'coral', style: 'swan' },
        { trunks: 'gold', style: 'nose' },
        { trunks: 'leaf', style: 'cheer' },
        { trunks: 'plum', style: 'ball' },
        { trunks: 'coral', style: 'cheer' },
      ];
      const drops = styles.map((one, i) => ({ ...one, age: k.after(t, i / count) }));

      // How each of them falls, for u from 0 to 1.
      const falls = {
        cheer: (u) => ({
          left: [-32, -26 + 4 * k.swing(u, 4)],
          right: [32, -26 - 4 * k.swing(u, 4)],
          joy: 1,
          kick: u,
          angle: 6 * k.swing(u, 1),
        }),
        nose: (u) => ({ left: [-32, -14], right: [3, 9], ouch: 1, kick: 2 * u, angle: -5 }),
        ball: (u) => ({ left: [-8, 32], right: [8, 32], shut: 1, angle: 360 * u, small: 0.9 }),
        swan: (u) => ({
          left: [k.lerp(-40, -6, k.ramp(u, 0.4, 0.8)), k.lerp(-2, -56, k.ramp(u, 0.4, 0.8))],
          right: [k.lerp(40, 6, k.ramp(u, 0.4, 0.8)), k.lerp(-2, -56, k.ramp(u, 0.4, 0.8))],
          shut: 1,
          angle: 180 * k.ramp(u, 0, 0.75),
        }),
      };
      const above = ({ age, trunks, style }) => {
        if (age < 0.018 || age >= lands + 0.02) return '';
        if (age < leaves) {
          // First two eyes, then all of it. It holds on to the edge and gets longer and longer.
          const out = 0.6 * k.pop(age, 0.018, 0.075) + 0.4 * k.ramp(age, 0.11, 0.15);
          const hangs = k.ramp(age, 0.145, leaves);
          const y = hole - 42 + 92 * out + 20 * hangs;
          const grip = (hole - 6 - y) / size;
          return k.clip(
            `M0 ${hole - 5}H480V360H0Z`,
            k.at(
              240,
              y,
              diver(k, {
                trunks,
                long: 0.9 * hangs,
                left: [-23, grip + 3],
                right: [23, grip + 3],
                look: [0.6 * k.swing(k.span(age, 0.06, 0.12), 1), 1],
                gasp: age > 0.135 ? 1 : 0,
              }),
              { scale: size }
            )
          );
        }
        // It goes under, so what is below the water does not show.
        const u = k.span(age, leaves, lands + 0.02);
        const { angle, small = 1, left, right, ...pose } = falls[style](u);
        const y = k.lerp(hole + 70, water + 62, u ** 1.7);
        // It lets go of the edge, and its arms find the right position.
        const free = k.ramp(u, 0, 0.24);
        const arm = (side, [x1, y1]) => [k.lerp(23 * side, x1, free), k.lerp(-65, y1, free)];
        const long = 0.9 * (1 - free);
        const rush = both((side) => k.d`M${240 + 42 * side} ${y - 48}v-26`);
        return k.clip(
          `M0 0H480V${water + 4}H0Z`,
          k.line(rush, '#fffaf0', 5, 0.9 * k.hold(u, 0.15, 0.4, 0.6, 0.8)) +
            k.at(
              240,
              y,
              diver(k, { trunks, long, left: arm(-1, left), right: arm(1, right), ...pose }),
              { angle, scale: size * k.lerp(1, small, free) }
            )
        );
      };
      const wet = ({ age, trunks, style }, i) => {
        if (age < lands || age > gone + 0.04) return '';
        const splash = k.span(age, lands, lands + 0.09);
        const big = { ball: 1.5, nose: 1.1, cheer: 1, swan: 0.65 }[style];
        const ring = (later) => {
          const u = k.span(age, lands + later, lands + later + 0.1);
          return u > 0 && u < 1
            ? `<ellipse rx="${k.n(12 + 78 * u)}" ry="${k.n(2 + 11 * u)}" fill="none" stroke="#ffffff" stroke-width="3.5" opacity="${k.n(0.9 * (1 - u))}"/>`
            : '';
        };
        const side = i % 2 ? 1 : -1;
        const swims = k.pop(age, up, up + 0.05) * (1 - k.ramp(age, gone - 0.03, gone + 0.02));
        const wave = k.swing(age, 16);
        const claps = k.hold(age, up + 0.02, up + 0.04, gone - 0.05, gone - 0.03);
        return (
          ring(0) +
          ring(0.035) +
          (swims > 0.02
            ? k.at(
                side * k.lerp(44, 66, k.ramp(age, up, up + 0.09)),
                66 * (1 - swims) - 16,
                diver(k, {
                  trunks,
                  joy: claps,
                  left: side < 0 ? [-30, -16 - 8 * wave * claps] : [-28, 4],
                  right: side > 0 ? [30, -16 - 8 * wave * claps] : [28, 4],
                }),
                { scale: 0.86, angle: side * 5 }
              )
            : '') +
          (splash > 0 && splash < 1
            ? range(7)
                .map((j) => {
                  const a = (j - 3) / 3;
                  return k.at(
                    a * (26 + 44 * splash) * big,
                    -(118 - 52 * Math.abs(a)) * splash * big + 130 * splash * splash * big,
                    drop(k),
                    { scale: (0.42 - 0.1 * ((j * 2) % 3)) * big * (1 - 0.55 * splash) }
                  );
                })
                .join('')
            : '')
        );
      };
      const hit = drops.reduce((sum, { age }) => sum + k.beat(age, lands - 0.01, lands + 0.05), 0);
      return (
        k.backdrop('peach', { to: 'rose', by: 0.7 }) +
        paints +
        k.at(240, 338, pot(k, drops.map(wet).join('')), {
          sx: 1 + 0.02 * hit,
          sy: 0.92 * (1 - 0.03 * hit),
        }) +
        k.at(253, hole, k.oval(-13, -2, 25, 5, '#3f4a63')) +
        // Who comes later is behind.
        [...drops]
          .sort((a, b) => a.age - b.age)
          .map(above)
          .join('') +
        k.at(253, hole, spout(k))
      );
    },
  },
  // A binder has a hole so that one can pull it out with a finger. Nobody has asked the bookworm in it.
  segregator: {
    ms: 6400,
    still: 0.43,
    draw(t, k) {
      const [pokes, bites, ends] = [0.2, 0.33, 0.82];
      const pulled = k.ramp(t, pokes + 0.02, bites - 0.02) * (1 - k.ramp(t, 0.86, 0.93));
      const jolt = k.shake(t, bites, bites + 0.12, 3);
      const out = k.pop(t, bites - 0.02, bites + 0.04) * (1 - k.ramp(t, ends + 0.03, ends + 0.09));
      const cross = 1 - k.ramp(t, 0.6, 0.64);
      const talk = k.hold(t, bites, bites + 0.01, 0.6, 0.63) * (0.55 + 0.45 * k.swing(t, 13));
      const others = [0.375, 0.5].map(
        (at, i) =>
          k.pop(t, at, at + 0.07) * (1 - k.ramp(t, ends - 0.02 * i, ends + 0.05 - 0.02 * i))
      );
      // Somebody is at home, and sees the finger come.
      const waits =
        k.hold(k.after(t, 0.92), 0, 0.02, 0.255, 0.265) *
        (1 - k.beat(k.after(t, 0.92), 0.06, 0.09)) *
        (1 - k.beat(k.after(t, 0.92), 0.13, 0.16));
      const nods = k.hold(t, 0.62, 0.64, 0.78, 0.8) * k.swing(t, 9);

      // The paw comes, finds the hole, pulls, and is gone much faster than it came.
      const away = k.ramp(t, bites, bites + 0.035);
      const [px, py] = [
        k.lerp(560, 238, k.ramp(t, 0.06, pokes)) +
          84 * away +
          260 * k.ramp(t, 0.455, 0.53) +
          5 * k.swing(t, 40) * k.hold(t, bites + 0.02, bites + 0.03, 0.45, 0.47),
        238 + 8 * pulled - 14 * away,
      ];
      const nightcap = k.at(
        -2,
        -36,
        k.solid('M-22 3C-20-22-2-34 14-30C30-26 40-10 40 6C32-4 26-6 22 3Z', 'teal', 3) +
          k.line('M-23 3Q0-6 23 3', 'paper', 7) +
          k.solid(k.disc(40, 9, 6), 'paper', 2),
        { sx: -1 }
      );
      const glasses =
        k.line(k.disc(-11, -21, 12) + k.disc(11, -21, 12), '#5a3a78', 3.2) +
        k.line('M-1.500-22Q0-24 1.500-22', '#5a3a78', 3.2);
      const [w, h] = [90, 216];
      const row = [
        [-30, 'plum', '1'],
        [60, 'red', '2'],
        [150, 'blue', '3'],
        [330, 'plum', '5'],
        [420, 'gold', '6'],
        [510, 'teal', '7'],
      ].map(([x, tone, sign], i) => {
        const guests = {
          2: () =>
            bookworm(k, 'orange', {
              out: others[0],
              look: [1, -0.1],
              tilt: 7 + 3 * nods,
              worn: nightcap,
              shut: k.beat(t, 0.55, 0.58),
            }),
          3: () =>
            bookworm(k, 'leaf', {
              out: others[1],
              look: [-1, -0.1],
              tilt: -7 - 3 * nods,
              worn: glasses,
              shut: k.beat(t, 0.68, 0.71),
            }),
        };
        return binder(k, x, 302, w - 3, h, tone, sign, guests[i]?.());
      });
      return (
        k.backdrop('butter', { to: 'peach', by: 0.55, ground: 0 }) +
        k.path('M0 300H480V360H0Z', '#e7b083') +
        // The back wall of the shelf is in the shade.
        k.path('M0 56H480V304H0Z', '#c9895a', 0.35) +
        row.join('') +
        k.solid(k.pill(240, 318, 520, 32, 5), 'wood', 8) +
        k.line('M0 308H480', '#f6c894', 4, 0.8) +
        k.at(
          240,
          302 + 9 * pulled,
          k.path(k.pill(6, -112, w + 8, h + 6, 10), '#4a1533', 0.28 * pulled) +
            binder(
              k,
              0,
              0,
              w - 3,
              h,
              'leaf',
              '4',
              watcher(k, waits, k.ramp(t, 0.09, 0.13)) +
                bookworm(k, 'pink', {
                  out,
                  look: [k.lerp(0.9, k.swing(t, 2.5, 0.3), k.ramp(t, 0.52, 0.56)), 0],
                  cross,
                  talk,
                  shut: k.beat(t, 0.72, 0.75),
                  tilt: 5 * jolt + 2 * k.swing(t, 13) * talk,
                  sway: k.swing(t, 3),
                })
            ),
          { scale: 1 + 0.1 * pulled, angle: 2.2 * jolt }
        ) +
        k.burst(px - 2, py + 2, 32, k.span(t, bites + 0.02, bites + 0.17), {
          count: 7,
          tone: 'red',
          width: 8,
          from: -0.4,
          to: 0.2,
        }) +
        (t < 0.535
          ? k.hand(px, py, 88, { pose: 'point', whose: 'teodor', angle: k.lerp(-82, -58, away) })
          : '')
      );
    },
  },
  // A glass of juice went over. One stroke, and the floor is dry. It is the best mop in the house, as
  // long as it does not shake itself.
  wytrzeć: {
    ms: 6500,
    still: 0.262,
    draw(t, k) {
      const paints = k.gradient('pool', ['#ffcb66', '#fba63a', '#ee8424'], 'x2="0" y2="1"');
      const [starts, ends, shakes, calm] = [0.1, 0.44, 0.6, 0.76];
      const x = track(k, t, [
        [starts, 138],
        [ends, 366],
        [0.55, 250],
        [0.88, 250],
        [0.97, 138],
      ]);
      const speed =
        k.hold(t, starts, starts + 0.05, ends - 0.05, ends) -
        0.7 * k.hold(t, ends, ends + 0.03, 0.52, 0.55);
      const lift =
        46 * k.hold(t, 0.87, 0.91, 0.95, 0.985) +
        26 * k.hold(t, ends + 0.01, ends + 0.03, 0.52, 0.545);
      const fling = k.hold(t, shakes, shakes + 0.02, calm - 0.05, calm);
      const spin = fling * k.swing(k.span(t, shakes, calm), 7);
      const wet = k.ramp(t, starts + 0.03, ends) * (1 - k.ramp(t, shakes + 0.02, calm - 0.02));
      const face = k.hold(t, 0.54, 0.57, 0.86, 0.89) * (1 - fling);

      const [floor, base] = [214, 312];
      const puddle =
        'M34 314C32 294 78 288 132 290C176 276 268 274 314 284C334 288 336 268 352 266C370 264 372 284 398 288C430 291 452 300 450 314C448 336 384 342 314 338C250 350 170 346 122 338C78 342 36 334 34 314Z';
      const gone = t > starts && t < shakes;
      const grows = t < shakes ? 1 : k.ramp(t, shakes + 0.02, calm);
      const water =
        k.at(3, 4, k.path(puddle, '#ffffff', 0.45)) +
        k.solid(puddle, 'pool', [-5, -6], '#c5601a') +
        k.line(
          'M86 306Q108 298 136 300M300 298Q324 294 350 300M340 324Q372 326 404 318',
          '#fff1c4',
          5,
          0.8
        );
      // The edge of what is still wet: it starts behind the mop and soon runs ahead of it.
      const edge = x + k.lerp(-125, 62, k.ramp(t, starts, starts + 0.05));
      const left = gone
        ? t < ends
          ? k.clip(k.d`M${edge} 260Q${edge + 34} ${base} ${edge - 10} 360H480V260Z`, water)
          : ''
        : k.at(250, base, k.at(-250, -base, water), { scale: grows });

      const drops = range(26).map((i) => {
        const at = shakes + 0.01 + 0.11 * ((i * 0.618) % 1);
        const u = k.span(t, at, at + 0.075);
        if (u <= 0 || u >= 1) return '';
        const a = -1.6 + 3.2 * ((i * 0.7549 + 0.3) % 1);
        const far = 110 + 80 * ((i * 0.5698) % 1);
        const [px, py] = [
          250 + (96 + far * u) * Math.sin(a),
          base - 62 - (62 + 1.1 * far * u) * Math.cos(a) + 150 * u * u,
        ];
        return k.at(px, py, drop(k, 'orange'), {
          scale: 0.5 + 0.3 * ((i * 0.53) % 1),
          angle: (180 / Math.PI) * a * (1 - 0.6 * u),
        });
      });
      const gleams = [
        [44, 292, 0.24, 20],
        [92, 324, 0.265, 16],
        [22, 330, 0.28, 11],
        [150, 294, 0.32, 18],
        [226, 322, 0.38, 22],
        [316, 296, 0.47, 18],
        [410, 320, 0.5, 15],
      ].map(([gx, gy, at, r]) => k.sparkle(gx, gy, r * k.beat(t, at - 0.06, at + 0.09)));
      const dry = k.ramp(t, starts + 0.05, starts + 0.1) * (1 - k.ramp(t, shakes, shakes + 0.03));
      const wiped = gone ? Math.min(x, 440) : 440;
      const streak = k.d`M44 304Q${0.5 * (44 + wiped)} 292 ${wiped} 298M58 322Q${0.5 * (58 + wiped)} 314 ${wiped} 320`;

      const size = 0.93;
      const lean = 9 + 9 * speed - 4 * spin;
      const y = base - lift;
      const turn = (lean * Math.PI) / 180;
      const hold = 146;
      const [hx, hy] = [
        x + size * (118 + hold) * Math.sin(turn),
        y - size * (118 + hold * Math.cos(turn)),
      ];
      return (
        k.backdrop('mint', { to: 'sky', by: 0.5, ground: floor }) +
        paints +
        k.line(streak, '#ffffff', 9, 0.5 * dry) +
        left +
        k.at(450, 284, orangeSlice(k), { sy: 0.8, angle: -14 }) +
        k.at(398, 256, tumbler(k), { angle: -7 }) +
        gleams.join('') +
        k.shadow(x, base + 12, 118 - 0.8 * lift, 0.9 - 0.01 * lift) +
        k.at(
          x,
          y,
          k.at(
            0,
            -118,
            k.line('M0 0V-330', '#a8652f', 13) + k.line('M-2.500 0V-330', '#e6aa6e', 6),
            { angle: lean }
          ) +
            mopDog(k, {
              wet,
              drag: speed,
              fling,
              spin,
              face,
              wag: k.swing(t, 14) * (0.35 + 0.65 * face),
              blink: k.beat(t, 0.8, 0.83),
            }) +
            k.at(
              0,
              -120,
              k.solid('M-30 8C-28-10-16-18-13-34H13C16-18 28-10 30 8Q0 16-30 8Z', 'coral', 5),
              { angle: 0.6 * lean }
            ),
          { angle: 1.5 * spin, scale: size }
        ) +
        k.hand(hx, hy, 84, { pose: 'grab', whose: 'szarlotka', angle: 196 }) +
        drops.join('')
      );
    },
  },
};
