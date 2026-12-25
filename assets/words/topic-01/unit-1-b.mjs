/**
 * Unit 1, the other half. Each picture starts with its idea in a sentence or two. The things that
 * only it needs are drawn above, word by word in the same order.
 */

const ink = '#33202a';
const both = (part) => part(-1) + part(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);
/** Where a point goes when it is turned around 0 0, in degrees clockwise. */
function turned(x, y, angle) {
  const a = (angle * Math.PI) / 180;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

/** The width of a bird that turns round while u goes from 0 to 1. It never gets as thin as paper. */
const turning = (u) => (u < 0.5 ? 1 : -1) * Math.max(0.3, Math.abs(1 - 2 * u));

// odpocząć

/** A point in the middle of a trunk, u from the ground to the top, and how far it leans there. */
function onTrunk({ x, bend }, u) {
  const high = 236 - 0.26 * Math.abs(bend) * u;
  return { x: x + bend * u * u, y: 320 - high * u, slope: (2 * bend * u) / high };
}
const frond =
  'M0 0C12-36 62-50 106-4Q109 1 103 1L90-2Q97 8 90 12Q80 8 73 0Q79 13 70 17Q60 12 54 2Q58 16 48 19Q39 13 35 3Q36 15 27 17Q19 10 15 2Q8 4 0 0Z';
/** A palm that stands at x. `bend` moves its top. */
function palm(k, tree) {
  const edge = (side) =>
    [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => {
      const { x, y, slope } = onTrunk(tree, u);
      const wide = side * (17 - 7 * u + 6 * (1 - u) ** 6);
      return [x + wide, y + wide * slope];
    });
  // A smooth way through the points.
  const smooth = (points) =>
    points
      .slice(1)
      .map(([px, py], i) => {
        const [ax, ay] = points[i];
        const [ex, ey] = i === points.length - 2 ? [px, py] : [(ax + px) / 2, (ay + py) / 2];
        return k.d`Q${ax} ${ay} ${ex} ${ey}`;
      })
      .join('');
  const [left, right] = [edge(-1), edge(1).reverse()];
  const [[lx, ly], [rx, ry]] = [left[0], right[0]];
  const foot = k.d`Q${tree.x + 24} 327 ${tree.x} 327Q${tree.x - 24} 327 ${lx} ${ly}Z`;
  const trunk = k.d`M${lx} ${ly}${smooth(left)}L${rx} ${ry}${smooth(right)}${foot}`;
  const rings = [0.12, 0.26, 0.4, 0.7, 0.84].map((u) => {
    const { x, y, slope } = onTrunk(tree, u);
    const wide = 11.5 - 6 * u;
    return k.d`M${x - wide} ${y - wide * slope - 3}Q${x} ${y + 5} ${x + wide} ${y + wide * slope - 3}`;
  });
  const [knot, top] = [onTrunk(tree, 0.58), onTrunk(tree, 1)];
  const tie = (dy) => {
    const [y, rise] = [knot.y + dy, 9.5 * knot.slope];
    return k.d`M${knot.x - 9.5} ${y - rise}L${knot.x + 9.5} ${y + rise}`;
  };
  const leaf = (angle, side, scale, tone) =>
    k.at(0, 0, k.path(frond, tone) + k.line('M10-12C32-33 62-34 86-15', '#e6f5c9', 3, 0.4), {
      angle: side * angle,
      sx: side * scale,
      sy: scale,
    });
  const crown =
    leaf(14, -1, 0.88, 'pine') +
    leaf(14, 1, 0.88, 'pine') +
    leaf(-26, -1, 0.95, 'leaf') +
    leaf(-26, 1, 0.95, 'leaf') +
    leaf(-68, 1, 0.8, 'leaf') +
    k.solid(k.disc(-9, 7, 11), 'wood', 4) +
    k.solid(k.disc(11, 8, 11), 'wood', 4);
  return (
    k.shadow(tree.x, 322, 42) +
    k.solid(trunk, 'wood', 6) +
    k.line(rings.join(''), '#8a4a24', 4, 0.55) +
    k.line(tie(-5) + tie(3), '#d9ad78', 8) +
    k.line(tie(-6) + tie(2), 'cream', 7) +
    k.at(top.x, top.y, crown, { angle: (Math.atan(top.slope) * 180) / Math.PI })
  );
}

/** One of his short legs with its hoof, from the hip at 0 0 to the right. `turn` moves it in the hip. */
const hoofed = (k, turn) =>
  k.at(
    0,
    0,
    k.line('M0 0L58 0', '#6e3819', 35) +
      k.line('M0-3L58-3', '#96522c', 28) +
      k.solid('M56-19C70-21 82-15 83-2C84 12 74 19 57 18Q51 0 56-19Z', '#4a2716', [2, 5]) +
      k.line('M82-1H69', '#2c150c', 3.5),
    { angle: turn }
  );

// podłączyć
/** A plug that lies along its way: the tips of its prongs are at 0 0 and point to the right. */
const plug = (k) =>
  k.solid(k.pill(-103, -42, 24, 26, 7), 'coral', 3) +
  k.line('M-112-45H-94', '#a22932', 3, 0.5) +
  k.solid('M-126-20C-126-30-120-34-112-34H-70V34H-112C-120 34-126 30-126 20Z', 'coral', [4, 9]) +
  k.line('M-101-12V14', '#a22932', 5, 0.45) +
  k.solid(
    'M-78-42H-52C-42-42-37-22-37 0C-37 22-42 42-52 42H-78C-84 42-88 38-88 32V-32C-88-38-84-42-78-42Z',
    'coral',
    [5, 11]
  ) +
  k.line('M-115-23H-96M-76-31H-57', '#ffd2bd', 5, 0.85);
/** A socket that grows in the meadow like a flower, and the plug with its tips at `tip`. */
function socket(k, tip) {
  const plate = 'M-20-64L22-70Q38-72 38-56V56Q38 72 22 70L-20 64Q-34 62-34 48V-48Q-34-62-20-64Z';
  const prongs =
    k.line('M-44-15H-5M-44 15H-5', 'steel', 11) + k.line('M-44-18H-8M-44 12H-8', '#ffffff', 3, 0.8);
  // What goes in disappears behind the near edge of the hollow, and the prongs in their holes.
  const outside = 'M-400-300H0V-48A24 48 0 0 1 0 48V300H-400Z';
  return (
    k.line('M6 50C4 70 10 76 8 92', 'leaf', 13) +
    k.path('M8 88C-6 64-32 62-46 72C-34 88-12 94 8 88Z', 'leaf') +
    k.path('M8 88C20 68 42 62 56 70C46 86 26 92 8 88Z', 'pine') +
    k.path('M-10-66L30-72Q46-74 46-58V58Q46 74 30 72L-10 66Z', '#d9ad78') +
    k.solid(plate, 'cream', 5) +
    k.inset('M0-48A24 48 0 0 1 0 48A24 48 0 0 1 0-48Z', '#e9c793', 9) +
    k.oval(8, 0, 16, 35, '#f7e2bd') +
    k.oval(9, -15, 4, 6.5, 'navy') +
    k.oval(9, 15, 4, 6.5, 'navy') +
    k.clip('M-400-300H9V300H-400Z', k.at(tip, 0, prongs)) +
    k.clip(outside, k.at(tip, 0, plug(k)))
  );
}
/** A crescent with a face. `on` 0…1 switches it on and wakes it. */
function moon(k, on) {
  const lit = (off, color) => k.blend(off, color, on);
  const dent = lit('#525b96', '#f4c566');
  const awake = k.ramp(on, 0.5, 0.9);
  return (
    k.gradient('moon', [
      lit('#8a93c4', '#fffbe2'),
      lit('#6a74ad', '#ffe79c'),
      lit('#525b96', '#f8bf54'),
    ]) +
    k.solid('M24-56A61 61 0 1 0 57 24A47 47 0 0 1 24-56Z', 'moon', 7) +
    k.oval(-34, -36, 7, 6, dent, 0.55) +
    k.oval(-51, -4, 4, 4, dent, 0.55) +
    k.oval(-36, 21, 9.5, 7.5, '#ff8f78', 0.6 * on) +
    (awake < 0.5
      ? k.line('M-35-2Q-25 8-15-1', ink, 4.5)
      : k.oval(-25, -4, 7, 9.5 * awake, ink) + k.oval(-22, -8, 2.8, 2.8, '#ffffff')) +
    k.line('M-18 21Q-7 33 7 24', ink, 4.5)
  );
}

// strzyc

/** Scissors around their screw. The blades point to the left, `open` goes from 0 to 1. */
function scissors(k, open) {
  const half =
    k.line('M2 2C24 6 36 10 52 20', 'coral', 15) +
    k.line(k.disc(80, 30, 25), 'coral', 14) +
    k.line('M62 14A27 27 0 0 1 84 4', '#ffc4ae', 4, 0.9) +
    k.solid('M14-9C-10-22-84-20-126-4Q-134 0-126 2L12 10Z', 'steel', [0, 5]) +
    k.line('M-104-7C-70-14-34-14-10-10', '#ffffff', 3.5, 0.9);
  const side = (s) => k.at(0, 0, half, { angle: 19 * s * open, sy: s });
  return side(-1) + side(1) + k.solid(k.disc(0, 0, 8), 'gold', 3);
}
// The wool in tufts: at which angle around the head (0 is on the right, -90 on top), how far, how
// big. The scissors go round from the right to the left, so the angle also tells when a tuft falls.
const wool = [
  ...[-206, -180, -154, -128, -103, -77, -52, -26, 0, 26].map((a, i) => [a, i % 2 ? 108 : 114, 1]),
  ...[-168, -132, -96, -60, -24].map((a) => [a, 68, 0.92]),
  ...[-162, -92, -20].map((a) => [a, 28, 0.68]),
].map(([angle, far, size], i) => {
  const [x, y] = turned(far, 0, angle);
  return { x, y, size, falls: 0.06 + 0.44 * ((26 - angle) / 232), grows: ((i * 7) % 18) / 18 };
});

// jedyny

/** An umbrella on its stick. 0 0 is in the middle of its rim, `open` goes from 0 to 1. */
function umbrella(k, open) {
  const roof =
    k.solid('M-78 0C-78-84 78-84 78 0Q61-14 43 0Q22-14 0 0Q-22-14-43 0Q-61-14-78 0Z', 'coral', 6) +
    k.path('M0-64C-28-58-41-32-43 0Q-22-14 0 0Q22-14 43 0C41-32 28-58 0-64Z', '#fff1d6') +
    k.line('M0-62V-4', '#e3bd8f', 2.5) +
    k.line('M-57-24Q-49-43-31-53', '#ffd2bd', 5, 0.9);
  return (
    k.line('M0-60V96Q0 108 11 108Q21 108 21 98', 'wood', 7) +
    k.line('M0-62V-72', 'gold', 8) +
    k.at(0, -62, k.at(0, 62, roof), { sx: 0.13 + 0.87 * open, sy: 1.22 - 0.22 * open })
  );
}
/** The wing of a bird of the kit once more, to lie on what it holds. */
const wing = (k) =>
  k.path('M4-6C-14-8-34 6-38 26C-20 30 4 24 10 6Q10-4 4-6Z', '#5b9fdb') +
  k.line('M-29 20C-19 20-9 15-4 8', '#fff6dc', 2.6, 0.35);
const stormCloud = (k) =>
  k.solid(
    k.disc(-112, 2, 36) +
      k.disc(-62, 8, 46) +
      k.disc(4, 0, 58) +
      k.disc(70, 10, 44) +
      k.disc(116, 0, 34),
    'storm',
    9
  );

// zaczynać

/**
 * A snail that means business: its tail is at 0 0, it is 198 long and looks to the right. `sx` and
 * `sy` stretch it, only its eyes stay round. `wind` blows its ribbons back, `eager` 0…1 lowers its
 * lids, `open` 0…1 opens its mouth.
 */
function snail(k, { sx, sy, wind, eager, open }) {
  const skin = '#e39a4d';
  const eye = (x, y) => {
    const [out, inner] = [k.lerp(-30, -6, eager), k.lerp(-30, 2, eager)];
    const edge = k.d`M-20 ${out - 2}L20 ${inner + 2}`;
    const ball =
      k.solid(k.disc(0, 0, 17), 'paper', 3) +
      k.oval(5, 0, 8.5, 10.5, ink) +
      k.oval(8, -4, 3.2, 3.4, '#ffffff') +
      k.clip(k.disc(0, 0, 18), k.path(k.d`${edge}V-30H-20Z`, skin) + k.line(edge, '#9c5a24', 4.5));
    return (
      k.line(k.d`M${x - 1} -84Q${x - 4} -100 ${x} ${y}`, skin, 12) +
      k.at(x, y, ball, { sx: 1 / sx, sy: 1 / sy })
    );
  };
  const ribbon = (dy, long) =>
    k.d`M132-68Q${114 - 0.4 * long} ${8 * wind - 74 + dy} ${132 - long} ${dy - 68 - 7 * wind}`;
  // Half circles that get bigger and bigger: the shell.
  const ends = [0, 8, -16, 24, -32, 40];
  const spiral = ends.slice(1).map((to, i) => {
    const r = Math.abs(to - ends[i]) / 2;
    return `A${r} ${r} 0 0 1 ${to} 0`;
  });
  const low = 21 * open;
  const mouth =
    open > 0.1
      ? k.clip(
          k.d`M157-42Q175-33 191-46C195 ${low - 46} 187 ${low - 37} 176 ${low - 37}C164 ${low - 37} 157 ${low - 41} 157-42Z`,
          k.path('M150-50H200V0H150Z', '#7d2f34') + k.oval(176, low - 37, 12, 8, '#ff8f78')
        )
      : k.line('M161-39Q176-27 190-42', ink, 4.5);
  const art =
    k.solid(
      'M4-3Q22-15 52-17H102C117-19 121-36 123-56C126-84 146-98 167-96C192-93 202-72 199-48C196-22 184 0 156 0H8Q-2 0 4-3Z',
      'snail',
      [4, 7]
    ) +
    eye(148, -120) +
    eye(183, -116) +
    k.oval(147, -36, 10, 7, '#ff7f66', 0.7) +
    mouth +
    k.solid(k.disc(70, -60, 54), 'plum', 9) +
    k.at(74, -58, k.line(`M0 0${spiral.join('')}`, '#d9c4f2', 7)) +
    k.line('M30-84Q40-104 58-109', '#fff6dc', 6, 0.8) +
    k.line(ribbon(5, 44) + ribbon(-9, 35), 'teal', 7.5) +
    k.solid('M126-76Q162-65 199-76L200-61Q162-50 123-61Z', 'teal', 3);
  return k.at(0, 0, art, { sx, sy });
}
/** Lights on a pole, 208 above the ground. `on` tells which one: 0 red, 1 amber, 2 green. */
function lights(k, on, glow) {
  const lamp = ([tone, dark, y], i) =>
    on === i
      ? k.oval(0, y, 60, 60, 'lamp' + i, glow) +
        k.solid(k.disc(0, y, 21), tone, 3) +
        k.oval(-7, y - 8, 6, 5, '#ffffff', 0.9)
      : k.solid(k.disc(0, y, 21), dark, 3);
  const lamps = [
    ['red', '#6d3040', -49],
    ['gold', '#6e5a35', 0],
    ['leaf', '#2f5a4c', 49],
  ];
  return (
    k.line('M0 60V200', 'navy', 12) +
    k.solid(k.pill(0, 0, 64, 158, 22), 'navy', 5) +
    lamps.map(lamp).join('')
  );
}

// budowa

/** A hard hat over the beret, in hundredths of the height of Teodor. */
const hardHat = (k) =>
  k.solid('M-33 15C-38-14-20-28 0-28C18-28 32-14 29 9Z', 'gold', 2.2) +
  k.solid('M-7-30H7Q10-30 10-27V9Q0 13-10 13V-27Q-10-30-7-30Z', 'gold', 1.3) +
  k.solid(
    'M-35 9Q-2 16 29 5Q37 4 37 9Q36 14 28 16Q-2 25-32 21Q-41 19-41 14Q-40 9-35 9Z',
    'gold',
    1.8
  ) +
  k.line('M-25-2Q-23-15-15-20', '#fff6dc', 2.2, 0.85);
/** A crane. 0 0 is where its mast meets the jib, which reaches 234 to the left. */
function crane(k) {
  const zigzag = (count, at) =>
    'M' + Array.from({ length: count }, (_, i) => at(i, i % 2 ? 1 : -1)).join('L');
  return (
    k.line('M0-34L-226-8M0-34L44-8', '#c98a24', 5) +
    k.solid(k.pill(0, 134, 34, 280, 6), 'gold', 5) +
    k.line(
      zigzag(8, (i, side) => `${10 * side} ${74 + 26 * i}`),
      '#c98a24',
      5
    ) +
    k.solid('M-12 2L-8-38Q-7-43-2-43H2Q7-43 8-38L12 2Z', 'gold', 3) +
    k.solid(k.pill(-88, 0, 292, 24, 8), 'gold', 4) +
    k.line(
      zigzag(11, (i, side) => `${24 * i - 222} ${6 * side}`),
      '#c98a24',
      4
    ) +
    k.solid(k.pill(42, 16, 40, 36, 8), 'coral', 4) +
    // The little one in the cabin does as it is told.
    k.solid(k.pill(-8, 36, 60, 52, 10), 'gold', 4) +
    k.inset(
      k.pill(-13, 33, 38, 34, 7),
      '#cfeafb',
      3,
      k.bird(-10, 60, 40, { tone: 'blue', flip: true })
    )
  );
}
const gable = 'M-108-2L-12-79Q0-88 12-79L108-2Q112 4 104 4H-104Q-112 4-108-2Z';
/** A roof on ropes. 0 0 is the hook, the roof hangs 124 below it and may be `crooked`. */
function roof(k, crooked) {
  const ropes = [-44, 44].map((side) => {
    const [x, y] = turned(side, -50, crooked);
    return k.d`M0 0L${x} ${124 + y}`;
  });
  const tiles = [0, 1, 2, 3].map((i) => {
    const count = 8 - 2 * i;
    return `M${-12 * count} ${-14 - 17 * i}` + 'q12 9 24 0'.repeat(count);
  });
  const top =
    k.solid(k.pill(64, -52, 26, 44, 5), 'coral', 4) +
    k.solid(gable, 'teal', 7) +
    k.clip(gable, k.line(tiles.join(''), '#2a848b', 4, 0.6)) +
    k.line('M-84-22L-22-71', '#d6f5ec', 5, 0.8);
  return (
    k.line(ropes.join(''), 'navy', 3.5) +
    k.at(0, 124, top, { angle: crooked }) +
    k.solid(k.disc(0, -2, 8), 'coral', 3)
  );
}
/** Walls of raw brick without a roof. 0 0 is in the middle of their upper edge. */
function walls(k) {
  const outline = k.pill(0, 43, 172, 90, 6);
  const bricks = Array.from({ length: 30 }, (_, i) => {
    const [row, col] = [Math.floor(i / 6), i % 6];
    return k.pill(32 * col - 80 - (row % 2 ? 16 : 0), 11 + 18 * row, 28, 14, 3);
  });
  return (
    k.solid(outline, '#c9563f', 7) +
    k.clip(outline, k.path(bricks.join(''), '#e9805c')) +
    k.inset('M-60 88V36Q-60 28-52 28H-32Q-24 28-24 36V88Z', '#5a2a45', 6) +
    k.inset(k.pill(34, 38, 52, 40, 6), '#5a2a45', 6)
  );
}

// naprawa

/** An arm of a robot: a hose with rings along a way. */
const hose = (k, way) =>
  k.line(way, '#5d6a80', 21) +
  `<path d="${way}" fill="none" stroke="#c6cfd8" stroke-width="16" stroke-dasharray="6 3.5"/>` +
  k.at(-3, -4, k.line(way, '#ffffff', 3.5, 0.5));

/** The hand of the robot, a palm and three thick fingers. At angle 0 they point to the left. */
const gripper = (k) =>
  [-11, 0, 11].map((y) => k.solid(k.pill(-13, y, 25, 11, 5), 'gold', 2)).join('') +
  k.solid(k.pill(5, 0, 24, 34, 11), 'gold', 4);

/** The spring in its neck, from 0 0 up to `high`. `aside` is how far it leans at the top. */
function neckSpring(k, high, aside) {
  const turns = 5;
  const p = (u, side) => k.d`${16 * side + aside * u} ${-high * u}`;
  const strand = (from, side) =>
    range(turns).map((i) => {
      const [a, b] = [(i + from) / turns, (i + from + 0.5) / turns];
      const bow = k.d`${aside * a} ${-high * ((a + b) / 2) + 7 * side}`;
      return `M${p(a, -side)}Q${bow} ${p(b, side)}`;
    });
  return k.line(strand(0.5, -1).join(''), '#6b778c', 7) + k.line(strand(0, 1).join(''), 'steel', 8);
}

/**
 * The head of the robot, 0 0 is where it sits on its neck. `mood` is 'dizzy', 'busy', 'glad' or
 * 'puzzled', `look` moves its eyes, `lit` 0…1 switches on the lamp on top.
 */
function robotHead(k, { mood, look, lit }) {
  const light = '#a9f7e3';
  const eyes = {
    dizzy: k.line('M-32-47L-18-33M-18-47L-32-33', light, 6) + k.line(k.disc(24, -40, 8), light, 6),
    glad: both((side) =>
      k.line(`M${24 * side - 10}-36Q${24 * side}-50 ${24 * side + 10}-36`, light, 6)
    ),
  };
  const busy = mood === 'busy';
  const open =
    both((side) =>
      k.oval(24 * side + 5 * look[0], -41 + 4 * look[1], 9, busy ? 8.5 : 11.5, light)
    ) + (busy ? k.line('M-36-55L-16-49M36-55L16-49', light, 5) : '');
  const mouth = {
    dizzy: k.line('M-13-20L-6-25L0-19L6-25L13-20', light, 4),
    busy: k.line('M-8-21H8', light, 4.5),
    glad: k.path('M-13-26H13Q12-14 0-14Q-12-14-13-26Z', light),
    puzzled: k.oval(0, -21, 5, 5.5, light),
  };
  return (
    k.line('M0-76V-92', '#7f8b9c', 7) +
    k.oval(0, -100, 30, 30, 'lamp', lit) +
    k.solid(k.disc(0, -99, 10), lit > 0.5 ? 'gold' : 'coral', 3) +
    both((side) => k.solid(k.pill(63 * side, -40, 18, 34, 8), 'coral', 3)) +
    k.solid(k.pill(0, -40, 118, 80, 27), 'teal', 8) +
    k.line('M-38-71H-10', '#d8f7f0', 5, 0.7) +
    k.inset(k.pill(0, -36, 92, 52, 18), '#2b2f50', 5, (eyes[mood] ?? open) + mouth[mood])
  );
}

/** The rest of the robot with its feet at 0 0. `lit` 0…1 lights its heart and moves its needle. */
function robotBody(k, lit) {
  const foot = (side) =>
    k.solid(
      k.d`M${31 * side - 28} 0C${31 * side - 30} -18 ${31 * side - 16} -26 ${31 * side} -26C${31 * side + 16} -26 ${31 * side + 30} -18 ${31 * side + 28} 0Z`,
      'coral',
      5
    );
  return (
    both((side) => k.solid(k.pill(31 * side, -36, 25, 38, 6), 'navy', 4)) +
    both(foot) +
    k.solid(k.pill(0, -90, 134, 92, 30), 'teal', 9) +
    k.line('M-46-126Q-40-130-30-130', '#d8f7f0', 5, 0.7) +
    k.inset(
      k.pill(0, -86, 90, 54, 14),
      'cream',
      5,
      k.oval(-21, -86, 34, 30, 'warmth', lit) +
        k.heart(-21, -86, 14, lit > 0.5 ? 'red' : '#c99a90') +
        k.line('M6-76A15 15 0 0 1 36-76', '#8794a6', 5) +
        k.at(21, -76, k.line('M0 0V-15', 'coral', 4.5), { angle: k.lerp(-62, 58, lit) })
    )
  );
}

/** A box full of tools that stands at 0 0. */
const toolbox = (k) =>
  k.line('M-26-40L-40-74', '#c57f46', 10) +
  k.at(-42, -77, k.solid(k.pill(0, 0, 40, 18, 5), 'steel', 4), { angle: -22 }) +
  k.line('M10-44L20-70', '#8d99ab', 6) +
  k.at(24, -80, k.solid(k.pill(0, 0, 15, 30, 7), 'gold', 3), { angle: 21 }) +
  k.line('M-20-46V-58Q-20-66-12-66H12Q20-66 20-58V-46', 'navy', 7) +
  k.solid(k.pill(0, -23, 104, 46, 9), 'red', 6) +
  k.solid(k.pill(0, -44, 112, 14, 6), 'red', 4) +
  k.path(k.pill(0, -28, 20, 15, 4), 'gold') +
  k.line('M-42-46H-20', '#ffc9b8', 4, 0.8);

/** A spanner that holds a nut at 0 0. Its handle points to the left. */
const spanner = (k) =>
  k.solid(
    'M17-12L30-17Q25-35 2-33Q-20-31-29-11L-98-10Q-109-10-109 0Q-109 10-98 10L-29 11Q-20 31 2 33Q25 35 30 17L17 12H-3Q-12 11-14 0Q-12-11-3-12Z',
    'steel',
    [0, 6]
  ) +
  k.line('M-90-4H-34', '#ffffff', 4, 0.9) +
  k.path(k.disc(-96, 1, 4.5), '#8794a6');
/** A nut around 0 0. The light stays where it is when the nut turns. */
const nut = (k, r, turn = 0) =>
  k.solid(
    k.soft(
      [0, 60, 120, 180, 240, 300].map((angle) => turned(r, 0, angle + turn)),
      0.3 * r
    ),
    'gold',
    0.23 * r
  );
// nieczynny

/** A lift that stands at 0 0. `on` 0…1 is its power, `push` 0…1 presses its button. */
function lift(k, on, push) {
  const frame = 'M-84 0V-206Q-84-222-68-222H68Q84-222 84-206V0Z';
  const arrow = (x, side, lit) => {
    const corners = [
      [x - 14, 9 * side],
      [x, -12 * side],
      [x + 14, 9 * side],
    ];
    const way = k.soft(corners, 4);
    return k.path(way, '#5a618b') + k.path(way, side > 0 ? '#8df0a8' : 'gold', lit);
  };
  const door = (x) =>
    k.solid(k.pill(x, -97, 63, 194, 3), 'steel', 5) +
    k.path(k.d`M${x + 4} -194H${x + 27}L${x - 4} 0H${x - 27}Z`, '#ffffff', 0.2) +
    k.line(k.d`M${x - 22} -180V-152M${x - 12} -180V-167`, '#ffffff', 5, 0.75);
  return (
    k.at(7, 6, k.path(frame, '#4a1533'), { opacity: 0.13 }) +
    k.solid(frame, 'plum', 6) +
    k.inset('M-67 0V-196H67V0Z', 'navy', 6) +
    door(-32.5) +
    door(32.5) +
    k.path('M-67 0V-196H67V0Z', '#24284a', 0.16 * (1 - on)) +
    k.solid(k.pill(0, -212, 104, 38, 13), 'navy', 3) +
    k.at(0, -212, arrow(-23, 1, on) + arrow(23, -1, 0.25 * on)) +
    k.solid(k.pill(-107, -136, 30, 46, 10), 'cream', 3) +
    k.solid(k.disc(-107, -136, 10 - 2 * push), on > 0.5 ? 'leaf' : 'red', 2)
  );
}
/** The sign that says it all. 0 0 is the nail it hangs on. */
const sign = (k) =>
  k.line('M0 0L-40 46M0 0L40 46', '#7d4320', 4) +
  k.solid(k.pill(0, 84, 114, 86, 14), 'paper', 5) +
  k.line(k.pill(0, 84, 98, 70, 9), 'red', 4) +
  k.cross(0, 84, 28) +
  k.solid(k.disc(0, 0, 6), 'gold', 2);
/** A suitcase. 0 0 is its handle. */
const suitcase = (k) =>
  k.line('M-12 18V6Q-12 0-6 0H6Q12 0 12 6V18', '#7d4320', 5) +
  k.solid(k.pill(0, 41, 70, 50, 10), 'teal', 5) +
  k.path(k.pill(-19, 41, 9, 50, 1) + k.pill(19, 41, 9, 50, 1), '#ffe3ad') +
  k.line('M-28 23H-5', '#d6f5ec', 4, 0.8);

export const pictures = {
  // He is so tired that he sleeps before he lands, and so heavy that the palms bow to each other. When
  // he has rested, they throw him out.
  odpocząć: {
    ms: 6500,
    still: 0.34,
    draw(t, k) {
      const [lands, leaves] = [0.1, 0.89];
      // The palms give way like springs: far too much at first, then less and less.
      const spring = (u) => Math.exp(-7 * u) * Math.cos(5 * Math.PI * u);
      const load =
        t >= lands && t < leaves
          ? 1 - spring(3.2 * (t - lands)) + 0.25 * k.ramp(t, 0.8, 0.88)
          : 1.25 * spring(6 * k.after(t, leaves));

      const trees = [
        { x: 54, bend: 60 * load },
        { x: 426, bend: -60 * load },
      ];
      const [l, r] = trees.map((tree) => onTrunk(tree, 0.58));
      const [a, b] = [l, r].map(({ x, y }, i) => ({
        x: x + (i ? -30 : 30),
        y: y + 14 + 10 * load,
      }));
      // An edge of the cloth from one end to the other: how low it hangs and how full it is.
      const edge = (from, to, sag, full) => {
        const reach = (to.x - from.x) * full;
        return k.d`C${from.x + reach} ${from.y + 1.33 * sag} ${to.x - reach} ${to.y + 1.33 * sag} ${to.x} ${to.y}`;
      };
      const start = k.d`M${a.x} ${a.y}`;
      const low = 50 + 52 * load;
      const far = `${start}${edge(a, b, 14 + 4 * load, 0.2)}${edge(b, a, low, 0.1)}Z`;
      const near = `${start}${edge(a, b, 24 + 24 * load, 0.12)}${edge(b, a, low, 0.1)}Z`;
      const above = k.d`${start}${edge(a, b, low - 4, 0.1)}L480 ${b.y + 8}V-300H0V${a.y + 8}Z`;
      const stripes = [-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const [up, mid, down] = [240 + 40 * i, 240 + 46 * i, 240 + 30 * i];
        return k.d`M${up - 9} 150C${mid - 11} 220 ${mid - 10} 270 ${down - 10} 380H${down + 10}C${mid + 10} 270 ${mid + 11} 220 ${up + 9} 150Z`;
      });

      // Down he falls, sleeps until the bubble at his nose bursts, and up he flies.
      const sleep = Math.min(0.83, 0.6 * t + 0.4 * Math.max(0, t - lands));
      const fall = k.span(t, 0.02, lands);
      const fly = k.span(t, leaves + 0.016, 0.965);
      const away = t < 0.5 ? 420 * (1 - fall * fall) : 420 * (1 - (1 - fly) ** 1.4);
      // He is made for standing. So he lies there without his own legs, and gets a pair to put up.
      const [seat, bottom] = [280, 206 + 96 * load - away];
      const upper = k.clip(
        'M-160-25H160V-330H-160Z',
        k.actor('dzejson', 'doze', sleep, { x: 0, y: 0, height: 226, shadow: 0 })
      );
      // One hoof keeps time in his dreams.
      const foot = 7 * k.swing(t, 9) * k.hold(t, 0.24, 0.3, 0.68, 0.74);
      const leg = (dx, dy, turn) => k.at(seat + dx, bottom + dy, hoofed(k, turn), { scale: 1.12 });
      const boar =
        away < 400
          ? leg(10, -50, -52 + foot) + k.at(seat, bottom, upper, { angle: -32 }) + leg(20, -38, -34)
          : '';
      const pillow = k.solid(k.pill(0, 0, 74, 48, 20), 'gold', 6);
      const hammock =
        k.line(k.d`M${l.x} ${l.y}L${a.x} ${a.y}M${r.x} ${r.y}L${b.x} ${b.y}`, 'cream', 6) +
        k.path(far, '#2a848b') +
        k.clip(
          above,
          k.at(a.x + 54, a.y + 10 + 14 * load, pillow, { angle: 14 + 16 * load }) + boar
        ) +
        k.solid(near, 'cream', 8) +
        k.clip(near, k.path(stripes.join(''), 'teal', 0.95));
      return (
        k.backdrop('dusk') +
        trees.map((tree) => palm(k, tree)).join('') +
        k.shadow(240, 326, 120, 0.4 + 0.6 * Math.min(1, load)) +
        k.at(240, 60, k.at(-240, -60, hammock), {
          angle: 2.6 * k.swing(t, 3) * k.hold(t, 0.2, 0.4, 0.74, 0.82),
        })
      );
    },
  },
  // Somebody has to plug in the moon. The little one does it with its head.
  podłączyć: {
    ms: 6000,
    still: 0.5,
    draw(t, k) {
      const click = 0.3;
      const on = k.ramp(t, click + 0.05, click + 0.13) * (1 - k.ramp(t, 0.92, 0.95));
      const way = 0.42 * k.ramp(t, 0.06, 0.14) + 0.58 * k.ramp(t, 0.21, click) - k.pop(t, 0.92, 1);
      const tip = k.lerp(-104, 14, way);
      const [x, y] = [374, 240];

      // The plug hangs on the moon by its cable, and the light runs up in it.
      const [bx, by] = [x + tip - 103, y - 55];
      const cable = [
        [bx, by],
        [bx + 6, by - 40],
        [134, 186],
        [142, 142],
      ];
      const pulse = k.span(t, click, click + 0.07);
      const halfway = (points) =>
        points.slice(1).map((to, i) => to.map((v, axis) => k.lerp(points[i][axis], v, pulse)));
      const [[px, py]] = halfway(halfway(halfway(cable)));
      const spark = k.oval(px, py, 20, 20, 'glow') + k.oval(px, py, 7, 7, '#fffbe2');
      const stars = [
        [290, 62, 14],
        [432, 104, 15],
        [44, 82, 11],
        [382, 40, 10],
        [236, 126, 9],
        [36, 196, 9],
      ].map(([sx, sy, r], i) => {
        const lit = k.pop(t, 0.38 + 0.02 * i, 0.45 + 0.02 * i) * (1 - k.ramp(t, 0.9, 0.93));
        return k.sparkle(sx, sy, r * lit * (1 + 0.14 * k.swing(t, 2, i / 3)), '#fff3c4');
      });

      const push = k.hold(t, 0.03, 0.07, 0.14, 0.18) + k.hold(t, 0.18, 0.22, click, click + 0.05);
      // It turns round and hops: look what I have done.
      const round = k.hold(t, 0.56, 0.59, 0.94, 0.97);
      const hops = [k.beat(t, 0.6, 0.67), k.beat(t, 0.68, 0.75)];
      const hop = 30 * hops[0] + 24 * hops[1];
      const bird = k.bird(x + tip - 174, 322 - hop, 96, {
        angle: 13 * push - 9 * round,
        sx: turning(round),
        open: 0.8 * k.hold(t, 0.59, 0.61, 0.76, 0.78),
        wing: 0.7 * (hops[0] + hops[1]),
      });
      const [, c1, c2, end] = cable;
      return (
        k.backdrop('night') +
        k.oval(136, 86, 230, 210, 'glow', 0.42 * on) +
        k.oval(240, 330, 260, 46, 'glow', 0.3 * on) +
        stars.join('') +
        k.line(k.d`M${bx} ${by}C${c1[0]} ${c1[1]} ${c2.join(' ')} ${end.join(' ')}`, 'coral', 8) +
        k.at(138, 144, k.solid(k.pill(0, 0, 24, 16, 6), 'coral', 3), { angle: 6 }) +
        k.at(138, 144, k.at(-8, -58, moon(k, on)), { angle: 2.5 * on * k.swing(t, 2) }) +
        k.burst(x, y, 84, k.span(t, click - 0.01, click + 0.12), { count: 12, width: 8 }) +
        k.shadow(x + 8, y + 90, 40) +
        k.at(x, y, socket(k, tip)) +
        k.shadow(x + tip - 178, 324, 38 - 0.4 * hop) +
        bird +
        k.path('M0 0H480V360H0Z', '#1c2049', 0.34 * (1 - on)) +
        (pulse > 0 && pulse < 1 ? spark : '')
      );
    },
  },

  // The customer is under there somewhere. Half of the wool is off, and one eye can see already.
  strzyc: {
    ms: 6500,
    still: 0.345,
    draw(t, k) {
      const paints =
        k.gradient('wool', ['#ffffff', '#fffaf0', '#f1e4dc']) +
        k.gradient('skin', ['#f0bd8d', '#d8955f', '#b06c42']);
      const [cx, cy] = [240, 192];
      const glad = k.ramp(t, 0.6, 0.63) * (1 - k.ramp(t, 0.86, 0.88));
      // The scissors come from the right, go round the head and leave to the left.
      const way = k.span(t, 0.06, 0.52);
      const turn = k.lerp(52, -190, way);
      const away = 1 - k.hold(t, 0, 0.06, 0.53, 0.61);
      const [ox, oy] = turned(112, 0, turn);
      const [sx, sy] = [
        cx + ox + (t < 0.4 ? 260 : -260) * away,
        cy + 0.8 * oy - (t < 0.4 ? 0 : 120) * away,
      ];

      const curl = `<use href="#${k.id('tuft')}"/>`;
      const tuft =
        k.solid(k.scallop(0, 0, 40, 9), 'wool', 6, '#8b6fa8') +
        k.line('M-20 6C-24-14 8-20 10-2C11 10-6 10-7 1M12 22Q24 18 25 6', '#dccbdc', 4.5, 0.8);
      const tufts = wool.map(({ x, y, size, falls, grows }) => {
        const u = k.span(t, falls, falls + 0.11);
        const side = Math.sign(x) || 1;
        const [dx, dy] = [side * (120 - 0.6 * Math.abs(x)) * u, 460 * u * u - 90 * u];
        return u < 1
          ? k.at(cx + x + dx, cy + y + dy, curl, { scale: size, angle: 100 * side * u })
          : k.at(cx + x, cy + y, curl, {
              scale: size * k.pop(t, 0.88 + 0.06 * grows, 0.94 + 0.06 * grows),
            });
      });
      const short = [-172, -146, -120, -94, -68, -42, -12].map((angle) => {
        const [x, y] = turned(56, 0, angle);
        return k.at(x, 0.93 * y - 14, curl, { scale: 0.46 });
      });

      // It follows the scissors with its eyes, and in the end it closes them for joy.
      const look = k.lerp(4, -4, way);
      const open =
        k.oval(0, 0, 14, 16.5, '#fffaf0') +
        k.oval(look, -4, 10, 12, ink) +
        k.oval(look + 3.6, -9, 3.8, 4, '#ffffff') +
        k.oval(look - 4, 1, 2, 2, '#e9b98c') +
        k.line('M-14-6Q0-23 14-6', ink, 3.6);
      const arch = Math.max(0, 2 * glad - 1);
      const eye = (x) =>
        glad < 0.5
          ? k.at(x, -8, open, { sy: 1 - 1.6 * glad })
          : k.line(
              k.d`M${x - 12} ${4 * arch - 8}Q${x} ${-10 * arch - 8} ${x + 12} ${4 * arch - 8}`,
              ink,
              5
            );
      const ear = (side, free) => {
        // It springs out as soon as the wool over it is gone.
        const out = k.pop(t, free, free + 0.12) * (1 - k.ramp(t, 0.88, 0.92));
        return k.at(
          side * 44,
          -22,
          k.solid('M0-10C30-28 62-20 76 2C80 14 60 20 40 18C18 16 0 10 0-10Z', 'skin', [2, 6]) +
            k.path('M16-4C34-14 54-10 64 3C50 11 28 10 16-4Z', '#ef9384', 0.8),
          { sx: side, angle: side * (62 - (50 + 7 * glad * k.swing(t, 11)) * out) }
        );
      };
      const [wide, up, deep] = [13 + 3 * glad, 42 - 2 * glad, 48 + 4 * glad];
      const head =
        ear(-1, 0.46) +
        ear(1, 0.14) +
        k.solid(
          'M0-64C36-64 56-40 54-10C53 14 42 30 36 44C28 60 14 64 0 64C-14 64-28 60-36 44C-42 30-53 14-54-10C-56-40-36-64 0-64Z',
          'skin',
          8
        ) +
        k.path(
          'M0 6C24 6 36 22 34 38C32 56 16 62 0 62C-16 62-32 56-34 38C-36 22-24 6 0 6Z',
          '#ffe9d0',
          0.95
        ) +
        eye(-24) +
        eye(24) +
        k.oval(-41, 16, 10, 7, '#ff7f66', 0.5) +
        k.oval(41, 16, 10, 7, '#ff7f66', 0.5) +
        k.path('M-12 20Q0 13 12 20Q10 31 0 33Q-10 31-12 20Z', '#c9605a') +
        k.line(k.d`M0 33V40M${-wide} ${up}Q-7 ${deep} 0 40Q7 ${deep} ${wide} ${up}`, ink, 3.6) +
        short.join('') +
        k.at(4, -80, curl, { scale: 0.6, angle: 8 });
      const cape =
        k.solid('M240 236C300 236 340 268 362 380H118C140 268 180 236 240 236Z', 'teal', 12) +
        k.line('M196 268Q176 310 172 370M284 268Q304 310 308 370M240 276V370', '#2a848b', 5, 0.45) +
        k.solid(
          'M188 244C200 262 280 262 292 244C300 252 298 264 290 270C268 284 212 284 190 270C182 264 180 252 188 244Z',
          'paper',
          5
        );
      return (
        k.backdrop('lilac', { ground: 0 }) +
        paints +
        `<defs><g id="${k.id('tuft')}">${tuft}</g></defs>` +
        cape +
        k.at(cx, cy + 60, k.at(0, -60, head) + k.at(-cx, -cy - 60, tufts.join('')), {
          angle: 1.8 * k.swing(t, 3),
        }) +
        (away < 0.99
          ? k.at(sx, sy, scissors(k, 0.55 + 0.45 * k.swing(t, 25, 0.6)), {
              angle: turn + 90,
              scale: 0.88,
            })
          : '') +
        k.sparkle(330, 96, 20 * k.beat(t, 0.63, 0.73)) +
        k.sparkle(142, 124, 15 * k.beat(t, 0.68, 0.78))
      );
    },
  },

  // Everybody gets wet. Everybody except one.
  jedyny: {
    ms: 6000,
    still: 0.495,
    draw(t, k) {
      const grey = k.hold(t, 0.05, 0.16, 0.82, 0.92);
      const rain = k.hold(t, 0.12, 0.17, 0.8, 0.85);
      const wet = k.hold(t, 0.17, 0.32, 0.88, 0.95);
      const shade = (dry, soaked) => k.blend(dry, soaked, wet);
      const paints =
        k.gradient('soaked', [
          shade('#c6e8fc', '#aab6d2'),
          shade('#88c6f2', '#7d8db2'),
          shade('#5b9fdb', '#586790'),
        ]) + k.gradient('storm', ['#dfe4f1', '#aeb9d4', '#7f8db3']);
      const open = k.pop(t, 0.17, 0.27) * (1 - k.ramp(t, 0.87, 0.92));

      // The rain falls everywhere but under the umbrella.
      const drops = Array.from({ length: 84 }, (_, i) => {
        const u = (i * 0.5698 + 6 * t) % 1;
        const [x, y] = [510 * ((i * 0.7549) % 1) - 4 - 12 * u, 400 * u - 24];
        const off = Math.abs(x - 238) / (4 + 80 * open);
        const dry = off < 1 && y > 192 - (30 + 36 * open) * Math.sqrt(1 - off * off);
        return dry ? '' : k.d`M${x} ${y}l-1.6 ${13 + 5 * (i % 3)}`;
      });
      const splashes = [34, 92, 160, 334, 396, 446].map((x, i) => {
        const u = k.after(6 * t, (i * 0.37) % 1);
        const [far, y] = [5 + 9 * u, 334 - 9 * Math.sin(Math.PI * u)];
        const way = k.d`M${x - far} ${y}l-3-3M${x + far} ${y}l3-3`;
        return k.line(way, '#ffffff', 3.5, 0.8 * rain * (1 - u));
      });
      const cloud = (x, y, away) =>
        k.at(x + away * (1 - grey), y + 2 * k.swing(t, 2, x / 480), stormCloud(k), {
          sx: Math.sign(away),
        });

      const others = [57, 124, 370, 424].map((x, i) => {
        // Those on the right turn round to look at him.
        const round = i > 1 ? k.hold(t, 0.25 + 0.02 * i, 0.29 + 0.02 * i, 0.9, 0.94) : 0;
        const shaking = k.shake(t, 0.885 + 0.012 * i, 0.96 + 0.01 * i, 5);
        return (
          k.oval(x, 322, 40, 8, '#ffffff', 0.4 * wet) +
          k.shadow(x, 318, 30) +
          k.bird(x + 3 * shaking, 318, 78, {
            tone: 'soaked',
            sx: turning(round),
            sy: 1 - 0.07 * wet + 0.012 * k.swing(t, 3, i / 4),
            blink: Math.max(0.5 * wet, k.beat(t, 0.44 + 0.07 * i, 0.47 + 0.07 * i)),
            wing: 0.3 * Math.abs(shaking),
          })
        );
      });
      // Whoever looks at somebody's back stands before it, so that nobody covers a beak.
      const [first, second, third, fourth] = others;
      const turnedRound = t > 0.31 && t < 0.92;
      const crowd = [second, first, ...(turnedRound ? [third, fourth] : [fourth, third])];
      const lucky =
        k.bird(0, 0, 98, { open: 0.5 * (k.beat(t, 0.38, 0.5) + k.beat(t, 0.54, 0.66)) }) +
        k.at(-33, -34, k.at(0, -98, umbrella(k, open)), { angle: 8 + 2 * k.swing(t, 2) }) +
        k.at(-16, -57, wing(k), { scale: 1.02 });
      const tune = [0, 1].map((i) => {
        const u = k.span(t, 0.4 + 0.16 * i, 0.62 + 0.16 * i);
        return k.at(326 + 26 * u, 240 - 64 * u, k.note(0, 0, 20, 'wine', i > 0), {
          opacity: k.hold(u, 0, 0.15, 0.75, 1),
          angle: 12 * k.swing(u),
        });
      });
      return (
        k.backdrop('sky', { to: 'lilac', by: 0.5 * grey }) +
        paints +
        crowd.join('') +
        k.burst(232, 180, 70, k.span(t, 0.18, 0.3), { count: 7, from: -0.22, to: 0.26, width: 8 }) +
        k.shadow(248, 326, 42) +
        k.at(248, 326 - 10 * k.beat(t, 0.17, 0.24), lucky) +
        k.line(drops.join(''), '#5b98d8', 4.5, 0.85 * rain) +
        splashes.join('') +
        cloud(388, 14, 260) +
        cloud(92, 16, -260) +
        cloud(246, 0, 400) +
        tune.join('')
      );
    },
  },

  // Red, amber, green! It starts like a rocket. It is a snail all the same.
  zaczynać: {
    ms: 6000,
    still: 0.345,
    draw(t, k) {
      const paints =
        k.gradient('snail', ['#ffe3ad', '#f8bd6c', '#e0923f']) +
        k.gradient('track', ['#84b9f0', '#4a87d3']);
      const go = 0.3;
      const [rest, size, floor] = [26, 1.22, 326];
      const long = 198 * size;
      // At the end the camera runs on to the next start.
      const run = k.ramp(t, 0.84, 1);
      const creep = (late) =>
        [0.5, 0.6, 0.7].reduce((sum, at) => sum + 9 * k.ramp(t, at + late, at + 0.05 + late), 0);
      const crouch = 26 * k.ramp(t, 0.14, 0.28) * (1 - k.span(t, go, go + 0.02));
      // The nose shoots off, the shell comes after it.
      const nose = rest + long - crouch + (62 * k.pop(t, go, go + 0.1) + creep(0)) * (1 - run);
      const tail = rest + (62 * k.ramp(t, go + 0.05, go + 0.12) + creep(0.04)) * (1 - run);
      const sx = (nose - tail) / long;
      const trembling = t < go ? 1.6 * k.span(t, 0.12, go - 0.02) * k.swing(t, 60) : 0;
      const dash =
        k.hold(t, go, go + 0.02, go + 0.07, go + 0.16) + k.hold(t, 0.86, 0.9, 0.94, 0.985);

      const start = (x, on) => {
        if (x < -120 || x > 480) return '';
        // The rays shoot out on both sides of the box, not over it.
        const rays = { count: 3, tone: 'leaf', width: 10 };
        const flash = (from, to) =>
          k.burst(422, 167, 60, k.span(t, go, go + 0.16), { ...rays, from, to });
        return k.at(
          x,
          0,
          k.path('M338 288H362L330 360H300Z', 'paper') +
            k.shadow(422, floor, 26) +
            (on === 2 ? flash(0.17, 0.33) + flash(0.67, 0.83) : '') +
            k.at(422, 118, lights(k, on, 1 + 0.12 * k.swing(t, 5)))
        );
      };
      const dust = [0, 1, 2, 3, 4].map((i) => {
        const u = k.span(t, go + 0.008 * i, go + 0.15 + 0.012 * i);
        const [x, y] = [76 - 12 * i - (28 + 9 * i) * u, 318 - (6 + 9 * (i % 3)) * (1 + 2 * u)];
        return k.puff(x, y, 40 - 3 * i, u, { tone: '#ffffff', opacity: 0.95 });
      });
      const smoke = [0.15, 0.195, 0.24].map((at) => {
        const u = k.span(t, at, at + 0.07);
        return k.puff(rest + 2 - 14 * u, 318 - 12 * u, 17, u, { tone: '#ffffff' });
      });
      const racer = snail(k, {
        sx,
        sy: 1 - 0.45 * (sx - 1),
        wind: 1.4 * dash + 0.7 * k.swing(t, 4),
        eager: 1 - k.hold(t, go, go + 0.02, 0.44, 0.5) - 0.45 * k.hold(t, 0.44, 0.5, 0.94, 1),
        open: 1.2 * k.hold(t, go, go + 0.02, go + 0.12, go + 0.18),
      });
      return (
        k.backdrop('butter') +
        paints +
        k.halo('lamp0', '#ff5a48') +
        k.halo('lamp1', '#ffb52e') +
        k.halo('lamp2', '#3fd074', 0.95) +
        k.path('M0 292Q240 276 480 292V360H0Z', 'track') +
        k.line('M0 326Q240 312 480 326', '#ffffff', 5, 0.75) +
        start(-600 * run, t < 0.12 ? 0 : t < go ? 1 : 2) +
        start(600 - 600 * run, 0) +
        k.shadow((nose + tail) / 2, floor, 0.5 * (nose - tail), 0.8) +
        k.motion(tail + 6, 246, 74, { tone: '#ffffff', opacity: dash }) +
        k.at(tail + trembling, floor, racer, { scale: size }) +
        smoke.join('') +
        dust.join('')
      );
    },
  },

  // The roof comes down, and it is crooked. So up it goes again: he is a perfectionist.
  budowa: {
    ms: 6500,
    still: 0.19,
    draw(t, k) {
      const [x, floor, top] = [320, 320, 232];
      const lands = 0.37;
      const landed = t > lands && t < 0.77;
      const down = k.ramp(t, 0.05, lands) - k.ramp(t, 0.76, 0.97);
      const bump = landed ? k.shake(t, lands, lands + 0.09, 2) : 0;
      const hook = k.lerp(54, top - 122, down) + 4 * bump;
      const crooked = 6 * k.pop(t, lands - 0.02, lands + 0.05) * (1 - k.ramp(t, 0.76, 0.8));
      const sway =
        t < lands
          ? 2.6 * k.swing(t, 4) * (1 - k.ramp(t, lands - 0.08, lands))
          : 2.2 * k.shake(t, 0.78, 1, 3);
      const dust = [-1, 1].map((side) => {
        const u = k.span(t, lands - 0.01, lands + 0.14);
        return k.puff(x + side * (98 + 30 * u), top + 4 - 8 * u, 26, u);
      });

      // He waves it in, he sees it, he waves it up.
      const [act, from, to] = [
        ['welcome', 0.02, 0.36],
        ['try_again', 0.39, 0.79],
        ['welcome', 0.81, 1],
      ].find(([, , end]) => t <= end + 0.02);
      return (
        k.backdrop('mint') +
        k.shadow(438, floor, 34) +
        k.at(438, 46, crane(k)) +
        k.shadow(x, floor + 2, 118) +
        k.at(x, floor, k.at(0, top - floor, walls(k)), { sy: 1 - 0.03 * bump }) +
        k.line(k.d`M${x} 52V${hook - 2}`, 'navy', 4) +
        k.at(x, hook, roof(k, crooked), { angle: sway }) +
        k.solid(k.pill(x, 56, 36, 15, 6), 'coral', 3) +
        dust.join('') +
        k.actor('teodor', act, k.span(t, from, to), {
          x: 116,
          y: 326,
          height: 196,
          // It is too big for him, but his eyes stay free.
          wear: k.at(0, -2, hardHat(k), { sx: 1.03 }),
        })
      );
    },
  },

  // The robot has lost its head, and it repairs itself: one hand presses, the other one turns the
  // nut. As good as new! Only, whose nut is that on the floor? Boing.
  naprawa: {
    ms: 6500,
    still: 0.145,
    draw(t, k) {
      const [x, floor, neck] = [254, 326, 186];
      const strokes = [0.19, 0.28, 0.37];
      const [whole, sees, boing] = [0.4, 0.75, 0.86];
      const sum = (part) => strokes.reduce((all, at) => all + part(at), 0);
      const since = k.after(t, boing);
      const wobble = k.shake(since, 0, 0.21, 5);
      // Every turn of the nut pulls the head down by a third.
      const screwed = sum((at) => k.ramp(t, at - 0.03, at + 0.003));
      const off = 54 * (t < 0.6 ? 1 - screwed / 3 : k.pop(t, boing, boing + 0.07));
      const hits = sum((at) => k.beat(t, at - 0.004, at + 0.05));
      const glad = k.hold(t, whole + 0.01, whole + 0.05, sees - 0.03, sees);
      const lit = k.pop(t, whole, whole + 0.06) * (1 - k.ramp(t, boing, boing + 0.02));
      const works = k.hold(t, 0.06, 0.13, whole + 0.02, whole + 0.08);
      const hop = 13 * glad * Math.abs(k.swing(t, 9));
      const sway =
        4 * glad * k.swing(t, 9, 0.25) + 5 * k.hold(t, sees, sees + 0.03, boing - 0.01, boing);
      const mood =
        t > boing || t < 0.075
          ? 'dizzy'
          : t < whole + 0.02
            ? 'busy'
            : t < sees
              ? 'glad'
              : 'puzzled';

      // Everything on the robot is seen from its feet.
      const mix = (a, b, u) => a.map((v, i) => k.lerp(v, b[i], u));
      const tilt = -13 * (off / 54) + 13 * wobble;
      const joint = [6 * wobble - 0.13 * off, neck - floor - off + 4 * hits];
      const [hx, hy] = turned(-26, -86, tilt);
      const left = {
        elbow: mix(mix([-138, -84], [-168, -196], works), [-146, -96], glad),
        hand: mix(mix([-116, -44], [joint[0] + hx, joint[1] + hy], works), [-126, -190], glad),
      };
      const stroke = sum((at) => k.hold(t, at - 0.03, at, at + 0.012, at + 0.05));
      const jaw = mix(mix([150, -158], [0, neck - floor + 4], works), [158, -228], glad);
      const angle = k.lerp(112, 48 * stroke - 26, works);
      const [gx, gy] = turned(98, 0, angle);
      const grip = [jaw[0] + gx, jaw[1] + gy];
      const arm = (side, elbow, hand) =>
        hose(k, k.d`M${66 * side} -108Q${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`) +
        k.solid(k.disc(66 * side, -108, 14), 'coral', 3);
      const head = robotHead(k, {
        mood,
        lit,
        look: mood === 'puzzled' ? [1, 1] : [0.3, 1.2],
      });
      const sparks = [
        [-30, -150, 0.02],
        [34, -166, 0.36],
        [-36, -176, 0.68],
      ].map(([sx, sy, shift]) =>
        k.sparkle(sx, sy, 13 * k.beat(k.after(5 * t, shift), 0, 0.5) * (off / 54), 'gold')
      );
      const robot =
        robotBody(k, lit) +
        k.at(0, neck - floor + 6, neckSpring(k, off + 10, joint[0])) +
        k.at(joint[0], joint[1], head, { angle: tilt, sx: 1 + 0.05 * hits, sy: 1 - 0.06 * hits }) +
        k.solid(k.pill(0, neck - floor + 6, 66, 17, 8), 'steel', 4) +
        k.at(0, neck - floor + 4, nut(k, 15, 60 * (screwed % 1))) +
        sparks.join('') +
        arm(-1, left.elbow, left.hand) +
        k.at(...left.hand, gripper(k), {
          angle: k.lerp(k.lerp(-70, -90 + tilt, works), 60, glad),
          sy: -1,
        }) +
        arm(1, [150, -60 - 30 * glad], grip) +
        k.at(...jaw, spanner(k), { angle, sx: -0.96, sy: 0.96 }) +
        k.at(...grip, gripper(k), { angle: angle + 90 });
      return (
        k.backdrop('rose') +
        k.halo('lamp', '#ffe07a', 0.9) +
        k.halo('warmth', '#ff8a70', 0.8) +
        k.shadow(80, floor + 1, 62) +
        k.at(80, floor, toolbox(k)) +
        k.shadow(x, floor + 1, 88 - hop, 1 - 0.02 * hop) +
        k.burst(x, 136, 84, k.span(t, whole - 0.01, whole + 0.1), { count: 11, width: 9 }) +
        k.puff(x, 176, 30, k.span(t, boing, boing + 0.12)) +
        k.at(x, floor - hop, robot, { angle: sway }) +
        k.shadow(416, 324, 22, 0.8) +
        k.at(416, 316, nut(k, 14.5), { sy: 0.82 }) +
        k.sparkle(424, 306, 15 * k.beat(t, sees - 0.02, sees + 0.1))
      );
    },
  },
  // The lift is dead, and the suitcase weighs a ton. How good that she is a stork.
  nieczynny: {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const [x, floor, bang] = [346, 318, 0.23];
      const works = t < bang || t > 0.93;
      const on = t < bang ? 1 : k.ramp(t, 0.93, 0.95) + 1 - k.ramp(t, bang, bang + 0.02);
      const raised = 1 - k.span(t, bang - 0.045, bang) ** 2 + k.ramp(t, 0.88, 0.93);

      // She presses the button, sees the sign, droops, and then it comes to her.
      const press = k.beat(t, 0.05, 0.1) + k.beat(t, 0.12, 0.17);
      const sad = 0.4 * k.span(t, bang, 0.34) + 0.12 * k.span(t, 0.34, 0.62);
      const [, act, phase] = [
        [bang, 'rest', 0.5 * k.span(t, 0, bang)],
        [0.72, 'try_again', sad + 0.48 * k.span(t, 0.62, 0.72)],
        [0.75, 'lesson_complete', 0.2 * k.span(t, 0.72, 0.75)],
        [0.9, 'lesson_complete', 0.27 + 0.08 * k.swing(t - 0.75, 24, -0.2)],
        [1, 'rest', 0.5 + 0.5 * k.span(t, 0.9, 1)],
      ].find(([end]) => t <= end);
      // The next time she comes in with small hops, and slows down before the lift.
      const comes = 1 - (1 - k.span(t, 0.895, 0.99)) ** 1.8;
      const over = k.ramp(t, 0.745, 0.79);
      const at = comes ? k.lerp(-110, 118, comes) : 118 + 74 * over;
      const up = comes ? 0 : 66 * over + 440 * k.span(t, 0.79, 0.89) ** 1.8;
      const hop = 13 * Math.abs(k.swing(comes, 2)) * (1 - 0.5 * comes);
      const pose = { x: at, y: 324, height: 214, lift: up + hop, lean: 13 * press };

      // Her suitcase waits on the ground until she has it by the handle.
      const held = comes ? 0 : k.ramp(t, 0.775, 0.8);
      const pulled = 0.7 * hop + Math.max(0, up - 66) * held;
      const luggage = pulled < 340;
      return (
        k.backdrop('peach') +
        k.shadow(x, floor, 108) +
        k.at(x, floor, lift(k, on, press)) +
        k.burst(x, 212, 84, k.span(t, bang, bang + 0.12), { count: 10, tone: 'red', width: 8 }) +
        k.at(x, 129 - 300 * raised, sign(k), {
          angle: 15 * k.shake(t, bang, bang + 0.17, 3) - 4 * !works,
        }) +
        (up < 400 ? k.actor('bociana', act, phase, pose) : '') +
        k.shadow(comes ? at + 94 : 212, 328, 40, Math.max(0, 1 - pulled / 160)) +
        (luggage
          ? k.at(comes ? at + 90 : 208, 262 - pulled, suitcase(k), {
              angle: 13 * held * k.swing(t - 0.79, 9),
            })
          : '')
      );
    },
  },
};
