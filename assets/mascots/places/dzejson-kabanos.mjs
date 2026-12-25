// The home of Dzejson Kabanos: a barber shop that is also a gym, on 900 × 900 with the floor at 760.
// By day the sun falls through the shop window on the left and lies on the tiles. By night the bulbs
// of the mirrors and the lit pole are the lamps, and the moon takes the way of the sun. What hangs is
// at y 150 to 410, above the speech bubble. The big things stand at the lower right.
// It is drawn a second time as a strip for a laptop, x -210 to 1110 and y 260 to 864. There only the
// bag starts above 343, and the jokes are above 450, below 640 or behind his left shoulder, because
// the speech bubble is between them.
const tau = 2 * Math.PI;
// Things that stand still are drawn to a tenth, turns and movements to a hundredth.
const n = (v) => Math.round(v * 10) / 10;
const fine = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
/** To and fro between -1 and 1. Whole turns close the round. */
const swing = (t, turns, shift = 0) => Math.sin(tau * (turns * t + shift));

// Every material by day and by night: where the light falls, the colour itself, where it does not reach.
const tones = {
  wall: [
    ['#cfe8f7', '#abd0ee', '#84a9db'],
    ['#3554a3', '#27418a', '#182c66'],
  ],
  panel: [
    ['#9cc3e8', '#7da3d6'],
    ['#223b7c', '#182a5f'],
  ],
  rail: [
    ['#fffaec', '#e3e3e0'],
    ['#5670b4', '#2c4486'],
  ],
  check: [
    ['#9bbce3', '#7599cf'],
    ['#1b2c62', '#111d49'],
  ],
  tile: [
    ['#f7eddb', '#fff5e2'],
    ['#3f5a9c', '#2b4481'],
  ],
  sky: [
    ['#7fc8f2', '#c4e8fa', '#fff0c8'],
    ['#262a6c', '#7c5aa8', '#f9a987'],
  ],
  navy: [
    ['#5b78b6', '#3a5491', '#26396d'],
    ['#364b8c', '#1f2e64', '#131d47'],
  ],
  glass: [
    ['#ffffff', '#d8edf9', '#a7cfea'],
    ['#7b8fd2', '#4660ac', '#2a4182'],
  ],
  red: [
    ['#f57f63', '#db453b', '#ac2d3a'],
    ['#f0664c', '#b92f3b', '#6d1c3c'],
  ],
  gold: [
    ['#ffeda8', '#f8c54c', '#d8922c'],
    ['#ffe79a', '#eca93f', '#94582f'],
  ],
  steel: [
    ['#ffffff', '#c9d5e2', '#8597b4'],
    ['#dbe2f7', '#8c9ac8', '#4d5990'],
  ],
  cream: [
    ['#fffdf6', '#fdf0d8', '#e9ceaa'],
    ['#fff4da', '#f6d6bb', '#a98cb8'],
  ],
  hair: [
    ['#c9f58c', '#4fc46c', '#237f5c'],
    ['#b2f08a', '#35a56c', '#175656'],
  ],
  tonic: [
    ['#a5e0ff', '#3f9fe6', '#2b6fc2'],
    ['#8fd2ff', '#3380d3', '#214a99'],
  ],
  glaze: [
    ['#ffc6d2', '#f78fa9', '#dc6689'],
    ['#ffacbf', '#d3608a', '#80386c'],
  ],
  dough: [
    ['#ffd083', '#e59d49', '#b86c2b'],
    ['#ffc471', '#c07a40', '#734142'],
  ],
};
// On a thing the light comes from the top left. Walls, floor and sky have their own way.
const down = 'x2="0" y2="1"';
const ways = {
  wall: 'x1=".1" y1=".1" x2=".9" y2=".8"',
  panel: down,
  rail: down,
  check: down,
  tile: down,
  sky: down,
};

/** The gradients of a frame: the materials, the kinds of light and the kinds of shade. */
function paints(scope, night, wide) {
  const stops = (list) =>
    list
      .map(
        ([offset, color, o = 1]) =>
          `<stop${offset ? ` offset="${fine(offset)}"` : ''} stop-color="${color}"${o < 1 ? ` stop-opacity="${o}"` : ''}/>`
      )
      .join('');
  const line = (name, way, list) =>
    `<linearGradient id="${scope}${name}" ${way}>${stops(list)}</linearGradient>`;
  const glow = (name, list) =>
    `<radialGradient id="${scope}${name}">${stops(list)}</radialGradient>`;
  const materials = Object.entries(tones).map(([name, times]) => {
    const colors = times[night ? 1 : 0];
    const even = colors.map((color, i) => [i / (colors.length - 1), color]);
    return line(name, ways[name] ?? 'x2=".4" y2="1"', even);
  });
  /** The way of the light from the window to the floor. */
  const from = wide ? 'x1="0" y1="380" x2="250" y2="770"' : 'x1="200" y1="230" x2="560" y2="770"';
  const way = `gradientUnits="userSpaceOnUse" ${from}`;
  const byDay = () =>
    glow('sun', [
      [0, '#fff3e0', 0.95],
      [0.45, '#ffeedd', 0.5],
      [1, '#ffe9dc', 0],
    ]) +
    glow('air', [
      [0, '#f7fdff', 0.95],
      [0.5, '#f1faff', 0.5],
      [1, '#ecf8ff', 0],
    ]) +
    line('ray', way, [
      [0, '#fff6d8', 0.95],
      [0.5, '#ffefc8', 0.7],
      [1, '#ffefc8', 0.1],
    ]) +
    // The light glides over round things from the left.
    line('round', '', [
      [0, '#1c1450', 0.16],
      [0.3, '#fff', 0.34],
      [0.55, '#fff', 0],
      [1, '#1c1450', 0.4],
    ]);
  const byNight = () =>
    glow('sun', [
      [0, '#ffe9b8', 0.95],
      [0.45, '#ffd9a0', 0.5],
      [1, '#ffb98a', 0],
    ]) +
    glow('moon', [
      [0, '#8fabff', 0.58],
      [0.5, '#86a4ff', 0.24],
      [1, '#86a4ff', 0],
    ]) +
    line('ray', way, [
      [0, '#a9bcff', 0.34],
      [0.5, '#a9bcff', 0.2],
      [1, '#a9bcff', 0],
    ]) +
    // Orange on blue is grey, so the light of the bulbs turns coral and violet on its way.
    glow('lamp', [
      [0, '#ffbb90', 0.85],
      [0.32, '#ff8d86', 0.46],
      [0.62, '#8a62d6', 0.28],
      [1, '#4a58c4', 0],
    ]) +
    glow('gloss', [
      [0, '#ff9cb4', 0.6],
      [0.5, '#a274e6', 0.36],
      [1, '#5a62d0', 0],
    ]) +
    // The bulbs are behind the round things and draw their edges.
    line('round', '', [
      [0, '#ffc08c', 0.85],
      [0.13, '#ffa37c', 0],
      [0.5, '#0c1040', 0.18],
      [0.87, '#ffa37c', 0],
      [1, '#ffc08c', 0.85],
    ]);
  const soot = night ? '#050824' : '#26306b';
  return (
    '<defs>' +
    materials.join('') +
    (night ? byNight() : byDay()) +
    line('under', down, [
      [0, soot, night ? 0.5 : 0.3],
      [1, soot, 0],
    ]) +
    glow('shade', [
      [0, soot, 0.55],
      [0.55, soot, 0.32],
      [1, soot, 0],
    ]) +
    '</defs>'
  );
}

/** What draws a frame. A tone is a colour like #fff or the name of a gradient. */
function brushes(scope, night) {
  let count = 0;
  const next = (kind) => scope + kind + count++;
  const colors = (tone) => tones[tone]?.[night ? 1 : 0];
  const fill = (tone) => (tone.startsWith('#') ? tone : `url(#${scope}${tone})`);
  const see = (o) => (o < 1 ? ` opacity="${fine(o)}"` : '');
  return {
    /** The colour of shade on a thing. */
    ink: night ? '#080c33' : '#2b1f5e',
    /** One of two things: the first by day, the second by night. */
    pick: (light, dark) => (night ? dark : light),
    path: (d, tone, o = 1) => `<path d="${d}" fill="${fill(tone)}"${see(o)}/>`,
    /** A line in the middle colour of the tone: on a straight one a gradient would be lost. */
    line: (d, tone, w, o = 1) =>
      `<path d="${d}" fill="none" stroke="${colors(tone)?.[1] ?? tone}" stroke-width="${w}"${see(o)}/>`,
    oval: (x, y, rx, ry, tone, o = 1) =>
      `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill(tone)}"${see(o)}/>`,
    box: (x, y, w, h, r, tone, o = 1) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${fill(tone)}"${see(o)}/>`,
    /** Puts art that is drawn around 0 0 to x y. */
    at: (x, y, art, { angle = 0, scale = 1 } = {}) =>
      `<g transform="translate(${fine(x)} ${fine(y)})${angle ? ` rotate(${fine(angle)})` : ''}${scale === 1 ? '' : ` scale(${scale})`}">${art}</g>`,
    /** Only the part of the art inside an outline. By the rule evenodd a second outline cuts a hole. */
    clip(d, art, rule = 'nonzero') {
      const name = next('c');
      return `<clipPath id="${name}"><path d="${d}" clip-rule="${rule}"/></clipPath><g clip-path="url(#${name})">${art}</g>`;
    },
    /** An outline that is filled more than once: its definition, and what fills it. */
    shape(d) {
      const name = next('u');
      const paint = (tone, o = 1) => `<use href="#${name}" fill="${fill(tone)}"${see(o)}/>`;
      return [`<defs><path id="${name}" d="${d}"/></defs>`, paint];
    },
    /** Art that is needed more than once: its definition, and what puts it to x y. */
    motif(art) {
      const name = next('u');
      const put = ([x, y]) => `<use href="#${name}" x="${n(x)}" y="${n(y)}"/>`;
      return [`<defs><g id="${name}">${art}</g></defs>`, put];
    },
    /** A chubby thing: light from the top left, a crescent of shade along the far edge, art on it. */
    solid(d, tone, shade = 6, art = '') {
      const name = next('s');
      return (
        `<clipPath id="${name}c"><path id="${name}" d="${d}"/></clipPath><g clip-path="url(#${name}c)">` +
        `<use href="#${name}" fill="${colors(tone)[2]}"/>` +
        `<use href="#${name}" x="${-shade}" y="${-shade}" fill="${fill(tone)}"/>${art}</g>`
      );
    },
  };
}

/** A shape through [x, y] points, with its corners cut round. */
function soft(points, r) {
  const count = points.length;
  const corner = ([x, y], i) => {
    const toward = ([a, b]) => {
      const u = Math.min(0.5, r / Math.hypot(a - x, b - y));
      return `${n(x + (a - x) * u)} ${n(y + (b - y) * u)}`;
    };
    const [before, after] = [points[(i + count - 1) % count], points[(i + 1) % count]];
    return `${i ? 'L' : 'M'}${toward(before)}Q${n(x)} ${n(y)} ${toward(after)}`;
  };
  return points.map(corner).join('') + 'Z';
}
const disc = (x, y, r, ry = r) => {
  const half = (to) => `A${r} ${ry} 0 1 1 ${n(to)} ${n(y)}`;
  return `M${n(x - r)} ${n(y)}${half(x + r)}${half(x - r)}Z`;
};
const block = (x, y, w, h) => `M${x} ${n(y)}h${w}v${h}h${-w}z`;

// The floor in perspective: tiles of 72 × 72 that run to a point at the height of the eyes.
const eyes = 330;
const edge = 740;
const depth = (row) => n(eyes + ((edge - eyes) * 900) / (900 - 72 * row));
const across = (col, y) => n(450 + (col * 72 * (y - eyes)) / (edge - eyes));
const chequered = (rows, count, reach = Infinity) =>
  range(rows)
    .flatMap((row) => range(count).map((i) => [row, 2 * i - count + (row % 2)]))
    .filter(([row, col]) => Math.abs(across(col + 0.5, depth(row + 1)) - 450) < reach)
    .map(([row, col]) => {
      const [far, near] = [depth(row), depth(row + 1)];
      return `M${across(col, far)} ${far}H${across(col + 1, far)}L${across(col + 1, near)} ${near}H${across(col, near)}Z`;
    })
    .join('');
const checks = { square: chequered(4, 8), wide: chequered(3, 10, 740) };

// Where the light of the window lands: two panes, because the window has one bar.
const land = (left, width) =>
  [
    [0, 0.64],
    [0.72, 1],
  ]
    .map(([near, far]) => {
      const p = (u, v) => `${n(left + width * u + 250 * v)} ${n(754 + 96 * v)}`;
      return `M${p(0, near)}L${p(1, near)}L${p(1, far)}L${p(0, far)}Z`;
    })
    .join('');

const landed = { square: land(330, 236), wide: land(286, 300) };

/** The wall with its striped paper, the panels below it and the floor. */
function room(k, wide) {
  const form = wide ? 'wide' : 'square';
  const [left, top, width, count] = wide ? [-240, 240, 1380, 11] : [0, 0, 900, 7];
  const [panel, putPanel] = k.motif(
    k.box(0, 0, 112, 78, 12, k.pick('#5585bd', '#0f1c48'), 0.4) +
      k.box(3, 3, 109, 75, 11, k.pick('#c6e0f3', '#3451a0'), 0.7) +
      k.box(3, 3, 106, 72, 10, 'panel')
  );
  const panels = range(count).map((i) => putPanel([left + 132 * i - 4, 622]));
  const stripes = range(wide ? 14 : 10).map((i) => block(left + 24 + 96 * i, top, 48, 592 - top));
  const [tiles, lay] = k.shape(checks[form]);
  // The same tiles again where the sun or the moon lies on them.
  const lit =
    k.box(320, 740, 520, 130, 0, k.pick('#fffbe2', '#7289cc')) + lay(k.pick('#bdd6f1', '#4059a6'));
  return (
    k.box(left, top, width, 900 - top, 0, 'wall') +
    k.path(stripes.join(''), k.pick('#fff', '#8ea6ff'), k.pick(0.15, 0.06)) +
    k.pick(
      wide
        ? k.oval(40, 440, 420, 330, 'air') + k.oval(520, 590, 300, 230, 'air', 0.55)
        : k.oval(134, 250, 380, 380, 'air') + k.oval(456, 575, 230, 230, 'air', 0.55),
      ''
    ) +
    k.box(left, 604, width, 114, 0, 'panel') +
    panel +
    panels.join('') +
    k.box(left, 604, width, 16, 0, 'under') +
    k.box(left, 590, width, 14, 0, 'rail') +
    k.box(left, edge, width, 900 - edge, 0, 'tile') +
    tiles +
    lay('check') +
    k.clip(landed[form], lit) +
    k.box(left, edge, width, 24, 0, 'under') +
    k.box(left, edge - 24, width, 24, 0, 'rail')
  );
}

const mirrors = {
  square: [
    [445, 272],
    [710, 272],
  ],
  wide: [
    [772, 446],
    [958, 446],
  ],
};

// The light between the bars of the window: under its sill, and along its side to the right.
const slant = 0.72;
const falling = ([x1, y1, x2, y2]) => {
  const low = (x, y) => `${n(x + (768 - y) * slant)} 768`;
  return `M${x1} ${y1}L${x2} ${y2}L${low(x2, y2)}L${low(x1, y1)}Z`;
};
const shafts = [
  [56, 404, 226, 404],
  [238, 386, 238, 178],
  [238, 150, 238, 112],
]
  .map(falling)
  .join('');
/** On the strip the window is low, so the light falls flatter. Its bar and its corner stay dark. */
const slants = [
  'M-176 566H-60L200 768H84Z',
  'M-46 566H100V500L446 768H214Z',
  'M100 470V360L627 768H485Z',
];
/** The light on the wall and the floor: by night cool on the left and warm around the mirrors. */
function light(k, wide) {
  if (wide)
    return (
      k.pick(
        '',
        k.oval(60, 520, 400, 330, 'moon') +
          mirrors.wide.map(([x]) => k.oval(x, 450, 360, 330, 'lamp')).join('') +
          k.oval(850, 804, 440, 60, 'gloss')
      ) +
      k.path('M-184 566H100V356L632 768H76Z', 'ray', 0.45) +
      k.path(slants.join(''), 'ray', 0.6)
    );
  const lamps =
    k.oval(190, 560, 330, 330, 'moon') +
    mirrors.square.map(([x]) => k.oval(x, 300, 380, 380, 'lamp')).join('') +
    k.oval(578, 800, 420, 66, 'gloss');
  return (
    k.pick('', lamps) +
    k.path(falling([44, 404, 238, 112]), 'ray', 0.45) +
    k.path(shafts, 'ray', 0.6)
  );
}

/** The other side of the street, with the bakery. That is where he runs to every morning. */
function street(k, wide) {
  const [cream, rose, butter, roof, tower, dim, lit, frame] = k.pick(
    ['#fdeccb', '#f7bfac', '#fcd982', '#e18f74', '#abd0ed', '#8bb8dc', '#8bb8dc', '#fffaf0'],
    ['#54478f', '#6d4690', '#a0628f', '#38275f', '#5c4da0', '#3a3178', '#ffd880', '#a07fc4']
  );
  const windows = (color, ...places) => {
    const arches = places.map(([x, y]) => `M${x} ${y + 5}a6 6 0 0 1 12 0v14h-12z`).join('');
    return k.line(arches, frame, 5.2) + k.path(arches, color);
  };
  const gable =
    'M98 390V252C98 240 110 243 112 230C115 208 128 208 134 200C140 193 154 193 160 200C166 208 179 208 182 230C184 243 196 240 196 252V390Z';
  const lobe = (x) => disc(x, 334, 5.7);
  const stripe = (i) =>
    `M${n(103 + 19.6 * i)} 312h9.8L${n(107.4 + 22.6 * i)} 334h-11.4Z` + lobe(101.7 + 22.6 * i);
  const lobes = range(9).map((i) => lobe(101.7 + 11.3 * i));
  const buns = disc(120, 367, 8, 5.5) + disc(136, 367, 8, 5.5) + disc(128, 360, 8, 5.5);
  const cloud = 'M176 214a12 12 0 0 1 4-23a19 19 0 0 1 35-6a14 14 0 0 1 19 14v15z';
  // On the strip the house on the left stands at the right end of the street.
  const [x, far, end] = wide ? [84, 298, 252] : [40, 0, 240];
  const [sun, moon, high] = wide ? [320, 292, 222] : [64, 206, 190];
  const sky = () =>
    k.pick(
      k.oval(sun, 126, 150, 150, 'sun') +
        (wide ? k.at(172, 8, k.path(cloud, '#fff', 0.85)) : k.path(cloud, '#fff', 0.85)),
      k.oval(moon, high, 60, 60, 'moon') + k.oval(moon, high, 13, 13, '#fff0c9')
    );
  const spire = k.path('M58 390V206L69 172L80 206V390Z', tower);
  return (
    k.box(x, 106, wide ? 326 : 194, 280, 0, 'sky') +
    sky() +
    (wide ? k.at(202, 30, spire) : spire) +
    k.path(
      `M${30 + far} 276L${52 + far} 246H${92 + far}L${108 + far} 276ZM186 288L204 258H${end}V288Z`,
      roof
    ) +
    k.path(block(34 + far, 274, 68, 116), cream) +
    k.path(block(190, 286, end - 190, 104), rose) +
    k.path(gable, butter) +
    k.path(block(92 + far, 276, 7, 114) + block(196, 288, 8, 102), k.ink, 0.12) +
    windows(
      dim,
      [46 + far, 288],
      [72 + far, 288],
      [46 + far, 322],
      [206, 300],
      [206, 334],
      [111, 262],
      [171, 262]
    ) +
    windows(lit, [72 + far, 322], [141, 262]) +
    k.path(disc(147, 226, 8), dim) +
    k.pick('', k.oval(131, 350, 62, 48, 'sun', 0.6)) +
    k.box(108, 334, 46, 46, 3, k.pick('#fff3c9', '#ffd474')) +
    k.path(buns, k.pick('#e3a55f', '#c5713a')) +
    k.box(162, 338, 23, 48, 3, k.pick('#e8848a', '#9c4270')) +
    k.path('M103 312H191L198 334H96Z' + lobes.join(''), k.pick('#fff8ea', '#ffe0b4')) +
    k.path(range(5).map(stripe).join(''), k.pick('#ef7f88', '#c04c7a')) +
    k.oval(147, 298, 12, 12, k.pick('#f78fa9', '#ff9ab3')) +
    k.oval(147, 298, 4.5, 4.5, butter) +
    k.box(x, 372, wide ? 326 : 194, 12, 0, k.pick('#dfe3ea', '#4c417e')) +
    k.pick('', k.path('M108 372H154L166 384H96Z', '#ffa868', 0.85))
  );
}

/** The window of the strip is broad, and the bakery stands where he does not hide it. */
const broadWindow = (k) =>
  k.box(-178, 368, 294, 212, 20, k.ink, 0.12) +
  k.box(-192, 350, 296, 216, 18, 'navy') +
  k.clip(
    'M-168 366H80Q88 366 88 374V546H-176V374Q-176 366-168 366Z',
    k.at(-254, 218, street(k, true), { scale: 0.85 }) +
      k.path(
        'M-176 500L-64 360H-24L-160 546H-176ZM-136 546L8 360H20L-124 546Z',
        '#fff',
        k.pick(0.2, 0.05)
      ) +
      k.path('M78 360H88V546H-176V538H70Q78 538 78 530Z', k.pick('#fff6ea', '#5868b0')) +
      k.path('M78 360H88V546L78 538Z', k.pick('#e6dfe6', '#43529a'))
  ) +
  k.box(-42, 360, 9, 190, 0, 'navy') +
  k.box(-202, 550, 318, 17, 8, 'rail');

/** The window to the street, in a thick wall. */
function shopWindow(k) {
  const opening = 'M48 106H226Q234 106 234 114V386H40V114Q40 106 48 106Z';
  const glare = 'M40 330L150 100H186L49 386H40ZM60 386L197 100H208L71 386Z';
  return (
    k.box(38, 108, 224, 312, 20, k.ink, 0.12) +
    k.box(24, 90, 226, 314, 18, 'navy') +
    k.clip(
      opening,
      street(k) +
        k.path(glare, '#fff', k.pick(0.2, 0.05)) +
        // The ledge below the glass and the side of the wall catch the light.
        k.path('M223 100H234V386H40V377H214Q223 377 223 368Z', k.pick('#fff6ea', '#5868b0')) +
        k.path('M223 100H234V386L223 377Z', k.pick('#e6dfe6', '#43529a'))
    ) +
    k.box(36, 158, 202, 9, 0, 'navy') +
    k.box(12, 394, 250, 18, 8, 'rail')
  );
}

/** The pole of the barbers. It always turns, and by night it is a lamp. */
function pole(k, t, wide) {
  const stripes = (tone, late) => {
    const band = (i) =>
      `M276 ${n(166 + late + 60 * (i - ((4 * t) % 1)))}q18 2 38-32v20q-20 34-38 32z`;
    return k.path(range(5).map(band).join(''), tone);
  };
  const cap = (ball, r, dome, rim) =>
    wide
      ? k.oval(294, ball, r, r, 'gold') + k.path(dome, 'gold') + k.box(270, rim, 48, 16, 6, 'gold')
      : k.solid(disc(294, ball, r), 'gold', 2.5) +
        k.solid(dome, 'gold', 3) +
        k.solid(`M276 ${rim}h36q6 0 6 6v4q0 6-6 6h-36q-6 0-6-6v-4q0-6 6-6z`, 'gold', 3);
  return (
    k.pick(k.box(292, 172, 28, 226, 14, k.ink, 0.1), k.oval(294, 276, 105, 190, 'moon')) +
    k.clip(
      block(277, 196, 34, 160),
      k.box(270, 190, 50, 170, 0, '#fffaf0') +
        stripes(k.pick('red', '#ff6152'), 0) +
        stripes(k.pick('navy', '#4a68d0'), 30) +
        k.pick(k.box(277, 190, 34, 170, 0, 'round'), '')
    ) +
    cap(162, 8, 'M277 188C277 164 311 164 311 188Z', 184) +
    cap(390, 6.5, 'M277 364C277 388 311 388 311 364Z', 352)
  );
}

/** Two round mirrors with bulbs. On the first one he has drawn a heart: he loves what he sees. */
function mirrorsWithBulbs(k, wide) {
  const glare = 'M-72 60L18-100H54L-36 80ZM-16 90L80-84H92L-4 96Z';
  const heart = 'M0 14C-20-2-16-17-6-17C-2-17 0-13 0-11C0-13 2-17 6-17C16-17 20-2 0 14Z';
  const [mirror, hang] = k.motif(
    k.oval(12, 16, 112, 112, k.ink, 0.12) +
      k.solid(disc(0, 0, 112), 'navy') +
      k.oval(0, 0, 91, 91, k.ink, 0.25) +
      k.clip(
        disc(0, 0, 87),
        k.box(-90, -90, 180, 180, 0, 'glass') + k.path(glare, '#fff', k.pick(0.42, 0.12))
      )
  );
  const [bulb, screwIn] = k.motif(
    k.oval(0, 0, 19, 19, 'sun', k.pick(0.6, 1)) +
      k.oval(0, 0, 9.5, 9.5, k.pick('#fff7e2', '#ffe7a2')) +
      k.oval(-2, -2, 4, 4, '#fff')
  );
  const bulbs = ([x, y]) =>
    range(12).map((i) => {
      const a = (tau * (i + 0.5)) / 12;
      return screwIn([x + 99.5 * Math.sin(a), y - 99.5 * Math.cos(a)]);
    });
  if (wide) {
    const [whole, put] = k.motif(hang([0, 0]) + bulbs([0, 0]).join(''));
    const [first, second] = mirrors.wide.map(([x, y], i) =>
      k.at(
        x,
        y,
        put([0, 0]) +
          (i ? k.at(36, -46, k.line(heart, '#fff', 4.5, k.pick(0.95, 0.5)), { angle: 12 }) : ''),
        { scale: 0.74 }
      )
    );
    return mirror + bulb + whole + first + second;
  }
  const ring = mirrors.square.flatMap(bulbs);
  return (
    mirror +
    mirrors.square.map(hang).join('') +
    k.at(479, 228, k.line(heart, '#fff', 4.5, k.pick(0.95, 0.5)), { angle: 12 }) +
    bulb +
    ring.join('')
  );
}

const moustache =
  'M0-8C-4-17-16-18-20-10C-22-5-27-4-29-9C-30 4-19 8-11 5C-5 3-2-1 0-1C2-1 5 3 11 5C19 8 30 4 29-9C27-4 22-5 20-10C16-18 4-17 0-8Z';

/** The block that a trophy stands on. */
const plinth = (k, top, foot, tall) =>
  k.solid(
    soft(
      [
        [-top, -tall],
        [top, -tall],
        [foot, 0],
        [-foot, 0],
      ],
      4
    ),
    'navy',
    3
  );

/** The cup of some tournament. It is good for a comb and scissors. */
function trophy(k) {
  const teeth = range(9).map((i) => block(-15, 6.6 * i - 56, 8, 3.6));
  const scissors =
    k.line('M-3 0L-8-40M3 0L8-40', k.pick('#7688b0', '#a9b5de'), 5) +
    k.line(disc(-11, -51, 8.5, 10) + disc(11, -51, 8.5, 10), 'red', 5.5);
  return (
    k.at(-12, -76, k.path('M-8-60H7Q9-60 9-58V6H-8Z' + teeth.join(''), 'tonic'), { angle: -16 }) +
    k.at(12, -72, scissors, { angle: 12 }) +
    k.line('M-24-70C-46-74-44-44-18-44M24-70C46-74 44-44 18-44', 'gold', 6) +
    k.solid('M-7-34H7L12-12H-12Z', 'gold', 3) +
    k.solid('M-28-80H28C29-52 18-30 0-30C-18-30-29-52-28-80Z', 'gold') +
    k.oval(0, -80, 28, 5, k.pick('#b8752a', '#7a4630')) +
    k.line('M-18-70C-18-56-13-46-7-41', '#fffbe4', 5, 0.85) +
    plinth(k, 22, 24, 15)
  );
}

/** A bottle that sprays. The moustache is the sign of the house. */
function hairTonic(k) {
  const bottle = 'M-10-76H10C10-62 24-62 24-44V-7Q24 0 17 0H-17Q-24 0-24-7V-44C-24-62-10-62-10-76Z';
  return (
    k.line('M4-88C24-98 34-88 32-70', k.pick('#8a2536', '#6d1c3c'), 3.5) +
    k.solid(disc(32, -58, 10, 13), 'red', 3) +
    k.box(-8, -94, 16, 14, 4, 'gold') +
    k.box(-12, -82, 24, 8, 3, 'gold') +
    k.solid(bottle, 'tonic') +
    k.box(-18, -42, 36, 30, 5, 'cream') +
    k.at(0, -24, k.path(moustache, '#33456f'), { scale: 0.5 }) +
    k.line('M-17-48V-46', '#fff', 5, 0.7)
  );
}

/** His own head in plaster, with the green mohican that nobody else wants. */
function bust(k) {
  const head =
    'M-15-12C-16-19-18-22-23-23C-31-24-36-27-38-31L-44-32C-50-33-51-50-45-52L-32-54C-28-61-20-69-4-70C17-71 32-59 32-41C32-29 25-23 19-19C17-17 16-15 16-12Z';
  // A crest of hair: the tips lean back, the tufts at its ends are short.
  const [tuft, stick] = k.motif(
    k.path('M-8 12C-13-6-10-26 9-47C4-30 12-12 9 12Z', 'hair') +
      k.line('M-4 10C-7-8-4-22 3-33M3 10C1-4 3-15 6-24', k.pick('#1f7d5b', '#124a4a'), 1.8, 0.5)
  );
  const crest = [
    [-24, -58, -44, 0.66],
    [35, -33, 104, 0.66],
    [-18, -63, -27, 0.84],
    [33, -43, 86, 0.82],
    [-9, -67, -11, 0.98],
    [29, -53, 68, 0.94],
    [0, -69, 4, 1.06],
    [22, -61, 48, 1.02],
    [11, -67, 25, 1.08],
  ].map(([x, y, angle, scale]) => k.at(x, y, stick([0, 0]), { angle, scale }));
  const roots = 'M-27-56C-20-80 14-86 32-64C44-48 43-32 34-22L20-34L-6-60Z';
  const pencil = '#7d6486';
  return (
    tuft +
    k.path(roots, k.pick('#2b8560', '#1a5a5a')) +
    crest.join('') +
    k.solid(head, 'cream', 7) +
    k.path('M4-46C5-60 14-70 27-75C31-62 27-50 15-43Z', 'cream') +
    k.path('M10-49C11-58 16-64 23-68C25-59 22-52 16-47Z', k.pick('#e2b99a', '#8f6f92')) +
    k.oval(-46.5, -42, 4.5, 9.6, k.pick('#f3d9b9', '#c6a3a8')) +
    k.path(disc(-47, -46, 1.6, 2.6) + disc(-47, -38.5, 1.6, 2.6), pencil) +
    k.path('M-34-33C-38-38-38-43-35-47C-34-41-31-38-27-37Z', '#fff') +
    k.line('M-21-48Q-14-43-8-49M-32-31Q-24-26-17-31', pencil, 2.8) +
    k.line('M-23-57Q-16-61-9-58', pencil, 3.4) +
    plinth(k, 24, 27, 14)
  );
}

/** On the strip they stand further apart, and all of them above the speech bubble. */
const smallShelf = (k) =>
  k.at(
    416,
    428,
    k.oval(8, 18, 180, 26, 'shade', 0.5) +
      k.solid('M-168 0H168q6 0 6 6v4q0 6-6 6H-168q-6 0-6-6v-4q0-6 6-6z', 'navy', 4) +
      k.box(-170, 1, 340, 3, 1.5, '#fff', 0.35) +
      k.at(-120, 0, trophy(k), { scale: 0.92 }) +
      k.at(-26, 0, hairTonic(k)) +
      k.at(98, 0, bust(k), { scale: 1.07 }),
    { scale: 0.64 }
  );

/** Trophies and hair tonic side by side. */
const shelf = (k) =>
  k.oval(494, 412, 172, 32, 'shade', 0.6) +
  k.solid('M338 396H638q6 0 6 6v4q0 6-6 6H338q-6 0-6-6v-4q0-6 6-6z', 'navy', 4) +
  k.box(336, 397, 304, 3, 1.5, '#fff', 0.35) +
  k.at(374, 396, trophy(k)) +
  k.at(446, 396, hairTonic(k)) +
  k.at(562, 396, bust(k), { scale: 1.2 });

/** The punch bag hangs before the second mirror like a customer. It sways a little. */
function punchBag(k, t, wide) {
  const leather =
    'M-52 178C-50 160 50 160 52 178C56 250 56 330 53 388C50 412-50 412-53 388C-56 330-56 250-52 178Z';
  const chrome = k.pick('#8ba0c4', '#a0aeda');
  const print =
    k.path('M-70 150H70V196C40 188-40 188-70 196ZM-70 372C-40 386 40 386 70 372V420H-70Z', 'navy') +
    k.line('M-60 204C-40 195 40 195 60 204M-60 364C-40 378 40 378 60 364', 'cream', 5) +
    k.at(0, 320, k.path(moustache, 'cream'), { scale: 1.65 }) +
    k.box(-60, 150, 120, 270, 0, 'round');
  const straps = 'M0 124L-44 172M0 124L44 172M0 124L-15 166M0 124L15 166';
  return (
    (wide
      ? `<g transform="translate(772 254) rotate(${fine(0.9 * swing(t, 2))}) scale(.7)">`
      : k.oval(738, 414, 74, 26, 'shade', k.pick(0.5, 0.3)) +
        `<g transform="rotate(${fine(0.9 * swing(t, 2))} 710 0) translate(710)">`) +
    k.line('M0-20V108', chrome, 5) +
    k.line(straps, k.pick('#3a5491', '#26376f'), 6) +
    k.line(disc(0, 120, 9), chrome, 5) +
    k.solid(leather, 'red', 0, print) +
    '</g>'
  );
}

/** The barber's chair. It wears the stripes of his jacket and stands on three weights. */
function chair(k) {
  // Its own space: u runs to the right along the seat, v to the front, h up.
  const p = (u, v, h) => [0.87 * u - 0.5 * v, -h + 0.11 * u + 0.19 * v];
  const to = (...point) =>
    p(...point)
      .map(n)
      .join(' ');
  /** Parallel lines, one for every u, between two points [v, h]. */
  const lines = (us, from, end) => us.map((u) => `M${to(u, ...from)}L${to(u, ...end)}`).join('');
  const gleam = k.pick('#fff', '#ffb98a');
  /** The outline and the three faces of a box between two corners. `lean` tips its top back. */
  const faces = ([u1, v1, h1], [u2, v2, h2], lean = 0) => {
    const q = (u, v, h) => p(u, v - (h === h2 ? lean : 0), h);
    const [a, b, c, d] = [q(u1, v2, h1), q(u1, v2, h2), q(u2, v2, h2), q(u2, v2, h1)];
    const [e, f, g] = [q(u1, v1, h2), q(u2, v1, h2), q(u2, v1, h1)];
    return { all: [a, b, e, f, g, d], front: [a, b, c, d], top: [b, e, f, c], side: [d, c, f, g] };
  };
  /** A cushion: its side in the shade, its top in the light, a cream seam around the front. */
  const cushion = (from, end, r, { lean, sewn = true, art = '' } = {}) => {
    const { all, front, top, side } = faces(from, end, lean);
    return k.solid(
      soft(all, r),
      'red',
      0,
      k.path(soft(side, 4), k.ink, 0.28) +
        k.path(soft(top, 0.6 * r), gleam, k.pick(0.25, 0.6)) +
        art +
        (sewn ? k.line(soft(front, 0.8 * r), k.pick('#ffe9cf', '#ffc79c'), 3) : '')
    );
  };
  const weight = (y, rx, thick, tone) => {
    const rim = `M${-rx} ${y}A${rx} ${n(0.22 * rx)} 0 0 0 ${rx} ${y}V${y - thick}H${-rx}Z`;
    return (
      k.path(rim, tone) +
      k.path(rim, 'round', 0.8) +
      k.oval(0, y - thick, rx, 0.22 * rx, tone) +
      k.oval(0, y - thick, 0.8 * rx, 0.176 * rx, gleam, 0.22)
    );
  };
  /** What carries an arm rest: a panel with a chrome edge that runs round its lower corner. */
  const support = (u, art = '') => {
    const edge = `M${to(u, 46, 190)}L${to(u, 46, 136)}Q${to(u, 46, 98)} ${to(u, 8, 96)}L${to(u, -50, 96)}`;
    return (
      k.path(`${edge}L${to(u, -50, 190)}Z`, 'navy') +
      art +
      k.line(edge, 'steel', 7) +
      k.line(edge, '#fff', 2, k.pick(0.8, 0.45))
    );
  };
  const stripes = lines([77], [34, 164], [-44, 164]) + lines([77], [34, 148], [-44, 148]);
  const grooves = lines([-27, 0, 27], [-48, 150], [-75, 264]);
  const rods = lines([-22, 22], [-78, 266], [-78, 288]);
  const ribs = lines([-24, 0, 24], [78, 46], [98, 46]);
  const column = 'M-15-44V-108H15V-44Q0-38-15-44Z';
  return (
    k.oval(52, -118, 130, 130, 'shade', 0.35) +
    k.oval(6, 4, 118, 20, 'shade') +
    weight(0, 86, 17, 'red') +
    weight(-17, 66, 15, 'navy') +
    weight(-32, 47, 12, 'gold') +
    k.line('M8-62L80-52', 'steel', 6) +
    k.oval(82, -52, 8, 8, 'red') +
    k.path(column, 'steel') +
    k.path(column, 'round', 0.7) +
    support(-62) +
    cushion([-54, -76, 140], [54, -48, 272], 26, {
      lean: 28,
      art: k.line(grooves, k.ink, 4, 0.2) + k.at(4, 0, k.line(grooves, gleam, 2.5, 0.3)),
    }) +
    k.line(rods, 'steel', 7) +
    cushion([-34, -100, 280], [34, -78, 314], 14) +
    cushion([-82, -54, 186], [-52, 56, 208], 11, { sewn: false }) +
    cushion([-57, -52, 104], [57, 58, 152], 20) +
    cushion([-40, 58, 46], [40, 74, 106], 12) +
    k.solid(soft(faces([-46, 74, 38], [46, 104, 46]).all, 4), 'steel', 2) +
    k.line(ribs, k.pick('#6f82a5', '#3b477f'), 4, 0.7) +
    support(77, k.line(stripes, 'cream', 5)) +
    cushion([52, -54, 186], [82, 56, 208], 11, { sewn: false })
  );
}

/** A dumbbell with doughnuts for weights. Between two sets somebody had a bite. */
function dumbbell(k) {
  const icing =
    'M-2-39C14-39 22-24 21-14C20-6 25-2 23 6C21 13 24 16 20 24C16 34 8 39-2 39C-14 39-23 22-23 0C-23-22-14-39-2-39Z';
  const [doughnut, put] = k.motif(
    k.solid(disc(9, 0, 27, 41), 'dough') +
      k.solid(icing, 'glaze', 3) +
      k.oval(-3, 0, 8, 14, k.pick('#b4506f', '#7a2f5c')) +
      k.oval(-1, 1, 6.5, 12, k.pick('#7f3558', '#4f1f48')) +
      k.line('M-16 8L-14 15M-7 27L-4 31M9-24L13-20M14 6L15 12M5 24L10 21', '#fff3d2', 4) +
      k.line('M-6-29L-2-32M12-10L16-6M-13-18L-11-23M9 14L12 18', '#4b7fd0', 4)
  );
  const bite = 'M-24-46C-26-34-18-28-10-30C-8-20 6-20 9-29C18-26 27-34 24-46';
  const crumb = k.clip(
    disc(9, 0, 27, 41) + disc(-2, 0, 21, 39),
    k.line(bite, k.pick('#ffe7b0', '#f2bd85'), 10)
  );
  const weight = (x) => k.solid(`M${x}-31c26 0 26 62 0 62h-8c-22 0-22-62 0-62z`, 'navy', 4);
  return (
    doughnut +
    k.oval(4, 40, 112, 13, 'shade') +
    put([64, 0]) +
    weight(36) +
    k.box(-40, -8, 70, 16, 5, 'steel') +
    weight(-28) +
    k.at(-66, 0, k.clip(`M-60-60H70V60H-60Z${bite}Z`, put([0, 0]) + crumb, 'evenodd')) +
    k.box(-86, -7, 20, 14, 5, 'steel')
  );
}

/** One more weight. It leans on the wall and shows what the chair stands on. */
function weightAtTheWall(k) {
  const holes = range(3).map((i) => {
    const a = tau * (i / 3 + 0.08);
    return disc(29 * Math.sin(a), -29 * Math.cos(a), 7);
  });
  return (
    k.oval(6, 47, 58, 10, 'shade') +
    k.solid(disc(0, 0, 50), 'navy') +
    k.line(disc(0, 0, 41), 'cream', 3.5, 0.9) +
    k.path(holes.join(''), k.ink, 0.45) +
    k.solid(disc(0, 0, 11), 'steel', 3) +
    k.oval(0, 0, 4.5, 4.5, k.ink, 0.6)
  );
}

/** Father, mother and child. All of them have the moustache. */
function kettlebells(k) {
  const [bell, put] = k.motif(
    k.oval(4, 0, 44, 7, 'shade') +
      k.line('M-17-52C-32-104 32-104 17-52', k.pick('#8ba0c4', '#a0aeda'), 11) +
      k.line('M-20-62C-24-92 4-96 14-84', '#fff', 2.5, k.pick(0.8, 0.45)) +
      k.solid('M-18 2C-52-14-42-68 0-68C42-68 52-14 18 2Z', 'navy', 6) +
      k.at(0, -30, k.path(moustache, 'cream'), { scale: 1.05 })
  );
  return (
    bell +
    k.at(-2, 772, put([0, 0]), { scale: 1.1 }) +
    k.at(90, 775, put([0, 0]), { scale: 0.86 }) +
    k.at(230, 792, put([0, 0]), { scale: 0.62 })
  );
}

/**
 * The spot of light that a mirror throws on a wall is a bunny in Polish and in Russian: zajączek,
 * зайчик. So here it is one. It trembles beside the chair and has its eye on the doughnuts.
 */
function bunny(k, t, wide) {
  const hare =
    'M-34-44C-36-52-30-60-20-61C-22-72-18-90-8-94C-2-86-4-72-9-62C-6-70 4-84 16-84C18-74 8-62-2-55C2-50 4-46 6-42C20-42 36-30 36-12C42-16 48-10 44-5C42-1 36-1 33-3C31 0 26 0 20 0H-16C-24 0-26-6-20-8C-16-14-16-20-17-26C-28-26-33-34-34-44Z';
  const [x, y] = [(wide ? 796 : 566) + 4 * swing(t, 2), 730 + 2 * swing(t, 3, 0.2)];
  const glow = k.pick('#fffbe4', '#d3dbff');
  const spot =
    k.oval(4, -44, 74, 74, k.pick('air', 'moon'), 0.7) + k.path(hare, glow, k.pick(0.9, 0.5));
  return k.at(x, y, spot, { angle: 1.6 * swing(t, 2, 0.1), scale: wide ? 0.86 : 1 });
}

function draw(t, scope, { night = false, wide = false } = {}) {
  const k = brushes(scope, night);
  if (wide)
    return (
      paints(scope, night, wide) +
      '<g stroke-linecap="round" stroke-linejoin="round">' +
      room(k, wide) +
      light(k, wide) +
      broadWindow(k) +
      smallShelf(k) +
      k.at(814, 213.4, pole(k, t, wide), { scale: 0.9 }) +
      mirrorsWithBulbs(k, wide) +
      punchBag(k, t, wide) +
      bunny(k, t, wide) +
      k.at(-156, 738, weightAtTheWall(k), { scale: 0.86 }) +
      kettlebells(k) +
      k.at(650, 752, dumbbell(k), { angle: -4, scale: 0.9 }) +
      k.at(936, 794, chair(k), { scale: 0.86 }) +
      '</g>'
    );
  return (
    paints(scope, night) +
    '<g stroke-linecap="round" stroke-linejoin="round">' +
    room(k) +
    light(k) +
    shopWindow(k) +
    pole(k, t) +
    mirrorsWithBulbs(k) +
    shelf(k) +
    punchBag(k, t) +
    bunny(k, t) +
    k.at(850, 734, weightAtTheWall(k)) +
    k.at(426, 742, dumbbell(k), { angle: -4 }) +
    k.at(688, 778, chair(k)) +
    '</g>'
  );
}

export const place = { ms: 9000, wide: true, draw };
