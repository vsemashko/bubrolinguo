// A small café in a Polish town in December. By day the light of the snow comes in through the shop
// window, in the evening the lamps above the bar take over, and the cakes have a light of their own.
// The bar is always on the right and the street on the left. The wide stage has a longer street, and
// room for the whole glass case, the table and the coat stand at its edges.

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
const dusk = [0.2, 0.4, 0.5];
const bulb = [1.06, 0.66, 0.24];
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
  const dark = color('#4a3a3c');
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
          [night ? '#06222e' : '#7a4420', 0.5, 0],
          [night ? '#06222e' : '#7a4420', 1, night ? 0.4 : 0.24],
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

/** Where things are: on the square, and on the wide stage. Things stand at x, y, size. */
const plans = {
  square: {
    area: [0, 0, 900, 908],
    bar: 474,
    dado: 520,
    glass: [174, 118, 262, 318],
    street: { tree: -82, lamp: -28, man: 34 },
    counter: [474, 536, 260],
    machine: [592, 538, 0.9],
    plume: [668, 352],
    cakes: [820, 796, 0.96],
    board: [646, 214, 0.86],
    lamps: [
      [514, 236, 0.92],
      [778, 224, 0.92],
    ],
    stand: [104, 786, 1],
    table: [226, 800, 0.95],
    pool: [580, 806, 380, 60],
  },
  wide: {
    area: [-230, 240, 1360, 640],
    bar: 566,
    dado: 600,
    glass: [-96, 306, 452, 246],
    street: { tree: -166, lamp: -98, man: -26 },
    counter: [566, 540, 320],
    machine: [706, 542, 1],
    plume: [790, 336],
    cakes: [992, 796, 1],
    board: [1012, 370, 0.9],
    lamps: [
      [468, 392, 0.94],
      [874, 390, 0.86],
    ],
    stand: [-142, 800, 1.04],
    table: [-52, 808, 1],
    pool: [560, 806, 560, 60],
  },
};

// The big surfaces have evening colours of their own: petrol and sea green, never grey.
const walls = ({ night }) =>
  night
    ? {
        paper: ['#0f4d60', '#1f7a7f'],
        stripe: '#0b3f52',
        tiles: ['#0a3a4c', '#14606a'],
        joint: '#0a2f3d',
        glaze: '#3f9c98',
        dado: ['#125765', '#0c3e4e'],
        rail: ['#c98a52', '#7f5344'],
        base: ['#2f8085', '#175260'],
        floor: ['#2c6d78', '#164658'],
        shade: '#07222e',
        corner: '#052430',
      }
    : {
        paper: ['#fbe8c6', '#fff6e2'],
        stripe: '#f3d9ab',
        tiles: ['#3f8a8c', '#5aa3a1'],
        joint: '#2b6a70',
        glaze: '#8cc7c0',
        dado: ['#4c9594', '#2f7479'],
        rail: ['#eeb878', '#c4803f'],
        base: ['#fffaf0', '#e8d9bd'],
        floor: ['#fbeed8', '#e3c9a2'],
        shade: '#2f5a5c',
        corner: '#e0a050',
      };

/** Cream paper around the window, sea green tiles behind the bar, terrazzo on the floor. */
function room(k, plan) {
  const { path, box, down, night } = k;
  const { bar, dado } = plan;
  const [left, top, width] = plan.area;
  const right = left + width;
  const c = walls(k);
  const bricks = () =>
    k.pattern(
      46,
      48,
      k.line('M0 1H46M0 25H46M1 1V25M24 25V49', c.joint, 2.5, 0.5) +
        k.line('M6 5H38M29 29H46M0 29H15', c.glaze, 2, night ? 0.22 : 0.4)
    );
  const grooves = () =>
    k.pattern(
      46,
      900,
      k.line('M20 0V900', c.joint, 2.5, 0.4) + k.line('M23 0V900', c.glaze, 1.5, night ? 0.2 : 0.35)
    );
  const [warm, cool, pale] = night
    ? ['#e0a673', '#5fb3ae', '#a9d6cf']
    : ['#e2a06a', '#6fb0aa', '#fffaf0'];
  const chips = () =>
    k.pattern(
      230,
      76,
      path(
        'M14 14l12-4l9 6l-9 5zM96 40l11-3l6 5l-10 5zM176 62l9-3l8 4l-9 5zM196 12l8-2l5 4l-8 3z',
        warm,
        night ? 0.3 : 0.5
      ) +
        path(
          'M58 8l9-2l6 5l-10 3zM150 26l10-2l4 5l-11 3zM36 54l9-4l9 5l-10 4zM214 44l7-3l6 4l-7 4z',
          cool,
          night ? 0.32 : 0.42
        ) +
        path(
          'M118 12l6-3l5 4l-6 3zM72 62l10-3l7 5l-10 4zM8 38l7-2l5 4l-8 3zM136 56l8-2l4 4l-8 3z',
          pale,
          night ? 0.22 : 0.7
        )
    );
  return k.under(
    false,
    () =>
      box(left, top, bar - left, dado - top, 0, down(...c.paper)) +
      box(
        left,
        top,
        bar - left,
        dado - top,
        0,
        k.pattern(64, 40, box(0, 0, 32, 40, 0, c.stripe)),
        0.42
      ) +
      box(bar, top, right - bar, 720 - top, 0, down(...c.tiles)) +
      box(bar, top, right - bar, 720 - top, 0, bricks()) +
      box(left, dado, bar - left, 160, 0, down(...c.dado)) +
      box(left, dado, bar - left, 160, 0, grooves()) +
      box(left, dado - 8, bar - left, 16, 0, down(...c.rail)) +
      box(left, dado + 8, bar - left, 8, 0, c.shade, 0.3) +
      box(left, 680, width, 30, 0, down(...c.base)) +
      box(left, 708, width, 200, 0, down(...c.floor)) +
      box(left, 720, width, 188, 0, chips()) +
      box(left, 708, width, 10, 0, c.shade, 0.22)
  );
}

/** A round spot of the width of the pen. */
const spot = (x, y) => `M${short(x)} ${short(y)}v.1`;

/** Large flakes in no hurry. They leave at the bottom and come back at the top. */
function snow(k, t, [x, y, w, h]) {
  const high = h + 30;
  const fall = (count, turns, first) =>
    range(count)
      .map((i) => {
        const seed = first + i;
        const across = (w * ((seed * 0.382) % 1) + 9 * swing(t, 1, seed * 0.27) + w) % w;
        const down = (high * ((seed * 0.618 + turns * t) % 1) + high) % high;
        return spot(x + across, y - 15 + down);
      })
      .join('');
  return (
    k.line(fall(Math.round(w / 17), 1, 2), '#ffffff', 4.5, 0.75) +
    k.line(fall(Math.round(w / 24), 2, 71), '#ffffff', 8, 0.95)
  );
}

const outsides = ({ night }) =>
  night
    ? {
        sky: ['#131c52', '#3a3f8e', '#a57fb6'],
        walls: ['#5a4a8c', '#3f4f8c', '#6a5490', '#47508f'],
        roof: '#262b63',
        snow: '#aab4ea',
        shade: '#7480c4',
        pane: '#262c62',
        lit: '#ffd483',
        fir: ['#2c5a6a', '#1c3f55'],
        iron: '#1d2454',
      }
    : {
        sky: ['#9fcbe0', '#d3e6ea', '#fdebd2'],
        walls: ['#eeb594', '#a9cdc6', '#f3d08c', '#e9a99c'],
        roof: '#b56a55',
        snow: '#ffffff',
        shade: '#c3d9e8',
        pane: '#66858f',
        lit: '#ffe6a8',
        fir: ['#5f9c80', '#3f7a69'],
        iron: '#48606c',
      };

/** He has stood there since the morning. For him the coffee is iced, and the cup was free. */
function snowman(k, c) {
  const { path, oval, line, solid, under, night } = k;
  const ball = night ? ['#c9d1f6', '#7f8bd0'] : ['#ffffff', '#c2d8ea'];
  return under(
    false,
    () =>
      line(
        'M42-52Q62-62 70-80M-40-50Q-58-52-68-40M-60-46L-66-54',
        night ? '#3a2f58' : '#7a5642',
        5
      ) +
      solid(
        'M0-84C34-84 54-60 54-32C54-6 36 14 0 14C-36 14-54-6-54-32C-54-60-34-84 0-84Z',
        ball[0],
        ball[1],
        9,
        5
      ) +
      solid(
        'M4-146C28-146 42-130 42-110C42-90 26-76 4-76C-18-76-34-90-34-110C-34-130-20-146 4-146Z',
        ball[0],
        ball[1],
        7,
        5
      ) +
      line('M0-48v.1M2-28v.1', night ? '#2a2858' : '#4a4a52', 7) +
      // The cup from the bar, upside down
      line('M-23-150C-42-152-40-172-21-170', night ? '#2a6f7c' : '#2f7a7e', 6) +
      solid(
        'M-30-136C-27-160-20-176-8-180H18C30-176 36-158 38-134Q4-126-30-136Z',
        night ? '#3c8f98' : '#4fa39f',
        night ? '#1f5a6a' : '#2f7a7e',
        6,
        0
      ) +
      line('M-31-136Q4-125 39-134', night ? '#a9d6d2' : '#fff6e2', 6) +
      line('M-28-80Q4-66 36-80', night ? '#a8434f' : '#e0584e', 13) +
      line('M-18-74Q-26-58-22-44', night ? '#a8434f' : '#e0584e', 12) +
      line('M-25-54L-15-52', night ? '#e8b48c' : '#ffe2b8', 4) +
      oval(5, -114, 4.2, 5.2, '#2f2a3a') +
      oval(26, -114, 4.2, 5.2, '#2f2a3a') +
      oval(6.5, -116, 1.5, 1.5, '#ffffff') +
      oval(27.5, -116, 1.5, 1.5, '#ffffff') +
      path('M12-108Q14-102 20-101L46-104Q26-112 12-108Z', night ? '#d97a3c' : '#f08a3a') +
      line('M4-94Q12-88 22-92', '#4a4a58', 2.8) +
      // The iced coffee
      line('M76-124L72-98', night ? '#e0788a' : '#ef7f7a', 3.5) +
      path('M58-108H88L83-66Q82-62 78-62H68Q64-62 63-66Z', c.snow, 0.5) +
      path(
        'M61-96Q73-100 85.5-96L82-67Q82-64 78-64H68Q64-64 63.5-67Z',
        night ? '#8a5a4c' : '#b87a4a'
      ) +
      path('M59.5-104Q73-112 86.5-104L85.5-93Q73-88 61-93Z', night ? '#ecc9b0' : '#ffefd6') +
      line('M68-84v-6M76-78v-6', '#ffffff', 5, 0.5) +
      line('M58-108H88', '#ffffff', 2.5, 0.8)
  );
}

/** The other side of the street. 0 0 is the middle of the lower edge of the glass. */
function street(k, plan) {
  const { path, box, line, halo, down, at, night } = k;
  const { tree, lamp, man } = plan.street;
  const wide = plan.glass[2] > 300;
  const c = outsides(k);
  // Left edge, width, height, and the shape of the gable.
  const houses = [
    [-240, 78, 124, 'roof'],
    [-162, 68, 158, 'steps'],
    [-62, 72, 134, 'roof'],
    [10, 62, 166, 'gable'],
    [72, 82, 126, 'roof'],
    [154, 66, 152, 'steps'],
  ].filter(([x]) => wide || (x > -150 && x < 130));
  let [panes, lit, caps] = ['', '', ''];
  const house = ([x, w, h, kind], i) => {
    const top = -40 - h;
    const wall = c.walls[i % 4];
    const eave = top + 34;
    const [body, cap] = {
      roof: [
        path(`M${x - 5} ${eave}L${x + 14} ${top}H${x + w - 14}L${x + w + 5} ${eave}Z`, c.roof) +
          box(x + w - 28, top - 16, 11, 26, 2, wall),
        `M${x - 3} ${eave - 6}L${x + 11} ${top + 3}Q${x + 14} ${top - 7} ${x + 22} ${top - 6}H${x + w - 20}Q${x + w - 10} ${top - 6} ${x + w - 9} ${top + 4}Q${x + w - 15} ${top + 17} ${x + w - 26} ${top + 9}Q${x + w - 38} ${top + 24} ${x + 32} ${top + 12}Q${x + 20} ${top + 30} ${x + 14} ${top + 22}Q${x + 6} ${eave + 2} ${x - 3} ${eave - 6}ZM${x + w - 30} ${top - 14}q0-7 7-7t8 7Z`,
      ],
      steps: [
        path(
          `M${x} ${eave + 1}V${top + 26}H${x + 12}V${top + 12}H${x + 23}V${top}H${x + w - 23}V${top + 12}H${x + w - 12}V${top + 26}H${x + w}V${eave + 1}Z`,
          wall
        ),
        `M${x - 3} ${top + 27}q0-7 7-7h9v7ZM${x + 10} ${top + 13}q0-7 6-7h8v7ZM${x + 20} ${top + 1}q0-9 8-9h${w - 56}q8 0 8 9ZM${x + w - 10} ${top + 13}q0-7-6-7h-8v7ZM${x + w + 3} ${top + 27}q0-7-7-7h-9v7Z`,
      ],
      gable: [
        path(
          `M${x} ${eave + 8}V${eave + 4}L${x + w / 2} ${top}L${x + w} ${eave + 4}V${eave + 8}Z`,
          wall
        ),
        `M${x - 6} ${eave + 8}L${x + w / 2 - 4} ${top - 5}q4-4 8 0L${x + w + 6} ${eave + 8}q-4 6-9 1L${x + w / 2} ${top + 10}L${x + 3} ${eave + 9}q-5 5-9-1Z`,
      ],
    }[kind];
    // A row of windows, and in the evening one or two of them light up again.
    const from = x + w / 2 - 26.5;
    const floors = range(Math.floor((h - 46) / 32)).map((r) => eave + 20 + 32 * r);
    panes += floors.map((y) => `M${from} ${y}h13m7 0h13m7 0h13`).join('');
    lit += floors
      .map((y, j) => `M${from} ${y}` + ['h13m27 0h13', 'm20 0h13', 'h13'][(i + 2 * j) % 3])
      .join('');
    caps += cap;
    return box(x, eave, w, h - 34, 0, wall) + body;
  };
  const fir =
    path(
      'M0-138C8-118 20-108 32-102C24-98 22-96 18-95C28-80 38-74 48-69C38-64 34-63 28-62C38-44 48-36 60-30Q0-10-60-30C-48-36-38-44-28-62C-34-63-38-64-48-69C-38-74-28-80-18-95C-22-96-24-98-32-102C-20-108-8-118 0-138Z',
      down(...c.fir)
    ) +
    path(
      'M0-140C6-124 14-114 24-107Q12-98 2-110Q-10-98-22-108C-13-115-6-126 0-140ZM-42-71Q-28-79-19-91Q-14-78-2-82Q10-76 18-90Q28-78 40-71Q26-60 14-70Q-2-60-14-70Q-30-60-42-71Z',
      c.snow,
      0.92
    ) +
    line(
      'M-26-46v.1M2-52v.1M30-44v.1M-8-88v.1M10-32v.1M-42-34v.1M14-100v.1',
      night ? '#ffd27a' : '#f0a63e',
      7
    ) +
    line('M-10-40v.1M20-60v.1M-20-62v.1M46-35v.1M4-122v.1', night ? '#ff8d7a' : '#e0584e', 7) +
    path(
      'M0-156L5-145L17-144L8-136L11-125L0-131L-11-125L-8-136L-17-144L-5-145Z',
      night ? '#ffe39a' : '#f6b84a'
    );
  return (
    box(-260, -330, 520, 340, 0, down(...c.sky)) +
    (night
      ? line(
          'M-214-214v.1M-96-226v.1M-40-206v.1M52-232v.1M132-214v.1M-72-292v.1M34-300v.1M96-276v.1',
          '#f3ecff',
          3.4
        )
      : '') +
    houses.map(house).join('') +
    path(caps, c.snow) +
    line(panes, c.pane, 19, night ? 1 : 0.75, '99') +
    (night ? line(lit, c.lit, 19, 1, '99') : '') +
    path('M-260-46Q-180-60-90-48T80-48T260-52V20H-260Z', c.snow) +
    path('M-260-20Q-150-36-30-22T260-26V20H-260Z', c.shade, 0.6) +
    at(tree, 8, fir, 0, 0.94) +
    (night ? halo(tree, -58, 90, 96, ['#ffcf8a', 0.34]) : '') +
    line(`M${lamp} 4V-116`, c.iron, 6) +
    line(`M${lamp - 9}-114H${lamp + 9}`, c.iron, 5) +
    (night ? halo(lamp, -134, 84, 84, ['#ffe6ae', 0.85], ['#ffb98a', 0.28, 0.45]) : '') +
    path(
      `M${lamp - 9}-116L${lamp - 13}-146H${lamp + 13}L${lamp + 9}-116Z`,
      night ? '#fff3c8' : '#fff6de'
    ) +
    path(`M${lamp - 17}-145Q${lamp}-170 ${lamp + 17}-145Z`, c.iron) +
    path(`M${lamp - 17}-150Q${lamp}-176 ${lamp + 17}-150Q${lamp}-156 ${lamp - 17}-150Z`, c.snow) +
    at(man, 2, snowman(k, c), 0, 0.98)
  );
}

/** The shop window with its string of lights: it is December. */
function shopWindow(k, t, plan) {
  const { path, box, line, clip, solid, under, night, across, down, at } = k;
  const [x, y, w, h] = plan.glass;
  const [edge, dark, lit] = night
    ? [['#4fa09b', '#1c5966'], '#0c3543', '#e8a56a']
    : [['#3c8d8d', '#246468'], '#1b4d53', '#7fc4bb'];
  const wall = under(false, () => walls(k));
  const r = 14;
  const hole = `M${x} ${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h}H${x}Z`;
  // The string hangs in even bows from hook to hook.
  const bows = Math.round(w / 88);
  const bow = (w + 20) / bows;
  const sag = (u) => y + 6 + 84 * u * (1 - u);
  const bulbs = range(bows * 3).map((i) => {
    const u = ((i % 3) + 0.5) / 3;
    return [x - 10 + bow * (Math.floor(i / 3) + u), sag(u) + 6];
  });
  const tones = night ? ['#ffe09a', '#ff9d7d', '#9be0cf'] : ['#f6b548', '#e8695a', '#4fa89c'];
  const lights = () =>
    tones
      .map((tone, j) =>
        line(
          bulbs
            .filter((_, i) => (i + Math.floor(i / 3)) % 3 === j)
            .map(([bx, by]) => spot(bx, by))
            .join(''),
          tone,
          11
        )
      )
      .join('');
  const rope = `M${x - 10} ${y + 6}` + `q${short(bow / 2)} 42 ${short(bow)} 0`.repeat(bows);
  return under(false, () =>
    [
      box(x - 26, y - 20, w + 64, h + 40, 20, wall.shade, 0.24),
      solid(
        `M${x - 24} ${y - 8}Q${x - 24} ${y - 26} ${x - 6} ${y - 26}H${x + w + 6}Q${x + w + 24} ${y - 26} ${x + w + 24} ${y - 8}V${y + h + 8}H${x - 24}Z`,
        across(...edge),
        dark,
        5,
        0
      ),
      line(
        `M${x - 19} ${y + h - 4}V${y - 8}Q${x - 19} ${y - 21} ${x - 6} ${y - 21}H${x + w}`,
        lit,
        3,
        0.7
      ),
      box(x - 7, y - 7, w + 14, h + 28, r + 6, dark),
      clip(
        hole,
        at(x + w / 2, y + h, street(k, plan)) +
          snow(k, t, plan.glass) +
          path(
            [
              [0.62, 0.12],
              [0.8, 0.05],
            ]
              .map(([from, wide]) => [x + w * from, w * wide, 0.62 * h].map(short))
              .map(([from, wide, lean]) => `M${from} ${y}h${wide}l-${lean} ${h}h-${wide}Z`)
              .join(''),
            night ? '#ffcf85' : '#ffffff',
            night ? 0.07 : 0.2
          )
      ),
      // Snow in the corners of the glass
      path(
        `M${x} ${y + h}v-34q8 20 34 22t52 12ZM${x + w} ${y + h}v-26q-10 14-28 16t-40 10Z`,
        night ? '#b9c3f0' : '#ffffff',
        0.9
      ),
      line(rope, night ? '#0c3543' : '#2f6b62', 3),
      night ? line(bulbs.map(([bx, by]) => spot(bx, by)).join(''), '#ffc27a', 24, 0.2) : '',
      lights(),
      night
        ? ''
        : line(bulbs.map(([bx, by]) => spot(bx - 1.5, by - 2)).join(''), '#ffffff', 3.4, 0.8),
      box(x - 34, y + h + 18, w + 68, 12, 6, wall.shade, 0.3),
      solid(
        `M${x - 34} ${y + h}H${x + w + 34}Q${x + w + 42} ${y + h} ${x + w + 42} ${y + h + 8}V${y + h + 16}Q${x + w + 42} ${y + h + 24} ${x + w + 34} ${y + h + 24}H${x - 34}Q${x - 42} ${y + h + 24} ${x - 42} ${y + h + 16}V${y + h + 8}Q${x - 42} ${y + h} ${x - 34} ${y + h}Z`,
        down(...(night ? ['#d39a62', '#9a6046'] : ['#f3c288', '#dd9d58'])),
        night ? '#6b4240' : '#ae6c34',
        0,
        8
      ),
    ].join('')
  );
}

/** A plume that never stops rising: the bends of the ribbon travel up. */
function steam(k, x, y, t, height, width) {
  const { path, down } = k;
  const steps = range(9).map((i) => i / 8);
  const middle = (u) => width * 1.3 * u * Math.sin(tau * (1.1 * u - 3 * t));
  const wide = (u) => width * (0.2 + 0.75 * u) * Math.sqrt(1 - u ** 2);
  const edge = [
    ...steps.map((u) => [x + middle(u) - wide(u), y - height * u]),
    ...steps.reverse().map((u) => [x + middle(u) + wide(u), y - height * u]),
  ];
  const [first, ...rest] = [...edge, edge[0]].map((p, i) => {
    const next = edge[(i + 1) % edge.length];
    return [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2]].map((q) => q.map(short).join(' '));
  });
  return k.under(false, () =>
    path(
      `M${first[1]}` + rest.map((q) => 'Q' + q.join(' ')).join(''),
      down(['#ffffff', 0, 0], ['#ffffff', 0.4, 0.62], ['#ffffff', 0.8, 0.85], ['#ffffff', 1, 0.5])
    )
  );
}

/** The heart of the house. Two gauges and a coffee bean, and yes, it knows what it looks like. */
function machine(k) {
  const { path, box, oval, line, solid, stamp, across, down, at } = k;
  const chrome = down('#ffffff', '#dbe7e8', '#8fa7ae', '#d3e0e1', '#6f8b93');
  const tube = across('#8ba3aa', '#ffffff', '#c3d3d6', '#6f8b93');
  const small =
    '<path d="M-15-24H15C15-9 11 0 5 0H-5C-11 0-15-9-15-24Z"/>' +
    '<path d="M13-19C25-22 25-5 10-7" fill="none" stroke-width="4" stroke="#8a5a34" stroke-opacity=".6"/>' +
    '<path d="M-10-19Q-9-10-6-5" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".7"/>';
  const ticks = range(7).map((i) => {
    const a = Math.PI * (0.85 + (i * 1.3) / 6);
    return spot(12.5 * Math.cos(a), 12.5 * Math.sin(a));
  });
  const gauge =
    oval(0, 0, 23, 23, chrome) +
    oval(0, 0, 17, 17, '#fffaf0') +
    line(ticks.join(''), '#7d949b', 2.6) +
    line('M0 2L7-7', '#e0584e', 3) +
    oval(0, 2, 6, 6, '#33464d') +
    oval(2, -0.5, 1.8, 1.8, '#ffffff');
  const group =
    box(-18, -108, 36, 18, 4, tube) +
    line('M-6-76L-7-66M6-76L7-66', '#7a4a2c', 3.5) +
    line('M-16-84L-50-70', '#5a3420', 13) +
    line('M-18-86L-47-74', '#c98a52', 6) +
    box(-25, -93, 50, 16, 7, chrome) +
    box(-11, -80, 22, 8, 3, '#7d949b');
  const both = (x, y) => [
    [-x, y, 0, 1],
    [x, y, 0, 1],
  ];
  return (
    line('M-88-6V-2M88-6V-2', '#3f565e', 15) +
    path('M-98-124H98V-36H-98Z', down('#35525b', '#5f7d84')) +
    stamp(small, [
      [-46, -39, 0, 1, '#fff3dc'],
      [46, -39, 0, 1, '#fff3dc'],
    ]) +
    stamp(group, both(46, 0)) +
    solid(
      'M-108-42H108Q116-42 116-34V-16Q116-6 106-6H-106Q-116-6-116-16V-34Q-116-42-108-42Z',
      chrome,
      '#6f8b93',
      0,
      4
    ) +
    box(-100, -41, 200, 7, 3.5, '#33464d') +
    line('M-92-37.5H92', '#8fa7ae', 2.5, 0.8, '7 5') +
    // Steam wand
    line('M108-104Q132-106 131-84L125-46', tube, 8) +
    line('M125-48L124-40', '#33464d', 9) +
    solid(
      'M-118-122V-148Q-118-186-82-186H82Q118-186 118-148V-122Q118-106 104-106H-104Q-118-106-118-122Z',
      down('#bfe8dc', '#7fcabc', '#58aba2'),
      '#3a8580',
      6,
      5
    ) +
    box(-121, -119, 242, 14, 7, chrome) +
    line('M-107-142Q-107-176-78-177H-6', '#ffffff', 6, 0.75) +
    line('M8-177H22', '#ffffff', 6, 0.75) +
    stamp(gauge, both(44, -147)) +
    at(0, -140, oval(0, 0, 12, 9, '#7a4a2c') + line('M-10 1Q-3-5 1 0T10-1', '#d9a066', 2.5), -14) +
    stamp(small, [
      [-78, -190, 0, 1, '#fff3dc'],
      [-36, -190, 0, 1, '#eaa35e'],
      [6, -190, 0, 1, '#fff3dc'],
      [48, -190, 0, 1, '#2f7a7e'],
      [-57, -213, 0, 0.94, '#fff3dc'],
      [-15, -213, 0, 0.94, '#e8786a'],
    ]) +
    line('M-100-186V-200M88-186V-200', '#9fb4ba', 4) +
    line('M-102-201H90', '#e6efef', 5) +
    line('M-102-199.5H90', '#8fa7ae', 1.5)
  );
}

/** The bar: a cream front with ribs, and a thick top of caramel wood. */
function counter(k, [x, y, w]) {
  const { box, solid, under, shadow, down, pattern, night, line } = k;
  const rib = () =>
    pattern(
      30,
      900,
      box(0, 0, 30, 900, 0, night ? '#c79f6e' : '#f3e2c0') +
        box(0, 0, 9, 900, 0, night ? '#f0c98c' : '#fff6e2') +
        box(23, 0, 7, 900, 0, night ? '#8a7060' : '#dcc297')
    );
  return (
    shadow(x + w / 2, 762, w / 2 + 40, 16, 0.5) +
    under(
      false,
      () =>
        box(x, y + 14, w, 748 - y, 0, rib()) +
        box(
          x,
          y + 14,
          w,
          748 - y,
          0,
          down(
            ['#2f3a3c', 0, 0.28],
            ['#2f3a3c', 0.14, 0],
            ['#2f3a3c', 0.75, 0],
            ['#2f3a3c', 1, night ? 0.6 : 0.2]
          )
        ) +
        box(x, 736, w, 26, 4, night ? '#143f4b' : '#2f7479') +
        line(`M${x + 8} 712H${x + w}`, night ? '#c98f55' : '#c98a3f', 8) +
        line(`M${x + 8} 710H${x + w}`, night ? '#ffd996' : '#ffe6b0', 2.5)
    ) +
    under(0.62, () =>
      solid(
        `M${x - 6} ${y}H${x + w}V${y + 26}H${x - 6}Q${x - 16} ${y + 26} ${x - 16} ${y + 16}V${y + 10}Q${x - 16} ${y} ${x - 6} ${y}Z`,
        '#eab273',
        '#a8652f',
        0,
        9
      )
    )
  );
}

/** Pączki, a poppy seed roll and gingerbread hearts. One of the pączki is asleep and has ears. */
function cakes(k) {
  const { path, line, oval, solid, box, at } = k;
  const bun =
    '<path d="M-27-13C-27-29-14-34 0-34C14-34 27-29 27-13C27-3 16 0 0 0C-16 0-27-3-27-13Z" fill="#b8672c"/>' +
    '<path d="M-27-15Q0-4 27-15L27-10Q0 1-27-10Z" fill="#f6d79a"/>' +
    '<path d="M-26-19C-23-31-12-35 0-35C12-35 23-31 26-19C22-12 18-15 14-17C9-10 3-10-1-16C-6-9-12-10-15-16C-19-12-24-14-26-19Z"/>' +
    '<path d="M-14-26Q-8-31 2-31" fill="none" stroke="#fff" stroke-width="3.5" stroke-opacity=".85"/>' +
    '<path d="M2-24l5 2M-8-22l4-2M12-26l4 3" fill="none" stroke="#f08a3a" stroke-width="3"/>';
  const heart =
    '<path d="M0-3C-17-14-25-24-21-34C-17-43-5-43 0-34C5-43 17-43 21-34C25-24 17-14 0-3Z"/>' +
    '<path d="M0-8C-13-17-19-25-16-33C-12-39-4-38 0-29C4-38 12-39 16-33C19-25 13-17 0-8Z" fill="none" stroke="#fff6ea" stroke-width="3" stroke-dasharray=".1 5"/>' +
    '<path d="M-5-23Q0-17 5-23" fill="none" stroke="#fff6ea" stroke-width="3"/>';
  const mouse =
    oval(-15, -29, 8, 8, '#a8a0aa') +
    oval(-15, -29, 4.5, 4.5, '#f2b3aa') +
    path('M-27-12C-28-28-14-33 0-33C15-33 27-27 27-12C27-3 16 0 0 0C-16 0-26-3-27-12Z', '#bdb4bb') +
    path(
      'M-22-22C-14-34 14-36 24-20C20-14 15-20 10-18C5-14 0-20-5-20C-10-18-17-15-22-22Z',
      '#ffffff',
      0.92
    ) +
    oval(-5, -30, 8.5, 8.5, '#a8a0aa') +
    oval(-5, -30, 5, 5, '#f2b3aa') +
    line('M-20-10Q-17-7-14-10M-27-9v.1', '#4a3f48', 2.8) +
    line('M22-3C36-1 40-12 33-19', '#eaa39b', 4);
  const torte =
    path('M-15 0H15Q10-6 9-15H-9Q-10-6-15 0Z', '#f1e2c8') +
    box(-46, -20, 92, 7, 3.5, '#fffaf0') +
    box(-39, -57, 78, 38, 5, '#fff1da') +
    box(-39, -47, 78, 7, 0, '#8a4a30') +
    box(-39, -33, 78, 7, 0, '#8a4a30') +
    path(
      'M-41-52Q-41-62-32-62H32Q41-62 41-52V-46Q36-40 31-47Q24-34 17-46Q9-38 3-47Q-6-32-14-46Q-22-40-28-47Q-35-38-41-46Z',
      '#ef8f86'
    ) +
    line('M-26-66v.1M0-67v.1M26-66v.1', '#c9333a', 12) +
    line('M-28-68v.1M-2-69v.1M24-68v.1', '#ffffff', 3.4, 0.8);
  const slice = (x) =>
    at(
      x,
      -193,
      path('M-23-36L25-30V0H-23Z', '#f8d48a') +
        path('M-23-36L25-30V-22L-23-27Z', '#fff3d2') +
        box(-23, -6, 48, 6, 1, '#b8743a') +
        path('M-23-37Q-8-43 25-31L-23-35Z', '#ffffff')
    );
  const swirl = range(20).map((i) => {
    const [a, far] = [0.8 * i, 0.64 * i];
    return `${short(-28 + 0.9 * far * Math.cos(a))} ${short(-19 + 1.15 * far * Math.sin(a))}`;
  });
  const roll =
    solid('M-34 0C-46-4-46-36-30-38H28C46-36 46-4 32 0Z', '#e2a45c', '#a86a34', 0, 6) +
    oval(-28, -19, 16, 19, '#f3cf92') +
    line('M' + swirl.join('L'), '#5a4050', 3.4) +
    path('M-20-38H28Q40-37 42-26Q34-20 28-28Q20-16 12-28Q2-18-6-28Q-12-22-14-32Z', '#fffaf0');
  return { bun, heart, mouse, torte, slice, roll };
}

/** The glass case on the floor, 250 wide and 374 high, with a light of its own. */
function glassCase(k) {
  const { path, box, line, solid, down, under, stamp, at, halo, night, shadow } = k;
  const inside = 'M-114-112V-306Q-114-350-70-350H70Q114-350 114-306V-112Z';
  const [pink, white, brown] = ['#f4a3a0', '#fff6ea', '#7d4630'];
  const board = (y) =>
    box(-114, y, 228, 7, 0, '#ffffff', 0.75) + box(-114, y + 7, 228, 4, 0, '#c08a52', 0.35);
  const goods = ({ bun, heart, mouse, torte, slice, roll }) =>
    stamp(bun, [
      [-82, -272, 0, 1, white],
      [-26, -272, 0, 1, pink],
      [84, -272, 0, 1, white],
      [-54, -302, 0, 0.96, brown],
    ]) +
    at(29, -272, mouse) +
    at(-60, -193, torte) +
    slice(24) +
    slice(82) +
    at(-58, -121, roll) +
    stamp(heart, [
      [20, -121, -4, 1, '#b0683a'],
      [66, -120, 5, 1, '#a35a32'],
      [97, -122, 12, 0.7, '#c27a44'],
    ]);
  return (
    shadow(0, -6, 150, 18, 0.55) +
    under(0.3, () =>
      solid(
        'M-124-108H124V-14Q124-4 114-4H-114Q-124-4-124-14Z',
        '#3d9292',
        '#1f5a5f',
        7,
        5,
        line('M-104-84H-8V-26H-104ZM12-84H104V-26H12Z', '#8fd0c6', 3, 0.5) +
          box(-120, -16, 240, 14, 0, '#17464c', 0.6)
      )
    ) +
    under(false, () =>
      path(
        inside,
        down(...(night ? ['#fff0bd', '#ffd994', '#f3b56e'] : ['#fff9e8', '#fbe9c4', '#f3d49c']))
      )
    ) +
    under(night ? '#ffeccf' : 0, () => board(-272) + board(-193) + goods(cakes(k))) +
    under(false, () =>
      [
        line('M-104-338H104', '#ffffff', 7, 0.95),
        path(
          'M-60-350H-22L-114-196V-262ZM114-226V-172L64-112H22ZM-6-350H10L-114-142V-168Z',
          '#ffffff',
          night ? 0.16 : 0.3
        ),
        line(
          'M-114-112V-306Q-114-350-70-350H70Q114-350 114-306V-112',
          night ? '#e9b877' : '#d9a869',
          7
        ),
        line('M-117-120V-306Q-116-352-72-353H40', '#fff3d8', 2.5, 0.8),
      ].join('')
    ) +
    under(
      0.6,
      () =>
        solid(
          'M-126-122H126Q132-122 132-116V-108Q132-102 126-102H-126Q-132-102-132-108V-116Q-132-122-126-122Z',
          '#eab273',
          '#a8652f',
          0,
          8
        ) +
        solid('M-84-370H84Q92-370 92-362V-352H-92V-362Q-92-370-84-370Z', '#eab273', '#a8652f', 0, 6)
    ) +
    (night ? halo(0, -220, 250, 230, ['#ffe2a0', 0.4], ['#ffc27a', 0.12, 0.5]) : '')
  );
}

/** What there is today, for everybody who cannot read yet either. */
function blackboard(k) {
  const { box, line, path, solid, under } = k;
  const chalk = (d, tone = '#fff6e2', width = 4) => line(d, tone, width, 0.92);
  return (
    box(-86, -48, 184, 112, 10, '#0f3a40', 0.3) +
    solid(
      'M-84-56H84Q92-56 92-48V48Q92 56 84 56H-84Q-92 56-92 48V-48Q-92-56-84-56Z',
      '#e6a866',
      '#9a5c2e',
      4,
      5
    ) +
    under(false, () => box(-80, -44, 160, 88, 4, k.night ? '#16343c' : '#2b4247')) +
    path('M-80 20Q-20-4 30 44H-80Z', '#ffffff', 0.06) +
    // A cup
    chalk('M-62-4H-18C-18 16-24 28-34 28H-46C-56 28-62 16-62-4ZM-18 2C-4-2-4 18-22 16M-68 34H-12') +
    chalk('M-50-14Q-56-20-50-26T-50-37M-32-14Q-38-20-32-26T-32-37', '#ffe0a8', 3.5) +
    // and a cake
    chalk('M18 28V6L66-6V28ZM18 6Q24-14 48-16Q62-16 66-6M18 17L66 12') +
    chalk('M48-24v.1', '#ff9b8e', 13) +
    chalk('M49-30Q52-38 60-38', '#a8dccb', 3.5) +
    chalk('M4-28C-2-33 1-38 4-34C7-38 10-33 4-28Z', '#ff9b8e', 3)
  );
}

/** A pendant lamp. 0 0 is the lower edge of its shade. */
function lamp(k) {
  const { line, solid, oval, under, night, box } = k;
  return (
    line('M0-400V-60', '#2b4a4e', 3.5) +
    box(-9, -72, 18, 18, 5, '#d9a24e') +
    under('#ffc9a0', () =>
      solid('M-14-58H14C36-52 52-32 54 0H-54C-52-32-36-52-14-58Z', '#eea65a', '#b8662f', 8, 0)
    ) +
    line('M-32-28Q-28-40-18-46', '#fff0d2', 5, 0.75) +
    under(
      false,
      () =>
        oval(0, 0, 54, 8.5, night ? '#fff0ba' : '#fbe6c4') +
        oval(0, 4, 13, night ? 12 : 10, '#fffaf0')
    )
  );
}

/** Whoever knitted the long scarf could not find the end. */
function coatStand(k) {
  const { line, solid, oval, shadow, at } = k;
  const wood = (d, width) =>
    line(d, '#a8683a', width) + at(-1.5, -1, line(d, '#dc9a5e', 0.6 * width));
  const long = 'M30-352C40-300 26-240 34-170C40-110 26-60 40-18C50 12 96-2 128 14S190 40 226 22';
  return (
    shadow(6, 2, 74, 12, 0.5) +
    wood('M0-34C-22-34-42-22-50-2M0-34C22-34 42-22 50-2M0-34C-4-20-6-6-6 8', 11) +
    wood('M0-34V-430', 14) +
    wood(
      'M0-330C-30-336-46-356-42-388M0-330C30-336 46-356 42-388M0-372C-22-380-30-398-26-424M0-372C22-380 30-398 26-424',
      9
    ) +
    line('M-42-390v.1M42-390v.1M-26-426v.1M26-426v.1', '#c57f45', 15) +
    // A hat with a bobble
    at(
      0,
      -424,
      solid('M-32 0C-34-36-16-52 0-52C16-52 34-36 32 0Z', '#3f9793', '#23656a', 6, 0) +
        line('M-16-38Q-20-20-18-6M0-46V-6M16-38Q20-20 18-6', '#8fd0c6', 3, 0.6) +
        solid(
          'M-34-12H34Q39-12 39-6V2Q39 8 34 8H-34Q-39 8-39 2V-6Q-39-12-34-12Z',
          '#fff3dc',
          '#dcc297',
          4,
          4
        ) +
        oval(0, -60, 14, 14, '#dcc297') +
        oval(-1.5, -61.5, 12, 12, '#fff3dc')
    ) +
    // A short mustard one
    solid(
      'M-52-372C-60-340-62-280-56-216H-30C-34-280-30-340-34-368Q-44-384-52-372Z',
      '#f0bb55',
      '#c0842e',
      6,
      0
    ) +
    line('M-52-216v14M-43-216v16M-34-216v14', '#f0bb55', 5) +
    line('M-57-246H-32M-57-256H-32', '#fff0c8', 4, 0.8) +
    // and the long one
    line(long, '#b84544', 28) +
    at(-2, -1, line(long, '#ee7263', 23) + line(long, '#ffe9cc', 23, 1, '13 34')) +
    line('M226 16l14-8M228 24l16-1M226 31l13 6', '#e8695a', 5)
  );
}

/** Hot chocolate with a lot on top, and a pączek that somebody could not wait for. */
function table(k, t) {
  const { path, line, solid, oval, shadow, down, at, under, halo, night } = k;
  const wood = (d, width) =>
    line(d, '#a8683a', width) + at(-1.2, -1, line(d, '#dc9a5e', 0.6 * width));
  const cup =
    oval(0, 0, 50, 8, '#d8b98c') +
    oval(0, -3, 50, 8, '#fffaf0') +
    line('M28-46C56-54 54-12 24-16', '#2f7a7e', 9) +
    solid('M-36-58H36C36-26 28-4 14-2H-14C-28-4-36-26-36-58Z', '#58aca6', '#2f7a7e', 7, 3) +
    oval(0, -58, 36, 8, '#2f7a7e') +
    oval(0, -57, 31, 6, '#6e3a24') +
    path('M-30-60C-34-72-22-78-14-76C-12-90 12-92 14-78C26-80 34-70 28-60Q0-50-30-60Z', '#fffaf0') +
    line('M-18-66Q-8-60 2-66M-2-79Q6-74 12-78', '#e3cfae', 3) +
    line('M-10-74l5 3M8-70l5-2M-20-68l3 2', '#8a4a30', 3.5) +
    line('M-26-46Q-25-28-17-17', '#ffffff', 5, 0.6);
  return (
    shadow(10, 0, 110, 13, 0.5) +
    wood('M108-8L100-76M52-8L58-76', 9) +
    wood('M112-76C128-150 134-216 104-226C74-232 64-190 60-96', 9) +
    wood('M106-90C114-150 114-196 98-200C82-200 76-160 74-92', 5) +
    solid('M126-84C126-92 40-92 40-84V-78C40-70 126-70 126-78Z', '#e0a062', '#94552f', 0, 6) +
    line('M0-6V-132', '#1f4e54', 15) +
    line('M-3-6V-132', '#4c9594', 4) +
    path('M-46 2C-44-10-14-10-10-28H10C14-10 44-10 46 2Q0 12-46 2Z', '#1f5a5f') +
    path('M-88-138C-88-118 88-118 88-138V-132C88-108-88-108-88-132Z', '#b98f62') +
    oval(0, -138, 88, 15, down('#fffdf6', '#e8dcc6')) +
    line('M-60-140Q-40-146-24-140T10-134M30-145Q46-138 66-139', '#b9c6c4', 2, 0.6) +
    at(-30, -138, cup) +
    at(
      54,
      -134,
      oval(0, 1, 29, 6, '#d8b98c') +
        oval(0, -1, 29, 6, '#fffaf0') +
        path('M-20-12C-20-26-8-29 2-28Q-1-22 5-19Q3-12 9-9Q8-4 12-2C4 1-20 1-20-12Z', '#b8672c') +
        path('M-20-13Q-8-6 9-9Q8-5 10-4Q-8 0-20-9Z', '#f6d79a') +
        path('M-19-16C-17-27-6-30 2-28Q-1-22 5-19Q4-16 5-14Q-2-10-6-16Q-13-8-19-16Z', '#fff6ea') +
        oval(6, -11, 4, 4, '#c9333a')
    ) +
    // A candle, for the evening
    at(
      26,
      -142,
      path('M-11-22H11L9 0Q0 4-9 0Z', night ? '#fff0c8' : '#d8ebe6', 0.7) +
        path('M-7-14H7L6-1Q0 2-6-1Z', '#fff6ea') +
        (night
          ? under(false, () => path('M0-28Q6-19 0-14Q-6-19 0-28Z', '#fff3b8')) +
            halo(0, -20, 74, 66, ['#ffe09a', 0.7], ['#ffb45e', 0.24, 0.4])
          : '')
    ) +
    steam(k, -40, -218, t, 84, 10) +
    steam(k, -20, -222, t + 0.4, 66, 8)
  );
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { halo, under, path, box, glow, down } = k;
    const plan = plans[wide ? 'wide' : 'square'];
    const { corner, rail } = walls(k);
    const [left, top, width, height] = plan.area;
    const [x, y, w, h] = plan.glass;
    const put = (thing, light, draw) => {
      const [px, py, size] = plan[thing];
      return under(night ? light : 0, () => k.at(px, py, draw(k, t), 0, size));
    };
    const lamps = (draw) => plan.lamps.map(draw).join('');
    // By day the snow outside shines in, four times for soft edges. In the evening it is the lamps.
    const beam = (i) =>
      path(
        `M${x + 20 - 14 * i} ${y + h + 24}H${x + w - 20 + 14 * i}L${x + w + 150 + 14 * i} 806H${x + 150 - 14 * i}Z`,
        down(['#fffbe8', 0, 0.1], ['#fffbe8', 1, 0.02])
      );
    const [px, py, pw, ph] = plan.pool;
    const light = night
      ? lamps(([lx, ly]) =>
          halo(
            lx,
            ly + 30,
            430,
            360,
            ['#ffe9a6', 0.8],
            ['#ffc566', 0.44, 0.17],
            ['#8fc98a', 0.27, 0.42],
            ['#2fb39c', 0, 1]
          )
        ) + halo(px, py, pw, ph, ['#ffd98e', 0.6], ['#e9b36c', 0.24, 0.5], ['#2fb39c', 0, 1])
      : halo(x + w / 2, y + h / 2, w * 0.95, h * 1.05, ['#ffffff', 0.85], ['#fffbee', 0.4, 0.6]) +
        range(4).map(beam).join('') +
        halo(x + w / 2 + 150, 796, w * 0.6, 44, ['#ffffff', 0.85], ['#fffbee', 0.5, 0.6]);
    const cone = ([lx, ly]) =>
      k.at(
        lx,
        ly,
        k.cone(
          'M-46 0H46L230 430H-230Z',
          0,
          -10,
          450,
          ['#ffeeb4', 0, 0.55],
          ['#ffd486', 0.25, 0.24],
          ['#ffc07a', 0.7, 0.08],
          ['#ffc07a', 1, 0]
        )
      );
    const haze = ([lx, ly]) =>
      halo(lx, ly + 6, 170, 140, ['#fff0c0', 0.62], ['#ffc97a', 0.18, 0.42]);
    const art =
      room(k, plan) +
      under(false, () =>
        box(left, top, width, height, 0, glow([corner, 0.5, 0], [corner, 1, night ? 0.5 : 0.22]))
      ) +
      under(false, () => box(plan.bar - 9, top, 18, 700 - top, 5, k.across(...rail))) +
      light +
      shopWindow(k, t, plan) +
      (night ? lamps(cone) : '') +
      put('board', '#f4cf9c', blackboard) +
      counter(k, plan.counter) +
      put('machine', '#f6dfc0', machine) +
      steam(k, ...plan.plume, t, 104, 13) +
      put('cakes', 0.3, glassCase) +
      k.stamp(
        lamp(k),
        plan.lamps.map(([lx, ly, size]) => [lx, ly, 0, size])
      ) +
      (night ? lamps(haze) : '') +
      put('stand', '#dcb8b0', coatStand) +
      put('table', '#e4bd9a', table);
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
