/**
 * Unit 5, the first half: saying no nicely, and what comes of it. The creatures and things that only
 * live here come first, word by word. Below, each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush] = ['#3a1a10', '#ff8f78'];
const both = (part) => part(-1) + part(1);
const range = (count) => Array.from({ length: count }, (_, i) => i);

/** Goes softly from value to value. Each key is [when, value]. */
function track(k, t, keys) {
  const next = keys.findIndex(([when]) => when > t);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys.at(-1)[1];
  const [[a, from], [b, to]] = [keys[next - 1], keys[next]];
  return k.lerp(from, to, k.ramp(t, a, b));
}

/** Grows from 0 to 1 and only a little too far: for a big bubble near the edge of the stage. */
const swell = (k, t, a, b) => 0.25 * k.pop(t, a, b) + 0.75 * k.ramp(t, a, b);

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down. `shut` closes
 * the lid, `joy` lets it laugh, `lid` lowers the upper lid in the colour `skin` and `slant` tips it.
 */
function eye(k, x, y, r, options = {}) {
  const { look = [0, 0], shut = 0, joy = 0, wide = 1, lid = 0, slant = 0 } = options;
  const { skin = brown, ink = brown } = options;
  const curve = (side, bow) =>
    k.line(
      k.d`M${x - r} ${y + side * r}Q${x} ${y + bow * r} ${x + r} ${y + side * r}`,
      ink,
      0.4 * r
    );
  if (joy > 0.5) return curve(0.35, -1.05);
  const open = Math.max(0, wide * (1 - Math.max(shut, 1.8 * joy)));
  if (open < 0.22) return curve(-0.1, 0.95);
  const h = 1.16 * r * open;
  const [ix, iy] = [x + 0.24 * r * look[0], y + 0.24 * r * look[1]];
  const ball = k.d`M${x - r} ${y}A${r} ${h} 0 0 1 ${x + r} ${y}A${r} ${h} 0 0 1 ${x - r} ${y}Z`;
  // The edge of the lid: its height at the middle of the eye, and how much it tips.
  const edge = y - h + 2 * h * lid;
  const tip = 0.6 * r * slant;
  // The lash bows over the open eye, and lies flat on a lid that has come down.
  const flat = Math.min(1, 4 * lid);
  const [end, bow] = [y - 0.25 * h, y - 1.25 * h];
  const lies = (from, side) => k.lerp(from, edge + side * tip, flat);
  const lash = k.d`M${x - r} ${lies(end, -1)}C${x - 0.8 * r} ${lies(bow, -0.8)} ${x + 0.8 * r} ${lies(bow, 0.8)} ${x + r} ${lies(end, 1)}`;
  return (
    k.path(ball, '#fffaf0') +
    k.clip(
      ball,
      k.oval(ix, iy, 0.74 * r, 0.84 * r, brown) +
        k.oval(ix + 0.18 * r, iy + 0.36 * r, 0.3 * r, 0.2 * r, '#8a4a2a', 0.8) +
        k.oval(ix - 0.24 * r, iy - 0.32 * r, 0.25 * r, 0.27 * r, '#ffffff') +
        (lid > 0.02
          ? k.path(
              k.d`M${x - 2 * r} ${edge - 2 * tip}L${x + 2 * r} ${edge + 2 * tip}V${y - 3 * r}H${x - 2 * r}Z`,
              skin
            )
          : '')
    ) +
    k.line(lash, brown, 0.24 * r)
  );
}

/** A thick line with its shade below and a paler ridge: arms and legs. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

// ---- chętnie bym: a puppy and a cake ----

/**
 * A puppy behind a pane of glass, around the middle of its face. `press` flattens its muzzle and its
 * paws on the pane, `love` turns its eyes into hearts, `ears` 0…1 lifts them, `drag` pulls its face up
 * while it slides down, `tongue` is where the tip of its tongue is and how far it is out, 0…1.
 */
function puppy(k, { press, love, ears, drag, look, tongue }) {
  const mirrored = (side, art) => k.at(0, 0, art, { sx: side });
  const ear = (side) =>
    mirrored(
      side,
      k.at(
        54,
        -48,
        k.solid('M-36 8C-32-34-8-80 19-82C39-82 46-34 26 26Z', 'coat', [6 * side, 4]) +
          k.path('M-15 2C-12-30 3-62 18-64C31-62 32-24 18 10Z', '#f7a08e'),
        { angle: 64 * (1 - ears), sy: 0.84 + 0.16 * ears }
      )
    );
  const pads = '#b0604a';
  const paw = (side, x, y) =>
    k.at(
      x,
      y,
      k.solid(
        'M-31 8C-35-18-21-35 0-35C21-35 35-18 31 8C28 31 16 37 0 37C-16 37-28 31-31 8Z',
        'coat',
        6
      ) +
        k.oval(0, 12, 15 + 2 * press, 12 + press, pads) +
        k.oval(-18, -8, 6.5 + press, 8.5 + press, pads) +
        k.oval(0, -18, 7 + press, 9 + press, pads) +
        k.oval(18, -8, 6.5 + press, 8.5 + press, pads) +
        k.line('M-6 8Q-2 5 3 6', '#ffffff', 3, 0.45 * press),
      { angle: side * 12 }
    );
  const up = -9 * drag;
  const w = 58 + 12 * press;
  const muzzle = k.d`M${-w} ${32 + up}C${-w - 2} ${8 + up} ${-0.5 * w} ${-7 + up} 0 ${-2 + up}C${0.5 * w} ${-7 + up} ${w + 2} ${8 + up} ${w} ${32 + up}C${w - 3} 58 34 67 0 61C-34 67 ${3 - w} 58 ${-w} ${32 + up}Z`;
  const flat = k.d`M${10 - w} ${30 + up}C${10 - w} ${14 + up}-26 ${8 + up}-22 ${20 + up}Q0 ${34 + up} 22 ${20 + up}C26 ${8 + up} ${w - 10} ${14 + up} ${w - 10} ${30 + up}C${w - 12} 50 30 56 14 46Q0 38-14 46C-30 56 ${12 - w} 50 ${10 - w} ${30 + up}Z`;
  const out = tongue[2];
  const [tx, ty] = [k.lerp(0, tongue[0], out), k.lerp(50, tongue[1], out)];
  const lick = k.d`M0 46Q${0.2 * tx} ${46 + 0.62 * (ty - 46)} ${tx} ${ty}`;
  // Its root is behind the upper lip, until it licks over its own nose.
  const lip = 37 - 340 * Math.min(1, Math.max(0, (62 - ty) / 18));
  const below = k.d`M-200 -300H-46V${lip}Q0 ${lip - 7} 46 ${lip}V-300H200V300H-200Z`;
  const thick = 0.5 + 0.5 * out;
  const wide = (1 + 0.1 * press + 0.1 * drag) * (1 - 0.5 * Math.max(0, love));
  // The hearts grow out of its pupils.
  const eyes = both(
    (side) =>
      (love < 0.8 ? eye(k, 39 * side, -20 - 3 * drag, 21, { look, wide }) : '') +
      (love > 0.05 ? k.heart(39 * side, -21, 26 * love, 'red') : '')
  );
  const brow = (side) =>
    k.d`M${side * 54} ${-52 - 6 * press}Q${side * 42} ${-63 - 6 * press} ${side * 28} ${-56 - 9 * press - 5 * drag}`;
  return (
    k.solid('M-60 40C-82 84-90 130-92 230H92C90 130 82 84 60 40Z', 'coat', 12) +
    k.path('M-34 60C-46 100-48 140-48 230H48C48 140 46 100 34 60Z', 'fluff') +
    k.solid('M-72 66C-40 92 40 92 72 66L77 84C44 112-44 112-77 84Z', 'blue', [4, 5]) +
    both(ear) +
    k.solid(
      'M0-80C44-82 78-64 86-26C94 10 88 46 58 64C36 76-36 76-58 64C-88 46-94 10-86-26C-78-64-44-82 0-80Z',
      'coat',
      10
    ) +
    k.path('M0-80C-12-60-15-34-24 14H24C15-34 12-60 0-80Z', 'fluff') +
    both((side) => k.oval(67 * side, 12, 13, 9.5, blush, 0.9)) +
    k.oval(4, 40, 128, 74, 'fog', press) +
    eyes +
    k.line(brow(-1) + brow(1), brown, 6.5) +
    k.solid(muzzle, 'fluff', 5) +
    k.path(flat, '#ffffff', 0.75 * press) +
    k.path('M-27 41Q0 33 27 41Q25 60 0 60Q-25 60-27 41Z', '#7a2418') +
    k.line(k.d`M0 ${18 + up}V35M0 35Q-16 47-35 37M0 35Q16 47 35 37`, brown, 4.8) +
    k.oval(0, 9 + up, 21 + 7 * press, 13.5 - press, brown) +
    k.oval(0, 8 + up, 13 * press, 6 * press, '#7d4a3e') +
    k.oval(-7, 3.5 + up, 7, 3, '#a9776a') +
    (out > 0.03
      ? k.clip(
          below,
          k.line(lick, '#e0605c', 47 * thick) +
            k.at(-1.5, -2, k.line(lick, '#ff8f8a', 41 * thick)) +
            k.line(lick, '#d9584f', 4, 0.55)
        )
      : '') +
    paw(-1, -112, 62 - 16 * press) +
    paw(1, 110, 74 - 22 * press)
  );
}

/** A strawberry cake on a stand, with the foot of the stand at 0 0. */
function strawberryCake(k) {
  const berry = (x, y, angle) =>
    k.at(
      x,
      y,
      k.solid('M0 20C-15 10-18-6-11-11C-6-14 6-14 11-11C18-6 15 10 0 20Z', 'red', 4) +
        k.line('M-6-1v.1M5-2v.1M-1 6v.1M8 5v.1M-9 5v.1', '#ffd98a', 2.6) +
        k.path(
          'M0-9C-8-7-13-10-14-16C-8-17-4-16-1-13C-1-18 2-21 6-22C8-18 6-15 4-13C8-15 12-14 15-11C11-7 5-7 0-9Z',
          'leaf'
        ),
      { angle }
    );
  const cream = (x) =>
    k.at(
      x,
      -127,
      k.solid(
        'M-13 5C-19 1-15-8-7-9C-9-15-2-18 3-20C5-14 4-12 6-9C14-8 19 0 13 5Q0 9-13 5Z',
        'paper',
        3
      )
    );
  const icing =
    'M-66-122C-66-136-34-142 0-142C34-142 66-136 66-122V-96C66-86 54-86 53-96C52-104 42-104 41-94C40-76 26-76 25-94C24-102 14-102 13-94C12-84 0-84-1-94C-2-102-12-102-13-92C-14-68-30-68-31-92C-32-102-42-102-43-94C-44-82-66-80-66-96Z';
  return (
    k.shadow(4, 0, 50) +
    k.solid('M-34 0C-34-8-10-8-8-24H8C10-8 34-8 34 0Z', 'steel', 5) +
    k.solid('M-90-46C-88-32-40-22 0-22C40-22 88-32 90-46Z', 'steel', 6) +
    k.oval(0, -46, 90, 12, '#f3f7f8') +
    k.oval(3, -43, 74, 9, '#8d99ab', 0.35) +
    k.solid('M-66-118V-48C-66-35 66-35 66-48V-118Z', '#fbd488', 10) +
    k.line('M-62-72C-40-62 40-62 62-72', '#d9506a', 10) +
    k.line('M-62-72C-40-62 40-62 62-72', '#fff8ea', 3.5) +
    k.solid(icing, 'pink', 6) +
    k.oval(0, -124, 62, 14, '#ffd9dc') +
    cream(-40) +
    cream(42) +
    cream(2) +
    berry(-20, -140, -10) +
    berry(23, -141, 12) +
    k.line('M-55-113V-101', '#ffffff', 6, 0.85)
  );
}

// ---- niestety: a panda and its ice cream ----

/**
 * A panda cub that sits at 0 0 and holds up its left paw. `tilt` turns its head, `joy` closes its
 * eyes, `gasp` opens its mouth, `sad` pulls everything down, `lick` puts out its tongue.
 */
function panda(k, t, { tilt = 0, joy = 0, gasp = 0, sad = 0, lick = 0, look = [0, 0] }) {
  const sole = (side) =>
    k.at(
      side * 58,
      -24,
      k.solid(k.pill(0, 0, 54, 50, 25), 'soot', 5) +
        k.oval(0, 5, 14, 11, '#e59a8c') +
        k.oval(-14, -9, 5.5, 6, '#e59a8c') +
        k.oval(0, -14, 5.5, 6, '#e59a8c') +
        k.oval(14, -9, 5.5, 6, '#e59a8c'),
      { angle: 12 * side }
    );
  const patch = (side) =>
    k.at(
      33 * side,
      2 + 3 * sad,
      k.solid(
        'M0-25C15-25 21-8 20 6C19 20 10 27 0 27C-10 27-19 20-20 6C-21-8-15-25 0-25Z',
        'soot',
        4
      ),
      {
        angle: -side * (22 + 8 * sad),
      }
    );
  const brow = (side) =>
    k.d`M${side * 48} ${-37 + 7 * sad - 5 * gasp}Q${side * 36} ${-46 - 5 * gasp} ${side * 22} ${-38 - 7 * sad - 5 * gasp}`;
  const wet = (side) => (sad > 0.4 ? k.oval(30 * side + 1, 12, 8, 3.6, '#bfe4ff', 0.95 * sad) : '');
  const quiver = sad * 1.2 * k.swing(t, 24);
  const mouth =
    joy > 0.5
      ? k.path('M-16 33Q0 38 16 33Q14 54 0 54Q-14 54-16 33Z', '#7a2418') +
        k.path(k.d`M-9 44Q0 38 9 44Q8 52 0 52Q-8 52-9 44Z`, blush)
      : gasp > 0.5
        ? k.oval(0, 43, 9, 11, '#7a2418')
        : k.line(
            k.d`M-13 ${40 + 6 * sad + quiver}Q0 ${46 - 14 * sad} 13 ${40 + 6 * sad - quiver}`,
            brown,
            5
          );
  const licking = k.d`M8 43Q${8 + 22 * lick} 50 ${8 + 58 * lick} ${43 - 22 * lick}`;
  const tongue =
    lick > 0.05
      ? k.line(licking, '#d9584f', 17) + k.at(-0.5, -1.5, k.line(licking, '#ff8a80', 13))
      : '';
  const head =
    both(
      (side) =>
        k.solid(k.disc(57 * side, -52, 25), 'soot', 5) + k.oval(56 * side, -50, 12, 12, '#6b5d74')
    ) +
    k.solid(
      'M0-68C46-68 80-42 81-2C82 38 48 64 0 64C-48 64-82 38-81-2C-80-42-46-68 0-68Z',
      'snow',
      9
    ) +
    both(patch) +
    both((side) => eye(k, 30 * side, 0, 14, { look, joy, wide: 1 + 0.18 * gasp, ink: '#fff1d8' })) +
    both(wet) +
    k.line(brow(-1) + brow(1), brown, 6) +
    both((side) => k.oval(57 * side, 27, 13, 9, blush, 0.9)) +
    k.solid('M-12 19C-12 12 12 12 12 19C12 26 4 31 0 31C-4 31-12 26-12 19Z', 'soot', 2.5) +
    k.oval(-4, 18, 4, 2, '#ffffff', 0.7) +
    tongue +
    mouth;
  return (
    k.solid(
      'M0-122C52-122 76-80 72-34C70-8 48 0 0 0C-48 0-70-8-72-34C-76-80-52-122 0-122Z',
      'snow',
      9
    ) +
    k.path('M-66-64C-60-104-36-122 0-122C36-122 60-104 66-64C36-84-36-84-66-64Z', 'soot') +
    both(sole) +
    limb(
      k,
      k.d`M-50-88C${-78 - 4 * sad}-72 ${-82 + 6 * sad}-46 ${-60 + 4 * sad} ${-34}`,
      'soot',
      '#1f1c29',
      30
    ) +
    k.at(0, -156 + 5 * sad, head, { angle: tilt })
  );
}
/** Its left arm, in front of the cone. */
const pandaArm = (k, [x, y]) =>
  limb(k, k.d`M52-90C74-66 ${x - 18} ${y + 34} ${x} ${y}`, 'soot', '#1f1c29', 30);

/** A cone with the middle of its rim at 0 0. */
function cone(k) {
  const way = 'M-25-2H25C28-2 29 2 27 6L6 60Q0 70-6 60L-27 6C-29 2-28-2-25-2Z';
  return (
    k.solid(way, 'waffle', 6) +
    k.clip(
      way,
      k.line(
        'M-30 14L14 66M-22-6L30 50M2-8L34 26M30 14L-14 66M22-6L-30 50M-2-8L-34 26',
        '#b8702c',
        3.4,
        0.7
      )
    ) +
    k.solid(k.pill(0, 0, 60, 13, 6), 'waffle', 3)
  );
}
/** A scoop of ice cream around 0 0. */
const scoop = (k, tone) =>
  k.solid(
    'M-33 6C-36-42 36-42 33 6C33 16 23 17 19 10C14 20 4 20 0 12C-5 21-15 19-19 10C-24 17-33 16-33 6Z',
    tone,
    7
  ) + k.line('M-21-8Q-19-21-7-25', '#ffffff', 6, 0.75);
const cherry = (k) =>
  k.line('M1-10Q3-24 14-28', '#5c8a3a', 4) +
  k.solid(k.disc(0, 0, 12), 'red', 4) +
  k.oval(-4, -4, 3.6, 3, '#ffffff', 0.85);

/** What is left of three scoops on the ground, around 0 0. */
const puddle = (k) =>
  k.path(
    'M-104 4C-112-4-92-9-78-9C-74-16-52-14-40-16C-24-24 10-20 22-18C34-26 62-20 68-13C84-16 108-10 98-2C112 4 92 12 74 10C62 20 34 13 20 17C2 25-22 14-36 16C-54 22-70 12-80 13C-94 14-106 10-104 4Z',
    '#ffeab4'
  ) +
  k.path(
    'M-96 4C-100-4-76-6-62-5C-50-12-28-10-24-4C-18 4-34 10-48 9C-62 14-92 12-96 4Z',
    '#a8683f'
  ) +
  k.path('M-14 2C-8-8 24-10 40-4C52 0 48 10 32 11C16 16-16 12-14 2Z', '#ff9fae') +
  k.oval(-122, 9, 8, 4, '#a8683f') +
  k.oval(-60, 25, 9, 4, '#ffeab4') +
  k.oval(52, 26, 7, 3.4, '#ff9fae') +
  k.oval(116, 14, 7, 3.6, '#ffeab4');

// From the bottom of the tower to its top: the colour, where it falls, how it lies there, and when
// it leaves the tower.
const scoops = [
  { tone: 'choco', x: 308, y: 301, turn: -20, off: 0.31 },
  { tone: 'vanilla', x: 398, y: 303, turn: 24, off: 0.295 },
  { tone: 'pink', x: 351, y: 285, turn: 374, off: 0.28 },
];

// ---- innym razem: a hare on its sledge and a bear that sleeps until summer ----

/**
 * A hare that sits on its sledge and looks to the right. The runners stand at 0 0. `ears` 0…1 lifts its
 * ears, `joy` opens its mouth, `sad` pulls it down, `wave` lifts its paw, `wind` lets its scarf fly.
 */
function sledger(k, t, { ears, joy, sad, wave, wind, look }) {
  const [fur, dark] = ['#e2b181', '#a8693f'];
  const ear = (side) => {
    const [rx, ry] = [9 + 15 * side, -149];
    // Up, or bent over in the middle.
    const [up, low] = [
      [rx + 5 * side - 3, ry - 34, rx + 12 * side - 9, ry - 62],
      [rx + 30 * side, ry - 36, rx + 44 * side, ry + 22],
    ];
    const [cx, cy, tx, ty] = up.map((v, i) => k.lerp(low[i], v, ears));
    return (
      limb(k, k.d`M${rx} ${ry}Q${cx} ${cy} ${tx} ${ty}`, fur, dark, 23) +
      k.line(
        k.d`M${k.lerp(rx, cx, 0.5)} ${k.lerp(ry, cy, 0.55)}Q${cx} ${cy} ${k.lerp(cx, tx, 0.8)} ${k.lerp(cy, ty, 0.8)}`,
        '#ffb3ad',
        9
      )
    );
  };
  const [far, high, flies] = [8 * wind, 18 * wind, 5 * k.swing(t, 9) * wind];
  const scarf =
    k.solid(
      k.d`M-10-98C-30-104 ${-46 - far} ${-90 - 0.8 * high + flies} ${-66 - far} ${-82 - high - flies}L${-62 - far} ${-64 - high - flies}C${-44 - far} ${-70 - 0.6 * high + flies}-28-84-10-82Z`,
      'teal',
      4
    ) +
    k.line(
      k.d`M${-52 - far} ${-86 - 0.9 * high}L${-49 - far} ${-70 - 0.8 * high}M${-36 - 0.6 * far} ${-92 - 0.5 * high}L${-32 - 0.6 * far} ${-77 - 0.5 * high}`,
      '#fff6dc',
      5
    );
  const mouth =
    joy > 0.5
      ? k.path('M4-108Q16-104 27-109Q26-91 16-91Q6-91 4-108Z', '#7a2418') +
        k.path('M10-106.6H21V-101.5Q15.5-99.5 10-101.5Z', '#ffffff')
      : k.line(k.d`M8 ${-101 + 2 * sad}Q16 ${-98 - 7 * sad} 24 ${-102 + 2 * sad}`, brown, 4);
  const brow = (x, side) =>
    k.d`M${x - 7} ${-140 - side * 3 * sad - 3 * joy}Q${x} ${-144 - 3 * joy} ${x + 7} ${-140 + side * 3 * sad - 3 * joy}`;
  const head =
    both(ear) +
    k.solid(
      'M8-155C38-156 53-138 52-116C51-94 34-82 9-82C-16-82-33-94-34-116C-35-138-20-156 8-155Z',
      'hare',
      6
    ) +
    k.path(
      'M15-122C32-124 44-114 42-101C40-90 28-84 14-84C0-84-12-90-13-101C-14-114-2-122 15-122Z',
      '#fff1dc'
    ) +
    both((side) => k.oval(13 + 30 * side, -106, 8, 6, blush, 0.9)) +
    both((side) => eye(k, 12 + 17 * side, -124, 9, { look })) +
    k.line(brow(-6, -1) + brow(30, 1), brown, 4) +
    k.solid('M9-116C9-121 23-121 23-116C23-111 19-109 16-109C13-109 9-111 9-116Z', 'coral', 2) +
    mouth;
  const paw = [k.lerp(50, 60, wave), k.lerp(-62, -108, wave) + 7 * wave * k.swing(t, 14)];
  const runner = 'M-66-4H46C66-4 74-20 66-34C62-41 53-40 51-33';
  return (
    k.line('M-44-6V-24M26-6V-24', '#8f2c32', 8) +
    k.line(runner, '#8f2c32', 9.4) +
    k.at(-1, -1.6, k.line(runner, 'red', 6.4)) +
    k.solid(k.disc(-41, -44, 14), 'paper', 4) +
    k.solid(k.pill(-9, -29, 116, 15, 7), 'wood', 4) +
    k.line('M-58-32H8', '#fff6dc', 3.4, 0.5) +
    k.solid('M-34-36C-42-70-22-98 6-98C34-98 44-70 36-36Q0-30-34-36Z', 'hare', 6) +
    k.path('M4-38C-6-52-2-82 14-84C32-82 38-58 30-38Z', '#fff1dc', 0.9) +
    limb(k, 'M8-46C22-56 34-46 42-44', fur, dark, 20) +
    k.at(52, -52, k.solid(k.pill(0, 0, 19, 42, 9.5), 'hare', 4), { angle: 14 }) +
    scarf +
    k.solid(
      'M-28-92C-14-78 32-78 46-94C52-90 52-78 46-74C28-62-10-62-28-72C-34-76-34-88-28-92Z',
      'teal',
      4
    ) +
    k.line('M-12-82L-15-69M8-79L8-65M28-82L32-69', '#fff6dc', 5) +
    head +
    limb(
      k,
      k.d`M26-70Q${k.lerp(38, 56, wave)} ${k.lerp(-56, -74, wave)} ${paw[0]} ${paw[1]}`,
      fur,
      dark,
      15
    )
  );
}

/**
 * The bear in bed, around the middle between its eyes. `lid` 0…1 lowers its lids, `shut` closes them,
 * `breath` -1…1 lets it breathe, `lift` raises one brow.
 */
function sleepyBear(k, { lid, shut, breath, lift, look }) {
  const ear = (side) =>
    k.solid(k.disc(70 * side, -46, 26), 'bear', 6) + k.oval(69 * side, -43, 13, 13, '#e2ab84');
  // The cap has a long tail that falls over its ear.
  const cap =
    'M-54-52C-58-96-22-126 24-122C76-118 110-84 116-24C102-36 90-42 76-34C40-62-18-68-54-52Z';
  const brow = (side) => {
    const up = side < 0 ? lift : 0;
    return k.d`M${side * 49} ${-27 - 8 * up}Q${side * 36} ${-37 - 11 * up} ${side * 22} ${-30 - 6 * up}`;
  };
  return (
    both(ear) +
    k.solid(
      'M0-72C54-74 92-44 94 4C96 46 58 70 0 70C-58 70-96 46-94 4C-92-44-54-74 0-72Z',
      'bear',
      11
    ) +
    both((side) => k.oval(64 * side, 25, 15, 10.5, blush, 0.9)) +
    both((side) => eye(k, 35 * side, -5, 15.5, { look, lid, shut, skin: '#bd8353' })) +
    k.line(brow(-1) + brow(1), brown, 6.5) +
    k.solid(
      'M0 2C32-2 52 14 50 36C48 57 26 64 0 64C-26 64-48 57-50 36C-52 14-32-2 0 2Z',
      'muzzle',
      6
    ) +
    k.path('M-19 12C-20 0 20 0 19 12C18 22 6 28 0 28C-6 28-18 22-19 12Z', brown) +
    k.oval(-7, 9, 6, 3, '#ffffff', 0.55) +
    k.line(
      k.d`M0 27V36M-16 ${38 - 1.5 * breath}Q-8 ${47 + breath} 0 37Q8 ${47 + breath} 16 ${38 - 1.5 * breath}`,
      brown,
      5
    ) +
    k.solid(cap, 'red', 9) +
    k.clip(cap, k.line('M-60-78C-30-100 40-98 84-26M-34-112C10-128 76-104 104-24', '#fff1dc', 9)) +
    k.line('M-60-50C-26-70 40-68 80-34', '#f0cf9e', 21) +
    k.at(-1.5, -2.5, k.line('M-60-50C-26-70 40-68 80-34', '#fff8ea', 16)) +
    k.at(115, -14, k.solid(k.scallop(0, 0, 14, 8), 'paper', 4), { angle: 4 * breath })
  );
}

/** A flake of snow around 0 0, the sign for the winter. */
const flake = (k, r, tone) => {
  const arm = `M0 ${-r}V${r}M${-0.34 * r} ${-0.86 * r}L0 ${-0.52 * r}L${0.34 * r} ${-0.86 * r}M${-0.34 * r} ${0.86 * r}L0 ${0.52 * r}L${0.34 * r} ${0.86 * r}`;
  return [0, 60, 120].map((angle) => k.at(0, 0, k.line(arm, tone, 0.24 * r), { angle })).join('');
};

/**
 * What the bear has to say: not in the snow, in the sun. A clock that somebody turns on. The middle of
 * the board is at 0 0. `grow` 0…1 draws the arrow, `sun` lets the sun rise.
 */
function anotherTime(k, t, { time, grow, sun }) {
  const [cy, r] = [-9, 47];
  const p = (turn) => [r * Math.sin(2 * Math.PI * turn), cy - r * Math.cos(2 * Math.PI * turn)];
  const [from, to] = [-0.35, k.lerp(-0.33, 0.33, grow)];
  const [[ax, ay], [bx, by]] = [p(from), p(to)];
  const head = k.soft(
    [
      [-4, -15],
      [19, 0],
      [-4, 15],
    ],
    4
  );
  return (
    k.solid(k.pill(0, 118, 17, 124, 7), 'wood', 4) +
    k.at(5, 8, k.path(k.pill(0, 0, 138, 148, 28), '#4a1533', 0.14)) +
    k.solid(k.pill(0, 0, 138, 148, 28), 'wood', 6) +
    k.inset(k.pill(0, 0, 118, 128, 19), 'paper', 4) +
    k.clock(0, cy, 34, { time, tone: 'teal' }) +
    (grow > 0.01
      ? k.line(
          k.d`M${ax} ${ay}A${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${bx} ${by}`,
          'coral',
          10
        ) +
        k.at(bx, by, k.path(head, k.colors.coral), {
          angle: 360 * to,
          scale: Math.min(1, 6 * grow),
        })
      : '') +
    k.at(-37, 45, flake(k, 13, '#5b9fdb')) +
    k.at(36, 45, k.sun(0, 0, 9, t), { scale: Math.max(0, sun) }) +
    // It has been standing in the snow for a while.
    k.solid(
      'M-58-68C-64-82-44-90-34-85C-26-95-4-94 2-86C14-92 32-88 33-79C42-78 44-68 34-67C28-60 18-62 14-67C4-60-10-61-16-67C-26-60-38-62-42-67C-48-62-56-62-58-68Z',
      'snow',
      [2, 4],
      '#8f95d6'
    )
  );
}

// ---- plany: what the mice are up to tonight ----

/**
 * A mouse with its feet at 0 0, 145 px tall. `left` and `right` are where its paws are, `turn` -1…1
 * turns its face, `down` lets its ears hang. Gives back the mouse and its arms, because what it holds
 * lies between the two.
 */
function mouse(k, t, options = {}) {
  const { left = [-34, -34], right = [34, -34], turn = 0, down = 0, lean = 0 } = options;
  const { look = [0, 0], joy = 0, shut = 0, gasp = 0, worry = 0, tail = 1 } = options;
  const f = 9 * turn;
  const ear = (side) =>
    k.at(
      32 * side - 0.4 * f,
      -119,
      k.solid(k.disc(0, -4, 25), 'fur', 5) + k.oval(0.5 * f, -2, 16, 17, '#ffb3ad'),
      { angle: side * (6 + 46 * down), sy: 1 - 0.16 * down }
    );
  const brow = (side) =>
    k.d`M${f + 24 * side} ${-111 + 3 * worry - 3 * gasp}Q${f + 16 * side} ${-116 - 3 * gasp} ${f + 8 * side} ${-112 - 4 * worry - 3 * gasp}`;
  const mouth =
    joy > 0.5
      ? k.path(
          k.d`M${1.4 * f - 11} -74Q${1.4 * f} -70 ${1.4 * f + 11} -74Q${1.4 * f + 9} -59 ${1.4 * f} -59Q${1.4 * f - 9} -59 ${1.4 * f - 11} -74Z`,
          '#7a2418'
        ) +
        k.path(
          k.d`M${1.4 * f - 5} -64Q${1.4 * f} -68 ${1.4 * f + 6} -64Q${1.4 * f + 4} -60 ${1.4 * f} -60Q${1.4 * f - 4} -60 ${1.4 * f - 5} -64Z`,
          blush
        )
      : gasp > 0.5
        ? k.oval(1.4 * f, -68, 5, 6.5, '#7a2418')
        : k.line(
            k.d`M${1.4 * f - 8} ${-72 + 4 * worry}Q${1.4 * f} ${-66 - 8 * worry} ${1.4 * f + 8} ${-72 + 4 * worry}`,
            brown,
            3.4
          );
  const head =
    both(ear) +
    k.solid(
      'M0-128C30-128 44-108 43-91C41-70 22-58 0-58C-22-58-41-70-43-91C-44-108-30-128 0-128Z',
      'fur',
      6
    ) +
    k.oval(1.2 * f, -74, 22, 14, '#f3f0ff') +
    both((side) => k.oval(0.8 * f + 30 * side, -79, 9, 7, '#ff8f86', 0.8)) +
    both((side) => eye(k, f + 16 * side, -93, 9.8, { look, joy, shut, wide: 1 + 0.15 * gasp })) +
    k.line(brow(-1) + brow(1), brown, 3.6) +
    k.oval(1.7 * f, -82, 6.6, 5, '#ff7f8a') +
    k.oval(1.7 * f - 2, -83.6, 2, 1.3, '#ffffff', 0.8) +
    mouth;
  const arm = (side, [x, y]) => {
    const from = [21 * side, -52];
    const elbow = [(from[0] + x) / 2 + 9 * side, (from[1] + y) / 2 + 12];
    return (
      limb(
        k,
        k.d`M${from[0]} ${from[1]}Q${elbow[0]} ${elbow[1]} ${x} ${y}`,
        '#9aa9d8',
        '#6b7aac',
        14
      ) + k.solid(k.disc(x, y, 8.6), '#ffc9bd', 2.4)
    );
  };
  return [
    (tail
      ? k.line(
          k.d`M12-12C50-2 65-18 ${58 + 4 * k.swing(t, 2)} ${-40 + 3 * k.swing(t, 2, 0.25)}`,
          '#ffa9a4',
          6
        )
      : '') +
      both((side) => k.solid(k.pill(16 * side, -5, 28, 12, 6), '#ffc9bd', 3)) +
      k.at(
        0,
        0,
        k.solid('M0-68C24-68 33-40 31-24C29-2-29-2-31-24C-33-40-24-68 0-68Z', 'fur', 5) +
          k.oval(0.5 * f, -28, 18, 18, '#f3f0ff', 0.92) +
          head,
        { angle: lean }
      ),
    k.at(0, 0, arm(-1, left) + arm(1, right), { angle: lean }),
  ];
}
const fur = (k) => k.gradient('fur', ['#b6c2e8', '#8b9ac9', '#6572a3']);

/** A piece of cheese, 90 px wide, around 0 0. */
function cheese(k) {
  const side = 'M-46-6H46V26C46 31 43 33 38 33H-38C-43 33-46 31-46 26Z';
  const holes = [
    [-22, 12, 9, 8],
    [8, 24, 7, 6],
    [24, 6, 8, 7],
    [-40, 32, 8, 8],
  ];
  return (
    k.solid('M-46-4C-44-20 14-42 40-40C46-38 46-20 46-4Z', '#ffe08a', 4) +
    k.solid(side, 'gold', 6) +
    k.clip(side, holes.map((hole) => k.oval(...hole, '#d9982f', 0.75)).join('')) +
    k.line('M-40-1H-8', '#fff6dc', 4, 0.7)
  );
}

/** The face of a sleeping cat around 0 0. */
function sleepingCat(k) {
  const ear = (side) =>
    k.path(
      k.soft(
        [
          [side * 14, -34],
          [side * 48, -62],
          [side * 52, -14],
        ],
        8
      ),
      'orange'
    );
  return (
    both(ear) +
    k.path(
      'M0-42C36-42 58-22 58 4C58 30 32 42 0 42C-32 42-58 30-58 4C-58-22-36-42 0-42Z',
      'orange'
    ) +
    k.line('M-10-40V-26M0-42V-24M10-40V-26', '#b4551c', 5) +
    k.line('M-34 0Q-24 9-14 0M34 0Q24 9 14 0', brown, 5) +
    k.path('M-7 10H7L0 17Z', '#a8432f') +
    k.line('M0 17Q-8 26-15 19M0 17Q8 26 15 19', brown, 4) +
    k.line('M-42 14L-66 10M-42 22L-64 26M42 14L66 10M42 22L64 26', '#c9722c', 3)
  );
}

/** The hole where they live, with somebody in it. Its doorstep is at 0 0. */
const home = (k) =>
  k.path('M-23 0V-30A23 23 0 0 1 23-30V0Z', '#4a2436') +
  k.path(k.disc(-10, -25, 7) + k.disc(10, -25, 7) + 'M-13 0V-10A13 13 0 0 1 13-10V0Z', '#9aa9d8') +
  k.line('M-5-10v.1M5-10v.1', brown, 4);

// The way of tonight on the paper, from the hole over the cat to the cheese: two curves in a row.
const way = [
  [-112, 36],
  [-128, -36],
  [-74, -84],
  [-4, -82],
  [66, -80],
  [100, -56],
  [101, -12],
];
const along = ([a, b, c, d], u) =>
  [0, 1].map(
    (i) =>
      (1 - u) ** 3 * a[i] + 3 * (1 - u) ** 2 * u * b[i] + 3 * (1 - u) * u * u * c[i] + u ** 3 * d[i]
  );
const bendAt = (u) => (u < 0.5 ? along(way.slice(0, 4), 2 * u) : along(way.slice(3), 2 * u - 1));
// How far it is to each of eighty points. With this all dashes are equally long.
const miles = [0];
for (let i = 1; i <= 80; i++) {
  const [[ax, ay], [bx, by]] = [bendAt((i - 1) / 80), bendAt(i / 80)];
  miles.push(miles[i - 1] + Math.hypot(bx - ax, by - ay));
}
/** The place after a share, 0…1, of the whole way. */
const wayAt = (share) => {
  const far = share * miles[80];
  const i = Math.max(
    1,
    miles.findIndex((mile) => mile >= far)
  );
  return bendAt((i - 1 + (far - miles[i - 1]) / (miles[i] - miles[i - 1])) / 80);
};

// ---- dzięki, że: dinner, or rather not ----

/** A silver lid over a plate, its rim at 0 0. */
function lid(k) {
  const dome = 'M-98 0C-98-74-56-116 0-116C56-116 98-74 98 0Z';
  return (
    k.solid(k.disc(0, -128, 13), 'gold', 4) +
    k.solid('M-14-112Q0-124 14-112V-106H-14Z', 'gold', 3) +
    k.solid(dome, 'steel', 14) +
    k.line('M-74-34C-66-66-46-88-20-97', '#ffffff', 11, 0.9) +
    k.line('M-79-14V-16', '#ffffff', 10, 0.9) +
    k.solid(k.pill(0, -4, 214, 16, 8), 'steel', 4)
  );
}

/** The plate with everything that belongs to a dinner, except the dinner. Its middle is at 0 0. */
function plate(k) {
  const leaf = (x, y, angle, tone) =>
    k.at(
      x,
      y,
      k.solid(
        'M0 6C-10 10-20 4-20-6C-30-10-28-24-19-26C-22-38-8-46 0-40C8-46 22-38 19-26C28-24 30-10 20-6C20 4 10 10 0 6Z',
        tone,
        4
      ) + k.line('M0 4V-24M0-8L-9-17M0-12L9-20', '#eefbd0', 3, 0.7),
      { angle }
    );
  return (
    k.oval(4, 8, 116, 19, '#4a1533', 0.18) +
    k.path('M-114 0C-112 14-60 22 0 22C60 22 112 14 114 0Z', '#c3d3e8') +
    k.oval(0, 0, 114, 18, 'paper') +
    k.oval(0, 0, 98, 14, 'blue', 0.5) +
    k.oval(0, 0, 93, 13, 'paper') +
    leaf(-46, 0, -52, 'leaf') +
    leaf(46, 1, 50, 'leaf') +
    leaf(-24, 0, -24, '#8ccf7e') +
    leaf(26, 0, 26, '#8ccf7e')
  );
}
const tomato = (k) =>
  k.solid(k.disc(0, -13, 15), 'red', 5) +
  k.path('M0-24L-8-29L-3-24L-11-21L-2-22L0-16L3-22L11-21L4-24L9-29Z', 'leaf') +
  k.oval(-6, -17, 4, 3, '#ffffff', 0.8);

/** A daisy on its stem. The end of the stem is at 0 0. */
function flower(k) {
  const petals = Array.from({ length: 9 }, (_, i) =>
    k.at(0, -58, k.solid('M0-8C-11-14-10-30 0-31C10-30 11-14 0-8Z', 'coral', 3), { angle: 40 * i })
  );
  return (
    k.line('M0 0Q4-28 0-54', '#3f8f5e', 7) +
    k.path('M1-18C10-34 24-32 28-28C22-16 12-12 1-18Z', 'leaf') +
    petals.join('') +
    k.solid(k.disc(0, -58, 11), 'gold', 3)
  );
}

// ---- ominie mnie: the party outside ----

/** A paper hat for a party. The middle of its brim is at 0 0, it is `h` high. */
const partyHat = (k, h, tone) =>
  k.at(
    0,
    0,
    k.solid('M-34 0Q0 14 34 0L5-92Q0-100-5-92Z', tone, 7) +
      k.line('M-27-9Q0 3 27-9M-17-37Q0-28 17-37M-8-64Q0-59 8-64', '#fff6dc', 8, 0.9) +
      k.path(k.scallop(0, -98, 15, 8), 'gold'),
    { scale: h / 110 }
  );

/**
 * What keeps somebody warm who has a cold: a plaid from the neck to the shins, held together by a paw.
 * The middle of its collar is at 0 0. `sunk` 0…1 lets him sink into it.
 */
function plaid(k, sunk) {
  const body = 'M-60 4C-86 18-96 52-94 86C-58 100 58 100 94 86C96 52 86 18 60 4C30 20-30 20-60 4Z';
  const collar =
    'M-72-8C-64-24-34-16 0-10C34-16 64-24 72-8C82 8 64 24 42 26C20 32-20 32-42 26C-64 24-82 8-72-8Z';
  const checks =
    'M-60-20C-72 30-68 70-66 110M-22-20C-26 30-24 70-24 110M22-20C26 30 24 70 24 110M60-20C72 30 68 70 66 110M-110 38C-50 56 50 56 110 38M-110 72C-50 90 50 90 110 72';
  const woven = (way) =>
    k.clip(way, k.line(checks, '#b9dcfb', 13, 0.42) + k.line(checks, '#fff6dc', 3.4, 0.85));
  return (
    k.solid(body, 'blue', 10) +
    woven(body) +
    // Its edge crosses over in front.
    k.line('M14 18C30 40 24 70 40 95', '#28508f', 5, 0.6) +
    k.at(
      0,
      -5 * sunk,
      k.at(1, 5, k.path(collar, '#28508f', 0.45)) + k.solid(collar, 'blue', 6) + woven(collar)
    ) +
    k.at(17, 30, k.solid(k.pill(0, 0, 36, 29, 14), '#8d4a28', 4), { angle: -14 }) +
    k.line('M10 24L14 33M20 21L24 31', '#5d2d18', 3, 0.7)
  );
}

/** A tub with hot water and two feet in it. The middle of its rim is at 0 0. */
function footBath(k) {
  const leg = (x) => limb(k, k.d`M${x} -26V4`, '#a45a33', '#6b3520', 27);
  return (
    k.oval(0, 0, 80, 14, k.ink('gold')) +
    k.oval(0, 2, 72, 11, '#a9dcf5') +
    leg(-26) +
    leg(26) +
    k.path('M-72 3C-50 14 50 14 72 3L70 24H-70Z', '#a9dcf5', 0.9) +
    k.solid('M-81-3C-79 24-74 34-64 36H64C74 34 79 24 81-3C62 16-62 16-81-3Z', 'gold', 8) +
    k.line('M-80-2C-62 15 62 15 80-2', '#fff0bd', 7) +
    k.line('M-60 15V25', '#ffffff', 6, 0.6)
  );
}

/** A thermometer that sticks out of a mouth at 0 0, to the right. */
const thermometer = (k) =>
  k.solid(k.pill(38, 0, 82, 16, 8), 'paper', 3) +
  k.path(k.pill(41, 1, 60, 6, 3), '#ecd9cd') +
  k.path(k.pill(34, 1, 46, 6, 3), 'red') +
  k.line('M30-4.5v.6M42-4.5v.6M54-4.5v.6M66-4.5v.6', 'navy', 2.2, 0.6);

/** Everybody who comes along outside, as [how far behind the first, art around the feet]. */
function parade(k, t) {
  const hop = (shift) => -7 * Math.abs(k.swing(t, 9, shift));
  const guest = (tone, hat, shift, more = '', options = {}) => {
    const h = options.h ?? 88;
    return k.at(
      0,
      hop(shift),
      k.bird(0, 0, h, { tone, open: options.open ?? 0, wing: options.wing ?? 0 }) +
        k.at(-0.02 * h, -0.95 * h, partyHat(k, 0.52 * h, hat), { angle: -8 }) +
        more
    );
  };
  const horn =
    k.solid('M0-4L34-9C44-12 52-20 58-28C66-14 66 14 58 28C52 20 44 12 34 9L0 4Z', 'gold', 4) +
    k.path(k.pill(-2, 0, 8, 14, 3), 'gold');
  // It flies over x y on a string from the bird's beak. `bow` bends the string, away from the eye.
  const balloon = (x, y, tone, shift, bow) => {
    const over = x + 3 * k.swing(t, 4, shift);
    return (
      k.line(k.d`M26-50Q${bow} -102 ${over} ${y + 33}`, '#fff6dc', 3) +
      k.at(
        over,
        y,
        k.solid(
          'M0-32C22-32 29-14 26 2C23 18 9 30 0 30C-9 30-23 18-26 2C-29-14-22-32 0-32Z',
          tone,
          6
        ) +
          k.path('M-6 35L0 28L6 35Z', tone) +
          k.line('M-16-8Q-15-20-6-24', '#ffffff', 5, 0.75)
      )
    );
  };
  const candle = (x, i) =>
    k.line(k.d`M${x}-112V-128`, i % 2 ? 'sky' : 'paper', 6) +
    k.at(
      x,
      -136,
      k.path('M0-10C7-2 6 6 0 6C-6 6-7-2 0-10Z', '#ffd45e') + k.oval(0, 1, 2.4, 4, '#fff6dc'),
      {
        sy: 1 + 0.16 * k.swing(t, 26, 0.3 * i),
      }
    );
  const cake =
    k.path(k.pill(0, -46, 150, 10, 5), 'wood') +
    k.solid(k.pill(0, -66, 100, 36, 8), '#fbd488', 6) +
    k.solid(
      'M-52-82C-52-92 52-92 52-82V-70C52-60 40-60 38-70C36-60 24-60 22-70C18-54 6-54 3-70C0-62-12-62-14-70C-18-56-32-56-34-70C-38-62-52-62-52-72Z',
      'pink',
      4
    ) +
    k.solid(k.pill(0, -98, 62, 28, 7), 'paper', 5) +
    k.line('M-30-104H30', 'pink', 9) +
    [-18, 0, 18].map(candle).join('');
  return [
    [
      0,
      guest(
        'coral',
        'teal',
        0,
        k.at(34, -58, horn, { angle: -24, scale: 0.9 + 0.08 * Math.abs(k.swing(t, 9)) }),
        { open: 0.2 }
      ),
    ],
    [
      128,
      k.at(0, hop(0.2) * 0.6, cake) +
        k.at(56, 0, guest('leaf', 'coral', 0.2, '', { h: 74 })) +
        k.at(-58, 0, guest('gold', 'blue', 0.2, '', { h: 74 })),
    ],
    [
      260,
      guest(
        'sky',
        'red',
        0.35,
        balloon(-16, -156, 'gold', 0, 22) +
          balloon(27, -174, 'coral', 0.2, 30) +
          balloon(66, -150, 'leaf', 0.4, 46),
        { wing: 0.3 }
      ),
    ],
    [384, guest('plum', 'gold', 0.1, '', { h: 60 })],
  ];
}

// ---- wymówka: a goat and its homework ----

/** A page of an exercise book, w by h, around 0 0. */
const page = (k, w, h) =>
  k.path(k.pill(0, 0, w, h, 5), 'paper') +
  k.line(
    [0.2, 0.36, 0.52, 0.68, 0.84]
      .map((u) => k.d`M${-w / 2 + 4} ${h * (u - 0.5)}H${w / 2 - 4}`)
      .join(''),
    '#9cc6ee',
    2.4,
    0.9
  );
const scribble = (x, y, w) => {
  const steps = Math.round(w / 8);
  return (
    `M${x} ${y}` +
    Array.from({ length: steps }, (_, i) => `l4 ${i % 3 ? -7 : -10}l4 ${i % 3 ? 7 : 10}`).join('')
  );
};

/** The homework: an exercise book around 0 0, 108 by 132, with as many bites as `eaten` says. */
function homework(k, eaten) {
  const bites = [
    [-56, -46, 25],
    [-30, -68, 25],
    [6, -72, 24],
    [-58, -8, 23],
    [-24, -38, 25],
    // The rest goes later, with two big ones.
    [24, -40, 40],
    [52, -62, 34],
    [6, -4, 40],
    [48, -8, 38],
    [-40, 30, 42],
    [8, 40, 46],
    [50, 34, 44],
    [-30, 66, 40],
    [30, 72, 42],
  ];
  const gone = bites.map(([x, y, r], i) => {
    const u = Math.max(0, Math.min(1, eaten - i));
    return u ? k.disc(x, y, r * u) : '';
  });
  const book =
    k.solid(k.pill(4, 4, 112, 136, 9), 'blue', 5) +
    page(k, 104, 128) +
    k.line('M-36-60V60', '#f08a86', 2.6, 0.9) +
    k.line(
      scribble(-28, -25, 60) +
        scribble(-28, -4, 68) +
        scribble(-28, 17, 40) +
        scribble(-28, 38, 62),
      'navy',
      4
    );
  return gone.join('') ? k.cut(gone.join(''), book) : book;
}

/** A dog that is eating the homework, as somebody tells it. Around 0 0, 130 px wide. */
function guiltyDog(k) {
  const ear = (side) =>
    k.at(
      40 * side,
      -24,
      k.solid('M-12-14C6-22 22-8 24 16C25 38 14 52 4 46C-8 40-14 16-12-14Z', '#8a4a24', 4),
      { sx: side }
    );
  return (
    k.solid(
      'M0-52C32-54 50-34 50-6C50 26 30 42 0 42C-30 42-50 26-50-6C-50-34-32-54 0-52Z',
      '#dd9a55',
      6
    ) +
    k.path('M0-52C-8-34-8-20-12-6H12C8-20 8-34 0-52Z', '#fff1dc') +
    both(ear) +
    both(
      (side) => k.oval(20 * side, -14, 7, 9, brown) + k.oval(20 * side - 2, -17, 2.6, 3, '#ffffff')
    ) +
    k.line('M-30-31L-12-25M30-31L12-25', brown, 5) +
    k.at(
      4,
      32,
      k.cut(
        k.disc(-34, -22, 12) + k.disc(40, -20, 12),
        k.path(k.pill(3, 12, 92, 31, 6), '#b98a66', 0.5) +
          page(k, 92, 46) +
          k.line(scribble(-34, 4, 60), 'navy', 3.6)
      ),
      { angle: -6 }
    ) +
    k.solid(
      'M-32 14C-32-2-14-6 0-4C14-6 32-2 32 14C32 26 14 26 0 22C-14 26-32 26-32 14Z',
      '#fff1dc',
      3
    ) +
    k.path('M-14 22L-9 33L-4 23ZM14 22L9 33L4 23Z', '#ffffff') +
    k.oval(0, 1, 12, 8, brown) +
    k.oval(-4, -1.5, 3.4, 2, '#ffffff', 0.7)
  );
}

/**
 * A goat from the head to the desk, around the middle between its eyes. `bite` 0…1 brings its head to
 * the homework, `jaw` -1…1 moves its lower jaw, `full` fills its cheeks, `strip` 0…1 is how much paper
 * hangs out, `gasp` stops it.
 */
function goat(k, { bite, jaw, full, strip, look, lid, gasp, smile, droop }) {
  const horn = (side) => {
    const way = 'M10-46C8-84 30-116 66-116C74-116 76-108 70-104C48-94 40-72 40-40Z';
    const rings = 'M8-62Q28-70 46-54M12-80Q34-86 52-68M24-98Q42-100 58-82';
    return k.at(
      0,
      0,
      k.solid(way, 'horn', [4 * side, 4]) + k.clip(way, k.line(rings, '#9a6a3c', 4, 0.45)),
      { sx: side }
    );
  };
  const ear = (side) =>
    k.at(
      46 * side,
      -18,
      k.solid('M-6-12C18-26 52-18 66 2C50 16 14 18-6 8Z', 'wool', 4) +
        k.path('M6-6C22-14 42-8 54 2C40 9 18 10 6 4Z', '#f7b3a4'),
      // While it tells its story, one ear hangs down and the other one stands up.
      { angle: side * 8 - (side < 0 ? 26 : 40) * droop, sx: side }
    );
  const j = 8 * jaw;
  const paper = strip
    ? k.at(
        -13 + j,
        71,
        k.clip(
          'M-30-6H30V80L20 72L12 82L3 73L-6 83L-14 74L-24 82L-30 74Z',
          k.at(
            0,
            34 - 74 * (1 - strip),
            page(k, 46, 84) + k.line(scribble(-18, 6, 34) + scribble(-18, 24, 26), 'navy', 3.4)
          )
        ),
        { angle: 9 - 5 * jaw }
      )
    : '';
  const pullover =
    k.solid(
      'M-40 96C-86 104-108 140-112 190H112C108 140 86 104 40 96C20 112-20 112-40 96Z',
      'pine',
      12
    ) + k.solid('M-44 92C-30 122 30 122 44 92L52 104C36 140-36 140-52 104Z', 'paper', 4);
  const head =
    both(horn) +
    both(ear) +
    k.solid(
      'M0-60C38-60 58-38 56-8C55 14 48 28 45 46C42 74 24 88 0 88C-24 88-42 74-45 46C-48 28-55 14-56-8C-58-38-38-60 0-60Z',
      'wool',
      9
    ) +
    k.solid(
      k.d`M${-17 + j} 82C${-16 + j} 104 ${-8 + j} 122 ${4 + 1.4 * j} 132C${8 + j} 118 ${16 + j} 104 ${18 + j} 82Z`,
      'wool',
      4
    ) +
    k.solid(
      'M-26-50C-30-70-12-78-2-70C6-80 26-72 24-54C16-44 8-46 4-36C-4-48-18-40-26-50Z',
      'wool',
      4
    ) +
    (full > 0.05
      ? both((side) => k.solid(k.disc(33 * side + j, 60, 15 + 8 * full), 'snout', 3))
      : '') +
    k.solid(
      k.d`M${-36 + 0.7 * j} 62C${-36 + 0.7 * j} 40-20 34 0 34C20 34 ${36 + 0.7 * j} 40 ${36 + 0.7 * j} 62C${36 + j} 82 18 90 ${j} 90C-18 90 ${-36 + j} 82 ${-36 + 0.7 * j} 62Z`,
      'snout',
      5
    ) +
    paper +
    (gasp > 0.5
      ? k.oval(j + 20 * strip, 71, 8, 7, '#7a2418')
      : k.line(
          k.d`M${-19 + 1.2 * j} ${70 - 5 * smile}Q${j} ${74 + 7 * smile} ${19 + 1.2 * j} ${70 - 5 * smile}`,
          brown,
          5
        )) +
    k.line('M-13 50Q-9 45-5 50M13 50Q9 45 5 50', '#b0604a', 4.5) +
    both((side) => k.oval(42 * side, 28, 11, 8, blush, 0.85)) +
    both((side) =>
      eye(k, 27 * side, -6, 16, { look, lid, skin: '#f5e8d8', wide: 1 + 0.2 * gasp })
    ) +
    both((side) =>
      k.line(
        k.d`M${14 * side} ${-32 - 6 * gasp}Q${27 * side} ${-39 - 6 * gasp} ${41 * side} ${-31 - 3 * gasp}`,
        brown,
        5.5
      )
    );
  return pullover + k.at(38 * bite, 10 * bite, head, { angle: 13 * bite });
}

// ---- odmawiać: a hippo cub and broccoli ----

/**
 * A hippo cub around the middle of its head. `turn` -1…1 turns its face, `shut` closes its eyes,
 * `cross` draws its brows together, `tight` presses its lips.
 */
function hippo(k, { turn, look, shut, cross, tight }) {
  const f = 17 * turn;
  const ear = (side) =>
    k.at(
      54 * side - 0.3 * f,
      -66,
      k.solid('M-15 12C-20-10-8-24 4-24C18-24 22-6 13 12Z', 'hide', [4 * side, 3]) +
        k.oval(2, -5, 8, 10, '#f5b7c4'),
      { angle: 24 * side, sx: side }
    );
  const mx = 1.55 * f;
  const muzzle = k.d`M${mx} -14C${mx + 34} -26 ${mx + 84} -16 ${mx + 88} 26C${mx + 90} 64 ${mx + 48} 78 ${mx} 76C${mx - 48} 78 ${mx - 90} 64 ${mx - 88} 26C${mx - 84} -16 ${mx - 34} -26 ${mx} -14Z`;
  const nostril = (side) =>
    k.at(
      mx + 30 * side,
      4,
      k.oval(0, 0, 8, 11, '#5b3a62') + k.oval(-2, -4, 3, 3, '#ffffff', 0.35),
      {
        angle: 24 * side,
      }
    );
  const tooth = (side) => k.solid(k.pill(mx + 24 * side, 41 - 3 * tight, 13, 15, 4), '#fffaf0', 2);
  const mouth = k.d`M${mx - 58} ${44 + 12 * tight}Q${mx - 40} ${48 - 4 * tight} ${mx - 20} ${46 - 6 * tight}T${mx + 20} ${46 - 6 * tight}Q${mx + 40} ${48 - 4 * tight} ${mx + 58} ${44 + 12 * tight}`;
  const dimple = (side) =>
    k.d`M${mx + side * 63} ${38 + 12 * tight}Q${mx + side * 69} ${46 + 12 * tight} ${mx + side * 62} ${52 + 12 * tight}`;
  const glad = Math.max(0, -tight);
  const brow = (side) =>
    k.d`M${f + side * 46} ${-62 - 4 * cross - 2 * glad}Q${f + side * 31} ${-70 + 3 * cross - 8 * glad} ${f + side * 15} ${-62 + 12 * cross - 5 * glad}`;
  return (
    both(ear) +
    k.solid(
      'M0-84C42-86 70-62 72-28C76 14 56 50 0 50C-56 50-76 14-72-28C-70-62-42-86 0-84Z',
      'hide',
      9
    ) +
    both((side) => eye(k, f + 29 * side, -36, 16, { look, shut, wide: 1 - 0.1 * cross })) +
    k.line(brow(-1) + brow(1), brown, 7) +
    k.solid(muzzle, 'muzzle', 9) +
    both((side) => k.oval(mx + 66 * side, 14, 13, 9, blush, 0.8)) +
    both(nostril) +
    both(tooth) +
    k.line(mouth + dimple(-1) + dimple(1), brown, 6)
  );
}

/** Broccoli, 80 px wide, with the end of its stem at 0 0. */
function broccoli(k) {
  const bud = (x, y, r, tone) => k.solid(k.scallop(x, y, r, 8), tone, 0.2 * r);
  return (
    k.solid('M-11 2C-9-14-14-26-26-36H26C14-26 9-14 11 2Q0 8-11 2Z', '#b9dd8c', 4) +
    bud(-25, -42, 19, 'leaf') +
    bud(26, -42, 19, 'leaf') +
    bud(0, -58, 23, 'leaf') +
    bud(-2, -38, 17, '#7cc487') +
    k.line(
      'M-31-47v.1M-22-52v.1M4-68v.1M-6-62v.1M24-51v.1M32-44v.1M1-44v.1M-7-38v.1',
      '#d8f3c4',
      4,
      0.8
    )
  );
}

/** A spoon that plays an aeroplane, its bowl at 0 0. It flies to the left. */
function plane(k, t) {
  const spin = Math.abs(Math.sin(2 * Math.PI * 20 * t));
  return (
    k.solid('M36-10L64-52C70-58 82-55 80-47L66-4Z', 'coral', 4) +
    k.solid(k.pill(80, -1, 104, 13, 6), 'steel', 4) +
    k.solid('M92-6L103-30C106-36 116-34 116-27L112 0Z', 'coral', 3) +
    k.at(0, 6, broccoli(k), { angle: -4, scale: 1.12 }) +
    k.solid('M-40-6C-40 20-18 26 2 25C26 24 38 12 42-6Q0 6-40-6Z', 'steel', 6) +
    k.line('M-30 4C-26 14-16 18-6 18', '#ffffff', 5, 0.8) +
    k.solid('M42 2L74 32C80 38 91 33 88 25L72-2Z', 'red', 4) +
    k.at(
      -46,
      4,
      k.path(
        k.d`M-4 0C-8 ${-30 * spin - 4} 8 ${-30 * spin - 4} 4 0C8 ${30 * spin + 4}-8 ${30 * spin + 4}-4 0Z`,
        'wood'
      ) + k.oval(0, 0, 6, 6, 'gold')
    )
  );
}

// ---- obrażać się: a puffer fish and its friend ----

/**
 * A puffer fish around 0 0. `heading` goes from -1, to the left, over 0, to us, to 1, to the right.
 * `puff` 0…1 blows it up, `sulk` 0…1 closes its face, `shut` its eyes.
 */
function puffer(k, t, { heading, puff, sulk, shut, look }) {
  const [rx, ry] = [k.lerp(62, 104, puff), k.lerp(44, 98, puff)];
  const [aside, side] = [Math.abs(heading), heading < 0 ? -1 : 1];
  const spikes = range(18).map((i) => {
    const p = (turn, far) => {
      const a = (2 * Math.PI * (i + 0.5 + turn)) / 18;
      return [(rx + far) * Math.cos(a), (ry + far) * Math.sin(a)];
    };
    const [[ax, ay], [tx, ty], [bx, by]] = [p(-0.21, -3), p(0, k.lerp(4, 17, puff)), p(0.21, -3)];
    return k.d`M${ax} ${ay}L${tx} ${ty}L${bx} ${by}Z`;
  });
  const body = k.d`M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0Z`;
  const flap = k.swing(t, 8);
  const tail = k.at(
    -heading * (rx - 4),
    4,
    k.solid(
      'M6-12C-14-16-34-34-44-28C-52-22-42-6-44 2C-42 12-50 28-42 32C-32 36-14 18 6 14Z',
      'orange',
      [4 * side, 4]
    ) + k.line('M-10 0H-30M-10-7L-28-16M-10 8L-28 17', '#c25f1c', 3, 0.5),
    { sx: side * (0.3 + 0.7 * aside) * (1 + 0.12 * flap) }
  );
  const top = k.solid(
    k.d`M${-26 - 6 * heading} ${12 - ry}C${-24 - 6 * heading} ${-ry - 10} ${-10 - 8 * heading} ${-ry - 20} ${-6 * heading} ${-ry - 20}C${10 - 4 * heading} ${-ry - 20} ${24 - 6 * heading} ${-ry - 8} ${26 - 6 * heading} ${12 - ry}Z`,
    'orange',
    4
  );
  // It has two. From the front both can be seen, and when it turns, one goes behind the ball.
  const fins = both((s) => {
    const near = s * heading;
    const seen = k.ramp(near, -0.45, 0.05);
    if (seen < 0.02) return '';
    return k.at(
      -s * rx * (0.5 - (near > 0 ? 0.14 : 0.85) * near),
      0.24 * ry,
      // A fan with a small root, so that it grows out of the ball.
      k.solid(
        'M9-6C4-15-14-22-31-20C-42-18-36-9-43-4C-38 2-44 8-37 15C-26 21-4 17 9 7C14 3 14-3 9-6Z',
        'orange',
        [0, 4]
      ) + k.line('M-6-5L-27-11M-8 1H-31M-6 7L-27 10', '#c25f1c', 3, 0.45),
      {
        sx: s * seen,
        angle: s * (18 * flap * (1 - 0.6 * sulk) - 14 * sulk),
        scale: 1 + 0.2 * puff,
      }
    );
  });
  // The face runs over the ball as the fish turns.
  const fx = 0.38 * rx * heading;
  const e = k.lerp(12, 17, puff);
  const ey = k.lerp(-10, -26, puff);
  const eyeAt = (s) => fx + s * (e + 5);
  const eyes = both((s) =>
    eye(k, eyeAt(s), ey, e, {
      look,
      shut,
      lid: 0.42 * sulk,
      slant: -0.75 * sulk * s,
      skin: '#f7bd47',
    })
  );
  const brow = (s) =>
    k.d`M${eyeAt(s) + 0.95 * e * s} ${ey - 1.35 * e - 6 * sulk + 2}L${eyeAt(s) - 0.9 * e * s} ${ey - 1.35 * e + 9 * sulk}`;
  const my = k.lerp(10, 14, puff);
  const mouth =
    sulk > 0.5
      ? k.solid(
          k.d`M${fx - 15} ${my + 14}C${fx - 16} ${my - 2} ${fx + 16} ${my - 2} ${fx + 15} ${my + 14}C${fx + 8} ${my + 9} ${fx - 8} ${my + 9} ${fx - 15} ${my + 14}Z`,
          '#f0795a',
          2
        ) + k.line(k.d`M${fx - 12} ${my + 16}Q${fx} ${my + 3} ${fx + 12} ${my + 16}`, brown, 4)
      : k.path(
          k.d`M${fx - 11} ${my}Q${fx} ${my + 5} ${fx + 11} ${my}Q${fx + 9} ${my + 14} ${fx} ${my + 14}Q${fx - 9} ${my + 14} ${fx - 11} ${my}Z`,
          '#7a2418'
        );
  const cheek = (s) =>
    k.oval(
      fx + s * k.lerp(30, 47, puff),
      k.lerp(3, 2, puff),
      k.lerp(7, 17, puff),
      k.lerp(5.5, 13, puff),
      blush,
      0.6 + 0.35 * sulk
    );
  const freckles = [
    [-0.55, -0.42, 0.11],
    [-0.16, -0.7, 0.09],
    [-0.72, -0.06, 0.08],
    [0.36, -0.72, 0.07],
    [0.74, -0.3, 0.08],
  ];
  return (
    k.path(spikes.join(''), '#d9822b') +
    tail +
    top +
    k.solid(body, 'puffer', 0.13 * ry) +
    k.clip(
      body,
      k.path(
        k.d`M${-rx} ${0.3 * ry}Q0 ${0.62 * ry} ${rx} ${0.3 * ry}V${ry}H${-rx}Z`,
        '#fff3d6',
        0.95
      ) +
        freckles
          .map(([a, b, c]) => k.oval(a * rx, b * ry, c * rx, c * ry, '#e28a2c', 0.65))
          .join('')
    ) +
    k.line(
      k.d`M${-0.7 * rx} ${-0.48 * ry}Q${-0.54 * rx} ${-0.76 * ry} ${-0.26 * rx} ${-0.86 * ry}`,
      '#ffffff',
      0.09 * ry,
      0.7
    ) +
    both(cheek) +
    eyes +
    k.line(brow(-1) + brow(1), brown, k.lerp(4.5, 7, puff)) +
    mouth +
    fins
  );
}

/** A small fish around 0 0 that looks to the right. */
function friend(k, t, { sorry, laugh, look }) {
  const flap = k.swing(t, 9, 0.2);
  return (
    k.at(
      -30,
      0,
      k.solid(
        'M8-8C-6-12-18-26-28-22C-34-18-26-6-28 0C-26 8-34 18-26 22C-18 24-6 12 8 8Z',
        'teal',
        3
      ),
      { sx: 1 + 0.16 * flap }
    ) +
    k.solid('M-14-24C-10-38 8-38 16-24Z', 'teal', 3) +
    k.solid(
      'M-36 0C-30-22-12-30 8-30C30-30 42-16 42 0C42 18 28 30 6 30C-14 30-30 20-36 0Z',
      'sky',
      7
    ) +
    k.path('M-22 14Q8 26 38 12C32 24 22 30 6 30C-6 30-16 24-22 14Z', '#ffffff', 0.55) +
    k.at(
      -4,
      8,
      k.solid(
        'M5-4C1-10-10-13-20-10C-26-7-21-3-25 1C-21 5-23 10-16 11C-6 12 1 9 5 5C9 2 9-2 5-4Z',
        'teal',
        [0, 3]
      ),
      { angle: 22 * flap }
    ) +
    k.oval(32, 8, 6, 5, blush, 0.9) +
    eye(k, 22, -7, 10, { look, joy: laugh }) +
    k.oval(22.5, 1, 5.8, 2.5, '#bfe4ff', 0.95 * sorry) +
    k.line(
      k.d`M${14 - sorry} ${-23 + 2 * sorry}Q22 ${-28 - 3 * sorry} 31 ${-23 - 10 * sorry}`,
      brown,
      3.6
    ) +
    (laugh > 0.5
      ? k.path('M24 9Q32 12 40 7Q38 20 31 20Q25 19 24 9Z', '#7a2418')
      : k.line(k.d`M26 ${13 + 3 * sorry}Q32 ${17 - 7 * sorry} 38 ${12 + 3 * sorry}`, brown, 3.6))
  );
}

// ---- nie dam rady: what the stork has to carry ----

/**
 * An elephant baby around the middle between its eyes. Gives back its head and its trunk, because the
 * cloth lies between the two. The trunk follows the curve `way` of three more points.
 */
function elephant(k, { joy, look, way, flap }) {
  const ear = (side) =>
    k.at(
      side * 48,
      -6,
      k.solid('M-10-40C14-66 62-60 71-18C77 22 54 54 26 48C8 44-8 28-12 8Z', 'hide', [
        6 * side,
        5,
      ]) + k.path('M4-27C20-44 48-38 55-11C59 16 43 37 26 33C13 29 4 17 2 2Z', '#f6b9c6'),
      { sx: side * (1 + 0.09 * flap), angle: side * 5 * flap }
    );
  const [[ax, ay], [bx, by], [tx, ty]] = way;
  const curve = k.d`M-5 13C${ax} ${ay} ${bx} ${by} ${tx} ${ty}`;
  return [
    both(ear) +
      k.path('M-11-62C-16-78-5-86 2-80C6-90 19-88 17-78C25-80 27-68 14-62Z', '#6f7fae') +
      k.solid(
        'M0-68C43-70 61-42 59-8C57 30 36 50 0 50C-36 50-57 30-59-8C-61-42-43-70 0-68Z',
        'hide',
        9
      ) +
      both((side) => k.oval(39 * side, 16, 12, 8.5, blush, 0.9)) +
      both((side) => eye(k, 25 * side, -11, 14.5, { look, joy })) +
      k.line('M-37-33Q-25-41-14-35M37-33Q25-41 14-35', brown, 5) +
      k.path('M4 30Q18 35 30 24Q29 44 16 45Q6 44 4 30Z', '#7a2418') +
      k.path('M11 40Q18 35 25 38Q22 44 16 45Q12 44 11 40Z', blush),
    k.line(curve, '#6b7cae', 28) +
      k.at(-1.5, -2, k.line(curve, '#9db0dc', 22)) +
      k.line('M-19 24Q-10 26-4 20', '#6b7cae', 3.4, 0.5) +
      k.oval(tx, ty, 6, 6, '#5b3a62', 0.5),
  ];
}

export const pictures = {
  // It would love to! But there is a pane of glass, and dogs have to stay outside.
  'chętnie bym': {
    ms: 5800,
    still: 0.5,
    draw(t, k) {
      const [splat, slides, off] = [0.22, 0.66, 0.85];
      const press = k.pop(t, splat, splat + 0.08) * (1 - k.ramp(t, off, off + 0.03));
      const y = track(k, t, [
        [0, 306],
        [0.08, 294],
        [0.15, 318],
        [splat, 156],
        [slides, 156],
        [off, 262],
        [off + 0.06, 340],
        [0.94, 340],
        [1, 306],
      ]);
      const ears = track(k, t, [
        [0, 0.8],
        [0.15, 0.6],
        [splat, 1],
        [slides, 1],
        [off, 0.1],
        [0.94, 0.1],
        [1, 0.8],
      ]);
      const drag = k.hold(t, slides, slides + 0.05, off, off + 0.02);
      const love =
        k.pop(t, splat + 0.05, splat + 0.1) *
        (1 - k.ramp(t, slides, slides + 0.02)) *
        (1 + 0.05 * k.swing(t, 9));
      // It licks to and fro in the direction of the cake, and once all the way up. There the tongue
      // sticks to the glass and gets longer and longer, until it snaps back.
      const swings = 0.5 - 0.5 * Math.cos(4 * Math.PI * k.span(t, splat + 0.05, 0.59));
      const high = k.ramp(t, 0.59, slides - 0.01);
      const [upX, upY] = [20, -14];
      const licks = [
        k.lerp(k.lerp(-14, 62, swings), upX, high) + 58 * Math.sin(Math.PI * high),
        k.lerp(k.lerp(94, 78, swings), upY, high),
      ];
      const sticks = [upX, 156 + upY - y];
      const out = k.hold(t, splat + 0.01, splat + 0.045, off, off + 0.025);
      const tongue = [...(t < slides ? licks : sticks), out];
      const bump = k.shake(t, splat, splat + 0.14, 3);
      const paws =
        k.oval(0, 6, 11, 9, brown) +
        k.oval(-13, -6, 5, 6.5, brown) +
        k.oval(0, -12, 5, 6.5, brown) +
        k.oval(13, -6, 5, 6.5, brown);
      const ban =
        k.oval(0, 0, 33, 33, '#fffaf0') +
        k.at(0, 3, paws) +
        k.line('M-20-20L20 20', 'red', 8) +
        k.line(k.disc(0, 0, 30), 'red', 8);
      return (
        k.backdrop('sky', { ground: 0 }) +
        k.gradient('coat', ['#f2b56a', '#dd8f42', '#b9682a']) +
        k.gradient('fluff', ['#fffaf0', '#fff1dc', '#f3d8b4']) +
        k.halo('fog', '#ffffff', 0.9) +
        k.at(
          178,
          y,
          puppy(k, { press, love, ears, drag, look: [0.8, 0.35 - 0.9 * drag], tongue })
        ) +
        k.path('M40 0H112L24 196V50Z', '#ffffff', 0.3) +
        k.path('M134 0H152L24 284V244Z', '#ffffff', 0.3) +
        k.at(402, 76, ban, { angle: 7 * bump }) +
        k.solid(k.pill(240, 0, 520, 40, 4), 'teal', [0, 6]) +
        k.solid(k.pill(4, 160, 44, 320, 4), 'teal', [6, 0]) +
        k.solid(k.pill(476, 160, 44, 320, 4), 'teal', [6, 0]) +
        k.path('M-10 300H490V370H-10Z', '#a9652f') +
        k.path('M-10 300H490V332H-10Z', k.ink('wood'), 0.35) +
        k.solid(k.pill(240, 304, 520, 32, 10), 'wood', [0, 7]) +
        k.line('M16 294H120', '#fff6dc', 4, 0.4) +
        k.at(376, 304, strawberryCake(k), { angle: 1.2 * bump, sy: 1 + 0.02 * bump })
      );
    },
  },

  // One lick from the wrong side, and all three scoops are on the ground. What a pity.
  niestety: {
    ms: 5800,
    still: 0.79,
    draw(t, k) {
      const paints =
        k.gradient('soot', ['#5b5568', '#373245', '#25212f']) +
        k.gradient('snow', ['#ffffff', '#fdf8f0', '#eadfd6']) +
        k.gradient('waffle', ['#fbd08a', '#eba955', '#c97c33']) +
        k.gradient('choco', ['#b97d55', '#8c5334', '#643621']) +
        k.gradient('vanilla', ['#fffbe0', '#fff0bd', '#f3d68b']);
      const [licks, lands, back] = [0.14, 0.4, 0.88];
      const at = { x: 152, y: 322 };
      // The middle of the rim of the cone, seen from the panda.
      const rim = [112, -146];
      const gasp = k.hold(t, 0.2, 0.23, 0.48, 0.54);
      const sad = k.hold(t, 0.48, 0.56, back + 0.02, 0.95);
      const gone = k.ramp(t, back - 0.02, back + 0.03);

      // The tower tips over, and in the air the scoops part.
      const lean = 12 * k.beat(t, 0.1, 0.22) + 36 * k.ramp(t, 0.19, 0.34);
      const above = (far, angle) => {
        const a = (angle * Math.PI) / 180;
        return [at.x + rim[0] + far * Math.sin(a), at.y + rim[1] - far * Math.cos(a)];
      };
      const flight = (from, to, off, land) => {
        const u = k.span(t, off, land);
        return [k.lerp(from[0], to[0], u), k.lerp(from[1], to[1], u * u), u];
      };
      const fallen = scoops.map(({ tone, x, y, turn, off }, i) => {
        const land = lands + 0.014 * i;
        const [px, py, u] = flight(above(14 + 41 * i, lean), [x, y], off, land);
        const flat = k.beat(t, land - 0.005, land + 0.09);
        const melt = k.ramp(t, land, back);
        return k.at(
          px,
          py + 9 * melt,
          k.at(0, 0, scoop(k, tone), { angle: k.lerp(lean, turn, u) }),
          {
            sx: 1.06 + 0.3 * flat + 0.16 * melt,
            sy: 1 - 0.38 * flat - 0.26 * melt,
          }
        );
      });
      const [cx, cy, cu] = flight(above(136, lean + 1), [366, 256], 0.27, lands + 0.02);
      const rolls = k.span(t, lands + 0.02, lands + 0.16);
      const roll = 1 - (1 - rolls) ** 2;
      const stray = k.at(
        cx + 78 * roll,
        cy + 57 * roll - 34 * Math.sin(Math.PI * Math.min(1, 1.6 * rolls)),
        cherry(k),
        { angle: k.lerp(lean, 60, cu) + 330 * roll }
      );

      // The next round comes by itself, one scoop after the other.
      const fresh = (i) => (t > back ? k.pop(t, back + 0.025 * i, back + 0.055 + 0.025 * i) : 0);
      const tower = scoops.map(({ tone }, i) => {
        const [x, y] = above(14 + 41 * i, 0);
        return k.at(x, y, scoop(k, tone), { scale: fresh(i), sx: 1.06 });
      });
      const [topX, topY] = above(136, 1);

      const splash = [-1.4, -0.8, 0.4, 0.9, 1.4].map((side, i) => {
        const u = k.span(t, lands, lands + 0.1);
        const tone = ['#a8683f', '#ffeab4', '#ff9fae', '#ffeab4', '#ff9fae'][i];
        return u > 0 && u < 1
          ? k.oval(354 + 84 * side * u, 296 - 130 * u + 160 * u * u, 7 - i * 0.6, 7 - i * 0.6, tone)
          : '';
      });
      const tear = (side, from) => {
        const u = k.span(t, from, from + 0.13);
        const drop =
          k.path('M0-13C9-2 10 9 0 9C-10 9-9-2 0-13Z', 'sky') +
          k.line('M-3 1Q-3 5-1 5', '#ffffff', 2.4, 0.9);
        return k.at(at.x + 34 * side + (6 + 6 * u) * side + 5, at.y - 122 + 92 * u * u, drop, {
          scale: 1.15 * k.hold(u, 0, 0.2, 0.86, 1),
        });
      };
      const tilt = track(k, t, [
        [0, -3],
        [0.07, -6],
        [licks, 12],
        [0.2, 4],
        [0.3, -4],
        [0.5, 0],
        [0.58, 8],
        [back, 8],
        [1, -3],
      ]);
      // It follows the fall, looks once more at the empty cone, and then only at the ground.
      const down = track(k, t, [
        [0.2, -0.8],
        [lands, 1],
        [0.47, 1],
        [0.5, -0.4],
        [0.54, -0.4],
        [0.58, 1],
        [back, 1],
        [0.92, -0.7],
      ]);
      const mood = {
        tilt,
        gasp,
        sad,
        joy: 1 - k.hold(t, 0.175, 0.2, 0.935, 0.96),
        lick: k.beat(t, 0.07, 0.21),
        look: [0.9, down],
      };
      const wet = k.pop(t, lands, lands + 0.07);
      const mess =
        k.at(354, 314, puddle(k), {
          scale: (0.8 + 0.2 * k.ramp(t, lands, back)) * (0.3 + 0.7 * wet),
          opacity: Math.min(1, wet),
        }) +
        fallen.join('') +
        stray;
      return (
        k.backdrop('mint') +
        paints +
        k.shadow(at.x + 4, at.y, 100) +
        k.at(at.x, at.y, panda(k, t, mood)) +
        k.at(at.x + rim[0], at.y + rim[1], cone(k)) +
        tower.join('') +
        k.at(topX, topY, cherry(k), { scale: fresh(3) }) +
        k.at(at.x, at.y, pandaArm(k, [rim[0] - 2, rim[1] + 30])) +
        (gone < 1 ? k.at(0, 0, mess, { opacity: 1 - gone }) : '') +
        splash.join('') +
        tear(1, 0.55) +
        tear(-1, 0.61) +
        tear(1, 0.7) +
        tear(-1, 0.76)
      );
    },
  },

  // Come sledging! Gladly, says the bear. Only not in winter. In July, for example.
  'innym razem': {
    ms: 6500,
    still: 0.64,
    draw(t, k) {
      const paints =
        k.gradient('hare', ['#f7d3a4', '#e0ab76', '#bd7f4f']) +
        k.gradient('bear', ['#cf9864', '#a66c40', '#754626']) +
        k.gradient('muzzle', ['#ffecce', '#f4d2a6', '#dcab7a']) +
        k.gradient('rock', ['#b3a6da', '#8a7bbd', '#5f5193']) +
        k.gradient('cave', ['#6f3a55', '#4c2540', '#331832'], 'x2=".3" y2="1"') +
        k.gradient('snow', ['#ffffff', '#f3f4ff', '#cfd3f3'], 'x2="0" y2="1"') +
        k.halo('lamp', '#ffb256', 0.85);
      const [comes, wakes, shows, turns, dozes] = [0.02, 0.24, 0.34, 0.42, 0.74];
      const [goes, back] = [0.77, 0.9];

      // The hare slides in, bounces for joy, reads the sign, and slides off again with a wave.
      const slides = k.span(t, comes, 0.15);
      const x = 82 - 210 * (1 - slides) ** 2.4 - 230 * k.span(t, goes, back) ** 1.8;
      const hops = k.span(t, 0.16, 0.34);
      const hop = hops > 0 && hops < 1 ? Math.abs(Math.sin(3 * Math.PI * hops)) : 0;
      const reads = k.ramp(t, turns, turns + 0.05);
      const sad = k.hold(t, 0.56, 0.61, goes - 0.03, goes + 0.02);
      const hare = {
        ears: k.lerp(1, 0.3, sad) - 0.12 * hop,
        joy: t < turns - 0.02 || t > goes ? 1 : 0,
        sad,
        wave: k.hold(t, goes - 0.01, goes + 0.03, 0.96, 1),
        wind: 0.25 + 0.75 * Math.max(1 - slides, k.beat(t, goes, back)),
        look: [0.9, k.lerp(-0.25, 0.1, reads)],
      };

      // The bear opens its eyes as far as it has to, and does not even lift its head.
      const awake = k.hold(t, wakes, wakes + 0.05, dozes, dozes + 0.04);
      const breath = k.swing(t, 3) * (1 - 0.6 * awake);
      const bear = sleepyBear(k, {
        lid: 0.4,
        shut: 1 - awake,
        breath,
        lift: k.hold(t, 0.44, 0.48, 0.68, 0.72),
        look: [-0.85, k.lerp(0.2, -0.1, reads)],
      });
      const sign = k.pop(t, shows, shows + 0.08) * (1 - k.ramp(t, back - 0.01, back + 0.06));
      const turned = k.ramp(t, turns, 0.57);
      const board = {
        time: 10.15 + 6 * turned,
        grow: turned * (1 - k.ramp(t, back + 0.05, back + 0.06)),
        sun: k.pop(t, 0.56, 0.61),
      };
      const [sx, sy] = [208, 144 + 288 * (1 - sign)];
      const hand = [sx, sy + 122];

      const mound = 'M178 350C184 262 208 126 300 78C376 40 456 58 500 92V350Z';
      const cap =
        'M206 210C206 148 244 96 300 70C376 34 456 50 500 82V132C488 118 476 128 464 112C450 96 432 102 420 88C398 74 376 88 354 80C330 78 318 96 298 100C278 106 274 128 258 138C242 150 246 174 230 182C222 188 218 204 206 210Z';
      const arch = 'M254 340V216C254 154 298 108 364 108C430 108 474 154 474 216V340Z';
      const icicle = (at, end) =>
        k.d`M${at - 9} 90H${at + 9}L${at + 2.6} ${end}A2.6 2.6 0 0 1 ${at - 2.6} ${end}Z`;
      const bed =
        k.oval(424, 196, 130, 110, 'lamp') +
        k.solid('M400 344C388 268 412 208 500 200V350Z', 'teal', 8) +
        k.line('M432 250v.1M458 232v.1M452 274v.1M428 296v.1M462 306v.1', '#e9fff4', 10, 0.85) +
        k.path(
          icicle(281, 176) + icicle(301, 158) + icicle(323, 141) + icicle(441, 172),
          '#e6edff'
        );
      const pillow =
        'M268 274C252 264 258 250 274 256C326 244 402 244 454 256C470 250 476 264 460 274C468 292 466 308 460 320C476 330 470 344 454 338C402 350 326 350 274 338C258 344 252 330 268 320C262 308 260 292 268 274Z';
      return (
        k.backdrop('lilac', { ground: 0 }) +
        paints +
        k.snow(t, { count: 36, ground: 330 }) +
        k.path('M0 300Q110 274 240 288T480 284V360H0Z', 'snow') +
        k.solid(mound, 'rock', 9) +
        k.solid(cap, 'snow', [4, 9], '#8f95d6') +
        k.inset(arch, 'cave', 9, bed) +
        k.solid(pillow, 'paper', 8, '#9a93d0') +
        k.line(
          'M294 262Q286 300 294 334M320 258Q314 300 320 338M402 258Q408 300 402 338M428 262Q436 300 428 334',
          '#a9cdf2',
          6,
          0.7
        ) +
        k.at(360, 236 + 2 * (1 - awake) + 1.4 * breath, bear, {
          scale: 0.86,
          sy: 1 + 0.012 * breath,
        }) +
        k.at(sx, sy, anotherTime(k, t, board), {
          angle: 3 * k.shake(t, shows + 0.04, shows + 0.2, 3),
        }) +
        limb(
          k,
          k.d`M300 306Q258 ${k.lerp(316, 312, sign)} ${hand[0] + 16} ${hand[1] + 8}`,
          '#bd8353',
          '#754626',
          33
        ) +
        k.at(
          ...hand,
          k.line('M-23-12h6M-25 1h6M-22 13h6', '#fff1dc', 6.5) +
            k.solid(k.pill(0, 0, 46, 43, 19), 'bear', 6) +
            k.line('M-21-6H-3M-21 7H-3', '#6b3d20', 3.4, 0.7),
          { angle: 8 }
        ) +
        k.shadow(x - 6, 325, 76, 0.7) +
        k.at(x, 324 - 15 * hop, sledger(k, t, hare), {
          angle: -4 * hop - 7 * (1 - slides) * slides,
          scale: 0.96,
        }) +
        k.puff(x + 76, 320, 24, k.span(t, 0.11, 0.24), { tone: '#ffffff' }) +
        k.path(
          'M-10 334C50 322 110 330 160 324C230 314 290 326 340 322C400 318 450 316 490 322V370H-10Z',
          'snow'
        ) +
        k.at(0, 0, k.zzz(392, 118, 2 * t, { size: 20, tone: '#fff1cf' }), { opacity: 1 - awake })
      );
    },
  },

  // The plans for tonight: out of the hole, past the cat, to the cheese. If only nobody hears them.
  plany: {
    ms: 6500,
    still: 0.55,
    draw(t, k) {
      const paints = fur(k);
      // The match draws the way, slowly where it passes the cat. Later somebody opens his eyes.
      const drawn = track(k, t, [
        [0.06, 0],
        [0.17, 0.34],
        [0.31, 0.62],
        [0.41, 1],
      ]);
      const [cheers, wakes, flees, back] = [k.hold(t, 0.44, 0.47, 0.62, 0.66), 0.7, 0.785, 0.93];
      const wiped = k.ramp(t, 0.86, 0.9);
      const gone = k.ramp(t, flees, flees + 0.05) * (1 - k.ramp(t, back, back + 0.05));
      const stiff = k.hold(t, wakes + 0.03, wakes + 0.05, flees + 0.1, flees + 0.12);

      const count = 13;
      const dashes = range(count).map((i) => {
        const [a, b] = [(i + 0.2) / count, (i + 0.62) / count];
        if (a > drawn) return '';
        const [[ax, ay], [bx, by]] = [wayAt(a), wayAt(Math.min(b, drawn))];
        return k.d`M${ax} ${ay}L${bx} ${by}`;
      });
      const barb = k.at(101, -3, k.line('M-13-17L0 0L12-18', 'red', 9, 1 - wiped), {
        scale: Math.max(0, k.pop(t, 0.4, 0.44)),
      });
      const [px, py] = [172, 140];
      const plan = k.at(
        px,
        py,
        k.at(5, 9, k.path(k.pill(0, 0, 296, 226, 8), '#141736', 0.4)) +
          k.solid(k.pill(0, 0, 296, 226, 8), 'paper', 5) +
          k.line('M-50-110V110M48-110V110', '#e3cfae', 3, 0.6) +
          k.at(-112, 88, home(k)) +
          k.at(-8, 42, sleepingCat(k)) +
          k.at(96, 58, cheese(k), { scale: 0.9 * (1 + 0.12 * k.beat(t, 0.4, 0.5)) }) +
          k.line(dashes.join(''), 'red', 9, 1 - wiped) +
          barb +
          both((side) => k.solid(k.disc(136 * side, -101, 8), 'coral', 2.5)),
        { angle: -1.5 }
      );

      const boss = [398, 322 + 190 * gone];
      const size = 1.18;
      const [tx, ty] = wayAt(t > 0.88 ? 0 : drawn);
      // At the cheese it goes up like a flag.
      const up = k.hold(t, 0.425, 0.47, 0.86, 0.88);
      const tip = [
        k.lerp(px + tx + 9, boss[0] - 82 + 5 * cheers * k.swing(t, 9), up),
        k.lerp(py + ty + 4, 118, up),
      ];
      const paw = [
        -60 + 3 * k.swing(t, 2),
        track(k, t, [
          [0.06, -44],
          [0.2, -66],
          [0.31, -68],
          [0.41, -54],
          [0.44, -54],
          [0.9, -44],
        ]),
      ];
      const [body, arms] = mouse(k, t, {
        left: paw,
        right: [36, -36 - 4 * cheers],
        turn: -0.8,
        look: [k.lerp(-0.9, 0.2, stiff), k.lerp(-0.1, -1, stiff)],
        joy: cheers,
        gasp: stiff,
        down: 0.7 * stiff,
      });
      const thimble =
        k.solid('M-17 0L-13-25C-12-31 12-31 13-25L17 0Q0 5-17 0Z', 'steel', 4) +
        k.line('M-8-20v.1M0-21v.1M8-20v.1M-10-12v.1M-3-12v.1M4-12v.1M11-12v.1', '#7f8b9c', 3) +
        k.line('M-17-1Q0 4 17-1', '#dfe6ea', 4);
      const [hx, hy] = [boss[0] + size * paw[0], boss[1] + size * paw[1]];
      const far = Math.hypot(tip[0] - hx, tip[1] - hy) || 1;
      const match = [hx - (22 * (tip[0] - hx)) / far, hy - (22 * (tip[1] - hy)) / far];
      const leads = 1 - k.hold(t, wakes + 0.05, wakes + 0.06, back + 0.02, back + 0.05);

      const listener = ([x, h, tone, shift]) => {
        const hop = 17 * cheers * Math.abs(k.swing(t, 7, shift));
        const ducks = 10 * k.beat(t, 0.17 + 0.1 * shift, 0.32) + 6 * stiff;
        const flight =
          130 * k.ramp(t, flees + 0.06 * shift, flees + 0.04 + 0.06 * shift) * (gone > 0 ? 1 : 0);
        const returns =
          t > back ? 130 * (1 - k.pop(t, back + 0.05 * shift, back + 0.045 + 0.05 * shift)) : 0;
        const y = 372 - hop + ducks + (t > back ? returns : flight);
        return k.at(
          x,
          y,
          both((side) =>
            k.at(24 * side, -h - 10, k.solid(k.disc(4 * side, -8, 19), tone, 4), {
              angle: 40 * side * stiff,
            })
          ) +
            k.solid(
              k.d`M-36 60V20C-40 ${-0.7 * h}-30 ${-h - 12} 0 ${-h - 12}C30 ${-h - 12} 40 ${-0.7 * h} 36 20V60Z`,
              tone,
              6
            )
        );
      };

      // He has heard everything.
      const lids = k.hold(t, wakes, wakes + 0.035, 0.89, 0.92) * (1 - k.beat(t, 0.75, 0.775));
      const dark = k.hold(t, wakes - 0.02, wakes + 0.03, 0.88, 0.94);
      const catEye = (side) => {
        const open = k.d`M${-23} 0Q0 ${-30 * lids} 23 0Q0 ${26 * lids}-23 0Z`;
        return k.at(
          404 + 31 * side,
          78,
          lids > 0.05
            ? k.path(open, '#b9e26a') +
                k.clip(open, k.oval(-3, 5, 6.5, 14, '#20243f') + k.oval(-6, -2, 3, 3.6, '#ffffff'))
            : ''
        );
      };
      const shape =
        'M330 60C334 30 336 12 344 6C352 12 366 22 374 26C394 20 416 20 434 26C442 22 456 12 464 6C472 12 474 30 478 60C482 100 470 150 404 150C338 150 326 100 330 60Z';
      return (
        k.backdrop('night') +
        paints +
        k.path(shape, '#1b1f45', 0.85 * dark) +
        both(catEye) +
        k.oval(172, 140, 250, 190, 'glow', 0.5) +
        plan +
        k.shadow(boss[0], 322, 46, 1 - gone) +
        k.at(...boss, body + k.at(4, -124, thimble, { angle: 6 }), { scale: size }) +
        (leads > 0.02
          ? k.at(
              0,
              0,
              k.line(k.d`M${match[0]} ${match[1]}L${tip[0]} ${tip[1]}`, '#b87a45', 7.5) +
                k.line(
                  k.d`M${match[0]} ${match[1] - 1.2}L${tip[0]} ${tip[1] - 1.2}`,
                  '#efbd85',
                  5
                ) +
                k.solid(k.disc(...tip, 8.5), 'red', 2.6),
              { opacity: leads }
            )
          : '') +
        k.at(...boss, arms, { scale: size }) +
        [
          [38, 52, '#d39a70', 0],
          [122, 40, '#8b9ac9', 0.25],
          [206, 54, '#c3a4c9', 0.5],
          [290, 42, '#d39a70', 0.1],
        ]
          .map(listener)
          .join('')
      );
    },
  },

  // The cat lifts an eyebrow at his dinner and has a coffee instead. Thanks for not eating me!
  'dzięki, że': {
    ms: 6500,
    still: 0.703,
    draw(t, k) {
      const paints = fur(k);
      const [lifts, sips, sees, gives, back, shut] = [0.07, 0.27, 0.42, 0.53, 0.875, 0.91];
      const eats = t < sips || t > 0.9;
      const act = eats ? ['rest', k.after(t, 0.9) / 0.37] : ['signature', k.span(t, sips, 0.9)];
      // He ducks behind the table with his bib on and comes up again with his cup. Later the same
      // way back.
      const ducks = k.beat(t, sips - 0.045, sips + 0.045) + k.beat(t, 0.855, 0.945);
      const looks = 1 - k.hold(t, sips - 0.045, sips - 0.01, 0.91, 0.945);
      const cat = {
        x: 136,
        y: 334 + 76 * ducks,
        height: 262,
        shadow: 0,
        gaze: { x: looks, y: 0.9 * looks },
      };
      const { mouth, angle } = k.face('rudek', ...act, cat);
      const bib = k.at(
        mouth.x - 15,
        mouth.y + 40,
        k.solid('M-48-8C-24 4 24 4 48-8C42 28 24 52 0 60C-24 52-42 28-48-8Z', 'paper', 5) +
          k.line('M-42-1C-20 10 20 10 42-1', 'red', 5) +
          k.line('M-22 16v.1M0 20v.1M22 16v.1M-12 32v.1M12 32v.1M0 44v.1', 'red', 6, 0.85),
        { angle: angle + 8 }
      );

      const up = k.ramp(t, lifts, lifts + 0.09) * (1 - k.ramp(t, shut, 0.985));
      const table = 262;
      const rim = table + 6 - 340 * up;
      const fear = t < sees ? 1 : 1 - k.ramp(t, sees, sees + 0.03);
      const oh = (t > 0.35 && t < sees + 0.05) || t > shut + 0.01 ? 1 : 0;
      const hop =
        26 * k.beat(t, sees + 0.05, sees + 0.12) + 14 * k.beat(t, sees + 0.12, sees + 0.17);
      const offers = k.pop(t, gives, gives + 0.07) * (1 - k.ramp(t, back, back + 0.03));
      const lean = -8 * k.hold(t, gives + 0.02, gives + 0.08, back - 0.02, back + 0.02);
      // It shivers as long as it believes that it is the dinner, and ducks when the lid comes back.
      const shivers = t > lifts && t < sees ? 1.6 * k.swing(t, 60) : 0;
      const small = k.ramp(t, shut + 0.02, 0.97);
      const at = [346 + shivers, table - 4 - hop];
      const size = { sx: 0.88, sy: 0.88 * (1 - 0.13 * small - (t < lifts ? 0.13 : 0)) };
      const [body, arms] = mouse(k, t, {
        left: [k.lerp(-9, -46, offers), k.lerp(-52, -50, offers)],
        right: [k.lerp(9, -32, offers), k.lerp(-52, -40, offers)],
        turn: -0.75,
        look: t > shut ? [-0.2, -1] : [-1, -0.5],
        shut: 1 - k.ramp(t, 0.34, 0.36),
        joy: k.hold(t, sees + 0.04, sees + 0.06, shut - 0.005, shut + 0.015),
        gasp: oh,
        worry: fear,
        down: Math.max(fear, small),
        lean,
      });
      const bloom = k.at(-39, -43, flower(k), { angle: -52, scale: 1.12 * Math.max(0, offers) });
      const guest = k.at(...at, body + k.at(0, 0, bloom, { angle: lean }) + arms, size);
      const love = k.span(t, gives + 0.08, 0.9);
      const heart = k.at(278 - 4 * k.swing(t, 3), 118 - 34 * love, k.heart(0, 0, 23), {
        scale: k.pop(t, gives + 0.08, gives + 0.15) * (1 - k.ramp(t, 0.85, 0.9)),
      });

      // The cloth hangs over the edge of the table in bows.
      const bows = (y) =>
        Array.from(
          { length: 13 },
          (_, i) => k.d`Q${10 + 40 * i} ${y + 15} ${30 + 40 * i} ${y}`
        ).join('');
      return (
        k.backdrop('sky') +
        paints +
        k.clip('M0 0H480V300H0Z', k.actor('rudek', ...act, cat) + (eats ? bib : '')) +
        k.shadow(240, 346, 280) +
        k.solid(k.d`M510 ${table - 12}H-10V334${bows(334)}Z`, 'paper', [0, 7]) +
        k.line(k.d`M-10 322${bows(322)}`, 'coral', 5) +
        k.path(k.d`M-10 ${table - 12}H490V${table + 6}H-10Z`, '#ffffff', 0.8) +
        k.at(346, table, plate(k)) +
        k.shadow(at[0], table - 2, 34, 1 - hop / 40) +
        // Under the lid there is only what the lid lets through.
        (up > 0.995 ? guest : k.clip(k.d`M200 ${rim}H480V360H200Z`, guest)) +
        k.at(412, table + 7, tomato(k)) +
        heart +
        (up < 0.995
          ? k.at(346, rim, lid(k), { sx: 1.06, sy: 1.04 }) +
            k.hand(346, rim - 140, 86, { pose: 'grab', whose: 'profesor', angle: 180 })
          : '')
      );
    },
  },

  // Hat on, everything ready, and then a cold. The party goes past his window without him.
  'ominie mnie': {
    ms: 6500,
    still: 0.47,
    draw(t, k) {
      const sneeze = 0.27;
      const [sill, left, right] = [232, 218, 458];
      const glass = k.pill((left + right) / 2, 132, right - left, 200, 16);
      const line = parade(k, t).map(([behind, art]) => {
        const x = left - 115 + 885 * t - behind;
        return x > left - 100 && x < right + 100 ? k.at(x, sill + 26, art, { scale: 0.94 }) : '';
      });
      const rocket = (x, y, r, tone, at) => {
        const u = k.after(t, at) / 0.14;
        const fire =
          k.burst(0, 0, r, u, { count: 10, tone, width: 6 }) +
          k.oval(0, 0, 7 * (1 - u), 7 * (1 - u), '#fff6dc');
        return u < 1 ? k.at(x, y, fire, { scale: k.ramp(u, -0.08, 0.3) }) : '';
      };
      const sky =
        k.path('M210 0H470V260H210Z', 'evening') +
        k.line(
          'M238 60v.1M270 34v.1M308 78v.1M356 44v.1M404 82v.1M436 46v.1M334 104v.1',
          '#fff6dc',
          3.4,
          0.8
        ) +
        rocket(280, 74, 30, 'gold', 0.04) +
        rocket(396, 62, 34, 'pink', 0.2) +
        rocket(340, 54, 28, 'sky', 0.56) +
        rocket(408, 84, 32, 'gold', 0.7) +
        rocket(272, 88, 28, 'coral', 0.84) +
        line.join('');
      const jerk = k.beat(t, sneeze - 0.05, sneeze + 0.01);
      const bang = k.beat(t, sneeze, sneeze + 0.05);
      const act =
        t < sneeze
          ? ['rest', k.after(t, 0) / sneeze]
          : [
              'try_again',
              t < 0.4
                ? k.lerp(0, 0.38, k.span(t, sneeze, 0.4))
                : t < 0.88
                  ? 0.38 + 0.05 * Math.sin((Math.PI * (t - 0.4)) / 0.48)
                  : k.lerp(0.38, 1, k.span(t, 0.88, 1)),
            ];
      const looks = k.hold(t, 0, 0.04, sneeze - 0.05, sneeze) + k.hold(t, 0.4, 0.46, 0.84, 0.9);
      const slips = k.pop(t, sneeze + 0.02, sneeze + 0.1) * (1 - k.ramp(t, 0.92, 0.99));
      const boar = {
        x: 107,
        y: 301 - 8 * jerk + 5 * bang,
        height: 238,
        shadow: 0,
        lean:
          2 * k.swing(t, 4) * (1 - k.ramp(t, sneeze - 0.09, sneeze - 0.05)) - 6 * jerk + 7 * bang,
        gaze: { x: looks, y: -0.3 * looks },
      };
      const { mouth, angle } = k.face('dzejson', ...act, boar);
      const hat = k.at(
        k.lerp(-2, -13, slips),
        k.lerp(5, 11, slips) - 5 * bang,
        partyHat(k, 27, 'teal'),
        { angle: k.lerp(4, -34, slips) }
      );
      // His nose is as red as a nose can be.
      const sore = k.oval(22.5, 20.5, 10.5, 10.5, 'sore');
      const neck = [mouth.x - 11, mouth.y + 42 - 4 * slips];
      const hot = k.after(2 * t, 0);
      const breath = k.span(t, sneeze, sneeze + 0.16);
      return (
        k.backdrop('dusk') +
        k.gradient('evening', ['#3a4486', '#2c3266', '#4b3f7c'], 'x2="0" y2="1"') +
        k.halo('sore', '#ff3f2e', 0.75) +
        k.path(k.pill(342, 138, 264, 226, 24), '#4a1533', 0.18) +
        k.solid(k.pill(338, 132, 262, 224, 24), 'cream', 8) +
        k.clip(glass, sky) +
        k.path('M240 34H270L222 148V88Z', '#ffffff', 0.14) +
        k.solid(k.pill(338, 246, 286, 22, 9), 'cream', 6) +
        k.shadow(106, 338, 106) +
        // The plaid hides his jacket and his arms.
        k.clip(
          k.d`M-60 0H300V${mouth.y + 14}H${mouth.x + 44}V${mouth.y + 44}H-60Z`,
          k.actor('dzejson', ...act, { ...boar, wear: sore + hat })
        ) +
        k.at(mouth.x + 20, mouth.y + 5, thermometer(k), { angle: angle + 24 + 3 * bang }) +
        k.at(106, 304, footBath(k)) +
        k.at(...neck, plaid(k, slips), { sx: 0.95 + 0.03 * jerk, sy: 0.97 - 0.03 * bang }) +
        k.steam(34, 296, hot, { size: 46 }) +
        k.steam(178, 296, k.after(hot, 0.4), { size: 42 }) +
        k.puff(mouth.x + 70 + 30 * breath, mouth.y - 6, 30, breath)
      );
    },
  },

  // The dog ate my homework! says the goat, with the homework in its mouth.
  wymówka: {
    ms: 6500,
    still: 0.6,
    draw(t, k) {
      const [caught, tells, gulps, hides, back] = [0.27, 0.41, 0.74, 0.82, 0.945];
      const eaten =
        2.2 * k.ramp(t, 0.075, 0.095) +
        2.8 * k.ramp(t, 0.165, 0.19) +
        // And then there is no proof any more.
        4 * k.ramp(t, hides + 0.03, hides + 0.05) +
        5 * k.ramp(t, hides + 0.085, hides + 0.105);
      const chews =
        k.hold(t, 0.1, 0.115, caught - 0.015, caught) +
        0.9 * k.hold(t, 0.55, 0.57, 0.66, 0.68) +
        k.hold(t, hides + 0.1, hides + 0.12, 0.96, 0.98);
      const jaw = chews * k.swing(t, 17);
      const strip =
        k.ramp(t, 0.185, 0.2) *
        (1 - 0.3 * k.ramp(t, 0.21, 0.265)) *
        (1 - k.ramp(t, gulps, gulps + 0.025));
      const gasp = k.hold(t, caught, caught + 0.015, tells - 0.03, tells);
      const full =
        k.hold(t, 0.085, 0.11, gulps + 0.01, gulps + 0.05) +
        k.hold(t, hides + 0.04, hides + 0.06, 0.965, 0.99);
      const talk = swell(k, t, tells, tells + 0.06) * (1 - k.ramp(t, hides - 0.02, hides + 0.01));
      const fresh = k.pop(t, back, back + 0.04);
      const bite =
        k.beat(t, 0.05, 0.115) +
        k.beat(t, 0.14, 0.21) +
        1.2 * k.beat(t, hides + 0.01, hides + 0.07) +
        1.2 * k.beat(t, hides + 0.065, hides + 0.13);
      const look = [
        track(k, t, [
          [0, 0.8],
          [0.012, -0.9],
          [0.04, -0.9],
          [0.055, 0.8],
          [caught, 0.8],
          [caught + 0.02, 0],
          [0.34, 0],
          [0.36, -1],
          [tells - 0.01, -1],
          [tells + 0.03, 0.7],
          [0.7, 0.7],
          [0.72, -0.9],
          [hides - 0.01, -0.9],
          [hides + 0.01, 0.8],
        ]),
        track(k, t, [
          [0, 0.2],
          [0.04, 0.2],
          [0.055, 0.9],
          [caught, 0.9],
          [caught + 0.02, 0],
          [0.7, -0.1],
          [hides, -0.1],
          [hides + 0.02, 0.9],
          [back, 0.9],
          [back + 0.03, 0.2],
        ]),
      ];
      const wiggle = 5 * k.shake(t, tells + 0.02, tells + 0.2, 3);
      const sweat = k.span(t, 0.6, 0.78);
      const at = { x: 146, y: 128 };
      const desk = [286, 238];
      return (
        k.backdrop('butter') +
        k.gradient('wool', ['#fffdf8', '#f8eee0', '#dcc8b2']) +
        k.gradient('horn', ['#e9c48c', '#c8935a', '#94633a']) +
        k.gradient('hoof', ['#8a6350', '#5f4234', '#432c24']) +
        k.gradient('snout', ['#ffe3d4', '#fbcdb9', '#e9a48f']) +
        k.at(
          at.x,
          at.y + 1.3 * k.swing(t, 3),
          goat(k, {
            bite,
            jaw,
            full,
            strip,
            look,
            lid: 0.3 * (1 - gasp),
            gasp,
            smile: k.hold(t, tells, tells + 0.04, hides, hides + 0.02),
            droop: k.hold(t, tells, tells + 0.05, hides, hides + 0.03),
          })
        ) +
        k.solid(k.pill(240, 322, 540, 100, 10), 'wood', 8) +
        k.path('M-20 272H500V292H-20Z', '#ffffff', 0.2) +
        (eaten < 13.9 && t < back ? k.at(...desk, homework(k, eaten), { angle: 7 }) : '') +
        (t > back ? k.at(...desk, homework(k, 0), { angle: 7, scale: Math.max(0, fresh) }) : '') +
        limb(k, 'M62 250C52 282 74 296 104 290', '#3a775f', '#1f473f', 36) +
        k.solid(k.pill(116, 288, 34, 28, 9), 'hoof', 5) +
        limb(k, 'M176 264C186 298 212 296 231 276', '#3a775f', '#1f473f', 36) +
        k.at(239, 265, k.solid(k.pill(0, 0, 34, 28, 9), 'hoof', 5), { angle: -36 }) +
        (talk
          ? k.at(
              206,
              186,
              k.at(
                -206,
                -186,
                k.speech(
                  366,
                  90,
                  200,
                  138,
                  k.at(0, -4, guiltyDog(k), { scale: 1.06, angle: wiggle }),
                  { to: [204, 186] }
                )
              ),
              { scale: Math.max(0, talk) }
            )
          : '') +
        k.at(
          at.x + 66,
          at.y - 46 + 30 * sweat * sweat,
          k.path('M0-15C10-2 11 10 0 10C-11 10-10-2 0-15Z', 'sky') +
            k.line('M-4 1Q-4 5-1 6', '#ffffff', 2.5, 0.9),
          { scale: k.hold(sweat, 0, 0.2, 0.85, 1) }
        )
      );
    },
  },

  // Here comes the aeroplane! No, thank you. No. No!
  odmawiać: {
    ms: 6200,
    still: 0.62,
    draw(t, k) {
      const says = 0.47;
      const no = k.hold(t, says, says + 0.03, 0.86, 0.92);
      const shakes = k.hold(t, says, says + 0.02, 0.6, 0.63);
      const turn =
        track(k, t, [
          [0, 0.35],
          [0.12, 0.5],
          [0.17, -1],
          [0.25, -1],
          [0.3, 0.5],
          [0.4, 0.5],
          [0.45, -0.3],
          [says, -0.5],
          [0.63, -0.75],
          [0.86, -0.75],
          [0.94, 0.35],
        ]) *
          (1 - shakes) +
        shakes * 1.05 * Math.sin((2 * Math.PI * 3 * (t - says)) / 0.15);
      // It looks forward to its dinner until it sees what there is.
      const tight = track(k, t, [
        [0, -1],
        [0.05, -1],
        [0.12, 0.2],
        [0.16, 1],
        [0.92, 1],
        [1, -1],
      ]);
      const cross = k.hold(t, 0.13, 0.17, 0.9, 0.98);
      const shut = k.hold(t, says - 0.01, says + 0.01, 0.66, 0.68);
      const look = [
        track(k, t, [
          [0, 0.9],
          [0.14, 0.9],
          [0.18, -0.9],
          [0.24, -0.9],
          [0.29, 0.8],
          [0.42, 0.8],
          [0.66, -0.9],
          [0.88, -0.9],
          [0.95, 0.9],
        ]),
        track(k, t, [
          [0, 0.1],
          [0.3, 0.1],
          [0.36, -0.8],
          [0.42, 0.2],
          [0.95, 0.1],
        ]),
      ];
      // Straight on, back, once around in the air, and once more. Then it gives up.
      const loop = 2 * Math.PI * k.ramp(t, 0.24, 0.4);
      const x =
        track(k, t, [
          [0, 640],
          [0.13, 326],
          [0.18, 336],
          [0.24, 398],
          [0.4, 398],
          [0.445, 324],
          [0.5, 350],
          [0.58, 354],
          [0.8, 358],
          [0.95, 640],
        ]) -
        52 * Math.sin(loop);
      const y =
        track(k, t, [
          [0, 180],
          [0.13, 194],
          [0.24, 194],
          [0.4, 194],
          [0.445, 200],
          [0.6, 210],
          [0.8, 220],
          [0.95, 226],
        ]) -
        50 * (1 - Math.cos(loop));
      const droops = 16 * k.ramp(t, 0.58, 0.72) * (1 - k.ramp(t, 0.96, 1));
      const roll = -20 * Math.sin(loop) - droops;
      const stop = k.pop(t, says, says + 0.05) * (1 - k.ramp(t, 0.86, 0.91));
      const at = [172, 142];
      const bump = 5 * k.shake(t, 0.13, 0.2, 2) + 5 * k.shake(t, 0.445, 0.5, 2);
      const hand = [k.lerp(118, 116, stop), k.lerp(140, 34, stop)];
      return (
        k.backdrop('peach') +
        k.gradient('hide', ['#cdbdea', '#a48fce', '#7a64a8']) +
        k.gradient('muzzle', ['#e9dcf6', '#cdb8e6', '#a68cc9']) +
        k.solid('M74 130C74 84 104 70 172 70C240 70 270 84 270 130V300H74Z', 'wood', 9) +
        k.solid('M98 380L112 300H232L246 380Z', 'wood', 8) +
        k.at(
          at[0],
          at[1],
          k.solid('M-58 44C-92 62-100 110-96 160H96C100 110 92 62 58 44Z', 'hide', 10) +
            k.solid(
              'M-58 58C-30 88 30 88 58 58C68 100 50 142 0 146C-50 142-68 100-58 58Z',
              'paper',
              6
            ) +
            k.line('M-54 64C-28 94 28 94 54 64', 'teal', 7) +
            k.heart(0, 112, 15)
        ) +
        limb(k, 'M92 226C66 250 70 276 104 284', '#a996d2', '#7a64a8', 34) +
        k.at(at[0] + bump, at[1], hippo(k, { turn, look, shut, cross, tight }), {
          angle: 3 * turn,
        }) +
        k.solid(k.pill(172, 300, 262, 30, 14), 'cream', 7) +
        k.line('M58 294H130', '#ffffff', 6, 0.8) +
        k.at(x, y, plane(k, t), { angle: roll }) +
        k.hand(
          x + 122 * Math.cos((roll * Math.PI) / 180),
          y + 122 * Math.sin((roll * Math.PI) / 180),
          88,
          { pose: 'grab', angle: -72 + 0.4 * roll, skin: '#b8733f', sleeve: 'plum', cuff: 'cream' }
        ) +
        limb(
          k,
          k.d`M${at[0] + 72} ${at[1] + 82}Q${at[0] + 104} ${at[1] + 96} ${at[0] + hand[0]} ${at[1] + hand[1]}`,
          '#a996d2',
          '#7a64a8',
          34
        ) +
        k.at(
          at[0] + hand[0],
          at[1] + hand[1],
          k.solid(k.pill(0, 0, 44, 46, 20), 'hide', 6) +
            [-12, 0, 12]
              .map((dx) => k.oval(dx, -17 + Math.abs(dx) * 0.25, 5, 5.5, '#fbeaf2'))
              .join('')
        ) +
        (no > 0.02
          ? k.at(
              300,
              110,
              k.at(-300, -110, k.speech(396, 60, 114, 86, k.cross(0, 0, 33), { to: [286, 122] })),
              { scale: swell(k, t, says, says + 0.06) * (1 - k.ramp(t, 0.88, 0.92)) }
            )
          : '')
      );
    },
  },

  // You look like a ball! says the small one. So the big one puffs up, turns away, and now it does.
  'obrażać się': {
    ms: 6500,
    still: 0.785,
    draw(t, k) {
      const [says, puffs, turns, sorry, calm] = [0.1, 0.27, 0.36, 0.48, 0.86];
      const talk = k.pop(t, says, says + 0.05) * (1 - k.ramp(t, puffs + 0.02, puffs + 0.05));
      const puff = k.pop(t, puffs, puffs + 0.1) * (1 - k.ramp(t, calm, 0.96));
      const sulk = k.hold(t, puffs - 0.03, puffs, calm + 0.02, 0.96);
      const heading = -1 + 2 * k.hold(t, turns, turns + 0.06, calm + 0.03, calm + 0.09);
      // Hmpf. One look back at the flower, and hmpf again.
      const shut =
        k.hold(t, 0.4, 0.42, 0.55, 0.565) + k.hold(t, 0.73, 0.745, calm + 0.01, calm + 0.03);
      const nose =
        -9 * k.hold(t, 0.4, 0.45, 0.55, 0.58) - 9 * k.hold(t, 0.73, 0.77, calm, calm + 0.03);
      const hiss = k.hold(t, calm, calm + 0.01, 0.95, 0.97) * k.swing(t, 40);
      const float = 5 * k.swing(t, 2);
      const shove = k.hold(t, puffs + 0.02, puffs + 0.07, 0.42, 0.5);
      const fx = 96 - 40 * shove;
      const gift = k.pop(t, sorry, sorry + 0.06) * (1 - k.ramp(t, calm, calm + 0.04));
      const bubble = (x, y, r, from, high = 120) => {
        const u = k.after(t, from) / 0.4;
        return u < 1
          ? k.at(
              x + 5 * Math.sin(9 * u),
              y - high * u,
              k.oval(0, 0, r, r, '#ffffff', 0.35) +
                k.line(k.disc(0, 0, r), '#ffffff', 2.4, 0.8) +
                k.oval(-0.35 * r, -0.4 * r, 0.24 * r, 0.24 * r, '#ffffff'),
              { opacity: k.hold(u, 0, 0.1, 0.8, 1) }
            )
          : '';
      };
      const weed = (x, h, shift, tone) => {
        const s = 7 * k.swing(t, 2, shift);
        return k.line(
          k.d`M${x} 330C${x - 16} ${330 - 0.3 * h} ${x + 18 + s} ${330 - 0.6 * h} ${x + s} ${330 - h}`,
          tone,
          13
        );
      };
      const pic =
        k.path(k.disc(0, 0, 30), 'coral') +
        k.clip(
          k.disc(0, 0, 30),
          k.path('M0 0L-40-12V-50H6Z', 'paper') +
            k.path('M0 0L44-20V30Z', 'paper') +
            k.path('M0 0L-22 40H26Z', 'paper')
        ) +
        k.oval(0, 0, 6, 6, 'gold') +
        k.line('M-19-9Q-15-19-6-21', '#ffffff', 5, 0.8);
      const bloom =
        k.line('M0 0Q3-18 0-34', '#3f8f5e', 5) +
        range(6)
          .map((i) =>
            k.at(0, -40, k.solid('M0-5C-9-9-8-22 0-22C8-22 9-9 0-5Z', 'pink', 2), { angle: 60 * i })
          )
          .join('') +
        k.oval(0, -40, 6.5, 6.5, 'gold');
      return (
        k.backdrop('sky', { to: 'mint', by: 0.55 }) +
        k.gradient('puffer', ['#ffe07f', '#f9b93e', '#e88f2a']) +
        weed(438, 110, 0, '#4fae8d') +
        weed(462, 150, 0.3, '#3a9280') +
        weed(24, 90, 0.5, '#4fae8d') +
        k.at(
          300 + 5 * hiss,
          176 + float,
          puffer(k, t, { heading, puff, sulk, shut, look: [-0.95, 0.15] }),
          {
            angle: nose * heading,
          }
        ) +
        k.at(
          fx,
          236 - float,
          friend(k, t, {
            sorry: k.hold(t, puffs + 0.03, puffs + 0.06, calm + 0.03, 0.97),
            laugh: t > says && t < puffs ? 1 : 0,
            look: [0.8, -0.4],
          }),
          { angle: -14 * shove }
        ) +
        k.at(fx + 44, 236 - float, bloom, { scale: 1.15 * Math.max(0, gift), angle: 24 }) +
        (talk > 0.01
          ? k.at(120, 200, k.at(-120, -200, k.speech(118, 104, 116, 98, pic, { to: [128, 206] })), {
              scale: Math.max(0, talk),
            })
          : '') +
        bubble(424, 150, 9, 0.41) +
        bubble(440, 132, 6, 0.44) +
        bubble(424, 150, 9, 0.735) +
        bubble(440, 132, 6, 0.765) +
        // With the air goes the anger.
        [
          [392, 6, 0, 150],
          [404, 9, 0.02, 120],
          [386, 5, 0.035, 170],
          [410, 7, 0.05, 140],
          [396, 5, 0.065, 110],
        ]
          .map(([x, r, late, high]) => bubble(x, 178, r, calm + late, high))
          .join('') +
        bubble(40, 300, 6, 0.1, 200)
      );
    },
  },

  // Storks bring the babies. This one is an elephant. She pulls and pulls, and it does not move.
  'nie dam rady': {
    ms: 6500,
    still: 0.345,
    draw(t, k) {
      const paints =
        k.gradient('hide', ['#bccaea', '#96a8d6', '#6c7db0']) +
        k.gradient('cloth', ['#ffffff', '#fdf6ea', '#ecd8bd']);
      const [starts, stops] = [0.05, 0.47];
      // Three pulls, each one longer than the last. Then she is finished.
      const pull =
        0.75 * k.hold(t, 0.06, 0.1, 0.13, 0.155) +
        0.85 * k.hold(t, 0.18, 0.22, 0.26, 0.285) +
        k.hold(t, 0.31, 0.35, 0.44, 0.47);
      const flaps = Math.min(1, 2 * pull);
      const act =
        t < 0.52
          ? [
              'correct',
              track(k, t, [
                // Backwards from the end of her bow: she bends down to the bundle.
                [0, 1],
                [starts, 0.63],
                [stops, 0.63],
                [0.52, 1],
              ]) +
                0.045 * flaps * k.swing(t, 30),
            ]
          : [
              'try_again',
              track(k, t, [
                [0.52, 0],
                [0.6, 0.3],
                [0.85, 0.5],
                [0.985, 1],
              ]),
            ];
      const lady = {
        x: 118,
        y: 321,
        height: 238,
        lift: 26 * pull + 6 * flaps * k.swing(t, 30, 0.25),
        lean: -8 * pull + 2 * flaps * k.swing(t, 30),
      };
      const { mouth, voice, crown } = k.face('bociana', ...act, lady);
      const hangs = k.hold(t, 0.55, 0.6, 0.86, 0.9);
      const tip = [
        k.lerp(mouth.x, voice.x, 0.36) - 5 * hangs,
        k.lerp(mouth.y, voice.y, 0.36) + 10 * hangs,
      ];
      const holds = k.hold(t, 0.03, 0.05, 0.88, 0.94);
      const [kx, ky] = [k.lerp(244, tip[0], holds), k.lerp(198, tip[1], holds)];
      const slack = 1 - Math.min(1, 1.4 * pull);

      const [bx, by] = [350, 322];
      const cloth =
        k.d`M${kx - 4} ${ky - 5}C${k.lerp(kx, 268, 0.4)} ${k.lerp(ky, 208, 0.4) + 14 * slack} ${k.lerp(kx, 268, 0.8)} ${204 + 14 * slack} 278 208` +
        k.d`C300 234 392 238 420 206C434 192 451 202 453 220C467 262 462 ${by} ${bx} ${by}` +
        k.d`C256 ${by} 238 290 242 252C243 232 ${k.lerp(kx, 242, 0.6)} ${k.lerp(ky, 236, 0.75) + 16 * slack} ${kx - 2} ${ky + 9}C${kx - 14} ${ky + 6} ${kx - 14} ${ky - 6} ${kx - 4} ${ky - 5}Z`;
      const dots = [
        [272, 264],
        [312, 256],
        [355, 264],
        [398, 255],
        [434, 247],
        [292, 293],
        [336, 297],
        [380, 295],
        [420, 285],
      ].map(([x, y]) => k.disc(x, y, 6.5));
      const folds =
        k.d`M${kx + 10} ${ky + 5}Q${k.lerp(kx, 268, 0.6)} ${k.lerp(ky, 226, 0.7) + 14 * slack} 270 240` +
        k.d`M${kx + 9} ${ky + 9}Q${k.lerp(kx, 252, 0.6)} ${k.lerp(ky, 232, 0.7) + 15 * slack} 252 250`;
      const knot =
        k.solid('M0 0C-8-14-24-14-24-4C-24 5-9 6 0 0Z', 'cloth', 2) +
        k.solid('M0 0C-2 14-14 22-20 15C-24 8-10 0 0 0Z', 'cloth', 2) +
        k.solid(k.disc(0, 0, 8), 'cloth', 2.5);

      // It has a good time. Then it feels sorry for her, and pats her on the head.
      const pats = k.hold(t, 0.62, 0.67, 0.84, 0.89);
      const head = [bx - 2, 157 + 2 * pull * k.swing(t, 30)];
      const merry = [
        [-34, 56],
        [-84, 58],
        [-90, 6 + 9 * k.swing(t, 9)],
      ];
      const kind = [
        [-60, 74],
        [-104, -96],
        [crown.x - head[0] + 6, crown.y - head[1] - 6 - 12 * Math.abs(k.swing(t, 8))],
      ];
      const way = merry.map((p, i) => p.map((v, j) => k.lerp(v, kind[i][j], pats)));
      const [face, trunk] = elephant(k, {
        joy: k.hold(t, 0.09, 0.1, 0.44, 0.45),
        look: [-0.9, 0],
        way,
        flap: k.swing(t, 5),
      });
      const paw = (x) =>
        k.solid(k.pill(x, 213, 40, 30, 14), 'hide', 5) +
        k.line(k.d`M${x - 9} 220v4M${x} 222v4M${x + 9} 220v4`, '#eef1fb', 5);

      // Sweat flies off her head on all sides, its round end first.
      const drops = [-1.35, -0.45, 0.4, -0.95, 0, -1.2, 0.5, -0.6, -1, 0.1].map((a, i) => {
        const u = k.after(t, 0.07 + 0.041 * i) / 0.14;
        const far = 34 + 40 * Math.sqrt(u);
        const drop =
          k.path('M0-12C8-2 9 8 0 8C-9 8-8-2 0-12Z', 'blue') +
          k.line('M3-1Q3-4 1-5', '#ffffff', 2, 0.9);
        return u < 1
          ? k.at(
              crown.x - 6 + far * Math.sin(a),
              crown.y + 26 - far * Math.cos(a) + 26 * u * u,
              drop,
              {
                angle: 180 + (180 / Math.PI) * a,
                scale: 0.8 + 0.3 * ((i * 0.618) % 1),
                opacity: k.hold(u, 0, 0.15, 0.7, 1),
              }
            )
          : '';
      });
      return (
        k.backdrop('rose') +
        paints +
        k.shadow(bx, by, 124) +
        k.at(...head, face) +
        k.actor('bociana', ...act, lady) +
        k.solid(cloth, 'cloth', 10) +
        k.path(dots.join(''), 'pink') +
        k.line(folds, '#d9bb94', 4, 0.7) +
        k.at(kx, ky, knot, { angle: -30 }) +
        paw(306) +
        paw(398) +
        k.at(...head, trunk) +
        drops.join('')
      );
    },
  },
};
