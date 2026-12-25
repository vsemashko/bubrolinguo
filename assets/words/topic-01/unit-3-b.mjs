/**
 * Unit 3, second half: moving out and saying goodbye, joking and being serious, making sure. Each
 * picture starts with its idea.
 */

const degrees = Math.PI / 180;
/** The colour of the light on a thing, for its glints. */
const shine = '#fff6dc';

const range = (count) => Array.from({ length: count }, (_, i) => i);

/** Goes softly from value to value. `keys` are [when, value], the first at 0 and the last at 1. */
function track(k, t, keys) {
  const next = Math.max(
    1,
    keys.findIndex(([at], i) => at >= t || i === keys.length - 1)
  );
  const [[a, from], [b, to]] = [keys[next - 1], keys[next]];
  return k.lerp(from, to, k.ramp(t, a, b));
}

// What does not fit into the suitcase: its middle, half its width, how far it hangs over the edge.
const clothes = [
  { x: -121, r: 32, hang: 12, tone: 'gold', print: 'folds' },
  { x: 0, r: 40, hang: 7, tone: 'pink', print: 'dots' },
  { x: 121, r: 32, hang: 15, tone: 'plum', print: 'folds' },
  { x: -66, r: 36, hang: 18, tone: 'coral', print: 'stripes' },
  { x: 70, r: 38, hang: 16, tone: 'blue', print: 'dots' },
];

/** A striped sock that hangs from 0 0. */
function sock(k) {
  const way = 'M14-6H-14V30C-14 38-20 42-30 45C-46 50-44 72-26 72H-6C8 72 14 62 14 48Z';
  return (
    k.solid(way, 'paper', [4, 4]) +
    k.clip(
      way,
      k.line('M-20 4H20M-20 20H20M-24 36H20', 'red', 7) +
        k.path('M20 46L-2 44C-4 58 2 66 12 74H20Z', 'gold') +
        k.path('M-28 40H-50V80H-24C-22 62-24 50-28 40Z', 'gold')
    )
  );
}

/**
 * A suitcase that has eaten too much, around the middle of its bottom. `gaps` are how far the lid
 * stands open on the left and on the right, `full` bulges it, `sway` moves what hangs out, `shut`
 * closes the latches, `flight` is the way of the sock, 0 and 1 when it hangs in its place.
 */
function suitcase(k, { gaps, full, sway, shut, flight }) {
  const gap = (gaps[0] + gaps[1]) / 2;
  const edge = (x) => -100 - k.lerp(...gaps, (x + 156) / 312);

  const garment = ({ x, r, hang, tone, print }) => {
    const top = edge(x) - 8;
    const hem = -90 + hang;
    const way = k.d`M${x - r} ${top}H${x + r}V${hem - 14}Q${x + r} ${hem} ${x + r - 14} ${hem}Q${x} ${hem + 6} ${x - r + 14} ${hem}Q${x - r} ${hem} ${x - r} ${hem - 14}Z`;
    const dots = [0, 1, 2, 3].flatMap((row) =>
      [-26, -2, 22].map((dx) => k.disc(x + dx + 12 * (row % 2), hem - 6 - 17 * row, 3.4))
    );
    const bars = [-28, -10, 8, 26].map((dx) => k.d`M${x + dx} ${top}V${hem + 9}`);
    const pattern = {
      dots: () => k.path(dots.join(''), '#fffaf0', 0.85),
      stripes: () => k.line(bars.join(''), '#fffaf0', 6, 0.85),
      folds: () =>
        k.line(
          k.d`M${x - 16} ${top}Q${x - 8} ${hem - 20} ${x - 15} ${hem - 4}M${x + 8} ${top}Q${x + 13} ${hem - 18} ${x + 5} ${hem - 2}`,
          k.ink(tone),
          4,
          0.4
        ),
    };
    return k.solid(way, tone, 5) + (print ? k.clip(way, pattern[print]()) : '');
  };
  const sleeve =
    k.solid('M-22-14C10-18 30-2 33 24L38 62C38 68 6 72 5 66L0 34C-2 16-10 10-22 8Z', 'sky', 5) +
    k.solid('M2 52L38 47L42 68C42 75 8 80 6 73Z', 'paper', 4);
  const scarf =
    k.line('M-39 58V70M-30 60V73M-21 61V74M-12 61V73', 'orange', 5) +
    k.solid(
      'M22-14C-10-18-32-4-36 24L-42 58C-42 64-10 67-9 61L-2 32C0 16 10 10 22 8Z',
      'orange',
      4
    ) +
    k.line('M-39 44L-8 49M-36 28L-4 34', '#fff1cf', 6);

  const latch = (side) => k.solid(k.pill(98 * side, -74, 38, 34, 9), 'gold', 4);
  const tongue = (side) =>
    k.at(
      98 * side,
      -16,
      k.solid(k.pill(0, 16, 21, 44, 9), 'gold', 3) + k.oval(0, 2, 4, 4, '#a2611a'),
      {
        angle: -side * 128 * (1 - shut[side < 0 ? 0 : 1]),
      }
    );
  const patch = (way, side) =>
    k.at(0, 0, k.solid(way, 'wood', [5 * side, 5]) + k.oval(-131, -18, 4.5, 4.5, 'gold'), {
      sx: side,
    });
  const grip = k.at(
    0,
    -72,
    k.line('M-38 2C-40 34-26 38 0 38C26 38 40 34 38 2', k.ink('case'), 18, 0.35) +
      k.line('M-38-2C-40 30-26 34 0 34C26 34 40 30 38-2', 'wood', 16) +
      k.line('M-31 17C-28 28-18 30-4 30', shine, 4, 0.55) +
      k.solid(k.disc(-38, -2, 10), 'gold', 3) +
      k.solid(k.disc(38, -2, 10), 'gold', 3),
    { angle: 5 * sway }
  );

  const seaside =
    k.path(k.disc(0, 0, 9), 'gold') +
    k.line('M0-15V-13M10-11L9-10M-10-11L-9-10', 'gold', 3) +
    k.path('M-18 5Q-13 1-9 4T0 4T9 4T18 4V18H-18Z', 'blue');
  const high = 56 + 46 - 0.55 * gap + full;
  const lid =
    k.path(
      k.d`M-146-44C-150 ${-0.76 * high}-92 ${-high} 0 ${-high}C92 ${-high} 150 ${-0.76 * high} 146-44Z`,
      'case'
    ) +
    k.path(
      k.d`M-146-44C-150 ${-0.76 * high}-92 ${-high} 0 ${-high}C92 ${-high} 150 ${-0.76 * high} 146-44Z`,
      '#ffffff',
      0.2
    ) +
    k.solid('M-156 2V-30C-156-48-146-56-128-56H128C146-56 156-48 156-30V2Z', 'case', 8) +
    k.line('M-104-46H-72', '#e6fff6', 4, 0.6) +
    k.line('M-153-1H153', 'cream', 9) +
    patch('M-156-14V-30C-156-48-146-56-128-56H-108C-106-32-128-12-156-14Z', 1) +
    patch('M-156-14V-30C-156-48-146-56-128-56H-108C-106-32-128-12-156-14Z', -1) +
    // Where it has been: by the sea, with somebody it loves, and up among the stars.
    k.at(-46, -27, k.solid(k.disc(0, 0, 17), 'sky', 3) + k.clip(k.disc(0, 0, 17), seaside), {
      angle: -10,
    }) +
    k.at(4, -28, k.solid(k.pill(0, 0, 38, 30, 5), 'paper', 3) + k.heart(0, 0, 9), { angle: 7 }) +
    k.at(54, -27, k.solid(k.disc(0, 0, 17), 'coral', 3) + k.star(0, 0, 11, 'paper'), {
      angle: -14,
    }) +
    tongue(-1) +
    tongue(1);

  const flies = flight > 0 && flight < 1;
  const hanging = k.at(-64, -96 - 4 * 126 * flight * (1 - flight), sock(k), {
    angle: 7 * sway + 360 * flight,
  });
  const base =
    'M-154-100C-161-78-162-48-155-28C-150-8-138 0-118 0H118C138 0 150-8 155-28C162-48 161-78 154-100Z';
  return (
    k.path(k.d`M-150 ${edge(-150) - 8}L150 ${edge(150) - 8}V-90H-150Z`, k.ink('case')) +
    k.at(152, -100, sleeve, { angle: -9 * sway }) +
    k.at(-152, -100, scarf, { angle: 9 * sway }) +
    k.solid(base, 'case', 12) +
    k.line('M-153-96H153', 'cream', 9) +
    patch('M-158-46C-156-14-146 0-118 0H-94C-96-32-124-50-158-46Z', 1) +
    patch('M-158-46C-156-14-146 0-118 0H-94C-96-32-124-50-158-46Z', -1) +
    latch(-1) +
    latch(1) +
    clothes.map(garment).join('') +
    grip +
    (flies ? '' : hanging) +
    k.at(0, -100 - gap, lid, { angle: Math.atan2(gaps[0] - gaps[1], 312) / degrees }) +
    (flies ? hanging : '')
  );
}

/** A cardboard box that stands at 0 0. */
function carton(k, w, h, icon = '') {
  return (
    k.solid(k.pill(0, -h / 2, w, h, 6), 'card', 5) +
    k.path(k.pill(0, -h + 6, w, 12, 5), k.ink('card'), 0.2) +
    k.path(
      k.d`M-9 ${-h}H9V${-0.62 * h}L5 ${-0.66 * h}L0 ${-0.62 * h}L-5 ${-0.66 * h}L-9 ${-0.62 * h}Z`,
      '#ffe9bf'
    ) +
    k.line(k.d`M${-0.42 * w} ${-h + 7}H${-0.2 * w}`, shine, 3, 0.5) +
    k.at(0.25 * w, -0.3 * h, icon)
  );
}

/** A cactus in flower, in a pot that stands at 0 0. */
function cactus(k) {
  return (
    k.solid(
      'M-8-39H-19C-27-39-30-43-30-51V-56A5.5 5.5 0 0 1-19-56V-52Q-19-50-17-50H-8Z',
      'leaf',
      [2, 3]
    ) +
    k.solid('M8-33H18C26-33 29-37 29-45V-51A5.5 5.5 0 0 0 18-51V-46Q18-44 16-44H8Z', 'leaf', 3) +
    k.solid('M-15-24V-60C-15-80 15-80 15-60V-24Z', 'leaf', [6, 0]) +
    k.line('M-6-62V-57M3-68V-63M-7-44V-39M4-50V-45M-2-32V-29', shine, 2.6, 0.7) +
    k.path(k.scallop(1, -76, 9, 5), 'pink') +
    k.oval(1, -76, 3.2, 3.2, 'gold') +
    k.solid('M-17-25H17L13-4Q12 0 8 0H-8Q-12 0-13-4Z', 'cream', 4) +
    k.solid(k.pill(0, -26, 43, 10, 4), 'cream', 2.5)
  );
}

/** The house one leaves: a bare bulb behind the open window around 58 176, and a shut door. */
function home(k, { swing, light }) {
  const shutter = (side) =>
    k.at(
      side * 54,
      0,
      k.solid(k.pill(0, 0, 30, 70, 4), 'leaf', [3, 3]) +
        k.path(k.pill(0, -17, 18, 22, 3) + k.pill(0, 15, 18, 22, 3), k.ink('leaf'), 0.45)
    );
  const room =
    k.at(
      0,
      -30,
      k.line('M0-6V20', 'navy', 3) + k.oval(0, 27, 7.5, 8.5, k.blend('#b39d8f', '#ffd75e', light)),
      {
        angle: 7 * swing,
      }
    ) + k.path('M-40 16H40V40H-40Z', '#e3b98a', 0.55);
  return (
    k.shadow(62, 322, 116) +
    k.solid('M98 84V34H124V108Z', 'coral', [6, 0]) +
    k.solid(k.pill(111, 33, 36, 13, 5), 'coral', 3) +
    k.path('M-44 120L56 44L146 126V320H-44Z', 'paper') +
    k.path('M126 104L146 126V320H126Z', k.ink('paper'), 0.14) +
    k.path('M-44 130L56 54L146 136V154L56 72L-44 148Z', k.ink('paper'), 0.16) +
    k.solid(
      'M-66 130L48 32Q56 26 64 32L162 122Q170 130 162 138Q155 144 147 138L56 58L-56 152Z',
      'teal',
      [3, 8]
    ) +
    k.at(
      58,
      178,
      k.solid(k.pill(0, 0, 82, 76, 7), 'cream', 4) +
        k.inset(k.pill(0, 0, 66, 60, 3), k.blend('#c9b4a8', '#ffeecb', light), 6, room) +
        shutter(-1) +
        shutter(1) +
        k.solid(k.pill(0, 40, 96, 12, 5), 'cream', 3)
    ) +
    k.door(58, 320, 88, { tone: 'wood' })
  );
}

/**
 * A small truck around the middle between its wheels. It looks to the right. `roll` is the way it has
 * gone, `dip` how far the load presses it down, `load` lies on it at -70.
 */
function truck(k, { roll, dip, load, driver }) {
  const cab =
    'M24-16V-92C24-108 32-114 46-114H68C82-114 88-106 92-96L102-68C114-66 122-58 122-44V-28C122-20 118-16 110-16Z';
  const arch = (x) => k.path(k.d`M${x - 32}-16A32 32 0 0 1 ${x + 32}-16Z`, k.ink('coral'), 0.85);
  const wheel = (x) =>
    k.at(
      x,
      -23,
      k.solid(k.disc(0, 0, 23), 'navy', 4) +
        k.path(k.disc(0, 0, 11.5), 'cream') +
        k.at(0, 0, k.line('M0-6V-5.9M5.2 3V3.1M-5.2 3V3.1', 'navy', 5.2, 0.55), {
          angle: roll / 23 / degrees,
        })
    );
  const body =
    load +
    k.solid('M-120-70H28V-16H-108C-116-16-120-20-120-28Z', 'coral', [4, 7]) +
    k.solid(k.pill(-46, -70, 158, 15, 7), 'coral', [3, 4]) +
    k.line('M-112-73H-60', shine, 3.5, 0.6) +
    k.solid(cab, 'coral', 6) +
    k.inset('M40-99H64C73-99 77-94 80-87L88-64H40Z', '#d9f1fd', 5, driver) +
    k.line('M40-52H54', shine, 5, 0.8) +
    k.oval(117, -44, 6, 9, '#fff3c4') +
    arch(-72) +
    arch(76) +
    k.solid(k.pill(110, -17, 34, 11, 5), 'steel', 3) +
    k.solid(k.pill(-124, -20, 20, 10, 4), 'steel', 3);
  return k.at(0, dip, body) + wheel(-72) + wheel(76);
}

/** An armchair that stands at 0 0: what is behind the one who sits in it, and what is in front. */
function armchair(k) {
  const arm = (side) =>
    k.solid(k.pill(60 * side, -34, 32, 68, 15), 'blue', 5) +
    k.line(k.d`M${60 * side - 7} ${-58}Q${60 * side - 2} -63 ${60 * side + 5} -61`, shine, 4, 0.5);
  return {
    behind:
      k.solid('M-58 0V-84C-58-116-34-126 0-126C34-126 58-116 58-84V0Z', 'blue', 8) +
      k.line('M-40-104C-32-113-20-116-8-116', shine, 4, 0.5),
    before:
      k.line('M-52-2V6M52-2V6', 'wood', 9) +
      k.solid(k.pill(0, -23, 100, 46, 12), 'blue', 6) +
      k.path(k.pill(0, -42, 92, 9, 4), shine, 0.22) +
      arm(-1) +
      arm(1),
  };
}

/** A soft line through all the points, to go on from the first one. */
const through = (k, points) =>
  points
    .slice(1)
    .map((to, i) => {
      const from = points[i];
      const [before, after] = [points[i - 1] ?? from, points[i + 2] ?? to];
      const near = [0, 1].map((n) => from[n] + (to[n] - before[n]) / 6);
      const far = [0, 1].map((n) => to[n] - (after[n] - from[n]) / 6);
      return k.d`C${near[0]} ${near[1]} ${far[0]} ${far[1]} ${to[0]} ${to[1]}`;
    })
    .join('');

/**
 * A checked handkerchief held at 0 0 by one corner, the opposite one is up. `size` is its diagonal.
 * The wave runs through it from the hand to the far corner, `phase` goes from 0 to 1.
 */
function hankie(k, size, phase) {
  // Every point of the cloth from its two edges at the hand, 0…1 along each of them.
  const at = (u, v) => {
    const far = u + v;
    const sway = 0.17 * far * Math.sin(2 * Math.PI * phase - 2.1 * far);
    return [size * (0.46 * (v - u) + sway), -size * (0.5 * far - 0.35 * sway * (v - u))];
  };
  const steps = [0, 1 / 3, 2 / 3, 1];
  const back = [...steps].reverse();
  const edges = [
    steps.map((u) => at(u, 0)),
    steps.map((v) => at(1, v)),
    back.map((u) => at(u, 1)),
    back.map((v) => at(0, v)),
  ];
  const way = 'M0 0' + edges.map((edge) => through(k, edge)).join('') + 'Z';
  const stripe = (points) => k.d`M${points[0][0]} ${points[0][1]}` + through(k, points);
  const stripes = (across) =>
    [0.2, 0.5, 0.8].map((w) => stripe(steps.map((u) => (across ? at(u, w) : at(w, u))))).join('');
  return (
    k.solid(way, 'linen', 5, '#7f93c4') +
    k.clip(
      way,
      k.line(stripes(true), '#4a86dc', 0.12 * size, 0.55) +
        k.line(stripes(false), '#4a86dc', 0.12 * size, 0.55)
    )
  );
}

/** Points of a bent way, [x, y, angle of its direction], from 0 to 1. */
function bentWay([a, b, c, d], count) {
  return range(count + 1).map((i) => {
    const [u, v] = [i / count, 1 - i / count];
    const at = (n) => v ** 3 * a[n] + 3 * v * v * u * b[n] + 3 * v * u * u * c[n] + u ** 3 * d[n];
    const to = (n) => v * v * (b[n] - a[n]) + 2 * v * u * (c[n] - b[n]) + u * u * (d[n] - c[n]);
    return [at(0), at(1), Math.atan2(to(1), to(0))];
  });
}

/** The neck of a giraffe along a bent way, from its shoulders to its head. `thin` when it is stretched. */
function giraffeNeck(k, way, thin) {
  const spine = bentWay(way, 14);
  const half = (i) => k.lerp(25, 15.5, i / 14) * (1 - 0.3 * thin);
  const beside = (i, far) => {
    const [x, y, turn] = spine[i];
    return [x + far * half(i) * Math.sin(turn), y - far * half(i) * Math.cos(turn)];
  };
  const edge = (far) => spine.map((_, i) => beside(i, far));
  const [left, right] = [edge(-1), edge(1).reverse()];
  const outline =
    k.d`M${left[0][0]} ${left[0][1]}` +
    through(k, left) +
    k.d`L${right[0][0]} ${right[0][1]}` +
    through(k, right) +
    'Z';
  const back = edge(-1);
  const hair = k.d`M${back[0][0]} ${back[0][1]}` + through(k, back);
  const long = Math.hypot(way[3][0] - way[0][0], way[3][1] - way[0][1]) + 150;
  const patches = range(12).map((i) => {
    const [x, y] = beside(i + 1, i % 2 ? 0.5 : -0.42);
    const r = half(i + 1) * 0.56;
    return k.at(x, y, k.path('M-9-8Q0-13 9-7Q13 1 7 9Q-1 13-9 8Q-14 0-9-8Z', '#b8662c'), {
      angle: spine[i + 1][2] / degrees + 40 * i,
      sx: (r * long) / 3600,
      sy: r / 11,
    });
  });
  return (
    k.line(hair, '#8a4421', 13) +
    k.solid(outline, 'giraffe', [6, 6], '#c0702c') +
    k.clip(outline, patches.join(''))
  );
}

/** The head of a giraffe that looks to the left. Its neck ends at 0 0. `sad` is 0 for a smile. */
function giraffeHead(k, { shut, sad }) {
  const horn = (x, lean) =>
    k.line(k.d`M${x} -28L${x + lean} -54`, '#d99a45', 9) +
    k.solid(k.disc(x + lean, -57, 7.5), '#8a4421', 2);
  return (
    k.at(17, -20, k.solid('M0 6C8-14 28-24 46-20C44-2 24 14 4 12Z', 'giraffe', 4, '#c0702c'), {
      angle: 20,
    }) +
    horn(-2, 3) +
    k.solid(
      'M22-22C8-40-20-38-34-22C-46-12-70-8-80 6C-86 20-74 34-56 32C-34 32-10 38 10 26C28 14 32-8 22-22Z',
      'giraffe',
      7,
      '#c0702c'
    ) +
    horn(-19, -3) +
    k.path(
      'M-2-34C8-36 18-28 21-20C12-16 2-22-2-34ZM8 8C16 4 24 6 26 10C22 20 12 26 4 26C0 18 2 11 8 8Z',
      '#b8662c'
    ) +
    k.solid(
      'M-46-6C-62-8-82 0-84 14C-85 28-70 36-54 34C-40 32-34 22-36 10C-37 2-40-4-46-6Z',
      '#fbe3b8',
      4
    ) +
    k.oval(-72, 7, 3, 4, '#8a5a3c') +
    k.line(sad ? 'M-70 26Q-60 19-50 25' : 'M-72 21Q-61 30-48 22', '#6b3820', 4) +
    k.oval(-24, 14, 10, 7.5, '#ff8f78', 0.8) +
    (shut
      ? k.line('M-32-8Q-21 3-9-7M-30-5L-35 2M-23-2L-25 6M-14-3L-12 5', '#33202a', 4.4)
      : k.oval(-20, -8, 9.5, 11.5, '#33202a') +
        k.oval(-23, -12, 3.4, 3.8, '#ffffff') +
        k.line('M-30-14L-37-18M-26-19L-31-25', '#33202a', 3.6)) +
    k.line('M-32-25Q-22-32-11-26', '#8a4421', 5)
  );
}

/** The last coach of a train, 300 long, with its corner on the rails at 0 0. */
function lastCoach(k, turn) {
  const wheel = (x) =>
    k.path(k.disc(x, -24, 24), 'navy') +
    k.path(k.disc(x, -24, 11), 'cream') +
    k.at(x, -24, k.path(k.disc(0, -7, 3), 'navy'), { angle: turn });
  const pane = (x) =>
    k.solid(k.pill(x, -128, 92, 84, 14), 'cream', 4) +
    k.inset(k.pill(x, -128, 74, 66, 8), '#ffe9ad', 5);
  return (
    k.path('M10-34H300V-18H10Z', 'navy') +
    k.solid('M0-172Q0-196 24-196H330V-30H14Q0-30 0-44Z', 'teal', 8) +
    k.path('M0-76H330V-60H0Z', '#fff6dc', 0.85) +
    k.solid(k.pill(160, -197, 344, 19, 9), 'cream', 5) +
    k.line('M14-166V-120', '#ffffff', 5, 0.4) +
    k.solid(k.disc(16, -48, 8), 'red', 2) +
    pane(84) +
    pane(200) +
    wheel(62) +
    wheel(124)
  );
}

/** A big tear of 2 r around x y. */
const tear = (k, x, y, r, opacity = 1) =>
  r < 1
    ? ''
    : k.path(
        k.d`M${x} ${y - 1.35 * r}C${x + 0.5 * r} ${y - 0.55 * r} ${x + r} ${y - 0.2 * r} ${x + r} ${y + 0.3 * r}A${r} ${r} 0 0 1 ${x - r} ${y + 0.3 * r}C${x - r} ${y - 0.2 * r} ${x - 0.5 * r} ${y - 0.55 * r} ${x} ${y - 1.35 * r}Z`,
        '#6fb7ee',
        opacity
      );

// Around the head of Pan Rudek when he dozes, from his crown, in hundredths of his height.
const dozing = [
  [-32.6, -9.6],
  [-27.9, -9.6],
  [-11.6, -2],
  [-5, -6],
  [1.8, -7],
  [7.1, -4],
  [16.8, -11],
  [21.6, -9.9],
  [23.2, -1.8],
  [22, 10],
  [30.4, 14],
  [32, 21.4],
  [29.4, 24.4],
  [25.8, 26.2],
  [23, 29.2],
  [19.8, 34],
  [14.6, 37],
  [8.3, 37.7],
  [1.4, 37.2],
  [-5.6, 36.4],
  [-11.3, 36],
  [-18, 35],
  [-24.2, 33.2],
  [-31, 29.6],
  [-38, 24.4],
  [-39.6, 21],
  [-38.6, 14.4],
  [-31.4, 14.4],
  [-30.4, 12],
  [-33.8, 6],
  [-34.4, -3.2],
];

/**
 * Pan Rudek, curled up on the ground at 0 0, 220 wide. `breath` -1…1 lets him swell, `start` 0…1 lifts
 * his head. It is his own dozing head, laid on his paws.
 */
function curledCat(k, { t = 0.1, breath = 0, start = 0 }) {
  const paints =
    k.gradient('fur', ['#f9a94f', '#ea7f28', '#c9601a']) +
    k.gradient('fur-dark', ['#d8741f', '#b5540f', '#97430c']) +
    k.gradient('fur-light', ['#ffe3b5', '#ffcb8a', '#f3ab60']);
  const height = 196;
  const him = { x: 0, y: 0, height, shadow: 0 };
  const { crown, angle } = k.face('rudek', 'doze', t, him);
  const [cos, sin] = [Math.cos(angle * degrees), Math.sin(angle * degrees)];
  const seen = ([a, b]) => {
    const [x, y] = [(a * height) / 100, (b * height) / 100];
    return [crown.x + x * cos - y * sin, crown.y + x * sin + y * cos];
  };
  const chin = seen([6, 38]);
  const head = k.at(
    46 - chin[0],
    -27 - chin[1] - 9 * start,
    k.clip(k.soft(dozing.map(seen), 2), k.actor('rudek', 'doze', t, him))
  );

  const body =
    'M-108-6C-124-54-96-112-38-124C26-136 82-112 96-62C102-36 98-12 88-2H-94C-100-2-105-3-108-6Z';
  const hem = 'M-46-138C-74-96-72-40-52 10';
  const coat = hem + 'H130V-150Z';
  const ribs = range(9).map((i) => {
    const y = -118 + 14 * i;
    const x = -60 - 10 * Math.sin((Math.PI * (i + 1.5)) / 11);
    return k.d`M${x - 7} ${y}L${x + 8} ${y - 1}`;
  });
  // The tail comes from behind him and lies in front.
  const spine = [
    [-84, -34],
    [-106, -34],
    [-120, -22],
    [-119, -5],
    [-103, 4],
    [-80, 6],
    [-54, 6],
    [-30, 5],
    [-10, 2],
  ];
  const wide = [10, 11, 11.5, 12, 12, 12, 11.5, 10.5, 8];
  const side = (s) =>
    spine.map(([x, y], i) => {
      const [[ax, ay], [bx, by]] = [spine[Math.max(0, i - 1)], spine[Math.min(8, i + 1)]];
      const far = Math.hypot(bx - ax, by - ay);
      return [x + (s * wide[i] * (by - ay)) / far, y - (s * wide[i] * (bx - ax)) / far];
    });
  const [left, right] = [side(-1), side(1)];
  const way =
    k.d`M${left[0][0]} ${left[0][1]}` +
    through(k, left) +
    k.d`A8 8 0 0 0 ${right[8][0]} ${right[8][1]}` +
    through(k, [...right].reverse()) +
    'Z';
  const between = (a, b, u) => k.d`${k.lerp(a[0], b[0], u)} ${k.lerp(a[1], b[1], u)}`;
  const bands = [2, 4, 6].map(
    (i) =>
      `M${between(left[i], left[i + 1], 0)}L${between(left[i], left[i + 1], 0.6)}` +
      `L${between(right[i], right[i + 1], 0.6)}L${between(right[i], right[i + 1], 0)}Z`
  );
  const tail =
    k.solid(way, 'fur', 5) +
    k.clip(way, k.path(bands.join(''), 'fur-dark') + k.path(k.disc(-8, 2, 16), 'fur-light'));
  const paw = (x, y) =>
    k.solid(k.pill(x, y, 50, 25, 12.5), 'fur-light', 4) +
    k.line(k.d`M${x + 7} ${y + 4}v6M${x + 16} ${y + 3}v6`, '#b9661f', 3, 0.55);
  return (
    paints +
    tail +
    k.at(
      0,
      0,
      k.solid(body, 'fur', 9) +
        k.clip(
          body,
          k.line('M-104-70Q-90-62-84-46M-92-96Q-78-88-73-74', 'fur-dark', 10) +
            k.path(coat, 'wine') +
            k.line(hem, k.ink('wine'), 22, 0.55) +
            k.line(ribs.join(''), '#d97a6c', 3, 0.45) +
            k.line('M-20-122C20-130 60-112 76-84', '#e79a86', 5, 0.35)
        ),
      { sx: 1 + 0.008 * breath, sy: 1 + 0.022 * breath }
    ) +
    k.solid(
      'M-104-10C-112-42-88-66-58-62C-30-58-18-34-26-8Q-30 2-42 2H-88Q-100 2-104-10Z',
      'fur',
      6
    ) +
    k.line('M-88-50Q-74-52-64-44M-96-32Q-80-36-68-28', 'fur-dark', 8) +
    k.solid(k.pill(-36, -11, 56, 23, 11.5), 'fur-light', 4) +
    k.line('M-20-16v6M-29-15v6', '#b9661f', 3, 0.55) +
    // The end of the tail once more, over the leg.
    k.clip('M-150-7H60V40H-150Z', tail) +
    k.solid(k.pill(30, -17, 58, 30, 15), 'wine', 4) +
    k.solid(k.pill(82, -16, 40, 30, 15), 'wine', 4) +
    paw(48, -12) +
    paw(90, -11) +
    head
  );
}

// The road that makes a detour. Seen from above it comes along a line, turns on a small circle, goes
// around the middle on a big one, and back onto its line. It is drawn from above and then laid flat.
const detour = { big: 158, small: 36, half: 25, flat: 0.55 };
detour.turn = Math.atan2(Math.sqrt(detour.big ** 2 + 2 * detour.big * detour.small), detour.small);
detour.bend = Math.sqrt(detour.big ** 2 + 2 * detour.big * detour.small);

/** A point of its middle line. `way` is 0 in front of the middle and grows to the right. */
function along(way) {
  const { big, small, turn, bend } = detour;
  const [side, far] = [Math.sign(way), Math.abs(way)];
  if (far < big * turn) return [side * big * Math.sin(far / big), big * Math.cos(far / big)];
  const left = turn - (far - big * turn) / small;
  if (left > 0) return [side * (bend - small * Math.sin(left)), small * (1 - Math.cos(left))];
  return [side * (bend + far - (big + small) * turn), 0];
}

/** The road, with 0 0 where it would have gone straight on. */
function road(k) {
  const { big, small, half, turn, bend, flat } = detour;
  const edge = (r, side) => k.d`${side * r * Math.sin(turn)} ${r * Math.cos(turn)}`;
  const [inside, outside] = [big - half, big + half];
  const way =
    k.d`M-330 ${-half}H${-bend}A${small + half} ${small + half} 0 0 1 ${edge(inside, -1)}` +
    k.d`A${inside} ${inside} 0 0 0 ${edge(inside, 1)}A${small + half} ${small + half} 0 0 1 ${bend} ${-half}H330` +
    k.d`V${half}H${bend}A${small - half} ${small - half} 0 0 0 ${edge(outside, 1)}` +
    k.d`A${outside} ${outside} 0 0 1 ${edge(outside, -1)}A${small - half} ${small - half} 0 0 0 ${-bend} ${half}H-330Z`;
  const dashes = range(21).map((i) => {
    const [[a, b], [c, e], [f, g]] = [0, 9, 18].map((more) => along(-389 + 37 * i + more));
    return k.d`M${a} ${b}Q${2 * c - (a + f) / 2} ${2 * e - (b + g) / 2} ${f} ${g}`;
  });
  return (
    k.at(0, 7, k.path(way, '#3d8a72'), { sy: flat }) +
    k.at(0, 0, k.path(way, '#5d6585') + k.line(dashes.join(''), 'cream', 6, 0.9), { sy: flat })
  );
}

/** A bird seen from the front, 100 high with its feet at 0 0, that laughs until it cries. */
function laugher(k, tone, { wide, kick, roll }) {
  const deep = k.blend(k.colors[tone], k.ink(tone), 0.5);
  const both = (art) => art + k.at(0, 0, art, { sx: -1 });
  const leg = (side) =>
    k.at(15 * side, -14, k.line('M0 0V11M-6 13H6', '#c8641f', 6.5), {
      angle: side * (6 + 22 * Math.max(0, side * kick)) - 0.25 * roll,
    });
  const body = 'M0-98C27-98 46-79 45-52C44-24 27-8 0-8C-27-8-44-24-45-52C-46-79-27-98 0-98Z';
  const mouth = k.d`M-15-59Q0-65 15-59C17-46 10 ${-41 + 9 * wide} 0 ${-41 + 9 * wide}C-10 ${-41 + 9 * wide}-17-46-15-59Z`;
  // The shade lies where the light does not reach, however it rolls.
  const turn = roll * degrees;
  const shade = [6 * Math.cos(turn) + 6 * Math.sin(turn), 6 * Math.cos(turn) - 6 * Math.sin(turn)];
  return (
    leg(-1) +
    leg(1) +
    k.path(
      'M-7-94C-20-101-22-112-17-120C-13-112-7-109-4-107C-3-115 4-121 13-121C8-115 10-109 9-105C14-109 20-109 24-106C18-103 14-98 10-93Z',
      tone
    ) +
    k.solid(body, tone, shade) +
    k.path(
      'M0-50C19-50 32-42 31-30C29-18 16-12 0-12C-16-12-29-18-31-30C-32-42-19-50 0-50Z',
      '#fff3dc',
      0.92
    ) +
    both(
      // It holds its belly.
      k.at(
        -41,
        -58,
        k.path('M-3-9C-13 4-9 27 9 36C19 41 31 38 36 29C27 25 20 19 17 8C13-6 5-17-3-9Z', deep) +
          k.line('M2 12Q8 25 19 29', shine, 2.8, 0.35),
        { angle: -5 * kick }
      ) +
        k.line('M-31-68Q-21-83-11-69', '#33202a', 5.4) +
        k.oval(-31, -56, 7.5, 5, '#ff8f78', 0.8)
    ) +
    k.path(mouth, '#7d2033') +
    k.clip(mouth, k.oval(0, -38 + 9 * wide, 10, 8, '#ff8f78')) +
    k.path(
      k.d`M-13 ${-47 + 5 * wide}C-10 ${-38 + 9 * wide}-5 ${-35 + 9 * wide} 0 ${-35 + 9 * wide}C5 ${-35 + 9 * wide} 10 ${-38 + 9 * wide} 13 ${-47 + 5 * wide}C9 ${-43 + 9 * wide} 5 ${-42 + 9 * wide} 0 ${-42 + 9 * wide}C-5 ${-42 + 9 * wide}-9 ${-43 + 9 * wide}-13 ${-47 + 5 * wide}Z`,
      '#d66f22'
    ) +
    k.solid('M-18-58C-12-70 12-70 18-58C12-55 6-52 0-46C-6-52-12-55-18-58Z', 'orange', 2.5)
  );
}

/**
 * A bird on the ground at x y that is seized with laughter. `glee` 0…1 turns it from its side, looking
 * to the left, to us. `roll` tips it over in degrees, `kick` -1…1 moves its legs and wings, `weep` is
 * the phase of its tears.
 */
function laughing(k, x, y, h, { tone, glee, roll, kick, weep, shade = 0.9 }) {
  const s = h / 100;
  const joy = Math.min(1, glee);
  const face = Math.cos(Math.PI * joy);
  const turn = roll * degrees;
  const lies = Math.min(1, Math.abs(roll) / 70);
  const middle = [x, y - 50 * s * (1 - 0.1 * lies)];
  const place = [
    middle[0] - 50 * s * Math.sin(turn),
    middle[1] + 50 * s * Math.cos(turn) - 10 * s * Math.sin(Math.PI * joy),
  ];
  const wide = Math.max(0.34, Math.abs(face));
  const seen = k.span(-face, 0.55, 1);
  const bird =
    face > 0
      ? k.bird(0, 0, 100, { tone, flip: true, sx: wide })
      : k.at(0, 0, laugher(k, tone, { wide: 0.6 + 0.4 * Math.abs(kick), kick, roll }), {
          sx: wide,
          sy: 1 + 0.02 * kick,
        });
  // A tear stands in each eye, and others fly away.
  const at = (px, py) => {
    const [dx, dy] = [s * px, s * (py + 50)];
    return [
      middle[0] + dx * Math.cos(turn) - dy * Math.sin(turn),
      middle[1] + dx * Math.sin(turn) + dy * Math.cos(turn),
    ];
  };
  const tears = [-1, 1].flatMap((side) => {
    const [ex, ey] = at(38 * side, -62);
    const u = (weep + (side > 0 ? 0.5 : 0)) % 1;
    const [fx, fy] = [ex + side * s * 26 * u, ey - s * (34 * u - 62 * u * u)];
    return [
      k.at(ex, ey, tear(k, 0, 0, 7 * s), { angle: roll + 52 * side, opacity: seen }),
      tear(k, fx, fy, 6 * s * seen * k.hold(u, 0, 0.15, 0.7, 1)),
    ];
  });
  return (
    k.shadow(x, y, (0.44 + 0.06 * lies) * h, shade) +
    k.at(...place, bird, { angle: roll, scale: s }) +
    tears.join('')
  );
}

/**
 * A bulldog of the royal guard, down to his shoulders. `look` -1…1 moves his eyes, `lid` 0…1 shuts
 * them. Nothing else in his face ever moves.
 */
function guard(k, { look, lid }) {
  const both = (art) => art + k.at(480, 0, art, { sx: -1 });
  const head =
    'M152 130C138 160 126 194 132 226C140 262 178 284 240 284C302 284 340 262 348 226C354 194 342 160 328 130Z';
  // The fur of the hat hangs in rows of tufts, each row over the one below, and stands out at its edge.
  const [cx, cy, wide, high] = [240, 92, 97, 84];
  const row = (y, depth, count) => {
    const half = wide * Math.sqrt(Math.max(0, 1 - ((y - cy) / high) ** 2)) + 6;
    const one = (2 * half) / count;
    const tufts = range(count).map((i) => {
      const x = cx - half + one * i;
      const side = (x + one / 2 - cx) / half;
      const tip = [x + one * (0.5 + 0.55 * side), y + depth * (0.86 + 0.24 * Math.sin(7 * i + y))];
      return k.d`Q${x + one * (0.06 + 0.2 * side)} ${y + 0.6 * depth} ${tip[0]} ${tip[1]}Q${x + one * (0.86 + 0.2 * side)} ${y + 0.55 * depth} ${x + one} ${y}`;
    });
    return k.d`M${cx - half} ${y}${tufts.join('')}L${cx + half} ${cy - high - 20}H${cx - half}Z`;
  };
  const rim = range(38).map((i) => {
    const turn = 2.12 * ((i + 0.5) / 19 - 1);
    const next = 2.12 * ((i + 1) / 19 - 1);
    const p = (angle, far) => [
      cx + wide * far * Math.sin(angle),
      cy - high * far * Math.cos(angle),
    ];
    const [tip, low] = [
      p(turn + 0.06 * Math.sign(turn), 1.05 + 0.02 * Math.sin(5 * i)),
      p(next, 0.985),
    ];
    return k.d`Q${tip[0]} ${tip[1]} ${low[0]} ${low[1]}`;
  });
  const first = [cx - wide * 0.985 * Math.sin(2.12), cy - high * 0.985 * Math.cos(2.12)];
  const hat = k.d`M${first[0]} ${first[1]}${rim.join('')}Q330 158 318 158Q240 172 162 158Q150 158 ${first[0]} ${first[1]}Z`;
  const fur = [
    [122, 34, 9, 0.16],
    [92, 34, 10, 0.16],
    [62, 32, 9, 0.17],
    [36, 28, 7, 0.18],
  ]
    .map(
      ([y, depth, count, light]) =>
        k.at(0, 5, k.path(row(y, depth, count), '#150c28', 0.45)) +
        k.path(row(y, depth, count), '#a58fd0', light * 0.55)
    )
    .join('');
  const eye = (x) =>
    k.oval(x, 190, 18, 15, '#fffaf0') +
    k.oval(x + 8.5 * look, 191, 9.5, 10.5, '#3a2026') +
    k.oval(x - 3 + 8.5 * look, 193, 2.8, 2.8, '#ffffff');
  // A heavy lid, and it is as straight as he is.
  const cover =
    k.path(k.d`M174 168H222V${k.lerp(188, 206, lid)}L176 ${k.lerp(189, 207, lid)}Z`, 'fawn') +
    k.line(k.d`M178 ${k.lerp(189.5, 206, lid)}L219 ${k.lerp(188, 205, lid)}`, '#5c2f1c', 5);
  const cheek =
    k.solid(
      'M240 208C214 200 176 208 164 234C156 256 172 274 196 272C222 270 238 258 240 242Z',
      'muzzle',
      [0, 6]
    ) +
    k.path(k.disc(190, 240, 2.6) + k.disc(202, 249, 2.6) + k.disc(184, 253, 2.6), '#a8703f', 0.7);
  return (
    // The tunic with its collar, buttons and shoulder straps.
    k.solid('M52 372C56 326 92 300 156 288H324C388 300 424 326 428 372Z', 'red', 10) +
    k.line('M240 296V372', k.ink('red'), 5, 0.4) +
    both(
      k.at(
        98,
        309,
        k.line('M-30 4V17M-18 6V20M-6 7V21M6 7V21M18 6V20M30 4V17', 'gold', 7) +
          k.solid(k.pill(0, 0, 76, 17, 8), 'gold', 4),
        { angle: -17 }
      )
    ) +
    k.solid(k.disc(240, 326, 8.5), 'gold', 2) +
    k.solid(k.disc(240, 354, 8.5), 'gold', 2) +
    k.solid('M168 262H312L322 300Q240 316 158 300Z', 'navy', 5) +
    k.line('M161 298Q240 313 319 298', 'gold', 5) +
    // Ears, head and the strap under the chin.
    both(
      k.solid(
        'M160 142C136 126 108 134 102 158C98 178 112 192 128 184C142 178 150 164 162 162Z',
        'ear',
        5
      )
    ) +
    k.solid(head, 'fawn', 9) +
    k.path('M222 150H258L254 210H226Z', 'muzzle', 0.9) +
    both(k.line('M150 150C140 196 146 246 184 272', 'gold', 8)) +
    both(k.line('M168 212Q184 220 206 214', k.ink('fawn'), 4, 0.35)) +
    eye(198) +
    eye(282) +
    both(cover) +
    both(k.line('M173 173.5L218 176', '#6b3a20', 12)) +
    both(k.line('M231 176V188', k.ink('fawn'), 4, 0.5)) +
    // Under the hanging cheeks: a dark mouth and the jaw, which bites the wrong way round.
    k.solid('M180 256C190 298 290 298 300 256Z', 'fawn', [0, 6]) +
    k.path('M182 262C208 284 230 270 240 250C250 270 272 284 298 262L290 252H190Z', '#6b2f2c') +
    both(cheek) +
    k.solid(
      'M212 204C212 192 226 188 240 188C254 188 268 192 268 204C268 216 252 224 240 224C228 224 212 216 212 204Z',
      '#46303c',
      [0, 4]
    ) +
    k.line('M224 197Q231 193 239 193', '#ffffff', 5, 0.5) +
    k.line('M240 224V244', '#6b2f2c', 4.5) +
    both(k.solid('M204 279C205 270 208 262 211 261C214 262 217 270 218 278Z', '#fffdf6', [2, 0])) +
    // The hat throws its shade on the forehead.
    k.clip(head, k.path('M120 120H362V176Q240 188 120 172Z', k.ink('fawn'), 0.32)) +
    k.solid(hat, 'fur', 9) +
    k.clip(hat, fur + k.oval(200, 42, 86, 54, 'sheen'))
  );
}

/** Traffic lights for those on foot, on the ground at x y. `red` and `green` 0…1 light them up. */
function crossing(k, x, y, { red, green }) {
  const lamp = (dy, tone, off, on) =>
    k.oval(0, dy, 78, 78, tone + '-glow', on) +
    k.path(k.disc(0, dy, 27), '#12142e') +
    k.path(k.disc(0, dy, 24), off) +
    (on ? k.path(k.disc(0, dy, 24), tone + '-light', on) : '');
  const figure = (dy, legs) =>
    k.at(
      1,
      dy + 15,
      k.path(
        'M-10-13C-11-24-4-30 3-30C11-29 14-24 13-18L19-16L13-13C12-6 7-3 0-3C-5-3-9-7-10-13Z',
        '#3a0f16',
        0.8
      ) + k.line(legs, '#3a0f16', 2.6, 0.8)
    );
  return k.at(
    x,
    y,
    k.oval(0, 0, 44, 8, '#10122c', 0.6) +
      k.line('M0-4V-130', '#5c6591', 13) +
      k.line('M-3-8V-126', '#8f98c4', 3, 0.7) +
      k.solid(k.pill(0, -3, 36, 11, 5), '#5c6591', 3) +
      k.path(k.pill(0, -190, 80, 142, 24), '#6b75a6') +
      k.solid(k.pill(0, -190, 72, 134, 21), '#23274e', 5) +
      lamp(-222, 'stop', '#4d2136', red) +
      figure(-222, 'M-2-4V2M5-4V2') +
      lamp(-159, 'go', '#1d4a48', green) +
      figure(-159, 'M-2-4L-7 1M5-4L9 1') +
      k.line('M-28-236A30 30 0 0 1 28-236M-28-173A30 30 0 0 1 28-173', '#3b4175', 7)
  );
}

/**
 * A door with every lock one can buy, its doorstep in the middle at x y. `rattle` -1…1 shakes it,
 * `press` 0…1 pushes its handle down. One takes the handle 3 to the right and 156 above the step.
 */
function fortress(k, x, y, { rattle, press }) {
  const field = (cy, h) =>
    k.at(1.5, 2, k.path(k.pill(24, cy, 92, h, 10), shine, 0.28)) +
    k.path(k.pill(24, cy, 92, h, 10), k.ink('blue'), 0.42) +
    k.solid(k.pill(24, cy, 74, h - 18, 7), 'blue', 4);
  const bolt = (cy, side) =>
    k.at(
      -52,
      cy + 0.8 * rattle * side,
      k.path(k.pill(2, 4, 64, 26, 6), k.ink('blue'), 0.35) +
        k.solid(k.pill(0, 0, 64, 26, 6), 'gold', 3) +
        k.solid(k.pill(-24, 0, 84, 11, 5), 'steel', [2, 3]) +
        k.solid(k.pill(4, -3, 11, 22, 5), 'steel', 2),
      { angle: 1.5 * rattle * side }
    );
  const links = [0, 1, 2, 3, 4].map((i) => {
    const [px, py] = [-104 + 19.5 * i, -214 + 15.5 * i * (1 - i / 4) + (i % 2 ? 1 : -1) * rattle];
    const link = k.line(k.pill(0, 0, 16, 9, 4.5), i % 2 ? '#aab6c4' : 'steel', 4.6);
    return k.at(px, py, link, { angle: 46 - 23 * i + 8 * rattle });
  });
  const chain =
    k.solid(k.pill(-40, -218, 58, 16, 7), 'gold', 3) +
    k.path(k.pill(-40, -218, 42, 5, 2.5), k.ink('gold'), 0.7) +
    k.solid(k.disc(-102, -218, 8), 'gold', 2) +
    links.join('');
  const dial = k.at(
    -56,
    -58,
    k.path(k.disc(2, 4, 21), k.ink('blue'), 0.35) +
      k.solid(k.disc(0, 0, 21), 'gold', 3) +
      k.path(k.disc(0, 0, 15.5), 'navy') +
      k.line(
        'M0-12.5V-11M0 12.5V11M-12.5 0H-11M12.5 0H11M9-9L8-8M-9-9L-8-8M9 9L8 8M-9 9L-8 8',
        'cream',
        2.4
      ) +
      k.solid(k.disc(0, 0, 7), 'steel', 2) +
      k.line('M0-2V-5', 'red', 3),
    { angle: 5 * rattle }
  );
  const padlock =
    k.solid(k.pill(-82, -101, 48, 13, 5), 'steel', 2) +
    k.at(
      -94,
      -101,
      k.line('M-10 8V-2A10 10 0 0 1 10-2V8', '#aab6c4', 6.5) +
        k.solid(k.pill(0, 20, 37, 30, 8), 'red', 4) +
        k.path(k.disc(0, 17, 4.2) + 'M-2 18H2L3.4 27H-3.4Z', '#4a1020'),
      { angle: -11 * rattle }
    );
  const lever =
    k.solid(k.pill(31, 0, 78, 17, 8), 'gold', [2, 5]) + k.line('M4-3.5H30', shine, 3.4, 0.7);
  const handle =
    k.path(k.pill(-60, -144, 30, 80, 12), k.ink('blue'), 0.35) +
    k.solid(k.pill(-62, -148, 30, 80, 12), 'gold', 4) +
    k.path(k.disc(-62, -126, 4.6) + 'M-64.2-125H-59.8L-58.2-113H-65.8Z', '#7a4a12') +
    k.at(-62, -160, lever, { angle: 15 * press });
  return k.at(
    x,
    y,
    k.at(9, 8, k.path('M-112 0V-272Q-112-302-82-302H82Q112-302 112-272V0Z', '#4a1533', 0.13)) +
      k.solid('M-112 0V-272Q-112-302-82-302H82Q112-302 112-272V0Z', 'cream', 6) +
      k.path(k.pill(0, -137, 182, 280, 9), k.ink('blue'), 0.6) +
      k.at(
        1.8 * rattle,
        0,
        k.solid(k.pill(0, -136, 172, 272, 7), 'blue', 7) +
          field(-198, 118) +
          field(-66, 104) +
          handle
      ) +
      bolt(-250, 1) +
      chain +
      padlock +
      dial +
      bolt(-20, -1) +
      k.solid(k.pill(0, 0, 250, 15, 6), 'cream', [5, 4])
  );
}

/**
 * The parrot of the professor. It looks to the left and stands with its feet at x y. It has got
 * itself small horns and a bow tie. `open` moves its beak, `greet` 0…1 lifts its wing, `tilt` in
 * degrees turns its head to the side, `blink` shuts its eye.
 */
function parrot(k, x, y, h, { open, greet, tilt, blink }) {
  const s = h / 100;
  const solid = (way, tone, shade) => k.solid(way, tone, [-shade, shade]);
  const horn = (px, angle) =>
    k.at(px, -97, solid('M-6 4C-9-7-8-17 3-25C4-15 7-8 7 4Z', 'cream', 2.4), { angle });
  const tail =
    k.path('M-14-26C-34-8-44 16-46 43C-44 51-36 49-33 43C-27 22-12 4 0-12Z', 'blue') +
    k.path('M-10-22C-24-2-31 18-31 41C-29 48-21 47-19 41C-15 22-4 6 6-10Z', 'red');
  const head =
    horn(-2, -26) +
    horn(27, 16) +
    solid(
      'M-19-62C-24-90-6-103 12-103C34-103 46-88 43-68C41-52 28-44 10-45C-6-46-16-50-19-62Z',
      'leaf',
      4
    ) +
    k.path('M-10-95C-2-107 28-108 39-88C26-92 4-90-10-95Z', 'red') +
    k.oval(20, -74, 16, 14, 'paper') +
    (blink > 0.6
      ? k.line('M12-74Q19-69 26-74', '#33202a', 4)
      : k.oval(21, -75, 7, 7.8, '#33202a') + k.oval(23.6, -78, 2.5, 2.5, '#ffffff')) +
    k.at(34, -66, k.path('M-2-2C8-2 16 1 15 9C13 16 4 16-3 10Z', 'navy'), { angle: 26 * open }) +
    k.at(34, -68, solid('M-3-22C16-25 31-12 29 8C28 15 23 18 20 13C17 5 10 2-3 2Z', 'gold', 3), {
      angle: -12 * open,
    });
  const wing =
    solid(
      'M-6-8C-26-6-37 16-33 46C-28 54-22 50-20 45C-16 52-9 49-8 42C-3 46 4 40 4 33C12 20 12-6-6-8Z',
      'teal',
      3
    ) + k.line('M-24 18C-24 28-22 34-20 41M-10 18C-10 26-9 32-8 38', shine, 2.6, 0.45);
  const bow =
    k.path('M0 0L-13-9C-17-6-17 6-13 9Z M0 0L13-9C17-6 17 6 13 9Z', 'wine') +
    k.solid(k.disc(0, 0, 4.6), 'wine', 1.4);
  return k.at(
    x,
    y,
    tail +
      k.solid(k.pill(0, 5, 92, 11, 5), 'wood', 3) +
      solid(
        'M-32-40C-34-70-16-84 8-84C34-84 44-66 41-46C38-22 26-3 4-3C-18-3-30-18-32-40Z',
        'leaf',
        6
      ) +
      k.path('M41-50C39-22 26-3 6-3C-4-6-4-18 2-28C10-42 26-48 41-50Z', 'gold', 0.95) +
      k.at(-6, -52, wing, { angle: 108 * greet }) +
      k.at(27, -39, bow, { angle: 6 }) +
      k.at(4, -48, k.at(-4, 48, head), { angle: tilt }) +
      k.line('M-8-2V7M0-2V8M12-2V8M20-2V7', '#d98a5a', 6),
    { sx: -s, sy: s }
  );
}

export const pictures = {
  // It is far too full. It hops until its lid is shut, holds its breath, and out comes a sock.
  walizka: {
    ms: 5200,
    still: 0.66,
    draw(t, k) {
      const hops = [
        { from: 0.07, to: 0.17, high: 24 },
        { from: 0.22, to: 0.32, high: 32 },
        { from: 0.38, to: 0.5, high: 58 },
      ];
      const sum = (part) => hops.reduce((all, hop) => all + part(hop), 0);
      const lift = sum(({ from, to, high }) => {
        const u = k.span(t, from, to);
        return 4 * high * u * (1 - u);
      });
      // It crouches before each hop and gives way when it lands.
      const squash = sum(
        ({ from, to, high }) =>
          (0.4 * k.beat(t, from - 0.05, from + 0.01) + k.beat(t, to - 0.005, to + 0.05)) *
          (high / 58)
      );
      const bursts = 0.86;
      const strain = k.ramp(t, 0.6, bursts) * (t < bursts ? 1 : 0);
      const tremble = strain ** 2 * k.swing(t, 44);
      const lid = (late) =>
        track(k, t, [
          [0, 36],
          [0.07, 34],
          [0.12, 44],
          [0.172, 14],
          [0.21, 27],
          [0.27, 40],
          [0.322, 7],
          [0.36, 19],
          [0.44, 40],
          [0.502, 0],
          [0.53 + late, 0],
          [bursts + 0.4 * late, 0],
          [bursts + 0.03 + 0.4 * late, 54],
          [bursts + 0.065, 28],
          [bursts + 0.1, 39],
          [1, 36],
        ]);
      const snap = (at) =>
        k.pop(t, at, at + 0.035) * (1 - k.ramp(t, bursts - 0.004, bursts + 0.02));
      const sway =
        -0.045 * lift * k.swing(t, 6) +
        1.6 * sum(({ to }) => k.shake(t, to, to + 0.2, 2)) +
        2.4 * k.shake(k.after(t, 0.965), 0, 0.12, 2);
      const click = (side, at) =>
        k.burst(240 + side * 104, 248, 25, k.span(t, at, at + 0.07), { count: 8, tone: 'gold' });
      const dust = [-1, 1].map((side) => k.puff(240 + side * 188, 314, 30, k.span(t, 0.495, 0.62)));
      return (
        k.backdrop('peach') +
        k.gradient('case', ['#8adccd', '#42b0a9', '#2a848b']) +
        k.shadow(240, 322, 206 - 0.9 * lift, 1 - 0.007 * lift) +
        dust.join('') +
        k.at(
          240 + 1.6 * tremble,
          322 - lift,
          suitcase(k, {
            gaps: [lid(0.02), lid(0)],
            full: 4 + 12 * strain,
            sway,
            shut: [snap(0.535), snap(0.575)],
            flight: k.span(t, bursts, 0.975),
          }),
          { scale: 1.06, sx: 1 + 0.05 * squash + 0.012 * strain, sy: 1 - 0.085 * squash }
        ) +
        click(-1, 0.55) +
        click(1, 0.59)
      );
    },
  },

  // The professor says it, and his parrot says exactly the same. It has copied the rest of him too.
  powtórzyć: {
    ms: 5600,
    still: 0.7,
    draw(t, k) {
      const says = ['welcome', k.span(t, 0.03, 0.42)];
      const enjoys = ['correct', k.span(t, 0.56, 0.95)];
      const act = t < 0.5 ? says : enjoys;
      const master = { x: 112, y: 326, height: 240 };
      const { voice } = k.face('profesor', ...act, master);
      const letter = k.write('A', 0, 0, 50, 'coral', 24);
      const bubble = (x, to, at) =>
        k.at(...to, k.at(-to[0], -to[1], k.speech(x, 55, 88, 76, letter, { to })), {
          scale: Math.min(1.05, k.pop(t, at, at + 0.1)) * (1 - k.ramp(t, 0.93, 0.98)),
        });
      const repeats = 0.52;
      const greet = k.hold(t, repeats + 0.03, repeats + 0.11, 0.84, 0.91);
      const open =
        k.hold(t, repeats, repeats + 0.03, repeats + 0.2, repeats + 0.24) *
        (0.65 + 0.35 * k.swing(t, 14));
      const hop = k.beat(t, repeats + 0.02, repeats + 0.1);
      return (
        k.backdrop('lilac') +
        k.shadow(400, 328, 58) +
        k.solid(k.pill(400, 296, 13, 70, 6), 'wood', 4) +
        k.solid(k.pill(400, 326, 84, 13, 6), 'wood', 4) +
        parrot(k, 400, 262 - 7 * hop, 134, {
          open,
          greet: greet + 0.08 * greet * k.swing(t, 12),
          tilt: 13 * k.hold(t, 0.2, 0.26, 0.42, 0.48) - 5 * open,
          blink: k.beat(t, 0.08, 0.11) + k.beat(t, 0.76, 0.84),
        }) +
        k.actor('profesor', ...act, master) +
        bubble(226, [voice.x + 2, voice.y], 0.13) +
        bubble(320, [306, 172], repeats)
      );
    },
  },

  // Everything he owns flies out of the window onto a little truck, he himself comes last, in his
  // armchair and with his coffee, and off they go.
  'wyprowadzać się': {
    ms: 6500,
    still: 0.765,
    draw(t, k) {
      const paints = k.gradient('card', ['#f3cb92', '#dda063', '#bb7a40']);
      const [x0, y0, size] = [308, 324, 0.92];
      const chair = armchair(k);
      const cat = k.actor('rudek', 'signature', k.lerp(0.1, 0.92, k.span(t, 0.32, 0.92)), {
        x: 2,
        y: -7,
        height: 144,
        shadow: 0,
      });
      // From below to the top: when it leaves the window and lands, where it lies, how it turns.
      const things = [
        {
          from: 0.22,
          to: 0.3,
          at: [-103, -76, -9],
          arc: 34,
          art:
            k.line('M0 0V-140', 'wood', 7) +
            k.line('M-2-8V-120', shine, 2, 0.4) +
            k.solid('M-31-128L-18-174H18L31-128Z', 'gold', 5),
        },
        {
          from: 0.04,
          to: 0.12,
          at: [-76, -76, 0],
          arc: 80,
          art: carton(k, 84, 56, k.heart(0, 0, 10)),
        },
        { from: 0.1, to: 0.18, at: [0, -76, 2], arc: 90, art: carton(k, 64, 48) },
        {
          from: 0.16,
          to: 0.25,
          at: [-45, -128, -2],
          arc: 90,
          art:
            k.solid(k.pill(0, -14, 186, 28, 14), 'plum', [4, 7]) +
            k.line('M-16-27V-1M22-27V-1', 'gold', 8) +
            k.path(k.disc(80, -14, 12), k.ink('plum'), 0.5) +
            k.line('M80-14C84-19 74-22 72-14C71-5 87-4 89-14', '#ffcbcd', 3),
        },
        {
          from: 0.26,
          to: 0.34,
          at: [65, -112, 3],
          arc: 100,
          art: cactus(k),
        },
        {
          from: 0.33,
          to: 0.44,
          at: [-38, -155, 2],
          arc: 14,
          art: chair.behind + cat + chair.before,
          big: 2,
        },
      ];

      const leaves = k.span(t, 0.73, 0.87);
      const comes = 1 - (1 - k.span(t, 0.92, 0.995)) ** 3;
      const back = t > 0.895;
      const drive = back ? 330 * (1 - comes) : 360 * leaves ** 2.2 - 7 * k.beat(t, 0.69, 0.76);
      const starts = k.hold(t, 0.62, 0.66, 0.84, 0.88);
      const jolt = (to, big) =>
        big * (k.beat(t, to - 0.006, to + 0.04) - 0.4 * k.beat(t, to + 0.03, to + 0.075));
      const dip =
        3.4 * things.reduce((sum, { to, big = 1 }) => sum + jolt(to, big), 0) +
        0.7 * starts * k.swing(t, 70);
      // The higher a thing lies, the later it follows the truck.
      const bend =
        1.6 * k.swing(t, 3) * k.hold(t, 0.44, 0.5, 0.68, 0.73) +
        4 * k.shake(t, 0.44, 0.58, 2) -
        11 * k.ramp(t, 0.725, 0.78);
      const lying = ({ from, to, at: [x, y, angle], arc, art, big = 1 }) => {
        const u = k.span(t, from, to);
        if (!u || back) return '';
        const high = (-y - 76) / 200;
        const [wx, wy] = [(50 - x0) / size, (196 - y0) / size];
        const squash = jolt(to, 0.8);
        return k.at(
          k.lerp(wx, x, u) + 1.7 * bend * high * high,
          k.lerp(wy, y, u) - 4 * arc * u * (1 - u),
          art,
          {
            angle: angle + bend * high - 26 * (1 - u) * (big === 1 ? 1 : 0.6),
            scale: k.lerp(0.4, 1, Math.min(1, 2.6 * u)),
            sx: 1 + 0.05 * squash,
            sy: 1 - 0.08 * squash,
          }
        );
      };
      const smoke = range(3).map((i) => {
        const u = k.span(t, 0.63 + 0.05 * i, 0.75 + 0.05 * i);
        return k.puff(180 + 14 * i * leaves - 26 * u, 306 - 12 * u, 20, u);
      });
      // The last one turns off the light.
      const light = 1 - k.hold(t, 0.885, 0.9, 0.975, 1);
      const driver = k.bird(58, -52, 50, { tone: 'gold', blink: k.beat(t, 0.5, 0.53) });
      return (
        k.backdrop('sky') +
        paints +
        k.at(-8, 0, home(k, { swing: k.shake(t, 0.34, 0.8, 5), light })) +
        k.shadow(x0 + drive, 326, 122) +
        smoke.join('') +
        k.at(
          x0 + drive,
          y0,
          truck(k, { roll: drive / size, dip, load: things.map(lying).join(''), driver }),
          { scale: size, angle: -2.4 * k.beat(t, 0.725, 0.84) }
        )
      );
    },
  },

  // One last kiss. The train leaves, and the neck gets longer and longer. Pling! It is gone. No, wait:
  // one very last kiss.
  'żegnać się': {
    ms: 6500,
    still: 0.31,
    draw(t, k) {
      const [snaps, comes] = [0.5, 0.8];
      // The train rolls off, and rolls back once more.
      const gone = k.ramp(t, 0.16, 0.6) * (1 - k.ramp(t, comes - 0.04, 0.98));
      const corner = 270 + 350 * gone;
      const kiss = t < snaps ? 1 : k.pop(t, comes, comes + 0.1);
      const away =
        t < snaps
          ? 0
          : k.ramp(t, snaps, snaps + 0.07) * (1 - k.ramp(t, comes - 0.02, comes + 0.09));
      // First the lips stick to the friend, then the head flies after the train.
      const pulled = k.hold(t, 0.4, snaps, snaps, snaps + 0.01);
      const stretch = k.span(corner, 270, 540);
      const head = [
        k.lerp(208 + 12 * pulled, 620, away),
        162 - 8 * pulled + 3 * k.swing(t, 3) * (1 - away) - 130 * Math.sin(Math.PI * away),
      ];
      const root = [corner + 86, 235];
      const high = k.lerp(20, 62, stretch);
      const neck = [
        root,
        [root[0] - k.lerp(10, 60, stretch), k.lerp(high, 206, 0.35 * stretch)],
        [head[0] + k.lerp(96, 150, stretch), k.lerp(high, head[1] - 60, 0.4 * stretch)],
        head,
      ];
      const longing = k.hold(t, snaps + 0.03, snaps + 0.1, comes - 0.06, comes + 0.02);
      const weeps = 1 - 0.6 * longing;

      const flap = (late) => Math.sin(2 * Math.PI * (3 * t + 0.1 - late));
      const cloth = hankie(k, 96, (3 * t + 0.1) % 1);
      const [bx, by] = [113, 322 - 7 * k.beat(t, snaps, snaps + 0.08)];
      const friend =
        k.at(53, by - 97, cloth, { angle: 14 + 6 * flap(0) }) +
        k.bird(bx, by, 128, {
          tone: 'coral',
          wing: 0.9 + 0.1 * flap(0),
          blink: longing > 0.5 ? k.beat(t, 0.62, 0.65) : 1,
          open: 0.7 * longing,
          angle: 3 * k.swing(t, 3) - 9 * pulled + 6 * k.shake(t, snaps, snaps + 0.16, 3),
        });
      // Tears drop from both of them and make a small lake.
      const falling = (x, y, shift, much) => {
        const u = k.after(3 * t, shift);
        return u < 0.8 && much > 0.05
          ? tear(
              k,
              x - 4 * u,
              y + (330 - y) * k.span(u, 0.25, 0.8) ** 2,
              8 * much * k.ramp(u, 0, 0.25)
            )
          : '';
      };
      const tears =
        falling(147, 246, 0.1, weeps) +
        falling(head[0] - 18, head[1] + 14, 0.45, away ? 0 : 1) +
        falling(141, 246, 0.7, weeps);
      const hearts = [0.02, 0.14, 0.24, 0.36, 0.8].map((from, i) => {
        const u = k.span(t, from, from + 0.2);
        return k.at(
          136 + 24 * Math.sin(5 * u + 2 * i) - 10 * i * (i % 2),
          172 - 128 * u,
          k.heart(0, 0, i % 2 ? 13 : 17, i % 2 ? 'pink' : 'red'),
          { scale: k.hold(u, 0, 0.15, 0.7, 1), angle: 10 * Math.sin(6 * u) }
        );
      });
      const platform = 'M-10 316H252Q262 316 262 326V370H-10Z';
      return (
        k.backdrop('dusk') +
        k.gradient('linen', ['#ffffff', '#f7f9ff', '#d9e4f6']) +
        k.gradient('giraffe', ['#ffdf8e', '#f7be52', '#e59c37']) +
        k.line('M262 330H500', '#4a2b52', 7) +
        k.line('M262 327H500', '#d9a7b4', 2.5) +
        k.shadow(corner + 150, 334, 170) +
        k.at(corner, 326, lastCoach(k, 2.4 * corner)) +
        k.motion(corner - 8, 230, 50, { opacity: 0.9 * k.hold(t, 0.22, 0.3, 0.5, 0.56) }) +
        (away < 1 ? giraffeNeck(k, neck, stretch) : '') +
        // The frame of the window lies over the shoulders.
        k.at(corner, 326, k.solid(k.pill(84, -92, 96, 15, 7), 'cream', 4)) +
        k.solid(platform, '#cf8a93', 6) +
        k.line('M0 323H252', '#ffe3b0', 6, 0.9) +
        k.oval(145, 338, 46, 8, '#8fc6ef', 0.85) +
        k.oval(135, 336, 20, 2.6, '#ffffff', 0.6) +
        k.shadow(bx, 326, 46) +
        friend +
        (away < 1
          ? k.at(
              ...head,
              giraffeHead(k, { shut: kiss > 0.4 && !away, sad: gone > 0.05 || away > 0 }),
              {
                angle: -14 - 10 * pulled,
                sx: 1 + 0.12 * pulled,
              }
            )
          : '') +
        tears +
        hearts.join('') +
        k.burst(158, 186, 40, k.span(t, snaps, snaps + 0.09), { count: 9, width: 7 })
      );
    },
  },

  // A cat sleeps where the road should go, so even the road makes a detour. Small birds tiptoe along
  // it, and when he starts up in his sleep, nobody breathes.
  unikać: {
    ms: 6500,
    still: 0.3,
    draw(t, k) {
      const [x0, y0] = [240, 234];
      // Fifteen steps, a stop, three more. Then each bird stands where the third one ahead stood.
      const flock = [
        { h: 60, tone: 'coral' },
        { h: 46, tone: 'gold' },
        { h: 54, tone: 'sky' },
      ];
      const walked = 18 * ((k.span(t, 0, 0.68) * 0.68 + k.span(t, 0.864, 1) * 0.136) / 0.816);
      const start = k.beat(t, 0.68, 0.74);
      const fear = k.hold(t, 0.69, 0.71, 0.84, 0.87);
      const bird = (i) => {
        const { h, tone } = flock[(i + 3) % 3];
        const late = 0.08 * ((i + 3) % 3);
        const step = walked % 1;
        const stretch = k.beat(step, 0.1 + late, 0.8 + late);
        const gone = Math.floor(walked) + k.ramp(step, 0.15 + late, 0.75 + late);
        const way = -372 + 112 * i + (336 / 18) * gone;
        const [x, z] = along(way);
        if (Math.abs(x) > 290) return { y: 0, art: '' };
        const y = y0 + detour.flat * z;
        const near = k.hold(way, -190, -130, 130, 190);
        const sweat = (5 * t + ((i + 3) % 3) / 3) % 1;
        // Those who are past him look back.
        const face = way < 30 ? 1 : Math.cos(Math.PI * k.hold(t, 0.7, 0.73, 0.82, 0.85));
        const art =
          k.shadow(x0 + x, y, 0.42 * h, 0.8) +
          k.bird(x0 + x, y - 9 * k.beat(step, 0.15 + late, 0.75 + late) - 10 * start, h, {
            tone,
            flip: face < 0,
            angle: 5 * stretch - 4,
            sx: Math.max(0.3, Math.abs(face)) * (1 - 0.05 * stretch + 0.03 * fear),
            sy: 1 + 0.07 * stretch - 0.09 * fear * (1 - start),
            blink: -0.7 * fear - 0.35 * near,
          }) +
          // Whoever is close to him sweats.
          tear(
            k,
            x0 + x - 0.3 * h,
            y - 0.98 * h - 5 * sweat,
            5.5,
            near * k.hold(sweat, 0, 0.2, 0.7, 1)
          );
        return { y, art };
      };
      const birds = range(10)
        .map((i) => bird(i - 3))
        .sort((a, b) => a.y - b.y);
      const wakes = k.hold(t, 0.67, 0.69, 0.71, 0.78);
      return (
        k.backdrop('mint', { ground: 196 }) +
        k.at(x0, y0, road(k)) +
        k.shadow(246, 262, 128) +
        k.at(246, 262, curledCat(k, { t, breath: k.swing(t, 3), start: wakes })) +
        k.zzz(322, 136, 2 * t, { size: 25 }) +
        birds.map(({ art }) => art).join('')
      );
    },
  },

  // A red nose is enough, and they fall over with laughter. One of them gets the joke later.
  żartować: {
    ms: 6400,
    still: 0.77,
    draw(t, k) {
      const paints = k.gradient('clown', ['#ff7f63', '#ee3a28', '#b81f26']);
      // She shows it, and then she celebrates twice.
      const scenes = [
        ['correct', 0.02, 0.28],
        ['lesson_complete', 0.28, 0.61],
        ['lesson_complete', 0.61, 0.94],
      ];
      const [act, from, to] = scenes.find(([, , end]) => t < end) ?? scenes[2];
      const honk = 0.17;
      const size =
        k.pop(t, honk, honk + 0.09) *
        (1 + 0.3 * k.shake(t, honk + 0.06, honk + 0.2, 2)) *
        (1 - k.ramp(t, 0.93, 0.965));
      const ball =
        k.solid(k.disc(0, 0, 7.4), 'clown', 1.6) + k.oval(-2.4, -2.8, 2.3, 1.7, '#ffffff', 0.9);
      const rays = k.burst(0, 0, 13, k.span(t, honk + 0.02, honk + 0.1), {
        count: 10,
        tone: 'coral',
        width: 2.7,
      });

      const late = 0.52;
      const audience = [
        { place: [346, 296, 88], tone: 'sky', at: 0.31, until: 0.94, roll: 4, beat: 13 },
        { place: [290, 336, 96], tone: 'leaf', at: 0.25, until: 0.92, roll: -24, beat: 11 },
        { place: [404, 336, 102], tone: 'plum', at: late, until: 0.97, roll: 22, beat: 12 },
      ].map(({ place: [x, y, h], tone, at, until, roll, beat }, i) => {
        const glee = k.pop(t, at, at + 0.07) * (1 - k.ramp(t, until - 0.06, until));
        if (glee <= 0)
          return (
            k.shadow(x, y, 0.42 * h, 0.9) +
            k.bird(x, y, h, { tone, flip: true, blink: k.beat(t, at - 0.2, at - 0.17) })
          );
        const shaken = k.swing(t, beat, 0.3 * i);
        return laughing(k, x, y - 3 * glee * Math.abs(shaken), h, {
          tone,
          glee,
          roll: (roll + 6 * shaken) * glee,
          kick: k.swing(t, beat, 0.3 * i + 0.2),
          weep: 9 * t + 0.3 * i,
        });
      });
      return (
        k.backdrop('butter') +
        paints +
        k.actor('karolina', act, k.span(t, from, to), {
          x: 134,
          y: 322,
          height: 262,
          wear: k.at(14.3, 23.3, rays + k.at(0, 0, ball, { scale: size })),
        }) +
        audience.join('') +
        k.at(384, 200, k.question(0, 0, 24, 'plum'), {
          scale: k.pop(t, 0.38, 0.43) * (1 - k.ramp(t, late - 0.05, late - 0.03)),
        }) +
        k.at(384, 198, k.exclaim(0, 0, 26, 'coral'), {
          scale: k.pop(t, late - 0.03, late + 0.02) * (1 - k.ramp(t, late + 0.04, late + 0.07)),
        })
      );
    },
  },

  // Nothing makes him laugh, not even a feather under his nose. Only his eyes move: to the one who has
  // tickled, and to the other one, who looks away and whistles.
  poważny: {
    ms: 6000,
    still: 0.3,
    draw(t, k) {
      const look = track(k, t, [
        [0, 0],
        [0.47, 0],
        [0.505, -1],
        [0.63, -1],
        [0.67, 1],
        [0.82, 1],
        [0.86, 0],
        [1, 0],
      ]);
      const caught = k.hold(t, 0.48, 0.5, 0.6, 0.63) + k.hold(t, 0.6, 0.63, 0.83, 0.87);
      const up = k.hold(t, 0.02, 0.1, 0.54, 0.62);
      const tickle = k.hold(t, 0.1, 0.14, 0.44, 0.475) * k.swing(t, 21);
      const laughs = k.hold(t, 0.14, 0.18, 0.46, 0.485);

      const rogue = { x: 80, y: 304, h: 90, angle: 3 * up + 2.5 * tickle - 7 * caught };
      const turn = rogue.angle * degrees;
      const beak = [
        rogue.x + 0.9 * (55 * Math.cos(turn) + 63 * Math.sin(turn)),
        rogue.y + 0.9 * (55 * Math.sin(turn) - 63 * Math.cos(turn)),
      ];
      const feather =
        k.path('M10-3C26-20 60-24 92-8C96-6 96-1 91 1C62 12 28 12 10 3Z', 'blue') +
        k.path('M10 0C36-6 64-8 90-4C66 8 30 11 10 3Z', k.ink('blue'), 0.35) +
        k.line('M-4 1C24-3 54-7 84-4', shine, 3.4) +
        k.line('M44-16L52-7M66-16L72-7M56 8L62-3', shine, 2.6, 0.6);

      // Its friend turns round before the eyes come over.
      const away = k.hold(t, 0.585, 0.625, 0.92, 0.96);
      const face = Math.cos(Math.PI * away);
      const whistles = k.hold(t, 0.64, 0.66, 0.88, 0.9);
      const notes = [0.65, 0.76].map((at, i) => {
        const u = k.span(t, at, at + 0.15);
        const float = { angle: 12 * k.swing(u, 1), opacity: k.hold(u, 0, 0.15, 0.7, 1) };
        return k.at(448 - 12 * u, 232 - 84 * u, k.note(0, 0, 15, 'navy', i > 0), float);
      });
      const friend = laughs
        ? laughing(k, 402, 304 - 4 * laughs * Math.abs(k.swing(t, 14)), 84, {
            tone: 'plum',
            glee: laughs,
            roll: (17 + 6 * k.swing(t, 14)) * laughs,
            kick: k.swing(t, 14, 0.2),
            weep: 10 * t,
            shade: 0,
          })
        : k.bird(402, 304 - 10 * (1 - face * face), 84, {
            tone: 'plum',
            flip: face > 0,
            sx: Math.max(0.3, Math.abs(face)),
            angle: -9 * whistles,
            open: 0.7 * whistles,
            blink: -0.7 * k.hold(t, 0.48, 0.5, 0.58, 0.6),
          });
      return (
        k.backdrop('sky', { to: 'mint', by: 0.5, ground: 0 }) +
        k.gradient('fur', ['#66567a', '#35294a', '#1d1530']) +
        k.halo('sheen', '#c9b8ee', 0.3) +
        k.gradient('fawn', ['#f4c78c', '#dda062', '#b87640']) +
        k.gradient('ear', ['#d1935a', '#b0713c', '#8a5029']) +
        k.gradient('muzzle', ['#fffaf0', '#fff0d8', '#efd0a4']) +
        guard(k, { look, lid: k.beat(t, 0.89, 0.95) }) +
        k.bird(rogue.x, rogue.y, rogue.h, {
          tone: 'gold',
          angle: rogue.angle,
          blink: -0.7 * caught,
        }) +
        k.at(...beak, feather, { angle: k.lerp(52, -11, up) + 9 * tickle }) +
        friend +
        notes.join('')
      );
    },
  },

  // It is night, there is no car as far as one can see, the others fly across, and he could too. But
  // red is red.
  zasada: {
    ms: 6500,
    still: 0.27,
    draw(t, k) {
      const [turns, stops] = [0.43, 0.845];
      const green = k.hold(t, turns, turns + 0.012, stops, stops + 0.012);
      const red = 1 - green;
      const wide = (half, y) => (half * (y - 204)) / 126;
      const strip = (from, to, top, low) =>
        k.d`M${276 + wide(from, top)} ${top}H${276 + wide(to, top)}L${276 + wide(to, low)} ${low}H${276 + wide(from, low)}Z`;
      const zebra = [-141, -94, -47, 0, 47, 94, 141].map((x) =>
        strip(x - 13.5, x + 13.5, 290, 329)
      );
      const middle = [
        [212, 217],
        [224, 233],
        [245, 260],
        [342, 372],
      ].map(([top, low]) => strip(-5, 5, top, low));
      const bowler =
        k.path('M-38 1C-28-7 30-7 39 1C41 9-40 9-38 1Z', k.ink('wine')) +
        k.solid('M-27 3C-30-25-17-35 0-35C17-35 29-25 27 3Z', 'wine', 5) +
        k.path('M-28-7Q0 1 28-7V3Q0 11-28 3Z', 'gold') +
        k.line('M-13-20Q-10-27-2-28', shine, 3.5, 0.5) +
        k.solid('M-38 1C-30 8 30 8 39 1C41 9 26 13 0 13C-26 13-40 9-38 1Z', 'wine', 3);

      // He leaves on the right, and comes to the same kerb again on the next evening.
      const crosses = k.span(t, 0.49, 0.835);
      const comes = 1 - (1 - k.span(t, 0.87, 0.985)) ** 1.6;
      const next = t > 0.852;
      const x = next ? k.lerp(-110, 106, comes) : 106 + 470 * crosses;
      const paces = next ? 5 * comes : 15 * crosses;
      const walks = next ? 1 - k.ramp(comes, 0.85, 1) : k.hold(crosses, 0, 0.03, 0.97, 1);
      const pace = Math.abs(Math.sin(Math.PI * paces)) * walks;
      const waddle = 5 * Math.sin(Math.PI * paces) * walks;
      // He looks up at them, and shakes his head.
      const minds =
        -6 * k.hold(t, 0.1, 0.17, 0.27, 0.32) +
        6 * k.hold(t, 0.3, 0.33, 0.4, 0.42) * k.swing(t, 24);
      const glad = 12 * k.beat(t, turns + 0.01, turns + 0.05);
      const gentleman = k.at(
        x,
        318 - 8 * pace - glad,
        k.bird(0, 0, 124, { tone: 'sky', blink: k.beat(t, 0.05, 0.08) + k.beat(t, 0.32, 0.4) }) +
          k.at(5, -118 - 3 * pace, bowler, { angle: 4, scale: 1.15 }),
        { angle: -3 + waddle + minds }
      );

      const flight = k.span(t, 0.06, 0.46);
      const flock = [
        { dx: 0, dy: 0, h: 50, tone: 'coral' },
        { dx: -66, dy: 30, h: 42, tone: 'gold' },
        { dx: -78, dy: -24, h: 38, tone: 'leaf' },
      ].map(({ dx, dy, h, tone }, i) => {
        const px = k.lerp(-40, 590, flight) + dx;
        const py = 132 - 26 * flight + dy + 5 * k.swing(t, 7, 0.3 * i);
        return px > -40 && px < 520
          ? k.bird(px, py, h, { tone, angle: 24, wing: 0.95 + 0.4 * k.swing(t, 41, 0.31 * i) })
          : '';
      });
      return (
        k.backdrop('night', { ground: 214 }) +
        k.halo('stop-glow', '#ff5040', 0.75) +
        k.halo('go-glow', '#5df094', 0.7) +
        k.gradient('stop-light', ['#ffb7a0', '#ff4b36', '#e3271f']) +
        k.gradient('go-light', ['#d8ffd4', '#58e588', '#23b765']) +
        k.moon(92, 68, 28) +
        k.path(strip(-170, 170, 209, 372), '#454d80') +
        k.path(strip(-170, -162, 209, 372) + strip(162, 170, 209, 372), '#aab2da', 0.7) +
        k.path(middle.join(''), '#f8edd2', 0.75) +
        k.path(zebra.join(''), '#f8edd2', 0.94) +
        k.oval(396, 306, 150, 30, 'stop-glow', 0.55 * red) +
        k.oval(396, 306, 150, 30, 'go-glow', 0.55 * green) +
        crossing(k, 422, 298, { red, green }) +
        flock.join('') +
        k.shadow(x, 318, 54) +
        gentleman
      );
    },
  },

  // Every lock is shut. The paw has made sure and goes, and comes back to make sure once more.
  'upewnić się': {
    ms: 6500,
    still: 0.88,
    draw(t, k) {
      const [x, y] = [154, 332];
      const tries = [
        { from: 0.07, to: 0.15 },
        { from: 0.38, to: 0.46 },
        { from: 0.69, to: 0.8 },
      ];
      const shaken = tries.reduce(
        (sum, { from, to }) => sum + k.hold(t, from, from + 0.012, to - 0.02, to),
        0
      );
      const rattle = shaken * k.swing(t, 40);
      const press = shaken * (0.65 + 0.35 * k.swing(t, 40, 0.15));
      // How far the paw is from the handle. It gets less and less far.
      const far = track(k, t, [
        [0, 1],
        [0.06, 0],
        [0.19, 0],
        [0.255, 0.8],
        [0.315, 0.86],
        [0.37, 0],
        [0.5, 0],
        [0.56, 0.62],
        [0.63, 0.68],
        [0.68, 0],
        [0.9, 0],
        [0.97, 1],
        [1, 1],
      ]);
      const paw = [x + 3 + 2 * rattle + 275 * far, y - 156 + 8 * press - 26 * far];
      const checks = tries.map(({ to }, i) =>
        k.at(322 + 52 * i, 76, k.check(0, 0, 24, 'leaf', k.span(t, to + 0.005, to + 0.045)), {
          scale: 1 + 0.3 * k.beat(t, to + 0.02, to + 0.07),
          opacity: 1 - k.ramp(t, 0.92, 0.97),
        })
      );
      return (
        k.backdrop('rose') +
        fortress(k, x, y, { rattle, press }) +
        checks.join('') +
        k.hand(...paw, 104, { pose: 'grab', whose: 'profesor', angle: -80 + 5 * press - 9 * far })
      );
    },
  },
};
