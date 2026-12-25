// The studio of Teodor Mostowski, the architect: slate blue walls, sand-coloured wood, and a toy town
// on the shelf that a tram can reach. By day the sun comes through the window on the left. In the
// evening the globe lamp is the moon of the little town, and somebody is at home in its houses.
//
// The wide stage of a laptop has room for a longer bridge: it hangs above the longest sentence, the
// beaver's lodge stays on the window sill at the left, and the tram now starts in a tunnel that he has
// gnawed through his thickest books. The palace is too tall for that shelf and stands on the floor.
const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const clamp = (v) => Math.max(0, Math.min(1, v));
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

// Every paint by day and in the evening: where the light falls first, then the way into the shade.
const down = [0, 1];
const paints = {
  wall: [
    ['#b3cddd', '#8aabc5', '#698bac'],
    ['#3f6293', '#365a8e', '#244070'],
  ],
  floor: [['#f0cf9c', '#dcae76', '#c08f5a'], ['#96695b', '#664a57', '#3d334b'], down],
  birch: [
    ['#fff4da', '#f5deb1', '#d8b37e'],
    ['#f3cd95', '#b98f70', '#7a5e60'],
  ],
  honey: [
    ['#fad79f', '#e0aa64', '#b4773f'],
    ['#dba465', '#9a6b4d', '#644648'],
  ],
  walnut: [
    ['#bd845a', '#965f3b', '#6c432e'],
    ['#8b5d46', '#61413e', '#412d39'],
  ],
  slate: [
    ['#90aec6', '#6a89a5', '#4c6984'],
    ['#5f84b0', '#3f608b', '#284064'],
  ],
  deep: [
    ['#587590', '#415d79', '#2f465f'],
    ['#36527b', '#263e61', '#192a47'],
  ],
  sky: [['#92cdec', '#cfeaf2', '#fff3d2'], ['#26376f', '#6d5a9c', '#e08a7c', '#ffc489'], down],
  river: [['#e8f0e6', '#86bbd4'], ['#e39a86', '#4a4f8c'], down],
  paper: [
    ['#fffdf5', '#efe1c6'],
    ['#ecdabf', '#a28d9b'],
  ],
  blueprint: [
    ['#639bcb', '#33669b'],
    ['#86c1f0', '#2d66a8'],
  ],
  red: [
    ['#f48a6a', '#d44f3c', '#a43530'],
    ['#de6952', '#a83f40', '#702b3b'],
  ],
  globe: [
    ['#ffffff', '#faf3e3', '#ccd2d2'],
    ['#fffef4', '#fff3c9', '#ffdf9a'],
  ],
};

/** The same thing in another place: what was at `from` comes to `to`. */
const put = (art, [x, y], [toX, toY], scale = 1) =>
  at(toX - scale * x, toY - scale * y, art, { scale });

/** The colours of the hour: paints as gradients with their light at the top left, and plain ones. */
function light(scope, night, wide) {
  const by = (day, evening) => (night ? evening : day);
  const c = { night, wide, by, id: (name) => scope + name };
  // What is there several times is drawn once on the wide stage, and then only shown again.
  const known = new Set();
  c.stamp = (name, art) => {
    if (!wide) return art;
    if (known.has(name)) return `<use href="#${scope}${name}"/>`;
    known.add(name);
    return `<g id="${scope}${name}">${art}</g>`;
  };
  const define = (kind, name, stops, more = '') => {
    c[name] = `url(#${scope}${name})`;
    const list = stops.map(
      ([place, color, opacity = 1]) =>
        `<stop offset="${n(place)}" stop-color="${color}"${opacity < 1 ? ` stop-opacity="${opacity}"` : ''}/>`
    );
    return `<${kind}Gradient id="${scope}${name}" ${more}>${list.join('')}</${kind}Gradient>`;
  };
  const evenly = (colors) => colors.map((color, i) => [i / (colors.length - 1), color]);
  const dim = by('#3d5f86', '#141f45');
  const cloud = by('#ffffff', '#d791b4');
  c.defs =
    Object.entries(paints)
      .map(([name, [day, evening, [x, y] = [0.35, 1]]]) =>
        define('linear', name, evenly(by(day, evening)), `x2="${x}" y2="${y}"`)
      )
      .join('') +
    // Gold turns grey on blue, so the light of a lamp fades by way of rose and violet.
    define(
      'radial',
      'glow',
      by(
        [
          [0, '#fff8e2'],
          [0.4, '#ffefc6', 0.72],
          [0.75, '#ffdcb0', 0.22],
          [1, '#ffdcb0', 0],
        ],
        [
          [0, '#fff3cc'],
          [0.09, '#ffdfa8', 0.92],
          [0.18, '#ffa67c', 0.66],
          [0.32, '#ec82b0', 0.44],
          [0.52, '#a27ae0', 0.32],
          [0.76, '#7476d8', 0.15],
          [1, '#5a6ab8', 0],
        ]
      )
    ) +
    define(
      'radial',
      'corner',
      [
        [0.5, dim, 0],
        [1, dim, by(0.55, 0.7)],
      ],
      wide
        ? `gradientUnits="userSpaceOnUse" cx="${by(240, 620)}" cy="430" r="960"`
        : `gradientUnits="userSpaceOnUse" cx="${by(300, 560)}" cy="400" r="800"`
    ) +
    // The shade under a thing: dark in the middle, gone at the edge.
    define('radial', 'under', [
      [0, by('#6b3f2e', '#1f1a36'), 0.52],
      [0.6, by('#6b3f2e', '#1f1a36'), 0.34],
      [1, by('#6b3f2e', '#1f1a36'), 0],
    ]) +
    define(
      'linear',
      'cloud',
      [
        [0.1, cloud, by(0.95, 0.6)],
        [1, cloud, 0],
      ],
      'x2="0" y2="1"'
    ) +
    (night
      ? define('radial', 'pool', [
          [0, '#ffc489', 0.6],
          [0.5, '#ffb48a', 0.26],
          [1, '#ffb48a', 0],
        ]) +
        define(
          'linear',
          'cone',
          [
            [0, '#fff3c8', 0.7],
            [0.7, '#ffe2a8', 0.2],
            [1, '#ffe2a8', 0.06],
          ],
          'x2="0" y2="1"'
        )
      : define(
          'linear',
          'ray',
          [
            [0, '#fff3d0', 0.9],
            [0.5, '#ffeec6', 0.6],
            [1, '#ffeec6', 0],
          ],
          wide
            ? 'gradientUnits="userSpaceOnUse" x1="230" y1="250" x2="620" y2="640"'
            : 'gradientUnits="userSpaceOnUse" x1="230" y1="250" x2="600" y2="754"'
        ));
  // Windows and doors of the models: holes by day, light in the evening, or nobody is at home.
  c.pane = by('#86613f', '#ffe49a');
  c.gone = by('#86613f', '#4d3a4b');
  c.fire = by('#5d3c2b', '#ffc869');
  c.shade = by('#3d5f84', '#152445');
  c.ground = by('#6b3f2e', '#1f1a36');
  c.string = by('#fff8e6', '#f6cf9c');
  c.edge = by('#fffaf0', '#ffd9a2');
  return c;
}

/** The wall of big panels, the floor of planks, and the light that lies on them. */
function room(c) {
  const [left, top, right] = c.wide ? [-230, 240, 1130] : [0, 0, 900];
  const width = right - left;
  const columns = c.wide ? [-160, 90, 340, 590, 840, 1090] : [90, 340, 590, 840];
  const joints = (dx, y) =>
    columns.map((x) => `M${x + dx} ${top}V708`).join('') + `M${left} ${y}H${right}`;
  const screws = (c.wide ? [550, 576] : [14, 550, 576])
    .flatMap((y) => columns.map((x) => `M${x - 14} ${y}v.1M${x + 16} ${y}v.1`))
    .join('');
  const planks = range(c.wide ? 17 : 11).map((i) => {
    const x = (i - (c.wide ? 8 : 5)) * 92;
    return `M${450 + x} 736L${n(450 + 1.42 * x)} 900`;
  });
  // Where the sun lands, pane by pane.
  const [from, slant] = c.wide ? [66, 300] : [372, 236];
  const landed = range(4).map((i) => {
    const p = (u, v) => `${n(from + 210 * u + slant * v)} ${n(764 + 92 * v)}`;
    const [side, near] = [0.52 * (i % 2), i < 2 ? 0 : 0.56];
    const far = near + (i < 2 ? 0.5 : 0.44);
    return `M${p(side, near)}L${p(side + 0.48, near)}L${p(side + 0.48, far)}L${p(side, far)}Z`;
  });
  const [glow, pool] = c.wide
    ? [c.by([-90, 376, 560, 440], [1052, 388, 520, 470]), [820, 800, 520, 90]]
    : [c.by([178, 226, 560, 440], [668, 200, 560, 540]), [600, 790, 520, 100]];
  return (
    box(left, top, width, 740 - top, c.wall) +
    line(joints(0, 562), c.shade, 2, 0.13) +
    line(joints(2, 564), '#fff', 1.5, c.by(0.22, 0.05)) +
    line(screws, c.shade, 5, 0.22) +
    oval(...glow, c.glow) +
    box(left, 710, width, 26, c.paper) +
    box(left, top, width, 736 - top, c.corner) +
    box(left, 736, width, 164, c.floor) +
    line(planks.join(''), c.ground, 2, 0.16) +
    box(left, 734, width, 7, c.ground, 0, 0.2) +
    (c.night ? oval(...pool, c.pool) : path(landed.join(''), '#fff3cf', 0.62))
  );
}

/** The sun between the bars of the window, from `top` down to the floor. */
function rays(c, top = 0) {
  // On the wide stage the sun is lower, and the floor is nearer to the window.
  const [slant, floor] = c.wide ? [1.15, 620] : [0.73, 770];
  const along = (x, y, to) => `${n(x + Math.max(0, to - y) * slant)} ${Math.max(y, to)}`;
  const ray = ([x1, y1, x2, y2]) =>
    `M${along(x1, y1, top)}L${along(x2, y2, top)}L${along(x2, y2, floor)}L${along(x1, y1, floor)}Z`;
  const whole = [
    [82, 388, 288, 388],
    [288, 388, 288, 104],
  ];
  const between = [
    [88, 388, 174, 388],
    [192, 388, 288, 388],
    [288, 382, 288, 208],
    [288, 190, 288, 112],
  ];
  return path(whole.map(ray).join(''), c.ray, 0.45) + path(between.map(ray).join(''), c.ray, 0.6);
}

/** Dust that dances in the sun above the bridge. */
const dust = (t) =>
  [
    [334, 150],
    [362, 206],
    [340, 262],
    [388, 322],
    [508, 172],
    [524, 236],
    [498, 316],
    [546, 292],
  ]
    .map(([x, y], i) => {
      const r = 1.8 + 0.4 * (i % 3);
      const [dx, dy] = [10 * swing(t, 1, 0.3 * i), 14 * swing(t, 1, 0.37 * i)];
      return oval(x + dx, y + dy, r, r, '#fff', 0.5 + 0.4 * swing(t, 2, 0.21 * i));
    })
    .join('');

// His bridge, once out there on the river and once on the shelf. 0 0 is the foot of its left tower,
// the right one stands at 272.
const cableAt = (u) => -114 + 360 * u * (1 - u);
const deckAt = (u) => -40 * u * (1 - u);
/** The lines of a bridge with so many ropes less one. The one on the wide stage is twice as long. */
function span(cells) {
  const end = 17 * cells;
  return {
    end,
    cable: `M-92 0Q-44-62 0-114Q${end / 2} 66 ${end}-114`,
    deck: `M-98-1H0Q${end / 2}-21 ${end}-1H${end + 28}V9H${end}Q${end / 2}-11 0 9H-98Z`,
    ropes:
      range(cells - 1)
        .map((i) => (i + 1) / cells)
        .map((u) => `M${n(end * u)} ${n(cableAt(u))}V${n(deckAt(u))}`)
        .join('') + 'M-24-76V0M-48-46V0M-70-20V0',
    truss:
      'M0 7' +
      range(cells)
        .map((i) => {
          const [low, high] = [deckAt((i + 0.5) / cells) + 16, deckAt((i + 1) / cells) + 7];
          return `L${17 * i + 8.5} ${n(low)}L${17 * (i + 1)} ${n(high)}`;
        })
        .join('') +
      `M8 16Q${end / 2} 6 ${end - 8} 16`,
    bulbs: range(cells / 2 - 1)
      .map((i) => `M${34 * (i + 1)} ${n(cableAt((2 * i + 2) / cells))}v.1`)
      .join(''),
  };
}
const short = span(16);
const long = span(32);

/** How far the tram has come. One round takes it from the lodge into the gate. */
const ride = (t) => (t + 0.6) % 1;

/** A tram with its wheels on 0 0, 50 long. */
function tram(c) {
  const windows = range(4).map((i) => `M${n(-20 + 10.4 * i)}-23h8v8.5h-8Z`);
  return c.stamp(
    'tram',
    line('M-6-27L2-34L10-27', c.shade, 2) +
      box(-19, -5, 13, 6, '#33302f', 3) +
      box(7, -5, 13, 6, '#33302f', 3) +
      box(-25, -27, 50, 24, c.birch, 6) +
      path('M-25-13H25V-8Q25-3 20-3H-20Q-25-3-25-8Z', c.red) +
      path(windows.join(''), c.by('#c4e2ee', '#ffeeb4')) +
      line('M-20-25H18', '#fff', 1.6, c.by(0.9, 0.4))
  );
}

/** The river, the other bank, and the bridge. Its tram keeps time with the small one. */
function view(c, t) {
  const [far, near, steel, foam] = c.by(
    ['#a5c3d3', '#8fb5b3', '#6c8fab', '#ffffff'],
    ['#5a5191', '#3b3d7a', '#29306a', '#ffcf9f']
  );
  const cloud = (x, y, scale) =>
    at(
      x,
      y,
      path(
        'M-62 16C-72 4-58-6-46-3C-44-18-24-22-16-11C-8-28 20-28 24-10C34-18 50-10 48 1C62-2 72 8 62 16Z',
        c.cloud
      ),
      { scale }
    );
  const skyline =
    'M82 322V300H96V290H104V300H122L132 284L142 300H160V276H166L171 262L176 276H182V304H204V294H222V304H238V280H252V304H268V292H282V326H82Z';
  const trees =
    'M82 326C100 312 118 318 132 314C160 306 190 318 214 312C240 306 262 316 282 310V328H82Z';
  const waves = 'M96 344H132M218 341H258M190 366H238M250 360H276M108 372H150';
  const boat =
    line('M205 342V332', foam, 1.6) +
    box(199, 338, 9, 6, c.by('#fff', '#ffe49a'), 1) +
    path('M192 344H220L215 352H197Z', c.red);
  const { cable, ropes, truss, deck, bulbs } = short;
  const bridge =
    line(cable, steel, 5) +
    line(ropes, steel, 2, 0.8) +
    line(truss, steel, 3) +
    path(deck, steel) +
    at(-110 + 520 * ride(t), 2, tram(c)) +
    path('M-8 14L-6-120H6L8 14ZM264 14L266-120H278L280 14Z', steel) +
    (c.night ? line(bulbs, '#ffe2a0', 9) : '');
  return (
    box(82, 102, 200, 284, c.sky) +
    (c.night
      ? line('M100 124v.1M150 142v.1M212 120v.1M254 150v.1M128 172v.1', '#fff3d8', 3.4, 0.9)
      : oval(104, 128, 190, 170, c.glow)) +
    cloud(126, 236, 0.86) +
    cloud(238, 156, 0.8) +
    cloud(250, 262, 0.5) +
    path(skyline, far) +
    path(trees, near) +
    box(82, 324, 200, 64, c.river) +
    line(waves, foam, 3, 0.65) +
    boat +
    at(133, 326, bridge, { scale: 0.42 })
  );
}

function casement(c, t) {
  const gleam = 'M88 108H150L96 180H88ZM196 210H262L196 316ZM88 330L172 204V240L88 372Z';
  return (
    box(62, 82, 240, 322, c.birch, 6) +
    line('M66 400V88H296', c.edge, 3, 0.8) +
    box(76, 96, 212, 296, c.shade, 3, 0.3) +
    `<clipPath id="${c.id('hole')}">${box(82, 102, 200, 284, '#000')}</clipPath>` +
    `<g clip-path="url(#${c.id('hole')})">${view(c, t)}${path(gleam, '#fff', c.by(0.24, 0.06))}</g>` +
    path('M177 102H187V190H282V202H187V386H177V202H82V190H177Z', c.birch) +
    line('M178 102V190H82M178 202V386', c.edge, 2, 0.9) +
    path('M44 398L58 386H308L326 398Z', c.by('#fffaea', '#d9a87a')) +
    box(42, 397, 286, 18, c.birch, 5) +
    path('M54 415H318L306 430H66Z', c.shade, 0.2)
  );
}

const pane = (x, y, w = 8, h = 11) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const arch = (x, y, w, h) =>
  `M${x - w / 2} ${y}V${y - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}Z`;

/** The Palace of Culture, 174 high. */
const palace = (c) =>
  path('M752 396V356L758 353V396ZM762 353V306L767 303V353ZM771 303V276L775 274V303Z', c.honey) +
  path('M758 353H767V303H775V274H777L783 222L789 274H791V303H799V353H808V396H758Z', c.walnut) +
  path(
    'M777 274L783 222V274ZM756 354L760 338L764 354ZM802 354L806 338L810 354ZM765 304L768 290L771 304ZM795 304L798 290L801 304Z',
    c.honey
  ) +
  line('M758 353H808M767 303H799M775 274H791', c.by('#e7b679', '#c1946f'), 3) +
  path([772, 781, 790].map((x) => pane(x, 312, 4, 34)).join(''), c.pane) +
  path([764, 773, 797].map((x) => pane(x, 362, 5, 28)).join(''), c.pane) +
  path(arch(787, 396, 12, 24), c.fire);

/** The toy town. Its houses are blocks with a front and, towards the window, a narrow side. */
function town(c, t) {
  const side = c.by('#fff8e4', '#c1946f');
  // In the evening somebody comes home or goes to bed now and then.
  const during = (from, to) => t > from && t < to;
  const glass = (on) => (on ? c.pane : c.gone);
  const gate =
    path('M594 396V306L606 300V396Z', side) +
    path('M606 300H654V396H606Z', c.birch) +
    line(
      'M611 311H627M637 315H650M610 347H614M646 354H651M610 382H613M647 384H651',
      c.ground,
      1.5,
      0.16
    ) +
    path('M590 308L606 300H662L646 256H622Z', c.slate) +
    path('M590 308L606 300L622 256Z', '#fff', 0.3) +
    line('M622 256V246M646 256V246', c.walnut, 3) +
    path(arch(630, 396, 26, 40), c.fire) +
    (c.night ? path('M617 396H643L654 404H606Z', '#ffd98c', 0.6) : '') +
    path(arch(618, 336, 9, 16) + arch(642, 336, 9, 16), c.pane);
  const pointed =
    path('M658 396V326L666 322V396Z', side) +
    path('M666 396V322L685 284L704 322V396Z', c.honey) +
    path('M654 330L662 326L681 286L685 278L709 322L704 326L685 288L666 326Z', c.walnut) +
    path(pane(674, 334) + pane(689, 334), c.pane) +
    path(pane(689, 356), glass(!during(0.5, 0.86))) +
    path(pane(674, 356), glass(during(0.42, 0.93))) +
    path(arch(685, 396, 13, 20), '#6a432f') +
    oval(685, 311, 5, 5, c.pane);
  const stepped =
    path('M704 396V344L710 341V396Z', side) +
    path('M710 396V341H715V330H720V319H725V308H733V319H738V330H743V341H748V396Z', c.birch) +
    path(pane(715, 349, 7, 10) + pane(726, 330, 7, 10), c.pane) +
    path(pane(737, 349, 7, 10), glass(!during(0.2, 0.64))) +
    path(pane(726, 349, 7, 10), glass(during(0.3, 0.75))) +
    path(arch(730, 396, 16, 18), c.fire);
  const opera =
    path('M814 396V350L819 347V396Z', side) +
    box(819, 347, 32, 49, c.birch) +
    path('M815 349C815 334 828 334 834 314C840 334 854 334 854 349Z', c.slate) +
    line('M834 316V304', c.walnut, 3) +
    path(arch(828, 374, 7, 15), c.pane) +
    path(arch(842, 374, 7, 15), glass(!during(0.35, 0.8)));
  const tree = (x, r) =>
    line(`M${x} 396V${396 - 1.6 * r}`, c.by('#8b5d3a', '#5e4340'), 3) +
    oval(x, 396 - 2.4 * r, r, r, c.by('#76a5a0', '#3e6a7c')) +
    oval(x - 0.3 * r, 396 - 2.7 * r, 0.45 * r, 0.4 * r, '#fff', 0.35);
  const shadow =
    'M602 390V316L618 308L634 264H658L674 308L697 292L716 330L732 338L745 314L760 345L774 361L779 311L787 282L795 230L803 282L811 311V345L827 357Q828 342 846 322Q864 342 866 357V390Z';
  const { telescope, cat, neighbours } = friends(c);
  if (c.wide)
    return (
      path(
        'M615 390V330L640 294H662L676 316L697 292L716 330L732 338L745 314L760 345V356L784 322L806 350V390Z',
        c.shade,
        0.15
      ) +
      put(gate + cat, [654, 396], [654, 396], 0.75) +
      stepped +
      pointed +
      at(-50, 0, opera) +
      telescope +
      neighbours +
      tree(660, 9) +
      tree(760, 8)
    );
  return (
    path(shadow, c.shade, 0.15) +
    gate +
    stepped +
    pointed +
    opera +
    palace(c) +
    telescope +
    cat +
    neighbours +
    tree(660, 9) +
    tree(812, 10)
  );
}

/**
 * His friends live in the town, he has thought of all of them: a telescope for the professor, a
 * cat in the window of the gate, a bakery with an awning, a stork on the chimney, a barber's pole.
 * Only Karolina is out on the river with her boat.
 */
function friends(c) {
  const [white, red, brass, green, fur] = c.by(
    ['#fffaf0', '#dc4b45', '#f0bb4a', '#3a7859', '#e8803a'],
    ['#ead3b4', '#b23f46', '#d99f4c', '#2b6a53', '#b8622f']
  );
  const awning = (odd) =>
    range(5)
      .filter((i) => i % 2 === odd)
      .map((i) => `M${719 + 4.4 * i} 366h4.4L${n(717.2 + 5.2 * (i + 1))} 376a2.6 2.6 0 0 1-5.2 0Z`)
      .join('');
  const telescope = at(
    680,
    306,
    box(-16, -4.5, 6, 9, brass, 1) + box(-10, -3.5, 10, 7, green) + box(0, -3, 7, 6, brass, 1),
    { angle: 42 }
  );
  const cat =
    path('M637 336V329L637.5 323L640.5 326H643.5L646.5 323V336Z', fur) +
    line('M640.5 330v.1M643.5 330v.1', '#3a1d14', 1.4);
  const neighbours =
    path(awning(0), red) +
    path(awning(1), white) +
    box(741, 322, 6, 20, c.walnut) +
    path('M734 317H754L750 324H738Z', c.by('#8a5a3a', '#5f423c')) +
    path('M738 317C736 309 744 306 749 311L748 317Z', white) +
    path('M741 311L733 313L739 316Z', c.shade) +
    line('M748 312Q751 307 749 303', white, 2.6) +
    line('M750 303L756 305', red, 2) +
    box(749, 370, 7, 24, white, 2) +
    line('M750 378L755 374M750 385L755 381M750 392L755 388', red, 2.2) +
    line('M750 369H755M750 395H755', brass, 3);
  return { telescope, cat, neighbours };
}

/** Home of a beaver, the most careful of all his models. */
function lodge(c) {
  const [dark, brown, tan, pale] = c.by(
    ['#7a4d32', '#a06a41', '#cc9358', '#ffe3b0'],
    ['#5a3d3c', '#7d5444', '#a87652', '#dcb083']
  );
  // Each stick from the ground to the end that he has bitten to a point.
  const sticks = [
    [82, 392, 143, 334, dark, 9],
    [164, 392, 103, 332, dark, 9],
    [102, 394, 131, 324, brown, 9],
    [144, 394, 113, 326, brown, 9],
    [70, 394, 128, 344, tan, 10],
    [176, 394, 116, 342, tan, 10],
    [86, 395, 134, 353, brown, 9],
    [162, 395, 108, 354, pale, 7],
  ].map(([x1, y1, x2, y2, color, width]) => {
    const [dx, dy] = [(x2 - x1) / 9, (y2 - y1) / 9];
    const gleam = `M${n(x1 + dx)} ${n(y1 + dy - 2)}L${n(x2 - dx)} ${n(y2 - dy - 2)}`;
    return (
      line(`M${x2} ${y2}l${n(dx)} ${n(dy)}`, pale, 0.5 * width) +
      line(`M${x1} ${y1}L${x2} ${y2}`, color, width) +
      line(gleam, pale, 1.4, 0.4)
    );
  });
  return (
    path('M72 397C80 366 104 346 123 344C142 346 166 366 174 397Z', dark) +
    sticks.join('') +
    path('M107 397V382a16 16 0 0 1 32 0V397Z', tan) +
    path('M113 397V383a10 10 0 0 1 20 0V397Z', c.fire)
  );
}

/** The road from the window sill over the bridge to the shelf, or on the wide stage from the books. */
function crossing(c, t) {
  const { end, cable, ropes, truss, deck, bulbs } = c.wide ? long : short;
  const [foot, ground, scale] = c.wide ? [372, rail, 0.68] : [306, 396, 1];
  const x = c.wide ? 284 + 504 * ride(t) : 100 + 526 * ride(t);
  const u = clamp((x - foot) / (scale * end));
  const tilt = u > 0 && u < 1 ? -8 * (1 - 2 * u) : 0;
  const tower = (foot) =>
    path(`M${foot - 10} 0L${foot - 7}-116H${foot + 7}L${foot + 10} 0Z`, c.honey) +
    line(`M${foot - 6}-112L${foot - 8}-3`, c.edge, 2, 0.6) +
    box(foot - 12, -44, 24, 6, c.birch, 2) +
    box(foot - 11, -86, 22, 6, c.birch, 2) +
    box(foot - 12, -122, 24, 9, c.birch, 3);
  const strings = line(cable, c.string, 5) + line(ropes, c.string, 2);
  return (
    (c.wide
      ? ''
      : at(314, 391, line(cable, c.string, 4) + line(ropes, c.string, 1.6), { opacity: 0.4 })) +
    at(x, ground - 2 + scale * deckAt(u), tram(c), {
      angle: tilt * (c.wide ? 0.5 : 1),
      scale: c.wide ? 0.82 : 1,
    }) +
    at(
      foot,
      ground,
      (c.wide ? at(8, -6, c.stamp('strings', strings), { opacity: 0.35 }) : '') +
        line(truss, c.by('#b77d48', '#94664f'), 3) +
        path(deck, c.honey) +
        c.stamp('strings', strings) +
        (c.night ? line(bulbs, '#ffcf80', 16, 0.35) + line(bulbs, '#fff3c4', 8) : '') +
        tower(0) +
        tower(end),
      { scale }
    )
  );
}

function shelf(c) {
  return (
    path('M566 412H872L858 430H580Z', c.shade, 0.2) +
    path('M560 398L574 389H852L866 398Z', c.birch) +
    box(558, 396, 310, 19, c.honey, 6) +
    line('M612 408H664M690 411H752M780 407H834', c.ground, 1.6, 0.2) +
    line('M566 400H858', c.edge, 2.5, 0.7)
  );
}

/** The height of the shelf on the wide stage: the roofs still fit under the edge of the usual one. */
const rail = 428;

/** A board on the wall, with its upper side at 0. */
const board = (c, x, w) =>
  path(`M${x + 8} 14H${x + w + 6}L${x + w - 8} 30H${x + 20}Z`, c.shade, 0.2) +
  path(`M${x} 2L${x + 12}-7H${x + w - 12}L${x + w} 2Z`, c.birch) +
  box(x - 2, 0, w + 4, 17, c.honey, 6) +
  line(`M${x + 6} 4H${x + w - 6}`, c.edge, 2.5, 0.7);

/** Four thick books, and the tunnel that he has gnawed for the tram. */
function books(c) {
  const [bare, bitten] = c.by(['#fff0cd', '#d9ab72'], ['#e8bd8b', '#9c7060']);
  const spine = (x, w, h, paint, mark) =>
    box(x, -h, w, h, paint, 2.5) +
    line(`M${x + 1} ${8 - h}h${w - 2}M${x + 1} ${14 - h}h${w - 2}`, mark, 2, 0.8);
  return (
    path('M58 0V-68L68-60V0Z', c.shade, 0.2) +
    spine(0, 14, 66, c.slate, c.edge) +
    spine(14, 18, 78, c.red, c.edge) +
    spine(32, 13, 62, c.paper, bitten) +
    spine(45, 15, 72, c.deep, c.edge) +
    path('M9 0Q5-7 11-12Q9-20 17-23Q19-32 28-30Q36-35 42-28Q50-26 49-18Q55-12 50-7L52 0Z', bitten) +
    path('M11 0Q8-7 13-11Q12-19 19-21Q22-29 29-27Q36-31 41-25Q47-23 46-17Q52-11 48-6L50 0Z', bare) +
    path('M17 0V-10a13 13 0 0 1 26 0V0Z', c.fire)
  );
}

/** The newest house gets its roof. */
function crane(c, t) {
  const yellow = c.by('#eaa93a', '#c98a4c');
  const roof =
    line('M0 0V16M0 14L-9 24M0 14L9 24', c.by('#4a6480', '#1c2b55'), 1.4) +
    path('M-16 34L-9 22H9L16 34Z', c.red);
  return (
    box(-41, -22, 26, 22, c.birch) +
    path('M-41-22v-5h5v5zM-31-22v-5h6v5zM-20-22v-5h5v5z', c.birch) +
    path(pane(-36, -16, 6, 9) + pane(-26, -16, 6, 9), c.gone) +
    line('M-4 0V-70M4 0V-70M-4-2L4-12L-4-22L4-32L-4-42L4-52L-4-62', yellow, 2.4) +
    line('M-36-66H26M-34-66L0-82L24-66M0-82V-66', yellow, 2.4) +
    box(14, -66, 13, 11, c.deep, 2) +
    box(-6, -66, 12, 12, c.red, 2) +
    box(-9, -4, 18, 4, c.deep, 1) +
    at(-28, -66, roof, { angle: 4 * swing(t, 2) })
  );
}

/** Whoever hangs the Leaning Tower like this has got it upright at last. */
function picture(c) {
  const stone = c.by('#fffaee', '#e2c9ab');
  const doors = range(24).map(
    (i) => `M${n(5.4 * (i % 4) - 8.1)} ${-11 * Math.floor(i / 4) - 3.5}v-2`
  );
  const tower =
    range(6)
      .map((i) => box((i - 26) / 2, -11 * i - 10, 26 - i, 9.4, stone, 1))
      .join('') +
    line(doors.join(''), c.by('#c2966a', '#7d5f6a'), 2.6) +
    box(-7, -76, 14, 10, stone, 2) +
    path('M-7-76L0-84L7-76Z', c.red);
  return at(
    442,
    234,
    at(8, 11, box(-49, -59, 98, 118, c.shade, 4, 0.24)) +
      box(-50, -60, 100, 120, c.walnut, 5) +
      line('M-46 56V-56H44', c.by('#dba878', '#b98562'), 2.5, 0.8) +
      box(-40, -50, 80, 100, c.paper, 2) +
      box(-33, -43, 66, 86, c.by('#aed8ec', '#7f7ab4'), 1) +
      path('M-33 24Q-10 14 33 26V43H-33Z', c.by('#a5c78d', '#5f7b74')) +
      path('M-24 30C-30 14-26-2-22-8C-18-2-14 14-20 30Z', c.by('#5a9076', '#39595e')) +
      at(8, 34, tower, { angle: -8 }),
    { angle: 8 }
  );
}

function globe(c) {
  return (
    line('M668 0V152', c.by('#4a6480', '#1c2b55'), 3) +
    path('M654 164Q654 150 668 150Q682 150 682 164Z', c.honey) +
    oval(668, 200, 42, 42, c.globe) +
    oval(652, 184, 13, 9, '#fff', 0.9)
  );
}

/** Drawers with plans, and next to them the rolls. Three of the rolls are his lunch. */
function sideboard(c) {
  const drawer = (x, y) =>
    box(x, y, 128, 25, c.slate, 4) +
    line(`M${x + 5} ${y + 2}H${x + 121}`, '#fff', 2, c.by(0.35, 0.12)) +
    box(x + 50, y + 9, 28, 8, c.birch, 3, 0.85);
  const roll = (x, y, r, blue) => {
    const turn = (a) => `M${n(x + a)} ${y}a${n(a)} ${n(a)} 0 1 0 ${n(-a)} ${n(a)}`;
    return (
      oval(x, y, r, r, blue ? c.blueprint : c.paper) +
      line(turn(0.58 * r) + turn(0.24 * r), blue ? '#dcecf6' : '#bfa07a', 2.2, 0.9)
    );
  };
  const log = (x, y, r) =>
    oval(x, y, r, r, c.by('#fffaf0', '#d9c8bd')) +
    oval(x, y, 0.78 * r, 0.78 * r, c.honey) +
    `<circle cx="${x}" cy="${y}" r="${n(0.42 * r)}" fill="none" stroke="#a0673a" stroke-width="2"/>` +
    oval(x, y, 1.8, 1.8, '#a0673a');
  const back = box(0, 0, 63, 44, c.deep, 3) + box(0, 0, 63, 9, c.shade, 3, 0.4);
  // Where they lie in the six cells: x, y, radius, and whether the paper is blue.
  const [rolls, lunch] = [
    [
      [
        [17, 30, 13],
        [46, 31, 12.5, true],
      ],
      [
        [16, 32, 11.5, true],
        [43, 27, 16],
      ],
      [
        [16, 32, 11.5],
        [39, 32, 11.5],
        [28, 14, 10.5, true],
      ],
      [[31, 28, 15.5, true]],
      [],
      [
        [17, 29, 14],
        [46, 31, 12, true],
      ],
    ],
    [
      [17, 32, 12],
      [43, 32, 12],
      [30, 12, 11.5],
    ],
  ];
  const again = (name, art, size) => (x, y, r, blue) =>
    c.wide
      ? at(x, y, c.stamp(name + (blue ? 'blue' : ''), art(0, 0, size, blue)), {
          scale: r ? n(r / size) : 1,
        })
      : art(x, y, r, blue);
  const drawers = range(6).map((i) =>
    again('drawer', drawer)(72 + 134 * (i % 2), 648 + 29 * Math.floor(i / 2))
  );
  const cells = rolls.map((list, i) =>
    at(
      344 + 66 * (i % 3),
      643 + 47 * Math.floor(i / 3),
      c.stamp('cell', back) +
        list.map((one) => again('roll', roll, 14)(...one)).join('') +
        (i === 4 ? lunch.map((one) => again('log', log, 12)(...one)).join('') : '')
    )
  );
  return (
    oval(302, 757, 316, 20, c.under) +
    box(72, 738, 26, 18, c.walnut, 4) +
    box(504, 738, 26, 18, c.walnut, 4) +
    box(60, 634, 484, 108, c.deep, 6) +
    drawers.join('') +
    cells.join('') +
    box(60, 638, 484, 9, c.shade, 0, 0.35) +
    box(50, 618, 504, 22, c.birch, 7) +
    line('M84 631H176M210 634H330M356 630H420M452 634H530', c.ground, 1.6, 0.18) +
    line('M60 623H540', c.edge, 2.5, c.by(0.9, 0.5))
  );
}

/** A crate with plans and a T-square, and a set square. All of it stands upright. */
function tools(c) {
  const [white, rim] = c.by(['#fbf3e2', '#ffffff'], ['#d8c0ae', '#f3dcbc']);
  const roll = (x, top, blue) =>
    box(x, top, 16, 606 - top, blue ? c.blueprint : white, 3) +
    line(`M${x + 11} ${top + 5}V600`, c.shade, 1.6, 0.3) +
    oval(x + 8, top + 2, 8, 4, blue ? '#a6cae6' : rim) +
    line(`M${x + 4} ${top + 2}h7`, c.shade, 1.6, 0.4);
  const square =
    path('M470 618H548V522ZM504 605L535 568V605Z', c.honey) +
    line('M476 616L546 530', c.edge, 2, 0.7);
  const crate =
    roll(374, 520) +
    box(410, 474, 9, 130, c.honey, 2) +
    box(393, 466, 43, 12, c.walnut, 3) +
    line('M397 470H431', c.edge, 1.8, 0.5) +
    roll(391, 500, true) +
    roll(417, 534) +
    roll(434, 512, true) +
    box(369, 556, 88, 62, c.walnut, 4) +
    line('M371 577H455M371 598H455', c.ground, 2.5, 0.45) +
    line('M373 559H453', c.by('#dba878', '#b98562'), 3);
  return c.wide
    ? // The crate stands on the floor, the set square on the sideboard.
      put(path('M548 526L564 546V618H548Z', c.shade, 0.18) + square, [548, 618], [150, 676], 0.76) +
        oval(552, 791, 70, 11, c.under) +
        put(crate, [369, 618], [508, 794], 0.86)
    : path('M457 562L474 574V618H457ZM548 526L564 546V618H548Z', c.shade, 0.18) + square + crate;
}

/** A plan that was not good enough. */
function crumpled(c, x, y, r, paper, angle = 0) {
  return at(
    x,
    y,
    path('M-10-1Q-9-6-6-7L-2-6L1-10L5-8Q9-8 9-5L8-1L10 4L6 6Q4 10 1 9L-3 7L-8 8Q-9 4-7 3Z', paper) +
      c.stamp(
        'folds',
        path('M-1-1L8-1L10 4L6 6L2 5ZM-7 3L-1-1L-3 7L-8 8Z', c.shade, 0.16) +
          path('M-1-1L2 5L1 9L-3 7Z', c.shade, 0.3) +
          line('M-6-7L-1-1L5-8M-1-1L8-1', c.shade, 0.7, 0.3)
      ),
    { angle, scale: r / 10 }
  );
}

function table(c) {
  // So much wider on the wide stage.
  const more = c.wide ? 100 : 0;
  const far = (x) => x + more;
  const [bare, bitten] = c.by(['#fff0cd', '#c99a63'], ['#e8bd8b', '#8f665a']);
  const chip = (x, y, angle, scale) =>
    at(
      x,
      y,
      c.stamp(
        'chip',
        path('M-9 3L-4-3L7-1L10 5L1 8Z', bitten) + path('M-9 2L-4-5L7-3L10 3L1 5Z', bare)
      ),
      { angle, scale }
    );
  // One leg has been tasted: the bites run down its left side and up its right one.
  const left =
    'Q605 693 603 701Q610 703 608 712Q615 715 611 724Q614 732 607 737Q608 744 602 748Q603 754 598 758';
  const right = 'Q625 753 627 745Q620 742 624 734Q617 730 620 722Q618 714 625 710Q622 702 632 694';
  const leg =
    path(`M598 664V690${left}V774H632V756${right}V664Z`, c.honey) +
    path(
      `M598 690${left}Q606 751 612 757Q618 750 623 757Q628 751 632 756${right}Q627 690 621 695Q615 688 609 694Q604 688 598 690Z`,
      bare
    ) +
    line('M607 703l10 4M610 714l7 3M612 726l6 1M608 738l11-3M606 747l13-4', bitten, 1.8, 0.8);
  const bin =
    oval(728, 770, 66, 13, c.under) +
    crumpled(c, 708, 688, 17, c.paper) +
    crumpled(c, 746, 686, 18, c.blueprint, 40) +
    crumpled(c, 727, 680, 16, c.paper, 110) +
    path('M686 694H770L761 761Q760 768 752 768H704Q696 768 695 761Z', c.slate) +
    line('M700 706L706 756', '#fff', 4, c.by(0.3, 0.12)) +
    line('M686 695H770', c.by('#bcd2e1', '#83a6d2'), 6);
  const pencils = ['#d3503f', '#3f6f9c', '#e2a73c']
    .map((color, i) => {
      const x = 636 + 52 * i;
      return line(`M${x} 642h30`, color, 4.5) + line(`M${x + 34} 642h4`, bare, 3.5);
    })
    .join('');
  const grid = `M650 580H${far(796)}M641 603H${far(812)}M632 625H${far(823)}M684 570L668 634M726 570V634M${far(768)} 570L${far(784)} 634`;
  const plan =
    'M664 614Q726 560 788 614' +
    (more ? 'M788 614Q838 578 888 614M808 616V604M838 616V597M868 616V604' : '') +
    `M650 616H${far(802)}M684 616V601M705 616V592M726 616V588M747 616V592M768 616V601`;
  return (
    oval(724 + more / 2, 777, 184 + more / 2, 20, c.under, 0.85) +
    box(642, 664, 20, 88, c.walnut) +
    box(far(792), 664, 20, 88, c.walnut) +
    (more ? at(56, 0, bin) : bin) +
    crumpled(c, 672, 770, 15, c.paper, 70) +
    leg +
    box(far(816), 664, 34, 110, c.honey, 3) +
    path(`M598 664H632V676H598ZM${far(816)} 664H${far(850)}V676H${far(816)}Z`, c.ground, 0.25) +
    chip(578, 772, 12, 1.1) +
    chip(596, 783, -20, 0.9) +
    chip(646, 780, 30, 1) +
    chip(634, 770, -8, 0.8) +
    chip(560, 785, -34, 0.8) +
    chip(612, 776, 8, 1.2) +
    path(`M628 556H${far(822)}L${far(860)} 650H590Z`, c.birch) +
    path(`M646 567H${far(806)}L${far(833)} 636H619Z`, c.blueprint) +
    line(grid, '#bcd9ec', 1.2, 0.4) +
    line(plan, '#eef7fc', 2.8) +
    pencils +
    box(582, 646, far(284), 22, c.honey, 7) +
    line(`M616 659H690M716 662H${far(770)}M${far(792)} 658H${far(846)}`, c.ground, 1.6, 0.2) +
    line(`M592 651H${far(854)}`, c.edge, 2.5, 0.75)
  );
}

function lamp(c) {
  const shade =
    box(-10, -38, 20, 15, c.deep, 5) +
    path('M-13-27Q0-35 13-27L17-10Q37 4 39 29H-39Q-37 4-17-10Z', c.red) +
    path('M13-27L17-10Q37 4 39 29H22Q22 2 5-12L3-31Q8-30 13-27Z', c.by('#7d1f2a', '#3f1230'), 0.3) +
    line('M-25 14Q-20 0-9-9', '#ffe0cc', 5, c.by(0.75, 0.5)) +
    oval(0, 29, 39, 9, c.by('#c2433a', '#8f3440')) +
    oval(0, 30, 34, 6.5, c.by('#fff3da', '#fffbe2')) +
    oval(0, c.by(32, 33), 11, c.by(6, 9), c.by('#ffe9ae', '#ffffff'));
  return (
    (c.night
      ? oval(768, 512, 190, 160, c.glow, 0.7) +
        path('M737 494L807 512L852 650H594Z', c.cone) +
        oval(726, 606, 150, 48, c.pool, 0.5)
      : '') +
    line('M818 556L856 506L786 448', c.by('#466480', '#2a4167'), 9) +
    line('M816 554L852 506L785 451', c.by('#8fb0c9', '#5f84b0'), 2.5) +
    oval(856, 506, 9, 9, c.honey) +
    box(802, 548, 34, 13, c.deep, 5) +
    at(778, 475, shade, { angle: 14 })
  );
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const c = light(scope, night, wide);
    if (wide) {
      const sunny = (art) => at(-296, 150, art);
      const low = (art) => put(art, [582, 774], [634, 812], 0.8);
      return (
        `<defs>${c.defs}<clipPath id="${scope}front">${box(-198, 675, 368, 97, '#000')}</clipPath></defs>` +
        '<g stroke-linecap="round" stroke-linejoin="round">' +
        room(c) +
        (night ? '' : sunny(rays(c))) +
        sunny(casement(c, t)) +
        at(-276, 150, lodge(c)) +
        put(picture(c), [442, 234], [996, 538], 0.82) +
        put(globe(c), [668, 200], [1052, 388], 0.76) +
        at(0, rail, board(c, 246, 136) + board(c, 732, 262)) +
        crossing(c, t) +
        at(255, rail + 1, books(c), { scale: 0.95 }) +
        put(town(c, t), [606, 396], [768, rail], 0.74) +
        at(962, rail, crane(c, t), { scale: 0.95 }) +
        put(sideboard(c), [50, 756], [-206, 782], 0.76) +
        tools(c) +
        (night
          ? ''
          : `<g clip-path="url(#${scope}front)">${sunny(at(0, 0, rays(c, 525), { opacity: 0.3 }))}</g>`) +
        oval(1066, 794, 66, 12, c.under) +
        box(1022, 784, 84, 11, c.birch, 3) +
        put(palace(c), [783, 396], [1066, 785], 1.14) +
        low(table(c) + at(88, 0, lamp(c))) +
        (night ? '' : at(-290, 190, dust(t))) +
        '</g>'
      );
    }
    return (
      `<defs>${c.defs}</defs><g stroke-linecap="round" stroke-linejoin="round">` +
      room(c) +
      (night ? '' : rays(c)) +
      picture(c) +
      casement(c, t) +
      globe(c) +
      shelf(c) +
      crossing(c, t) +
      lodge(c) +
      town(c, t) +
      tools(c) +
      sideboard(c) +
      // The rays go on in front of the furniture, but not in front of the town.
      (night ? '' : at(0, 0, rays(c, 434), { opacity: 0.3 })) +
      table(c) +
      lamp(c) +
      (night ? '' : dust(t)) +
      '</g>'
    );
  },
};
