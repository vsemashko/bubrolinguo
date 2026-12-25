// The living room of a flat that three friends rent on the second floor of an old tenement house by
// a river. It is February and the heating does not work, so the big old radiator is treated like a
// patient: scarf, hot-water bottle, stethoscope. (That one also helps to hear the neighbours, whose
// voices come through the pipe.) By day the light is white with snow and comes from the window on
// the left, in the evening it is gold and comes from the lamp on the right.
//
// It is drawn twice: on 900 × 900, and as a strip for a laptop (x -210 to 1110, y 260 to 864). The
// radiator is as high as it can be, because it has to look over the heads of the characters.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);

// What the dusk leaves of a colour (red, green, blue), and what the lamp adds to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.38, 0.29, 0.56];
const bulb = [0.74, 0.56, 0.06];
/** A colour in the evening, with this share of the light of the lamp. */
function evening(color, lamp) {
  const part = [1, 3, 5].map(
    (at, i) => parseInt(color.slice(at, at + 2), 16) * (dusk[i] + lamp * bulb[i])
  );
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) => Math.max(0, Math.min(255, Math.round(grey + 1.25 * (v - grey)))));
  return '#' + full.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Pens and paints for one frame. Colours are those of the day, and `under` tells what the evening does. */
function brushes(scope, night) {
  const paints = new Map();
  let shapes = 0;
  // In the evening: how much of the lamp falls on the thing that is being painted. False: its colours
  // are already those of the hour.
  let lamp = 0;
  const color = (c) => (night && lamp !== false && c[0] === '#' ? evening(c, lamp) : c);
  const dark = night ? '#1d1038' : '#54407a';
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
    /** One thing by day and another one in the evening. */
    by: (day, evening) => (night ? evening : day),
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
    line: (d, tone, width, opacity = 1) =>
      `<path d="${d}" fill="none" stroke="${color(tone)}" stroke-width="${n(width)}"${see(opacity)}/>`,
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
    /** A breath of light on the side of a thing that faces the light, a breath of shade on the other. */
    volume: () =>
      k.under(false, () =>
        mix('linearGradient', night ? 'x1="1" x2=".5" y2="1"' : 'x2=".5" y2="1"', [
          [night ? '#ffe0a0' : '#ffffff', 0, night ? 0.24 : 0.36],
          [night ? '#ffe0a0' : '#ffffff', 0.42, 0],
          [dark, 0.5, 0],
          [dark, 1, night ? 0.5 : 0.26],
        ])
      ),
    /** A chubby thing: its shade lies along the edge that is turned away from the light. */
    solid(d, fill, shade, x = 6, y = 6, art = '') {
      const id = `${scope}-s${shapes++}`;
      const copy = (tone, more = '') => `<use href="#${id}" fill="${color(tone)}"${more}/>`;
      return (
        `<clipPath id="${id}c"><path id="${id}" d="${d}"/></clipPath><g clip-path="url(#${id}c)">` +
        copy(shade) +
        copy(fill, ` x="${night ? x : -x}" y="${-y}"`) +
        art +
        copy(k.volume()) +
        '</g>'
      );
    },
    /** The same thing in many places: x, y, angle, size. */
    stamp(art, places) {
      const id = `${scope}-s${shapes++}`;
      const one = ([x, y = 0, angle = 0, size = 1]) =>
        `<use href="#${id}" transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${angle})` : ''}${size === 1 ? '' : ` scale(${size})`}"/>`;
      return `<defs><g id="${id}">${art}</g></defs>` + places.map(one).join('');
    },
    /** Light in the air, bright in the middle and gone at the edge. Stops: colour, opacity, place. */
    halo(x, y, rx, ry, ...stops) {
      const fade = [...stops, [stops.at(-1)[0], 0, 1]];
      const paint = () => k.glow(...fade.map(([c, opacity, at = 0]) => [c, at, opacity]));
      return k.under(false, () => k.oval(x, y, rx, ry, paint()));
    },
    /** The edge that faces the light: the window by day, the lamp in the evening. */
    gleam: (d, width = 3, opacity = 0.8) =>
      k.under(false, () => k.line(d, night ? '#ffd996' : '#ffffff', width, opacity)),
    shadow: (x, y, rx, ry, strength = 0.42) =>
      k.halo(x, y, rx, ry, [dark, strength], [dark, 0.6 * strength, 0.6]),
    dark,
  };
  return k;
}

/** Where the big surfaces begin and end. `hem` is the lower edge of the stucco. */
const spaces = {
  square: {
    left: 0,
    top: 0,
    width: 900,
    hem: 146,
    frames: [
      [372, 190, 340],
      [736, 190, 190],
    ],
  },
  wide: {
    left: -230,
    top: 240,
    width: 1360,
    hem: 360,
    frames: [
      [176, 388, 212],
      [838, 388, 250],
    ],
  },
};

/** Stucco under the ceiling, plaster with frames, a high skirting board, and parquet. */
function room(k, wide) {
  const { path, box, line, oval, down, pattern, at, by } = k;
  const { left, top, width, hem, frames } = spaces[wide ? 'wide' : 'square'];
  const [wall, shade, edge, stucco, cove, leaf, hollow, base, floor, wood] = by(
    [
      ['#c6bddd', '#b3a8d0', '#a599c4'],
      '#7d6da6',
      '#e9e3f4',
      ['#fffdf9', '#ebe3ef'],
      ['#e4dbec', '#cfc3de'],
      '#fffcf7',
      '#a898c2',
      ['#fbf6f4', '#d8cce0'],
      ['#efd6b2', '#d6ae86'],
      '#b07f5c',
    ],
    [
      ['#46306f', '#513474', '#3f2862'],
      '#22133f',
      '#7a5796',
      ['#8a649f', '#64457f'],
      ['#553a77', '#442c65'],
      '#8d68a3',
      '#2c1a4c',
      ['#7d5a94', '#4d3369'],
      ['#7a4d63', '#472b50'],
      '#2f1a3f',
    ]
  );
  // The leaves of the stucco, and under them a row of eggs.
  const palm =
    'M33 50C26 36 27 20 33 10C39 20 40 36 33 50ZM31 50C20 42 14 28 16 17C25 22 32 34 33 48ZM35 50C46 42 52 28 50 17C41 22 34 34 33 48ZM29 51C17 50 7 43 3 32C14 32 25 41 31 50ZM37 51C49 50 59 43 63 32C52 32 41 41 35 50Z';
  const leaves = () =>
    at(0, 2.5, path(palm, hollow, 0.55)) + path(palm, leaf) + oval(33, 51, 6, 4, leaf);
  const eggs = () => oval(11, 10, 8, 9, hollow, 0.5) + oval(11, 8, 7.5, 8.5, leaf);
  // Parquet: every row leans the other way.
  const rows = [700, 718, 743, 778, 826, 900];
  const x = (u, y) => Math.round(450 + u * (0.72 + (y - 700) / 210));
  const planks = rows.slice(1).flatMap((low, row) => {
    const high = rows[row];
    const lean = row % 2 ? 46 : -46;
    const half = Math.ceil((wide ? 700 : 470) / 52 / (0.72 + (low - 700) / 210) / 2) + 1;
    return range(2 * half).map((i) => {
      const u = 104 * (i - half) + (row % 2) * 6;
      return `M${x(u, high)} ${high}H${x(u + 52, high)}L${x(u + 52 + lean, low)} ${low}H${x(u + lean, low)}Z`;
    });
  });
  const frame = ([fx, fy, w], inset) =>
    `M${fx + inset} ${fy + inset}h${w - 2 * inset}V${640 - inset}h${2 * inset - w}Z`;
  const outline = (inset) => frames.map((f) => frame(f, inset)).join('');
  return k.under(false, () =>
    [
      box(left, hem - 20, width, 720 - hem, 0, down(...wall)),
      line(outline(0), shade, 2.5, 0.26),
      line(outline(3), edge, 3, 0.55),
      line(outline(13), shade, 1.6, 0.2),
      box(left, hem, width, 16, 0, shade, 0.16),
      box(left, top, width, hem - 80 - top, 0, down(...stucco)),
      box(left, hem - 82, width, 58, 0, down(...cove)),
      at(left, hem - 80, box(0, 0, width, 54, 0, pattern(66, 54, leaves()))),
      box(left, hem - 86, width, 6, 0, leaf),
      box(left, hem - 26, width, 20, 0, cove[1]),
      at(left, hem - 25, box(0, 0, width, 19, 0, pattern(22, 19, eggs()))),
      box(left, hem - 7, width, 8, 0, down(...stucco)),
      box(left, 652, width, 50, 0, down(...base)),
      box(left, 652, width, 4, 0, leaf, 0.8),
      box(left, 664, width, 2.5, 0, shade, 0.25),
      path(`M${left} 700H${left + width}V900H${left}Z`, down(...floor)),
      path(planks.join(''), wood, by(0.2, 0.34)),
      box(left, 700, width, 9, 0, wood, 0.42),
    ].join('')
  );
}

/** Snowflakes that fall in the window, `width` from the middle to each side and `height` high. */
const snow = (k, t, width, height) =>
  range(16)
    .map((i) => {
      const fall = ((1 + (i % 2)) * t + ((i * 7) % 16) / 16 + 0.02 * i) % 1;
      const x = (((i * 38 + 9) % 100) / 50 - 1) * width + 7 * Math.sin(tau * (t + i / 5));
      const r = 2 + 0.7 * (i % 3);
      return k.oval(x, (fall - 1) * (height + 12) + 6, r, r, '#ffffff', 0.92);
    })
    .join('');

/**
 * The river in the frost, and the houses on the other bank. All of their chimneys smoke. 0 0 is the
 * middle of the lower edge of the window.
 */
function view(k, t, height) {
  const { path, box, line, oval, down, halo, by } = k;
  const [sky, hill, walls, side, roof, pane, bank, water, ice, smoke] = by(
    [
      ['#8dbbe2', '#c3d8ef', '#f9dfe0'],
      '#aabfdc',
      ['#dd8f83', '#e9bb78', '#8fb8c4', '#d897ab', '#aa9bcf'],
      '#574f8a',
      '#ffffff',
      '#55659a',
      ['#ffffff', '#dbe6f5'],
      ['#8fb8d6', '#6f9ec6'],
      '#f4faff',
      '#ffffff',
    ],
    [
      ['#151c58', '#2f3a8c', '#7a68b4'],
      '#36408a',
      ['#5a4688', '#54508f', '#3d4c8b', '#614a8e', '#474388'],
      '#1f2258',
      '#a9b6ee',
      '#ffd27c',
      ['#8f9fe0', '#6272bd'],
      ['#28367f', '#1b2563'],
      '#8393d6',
      '#8f93d4',
    ]
  );
  // From the left: x, width, height, and which walls.
  const houses = [
    [-112, 40, 50, 0],
    [-72, 34, 66, 1],
    [-38, 44, 46, 2],
    [6, 34, 70, 3],
    [40, 40, 52, 4],
    [80, 36, 62, 1],
  ];
  const each = (draw) => houses.map(draw).join('');
  const windows = each(([x, w, h], i) =>
    range(Math.floor((h - 8) / 18))
      .map((row) => {
        const y = -62 - h + 8 + 18 * row;
        return `M${x + 8} ${y}h7v10h-7ZM${x + w - 15} ${y}h7v10h-7Z`;
      })
      .filter((_, row) => !k.night || (i + row) % 3)
      .join('')
  );
  return (
    box(-120, -height, 240, height, 0, down(...sky)) +
    (k.night
      ? halo(62, 24 - height, 60, 60, ['#aab4ff', 0.6]) +
        oval(62, 24 - height, 13, 13, '#fff4d2') +
        oval(67, 20 - height, 11, 11, '#4a55a6', 0.9)
      : halo(-40, -150, 150, 90, ['#fffaf2', 0.9])) +
    path('M-120-60V-104Q-70-140-20-116T60-128T120-112V-60Z', hill) +
    line('M-56-150Q-48-160-56-170T-50-192M24-154Q34-166 26-176T34-200', smoke, 7, 0.55) +
    houses.map(([x, w, h, tone]) => box(x, -62 - h, w + 1, h + 6, 0, walls[tone])).join('') +
    path(
      each(([x, w, h]) => `M${x + w - 5} ${-62 - h}h6v${h}h-6Z`),
      side,
      0.22
    ) +
    path(windows, pane) +
    path('M-61-148h9v16h-9ZM20-152h9v18h-9ZM92-140h8v14h-8Z', walls[0]) +
    path(
      each(
        ([x, w, h]) =>
          `M${x - 3} ${-60 - h}L${x + w / 2} ${-82 - h}L${x + w + 3} ${-60 - h}Q${x + w / 2} ${-68 - h} ${x - 3} ${-60 - h}Z`
      ) + 'M-63-148h13v-4h-13ZM18-152h13v-4h-13ZM90-140h12v-4h-12Z',
      roof
    ) +
    box(-120, -54, 240, 54, 0, down(...water)) +
    path('M-120-64Q-60-72-8-64T120-66V-50Q60-42 10-50T-120-46Z', down(...bank)) +
    path(
      'M-96-32l26-4l18 5l-12 6h-26ZM-22-38l20-2l12 4l-10 4h-18ZM34-24l30-4l20 6l-16 6h-30ZM-50-14l28-4l14 6l-14 6h-24ZM84-40l20-1v8l-14 1Z',
      ice
    )
  );
}

/** A frost flower: three feathers of ice that grow out of the lower left corner of a pane. */
function flower() {
  const feather = (angle, size) => {
    const a = (angle * Math.PI) / 180;
    // So far along the feather, and so far to its side
    const p = (along, off = 0) =>
      `${n(along * Math.sin(a) + off * Math.cos(a))} ${n(off * Math.sin(a) - along * Math.cos(a))}`;
    const barbs = range(6).map((i) => {
      const foot = size * (0.2 + 0.13 * i);
      const long = size * (0.27 - 0.036 * i);
      return `M${p(foot + 0.6 * long, -long)}Q${p(foot + 0.1 * long, -0.6 * long)} ${p(foot)}Q${p(foot + 0.1 * long, 0.6 * long)} ${p(foot + 0.6 * long, long)}`;
    });
    return `M0 0L${p(size)}${barbs.join('')}`;
  };
  return feather(10, 66) + feather(45, 86) + feather(80, 66);
}

/** The places of the window: the frame, the panes, the frost, and the middle of the lower edge. */
const windows = {
  square: {
    frame: [112, 184, 234, 326],
    panes: [
      'M138 212H222V284H138Z',
      'M236 212H320V284H236Z',
      'M138 300H222V496H138Z',
      'M236 300H320V496H236Z',
    ],
    foot: [229, 496],
    height: 300,
    frost: [
      [137, 497, 0, 1],
      [321, 497, -90, 1],
      [137, 299, 90, 0.95],
      [137, 285, 0, 0.7],
      [321, 285, -90, 0.6],
    ],
    corners: [
      [134, 500],
      [326, 500],
      [324, 300],
      [134, 208],
      [324, 208],
    ],
    paw: [276, 344],
    handle: 370,
  },
  wide: {
    frame: [-120, 384, 260, 212],
    panes: [
      'M-96 408H3V440H-96Z',
      'M17 408H116V440H17Z',
      'M-96 454H3V584H-96Z',
      'M17 454H116V584H17Z',
    ],
    foot: [10, 584],
    height: 180,
    frost: [
      [117, 585, -90, 0.9],
      [-97, 453, 90, 0.75],
      [117, 453, 180, 0.6],
      [-97, 441, 0, 0.4],
      [117, 441, -90, 0.4],
    ],
    corners: [
      [-98, 588],
      [118, 588],
      [118, 454],
      [-98, 408],
      [118, 408],
    ],
    paw: [50, 494],
    handle: 480,
  },
};

/** A tall old window with frost flowers. Somebody has melted a hole with a paw to look out. */
function windowed(k, t, wide) {
  const { path, box, line, oval, down, clip, at, halo, solid, stamp, by } = k;
  const { frame, panes, foot, height, frost, corners, paw, handle } =
    windows[wide ? 'wide' : 'square'];
  const [x, y, w, h] = frame;
  const [wood, seam, lip, cold, pad] = by(
    [['#fffdfa', '#ece4f0'], '#b3a5c9', '#cdbfdb', '#b4d0ee', '#7ea3d6'],
    [['#9a74ab', '#694a86'], '#2f1c50', '#50366f', '#c6cdff', '#2c3a88']
  );
  const print =
    path(
      'M-30-26C-14-40 18-40 32-26L36 40C16 28-12 32-34 34C-26 14-40-6-30-26Z',
      by('#f4faff', cold),
      by(0.9, 0.6)
    ) +
    oval(0, 9, 11, 9.5, pad) +
    line('M-15-4v.1M-5.5-13v.1M6.5-13v.1M16-4v.1', pad, 11);
  const glass = panes.join('');
  return k.under(false, () =>
    [
      box(x - 4, y - 6, w + 22, h + 20, 6, k.dark, 0.18),
      box(x, y, w, h, 5, down(...wood)),
      box(x + 11, y + 11, w - 22, h - 11, 3, lip),
      box(x + 16, y + 16, w - 32, h - 16, 3, down(...wood)),
      clip(
        glass,
        at(...foot, view(k, t, height) + snow(k, t, 108, height)) +
          corners
            .map(([cx, cy]) =>
              halo(cx, cy, 84, 84, [cold, by(0.95, 0.6)], [cold, by(0.6, 0.3), 0.55])
            )
            .join('') +
          at(...paw, print) +
          stamp(line(flower(), by('#ffffff', cold), 2.8, by(1, 0.85)), frost)
      ),
      line(glass, seam, 2.5, 0.65),
      solid(
        `M${x - 12} ${y - 14}H${x + w + 12}Q${x + w + 10} ${y - 2} ${x + w} ${y + 2}H${x}Q${x - 10} ${y - 2} ${x - 12} ${y - 14}Z`,
        wood[0],
        lip,
        0,
        5
      ),
      line(`M${x + w / 2} ${handle}v20`, by('#d9a441', '#ffcf7a'), 6),
      box(x - 14, y + h + 6, w + 28, 14, 6, k.dark, 0.25),
      solid(
        `M${x - 14} ${y + h - 12}H${x + w + 14}Q${x + w + 22} ${y + h - 12} ${x + w + 22} ${y + h - 4}V${y + h + 4}Q${x + w + 22} ${y + h + 12} ${x + w + 14} ${y + h + 12}H${x - 14}Q${x - 22} ${y + h + 12} ${x - 22} ${y + h + 4}V${y + h - 4}Q${x - 22} ${y + h - 12} ${x - 14} ${y + h - 12}Z`,
        wood[0],
        lip,
        0,
        8
      ),
    ].join('')
  );
}

/**
 * The beaver has put his bridge where it crosses the real river. The tram has to wait, because there
 * is a tennis ball on the line. 0 0 is the middle of its foot.
 */
function bridge(k) {
  const { path, line, box, oval, down } = k;
  const cable = (u) => -92 + 156 * u * (1 - u);
  const ropes = range(11).map((i) => {
    const u = (i + 1) / 12;
    return `M${n(-80 + 160 * u)} ${n(cable(u))}V-30`;
  });
  const bulbs = range(7).map((i) => `M${n(-80 + (80 * i) / 3)} ${n(cable(i / 6))}v.1`);
  const tower = (x) =>
    path(`M${x - 10} 0L${x - 7}-94H${x + 7}L${x + 10} 0Z`, down('#f3c98c', '#b97c48')) +
    box(x - 12, -100, 24, 9, 3, '#ffe2b0') +
    box(x - 11, -64, 22, 6, 2, '#ffe2b0') +
    box(x - 14, -8, 28, 9, 3, '#a86f42');
  return (
    line(
      `M-122-28Q-94-44-80-92Q0-14 80-92Q94-44 122-28${ropes.join('')}M-100-41V-28M100-41V-28`,
      '#c94f5c',
      2.4
    ) +
    path('M-37-34V-50Q-37-55-32-55H0Q5-55 5-50V-34Z', '#d9534a') +
    path('M-33-51h9v8h-9ZM-20-51h9v8h-9ZM-7-51h9v8h-9Z', '#dff1f6') +
    line('M-28-34v.1M-4-34v.1', '#46324e', 7) +
    oval(19, -43, 10, 10, '#d6df4e') +
    line('M12-50Q19-43 12-36M26-50Q19-43 26-36', '#fbffd8', 1.8) +
    path('M-124-29Q0-37 124-29V-19Q0-27-124-19Z', down('#ffdca4', '#c48a54')) +
    tower(-80) +
    tower(80) +
    (k.night
      ? k.halo(0, -56, 170, 90, ['#ffc37c', 0.5], ['#e88aa0', 0.2, 0.5]) +
        k.under(
          false,
          () => line(bulbs.join(''), '#ffb45c', 13, 0.45) + line(bulbs.join(''), '#fff0bc', 7)
        )
      : '')
  );
}

/** An old plush curtain that keeps the draught out, more or less. Its upper right corner is at 0 0. */
function curtain(k, long) {
  const { solid, line } = k;
  const waist = 0.66 * long;
  return (
    solid(
      `M-70 0H4C6 ${n(0.3 * long)}-8 ${n(0.5 * long)}-34 ${n(waist)}C-22 ${n(0.8 * long)}-20 ${n(0.92 * long)}-22 ${long}Q-46 ${long + 8}-70 ${long}Z`,
      '#cf8fae',
      '#9f6390',
      6,
      0,
      line(
        `M-12 0C-12 ${n(0.3 * long)}-24 ${n(0.5 * long)}-42 ${n(waist)}M-30 0C-30 ${n(0.3 * long)}-40 ${n(0.5 * long)}-52 ${n(waist)}M-50 0V${n(waist)}M-44 ${n(waist)}Q-34 ${n(0.8 * long)}-36 ${long}M-56 ${n(waist)}V${long}`,
        '#8d5484',
        4,
        0.42
      )
    ) +
    line('M-90 0H8', '#e0ae58', 7) +
    line('M10 0v.1', '#f3cd7c', 14) +
    line(`M-72 ${n(waist - 6)}Q-50 ${n(waist + 8)}-30 ${n(waist - 4)}`, '#f0bd58', 8)
  );
}

/**
 * Whose turn is it to clean? The beaver has a tick in every row, the otter has two, and the
 * spaniel has left a paw print in passing.
 */
function rota(k) {
  const { path, box, line, oval, at, by } = k;
  const face = (x, fur, ear, art) =>
    oval(x - 10, 17, 4.5, ear, fur) +
    oval(x + 10, 17, 4.5, ear, fur) +
    oval(x, 19, 11, 10, fur) +
    art;
  const eyes = (x) => line(`M${x - 4} 18v.1M${x + 4} 18v.1`, '#3a2233', 3);
  const ticks = [
    [54, 0],
    [54, 1],
    [54, 2],
    [54, 3],
    [20, 0],
    [20, 2],
  ];
  return at(
    0,
    0,
    k.under(false, () => path('M4 7H118L116 140H8Z', k.dark, by(0.18, 0.4))) +
      path('M0 0H112L110 132Q56 136 2 130Z', '#fffaf0') +
      line('M37 8V126M73 8V126M6 38H106M6 60H106M6 82H106M6 104H106', '#b9a9cc', 1.8, 0.8) +
      face(
        20,
        '#8a5236',
        4,
        oval(20, 23, 6, 4.5, '#ffd9b0') + path('M9 14Q20 4 31 14Z', '#d9434a') + eyes(20)
      ) +
      face(
        55,
        '#d8732c',
        4,
        oval(55, 23, 6, 4.5, '#ffc890') + path('M43 14Q46 5 57 6Q68 8 66 14Z', '#46384a') + eyes(55)
      ) +
      face(91, '#b8571f', 10, oval(91, 20, 5, 9, '#fff0dc') + eyes(91)) +
      line(ticks.map(([x, row]) => `M${x - 7} ${49 + 22 * row}l5 6l10-13`).join(''), '#4d9a72', 4) +
      oval(91, 97, 7, 5.5, '#a5705a') +
      line('M82 88v.1M88 84v.1M95 84v.1M101 88v.1', '#a5705a', 5.5) +
      box(40, -7, 32, 13, 2, '#f3cf7c', 0.85),
    -3
  );
}

/** The radiator: its highest point, the floor under its feet, and the width of a rib. */
const [crest, ground] = [392, 744];
const pitch = 37;

/**
 * The star of the room: cast iron, so many ribs, and beside them the pipe that comes from the flat
 * above and goes to the one below. 0 0 is the upper right corner of the ribs.
 */
function radiator(k, ribs) {
  const { path, box, line, oval, across, down, stamp, under, by, at } = k;
  const high = ground - crest;
  const long = ribs * pitch;
  // Enamel: white by day, and in the evening every rib has a golden edge.
  const [enamel, tube, groove, gap, bright, brass] = by(
    [
      ['#ffffff', '#fbf4ee', '#cfc1d8'],
      ['#ffffff', '#f3eaea', '#bcadcc'],
      '#b3a2c4',
      '#7d6b98',
      '#ffffff',
      ['#f4cf82', '#b98640'],
    ],
    [
      ['#77539a', '#bb8daa', '#ffe0ac'],
      ['#6b4a90', '#b98cab', '#ffe2b0'],
      '#5c3c7c',
      '#26143f',
      '#ffe9bc',
      ['#ffd27e', '#a96a3c'],
    ]
  );
  const rib = () =>
    path(
      `M-17 26C-17 6-10 0 0 0S17 6 17 26V${high - 38}C17 ${high - 24} 9 ${high - 18} 0 ${high - 18}S-17 ${high - 24}-17 ${high - 38}Z`,
      across(...enamel)
    ) +
    box(-5.5, 58, 11, high - 132, 5.5, groove) +
    box(-2.5, 60, 7.5, high - 136, 3.7, across(...enamel), 0.75) +
    // A little lily, as was the fashion when it was cast
    path(
      'M0 48C-3 40-11 40-11 31C-6 29-2 33-1 38C-4 28-3 20 0 14C3 20 4 28 1 38C2 33 6 29 11 31C11 40 3 40 0 48Z',
      groove,
      0.75
    ) +
    path(
      `M0 ${high - 62}C-9 ${high - 58}-9 ${high - 44} 0 ${high - 38}C9 ${high - 44} 9 ${high - 58} 0 ${high - 62}Z`,
      groove,
      0.6
    );
  const foot = () =>
    path(
      `M-15 ${high - 34}H15C13 ${high - 20} 14 ${high - 10} 20 ${high - 2}Q20 ${high + 3} 14 ${high + 3}H-14Q-20 ${high + 3}-20 ${high - 2}C-14 ${high - 10}-13 ${high - 20}-15 ${high - 34}Z`,
      across(...enamel)
    );
  const places = range(ribs).map((i) => [(i + 0.5) * pitch - long]);
  const [pipe, middle] = [39, 19];
  const ceiling = ribs > 7 ? 276 : 62;
  const collar = (y, w = 40, h = 16) =>
    box(pipe - w / 2, y - h / 2 - crest, w, h, 5, across(...tube)) +
    box(pipe - w / 2, y + h / 2 - 4 - crest, w, 4, 2, groove, 0.7);
  const hub = (y) => box(-6, y - 11, 52, 22, 6, down(bright, by('#c9bad4', '#6b4a82')));
  const lean = by(16, -16);
  return under(false, () =>
    [
      k.shadow(-long / 2 + 14, high + 2, long / 2 + 90, 20, 0.55),
      // What it throws on the wall
      box(-long + lean, 12, long, high - 60, 22, k.dark, 0.2),
      box(pipe - 14 + lean, ceiling + 86 - crest, 28, 640 - ceiling - 86, 0, k.dark, 0.2),
      // The pipe comes out of the ceiling and goes down through the floor.
      box(pipe - 14, ceiling - crest, 28, ground - ceiling, 0, across(...tube)),
      box(pipe - 8, ceiling - crest, 4.5, ground - ceiling, 2, bright, by(0.9, 0)),
      oval(pipe, high - 1, 27, 8, k.dark, 0.35),
      oval(pipe, high - 4, 25, 7.5, groove),
      oval(pipe, high - 7, 25, 7.5, across(...tube)),
      box(pipe - 14, high - 34, 28, 27, 3, across(...tube)),
      collar(ceiling + 4, 46),
      hub(44),
      hub(high - 52),
      collar(crest + 44, 38, 34),
      collar(crest + high - 52, 38, 34),
      // The ribs
      box(-long + 12, 30, long - 24, high - 78, 6, gap),
      box(-long + 14, 40, long - 28, 14, 6, across(...tube)),
      box(-long + 14, high - 70, long - 28, 14, 6, across(...tube)),
      stamp(foot(), [places[0], places[ribs - 1]]),
      stamp(rib(), places),
      box(-long, 0, long, high, 18, down([k.dark, 0.5, 0], [k.dark, 1, by(0.2, 0.3)])),
      k.night ? box(-long, 0, long, high, 18, across([k.dark, 0, 0.32], [k.dark, 0.8, 0])) : '',
      // The valve. Whoever turns it hears a knock, and that is all.
      at(
        middle,
        44,
        oval(2, 4, 21, 21, k.dark, 0.3) +
          line('M-15 0H15M0-15V15', by('#b83a44', '#a83a4c'), 6) +
          `<circle r="16.5" fill="none" stroke="${by('#dc4f50', '#ef6a56')}" stroke-width="8"/>` +
          line('M-14-9Q-9-16 0-17', bright, 2.5, 0.7) +
          oval(0, 0, 6, 6, down(...brass)),
        18
      ),
    ].join('')
  );
}

/** A drop that grows under the valve, and then it falls into the soup pot. */
function leak(k, t) {
  const { path, oval, line, at, solid, under } = k;
  const u = (2 * t + 0.2) % 1;
  const grown = Math.min(1, u / 0.7);
  const fall = Math.max(0, (u - 0.8) / 0.1);
  const drop = 'M0-9C5-2 6 2 6 5A6 6 0 0 1-6 5C-6 2-5-2 0-9Z';
  const ring = (u - 0.9) / 0.1;
  const water = k.by('#6fb1dc', '#ffd9a0');
  return under(
    0.4,
    () =>
      (fall < 1
        ? under(false, () =>
            at(
              19,
              70 + 318 * fall * fall,
              path(drop, water) + oval(-2, 4, 1.6, 2.4, '#ffffff', 0.9),
              0,
              n(0.25 + 0.75 * grown)
            )
          )
        : '') +
      at(
        19,
        ground - crest + 58,
        k.shadow(2, 0, 50, 9, 0.5) +
          line('M-33-26Q-46-26-44-16M33-26Q46-26 44-16', '#3f69a8', 5) +
          oval(0, -34, 33, 7, '#4a77b5') +
          oval(0, -33, 29, 5, '#8fc3e2') +
          (ring > 0
            ? `<ellipse cy="-33" rx="${n(6 + 20 * ring)}" ry="${n(1 + 3.4 * ring)}" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="${n(1 - ring)}"/>`
            : '') +
          solid('M-33-34Q0-21 33-34L30-5Q29 1 22 1H-22Q-29 1-30-5Z', '#fdfbff', '#c3bdd8', 7, 0) +
          line('M-33-33Q0-20 33-33', '#4a77b5', 4.5)
      )
  );
}

/** Scarf, mittens, hot-water bottle, stethoscope: everything a patient needs. */
function nursing(k) {
  const { path, line, oval, box, at, solid, under, stamp } = k;
  const [wool, plum, cream] = ['#d8506c', '#a02f58', '#fff0d8'];
  // The scarf comes from the pipe, lies along the top, and one end hangs down in front.
  const stripes = 'M-150 116H-60M-150 130H-60M-150 160H-60M-150 174H-60';
  const knit = range(9).map((i) => `M-142 ${10 + 21 * i}l11 7l11-7l11 7l11-7l11 7l11-7`);
  const tail =
    'M-138 8C-138-12-120-16-104-14C-88-14-80-6-82 10C-84 60-76 120-82 186Q-108 194-136 186C-130 120-140 60-138 8Z';
  const fringe = range(7).map((i) => `M${-132 + 7.8 * i} 186l${i - 3} 20`);
  const scarf = () =>
    line('M-110-6C-70 6-30-2 14-26', plum, 22) +
    line('M-110-9C-70 3-30-5 14-29', wool, 17) +
    line(fringe.join(''), wool, 5) +
    solid(tail, wool, plum, 8, 0, line(stripes, cream, 6) + line(knit.join(''), plum, 2, 0.35)) +
    // Twice around the neck
    solid(
      'M12-34C10-46 20-50 39-48C58-50 68-46 66-34C68-20 58-16 39-15C20-16 10-20 12-34Z',
      wool,
      plum,
      4,
      5,
      line('M24-50Q18-32 25-14M38-50Q32-32 39-14M52-50Q46-32 53-14', plum, 2, 0.4)
    ) +
    solid(
      'M10-14C9-25 20-29 40-27C60-29 70-24 68-12C69 0 58 5 39 5C20 5 9 0 10-14Z',
      wool,
      plum,
      4,
      6,
      line('M24-30Q18-12 25 7M52-30Q46-12 53 7', cream, 6) + line('M38-30Q32-12 39 7', plum, 2, 0.4)
    );
  const mitten = () =>
    solid(
      'M-15 0H15C17 12 18 22 18 32C18 50 10 60-1 60C-13 60-19 50-18 34C-26 38-33 32-31 24C-29 17-22 16-17 13Z',
      '#f0b548',
      '#c07f2c',
      5,
      3,
      line('M0 24V48M-9 30L9 42M9 30L-9 42', cream, 3)
    ) + box(-17, -9, 34, 14, 6, cream);
  const ears = 'M-13 34C-20 18-18 4-12-6M13 34C20 18 18 4 12-6';
  return (
    under(
      0.42,
      () =>
        line('M-222 46C-222 0-216-4-206-4H-190C-178-4-174 2-172 70', '#c07f2c', 4) +
        stamp(mitten(), [
          [-222, 50, 5, 1],
          [-172, 78, -6, 1],
        ])
    ) +
    under(0.74, () =>
      at(
        -34,
        4,
        solid(
          'M-9-72H9L12-60C24-58 30-52 30-42V-8Q30 0 22 0H-22Q-30 0-30-8V-42C-30-52-24-58-12-60Z',
          '#4fae9f',
          '#28756f',
          6,
          3,
          line('M-17-46V-8M-6-50V-8M6-50V-8M17-46V-8', '#28756f', 3, 0.55)
        ) +
          path('M-13-86H13L9-70H-9Z', '#4fae9f') +
          box(-6, -92, 12, 8, 3, cream),
        4
      )
    ) +
    under(0.6, scarf) +
    under(0.6, () =>
      at(
        84,
        96,
        line(ears, '#8d86a8', 5) +
          line('M-12-6l4-6M12-6l-4-6', '#3d3357', 7) +
          line(
            'M-13 34Q-8 48 0 50Q8 48 13 34M0 50C2 84 0 116-22 118C-34 118-38 108-44 98',
            '#2f7f8c',
            6
          ) +
          oval(-45, 94, 15, 15, '#6a6285') +
          oval(-46, 92, 13, 13, '#e6e2ee') +
          oval(-46, 92, 7, 7, '#b9b3c9'),
        0
      )
    )
  );
}

/** Its right arm ends at 306, and the rest of it leaves the picture on the left. */
function sofa(k) {
  const { solid, line, path, under, by, down, gleam } = k;
  const [light, mid, deep, shade] = by(
    ['#8fbfca', '#5f98a9', '#3f7488', '#2b5468'],
    ['#7a7fae', '#4a5a96', '#33407a', '#1d2350']
  );
  const buttons = [-20, 60, 140, 216].map((x) => `M${x} 618v.1`).join('');
  const tufts = [-20, 60, 140, 216].map((x) => `M${x - 14} 608Q${x} 624 ${x + 14} 608`).join('');
  return (
    k.shadow(120, 786, 236, 20, 0.55) +
    line('M270 768L276 786M20 768V786', '#8a5638', 14) +
    under(false, () =>
      [
        solid(
          'M-80 760V590C-60 566 10 580 70 560C120 546 176 550 208 566C242 583 268 586 268 616V760Z',
          down(mid, deep),
          shade,
          0,
          0
        ),
        line(tufts, shade, 3, 0.35),
        line(buttons, shade, 9),
        gleam(
          'M-80 588C-60 566 10 580 70 560C120 546 176 550 208 566C240 582 262 585 267 604',
          3.5,
          by(0.6, 0.75)
        ),
        path('M-80 700H262V772H-80Z', down(deep, shade)),
        solid('M-80 660H226Q246 662 246 682V700Q246 718 226 718H-80Z', light, mid, 0, 12),
        line('M88 664V716', shade, 3, 0.4),
      ].join('')
    ) +
    under(0.36, () => plaid(k)) +
    under(0.42, () => quilt(k)) +
    under(
      false,
      () =>
        solid(
          'M232 774V676C212 662 210 616 244 606C284 598 308 622 306 650C305 666 298 672 298 688V766Q298 774 290 774Z',
          down(light, deep),
          shade,
          8,
          4
        ) +
        line('M250 626C232 634 236 662 254 664C270 664 276 646 264 642', shade, 3.5, 0.45) +
        gleam(by('M216 650C212 624 228 608 250 605', 'M270 606C292 610 304 626 304 646'), 3)
    )
  );
}

/** One blanket for the back ... */
function plaid(k) {
  const { solid, line } = k;
  return solid(
    'M-26 584C-4 566 60 556 92 552C102 590 98 630 104 676C64 690 16 688-26 684C-20 650-30 620-26 584Z',
    '#f4c667',
    '#c98f3c',
    6,
    0,
    line('M0 560Q6 620 0 700M44 550Q52 620 48 700M86 540Q84 620 92 700', '#c8485e', 13, 0.75) +
      line('M-30 604Q40 594 110 590M-30 646Q40 644 110 636', '#c8485e', 13, 0.5) +
      line(
        'M22 555Q30 620 24 700M66 545Q70 620 70 700M-30 625Q40 620 110 613M-30 668Q40 668 110 658',
        '#fff0cf',
        3,
        0.9
      )
  );
}

/** ... and a thick knitted one, still warm from somebody. */
function quilt(k) {
  const { solid, line } = k;
  const cable = (x, y, count) =>
    range(count)
      .map((i) => `M${x} ${y + 16 * i}q8 4 8 10M${x + 16} ${y + 16 * i}q-8 4-8 10`)
      .join('');
  return (
    line(
      'M112 752v13M126 754v13M140 755v13M154 755v13M168 755v13M182 754v13M196 752v13M210 749v13',
      '#efe0d2',
      5
    ) +
    solid(
      'M104 690C92 654 106 634 142 632C172 620 214 620 230 636C246 648 246 664 238 686C232 704 224 726 222 750C184 762 142 760 104 754C110 730 112 710 104 690Z',
      '#fff6ea',
      '#d6c3cf',
      8,
      4,
      line(cable(120, 664, 6) + cable(154, 656, 6) + cable(188, 654, 6), '#c4aebf', 3, 0.7) +
        line('M110 656Q166 636 234 652', '#c4aebf', 4, 0.6)
    )
  );
}

/** Nobody has unpacked yet, and by now it is a table. */
function boxes(k) {
  const { path, solid, line, box, under } = k;
  const [card, edge, tape, ink] = ['#e8c49a', '#bd8f68', '#fbe6bd', '#8a5d49'];
  return (
    k.shadow(812, 792, 126, 16, 0.55) +
    under(0.54, () =>
      // This one was packed in a hurry: it stands on its head, and a sock hangs out.
      [
        solid('M724 656H912V790H730Q724 790 724 784Z', card, edge, 8, 5),
        path(
          'M826 652C822 680 834 692 822 710C816 725 834 733 844 720C858 702 852 680 856 652Z',
          '#7fc4c9'
        ),
        line('M824 672H854M826 686H853', '#fff6ea', 5),
        line('M778 654V716M768 716L800 700M892 654L882 690', tape, 15, 0.9),
        line(
          'M782 748V772M774 764L782 773L790 764M806 748V772M798 764L806 773L814 764',
          ink,
          5,
          0.75
        ),
        path('M838 776H862V771H852V764Q864 760 862 744H838Q836 760 848 764V771H838Z', ink, 0.75),
      ].join('')
    ) +
    under(0.72, () =>
      // And this one by the beaver.
      [
        solid('M744 570H886Q892 570 892 576V658H744Z', '#f0cfa4', edge, 8, 4),
        box(808, 570, 20, 87, 0, tape, 0.95),
        line(
          'M846 632V612M839 619L846 611L853 619M866 632V612M859 619L866 611L873 619',
          ink,
          4.5,
          0.75
        ),
        line('M746 572H890', '#fff2d2', 3, 0.7),
      ].join('')
    )
  );
}

/** A record player in a small suitcase, and the record on it turns. Its foot is at 816, 570. */
function player(k, t) {
  const { path, solid, line, oval, box, at, under } = k;
  const ray = (turn, r) => {
    const a = tau * (5 * t + turn);
    return `${n(r * Math.cos(a))} ${n(0.24 * r * Math.sin(a))}`;
  };
  const shine = [0, 0.5].map((turn) => `M${ray(turn, 18)}L${ray(turn, 45)}`).join('');
  return under(0.75, () =>
    at(
      816,
      570,
      solid('M-66-122Q-66-130-58-130H58Q66-130 66-122V-46H-66Z', '#f6e3c8', '#c9a58e', 5, 5) +
        box(-57, -121, 114, 70, 5, '#e58b7d') +
        box(-40, -108, 52, 52, 2, '#fff3dc') +
        path('M-29-74A15 15 0 0 1 1-74Z', '#f0a53c') +
        line('M-34-72Q-29-77-24-72T-14-72T-4-72T6-72', '#4d9fa6', 4) +
        solid('M-70-48H70V-8Q70 0 62 0H-62Q-70 0-70-8Z', '#7cc0b4', '#3f8580', 6, 4) +
        path('M-64-60H64L70-46H-70Z', '#a8dccf') +
        at(
          -8,
          -56,
          oval(0, 3, 50, 12, '#3d2a45') +
            oval(0, 0, 50, 12, '#4d3a58') +
            line(shine, '#b9a4cc', 3, 0.7) +
            oval(0, 0, 17, 4.2, '#f0a53c') +
            oval(0, -0.5, 2, 1, '#fff3dc')
        ) +
        line('M56-64L50-72L24-60', '#fff6e4', 5) +
        oval(56, -62, 6, 4, '#fff6e4') +
        line('M-54-32H18M-54-23H18M-54-14H18', '#2f6f6c', 4, 0.6) +
        oval(36, -23, 8, 8, '#fff3dc') +
        oval(56, -23, 6, 6, '#f3c65e')
    )
  );
}

/** The spaniel will need it again in a minute. */
function racket(k) {
  const { line, at, under } = k;
  const strings =
    range(5)
      .map((i) => `M${-22 + 11 * i}-138V-206`)
      .join('') +
    range(6)
      .map((i) => `M-30 ${-200 + 11 * i}H30`)
      .join('');
  return under(0.45, () =>
    at(
      726,
      790,
      line('M0-4V-52', '#4a5a96', 13) +
        line('M-6-12L6-20M-6-26L6-34M-6-40L6-48', '#8fa4d8', 2.5, 0.8) +
        line('M0-52V-92L-20-124M0-92L20-124', '#d8504a', 7) +
        k.clip('M-30-172a30 40 0 1 1 60 0a30 40 0 1 1-60 0Z', line(strings, '#fffaf0', 2.2, 0.95)) +
        `<ellipse cy="-172" rx="31" ry="41" fill="none" stroke="${k.night ? '#d06a5e' : '#e0645a'}" stroke-width="8"/>` +
        line('M-26-190Q-18-210 0-213', '#ffffff', 2.5, 0.6),
      9
    )
  );
}

/** The lamp stands behind the boxes. 0 0 is the middle of the lower edge of its shade. */
function lamp(k) {
  const { path, line, across, oval, by } = k;
  const bobbles = range(13).map((i) => `M${-72 + 12 * i} ${n(9 - 0.0011 * (12 * i - 72) ** 2)}v.1`);
  return k.under(false, () =>
    [
      line('M0-20V240', by('#a9743f', '#8a4f3a'), 9),
      line(by('M-3-20V240', 'M3-20V240'), by('#e8bd78', '#ffcf82'), 2.5),
      oval(0, -4, 60, 11, by('#fff0c4', '#fff6d6')),
      path(
        'M-20-104Q0-110 20-104C28-66 62-58 78-6Q40 10 0 10T-78-6C-62-58-28-66-20-104Z',
        by(
          across('#f7c79a', '#ffe9c6', '#f9d3a2', '#e0a071'),
          across('#ffb257', '#fff0b8', '#fff5d0', '#f59d4c')
        )
      ),
      line('M-8-106C-10-62-24-40-30 6M8-106C10-62 24-40 30 6', by('#d8946a', '#e8853a'), 2.5, 0.5),
      line('M-76-6Q-38 10 0 10T76-6', by('#d9735f', '#e0604a'), 6),
      line(bobbles.join(''), by('#e9907a', '#ff9a68'), 9),
      line('M-19-104Q0-109 19-104', by('#d9735f', '#e0604a'), 7),
      line('M0-108V-118', by('#d9a441', '#ffcf7a'), 7),
    ].join('')
  );
}

/** It gets darker toward the corners of the picture. */
function corners({ under, box, glow, by }, ...picture) {
  const tone = by('#6b56a0', '#1a0d3a');
  return under(false, () => box(...picture, 0, glow([tone, 0.5, 0], [tone, 1, by(0.24, 0.5)])));
}

/** The white light of the snow outside: a patch on the floor, and the way from the window to it. */
function fallen({ path, down, by }, patch, beam) {
  const air = by('#f7fbff', '#8fa0ff');
  const fill = () => down([air, 0, by(0.2, 0.06)], [air, 1, by(0.05, 0.02)]);
  return (
    path(patch, air, by(0.62, 0.16)) + [-9, 0, 9, 18].map((m) => path(beam(m), fill())).join('')
  );
}

/** What the lamp does to the air around it, first on the wall and then in front of everything. */
const evenings = {
  wall: [
    ['#ffe9ae', 0.95],
    ['#ffb877', 0.66, 0.2],
    ['#f07f8c', 0.44, 0.42],
    ['#b063b8', 0.28, 0.7],
  ],
  floor: [
    ['#ffc987', 0.6],
    ['#f08f86', 0.28, 0.55],
  ],
  front: [
    ['#ffe6a6', 0.42],
    ['#ffb877', 0.14, 0.45],
  ],
};

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { halo, at, under } = k;
    const [left, top, width] = wide ? [-230, 240, 1360] : [0, 0, 900];
    // Where things stand: the lamp, the end of the radiator, how far the right and the left side move.
    const [lampX, lampY, end, ribs, right, side] = wide
      ? [1010, 462, 761, 9, 166, -190]
      : [792, 404, 639, 7, 0, -6];
    const [sun, patch, beam] = wide
      ? [
          [10, 480, 420, 300],
          'M150 716H262L330 768H200ZM276 716H392L476 768H346ZM206 774H338L420 842H270ZM354 774H484L592 842H440Z',
          (m) => `M${-90 - m} 590H${112 + m}L${592 + m} 842H${270 - m}L${150 - m} 716Z`,
        ]
      : [
          [229, 340, 380, 330],
          'M330 716H422L476 768H372ZM436 716H532L598 768H492ZM378 774H484L556 842H442ZM500 774H606L692 842H578Z',
          (m) => `M${140 - m} 500H${318 + m}L${692 + m} 842H${442 - m}L${330 - m} 716Z`,
        ];
    const art = [
      room(k, wide),
      corners(k, left, top, width, 900 - top),
      night
        ? halo(lampX, lampY - 40, wide ? 620 : 560, 470, ...evenings.wall) +
          halo(lampX - 40, 800, 460, 84, ...evenings.floor)
        : halo(...sun, ['#ffffff', 0.72], ['#f4f0ff', 0.3, 0.55]) +
          halo(lampX, lampY - 40, 260, 230, ['#ffe2b0', 0.75], ['#ffd9b8', 0.26, 0.5]),
      windowed(k, t, wide),
      under(0.5, () => (wide ? at(10, 588, bridge(k), 0, 0.95) : at(229, 502, bridge(k)))),
      under(0.16, () => (wide ? at(-112, 380, curtain(k, 300)) : at(122, 176, curtain(k, 500)))),
      under(0.42, () => (wide ? at(196, 398, rota(k)) : at(408, 206, rota(k)))),
      under(false, () => fallen(k, patch, beam)),
      at(end, crest, radiator(k, ribs) + nursing(k)),
      at(lampX, lampY, lamp(k)),
      at(right, 0, boxes(k) + player(k, t) + racket(k)),
      at(side, 0, sofa(k)),
      at(end, crest, leak(k, t)),
      night ? halo(lampX, lampY - 40, 250, 230, ...evenings.front) : '',
    ];
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art.join('')}</g>`;
  },
};
