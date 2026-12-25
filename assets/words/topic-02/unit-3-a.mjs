/**
 * Unit 3, the first half: what the neighbours can hear, and how to ask for less of it. The creatures and
 * things that only live here come first, word by word. Below, each picture starts with its idea.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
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

/** A smooth way on through some points. */
const smooth = (k, points) =>
  points
    .slice(1)
    .map(([x, y], i) => {
      const [px, py] = points[i];
      const [ax, ay] = points[i - 1] ?? points[i];
      const [bx, by] = points[i + 2] ?? points[i + 1];
      return k.d`C${px + (x - ax) / 6} ${py + (y - ay) / 6} ${x - (bx - px) / 6} ${y - (by - py) / 6} ${x} ${y}`;
    })
    .join('');

/** A star with ragged points around 0 0: a crash. */
const crash = (k, r, tone, count = 13) => {
  const points = range(2 * count).map((i) => {
    const a = (Math.PI * i) / count;
    const far = i % 2 ? 0.6 : [1, 0.82, 1.08, 0.9][(i / 2) % 4];
    return [r * far * Math.sin(a), -r * far * Math.cos(a)];
  });
  return k.solid(k.soft(points, 3), tone, 5);
};

// ---- czy mógłby pan: a ladybird on its back and a gentleman ----

/** The head of the ladybird around 0 0. `joy` lets it laugh, `beg` lifts its brows. */
function ladyHead(k, { look, joy = 0, beg = 0 }) {
  return (
    k.line('M-16-36C-22-56-34-62-44-58M12-38C14-60 26-70 38-66', '#3b2440', 5.4) +
    k.oval(-45, -57, 6, 6, 'coral') +
    k.oval(39, -66, 6, 6, 'coral') +
    k.solid(
      'M0-44C28-44 44-26 44-1C44 26 26 43 0 43C-26 43-44 26-44-1C-44-26-28-44 0-44Z',
      'soot',
      6
    ) +
    k.solid(
      'M4-27C16-37 39-28 39-5C39 18 25 35 3 35C-18 35-32 19-32-4C-32-28-10-37 4-27Z',
      '#ffe3c4',
      4,
      '#d79a6c'
    ) +
    both((side) => k.oval(4 + 24 * side, 11, 8, 6, blush, 0.9)) +
    both((side) => eye(k, 4 + 14.5 * side, -4, 10.5, { look, joy })) +
    k.line(
      both(
        (side) =>
          k.d`M${4 + 24 * side} ${-19 + 3 * beg}Q${4 + 15 * side} ${-24 - beg} ${4 + 7 * side} ${-19 - 5 * beg}`
      ),
      brown,
      4
    ) +
    (joy > 0.5
      ? k.path('M-7 13Q4 17 15 13Q14 27 4 27Q-6 27-7 13Z', throat) +
        k.path('M-1 23Q4 19 9 23Q8 27 4 27Q0 27-1 23Z', blush)
      : k.line('M-5 17Q4 24 13 17', brown, 4))
  );
}

/** A leg of the ladybird with its shoe: from its body over the knee to the foot. */
const bugLeg = (k, [ax, ay], [bx, by], [cx, cy], turn) =>
  k.line(k.d`M${ax} ${ay}Q${bx} ${by} ${cx} ${cy}`, '#3b2440', 8.5) +
  k.at(cx, cy, k.solid('M-7-9Q0-11 7-9C7-3 17-4 19 2Q19 7 14 7H-5Q-9 7-9 3Z', 'gold', 3), {
    angle: turn,
  });

const dots = (k, all) => k.path(all.map((one) => k.disc(...one)).join(''), '#3b2440');
/** The shade of something that has turned: it stays at the bottom right. */
const turnedShade = (angle, deep) => {
  const a = (-angle * Math.PI) / 180;
  return [deep * (Math.cos(a) - Math.sin(a)), deep * (Math.sin(a) + Math.cos(a))];
};
const bugHand = (k) => k.solid(k.disc(0, 0, 8.4), '#ffe3c4', 2, '#d79a6c');

/**
 * The ladybird on its back, the middle of its shell on the ground at 0 0. `kick` 0…1 moves its legs,
 * `waves` 0…1 lifts a hand and waves with it, `turned` is by how many degrees it is drawn turned.
 */
function onItsBack(k, t, { kick, waves, look, turned = 0 }) {
  const way = 'M-107-90C-108-30-62 0 0 0C62 0 108-30 107-90C70-112-70-112-107-90Z';
  const leg = (x, back, i) => {
    const s = kick * k.swing(t, 11, 0.21 * i);
    const y = back ? -103 : -90;
    return bugLeg(k, [x, y], [x + 17 + 5 * s, y - 32], [x + 8 + 15 * s, y - 50], 166 + 22 * s);
  };
  const wag = waves * k.swing(t, 15);
  const [hx, hy] = [k.lerp(-14, 14, waves) + 16 * wag, k.lerp(-124, -172, waves) + 5 * wag * wag];
  const swish = (side) =>
    k.line(
      k.d`M${side * 25} -16Q${side * 33} -4 ${side * 30} 9M${side * 38} -20Q${side * 47} -4 ${side * 43} 13`,
      '#ffffff',
      5,
      waves * (0.65 + 0.35 * side * wag)
    );
  return (
    leg(8, true, 0) +
    leg(50, true, 2) +
    k.solid(way, 'lady', turnedShade(turned, 10)) +
    k.clip(
      way,
      dots(k, [
        [-66, -50, 14],
        [-18, -24, 15],
        [34, -30, 14],
        [80, -58, 13],
        [4, -66, 12],
        [-98, -78, 10],
        [58, -8, 11],
        [-52, -2, 11],
      ])
    ) +
    k.line('M-58-20C-34-8-18-5 0-4', '#ffb09c', 7, 0.75) +
    k.solid(
      'M-100-92C-96-108-50-114 0-114C50-114 96-108 100-92C96-78 50-70 0-70C-50-70-96-78-100-92Z',
      'soot',
      turnedShade(turned, 4)
    ) +
    k.line('M-34-109Q-18-92-32-74M4-112Q20-92 6-72M42-110Q56-93 44-75', '#8a6a8e', 3.6, 0.6) +
    leg(28, false, 1) +
    leg(70, false, 3) +
    k.at(-104, -114, ladyHead(k, { look, beg: 0.6 }), { angle: -9 }) +
    // One hand lies on its heart, the other one waves for somebody to come.
    k.line(k.d`M-48 -92Q${k.lerp(-40, -30, waves)} -130 ${hx} ${hy}`, '#3b2440', 8.5) +
    k.at(hx, hy, swish(-1) + swish(1)) +
    k.at(
      hx,
      hy,
      (waves > 0.1
        ? [-1, 0, 1]
            .map((i) =>
              k.at(5 * i, -4, k.solid(k.pill(0, -8, 6.4, 14, 3.2), '#ffe3c4', 1.4, '#d79a6c'), {
                angle: 22 * i,
                sy: waves,
              })
            )
            .join('') +
          k.at(-6, 1, k.solid(k.pill(0, -6, 6, 12, 3), '#ffe3c4', 1.4, '#d79a6c'), {
            angle: -76,
            sy: waves,
          })
        : '') + bugHand(k),
      { angle: 20 * wag }
    ) +
    k.line('M-46-84Q-34-70-56-66', '#3b2440', 8.5) +
    k.at(-58, -67, bugHand(k))
  );
}

/** The ladybird on its feet, which stand around 0 0. */
function onItsFeet(k, { look, joy, turned = 0 }) {
  const way = 'M-102-30C-106-88-60-124 0-124C60-124 106-88 102-30C66-14-66-14-102-30Z';
  const foot = (x) => bugLeg(k, [x, -26], [x + 9, -18], [x + 3, -8], 0);
  return (
    foot(-58) +
    foot(-8) +
    foot(44) +
    k.solid(way, 'lady', turnedShade(turned, 10)) +
    k.clip(
      way,
      dots(k, [
        [-70, -62, 14],
        [-26, -92, 14],
        [26, -84, 15],
        [-14, -44, 13],
        [72, -52, 13],
        [34, -36, 10],
        [-94, -28, 10],
        [4, -124, 10],
      ])
    ) +
    k.line('M-66-94C-50-108-34-114-14-116', '#ffb09c', 7, 0.8) +
    k.at(104, -62, ladyHead(k, { look, joy }), { angle: 3 })
  );
}

/**
 * A stag beetle in a tailcoat with its feet at 0 0, 286 px tall with its hat. `cane` in degrees swings
 * his cane to the left, `nod` 0…1 bends his head.
 */
function gentleman(k, { cane, look, blink = 0, nod = 0 }) {
  const horn = (side) =>
    k.solid(
      k.d`M${side * 24} -206C${side * 44} -206 ${side * 78} -212 ${side * 82} -242C${side * 86} -266 ${side * 72} -286 ${side * 50} -292C${side * 60} -278 ${side * 66} -264 ${side * 62} -254C${side * 56} -262 ${side * 48} -264 ${side * 40} -262C${side * 50} -252 ${side * 52} -240 ${side * 44} -232C${side * 36} -224 ${side * 22} -226 ${side * 16} -220Z`,
      'chestnut',
      5
    );
  const hand = [-62, -98];
  const stick =
    k.line('M0 98V-14C0-34-26-34-26-16', '#5b2f22', 9.5) +
    k.at(-1.5, -1.5, k.line('M0 97V-14C0-34-26-34-26-16', '#b8703f', 5.6)) +
    k.path(k.pill(0, 97, 11, 13, 4), 'gold');
  const hat =
    k.solid('M-27-4L-30-52Q-30-58-24-58H24Q30-58 30-52L27-4Z', 'navy', 7) +
    k.path('M-28-18H28L27-5H-27Z', 'coral') +
    k.solid(k.pill(0, -2, 82, 11, 5.5), 'navy', 3) +
    k.line('M-20-48V-26', '#8b93c4', 5, 0.7);
  return (
    k.shadow(0, 0, 62) +
    both(
      (side) =>
        k.line(k.d`M${side * 18} -30V-8`, '#3b2030', 13) +
        k.solid(
          k.d`M${side * 18 - 13} -13H${side * 18 + 7}C${side * 18 + 16} -12 ${side * 18 + 17} -2 ${side * 18 + 15} 1H${side * 18 - 13}Z`,
          'navy',
          3
        )
    ) +
    both((side) =>
      k.solid(
        k.d`M${side * 4} -120C${side * 40} -126 ${side * 62} -98 ${side * 60} -62C${side * 58} -34 ${side * 48} -12 ${side * 34} 2C${side * 24} -10 ${side * 12} -24 ${side * 4} -30Z`,
        'navy',
        7
      )
    ) +
    k.solid(
      'M0-152C42-152 56-118 53-78C50-42 32-24 0-24C-32-24-50-42-53-78C-56-118-42-152 0-152Z',
      'navy',
      9
    ) +
    k.path(
      'M0-150C20-146 27-116 25-78C23-48 14-32 0-28C-14-32-23-48-25-78C-27-116-20-146 0-150Z',
      '#fff6e6'
    ) +
    k.path(
      'M-25-86C-24-54-15-32 0-28C15-32 24-54 25-86C14-78 6-72 0-60C-6-72-14-78-25-86Z',
      'gold'
    ) +
    k.line('M0-52v.1M0-39v.1', '#8a4a1c', 5) +
    k.at(
      0,
      -150,
      k.at(
        0,
        150,
        both(horn) +
          k.solid(
            'M0-222C32-222 50-206 50-184C50-160 30-146 0-146C-30-146-50-160-50-184C-50-206-32-222 0-222Z',
            'chestnut',
            7
          ) +
          k.path(
            'M0-200C16-212 40-204 40-184C40-164 22-154 0-154C-22-154-40-164-40-184C-40-204-16-212 0-200Z',
            '#f3c595'
          ) +
          both((side) => k.oval(32 * side, -172, 8, 6, blush, 0.8)) +
          both((side) => eye(k, 17 * side, -188, 10.5, { look, shut: blink })) +
          k.line('M-29-202Q-18-209-8-204M10-206Q20-212 31-203', brown, 4.6) +
          k.line(k.disc(17, -188, 15), '#a9650f', 5) +
          k.line(k.disc(17, -188, 15), '#ffd766', 2.8) +
          k.line('M31-182C40-168 40-150 30-136', '#ffd766', 2.4) +
          k.solid(
            'M0-170C-8-178-24-178-30-168C-34-162-42-162-46-168C-46-156-34-150-22-153C-12-155-4-160 0-164C4-160 12-155 22-153C34-150 46-156 46-168C42-162 34-162 30-168C24-178 8-178 0-170Z',
            'paper',
            3
          ) +
          k.solid('M-6-176Q0-180 6-176Q5-168 0-167Q-5-168-6-176Z', '#8a4a2c', 2) +
          k.at(0, -214, hat)
      ),
      { angle: -7 * nod }
    ) +
    k.solid(
      'M0-146L-20-156Q-25-158-25-152V-136Q-25-130-20-133L0-142L20-133Q25-130 25-136V-152Q25-158 20-156Z',
      'coral',
      4
    ) +
    k.solid(k.pill(0, -145, 11, 13, 4), 'coral', 2) +
    // One hand is on the lapel, the other one on the cane.
    limb(k, 'M44-120Q68-96 36-86', '#434a78', '#24284a', 17) +
    k.solid(k.disc(36, -86, 9), 'paper', 3) +
    k.at(...hand, stick, { angle: cane }) +
    limb(k, k.d`M-42 -122Q-76 -112 ${hand[0]} ${hand[1]}`, '#434a78', '#24284a', 17) +
    k.solid(k.disc(hand[0], hand[1], 9.5), 'paper', 3)
  );
}

// ---- ściszyć: a lion and a remote control ----

/**
 * An oval of soft tufts around 0 0. `long` is how far they stand out, in parts of the oval, and `hang`
 * 0…1 lets them fall down.
 */
function tufts(k, { rx, ry, count, long, hang = 0, turn = 0 }) {
  const p = (u, far, low = 0) => {
    const a = 2 * Math.PI * (u + turn);
    return k.d`${rx * far * Math.sin(a) * (1 - 0.16 * low)} ${-ry * far * Math.cos(a) + 34 * low}`;
  };
  const tuft = (_, i) => {
    const [a, step] = [i / count, 1 / count];
    const own = long * [1, 0.78, 1.12, 0.86, 0.95][i % 5];
    const falls = hang * long;
    return (
      `C${p(a + 0.02 * step, 1 + 0.5 * own)} ${p(a + 0.3 * step, 1 + 0.9 * own, 0.6 * falls)} ${p(a + 0.62 * step, 1 + own, falls)}` +
      `Q${p(a + 0.72 * step, 1 + 0.4 * own, 0.3 * falls)} ${p(a + step, 1)}`
    );
  };
  return `M${p(0, 1)}${range(count).map(tuft).join('')}Z`;
}

/**
 * A lion that sits and looks at us, around the middle between its eyes, its feet at 0 172. `loud` 0…1
 * opens its mouth and blows up its mane, `puzzled` 0…1 opens its eyes, `peep` 0…1 lets a last sound out.
 */
function lion(k, t, { loud, puzzled, peep = 0, look = [0, 0], tremble = 0, blink = 0 }) {
  const jaw = 58 * loud + 7 * peep;
  const [w, h] = [k.lerp(9, 50, loud) + 4 * peep, k.lerp(5, 88, loud) + 8 * peep];
  const top = k.lerp(35, 27, loud);
  const mane = (rx, ry, count, long, tone, turn) =>
    k.at(
      0,
      8 + 16 * loud,
      k.solid(
        tufts(k, {
          rx,
          ry: ry + 12 * loud,
          count,
          long: long * (0.62 + 0.75 * loud),
          hang: 1 - loud,
          turn,
        }),
        tone,
        8
      )
    );
  const head = k.d`M0 -72C42 -74 72 -48 74 -13C76 14 70 ${34 + 0.3 * jaw} 56 ${54 + 0.75 * jaw}C42 ${70 + jaw} 20 ${74 + jaw} 0 ${74 + jaw}C-20 ${74 + jaw} -42 ${70 + jaw} -56 ${54 + 0.75 * jaw}C-70 ${34 + 0.3 * jaw} -76 14 -74 -13C-72 -48 -42 -74 0 -72Z`;
  const cave = k.d`M${-w} ${top}C${-0.6 * w} ${top - 7 * loud} ${0.6 * w} ${top - 7 * loud} ${w} ${top}C${1.18 * w} ${top + 0.6 * h} ${0.62 * w} ${top + h} 0 ${top + h}C${-0.62 * w} ${top + h} ${-1.18 * w} ${top + 0.6 * h} ${-w} ${top}Z`;
  const fang = (side, x, y, long) =>
    k.path(
      k.d`M${side * x - 7} ${y}Q${side * x} ${y - 3} ${side * x + 7} ${y}Q${side * x + 4} ${y + 0.7 * long} ${side * x} ${y + long}Q${side * x - 4} ${y + 0.7 * long} ${side * x - 7} ${y}Z`,
      '#fffdf4'
    );
  const ear = (side) =>
    k.at(
      side * 57,
      -62 + 6 * loud,
      k.solid(k.disc(0, 0, 23), 'lionfur', 5) + k.oval(0, 3, 12, 12, '#c9622a', 0.75),
      { angle: side * 14 * loud, sy: 1 - 0.2 * loud }
    );
  const squeeze = (side) =>
    k.line(k.d`M${side * 44} -20L${side * 22} -10L${side * 44} -2`, brown, 6);
  const brow = (side) =>
    puzzled > 0.5
      ? k.d`M${side * 50} ${-41}Q${side * 36} ${-54} ${side * 21} ${-47 + 5 * side}`
      : k.d`M${side * 52} ${-41}Q${side * 36} ${-42} ${side * 18} ${-29}`;
  const paw = (side) =>
    k.solid(
      k.d`M${side * 27 - 20} 96C${side * 27 - 22} 130 ${side * 27 - 22} 150 ${side * 30 - 25} 160C${side * 30 - 27} 170 ${side * 30 - 20} 173 ${side * 30} 173C${side * 30 + 20} 173 ${side * 30 + 27} 170 ${side * 30 + 25} 160C${side * 27 + 22} 150 ${side * 27 + 22} 130 ${side * 27 + 20} 96Z`,
      'lionfur',
      6
    ) + k.line(k.d`M${side * 30 - 8} 163v7M${side * 30 + 8} 163v7`, '#b9691f', 3, 0.7);
  return (
    k.line(k.d`M60 150C104 158 118 128 ${112 + 5 * k.swing(t, 3)} ${96}`, '#c97a26', 15) +
    k.line(k.d`M60 149C103 156 116 127 ${111 + 5 * k.swing(t, 3)} ${96}`, '#f0a83f', 10) +
    k.at(
      113 + 5 * k.swing(t, 3),
      90,
      k.solid('M-13 10C-24-10-12-34 4-42C14-30 24-8 12 10C6 16-8 16-13 10Z', '#b4531b', 4),
      { angle: 8 * k.swing(t, 3) }
    ) +
    both((side) =>
      k.solid(
        k.d`M${side * 20} 172C${side * 70} 176 ${side * 92} 156 ${side * 80} 128C${side * 70} 106 ${side * 40} 104 ${side * 20} 120Z`,
        'lionfur',
        6
      )
    ) +
    k.solid('M-50 50C-66 100-60 160-44 168H44C60 160 66 100 50 50Z', 'lionfur', 8) +
    k.path('M-26 60C-34 100-30 130 0 150C30 130 34 100 26 60Z', '#ffe9bd', 0.85) +
    both(paw) +
    k.at(
      tremble,
      0,
      mane(94, 88, 17, 0.44, 'manedark', 0.02) +
        mane(82, 78, 15, 0.38, 'mane', 0.05) +
        both(ear) +
        k.solid(head, 'lionfur', 9) +
        both((side) => k.oval(side * 52, 22, 12, 8.5, blush, 0.8)) +
        k.path(
          k.d`M0 ${44 + jaw}C16 ${44 + jaw} 34 ${54 + jaw} 30 ${66 + jaw}C20 ${74 + jaw} -20 ${74 + jaw} -30 ${66 + jaw}C-34 ${54 + jaw} -16 ${44 + jaw} 0 ${44 + jaw}Z`,
          '#ffe9bd',
          0.9
        ) +
        k.path(cave, throat) +
        (loud > 0.05
          ? k.clip(
              cave,
              k.path(
                k.d`M${-1.2 * w} ${top + 1.02 * h}C${-0.9 * w} ${top + 0.42 * h} ${-0.2 * w} ${top + 0.5 * h} 0 ${top + 0.66 * h}C${0.2 * w} ${top + 0.5 * h} ${0.9 * w} ${top + 0.42 * h} ${1.2 * w} ${top + 1.02 * h}V${top + 1.4 * h}H${-1.2 * w}Z`,
                '#ff7f78'
              ) +
                k.line(k.d`M0 ${top + 0.7 * h}V${top + h}`, '#d9584f', 4, 0.6) +
                k.line(k.d`M0 ${top - 8}V${top + 0.2 * h}`, '#d9584f', 7 * loud) +
                k.oval(0, top + 0.24 * h, 7.5 * loud, 9 * loud, '#ff7f78')
            ) +
            both((side) => fang(side, 0.7 * w, top - 1, 24 * loud)) +
            both((side) =>
              k.at(side * 0.44 * w, top + 0.98 * h, k.path('M-6 0Q-3-9 0-14Q3-9 6 0Z', '#fffdf4'), {
                scale: loud,
              })
            )
          : '') +
        both((side) =>
          k.solid(
            k.d`M0 ${8 - 4 * loud}C${side * 14} ${3 - 5 * loud} ${side * (43 + 8 * loud)} ${6 - 6 * loud} ${side * (44 + 9 * loud)} ${25 - 2 * loud}C${side * (44 + 8 * loud)} ${42 - 2 * loud} ${side * (14 + 6 * loud)} ${44 - 6 * loud} 0 ${31 - 4 * loud}Z`,
            '#fff3d6',
            3,
            '#e0a75a'
          )
        ) +
        k.line(
          both(
            (side) =>
              k.d`M${side * 25} ${19 - 4 * loud}v.1M${side * 34} ${25 - 4 * loud}v.1M${side * 21} ${28 - 4 * loud}v.1`
          ),
          '#c98a3e',
          4
        ) +
        k.at(
          0,
          -7 * loud,
          k.solid('M-19 0C-16-8 16-8 19 0C18 10 6 18 0 19C-6 18-18 10-19 0Z', '#7d3a22', 4) +
            k.oval(-7, 0, 5, 2.6, '#ffffff', 0.55)
        ) +
        (puzzled > 0.5
          ? both((side) => eye(k, side * 34, -18, 15.5, { look, wide: 1.12, shut: blink }))
          : both(squeeze)) +
        k.line(brow(-1) + brow(1), brown, 7)
    )
  );
}

/** A remote control around 0 0, 252 px long. `press` 0…1 pushes its minus down, `beam` lights its eye. */
function remote(k, { press, beam }) {
  const small = (x, y, tone) => k.solid(k.pill(x, y, 20, 13, 6), tone, 2);
  return (
    k.at(7, 9, k.path(k.pill(0, 0, 92, 252, 26), '#4a1533', 0.16)) +
    k.solid(k.pill(0, 0, 92, 252, 26), 'navy', 8) +
    k.line('M-37-88V-20', '#8d95c9', 5, 0.6) +
    k.path(k.pill(0, -122, 34, 12, 5), beam > 0.05 ? '#ff5a45' : '#8f2c32') +
    k.solid(k.disc(-20, -96, 10), 'red', 3) +
    k.solid(k.pill(2, -22, 58, 116, 27), '#565e8c', 4) +
    k.line('M-9-52H13M2-63V-41', '#fffdf4', 7) +
    k.path(k.pill(2, 9, 50, 46, 21), '#7780b0') +
    (press > 0.02 ? k.path(k.pill(2, 9, 50, 46, 21), 'gold', press) : '') +
    k.line('M-10 8H14', press > 0.5 ? '#7a3a10' : '#fffdf4', 9) +
    [58, 78, 98]
      .map((y) => small(-24, y, 'steel') + small(2, y, 'steel') + small(28, y, 'steel'))
      .join('')
  );
}

/** How loud it is, 0…8, as on the screen of a television, around 0 0 and 178 px wide. */
function volume(k, level) {
  const bars = range(8).map((i) => {
    const high = 12 + 4 * i;
    const on = k.span(level, i, i + 1);
    const way = k.pill(-26 + 14 * i, 18 - high / 2, 9.5, high, 4);
    return (
      k.path(way, '#8d95c9', 0.45) +
      (on > 0.01 ? k.path(way, i > 5 ? '#ff7a55' : i > 2 ? '#ffc94d' : '#8fe08a', on) : '')
    );
  });
  return (
    k.at(4, 6, k.path(k.pill(0, 0, 178, 62, 20), '#4a1533', 0.14)) +
    k.solid(k.pill(0, 0, 178, 62, 20), 'navy', 5) +
    k.path(
      'M-74-8H-65L-53-19Q-50-21-50-17V17Q-50 21-53 19L-65 8H-74Q-77 8-77 5V-5Q-77-8-74-8Z',
      '#fffdf4'
    ) +
    bars.join('')
  );
}

// ---- ciszej: a mother with a sleeping child, and cymbals ----

/** An ear of a kangaroo that grows from 0 0 upwards. */
const rooEar = (k, long, fur) =>
  k.solid(
    k.d`M-17 6C-24 ${-0.4 * long} -14 ${-0.86 * long} 2 ${-long}C17 ${-0.82 * long} 24 ${-0.36 * long} 17 6Z`,
    fur,
    4
  ) +
  k.path(
    k.d`M-9 2C-14 ${-0.36 * long} -8 ${-0.7 * long} 2 ${-0.82 * long}C11 ${-0.66 * long} 14 ${-0.3 * long} 9 2Z`,
    '#ffb7a8'
  );

/** The little one in the pouch, around the middle between its eyes. `awake` 0…1 opens its eyes. */
function joey(k, { awake, cry = 0, breath = 0 }) {
  const head =
    'M0-27C20-28 33-15 33 1C33 12 25 18 22 26C19 34 10 38 0 38C-10 38-19 34-22 26C-25 18-33 12-33 1C-33-15-20-28 0-27Z';
  return (
    both((side) =>
      k.at(side * 25, -16, rooEar(k, 42, 'roo'), {
        angle: side * k.lerp(104 + 4 * breath, 24, awake),
      })
    ) +
    k.solid(head, 'roo', 4) +
    k.path(
      'M0 10C12 9 21 17 20 27C18 35 9 37.5 0 37.5C-9 37.5-18 35-20 27C-21 17-12 9 0 10Z',
      '#fff0dc'
    ) +
    both((side) => k.oval(24 * side, 13, 6.5, 4.6, blush, 0.9)) +
    both((side) =>
      eye(k, 15.5 * side, 1, 8.4, { shut: 1 - awake, wide: 1 + 0.2 * awake, look: [0.6, -0.3] })
    ) +
    k.solid('M-7 13C-5 9 5 9 7 13C6 18 3 20 0 20C-3 20-6 18-7 13Z', '#f07a72', 2) +
    (cry > 0.3 ? k.oval(0, 28, 5, 5.5 * cry, throat) : k.line('M-5 27Q0 31 5 27', brown, 2.6))
  );
}

/**
 * A mother kangaroo with her feet at 0 0, 310 px tall with her ears. `hush` 0…1 lifts a finger to her
 * lips, `start` 0…1 lets her jump out of her skin, `look` is where she looks.
 */
function mother(k, t, { hush, start, look, child, blink = 0 }) {
  const breath = k.swing(t, 3);
  const head =
    'M0-56C38-58 65-34 65-2C65 20 47 33 41 50C36 67 20 75 0 75C-20 75-36 67-41 50C-47 33-65 20-65-2C-65-34-38-58 0-56Z';
  const hand = [k.lerp(46, 9, hush), k.lerp(-88, -116, hush)];
  // A fist, and its first finger, which grows out of it on the way to the lips.
  const tip = k.lerp(-6, -38, k.ramp(hush, 0.2, 0.8));
  const fist =
    (hush > 0.2
      ? k.solid(k.d`M-13 8V${tip}A9 9 0 0 1 5 ${tip}V8Z`, 'hands', 3.5) +
        k.path(k.pill(-4, tip - 2, 8.5, 9, 4), '#ffe3cb', 0.95)
      : '') +
    k.solid(k.pill(2, 8, 38, 33, 15), 'hands', 4) +
    k.solid(k.pill(12, 0, 13, 21, 6.5), 'hands', 2.5) +
    k.solid(k.pill(21, 4, 11, 18, 5.5), 'hands', 2.5) +
    k.solid(k.pill(-1, 9, 27, 13, 6.5), 'hands', 2.5);
  return (
    // The tail lies on the ground behind her.
    k.solid('M-20-52C-62-46-92-16-150-22C-166-24-168-8-152-4C-98 8-54 2-14-4Z', 'roo', [0, 7]) +
    both((side) =>
      k.solid(
        k.d`M${side * 26} -70C${side * 74} -84 ${side * 100} -48 ${side * 88} -18C${side * 80} -2 ${side * 44} -2 ${side * 26} -8Z`,
        'roo',
        6
      )
    ) +
    k.solid(
      'M0-162C36-162 52-132 62-94C74-46 64-4 30-3H-30C-64-4-74-46-62-94C-52-132-36-162 0-162Z',
      'roo',
      8
    ) +
    k.path(
      'M0-150C24-150 40-122 44-88C48-44 34-14 0-14C-34-14-48-44-44-88C-40-122-24-150 0-150Z',
      '#ffe6c6'
    ) +
    both(
      (side) =>
        k.solid(k.pill(52 * side, -9, 84, 22, 11), 'roo', 4) +
        k.line(k.d`M${side * 74} -14v8M${side * 85} -13v6`, '#8a4f2c', 3, 0.6)
    ) +
    k.at(-4, -74 + 1.5 * breath, child, { angle: -7 }) +
    // The pouch, in front of the child.
    k.solid('M-50-62C-32-44 30-44 50-62C62-30 40-10 0-10C-40-10-62-30-50-62Z', 'pouch', [4, 7]) +
    k.line('M-50-62C-32-44 30-44 50-62', '#fff3df', 6) +
    limb(k, 'M-42-136Q-80-112-50-74', 'roo', '#a35f38', 25) +
    k.at(
      -47,
      -66,
      k.solid(k.pill(0, 0, 34, 27, 13), 'hands', 3) + k.line('M-1 4v8M8 4v8', '#8a4f2c', 2.6, 0.6),
      { angle: 24 }
    ) +
    k.at(
      0,
      -204 - 7 * start,
      both((side) =>
        k.at(34 * side, -44, rooEar(k, 70, 'roo'), {
          angle: side * k.lerp(17 + 2 * breath, 2, start),
          sy: 1 + 0.06 * start,
        })
      ) +
        k.solid(head, 'roo', 8) +
        k.path(
          'M-13-50C-6-54 6-54 13-50C11-24 20 0 24 24C12 18-12 18-24 24C-20 0-11-24-13-50Z',
          '#a8623a',
          0.3
        ) +
        k.path(
          'M0 21C24 19 41 34 39 52C36 67 19 74 0 74C-19 74-36 67-39 52C-41 34-24 19 0 21Z',
          '#fff0dc'
        ) +
        both((side) => k.oval(47 * side, 24, 11, 8, blush, 0.9)) +
        both((side) =>
          eye(k, 31 * side, 0, 15.5, { look, wide: 1.02 + 0.24 * start, shut: blink })
        ) +
        (start < 0.4 && blink < 0.5
          ? k.line(
              both(
                (side) => k.d`M${45 * side} -8L${53 * side} -13M${46 * side} -1L${54 * side} -3`
              ),
              brown,
              3.4
            )
          : '') +
        k.line(
          both(
            (side) =>
              k.d`M${47 * side} ${-23 - 7 * start}Q${33 * side} ${-34 - 8 * start} ${19 * side} ${-29 - 7 * start}`
          ),
          brown,
          5.4
        ) +
        k.solid('M-16 26C-13 17 13 17 16 26C14 37 6 41 0 41C-6 41-14 37-16 26Z', '#f07a72', 3) +
        k.oval(-6, 25, 5, 2.6, '#ffffff', 0.7) +
        (start > 0.4
          ? k.oval(0, 57, 8, 10 * start, throat)
          : k.line('M-17 54Q0 64 17 54', brown, 4.6))
    ) +
    limb(
      k,
      k.d`M42 -138Q${k.lerp(84, 88, hush)} ${k.lerp(-112, -92, hush)} ${hand[0] + 4} ${hand[1] + 4}`,
      'roo',
      '#a35f38',
      25
    ) +
    k.at(hand[0], hand[1], fist)
  );
}

/**
 * One cymbal around 0 0, on the side `side` of whoever holds it. `turn` 0…1 shows its inner face, 0 is
 * its edge.
 */
function cymbal(k, side, turn) {
  const rx = 9 + 23 * turn;
  const ring = (u) =>
    k.d`M${-u * rx} 0A${u * rx} ${u * 41} 0 1 1 ${u * rx} 0A${u * rx} ${u * 41} 0 1 1 ${-u * rx} 0Z`;
  return (
    k.solid(k.d`M0 -17C${side * 22} -17 ${side * 22} 17 0 17Z`, 'red', 3) +
    k.at(3.5 * side, 1, k.path(ring(1), '#c07a1e')) +
    k.solid(ring(1), 'brassy', [4, 5]) +
    k.line(ring(0.74) + ring(0.5), '#c98a2a', 2.4, 0.55) +
    k.path(ring(0.2), '#b06d1c', 0.6 * turn + 0.2) +
    k.line(k.d`M${-0.7 * rx} -14Q${-0.62 * rx} -29 ${-0.2 * rx} -35`, '#ffffff', 5, 0.85)
  );
}

/**
 * A monkey with two cymbals, its feet at 0 0, 200 px tall with its hat. `wide` 0…1 is how far its arms
 * are apart. `soft` 0…1 is how careful it is: the cymbals only touch with their rims, and the tongue helps.
 */
function musician(k, t, { wide, soft, yell, gasp, look, sweat = 0, blink = 0 }) {
  const place = (side) => [
    side * k.lerp(k.lerp(9, 73, wide), k.lerp(19, 62, wide), soft),
    k.lerp(k.lerp(-60, -84, wide), k.lerp(-44, -50, wide), soft),
  ];
  const arm = (side) => {
    const [x, y] = place(side);
    return limb(
      k,
      k.d`M${side * 27} -68Q${side * k.lerp(66, 74, wide)} ${k.lerp(-34, -52, wide)} ${x + side * 13} ${y + 4}`,
      '#8c6466',
      '#4b3238',
      17
    );
  };
  const disc = (side) => {
    const [x, y] = place(side);
    return k.at(x, y, cymbal(k, side, k.lerp(0.75 * wide, 0.24 + 0.5 * wide, soft)), {
      angle: side * k.lerp(8 * wide, 17 + 5 * wide, soft),
      scale: 0.96,
    });
  };
  const tail = k.d`M20 -22C62 -14 ${72 + 4 * k.swing(t, 2)} -52 ${58 + 5 * k.swing(t, 2)} -78C${50 + 5 * k.swing(t, 2)} -96 74 -104 78 -88`;
  return (
    k.line(tail, '#4b3238', 11) +
    k.at(-1, -1, k.line(tail, '#8c6466', 7.5)) +
    k.line('M-15-22V-8M15-22V-8', '#4b3238', 17) +
    both((side) => k.solid(k.pill(20 * side, -6, 36, 14, 7), 'peachy', 3)) +
    k.solid(
      'M0-88C27-88 38-62 38-40C38-14 24-10 0-10C-24-10-38-14-38-40C-38-62-27-88 0-88Z',
      'red',
      6
    ) +
    k.line('M0-70V-14', '#ffd766', 4) +
    k.line('M-9-54v.1M9-54v.1M-9-38v.1M9-38v.1', '#ffd766', 6) +
    k.at(
      0,
      -122 - 5 * yell,
      both(
        (side) =>
          k.solid(k.disc(52 * side, 4, 18), 'monkey', 4) +
          k.path(k.disc(52 * side, 5, 10.5), '#f6b594')
      ) +
        k.solid(
          'M0-47C35-47 52-24 52 3C52 33 29 49 0 49C-29 49-52 33-52 3C-52-24-35-47 0-47Z',
          'monkey',
          7
        ) +
        k.solid(
          'M0-22C15-36 41-28 41-4C41 9 34 14 36 25C36 41 19 47 0 47C-19 47-36 41-36 25C-34 14-41 9-41-4C-41-28-15-36 0-22Z',
          'peachy',
          4
        ) +
        both((side) => k.oval(29 * side, 14, 8.5, 6, blush, 0.9)) +
        both((side) =>
          eye(k, 17 * side, -5, 11, {
            look,
            joy: yell > 0.4 ? 1 : 0,
            wide: 1.02 + 0.22 * gasp,
            shut: blink,
          })
        ) +
        k.line(
          both(
            (side) =>
              k.d`M${28 * side} ${-25 - 5 * gasp}Q${18 * side} ${-31 - 6 * gasp - 3 * soft} ${8 * side} ${-26 - 5 * gasp - 6 * soft}`
          ),
          brown,
          4.4
        ) +
        k.line('M-4 9v.1M4 9v.1', '#8a4a34', 4.4) +
        (yell > 0.1
          ? k.path(
              k.d`M-20 19Q0 15 20 19Q${19} ${22 + 22 * yell} 0 ${22 + 22 * yell}Q-19 ${22 + 22 * yell} -20 19Z`,
              throat
            ) +
            k.path('M-15 19Q0 16 15 19V23Q0 21-15 23Z', '#fffaf0') +
            k.oval(0, 19 + 21 * yell, 10, 5 * yell, blush)
          : gasp > 0.4
            ? k.oval(0, 27, 6.5, 8 * gasp, throat)
            : k.line('M-12 25Q0 30 12 24', brown, 4) +
              (soft > 0.5
                ? k.solid('M4 25Q10 25 15 22C20 28 19 37 12 38C5 38 3 31 4 25Z', '#ff7f8a', 2)
                : '')) +
        k.solid('M-23-40L-21-66Q0-72 21-66L23-40Q0-34-23-40Z', 'navy', 4) +
        k.line('M-23-41Q0-35 23-41', 'gold', 6) +
        k.solid(k.disc(0, -71, 6.5), 'gold', 2) +
        (sweat > 0.02
          ? k.at(
              46,
              -24 + 10 * sweat,
              k.path('M0-10C6-2 8 1 8 4A8 8 0 0 1-8 4C-8 1-6-2 0-10Z', '#7fc4f5'),
              { scale: 0.8, opacity: 1 - 0.6 * sweat }
            )
          : '')
    ) +
    both(arm) +
    both(disc)
  );
}

// ---- cisza nocna: a house that goes to bed ----

/**
 * A window of the house around x y, which is also one of its eyes. `lit` 0…1 puts the light on, `lid`
 * 0…1 lets the blind down, and a sleeping eye is on it. `guest` is art around 0 0 on the sill.
 */
function pane(k, x, y, { lit, lid, guest = '' }) {
  const way = k.pill(0, 0, 58, 62, 13);
  const edge = -40 + 74 * lid;
  return k.at(
    x,
    y,
    k.solid(k.pill(0, 0, 72, 76, 18), 'cream', 5, '#b07a9a') +
      k.path(way, '#2b2f5e') +
      (lit > 0.01 ? k.path(way, 'light', lit) : '') +
      k.clip(
        way,
        (guest && lid < 1 ? k.at(0, 33, guest) : '') +
          k.line('M0-34V34M-32-4H32', '#fff3d6', 4.6) +
          k.path(k.d`M-34 -42H34V${edge}H-34Z`, 'blind') +
          k.line(k.d`M-32 ${edge}H32`, '#8f4468', 6) +
          k.at(
            0,
            edge - 34,
            k.line('M-19-3Q0 17 19-3M-14 4L-20 13M0 8V19M14 4L20 13', '#6b2d55', 6)
          )
      )
  );
}

/** A nightcap that fits the roof of the house, its brim at 0 0. `flop` -1…1 swings its tail. */
function nightcap(k, flop) {
  const way = k.d`M-116 2C-112 -62 -58 -106 12 -104C82 -102 134 -62 ${152 + 4 * flop} ${22 + 5 * flop}C138 ${8 + 4 * flop} 118 -10 104 -14L112 2Z`;
  return (
    k.solid(way, 'teal', 11) +
    k.clip(
      way,
      k.line(
        'M-92 6C-90-50-46-92 0-112M-34 6C-30-46 6-84 58-112M26 6C32-34 60-62 104-92M88 4C92-18 108-36 146-46',
        '#eafff4',
        15,
        0.9
      )
    ) +
    k.line('M-122 2C-70-15 70-15 122 2', '#d8c3b8', 31) +
    k.at(-1.5, -3, k.line('M-122 2C-70-15 70-15 122 2', '#fffaf0', 25)) +
    k.solid(k.scallop(155 + 5 * flop, 34 + 6 * flop, 17, 9), 'paper', 5)
  );
}

/**
 * The house with its doorstep at 0 0 and its walls 200 px tall. `time` is what its clock says, `glow`
 * lights the clock up, `night` 0…1 darkens the wall, `door` 0…1 opens the door, and `caller` is art that
 * stands in it.
 */
function house(k, { time, glow, night, windows, door, caller }) {
  const wall =
    'M-112-6C-117-70-117-140-110-202H110C117-140 117-70 112-6Q111 0 102 0H-102Q-111 0-112-6Z';
  const arch = 'M-23 0V-30A23 23 0 0 1 23-30V0Z';
  const bricks = [
    [-86, -26],
    [-58, -12],
    [90, -34],
    [62, -20],
    [-97, -128],
    [98, -146],
    [96, -132],
  ].map(([x, y]) => k.pill(x, y, 25, 10, 4));
  return (
    k.shadow(4, 2, 142) +
    k.solid('M-122-194L-52-262Q-44-270-34-270H34Q44-270 52-262L122-194Z', '#7a4584', 8) +
    k.solid(wall, 'wall', 11) +
    k.path(bricks.join(''), '#ffffff', 0.16) +
    (night > 0.01 ? k.path(wall, '#2b2a6b', 0.16 * night) : '') +
    both((side) => k.oval(84 * side, -54, 15, 10, '#ff8f78', 0.7)) +
    k.solid(k.pill(0, -163, 152, 50, 16), 'navy', 5) +
    k.path(k.pill(0, -163, 140, 38, 11), '#1b1e40') +
    (glow > 0.02 ? k.oval(0, -163, 130, 56, 'clockglow', glow) : '') +
    k.write(time, 0, -163, 31, '#ffe07a', 21) +
    windows +
    k.solid('M-31 2V-32A31 31 0 0 1 31-32V2Z', 'cream', 4, '#b07a9a') +
    k.path(arch, 'light') +
    k.clip(
      arch,
      caller +
        k.path(k.d`M-24 -60H${24 - 36 * door}V4H-24Z`, '#9a4a70') +
        k.path(k.d`M${19 - 36 * door} -60H${24 - 36 * door}V4H${19 - 36 * door}Z`, '#6b2d55', 0.6) +
        k.line(k.d`M${12 - 34 * door} -22v.1`, 'gold', 7)
    ) +
    k.solid(k.pill(0, 2, 78, 10, 5), 'cream', 3, '#b07a9a')
  );
}

/** A round sign on a post, whose foot is at 0 0: no music here. */
const noMusic = (k) =>
  k.solid(k.pill(0, -36, 10, 78, 5), 'steel', 3) +
  k.solid(k.disc(0, -104, 40), 'red', 5) +
  k.path(k.disc(0, -104, 29.5), '#fffaf0') +
  k.note(1, -103, 17, 'navy', true) +
  k.line('M-21-125L21-83', 'red', 9.5);

// ---- słychać: two neighbours and the wall between them ----

/**
 * The head of a fennec around the middle between its eyes. Only its left ear is here: the other one lies on
 * the wall. `calm` closes the eyes in delight, `gape` opens them wide, `twitch` turns the ear.
 */
function fennecHead(k, { calm, gape = 0, look = [0, 0], twitch = 0, blink = 0, mouth = '' }) {
  const face =
    'M0-60C36-62 66-45 78-15C84 1 92 12 102 23C88 27 77 33 68 42C50 62 24 74 0 76C-24 74-50 62-68 42C-77 33-88 27-102 23C-92 12-84 1-78-15C-66-45-36-62 0-60Z';
  const mask =
    'M-110 26C-88 6-66 0-48 12C-32 24-20 4 0 4C20 4 32 24 48 12C66 0 88 6 110 26C88 60 40 90 0 90C-40 90-88 60-110 26Z';
  const brow = (side) =>
    k.d`M${side * 48} ${-31 - 7 * gape}Q${side * 35} ${-41 - 8 * gape} ${side * 22} ${-36 - 7 * gape}`;
  return (
    k.at(
      -45,
      -34,
      k.solid('M-37 12C-50-46-30-124 4-164C36-126 54-56 41 12Z', 'sand', [-7, 6]) +
        k.path('M-24 8C-34-42-18-104 4-136C26-104 38-48 28 8Z', 'earpink') +
        k.path(
          'M-26 14C-30-14-24-40-14-58C-14-36-8-22 0-12C2-28 10-42 20-50C20-28 26-8 28 14Z',
          '#fff6e2'
        ),
      { sx: -1, angle: -36 + twitch, sy: 0.94 }
    ) +
    k.solid(face, 'sand', 9) +
    k.clip(
      face,
      k.path(mask, '#fffaf0') +
        k.path('M-110 26C-60 70-20 66 0 66C30 66 70 60 110 20V90H-110Z', '#f3d9b0', 0.55)
    ) +
    k.line('M-9-50Q0-57 10-50M-6-40Q0-45 7-40', '#c8803a', 5, 0.55) +
    both((side) => k.oval(61 * side, 22, 12, 8.5, blush, 0.85)) +
    both((side) =>
      eye(k, 35 * side, -5, 15, { look, joy: calm, shut: blink, wide: 1 + 0.24 * gape })
    ) +
    k.line(brow(-1) + brow(1), brown, 5.4) +
    k.path('M-11 25C-11 18 11 18 11 25C11 32 4 36 0 36C-4 36-11 32-11 25Z', brown) +
    k.oval(-4, 23, 3.6, 2, '#ffffff', 0.7) +
    (mouth ||
      (gape > 0.5
        ? k.oval(0, 51, 8, 10 * gape, throat)
        : k.line('M0 35V42M-12 43Q-6 49 0 42Q6 49 12 43', brown, 4.4)))
  );
}

/** Its other ear, 160 px tall, as flat on the wall as an ear can be. The wall is to the right of 0. */
const flatEar = (k, press) =>
  k.at(
    0,
    0,
    k.solid('M-58 20C-72-40-54-116-12-158C-3-162 0-156 0-146V20Z', 'sand', [0, 6]) +
      k.path('M0-138C-22-104-30-44-26 16H0Z', 'earpink') +
      k.path('M-34 20C-36-4-30-24-22-36C-21-18-15-6-9 0C-7-12-4-20 0-26V20Z', '#fff6e2'),
    { sx: 1 - 0.1 * press }
  );

/** Its body: the fennec sits, its feet are at 0 0. */
const fennecBody = (k, sway) =>
  k.at(
    -38,
    -18,
    k.solid(
      'M8 10C-30 24-78 14-92-22C-104-54-84-88-52-96C-56-70-46-48-22-36C0-26 18-18 22-4Z',
      'sand',
      6
    ) + k.path('M-52-96C-84-88-104-54-92-22C-86-34-76-38-68-46C-62-58-56-76-52-96Z', '#8a5a34'),
    { angle: 5 * sway }
  ) +
  k.solid(
    'M0-100C34-100 58-62 60-28C62-6 44 2 0 2C-44 2-62-6-60-28C-58-62-34-100 0-100Z',
    'sand',
    8
  ) +
  k.path('M0-92C22-92 32-62 30-38C28-16 14-8 0-8C-14-8-28-16-30-38C-32-62-22-92 0-92Z', '#fffaf0') +
  both((side) => k.solid(k.pill(25 * side, -5, 38, 19, 9.5), 'sand', 4)) +
  both((side) => k.line(k.d`M${25 * side - 5} -3v4M${25 * side + 5} -3v4`, '#b9752f', 2.6, 0.7));

/** A toothbrush whose bristles are at 0 0; its handle goes down to the right. */
const toothbrush = (k, tone) =>
  k.at(
    0,
    0,
    k.solid(k.pill(52, 8, 118, 11, 5.5), tone, 3) +
      k.path(k.pill(3, 0, 27, 12, 3), '#ffffff') +
      k.path(k.pill(3, -3, 27, 6, 3), '#a9dcf5'),
    { angle: 38 }
  );
/** Foam around 0 0. `bubbles` 0…1 blows it up. */
const foam = (k, bubbles) =>
  k.path(
    [
      [-20, 3, 9],
      [-8, -6, 11],
      [7, -3, 12],
      [21, 4, 9],
      [2, 8, 11],
      [-12, 10, 8],
      [14, 12, 8],
    ]
      .map(([x, y, r]) => k.disc(x, y, r * (0.75 + 0.35 * bubbles)))
      .join(''),
    '#ffffff'
  ) + k.line('M-10-8Q-7-12-2-12M5-5Q8-9 13-8', '#bfe3f5', 2.6);

/**
 * A crocodile that brushes its teeth. It looks to the left and stands behind its basin, the hinge of its jaws
 * at 0 0. `open` in degrees opens them, `scrub` -1…1 is where the brush is.
 */
function crocodile(k, { open, scrub, look, joy, bubbles }) {
  const fangs = (from, count, step, up) =>
    range(count)
      .map((i) => {
        const x = from + step * i;
        const long = up * [15, 11, 17, 12][i % 4];
        return k.d`M${x - 7} 0Q${x} ${0.2 * long} ${x + 7} 0Q${x + 3} ${0.7 * long} ${x} ${long}Q${x - 3} ${0.7 * long} ${x - 7} 0Z`;
      })
      .join('');
  const upper =
    k.path(fangs(-112, 8, 14, 1), '#fffdf4') +
    k.solid(
      'M10 4H-108C-126 4-134-8-128-20C-122-32-104-30-92-27C-72-24-52-34-34-46C-14-58 14-52 26-34Z',
      'croc',
      6
    ) +
    k.oval(-117, -19, 4, 3, '#2b5b3a') +
    k.line('M-94-14H-40', '#2f7a4a', 3.4, 0.35);
  const lower =
    k.path(fangs(-104, 7, 14, -1), '#fffdf4') +
    k.solid('M14-4H-100C-116-4-122 8-110 16C-84 28-30 32 14 30Z', 'croc', 6) +
    k.path('M10 12C-30 20-80 16-112 10C-90 26-30 32 14 30Z', '#eef2b4', 0.9);
  return (
    // The back with its ridge, the belly, and a towel.
    k.solid('M-22 6C-30 60-34 110-30 176H76V-10C60-44 20-50 0-34Z', 'croc', 9) +
    k.path('M-20 30C-28 80-30 120-28 176H26C30 120 24 70 4 34Z', '#eef2b4') +
    k.line('M-25 66Q0 74 20 66M-28 96Q0 104 26 96M-29 126Q0 134 27 126', '#b9cf86', 3.4, 0.8) +
    k.solid('M-30 36C-6 54 40 52 78 24V52C44 78-6 80-34 62Z', 'red', 5) +
    k.line('M-14 47L-18 70M12 51L10 76M40 46L42 70', '#fff3dc', 7) +
    // The mouth: dark inside, with a tongue.
    k.path(
      k.d`M8 0L${-96 * Math.cos((open * Math.PI) / 180)} ${-96 * Math.sin((open * Math.PI) / 180)}L${-92 * Math.cos((open * Math.PI) / 180)} ${92 * Math.sin((open * Math.PI) / 180)}Z`,
      throat
    ) +
    k.at(0, 0, lower, { angle: -open }) +
    k.solid('M6 6C-14 6-52 14-66 6C-52-4-24-6 6-4Z', blush, 2) +
    k.at(
      0,
      0,
      k.solid(k.disc(-36, -48, 15), 'croc', 3) +
        upper +
        k.solid(k.disc(-10, -46, 20), 'croc', 4) +
        eye(k, -13, -47, 13.5, { look, joy, lid: 0.12, skin: '#62b35a' }) +
        k.oval(4, -14, 11, 8, blush, 0.8),
      { angle: open }
    ) +
    k.at(-62 + 26 * scrub, 0, toothbrush(k, 'coral')) +
    k.at(-62 + 26 * scrub, 2, foam(k, bubbles)) +
    // The arm with the brush.
    limb(k, k.d`M70 62Q${84 + 4 * scrub} 132 ${26 + 26 * scrub} 76`, '#7cc768', '#358050', 25) +
    k.solid(k.pill(18 + 26 * scrub, 67, 30, 28, 12), 'croc', 4)
  );
}

/** The basin, with the middle of its foot at 0 0. */
const basin = (k) =>
  k.solid(k.pill(0, -13, 26, 32, 6), 'paper', 4, '#8fb6c4') +
  k.solid('M-41-60H41C39-32 20-20 0-20C-20-20-39-32-41-60Z', 'paper', 6, '#8fb6c4');

// ---- przepraszam, że: a wall and the way through it ----

// The outline of Dzejson with his arms up, in hundredths of his height around the place between his feet.
const boar =
  '11 -108 15.5 -101 17 -92 20.5 -88 27 -86.5 32 -80 31.5 -75 36.5 -77.5 32.5 -64 27 -58.5 34 -57 37 -67 41 -73 46.5 -74 50.5 -70 51 -57 48.5 -48 43 -42 36 -39.5 30 -39.5 30 -25.5 27 -21 25.5 -14 24 -6.5 9.5 -6.5 8 -14 -7.5 -14 -9.5 -6.5 -24 -6.5 -25 -16 -28 -21 -34 -19.5 -42 -24 -42.5 -33 -37 -29.5 -32 -30 -32 -40 -39 -41 -47 -45 -52 -53 -53.5 -63 -52.5 -72.5 -47.5 -76 -42 -74 -39.5 -67 -38 -59.5 -31 -57.5 -28 -68 -31 -73 -37 -80.5 -37 -87.5 -33 -89.5 -26 -87 -31 -91 -26 -95.5 -20 -96.5 -26 -101 -17 -103 -10.5 -102 -13.5 -106.5 -4 -104 -1.5 -107 4 -101 6 -98.5 7.5 -104'
    .split(' ')
    .map(Number);
const outline = (k, h) =>
  k
    .soft(
      range(boar.length / 2).map((i) => [0.01 * h * boar[2 * i], 0.01 * h * boar[2 * i + 1]]),
      4
    )
    .replace(/-?\d+\.\d+/g, (v) => String(Math.round(Number(v))));

/** A brick or a piece of one, `w` wide, around 0 0. */
const brick = (k, w) =>
  k.path(k.pill(1.5, 2.5, w, 16, 3), '#8d3626') +
  k.path(k.pill(-1, -1, w - 2, 14, 3), 'brick') +
  k.line(k.d`M${-0.32 * w} -4H${0.05 * w}`, '#ffd2ba', 2.6, 0.8);

/** A bunch of flowers, 104 px tall, around the place where a hand of the boar holds it. */
function bunch(k, held) {
  const flower = ([x, y, r, tone, heart]) =>
    k.at(
      x,
      y,
      k.solid(k.scallop(0, 0, r, 8), tone, 0.16 * r) +
        k.solid(k.disc(0, 0, 0.4 * r), heart, 0.1 * r)
    );
  return (
    k.path(
      'M-8 0C-34-20-46-44-42-58C-26-56-12-40-4-10ZM8 0C34-20 46-44 43-60C27-57 12-40 4-10ZM-4-10C-16-46-14-74 0-86C14-74 16-46 4-10Z',
      'leaf'
    ) +
    [
      [-23, -50, 16, '#ffffff', 'gold'],
      [24, -52, 16, '#ffffff', 'gold'],
      [0, -67, 17, '#ffb3c6', 'gold'],
      [-11, -36, 15, 'gold', '#c8762a'],
      [13, -35, 15, '#c9a7f2', 'gold'],
    ]
      .map(flower)
      .join('') +
    k.solid('M-31-31Q-16-18 0-22Q16-18 31-31L9 26Q0 31-9 26Z', 'paper', 4) +
    k.line('M-13-15L-4 18M13-15L4 18', '#e2c9b0', 2.6, 0.8) +
    k.solid('M-11 3H11L9 11H-9Z', 'coral', 2) +
    (held
      ? k.solid(
          'M-20-8C-18-17-6-19 6-17C15-15 17-8 16 2C15 13 6 18-6 17C-18 16-22 4-20-8Z',
          '#7d4122',
          3,
          '#4f2611'
        ) +
        [-9, 0, 9].map((y) => k.solid(k.pill(6, y, 24, 9.6, 4.8), '#9a532c', 2, '#5e2d16')).join('')
      : '')
  );
}

/**
 * The hole in the wall, `h` high, around the place between its feet. `behind` is what one sees through it,
 * `rows` 0…10 are the rows of bricks that are back in their place.
 */
function hole(k, h, behind, rows) {
  const edge = (more) =>
    `<use href="#${k.id('boar')}" fill="none" stroke-linejoin="round" ${more}/>`;
  const cracks =
    'M-107-140L-126-150L-133-172M108-150L122-164L119-186M-38-222L-50-238L-44-256M82-96L104-92L116-104M-88-86L-108-74L-112-54M36-226L46-244M-56-196L-76-206';
  const top = -9 - 23 * rows;
  const joints = range(Math.ceil(rows))
    .map((i) => {
      const y = -9 - 23 * i;
      return (
        k.d`M-120 ${y}H120` +
        range(6)
          .map((j) => k.d`M${-112 + 44 * j + 22 * (i % 2)} ${y}V${Math.max(top, y - 23)}`)
          .join('')
      );
    })
    .join('');
  return (
    `<defs><path id="${k.id('boar')}" d="${outline(k, h)}"/></defs>` +
    k.line(cracks, '#2f7688', 4, 0.75) +
    edge('stroke="#eef8f4" stroke-width="21"') +
    edge('stroke="#c4583b" stroke-width="14"') +
    // The joints between the bricks run across the edge.
    edge('stroke="#f3b592" stroke-width="14" stroke-dasharray="2.6 14.6"') +
    `<clipPath id="${k.id('way')}"><use href="#${k.id('boar')}"/></clipPath><g clip-path="${k.url('way')}">` +
    k.path('M-130-250H130V10H-130Z', 'lightroom') +
    behind +
    k.at(3.7, 3.7, edge(`stroke="${k.ink('gold')}" stroke-opacity=".45" stroke-width="11"`)) +
    (rows > 0
      ? k.path(k.d`M-130 ${top}H130V10H-130Z`, '#cf6242') + k.line(joints, '#f3b592', 3)
      : '') +
    '</g>'
  );
}

// Where the pieces of the wall lie afterwards: x and y from the foot of the hole, how wide, how they lie.
const rubble = [
  [-106, 8, 28, -14],
  [-58, 20, 36, 7],
  [-4, 12, 24, 22],
  [52, 24, 36, -8],
  [96, 9, 28, 16],
];

// ---- hałas: the four from Bremen and the neighbour ----

/**
 * A mouth around 0 0 with half the width `w`. Closed it smiles, and `cry` 0…1 opens it until it is `deep`.
 * `teeth` is art around the middle of its upper edge.
 */
function maw(k, w, deep, cry, teeth = '') {
  if (cry < 0.06) return k.line(k.d`M${-0.62 * w} -1Q0 ${0.3 * w} ${0.62 * w} -1`, brown, 4);
  const down = 4 + (deep - 4) * cry;
  const way = k.d`M${-w} 0Q0 ${-0.16 * w} ${w} 0C${1.12 * w} ${0.66 * down} ${0.62 * w} ${down} 0 ${down}C${-0.62 * w} ${down} ${-1.12 * w} ${0.66 * down} ${-w} 0Z`;
  return (
    k.path(way, throat) + k.clip(way, k.oval(0, 1.02 * down, 0.66 * w, 0.4 * down, blush) + teeth)
  );
}

/** The donkey, its hooves at 0 0: it carries the others 134 px above the ground. */
function donkey(k, { cry, flap, look, blink = 0 }) {
  const jaw = 15 * cry;
  const ear = (side) =>
    k.at(
      32 * side,
      -118,
      k.solid('M-10 5C-19-20-16-52 0-76C16-52 19-20 10 5Z', 'donkey', 4) +
        k.path('M-4-3C-9-22-8-44 0-58C8-44 9-22 4-3Z', '#f0a9a4'),
      { angle: side * (66 - 14 * flap) }
    );
  const leg = (side) =>
    k.solid(k.pill(31 * side, -28, 30, 54, 13), 'donkey', 4) +
    k.solid(k.pill(31 * side, -8, 35, 18, 7), 'navy', 3);
  return (
    k.solid(
      'M0-112C44-112 66-92 64-62C62-34 38-24 0-24C-38-24-62-34-64-62C-66-92-44-112 0-112Z',
      'donkey',
      7
    ) +
    both(leg) +
    both(ear) +
    k.solid(
      'M0-140C30-140 47-124 46-100C45-84 42-78 43-64C44-44 26-36 0-36C-26-36-44-44-43-64C-42-78-45-84-46-100C-47-124-30-140 0-140Z',
      'donkey',
      6
    ) +
    k.solid(
      k.d`M0 -87C30 -87 52 -78 52 -57C52 ${-34 + jaw} 30 ${-26 + jaw} 0 ${-26 + jaw}C-30 ${-26 + jaw} -52 ${-34 + jaw} -52 -57C-52 -78 -30 -87 0 -87Z`,
      'snout',
      5
    ) +
    both((side) => k.oval(16 * side, -75, 5.5, 4, '#6f5a72')) +
    both((side) =>
      eye(k, 20 * side, -105, 11.5, { look, shut: Math.max(blink, cry > 0.3 ? 1 : 0) })
    ) +
    k.line(
      both(
        (side) =>
          k.d`M${33 * side} ${-114 - cry}Q${22 * side} ${-122 - 2 * cry} ${12 * side} ${-117 - 3 * cry}`
      ),
      '#4b4668',
      5
    ) +
    k.at(
      0,
      -62,
      maw(
        k,
        36,
        44,
        cry,
        k.path('M-24-8H24V8Q24 12 20 12H-20Q-24 12-24 8Z', '#fffaf0') +
          k.line('M-8-6V11M8-6V11', '#d9c9c4', 2.4)
      )
    )
  );
}

/** The dog, its paws at 0 0 on the head of the donkey: it carries the others 60 px higher. */
function dog(k, { cry, flap, look, blink = 0 }) {
  const jaw = 10 * cry;
  const head = 'M0-66C28-66 43-50 42-30C41-8 25 2 0 2C-25 2-41-8-42-30C-43-50-28-66 0-66Z';
  const ear = (side) =>
    k.at(
      33 * side,
      -52,
      k.solid('M-8-8C6-14 22-4 25 14C28 33 20 44 10 43C0 42-3 28-6 17C-9 8-13-2-8-8Z', 'rust', 4),
      { sx: side, angle: side * (-8 - 62 * flap) }
    );
  return (
    both(ear) +
    k.solid(head, 'cream', 6) +
    k.clip(head, k.solid('M8-70C36-74 52-48 40-28C28-20 10-26 7-42C5-54 4-64 8-70Z', 'rust', 3)) +
    k.solid(
      k.d`M0 -37C17 -40 30 -31 29 -17C28 ${1 + jaw} 15 ${5 + jaw} 0 ${5 + jaw}C-15 ${5 + jaw} -28 ${1 + jaw} -29 -17C-30 -31 -17 -40 0 -37Z`,
      '#fffaf0',
      4,
      '#d8b48c'
    ) +
    both((side) => eye(k, 19 * side, -43, 9.5, { look, shut: blink, joy: cry > 0.3 ? 1 : 0 })) +
    k.solid('M-10-37Q0-42 10-37Q10-28 0-25Q-10-28-10-37Z', 'navy', 2.4) +
    k.at(0, -19, maw(k, 21, 30, cry, k.path('M-15-4L-9 7L-4-4ZM4-4L9 7L15-4Z', '#fffaf0'))) +
    both((side) => k.solid(k.pill(25 * side, 4, 25, 17, 8), 'cream', 3))
  );
}

/** The cat, its paws at 0 0 on the head of the dog: it carries the rooster 46 px higher. */
function cat(k, { cry, flap, blink = 0 }) {
  const ball = (side) => {
    const h = 9.5 * (1 - blink);
    return h < 2
      ? k.line(k.d`M${15 * side - 7} -29Q${15 * side} -25 ${15 * side + 7} -29`, '#ffe08a', 3.4)
      : k.oval(15 * side, -30, 8.5, h, '#ffe98f') +
          k.oval(15 * side, -30, 2.8 + 1.4 * cry, 0.76 * h, '#241a38');
  };
  const ear = (side) =>
    k.solid(
      k.soft(
        [
          [33 * side, -24],
          [34 * side, -66],
          [6 * side, -48],
        ],
        5
      ),
      'soot',
      3
    ) +
    k.path(
      k.soft(
        [
          [27 * side, -40],
          [29 * side, -56],
          [15 * side, -48],
        ],
        3
      ),
      '#e58f9c'
    );
  return (
    k.line(
      k.d`M20 -8C${52 + 6 * flap} -2 ${66 - 8 * flap} -22 ${56 + 4 * flap} ${-40 - 6 * flap}C${50 + 6 * flap} -50 ${54 + 8 * flap} -58 ${62 + 10 * flap} -60`,
      '#3b2f55',
      11
    ) +
    both(ear) +
    k.solid(
      'M0-54C24-54 38-42 37-24C36-6 22 2 0 2C-22 2-36-6-37-24C-38-42-24-54 0-54Z',
      'soot',
      5
    ) +
    both(ball) +
    k.path('M-26-41L-6-37L-7-33L-27-35ZM26-41L6-37L7-33L27-35Z', '#33284c') +
    k.line(
      both(
        (side) =>
          k.d`M${27 * side} -17L${46 * side} ${-22 - 3 * cry}M${27 * side} -12L${46 * side} -11`
      ),
      '#cfc3e6',
      2.6
    ) +
    k.path('M-4.5-21H4.5L0-16Z', '#f28d8d') +
    k.at(0, -13, maw(k, 16, 25, cry, k.path('M-12-4L-8 6L-4-4ZM4-4L8 6L12-4Z', '#fffaf0'))) +
    both((side) => k.solid(k.pill(22 * side, 4, 21, 15, 7), 'soot', 3))
  );
}

/** The rooster, its feet at 0 0 on the head of the cat, 74 px tall. It throws its head back for its `cry`. */
function rooster(k, { cry, flap, blink = 0 }) {
  const beak =
    k.at(8, 2, k.solid('M-7-4Q6-2 15 3Q6 8-6 5Z', 'orange', 2), { angle: 30 * cry }) +
    k.at(8, 0, k.solid('M-7-6Q8-10 20 0Q8 4-7 4Z', 'gold', 2.4), { angle: -26 * cry });
  const head =
    k.solid('M-12-10C-18-24-6-28-3-18C-3-32 11-32 9-18C15-26 23-18 14-8Z', 'red', 3) +
    k.solid('M4 6C0 14 2 22 7 22C13 22 14 12 10 5Z', 'red', 2.4) +
    k.solid(k.disc(0, 0, 17), 'rooster', 3) +
    k.at(9, 1, beak) +
    eye(k, 3, -4, 6.6, { look: [0.8, -0.2], shut: Math.max(blink, cry > 0.3 ? 1 : 0) });
  return (
    k.line('M-8-6V3M9-6V3', '#e8952a', 5.5) +
    k.line('M-24-16C-46-8-60-20-58-36', '#1f8f86', 11) +
    k.line('M-22-20C-42-20-50-36-46-52', '#2b5fc4', 11) +
    k.line('M-18-26C-30-32-36-48-28-60', '#35b39c', 11) +
    k.solid(
      'M-2 0C-24 0-34-12-30-26C-26-36-12-32-4-42C2-54 24-54 26-38C28-30 30-22 27-14C23-3 12 0-2 0Z',
      'rooster',
      5
    ) +
    k.at(12, -50, head, { angle: -34 * cry }) +
    k.at(
      -6,
      -24,
      k.solid(
        'M-6-8C8-14 20-8 20 2C18 10 8 9 4 13C0 9-6 14-10 8C-14 2-12-5-6-8Z',
        '#ffe9cf',
        3,
        '#d99a6a'
      ),
      { angle: -52 * flap }
    )
  );
}

/**
 * The neighbour: a hare with its feet at 0 0, 150 px tall without its ears. `holds` 0…1 lifts its paws to
 * its cheeks and `ties` 0…1 from there to its ears, `knot` 0…1 is the knot in them, and `spring` shakes
 * them. `pain` squeezes its eyes shut, `shock` opens them wide.
 */
function neighbour(k, { knot, pain, spring = 0, ties = 0, holds = 1, shock = 0, blink = 0 }) {
  const ear = (side) => {
    const p = [
      [side * 17, -140],
      [k.lerp(side * 20, side * 27, knot), k.lerp(-176, -176, knot)],
      [k.lerp(side * 26, side * -14, knot) + 5 * spring, k.lerp(-206, -176, knot)],
      [k.lerp(side * 27, side * -44, knot) + 12 * spring, k.lerp(-236, -210, knot)],
    ];
    const way = k.d`M${p[0][0]} ${p[0][1]}C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;
    return (
      k.line(way, '#b3a3c4', 27) +
      k.at(-1.5, -2, k.line(way, '#fbf6fb', 23)) +
      k.line(way, '#ffb3b0', 9.5)
    );
  };
  const tight = (side) => k.d`M${side * 31} -118L${side * 14} -109L${side * 31} -101`;
  const arm = (side) => {
    const [hx, hy] = [
      side * k.lerp(k.lerp(36, 44, holds), 20, ties),
      k.lerp(k.lerp(-34, -96, holds), -172, ties),
    ];
    return (
      limb(
        k,
        k.d`M${side * 27} -58Q${side * k.lerp(k.lerp(52, 60, holds), 80, ties)} ${k.lerp(-58, -110, ties)} ${hx} ${hy}`,
        '#fbf6fb',
        '#b3a3c4',
        17
      ) + k.solid(k.pill(hx, hy, 23, 27, 11), 'hare', 3)
    );
  };
  const mouth = pain
    ? k.path('M-14-85Q0-90 14-85Q16-74 0-74Q-16-74-14-85Z', '#ffffff') +
      k.line(
        'M-14-85Q0-90 14-85Q16-74 0-74Q-16-74-14-85ZM-13-80H13M-6-86V-75M0-87V-74M6-86V-75',
        brown,
        2.6
      )
    : shock > 0.4
      ? k.oval(0, -80, 7, 7.5 * shock, throat)
      : k.line('M-10-80Q-5-86 0-82Q5-78 10-83', brown, 3.6);
  return (
    k.solid(
      'M0-78C30-78 42-44 40-22C38-4 22 0 0 0C-22 0-38-4-40-22C-42-44-30-78 0-78Z',
      'hare',
      6
    ) +
    k.path(
      'M0-66C16-66 24-42 23-26C22-12 12-8 0-8C-12-8-22-12-23-26C-24-42-16-66 0-66Z',
      '#ffe6e0',
      0.9
    ) +
    both((side) => k.solid(k.pill(22 * side, -5, 38, 16, 8), 'hare', 3)) +
    both(ear) +
    k.solid(
      'M0-152C32-152 50-132 50-106C50-80 30-66 0-66C-30-66-50-80-50-106C-50-132-32-152 0-152Z',
      'hare',
      7
    ) +
    (knot > 0.5
      ? k.at(
          0,
          -177,
          k.solid(
            'M-15-9C-12-20 12-20 15-9C20 0 18 12 10 15C2 18-10 17-14 12C-20 6-19-2-15-9Z',
            'hare',
            4
          ) + k.line('M-7-10Q-2 0-8 9M5-12Q9-2 4 10', '#b3a3c4', 3, 0.8),
          { scale: k.lerp(0.6, 1, knot) }
        )
      : '') +
    both((side) => k.oval(29 * side, -88, 9, 6.5, blush, 0.85)) +
    (pain
      ? k.line(both(tight), brown, 5.4)
      : both((side) =>
          eye(k, 20 * side, -109, 11, { look: [-0.9, 0], wide: 1.05 + 0.25 * shock, shut: blink })
        )) +
    k.line(
      both(
        (side) =>
          k.d`M${side * 34} ${-129 - 7 * shock}L${side * 14} ${-129 + (pain ? 6 : 7) - 15 * shock}`
      ),
      brown,
      4.8
    ) +
    k.solid('M-6-99Q0-102 6-99Q5-92 0-91Q-5-92-6-99Z', 'coral', 2) +
    mouth +
    both(arm)
  );
}

// ---- wstydzić się: a chameleon that has been seen ----

/** A big leaf that grows from 0 0 upwards. */
const greenery = (k, long, tone) => {
  const w = 0.27 * long;
  const way = k.d`M0 4C${-w} ${-0.16 * long} ${-1.15 * w} ${-0.62 * long} 0 ${-long}C${1.15 * w} ${-0.62 * long} ${w} ${-0.16 * long} 0 4Z`;
  const veins = [0.24, 0.42, 0.6].map((u) =>
    both(
      (side) =>
        k.d`M0 ${-u * long}Q${side * 0.4 * w} ${-(u + 0.1) * long} ${side * 0.74 * w * (1.1 - 0.5 * u)} ${-(u + 0.13) * long}`
    )
  );
  return (
    k.solid(way, tone, 6) + k.line(k.d`M0 0V${-0.86 * long}` + veins.join(''), '#eafbd8', 3.4, 0.35)
  );
};

/**
 * A chameleon that sits on a branch and looks at us, the middle of its feet at 0 0, 236 px tall. It is
 * red up to the height `heat`, 0…1, and green above. `cover` 0…1 lays its hands on its eyes, `peek` 0…1
 * opens the fingers of one of them, `shy` pulls its head down between its shoulders.
 */
function chameleon(k, { heat, cover, peek, shy, look, gape = 0, blink = 0 }) {
  const front = k.lerp(44, -290, heat);
  const skin = (name, cool, hot) =>
    `<linearGradient id="${k.id(name)}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${k.n(front - 26)}" y2="${k.n(front + 26)}"><stop stop-color="${cool}"/><stop offset="1" stop-color="${hot}"/></linearGradient>`;
  const sheen =
    `<linearGradient id="${k.id('sheen')}" x2=".35" y2="1"><stop stop-color="#fff6c8" stop-opacity=".42"/>` +
    '<stop offset=".5" stop-color="#fff6c8" stop-opacity=".04"/><stop offset="1" stop-color="#4a1533" stop-opacity=".16"/></linearGradient>';
  const y = -138 + 12 * shy;
  const part = (way, deep = 7, tone = 'skin') =>
    k.solid(way, tone, deep, k.url('gloom')) + k.path(way, 'sheen');
  const head = k.d`M4 ${y - 98}C24 ${y - 92} 40 ${y - 66} 66 ${y - 54}C96 ${y - 44} 110 ${y - 18} 102 ${y + 10}C94 ${y + 42} 50 ${y + 58} 0 ${y + 58}C-50 ${y + 58} -94 ${y + 42} -102 ${y + 10}C-110 ${y - 18} -96 ${y - 44} -66 ${y - 54}C-44 ${y - 64} -20 ${y - 92} 4 ${y - 98}Z`;
  const turret = (side) => {
    const [x, ey] = [side * 54, y - 14];
    return (
      part(k.disc(x, ey, 33), 4) +
      k.line(k.disc(x, ey, 25), '#ffffff', 3, 0.28) +
      eye(k, x, ey, 17, {
        look,
        shut: Math.max(blink, side < 0 || peek < 0.05 ? k.ramp(cover, 0.6, 0.9) : 0),
        wide: 1.05 + 0.2 * gape,
      })
    );
  };
  // A hand like a mitten that is cut in two: between its halves one can look out.
  const hand = (side) => {
    const [x, hy] = [side * k.lerp(70, 54, cover), k.lerp(-44, y + 6, cover)];
    const [size, gap] = [k.lerp(0.82, 1.08, cover), side > 0 ? peek : 0];
    const lean = side * k.lerp(-6, -4, cover);
    const finger = (s) =>
      k.at(
        s * (11 + 7 * gap),
        10,
        part('M-15 10C-21-14-17-54 0-56C17-54 21-14 15 10Z', [5, 4], 'mitt'),
        {
          angle: s * (3 + 13 * gap),
        }
      );
    return k.at(
      x,
      hy,
      finger(-1) +
        finger(1) +
        part('M-27 4C-28 32 28 32 27 4C18-6-18-6-27 4Z', 4, 'mitt') +
        k.line('M0-2V8', k.url('gloom'), 4, 0.5),
      { angle: lean, scale: size }
    );
  };
  const arm = (side) => {
    const [hx, hy] = [side * k.lerp(70, 60, cover), k.lerp(-28, y + 26, cover)];
    const way = k.d`M${side * 42} -66Q${side * k.lerp(90, 112, cover)} ${k.lerp(-60, -50, cover)} ${hx} ${hy}`;
    return k.line(way, k.url('gloom'), 26) + k.at(-1.5, -2.5, k.line(way, 'skin', 21));
  };
  const curl = (u) => {
    const a = 0.42 + 11.2 * u;
    const r = 47 * (1 - u) ** 0.85 + 2;
    return [-122 + r * Math.cos(a), -42 + r * Math.sin(a) + 0.3 * r];
  };
  const coil =
    k.d`M-30 -14C-50 4 -66 2 ${curl(0)[0]} ${curl(0)[1]}` +
    smooth(
      k,
      range(23).map((i) => curl(i / 22))
    );
  const mouth =
    shy > 0.5
      ? k.line(k.d`M-31 ${y + 41}q7.8 -9 15.5 0t15.5 0t15.5 0t15.5 0`, brown, 6)
      : k.line(k.d`M-46 ${y + 30}Q0 ${y + 48} 46 ${y + 30}`, brown, 6);
  const spots = [
    [-26, y - 66, 6],
    [28, y - 62, 7],
    [2, y - 78, 5],
    [-8, y - 48, 6],
    [-40, -52, 8],
    [40, -44, 7],
    [-34, -28, 6],
    [44, -66, 5],
  ].map((one) => k.disc(...one));
  return (
    skin('skin', '#5fb873', '#f04a3c') +
    skin('mitt', '#7ccb86', '#ff6f58') +
    skin('belly', '#c4e7a4', '#ffb59a') +
    skin('gloom', '#2f8a5c', '#b01f3c') +
    sheen +
    k.line(coil, k.url('gloom'), 24) +
    k.at(-1.5, -2.5, k.line(coil, 'skin', 19)) +
    k.at(-4, -6, k.line(coil, '#ffffff', 4, 0.17)) +
    part('M0-104C44-104 66-66 62-30C60-6 38 4 0 4C-38 4-60-6-62-30C-66-66-44-104 0-104Z', 9) +
    k.path('M0-86C24-86 36-56 34-30C32-10 18-2 0-2C-18-2-32-10-34-30C-36-56-24-86 0-86Z', 'belly') +
    k.line('M-24-26Q0-18 24-26M-28-44Q0-35 28-44M-24-62Q0-54 24-62', k.url('gloom'), 3, 0.35) +
    both((side) =>
      part(
        k.d`M${side * 24} 6C${side * 18} -12 ${side * 34} -26 ${side * 50} -22C${side * 68} -18 ${side * 72} 0 ${side * 64} 12C${side * 56} 20 ${side * 50} 14 ${side * 46} 8C${side * 42} 18 ${side * 28} 20 ${side * 24} 6Z`,
        4,
        'mitt'
      )
    ) +
    part(head, 9) +
    k.path(spots.join(''), '#ffffff', 0.2) +
    k.line(
      k.d`M4 ${y - 90}C-2 ${y - 74} -4 ${y - 62} -4 ${y - 50}M-62 ${y - 50}Q-54 ${y - 58} -42 ${y - 60}M62 ${y - 50}Q54 ${y - 58} 44 ${y - 60}`,
      k.url('gloom'),
      4,
      0.6
    ) +
    k.line(k.d`M-72 ${y - 44}C-52 ${y - 54} -36 ${y - 64} -22 ${y - 78}`, '#ffffff', 5, 0.55) +
    both(turret) +
    (shy > 0.05
      ? k.line(
          range(4)
            .map((i) => k.d`M${10 * i - 18} ${y + 16}l5 -11`)
            .join(''),
          '#ffd0bd',
          4.4,
          shy
        )
      : '') +
    mouth +
    both(arm) +
    both(hand)
  );
}

// ---- wiertarka: a present whose paper keeps no secret ----

/**
 * A drill that stands on its battery at 0 0 and points to the left, 420 px wide. `turn` turns its bit,
 * `awake` 0…1 opens its eyes, `look` is where they look, `joy` lets it laugh, `worry` lifts its brows.
 */
function drill(k, { turn, awake, look, joy = 0, worry = 0 }) {
  const bit = 'M-316-189L-298-202H-168V-176H-298Z';
  const thread = range(11).map((i) => {
    const x = -312 + 15 * i + 15 * (turn - Math.floor(turn));
    return k.d`M${x - 7} -174Q${x - 2} -190 ${x + 9} -204`;
  });
  const grip = k.soft(
    [
      [-6, -156],
      [66, -156],
      [84, -46],
      [24, -46],
    ],
    12
  );
  const vents = [58, 70, 82].map(
    (x) => k.d`M${x} ${-216 + 0.3 * (x - 58)}V${-198 + 0.1 * (x - 58)}`
  );
  return (
    k.solid(bit, 'steel', 5) +
    k.clip(
      bit,
      k.line(thread.join(''), '#66748d', 6.5) +
        k.at(4.5, 0, k.line(thread.join(''), '#ffffff', 2.8, 0.85))
    ) +
    k.solid(
      'M-128-214H-156Q-162-214-166-210L-176-200V-178L-166-168Q-162-164-156-164H-128Z',
      'steel',
      5
    ) +
    k.line('M-158-206H-134M-162-189H-134M-158-172H-134', '#7f8b9c', 4, 0.7) +
    k.solid('M-98-232L-126-218Q-134-214-134-206V-172Q-134-164-126-160L-98-146Z', 'navy', 6) +
    k.line('M-122-209V-196', '#8d95c9', 5, 0.8) +
    // The trigger, the grip and the battery.
    k.solid(k.pill(-6, -126, 26, 44, 10), 'coral', 4) +
    k.solid(grip, 'navy', 8) +
    k.line('M22-128L36-66M38-128L50-66', '#6d75a6', 5, 0.55) +
    k.solid(k.pill(50, -27, 138, 52, 16), 'drillblue', 8) +
    k.path(k.pill(50, -45, 138, 14, 5), 'navy', 0.9) +
    k.line('M2-20v.1M17-20v.1M32-20v.1', '#9dff9a', 9) +
    k.line('M52-20H100', '#e4f1ff', 5, 0.55) +
    k.solid(
      'M-84-234H50C86-234 104-214 104-189C104-164 86-144 50-144H-84Q-92-144-92-152V-226Q-92-234-84-234Z',
      'drillblue',
      11
    ) +
    k.solid(k.pill(-93, -189, 24, 98, 9), 'gold', 4) +
    k.line(vents.join(''), k.ink('blue'), 6, 0.7) +
    k.line('M-70-222H26', '#e4f1ff', 8, 0.8) +
    both((side) => k.oval(-28 + 45 * side, -166, 11, 8, blush, 0.9)) +
    both((side) =>
      eye(k, -28 + 26 * side, -188, 17, {
        look,
        joy,
        shut: 1 - awake,
        ink: '#1f2f5e',
        wide: 1.02 + 0.1 * worry,
      })
    ) +
    (awake > 0.5 && !joy
      ? k.line(
          both(
            (side) =>
              k.d`M${-28 + 40 * side} ${-214 - 3 * worry}Q${-28 + 28 * side} ${-221 - 4 * worry} ${-28 + 16 * side} ${-217 - 6 * worry}`
          ),
          '#1f2f5e',
          5
        )
      : '') +
    (joy > 0.5
      ? k.path('M-42-166Q-28-161-14-166Q-15-149-28-149Q-41-149-42-166Z', throat) +
        k.path('M-36-155Q-28-160-20-155Q-22-150-28-150Q-34-150-36-155Z', blush)
      : k.line(k.d`M-38 -161Q-28 ${-154 - 9 * worry} -18 -161`, '#1f2f5e', 4.6))
  );
}

/** The bow on the present, with its knot at 0 0. `flap` -1…1 moves its loops and ends. */
const ribbons = (k, flap) =>
  k.at(-6, 6, k.solid('M0 0C-14 14-22 34-20 50L-9 42L0 52C0 32 6 14 10 4Z', 'red', 4), {
    angle: 12 + 5 * flap,
  }) +
  k.at(6, 6, k.solid('M0 0C14 14 22 34 20 50L9 42L0 52C0 32-6 14-10 4Z', 'red', 4), {
    angle: -12 + 5 * flap,
  }) +
  both((side) =>
    k.at(
      0,
      0,
      k.solid('M4-2C14-34 48-46 62-32C72-20 62 6 40 10C24 13 10 8 4 2Z', 'red', [5 * side, 6]) +
        k.path('M12-4C22-24 42-30 50-24C54-16 46-2 34 1C24 3 16 0 12-4Z', '#8f2428', 0.55),
      { sx: side, angle: side * -4 * flap }
    )
  ) +
  k.solid(k.pill(0, 0, 25, 27, 9), 'red', 4) +
  k.line('M-5-7Q-6-2-5 4', '#ffd0c4', 4, 0.8);

const paperWay = (k) =>
  k.soft(
    [
      [-330, -189],
      [-306, -214],
      [-182, -216],
      [-134, -244],
      [66, -250],
      [118, -222],
      [120, -160],
      [92, -138],
      [100, -62],
      [132, -56],
      [128, 4],
      [-28, 6],
      [-32, -52],
      [10, -66],
      [0, -98],
      [-28, -102],
      [-28, -136],
      [-132, -136],
      [-182, -164],
      [-306, -164],
    ],
    8
  );
const dotted = (k) =>
  k.path(
    range(9)
      .flatMap((row) =>
        range(12).map((col) => [-318 + 40 * col + (row % 2 ? 20 : 0), -240 + 31 * row])
      )
      .filter(([x, y]) => (y < -132 ? true : x > -40))
      .map(([x, y]) => k.disc(x, y, 5.6))
      .join(''),
    '#fff3dc',
    0.95
  );
/** The present: everybody can see what is in it. */
const wrapped = (k) => {
  const way = paperWay(k);
  return (
    k.solid(way, 'plum', 9) +
    k.clip(way, dotted(k)) +
    k.line(
      'M-134-240L-126-138M-182-214L-178-166M-10-138L62-134M14-66L96-60M-306-212L-300-168',
      '#4d3474',
      3.4,
      0.45
    ) +
    k.line('M-120-232L-20-236M-290-204L-210-206M-18-44L30-50', '#e9d6ff', 5, 0.6) +
    k.at(-74, -160, k.path(k.pill(0, 0, 40, 16, 3), '#fff8ea', 0.75), { angle: -14 })
  );
};

/** A piece of the paper around 0 0. */
const scrap = (k, i) => {
  const way = [
    'M-34-18L6-26L36-8L22 20L-10 26L-38 12Z',
    'M-28-22L20-18L34 10L-4 24L-34 8Z',
    'M-24-26L26-14L18 22L-22 26L-36 0Z',
  ][i % 3];
  return (
    k.solid(way, 'plum', 4) +
    k.clip(
      way,
      k.path(
        k.disc(-14, -4, 5.4) + k.disc(12, 6, 5.4) + k.disc(6, -18, 5.4) + k.disc(-20, 20, 5.4),
        '#fff3dc',
        0.95
      )
    ) +
    k.line('M-22-10L8-16', '#e9d6ff', 4, 0.5)
  );
};

/**
 * A guest with a party hat, its feet at 0 0, 104 px tall with it. `hides` 0…1 pulls the hat over it down to
 * its feet, `joy` lets it laugh, `pulls` 0…1 leans it back with something in its beak, `wing` lifts its wings.
 */
function guest(k, { hides, joy, shock = 0, wing = 0, look }) {
  const down = 46 * hides;
  const hatWay = k.d`M-${27 + 7 * hides} 0Q0 ${11 + 2 * hides} ${27 + 7 * hides} 0L4 ${-62 - 16 * hides}Q0 ${-68 - 16 * hides} -4 ${-62 - 16 * hides}Z`;
  const flank = (side) =>
    k.at(
      31 * side,
      -36,
      k.solid('M-6-6C6-12 16-4 18 8C20 18 12 24 4 20C-4 14-8 4-6-6Z', '#f0b43a', 3),
      { sx: side, angle: side * (-70 * wing + 10) }
    );
  return (
    k.line('M-10-8V-2M10-8V-2M-17-1H-6M6-1H17', '#d66f22', 5) +
    both(flank) +
    k.solid(
      'M0-78C24-78 38-60 38-38C38-14 24-4 0-4C-24-4-38-14-38-38C-38-60-24-78 0-78Z',
      'gold',
      6
    ) +
    k.path(
      'M0-34C16-34 24-26 24-16C22-8 12-5 0-5C-12-5-22-8-24-16C-24-26-16-34 0-34Z',
      '#fff3d0',
      0.9
    ) +
    both((side) => k.oval(23 * side, -42, 6.5, 4.6, blush, 0.9)) +
    both((side) => eye(k, 13 * side, -51, 8.6, { look, joy, wide: 1.05 + 0.3 * shock })) +
    k.solid('M-10-42Q0-49 10-42Q6-31 0-30Q-6-31-10-42Z', 'orange', 2.4) +
    (joy > 0.5 || shock > 0.5 ? k.path('M-5-36Q0-39 5-36Q4-31 0-31Q-4-31-5-36Z', throat) : '') +
    k.at(
      0,
      -70 + down,
      k.solid(hatWay, 'teal', 6) +
        k.clip(
          hatWay,
          k.line('M-40-8L30-30M-40-30L30-52M-40-52L30-74M-40 14L40-10', '#fff3dc', 7, 0.95)
        ) +
        k.solid(k.scallop(0, -66 - 16 * hides, 9.5, 8), 'coral', 2.5)
    )
  );
}

// ---- słuchawki: a crab and its music ----

/**
 * A crab with its feet at 0 0, 100 px tall up to its eyes. `up` holds how high each claw dances, 0…1,
 * left and right, `snip` how far they are open, and `rest` 0…1 folds both under its chin. `step` -1…1
 * moves its legs and `rise` lengthens the stalks of its eyes.
 */
function crab(k, { up, snip, rest, step, rise = 0, look, lid = 0, joy = 0, sing = 0 }) {
  const shell = 'M0-66C28-66 50-52 50-31C50-14 28-5 0-5C-28-5-50-14-50-31C-50-52-28-66 0-66Z';
  const leg = (side, i) => {
    const tap = 5 * Math.max(0, side * step * (i % 2 ? -1 : 1));
    const [x, far] = [side * (24 + 10 * i), side * (36 + 13 * i)];
    return k.d`M${x} ${-14 - 3 * i}Q${far + 9 * side} ${-24 - 4 * i - tap} ${far + 7 * side} ${-1 - 3 * i - tap}`;
  };
  const legs = both((side) => leg(side, 0) + leg(side, 1) + leg(side, 2));
  const claw = (side) => {
    const i = side < 0 ? 0 : 1;
    // Between the two places of the dance, and from there down to the place where it sulks.
    const place = (low, high, sulk) => k.lerp(k.lerp(low, high, up[i]), sulk, rest);
    const [x, y] = [side * place(66, 57, 49), place(-44, -78, -5)];
    const arm = k.d`M${42 * side} -30Q${side * place(74, 82, 68)} ${place(-20, -40, -20)} ${x} ${y}`;
    return (
      limb(k, arm, '#f4694a', '#b93426', 15) +
      k.at(
        x,
        y,
        k.at(7, -13, k.solid('M-7 4C-8-12-3-26 9-34C17-24 17-6 8 6C3 11-5 11-7 4Z', 'crab', 3), {
          angle: 6 + 34 * snip[i],
        }) +
          k.solid(
            'M-8 6C-25 0-30-24-16-46C-14-34-8-28 1-24C12-20 17-6 11 3C7 10-1 10-8 6Z',
            'crab',
            4
          ) +
          k.line('M-17-22C-17-14-14-8-10-4', '#ffd0b4', 4.4, 0.8),
        { sx: side, angle: side * place(26, -2, -84) }
      )
    );
  };
  const stalk = (side) => {
    const [x, y] = [side * (19 + 2 * rise), -80 - 12 * rise];
    return (
      k.line(k.d`M${17 * side} -58L${x} ${y}`, '#d94a34', 10) +
      k.solid(k.disc(x, y - 4, 16), 'crab', 3) +
      eye(k, x, y - 4, 12.5, { look, lid, joy, wide: 1 + 0.12 * rise, skin: '#f4694a' })
    );
  };
  return (
    k.line(legs, '#b93426', 9) +
    k.at(-1, -1, k.line(legs, '#e9583d', 6)) +
    both(stalk) +
    k.solid(shell, 'crab', 7) +
    k.clip(shell, k.path('M-60-22C-30-8 30-8 60-22V10H-60Z', '#ffd9b0', 0.85)) +
    k.path(
      k.disc(-33, -46, 4.5) + k.disc(-24, -56, 3) + k.disc(31, -47, 4) + k.disc(23, -56, 2.6),
      '#ffc0a0',
      0.9
    ) +
    both((side) => k.oval(29 * side, -28, 8, 5.6, '#c93a34', 0.5)) +
    (rest > 0.5 ? k.line('M-9-29Q0-34 9-29', brown, 4) : k.at(0, -34, maw(k, 15, 20, sing))) +
    both(claw)
  );
}

/** A bowl of glass around 0 0 with a radius of 104, its rim at the top. `inside` is the art in the water. */
function bowl(k, { level, wave, inside, beat }) {
  const glass =
    'M-60-85C-96-62-108-28-104 10C-100 62-62 100-34 104H34C62 100 100 62 104 10C108-28 96-62 60-85Z';
  const sea = k.d`M-112 ${level + wave}C-76 ${level - 13 * beat - wave} -40 ${level + 12 * beat - wave} 0 ${level + wave}C40 ${level - 12 * beat + wave} 76 ${level + 12 * beat + wave} 112 ${level - wave}V112H-112Z`;
  return (
    k.path(glass, '#ffffff', 0.42) +
    k.oval(0, -85, 61, 12, '#ffffff', 0.55) +
    k.clip(glass, k.path(sea, 'water') + inside + k.line(sea, '#ffffff', 5, 0.75)) +
    k.line(glass, '#ffffff', 5, 0.7) +
    k.line('M-86-22C-82-46-72-62-58-73', '#ffffff', 11, 0.85) +
    k.line('M-90 8V-4', '#ffffff', 10, 0.85) +
    k.line('M82 40C74 60 62 74 50 82', '#ffffff', 7, 0.5) +
    k.line('M-62-88C-66-100 66-100 62-88C66-76-66-76-62-88Z', '#ffffff', 6, 0.95)
  );
}

/** Headphones that fit a bowl with the radius 104 around 0 0. `open` spreads them, `kick` is the bass. */
function headphones(k, { open, kick }) {
  const w = 117 + 26 * open;
  const band = k.d`M${-w} -36C${-w - 4} ${-116 + 6 * open} -66 -156 0 -156C66 -156 ${w + 4} ${-116 + 6 * open} ${w} -36`;
  const pad = 'M-56-142C-38-151-20-154 0-154C20-154 38-151 56-142';
  const cup = (side) =>
    k.at(
      side * w,
      8,
      k.solid(k.pill(0, -58, 15, 40, 5), 'steel', 3) +
        k.at(
          0,
          0,
          k.solid('M6-52C34-52 45-26 45 0C45 26 34 52 6 52Z', 'plum', [7 * side, 8]) +
            k.line('M22-34C30-26 33-14 33-4', '#e6d4fb', 6, 0.75) +
            k.solid(k.pill(9, 0, 16, 112, 8), 'gold', [3 * side, 3]) +
            k.solid(k.pill(-9, 0, 30, 118, 15), 'navy', [6 * side, 6]) +
            k.line('M-15-42C-18-30-18-18-18-8', '#8d95c9', 5, 0.7),
          { sx: 1 + 0.07 * kick, sy: 1 - 0.03 * kick }
        ),
      { sx: side, angle: side * 9 * open }
    );
  return (
    k.line(band, '#24284a', 21) +
    k.at(-1.5, -2.5, k.line(band, '#4b5180', 15)) +
    k.line(k.d`M${-w + 5} -66C${-w + 8} -104 -74 -138 -30 -148`, '#99a2d8', 4.5, 0.75) +
    k.line(pad, '#5b3f91', 27) +
    k.at(-1, -3, k.line(pad, '#9674c6', 19)) +
    k.line('M-40-152C-28-156-14-158-2-158', '#e6d4fb', 5, 0.8) +
    both(cup)
  );
}

// The bass comes at these moments.
const bass = range(8).map((i) => 0.235 + 0.08 * i);
// Pebbles on the ground of the bowl: where, how wide, their tone and when they hop.
const pebbles = [
  [-62, 90, 15, 'coral', 0],
  [-40, 99, 14, 'gold', 0.4],
  [-48, 84, 11, 'plum', 0.9],
  [-16, 100, 15, 'teal', 0.7],
  [-24, 89, 12, 'cream', 0.2],
  [10, 100, 15, 'pink', 1],
  [2, 88, 12, 'coral', 0.5],
  [36, 98, 15, 'gold', 0.1],
  [26, 87, 11, 'teal', 0.8],
  [60, 90, 14, 'plum', 0.6],
  [48, 84, 10, 'cream', 0.3],
];

export const pictures = {
  // Whoever lies on its back has to ask somebody: could you, sir? He could. And then the ladybird is so glad
  // that it jumps for joy, turns over, and has to ask again.
  'czy mógłby pan': {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('lady', ['#ff8a68', '#e8453a', '#b52b34'], 'x2=".3" y2="1"') +
        k.gradient('soot', ['#6b4a72', '#4a2f55', '#331f3f']) +
        k.gradient('chestnut', ['#c47a48', '#93502e', '#633122']);
      const [asks, flicks, stands, falls, lies] = [0.09, 0.62, 0.7, 0.88, 0.955];
      const [at, ground, size] = [180, 318, 0.95];
      const first = k.span(t, flicks, stands);
      const second = k.span(t, falls, lies);
      const upright = t > (flicks + stands) / 2 && t < (falls + lies) / 2;

      // Rocking on the round back: a lot after the fall, a little when it kicks.
      const kick = track(k, t, [
        [0.06, 1],
        [asks, 0.3],
        [0.54, 0.3],
        [0.59, 0],
        [0.965, 0],
        [1, 1],
      ]);
      const since = k.after(t, lies);
      const rock =
        13 * Math.sin(2 * Math.PI * 3 * k.span(since, 0, 0.14)) * (1 - k.span(since, 0, 0.14)) +
        3 * kick * k.swing(t, 11);
      const look = [
        track(k, t, [
          [0.02, 0.1],
          [0.05, -0.4],
          [asks, 1],
          [0.97, 1],
          [1, 0.1],
        ]),
        track(k, t, [
          [0.02, -1],
          [asks, -0.7],
          [0.97, -0.7],
          [1, -1],
        ]),
      ];

      // Up with the cane, two hops for joy, and the third one is one too many.
      const hops = k.beat(t, 0.755, 0.805) + k.beat(t, 0.815, 0.865);
      const squash = [stands, 0.805, 0.865].reduce(
        (sum, when) => sum + k.shake(t, when, when + 0.05, 1.5),
        0
      );
      const turning =
        first > 0 && first < 1
          ? -180 * k.ramp(first, 0, 1)
          : second > 0 && second < 1
            ? -180 * k.ramp(second, 0, 1)
            : 0;
      // The jump begins on its feet and ends on its back, so this picture of it is half a turn further on.
      const over = second > 0 && second < 1 ? turning + 180 : turning;
      const high =
        112 * Math.sin(Math.PI * first) * (first < 1 ? 1 : 0) +
        22 * hops +
        66 * Math.sin(Math.PI * second);
      const px = at - 26 * k.ramp(first, 0, 1) + 26 * second + 16 * Math.sin(Math.PI * (first % 1));
      const bug = upright
        ? k.at(
            px,
            ground - high - 64 * size + 6 * squash,
            k.at(
              0,
              64,
              onItsFeet(k, {
                look: [1, -0.6],
                joy: t > stands && t < falls + 0.03 ? 1 : 0,
                turned: turning < -90 ? turning + 180 : turning,
              })
            ),
            {
              angle: (first < 1 ? turning + 180 : turning) - 5 * hops,
              scale: size,
              sx: 1 + 0.06 * squash,
              sy: 1 - 0.1 * squash,
            }
          )
        : k.at(
            px + 0.5 * rock,
            ground - high - 60 * size,
            k.at(
              0,
              60,
              onItsBack(k, t, {
                kick,
                waves: k.hold(t, asks, asks + 0.05, 0.53, 0.58),
                look,
                turned: over,
              })
            ),
            { angle: -3 + rock + over, scale: size }
          );
      const dust = [stands, lies]
        .map((when) => {
          const u = k.span(t, when, Math.min(0.998, when + 0.07));
          return k.puff(px - 112, ground - 4, 20, u) + k.puff(px + 104, ground - 4, 18, u);
        })
        .join('');

      const asked = swell(k, t, asks + 0.03, asks + 0.08) * (1 - k.ramp(t, 0.545, 0.575));
      const sir = gentleman(k, {
        cane: track(k, t, [
          [0.55, 0],
          [0.58, -14],
          [0.61, 66],
          [0.635, 100],
          [0.665, 34],
          [stands, 0],
        ]),
        look: [
          track(k, t, [
            [asks + 0.02, 0.5],
            [asks + 0.05, -1],
            [0.975, -1],
            [1, 0.5],
          ]),
          track(k, t, [
            [asks + 0.02, 0],
            [asks + 0.05, 0.7],
            [flicks, 0.7],
            [0.65, -0.6],
            [stands, 0.4],
            [falls, 0.4],
            [0.915, -0.5],
            [0.955, 0.7],
            [0.975, 0.7],
            [1, 0],
          ]),
        ],
        blink: k.beat(t, 0.27, 0.3) + k.hold(t, 0.955, 0.965, 0.985, 0.995),
        nod: k.hold(t, 0.42, 0.45, 0.47, 0.5) + k.hold(t, 0.51, 0.53, 0.55, 0.58),
      });
      const blade = (x, high1, bend, shift) => {
        const sway = 5 * k.swing(t, 2, shift);
        return k.d`M${x} 306Q${x} ${306 - 0.6 * high1} ${x + bend + sway} ${306 - high1}`;
      };
      return (
        k.backdrop('mint') +
        paints +
        k.line(
          blade(16, 120, -10, 0.1) +
            blade(34, 78, 14, 0.4) +
            blade(462, 128, 12, 0.7) +
            blade(446, 82, -12, 0.2),
          '#a3c983',
          11
        ) +
        k.line(blade(6, 70, -6, 0.3) + blade(472, 72, 8, 0.5), '#86b56c', 11) +
        k.shadow(px, 321, 98 - 0.3 * high, 1 - 0.004 * high) +
        bug +
        k.at(384, 322, sir) +
        dust +
        (asked > 0.01
          ? k.at(
              112,
              174,
              k.at(
                -112,
                -174,
                k.speech(
                  140,
                  66,
                  222,
                  92,
                  k.at(-44, 33, onItsFeet(k, { look: [1, 0], joy: 1 }), { scale: 0.49 }) +
                    k.question(74, 0, 31, 'coral'),
                  { to: [112, 164] }
                )
              ),
              { scale: asked }
            )
          : '')
      );
    },
  },

  // Who has not wished for one of these? A remote control for the neighbour. Minus, minus, minus, and the
  // lion wonders where its voice has gone.
  ściszyć: {
    ms: 6000,
    still: 0.722,
    draw(t, k) {
      const paints =
        k.gradient('lionfur', ['#ffd982', '#f7b545', '#e0902c']) +
        k.gradient('mane', ['#ff9f4f', '#e87326', '#b94d17']) +
        k.gradient('manedark', ['#c9612a', '#a3431b', '#7c2d16']);
      // Four times the claw comes down, and in the end the lion takes a deep breath.
      const presses = [0.2, 0.28, 0.36, 0.44];
      const [breathes, roars] = [0.87, 0.945];
      const steps = (values) =>
        track(k, t, [
          [0, values[0]],
          ...presses.flatMap((at, i) => [
            [at, values[i]],
            [at + 0.022, values[i + 1]],
          ]),
          [roars, values[4]],
          [roars + 0.035, values[0]],
        ]);
      const level = steps([8, 6, 4, 2, 1]);
      const loud = steps([1, 0.7, 0.4, 0.14, 0]);
      const press = presses.reduce((sum, at) => sum + k.beat(t, at - 0.025, at + 0.04), 0);
      const rests = k.hold(t, presses[3], presses[3] + 0.02, 0.8, 0.85);
      const away = k.hold(t, 0.8, 0.86, 0.96, 1.04) + 1 - k.ramp(t, -0.04, 0.05);

      const puzzled = t > presses[3] + 0.035 && t < roars ? 1 : 0;
      const peeps = [0.575, 0.725];
      const peep = peeps.reduce(
        (sum, at) => sum + k.hold(t, at, at + 0.02, at + 0.06, at + 0.085),
        0
      );
      const inhale = k.hold(t, breathes, roars - 0.01, roars, roars + 0.02);
      const look = [
        track(k, t, [
          [0.5, 0],
          [0.52, 0.2],
          [0.67, 0.2],
          [0.69, -0.7],
          [0.82, -0.7],
          [0.85, 0],
        ]),
        track(k, t, [
          [0.5, 0],
          [0.52, 1],
          [0.67, 1],
          [0.69, 0.5],
          [0.82, 0.5],
          [0.85, -0.3],
        ]),
      ];
      // Its voice is so small that it falls to the ground.
      const squeak = peeps.map((at, i) => {
        const u = k.span(t, at + 0.01, at + 0.145);
        const side = i ? -1 : 1;
        const [drop, hop] = [k.span(u, 0, 0.42), k.span(u, 0.42, 0.66)];
        return u > 0 && u < 1
          ? k.at(
              322 + side * (6 + 34 * k.span(u, 0, 0.66)),
              202 + 104 * drop * drop - 18 * Math.sin(Math.PI * hop),
              k.note(0, 0, 14, 'navy', i > 0),
              {
                scale: k.pop(u, 0, 0.2),
                angle: side * (30 * drop + 40 * hop),
                opacity: 1 - k.ramp(u, 0.86, 1),
              }
            )
          : '';
      });

      // The roar runs through the whole picture.
      const waves = range(3).map((i) => {
        const u = (7 * t + i / 3) % 1;
        return k.line(
          k.disc(322, 170, 100 + 190 * u),
          i % 2 ? '#ffffff' : '#ff9a7a',
          20 - 10 * u,
          0.55 * loud * (1 - u)
        );
      });
      const quake = loud * k.swing(t, 45);
      const beams = presses.map((at) => {
        const u = k.span(t, at - 0.005, at + 0.055);
        if (u <= 0 || u >= 1) return '';
        const arcs = [0, 1, 2].map((i) => {
          const r = 13 + 15 * i;
          return k.line(
            k.d`M${-0.62 * r} ${-0.78 * r}A${r} ${r} 0 0 1 ${0.62 * r} ${-0.78 * r}`,
            'red',
            6,
            k.hold(u, 0.12 * i, 0.12 * i + 0.2, 0.6 + 0.1 * i, 0.8 + 0.1 * i)
          );
        });
        return k.at(141, 143, arcs.join(''), { angle: 34 });
      });
      return (
        k.backdrop('lilac') +
        paints +
        waves.join('') +
        k.shadow(322, 326, 104) +
        k.at(
          322,
          326,
          k.at(
            0,
            -174,
            lion(k, t, {
              loud,
              puzzled,
              peep,
              look,
              tremble: 1.6 * quake,
              blink: k.beat(t, 0.64, 0.67) + k.beat(t, 0.79, 0.82),
            })
          ),
          {
            sx: 1 + 0.05 * inhale,
            sy: 1 + 0.03 * inhale + 0.006 * k.swing(t, 3),
          }
        ) +
        squeak.join('') +
        k.at(112 + 0.8 * quake, 54, volume(k, level), { scale: 1 + 0.045 * press }) +
        beams.join('') +
        k.at(98, 262, remote(k, { press: Math.min(1, press + rests), beam: press }), {
          angle: 20 + 0.8 * quake,
        }) +
        k.hand(
          91 - 26 * away - 7 * (1 - press - rests) * (1 - away),
          280 + 30 * away + 9 * (1 - press - rests) * (1 - away),
          112,
          {
            pose: 'point',
            whose: 'rudek',
            angle: 38,
          }
        )
      );
    },
  },

  // The little one has just fallen asleep. So: a little more quietly, please. The cymbals only touch now,
  // and that is so difficult that the tongue has to help.
  ciszej: {
    ms: 6500,
    still: 0.545,
    draw(t, k) {
      const paints =
        k.gradient('roo', ['#f7bd84', '#d68a52', '#a8623a']) +
        k.gradient('hands', ['#e39d64', '#bd7443', '#90502f']) +
        k.gradient('pouch', ['#ffcf9c', '#eba566', '#c07843']) +
        k.gradient('monkey', ['#a07472', '#7a5254', '#523640']) +
        k.gradient('peachy', ['#ffe6cb', '#ffd0a8', '#e8a47c']) +
        k.gradient('brassy', ['#fff0a8', '#f9c846', '#d8912a']);
      const at = 358;
      const clangs = [0.06, 0.15];
      const tings = [0.5, 0.72];
      const hush = k.ramp(t, 0.19, 0.25) * (1 - k.ramp(t, 0.9, 0.96));
      const soft = k.ramp(t, 0.27, 0.36) * (1 - k.ramp(t, 0.89, 0.94));
      const wide = track(k, t, [
        [0.02, 1],
        [clangs[0], 0],
        [0.105, 1],
        [clangs[1], 0],
        [0.195, 0.85],
        [0.3, 0.8],
        [tings[0], 0],
        [0.56, 0],
        [0.63, 0.35],
        [tings[1], 0],
        [0.77, 0],
        [0.84, 0.3],
        [0.89, 0.3],
        [0.97, 1],
      ]);
      const loud = Math.max(
        ...clangs.map((c) => k.hold(t, c - 0.02, c - 0.004, c + 0.03, c + 0.07))
      );
      const quake = 5 * clangs.reduce((sum, c) => sum + k.shake(t, c, c + 0.08, 4), 0);
      const start = Math.max(...clangs.map((c) => k.hold(t, c, c + 0.012, c + 0.05, c + 0.1)));
      const gasp = k.hold(t, 0.2, 0.215, 0.27, 0.3);
      const booms = clangs.map((c) => {
        const u = k.span(t, c - 0.004, c + 0.085);
        return u > 0 && u < 1
          ? k.at(at, 240, crash(k, 150, 'red') + crash(k, 114, 'gold', 11), {
              scale: k.pop(u, 0, 0.45),
              angle: 12 * u,
              opacity: 1 - k.ramp(u, 0.65, 1),
            })
          : '';
      });
      const little = tings.map((c, i) => {
        const u = k.span(t, c, c + 0.2);
        return u > 0 && u < 1
          ? k.at(at, 238, k.star(0, 0, 13, '#fff3b0'), { scale: k.beat(u, 0, 0.6) }) +
              k.at(
                at + (i ? 1 : -1) * (56 + 22 * u),
                172 - 58 * u,
                k.note(0, 0, 13, 'navy', i > 0),
                {
                  scale: k.pop(u, 0.05, 0.35),
                  angle: 12 * k.swing(u, 1),
                  opacity: 1 - k.ramp(u, 0.7, 1),
                }
              )
          : '';
      });
      const awake = k.hold(t, clangs[0], clangs[0] + 0.012, 0.24, 0.36);
      return (
        k.backdrop('sky') +
        paints +
        booms.join('') +
        k.shadow(158, 325, 126) +
        k.at(
          166 + quake,
          324 - 8 * start,
          mother(k, t, {
            hush,
            start,
            look: [0.95, 0.35],
            blink: k.beat(t, 0.4, 0.43) + k.beat(t, 0.62, 0.65),
            child: joey(k, { awake, cry: awake, breath: k.swing(t, 4) }),
          }),
          { scale: 0.94, angle: 3 * hush }
        ) +
        k.shadow(at, 324, 60) +
        k.at(
          at,
          322,
          musician(k, t, {
            wide,
            soft,
            yell: loud,
            gasp,
            look: soft > 0.5 ? [0, 0.9] : [-0.9, -0.3],
            sweat: k.span(t, 0.38, 0.5) * (t < 0.5 ? 1 : 0),
          }),
          { scale: 1.03, sy: 1 + 0.02 * soft }
        ) +
        little.join('')
      );
    },
  },

  // Ten o'clock at night: the house puts on its nightcap and lets its lids down. A note that wants to go out
  // reads the sign, and stays at home. At six it may be loud again, and it is.
  'cisza nocna': {
    ms: 6500,
    still: 0.55,
    draw(t, k) {
      const paints =
        k.gradient('wall', ['#ff9f8f', '#e2687a', '#a5487a']) +
        k.gradient('light', ['#fff3b8', '#ffd766', '#ffb84a']) +
        k.gradient('blind', ['#f9b3a0', '#dd7c92'], 'x2="0" y2="1"') +
        k.halo('clockglow', '#ffe07a', 0.55);
      const [ten, lands, sleeps, six] = [0.2, 0.275, 0.345, 0.86];
      const dark = k.ramp(t, 0.09, 0.22) * (1 - k.ramp(t, 0.84, 0.92));
      // The day between six and ten goes by in no time.
      const day = ['6:00', '6:00', '6:00', '9:00', '12:00', '15:00', '18:00', '21:00'];
      const time =
        t < ten
          ? '21:59'
          : t < six
            ? '22:00'
            : (day[Math.floor(k.span(t, six, 0.985) * 8)] ?? '21:59');
      const strikes =
        k.hold(t, ten, ten + 0.012, ten + 0.04, ten + 0.12) +
        k.hold(t, six, six + 0.01, six + 0.03, six + 0.06);

      const beats = [0.025, 0.075, 0.125, 0.175, 0.925, 0.975];
      const beat = beats.reduce((sum, at) => sum + k.beat(t, at - 0.025, at + 0.025), 0);
      const party = 1 - k.ramp(t, ten, ten + 0.03) + k.ramp(t, 0.895, 0.93);
      const plop = k.shake(t, lands, lands + 0.12, 2.5);
      const breath = (1 - party) * k.swing(t, 6, 0.1);
      const wakes = k.beat(t, six, six + 0.07);
      const [sx, sy] = [
        1 + 0.035 * party * beat + 0.045 * plop + 0.01 * breath - 0.02 * wakes,
        1 - 0.05 * party * beat - 0.07 * plop + 0.014 * breath + 0.05 * wakes,
      ];
      const sways = party * 2.6 * k.swing(t, 10);

      const [left, right] = [0, 0.03].map(
        (late) =>
          k.ramp(t, sleeps + late, sleeps + 0.05 + late) *
          (1 - k.ramp(t, six + 0.015 + late, six + 0.05 + late))
      );
      const dancer = (tone, side) =>
        k.bird(7 * k.swing(t, 10) * side, -9 * party * beat, 47, {
          tone,
          flip: side > 0,
          wing: 0.5 + 0.5 * k.swing(t, 20),
          open: 0.8,
        });
      const windows =
        pane(k, -52, -98, { lit: 1 - left, lid: left, guest: dancer('blue', -1) }) +
        pane(k, 52, -98, { lit: 1 - right, lid: right, guest: dancer('leaf', 1) });

      // Up to the last minute the music comes out of every hole.
      const tunes = [
        [0.0, 330, 236, 74, -70, 'gold', true],
        [0.045, 176, 238, -84, -80, 'coral', false],
        [0.09, 336, 216, 88, -40, 'teal', false],
        [0.925, 176, 214, -84, -34, 'pink', true],
        [0.965, 278, 298, 128, -20, 'coral', false],
        [0.11, 170, 206, -70, -96, 'gold', true],
      ].map(([from, x, y, dx, dy, tone, double], i) => {
        const u = k.after(t, from) / 0.13;
        return u > 0 && u < 1
          ? k.at(
              x + dx * k.ramp(u, 0, 1),
              y + dy * u + 9 * k.swing(u, 1.5),
              k.note(0, 0, 18, tone, double),
              {
                angle: 16 * k.swing(u, 1, 0.1 * i),
                scale: k.pop(u, 0, 0.35),
                opacity: 1 - k.ramp(u, 0.7, 1),
              }
            )
          : '';
      });

      const falls = k.span(t, ten + 0.025, lands);
      const flies = k.span(t, six + 0.005, six + 0.09);
      const cap =
        falls > 0 && flies < 1
          ? k.at(
              0,
              -194 - 260 * (1 - falls * falls) - 330 * flies ** 1.6 - 5 * Math.max(0, plop),
              nightcap(k, 0.9 * plop + 0.8 * breath + (falls < 1 ? -4 * (1 - falls) : 0)),
              {
                angle: -14 * (1 - falls) + 22 * flies,
              }
            )
          : '';
      const sign = k.pop(t, 0.4, 0.46) * (1 - k.ramp(t, six - 0.01, six + 0.03));
      const ajar = k.hold(t, 0.575, 0.605, 0.79, 0.815);
      // One note comes out of the door, in two hops, reads, and is in again with one.
      const walks = track(k, t, [
        [0.6, 48],
        [0.625, 3],
        [0.635, 3],
        [0.66, -32],
        [0.685, -64],
        [0.75, -64],
        [0.78, 3],
        [0.8, 48],
      ]);
      const outside = k.ramp(-walks, -3, 34);
      const hops = [
        [0.635, 0.66, 13],
        [0.66, 0.685, 13],
        [0.75, 0.78, 26],
      ].reduce((sum, [a, b, high]) => sum + high * k.beat(t, a, b), 0);
      const scared = k.hold(t, 0.695, 0.705, 0.8, 0.81);
      const caller =
        t > 0.6 && t < 0.8
          ? k.at(
              walks,
              k.lerp(-24, -19, outside) - hops,
              k.note(0, 0, 30, '#59d0c2') +
                both((side) =>
                  eye(k, -7.6 + 5.6 * side, 16.5, 4.9, {
                    look: [-1, -0.8],
                    wide: 1 + 0.35 * scared,
                  })
                ),
              { sy: 1 + 0.16 * scared * k.shake(t, 0.695, 0.75, 2), angle: -8 * outside }
            )
          : '';
      return (
        k.backdrop('dusk', { to: 'night', by: dark }) +
        paints +
        k.at(0, 0, k.moon(70, k.lerp(150, 62, dark), 30), { opacity: dark }) +
        k.at(
          254,
          322,
          k.at(
            0,
            0,
            house(k, {
              time,
              glow: 0.35 + 0.65 * strikes,
              night: dark,
              door: Math.max(party, ajar),
              windows,
              caller: outside > 0 ? '' : caller,
            }) +
              cap +
              (outside > 0 ? caller : ''),
            { angle: sways }
          ),
          { sx, sy }
        ) +
        tunes.join('') +
        (sign > 0.01
          ? k.at(76, 326, noMusic(k), {
              sy: sign,
              sx: 0.5 + 0.5 * sign,
              angle: 6 * k.shake(t, 0.69, 0.77, 3),
            })
          : '')
      );
    },
  },

  // The walls are so thin that one can hear how the neighbour brushes his teeth. All of them. So one may as
  // well join in.
  słychać: {
    ms: 6400,
    still: 0.4,
    draw(t, k) {
      const paints =
        k.gradient('sand', ['#ffe0a3', '#f2b765', '#d58a3c']) +
        k.gradient('earpink', ['#ffc2b0', '#f39a8b', '#d97a6a']) +
        k.gradient('croc', ['#a3d977', '#62b35a', '#358050']) +
        k.gradient('bath', ['#e6fbf5', '#b5ebe0', '#8fd9cf']) +
        k.gradient('brick', ['#e58763', '#cc6243'], 'x2=".3" y2="1"');
      const [light, starts, hears, joins, stops, dark] = [0.015, 0.085, 0.11, 0.55, 0.87, 0.955];
      const floor = 308;

      // Next door: light on, in he comes, and he brushes them one by one.
      const lit = k.ramp(t, light, light + 0.02) * (1 - k.ramp(t, dark, dark + 0.02));
      const here = k.ramp(t, light + 0.01, starts - 0.01) * (1 - k.ramp(t, stops + 0.015, dark));
      const brushes = k.hold(t, starts, starts + 0.02, stops - 0.02, stops);
      const scrub = brushes * k.swing(t, 26);
      const nextDoor =
        here > 0
          ? k.at(
              412 + 190 * (1 - here),
              150 + 2 * scrub,
              crocodile(k, {
                open: 17 + 2.5 * brushes * k.swing(t, 13),
                scrub,
                look: [-0.9, 0.7],
                joy: k.hold(t, 0.3, 0.31, 0.36, 0.37) + k.hold(t, 0.7, 0.71, 0.78, 0.79),
                bubbles: k.ramp(t, starts, 0.3) + 0.15 * scrub,
              })
            )
          : '';

      // What goes through the wall, and into the ear.
      const waves = range(3).map((i) => {
        const u = (13 * t + i / 3) % 1;
        const r = k.lerp(66, 126, u);
        const [dx, dy] = [r * Math.cos(0.42), r * Math.sin(0.42)];
        return k.line(
          k.d`M${350 - dx} ${150 - dy}A${r} ${r} 0 0 0 ${350 - dx} ${150 + dy}`,
          '#3a8fe0',
          7,
          brushes * k.hold(u, 0, 0.2, 0.75, 1)
        );
      });

      // On this side somebody dozes against the wall, and cannot believe its ear.
      const beat = brushes * k.swing(t, 13);
      const own = k.hold(t, joins, joins + 0.05, stops, stops + 0.05);
      const rubs = own * k.swing(t, 26);
      const gape = k.hold(t, hears, hears + 0.02, 0.46, 0.5);
      const start = k.beat(t, hears - 0.005, hears + 0.05);
      const dozes = 1 - k.ramp(t, starts, hears) + k.ramp(t, dark, 0.99);
      const [hx, hy] = [168, 197 - 5 * start + 1.5 * k.swing(t, 2)];
      // Its own brush goes in time with the one next door.
      const [mx, my] = [157 + 10 * rubs - 60 * (1 - own), hy + 45 + 70 * (1 - own)];
      const together =
        own > 0.02
          ? k.at(157, hy + 45, foam(k, own + 0.2 * rubs), { scale: 0.8 * own, angle: 13 }) +
            k.at(
              0,
              0,
              k.at(mx, my, toothbrush(k, 'teal'), { sx: -1, angle: 12 }) +
                limb(k, k.d`M112 266Q64 306 ${mx - 62} ${my + 30}`, 'sand', '#b9742f', 23) +
                k.solid(k.pill(mx - 66, my + 26, 28, 27, 11), 'sand', 4),
              { opacity: k.ramp(own, 0, 0.4) }
            )
          : '';
      const head = fennecHead(k, {
        calm: own > 0.6 ? 1 : 0,
        gape,
        look: [k.lerp(0.9, 1.3, gape), k.lerp(0.5, -0.1, gape)],
        blink: dozes > 0.5 ? 1 : k.beat(t, 0.28, 0.305) + k.beat(t, 0.52, 0.545),
        twitch: 5 * beat - 12 * dozes,
        mouth: own > 0.02 ? ' ' : '',
      });
      const bricks = range(9)
        .map(
          (i) =>
            k.d`M258 ${20 + 36 * i}H284M${i % 2 ? 266 : 276} ${20 + 36 * i}V${Math.min(floor, 56 + 36 * i)}`
        )
        .join('');
      return (
        k.backdrop('butter', { ground: floor }) +
        paints +
        k.path(k.d`M284-10H490V${floor + 4}H284Z`, 'bath') +
        k.line(
          k.d`M286 58H490M286 128H490M286 198H490M350-10V${floor}M418-10V${floor}`,
          '#ffffff',
          3.4,
          0.6
        ) +
        nextDoor +
        k.at(334, floor + 4, basin(k)) +
        (lit < 1 ? k.path(k.d`M284-10H490V${floor + 4}H284Z`, '#232a5c', 0.84 * (1 - lit)) : '') +
        k.path(k.d`M-10 ${floor}H490V370H-10Z`, '#c98a4a') +
        k.path(k.d`M-10 ${floor}H490V${floor + 9}H-10Z`, '#e6ac6a') +
        k.at(257, 178 - 4 * start, flatEar(k, 0.5 * start + 0.12 * Math.abs(beat))) +
        k.shadow(140, 326, 92) +
        k.at(142, 326, fennecBody(k, k.swing(t, 2)), { angle: 7 }) +
        limb(k, k.d`M176 276Q226 298 246 ${252 - 3 * start}`, 'sand', '#b9742f', 24) +
        k.at(hx, hy, head, { angle: 13 + 2 * beat, scale: 0.9 }) +
        together +
        k.solid(k.d`M254-10H288V${floor + 1}H254Z`, 'brick', [6, 0]) +
        k.line(bricks, '#f7c3a2', 3) +
        k.at(
          250,
          244 - 3 * start,
          k.solid('M-9-15C-3-20 6-18 7-10V12C6 19-4 20-9 15C-14 8-14-8-9-15Z', 'sand', 3) +
            k.line('M-3-7H6M-3 2H6', '#b9742f', 2.6, 0.7)
        ) +
        waves.join('')
      );
    },
  },

  // Jumping for joy, and through the wall. The hole says who it was, so only flowers can help.
  'przepraszam, że': {
    ms: 6500,
    still: 0.53,
    draw(t, k) {
      const paints =
        k.gradient('paperwall', ['#8fd4d2', '#58aeb6', '#3f8fa3']) +
        k.gradient('boards', ['#e0a06c', '#b8703f'], 'x2="0" y2="1"') +
        k.gradient('brick', ['#ee8d68', '#d0603f', '#b04a32']) +
        k.gradient('lightroom', ['#fffbe0', '#ffeaa6', '#ffd27a'], 'x2="0" y2="1"');
      const h = 215;
      const [jumps, bangs, lands, sorry, repairs, done] = [0.02, 0.095, 0.21, 0.31, 0.83, 0.95];
      const quake = 7 * k.shake(t, bangs, bangs + 0.12, 5);

      // There he flies, there he comes back, and then he sees what he has done.
      const [there, home] = [k.span(t, jumps, bangs), k.span(t, bangs + 0.025, lands)];
      const far = t < bangs + 0.02 ? there ** 1.3 : 1 - home;
      const arc =
        t < bangs + 0.02
          ? 34 * Math.sin(Math.PI * Math.min(1, 1.1 * there) * 0.9)
          : 58 * Math.sin(Math.PI * home);
      const flat = k.hold(t, bangs - 0.004, bangs, bangs + 0.015, bangs + 0.03);
      const thud = k.shake(t, lands, lands + 0.09, 1.5);
      const act =
        t < sorry
          ? [
              'lesson_complete',
              t < bangs + 0.03
                ? 0.42 * k.ramp(t, 0, 0.06)
                : 0.42 + 0.58 * k.ramp(t, bangs + 0.03, sorry - 0.01),
            ]
          : [
              'sorry',
              track(k, t, [
                [sorry, 0.1],
                [0.4, 0.62],
                [0.45, 0.77],
                [0.76, 0.88],
                [0.83, 0.99],
              ]),
            ];
      const [x, y] = [98, 322];
      const place = {
        on: t < sorry ? 1 : k.hold(t, sorry, 0.37, 0.8, 0.87),
        x: k.lerp(x, 338, far),
        y: k.lerp(y, 306, far),
        height: h,
        lift: arc,
        sx: (1 + 0.06 * flat) * (1 + 0.07 * thud),
        sy: (1 - 0.03 * flat) * (1 - 0.09 * thud),
        lean: t < sorry && t > bangs + 0.03 ? -14 * Math.sin(Math.PI * home) : 0,
        gaze: { x: 0.9 * k.hold(t, 0.24, 0.27, 0.33, 0.36), y: 0 },
      };
      // One brick comes a little later than the others.
      const [drops, leaves] = [k.span(t, 0.225, 0.262), k.span(t, repairs + 0.05, repairs + 0.1)];
      const late =
        drops > 0 && leaves < 1
          ? k.at(
              -3 + 80 * leaves,
              -4 - 95 * (1 - drops * drops) - 60 * Math.sin(1.8 * leaves),
              brick(k, 30),
              { scale: 0.62, angle: 6 + 200 * (1 - drops) + 200 * leaves }
            )
          : '';

      // Behind the wall somebody is having his coffee, and goes on having it.
      const broken = t > bangs && t < 0.99;
      const rows = 10 * k.span(t, repairs, done);
      const drinker = k.actor('rudek', 'signature', 0.06 + 0.88 * k.span(t, 0.36, 0.86), {
        x: 4,
        y: 8,
        height: 178,
        flip: true,
        shadow: 0,
      });
      const gone = k.ramp(t, done, 0.985);
      const pieces = rubble.map(([x, y, w, angle], i) => {
        const fly = k.span(t, bangs, bangs + 0.08 + 0.012 * i);
        const up = k.ramp(t, repairs + 0.018 * i, repairs + 0.05 + 0.018 * i);
        if (fly <= 0 || up >= 1) return '';
        const [px, py] = [
          k.lerp(0.35 * x, x, fly),
          k.lerp(-110, y, fly * fly) - 70 * Math.sin(Math.PI * fly) * (1 - 0.4 * fly) - 60 * up,
        ];
        return (
          (fly < 1 || up > 0 ? '' : k.shadow(338 + x + 2, 306 + y + 9, 0.72 * w)) +
          k.at(338 + px, 306 + py, brick(k, w), {
            angle: angle + 320 * (1 - fly) * (i % 2 ? 1 : -1),
            opacity: 1 - up,
          })
        );
      });
      const dust = [
        [-70, -150, 62, 0],
        [64, -160, 64, 0.008],
        [-40, -60, 60, 0.012],
        [58, -58, 62, 0.004],
        [0, -120, 74, 0.016],
        [0, -14, 66, 0.024],
      ].map(([x, y, r, wait]) =>
        k.puff(338 + x, 306 + y, r, k.span(t, bangs - 0.004 + wait, bangs + 0.15 + wait), {
          opacity: 1,
        })
      );
      // The flowers come out of the jacket, wait for the coffee, and then lie down in front of the hole.
      const shows = swell(k, t, 0.43, 0.48);
      const given = k.span(t, 0.77, 0.83);
      const flowers =
        shows > 0 && gone < 1
          ? k.at(
              k.lerp(x + 0.36 * h, 228, given),
              k.lerp(y - 0.265 * h, 318, given * given) - 46 * Math.sin(Math.PI * given),
              bunch(k, given <= 0),
              {
                scale: k.lerp(0.98, 0.86, given) * shows,
                angle:
                  k.lerp(27, 76, k.ramp(given, 0, 1)) +
                  5 * k.swing(t, 9) * k.hold(t, 0.47, 0.5, 0.72, 0.76),
                opacity: 1 - gone,
              }
            )
          : '';
      const stripes = range(12)
        .map((i) => k.d`M${20 + 40 * i}-10V292`)
        .join('');
      return (
        k.backdrop('sky', { ground: 0, shape: false }) +
        paints +
        k.at(
          0,
          quake,
          k.path('M0-10H480V296H0Z', 'paperwall') +
            k.line(stripes, '#ffffff', 13, 0.13) +
            k.oval(90, 20, 300, 230, 'glow', 0.45) +
            k.path('M0 292H480V372H0Z', 'boards') +
            k.line(
              'M0 316H480M0 342H480M90 292V316M300 292V316M190 316V342M400 316V342',
              '#9c5a30',
              2.4,
              0.4
            ) +
            k.path('M0 280H480V294H0Z', '#fff3dc') +
            (broken
              ? k.at(338, 306, hole(k, h, rows < 8 ? drinker : '', rows), { opacity: 1 - gone })
              : '') +
            pieces.join('') +
            k.actor('dzejson', ...act, { ...place, wear: late }) +
            flowers +
            dust.join('')
        )
      );
    },
  },

  // The four from Bremen sing for the neighbour: one after another they join the donkey, who never stops. It
  // ties its ears in a knot, and that does not help either.
  hałas: {
    ms: 6500,
    still: 0.692,
    draw(t, k) {
      const paints =
        k.gradient('donkey', ['#b4bdd8', '#8d97bd', '#5f678f']) +
        k.gradient('snout', ['#fffaf4', '#f1e6e4', '#cbb8c4']) +
        k.gradient('rust', ['#c47a45', '#9a5029', '#6a321a']) +
        k.gradient('soot', ['#6a5a8a', '#43365f', '#271e3d']) +
        k.gradient('rooster', ['#ffffff', '#fdf3e6', '#e2c3b4']) +
        k.gradient('hare', ['#ffffff', '#f7f0f7', '#d6c8de']);
      // Who starts when, and who is out of breath when. The donkey is never silent. Before the last cry they
      // hold back for a moment.
      const starts = [-1, 0.05, 0.115, 0.18];
      const stops = [2, 0.96, 0.935, 0.91];
      const [ties, breath, bursts] = [0.29, 0.745, 0.79];
      const dip = k.hold(t, breath, breath + 0.02, bursts - 0.012, bursts);
      const on = (i) =>
        k.ramp(t, starts[i], starts[i] + 0.022) *
        (1 - k.ramp(t, stops[i], stops[i] + 0.022)) *
        (1 - 0.55 * dip);
      const last = k.hold(t, bursts - 0.004, bursts + 0.004, 0.88, 0.905);
      // How wide the mouths are: hee-haw, woof, a long meow, cock-a-doodle-doo.
      const voice = (i, pace, soft) =>
        on(i) * Math.max(last, soft + (1 - soft) * (0.5 + 0.5 * k.swing(t - starts[i], pace, 0.2)));
      const [hee, woof, meow, crow] = [
        voice(0, 13, 0.35),
        voice(1, 21, 0.15),
        voice(2, 9, 0.7),
        voice(3, 15, 0.3),
      ];
      const loud = [0, 1, 2, 3].reduce((sum, i) => sum + on(i), 0) / 4;
      const pops = starts.reduce((sum, at) => sum + k.beat(t, at, at + 0.06), 0);
      const blast = k.hold(t, bursts - 0.004, bursts + 0.004, 0.86, 0.91);
      // Those who wait for their turn blink, each at its own time.
      const blinks = (at) => k.beat(t, at, at + 0.022);

      const star = (r, tone, count, more, turn) =>
        k.at(178, 168, crash(k, r, tone, count), {
          scale: 0.45 + 0.55 * loud + 0.06 * pops + 0.04 * more + 0.12 * blast,
          angle: turn,
        });
      const sway = loud * k.swing(t, 5);
      const tower = k.at(
        0,
        0,
        donkey(k, { cry: hee, flap: hee, look: [0, 0.1] }) +
          k.at(
            0,
            -133 - 5 * hee,
            dog(k, { cry: woof, flap: woof, look: [0, 0.1], blink: blinks(0.008) }) +
              k.at(
                0,
                -59 - 5 * woof,
                cat(k, { cry: meow, flap: k.swing(t, 6), blink: blinks(0.972) }) +
                  k.at(
                    0,
                    -48 - 3 * meow,
                    rooster(k, { cry: crow, flap: Math.abs(crow), blink: blinks(0.034) }),
                    {
                      angle: 4 * k.swing(t, 5, 0.3) * loud,
                    }
                  ),
                { angle: 3 * k.swing(t, 5, 0.2) * loud }
              ),
            { angle: 2.5 * k.swing(t, 5, 0.1) * loud }
          ),
        { angle: 1.6 * sway }
      );
      const bolts = range(12).map((i) => {
        const u = k.after(t, i / 12) / 0.11;
        if (u <= 0 || u >= 1) return '';
        return k.at(
          288 + 52 * u,
          [206, 142, 92, 176, 116][i % 5],
          k.line('M0 0L17-13L16 6L36-8', i % 2 ? 'gold' : 'red', 7),
          { opacity: 1 - k.ramp(u, 0.6, 1), angle: 12 - 14 * (i % 3) }
        );
      });

      const knot = k.ramp(t, ties + 0.03, ties + 0.085) * (1 - k.span(t, bursts, bursts + 0.01));
      const pain = t > starts[1] + 0.02 && t < bursts + 0.006;
      const shock = k.hold(t, bursts - 0.004, bursts + 0.008, 0.92, 0.96);
      const jolts = starts.reduce((sum, at) => sum + k.shake(t, at, at + 0.07, 2), 0);
      return (
        k.backdrop('dusk') +
        paints +
        // The star stands behind the horizon, like a sun that is much too loud.
        k.clip(
          'M0 0H480V298Q240 276 0 298Z',
          star(154, 'red', 13, hee + crow, 15 + 5 * k.swing(t, 6)) +
            star(124, 'gold', 11, woof + meow, 14 - 5 * k.swing(t, 6, 0.1))
        ) +
        k.shadow(178, 331, 100) +
        k.at(178, 330, tower, { scale: 0.95, sx: 1 - 0.025 * dip, sy: 1 + 0.03 * dip }) +
        bolts.join('') +
        k.shadow(404, 324, 50) +
        k.at(
          404 + 1.5 * loud * k.swing(t, 60),
          322 - 9 * k.beat(t, starts[1], starts[1] + 0.05) - 12 * k.beat(t, bursts, bursts + 0.06),
          neighbour(k, {
            knot,
            pain,
            shock,
            holds: k.hold(t, starts[1], starts[1] + 0.045, 0.94, 0.985),
            spring:
              1.2 * jolts +
              2.2 * k.shake(t, bursts, bursts + 0.1, 4) +
              1.1 * k.shake(t, ties + 0.09, ties + 0.16, 3),
            ties: k.hold(t, ties - 0.03, ties + 0.01, ties + 0.09, ties + 0.13),
          })
        )
      );
    },
  },

  // Whom nobody sees, nobody can embarrass. But then a chameleon is seen, and it goes red up to the tip of
  // its head, on a green leaf.
  'wstydzić się': {
    ms: 6500,
    still: 0.56,
    draw(t, k) {
      const [seen, blushes, leaves, cools] = [0.19, 0.25, 0.75, 0.86];
      const heat = k.ramp(t, blushes, 0.42) * (1 - k.ramp(t, cools, 0.98));
      const shy = k.ramp(t, blushes + 0.05, 0.4) * (1 - k.ramp(t, cools - 0.01, cools + 0.05));
      const cover = k.ramp(t, 0.32, 0.4) * (1 - k.ramp(t, cools - 0.02, cools + 0.05));
      const peek = k.hold(t, 0.5, 0.53, 0.63, 0.645) + k.hold(t, 0.81, 0.83, cools, cools + 0.04);
      const gape = k.hold(t, seen + 0.01, seen + 0.03, blushes + 0.04, 0.33);
      const shiver =
        2.4 * k.shake(t, 0.635, 0.72, 5) + 1.4 * k.hold(t, 0.4, 0.42, 0.47, 0.5) * k.swing(t, 45);
      const look = [
        track(k, t, [
          [0.01, 0],
          [0.03, -0.9],
          [0.08, -0.9],
          [0.1, 0.9],
          [0.3, 0.95],
          [0.5, 0.8],
          [0.8, 0.8],
          [0.9, 0],
        ]),
        track(k, t, [
          [0.12, 0],
          [seen, 0.5],
          [0.8, 0.5],
          [0.9, 0],
        ]),
      ];

      // The bird: lands, sees somebody, giggles, and has to go.
      const [lands, goes] = [k.ramp(t, 0.07, 0.15), k.ramp(t, leaves, leaves + 0.09)];
      const flaps = Math.max(1 - k.ramp(t, 0.13, 0.17), k.hold(t, leaves - 0.01, leaves, 1, 1.1));
      const giggle = k.hold(t, 0.59, 0.6, 0.68, 0.69);
      const start = k.beat(t, seen - 0.01, seen + 0.05);
      const away = 1 - lands + goes;
      const bird =
        away < 1
          ? k.at(
              408 + 146 * away,
              286 - 150 * away - 13 * start - 5 * giggle * Math.abs(k.swing(t, 26)),
              k.bird(0, 0, 84, {
                tone: 'blue',
                flip: goes < 0.01,
                wing:
                  flaps * (0.5 + 0.5 * k.swing(t, 30)) +
                  0.5 * giggle * (0.6 + 0.4 * k.swing(t, 26)),
                open: Math.max(giggle, k.hold(t, seen, seen + 0.01, 0.24, 0.26)),
                blink: giggle,
              }),
              { angle: -12 * away }
            )
          : '';
      const notes = k.hold(t, seen, seen + 0.02, 0.27, 0.29);

      const foliage = [
        [30, 330, -28, 260, 'pine'],
        [440, 330, 24, 260, 'pine'],
        [112, 316, -17, 290, 'leaf'],
        [338, 316, 19, 296, 'leaf'],
        [226, 310, 2, 278, 'leaf'],
      ].map(([x, y, angle, long, tone], i) =>
        k.at(x, y, greenery(k, long, tone), { angle: angle + 1.4 * k.swing(t, 1, 0.17 * i) })
      );
      return (
        k.backdrop('mint', { ground: 0 }) +
        foliage.join('') +
        k.line('M-20 316C120 300 340 324 500 294', '#7a4526', 30) +
        k.line('M-20 312C120 296 340 320 500 290', '#a9693a', 21) +
        k.at(
          220 + shiver,
          300,
          chameleon(k, { heat, cover, peek, shy, look, gape, blink: k.beat(t, 0.115, 0.145) }),
          {
            sy: 1 + 0.008 * k.swing(t, 3),
          }
        ) +
        bird +
        (notes > 0.01
          ? k.at(408, 147, k.exclaim(0, 0, 22, 'coral'), {
              scale: k.pop(t, seen, seen + 0.04) * notes,
            })
          : '')
      );
    },
  },

  // A present that cannot keep a secret, however well it is wrapped. The drill is happy to be here. The guest
  // is not so sure, and goes home, into its hat.
  wiertarka: {
    ms: 6500,
    still: 0.46,
    draw(t, k) {
      const paints = k.gradient('drillblue', ['#7ab8f5', '#3f86d8', '#2a5aa8']);
      const [pulls, rips, revs, again, wraps, done] = [0.16, 0.225, 0.35, 0.655, 0.9, 0.965];
      const [x, y, size] = [337, 320, 0.95];
      const open = t > rips && t < done;

      // The present cannot wait. Then it grows out of its paper, tries itself out, and wonders at its guest.
      const shiver =
        2.2 * k.hold(t, 0.04, 0.05, 0.09, 0.1) * k.swing(t, 55) +
        2.8 * k.hold(t, pulls, pulls + 0.02, rips - 0.005, rips) * k.swing(t, 60);
      const born = 0.86 + 0.14 * k.pop(t, rips, rips + 0.075);
      const revving =
        k.hold(t, revs, revs + 0.015, 0.43, 0.46) + k.hold(t, again, again + 0.015, 0.72, 0.75);
      const jolt = 1.8 * revving * k.swing(t, 70);
      const turn = track(k, t, [
        [revs, 0],
        [0.45, 7],
        [again, 7],
        [0.74, 13],
      ]);
      const look = [
        track(k, t, [
          [0.29, 0],
          [0.32, -0.9],
          [0.86, -0.9],
          [0.89, 0],
        ]),
        track(k, t, [
          [0.29, 0],
          [0.32, 0.8],
          [0.86, 0.8],
          [0.89, 0],
        ]),
      ];

      // The paper flies off in pieces, and in the end a new sheet rolls over everything.
      const pieces = [
        [-262, -196, -90, -120],
        [-200, -186, -60, -170],
        [-120, -206, -20, -190],
        [-40, -196, 10, -160],
        [40, -206, 50, -180],
        [92, -190, 60, -130],
        [48, -70, 100, -60],
        [90, -26, 80, -10],
        [30, -110, 0, 0, -122],
        [10, -26, 0, 0, -58],
      ].map(([from, up, dx, dy, lies], i) => {
        const u = k.span(t, rips, rips + 0.13 + 0.012 * (i % 4));
        const gone = k.ramp(t, 0.86, 0.9);
        if (u <= 0 || gone >= 1 || (u >= 1 && !lies)) return '';
        const [px, py] = lies
          ? [k.lerp(from, lies, u), k.lerp(up, 4 + 3 * (i % 2), u * u) - 90 * Math.sin(Math.PI * u)]
          : [from + dx * u, up + dy * Math.sin(1.95 * u) + 260 * u * u];
        return k.at(px, py, scrap(k, i), {
          angle: (i % 2 ? 260 : -230) * u + 20 * i,
          scale: lies ? 0.86 * (1 - gone) : 1.05,
          opacity: lies ? 1 : 1 - k.ramp(u, 0.7, 1),
        });
      });
      const band = (px, top, bottom, wide) =>
        k.solid(k.pill(px, (top + bottom) / 2, wide, bottom - top, 4), 'red', [3, 2]);
      const present = wrapped(k) + band(-226, -216, -163, 18) + band(76, -250, -136, 22);
      const edge = k.lerp(-378, 176, k.ramp(t, wraps, done));
      const sheet =
        t > wraps && open
          ? k.clip(k.d`M-380 -262H${edge}V12H-380Z`, present) +
            k.solid(k.pill(edge, -120, 30, 280, 13), 'plum', [8, 3]) +
            k.line(k.d`M${edge - 6} -246V-150`, '#e9d6ff', 5, 0.6)
          : '';

      // The guest is glad, and pulls. When it hears what it is, it goes home, into its hat.
      const pulling = k.hold(t, 0.12, pulls, rips, rips + 0.01);
      const hides = track(k, t, [
        [revs + 0.03, 0],
        [revs + 0.06, 0.06],
        [again + 0.01, 0.06],
        [again + 0.03, 1],
        [0.83, 1],
        [0.88, 0],
      ]);
      const shock = k.hold(t, revs + 0.01, revs + 0.02, again + 0.02, again + 0.03);
      const claps = Math.abs(Math.sin(4 * Math.PI * k.span(t, 0, 0.09)));
      const hop =
        20 * claps +
        14 * k.beat(t, rips + 0.02, rips + 0.09) +
        24 * k.beat(t, revs + 0.005, revs + 0.055);
      const [gx, gy] = [94, 320];
      const tremble = 1.5 * k.hold(t, revs + 0.05, revs + 0.06, 0.78, 0.83) * k.swing(t, 45);
      const beak = [gx + 5 - 12 * pulling, gy - 37 - hop];
      const [bx, by] = [x + size * -226, y - size * 164];
      const loose = 1 - pulling;
      // It is let down when the paper is on again.
      const falls = t > done ? k.ramp(t, done, 0.985) : 1;
      const [ex, ey] = [
        k.lerp(bx, beak[0] + 38 * loose, falls),
        k.lerp(by, beak[1] + 12 * loose, falls),
      ];
      const tail = k.d`M${bx + shiver} ${by}C${bx - 6 * loose} ${k.lerp(by, by + 40, falls)} ${k.lerp(bx, beak[0] + 14 + 30 * loose, falls)} ${k.lerp(by, beak[1] - 34 + 10 * loose, falls)} ${ex} ${ey}`;
      const flap = k.swing(t, 2);
      const puffed = open ? k.ramp(edge, 40, 110) : 1;
      return (
        k.backdrop('peach') +
        paints +
        k.at(
          x - 60,
          y - 165,
          k.burst(0, 0, 170, k.span(t, rips, 0.35), { count: 16, tone: '#fff3c4', width: 15 })
        ) +
        k.shadow(x + 48, y + 2, 88) +
        k.at(
          x + 48 + shiver + jolt,
          y,
          k.at(
            -50,
            0,
            (open
              ? drill(k, {
                  turn,
                  look,
                  awake:
                    k.ramp(t, rips + 0.03, rips + 0.055) *
                    (1 - k.beat(t, 0.56, 0.59) - k.beat(t, 0.8, 0.83)),
                  joy: revving > 0.5 ? 1 : 0,
                  worry: k.hold(t, 0.47, 0.5, 0.63, again) + k.hold(t, 0.76, 0.78, 0.87, 0.89),
                }) +
                band(76, -235, -143, 20) +
                sheet
              : present) +
              k.at(76, -236 - 10 * puffed, ribbons(k, flap + 0.4 * shiver), { scale: 0.92 })
          ),
          { scale: size * (open ? born : 1), sy: 1 + 0.012 * k.swing(t, 3) }
        ) +
        k.at(x, y, pieces.join('')) +
        k.shadow(gx, gy + 2, 42, 1 - hop / 60) +
        k.at(
          gx + tremble,
          gy - hop,
          guest(k, {
            hides,
            joy: (t > 0.015 && t < 0.1) || (t > rips && t < revs) ? 1 : 0,
            shock,
            wing:
              0.6 * claps +
              k.hold(t, rips + 0.01, rips + 0.03, 0.84, 0.88) *
                (1 - 0.35 * k.hold(t, revs, revs + 0.02, 0.6, 0.65)),
            look: [0.8, -0.8],
          }),
          { angle: -13 * pulling }
        ) +
        (open ? '' : k.line(tail, 'red', 8))
      );
    },
  },

  // Its bowl is its head, so that is where the headphones go. And off it dances, sideways, with every
  // pebble. The neighbours do not hear a thing.
  słuchawki: {
    ms: 6000,
    still: 0.455,
    draw(t, k) {
      const paints =
        k.gradient('crab', ['#ff9f7c', '#f4694a', '#c2392b']) +
        k.gradient('water', ['#a9e4f7', '#5cb8ea', '#3a8fd4'], 'x2="0" y2="1"');
      const [lands, ends] = [0.17, 0.87];
      const kick = bass.reduce((sum, at) => sum + k.beat(t, at - 0.018, at + 0.056), 0);
      const party =
        k.ramp(t, lands + 0.05, lands + 0.12) * (1 - k.ramp(t, ends - 0.03, ends + 0.02));
      const gape = k.hold(t, lands, lands + 0.012, lands + 0.045, lands + 0.08);
      const sways = k.swing((t - bass[0]) / 0.16, 1, 0.22);

      // They come down wide open, close with a snap, and in the end somebody lifts them off, but not far.
      const away = 1 - k.ramp(t, 0.05, lands) + k.ramp(t, ends + 0.03, 0.985);
      const open = 1 - k.pop(t, lands, lands + 0.05) + k.ramp(t, ends, ends + 0.035);
      const snap = k.shake(t, lands, lands + 0.12, 2);

      // One somersault for the high note.
      const flip = k.ramp(t, 0.625, 0.715);
      const jump = k.beat(t, 0.6, 0.735);
      const down = 1 - k.ramp(t, lands + 0.04, lands + 0.1) + k.ramp(t, ends + 0.02, 0.96);
      const dancer = crab(k, {
        up: [0.5 + 0.5 * sways, 0.5 - 0.5 * sways].map((lift) => k.lerp(lift, 1, jump)),
        snip: [0, 1].map((i) => party * (1 - Math.min(1, kick)) * (i ? 0.9 : 1)),
        rest: 1 - k.hold(t, lands, lands + 0.03, ends, ends + 0.06),
        step: party * k.swing(t, 25) + 0.5 * down * k.beat(t, 0.02, 0.06),
        rise: Math.max(gape, 0.3 * k.hold(t, 0.05, 0.1, lands, 0.2)) - 0.35 * down,
        look: [
          0.1 - 0.3 * down,
          k.lerp(0.1, -0.8, k.hold(t, 0.03, 0.08, lands, 0.2) + k.hold(t, ends, 0.9, 0.96, 1)),
        ],
        lid: 0.45 * down * (1 - gape),
        joy: party > 0.6 ? 1 : 0,
        sing: party * (0.45 + 0.55 * Math.min(1, kick)),
      });
      const [cx, cy] = [13 * sways * party, 92 - 9 * kick * party - 40 * jump];

      // With every snap of its claws a note goes up in a bubble, and pops where the water ends.
      const songs = range(7).map((i) => {
        const u = k.span(t, bass[i] + 0.02, bass[i] + 0.17);
        const side = i % 2 ? 1 : -1;
        const [x, y] = [side * (70 - 10 * u) + 3 * k.swing(u, 1.5), 8 - 54 * u];
        const pops = k.span(u, 0.86, 1);
        if (u <= 0 || u >= 1) return '';
        if (pops > 0)
          return k.burst(x, y, 15, 0.1 + 0.85 * pops, { count: 6, tone: '#ffffff', width: 4 });
        const size = k.pop(u, 0, 0.4) * (0.8 + 0.1 * (i % 3));
        return k.at(
          x,
          y,
          k.oval(0, 0, 17, 17, '#ffffff', 0.5) +
            k.note(0, 1, 9.5, ['wine', 'navy', 'plum'][i % 3], i % 2 === 0) +
            k.line('M-10-6Q-7-11-2-12', '#ffffff', 3.4),
          { scale: size }
        );
      });
      const stones = (front) =>
        pebbles
          .filter(([, y]) => y > 95 === front)
          .map(([x, y, w, tone, hop]) =>
            k.at(
              x,
              y - 13 * hop * kick,
              k.solid(k.pill(0, 0, 1.55 * w, 1.1 * w, 0.55 * w), tone, 2.4),
              { angle: 30 * hop * kick }
            )
          )
          .join('');
      // It sighs, before.
      const sigh = k.span(t, 0.005, 0.13);
      const inside =
        stones(false) +
        (sigh > 0 && sigh < 1
          ? k.at(
              26 + 4 * k.swing(sigh, 1.5),
              44 - 88 * sigh,
              k.oval(0, 0, 8, 8, '#ffffff', 0.55) + k.line('M-4-2Q-3-5 0-5', '#ffffff', 2.6),
              { scale: k.pop(sigh, 0, 0.3) * (1 - k.span(sigh, 0.94, 1)) }
            )
          : '') +
        songs.join('') +
        k.at(cx, cy - 38, k.at(0, 38, dancer, { scale: 0.94 }), {
          angle: 7 * sways * party + 360 * flip,
        }) +
        stones(true);
      return (
        k.backdrop('rose') +
        paints +
        k.shadow(240, 324, 100) +
        k.at(
          240,
          320,
          k.at(
            0,
            -106,
            bowl(k, {
              level: -46,
              wave: 5 * k.swing(t, 6) * party,
              inside,
              beat: Math.min(1, kick),
            })
          ),
          {
            sx: 1 + 0.018 * kick - 0.03 * snap,
            sy: 1 - 0.022 * kick + 0.03 * snap,
          }
        ) +
        k.at(240, 214 - 112 * away, headphones(k, { open, kick }), {
          angle: 5 * away * k.swing(t, 2, 0.1),
        })
      );
    },
  },
};
