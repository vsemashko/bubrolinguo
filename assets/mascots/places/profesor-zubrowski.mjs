// The study of Profesor Żubrowski under the roof: deep green and gold, with a window in the slope for
// his telescope. By day the sun falls through it in rays across the room. In the evening the sky is
// full of stars, the moon comes in, and the lamp with the green shade keeps the books warm.
// On a wide stage the window runs along the whole slope, and his armchair stands by the books.
const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
/** To and fro between -1 and 1. Whole turns close the round. */
const swing = (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift));

const seen = (opacity) => (opacity < 1 ? ` opacity="${n(opacity)}"` : '');
const path = (d, fill, opacity = 1) => `<path d="${d}" fill="${fill}"${seen(opacity)}/>`;
const line = (d, color, width, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n(width)}"${seen(opacity)}/>`;
const box = (x, y, w, h, fill, r = 0, opacity = 1) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${n(r)}"` : ''} fill="${fill}"${seen(opacity)}/>`;
const oval = (x, y, rx, ry, fill, opacity = 1) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${seen(opacity)}/>`;
const at = (x, y, art, { angle = 0, scale = 1, opacity = 1 } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${n(angle)})` : ''}${scale === 1 ? '' : ` scale(${scale})`}"${seen(opacity)}>${art}</g>`;
/** Takes what stands on one point of the square room to another point, in another size. */
const moved = (art, [x, y], [toX, toY], scale) =>
  at(toX - scale * x, toY - scale * y, art, { scale });
/** A star with four points. */
const glint = (x, y, r) => {
  const near = 0.14 * r;
  const to = (a, b) => `${n(x + a)} ${n(y + b)}`;
  return `M${to(0, -r)}Q${to(near, -near)} ${to(r, 0)}Q${to(near, near)} ${to(0, r)}Q${to(-near, near)} ${to(-r, 0)}Q${to(-near, -near)} ${to(0, -r)}Z`;
};

// Every paint by day and in the evening: where the light falls first, then the way into the shade.
const across = [1, 0];
const down = [0, 1];
const paints = {
  wall: [
    ['#bce3a4', '#7dbd8d', '#4a9076'],
    ['#2f8265', '#1f6750', '#0f4238'],
    [1, 0.7],
  ],
  knee: [['#97cb9c', '#65a785'], ['#256c59', '#13483d'], down],
  roof: [
    ['#7cae95', '#558c75'],
    ['#1f4d48', '#103033'],
  ],
  sky: [['#4ba5de', '#a3d6ec', '#ffeec6'], ['#0e1a50', '#2b3a8e', '#7a68bd'], down],
  floor: [['#e9bd82', '#cd995e', '#ad784a'], ['#8d5b3b', '#5f3d33', '#35252f'], down],
  rug: [['#bd4a4b', '#93333f'], ['#7a2f40', '#4a1e32'], down],
  oak: [
    ['#fadb9b', '#dda654', '#9c672b'],
    ['#eab665', '#97683d', '#533c30'],
  ],
  beam: [
    ['#c08a52', '#955f38', '#6c422a'],
    ['#74503a', '#4c3734', '#2b2629'],
    [1, 0.2],
  ],
  brass: [
    ['#c98d31', '#fff3bd', '#eab54c', '#a06a20', '#d9a348'],
    ['#b27c35', '#fff0bb', '#d69c47', '#6d4a2a', '#a87437'],
    down,
  ],
  leather: [
    ['#2a5e49', '#69a886', '#2f6650', '#163a2e', '#2f6650'],
    ['#235242', '#58a184', '#24553f', '#0f2f28', '#245243'],
    down,
  ],
  green: [['#5f9f7c', '#3a7859', '#225140'], ['#46936f', '#28624c', '#153c32'], across],
  wine: [['#c65f51', '#9a383b', '#692130'], ['#b3524e', '#772d3b', '#451d2e'], across],
  navy: [['#6089b0', '#3c618c', '#244264'], ['#4d75ab', '#2e4e80', '#1b2e55'], across],
  gold: [['#ffe297', '#ecbb55', '#b57e2d'], ['#fbcd79', '#c08a41', '#6d4c30'], across],
  cream: [['#fffbec', '#f7e6c0', '#d3b37d'], ['#f8e1b2', '#c9a97d', '#7f6857'], across],
  marble: [
    ['#ffffff', '#efe9d8', '#bcc5b4'],
    ['#fff0c9', '#b9b498', '#5f7a70'],
  ],
  planet: [
    ['#ffd87c', '#f2913d', '#c9562a'],
    ['#f5bd6a', '#c96f3b', '#7d3a33'],
  ],
  blade: [
    ['#a5d873', '#4f9f58'],
    ['#6cc07c', '#22694c'],
  ],
  shade: [['#8ad2a8', '#35845f', '#1d5840'], ['#dcffd8', '#5fd598', '#218259'], down],
};

/** The colours of the hour: paints as gradients with their light at the top left, and plain ones. */
function light(scope, night, wide) {
  const by = (day, evening) => (night ? evening : day);
  const c = { night, by, id: (name) => scope + name };
  const define = (kind, name, stops, more = '') => {
    c[name] = `url(#${scope}${name})`;
    const list = stops.map(
      ([place, color, opacity = 1]) =>
        `<stop offset="${n(place)}" stop-color="${color}"${opacity < 1 ? ` stop-opacity="${opacity}"` : ''}/>`
    );
    return `<${kind}Gradient id="${scope}${name}" ${more}>${list.join('')}</${kind}Gradient>`;
  };
  const evenly = (colors) => colors.map((color, i) => [i / (colors.length - 1), color]);
  c.dim = by('#1c4d3c', '#07211f');
  c.edge = by('#fff8e0', '#ffdf9e');
  c.grain = by('#dba56b', '#a77a55');
  c.ground = by('#4b2c1c', '#170f1c');
  c.metal = by('#e2ab48', '#c9914a');
  c.defs =
    Object.entries(paints)
      .map(([name, [day, evening, [x, y] = [0.35, 1]]]) =>
        define('linear', name, evenly(by(day, evening)), `x2="${x}" y2="${y}"`)
      )
      .join('') +
    define(
      'radial',
      'glow',
      by(
        [
          [0, '#fffbe6'],
          [0.4, '#fff0bc', 0.6],
          [1, '#ffe9a6', 0],
        ],
        [
          [0, '#fff6cc'],
          [0.13, '#ffdf82', 0.8],
          [0.34, '#f6b93a', 0.44],
          [0.62, '#b9c447', 0.2],
          [1, '#4fb06a', 0],
        ]
      )
    ) +
    (night
      ? define('radial', 'pool', [
          [0, '#ffa650', 0.42],
          [1, '#ffa650', 0],
        ])
      : '') +
    define(
      'linear',
      'steam',
      [
        [0, '#ffffff', 0],
        [0.4, '#ffffff', 0.5],
        [0.8, '#ffffff', 0.72],
        [1, '#ffffff', 0.4],
      ],
      'x2="0" y2="1"'
    ) +
    // The shade under a thing: dark in the middle, gone at the edge.
    define('radial', 'under', [
      [0, c.ground, by(0.56, 0.66)],
      [0.6, c.ground, by(0.36, 0.44)],
      [1, c.ground, 0],
    ]) +
    define(
      'radial',
      'sea',
      evenly(by(['#b8ead6', '#46a39a', '#1d5f66'], ['#8ad8c6', '#2f8b87', '#124650'])),
      'cx=".34" cy=".28" r=".8"'
    ) +
    define(
      'radial',
      'corner',
      [
        [0.5, c.dim, 0],
        [1, c.dim, by(0.42, 0.75)],
      ],
      `gradientUnits="userSpaceOnUse" ${wide ? `cx="${by(330, 640)}" cy="480" r="980"` : `cx="${by(330, 500)}" cy="400" r="780"`}`
    ) +
    define(
      'linear',
      'ray',
      [
        [0, by('#fff0ac', '#86a4ff'), by(0.8, 0.34)],
        [1, by('#ffe07c', '#86a4ff'), 0],
      ],
      `gradientUnits="userSpaceOnUse" ${wide ? 'x1="0" y1="400" x2="50" y2="786"' : 'x1="250" y1="250" x2="600" y2="740"'}`
    ) +
    `<pattern id="${scope}stars" width="88" height="76" patternUnits="userSpaceOnUse">${path(
      glint(22, 20, 6) + glint(66, 58, 6),
      by('#ffeeb0', '#ffd98a')
    )}</pattern>`;
  c.stars = `url(#${scope}stars)`;
  return c;
}

// The roof comes down to the left. Inside such a group one draws upright, and it leans with the roof.
const slope = 0.47;
const leaning = (art) => `<g transform="matrix(1 0 ${-slope} 1 ${n(392 * slope)} 0)">${art}</g>`;
const pane = 'M206 92H486L345 392H65Z';

/** Panels under the slope, paper with small stars on the other wall, planks, a rug and the light. */
function room(c) {
  const panels = range(8).map((i) => `M${20 + 46 * i} 440V704`);
  const planks = range(11).map((i) => {
    const x = (i - 5) * 92;
    return `M${450 + x} 736L${n(450 + 1.42 * x)} 900`;
  });
  const ring = (rx, ry, width, more) =>
    `<ellipse cx="610" cy="812" rx="${rx}" ry="${ry}" fill="none" stroke="${c.metal}" stroke-width="${width}" ${more}/>`;
  // Where the light of the window lands, pane by pane.
  const landed = range(4).map((i) => {
    const p = (u, v) => `${n(352 + 250 * u + 230 * v)} ${n(770 + 86 * v)}`;
    const [left, near] = [0.52 * (i % 2), i < 2 ? 0 : 0.7];
    const far = i < 2 ? 0.63 : 1;
    return `M${p(left, near)}L${p(left + 0.48, near)}L${p(left + 0.48, far)}L${p(left, far)}Z`;
  });
  return (
    box(0, 0, 900, 740, c.wall) +
    box(366, 0, 534, 706, c.stars, 0, c.by(0.3, 0.22)) +
    box(0, 430, 366, 310, c.knee) +
    box(362, 436, 6, 270, c.dim, 0, 0.2) +
    line(panels.join(''), c.dim, 2, 0.14) +
    line('M40 520v44M86 640v40M178 470v52M224 600v60M270 500v34M316 650v40', c.dim, 3, 0.1) +
    box(0, 0, 900, 740, c.corner) +
    box(0, 706, 900, 30, c.beam) +
    line('M0 709H900', c.edge, 2, 0.25) +
    box(0, 736, 900, 164, c.floor) +
    line(planks.join(''), c.ground, 2, 0.22) +
    box(0, 734, 900, 7, c.ground, 0, 0.25) +
    oval(610, 812, 340, 58, c.rug) +
    ring(318, 49, 4, 'opacity=".75"') +
    ring(286, 38, 6, 'stroke-dasharray=".1 21" opacity=".6"') +
    path(landed.join(''), c.by('#ff9a68', '#8fa9ff'), c.by(0.46, 0.14)) +
    (c.night ? oval(640, 792, 340, 90, c.pool) + oval(560, 366, 460, 380, c.glow) : '')
  );
}

/** The light between the bars of the window. The moon leaves the corner with the lamp alone. */
function rays(c) {
  const slant = 0.75;
  const along = (x, y) => `${n(x + (780 - y) * slant)} 780`;
  const ray = ([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}L${along(x2, y2)}L${along(x1, y1)}Z`;
  const whole = [
    [66, 434, 352, 434],
    [352, 434, 488, 100],
  ];
  const low = [
    [66, 434, 200, 434],
    [212, 434, 352, 434],
  ];
  const high = [
    [356, 426, 442, 200],
    [446, 188, 488, 100],
  ];
  return c.night
    ? path(low.map(ray).join(''), c.ray)
    : path(whole.map(ray).join(''), c.ray, 0.4) +
        path([...low, ...high].map(ray).join(''), c.ray, 0.6);
}

/** Dust that dances in the sun, where nothing stands in front of the wall. */
const dust = (t, places) =>
  places
    .map(([x, y], i) => {
      const r = 1.8 + 0.4 * (i % 3);
      const [dx, dy] = [10 * swing(t, 1, 0.3 * i), 10 * swing(t, 1, 0.37 * i)];
      return oval(x + dx, y + dy, r, r, '#fffbe0', 0.45 + 0.4 * swing(t, 2, 0.21 * i));
    })
    .join('');

/** By day a cloud goes by like many others. He has written a paper on it. */
function cloud() {
  const puffs = [
    [-48, -8, 26],
    [-20, -16, 28],
    [14, -27, 37],
    [26, 0, 30],
    [-14, 8, 24],
    [58, -3, 22],
    [74, 8, 13],
    [57, 21, 13],
  ];
  return (
    line('M-54 12V40M-36 12V42M16 14V42M34 14V40', '#e2f1f7', 14) +
    line('M-72-8Q-86 6-80 24', '#fff', 6) +
    path('M52-18Q44-40 62-52Q58-38 70-24Z', '#fff') +
    puffs.map(([x, y, r]) => oval(x, y, r, r, '#fff')).join('') +
    path('M-66 8Q-40 30-8 26Q20 34 46 18Q24 24 8 14Q-10 22-28 12Q-46 18-66 8Z', '#c5e2f0', 0.8) +
    oval(64, -8, 2.6, 2.6, '#a5cbe0')
  );
}

const daySky = (c, t) =>
  oval(232, 104, 210, 150, c.glow, 0.95) +
  path('M60 392C120 352 190 372 240 352C300 336 340 356 420 330V400H60Z', '#fff', 0.35) +
  at(184 + 10 * swing(t), 288, cloud(), { scale: 0.86, opacity: 0.94 });

/** Whoever looks for the Great Bear here finds the animal from the cloud again. */
function bison(t, calm) {
  const corners = [
    [66, -46],
    [54, -26],
    [74, 0],
    [58, 26],
    [38, 14],
    [34, 44],
    [-4, 16],
    [-44, 42],
    [-70, -6],
    [-28, -34],
    [18, -58],
  ];
  return (
    line('M' + corners.map((p) => p.join(' ')).join('L') + 'Z', '#d5dcff', 1.8, 0.65) +
    // On the wide stage, where more moves, only his four big stars twinkle.
    (calm
      ? path(corners.map(([x, y], i) => (i % 3 ? glint(x, y, 7) : '')).join(''), '#fffbe6', 0.85)
      : '') +
    corners
      .map(([x, y], i) =>
        calm && i % 3
          ? ''
          : path(glint(x, y, i % 3 ? 7 : 10), '#fffbe6', 0.8 + 0.2 * swing(t, 2, 0.13 * i))
      )
      .join('')
  );
}

const starry = (stars, t) =>
  stars
    .map(([x, y, r], i) => oval(x, y, r, r, '#fff8dc', 0.65 + 0.35 * swing(t, 2, 0.17 * i)))
    .join('');

/** Once in a round a star falls. */
function falling(t, x, y) {
  const u = (t - 0.62) / 0.08;
  return u > 0 && u < 1
    ? at(x - 96 * u, y + 48 * u, path('M0 0L44-24L3 4Q-2 6 0 0Z', '#fffbe6'), {
        opacity: Math.sin(Math.PI * u),
      })
    : '';
}

function nightSky(t) {
  const stars = [
    [118, 372, 2.4],
    [250, 118, 2.8],
    [318, 134, 2],
    [372, 108, 3],
    [436, 122, 2],
    [214, 146, 2.2],
    [392, 176, 2.2],
    [262, 366, 2.4],
  ];
  const milky = range(30).map((i) => {
    const off = ((i * 47) % 64) - 32;
    return `M${n(452 - 10.3 * i + off)} ${n(80 + 11 * i + 0.6 * off)}v.1`;
  });
  return (
    line('M460 60Q310 190 150 410', '#a99af0', 96, 0.13) +
    line('M460 60Q310 190 150 410', '#cdbbff', 46, 0.15) +
    line(milky.join(''), '#efe9ff', 2.4, 0.75) +
    starry(stars, t) +
    at(184, 290, bison(t), { scale: 0.84 }) +
    falling(t, 432, 200)
  );
}

/** The slope with its window, the beam beside it, and the sill. */
function roof(c, t) {
  const planks = range(9).map((i) => `M${-60 + 48 * i} 0V432`);
  return (
    path('M0 0H560L352 432H0Z', c.roof) +
    leaning(line(planks.join(''), c.dim, 2.5, 0.32)) +
    `<clipPath id="${c.id('pane')}"><path d="${pane}"/></clipPath>` +
    `<g clip-path="url(#${c.id('pane')})">` +
    path(pane, c.sky) +
    (c.night ? nightSky(t) : daySky(c, t)) +
    path('M230 92H290L150 392H90ZM310 92H326L186 392H170Z', '#fff', c.by(0.2, 0.05)) +
    '</g>' +
    leaning(
      path('M44 72H366V412H44ZM65 92V392H345V92Z', c.oak) +
        path('M58 85H352V92H58ZM58 85H65V392H58Z', c.dim, 0.35) +
        line('M47 408V75H363', c.edge, 2.5, 0.75) +
        box(199, 92, 11, 300, c.oak) +
        box(65, 176, 280, 11, c.oak) +
        line('M200 92V176M200 187V392M65 177H199M210 177H345', c.edge, 1.8, 0.7) +
        box(366, 0, 38, 424, c.beam) +
        line('M369 0V404', c.grain, 3, 0.7) +
        line('M382 40V150M390 190V330M380 260V400', c.ground, 1.8, 0.25)
    ) +
    path('M0 394H352L372 408H0Z', c.oak) +
    box(-10, 406, 414, 31, c.beam, 6) +
    line('M0 410H398', c.grain, 2.5, 0.8) +
    line('M20 422H96M130 428H214M250 421H352', c.ground, 1.8, 0.25) +
    path('M0 437H398L384 450H0Z', c.dim, 0.2)
  );
}

const pale = (tone) => tone === 'gold' || tone === 'cream';
/** The colour of the rules on the back of a book. */
const print = (tone) => (pale(tone) ? '#a3652c' : '#f3cc70');

/** Books in a row on a board, each [width, height, colour, rules]. No rules: it has a label. */
function row(c, left, floor, books) {
  let next = left;
  return books
    .map(([w, h, tone, rules = 0]) => {
      const [x, y] = [next, floor - h];
      next += w + 1;
      const lines = range(rules).map(
        (i) => `M${x + 3} ${y + 13 + 9 * i}h${w - 6}M${x + 3} ${floor - 13 - 9 * i}h${w - 6}`
      );
      return (
        box(x, y, w, h, c[tone], 4) +
        (rules
          ? line(lines.join(''), print(tone), 2.6, 0.85)
          : box(x + 0.2 * w, y + 0.26 * h, 0.6 * w, 0.26 * h, pale(tone) ? c.wine : c.cream, 2))
      );
    })
    .join('');
}

/** Books on top of each other, from the lowest, each [left, width, height, colour, open side]. */
function pile(c, floor, books) {
  let y = floor;
  return books
    .map(([x, w, h, tone, pages]) => {
      y -= h;
      const rules = [14, 21, w - 21, w - 14].map((dx) => `M${x + dx} ${y + 3}v${h - 6}`);
      return (
        box(x, y, w, h, c[tone], 6) +
        (pages
          ? box(x + 8, y + 4, w - 8, h - 8, c.cream, 2) +
            line(`M${x + 12} ${y + h / 2}h${w - 15}`, '#b08e60', 1.4, 0.6)
          : line(rules.join(''), print(tone), 2.4, 0.85))
      );
    })
    .join('');
}

/** The planet that he shows around on a stick has a brother in brass. */
function saturn(c) {
  // Drawn anticlockwise: from the right it is the far half, from the left the near one.
  const ring = (from, to) => line(`M${from} 0A25 8 0 0 0 ${to} 0`, c.by('#5fb7b4', '#3f938f'), 4.5);
  return at(
    536,
    160,
    path('M-12 26Q-10 20-2 19V8H2V19Q10 20 12 26Z', c.brass) +
      at(0, 0, ring(25, -25) + oval(0, 0, 14, 14, c.planet) + ring(-25, 25), { angle: -16 }) +
      path('M-10-5Q-6-11 1-11Q-5-8-7-2Z', '#fff', 0.6)
  );
}

/** A philosopher of the family. */
function bust(c) {
  const side =
    path('M-22-88C-36-86-44-97-39-113C-34-101-27-99-15-101Z', c.marble) +
    path('M-28-70Q-42-76-44-66Q-38-58-28-62Z', c.marble);
  const head =
    'M-28-60Q-38-68-31-78Q-34-90-22-94Q-16-104-6-101Q4-108 12-100Q24-101 25-91Q35-86 31-76Q38-66 28-60Q34-50 24-45Q24-35 13-35Q8-26 0-29Q-8-26-13-35Q-24-35-24-45Q-34-50-28-60Z';
  const curls =
    'M-22-94Q-16-104-6-101Q4-108 12-100Q24-101 25-91Q14-84 6-90Q-4-82-12-89Q-18-84-22-94Z';
  return at(
    609,
    236,
    path('M-36-12C-40-32-22-40 0-40C22-40 40-32 36-12Z', c.marble) +
      line('M-26-14Q-10-32 24-30M-12-13Q2-24 30-22', c.dim, 1.8, 0.28) +
      side +
      `<g transform="scale(-1 1)">${side}</g>` +
      path(head, c.marble) +
      path(curls, '#fff', 0.7) +
      oval(0, -56, 12, 8, '#fff', 0.6) +
      path('M-7-61H7Q6-54 0-54Q-6-54-7-61Z', c.dim, 0.4) +
      line('M-15-70Q-11-67-7-70M7-70Q11-67 15-70', c.dim, 2.2, 0.55) +
      line('M-16-46Q-12-38-5-36M16-46Q12-38 5-36M0-45V-34', c.dim, 1.8, 0.28) +
      box(-27, -13, 54, 13, c.beam, 3)
  );
}

function shelves(c) {
  const board = (x, y, w) =>
    path(`M${x + 8} ${y + 14}H${x + w}V${y + 32}H${x + 22}Z`, c.dim, 0.28) +
    box(x, y, w, 17, c.oak, 6) +
    line(`M${x + 60} ${y + 11}h70M${x + 170} ${y + 13}h90`, c.ground, 1.6, 0.22) +
    line(`M${x + 8} ${y + 4}H${x + w - 8}`, c.edge, 2, 0.7);
  return (
    pile(c, 236, [
      [488, 82, 18, 'green'],
      [494, 70, 15, 'cream', true],
      [490, 74, 17, 'wine'],
    ]) +
    saturn(c) +
    bust(c) +
    row(c, 652, 236, [
      [34, 108, 'green'],
      [24, 88, 'gold', 1],
      [38, 114, 'wine', 2],
    ]) +
    at(752, 236, row(c, 0, 0, [[21, 98, 'cream', 1]]), { angle: 11 }) +
    row(c, 794, 236, [
      [30, 106, 'navy', 1],
      [28, 92, 'green', 2],
    ]) +
    row(c, 622, 398, [
      [32, 106, 'green', 2],
      [22, 88, 'cream', 1],
      [38, 120, 'wine'],
      [27, 98, 'navy', 1],
      [33, 112, 'gold'],
      [22, 86, 'green', 1],
      [35, 114, 'navy', 2],
      [28, 94, 'wine', 1],
    ]) +
    board(474, 236, 390) +
    board(404, 398, 460)
  );
}

function lamp(c) {
  return (
    path('M526 398Q526 388 540 387H580Q594 388 594 398Z', c.brass) +
    box(556, 330, 8, 58, c.brass) +
    line('M590 348V366', c.metal, 1.8) +
    oval(590, 369, 3.5, 3.5, c.metal) +
    path('M508 348C507 318 524 308 560 308C596 308 613 318 612 348Z', c.shade) +
    line('M522 330Q530 316 552 314', '#fff', 5, c.by(0.55, 0.7)) +
    box(504, 345, 112, 8, c.brass, 4) +
    (c.night ? oval(560, 366, 130, 70, c.glow, 0.7) : '')
  );
}

function ladder(c) {
  const rungs = range(8).map((i) => {
    const [x, y] = [784 - 0.5 * i, 231 + 70 * i];
    return box(x, y, 48 + i, 13, c.oak, 3) + line(`M${x} ${y + 3}h${48 + i}`, c.edge, 1.8, 0.5);
  });
  return (
    path('M784 204L790 200L794 768H782ZM842 204L848 200L858 768H846Z', c.dim, 0.22) +
    rungs.join('') +
    path('M774 200Q781 190 788 200L783 768Q776 774 768 768Z', c.oak) +
    path('M828 200Q835 190 842 200L848 768Q840 774 833 768Z', c.oak) +
    line('M777 204L771 760M831 204L836 760', c.edge, 2, 0.55)
  );
}

function telescope(c, tilt = 40, long = 394, stride = 11) {
  // Every leg hangs from the head of the tripod: a wide half, a collar, a narrow half, a foot.
  const leg = (angle, long) =>
    at(
      404,
      380,
      box(-6, 0.45 * long, 12, 0.55 * long - 6, c.beam, 3) +
        path(`M-9 0H9L10 ${n(0.5 * long)}H-10Z`, c.beam) +
        line(`M-5 8V${n(0.47 * long)}`, c.grain, 2.5, 0.7) +
        box(-12, 0.48 * long, 24, 15, c.brass, 3) +
        path(`M-7 ${long - 16}H7L4 ${long}H-4Z`, c.brass),
      { angle }
    );
  // Drawn level, with the pivot at 0 0 and the sky on the left.
  const tube =
    path('M-46-33H-39V-24H-46ZM2-33H9V-22H2Z', c.metal) +
    box(-66, -44, 92, 13, c.brass, 6) +
    path('M-152-34Q-158 0-152 34L-104 30V-30Z', c.brass) +
    box(-160, -36, 12, 72, c.brass, 5) +
    box(-104, -28, 86, 56, c.leather) +
    path('M-22-25H58L74-15V15L58 25H-22Z', c.brass) +
    box(-109, -31, 10, 62, c.brass, 4) +
    box(-27, -30, 10, 60, c.brass, 4) +
    box(72, -15, 28, 30, c.leather) +
    box(82, -17, 7, 34, c.brass, 3) +
    path('M98-11L118-16Q123 0 118 16L98 11Z', c.brass) +
    line('M-144-20H-110M-92-17H-34M-12-14H54', '#fff', 3.5, c.by(0.75, 0.55));
  return (
    oval(408, 376 + long, 108, 15, c.under, 0.85) +
    leg(-1, long - 22) +
    leg(stride - 0.6, long) +
    leg(-stride, long) +
    path('M382 392L388 366H420L426 392Q404 402 382 392Z', c.brass) +
    path('M392 370L396 312H412L416 370Z', c.brass) +
    at(404, 312, tube, { angle: tilt }) +
    oval(404, 312, 13, 13, c.brass) +
    oval(404, 312, 5, 5, c.ground, 0.4)
  );
}

/** Bison grass. He says that he only smells it, but somebody has had a big bite. */
function grass(c) {
  const tuft =
    'M-20 0Q-32-20-54-28Q-38-32-27-25Q-38-48-56-60Q-36-58-23-42Q-28-68-38-86Q-18-74-13-52Q-12-82-6-102Q4-88 5-72A15 15 0 0 0 20-50A15 15 0 0 0 38-34A13 13 0 0 0 52-20Q38-18 20 0Z';
  const veins =
    'M-15-2Q-26-18-40-25M-12-3Q-22-34-42-50M-6-3Q-14-44-28-70M-1-3Q-6-46-5-84M5-3Q8-24 10-46M11-3Q18-18 26-30M16-3Q26-14 36-21';
  return at(
    306,
    366,
    path(tuft, c.blade) +
      line(veins, c.by('#d6f2a0', '#9be0a0'), 2, 0.6) +
      line('M44 27L54 24M52 30L60 32M-44 30L-52 27', c.by('#7cc364', '#4fa66c'), 5) +
      path('M-22-2H26L20 32Q19 36 14 36H-10Q-15 36-16 32Z', c.wine) +
      box(-26, -7, 56, 11, c.wine, 4) +
      line('M-20-4H18', '#fff', 1.8, 0.35),
    { scale: 0.86 }
  );
}

/** A plume that never stops rising: the bends of the ribbon travel up. */
function steam(c, x, y, t, height, width) {
  const steps = range(9).map((i) => i / 8);
  const middle = (u) => width * 1.3 * u * Math.sin(tau * (1.1 * u - 3 * t));
  const wide = (u) => width * (0.2 + 0.75 * u) * Math.sqrt(1 - u ** 2);
  const edge = [
    ...steps.map((u) => [x + middle(u) - wide(u), y - height * u]),
    ...steps.reverse().map((u) => [x + middle(u) + wide(u), y - height * u]),
  ];
  const [first, ...rest] = [...edge, edge[0]].map((p, i) => {
    const next = edge[(i + 1) % edge.length];
    return [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2]].map((q) => q.map(n).join(' '));
  });
  return path(`M${first[1]}` + rest.map((q) => 'Q' + q.join(' ')).join(''), c.steam);
}

/** A small table of books, with tea. */
function tea(c, t) {
  return (
    oval(562, 775, 104, 16, c.under) +
    pile(c, 774, [
      [488, 142, 22, 'wine'],
      [500, 118, 20, 'cream', true],
      [494, 126, 20, 'navy'],
    ]) +
    oval(554, 711, 46, 6, c.cream) +
    line('M582 674Q602 672 598 686Q594 698 574 696', c.by('#f7e6c0', '#c9a97d'), 7) +
    path('M524 664H584C585 690 574 709 554 709C534 709 523 690 524 664Z', c.cream) +
    path('M525 676Q554 684 584 676V685Q554 693 527 685Z', c.green) +
    oval(554, 664, 30, 6, c.cream) +
    oval(554, 665, 26, 4.4, c.by('#c2702f', '#a35a2c')) +
    line('M536 666Q532 684 533 696', '#fff', 1.6, 0.9) +
    box(527, 694, 12, 13, c.gold, 2) +
    steam(c, 546, 661, t, 84, 12) +
    steam(c, 566, 661, t + 0.13, 62, 9)
  );
}

/** The globe wears a bow tie like his own, and a flag stands where the bison live. */
function globe(c) {
  const land =
    'M722 634C728 622 742 616 752 620C764 612 782 616 790 626C800 632 796 642 786 640C778 648 766 642 760 646C750 650 744 640 736 646C728 646 718 642 722 634ZM736 656C750 650 772 652 780 662C790 670 786 680 778 686C776 700 768 716 758 714C750 706 752 694 744 688C730 686 726 666 736 656ZM690 640C700 634 708 644 704 656C700 672 694 668 688 660Z';
  return (
    oval(754, 776, 92, 16, c.under) +
    path(
      'M700 776Q704 758 746 754V728H758V754Q800 758 804 776Q790 766 752 768Q714 766 700 776Z',
      c.oak
    ) +
    `<clipPath id="${c.id('ball')}"><circle cx="752" cy="664" r="62"/></clipPath>` +
    `<g clip-path="url(#${c.id('ball')})">` +
    oval(752, 664, 62, 62, c.sea) +
    path(land, c.by('#f0cd7c', '#c99b56')) +
    line('M694 646Q752 664 812 646M692 684Q752 702 812 684', '#fff', 1.4, 0.22) +
    '</g>' +
    path('M702 640A56 56 0 0 1 736 612Q714 626 708 644Z', '#fff', 0.5) +
    line('M757 632V612', c.ground, 1.8) +
    path('M757 612H772V617H757Z', '#fff') +
    path('M757 617H772V622H757Z', '#d23c40') +
    line('M724 594A74 74 0 0 0 780 733', c.metal, 7) +
    line('M719 600A74 74 0 0 0 764 737', c.edge, 1.8, 0.6) +
    oval(727, 599, 5, 5, c.metal) +
    path('M752 744L728 732Q724 744 728 757ZM752 744L776 732Q780 744 776 757Z', c.wine) +
    box(745, 737, 14, 14, c.wine, 4)
  );
}

// ------------------------------------------------------------ the wide stage
// Here the window in the slope has no end on the left. Its sill lies at 492, and what leans with the
// roof moves to the right above it.
const sill = 492;
const lean = (x, y) => n(x + slope * (sill - y));
const leaned = (art) => `<g transform="matrix(1 0 ${-slope} 1 ${n(sill * slope)} 0)">${art}</g>`;
/** The middle of every bar between two panes, on the sill. */
const bars = [-10, 175, 360];

function wideRoom(c) {
  const panels = range(18).map((i) => `M${-206 + 46 * i} 500V704`);
  const planks = range(15).map((i) => {
    const x = (i - 7) * 108;
    return `M${450 + x} 736L${n(450 + 1.34 * x)} 880`;
  });
  const ring = (rx, ry, width, more) =>
    `<ellipse cx="640" cy="806" rx="${rx}" ry="${ry}" fill="none" stroke="${c.metal}" stroke-width="${width}" ${more}/>`;
  const landed = [
    [376, 0, 0.62],
    [566, 0, 0.62],
    [436, 0.7, 1],
    [626, 0.7, 1],
  ].map(
    ([x, far, near]) =>
      `M${n(x + 210 * far)} ${n(766 + 84 * far)}h176L${n(x + 176 + 210 * near)} ${n(766 + 84 * near)}h-176Z`
  );
  return (
    box(-230, 250, 1360, 490, c.wall) +
    box(600, 250, 530, 456, c.stars, 0, c.by(0.3, 0.22)) +
    box(-230, 490, 834, 250, c.knee) +
    box(602, 500, 6, 206, c.dim, 0, 0.2) +
    line(panels.join(''), c.dim, 2, 0.14) +
    box(-230, 250, 1360, 490, c.corner) +
    box(-230, 706, 1360, 30, c.beam) +
    line('M-230 709H1130', c.edge, 2, 0.25) +
    box(-230, 736, 1360, 140, c.floor) +
    line(planks.join(''), c.ground, 2, 0.22) +
    box(-230, 734, 1360, 7, c.ground, 0, 0.25) +
    oval(640, 806, 440, 50, c.rug) +
    ring(416, 42, 4, 'opacity=".75"') +
    ring(384, 32, 6, 'stroke-dasharray=".1 21" opacity=".6"') +
    path(landed.join(''), c.by('#ff9a68', '#8fa9ff'), c.by(0.46, 0.14)) +
    (c.night ? oval(860, 790, 380, 90, c.pool) + oval(800, 410, 480, 380, c.glow) : '')
  );
}

function wideRays(c) {
  const ray = (x, w) => `M${x} ${sill}H${x + w}L${x + w + 216} 780H${x + 216}Z`;
  return c.night
    ? path([-4, 181].map((x) => ray(x, 173)).join(''), c.ray)
    : path([-189, -4, 181, 366].map((x) => ray(x, 173)).join(''), c.ray, 0.9);
}

/** So much sky that there is room for the moon, and for a cloud that means nothing. */
function wideSky(c, t) {
  if (!c.night)
    return (
      oval(150, 310, 330, 190, c.glow, 0.95) +
      path(
        'M-230 480V430C-150 410-90 440-20 424C80 400 150 440 240 432C340 420 420 452 640 420V480Z',
        '#fff',
        0.35
      ) +
      at(
        300 - 8 * swing(t),
        410,
        path(
          'M-46 14A15 15 0 0 1-40-14A24 24 0 0 1 4-24A19 19 0 0 1 36-10A13 13 0 0 1 42 14Z',
          '#fff'
        ),
        { opacity: 0.6 }
      ) +
      at(480 + 4 * swing(t), 402, cloud(), { scale: 0.76, opacity: 0.94 })
    );
  const milky = range(13).map((i) => {
    const off = ((i * 47) % 64) - 32;
    return `M${392 - 45 * i + off} ${n(300 + 14 * i + 0.8 * off)}v.1`;
  });
  return (
    line('M420 290Q180 350-160 490', '#a99af0', 96, 0.13) +
    line('M420 290Q180 350-160 490', '#cdbbff', 46, 0.15) +
    line(milky.join(''), '#efe9ff', 2.4, 0.75) +
    starry(
      [
        [-190, 366, 2.4],
        [-68, 330, 2.8],
        [128, 340, 2.2],
        [214, 366, 2.8],
      ],
      t
    ) +
    oval(300, 392, 44, 44, '#aab0ff', 0.2) +
    oval(300, 392, 24, 24, '#fff3cf') +
    path('M308 370A24 24 0 0 1 286 411A26 26 0 0 0 308 370Z', '#e6c9a0', 0.7) +
    at(470, 400, bison(t, true), { scale: 0.76 }) +
    falling(t, 262, 370)
  );
}

function wideRoof(c, t) {
  const top = 304;
  const glass = `M-420 ${top}H${lean(545, top)}L${lean(545, 480)} 480H-420Z`;
  const planks = range(22).map((i) => `M${-420 + 48 * i} 250V${sill}`);
  return (
    path(`M-230 250H${lean(604, 250)}L604 ${sill}H-230Z`, c.roof) +
    leaned(line(planks.join(''), c.dim, 2.5, 0.32)) +
    `<clipPath id="${c.id('pane')}"><path d="${glass}"/></clipPath>` +
    `<g clip-path="url(#${c.id('pane')})">` +
    path(glass, c.sky) +
    wideSky(c, t) +
    leaned(
      path(
        `M20 ${top}h60V480h-60ZM100 ${top}h16V480h-16ZM196 ${top}h36V480h-36Z`,
        '#fff',
        c.by(0.2, 0.05)
      )
    ) +
    '</g>' +
    leaned(
      path(`M-420 ${top - 20}H566V${sill}H545V${top}H-420Z`, c.oak) +
        path(`M-420 ${top - 7}H552V${top}H-420Z`, c.dim, 0.35) +
        line(`M-420 ${top - 17}H563`, c.edge, 2.5, 0.75) +
        bars.map((x) => box(x - 6, top, 12, 480 - top, c.oak)).join('') +
        line(bars.map((x) => `M${x - 4} ${top}V480`).join(''), c.edge, 1.8, 0.7) +
        box(566, 240, 40, 252, c.beam) +
        line('M569 240V486', c.grain, 3, 0.7)
    ) +
    path(`M-230 480H552L566 ${sill}H-230Z`, c.oak) +
    box(-230, 490, 842, 28, c.beam, 6) +
    line('M-230 494H606', c.grain, 2.5, 0.8) +
    path('M-230 518H606L592 531H-230Z', c.dim, 0.2)
  );
}

function wideShelf(c) {
  return (
    row(c, 834, 424, [
      [26, 71, 'green'],
      [18, 58, 'gold', 1],
      [28, 75, 'wine', 2],
    ]) +
    moved(bust(c), [609, 236], [946, 424], 0.68) +
    row(c, 982, 424, [[25, 72, 'navy', 1]]) +
    row(c, 1070, 424, [[38, 74, 'cream']]) +
    path('M698 438H1130V456H712Z', c.dim, 0.28) +
    box(690, 424, 440, 17, c.oak, 6) +
    line('M698 428H1130', c.edge, 2, 0.7)
  );
}

/** Whoever leans back here with horns on his head leaves two holes, and the stuffing comes out. */
function chair(c) {
  const arm = (x) =>
    path(
      `M${x - 25} 698A25 25 0 0 1 ${x + 25} 698Q${x + 25} 714 ${x + 18} 726L${x + 16} 786Q${x} 791 ${x - 16} 786L${x - 18} 726Q${x - 25} 714 ${x - 25} 698Z`,
      c.wine
    ) +
    line(
      `M${x - 13} 698A13 13 0 1 1 ${x} 711M${x - 10} 730V780M${x + 10} 730V780`,
      dark,
      2.6,
      0.6
    ) +
    line(`M${x - 15} 686Q${x - 9} 677 ${x + 1} 677`, '#fff', 4.5, 0.4) +
    oval(x, 698, 4.5, 4.5, c.metal);
  const hole = (x, y) =>
    path(`M${x - 13} ${y + 2}l9-7l17 5l-4 12l-15 3Z`, c.ground, 0.75) +
    path(`M${x - 9} ${y + 5}q-9-5-2-12q0-10 10-7q8-7 12 2q10 2 5 10q1 9-8 8q-8 6-17-1Z`, c.cream);
  const dark = c.by('#5c1626', '#260f20');
  const buttons = 'M882 622v.1M920 616v.1M958 622v.1M901 652v.1M939 652v.1';
  return (
    oval(920, 794, 136, 15, c.under) +
    path('M824 780H844L840 802H831ZM996 780H1016L1009 802H1000Z', c.beam) +
    path(
      'M836 706C818 640 822 588 842 566C866 544 974 544 998 566C1018 588 1022 640 1004 706Z',
      c.wine
    ) +
    line(
      'M860 706C846 650 848 604 864 588C884 572 956 572 976 588C992 604 994 650 980 706',
      dark,
      9,
      0.5
    ) +
    path(
      'M860 706C846 650 848 604 864 588C884 572 956 572 976 588C992 604 994 650 980 706Z',
      c.wine
    ) +
    line(
      'M882 622Q872 604 872 588M882 622Q866 634 855 636M882 622Q896 634 901 652Q906 630 920 616Q904 604 900 580M920 616Q934 630 939 652Q944 634 958 622Q968 604 968 588M920 616Q936 604 940 580M958 622Q974 634 985 636M901 652Q888 668 884 692M939 652Q952 668 956 692M901 652Q920 664 939 652',
      dark,
      2.6,
      0.6
    ) +
    line(buttons, c.metal, 7) +
    line('M838 600Q842 580 856 571Q876 560 912 558', '#fff', 4, 0.35) +
    hole(850, 580) +
    hole(990, 582) +
    path('M842 740H998V783Q920 791 842 783Z', c.wine) +
    path('M842 740H998V756H842Z', dark, 0.5) +
    path(
      'M842 722Q842 698 866 696H974Q998 698 998 722Q998 748 980 749Q920 754 860 749Q842 748 842 722Z',
      c.wine
    ) +
    line('M850 716Q848 697 870 696H970Q992 697 990 716', dark, 3, 0.6) +
    line('M874 707Q900 704 936 705', '#fff', 5, 0.3) +
    arm(838) +
    arm(1002)
  );
}

/** Rolled maps of the sky, all drawn by himself. */
function maps(c) {
  const roll = (x, y, long, angle, tone) =>
    at(
      x,
      y,
      box(-9, -long, 18, long, c[tone], 6) +
        oval(0, 3 - long, 8.4, 4.4, c.by('#e7d3a4', '#9c8464')) +
        oval(0, 3 - long, 4, 2, c.dim, 0.5) +
        box(-9, -0.5 * long, 18, 6, c.wine),
      { angle }
    );
  return (
    oval(398, 797, 62, 11, c.under) +
    roll(384, 740, 86, -13, 'cream') +
    roll(414, 740, 78, 12, 'gold') +
    roll(398, 740, 98, 1, 'cream') +
    path('M364 712H432L425 794Q398 800 371 794Z', c.green) +
    path('M362 706H434V717H362Z', c.brass) +
    path(glint(398, 754, 15), c.metal)
  );
}

/** The same ladder, but it goes on through the hatch in the roof. */
function wideLadder(c) {
  const rungs = (dy) =>
    range(8)
      .map((i) => `M1016 ${266 + 66 * i + dy}h46`)
      .join('');
  return (
    path('M1024 240H1030L1034 772H1022ZM1072 240H1078L1088 772H1076Z', c.dim, 0.22) +
    line(rungs(0), c.by('#d19a49', '#8a6040'), 12) +
    line(rungs(-3), c.edge, 2, 0.5) +
    path('M1008 240H1021L1016 772Q1010 777 1003 772Z', c.oak) +
    path('M1058 240H1071L1077 772Q1070 777 1063 772Z', c.oak) +
    line('M1011 240L1006 764M1061 240L1066 764', c.edge, 2, 0.55)
  );
}

function drawWide(t, c) {
  return (
    wideRoom(c) +
    wideRays(c) +
    wideRoof(c, t) +
    wideShelf(c) +
    moved(lamp(c), [560, 398], [786, 424], 0.8) +
    wideLadder(c) +
    moved(grass(c), [306, 397], [-152, 492], 1) +
    moved(telescope(c, 22, 470, 10), [404, 312], [655, 420], 0.7) +
    oval(-158, 799, 68, 11, c.under) +
    pile(c, 800, [
      [-208, 100, 24, 'green'],
      [-198, 84, 20, 'gold', true],
      [-204, 90, 22, 'navy'],
    ]) +
    moved(saturn(c), [536, 186], [-158, 734], 1) +
    maps(c) +
    at(-20, 0, chair(c)) +
    moved(tea(c, t), [562, 774], [738, 802], 0.86) +
    moved(globe(c), [752, 776], [1052, 814], 0.86) +
    (c.night
      ? ''
      : dust(t, [
          [610, 556],
          [690, 330],
          [718, 384],
        ]))
  );
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const c = light(scope, night, wide);
    const open = `<defs>${c.defs}</defs><g stroke-linecap="round" stroke-linejoin="round">`;
    if (wide) return open + drawWide(t, c) + '</g>';
    return (
      open +
      room(c) +
      rays(c) +
      roof(c, t) +
      shelves(c) +
      lamp(c) +
      ladder(c) +
      // A breath of the same sun in front of the books.
      (night ? '' : at(0, 0, rays(c), { opacity: 0.14 })) +
      grass(c) +
      telescope(c) +
      pile(c, 774, [
        [628, 92, 24, 'green'],
        [634, 82, 20, 'gold', true],
        [626, 88, 22, 'navy'],
        [636, 76, 18, 'cream'],
        [630, 80, 20, 'wine', true],
      ]) +
      tea(c, t) +
      globe(c) +
      (night
        ? ''
        : dust(t, [
            [500, 134],
            [470, 282],
            [518, 276],
            [488, 336],
            [576, 286],
            [610, 280],
          ])) +
      '</g>'
    );
  },
};
