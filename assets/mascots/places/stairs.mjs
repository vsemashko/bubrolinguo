// A landing in the staircase of the old tenement house. Everybody meets here, rings here and waits here.
// By day the sun comes through the coloured window, at two o'clock at night it is the moon, and then the
// round lamp is on and a strip of light under the door tells that somebody is still awake.
// It is drawn twice: on 900 × 900, and as a strip for a laptop (x -210 to 1110, y 260 to 864). On
// the strip a low stage begins at 343, so what matters is just below that line and at the edges.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const smooth = (t, a, b) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

// What the night leaves of a colour (red, green, blue), and what the lamp adds to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.36, 0.34, 0.6];
const bulb = [1, 0.66, 0.16];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour at night. The light on it is a share of the lamp, or a colour of its own. */
function nightly(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const part = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) =>
    Math.max(0, Math.min(255, Math.round(grey + (own ? 1.1 : 1.3) * (v - grey))))
  );
  return '#' + full.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Pens and paints for one frame. Colours are those of the day, and `under` tells what the night does. */
function brushes(scope, night) {
  const paints = new Map();
  let shapes = 0;
  // At night: how much of the lamp falls on the thing that is being painted, or the colour of the
  // light on it. False: the colour is meant as it is.
  let lamp = 0;
  const color = (c) => (night && lamp !== false && c[0] === '#' ? nightly(c, lamp) : c);
  const dark = night ? '#120f38' : '#4b4580';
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
    line: (d, tone, width, opacity = 1, more = '') =>
      `<path d="${d}" fill="none" stroke="${color(tone)}" stroke-width="${n(width)}"${see(opacity)}${more}/>`,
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
          ['#ffffff', 0, night ? 0.14 : 0.34],
          ['#ffffff', 0.42, 0],
          [dark, 0.5, 0],
          [dark, 1, night ? 0.42 : 0.24],
        ])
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
      const one = ([x, y, angle = 0, size = 1, tone = dark]) =>
        `<use href="#${id}" transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${angle})` : ''}${size !== 1 ? ` scale(${size})` : ''}" fill="${color(tone)}"/>`;
      return `<defs><g id="${id}">${art}</g></defs>` + places.map(one).join('');
    },
    /** Light in the air, bright in the middle and gone at the edge. Stops: colour, opacity, place. */
    halo(x, y, rx, ry, ...stops) {
      const fade = [...stops, [stops.at(-1)[0], 0, 1]];
      const paint = () => k.glow(...fade.map(([c, opacity, at = 0]) => [c, at, opacity]));
      return k.under(false, () => k.oval(x, y, rx, ry, paint()));
    },
    shadow: (x, y, rx, ry, strength = 0.4) =>
      k.halo(x, y, rx, ry, [dark, strength], [dark, 0.6 * strength, 0.6]),
  };
  return k;
}

/** What is where: on the square, and on the strip. */
const plans = {
  square: {
    left: 0,
    top: 0,
    width: 900,
    rail: 484,
    window: { x: 152, sun: 338, half: 88, top: 92, foot: 452 },
    lamp: [326, 210, 41],
    boxes: [288, 320, 2],
    door: { x: 526, w: 224, top: 226 },
    portrait: [782, 292, 1],
    boots: [322, 736],
    stairs: { x: 712, run: 38, rise: 41, count: 6 },
  },
  wide: {
    left: -230,
    top: 240,
    width: 1360,
    rail: 566,
    window: { x: -84, sun: 408, half: 106, top: 296, foot: 540 },
    lamp: [500, 376, 34],
    boxes: [84, 350, 4],
    door: { x: 696, w: 194, top: 350 },
    portrait: [908, 402, 0.82],
    boots: [472, 734],
    stairs: { x: 884, run: 40, rise: 42, count: 7 },
  },
};

/** The floor: a column and a row of the tiles become a point. The eye is at the height of 420. */
const onFloor = (col, row) => [
  450 + (84 * (col - 0.3)) / (1 - 0.1 * row),
  420 + 280 / (1 - 0.1 * row),
];
const outline = (points) => 'M' + points.map((p) => p.map(Math.round).join(' ')).join('L') + 'Z';

/** Plaster above, oil paint below with a stencilled border, and the old patterned tiles. */
function hall(k, plan) {
  const { path, box, line, down, night, under } = k;
  const { left, top, width, rail } = plan;
  const [wall, paint, edge, tulip, base, seam, floor, cool, star] = night
    ? [
        ['#2c2769', '#453a91'],
        ['#3b3488', '#2a2468'],
        '#8f7fd0',
        '#c79a72',
        ['#5a4fae', '#40377f'],
        '#1d184e',
        ['#6a5ca8', '#4c4189'],
        '#4a4190',
        '#8c5f98',
      ]
    : [
        ['#cfcdec', '#e6e1f1'],
        ['#b3b3e0', '#9d9dd1'],
        '#fdfaf6',
        '#d98468',
        ['#8f8fc6', '#7a7ab4'],
        '#6f6fab',
        ['#fbf3e2', '#efe2cd'],
        '#c9c6e6',
        '#d28f78',
      ];
  const tiles = range(4).flatMap((row) =>
    range(20)
      .map((i) => i - 10)
      .filter((col) => {
        const x = onFloor(col + 0.5, row + 1)[0];
        return x > left - 60 && x < left + width + 60;
      })
      .map((col) => [col, row])
  );
  const draw = (odd, corners) =>
    tiles
      .filter(([col, row]) => Math.abs(row + col) % 2 === odd)
      .map(([col, row]) => outline(corners.map(([c, r]) => onFloor(col + c, row + r))))
      .join('');
  const whole = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  // A star with four points, and a small one between four neighbours
  const rays = [
    0.5, 0.08, 0.58, 0.42, 0.92, 0.5, 0.58, 0.58, 0.5, 0.92, 0.42, 0.58, 0.08, 0.5, 0.42, 0.42,
  ];
  const pointed = range(8).map((i) => [rays[2 * i], rays[2 * i + 1]]);
  const small = [
    [0.5, 0.26],
    [0.74, 0.5],
    [0.5, 0.74],
    [0.26, 0.5],
  ];
  return under(false, () => {
    const flower =
      path('M20 25C10 22 9 11 13 5Q17 9 20 3Q23 9 27 5C31 11 30 22 20 25Z', tulip) +
      line('M0 30H40M20 26V30', tulip, 2.5) +
      line('M0 16v.1M40 16v.1', edge, 6);
    return (
      box(left, top, width, rail - top, 0, down(...wall)) +
      box(left, rail, width, 700 - rail, 0, down(...paint)) +
      k.at(left, rail - 40, box(0, 0, width, 33, 0, k.pattern(40, 33, flower))) +
      box(left, rail - 6, width, 10, 0, edge) +
      box(left, rail + 4, width, 5, 0, seam, 0.35) +
      box(left, 668, width, 32, 0, down(...base)) +
      box(left, 668, width, 4, 0, edge, night ? 0.4 : 0.55) +
      path(`M${left} 700H${left + width}V900H${left}Z`, down(...floor)) +
      path(draw(1, whole), cool) +
      path(draw(1, small), night ? '#6a5ca8' : '#fbf3e2') +
      path(draw(0, pointed), star, 0.8) +
      box(left, 700, width, 9, 0, seam, 0.3)
    );
  });
}

/** Coloured glass: the river, reeds, a water lily, and a round pane where the sun is, or the moon. */
function glass(k, { half, sun, top, foot }) {
  const { path, line, oval, glow, down, night, halo } = k;
  const deep = foot - sun;
  const far = sun - top + 60;
  const turn = (a, r) => `${n(r * Math.cos(a))} ${n(r * Math.sin(a))}`;
  const spokes = range(15).map((i) => Math.PI * (0.94 + (1.12 * i) / 14));
  const sky = night
    ? ['#5d56cf', '#3f7fd6', '#8b58c4', '#5ca6e0', '#6f63dc', '#3768c6', '#a95bb4']
    : ['#ffc65c', '#8ccfe9', '#f8a07e', '#c9ecec', '#ffdf8a', '#7fb9e4', '#f58d86'];
  const rays = () =>
    spokes
      .slice(0, -1)
      .map((a, i) => path(`M0 0L${turn(a, far)}L${turn(spokes[i + 1], far)}Z`, sky[i % 7]))
      .join('');
  const wave = (y) =>
    `M${-half} ${y}Q${-0.75 * half} ${y - 17} ${-0.5 * half} ${y}T0 ${y}T${0.5 * half} ${y}T${half} ${y}`;
  const [one, two, three] = [0.4, 0.6, 0.8].map((share) => wave(Math.round(share * deep)));
  const shut = `V${deep}H${-half}Z`;
  const leaf = (x, bend, h) =>
    `M${x - 7} ${deep}Q${x - 5} ${n(deep - 0.6 * h)} ${x + bend} ${deep - h}Q${x + 9} ${n(deep - 0.5 * h)} ${x + 7} ${deep}Z`;
  const reeds = [
    [-half + 14, 24, 150],
    [-half + 34, -14, 118],
    [half - 14, -26, 168],
    [half - 36, 12, 126],
  ].map((r) => leaf(...r));
  const tails = `M${-half + 24} ${deep}V${deep - 158}M${half - 26} ${deep}V${deep - 178}`;
  const cobs = `M${-half + 24} ${deep - 150}v-26M${half - 26} ${deep - 170}v-26`;
  const lead = '#4d466f';
  const petals = 'M0 8C-9 2-9-12 0-22C9-12 9 2 0 8Z';
  const lily = [-62, 62, -32, 32, 0]
    .map((a, i) => k.at(0, 0, path(petals, i < 2 ? '#f08fa4' : i < 4 ? '#f9b6bd' : '#ffdadb'), a))
    .join('');
  return (
    k.under(false, () => rays()) +
    path(one + shut, '#5fb9cf') +
    path(two + shut, '#3c95bd') +
    path(three + shut, '#2f6fa3') +
    line(tails, '#4c8f55', 5) +
    path(reeds[0] + reeds[2], '#4f9f63') +
    path(reeds[1] + reeds[3], '#86c46a') +
    k.under(false, () =>
      line(
        spokes.map((a) => `M${turn(a, 46)}L${turn(a, far)}`).join('') +
          one +
          two +
          three +
          reeds.join(''),
        night ? '#1a1546' : lead,
        3.2
      )
    ) +
    line(cobs, '#7d4a33', 14) +
    k.at(6, 0.74 * deep, lily) +
    k.under(false, () =>
      night
        ? halo(0, 0, 150, 150, ['#c4d4ff', 0.85], ['#8aa4ff', 0.4, 0.4]) +
          oval(0, 0, 46, 46, '#1a1546') +
          oval(0, 0, 42, 42, '#6d80dc') +
          oval(0, 0, 33, 33, glow(['#fffdf0', 0], ['#fff3c9', 0.7], ['#f3dfa4', 1])) +
          path(
            'M-14-12a6 6 0 1 0 .1 0ZM8 4a7.5 7.5 0 1 0 .1 0ZM12-16a4 4 0 1 0 .1 0Z',
            '#e3cd92',
            0.7
          )
        : halo(0, 0, 170, 170, ['#fffbe0', 0.95], ['#fff2bd', 0.45, 0.4]) +
          oval(0, 0, 46, 46, lead) +
          oval(0, 0, 42, 42, '#f59a4c') +
          oval(0, 0, 33, 33, glow(['#fffef2', 0], ['#ffe98f', 0.7], ['#ffd25c', 1]))
    ) +
    path(
      `M${-half} ${top - sun}h30L${n(-0.2 * half)} ${deep}H${-half}Z`,
      down(['#ffffff', 0, 0.3], ['#ffffff', 1, 0]),
      night ? 0.3 : 0.8
    )
  );
}

/** The tall window of the landing, with a sill where somebody waters the flowers. */
function windowed(k, plan) {
  const { path, box, line, down, at, solid, under, night } = k;
  const { x, sun, half, top, foot } = plan.window;
  const arch = (more, low = more) => {
    const w = half + more;
    const y = top + 0.62 * half;
    return `M${x - w} ${foot + low}V${n(y)}C${x - w} ${n(top - more - 0.05 * half)} ${x + w} ${n(top - more - 0.05 * half)} ${x + w} ${n(y)}V${foot + low}Z`;
  };
  const [frame, inner, shade] = night
    ? [['#8f86d6', '#5d53a8'], '#2b2566', '#3d3585']
    : [['#fffdf8', '#e9e2ee'], '#a7a3cf', '#cfc9e0'];
  const seams = arch(-6, -6);
  return under(
    false,
    () =>
      at(9, 10, path(arch(24, 20), night ? '#120f38' : '#7f7bb4', 0.26)) +
      path(arch(22, 16), down(...frame)) +
      path(arch(9, 9), inner) +
      k.clip(
        arch(0, 0),
        at(x, sun, night ? under('#93a6ff', () => glass(k, plan.window)) : glass(k, plan.window))
      ) +
      // A border of small panes
      line(seams, night ? '#b8873f' : '#f2b84b', 9) +
      line(
        seams,
        night ? '#8c2f55' : '#d9535b',
        9,
        1,
        ' stroke-dasharray="20 28" stroke-linecap="butt"'
      ) +
      line(arch(-11, -11), night ? '#1a1546' : '#4d466f', 2.5) +
      line(arch(0, 0), frame[1], 5) +
      box(x - half - 20, foot + 26, 2 * half + 44, 13, 6, night ? '#120f38' : '#7f7bb4', 0.35) +
      solid(
        `M${x - half - 26} ${foot + 8}h${2 * half + 52}q7 0 7 8v8q0 8-7 8h${-2 * half - 52}q-7 0-7-8v-8q0-8 7-8Z`,
        frame[0],
        shade,
        0,
        8
      ) +
      under(0.12, () => at(x - half + 34, foot + 9, geranium(k)))
  );
}

/** Whose is it? Everybody's. That is why it has been watered four times today. */
function geranium(k) {
  const { solid, path, oval, line } = k;
  return (
    line('M-4-40C-10-60-24-66-30-74M0-40C2-66-2-80-2-94M4-40C10-58 22-62 28-70', '#4d8f5c', 4) +
    k.stamp('<path d="M0 0C-12-3-17-14-9-20Q-4-23 0-19Q4-23 9-20C17-14 12-3 0 0Z"/>', [
      [-14, -40, -58, 1.1, '#4d8f5c'],
      [14, -40, 56, 1.1, '#4d8f5c'],
      [-9, -44, -24, 1.2, '#6fb36c'],
      [10, -45, 22, 1.2, '#5ea066'],
      [0, -48, 0, 1.1, '#8ac77c'],
    ]) +
    [
      [-31, -80],
      [-2, -101],
      [29, -76],
    ]
      .map(
        ([x, y]) =>
          oval(x, y, 14, 12, '#c93f4c') +
          line(`M${x - 6} ${y + 2}v.1M${x + 5} ${y + 3}v.1M${x - 1} ${y - 5}v.1`, '#f27a76', 9)
      )
      .join('') +
    solid('M-20-34H20L15-3Q14 0 11 0H-11Q-14 0-15-3Z', '#d98a62', '#b3643f', 5, 0) +
    solid(
      'M-22-40H22Q24-40 24-37V-31Q24-28 22-28H-22Q-24-28-24-31V-37Q-24-40-22-40Z',
      '#e8a07a',
      '#b3643f',
      4,
      3
    ) +
    path('M-13-22H-7L-6-6H-10Z', '#ffffff', 0.25)
  );
}

/** Seven neighbours, seven post boxes. The eighth has a round hole, and somebody took it at once. */
function postBoxes(k, plan, t) {
  const { box, path, line, oval, solid, at, night, down } = k;
  const [x, y, columns] = plan.boxes;
  const rows = 8 / columns;
  const [w, h] = [columns === 2 ? 42 : 45, 37];
  const place = (i) => [x + w * (i % columns), y + h * Math.floor(i / columns)];
  const all = range(8).map(place);
  const [bx, by] = place(columns === 2 ? 3 : 6);
  const [fx, fy] = place(columns === 2 ? 0 : 1);
  const [lx, ly] = place(columns === 2 ? 4 : 3);
  const full = [columns * w + 3, rows * h + 3];
  const out = night ? 0 : smooth(t, 0.02, 0.07) - smooth(t, 0.24, 0.29);
  const front =
    box(0, 0, w - 3, h - 3, 5, down('#8fc4c8', '#5f9ca8')) +
    box(2, 1, w - 7, 3, 1.5, '#d5eeec', 0.8) +
    line(`M${w - 11} 26v.1`, '#f0c25e', 6);
  const slot = box(8, 9, 26, 6, 3, '#2f5a68') + box(8, 15, 26, 2, 1, '#d5eeec', 0.7);
  return (
    k.box(x + 1, y + 4, full[0] + 8, full[1] + 8, 8, '#6f6fab', 0.3) +
    solid(
      `M${x - 7} ${y - 10}h${full[0] + 8}q6 0 6 6v${full[1] + 8}q0 6-6 6h${-full[0] - 8}q-6 0-6-6v${-full[1] - 8}q0-6 6-6Z`,
      '#4f8794',
      '#2f5a68',
      4,
      5
    ) +
    k.stamp(front, all) +
    k.stamp(
      slot,
      all.filter(([a, b]) => a !== bx || b !== by)
    ) +
    // Somebody is sent much post, and it is all from one admirer
    at(
      lx + 21,
      ly + 12,
      box(-13, -15, 24, 17, 2, '#fff6e6') +
        line('M-13-14L-1-5L11-14', '#d9c6a6', 2) +
        path('M-1-4C-8-9-5-14-1-11C3-14 6-9-1-4Z', '#e0525c'),
      -9
    ) +
    // Somebody is sent something else
    at(
      fx + 21,
      fy + 12,
      path('M-6 0C-7-7-5-10-3-13L-13-24Q-1-23 1-18Q4-24 15-22L5-12C7-8 7-5 6 0Z', '#f0a24a') +
        line('M-3-15L-8-21M3-15L9-20', '#c9702f', 2),
      7
    ) +
    oval(bx + 20, by + 17, 14.5, 14.5, '#d5eeec') +
    oval(bx + 21, by + 17, 13, 13, '#1f3f4c') +
    k.clip(
      `M${bx + 8} ${by + 17}a13 13 0 0 1 26 0a13 13 0 0 1-26 0Z`,
      at(
        bx + 21,
        by + 33 + 14 * (night ? 0.2 : 1 - out),
        titmouse(k, night || (t > 0.15 && t < 0.165)),
        0,
        0.4
      )
    )
  );
}

/** The titmouse from the window of Pan Rudek: so this is where it lives. */
function titmouse({ path, oval, line }, asleep) {
  return (
    oval(0, -20, 31, 34, '#ffd760') +
    path(
      'M-29-34C-32-54-18-68 0-68C18-68 32-54 29-34C24-40 12-40 0-35C-12-40-24-40-29-34Z',
      '#fffaf0'
    ) +
    path(
      'M-29-46C-28-62-14-71 0-71C14-71 28-62 29-46C24-58 9-62 0-55C-9-62-24-58-29-46Z',
      '#4a8fd0'
    ) +
    (asleep
      ? line('M-19-45Q-14-41-9-45M9-45Q14-41 19-45', '#22304c', 3.5)
      : oval(-13, -46, 6.5, 7.5, '#22304c') +
        oval(13, -46, 6.5, 7.5, '#22304c') +
        line('M-11-49v.1M15-49v.1', '#ffffff', 4.5)) +
    path('M-6-42Q0-46 6-42Q3-32 0-31Q-3-32-6-42Z', '#f0963a')
  );
}

/** The door of a flat. Whoever lives there is at home, and has a look at who is standing outside. */
function door(k, plan, t) {
  const { path, box, line, oval, solid, at, under, night, down, across, halo, clip } = k;
  const { x, w, top } = plan.door;
  const foot = 702;
  const h = foot - top;
  const [l, r] = [x - w / 2, x + w / 2];
  const casing = 27;
  const peek = smooth(t, 0.32, 0.38) - smooth(t, 0.7, 0.76);
  const [frame, shade, groove] = night
    ? [['#c9b3c0', '#7d6fb2'], '#5a4e9c', '#4a4088']
    : [['#fffdf7', '#eee6ea'], '#cbc4dc', '#bdb5d2'];
  const [leaf, deep, pale, low] = night
    ? [['#2f8a68', '#1a5a55'], '#0c3437', '#6db487', ['#256f5c', '#154b4b']]
    : [['#3f8f6c', '#256650'], '#15443a', '#86c79d', ['#37825f', '#1f5a47']];
  const panel = (px, py, pw, ph) =>
    box(px - 3, py - 3, pw + 5, ph + 5, 9, deep, 0.75) +
    box(px, py, pw + 3, ph + 3, 8, pale, 0.7) +
    box(px, py, pw, ph, 7, down(...low)) +
    box(px + 9, py + 9, pw - 18, ph - 18, 5, down(...leaf)) +
    line(
      `M${px + 12} ${py + ph - 14}V${py + 15}Q${px + 12} ${py + 12} ${px + 15} ${py + 12}H${px + pw - 14}`,
      pale,
      2.5,
      0.55
    );
  const side = 20;
  const middle = 38;
  const pane = (w - 2 * side - middle) / 2;
  const [upper, lower] = [0.43, 0.27].map((share) => Math.round(share * h));
  const row = top + Math.round(0.68 * h);
  const eye = [x, top + 0.17 * h];
  const light = ['#ffeab0', '#ffc562'];
  const transom = `M${l + 6} ${top - 16}V${top - 46}Q${x} ${top - 72} ${r - 6} ${top - 46}V${top - 16}Z`;
  const bars = range(5)
    .map((i) => `M${x} ${top - 12}L${n(x + (i - 2) * 0.24 * w)} ${top - 74}`)
    .join('');
  return under(
    false,
    () =>
      path(
        `M${l - casing + 8} ${foot}V${top - 60}H${r + casing + 12}V${foot}Z`,
        night ? '#120f38' : '#7f7bb4',
        0.28
      ) +
      box(l - casing, top - 78, w + 2 * casing, h + 78, 5, across(...frame)) +
      line(`M${l - casing + 9} ${foot}V${top - 66}H${r + casing - 9}V${foot}`, groove, 2.5, 0.7) +
      box(l - casing - 4, 664, casing + 2, 38, 4, frame[0]) +
      box(r + 2, 664, casing + 2, 38, 4, frame[1]) +
      solid(
        `M${l - casing - 12} ${top - 96}H${r + casing + 12}Q${r + casing + 12} ${top - 78} ${r + casing} ${top - 72}H${l - casing}Q${l - casing - 12} ${top - 78} ${l - casing - 12} ${top - 96}Z`,
        frame[0],
        shade,
        0,
        6
      ) +
      box(l - casing - 16, top - 104, w + 2 * casing + 32, 11, 5, frame[0]) +
      // The window above the door: at night there is light in the hall behind it
      path(transom, night ? down('#ffe9b4', '#f8ae4e') : down('#6d86a8', '#a9c0cf')) +
      clip(transom, line(bars, frame[1], 5)) +
      line(transom, night ? '#a08fc4' : '#fffdf7', 5) +
      (night ? halo(x, top - 38, 0.8 * w, 70, ['#ffd98a', 0.45]) : '') +
      box(l - 4, top - 5, w + 8, h + 5, 3, deep) +
      box(l, top, w, h, 4, down(...leaf)) +
      panel(l + side, top + side, pane, upper) +
      panel(r - side - pane, top + side, pane, upper) +
      panel(l + side, row, pane, lower) +
      panel(r - side - pane, row, pane, lower) +
      // Slot for letters
      box(x - 40, top + 0.55 * h, 80, 25, 6, '#a8742c') +
      box(x - 40, top + 0.55 * h - 2, 80, 24, 6, across('#ffe6a0', '#e0a94a', '#c98a35')) +
      box(x - 29, top + 0.55 * h + 6, 58, 7, 3, '#5d3a1e') +
      // Handle and lock
      box(r - 19, top + 0.5 * h, 15, 0.19 * h, 7, '#a8742c') +
      box(r - 20, top + 0.5 * h - 2, 15, 0.19 * h, 7, across('#ffe6a0', '#d99f42')) +
      line(`M${r - 12.5} ${n(top + 0.55 * h)}h-28q-6 0-7 5`, '#8a5a22', 11) +
      line(`M${r - 12.5} ${n(top + 0.55 * h - 2)}h-28q-6 0-7 4`, '#eebb58', 9) +
      line(`M${r - 16} ${n(top + 0.55 * h - 4)}h-20`, '#fff3c8', 2.5) +
      line(`M${r - 12.5} ${n(top + 0.635 * h)}v5`, '#5d3a1e', 5) +
      line([0.08, 0.4, 0.86].map((v) => `M${l} ${n(top + v * h)}v18`).join(''), '#d9a441', 7) +
      // Somebody looks through the peephole
      oval(eye[0] + 1, eye[1] + 3, 18, 18, deep, 0.6) +
      oval(...eye, 17, 17, k.glow(['#fff0b8', 0.3], ['#eebb58', 0.8], ['#c98a35', 1])) +
      oval(...eye, 11.5, 11.5, '#6b4420') +
      clip(
        `M${x - 10.5} ${n(eye[1])}a10.5 10.5 0 0 1 21 0a10.5 10.5 0 0 1-21 0Z`,
        box(x - 11, eye[1] - 11, 22, 22, 0, night ? '#ffdf94' : '#9fc4d6') +
          (peek > 0
            ? at(
                x,
                eye[1] + 23 * (1 - peek),
                box(-11, -11, 22, 34, 0, '#c9793f') +
                  oval(0, 0, 10, 8.5, '#fffaf0') +
                  oval(3.5 * Math.sin(tau * 2 * t), 0.5, 5.8, 5.8, '#6d9a3c') +
                  oval(3.5 * Math.sin(tau * 2 * t), 0.5, 3, 3.6, '#1d1a2e') +
                  (t > 0.555 && t < 0.572 ? oval(0, 0, 12, 10, '#c9793f') : '')
              )
            : '') +
          line(`M${x - 6} ${n(eye[1] - 5)}q3-3 6-3`, '#ffffff', 2.5, 0.8)
      ) +
      // The bell
      oval(r + casing / 2 + 1, top + 0.47 * h + 3, 13, 13, shade) +
      oval(
        r + casing / 2,
        top + 0.47 * h,
        12.5,
        12.5,
        k.glow(['#fff0b8', 0], ['#e0a94a', 0.8], ['#b9792c', 1])
      ) +
      oval(r + casing / 2, top + 0.47 * h, 6.5, 6.5, night ? '#ff9a6a' : '#e2574a') +
      line(`M${r + casing / 2 - 2} ${n(top + 0.47 * h - 2)}v.1`, '#ffffff', 3) +
      // The gap under the door, and who stands behind it
      (night
        ? box(l, foot - 9, w, 11, 0, light[0]) +
          (peek > 0
            ? [-1, 1]
                .map((s) =>
                  oval(x + 40 * (1 - peek) + 24 * s, foot - 3, 15, 8, '#6b3a3a', 0.9 * peek)
                )
                .join('')
            : '')
        : box(l, foot - 5, w, 6, 0, deep)) +
      path(`M${l - 6} 702H${r + 6}L${r + 12} 712H${l - 12}Z`, night ? '#a9785a' : '#d7a870') +
      box(l - 12, 711, w + 24, 5, 2, night ? '#5a3a55' : '#a87848')
  );
}

/** A mat with a paw on it. Whoever has four of them needs longer to wipe them. */
function mat(k, plan) {
  const { path, line, oval, night, halo } = k;
  const { x, w } = plan.door;
  const a = 0.44 * w;
  const shape = `M${x - a} 722H${x + a}L${x + a + 16} 757H${x - a - 16}Z`;
  return (
    k.shadow(x, 744, a + 34, 22, 0.45) +
    line(
      `M${x - a - 8} 726L${x - a - 23} 757M${x + a + 8} 726L${x + a + 23} 757`,
      '#c99a5c',
      9,
      1,
      ' stroke-dasharray="1 5"'
    ) +
    path(shape, '#b5653f') +
    line(shape, '#d98f5c', 5) +
    line(`M${x - a + 6} 730H${x + a - 6}L${x + a + 5} 750H${x - a - 5}Z`, '#8a4630', 2.5, 0.6) +
    oval(x, 743.5, 16, 6.5, '#ffe2b4') +
    line(`M${x - 18} 738v.1M${x - 7} 733v.1M${x + 7} 733v.1M${x + 18} 738v.1`, '#ffe2b4', 8) +
    (night ? halo(x, 716, 0.72 * w, 46, ['#ffe39a', 0.85], ['#ffbe5c', 0.35, 0.45]) : '')
  );
}

/** One pair of rubber boots: four of them, of course. */
function boots(k, plan) {
  const { solid, oval, line, box } = k;
  const [x, y] = plan.boots;
  const one =
    solid('M-13-46H11V-20Q26-20 27-7V0H-13Z', '#f5c343', '#c98b2a', 5, 3) +
    box(-14, -4, 42, 6, 3, '#a8622c') +
    oval(-1, -46, 12, 4, '#8a5626') +
    line('M-9-37V-12', '#fff0b4', 3.5, 0.8);
  return (
    k.shadow(x + 6, y, 78, 10) +
    k.stamp(one, [
      [x - 50, y - 4],
      [x - 16, y - 2],
      [x + 18, y - 4],
      [x + 54, y + 1, 5],
    ])
  );
}

/** The stairs up. Whoever slid down the banister once knows why it has brass knobs. */
function stairs(k, plan) {
  const { path, line, oval, box, solid, down, across, at, night, under, halo } = k;
  const { x, run, rise, count } = plan.stairs;
  const ground = 750;
  // The wall is further away than the front of the stairs, so it is nearer to the point of sight
  const back = 280 / (ground - 420);
  const point = (px, py, depth) => {
    const s = 1 - (1 - back) * depth;
    return `${n(450 + (px - 450) * s)} ${n(420 + (py - 420) * s)}`;
  };
  const side = (i) => x + run * i;
  const level = (i) => ground - rise * i;
  const steps = range(count);
  const risers = (a, b) =>
    steps
      .map(
        (i) =>
          `M${point(side(i), level(i), a)}L${point(side(i), level(i + 1), a)}L${point(side(i), level(i + 1), b)}L${point(side(i), level(i), b)}Z`
      )
      .join('');
  const treads = (a, b) =>
    steps
      .map(
        (i) =>
          `M${point(side(i), level(i + 1), a)}L${point(side(i + 1), level(i + 1), a)}L${point(side(i + 1), level(i + 1), b)}L${point(side(i), level(i + 1), b)}Z`
      )
      .join('');
  const profile =
    `M${x} ${ground}` +
    steps.map((i) => `V${level(i + 1)}H${side(i + 1)}`).join('') +
    `V${ground}Z`;
  const [wood, edge, white, panel, groove] = night
    ? [['#b07c6a', '#8a5f70'], '#d9a273', ['#a294d2', '#7a6db8'], ['#5b51a6', '#40387f'], '#352e74']
    : [
        ['#f2cf9a', '#dcae74'],
        '#c98a52',
        ['#fffaf4', '#ece4ee'],
        ['#cfcceb', '#b3b0dc'],
        '#9a96cc',
      ];
  const slope = rise / run;
  const rail = (px) => ground - rise - 116 - slope * (px - x - run / 2);
  const end = side(count);
  const bend = x + 2.3 * run;
  const hand = `M${x - 4} ${ground - 160}C${x + 36} ${ground - 156} ${n(bend - 0.85 * run)} ${n(rail(bend) + 0.85 * rise)} ${n(bend)} ${n(rail(bend))}L${end} ${n(rail(end))}`;
  const baluster = () =>
    path(
      'M-5 0L-6-9Q-10-28-6-42Q-1-52-3.5-62V-122H3.5V-62Q1-52 6-42Q10-28 6-9L5 0Z',
      night ? across('#3f8f86', '#1c4a5c') : across('#5fae96', '#2c6f62')
    ) + line('M-5-53H5M-4-90H4', night ? '#e0a45c' : '#efbf62', 6);
  const [hx, hy] = [side(3) + run * 0.5, ground];
  return under(
    false,
    () =>
      k.shadow(x + 60, ground + 4, 150, 14, 0.45) +
      path(risers(0, 1), down(...white)) +
      path(treads(0, 1), down(...wood)) +
      // A runner, because the neighbour below hears everything
      path(risers(0.24, 0.8), night ? '#8e2f56' : '#d95a5f') +
      path(treads(0.24, 0.8), night ? '#a83c5c' : '#ea7a72') +
      path(profile, down(...panel)) +
      line(
        `M${x + 2.4 * run} ${ground - 14}H${end}V${n(ground - slope * (end - x) + 38)}L${n(x + 2 * run)} ${n(ground - 2 * rise + 38)}V${ground - 24}Q${n(x + 2 * run)} ${ground - 14} ${n(x + 2.4 * run)} ${ground - 14}Z`,
        groove,
        3,
        0.8
      ) +
      line(
        steps.map((i) => `M${side(i) - 5} ${level(i + 1) + 4}H${side(i + 1) - 6}`).join(''),
        edge,
        9
      ) +
      line(
        steps.map((i) => `M${side(i) - 4} ${level(i + 1) + 2}H${side(i + 1) - 8}`).join(''),
        night ? '#f0c592' : '#f0c088',
        3
      ) +
      // The smallest flat of the house has a door, too
      at(hx, hy, smallDoor(k)) +
      k.stamp(
        baluster(),
        steps.slice(1).map((i) => [side(i) + run / 2, level(i + 1)])
      ) +
      line(hand, night ? '#5a2f4a' : '#7d4327', 20) +
      line(hand, night ? '#9a5a4c' : '#b56a3c', 14) +
      at(-2, -4, line(hand, night ? '#e0a070' : '#eeb07a', 4, 0.9)) +
      k.stamp(
        oval(0, 0, 7, 6.5, k.glow(['#fff0b8', 0], ['#e0a94a', 0.7], ['#a8742c', 1])),
        steps.slice(2).map((i) => [side(i), rail(side(i)) - 11])
      ) +
      // The first post, thick and with a ball, polished by many paws
      solid(
        `M${x - 24} ${ground + 8}V${ground - 22}Q${x - 24} ${ground - 28} ${x - 18} ${ground - 30}Q${x - 28} ${ground - 70} ${x - 14} ${ground - 96}Q${x - 8} ${ground - 108} ${x - 18} ${ground - 118}V${ground - 170}H${x + 12}V${ground - 118}Q${x + 2} ${ground - 108} ${x + 8} ${ground - 96}Q${x + 22} ${ground - 70} ${x + 12} ${ground - 30}Q${x + 18} ${ground - 28} ${x + 18} ${ground - 22}V${ground + 8}Z`,
        across(night ? '#c78658' : '#d98f58', night ? '#7d4550' : '#a9623a'),
        night ? '#4a2645' : '#7d4327',
        5,
        0
      ) +
      box(x - 24, ground - 178, 42, 13, 5, night ? '#c78658' : '#d98f58') +
      box(x - 22, ground - 122, 38, 9, 4, night ? '#c78658' : '#d98f58') +
      solid(
        `M${x - 3} ${ground - 220}a23 23 0 1 1-.1 0Z`,
        night ? '#d2925e' : '#e09a62',
        night ? '#8f5148' : '#a9623a',
        4,
        4
      ) +
      oval(x - 11, ground - 207, 6, 4.5, '#ffffff', night ? 0.6 : 0.75) +
      (night ? halo(hx, hy - 8, 46, 34, ['#ffd98a', 0.6]) : '')
  );
}

/** A mouse has everything that the others have: a door, a lamp, a mat, and a bell at its height. */
function smallDoor(k) {
  const { path, line, box, night } = k;
  return (
    path('M-21 0V-26C-21-54 21-54 21-26V0Z', night ? '#c78658' : '#d98f58') +
    path('M-15 0V-25C-15-46 15-46 15-25V0Z', night ? '#1d6a58' : '#3f8f6c') +
    path('M-7-22a7 7 0 1 1 14 0Z', night ? '#ffdf94' : '#a9c0cf') +
    line('M9-12v.1', '#f3c768', 4.5) +
    line('M27-16v.1', '#e2574a', 5) +
    box(-19, -1, 38, 6, 3, '#d95a5f')
  );
}

/** The founder of the house. Compare the smallest door: who pays rent to whom here? */
function portrait(k, plan) {
  const { at, solid, oval, path, line, down } = k;
  const [x, y, size] = plan.portrait;
  const ear = (s) => oval(21 * s, -18, 15, 15, '#8fa0b4') + oval(21 * s, -17, 9.5, 9.5, '#f2b3a8');
  return at(
    x,
    y,
    line('M-20-52L0-76L20-52', '#8a6a4a', 2.5) +
      oval(6, 8, 50, 62, '#6f6fab', 0.3) +
      solid('M0-62C66-62 66 62 0 62C-66 62-66-62 0-62Z', '#eebb58', '#a8742c', 4, 4) +
      k.clip(
        'M0-51C54-51 54 51 0 51C-54 51-54-51 0-51Z',
        k.box(-45, -55, 90, 110, 0, down('#7f6a8f', '#4f4468')) +
          path('M-34 54C-32 24-16 18 0 18C16 18 32 24 34 54Z', '#2f4468') +
          path('M-9 18H9L0 38Z', '#fff6e6') +
          path('M0 26L-12 20V33ZM0 26L12 20V33Z', '#d95a5f') +
          ear(-1) +
          ear(1) +
          path('M0-22C20-22 24-2 14 9Q6 19 0 19Q-6 19-14 9C-24-2-20-22 0-22Z', '#aebccb') +
          path('M-20-20H20V-15H-20ZM-14-20L-15-44Q0-49 15-44L14-20Z', '#2b2440') +
          line('M-14-25H14', '#d95a5f', 5) +
          line('M-8-4v.1M8-4v.1', '#22304c', 6) +
          k.oval(8, -4, 7.5, 7.5, '#ffffff', 0.25) +
          line('M15.5-3Q18 12 14 24', '#eebb58', 1.8) +
          oval(0, 6, 4, 3.4, '#ee7f72') +
          line('M-3 11Q-13 8-17 13M3 11Q13 8 17 13', '#fff6e6', 3.5)
      ),
    4,
    size
  );
}

/** A round lamp on a brass rod, and at night somebody dances around it. */
function lamp(k, plan, t) {
  const { line, oval, box, halo, under, night, at, path, glow } = k;
  const [x, y, r] = plan.lamp;
  const a = tau * t;
  const wing = 0.55 + 0.45 * Math.sin(tau * 40 * t);
  const moth = [x + 1.7 * r * Math.cos(2 * a), y + 6 + 0.75 * r * Math.sin(3 * a + 0.6)];
  return under(
    false,
    () =>
      line(`M${x} ${plan.top}V${y - r}`, night ? '#a8742c' : '#c9973f', 5) +
      (night ? halo(x, y, 4.2 * r, 4.2 * r, ['#fff2c0', 0.95], ['#ffcf78', 0.45, 0.35]) : '') +
      box(x - 0.42 * r, y - 1.24 * r, 0.84 * r, 0.36 * r, 5, k.across('#ffe6a0', '#b9792c')) +
      oval(
        x,
        y,
        r,
        r,
        night
          ? glow(['#ffffff', 0], ['#fff6d2', 0.6], ['#ffdf94', 1])
          : glow(['#ffffff', 0], ['#f4eff8', 0.55], ['#bcb2dc', 1])
      ) +
      (night
        ? ''
        : path(
            `M${n(x - 0.7 * r)} ${n(y - 0.1 * r)}a${n(0.7 * r)} ${n(0.7 * r)} 0 0 1 ${n(0.6 * r)} ${n(-0.6 * r)}q${n(-0.4 * r)} ${n(0.2 * r)} ${n(-0.6 * r)} ${n(0.6 * r)}Z`,
            '#ffffff'
          )) +
      (night
        ? at(
            ...moth,
            path('M0 0C-6-12-18-11-16-2C-15 5-6 5 0 0Z', '#8a5a78', 0.95) +
              at(0, 0, path('M0 0C6-12 18-11 16-2C15 5 6 5 0 0Z', '#a87090', 0.95), 0, n(wing), 1) +
              line('M0-4V5', '#4a2645', 4),
            20 * Math.sin(3 * a)
          )
        : '')
  );
}

/** What the sun or the moon throws through the coloured glass: stripes in the air, panes on the floor. */
function fallen(k, plan, onTheFloor) {
  const { path, down, night } = k;
  const { x, half, foot } = plan.window;
  const wide = plan === plans.wide;
  const [from, to, reach] = wide ? [x - half + 20, 120, 330] : [x - half + 20, 210, 330];
  const colours = night
    ? ['#7f9bff', '#9a7bff', '#6fb4ff', '#8f8cff']
    : ['#ff9a86', '#ffd070', '#9fdcc0', '#8ccbf2'];
  const part = (2 * half - 40) / 4;
  const beam = (i) =>
    `M${n(from + part * i)} ${foot + 32}h${n(part)}L${n(to + ((i + 1) * reach) / 4 + 46)} 842H${n(to + (i * reach) / 4 + 46)}Z`;
  const pane = (i, r) => {
    const at = (c, y) => [to + (c * reach) / 4 + (y - 752) * 0.52, y];
    const [a, b] = r ? [799, 842] : [752, 793];
    return outline([at(i + 0.04, a), at(i + 0.93, a), at(i + 0.93, b), at(i + 0.04, b)]);
  };
  return k.under(false, () =>
    [0, 1, 2, 3]
      .map((i) =>
        onTheFloor
          ? path(pane(i, 0) + pane((i + 1) % 4, 1), colours[i], night ? 0.26 : 0.62)
          : path(
              beam(i),
              down([colours[i], 0, night ? 0.16 : 0.34], [colours[i], 1, night ? 0.03 : 0.08])
            )
      )
      .join('')
  );
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { halo, under, box, glow } = k;
    const plan = plans[wide ? 'wide' : 'square'];
    const { left, top, width } = plan;
    const [lx, ly] = plan.lamp;
    const { x, sun } = plan.window;
    const corners = under(false, () =>
      box(
        left,
        top,
        width,
        910 - top,
        0,
        glow(['#120f38', 0.5, 0], [night ? '#120f38' : '#8b86d0', 1, night ? 0.5 : 0.2])
      )
    );
    const light = night
      ? halo(
          lx,
          ly + 20,
          430,
          400,
          ['#ffdf9c', 0.8],
          ['#e0a58c', 0.46, 0.3],
          ['#9a6fb0', 0.22, 0.62]
        ) +
        halo(lx + 70, 780, 470, 96, ['#ffd9a0', 0.34], ['#d99a9c', 0.18, 0.5]) +
        halo(x, sun, 260, 240, ['#7f95ff', 0.4])
      : halo(x + 40, sun, 440, 340, ['#fffbea', 0.95], ['#fff8ec', 0.5, 0.4]) +
        halo(x + 330, 800, 460, 90, ['#fff6dc', 0.75]);
    const art =
      hall(k, plan) +
      corners +
      light +
      windowed(k, plan) +
      fallen(k, plan) +
      under(0.42, () => portrait(k, plan)) +
      under('#cdc9ee', () => postBoxes(k, plan, t)) +
      door(k, plan, t) +
      under(0.3, () => boots(k, plan)) +
      under(0.42, () => mat(k, plan)) +
      stairs(k, plan) +
      fallen(k, plan, true) +
      lamp(k, plan, t) +
      (night ? halo(lx, ly + 60, 300, 300, ['#ffd98a', 0.16]) : '');
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
