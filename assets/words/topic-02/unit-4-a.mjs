/**
 * Unit 4, the first half: whose turn it is, who does it for whom, and what people say about it. The
 * creatures and things that only live here come first, word by word. Below, each picture starts with
 * its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
const both = (part) => part(-1) + part(1);
const range = (count) => [...Array(count).keys()];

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

// ---- na zmianę: a zebra, and how it gets its stripes ----

const coal = '#3b3554';
const hide =
  'M148 154C190 162 250 164 302 156C356 147 404 160 410 212C413 250 388 269 346 272C284 278 190 278 148 270C110 263 96 238 102 206C106 178 122 154 148 154Z';
// The bands of its coat: where the first one starts, and how wide they are. The light ones are odd.
const [bandFrom, bandWide] = [116, 24];
const bandMiddle = (i) => bandFrom + bandWide * (i + 0.5);

/** The edge of a band that starts at x, at the height y. It follows the round belly. */
const seam = (x, y) => x + 13 * Math.sin((Math.PI * (y - 152)) / 150);
/** Band `i` from the back down to `low`, with a round drop at its end. `more` makes it wider. */
function band(k, i, low, more = 0) {
  const [l, r] = [bandFrom + bandWide * i - more, bandFrom + bandWide * (i + 1) + more];
  const [top, middle] = [130, (130 + low) / 2];
  const bow = (x) => k.d`${2 * seam(x, middle) - (seam(x, top) + seam(x, low)) / 2} ${middle}`;
  const drop = low + 0.6 * (r - l);
  return k.d`M${seam(l, top)} ${top}Q${bow(l)} ${seam(l, low)} ${low}C${seam(l, low) + 2} ${drop} ${seam(r, low) - 2} ${drop} ${seam(r, low)} ${low}Q${bow(r)} ${seam(r, top)} ${top}Z`;
}

/** The head around the space between its eyes, 92 px wide, 180 px high. */
function zebraHead(
  k,
  { look = [0, 0], joy = 0, shut = 0, wide = 1, laugh = 0, puff = 0, flap = 0 }
) {
  const ear = (side) =>
    k.at(
      34 * side,
      -36,
      k.solid('M-14 6C-24-18-15-44 0-54C15-44 24-18 14 6Z', 'snow', 4) +
        k.path('M-8 0C-14-16-9-32 0-41C9-32 14-16 8 0Z', '#f7b3b0') +
        k.path(
          'M-17.4-24C-16-39-8-49 0-54C8-49 16-39 17.4-24C10-34 6-39 0-42C-6-39-10-34-17.4-24Z',
          coal
        ),
      { angle: side * (26 + 9 * flap) }
    );
  const cheek = 3 * puff;
  return (
    both(ear) +
    k.solid('M-18-40C-28-66-17-86 0-90C17-86 28-66 18-40Z', 'snow', 3) +
    k.line('M-10-46C-14-62-10-75-6-81M10-46C14-62 10-75 6-81', coal, 7.4) +
    k.solid(
      'M0-54C34-54 50-32 48-6C46 18 41 38 39 56C37 82 22 94 0 94C-22 94-37 82-39 56C-41 38-46 18-48-6C-50-32-34-54 0-54Z',
      'snow',
      7
    ) +
    // Its stripes: down the forehead, and across the cheeks.
    k.path(
      'M-5.4-54H5.4L2.6-17Q0-12-2.6-17ZM-20-51L-10.6-54L-8-23Q-10-18-12.6-23ZM20-51L10.6-54L8-23Q10-18 12.6-23Z' +
        'M-47 18Q-34 18-25 24Q-34 27-44 26ZM47 18Q34 18 25 24Q34 27 44 26Z' +
        'M-43 34Q-31 34-21 39Q-31 43-41 42ZM43 34Q31 34 21 39Q31 43 41 42Z' +
        'M-49-20Q-40-22-36-31L-44-37ZM49-20Q40-22 36-31L44-37Z',
      coal
    ) +
    k.solid(
      k.d`M0 42C27 42 ${44 + cheek} 52 ${45 + cheek} 70C${45 + cheek} 89 26 99 0 99C-26 99 ${-45 - cheek} 89 ${-45 - cheek} 70C${-44 - cheek} 52 -27 42 0 42Z`,
      'muzzle',
      6
    ) +
    both((side) => k.oval(18 * side, 58, 5, 6.4, '#2a2440')) +
    (laugh > 0.3
      ? k.path('M-24 74Q0 80 24 74Q21 94 0 94Q-21 94-24 74Z', throat) +
        k.path('M-19 75.4Q0 80 19 75.4L16.6 80Q0 84-16.6 80Z', '#fffaf0') +
        k.path('M-11 91Q0 83 11 91Q6 94 0 94Q-6 94-11 91Z', blush)
      : puff > 0.3
        ? k.line('M-9 80Q-4 76 0 80Q4 84 9 80', '#f3d9d6', 4)
        : k.line('M-16 77Q0 87 16 77', '#f3d9d6', 4)) +
    both((side) => k.oval(37 * side, 28, 8.6, 6.2, blush, 0.9)) +
    both((side) => eye(k, 22 * side, -1, 14.6, { look, joy, shut, wide }))
  );
}

/** A leg with its hoof at x y. */
function zebraLeg(k, x, y, tone, striped) {
  const way = k.d`M${x - 21} ${y - 92}H${x + 21}C${x + 20} ${y - 60} ${x + 15} ${y - 40} ${x + 17} ${y - 8}H${x - 17}C${x - 15} ${y - 40} ${x - 20} ${y - 60} ${x - 21} ${y - 92}Z`;
  const rings = [-56, -39, -22].map(
    (dy) => k.d`M${x - 26} ${y + dy}Q${x} ${y + dy + 9} ${x + 26} ${y + dy}`
  );
  return (
    k.solid(way, tone, 6) +
    (striped ? k.clip(way, k.line(rings.join(''), coal, 8)) : '') +
    k.solid(
      k.d`M${x - 19} ${y - 12}Q${x} ${y - 7} ${x + 19} ${y - 12}L${x + 22} ${y - 3}Q${x + 22} ${y + 1} ${x + 18} ${y + 1}H${x - 18}Q${x - 22} ${y + 1} ${x - 22} ${y - 3}Z`,
      'muzzle',
      3
    )
  );
}

/** The neck behind the head, with the mane on its far side. */
function zebraNeck(k) {
  const way = 'M116 224C100 196 84 150 80 92L128 60C130 104 142 140 176 158L180 224Z';
  const mane =
    'M110 38C132 42 148 70 151 98C154 126 166 144 188 154L176 168C146 156 130 126 126 96C123 78 118 60 106 56Z';
  return (
    k.solid(mane, 'snow', 3) +
    k.clip(mane, k.line('M116 76L160 52M128 112L172 88M146 144L190 118', coal, 13)) +
    k.solid(way, 'snow', 6) +
    k.clip(
      way,
      k.line('M96 120Q128 116 148 92M104 154Q140 150 162 122M112 188Q152 180 176 150', coal, 14)
    )
  );
}

/** A pot of paint that stands on 0 0, 52 px high with its handle. */
const paintPot = (k, tone) =>
  k.line('M-17-32C-17-54 17-54 17-32', '#8d99ab', 4) +
  k.solid('M-21-34H21L17 0Q16 4 12 4H-12Q-16 4-17 0Z', 'steel', 4) +
  k.oval(0, -34, 21, 6, '#eef2f5') +
  k.oval(0, -33.4, 17.4, 4.4, tone) +
  k.path('M-18-33Q-14-31-14-21Q-14-16-11-16Q-8.4-16-8.4-21V-31Z', tone);

/**
 * One of the two painters with its feet at x y. It looks to the right, or to the left with `flip` -1.
 * The pot hangs from its beak: `tip` 0…1 pours it out, `dangle` lets it swing.
 */
function painter(k, x, y, size, pose) {
  const { tone, dark, belly, paint, flip = 1, tip = 0, dangle = 0, wing = 0, lean = 0 } = pose;
  const {
    shut = 0,
    joy = 0,
    wide = 1,
    open = 0,
    look = [0.6, 0.4],
    spots = 0,
    sx = 1,
    sy = 1,
  } = pose;
  const s = size / 100;
  const pot = k.at(56, -4, k.at(-10, 0, paintPot(k, paint)), {
    angle: 84 * tip + 9 * dangle * (1 - tip),
  });
  const other = paint === coal ? '#ffffff' : coal;
  return k.at(
    x,
    y,
    k.line('M-6-14V-3M12-14V-3', '#c8641f', 6) +
      k.line('M-10-2H2M8-2H20', '#c8641f', 5) +
      k.at(
        0,
        -14,
        k.at(
          0,
          14,
          k.path(
            'M-22-48C-38-62-54-72-66-71C-73-66-70-55-60-49C-67-48-69-41-63-36C-52-31-38-28-24-26Z',
            dark
          ) +
            k.path(
              'M8-95C8-105 1-111-8-110C-5-106-5-102-7-99C-12-103-18-103-21-100C-16-97-13-93-11-88Z',
              dark
            ) +
            k.solid(
              'M-40-46C-42-82-16-99 8-98C34-97 45-80 43-58C41-28 26-9 0-9C-24-9-39-24-40-46Z',
              tone,
              6
            ) +
            k.path('M42-50C40-24 26-9 2-9C-10-10-14-18-10-28C-2-42 24-46 42-50Z', belly) +
            (spots > 0.01
              ? k.line(
                  'M-14-78v.1M4-34v.1M24-24v.1M-27-42v.1M-2-88v.1M34-46v.1',
                  other,
                  11 * spots
                ) + k.line('M-24-62v.1M14-44v.1M-8-20v.1', other, 7 * spots)
              : '') +
            k.at(38, -65, k.path('M-7 0C2 3 11 3 17 2C12 9 3 10-5 7Z', '#d66f22'), {
              angle: 14 * open,
            }) +
            k.at(38, -65, k.path('M-6-7C6-11 17-6 22 1C12 5 2 4-7 2C-8-1-8-4-6-7Z', 'orange'), {
              angle: -9 * open,
            }) +
            k.at(
              -16,
              -56,
              k.path('M4-6C-14-8-34 6-38 26C-20 30 4 24 10 6Q10-4 4-6Z', dark) +
                k.line('M-29 20C-19 20-9 15-4 8', '#ffffff', 2.6, 0.35),
              { angle: 62 * wing }
            ) +
            eye(k, 17, -74, 9.6, {
              look,
              shut,
              joy,
              wide,
              ink: paint === coal ? '#f1e9ff' : brown,
            }) +
            k.oval(7, -57, 6.6, 4.8, blush, 0.8)
        ),
        { angle: lean }
      ) +
      pot,
    { sx: flip * s * sx, sy: s * sy }
  );
}

/** How high the back of the zebra is at x. */
const ridge = (k, x) =>
  track(k, x / 480, [
    [150 / 480, 155],
    [240 / 480, 161],
    [340 / 480, 152],
    [385 / 480, 162],
    [405 / 480, 185],
  ]);

// ---- kolej: a board game, and a sloth who has to throw the dice ----

/** The claws of the sloth around 0 0. They point down. */
const claws = (k, spread = 1) =>
  [-1, 0, 1]
    .map((i) =>
      k.at(
        9 * i * spread,
        6,
        k.solid('M-5.4 0C-6.4 12-3 23 3 29C6.4 20 7.4 10 5.4 0Z', '#6d4d3e', 2),
        { angle: -9 * i * spread }
      )
    )
    .join('');

/**
 * A sloth behind a table. 0 0 is the middle of its face, its head is 156 px wide. `lid` lowers its
 * lids, `ask` 0…1 raises its brows, `joy` lets it laugh, `tilt` leans its head on a paw.
 */
function sloth(
  k,
  { look = [0, 0], lid = 0, shut = 0, wide = 1, ask = 0, joy = 0, tilt = 0, breath = 0 }
) {
  const patch = (side) =>
    k.path(
      k.d`M${side * 12} -6C${side * 12} -27 ${side * 38} -31 ${side * 51} -16C${side * 64} -2 ${side * 71} 20 ${side * 63} 31C${side * 51} 31 ${side * 46} 17 ${side * 34} 15C${side * 20} 14 ${side * 12} 6 ${side * 12} -6Z`,
      '#805a44'
    );
  const face =
    k.solid(
      'M0-66C48-66 80-40 82-2C84 16 92 26 96 34C86 34 80 38 74 42C58 60 30 66 0 66C-30 66-58 60-74 42C-80 38-86 34-96 34C-92 26-84 16-82-2C-80-40-48-66 0-66Z',
      'fur',
      8
    ) +
    k.solid(
      'M0-36C22-50 62-44 68-6C72 28 46 56 0 56C-46 56-72 28-68-6C-62-44-22-50 0-36Z',
      '#f8e6c8',
      5,
      '#c9a27c'
    ) +
    both(patch) +
    both((side) => k.oval(45 * side, 34, 11, 7.6, blush, 0.85)) +
    both((side) =>
      eye(k, 30 * side, -4, 14, {
        look,
        lid,
        shut,
        wide,
        joy,
        skin: '#94705a',
        ink: joy > 0.5 || shut > 0.7 ? '#fff0d8' : brown,
      })
    ) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 46} ${-27 - 5 * ask}Q${side * 31} ${-36 - 12 * ask} ${side * 17} ${-29 - 9 * ask}`
      ),
      '#4a2e22',
      5,
      ask > 0.02 ? 1 : 0.0
    ) +
    k.solid('M-15 13C-15 5 15 5 15 13C15 21 7 25 0 25C-7 25-15 21-15 13Z', '#4f3632', 3) +
    k.oval(-5, 11, 4.4, 2.4, '#ffffff', 0.45) +
    (joy > 0.5
      ? k.path('M-30 32Q0 42 30 32Q26 52 0 52Q-26 52-30 32Z', throat) +
        k.path('M-14 48Q0 39 14 48Q8 52 0 52Q-8 52-14 48Z', blush)
      : ask > 0.5
        ? k.oval(1, 38, 6.5, 6, throat)
        : k.line('M-34 29C-20 42 20 42 34 29', brown, 4.6)) +
    // The hair that nobody has cut for years.
    k.solid(
      'M4-78C-40-82-84-56-90-6C-92 8-94 14-98 20C-84 18-78 6-74-8C-68-26-52-36-34-38C-18-40-6-48 2-58C10-48 22-40 38-38C54-36 68-26 74-8C78 6 84 18 98 20C94 14 92 8 90-6C84-56 46-80 4-78Z',
      'mop',
      6
    ) +
    k.line(
      'M-20-70C-46-62-66-44-74-22M28-70C52-62 68-46 76-24M-6-72C-22-66-40-56-52-46M14-72C28-66 42-58 54-48',
      '#6d4c38',
      3.4,
      0.45
    );
  return (
    k.at(
      0,
      112,
      k.solid('M-92 24C-104-30-66-72 0-72C66-72 104-30 92 24Z', 'fur', 10) +
        k.path('M-46 24C-50-16-30-40 0-40C30-40 50-16 46 24Z', '#e6cba6', 0.75) +
        k.line('M-80-8L-86 12M-68-26L-78-6M80-8L86 12M68-26L78-6', '#7a583f', 4.4, 0.4),
      { sy: 1 + 0.02 * breath }
    ) + k.at(0, 1.5 * breath, face, { angle: tilt })
  );
}

/** One arm of the sloth: from its shoulder over the elbow to the paw. `turn` turns the claws. */
function slothArm(k, [sx, sy], [ex, ey], [hx, hy], turn, spread) {
  const way = k.d`M${sx} ${sy}Q${ex} ${ey} ${hx} ${hy}`;
  return (
    limb(k, way, '#b99470', '#86654b', 40) +
    k.at(hx, hy, claws(k, spread) + k.solid(k.disc(0, 0, 19), 'fur', 5), { angle: turn })
  );
}

const pips = {
  1: [[0, 0]],
  2: [
    [-1, -1],
    [1, 1],
  ],
  3: [
    [-1, -1],
    [0, 0],
    [1, 1],
  ],
  4: [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  5: [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  6: [
    [-1, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1],
  ],
};
/** A die around 0 0, 44 px wide. */
const die = (k, face) =>
  k.solid(
    k.soft(
      [
        [-22, -16],
        [-12, -28],
        [28, -28],
        [28, 12],
        [18, 24],
        [-22, 24],
      ],
      7
    ),
    '#f7e7cf',
    2,
    '#c9a27c'
  ) +
  k.path(
    k.soft(
      [
        [-22, -16],
        [18, -16],
        [18, 24],
        [-22, 24],
      ],
      7
    ),
    '#fffdf6'
  ) +
  k.path(
    k.soft(
      [
        [-19, -18],
        [-11, -27],
        [27, -27],
        [19, -18],
      ],
      4
    ),
    '#ffffff'
  ) +
  pips[face]
    .map(([a, b]) =>
      k.oval(
        -2 + 11 * a,
        4 + 11 * b,
        face === 1 ? 7 : 4.4,
        face === 1 ? 7 : 4.4,
        face === 1 ? 'red' : 'navy'
      )
    )
    .join('');

/** A pawn that stands on 0 0, 40 px high. */
const pawn = (k, tone) =>
  k.shadow(1, 0, 15) +
  k.solid('M-13 0Q-13-6-8-8C-5-14-5-20-5-26H5C5-20 5-14 8-8Q13-6 13 0Q0 5-13 0Z', tone, 3) +
  k.solid(k.disc(0, -30, 10), tone, 3) +
  k.oval(-3.4, -33.4, 2.8, 2.4, '#ffffff', 0.6);

/** The round table with the game on it, its middle at 0 0. */
function game(k) {
  const spots = range(16).map((i) => {
    const a = (i / 16) * 2 * Math.PI;
    return [146 * Math.cos(a), 39 * Math.sin(a)];
  });
  return (
    k.path(
      'M-222 6C-222 44-122 78 0 78C122 78 222 44 222 6V30C222 70 122 102 0 102C-122 102-222 70-222 30Z',
      '#4d3678'
    ) +
    k.oval(0, 6, 222, 72, '#6d4fa0') +
    k.oval(0, 0, 222, 70, 'plum') +
    k.oval(0, 6, 176, 54, '#4a1533', 0.2) +
    k.oval(0, 3, 176, 53, '#d9b98c') +
    k.oval(0, 0, 176, 52, 'cream') +
    spots
      .map(
        ([x, y], i) =>
          k.oval(x, y + 1.6, 14, 8, '#b98a5a', 0.45) +
          k.oval(x, y, 14, 7.6, ['coral', 'gold', 'teal', 'blue'][i % 4])
      )
      .join('')
  );
}

// ---- umówić się, że: a wolf, a piglet and one speech bubble for both ----

/** One bubble that comes out of two mouths, so it has two tails. `left` and `right` are their tips. */
function sharedBubble(k, x, y, w, h, icon, left, right) {
  const [a, b, r] = [w / 2, h / 2, 34];
  const tail = ([tx, ty], root) => {
    const [px, py] = [tx - x, ty - y];
    const bow = (vx) => k.d`${k.lerp(vx, px, 0.3)} ${k.lerp(b, py, 0.62)}`;
    return k.d`L${root + 15} ${b}Q${bow(root + 15)} ${px} ${py}Q${bow(root - 15)} ${root - 15} ${b}`;
  };
  const way = k.d`M${-a + r} ${-b}H${a - r}A${r} ${r} 0 0 1 ${a} ${-b + r}V${b - r}A${r} ${r} 0 0 1 ${a - r} ${b}${tail(right, 0.13 * a)}${tail(left, -0.57 * a)}L${-a + r} ${b}A${r} ${r} 0 0 1 ${-a} ${b - r}V${-b + r}A${r} ${r} 0 0 1 ${-a + r} ${-b}Z`;
  return k.at(x, y, k.at(4, 6, k.path(way, '#4a1533', 0.13)) + k.solid(way, 'paper', 4) + icon);
}

/** A carrot, 74 px long, around its middle, with its tip at the bottom. */
const carrot = (k) =>
  k.path(
    'M-2-24C-14-30-20-42-16-50C-8-48-4-42-3-36C-6-46-4-56 2-60C8-54 8-44 4-36C8-44 14-48 20-48C22-38 12-28 2-24Z',
    'leaf'
  ) +
  k.solid(
    'M0-28C12-30 18-22 16-12C13 8 7 26 1 36Q0 38-1 36C-7 26-13 8-16-12C-18-22-12-30 0-28Z',
    'orange',
    4
  ) +
  k.line('M-12-12H-4M13-2H6M-8 8H-2', '#c9601c', 3, 0.7) +
  k.line('M-9-20Q-6-23-2-23', '#ffe3bd', 3.4, 0.8);

/** The head of the piglet around 0 0, 100 px wide. It looks to the left. */
function pigletHead(k, { look = [0, 0], joy = 0, fright = 0, shut = 0, talk = 0 } = {}) {
  const ear = (side) =>
    k.solid(
      k.d`M${side * 18} -38C${side * 24} -58 ${side * 44} -66 ${side * 56} -58C${side * 60} -44 ${side * 54} -26 ${side * 40} -18Z`,
      'piggy',
      4
    ) +
    k.path(
      k.d`M${side * 28} -40C${side * 32} -50 ${side * 42} -55 ${side * 49} -51C${side * 50} -42 ${side * 46} -32 ${side * 39} -28Z`,
      '#e8788f'
    );
  return (
    both(ear) +
    k.solid(
      'M0-46C32-46 52-24 52 2C52 30 30 46 0 46C-30 46-52 30-52 2C-52-24-32-46 0-46Z',
      'piggy',
      7
    ) +
    both((side) => k.oval(-6 + 34 * side, 16, 9.4, 7, '#ff7f8c', 0.75)) +
    both((side) => eye(k, -8 + 21 * side, -8, 9.6, { look, joy, shut, wide: 1 + 0.25 * fright })) +
    k.line(
      both(
        (side) =>
          k.d`M${-8 + 29 * side} ${-25 - 2 * fright + 2 * joy}Q${-8 + 21 * side} ${-30 - 5 * fright} ${-8 + 12 * side} ${-26 - 6 * fright}`
      ),
      '#8a3550',
      4.6
    ) +
    k.solid(k.pill(-9, 12, 36, 25, 12), '#f78aa0', 4) +
    both((side) => k.oval(-9 + 7 * side, 12, 3.4, 5, '#a8405c')) +
    (talk > 0.4 || joy > 0.5
      ? k.path('M-20 29Q-8 34 4 28Q3 42-8 42Q-19 42-20 29Z', throat) +
        k.path('M-14 38Q-8 34-1 37Q-3 42-8 42Q-12 42-14 38Z', blush)
      : fright > 0.5
        ? k.oval(-8, 34, 6, 5.4, throat)
        : k.line('M-18 31Q-8 38 3 30', brown, 4))
  );
}

/** The rest of the piglet with its hooves at 0 0, in dungarees. */
const pigletBody = (k) =>
  k.line('M34-34C48-40 52-26 44-24C38-22 40-34 50-32', '#ea7c92', 5) +
  both(
    (side) =>
      k.solid(k.pill(15 * side, -10, 22, 22, 6), 'piggy', 3) +
      k.path(k.pill(15 * side, -3, 22, 9, 4), '#a8405c')
  ) +
  k.solid(
    'M0-88C24-88 40-66 40-42C40-20 24-12 0-12C-24-12-40-20-40-42C-40-66-24-88 0-88Z',
    'piggy',
    6
  ) +
  k.solid(
    'M-24-58H18C36-54 41-40 40-32C38-10 24-8 2-8C-22-8-38-12-40-34C-40-42-34-52-24-58Z',
    'blue',
    6
  ) +
  k.line('M-22-56L-28-76M16-56L20-78', 'blue', 8) +
  k.line('M-22-52v.1M15-52v.1', 'gold', 7);

/** A fork that points up, held at 0 0. */
const fork = (k) =>
  k.line('M0 34V-46', '#8d99ab', 8) +
  k.line('M-13-76V-60C-13-44 13-44 13-60V-76M0-76V-46', '#8d99ab', 6.4) +
  k.at(
    -1,
    -1,
    k.line('M0 34V-46', '#eef3f6', 4) +
      k.line('M-13-76V-60C-13-44 13-44 13-60V-76M0-76V-46', '#eef3f6', 3)
  );
/** A table knife that points up, held at 0 0. */
const knife = (k) =>
  k.solid(k.pill(0, 12, 11, 44, 5), 'wood', 3) +
  k.solid('M-6-8V-66Q-5-76 2-74C10-66 11-30 8-8Z', 'steel', 3);

/** Two paws that hold each other, around 0 0: grey fingers over a pink back, a pink thumb on top. */
const clasp = (k) =>
  k.solid('M16-13C4-18-12-16-16-4C-18 8-6 16 6 15C17 16 27 11 28 2C29-6 25-12 16-13Z', 'piggy', 3) +
  k.solid('M-18-13C-8-17-1-14 2-7C5 1 2 13-6 16C-14 19-24 17-28 9C-31 1-28-10-18-13Z', 'wolf', 4) +
  k.solid(k.pill(5, -5, 21, 9, 4.5), 'wolf', 2) +
  k.solid(k.pill(7, 3.4, 21, 9, 4.5), 'wolf', 2) +
  k.solid(k.pill(4, 11.6, 18, 8.4, 4.2), 'wolf', 2) +
  k.at(-6, -12, k.solid(k.pill(0, 0, 21, 10, 5), 'piggy', 2.4), { angle: -14 });

/** What they agree on: no piglets, yes carrots. `ban` and `yes` 0…1 draw the signs over them. */
const banned = (k, ban) =>
  k.at(0, 7, pigletHead(k), { scale: 0.56 }) +
  (ban > 0.01
    ? k.at(0, 2, k.line(k.disc(0, 0, 35), 'red', 8) + k.line('M-24-24L24 24', 'red', 8), {
        scale: 1.6 - 0.6 * ban,
        opacity: Math.min(1, 2 * ban),
      })
    : '');
const allowed = (k, yes) =>
  k.at(-6, 3, carrot(k), { angle: 30, scale: 0.92 }) +
  (yes > 0.01 ? k.check(24, 20, 21, 'leaf', yes) : '');

/**
 * The head of the wolf around 0 0, with its long muzzle to the right. `lick` 0…1 puts out its tongue,
 * `sour` pulls its mouth down, `sly` lowers its lids.
 */
function wolfHead(
  k,
  { look = [0.6, 0], lick = 0, sour = 0, sly = 0, shut = 0, talk = 0, chew = 0 }
) {
  const jaw = 5 * talk + 4 * chew;
  const lip = k.d`M92 9C78 ${17 - 3 * sour} 58 ${19 - 4 * sour} 42 ${22 - 2 * sour}Q32 ${23 + 3 * sour} ${28 - 2 * sour} ${14 + 14 * sour}`;
  return (
    k.solid('M8-44L26-93Q31-100 35-92L43-34Z', 'wolfdark', 4) +
    k.solid(
      k.d`M26 18C46 22 70 ${17 + jaw} 82 ${12 + jaw}C86 ${24 + jaw} 72 ${36 + jaw} 50 ${38 + jaw}C34 ${40 + jaw} 22 34 26 18Z`,
      'wolfpale',
      3
    ) +
    (talk + chew > 0.1
      ? k.path(
          k.d`M34 18C50 20 70 14 84 10L80 ${17 + jaw}C66 ${25 + jaw} 48 ${28 + jaw} 34 26Z`,
          throat
        )
      : '') +
    (lick > 0.02
      ? k.line(
          k.d`M62 20C70 ${22 + 8 * lick} ${74 + 14 * lick} ${26 + 8 * lick} ${70 + 20 * lick} ${24 + 2 * lick}`,
          '#d9584f',
          15
        ) +
        k.line(
          k.d`M62 19C70 ${21 + 8 * lick} ${74 + 14 * lick} ${25 + 8 * lick} ${70 + 20 * lick} ${23 + 2 * lick}`,
          '#ff8a80',
          10
        )
      : '') +
    k.solid(
      'M-46 6C-50-30-26-54 6-52C28-51 40-40 48-28C64-26 84-22 94-14C103-7 102 7 92 11C74 18 52 20 40 24C30 44 8 53-12 49L-22 58L-28 45L-43 50L-41 35L-56 33L-46 21C-47 17-46 12-46 6Z',
      'wolf',
      6
    ) +
    k.path(
      'M99-2C92 12 72 16 50 19C40 24 34 36 18 40C0 44-20 36-20 20C-20 8-6 4 8 2C36 0 70 6 99-2Z',
      'wolfpale'
    ) +
    k.solid('M-36-32L-45-91Q-43-99-36-94L2-50C-14-50-28-42-36-32Z', 'wolf', 4) +
    k.path('M-31-44L-36-80L-12-52C-20-50-26-48-31-44Z', '#e59a9a') +
    k.path('M44-29C58-27 76-24 88-18L84-10C70-14 56-16 44-16Z', '#ffffff', 0.18) +
    k.oval(-20, 14, 11, 7.6, blush, 0.6) +
    eye(k, 34, -20, 10, { look, shut, lid: 0.36 * sly, slant: 0.35 * sly, skin: '#7a85ad' }) +
    eye(k, 6, -16, 12.4, { look, shut, lid: 0.36 * sly, slant: 0.35 * sly, skin: '#8590b6' }) +
    k.line(
      k.d`M-9 ${-34 - 6 * sour - 4 * sly}Q4 ${-40 - 2 * sour} 17 ${-32 + 4 * sly - 4 * sour}M29 ${-33 + 4 * sly - 4 * sour}Q36 ${-39 - 2 * sour} 46 ${-34 - 5 * sour}`,
      '#343c62',
      6
    ) +
    k.line(lip, brown, 4) +
    k.path('M74 15L79 25L84 12ZM54 19L58 27L63 18Z', '#fffdf4') +
    k.solid('M86-17C96-20 106-14 105-5C104 3 94 5 89-1C85-6 82-14 86-17Z', brown, 2) +
    k.oval(93, -12, 4.4, 2.4, '#ffffff', 0.6)
  );
}

/** The body of the wolf with its feet at 0 0 and its neck at -6 -112, with a napkin. */
const wolfBody = (k, sway) =>
  k.at(
    -26,
    -40,
    k.solid(
      'M6 10C-20 22-52 8-62-20C-68-40-58-56-50-64C-48-48-38-34-22-26C-6-20 10-14 6 10Z',
      'wolfdark',
      5
    ) + k.path('M-50-64C-48-48-41-37-30-30L-44-24C-54-34-58-52-50-64Z', 'wolfpale'),
    { angle: 5 * sway }
  ) +
  both((side) =>
    k.solid(
      k.d`M${20 * side - 14} -36H${20 * side + 13}V-15C${20 * side + 22} -15 ${20 * side + 28} -10 ${20 * side + 28} -4Q${20 * side + 28} 1 ${20 * side + 22} 1H${20 * side - 10}Q${20 * side - 15} 1 ${20 * side - 15} -5Z`,
      'wolf',
      4
    )
  ) +
  k.solid(
    'M-6-122C22-122 40-96 41-64C42-36 28-20 0-20C-28-20-42-36-41-64C-40-96-30-122-6-122Z',
    'wolf',
    7
  ) +
  k.path(
    'M6-104C24-100 30-80 29-60C28-40 18-30 4-30C-10-30-20-40-20-60C-20-82-8-106 6-104Z',
    'wolfpale'
  );

/** A napkin around the neck, with its knot at 0 0. */
const napkin = (k) =>
  k.solid(
    'M-34-10C-14 2 18 2 38-12L40 0C30 18 22 32 8 46Q4 49 0 46C-14 34-28 18-36 2Z',
    'paper',
    4
  ) + k.line('M-16 6v.1M4 8v.1M24 4v.1M-6 20v.1M14 20v.1M4 34v.1', 'red', 6.4);

// ---- zamienić się: a snail, a bird and their homes ----

/** The house of the bird on 0 0, 136 px high. `inside` is art around 0 0 behind the round hole. */
const birdhouse = (k, inside = '') =>
  k.solid('M-46-78L0-118L46-78V-6Q46 0 40 0H-40Q-46 0-46-6Z', 'gold', 7) +
  k.line('M-44-54H-30M28-30H44M-44-20H-24M30-66H44', '#c98a2a', 3, 0.45) +
  k.inset(k.disc(0, -52, 25), '#5b3040', 5, k.at(0, -52, inside)) +
  k.line(k.disc(0, -52, 25), '#fff0c4', 5) +
  k.line('M0-12V-13', '#8a4a2a', 13) +
  k.line('M0-14V-15', '#c57f46', 9) +
  k.solid(
    'M-3-136Q0-139 3-136L62-83Q67-77 61-71L55-66Q51-63 47-67L0-108L-47-67Q-51-63-55-66L-61-71Q-67-77-62-83Z',
    'blue',
    6
  ) +
  k.line('M-46-86L-8-120', '#d5e8ff', 5, 0.75);

/** The house of the snail on 0 0, 122 px high. `open` 0…1 shows its door, `inside` is art in there. */
const spiralHouse = (k, open = 0, inside = '') =>
  k.solid(
    'M-66-54C-68-96-36-124 4-122C44-120 70-92 68-54C67-30 58-12 40-2Q36 0 30 0H-34Q-40 0-46-6C-58-16-65-32-66-54Z',
    'teal',
    8
  ) +
  k.line(
    'M46-14C62-46 48-98 4-102C-32-104-50-74-44-48C-38-24-8-16 12-28C30-40 26-66 8-70C-8-72-18-58-10-48',
    '#1f6f78',
    6.4,
    0.6
  ) +
  k.at(
    -2,
    -2.4,
    k.line(
      'M46-14C62-46 48-98 4-102C-32-104-50-74-44-48C-38-24-8-16 12-28C30-40 26-66 8-70C-8-72-18-58-10-48',
      '#c9f4ea',
      4.4,
      0.9
    )
  ) +
  k.line('M-52-78C-46-94-34-106-18-111', '#ffffff', 6, 0.6) +
  (open > 0.02
    ? k.at(
        24,
        -28,
        k.inset(
          'M-34 4C-34-20-14-32 8-30C28-28 38-12 35 8C33 22 22 28 4 28H-14C-28 28-34 18-34 4Z',
          '#23505f',
          5,
          inside
        ),
        { scale: open }
      )
    : '');

/** An eye of the snail at tx ty on its stalk, which starts at x y. */
const stalkEye = (k, [x, y], [tx, ty], options) =>
  limb(
    k,
    k.d`M${x} ${y}Q${k.lerp(x, tx, 0.2)} ${k.lerp(y, ty, 0.55)} ${tx} ${ty + 6}`,
    '#f9cd8f',
    '#d08a48',
    13
  ) +
  k.solid(k.disc(tx, ty, 17), 'slug', 4) +
  eye(k, tx - 1, ty, 12.4, options);

/**
 * The snail with the middle of its foot at 0 0. It looks to the left. `press` 0…1 squeezes it, `look`
 * moves its eyes on their stalks, `wink` shuts the near one.
 */
function snail(k, t, { look, joy = 0, wink = 0, shut = 0, press = 0 }) {
  const top = (x, i) => [
    x + 8 * look[0] + 2 * k.swing(t, 2, 0.3 * i),
    -160 + 7 * look[1] + 44 * press + 2 * k.swing(t, 3, 0.4 * i),
  ];
  return (
    stalkEye(k, [-114, -96], top(-123, 0), { look, joy, shut }) +
    stalkEye(k, [-84, -96], top(-73, 1), { look, joy, shut: Math.max(shut, wink) }) +
    k.solid(
      'M122 0C106-4 92-28 66-36L-34-36C-56-38-62-54-62-76C-62-102-78-116-100-116C-124-116-139-98-138-72C-137-42-130-18-114-6C-108-1-100 0-92 0Z',
      'slug',
      7
    ) +
    k.path(
      'M-116-104C-130-94-134-70-129-44C-126-24-118-8-106-3C-114-30-116-70-104-98Q-108-108-116-104Z',
      '#fff3d6',
      0.55
    ) +
    k.line('M-20-14H4M30-15H48', '#d08a48', 4, 0.5) +
    k.oval(-84, -70, 11, 8, blush, 0.85) +
    (joy > 0.5
      ? k.path('M-128-72Q-116-66-102-74Q-103-55-115-55Q-127-56-128-72Z', throat) +
        k.path('M-122-61Q-116-66-109-62Q-111-55-115-55Q-120-55-122-61Z', blush)
      : k.line('M-127-70Q-115-61-103-71', brown, 4.6))
  );
}

/** The post of the birdhouse. Its board is at 0 -124. */
const post = (k) =>
  k.solid(k.pill(0, -56, 17, 124, 5), 'wood', 4) + k.solid(k.pill(0, -118, 118, 13, 6), 'wood', 4);

// ---- za mnie: a rooster who sleeps in, and the one who crows for him ----

/** A red rubber glove, blown up, for the crown of a boar: a comb. In hundredths of his height. */
const gloveComb = (k, sway = 0) => {
  const finger = (x, y, long, wide, angle) =>
    k.at(
      x,
      y,
      k.solid(
        k.d`M${-wide / 2} 4V${-long + wide / 2}A${wide / 2} ${wide / 2} 0 0 1 ${wide / 2} ${-long + wide / 2}V4Z`,
        'red',
        [1.6, 0.6]
      ) + k.line(k.d`M${-0.22 * wide} ${-long + 0.6 * wide}V${-0.45 * long}`, '#ffffff', 1.3, 0.5),
      { angle: angle + 5 * sway }
    );
  return (
    finger(-9.6, -8, 13, 8.6, -34) +
    finger(9.8, -9, 14, 8.6, 30) +
    finger(-3.6, -13, 14, 8.8, -10) +
    finger(4.6, -13, 14.4, 8.8, 9) +
    k.solid('M-11 1C-16-5-16-14-11-18C-5-21 6-21 11-18C16-14 15-5 10 1Z', 'red', [2, 1.6]) +
    k.line('M-10.6-12Q-10-15-7-16', '#ffffff', 1.5, 0.5) +
    k.solid(k.pill(-0.4, 2, 24, 5.6, 2.8), 'coral', [1.2, 1.2])
  );
};

/** The tail of a rooster, real or borrowed, with its root at 0 0. Its plumes bow to the left. */
const cockTail = (k, sway = 0) =>
  [
    ['blue', 24, 1.06],
    ['teal', 2, 1.1],
    ['gold', -20, 1],
    ['coral', -42, 0.86],
  ]
    .map(([tone, angle, scale], i) =>
      k.at(
        0,
        0,
        k.solid(
          'M9 0C2-38-14-82-48-84C-70-85-82-64-78-42C-72-55-62-59-52-55C-34-48-22-22-9 5Q4 14 9 0Z',
          tone,
          [3, 4]
        ) + k.line('M-3-8C-12-40-26-66-48-70', '#ffffff', 2.6, 0.35),
        { angle: angle + sway * (3 + i), scale }
      )
    )
    .join('');

/** The head of the rooster around its middle. It looks to the left, and its neck goes down. */
function roosterHead(k, { snore = 0, peep = 0, joy = 0 }) {
  return (
    k.solid(
      'M-15-20C-30-34-18-48-8-38C-10-56 14-58 14-40C26-52 42-40 32-24C40-22 40-8 28-8C14-8-6-8-15-20Z',
      'red',
      4
    ) +
    k.solid(
      'M-27 0C-29-21-13-32 6-30C27-28 36-10 36 8C37 20 38 30 42 40L28 40L20 50L8 42L-6 50C-8 40-24 22-27 0Z',
      'golden',
      6
    ) +
    k.line('M23 24Q23 32 27 39M5 26Q5 35 8 42', '#a85f22', 3.4, 0.45) +
    k.at(-19, 5, k.path('M4-4C-8-4-22 0-28 7C-20 15-4 14 6 10Z', '#c9622a'), {
      angle: -24 * snore,
    }) +
    k.solid('M-18 10C-30 18-30 38-19 40C-8 41-4 22-8 11Z', 'red', 3) +
    k.solid('M-19-10C-34-12-48-4-54 6C-44 9-30 9-17 8C-12 2-13-7-19-10Z', '#ffc64a', 3) +
    k.oval(8, 15, 8, 6, blush, 0.9) +
    (peep > 0.4 ? eye(k, -3, -8, 9.4, { look: [-0.9, 0.2], joy }) : '') +
    k.at(
      0,
      -17 * peep,
      k.line('M10-9Q24-12 34-5', '#5a3f86', 5.4) +
        k.solid(
          'M-24-17C-14-21 8-21 14-15C18-6 16 4 7 6C0 7-3 4-6 4C-10 4-13 7-19 5C-26 1-28-9-24-17Z',
          'plum',
          3
        ) +
        k.line('M-20-6Q-15 0-10-6M-1-6Q4 0 9-6', '#fff6dc', 2.8),
      { angle: -8 * peep }
    )
  );
}

/** The bed with the rooster in it. 0 0 is on the ground under its middle, it is 232 px wide. */
function rooster(k, { snore = 0, peep = 0, thumb = 0, joy = 0, quake = 0, sway = 0 }) {
  const up = 3 * snore;
  const quilt = k.d`M-102 -20V-52C-100 ${-80 - up}-66 ${-90 - up}-28 ${-88 - up}C4 ${-86 - up} 26 ${-84 - up} 38 -64L44 -20Z`;
  const squares = range(4).flatMap((i) =>
    range(3).map((j) => ((i + j) % 2 ? k.d`M${-104 + 40 * i} ${-98 + 30 * j}h40v30h-40Z` : ''))
  );
  return (
    k.shadow(2, 0, 128, 0.8) +
    k.solid('M94 0V-112Q94-134 107-134Q120-134 120-112V0Z', 'wood', 5) +
    k.at(-94, -40, cockTail(k, sway), { scale: 0.72, angle: -12 }) +
    k.solid(k.pill(0, -26, 216, 30, 12), 'paper', 5) +
    k.at(
      66,
      -72,
      k.solid(
        'M-40 24C-50 6-46-26-34-34C-14-44 20-42 34-34C46-24 44 12 36 26C20 38-22 38-40 24Z',
        '#e3ecfb',
        6,
        '#8fa3cf'
      ),
      { angle: 6 }
    ) +
    k.at(56, -86 + 0.5 * quake, roosterHead(k, { snore, peep, joy }), {
      angle: 56 - 3 * snore,
      scale: 1.08,
    }) +
    k.solid(quilt, 'teal', 8) +
    k.clip(
      quilt,
      k.path(squares.join(''), '#ffffff', 0.24) +
        k.line('M-64-110V0M-24-110V0M16-110V0M-120-68H70M-120-38H70', '#ffffff', 2.6, 0.45)
    ) +
    k.solid(
      k.d`M8 ${-88 - up}C26 ${-88 - up} 40 -72 46 -54L52 -20H36L32 -50C28 -66 18 -74 2 -76Q-2 ${-87 - up} 8 ${-88 - up}Z`,
      'paper',
      4
    ) +
    // One wing lies on the blanket. It can say that all is well.
    k.at(
      6,
      -74 - up,
      k.solid(
        'M6-10C-8-18-32-14-46-3C-53 4-46 12-39 9C-41 16-32 21-25 16C-23 23-12 23-6 16C6 16 14 2 6-10Z',
        'golden',
        4
      ) + k.line('M-35 1Q-22-1-11-5M-26 9Q-15 7-6 3', '#a85f22', 2.8, 0.5),
      { angle: 84 * thumb }
    ) +
    k.solid('M-118 0V-80Q-118-94-108-94Q-98-94-98-80V0Z', 'wood', 4)
  );
}

/** A fence of two rails. The upper one sags by `sag` at x, where somebody stands on it. */
function fence(k, x, sag) {
  const stake = (px) =>
    k.solid(
      k.d`M${px - 11} 312V214Q${px - 11} 203 ${px} 201Q${px + 11} 203 ${px + 11} 214V312Z`,
      'paper',
      4
    );
  const wood = (way) => k.line(way, '#d3b795', 17) + k.at(-1, -2, k.line(way, '#fff6e6', 13));
  return (
    wood('M-20 274H500') +
    [16, 214, 412].map(stake).join('') +
    wood(
      k.d`M-20 236H${x - 100}C${x - 50} 236 ${x - 40} ${236 + sag} ${x} ${236 + sag}C${x + 40} ${236 + sag} ${x + 50} 236 ${x + 100} 236H500`
    )
  );
}

// ---- na zapas: a hamster and its cheeks ----

/** An acorn around 0 0, 34 px wide. */
const nut = (k) =>
  k.solid('M0 19C-13 15-19 5-17-5C-14-13 14-13 17-5C19 5 13 15 0 19Z', 'hazel', 4) +
  k.solid('M-18-3C-20-14-10-20 0-20C10-20 20-14 18-3Q9-8 0-7Q-9-8-18-3Z', '#e6bd84', 3) +
  k.line('M0-20V-23', '#a8703f', 4) +
  k.line('M-9 3Q-8 8-5 11', '#ffd9a8', 3, 0.8);

/** What it thinks of all the time: a snowman, around 0 0. */
const winter = (k) =>
  k.oval(0, 34, 52, 11, '#ffffff') +
  k.solid(k.disc(0, 18, 18), '#ffffff', 4, '#9dbfe6') +
  k.solid(k.disc(0, -11, 13.5), '#ffffff', 3, '#9dbfe6') +
  k.path('M-12-19H12V-23H8V-34H-8V-23H-12Z', 'navy') +
  k.line('M-5-13v.1M5-13v.1M0 12v.1M0 21v.1', brown, 4) +
  k.path('M0-10L15-6L0-5Z', 'orange') +
  k.line('M-11 0Q0 5 11 0', 'red', 5.4) +
  k.line('M-40-14v.1M36-22v.1M-32 12v.1M40 8v.1M-24-32v.1', '#ffffff', 6.4);

// The nuts that show through a full cheek: [from its middle, down, size, turn, from which filling].
const lumps = [
  [0.02, 0.08, 1.12, -20, 0.24],
  [0.56, -0.2, 1, 35, 0.55],
  [0.42, 0.52, 0.96, 110, 0.86],
];
/**
 * A hamster that sits at 0 0 and looks at us, 230 px high. `left` and `right` 0…1 fill its cheeks,
 * `open` opens its mouth, `hold` 0…1 lifts its paws to it, `press` 0…1 squeezes its eyes, `cross` lets
 * them look at its nose.
 */
function hamster(
  k,
  { left, right, look, open = 0, hold = 0, joy = 0, press = 0, wide = 1, cross = 0 }
) {
  const full = Math.max(left, right);
  const cheek = (side) => {
    const c = side < 0 ? left : right;
    const [x, y] = [side * (44 + 62 * c), -106 + 6 * c];
    const [rx, ry] = [34 + 60 * c, 30 + 47 * c];
    const at = (a, b) => k.d`${x + side * a * rx} ${y + b * ry}`;
    const way = `M${at(0, -1)}C${at(0.62, -1)} ${at(1, -0.5)} ${at(1, 0.08)}C${at(1, 0.68)} ${at(0.56, 1)} ${at(0, 1)}C${at(-0.6, 1)} ${at(-1, 0.6)} ${at(-1, 0)}C${at(-1, -0.6)} ${at(-0.6, -1)} ${at(0, -1)}Z`;
    // Every nut makes a bump and shines through a little.
    const bumps = lumps.map(([dx, dy, size, turn, from]) => {
      const r = 25 * size * k.ramp(c, from, from + 0.12);
      const [bx, by] = [x + side * dx * rx, y + dy * ry];
      return r > 1
        ? k.oval(bx + 2.6, by + 3.6, r, 0.96 * r, '#c98a5e', 0.3) +
            k.oval(bx, by, r, 0.96 * r, '#fdeedd', 0.9) +
            k.at(bx, by + 0.04 * r, nut(k), {
              angle: side * turn,
              scale: 0.041 * r,
              opacity: 0.42,
            }) +
            k.line(
              k.d`M${bx - 0.72 * r} ${by - 0.2 * r}Q${bx - 0.58 * r} ${by - 0.66 * r} ${bx - 0.12 * r} ${by - 0.76 * r}`,
              '#ffffff',
              0.13 * r + 1,
              0.9
            )
        : '';
    });
    return (
      k.solid(way, 'pouch', 7, '#d08f6a') +
      k.clip(way, bumps.join('')) +
      k.oval(x - side * (0.3 * rx - 10), y - 0.66 * ry, 12.5, 8.4, blush, 0.8)
    );
  };
  const ear = (side) =>
    k.solid(k.disc(56 * side, -202, 23), 'fur', 5) + k.oval(55 * side, -199, 13, 13, '#f5a39a');
  const hand = (side) => [side * k.lerp(32, 20, hold), k.lerp(-52, -96, hold)];
  const arm = (side) => {
    const [x, y] = hand(side);
    return limb(
      k,
      k.d`M${side * 78} -66Q${side * 62} ${k.lerp(-34, -56, hold)} ${x} ${y}`,
      '#f3a94e',
      '#c9772c',
      21
    );
  };
  const paw = (side) => {
    const [x, y] = hand(side);
    return (
      k.solid(k.disc(x, y, 11.5), '#f7b3a4', 3) +
      k.line(k.d`M${x - 3.6} ${y - 9}V${y - 4}M${x + 3.6} ${y - 9}V${y - 4}`, '#c97466', 2.4, 0.7)
    );
  };
  // Full cheeks push the eyes up and together.
  const [near, high] = [33 - 5 * full, -160 - 9 * full];
  const gaze = (side) => [k.lerp(look[0], -0.95 * side, cross), k.lerp(look[1], 0.9, cross)];
  return (
    both((side) => k.solid(k.pill(40 * side, -6, 52, 20, 10), '#f7b3a4', 4)) +
    both(ear) +
    k.solid(
      'M0-226C48-226 80-196 86-154C94-120 100-84 97-52C92-14 58 0 0 0C-58 0-92-14-97-52C-100-84-94-120-86-154C-80-196-48-226 0-226Z',
      'fur',
      10
    ) +
    k.path('M0-224C7-196 8-172 16-146H-16C-8-172-7-196 0-224Z', '#fff4e2') +
    k.path(
      'M0-84C36-84 60-66 60-40C60-14 36-4 0-4C-36-4-60-14-60-40C-60-66-36-84 0-84Z',
      '#fff4e2'
    ) +
    k.oval(0, -118, 46, 36, '#fff4e2') +
    both(arm) +
    both(cheek) +
    both((side) => eye(k, near * side, high, 15, { look: gaze(side), joy, shut: press, wide })) +
    k.line(
      both(
        (side) =>
          k.d`M${side * (near + 12)} ${high - 23}Q${side * near} ${high - 31 - 4 * cross} ${side * (near - 12)} ${high - 24 + 7 * press - 5 * cross}`
      ),
      '#8a4a1c',
      5.4
    ) +
    k.solid('M-9-140Q0-146 9-140Q7-130 0-129Q-7-130-9-140Z', '#e8738a', 2) +
    (open > 0.05
      ? k.oval(0, -113 + 2 * open, 8 + 8 * open, 4 + 11 * open, throat) +
        k.path('M-6-122H6V-115Q0-112-6-115Z', '#ffffff')
      : k.line('M-12-119Q-6-112 0-119Q6-112 12-119', brown, 4.2) +
        k.path('M-5-116H5V-109Q0-107-5-109Z', '#ffffff')) +
    both(paw)
  );
}

// Where the nuts lie: two piles of three. They are eaten in this order.
const store = [
  [62, 296, 12],
  [418, 296, -12],
  [86, 324, -16],
  [394, 324, 16],
  [40, 324, 8],
  [440, 324, -8],
];

// ---- dyżur: a family of meerkats at night ----

const mask = '#6a4030';
/** A nightcap on the crown of a meerkat at 0 0. Its tip hangs to the right. */
const nightcap = (k, tone) =>
  k.solid(
    'M-34 2C-34-24-14-42 8-42C30-42 44-26 50-4C52 4 46 8 42 4C36-8 32-12 26-14L34 2Z',
    tone,
    5
  ) +
  k.line('M-22-14L-4-34M-2-6L18-30', '#fff6dc', 5, 0.7) +
  k.solid(k.pill(0, 2, 76, 14, 7), 'paper', 3) +
  k.solid(k.disc(47, 5, 9), 'paper', 3);

/** The cap of whoever is on duty, on the crown at 0 0. */
const dutyCap = (k) =>
  k.solid('M-38-8C-48-30-24-44 0-44C24-44 48-30 38-8Q0-20-38-8Z', 'blue', 6) +
  k.solid('M-37-9Q0-22 37-9L36 5Q0-6-36 5Z', 'navy', 3) +
  k.solid('M-36 4Q0-7 36 4C34 14 16 16 0 14C-16 16-34 14-36 4Z', '#24284a', 3) +
  k.star(0, -26, 10, 'gold');

/**
 * The head of a meerkat around 0 0, 84 px wide. `turn` -1…1 turns it, `shut` closes its eyes, `lid`
 * lowers their lids, `yawn` opens its mouth. `hat` is art at its crown.
 */
function meerkatHead(
  k,
  { turn = 0, look = [0, 0], shut = 0, joy = 0, lid = 0, yawn = 0, wide = 1, hat = '' }
) {
  const [e, m] = [7 * turn, 11 * turn];
  return (
    both((side) => k.solid(k.disc(38 * side - 3 * turn, 2, 10), mask, 2)) +
    k.solid(
      'M0-40C26-40 42-22 41 0C40 22 22 34 0 36C-22 34-40 22-41 0C-42-22-26-40 0-40Z',
      'sandy',
      6
    ) +
    k.path(
      k.d`M${m} -4C${m + 12} -6 ${m + 22} 4 ${m + 20} 16C${m + 17} 28 ${m + 9} 34 ${m} 34C${m - 9} 34 ${m - 17} 28 ${m - 20} 16C${m - 22} 4 ${m - 12} -6 ${m} -4Z`,
      '#fff1d8'
    ) +
    both((side) => k.at(17 * side + e, -5, k.oval(0, 0, 13, 11.4, mask), { angle: 24 * side })) +
    both((side) =>
      eye(k, 16.6 * side + e, -5, 9, {
        look,
        shut,
        joy,
        lid,
        wide,
        skin: '#a8764c',
        ink: '#fff1d8',
      })
    ) +
    both((side) => k.oval(29 * side + 0.6 * e, 12, 6.4, 4.8, blush, 0.8)) +
    (yawn > 0.06
      ? k.oval(m, 23 + 2 * yawn, 5 + 4 * yawn, 2 + 7 * yawn, throat)
      : k.line(k.d`M${m - 7} 19Q${m - 3.5} 23 ${m} 19Q${m + 3.5} 23 ${m + 7} 19`, brown, 2.8)) +
    k.solid(
      k.d`M${m - 8} 8C${m - 8} 3 ${m + 8} 3 ${m + 8} 8C${m + 8} 13 ${m + 3} 15 ${m} 15C${m - 3} 15 ${m - 8} 13 ${m - 8} 8Z`,
      brown,
      1.6
    ) +
    k.at(-2 * turn, -30, hat, { angle: 4 * turn })
  );
}

/** Binoculars around 0 0, in front of two eyes. */
const binoculars = (k, gleam) =>
  k.solid(k.pill(0, -3, 22, 16, 5), 'navy', 3) +
  both(
    (side) =>
      k.solid(k.disc(20 * side, 0, 18), 'navy', 4) +
      k.solid(k.disc(20 * side, 0, 13), 'gold', 2) +
      k.path(k.disc(20 * side, 0, 10.6), '#3a6fb5') +
      k.path(k.disc(20 * side - 1.6, -1.6, 8), '#7fb6ea') +
      k.line(
        k.d`M${20 * side - 5} ${-1 - gleam}Q${20 * side - 4} -6 ${20 * side + 1} -6.6`,
        '#ffffff',
        3
      )
  );

/**
 * A meerkat that stands at 0 0, 160 px tall without its cap. `raise` 0…1 lifts the binoculars to its
 * eyes, `big` is their size. Without `gear` it has its paws free, and `up` 0…1 throws them into the air.
 */
function guard(k, { turn = 0, raise = 1, big = 1, gear = true, up = 0, gleam = 0, ...face }) {
  const [fur, dark] = ['#e6b47c', '#a8703f'];
  const [bx, by] = [9 * turn, k.lerp(-64, -124, raise)];
  const paw = (side) =>
    gear ? [bx + 34 * big * side, by + 6] : [side * k.lerp(34, 44, up), k.lerp(-50, -140, up)];
  const arm = (side) => {
    const [px, py] = paw(side);
    const elbow = gear ? k.lerp(-62, -86, raise) : k.lerp(-66, -96, up);
    return limb(k, k.d`M${24 * side} -84Q${48 * side} ${elbow} ${px} ${py}`, fur, dark, 14);
  };
  return (
    k.line('M10-10C34-2 48 2 62-8', dark, 13) +
    k.at(-1, -1.6, k.line('M10-10C34-2 48 2 62-8', fur, 9.4)) +
    k.path('M53-1C57-1 63-4 65-9C61-9 56-6 53-1Z', mask) +
    both((side) => k.solid(k.pill(17 * side, -5, 30, 14, 7), 'sandy', 3)) +
    k.solid(
      'M0-104C24-104 33-76 36-48C39-16 28-6 0-6C-28-6-39-16-36-48C-33-76-24-104 0-104Z',
      'sandy',
      7
    ) +
    k.path(
      'M0-88C15-88 21-66 22-44C23-20 15-13 0-13C-15-13-23-20-22-44C-21-66-15-88 0-88Z',
      '#fff1d8'
    ) +
    (gear
      ? k.line('M-17-88Q0-62 17-88', 'coral', 3) +
        k.at(2, -72, k.solid('M-10-5H8Q10-5 10-2V0H2A7 7 0 1 1-10-1Z', 'steel', 2))
      : '') +
    k.at(0, -121, meerkatHead(k, { turn, ...face })) +
    both(arm) +
    (gear
      ? k.at(
          -37,
          k.lerp(-73, -89, raise),
          k.solid(k.pill(0, 0, 21, 18, 5), 'red', 3) + k.line('M-3 0H4', '#fff6dc', 4),
          { angle: k.lerp(30, -30, raise) }
        ) + k.at(bx, by, binoculars(k, gleam), { scale: big })
      : '') +
    both((side) => k.solid(k.disc(...paw(side), 8.4), mask, 2))
  );
}

/** The blanket for the whole family, 220 px wide, with the middle of its upper edge at 0 0. */
function blanket(k, breath) {
  const way = k.d`M-110 6C-96 ${-10 - breath}-66 ${-8 - breath}-52 0C-38 ${-12 - breath}-14 ${-10 - breath} 0 0C16 ${-11 - breath} 40 ${-10 - breath} 54 1C70 ${-9 - breath} 96 ${-8 - breath} 110 8C121 30 122 50 118 61Q115 70 105 70H-105Q-115 70-118 61C-122 50-121 30-110 6Z`;
  return (
    k.solid(way, 'coral', 8) +
    k.clip(
      way,
      k.line('M-84-20L-92 80M-28-20L-32 80M30-20L34 80M84-20L94 80', '#fff0d0', 13, 0.85) +
        k.line('M-130 40Q0 26 130 40', '#fff0d0', 11, 0.6)
    )
  );
}

// ---- grafik: three flatmates, seven days ----

/** A drop of sweat around 0 0. */
const sweat = (k) =>
  k.path('M0-10C5-3 8 1 8 6C8 11 4 14 0 14C-4 14-8 11-8 6C-8 1-5-3 0-10Z', '#6fb7ec') +
  k.oval(-3, 5, 2, 3.4, '#ffffff', 0.8);

/**
 * The eyes of a portrait around x y: worried when it has to `work`, and behind sunglasses when it is
 * `free`.
 */
function portraitEyes(k, x, y, { free, work, look, blink }) {
  const lens = (side) =>
    k.solid(
      k.d`M${12 * side - 10} -6H${12 * side + 10}C${12 * side + 11} 4 ${12 * side + 6} 9 ${12 * side} 9C${12 * side - 6} 9 ${12 * side - 11} 4 ${12 * side - 10} -6Z`,
      'navy',
      2
    ) + k.line(k.d`M${12 * side - 5} 1L${12 * side - 1} -3`, '#aab4ea', 2.4);
  return (
    both((side) =>
      eye(k, x + 12 * side, y, 7.4, { look, shut: Math.max(blink, free), wide: 1 + 0.12 * work })
    ) +
    (free > 0.02
      ? k.at(x, y - 30 * (1 - free), k.line('M-22-5H22', '#24284a', 3.4) + both(lens), {
          opacity: Math.min(1, 2 * free),
        })
      : '')
  );
}
function portraitMouth(k, x, y, { free, work }) {
  if (free > 0.5)
    return k.path(
      k.d`M${x - 8} ${y - 2}Q${x} ${y + 2} ${x + 8} ${y - 2}Q${x + 7} ${y + 8} ${x} ${y + 8}Q${x - 7} ${y + 8} ${x - 8} ${y - 2}Z`,
      throat
    );
  const [end, middle] = [y + 5 * work, y + 5 - 7 * work];
  return k.line(k.d`M${x - 6} ${end}Q${x} ${middle} ${x + 6} ${end}`, brown, 3);
}

/** The three of them around 0 0, 66 px high. */
const portraits = [
  // Teodor with his beret and his glasses.
  (k, mood) =>
    both((side) => k.solid(k.disc(26 * side, -14, 7), '#a85424', 2)) +
    k.solid(
      'M0-27C20-27 32-14 32 4C32 22 18 31 0 31C-18 31-32 22-32 4C-32-14-20-27 0-27Z',
      '#cf6f2d',
      5
    ) +
    k.oval(0, 16, 19, 12, '#f4c98f') +
    k.solid('M-6 8C-6 4 6 4 6 8C6 12 2 13 0 13C-2 13-6 12-6 8Z', brown, 1) +
    portraitMouth(k, 0, 19, mood) +
    k.path('M-5 20H5V27H-5Z', '#fffdf4') +
    k.line('M0 20V26', '#d8c6a8', 1.4) +
    portraitEyes(k, 0, -3, mood) +
    (mood.free < 0.5
      ? k.line(k.disc(-12, -3, 10.6) + k.disc(12, -3, 10.6) + 'M-2-3H2', '#5b2d1c', 2.8)
      : '') +
    k.solid('M-31-13C-40-34-14-47 6-44C28-43 38-27 28-13C10-22-12-22-31-13Z', '#4a4450', 5) +
    k.line('M2-44L5-50', '#4a4450', 5),
  // Karolina with her headscarf.
  (k, mood) =>
    both((side) => k.solid(k.disc(27 * side, -8, 8), '#7a4526', 2)) +
    k.solid(
      'M0-27C20-27 32-14 32 4C32 22 18 31 0 31C-18 31-32 22-32 4C-32-14-20-27 0-27Z',
      '#8f5630',
      5
    ) +
    k.path(
      'M0-6C16-10 28 0 27 10C26 24 14 31 0 31C-14 31-26 24-27 10C-28 0-16-10 0-6Z',
      '#f6d5a8'
    ) +
    k.solid('M-6 8C-6 4 6 4 6 8C6 12 2 13 0 13C-2 13-6 12-6 8Z', brown, 1) +
    portraitMouth(k, 0, 19, mood) +
    k.line('M-20 12L-33 9M-20 17L-32 19M20 12L33 9M20 17L32 19', '#fff6e4', 1.8, 0.9) +
    portraitEyes(k, 0, -3, mood) +
    k.solid('M-33-6C-32-32-16-39 0-39C16-39 32-32 33-6C16-23-16-23-33-6Z', 'red', 4) +
    k.solid(
      'M-12-34C-26-50-38-44-34-34C-31-27-20-29-12-34ZM-11-35C-9-52 8-53 9-43C9-36-2-34-11-35Z',
      'red',
      3
    ) +
    k.line('M-20-22v.1M2-30v.1M21-23v.1M13-33v.1M-28-37v.1M3-45v.1', '#fff1dc', 5),
  // Szarlotka with her ears.
  (k, mood) =>
    both((side) =>
      k.solid(
        k.d`M${16 * side} -26C${34 * side} -34 ${48 * side} -14 ${46 * side} 10C${45 * side} 28 ${30 * side} 34 ${26 * side} 22C${24 * side} 8 ${26 * side} -8 ${16 * side} -26Z`,
        '#a84a1e',
        4
      )
    ) +
    k.solid(
      'M0-32C20-32 30-18 30 2C30 21 17 31 0 31C-17 31-30 21-30 2C-30-18-20-32 0-32Z',
      '#d9783a',
      5
    ) +
    k.path('M0-32C8-18 6-6 20 8C26 22 14 31 0 31C-14 31-26 22-20 8C-6-6-8-18 0-32Z', '#fff4e2') +
    k.solid('M-8 6C-8 1 8 1 8 6C8 11 3 13 0 13C-3 13-8 11-8 6Z', brown, 1) +
    portraitMouth(k, 0, 19, mood) +
    portraitEyes(k, 0, -6, mood),
];
const theirTones = ['blue', 'red', 'gold'];
const theirLight = ['#d3e8fb', '#ffd9d0', '#fff1c4'];
// Whose day it is, from Monday to Sunday.
const week = [0, 1, 2, 0, 1, 2, 0];

/** A mop around 0 0, 46 px high, white on the colour of its owner. */
const mop = (k) =>
  k.line('M0-22V6', '#fffaf0', 4.6) +
  k.path(
    'M-11 8Q0 0 11 8L13 21Q10 24 8 20Q5 25 2.6 21Q0 25-2.6 21Q-5 25-8 20Q-10 24-13 21Z',
    '#fffaf0'
  );

// ---- klatka schodowa: three flights of stairs, two doors and a banister ----

// Where the flights start and end: the left and the right landing, and how high the floors lie.
const [west, east] = [92, 388];
const floors = [336, 232, 128, 24];
const stepCount = 8;
/** The lower and the upper end of a flight. Even flights go up to the right, the others to the left. */
const ends = (i) => {
  const [from, to] = i % 2 ? [east, west] : [west, east];
  return [
    [from, floors[i]],
    [to, floors[i + 1]],
  ];
};

/** The lower half of the wall is painted, as in every old house. */
function dado(k, i) {
  const [[x0, y0], [x1, y1]] = ends(i);
  const out = i % 2 ? 100 : -100;
  const edge = k.d`M${x0 + out} ${y0 - 62}H${x0}L${x1} ${y1 - 62}H${x1 - out}`;
  return (
    k.path(k.d`${edge}V${y1}H${x1}L${x0} ${y0}H${x0 + out}Z`, 'dado') + k.line(edge, '#3f8f86', 4)
  );
}
/** The steps of a flight on their slab. */
function stairs(k, i) {
  const [[x0, y0], [x1, y1]] = ends(i);
  const [w, h] = [(x1 - x0) / stepCount, (y1 - y0) / stepCount];
  const all = range(stepCount);
  const teeth = all.map((n) => k.d`V${y0 + (n + 1) * h}H${x0 + (n + 1) * w}`).join('');
  const treads = all.map((n) => k.d`M${x0 + n * w} ${y0 + (n + 1) * h}h${w}`).join('');
  return (
    k.solid(
      k.d`M${x0} ${y0 + 10}${teeth}V${y1 + 17}L${x0 + 0.5 * w} ${y0 + 10}Z`,
      'stone',
      [0, 6]
    ) + k.line(treads, '#fffdf4', 5)
  );
}
/** The banister of a flight, 54 px above its steps. */
function banister(k, i) {
  const [[x0, y0], [x1, y1]] = ends(i);
  const h = (y1 - y0) / stepCount;
  const bars = range(stepCount + 1).map((n) => {
    const y = y0 + n * h;
    return k.d`M${k.lerp(x0, x1, n / stepCount)} ${y - 54}V${y}`;
  });
  const rail = k.d`M${x0} ${y0 - 54}L${x1} ${y1 - 54}`;
  return (
    k.line(bars.join(''), '#454a72', 4.6) +
    k.line(rail, '#8f3a2c', 12) +
    k.at(-0.6, -2, k.line(rail, '#d9704a', 7))
  );
}
const landing = (k, x, y) =>
  k.solid(k.pill(x, y + 8, 186, 18, 4), 'stone', [0, 6]) +
  k.line(k.d`M${x - 90} ${y}H${x + 90}`, '#fffdf4', 5);

/** The notice board of the house around 0 0. */
const notices = (k) =>
  k.at(3, 4, k.path(k.pill(0, 0, 80, 54, 6), '#4a1533', 0.13)) +
  k.solid(k.pill(0, 0, 80, 54, 6), 'wood', 4) +
  k.path(k.pill(0, 0, 68, 42, 3), '#e7bd86') +
  k.at(
    -18,
    -1,
    k.path(k.pill(0, 0, 22, 28, 2), '#fffdf4') + k.line('M-6-4H6M-6 2H3', '#a9a3a8', 2.4),
    { angle: -5 }
  ) +
  k.at(
    9,
    -4,
    k.path(k.pill(0, 0, 21, 21, 2), '#ffe08a') + k.line('M-5-1H5M-5 4H2', '#b98a3a', 2.4),
    { angle: 4 }
  ) +
  k.at(20, 10, k.path(k.pill(0, 0, 17, 14, 2), '#ffb3bd'), { angle: -7 }) +
  k.line('M-18-13v.1M9-12v.1M20 5v.1', 'red', 5);

/** The number of a flat above its door. */
const plate = (k, x, y, digit) =>
  k.solid(k.pill(x, y, 21, 17, 4), 'navy', 2) + k.write(digit, x, y, 10, '#fffdf4');

// Where the slider is on his way down the banisters, and when: [when, x, y].
const wayDown = [
  [0, 352, -19],
  [0.18, 98, 72],
  [0.26, 98, 72],
  [0.52, 382, 176],
  [0.6, 382, 176],
  [0.84, 98, 280],
  [0.9, 36, 338],
  [0.99, -110, 338],
];

// ---- podobno: three geese, a worm, and what they make of it ----

/** The hat of the worm, with the middle of its brim at 0 0. */
const bowler = (k) =>
  k.solid('M-15-2C-16-20-9-26 0-26C9-26 16-20 15-2Z', 'navy', 3) +
  k.path('M-15.4-9Q0-5 15.4-9L15-2H-15Z', 'red') +
  k.solid(k.pill(0, -1, 44, 7, 3.5), 'navy', 2);

/** The worm as it is, standing at 0 0, 46 px high. `greet` 0…1 lifts its hat. */
function worm(k, { look = [0, 0], greet = 0, joy = 0, shut = 0, gasp = 0, bend = 0 }) {
  const way = k.d`M22 0C8 4-10 2-8-12C-6-20 ${2 + bend}-20 ${bend}-32`;
  return (
    k.line(way, '#4f9a3c', 19) +
    k.at(-1, -1.4, k.line(way, '#8fd05c', 15)) +
    k.line(k.d`M12-7V7M1-7L-3 7M-17-7L-1-9M${-8 + bend}-21L${8 + bend}-21`, '#4f9a3c', 2.6, 0.55) +
    k.solid(k.disc(bend, -36, 14), '#8fd05c', 4) +
    both((side) => eye(k, bend + 5.6 * side + 1, -38, 4.8, { look, joy, shut })) +
    (gasp > 0.3
      ? k.oval(bend + 1, -29, 2.6, 3, throat)
      : k.line(k.d`M${bend - 3} -30Q${bend + 1} -27 ${bend + 5} -30`, brown, 2.2)) +
    k.at(bend + 1 + 6 * greet, -46 - 12 * greet, bowler(k), { angle: 4 + 22 * greet, scale: 0.72 })
  );
}

/** The wing of a goose with its shoulder at 0 0. It points to the right, `turned` over by -1…1. */
const gooseWing = (k, x, y, angle, turned = 1) =>
  k.at(
    x,
    y,
    k.solid(
      'M-10 10C-15-3-4-14 12-15C34-17 58-12 78-2C74 6 68 8 62 8C64 14 56 19 48 17C46 23 36 26 28 22C14 26-3 22-10 10Z',
      'down',
      5,
      '#b99bbf'
    ) + k.line('M22-3Q42-4 60 4M18 8Q34 9 46 14', '#cdb6cf', 3, 0.9),
    { angle, sy: Math.sign(turned || 1) * Math.max(0.2, Math.abs(turned)) }
  );

/**
 * A goose in the tone `scarf` that stands at 0 0 and looks to the right. `head` is where its head is.
 * `wing` 0…1 lifts the wing beside its beak, `fright` 0…1 throws both of them up, `shame` 0…1 lowers
 * its lids and makes it blush.
 */
function goose(k, scarf, options) {
  const {
    head,
    look,
    tilt = 0,
    wing = 0,
    fright = 0,
    shame = 0,
    open = 0,
    wide = 1,
    shut = 0,
  } = options;
  const [hx, hy] = head;
  const neck = k.d`M14-54C${k.lerp(40, hx - 20, 0.4)} -74 ${hx - 34} ${hy + 44} ${hx - 6} ${hy + 6}`;
  const lift = 16 * (wide - 1);
  const face =
    k.at(14, 5, k.path('M-6-4L10-3L27 3C22 11 6 13-6 8Z', '#d66f22'), { angle: 22 * open }) +
    k.at(14, 4, k.solid('M-8-9C8-12 24-6 30 1C32 5 28 6 24 5C12 3 2 4-8 3Z', 'orange', 2), {
      angle: -9 * open,
    }) +
    k.solid(
      'M0-24C16-24 24-12 24 0C24 14 14 23 0 23C-14 23-24 14-24 0C-24-12-14-24 0-24Z',
      'down',
      4,
      '#b99bbf'
    ) +
    k.oval(9, 9, 6.4 + 2 * shame, 4.6 + 1.4 * shame, blush, 0.8) +
    eye(k, 7, -4, 8.4, {
      look,
      wide,
      shut,
      lid: 0.27 * shame,
      slant: -1 * shame,
      skin: '#eadbe6',
    }) +
    k.line(
      k.d`M-1 ${-18 - lift + 3 * shame}Q${7 + 3 * shame} ${-23 - lift + 5 * shame} 15 ${-17 - 0.7 * lift - 9 * shame}`,
      brown,
      3
    ) +
    // The scarf goes round the head and is tied under the chin.
    k.solid('M6-25C-13-32-32-17-31 4C-30 17-20 27-7 28C-3 19-9 9-7-4C-5-15 1-21 6-25Z', scarf, 4) +
    k.at(-6, 25, k.solid('M-3-2L-17 8L-6 11L-1 21L9 4Z', scarf, 3), { scale: 1 - 0.9 * wing }) +
    k.line('M-20-11v.1M-24 5v.1M-14 18v.1M-9-21v.1', '#fff6dc', 4.4);
  // The near wing: along the body, beside the beak, or up in the air.
  const at = [
    k.lerp(k.lerp(16, 2, fright), hx - 46, wing),
    k.lerp(k.lerp(-54, -58, fright), -44, wing),
  ];
  const angle = 170 + 134 * wing + 84 * fright;
  return (
    k.line('M-10-8V-2M14-8V-2', '#d66f22', 7) +
    k.solid(
      'M-14-4L-24 2Q-24 5-20 5H-2Q2 4 0 1L-6-4ZM10-4L0 2Q0 5 4 5H24Q28 4 26 1L18-4Z',
      'orange',
      2
    ) +
    (fright > 0.05 ? gooseWing(k, 30, -60, 170 + 142 * fright, -1 + 2 * fright) : '') +
    k.solid('M-36-54L-62-74Q-68-72-65-64L-58-30Z', 'down', 4, '#b99bbf') +
    limb(k, neck, '#fffaf4', '#cdb6cf', 28) +
    k.solid(
      'M-56-42C-56-68-34-80-6-76C28-72 48-54 46-30C44-10 24-4-4-4C-34-4-56-16-56-42Z',
      'down',
      8,
      '#b99bbf'
    ) +
    k.at(hx, hy, face, { angle: tilt }) +
    gooseWing(k, ...at, angle, -1 + 2 * wing)
  );
}

/** What the second goose has heard: a snake with the hat of the worm, around 0 0. */
const snake = (k) => {
  const way = 'M-30 22C-10 32 30 30 30 16C30 4-14 14-16 0C-17-10-6-14-2-16';
  return (
    k.line(way, '#4f9a3c', 15) +
    k.at(-1, -1.4, k.line(way, '#8fd05c', 11)) +
    k.line('M12-8L24-3M24-3L30-7M24-3L30 1', 'red', 2.6) +
    k.solid('M-10-22C-4-30 12-28 16-18C18-10 10-4 0-5C-10-6-16-14-10-22Z', '#8fd05c', 3) +
    k.path('M4-7L6 0L9-7.6ZM11-9L13-3L15-12Z', '#fffdf4') +
    k.line('M-3-22L5-17', '#2f5f28', 3) +
    k.line('M3-15.5v.1', brown, 5) +
    k.at(1, -27, bowler(k), { scale: 0.62, angle: -8 })
  );
};

/** What everybody knows in the end: a dragon, around 0 0, 190 px wide. `fire` 0…1 is its breath. */
function dragon(k, t, fire) {
  const body = 'M-78 34C-60 50-30 46-24 28C-18 8-34 2-28-14C-22-28 0-28 8-18';
  const flap = 0.5 + 0.5 * k.swing(t, 6);
  const wing = (side) =>
    k.at(
      -30,
      -6,
      k.solid(
        'M0 6C-8-20-30-40-56-44C-50-34-52-26-60-20C-48-20-44-12-46-2C-36-8-28-2-26 8C-18 0-8 0 0 6Z',
        side ? 'coral' : '#b8443c',
        4
      ),
      { angle: 14 * flap - 6 + 18 * side, sx: 1 }
    );
  const flames = (size, tone) =>
    k.at(
      38,
      4,
      k.path(
        'M-4-4C12-16 28-24 48-22C41-16 42-11 58-9C49-4 49 3 62 7C48 9 45 14 50 24C32 23 12 14-4 6Z',
        tone
      ),
      { scale: size * (0.94 + 0.08 * k.swing(t, 9)) }
    );
  return (
    wing(1) +
    k.path(
      'M-72 40L-74 10L-52 34ZM-54 42L-44 14L-34 36ZM-36 24L-54 10L-30-4ZM-94 12L-68 24L-82 42Z',
      'coral'
    ) +
    k.line(body, '#4f9a3c', 30) +
    k.at(-1.4, -2, k.line(body, '#8fd05c', 24)) +
    k.line('M-60 48L-52 38M-38 46L-36 34M-20 22L-32 18', '#4f9a3c', 3, 0.55) +
    wing(0) +
    (fire > 0.02
      ? flames(fire, 'coral') + flames(0.72 * fire, 'orange') + flames(0.42 * fire, '#ffe48f')
      : '') +
    k.solid(
      'M-8-34C6-46 30-40 36-26C46-26 52-18 48-10C40-4 26-4 20-2C24 4 34 4 42 6C36 16 14 16 2 8C-12-2-18-24-8-34Z',
      '#8fd05c',
      5
    ) +
    k.path('M26-5L29 3L33-6ZM36-7L39 0L42-9ZM22 8L25 1L28 8.6Z', '#fffdf4') +
    k.line('M4-30L18-22', '#2f5f28', 5) +
    k.oval(13, -18, 5.4, 6, '#fff6dc') +
    k.oval(14.6, -17.4, 2.6, 3.4, brown) +
    k.line('M41-20v.1', '#2f5f28', 4.4) +
    k.at(4, -40, bowler(k), { angle: -8, scale: 0.98 })
  );
}

export const pictures = {
  // One black stripe, one white stripe, one black one, one white one. If only it did not tickle so much.
  'na zmianę': {
    ms: 6500,
    still: 0.256,
    draw(t, k) {
      const paints =
        k.gradient('snow', ['#ffffff', '#fdf6f3', '#d8c9de']) +
        // The white of its coat runs down in many stripes, but the light falls on all of them at once.
        k.gradient(
          'milk',
          ['#ffffff', '#fdf6f3', '#dccfe2'],
          'gradientUnits="userSpaceOnUse" x1="120" y1="150" x2="190" y2="300"'
        ) +
        k.gradient('plain', ['#fbd6a4', '#eeb47b', '#cd8a54']) +
        k.gradient('muzzle', ['#7a7296', '#57506f', '#3b3553']) +
        k.gradient('soot', ['#6a6490', '#403a5e', '#282340']);
      // The turns: a white stripe, a black one, a white one, a black one.
      const [first, each, shakes] = [0.02, 0.15, 0.735];
      const turns = range(4).map((n) => {
        const at = first + each * n;
        return {
          at,
          band: 5 + n,
          dark: n % 2,
          comes: k.ramp(t, at, at + 0.032) - k.ramp(t, at + 0.115, at + 0.147),
          tips: k.hold(t, at + 0.034, at + 0.052, at + 0.095, at + 0.112),
          flows: k.span(t, at + 0.048, at + 0.1) ** 1.4,
          hops: k.beat(t, at, at + 0.034) + k.beat(t, at + 0.113, at + 0.147),
        };
      });
      const off = k.ramp(t, shakes + 0.005, shakes + 0.06);
      const rattle = k.hold(t, shakes - 0.005, shakes + 0.008, shakes + 0.055, shakes + 0.075);
      const wag = rattle * k.swing(t, 62);
      const itch = k.ramp(t, 0.62, shakes - 0.02) * (1 - k.ramp(t, shakes, shakes + 0.02));

      const edge = bandFrom + bandWide * 5 - 3;
      const dry = k.d`M60 100H${seam(edge, 130)}Q${2 * seam(edge, 215) - (seam(edge, 130) + seam(edge, 300)) / 2} 215 ${seam(edge, 300)} 300V340H60Z`;
      const coat =
        k.path(dry, 'milk') +
        [0, 2, 4].map((i) => k.path(band(k, i, 300), coal)).join('') +
        turns
          .map(({ band: i, dark, flows }) => {
            const low = k.lerp(152 - 26 * off, 286, flows * (1 - off));
            return flows > 0 && off < 1
              ? k.path(band(k, i, low, dark ? 0 : 3), dark ? coal : 'milk')
              : '';
          })
          .join('');

      // Everybody has a place to wait: the blackbird behind the ears, the dove over the tail.
      const flight = 58 * k.hold(t, shakes, shakes + 0.03, shakes + 0.075, shakes + 0.13);
      const hit = k.pop(t, shakes + 0.03, shakes + 0.06) * (1 - k.ramp(t, 0.94, 0.975));
      const stare = k.hold(t, shakes + 0.13, shakes + 0.14, 0.95, 0.97);
      const bird = (dark) => {
        const [home, side, size] = dark ? [187, 1, 80] : [392, -1, 80];
        const mine = turns.filter((one) => one.dark === dark);
        const sum = (key) => mine.reduce((all, one) => all + one[key], 0);
        const [comes, tips, hops] = [sum('comes'), sum('tips'), sum('hops')];
        const turn = mine.find((one) => t < one.at + each) ?? mine[1];
        const spot = bandMiddle(turn.band) - side * 70;
        const x = k.lerp(home, spot, comes);
        const waits = 1 - Math.min(1, comes + hops) - k.hold(t, 0.6, 0.64, 0.98, 1);
        const flaps = flight > 0.5 ? 0.5 + 0.5 * k.swing(t, 44) : hops;
        return painter(k, x, ridge(k, x) + 1 - 26 * hops - flight, size, {
          ...(dark
            ? { tone: 'soot', dark: '#282340', belly: '#544d78', paint: coal }
            : { tone: 'snow', dark: '#c9b9d9', belly: '#ffffff', paint: '#ffffff' }),
          flip: side,
          tip: tips,
          lean: 9 * tips,
          wing: flaps,
          dangle: k.swing(t, 8) * (hops + 0.25) + (flight > 0.5 ? 2 * k.swing(t, 20) : 0),
          shut: waits > 0.5 ? 1 : k.beat(t, 0.89, 0.915),
          wide: 1 + 0.25 * k.hold(t, shakes, shakes + 0.01, 0.93, 0.95),
          open: flight > 4 ? 1 : 0,
          look: stare > 0.5 ? [0.9, 0.1] : [0.5, 0.7],
          spots: hit,
          sy: 1 - 0.05 * Math.max(0, waits) + 0.02 * k.swing(t, 5, dark ? 0 : 0.5),
        });
      };

      // Whatever is still wet flies off.
      const drops = range(20).map((i) => {
        const u = k.span(t, shakes + 0.004 * (i % 5), shakes + 0.085 + 0.016 * ((3 * i) % 5));
        if (u <= 0 || u >= 1) return '';
        const a = Math.PI * (1.04 + (0.94 * i) / 19);
        const speed = 120 + 26 * ((7 * i) % 5);
        const far = 50 + speed * u;
        const falls = Math.atan2(speed * Math.sin(a) + 340 * u, 1.15 * speed * Math.cos(a));
        return k.at(
          314 + 1.15 * far * Math.cos(a),
          210 + far * Math.sin(a) + 170 * u * u,
          k.path(
            'M0-12C5-4 8 0 8 5C8 11 5 14 0 14C-5 14-8 11-8 5C-8 0-5-4 0-12Z',
            i % 2 ? coal : '#ffffff'
          ),
          {
            angle: (falls * 180) / Math.PI - 90,
            scale: 0.62 + 0.16 * ((3 * i) % 4),
            opacity: 1 - k.ramp(u, 0.8, 1),
          }
        );
      });
      // The paint runs out of the pot and over the edge of the back.
      const spills = turns
        .map(({ band: i, dark, flows, tips }) => {
          if (tips < 0.5 || !flows) return '';
          const x = bandMiddle(i);
          const y = ridge(k, x);
          // From the mouth of the pot to just inside the two edges of the band.
          const side = dark ? 1 : -1;
          const p = (dx, dy) => k.d`${x + side * dx} ${y + dy}`;
          const inner = seam(bandFrom + bandWide * i, y + 14) - x;
          const [near, far] = dark ? [inner + 4, inner + 22] : [-inner - 20, -inner - 2];
          return k.path(
            `M${p(-2, -19)}C${p(9, -19)} ${p(14, -8)} ${p(far, 14)}L${p(near, 14)}C${p(near - 3, 5)} ${p(-8, -1)} ${p(-2, -2)}Z`,
            dark ? coal : 'milk'
          );
        })
        .join('');
      const active = turns.find((one) => one.comes > 0.5);
      const giggle = active
        ? k.hold(t, active.at + 0.05, active.at + 0.058, active.at + 0.12, active.at + 0.13)
        : 0;
      const glad = k.hold(t, shakes + 0.12, shakes + 0.13, 0.955, 0.965);
      const body = (art) =>
        k.at(250, 300, k.at(-250, -300, art), {
          angle: 1.6 * wag,
          sx: 1 + 0.02 * wag,
          sy: 1 + 0.012 * k.swing(t, 4) - 0.02 * giggle * k.swing(t, 30) + 0.03 * itch,
        });
      return (
        k.backdrop('mint') +
        paints +
        k.shadow(256, 324, 172, 0.62) +
        body(
          zebraLeg(k, 188, 317, 'snow', true) +
            zebraLeg(k, 320, 317, 'plain', false) +
            k.at(
              404,
              186,
              k.line('M-6 0C18 0 30 24 24 56', '#c98a54', 12) +
                k.line('M-7-2C17-2 28 22 22 54', '#eeb47b', 8) +
                k.solid('M22 44C11 60 9 82 20 100C35 90 39 64 29 44Z', '#8a4f2a', 4),
              { angle: 7 * k.swing(t, 3) - 26 * wag - 24 * itch }
            ) +
            zebraNeck(k) +
            zebraLeg(k, 138, 326, 'snow', true) +
            zebraLeg(k, 370, 326, 'plain', false) +
            k.solid(hide, 'plain', 9) +
            k.clip(
              hide,
              coat +
                k.path('M90 236C160 288 330 292 416 224V300H90Z', '#4a1533', 0.13) +
                k.line('M352 161C376 164 390 174 396 190', '#ffffff', 7, 0.4)
            ) +
            k.at(
              94,
              102,
              zebraHead(k, {
                look: [k.lerp(0.9, 0.2, glad), active ? 0.25 : k.lerp(0.4, -0.3, glad)],
                laugh: giggle > 0.5 || glad > 0.5 ? 1 : 0,
                joy: giggle > 0.5 || itch > 0.35 || rattle > 0.3 || glad > 0.5 ? 1 : 0,
                puff: itch,
                flap: rattle * k.swing(t, 40) + 0.4 * giggle * k.swing(t, 30),
                shut: k.beat(t, 0.965, 0.985),
              }),
              { angle: 6 + 3 * giggle * k.swing(t, 15) - 7 * wag, scale: 0.84 }
            )
        ) +
        spills +
        bird(1) +
        bird(0) +
        drops.join('')
      );
    },
  },

  // Whose turn is it? The arrow knows, and so do the other two. Only the sloth has to be told.
  kolej: {
    ms: 6500,
    still: 0.655,
    draw(t, k) {
      const paints =
        k.gradient('fur', ['#dcc09c', '#b99470', '#8a694e']) +
        k.gradient('mop', ['#b28c69', '#8f6b4f', '#6a4a37']);
      const go = (...keys) => track(k, t, keys);
      const [left, right, slow] = [0.065, 0.225, 0.895];
      const mix = (a, b, u) => a.map((v, i) => k.lerp(v, b[i], u));

      // The die: a flick, a somersault, and another face on top.
      const rolls = [
        [left, 0.055, [226, 308], [262, 304], 1, 6],
        [right, 0.055, [262, 304], [244, 308], 6, 5],
        [slow, 0.05, [244, 308], [226, 308], 5, 1],
      ];
      const roll = rolls.findLast(([at]) => t >= at) ?? [0, 0.01, [226, 308], [226, 308], 1, 1];
      const u = k.span(t, roll[0], roll[0] + roll[1]);
      const [dx, dy] = mix(roll[2], roll[3], u);
      const flat = k.shake(t, roll[0] + roll[1], roll[0] + roll[1] + 0.05, 2) * (u === 1 ? 1 : 0);
      const jump = roll[0] === slow ? 30 : 62;
      const dice = k.at(
        dx,
        dy - jump * Math.sin(Math.PI * u) + 24,
        k.at(0, -24, die(k, roll[u < 0.5 ? 4 : 5]), {
          angle: (roll[3][0] > roll[2][0] ? 360 : -360) * u,
        }),
        { sx: 1 + 0.12 * flat, sy: 1 - 0.14 * flat }
      );

      // The arrow stops over whoever has to throw.
      const stops = [
        [68, 212],
        [412, 212],
        [240, 64],
      ];
      const hops = [
        [0.125, 0.165, 0, 1, 148],
        [0.285, 0.33, 1, 2, 24],
        [0.95, 0.99, 2, 0, 24],
      ];
      const hop = hops.findLast(([at]) => t >= at) ?? [0, 0.01, 0, 0, 0];
      const v = k.ramp(t, hop[0], hop[1]);
      const [ax, ay] = mix(stops[hop[2]], stops[hop[3]], v);
      const taps = k.beat(t, 0.375, 0.405) + k.beat(t, 0.41, 0.44);
      const nod = 5 * Math.abs(k.swing(t, 7)) * (1 - k.hold(t, 0.34, 0.36, 0.45, 0.47)) + 13 * taps;
      const arrow = k.at(
        ax,
        ay - nod - hop[4] * Math.sin(Math.PI * v),
        k.arrow(0, -46, 0, 0, { tone: 'coral', width: 15 })
      );
      const thud =
        k.shake(t, 0.33, 0.37, 1.5) * (t > 0.33) +
        0.7 * k.beat(t, 0.4, 0.414) +
        0.7 * k.beat(t, 0.435, 0.449);

      // The other two are quick. Later they point at him, and they nod.
      const flick = (at) => k.ramp(t, at - 0.04, at) * (1 - k.ramp(t, at + 0.015, at + 0.055));
      const points = k.ramp(t, 0.45, 0.49) * (1 - k.ramp(t, 0.785, 0.83));
      const pokes = k.beat(t, 0.49, 0.515) + k.beat(t, 0.52, 0.545);
      const yes = k.hold(t, 0.69, 0.7, 0.755, 0.765) * k.swing(t, 32);
      const paw = (side, at, target) => {
        const [x, y, angle] = mix(
          mix([174, -44, 58], [target, -4, 78], flick(at)),
          [120 - 13 * pokes, -156 + 11 * yes, 66 - 5 * yes],
          points
        );
        return k.hand(240 + side * x, 306 + y, 84, {
          whose: side < 0 ? 'rudek' : 'szarlotka',
          angle: -side * angle,
          flip: side > 0,
        });
      };

      // He hears them, looks at the one and at the other, and asks: me? Yes, you!
      const dozes = 1 - k.ramp(t, 0.475, 0.52) + k.ramp(t, 0.93, 0.985);
      const ask = k.hold(t, 0.575, 0.625, 0.735, 0.75);
      const lifts = k.ramp(t, 0.56, 0.635) * (1 - k.ramp(t, 0.745, 0.82));
      const joy = k.hold(t, 0.75, 0.755, 0.835, 0.84);
      const look = [
        go(
          [0.1, 0],
          [0.2, 0.4],
          [0.32, 0.3],
          [0.38, -0.2],
          [0.5, 0],
          [0.525, -0.9],
          [0.56, -0.9],
          [0.585, 0.9],
          [0.625, 0.9],
          [0.65, 0.1],
          [0.84, 0],
          [0.87, -0.1],
          [0.94, -0.2],
          [1, 0]
        ),
        go(
          [0.1, -0.5],
          [0.32, -0.6],
          [0.5, -0.2],
          [0.64, 0.1],
          [0.84, 0.3],
          [0.87, 0.9],
          [0.94, 0.9],
          [1, -0.5]
        ),
      ];
      const throws = k.ramp(t, 0.815, slow - 0.005) * (1 - k.ramp(t, slow + 0.02, 0.985));
      const breath = k.swing(t, 4);
      const chest = mix([190, 268], [216, 226 + 3 * k.swing(t, 16) * ask], lifts);
      const nearDie = mix([318, 274], [289, 302], throws);
      return (
        k.backdrop('sky') +
        paints +
        k.at(
          240,
          147 + 4 * thud,
          sloth(k, {
            look,
            ask,
            joy,
            breath,
            lid: 0.52 * dozes,
            wide: 1 + 0.14 * k.hold(t, 0.5, 0.53, 0.73, 0.75),
            shut:
              k.hold(t, 0.06, 0.09, 0.105, 0.135) +
              k.hold(t, 0.23, 0.255, 0.27, 0.3) +
              k.beat(t, 0.66, 0.68),
            tilt: go(
              [0.05, 5],
              [0.3, -4],
              [0.46, -4],
              [0.52, 0],
              [0.57, -4],
              [0.62, 3],
              [0.7, 3],
              [0.84, 0],
              [0.93, 0],
              [1, 5]
            ),
          }),
          { scale: 0.92 }
        ) +
        k.at(240, 308, game(k)) +
        k.at(94, 304 - 12 * k.beat(t, 0.12, 0.16), pawn(k, 'orange')) +
        k.at(386, 303 - 12 * k.beat(t, 0.28, 0.32), pawn(k, 'pink')) +
        slothArm(k, [306, 228], [376, 264], nearDie, 58 + 10 * throws, 1) +
        slothArm(
          k,
          [174, 228],
          mix([112, 266], [116, 280], lifts),
          chest,
          k.lerp(-52, -98, lifts),
          0.75
        ) +
        k.shadow(dx + 2, dy + 24, 25, 1 - 0.5 * Math.sin(Math.PI * u)) +
        dice +
        k.at(137, 334, pawn(k, 'leaf')) +
        paw(-1, left, 48) +
        paw(1, right, 50) +
        arrow
      );
    },
  },

  // The wolf will be full, and the piglet will be whole: they have agreed, so they say it with one
  // bubble. But what does he want with the fork behind his back?
  'umówić się, że': {
    ms: 6500,
    still: 0.555,
    draw(t, k) {
      const paints =
        k.gradient('piggy', ['#ffd3d6', '#ffabb6', '#ea7c92']) +
        k.gradient('wolf', ['#b9c2dc', '#8590b6', '#58638f']) +
        k.gradient('wolfdark', ['#8f99bd', '#66719c', '#454f7a']) +
        k.gradient('wolfpale', ['#fffaf0', '#f4ead9', '#d5c6bd']);
      const [grey, shade] = ['#8590b6', '#58638f'];
      const [wx, px] = [122, 364];
      const [meets, parts] = [0.46, 0.655];
      const shake = k.hold(t, meets, meets + 0.02, parts - 0.03, parts) * k.swing(t, 21);
      const reach = k.hold(t, 0.415, meets, parts, parts + 0.04);
      const hands = [260, 238 + 9 * shake];

      // First the wolf wants a piglet. Then he nods, sighs, and gets a carrot.
      const nods = k.beat(t, 0.27, 0.31) + k.beat(t, 0.31, 0.35);
      const shy = k.hold(t, 0.12, 0.145, 0.2, 0.22) * k.swing(t, 14);
      const eats = k.hold(t, parts + 0.06, parts + 0.1, 0.85, 0.89);
      const bites = eats * Math.max(0, k.swing(t, 14)) * (t < 0.83 ? 1 : 0);
      const sour =
        k.hold(t, 0.2, 0.23, 0.42, 0.45) + k.hold(t, parts + 0.1, parts + 0.12, 0.87, 0.92);
      const left = 1 - k.ramp(t, parts + 0.1, 0.82);
      const hungry = 1 - k.ramp(t, 0.19, 0.22) + k.ramp(t, 0.92, 0.97);
      const lick =
        k.hold(t, 0.045, 0.06, 0.1, 0.12) * (0.7 + 0.3 * k.swing(t, 14)) +
        0.7 * k.hold(t, 0.955, 0.97, 0.99, 1);

      // His knife flies over his shoulder, and his fork goes behind his back.
      const armed = 1 - k.ramp(t, 0.375, 0.4) + k.ramp(t, 0.93, 0.98);
      const thrown = k.span(t, 0.385, 0.46);
      const mouth = [wx + 116, 238];
      const rest = [wx + 66, 262 - 6 * armed - 5 * hungry * k.swing(t, 14)];
      const wolfHand = [0, 1].map((n) =>
        k.lerp(k.lerp(rest[n], hands[n] - (n ? 0 : 8), reach), mouth[n] - (n ? 3 * bites : 0), eats)
      );
      const pigRest = [px - 40, 288 - 26 * k.hold(t, 0.72, 0.75, 0.84, 0.87)];
      const pigHand = [0, 1].map((n) => k.lerp(pigRest[n], hands[n] + (n ? 0 : 8), reach));
      const held = reach > 0.97;
      const wolfLook = [
        track(k, t, [
          [0.12, 0.9],
          [0.16, 0.8],
          [0.9, 0.9],
        ]),
        track(k, t, [
          [0.12, 0.3],
          [0.15, -0.9],
          [0.36, -0.9],
          [0.42, 0.3],
          [parts + 0.04, 0.3],
          [parts + 0.07, 1],
          [0.88, 1],
          [0.92, 0.3],
        ]),
      ];

      // Two bubbles run into each other and turn into one.
      const joins = k.ramp(t, 0.355, 0.385);
      const one =
        t < 0.383 ? 0 : (0.9 + 0.1 * k.pop(t, 0.383, 0.45)) * (1 - k.ramp(t, 0.875, 0.91));
      const his = swell(k, t, 0.02, 0.07) * (t < 0.383 ? 1 : 0);
      const its = swell(k, t, 0.13, 0.18) * (t < 0.383 ? 1 : 0);
      const ban = k.ramp(t, 0.195, 0.225);
      const yes = k.span(t, 0.3, 0.335);
      const bubble = (x, grow, icon, to) =>
        grow > 0.01
          ? k.at(to[0], to[1], k.at(-to[0], -to[1], k.speech(x, 64, 112, 88, icon, { to })), {
              scale: grow,
            })
          : '';
      const talks =
        bubble(200 + 24 * joins, his, banned(k, ban), [214, 146]) +
        bubble(344 - 20 * joins, its, allowed(k, yes), [306 + 3 * joins, 150 + 34 * joins]) +
        (one > 0.01
          ? k.at(
              258,
              112,
              k.at(
                -258,
                -112,
                sharedBubble(
                  k,
                  268,
                  66,
                  232,
                  92,
                  k.at(-54, 0, banned(k, 1)) + k.at(56, 0, allowed(k, 1)),
                  [216, 150],
                  [309, 184]
                )
              ),
              { scale: one }
            )
          : '');
      const breath = 1 + 0.008 * k.swing(t, 3);
      return (
        k.backdrop('butter') +
        paints +
        k.shadow(wx, 326, 62) +
        k.shadow(px, 326, 52) +
        (thrown > 0 && thrown < 1
          ? k.at(
              k.lerp(wx + 52, 16, thrown),
              214 - 260 * thrown * (1 - thrown) + 60 * thrown * thrown,
              knife(k),
              { angle: -720 * thrown, opacity: 1 - k.ramp(thrown, 0.75, 1) }
            )
          : '') +
        // The fork behind his back.
        k.at(wx - 62, 240 - 12 * armed, k.at(0, -2, fork(k), { angle: -12 + 9 * shake })) +
        limb(
          k,
          k.d`M${wx - 26} 226Q${wx - 54} 268 ${wx - 62} ${240 - 12 * armed}`,
          grey,
          shade,
          25
        ) +
        k.at(wx, 326, wolfBody(k, k.swing(t, 2) * (0.4 + hungry)), { sy: breath }) +
        limb(
          k,
          k.d`M${wx + 20} 228Q${k.lerp(wx + 62, wx + 78, reach)} ${k.lerp(284, 276, reach)} ${wolfHand[0]} ${wolfHand[1]}`,
          grey,
          shade,
          27
        ) +
        k.at(
          wx - 2,
          172 + 7 * nods + 3 * bites,
          k.at(
            0,
            0,
            wolfHead(k, {
              look: wolfLook,
              lick,
              sour,
              sly: hungry + k.hold(t, meets, meets + 0.04, parts, parts + 0.03),
              shut: k.hold(t, 0.3, 0.31, 0.325, 0.34) + k.beat(t, 0.6, 0.62),
              chew: k.hold(t, parts + 0.1, parts + 0.12, 0.86, 0.88) * (0.5 + 0.5 * k.swing(t, 14)),
            }),
            { angle: 5 * nods + 4 * sour }
          )
        ) +
        k.at(wx - 2, 222, napkin(k)) +
        k.at(px, 326, pigletBody(k)) +
        limb(
          k,
          k.d`M${px - 16} 256Q${k.lerp(px - 46, px - 62, reach)} ${k.lerp(262, 280, reach)} ${pigHand[0]} ${pigHand[1]}`,
          '#ffabb6',
          '#d9687f',
          20
        ) +
        k.at(
          px + 5 * shy,
          214 + 2 * k.swing(t, 3),
          pigletHead(k, {
            look: [-0.9, -0.3],
            fright: k.hold(t, 0.05, 0.07, 0.11, 0.13),
            joy: k.hold(t, 0.7, 0.72, 0.86, 0.88),
            shut: k.beat(t, 0.52, 0.545) + k.hold(t, 0.135, 0.14, 0.2, 0.21),
          }),
          { angle: 7 * shy }
        ) +
        (held
          ? k.at(...hands, clasp(k), { scale: 1.15 })
          : (eats > 0.02
              ? k.at(
                  wolfHand[0] - 17,
                  wolfHand[1] - 19,
                  k.clip(k.d`M-60 ${38 - 60 * (1 - left)}H60V-80H-60Z`, carrot(k)),
                  { angle: 138, scale: 0.95 }
                )
              : '') +
            k.solid(k.disc(wolfHand[0], wolfHand[1], 16), 'wolf', 4) +
            k.solid(k.disc(pigHand[0], pigHand[1], 12), 'piggy', 3)) +
        (thrown === 0 || t > 0.94
          ? k.at(...wolfHand, k.at(0, -8, knife(k)), {
              angle: 34,
              scale: t > 0.94 ? k.pop(t, 0.94, 0.975) : 1,
            })
          : '') +
        talks
      );
    },
  },

  // Each has always liked the other one's home better. So they swap, and both are happy. For a while.
  'zamienić się': {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      const paints = k.gradient('slug', ['#ffe6b8', '#f9cd8f', '#e39f5c']);
      const [post0, back] = [
        [112, 200],
        [352, 288],
      ];
      const [starts, lands, returns, home] = [0.2, 0.38, 0.82, 0.945];
      const go = k.span(t, starts, lands) - k.span(t, returns, home);
      const flies = go > 0 && go < 1;
      const soft = go * go * (3 - 2 * go);
      const spin = t < 0.6 ? soft : 1 + (1 - soft);
      const arc = Math.sin(Math.PI * go);

      // A squat before the jump, a stretch in it, and a wobble after it.
      const twice = (part) => part(starts) + part(returns);
      const squat = twice((at) => k.hold(t, at - 0.045, at - 0.012, at - 0.006, at + 0.01));
      const long = twice((at) => k.hold(t, at - 0.002, at + 0.014, at + 0.02, at + 0.06));
      const wobble = k.shake(t, lands, lands + 0.12, 2) + k.shake(k.after(t, home), 0, 0.1, 1.5);
      const flat = {
        sx: 1 + 0.1 * squat - 0.07 * long + 0.09 * wobble,
        sy: 1 - 0.14 * squat + 0.1 * long - 0.12 * wobble,
      };

      // Inside, the snail tries where its eyes come out.
      const tuck = k.hold(t, 0.585, 0.625, 0.745, 0.78);
      const peep = Math.min(1.06, k.pop(t, 0.63, 0.675)) * (1 - k.ramp(t, 0.725, 0.745));
      const hidden = tuck > 0.94;

      const housePlace = [
        k.lerp(post0[0], back[0], soft),
        k.lerp(post0[1], back[1], soft) - 74 * arc + 36 * tuck,
      ];
      const shellPlace = [
        k.lerp(back[0], post0[0], soft),
        k.lerp(back[1], post0[1], soft) - 16 * arc,
      ];
      const turned = ([x, y], high, art, angle, scale) =>
        k.at(x, y - high, k.at(0, high, art, flat), { angle: angle % 360, scale });

      const giggles = k.hold(t, 0.665, 0.675, 0.725, 0.745) * Math.abs(k.swing(t, 14));
      const chirp = k.beat(t, 0.1, 0.14) + k.beat(t, 0.15, 0.18) + giggles;
      const inside = (x, size) =>
        k.bird(x, 34 - 3 * giggles, size, {
          tone: 'coral',
          open: chirp,
          blink: k.beat(t, 0.04, 0.07) + k.beat(t, 0.52, 0.55) + (giggles > 0.4 ? 1 : 0),
        });
      // Between its two homes the bird has to use its wings: [when, until, from where, to where].
      const [inHouse, inShell, above] = [
        [108, 182, 50],
        [135, 206, 58],
        [50, 124, 56],
      ];
      const trip = [
        [0.12, starts - 0.006, inHouse, above],
        [lands + 0.01, lands + 0.09, above, inShell],
        [returns - 0.065, returns - 0.006, inShell, above],
        [home, 0.995, above, inHouse],
      ].findLast(([when]) => t >= when);
      const way = trip ? k.ramp(t, trip[0], trip[1]) : 1;
      const lives =
        trip && (way < 1 || trip[3] === above) ? above : trip?.[3] === inShell ? inShell : inHouse;
      const flutters =
        lives === above
          ? k.bird(
              k.lerp(trip[2][0], trip[3][0], way),
              k.lerp(trip[2][1], trip[3][1], way) -
                18 * Math.sin(Math.PI * way) +
                (trip[3] === above ? 4 * way : 4 * (1 - way)) * k.swing(t, 12),
              k.lerp(trip[2][2], trip[3][2], way),
              { tone: 'coral', wing: 0.5 + 0.5 * k.swing(t, 20), open: 0.6 }
            )
          : '';
      const shell = turned(
        shellPlace,
        61,
        spiralHouse(
          k,
          k.hold(t, starts + 0.04, starts + 0.1, home - 0.07, home - 0.015),
          lives === inShell ? inside(-1, 58) : ''
        ),
        -360 * spin,
        1 - 0.16 * arc
      );
      const box = turned(
        housePlace,
        66,
        birdhouse(k, lives === inHouse ? inside(-4, 50) : ''),
        360 * spin,
        1 + 0.03 * arc
      );
      const eyes =
        peep > 0.02
          ? k.clip(
              'M240 40H470V272A25 25 0 0 1 377 272A25 25 0 0 1 327 272H240Z',
              stalkEye(k, [343, 308], [335, 290 - 62 * peep], {
                look: [-0.9, -0.2],
                shut: k.beat(t, 0.69, 0.712),
              }) +
                stalkEye(k, [361, 308], [371, 290 - 56 * peep], {
                  look: [-0.9, -0.2],
                  shut: k.beat(t, 0.69, 0.712),
                })
            )
          : '';
      const look = [
        track(k, t, [
          [starts, -0.9],
          [lands, 0.7],
          [0.46, 0.7],
          [0.5, -0.8],
          [returns, -0.4],
          [home, 0.6],
          [1, -0.9],
        ]),
        track(k, t, [
          [starts, -0.4],
          [0.29, -1],
          [lands, 0.6],
          [0.46, 0.4],
          [0.5, -0.2],
          [returns, 0],
          [0.88, -1],
          [1, -0.4],
        ]),
      ];
      const swap = k.hold(t, 0.4, 0.48, returns - 0.02, returns + 0.04);
      const sigh = (x, y, from) => {
        const u = k.span(t, from, from + 0.13);
        return u > 0 && u < 1
          ? k.at(x + 6 * k.swing(u), y - 34 * u, k.heart(0, 0, 13, 'red'), {
              scale: k.pop(u, 0, 0.4),
              opacity: 1 - k.ramp(u, 0.65, 1),
            })
          : '';
      };
      return (
        k.backdrop('rose') +
        paints +
        k.shadow(112, 322, 40) +
        k.shadow(342, 324, 124 - 60 * tuck) +
        k.at(112, 324, post(k), { angle: 1.2 * wobble }) +
        (flies ? '' : shell) +
        (hidden
          ? ''
          : k.at(
              k.lerp(342, 352, tuck),
              324,
              snail(k, t, {
                look,
                joy: k.hold(t, 0.5, 0.505, 0.572, 0.577),
                wink: k.hold(t, 0.12, 0.13, 0.165, 0.175),
                shut: k.hold(t, lands - 0.005, lands + 0.005, lands + 0.04, lands + 0.05),
                press: k.beat(t, lands - 0.01, lands + 0.06) + 0.5 * squat,
              }),
              { sx: 1 - 0.86 * tuck, sy: 1 - 0.55 * tuck }
            )) +
        (flies ? shell : '') +
        box +
        eyes +
        flutters +
        k.puff(352, 292, 30, k.span(t, lands, lands + 0.09)) +
        k.puff(112, 202, 26, k.span(t, lands, lands + 0.09)) +
        sigh(196, 112, 0.04) +
        sigh(214, 146, 0.08) +
        (swap > 0.01
          ? k.arrow(196, 76, 270, 76, { bend: 22, tone: 'coral', width: 12, grow: swap }) +
            k.arrow(270, 112, 196, 112, { bend: 22, tone: 'teal', width: 12, grow: swap })
          : '')
      );
    },
  },

  // The rooster has a day off. Somebody has to crow for him, or the sun will not come up.
  'za mnie': {
    ms: 6500,
    still: 0.632,
    draw(t, k) {
      const paints =
        k.gradient('golden', ['#ffe09a', '#f3b14f', '#cc7a30']) +
        k.gradient('meadow', ['#cdeba2', '#93cd82', '#5da671'], 'x2="0" y2="1"') +
        k.gradient('morning', ['#86bdf0', '#bfdcf6', '#ffe8d2', '#ffd39c'], 'x2="0" y2="1"') +
        k.halo('dawn', '#fff0c4', 0.95);
      const go = (...keys) => track(k, t, keys);
      // Three times he crows, and each time the sun comes up a little.
      const crows = [
        [0.2, 0.31],
        [0.36, 0.47],
        [0.52, 0.68],
      ];
      const loud = crows.reduce((sum, [a, b]) => sum + k.hold(t, a, a + 0.025, b - 0.03, b), 0);
      const back = k.ramp(t, 0.875, 0.975);
      const climbs = (way) => crows.reduce((sum, [a], i) => sum + way(a) * [0.36, 0.3, 0.34][i], 0);
      const day = climbs((a) => k.ramp(t, a, a + 0.12)) * (1 - back);
      const sunY = k.lerp(336, 184, climbs((a) => k.pop(t, a + 0.01, a + 0.12)) * (1 - back));

      // He waits with his arms folded. The scene with the wings begins and ends in the same pose.
      const waits = t < 0.1 || t >= 0.86;
      const [act, phase] = waits
        ? ['rest', k.after(t, 0.86) / 0.24]
        : [
            'lesson_complete',
            go(
              [0.1, 0],
              [0.165, 0.3],
              [0.2, 0.5],
              [0.235, 0.72],
              [0.3, 0.74],
              [0.35, 0.56],
              [0.39, 0.74],
              [0.46, 0.76],
              [0.51, 0.56],
              [0.55, 0.74],
              [0.68, 0.8],
              [0.79, 0.84],
              [0.86, 1]
            ),
          ];
      const lands = k.shake(t, 0.19, 0.27, 2) * (t > 0.19 ? 1 : 0);
      const sag = 9 + 6 * lands + 2.5 * loud * k.swing(t, 26);
      const x = 116;
      const place = {
        ...{ x, y: 233 + sag, height: 166, shadow: 0 },
        lean: -9 * loud,
        sy: 1 + 0.045 * loud + 0.008 * k.swing(t, 4),
        gaze: {
          x: go([0.02, 0.2], [0.7, 0], [0.73, 0.9], [0.8, 0.9], [0.84, 0.2]),
          y: go([0.02, -0.4], [0.1, 0], [0.7, 0], [0.73, 0.9], [0.8, 0.9], [0.84, -0.4]),
        },
        wear: gloveComb(k, k.swing(t, 3) + 1.6 * loud * k.swing(t, 28) + 2 * lands),
      };
      const { voice } = k.face('dzejson', act, phase, place);
      const cry = range(3)
        .map((i) => {
          const u = (t * 11 + i / 3) % 1;
          const r = 20 + 54 * u;
          const at = (a) => k.d`${voice.x + r * Math.cos(a)} ${voice.y + r * Math.sin(a)}`;
          return k.line(
            `M${at(-1.12)}A${k.n(r)} ${k.n(r)} 0 0 1 ${at(0.12)}`,
            'coral',
            8 - 2.5 * u,
            loud * k.hold(u, 0, 0.2, 0.6, 1)
          );
        })
        .join('');
      const notes = crows
        .flatMap(([a], n) => [0, 1].map((i) => [a + 0.012 + 0.062 * i, 2 * n + i]))
        .map(([at, i]) => {
          const u = k.span(t, at, at + 0.17);
          return u > 0 && u < 1
            ? k.at(
                206 + (i % 2 ? 118 : 158) * u,
                104 - (i % 2 ? 72 : 54) * Math.sin(1.9 * u) + 5 * k.swing(u, 2),
                k.note(0, 0, 21, ['plum', 'teal', 'coral'][i % 3], i % 2 === 1),
                {
                  scale: k.pop(u, 0, 0.3),
                  opacity: 1 - k.ramp(u, 0.7, 1),
                  angle: 9 * k.swing(u, 2),
                }
              )
            : '';
        })
        .join('');

      // It is loud, but he only lifts his mask for a moment. All is well.
      const peep = Math.min(1.08, k.pop(t, 0.7, 0.735)) * (1 - k.ramp(t, 0.8, 0.815));
      const thumb = Math.min(1.06, k.pop(t, 0.735, 0.77)) * (1 - k.ramp(t, 0.815, 0.85));
      const snore = (0.5 + 0.5 * k.swing(t, 5)) * (1 - k.hold(t, 0.68, 0.7, 0.83, 0.88));
      return (
        k.backdrop('night', { ground: 0, shape: false }) +
        paints +
        (day > 0.01
          ? k.path('M0 0H480V262H0Z', 'morning', day) +
            k.oval(268, sunY, 170, 156, 'dawn', Math.min(1, 1.7 * day))
          : '') +
        k.sun(268, sunY, 60, t) +
        k.path('M0 246Q230 212 480 242V360H0Z', 'meadow') +
        fence(k, x, sag) +
        k.at(x - 26, 200 + sag, cockTail(k, k.swing(t, 3) + 1.5 * loud * k.swing(t, 26)), {
          scale: 0.74,
        }) +
        k.actor('dzejson', act, phase, place) +
        k.at(
          342,
          340,
          rooster(k, {
            snore,
            peep,
            thumb,
            joy: k.hold(t, 0.75, 0.76, 0.79, 0.8),
            quake: 2 * loud * k.swing(t, 48),
            sway: 0.6 * k.swing(t, 2) + loud * k.swing(t, 24),
          })
        ) +
        (day < 0.99 ? k.path('M0 0H480V360H0Z', '#1c2150', 0.42 * (1 - day) ** 1.7) : '') +
        cry +
        notes +
        (peep < 0.1
          ? k.zzz(386, 196, (3 * t) % 1, { size: 21, tone: day > 0.6 ? 'blue' : '#c4d0fb' })
          : '')
      );
    },
  },

  // Winter is coming, so it stores whatever goes into its cheeks. Then the first snowflake lands on its
  // nose, and that is a pity.
  'na zapas': {
    ms: 6500,
    still: 0.48,
    draw(t, k) {
      const paints =
        k.gradient('fur', ['#ffd08a', '#f3a94e', '#d17c2c']) +
        k.gradient('pouch', ['#ffffff', '#fff1df', '#ecc9a4']) +
        k.gradient('hazel', ['#d3894e', '#a85f2f', '#7a3f1c']);
      const [x, y] = [240, 332];
      const [pushes, sneeze] = [0.4, 0.86];
      const starts = [0.08, 0.14, 0.2, 0.26, 0.32, pushes - 0.045];
      const eaten = starts.map((at, i) => (i < 5 ? at + 0.05 : 0.53));
      const gone = k.ramp(t, sneeze, sneeze + 0.03);
      // Each cheek gets three nuts.
      const filled = (side) =>
        [0, 1, 2].reduce((sum, i) => {
          const at = eaten[2 * i + side];
          return sum + k.pop(t, at, at + 0.05) / 3;
        }, 0) *
          (1 - gone) +
        0.1 * k.shake(t, sneeze + 0.03, sneeze + 0.12, 3) * (t > sneeze + 0.03);
      const [left, right] = [0, 1].map((side) => Math.max(0, Math.min(1.06, filled(side))));

      const nuts = store.map(([nx, ny, turn], i) => {
        const u = k.span(t, starts[i], starts[i] + 0.045);
        const back = k.span(t, sneeze + 0.004 * i, sneeze + 0.075 + 0.004 * i);
        if (u === 1 && t >= eaten[i] && back === 0) return '';
        if (back > 0) {
          const hops = 16 * k.beat(t, sneeze + 0.075 + 0.004 * i, sneeze + 0.115 + 0.004 * i);
          return k.at(
            k.lerp(x, nx, back),
            k.lerp(y - 112, ny, back * back) - 60 * Math.sin(Math.PI * back) * (1 - back) - hops,
            nut(k),
            { angle: turn + (nx < x ? -420 : 420) * (1 - back) }
          );
        }
        const push = i === 5 ? k.span(t, 0.47, eaten[5]) : 0;
        return k.at(
          k.lerp(nx, x, k.ramp(u, 0, 1)),
          k.lerp(ny, y - 100, u) - 62 * Math.sin(Math.PI * u) - 12 * push,
          nut(k),
          {
            angle: k.lerp(turn, 0, u),
            scale: (1 - 0.35 * k.ramp(u, 0.6, 1) * (i < 5 ? 1 : 0)) * (1 - 0.3 * push),
          }
        );
      });

      const strain = k.hold(t, 0.455, 0.475, eaten[5] - 0.005, eaten[5] + 0.01);
      const quiver = 2.2 * strain * k.swing(t, 45);
      const munch = starts
        .slice(0, 5)
        .reduce((sum, at) => sum + k.hold(t, at + 0.02, at + 0.035, at + 0.05, at + 0.06), 0);
      const proud = k.hold(t, 0.57, 0.575, 0.64, 0.645);
      const pats = proud * Math.abs(k.swing(t, 14));

      // The first snowflake of the year.
      const drifts = k.span(t, 0.64, 0.765);
      const tickles = k.hold(t, 0.765, 0.78, sneeze - 0.005, sneeze);
      const inhale = k.hold(t, 0.8, sneeze - 0.012, sneeze - 0.004, sneeze + 0.006);
      const blow = k.beat(t, sneeze - 0.004, sneeze + 0.06);
      const cold = k.hold(t, 0.56, 0.68, 0.87, 0.97);
      const flake = k.at(
        x + 26 * k.swing(drifts, 1.5) * (1 - drifts),
        k.lerp(-14, y - 146 - 8 * inhale, drifts),
        k.line('M0-13V13M-11-6.5L11 6.5M-11 6.5L11-6.5', '#ffffff', 4.6) +
          k.line('M0-13V13M-11-6.5L11 6.5M-11 6.5L11-6.5', '#a9cdf2', 1.6),
        { angle: 200 * drifts + 12 * tickles * k.swing(t, 30) }
      );
      const look = [
        track(k, t, [
          [0.06, 0.6],
          [0.09, -0.8],
          [0.15, 0.8],
          [0.21, -0.8],
          [0.27, 0.8],
          [0.33, -0.8],
          [0.37, 0.8],
          [0.42, 0],
          [0.97, 0],
          [1, 0.6],
        ]),
        track(k, t, [
          [0.06, -0.7],
          [0.09, 0.8],
          [0.37, 0.8],
          [0.42, 0.7],
          [0.64, 0],
          [0.67, -1],
          [0.75, 0.6],
          [0.97, 0],
          [1, -0.7],
        ]),
      ];
      const dreams = swell(k, t, 0.015, 0.06) * (1 - k.ramp(t, 0.6, 0.63));
      return (
        k.backdrop('lilac', { to: 'sky', by: cold }) +
        paints +
        (cold > 0.02
          ? k.at(0, 0, k.snow(3 * t, { count: 30, ground: 340 }), { opacity: cold })
          : '') +
        k.shadow(x, y, 116) +
        k.at(
          x + quiver,
          y,
          hamster(k, {
            left: left + 0.03 * pats,
            right: right + 0.03 * pats,
            look,
            open: Math.min(1, munch + 0.9 * strain + 0.8 * inhale + 1.2 * blow),
            hold: k.hold(t, 0.395, 0.43, 0.545, 0.57),
            joy: proud,
            press: Math.min(
              1,
              0.9 * strain * (t > 0.485 ? 1 : 0) +
                k.hold(t, 0.825, 0.845, 0.9, 0.915) +
                k.beat(t, 0.935, 0.955)
            ),
            cross: k.hold(t, 0.745, 0.77, 0.82, 0.83),
            wide: 1 + 0.2 * k.hold(t, 0.91, 0.92, 0.95, 0.97),
          }),
          {
            sx: 1 - 0.04 * inhale + 0.07 * blow,
            sy: 1 + 0.05 * inhale - 0.1 * blow + 0.006 * k.swing(t, 4),
          }
        ) +
        nuts.join('') +
        (drifts > 0 && t < sneeze ? flake : '') +
        k.puff(x, y - 112, 62, k.span(t, sneeze, sneeze + 0.07)) +
        (dreams > 0.01
          ? k.at(
              316,
              124,
              k.at(
                -316,
                -124,
                k.thought(404, 66, 124, 100, winter(k), { tone: 'sky', to: [306, 134] })
              ),
              { scale: dreams }
            )
          : '')
      );
    },
  },

  // One is awake, so that all the others can sleep. When the alarm clock rings, it is somebody else.
  dyżur: {
    ms: 6500,
    still: 0.12,
    draw(t, k) {
      const paints =
        k.gradient('sandy', ['#fbdcab', '#e6b47c', '#b97b48']) +
        k.gradient('mound', ['#8f86c4', '#625c9c', '#403c74'], 'x2=".4" y2="1"');
      const [top, bed] = [
        [150, 258],
        [289, 276],
      ];
      const [first, second] = [0.42, 0.855];
      const rings =
        k.hold(t, first - 0.055, first - 0.05, first, first + 0.01) +
        k.hold(t, second - 0.045, second - 0.04, second, second + 0.01);

      // Out of bed and onto the hill, or from the hill head first into bed.
      const leap = (from) => k.span(t, from, from + 0.085);
      const [toBed, toWork] = [leap(first), leap(first + 0.015)];
      const [homeAgain, backAgain] = [leap(second), leap(second + 0.015)];
      const between = ([ax, ay], [cx, cy], u, high) => [
        k.lerp(ax, cx, u),
        k.lerp(ay, cy, u) - high * Math.sin(Math.PI * u),
      ];
      const flight = (from, to, u, high, scale, turns) =>
        u > 0 && u < 1
          ? k.at(
              ...between(from, to, u, high),
              k.at(
                0,
                70,
                guard(k, {
                  gear: false,
                  up: k.hold(u, 0, 0.2, 0.8, 1),
                  wide: 1.2,
                  turn: turns > 0 ? 0.8 : -0.8,
                  yawn: 0.5,
                })
              ),
              { scale, angle: 180 * turns * u ** 1.5 }
            )
          : '';
      // They leave the bed and get into it behind the blanket.
      const above = (art) => (art ? k.clip('M0-60H480V300H0Z', art) : '');
      const flights = above(
        flight([top[0], top[1] - 70], [bed[0], bed[1] - 20], toBed, 70, 1, 1) +
          flight([bed[0], bed[1]], [top[0], top[1] - 46], toWork, 96, 0.68, 0) +
          flight([top[0], top[1] - 46], [bed[0], bed[1]], homeAgain, 70, 0.68, 1) +
          flight([bed[0], bed[1]], [top[0], top[1] - 70], backAgain, 90, 1, 0)
      );

      // The big one looks for danger, slowly and well. The little one looks everywhere.
      const slow = track(k, t, [
        [0.03, 0],
        [0.07, -1],
        [0.14, -1],
        [0.2, 1],
        [0.26, 1],
        [0.3, 0],
      ]);
      const quick = track(k, t, [
        [0.55, 0],
        [0.575, -1],
        [0.61, -1],
        [0.64, 1],
        [0.67, 1],
        [0.695, -1],
        [0.715, -1],
        [0.735, 0],
      ]);
      const tired = k.hold(t, 0.28, 0.32, first - 0.05, first - 0.04);
      const cap = (lift, scale = 1, angle = 0) => k.at(0, -lift, dutyCap(k), { scale, angle });
      const old = guard(k, {
        turn: slow,
        look: [slow, 0],
        raise: 1 - k.hold(t, 0.29, 0.33, 0.965, 0.995),
        lid: 0.45 * tired,
        yawn: k.hold(t, 0.325, 0.335, 0.36, 0.37),
        shut: k.hold(t, 0.325, 0.33, 0.36, 0.365),
        joy: k.hold(t, first - 0.04, first - 0.035, first, first + 0.01),
        gleam: k.swing(t, 3),
        hat: cap(0),
      });
      const slips = k.hold(t, 0.75, 0.76, 0.785, 0.8);
      const young = guard(k, {
        turn: quick,
        look: [quick, 0],
        raise: k.hold(t, 0.54, 0.555, 0.735, 0.75),
        big: 1.3,
        wide: 1.15,
        gleam: k.swing(t, 9),
        shut: 0,
        hat: cap(k.lerp(2, -26, slips), 1.36, k.lerp(-5, 3, slips)),
      });
      const landed = (from) => k.shake(t, from, from + 0.045, 1.5) * (t > from);
      const soft = (from) => ({ sx: 1 + 0.1 * landed(from), sy: 1 - 0.12 * landed(from) });
      const onDuty =
        t < first || backAgain === 1
          ? k.at(...top, old, t < first ? {} : soft(second + 0.1))
          : toWork === 1 && t < second
            ? k.at(...top, young, { ...soft(first + 0.1), scale: 0.68 })
            : '';
      // The cap goes over by itself.
      const passes = k.span(t, first, first + 0.105) + k.span(t, second, second + 0.105);
      const capAt = t < second ? passes : 2 - passes;
      const flying = (t > first && t < first + 0.1) || (t > second && t < second + 0.1);
      const hat = flying
        ? k.at(
            top[0],
            k.lerp(top[1] - 151, top[1] - 106, capAt) - 46 * Math.sin(Math.PI * capAt),
            dutyCap(k),
            {
              angle: 360 * k.ramp(capAt, 0, 1),
              scale: k.lerp(1, 0.93, capAt),
            }
          )
        : '';

      const breath = (i) => 2.4 * k.swing(t, 3, 0.2 * i);
      const awake =
        k.hold(t, first - 0.04, first - 0.03, first, first + 0.01) +
        k.hold(t, second - 0.03, second - 0.02, second, second + 0.01);
      const sleeper = (x, y, tone, angle, i, scale = 0.86, more = {}) =>
        k.at(
          x,
          y + breath(i),
          meerkatHead(k, {
            shut: 1,
            yawn: 0.35 + 0.35 * k.swing(t, 3, 0.2 * i),
            hat: nightcap(k, tone),
            ...more,
          }),
          { angle, scale }
        );
      const inBed =
        t < first + 0.015
          ? 'young'
          : toBed === 1 && t < second + 0.015
            ? 'old'
            : homeAgain === 1
              ? 'young'
              : '';
      const ducks = (at) => 1 - k.ramp(t, at, at + 0.015);
      const pops =
        inBed === 'old'
          ? k.pop(t, first + 0.09, first + 0.13) * ducks(second)
          : t > second
            ? k.pop(t, second + 0.09, second + 0.13)
            : ducks(first);
      return (
        k.backdrop('night') +
        paints +
        k.moon(412, 64, 28) +
        k.solid(
          'M28 332Q12 332 20 319C44 284 70 257 106 252C138 246 184 248 206 258C232 270 252 296 264 319Q271 332 256 332Z',
          'mound',
          9
        ) +
        k.line('M70 300Q90 288 112 290M150 306Q168 298 190 302', '#a9a0da', 4, 0.35) +
        k.shadow(top[0] + 2, 256, 44) +
        k.shadow(345, 336, 118) +
        onDuty +
        hat +
        (inBed
          ? above(
              sleeper(
                285,
                250 + 60 * (1 - pops),
                'teal',
                -9,
                0,
                inBed === 'old' ? 0.88 : 0.66,
                awake > 0.5 ? { shut: 0, wide: 1.25, look: [-0.9, 0.3] } : {}
              )
            )
          : '') +
        sleeper(347, 252, 'gold', 5, 1) +
        sleeper(406, 250, 'plum', 11, 2) +
        flights +
        k.at(345, 266, blanket(k, 2 + breath(1)), { sx: 0.95 }) +
        k.zzz(388, 200, (2 * t) % 1, { size: 19, tone: '#aebcf5' }) +
        k.clock(238, 312, 20, {
          bells: true,
          tone: 'teal',
          time: 6 * (k.span(t, 0, first) + k.span(t, first + 0.1, second)),
          ring: rings,
          t,
        })
      );
    },
  },

  // The sun goes from Monday to Sunday. Whoever has the mop that day sweats, and the other two put on
  // their sunglasses.
  grafik: {
    ms: 6500,
    still: 0.722,
    draw(t, k) {
      const [left, top, wide, high] = [131, 95, 44, 74];
      const [starts, each] = [0.27, 0.095];
      // The day of the sun: it stays, and then it jumps to the next one.
      const moves = (at) => k.ramp(t, starts + at * each - 0.012, starts + at * each + 0.012);
      const sunAt = range(6).reduce((sum, i) => sum + moves(i + 1), 0);
      const today = Math.round(sunAt);
      const lit = k.hold(t, starts - 0.02, starts, 0.93, 0.95);
      const shines = (day) => lit * Math.max(0, 1 - Math.abs(sunAt - day));
      const back = k.ramp(t, 0.95, 1);

      const cells = week.flatMap((who, col) =>
        range(3).map((row) => {
          const [x, y] = [left + wide * (col + 0.5), top + high * (row + 0.5)];
          const box = k.pill(0, 0, wide - 7, high - 12, 10);
          const at = 0.03 + 0.028 * col;
          const put =
            row === who
              ? Math.min(1.12, k.pop(t, at, at + 0.06)) *
                (1 - k.ramp(t, 0.935 + 0.006 * col, 0.96 + 0.006 * col))
              : 0;
          const busy = shines(col);
          const wipes = busy * k.swing(t, 38);
          return (
            k.at(x, y, k.inset(box, '#f3e2c6', 4)) +
            (put > 0.01
              ? k.at(
                  x,
                  y - 60 * Math.max(0, 1 - put),
                  k.solid(box, theirTones[row], 4) +
                    k.at(3 * wipes, 2 - 2 * busy, mop(k), {
                      angle: 13 * wipes,
                      scale: 0.8 + 0.2 * busy,
                      opacity: 0.6 + 0.4 * busy,
                    }),
                  { scale: put * (1 + 0.13 * busy) }
                )
              : '')
          );
        })
      );
      // The day of today comes last, so that it lies over its neighbours.
      const order = range(21).sort(
        (a, b) => Number(Math.floor(a / 3) === today) - Number(Math.floor(b / 3) === today)
      );

      const faces = portraits.map((draw, row) => {
        const duty = week.reduce(
          (sum, who, i) => (who === row ? sum + moves(i) * (1 - (i < 6 ? moves(i + 1) : 0)) : sum),
          0
        );
        const work = lit * duty;
        const free = lit * (1 - duty);
        const y = top + high * (row + 0.5) + 2;
        const drop = (3 * t + 0.4 * row) % 1;
        return (
          k.at(
            82,
            y,
            k.solid(k.pill(0, 0, 70, 66, 17), theirTones[row], 4) +
              k.path(k.pill(-1, -1, 58, 54, 12), theirLight[row])
          ) +
          k.at(
            82 + 1.4 * work * k.swing(t, 38),
            y + 5 - 2 * free * Math.abs(k.swing(t, 7, 0.2 * row)),
            draw(k, {
              free,
              work,
              look: [0.9, work ? 0.2 : 0],
              blink: k.beat(t, 0.1 + 0.03 * row, 0.13 + 0.03 * row),
            }),
            { scale: 0.86, angle: 4 * free * k.swing(t, 7, 0.2 * row) }
          ) +
          (work > 0.5
            ? k.at(52 - 5 * drop, y - 12 + 26 * drop * drop, sweat(k), {
                scale: 0.62 * k.hold(drop, 0, 0.2, 0.7, 1),
              })
            : '')
        );
      });
      const sunX = left + wide * (0.5 + sunAt * (1 - back));
      const hop = range(6).reduce(
        (sum, i) =>
          sum + k.beat(t, starts + (i + 1) * each - 0.014, starts + (i + 1) * each + 0.014),
        0
      );
      const board =
        k.at(8, 12, k.path(k.pill(240, 188, 436, 304, 26), '#4a1533', 0.13)) +
        k.solid(k.pill(240, 188, 436, 304, 26), 'plum', 7) +
        k.path(k.pill(240, 206, 412, 246, 15), 'paper') +
        k.path(k.pill(sunX, 206, wide + 1, 236, 12), '#ffdf85', 0.85 * lit) +
        [...'PWŚCPSN']
          .map((day, i) => {
            const here = shines(i);
            return k.at(
              left + wide * (i + 0.5),
              63,
              k.write(day, 0, 0, 23, here > 0.5 ? '#ffe48f' : '#fff8ea'),
              {
                scale: 1 + 0.18 * here,
              }
            );
          })
          .join('') +
        order.map((i) => cells[i]).join('') +
        faces.join('') +
        k.at(sunX, 27 - 5 * hop - 5 * Math.sin(Math.PI * back), k.sun(0, 0, 13, 2 * t), {
          scale: 1 + 0.1 * hop,
        });
      return (
        k.backdrop('peach', { ground: 0 }) +
        k.at(240, 338, k.at(-240, -338, board), { scale: 0.95 })
      );
    },
  },

  // Professor Żubrowski has washed the stairs. Now nobody may walk on them, not even he.
  'klatka schodowa': {
    ms: 6200,
    still: 0.395,
    draw(t, k) {
      const paints =
        k.gradient('dado', ['#9fdccb', '#6dbfb0', '#4f9f96']) +
        k.gradient('stone', ['#fff4dd', '#efd9b4', '#cfae84']);
      const next = wayDown.findIndex(([when]) => when > t);
      const [[a, ax, ay], [b, bx, by]] = [
        wayDown[next - 1] ?? wayDown[6],
        wayDown[next] ?? wayDown[7],
      ];
      const u = k.span(t, a, b);
      const [px, py] = [k.lerp(ax, bx, u), k.lerp(ay, by, u)];
      // At each landing he jumps round to the next banister, and at the end down to the ground.
      const turns = [0.22, 0.56].map((at) => k.span(t, at - 0.04, at + 0.04));
      const jump =
        turns.reduce((sum, v) => sum + 34 * Math.sin(Math.PI * v), 0) +
        26 * Math.sin(Math.PI * k.span(t, 0.84, 0.9));
      const facing =
        -Math.cos(Math.PI * k.ramp(turns[0], 0.2, 0.8)) *
        Math.cos(Math.PI * k.ramp(turns[1], 0.2, 0.8));
      const slope = 19.4 * (1 - k.ramp(t, 0.84, 0.89));
      const slides = (from, to) => k.hold(t, from, from + 0.03, to - 0.03, to);
      const fast = slides(-0.05, 0.18) + slides(0.26, 0.52) + slides(0.6, 0.85);
      const way = Math.sign(facing) || 1;
      const rider =
        k.at(
          px - way * 40,
          py - 46,
          k.motion(0, 0, 38, { angle: way > 0 ? 19.4 : 160.6, opacity: 0.9 * fast })
        ) +
        k.actor('profesor', 'lesson_complete', 0.41 + 0.035 * k.swing(t, 6), {
          x: px,
          y: py + 14 * (1 - k.ramp(t, 0.84, 0.88)),
          height: 116,
          lift: jump,
          lean: slope * facing,
          sx: Math.sign(facing || 1) * Math.max(0.15, Math.abs(facing)),
          shadow: k.ramp(t, 0.86, 0.9),
        });

      // Two neighbours want to know who is making that noise.
      const peeps = (at) => k.hold(t, at - 0.05, at, at + 0.09, at + 0.15);
      const curious = (tone, flip, at) =>
        k.bird(flip ? -10 : 10, 0, 40, {
          tone,
          flip,
          open: k.beat(t, at, at + 0.05) + k.beat(t, at + 0.05, at + 0.1),
        });
      const gleam = (x, y, at) => k.sparkle(x, y, 11 * k.beat(t, at, at + 0.12), '#fffef4');
      return (
        k.backdrop('butter', { to: 'rose', by: 0.5, ground: 0, shape: false }) +
        paints +
        [2, 1, 0].map((i) => dado(k, i)).join('') +
        k.at(60, 194, notices(k)) +
        plate(k, 40, floors[2] - 99, '4') +
        plate(k, 440, floors[1] - 99, '3') +
        k.door(40, floors[2], 84, {
          tone: 'blue',
          open: 0.75 * peeps(0.22),
          inside: curious('gold', false, 0.23),
        }) +
        k.door(440, floors[1], 84, {
          tone: 'coral',
          flip: true,
          open: 0.75 * peeps(0.56),
          inside: curious('plum', true, 0.57),
        }) +
        landing(k, 440, floors[1]) +
        landing(k, 40, floors[2]) +
        [2, 0].map((i) => stairs(k, i) + banister(k, i)).join('') +
        k.path('M0 336H480V360H0Z', 'stone') +
        k.line('M0 336H480', '#fffdf4', 5) +
        stairs(k, 1) +
        banister(k, 1) +
        k.puff(42, 330, 36, k.span(t, 0.895, 0.99)) +
        rider +
        gleam(170, 150, 0.31) +
        gleam(276, 188, 0.42) +
        gleam(330, 252, 0.7) +
        gleam(196, 300, 0.8) +
        gleam(214, 88, 0.08)
      );
    },
  },

  // They say there is a dragon in the garden. One goose has it from another goose, and that one has seen
  // it herself.
  podobno: {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      const paints = k.gradient('down', ['#ffffff', '#fbf1ee', '#dccbdc']);
      const [tells, passes, truth] = [0.13, 0.34, 0.72];
      const one = k.hold(t, tells, tells + 0.05, truth + 0.02, truth + 0.07);
      const two = k.hold(t, passes, passes + 0.05, truth + 0.02, truth + 0.07);
      const three = k.hold(t, passes + 0.07, passes + 0.09, truth, truth + 0.03);
      const rumour = swell(k, t, tells + 0.04, tells + 0.1) * (1 - k.ramp(t, truth, truth + 0.025));
      const legend =
        swell(k, t, passes + 0.04, passes + 0.11) * (1 - k.ramp(t, truth + 0.02, truth + 0.045));

      // The worm itself comes in, says hello, and later goes on its way.
      const wx = track(k, t, [
        [0, -30],
        [0.07, 40],
        [0.6, 40],
        [0.8, 300],
        [0.87, 300],
        [0.99, 520],
      ]);
      const crawls =
        k.hold(t, 0, 0.01, 0.05, 0.07) +
        k.hold(t, 0.6, 0.63, 0.77, 0.8) +
        k.hold(t, 0.87, 0.89, 0.97, 0.99);
      const greets = k.hold(t, 0.075, 0.09, 0.115, 0.13) + k.hold(t, 0.81, 0.825, 0.85, 0.865);
      const it = worm(k, {
        look: [k.lerp(0.9, 0.5, greets), -0.8],
        greet: greets,
        joy: greets > 0.5 ? 1 : 0,
        gasp: k.hold(t, passes + 0.09, passes + 0.1, 0.57, 0.6),
        bend: 4 * crawls * k.swing(t, 24),
      });

      const stare = k.hold(t, truth, truth + 0.04, 0.95, 0.99);
      const sorry = k.hold(t, 0.835, 0.865, 0.94, 0.98);
      const shiver = three * k.swing(t, 38);
      const downTo = (x) => [Math.max(-1, Math.min(1, (wx - x) / 90)), 1];
      const mix = (a, b, u) => a.map((v, n) => k.lerp(v, b[n], u));
      const talk = (from) =>
        k.hold(t, from + 0.03, from + 0.05, from + 0.17, from + 0.19) *
        (0.5 + 0.5 * k.swing(t, 16));
      const gooseAt = (x, i, scarf, pose, u, face) =>
        k.at(
          x + (i ? 0.8 : 0.5) * shiver,
          326,
          goose(k, scarf, {
            ...face,
            // Upright, bent to its neighbour, or bent over the truth.
            head: mix(mix([32 + 2 * k.swing(t, 2, 0.3 * i), -124], [46, -112], stare), pose, u),
            tilt: k.lerp(18 * stare, face.tilt, u),
            look: mix(mix([0.7, 0], downTo(x + 46), stare), face.look, u),
            shame: sorry,
            shut:
              k.beat(t, 0.055 + 0.012 * i, 0.08 + 0.012 * i) +
              k.beat(t, 0.88 + 0.01 * i, 0.905 + 0.01 * i),
          })
        );
      const birds = [
        gooseAt(376, 2, 'teal', [28, -134], three, {
          tilt: -9,
          look: [-0.4, -0.9],
          fright: three,
          open: 1.2 * three,
          wide: 1 + 0.32 * three,
        }),
        gooseAt(246, 1, 'gold', [82, -114], two, {
          tilt: 5,
          look: [0.9, -0.1],
          wing: two,
          open: talk(passes) + 0.4 * two * k.ramp(t, passes + 0.18, passes + 0.2),
          wide: 1 + 0.25 * k.hold(t, tells + 0.08, tells + 0.1, truth, truth + 0.03),
        }),
        gooseAt(130, 0, 'coral', [84, -110], one, {
          tilt: 5,
          look: [0.9, -0.1],
          wing: one,
          open: talk(tells) + 0.4 * one * k.ramp(t, tells + 0.18, tells + 0.2),
          wide: 1 + 0.28 * k.hold(t, 0.085, 0.1, truth, truth + 0.03),
        }),
      ];
      const feathers = range(4).map((i) => {
        const u = k.span(t, passes + 0.08 + 0.02 * i, passes + 0.26 + 0.03 * i);
        return u > 0 && u < 1
          ? k.at(
              (i % 2 ? 346 : 440) + 5 * i + 9 * k.swing(u, 2, 0.2 * i),
              238 - 26 * Math.sin(Math.PI * Math.min(1, 2 * u)) + 70 * u,
              k.solid('M0-12C6-6 6 6 0 12C-6 6-6-6 0-12Z', 'down', 2, '#b99bbf'),
              { angle: 60 + 50 * k.swing(u, 2, 0.2 * i), opacity: 1 - k.ramp(u, 0.75, 1) }
            )
          : '';
      });
      const bubble = (x, y, w, h, icon, to, grow) =>
        grow > 0.01
          ? k.at(...to, k.at(-to[0], -to[1], k.speech(x, y, w, h, icon, { to })), { scale: grow })
          : '';
      return (
        k.backdrop('dusk') +
        paints +
        [130, 246, 376].map((x) => k.shadow(x, 326, 52)).join('') +
        feathers.join('') +
        birds.join('') +
        bubble(112, 98, 124, 94, k.at(1, 5, snake(k), { scale: 1.1 }), [222, 184], rumour) +
        bubble(
          328,
          82,
          252,
          134,
          k.at(-8, 6, dragon(k, t, 0.9 + 0.1 * k.swing(t, 9)), { scale: 1.12 }),
          [342, 182],
          legend
        ) +
        k.shadow(wx + 2, 340, 22) +
        k.at(wx, 340, it)
      );
    },
  },
};
