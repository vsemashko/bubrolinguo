/**
 * Unit 2, the first half: something stops, something starts, and somebody has to come. First the
 * brushes that several pictures share, then word by word the creatures and things that only live
 * here, and at the end the pictures. Each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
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

/** Like `k.pop`, with a gentler spring: it hardly goes too far. */
const rise = (k, t, a, b) => 0.6 * k.pop(t, a, b) + 0.4 * k.ramp(t, a, a + 0.6 * (b - a));

/** x y turned around 0 0. */
function turned(x, y, angle) {
  const a = (Math.PI / 180) * angle;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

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

/** A drop of water, its middle at 0 0. `long` stretches it upwards. */
function drop(k, r, { tone = 'water', long = 0 } = {}) {
  const top = -(1.3 + long) * r;
  const way = k.d`M0 ${top}C${0.16 * r} ${0.55 * top} ${0.86 * r} ${-0.3 * r} ${0.86 * r} ${0.3 * r}A${0.86 * r} ${0.8 * r} 0 0 1 ${-0.86 * r} ${0.3 * r}C${-0.86 * r} ${-0.3 * r} ${-0.16 * r} ${0.55 * top} 0 ${top}Z`;
  return (
    k.solid(way, tone, 0.2 * r) + k.oval(-0.34 * r, 0.26 * r, 0.17 * r, 0.3 * r, '#ffffff', 0.9)
  );
}

// ---- przestać: a cloud that may not rain any more ----

/**
 * A cloud with a face around 0 0, 260 px wide. `pour` lets it rain with an open mouth, `gasp` scares
 * it, `hold` 0…1 makes it hold its breath.
 */
function rainCloud(k, { pour, gasp, hold, look }) {
  const body =
    'M-104 66A46 46 0 0 1-118-16A50 50 0 0 1-46-74A60 60 0 0 1 52-76A48 48 0 0 1 116-18A45 45 0 0 1 108 64A44 44 0 0 1 36 78A46 46 0 0 1-36 78A42 42 0 0 1-104 66Z';
  const cheek = (side) => {
    const [x, y, r] = [4 + (50 + 14 * hold) * side, 28, 15 + 18 * hold];
    return (
      (hold > 0.1 ? k.solid(k.disc(x, y, r), 'mist', 6 * hold) : '') +
      k.oval(x, y, 1.15 * r, r, 'flush', 0.7 + 0.3 * hold)
    );
  };
  const brow = (side) =>
    k.d`M${4 + 56 * side} ${-34 + 9 * hold - 9 * gasp}Q${4 + 41 * side} ${-46 - 2 * hold - 11 * gasp} ${4 + 24 * side} ${-39 - 12 * hold - 11 * gasp}`;
  const mouth =
    pour > 0.5
      ? k.path('M-24 16Q4 8 32 16Q32 54 4 56Q-24 54-24 16Z', throat) +
        k.path('M-15 44Q4 32 23 44Q15 56 4 56Q-7 56-15 44Z', blush)
      : gasp > 0.5
        ? k.oval(4, 36, 11, 14, throat)
        : k.line('M-13 32Q-7 24 1 31T17 30', brown, 7);
  return (
    k.solid(body, 'mist', 13) +
    k.line('M-104-32Q-96-56-72-60M-34-84Q-14-104 12-98', '#ffffff', 9, 0.85) +
    both(cheek) +
    both((side) =>
      eye(k, 4 + 38 * side, -9, 18.5, { look, joy: pour, wide: 1 + 0.2 * gasp - 0.05 * hold })
    ) +
    k.line(brow(-1) + brow(1), brown, 7.4) +
    mouth
  );
}

/** A sign that says stop with a hand, its middle at 0 0, on a pole that goes down. */
function stopSign(k, r) {
  const eight = (far) =>
    k.soft(
      range(8).map((i) => turned(0, -far, 45 * i + 22.5)),
      0.16 * r
    );
  const part = (x, y, w, h, angle = 0) =>
    k.at(x * r, y * r, k.path(k.pill(0, 0, w * r, h * r, 0.12 * r), '#fffaf0'), { angle });
  return (
    k.solid(k.pill(0, 1.7 * r, 0.24 * r, 2 * r, 0.1 * r), 'wood', [3, 0]) +
    k.solid(eight(1.08 * r), 'paper', 0.08 * r) +
    k.solid(eight(0.95 * r), 'red', 0.09 * r) +
    part(0.02, 0.25, 0.8, 0.6) +
    part(-0.28, -0.13, 0.19, 0.62) +
    part(-0.07, -0.22, 0.19, 0.78) +
    part(0.14, -0.19, 0.19, 0.74) +
    part(0.34, -0.06, 0.18, 0.56) +
    part(-0.42, 0.18, 0.19, 0.52, -42)
  );
}

/** An umbrella, the end of its stick at 0 0. */
function umbrella(k, tone) {
  const dome =
    'M-62-66C-60-104-30-122 0-122C30-122 60-104 62-66C51-75 38-75 31-66C22-76 9-76 0-66C-9-76-22-76-31-66C-38-75-51-75-62-66Z';
  const panels =
    'M0-124C-22-108-31-86-31-60H0V-124ZM0-124C24-112 46-92 62-60H31C30-86 18-110 0-124Z';
  return (
    k.line('M0-120V-131M0-70V0', brown, 5.4) +
    k.solid(dome, tone, 6) +
    k.clip(dome, k.path(panels, '#fff6dc', 0.45)) +
    k.line('M-47-86Q-38-103-22-110', '#ffffff', 5.4, 0.75)
  );
}

// Twenty places where drops fall, from the left to the right: how late, and where they end.
const showers = range(20).map((i) => ({
  x: 56 + 14.4 * i,
  late: (0.618 * i + 0.13) % 1,
  end: 312 + 28 * ((0.37 * i + 0.2) % 1),
}));

// ---- zacząć: an ostrich and a chick at the starting line ----

/** A running shoe with its heel at 0 0, 40 px long, toe to the right. */
const shoe = (k) =>
  k.solid('M-10-19H5C8-11 27-13 30-3Q31 2 25 2H-9Q-14 2-13-4Z', 'teal', 3) +
  k.line('M-9 1H26', '#fffaf0', 5) +
  k.line('M6-9L11-13M12-7L17-11', '#fffaf0', 3);

/** The head of the ostrich around 0 0, 58 px wide without its beak. It looks to the right. */
function ostrichHead(k, { look, wide, open, joy }) {
  return (
    k.line('M-6-27Q-9-42-20-47M2-29Q2-45-6-54M9-28Q14-41 9-52', '#3b3057', 4.6) +
    k.line('M-26-11Q-38-10-47-19M-26-9Q-36-4-46-6', '#e0982a', 7) +
    k.path('M18 2C30 3 43 4 51 5C43 14 27 17 14 12Z', '#d66f22') +
    k.at(20, -2, k.solid('M-6-10C10-17 32-10 39 4C26 7 8 7-6 7Z', 'orange', 3), {
      angle: -16 * open,
    }) +
    k.solid(
      'M-28-2C-29-22-10-31 5-29C22-28 31-15 29 0C27 15 11 21-4 20C-18 19-27 11-28-2Z',
      'flesh',
      5
    ) +
    k.oval(-13, 7, 7, 5, blush, 0.9) +
    eye(k, -3, -8, 10.5, { look, wide, joy }) +
    eye(k, 19, -9, 9.4, { look, wide, joy }) +
    k.solid('M-28-15C-14-31 18-32 30-16L30-9C16-23-12-23-29-7Z', 'gold', 2.5)
  );
}

/** A wing from its shoulder to its tip, with white feathers at the end. */
function ostrichWing(k, [ax, ay], [bx, by]) {
  const long = Math.hypot(bx - ax, by - ay);
  const angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  const [m, e] = [0.55 * long, long - 14];
  return k.at(
    ax,
    ay,
    k.solid(
      k.d`M${e - 14} -11C${e} -13 ${long + 6} -12 ${long + 8} -6C${long + 2} -4 ${long + 8} 0 ${long + 9} 3C${long + 2} 5 ${long + 4} 9 ${long + 3} 12C${e} 13 ${e - 10} 12 ${e - 16} 9Z`,
      'plume',
      3
    ) +
      k.solid(
        k.d`M-16-3C-14-22 8-24 ${m} -17C${e - 6} -13 ${e + 2} -9 ${e} 0C${e + 2} 8 ${e - 8} 13 ${m} 15C10 22-16 18-16-3Z`,
        'wing',
        [2, 5]
      ),
    { angle }
  );
}

/**
 * An ostrich that runs to the right, over the place 0 0 on the ground. `body` and `head` are [x, y,
 * angle], `wing` is where the tip of its wing is. It stands on its `feet`, two of [x, y, angle], or its
 * legs are a wheel, `turn` degrees far.
 */
function ostrich(k, { body, head, wing, feet, turn, mood }) {
  const [bx, by, tilt] = body;
  const on = (x, y) => {
    const [dx, dy] = turned(x, y, tilt);
    return [bx + dx, by + dy];
  };
  const [pink, deep] = ['#f8b8a4', '#d98270'];
  const leg = ([x, y, angle], [hx, hy], bend) =>
    limb(
      k,
      k.d`M${hx} ${hy}Q${(hx + x) / 2 + bend} ${(hy + y) / 2 - 8} ${x} ${y - 14}`,
      pink,
      deep,
      15
    ) + k.at(x, y, shoe(k), { angle });
  const [wx, wy] = on(2, 74);
  const whirl = range(3).map((i) => {
    const [from, to] = [0, 74].map((more) => turned(47, 0, 1.4 * turn + 120 * i + more));
    return k.d`M${wx + from[0]} ${wy + from[1]}A47 47 0 0 1 ${wx + to[0]} ${wy + to[1]}`;
  });
  const wheel = () =>
    k.oval(wx, wy, 46, 46, pink, 0.55) +
    range(5)
      .map((i) => {
        const a = turn + 72 * i;
        const [dx, dy] = turned(30, 0, a);
        return (
          k.line(k.d`M${wx} ${wy}L${wx + dx} ${wy + dy}`, deep, 12, 0.6) +
          k.at(wx + dx, wy + dy, k.at(-6, 12, shoe(k)), { angle: a - 90, scale: 1.06 })
        );
      })
      .join('') +
    k.line(whirl.join(''), '#fffaf0', 5, 0.8);
  // The neck gets thin when its head comes too late.
  const [nx, ny] = on(46, -14);
  const long = Math.hypot(head[0] - nx, head[1] - ny);
  const late = head[0] < nx + 20;
  const [cx, cy] = turned(-20, 12, head[2]);
  const [ex, ey] = [head[0] + cx, head[1] + cy];
  const neck = late
    ? k.d`M${nx} ${ny}L${ex} ${ey}`
    : k.d`M${nx} ${ny}C${nx + 0.42 * long} ${ny + 0.1 * long} ${ex - 0.34 * long} ${ey + 0.24 * long} ${ex} ${ey}`;
  return (
    (feet ? leg(feet[1], on(-16, 26), 26) : '') +
    k.at(
      bx,
      by,
      k.solid(
        'M-48-4C-66 6-98-2-110-22C-100-30-90-28-82-23C-96-38-98-58-88-70C-78-68-70-58-66-48C-66-60-58-72-48-74C-38-62-38-40-40-24Z',
        'plume',
        6
      ),
      { angle: tilt }
    ) +
    limb(k, neck, pink, deep, Math.max(9, Math.min(23, (23 * 92) / long))) +
    (feet ? '' : wheel()) +
    k.at(
      bx,
      by,
      k.solid(
        'M-62-8C-60-38-30-51 2-49C38-47 64-28 64-2C64 9 60 17 53 22C50 35 40 40 30 38C24 49 8 51 0 43C-8 51-26 49-30 39C-42 41-54 33-54 21C-62 15-64 2-62-8Z',
        'down',
        9
      ) +
        k.line('M-40-28C-30-38-16-42-2-42', '#ffffff', 6, 0.35) +
        k.line(
          'M-46 2q8 9 16 1M-22 14q8 9 16 1M4 20q8 9 16 1M28 12q8 9 16 1M10-22q7 8 14 1M34-14q7 8 14 1',
          '#a797d0',
          3.4,
          0.55
        ),
      { angle: tilt }
    ) +
    (feet ? leg(feet[0], on(-4, 28), 24) : '') +
    k.at(head[0], head[1], ostrichHead(k, mood), { angle: head[2] }) +
    ostrichWing(k, on(30, 2), wing)
  );
}

/** A flag whose pole is held at 0 0 and points up. `out` -1…1 is the side to which its cloth flies. */
function flag(k, t, out) {
  const w = (shift) => 6 * k.swing(t, 9, shift);
  return (
    k.solid(k.pill(0, -44, 8, 156, 4), 'wood', [2, 0]) +
    k.solid(k.disc(0, -124, 7), 'gold', 2) +
    k.solid(
      k.d`M${3 * out} -120C${30 * out} ${-132 + w(0)} ${56 * out} ${-108 + w(-0.2)} ${90 * out} ${-120 + w(-0.4)}V${-62 + w(-0.45)}C${58 * out} ${-50 + w(-0.25)} ${30 * out} ${-72 + w(-0.05)} ${3 * out} -60Z`,
      'leaf',
      [4, 6]
    ) +
    k.line(
      k.d`M${14 * out} -112C${34 * out} ${-120 + w(0)} ${54 * out} ${-103 + w(-0.2)} ${76 * out} ${-110 + w(-0.35)}`,
      '#ffffff',
      5,
      0.5
    )
  );
}

/**
 * A chick in a woolly hat that stands at 0 0, 126 px tall. `push` 0…1 stretches its flippers to the
 * right, `cheer` 0…1 lifts them, `puffed` 0…1 is the dust on it, `hop` lifts its hat.
 */
function pengChick(k, { push, cheer, joy, look, shut, hop, step }) {
  const flipper = (x, y, angle, long) =>
    k.at(
      x,
      y,
      k.solid(
        k.d`M-7 -4C0 -9 8 -5 10 6C13 20 11 ${30 * long} 4 ${35 * long}C-4 ${32 * long} -10 18 -7 -4Z`,
        'fluff',
        3
      ),
      { angle }
    );
  return (
    both((side) => k.oval(15 * side + 2, -3 - 7 * Math.max(0, side * step), 14, 6.5, 'orange')) +
    k.solid(
      'M0-96C24-96 36-80 36-62C36-54 40-44 40-30C40-8 24-2 0-2C-24-2-40-8-40-30C-40-44-36-54-36-62C-36-80-24-96 0-96Z',
      'fluff',
      7
    ) +
    k.path(
      'M2-44C16-44 26-34 26-22C26-10 16-5 2-5C-12-5-22-10-22-22C-22-34-12-44 2-44Z',
      '#f1f4fb',
      0.8
    ) +
    k.path(
      'M0-96C24-96 36-80 36-62C36-56 30-50 22-48C8-44-8-44-22-48C-30-50-36-56-36-62C-36-80-24-96 0-96Z',
      '#39405f'
    ) +
    k.path(
      'M5-68C9-82 33-82 32-64C31-52 18-48 5-48C-8-48-21-52-22-64C-23-82 1-82 5-68Z',
      '#fffaf0'
    ) +
    both((side) => k.oval(5 + 20 * side, -56, 6, 4.4, blush, 0.9)) +
    both((side) => eye(k, 5 + 12 * side, -66, 7.6, { look, joy, shut })) +
    k.path('M-2-58Q6-64 14-58Q11-50 6-49Q1-50-2-58Z', 'orange') +
    flipper(-26, -42, 24 - 60 * push + 130 * cheer, 1) +
    flipper(21, -40, -20 - 62 * push - 112 * cheer, 1 + 0.25 * push) +
    k.at(
      0,
      -hop,
      k.solid('M-35-74C-36-100-18-112 2-112C22-112 38-100 37-74Q2-86-35-74Z', 'coral', 5) +
        k.line('M-33-76Q2-89 35-76', '#c43f35', 15) +
        k.at(-1, -1.6, k.line('M-33-76Q2-89 35-76', 'coral', 12)) +
        k.solid(k.scallop(0, -116, 11, 8), 'paper', 3),
      { angle: -0.5 * hop }
    )
  );
}

// ---- zadzwonić po: a cat in a tree and the fire brigade ----

/** The receiver of an old telephone around 0 0, 92 px long. Its ends look down. */
function receiver(k) {
  const end = (side) =>
    k.at(
      34 * side,
      6,
      k.solid('M-15-12C-8-17 8-17 15-12L18 6C19 14 12 17 0 17C-12 17-19 14-18 6Z', 'red', 4) +
        k.line('M-10 11H10', '#7d1f22', 4, 0.6),
      { angle: -6 * side }
    );
  return (
    k.solid('M-46-6C-40-28 40-28 46-6L28 2C20-8-20-8-28 2Z', 'red', 4) +
    both(end) +
    k.line('M-26-15Q0-23 22-16', '#ffffff', 4.4, 0.6)
  );
}

/** Its curly cord from one point to another. It hangs down by `sag`. */
function cord(k, [ax, ay], [bx, by], sag) {
  const p = (u) => [k.lerp(ax, bx, u), k.lerp(ay, by, u) + 4 * sag * u * (1 - u)];
  const curls = range(16).map((i) => {
    const [[x, y], [nx, ny]] = [p((i + 0.5) / 16), p((i + 1) / 16)];
    const far = (i % 2 ? 9 : -9) / (Math.hypot(nx - x, ny - y) || 1);
    return k.d`Q${x - (ny - y) * far} ${y + (nx - x) * far} ${nx} ${ny}`;
  });
  return k.line(k.d`M${ax} ${ay}${curls.join('')}`, '#8a2226', 3.4);
}

/** The telephone that it belongs to. It stands at 0 0, `dial` turns its dial. */
function telephone(k, dial) {
  const holes = range(8).map((i) => {
    const [x, y] = turned(0, -9.5, 36 * i + dial);
    return k.d`M${x} ${y - 21}v.1`;
  });
  return (
    k.solid('M-15-40H-7V-32H7V-40H15V-26H-15Z', 'red', 3) +
    k.solid(
      'M-19-32H19C27-30 31-14 34-4C35 0 32 2 28 2H-28C-32 2-35 0-34-4C-31-14-27-30-19-32Z',
      'red',
      5
    ) +
    k.oval(0, -20, 15, 14, 'paper') +
    k.line(holes.join(''), 'navy', 4) +
    k.oval(0, -21, 4.4, 4.4, 'gold')
  );
}

/** The helmet of the fire brigade around the middle of its brim. */
const fireHelmet = (k) =>
  k.solid('M-40 2C-42-34-22-50 4-50C30-50 44-32 42 2Z', 'red', 7) +
  k.line('M-4-48C-10-30-10-14-8 0M20-46C28-30 29-14 28 0', '#ffb59a', 4, 0.6) +
  k.solid('M-54 6C-50-6 50-6 56 6C58 14 40 13 2 13C-38 13-56 15-54 6Z', 'red', 4) +
  k.solid('M10-34L26-28C27-14 20-6 10-2C0-6-7-14-6-28Z', 'gold', 3) +
  k.line('M-30-20Q-28-34-18-41', '#ffffff', 5, 0.7);

/**
 * A kitten that sits at 0 0, 150 px tall. `fear` pulls down its ears and its brows, `joy` lets it
 * laugh, `talk` opens its mouth, `call` 0…1 lifts a paw to its ear.
 */
function kitten(k, { fear, joy, talk, look, call }) {
  const [fur, dark] = ['#6a6386', '#352f4c'];
  const ear = (side) =>
    k.at(
      36 * side,
      -120,
      k.solid('M-20 14C-16-10-6-32 6-38C16-30 24-8 22 16Z', 'cat', [4 * side, 3]) +
        k.path('M-9 10C-7-6 0-20 6-25C12-18 15-4 14 10Z', '#f8b0a8'),
      { angle: side * (4 + 24 * fear), sx: side }
    );
  const brow = (side) =>
    k.d`M${35 * side} ${-117 + 5 * fear}Q${25 * side} ${-125 - fear} ${14 * side} ${-118 - 7 * fear}`;
  const [wide, low] = [7 + 2.5 * talk, -71 + 11 * talk];
  const mouth =
    joy > 0.5
      ? k.path('M-13-75Q0-70 13-75Q11-59 0-59Q-11-59-13-75Z', throat) +
        k.path('M-7-64Q0-68 7-64Q5-59 0-59Q-5-59-7-64Z', blush)
      : k.path(
          k.d`M${-wide} -74Q0 -77 ${wide} -74Q${wide - 1} ${low} 0 ${low}Q${1 - wide} ${low} ${-wide} -74Z`,
          throat
        );
  const toe = (side) =>
    k.solid(k.pill(19 * side, -2, 30, 17, 8), 'cat', 3) +
    k.line(k.d`M${19 * side - 4} 1v5M${19 * side + 4} 1v5`, dark, 2.6, 0.7);
  const hand = [k.lerp(42, 59, call), k.lerp(-6, -80, call)];
  return (
    // A tail like a bottle brush.
    k.solid(
      'M22-14C44-10 60-24 62-42C74-46 76-60 68-68C78-78 74-94 60-98C46-98 40-86 44-76C36-68 38-58 42-52C38-42 32-36 18-34Z',
      'cat',
      5
    ) +
    k.line('M52-80L66-76M50-58L64-52M42-42L50-32', dark, 6, 0.55) +
    k.solid('M0-74C26-74 38-48 38-24C38-4 24 2 0 2C-24 2-38-4-38-24C-38-48-26-74 0-74Z', 'cat', 7) +
    k.path(
      'M0-62C14-62 19-44 18-26C17-10 10-4 0-4C-10-4-17-10-18-26C-19-44-14-62 0-62Z',
      '#fffaf0'
    ) +
    both(ear) +
    k.solid(
      'M0-144C34-146 56-124 55-98C54-72 32-58 0-58C-32-58-54-72-55-98C-56-124-34-146 0-144Z',
      'cat',
      8
    ) +
    k.line(
      'M-11-142V-128M0-144V-125M11-142V-128M-54-104L-42-101M-52-90L-41-91M54-104L42-101M52-90L41-91',
      dark,
      5.4,
      0.6
    ) +
    k.path(
      'M0-92C10-96 24-88 23-76C22-64 10-60 0-60C-10-60-22-64-23-76C-24-88-10-96 0-92Z',
      '#fffaf0'
    ) +
    both((side) => k.oval(37 * side, -80, 9, 6.6, blush, 0.85)) +
    both((side) => eye(k, 24 * side, -99, 13.5, { look, joy, wide: 1 + 0.12 * fear })) +
    k.line(brow(-1) + brow(1), brown, 5) +
    mouth +
    k.path('M-6-88Q0-91 6-88Q4-81 0-80Q-4-81-6-88Z', '#e9747c') +
    both(toe) +
    limb(k, 'M-24-52C-40-40-46-24-42-6', fur, dark, 17) +
    limb(
      k,
      k.d`M24-52C${k.lerp(40, 58, call)} -40 ${k.lerp(46, 74, call)} ${k.lerp(-24, -50, call)} ${hand[0] + 14 * call} ${hand[1]}`,
      fur,
      dark,
      17
    )
  );
}

/** A Dalmatian of the fire brigade, from its helmet to its belt. The middle of its head is at 0 0. */
function fireDog(k, { joy, look, reach }) {
  const coat = 'M-30 34C-52 42-62 70-62 150H62C62 70 52 42 30 34Z';
  const spots = [
    [-27, -3, 6, 7],
    [34, 14, 5, 4],
    [8, -29, 5, 4],
    [-33, 16, 4.4, 5],
  ];
  const ear = '#3b3140';
  const hand = [k.lerp(66, 88, reach), k.lerp(62, 6, reach)];
  return (
    k.solid(coat, 'jacket', 9) +
    k.clip(coat, k.line('M-70 104H70', '#fff3c4', 17) + k.line('M-70 104H70', '#c9d3de', 6)) +
    k.line('M2 46V150', '#b9742c', 4, 0.7) +
    k.solid('M-32 30C-20 48 20 48 34 30L38 44C22 62-22 62-38 44Z', 'navy', 3) +
    k.solid('M-34-20C-60-14-66 14-58 36C-52 48-38 42-34 28Z', ear, 5) +
    k.solid(
      'M0-52C32-52 44-24 43 2C42 28 26 42 2 42C-24 42-42 28-42 2C-42-24-30-52 0-52Z',
      'white',
      7
    ) +
    spots.map((spot) => k.oval(...spot, ear)).join('') +
    k.solid('M38-22C56-18 64 4 60 24C54 34 42 30 38 18Z', ear, 4) +
    eye(k, -8, -10, 11, { look }) +
    eye(k, 27, -11, 10.4, { look }) +
    k.solid(
      'M12 4C32-2 44 10 42 23C40 37 24 41 10 39C-6 39-16 33-15 22C-14 9-2 2 12 4Z',
      '#ffffff',
      4
    ) +
    k.path('M4 6C6-2 28-2 29 6C29 13 20 16 16 16C12 16 4 13 4 6Z', brown) +
    k.oval(11, 4, 4, 2.4, '#ffffff', 0.6) +
    (joy > 0.5
      ? k.path('M0 21Q16 27 32 21Q30 39 16 39Q2 39 0 21Z', throat) +
        k.path('M8 33Q16 28 24 33Q22 39 16 39Q10 39 8 33Z', blush)
      : k.line('M16 16V22M2 23Q9 30 16 22Q23 30 30 23', brown, 4)) +
    k.oval(-23, 14, 7, 5.4, blush, 0.8) +
    k.at(2, -41, fireHelmet(k), { angle: 2 }) +
    limb(
      k,
      k.d`M46 76C62 ${k.lerp(90, 78, reach)} ${hand[0] - 2} ${k.lerp(90, 44, reach)} ${hand[0]} ${hand[1]}`,
      '#eda23c',
      '#b9682a',
      26
    ) +
    k.at(
      hand[0] + 2,
      hand[1] - 6,
      k.solid(k.pill(0, 0, 29, 28, 13), 'white', 4) + k.line('M-4-13v7M5-13v7', '#c9b6bd', 2.6)
    )
  );
}

/** A red ladder that leans on something with its top at 0 0. */
const ladder = (k) =>
  k.line(
    range(9)
      .map((i) => k.d`M-22 ${12 + 27 * i}H22`)
      .join(''),
    '#d9a94e',
    8
  ) +
  k.line('M-22-14V250M22-14V250', '#a22932', 10) +
  k.at(-1.5, 0, k.line('M-22-14V250M22-14V250', 'coral', 6));

// ---- zgłosić: a tortoise at the police ----

/** The shell of a tortoise with the middle of its rim at 0 0, 120 px wide. */
function shell(k) {
  const dome = 'M-58 0C-56-44-30-68 0-68C30-68 56-44 58 0Q0 12-58 0Z';
  return (
    k.solid(dome, 'shell', 8) +
    k.clip(
      dome,
      k.line(
        'M-18-52H18L30-26L16-4H-16L-30-26ZM-18-52L-28-72M18-52L28-72M30-26L64-30M-30-26L-64-30M16-4L22 16M-16-4L-22 16',
        '#7a4320',
        5,
        0.75
      )
    ) +
    k.solid(
      'M-62-2C-40 10 40 10 62-2C68 0 68 10 60 13C36 22-36 22-60 13C-68 10-68 0-62-2Z',
      'gold',
      4
    ) +
    k.line('M-38-34Q-32-50-20-56', '#ffffff', 5, 0.6)
  );
}

/**
 * A tortoise without its shell that stands at 0 0 in its underpants, 236 px tall, and looks to the
 * right. `tell` 0…1 lifts a hand, `glad` cheers it up, `step` moves its legs, `talk` opens its mouth.
 */
function bareTortoise(k, { tell, glad, talk, step, look }) {
  const [skin, dark] = ['#9ccf6d', '#5b9950'];
  const leg = (side) => {
    const lift = Math.max(0, side * step);
    return (
      limb(k, k.d`M${19 * side} -52L${21 * side} ${-14 - 10 * lift}`, skin, dark, 27) +
      k.solid(k.pill(21 * side + 5, -8 - 10 * lift, 38, 18, 9), 'skin', 4)
    );
  };
  const pants = 'M-42-88H42L48-42C48-34 8-34 6-42L0-58L-6-42C-8-34-48-34-48-42Z';
  const hearts = [
    [-28, -70, 6.6],
    [0, -76, 6],
    [27, -68, 6.6],
    [-30, -48, 6],
    [30, -47, 6],
  ];
  const hand = [k.lerp(20, 74, tell), k.lerp(-112, -176, tell)];
  const mouth =
    glad > 0.5
      ? k.path('M4-186Q22-180 38-188Q38-168 21-167Q6-168 4-186Z', throat) +
        k.path('M12-174Q22-179 31-175Q29-168 21-167Q14-168 12-174Z', blush)
      : talk > 0.12
        ? k.path(
            k.d`M12 -181Q22 -184 32 -182Q32 ${-180 + 13 * talk} 22 ${-180 + 13 * talk}Q12 ${-180 + 13 * talk} 12 -181Z`,
            throat
          )
        : k.line('M12-176Q22-183 33-178', brown, 4.6);
  const brow = (x, side) =>
    k.d`M${x + 12 * side} ${-224 + 4 * (1 - glad)}Q${x} ${-232} ${x - 11 * side} ${-226 - 6 * (1 - glad)}`;
  return (
    both(leg) +
    k.path('M-38-92C-54-92-62-84-66-76C-54-72-44-74-36-80Z', dark) +
    k.solid('M4-160C30-158 42-124 42-84H-42C-42-124-22-160 4-160Z', 'skin', 7) +
    k.path('M10-146C28-142 36-116 36-84H-22C-22-114-10-146 10-146Z', '#eef0b4') +
    k.line('M-18-104Q8-98 35-104M-13-122Q10-117 32-122', '#cdd28a', 3.6, 0.8) +
    k.solid(pants, 'paper', 6) +
    hearts.map((heart) => k.heart(...heart, 'red')).join('') +
    k.line('M-41-87H41', 'red', 7) +
    // Its other arm covers its chest.
    limb(k, 'M-26-132C-46-116-30-104-2-112', skin, dark, 18) +
    k.solid('M-12-152C-14-170-10-180-12-190H34C32-176 30-166 30-152Q8-140-12-152Z', 'skin', 5) +
    k.solid(
      'M12-250C40-252 60-232 60-204C60-176 42-162 16-162C-14-162-34-178-34-206C-34-234-14-250 12-250Z',
      'skin',
      8
    ) +
    k.line('M-20-226Q-14-238-2-242', '#ffffff', 5.4, 0.6) +
    k.oval(-10, -186, 10, 7, blush, 0.85) +
    k.oval(50, -187, 8, 6.4, blush, 0.85) +
    both((side) => eye(k, 20 + 19 * side, -205, 13, { look })) +
    k.line(brow(39, 1) + brow(1, -1), brown, 5) +
    k.line('M22-191v.1M30-191v.1', dark, 4) +
    mouth +
    limb(
      k,
      k.d`M36-128C${k.lerp(52, 62, tell)} ${k.lerp(-116, -122, tell)} ${k.lerp(44, 78, tell)} ${k.lerp(-100, -146, tell)} ${hand[0]} ${hand[1]}`,
      skin,
      dark,
      18
    )
  );
}

/**
 * A rhino in the uniform of the police, around the middle between its eyes, down to its belt. `stare`
 * widens its eyes, `glad` lets it smile, `cross` lets it look at its own horn. `filed` is art around
 * the middle of a page that sticks on the horn.
 */
function officer(k, { stare, glad, look, cross = 0, filed = '' }) {
  const ear = (side) =>
    k.at(
      50 * side,
      -56,
      k.solid('M-15 14C-20-8-12-30 2-38C16-28 20-8 14 14Z', 'rhino', [4 * side, 3]) +
        k.path('M-7 8C-9-6-4-20 3-26C10-18 11-6 7 8Z', '#f0b3b4'),
      { angle: 26 * side, sx: side }
    );
  const brow = (side) =>
    k.d`M${49 * side} ${-19 - 7 * stare}Q${36 * side} ${-29 - 9 * stare} ${21 * side} ${-19 - 6 * stare}`;
  const nostril = (side) =>
    k.at(27 * side, 52, k.oval(0, 0, 7, 5, '#5d5877'), { angle: 24 * side });
  const horn = 'M-19 46C-18 14-9-8 3-26C11-6 18 16 19 46Q0 56-19 46Z';
  return (
    k.solid('M-66 62C-98 78-116 116-120 200H120C116 116 98 78 66 62Z', 'blue', 12) +
    k.solid('M-40 78L0 132L40 78L54 90L10 160H-10L-54 90Z', 'navy', 4) +
    both(ear) +
    k.solid(
      'M0-66C42-66 64-40 64-10C64 16 76 34 74 56C70 84 36 94 0 94C-36 94-70 84-74 56C-76 34-64 16-64-10C-64-40-42-66 0-66Z',
      'rhino',
      11
    ) +
    k.path(
      'M0 30C36 26 64 38 62 58C60 78 34 86 0 86C-34 86-60 78-62 58C-64 38-36 26 0 30Z',
      '#e9dbe6',
      0.75
    ) +
    both((side) => k.oval(55 * side, 26, 11, 8.5, blush, 0.85)) +
    both((side) =>
      eye(k, 37 * side, -2, 12, {
        look: [k.lerp(look[0], -side, cross), look[1]],
        wide: 1 + 0.25 * stare,
      })
    ) +
    k.line(brow(-1) + brow(1), '#55506e', 8) +
    both(nostril) +
    (glad > 0.5
      ? k.path('M-24 67Q0 74 24 67Q20 86 0 86Q-20 86-24 67Z', throat) +
        k.path('M-12 81Q0 74 12 81Q8 86 0 86Q-8 86-12 81Z', blush)
      : k.line('M-22 71Q0 77 22 71', '#55506e', 5)) +
    // The cap with its star, and in front of it the horn.
    k.solid('M-62-52C-74-90-34-106 0-106C34-106 74-90 62-52Q0-34-62-52Z', 'navy', 8) +
    k.solid('M-58-56Q0-34 58-56L60-40Q0-18-60-40Z', '#20243f', 3) +
    k.path('M-50-38Q0-20 50-38C46-18-46-18-50-38Z', '#4a5282') +
    k.star(0, -74, 15) +
    k.solid(horn, 'horn', [5, 3]) +
    k.clip(horn, k.line('M-24 30Q0 40 24 30M-20 14Q0 23 20 14', '#b98f5e', 3.4, 0.6)) +
    // Only the tip comes through the page.
    (filed &&
      k.at(0, 24, filed) +
        k.oval(1, 11, 17, 5, '#8d7a60', 0.7) +
        k.clip('M-30-40H30V11Q0 17-30 11Z', k.solid(horn, 'horn', [5, 3])))
  );
}

// The shell once more, as the rhino draws it: the way of its pencil in four lines.
const sketch = [
  range(17).map((i) => [
    -31 * Math.cos((Math.PI * i) / 16),
    12 - 38 * Math.sin((Math.PI * i) / 16),
  ]),
  [
    [31, 12],
    [36, 20],
    [-36, 20],
    [-31, 12],
    [31, 12],
  ],
  [
    [-14, -21],
    [-19, -4],
    [-10, 11],
  ],
  [
    [14, -21],
    [19, -4],
    [10, 11],
    [19, -4],
    [-19, -4],
  ],
];

/**
 * As much of some lines as a pen has drawn after a share, 0…1, of its way, and where the pen is now. It
 * goes from the end of a line to the next one without drawing.
 */
function drawnBy(k, lines, share) {
  const far = ([ax, ay], [bx, by]) => Math.hypot(bx - ax, by - ay);
  const steps = lines.flatMap((line, i) => [
    ...(i ? [{ from: lines[i - 1].at(-1), to: line[0], lifted: true }] : []),
    ...line.slice(1).map((to, j) => ({ from: line[j], to, first: !j })),
  ]);
  let left = share * steps.reduce((sum, { from, to }) => sum + far(from, to), 0);
  let [way, tip] = ['', lines[0][0]];
  for (const { from, to, lifted, first } of steps) {
    if (left <= 0) break;
    const u = Math.min(1, left / far(from, to));
    left -= far(from, to);
    tip = [k.lerp(from[0], to[0], u), k.lerp(from[1], to[1], u)];
    if (!lifted) way += k.d`${first ? `M${from[0]} ${from[1]}` : ''}L${tip[0]} ${tip[1]}`;
  }
  return { way, tip };
}

// ---- w ogóle: four llamas and a comb ----

// What grows on their heads, from a great deal to nothing at all. 0 0 is the top of the skull.
const hairdos = {
  /** A cloud of curls. `pull` drags it to the side. */
  afro: (k, { pull }) => {
    const curls = [
      [-34, -20],
      [-8, -34],
      [24, -26],
      [40, -4],
      [-44, 8],
      [-18, -8],
      [12, -2],
      [-12, -62],
      [20, -56],
      [-38, -46],
      [44, -34],
    ];
    return k.at(
      0.5 * pull,
      -24,
      k.solid(k.scallop(0, -14, 66, 14), 'afro', 10) +
        k.line(
          curls.map(([x, y]) => k.d`M${x - 7} ${y}a7.5 7.5 0 1 1 11 6`).join(''),
          k.ink('afro'),
          4,
          0.4
        ) +
        k.line('M-46-34Q-38-56-16-64', '#ffffff', 7, 0.4),
      { sx: 1 + 0.004 * Math.abs(pull), angle: 0.45 * pull }
    );
  },
  /** The quiff of a rock and roll star. `up` -1…1 lets it bounce. */
  quiff: (k, { up }) =>
    k.at(
      0,
      8,
      k.solid(
        'M-40 8C-60-22-44-62-4-68C42-74 70-46 58-20C52-6 38-8 38-18C38-28 26-32 14-24C-2-12-22-8-40 8Z',
        'quiff',
        8
      ) +
        k.line('M-32-14C-28-36-8-48 18-48M-22-6C-14-26 8-36 32-34', k.ink('quiff'), 4, 0.35) +
        k.line('M-34-34C-26-50-12-56 2-58', '#ffffff', 7, 0.55),
      { sy: 1 + 0.12 * up, sx: 1 - 0.05 * up, angle: -3 * up }
    ),
  /** One hair. It has a bow. `straight` 0…1 combs it. */
  single: (k, { straight }) => {
    const p = (curly, combed) => k.n(k.lerp(curly, combed, straight));
    const way = `M0 4C${p(-10, 0)} ${p(-12, -14)} ${p(14, 2)} ${p(-20, -34)} ${p(4, 2)} ${p(-34, -52)}C${p(-6, 2)} ${p(-46, -62)} ${p(-22, 3)} ${p(-32, -72)} ${p(-12, 3)} ${p(-24, -82)}`;
    const loop = (side) =>
      k.solid(
        k.d`M0 0C${6 * side} -13 ${22 * side} -14 ${23 * side} -4C${24 * side} 8 ${10 * side} 9 0 0Z`,
        'coral',
        2.5
      );
    return (
      k.line(way, '#5b2f45', 6.5) +
      k.at(0, -3, both(loop) + k.solid(k.disc(0, 0, 5.4), 'coral', 2), { angle: -4 })
    );
  },
};

/**
 * A llama that looks at us, the middle between its eyes at 0 0. Its neck leaves the stage below. `tone`
 * is its wool and `hair` what is on its head. `sad` 0…1 slants its brows, `joy` closes its eyes, `ears`
 * 0…1 lets them hang.
 */
function llama(k, { tone, hair = '', bald, look, sad, joy, shut, ears, tilt }) {
  const ink = k.ink(tone);
  const ear = (side) =>
    k.at(
      27 * side,
      -36,
      k.solid('M-10 8C-17-14-12-40 3-55C15-42 17-12 10 10Z', tone, [3 * side, 3]) +
        k.path('M-4 2C-8-14-5-30 3-40C9-30 9-12 5 4Z', '#f4a9a4', 0.9),
      { angle: side * (12 + 36 * ears), sx: side }
    );
  const brow = (side) =>
    k.d`M${32 * side} ${-24 + 5 * sad - 3 * joy}Q${22 * side} ${-31 - 1 * sad - 3 * joy} ${12 * side} ${-25 - 8 * sad - 3 * joy}`;
  const wool = (y, w) =>
    range(4)
      .map((i) => k.d`M${-w + (i * 2 * w) / 3 - 9} ${y + 5 * (i % 2)}q9 10 18 0`)
      .join('');
  const skull =
    'M0-52C31-52 46-32 43-5C41 12 34 22 31 36C27 58 15 67 0 67C-15 67-27 58-31 36C-34 22-41 12-43-5C-46-32-31-52 0-52Z';
  // The same without its upper part: there the wool ends in a frill, and bare skin begins.
  const shorn =
    'M-43-20Q-37-32-29-26Q-24-36-15-29Q-8-38 0-30Q8-38 15-29Q24-36 29-26Q37-32 43-20Q44-12 43-5C41 12 34 22 31 36C27 58 15 67 0 67C-15 67-27 58-31 36C-34 22-41 12-43-5Q-44-12-43-20Z';
  return (
    k.solid(
      'M-24 30C-36 44-34 58-40 70C-34 82-44 94-40 106C-46 120-40 132-46 144C-42 164-50 190-54 240H54C50 190 42 164 46 144C40 132 46 120 40 106C44 94 34 82 40 70C34 58 36 44 24 30Z',
      tone,
      10
    ) +
    k.line(wool(84, 24) + wool(116, 26) + wool(148, 28), ink, 4, 0.3) +
    k.at(
      0,
      40,
      k.at(
        0,
        -40,
        both(ear) +
          (bald
            ? k.solid('M0-66C33-66 46-44 43-12H-43C-46-44-33-66 0-66Z', 'scalp', 7) +
              k.line('M-29-39C-26-49-18-55-7-57M4-58H6', '#ffffff', 7, 0.95) +
              k.solid(shorn, tone, 8)
            : k.solid(skull, tone, 8)) +
          k.path(
            'M0 18C18 16 29 28 28 42C27 58 14 66 0 66C-14 66-27 58-28 42C-29 28-18 16 0 18Z',
            '#fffaf2',
            0.92
          ) +
          both((side) => k.oval(33 * side, 15, 9, 6.6, blush, 0.75 + 0.25 * sad)) +
          both((side) => eye(k, 21 * side, -5, 12.2, { look, joy, shut })) +
          k.line(brow(-1) + brow(1), brown, 5) +
          k.path('M-10 28Q0 24 10 28Q7 38 0 39Q-7 38-10 28Z', '#7b4a55') +
          (sad > 0.5
            ? k.line('M0 39V45M-12 55Q-6 47 0 51T12 53', brown, 4.2)
            : joy > 0.5
              ? k.line('M0 39V44', brown, 4) +
                k.path('M-13 45Q0 49 13 45Q11 59 0 59Q-11 59-13 45Z', throat)
              : k.line('M0 39V45M-13 47Q-7 54 0 46Q7 54 13 47', brown, 4.2)) +
          (hair && k.at(0, -46, hair)),
        {}
      ),
      { angle: tilt }
    )
  );
}

/** A comb whose middle is at 0 0. Its teeth point down. */
const comb = (k) =>
  k.solid(
    `M-54-12H54Q60-12 60-6V0H-60V-6Q-60-12-54-12Z` +
      range(12)
        .map(
          (i) =>
            k.d`M${-58 + 9.9 * i} -2H${-52 + 9.9 * i}L${-53 + 9.9 * i} 20Q${-55 + 9.9 * i} 23 ${-57 + 9.9 * i} 20Z`
        )
        .join(''),
    'coral',
    2.5
  ) + k.line('M-50-7H-14', '#ffffff', 3.4, 0.7);

// ---- usterka: a robot with one square wheel ----

/** A wheel around 0 0. `way` gives the outline of its tyre for a size, `turn` is how far it has rolled. */
function wheel(k, way, r, turn) {
  const spokes = range(4).map((i) => {
    const [x, y] = turned(0, -0.56 * r, 90 * i + turn);
    return k.d`M0 0L${x} ${y}`;
  });
  return (
    k.solid(way(r), 'tyre', 6) +
    k.path(way(0.68 * r), 'steel') +
    k.line(spokes.join(''), '#7f8b9c', 0.13 * r) +
    k.solid(k.disc(0, 0, 0.24 * r), 'coral', 2.4)
  );
}
// Half a side of the square wheel, and the radius of its corners: without them it could not roll at all.
const [half, corner] = [54, 14];
/** The outline of the square wheel. It turns itself, so that the light on it stays where it is. */
const squareTyre = (k, turn) => (r) => {
  const corners = [
    [-r, -r],
    [r, -r],
    [r, r],
    [-r, r],
  ].map(([x, y]) => turned(x, y, turn));
  return k.soft(corners, (1.17 * corner * r) / half);
};

/** How high the axle of the square wheel is and how far it has come, after so many degrees. */
function clonks(degrees) {
  const a = (degrees * Math.PI) / 180;
  const [sin, cos] = [Math.sin(a), Math.cos(a)];
  return {
    high: corner + (half - corner) * (cos + Math.abs(sin)),
    way: corner * a + (half - corner) * (1 - cos + sin),
  };
}
const side = clonks(90).way;

/**
 * A robot that rolls to the right, without its wheels. 0 0 is the axle of the back one. `head` moves
 * its head on the spring, [right, down, angle]. `worry` 0…1 slants its brows, `shock` 0…1 widens its
 * eyes, `alarm` lights its lamp and `found` its screen.
 */
function robot(k, { head, worry, shock, alarm, found, look, blink }) {
  const [nx, ny] = [84 + head[0], -122 + head[1]];
  const coils = range(4).map((i) => {
    const p = (u) => [k.lerp(82, nx, u), k.lerp(-104, ny, u)];
    const [[ax, ay], [bx, by]] = [p((i + 0.25) / 4), p((i + 0.75) / 4)];
    return k.d`L${ax - 15} ${ay}L${bx + 15} ${by}`;
  });
  const glow = '#9ff3ff';
  const eyes = both((s) =>
    k.at(
      25 * s + 9 * look[0],
      -51 + 6 * look[1],
      k.path(k.pill(0, 0, 22 + 3 * shock, k.lerp(30 + 7 * shock, 4, blink), 11), glow) +
        (blink < 0.5 ? k.path(k.pill(-3.5, -7, 8, 9, 3.5), '#ffffff') : '')
    )
  );
  const brow = (s) =>
    k.d`M${40 * s} ${-73 + 5 * worry - 2 * shock}Q${27 * s} ${-79 + 2 * worry - 2 * shock} ${14 * s} ${-73 - 5 * worry - 2 * shock}`;
  const smile = k.lerp(10, -8, worry);
  const [mx, my] = [8 * look[0], -22 + 2 * look[1]];
  const face =
    k.line('M22-94C24-104 30-107 34-112', '#7f8b9c', 5.4) +
    (alarm > 0.02 ? k.oval(35, -119, 40, 40, 'alarm', alarm) : '') +
    k.solid(k.disc(35, -119, 11), k.blend('#8f2c32', '#ff5a48', Math.min(1, alarm)), 3) +
    both((s) => k.solid(k.pill(76 * s, -46, 18, 42, 9), 'coral', 3)) +
    k.solid(k.pill(0, -48, 148, 98, 40), 'tin', 9) +
    k.inset(k.pill(0, -46, 118, 68, 28), '#2b3058', 5) +
    k.line('M-61-78Q-57-88-43-90', '#ffffff', 5.6, 0.9) +
    eyes +
    k.line(brow(-1) + brow(1), glow, 4.6, Math.max(worry, shock)) +
    (shock > 0.5
      ? k.oval(mx, my, 6, 6.5, glow)
      : k.line(
          k.d`M${mx - 11} ${my - 0.3 * smile}Q${mx} ${my + smile} ${mx + 11} ${my - 0.3 * smile}`,
          glow,
          4.8
        ));
  const screen = k.pill(80, -66, 88, 56, 16);
  return (
    k.line(`M82-104${coils.join('')}L${k.n(nx)} ${k.n(ny)}`, '#7f8b9c', 7.6) +
    k.solid(k.pill(84, -20, 238, 36, 17), 'coral', [0, 7]) +
    k.solid(
      'M18-106C32-115 132-115 146-106C164-94 170-60 166-28H-2C-6-60 0-94 18-106Z',
      'tin',
      10
    ) +
    k.inset(screen, 'teal', 4) +
    (found < 0.99
      ? k.line('M53-52A28 28 0 0 1 107-52', '#e9fff8', 4.6) +
        k.line(k.d`M80 -51L${80 + 20 * (0.5 - alarm)} ${-73 + 3 * alarm}`, 'coral', 5)
      : '') +
    (found > 0.01
      ? k.at(0, 0, k.inset(screen, 'red', 4) + k.write('!', 80, -66, 38, '#fff6e6', 30), {
          opacity: found,
        })
      : '') +
    k.at(nx, ny, face, { angle: head[2] })
  );
}

/** A magnifier with its grip at 0 0. The middle of its glass is `far` below, r wide. */
const magnifier = (k, far, r) =>
  k.solid(k.pill(0, 0.5 * (far - r) - 14, 21, far - r + 40, 10), 'navy', [4, 3]) +
  k.solid(k.pill(0, far - r - 9, 29, 17, 6), 'gold', 3) +
  k.line(k.disc(0, far, r), '#dc982c', 13) +
  k.at(-1.4, -1.6, k.line(k.disc(0, far, r), 'gold', 8.5));

// ---- awaria: a tower block, a cable, and a mouse that was hungry ----

// Who lives in the block: the window, a shape that moves in its light with 0 0 on the sill, and where
// its eyes are. The giraffe needs three floors, but only one pair of eyes.
const tenants = [
  {
    at: [0, 0],
    eyes: [-4, -27],
    art: 'M-26 24C-28-14-20-22-14-24L-17-46L-5-37H5L16-46L14-24C22-20 26-10 24 24ZM20 2C40 2 41-18 31-26L25-21C32-14 30-6 20-4Z',
    turn: [0, 4],
  },
  {
    at: [1, 0],
    eyes: [0, -24],
    art: 'M-13 40L-10 0C-22-2-30-8-28-16C-26-24-16-24-13-32L-17-46L-10-47L-6-35H6L10-47L17-46L13-32C16-24 26-24 28-16C30-8 22-2 10 0L13 40Z',
    turn: [3, 0],
  },
  { at: [1, 1], art: 'M-13 40L-10-60H10L13 40Z', turn: [3, 0] },
  { at: [1, 2], art: 'M-13-60H11L16-20C34-18 40 0 38 40H-34C-34 10-24-12-13-24Z', turn: [0, 0] },
  {
    at: [2, 0],
    eyes: [2, -25],
    art: 'M-22 26C-24-18-18-42 2-42C8-54 16-48 11-41C20-38 24-28 24-23L36-17L23-12C22 0 20 4 19 26Z',
    turn: [0, 9],
  },
  {
    at: [0, 1],
    eyes: [0, -20],
    art: 'M-34 24C-34-4-28-8-24-10C-30-22-26-34-20-38C-30-46-18-57-10-45C-4-47 4-47 10-45C18-57 30-46 20-38C26-34 30-22 24-10C28-8 34-4 34 24Z',
    turn: [0, 3],
  },
  {
    at: [2, 1],
    eyes: [-2, -22],
    art: 'M-24 26C-26 8-26 0-24-6C-38-2-40-34-22-36C-14-44 8-46 16-34C22-28 20-14 22-6C23 1 28 0 28-6V-24C27-31 36-32 36-24V-4C36 12 22 13 16 6L15 26Z',
    turn: [0, 6],
  },
  {
    at: [0, 2],
    eyes: [0, -16],
    art: 'M-25 26C-27-8-24-20-15-26C-26-52-18-62-9-55C-4-50-4-40-4-31H4C4-40 4-50 9-55C18-62 26-52 15-26C24-20 27-8 25 26Z',
    turn: [0, 7],
  },
  {
    at: [2, 2],
    eyes: [0, -23],
    art: 'M-24 26C-26 8-22 0-15-4C-20-7-22-12-22-18C-20-8-24 2-31 0C-39-4-36-34-16-40C-8-45 8-45 16-40C36-34 39-4 31 0C24 2 20-8 22-18C22-12 20-7 15-4C22 0 26 8 24 26Z',
    turn: [0, 5],
  },
];
/** The middle of the sill of a window: its column from the left and its floor from the top. */
const sill = ([col, floor]) => [54 + 92 * col, 110 + 80 * floor];

/** One window with its light, 0…1, and who is behind it. Without light one sees only two eyes. */
function flat(k, t, place, on, { look, blink, party }) {
  const [x, y] = sill(place);
  const home = tenants.filter(({ at }) => at[0] === place[0] && at[1] === place[1]);
  const pane = k.pill(x, y - 27, 72, 58, 5);
  const shape = home.map(({ art, turn }, i) =>
    k.at(
      x + turn[0] * k.swing(t, 4, 0.2 * i),
      y + 1 - 9 * party,
      k.path(art, k.blend('#1b2050', '#7a3b52', on)),
      { angle: turn[1] * k.swing(t, 6, 0.31 * place[0] + 0.17 * place[1]) * on }
    )
  );
  const eyes = home.map(({ eyes: spot }) => {
    if (!spot || on > 0.5 || blink > 0.97) return '';
    const [ex, ey] = [x + spot[0], y + spot[1]];
    const high = 10.5 * (1 - blink);
    return both((side) => {
      const px = ex + 11.5 * side;
      return (
        k.oval(px, ey, 9.4, high, '#fff3b4') +
        k.clip(
          k.d`M${px - 9.4} ${ey}A9.4 ${high} 0 0 1 ${px + 9.4} ${ey}A9.4 ${high} 0 0 1 ${px - 9.4} ${ey}Z`,
          k.oval(px + 4 * look[0], ey + 4 * look[1], 5.2, 6, '#1b2050')
        )
      );
    });
  });
  return (
    k.path(k.pill(x, y - 27, 80, 66, 7), k.blend('#4a4a86', '#fff3dc', on)) +
    k.inset(
      pane,
      k.blend('#262c60', '#ffd76a', on),
      4,
      (on > 0.02 ? k.oval(x - 14, y - 40, 52, 40, 'glow', 0.9 * on) : '') + shape.join('')
    ) +
    k.clip(pane, eyes.join('')) +
    k.path(k.pill(x, y + 7, 86, 8, 3), k.blend('#3d3d78', '#ffe9c4', on))
  );
}

/**
 * A mouse that sits at 0 0, 160 px tall with its ears. `shock` 0…1 lets its fur stand on end and covers
 * it with soot, `chew` 0…1 puffs its cheeks, `gasp` and `grin` move its mouth. `paws` are the places of
 * its two paws.
 */
function gnawer(k, { shock, chew, look, blink, gasp, grin, paws }) {
  const fur = k.blend('#a99fc6', '#6d6186', shock);
  const deep = k.blend('#776c9c', '#453b5e', shock);
  // Around a middle: `count` tips of fur that stick out as far as `far`.
  const bristles = (y, near, far, count, wide) =>
    k.soft(
      range(2 * count).map((i) => {
        const [dx, dy] = turned(0, -(i % 2 ? near : far * (i % 4 ? 1 : 0.9)), (180 * i) / count);
        return [wide * dx, y + dy];
      }),
      3
    );
  const ear = (side) =>
    k.solid(k.disc(38 * side, -132, 26), 'mouse', 4) + k.oval(39 * side, -130, 16, 16, '#f3a5ae');
  const whisker = (side) => {
    const kink = 5 * shock;
    return k.d`M${24 * side} -84L${36 * side} ${-87 - kink}L${46 * side} ${-88 + kink}L${58 * side} ${-92 - kink}M${24 * side} -78L${37 * side} ${-77 + kink}L${47 * side} ${-75 - kink}L${58 * side} ${-74 + kink}`;
  };
  const arm = ([x, y], side) =>
    limb(k, k.d`M${28 * side} -56Q${46 * side} ${y + 30} ${x} ${y}`, fur, deep, 15);
  const brow = (side) =>
    k.d`M${29 * side} ${-122 - 3 * shock}Q${19 * side} ${-131 - 3 * shock} ${9 * side} ${-124 - 8 * shock}`;
  return (
    k.line('M-30-8C-58-10-66 8-60 26S-66 50-54 56', '#c97a8c', 8) +
    k.line('M-31-9C-59-11-67 7-61 25S-67 49-55 55', '#f3a5ae', 5) +
    both((side) => k.oval(21 * side, -3, 17, 8, '#f3a5ae')) +
    (shock > 0.03 ? k.path(bristles(-40, 34, 36 + 19 * shock, 11, 1.02), deep) : '') +
    k.solid(
      'M0-88C25-88 40-54 40-27C40-7 24 0 0 0C-24 0-40-7-40-27C-40-54-25-88 0-88Z',
      'mouse',
      7
    ) +
    k.path(
      'M0-58C15-58 24-42 24-24C24-10 14-5 0-5C-14-5-24-10-24-24C-24-42-15-58 0-58Z',
      '#efe6f3',
      1 - 0.45 * shock
    ) +
    both(ear) +
    (shock > 0.03 ? k.path(bristles(-98, 42, 42 + 21 * shock, 13, 1.1), deep) : '') +
    k.solid(
      'M0-138C30-138 48-119 47-95C46-71 27-58 0-58C-27-58-46-71-47-95C-48-119-30-138 0-138Z',
      'mouse',
      8
    ) +
    k.line('M-30-122Q-23-131-12-133', '#ffffff', 5, 0.5 * (1 - shock)) +
    k.path(
      'M0-94C13-97 27-88 26-76C25-65 13-61 0-61C-13-61-25-65-26-76C-27-88-13-97 0-94Z',
      '#efe6f3',
      1 - 0.3 * shock
    ) +
    both((side) => k.oval((31 + 4 * chew) * side, -82, 9 + 4 * chew, 7 + 3 * chew, blush, 0.9)) +
    both((side) => eye(k, 18 * side, -105, 12.5, { look, shut: blink, wide: 1 + 0.2 * shock })) +
    k.line(brow(-1) + brow(1), brown, 5) +
    k.line(whisker(-1) + whisker(1), '#453b5e', 2.6, 0.75) +
    (shock > 0.03
      ? k.oval(-26, -118, 8, 5, '#2c2440', 0.4 * shock) +
        k.oval(33, -96, 6, 7, '#2c2440', 0.4 * shock) +
        k.oval(-14, -34, 9, 6, '#2c2440', 0.35 * shock)
      : '') +
    (grin > 0.5
      ? k.path('M-17-79Q0-74 17-79Q17-66 0-64Q-17-66-17-79Z', '#ffffff') +
        k.line(
          'M-17-79Q0-74 17-79Q17-66 0-64Q-17-66-17-79ZM-8-76V-66M0-75V-64M8-76V-66',
          brown,
          2.8
        )
      : gasp > 0.5
        ? k.oval(0, -72, 9, 11, throat) + k.path('M-6-81H6V-75Q0-73-6-75Z', '#ffffff')
        : k.path('M-6-78H6V-69Q0-66-6-69Z', '#ffffff') + k.line('M0-78V-68', '#cbb7c4', 1.6)) +
    k.path('M-8-93Q0-97 8-93Q6-84 0-83Q-6-84-8-93Z', '#ef7f8e') +
    arm(paws[0], -1) +
    arm(paws[1], 1)
  );
}

/** A flash of lightning around 0 0, 2 r high. */
const bolt = (k, r, tone) =>
  k.path(
    k.soft(
      [
        [0.24, -1],
        [-0.62, 0.16],
        [-0.06, 0.16],
        [-0.24, 1],
        [0.62, -0.2],
        [0.06, -0.2],
      ].map(([x, y]) => [x * r, y * r]),
      0.12 * r
    ),
    tone
  );

/** The box from which the block gets its power, the middle of its foot at 0 0, 108 px wide, 82 high. */
const powerBox = (k) =>
  k.shadow(0, 0, 70) +
  k.solid(k.pill(0, -39, 108, 80, 9), 'teal', 7) +
  k.solid(k.pill(0, -80, 120, 14, 6), 'steel', 4) +
  k.solid(k.pill(50, -92, 26, 20, 6), 'navy', 3) +
  k.line('M27-58H43M27-48H43M27-38H43', '#1f6b70', 5, 0.7) +
  k.at(
    -14,
    -34,
    k.solid(
      k.soft(
        [
          [0, -29],
          [31, 23],
          [-31, 23],
        ],
        8
      ),
      'gold',
      3
    ) + k.at(0, 6, bolt(k, 14, '#383d60'))
  );

/** A red lamp that turns, its foot at 0 0. `on` 0…1 is its light, `turn` the way of its beam. */
function beacon(k, on, turn) {
  // The beam goes to one side, then to the other.
  const beam = (side) => {
    const seen = Math.max(0, Math.cos(turn) * side);
    return k.path(
      k.d`M0 -14L${180 * side} ${-14 - 44 * seen}V${-14 + 48 * seen}Z`,
      'beam',
      on * seen
    );
  };
  return (
    (on > 0.02 ? k.oval(0, -14, 74, 74, 'alarm', on) + beam(1) + beam(-1) : '') +
    k.solid('M-14-4V-14C-14-32 14-32 14-14V-4Z', k.blend('#8f2c32', '#ff4a3a', on), 4) +
    k.line('M-6-19Q-5-23-1-24', '#ffffff', 3.6, 0.8) +
    k.solid(k.pill(0, -2, 38, 9, 4), 'navy', 2)
  );
}

// ---- kaloryfer: a radiator, and what becomes of a cat on it ----

const ribs = range(7).map((i) => 48 * (i - 3));

/** An iron radiator with its valve, the middle of its top at 0 0, 330 px wide and 190 high. */
function radiator(k) {
  const rib = (x) =>
    k.solid(k.pill(x, 84, 45, 170, 21), 'enamel', [6, 4]) +
    k.line(k.d`M${x + 1} 30V138`, k.ink('enamel'), 4, 0.22) +
    k.line(k.d`M${x - 13} 24V104`, '#ffffff', 5, 0.85);
  return (
    k.path(k.pill(0, 34, 320, 30, 12) + k.pill(0, 138, 320, 30, 12), k.ink('enamel')) +
    both((side) => k.solid(k.pill(122 * side, 176, 24, 32, 7), 'enamel', 4)) +
    k.line('M150 142H194Q206 142 206 154V184', '#8f9bad', 17) +
    k.line('M150 139H194Q209 140 209 154V184', '#dfe5ea', 8) +
    k.solid(k.pill(206, 189, 36, 12, 6), 'steel', 2.5) +
    k.solid(k.pill(186, 142, 28, 31, 7), 'steel', 4) +
    k.solid(k.pill(186, 119, 9, 20, 3), 'steel', 2) +
    k.solid(k.pill(186, 104, 44, 19, 8), 'red', 4) +
    k.line('M172 100H188', '#ffffff', 4, 0.6) +
    ribs.map(rib).join('')
  );
}

// Between the ribs the cat runs down: where, and how far.
const runs = [
  [120, 24],
  [72, 46],
  [24, 30],
  [-24, 54],
  [-72, 34],
];

/**
 * A cat on the radiator, the middle of its belly at 0 0. `melt` goes from 0, a cat that sits, to 1, a
 * cat that runs down between the ribs. `nap` closes its eyes, `breath` -1…1 lifts its back.
 */
function radiatorCat(k, { melt, nap, breath, look, tongue }) {
  const [fur, dark] = ['#f19440', '#b9571d'];
  const mix = (sits, runs) => k.lerp(sits, runs, melt);
  const [left, right, back] = [mix(-80, -142), mix(100, 156), mix(-96, -48) - 3 * breath];
  const belly = runs
    .map(([place, far]) => {
      const [x, end] = [place * mix(0.68, 1), 6 + far * Math.max(0, melt)];
      return k.d`L${x + 17} 3C${x + 12} ${0.3 * end} ${x + 10} ${end} ${x} ${end}C${x - 10} ${end} ${x - 12} ${0.3 * end} ${x - 17} 3`;
    })
    .join('');
  const body = k.d`M${left} 5C${left - mix(16, 8)} ${0.75 * back} ${mix(-70, -100)} ${back} ${mix(-10, -20)} ${back}C${mix(70, 90)} ${back} ${right + mix(14, 10)} ${0.7 * back} ${right} 5${belly}L${left} 5Z`;
  // The legs become long and thin.
  const leg = (x, end) => {
    const [w, way] = [mix(26, 19), k.d`M${x} -8Q${x - 3} ${0.5 * end} ${x} ${end}`];
    return (
      limb(k, way, fur, dark, w) +
      k.solid(k.pill(x, end + 2, 31, 26, 12), 'milk', 4) +
      k.line(k.d`M${x - 5} ${end + 6}v6M${x + 5} ${end + 6}v6`, '#c98f63', 2.8, 0.8)
    );
  };
  const tail = k.d`M${right - 20} ${mix(-16, -14)}C${right + mix(30, 24)} ${mix(-10, -20)} ${right + mix(34, 20)} ${mix(-50, 30)} ${right + mix(20, 14)} ${mix(-74, 96)}`;
  const stripe = (x, h) => k.d`M${x} ${back + 6}Q${x + 7} ${back + 0.5 * h} ${x - 1} ${back + h}`;
  const ear = (side) =>
    k.at(
      34 * side,
      -30,
      k.solid('M-21 14C-18-12-8-34 5-42C17-32 25-8 21 16Z', 'ginger', [4 * side, 3]) +
        k.path('M-10 9C-8-9 0-22 5-28C12-20 15-5 13 10Z', '#f8b0a0'),
      { angle: side * mix(4, 26), sx: side }
    );
  const cheek = mix(57, 64);
  const skull = k.d`M0 -45C36 -47 ${cheek} -24 ${cheek} 2C${cheek} ${mix(28, 32)} 34 ${mix(42, 46)} 0 ${mix(42, 46)}C-34 ${mix(42, 46)} ${-cheek} ${mix(28, 32)} ${-cheek} 2C${-cheek} -24 -36 -47 0 -45Z`;
  const brow = (side) =>
    k.d`M${36 * side} ${-20 - 3 * nap}Q${26 * side} ${-27 - 3 * nap} ${15 * side} ${-21 - 3 * nap}`;
  const head =
    both(ear) +
    k.solid(skull, 'ginger', 8) +
    k.line(
      'M-12-43V-28M0-45V-25M12-43V-28M-56-6L-43-3M-55 9L-43 7M56-6L43-3M55 9L43 7',
      dark,
      6,
      0.65
    ) +
    k.path(
      'M0 8C11 3 28 11 27 24C26 36 12 41 0 41C-12 41-26 36-27 24C-28 11-11 3 0 8Z',
      '#fff4e0'
    ) +
    both((side) => k.oval(39 * side, 20, 10, 7, blush, 0.9)) +
    both((side) => eye(k, 25 * side, 0, 13.5, { look, shut: nap })) +
    k.line(brow(-1) + brow(1), brown, 5) +
    (tongue > 0.05
      ? k.solid(
          k.d`M-7 27H7V${31 + 13 * tongue}Q0 ${41 + 16 * tongue} -7 ${31 + 13 * tongue}Z`,
          '#ff8a80',
          2
        )
      : '') +
    k.path('M-7 11Q0 8 7 11Q5 18 0 19Q-5 18-7 11Z', '#e0605c') +
    k.line('M0 19V23M-13 25Q-6 32 0 24Q6 32 13 25', brown, 4) +
    k.line('M-56 17L-78 14M-56 24L-76 28M56 17L78 14M56 24L76 28', dark, 2.4, 0.55);
  return (
    k.line(tail, dark, 26) +
    k.at(-2, -2, k.line(tail, fur, 20)) +
    k.solid(body, 'ginger', [8, 7]) +
    k.line(
      stripe(mix(6, 16), 30) + stripe(mix(34, 54), 28) + stripe(mix(60, 92), 24),
      dark,
      8,
      0.6
    ) +
    leg(mix(54, 98), mix(-2, 74)) +
    leg(mix(-16, -32), mix(-2, 146)) +
    leg(mix(-62, -130), mix(-2, 104)) +
    k.at(mix(-52, -84), mix(-58, 10) - breath, head, { angle: mix(0, -6), scale: mix(1, 1.06) })
  );
}

// ---- piec: a stove with a good appetite ----

/** A flame that stands at 0 0 and is `h` high. `lean` bends its tip. */
const flame = (k, h, lean, tone) =>
  k.path(
    k.d`M0 0C${-0.42 * h} 0 ${-0.44 * h} ${-0.36 * h} ${-0.2 * h + 0.3 * lean} ${-0.6 * h}C${-0.16 * h + 0.5 * lean} ${-0.44 * h} ${-0.04 * h + 0.7 * lean} ${-0.62 * h} ${lean} ${-h}C${0.1 * h + 0.6 * lean} ${-0.7 * h} ${0.42 * h} ${-0.5 * h} ${0.36 * h} ${-0.2 * h}C${0.32 * h} ${-0.05 * h} ${0.16 * h} 0 0 0Z`,
    tone
  );

/** A log around 0 0, 92 px long. We look at its end on the right. */
function log(k) {
  return (
    k.solid(k.pill(0, 0, 92, 34, 16), 'bark', [0, 6]) +
    k.line('M-32-8H4M-24 5H-4M8 4H20', '#5e3319', 3.4, 0.55) +
    k.oval(33, 0, 13, 16.5, '#f3cf97') +
    k.line(k.disc(33, 0, 8), '#c98f52', 2.4, 0.9) +
    k.oval(33, 0, 2.6, 3, '#c98f52')
  );
}

/**
 * An iron stove that stands at 0 0, 232 px tall without its pipe. Its door is its mouth: `open` 0…1
 * swings it, `heat` 0…1 lets it glow, `joy` closes its eyes, `full` fills its cheeks.
 */
function stove(k, t, { open, heat, joy, full, look, inside }) {
  const leg = (side) =>
    k.solid(
      k.d`M${54 * side} -30L${84 * side} -30L${92 * side} -6Q${93 * side} 2 ${84 * side} 2H${70 * side}Q${62 * side} 2 ${61 * side} -6Z`,
      'iron',
      4
    );
  const body = k.d`M-86 -28C${-108 - 5 * full} -80 ${-104 - 5 * full} -156 -80 -204H80C${104 + 5 * full} -156 ${108 + 5 * full} -80 86 -28Z`;
  const [cy, r] = [-92, 52];
  const flicker = (i) => 1 + 0.14 * k.swing(t, 13 + 4 * i, 0.31 * i);
  const fire =
    k.oval(0, cy + 30, 60, 46, 'ember') +
    k.at(-22, cy + 50, flame(k, 62 * flicker(1), 5 * k.swing(t, 9), '#f0692f')) +
    k.at(24, cy + 50, flame(k, 58 * flicker(2), 6 * k.swing(t, 8, 0.3), '#f0692f')) +
    k.at(1, cy + 52, flame(k, 74 * flicker(0), 6 * k.swing(t, 7, 0.6), '#ff9a35')) +
    k.at(-1, cy + 52, flame(k, 44 * flicker(3), 4 * k.swing(t, 10, 0.2), '#ffe07a'));
  // Shut, the door covers the hole. Open, it stands out to the left.
  const wide = Math.cos(Math.PI * 0.62 * open);
  const slots = [-24, -8, 8, 24]
    .map((x) => k.d`M${x + r} ${-20 + 0.2 * Math.abs(x)}V${22 - 0.3 * Math.abs(x)}`)
    .join('');
  const door =
    k.solid(k.disc(r, 0, r - 1), 'iron', [5, 5]) +
    k.line(slots, k.blend('#ff9a35', '#2c2e4a', open), 8.5) +
    k.line(slots, k.blend('#ffe07a', '#2c2e4a', open), 3.6) +
    k.solid(k.pill(2 * r - 6, 0, 11, 26, 5), 'gold', 2);
  const brow = (side) =>
    k.d`M${44 * side} ${-187 - 3 * joy}Q${31 * side} ${-196 - 3 * joy} ${17 * side} ${-188 - 3 * joy}`;
  return (
    leg(-1) +
    leg(1) +
    k.solid(k.pill(30, -300, 46, 190, 6), 'iron', [7, 0]) +
    k.solid(k.pill(30, -222, 58, 15, 6), 'gold', 3) +
    k.solid(body, 'kiln', 13) +
    k.line(
      k.d`M${-84 - 3 * full} -168Q${-94 - 4 * full} -124 ${-92 - 4 * full} -84`,
      '#ffffff',
      8,
      0.5
    ) +
    k.solid(k.pill(0, -30, 188, 24, 11), 'iron', 5) +
    k.solid(k.pill(0, -206, 186, 22, 10), 'iron', 5) +
    k.line('M-80-211H-34', '#ffffff', 4, 0.4) +
    both((side) => k.oval(66 * side, -128, 19, 15, 'warm', 0.6 + 0.4 * heat)) +
    both((side) => eye(k, 31 * side, -164, 15, { look, joy })) +
    k.line(brow(-1) + brow(1), '#4a1a22', 7) +
    k.solid(k.disc(0, cy, r + 9), 'gold', 5) +
    k.inset(k.disc(0, cy, r), '#33121c', 7, open > 0.02 ? inside + fire : '') +
    k.at(-r, cy, door, { sx: wide || 0.01 })
  );
}

/**
 * A tongue of fire from one point to another. `sag` bends it down. It is thick in the mouth, thin at
 * its tip, and burns along its upper edge.
 */
function fireTongue(k, t, [ax, ay], [bx, by], sag) {
  const xs = [ax, k.lerp(ax, bx, 0.3), k.lerp(ax, bx, 0.72), bx];
  const ys = [ay, ay + sag, by + 0.5 * sag, by];
  const on = ([a, b, c, d], u) =>
    (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d;
  const p = (u) => [on(xs, u), on(ys, u)];
  const steps = 16;
  /** Its outline: half as wide as `wide` at the root, `licks` lets the upper edge burn. */
  const body = (wide, licks) => {
    const edge = (side) =>
      range(steps + 1).map((i) => {
        const u = i / steps;
        const [[x, y], [nx, ny]] = [p(u), p(Math.min(1, u + 0.02) - (u > 0.98 ? 0.04 : 0))];
        const sign = u > 0.98 ? -1 : 1;
        const [dx, dy] = [sign * (nx - x), sign * (ny - y)];
        const long = Math.hypot(dx, dy) || 1;
        const burns =
          side < 0 && i % 2 && i > 1 ? licks * (1 + 0.35 * k.swing(t, 15, 0.21 * i)) : 0;
        const far = wide * (1 - 0.5 * u) + burns;
        return [
          x - (side * dy * far) / long - 0.7 * burns * (dx / long),
          y + (side * dx * far) / long,
        ];
      });
    return k.soft([...edge(-1), ...edge(1).reverse()], 6);
  };
  return (
    k.path(body(17, 13), '#f0692f') + k.path(body(12, 8), '#ff9a35') + k.path(body(5, 2), '#ffe07a')
  );
}

// ---- piwnica: what is under the house, and who comes to visit ----

/** A small house, the middle of its doorstep at 0 0, 156 px wide and 104 high. */
function smallHouse(k) {
  const pane = (x) =>
    k.path(k.pill(x, -30, 30, 30, 4), '#fff6dc') +
    k.path(k.pill(x, -30, 23, 23, 3), '#ffd873') +
    k.line(k.d`M${x} -41V-19M${x - 11} -30H${x + 11}`, '#fff6dc', 3);
  const roof = [
    [-78, -54],
    [-46, -100],
    [46, -100],
    [78, -54],
  ];
  return (
    k.solid(k.pill(44, -88, 18, 36, 3), 'coral', 3) +
    k.solid(k.pill(0, -28, 134, 60, 5), 'cream', 7) +
    k.solid(k.soft(roof, 9), 'coral', [5, 6]) +
    k.line('M-50-73H-26M-10-73H14M30-73H52M-36-88H-14M2-88H26', '#b8392f', 3.4, 0.5) +
    pane(-40) +
    pane(40) +
    k.solid(k.pill(0, -20, 27, 44, 5), 'teal', 3) +
    k.oval(7, -19, 2.4, 2.4, 'gold')
  );
}

/** A jar that stands at 0 0, 42 px high. `tone` is what is in it. */
const jar = (k, tone) =>
  k.path(k.pill(0, -17, 32, 34, 7), '#ffffff', 0.6) +
  k.solid(k.pill(0, -15, 27, 27, 5), tone, 3) +
  k.line('M-9-25V-11', '#ffffff', 3.6, 0.8) +
  k.solid(k.pill(0, -37, 27, 9, 3), 'steel', 2);

/** The picture that hides the hole, 96 by 116 px around 0 0: a strawberry in a golden frame. */
const painting = (k) =>
  k.solid(k.pill(0, 0, 96, 116, 9), 'gold', 5) +
  k.inset(k.pill(0, 0, 74, 94, 4), 'sky', 4) +
  k.solid('M0 32C-26 14-31-10-20-18C-10-24 10-24 20-18C31-10 26 14 0 32Z', 'red', 5) +
  k.line('M-11-6v.1M9-6v.1M-3 6v.1M13 5v.1M3 17v.1M-13 6v.1', '#ffd98a', 3.4) +
  k.path(
    'M0-14C-10-8-18-14-22-22C-14-26-8-24-4-20C-4-28 0-33 6-35C9-28 7-24 5-20C10-25 16-25 22-21C17-13 8-9 0-14Z',
    'leaf'
  );

/**
 * A badger from the head to the belt, the middle of its face at 0 0. It has brought its bib. `joy`
 * 0…1 closes its eyes and opens its mouth.
 */
function badger(k, { joy, look }) {
  const [black, white] = ['#3b3345', '#fffaf0'];
  const ear = (side) =>
    k.solid(k.disc(43 * side, -45, 17), white, 3) + k.oval(42 * side, -43, 10, 10, black);
  const stripe = (side) =>
    k.path(
      k.d`M${8 * side} 26C${10 * side} 2 ${12 * side} -28 ${26 * side} -56C${42 * side} -54 ${57 * side} -34 ${55 * side} -8C${46 * side} 6 ${28 * side} 20 ${8 * side} 26Z`,
      black
    );
  const brow = (side) =>
    k.d`M${38 * side} ${-31 - 2 * joy}Q${28 * side} ${-38 - 2 * joy} ${17 * side} ${-32 - 2 * joy}`;
  const head = 'M0-60C36-62 60-38 59-6C58 26 36 50 0 52C-36 50-58 26-59-6C-60-38-36-62 0-60Z';
  return (
    k.solid('M-40 30C-62 54-66 88-62 128H62C66 88 62 54 40 30Z', 'pelt', 9) +
    k.solid('M-34 42C-20 60 20 60 34 42C40 62 34 88 0 96C-34 88-40 62-34 42Z', 'paper', 4) +
    k.line('M-24 66H24M-18 80H18', 'coral', 4, 0.8) +
    both(ear) +
    k.solid(head, white, 8, '#8d7f9c') +
    k.clip(head, both(stripe)) +
    k.line('M-6-50Q0-52 6-50', '#ffffff', 5, 0.9) +
    both((side) => k.oval(43 * side, 19, 10, 7, blush, 0.9)) +
    both((side) => eye(k, 28 * side, -13, 11.5, { look, joy, ink: '#fff6dc' })) +
    k.line(brow(-1) + brow(1), '#fff6dc', 4) +
    (joy > 0.2
      ? k.at(
          0,
          32,
          k.path('M-15 0Q0 6 15 0Q13 17 0 17Q-13 17-15 0Z', throat) +
            k.path('M-8 13Q0 7 8 13Q6 17 0 17Q-6 17-8 13Z', blush),
          { sy: joy }
        )
      : k.line('M0 26V33M-14 34Q-7 41 0 33Q7 41 14 34', brown, 4)) +
    k.solid('M-14 18C-14 9 14 9 14 18C14 27 5 31 0 31C-5 31-14 27-14 18Z', '#2b2233', 2.5) +
    k.oval(-5, 16, 4.4, 2.6, '#ffffff', 0.75)
  );
}
/** One of its paws around 0 0, made for digging. */
const digger = (k) =>
  [-13, -4, 5, 13]
    .map((x, i) => {
      const high = i % 3 ? 27 : 22;
      return k.path(k.d`M${x - 4} -10L${x} ${-high}L${x + 4} -10Z`, '#fff6e6');
    })
    .join('') + k.solid('M-18 3C-20-11-10-17 1-17C14-17 21-8 18 5C15 16-13 17-18 3Z', '#4d4359', 4);

// ---- fachowiec: a hedgehog, its tools, and a heap of boards ----

/** Tools with the end of the handle at 0 0. They point up. */
const tools = {
  hammer: (k) =>
    k.solid(k.pill(0, -32, 12, 70, 5), 'wood', [3, 0]) +
    k.solid(
      'M-26-84H12C22-84 28-78 31-68C24-70 18-70 14-66H-26Q-30-66-30-70V-80Q-30-84-26-84Z',
      'steel',
      4
    ) +
    k.line('M-23-79H4', '#ffffff', 3.4, 0.8),
  saw: (k) => {
    const teeth = range(9).map(
      (i) => k.d`L${15.5 - 0.3 * i} ${-26 - 7.4 * i}L${20 - 0.3 * i} ${-29.6 - 7.4 * i}`
    );
    return (
      k.solid(
        `M-15-20L-7-90Q-6-95-1-95H13${[...teeth].reverse().join('')}L16-20Z`,
        'steel',
        [3, 2]
      ) +
      k.solid('M-19-26H19Q24-26 23-20L18 6Q16 13 8 13H-10Q-18 13-19 5Z', 'coral', 4) +
      k.oval(1, -8, 8, 9, k.ink('coral'), 0.6)
    );
  },
  ruler: (k) =>
    k.solid(k.pill(-1, -20, 13, 52, 3), 'gold', 3) +
    k.at(
      -2,
      -44,
      k.solid(k.pill(0, -21, 13, 52, 3), '#ffd667', 3) +
        k.line('M-3-38h5M-3-28h8M-3-18h5M-3-8h8', '#8a5a1f', 2.2),
      { angle: 52 }
    ) +
    k.line('M-4-34h5M-4-24h8M-4-14h5M-4-4h8', '#8a5a1f', 2.2) +
    k.oval(-2, -44, 3.6, 3.6, '#8a5a1f'),
  square: (k) =>
    k.solid(k.pill(-8, -36, 13, 80, 3), 'steel', [3, 2]) +
    k.solid(k.pill(12, -70, 52, 14, 4), 'wood', 3) +
    k.line('M-11-20h5M-11-32h7M-11-44h5M-11-56h7', '#7c8a9d', 2.2),
  level: (k) =>
    k.solid(k.pill(0, -38, 22, 92, 5), 'teal', 4) +
    k.path(k.pill(0, -52, 11, 26, 5), '#e6ffb8') +
    k.oval(0, -52, 4, 5, '#8fcf5a'),
};

/** The spikes of a hedgehog around 0 0, from one angle to another. */
const spikes = (k, count, from, to, near, far) => {
  const points = range(2 * count + 1).map((i) =>
    turned(0, -(i % 2 ? far : near), k.lerp(from, to, i / (2 * count)))
  );
  return k.soft([...points, [30, 40], [-30, 60]], 5);
};

/**
 * A hedgehog in working clothes that stands at 0 0 and looks to the right, 262 px tall. All tools but the
 * hammer stick in its back. `hand` is where its right paw is, `wink` closes an eye, `proud` lifts its
 * moustache, `rustle` shakes its spikes.
 */
function craftsman(k, { hand, elbow, wink, proud, look, rustle, held, thumb }) {
  const inBack = (name, x, y, angle, scale = 1) =>
    k.at(x, y, tools[name](k), { angle: angle + rustle, scale });
  const boot = (x) =>
    k.solid(
      k.d`M${x - 18} 2H${x + 24}Q${x + 30} 2 ${x + 28} -6C${x + 24} -16 ${x + 10} -18 ${x + 6} -26H${x - 18}Q${x - 23} -12 ${x - 18} 2Z`,
      'boot',
      4
    );
  const [fur, dark] = ['#e8b98a', '#a8714a'];
  const [hx, hy] = hand;
  const chest = 'M-50-118C-62-90-64-76-60-58H58C62-78 60-94 50-118Z';
  return (
    boot(-28) +
    boot(24) +
    k.at(-14, -128, k.solid(spikes(k, 11, -150, 30, 100, 130), 'quill', 6), {
      angle: 0.6 * rustle,
    }) +
    inBack('level', -80, -92, -108) +
    inBack('saw', -84, -136, -72, 0.86) +
    inBack('ruler', -84, -176, -46) +
    inBack('square', -56, -204, -22) +
    k.at(-10, -126, k.solid(spikes(k, 10, -158, 28, 82, 108), 'quillb', 5), { angle: rustle }) +
    // A checked shirt, trousers, and a belt with a pocket full of nails.
    k.solid(chest, 'coral', 7) +
    k.clip(
      chest,
      k.line(
        'M-70-100H70M-70-80H70M-38-124V-50M-14-124V-50M10-124V-50M34-124V-50',
        '#ffe0cf',
        5,
        0.5
      )
    ) +
    k.solid('M-61-66C-63-40-60-26-54-12H-6L0-24L6-12H54C60-26 62-40 59-66Z', 'denim', 7) +
    k.solid(k.pill(-1, -64, 126, 15, 6), 'boot', 3) +
    k.solid(k.pill(6, -64, 20, 18, 5), 'gold', 2.5) +
    k.line('M34-62V-74M41-62V-76M48-62V-73', '#c6cfd8', 4) +
    k.solid('M26-62H56L53-38Q52-33 46-33H35Q29-33 28-38Z', 'boot', 4) +
    // Its left paw rests on its hip, or shows that all is well.
    limb(k, 'M-44-106C-76-92-78-72-50-62', fur, dark, 20) +
    // The face.
    k.solid(
      'M-40-200C-10-222 46-220 64-190C78-176 98-166 112-156C122-146 116-132 100-130C78-110 28-104-2-112C-34-120-52-146-50-172C-50-186-46-196-40-200Z',
      'fur',
      8
    ) +
    k.at(-34, -178, k.solid(k.disc(0, 0, 17), 'quillb', 3) + k.oval(1, 2, 9, 9, '#f0a08c')) +
    k.oval(4, -142, 13, 9, blush, 0.85) +
    eye(k, 28, -170, 13, { look, shut: wink }) +
    eye(k, 66, -168, 11.5, { look }) +
    k.line(
      k.d`M12 ${-191}Q26 ${-198 + 4 * wink} 40 ${-191 + 3 * wink}M55 ${-188 - 2 * proud}Q63 ${-194 - 2 * proud} 71 ${-187 - 2 * proud}`,
      '#6b3f26',
      6
    ) +
    k.solid(
      k.d`M92 -136C76 -146 48 -140 38 ${-122 - 5 * proud}C28 ${-118 - 9 * proud} 20 ${-122 - 10 * proud} 16 ${-130 - 10 * proud}C14 ${-112 - 6 * proud} 34 -100 56 -106C72 -108 84 -116 92 -124C98 -114 108 -112 118 -118C128 -122 132 ${-132 - 6 * proud} 130 ${-142 - 6 * proud}C126 ${-134 - 5 * proud} 118 -132 112 -134C104 -140 98 -142 92 -136Z`,
      'stache',
      4
    ) +
    k.solid(k.disc(113, -152, 12), '#3a1a10', 3) +
    k.oval(109, -157, 4, 3, '#ffffff', 0.7) +
    // The hard hat, and a pencil behind the ear.
    k.solid('M-50-194C-60-242-24-264 8-264C46-264 76-238 72-198Q10-218-50-194Z', 'gold', 8) +
    k.line('M-8-262C-12-246-12-232-11-214M22-262C28-246 30-232 30-212', '#c98420', 4, 0.5) +
    k.line('M7-262V-216', '#fff0b8', 9, 0.75) +
    k.solid(
      'M-60-192C-30-212 40-220 78-206C96-200 108-192 104-186C100-181 88-187 72-191C36-200-14-198-50-180C-60-177-68-186-60-192Z',
      'gold',
      4
    ) +
    k.line('M-38-222Q-34-240-18-248', '#ffffff', 6, 0.8) +
    k.at(
      -32,
      -184,
      k.solid(k.pill(0, 0, 9, 56, 3), 'red', 2) +
        k.path('M-4.5 28H4.5L0 39Z', '#ffe9c9') +
        k.path('M-1.9 34.4H1.9L0 39Z', '#3a1a10') +
        k.path(k.pill(0, -28, 9, 9, 3), 'steel'),
      { angle: -64 }
    ) +
    held +
    limb(k, k.d`M42 -104Q${elbow[0]} ${elbow[1]} ${hx} ${hy}`, fur, dark, 20) +
    k.solid(k.pill(hx, hy, 29, 27, 12), 'fur', 4) +
    (thumb > 0.1
      ? k.solid(k.pill(hx - 4, hy - 16, 11, 24, 5.5), 'fur', 2)
      : k.line(k.d`M${hx - 4} ${hy - 9}v8M${hx + 5} ${hy - 9}v8`, dark, 3, 0.7))
  );
}

/** A board `long` px long and `wide` px wide that stands upright around 0 0. */
const plank = (k, long, wide, tone) =>
  k.solid(k.pill(0, 0, wide, long, 4), tone, [3.5, 3]) +
  k.line(k.d`M${-0.22 * wide} ${-0.34 * long}V${0.1 * long}`, '#ffffff', 2.6, 0.4);

// What a birdhouse is made of: a part, its place in the house around the middle of its floor, and its
// place in the heap around the foot of the post. Both are [x, y, angle].
const parts = [
  { art: (k) => plank(k, 122, 14, 'wood'), home: [0, -6, 90], heap: [2, -50, 86] },
  { art: (k) => plank(k, 74, 21, '#eab375'), home: [-40, -47, 0], heap: [-24, -10, 90] },
  { art: (k) => plank(k, 74, 21, '#d99a5c'), home: [40, -47, 0], heap: [32, -10, 91] },
  { art: (k) => plank(k, 88, 21, '#dea166'), home: [-20, -54, 0], heap: [-12, -30, 88] },
  { art: (k) => plank(k, 88, 21, '#e8b072'), home: [20, -54, 0], heap: [24, -31, 93] },
  { art: (k) => plank(k, 100, 21, '#d6955a'), home: [0, -60, 0], heap: [-2, -68, 96] },
  { art: (k) => plank(k, 85, 17, 'teal'), home: [-32, -93, 52], heap: [-12, -85, 84] },
  { art: (k) => plank(k, 85, 17, 'teal'), home: [32, -93, 128], heap: [14, -101, 95] },
];
const hole = [0, -58];

export const pictures = {
  // Rain, rain, rain, until somebody holds up a sign. The cloud holds its breath, and its last drop too.
  przestać: {
    ms: 5800,
    still: 0.55,
    draw(t, k) {
      const [stops, gives] = [0.24, 0.87];
      const wet = 1 - k.hold(t, stops, 0.4, gives, 1);
      const paints =
        k.gradient('mist', [
          '#ffffff',
          k.blend('#e9eefb', '#bccbe8', wet),
          k.blend('#b3c0e4', '#7f94c6', wet),
        ]) +
        k.gradient('water', ['#c4ecff', '#5db8f2', '#2f86d6']) +
        k.halo('flush', '#ff6f5e', 0.95);
      const gasp = k.hold(t, stops, stops + 0.01, stops + 0.06, stops + 0.09);
      const hold = k.hold(t, stops + 0.08, stops + 0.15, gives, gives + 0.03);
      const strain = hold * k.swing(t, 46);
      const pour = t < stops || t > gives + 0.04;

      // Each drop falls again and again, as long as the cloud lets it go.
      const round = 0.1;
      const rain = showers.map(({ x, late, end }, i) => {
        const u = (t / round + late) % 1;
        const left = k.after(t, u * round);
        if (left > stops - 0.01 && left < gives + 0.05) return '';
        const roof = Math.abs(x - 134) < 48 ? 206 + 0.011 * (x - 134) ** 2 : end;
        const [fall, splash] = [u / 0.8, (u - 0.8) / 0.2];
        if (fall < 1)
          return k.at(x, k.lerp(176, roof, fall * (0.55 + 0.45 * fall)), drop(k, 7.5 + (i % 3)));
        const spray = (side) =>
          k.d`M${x + side * (5 + 9 * splash)} ${roof - 2}l${side * (3 + 3 * splash)} ${-8 * (1 - splash)}`;
        return k.line(spray(-1) + spray(1), '#5db8f2', 4, 1 - splash);
      });

      // One more drop would like to come, and has to go back in.
      const cheeky = k.hold(t, 0.42, 0.54, 0.62, 0.66);
      const held =
        cheeky > 0.02
          ? k.at(222, 174 + 30 * cheeky, drop(k, 4 + 10 * cheeky, { long: 0.9 * cheeky }))
          : '';
      // Is it over? The bird has a look from under its umbrella.
      const dry = k.hold(t, 0.4, 0.47, gives + 0.03, gives + 0.07);

      const sign =
        k.pop(t, stops - 0.05, stops + 0.03) * (1 - k.ramp(t, gives - 0.01, gives + 0.07));
      const scold = 7 * k.beat(t, 0.55, 0.7) + 5 * k.shake(t, stops, stops + 0.12, 3);
      const puddle = (x, y, rx) =>
        k.oval(x, y, rx, 0.17 * rx, '#6fb9ec', 0.75) +
        k.oval(x - 0.2 * rx, y - 0.02 * rx, 0.5 * rx, 0.05 * rx, '#e9f8ff', 0.8);
      return (
        k.backdrop('sky', { to: 'lilac', by: 0.85 * wet }) +
        paints +
        puddle(268, 332, 70) +
        puddle(52, 338, 40) +
        rain.join('') +
        held +
        k.at(
          196 + 1.3 * strain,
          109 + 3 * k.swing(t, 3) * (1 - hold),
          rainCloud(k, { pour: pour ? 1 : 0, gasp, hold, look: [0.9, 0.35 + 0.5 * cheeky] }),
          { scale: 0.87, sx: 1 + 0.03 * hold, sy: 1 + 0.02 * hold }
        ) +
        k.at(k.lerp(134, 112, dry), 302, umbrella(k, 'gold'), {
          angle: 4 - 50 * dry,
          scale: 0.88,
        }) +
        k.bird(128, 328, 72, {
          tone: 'plum',
          wing: 0.4,
          angle: -9 * dry,
          blink: k.beat(t, 0.7, 0.73),
        }) +
        (sign > 0.12
          ? k.at(
              0,
              230 * (1 - sign),
              k.at(396, 262, k.at(0, -114, stopSign(k, 57)), { angle: -scold }) +
                k.hand(396, 262, 96, { pose: 'grab', whose: 'rudek' })
            )
          : '')
      );
    },
  },

  // On your marks, get set, go! The legs start first, then the body, and at last the head. And when the
  // dust has settled, somebody else starts too. Until the first one comes by for the second time.
  zacząć: {
    ms: 6500,
    still: 0.268,
    draw(t, k) {
      const paints =
        k.gradient('flesh', ['#ffd9c9', '#f8b8a4', '#dd8a76']) +
        k.gradient('down', ['#7d6cab', '#4d4178', '#2f264f']) +
        k.gradient('wing', ['#8f7dbd', '#5d4f8c', '#3b3160']) +
        k.gradient('plume', ['#ffffff', '#fbf5f4', '#d6cbdc']) +
        k.gradient('fluff', ['#d5dcec', '#aab4cf', '#7f8bb0']) +
        k.gradient('clay', ['#f59274', '#e26d52', '#c44d40'], 'x2="0" y2="1"');
      const [go, runs, late, comes, stops] = [0.2, 0.285, 0.362, 0.655, 0.715];
      const [x, y] = [112, 270];

      // Marks, set, legs like a wheel, and later the brake. Each row: when, body, head, wing, feet.
      const marks = [0, -90, 9, 106, -100, 12, 80, -2, 34, 0, 0, -40, -10, 34];
      const set = [10, -114, 17, 122, -124, 2, 80, -2, 34, 0, 0, -40, -10, 34];
      const spin = [8, -120, -3, 134, -140, -5, -62, -112, 34, 0, 0, -40, -10, 34];
      const brake = [-18, -108, -20, 74, -178, 8, -66, -168, 60, -2, -22, 30, 0, -18];
      const moments = [
        [0, marks],
        [0.075, marks],
        [0.125, set],
        [go, set],
        [go + 0.025, spin],
        [stops, spin],
        [stops + 0.025, brake],
        [stops + 0.07, brake],
        [0.88, marks],
      ];
      const p = marks.map((_, i) =>
        track(
          k,
          t,
          moments.map(([when, pose]) => [when, pose[i]])
        )
      );
      const wheels = t > go + 0.01 && t < stops + 0.004;
      const shivers = k.hold(t, 0.13, 0.15, go - 0.01, go) * k.swing(t, 75);
      const gone = t > 0.4 && t < comes;
      const off = (from, to) => 640 * k.span(t, from, to) ** 1.7;
      const back = -470 * (1 - k.span(t, comes, stops)) ** 1.5;
      const slides = 16 * k.beat(t, stops, 0.88);
      const far = t < 0.5 ? off(runs, 0.352) : back + slides;
      // The head finds out a moment later.
      const behind = t < 0.5 ? off(late, 0.4) - far : 0;
      const bounce = wheels ? 4 * k.swing(t, 48) : 0;
      const stretched = t < 0.5 && behind < -30;
      const runner = gone
        ? ''
        : k.shadow(x + far, y + 2, 74, 0.8) +
          k.at(
            x + far + 1.4 * shivers,
            y,
            ostrich(k, {
              body: [p[0], p[1] + bounce, p[2]],
              head: [p[3] + behind, p[4] + 0.5 * bounce, p[5]],
              wing: [p[6] + (wheels ? 6 * k.swing(t, 48) : 0), p[7] + 1.5 * bounce],
              feet: wheels
                ? null
                : [
                    [p[8], p[9], p[10]],
                    [p[11], p[12], p[13]],
                  ],
              turn: 360 * 13 * t,
              mood: {
                look: [0.8, k.lerp(0.3, 0, k.ramp(t, 0.08, 0.13))],
                wide: stretched ? 1.3 : 1,
                open: stretched ? 1 : k.hold(t, stops, stops + 0.02, 0.81, 0.84),
                joy: 0,
              },
            })
          );

      // Dust, first behind the legs, then where nobody is any more, and at last under the brakes.
      const clouds = range(6).map((i) => {
        const u = k.span(t, go + 0.01 + 0.014 * i, go + 0.12 + 0.02 * i);
        return k.puff(
          x - 36 - 48 * u + 9 * (i % 3),
          y - 8 - 40 * u * ((i % 3) / 2),
          30 + 5 * (i % 3),
          u
        );
      });
      const settles =
        k.puff(x - 6, y - 26, 66, k.span(t, runs + 0.005, 0.49)) +
        k.puff(x + 82, y - 16, 48, k.span(t, runs + 0.02, 0.53)) +
        k.puff(x + 84, y - 8, 36, k.span(t, stops, stops + 0.13)) +
        k.puff(x + 40, y - 2, 26, k.span(t, stops + 0.02, stops + 0.14));
      const feathers = range(3).map((i) => {
        const u = k.span(t, 0.385 + 0.012 * i, 0.58 + 0.03 * i);
        return u > 0 && u < 1
          ? k.at(
              x + 118 + 48 * i + 20 * k.swing(u, 1.5, 0.3 * i),
              y - 146 + 22 * i + 116 * u,
              k.solid('M-13 0C-8-8 6-8 14-1C6 7-6 7-13 0Z', 'plume', 2) +
                k.line('M-20 1L4-1', '#b9aec6', 2),
              { angle: 50 * k.swing(u, 1.5, 0.3 * i), opacity: 1 - k.ramp(u, 0.8, 1) }
            )
          : '';
      });

      // The chick feels the wind, shakes off the dust, and then its race begins as well.
      const wind = k.hold(t, runs, runs + 0.02, 0.34, 0.39);
      const walks = k.span(t, 0.43, 0.6);
      const returns = k.span(t, 0.765, 0.87);
      const stride = walks > 0 && walks < 1 ? k.swing(walks, 4) : 0;
      const hurry = returns > 0 && returns < 1 ? k.swing(returns, 4) : 0;
      const glad = k.hold(t, 0.6, 0.615, stops - 0.03, stops - 0.01);
      const chick = k.at(
        142 - 12 * wind + 92 * (walks - returns),
        344 - 10 * glad * Math.abs(k.swing(t, 14)),
        pengChick(k, {
          push: t < 0.5 ? 1 - k.ramp(t, 0.35, 0.39) : k.ramp(t, 0.89, 0.93),
          cheer: glad,
          joy: glad,
          shut: Math.max(wind, k.beat(t, 0.4, 0.43)),
          look: [t > stops - 0.01 && t < 0.89 ? -0.8 : 0.9, -0.1],
          hop: 15 * wind,
          step: stride + hurry,
        }),
        {
          scale: 0.78,
          sx: returns > 0 && returns < 1 ? -1 : 1,
          angle: 6 * k.hold(t, 0.125, 0.16, go, runs) - 13 * wind + 7 * (stride + hurry),
        }
      );

      // The paw with the flag: up, down with a swish, and up again.
      const drop = k.pop(t, go - 0.012, go + 0.05) * (1 - k.ramp(t, 0.79, 0.87));
      const lifts = 6 * k.hold(t, 0.125, 0.16, go - 0.02, go);
      const cloth = track(k, t, [
        [go - 0.01, -1],
        [go + 0.012, 1],
        [0.4, 1],
        [0.47, -0.86],
        [0.8, -0.86],
        [0.86, -1],
      ]);
      const swish = k.span(t, go, go + 0.09);
      const lane = (v, w) => k.line(k.d`M-10 ${v}Q240 ${v - 18} 490 ${v}`, '#fff6ea', w, 0.95);
      const rows = range(9);
      const edge = (v, i) => k.d`${216 - 0.24 * (v - 222) + 13 * i} ${v}`;
      const tile = (i, col) => {
        const [a, b] = [222 + 14.6 * i, 222 + 14.6 * (i + 1)];
        return `M${edge(a, col)}L${edge(a, col + 1)}L${edge(b, col + 1)}L${edge(b, col)}Z`;
      };
      const line = rows.flatMap((i) => [tile(i, 0), tile(i, 1)]).join('');
      const dark = rows.map((i) => tile(i, i % 2)).join('');
      return (
        k.backdrop('butter', { ground: 0 }) +
        paints +
        k.path('M0 214Q240 196 480 214V260H0Z', 'leaf') +
        k.path('M0 230Q240 212 480 230V360H0Z', 'clay') +
        lane(232, 4) +
        lane(290, 5.5) +
        lane(352, 7) +
        k.path(line, '#fff6ea') +
        k.path(dark, '#383d60') +
        // The block from which it pushes off.
        k.solid(
          k.d`M${x - 78} ${y + 2}H${x - 34}L${x - 62} ${y - 34}Q${x - 70} ${y - 36} ${x - 72} ${y - 28}Z`,
          'navy',
          4
        ) +
        clouds.join('') +
        runner +
        settles +
        feathers.join('') +
        k.shadow(144 - 12 * wind + 92 * (walks - returns), 345, 34, 0.8) +
        chick +
        (swish > 0 && swish < 1
          ? k.line(
              'M424 34A122 122 0 0 0 326 122M440 58A98 98 0 0 0 356 108',
              '#ffffff',
              8,
              0.85 * (1 - swish)
            )
          : '') +
        k.at(442, 158, flag(k, t, cloth), { angle: -6 - lifts * 0.8 - 92 * drop }) +
        k.hand(442, 158, 92, { pose: 'grab', whose: 'profesor', angle: -52 })
      );
    },
  },

  // The cat cannot get down, so it rings for the fire brigade. And there it comes.
  'zadzwonić po': {
    ms: 6500,
    still: 0.6,
    draw(t, k) {
      const paints =
        k.gradient('cat', ['#8a83a8', '#575073', '#352f4c']) +
        k.gradient('jacket', ['#ffd37a', '#eda23c', '#c4702a']) +
        k.gradient('white', ['#ffffff', '#fdf6ee', '#e2d5d6']);
      const [bumps, there, leaps, leaves, back] = [0.37, 0.52, 0.68, 0.775, 0.925];

      // The ladder bumps into the branch, and everything on it hops.
      const up = k.ramp(t, bumps - 0.05, bumps) * (1 - k.ramp(t, leaves + 0.06, leaves + 0.11));
      const jolt = 7 * k.beat(t, bumps, bumps + 0.04);
      const climbs = k.span(t, bumps + 0.03, there);
      const steps = (climbs * 4 - Math.sin(2 * Math.PI * climbs * 4) / (2 * Math.PI)) / 4;
      const lands = k.beat(t, leaps + 0.08, leaps + 0.13);
      const down = k.ramp(t, leaves, leaves + 0.09);
      const far = 244 * (1 - steps) + 350 * down;
      // The dog goes a little lower to catch the cat.
      const ducks = 17 * k.ramp(t, leaps - 0.02, leaps + 0.05);
      const dog = [112 - 0.46 * far, 230 + far + 9 * lands + ducks];
      const gone = leaves + 0.089;
      const relief = k.hold(t, leaps - 0.08, leaps - 0.05, gone, gone + 0.001);
      const waits = k.ramp(t, there - 0.02, there + 0.03);

      // The cat jumps on the helmet, goes down with it, and falls out of the crown once more.
      const jump = k.ramp(t, leaps, leaps + 0.09);
      const fresh = t > gone;
      const falls = k.span(t, gone, back);
      const cat = fresh
        ? [278, 206 - 230 * (1 - falls * falls)]
        : [
            k.lerp(278, dog[0] + 6, jump),
            k.lerp(206 - jolt, dog[1] - 74, jump) - 20 * Math.sin(Math.PI * jump),
          ];
      const squash = 0.14 * (k.beat(t, back, back + 0.04) + lands);
      const call = t > 0.9 ? k.ramp(t, back + 0.015, 0.995) : 1 - k.ramp(t, 0.61, 0.66);
      const talk = k.hold(t, 0.05, 0.07, 0.34, 0.36) * Math.abs(k.swing(t, 9));
      const mood = {
        fear: 1 - relief,
        joy: relief,
        talk: t < bumps ? talk : 0.5 * k.hold(t, bumps, bumps + 0.02, 0.6, 0.62),
        look: t > bumps - 0.02 && t < gone ? [-0.9, 0.5] : [-0.5, 0.2],
        call,
      };
      const held = {
        x: k.lerp(386, 346, call),
        y: k.lerp(153, 120, call) - jolt - 18 * Math.sin(Math.PI * call),
        angle: 80 * call,
      };
      const [cx, cy] = turned(34, 20, held.angle);

      const says = rise(k, t, 0.06, 0.13) * (1 - k.ramp(t, 0.61, 0.65));
      const bubble = k.speech(100, 70, 144, 88, k.at(0, 14, fireHelmet(k), { scale: 0.82 }), {
        to: [226, 122],
      });
      // Three leaves come down with every bump.
      const shed = (moment) =>
        range(3).map((i) => {
          const u = k.span(k.after(t, moment), 0.02 * i, 0.2 + 0.03 * i);
          return u > 0 && u < 1
            ? k.at(
                [346, 374, 404][i] + 12 * k.swing(u, 1.5, 0.3 * i),
                104 + 200 * u,
                k.solid('M-10 0C-6-9 6-9 12 0C6 9-6 9-10 0Z', 'leaf', 2),
                { angle: 300 * u + 90 * i, opacity: 1 - k.ramp(u, 0.8, 1) }
              )
            : '';
        });
      return (
        k.backdrop('butter') +
        paints +
        k.solid(k.scallop(424, 56, 128, 11), 'pine', 14) +
        k.solid(k.scallop(330, 16, 92, 9), 'leaf', 10) +
        k.solid(
          'M440 238C350 214 276 214 200 226C188 228 184 212 198 206C276 190 360 190 440 200Z',
          'wood',
          [0, 8]
        ) +
        k.solid('M418 380C424 300 424 220 414 100L486 90C480 200 482 300 496 380Z', 'wood', 12) +
        k.solid(k.scallop(452, 34, 84, 9), 'leaf', 10) +
        (up > 0.01
          ? k.at(192 - 100 * (1 - up), 196 + 200 * (1 - up), ladder(k), { angle: 25 })
          : '') +
        cord(k, [held.x + cx, held.y + cy], [k.lerp(408, 372, call), 184 - jolt], 9) +
        k.at(386, 198 - jolt, telephone(k, 180 * k.beat(t, 0.005, 0.05))) +
        (far < 240
          ? k.at(
              ...dog,
              fireDog(k, { joy: relief, look: [0.9, -0.6], reach: waits * (1 - 0.6 * down) }),
              { angle: 3 * k.swing(climbs, 2) }
            )
          : '') +
        k.at(...cat, kitten(k, mood), {
          angle: -16 * k.beat(t, leaps, leaps + 0.09),
          sx: 1 + squash,
          sy: 1 - squash,
        }) +
        k.at(held.x, held.y, receiver(k), { angle: held.angle }) +
        (says > 0.02
          ? k.at(226, 122, k.at(-226, -122, bubble), { scale: says, opacity: Math.min(1, says) })
          : '') +
        shed(bumps).join('') +
        shed(back - 0.01).join('')
      );
    },
  },

  // Somebody has taken its shell. The tortoise goes to the police and reports it, blushing.
  zgłosić: {
    ms: 6400,
    still: 0.72,
    draw(t, k) {
      const paints =
        k.gradient('skin', ['#c6ea94', '#97cc6a', '#5f9f52']) +
        k.gradient('shell', ['#e8a668', '#b9713a', '#844722']) +
        k.gradient('rhino', ['#d3d2e4', '#a9a7c3', '#777493']) +
        k.gradient('horn', ['#fffaf0', '#f6e2bf', '#cfa877']);
      const [tells, writes, done, goes] = [0.15, 0.28, 0.56, 0.87];
      const comes = k.span(t, 0, 0.12);
      const away = k.span(t, goes, 0.99);
      const x = 104 - 190 * (1 - comes) - 190 * away;
      const walks = (comes > 0 && comes < 1) || away > 0 ? k.swing(comes + away, 2.5) : 0;
      const tell = k.hold(t, tells - 0.03, tells + 0.02, 0.73, 0.78);
      const waves = k.hold(t, 0.76, 0.79, goes - 0.02, goes + 0.01);
      const glad = t > done + 0.08 && t < 0.956 ? 1 : 0;
      const tortoise = {
        tell: Math.max(tell, 0.94 * waves + 0.06 * waves * k.swing(t, 18)),
        glad,
        talk: tell > 0.9 && t < done ? Math.abs(k.swing(t, 11)) : 0,
        step: walks,
        look: [0.9, 0.1],
      };

      const share = k.span(t, writes, done - 0.03);
      const { way, tip } = drawnBy(k, sketch, share);
      const up = k.pop(t, writes - 0.06, writes - 0.01) * (1 - k.ramp(t, goes, goes + 0.05));
      const board = [296, 168 + 128 * (1 - up)];
      const page =
        k.solid(k.pill(0, 0, 84, 90, 4), 'paper', 3) +
        k.at(
          0,
          2,
          (way ? k.line(way, '#844722', 5) : '') +
            k.check(22, 26, 17, 'leaf', k.span(t, done, done + 0.05))
        );
      // What is done is filed: the page flies on the horn, and in the end it falls off.
      const [flies, sticks, drops] = [0.79, 0.83, 0.94];
      const flight = k.span(t, flies, sticks);
      const nose = [392, 139];
      const loose =
        flight > 0 && flight < 1
          ? k.at(
              k.lerp(board[0], nose[0], flight),
              k.lerp(board[1] + 4, nose[1], flight) - 46 * Math.sin(Math.PI * flight),
              page,
              { angle: -4 + 364 * flight, scale: 1 - 0.18 * flight }
            )
          : t > drops
            ? k.at(nose[0], nose[1] + 150 * k.span(t, drops, 1) ** 2, page, {
                scale: 0.82,
                angle: 24 * k.span(t, drops, 1),
              })
            : '';
      const writing = k.hold(t, writes - 0.03, writes, done + 0.05, done + 0.09);
      const ticks = k.ramp(t, done - 0.03, done);
      const nib = [
        k.lerp(356, board[0] + k.lerp(tip[0], 28, ticks), writing),
        k.lerp(238, board[1] + 6 + k.lerp(tip[1], 28, ticks), writing),
      ];
      const pencil =
        k.solid('M0 0L5-13L42-53L53-43L14-4Z', 'gold', 3) +
        k.path('M0 0L5-13L14-4Z', '#ffe9c9') +
        k.path('M0 0L2-5L5-2Z', brown) +
        k.solid('M40-51L46-57Q52-60 56-55Q60-50 57-46L51-41Z', 'coral', 2);
      const stare = k.hold(t, tells + 0.04, tells + 0.07, 0.27, 0.3);
      const listens = t > writes && t < done + 0.06;
      const hit = k.shake(t, sticks, sticks + 0.08, 2);
      const face = officer(k, {
        stare: Math.max(stare, k.hold(t, sticks, sticks + 0.01, sticks + 0.05, sticks + 0.08)),
        glad,
        look: listens ? [-0.8, 0.9] : [-0.9, 0.3],
        cross: k.hold(t, sticks, sticks + 0.01, drops, drops + 0.02),
        filed: t >= sticks && t <= drops ? k.at(0, 0, page, { scale: 0.95, angle: 6 * hit }) : '',
      });
      const says = rise(k, t, tells, tells + 0.06) * (1 - k.ramp(t, 0.73, 0.78));
      const lost =
        k.at(-20, 25, shell(k), { scale: 0.62 }) + k.question(42 + 1.5 * k.swing(t, 6), 0, 21);
      return (
        k.backdrop('peach') +
        paints +
        k.shadow(x + 4, 324, 58) +
        k.at(x, 322, bareTortoise(k, tortoise), {
          scale: 0.9,
          sx: 1 - 2 * k.ramp(t, goes - 0.005, goes + 0.015),
          angle: 2.5 * walks,
        }) +
        k.at(392, 118 + 1.5 * k.swing(t, 2), face, { scale: 0.86, angle: 3 * hit }) +
        (up > 0.05
          ? k.at(
              ...board,
              k.solid(k.pill(0, 0, 100, 108, 10), 'wood', 5) +
                (t < flies
                  ? k.at(0, 4, page)
                  : k.path(k.pill(0, 4, 84, 90, 4), k.ink('wood'), 0.25)) +
                k.solid(k.pill(0, -48, 40, 17, 6), 'steel', 3),
              { angle: -4 }
            )
          : '') +
        limb(
          k,
          k.d`M352 250C356 232 ${nib[0] + 60} ${nib[1] + 24} ${nib[0] + 40} ${nib[1] - 16}`,
          '#4a87d3',
          '#2f5fa8',
          31
        ) +
        k.at(...nib, pencil, { angle: 3 * k.swing(t, 30) * writing }) +
        k.at(nib[0] + 32, nib[1] - 26, k.solid(k.pill(0, 0, 36, 32, 15), 'rhino', 5)) +
        loose +
        k.solid(k.pill(380, 300, 276, 140, 8), 'navy', [8, 0]) +
        k.solid(k.pill(372, 233, 288, 25, 10), 'wood', [0, 7]) +
        k.star(382, 300, 32) +
        k.at(446, 224, k.solid(k.pill(0, 0, 54, 28, 14), 'rhino', 5)) +
        (says > 0.02
          ? k.at(172, 140, k.speech(38, -78, 146, 92, lost, { to: [-2, 2] }), {
              scale: says,
              opacity: Math.min(1, says),
            })
          : '')
      );
    },
  },

  // A mountain of hair, a nice quiff, and one hair with a bow. Then the comb comes to the last one, and
  // there is nothing. Not even one. Nothing at all.
  'w ogóle': {
    ms: 6500,
    still: 0.67,
    draw(t, k) {
      const paints =
        k.gradient('cream2', ['#fffaf0', '#f8e6cd', '#dcb896']) +
        k.gradient('caramel', ['#f3c78f', '#dd9d5e', '#ab6838']) +
        k.gradient('lilac2', ['#efe6f5', '#cdbfe0', '#9b8bb8']) +
        k.gradient('snow', ['#ffffff', '#fbf4ee', '#d9cbd0']) +
        k.gradient('afro', ['#c96a4a', '#9a4433', '#692a2a']) +
        k.gradient('quiff', ['#ffe28a', '#f3b63c', '#c98022']) +
        k.gradient('scalp', ['#ffdcd0', '#f8b5a6', '#e58f85'], 'x2=".6" y2="1"');
      const faces = [
        { x: 78, y: 224, scale: 0.9 },
        { x: 180, y: 216, scale: 0.9 },
        { x: 270, y: 224, scale: 0.9 },
        { x: 390, y: 218, scale: 1.26 },
      ];
      const [frees, brushed, one, lands] = [0.16, 0.3, 0.46, 0.56];

      // The way of the comb: [when, x, y, angle].
      const way = [
        [0, 72, -70, -8],
        [0.055, 72, 112, 4],
        [0.13, 94, 110, 14],
        [frees, 116, 86, -10],
        [0.21, 156, 84, -8],
        [0.25, 172, 122, -10],
        [brushed, 220, 118, 12],
        [0.35, 250, 78, 0],
        [0.4, 270, 146, 0],
        [one, 270, 98, 0],
        [0.51, 326, 62, 0],
        [lands, 366, 118, -6],
        [0.605, 414, 120, 8],
        [0.65, 368, 118, -6],
        [0.7, 392, 98, 4],
        [0.83, 392, 96, -4],
        [0.9, 392, -70, 0],
        [1, 392, -70, 0],
      ];
      const [cx, cy, turn] = [1, 2, 3].map((i) =>
        track(
          k,
          t,
          way.map((key) => [key[0], key[i]])
        )
      );
      // Everybody looks at the comb, then at the one who has nothing for it, and then for the comb again.
      const eyes = k.lerp(cx, 72, k.ramp(t, 0.92, 0.99));

      const pull = 34 * k.hold(t, 0.055, 0.13, 0.13, 0.135);
      const boing = 20 * k.shake(t, 0.14, 0.3, 3) * (t > 0.14 ? 1 : 0);
      const bounce =
        -0.9 * k.hold(t, 0.25, 0.28, 0.29, brushed) +
        k.shake(t, brushed, brushed + 0.14, 3) * (t > brushed ? 1 : 0);
      const straight = k.ramp(t, 0.41, one) * (1 - k.pop(t, one, one + 0.06));

      const sad = k.hold(t, 0.62, 0.66, 0.93, 0.98);
      const squeak = k.hold(t, lands, lands + 0.01, 0.65, 0.66);
      const heads = faces.map(({ x, y, scale }, i) => {
        const last = i === 3;
        const near = Math.max(0, 1 - Math.abs(eyes - x) / 110) * (1 - k.ramp(t, 0.88, 0.92));
        const look = [
          Math.max(-1, Math.min(1, (eyes - x) / 90)),
          k.lerp(-0.35, last ? -1 : -0.9, k.ramp(near, 0, 0.7)),
        ];
        const glad =
          !last &&
          [
            k.hold(t, frees, frees + 0.02, 0.3, 0.32),
            k.hold(t, brushed, brushed + 0.02, 0.42, 0.44),
            k.hold(t, one, one + 0.02, 0.55, 0.57),
          ][i];
        const hair = [
          () => hairdos.afro(k, { pull: pull + boing }),
          () => hairdos.quiff(k, { up: bounce }),
          () => hairdos.single(k, { straight }),
          () => '',
        ][i]();
        return k.at(
          x,
          y + 2 * k.swing(t, 3, 0.27 * i),
          llama(k, {
            tone: ['cream2', 'caramel', 'lilac2', 'snow'][i],
            hair,
            bald: last,
            look,
            sad: last ? sad : 0,
            joy: glad || 0,
            shut: k.beat(t, 0.08 + 0.21 * i, 0.105 + 0.21 * i),
            ears: last ? 0.8 * sad : 0,
            tilt: last ? -3 * squeak * k.swing(t, 11) : [0.12 * (pull + boing), 2 * bounce, 0][i],
          }),
          { scale }
        );
      });
      const gleam = k.beat(t, 0.6, 0.7) + k.beat(t, 0.74, 0.84);
      return (
        k.backdrop('mint', { ground: 0 }) +
        paints +
        heads.join('') +
        k.sparkle(362, 152, 27 * gleam, '#ffffff') +
        k.at(cx, cy, comb(k), { angle: turn }) +
        k.hand(cx + 2, cy - 8, 86, { pose: 'grab', whose: 'dzejson', angle: 180 + 0.5 * turn })
      );
    },
  },

  // It rolls, it only rolls a little oddly. So the robot takes a magnifier and looks for the fault. There!
  usterka: {
    ms: 6500,
    still: 0.67,
    draw(t, k) {
      const paints =
        k.gradient('tyre', ['#6b7196', '#3d4263', '#262a47']) +
        k.gradient('tin', ['#ffffff', '#f4f1ea', '#cdd3dc']) +
        k.gradient('pane', ['#ffffff', '#e4f3fb', '#bcdcf0']) +
        k.halo('alarm', '#ff4a3a', 0.85);
      const [stops, takes, finds, puts, goes] = [0.3, 0.355, 0.44, 0.7, 0.745];
      // Three clonks, a stop to have a look, and three more. Slowly up on the corner, down with a bang.
      const legs = range(6).map((i) => (i < 3 ? [0.1 * i, 0.1] : [goes + 0.085 * (i - 3), 0.085]));
      const quarter = (from, long) => {
        const u = k.span(t, from, from + long);
        return (
          90 *
          (u < 0.62
            ? 0.58 * k.ramp(u, 0, 0.75) ** 0.9
            : Math.min(1, 0.5 + 0.5 * ((u - 0.62) / 0.33) ** 2))
        );
      };
      // Once more, slowly: up on its corner it goes, and back.
      const tries = 26 * (k.beat(t, 0.49, 0.565) + k.beat(t, 0.585, 0.66));
      const degrees = legs.reduce((sum, [from, long]) => sum + quarter(from, long), 0) + tries;
      const past = Math.floor(degrees / 90 + 1e-6);
      const { high, way } = clonks(degrees - 90 * past);
      const far = past * side + way;

      const ground = 324;
      // The size of the round wheel: after six clonks its four spokes stand as they stood.
      const [r, base] = [(6 * side * 4) / (2 * Math.PI * 7), 176];
      const back = [96, ground - r];
      const front = [back[0] + base, ground - high];
      const tilt = (Math.atan2(front[1] - back[1], base) * 180) / Math.PI;

      // Every bang goes through the spring to the head.
      const bangs = [...legs.map(([from, long]) => from + 0.95 * long), 0.56, 0.655];
      const since = Math.min(...bangs.map((bang) => k.after(t, bang)));
      const swings = Math.exp(-26 * since) * Math.sin(2 * Math.PI * 17 * since);

      const looks = k.hold(t, stops - 0.01, stops + 0.03, puts - 0.01, goes);
      const found = k.hold(t, finds, finds + 0.02, puts, puts + 0.03);
      const alarm =
        found * (0.85 + 0.15 * k.swing(t, 14)) + 0.8 * (1 - found) * Math.exp(-22 * since);
      const shock = k.hold(t, finds - 0.01, finds + 0.01, 0.5, 0.53);
      const no = k.hold(t, 0.6, 0.62, 0.68, 0.7) * k.swing(t, 16);
      const head = [
        10 * looks + 3 * no,
        -10 * swings + 4 * looks,
        13 * looks - 5 * swings + 4 * no,
      ];

      // The magnifier unfolds from its hand, and folds up in it again.
      const shoulder = turned(150, -84, tilt).map((v, i) => v + back[i]);
      const rests = turned(178, -52, tilt).map((v, i) => v + back[i] - 5 * swings * i);
      const out = k.ramp(t, takes, finds - 0.02) * (1 - k.ramp(t, puts, goes));
      const [glass, reach] = [82, 130];
      const grip = [
        k.lerp(rests[0], 357, out),
        k.lerp(rests[1], 163, out) - 16 * Math.sin(Math.PI * out),
      ];
      const turn = k.lerp(-60, 39, out);
      const [lx, ly] = turned(0, reach * out, turn);
      const lens = [grip[0] + lx, grip[1] + ly];
      const zoom = 1.05;
      const seen =
        k.path(k.disc(0, 0, glass), 'pane') +
        k.path(k.d`M-100 ${(ground - lens[1]) * zoom}H100V120H-100Z`, '#a68ad6') +
        k.oval((front[0] - lens[0]) * zoom, (ground + 2 - lens[1]) * zoom, 62, 9, 'shade') +
        k.at(
          (front[0] - lens[0]) * zoom,
          (front[1] - lens[1]) * zoom,
          wheel(k, squareTyre(k, degrees), half, degrees),
          { scale: zoom }
        ) +
        k.path('M-90 30L-20-90H8L-62 60ZM-46 78L42-90H52L-34 90Z', '#ffffff', 0.32);
      const tool =
        out > 0.03
          ? k.at(...lens, k.clip(k.disc(0, 0, glass), seen), { scale: out }) +
            k.at(...grip, magnifier(k, reach, glass), { angle: turn, scale: out })
          : '';

      const lifted =
        k.ramp(t, takes - 0.03, takes + 0.02) * (1 - k.ramp(t, goes - 0.01, goes + 0.03));
      const hand = [0, 1].map((i) => k.lerp(rests[i], grip[i], lifted));
      const elbow = [
        k.lerp(shoulder[0] + 38, 0.5 * (shoulder[0] + hand[0]) + 6, lifted),
        k.lerp(shoulder[1] + 4, Math.min(shoulder[1], hand[1]) - 34, lifted),
      ];
      const marks = [
        [30, 340, 22],
        [122, 350, 12],
        [196, 336, 14],
        [282, 348, 26],
        [380, 338, 10],
        [452, 350, 18],
        [540, 341, 20],
      ].flatMap(([x, y, w]) =>
        [0, 1].map((copy) => {
          const px = ((x - far) % (6 * side)) + 6 * side * copy;
          return px > -40 && px < 500 ? k.d`M${px} ${y}h${w}` : '';
        })
      );
      const warns =
        k.pop(t, finds + 0.005, finds + 0.06) * (1 - k.ramp(t, puts - 0.01, puts + 0.03));
      return (
        k.backdrop('lilac', { ground: 298 }) +
        paints +
        k.line(marks.join(''), '#7c62b0', 6, 0.4) +
        k.shadow(back[0], ground + 2, 58) +
        k.shadow(front[0], ground + 2, 60) +
        k.puff(front[0] + 58, ground - 4, 26, k.span(since, 0, 0.07), { tone: '#fffaf0' }) +
        k.puff(front[0] - 52, ground - 2, 20, k.span(since, 0, 0.06), { tone: '#fffaf0' }) +
        k.at(
          ...back,
          robot(k, {
            head,
            worry: k.lerp(0.75, 1, looks),
            shock,
            alarm,
            found,
            look: [0.9, looks],
            blink: k.beat(t, 0.13, 0.16) + k.beat(t, 0.87, 0.9),
          }),
          { angle: tilt }
        ) +
        k.at(
          ...back,
          wheel(k, (q) => k.disc(0, 0, q), r, (far / r / Math.PI) * 180)
        ) +
        k.at(...front, wheel(k, squareTyre(k, degrees), half, degrees)) +
        tool +
        limb(
          k,
          k.d`M${shoulder[0]} ${shoulder[1]}Q${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`,
          '#f4f1ea',
          '#a9b2c2',
          19
        ) +
        k.at(...hand, k.solid(k.disc(0, 0, 14), 'coral', 3.5)) +
        k.at(...shoulder, k.solid(k.disc(0, 0, 14), 'coral', 3.5)) +
        k.at(424, 76, k.exclaim(0, 0, 38, 'red'), { scale: warns, angle: 8 + 5 * k.swing(t, 6) })
      );
    },
  },

  // The mouse has only had a bite of the cable. Now the whole block is dark, and everybody looks at it.
  awaria: {
    ms: 6500,
    still: 0.6,
    draw(t, k) {
      const [bites, fixes, calm] = [0.17, 0.83, 0.94];
      const shock = k.span(t, bites, bites + 0.012) * (1 - k.ramp(t, 0.86, calm));
      const paints =
        k.gradient('mouse', [
          k.blend('#cfc8e4', '#8b7fa6', shock),
          k.blend('#a99fc6', '#6d6186', shock),
          k.blend('#776c9c', '#453b5e', shock),
        ]) +
        k.halo('alarm', '#ff4a3a', 0.9) +
        k.halo('spark', '#ffd86a', 0.9) +
        // The beams of the lamp get weaker on their way.
        `<radialGradient id="${k.id('beam')}" gradientUnits="userSpaceOnUse" cx="0" cy="-14" r="170"><stop stop-color="#ff8a6a" stop-opacity=".7"/><stop offset="1" stop-color="#ff5a48" stop-opacity="0"/></radialGradient>`;
      const broken = t > bites && t < fixes;
      // The dark goes through the block from the cable on, and so does the light when it comes back.
      const lit = ([col, floor]) => {
        const late = 0.013 * (2 - col) + 0.007 * floor;
        return (
          1 - k.hold(t, bites + late, bites + late + 0.014, fixes + late, fixes + late + 0.014)
        );
      };
      const all = 1 - k.hold(t, bites, bites + 0.05, fixes, fixes + 0.05);
      const facade = k.gradient(
        'panels',
        [
          ['#4d4d8e', '#c98f9c'],
          ['#38387a', '#a86c84'],
          ['#28285e', '#7c4a6c'],
        ].map(([dark, light]) => k.blend(dark, light, all))
      );

      // Two eyes after two eyes. They look around, and then they all look the same way.
      const flats = range(9).map((i) => {
        const place = [i % 3, Math.floor(i / 3)];
        const opens = bites + 0.055 + 0.011 * ((5 * i) % 9);
        const winks = [0.35, 0.49, 0.68].map((when, j) => when + 0.006 * ((4 * i + 3 * j) % 9));
        const shut =
          1 -
          k.ramp(t, opens, opens + 0.02) +
          winks.reduce((sum, at) => sum + k.beat(t, at, at + 0.03), 0);
        const away = track(k, t, [
          [0.27, -0.9],
          [0.31, -0.9],
          [0.33, i % 2 ? 0.9 : -0.2],
          [0.37, i % 2 ? 0.9 : -0.2],
          [0.4, 1],
        ]);
        return flat(k, t, place, lit(place), {
          look: [away, 0.12 + 0.12 * (1 - place[1]) * k.ramp(t, 0.37, 0.4)],
          blink: Math.min(1, shut),
          party: k.beat(t, fixes + 0.03, fixes + 0.075) + k.beat(t, fixes + 0.075, fixes + 0.12),
        });
      });

      // It eats the cable like corn on the cob, until it has two halves of it.
      const [mx, my] = [404, 232];
      const munch = k.hold(t, bites - 0.03, bites - 0.01, bites, bites + 0.01);
      const nibbles =
        (t < bites ? 1 : k.ramp(t, 0.955, 0.985)) * (0.5 + 0.5 * k.swing(t, 24, -0.25));
      const joins = k.ramp(t, fixes - 0.05, fixes);
      const apart = broken ? 1 - joins : 0;
      const jolt =
        k.shake(t, bites, bites + 0.1, 5) * (t > bites ? 1 : 0) +
        0.6 * k.shake(t, fixes, fixes + 0.05, 3) * (t > fixes ? 1 : 0);
      const shrug = k.hold(t, 0.5, 0.54, 0.6, 0.64);
      const hold = (side) => [
        side * (31 + 12 * apart + 3 * shrug),
        -74 + 30 * apart - 12 * shrug + 1.5 * nibbles + 4 * jolt,
      ];
      const paws = [hold(-1), hold(1)];
      const [left, right] = paws.map(([x, y]) => [mx + x, my + y]);
      // What is left of the middle: a cable, or two ends with wires that stick out.
      const end = ([x, y], side) =>
        k.line(
          k.d`M${x} ${y}l${-15 * side} ${-9}M${x} ${y}l${-18 * side} ${1}M${x} ${y}l${-14 * side} ${10}`,
          '#ffb765',
          3.4
        );
      const wire = (way) =>
        k.line(way, '#15183a', 13) + k.at(-1.5, -2.2, k.line(way, '#5d6699', 5.5, 0.9));
      const cable =
        (broken && apart > 0.12
          ? end([left[0] + 13, left[1]], -1) + end([right[0] - 13, right[1]], 1)
          : '') +
        wire(
          k.d`M288 86C300 ${150 + 10 * apart} ${left[0] - 44} ${left[1] + 26} ${left[0] - 6} ${left[1] + 3}` +
            (broken && apart > 0.12
              ? k.d`L${left[0] + 12} ${left[1]}M${right[0] - 12} ${right[1]}`
              : '') +
            k.d`L${right[0] + 6} ${right[1] + 3}C${right[0] + 26} ${right[1] + 12} 462 ${my - 46} 456 ${my - 12}`
        );
      const paw = ([x, y]) => k.solid(k.pill(x, y, 24, 25, 11), '#f3a5ae', 3);
      // Sparks jump from the ends.
      const spark = ([x, y], side, shift) => {
        const u = k.after(7 * t, shift);
        const size = 12 + 20 * u;
        return u < 0.45 && apart > 0.12
          ? k.line(
              k.d`M${x - 20 * side} ${y + 5}l${-0.35 * size * side} ${0.45 * size}l${-0.1 * size * side} ${-0.4 * size}l${-0.45 * size * side} ${0.5 * size}`,
              u < 0.2 ? '#ffffff' : '#ffe07a',
              4,
              1 - k.ramp(u, 0.3, 0.45)
            )
          : '';
      };
      const alarm = k.hold(t, 0.24, 0.27, fixes, fixes + 0.03);
      const smoke = range(3).map((i) => {
        const u = k.after(3 * t, i / 3);
        return k.puff(
          mx - 20 + 22 * i + 10 * k.swing(u, 0.7, 0.3 * i),
          74 - 54 * u,
          15 + 8 * u,
          u,
          {
            tone: '#8f86ad',
            opacity: 0.8 * k.hold(t, bites, bites + 0.02, 0.6, 0.72),
          }
        );
      });
      const zap = k.span(t, bites, bites + 0.07);
      const joy = k.span(t, fixes, fixes + 0.08);
      const eyesOf = track(k, t, [
        [bites + 0.05, 0],
        [0.4, 0],
        [0.43, -1],
        [0.5, -1],
        [0.53, 0],
        [0.64, 0],
        [0.67, -1],
        [0.76, -1],
        [0.79, 0],
      ]);
      return (
        k.backdrop('night', { ground: 306 }) +
        paints +
        facade +
        k.oval(150, 330, 230, 30, 'glow', 0.5 * all) +
        k.at(214, 40, beacon(k, alarm, 2 * Math.PI * 4 * t)) +
        k.line('M40 44V8M26 16H54M30 26H50', k.blend('#4a4a86', '#7c4a6c', all), 4.4) +
        k.solid(k.pill(126, 186, 330, 272, 8), 'panels', 9) +
        k.line(
          'M100 52V322M192 52V322M-10 128H290M-10 208H290M-10 288H290',
          k.ink('panels'),
          3,
          0.3
        ) +
        k.solid(k.pill(128, 48, 350, 16, 6), k.blend('#5a5a9a', '#ffe3c4', all), 4) +
        flats.join('') +
        (broken
          ? k.oval(mx, my - 80, 118, 112, 'spark', 0.42 * k.ramp(t, bites, bites + 0.02))
          : '') +
        k.burst(mx, my - 78, 96, zap, { count: 12, width: 10, tone: '#fff1b0' }) +
        k.burst(mx, my - 70, 70, joy, { count: 9, width: 7, tone: '#fff1b0' }) +
        smoke.join('') +
        k.at(mx, 314, powerBox(k)) +
        k.at(
          mx + 5 * jolt,
          my,
          gnawer(k, {
            shock,
            chew: Math.max(munch, nibbles) * (broken ? 0 : 1),
            look: broken ? [0.95 * eyesOf, 0] : [0, t < bites ? 0.8 : 0.5 * k.ramp(t, calm, 0.98)],
            blink:
              k.beat(t, bites + 0.075, bites + 0.095) +
              k.beat(t, bites + 0.105, bites + 0.125) +
              k.beat(t, 0.57, 0.6),
            gasp: broken ? 1 : 0,
            grin: broken && t > 0.33 ? 1 : 0,
            paws,
          }),
          { sx: 1 + 0.04 * jolt, sy: 1 - 0.04 * jolt }
        ) +
        cable +
        paws.map(([x, y]) => k.at(mx, my, paw([x, y]))).join('') +
        (broken
          ? spark([left[0] + 10, left[1]], -1, 0) + spark([right[0] - 10, right[1]], 1, 0.5)
          : '')
      );
    },
  },

  // The iron is warm, and cats are liquid.
  kaloryfer: {
    ms: 6400,
    still: 0.62,
    draw(t, k) {
      const paints =
        k.gradient('enamel', ['#ffffff', '#f8efe2', '#d9c7b8']) +
        k.gradient('ginger', ['#ffbd6b', '#f0913b', '#cc6824']) +
        k.gradient('milk', ['#fffaf0', '#ffeed5', '#eccba4']);
      const [warm, wakes] = [0.1, 0.87];
      // Slowly it gives way. Then, in one go, it is a cat again.
      const awake = rise(k, t, wakes, wakes + 0.08);
      const melt = k.ramp(t, warm, 0.52) - awake;
      const nap = k.hold(t, warm - 0.02, warm + 0.06, wakes - 0.03, wakes - 0.01);
      const asleep = k.hold(t, 0.4, 0.5, wakes - 0.06, wakes - 0.02);
      const cat = {
        melt,
        nap,
        breath: k.swing(t, 4) * (0.4 + 0.6 * asleep),
        look: [0, k.lerp(0.3, -0.1, k.ramp(t, 0.03, 0.08))],
        tongue: k.hold(t, 0.34, 0.5, wakes - 0.03, wakes),
      };
      return (
        k.backdrop('sky', { ground: 300 }) +
        paints +
        k.shadow(226, 335, 190, 0.6) +
        k.at(222, 144, radiator(k)) +
        k.at(222, 149, radiatorCat(k, cat), { sy: 1 - 0.05 * k.beat(t, wakes + 0.05, wakes + 0.1) })
      );
    },
  },

  // It fetches its dinner itself, with a tongue of fire. Then it chews, and burps.
  piec: {
    ms: 6400,
    still: 0.24,
    draw(t, k) {
      const paints =
        k.gradient('kiln', ['#ef7a5c', '#c8423a', '#8d2530']) +
        k.gradient('iron', ['#7c7f9c', '#4b4e6d', '#2c2e4a']) +
        k.gradient('bark', ['#c58652', '#94582f', '#66371d']) +
        k.halo('ember', '#ff8a2e', 0.95) +
        k.halo('warm', '#ffb04a', 0.9) +
        k.halo('room', '#ff9340', 0.6) +
        k.gradient('dim', ['#80608f', '#573d70', '#3a274f'], 'x2=".7" y2="1"') +
        k.gradient('stone', ['#46305c', '#2b1c3f'], 'x2="0" y2="1"');
      const [shoots, grabs, eats, shuts, burps, hungry] = [0.11, 0.165, 0.29, 0.33, 0.6, 0.9];
      const at = [168, 324];
      const mouth = [at[0], at[1] - 90];
      const heap = [381, 270];

      // The tongue goes out for a log and comes back with it.
      const out = k.ramp(t, shoots, grabs);
      const pull = k.span(t, grabs + 0.02, eats) ** 1.7;
      const place = [
        k.lerp(heap[0], mouth[0], pull),
        k.lerp(heap[1], mouth[1] + 4, pull) - 62 * Math.sin(Math.PI * pull),
      ];
      const wood = k.at(...place, log(k), {
        angle: -26 * Math.sin(Math.PI * pull) - 30 * pull,
        scale: 1 - 0.2 * pull,
      });
      const tip = [k.lerp(mouth[0], place[0], out), k.lerp(mouth[1], place[1], out)];
      const taken = t > grabs && t < eats;
      const swallowed = t >= eats && t < shuts + 0.02;
      const band = k.at(
        ...place,
        k.line('M-16-17C-5-9-5 9-16 17M4-17C15-9 15 9 4 17', '#f0692f', 11) +
          k.line('M-16-17C-5-9-5 9-16 17M4-17C15-9 15 9 4 17', '#ffc04f', 5),
        { angle: -26 * Math.sin(Math.PI * pull) - 30 * pull, scale: 1 - 0.2 * pull }
      );

      const chews = k.span(t, shuts + 0.02, burps - 0.05);
      const chew = chews > 0 && chews < 1 ? Math.abs(Math.sin(4 * Math.PI * chews)) : 0;
      const open = track(k, t, [
        [0, 1],
        [eats, 1],
        [shuts, 0],
        [burps - 0.01, 0],
        [burps + 0.02, 0.8],
        [burps + 0.1, 0],
        [hungry, 0],
        [0.97, 1],
      ]);
      const joy = k.hold(t, burps - 0.02, burps, hungry - 0.03, hungry);
      const heat = track(k, t, [
        [0, 0.35],
        [shuts, 0.4],
        [burps, 1],
        [0.86, 0.9],
        [1, 0.35],
      ]);
      const hiccup = k.beat(t, burps - 0.02, burps + 0.04);
      const oven = {
        open,
        heat,
        joy,
        full: Math.max(chew, 1.2 * hiccup) + 0.3 * k.hold(t, shuts, shuts + 0.03, 0.8, hungry),
        look: [0.95, k.lerp(0.75, 0.2, taken ? 0.6 : 0)],
        inside: swallowed ? k.at(0, -88, log(k), { angle: -30, scale: 0.8 }) : '',
      };
      // Another log drops on the heap.
      const drops = k.span(t, 0.87, 0.94);
      const fresh =
        t > 0.87 ? heap[1] - 330 * (1 - drops ** 2) - 9 * k.beat(t, 0.94, 0.98) : heap[1];
      const ring = k.span(t, burps, 0.9);
      const sparks = range(6).map((i) => {
        const u = k.span(t, burps + 0.01 * i, burps + 0.17 + 0.012 * i);
        return u > 0 && u < 1
          ? k.oval(
              mouth[0] + 34 + (60 + 22 * i) * u,
              mouth[1] - (90 + 26 * ((3 * i) % 5)) * u + 90 * u * u,
              4.6 - 0.4 * i,
              4.6 - 0.4 * i,
              i % 2 ? '#ffe07a' : '#ff9a35',
              1 - k.ramp(u, 0.6, 1)
            )
          : '';
      });
      return (
        k.backdrop('night') +
        paints +
        // No stars down here: this is the room under the house.
        k.path('M0 0H480V360H0Z', 'dim') +
        k.path(k.disc(300, 190, 178), '#6f5088', 0.45) +
        k.path('M0 300Q240 280 480 300V360H0Z', 'stone') +
        k.oval(200, 220, 310, 240, 'room', heat) +
        k.shadow(at[0], at[1] + 2, 112) +
        k.shadow(384, 326, 82) +
        k.at(347, 308, log(k)) +
        k.at(418, 309, log(k)) +
        (t < grabs || t > 0.88 ? k.at(heap[0], fresh, log(k)) : '') +
        k.at(...at, stove(k, t, oven), {
          sx: 1 + 0.035 * chew + 0.05 * hiccup,
          sy: 1 - 0.045 * chew - 0.05 * hiccup,
          angle: 1.6 * k.swing(chews, 2) * (chew > 0 ? 1 : 0),
        }) +
        (taken ? wood : '') +
        (out > 0.08 && t < eats
          ? fireTongue(k, t, [mouth[0], mouth[1] + 30], tip, 46 * out * (1 - 0.5 * pull))
          : '') +
        (taken ? band : '') +
        sparks.join('') +
        (ring > 0 && ring < 1
          ? k.at(
              mouth[0] + 60 + 180 * ring,
              mouth[1] - 20 - 160 * ring,
              k.line('M-20 0A20 13 0 1 1 20 0A20 13 0 1 1-20 0Z', '#e9e4f4', 12),
              { scale: 0.5 + 1.1 * ring, opacity: 0.75 * k.hold(ring, 0, 0.1, 0.5, 1), angle: -18 }
            )
          : '')
      );
    },
  },

  // Under the house, where the jam lives. There is a picture on the wall, and behind it a neighbour.
  piwnica: {
    ms: 6500,
    still: 0.52,
    draw(t, k) {
      const paints =
        k.gradient('earth', ['#b87a4d', '#8f5535', '#5d3326'], 'x2="0" y2="1"') +
        k.gradient('wall', ['#ffe9bf', '#f6c98c', '#cf8f5e']) +
        k.gradient('pelt', ['#a89db4', '#7a6e8a', '#504660']) +
        k.halo('lamp', '#fff6cf', 0.95);
      const [knocks, opens, takes, hugs, leaves, shuts] = [0.09, 0.19, 0.36, 0.45, 0.71, 0.78];
      const [hole, big] = [[392, 244], 1.13];
      const room = 'M116 152H440Q454 152 454 166V318Q454 332 440 332H84Q70 332 70 318V116H116Z';

      const shelf = 212;

      // The picture trembles, flies up like a cat flap, and falls down again.
      const flap = k.pop(t, opens, opens + 0.07) * (1 - k.ramp(t, shuts, shuts + 0.05));
      const rattle = 3 * k.hold(t, knocks, knocks + 0.02, opens - 0.02, opens) * k.swing(t, 34);
      const swing = 3 * k.shake(t, shuts + 0.05, 0.95, 3);
      const cover = k.at(
        hole[0],
        hole[1] - 68 - 15 * Math.min(1, flap),
        k.at(0, 68, painting(k), { scale: big }),
        { sy: Math.cos(0.47 * Math.PI * Math.min(flap, 1.04)), angle: rattle + swing }
      );

      // Somebody comes up from the depth, has a look around, and takes a jar from the shelf.
      const comes = k.pop(t, opens + 0.02, opens + 0.1) * (1 - k.ramp(t, leaves, shuts));
      const joy = k.hold(t, hugs, hugs + 0.03, 0.9, 0.95);
      const peep = track(k, t, [
        [opens + 0.09, -0.9],
        [0.29, -0.9],
        [0.31, 0.9],
        [0.335, 0.9],
        [0.35, -0.9],
      ]);
      const reach = k.hold(t, takes - 0.05, takes, takes + 0.02, hugs);
      const carried = k.ramp(t, takes, hugs);
      const from = [(shelf + 108 - hole[0]) / big, (212 - hole[1]) / big];
      const arms = [-8, 68];
      const held = [0, 1].map((i) => k.lerp(from[i], arms[i], carried));
      const near = k.lerp(arms[0] - 22, from[0] + 12, reach);
      const paw = [
        k.at(near, k.lerp(arms[1] - 12, from[1] - 6, reach), digger(k), {
          angle: -16 - 14 * reach,
          scale: 0.8,
        }),
        k.at(arms[0] + 24, arms[1] - 12, digger(k), { angle: 18, scale: 0.8 }),
      ];
      const has = t >= takes;
      const visitor =
        k.at(2, -15, badger(k, { joy, look: [peep, 0.1] }), {
          scale: 0.78,
          angle: 3 * joy * k.swing(t, 14),
        }) +
        paw[1] +
        (carried > 0.5 ? paw[0] : '') +
        (has
          ? k.at(...held, jar(k, 'red'), {
              angle: 10 * Math.sin(Math.PI * carried),
              scale: k.lerp(1 / big, 1.16, carried),
            })
          : '') +
        (carried > 0.5 ? '' : paw[0]);

      // The others move up, and a new one hops on the shelf.
      const missing = t >= takes && t < 0.83;
      const jam = range(4).map((i) => {
        const u = k.ramp(t, 0.83 + 0.022 * (3 - i), 0.885 + 0.022 * (3 - i));
        const behind = t >= takes ? 1 - u : 0;
        const place = [
          shelf + 36 * (i - behind),
          212 - 12 * Math.sin(Math.PI * u * (t > 0.8 ? 1 : 0)),
        ];
        return (missing && i === 0) || (t >= takes && i === 0 && u === 0)
          ? ''
          : k.at(...place, jar(k, 'red'));
      });
      const crumbs = [
        [-46, 0.2],
        [-20, 0.215],
        [30, 0.205],
        [48, 0.22],
      ].map(([dx, when], i) => {
        const u = k.span(t, when, when + 0.1);
        return u > 0 && u < 1
          ? k.oval(
              hole[0] + dx * (1 + 0.5 * u),
              hole[1] + 20 - 60 * u + 130 * u * u,
              7 - i,
              6 - i,
              '#8f5535',
              1 - k.ramp(u, 0.8, 1)
            )
          : '';
      });
      const love = k.span(t, hugs + 0.03, leaves);
      const bricks = [
        [150, 176],
        [196, 306],
        [330, 314],
        [150, 262],
      ].map(([x, y]) => k.pill(x, y, 34, 14, 4));
      const others = ['orange', 'plum', 'leaf', 'gold'];
      const inHole = k.d`M${hole[0] - 120} 120H${hole[0] + 80}V${hole[1]}H${hole[0] + 52}A52 63 0 0 1 ${hole[0] - 52} ${hole[1]}H${hole[0] - 120}Z`;
      return (
        k.backdrop('sky', { ground: 0 }) +
        paints +
        k.path('M0 116Q240 106 480 116V360H0Z', 'earth') +
        k.path('M0 112Q240 100 480 112V125Q240 115 0 125Z', '#55ab72') +
        k.path(
          k.disc(30, 200, 12) + k.disc(40, 304, 8) + k.disc(466, 146, 7) + k.disc(16, 262, 6),
          '#6b3b2a',
          0.5
        ) +
        k.inset(
          room,
          'wall',
          8,
          k.path(bricks.join(''), '#d99a62', 0.4) + k.oval(270, 210, 210, 150, 'lamp', 0.8)
        ) +
        k.line('M88 140L200 330', '#8a5129', 11) +
        range(6)
          .map((i) => k.solid(k.pill(98 + 18 * i, 156 + 30 * i, 50, 12, 4), 'wood', [0, 4]))
          .join('') +
        k.at(164, 113, smallHouse(k)) +
        jam.join('') +
        others.map((tone, i) => k.at(shelf + 36 * i, 276, jar(k, tone))).join('') +
        k.solid(k.pill(shelf + 54, 217, 152, 11, 4), 'wood', [0, 4]) +
        k.solid(k.pill(shelf + 54, 281, 152, 11, 4), 'wood', [0, 4]) +
        (flap > 0.02
          ? k.oval(...hole, 57, 68, '#6b3b2a') + k.oval(hole[0] + 2, hole[1] + 2, 52, 63, '#3a1f1d')
          : '') +
        (comes > 0.02
          ? k.clip(inHole, k.at(...hole, visitor, { scale: big * (0.45 + 0.55 * comes) })) +
            (comes < 0.98 ? k.oval(hole[0] + 2, hole[1] + 2, 52, 63, '#3a1f1d', 1 - comes) : '')
          : '') +
        cover +
        crumbs.join('') +
        (love > 0 && love < 1
          ? k.at(322 - 6 * love, 190 - 34 * love, k.heart(0, 0, 13), {
              scale: k.hold(love, 0, 0.15, 0.7, 1),
            })
          : '')
      );
    },
  },

  // One look, one tap, and it stands. That is what they are called for, and that is why they are busy.
  fachowiec: {
    ms: 6500,
    still: 0.705,
    draw(t, k) {
      const paints =
        k.gradient('quill', ['#a9764f', '#7b4c33', '#4f2d22']) +
        k.gradient('quillb', ['#c99a6c', '#9a6641', '#6b412b']) +
        k.gradient('fur', ['#ffe9c8', '#f7cf9f', '#dba26e']) +
        k.gradient('boot', ['#a5775a', '#74492f', '#4c2d20']) +
        k.gradient('denim', ['#6f8fd0', '#4668b0', '#304a86']) +
        k.gradient('stache', ['#a7704a', '#74452c', '#4d2b1d']);
      const [throws, catches, taps, away, sticks, leaves] = [
        0.195, 0.285, 0.365, 0.755, 0.845, 0.9,
      ];
      const [size, at] = [0.92, [168, 326]];
      const [px, py] = [391, 322];
      const base = py - 66;

      // Where the paw is: at its side, with a thumb up, over the boards, and with a thumb up again.
      const keys = [
        [0, 92, -78],
        [0.06, 92, -78],
        [0.095, 140, -112],
        [0.17, 140, -112],
        [0.215, 126, -92],
        [catches - 0.01, 146, -104],
        [catches + 0.012, 144, -92],
        [taps - 0.028, 150, -128],
        [taps, 142, -64],
        [taps + 0.03, 138, -70],
        [0.46, 122, -46],
        [away - 0.03, 122, -42],
        [away, 146, -108],
        [away + 0.03, 128, -100],
        [sticks, 112, -96],
        [sticks + 0.025, 138, -102],
        [0.94, 138, -102],
        [1, 92, -78],
      ];
      const hand = [1, 2].map((i) =>
        track(
          k,
          t,
          keys.map((key) => [key[0], key[i]])
        )
      );
      const thumb = Math.max(
        k.hold(t, 0.075, 0.085, 0.175, 0.185),
        k.hold(t, sticks + 0.01, sticks + 0.02, 0.94, 0.955)
      );

      // The hammer: in the spikes, over the hat into the paw, and back again.
      const home = [-26, -212, -4];
      const swing = track(k, t, [
        [catches, 10],
        [taps - 0.028, -10],
        [taps, 74],
        [taps + 0.03, 60],
        [0.46, 31],
        [away - 0.03, 35],
        [away, 4],
      ]);
      const [gx, gy] = turned(0, 20, swing);
      const grip = [hand[0] + gx, hand[1] + gy, swing];
      // Over the hat it goes and down in front of the nose, never across the face.
      const fly = (from, to, u, turns) => [
        k.lerp(from[0], to[0], turns > 0 ? 1 - (1 - u) ** 2.6 : u ** 2.6),
        k.lerp(from[1], to[1], u) - 4 * 150 * u * (1 - u),
        k.lerp(from[2], to[2], u) + 360 * turns * u,
      ];
      const [mx, my, mturn] =
        t < throws || t >= sticks
          ? home
          : t < catches
            ? fly(home, grip, k.span(t, throws, catches), 1)
            : t < away
              ? grip
              : fly(grip, home, k.span(t, away, sticks), -1);
      const inPaw = t >= catches && t < away;
      const mallet = k.at(mx, my, tools.hammer(k), { angle: mturn });
      const rustle =
        4 * k.shake(t, throws - 0.04, throws + 0.06, 5) + 4 * k.shake(t, sticks, sticks + 0.09, 3);

      // Every board flies to its place, the floor first and the roof last. In the end the house flies as
      // well, and the boards for the next one fall on the heap.
      const goes = k.span(t, leaves, 0.96);
      const flight = [-24 * goes ** 2, -340 * goes ** 2.2];
      const wobble = 4 * k.swing(t, 14) * k.hold(t, leaves - 0.02, leaves, 1, 2);
      const built = (art) => k.at(px + flight[0], base + flight[1], art, { angle: wobble });
      const boards = parts.map(({ art, home: end, heap }, i) => {
        const [from, long] = [taps + 0.004 + 0.014 * i, 0.085];
        const u = k.ramp(t, from, from + long);
        const start = [px + heap[0], py + heap[1], heap[2]];
        if (t > leaves) {
          const falls = k.span(t, 0.935 + 0.004 * i, 0.962 + 0.004 * i);
          return falls > 0
            ? k.at(start[0], start[1] - 330 * (1 - falls ** 2), art(k), {
                angle: start[2],
              })
            : '';
        }
        if (u >= 1) return '';
        const spin = (i % 2 ? 360 : -360) * u;
        return k.at(
          k.lerp(start[0], px + end[0], u) + (i % 2 ? 14 : -36) * Math.sin(Math.PI * u),
          k.lerp(start[1], base + end[1], u) - 78 * Math.sin(Math.PI * u),
          art(k),
          { angle: k.lerp(start[2], end[2], u) + spin }
        );
      });
      const stands = parts.map(({ art, home: end }, i) =>
        t >= taps + 0.004 + 0.014 * i + 0.085 && goes < 1
          ? k.at(end[0], end[1], art(k), { angle: end[2] })
          : ''
      );
      const ready = taps + 0.2;
      const opens = goes < 1 ? k.pop(t, ready, ready + 0.05) : 0;
      const settles = 0.05 * k.shake(t, ready - 0.01, ready + 0.08, 2) * (t > ready - 0.01 ? 1 : 0);

      // The client waits on the boards, flies up when they do, and moves in at once.
      const hops = k.beat(t, 0.02, 0.055) + k.beat(t, 0.12, 0.155);
      const up = k.ramp(t, taps, taps + 0.05);
      const into = k.ramp(t, ready + 0.01, ready + 0.055);
      const lands = k.ramp(t, 0.965, 0.995);
      const wait = [px + 14, py - 109];
      const air = [px + 34, 92 + 5 * k.swing(t, 8)];
      const door = [px + hole[0], base + hole[1] + 16];
      const place = [0, 1].map((i) => k.lerp(k.lerp(wait[i], air[i], up), door[i], into));
      const client =
        t < ready + 0.055
          ? k.bird(place[0], place[1] - 9 * hops, k.lerp(48, 40, into), {
              tone: 'gold',
              flip: true,
              wing: Math.max(0.5 * hops, up * (0.5 + 0.5 * k.swing(t, 34))),
              open: up * (1 - into),
            })
          : t > 0.96
            ? k.bird(wait[0] + 60 * (1 - lands), wait[1] - 150 * (1 - lands), 48, {
                tone: 'gold',
                flip: true,
                wing: (1 - lands) * (0.5 + 0.5 * k.swing(t, 34)),
              })
            : '';
      const inside = k.disc(0, 0, 20);
      const peeps = k.pop(t, ready + 0.05, ready + 0.1);
      const tenant = k.clip(
        inside,
        k.bird(4, 52 - 14 * peeps, 62, {
          tone: 'gold',
          flip: true,
          open: k.hold(t, 0.63, 0.64, 0.72, 0.74),
          blink: k.beat(t, 0.78, 0.805),
        })
      );
      // To move house is easy when the house is so good: two wings are enough.
      const beats = k.hold(t, leaves - 0.03, leaves - 0.015, 2, 3);
      const wing = (side) =>
        k.at(
          42 * side,
          -42,
          k.solid(
            'M-4-6C12-26 36-34 56-30C58-22 54-18 50-16C52-8 44-4 40-4C38 6 28 8 24 6C14 14 0 12-4-6Z',
            'gold',
            [3 * side, 4]
          ),
          { sx: 0.74 * side * beats, sy: 0.82 * beats, angle: side * 24 * k.swing(t, 32) }
        );
      const house =
        t > taps && goes < 1
          ? built(
              k.at(
                0,
                0,
                (beats > 0.02 ? wing(-1) + wing(1) : '') +
                  stands.join('') +
                  (opens > 0.02
                    ? k.at(
                        ...hole,
                        k.solid(k.disc(0, 0, 25), 'cream', 3) +
                          k.path(inside, '#4b2a2a') +
                          (peeps > 0.02 ? tenant : ''),
                        { scale: opens }
                      )
                    : ''),
                { sx: 1 + settles, sy: 1 - settles }
              )
            )
          : '';

      const rating = range(5).map((i) => {
        const from = ready + 0.03 + 0.018 * i;
        const shown =
          k.pop(t, from, from + 0.05) * (1 - k.ramp(t, 0.9 + 0.006 * i, 0.93 + 0.006 * i));
        return k.at(276 + 40 * i, 44, k.star(0, 0, 19), {
          scale: shown * (1 + 0.12 * k.beat(t, 0.79 + 0.012 * i, 0.83 + 0.012 * i)),
          angle: 72 * (1 - Math.min(1, shown)),
        });
      });

      const sees = k.hold(t, 0.08, 0.095, 0.17, 0.185);
      const wink = k.hold(t, 0.655, 0.67, 0.73, 0.745);
      const proud = k.hold(t, ready, ready + 0.05, 0.9, 0.96);
      const hit = k.span(t, taps, taps + 0.08);
      return (
        k.backdrop('rose') +
        paints +
        k.shadow(at[0], at[1] + 2, 92) +
        k.shadow(px, py + 2, 74) +
        k.solid(k.pill(px, py - 35, 19, 72, 5), 'wood', [4, 0]) +
        k.burst(px - 26, py - 66, 34, hit, { count: 8, from: -0.4, to: 0.4, width: 8 }) +
        house +
        boards.join('') +
        client +
        rating.join('') +
        k.at(
          ...at,
          (t < throws || t >= sticks ? mallet : '') +
            craftsman(k, {
              hand,
              elbow: [k.lerp(42, hand[0], 0.55), Math.max(-108, hand[1]) + 22],
              wink: Math.max(sees, wink),
              proud,
              look: [
                0.9,
                track(k, t, [
                  [taps, 0.4],
                  [taps + 0.05, -0.8],
                  [0.55, -0.8],
                  [0.61, -0.2],
                  [0.95, -0.2],
                  [1, 0.4],
                ]),
              ],
              rustle,
              thumb,
              held: inPaw ? mallet : '',
            }) +
            (!inPaw && t >= throws && t < sticks ? mallet : ''),
          { scale: size, angle: 3 * k.beat(t, taps - 0.02, taps + 0.05) }
        ) +
        k.puff(px - 40, py - 8, 26, hit) +
        k.puff(px + 40, py - 8, 26, hit)
      );
    },
  },
};
