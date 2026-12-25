/**
 * Unit 5, the second half: a radio show about excuses. What only lives here comes first, word by word.
 * Below, each picture starts with its idea in a sentence or two.
 */

// Eyes, mouths and brows have the dark brown of the cast.
const brown = '#3a1a10';
const both = (part) => part(-1) + part(1);

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down, `shut` closes the
 * lid, `joy` lets it laugh, `wide` opens it.
 */
function eye(k, x, y, r, { look = [0, 0], shut = 0, joy = 0, wide = 1 } = {}) {
  const lid = (edge, bow) =>
    k.line(
      k.d`M${x - r} ${y + edge * r}Q${x} ${y + bow * r} ${x + r} ${y + edge * r}`,
      brown,
      0.42 * r
    );
  if (joy > 0.5) return lid(0.35, -1.05);
  const open = Math.max(0, 1 - Math.max(shut, 1.8 * joy));
  if (open < 0.2) return lid(-0.1, 0.95);
  const h = 1.15 * r * wide * open;
  const [ix, iy] = [x + 0.26 * r * look[0], y + 0.26 * r * look[1]];
  return (
    k.oval(x, y, r, h, '#fffaf0') +
    k.oval(ix, iy, 0.7 * r, Math.min(0.8 * r, h), brown) +
    k.oval(ix - 0.24 * r, iy - 0.3 * r, 0.24 * r, Math.min(0.26 * r, 0.4 * h), '#ffffff') +
    k.line(
      k.d`M${x - r} ${y - 0.25 * h}C${x - 0.8 * r} ${y - 1.25 * h} ${x + 0.8 * r} ${y - 1.25 * h} ${x + r} ${y - 0.25 * h}`,
      brown,
      0.26 * r
    )
  );
}

// ---- schnąć: a washing line ----

/** A clothes peg that grips the line at 0 0 from above. */
const peg = (k, tone) =>
  both((side) =>
    k.solid(
      k.soft(
        [
          [side, -31],
          [side * 11, -33],
          [side * 8.5, -8],
          [side * 8, 15],
          [side, 17],
        ],
        3.5
      ),
      tone,
      2.2
    )
  ) +
  k.line('M-9.5-9Q0-14 9.5-9', '#7f8b9c', 4.4) +
  k.line('M-9-10Q0-14.6 9-10', '#eef2f4', 1.8);

/** A drop of water around 0 0. */
const drop = (k) =>
  k.path('M0-11C6-3 8 1 8 4A8 8 0 0 1-8 4C-8 1-6-3 0-11Z', 'blue') +
  k.line('M-3.5 3Q-3.5 6-0.5 7.5', '#ffffff', 2.4, 0.85);

/** A sock that hangs by its cuff at 0 0. */
const sock = (k, tone, stripe) => {
  const way = 'M-17-4C-17-8 17-8 17-4L16 40C16 50 24 54 34 58C50 65 48 86 30 87C10 88-17 82-17 58Z';
  return (
    k.solid(way, tone, 6) +
    k.clip(way, k.line('M-24 24H24M-24 42H22M-22 60C-6 62 6 66 14 74', stripe, 8)) +
    k.solid(k.pill(0, 0, 38, 15, 6), stripe, 3)
  );
};

// Where the water leaves him, from the point between his feet: right and up in parts of his height.
const springs = [
  [-0.255, 0.05],
  [0.083, 0.01],
  [0.215, 0.08],
  [-0.114, 0.01],
  [0.05, 0.4],
];
// Drops that sit on his head: x, y and size in the hundredths of the kit.
const beads = [
  [-10, 7, 0.24],
  [9, 12, 0.2],
  [-29, 30, 0.24],
  [-17, 52, 0.26],
  [13, 58, 0.22],
  [25, 45, 0.2],
];

// ---- suszarka: a hairdryer and a chick ----

/**
 * An oval of soft tufts around 0 0. They are `long` in parts of it, not all the same, and the wind blows
 * them to the right.
 */
function fuzz(k, rx, ry, count, long, wind = 0, turn = 0) {
  const step = 1 / count;
  const p = (u, far, push = 0) => {
    const a = 2 * Math.PI * (u + turn);
    return k.d`${rx * (far * Math.sin(a) + push)} ${-ry * far * Math.cos(a)}`;
  };
  const tuft = (_, i) => {
    const a = i * step;
    const own = long * [1, 0.7, 1.15, 0.85, 0.6][i % 5];
    const push = wind * own;
    return (
      `C${p(a, 1 + 0.6 * own, 0.3 * push)} ${p(a + 0.35 * step, 1 + 1.15 * own, push)} ${p(a + 0.72 * step, 1 + own, push)}` +
      `Q${p(a + 0.72 * step, 1 + 0.3 * own, 0.3 * push)} ${p(a + step, 1)}`
    );
  };
  return `M${p(0, 1)}${Array.from({ length: count }, tuft).join('')}Z`;
}

/** A chick with its feet at 0 0. `fluff` 0 is soaking wet, 1 a ball of down. */
function chick(k, t, { fluff, wind = 0, joy = 0, step = 0 }) {
  const f = Math.min(1.1, fluff);
  const dry = Math.min(1, f);
  const [rx, ry] = [k.lerp(24, 66, f), k.lerp(41, 62, f)];
  const cy = -k.lerp(26, 15, dry) - ry;
  const thin = 1 - k.ramp(f, 0.1, 0.45);
  const leg = (side) => {
    const [x, up] = [k.lerp(11, 17, dry) * side + 2, 9 * Math.max(0, side * step)];
    return k.d`M${x} -34V${-3 - up}M${x - 9} ${-2 - up}H${x + 10}`;
  };
  // Three feathers on its head: they hang down, or they stand up.
  const crest = [-1, 0, 1].map((i) => {
    const [px, py] = [2 + 4 * i, cy - ry + 5];
    const sad = [1 + 19 * i, py + 1 - 5 * (1 - i * i)];
    const proud = [2 + 15 * i + 14 * wind, py - 27 + 7 * i * i];
    const tip = sad.map((v, j) => k.lerp(v, proud[j], dry));
    return k.d`M${px} ${py}Q${px + 5 * i + 2 * k.swing(t, 2, 0.1 * i)} ${k.lerp(py - 14, py - 16, dry)} ${tip[0]} ${tip[1]}`;
  });
  const marks = [
    [-46, -20],
    [-40, 22],
    [-8, 42],
    [28, 36],
    [44, 4],
    [36, -32],
    [-8, -44],
  ].map(([x, y]) => k.d`M${(x * rx) / 72 - 5} ${cy + (y * ry) / 66}q5 6 11 1`);
  const face = cy - k.lerp(15, 4, dry);
  const [wide, r] = [k.lerp(9.5, 21, dry), k.lerp(8, 10, dry)];
  const wing = (side) =>
    k.at(
      side * (rx - 4),
      cy + k.lerp(0, 8, dry),
      k.solid('M-2-9C10-14 24-4 26 8C18 12 6 14-3 9Z', '#f3ab33', 3),
      { sx: side, angle: side * k.lerp(74, -12 - 24 * joy + 7 * joy * k.swing(t, 14), dry) }
    );
  const [long, back] = [
    k.lerp(0.04, 0.1 + 0.05 * wind, dry),
    k.lerp(0.04, 0.15 + 0.06 * wind, dry),
  ];
  return (
    k.line(leg(-1) + leg(1), '#e8862c', k.lerp(5.5, 7, dry)) +
    k.line(crest.join(''), '#f0a02c', k.lerp(5, 8, dry)) +
    k.at(0, cy, k.path(fuzz(k, rx + 1, ry + 1, 26, back, wind, 0.02), '#f3ab33')) +
    wing(-1) +
    wing(1) +
    k.at(
      0,
      cy,
      k.solid(fuzz(k, rx, ry, 31, long, wind), 'down', [0.11 * rx, 0.12 * ry], '#e08e25')
    ) +
    k.line(marks.join(''), '#eaa32f', 3.6, 0.8 * dry) +
    k.line(
      k.d`M${-0.62 * rx} ${cy - 0.42 * ry}Q${-0.5 * rx} ${cy - 0.66 * ry} ${-0.28 * rx} ${cy - 0.76 * ry}`,
      '#fffce0',
      k.lerp(4, 8, dry),
      0.8
    ) +
    both((side) => k.oval(3 + side * (wide + 13), face + 15, 8, 5.6, '#ff8f78', 0.85)) +
    both((side) =>
      eye(k, 3 + side * wide, face, r, { joy, look: [-0.7, 0.1], wide: k.lerp(1.12, 1, dry) })
    ) +
    (thin > 0.4
      ? k.line(k.d`M-15 ${face - 11}L-3 ${face - 16}M21 ${face - 11}L9 ${face - 16}`, brown, 3.4)
      : '') +
    k.at(
      3,
      face + 11,
      (joy > 0.5 ? k.path('M-7 2Q0 5 7 2Q5 13 0 13Q-5 13-7 2Z', '#a3341c') : '') +
        k.solid('M-10-2C-4-8 4-8 10-2C6 4 3 7 0 7C-3 7-6 4-10-2Z', 'orange', 2),
      { scale: k.lerp(1, 1.45, dry) }
    )
  );
}

/** A hairdryer that blows to the right, around the middle of its barrel. */
function dryer(k, on) {
  const slots = [-100, -85, -70].map(
    (x, i) => k.d`M${x} ${-24 - 6 * i}Q${x - 12} 0 ${x} ${24 + 6 * i}`
  );
  return (
    k.at(
      -42,
      40,
      k.line('M-6 128Q-6 142-9 152', 'navy', 9) +
        k.solid(k.pill(-6, 126, 24, 22, 7), 'navy', 3) +
        k.solid('M-27-8H27L19 108Q18 122 3 122H-14Q-28 122-28 108Z', 'dryer', 8) +
        k.line('M-17 14L-18 96', '#d9fff6', 5, 0.55) +
        k.solid(k.pill(10, 36, 17, 38, 8), 'navy', 2.5) +
        k.solid(k.pill(10, 45 - 18 * on, 17, 20, 8), 'coral', 2.5)
    ) +
    k.solid('M88-33L128-47Q142-51 142-38V38Q142 51 128 47L88 33Z', 'navy', 7) +
    k.line('M130-34V34', '#7d86b5', 5, 0.7) +
    k.solid(
      'M-62-59C-104-59-128-34-128 0C-128 34-104 59-62 59C-14 59 32 49 84 40V-40C32-49-14-59-62-59Z',
      'dryer',
      11
    ) +
    k.line(slots.join(''), k.ink('teal'), 7, 0.75) +
    k.at(2, 2, k.line(slots.join(''), '#d9fff6', 2.4, 0.5)) +
    k.line('M-86-43C-60-50-20-46 26-36', '#eafffb', 9, 0.75) +
    k.solid(k.pill(84, 0, 20, 90, 8), 'gold', 5)
  );
}

/** The warm air in front of the nozzle, which is at 0 0. */
function air(k, t, on) {
  const beam =
    `<linearGradient id="${k.id('beam')}"><stop stop-color="#fff3c4" stop-opacity=".95"/>` +
    '<stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>';
  const lanes = [-1, 0, 1].map((lane) => {
    const u = (6 * t + 0.37 * (lane + 1)) % 1;
    return k.at(
      6 + 74 * u,
      lane * (26 + 10 * u),
      k.line('M-22 0q11-9 22 0t22 0t22 0', 'orange', 6),
      {
        angle: 5 * lane,
        opacity: k.hold(u, 0, 0.25, 0.6, 1),
      }
    );
  });
  return on > 0.01
    ? k.at(0, 0, beam + k.path('M0-40L176-92V92L0 40Z', 'beam') + lanes.join(''), { opacity: on })
    : '';
}

// ---- cisza: an owl, its tuba and somebody who sleeps in it ----

/** A tuba with its foot at 0 0. `guest` is art around the middle of its bell, which hides its lower part. */
function tuba(k, guest) {
  const tube = (way, width) =>
    k.line(way, '#a8641a', width) +
    k.at(-0.06 * width, -0.07 * width, k.line(way, '#f0a93a', 0.84 * width)) +
    k.at(-0.2 * width, -0.2 * width, k.line(way, '#ffdc7d', 0.3 * width));
  const valve = (x) =>
    k.solid(k.pill(x, -104, 19, 62, 7), 'steel', 4) +
    k.solid(k.pill(x, -141, 8, 22, 3), 'steel', 2) +
    k.solid(k.pill(x, -152, 21, 10, 5), 'coral', 2.5);
  return (
    k.shadow(4, 0, 92) +
    tube('M-60-86C-82-84-88-100-106-112', 14) +
    k.at(-113, -117, k.solid('M-13-12Q0-5 11-5V5Q0 5-13 12Q-18 0-13-12Z', 'steel', 3), {
      angle: 34,
    }) +
    tube('M-34-152C-34-184 8-184 8-152V-92', 22) +
    tube('M-66-128V-66C-66-10 34-10 34-66V-150', 38) +
    tube('M-66-120C-66-190-34-196-34-152V-60C-34-40 6-40 6-60V-96', 24) +
    valve(-22) +
    valve(2) +
    k.solid('M-44-238C-34-196 14-186 14-140V-112H54V-140C54-186 100-196 112-238Z', 'gold', 10) +
    k.line('M-20-214C-2-194 22-182 24-146', '#fff2bf', 7, 0.8) +
    k.oval(34, -238, 80, 21, 'gold') +
    k.oval(34, -239, 80, 19.5, '#ffeaa0') +
    k.oval(34, -237, 69, 15, '#7a4212') +
    k.clip('M-80-420H150V-237H103A69 15 0 0 1-35-237H-80Z', k.at(34, -232, guest))
  );
}

/** Somebody small in a nightcap, asleep, around the middle of its collar. */
function sleeper(k) {
  const cap = 'M-37-37C-34-70-6-84 18-76C40-70 60-52 62-28C50-44 40-46 36-38C16-50-16-50-37-37Z';
  return (
    k.solid(
      'M0-66C30-66 45-44 44-18C43 10 28 24 0 24C-28 24-43 10-44-18C-45-44-30-66 0-66Z',
      'cream',
      6
    ) +
    both((side) => k.oval(24 * side, -10, 9.5, 6.5, '#ff9f8c', 0.85)) +
    both((side) => eye(k, 16 * side, -20, 8.5, { shut: 1 })) +
    k.solid('M-8-11C-4-16 4-16 8-11C5-6 3-4 0-4C-3-4-5-6-8-11Z', 'orange', 2) +
    k.solid(cap, 'teal', 5) +
    k.clip(
      cap,
      k.line(
        'M-26-38C-18-60-4-72 14-80M4-40C10-56 24-66 44-72M34-38C38-48 50-54 68-54',
        '#e9fff4',
        7
      )
    ) +
    k.line('M-38-37C-16-49 16-49 37-38', 'paper', 12) +
    k.at(62, -24, k.solid(k.disc(0, 0, 10), 'paper', 3))
  );
}

// The same wing twice, as the numbers of one outline: it hangs, or it lies across the chest.
const hangs =
  '-66 -114 -86 -120 -106 -102 -106 -74 -106 -48 -96 -22 -82 -8 -70 -24 -58 -50 -57 -78 -56 -94 -58 -108';
const folds =
  '-66 -114 -94 -122 -120 -96 -110 -66 -98 -32 -40 -26 10 -46 24 -56 20 -82 0 -86 -24 -92 -50 -92';

/**
 * An owl with its feet at 0 0. It plays in a band, so it wears white gloves. `hush` lifts a finger to its
 * beak, `full` fills it with air, `gape` opens its eyes wide, `turn` moves its face to the right.
 */
function owl(k, { hush = 0, full = 0, gape = 0, look = [0, 0], shut = 0, turn = 0 }) {
  // The lid comes down over the whole eye, with its edge as a line.
  const [side, middle] = [k.lerp(-18, 7, shut), k.lerp(-40, 33, shut)];
  const edge = k.d`M-25 ${side}Q0 ${middle} 25 ${side}`;
  const oneEye = (which) => {
    const r = 23 + 3 * gape;
    const pupil = (0.52 - 0.1 * gape) * r;
    const [px, py] = [8 * look[0], 7 * look[1]];
    const lid = k.path(edge + 'L40-40H-40Z', '#dfae78') + k.line(edge, brown, 6.5 * shut);
    return k.at(
      34 * which,
      -140,
      k.clip(
        k.disc(0, 0, r),
        k.path(k.disc(0, 0, r), '#fff8e6') +
          k.oval(px, py, 0.78 * r, 0.78 * r, 'gold') +
          k.oval(px, py, pupil, pupil, brown) +
          k.oval(px - 6, py - 7, 5, 5, '#ffffff') +
          (shut > 0.01 ? lid : '')
      )
    );
  };
  const down = (points, tone, opacity) =>
    k.line(points.map(([x, y]) => k.d`M${x - 7} ${y}q7 8 14 0`).join(''), tone, 4.5, opacity);
  const chest = [
    [-24, -78],
    [0, -74],
    [24, -78],
    [-12, -58],
    [13, -58],
    [-26, -42],
    [0, -38],
    [26, -42],
  ];
  const ear = (side) =>
    k.at(
      0,
      0,
      k.solid('M14-188C34-196 56-208 72-234C84-212 88-180 66-154Z', 'plumage', [6 * side, 6]) +
        k.path('M40-186C52-192 62-200 70-212C76-196 76-182 68-168Z', '#6b3d26', 0.5),
      { sx: side }
    );
  const foot = (x) =>
    k.line(k.d`M${x - 11} -2L${x - 7} -12M${x} 0V-12M${x + 11} -2L${x + 7} -12`, 'orange', 9);
  const face =
    both((side) => k.solid(k.disc(33 * side, -140, 38), '#f0cfa0', 5)) +
    k.path('M-28-172Q0-216 28-172Q12-164 0-146Q-12-164-28-172Z', 'plumage') +
    both(oneEye) +
    both((side) => k.oval(47 * side, -109, 11 + 5 * full, 7 + 6 * full, '#ff8f78', 0.8)) +
    k.solid('M-17-124C-8-136 8-136 17-124C15-110 6-102 0-100C-6-102-15-110-17-124Z', 'orange', 3);
  const [from, to] = [hangs.split(' '), folds.split(' ')];
  const at = from.map((v, i) => k.n(k.lerp(Number(v), Number(to[i]), hush)));
  const wing = `M${at.slice(0, 2)}C${at.slice(2, 8)} ${at.slice(8, 14)} ${at.slice(14, 20)} ${at.slice(20)} ${at.slice(0, 2)}Z`;
  // A white glove: one finger up, two folded beside it, the thumb across them. And a golden cuff.
  const glove =
    k.at(
      3,
      5,
      k.path('M-41-14H-22L-6-24V-68A9 9 0 0 1 11-68V-12C28-8 22 22-2 23H-41Z', brown, 0.2)
    ) +
    k.at(-34, 2, k.solid(k.pill(0, 0, 13, 38, 6), 'gold', 3), { angle: 6 }) +
    k.solid('M-30-12C-34 8-24 24-2 23C18 22 24 6 19-10L-22-18Z', 'glove', 5) +
    k.solid(k.pill(2, -35, 18, 80, 9), 'glove', 3.5) +
    k.solid(k.pill(-13, -13, 16, 28, 8), 'glove', 3) +
    k.solid(k.pill(-25, -7, 14, 24, 7), 'glove', 3) +
    k.solid('M20 3C21-7 11-11 2-7L-15-1C-22 3-19 13-11 12L9 13C16 13 19 10 20 3Z', 'glove', 3);
  const resting = k.at(
    80,
    -104,
    k.solid('M-14-8C8-18 26 0 24 34C22 66 6 92-14 100C-26 74-32 20-14-8Z', 'plumage', 6) +
      down(
        [
          [0, 10],
          [8, 28],
          [-10, 30],
          [0, 48],
          [-10, 66],
        ],
        '#e9b985',
        0.55
      ),
    { angle: -8 - 16 * turn }
  );
  return (
    k.shadow(0, 0, 74) +
    foot(-24) +
    foot(24) +
    k.at(
      0,
      0,
      both(ear) +
        k.solid(
          'M0-208C56-208 82-172 84-118C87-48 58-6 0-6C-58-6-87-48-84-118C-82-172-56-208 0-208Z',
          'plumage',
          11
        ) +
        k.solid(
          'M0-104C38-104 56-84 54-56C52-26 30-12 0-12C-30-12-52-26-54-56C-56-84-38-104 0-104Z',
          'cream',
          6
        ) +
        down(chest, '#d6a267', 0.85) +
        resting +
        k.at(11 * turn, 0, face),
      { sx: 1 + 0.07 * full, sy: 1 + 0.02 * full }
    ) +
    k.at(-1, 6, k.path(wing, brown, 0.22 * hush)) +
    k.solid(wing, 'plumage', 6) +
    k.at(
      0,
      0,
      down(
        [
          [-88, -88],
          [-74, -72],
          [-92, -62],
          [-78, -48],
        ],
        '#e9b985',
        0.55
      )
    ) +
    k.at(k.lerp(-76, -1, hush), k.lerp(-34, -71, hush), glove, {
      angle: k.lerp(-46, 0, hush),
      scale: k.lerp(0.62, 1, hush),
      opacity: k.ramp(hush, 0.1, 0.35),
    })
  );
}

// ---- turniej: four players and a cup ----

// Every face is drawn around 0 0 for a badge with the radius 50. `mood` goes from -1, sad, to 1, glad.
const mouth = (k, y, wide, mood, width = 4) =>
  k.line(k.d`M${-wide} ${y - 3 * mood}Q0 ${y + 7 * mood} ${wide} ${y - 3 * mood}`, brown, width);
const brows = (k, x, y, long, mood, tone = brown) =>
  k.line(
    both(
      (s) =>
        k.d`M${s * (x - long)} ${y + (mood < 0 ? -4 : 3)}L${s * (x + long)} ${y + (mood < 0 ? 3 : -2)}`
    ),
    tone,
    4.4
  );

const players = {
  lion: (k, mood) =>
    k.solid(k.scallop(0, 0, 47, 13), '#c65f22', 5) +
    k.path(k.scallop(0, 1, 38, 13), '#ea9136') +
    both((s) => k.solid(k.disc(27 * s, -27, 10), 'gold', 2)) +
    k.solid(
      'M0-30C22-30 32-14 31 4C30 22 16 32 0 32C-16 32-30 22-31 4C-32-14-22-30 0-30Z',
      'gold',
      4
    ) +
    both((s) => k.oval(9 * s, 14, 11, 9.5, '#fff3d6')) +
    k.path('M-8 1Q0-3 8 1Q6 9 0 11Q-6 9-8 1Z', brown) +
    both((s) => eye(k, 14 * s, -7, 6.5, { shut: mood < -0.5 ? 1 : 0 })) +
    brows(k, 14, -17, 6, mood) +
    mouth(k, 19, 8, mood),
  gorilla: (k, mood) =>
    both((s) => k.solid(k.disc(41 * s, 0, 9), '#5d679c', 2)) +
    k.solid(
      'M0-49C24-49 36-32 39-8C44 18 30 43 0 43C-30 43-44 18-39-8C-36-32-24-49 0-49Z',
      '#6b75ad',
      5
    ) +
    k.line('M-20-36Q-14-43-6-44', '#a9b2dd', 5, 0.8) +
    k.solid(
      'M0-18C10-30 32-26 31-8C31 0 28 4 30 14C33 32 18 38 0 38C-18 38-33 32-30 14C-28 4-31 0-31-8C-32-26-10-30 0-18Z',
      '#cfcdea',
      4
    ) +
    both((s) => eye(k, 14 * s, -9, 7.5, { shut: mood < -0.5 ? 1 : 0 })) +
    brows(k, 14, -21, 8, mood, '#343a63') +
    k.path('M-13 6C-12-2-3-2 0 2C3-2 12-2 13 6C14 12 6 12 0 9C-6 12-14 12-13 6Z', '#4a5080') +
    mouth(k, 23, 13, mood),
  croc: (k, mood) =>
    both((s) => k.solid(k.disc(19 * s, -24, 14), '#4c9f64', 3)) +
    k.solid(
      'M0-24C26-24 32-10 38 4C48 22 44 40 26 42H-26C-44 40-48 22-38 4C-32-10-26-24 0-24Z',
      '#5fb574',
      5
    ) +
    both((s) => k.oval(10 * s, 2, 4, 3, '#2c6b47')) +
    k.path('M-37 19L-29 31L-21 19L-13 31L-5 19H5L13 31L21 19L29 31L37 19Z', '#fffdf4') +
    k.line('M-39 18Q0 12 39 18', '#2c6b47', 4) +
    both((s) => eye(k, 19 * s, -25, 8, { shut: mood < -0.5 ? 1 : 0 })) +
    brows(k, 19, -37, 7, mood, '#2c6b47'),
  bunny: (k, mood) =>
    both((s) =>
      k.at(
        9 * s,
        -8,
        k.solid('M0 4C-11-4-12-40 0-44C12-40 11-4 0 4Z', 'paper', 2) +
          k.path('M0-4C-5-8-6-32 0-36C6-32 5-8 0-4Z', 'pink'),
        { angle: s * (mood > 0.5 ? 9 : 14) }
      )
    ) +
    k.solid(
      'M0-14C16-14 25-4 25 8C25 22 14 29 0 29C-14 29-25 22-25 8C-25-4-16-14 0-14Z',
      'paper',
      3.5
    ) +
    k.solid('M-23-4C-14-14 14-14 23-4L25 5C14-4-14-4-25 5Z', 'red', 2) +
    both((s) => k.oval(16 * s, 17, 5, 3.6, '#ff9f8c', 0.9)) +
    both((s) => eye(k, 9 * s, 9, 5, { joy: mood > 0.5 ? 1 : 0 })) +
    k.path('M-3.6 14Q0 12.4 3.6 14Q2 18 0 18Q-2 18-3.6 14Z', 'coral') +
    (mood > 0.5
      ? k.path('M-7 19Q0 21 7 19Q5 28 0 28Q-5 28-7 19Z', '#8a2f2a') +
        k.path('M-3.4 20H3.4V23.4H-3.4Z', '#ffffff')
      : k.line('M-5 20Q-2 22.4 0 20Q2 22.4 5 20', brown, 2)),
};

/** A player in a round badge. `out` 0…1 takes its colour away. */
const badge = (k, x, y, r, name, { mood = 0, out = 0, scale = 1, angle = 0 } = {}) =>
  scale < 0.02
    ? ''
    : k.at(
        x,
        y,
        k.oval(4, 7, 50, 50, brown, 0.16) +
          // The pale ground hides the lines behind it when the badge itself gets thin.
          (out ? k.path(k.disc(0, 0, 49), '#d9efe6') : '') +
          k.at(
            0,
            0,
            k.solid(k.disc(0, 0, 50), name === 'bunny' ? 'coral' : 'paper', 5) +
              k.path(k.disc(0, 0, 41), name === 'bunny' ? '#ffd9b8' : '#cdeee6') +
              k.at(0, 0, players[name](k, mood), { angle, scale: name === 'bunny' ? 0.86 : 1 }),
            { opacity: 1 - 0.62 * out }
          ),
        { scale: (r / 50) * scale }
      );

/** A cup with its foot at 0 0. `guest` is art around the middle of its rim, which hides its lower part. */
function trophy(k, guest) {
  const handle = both((s) => k.d`M${s * 66} -182C${s * 124} -192 ${s * 118} -112 ${s * 46} -108`);
  return (
    k.shadow(2, 0, 82) +
    k.line(handle, '#b8741c', 17) +
    k.at(-1.5, -2, k.line(handle, '#f6bd47', 13)) +
    k.at(-3, -4, k.line(handle, '#ffe79b', 4.5)) +
    k.solid('M-13-84H13L12-46C13-38 24-34 32-30H-32C-24-34-13-38-12-46Z', 'gold', 5) +
    k.solid('M-78-196C-78-130-54-80-16-74H16C54-80 78-130 78-196Z', 'gold', 12) +
    k.line('M-60-176C-58-140-46-112-28-98', '#fff6d0', 9, 0.85) +
    k.solid(k.pill(0, -15, 112, 32, 8), 'navy', 6) +
    k.solid(k.pill(0, -34, 72, 14, 6), 'gold', 4) +
    k.oval(0, -196, 79, 16, '#ffeaa0') +
    k.oval(0, -194.5, 68, 11.5, '#8a5316') +
    k.clip('M-150-420H150V-194.5H68A68 11.5 0 0 1-68-194.5H-150Z', k.at(0, -196, guest)) +
    k.write('1', 2, -134, 46, '#c07a1c', 26)
  );
}

// ---- przydać się: a knife with a tool for everything ----

// Tools stand on their pivot at 0 0 and point up.
const tools = {
  fork: (k) =>
    k.solid(k.pill(0, -38, 15, 90, 6), 'steel', 4) +
    k.solid(
      'M-20-128C-20-133-12-133-12-128V-104H-4V-130C-4-135 4-135 4-130V-104H12V-128C12-133 20-133 20-128V-96C20-82 9-80 7-68H-7C-9-80-20-82-20-96Z',
      'steel',
      4
    ),
  scissors(k, snip) {
    const blade =
      k.solid('M-7 10L-9-50Q-8-74 4-80Q8-60 7 10Z', 'steel', 3.5) +
      k.line('M-3-56L-1-8', '#ffffff', 3, 0.7);
    return (
      k.solid(k.pill(0, -26, 17, 66, 6), 'steel', 4) +
      k.at(0, -52, blade, { angle: 8 + 16 * snip }) +
      k.at(0, -52, blade, { angle: -8 - 16 * snip, sx: -1 }) +
      k.oval(0, -52, 6.5, 6.5, 'gold')
    );
  },
  brush: (k) =>
    k.solid(
      'M-7 6L-6-82C-6-90-8-94-8-100V-134C-8-143 8-143 8-134V-100C8-94 6-90 6-82L7 6Z',
      'teal',
      4
    ) +
    [-136, -128, -120, -112, -104]
      .map((y, i) => k.solid(k.pill(-15, y, 16, 7, 2.5), i % 2 ? 'sky' : 'paper', 1.5))
      .join('') +
    k.line('M-1-74V-20', '#d9fff6', 3.5, 0.6),
  /** An umbrella: `open` goes from 0, folded, to 1. */
  umbrella(k, open) {
    const [w, h] = [k.lerp(13, 112, open), k.lerp(92, 66, open)];
    const top = -184;
    const low = top + h;
    const rib = (u) => k.d`${w * u} ${low}`;
    const belly = 13 * open;
    const edge = [0.5, 0, -0.5, -1]
      .map((u) => k.d`Q${w * (u + 0.25)} ${low - belly} ${w * u} ${low}`)
      .join('');
    const dome = k.d`M${-w} ${low}C${-0.94 * w} ${top + 0.3 * h} ${-0.45 * w} ${top} 0 ${top}C${0.45 * w} ${top} ${0.94 * w} ${top + 0.3 * h} ${w} ${low}${edge}Z`;
    const panel = (u) =>
      k.d`M0 ${top - 2}C${0.62 * w * u} ${top + 0.12 * h} ${w * u} ${top + 0.5 * h} ${rib(u)}`;
    const wedge = (a, b) =>
      k.d`${panel(a)}L${w * b} ${low + 4}C${w * b} ${top + 0.5 * h} ${0.62 * w * b} ${top + 0.12 * h} 0 ${top - 2}Z`;
    return (
      k.line(k.d`M0 0V${top - 10}`, '#7f8b9c', 8) +
      k.line(k.d`M-1.5 0V${top - 8}`, '#eef2f4', 3) +
      k.solid(dome, 'gold', [9 * open + 2, 7]) +
      k.clip(dome, k.path(wedge(-1, -0.5) + wedge(0, 0.5), '#ef7d2e', 0.85)) +
      k.line(
        k.d`M${-0.62 * w} ${low - 0.38 * h}C${-0.5 * w} ${low - 0.7 * h} ${-0.3 * w} ${low - 0.84 * h} ${-0.16 * w} ${low - 0.9 * h}`,
        '#fff6d0',
        6 * open,
        0.8
      ) +
      k.oval(0, top - 9, 5, 6, 'steel')
    );
  },
};

// ---- ślub: two elephants and two rings ----

/** A point of a curve through four points, and the direction to its left, for u from 0 to 1. */
function along([a, b, c, d], u) {
  const v = 1 - u;
  const at = [0, 1].map(
    (i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]
  );
  const go = [0, 1].map(
    (i) => v * v * (b[i] - a[i]) + 2 * v * u * (c[i] - b[i]) + u * u * (d[i] - c[i])
  );
  const far = Math.hypot(...go) || 1;
  return { at, side: [go[1] / far, -go[0] / far] };
}
/** A smooth way on through some points. */
const smooth = (k, points) =>
  points
    .slice(1)
    .map(([x, y], i) => {
      const [px, py] = points[i];
      const [ax, ay] = points[i - 1] ?? points[i];
      const [bx, by] = points[i + 2] ?? points[i + 1];
      return k.d`C${px + (x - ax) / 6} ${py + (y - ay) / 6} ${x - (bx - px) / 6} ${y - (by - py) / 6} ${x} ${y}`;
    })
    .join('');
const moveTo = (k, [x, y]) => k.d`M${x} ${y}`;

/** How thick a trunk is at u, from its middle to its skin. */
const thick = (u) => 21 - 12 * u ** 0.8;
/** The place at u, `far` of the way from the middle of the trunk to its left skin. */
const skin = (curve, u, far) => {
  const { at, side } = along(curve, u);
  return at.map((v, i) => v + far * thick(u) * side[i]);
};

/** A trunk along a curve. Its thick end has no edge, so it grows out of the face. `light` as below. */
function trunk(k, curve, tone, light) {
  const us = Array.from({ length: 9 }, (_, i) => i / 8);
  const left = us.map((u) => skin(curve, u, 1));
  const right = us.map((u) => skin(curve, u, -1)).reverse();
  const w = thick(1);
  const way =
    moveTo(k, left[0]) +
    smooth(k, left) +
    k.d`A${w} ${w} 0 0 1 ${right[0][0]} ${right[0][1]}` +
    smooth(k, right) +
    'Z';
  // Where it stands up on the dark side, its shade goes on from the shade of the face. On the light
  // side it starts from nothing, and only where the trunk has left the face.
  const [[ax, ay], [bx, by]] = curve;
  const rises = Math.max(0, (ay - by) / Math.hypot(bx - ax, by - ay));
  const [up, from] = light > 0 ? [rises, 0.1 - 0.1 * rises] : [0, 0.1 + 0.18 * rises];
  const dark = us.map((u) => (light > 0 ? u : k.lerp(0.25 * rises, 1, u)));
  const shade =
    moveTo(k, skin(curve, dark[0], -1)) +
    smooth(
      k,
      dark.map((u) => skin(curve, u, -1))
    ) +
    [...dark]
      .reverse()
      .map((u) => skin(curve, u, k.lerp(0.45 * up - 1, -0.45, k.ramp(u, from, 0.45))))
      .map(([x, y]) => k.d`L${x} ${y}`)
      .join('') +
    'Z';
  const crease = (u) => {
    const [a, b, c] = [skin(curve, u, 0.75), along(curve, u + 0.04).at, skin(curve, u, -0.8)];
    return k.d`M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
  };
  return (
    k.path(way, tone + '-trunk') +
    k.path(shade, k.ink(tone), 0.45) +
    k.line([0.2, 0.3, 0.4, 0.5, 0.72, 0.82].map(crease).join(''), k.ink(tone), 2.6, 0.3)
  );
}

/** A ring around a trunk at u, with or without a stone. It is loose at the tip and tight further down. */
function band(k, curve, u, stone) {
  const at = Math.min(1, u);
  const reach = 15 / thick(at);
  const [a, c] = [skin(curve, at, reach), skin(curve, at, -reach)];
  const [bx, by] = along(curve, at + 0.06).at;
  const bow = (dx, dy) =>
    k.d`M${a[0] + dx} ${a[1] + dy}Q${bx + dx} ${by + dy} ${c[0] + dx} ${c[1] + dy}`;
  const { side } = along(curve, at);
  return (
    k.line(bow(0, 0), '#a9650f', 12) +
    k.line(bow(-0.5, -0.8), '#ffcf4a', 8.6) +
    k.line(bow(-1.2, -2), '#fffbe0', 2.8) +
    (stone
      ? k.at(
          a[0] + 6 * side[0],
          a[1] + 6 * side[1],
          k.solid('M-8-2L-4-9H4L8-2L0 8Z', '#d6f3ff', 2, '#5aa9dc') +
            k.line('M-3-6H1', '#ffffff', 2.4),
          { angle: (180 / Math.PI) * Math.atan2(side[0], -side[1]) }
        )
      : '')
  );
}

/** The cushion for the rings, around 0 0: red velvet, and golden tassels hang from the corners. */
const cushion = (k) =>
  both(
    (x) =>
      k.oval(36 * x, -14, 4, 4, 'gold') +
      k.at(37 * x, 13, k.solid('M-2.5 0L-5.5 15Q0 18 5.5 15L2.5 0Z', 'gold', 2), { angle: -7 * x })
  ) +
  k.solid(
    'M-34-15C-23-16-13-21 0-21C13-21 23-16 34-15C39-14 40-10 38-7C35-2 35 2 38 7C40 11 39 15 34 16C23 17 13 20 0 20C-13 20-23 17-34 16C-39 15-40 11-38 7C-35 2-35-2-38-7C-40-10-39-14-34-15Z',
    'red',
    [3, 7]
  ) +
  k.line('M-26-10C-17-11-10-14.5 0-14.5', '#ff9a86', 3.6, 0.8);

/** A ring in the air around 0 0, seen a little from above. */
const loose = () =>
  '<ellipse rx="18" ry="8" fill="none" stroke="#a9650f" stroke-width="9"/>' +
  '<ellipse rx="18" ry="8" cy="-.8" fill="none" stroke="#ffcf4a" stroke-width="6.4"/>' +
  '<path d="M-14-5.5Q-6-9.8 6-9.4" fill="none" stroke="#fffbe0" stroke-width="2.6" stroke-linecap="round"/>';

/** An elephant that looks to the right, on the left half of the stage. `light` -1 is for its mirror image. */
function elephant(k, { tone, curve, joy, flap, light = 1, lashes = '', dress, worn }) {
  const part = (way, shade) => k.solid(way, tone, [light * shade, shade]);
  const leg = (x) =>
    part(
      k.d`M${x - 25} 262H${x + 25}L${x + 22} 316Q${x + 22} 328 ${x + 10} 328H${x - 10}Q${x - 22} 328 ${x - 22} 316Z`,
      6
    ) +
    k.path(
      [-12, 0, 12].map((dx) => k.d`M${x + dx - 5} 328A5 6 0 0 1 ${x + dx + 5} 328Z`).join(''),
      '#fff3e2'
    );
  const ear =
    part('M4-34C-20-62-62-56-72-22C-80 8-66 46-38 58C-22 62-8 48 0 26C8 6 14-18 4-34Z', 6) +
    k.path(
      'M-6-24C-24-44-50-38-58-16C-64 6-54 34-36 42C-24 44-14 32-9 16C-3 0 0-14-6-24Z',
      '#ffb3b4',
      0.75
    );
  // The eye closes from above before it laughs.
  const open = 1 - 1.7 * joy;
  const eye =
    joy > 0.5
      ? k.line('M113 158Q125 142 137 158', brown, 6)
      : k.oval(125, 153, 10.5, 12.5 * open, '#fffaf0') +
        k.oval(128, 154, 7.8, 9.4 * open, brown) +
        k.oval(125.4, 154 - 4 * open, 2.8, 3 * open, '#ffffff') +
        k.line(
          k.d`M114.5 ${154 - 6 * open}C117 ${154 - 18 * open} 133 ${154 - 18 * open} 136 ${154 - 6 * open}`,
          brown,
          3.4
        );
  return (
    k.shadow(74, 326, 118) +
    k.path('M96 262H146V312Q146 322 136 322H112Q102 322 102 312Z', k.ink(tone), 0.8) +
    part(
      'M66 176C132 176 178 214 178 262C178 304 140 312 66 312C-8 312-46 304-46 262C-46 214 0 176 66 176Z',
      12
    ) +
    leg(22) +
    leg(116) +
    part(
      'M126 98C160 98 186 126 188 164C190 200 166 230 130 230C92 230 68 204 68 166C68 126 92 98 126 98Z',
      8
    ) +
    k.line('M126 212Q141 227 162 214', k.ink(tone), 5, 0.8) +
    k.oval(122, 190, 15, 10.5, '#ff8a8a', 0.75) +
    eye +
    lashes +
    k.line('M112 131Q124 122 137 129', k.ink(tone), 5, 0.7) +
    k.at(98, 154, ear, { angle: 6 * flap, sx: 1 + 0.05 * flap }) +
    trunk(k, curve, tone, light) +
    k.solid('M156 202C166 212 182 212 194 200C192 220 166 226 152 210Z', 'paper', 3) +
    worn +
    dress
  );
}

const hisDress = (k) =>
  k.at(
    112,
    106,
    k.solid('M-30-4L-34-62Q-34-68-28-68H28Q34-68 34-62L30-4Z', 'navy', 6) +
      k.path('M-31.5-24H31.5L30-4H-30Z', 'coral') +
      k.solid(k.pill(0, 0, 100, 13, 6.5), 'navy', 3) +
      k.line('M-22-56V-34', '#8b93c4', 6, 0.7),
    { angle: -14 }
  ) +
  k.at(
    134,
    246,
    k.solid(
      'M0-4L-24-16Q-30-18-30-11V11Q-30 18-24 16L0 4L24 16Q30 18 30 11V-11Q30-18 24-16Z',
      'coral',
      4
    ) + k.solid(k.pill(0, 0, 14, 16, 5), 'coral', 3)
  );

const herDress = (k) => {
  const flower = (x, y, tone) => {
    const leaf = (i) => k.disc(8 * Math.sin(1.257 * i), -8 * Math.cos(1.257 * i), 6.5);
    return k.at(
      x,
      y,
      k.path([0, 1, 2, 3, 4].map(leaf).join(''), tone) + k.oval(0, 0, 4.5, 4.5, 'gold')
    );
  };
  // Thin cloth: her ear shines through. It falls from the wreath down her back.
  const veil =
    'M146 100C108 74 66 86 48 126C30 170 22 232-18 292Q-22 304-10 300Q0 294 10 302Q22 308 30 298Q40 290 50 296Q62 298 66 286C88 246 100 206 104 170C108 138 124 114 146 100Z';
  return (
    k.path(veil, '#fff8f2', 0.82) +
    k.line(
      'M120 100C80 110 70 160 58 206C48 240 34 268 16 292M134 100C104 118 94 156 84 200C76 232 64 262 48 288',
      '#d8a7bb',
      3.4,
      0.4
    ) +
    k.line('M46 140C34 180 28 222 4 264', '#ffffff', 4, 0.8) +
    flower(66, 110, 'coral') +
    flower(86, 97, 'paper') +
    flower(107, 92, 'pink') +
    flower(129, 93, 'coral') +
    flower(149, 101, 'paper')
  );
};

// ---- na żywo: a television and a dog that is not ready yet ----

/** A curler around 0 0 with a lock of hair on it. */
const curler = (k) =>
  k.solid(k.pill(0, 0, 21, 11, 4), 'pink', 2.4) +
  k.line('M-6.5-4V4M6.5-4V4', '#c9506f', 1.3, 0.55) +
  k.solid('M-3.6-5.6C2-7.6 5-5 4.6 0C5 5 1 7.6-4 5.6C-1 2-1-2-3.6-5.6Z', '#b4581c', 1.2);

/** A hairbrush that stands on its handle at 0 0. */
const hairbrush = (k) =>
  k.solid('M-7 50L-6-8H6L7 50Q7 58 0 58Q-7 58-7 50Z', 'teal', 3) +
  k.line('M-20-58V-20M-20-50H-30M-20-41H-32M-20-32H-31M-20-23H-28', '#fff3dc', 4) +
  k.solid('M-8-6C-22-14-24-60-6-68C14-72 22-56 20-38C19-22 14-8 6-6Z', 'teal', 5) +
  k.line('M4-58C10-52 11-40 9-28', '#d9fff6', 4, 0.7);

/**
 * A television around 240 200. `picture` is art on its screen, `shown` 0…1 opens it from a bright line.
 * `live` lights the lamp, `t` lets its waves run.
 */
function television(k, t, { picture, shown, live }) {
  const screen = k.pill(204, 204, 284, 204, 38);
  const bars = ['gold', 'teal', 'leaf', 'pink', 'coral', 'blue']
    .map((tone, i) => k.path(k.d`M${61 + 48 * i} 90H${110 + 48 * i}V320H${61 + 48 * i}Z`, tone))
    .join('');
  // The test picture before and after the show, with the slow stripe that old screens have.
  const test =
    bars +
    k.path(
      k.d`M61 ${60 + 260 * ((3 * t) % 1)}H350V${92 + 260 * ((3 * t) % 1)}H61Z`,
      '#ffffff',
      0.2
    );
  const wave = (r, i) => {
    const on = live * (0.35 + 0.65 * k.beat(k.after(3 * t, 0.16 * i), 0, 0.75));
    const arc = (s) =>
      k.d`M${240 + s * r * 0.82} ${46 - r * 0.57}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${240 + s * r * 0.82} ${46 + r * 0.57}`;
    return k.line(both(arc), 'red', 7, on);
  };
  const knob = (y, angle) =>
    k.at(391, y, k.solid(k.disc(0, 0, 17), 'cream', 4) + k.line('M0-3V-11', '#8a4a2c', 5), {
      angle,
    });
  return (
    k.shadow(240, 340, 196) +
    k.line('M108 312L92 338M372 312L388 338', '#5b3324', 15) +
    k.line('M240 92V52', '#8d99ab', 9) +
    k.oval(240, 46, 74, 74, 'lamp', live) +
    [30, 45, 60].map(wave).join('') +
    k.solid(k.disc(240, 46, 18), live > 0.5 ? '#ff4a3d' : '#8c2b36', 4) +
    k.oval(234, 39, 6, 4.5, '#ffffff', 0.35 + 0.5 * live) +
    k.solid(k.pill(240, 204, 388, 248, 52), 'orange', 11) +
    k.line('M66 122C70 100 88 91 112 90', '#ffe3b8', 8, 0.8) +
    k.inset(k.pill(204, 204, 306, 226, 46), '#6a3a2a', 7) +
    k.inset(
      screen,
      '#cfeaf8',
      6,
      (shown < 1 ? test : '') +
        (shown > 0
          ? k.at(0, 204, k.at(0, -204, k.clip(screen, picture)), { sy: Math.max(0.02, shown) })
          : '')
    ) +
    k.path('M96 112H170L104 262Q76 250 74 210V146Q74 116 96 112Z', '#ffffff', 0.13) +
    knob(136, 40) +
    knob(184, -55) +
    k.line('M376 232H406M376 248H406M376 264H406M376 280H406', '#a4501c', 6, 0.75)
  );
}

// ---- naraz: a dragon with three heads at three birthdays ----

/** The hat of a guest, with its brim at 0 0. */
const hat = (k, tone) =>
  k.solid('M-21 0L-3-46Q0-52 3-46L21 0Q0 8-21 0Z', tone, 4) +
  k.line('M-13-10Q0-4 14-10M-8-25Q0-21 9-25', '#fff3dc', 5) +
  k.solid(k.scallop(0, -49, 8.5, 7), 'paper', 2);

/**
 * The head that looks to the right, with the end of its neck at 0 0. `open` opens its mouth, `full` puffs up
 * its cheek, `gape` opens its eye wide.
 */
function profile(k, { open, full, gape, joy, look, tone }) {
  const jaw = k.at(
    14,
    2,
    k.solid('M-14-4C8-2 28-2 46-4C54-3 54 6 46 10C28 18 0 18-14 10Z', 'scales', 4),
    { angle: 24 * open }
  );
  return (
    k.solid('M-26-34C-46-44-54-60-52-72C-36-66-22-58-14-48Z', 'spikes', 3) +
    k.solid('M-34-12C-52-16-62-28-64-40C-48-38-34-32-26-24Z', 'spikes', 3) +
    k.path(
      k.d`M8 0L${58 - 4 * open} -6L${56 - 8 * open} ${4 + 22 * open}Q34 ${8 + 14 * open} 10 6Z`,
      '#7a2418'
    ) +
    jaw +
    k.solid(
      'M-34-14C-36-44-14-62 8-60C24-58 32-48 36-38C50-40 66-34 68-18C70-6 62 2 50 2C34 2 22 4 8 10C-12 18-32 8-34-14Z',
      'scales',
      6
    ) +
    k.path('M44 1L48 10L53 0Z', '#fffdf4') +
    k.solid('M-10-54C-18-66-16-78-8-86C-2-78 0-68 2-58Z', 'cream', 3) +
    k.oval(57, -24, 4.6, 3.6, '#2a6b4c') +
    k.oval(22 + 4 * full, -10, 11 + 7 * full, 8 + 7 * full, '#ff8f78', 0.75) +
    eye(k, 12, -33, 11, { look, joy, wide: 1 + 0.18 * gape }) +
    k.line(k.d`M0 ${-50 - 2 * gape}Q10 ${-56 - 2 * gape} 21 ${-50 - gape}`, '#2a6b4c', 4.4) +
    k.at(-16, -52, hat(k, tone), { angle: -24, scale: 0.9 })
  );
}

/** The same head from the front, with its chin at 0 0. */
function fullFace(k, { open, full, gape, joy, look, tone }) {
  return (
    both((s) =>
      k.at(s * 30, -74, k.solid('M-8 6C-12-8-8-22 2-30C8-20 12-8 10 4Z', 'cream', 3), {
        angle: s * 22,
        sx: s,
      })
    ) +
    both((s) =>
      k.at(s * 44, -50, k.solid('M-6-10C10-22 26-20 34-10C26 4 10 12-6 10Z', 'spikes', 3), {
        sx: s,
        angle: s * -6,
      })
    ) +
    k.solid(
      'M0-86C30-86 48-68 48-46C56-34 54-8 34 0C22 6-22 6-34 0C-54-8-56-34-48-46C-48-68-30-86 0-86Z',
      'scales',
      8
    ) +
    k.solid(
      'M0-40C28-42 46-32 44-16C42 0 24 6 0 6C-24 6-42 0-44-16C-46-32-28-42 0-40Z',
      'snout',
      5
    ) +
    both((s) => k.oval(12 * s, -27, 4, 5, '#2a6b4c')) +
    both((s) => k.oval((34 + 6 * full) * s, -22, 10 + 7 * full, 8 + 7 * full, '#ff8f78', 0.75)) +
    (open > 0.05
      ? k.path(
          k.d`M-16 -12Q0 -16 16 -12Q17 ${-8 + 16 * open} 0 ${-8 + 17 * open}Q-17 ${-8 + 16 * open} -16 -12Z`,
          '#7a2418'
        )
      : k.line(k.d`M-17 ${-10 - 3 * joy}Q0 ${-4 + 6 * joy} 17 ${-10 - 3 * joy}`, brown, 4.4)) +
    k.path('M-13-13L-9-4L-5-14ZM13-13L9-4L5-14Z', '#fffdf4') +
    both((s) => eye(k, 19 * s, -56, 12, { look, joy, wide: 1 + 0.2 * gape })) +
    both((s) =>
      k.line(
        k.d`M${s * 9} ${-72 - 2.5 * gape}Q${s * 20} ${-79 - 2.5 * gape} ${s * 31} ${-72 - 2 * gape}`,
        '#2a6b4c',
        4.6
      )
    ) +
    k.at(2, -82, hat(k, tone), { angle: 5, scale: 0.9 })
  );
}

/** Fire that falls from 0 0 for `long` pixels, with three tongues at its end. `u` 0…1 lets it out. */
function fire(k, t, long, u, seed) {
  if (u < 0.02) return '';
  const layer = (size, tone) => {
    const w = 36 * size * u;
    const far = long * u * (0.8 + 0.2 * size);
    // The edges flicker, each at its own pace.
    const f = (i, much = 1) => much * size * k.swing(t, 21 + 4 * i, seed + 0.3 * i);
    const p = (x, y, i, much = 5) => k.d`${w * x + f(i, much)} ${far * y + f(i + 3, 0.6 * much)}`;
    return k.path(
      k.d`M${-6 * size} 0C${-7 * size} ${0.24 * far} ${p(-0.95, 0.34, 0)} ${p(-1, 0.62, 1)}` +
        `C${p(-1.04, 0.78, 1)} ${p(-0.86, 0.9, 2)} ${p(-0.6, 1.02, 2)}` +
        `C${p(-0.58, 0.94, 2)} ${p(-0.46, 0.86, 0, 2)} ${p(-0.36, 0.86, 0, 2)}` +
        `C${p(-0.28, 0.98, 0)} ${p(-0.12, 1.08, 1)} ${p(0.06, 1.16, 1)}` +
        `C${p(0.1, 1.04, 1)} ${p(0.22, 0.92, 2, 2)} ${p(0.34, 0.87, 2, 2)}` +
        `C${p(0.46, 0.92, 2)} ${p(0.56, 0.98, 0)} ${p(0.66, 1.05, 0)}` +
        `C${p(0.9, 0.92, 0)} ${p(1.06, 0.78, 2)} ${p(1, 0.6, 2)}` +
        k.d`C${p(0.94, 0.34, 1)} ${7 * size} ${0.24 * far} ${6 * size} 0Z`,
      tone
    );
  };
  return (
    layer(1, '#ee4f2c') + layer(0.77, '#ff962c') + layer(0.53, '#ffd24a') + layer(0.29, '#fffbe0')
  );
}

/** A birthday cake that stands at 0 0. `burnt` turns it to coal, `lit` lights its candles. */
function cake(k, t, { tone, cream, burnt }) {
  const body = 'M-40-42H40V-8Q40 0 30 0H-30Q-40 0-40-8Z';
  const icing =
    'M-42-46Q-42-54-34-54H34Q42-54 42-46V-36C42-26 30-26 29-35C28-41 20-41 19-34V-28C18-20 8-20 7-28V-34C6-40-3-40-4-34C-5-26-15-26-16-34C-17-40-25-40-26-33C-27-23-42-24-42-35Z';
  const candle = (x, i) =>
    k.at(
      x,
      -52,
      k.solid(k.pill(0, -10, 8, 24, 3), burnt ? '#4a3d47' : ['coral', 'gold', 'blue'][i], 2) +
        k.line('M0-22V-27', brown, 2.4),
      { angle: burnt ? [-38, 14, 46][i] : 0, scale: burnt ? 0.85 : 1 }
    );
  return (
    k.shadow(0, 2, 58) +
    k.oval(0, 1, 54, 9, '#c9d6e6') +
    k.oval(0, -1.5, 54, 8.5, 'paper') +
    [-24, 0, 24].map(candle).join('') +
    k.solid(body, burnt ? '#4a3d47' : tone, 6) +
    (burnt ? '' : k.line('M-38-17H38', cream, 6, 0.9)) +
    k.solid(icing, burnt ? '#2f2630' : cream, 4) +
    (burnt
      ? k.line(
          'M-20-46l8 6M10-44l9 5M-28-14l9 4M12-16l10 5',
          '#ff8a3c',
          3.4,
          0.55 + 0.35 * k.swing(t, 8)
        )
      : k.line('M-33-48H-14', '#ffffff', 4, 0.8))
  );
}

// ---- zaproszenie: an envelope with a party in it ----

/** A guest with a hat, with its feet at 0 0. */
const guest = (k, h, tone, cap, { wave = 0, sing = 0, blink = 0, flip = false }) =>
  k.bird(0, 0, h, { tone, wing: wave, open: sing, blink, flip }) +
  k.at((flip ? -0.06 : 0.06) * h, -0.96 * h, hat(k, cap), {
    scale: 0.0085 * h,
    angle: flip ? -9 : 9,
  });

/** A balloon on a string that is tied at 0 0. `lean` bends it. */
function balloon(k, long, tone, lean) {
  const [x, y] = [lean, -long];
  // The balloon tips over, and its knot goes with it. The string comes out of the knot straight.
  const tips = (0.25 * lean * Math.PI) / 180;
  const below = (far) => [x - far * Math.sin(tips), y + far * Math.cos(tips)];
  const [[ax, ay], [bx, by]] = [below(45), below(45 + 0.35 * long)];
  return (
    k.line(k.d`M0 0C${0.1 * lean} ${-0.35 * long} ${bx} ${by} ${ax} ${ay}`, '#fff3dc', 3, 0.9) +
    k.at(
      x,
      y,
      k.solid('M-7 46L0 34L7 46Z', tone, 1.5) +
        k.solid(
          'M0-38C26-38 36-18 32 2C28 24 10 37 0 37C-10 37-28 24-32 2C-36-18-26-38 0-38Z',
          tone,
          7
        ) +
        k.line('M-20-8C-20-18-15-25-8-28', '#ffffff', 6, 0.75),
      { angle: 0.25 * lean }
    )
  );
}

// ---- urlop: a briefcase with a holiday in it ----

/** A leaf of a palm that grows to the right, or to the left with side -1. */
const frond = (k, side, tone) =>
  k.at(
    0,
    0,
    k.solid(
      'M0 0C14-26 48-36 74-18C84-10 90 4 90 18C83 9 77 7 71 12C68 3 61 0 54 6C50-3 43-5 37 1C32-6 24-6 18 1C12-4 6-2 0 0Z',
      tone,
      [4 * side, 4]
    ) + k.line('M8-6C28-20 54-20 80 2', '#1f5a44', 2.4, 0.4),
    { sx: side }
  );

/** A palm with its foot at 0 0 that has put on a tie. `grow` 0…1 lets it shoot up, `sway` is -1…1. */
function palm(k, grow, sway) {
  const top = -146 * grow;
  const x = 22 * grow;
  const trunk = k.d`M-14 6C-10 ${0.4 * top} ${x - 15} ${0.7 * top} ${x - 8} ${top}H${x + 8}C${x + 2} ${0.7 * top} 12 ${0.4 * top} 16 6Q1 11-14 6Z`;
  const rings = [0.12, 0.26, 0.42, 0.8, 0.91].map((u) => {
    const [mid, half] = [k.lerp(1, x, u ** 1.4), k.lerp(12, 8, u)];
    return k.d`M${mid - half} ${top * u}Q${mid} ${top * u + 6} ${mid + half} ${top * u}`;
  });
  const leaves = [
    [-1, 40, 0.86, 'pine'],
    [1, -40, 0.86, 'pine'],
    [-1, -24, 0.8, 'leaf'],
    [1, 24, 0.8, 'leaf'],
    [-1, 8, 0.95, 'leaf'],
    [1, -8, 0.95, 'leaf'],
  ].map(([side, angle, size, tone]) =>
    k.at(x, top, frond(k, side, tone), { angle: angle + 4 * sway, scale: size * grow })
  );
  const tie =
    k.line('M-12-5Q0 2 12-4', '#3263ae', 8) +
    k.at(
      1,
      0,
      k.solid('M-6 6H7L13 50L2 62L-11 50Z', 'blue', 3) +
        k.clip(
          'M-6 6H7L13 50L2 62L-11 50Z',
          k.line('M-14 26L14 14M-14 42L16 29M-14 58L16 45', '#ffe596', 4)
        ),
      { angle: 7 * sway }
    ) +
    k.solid('M-7-5H9L7 9Q1 12-5 9Z', 'blue', 2);
  return (
    k.solid(trunk, 'wood', 6) +
    k.line(rings.join(''), '#7d4320', 3, 0.5) +
    k.at(8 * grow, 0.62 * top, tie, { scale: 0.92 * grow }) +
    leaves.join('') +
    k.at(
      x,
      top + 4,
      k.solid(k.disc(-8, 3, 8), '#8a5230', 3) + k.solid(k.disc(8, 4, 8), '#8a5230', 3),
      {
        scale: grow,
      }
    )
  );
}

/** A lifebelt around 0 0: its back half, or the front one. */
function lifebelt(k, half) {
  const way =
    half === 'back'
      ? 'M-74 2C-78-32 78-32 74 2L48 2C48-14-48-14-48 2Z'
      : 'M-74 0C-80 42 80 42 74 0C74-10 50-10 48 0C44 14-44 14-48 0C-50-10-74-10-74 0Z';
  const stripes = [-62, -21, 21, 62].map(
    (x) => k.d`M${0.92 * x - 9} -34H${0.92 * x + 9}L${x + 10} 42H${x - 10}Z`
  );
  return (
    k.solid(way, 'coral', 6) +
    k.clip(way, k.path(stripes.join(''), '#fffaf0', half === 'back' ? 0.8 : 1)) +
    (half === 'back' ? '' : k.line('M-58 10C-52 20-40 24-28 25', '#ffffff', 5, 0.7))
  );
}

/** Sunglasses for Karolina, in the hundredths of the kit. */
const shades = (k) =>
  k.at(
    10.6,
    21,
    k.line('M-21-3Q-29-3-36-6M4-4Q0-7-4-3', '#24284a', 3) +
      k.solid('M-23-8Q-3-12-2-4C-1 6-7 11-13 10C-20 9-25 0-23-8Z', 'navy', 2) +
      k.solid('M3-9Q16-13 20-8C22 0 17 8 11 8C5 8 1 0 3-9Z', 'navy', 2) +
      k.line('M-18-4Q-13-7-9-6M7-6Q10-8 14-7', '#9fb4ea', 2.4, 0.9),
    { angle: -5, scale: 0.87 }
  );

/** A boat on the water at 0 0, folded from a page with writing on it. */
const boat = (k) =>
  k.solid('M-6-8L6-36L20-8Z', 'paper', 2) +
  k.solid('M-32-12L-2-7L34-14C30 0 22 6 14 6H-14C-22 6-28 0-32-12Z', 'paper', 4) +
  k.line('M-16-3H2M-12 1H10M6-22L11-13', '#9aa6bd', 2.2, 0.9);

export const pictures = {
  // The heaviest piece of washing. The socks have long been dry, he drips and drips. And when he is dry
  // at last, there comes a cloud.
  schnąć: {
    ms: 6500,
    still: 0.18,
    draw(t, k) {
      const [dries, dry, rains] = [0.1, 0.6, 0.9];
      const wet = 1 - k.ramp(t, dries, dry) + k.ramp(t, rains + 0.02, 0.985);
      const cloudy = k.after(t, 0.79);
      const pours = k.hold(cloudy, 0.1, 0.125, 0.2, 0.23);

      // He hangs his head and his paws, is glad for a moment, and gets the next load.
      const low = 0.42 + 0.03 * k.swing(t, 2);
      const sad =
        t < 0.7 ? k.lerp(low, 1, k.span(t, 0.5, dry)) : low * k.ramp(t, rains + 0.01, 0.98);
      const act =
        t < dry || t >= rains
          ? ['profesor', 'try_again', sad]
          : ['profesor', 'correct', k.span(t, dry, rains)];
      const high = 248;
      const free = k.face(...act, { x: 0, y: 0, height: high });

      // The line gives way under the water in his fur.
      const [cx, cy] = [240, 60 + 24 * wet];
      const sway = 1.4 * k.swing(t, 3) + 3 * k.shake(k.after(t, rains + 0.03), 0, 0.2, 3);
      const place = { x: cx - free.crown.x, y: cy + 14 - free.crown.y, height: high, shadow: 0 };
      const turn = (free.angle * Math.PI) / 180;
      const tip = (a, b) => [
        cx + 0.01 * high * (a * Math.cos(turn) - b * Math.sin(turn)),
        cy + 14 + 0.01 * high * (a * Math.sin(turn) + b * Math.cos(turn)),
      ];
      const [left, right] = [tip(-19.8, -7.6), tip(19.8, -1.8)];
      const ends = [
        [22 + 6 * wet, 42],
        [458 - 6 * wet, 38],
      ];
      const rope = k.d`M${ends[0][0]} ${ends[0][1]}L${left[0]} ${left[1]}Q${cx} ${cy + 6} ${right[0]} ${right[1]}L${ends[1][0]} ${ends[1][1]}`;
      const post = (foot, [x, y]) =>
        k.shadow(foot, 330, 24) +
        k.solid(
          k.soft(
            [
              [x - 9, y - 18],
              [x + 9, y - 18],
              [foot + 11, 332],
              [foot - 11, 332],
            ],
            7
          ),
          'wood',
          5
        );
      const wear =
        beads
          .map(([x, y, size]) => k.at(x, y, drop(k), { scale: size * Math.min(1, 1.5 * wet) }))
          .join('') +
        k.at(-19.8, -7.6, peg(k, 'coral'), { scale: 0.42 }) +
        k.at(19.8, -1.8, peg(k, 'coral'), { scale: 0.42 });

      const drops = Array.from({ length: 26 }, (_, i) => {
        const u = k.after(t, 0.6 * (i / 26) ** 1.8 - 0.03);
        const [dx, dy] = springs[(i * 3) % 5];
        const x = place.x + dx * high;
        const y = place.y - dy * high;
        const [swells, falls] = [k.span(u, 0, 0.03), k.span(u, 0.03, 0.075)];
        const ring = k.span(u, 0.075, 0.14);
        const splash = `<ellipse cx="${k.n(x)}" cy="330" rx="${k.n(6 + 24 * ring)}" ry="${k.n(1.5 + 5 * ring)}" fill="none" stroke="#fffaf0" stroke-width="2.5" opacity="${k.n(1 - ring)}"/>`;
        return (
          (ring > 0 && ring < 1 ? splash : '') +
          (swells > 0 && falls < 1
            ? k.at(x, k.lerp(y, 328, falls * falls), drop(k), { scale: 0.3 + 0.7 * swells })
            : '')
        );
      });
      const dry1 = (u, shift) =>
        k.at(
          k.lerp(right[0], ends[1][0], u),
          k.lerp(right[1], ends[1][1], u),
          k.at(0, 14, sock(k, 'teal', 'paper')) + peg(k, 'gold'),
          { angle: 8 * k.swing(t, 3, shift) - 3, scale: 0.8 }
        );
      const rain = Array.from({ length: 16 }, (_, i) => {
        const u = (i * 0.618 + 9 * t) % 1;
        return k.d`M${176 + 8.4 * i - 8 * u} ${50 + 270 * u}l-1 20`;
      });
      return (
        k.backdrop('butter', { to: 'lilac', by: 0.35 * k.hold(cloudy, 0.03, 0.12, 0.2, 0.32) }) +
        k.sun(80, 138, 31, t) +
        k.at(
          k.lerp(-110, 240, k.ramp(cloudy, 0, 0.11)) + 350 * k.ramp(cloudy, 0.21, 0.35),
          34,
          k.cloud(0, 0, 176, '#8e9cc6')
        ) +
        post(20, ends[0]) +
        post(460, ends[1]) +
        k.shadow(place.x, 330, 70, 0.7) +
        k.oval(place.x, 330, 44 + 60 * wet, 5 + 7 * wet, 'sky', Math.min(1, 1.8 * wet)) +
        k.line(rope, '#9a6236', 6) +
        k.line(rope, '#fff1cf', 3) +
        dry1(0.36, 0.1) +
        dry1(0.7, 0.02) +
        k.at(cx, cy, k.at(-cx, -cy, k.actor(...act, { ...place, wear })), { angle: sway }) +
        drops.join('') +
        k.line(rain.join(''), 'blue', 5, 0.8 * pours) +
        k.sparkle(150, 120, 20 * k.beat(t, 0.62, 0.74)) +
        k.sparkle(338, 190, 17 * k.beat(t, 0.67, 0.79)) +
        k.sparkle(158, 256, 14 * k.beat(t, 0.72, 0.84))
      );
    },
  },

  // It comes in like a wet sock and leaves like a powder puff: the next one, please.
  suszarka: {
    ms: 5600,
    still: 0.5,
    draw(t, k) {
      const [starts, stops, flies] = [0.12, 0.62, 0.8];
      const blows = k.ramp(t, starts, starts + 0.03) * (1 - k.ramp(t, stops, stops + 0.03));
      const last = k.hold(t, flies - 0.02, flies, flies + 0.06, flies + 0.1);
      const wind = k.ramp(t, starts + 0.02, starts + 0.07) * (1 - k.ramp(t, stops, stops + 0.08));
      const fluff = [0.21, 0.29, 0.37].reduce((sum, at) => sum + k.pop(t, at, at + 0.1) / 3, 0);
      const wobble = k.shake(t, stops, stops + 0.15, 3);
      const joy = fluff > 0.95 ? 1 : 0;

      const shivers = 1.6 * k.hold(t, 0, 0.03, 0.09, 0.15) * k.swing(t, 40);
      const lean = 12 * wind * (1 - 0.55 * Math.min(1, fluff)) + 1.5 * k.swing(t, 30) * wind;
      // So light by now that the next breath carries it away.
      const gone = k.span(t, flies, flies + 0.13);
      const leaving =
        gone < 1
          ? k.shadow(366, 322, k.lerp(32, 58, Math.min(1, fluff)) * (1 - 0.6 * gone), 1 - gone) +
            k.at(
              366 + shivers + 70 * gone,
              322 - 420 * gone ** 1.8 - 14 * k.beat(t, 0.68, 0.76),
              chick(k, t, { fluff, wind: wind + 0.6 * last - 0.5 * wobble, joy }),
              { angle: lean + 6 * wobble + 40 * gone }
            )
          : '';
      const comes = k.span(t, 0.89, 0.99);
      const step = comes < 1 ? k.swing(comes, 3) : 0;
      const drips = [
        [-22, 0.02],
        [20, 0.05],
        [-6, 0.09],
        [24, 0.13],
      ].map(([dx, at]) => {
        const u = k.span(t, at, at + 0.07);
        return u > 0 && u < 1 ? k.at(366 + dx, 262 + 58 * u * u, drop(k), { scale: 0.75 }) : '';
      });
      const next =
        comes > 0
          ? k.shadow(k.lerp(540, 366, comes), 322, 32) +
            k.at(k.lerp(540, 366, comes), 322, chick(k, t, { fluff: 0, step }), { angle: 5 * step })
          : '';

      const kick = 5 * k.shake(t, starts, starts + 0.1, 2) + 1.3 * blows * k.swing(t, 45);
      const [x, y, tilt] = [156 - kick, 128 + 2 * k.swing(t, 2), 20];
      return (
        k.backdrop('rose') +
        k.gradient('dryer', ['#8fe3d3', '#3fb3aa', '#1f7f86']) +
        k.gradient('down', ['#fff6b0', '#ffde63', '#fcc246']) +
        k.at(x, y, k.at(142, 0, air(k, t, Math.max(blows, 0.8 * last))), { angle: tilt }) +
        // The cord goes on where that of the handle ends, in the same direction.
        k.line(
          k.d`M${x - 113.6} ${y + 163}C${x - 126.8} ${y + 180.6} 62 336 26 340S-14 342-30 346`,
          'navy',
          9
        ) +
        k.at(x, y, dryer(k, Math.max(blows, last)), { angle: tilt }) +
        k.hand(x - 78, y + 82, 104, { pose: 'grab', whose: 'dzejson', angle: 80 }) +
        k.oval(368, 324, 46, 7.5, 'sky', k.hold(t, -0.02, 0, 0.18, 0.36) + k.ramp(t, 0.97, 1)) +
        leaving +
        drips.join('') +
        next
      );
    },
  },

  // Boom, boom, and out of the tuba comes somebody who was asleep in there. From now on: not a sound.
  cisza: {
    ms: 6500,
    still: 0.62,
    draw(t, k) {
      const [out, hushes, ends] = [0.17, 0.38, 0.88];
      const plays = 1 - k.ramp(t, out + 0.01, out + 0.1) + k.ramp(t, 0.94, 1);
      const blow = [0.03, 0.095, 0.155].reduce(
        (sum, at) => sum + k.beat(t, at - 0.03, at + 0.035),
        0
      );
      const holds = k.ramp(t, out - 0.02, out) * (1 - k.ramp(t, 0.33, 0.43));
      const guest = k.pop(t, out, out + 0.11) * (1 - k.ramp(t, ends, 0.95));
      const gape = k.hold(t, out, out + 0.02, hushes, hushes + 0.07);
      const hush = k.ramp(t, hushes, hushes + 0.09) * (1 - k.ramp(t, ends, 0.94));
      const breath = k.swing(t, 3);
      const blinks = k.beat(t, 0.53, 0.6) + k.beat(t, 0.81, 0.88);
      const shut = Math.min(1, blinks + 1 - k.ramp(t, out - 0.02, out) + k.ramp(t, 0.95, 0.98));
      const aside = k.hold(t, out, out + 0.03, 0.36, 0.42) + k.hold(t, 0.67, 0.7, 0.77, 0.8);
      const exhale = k.span(t, 0.34, 0.47);

      const notes = [
        [0.03, 372, -26, 'coral', false],
        [0.095, 392, 24, 'gold', true],
      ].map(([from, x, drift, tone, double]) => {
        const u = k.span(t, from, from + 0.17);
        return u > 0 && u < 1
          ? k.at(x + drift * u, 84 - 60 * u, k.note(0, 0, 21, tone, double), {
              angle: 14 * k.swing(u, 1),
              scale: k.pop(u, 0, 0.3),
              opacity: 1 - k.ramp(u, 0.65, 1),
            })
          : '';
      });
      const shock = k.burst(382, 84, 62, k.span(t, out - 0.01, out + 0.12), {
        count: 7,
        from: -0.22,
        to: 0.22,
        width: 8,
      });
      return (
        k.backdrop('night') +
        k.gradient('plumage', ['#dfa468', '#b0703d', '#744428']) +
        k.gradient('glove', ['#ffffff', '#fffaf0', '#ead9cf']) +
        k.moon(56, 58, 28) +
        shock +
        notes.join('') +
        k.at(
          146 + 42 * plays,
          322,
          owl(k, {
            hush,
            full: Math.min(1, 0.75 * blow + holds),
            gape,
            look: [k.lerp(0.1, 1, aside), -0.75 * aside],
            shut,
            turn: plays,
          }),
          { sy: 1 + 0.006 * breath, angle: 3 * plays }
        ) +
        k.at(
          350,
          322,
          tuba(
            k,
            guest > 0.02
              ? k.at(0, 78 * (1 - guest), sleeper(k), {
                  sx: 1 + 0.015 * breath,
                  sy: 1 + 0.025 * breath,
                  angle: 5 * k.swing(t, 1),
                })
              : ''
          ),
          { scale: 0.95 * (1 + 0.02 * blow), angle: -1.5 * blow }
        ) +
        k.puff(188 + 26 * exhale, 214 - 16 * exhale, 16, exhale, { opacity: 0.8 }) +
        k.at(0, 0, k.zzz(334, 86, 2 * t, { size: 18, tone: '#a9c6ff', side: -1 }), {
          opacity: k.ramp(t, out + 0.1, out + 0.2) * (1 - k.ramp(t, ends - 0.04, ends + 0.02)),
        })
      );
    },
  },

  // A lion, a gorilla, a crocodile and somebody nobody has noticed. All against all, one cup.
  turniej: {
    ms: 6500,
    still: 0.75,
    draw(t, k) {
      const first = [54, 138, 222, 306];
      const second = [96, 264];
      const [x1, x2, r] = [54, 164, 36];
      const names = ['lion', 'bunny', 'gorilla', 'croc'];
      const wins = [0.2, 0.32];
      const final = 0.54;
      const back = k.ramp(t, 0.92, 0.985);
      const now = (at, long = 0.05) => k.ramp(t, at, at + long) * (1 - back);

      const line = (way, tone, opacity = 1) => k.line(way, tone, 9, opacity);
      const all =
        first.map((y, i) => k.d`M${x1} ${y}H${x1 + 58}V${second[i >> 1]}H${x2}`).join('') +
        second.map((y) => k.d`M${x2} ${y}H${x2 + 58}V180H262`).join('');
      // The way of a winner from its badge to the next one, as far as it has come.
      const run = (points, u) => {
        const long = points
          .slice(1)
          .map(([x, y], i) => Math.abs(x - points[i][0]) + Math.abs(y - points[i][1]));
        let left = u * long.reduce((a, b) => a + b, 0);
        let way = k.d`M${points[0][0]} ${points[0][1]}`;
        let at = points[0];
        points.slice(1).forEach(([x, y], i) => {
          const v = Math.min(1, left / long[i]);
          if (left <= 0) return;
          at = [k.lerp(points[i][0], x, v), k.lerp(points[i][1], y, v)];
          way += k.d`L${at[0]} ${at[1]}`;
          left -= long[i];
        });
        return { way, at };
      };
      const paths = [
        { u: now(wins[0] + 0.02, 0.07), who: 1, from: first[1], to: second[0] },
        { u: now(wins[1] + 0.02, 0.07), who: 2, from: first[2], to: second[1] },
      ].map(({ u, who, from, to }) => ({
        u,
        who,
        to,
        ...run(
          [
            [x1, from],
            [x1 + 58, from],
            [x1 + 58, to],
            [x2, to],
          ],
          u
        ),
      }));
      const last = k.ramp(t, final + 0.02, final + 0.1) * (1 - k.ramp(t, 0.89, 0.935));
      const up = run(
        [
          [x2, second[0]],
          [x2 + 58, second[0]],
          [x2 + 58, 180],
          [262, 180],
        ],
        last
      );

      // Two of them collide, and one of them flies back.
      const clash = (at) => k.beat(t, at - 0.07, at + 0.02);
      const shakes = (at) => 6 * k.shake(t, at - 0.1, at + 0.06, 5);
      const opening = first.map((y, i) => {
        const at = wins[i >> 1];
        const loses = i === 0 || i === 3;
        const toward = i % 2 ? -1 : 1;
        return badge(k, x1, y + 9 * toward * clash(at), r, names[i], {
          mood: t < at || back > 0.5 ? 0 : loses ? -1 : 0.4,
          out: loses ? now(at + 0.02) : 0,
          angle: shakes(at) * toward + 2 * k.swing(t, 3, 0.21 * i),
        });
      });
      const duel = paths.map(({ u, at, who }, i) =>
        u > 0.02
          ? badge(k, at[0], at[1] + (i ? -10 : 10) * clash(final), r, names[who], {
              mood: i && t > final ? -1 : 0.4,
              out: i ? now(final + 0.02) : 0,
              angle: (i ? -1 : 1) * shakes(final) + 2 * k.swing(t, 3, 0.4 * i),
            })
          : ''
      );
      const dust = (x, y, at, size) => k.puff(x, y, size, k.span(t, at - 0.03, at + 0.09));

      const wonAt = final + 0.1;
      const rises = k.pop(t, wonAt, wonAt + 0.12) * (1 - k.ramp(t, 0.9, 0.96));
      const cheer = k.swing(t, 9);
      const arms = both((s) => k.d`M${s * 30} 34Q${s * 62} 14 ${s * 56} ${-30 + 4 * cheer * s}`);
      const winner =
        rises > 0.02
          ? k.at(
              0,
              112 * (1 - rises) - 36 + 2 * cheer,
              k.line(arms, '#ecd9c4', 22) +
                k.at(-2, -2, k.line(arms, '#fffaf0', 17)) +
                k.solid('M-34 80C-38 30-26 20 0 20C26 20 38 30 34 80Z', 'paper', 6) +
                k.at(0, 0, players.bunny(k, 1), { scale: 1.62, angle: 3 * k.swing(t, 4) })
            )
          : '';
      const confetti = Array.from({ length: 16 }, (_, i) => {
        const u = k.span(t, wonAt + 0.01 * (i % 4), wonAt + 0.3 + 0.01 * (i % 5));
        if (u <= 0 || u >= 1) return '';
        const a = 2 * Math.PI * ((i * 0.618) % 1);
        const x = 362 + 104 * Math.sin(a) * (1 - (1 - u) ** 3);
        const y = 104 - 80 * Math.cos(a) * (1 - (1 - u) ** 3) * 0.8 + 190 * u * u;
        const tone = ['coral', 'gold', 'blue', 'plum'][i % 4];
        return k.at(x, y, k.path(k.pill(0, 0, 11, 7, 2), tone), {
          angle: 400 * u + 40 * i,
          opacity: 1 - k.ramp(u, 0.8, 1),
        });
      });
      const jump = k.beat(t, wonAt - 0.02, wonAt + 0.07);
      return (
        k.backdrop('mint') +
        k.at(2, 4, line(all, brown, 0.12)) +
        line(all, '#ffffff') +
        paths.map(({ u, way }) => (u > 0 ? line(way, 'coral') : '')).join('') +
        (last > 0 ? line(up.way, 'coral') : '') +
        opening.join('') +
        duel.join('') +
        dust(x1 + 8, 96, wins[0], 30) +
        dust(x1 + 8, 264, wins[1], 30) +
        dust(x2 + 6, 180, final, 38) +
        k.burst(362, 130, 84, k.span(t, wonAt - 0.01, wonAt + 0.15), {
          count: 9,
          from: -0.27,
          to: 0.27,
          tone: 'gold',
          width: 9,
        }) +
        k.at(362, 326, trophy(k, winner), {
          scale: 0.9,
          sx: 1 + 0.05 * jump,
          sy: 1 - 0.07 * jump,
        }) +
        k.sparkle(320, 158, 20 * (k.beat(t, 0.02, 0.12) + k.beat(t, 0.42, 0.52))) +
        confetti.join('')
      );
    },
  },

  // A fork, scissors, a toothbrush … who needs them now? But one of the things is just right.
  'przydać się': {
    ms: 6500,
    still: 0.74,
    draw(t, k) {
      const [x, y] = [184, 276];
      const starts = [0.15, 0.27, 0.39, 0.51];
      const opens = 0.58;
      const shut = 0.88;
      const rains = k.hold(t, 0.02, 0.12, 0.85, 0.93);
      const out = (i) =>
        k.pop(t, starts[i], starts[i] + 0.09) *
        (1 - k.ramp(t, shut + 0.02 * i, shut + 0.05 + 0.02 * i));
      const open = k.pop(t, opens, opens + 0.1) * (1 - k.ramp(t, shut - 0.03, shut + 0.02));
      const jolt = [...starts, opens].reduce((sum, at) => sum + k.shake(t, at, at + 0.09, 2), 0);

      // It turns around its pivot out of the case, from lying flat to its place in the fan.
      const tool = (art, side, turn, u) =>
        u > 0.01 ? k.at(side * 74, -8, art, { angle: k.lerp(-side * 88, turn, u) }) : '';
      const shell = k.pill(0, 0, 228, 74, 37);
      const knife =
        tool(tools.fork(k), -1, -33, out(0)) +
        tool(tools.scissors(k, Math.abs(k.swing(t, 6)) * k.ramp(t, 0.3, 0.34)), -1, -4, out(1)) +
        tool(tools.brush(k), 1, -31, out(2)) +
        k.solid(k.pill(0, -10, 214, 62, 30), '#8d99ab', 5) +
        k.solid(shell, 'red', 10) +
        k.line('M-88-20Q-80-27-66-27H10', '#ffd2c4', 7, 0.75) +
        both(
          (side) =>
            k.oval(74 * side, 2, 8.5, 8.5, '#8e2230') + k.oval(74 * side - 1, 1, 6.5, 6.5, 'steel')
        ) +
        k.star(0, 3, 21, '#fff3dc');
      const brolly = tool(tools.umbrella(k, open), 1, 13, out(3));

      // The rain falls to the left. Under the umbrella it is dry.
      const [cx, cy] = [x + 74 + 41, y - 126];
      const roof = 110 * open;
      const dry = k.d`M${cx - roof} ${cy - 28}L${cx + roof} ${cy + 18}L${cx + roof - 24} 372H${cx - roof - 26}Z`;
      // It comes out of the clouds, and not from above them.
      const rain = k.at(0, 0, k.clip('M0 60H480V360H0Z', k.rain(t, { count: 46, ground: 350 })), {
        opacity: rains,
      });
      const splashes = Array.from({ length: 7 }, (_, i) => {
        const u = (3 * t + i * 0.37) % 1;
        const a = -1.1 + (2.3 * i) / 6;
        const [px, py] = [cx + 104 * Math.sin(a), cy + 10 - 78 * Math.cos(a) + 22 * a];
        return k.d`M${px + 10 * a * u} ${py - 16 * u + 16 * u * u}v.1`;
      });

      const glad = k.hold(t, opens + 0.03, opens + 0.08, 0.86, 0.92);
      const no = [0, 1, 2].reduce(
        (sum, i) => sum + k.beat(t, starts[i] + 0.05, starts[i] + 0.12),
        0
      );
      const pecks = [...starts, opens].reduce(
        (sum, at) => sum + k.beat(t, at - 0.045, at + 0.02),
        0
      );
      const hop = 14 * Math.abs(k.swing(t, 9)) * k.hold(t, opens + 0.03, opens + 0.05, 0.76, 0.8);
      const bird =
        k.shadow(352, 324, 38 - 0.5 * hop) +
        k.bird(354 - 7 * pecks, 324 - hop, 94, {
          tone: 'leaf',
          flip: true,
          open: 0.8 * glad * Math.abs(k.swing(t, 9)),
          wing: 0.55 * glad,
          blink: k.beat(t, 0.08, 0.11) + no,
          angle: 9 * no * k.swing(t, 24) - 13 * pecks,
          sy: 1 - 0.06 * rains * (1 - glad),
        });
      const comes = k.ramp(t, 0, 0.09) * (1 - k.ramp(t, 0.9, 0.99));
      const away = 1 - comes;
      const paints =
        k.gradient('pale', ['#cdd5f1', '#b1bce3', '#97a3d2'], 'x2="0" y2="1"') +
        k.gradient('rainy', ['#b0bae2', '#8d9acb', '#7683b6'], 'x2="0" y2="1"');
      const clouds =
        k.cloud(246, 47 - 110 * away, 150, 'pale') +
        k.cloud(94 - 200 * away, 56, 166, 'rainy') +
        k.cloud(400 + 200 * away, 52, 162, 'rainy');
      return (
        k.backdrop('sky', { to: 'lilac', by: 0.75 * rains }) +
        paints +
        (open > 0.05 ? k.cut(dry, rain) : rain) +
        clouds +
        k.shadow(x, 324, 128) +
        k.at(x, y + 10 - 3 * jolt, brolly, { angle: -2 * jolt }) +
        k.at(x, y + 10 - 3 * jolt, knife, { angle: -2 * jolt }) +
        bird +
        k.line(splashes.join(''), '#ffffff', 5, 0.9 * Math.min(1, open) * rains) +
        [
          [66, 150],
          [122, 122],
          [204, 128],
        ]
          .map(([ax, ay], i) => {
            const u = k.hold(
              t,
              starts[i] + 0.04,
              starts[i] + 0.06,
              starts[i] + 0.11,
              starts[i] + 0.13
            );
            return k.at(ax, ay, k.cross(0, 0, 17), { scale: u, opacity: u });
          })
          .join('') +
        (glad > 0
          ? k.at(428, 214, k.check(0, 0, 21, 'leaf', k.ramp(t, opens + 0.05, opens + 0.13)), {
              opacity: glad,
            })
          : '')
      );
    },
  },

  // A finger is much too small for this love, so the rings go on their trunks. Two throws, two hits.
  ślub: {
    ms: 6500,
    still: 0.69,
    draw(t, k) {
      // The light runs over the whole animal. The lit side of a head is moved by its shade, and the
      // trunk goes with it: so nobody sees where it starts.
      const across = (x1, x2, up = 0) =>
        `gradientUnits="userSpaceOnUse" x1="${x1}" x2="${x2}" y1="${70 - up}" y2="${350 - up}"`;
      const [him, her] = [
        ['#c6d4ee', '#93a9d6', '#5f75ab'],
        ['#f0e2f7', '#ccb5e4', '#987dbd'],
      ];
      const paints =
        k.gradient('him', him, across(40, 150)) +
        k.gradient('her', her, across(190, 40)) +
        k.gradient('him-trunk', him, across(32, 142, 8)) +
        k.gradient('her-trunk', her, across(198, 48, 8));
      const [first, second, joins] = [0.12, 0.2, 0.46];
      const together = k.pop(t, 0.36, joins + 0.02) * (1 - k.ramp(t, 0.86, 0.95));
      const joy = k.hold(t, joins - 0.06, joins - 0.01, 0.85, 0.9);
      const sway = 2 * k.swing(t, 2);
      const waits = [
        [165, 188],
        [226 + sway, 206],
        [190, 150],
        [208 + sway, 100],
      ];
      const heart = [
        [163.5, 185],
        [172, 62],
        [230, 28],
        [237, 116],
      ];
      const curve = waits.map((p, i) => p.map((v, j) => k.lerp(v, heart[i][j], together)));

      // Each ring lands on a tip and slides down. At the end it goes back the same way.
      const [throws, falls] = [0.1, 0.92];
      const worn = (from, stone) => {
        if (t < from + throws || t > falls) return '';
        const down = 1 - (1 - k.span(t, from + throws, from + throws + 0.07)) ** 2;
        return band(k, curve, k.lerp(k.lerp(1, 0.6, down), 1, k.span(t, 0.87, falls)), stone);
      };
      const flies = (from, side) => {
        const u = t < 0.5 ? k.span(t, from, from + throws) : 1 - k.span(t, falls, 0.99);
        if (u >= 1) return '';
        // It leaves the tip as it lies there, and it lands like that.
        const [tx, ty] = curve[3];
        const [nx, ny] = along(curve, 1).side;
        const lies = (180 / Math.PI) * Math.atan(ny / nx) * k.ramp(u, 0.6, 1);
        const x = 240 + side * k.lerp(15, 240 - tx, u);
        const y = k.lerp(256, ty, u) - 170 * u * (1 - u);
        return k.at(x, y, loose(), {
          angle: side * (360 * u - lies),
          scale: k.lerp(0.72, 0.85, u),
        });
      };
      const toss =
        k.beat(t, first - 0.05, first + 0.05) +
        k.beat(t, second - 0.04, second + 0.06) +
        k.beat(t, 0.95, 1);

      const both2 = { curve, joy, flap: k.swing(t, 3) * (0.5 + 0.5 * joy) };
      const his = elephant(k, { ...both2, tone: 'him', dress: hisDress(k), worn: worn(first) });
      const hers = elephant(k, {
        ...both2,
        tone: 'her',
        light: -1,
        lashes: k.line('M113 147L105 142M116 140L110 133', brown, 3.6, 1),
        dress: herDress(k),
        worn: worn(second, true),
      });

      // The places are those of the still, where no piece looks out from behind a head.
      const confetti = [
        [32, 36],
        [48, 88],
        [96, 14],
        [172, 28],
        [158, 66],
        [238, 22],
        [308, 44],
        [346, 18],
        [372, 58],
        [408, 30],
        [444, 74],
        [462, 26],
        [18, -34],
        [70, -72],
        [140, -44],
        [204, -80],
        [262, -30],
        [300, -98],
        [334, -52],
        [390, -36],
        [424, -86],
        [466, -58],
      ].map(([x, y], i) => {
        const u = (t - 0.69) / 0.2;
        const at = y + 130 * u;
        if (t < joins || at < -10) return '';
        const tone = ['coral', 'gold', 'pink', 'plum'][i % 4];
        return k.at(
          x + 7 * k.swing(u, 1, 0.13 * i) - 7 * k.swing(0, 1, 0.13 * i),
          at,
          k.path(k.pill(0, 0, 14, 9, 3), tone),
          {
            angle: 110 * u + 50 * i,
            sy: 0.45 + 0.55 * Math.abs(Math.cos(2.4 * u + 0.5 * i)),
          }
        );
      });
      const love = k.pop(t, joins, joins + 0.12) * (1 - k.ramp(t, 0.84, 0.9));
      return (
        k.backdrop('peach') +
        paints +
        k.at(0, 0, confetti.join(''), { opacity: 1 - k.ramp(t, 0.86, 0.94) }) +
        k.burst(240, 136, 66, k.span(t, joins, joins + 0.16), {
          count: 12,
          tone: 'coral',
          width: 9,
        }) +
        (love > 0.02
          ? k.at(240, 150, k.heart(0, 0, 41, 'red'), { scale: love * (1 + 0.05 * k.swing(t, 9)) })
          : '') +
        his +
        k.at(480, 0, hers, { sx: -1 }) +
        k.sparkle(194, 92, 22 * k.beat(t, first + 0.13, first + 0.25)) +
        k.sparkle(286, 92, 22 * k.beat(t, second + 0.13, second + 0.25)) +
        k.shadow(240, 326, 32) +
        k.at(
          240,
          326,
          k.bird(-3, 0, 60, { tone: 'teal', open: 0.7 * toss, sy: 1 - 0.12 * toss }) +
            k.at(0, -70 + 9 * toss, cushion(k))
        ) +
        flies(first, -1) +
        flies(second, 1)
      );
    },
  },

  // The lamp is on, everybody can see her, and she still sings into her hairbrush. Now she has noticed.
  'na żywo': {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      const [on, sees, sinks, off] = [0.1, 0.46, 0.7, 0.93];
      const shown = k.ramp(t, on, on + 0.04) * (1 - k.ramp(t, off, off + 0.03));
      const live = k.hold(t, on - 0.02, on, off, off + 0.02);

      // She sings, goes stiff, sinks behind the edge of the screen and peeps out once more.
      const act =
        t < sees
          ? ['talk', (2 * k.span(t, 0, sees)) % 1]
          : [
              'try_again',
              0.42 * k.ramp(t, sees, sees + 0.07) +
                0.025 * k.swing(t, 3) * k.ramp(t, sees, sees + 0.1),
            ];
      const down =
        196 * k.ramp(t, sinks, sinks + 0.07) - 104 * k.hold(t, 0.81, 0.85, off, off + 0.04);
      const sings = 1 - k.ramp(t, sees, sees + 0.03);
      const lowers = k.ramp(t, sees + 0.02, sees + 0.1);
      const groove = sings * k.swing(t, 6.5);
      const dog = {
        x: 208 + 5 * groove,
        y: 404 + 20 * (1 - lowers) + down + 5 * Math.abs(groove),
        height: 318,
        lean: 2.5 * groove,
        shadow: 0,
        gaze: { x: 0.3 * sings, y: -0.2 * sings },
      };
      const blush = k.hold(t, sees + 0.02, sees + 0.08, off, 1);
      const wear =
        k.at(-19, 6, curler(k), { angle: -42 }) +
        k.at(1, 0, curler(k), { angle: 6 }) +
        k.at(20, 8, curler(k), { angle: 44 }) +
        k.at(-31, 23, curler(k), { angle: -78 }) +
        k.oval(-4.5, 31, 7.4, 6, 'shy', blush) +
        k.oval(16.5, 26, 5.6, 4.8, 'shy', blush);
      const { mouth } = k.face('szarlotka', ...act, dog);
      const [bx, by] = [mouth.x + 42 + 14 * lowers, mouth.y + 40 + 26 * lowers];
      const paw =
        k.at(bx, by, hairbrush(k), { angle: 16 + 10 * lowers + 3 * groove }) +
        k.hand(bx - 5, by + 26, 74, { pose: 'grab', whose: 'szarlotka', angle: -12 });
      const notes = [0, 1, 2].map((i) => {
        const u = (3 * t + i / 3) % 1;
        return k.at(
          100 - 14 * u,
          186 - 74 * u,
          k.note(0, 0, 17, ['coral', 'blue', 'plum'][i], i === 1),
          {
            angle: 14 * k.swing(u),
            opacity: sings * k.hold(u, 0, 0.2, 0.7, 1),
          }
        );
      });
      const picture =
        k.path('M50 90H360V320H50Z', '#bfe6f2') +
        k.path(k.disc(204, 230, 118), '#a4d8ec') +
        k.path(k.disc(204, 250, 78), '#8ccbe6', 0.6) +
        notes.join('') +
        k.actor('szarlotka', ...act, { ...dog, wear }) +
        paw;
      const wake = 2.2 * k.shake(t, on, on + 0.1, 3);
      return (
        k.backdrop('lilac') +
        k.halo('lamp', '#ff5a47', 0.85) +
        k.halo('shy', '#ff4f34', 0.8) +
        k.at(240, 340, k.at(-240, -340, television(k, t, { picture, shown, live })), {
          angle: wake,
        })
      );
    },
  },

  // Three birthdays on one afternoon? No problem for somebody with three heads. Only the cakes …
  naraz: {
    ms: 6000,
    still: 0.42,
    draw(t, k) {
      const [breathes, spits, stops, crumbles, lands] = [0.08, 0.28, 0.5, 0.82, 0.965];
      const full = k.ramp(t, breathes, spits - 0.02) * (1 - k.ramp(t, spits, stops));
      const blows = k.ramp(t, spits, spits + 0.05) * (1 - k.ramp(t, stops - 0.03, stops + 0.02));
      const gape = k.hold(t, stops + 0.03, stops + 0.06, 0.88, 0.94);
      const joy = 1 - k.ramp(t, 0.045, 0.1) + k.ramp(t, 0.94, 0.985);
      const burnt = k.ramp(t, stops - 0.08, stops - 0.04);
      const back = full - 0.6 * blows;
      const breath = k.swing(t, 3);
      const aside = k.beat(t, 0.6, 0.7) - k.beat(t, 0.7, 0.8);

      const mood = (look, tone) => ({
        open: Math.max(blows, 0.32 * gape),
        full: full * (1 - blows),
        gape,
        joy,
        look,
        tone,
      });
      const heads = [
        { x: 128, y: 134, side: -1, hat: 'coral' },
        { x: 352, y: 134, side: 1, hat: 'blue' },
      ];
      const nod = 2 * breath;
      const neck = (x, y, bend) =>
        k.d`M${240 + 0.3 * bend} 232C${240 + bend} 190 ${x - 0.1 * bend} ${y + 52} ${x} ${y}`;
      const stem = (way) =>
        k.line(way, '#2f8a63', 42) +
        k.at(-2.5, -2, k.line(way, '#66c274', 36)) +
        k.at(0, 0, k.line(way, '#ffe08a', 13, 0.9));
      const bodyWay =
        'M240 178C294 178 326 222 326 268C326 312 294 332 240 332C186 332 154 312 154 268C154 222 186 178 240 178Z';
      const belly =
        'M240 206C274 206 296 236 296 272C296 308 272 326 240 326C208 326 184 308 184 272C184 236 206 206 240 206Z';
      const foot = (s) =>
        k.solid(
          k.d`M${240 + s * 52 - 34} 330C${240 + s * 52 - 40} 304 ${240 + s * 52 + 40} 304 ${240 + s * 52 + 34} 330Q${240 + s * 52} 338 ${240 + s * 52 - 34} 330Z`,
          'scales',
          5
        ) +
        k.path(
          [-18, 0, 18]
            .map(
              (d) =>
                k.d`M${240 + s * 52 + d - 6} 332Q${240 + s * 52 + d} 318 ${240 + s * 52 + d + 6} 332Z`
            )
            .join(''),
          '#fff3dc'
        );
      const middle = [240, 138 - 7 * back + 0.5 * nod];
      const sides = heads.map((h) => ({
        ...h,
        y: h.y - 12 * back + 0.5 * nod,
        x: h.x - 8 * h.side * back,
      }));

      const drop = k.span(t, 0.9, lands) ** 2;
      const bounce = k.shake(k.after(t, lands), 0, 0.12, 2);
      const falls = k.ramp(t, crumbles, crumbles + 0.05);
      const cakes = [
        { x: 64, tone: 'pink', cream: '#fff6ea' },
        { x: 240, tone: 'sky', cream: '#fffaf0' },
        { x: 416, tone: 'gold', cream: '#ff9db0' },
      ];
      const table = cakes.map(({ x, ...look }) => {
        if (t >= 0.9 || burnt < 1) {
          const y = t >= 0.9 ? k.lerp(-60, 330, drop) : 330;
          const coal =
            t < 0.9 && burnt > 0 ? k.at(0, 0, cake(k, t, { burnt: true }), { opacity: burnt }) : '';
          return k.at(x, y, cake(k, t, look) + coal, {
            sx: 1 + 0.07 * bounce,
            sy: 1 - 0.1 * bounce,
          });
        }
        return k.at(x, 330, cake(k, t, { burnt: true }), {
          sx: 1 + 0.25 * falls,
          sy: 1 - 0.98 * falls,
          opacity: 1 - k.ramp(falls, 0.7, 1),
        });
      });
      const smoke = cakes.flatMap(({ x }) => [
        k.puff(x - 6, 282 - 40 * k.span(t, stops - 0.05, 0.64), 50, k.span(t, stops - 0.05, 0.64), {
          tone: '#c9c3d6',
        }),
        k.puff(x + 4, 262 - 54 * k.span(t, 0.56, 0.78), 24, k.span(t, 0.56, 0.78), {
          tone: '#b9b2c9',
        }),
        k.puff(x, 318, 40, k.span(t, crumbles, crumbles + 0.12), { tone: '#8d8496' }),
        k.puff(x - 34, 326, 18, k.span(k.after(t, lands), 0, 0.09)),
        k.puff(x + 34, 326, 18, k.span(k.after(t, lands), 0, 0.09)),
      ]);
      const bends = 26 - 22 * full * (1 - blows) + 8 * blows;
      // The fire leaves the mouth of a head at the side and goes straight to its cake.
      const flame = ({ x, y, side }, i) => {
        const turn = (side * bends * Math.PI) / 180;
        const [px, py] = [side * 47, 12];
        const mx = x + 0.94 * (Math.cos(turn) * px - Math.sin(turn) * py);
        const my = y + 0.94 * (Math.sin(turn) * px + Math.cos(turn) * py);
        const [dx, dy] = [240 + 176 * side - mx, 274 - my];
        return k.at(mx, my, fire(k, t, Math.hypot(dx, dy), blows, 0.3 * i), {
          angle: (-180 / Math.PI) * Math.atan2(dx, dy),
        });
      };
      return (
        k.backdrop('sky') +
        k.gradient('scales', ['#a9e39a', '#5dbb70', '#2f8a63']) +
        k.gradient('snout', ['#d3f2b4', '#9adb8c', '#5fb673']) +
        k.gradient('spikes', ['#ffb27a', '#f07a4b', '#cf4f38']) +
        k.shadow(240, 332, 132) +
        sides.map(({ x, y, side }) => stem(neck(x, y, 70 * side))).join('') +
        stem(neck(middle[0], middle[1] - 10, 0)) +
        k.solid(bodyWay, 'scales', 11) +
        k.solid(belly, '#ffe9a0', 6) +
        k.line(
          'M192 246Q240 256 288 246M185 270Q240 282 295 270M190 294Q240 306 290 294',
          '#e8b956',
          4,
          0.6
        ) +
        both(foot) +
        sides
          .map(({ x, y, side, hat: tone }) =>
            k.at(
              x,
              y,
              profile(k, mood([0.5 - 0.8 * aside * side, 0.7 * (1 - Math.abs(aside))], tone)),
              {
                sx: side,
                angle: side * bends,
                scale: 0.94,
              }
            )
          )
          .join('') +
        k.at(...middle, fullFace(k, mood([1.0 * aside, 0.7 * (1 - Math.abs(aside))], 'gold')), {
          sx: 1 + 0.06 * full * (1 - blows),
          scale: 0.92,
        }) +
        table.join('') +
        sides.map(flame).join('') +
        k.at(240, middle[1] - 5, fire(k, t, 142, blows, 0.6)) +
        smoke.join('')
      );
    },
  },

  // Somebody has not sent a card but the whole party. And the carpet is for you.
  zaproszenie: {
    ms: 6000,
    still: 0.62,
    draw(t, k) {
      const [opens, pops, rolls, ends] = [0.1, 0.22, 0.34, 0.84];
      const away = (at, long = 0.06) => 1 - k.ramp(t, at, at + long);
      const flap = Math.cos(Math.PI * k.ramp(t, opens, opens + 0.12) * away(0.93));
      const open = k.ramp(t, opens + 0.03, opens + 0.14) * away(0.92);
      const up = (i) =>
        k.pop(t, pops + 0.05 * i, pops + 0.05 * i + 0.12) * away(ends + 0.02 * i, 0.07);
      const red = k.ramp(t, rolls, rolls + 0.16) * away(ends - 0.03, 0.1);

      const [w, h] = [252, 170];
      const [a, b] = [w / 2, h / 2];
      const [x, y] = [240, 214];
      const fold = (s) => k.d`M${s * (a - 14)} ${b - 13}L${s * 24} ${0.1 * h}`;
      const lid = k.soft(
        [
          [-a, -b],
          [a, -b],
          [0, -b + 0.62 * h * (flap || 0.01)],
        ],
        18
      );
      const pocket = k.soft(
        [
          [-a, -0.47 * h],
          [0, 0.16 * h],
          [a, -0.47 * h],
          [a, b],
          [-a, b],
        ],
        18
      );

      // The carpet comes over the lowest point of the pocket, runs down the front and out to us.
      const start = 0.16 * h;
      const end = k.lerp(start, 158, red);
      const wide = (v) =>
        v < b ? k.lerp(33, 44, (v - start) / (b - start)) : k.lerp(44, 104, (v - b) / 73);
      const side = (s, inset = 0) =>
        k.d`${s * (wide(Math.min(end, b)) - inset)} ${Math.min(end, b)}` +
        (end > b ? k.d`L${s * (wide(end) - 1.6 * inset)} ${end}` : '');
      const top = (s, inset = 0) => k.d`${s * (33 - inset)} ${start - 27 + 0.8 * inset}`;
      const cloth = `M${top(-1)}Q0 ${k.n(start - 34)} ${top(1)}L${side(1)}L${side(-1).split('L').reverse().join('L')}Z`;
      const carpet =
        red > 0.01
          ? k.at(0, 5, k.path(cloth, '#7d1826', 0.25)) +
            k.path(cloth, 'carpet') +
            k.line(
              both((s) => `M${top(s, 8)}L${side(s, 8)}`),
              'gold',
              5
            ) +
            (end > b ? k.line(k.d`M${-wide(b) + 3} ${b}H${wide(b) - 3}`, '#7d1826', 4, 0.35) : '') +
            k.solid(k.pill(0, end, 2 * wide(end) + 8, k.lerp(34, 18, red), 17), 'red', 6) +
            k.line(k.d`M${-wide(end) + 6} ${end - 4}H${0.2 * wide(end)}`, '#ffb3a0', 4, 0.6)
          : '';

      const wave = Math.abs(k.swing(t, 5));
      const party = [
        [-82, 90, 'leaf', 'gold', 1, { flip: false, wave: 0.2 + 0.4 * wave, sing: wave }],
        [82, 90, 'plum', 'teal', 2, { flip: true, wave: 0.2 + 0.4 * wave, sing: 1 - wave }],
        [
          -4,
          86,
          'sky',
          'coral',
          0,
          { wave: 0.35 + 0.65 * wave, sing: 0.7, blink: k.beat(t, 0.7, 0.73) },
        ],
      ].map(([dx, size, tone, cap, i, act]) =>
        up(i) > 0.02
          ? k.at(
              dx,
              (i ? -8 : 34) + 130 * (1 - up(i)) - 5 * Math.abs(k.swing(t, 5, 0.1 * i)),
              guest(k, size, tone, cap, act),
              { angle: (i ? 2.5 : 4) * k.swing(t, 5, 0.12 * i) }
            )
          : ''
      );
      const strings = [
        [-a + 12, -b + 14, 92, 'coral', -36, 1],
        [a - 12, -b + 14, 92, 'gold', 34, 2],
        [a - 12, -b + 14, 52, 'pink', 62, 3],
        [-a + 12, -b + 14, 50, 'teal', -62, 3],
      ].map(([dx, dy, long, tone, lean, i]) =>
        up(i) > 0.05
          ? k.at(dx, dy, balloon(k, long, tone, lean + 6 * k.swing(t, 2, 0.2 * i)), {
              scale: up(i),
            })
          : ''
      );
      const hum = (1 - open) * k.swing(t, 24) * k.hold(t, 0.01, 0.04, 0.09, 0.14);
      const beams = [-34, -12, 12, 34]
        .map((angle, i) =>
          k.at(
            0,
            -20,
            k.path('M-12 0L-46-330H46L12 0Z', 'beam', 0.75 + 0.2 * k.swing(t, 2, 0.25 * i)),
            { angle }
          )
        )
        .join('');
      const pale =
        `<linearGradient id="${k.id('beam')}" x2="0" y1="1" y2="0"><stop stop-color="#fff3c4" stop-opacity=".9"/>` +
        '<stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>';
      return (
        k.backdrop('dusk') +
        pale +
        k.gradient('carpet', ['#e2453f', '#c92f36', '#a3222f'], 'x2="0" y2="1"') +
        k.gradient('inside', ['#fff6cf', '#ffdd8c', '#f2a950']) +
        k.shadow(x, y + b, 156) +
        k.at(
          x,
          y,
          k.at(0, 0, beams, { opacity: Math.min(1, open) }) +
            strings.join('') +
            (flap < 0 ? k.solid(lid, 'cream', 6) : '') +
            k.path(k.pill(0, 0, w, h, 18), 'inside') +
            k.clip(
              k.d`M-300-300H300V${-b}H${a - 7}V${b - 6}H${7 - a}V${-b}H-300Z`,
              party.join('')
            ) +
            k.solid(pocket, 'cream', 8) +
            k.line(fold(-1) + fold(1), k.ink('cream'), 3, 0.45) +
            k.at(0, start - 20, k.at(0, 20 - start, carpet), { scale: k.ramp(red, 0, 0.12) }) +
            (flap >= 0
              ? k.at(0, 6, k.path(lid, k.ink('cream'), 0.28)) +
                k.solid(lid, 'cream', 6) +
                k.at(0, -b + 0.56 * h * flap, k.heart(0, 0, 25), { sy: flap })
              : ''),
          { angle: 1.4 * hum }
        )
      );
    },
  },

  // Other people carry papers in it. The tie has found somebody new.
  urlop: {
    ms: 6500,
    still: 0.6,
    draw(t, k) {
      // The paints come first, because the shade of a thing is made from them.
      const paints =
        k.gradient('day', ['#dff5ff', '#a6dbf7', '#74c0ee'], 'x2="0" y2="1"') +
        k.gradient('sea', ['#79e0dc', '#35b4c5', '#2087ae'], 'x2="0" y2="1"') +
        k.gradient('leather', ['#c98351', '#a05f36', '#74402a']);
      const [opens, shuts] = [0.1, 0.9];
      const open = k.pop(t, opens, opens + 0.13) * (1 - k.ramp(t, shuts, shuts + 0.07));
      const grown =
        k.pop(t, opens + 0.06, opens + 0.2) * (1 - k.ramp(t, shuts - 0.06, shuts + 0.01));
      const up = k.pop(t, 0.26, 0.4) * (1 - k.ramp(t, shuts - 0.07, shuts));
      const dives = 1 - up;
      const sway = k.swing(t, 3);
      const bob = k.swing(t, 4);

      // The lid turns on its back edge: it lies on the case, stands on end and shows what is in it.
      const [x, back, front, w, high] = [240, 208, 266, 352, 172];
      const lift = k.lerp(-0.42, 1, open);
      const outside = k.solid(k.pill(0, -high / 2, w, high, 24), 'leather', 9);
      const lining = k.inset(
        k.pill(0, -high / 2 + 2, w - 28, high - 26, 16),
        'day',
        6,
        k.sun(120, -118 + 60 * (1 - grown), 18, t) +
          k.cloud(30 + 8 * k.swing(t, 1), -134, 70, '#ffffff') +
          k.cloud(-132 - 6 * k.swing(t, 1), -80, 54, '#ffffff')
      );
      const lid = k.at(x, back, lift < 0 ? k.at(0, 0, outside, { sy: -1 }) : outside + lining, {
        sy: Math.max(0.02, Math.abs(lift)),
      });

      const wave = (y, from, opacity) =>
        k.path(
          k.d`M${20 + 44 * from} ${y}${'q11-7 22 0t22 0'.repeat(10)}V340H20Z`,
          '#ffffff',
          opacity
        );
      // The case is full to the brim. Its back edge hides behind the lid as soon as that stands.
      const brim = lift < 0 ? back + 2 : back - 6;
      const basin = (edge) =>
        k.soft(
          [
            [78 + edge, brim + 0.6 * edge],
            [402 - edge, brim + 0.6 * edge],
            [414 - edge, front + 10],
            [66 + edge, front + 10],
          ],
          9
        );
      const sea =
        k.path(basin(0), '#6b3824') +
        k.line(k.d`M77 ${brim + 14}L69 ${front}`, '#c98351', 3.4, 0.8) +
        k.clip(
          basin(11),
          k.path('M60 200H420V280H60Z', 'sea') +
            wave(back + 12, k.after(t, 0), 0.22) +
            wave(back + 36, 1 - k.after(2 * t, 0), 0.2)
        );
      const island =
        k.oval(0, 7, 50, 11, '#2087ae', 0.35) +
        k.oval(0, 4, 48, 11, '#f6cf86') +
        k.oval(-3, 1, 42, 8, '#fff0c4');

      const greets = t > 0.44 && t < 0.76;
      const act = greets ? ['welcome', k.span(t, 0.44, 0.76)] : ['rest', 0];
      const [sx, sy] = [296, 240 + 1.5 * bob + 190 * dives];
      const otter = {
        x: sx - 2,
        y: sy + 62,
        height: 226,
        shadow: 0,
        lean: 2 * bob,
        wear: shades(k),
      };
      const swimmer =
        up > 0.02
          ? k.clip(
              k.d`M0-100H480V${front + 6}H0Z`,
              k.at(sx, sy, lifebelt(k, 'back')) +
                k.actor('karolina', ...act, otter) +
                k.oval(sx, sy + 26, 84, 10, '#ffffff', 0.35) +
                k.at(sx, sy, lifebelt(k, 'front'), { angle: 2 * bob })
            )
          : '';
      const splash = k.span(t, 0.27, 0.42);
      const drops = [-1.1, -0.6, -0.15, 0.4, 0.9].map((dx, i) =>
        splash > 0 && splash < 1
          ? k.oval(
              sx + 100 * dx * splash,
              238 - (150 + 24 * (i % 2)) * splash + 210 * splash ** 2,
              6,
              6.5,
              'sea',
              1 - k.ramp(splash, 0.8, 1)
            )
          : ''
      );

      const click = k.shake(t, 0.05, 0.12, 2);
      // Somebody in there cannot wait.
      const itch = k.swing(t, 14) * k.hold(k.after(t, 0.97), 0, 0.02, 0.07, 0.09);
      const lock = (s) =>
        k.at(
          x + 116 * s,
          front + 17,
          k.solid(k.pill(0, 0, 36, 24, 6), 'gold', 4) +
            k.oval(0, 2, 3.6, 3.6, '#7a4212') +
            k.at(0, -12, k.solid(k.pill(0, 6, 22, 14, 5), 'gold', 3), {
              sy: k.lerp(1, -1, k.ramp(t, 0.05, 0.09) * (1 - k.ramp(t, 0.965, 0.99))),
            })
        );
      const seam = k.d`M${x - w / 2 + 16} ${front + 53}H${x + w / 2 - 16}`;
      const handle = k.d`M${x - 42} ${front + 20}C${x - 42} ${front + 56} ${x + 42} ${front + 56} ${x + 42} ${front + 20}`;
      const box =
        k.solid(k.pill(x, front + 32, w, 68, 20), 'leather', 9) +
        `<path d="${seam}" fill="none" stroke="#e8b98a" stroke-width="2.6" stroke-dasharray="8 7" stroke-linecap="round" opacity=".75"/>` +
        k.line(k.d`M${x - w / 2 + 18} ${front + 7}H${x - 66}`, '#f0c79a', 5, 0.55) +
        both(lock) +
        k.line(handle, '#4d2717', 17) +
        k.at(-1.5, -2, k.line(handle, '#8a4c2c', 11)) +
        both((s) => k.solid(k.pill(x + 42 * s, front + 20, 20, 13, 4), 'gold', 3));
      // Work looks out as long as the case is shut. Then somebody pulls it in.
      const tucked = k.ramp(t, opens - 0.04, opens) * (1 - k.ramp(t, 0.96, 0.99));
      const page = (px, angle) =>
        k.at(
          px,
          front - 2 - 34 * tucked,
          k.path('M-19-8H23L20 27L-11 31Z', brown, 0.25) +
            k.solid('M-23-12H22L18 25L-15 29Z', 'paper', 3) +
            k.line('M-12 7L11 5M-10 16L4 15', '#9aa6bd', 3, 0.9),
          { angle }
        );
      const papers =
        tucked < 1 ? k.clip(k.d`M0 ${front - 2}H480V360H0Z`, page(166, 3) + page(314, -5)) : '';
      const luggage =
        (lift >= 0 ? lid : '') +
        sea +
        k.at(138, back + 18, island, { scale: grown }) +
        (grown > 0.03 ? k.at(134, back + 18, palm(k, grown, sway)) : '') +
        k.at(206 - 8 * k.swing(t, 1), front - 3 + 1.5 * k.swing(t, 4, 0.3), boat(k), {
          scale: 0.85 * Math.min(1, grown),
          angle: 5 * k.swing(t, 4, 0.1),
        }) +
        drops.join('') +
        swimmer +
        (lift < 0 ? lid : '') +
        box +
        papers;
      return (
        k.backdrop('butter') +
        paints +
        k.shadow(x, front + 66, 210) +
        k.at(x, front + 66 + 2 * click ** 2 - 6 * itch ** 2, k.at(-x, -front - 66, luggage), {
          angle: 1.3 * itch,
        })
      );
    },
  },
};
