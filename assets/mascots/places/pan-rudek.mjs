// Pan Rudek's kitchen in an old tenement house. By day the sun comes in from the courtyard and warms
// his armchair. In the evening the lamp behind the armchair takes over.
// It is drawn twice: on 900 × 900, and as a strip for a laptop (x -210 to 1110, y 260 to 864). On
// the strip nothing starts above 343, and what matters is above 450 or below 640, because the
// speech bubble is between them. What repeats is a pattern or a stamp there, to keep it short.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const swing = (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift));
const smooth = (t, a, b) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

// What the dusk leaves of a colour (red, green, blue), and what the lamp adds to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.2, 0.45, 0.47];
const bulb = [1.12, 0.66, 0.16];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour in the evening. The light on it is a share of the lamp, or a colour of its own. */
function evening(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const part = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) =>
    Math.max(0, Math.min(255, Math.round(grey + (own ? 1.1 : 1.35) * (v - grey))))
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
  const dark = color('#2c4a3c');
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
    /** A breath of light on the upper left of a thing, a breath of shade on its lower right. */
    volume: (tone = '#7a4a22') =>
      k.under(false, () =>
        mix('linearGradient', 'x2=".45" y2="1"', [
          ['#ffffff', 0, night ? 0.16 : 0.34],
          ['#ffffff', 0.42, 0],
          [night ? dark : tone, 0.5, 0],
          [night ? dark : tone, 1, night ? 0.42 : 0.26],
        ])
      ),
    /** A chubby thing: its shade lies along the edge that is turned away from the light. */
    solid(d, fill, shade, x = 6, y = 6, art = '', tone) {
      const id = `${scope}-s${shapes++}`;
      const copy = (tone, more = '') => `<use href="#${id}" fill="${color(tone)}"${more}/>`;
      return (
        `<clipPath id="${id}c"><path id="${id}" d="${d}"/></clipPath><g clip-path="url(#${id}c)">` +
        copy(shade) +
        copy(fill, ` x="${n(-x)}" y="${n(-y)}"`) +
        art +
        copy(k.volume(tone)) +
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
    /** The edge that faces the light: the sun by day, the lamp in the evening. */
    gleam: (d, width = 3.5, opacity = 0.9) =>
      k.under(false, () => k.line(d, night ? '#ffdc94' : '#f1f8cb', width, opacity)),
    shadow: (x, y, rx, ry, strength = 0.42) =>
      k.halo(x, y, rx, ry, [dark, strength], [dark, 0.6 * strength, 0.6]),
  };
  return k;
}

/** Wallpaper above, painted boards below, chequered tiles in front. */
function room(k, wide) {
  const { path, box, line, down, at } = k;
  const [left, top, width, rail, half] = wide ? [-230, 240, 1360, 562, 10] : [0, 0, 900, 418, 6];
  const x = (c, r) => 450 + (84 * (c - 0.3)) / (1 - 0.1 * r);
  const tile = (row, col) => {
    const y = (r) => 420 + 280 / (1 - 0.1 * r);
    const p = (c, r) => n(x(c, r)) + ' ' + n(y(r));
    if (wide)
      return `M${p(col, row)}H${n(x(col + 1, row))}L${p(col + 1, row + 1)}H${n(x(col, row + 1))}Z`;
    return `M${p(col, row)}L${p(col + 1, row)}L${p(col + 1, row + 1)}L${p(col, row + 1)}Z`;
  };
  const tiles = range(wide ? 4 : 5).flatMap((row) =>
    range(2 * half)
      .filter((col) => (row + col) % 2)
      .map((col) => col - half)
      .filter((col) => !wide || Math.abs(x(col + 0.5, row + 1) - 450) < 740)
      .map((col) => tile(row, col))
  );
  const boards = (from) =>
    range(19)
      .map((i) => `M${from + 48 * i} 446V670`)
      .join('');
  const plank = () => line('M10-9V90', groove, 2.5, 0.55) + line('M13-9V90', edge, 1.5, 0.55);
  // Leaves? No, fish.
  const fish = 'M-12 0Q-1-9 9-1L17-6L15 1L18 8L9 3Q-1 9-12 0Z';
  // The big surfaces have evening colours of their own: deep and full, never grey.
  const [wall, print, wood, groove, edge, trim, base, floor, tint] = k.night
    ? [
        ['#1a5650', '#31806c'],
        '#12433f',
        ['#2a7a66', '#1b584b'],
        '#134239',
        '#43947c',
        ['#66b09b', '#41856f'],
        ['#4f9682', '#357364'],
        ['#40806c', '#2c6253'],
        ['#256157', '#1a4f45'],
      ]
    : [
        ['#b2d1b4', '#d3e4c6'],
        '#90b793',
        ['#a3c8a8', '#89b08e'],
        '#76a07e',
        '#c9e0c2',
        ['#fffaf0', '#e6dfc6'],
        ['#faf3e0', '#d9d3b8'],
        ['#fdf4de', '#f0e2c2'],
        ['#a9c9a8', '#8cb18f'],
      ];
  return k.under(false, () => {
    const shoal = at(24, 24, path(fish, print), -58) + at(67, 70, path(fish, print), -122);
    return (
      box(left, top, width, rail + 22 - top, 0, down(...wall)) +
      box(left, top, width, rail + 2 - top, 0, k.pattern(86, 92, shoal), 0.5) +
      box(left, rail + 12, width, 678 - rail, 0, down(...wood)) +
      (wide
        ? at(left, 590, box(0, 0, width, 80, 0, k.pattern(48, 80, plank())))
        : line(boards(20), groove, 2.5, 0.55) + line(boards(23), edge, 1.5, 0.55)) +
      box(left, rail, width, 20, 0, down(...trim)) +
      box(left, rail + 20, width, 8, 0, groove, 0.45) +
      box(left, 672, width, 30, 0, down(...base)) +
      box(left, 682, width, 2.5, 0, groove, 0.3) +
      path(`M${left} 700H${left + width}V900H${left}Z`, down(...floor)) +
      path(tiles.join(''), down(...tint)) +
      box(left, 700, width, 10, 0, groove, 0.4)
    );
  });
}

/** The neighbours' washing: whoever knows the town knows whose it is. */
function washing(k, wide) {
  const { path, line, at } = k;
  return (
    line(wide ? 'M480 230Q560 250 632 220' : 'M480 230Q560 250 616 224', '#6d7f86', 1.5) +
    at(
      525,
      239,
      path('M-6-2L-17 5L-14 18L-9 16V32H9V16L14 18L17 5L6-2Q0 3-6-2Z', '#3d4468') +
        line('M-9 3L-13 12M9 3L13 12M0 3V31', '#f4ead2', 1.8),
      3
    ) +
    at(
      560,
      241,
      path('M-7-2L-16 5L-12 13L-9 11V30H9V11L12 13L16 5L7-2Q0 4-7-2Z', '#fdf6e4') +
        line('M-8 11H8M-8 17H8M-8 23H8M-8 28H8', '#41705c', 2.5),
      -2
    ) +
    at(
      593,
      235,
      path('M-15-2H15L2 25Q0 28-2 25Z', '#e2574a') +
        line('M-7 4v.1M1 3v.1M8 4v.1M-3 11v.1M4 11v.1M0 18v.1', '#ffeccb', 3),
      -7
    )
  );
}

function courtyard(k, wide) {
  const { path, box, line, down, halo, oval, night, at } = k;
  const tones = night
    ? {
        near: ['#3b4680', '#2b3468'],
        far: ['#565b9b', '#454a8b'],
        side: '#232b59',
        roof: '#1f2753',
        haze: '#46529a',
        trim: '#5f6aab',
        pane: '#212958',
        leaf: ['#2a4a66', '#365f77'],
      }
    : {
        near: ['#f3cd90', '#e2b071'],
        far: ['#fde5cf', '#f6cdb0'],
        side: '#c79a62',
        roof: '#c97e5e',
        haze: '#cbe4e1',
        trim: '#fff3d8',
        pane: '#7399a0',
        leaf: ['#7fb673', '#a3d189'],
      };
  const panes = [[398, 236], [438, 236], [398, 302], [438, 302], ...(wide ? [] : [[596, 312]])];
  const [end, moon, high] = wide ? [670, 556, 204] : [620, 540, 163];
  const spire = path(
    'M576 300V196Q576 190 580 188Q574 180 580 172Q585 166 586 152Q587 166 592 172Q598 180 592 188Q596 190 596 196V300Z',
    tones.haze
  );
  const cloud = path(
    'M396 176C392 164 404 156 414 160C420 144 446 144 452 158C466 156 472 168 466 178Z',
    '#ffffff',
    0.9
  );
  const each = (draw) => panes.map(([x, y]) => draw(x, y)).join('');
  return (
    box(
      380,
      100,
      end - 380,
      310,
      0,
      night ? down('#141f56', '#33428c', '#9a83c4') : down('#8fcfeb', '#cdeaea', '#fff0c8')
    ) +
    (night
      ? halo(moon, high, 54, 54, ['#93a9ff', 0.66]) +
        oval(moon, high, 17, 17, '#fff4cf') +
        oval(moon - 5, high - 4, 4, 4, '#ecd9a4', 0.7) +
        oval(moon + 6, high + 5, 3, 3, '#ecd9a4', 0.7) +
        (wide
          ? line('M502 196v.1M524 236v.1M588 192v.1', '#ffffff', 3)
          : line('M401 158v.1M436 144v.1M468 170v.1M598 142v.1', '#ffffff', 3) +
            line('M418 172v.1M455 156v.1M516 192v.1M562 196v.1', '#ffffff', 2, 0.7))
      : wide
        ? at(150, 40, cloud)
        : cloud) +
    (wide ? at(-86, 48, spire) : spire) +
    path(`M${wide ? 512 : 506} 400V296H${end}V400Z`, down(...tones.far)) +
    path(`M${wide ? 512 : 498} 298L522 264H${end}V298Z`, tones.roof) +
    path('M380 400V216H468V400Z', down(...tones.near)) +
    path('M468 216H484V400H468Z', tones.side) +
    path('M408 186V160H426V186Z', tones.side) +
    path('M376 220V184H462L488 220Z', tones.roof) +
    box(376, 218, 112, 5, 2, tones.trim, 0.8) +
    path(
      each((x, y) => `M${x - 3} ${y - 3}h28v41h-28ZM${x - 5} ${y + 38}h32v5h-32Z`),
      tones.trim
    ) +
    path(
      each((x, y) => `M${x} ${y}h22v35h-22Z`),
      tones.pane
    ) +
    // Somebody across the yard is still at work. The beret gives him away.
    (night
      ? path('M398 236h22v35h-22ZM438 302h22v35h-22Z', '#ffd27a') +
        path(
          'M400 271Q400 263 406 262Q402 257 405 254Q398 253 401 249Q409 243 417 248Q419 252 414 254Q416 259 412 262Q418 263 418 271Z',
          '#6a3f2a'
        )
      : '') +
    line(
      each((x, y) => `M${x + 11} ${y}v35M${x} ${y + 13}h22`),
      tones.trim,
      2.5
    ) +
    (wide
      ? at(33, 2, washing(k, wide))
      : washing(k) +
        path(
          'M452 412C436 392 444 368 464 368C466 346 498 340 510 358C530 352 542 368 538 386C548 394 546 412 536 412Z',
          tones.leaf[0]
        ) +
        path(
          'M462 388C456 374 470 362 482 370C488 356 508 360 508 374C498 370 492 376 488 384C478 378 468 382 462 388Z',
          tones.leaf[1]
        ))
  );
}

/** It does not make a sound. It sits there and looks in. */
function bird(k, t) {
  const { path, oval, line, night, at } = k;
  const wing = night ? '#3b5694' : '#5a9ad2';
  const asleep = night || (t > 0.62 && t < 0.645);
  const tilt = night ? 0 : 9 * (smooth(t, 0.3, 0.33) - smooth(t, 0.52, 0.55));
  const breath = night ? 0.02 * swing(t, 3) : 0;
  const face =
    path(
      'M-29-34C-32-54-18-68 0-68C18-68 32-54 29-34C24-40 12-40 0-35C-12-40-24-40-29-34Z',
      night ? '#c4cbe4' : '#fffaf0'
    ) +
    path(
      'M-29-46C-28-62-14-71 0-71C14-71 28-62 29-46C24-58 9-62 0-55C-9-62-24-58-29-46Z',
      night ? '#34508e' : '#4a8fd0'
    ) +
    line('M-29-40Q-26-44-21-45M29-40Q26-44 21-45', '#2f4468', 3) +
    (asleep
      ? line('M-19-45Q-14-41-9-45M9-45Q14-41 19-45', '#22304c', 2.8)
      : oval(-13.5, -46, 6, 6.8, '#22304c') +
        oval(13.5, -46, 6, 6.8, '#22304c') +
        oval(-11.5, -48.5, 2.2, 2.2, '#ffffff') +
        oval(15.5, -48.5, 2.2, 2.2, '#ffffff')) +
    path('M-5.5-42Q0-46 5.5-42Q3-34 0-33Q-3-34-5.5-42Z', night ? '#c98b45' : '#f0963a');
  return at(
    0,
    0,
    path(
      'M-31-26C-31-46-18-58 0-58C18-58 31-46 31-26C30-8 16-1 0-1C-16-1-30-8-31-26Z',
      night ? '#cfa95c' : '#ffd760'
    ) +
      path(
        'M-31-32C-39-20-32-6-20-3C-25-12-26-24-31-32ZM31-32C39-20 32-6 20-3C25-12 26-24 31-32Z',
        wing
      ) +
      line('M0-28V-14', '#2f4468', 4, 0.7) +
      line('M-11-1V2M-7-1V2M7-1V2M11-1V2', '#c8641f', 3) +
      at(0, -34, at(0, 34, face), tilt),
    0,
    1 - breath,
    1 + breath
  );
}

/** Two places for a stamp, side by side. */
const pair = (apart) => [
  [0, 0, 0, 1],
  [apart, 0, 0, 1],
];

/** Bird? What bird? And yet these hang where a paw finds them at once. */
function binoculars(k, wide) {
  const { stamp, line, solid, oval, box } = k;
  const barrel = (x) =>
    solid(
      `M${x - 7} 334H${x + 7}L${x + 10} 364Q${x + 10} 369 ${x + 5} 369H${x - 5}Q${x - 10} 369 ${x - 10} 364Z`,
      '#5d4a42',
      '#3a2c2a',
      4,
      0
    ) +
    box(x - 6, 328, 12, 8, 2, '#3a2c2a') +
    oval(x, 367, 8.5, 3, '#8fc4d8');
  return (
    line('M498 300C490 308 484 318 485 330M498 300C506 308 512 318 511 330', '#8a5a3c', 3) +
    (wide ? stamp(barrel(486), pair(24)) : barrel(486) + barrel(510)) +
    box(493, 342, 10, 9, 3, '#d9a441')
  );
}

/** The outlines of the window, from the shadow around it to the edges that the lamp lights. */
const windows = {
  square: {
    around: 'M328 424V122Q498 56 672 122V432Z',
    frame: 'M338 420V120Q498 66 658 120V420Z',
    hollow: 'M352 420V128Q498 80 644 128V420Z',
    left: 'M352 420V128L374 141V412Z',
    right: 'M622 141L644 128V420L622 412Z',
    sash: 'M374 412V141Q498 98 622 141V412Z',
    glass: 'M387 400V150Q498 112 609 150V400Z',
    glare: 'M470 120H494L387 330V282ZM609 214L506 400H474L609 156Z',
    seam: 'M388.5 400V151Q498 113.5 607.5 151',
    sill: 'M334 406H662Q670 406 670 414V424Q670 432 662 432H334Q326 432 326 424V414Q326 406 334 406Z',
    gleam: 'M657 124V402M643 134V404',
  },
  wide: {
    around: 'M534 560V368Q725 322 922 368V572Z',
    frame: 'M544 556V366Q725 330 906 366V556Z',
    hollow: 'M558 556V374Q725 342 892 374V556Z',
    left: 'M558 556V374L580 386V548Z',
    right: 'M870 386L892 374V556L870 548Z',
    sash: 'M580 548V386Q725 356 870 386V548Z',
    glass: 'M593 536V395Q725 370 857 395V536Z',
    glare: 'M690 360H714L615 548H567ZM857 424L790 548H758L857 366Z',
    seam: 'M594.5 536V396Q725 371.5 855.5 396',
    sill: 'M540 542H910Q918 542 918 550V560Q918 568 910 568H540Q532 568 532 560V550Q532 542 540 542Z',
    gleam: 'M905 370V538M891 380V540',
  },
};

function windowed(k, t, wide) {
  const { path, box, line, down, across, clip, at, solid, under, night } = k;
  // By day the sun lights the right side of the thick wall, in the evening the lamp lights the left.
  const [frame, sash, seam, hollow, left, right, shade] = night
    ? [
        ['#7dbba6', '#427f73'],
        ['#6fb0a3', '#4b8d86'],
        '#2d6466',
        '#1c4849',
        ['#8fa86c', '#4f8570'],
        ['#2b5f60', '#235254'],
        '#2f6b64',
      ]
    : [
        ['#fffdf6', '#efe4c8'],
        ['#fffefa', '#f6eedb'],
        '#c3c6ab',
        '#8aa389',
        ['#7a967b', '#9fb69a'],
        ['#fff8de', '#fbdf9c'],
        '#dccfae',
      ];
  const cut = windows[wide ? 'wide' : 'square'];
  const bars = () =>
    wide
      ? box(716, 368, 18, 178, 4, down(...sash)) + box(732, 372, 3, 172, 0, seam, 0.7)
      : box(374, 204, 248, 15, 3, down(...sash)) +
        box(374, 218, 248, 4, 0, seam, 0.7) +
        box(489, 122, 18, 290, 4, down(...sash)) +
        box(505, 126, 3, 282, 0, seam, 0.7);
  const handle = () => line('M498 292V304', '#d9a441', 7) + under(0.36, () => binoculars(k, wide));
  return under(
    false,
    () =>
      path(cut.around, k.night ? '#0d3431' : '#5f8767', 0.24) +
      path(cut.frame, down(...frame)) +
      path(cut.hollow, hollow) +
      path(cut.left, across(...left)) +
      path(cut.right, across(...right)) +
      path(cut.sash, down(...sash)) +
      clip(
        cut.glass,
        (wide ? at(207, 200, courtyard(k, wide)) : courtyard(k)) +
          (wide ? at(822, 541, bird(k, t), 0, 0.86) : at(564, 402, bird(k, t))) +
          path(cut.glare, night ? '#ffe2a0' : '#ffffff', night ? 0.07 : 0.16)
      ) +
      line(cut.seam, seam, 3, 0.8) +
      bars() +
      box(
        ...(wide ? [540, 566, 370] : [334, 430, 328]),
        13,
        6,
        k.night ? '#0d3431' : '#5f8767',
        0.4
      ) +
      solid(cut.sill, sash[0], shade, 0, 8) +
      (night ? k.gleam(cut.gleam, 2.5, 0.5) : '') +
      (wide ? at(227, 84, handle()) : handle())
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

function moka(k) {
  const { path, line, box, oval, across, under, night } = k;
  // Mirrored, so the bright side is on the right.
  const steel = night
    ? under(false, () => across('#ffe2a0', '#94bfae', '#3f7f7c', '#275a5e'))
    : across('#ffffff', '#e4ecea', '#9cb0b6', '#6d868f');
  return (
    line('M22-80H38Q46-80 45-71L39-44', '#4a3a38', 8) +
    path('M-26 0Q-29 0-28-5L-20-42H20L28-5Q29 0 26 0Z', steel) +
    path('M-10-42H8L12 0H-13Z', '#f8fbf8', night ? 0.35 : 0.8) +
    path('M-19-48L-28-86L-40-91L-27-68ZM-19-48L-28-86H28L19-48Z', steel) +
    path('M-9-48H8L11-86H-12Z', '#f8fbf8', night ? 0.35 : 0.8) +
    path('M-29-85L-14-97H14L29-85Z', across('#eef3f0', '#a9b9ba')) +
    oval(0, -101, 6, 5.5, '#4a3a38') +
    box(-23, -50, 46, 9, 4, '#8a9ea2') +
    oval(17, -20, 3, 3, '#d9a441')
  );
}

function cup(k, tone, dark, band) {
  const { path, line, oval, solid } = k;
  return (
    line('M20-34C38-40 38-10 17-11', dark, 7) +
    solid(
      'M-25-44H25C25-20 19-2 10 0H-10C-19-2-25-20-25-44Z',
      tone,
      dark,
      5,
      2,
      band ? path('M-26-31Q0-25 26-31V-19Q0-13-26-19Z', band) : ''
    ) +
    oval(0, -44, 25, 5.5, tone) +
    oval(0, -43.5, 20.5, 3.8, dark, 0.6) +
    line('M-18-34Q-18-23-14-14', '#ffffff', 3, 0.6)
  );
}

function plant(k, wide) {
  const { line, solid, at } = k;
  const [pale, leaf, shady] = ['#86c283', '#69ab74', '#4d8f62'];
  return (
    line('M212 116C236 104 262 122 258 160C254 190 268 206 262 246', shady, 3) +
    k.stamp('<path d="M0 0C-15-4-17-20-5-22Q0-23 1-18Q3-24 8-21C18-16 12-2 0 0Z"/>', [
      [196, 112, -50, 1.1, leaf],
      [232, 112, 40, 1.1, shady],
      [214, 110, -8, 1.3, pale],
      ...(wide ? [] : [[206, 114, -28, 0.95, leaf]]),
      [226, 112, 22, 1, leaf],
      [252, 128, 62, 0.95, shady],
      [257, 152, 118, 1, pale],
      [257, 172, -110, 0.9, leaf],
      [260, 200, 112, 0.95, leaf],
      [264, 224, -118, 0.8, pale],
      [262, 244, 168, 0.95, leaf],
    ]) +
    at(
      212,
      156,
      solid('M-24-42H24L18-4Q17 0 13 0H-13Q-17 0-18-4Z', '#d98a62', '#b3643f', 6, 0) +
        solid(
          'M-26-48H26Q29-48 29-45V-38Q29-35 26-35H-26Q-29-35-29-38V-45Q-29-48-26-48Z',
          '#e59a72',
          '#b3643f',
          5,
          3
        )
    )
  );
}

function plates(k) {
  const { box, down, oval, solid, under } = k;
  const plate = (x, r, tone) =>
    oval(x + 2, 285 - r, r, r, '#c9b388') +
    oval(x, 284 - r, r, r, down('#ffffff', '#f0e4c9')) +
    oval(x, 284 - r, 0.72 * r, 0.72 * r, tone) +
    oval(x, 284 - r, 0.62 * r, 0.62 * r, '#fffaf0');
  return (
    under('#fff1d2', () => plate(106, 32, '#6fa3c4') + plate(148, 25, '#d98268')) +
    under(
      '#f4d3a8',
      () =>
        solid(
          'M180 286Q174 286 174 279V244Q174 234 182 232H214Q222 234 222 244V279Q222 286 216 286Z',
          '#d2854f',
          '#9a5533',
          8,
          0
        ) + box(177, 224, 42, 12, 5, down('#fff3d8', '#e3cfa4'))
    )
  );
}

const cups = (k) =>
  k.under(
    '#f6e2c6',
    () =>
      k.at(87, 388, cup(k, '#fff6e0', '#dcc190', '#3f7a5c'), 0, 0.88) +
      k.at(142, 388, cup(k, '#ef8a6c', '#bf5542'), 0, 0.88) +
      k.at(197, 388, cup(k, '#8fc0e2', '#5b90be'), 0, 0.88)
  );

/**
 * The cupboard with the plates above and the cups below. On the strip it is a sideboard, and there
 * they stand side by side.
 */
function cupboard(k, wide) {
  const { box, down, path, line, solid, at, under, night, halo } = k;
  // In the evening a small lamp under each of the boards shines on what stands there.
  const [front, shade, board, niche, seam] = night
    ? ['#5c9f8b', '#2f6b5c', '#79b69d', ['#ffe5a4', '#cba350', '#6c7640'], '#5d6a2c']
    : ['#fdf6e4', '#dcc89c', '#fffaf0', ['#5f866a', '#7ea283', '#98b896'], '#47694f'];
  const shelf = (y, h) =>
    box(62, y, 172, h, 5, down(...niche)) +
    (wide
      ? ''
      : line(
          `M96 ${y + 4}v${h - 6}M131 ${y + 4}v${h - 6}M166 ${y + 4}v${h - 6}M201 ${y + 4}v${h - 6}`,
          seam,
          2,
          0.28
        )) +
    (night
      ? box(110, y, 76, 6, 3, '#fff6d4') + halo(148, y, 96, 74, ['#fff0b4', 0.75])
      : box(62, y, 172, 13, 5, seam, 0.4) + box(62, y, 9, h, 4, seam, 0.3));
  if (wide)
    return under(
      false,
      () =>
        k.shadow(-34, 752, 184, 13, 0.5) +
        line('M-176 730L-180 748M106 730L110 748', night ? '#6f4426' : '#8a5632', 12) +
        solid('M-194 612H124V726Q124 736 114 736H-184Q-194 736-194 726Z', front, shade, 7, 6) +
        at(-228, 389, shelf(298, 90) + cups(k), 0, 0.8) +
        at(-80, 467.4, shelf(200, 88) + plates(k), 0, 0.8) +
        solid(
          'M-196 598H126Q135 598 133 606L130 616Q128 621 121 621H-191Q-198 621-200 616L-203 606Q-205 598-196 598Z',
          board,
          shade,
          3,
          7
        ) +
        (night ? halo(-42, 664, 270, 150, ['#ffdf94', 0.3], ['#ffd27a', 0.12, 0.55]) : '') +
        under(0.2, () => at(32, 466, plant(k, wide), 0, -0.85, 0.85)) +
        under('#e9cfa6', () => notebook(k))
    );
  return under(
    false,
    () =>
      path(
        'M44 196H264V412Q264 424 252 424H58Q46 422 46 410Z',
        night ? '#0d3431' : '#5f8767',
        0.28
      ) +
      solid('M46 180H250V396Q250 406 240 406H56Q46 406 46 396Z', front, shade, 7, 5) +
      shelf(200, 88) +
      shelf(298, 90) +
      plates(k) +
      box(58, 286, 180, 12, 3, board) +
      box(62, 294, 172, 4, 0, shade, 0.6) +
      cups(k) +
      solid(
        'M42 156H254Q262 156 260 164L256 180Q254 186 246 186H50Q42 186 40 180L36 164Q34 156 42 156Z',
        board,
        shade,
        4,
        8
      ) +
      (night
        ? k.gleam('M250 192V398M258 160L255 176', 2.5, 0.6) +
          halo(148, 296, 210, 190, ['#ffdf94', 0.3], ['#ffd27a', 0.12, 0.55])
        : '') +
      under(0.16, () => plant(k))
  );
}

/** He writes something down in it, and nobody knows what. */
const notebook = ({ box, line }) =>
  box(30, 588, 66, 10, 2, '#a23b34') +
  box(34, 590, 62, 5, 1, '#fff3d8') +
  line('M46 584L84 583', '#e8b04a', 5) +
  line('M46 584L41 584.5', '#3a2c2a', 3);

/** His greatest catch. It got away from the plate, but not from him. */
function trophy(k) {
  const { at, solid, path, line, oval } = k;
  const board =
    'M-84-30C-60-40 60-40 84-30C92-12 92 12 84 30C60 40-60 40-84 30C-92 12-92-12-84-30Z';
  return at(
    368,
    386,
    path('M-80-24C-56-34 70-36 92-24C100-8 98 22 90 38C66 48-56 48-78 38Z', '#2c4a3c', 0.22) +
      solid(board, '#b9794c', '#7d4a30', 5, 5) +
      line(
        'M-74-23C-54-31 54-31 74-23C80-8 80 8 74 23C54 31-54 31-74 23C-80 8-80-8-74-23Z',
        '#8f5838',
        2.5,
        0.6
      ) +
      line(
        'M-26 0Q10 5 46 0M-14-15Q-8 0-14 16M2-14Q8 1 2 16M18-12Q24 1 18 14M33-9Q38 1 33 10',
        '#fff0d2',
        5
      ) +
      path(
        'M-62 6C-56-18-34-20-24-12C-20-4-20 6-24 13C-34 20-50 18-58 12L-46 6ZM42 0L66-17Q58 0 66 17Z',
        '#fff0d2'
      ) +
      oval(-40, -4, 4.5, 4.5, '#7d4a30'),
    -4,
    0.88
  );
}

/** The most comfortable place in the house. It has ears, like its owner, and it had to suffer. */
function armchair(k) {
  const { path, down, line, at, solid, under, night, gleam } = k;
  // Bottle green, and in the evening gold where the lamp behind it looks over its shoulders.
  const [light, mid, deep, shade, back, seat] = night
    ? ['#8db169', '#3f8763', '#1f5f4f', '#0f3a33', ['#4b9069', '#1f5d4c'], ['#a3c67c', '#4f9467']]
    : ['#7fbf9d', '#4b8a71', '#2f6453', '#1c4337', ['#63ab8c', '#356f5a'], ['#97d2b0', '#5ea484']];
  const flip = (art) => at(1478, 0, art, 0, -1, 1);
  const wing =
    'M656 450C642 462 632 556 638 624L676 642C666 584 666 526 688 494C682 474 664 446 656 450Z';
  const ear = 'M654 463C648 484 646 512 646 534C653 512 663 496 677 483C671 471 661 460 654 463Z';
  const arm =
    'M604 778C600 742 606 716 602 692C588 668 598 620 634 619C670 620 680 664 665 690C660 716 664 744 662 778Z';
  const top =
    'M604 668C598 626 624 598 668 592L692 600C686 642 676 664 668 684C668 640 656 620 634 619C612 620 602 642 604 668Z';
  const wool = night ? '#c9bf90' : '#fff6e2';
  const scroll = 'M634 636C616 636 612 664 624 674C636 680 650 668 644 656C640 650 632 654 634 660';
  const buttons = [
    [704, 542],
    [774, 542],
    [739, 574],
    [704, 606],
    [774, 606],
  ];
  const claws = [
    'M615 702Q621 730 632 754Q626 728 621 701Z',
    'M628 699Q632 726 645 752Q640 724 634 698Z',
    'M641 701Q644 722 654 742Q651 720 646 700Z',
  ];
  return (
    k.shadow(742, 786, 176, 22) +
    line('M622 776L617 793M856 776L861 793', night ? '#6f4426' : '#8a5632', 13) +
    path(
      'M646 712C632 640 636 556 644 502C648 474 646 452 656 450C668 446 682 474 690 492C712 483 766 483 788 492C796 474 810 446 822 450C832 452 830 474 834 502C842 556 846 640 832 712Z',
      down(mid, deep)
    ) +
    path(
      'M688 494C712 485 766 485 790 494C810 540 812 620 806 692H672C666 620 668 540 688 494Z',
      down(...back)
    ) +
    line(
      buttons.map(([x, y]) => `M${x - 13} ${y - 8}Q${x} ${y + 3} ${x + 13} ${y - 8}`).join(''),
      shade,
      2.5,
      0.28
    ) +
    line(buttons.map(([x, y]) => `M${x} ${y}v.1`).join(''), deep, 10) +
    line(buttons.map(([x, y]) => `M${x - 1} ${y - 2}v.1`).join(''), light, 4) +
    path(wing, down(light, mid)) +
    flip(path(wing, down(night ? light : mid, deep))) +
    path(ear, shade, 0.38) +
    flip(path(ear, shade, 0.38)) +
    (night
      ? gleam(
          'M690 492C712 483 766 483 788 492C796 474 810 446 822 450C833 454 840 530 841 600M656 450C667 446 682 474 690 492'
        )
      : gleam('M637 604C634 540 642 462 654 451C666 446 681 474 690 490')) +
    // The seat, with a hollow where somebody always lies
    path('M656 726H824V778H656Z', down(deep, shade)) +
    path(top, down(light, mid)) +
    flip(path(top, down(mid, deep))) +
    path('M660 700H820V732Q812 756 790 756H690Q668 756 660 732Z', shade, 0.6) +
    solid(
      'M660 704C660 686 678 672 704 670H776C802 672 820 686 820 704V716C820 736 808 746 790 746H690C672 746 660 736 660 716Z',
      down(mid, deep),
      shade,
      0,
      7,
      '',
      shade
    ) +
    path(
      'M664 701C668 682 686 674 706 672H774C794 674 812 682 816 701C792 717 690 717 664 701Z',
      down(...seat)
    ) +
    (night
      ? ''
      : path(
          'M706 672H764L744 713C710 713 678 710 664 701C668 682 686 674 706 672Z',
          '#f1f8cb',
          0.55
        )) +
    k.shadow(738, 692, 50, 11) +
    under('#deb880', () => at(780, 652, cushion(k), 14)) +
    // Arms
    solid(arm, down(light, deep), shade, 7, 3, '', shade) +
    flip(solid(arm, down(mid, shade), night ? '#0b2c28' : '#15372d', -7, 3, '', shade)) +
    line(scroll, shade, 3.5, 0.45) +
    gleam(night ? 'M618 612C632 600 648 595 666 593' : 'M603 664C597 628 622 600 664 593') +
    path(claws.join(''), wool) +
    line(
      'M621 702Q626 728 632 752M634 699Q640 724 645 750M646 701Q651 720 654 740',
      shade,
      2,
      0.5
    ) +
    path(
      'M630 728C623 728 623 738 630 738C630 745 641 745 641 738C648 737 646 727 640 728C640 721 630 721 630 728Z',
      wool
    ) +
    plaid(k)
  );
}

function cushion(k) {
  const { solid, line, oval } = k;
  return (
    solid(
      'M-38-28C-30-36 30-36 38-28C33-12 33 12 39 28C31 37-31 37-39 28C-33 12-33-12-38-28Z',
      '#f3c768',
      '#c98d33',
      6,
      6
    ) +
    line('M-30-24Q0-30 28-25', '#fff0c0', 3, 0.7) +
    line('M-16-3Q-7 2 0 1Q8 0 15-5', '#c98d33', 2.5, 0.6) +
    oval(0, 0, 5, 4.5, '#b87c28')
  );
}

/** A blanket for the case that the sun goes away. */
function plaid(k) {
  const { solid, line, under } = k;
  return under(
    '#d8b88a',
    () =>
      line(
        'M824 738v11M834 740v11M844 741v11M854 741v11M864 740v11M874 738v11M884 735v11',
        '#f3e3c2',
        3
      ) +
      solid(
        'M800 607C808 592 846 590 866 602C886 614 892 646 887 690Q886 716 889 734Q856 746 820 738C825 712 822 690 824 668C826 640 812 622 800 607Z',
        '#fbf0d6',
        '#d9c49a',
        -7,
        0,
        line(
          'M838 588C858 640 846 690 842 746M862 594C880 640 868 700 866 746',
          '#b5523f',
          6,
          0.8
        ) +
          line(
            'M808 650Q850 660 900 648M808 690Q850 700 900 690M808 724Q850 734 900 726M790 616Q830 604 890 622',
            '#b5523f',
            6,
            0.45
          ) +
          line(
            'M850 588C870 640 858 690 854 746M808 662Q850 672 900 660M808 702Q850 712 900 702',
            '#6f9a86',
            2.5,
            0.8
          )
      )
  );
}

function floorLamp(k, wide) {
  const { path, line, across, night, at } = k;
  // Two or three tassels were too tempting.
  const tassels = range(20).filter((i) => ![14, 15, 17].includes(i));
  const pleats =
    'M-24-106C-28-60-42-22-54 0M-8-106C-8-60-14-20-18 0M8-106C8-60 14-20 18 0M24-106C28-60 42-22 54 0';
  const art =
    line('M0 8V340', '#8a5a34', 9) +
    line('M-3 8V340', '#c08a56', 2.5) +
    path(
      'M-40-108H40C46-66 60-26 80 2H-80C-60-26-46-66-40-108Z',
      night
        ? across('#f3b257', '#ffeeb8', '#fff6d6', '#f0a94e')
        : across('#edcb92', '#fff1cf', '#fbe3b4', '#d9ae78')
    ) +
    line(pleats, night ? '#e08f3a' : '#cf9f63', 2.5, 0.45) +
    line('M-78 4H78', '#cf9444', 8) +
    line(tassels.map((i) => `M${8 * i - 76} 8v10`).join('') + 'M52 8Q56 22 50 32', '#e6b05a', 3.8) +
    line('M-40-108H40', '#cf9444', 6);
  return wide ? at(992, 440, art, 0, 0.8) : at(768, 402, art);
}

function radiator(k, wide) {
  const { at, box, across, solid, line, path, oval, under, night } = k;
  const rib = night
    ? under(false, () => across('#2c6557', '#4d8a76', '#d6c98e'))
    : across('#fffdf6', '#f8f1df', '#cdc8ab');
  return (
    k.shadow(468, 742, 134, 13) +
    line('M352 690V740M352 690H368', '#cfcbb0', 8) +
    line('M345 678H359', '#c2543f', 8) +
    box(368, 664, 200, 60, 6, '#a9b295') +
    (wide
      ? at(
          363,
          648,
          box(
            0,
            0,
            208,
            90,
            0,
            k.pattern(26, 90, box(0, 0, 25, 90, 12, rib) + box(9.5, 22, 5, 44, 2.5, '#a9b295'))
          )
        )
      : range(8)
          .map(
            (i) =>
              box(363 + 26 * i, 648, 25, 90, 12, rib) +
              box(372.5 + 26 * i, 670, 5, 44, 2.5, '#a9b295')
          )
          .join('')) +
    box(364, 648, 206, 14, 6, '#4c5a3c', 0.3) +
    under(
      '#e0ab90',
      () =>
        solid(
          'M374 652C356 652 352 630 364 620C384 606 424 620 466 624C508 620 548 606 568 620C580 630 576 652 558 652Z',
          '#cb5f4b',
          '#8f332d',
          0,
          9
        ) +
        // Everybody has a favourite pattern.
        line(
          'M420 634Q466 640 510 635M440 628L444 644M454 629L457 646M469 629L471 646M484 628V644M496 629V641',
          '#ffdcb4',
          3.5
        ) +
        path(
          'M508 635L526 624L522 635L527 646ZM404 634C408 624 420 624 424 634C420 645 408 645 404 634Z',
          '#ffdcb4'
        ) +
        oval(411, 632, 2.5, 2.5, '#8f332d')
    )
  );
}

/** It rolled away from the armchair. Nobody pushed it. */
const wool = (k) =>
  k.shadow(604, 822, 34, 7) +
  k.line('M622 812C660 836 690 796 726 812S800 838 884 790', '#c2543f', 3.5) +
  k.oval(600, 798, 24, 24, '#93362c') +
  k.oval(598, 796, 22, 22, '#dd6a52') +
  k.oval(600, 798, 24, 24, k.volume()) +
  k.line(
    'M582 790Q600 776 618 786M578 800Q602 786 623 798M586 814Q590 792 612 778',
    '#ffb396',
    2.5,
    0.7
  );

/** A mouse whose nose holds the whiskers, and they tell the time. */
function mouseClock(k, t, wide) {
  const { stamp, oval, line, at, solid } = k;
  const ear = (x) =>
    solid(`M${x} 278A18 18 0 1 1 ${x - 0.1} 278Z`, '#a3b6c4', '#7f94a8', 3, 3) +
    oval(x, 297, 10, 10, '#f4b6a8');
  return (
    k.path('M262 330A38 38 0 0 0 336 344Q330 378 298 374Q268 370 262 330Z', '#6f8f72', 0.25) +
    at(296, 356, line('M0 0C-8 24 14 40 4 62C-4 78-18 74-16 64', '#ea9f90', 5.5), 9 * swing(t, 3)) +
    (wide ? stamp(ear(272), pair(48)) : ear(272) + ear(320)) +
    solid('M296 288A38 38 0 1 1 295.9 288Z', '#aebfcc', '#7f94a8', 5, 5) +
    oval(296, 326, 29, 29, '#e6dcc0') +
    oval(297, 327, 28, 28, '#fffaf0') +
    line('M296 303v.1M296 349v.1M273 326v.1M319 326v.1', '#a3b6c4', 4) +
    oval(286, 317, 3.5, 4.2, '#3a4654') +
    oval(306, 317, 3.5, 4.2, '#3a4654') +
    line('M296 328L278 325', '#3a4654', 4) +
    line('M296 328L321 330', '#3a4654', 3) +
    oval(296, 328, 5.5, 4.8, '#ee7f72') +
    (k.night ? k.gleam('M320 298A37 37 0 0 1 329 344', 2.5, 0.55) : '')
  );
}

function slippers(k) {
  const { solid, path, oval, line } = k;
  const one =
    solid(
      'M-22 0C-28-2-27-13-20-19C-10-28 12-27 20-18C27-11 27-2 21 0Z',
      '#b4553f',
      '#833527',
      5,
      3,
      line('M-26-9H28M-26-18H28M-12-28V2M2-28V2M16-28V2', '#e8a878', 2.5, 0.7)
    ) +
    path('M-17-18C-10-27 10-27 17-18C10-12-10-12-17-18Z', '#f6e6c6') +
    oval(0, -19.5, 12, 3.5, '#7a4a35', 0.6);
  return (
    k.shadow(566, 786, 60, 9) +
    k.stamp(one, [
      [541, 786, 0, 0.9],
      [588, 789, 6, 0.95],
    ])
  );
}

/** It gets darker toward the corners of the picture. */
function corners({ under, box, glow, night }, ...picture) {
  const tone = night ? '#062a2a' : '#3d8a62';
  return under(false, () =>
    box(...picture, 0, glow([tone, 0.5, 0], [tone, 1, night ? 0.42 : 0.3]))
  );
}

/**
 * What the sun or the moon throws into the room: a patch on the floor, and the way from the window
 * to it, four times, so that its edges are soft.
 */
function fallen({ path, down, night }, patch, beam) {
  const air = night ? '#5fc6ff' : '#fff3c2';
  const fill = () => down([air, 0, night ? 0.06 : 0.19], [air, 1, night ? 0.02 : 0.07]);
  return (
    path(patch, air, night ? 0.2 : 0.8) +
    [-9, 0, 9, 18].map((more) => path(beam(more), fill())).join('')
  );
}

/** The kitchen as a strip: a sideboard, much wall, the window, and the armchair under its lamp. */
function strip(k, t) {
  const { halo, at, under, night } = k;
  const beam = (more) =>
    `M${590 - more} 566H${862 + more}L${1076 + more} 823H${735 - more}L${640 - more} 756Z`;
  const light = night
    ? halo(
        992,
        400,
        560,
        400,
        ['#fff0b8', 0.9],
        ['#f8cf70', 0.55, 0.2],
        ['#c3c25e', 0.26, 0.5],
        ['#7fb37a', 0, 1]
      ) +
      halo(-42, 640, 330, 220, ['#ffd884', 0.45], ['#b9bd5c', 0.2, 0.5], ['#7fb37a', 0, 1]) +
      halo(960, 785, 350, 66, ['#ffe09a', 0.6], ['#e9c36c', 0.26, 0.5], ['#a8bf6c', 0, 1])
    : halo(725, 460, 480, 300, ['#fffbe6', 0.8]) + halo(10, 480, 300, 240, ['#fffbe6', 0.8]);
  const patch = 'M640 752H768L856 823H735ZM782 752H926L1085 823H872Z';
  const art =
    room(k, true) +
    corners(k, -230, 240, 1360, 660) +
    light +
    under('#cfc7ae', () => trophy(k)) +
    windowed(k, t, true) +
    under(0.2, () => at(636, 550, moka(k), 0, -0.8, 0.8)) +
    steam(k, 668, 476, t, 110, 13) +
    under('#cfc7ae', () => at(-407, 114, mouseClock(k, t, true), 0, 0.85)) +
    cupboard(k, true) +
    under('#93b0a0', () => at(314, 180, radiator(k, true), 0, 0.77)) +
    under(false, () => fallen(k, patch, beam) + floorLamp(k, true)) +
    under('#c2a478', () => wool(k)) +
    under(false, () => at(337, 126, armchair(k), 0, 0.85)) +
    under('#c2a478', () => at(338, 94, slippers(k), 0, 0.9)) +
    (night ? halo(992, 404, 210, 190, ['#ffe6a6', 0.4], ['#ffd27a', 0.12, 0.45]) : '');
  return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
}

export const place = {
  ms: 9000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    if (wide) return strip(k, t);
    const { halo, at, under } = k;
    const patch = 'M475 752L590 752L668 823H545ZM604 752L742 752L888 823H684Z';
    const beam = (more) =>
      `M${392 - more} 430H${640 + more}L${872 + more} 823H${581 - more}L${475 - more} 756Z`;
    const light = night
      ? halo(
          768,
          362,
          480,
          440,
          ['#fff0b8', 0.9],
          ['#f8cf70', 0.55, 0.2],
          ['#c3c25e', 0.26, 0.5],
          ['#7fb37a', 0, 1]
        ) +
        halo(148, 310, 300, 260, ['#ffd884', 0.5], ['#b9bd5c', 0.22, 0.5], ['#7fb37a', 0, 1]) +
        halo(740, 775, 350, 74, ['#ffe09a', 0.6], ['#e9c36c', 0.26, 0.5], ['#a8bf6c', 0, 1])
      : halo(498, 260, 380, 330, ['#fffbe6', 0.8]);
    const art =
      room(k) +
      corners(k, 0, 0, 900, 900) +
      light +
      windowed(k, t) +
      under(0.2, () => at(424, 412, moka(k), 0, -1, 1)) +
      steam(k, 464, 318, t, 138, 17) +
      cupboard(k) +
      under('#cfc7ae', () => mouseClock(k, t)) +
      under('#93b0a0', () => radiator(k)) +
      under(false, () => fallen(k, patch, beam) + floorLamp(k)) +
      under(false, () => armchair(k)) +
      under('#c2a478', () => slippers(k)) +
      // The lamp also shines into the air in front of it.
      (night ? halo(768, 356, 230, 210, ['#ffe6a6', 0.4], ['#ffd27a', 0.12, 0.45]) : '');
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
