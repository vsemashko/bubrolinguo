/**
 * Unit 3, the second half: noise, and how to ask for less of it. The creatures and things that only live
 * here come first, word by word. Below, each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush, throat, dimmed] = ['#3a1a10', '#ff8f78', '#7a2418', '#4a1533'];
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

/** A point of a curve through four points, and the direction to its left, for u from 0 to 1. */
function along([a, b, c, d], u) {
  const v = 1 - u;
  const at = [0, 1].map(
    (i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]
  );
  const go = [0, 1].map(
    (i) => v * v * (b[i] - a[i]) + 2 * v * u * (c[i] - b[i]) + u * u * (d[i] - c[i])
  );
  const far = Math.hypot(...go) || 1;
  return { at, side: [go[1] / far, -go[0] / far] };
}
/** A closed soft shape along a curve. `wide` is half its width at u. */
function ribbon(k, curve, wide, from = 0, to = 1) {
  const edge = (side) =>
    range(11).map((i) => {
      // More points at the ends, where it is round.
      const u = k.lerp(from, to, 0.5 - 0.5 * Math.cos((Math.PI * i) / 10));
      const { at, side: left } = along(curve, u);
      return at.map((v, j) => v + side * wide(u) * left[j]);
    });
  const points = [...edge(1), ...edge(-1).reverse()].filter(
    ([x, y], i, all) => Math.hypot(x - all.at(i - 1)[0], y - all.at(i - 1)[1]) > 0.5
  );
  const count = points.length;
  const p = (i) => points[(i + count) % count];
  return (
    points
      .map(([x, y], i) => {
        const [[ax, ay], [bx, by], [cx, cy]] = [p(i - 1), p(i + 1), p(i + 2)];
        const start = i ? '' : k.d`M${x} ${y}`;
        return (
          start +
          k.d`C${x + (bx - ax) / 6} ${y + (by - ay) / 6} ${bx - (cx - x) / 6} ${by - (cy - y) / 6} ${bx} ${by}`
        );
      })
      .join('') + 'Z'
  );
}

// ---- wiercić: what a unicorn has its horn for ----

/** Its horn from the forehead at 0 0 to the tip 122 px to the left. `turn` turns its groove. */
function hornArt(k, turn) {
  const way = 'M4-19L-116-3.5Q-124 0-116 3.5L4 19Q9 0 4-19Z';
  const groove = range(9).map((i) => {
    const x = 14 - 15.5 * (i - 1 + (turn - Math.floor(turn)));
    return k.d`M${x + 5} -21Q${x + 1} 2 ${x - 11} 21`;
  });
  return (
    k.solid(way, 'horny', [2, 5]) +
    k.clip(
      way,
      k.line(groove.join(''), '#c9822a', 4.6) +
        k.at(3.4, 0, k.line(groove.join(''), '#fff6cf', 2.4, 0.9))
    )
  );
}

/**
 * A unicorn on a building site, its front hooves at 0 0. It looks to the left, and the tip of its horn is
 * 182 px in front of them, 150 px high. `effort` squeezes its eye shut, `joy` lets it laugh, `nod` in
 * degrees lifts its head, `steps` -1…1 moves its legs, `push` 0…1 leans it against its work.
 */
function unicorn(k, t, { effort, joy, nod, steps, push, turn, blink = 0 }) {
  const sway = k.swing(t, 3);
  const leg = (x, y, angle, up, far) =>
    k.at(
      x,
      y - 7 * Math.max(0, up),
      k.solid(k.pill(0, 22, 27, 62, 13), far ? 'shadowy' : 'milk', 4) +
        k.solid(k.pill(-1, 46, 30, 17, 7), 'gold', 3),
      { angle }
    );
  const lock = (x, y, r, tone) => k.solid(k.disc(x, y, r), tone, 5);
  const tail = 'M-6-8C22-22 48-4 46 26C44 50 26 64 8 68C18 54 14 42 6 34C-6 22-16 4-6-8Z';
  const head = (art) => k.at(18, -104, k.at(-18, 104, art), { angle: nod });
  const skull =
    'M-4-184C-34-192-62-178-69-152C-74-132-83-112-89-92C-95-68-80-50-57-50C-37-50-25-60-10-68C10-76 25-92 28-118C31-148 20-176-4-184Z';
  const look =
    effort > 0.5
      ? k.line('M-41-144L-22-133L-41-122', brown, 6)
      : eye(k, -31, -133, 17.5, { look: [-0.75, 0.1], joy, shut: blink });
  return (
    k.at(126, -98, k.solid(tail, 'mane', 6) + k.line('M8-6C26 0 34 16 28 40', '#ffe0ee', 5, 0.7), {
      angle: 7 * sway,
    }) +
    leg(16, -52, -6 - 14 * push + 24 * steps, steps, true) +
    leg(112, -52, 16 * push - 24 * steps, -steps, true) +
    k.solid(
      'M-10-114C10-134 52-130 86-130C120-128 137-106 133-78C129-50 102-38 62-38C24-38-14-42-24-66C-30-84-24-100-10-114Z',
      'milk',
      9
    ) +
    leg(-4, -50, 12 * push - 24 * steps, -steps, false) +
    leg(90, -50, 24 * push + 24 * steps, steps, false) +
    k.star(98, -92, 13) +
    head(
      k.solid('M-12-150C20-168 62-150 70-112C74-92 60-76 34-74C4-72-20-90-12-150Z', 'milk', 6) +
        lock(56, -104, 19, 'mane') +
        lock(58, -128, 22, 'locks') +
        lock(46, -152, 23, 'mane') +
        lock(26, -172, 22, 'locks') +
        k.at(
          10,
          -178,
          k.solid('M-11 6C-15-14-8-34 3-44C15-32 18-10 12 8Z', 'milk', 3) +
            k.path('M-5 4C-8-10-3-24 3-32C9-22 11-8 7 5Z', '#ffb3c4'),
          { angle: 26 + 5 * sway }
        ) +
        k.solid(skull, 'milk', 8) +
        k.path(
          'M-79-106C-62-112-46-98-46-80C-46-62-52-52-60-50.5C-80-51-94-68-89-90Q-86-102-79-106Z',
          '#ffdde4',
          0.9
        ) +
        k.oval(-79, -84, 4, 5.6, '#b8607a') +
        (joy > 0.5
          ? k.path('M-84-70Q-66-60-50-70Q-50-56-64-55Q-80-56-84-70Z', throat) +
            k.path('M-73-59Q-65-65-57-60Q-60-55.5-65-55.5Q-71-56-73-59Z', blush)
          : effort > 0.5
            ? k.path('M-84-69Q-68-73-52-70Q-52-58-66-58Q-82-59-84-69Z', '#ffffff') +
              k.line(
                'M-84-69Q-68-73-52-70Q-52-58-66-58Q-82-59-84-69ZM-82-64H-53M-74-71V-59M-63-71V-58',
                brown,
                2.6
              )
            : k.line('M-82-68Q-66-58-52-68', brown, 4.4)) +
        k.oval(-22, -98, 12, 8.5, blush, 0.8) +
        // Goggles, as the rules want them.
        k.line('M-8-138C8-142 20-144 27-142', '#2a848b', 11) +
        k.line(k.disc(-31, -133, 25), 'teal', 7) +
        k.path(k.disc(-31, -133, 22), '#dff6ff', 0.55) +
        look +
        k.line('M-46-144Q-42-151-35-153', '#ffffff', 5, 0.9) +
        k.at(-64, -150, hornArt(k, turn)) +
        // The helmet, with its peak over the horn.
        k.solid(
          'M-62-168C-62-208-22-226 8-212C27-202 32-184 27-168C-4-182-32-182-62-168Z',
          'gold',
          6
        ) +
        k.solid(
          'M-84-166C-66-182-36-190-4-186C14-184 28-176 32-166C10-174-14-177-34-173C-52-170-66-164-76-160Q-88-160-84-166Z',
          'gold',
          3
        ) +
        k.line('M-42-196C-34-204-22-209-10-209', '#fffbe0', 6, 0.85)
    )
  );
}

// The hole of the box for birds, from the foot of its post.
const [holeX, holeY] = [8, -135];
const holeWay = (k, u) =>
  k.d`M${holeX - 27 * u} ${holeY}A${27 * u} ${30 * u} 0 1 1 ${holeX + 27 * u} ${holeY}A${27 * u} ${30 * u} 0 1 1 ${holeX - 27 * u} ${holeY}Z`;

/** A box for birds on its post, whose foot is at 0 0. `hole` 0…1 is how big its hole is, `guest` looks out. */
function birdhouse(k, hole, guest = '') {
  const corners = (points, r = 5) => k.soft(points, r);
  const front = corners([
    [-54, -212],
    [5, -272],
    [65, -208],
    [62, -72],
    [-54, -78],
  ]);
  const side = corners([
    [-72, -212],
    [-50, -208],
    [-50, -78],
    [-72, -86],
  ]);
  const roof = [
    [
      [4, -274],
      [-72, -202],
      [-88, -212],
      [-14, -283],
    ],
    [
      [4, -280],
      [16, -270],
      [-64, -194],
      [-78, -204],
    ],
    [
      [-4, -274],
      [8, -283],
      [84, -200],
      [70, -189],
    ],
  ].map((points) => corners(points));
  return (
    k.shadow(0, 2, 40) +
    k.solid(k.pill(0, -40, 20, 88, 7), 'wood', 5) +
    k.solid(side, 'wood', 3) +
    k.solid(front, 'plank', 6) +
    k.clip(
      front,
      k.line('M-60-184C-20-190 20-178 70-186M-60-104C-20-98 20-110 70-102', '#d98f3a', 3, 0.4)
    ) +
    (hole > 0.02 ? k.inset(holeWay(k, hole), 'inner', 8) : '') +
    guest +
    k.solid(k.pill(holeX + 6, -90, 42, 10, 5), 'wood', 2.5) +
    k.solid(roof[0], 'coral', 5) +
    k.solid(roof[1], 'red', 3) +
    k.solid(roof[2], 'coral', 4)
  );
}

/** A small suitcase that stands at 0 0. */
const suitcase = (k) =>
  k.line('M-8-27V-34H8V-27', '#6b3a22', 4.4) +
  k.solid(k.pill(0, -14, 46, 28, 7), 'wine', 3) +
  k.line('M-12-26V-2M12-26V-2', '#f3c18e', 3.6);

// ---- uprzejmy: a gentleman, a door and a lady who takes her time ----

/**
 * An open door with the middle of its doorstep at 0 0. Its leaf stands to the right, towards us. Gives back
 * what is behind a guest who comes in, and the leaf, which is in front of him.
 */
function openDoor(k) {
  // Everything on the leaf grows to the right, because that side is nearer.
  const p = (u, v) => [k.lerp(62, 128, u), k.lerp(k.lerp(-228, -250, u), k.lerp(2, 26, u), v)];
  const box = (a, b, c, d, r) => k.soft([p(a, c), p(b, c), p(b, d), p(a, d)], r);
  const panel = (v0, v1) =>
    k.path(box(0.17, 0.82, v0, v1, 5), k.ink('teal'), 0.5) +
    k.path(box(0.24, 0.79, v0 + 0.03, v1 - 0.03, 5), 'teal');
  return [
    k.oval(0, -110, 150, 170, 'glow', 0.5) +
      k.solid('M-76 2V-226Q-76-244-58-244H58Q76-244 76-226V2Z', 'wood', 6) +
      k.inset('M-60 2V-228H60V2Z', 'hall', 8) +
      k.path('M-60 2L-34-30H40L60 2Z', '#f09a5c', 0.55) +
      k.solid(k.pill(0, 3, 170, 14, 5), 'wood', [5, 4]) +
      k.path('M-60 10H60L96 34H-104Z', 'glow', 0.7),
    k.solid(box(0, 1, 0, 1, 4), 'teal', [6, 4]) +
      panel(0.07, 0.46) +
      panel(0.56, 0.93) +
      k.solid(k.disc(113, -96, 8.5), 'gold', 3),
  ];
}

/** A bowler hat with the middle of its brim at 0 0. */
const bowler = (k) =>
  k.solid('M-33-3C-37-40-24-60 0-60C24-60 37-40 33-3Z', 'wine', 7) +
  k.path('M-34.5-20H34.5L33-4H-33Z', 'gold') +
  k.solid(
    'M-53-11C-50-4-40 3-29 4H29C40 3 50-4 53-11C49-14 45-13 41-10C35-6 31-5 26-5H-26C-31-5-35-6-41-10C-45-13-49-14-53-11Z',
    'wine',
    3
  ) +
  k.line('M-17-50C-23-44-25-36-25.5-28', '#f3a596', 5.5, 0.75);

/**
 * A gorilla with its feet at 0 0, 262 px tall without its hat. One hand holds the door at `door`, the other
 * one lifts the hat, `greet` 0…1. `bow` 0…1 bends it towards the guest, `tired` 0…1 lowers its lids.
 */
function gorilla(k, { door, greet, bow, tired, joy, look, blink = 0 }) {
  const [hx, hy] = [k.lerp(-4, 52, greet), k.lerp(-290, -296, greet)];
  const fingers = (x, y, angle) =>
    k.at(
      x,
      y,
      k.solid(k.pill(0, 0, 46, 40, 17), 'ape', 5) +
        range(3)
          .map((i) => k.solid(k.pill(-13 + 12.5 * i, 13, 13, 22, 6.5), 'hidey', 2.5))
          .join(''),
      { angle }
    );
  const cuff = (x, y, angle) => k.at(x, y, k.solid(k.pill(0, 0, 52, 17, 7), 'paper', 3), { angle });
  const foot = (side) =>
    k.solid(k.pill(36 * side, -34, 56, 68, 24), 'ape', 6) +
    k.solid(k.pill(42 * side, -8, 72, 22, 11), 'hidey', 4) +
    k.line(
      k.d`M${42 * side - 12} -10v8M${42 * side} -10v8M${42 * side + 12} -10v8`,
      '#7a5c80',
      3,
      0.6
    );
  const lapel = (side) =>
    k.solid(
      k.d`M${50 * side} -202L${6 * side} -178L${22 * side} -160L${58 * side} -186Z`,
      'paper',
      3
    );
  const face =
    k.solid(
      'M0-72C32-74 58-54 62-22C66 4 60 36 42 52C28 64 12 68 0 68C-12 68-28 64-42 52C-60 36-66 4-62-22C-58-54-32-74 0-72Z',
      'ape',
      9
    ) +
    k.solid(
      'M0-26C18-42 50-36 50-10C50 4 44 12 48 28C50 50 27 62 0 62C-27 62-50 50-48 28C-44 12-50 4-50-10C-50-36-18-42 0-26Z',
      'hidey',
      5
    ) +
    k.line('M-48-19Q-25-38 0-23Q25-38 48-19', '#4a3f6e', 10) +
    both((side) => k.oval(37 * side, 22, 10, 7, blush, 0.85)) +
    both((side) =>
      eye(k, 21 * side, -3, 12, {
        look,
        joy,
        lid: 0.55 * tired,
        slant: 0.5 * side,
        skin: '#c4a6c2',
        shut: blink,
      })
    ) +
    k.solid('M-19 17C-16 7 16 7 19 17C21 28 9 30 0 27C-9 30-21 28-19 17Z', '#8c6b91', 3) +
    k.path(k.disc(-8.5, 20, 3.6) + k.disc(8.5, 20, 3.6), '#3b2a48') +
    (joy > 0.5
      ? k.path('M-28 38Q0 52 28 38Q22 58 0 58Q-22 58-28 38Z', throat) +
        k.path('M-26 39Q0 52 26 39L23 44.5Q0 56-23 44.5Z', '#fffaf0')
      : k.line('M-28 39Q0 56 28 39', brown, 5.4)) +
    k.line('M-34-52C-26-61-12-66 2-66', '#9c92c6', 6, 0.55);
  // The arms come out from behind the chest.
  const holds = k.d`M-66 -166Q${door[0] + 40} ${door[1] + 40} ${door[0] + 14} ${door[1] + 6}`;
  const lifts = k.d`M66 -160Q${k.lerp(150, 144, greet)} ${k.lerp(-176, -196, greet)} ${hx + 44} ${hy + 14}`;
  return (
    foot(-1) +
    foot(1) +
    k.at(
      0,
      -40,
      k.at(
        0,
        40,
        limb(k, holds, '#6a5e92', '#3b3059', 46) +
          cuff(door[0] + 25, door[1] + 13, 118) +
          limb(k, lifts, '#6a5e92', '#3b3059', 46) +
          k.solid(
            'M-52-204C-92-198-108-164-98-122C-92-84-88-22-44-20H44C88-22 92-84 98-122C108-164 92-198 52-204Z',
            'ape',
            11
          ) +
          k.path(
            'M0-172C36-178 70-160 68-126C66-98 40-84 0-84C-40-84-66-98-68-126C-70-160-36-178 0-172Z',
            'hidey',
            0.95
          ) +
          k.line('M0-168V-96M-46-100Q-24-90-6-94M46-100Q24-90 6-94', '#7a5c80', 4, 0.35) +
          k.line('M-8-66Q0-62 8-66M-14-50Q0-44 14-50', '#2c2347', 4, 0.4) +
          lapel(-1) +
          lapel(1) +
          k.at(
            0,
            -162,
            k.solid('M-3-3C-16-17-35-18-41-12C-45-4-45 8-41 14C-33 18-16 15-3 5Z', 'gold', 4) +
              k.solid('M3-3C16-17 35-18 41-12C45-4 45 8 41 14C33 18 16 15 3 5Z', 'gold', 4) +
              k.solid(k.pill(0, 1, 16, 19, 6), 'gold', 3)
          ) +
          both(
            (side) =>
              k.solid(k.disc(62 * side - 6, -230, 14), 'ape', 3) +
              k.path(k.disc(62 * side - 6, -229, 7.5), '#b795b6')
          ) +
          k.at(-6, -232, face, { angle: -5 * bow }) +
          k.at(hx, hy, bowler(k), { angle: 20 * greet }) +
          cuff(hx + 53, hy + 34, 66 - 24 * greet) +
          fingers(hx + 40, hy + 8, -52)
      ),
      { angle: -6 * bow }
    ) +
    fingers(door[0], door[1], 78)
  );
}

/** A lady snail on her way to the right, her foot at 0 0, 100 px long. `stretch` -1…1 is her walk. */
function snail(k, { stretch, joy = 0, blink = 0 }) {
  const s = 3 * stretch;
  const stalk = (x, y) =>
    k.line(k.d`M${30 + s} -26Q${33 + s} -40 ${x + s} ${y}`, '#e8a77c', 7) +
    eye(k, x + s, y - 5, 8.6, { look: [0.8, -0.7], joy, shut: blink });
  return (
    k.oval(-2, 1, 56, 5, '#4a1533', 0.25) +
    k.solid(
      k.d`M${-54 - s} -2C-46-14-30-16-14-16H10C18-18 20-32 30-34C43-34 50-21 47-10C45-3 39 0 30 0H${-50 - s}Q${-57 - s} 0 ${-54 - s} -2Z`,
      'slug',
      4
    ) +
    stalk(25, -50) +
    stalk(45, -48) +
    k.solid(
      'M-6-66C18-66 32-48 30-29C28-12 13-6-6-6C-29-6-42-18-40-38C-38-55-25-66-6-66Z',
      'pink',
      6
    ) +
    k.line(
      'M11-18C-8-8-29-20-27-40C-25-55-4-57 4-44C10-32-2-23-10-29C-14-33-10-40-6-38',
      '#c04f74',
      5.4,
      0.75
    ) +
    k.line('M-24-52Q-18-59-8-60', '#ffffff', 4.5, 0.75) +
    k.line('M39-15Q43-12 46-15', brown, 3) +
    k.oval(36, -22, 4.4, 3.2, blush, 0.9) +
    // Her hat, with a flower.
    k.at(
      25 + s,
      -67,
      k.solid('M-9 0Q-9-11 0-11Q9-11 9 0Z', 'gold', 2) +
        k.solid(k.pill(0, 0, 30, 5, 2.5), 'gold', 1.4) +
        k.path(k.disc(-5, -4, 2.6) + k.disc(-1, -6, 2.6) + k.disc(-1, -2, 2.6), '#ffffff') +
        k.path(k.disc(-2.4, -4, 1.7), 'coral'),
      { angle: -8 }
    )
  );
}

// ---- pukać: a door with a lion on it ----

/**
 * A mane around 0 0. Its locks fall from the crown to both sides. `near` is how far the hollows between
 * them are from the middle, `far` how far their tips are, `hook` how much the tips bend down.
 */
function mane(k, count, near, far, hook) {
  const step = Math.PI / count;
  const at = (turn, r) => [r * Math.sin(turn * step), -r * Math.cos(turn * step)];
  const lock = (i) => {
    // The lowest two meet under the chin.
    const tip = i + (i < count - 1 ? hook : Math.min(hook, 0.9));
    return [
      [at(i, near), at(i - 0.05, 0.94 * far), at(i + 0.45, 1.07 * far), at(tip, far)],
      [
        at(tip, far),
        at(k.lerp(i, tip, 0.72) + 0.2, k.lerp(near, far, 0.6)),
        at(i + 0.92, k.lerp(near, far, 0.3)),
        at(i + 1, near),
      ],
    ];
  };
  const right = range(count).flatMap(lock);
  const left = right.map((curve) => curve.map(([x, y]) => [-x, y]).reverse()).reverse();
  return (
    k.d`M0 ${-near}` +
    [...right, ...left]
      .map(([, ...ps]) => 'C' + ps.map(([x, y]) => k.d`${x} ${y}`).join(' '))
      .join('') +
    'Z'
  );
}

/**
 * The head of a brass lion around the middle of its face. `lid` 0…1 lowers its lids, left and right,
 * `hurt` squeezes its eyes shut, `dizzy` turns them into spirals, `bristles` 0…1 lifts its mane, `fear` 0…1
 * lifts its brows.
 */
function lion(k, t, { lid = [0, 0], hurt = 0, dizzy = 0, bristles = 0, fear = 0, look = [0, 0] }) {
  const hook = 1.12 - 0.34 * bristles;
  const spiral = (x, turn) =>
    k.at(
      x,
      -12,
      k.path(k.disc(0, 0, 14), '#fff8e6') +
        k.line('M0 0C4-4 8 2 2 6C-6 10-12 0-6-7C2-14 13-6 11 4', brown, 3.4),
      { angle: 360 * 5 * t * turn }
    );
  const pinch = (side) => k.d`M${side * 34} -21L${side * 13} -11L${side * 34} -1`;
  // Up with the brows when its head spins, and down again when it is cross.
  const cross = bristles * (dizzy ? -0.7 : 1);
  const worry = Math.max(fear, 0.6 * dizzy);
  const brow = (side) =>
    k.line(
      k.d`M${side * 40} ${k.lerp(-34 - 7 * Math.abs(cross), -34, worry)}Q${side * 28} ${k.lerp(-42 - 2 * Math.abs(cross), -47, worry)} ${side * 10} ${k.lerp(-29 + 5 * cross, -46, worry)}`,
      '#8a4f16',
      7
    );
  return (
    k.solid(mane(k, 7, 74, 98 + 6 * bristles, hook), 'bronze', 7) +
    k.solid(mane(k, 6, 60, 80 + 5 * bristles, hook), 'locks', 5) +
    both(
      (side) =>
        k.solid(k.disc(46 * side, -44, 17), 'brass', 4) + k.oval(46 * side, -43, 9, 9, '#a8631a')
    ) +
    k.solid(
      'M0-58C36-58 56-34 56-2C56 32 34 52 0 52C-34 52-56 32-56-2C-56-34-36-58 0-58Z',
      'brass',
      8
    ) +
    k.path('M-40-30C-32-46-16-52-2-52C-12-44-30-36-36-20Z', '#fffbe0', 0.6) +
    (hurt > 0.5
      ? k.line(both(pinch), brown, 5.5)
      : dizzy > 0.5
        ? both((side) => spiral(24 * side, side))
        : both((side) =>
            eye(k, 24 * side, -12, 13, {
              look,
              lid: lid[side < 0 ? 0 : 1],
              shut: lid[side < 0 ? 0 : 1] > 0.9 ? 1 : 0,
              skin: '#e6a93c',
              slant: 0.5 * side * bristles * (1 - lid[side < 0 ? 0 : 1]),
              wide: 1 + 0.2 * fear,
            })
          )) +
    both(brow)
  );
}
/** Its muzzle, in front of the ring. */
const muzzle = (k) =>
  k.solid(
    'M0 6C26 2 42 12 41 27C40 42 20 46 0 37C-20 46-40 42-41 27C-42 12-26 2 0 6Z',
    'brass',
    5
  ) +
  k.line('M0 18V34', '#8a4f16', 4) +
  k.line('M-26 24v.1M-17 30v.1M26 24v.1M17 30v.1', '#8a4f16', 4) +
  k.solid('M-15 4C-10-3 10-3 15 4C13 12 6 18 0 19C-6 18-13 12-15 4Z', '#7a3f12', 3) +
  k.oval(-5, 5, 4.5, 2.2, '#ffffff', 0.55);

/** The ring in its mouth, which hangs from 0 0. `lift` 0…1 swings it up, towards us. */
function ring(k, lift) {
  const [rx, ry] = [39 + 5 * lift, 40 - 27 * lift];
  const way = k.d`M0 0C${1.32 * rx} 0 ${1.32 * rx} ${2 * ry} 0 ${2 * ry}C${-1.32 * rx} ${2 * ry} ${-1.32 * rx} 0 0 0Z`;
  return (
    k.at(4 + 3 * lift, 5 + 26 * lift, k.line(way, '#24484f', 14), { opacity: 0.25 }) +
    k.line(way, '#9c5a16', 15 + 2 * lift) +
    k.at(-1.2, -1.6, k.line(way, '#f0b13c', 11 + 2 * lift)) +
    k.at(-2.6, -3, k.line(way, '#ffe9a6', 3.4))
  );
}

/** The leaf of a big door, 236 px wide, from the top of the stage to 0 0, the middle of its foot. */
function bigDoor(k) {
  const field = (y, h) => {
    const [groove, inner] = [k.pill(0, y, 176, h, 14), k.pill(0, y, 156, h - 20, 9)];
    return (
      k.at(1.6, 2, k.path(groove, '#e6fff6', 0.35)) +
      k.path(groove, 'teal') +
      k.path(groove, k.ink('teal'), 0.42) +
      k.solid(inner, 'teal', 4)
    );
  };
  return (
    k.path('M-138-360H138V6H-138Z', dimmed, 0.14) +
    k.solid('M-140-380H140V0H-140Z', 'cream', 8) +
    k.path('M-120-380H120V0H-120Z', k.ink('teal'), 0.6) +
    k.solid('M-117-380H117V-3H-117Z', 'teal', 6) +
    field(-226, 230) +
    field(-52, 72) +
    k.solid(k.pill(-101, -104, 17, 54, 8), 'brass', 3) +
    k.oval(-101, -90, 3.4, 5.4, '#5d2d18') +
    k.at(3, 5, k.line('M-101-118H-72', '#24484f', 11, 0.3)) +
    k.solid(k.pill(-85, -118, 42, 12, 6), 'brass', 3) +
    k.solid(k.disc(-101, -118, 9), 'brass', 3)
  );
}

// ---- prośba: a kitten, a fish, and two eyes that grow ----

/** An eye that asks for something. It shines more than any other one, and its lights tremble with `t`. */
function pleadingEye(k, t, x, y, r, side) {
  const glint = 0.05 * k.swing(t, 12, 0.1 * side);
  const lid = k.d`M${x - 0.9 * r} ${y - 0.56 * r}C${x - 0.6 * r} ${y - 1.27 * r} ${x + 0.6 * r} ${y - 1.27 * r} ${x + 0.9 * r} ${y - 0.56 * r}`;
  return (
    k.oval(x, y, r, 1.06 * r, '#fffaf0') +
    k.oval(x, y - 0.02 * r, 0.86 * r, 0.98 * r, 'iris') +
    k.oval(x, y - 0.12 * r, 0.52 * r, 0.62 * r, '#22101c') +
    k.oval(x + 0.06 * r, y + 0.66 * r, 0.46 * r, 0.17 * r, '#eafff2', 0.6) +
    k.oval(x - 0.28 * r, y - (0.4 - glint) * r, (0.28 + glint) * r, (0.3 + glint) * r, '#ffffff') +
    k.oval(x + 0.32 * r, y + (0.22 + glint) * r, 0.14 * r, 0.15 * r, '#ffffff') +
    k.oval(x + 0.34 * r, y - 0.42 * r, 0.08 * r, 0.08 * r, '#ffffff', 0.9) +
    k.line(lid, brown, 3 + 0.07 * r)
  );
}

/**
 * A kitten around the middle of its face. `plea` 0…1 is how much it wants something: its eyes grow, its
 * ears sink. `folds` brings its paws together at `paws`, `joy` lets it laugh, `gape` 0…1 opens its mouth for
 * a whole fish, `full` 0…1 puffs its cheeks up, and `look` is where it looks.
 */
function kitten(k, t, { plea, folds, paws, joy, gape, full, look }) {
  const ear = (side) =>
    k.at(
      62 * side,
      -40,
      k.solid('M-32 12C-30-22-14-56 8-70C16-74 24-68 26-58C32-34 34-10 28 14Z', 'fur', [
        5 * side,
        4,
      ]) + k.path('M-15 8C-13-16-4-40 9-52C18-34 20-12 17 8Z', '#f9a3a8'),
      { sx: side, angle: side * (4 + 62 * plea) }
    );
  const r = 24 * (1 + 0.68 * plea);
  const apart = 41 + 8 * plea;
  const eyes = both((side) =>
    joy > 0.5
      ? eye(k, 41 * side, 0, 22, { joy: 1 })
      : pleadingEye(
          k,
          t,
          apart * side + 5 * look[0] * (1 - plea),
          2 + 5 * look[1] * (1 - plea),
          r,
          side
        )
  );
  const brow = (side) =>
    k.d`M${side * (58 + 7 * plea)} ${-36 - 15 * plea}Q${side * 46} ${-48 - 17 * plea} ${side * 28} ${-43 - 24 * plea}`;
  const quiver = 1.6 * plea * k.swing(t, 30);
  const wide = () =>
    k.oval(0, 40 + 13 * gape, 9 + 21 * gape, 23 * gape, throat) +
    k.oval(0, 42 + 26 * gape, 6 + 11 * gape, 8 * gape, blush);
  const mouth =
    gape > 0.05
      ? wide()
      : joy > 0.5
        ? k.path('M-20 45Q0 52 20 45Q18 67 0 67Q-18 67-20 45Z', throat) +
          k.path('M-11 58Q0 51 11 58Q8 65 0 65Q-8 65-11 58Z', blush)
        : k.line(
            k.d`M0 39V${44 - 2 * plea}M${-13 + 2 * plea} ${46 + 7 * plea + quiver}Q${-6} ${53 - 9 * plea} 0 ${45 - 1 * plea}Q6 ${53 - 9 * plea} ${13 - 2 * plea} ${46 + 7 * plea - quiver}`,
            brown,
            4.6
          );
  const stripes = 'M0-72V-47M-19-69L-15-50M19-69L15-50';
  const cheek = 'M88 24L104 26M86 38L101 46M-88 24L-104 26M-86 38L-101 46';
  const head =
    both(ear) +
    k.solid(
      'M0-76C54-76 94-46 97 2C98 20 104 26 110 32C100 36 96 40 88 48C70 70 38 78 0 78C-38 78-70 70-88 48C-96 40-100 36-110 32C-104 26-98 20-97 2C-94-46-54-76 0-76Z',
      'fur',
      9
    ) +
    k.line(stripes, '#6d7299', 7, 0.8) +
    k.path(
      'M0 14C20 14 44 26 44 46C44 66 22 77 0 77C-22 77-44 66-44 46C-44 26-20 14 0 14Z',
      '#fffaf6'
    ) +
    both(
      (side) =>
        (full > 0.02 ? k.solid(k.disc(66 * side, 40, 25 + 9 * full), 'fur', 4) : '') +
        k.oval(74 * side, 36, 13 + 3 * full, 9 + 2 * full, blush, 0.85)
    ) +
    eyes +
    k.line(brow(-1) + brow(1), brown, 6.5) +
    k.line(cheek, '#fffaf0', 3.6, 0.9) +
    k.solid('M-10 28C-8 23 8 23 10 28C9 34 3 39 0 39C-3 39-9 34-10 28Z', '#ff8a96', 2.5) +
    mouth;
  const foot = (side) =>
    k.solid(k.pill(35 * side, 166, 54, 26, 13), '#fffaf6', 4, '#a99cb8') +
    k.line(k.d`M${29 * side} 162v7M${41 * side} 162v7`, '#b9aec6', 3);
  // Two paws side by side, like a prayer. Without a plea they hang down.
  const paw = (side) => {
    const [x, y] = [k.lerp(36, 18, folds) * side + paws[0], paws[1] + 8 * (1 - folds)];
    return (
      limb(
        k,
        k.d`M${54 * side} 100Q${72 * side} ${paws[1] + 44} ${x + 13 * side} ${y + 21}`,
        '#b9bfd8',
        '#6d7299',
        29
      ) +
      k.at(
        x,
        y,
        k.solid(
          'M0-30C11-30 16-19 16-5C17 12 12 24 0 24C-12 24-17 12-16-5C-16-19-11-30 0-30Z',
          '#fffaf6',
          5,
          '#8f84a8'
        ) + k.line('M-5-22V-11M5-22V-11', '#b9aec6', 3),
        { angle: side * k.lerp(-30, -4, folds), scale: 1.32 }
      )
    );
  };
  return (
    k.at(
      -58,
      150,
      limb(
        k,
        k.d`M0 0C-60 14-86-22 ${-66 + 6 * k.swing(t, 2)} -54C${-58 + 8 * k.swing(t, 2)} -74-34-70-38-52`,
        'fur',
        '#6d7299',
        21
      )
    ) +
    k.solid(
      'M0 40C44 40 70 96 72 142C73 168 46 178 0 178C-46 178-73 168-72 142C-70 96-44 40 0 40Z',
      'fur',
      9
    ) +
    k.path(
      'M0 112C24 112 38 126 38 144C38 164 24 174 0 174C-24 174-38 164-38 144C-38 126-24 112 0 112Z',
      '#fffaf6'
    ) +
    both(foot) +
    head +
    both(paw)
  );
}

/** A fish that hangs by its tail at 0 0, 150 px long. It looks at whoever wants to have it. */
function dinner(k) {
  const body =
    'M0 18C24 34 40 62 38 92C36 122 20 142 -4 148C-26 140 -36 118 -36 92C-36 62 -20 34 0 18Z';
  return (
    k.solid(
      'M-3 30C-12 18-26 4-36-16C-38-26-26-28-17-21L0-10L17-21C26-28 38-26 36-16C26 4 12 18 3 30Z',
      'blue',
      4
    ) +
    k.solid('M30 48C48 54 56 70 54 90C46 88 40 92 34 100Z', 'blue', 4) +
    k.solid(body, 'sky', 8) +
    k.clip(
      body,
      k.path('M-60 100C-30 92 10 96 60 84V170H-60Z', '#6fb4ec') +
        k.path('M-40 40C-26 60-24 104-34 130L-60 120V40Z', '#eef9ff', 0.85)
    ) +
    k.line(
      'M-9 48q7 8 14 0M9 60q7 8 14 0M-17 66q7 8 14 0M-1 78q7 8 14 0M19 82q6 6 11 0',
      '#ffffff',
      3.4,
      0.8
    ) +
    k.line('M-30 100Q0 112 32 96', '#3f7fc0', 4, 0.7) +
    k.oval(-15, 117, 10, 10, '#fffaf0') +
    k.oval(-18, 116, 5, 5, brown) +
    k.line('M-24 134Q-15 131-8 137', brown, 3.6)
  );
}

// ---- szeptać: a mouse, and an ear that is as long as the mouse ----

/**
 * The head of a mouse that looks to the left, 150 px above its feet at 0 0. `joy` lets it laugh, `hush` 0…1
 * makes its mouth small and moves it.
 */
function mouseHead(k, { joy, hush }) {
  const ear = (x, y, r) =>
    k.solid(k.disc(x, y, r), 'mouse', 5) + k.oval(x - 1, y + 2, 0.66 * r, 0.7 * r, '#ffb3ad');
  const mouth =
    hush > 0
      ? k.oval(-30, -69, 3 + 1.6 * hush, 2.4 + 3 * hush, throat)
      : k.path('M-36-73Q-24-68-12-73Q-13-59-24-59Q-35-59-36-73Z', throat) +
        k.path('M-30-64Q-24-68-17-64Q-19-60-24-60Q-29-60-30-64Z', blush);
  return (
    ear(-31, -128, 23) +
    ear(38, -124, 26) +
    k.solid(
      'M2-134C32-134 47-114 46-95C44-72 24-60 0-60C-24-60-46-70-48-93C-49-114-28-134 2-134Z',
      'mouse',
      7
    ) +
    k.oval(-24, -76, 25, 15.5, '#fffafa') +
    k.oval(-51, -80, 7, 7, blush, 0.8) +
    k.oval(18, -80, 10, 7.5, blush, 0.8) +
    [-33, 1].map((x) => eye(k, x, -97, 10, { look: [-0.8, 0.2], joy })).join('') +
    k.oval(-30, -84, 7.5, 5.6, '#ff7f8a') +
    k.oval(-32, -86, 2.4, 1.5, '#ffffff', 0.8) +
    mouth
  );
}
const mouseBody = 'M0-74C28-74 38-46 36-28C34-2-34-2-36-28C-38-46-28-74 0-74Z';
const mouseFoot = (k, x) => k.solid(k.pill(x, -6, 32, 13, 6), '#ffc9bd', 3);
const mouseTail = (k, t) =>
  k.line(
    k.d`M22-14C52-4 66-22 ${62 + 3 * k.swing(t, 3)} ${-44}C${59 + 3 * k.swing(t, 3)} -60 74-64 78-54`,
    '#ffa9a4',
    6.5
  );
/** An arm of a mouse from the shoulder over the elbow to the paw. */
const mouseArm = (k, [sx, sy], [ex, ey], [x, y], [tone, deep]) =>
  limb(k, k.d`M${sx} ${sy}Q${ex} ${ey} ${x} ${y}`, tone, deep, 16) +
  k.solid(k.disc(x, y, 10.5), '#ffc9bd', 3);

// Which way the right ear of the dog goes at its root and at its tip, in degrees from the top: down to
// the floor, over the mouse, and up for joy.
const [hangs, lifted, joyful] = [
  [96, 190],
  [16, 128],
  [8, 84],
];
/** The curve of that ear. It is always equally long. */
function earWay([from, to]) {
  const [root, long] = [[62, -56], 186];
  const [a, b] = [from, to].map((v) => (v * Math.PI) / 180);
  const reach = [(Math.cos(a) - Math.cos(b)) / (b - a), (Math.sin(a) - Math.sin(b)) / (b - a)];
  const tip = root.map((v, i) => v + long * reach[i]);
  const third = long / 3;
  return [
    root,
    [root[0] + third * Math.sin(a), root[1] - third * Math.cos(a)],
    [tip[0] - third * Math.sin(b), tip[1] + third * Math.cos(b)],
    tip,
  ];
}
// Half its width: narrow at the root, wide towards the tip, and round at both ends.
const earWide = (u) => (24 + 17 * u) * Math.max(0, 1 - (2 * u - 1) ** 6) ** 0.5;

/** One long ear along a curve. `inside` 0…1 turns its pink side to us. */
function longEar(k, curve, inside, side = 1) {
  return (
    k.solid(ribbon(k, curve, earWide), 'ear', [6 * side, 6]) +
    (inside > 0.02
      ? k.at(
          0,
          0,
          k.path(
            ribbon(k, curve, (u) => 0.68 * earWide((u - 0.06) / 0.87), 0.06, 0.93),
            'petal'
          ),
          {
            opacity: inside,
          }
        )
      : '')
  );
}

/**
 * A basset that lies on the floor with its chin on its paws, around the middle of its forehead. `lid`
 * 0…1 is how far its lids hang, `joy` lets it laugh, `gape` opens its eyes, `blush` colours its cheeks.
 */
function basset(k, { lid, joy, gape, look, blush: hot, wag }) {
  const oneEye = (side) =>
    joy > 0.5
      ? eye(k, 35 * side, -20, 16, { joy: 1 })
      : k.at(
          0,
          2,
          k.path(
            k.d`M${side * 19} -14Q${side * 34} 6 ${side * 52} -10Q${side * 36} 16 ${side * 19} -14Z`,
            '#e88a7c'
          )
        ) +
        eye(k, 35 * side, -20, 16 + 3 * gape, {
          look,
          lid,
          slant: 0.45 * side,
          skin: '#c98149',
          wide: 1 + 0.12 * gape,
        });
  const brow = (side) =>
    k.d`M${side * 52} ${-42 - 9 * gape}Q${side * 38} ${-56 - 8 * gape} ${side * 20} ${-51 - 5 * gape}`;
  const jowl =
    'M0-2C24-4 38 12 60 26C86 42 90 72 64 82C40 90 14 84 0 66C-14 84-40 90-64 82C-90 72-86 42-60 26C-38 12-24-4 0-2Z';
  const grin =
    joy > 0.5
      ? k.path('M-40 52Q0 78 40 52Q34 100 0 100Q-34 100-40 52Z', throat) +
        k.path('M-18 80Q0 70 18 80Q16 98 0 98Q-16 98-18 80Z', blush)
      : '';
  return (
    // The long rest of the dog, up to its tail.
    k.at(
      -176,
      34,
      k.line('M0 0C-22-14-24-44-10-62', 'coat', 17) + k.line('M-13-52L-10-62', '#fff3e2', 15),
      {
        angle: wag,
      }
    ) +
    k.solid('M-10-30C-70-56-190-40-196 40C-200 84-190 104-160 104H0Z', 'coat', 9) +
    k.path('M-150 104C-150 76-60 70-10 80V104Z', '#fff3e2') +
    k.solid(
      'M-196 60C-190 26-124 26-122 66C-121 88-128 104-150 104H-176C-194 104-200 82-196 60Z',
      'coat',
      7
    ) +
    k.solid(k.pill(-154, 95, 66, 24, 12), '#fff3e2', 4, '#c9a98c') +
    both((side) => k.solid(k.pill(48 * side, 92, 84, 32, 16), '#fff3e2', 5, '#c9a98c')) +
    k.line(
      both((side) => k.d`M${side * 64} 86v12M${side * 78} 87v9`),
      '#d8bca0',
      3.4
    ) +
    k.solid(
      'M0-90C38-92 64-70 69-36C72-10 84 10 88 36C92 66 66 84 40 84H-40C-66 84-92 66-88 36C-84 10-72-10-69-36C-64-70-38-92 0-90Z',
      'coat',
      9
    ) +
    k.path('M0-90C-9-62-10-32-24 6H24C10-32 9-62 0-90Z', '#fff3e2') +
    k.line('M-44-70Q-30-80-16-74M44-70Q30-80 16-74', '#8a4a28', 4, 0.55) +
    both(oneEye) +
    k.line(brow(-1) + brow(1), brown, 6.4) +
    both((side) => k.oval(66 * side, 16, 15 + 3 * hot, 10 + 3 * hot, blush, 0.55 + 0.45 * hot)) +
    grin +
    k.solid(
      joy > 0.5 ? jowl.replaceAll(' 82', ' 66').replaceAll(' 72', ' 56') : jowl,
      '#fff3e2',
      7,
      '#c9a98c'
    ) +
    k.line('M0 28V48M0 48Q-14 66-40 62M0 48Q14 66 40 62', brown, 4.6) +
    k.line('M-44 38v.1M-34 48v.1M-52 50v.1M44 38v.1M34 48v.1M52 50v.1', '#c39a7c', 5) +
    k.solid('M-27 8C-24-8 24-8 27 8C26 22 12 32 0 32C-12 32-26 22-27 8Z', '#4a2a2e', 5) +
    k.oval(-9, 3, 9, 4, '#ffffff', 0.55)
  );
}

// ---- zasnąć: sheep that somebody counts ----

/** The outline of a woolly body around 0 0. `sag` 0…1 lets both of its ends hang down. */
function fleece(k, a, b, sag, count = 11) {
  const p = (i) => {
    const turn = 2 * Math.PI * ((i + 0.5) / count);
    const x = a * Math.sin(turn);
    return [x, -b * Math.cos(turn) + 34 * sag * (x / a) ** 2];
  };
  const lobes = range(count).map((i) => {
    const [[ax, ay], [bx, by]] = [p(i), p(i + 1)];
    const r = 0.6 * Math.hypot(bx - ax, by - ay);
    return k.d`A${r} ${r} 0 0 1 ${bx} ${by}`;
  });
  return k.d`M${p(0)[0]} ${p(0)[1]}${lobes.join('')}Z`;
}

/**
 * A sheep that goes to the right, around the middle of its body; its feet are 90 px lower. `front` and
 * `back` turn its legs, in degrees, near and far. `limp` 0…1 lets everything hang, `lid` lowers its
 * lids, `yawn` opens its mouth, `nod` lowers its head on to what is in front of it.
 */
function sheep(k, options) {
  const {
    front,
    back,
    limp = 0,
    lid = 0,
    yawn = 0,
    nod = 0,
    look = [0.6, 0.2],
    breath = 0,
  } = options;
  const leg = (x, y, turn, tone) =>
    k.at(x, y, k.line('M0 0V44', tone, 15) + k.line('M0 48V50', '#6b4350', 16), { angle: turn });
  const [near, far] = ['#dba287', '#b97e6d'];
  const ear = (side) =>
    k.at(
      26 * side,
      -12,
      k.solid('M-6-6C8-16 26-14 34-3C26 9 8 12-6 7Z', 'hidden', [3 * side, 4]) +
        k.path('M2-3C10-8 20-7 26-2C20 4 10 6 2 3Z', '#f2938a', 0.8),
      { sx: side, angle: side * (4 + 38 * Math.max(0.4 * lid, limp)) }
    );
  const head =
    both(ear) +
    k.solid(
      'M0-36C22-36 32-20 30 2C28 26 16 40 0 40C-16 40-28 26-30 2C-32-20-22-36 0-36Z',
      'hidden',
      6
    ) +
    both((side) => k.oval(20 * side, 15, 7, 5, blush, 0.85)) +
    both((side) =>
      eye(k, 12.5 * side, -3, 9, { look, lid, shut: lid > 0.92 ? 1 : 0, skin: '#f0bf9f' })
    ) +
    k.path('M-6 15Q0 12 6 15Q4 21 0 22Q-4 21-6 15Z', '#a45a56') +
    (yawn > 0.1
      ? k.oval(0, 28 + 2 * yawn, 6 + 3 * yawn, 2 + 7 * yawn, throat) +
        k.oval(0, 32 + 3 * yawn, 5, 3 * yawn, blush)
      : k.line('M-7 27Q0 32 7 27', brown, 3)) +
    k.at(0, -34, k.solid(fleece(k, 23, 12, 0, 7), 'wool', 4));
  return (
    leg(-40, 34 + 26 * limp, back[1], far) +
    leg(52, 32 + 30 * limp, front[1], far) +
    leg(-56, 32 + 30 * limp, back[0], near) +
    leg(38, 36 + 24 * limp, front[0], near) +
    k.solid(k.disc(-84, -8 + 32 * limp, 14), 'wool', 4) +
    k.at(
      0,
      0,
      k.solid(fleece(k, 80, 48, limp), 'wool', 10) +
        k.line(
          'M-44-14q10-12 20 0M-8-30q10-12 20 0M-20 10q10-12 20 0M20 2q10-12 20 0',
          '#c9c4e6',
          4.4,
          0.8
        ),
      { sx: 1 + 0.012 * breath, sy: 1 + 0.035 * breath }
    ) +
    k.at(78 + 12 * nod - 2 * limp, -30 + 86 * limp + 30 * nod, head, {
      angle: 30 * limp + 30 * nod,
    })
  );
}

/** A fence, with the middle of its foot at 0 0. */
function fence(k) {
  const post = (x) =>
    k.shadow(x, 2, 26) +
    k.solid(k.d`M${x - 12} 2V-138Q${x} -152 ${x + 12} -138V2Z`, 'wood', 6) +
    k.line(k.d`M${x - 6} -128V-96`, '#ffe3bd', 4, 0.5);
  const rail = (y) =>
    k.solid(k.pill(0, y, 292, 22, 9), 'wood', 6) +
    k.line(k.d`M-134 ${y - 5}H-70`, '#ffe3bd', 4, 0.5) +
    k.line(k.d`M-88 ${y + 1}v.1M88 ${y + 1}v.1`, '#6b3a22', 7);
  return rail(-62) + post(-88) + post(88) + rail(-112);
}

// ---- kapcie: what an elephant needs who has neighbours ----

/**
 * A slipper with the face of a rabbit, the middle of its sole at 0 0, 170 px wide. It is alive as long as
 * nobody is in it. `flop` -1…1 swings its ears, `press` 0…1 squashes it, `mood` is 'glad', 'wide' or
 * 'tight', and `look` is where wide eyes look. Gives back what is behind the foot and what is in front of it.
 */
function slipper(k, { flop = 0, press = 0, mood = 'glad', look = [0, -0.8] }) {
  const ear = (side) =>
    k.at(
      25 * side,
      -82 + 6 * press,
      k.solid('M-14 6C-20-24-17-66 0-76C17-66 20-24 14 6Z', 'fluff', [4, 3]) +
        k.path('M-7 0C-10-22-9-50 0-60C9-50 10-22 7 0Z', '#ff8ea6'),
      { angle: 13 * side + 20 * flop + 14 * side * press }
    );
  const face = {
    glad: () => both((side) => eye(k, 25 * side, -44, 9, { joy: 1 })),
    wide: () => both((side) => eye(k, 25 * side, -46, 10, { look })),
    tight: () =>
      k.line(
        both((side) => k.d`M${32 * side} -53L${18 * side} -46L${32 * side} -39`),
        brown,
        4.6
      ),
  };
  const tufts = range(9).map((i) => {
    const u = i / 8 - 0.5;
    return k.solid(k.disc(122 * u, -88 + 13 * (1 - 4 * u * u), 13 - 9 * u * u), 'paper', 3);
  });
  const squash = { sx: 1 + 0.09 * press, sy: 1 - 0.16 * press };
  return [
    k.at(0, 0, k.oval(0, -88, 60, 17, '#e0708c') + k.oval(0, -85, 53, 13, '#8f3350'), squash),
    k.at(
      0,
      0,
      k.solid(k.pill(0, -7, 174, 17, 8), 'coral', 4) +
        k.solid(
          'M-82-40C-84-78-46-96 0-96C46-96 84-78 82-40C81-16 54-10 0-10C-54-10-81-16-82-40Z',
          'fluff',
          8
        ) +
        both(ear) +
        tufts.join('') +
        k.path(
          'M0-44C20-44 38-36 36-24C34-13 18-10 0-10C-18-10-34-13-36-24C-38-36-20-44 0-44Z',
          '#fff6f2'
        ) +
        both((side) => k.oval(51 * side, -28, 13 + 5 * press, 9 + 3 * press, '#ff7f8a', 0.75)) +
        face[mood]() +
        k.solid('M-8-39C-6-44 6-44 8-39C7-34 3-31 0-31C-3-31-7-34-8-39Z', '#ff6f8a', 2) +
        k.line('M0-31V-27M-12-26Q-6-20 0-27Q6-20 12-26', brown, 3.6) +
        k.path('M-6-22.5H-0.6V-14Q-3-12-6-14ZM0.6-22.5H6V-14Q3-12 0.6-14Z', '#ffffff'),
      squash
    ),
  ];
}

/** The leg of an elephant from the top of the stage to its sole at 0 0. */
function pillar(k, side) {
  const way =
    'M-54-420C-54-300-46-200-48-120C-49-80-60-40-58-16C-57-2-40 0 0 0C40 0 57-2 58-16C60-40 49-80 48-120C46-200 54-300 54-420Z';
  return (
    k.solid(way, 'hide', [10, 4]) +
    k.line(
      k.d`M${-40 * side} -150Q${-10 * side} -138 ${14 * side} -146M${-30 * side} -130Q${-8 * side} -122 ${8 * side} -127M${40 * side} -96Q${22 * side} -88 ${6 * side} -92`,
      '#6476ad',
      4,
      0.5
    ) +
    [-34, 0, 34]
      .map((x) =>
        k.solid(
          k.d`M${x - 13} -3C${x - 14} -20 ${x - 8} -26 ${x} -26C${x + 8} -26 ${x + 14} -20 ${x + 13} -3Z`,
          '#fff1dc',
          3
        )
      )
      .join('')
  );
}

// ---- puszczać: a radio, and who sits in it ----

/** A trumpet with its mouthpiece at 0 0. It points to the right. */
const trumpet = (k) =>
  k.line('M0 0H46', '#b8741f', 8) +
  k.line('M0-1H46', '#f8c54c', 5.4) +
  k.line('M14 3C14 18 40 18 40 3', '#d8962c', 4.4) +
  k.solid('M40-4C52-5 60-10 66-18V18C60 10 52 5 40 4Z', 'gold', 4) +
  k.line('M20-4V-10M28-4V-10M36-4V-10', '#d8962c', 4);

/** A drum with the middle of its foot at 0 0. */
const drum = (k) =>
  k.solid(k.pill(0, -21, 62, 42, 5), 'red', 5) +
  k.line('M-28-6L-14-36L0-6L14-36L28-6', '#ffe9a6', 3.4) +
  k.solid(k.pill(0, -4, 68, 9, 4), 'gold', 2) +
  k.oval(0, -41, 34, 9, 'gold') +
  k.oval(0, -42, 29, 6.6, '#fffaf0');

/** A bird of the band that looks to the left. Its beak, for what it holds there, comes back too. */
function player(k, x, y, h, { angle, ...looks }) {
  const [a, dx, dy] = [(angle * Math.PI) / 180, -0.57 * h, -0.63 * h];
  return {
    art: k.bird(x, y, h, { flip: true, angle, ...looks }),
    beak: [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)],
  };
}

/**
 * The band in the window of the radio. `plays` 0…1 wakes it up, `beat` goes through its bones, `hits`
 * -1…1 is which stick is up, `gasp` lets everybody jump.
 */
function band(k, { plays, beat, hits, gasp }) {
  const floor = -91;
  const blows = player(k, 55, floor - 9 * gasp, 72, {
    ...{ tone: 'blue', blink: 1 - plays, wing: 0.35 * plays },
    sy: k.lerp(0.9, 1 + 0.05 * beat, plays),
    angle: k.lerp(-15, 5 + 5 * beat, plays),
  });
  const drums = player(k, k.lerp(155, 147, plays), floor - 10 * gasp, 70, {
    ...{ tone: 'leaf', blink: 1 - plays, wing: 0.2 * plays },
    sy: k.lerp(0.96, 1 - 0.05 * beat, plays),
    angle: k.lerp(-33, -2 - 4 * beat, plays),
  });
  const stick = (side) => {
    const high = 11 + 11 * side * hits;
    return k.d`M${134 + 3 * side} ${floor - 25}L${100 + 10 * side} ${floor - 42 - high}`;
  };
  return (
    blows.art +
    k.at(...blows.beak, trumpet(k), {
      sx: -1,
      scale: 0.8,
      angle: k.lerp(-34, 34 + 9 * beat, plays),
    }) +
    k.at(94, floor + 4, drum(k), { sx: 0.92, sy: 0.92 - 0.05 * beat * plays }) +
    drums.art +
    (plays > 0.5 ? k.line(stick(-1) + stick(1), '#a8683a', 5) : '')
  );
}

/**
 * A radio with the middle of its foot at 0 0, 372 px wide. `on` 0…1 is its light, `pressed` 0…1 is how
 * deep the key sits, `beat` 0…1 blows up the loudspeaker, `inside` is what one sees in its window.
 */
function radio(k, { on, pressed, beat, inside }) {
  const shell = k.pill(0, -104, 372, 200, 38);
  const pane = k.pill(66, -139, 206, 108, 18);
  const [sx, sy] = [-108, -104];
  const spokes = range(12).map((i) => {
    const a = (Math.PI * i) / 6;
    const [near, far] = [32 + 3 * beat, 49 + 3 * beat];
    return k.d`M${sx + near * Math.cos(a)} ${sy + near * Math.sin(a)}L${sx + far * Math.cos(a)} ${sy + far * Math.sin(a)}`;
  });
  const triangle = k.soft(
    [
      [-15, -20],
      [22, 0],
      [-15, 20],
    ],
    4
  );
  return (
    k.shadow(0, 2, 196) +
    k.line('M-104-200C-104-250 104-250 104-200', '#8c2a2c', 20) +
    k.line('M-105-202C-105-250 102-250 102-202', '#f58a6a', 9) +
    k.line('M150-200L172-262', 'steel', 6) +
    k.solid(k.disc(173, -266, 9), 'gold', 3) +
    k.solid(shell, 'coral', 11) +
    k.line('M-152-192H-52', '#ffe0cf', 7, 0.75) +
    k.solid(k.disc(sx, sy, 66), 'cream', 6) +
    k.inset(k.disc(sx, sy, 55), '#3b4272', 9) +
    k.line(spokes.join(''), '#626a9a', 5) +
    k.at(sx, sy, k.solid(k.disc(0, 0, 25), 'gold', 5) + k.oval(-7, -8, 7, 5, '#ffffff', 0.7), {
      scale: 1 + 0.16 * beat,
    }) +
    k.solid(k.pill(66, -139, 226, 128, 26), 'cream', 6) +
    k.inset(pane, 'stage', 8, k.at(0, 0, k.path(pane, 'lamps'), { opacity: on }) + inside) +
    k.path('M-24-188H-2L-34-90V-122Z', '#ffffff', 0.16) +
    // The one key that matters.
    k.path(k.pill(66, -37, 208, 60, 17), k.ink('coral')) +
    k.solid(k.pill(66, -44 + 9 * pressed, 198, 52, 14), on > 0.5 ? '#46cf74' : 'leaf', [
      4,
      12 - 8 * pressed,
    ]) +
    k.at(56, -48 + 10 * pressed, k.path(triangle, '#ffffff'))
  );
}

// ---- kołysanka: a stork, a cradle, and a baby that has a moustache ----

/** A bonnet for a baby with ears like these, for the kit's `wear`. */
const bonnet = (k) =>
  k.line('M-24 12C-33 22-29 34-9 42M17 11C26 18 23 32 0 42', '#ffb9c6', 3) +
  k.solid(
    'M-5 42C-13 36-19 37-19 43C-19 49-13 49-5 44C3 49 9 49 9 43C9 37 3 36-5 42Z',
    'pink',
    1.2
  ) +
  k.solid('M-20 6C-22-7-13-13-4-13C7-13 15-7 14 5Z', 'paper', [2, 1.6], '#c3a7b6') +
  k.solid(
    'M-26 9A5 5 0 0 1-22 1A5 5 0 0 1-15-1A5 5 0 0 1-7-2A5 5 0 0 1 1-1A5 5 0 0 1 9 0A5 5 0 0 1 17 2A5 5 0 0 1 20 9A5 5 0 0 1 13 10A5 5 0 0 1 5 8A5 5 0 0 1-4 7A5 5 0 0 1-13 9A5 5 0 0 1-20 12A5 5 0 0 1-26 9Z',
    'pink',
    1.4
  );

/** A dummy in a mouth at 0 0. */
const dummy = (k) =>
  k.line(k.disc(1, 9, 7), '#5b9fdb', 3.6) +
  k.solid('M-15-5C-10-13-4-7 0-7C4-7 10-13 15-5C19 4 10 9 0 6C-10 9-19 4-15-5Z', 'sky', 3) +
  k.solid(k.disc(0.5, 0, 4.6), 'blue', 1.6);

/** A cradle on its rockers, which touch the ground at 0 0. `baby` is whoever lies in it. */
function cradle(k, baby) {
  const side = 'M-104-104Q-52-92 0-92Q52-92 104-104L90-30Q88-22 78-22H-78Q-88-22-90-30Z';
  const knob = (x) =>
    k.solid(k.pill(x, -68, 18, 106, 7), 'wood', 4) + k.solid(k.disc(x, -126, 12), 'gold', 3);
  return (
    k.line('M-104-14Q0 24 104-14', '#7a4326', 17) +
    k.line('M-104-16Q0 20 104-16', '#c98449', 10) +
    k.path('M-100-104H100V-60H-100Z', '#7a4326') +
    k.clip('M-240-400H240V-70H-240Z', baby) +
    k.solid(
      'M-98-98C-88-120-50-114-34-106C-8-94 30-120 58-108C80-122 98-112 99-98L92-60H-92Z',
      'plum',
      6
    ) +
    k.solid(side, 'wood', 8) +
    k.line('M-84-88Q-30-80 14-80', '#ffe3bd', 5, 0.55) +
    k.at(-52, -52, k.heart(0, 0, 13, '#ffd9a0')) +
    k.at(0, -48, k.heart(0, 0, 13, '#ffd9a0')) +
    k.at(52, -52, k.heart(0, 0, 13, '#ffd9a0')) +
    knob(-104) +
    knob(104)
  );
}

const nightcap = 'M-9 2C-10-12-2-20 10-18C18-17 22-8 20 2C16-6 12-8 9-6L8 2Z';
/** A note that is tired itself: it wears a nightcap, and its eyes are shut. */
function sleepyNote(k, tone, cap) {
  return (
    k.note(0, 0, 32, tone) +
    k.line('M-15 18Q-12.5 21-10 18M-6 17Q-3.5 20-1 17', '#ffffff', 2.4) +
    k.at(
      2,
      -29,
      k.solid(nightcap, cap, 3) +
        k.clip(
          nightcap,
          k.line('M-12-6L8-3M-8-13L12-9M4-20L16-10M12-20L22-4', '#ffffff', 2.6, 0.5)
        ) +
        k.line('M-9 2H8', k.ink(cap), 4.4) +
        k.star(20, 5, 7)
    )
  );
}

// ---- zwrócić uwagę: a cow in the flower bed ----

/** The head of a tulip whose stem ends at 0 0. */
const bloom = (k, tone) =>
  k.solid(
    'M0 0C-15-1-21-12-19-25C-18-32-16-37-14-40C-9-37-6-33-4-29C-3-35-1-40 1-43C5-39 6-34 6-29C9-33 12-37 16-39C19-34 20-29 20-24C21-11 14-1 0 0Z',
    tone,
    4
  ) + k.line('M-11-29C-13-20-10-12-6-8', '#ffffff', 3.4, 0.55);

/**
 * A tulip whose foot is at 0 0, `h` px tall up to its head. `bitten` leaves only a stump of it, `grown` 0…1
 * lets it grow out of that again, `hangs` in degrees is how far its head has fallen over.
 */
function tulip(k, h, tone, { bitten = false, grown = 1, sway = 0, hangs = 0 } = {}) {
  const top = h * (bitten ? 0.66 : k.lerp(0.66, 1, grown));
  const lean = (5 * sway * top) / h;
  const leaf = (way) => k.solid(way, 'leaf', 3);
  return (
    k.line(k.d`M0 2Q${0.2 * lean} ${-0.5 * top} ${lean} ${-top}`, '#3f9561', 7) +
    k.line(
      k.d`M-1.5 2Q${0.2 * lean - 1.5} ${-0.5 * top} ${lean - 1.5} ${-top}`,
      '#7cc98a',
      2.4,
      0.8
    ) +
    leaf('M0 0C-6-14-22-26-26-46C-12-40 0-26 2-4Z') +
    leaf('M0 0C6-12 20-20 25-37C12-33 1-22-2-4Z') +
    (bitten
      ? k.line(k.d`M${lean - 6} ${-top + 1}l4 -5l4 4l4 -5`, '#3f9561', 4)
      : k.at(lean, -top + 3, bloom(k, tone), { angle: 4 * sway + hangs, scale: grown }))
  );
}

/**
 * The head of a cow around the middle between its eyes. `chew` -1…1 moves its jaw, `caught` 0…1 opens its
 * eyes and lifts its ears, `sorry` 0…1 lets them hang. `joy` lets it laugh, `shut` closes its eyes, and
 * `bite` is art at the right corner of its mouth.
 */
function cowHead(
  k,
  { look = [0, 0], chew = 0, caught = 0, sorry = 0, joy = 0, shut = 0, bite = '', open = 0 }
) {
  const skull =
    'M0-66C34-66 57-47 59-18C60 4 52 18 52 36C52 62 30 78 0 78C-30 78-52 62-52 36C-52 18-60 4-59-18C-57-47-34-66 0-66Z';
  const ear = (side) =>
    k.at(
      52 * side,
      -26,
      k.solid('M-4-9C14-27 44-26 58-7C50 13 20 18-4 10Z', side > 0 ? 'patch' : 'hide', [
        5 * side,
        4,
      ]) + k.path('M6-4C18-16 38-15 47-4C39 7 20 9 6 5Z', '#ffa9b4'),
      { sx: side, angle: side * (6 - 22 * caught + 34 * sorry) }
    );
  const horn = (side) =>
    k.at(
      33 * side,
      -54,
      k.solid('M-9 6C-20-8-19-28-6-42C-4-26 6-14 13-4C8 6-2 10-9 6Z', 'cream', 3, '#c79a6a') +
        k.path('M-6-42C-4-33 0-26 4-20C-3-20-11-24-15-28C-13-34-10-38-6-42Z', '#8a6a5a'),
      { sx: -side, angle: side * 8 }
    );
  const jaw = 7 * chew;
  return (
    horn(-1) +
    horn(1) +
    both(ear) +
    k.solid(skull, 'hide', 8) +
    k.clip(
      skull,
      k.solid(
        'M12-72C44-80 76-50 66-12C62 12 44 26 28 18C10 8 16-16 10-34C6-48 4-66 12-72Z',
        'patch',
        5
      )
    ) +
    k.solid(
      'M-19-64C-14-78-3-84 6-82C2-76 6-72 14-74C22-70 24-60 18-52C12-58 6-56 4-48C-3-52-8-50-10-44C-17-48-21-56-19-64Z',
      'patch',
      3
    ) +
    both((side) =>
      // On the dark patch a closed eye is a light line.
      eye(k, 28 * side, -8, 15, {
        look,
        joy,
        shut,
        wide: 1.02 + 0.2 * caught,
        ink: side > 0 ? '#ffe3e9' : brown,
      })
    ) +
    (joy > 0.5
      ? ''
      : k.line(
          both(
            (side) =>
              k.d`M${43 * side} ${-31 - 7 * caught + 2 * sorry}Q${30 * side} ${-40 - 9 * caught} ${18 * side} ${-35 - 6 * caught - 5 * sorry}`
          ),
          brown,
          5
        )) +
    k.solid(
      k.d`M0 24C30 17 61 32 61 56C61 ${80 + 2 * open} 33 ${91 + 5 * open} 0 ${91 + 5 * open}C-33 ${91 + 5 * open} -61 ${80 + 2 * open} -61 56C-61 32 -30 17 0 24Z`,
      'muzzle',
      7
    ) +
    both(
      (side) =>
        k.oval(23 * side, 45, 7, 9, '#c45f7c') + k.oval(23 * side - 1, 43, 4, 5.4, '#8f3a58')
    ) +
    both((side) => k.oval(49 * side, 22, 10, 7, blush, 0.5 + 0.5 * Math.max(sorry, joy))) +
    bite +
    k.line(
      k.d`M${-32 + jaw} 68Q${jaw} ${74 + 5 * joy + 5 * Math.abs(chew) - 11 * sorry} ${32 + jaw} 68`,
      brown,
      5.4
    )
  );
}

/** The cow behind the bed, around the middle between its eyes. `head` is drawn by cowHead. */
const cow = (k, head) =>
  k.solid(
    'M-84 40C-124 58-136 120-128 182H128C136 120 124 58 84 40C50 60-50 60-84 40Z',
    'hide',
    10
  ) +
  k.path('M60 60C100 64 128 100 128 150V182H70C44 150 36 90 60 60Z', 'patch') +
  k.path('M-128 150C-110 130-84 134-76 154C-70 170-76 182-80 182H-129Z', 'patch') +
  k.line('M-52 84Q0 112 52 84', 'teal', 15) +
  k.solid('M-15 100C-14 92 14 92 15 100L19 122Q20 127 14 127H-14Q-20 127-19 122Z', 'gold', 4) +
  k.oval(0, 129, 6, 5, '#a5661c') +
  head;

export const pictures = {
  // Everybody has asked for once what a unicorn has its horn for. The bird knows: it needs a front door.
  wiercić: {
    ms: 6400,
    still: 0.27,
    draw(t, k) {
      const paints =
        k.gradient('milk', ['#ffffff', '#f8effb', '#d8c6ea']) +
        k.gradient('shadowy', ['#e6d8f0', '#cbb6df', '#ab93c9']) +
        k.gradient('mane', ['#ffb3d4', '#f57fb6', '#cc5594']) +
        k.gradient('locks', ['#d9b8f7', '#b184e2', '#8658bd']) +
        k.gradient('horny', ['#fff0a8', '#f8c94f', '#dd9a2e'], 'x2="0" y2="1"') +
        k.gradient('plank', ['#ffe0a0', '#f6bf66', '#dc9440']) +
        k.gradient('inner', ['#6b3a1c', '#8a4d22', '#b56b30']);
      const [starts, through, out, enters, home, moves] = [0.06, 0.36, 0.41, 0.44, 0.535, 0.85];
      const [x, y, size] = [104, 322, 0.9];
      const [hx, hy] = [x + holeX, y + holeY];
      const bores = k.hold(t, starts, starts + 0.012, through, through + 0.015);
      const jitter = bores * k.swing(t, 88);
      const hole = k.ramp(t, starts, through - 0.03);
      // Where the tip of the horn is, from the middle of the hole to the right.
      const tip = track(k, t, [
        [0, 24],
        [0.035, 34],
        [starts, 2],
        [through, -26],
        [out, 36],
        [moves, 36],
        [0.98, 24],
      ]);
      const nod =
        3 * k.hold(t, out, out + 0.04, 0.88, 0.97) +
        4 * k.swing(t, 4) * k.hold(t, 0.6, 0.62, 0.78, 0.8);
      const steps = k.hold(t, moves, moves + 0.02, 0.96, 0.99) * k.swing(t, 38);

      const chips = range(22).map((i) => {
        const u = k.span(t, starts + 0.01 + 0.0125 * i, starts + 0.1 + 0.0125 * i);
        if (u <= 0 || u >= 1) return '';
        const way = [0.9, -0.6, 0.3, -1, 0.6, -0.2, 1.1, 0.1][i % 8];
        const s = 4.6 + ((i * 5) % 4);
        return k.at(
          hx + 78 * way * u + 6,
          hy - (66 + 16 * (i % 3)) * u + 190 * u * u,
          k.path(k.pill(0, 0, 2.2 * s, 1.5 * s, 3), i % 3 ? '#ffe9b8' : '#e8a048'),
          { angle: 300 * u * way }
        );
      });
      const heap = k.ramp(t, starts + 0.04, through) * (1 - k.ramp(t, moves - 0.05, moves));
      // Strokes that run around the hole, as fast as the horn turns.
      const whirl = range(3).map((i) => {
        const a = 2 * Math.PI * (7 * t + i / 3);
        const p = (v, r) => [hx + r * Math.sin(a + v), hy - 1.08 * r * Math.cos(a + v)];
        const r = 39;
        return k.line(
          k.d`M${p(0, r)[0]} ${p(0, r)[1]}A${r} ${1.08 * r} 0 0 1 ${p(1, r)[0]} ${p(1, r)[1]}`,
          '#fffbe6',
          5.5,
          0.9 * bores
        );
      });

      // The tenant: waits on its luggage, flies up, moves in, and says thank you.
      const flies = k.span(t, enters, home);
      const hop =
        12 * Math.abs(k.swing(t, 9)) * k.hold(t, 0.09, 0.1, 0.33, 0.34) +
        20 * k.beat(t, out - 0.02, out + 0.03);
      const waits =
        k.shadow(52, 322, 32) +
        k.at(52, 321, suitcase(k)) +
        k.bird(54, 294 - hop, 56, { tone: 'blue', wing: 0.7 * Math.min(1, hop / 12) });
      const [bx, by] = [
        k.lerp(54, hx - 4, k.ramp(flies, 0, 1)),
        k.lerp(294, hy + 24, flies) - 40 * Math.sin(Math.PI * flies),
      ];
      const flying =
        k.at(bx - 2, by + 26, suitcase(k), {
          scale: k.lerp(1, 0.7, flies),
          angle: 16 * k.swing(t, 14),
        }) +
        k.bird(bx, by, k.lerp(56, 52, flies), { tone: 'blue', wing: 0.5 + 0.5 * k.swing(t, 45) });
      const kiss = [0.63, 0.72].reduce((sum, at) => sum + k.beat(t, at - 0.03, at + 0.03), 0);
      const rim = k.d`M${holeX - 27} ${holeY - 60}H${holeX + 120}V${holeY + 8}H${holeX + 26}A27 30 0 0 1 ${holeX - 27} ${holeY}Z`;
      const guest =
        t < home
          ? ''
          : k.clip(
              rim,
              k.bird(
                holeX + 3 + 6 * kiss,
                holeY + 35 + 30 * (1 - k.pop(t, home, home + 0.05)),
                62,
                {
                  tone: 'blue',
                  blink: Math.max(kiss, k.beat(t, 0.8, 0.83)),
                  angle: 9 * kiss,
                }
              )
            );
      const hearts = [0.63, 0.72].map((at, i) => {
        const u = k.span(t, at, at + 0.13);
        return u > 0 && u < 1
          ? k.at(hx + 58 + 10 * i + 16 * u, hy - 30 - 66 * u, k.heart(0, 0, 13), {
              scale: k.pop(u, 0, 0.35),
              opacity: 1 - k.ramp(u, 0.7, 1),
              angle: 14 * k.swing(u, 1),
            })
          : '';
      });

      // The next box comes along, with the next one that is looking for a flat.
      const street = -500 * k.ramp(t, moves, 0.985);
      const plot = (at, art) => (at > -130 && at < 480 ? k.at(at, 0, art) : '');
      const beast = unicorn(k, t, {
        nod: nod + 0.5 * jitter,
        steps,
        effort: bores,
        joy: k.hold(t, 0.6, 0.62, 0.78, 0.8),
        push: k.hold(t, 0.035, starts, through, out),
        turn: 26 * k.span(t, starts - 0.02, through + 0.01),
        blink: k.beat(t, 0.015, 0.04) + k.beat(t, 0.47, 0.5) + k.beat(t, 0.88, 0.91),
      });
      return (
        k.backdrop('lilac') +
        paints +
        plot(street + 500, k.at(x, y, birdhouse(k, 0)) + waits) +
        plot(
          street,
          k.at(x, y, birdhouse(k, hole, guest)) +
            whirl.join('') +
            (heap > 0.02
              ? k.at(
                  hx + 12,
                  y,
                  k.path('M-32 2C-24-11-10-15 0-15C12-15 24-9 34 2Z', '#f3c274') +
                    k.path('M-16-6h.1M4-9h.1', '#ffe2a6'),
                  { scale: heap }
                )
              : '') +
            (t < enters ? waits : t < home ? flying : '')
        ) +
        k.shadow(hx + tip + 214, y + 2, 96) +
        k.at(hx + tip + 164 + 1.6 * jitter, y, beast, { scale: size }) +
        chips.join('') +
        hearts.join('')
      );
    },
  },

  // Of course he holds the door for a lady. She is a snail, but a gentleman does not look at the clock. A
  // spider has already moved in between him and the door.
  uprzejmy: {
    ms: 6500,
    still: 0.79,
    draw(t, k) {
      const paints =
        k.gradient('ape', ['#8d83b5', '#5f5388', '#40345f']) +
        k.gradient('hidey', ['#e6d2e0', '#c4a6c2', '#977799']) +
        k.gradient('slug', ['#ffe3c4', '#f8c298', '#e0986c']) +
        k.gradient('hall', ['#fffdf0', '#ffefb8', '#ffd583'], 'x2=".1" y2="1"');
      const [door, foot, size] = [[124, 322], [361, 325], 0.83];
      // A whole day goes by, and a night, and it is morning again.
      const [dusk, night] = [k.hold(t, 0.27, 0.36, 0.62, 0.7), k.hold(t, 0.36, 0.43, 0.55, 0.62)];
      const sky =
        night > 0
          ? k.backdrop('dusk', { to: 'night', by: night, ground: 300 })
          : k.backdrop('peach', { to: 'dusk', by: dusk, ground: 300 });
      const arc = (u) => [44 + 440 * u, 152 - 108 * Math.sin(Math.PI * u)];
      const day = k.after(t, 0.6) / 0.74;
      const moonlight = k.span(t, 0.33, 0.63);
      const lights =
        (day < 1 ? k.sun(...arc(day), 23, 2 * t) : '') +
        (moonlight > 0 && moonlight < 1 ? k.moon(...arc(moonlight), 23) : '');

      // The hat goes up when she comes round the corner, and comes down when she is in.
      const greet = k.ramp(t, 0.02, 0.08) * (1 - k.ramp(t, 0.9, 0.955));
      const bow = greet * (0.75 + 0.25 * k.swing(t, 3, 0.2));
      const x = track(k, t, [
        [0, -60],
        [0.1, 44],
        [0.45, 60],
        [0.78, 100],
        [0.9, 244],
      ]);
      const guest = k.at(
        x,
        k.lerp(338, 322, k.ramp(x, 72, 104)),
        snail(k, {
          stretch: k.swing(t, 14),
          joy: k.hold(t, 0.72, 0.73, 0.86, 0.87),
          blink: k.beat(t, 0.3, 0.33),
        }),
        { scale: 0.84 }
      );

      // While she is on her way, a spider moves in between the hat and the door.
      const web = k.ramp(t, 0.42, 0.58) * (1 - k.ramp(t, 0.895, 0.915));
      const threads = [0, 1, 2].map((i) => (v) => [
        k.lerp(250, 322, v),
        k.lerp(84 + 25 * i, 90 + 21 * i, v) + (6 + 4 * i) * Math.sin(Math.PI * v),
      ]);
      const lines =
        threads
          .map((way) =>
            range(9)
              .map((i) => k.d`${i ? 'L' : 'M'}${way(i / 8)[0]} ${way(i / 8)[1]}`)
              .join('')
          )
          .join('') +
        [0.22, 0.48, 0.74]
          .map(
            (v) =>
              k.d`M${threads[0](v)[0]} ${threads[0](v)[1]}L${threads[1](v - 0.03)[0]} ${threads[1](v - 0.03)[1]}L${threads[2](v)[0]} ${threads[2](v)[1]}`
          )
          .join('');
      const [sx, sy] = [273, 172 + 8 * k.swing(t, 3)];
      const legs = both(
        (side) =>
          k.d`M${sx} ${sy}l${side * 11} -7l${side * 4} 7M${sx} ${sy + 3}l${side * 12} 2l${side * 3} 7`
      );
      const cobweb = k.at(
        0,
        0,
        k.line(lines + k.d`M${sx} 142V${sy}`, '#ffffff', 2.4, 0.95) +
          k.line(legs, '#3b2440', 2.8) +
          k.solid(k.disc(sx, sy, 10), '#5a3a66', 2.5) +
          both(
            (side) =>
              k.oval(sx + 4 * side, sy - 1, 3.2, 3.6, '#fffaf0') +
              k.oval(sx + 4 * side, sy, 1.6, 2, brown)
          ),
        { opacity: web }
      );
      const [behind, leaf] = openDoor(k);
      const joy = k.hold(t, 0.045, 0.05, 0.19, 0.2) + k.hold(t, 0.69, 0.7, 0.89, 0.9);
      const tired = k.hold(t, 0.4, 0.47, 0.58, 0.63);
      return (
        sky +
        paints +
        lights +
        k.at(...door, behind) +
        k.clip('M-120-20H220V380H-120Z', guest) +
        k.at(...door, leaf) +
        cobweb +
        k.shadow(foot[0], foot[1] + 2, 90) +
        k.at(
          ...foot,
          gorilla(k, {
            door: [-139, -122],
            greet,
            bow,
            tired,
            joy: joy > 0.5 ? 1 : 0,
            blink:
              k.beat(t, 0.24, 0.27) +
              k.beat(t, 0.47, 0.52) +
              k.beat(t, 0.56, 0.6) +
              k.beat(t, 0.965, 0.99),
            look: [k.lerp(-0.2, -0.95, greet), 0.75 * greet],
          }),
          { scale: size }
        )
      );
    },
  },

  // Knock, knock, knock. Whoever it is for: the lion on the door hears it first. And when it sees the hand
  // come back, it knows what that means.
  pukać: {
    ms: 6400,
    still: 0.235,
    draw(t, k) {
      const paints =
        k.gradient('brass', ['#ffe69a', '#f3b843', '#cf8425']) +
        k.gradient('locks', ['#f3bd55', '#dd9833', '#b26a20']) +
        k.gradient('bronze', ['#d98f35', '#ad6622', '#7f4216']);
      const hits = [0.145, 0.225, 0.305, 0.67, 0.75, 0.83];
      const lift = hits.reduce(
        (sum, hit) =>
          sum + k.ramp(t, hit - 0.065, hit - 0.022) * (1 - k.span(t, hit - 0.022, hit) ** 2),
        0
      );
      const bang = hits.reduce((sum, hit) => sum + k.shake(t, hit, hit + 0.06, 3), 0);
      const hurt = hits.some((hit) => t >= hit && t < hit + 0.032) ? 1 : 0;
      const dizzy = (t > hits[2] && t < 0.44) || (t > hits[5] && t < 0.95) ? 1 : 0;
      // The first knock opens one eye, the second one both. Then it looks for the culprit, and finds him.
      const awake = [
        [0.26, 0],
        [0.44, 0],
        [0.46, 0.3],
        [0.5, 0.3],
        [0.525, 0],
        [0.84, 0],
        [0.85, 1],
      ];
      const near = track(k, t, [[0.168, 1], [0.188, 0.45], [0.245, 0.45], ...awake]);
      const far = track(k, t, [[0.245, 1], ...awake]);
      const bristles = track(k, t, [
        [0.225, 0],
        [0.245, 0.45],
        [0.305, 0.45],
        [0.32, 1],
        [0.51, 1],
        [0.55, 0.1],
        [0.665, 0.1],
        [0.68, 1],
        [0.93, 1],
        [0.985, 0],
      ]);
      const fear = k.hold(t, 0.51, 0.55, 0.82, 0.83);
      const look = [
        track(k, t, [
          [0.44, 0.2],
          [0.46, 1],
          [0.52, 1],
          [0.56, 0.4],
        ]),
        track(k, t, [
          [0.44, 0.8],
          [0.46, 0.5],
          [0.52, 0.7],
          [0.56, 1],
        ]),
      ];
      const comes = k.hold(t, 0.01, 0.085, 0.345, 0.415) + k.hold(t, 0.49, 0.555, 0.88, 0.945);
      const dazed = k.hold(t, 0.325, 0.345, 0.415, 0.435) + k.hold(t, 0.85, 0.87, 0.93, 0.95);
      const [cx, cy] = [226, 132];
      const breath = k.swing(t, 2);
      const grip = [cx + 210 * (1 - comes), cy + 34 + 2 * (40 - 27 * lift) - 2 + 190 * (1 - comes)];
      const stars = range(4).map((i) => {
        const a = 2 * Math.PI * (4 * t + i / 4);
        return k.at(
          cx + 88 * Math.sin(a),
          cy - 72 - 17 * Math.cos(a),
          k.star(0, 0, 13, '#fff0a8'),
          {
            scale: (1 - 0.3 * Math.cos(a)) * dazed,
            angle: 60 * Math.sin(a),
          }
        );
      });
      return (
        k.backdrop('dusk', { ground: 318 }) +
        paints +
        k.plant(44, 334, 98, { pot: 'cream', sway: 0.6 * k.swing(t, 1) + 1.6 * bang }) +
        k.at(cx + 1.6 * bang, 328, bigDoor(k)) +
        hits
          .map((hit) =>
            k.burst(cx, cy + 108, 88, k.span(t, hit - 0.006, hit + 0.075), {
              count: 13,
              tone: '#fff3cf',
              width: 9,
            })
          )
          .join('') +
        k.at(
          cx + 1.6 * bang,
          cy,
          k.at(3, 5, k.path(k.disc(0, 0, 90), '#24484f', 0.22)) +
            k.solid(k.disc(0, 113, 15), 'bronze', 4) +
            lion(k, t, {
              lid: [far, near],
              hurt,
              dizzy,
              bristles,
              fear,
              look,
            }) +
            k.at(0, 34 + 0.7 * breath, ring(k, lift)) +
            k.at(0, 0.7 * breath, muzzle(k)),
          { angle: 2 * bang }
        ) +
        stars.join('') +
        k.hand(...grip, 92, { pose: 'grab', whose: 'dzejson', angle: -42 })
      );
    },
  },

  // The more often one says no, the bigger its eyes get. And after the fish is before the fish.
  prośba: {
    ms: 6400,
    still: 0.45,
    draw(t, k) {
      const paints =
        k.gradient('fur', ['#dfe3f2', '#aab0cf', '#7f85ab']) +
        k.gradient('iris', ['#2a1226', '#2c6a6c', '#7fd6a8'], 'x2="0" y2="1"');
      const [asks, no, never, gives, eaten, gone, next] = [
        0.03, 0.155, 0.31, 0.545, 0.645, 0.715, 0.81,
      ];
      const [x, y] = [184, 320];
      // Up goes the fish, and up again. Then the paw cannot say no any more.
      const plea =
        (0.45 * k.pop(t, no + 0.005, no + 0.075) + 0.55 * k.pop(t, never + 0.005, never + 0.075)) *
        (1 - k.ramp(t, gives + 0.01, gives + 0.045));
      const folds = k.ramp(t, asks, asks + 0.06) * (1 - k.ramp(t, gives + 0.005, gives + 0.05));
      const begging = k.hold(t, asks + 0.05, asks + 0.08, gives - 0.04, gives);
      const begs = begging * k.swing(t, 14);
      const chews =
        k.hold(t, eaten + 0.02, eaten + 0.03, gone - 0.02, gone - 0.01) * k.swing(t, 26);
      const licks = k.hold(t, gone + 0.03, gone + 0.035, next - 0.02, next - 0.015);

      const softens = k.hold(t, never + 0.12, never + 0.16, gives - 0.03, gives);
      const height = track(k, t, [
        [0, 106],
        [no - 0.03, 106],
        [no, 66],
        [no + 0.08, 66],
        [never - 0.04, 92],
        [never, 56],
        [0.44, 56],
        [gives - 0.01, 80],
        [gives + 0.03, 60],
        [gives + 0.09, -90],
        [next, -190],
        [0.93, 118],
        [1, 106],
      ]);
      const swings =
        3 * k.swing(t, 3) +
        7 * k.shake(t, no, no + 0.11, 2) +
        8 * k.shake(t, never, never + 0.1, 2) +
        5 * k.shake(t, 0.91, 1, 1.5);

      const cat = kitten(k, t, {
        plea,
        folds,
        paws: [0, 116 + 4 * begs],
        joy: k.hold(t, gone - 0.06, gone - 0.05, next + 0.05, next + 0.06),
        gape: k.hold(t, gives + 0.025, gives + 0.055, eaten, eaten + 0.02),
        full: k.hold(t, eaten, eaten + 0.02, gone - 0.01, gone + 0.02) * (1 + 0.12 * chews),
        look: [0.9, -0.7],
      });
      const tongue =
        licks > 0.5
          ? k.at(
              12 * Math.sin(6 * Math.PI * k.span(t, gone + 0.035, next - 0.015)),
              57,
              k.solid('M-9-5H9V5A9 9 0 0 1-9 5Z', '#ff8f98', 2)
            )
          : '';

      // The fish flies in a bow over the kitten, and goes down head first.
      const fly = k.span(t, gives, eaten);
      const [rise, fall] = [k.ramp(fly, 0, 0.62), k.span(fly, 0.62, 1)];
      const lips = y - 170 + 50;
      const inside = fall > 0.1 ? lips : 380;
      const thrown =
        fly > 0 && fly < 1
          ? k.clip(
              k.d`M-20-300H500V${inside}H${x + 28}A28 21 0 0 1 ${x - 28} ${inside}H-20Z`,
              k.at(
                k.lerp(396, x, rise),
                fall > 0
                  ? k.lerp(-118, lips + 12, fall ** 1.7)
                  : k.lerp(80, -118, rise) - 20 * Math.sin(Math.PI * rise),
                dinner(k),
                {
                  angle: 18 * Math.sin(Math.PI * rise),
                  sx: k.lerp(1, 0.72, k.ramp(fly, 0.55, 0.72)),
                }
              )
            )
          : '';
      const heart = k.span(t, gone, next + 0.03);
      const [breath, swallow] = [k.swing(t, 3), k.beat(t, gone - 0.01, gone + 0.05)];
      return (
        k.backdrop('rose') +
        paints +
        k.shadow(x, 326, 98) +
        k.at(x, y, k.at(0, -170, cat + tongue), {
          sx: 1 + 0.05 * swallow - 0.01 * breath,
          sy: 1 - 0.05 * swallow + 0.01 * breath,
          angle: 2 * begging * plea * k.swing(t, 14),
        }) +
        (heart > 0 && heart < 1
          ? k.heart(
              312 + 8 * k.swing(heart, 1),
              138 - 50 * heart,
              27 * k.pop(heart, 0, 0.35) * (1 - k.ramp(heart, 0.75, 1))
            )
          : '') +
        (t < gives || t > next ? k.at(396, height, dinner(k), { angle: swings }) : '') +
        thrown +
        k.hand(396 + 1.6 * softens * k.swing(t, 40), Math.max(height, -80), 94, {
          pose: 'grab',
          whose: 'profesor',
          angle: 196 + swings,
        })
      );
    },
  },

  // Whatever it is, it is so nice that the ears fly up, and the mouse with them.
  szeptać: {
    ms: 6400,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('coat', ['#e3a266', '#c27a43', '#94522c']) +
        k.gradient('ear', ['#a55f3a', '#83472a', '#5f301f']) +
        k.gradient('petal', ['#ffc4b8', '#f59f98', '#dd7c7c']) +
        k.gradient('mouse', ['#d5daf3', '#a3acd6', '#767fb0']);
      const [flies, falls] = [0.585, 0.8];
      const lift = k.ramp(t, 0.05, 0.16);
      const fling = 0.6 * k.pop(t, flies, flies + 0.1) + 0.4 * k.ramp(t, flies, flies + 0.05);
      const down = k.ramp(t, falls, falls + 0.12);
      const flap =
        0.07 * k.hold(t, flies + 0.06, flies + 0.09, falls - 0.03, falls) * k.swing(t, 10);
      const mix = (a, b, u) => a.map((v, i) => k.lerp(v, b[i], u));
      const goes = (from) => earWay(mix(mix(from, joyful, fling - flap), hangs, down));
      const right = goes(mix(hangs, lifted, lift));
      const left = goes(hangs).map(([x, y]) => [-x, y]);
      const joy = k.hold(t, flies + 0.01, flies + 0.02, falls + 0.03, falls + 0.04);

      // The mouse holds on to the ear. When that flies up, the mouse goes too.
      const [cx, cy, size] = [204, 224, 0.92];
      const [mx, my] = [384, 268];
      const flown = Math.min(1, fling) * (1 - down);
      const grip = along(right, k.lerp(0.62, 0.9, flown)).at.map((v, i) => size * v + [cx, cy][i]);
      const feet = [
        k.lerp(mx, grip[0] + 34, flown),
        Math.min(my, k.lerp(my, grip[1] + 160, flown)),
      ];
      const whispers = k.hold(t, 0.18, 0.21, 0.54, 0.57);
      const says = whispers * (0.5 + 0.5 * k.swing(t, 26) * k.swing(t, 9));
      const held = [grip[0] - feet[0], grip[1] - feet[1] + 6];
      const sways =
        8 * k.hold(t, flies + 0.03, flies + 0.08, falls - 0.02, falls + 0.02) * k.swing(t, 8) -
        7 * whispers;
      const turned = ([x, y]) => {
        const a = (sways * Math.PI) / 180;
        return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
      };
      const shoulder = turned([24, -52]);
      // The other arm folds at the elbow.
      const elbow = turned([k.lerp(-14, -39, whispers), k.lerp(-52, -32, whispers)]);
      const cupped = turned([k.lerp(-34, -4, whispers), k.lerp(-44, -74, whispers) + 1.5 * says]);
      const bend = turned([k.lerp(-34, -20, whispers), k.lerp(-34, -42, whispers)]);
      const coat = ['#b3bce3', '#6f78a8'];
      const breath = range(3).map((i) => {
        const u = (9 * t + i / 3) % 1;
        return k.at(
          k.lerp(328, 286, u),
          k.lerp(194, 182, u),
          k.line('M6-9Q-3 0 6 9', '#ffffff', 5),
          {
            angle: 18,
            scale: 0.7 + 0.6 * u,
            opacity: whispers * k.hold(u, 0, 0.25, 0.7, 1),
          }
        );
      });
      return (
        k.backdrop('mint') +
        paints +
        k.shadow(194, 322, 184) +
        k.at(
          cx,
          cy,
          basset(k, {
            lid: k.lerp(0.42, 0.12, k.hold(t, 0.17, 0.22, 0.95, 1)),
            joy,
            gape: k.hold(t, 0.44, 0.5, 0.95, 1),
            look: [k.hold(t, 0.06, 0.12, 0.92, 1), 0.1],
            blush: k.hold(t, 0.46, 0.55, 0.85, 0.95),
            wag: 14 * joy * k.swing(t, 16),
          }) + longEar(k, left, k.ramp(fling, 0.3, 0.8) * (1 - k.ramp(down, 0.3, 0.8)), 1),
          { scale: size }
        ) +
        k.shadow(mx, 322, 56) +
        k.at(
          mx,
          322,
          k.solid('M-41 0Q-43 0-42-4L-34-48H34L42-4Q43 0 41 0Z', 'coral', 6) +
            k.solid(k.pill(0, -48, 82, 14, 5), 'coral', 4)
        ) +
        k.at(
          ...feet,
          mouseTail(k, t) +
            mouseFoot(k, -14) +
            mouseFoot(k, 18) +
            k.solid(mouseBody, 'mouse', 6) +
            mouseHead(k, { hush: whispers ? 0.2 + 0.8 * says : 0, joy }),
          { angle: sways }
        ) +
        k.at(cx, cy, longEar(k, right, k.ramp(lift, 0.3, 0.8) * (1 - k.ramp(down, 0.3, 0.8))), {
          scale: size,
        }) +
        breath.join('') +
        k.at(
          ...feet,
          mouseArm(
            k,
            shoulder,
            [k.lerp(20, 84, lift * (1 - down)), k.lerp(-40, -100, lift * (1 - down))],
            held,
            coat
          ) +
            limb(
              k,
              k.d`M${elbow[0]} ${elbow[1]}Q${bend[0]} ${bend[1]} ${cupped[0] - 1} ${cupped[1] + 11}`,
              ...coat,
              16
            ) +
            k.at(
              ...cupped,
              k.solid(
                'M-9 12C-11 0-11-9-9-14C-7-18-2-18-1-14C1-19 8-18 10-12C11-6 11 4 9 12C6 17-6 17-9 12Z',
                '#ffc9bd',
                3
              ) + k.line('M-0.5-12V-4', '#e79a90', 2.4),
              { angle: sways + k.lerp(-30, 14, whispers) }
            )
        )
      );
    },
  },

  // One, two, and the third one falls asleep in the middle of its jump. So does whoever comes next. And the
  // one after that goes past them, to the next fence.
  zasnąć: {
    ms: 6500,
    still: 0.615,
    draw(t, k) {
      const paints =
        k.gradient('wool', ['#ffffff', '#f3f0fc', '#c6c1e4']) +
        k.gradient('hidden', ['#ffe2cb', '#f0bf9f', '#cc8d76']);
      const [ground, middle, waits, takes] = [318, 288, 91, 0.25];
      // Where a sheep is on its way over the fence, u from 0 to 1.
      const way = (u) => {
        const air = k.span(u, 0.36, 0.72);
        // It goes over from running to flying and back.
        const flies = k.hold(air, 0, 0.2, 0.8, 1);
        const step = Math.sin(2 * Math.PI * 7 * u);
        const high = Math.max(134 * Math.sin(Math.PI * air), 6 * Math.abs(step) * (1 - flies));
        const pose = (runs, leaps) => runs.map((v, i) => k.lerp(v, leaps[i], flies));
        return {
          at: [k.lerp(-130, 640, u), ground - 90 - high],
          high,
          angle: flies * k.lerp(-16, 16, air),
          front: pose([30 * step, -30 * step], [k.lerp(-62, -10, air), k.lerp(-74, -24, air)]),
          back: pose([-30 * step, 30 * step], [k.lerp(20, 52, air), k.lerp(8, 40, air)]),
        };
      };
      const jumps = (start) => {
        const u = k.after(t, start) / takes;
        if (u <= 0 || u >= 1) return '';
        const { at, high, angle, front, back } = way(u);
        return (
          k.shadow(at[0], ground + 2, 70, 1 - high / 230) +
          k.at(...at, sheep(k, { front, back }), { angle })
        );
      };

      // The third one: its lids fall while it runs, and in the air it is gone.
      const [street, starts, top] = [440, 0.19, 0.54];
      const pan = -street * k.ramp(t, 0.83, 0.975);
      const drops = starts + top * takes;
      const u3 = Math.min(top, Math.max(0, (t - starts) / takes));
      const flown = way(u3);
      const falls = k.span(t, drops, drops + 0.035) ** 2;
      const bump = k.shake(t, drops + 0.035, drops + 0.15, 2);
      const limp = k.ramp(t, drops, drops + 0.05);
      const mix = (from, to) => from.map((v, i) => k.lerp(v, to[i], limp));
      const dangle = 5 * k.swing(t, 3) * limp + 16 * bump;
      const third =
        u3 > 0
          ? k.at(
              k.lerp(flown.at[0], middle, falls) + pan,
              k.lerp(flown.at[1], ground - 168, falls) + 9 * bump,
              sheep(k, {
                front: mix(flown.front, [dangle, -dangle]),
                back: mix(flown.back, [-dangle, dangle]),
                limp,
                lid: k.lerp(0.45, 1, k.ramp(t, drops - 0.03, drops)),
                yawn: k.beat(t, starts + 0.025, drops - 0.025),
                breath: k.swing(t, 4) * limp,
              }),
              { angle: k.lerp(flown.angle, 0, falls) }
            )
          : '';

      // The fourth one stops, wonders, and nods off as well.
      const comes = k.ramp(t, 0.375, 0.47);
      const steps = (comes > 0 && comes < 1 ? 1 : 0) * Math.sin(8 * Math.PI * comes);
      const nod = k.ramp(t, 0.625, 0.685);
      const lid = Math.max(
        k.beat(t, 0.525, 0.555),
        track(k, t, [
          [0.56, 0],
          [0.59, 0.5],
          [0.62, 0.45],
          [0.665, 1],
        ])
      );
      const fourth =
        comes > 0
          ? k.shadow(k.lerp(-130, waits + 4, comes) + pan, ground + 2, 74) +
            k.at(
              k.lerp(-130, waits, comes) + pan,
              ground - 90 - 6 * Math.abs(steps),
              sheep(k, {
                front: [26 * steps, -26 * steps],
                back: [-26 * steps, 26 * steps],
                lid,
                nod,
                look: [1, 0.1],
                yawn: k.beat(t, 0.565, 0.63),
                breath: k.swing(t, 4, 0.3) * nod,
              })
            )
          : '';
      // Whatever is far outside the stage is not drawn.
      const seen = (x, art) => (x > -150 && x < 630 ? art : '');
      const sleeps = (x, y, from, side) =>
        k.at(pan, 0, k.zzz(x, y, 2 * t, { size: 24, tone: '#a9c6ff', side }), {
          opacity: k.ramp(t, from, from + 0.05) * (1 - k.ramp(t, 0.85, 0.9)),
        });
      return (
        k.backdrop('night', { ground: 300 }) +
        paints +
        k.moon(432, 50, 27) +
        [0, street]
          .map((x) => seen(middle + pan + x, k.at(middle + pan + x, ground, fence(k))))
          .join('') +
        // The first one of a round sets out at the end of the round before, past those who sleep.
        (t < 0.5 ? jumps(0.91) : '') +
        jumps(0.06) +
        seen(middle + pan, third) +
        seen(waits + pan, fourth) +
        sleeps(402, 204, drops + 0.06, 1) +
        sleeps(168, 128, 0.705, -1) +
        (t > 0.5 ? jumps(0.91) : '')
      );
    },
  },

  // An elephant lives upstairs. Boom, boom. Two rabbits have seen enough and come hopping, and the little one
  // can go on sleeping.
  kapcie: {
    ms: 6500,
    still: 0.68,
    draw(t, k) {
      const paints =
        k.gradient('hide', ['#d6e1f6', '#a4b7de', '#7a8cc0']) +
        k.gradient('snout', ['#eef3fd', '#c6d3f0', '#93a5d6']) +
        k.gradient('fluff', ['#ffe3e6', '#ffb9c6', '#ee8fa8']);
      const floor = 318;
      const booms = [0.045, 0.11];
      const jolt = booms.reduce((sum, at) => sum + k.shake(t, at, at + 0.06, 2), 0);
      // For each foot: how high it is, when the slipper comes and goes, when the foot is in it, and when it
      // takes a very soft step.
      const foot = (side) => {
        const late = side < 0 ? 0 : 0.065;
        const [lands, leaves] = [0.255 + late, 0.885 + 0.4 * late];
        const strides = side < 0 ? [0.42, 0.64] : [0.53, 0.75];
        const lift = track(k, t, [
          [late, 0],
          [0.03 + late, 52],
          [booms[side < 0 ? 0 : 1], 0],
          [0.15 + late, 0],
          [0.19 + late, 92],
          [0.22 + late, 92],
          [lands, 0],
          ...strides.flatMap((at) => [
            [at, 0],
            [at + 0.035, 30],
            [at + 0.06, 30],
            [at + 0.095, 0],
          ]),
          [leaves - 0.05, 0],
          [leaves - 0.01, 92],
          [leaves + 0.045, 92],
          [leaves + 0.075, 0],
        ]);
        const worn = t >= lands - 0.012 && t < leaves - 0.047;
        const [comes, goes] = [
          k.span(t, 0.085 + late, 0.22 + late),
          k.span(t, leaves - 0.01, leaves + 0.08),
        ];
        // They wait at the edge of the stage, and jump with every stamp.
        const away = 138 * (1 - k.ramp(comes, 0, 1) + k.ramp(goes, 0, 1));
        const hops = comes < 1 ? comes : goes;
        const start = booms.reduce((sum, at) => sum + k.beat(t, at, at + 0.05), 0);
        const hop = 34 * Math.abs(Math.sin(3 * Math.PI * hops)) + 13 * start;
        const steps = strides.reduce(
          (sum, at) => sum + k.hold(t, at + 0.065, at + 0.095, at + 0.095, at + 0.14),
          0
        );
        const press =
          k.pop(t, lands - 0.01, lands + 0.02) * (1 - k.ramp(t, lands + 0.025, lands + 0.06)) +
          0.45 * steps;
        const [behind, before] = slipper(k, {
          press,
          flop:
            side *
            (0.5 * Math.sin(6 * Math.PI * hops) +
              0.5 * k.shake(t, lands, lands + 0.12, 2) +
              (worn ? 0.012 * lift : 0)),
          mood: press > 0.6 ? 'tight' : worn ? 'glad' : 'wide',
          look: away > 60 ? [-0.9 * side, 0.1] : [0, -0.8],
        });
        const x = 240 + 111 * side;
        const place = [x + side * away, floor - hop - (worn ? lift : 0)];
        const turn = { angle: worn ? 0.22 * side * lift : 0 };
        const sole = floor - lift - (t > lands - 0.03 && t < leaves - 0.03 ? 15 : 3);
        return (
          k.shadow(x, floor, 92, 1 - lift / 170) +
          k.shadow(place[0], floor, 88, 0.6 - hop / 90) +
          k.at(...place, behind, turn) +
          k.at(x, sole + 1.5 * jolt, pillar(k, side), { angle: worn ? 0.1 * side * lift : 0 }) +
          k.at(...place, before, turn)
        );
      };
      const dust = booms.map((at, i) => {
        const u = k.span(t, at, at + 0.1);
        const x = i ? 351 : 129;
        return (
          k.burst(x, floor - 14, 104, k.span(t, at - 0.012, at + 0.09), {
            ...{ count: 8, tone: 'coral', width: 12, from: -0.27, to: 0.27 },
          }) +
          k.puff(x - 80, floor - 6, 34, u) +
          k.puff(x + 80, floor - 6, 34, u)
        );
      });

      // The little one sleeps in the bend of the trunk. It wakes up with every stamp.
      const awake = k.ramp(t, booms[0], booms[0] + 0.01) * (1 - k.ramp(t, 0.34, 0.39));
      const cries = k.hold(t, booms[0], booms[0] + 0.02, 0.17, 0.23);
      const leaps = 26 * booms.reduce((sum, at) => sum + k.beat(t, at, at + 0.06), 0);
      const trunk = [
        [230, -60],
        [195, 268],
        [296, 290],
        [293, 170],
      ];
      const wide = (u) => 31 - 16 * u + (u > 0.97 ? -5 : 0);
      const creases = [0.24, 0.33, 0.42, 0.51, 0.86].map((u) => {
        const { at, side } = along(trunk, u);
        const [p, q] = [0.8, -0.5].map((v) => at.map((c, j) => c + v * wide(u) * side[j]));
        const c = along(trunk, u + 0.03).at;
        return k.d`M${p[0]} ${p[1]}Q${c[0]} ${c[1]} ${q[0]} ${q[1]}`;
      });
      // The hollow in which it sits.
      const nest = 'M219 184C229 197 254 202 268 191C276 184 281 179 285 172';
      const snout =
        k.solid(ribbon(k, trunk, wide) + nest + 'L300 200L270 232L230 212Z', 'snout', [7, 5]) +
        k.line(creases.join(''), '#7c8fc4', 3.6, 0.6);
      const rocks = { angle: 1.6 * k.swing(t, 3) + 2 * jolt };
      return (
        k.backdrop('butter') +
        paints +
        k.at(
          0,
          3 * jolt,
          k.path('M-20-20H500V0C440 44 330 60 240 60C150 60 40 44-20 0Z', '#7f91c6')
        ) +
        dust.join('') +
        foot(-1) +
        foot(1) +
        k.at(
          240,
          -40,
          k.at(
            -240,
            40 + 2 * jolt,
            snout +
              k.bird(253, 208 - leaps, 74, {
                ...{ tone: 'gold', blink: 1 - awake, open: cries * (0.6 + 0.4 * k.swing(t, 30)) },
                wing: 0.9 * cries,
              }) +
              k.clip(nest + 'V100H340V300H180V184Z', snout + k.line(nest, '#7c8fc4', 7, 0.6))
          ),
          rocks
        )
      );
    },
  },

  // Who sits in a radio all day and waits for somebody to press the key? Well, the band.
  puszczać: {
    ms: 6200,
    still: 0.34,
    draw(t, k) {
      const paints =
        k.gradient('stage', ['#2f3a6e', '#262f5e', '#1d234a']) +
        k.gradient('lamps', ['#fff6cf', '#ffdf86', '#ffb95c']);
      const [press, ends] = [0.125, 0.87];
      const on = k.ramp(t, press, press + 0.008) * (1 - k.ramp(t, ends, ends + 0.008));
      const plays = k.pop(t, press + 0.005, press + 0.05) * (1 - k.ramp(t, ends, ends + 0.035));
      const gasp = k.beat(t, press, press + 0.05);
      const runs = k.ramp(t, press + 0.045, press + 0.06) * (1 - k.ramp(t, ends - 0.015, ends));
      const beat = runs * Math.abs(k.swing(t, 9));

      // The paw comes, presses, listens for a moment and goes. In the end the key springs up by itself.
      const comes = k.ramp(t, 0.01, 0.1) * (1 - k.ramp(t, 0.46, 0.56));
      const pressed = k.ramp(t, press - 0.012, press) * (1 - k.ramp(t, ends - 0.004, ends + 0.004));
      const dips = k.hold(t, press - 0.03, press, 0.43, 0.46);
      const [x, foot] = [222, 322];
      const tip = [
        x + 116 + 150 * (1 - comes),
        foot - 34 + 8 * dips - 12 * (1 - dips) + 190 * (1 - comes),
      ];
      const hops = 7 * beat;
      // The notes come out of the loudspeaker and spread over the whole sky.
      const notes = [
        [0, 'navy', false, 48, 62],
        [0.2, 'plum', true, 214, 34],
        [0.4, 'coral', false, 118, 30],
        [0.6, 'blue', true, 330, 50],
        [0.8, 'wine', false, 28, 122],
      ].map(([shift, tone, double, toX, toY]) => {
        const u = (4 * t + shift) % 1;
        // One that the end would cut off does not set out.
        const born = t - u / 4;
        if (born < press + 0.01 || born > ends - 0.17) return '';
        const far = 1 - (1 - u) ** 1.6;
        return k.at(
          k.lerp(x - 108, toX, far),
          k.lerp(foot - 150, toY, far) - 26 * Math.sin(Math.PI * far),
          k.note(0, 0, 27, tone, double),
          {
            angle: 14 * k.swing(u, 1.5, shift),
            scale: 0.4 + 0.6 * k.pop(u, 0, 0.3),
            opacity: k.hold(u, 0.02, 0.12, 0.78, 1),
          }
        );
      });
      return (
        k.backdrop('sky') +
        paints +
        k.at(
          x,
          foot - hops,
          radio(k, {
            ...{ on, pressed, beat },
            inside: band(k, { plays, beat, hits: k.swing(t, 9), gasp }),
          }),
          { sx: 1 - 0.012 * beat, sy: 1 + 0.02 * beat, angle: 1.3 * runs * k.swing(t, 9) }
        ) +
        notes.join('') +
        k.hand(...tip, 100, { pose: 'point', whose: 'karolina', angle: -42 })
      );
    },
  },

  // The cat who hates every noise in the house has asked for a song himself. Only softly, please.
  kołysanka: {
    ms: 6500,
    still: 0.34,
    draw(t, k) {
      const on = k.ramp(t, 0.3, 0.52) * (1 - k.ramp(t, 0.93, 0.995));
      const cat = ['rudek', 'doze', t];
      const place = { x: 0, y: -34, height: 190, on, shadow: 0 };
      const { mouth, angle } = k.face(...cat, place);
      // He sucks hard while he is cross, and softly when he sleeps.
      const sucks = 1 + 0.07 * k.swing(t, 13) * (1 - on) + 0.05 * k.swing(t, 5) * on;
      const baby =
        // He sleeps without a sound: his three z belong to the word "zasnąć".
        k
          .actor(...cat, { ...place, wear: bonnet(k) })
          .replace(/<path d="M-14-14H14L-14 14H14"[^>]*>/g, '') +
        k.at(mouth.x, mouth.y, dummy(k), { angle: angle + 13, scale: sucks });
      // The song never stops: one note after the other, from her beak to the cradle.
      const tunes = range(9).map((i) => {
        const [tone, cap] = [
          ['gold', 'blue'],
          ['pink', 'teal'],
          ['sky', 'plum'],
        ][i % 3];
        const u = k.after(t, 0.03 + 0.11 * i) / 0.3;
        const v = 1 - u;
        if (u <= 0 || u >= 1) return '';
        return k.at(
          v * v * 246 + 2 * v * u * 290 + u * u * 404,
          v * v * 104 + 2 * v * u * 46 + u * u * 96 + 5 * k.swing(u, 2),
          sleepyNote(k, tone, cap),
          {
            angle: 13 * k.swing(u, 1.5),
            scale: 0.5 + 0.5 * k.ramp(u, 0, 0.2),
            opacity: k.hold(u, 0, 0.1, 0.8, 1),
          }
        );
      });
      const rests = k.after(t, 0.59) / 0.46;
      const sings = rests < 1 ? ['rest', rests] : ['signature', k.span(t, 0.05, 0.59)];
      // Then she looks at him.
      const look = k.hold(rests, 0, 0.12, 0.85, 1);
      return (
        k.backdrop('night', { to: 'lilac', by: 0.2 }) +
        k.moon(438, 46, 24) +
        k.shadow(348, 322, 105) +
        k.at(348, 322, cradle(k, baby), { angle: 5.5 * k.swing(t, 3), scale: 0.92 }) +
        k.actor('bociana', ...sings, {
          ...{ x: 104, y: 322, height: 246 },
          gaze: { x: 0.8 * look, y: 0.6 * look },
        }) +
        tunes.join('')
      );
    },
  },

  // Only one tulip more, and then somebody has to say a word: there is a sign, and it even has her picture on it.
  'zwrócić uwagę': {
    ms: 6500,
    still: 0.43,
    draw(t, k) {
      const paints =
        k.gradient('hide', ['#ffffff', '#f7f1f6', '#d5c6d8']) +
        k.gradient('patch', ['#6a6590', '#49436b', '#2f2a4d']) +
        k.gradient('muzzle', ['#ffd9dc', '#ffb0bb', '#e58598']) +
        k.gradient('soil', ['#a86a42', '#7d4a2f'], 'x2="0" y2="1"');
      const [first, second, comes, shows, returns, heals] = [0.075, 0.165, 0.24, 0.51, 0.7, 0.93];
      const [x, y, ground] = [206, 146, 326];

      // Down to one tulip, down to the next one, and in the end down to put it back.
      const dip =
        k.beat(t, first - 0.045, first + 0.045) +
        k.beat(t, second - 0.05, second + 0.05) +
        k.hold(t, returns - 0.05, returns - 0.005, returns + 0.01, returns + 0.05);
      const aside =
        k.beat(t, second - 0.055, second + 0.055) +
        k.hold(t, returns - 0.06, returns - 0.01, returns + 0.01, returns + 0.06);
      const chews =
        k.hold(t, first + 0.03, first + 0.04, 0.12, 0.13) +
        k.hold(t, second + 0.04, second + 0.05, 0.27, 0.285);
      const caught = k.hold(t, 0.285, 0.3, 0.54, 0.6);
      const sorry = k.hold(t, 0.56, 0.61, 0.73, 0.77);
      const look = [
        track(k, t, [
          [0.285, 0],
          [0.3, 1.3],
          [shows + 0.02, 1.3],
          [shows + 0.05, -1.3],
          [0.62, -1.3],
          [0.66, 0.3],
          [0.76, 0.3],
          [0.79, 1.2],
          [0.88, 1.2],
          [0.92, 0],
        ]),
        track(k, t, [
          [0, 0.8],
          [0.285, 0.8],
          [0.3, -0.2],
          [0.62, 0],
          [0.66, 0.9],
          [0.76, 0.9],
          [0.79, -0.1],
          [0.92, 0.1],
          [1, 0.8],
        ]),
      ];
      const held = t > second && t < returns;
      const head = cowHead(k, {
        look,
        caught,
        sorry,
        chew: chews * k.swing(t, 22),
        joy: chews > 0.5 || k.hold(t, 0.8, 0.81, 0.87, 0.88) > 0.5 ? 1 : 0,
        shut: k.beat(t, 0.03, 0.05) + k.beat(t, 0.4, 0.425) + k.beat(t, 0.625, 0.65),
        open: dip,
        bite: held
          ? k.at(
              32,
              69,
              k.line('M0 0Q18 8 40-10', '#3f9561', 7) +
                k.at(42, -12, bloom(k, 'red'), { angle: 46 }),
              {
                angle: 7 * chews * k.swing(t, 22, 0.2) + 40 * aside * (t > 0.5 ? 1 : 0),
              }
            )
          : '',
      });

      const bed = [
        [96, 'gold'],
        [150, 'orange'],
        [206, 'pink'],
        [262, 'red'],
        [316, 'gold'],
      ].map(([at, tone], i) => {
        const gone = i === 2 ? t > first && t < heals : i === 3 && held;
        const back = i === 3 && t >= returns;
        return k.at(
          at,
          ground,
          tulip(k, 72, tone, {
            bitten: gone,
            grown:
              i === 2 && t >= heals
                ? k.pop(t, heals, 0.985)
                : back
                  ? k.lerp(0.9, 1, k.ramp(t, heals, 0.98))
                  : 1,
            sway: k.swing(t, 2, 0.17 * i),
            // What has been put back does not hold very long.
            hangs: back ? k.lerp(-14, 74, k.pop(t, 0.775, 0.84)) * (1 - k.ramp(t, heals, 0.98)) : 0,
          })
        );
      });
      const petals = [
        [first, 206, 'pink'],
        [second, 262, 'red'],
      ].flatMap(([at, from, tone]) =>
        [-1, 0.2, 1].map((way, i) => {
          const u = k.span(t, at, at + 0.11 + 0.02 * i);
          return u > 0 && u < 1
            ? k.at(
                from + 52 * way * u,
                236 - 46 * Math.sin(2.2 * u) + 88 * u * u,
                k.path('M-7 0Q0-8 8-2Q3 6-7 0Z', tone),
                {
                  angle: 260 * u * (way || 1),
                  opacity: 1 - k.ramp(u, 0.75, 1),
                }
              )
            : '';
        })
      );

      // The finger says what it has to say, and shows what else there is.
      const here = k.ramp(t, comes, 0.3) * (1 - k.ramp(t, 0.86, 0.93));
      const points = k.hold(t, shows, shows + 0.05, 0.63, 0.68);
      const wags = k.hold(t, 0.315, 0.34, 0.48, shows) + 0.7 * k.hold(t, 0.77, 0.78, 0.83, 0.86);
      const turn = 14 * wags * k.swing(t, 15) - 68 * points - 3;
      const a = (turn * Math.PI) / 180;
      const [px, py] = [405, 262 + 275 * (1 - here)];
      const tip = [px + 142 * Math.sin(a), py - 142 * Math.cos(a)];
      const swish = (side) =>
        k.at(
          px + 2,
          py,
          k.line(
            k.d`M${side * 40} -166Q${side * 56} -152 ${side * 59} -128M${side * 28} -148Q${side * 37} -141 ${side * 40} -128`,
            '#ffffff',
            6.5
          ),
          { opacity: Math.min(1, wags) * (0.7 + 0.3 * side * k.swing(t, 15)) }
        );
      const sign =
        k.solid(k.pill(0, -60, 11, 124, 5), 'steel', 3) +
        k.solid(k.disc(0, -156, 42), 'red', 5) +
        k.path(k.disc(0, -156, 31.5), '#fffaf0') +
        k.at(0, -155, cowHead(k, {}), { scale: 0.3 }) +
        k.line('M-23-179L23-133', 'red', 9);
      return (
        k.backdrop('sky', { ground: 286 }) +
        paints +
        k.path('M-10 288Q240 264 490 288V370H-10Z', '#7cc796') +
        k.at(
          x,
          y,
          cow(
            k,
            k.at(
              24 * aside,
              24 * dip - 3 * caught * k.beat(t, 0.285, 0.33),
              k.at(0, 40, k.at(0, -40, head), { angle: 9 * aside })
            )
          )
        ) +
        k.path('M-10 318Q240 304 490 318V370H-10Z', 'soil') +
        k.at(62, 330, sign, { scale: 1 + 0.09 * k.beat(t, shows + 0.03, shows + 0.1) }) +
        bed.join('') +
        petals.join('') +
        swish(-1) +
        swish(1) +
        k.hand(...tip, 128, { pose: 'point', whose: 'rudek', angle: turn })
      );
    },
  },
};
