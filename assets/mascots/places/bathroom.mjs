// The bathroom of flat 4 in an old tenement house. By day the sun comes in through the frosted window, in
// the evening the globe lamp is on. The washing machine has been silent for a month, so the laundry
// lies on it and beside it, but not in it.
// It is drawn twice: on 900 × 900, and as a strip for a laptop (x -210 to 1110, y 260 to 864), where
// the lamp, the valve and the dials of the machine look over the heads. `flood.mjs` puts the same
// things under water.

const tau = 2 * Math.PI;
export const n = (v) => Math.round(v * 100) / 100;
export const range = (count) => Array.from({ length: count }, (_, i) => i);
export const swing = (t, turns = 1, shift = 0) => Math.sin(tau * (turns * t + shift));

// What the dusk leaves of a colour (red, green, blue), and what the lamp adds to it. White is blue in
// the dark, lilac at the edge of the light and peach under the lamp, but never grey.
const dusk = [0.24, 0.42, 0.72];
const bulb = [1.24, 0.8, 0.06];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour in the evening. The light on it is a share of the lamp, or a colour of its own. */
function evening(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const part = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) =>
    Math.max(0, Math.min(255, Math.round(grey + (own ? 1.1 : 1.4) * (v - grey))))
  );
  return '#' + full.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Pens and paints for one frame. Colours are those of the day, and `under` tells what the evening does. */
export function brushes(scope, night) {
  const paints = new Map();
  let shapes = 0;
  // In the evening: how much of the lamp falls on the thing that is being painted, or the colour of
  // the light on it. False: it glows.
  let lamp = 0;
  const color = (c) => (night && lamp !== false && c[0] === '#' ? evening(c, lamp) : c);
  const dark = night ? '#0b1f45' : '#2a6484';
  const see = (v, of = '') => (v < 1 ? ` ${of}opacity="${n(v)}"` : '');
  function define(kind, body) {
    if (!paints.has(body)) paints.set(body, [kind, `${scope}p${paints.size}`]);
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
      const id = `${scope}c${shapes++}`;
      return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
    },
    /** A breath of light on the upper left of a thing, a breath of shade on its lower right. */
    volume: () =>
      k.under(false, () =>
        mix('linearGradient', 'x2=".45" y2="1"', [
          ['#ffffff', 0, night ? 0.14 : 0.36],
          ['#ffffff', 0.42, 0],
          [dark, 0.5, 0],
          [dark, 1, night ? 0.4 : 0.22],
        ])
      ),
    /** A chubby thing: its shade lies along the edge that is turned away from the light. */
    solid(d, fill, shade, x = 6, y = 6, art = '') {
      const id = `${scope}s${shapes++}`;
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
      const id = `${scope}s${shapes++}`;
      const one = ([x, y, angle, size, tone = dark, opacity = 1]) =>
        `<use href="#${id}" transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)}) scale(${n(size)})" fill="${color(tone)}"${see(opacity)}/>`;
      return `<defs><g id="${id}">${art}</g></defs>` + places.map(one).join('');
    },
    /** Paint that is brightest where the light is. */
    spot: (x, y, size, ...stops) =>
      mix(
        'radialGradient',
        `gradientUnits="userSpaceOnUse" cx="${n(x)}" cy="${n(y)}" r="${size}"`,
        stops
      ),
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

const butt = ' stroke-linecap="butt"';
/** The finished frame. Every pen is round, if nothing else is said. */
export const frame = (k, art) =>
  k.defs() + `<g stroke-linecap="round" stroke-linejoin="round">${art}</g>`;

/** Where everything is: on the square, and on the strip for a laptop. */
const plan = (wide) =>
  wide
    ? {
        left: -230,
        width: 1360,
        top: 300,
        lamp: [532, 338],
        window: [382, 276, 0.96],
        ...{
          mirror: [178, 384],
          tub: [-104, 650],
          machine: [765, 754, 1.13],
          pipe: [588, 410, -1],
        },
        rota: [1010, 352],
        laundry: [1000, 806, 1.06],
        rug: [450, 826],
      }
    : {
        left: 0,
        width: 900,
        top: 180,
        lamp: [474, 178],
        window: [166, 132, 1.12],
        mirror: [368, 296],
        tub: [92, 650],
        machine: [650, 748, 1],
        pipe: [542, 340, 1],
        rota: [792, 226],
        laundry: [826, 806, 0.9],
        rug: [404, 780],
      };

/** Tiles up to above the heads, a little paint above them. */
function wall(k, p) {
  const { box, path, line, down, spot, pattern, night, under } = k;
  const { left, width, top, lamp, window } = p;
  const light = (...how) => under(false, () => spot(...how));
  const [paint, tiles, joint, shade, band, gem, base] = night
    ? [
        light(...lamp, 620, '#8a9a94', '#3f7391', ['#1d4279', 1]),
        light(...lamp, 760, '#6fb7ab', ['#33889a', 0.26], ['#1a5a85', 0.6], '#113a69'),
        '#8fd0cf',
        '#0a2c5a',
        '#7cc0c4',
        '#14527c',
        ['#8cc3cb', '#3f7a9c'],
      ]
    : [
        down('#fff0cf', '#fff8e6'),
        light(window[0] + 120, 420, 820, '#cdf1ee', ['#aee0e8', 0.4], '#6fbfd2'),
        '#f0fcf9',
        '#4fa6bd',
        '#f8fefb',
        '#5bb7c4',
        ['#ffffff', '#cfe8ec'],
      ];
  const some = (cells) =>
    cells
      .split(' ')
      .map((cell) => cell.split(',').map(Number))
      .map(([x, y]) => `M${left - (left % 60) + 60 * x} ${top + 60 * y}h60v60h-60z`)
      .join('');
  const pale = '1,1 4,4 6,0 9,2 11,5 13,1 15,4 18,0 20,3 3,6 8,6';
  const deep = '2,3 5,1 7,4 10,0 12,3 16,1 19,5 1,5 6,6 11,6';
  const tile =
    line('M0 58.5H58.5V0', shade, 1.6, 0.3) +
    line('M0 0H60M0 0V60', joint, 3, night ? 0.3 : 0.75) +
    line('M7 20V8H22', '#ffffff', 2.4, night ? 0.1 : 0.35);
  return under(
    false,
    () =>
      box(left, 0, width, top, 0, paint) +
      box(left, top, width, 720 - top, 0, tiles) +
      path(some(pale), joint, night ? 0.1 : 0.35) +
      path(some(deep), shade, night ? 0.28 : 0.12) +
      box(left, 480, width, 60, 0, band, night ? 0.2 : 0.5) +
      box(left, 480, width, 60, 0, pattern(60, 60, path('M30 13L47 30L30 47L13 30Z', gem)), 0.5) +
      box(left, top, width, 720 - top, 0, pattern(60, 60, tile)) +
      box(left, top + 8, width, 10, 0, shade, 0.25) +
      box(left, top - 10, width, 20, 6, down(...base))
  );
}

/** The floor: pale tiles with small blue ones where four of them meet. */
function ground(k, p) {
  const { box, path, line, down, spot, night, under } = k;
  const { left, width } = p;
  const light = (...how) => under(false, () => spot(...how));
  const [floor, grout, gem, base] = night
    ? [
        light(p.lamp[0] + 60, 790, 620, '#8fb3ab', ['#4a86a0', 0.35], '#1b3f72'),
        '#16386a',
        '#17507c',
        ['#8cc3cb', '#3f7a9c'],
      ]
    : [down('#f7faef', '#cfe6e6'), '#9ecbd3', '#6cbccb', ['#ffffff', '#cfe8ec']];
  const seam = (i, y) => n(450 + (72 * i * (y - 420)) / 280);
  const [first, last] = [Math.floor((left - 450) / 82), Math.ceil((left + width - 450) / 82)];
  const across = (y) =>
    range(last - first + 1).filter((i) => Math.abs(seam(i + first, y) - 450) < 690);
  const seams = range(29).map((i) => `M${seam(i - 14, 712)} 712L${seam(i - 14, 900)} 900`);
  const rows = [734, 768, 814, 874];
  const gems = rows.map((y) => {
    const [w, h] = [n((y - 420) / 32), n((y - 660) / 24 + 1)];
    return across(y)
      .map((i) => `M${n(seam(i + first, y) - w)} ${y}l${w}-${h} ${w} ${h}-${w} ${h}z`)
      .join('');
  });
  return under(
    false,
    () =>
      path(`M${left} 712H${left + width}V900H${left}Z`, floor) +
      line(seams.join('') + rows.map((y) => `M${left} ${y}H1130`).join(''), grout, 2.4, 0.55) +
      path(gems.join(''), gem, night ? 0.9 : 0.85) +
      box(left, 690, width, 26, 0, down(...base)) +
      box(left, 716, width, 9, 0, grout, 0.45)
  );
}

/** Copper, with a gleam along its upper left side. */
export const copper = (k, d, w = 15) =>
  k.line(d, '#8a4a34', w + 2) +
  k.at(-0.8, -0.8, k.line(d, '#d98d5f', w - 2)) +
  k.at(-0.2 * w, -0.2 * w, k.line(d, '#ffd9b4', 0.2 * w, 0.85));

/** The frosted window: only the colours of the yard come through, and none of its shapes. */
function pane(k, sky) {
  const { box, path, line, halo, clip, solid, night, under, pattern, down } = k;
  const wood = night
    ? ['#7fa9c9', '#3d6b98', '#2c5685', '#8fb9d2']
    : ['#ffffff', '#b8dbe2', '#8fc3cf', '#ffffff'];
  return under(
    false,
    () =>
      box(-110, 4, 226, 214, 20, night ? '#071d40' : '#3c8aa3', night ? 0.35 : 0.22) +
      solid('M-92 0H92Q112 0 112 20V202H-112V20Q-112 0-92 0Z', wood[0], wood[1], 6, 0) +
      clip(
        'M-92 34Q-92 18-76 18H76Q92 18 92 34V184H-92Z',
        box(-92, 18, 184, 170, 0, down(...sky.air)) +
          sky.blots.map(([x, y, rx, ry, tone, see]) => halo(x, y, rx, ry, [tone, see])).join('') +
          box(
            -92,
            18,
            184,
            170,
            0,
            pattern(
              23,
              23,
              path('M5.5 0Q7 5 11 5.5Q7 7 5.5 11Q5 7 0 5.5Q5 5 5.5 0Z', '#ffffff') +
                path('M17 13L20 16.5L17 20L14 16.5Z', '#ffffff')
            ),
            night ? 0.12 : 0.5
          ) +
          line('M-82 176V38Q-82 28-72 28H72Q82 28 82 38V176', '#ffffff', 2.5, night ? 0.25 : 0.8) +
          path('M-60 18H-26L-92 140V76ZM92 40V74L30 188H8Z', '#ffffff', night ? 0.05 : 0.28) +
          line('M-90 186V34Q-90 21-76 21H92', wood[2], 5, 0.5)
      ) +
      box(-6, 14, 14, 172, 3, wood[3]) +
      box(4, 18, 4, 166, 0, wood[1]) +
      box(-94, 74, 188, 12, 3, wood[3]) +
      box(-92, 83, 184, 3, 0, wood[1]) +
      box(-13, 116, 9, 26, 4, '#d99a3c') +
      box(-118, 208, 240, 10, 5, night ? '#071d40' : '#3c8aa3', 0.3) +
      solid(
        'M-116 186H116Q124 186 124 194V200Q124 208 116 208H-116Q-124 208-124 200V194Q-124 186-116 186Z',
        wood[3],
        wood[1],
        0,
        8
      )
  );
}

/** What comes through the frosted glass by day, and in the evening. */
const yard = (night) =>
  night
    ? {
        air: ['#1c2f7a', '#33509c', '#4a6db4'],
        blots: [
          [-44, 52, 60, 56, '#dfe6ff', 0.85],
          [48, 134, 34, 34, '#ffc46a', 0.9],
          [-38, 150, 26, 26, '#ff9f6a', 0.6],
        ],
      }
    : {
        air: ['#cdeffa', '#eefaf2', '#fff0c4'],
        blots: [
          [-50, 48, 80, 70, '#fffbe0', 1],
          [46, 160, 74, 60, '#f7a987', 0.6],
          [-58, 172, 60, 52, '#8fcf9c', 0.7],
        ],
      };

/** A globe of milk glass, on a brass tube that comes from the ceiling. */
function globe(k, lit) {
  const { line, oval, solid, halo, under, at, night } = k;
  const brass = night ? ['#f3bd5e', '#a8683a'] : ['#e8b550', '#b57d2e'];
  return under(
    false,
    () =>
      line('M0-190V-34', brass[1], 6) +
      line('M-1-190V-34', brass[0], 3) +
      (lit
        ? halo(0, 2, 130, 124, ['#fff3c4', 0.95, 0.2], ['#ffd98a', 0.45, 0.45]) +
          oval(0, 2, 34, 34, '#fff6d6') +
          oval(-3, -1, 24, 24, '#ffffff')
        : solid('M-34 2A34 34 0 1 1 34 2A34 34 0 1 1-34 2Z', '#ffffff', '#b9d9e2', 5, 6) +
          at(-14, -8, oval(0, 0, 5, 9, '#ffffff', 0.9), 35)) +
      solid('M-15-27Q-14-42 0-42Q14-42 15-27Q0-22-15-27Z', brass[0], brass[1], 3, 0)
  );
}

const brushTones = ['#3f86d8', '#ee5a48', '#f9c53d'];
/** A toothbrush, standing on its end. */
const toothbrush = (k, tone) =>
  k.line('M0 0V-66', tone, 7) +
  k.line('M-1.5-6V-50', '#ffffff', 2, 0.55) +
  k.box(-13, -80, 12, 22, 3, '#ffffff') +
  k.line('M-12-72H-3M-12-66H-3', '#a9cfe0', 1.6) +
  k.line('M0-60V-78', tone, 8);

/** The mirror, the glass shelf with three toothbrushes, and the washbasin. The mirror is at 0, 0. */
function washbasin(k, low) {
  const { path, line, oval, box, solid, at, down, clip, shadow, night, across } = k;
  const mirror =
    oval(5, 8, 71, 82, '#3c8aa3', 0.25) +
    solid(
      'M-70 0C-70-46-38-80 0-80C38-80 70-46 70 0C70 46 38 80 0 80C-38 80-70 46-70 0Z',
      '#f6cf72',
      '#c98f3a',
      4,
      4
    ) +
    clip(
      'M-59 0C-59-39-32-69 0-69C32-69 59-39 59 0C59 39 32 69 0 69C-32 69-59 39-59 0Z',
      box(-60, -70, 120, 140, 0, down('#eafaff', '#b4e0ee', '#8cc6dd')) +
        path('M-70 30L20-80H48L-70 64ZM-46 78L70-62V-36L-22 78Z', '#ffffff', night ? 0.22 : 0.55) +
        line('M-58 6C-58-37-32-67 2-67', '#4f93ad', 5, 0.35)
    ) +
    oval(0, -80, 11, 9, '#f0bb55');
  const glass =
    at(6, 76, toothbrush(k, brushTones[1]), 9) +
    path('M4 47h.1', '#ffffff') +
    line('M10 48v.1M11 38v.1M8 58v.1M13 29v.1', '#ffffff', 3, 0.95) +
    at(-9, 76, toothbrush(k, brushTones[0])) +
    at(13, 78, toothbrush(k, brushTones[2]), 34) +
    path('M-23 42H23L18 80Q17 84 13 84H-13Q-17 84-18 80Z', '#d9f5fb', 0.72) +
    line('M-14 50L-11 74', '#ffffff', 5, 0.9) +
    oval(0, 42, 23, 5, '#ffffff', 0.55);
  const shelf =
    at(-22, 14, glass) +
    solid('M22 86C22 74 30 72 40 72C50 72 58 74 58 86Z', '#ffb3a4', '#e8806f', 4, 3) +
    box(-74, 98, 148, 11, 5, '#4f9fb5', 0.35) +
    box(-78, 95, 156, 10, 5, '#eefcff') +
    box(-78, 101, 156, 4, 2, '#8fc9d8');
  const tap =
    line('M0 0V-24Q0-38 12-38Q24-38 24-26V-20', '#7d9fb4', 13) +
    line('M-1-1V-24Q-1-39 11-39Q22-39 23-28', '#e9f4f8', 7) +
    [-42, 44]
      .map(
        (x) =>
          box(x - 5, -16, 10, 18, 3, '#9fbccb') +
          line(`M${x - 13}-19H${x + 13}M${x}-28V-14`, '#d3e4ec', 8) +
          oval(x, -19, 4.5, 4.5, x < 0 ? '#ee5a48' : '#3f86d8')
      )
      .join('');
  const basin =
    shadow(4, low, 74, 14, 0.5) +
    solid(
      `M-32 40H32L26 ${low - 40}Q28 ${low - 14} 48 ${low - 8}V${low}H-48V${low - 8}Q-28 ${low - 14}-26 ${low - 40}Z`,
      across('#ffffff', '#e3f1f5'),
      '#a3c9d8',
      9,
      0
    ) +
    path('M-34 40H34V62Q0 74-32 62Z', '#5f9db5', 0.35) +
    solid(
      'M-96 0H96Q104 0 104 9C102 42 66 62 0 62C-66 62-102 42-104 9Q-104 0-96 0Z',
      down('#ffffff', '#e8f4f7'),
      '#a3c9d8',
      7,
      7
    ) +
    solid(
      'M-98-7H98Q108-7 108 2Q108 11 98 11H-98Q-108 11-108 2Q-108-7-98-7Z',
      '#ffffff',
      '#b9d9e4',
      0,
      6
    );
  return mirror + shelf + at(0, 182, at(-6, -6, tap) + basin);
}

/** Lion's paws carry the tub. One of them is always cold. */
function paw(k, sock) {
  const { solid, line } = k;
  const leg = 'M-20-46C-22-22-26-18-30-10Q-36 4-22 4H22Q36 4 30-10C22-20 18-26 20-46Z';
  return sock
    ? solid(
        leg,
        '#fff6e6',
        '#d9bfb8',
        5,
        2,
        line('M-34-34H34M-36-20H36', '#ee6a55', 6) + line('M-36 2H36', '#ee6a55', 12)
      ) + line('M-22-44H22', '#ffffff', 9)
    : solid(leg, '#f3c25c', '#bb7f33', 5, 2) + line('M-11 2V-8M1 2V-10M13 2V-8', '#a56a2a', 3, 0.8);
}

/** The tub. Its rim is at 0. */
function tub(k, inside = '') {
  const { path, line, solid, at, down, box, shadow, night } = k;
  return (
    shadow(6, 146, 190, 18, 0.5) +
    at(-112, 142, paw(k)) +
    at(104, 142, paw(k, true)) +
    inside +
    solid(
      'M-160 4H160C162 66 142 116 84 118H-84C-142 116-162 66-160 4Z',
      down('#5fbccb', '#3a97b1'),
      '#24708f',
      10,
      8,
      path('M-150 14C-150 58-132 92-98 104C-120 80-128 46-126 14Z', '#ffffff', night ? 0.12 : 0.28)
    ) +
    box(-158, 10, 316, 12, 0, '#1b5a78', 0.3) +
    solid(
      'M-166-14H166Q180-14 180 0Q180 14 166 14H-166Q-180 14-180 0Q-180-14-166-14Z',
      '#ffffff',
      '#a9cfdc',
      0,
      9
    ) +
    line('M-164-7H60', '#ffffff', 4, night ? 0.35 : 0.9)
  );
}

/** The old mixer of the tub: two cross handles and a spout, from which a drop falls now and then. */
function mixer(k, t) {
  const { line, oval, path, box } = k;
  const u = (3 * t) % 1;
  const grown = Math.min(1, u / 0.62);
  const fallen = Math.max(0, (u - 0.62) / 0.3);
  return (
    (fallen < 1
      ? path(
          `M-46 ${n(13 + 70 * fallen ** 2)}q${n(7 * grown)} ${n(10 * grown)} 0 ${n(14 * grown)}q${n(-7 * grown)} ${n(-4 * grown)} 0 ${n(-14 * grown)}z`,
          '#6cc4e4'
        )
      : '') +
    line('M26 0H-26Q-46 0-46 13', '#6f8fa6', 17) +
    line('M27-2H-27Q-46-2-47 11', '#e3f0f5', 10) +
    box(20, -14, 18, 28, 5, '#a9c3d0') +
    [-8, 14]
      .map((x) => line(`M${x}-6V-20`, '#8dabbc', 7) + line(`M${x - 11}-22H${x + 11}`, '#d3e4ec', 7))
      .join('') +
    oval(-8, -22, 3.5, 3.5, '#ee5a48') +
    oval(14, -22, 3.5, 3.5, '#3f86d8')
  );
}

/** The gas heater of every old Polish bathroom, with its small blue flame. */
function heater(k) {
  const { box, solid, line, halo, oval, path, under, down } = k;
  return (
    line('M0-130V-60', '#8fb3c2', 34) +
    line('M-6-130V-60', '#dcebf0', 14) +
    box(-46, -56, 104, 136, 16, '#3c8aa3', 0.25) +
    solid(
      'M-36-64H36Q52-64 52-48V58Q52 74 36 74H-36Q-52 74-52 58V-48Q-52-64-36-64Z',
      down('#ffffff', '#e4f1f4'),
      '#a9ccd9',
      6,
      5
    ) +
    line('M-52-34H52', '#b9d6e0', 3) +
    line('M-26-50H26', '#b9d6e0', 5) +
    box(-26, -18, 52, 34, 12, '#8fb3c2') +
    under(
      false,
      () =>
        box(-22, -14, 44, 26, 9, '#173a66') +
        path(
          'M-16 11Q-17 1-11-7Q-5 1-6 11ZM-5 11Q-6-2 0-10Q6-2 5 11ZM6 11Q5 1 11-7Q17 1 16 11Z',
          '#58b8ff'
        ) +
        path(
          'M-13 11Q-13 5-11 1Q-9 5-9 11ZM-2 11Q-2 3 0-1Q2 3 2 11ZM9 11Q9 5 11 1Q13 5 13 11Z',
          '#e4f8ff'
        ) +
        halo(0, 2, 40, 30, ['#7cc8ff', 0.5])
    ) +
    oval(0, 44, 15, 15, '#7fa9b8') +
    oval(-1, 42, 13, 13, '#ffffff') +
    line('M-1 42L6 34', '#ee5a48', 4)
  );
}

/** The curtain of the tub, pushed aside on its rail. */
function curtain(k) {
  const { line, solid, stamp, down } = k;
  const folds = range(4)
    .map((i) => `M${-22 + 26 * i} 14C${-26 + 26 * i} 120 ${-12 + 25 * i} 220 ${-24 + 27 * i} 330`)
    .join('');
  return (
    line('M-60 0H250', '#7d9fb4', 9) +
    line('M-60-2H250', '#e3f0f5', 4) +
    solid(
      'M-50 12Q-38 4-24 12Q-10 4 2 12Q16 4 28 12Q42 4 54 12Q66 4 76 12C82 120 70 230 88 332Q74 342 62 332Q48 342 36 332Q22 342 10 332Q-6 342-18 332Q-34 342-50 332Z',
      down('#fff0b4', '#ffe08c'),
      '#e6b860',
      7,
      0,
      stamp(
        '<path d="M0-13Q10 0 10 6A10 10 0 0 1-10 6Q-10 0 0-13Z"/>',
        range(16).map((i) => [
          -28 + 34 * (i % 4),
          44 + 74 * Math.floor(i / 4) + 34 * (i % 2),
          0,
          0.8,
          '#ffffff',
        ])
      ) + line(folds, '#d99f4a', 7, 0.3)
    ) +
    line('M-24 0V13M2 0V13M28 0V13M54 0V13M76 0V13', '#ee6a55', 6)
  );
}

/** The three friends take turns: blue, red, yellow. A ring marks the month. Four dots: done already. */
function rota(k, month, done) {
  const { box, solid, line, path, at, oval } = k;
  const squares = brushTones
    .map((tone, color) =>
      path(
        range(12)
          .filter((i) => i % 3 === color)
          .map((i) => `M${-46 + 24 * (i % 4)} ${34 + 26 * Math.floor(i / 4)}h20v22h-20z`)
          .join(''),
        tone
      )
    )
    .join('');
  const [x, y] = [-36 + 24 * (month % 4), 45 + 26 * Math.floor(month / 4)];
  return (
    at(
      0,
      0,
      box(-54, 8, 116, 116, 6, '#3c8aa3', 0.25) +
        solid('M-58 0H58V118H-58Z', '#fffdf3', '#d5dfdc', 3, 3) +
        [-36, 0, 36].map((x, i) => oval(x, 17, 9, 9, brushTones[i])).join('') +
        line('M-39 15v.1M-33 15v.1M-3 15v.1M3 15v.1M33 15v.1M39 15v.1', '#2c3f58', 2.6) +
        squares +
        (done
          ? line(
              `M${x - 5} ${y - 5}v.1M${x + 5} ${y - 5}v.1M${x - 5} ${y + 5}v.1M${x + 5} ${y + 5}v.1`,
              '#ffffff',
              6
            )
          : '') +
        line(
          `M${x - 13} ${y}A13 14 0 1 1 ${x + 13} ${y}A13 14 0 1 1${x - 13} ${y}Z`,
          '#2c4f78',
          4
        ) +
        box(-16, -9, 32, 15, 5, '#d99a3c') +
        box(-16, -10, 32, 11, 5, '#ffd77e'),
      2
    ) +
    line('M46 116C62 134 40 144 50 162', '#7d9fb4', 2.5) +
    at(50, 160, box(-4, 0, 9, 34, 2, '#ee6a55') + path('M-4 34H5L0.5 46Z', '#ffe3b4'), -5)
  );
}

/** The valve on the pipe behind the washing machine: a bare spindle, or a red wheel on it. */
function valve(k, wheel) {
  const { box, solid, line, oval } = k;
  return (
    line('M12 0H46', '#6f8fa6', 11) +
    line('M12-1H46', '#dfecf2', 7) +
    line('M28-6V6M33-6V6M38-6V6', '#6f8fa6', 1.8) +
    (wheel
      ? oval(47, 2, 14, 32, '#8d2430') +
        line('M44-28A12 28 0 1 0 44.1-28Z', '#ee4a42', 8) +
        line('M44-26V26M34 0H54', '#ee4a42', 6) +
        line('M36-14Q38-24 43-26', '#ffc4b8', 3.5) +
        oval(44, 0, 6, 8, '#f7c95e')
      : box(42, -4.5, 10, 9, 2, '#b9cdd8')) +
    solid(
      'M-15-15H15Q20-15 20-9V9Q20 15 15 15H-15Q-20 15-20 9V-9Q-20-15-15-15Z',
      '#f3c25c',
      '#b57a30',
      5,
      4
    ) +
    solid('M-15-27H15V-14H-15ZM-15 14H15V27H-15Z', '#ffd77e', '#b57a30', 6, 2)
  );
}

const sock = 'M-9-34H11V-6Q11 0 17 4L27 11Q35 17 29 26Q22 33 12 28L-4 20Q-11 16-11 8V-34Z';

/** The star of three stories. It has two dials like eyes, and a round mouth. It stands on 0, 0. */
function machine(k, load) {
  const { box, solid, line, oval, path, down, glow, clip, shadow, under, night } = k;
  const dial = (x) =>
    oval(x + 2, -309, 25, 25, '#7fa9b8', 0.6) +
    oval(x, -313, 24, 24, down('#ffffff', '#c3dbe4')) +
    oval(x, -313, 16.5, 16.5, '#f2fafb') +
    oval(x - 6, -307, 6, 6, '#28506e');
  const ring = (r, paint, x = 0, y = -154) => oval(x, y, r, r, paint);
  return (
    shadow(8, 2, 178, 20, 0.6) +
    box(-112, -12, 42, 16, 5, '#6d97aa') +
    box(70, -12, 42, 16, 5, '#6d97aa') +
    solid(
      'M-135-336H135V-24Q135-6 117-6H-117Q-135-6-135-24Z',
      down('#ffffff', '#eef6f8'),
      '#a5c9d8',
      10,
      5,
      box(-140, -340, 280, 70, 0, '#cfe9ee') +
        line('M-140-270H140', '#94bccb', 3) +
        line('M-140-267H140', '#ffffff', 3) +
        line('M-140-34H140', '#b5d2dd', 3)
    ) +
    solid(
      'M-131-350H131Q141-350 141-340V-336Q141-327 131-327H-131Q-141-327-141-336V-340Q-141-350-131-350Z',
      '#ffffff',
      '#b5d5e0',
      0,
      8
    ) +
    (night ? line('M-128-318V-34', '#fff3cf', 4, 0.75) : '') +
    dial(-64) +
    dial(64) +
    box(-26, -300, 52, 8, 4, '#94bccb') +
    line('M-17-313h.1M0-313h.1', '#ffffff', 12) +
    line('M18-313h.1', '#ee4a42', 12) +
    ring(97, '#7fa9b8', 5, -148) +
    ring(95, down('#ffffff', '#b9d2dc')) +
    ring(79, '#8fb0c0') +
    ring(74, '#35566f') +
    under(night ? 0.3 : 0, () => ring(66, glow(['#4f8fa8', 0], ['#2f6684', 0.6], ['#1d4766', 1]))) +
    clip(
      'M-66-154A66 66 0 1 1 66-154A66 66 0 1 1-66-154Z',
      line(
        'M-44-190h89M-54-172h109M-58-154h117M-54-136h109',
        '#a9d6e4',
        4,
        0.4,
        ' stroke-dasharray="0 18"'
      ) + load
    ) +
    line('M-52-160A53 53 0 0 1-22-203', '#ffffff', 8, night ? 0.5 : 0.85) +
    line('M-8-208h6', '#ffffff', 7, night ? 0.45 : 0.75) +
    line('M52-140A54 54 0 0 1 30-109', '#ffffff', 4, 0.4) +
    solid('M80-178H100Q110-178 110-168V-142Q110-132 100-132H80Z', '#ffffff', '#9fc3d2', 5, 5) +
    box(-108, -190, 14, 20, 5, '#94b8c8') +
    box(-108, -138, 14, 20, 5, '#94b8c8') +
    oval(100, -21, 9, 9, '#a9c9d6') +
    path('M-104-60C-110-68-122-62-116-52L-104-41L-92-52C-86-62-98-68-104-60Z', '#ff9c8c')
  );
}

/** The sock because of which white laundry becomes pink. */
export const lonely = (k) =>
  k.at(
    2,
    -112,
    k.solid(
      sock,
      '#ee5a48',
      '#a83240',
      4,
      4,
      k.line('M-12-24H12', '#ffffff', 5) +
        k.line('M-3-12v.1M5-4v.1M-3 4v.1M12 12v.1M4 16v.1', '#ffffff', 4.5, 0.9)
    ),
    64
  );

/** Laundry of a month, too big for the machine. On its summit is a flag. */
function mountain(k, t) {
  const { solid, line, path, at, shadow, down } = k;
  const [white, shade, fold] = [down('#ffffff', '#f2f7fd'), '#b4c8e8', '#a3bbe0'];
  const wave = 5 * swing(t, 2);
  const [a, b, c] = [n(70 - wave), n(66 - 2 * wave), n(46 - 1.5 * wave)];
  const flag =
    line('M0 20L6-74', '#b9793f', 6) +
    line('M-1 16L4-70', '#f0bd7c', 2.5) +
    path(
      `M6-70Q22-78 38-${a}L62-${b}Q76-${b} 75-${c}Q72-${n(c - 10)} 58-${c}L38-${c}Q22-54 4-46Z`,
      '#ffd257'
    ) +
    path(`M62-${b}Q76-${b} 75-${c}Q72-${n(c - 10)} 58-${c}Q66-${n(c + 12)} 62-${b}Z`, '#ee6a55');
  // Karolina has more than one of these.
  const shirt = solid(
    'M-66-42L-30-60Q0-42 30-60L66-42Q74-38 70-30L58-4Q54 2 46-2L38-6L42 68Q42 76 34 76H-34Q-42 76-42 68L-38-6L-46-2Q-54 2-58-4L-70-30Q-74-38-66-42Z',
    '#ffffff',
    shade,
    6,
    5,
    line('M-80-12L-44 4M80-12L44 4M-46 4H46M-46 24H46M-46 44H46M-46 64H46', '#4f8f7f', 8) +
      line('M-30-60Q0-30 30-60', '#4f8f7f', 7) +
      line('M-38-6L-34-22M38-6L34-22', fold, 4.5)
  );
  const pants = solid(
    'M-42-30H42Q48-30 48-24L58 32Q58 40 50 42L18 46Q11 46 9 40L0 14L-9 40Q-11 46-18 46L-50 42Q-58 40-58 32L-48-24Q-48-30-42-30Z',
    '#fff8ee',
    '#dcc3bb',
    6,
    5,
    line('M-50-23H50', '#ee6a55', 12) +
      line('M-30 2v.1M-38 24v.1M-16 16v.1M28 0v.1M38 22v.1M20 20v.1M0-4v.1', '#ff8d7c', 9)
  );
  return (
    shadow(0, 0, 184, 24, 0.55) +
    at(-6, -250, flag) +
    solid(
      'M-92-90C-96-130-74-150-60-160C-70-204-40-246 0-246C44-246 66-214 58-176C82-160 100-130 92-90Z',
      white,
      shade,
      9,
      4,
      line(
        'M-60-160C-40-166-24-158-14-144M58-176C38-178 24-168 16-150M-18-236C-26-222-24-204-14-194',
        fold,
        5,
        0.7
      )
    ) +
    solid(
      'M-146 4C-168-30-150-66-124-76C-130-114-98-142-62-134C-40-160 8-156 26-132C60-156 112-140 120-100C148-92 164-52 146 4Z',
      white,
      shade,
      10,
      6,
      line(
        'M-124-76C-104-80-88-70-82-56M120-100C100-100 84-88 80-70M26-132C14-122 10-108 14-96',
        fold,
        5,
        0.7
      )
    ) +
    at(34, -92, shirt, 12) +
    at(-90, -66, pants, -16) +
    solid(
      'M-160 6C-172-18-150-40-122-36C-104-54-70-48-60-30C-34-42-8-26-6 6Z',
      '#eaf5ff',
      '#a9c4e8',
      7,
      5,
      line('M-126-34V6M-108-38V6M-62-28V6M-44-32V6', '#5fa0dc', 6, 0.8)
    ) +
    solid(
      'M-24 6C-30-14-10-32 14-26C36-40 70-34 78-18C104-26 128-12 126 6Z',
      white,
      shade,
      7,
      5,
      line('M14-26C24-22 28-14 28-6M78-18C70-14 66-8 66 0', fold, 4.5, 0.7)
    ) +
    at(
      -6,
      -24,
      solid(sock, '#ffffff', shade, 5, 4, line('M-12-24H14M22 34L36 8', '#5fb7c4', 8)),
      62
    )
  );
}

/** And what found no place on the mountain. It stands on the lid. */
function heap(k) {
  const { solid, line, down } = k;
  const [shade, fold] = ['#b4c8e8', '#a3bbe0'];
  return (
    solid(
      'M-96 4C-112-10-100-30-78-28C-66-48-34-50-20-34C-10-62 28-74 50-54C72-70 106-60 108-36C130-34 138-12 126 4Z',
      down('#ffffff', '#f2f7fd'),
      shade,
      8,
      5,
      line('M-70-46L-86 4M-54-52L-68 4', '#8fc0ea', 6, 0.8) +
        line(
          'M-78-28C-66-28-58-20-56-10M-20-34C-8-34 2-24 4-12M50-54C40-46 38-34 44-22M108-36C94-38 84-30 82-18',
          fold,
          5,
          0.7
        )
    ) +
    solid(
      'M98-14C104 16 98 34 102 58Q104 68 116 68Q130 68 130 58C126 36 134 10 128-14Q112-24 98-14Z',
      '#ffffff',
      shade,
      6,
      0,
      line('M96 48H136', fold, 4.5)
    ) +
    solid(
      'M-112-6C-108 8-116 22-112 32Q-106 40-98 32C-94 20-98 6-90-6Z',
      '#fff8ee',
      '#dcc3bb',
      5,
      0
    )
  );
}

/** It lies flat, or it bends on the waves. */
export function rug(k, bent) {
  const { path, line, solid } = k;
  const stripes = range(5).map((i) => {
    const [a, b] = [-86 + 40 * i, -66 + 40 * i];
    return `M${n(0.86 * a)}-40H${n(0.86 * b)}L${n(1.08 * b)} 40H${n(1.08 * a)}Z`;
  });
  return (
    line('M-105-16L-121 17M105-16L121 17', '#fff1dc', 15, 1, butt + ' stroke-dasharray="4 2.8"') +
    solid(
      bent
        ? 'M-102-18Q-51-42 0-18T102-18L117 20Q58 44 0 20T-117 20Z'
        : 'M-98-19Q-101-19-102-16L-116 17Q-117 20-114 20H114Q117 20 116 17L102-16Q101-19 98-19Z',
      '#ff9f8c',
      '#d9705f',
      0,
      5,
      path(stripes.join(''), '#fff1dc')
    )
  );
}

/** The captain of the tub wears a beret, like the most orderly of the three. */
export function duck(k) {
  const { path, oval, solid, line } = k;
  return (
    solid(
      'M-34-22C-26-20-20-24-12-26C-2-28 4-30 6-34C-6-44 0-64 18-64C36-64 42-46 32-34C42-22 36 2 12 2H-10C-30 2-36-10-34-22Z',
      '#ffd84f',
      '#e9a02c',
      4,
      4
    ) +
    path('M34-52Q50-52 52-46Q48-38 34-42Z', '#f5793b') +
    oval(24, -50, 3.5, 4.5, '#2c3f58') +
    line('M-14-14Q-2-6 12-14', '#e9a02c', 4) +
    path('M-2-58Q0-74 20-74Q42-72 40-60Q18-66-2-58Z', '#4d5a86') +
    line('M20-73V-79', '#4d5a86', 5)
  );
}

/** Foam in the tub: they wash by hand now, and say that they like it. */
function foam(k, t) {
  const { stamp, at, path, line } = k;
  const bubble = '<circle r="20"/>' + line('M-11-3A12 12 0 0 1-3-11', '#ffffff', 4, 0.9);
  return (
    stamp(bubble, [
      [-118, -16, 0, 1.1, '#dff2fb'],
      [-84, -26, 0, 1.3, '#eef9ff'],
      [-48, -18, 0, 1.1, '#dff2fb'],
      [82, -16, 0, 1, '#dff2fb'],
      [50, -20, 0, 1.2, '#eef9ff'],
    ]) +
    at(
      4,
      -14 + 2.5 * swing(t, 3),
      k.under(0.55, () => duck(k)),
      3 * swing(t, 3, 0.25)
    ) +
    stamp(bubble, [
      [-20, -10, 0, 0.8, '#ffffff'],
      [30, -8, 0, 0.7, '#ffffff'],
      [-102, -8, 0, 0.7, '#ffffff'],
    ]) +
    path('M96-34C112-46 132-40 136-14H92Z', '#ffffff')
  );
}

/** Sunlight that falls from the window through the room and lies on the floor. In the evening: none. */
function sun(k, [x, y, size]) {
  const { path, under, down, night } = k;
  if (night) return ['', ''];
  const [low, paint] = [y + 196 * size, '#fff8d8'];
  const bar = (from, to) => {
    const [a, b] = [x + from * size, x + to * size];
    const [c, d] = [a + 0.36 * (690 - low), b + 0.42 * (690 - low)];
    return [
      `M${n(a)} ${n(low)}H${n(b)}L${n(d)} 690H${n(c)}Z`,
      `M${n(c)} 690H${n(d)}L${n(d + 122)} 874H${n(c + 84)}Z`,
    ];
  };
  const bars = [bar(-90, -8), bar(8, 90)];
  const all = (i) => bars.map((one) => one[i]).join('');
  return under(false, () => [
    path(all(0), down([paint, 0, 0.8], [paint, 1, 0.25])),
    path(all(1), down(['#fff2bd', 0, 0.75], ['#fff2bd', 1, 0.5])),
  ]);
}

/** The room itself, in layers from the back to the front. What lies in it or swims in it is not here. */
export function bathroom(k, t, wide, { lit, sky, sunny, month, wheel, inside, load }) {
  const p = plan(wide);
  const { at, halo, under, line, box } = k;
  /** Puts a thing in its place, in a share of the lamp or in light of its own colour. */
  const put = ([x, y, size = 1], light, draw, side = 1) =>
    under(light, () => at(x, y, draw(), 0, size * side, size));
  const [px, py, turn] = p.pipe;
  const [lx, ly] = p.lamp;
  const [ray, pool] = sunny ? sun(k, p.window) : ['', ''];
  const bandage = () =>
    box(-13, -22, 26, 44, 5, '#fff6e6') +
    line('M-13-8L13-14M-13 8L13 2', '#e6c9b4', 3) +
    line('M-7 0H7M0-7V7', '#ee6a55', 6);
  const bottom = wide ? 512 : 420;
  return {
    p,
    put,
    wall:
      wall(k, p) +
      (lit ? halo(lx, ly, 420, 360, ['#ffe3a0', 0.75], ['#ffc27a', 0.26, 0.45]) : '') +
      ray +
      at(p.window[0], p.window[1], pane(k, sky), 0, p.window[2]) +
      under(0.35, () => copper(k, wide ? 'M-104 440V512H620' : 'M-10 420H364V600')) +
      put(p.rota, 0.52, () => rota(k, month, !wheel)),
    pipe:
      under(0.6, () => copper(k, `M${px} 0V${bottom}`)) +
      put(
        [px, bottom],
        0.6,
        () => box(-14, -13, 28, 26, 5, '#d99638') + box(-14, -13, 23, 19, 5, '#ffcf70')
      ) +
      (wheel ? '' : put([px, py - 62], 0.6, bandage)) +
      put([px, py], 0.65, () => valve(k, wheel), wheel ? -1 : turn),
    pool,
    far:
      (wide
        ? put([-104, 362], 0.22, () => heater(k)) + put([-210, 318], '#b5958a', () => curtain(k))
        : '') + put(p.mirror, 0.62, () => washbasin(k, 192)),
    tub: put(p.tub, 0.24, () => at(134, -50, mixer(k, t)) + tub(k, inside)),
    machine: put(p.machine, 0.6, () => machine(k, load)),
    lamp: at(lx, ly, globe(k, lit)),
  };
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { p, put, ...room } = bathroom(k, t, wide, {
      lit: night,
      sunny: !night,
      sky: yard(night),
      month: 2,
      inside: k.under(0.18, () => foam(k, t)),
      load: k.under(0.6, () => lonely(k)),
    });
    const [x, y, size] = p.machine;
    return frame(
      k,
      room.wall +
        room.pipe +
        ground(k, p) +
        room.pool +
        room.far +
        room.tub +
        room.machine +
        put([x, y - 346 * size, size], 0.6, () => heap(k)) +
        put(p.laundry, '#c3cdf2', () => mountain(k, t)) +
        put(p.rug, 0.5, () => rug(k)) +
        (night ? k.halo(p.lamp[0] + 30, 800, 400, 66, ['#ffd48f', 0.42]) : '') +
        room.lamp
    );
  },
};
