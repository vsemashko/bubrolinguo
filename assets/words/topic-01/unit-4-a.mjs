/**
 * Unit 4, the first half: plans change. Each picture starts with its idea, then come the timing and
 * the drawing. Every round closes. Where the end is another drawing that only looks like the
 * beginning, the moment 1 counts as 0.
 */

/**
 * An outline that is the same on both sides of a middle line. It starts at the top, each step is a
 * curve [x1, y1, x2, y2, x, y] down the right side, and the last one ends on the line again.
 */
function both(top, steps) {
  const starts = [[0, top], ...steps.map((step) => step.slice(4))];
  const down = steps.map((step) => `C${step.join(' ')}`);
  const up = steps.map(
    ([x1, y1, x2, y2], i) => `C${-x2} ${y2} ${-x1} ${y1} ${-starts[i][0]} ${starts[i][1]}`
  );
  return `M0 ${top}${down.join('')}${up.reverse().join('')}Z`;
}

// przełożyć

/** One page of the open planner, `side` -1 or 1. Its day stands at the front, `mark` lies on it. */
function plannerPage(k, side, day, tone, mark = '') {
  const x = (v) => 240 + side * v;
  const page = k.soft(
    [
      [x(4), 192],
      [x(178), 192],
      [x(214), 334],
      [x(4), 334],
    ],
    9
  );
  const head = k.soft(
    [
      [x(4), 192],
      [x(178), 192],
      [x(184), 214],
      [x(4), 214],
    ],
    7
  );
  return (
    k.at(0, 7, k.path(page, '#d9ab74')) +
    k.at(0, 3.5, k.path(page, '#f0cf9e')) +
    k.path(page, 'paper') +
    k.solid(head, tone, [1, 4]) +
    mark +
    k.at(x(92), 303, k.write(day, 0, 0, 64, 'navy', 22), { sy: 0.74 })
  );
}

/** The open planner on the ground, with rings along its back. */
function openPlanner(k, left, right) {
  const cover = k.soft(
    [
      [50, 184],
      [430, 184],
      [470, 346],
      [10, 346],
    ],
    14
  );
  const rings = [206, 236, 268, 302].map(
    (y) => k.d`M230 ${y}C230 ${y - 13} 250 ${y - 13} 250 ${y}`
  );
  return (
    k.at(4, 7, k.path(cover, '#4a1533', 0.2)) +
    k.solid(cover, 'teal', [3, 5]) +
    plannerPage(k, -1, ...left) +
    plannerPage(k, 1, ...right) +
    k.path('M232 192H248V334H232Z', '#d9ab74', 0.55) +
    k.line(rings.join(''), '#7f8b9c', 7) +
    k.at(-0.6, -1, k.line(rings.join(''), '#eef2f4', 2.8))
  );
}

/** A cake server. The middle of its blade is at 0 0, its handle ends at 142 -88. */
const cakeServer = (k) =>
  k.line('M58 0C84 0 88-34 104-50', '#8d99ab', 13) +
  k.at(-1, -2, k.line('M58 0C84 0 88-34 104-50', '#dfe6eb', 6)) +
  k.solid('M-76-3Q-78-8-70-8H62Q70-8 68-2L60 7Q58 10 52 10H-58Q-66 10-70 5Z', 'steel', 4) +
  k.line('M100-46L144-90', '#a22932', 21) +
  k.at(-1.5, -2, k.line('M100-46L144-90', 'coral', 14));

// The page of a calendar that lies on the ground: its back edge, its front edge, how wide they are.
const pageBack = 178;
const pageFront = 332;
const pageOutline = (k, back, front, wide) =>
  k.soft(
    [
      [240 - 118, back],
      [240 + 118, back],
      [240 + wide, front],
      [240 - wide, front],
    ],
    14
  );
/** The pad with its red head. `crossed` stamps the seventh, `turned` leafs over to the next one. */
function lyingCalendar(k, { crossed = 0, turned = 0 } = {}) {
  const whole = pageOutline(k, pageBack, pageFront, 166);
  const print = (stamped) =>
    k.at(240, 268, k.write('7', 0, 0, 134, 'navy', 22), { sy: 0.66 }) +
    (stamped
      ? k.at(
          240,
          267,
          k.line('M-92-86L92 86M92-86L-92 86', 'red', 40, 0.94) +
            k.line('M-70-52L-34-20M20 34L52 62M66-72L40-46M-24 34L-58 64', '#ff8f7a', 5, 0.5),
          { sy: 0.6, opacity: stamped }
        )
      : '');
  // The leaf swings over the rings: first one sees its front, then its empty back.
  const angle = 2.5 * turned;
  const front = pageBack + 154 * Math.cos(angle) - 128 * Math.sin(angle);
  const leaf = () => {
    const way = pageOutline(k, pageBack, front, 118 + 48 * Math.cos(angle));
    const flat = (front - pageBack) / (pageFront - pageBack);
    return flat > 0
      ? k.path(way, 'paper') +
          k.clip(way, k.at(0, pageBack, k.at(0, -pageBack, print(crossed)), { sy: flat }))
      : k.path(way, 'cream');
  };
  const ring = (x) => k.d`M${x} 194C${x - 3} 172 ${x + 9} 162 ${x + 11} 180`;
  const rings = ring(166) + ring(304);
  const head = k.soft(
    [
      [122, 176],
      [358, 176],
      [367, 206],
      [113, 206],
    ],
    9
  );
  return (
    k.at(8, 20, k.path(whole, '#4a1533', 0.18)) +
    k.at(0, 11, k.path(whole, '#d9ab74')) +
    k.at(0, 6, k.path(whole, '#f0cf9e')) +
    k.path(whole, 'paper') +
    print(crossed && !turned) +
    (turned && turned < 1 ? k.at(0, 0, leaf(), { opacity: 1 - k.ramp(turned, 0.75, 1) }) : '') +
    k.solid(head, 'coral', [2, 5]) +
    k.line(rings, '#7f8b9c', 7) +
    k.line(rings, '#eef2f4', 2.6)
  );
}

/** A stamp as broad as a page. The middle of its rubber is at 0 0, its knob 118 above. */
function stamp(k) {
  return (
    k.solid('M-21-98H21C17-74 20-62 40-52H-40C-20-62-17-74-21-98Z', 'wood', 6) +
    k.solid(k.disc(0, -116, 34), 'wood', 7) +
    k.line('M-18-126Q-14-140 1-142', '#fff6dc', 6, 0.6) +
    k.solid(k.pill(0, -36, 212, 36, 14), 'wood', 6) +
    k.line('M-92-45H-30', '#fff6dc', 5, 0.5) +
    k.solid(k.pill(0, -9, 194, 20, 7), 'red', 4)
  );
}

/** A cake with two tiers on a plate at 0 0. `lit` is the size of its flames. */
function birthdayCake(k, lit = 1) {
  const candle = (x, i) =>
    k.line(k.d`M${x} -72V-90`, i % 2 ? 'gold' : 'teal', 7) +
    k.at(
      x,
      -94,
      k.path('M0-22C11-9 9 0 0 0C-9 0-11-9 0-22Z', 'orange') +
        k.path('M0-13C6-6 5-1 0-1C-5-1-6-6 0-13Z', '#ffe596'),
      { scale: lit }
    );
  const icing = (half, top) => {
    const drop = (u, deep) => k.d`${half * u} ${top + deep}`;
    return k.d`M${-half} ${top + 6}Q${-half} ${top - 3} ${9 - half} ${top - 3}H${half - 9}Q${half} ${top - 3} ${half} ${top + 6}V${top + 14}Q${drop(0.84, 25)} ${drop(0.66, 14)}Q${drop(0.5, 5)} ${drop(0.33, 17)}Q${drop(0.17, 30)} ${drop(0, 16)}Q${drop(-0.17, 5)} ${drop(-0.34, 16)}Q${drop(-0.5, 27)} ${drop(-0.67, 14)}Q${drop(-0.84, 5)} ${drop(-1, 14)}Z`;
  };
  return (
    k.oval(0, 1, 62, 8, '#d9c4b0') +
    k.oval(0, -1, 62, 7, 'paper') +
    k.solid('M-50-3V-38H50V-3Q0 5-50-3Z', 'pink', 6) +
    k.solid('M-34-38V-70H34V-38Q0-32-34-38Z', 'pink', 5) +
    k.path(icing(50, -38), 'paper') +
    k.path(icing(34, -70), 'paper') +
    [-18, 0, 18].map(candle).join('')
  );
}

/** A clock as tall as a wardrobe. It stands at 0 0 and is 203 high. `ticks` -1…1 swings its pendulum. */
function tallClock(k, time, ticks) {
  const body = 'M-46-18V-130H46V-18Z';
  const glass = k.pill(0, -73, 56, 84, 12);
  const pendulum = k.at(
    0,
    -114,
    k.line('M0 0V48', 'gold', 4.5) +
      k.solid(k.disc(0, 56, 12.5), 'gold', 2.5) +
      k.oval(-4, 52, 3.4, 3.4, '#fff6dc', 0.9),
    { angle: 17 * ticks }
  );
  return (
    k.path(k.pill(-42, -3, 24, 14, 5) + k.pill(42, -3, 24, 14, 5), 'gold') +
    k.solid(body, 'teal', 8) +
    k.inset(glass, '#1f4f57', 7, pendulum) +
    k.line('M-17-92V-104Q-16-108-12-108', '#cfeee8', 5, 0.5) +
    k.solid(k.pill(0, -16, 116, 24, 8), 'teal', 6) +
    k.solid(
      'M-58-126V-182Q-58-196-44-196H44Q58-196 58-182V-126Q58-118 50-118H-50Q-58-118-58-126Z',
      'teal',
      8
    ) +
    k.solid(k.pill(0, -120, 112, 10, 5), 'gold', 2) +
    k.solid(k.pill(0, -196, 134, 15, 7), 'gold', 3) +
    k.clock(0, -158, 33, { time, tone: 'gold' })
  );
}

const hide = ['#d3dff4', '#a5b8dc', '#7c8ebf'];
const elephantHead = both(-150, [
  [46, -152, 80, -122, 82, -78],
  [84, -40, 60, 0, 0, 0],
]);
const elephantEar = 'M-20-44C10-80 92-74 104-22C114 28 74 80 32 68C4 60-18 20-20-44Z';
const elephantEarInside = 'M-4-28C-2 18 12 44 36 52C64 60 94 20 86-16C76-50 22-54-4-28Z';
const elephantTrunk =
  'M0-100C-15-100-21-84-23-62C-27-38-28-24-24-9C-16 14 14 24 40 17C64 10 77-12 75-35C74-46 54-46 53-35C53-22 45-11 32-9C22-7 18-15 19-28C21-50 20-74 14-90C11-97 6-100 0-100Z';

/**
 * An elephant that has landed on its tummy and looks at us. Its chin is at 0 0, with its ears it is
 * 330 wide. `ears` -1…1 lifts them, `trunk` too, `look` turns its eyes up.
 */
function elephant(k, { ears = 0, blink = 0, trunk = 0, look = 0 } = {}) {
  const fold = k.ink('#8c9cc4');
  // The head has one paint for all its parts: nobody sees an edge where the trunk begins.
  const paint = k.gradient(
    'brow',
    hide,
    'gradientUnits="userSpaceOnUse" x1="-60" y1="-150" x2="40" y2="20"'
  );
  const ear = (side) =>
    k.at(
      side * 64,
      -90,
      k.solid(elephantEar, 'hide', [side * 8, 8]) + k.path(elephantEarInside, 'petal'),
      { angle: side * -11 * ears, sx: side }
    );
  const eye = (side) =>
    blink > 0.6
      ? k.line(k.d`M${side * 41 - 10} -84Q${side * 41} -75 ${side * 41 + 10} -84`, '#2c2742', 5)
      : k.oval(side * 41, -86, 12.5, 14, '#ffffff') +
        k.oval(side * 41 + 0.5, -85 - 5 * look, 9.4, 10.6, '#2c2742') +
        k.oval(side * 41 + 3.6, -90 - 5 * look, 3.5, 3.5, '#ffffff');
  const brow = (side) =>
    k.line(
      k.d`M${side * 29} ${-108 - 5 * look}Q${side * 42} ${-117 - 5 * look} ${side * 54} ${-107 - 4 * look}`,
      fold,
      5.5,
      0.75
    );
  const tip = k.at(
    64,
    -35.5,
    k.oval(0, 0, 11.4, 5.4, '#8797c6') +
      k.oval(-4, 0.4, 2.6, 1.9, '#46517f') +
      k.oval(4, 0.4, 2.6, 1.9, '#46517f'),
    { angle: -3 }
  );
  return (
    paint +
    ear(-1) +
    ear(1) +
    k.solid(elephantHead, 'brow', 9) +
    k.line('M-10-149Q-14-163-22-165M0-150Q0-167 4-171M9-148Q16-159 24-160', fold, 4.5, 0.8) +
    eye(-1) +
    eye(1) +
    brow(-1) +
    brow(1) +
    k.oval(-60, -56, 13, 9, '#ff8f9a', 0.6) +
    k.oval(60, -56, 13, 9, '#ff8f9a', 0.6) +
    k.line('M-46-34Q-38-22-25-27', fold, 5, 0.8) +
    k.at(
      0,
      -96,
      k.at(
        0,
        96,
        k.at(5, 7, k.path(elephantTrunk, fold, 0.26)) +
          k.solid(elephantTrunk, 'brow', [6, 9]) +
          k.line('M21-86C26-62 21-44 19-28C18-15 22-7 32-9C45-11 53-22 53-35', fold, 3, 0.3) +
          k.line(
            'M-15-66Q0-60 15-66M-18-47Q-1-41 13-47M-18-28Q-4-22 12-29M0-3Q9-1 11 10M33-2Q38 4 38 14',
            fold,
            3.6,
            0.36
          ) +
          tip
      ),
      { angle: -5 * trunk }
    )
  );
}

/** A rubber boot, its middle at 0 0 and its sole 28 below. */
const rubberBoot = (k) =>
  k.solid('M-23-30H5V2C7 12 30 10 32 24V26H-23Z', 'gold', 6) +
  k.solid(k.pill(4.5, 25, 58, 9, 4.5), 'coral', 2.5) +
  k.solid(k.pill(-9, -28, 34, 11, 5), 'coral', 2.5) +
  k.line('M-15-18V-2', '#ffffff', 4, 0.5);

const wardrobeTone = 'teal';
/** A wing of the wardrobe. `side` -1 is the left one, `open` 0…1 swings it out as far as it goes. */
function wardrobeWing(k, side, open) {
  const turn = 1.86 * open;
  // Points on the wing: from the hinge to the free edge, from the top to the bottom, 0…1.
  const p = ([u, v]) => {
    const near = 900 / (900 - 128 * u * Math.sin(turn));
    return [
      240 + side * (128 - 128 * u * Math.cos(turn)) * near,
      180 + (k.lerp(44, 316, v) - 180) * near,
    ];
  };
  const box = (u0, v0, u1, v1, r) =>
    k.soft(
      [
        [u0, v0],
        [u1, v0],
        [u1, v1],
        [u0, v1],
      ].map(p),
      r
    );
  const whole = box(0, 0, 1, 1, 5);
  const shade = k.ink(wardrobeTone);
  const panel = (v0, v1) =>
    k.path(box(0.15, v0, 0.85, v1, 7), shade, 0.42) +
    k.path(box(0.21, v0 + 0.025, 0.81, v1 - 0.015, 5), wardrobeTone);
  const [kx, ky] = p([0.9, 0.5]);
  return (
    k.path(whole, wardrobeTone) +
    panel(0.06, 0.44) +
    panel(0.52, 0.94) +
    (side > 0 && open > 0.5 ? k.path(whole, shade, 0.16) : '') +
    k.solid(k.disc(kx, ky, 7), 'gold', 2)
  );
}

// The tortoise as it is today, and what an old photo has made of its colours.
const today = {
  skin: ['#d3e59a', '#9cc062', '#6a9643'],
  shell: ['#d8955a', '#ab6636', '#7a4223'],
  plate: ['#f4c27c', '#d8964f', '#ab6a33'],
  rim: ['#fbe3a6', '#eabf69', '#c68f43'],
  hat: ['#5a618b', '#383d60', '#24284a'],
  band: '#e2543f',
  tie: '#e2543f',
  eye: '#33202a',
  hair: '#fffaf0',
  flush: '#ffab8c',
};
const longAgo = {
  skin: ['#e6cfa6', '#c9a97a', '#a28157'],
  shell: ['#a98055', '#85603a', '#614327'],
  plate: ['#cda97c', '#ad8557', '#8a653e'],
  rim: ['#e8d5ae', '#d0b283', '#ae8a5c'],
  hat: ['#8a6d50', '#5f4631', '#453120'],
  band: '#a5825a',
  tie: '#7d5b3c',
  eye: '#4a3321',
  hair: '#f9eeda',
  flush: '#c89a6c',
};
const shellPlates = [
  [
    [-8, -113],
    [48, -115],
    [63, -82],
    [28, -62],
    [-15, -78],
  ],
  [
    [-26, -101],
    [-16, -107],
    [-22, -77],
    [-36, -57],
    [-56, -54],
  ],
  [
    [-17, -70],
    [23, -53],
    [21, -24],
    [-34, -24],
    [-31, -54],
  ],
  [
    [56, -111],
    [84, -92],
    [101, -61],
    [70, -75],
  ],
  [
    [34, -53],
    [68, -72],
    [103, -53],
    [106, -24],
    [31, -24],
  ],
];

/**
 * Snow that lies on something. It begins at the top, `x` `y`, and grows down the sides if the thing is
 * `round`; it melts away as a whole.
 */
const snowed = (k, way, x, y, { lies = 0, melts = 0 } = {}, round = true) =>
  lies > 0.02
    ? k.at(x, y, k.at(-x, -y, k.path(way, '#d5e2f6') + k.at(-1.5, -3, k.path(way, '#ffffff'))), {
        sx: round ? Math.sqrt(lies) : 1,
        sy: lies,
        opacity: 1 - melts,
      })
    : '';

/**
 * A tortoise with a bowler hat, a moustache and a bow tie that looks to the left. It stands at 0 0
 * and is 240 wide and 176 high. `look` are its colours, `name` keeps the paints of two of them apart.
 */
function tortoise(k, look, name, { blink = 0, chew = 0, snow } = {}) {
  const tone = (part) => name + part;
  const paints = ['skin', 'shell', 'plate', 'rim', 'hat']
    .map((part) => k.gradient(tone(part), look[part]))
    .join('');
  const wrinkle = k.ink(tone('skin'));
  const dome = 'M-60-26C-64-90-22-124 24-124C76-124 108-86 108-26Z';
  const leg = (x) =>
    k.solid(
      k.d`M${x - 17} -34H${x + 17}L${x + 20} -9Q${x + 21} 1 ${x + 10} 1H${x - 11}Q${x - 22} 1 ${x - 21} -9Z`,
      tone('skin'),
      5
    ) + k.line(k.d`M${x - 13} -4v.1M${x - 4} -3v.1M${x + 5} -3v.1`, look.hair, 6, 0.9);
  const eye = (x) =>
    blink > 0.6
      ? k.line(k.d`M${x - 7} -97Q${x} -92 ${x + 7} -97`, look.eye, 3.6)
      : k.oval(x, -98, 7, 8, look.eye) +
        k.oval(x - 2, -101, 2.5, 2.5, '#ffffff') +
        // Eyelids that have seen a lot.
        k.path(
          k.d`M${x - 9} -99C${x - 8} -109 ${x + 8} -109 ${x + 9} -99Q${x} -103 ${x - 9} -99Z`,
          tone('skin')
        ) +
        k.line(k.d`M${x - 8} -99Q${x} -103 ${x + 8} -99`, wrinkle, 2, 0.55);
  const head =
    k.solid(
      'M-124-90C-126-118-104-132-82-132C-56-132-42-116-44-92C-46-70-64-60-86-62C-110-62-123-72-124-90Z',
      tone('skin'),
      6
    ) +
    k.oval(-114, -84, 6, 5, look.flush, 0.8) +
    k.oval(-57, -84, 8, 6, look.flush, 0.8) +
    eye(-103) +
    eye(-74) +
    k.line('M-112-113Q-104-119-96-113M-82-113Q-73-120-64-112', look.hair, 6) +
    k.at(
      0,
      1.6 * chew,
      k.path(
        'M-92-82C-98-90-112-88-119-74C-110-72-100-71-91-77C-83-70-70-69-62-73C-67-86-84-90-92-82Z',
        look.hair
      )
    );
  const hat =
    k.solid('M-111-128C-112-164-98-174-80-174C-62-174-50-164-50-130Z', tone('hat'), 5) +
    k.line('M-110-133Q-80-125-51-135', look.band, 9) +
    k.solid(
      'M-126-127C-122-136-106-129-79-128C-54-129-40-138-33-129C-31-118-56-116-81-115C-106-116-130-116-126-127Z',
      tone('hat'),
      3
    ) +
    k.line('M-100-153Q-97-164-87-166', '#ffffff', 4.5, 0.4);
  return (
    paints +
    k.line('M100-22Q118-20 124-8', look.skin[1], 9) +
    k.at(
      16,
      -1,
      k.path('M-41-34H-7L-4 0H-44ZM45-34H79L82 0H42Z', tone('skin')) +
        k.path('M-41-34H-7L-4 0H-44ZM45-34H79L82 0H42Z', wrinkle, 0.4)
    ) +
    k.solid('M-40-22C-70-22-88-44-88-76L-46-86C-46-64-38-52-22-48Z', tone('skin'), 5) +
    k.line('M-62-54Q-54-50-46-54M-58-44Q-50-41-43-44', wrinkle, 2.6, 0.4) +
    leg(-32) +
    leg(62) +
    k.solid(dome, tone('shell'), 9) +
    k.clip(
      dome,
      shellPlates.map((points) => k.solid(k.soft(points, 8), tone('plate'), 3)).join('') +
        k.line('M-34-84Q-18-110 12-114', '#ffffff', 6, 0.3)
    ) +
    k.solid(
      'M-68-35C-72-19-60-15-42-16H94C112-17 120-23 116-35C102-27 62-28 24-28C-12-28-54-27-68-35Z',
      tone('rim'),
      4
    ) +
    k.path('M-66-56L-88-68L-86-44ZM-66-56L-46-68L-47-45Z', look.tie) +
    k.path(k.disc(-66, -56, 5.6), k.blend(look.tie, '#4a1533', 0.3)) +
    head +
    hat +
    snowed(
      k,
      'M-28-96C-12-122 8-133 28-132C60-131 86-112 97-88Q86-97 77-87Q66-98 54-88Q40-99 26-88Q12-98-2-88Q-16-100-28-96Z',
      26,
      -124,
      snow
    ) +
    snowed(
      k,
      'M-111-146C-110-172-96-183-80-183C-64-183-52-172-51-146Q-59-155-66-147Q-74-157-82-148Q-90-157-97-148Q-104-155-111-146Z',
      -81,
      -174,
      snow
    )
  );
}

/** The face it has all its life, around 0 0, 64 wide. The red bow stays on, too. */
function crawlerFace(k, { blink = 0, joy = 0 } = {}) {
  const feeler = (side) =>
    k.line(
      k.d`M${side * 13} -28C${side * 15} -46 ${side * 24} -54 ${side * 34} -57`,
      '#5b9440',
      4.6
    ) + k.solid(k.disc(side * 37, -58, 7), 'gold', 2);
  const eye = (side) =>
    blink > 0.6
      ? k.line(k.d`M${side * 13 - 7} -4Q${side * 13} -12 ${side * 13 + 7} -4`, '#2c3a22', 3.8)
      : k.oval(side * 13, -5, 7.4, 9, '#2c3a22') +
        k.oval(side * 13 + 2.2, -8.8, 2.9, 2.9, '#ffffff') +
        k.oval(side * 13 - 2.4, -1.4, 1.4, 1.4, '#ffffff', 0.8) +
        k.line(k.d`M${side * 19} -10L${side * 24} -13`, '#2c3a22', 2.4);
  const mouth = joy
    ? 'M-10 9Q0 13 10 9Q8 23 0 23Q-8 23-10 9Z'
    : 'M-8 10Q0 13 8 10Q6 18 0 18Q-6 18-8 10Z';
  return (
    feeler(-1) +
    feeler(1) +
    k.solid(k.disc(0, 0, 33), 'grass', 5) +
    k.line('M-24-10Q-22-22-12-26', '#ffffff', 5, 0.45) +
    k.oval(-22, 8, 6.6, 5, '#ff9c8a', 0.85) +
    k.oval(22, 8, 6.6, 5, '#ff9c8a', 0.85) +
    eye(-1) +
    eye(1) +
    k.line('M-19-21Q-14-25-9-22M9-22Q14-25 19-21', '#5b9440', 3) +
    k.path(mouth, '#7c2b33') +
    (joy ? k.oval(0, 20.4, 4.6, 2.4, '#ff8d86') : '') +
    k.solid('M-1-36C-6-50-25-52-25-41C-25-30-9-30-1-36Z', 'coral', 2.5) +
    k.solid('M1-36C6-50 25-52 25-41C25-30 9-30 1-36Z', 'coral', 2.5) +
    k.solid(k.disc(0, -37, 5.4), 'red', 1.5)
  );
}

/** A caterpillar that sits up. It stands on 0 0 and is 160 high. `crawl` lets its rings ripple. */
function caterpillar(k, { crawl = 0, turn = 0, ...looks } = {}) {
  const wave = (i) => 4 * Math.max(0, Math.sin(crawl + i));
  const rings = [
    [66, -15, 16],
    [43, -17, 19],
    [17, -22, 22],
    [-4, -41, 22],
    [-9, -66, 22],
  ];
  const feet = [70, 47, 23, 6].map((x, i) => k.oval(x, -1 - wave(i), 7.5, 5, 'orange'));
  return (
    feet.join('') +
    rings
      .map(([x, y, r], i) => k.solid(k.disc(x, y - wave(i), r), i % 2 ? 'grass' : 'lime', 4))
      .join('') +
    k.line('M-29-62L-36-58M-27-42L-34-37', 'orange', 7) +
    k.at(-11, -103 - wave(4), crawlerFace(k, looks), { angle: turn })
  );
}

const upperWing =
  'M4-2C12-48 58-104 102-110C130-113 144-98 141-78C138-54 122-32 100-18C74-2 38 8 4 8Z';
const upperField =
  'M15-6C24-48 64-92 100-96C120-98 128-86 125-72C121-52 108-36 90-24C68-10 40-2 15-6Z';
const lowerWing = 'M4 6C34 4 78 12 92 34C103 52 95 78 74 86C54 93 34 78 22 56C13 40 6 22 4 6Z';
/** What has become of it. The middle of its wings is at 0 0, they are 282 wide. */
function butterfly(k, { flap = 1, turn = 0, ...looks } = {}) {
  const wing = (side) =>
    k.at(
      0,
      0,
      k.solid(lowerWing, 'plum', [4 * side, 5]) +
        k.path(
          'M16 17C42 14 72 22 79 40C86 56 78 70 66 73C50 76 36 64 28 50C21 38 17 28 16 17Z',
          'pink'
        ) +
        k.solid(k.disc(63, 48, 9), 'gold', 2) +
        k.solid(upperWing, 'navy', [5 * side, 6]) +
        k.path(upperField, 'monarch') +
        k.line('M16-6C42-26 72-54 98-92M18-5C50-18 84-34 116-60', 'navy', 4.6) +
        k.path(
          k.disc(112, -101, 5) +
            k.disc(126, -95, 5.4) +
            k.disc(133, -80, 5) +
            k.disc(129, -63, 4.6) +
            k.disc(118, -45, 4.2),
          'paper'
        ),
      { sx: side * flap }
    );
  const rings = [
    [66, 9.5],
    [51, 12],
    [34, 14.5],
    [14, 16.5],
  ];
  return (
    wing(-1) +
    wing(1) +
    k.line('M-12 22L-22 27M12 22L22 27M-11 38L-20 44M11 38L20 44', 'orange', 7) +
    rings.map(([y, r], i) => k.solid(k.disc(0, y, r), i % 2 ? 'grass' : 'lime', 3)).join('') +
    k.at(0, -20, crawlerFace(k, { joy: 1, ...looks }), { angle: turn })
  );
}

const cocoonShell =
  'M0-142C24-142 36-118 45-86C55-48 40-4 0 0C-40-4-55-48-45-86C-36-118-24-142 0-142Z';
/** A cocoon of soft yarn that stands at 0 0 and is 142 high: the part of it between two heights. */
const cocoon = (k, from, to) => {
  const edge = (y) => k.d`M-70 ${y}L-38 ${y + 9}L-12 ${y - 6}L14 ${y + 8}L40 ${y - 5}L70 ${y + 4}`;
  const wound = Array.from({ length: 9 }, (_, i) => -132 + 17 * i);
  return k.clip(
    `${edge(from)}L${edge(to).slice(1).split('L').reverse().join('L')}Z`,
    k.solid(cocoonShell, 'yarn', 9) +
      k.clip(
        cocoonShell,
        k.line(
          wound.map((y) => k.d`M-60 ${y + 14}Q4 ${y + 26} 60 ${y - 12}`).join(''),
          k.ink('yarn'),
          3.4,
          0.4
        ) +
          k.line(
            wound.map((y) => k.d`M-60 ${y - 6}Q-6 ${y + 26} 60 ${y + 18}`).join(''),
            '#fffdf2',
            4,
            0.7
          ) +
          k.line('M-31-66Q-31-102-13-124', '#ffffff', 7, 0.6)
      )
  );
};

/** A date to hold in the hand, like a playing card. The middle of its lower edge is at 0 0. */
function dateCard(k, day, tone, extra = '') {
  return (
    k.solid(k.pill(0, -56, 82, 112, 12), 'paper', [3, 3]) +
    k.solid('M-41-86V-100Q-41-112-29-112H29Q41-112 41-100V-86Z', tone, [2, 3]) +
    k.line('M-20-118V-104M20-118V-104', '#8794a6', 6) +
    k.line('M-20.8-118V-106M19.2-118V-106', '#eef2f4', 2.4) +
    k.write(day, 0, -44, 56) +
    extra
  );
}

/** The paw of a spaniel that holds a card from behind: its toes come over the lower edge at 0 0. */
const spanielPaw = (k) =>
  k.solid(
    'M-26 0C-25-17-12-24 0-24C13-24 26-16 26 0C27 16 14 22 0 22C-15 22-28 15-26 0Z',
    '#ffdcab',
    5
  ) + k.line('M-9-21V-9M9-21V-9', '#dd9550', 3.5);

/** Two strokes across a date card. One can still read what is no good. */
const crossOut = (k, done) => {
  const stroke = (side, u) =>
    u > 0.02 ? k.d`M${-31 * side} -78L${-31 * side + 62 * side * u} ${-78 + 66 * u}` : '';
  return k.line(
    stroke(1, k.span(done, 0, 0.5)) + stroke(-1, k.span(done, 0.5, 1)),
    'red',
    14,
    0.93
  );
};

/** A wall of bricks, light from the top left. Each second row is shifted by half a brick. */
function brickWall(k) {
  const tones = ['#4aa9a6', '#3f9a9c', '#55b4ae', '#388f93'];
  const bricks = tones.map(() => []);
  for (let row = 0; row < 8; row++)
    for (let i = -1; i < 5; i++)
      bricks[(5 * row + 3 * i + 7) % 4].push(
        k.pill(100 * i + 50 * (row % 2) + 50, 42 * row + 14, 92, 34, 8)
      );
  return (
    k.path('M0 0H480V360H0Z', '#2d7b83') +
    bricks.map((some, i) => k.path(some.join(''), tones[i])).join('') +
    k.oval(90, 20, 330, 250, 'glow', 0.42) +
    k.path('M0 318H480V360H0Z', '#235a64') +
    k.path('M0 318H480V324H0Z', '#4aa9a6', 0.6)
  );
}

/** The poster of the greatest singer of all times. Its upper left corner is at 0 0, 232 × 290. */
function poster(k, song) {
  const ray = (i) => {
    const p = (turn) => k.d`${116 + 330 * Math.sin(turn)} ${132 - 330 * Math.cos(turn)}`;
    return `M116 132L${p((i * Math.PI) / 8)}L${p(((i + 0.5) * Math.PI) / 8)}Z`;
  };
  const rays = Array.from({ length: 16 }, (_, i) => ray(i)).join('');
  const star = (x, y, r) => k.star(x, y, r, 'gold');
  return (
    k.path(k.pill(116, 145, 232, 290, 5), 'paper') +
    k.clip(
      k.pill(116, 145, 212, 270, 4),
      k.path('M0 0H232V290H0Z', 'gold') +
        k.path(rays, 'coral') +
        k.path(k.disc(116, 128, 88), 'cream') +
        k.actor('bociana', 'signature', song, { x: 104, y: 246, height: 206, shadow: 0 }) +
        k.path('M0 226H232V290H0Z', 'navy') +
        k.path('M0 222H232V228H0Z', 'cream') +
        k.write('19:00', 116, 254, 33, 'gold', 26) +
        star(30, 254, 9) +
        star(202, 254, 9)
    )
  );
}

/**
 * The poster while it is rolled up, its middle at 0 0, 240 wide. `r` is how thick it is, `guest` 0…1
 * how much of it is somebody who did not get away in time.
 */
function paperRoll(k, r, guest = 0) {
  const b = Math.max(r, k.lerp(r, 40, guest));
  const way = k.d`M-114 ${-r}H-70C-40 ${-r}-44 ${-b} 0 ${-b}C44 ${-b} 40 ${-r} 70 ${-r}H114Q122 0 114 ${r}H70C40 ${r} 44 ${b} 0 ${b}C-44 ${b}-40 ${r}-70 ${r}H-114Z`;
  return (
    k.at(5, 7, k.path(way, '#143c46', 0.28)) +
    k.solid(way, 'paper', [2, 0.45 * r]) +
    (guest > 0.5
      ? k.line('M-30-18Q-24-28-12-31M26 16Q36 10 41 1M-46 12Q-40 18-31 20', '#d9bf97', 3, 0.8)
      : '') +
    k.oval(-114, 0, 0.42 * r, r, '#e7cfa8') +
    k.line(
      k.d`M${-114 + 0.02 * r} ${-0.55 * r}A${0.24 * r} ${0.55 * r} 0 1 0 ${-114 + 0.14 * r} ${0.32 * r}`,
      '#b99a6b',
      2.4
    )
  );
}

/** A brush for paste, held at 0 0. Its bristles point to the right. */
const pasteBrush = (k) =>
  k.line('M-20 3L36-5', 'wood', 7) +
  k.solid('M34-22L44-24L50 12L40 14Z', 'steel', 2) +
  k.solid('M44-26C54-28 62-26 66-22C62-12 66 2 72 8C68 14 58 16 50 15Z', '#f3d79f', 3);
const pasteBucket = (k) =>
  k.line('M-26-40C-24-68 24-68 26-40', 'navy', 4) +
  k.solid('M-28-42H28L22-4Q21 0 16 0H-16Q-21 0-22-4Z', 'coral', 6) +
  k.oval(0, -42, 28, 7, k.ink('coral')) +
  k.oval(0, -41, 24, 5, '#fff6e2') +
  k.path('M-16-39Q-14-24-10-24Q-6-24-7-38Z', '#fff6e2');

/** A football around 0 0. `roll` turns it, the light on it stays where it is. */
function football(k, r, roll = 0) {
  const p = (turn, far) =>
    k.d`${far * r * Math.sin(2 * Math.PI * turn)} ${-far * r * Math.cos(2 * Math.PI * turn)}`;
  const five = [0, 0.2, 0.4, 0.6, 0.8];
  const middle = `M${five.map((a) => p(a, 0.38)).join('L')}Z`;
  const outer = five.map(
    (a) =>
      `M${p(a - 0.06, 1.1)}L${p(a - 0.047, 0.82)}L${p(a, 0.68)}L${p(a + 0.047, 0.82)}L${p(a + 0.06, 1.1)}Z`
  );
  const seams = five.map(
    (a) => `M${p(a, 0.38)}L${p(a, 0.7)}M${p(a + 0.047, 0.82)}L${p(a + 0.153, 0.82)}`
  );
  return (
    k.solid(k.disc(0, 0, r), 'paper', 0.14 * r) +
    k.clip(
      k.disc(0, 0, r),
      k.at(
        0,
        0,
        k.path(middle + outer.join(''), 'navy') + k.line(seams.join(''), 'navy', 0.09 * r),
        {
          angle: roll,
        }
      ) +
        k.path(
          k.d`M${1.2 * r} ${-0.7 * r}V${1.2 * r}H${-0.7 * r}C${0.5 * r} ${r} ${0.95 * r} ${0.4 * r} ${1.2 * r} ${-0.7 * r}Z`,
          'navy',
          0.18
        )
    ) +
    k.oval(-0.42 * r, -0.52 * r, 0.2 * r, 0.13 * r, '#ffffff', 0.9)
  );
}

/** The people on the stand, far away: only heads, and wings when they cheer. `up` lifts each one. */
function crowd(k, y, count, tone, up) {
  const heads = Array.from({ length: count }, (_, i) => {
    const [x, high] = [((i + 0.5) * 480) / count, y - 15 * up(i)];
    const wing = (side) =>
      k.d`M${x + 9 * side} ${high + 16}C${x + 13 * side} ${high + 8} ${x + 13 * side} ${high - 12 * up(i)} ${x + 19 * side} ${high - 13 * up(i)}C${x + 25 * side} ${high - 11 * up(i)} ${x + 22 * side} ${high + 12} ${x + 13 * side} ${high + 24}Z`;
    return (
      k.d`M${x - 15} ${y + 40}V${high}A15 15 0 0 1 ${x + 15} ${high}V${y + 40}Z` +
      (up(i) > 0.05 ? wing(-1) + wing(1) : '')
    );
  });
  return k.path(heads.join(''), tone);
}

/** The score, red against blue. `flip` 0…1 turns the red side from its old number to the next. */
function scoreboard(k, [red, next], blue, flip) {
  const plate = (x, tone, sign, sy = 1) =>
    k.at(x, 0, k.solid(k.pill(0, 0, 52, 54, 10), tone, 4) + k.write(sign, 0, 0, 36, 'paper'), {
      sy,
    });
  const turn = Math.cos(Math.PI * flip);
  return (
    k.at(6, 9, k.path(k.pill(0, 0, 146, 78, 16), '#1d4a45', 0.2)) +
    k.solid(k.pill(0, 0, 146, 78, 16), 'navy', 5) +
    plate(-34, 'coral', turn > 0 ? red : next, Math.max(0.06, Math.abs(turn))) +
    plate(34, 'blue', blue) +
    k.path(k.disc(0, -9, 3.6) + k.disc(0, 9, 3.6), 'paper')
  );
}

const raccoonHead = both(-52, [
  [30, -52, 54, -36, 56, -10],
  [62, -4, 70, 6, 72, 18],
  [66, 18, 62, 18, 58, 16],
  [60, 22, 60, 28, 58, 35],
  [51, 33, 48, 32, 44, 30],
  [34, 46, 17, 51, 0, 51],
]);
const raccoonMuzzle = both(2, [
  [14, 4, 27, 16, 25, 30],
  [23, 44, 11, 49, 0, 49],
]);

/** A raccoon from the front. The middle of its face is at 0 0, it is 144 wide. `gaze` is { x, y }. */
function raccoon(k, { blink = 0, open = 0, gaze = { x: 0, y: 0 } } = {}) {
  const ear = (side) =>
    k.solid(
      k.d`M${side * 22} -42C${side * 28} -68 ${side * 48} -74 ${side * 57} -63C${side * 66} -50 ${side * 60} -28 ${side * 48} -18Z`,
      'coat',
      4
    ) +
    k.path(
      k.d`M${side * 33} -41C${side * 36} -56 ${side * 46} -61 ${side * 52} -54C${side * 57} -45 ${side * 53} -34 ${side * 46} -26Z`,
      '#f6cfc0'
    );
  const mask = (side) =>
    k.path(
      k.d`M${side * 4} -4C${side * 10} -28 ${side * 36} -28 ${side * 47} -9C${side * 57} 7 ${side * 56} 20 ${side * 49} 22C${side * 36} 26 ${side * 14} 21 ${side * 4} -4Z`,
      'mask'
    );
  const brow = (side) =>
    k.path(
      k.d`M${side * 5} -15C${side * 11} -36 ${side * 35} -39 ${side * 50} -14C${side * 37} -29 ${side * 20} -29 ${side * 5} -15Z`,
      '#fff3df'
    );
  const cheek = (side) =>
    k.path(
      k.d`M${side * 57} 15C${side * 52} 28 ${side * 35} 26 ${side * 18} 19C${side * 24} 37 ${side * 36} 37 ${side * 44} 30C${side * 50} 33 ${side * 53} 34 ${side * 58} 35C${side * 60} 28 ${side * 60} 21 ${side * 57} 15Z`,
      '#fff3df'
    );
  const eye = (side) => {
    if (blink > 0.6)
      return k.line(k.d`M${side * 27 - 10} 2Q${side * 27} -9 ${side * 27 + 10} 2`, '#fff3df', 4.4);
    const [x, y] = [side * 27 + 3 * gaze.x, -1 + 3 * gaze.y];
    return (
      k.oval(side * 27, -1, 12.6, 14, '#ffffff') +
      k.oval(x, y, 9.6, 11.2, '#2c1f2e') +
      k.oval(x + 2.6, y - 4.6, 3.7, 3.7, '#ffffff') +
      k.oval(x - 3.2, y + 4, 1.9, 1.9, '#ffffff', 0.85)
    );
  };
  return (
    ear(-1) +
    ear(1) +
    k.solid(raccoonHead, 'coat', 7) +
    k.path('M-7-52C-4-34-6-20-9-6H9C6-20 4-34 7-52Z', 'mask', 0.8) +
    cheek(-1) +
    cheek(1) +
    mask(-1) +
    mask(1) +
    brow(-1) +
    brow(1) +
    k.path(raccoonMuzzle, '#fff3df') +
    eye(-1) +
    eye(1) +
    k.line('M0 24V31', '#4a3b48', 3.6) +
    (open > 0.3
      ? k.path(
          k.d`M-15 30Q0 36 15 30Q13 ${34 + 14 * open} 0 ${34 + 14 * open}Q-13 ${34 + 14 * open}-15 30Z`,
          '#7c2b33'
        ) + k.oval(0, 30 + 13.5 * open, 7.5, 3.6, '#ff8d86')
      : k.line('M-12 32Q-5 39 0 32Q5 39 12 32', '#4a3b48', 3.6)) +
    k.solid('M-12 16C-12 9 12 9 12 16C12 23 4 27 0 27C-4 27-12 23-12 16Z', '#3a2c38', 2) +
    k.oval(-4, 15, 3.4, 2, '#ffffff', 0.75)
  );
}

/** An arm with a paw: from the shoulder over the elbow to the wrist, each [x, y]. */
function raccoonArm(k, shoulder, elbow, wrist) {
  // Its two edges run beside the curve, further apart at the shoulder than at the wrist.
  const beside = ([x, y], [ax, ay], [bx, by], wide) => {
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const [dx, dy] = [(-(by - ay) / long) * wide, ((bx - ax) / long) * wide];
    return [k.d`${x + dx} ${y + dy}`, k.d`${x - dx} ${y - dy}`];
  };
  const [a1, a2] = beside(shoulder, shoulder, elbow, 16);
  const [b1, b2] = beside(elbow, shoulder, wrist, 15);
  const [c1, c2] = beside(wrist, elbow, wrist, 11);
  const [x, y] = wrist;
  const turn = (Math.atan2(y - elbow[1], x - elbow[0]) * 180) / Math.PI + 90;
  return (
    k.solid(`M${a1}Q${b1} ${c1}L${c2}Q${b2} ${a2}Z`, 'coat', 4) +
    k.at(
      x,
      y,
      k.line('M-9-12L-12-21M0-14V-25M9-12L12-21', '#4c3c4b', 9) +
        k.solid('M-14 2C-16-10-8-17 0-17C8-17 16-10 14 2C13 9-13 9-14 2Z', 'mask', 3),
      { angle: turn }
    )
  );
}

/** What is left of a fish, head to the right, 108 long. */
const fishbone = (k) =>
  k.line('M-26 0H26', 'paper', 6) +
  k.line('M-14-14Q-9 0-14 14M0-15Q5 0 0 15M14-16Q19 0 14 16', 'paper', 5.4) +
  k.solid('M24 0C28-20 50-22 62-2C54 20 30 18 24 0Z', 'paper', 3) +
  k.line('M43-9L49-3M49-9L43-3', '#4a3b48', 3) +
  k.solid('M-22 0L-48-18Q-42 0-48 18Z', 'paper', 3);

/** A banana skin. As a hat it sits on 0 0. */
const bananaSkin = (k) =>
  k.solid(
    'M-8-22C-30-20-58-4-66 24C-68 35-57 37-52 28C-43 11-28 0-14-2C-19 12-18 28-9 39C-2 45 7 41 5 30C3 17 5 5 11-2C27 0 42 11 51 26C57 36 68 32 64 22C55-4 30-20 8-22Z',
    'gold',
    4
  ) +
  k.path(
    'M-14-2C-28 0-43 11-52 28C-46 8-32-8-14-10ZM11-2C27 0 42 11 51 26C46 6 30-9 11-10Z',
    '#fff1bd',
    0.8
  ) +
  k.solid('M-8-18L-6-40Q0-45 6-40L8-18Z', 'gold', 3) +
  k.oval(0, -41, 6, 3.6, '#8a5a2b');

export const pictures = {
  // The party does not take place on the fifth. It is lifted up with everything on it, and set down
  // a week later. And the guest? Runs after it.
  przełożyć: {
    ms: 6000,
    still: 0.43,
    draw(moment, k) {
      const t = moment % 1;
      const [fifth, twelfth, base] = [134, 346, 262];
      const across = k.ramp(t, 0.27, 0.55);
      const speed = k.beat(t, 0.28, 0.54);
      const high = k.hold(t, 0.17, 0.29, 0.49, 0.595);
      const lands = k.beat(t, 0.59, 0.65);
      const x = k.lerp(fifth, twelfth, across);
      const y = base - 92 * high - 14 * speed;
      const tilt = 7 * speed - 6 * k.beat(t, 0.49, 0.6) - 2 * k.beat(t, 0.17, 0.26);
      // The server slides under the cake from the right, and out again.
      const away = 380 * (t < 0.5 ? 1 - k.ramp(t, 0.02, 0.15) : k.ramp(t, 0.635, 0.76));
      const happy = k.hold(t, 0.66, 0.68, 0.84, 0.87);

      const cake = (lit) => k.at(0, 0, birthdayCake(k, lit), { scale: 1.36 });
      const party = k.at(0, 0, cake(1 - 0.45 * speed + 0.35 * lands), {
        sx: 1 + 0.05 * lands,
        sy: 1 - 0.07 * lands,
      });
      const hat =
        k.solid('M-14 0L0-38L14 0Q0 6-14 0Z', 'gold', 3) + k.solid(k.disc(0, -39, 6), 'paper', 2);
      const guest = (gx, gy, options = {}) =>
        k.shadow(gx, 322, 26 - 0.1 * (320 - gy), 1 - 0.006 * (320 - gy)) +
        k.at(
          gx,
          gy,
          k.bird(0, 0, 100, { tone: 'plum', ...options }) + k.at(4, -95, hat, { angle: -4 }),
          {
            scale: 0.6,
            angle: options.lean ?? 0,
          }
        );
      // It jumps, and then it flies after the cake as fast as it can.
      const flight = k.span(t, 0.3, 0.63);
      const flies = k.hold(t, 0.29, 0.33, 0.59, 0.63);
      const cheers = 15 * happy * Math.abs(k.swing(t, 9));
      const [gx, gy] = [
        k.lerp(46, 240, k.ramp(t, 0.31, 0.64)),
        320 - 20 * k.beat(t, 0.2, 0.28) - 112 * Math.sin(Math.PI * flight) ** 0.8 - cheers,
      ];
      const runner = guest(gx, gy, {
        open: Math.max(k.hold(t, 0.2, 0.23, 0.56, 0.62), 0.6 * happy),
        wing: Math.max(k.beat(t, 0.2, 0.3), flies * (0.55 + 0.45 * k.swing(t, 24)), 0.7 * happy),
        blink: k.beat(t, 0.08, 0.11),
        lean: 9 * flies,
      });
      const place = (px, art = '') =>
        k.at(px, base, `<g>${k.oval(0, 0, 78, 17, '#eadcc3', 0.9)}${art}</g>`);
      const crumbs = k.line('M-46 2v.1M-20 9v.1M8-6v.1M31 6v.1M52-2v.1', '#e0708c', 6);
      const gone = k.span(t, 0.2, 0.24);
      const book = (now) =>
        openPlanner(
          k,
          ['5', 'coral', now && gone ? place(fifth, crumbs) : ''],
          ['12', 'blue', now && t > 0.6 ? '' : place(twelfth)]
        );
      const hand = (hx, hy) =>
        k.hand(hx + 134, hy - 80, 92, { pose: 'grab', whose: 'rudek', angle: 222 });

      // Then the next planner with the next party.
      const turn = k.ramp(t, 0.89, 1);
      const now =
        k.at(0, 0, k.arrow(190, 304, 272, 304, { width: 11, grow: k.ramp(t, 0.29, 0.42) }), {
          opacity: 1 - k.ramp(t, 0.57, 0.62),
        }) +
        (high < 0.5 ? k.shadow(x, y + 5, 86) : k.shadow(x, base + 8, 70, 0.6)) +
        (away < 379 ? k.at(x + away, y + 7, cakeServer(k), { angle: away ? 0 : tilt }) : '') +
        k.at(x, y, party, { angle: tilt }) +
        [-1, 1]
          .map((side) => k.puff(x + 78 * side, base + 4, 18, k.span(t, 0.595, 0.74)))
          .join('') +
        runner +
        (away < 379 ? hand(x + away, y + 7) : '');
      const next = k.shadow(fifth, base + 5, 86) + k.at(fifth, base, cake(1)) + guest(46, 320);
      return (
        k.backdrop('butter') +
        k.at(-500 * turn, 0, book(true) + now) +
        (turn ? k.at(500 * (1 - turn), 0, book(false) + next) : '')
      );
    },
  },

  // They sing already, and then the stamp comes down. No birthday this year. The cake is safe.
  odwołać: {
    ms: 6000,
    still: 0.49,
    draw(moment, k) {
      const t = moment % 1;
      const hit = 0.25;
      const comes = k.ramp(t, 0.12, 0.2);
      const slams = k.span(t, 0.225, hit) ** 2;
      const lifts = k.ramp(t, 0.35, 0.44);
      const goes = k.ramp(t, 0.66, 0.77);
      // Over the page it takes a run-up, and after the blow it hangs there, pleased with itself.
      const ready = k.lerp(-70, 124 - 26 * k.ramp(t, 0.19, 0.224), comes);
      const rubber = k.lerp(k.lerp(ready, 286, slams), 152 - 250 * goes, lifts);
      const tilt = -7 * lifts + 2.5 * k.shake(t, 0.27, 0.35, 2);
      const jolt = 5 * k.shake(t, hit, 0.33, 3);

      // Both jump aside, and hop back when somebody has turned the page.
      const aside = k.ramp(t, 0.19, 0.255) * (1 - k.ramp(t, 0.92, 0.985));
      const leap = k.beat(t, 0.19, 0.265) + k.beat(t, 0.915, 0.985);
      const sings = k.hold(t, 0, 0.03, 0.12, 0.16);
      const gasp = k.hold(t, 0.14, 0.17, 0.34, 0.4);
      const sad = k.hold(t, 0.34, 0.46, 0.88, 0.93);
      const guest = (side, y, h, options, art) => {
        const beat = Math.abs(k.swing(t, 8, 0.125 * side));
        const x = 240 + side * k.lerp(86, 178, aside);
        const up = 62 * leap + 9 * sings * beat + Math.abs(jolt) * k.span(aside, 0.9, 1);
        const open = Math.max(gasp, sings * beat);
        return (
          k.shadow(x, y + 1, 0.42 * h, 1 - 0.7 * leap) +
          k.at(x, y - up, art(k.bird(0, 0, h, { ...options, open })), {
            angle: side * (14 * leap - 8 * sad),
          })
        );
      };
      const lit = 1 - k.ramp(t, hit - 0.01, hit + 0.015) * (1 - k.pop(t, 0.93, 0.99));
      const wobbles = 7 * sings * k.swing(t, 4) - 12 * leap + 9 * k.shake(t, 0.26, 0.42, 2);
      const cake =
        birthdayCake(k, lit * (0.93 + 0.07 * k.swing(t, 24))) +
        k.at(0, -90, k.steam(0, 0, 3 * t, { size: 22, tone: '#fff1ea' }), {
          opacity: k.hold(t, 0.27, 0.3, 0.5, 0.62),
        });
      // The balloon loses its air. In the end it lies behind its owner.
      const limp = k.ramp(t, 0.38, 0.74) * (1 - k.ramp(t, 0.9, 0.97));
      const [bx, by] = [30 + 8 * limp + 4 * k.swing(t, 3), k.lerp(-150, -16, limp)];
      const knot = [bx - 8 * limp, by + 28 - 16 * limp];
      const balloon = k.at(
        bx,
        by,
        k.path('M-6 33L0 24L6 33Z', k.ink('teal')) +
          k.solid(
            'M0-30C16-30 25-18 25-4C25 12 10 26 0 26C-10 26-25 12-25-4C-25-18-16-30 0-30Z',
            'teal',
            5
          ) +
          k.line('M-15-8Q-14-19-5-22', '#ffffff', 5, 0.7),
        { angle: 38 * limp + 5 * k.swing(t, 3), sx: 1 - 0.3 * limp, sy: 1 - 0.45 * limp }
      );
      const string = k.d`M24-38Q${40 + 4 * limp} ${-84 + 66 * limp} ${knot[0]} ${knot[1]}`;
      const cone =
        k.solid('M-13 1L0-32L13 1Q0 7-13 1Z', 'gold', 2) +
        k.solid(k.disc(0, -33, 5.5), 'paper', 1.5);

      const notes = [0, 1].map((i) => {
        const u = k.after(4 * t, 0.5 * i);
        const sign = k.note(0, 0, 15, i ? 'coral' : 'plum', i === 1);
        return k.at(202 + 74 * i + 8 * k.swing(u), 194 - 74 * u, sign, {
          opacity: sings * k.hold(u, 0, 0.2, 0.6, 1),
        });
      });
      const dust = [-1, 1].map((side) =>
        k.puff(240 + side * (104 + 20 * k.span(t, hit, 0.38)), 308, 26, k.span(t, hit, 0.38))
      );
      return (
        k.backdrop('rose', { ground: 156 }) +
        k.at(
          0,
          0.6 * jolt,
          lyingCalendar(k, { crossed: k.span(t, 0.35, 0.37), turned: k.span(t, 0.84, 0.94) })
        ) +
        k.oval(240, 268, 60 + 60 * comes, 22 + 22 * comes, 'shade', comes * (1 - lifts)) +
        notes.join('') +
        guest(-1, 292, 78, { tone: 'sky' }, (bird) => {
          return bird + k.at(-2, -72, cake, { angle: wobbles, scale: 0.8 });
        }) +
        guest(1, 294, 76, { tone: 'plum', flip: true }, (bird) => {
          return (
            balloon +
            bird +
            k.line(string, 'paper', 2.6) +
            k.at(-3, -72, cone, { angle: -10 - 26 * sad })
          );
        }) +
        dust.join('') +
        k.at(
          240,
          rubber,
          stamp(k) + k.hand(0, -114, 112, { pose: 'grab', whose: 'rudek', angle: 180 }),
          { angle: tilt }
        )
      );
    },
  },

  // From ten to twelve in two pushes. One hoof is enough, and who sleeps up there does not notice.
  przesunąć: {
    ms: 6500,
    still: 0.34,
    draw(t, k) {
      const hour = (h) => 216 + 92 * (h - 10);
      const pushes = [
        [0.07, 0.19],
        [0.26, 0.38],
      ];
      const sum = (part) => pushes.reduce((all, [a, b]) => all + part(a, b), 0);
      // Then he rushes out on the right, and with the next clock he comes in on the left.
      const [out, back] = [k.span(t, 0.8, 0.9) ** 2, 1 - (1 - k.span(t, 0.9, 1)) ** 2];
      const slides = (a, b) => 1 - (1 - k.span(t, a, b)) ** 2.6;
      const time = t < 0.9 ? 10 + sum(slides) : 10;
      const x = t < 0.9 ? hour(time) + 350 * out : k.lerp(-90, hour(10), back);

      // His arm is bent, it stretches with the push, and at the end he jumps for joy.
      const stretch = sum((a, b) => k.ramp(t, a - 0.01, b - 0.04));
      const bent = k.ramp(t, 0.005, 0.05) + k.ramp(t, 0.2, 0.24);
      const again = k.ramp(t, 0.755, 0.8);
      const arm = 1 + stretch - bent;
      const phase =
        t < 0.4
          ? 0.14 + 0.07 * arm
          : t < 0.735
            ? k.lerp(0.21, 1, k.span(t, 0.4, 0.735))
            : 0.21 * again;
      const reach = 0.93 * (94 + 23 * (t < 0.4 ? arm : 1));
      const works =
        sum((a, b) => k.hold(t, a - 0.03, a + 0.02, b, b + 0.05)) +
        k.ramp(t, 0.74, 0.8) +
        1 -
        k.ramp(t, 0, 0.04);
      const boar = {
        x: x - 46 - reach,
        y: 312,
        height: 186,
        lean: 4 + 12 * works,
      };

      // What stands on its feet tips back at the start and forward at the end.
      const starts = sum((a) => k.beat(t, a - 0.01, a + 0.07)) + k.beat(t, 0.79, 0.88);
      const stops = sum((a, b) => k.beat(t, b - 0.06, b + 0.03)) + k.beat(t, 0.95, 1);
      const thud = k.beat(t, 0.565, 0.62);
      const tips = 3.4 * starts - 2.6 * stops;
      const hop = 7 * thud;
      const sleeper = k.actor('rudek', 'doze', k.after(2 * t, 0.1), {
        x: 2,
        y: -170 - 6 * thud,
        height: 116,
        lean: -5 * starts + 6 * stops,
        shadow: 0,
      });

      const mark = (h, long) => k.d`M${hour(h)} 311v${long}`;
      const ticks = Array.from({ length: 21 }, (_, i) => 7.75 + i / 4);
      const ruler =
        k.path('M-10 307H490V370H-10Z', 'cream') +
        k.path('M-10 307H490V311H-10Z', k.ink('cream'), 0.3) +
        (x > hour(10) + 2
          ? k.path(
              k.d`M${hour(10) + 400 * out} 307H${Math.max(hour(10) + 400 * out, x)}V322H${hour(10) + 400 * out}Z`,
              'coral'
            )
          : '') +
        k.line(
          ticks
            .filter((h) => h % 1)
            .map((h) => mark(h, h % 0.5 ? 4 : 7))
            .join(''),
          'navy',
          3,
          0.5
        ) +
        k.line([8, 9, 10, 11, 12].map((h) => mark(h, 11)).join(''), 'navy', 5) +
        [10, 11, 12].map((h) => k.write(h, hour(h), 340, 28)).join('');
      const dust = pushes.map(([a, b]) => k.puff(boar.x - 38, 304, 20, k.span(t, a, b + 0.04)));
      return (
        k.backdrop('lilac', { ground: 292 }) +
        ruler +
        dust.join('') +
        k.shadow(x, 311, 76) +
        k.motion(boar.x - 74, 228, 56, {
          opacity: 0.9 * Math.min(1, out * (1 - out) * 6 + (t > 0.9 ? 1 - back : 0)),
        }) +
        k.at(x, 311 - hop, sleeper + tallClock(k, time, k.swing(t, 6)), { angle: tips }) +
        k.path(k.d`M${x - 9} 310H${x + 9}L${x} 324Z`, 'navy') +
        k.actor('dzejson', 'lesson_complete', phase, boar)
      );
    },
  },

  // She was going to have coffee with somebody. "I can't make it, something has come up." Fallen
  // out, says Polish, and so it has.
  'coś mi wypadło': {
    ms: 6500,
    still: 0.62,
    draw(moment, k) {
      const t = moment % 1;
      const paints =
        k.gradient('hide', hide) + k.gradient('petal', ['#ffd9d6', '#f9b1ba', '#e58a9f']);
      const bursts = 0.2;
      // The doors hold for a while. Then he drops out, and at the end he shuffles back.
      const rattles = k.ramp(t, 0.02, 0.19) * (1 - k.ramp(t, bursts, bursts + 0.01));
      const open = k.pop(t, bursts, 0.3) * (1 - k.ramp(t, 0.93, 0.985));
      const out = k.span(t, bursts, 0.245) ** 1.6 * (1 - k.ramp(t, 0.88, 0.955));
      const flops = k.beat(t, 0.24, 0.29) - 0.4 * k.beat(t, 0.285, 0.34);
      const lands = k.beat(t, 0.395, 0.45);

      // She is on her way out. The doors throw her up, and she comes down on his head.
      const flies = k.span(t, bursts + 0.005, 0.4);
      const hops = k.span(t, 0.84, 0.9);
      const [above, below] = [152 - 9 * lands, 4];
      const up =
        t < 0.4
          ? k.lerp(below, above, flies) + 940 * flies * (1 - flies)
          : k.lerp(above, below, hops) + 150 * hops * (1 - hops);
      const calls = k.hold(t, 0.47, 0.54, 0.77, 0.82);
      const scene =
        t > 0.4 && t < 0.86
          ? ['chat', 0.06 + 0.135 * calls]
          : ['try_again', 0.13 * k.hold(t, 0.12, 0.2, 0.34, 0.4)];
      const place = {
        x: 240,
        y: 330 - up,
        height: 138,
        lean: 360 * k.ramp(flies, 0.05, 0.95) + 2.5 * calls * k.swing(t, 9),
        on: k.hold(t, 0.43, 0.48, 0.81, 0.85),
        shadow: up < below + 1 ? 1 : 0,
      };
      const otter = k.actor('karolina', ...scene, place);

      const flap = (a, b) => k.beat(t, a, b);
      const foot = (side) =>
        k.at(
          240 + side * 124,
          326,
          k.solid(
            'M-31-26C-31-46-18-56 0-56C18-56 31-46 31-26C31-8 20 0 0 0C-20 0-31-8-31-26Z',
            'hide',
            6
          ) + [-15, 0, 15].map((x) => k.oval(x, -7 - 0.1 * Math.abs(x), 6, 5, '#fff1e0')).join('')
        );
      const animal =
        k.at(0, 0, foot(-1) + foot(1), { opacity: k.ramp(out, 0.6, 0.9) }) +
        k.at(
          240,
          k.lerp(262, 328, out),
          elephant(k, {
            ears:
              1.6 * flap(0.21, 0.27) -
              flap(0.27, 0.33) +
              0.7 * (flap(0.56, 0.62) + flap(0.72, 0.78)),
            blink: flap(0.4, 0.44) + flap(0.68, 0.7),
            trunk: flap(0.5, 0.56) + 0.6 * flap(0.72, 0.8),
            look: k.hold(t, 0.28, 0.33, 0.84, 0.88),
          }),
          {
            scale: k.lerp(0.5, 0.96, out),
            sx: 1 + 0.07 * flops + 0.03 * lands,
            sy: 1 - 0.12 * flops - 0.05 * lands,
          }
        );
      const hanger = (x, i) =>
        k.at(x, 62, k.line('M0 0C4-6 8 0 0 6V9L-17 20H17L0 9', 'wood', 3.4), {
          angle: 24 * k.shake(k.after(t, bursts), 0, 0.5, 6 + i),
        });
      const back =
        k.solid('M134 330C122 206 154 106 240 102C326 106 358 206 346 330Z', 'hide', 12) +
        k.line('M166 206Q172 158 204 134', '#ffffff', 9, 0.3);
      const inside =
        k.line('M140 60H340', 'gold', 6) +
        hanger(166, 0) +
        hanger(196, 1) +
        hanger(318, 2) +
        (open ? k.at(0, 230 * (1 - out), back) : '');
      // Before it happens, the tip of a trunk feels its way out between the doors.
      const peeks = k.hold(t, 0.05, 0.09, 0.14, 0.165);
      const tip = k.clip(
        'M240 60H360V260H240Z',
        k.at(
          240,
          122,
          k.line('M-14 3C14-4 30 12 25 34', k.ink('hide'), 25, 0.4) +
            k.line('M-16 0C12-6 28 10 23 31', '#a5b8dc', 23) +
            k.at(
              22,
              41,
              k.oval(0, 0, 11.5, 5, '#8797c6') +
                k.oval(-4, 0.4, 2.6, 1.8, '#46517f') +
                k.oval(4, 0.4, 2.6, 1.8, '#46517f'),
              { angle: 12 }
            ),
          { sx: peeks, sy: 0.5 + 0.5 * peeks, angle: 9 * k.swing(t, 16) * peeks }
        )
      );
      const wings = wardrobeWing(k, -1, open) + wardrobeWing(k, 1, open);
      const near = out > 0.5;
      const wardrobe =
        k.solid(k.pill(240, 180, 262, 288, 12), wardrobeTone, 7) +
        k.inset('M132 316V48H348V316Z', '#ffe7b8', 12, inside) +
        k.solid(
          'M96 40Q96 20 116 20H364Q384 20 384 40Q384 50 372 50H108Q96 50 96 40Z',
          wardrobeTone,
          5
        ) +
        k.line('M118 29H214', '#fff6dc', 5, 0.45) +
        (open && !near ? animal : '') +
        wings +
        tip;
      const dust = [-1, 1].flatMap((side) =>
        [0, 1].map((i) => {
          const u = k.span(t, 0.235, 0.46 + 0.1 * i);
          return k.puff(240 + side * (150 + 34 * i + 40 * u), 324 - 16 * i, 36 - 8 * i, u);
        })
      );

      // A boot comes flying after him and lands on its sole.
      const thrown = k.span(t, 0.215, 0.36) * (1 - k.ramp(t, 0.86, 0.93));
      const boot = k.at(
        k.lerp(320, 456, thrown),
        k.lerp(230, 303, thrown) - 420 * thrown * (1 - thrown),
        k.shadow(6, 28, 36, k.ramp(thrown, 0.9, 1)) +
          k.at(0, 0, rubberBoot(k), { angle: 360 * thrown + 9 * k.shake(t, 0.36, 0.52, 3) }),
        { scale: k.ramp(thrown, 0, 0.15) }
      );

      // What she was looking forward to, and what she says about it into the phone.
      const cup = k.cup(-8, 27, 50, { tone: 'blue', band: 'paper' });
      const plans = Math.max(1 - k.ramp(t, bursts, bursts + 0.012), k.pop(t, 0.95, 1));
      const wish = k.at(
        406,
        108,
        k.at(
          -406,
          -108,
          k.thought(406, 108, 140, 112, cup + k.heart(40, -20, 16), { to: [292, 208] })
        ),
        { scale: plans }
      );
      const says = k.pop(t, 0.545, 0.61) * (1 - k.ramp(t, 0.775, 0.8));
      const word = () => {
        const { voice } = k.face('karolina', ...scene, place);
        const bubble = k.speech(402, 84, 124, 106, cup + k.cross(24, 18, 27), { to: voice });
        return k.at(voice.x, voice.y, k.at(-voice.x, -voice.y, bubble), { scale: says });
      };
      return (
        k.backdrop('peach') +
        paints +
        k.at(
          -26,
          0,
          k.shadow(240, 324, 196) +
            k.burst(240, 180, 190, k.span(t, bursts, 0.31), { count: 14, width: 12 }) +
            k.at(240, 324, k.at(-240, -324, wardrobe), {
              angle: 1.2 * rattles * k.swing(t, 34),
              sx: 1 + 0.03 * rattles,
            }) +
            (near ? animal : '') +
            boot +
            dust.join('') +
            otter +
            wish +
            k.puff(406, 108, 62, k.span(t, bursts, 0.29), { tone: '#ffffff' }) +
            (says > 0.02 ? word() : '')
        )
      );
    },
  },

  // A year goes by, and another one. The photo is very old, and he has not changed a bit.
  aktualny: {
    ms: 6500,
    still: 0.15,
    draw(t, k) {
      // One round is one year: the tree blossoms, is green, turns red, and stands in the snow.
      const seasons = [
        ['#ffd3dc', '#f9a9bf', '#e87f9d'],
        ['#a9dc9c', '#63b96f', '#3c935f'],
        ['#ffc070', '#f28b3b', '#d5642a'],
        ['#ffffff', '#e9f1fd', '#bccdec'],
      ];
      const year = 4 * k.after(t, 0.03);
      const now = Math.floor(year);
      const snow = { lies: k.ramp(t, 0.79, 0.87), melts: k.ramp(t, 0.95, 1) };
      const paints = [now, (now + 1) % 4].map((i) => k.gradient('season' + i, seasons[i])).join('');
      // The new season runs through the crown from the left to the right, one tuft after the other.
      const puffs = [
        [408, -4, 72],
        [478, 28, 56],
        [282, 20, 68],
        [350, 44, 46],
        [226, 72, 54],
        [14, 80, 64],
        [162, 24, 82],
        [66, 28, 80],
        [122, 82, 56],
      ].map(([x, y, r]) => {
        const tuft = (season) => k.solid(k.scallop(0, 0, r, 11), 'season' + season, 8);
        const from = 0.7 + x / 3000;
        const next = k.pop(year - now, from, from + 0.13);
        return (
          k.at(x, y, tuft(now)) + (next ? k.at(x, y, tuft((now + 1) % 4), { scale: next }) : '')
        );
      });

      // What comes down from the tree in each season. It never falls in front of a face.
      const lanes = [30, 150, 338, 128, 430, 112, 36, 146, 384, 332, 140, 460, 24, 120];
      const falls = (from, count, drop) =>
        Array.from({ length: count }, (_, i) => {
          const u = k.span(t, from + 0.0095 * i, from + 0.0095 * i + 0.13);
          if (u <= 0 || u >= 1) return '';
          const x = lanes[i] + 12 * k.swing(u, 1.5, i / 5);
          return k.at(x, 116 + ((i * 53) % 34) + 196 * u, drop(i), {
            angle: 60 * i + 260 * u,
            opacity: k.hold(u, 0, 0.1, 0.9, 1),
          });
        }).join('');
      const petals = falls(0.05, 8, () => k.oval(0, 0, 6, 3.8, '#ffc6d5'));
      const foliage = falls(0.52, 14, (i) =>
        k.path('M0-10C8-5 8 5 0 10C-8 5-8-5 0-10Z', ['#e2622c', '#f5a93b', '#c94a30'][i % 3])
      );
      const flakes = falls(0.755, 12, (i) => k.oval(0, 0, 3 + (i % 3), 3 + (i % 3), '#ffffff'));

      // In summer an apple hits his hat. He thinks about it, and blinks.
      const hits = 0.365;
      const bounce = (a, b, from, to, high) => {
        const u = k.span(t, a, b);
        return [k.lerp(from[0], to[0], u), k.lerp(from[1], to[1], u) - 4 * high * u * (1 - u), u];
      };
      const [hat, shell] = [
        [280, 154],
        [390, 206],
      ];
      const path =
        t < hits
          ? [280, k.lerp(96, 154, k.span(t, hits - 0.035, hits) ** 2), 0]
          : t < 0.435
            ? bounce(hits, 0.435, hat, shell, 58)
            : bounce(0.435, 0.5, shell, [506, 330], 34);
      const apple =
        t > 0.27 && t < 0.5
          ? k.at(
              path[0],
              path[1],
              k.line('M0-8Q1-14 5-16', '#7a4a26', 3) +
                k.path('M3-12Q10-18 15-12Q9-8 3-12Z', 'leaf') +
                k.solid(
                  'M0-8C8-13 14-7 13 1C12 9 5 12 0 10C-5 12-12 9-13 1C-14-7-8-13 0-8Z',
                  'red',
                  2.5
                ) +
                k.line('M-8-2Q-8-6-5-7', '#ffffff', 2.6, 0.8),
              { angle: t < hits ? 0 : 900 * (t - hits), scale: k.ramp(t, 0.27, 0.32) }
            )
          : '';
      const knock = k.beat(t, hits - 0.004, hits + 0.03);

      const cobweb = k.line(
        'M94-78L52-72M94-78L62-48M94-78L88-40M72-75Q72-66 78-62Q86-60 91-59M61-73Q62-60 70-55Q80-50 89-49',
        '#ffffff',
        1.8,
        0.85
      );
      const photo =
        k.at(6, 10, k.path(k.pill(0, 0, 196, 162, 17), '#2c3a5e', 0.2)) +
        k.solid(k.pill(0, 0, 196, 162, 19), 'gold', 6) +
        k.line(k.pill(0, 0, 177, 143, 12), k.ink('gold'), 2.5, 0.35) +
        k.inset(
          k.pill(0, 0, 164, 130, 9),
          '#f6e6c4',
          7,
          k.path('M-90 40Q0 27 90 40V74H-90Z', '#dfc597') +
            k.at(3, 56, tortoise(k, longAgo, 'then-'), { scale: 0.6 }) +
            k.line('M26-54L46-22M37-56L50-35', '#fff6e0', 1.8, 0.7)
        ) +
        cobweb +
        snowed(
          k,
          'M-98-68V-82Q-98-95-84-95H84Q98-95 98-82V-68Q85-78 72-69Q57-80 42-69Q25-79 8-69Q-9-80-26-69Q-43-79-60-69Q-79-80-98-68Z',
          0,
          -81,
          snow,
          false
        );
      // The photo is as right as ever: the check mark is renewed with every season.
      const valid = [0.05, 0.3, 0.55, 0.8].reduce((sum, at) => sum + k.beat(t, at, at + 0.06), 0);
      return (
        k.backdrop('sky', {
          shape: false,
          ground: 284,
          to: 'lilac',
          by: 0.5 * snow.lies * (1 - snow.melts),
        }) +
        paints +
        k.shadow(136, 326, 92) +
        k.solid(
          'M76 330C98 300 104 180 90 80H188C176 180 180 300 204 330Q170 322 140 330Q110 322 76 330Z',
          'wood',
          9
        ) +
        puffs.join('') +
        k.at(
          128,
          222,
          photo +
            k.at(76, 60, k.path(k.disc(0, 0, 36), 'paper') + k.check(0, 1, 27), {
              scale: 1 + 0.16 * valid,
            }),
          { angle: -3 }
        ) +
        k.shadow(354, 322, 108) +
        k.at(
          354,
          322,
          tortoise(k, today, 'now-', {
            blink: k.beat(t, 0.12, 0.15) + k.hold(t, 0.4, 0.41, 0.43, 0.44) + k.beat(t, 0.9, 0.93),
            chew: k.swing(t, 14),
            snow,
          }),
          { scale: 0.92, sy: 1 - 0.035 * knock }
        ) +
        apple +
        petals +
        foliage +
        flakes
      );
    },
  },

  // The same bow, the same smile, but with this photo nobody will let her through any more.
  nieaktualny: {
    ms: 6500,
    still: 0.711,
    draw(t, k) {
      const paints =
        k.gradient('grass', ['#cdeb90', '#93ca55', '#649f3c']) +
        k.gradient('lime', ['#e6f3ab', '#bcdf72', '#88b84c']) +
        k.gradient('monarch', ['#ffcb72', '#f79440', '#e0632d']) +
        k.gradient('yarn', ['#fffaf0', '#f8e9c4', '#dfc08a']);
      const [x, ground] = [324, 322];
      const pops = 0.43;
      const opens = k.pop(t, pops, 0.55);
      const gone = k.ramp(t, 0.87, 0.97);
      const next = k.ramp(t, 0.9, 1);

      // Now the photo does not fit any longer, and it slips.
      const wrong = k.ramp(t, 0.6, 0.67);
      const slips = k.pop(t, 0.62, 0.78) * (1 - k.ramp(t, 0.9, 0.98));
      const photo =
        k.at(5, 9, k.path(k.pill(0, 92, 164, 196, 12), '#4a1533', 0.15)) +
        k.solid(k.pill(0, 92, 164, 196, 13), 'paper', 5) +
        k.inset(
          k.pill(0, 78, 138, 144, 8),
          'sky',
          6,
          k.path(k.disc(0, 106, 62), '#ffffff', 0.3) +
            k.path('M-80 142Q0 128 80 142V170H-80Z', '#5b9fdb', 0.55) +
            k.at(4, 147, caterpillar(k), { scale: 0.76 })
        ) +
        k.line('M-52 170H-6M12 170H34', '#cdbba4', 7) +
        k.solid(k.disc(0, 6, 8), 'coral', 2) +
        k.at(58, 146, k.cross(0, 0, 46, 'red', wrong), { opacity: 1 - k.ramp(t, 0.9, 0.95) });

      // She looks at herself, and spins herself in: tail, tummy, head.
      const looks = 9 * k.hold(t, 0.04, 0.07, 0.11, 0.14);
      const spun = k.ramp(t, 0.17, 0.31);
      const herself = (left, more, size = {}) =>
        k.shadow(left + 14, ground, 62) +
        k.at(left, ground, caterpillar(k, more), { scale: 1.04, ...size });
      const shivers = k.ramp(t, 0.33, pops);
      const wrap =
        t < pops
          ? k.at(x + 6, ground + 1, cocoon(k, -156 * k.span(t, 0.17, 0.31), 14), {
              angle: 7 * shivers * k.swing(t, 30),
              sx: 1.1,
            })
          : k.at(x + 6, ground + 1, cocoon(k, -46, 14), {
              sx: 1.1,
              opacity: 1 - k.ramp(t, 0.86, 0.9),
            });
      const flies = k.span(t, pops, 0.58);
      const lid = k.at(
        x + 6 + 176 * flies,
        ground - 92 - 250 * flies * (1 - flies) + 40 * flies,
        k.at(0, 92, cocoon(k, -160, -52)),
        { angle: 230 * flies, sx: 1.1 }
      );
      const wings = k.at(
        k.lerp(330, 336, opens) + 250 * gone,
        k.lerp(262, 156, opens) - 6 * k.swing(t, 13, 0.25) - 210 * gone * gone,
        butterfly(k, {
          flap: k.lerp(0.12, 1, opens) * (0.8 + 0.2 * k.swing(t, 13)),
          turn: -12 * k.hold(t, 0.55, 0.6, 0.84, 0.88) + 3 * k.swing(t, 3),
          blink: k.beat(t, 0.76, 0.79),
        }),
        { scale: k.lerp(0.45, 0.88, opens), angle: 14 * gone }
      );
      return (
        k.backdrop('mint') +
        paints +
        k.at(120, 72, photo, { angle: -4 + 12 * slips, scale: 0.95 }) +
        (t < 0.31
          ? herself(
              x,
              { turn: -looks, blink: k.beat(t, 0.02, 0.04) + k.ramp(t, 0.2, 0.24) },
              { sx: 1 - 0.42 * spun, sy: 1 - 0.26 * spun }
            )
          : '') +
        (next > 0 ? herself(x + 230 * (1 - next), { crawl: 14 * Math.PI * t }) : '') +
        (t > 0.31 && t < 0.9 ? k.shadow(x + 6, ground, 58, 1 - k.ramp(t, 0.86, 0.9)) : '') +
        k.burst(330, 236, 88, k.span(t, pops, 0.56), { count: 11, width: 9 }) +
        (t > 0.17 && t < 0.9 ? wrap : '') +
        (flies > 0 && flies < 1 ? lid : '') +
        (t >= pops && gone < 1 ? wings : '')
      );
    },
  },

  // The fifth is no good? Over the shoulder with it, she has others: one, two, three.
  'inny termin': {
    ms: 6500,
    still: 0.76,
    draw(moment, k) {
      const t = moment % 1;
      const dates = [
        ['6', 'gold'],
        ['7', 'blue'],
        ['8', 'leaf'],
      ];
      const best = 2;
      const size = 1.18;
      const [x, edge, long] = [272, 334, 230];

      // Somebody crosses her date out. She is hurt for a moment, and then she throws it away.
      const crossed = k.span(t, 0.1, 0.18);
      const sad = k.hold(t, 0.14, 0.22, 0.27, 0.36);
      const thrown = k.span(t, 0.28, 0.39);
      const flick = k.ramp(t, 0.24, 0.285) - k.ramp(t, 0.35, 0.36);
      const scene = t < 0.36 ? ['try_again', 0.42 * sad] : ['correct', k.span(t, 0.38, 0.97)];

      // She fetches the new ones from below and opens them like a hand of cards.
      const dives = t < 0.36 ? 0 : 1 - k.ramp(t, 0.37, 0.43);
      const spread = k.pop(t, 0.41, 0.54) * (1 - k.ramp(t, 0.89, 0.95));
      const chosen = k.hold(t, 0.64, 0.69, 0.86, 0.9);
      const sure = k.pop(t, 0.67, 0.75) * (1 - k.ramp(t, 0.86, 0.9));
      const card = (i) => {
        // While she waits for an answer, one after the other sticks its head out.
        const asks = k.beat(t, 0.52 + 0.035 * i, 0.59 + 0.035 * i);
        const turn = 16.5 * (i - 1) * spread;
        const far = long + 13 * asks + (i === best ? 28 * chosen : 0);
        const angle = (turn * Math.PI) / 180;
        const [day, tone] = dates[i];
        const yes = k.path(k.disc(0, 0, 27), 'paper') + k.check(1, 0, 20);
        return k.at(
          x + far * Math.sin(angle),
          edge + long - far * Math.cos(angle),
          dateCard(k, day, tone, i === best ? k.at(36, -104, yes, { scale: sure }) : ''),
          { angle: turn, scale: size }
        );
      };
      // At the end she closes her hand, turns it round, and there is somebody else's fifth.
      const turns = Math.cos(Math.PI * k.ramp(t, 0.945, 1));
      const single = (...date) =>
        k.at(x, edge, dateCard(k, ...date), { scale: size, sx: Math.max(0.05, Math.abs(turns)) });
      const hand =
        t < 0.36
          ? ''
          : t < 0.95
            ? k.at(0, 170 * dives, [0, 1, 2].map(card).join(''))
            : single(...(turns > 0 ? dates[best] : ['5', 'coral']));

      // The old date turns over in the air and lands behind her.
      const lies = [64, 336];
      const old = k.at(
        k.lerp(x, lies[0], thrown),
        k.lerp(edge - 66, lies[1] - 56, thrown) - 140 * thrown * (1 - thrown),
        k.at(0, 66, dateCard(k, '5', 'coral', crossOut(k, crossed)), { scale: size }),
        { angle: -373 * thrown, scale: k.lerp(1, 0.8, thrown) }
      );
      const fades = 1 - k.ramp(t, 0.87, 0.92);
      const two = k.hold(t, 0.41, 0.48, 0.9, 0.95);
      // The paw in front of the card is ours. While it holds nothing, one sees her own.
      const paw = (dx, dy, angle) =>
        k.at(x + dx, edge + dy + 100 * dives, spanielPaw(k), {
          angle,
          opacity: t < 0.36 ? 1 - k.ramp(t, 0.298, 0.312) : 1,
        });
      return (
        k.backdrop('lilac') +
        k.actor('szarlotka', ...scene, {
          x: 230,
          y: 400,
          height: 376,
          lift: 24 * sad,
          shadow: 0,
        }) +
        k.shadow(...lies, 52, k.ramp(thrown, 0.7, 1) * fades) +
        hand +
        k.at(0, 0, old, { opacity: fades }) +
        paw(36 - 76 * two - 44 * flick, 2 - 16 * flick, -10 * two) +
        (two ? paw(50, k.lerp(40, 0, two), 10) : '') +
        k.sparkle(x + 150, 150, 15 * k.beat(t, 0.69, 0.85)) +
        k.sparkle(x + 178, 186, 10 * k.beat(t, 0.72, 0.87))
      );
    },
  },

  // Up it goes, straight and smooth. Then it rolls itself up again, and the bill-sticker with it.
  plakat: {
    ms: 6500,
    still: 0.55,
    draw(t, k) {
      const [left, top, high] = [142, 18, 290];
      // He pulls it down by its lower edge. At the end it flies up like a blind.
      const pulled = k.ramp(t, 0.08, 0.3);
      const curls = 0.05 * k.ramp(t, 0.63, 0.68) - 0.03 * k.beat(t, 0.715, 0.75);
      const snaps = k.span(t, 0.75, 0.795) ** 1.7;
      const inside = k.hold(t, 0.785, 0.795, 0.93, 0.945);
      const open = pulled * (1 - curls) * (1 - snaps);
      const edge = top + 14 + (high - 14) * open + 14 * k.hold(t, 0.78, 0.81, 0.93, 0.97);
      const rolled = 1 - k.ramp(open, 0.96, 1);
      const jerks = inside * k.shake(t, 0.795, 0.94, 5);

      const roll = k.at(left + 116 + 3 * jerks, edge, paperRoll(k, 8 + 13 * (1 - open), inside), {
        angle: 2.5 * jerks,
        opacity: k.ramp(rolled, 0, 0.3),
      });
      const legs = [-1, 1].map((side) =>
        k.at(left + 122 + 9 * side, edge + 34, k.line('M0-6V14M-2 15H10', '#c8641f', 6), {
          angle: 34 * k.swing(t, 26, side / 4) - 8 * side,
        })
      );

      // The bill-sticker: up to the roll, down with it, a few strokes, a step back. A corner curls
      // up again, he wants to press it down, and the poster takes him with it.
      const rises = k.ramp(t, 0.01, 0.075);
      const brushes = k.hold(t, 0.33, 0.37, 0.52, 0.56);
      const strokes = k.swing(t, 11);
      const proud = k.hold(t, 0.565, 0.6, 0.65, 0.68);
      const runs = k.hold(t, 0.68, 0.72, 0.8, 0.82);
      const drops = k.span(t, 0.94, 0.985);
      const pulls = t < 0.31 ? rises * (1 - k.ramp(t, 0.27, 0.31)) : 0;
      const taken = t > 0.75 && t < 0.8 ? 1 : 0;
      const [home, foot] = [92, 332];
      const place = () => {
        if (t < 0.31)
          return [k.lerp(home, 134, rises), k.lerp(foot, Math.min(foot, edge + 66), rises)];
        if (t < 0.75) {
          const back = k.lerp(134, home, k.ramp(t, 0.31, 0.36)) + 5 * brushes - 14 * proud;
          return [k.lerp(back, left + 62, runs), foot - 26 * k.beat(t, 0.68, 0.72)];
        }
        if (t < 0.94) return [k.lerp(left + 62, left + 96, snaps), Math.min(foot, edge + 34)];
        return [k.lerp(left + 100, home, drops), k.lerp(edge + 60, foot, drops ** 2)];
      };
      const [bx, by] = place();
      const flying = Math.max(pulls, taken, t > 0.94 ? 1 - k.ramp(drops, 0.9, 1) : 0);
      const bird = k.bird(0, 0, 86, {
        tone: 'plum',
        wing: flying * (0.55 + 0.45 * k.swing(t, 40)),
        open: Math.max(0.35 * pulls, 0.9 * taken),
        blink: k.beat(t, 0.585, 0.61) + k.beat(t, 0.62, 0.64),
        angle: -26 * pulls + 5 * brushes * strokes - 8 * proud + 16 * runs - 40 * taken * snaps,
        sy: 1 - 0.12 * k.beat(t, 0.975, 1),
      });
      const brush =
        t > 0.31 && t < 0.72
          ? k.at(34, -54 + 13 * brushes * strokes, pasteBrush(k), {
              angle: -14 + 12 * brushes * strokes - 34 * proud,
              scale: 0.9 * k.hold(t, 0.31, 0.35, 0.68, 0.71),
            })
          : '';
      const wet = k.hold(t, 0.38, 0.44, 0.5, 0.62);
      const paste = k.line(
        'M158 226Q170 250 158 286M176 238Q186 262 174 294',
        '#ffffff',
        7,
        0.55 * wet
      );
      return (
        k.backdrop('dusk', { ground: 0, shape: false }) +
        brickWall(k) +
        k.path(
          k.d`M${left + 7} ${top + 10}H${left + 241}V${edge + 9}H${left + 7}Z`,
          '#143c46',
          0.28
        ) +
        k.clip(
          k.d`M${left - 20} ${top - 20}H${left + 252}V${edge}H${left - 20}Z`,
          k.at(left, top, poster(k, 0.65))
        ) +
        paste +
        k.shadow(424, 332, 34) +
        k.at(424, 332, pasteBucket(k)) +
        (inside > 0.5 ? legs.join('') : '') +
        (rolled > 0.01 ? roll : '') +
        (inside > 0.5
          ? ''
          : k.shadow(bx, foot + 1, 36, Math.max(0, 1 - (foot - by) / 160)) +
            k.at(bx, by, bird + brush))
      );
    },
  },

  // The goalkeeper is bigger than his goal, and he is reading. The hard shot bounces off him, and
  // then the ball trickles past his feet all by itself.
  mecz: {
    ms: 6500,
    still: 0.757,
    draw(moment, k) {
      const t = moment % 1;
      const [left, right, bar, line] = [206, 446, 126, 314];
      const kick = 0.17;
      const hit = 0.225;
      const down = 0.35;
      const goal = 0.54;

      // Where the ball is: it waits, flies, bounces off, falls, trickles in, and comes back out.
      const u = (a, b) => k.span(t, a, b);
      const ball = () => {
        if (t < hit) return [k.lerp(124, 242, u(kick, hit)), k.lerp(297, 208, u(kick, hit))];
        if (t < down) {
          const v = u(hit, down);
          return [k.lerp(242, 196, v), k.lerp(208, 297, v) - 300 * v * (1 - v)];
        }
        if (t < goal) {
          const v = u(down, goal);
          const hops = v < 0.3 ? 26 * Math.sin((Math.PI * v) / 0.3) : 0;
          return [k.lerp(196, 410, v), 297 - hops];
        }
        return [k.lerp(410, 124, k.ramp(t, 0.88, 0.985)), 297];
      };
      const [bx, by] = ball();
      const ballArt =
        k.shadow(bx, line + 1, 20, by > 290 ? 1 : 0.5) +
        k.at(bx, by, football(k, 19, 3.2 * (bx - 124)));

      const give = 13 * k.beat(t, goal - 0.01, goal + 0.07);
      const lines = Array.from({ length: 10 }, (_, i) => k.lerp(left, right, (i + 0.5) / 10)).map(
        (x) => k.d`M${x} ${bar}Q${x + (x > 330 ? give : 0)} ${line - 46} ${x} ${line}`
      );
      const knots = Array.from({ length: 7 }, (_, i) => k.lerp(bar, line, (i + 0.7) / 7.4)).map(
        (y) => k.d`M${left} ${y}Q${(left + right) / 2} ${y + 7} ${right} ${y}`
      );
      const frame = k.d`M${left} ${line + 2}V${bar}H${right}V${line + 2}`;

      const wins = k.hold(t, goal + 0.01, goal + 0.04, 0.84, 0.9);
      const jumps = wins * Math.abs(k.swing(t, 9));
      // The crowd holds its breath, and then half of it jumps up.
      const shouts = 0.3 * k.hold(t, 0.02, 0.06, hit, 0.3) + wins;
      const stands = [
        [206, 13, '#a9dec8', 0],
        [226, 12, '#93d1b8', 0.35],
      ].map(([y, count, tone, shift]) =>
        crowd(k, y, count, tone, (i) =>
          i < count * 0.6 ? shouts * Math.abs(k.swing(t, 9, i / 5 + shift)) : 0
        )
      );

      const thud = k.beat(t, hit - 0.005, hit + 0.06);
      const cap =
        k.solid('M-19 3C-20-13-11-21 0-21C11-21 20-13 19 3Q0 9-19 3Z', 'blue', 3) +
        k.solid('M8 1C18-3 34 0 38 8C28 10 16 11 5 8Z', 'blue', 1.6) +
        k.path(k.disc(0, -21, 2.6), 'paper');
      const keeper = k.actor('profesor', 'read', k.after(t, 0.06), {
        x: 328,
        y: 320,
        height: 254,
        sx: 1 + 0.035 * thud,
        sy: 1 - 0.03 * thud,
        wear: k.at(1, 3, cap, { scale: 0.62 }),
      });

      // One small red player. First its courage, then its joy.
      const back = k.hold(t, 0.03, 0.09, 0.11, kick);
      const watches = k.hold(t, 0.3, 0.36, goal - 0.01, goal + 0.01);
      const player = k.bird(
        76 - 26 * back + 12 * k.beat(t, kick - 0.03, kick + 0.05),
        322 - 52 * jumps,
        88,
        {
          tone: 'coral',
          wing: wins * (0.6 + 0.4 * k.swing(t, 36)),
          open: Math.max(0.95 * wins, 0.6 * watches),
          angle: -12 * back + 16 * k.beat(t, kick - 0.03, kick + 0.05) + 7 * watches - 8 * jumps,
          sy: 1 - 0.07 * k.beat(t, 0.02, 0.06),
        }
      );
      const confetti = Array.from({ length: 16 }, (_, i) => {
        const v = k.span(t, goal + 0.01 + 0.004 * (i % 5), 0.88);
        if (v <= 0 || v >= 1) return '';
        const x = 14 + ((i * 89) % 190) + 10 * k.swing(v, 2, i / 7);
        return k.at(
          x,
          116 + ((i * 37) % 60) + 190 * v - 70 * k.beat(v, -0.2, 0.3),
          k.path(k.pill(0, 0, 9, 6, 2), ['gold', 'coral', 'paper'][i % 3]),
          {
            angle: 80 * i + 500 * v,
            opacity: k.hold(v, 0, 0.05, 0.75, 1),
          }
        );
      });
      return (
        k.backdrop('mint', { ground: 262 }) +
        stands.join('') +
        k.solid(k.pill(240, 262, 520, 34, 6), '#5db295', [0, 5]) +
        k.gradient('grass', ['#a5dd8c', '#66bb70', '#3f9660'], 'x2="0" y2="1"') +
        k.path('M-10 278H490V370H-10Z', 'grass') +
        // Mown in stripes, as it should be.
        k.path(
          [0, 1, 2, 3]
            .map(
              (i) => k.d`M${20 + 126 * i} 278H${76 + 126 * i}L${68 + 158 * i} 362H${-4 + 158 * i}Z`
            )
            .join(''),
          '#ffffff',
          0.13
        ) +
        k.line(k.d`M-10 ${line + 4}H490`, '#ffffff', 7, 0.8) +
        k.path(k.d`M${left} ${bar}H${right}V${line}H${left}Z`, '#ffffff', 0.25) +
        k.line(lines.join('') + knots.join(''), '#ffffff', 2.6, 0.85) +
        k.line(frame, 'steel', 14) +
        k.at(-2.5, -2.5, k.line(frame, '#ffffff', 9)) +
        (t >= down ? ballArt : '') +
        keeper +
        (t < down ? ballArt : '') +
        k.burst(242, 208, 34, k.span(t, hit, hit + 0.08), { count: 8, width: 6 }) +
        k.shadow(76, 322, 38, 1 - 0.6 * jumps) +
        confetti.join('') +
        player +
        k.at(
          96,
          62,
          scoreboard(
            k,
            ['0', '1'],
            '0',
            k.ramp(t, goal + 0.01, goal + 0.05) - k.ramp(t, 0.92, 0.97)
          ),
          {
            scale: 1 + 0.1 * k.beat(t, goal + 0.02, goal + 0.1),
          }
        )
      );
    },
  },

  // Away with it! But somebody has been waiting down there: a new hat, and dinner as well.
  wyrzucić: {
    ms: 6500,
    still: 0.58,
    draw(t, k) {
      const paints =
        k.gradient('coat', ['#dbd0cb', '#aea09f', '#7d6f76']) +
        k.gradient('mask', ['#6f5c6b', '#4c3c4b', '#35293c']);
      const [x, rim, foot] = [312, 214, 332];

      // Two throws: when the paw lets go, and when the thing arrives.
      const skin = [0.08, 0.17];
      const bone = [0.53, 0.62];
      const paw = Math.max(
        k.hold(k.after(t, 0.9), 0.02, 0.12, 0.24, 0.31),
        k.hold(t, 0.41, 0.47, 0.7, 0.77)
      );
      const swings = [skin, bone].reduce(
        (sum, [a]) =>
          sum - k.beat(t, a - 0.05, a + 0.005) + k.hold(t, a - 0.01, a + 0.02, a + 0.05, a + 0.1),
        0
      );
      const carries =
        t < skin[0] || t > 0.88 ? bananaSkin : t > 0.36 && t < bone[0] ? fishbone : null;
      const tip = [k.lerp(-60, 112, paw) + 14 * swings, k.lerp(-40, 72, paw) + 7 * swings];
      const thrower = carries
        ? k.at(tip[0] + 8, tip[1] + 10, carries(k), { angle: 24 + 18 * swings, scale: 0.92 }) +
          k.hand(...tip, 104, { pose: 'grab', whose: 'rudek', angle: 118 + 20 * swings })
        : k.hand(tip[0] + 14, tip[1] + 6, 104, {
            pose: 'open',
            whose: 'rudek',
            angle: 118 + 14 * swings,
          });

      // Two eyes over the rim, then all of it. It stretches out its arms for the next present.
      const peeks = 0.68 * k.ramp(t, 0.21, 0.245);
      const sinks = k.ramp(t, 0.87, 0.94);
      const up = (peeks + 0.32 * k.pop(t, 0.32, 0.4)) * (1 - sinks);
      const wants = k.hold(t, 0.46, 0.5, 0.615, 0.64);
      const hugs = k.ramp(t, 0.615, 0.655);
      const glad = k.hold(t, 0.64, 0.67, 0.84, 0.87);
      const hy = k.lerp(354, 128, up) - 5 * wants - 5 * glad * Math.abs(k.swing(t, 9));

      const wrist = (side) => [
        side * k.lerp(k.lerp(66, 80, wants), 40, hugs),
        k.lerp(k.lerp(78, -4, wants), 68, hugs),
      ];
      const arm = (side) => {
        const elbow = [side * k.lerp(82, 94, wants), k.lerp(k.lerp(98, 74, wants), 104, hugs)];
        return raccoonArm(k, [side * 44, 74], elbow, wrist(side));
      };
      const looks = {
        open: Math.max(wants, glad),
        blink: k.beat(t, 0.42, 0.445) + glad,
        gaze: {
          x: k.hold(t, 0.24, 0.25, 0.3, 0.31) * k.swing(k.span(t, 0.24, 0.31)) - wants,
          y: -0.8 * wants,
        },
      };
      const hat = k.at(0, -45, bananaSkin(k), { angle: -5 + 6 * k.shake(t, 0.36, 0.48, 3) });
      const tilt = { angle: -4 * wants + 4 * glad * k.swing(t, 4.5, 0.25) };
      const raised = wants > 0.5;
      const place = (art) => k.at(x, hy, art, tilt);
      const arms = arm(-1) + arm(1);
      const treasure =
        t >= bone[1]
          ? k.at(k.lerp(wrist(-1)[0], 0, hugs), k.lerp(wrist(-1)[1] - 16, 70, hugs), fishbone(k), {
              angle: k.lerp(24, -4, hugs),
            })
          : '';
      const animal =
        (raised ? arms : '') +
        k.solid('M-34 30C-62 50-72 100-68 200H68C72 100 62 50 34 30Z', 'coat', 7) +
        k.path('M-20 44C-40 70-42 130-40 200H40C42 130 40 70 20 44Z', '#e6dad3', 0.55) +
        raccoon(k, looks) +
        hat;
      const flying = ([a, b], art, from, goal, high, spin) => {
        const u = k.span(t, a, b);
        if (u <= 0 || u >= 1) return '';
        const [fx, fy] = [k.lerp(from[0], goal[0], u), k.lerp(from[1], goal[1], u)];
        return k.at(fx, fy - 4 * high * u * (1 - u), art, { angle: 24 + spin * u });
      };

      const clang = k.beat(t, skin[1] - 0.005, skin[1] + 0.05) + 0.6 * k.beat(t, 0.93, 0.97);
      const body = k.d`M${x - 88} ${rim}H${x + 88}L${x + 70} ${foot - 12}Q${x + 68} ${foot} ${x + 56} ${foot}H${x - 56}Q${x - 68} ${foot} ${x - 70} ${foot - 12}Z`;
      const ribs = [-56, -28, 0, 28, 56].map(
        (d) => k.d`M${x + d} ${rim + 30}L${x + 0.82 * d} ${foot - 16}`
      );
      const bin =
        k.solid(body, 'leaf', 10) +
        k.line(ribs.join(''), k.ink('leaf'), 7, 0.32) +
        k.solid(k.pill(x, rim + 5, 194, 24, 12), 'leaf', 5) +
        k.line(k.d`M${x - 82} ${rim}H${x - 20}`, '#ffffff', 5, 0.35);
      const lid = k.at(
        x + 104,
        foot - 42,
        k.solid(
          'M0-44C22-44 36-24 36 0C36 24 22 44 0 44C-22 44-36 24-36 0C-36-24-22-44 0-44Z',
          'leaf',
          6
        ) +
          k.line(
            'M0-31C15-31 25-17 25 0C25 17 15 31 0 31C-15 31-25 17-25 0C-25-17-15-31 0-31Z',
            k.ink('leaf'),
            4,
            0.3
          ) +
          k.line('M-2-13Q12-14 12 0Q12 14-2 13', 'steel', 7),
        { angle: 14 + 3 * clang }
      );
      return (
        k.backdrop('night') +
        paints +
        k.path('M256-10H368L476 336H148Z', 'glow', 0.3) +
        k.oval(x, foot + 4, 150, 22, 'glow', 0.22) +
        k.shadow(x + 12, foot, 118, 0.8) +
        k.at(
          x,
          foot,
          k.at(
            -x,
            -foot,
            lid +
              k.oval(x, rim, 88, 17, '#173a34') +
              flying(skin, bananaSkin(k), [130, 88], [x, rim + 30], 46, 300) +
              (up > 0.01
                ? k.clip(
                    k.d`M0-60H480V${rim + 6}H0Z`,
                    place(animal + (sinks ? treasure + arms : ''))
                  )
                : '') +
              bin
          ),
          { sx: 1 + 0.03 * clang, sy: 1 - 0.06 * clang }
        ) +
        k.puff(x - 60, rim - 10, 20, k.span(t, skin[1], 0.26)) +
        k.puff(x + 60, rim - 14, 16, k.span(t, skin[1], 0.27)) +
        (up > 0.7 && !sinks ? place(treasure + (raised ? '' : arms)) : '') +
        k.at(x + 86, 62 - 30 * k.span(t, 0.66, 0.84), k.heart(0, 0, 17), {
          scale: k.pop(t, 0.66, 0.73),
          opacity: 1 - k.ramp(t, 0.78, 0.85),
        }) +
        thrower +
        flying(bone, fishbone(k), [140, 90], [x - 82, hy - 20], 34, 360)
      );
    },
  },
};
