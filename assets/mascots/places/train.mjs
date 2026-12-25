// A compartment of an intercity train: a row of blue seats, luggage in the rack, and Poland behind the
// window. By day the low sun of an early winter morning shines in, in the evening the reading lamps are
// on and the lights of the villages pass by.
//
// The landscape has five planes. Each of them repeats, and in one round it moves by whole repeats, so
// the round closes. What is near is quick, and therefore soft and wide: nothing thin may flicker.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
/** A share between 0 and 1, without the nought. */
const part = (v) => String(n(v)).replace('0.', '.');
/** One decimal is enough for what moves, and shorter. */
const short = (v) => Math.round(v * 10) / 10;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const swing = (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift));

// What the dusk leaves of a colour (red, green, blue), and what the lamps add to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.36, 0.3, 0.56];
const bulb = [0.95, 0.66, 0.2];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour in the evening. The light on it is a share of the lamps, or a colour of its own. */
function evening(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const mixed = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * mixed[0] + 0.59 * mixed[1] + 0.11 * mixed[2];
  const full = mixed.map((v) =>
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
  const dark = color('#3a3560');
  const see = (v, of = '') => (v < 1 ? ` ${of}opacity="${part(v)}"` : '');
  function define(kind, body) {
    if (!paints.has(body)) paints.set(body, [kind, `${scope}-p${paints.size}`]);
    return `url(#${paints.get(body)[1]})`;
  }
  function mix(kind, way, stops) {
    const art = stops.map((stop, i) => {
      const [c, at = i / (stops.length - 1), opacity = 1] = [stop].flat();
      return `<stop offset="${part(at)}" stop-color="${color(c)}"${see(opacity, 'stop-')}/>`;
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
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${n(r)}"` : ''} fill="${color(fill)}"${see(opacity)}/>`,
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
          [night ? '#1c1244' : '#5a4a7a', 0.5, 0],
          [night ? '#1c1244' : '#5a4a7a', 1, night ? 0.4 : 0.24],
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

/** A round spot of the width of the pen. */
const spot = (x, y) => `M${short(x)} ${short(y)}v.1`;

/** Where things are: on the square, and on the wide stage. Things stand at x, y, size. */
const plans = {
  square: {
    area: [0, 0, 900, 908],
    glass: [138, 226, 624, 288],
    strip: [250, 178, 400],
    racks: [[30, 160, 840]],
    luggage: [
      ['teal', 128, 160, 1],
      ['rolls', 292, 160, 1],
      ['brown', 462, 160, 1],
      ['jars', 590, 160, 1],
      ['box', 672, 160, 1],
      ['pack', 772, 160, 1],
    ],
    lamps: [
      [66, 330],
      [834, 330],
    ],
    brake: [838, 246, 0.9],
    seats: [90, 270, 450, 630, 810],
    bird: [604, 274, 1],
    table: [772, 640, 1],
    trunk: [98, 806, 1],
  },
  wide: {
    area: [-230, 240, 1360, 640],
    glass: [104, 304, 772, 252],
    strip: [230, 266, 520],
    racks: [
      [-236, 410, 270],
      [946, 410, 190],
    ],
    luggage: [
      ['teal', -150, 410, 0.96],
      ['rolls', -36, 410, 0.88],
      ['jars', 994, 410, 0.92],
      ['brown', 1084, 410, 0.9],
    ],
    lamps: [
      [-178, 446],
      [14, 446],
      [966, 446],
      [1086, 446],
    ],
    picture: [-82, 468, 1],
    brake: [1026, 466, 1],
    seats: [-180, 0, 180, 360, 540, 720, 900, 1080],
    bird: [648, 380, 0.9],
    table: [962, 640, 1],
    trunk: [-132, 812, 1.04],
  },
};

// The big surfaces have evening colours of their own: violet and midnight blue, never grey.
const tones = ({ night }) =>
  night
    ? {
        wall: ['#3a2d74', '#6b4488'],
        seam: '#1d1450',
        trim: ['#8a6aa8', '#4f3a7c'],
        frame: ['#a58bc0', '#5a4688'],
        rubber: '#181040',
        seat: ['#4f7fd8', '#2d50a8', '#1a2c70'],
        side: ['#3a63bc', '#182a6c'],
        dots: '#8fb0ee',
        cover: ['#ffe3bd', '#b98fa8'],
        under: '#130f38',
        floor: ['#3b3a80', '#23225a'],
        fleck: '#6a68b4',
        curtain: ['#8a3f5a', '#f0a254', '#b45a50', '#e28f4c', '#74304f'],
        corner: '#150c3c',
        lamp: '#fff3cf',
      }
    : {
        wall: ['#ffefd2', '#fbe7cb'],
        seam: '#a08a78',
        trim: ['#f7dcae', '#d9a968'],
        frame: ['#ffffff', '#b7c9d2'],
        rubber: '#41566e',
        seat: ['#6ea0e6', '#4478c8', '#2c559c'],
        side: ['#4f82cf', '#274c8f'],
        dots: '#a9c8f4',
        cover: ['#fffdf6', '#e3dccb'],
        under: '#28405f',
        floor: ['#a9c3e2', '#7d9fcb'],
        fleck: '#dcebfa',
        curtain: ['#d08a34', '#f8c767', '#e0a044', '#f6c05c', '#b9742a'],
        corner: '#e2a65c',
        lamp: '#fff6e0',
      };

/** The wall with its panels, and the floor. */
function room(k, plan) {
  const { box, down, line, under, pattern } = k;
  const c = tones(k);
  const [left, top, width] = plan.area;
  const [x, y, w] = plan.glass;
  const right = left + width;
  const flecks = () =>
    pattern(
      64,
      30,
      line('M8 8h10M40 23h10', c.fleck, 3.5, 0.5) + line('M36 7h5M12 22h5', c.fleck, 3, 0.3)
    );
  return under(false, () =>
    [
      box(left, top, width, 780 - top, 0, down(...c.wall)),
      line(`M${x - 50} ${top}V780M${x + w + 50} ${top}V780`, c.seam, 3, 0.35),
      line(`M${x - 47} ${top}V780M${x + w + 53} ${top}V780`, '#ffffff', 2, k.night ? 0.12 : 0.7),
      line(`M${left} ${y - 58}H${right}`, c.seam, 3, k.night ? 0.3 : 0.22),
      box(left, 748, width, 160, 0, down(...c.floor)),
      box(left, 770, width, 138, 0, flecks()),
    ].join('')
  );
}

// ------------------------------------------------------------ what passes by
const lands = ({ night }) =>
  night
    ? {
        sky: ['#141a52', '#3a3a8c', '#8a5f9e', '#d98f8a'],
        hills: ['#5a559e', '#4a4790'],
        wood: '#35387c',
        hill: ['#7f84cc', '#5f63b0'],
        field: ['#8d95dc', '#5d64b4'],
        hedge: ['#4a4f9c', '#343a80'],
        bank: ['#6f78c4', '#454c98'],
        snow: '#c3caf6',
        wall: ['#6a5a98', '#585493'],
        roof: '#2f2f6e',
        pane: '#ffd987',
        tree: ['#8f9ae0', '#5259ac'],
        trunk: '#2c2a60',
        fir: ['#3f5f8c', '#2a4070'],
      }
    : {
        sky: ['#9cc6e4', '#d6e6ea', '#ffe6bf', '#ffd2a0'],
        hills: ['#b7cbe0', '#d3dbe4'],
        wood: '#8fb0c6',
        hill: ['#fffaf2', '#dfe6f2'],
        field: ['#fffdf8', '#d2deef'],
        hedge: ['#b9cbe0', '#93abc9'],
        bank: ['#ffffff', '#c3d3ea'],
        snow: '#ffffff',
        wall: ['#f7dcb0', '#f0bfa0'],
        roof: '#c0705a',
        pane: '#7690a6',
        tree: ['#e3eefa', '#8fb0d6'],
        trunk: '#7d6a6e',
        fir: ['#6fa394', '#4a7f80'],
      };

/** A house with snow on its roof, its door sill at 0 0. */
function cottage(k, c, tone, chimney = 1) {
  const { path, box } = k;
  return (
    box(chimney * 14 - 5, -62, 10, 22, 2, c.wall[1]) +
    path('M-30 0V-32H30V0Z', tone) +
    path('M-38-30L-22-58H22L38-30Z', c.roof) +
    path(
      'M-37-34L-23-58Q-20-64-14-63H14Q20-64 23-58L37-34Q30-28 24-36Q16-46 8-38Q-2-30-10-40Q-18-46-24-36Q-30-28-37-34Z',
      c.snow
    ) +
    path('M-20-22h12v13h-12ZM8-22h12v13h-12Z', c.pane)
  );
}

/** What the train passes. Every plane says how far it repeats, and how many times in one round. */
function planes(k) {
  const { path, line, oval, box, down, at, halo, stamp, night } = k;
  const c = lands(k);
  const fir = (x, y, size) =>
    at(
      x,
      y,
      path(
        'M0-92C8-74 16-66 24-62L14-58C22-46 30-40 38-36L22-32C30-20 38-14 46-8Q0 6-46-8C-38-14-30-20-22-32L-38-36C-30-40-22-46-14-58L-24-62C-16-66-8-74 0-92Z',
        down(...c.fir)
      ) +
        path(
          'M0-94C6-78 14-70 20-65Q10-60 2-68Q-8-58-20-65C-14-70-6-78 0-94ZM-30-38Q-18-44-12-54Q-4-44 4-50Q12-44 16-52Q22-44 32-37Q20-28 10-38Q-4-28-12-38Q-22-30-30-38Z',
          c.snow,
          0.9
        ),
      0,
      size
    );
  const round = (x, y, size) =>
    at(
      x,
      y,
      line('M0 0V-60M0-40L-20-62M0-48L18-70', c.trunk, 9) +
        path(
          'M-6-52C-34-46-56-64-48-88C-58-108-40-130-22-126C-14-148 20-148 26-126C46-128 58-108 48-92C58-70 36-48 8-54Z',
          down(...c.tree)
        ) +
        path(
          'M-50-94C-56-110-40-130-22-126C-14-148 20-148 26-126C44-130 56-112 50-96Q36-112 24-102Q8-122-8-106Q-24-118-32-98Q-42-104-50-94Z',
          c.snow,
          0.95
        ) +
        path(
          'M-14-66Q-34-62-40-76Q-20-70-14-80Q4-66 22-76Q30-66 42-74Q36-60 18-64Q2-54-14-66Z',
          c.trunk,
          0.16
        ),
      0,
      size
    );
  const church =
    path('M-34 0V-46H46V0Z', c.wall[0]) +
    path('M-40-44L-26-78H40L54-44Z', c.roof) +
    path(
      'M-39-48L-27-78Q-24-84-16-84H34Q40-84 42-78L53-48Q44-42 38-52Q28-64 18-54Q6-46-4-56Q-16-64-24-52Q-32-42-39-48Z',
      c.snow
    ) +
    path('M-50 0V-104H-16V0Z', c.wall[1]) +
    path(
      'M-55-102C-56-122-46-122-42-132Q-39-140-39-148H-27Q-27-140-24-132C-20-122-10-122-11-102Z',
      night ? '#3f6f94' : '#6fa9a0'
    ) +
    path(
      'M-54-108C-52-122-46-122-42-132L-33-150L-24-132C-20-122-14-122-12-108Q-22-120-30-112Q-42-122-54-108Z',
      c.snow,
      0.85
    ) +
    line('M-33-148V-172M-39-164H-27', night ? '#ffd987' : '#d9a24e', 3.5) +
    path(
      'M-38-70V-84a5 5 0 0 1 10 0V-70ZM-2-14V-28a5 5 0 0 1 10 0V-14ZM20-14V-28a5 5 0 0 1 10 0V-14Z',
      c.pane
    );
  // The line beside the track. On one of its poles the storks have their nest. They are in Africa
  // now, and somebody leaves the light on for them.
  const pole =
    line('M0 6V-142M-14-140L0-122L14-140', c.trunk, 8) +
    line('M-26-142H26', c.trunk, 6) +
    line('M-22-149v.1M0-149v.1M22-149v.1', c.snow, 7);
  const nest =
    line(
      'M-36-166L-16-154M36-168L14-154M-32-154H32M-40-160L-8-152M40-158L6-152',
      night ? '#4a3a66' : '#8a6248',
      5
    ) +
    path(
      'M-38-168C-34-150-22-146 0-146C22-146 34-150 38-168Q0-158-38-168Z',
      night ? '#5f4a78' : '#a87a55'
    ) +
    path('M-39-169Q-28-182-10-176T18-179T39-169Q18-161 0-163T-39-169Z', c.snow) +
    (night
      ? halo(2, -186, 50, 46, ['#ffe6a6', 0.9], ['#ffb070', 0.3, 0.45]) +
        box(-5, -194, 14, 18, 4, '#ffe9ae') +
        line('M-5-195H9M2-195V-200', '#2c2a60', 3.5)
      : '');
  const bale =
    oval(0, -30, 32, 30, night ? '#8a6a8c' : '#eec583') +
    line(
      'M-21-30a21 20 0 1 0 42 0a21 20 0 1 0-42 0M-9-30a9 9 0 1 0 18 0a9 9 0 1 0-18 0',
      night ? '#5f4a78' : '#c99a55',
      3.5,
      0.7
    ) +
    path('M-35-36Q-28-64 0-64T35-36Q22-50 6-42T-20-42T-35-36Z', c.snow);
  const wires = [-144, -132].map((y) => `M0 ${y}` + 'q225 46 450 0'.repeat(4)).join('');
  const ground = (d, paint) => path(d, paint);
  return [
    {
      repeat: 450,
      turns: 1,
      art: () =>
        ground(
          'M-1 10V-96C40-122 86-128 128-108C170-134 226-150 280-120C330-140 390-128 451-96V10Z',
          down(...c.hills)
        ) +
        ground(
          'M-1 10V-74Q14-92 28-78Q44-98 60-80Q76-94 92-78Q120-70 160-72Q176-90 192-76Q206-96 224-78Q240-92 256-76Q300-66 330-72Q346-92 362-76Q378-90 396-74Q420-82 451-74V10Z',
          c.wood,
          0.75
        ),
    },
    {
      repeat: 900,
      turns: 1,
      art: () =>
        ground(
          'M-1 10V-52C90-80 170-96 268-90C380-84 430-54 540-56C650-58 720-84 800-76C850-70 880-58 901-52V10Z',
          down(...c.hill)
        ) +
        fir(96, -58, 0.66) +
        fir(136, -64, 0.86) +
        at(204, -74, cottage(k, c, c.wall[0])) +
        at(292, -76, church, 0, 0.84) +
        at(392, -70, cottage(k, c, c.wall[1], -1)) +
        fir(446, -52, 0.8) +
        at(700, -62, cottage(k, c, c.wall[0], -1), 0, 0.92) +
        at(786, -66, cottage(k, c, c.wall[1]), 0, 1.02) +
        fir(846, -58, 0.7),
    },
    {
      repeat: 1800,
      turns: 1,
      art: () =>
        ground(
          'M-1 20V-30C200-52 380-24 600-34S1000-52 1240-30S1640-24 1801-30V20Z',
          down(...c.field)
        ) +
        line('M120-26Q420-6 720-20M1080-26Q1360-2 1700-14', c.hill[1], 7, 0.7) +
        line(wires, c.trunk, 2.6, 0.55) +
        stamp(pole, [
          [2, 4, 0, 1],
          [450, 4, 0, 1],
          [900, 4, 0, 1],
          [1350, 4, 0, 1],
        ]) +
        at(900, 4, nest) +
        round(190, -26, 0.98) +
        round(290, -22, 0.76) +
        fir(640, -28, 1.2) +
        fir(1030, -26, 1.4) +
        fir(1114, -22, 1.1) +
        round(1560, -20, 1.04) +
        // Hay for the winter
        stamp(bale, [
          [1216, -20, 0, 1],
          [1276, -14, 0, 0.8],
        ]),
    },
    {
      repeat: 900,
      turns: 4,
      art: () =>
        ground(
          'M-1 20V-24C40-30 70-50 120-46C160-68 214-64 240-42C300-30 350-22 420-24C500-24 540-34 590-50C640-70 700-60 730-40C790-26 850-20 901-24V20Z',
          down(...c.hedge)
        ) +
        ground(
          'M80-38C100-52 112-50 122-50C160-72 214-68 238-44Q204-56 170-48Q120-44 80-38ZM560-40C590-56 640-74 690-60Q716-52 730-40Q690-54 650-48Q600-46 560-40Z',
          c.snow,
          0.85
        ),
    },
    {
      repeat: 900,
      turns: 7,
      art: () =>
        ground('M-1 30V-14C120-10 200-44 330-40S560-14 660-22S840-20 901-14V30Z', down(...c.bank)),
    },
  ];
}

/** The landscape on its way. 0 0 is on the left, where the seats begin to hide it. */
function landscape(k, t, w) {
  const { stamp } = k;
  return planes(k)
    .map(({ repeat, turns, art }) => {
      const x = -repeat * ((turns * t) % 1);
      const copies = range(Math.ceil(w / repeat) + 1).map((i) => [short(x + repeat * i), 0, 0, 1]);
      return stamp(art(), copies);
    })
    .join('');
}

/** It has no ticket, but it has a suitcase, and it keeps up. */
function bird(k, t) {
  const { path, line, oval, at, box, night } = k;
  const [body, belly, wing, beak, bag] = night
    ? ['#7a5a86', '#d9b8bc', '#5a4274', '#ffb45e', '#c4505a']
    : ['#a9744f', '#fff0d8', '#85563a', '#f29a3c', '#e2584c'];
  const beat = 34 * swing(t, 26);
  const blow = 5 * swing(t, 13, 0.2);
  return at(
    0,
    8 * swing(t, 3),
    line('M-2 20L-4 34M8 20L6 34', beak, 3) +
      line('M-7 38Q-7 31 1 31T9 38', '#5a3a30', 3) +
      box(-14, 37, 31, 21, 5, bag) +
      line('M-6 38V57M9 38V57', '#ffe2b0', 2.6, 0.8) +
      path('M-20 2L-46-8Q-48 2-42 8L-20 12Z', wing) +
      path('M-26 2C-26-16-12-28 6-28C24-28 34-16 32-2C30 14 16 24 0 23C-16 22-26 14-26 2Z', body) +
      path('M-14 12C-6 0 16 4 31 2C28 16 14 24 0 23C-8 22-12 18-14 12Z', belly) +
      oval(20, -9, 8.5, 8, belly) +
      oval(21, -10, 3.8, 4.4, '#2c2430') +
      oval(22.4, -11.6, 1.4, 1.4, '#ffffff') +
      path('M30-10L44-4L30 1Q27-5 30-10Z', beak) +
      line(
        `M24 8Q8 13-6 6Q-20 ${short(-2 + blow)}-34 ${short(4 - blow)}T-56 ${short(blow)}`,
        night ? '#4f9a9c' : '#4fa89c',
        7
      ) +
      at(-4, -4, path('M8 4C2-8-12-14-30-12C-26 2-12 12 2 10Z', wing), beat)
  );
}

/** The window: a thick frame with round corners, the landscape, and the curtains. */
function carriageWindow(k, t, plan) {
  const { path, box, line, clip, solid, under, down, across, at, halo, oval, night } = k;
  const c = tones(k);
  const l = lands(k);
  const [x, y, w, h] = plan.glass;
  const outline = (grow, r) =>
    `M${x - grow + r} ${y - grow}H${x + w + grow - r}Q${x + w + grow} ${y - grow} ${x + w + grow} ${y - grow + r}V${y + h}H${x - grow}V${y - grow + r}Q${x - grow} ${y - grow} ${x - grow + r} ${y - grow}Z`;
  const [sx, sy] = [x + 0.27 * w, y + 0.42 * h];
  const stars = [0.06, 0.17, 0.33, 0.41, 0.56, 0.67, 0.88, 0.94].map((u, i) =>
    spot(x + u * w, y + 18 + ((i * 37) % 71))
  );
  const curtain = () =>
    path('M-10-8H64C62 60 52 116 22 158C30 190 34 230 36 300H-10Z', across(...c.curtain)) +
    line(
      'M8-4C8 60 6 110 4 150M26-4C26 60 20 110 10 152M46-4C44 60 34 114 16 154M8 176Q12 230 12 290M18 172Q24 230 26 290',
      c.curtain[4],
      3,
      0.4
    ) +
    line('M-8 160Q8 170 24 158', night ? '#ffd08a' : '#fff0cc', 9) +
    line('M-16-8H72', night ? '#c98f62' : '#c98a3f', 9) +
    line('M-16-10H72', night ? '#ffdca0' : '#ffe9bf', 3);
  return under(false, () =>
    [
      path(outline(30, 50), c.seam, 0.28),
      solid(outline(24, 46), down(...c.frame), night ? '#3a2c68' : '#8fa6b6', 5, 5),
      path(outline(8, 32), c.rubber),
      clip(
        outline(0, 26),
        box(x, y, w, h, 0, down(...l.sky)) +
          (night
            ? line(stars.join(''), '#f3ecff', 3.6, 0.9) +
              halo(sx, sy - 30, 90, 90, ['#b9b4ff', 0.6]) +
              oval(sx, sy - 30, 21, 21, '#fff2cc') +
              oval(sx - 6, sy - 35, 5, 5, '#ecd6a2', 0.7) +
              oval(sx + 7, sy - 25, 3.5, 3.5, '#ecd6a2', 0.7)
            : halo(
                sx,
                sy,
                250,
                190,
                ['#fffbe6', 1],
                ['#ffe9b4', 0.7, 0.25],
                ['#ffd79a', 0.25, 0.6]
              ) +
              oval(sx, sy, 27, 27, '#fffdf0') +
              path(
                `M${short(x + 0.56 * w)} ${y + 52}q8-22 32-16q16-24 46-10q26-6 30 14q24 0 22 14H${short(x + 0.55 * w)}ZM${short(x + 0.04 * w)} ${y + 40}q10-16 28-10q18-14 36 0q16-2 18 12Z`,
                '#ffffff',
                0.75
              )) +
          at(x, 526, landscape(k, t, w)) +
          at(plan.bird[0], plan.bird[1], bird(k, t), 0, plan.bird[2]) +
          path(
            `M${short(x + 0.7 * w)} ${y}h70l-150 ${h}h-70ZM${short(x + 0.83 * w)} ${y}h24l-150 ${h}h-24Z`,
            '#ffffff',
            night ? 0.06 : 0.16
          )
      ),
      line(
        `M${x + 1.5} ${y + h}V${y + 26}Q${x + 1.5} ${y + 1.5} ${x + 26} ${y + 1.5}H${x + w - 30}`,
        night ? '#c9b4e6' : '#ffffff',
        3,
        0.7
      ),
      at(x - 52, y - 20, curtain(), 0, 0.86, (h + 30) / 300),
      at(x + w + 52, y - 20, curtain(), 0, -0.86, (h + 30) / 300),
    ].join('')
  );
}

// ------------------------------------------------------------ luggage
/** Everything that travels along. Each thing stands on 0 0. */
const things = {
  teal: ({ solid, line, box }) =>
    line('M-16-76Q-16-88-6-88H6Q16-88 16-76', '#2f6a6e', 6) +
    solid(
      'M-56-76H56Q68-76 68-64V-12Q68 0 56 0H-56Q-68 0-68-12V-64Q-68-76-56-76Z',
      '#58aca6',
      '#2f7a7e',
      6,
      5
    ) +
    line('M-40-74V-2M40-74V-2', '#e6b878', 9) +
    box(-46, -46, 12, 12, 3, '#fff0cc') +
    box(34, -46, 12, 12, 3, '#fff0cc'),
  brown: ({ solid, line, box, path }) =>
    line('M-14-64Q-14-76-5-76H5Q14-76 14-64', '#7a4a2c', 6) +
    solid(
      'M-46-64H46Q56-64 56-54V-10Q56 0 46 0H-46Q-56 0-56-10V-54Q-56-64-46-64Z',
      '#d98c50',
      '#9a5a30',
      6,
      5
    ) +
    line('M-54-40H54', '#9a5a30', 3, 0.5) +
    box(-34, -46, 12, 13, 3, '#ffe0a0') +
    box(22, -46, 12, 13, 3, '#ffe0a0') +
    path('M0-8C-12-16-14-24-9-28Q-4-31 0-25Q4-31 9-28C14-24 12-16 0-8Z', '#fff0d8'),
  // Rolls of plans. One of them has been tasted.
  rolls: ({ line, oval, box, at }) => {
    const roll = (x, y, long, tone, shade, inner) =>
      at(
        x,
        y,
        box(-long / 2, -24, long, 24, 6, tone) +
          box(-long / 2, -9, long, 9, 4, shade, 0.6) +
          oval(-long / 2 + 2, -12, 7, 12, inner) +
          oval(-long / 2 + 2, -12, 3, 6, shade, 0.7)
      );
    return (
      roll(6, 0, 150, '#5f9ad2', '#2f649e', '#cfe3f4') +
      roll(-4, -22, 146, '#fff6e2', '#d2bb94', '#fffdf6') +
      roll(12, -44, 122, '#74abdc', '#2f649e', '#cfe3f4') +
      line('M-46-12q26-14 52 0M-46-10H10M-33-10v-5M-20-10v-7M-7-10v-5', '#dcecf8', 2.4, 0.9) +
      line('M30-70V-2M36-70V-2', '#e2584c', 5) +
      line('M33-70Q22-82 18-74T33-68Q46-82 50-74T33-68', '#e2584c', 4)
    );
  },
  // Whoever has been to see grandmother comes back with jars.
  jars: ({ line, path, oval, box }) => {
    const jar = (x, h, fill, lid) =>
      box(x - 19, -h, 38, h, 9, '#e8f4f0', 0.9) +
      box(x - 16, 8 - h, 32, h - 11, 7, fill) +
      line(`M${x - 11} ${14 - h}V-12`, '#ffffff', 4, 0.6) +
      path(
        `M${x - 23} ${4 - h}Q${x - 19} ${-h - 12} ${x} ${-h - 12}T${x + 23} ${4 - h}L${x + 15} ${1 - h}L${x + 8} ${6 - h}L${x} ${1 - h}L${x - 8} ${6 - h}L${x - 15} ${1 - h}Z`,
        lid
      ) +
      line(`M${x - 18} ${-h - 1}H${x + 18}`, '#fff6e2', 3);
    return (
      jar(-22, 58, '#a9c46a', '#e2584c') +
      line('M-30-14V-38M-20-12V-40M-12-16V-34', '#6f9444', 7) +
      jar(22, 48, '#c8404e', '#4f82cf') +
      oval(16, -14, 6, 6, '#e8707a') +
      oval(28, -22, 6, 6, '#e8707a')
    );
  },
  box: ({ solid, line }) =>
    solid('M-34-44H34V-6Q34 0 28 0H-28Q-34 0-34-6Z', '#f2a7a0', '#c96a6c', 6, 0) +
    solid(
      'M-34-58H34Q38-58 38-54V-46Q38-42 34-42H-34Q-38-42-38-46V-54Q-38-58-34-58Z',
      '#fff0dc',
      '#dcbf9c',
      0,
      5
    ) +
    line('M0-42V-2', '#fff0dc', 7) +
    line('M0-58Q-18-74-20-62T0-58Q18-74 20-62T0-58', '#e2584c', 4.5),
  pack: ({ solid, line, box }) =>
    line('M-10-82Q0-96 10-82', '#8a5a2c', 6) +
    solid(
      'M-40 0Q-48 0-46-12L-40-58Q-36-84-12-84H12Q36-84 40-58L46-12Q48 0 40 0Z',
      '#efb24c',
      '#b9782c',
      7,
      4
    ) +
    solid('M-38-52Q-34-76-12-78H12Q34-76 38-52Q38-44 0-44T-38-52Z', '#f8cc74', '#c98a38', 5, 3) +
    box(-22, -34, 44, 26, 7, '#d8953c') +
    line('M-16-50V-36M16-50V-36', '#8a5a2c', 5),
};

/** The rack: two tubes, brackets, and what lies on it. */
function rack(k, plan) {
  const { line, box, at, under, down, night } = k;
  const tube = night ? ['#c9b4e6', '#6a5496'] : ['#ffffff', '#8fa6b6'];
  const shelf = ([x, y, w]) =>
    box(x, y + 8, w, 22, 0, tones(k).seam, night ? 0.4 : 0.2) +
    line(`M${x + 34} ${y + 4}v26M${x + w - 34} ${y + 4}v26`, night ? '#8a72b4' : '#a9bcc8', 8) +
    box(x, y - 1, w, 11, 5.5, down(...tube));
  const rail = ([x, y, w]) =>
    line(`M${x + 34} ${y}v-26M${x + w - 34} ${y}v-26`, night ? '#8a72b4' : '#a9bcc8', 6) +
    line(`M${x + 8} ${y - 26}H${x + w - 8}`, night ? '#a58bc8' : '#c3d2da', 7) +
    line(`M${x + 8} ${y - 28}H${x + w - 8}`, night ? '#ffe2b8' : '#ffffff', 2.5);
  return (
    under(night ? '#c49ab0' : 0, () =>
      plan.luggage.map(([name, x, y, size]) => at(x, y, things[name](k), 0, size)).join('')
    ) + under(false, () => plan.racks.map((one) => shelf(one) + rail(one)).join(''))
  );
}

/** The mountains that everybody in a train has looked at. */
const picture = ({ box, path, solid, line, down, clip }) =>
  solid('M-74-34H74V34H-74Z', '#d9a566', '#9a6838', 3, 4) +
  clip(
    'M-66-27H66V27H-66Z',
    box(-66, -27, 132, 54, 0, down('#8fc6e6', '#fdeccb')) +
      path('M-66 27V6L-44-10L-30 2L-6-22L14-2L30-14L66 14V27Z', '#7fa3c4') +
      path(
        'M-6-22L-18-10L-10-12L-5-6L0-12L8-8ZM30-14L20-6L28-8L34-4L42-5ZM-44-10L-52-4L-44-6L-38-4Z',
        '#ffffff'
      ) +
      path('M-66 27V16Q-40 6-10 16T66 12V27Z', '#5f9c80') +
      line('M-66-14L66-2', '#4a5a70', 1.5) +
      box(-34, -10, 14, 11, 3, '#e2584c')
  );

/** Red, and everybody wonders what would happen. */
const brake = ({ box, line, solid, path }) =>
  box(-19, -22, 42, 52, 9, '#3a3560', 0.18) +
  solid(
    'M-12-26H12Q20-26 20-18V18Q20 26 12 26H-12Q-20 26-20 18V-18Q-20-26-12-26Z',
    '#f2ece0',
    '#c9bfae',
    4,
    4
  ) +
  box(-13, -18, 26, 7, 3.5, '#8fa6b6') +
  path('M-11-13H11L7 13Q6 18 0 18T-7 13Z', '#e2473f') +
  path('M4-13H11L7 13Q6 18 0 18Q4 4 4-13Z', '#a82c30', 0.6) +
  line('M-6-8L-4 8', '#ffb0a0', 3, 0.85);

/** A seat of 180, its foot at 0. All of them are one stamp. */
function seat(k) {
  const { box, path, line, down, across, night } = k;
  const c = tones(k);
  return (
    box(-84, -40, 168, 36, 4, c.under) +
    // The back, with its cheeks
    path('M-82-52V-226Q-82-262-48-262H48Q82-262 82-226V-52Z', down(...c.seat)) +
    path('M-82-52V-226Q-82-256-60-261Q-66-250-66-226V-52Z', c.seat[0], night ? 0.35 : 0.6) +
    path('M82-52V-226Q82-256 60-261Q66-250 66-226V-52Z', c.seat[2], 0.7) +
    line(
      'M-48-186h.1M-24-172h.1M0-186h.1M24-172h.1M48-186h.1M-48-158h.1M-24-144h.1M0-158h.1M24-144h.1M48-158h.1M-48-130h.1M0-130h.1M48-130h.1',
      c.dots,
      5.5,
      night ? 0.3 : 0.45
    ) +
    // The cloth for the head
    path(
      'M-52-258Q-50-264-40-264H40Q50-264 52-258L55-212Q48-204 41-212T27-212T14-212T0-212T-14-212T-27-212T-41-212T-55-212Z',
      down(...c.cover)
    ) +
    line('M-44-222H44', c.seat[1], 3, 0.6) +
    // The cushion
    path('M-86-86Q-86-106-66-106H66Q86-106 86-86V-52Q86-34 68-34H-68Q-86-34-86-52Z', c.seat[2]) +
    path(
      'M-86-86Q-86-106-66-106H66Q86-106 86-86Q86-66 66-66H-66Q-86-66-86-86Z',
      down(c.seat[0], c.seat[1])
    ) +
    line('M-62-98H40', '#ffffff', 4, night ? 0.16 : 0.4) +
    // The arm between two seats
    box(80, -150, 20, 104, 10, across(...c.side)) +
    box(77, -156, 26, 18, 9, night ? '#7f9ae0' : '#a9c8f0')
  );
}

/** Reading lamps on short arms. */
const lamp = ({ line, path, oval, under, night }) =>
  line('M0-20V-6', '#7f93a6', 6) +
  path('M-9-8Q-9-14 0-14T9-8L20 14H-20Z', '#5f7fae') +
  path('M9-8L20 14H6L1-14Q8-13 9-8Z', '#2f4a7c', 0.5) +
  under(false, () => oval(0, 14, 20, 5, night ? '#fff6d2' : '#fdf3dc'));

/** The table under the window, with all that a journey needs. */
function table(k) {
  const { box, line, path, oval, solid, shadow, at } = k;
  const cup =
    path('M-21-54H21L15 0H-15Z', '#fffaf0') +
    path('M7-54H21L15 0H4Z', '#cdbfae', 0.55) +
    path('M-19.5-38H19.5L16.5-12H-16.5Z', '#cf8a50') +
    path('M7-38H19.5L16.5-12H5Z', '#9a5a30', 0.5) +
    path('M0-17C-7-22-8-27-5-29Q-2-31 0-27Q2-31 5-29C8-27 7-22 0-17Z', '#fff0d8') +
    box(-24, -61, 48, 9, 4, '#5a3a30') +
    box(-19, -67, 38, 8, 4, '#7a5040');
  // An egg on the train: as it should be.
  const egg = (peeled) =>
    path(
      'M0-34C11-34 17-20 17-12C17-2 9 2 0 2C-9 2-17-2-17-12C-17-20-11-34 0-34Z',
      peeled ? '#ffffff' : '#f0c79c'
    ) +
    path('M0-34C11-34 17-20 17-12C17-2 9 2 0 2C10-6 10-22 0-34Z', '#b98a8a', 0.28) +
    (peeled
      ? path('M-17-14L-10-9L-4-16L3-9L9-15L17-12C17-2 9 2 0 2C-9 2-17-2-17-14Z', '#f0c79c')
      : line('M-7-24Q-10-18-10-13', '#ffffff', 3.5, 0.8));
  return (
    line('M-56 6L-30 86H30L56 6', '#8fa6b6', 9) +
    line('M-57 4L-31 84', '#dbe6ec', 3) +
    shadow(4, 8, 96, 12, 0.4) +
    solid(
      'M-88-14H88Q98-14 98-4V0Q98 10 88 10H-88Q-98 10-98 0V-4Q-98-14-88-14Z',
      '#f6d9a8',
      '#b98348',
      0,
      9
    ) +
    at(-50, -11, cup) +
    path('M-14-10L6-20H82L92-10Z', '#fffdf6') +
    at(16, -15, egg(false), -6) +
    at(46, -14, egg(true), 8) +
    oval(74, -25, 13, 12, '#e2473f') +
    oval(70, -30, 4, 3, '#ffffff', 0.7) +
    path('M74-36L68-39L72-34L66-32L74-32L81-32L77-35L80-39Z', '#5f9c56')
  );
}

/** The heaviest one stays on the floor. It was closed in a hurry. */
function trunk(k) {
  const { solid, line, box, path, shadow, oval, at } = k;
  return (
    shadow(6, -2, 86, 13, 0.55) +
    line('M-22-152V-170Q-22-178-14-178H14Q22-178 22-170V-152', '#5a4a6a', 8) +
    path('M62-58C84-62 96-48 92-26L74-28C76-38 70-42 62-42Z', '#fff6e2') +
    line('M74-60L70-42M88-52L78-38M94-38L77-33', '#3f6f64', 5) +
    solid(
      'M-52-152H52Q68-152 68-136V-22Q68-6 52-6H-52Q-68-6-68-22V-136Q-68-152-52-152Z',
      '#ee7263',
      '#b84544',
      7,
      5
    ) +
    line('M-40-148V-10M40-148V-10', '#b84544', 4, 0.5) +
    line('M-58-134Q-56-142-46-142', '#ffd2c4', 5, 0.8) +
    box(-46, -8, 18, 12, 5, '#4a4060') +
    box(28, -8, 18, 12, 5, '#4a4060') +
    // Where it has been: in the mountains, by the sea, in the woods
    oval(-8, -108, 25, 25, '#bfe0ee') +
    path('M-31-98L-14-122L-5-110L2-118L15-98Q6-84-8-83T-31-98Z', '#5f86a8') +
    path('M-14-122L-20-113L-14-115L-9-111L-5-110Z', '#ffffff') +
    at(
      6,
      -4,
      box(0, -72, 34, 34, 7, '#ffe2a0') +
        path('M4-55Q5-68 17-68T30-55Q17-50 4-55Z', '#d0503f') +
        path('M12-54H22L23-43Q17-40 11-43Z', '#fffaf0') +
        line('M12-60v.1M20-63v.1M24-57v.1', '#ffffff', 3.5),
      4
    ) +
    oval(-20, -42, 18, 18, '#fff0cc') +
    path('M-38-40Q-32-47-26-40T-14-40T-2-40Q-3-24-20-24T-38-40Z', '#3f8fb4') +
    path('M-20-57V-46H-31ZM-17-54V-46H-10Z', '#e2584c')
  );
}

export const place = {
  ms: 14000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { halo, under, path, box, glow, down } = k;
    const plan = plans[wide ? 'wide' : 'square'];
    const c = tones(k);
    const [left, top, width, height] = plan.area;
    const [x, y, w] = plan.glass;
    const put = (thing, light, draw) => {
      if (!plan[thing]) return '';
      const [px, py, size] = plan[thing];
      return under(night ? light : 0, () => k.at(px, py, draw(k, t), 0, size));
    };
    const [sx, sy, sw] = plan.strip;
    const strip = () =>
      box(sx - 8, sy - 8, sw + 16, 18, 9, night ? '#4f3a7c' : '#a9bcc8') +
      box(sx, sy - 3, sw, 10, 5, c.lamp);
    const pools = plan.lamps
      .map(([lx, ly]) =>
        halo(
          lx,
          ly + 60,
          190,
          170,
          ['#ffe2a6', 0.85],
          ['#ffae78', 0.42, 0.28],
          ['#d873a0', 0.18, 0.6]
        )
      )
      .join('');
    // The sun comes in low from the left, and lies on the seats and on the floor.
    const beam = (i) =>
      path(
        `M${x + 40 - 12 * i} 520H${x + w - 60 + 12 * i}L${x + w + 120 + 12 * i} 850H${x + 230 - 12 * i}Z`,
        down(['#fff8ea', 0, 0.07], ['#fff8ea', 1, 0.02])
      );
    const art =
      room(k, plan) +
      under(false, () =>
        box(
          left,
          top,
          width,
          night ? height : 748 - top,
          0,
          glow([c.corner, 0.5, 0], [c.corner, 1, night ? 0.6 : 0.3])
        )
      ) +
      (night
        ? pools +
          halo(sx + sw / 2, sy + 20, sw * 0.75, 120, ['#ffe2a6', 0.7], ['#ffae78', 0.26, 0.45])
        : halo(x + w / 2, y + 100, w * 0.8, 330, ['#fffaf0', 0.8])) +
      carriageWindow(k, t, plan) +
      rack(k, plan) +
      under(false, strip) +
      put('picture', '#e8b8a4', picture) +
      put('brake', '#f0c0b0', brake) +
      under(false, () =>
        k.stamp(
          seat(k),
          plan.seats.map((px) => [px, 772, 0, 1])
        )
      ) +
      (night
        ? plan.lamps
            .map(([lx, ly]) => halo(lx, ly + 90, 120, 130, ['#ffe2a6', 0.5], ['#ffae78', 0.2, 0.5]))
            .join('') +
          halo(x + w / 2, 556, w * 0.56, 90, ['#ffcf98', 0.42], ['#f79a86', 0.16, 0.55]) +
          halo(x + w / 2, 822, w * 0.62, 46, ['#ffc58e', 0.5], ['#e88a8c', 0.2, 0.55])
        : range(3).map(beam).join('') +
          halo(x + w / 2 + 170, 818, w * 0.52, 40, ['#fff9ea', 0.95], ['#fff3da', 0.55, 0.6])) +
      under(night ? '#e8b8a4' : 0, () =>
        k.stamp(
          lamp(k),
          plan.lamps.map(([lx, ly]) => [lx, ly, 0, 1])
        )
      ) +
      put('table', '#e2b2a6', table) +
      put('trunk', '#d8a0a8', trunk);
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
