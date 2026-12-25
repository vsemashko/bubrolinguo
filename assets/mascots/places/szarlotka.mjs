// The bakery of Szarlotka's grandmother. By day the sun comes in under the striped awning and the oven
// glows. In the evening the oven and the lamp light the room. The wide stage shows the whole shop: her
// grandmother looks down from the wall, and the pie cools on a stool in front of the oven.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const swing = (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift));

// What the dusk leaves of a colour (red, green, blue), and what the fire adds to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.42, 0.22, 0.42];
const bulb = [0.98, 0.78, 0.2];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour in the evening. The light on it is a share of the lamp, or a colour of its own. */
function evening(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const part = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) =>
    Math.max(0, Math.min(255, Math.round(grey + (own ? 1.1 : 1.3) * (v - grey))))
  );
  return '#' + full.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Pens and paints for one frame. Colours are those of the day, and `under` tells what the evening does. */
function brushes(scope, night) {
  const paints = new Map();
  let shapes = 0;
  // In the evening: how much of the lamp falls on the thing that is being painted, or the colour of
  // the light on it. False: it glows.
  let lamp = 0;
  const color = (c) => (night && lamp !== false && c[0] === '#' ? evening(c, lamp) : c);
  const dark = color('#7a3b3f');
  const see = (v, of = '') => (v < 1 ? ` ${of}opacity="${n(v)}"` : '');
  function define(kind, body) {
    if (!paints.has(body)) paints.set(body, [kind, `${scope}-p${paints.size}`]);
    return `url(#${paints.get(body)[1]})`;
  }
  function mix(kind, way, stops) {
    const art = stops.map((stop, i) => {
      const [c, at = i / (stops.length - 1), opacity = 1] = [stop].flat();
      return `<stop offset="${n(at)}" stop-color="${color(c)}"${see(opacity, 'stop-')}/>`;
    });
    return define(kind, ` ${way}>${art.join('')}</${kind}>`);
  }
  const k = {
    night,
    /** Paints a thing in the light that falls on it. */
    under(light, draw) {
      const before = lamp;
      lamp = light;
      const art = draw();
      lamp = before;
      return art;
    },
    down: (...stops) => mix('linearGradient', 'x2=".2" y2="1"', stops),
    across: (...stops) => mix('linearGradient', 'x2="1"', stops),
    glow: (...stops) => mix('radialGradient', 'r=".5"', stops),
    pattern: (w, h, art) =>
      define(
        'pattern',
        ` width="${w}" height="${h}" patternUnits="userSpaceOnUse">${art}</pattern>`
      ),
    defs: () =>
      `<defs>${Array.from(paints, ([body, [kind, id]]) => `<${kind} id="${id}"${body}`).join('')}</defs>`,
    path: (d, fill, opacity = 1) => `<path d="${d}" fill="${color(fill)}"${see(opacity)}/>`,
    line: (d, tone, width, opacity = 1, dash = '') =>
      `<path d="${d}" fill="none" stroke="${color(tone)}" stroke-width="${n(width)}"${dash && ` stroke-linecap="butt" stroke-dasharray="${dash}"`}${see(opacity)}/>`,
    oval: (x, y, rx, ry, fill, opacity = 1) =>
      `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${color(fill)}"${see(opacity)}/>`,
    box: (x, y, w, h, r, fill, opacity = 1) =>
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${color(fill)}"${see(opacity)}/>`,
    at: (x, y, art, angle = 0, sx = 1, sy = sx) =>
      `<g transform="translate(${n(x)} ${n(y)})${n(angle) ? ` rotate(${n(angle)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${n(sx)} ${n(sy)})` : ''}">${art}</g>`,
    clip(d, art) {
      const id = `${scope}-c${shapes++}`;
      return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
    },
    /** A breath of light on the upper left of a thing, a breath of shade on its lower right. */
    volume: () =>
      k.under(false, () =>
        mix('linearGradient', 'x2=".45" y2="1"', [
          ['#ffffff', 0, night ? 0.16 : 0.34],
          ['#ffffff', 0.42, 0],
          [night ? '#3a0f3a' : '#8a3a1c', 0.5, 0],
          [night ? '#3a0f3a' : '#8a3a1c', 1, night ? 0.4 : 0.24],
        ])
      ),
    /** Light that falls from a point, only inside an outline. */
    cone: (d, x, y, r, ...stops) =>
      k.under(false, () =>
        k.path(
          d,
          mix(
            'radialGradient',
            `gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"`,
            stops
          )
        )
      ),
    /** A chubby thing: its shade lies along the edge that is turned away from the light. */
    solid(d, fill, shade, x = 6, y = 6, art = '') {
      const id = `${scope}-s${shapes++}`;
      const copy = (tone, more = '') => `<use href="#${id}" fill="${color(tone)}"${more}/>`;
      return (
        `<clipPath id="${id}c"><path id="${id}" d="${d}"/></clipPath><g clip-path="url(#${id}c)">` +
        copy(shade) +
        copy(fill, ` x="${n(-x)}" y="${n(-y)}"`) +
        art +
        copy(k.volume()) +
        '</g>'
      );
    },
    /** The same thing in many places. What has no paint of its own takes the tone of the place. */
    stamp(art, places) {
      const id = `${scope}-s${shapes++}`;
      const one = ([x, y, angle, size, tone = dark]) =>
        `<use href="#${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" fill="${color(tone)}"/>`;
      return `<defs><g id="${id}">${art}</g></defs>` + places.map(one).join('');
    },
    /** Light in the air, bright in the middle and gone at the edge. Stops: colour, opacity, place. */
    halo(x, y, rx, ry, ...stops) {
      const fade = [...stops, [stops.at(-1)[0], 0, 1]];
      const paint = () => k.glow(...fade.map(([c, opacity, at = 0]) => [c, at, opacity]));
      return k.under(false, () => k.oval(x, y, rx, ry, paint()));
    },
    shadow: (x, y, rx, ry, strength = 0.42) =>
      k.halo(x, y, rx, ry, [dark, strength], [dark, 0.6 * strength, 0.6]),
  };
  return k;
}

// The big surfaces have evening colours of their own: raspberry and plum, never grey.
const walls = ({ night }) =>
  night
    ? [
        ['#6a2a58', '#9a4562'],
        '#b2566a',
        ['#944264', '#642b57'],
        '#4f1f4c',
        '#c06f86',
        ['#cf8584', '#8f4a66'],
        ['#a55f74', '#6b3557'],
        ['#824257', '#4b2243'],
        '#a9606a',
        '#2c0f33',
      ]
    : [
        ['#ffd985', '#fff0c4'],
        '#f0bf62',
        ['#fbccc6', '#ee9fa1'],
        '#d9828a',
        '#fff0ea',
        ['#fffcf4', '#f3dcb4'],
        ['#fff8e8', '#eecfa6'],
        ['#e59f7a', '#c5714f'],
        '#f4c8aa',
        '#7d3f35',
      ];
const apples =
  'M22 22C16 16 8 20 9 29C10 38 17 41 22 38C27 41 34 38 35 29C36 20 28 16 22 22ZM22 20Q22 13 29 11Q29 18 22 20ZM64 66C58 60 50 64 51 73C52 82 59 85 64 82C69 85 76 82 77 73C78 64 70 60 64 66ZM64 64Q64 57 71 55Q71 62 64 64Z';

/** Wallpaper above, glazed tiles below, terracotta in front. */
function room(k) {
  const { path, box, line, down } = k;
  const [paper, print, tiles, joint, glaze, trim, base, floor, grout, seam] = walls(k);
  const joints = (x, y) =>
    range(18)
      .map((i) => `M${x + 52 * i} 470V674`)
      .join('') +
    range(4)
      .map((i) => `M0 ${y + 51 * i}H900`)
      .join('');
  const floorX = (c, y) => n(450 + (c * (y - 420)) / 280);
  const planks = range(23).map(
    (i) => `M${floorX(78 * (i - 11), 700)} 700L${floorX(78 * (i - 11), 900)} 900`
  );
  return k.under(
    false,
    () =>
      box(0, 0, 900, 440, 0, down(...paper)) +
      box(0, 0, 900, 420, 0, k.pattern(84, 88, path(apples, print)), 0.4) +
      box(0, 430, 900, 260, 0, down(...tiles)) +
      line(joints(20, 521), joint, 2.5, 0.42) +
      line(joints(22, 523), glaze, 1.5, k.night ? 0.3 : 0.6) +
      box(0, 418, 900, 20, 0, down(...trim)) +
      box(0, 438, 900, 9, 0, seam, 0.24) +
      box(0, 672, 900, 30, 0, down(...base)) +
      path('M0 700H900V900H0Z', down(...floor)) +
      line(planks.join('') + 'M0 728H900M0 762H900M0 806H900M0 862H900', grout, 2.5, 0.42) +
      box(0, 700, 900, 11, 0, seam, 0.28)
  );
}

const houses = ({ night }) =>
  night
    ? {
        mint: '#3f5794',
        peach: '#6a4a92',
        gold: '#544a90',
        sky: '#3f4a8e',
        roof: '#2a2d6b',
        trim: '#7f7cc4',
        pane: '#252a64',
        ground: '#565299',
        leaf: '#2f4d7c',
      }
    : {
        mint: '#a3cfbb',
        peach: '#f0a587',
        gold: '#f4cf7d',
        sky: '#97bfd6',
        roof: '#c9755c',
        trim: '#fff3dc',
        pane: '#6f8f9c',
        ground: '#f6e2bf',
        leaf: '#86b872',
      };

/** The market square on the other side of the window, and the awning that keeps the sun off the cakes. */
function square(k) {
  const { path, box, down, night, oval, halo, line } = k;
  const tones = houses(k);
  const rows = (xs, ys) => xs.flatMap((x) => ys.map((y) => [x, y]));
  const panes = [
    ...rows([379, 399], [276, 304, 332]),
    ...rows([431, 451], [262, 290, 318]),
    ...rows([484, 506], [284, 312]),
    ...rows([541, 565], [268, 296, 324]),
  ];
  const all = (draw, tone, list = panes) => path(list.map(([x, y]) => draw(x, y)).join(''), tone);
  return (
    box(
      370,
      130,
      220,
      272,
      0,
      night ? down('#161f5c', '#3c3f92', '#a77bb8') : down('#8fcfeb', '#cfeaea', '#fff0c8')
    ) +
    path('M368 390V262L394 236L420 262V390Z', tones.mint) +
    path('M420 390V248H428V236H436V226H454V236H462V248H470V390Z', tones.peach) +
    path('M470 390V270H526V390Z', tones.gold) +
    path('M464 272L480 238H516L532 272Z', tones.roof) +
    path(
      'M526 390V256Q536 254 540 242Q546 226 559 226Q572 226 578 242Q582 254 592 256V390Z',
      tones.sky
    ) +
    all((x, y) => `M${x - 2} ${y - 2}h14v19h-14Z`, tones.trim) +
    all((x, y) => `M${x} ${y}h10v15h-10Z`, tones.pane) +
    (night
      ? all(
          (x, y) => `M${x} ${y}h10v15h-10Z`,
          '#ffd98a',
          [1, 4, 6, 8, 10, 11, 12, 13, 15].map((i) => panes[i])
        ) + line('M388 226v.1M416 218v.1M500 222v.1M532 236v.1M576 220v.1', '#fff6dc', 2.6)
      : '') +
    path(
      'M480 390V360a9 9 0 0 1 18 0V390ZM504 390V360a9 9 0 0 1 18 0V390ZM432 390V364a7 7 0 0 1 14 0V390Z',
      tones.pane,
      0.8
    ) +
    box(370, 386, 220, 16, 0, tones.ground) +
    line('M396 390V362', tones.roof, 5) +
    path(
      'M396 372C374 374 368 354 380 346C378 330 400 324 408 336C424 336 426 356 414 362C412 370 404 374 396 372Z',
      tones.leaf
    ) +
    (night
      ? line('M424 390V346', '#272b62', 4) +
        halo(424, 340, 34, 34, ['#ffe2a0', 0.75]) +
        oval(424, 340, 6, 7.5, '#fff0c4')
      : '')
  );
}

function awning(k, t) {
  const { path, under, line } = k;
  const edges = range(9).map((i) => {
    const [near, far] = [362 + 29.5 * i, 384 + 24 * i];
    return { near, far, low: far + 2.6 * swing(t, 2, -0.13 * i) };
  });
  return under(
    '#e8a894',
    () =>
      range(8)
        .map((i) => {
          const [a, b] = [edges[i], edges[i + 1]];
          const low = (e) => `${n(e.low)} 212`;
          return (
            path(`M${a.near} 130H${b.near}L${b.far} 190H${a.far}Z`, i % 2 ? '#fff6e0' : '#ff9d97') +
            path(
              `M${a.far} 190H${b.far}L${low(b)}A12 12 0 0 1 ${low(a)}Z`,
              i % 2 ? '#ffeccb' : '#f07f80'
            )
          );
        })
        .join('') + line('M384 190H576', '#d9666c', 2.5, 0.6)
  );
}

/** What one sees through the pane. The light of the room does not reach it, so it is painted later. */
function outside(k, t) {
  const { path, line, clip, under, night } = k;
  return under(
    false,
    () =>
      clip(
        'M374 144Q374 138 380 138H580Q586 138 586 144V400H374Z',
        square(k) +
          awning(k, t) +
          path(
            'M470 138H512L402 400H374V368ZM586 214L508 400H484L586 157Z',
            night ? '#ffcf85' : '#ffffff',
            night ? 0.08 : 0.17
          )
      ) + line('M376 400V144Q376 140 380 140H584', night ? '#6b3a68' : '#cfa58f', 3, 0.7)
  );
}

// By day the sun lights the left side of the thick wall, in the evening the lamp lights the right.
const frames = ({ night, across }) =>
  night
    ? [
        across('#f2a88f', '#bd6880', '#85456f'),
        '#5a2a5c',
        '#8c4663',
        '#5f2c57',
        '#d07f7c',
        across('#f4bda2', '#a9709a'),
        '#7d4470',
      ]
    : [
        across('#fbb7ae', '#f4a49e'),
        '#d98482',
        '#cf9280',
        '#fff0c8',
        '#b9786c',
        '#fffaf0',
        '#ecd0a6',
      ];

function windowed(k) {
  const { path, box, solid, under, night } = k;
  const [frame, edge, above, left, right, sash, sill] = under(false, () => frames(k));
  return under(
    false,
    () =>
      box(318, 102, 326, 334, 30, night ? '#3a1440' : '#c07a4a', night ? 0.3 : 0.2) +
      solid('M354 96H606Q632 96 632 122V424H328V122Q328 96 354 96Z', frame, edge, 5, 0) +
      path('M342 424V128Q342 110 360 110H600Q618 110 618 128V424Z', above) +
      path('M342 424V128Q342 117 348 113L364 128V412Z', left) +
      path('M618 424V128Q618 117 612 113L596 128V412Z', right) +
      box(362, 126, 236, 290, 8, sash) +
      box(324, 428, 312, 12, 6, night ? '#3a1440' : '#a55c50', 0.4) +
      solid(
        'M324 402H636Q644 402 644 410V420Q644 428 636 428H324Q316 428 316 420V410Q316 402 324 402Z',
        sash,
        sill,
        0,
        8
      )
  );
}

/** A plume that never stops rising: the bends of the ribbon travel up. */
function steam(k, x, y, t, height, width) {
  const { path, down } = k;
  const steps = range(9).map((i) => i / 8);
  const middle = (u) => width * 1.3 * u * Math.sin(tau * (1.1 * u - 2 * t));
  const wide = (u) => width * (0.2 + 0.75 * u) * Math.sqrt(1 - u ** 2);
  const edge = [
    ...steps.map((u) => [x + middle(u) - wide(u), y - height * u]),
    ...steps.reverse().map((u) => [x + middle(u) + wide(u), y - height * u]),
  ];
  const [first, ...rest] = [...edge, edge[0]].map((p, i) => {
    const next = edge[(i + 1) % edge.length];
    return [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2]].map((q) => q.map(n).join(' '));
  });
  return k.under(false, () =>
    path(
      `M${first[1]}` + rest.map((q) => 'Q' + q.join(' ')).join(''),
      down(['#ffffff', 0, 0], ['#ffffff', 0.4, 0.62], ['#ffffff', 0.8, 0.85], ['#ffffff', 1, 0.5])
    )
  );
}

/** What she is named after. */
function pie(k) {
  const { path, line, solid, down, at } = k;
  const strips =
    'M-60-32Q-48-60-18-78M-38-32Q-24-62 14-79M-14-32Q4-62 42-70M12-32Q30-54 60-50M38-32Q50-40 66-38';
  const lattice = (...pen) =>
    [1, -1].map((side) => at(0, 0, line(strips, ...pen), 0, side, 1)).join('');
  const crust = (low) => `M-76-28${'a8.45 10 0 0 1 16.9 0'.repeat(9)}V${low}H-76Z`;
  return (
    solid('M-64-26H64L51-3Q50 0 46 0H-46Q-50 0-51-3Z', '#f0908c', '#c9666a', 8, 0) +
    line('M-44-18L-37-4M-22-18L-18-4M0-18V-4M22-18L18-4M44-18L37-4', '#c9666a', 3.5, 0.5) +
    solid(
      'M-66-26C-62-62-36-81 0-81C36-81 62-62 66-26Z',
      '#cf7428',
      '#a8561f',
      5,
      0,
      lattice('#a8561f', 11, 0.8) + lattice('#f7c871', 8)
    ) +
    path(crust(-21), '#c97f33') +
    path(crust(-25), down('#ffd98c', '#eba94f')) +
    line('M-70-33q3-3 6-3M-19-33q3-3 6-3M32-33q3-3 6-3', '#fff3cf', 3, 0.8) +
    line('M-40-66Q-28-74-12-75', '#fff3cf', 4, 0.75)
  );
}

// The lamp hangs on the right of the shelf, so it is brighter there.
const woods = ({ night, across, down }) =>
  night
    ? [
        across('#a65a4c', '#ec9f6c'),
        '#743743',
        across('#c0745a', '#ffbd84'),
        '#8f4a44',
        across('#83405c', '#e08e6c'),
        '#4a1c44',
        across('#d79a94', '#ffe3bd'),
      ]
    : [
        '#e8ad6a',
        '#b9773a',
        '#f7ca90',
        '#c78746',
        down('#e59893', '#f7c9c0'),
        '#a5504c',
        '#fffaf0',
      ];

const loaf = ({ solid, line }) =>
  solid(
    'M-44-2C-52-22-38-46 0-47C38-46 52-22 44-2Q42 0 38 0H-38Q-42 0-44-2Z',
    '#dd9850',
    '#a9632b',
    5,
    5
  ) + line('M-24-34Q-14-22-16-10M-2-40Q8-28 5-12M20-37Q30-26 25-12', '#ffe3ad', 6);

const braid = ({ stamp, line }) =>
  stamp(
    '<path d="M-21 6C-26-10-12-24 6-24C20-24 26-12 18-4C8 6-8 16-21 6Z"/>' +
      line('M-12-4Q-6-15 6-17', '#ffe0a0', 4, 0.8),
    [
      [150, 256, 0, 0.95, '#c97a34'],
      [220, 258, 24, 0.9, '#c97a34'],
      [164, 254, 0, 1.08, '#e39a48'],
      [184, 252, 0, 1.18, '#dd9240'],
      [205, 254, 6, 1.08, '#e39a48'],
    ]
  );

const babka = ({ solid, line, path }) =>
  solid('M-29 0C-34-20-28-46-12-52H12C28-46 34-20 29 0Z', '#c9793f', '#965026', 5, 0) +
  line('M-15-6Q-18-26-10-40M0-6V-42M15-6Q18-26 10-40', '#965026', 3, 0.5) +
  path(
    'M-20-38C-20-54-8-56 0-56C8-56 20-54 20-38C20-30 13-30 12-37C10-30 3-26 0-35C-3-26-11-28-12-36C-14-29-20-30-20-38Z',
    '#fff6ea'
  );

/** Bread, and what is dear to her. */
function shelves(k) {
  const { box, line, path, solid, at, under, night } = k;
  const [wood, edge, board, low, back, dark, lace] = under(false, () => woods(k));
  return under(
    false,
    () =>
      path(
        'M50 192H308V426H62Q50 426 50 412Z',
        night ? '#3a1440' : '#c07a4a',
        night ? 0.35 : 0.26
      ) +
      solid('M40 192Q40 176 56 176H284Q300 176 300 192V412H40Z', wood, edge, 6, 0) +
      box(54, 190, 232, 210, 4, back) +
      box(54, 190, 232, 15, 4, dark, 0.28) +
      box(54, 190, 9, 210, 4, dark, 0.2) +
      under('#cf9680', () => at(96, 268, loaf(k))) +
      under('#e8ae8a', () => braid(k)) +
      under('#ffd2a6', () => at(254, 268, babka(k), 0, 0.9)) +
      box(54, 268, 232, 12, 0, board) +
      box(54, 290, 232, 12, 0, dark, 0.2) +
      path(`M44 280${'a10.5 11 0 0 0 21 0'.repeat(12)}Z`, lace) +
      line(`M54.5 284v.1${'m21 0v.1'.repeat(11)}`, night ? '#a65a6c' : '#e79f98', 4) +
      under('#dcaa98', () => at(121, 398, granny(k), 0, 0.96)) +
      under('#f2c4a6', () => at(231, 398, dome(k), 0, 0.98)) +
      solid(
        'M32 398H308Q312 398 312 402V408Q312 412 308 412H32Q28 412 28 408V402Q28 398 32 398Z',
        board,
        low,
        0,
        5
      )
  );
}

/** Grandmother sees everything. Now, for example, she sees what lies under the glass. */
function granny(k) {
  const { box, path, line, oval, solid, clip, down } = k;
  return (
    solid(
      'M-34-94H34Q42-94 42-86V-6Q42 0 34 0H-34Q-42 0-42-6V-86Q-42-94-34-94Z',
      '#eab95c',
      '#b9812f',
      4,
      4
    ) +
    clip(
      'M-32-84H32V-9H-32Z',
      box(-32, -84, 64, 76, 4, down('#cfe8dc', '#a3cfc0')) +
        path('M-30 0C-30-16-16-22 0-22C16-22 30-16 30 0Z', '#8d6aa8') +
        path(
          'M-20-52C-32-44-33-22-25-14C-17-14-16-30-16-42ZM20-52C32-44 33-22 25-14C17-14 16-30 16-42Z',
          '#8f6a50'
        ) +
        path(
          'M-25-46C-28-76-12-80 0-80C12-80 28-76 25-46C23-30 12-20 0-17C-12-20-23-30-25-46Z',
          '#e2605f'
        ) +
        path(
          'M-18-46C-18-62-10-67 0-67C10-67 18-62 18-46C18-32 10-24 0-24C-10-24-18-32-18-46Z',
          '#b08a6c'
        ) +
        path(
          'M-4-67C-7-52-13-44-12-36C-10-27-5-24 0-24C5-24 10-27 12-36C13-44 7-52 4-67Z',
          '#fff1d8'
        ) +
        line('M-20-66v.1M-10-75v.1M8-76v.1M20-64v.1M-22-52v.1M23-50v.1', '#fff1d8', 3.5)
    ) +
    path('M0-19L-13-25Q-15-14-12-11ZM0-19L13-25Q15-14 12-11Z', '#c9484c') +
    oval(-8, -48, 7.5, 7.5, '#ffffff', 0.7) +
    oval(8, -48, 7.5, 7.5, '#ffffff', 0.7) +
    oval(-4.5, -47.5, 3, 3.6, '#3a2320') +
    oval(11.5, -47.5, 3, 3.6, '#3a2320') +
    line(
      'M-15.5-48a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0-15 0M.5-48a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0-15 0',
      '#7a4a3a',
      2
    ) +
    line('M-14-58Q-8-60-3-57M4-61Q9-65 14-61', '#6d4a38', 2.8) +
    path('M-5-37Q0-40 5-37Q3-32 0-32Q-3-32-5-37Z', '#3a2320') +
    line('M-4-28Q0-30 5-28', '#7a4a3a', 2)
  );
}

/** Her best piece. It is not for sale. */
function dome(k) {
  const { path, line, oval, solid, clip, under, night } = k;
  const ball = 'M0-68A24 24 0 1 1-.1-68Z';
  return (
    solid('M-16 0H16Q12-6 9-14H-9Q-12-6-16 0Z', '#fff6ea', '#e6bfa6', 4, 0) +
    oval(0, -15, 52, 7.5, '#e6bfa6') +
    oval(0, -17, 52, 7.5, '#fffaf0') +
    path(`M-36-18${'a4.5 5 0 0 0 9 0'.repeat(8)}A36 5 0 0 0-36-18Z`, '#f6b8b2') +
    under(
      false,
      () =>
        solid(ball, night ? '#37b3a4' : '#4fd8ca', night ? '#1b6a80' : '#1799ae', 6, 6) +
        clip(
          ball,
          line('M-26-58C-10-54-6-34-18-18M26-62C10-58 8-38 22-24', night ? '#efe3a4' : '#fffec7', 4)
        )
    ) +
    oval(-8, -58, 6, 3.5, '#ffffff', 0.6) +
    path('M-44-18V-52C-44-92 44-92 44-52V-18Z', '#ffffff', 0.24) +
    line('M-44-18V-52C-44-92 44-92 44-52V-18', '#ffffff', 2.5, 0.75) +
    line('M-35-30V-52Q-34-68-22-74', '#ffffff', 5, 0.75) +
    line('M34-28V-40', '#ffffff', 4, 0.5) +
    oval(0, -86, 6, 6, '#f0b35c')
  );
}

const pan = ({ line, solid, oval, under, night }, r) =>
  line(`M0 0V${n(-2.55 * r)}`, '#8a4a34', 0.24 * r) +
  line(`M0 0V${n(-1.2 * r)}`, '#c9683c', 0.34 * r) +
  solid(`M0 ${-r}A${r} ${r} 0 1 1-.1 ${-r}Z`, '#d9774a', '#a34a2c', 0.12 * r, 0.14 * r) +
  oval(-0.03 * r, -0.03 * r, 0.76 * r, 0.76 * r, '#ec9a68') +
  line(
    `M${n(-0.52 * r)} ${n(0.06 * r)}A${n(0.52 * r)} ${n(0.52 * r)} 0 0 1 ${n(-0.08 * r)} ${n(-0.52 * r)}`,
    '#ffd9b0',
    0.13 * r,
    0.9
  ) +
  (night
    ? under(false, () =>
        line(
          `M${n(-0.86 * r)} ${n(0.4 * r)}A${n(0.95 * r)} ${n(0.95 * r)} 0 0 0 ${n(0.5 * r)} ${n(0.81 * r)}`,
          '#ff9d4f',
          0.08 * r,
          0.85
        )
      )
    : '');

function chimney(k) {
  const { path, line, across, at, stamp, under, night } = k;
  const hood = under(false, () =>
    night ? across('#cf817a', '#9a5570', '#673663') : across('#fff4e0', '#fbe4c4', '#e8bd92')
  );
  return (
    under(
      false,
      () =>
        path('M790 0H826L862 432H826Z', night ? '#3c1a45' : '#c07a4a', night ? 0.75 : 0.42) +
        path('M668 0H804L834 432H638Z', hood) +
        k.halo(690, 350, 90, 60, [night ? '#5a2450' : '#a5603c', 0.3]) +
        k.halo(766, 326, 74, 48, [night ? '#5a2450' : '#a5603c', 0.3])
    ) +
    under('#cf8c8c', () =>
      stamp('<rect x="-17" y="-8" width="34" height="16" rx="4"/>', [
        [712, 84, 0, 1, '#eba287'],
        [751, 84, 0, 1, '#e2937a'],
        [732, 104, 0, 1, '#e79a80'],
        [797, 396, 0, 0.9, '#eba287'],
        [778, 414, 0, 0.9, '#e2937a'],
      ])
    ) +
    under(
      '#b98078',
      () =>
        line('M650 208H834', '#7a4a3a', 7) +
        line('M650 206H834', '#b87c62', 2.5) +
        line('M696 210V224M777 210V232M828 210V236', '#5c372c', 3.5)
    ) +
    under(
      '#dca596',
      () => at(700, 338, pan(k, 45), -2) + at(776, 318, pan(k, 34), 1) + at(826, 296, pan(k, 24), 2)
    )
  );
}

function oven(k, t) {
  const { path, line, across, solid, stamp, under, halo, down, clip, night, shadow } = k;
  const mouth = 'M671 738V666A64 64 0 0 1 799 666V738Z';
  const flame = (x, w, h, shift, tone) => {
    const lean = 0.16 * h * swing(t, 5, shift);
    const high = h * (1 + 0.08 * swing(t, 7, shift));
    const at = (u, v) => n(x + u * w + v * lean) + ' ' + n(738 - v * high);
    return path(
      `M${at(-1, 0)}C${at(-1.3, 0.4)} ${at(-0.1, 0.5)} ${at(-0.1, 1)}C${at(0.5, 0.8)} ${at(1.3, 0.45)} ${at(1, 0)}Z`,
      tone
    );
  };
  const arch = range(9).map((i) => {
    const turn = 180 + 22.5 * i;
    const [x, y] = [
      735 + 79 * Math.cos((turn / 180) * Math.PI),
      664 + 79 * Math.sin((turn / 180) * Math.PI),
    ];
    return [n(x), n(y), turn + 90, 1, ['#e58a6a', '#d67858', '#ee9d7d'][i % 3]];
  });
  const feet = [656, 814].flatMap((x, i) =>
    [692, 718].map((y, j) => [x, y, 0, 1, ['#d67858', '#ee9d7d', '#e58a6a'][(i + j) % 3]])
  );
  return (
    shadow(736, 750, 160, 16, 0.5) +
    under(false, () =>
      solid(
        'M632 456H838Q856 456 856 474V742H614V474Q614 456 632 456Z',
        night ? across('#b86a6e', '#c06c5e', '#8c4254') : across('#fff0d8', '#f8dcb8', '#e6b78c'),
        night ? '#5c2448' : '#cf9a70',
        7,
        0
      )
    ) +
    halo(
      735,
      676,
      118,
      104,
      ['#ff9a4a', night ? 0.75 : 0.5],
      ['#ff9a4a', night ? 0.4 : 0.22, 0.55]
    ) +
    under(false, () =>
      clip(
        mouth,
        path(mouth, down('#5e1d22', '#a83a26', '#e8702c')) +
          halo(735, 742, 92, 74, ['#ffe38a', 0.95], ['#ffa03c', 0.6, 0.5]) +
          flame(706, 22, 66, 0, '#f58a2e') +
          flame(764, 23, 72, 0.35, '#f58a2e') +
          flame(736, 28, 92, 0.6, '#fb9d35') +
          flame(716, 14, 42, 0.2, '#ffcf5c') +
          flame(757, 14, 46, 0.75, '#ffcf5c') +
          flame(736, 16, 60, 0.45, '#ffe08a') +
          line('M690 734L776 722M700 720L782 736', '#6e2a1e', 13) +
          line('M690 731L776 719', '#c9562e', 3, 0.7)
      )
    ) +
    under('#ffb48e', () =>
      stamp(
        '<rect x="-13" y="-12" width="26" height="24" rx="6"/>' +
          '<path d="M-13 4V6Q-13 12-7 12H7Q13 12 13 6V4Q13 8 7 8H-7Q-13 8-13 4Z" fill="#7a1f2c" fill-opacity=".24"/>' +
          '<path d="M-7-8H5" stroke="#fff" stroke-opacity=".38" stroke-width="2.6"/>',
        [...arch, ...feet]
      )
    ) +
    under('#f2b08e', () =>
      solid(
        'M608 732H862Q868 732 868 738V750Q868 756 862 756H608Q602 756 602 750V738Q602 732 608 732Z',
        '#f3dcc0',
        '#cfa98a',
        0,
        8
      )
    ) +
    path('M622 458H848V470H622Z', '#a55c50', 0.22) +
    under(
      '#d0907a',
      () =>
        solid(
          'M612 428H862Q872 428 872 438V450Q872 460 862 460H612Q602 460 602 450V438Q602 428 612 428Z',
          '#d68f50',
          '#a5632f',
          0,
          9
        ) + line('M622 437H700M716 442H792M806 436H850', '#a5632f', 2.5, 0.45)
    )
  );
}

function lamp(k) {
  const { line, oval, solid, under, night, at } = k;
  const art =
    line('M0-240V0', '#8a5a4a', 4) +
    under('#ffb9a4', () =>
      solid(
        'M-12 8Q-12-4 0-4Q12-4 12 8C32 12 44 30 48 52H-48C-44 30-32 12-12 8Z',
        '#ee8583',
        '#c4585f',
        7,
        0
      )
    ) +
    line('M-26 22Q-36 32-39 42', '#ffd9d2', 4, 0.7) +
    under(
      false,
      () =>
        oval(0, 52, 48, 7, night ? '#fff2c0' : '#fbe3cf') +
        oval(0, 55, 12, night ? 11 : 9, '#fffaf0')
    );
  return at(326, 182, art);
}

const apple =
  '<path d="M0-15C-9-22-22-16-21-1C-20 14-8 21 0 16C8 21 20 14 21-1C22-16 9-22 0-15Z"/>' +
  '<path d="M13-15C22-14 22 2 17 9C10 19 3 18 0 16C-8 21-15 14-18 8C-6 14 14 10 13-15Z" fill="#7a1f2c" fill-opacity=".22"/>' +
  '<path d="M-14-3Q-14-10-8-12" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>' +
  '<path d="M0-13Q0-18 2-20" fill="none" stroke="#6d3a24" stroke-width="3.5" stroke-linecap="round"/>';
const leaf = '<path d="M0 0C2-9 12-12 20-9C17-1 8 4 0 0Z"/>';
const paw =
  '<path d="M0-3C6-3 9 1 8 4C6 7-6 7-8 4C-9 1-6-3 0-3ZM-9-4a3 2.2 0 1 1 .1 0ZM-3.5-7a3 2.2 0 1 1 .1 0ZM3.5-7a3 2.2 0 1 1 .1 0ZM9-4a3 2.2 0 1 1 .1 0Z"/>';

const sack = ({ path, line, solid, shadow, under }) =>
  shadow(374, 772, 62, 11) +
  under(
    '#dfac9c',
    () =>
      solid(
        'M342 772C326 736 332 698 350 674C340 664 342 652 354 652Q376 646 398 652C410 652 412 664 402 674C420 698 426 736 410 772Q376 780 342 772Z',
        '#f8e6c6',
        '#d3b083',
        8,
        2
      ) +
      path('M352 660C356 636 396 636 400 660Q376 670 352 660Z', '#ffffff') +
      line('M351 663Q376 673 401 663', '#e6cba0', 6) +
      line('M354 678Q376 686 398 678', '#c98a5a', 3, 0.7) +
      path(
        'M376 744C362 734 356 726 358 717C361 709 371 708 376 716C381 708 391 709 394 717C396 726 390 734 376 744Z',
        '#ec8683'
      )
  );

/** One more may lie somewhere else: it is cheaper to draw all of them together. */
function basket(k, more = []) {
  const { line, solid, stamp, shadow, under, box } = k;
  const withe = (x, y) =>
    box(x, y, 28, 12, 6, '#dfa35c') + box(x + 5, y + 2, 17, 3.5, 1.7, '#f9d59c', 0.8);
  const weave = () => k.pattern(30, 27, withe(1, 1) + withe(-14, 14.5) + withe(16, 14.5));
  return (
    shadow(500, 788, 116, 14) +
    under(
      '#e4a888',
      () =>
        stamp(apple, [
          [436, 694, -14, 1, '#e2574a'],
          [566, 696, 16, 1, '#c9403f'],
          [468, 682, 8, 1.05, '#f08a5a'],
          [536, 682, -8, 1.05, '#e2574a'],
          [502, 670, 4, 1.1, '#d94a45'],
        ]) +
        stamp(leaf, [
          [503, 652, -8, 1, '#7fae5e'],
          [434, 676, -30, 0.9, '#6d9c52'],
        ]) +
        stamp(apple, [
          [450, 706, 10, 1.05, '#c9403f'],
          [488, 702, -10, 1.1, '#f2b25a'],
          [526, 704, 12, 1.1, '#e2574a'],
          [560, 712, -6, 1.02, '#f08a5a'],
          ...more,
        ]) +
        solid(
          'M406 710H594L576 780Q574 788 566 788H434Q426 788 424 780Z',
          '#a5632f',
          '#7d4522',
          9,
          0,
          box(400, 712, 200, 80, 0, weave())
        ) +
        solid(
          'M404 702H596Q604 702 604 709Q604 717 596 717H404Q396 717 396 709Q396 702 404 702Z',
          '#efb876',
          '#b87439',
          4,
          5
        ) +
        line('M414 707H480', '#ffe3b8', 3, 0.8)
    )
  );
}

function floorThings(k) {
  const { stamp, shadow, under } = k;
  return (
    // Somebody with four paws helped with the flour.
    under('#c391a0', () =>
      stamp(paw, [
        [350, 788, 104, 1.1, '#fff6ea'],
        [386, 786, 118, 1.15, '#fff6ea'],
        [412, 806, 112, 1.2, '#fff6ea'],
        [450, 806, 122, 1.25, '#fff6ea'],
        [478, 830, 116, 1.3, '#fff6ea'],
      ])
    ) +
    sack(k) +
    basket(k) +
    shadow(640, 784, 26, 6) +
    under('#ffb698', () => stamp(apple, [[638, 768, 24, 0.95, '#e2574a']]))
  );
}

// ------------------------------------------------------------ the wide stage
function wideRoom(k) {
  const { path, box, line, down, night } = k;
  const [, print, tiles, joint, glaze, trim, base, floor, grout, seam] = walls(k);
  const tile = () =>
    k.pattern(
      52,
      50,
      line('M12 0V50M0 26H52', joint, 2.5, 0.42) +
        line('M14 0V50M0 28H52', glaze, 1.5, night ? 0.3 : 0.6)
    );
  const floorX = (c, y) => n(450 + (c * (y - 420)) / 280);
  const planks = range(19).map(
    (i) => `M${floorX(82 * (i - 9), 700)} 700L${floorX(82 * (i - 9), 870)} 870`
  );
  return k.under(
    false,
    () =>
      // A deeper yellow than on the square: here her white head stands in front of it.
      box(
        -230,
        250,
        1360,
        290,
        0,
        night ? down('#5c2352', '#8f3f5e') : down('#fdc96c', '#ffdf98')
      ) +
      box(-230, 250, 1360, 276, 0, k.pattern(84, 88, path(apples, print)), 0.4) +
      box(-230, 536, 1360, 140, 0, down(...tiles)) +
      box(-230, 540, 1360, 136, 0, tile()) +
      box(-230, 524, 1360, 20, 0, down(...trim)) +
      box(-230, 544, 1360, 8, 0, seam, 0.24) +
      box(-230, 672, 1360, 30, 0, down(...base)) +
      path('M-230 700H1130V880H-230Z', down(...floor)) +
      line(planks.join('') + 'M-230 728H1130M-230 762H1130M-230 806H1130', grout, 2.5, 0.42) +
      box(-230, 700, 1360, 11, 0, seam, 0.28)
  );
}

/** More of the same square, with the town hall in the middle. */
function street(k) {
  const { path, box, down, night, oval, halo, line } = k;
  const tones = houses(k);
  const panes = [
    [387, 460],
    [368, 480],
    [432, 452],
    [457, 468],
    [485, 468],
    [540, 484],
    [596, 480],
    [622, 460],
    // The rest of them go to bed early.
    [368, 460],
    [387, 480],
    [413, 452],
    [413, 472],
    [432, 472],
    [471, 468],
    [540, 466],
    [596, 460],
    [640, 460],
    [622, 480],
    [640, 480],
  ];
  const all = (tone, list) => path(list.map(([x, y]) => `M${x} ${y}h9v12h-9Z`).join(''), tone);
  return (
    box(
      356,
      366,
      310,
      150,
      0,
      night ? down('#161f5c', '#3c3f92', '#a77bb8') : down('#8fcfeb', '#cfeaea', '#fff0c8')
    ) +
    path('M360 506V454L382 433L404 454V506Z', tones.mint) +
    path(
      'M404 506V446H410V438H416V431H438V438H444V446H450V506ZM534 506V460Q553 434 572 460V506Z',
      tones.peach
    ) +
    path('M450 506V458H502V506Z', tones.gold) +
    path('M446 460L457 440H495L506 460ZM503 440L518 402L533 440Z', tones.roof) +
    path('M506 506V438H530V506Z', tones.gold) +
    path('M572 506V452L592 432L612 452V506Z', tones.mint) +
    path(
      'M612 506V454Q621 452 625 442Q630 431 640 431Q650 431 655 442Q659 452 668 454V506Z',
      tones.sky
    ) +
    oval(518, 451, 7.5, 7.5, tones.trim) +
    line('M518 447V451H521', tones.pane, 1.6) +
    all(night ? '#ffd98a' : tones.pane, panes.slice(0, 8)) +
    all(tones.pane, panes.slice(8)) +
    (night ? line('M372 424v.1M464 426v.1M546 430v.1M610 424v.1', '#fff6dc', 2.6) : '') +
    path('M512 506V484a6 6 0 0 1 12 0V506ZM466 506V490a6 6 0 0 1 12 0V506Z', tones.pane, 0.8) +
    box(356, 502, 310, 14, 0, tones.ground) +
    line('M574 504V484', tones.roof, 4) +
    path(
      'M574 492C556 494 554 476 563 472C562 460 580 459 583 467C595 467 595 491 574 492Z',
      tones.leaf
    ) +
    (night
      ? line('M526 504V474', '#272b62', 3) +
        halo(526, 470, 26, 26, ['#ffe2a0', 0.75]) +
        oval(526, 470, 4.5, 5.5, '#fff0c4')
      : '')
  );
}

function wideWindow(k) {
  const { path, box, solid, under, night } = k;
  const [frame, edge, above, left, right, sash, sill] = under(false, () => frames(k));
  return under(
    false,
    () =>
      box(322, 356, 382, 180, 26, night ? '#3a1440' : '#c07a4a', night ? 0.3 : 0.2) +
      solid('M352 350H668Q692 350 692 374V528H328V374Q328 350 352 350Z', frame, edge, 5, 0) +
      path('M340 528V380Q340 361 358 361H662Q680 361 680 380V528Z', above) +
      path('M340 528V378Q340 366 345 363L358 376V520Z', left) +
      path('M680 528V378Q680 366 675 363L662 376V520Z', right) +
      box(354, 366, 312, 156, 8, sash) +
      box(320, 536, 380, 10, 5, night ? '#3a1440' : '#a55c50', 0.4) +
      solid(
        'M320 512H700Q708 512 708 520V530Q708 538 700 538H320Q312 538 312 530V520Q312 512 320 512Z',
        sash,
        sill,
        0,
        8
      )
  );
}

function wideOutside(k, t) {
  const { path, under, night, line, clip } = k;
  const edges = range(11).map((i) => {
    const [near, far] = [350 + 32 * i, 372 + 27.6 * i];
    return { near, far, low: far + 2.6 * swing(t, 2, -0.13 * i) };
  });
  const stripe = (i) => {
    const [a, b] = [edges[i], edges[i + 1]];
    return (
      path(`M${a.near} 366H${b.near}L${n(b.far)} 390H${n(a.far)}Z`, i % 2 ? '#fff6e0' : '#ff9d97') +
      path(
        `M${n(a.far)} 390H${n(b.far)}L${n(b.low)} 402A13.8 13 0 0 1 ${n(a.low)} 402Z`,
        i % 2 ? '#ffeccb' : '#f07f80'
      )
    );
  };
  const awning = () => range(10).map(stripe).join('') + line('M372 390H648', '#d9666c', 2.5, 0.6);
  return under(false, () =>
    clip(
      'M364 382Q364 376 370 376H650Q656 376 656 382V512H364Z',
      street(k) +
        under('#e8a894', awning) +
        path(
          'M480 376H524L436 512H398ZM656 384L590 512H568L642 376H656Z',
          night ? '#ffcf85' : '#ffffff',
          night ? 0.08 : 0.17
        )
    )
  );
}

/** A small cupboard for the bread of the day, and for the best piece. */
function wideShelves(k) {
  const { box, line, path, solid, at, under, night } = k;
  const [wood, edge, board, low, back, dark, lace] = under(false, () => woods(k));
  return under(
    false,
    () =>
      path(
        'M730 364H886V542H740Q730 542 730 532Z',
        night ? '#3a1440' : '#c07a4a',
        night ? 0.35 : 0.26
      ) +
      solid('M722 366Q722 352 736 352H864Q878 352 878 366V530H722Z', wood, edge, 5, 0) +
      box(733, 363, 134, 158, 4, back) +
      box(733, 363, 134, 9, 3, dark, 0.28) +
      box(733, 363, 7, 158, 3, dark, 0.2) +
      under('#f2c4a6', () => at(776, 442, dome(k), 0, 0.76)) +
      under('#ffd2a6', () => at(842, 442, babka(k), 0, 0.74)) +
      box(733, 442, 134, 11, 0, board) +
      box(733, 462, 134, 9, 0, dark, 0.2) +
      path(`M724 453${'a9.5 9.5 0 0 0 19 0'.repeat(8)}Z`, lace) +
      line(`M733.5 456v.1${'m19 0v.1'.repeat(7)}`, night ? '#a65a6c' : '#e79f98', 3.6) +
      under('#e8ae8a', () => at(594, 230, braid(k), 0, 1.09)) +
      solid(
        'M718 520H882Q888 520 888 526V530Q888 536 882 536H718Q712 536 712 530V526Q712 520 718 520Z',
        board,
        low,
        0,
        5
      )
  );
}

function wideChimney(k) {
  const { path, line, across, at, stamp, under, night } = k;
  const hood = under(false, () =>
    night ? across('#cf817a', '#9a5570', '#673663') : across('#fff4e0', '#fbe4c4', '#e8bd92')
  );
  return (
    under(
      false,
      () =>
        path('M1036 250H1062L1090 532H1060Z', night ? '#3c1a45' : '#c07a4a', night ? 0.75 : 0.42) +
        path('M934 250H1048L1068 532H914Z', hood)
    ) +
    under('#cf8c8c', () =>
      stamp('<rect x="-14" y="-6" width="28" height="12" rx="3"/>', [
        [966, 296, 0, 1, '#eba287'],
        [998, 296, 0, 1, '#e2937a'],
        [982, 312, 0, 1, '#e79a80'],
        [1038, 494, 0, 1, '#eba287'],
        [1022, 510, 0, 1, '#e2937a'],
      ])
    ) +
    under(
      '#b98078',
      () =>
        line('M922 362H1064', '#7a4a3a', 6) +
        line('M922 360H1064', '#b87c62', 2.2) +
        line('M950 364V372M998 364V374M1038 364V376', '#5c372c', 3)
    ) +
    under(
      '#dca596',
      () =>
        at(950, 428, pan(k, 23), -2) + at(998, 416, pan(k, 18), 1) + at(1038, 408, pan(k, 13.5), 2)
    )
  );
}

/** Straight out of the oven, because on this stage the window is far away. */
function stool(k, t) {
  const { path, solid, shadow, under, box, at } = k;
  const check = () =>
    k.pattern(
      18,
      18,
      box(0, 0, 18, 18, 0, '#fffaf0') +
        box(0, 0, 9, 18, 0, '#ec7f80', 0.5) +
        box(0, 0, 18, 9, 0, '#ec7f80', 0.5)
    );
  return (
    shadow(806, 814, 84, 12, 0.5) +
    under(
      '#ecae88',
      () =>
        path(
          'M758 752H774L762 816H750ZM838 752H854L862 816H850ZM800 752H812L811 806H801Z',
          '#a5632f'
        ) +
        solid(
          'M738 744H874Q880 744 880 750Q880 760 866 760H746Q732 760 732 750Q732 744 738 744Z',
          '#d68f50',
          '#a5632f',
          0,
          6
        ) +
        path(
          'M740 742H872L880 772Q868 782 856 772Q842 788 826 775Q810 790 792 776Q776 788 760 773Q746 782 732 771Z',
          check()
        ) +
        at(806, 745, pie(k), 0, 0.86)
    ) +
    steam(k, 786, 672, t, 100, 12) +
    steam(k, 828, 674, t + 0.29, 84, 10)
  );
}

function drawWide(k, t) {
  const { halo, glow, path, down, at, under, box, night, stamp, shadow } = k;
  const corners = night ? '#1c0a2a' : '#e8923c';
  const beam = (i) =>
    path(
      `M${336 - 9 * i} 540H${656 + 9 * i}L${586 + 9 * i} 754L${520 + 9 * i} 804H${206 - 9 * i}Z`,
      down(['#fff1b8', 0, 0.13], ['#fff1b8', 1, 0.05])
    );
  const shaft = () =>
    night
      ? k.cone(
          'M270 410H358L620 800H8Z',
          314,
          404,
          440,
          ['#ffe9b0', 0, 0.6],
          ['#ffcb80', 0.2, 0.3],
          ['#ffa070', 0.6, 0.12],
          ['#ff8f70', 1, 0]
        )
      : range(3).map(beam).join('');
  const patch = () => path(`M272 754H580L512 806${'a19 9 0 0 0-38 0'.repeat(8)}Z`, '#ffeeb0', 0.8);
  const light = night
    ? halo(314, 470, 480, 400, ['#ffcf85', 0.62], ['#ff9a66', 0.32, 0.3], ['#ee5f86', 0.15, 0.65]) +
      halo(990, 740, 420, 300, ['#ffb24d', 0.75], ['#f2793a', 0.3, 0.4], ['#d9483a', 0, 1]) +
      halo(314, 790, 320, 46, ['#ffb488', 0.42], ['#f07f70', 0.2, 0.5])
    : halo(560, 430, 350, 230, ['#fffdf0', 0.6]) +
      halo(980, 800, 230, 60, ['#ffb35c', 0.7]) +
      under(false, patch);
  const haze = (...where) => (night ? halo(...where) : '');
  const art =
    wideRoom(k) +
    under(false, () =>
      box(-230, 250, 1360, 630, 0, glow([corners, 0.55, 0], [corners, 1, night ? 0.45 : 0.26]))
    ) +
    light +
    wideWindow(k) +
    wideShelves(k) +
    wideChimney(k) +
    at(416.7, 194, oven(k, t), 0, 0.78) +
    under(false, shaft) +
    under('#c58c92', () => at(-155, 448, granny(k))) +
    at(-12, 174, lamp(k)) +
    haze(314, 414, 230, 170, ['#ffe2a0', 0.42], ['#ffab63', 0.1, 0.4]) +
    wideOutside(k, t) +
    at(-537, 40, sack(k), 0, 1) +
    shadow(912, 832, 26, 6) +
    at(130, 126, basket(k, [[897, 793, 24, 1.09, '#ea5f50']]), 0, 0.87) +
    // Somebody with four paws went from the flour straight to the pie.
    under('#c391a0', () =>
      stamp(
        `<g transform="translate(0 -9) rotate(96)">${paw}</g><g transform="translate(50 9) rotate(86)">${paw}</g>`,
        [
          [-92, 812, 10, 1.05, '#fff6ea'],
          [24, 829, 4, 1.1, '#fff6ea'],
          [146, 836, -4, 1.15, '#fff6ea'],
          [270, 826, -2, 1.1, '#fff6ea'],
          [388, 830, 6, 1.15, '#fff6ea'],
          [514, 840, -2, 1.15, '#fff6ea'],
          [644, 830, -14, 1.1, '#fff6ea'],
        ]
      )
    ) +
    stool(k, t) +
    haze(990, 740, 250, 160, ['#ffb24d', 0.3], ['#ff8a3d', 0.12, 0.5]);
  return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
}

export const place = {
  ms: 8000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    if (wide) return drawWide(k, t);
    const { halo, glow, path, down, at, under, box } = k;
    const corners = night ? '#1c0a2a' : '#e8923c';
    // The sun ends where the shadow of the awning begins, scallop by scallop.
    const patch = () =>
      path(`M258 754H512L452 806${'a18 9 0 0 0-36 0'.repeat(8)}Z`, '#ffeeb0', 0.8);
    // By day the light comes from the window, four times for soft edges, in the evening from the lamp.
    const beam = (i) =>
      path(
        `M${321 - 9 * i} 430H${571 + 9 * i}L${503 + 9 * i} 756L${441 + 9 * i} 804H${169 - 9 * i}Z`,
        down(['#fff1b8', 0, 0.13], ['#fff1b8', 1, 0.06])
      );
    const shaft = () =>
      night
        ? k.cone(
            'M280 236H372L690 800H-38Z',
            326,
            232,
            500,
            ['#ffe9b0', 0, 0.6],
            ['#ffcb80', 0.2, 0.3],
            ['#ffa070', 0.6, 0.12],
            ['#ff8f70', 1, 0]
          )
        : range(4).map(beam).join('');
    const light = night
      ? halo(
          326,
          300,
          460,
          430,
          ['#ffcf85', 0.62],
          ['#ff9a66', 0.32, 0.3],
          ['#ee5f86', 0.15, 0.65]
        ) +
        halo(735, 690, 420, 330, ['#ffb24d', 0.75], ['#f2793a', 0.3, 0.4], ['#d9483a', 0, 1]) +
        halo(326, 776, 290, 46, ['#ffb488', 0.42], ['#f07f70', 0.2, 0.5])
      : halo(480, 270, 380, 330, ['#fffdf0', 0.85]) +
        halo(735, 762, 230, 60, ['#ffb35c', 0.7]) +
        under(false, patch);
    // In the evening both lights also lie in the air, in front of the things.
    const haze = (...where) => (night ? halo(...where) : '');
    const art =
      room(k) +
      under(false, () =>
        box(0, 0, 900, 900, 0, glow([corners, 0.55, 0], [corners, 1, night ? 0.45 : 0.26]))
      ) +
      light +
      windowed(k) +
      shelves(k) +
      chimney(k) +
      oven(k, t) +
      under(false, shaft) +
      lamp(k) +
      haze(326, 240, 230, 200, ['#ffe2a0', 0.42], ['#ffab63', 0.1, 0.4]) +
      outside(k, t) +
      under('#f4c49c', () => at(524, 406, pie(k))) +
      steam(k, 500, 328, t, 112, 13) +
      steam(k, 550, 330, t + 0.29, 96, 11) +
      floorThings(k) +
      haze(735, 700, 250, 170, ['#ffb24d', 0.3], ['#ff8a3d', 0.12, 0.5]);
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
