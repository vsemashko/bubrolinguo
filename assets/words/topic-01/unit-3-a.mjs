/** Unit 3: asking what somebody means and clearing it up. */

/** A pop with half the spring, for things that would jump off the stage. */
const calm = (pop) => Math.min(pop, 1 + 0.35 * (pop - 1));

/**
 * A bubble that grows out of a point, the mouth or the head. `box` is its middle, seen from there, and
 * its size.
 */
const bubble = (k, kind, { x, y }, box, art, scale, tone) =>
  k.at(x, y, k[kind](...box, art, { to: [0, 0], tone }), { scale });

/**
 * A wide cup of coffee around the middle of its coffee, 200 wide without the handle. `guest` is art
 * that swims in it: the near side of the cup lies over it.
 */
function coffee(k, guest = '') {
  const body = 'M-100 0A100 27 0 0 0 100 0C98 62 74 104 44 108Q0 113-44 108C-74 104-98 62-100 0Z';
  const band = 'M-110 32Q0 66 110 32V52Q0 88-110 52Z';
  return (
    k.oval(4, 116, 118, 17, '#4a1533', 0.16) +
    k.solid('M-112 104C-108 122-62 128 0 128C62 128 108 122 112 104Q0 122-112 104Z', 'teal', 5) +
    k.oval(0, 105, 112, 14, 'teal') +
    k.line('M86 22C130 4 142 74 70 78', '#2a848b', 19) +
    k.line('M88 19C124 6 134 62 74 70', '#5fc4bc', 6) +
    k.path('M-100 0A100 27 0 0 1 100 0A100 27 0 0 1-100 0Z', '#2a848b') +
    k.oval(0, 5, 91, 21.5, '#6b3820') +
    k.path('M-91 5A91 21.5 0 0 1 91 5A91 15 0 0 0-91 5Z', '#8d4f2b') +
    guest +
    k.solid(body, 'teal', 9) +
    k.clip(body, k.path(band, 'paper')) +
    k.line('M-98 3A98 27 0 0 0 98 3', '#c9f3ea', 5) +
    k.line('M-80 40Q-74 74-54 92', '#ffffff', 7, 0.5)
  );
}

/** Half of a swimming ring around 0 0: the far one lies behind the swimmer, the near one in front. */
function swimRing(k, near) {
  const way = near
    ? 'M-56 0C-56 28 56 28 56 0C52-4 38-4 34 0C32 9-32 9-34 0C-38-4-52-4-56 0Z'
    : 'M-56 0C-56-25 56-25 56 0C52 4 38 4 34 0C32-9-32-9-34 0C-38 4-52 4-56 0Z';
  const stripes = near
    ? 'M-44-8H-24L-20 30H-46ZM10 0H32L40 30H12Z'
    : 'M-46 8H-26L-20-30H-44ZM12 0H30L38-30H14Z';
  return k.solid(way, 'coral', 4) + k.clip(way, k.path(stripes, 'paper'));
}

/** A soft line through points. */
const curve = (k, points) =>
  points
    .slice(1)
    .map(([x, y], i) => {
      const [a, b] = points[i + 2] ?? [x, y];
      return k.d`Q${x} ${y} ${(x + a) / 2} ${(y + b) / 2}`;
    })
    .reduce((way, step) => way + step, k.d`M${points[0][0]} ${points[0][1]}`);

/** A chubby fish around 0 0, 130 long with its tail, that looks to the right. `mood` is 1 glad … -1 sad. */
function fish(k, tone, { wag = 0, mood = 1, stripes = false } = {}) {
  const body = 'M-48 2C-38-36 6-46 36-24C54-10 54 14 36 26C6 44-38 36-48 2Z';
  const deep = { orange: '#d66f22', blue: '#3263ae', teal: '#2a848b' }[tone];
  const tail = 'M4 0C-14-8-22-34-38-34C-50-32-40-10-42 0C-40 10-50 34-38 34C-22 34-14 8 4 0Z';
  const band = (x) => k.d`M${x} -50Q${x + 13} 0 ${x} 50H${x + 15}Q${x + 28} 0 ${x + 15} -50Z`;
  return (
    k.at(-42, 1, k.solid(tail, tone, 4), { sx: 1 - 0.22 * Math.abs(wag), angle: 9 * wag }) +
    k.path('M-22-26C-22-52 12-58 24-46C18-42 18-32 22-26Z', deep) +
    k.path('M-10 30C-14 46 2 52 12 46C8 40 10 34 14 30Z', deep) +
    k.solid(body, tone, 8) +
    (stripes ? k.clip(body, k.path(band(-26) + band(4), 'paper')) : '') +
    k.at(-8, 8, k.path('M6-6C-8-15-27-7-31 6C-20 17-2 15 7 7Q11 0 6-6Z', deep), {
      angle: 16 * wag,
    }) +
    k.oval(27, -8, 7.4, 8.8, '#33202a') +
    k.oval(29.6, -11.4, 2.8, 2.8, '#ffffff') +
    k.oval(22, 9, 6.5, 4.4, '#ff8f78', 0.7) +
    k.line(k.d`M34 ${11 - mood}Q40 ${11 + 6 * mood} 46 ${8 - 2 * mood}`, '#7a2c1c', 3.6)
  );
}

/** A tank of water, 420 × 278 around 238 176, with sand, weeds and bubbles. `life` swims in it. */
function aquarium(k, t, life) {
  const weed = (x, h, tone, shift) => {
    const blade = k.d`M-9 0C-24 ${-0.3 * h} 14 ${-0.5 * h} -4 ${-h}C26 ${-0.6 * h} -2 ${-0.3 * h} 12 0Z`;
    return k.at(x, 312, k.path(blade, tone), { angle: 4 * k.swing(t, 2, shift) });
  };
  const bubbles = [70, 336, 420].map((x, i) => {
    const u = k.after(2 * t, i / 3);
    const r = 4 + 2 * (i % 2);
    const place = [x + 5 * k.swing(u, 2), 270 - 180 * u];
    return k.oval(...place, r, r, '#ffffff', 0.7 * k.hold(u, 0, 0.1, 0.8, 1));
  });
  return (
    k.gradient('water', ['#b9eafa', '#8ed2f0', '#5fb2e0'], 'x2="0" y2="1"') +
    k.shadow(240, 312, 216) +
    k.path(k.pill(238, 176, 420, 278, 42), '#f4fcfe') +
    k.clip(
      k.pill(238, 176, 402, 260, 33),
      k.path('M20 20H460V80H20Z', '#fff4e6') +
        k.path('M20 62H460V92H20Z', '#dcf6fd') +
        k.path(k.d`M20 88Q130 ${83 + 3 * k.swing(t)} 238 88T460 88V330H20Z`, 'water') +
        weed(66, 104, 'leaf', 0) +
        weed(92, 66, 'pine', 0.2) +
        weed(410, 96, 'leaf', 0.4) +
        k.path('M20 288Q120 262 230 284T460 276V330H20Z', 'gold') +
        k.path('M20 300Q150 280 260 298T460 292V330H20Z', '#dc982c', 0.5) +
        life +
        bubbles.join('')
    ) +
    k.line('M52 118V176M52 198V206', '#ffffff', 9, 0.75)
  );
}

/** A rooster that stands at 0 0 and looks to the right, 200 high. `crow` 0…1 throws its head back. */
function rooster(k, { crow = 0, dazed = 0, sway = 0 } = {}) {
  const plume = 'M10 6C2-40-6-82-34-92C-60-100-78-76-74-48C-63-65-48-62-40-47C-27-25-26-2-14 20Z';
  const feather = (angle, long, tone) =>
    k.at(-44, -72, k.path(plume, tone) + k.line('M-4 2C-10-32-20-66-40-76', '#ffffff', 4, 0.22), {
      angle: angle + 3 * sway,
      scale: long,
    });
  const leg = (x) =>
    k.line(k.d`M${x} -26V-4M${x - 11} 0L${x} -5L${x + 15} 0M${x} -5L${x + 4} 1`, '#d98a26', 6.5);
  const body =
    'M8-124C22-132 52-130 62-112C78-66 56-20 6-18C-42-17-70-48-62-86C-56-100-40-92-24-98C-8-104 0-114 8-124Z';
  const wing =
    'M34-80C38-54 12-38-14-41C-20-34-34-36-36-45C-46-44-53-53-48-62C-56-67-53-79-43-80C-22-100 28-102 34-80Z';
  const cape = (low) =>
    k.path(
      k.d`M4-128C20-140 54-138 62-122C70-104 74-90 72 ${-76 + low}L58 ${-86 + low}L50 ${-66 + low}L36 ${-82 + low}L22 ${-62 + low}L12 ${-82 + low}L-4 ${-68 + low}L-8 ${-90 + low}C-4-104 0-116 4-128Z`,
      low ? 'orange' : 'gold'
    );
  const beak =
    k.path('M54-158C66-168 84-162 96-150C84-146 68-146 54-148Z', 'gold') +
    k.at(56, -150, k.path('M0-2L32 0C24 12 8 14-2 10Z', '#dc982c'), { angle: 34 * crow });
  const shut = 'M34-162Q42-172 50-162';
  const eye =
    dazed || crow > 0.5
      ? k.line(dazed ? 'M36-170L46-160M46-170L36-160' : shut, '#33202a', 4.5)
      : k.oval(42, -164, 6, 7, '#33202a') + k.oval(44, -167, 2.2, 2.2, '#ffffff');
  const head =
    k.path('M8-176C-6-196 12-208 22-196C22-216 46-216 46-196C58-206 72-190 60-174L34-164Z', 'red') +
    k.at(60, -146, k.path('M-6 0C-14 14-8 32 2 32C12 32 14 14 6 0Z', 'red'), {
      angle: -14 * crow,
    }) +
    k.solid('M2-126C-2-156 6-184 34-184C62-184 70-158 66-124C46-112 20-112 2-126Z', 'coral', 6) +
    (crow > 0.1 ? k.path('M56-156L82-144L58-136Z', '#7a2430') : '') +
    beak +
    k.oval(32, -148, 7, 5, '#ffb08f', 0.8) +
    eye;
  return (
    feather(34, 1.02, 'pine') +
    feather(14, 1.1, 'teal') +
    feather(-8, 1.04, 'leaf') +
    feather(-32, 0.9, 'teal') +
    leg(-8) +
    leg(24) +
    k.solid(body, 'coral', 9) +
    k.solid(wing, 'wine', 5) +
    k.line('M-30-52Q-14-52-4-60M-40-68Q-24-66-14-74', '#d97a6c', 3.5, 0.7) +
    k.at(30, -118, k.at(-30, 118, cape(8) + cape(0) + head), { angle: -24 * crow })
  );
}

/** Locks of hair all around 0 0, from the roots at r to the tips at far. The tips hang down a little. */
function locks(k, count, r, far) {
  const at = (turn, reach) => {
    const angle = 2 * Math.PI * turn;
    return k.d`${reach * Math.sin(angle)} ${-reach * Math.cos(angle)}`;
  };
  const lock = (_, i) => {
    const [from, to] = [(i - 0.5) / count, (i + 0.5) / count];
    const tip = i / count + 0.05 * Math.sin((2 * Math.PI * i) / count);
    const long = far * (i % 2 ? 0.93 : 1.03);
    return `Q${at(from + 0.12 / count, 0.86 * long)} ${at(tip, long)}Q${at(to - 0.12 / count, 0.86 * long)} ${at(to, r)}`;
  };
  return `M${at(-0.5 / count, r)}${Array.from({ length: count }, lock).join('')}Z`;
}

/** A mane around the face at 0 0. What wears it is drawn before and gets its face again. */
const mane = (k) => {
  const ear = (side) =>
    k.solid(k.disc(27 * side, -35, 12), 'orange', 3) + k.path(k.disc(27 * side, -34, 6), '#b34a18');
  return (
    k.path(locks(k, 15, 40, 57), '#b9510f') +
    ear(-1) +
    ear(1) +
    k.path(locks(k, 13, 33, 48), 'orange') +
    k.path(locks(k, 11, 25, 37), 'gold')
  );
};

/** The customer, 100 high with the feet at 0 0, with the hair of a lion. */
const lionBird = (k) =>
  k.bird(0, 0, 100, { tone: 'sky' }) +
  k.at(
    15,
    -64,
    mane(k) +
      k.solid(k.disc(0, 0, 27), 'sky', 4) +
      k.path('M20-7Q36-9 49 1Q34 8 19 7Z', '#d66f22') +
      k.path('M19-8Q38-11 49 1Q34 3 19 2Z', 'orange') +
      k.oval(4, -8, 6.6, 7.6, '#33202a') +
      k.oval(6.4, -10.6, 2.4, 2.4, '#ffffff') +
      k.oval(-5, 7, 6.5, 4.6, '#ff8f78', 0.7)
  );

/** The head of a lion around 0 0, 110 wide. */
const lion = (k) =>
  mane(k) +
  k.solid(
    'M0-27C20-27 27-14 26 2C25 18 14 27 0 27C-14 27-25 18-26 2C-27-14-20-27 0-27Z',
    '#ffd27a',
    4
  ) +
  k.path(k.disc(-7, 12, 9) + k.disc(7, 12, 9), 'paper') +
  k.path('M-7 1H7Q4 9 0 9Q-4 9-7 1Z', '#7a2c1c') +
  k.path(k.disc(-11, -6, 3.8) + k.disc(11, -6, 3.8), '#33202a');

/** Scissors around their screw at 0 0, with the points up, 110 long. `open` 0…1. */
function scissors(k, open) {
  const half = (side) =>
    k.at(
      0,
      0,
      k.line(k.d`M0 0Q${side * 2} 14 ${side * -6} 20`, 'coral', 8) +
        k.line(k.disc(side * -11, 33, 12), 'coral', 7.5) +
        k.solid(
          k.d`M${side * -6} 8C${side * -8}-20 ${side * -5}-48 ${side * 2}-68C${side * 9}-46 ${side * 9}-16 ${side * 6} 8Z`,
          'steel',
          3
        ),
      { angle: side * (5 + 15 * open) }
    );
  return half(-1) + half(1) + k.oval(0, 0, 5, 5, 'gold');
}

/** The head of a cow around 0 0, 130 wide. `chew` -1…1 moves its jaw to the side. */
function cow(k, chew = 0) {
  const face = 'M0-52C28-52 42-34 40-8C39 8 34 20 32 32H-32C-34 20-39 8-40-8C-42-34-28-52 0-52Z';
  const ear = (side) =>
    k.at(
      side * 38,
      -26,
      k.path('M0-10C18-24 42-20 48-6C42 12 18 16 0 8Z', side < 0 ? 'navy' : 'paper') +
        k.path('M8-6C20-14 32-12 38-4C32 5 18 8 8 5Z', 'pink'),
      { sx: side, angle: side * 8 }
    );
  const horn = (side) =>
    k.path(
      k.d`M${side * 14}-46C${side * 12}-66 ${side * 24}-78 ${side * 36}-80C${side * 32}-68 ${side * 34}-56 ${side * 30}-42Z`,
      'gold'
    );
  const eye = (x) => k.oval(x, -14, 6, 7.4, '#33202a') + k.oval(x + 2, -17, 2.3, 2.3, '#ffffff');
  return (
    ear(-1) +
    ear(1) +
    horn(-1) +
    horn(1) +
    k.solid(face, 'paper', 6) +
    k.clip(face, k.path('M-50-60H-4C6-40-2-22-10-8C-18 6-34 6-50 2Z', 'navy')) +
    k.path('M-16-50C-12-64 14-64 18-50C10-40 6-46 0-38C-6-46-12-40-16-50Z', 'navy') +
    k.oval(-20, -14, 10, 11, 'paper') +
    eye(-19) +
    eye(19) +
    k.at(
      3 * chew,
      34 + 1.5 * Math.abs(chew),
      k.line('M20 8Q44 4 52-14', 'leaf', 4.5) +
        k.path(k.scallop(53, -18, 10, 6), '#ffffff') +
        k.path(k.disc(53, -18, 4.5), 'gold') +
        k.solid(
          'M0-20C26-20 42-12 41 3C40 18 22 24 0 24C-22 24-40 18-41 3C-42-12-26-20 0-20Z',
          'pink',
          5
        ) +
        k.oval(-15, -4, 5, 6.5, '#a8485f') +
        k.oval(15, -4, 5, 6.5, '#a8485f') +
        k.line('M-14 13Q2 19 20 9', '#a8485f', 4)
    )
  );
}

/** A striped nightcap for a bird of 100 that stands at 0 0. Its tip hangs down behind, `sway` moves it. */
function nightcap(k, tone, sway = 0) {
  const tip = [-74 - 4 * sway, -88 + 6 * sway];
  const way = k.d`M36-90C38-120 18-140-10-140C-44-140-68-126 ${tip[0]} ${tip[1]}C-61-107-46-114-32-98L-32-86Z`;
  const stripes =
    'M32-144C22-126 20-110 24-84M4-148C-6-130-8-112-4-84M-25-146C-37-128-37-110-33-88M-53-142C-59-128-57-112-50-100';
  return (
    k.solid(way, tone, 6) +
    k.clip(way, k.line(stripes, 'paper', 9, 0.85)) +
    k.solid(k.disc(...tip, 12), 'paper', 4) +
    k.at(2, -91, k.solid(k.pill(0, 0, 82, 20, 10), 'paper', 5), { angle: 6 })
  );
}

/** The arch under a bridge: how far it is below the deck at x, from its top at 0 to its foot at 176. */
const arch = (x) => 190 - 158 * Math.sqrt(Math.max(0, 1 - (x / 176) ** 2));

/**
 * Half of a bridge whose free end is at 0 0. `side` -1 comes from the left, 1 from the right.
 * `drops` tells for its last three stones, the free end last, how far each one is from its place.
 */
function halfBridge(k, side, drops) {
  const stone = (from, to) => {
    const [a, b, middle] = [from, to, (from + to) / 2].map((x) => side * x);
    const low = 2 * arch((from + to) / 2) - (arch(from) + arch(to)) / 2;
    return (
      k.solid(k.d`M${a} 0H${b}V${arch(to)}Q${middle} ${low} ${a} ${arch(from)}Z`, 'teal', 5) +
      k.solid(k.pill(middle, -4, to - from - 1, 18, 5), 'paper', 4)
    );
  };
  const rail = (from, to, posts) =>
    k.line(
      posts.map((x) => k.d`M${side * x}-12V-50`).join('') + k.d`M${side * from}-52H${side * to}`,
      'wine',
      7
    );
  const pier = k.d`M${side * 132} 0H${side * 270}V200H${side * 176}Q${side * 172} 120 ${side * 132} ${arch(132)}Z`;
  const last = drops.map((y, i) => {
    const x = 88 - 44 * i;
    return Math.abs(y) < 200 && k.at(0, y, rail(x, x + 44, [x + 22]) + stone(x, x + 44));
  });
  return (
    rail(132, 270, [150, 194]) +
    k.solid(pier, 'teal', 6) +
    k.solid(k.pill(side * 202, -4, 140, 18, 5), 'paper', 4) +
    last.filter(Boolean).join('')
  );
}

/** A part of a leg from [x, y, half its width] to another one, round at both ends. */
const bone = (k, [ax, ay, ar], [bx, by, br]) => {
  const far = Math.hypot(bx - ax, by - ay) || 1;
  const [nx, ny] = [(by - ay) / far, (ax - bx) / far];
  return k.d`M${ax + nx * ar} ${ay + ny * ar}L${bx + nx * br} ${by + ny * br}A${br} ${br} 0 0 1 ${bx - nx * br} ${by - ny * br}L${ax - nx * ar} ${ay - ny * ar}A${ar} ${ar} 0 0 1 ${ax + nx * ar} ${ay + ny * ar}Z`;
};

/**
 * A frog that sits at 0 0 and looks to the right, 100 high. `leap` 0…1 stretches it in the air,
 * `blink` shuts its eyes, `croak` 0…1 blows up its throat.
 */
function frog(k, { leap = 0, blink = 0, croak = 0 } = {}) {
  const at = (sits, flies) => sits.map((v, i) => k.lerp(v, flies[i], leap));
  // A foot with three toes and the skin between them, its heel at 0 0.
  const foot = (tone, web, x, y, angle, size = 1) =>
    k.at(
      x,
      y,
      k.path('M-3-4L27-10Q25-4 33 0Q25 3 26 9L-3 4Z', web) +
        k.line('M0 0L26-9M0 0L33 0M0 0L25 8', tone, 6.5) +
        k.path(k.disc(27, -9.5, 5) + k.disc(34, 0, 5) + k.disc(26, 8.5, 5), tone),
      { angle, scale: size, sy: k.lerp(0.62, 1, leap) }
    );
  const hind = (tone, web, sits, flies) => {
    const [hip, knee, heel] = [0, 1, 2].map((i) => at(sits[i], flies[i]));
    return (
      foot(web, tone, heel[0], heel[1], k.lerp(0, 186, leap)) +
      k.solid(bone(k, knee, heel), tone, 3) +
      k.solid(bone(k, hip, knee), tone, 4)
    );
  };
  const fore = (tone, web, shoulder, sits, flies) => {
    const [elbow, wrist] = [0, 1].map((i) => at(sits[i], flies[i]));
    return (
      foot(web, tone, wrist[0], wrist[1], k.lerp(8, -14, leap), 0.62) +
      k.solid(bone(k, elbow, wrist), tone, 2) +
      k.solid(bone(k, shoulder, elbow), tone, 2.5)
    );
  };
  const body = 'M-55-26C-58-54-28-80 12-84C46-88 70-72 71-47C71-24 44-5 8-4C-28-3-53-8-55-26Z';
  const eye = (x, y) =>
    k.solid(k.disc(x, y, 18), 'frog', 4) +
    (blink > 0.5
      ? k.line(k.d`M${x - 8} ${y + 2}Q${x} ${y - 8} ${x + 9} ${y + 2}`, '#1f3b32', 4.8)
      : k.path(k.disc(x + 1.5, y - 0.5, 13), '#fffdf4') +
        k.path(k.disc(x + 5, y - 0.5, 8), '#26303a') +
        k.path(k.disc(x + 7.6, y - 4, 2.9), '#ffffff'));
  const skin =
    k.gradient('frog', ['#b9ea8f', '#69c06b', '#38935e']) +
    k.gradient('frog-far', ['#5fae68', '#3f8f5c', '#2b6d4c']);
  // Hip, knee and heel, then elbow and wrist: how it sits and how it flies.
  const far =
    hind(
      'frog-far',
      '#2f7d52',
      [
        [-12, -24, 17],
        [20, -35, 11],
        [-20, -8, 7],
      ],
      [
        [-22, -20, 16],
        [-64, -6, 10],
        [-100, 12, 6],
      ]
    ) +
    fore(
      'frog-far',
      '#2f7d52',
      [22, -26, 8],
      [
        [34, -17, 6.5],
        [27, -5, 5.5],
      ],
      [
        [46, -22, 6],
        [70, -31, 4.5],
      ]
    );
  const near =
    hind(
      'frog',
      '#58b566',
      [
        [-24, -26, 21],
        [7, -38, 13],
        [-30, -8, 7.5],
      ],
      [
        [-28, -30, 18],
        [-74, -27, 11],
        [-114, -12, 6.5],
      ]
    ) +
    fore(
      'frog',
      '#58b566',
      [32, -26, 8.5],
      [
        [46, -17, 7],
        [40, -4, 6],
      ],
      [
        [58, -30, 6.5],
        [84, -43, 5],
      ]
    );
  return (
    skin +
    far +
    eye(47, -84) +
    (croak > 0.02 ? k.solid(k.disc(52, -32, 25 * croak), '#d9f2b0', 4, '#6fa65a') : '') +
    k.solid(body, 'frog', 7) +
    k.clip(body, k.path('M82-50C56-33 24-37 11-23C1-11 4 0 10 4H76Z', '#eefad0', 0.95)) +
    eye(14, -87) +
    k.line('M17-54Q42-33 68-53', '#1f4a3a', 5) +
    k.oval(9, -59, 8, 5.4, '#ffa88f', 0.85) +
    k.path(k.disc(-30, -54, 6.5) + k.disc(-13, -69, 5) + k.disc(-43, -40, 4), '#2f8a56', 0.45) +
    k.line('M-37-64Q-23-77-7-80', '#ffffff', 4.5, 0.4) +
    near
  );
}

/**
 * A page of the calendar that has got arms and legs, 200 high with its feet at 0 0. `lit` 0…1 gives it
 * its colours, `cheer` 0…1 throws its arms up, `mood` goes from -1 sad to 1 glad, `wake` 0…1 opens its
 * eyes.
 */
function livelyDay(k, date, { lit, cheer, mood, wake }) {
  const mix = (grey, colour) => k.blend(grey, colour, lit);
  const [cap, page, shoe] = ['cap', 'page', 'shoe'].map((name) => name + date);
  const paints =
    k.gradient(cap, [
      mix('#dfe6ea', '#ff9d7c'),
      mix('#b4c0cb', '#f0694b'),
      mix('#8795a7', '#cf4638'),
    ]) +
    k.gradient(page, [
      mix('#f3f7f6', '#fffefa'),
      mix('#e6edec', '#fff8ea'),
      mix('#cddad9', '#f7e6ca'),
    ]) +
    k.gradient(shoe, [
      mix('#a9b6c3', '#b84a46'),
      mix('#8b99aa', '#8f2c32'),
      mix('#6f7d90', '#681c2b'),
    ]);
  const limb = mix('#7f8da0', '#383d60');
  const leg = (side) =>
    k.line(k.d`M${26 * side} -44V-10`, limb, 12) +
    k.solid(k.pill(26 * side + 4, -8, 40, 17, 8.5), shoe, 3);
  // Down it hangs at the side, up it waves.
  const arm = (side) => {
    const to = [side * k.lerp(84, 100, cheer), k.lerp(-62, -160, cheer)];
    const bow = [side * k.lerp(88, 98, cheer), k.lerp(-96, -104, cheer)];
    return (
      k.line(k.d`M${60 * side} -98Q${bow[0]} ${bow[1]} ${to[0]} ${to[1]}`, limb, 11) +
      k.solid(k.disc(...to, 11), 'paper', 3)
    );
  };
  const eye = (x) =>
    wake > 0.2
      ? k.oval(x, -126, 7.6, 9.6 * wake, '#33202a') +
        k.oval(x + 2.6, -129.5, 2.7, 2.7 * wake, '#ffffff')
      : k.line(k.d`M${x - 8} -127Q${x} -120 ${x + 8} -127`, '#33202a', 4.4);
  const smile = k.line(
    k.d`M-11 ${-111 - 2 * mood}Q0 ${-110 + 9 * mood} 11 ${-111 - 2 * mood}`,
    '#33202a',
    4.4
  );
  const ring = (x) =>
    k.line(k.d`M${x} -202V-176`, '#7f8b9c', 10) + k.line(k.d`M${x - 1.5} -201V-179`, '#eef2f4', 4);
  return (
    paints +
    leg(-1) +
    leg(1) +
    arm(-1) +
    arm(1) +
    k.path(k.pill(0, -92, 118, 124, 12), mix('#9fb0b4', '#d9ab74')) +
    k.path(k.pill(0, -96, 125, 124, 13), mix('#bccacb', '#f0cf9e')) +
    k.solid(k.pill(0, -100, 132, 124, 14), page, 6) +
    k.oval(-40, -113, 9, 6, '#ff8f78', 0.25 + 0.45 * lit) +
    k.oval(40, -113, 9, 6, '#ff8f78', 0.25 + 0.45 * lit) +
    eye(-22) +
    eye(22) +
    smile +
    k.write(date, 0, -72, 58, mix('#93a1b1', '#383d60')) +
    k.solid(k.pill(0, -168, 142, 42, 15), cap, 6) +
    k.line('M-52-178H-24', '#fff6dc', 5, 0.65) +
    ring(-38) +
    ring(38)
  );
}

/** The edges of a road that comes from the horizon to the front, -1 on the left and 1 on the right. */
const roadside = (side) =>
  [
    [420, 199, 3],
    [424, 206, 9],
    [420, 220, 24],
    [390, 240, 42],
    [310, 264, 64],
    [222, 296, 94],
    [166, 338, 134],
    [150, 380, 164],
  ].map(([x, y, half]) => [x + side * half, y]);

export const pictures = {
  // He says "a small coffee". What he means is a coffee to swim in.
  'mieć na myśli': {
    ms: 6000,
    still: 0.8,
    draw(t, k) {
      const leaves = 1 - k.ramp(t, 0.93, 0.99);
      const says = calm(k.pop(t, 0.05, 0.14)) * leaves;
      const thinks = k.span(t, 0.27, 0.35);
      const grows = k.lerp(0.36, 1, k.pop(t, 0.42, 0.56));
      const dives = k.pop(t, 0.54, 0.68);

      const talks = t < 0.3 ? ['talk', k.span(t, 0.03, 0.27)] : ['rest', k.span(t, 0.3, 1)];
      const up = k.hold(t, 0.28, 0.36, 0.92, 0.98);
      const cat = { x: 92, y: 326, height: 184, gaze: { x: 0.9 * up, y: -0.7 * up } };
      const { voice } = k.face('rudek', ...talks, cat);

      const swims = k.lerp(0.44, 0.572, k.ramp(t, 0.6, 0.72)) + 0.004 * k.swing(t, 2);
      const low = 130 * (1 - calm(dives)) + 2 * k.swing(t, 3);
      const guest =
        dives &&
        k.clip(
          'M-140-200H140V6A91 21.5 0 0 1-91 6L-140 6Z',
          k.at(4, 2 + low, swimRing(k, false)) +
            k.actor('rudek', 'lesson_complete', swims, {
              ...{ x: 4, y: 70 + low, height: 178, shadow: 0 },
            }) +
            k.at(4, 2 + low, swimRing(k, true))
        );
      // He comes up like a whale, and the coffee flies.
      const splash = k.burst(0, -4, 84, k.span(t, 0.545, 0.67), {
        ...{ count: 9, from: -0.24, to: 0.24, tone: '#7b4326', width: 11 },
      });
      const pool = k.at(-7, -13, splash + coffee(k, guest || ''), { scale: 0.71 * grows });
      const small = k.at(-4, -12, coffee(k), { scale: 0.28 });
      // The cloud swells softly out of his head and wobbles before it is quiet.
      const swells = (1 - (1 - thinks) ** 3) * leaves;
      const wobble = 0.035 * k.shake(t, 0.33, 0.5, 2) + 0.006 * k.swing(t, 2);
      const thought = k.at(
        326,
        134,
        k.at(-326, -134, bubble(k, 'thought', { x: 64, y: 130 }, [262, 4, 304, 238], pool, 1)),
        { sx: 1 + wobble, sy: 1 - wobble }
      );
      return (
        k.backdrop('lilac') +
        k.actor('rudek', ...talks, cat) +
        k.at(64, 130, k.at(-64, -130, thought), { scale: swells }) +
        bubble(k, 'speech', voice, [84, 72, 104, 78], small, says)
      );
    },
  },

  // Every fish wants to be the one. The finger means the one with the stripes.
  'chodzi mi o': {
    ms: 6200,
    still: 0.84,
    draw(t, k) {
      const here = k.ramp(t, 0.02, 0.1) * (1 - k.ramp(t, 0.92, 0.99));
      const taps = k.beat(t, 0.12, 0.17);
      const pushes = calm(k.pop(t, 0.17, 0.3)) * (1 - k.ramp(t, 0.44, 0.56));
      const wrong = k.pop(t, 0.32, 0.39) * (1 - k.ramp(t, 0.45, 0.49));
      const no = k.shake(t, 0.31, 0.47, 2);
      const drawn = k.ramp(t, 0.59, 0.75);
      const glad = k.pop(t, 0.73, 0.82) * (1 - k.ramp(t, 0.9, 0.97));

      // Where the ring around the fish has got to. The finger draws it on the glass.
      const on = (u) => {
        const turn = 0.7 - 6.7 * u;
        return [176 + (100 + 8 * u) * Math.cos(turn), 172 + (72 + 6 * u) * Math.sin(turn)];
      };
      const dots = Array.from({ length: 21 }, (_, i) => on((drawn * i) / 20));
      const [px, py] = on(drawn);
      const draws = k.hold(t, 0.54, 0.585, 0.755, 0.81);
      const fades = 1 - k.ramp(t, 0.92, 0.97);
      const ring = drawn
        ? k.at(2, 4, k.line(curve(k, dots), '#1f5f94', 11, 0.28 * fades)) +
          k.line(curve(k, dots), 'paper', 11, fades)
        : '';

      const swim = (x, y, scale, art, flip) =>
        k.at(x, y, art, { sx: flip ? -scale : scale, sy: scale });
      const drift = (shift, far = 5) => far * k.swing(t, 1, shift);
      const wag = (shift, turns = 9) => k.swing(t, turns, shift);
      const others =
        swim(86 + drift(0.6), 262 + drift(0.5, 3), 0.44, fish(k, 'blue', { wag: wag(0.3) })) +
        swim(296 + drift(0.8), 106 + drift(0.2, 2), 0.36, fish(k, 'teal', { wag: wag(0.6) }), true);
      const one = fish(k, 'orange', { wag: wag(0, 10), stripes: true });
      // The fat one stays in its corner, unless somebody seems to point at it.
      const proud = [
        k.lerp(364, 190, pushes),
        k.lerp(146, 174, pushes) + drift(0.1, 4),
        k.lerp(0.8, 1.1, pushes),
      ];
      const mood = 1 - 2 * k.ramp(t, 0.32, 0.38) + 2 * k.ramp(t, 0.9, 1);
      const life =
        others +
        swim(188, 174 + drift(0.4, 3) - 5 * glad, 0.96 + 0.1 * glad, one) +
        swim(...proud, fish(k, 'blue', { wag: wag(0, 12), mood }), true);
      return (
        k.backdrop('peach') +
        aquarium(k, t, life) +
        k.at(proud[0] + 6, proud[1] - 78, k.cross(0, 0, 28), { scale: wrong }) +
        ring +
        k.hand(
          k.lerp(282, px + 3, draws) + 200 * (1 - here) - 10 * taps,
          k.lerp(226, py + 3, draws) + 170 * (1 - here) - 7 * taps,
          126,
          { whose: 'szarlotka', angle: -52 + 12 * no }
        )
      );
    },
  },

  // A rooster is an alarm clock. Who hits the one on the head silences the other too.
  czyli: {
    ms: 6400,
    still: 0.58,
    draw(t, k) {
      const both = k.hold(t, 0.49, 0.52, 0.67, 0.7);
      const crow = k.hold(t, 0.05, 0.08, 0.18, 0.21) + both;
      const ring = k.hold(t, 0.22, 0.25, 0.35, 0.38) + both;
      const equal = k.pop(t, 0.38, 0.48) * (1 - k.ramp(t, 0.94, 0.99));
      const down = k.span(t, 0.62, 0.7) ** 2 * (1 - k.ramp(t, 0.87, 0.94));
      const hit = k.span(t, 0.695, 0.71) * (1 - k.pop(t, 0.88, 0.97));
      const flat = { sx: 1 + 0.1 * hit, sy: 1 - 0.16 * hit };
      const shout = (from, x, y, r, a, b) =>
        [0, 1, 2]
          .map((i) => from + 0.055 * i)
          .map((at) =>
            k.burst(x, y, r, k.span(t, at, at + 0.075), {
              ...{ count: 3, from: a, to: b, tone: 'coral', width: 11 },
            })
          )
          .join('');
      const crows = (from) => shout(from, 188, 146, 46, 0.06, 0.3);
      const rings = (from) => shout(from, 386, 232, 94, -0.08, 0.08);
      const bar = (y) => k.solid(k.pill(0, y, 64, 23, 11.5), 'navy', 5);
      return (
        k.backdrop('mint') +
        crows(0.05) +
        crows(0.49) +
        rings(0.22) +
        rings(0.49) +
        k.shadow(134, 318, 66) +
        k.at(132, 318, rooster(k, { crow, dazed: hit > 0.5, sway: k.swing(t, 2) }), {
          ...flat,
          scale: 0.86,
        }) +
        k.shadow(386, 318, 70) +
        k.at(386, 316, k.clock(0, -86, 71, { hour: 6, minute: 0, bells: true, ring, t: 2 * t }), {
          ...flat,
        }) +
        k.at(266, 214 - 150 * (1 - Math.min(1, equal)), bar(-19) + bar(19), { scale: equal }) +
        k.hand(157, 160 - 230 * (1 - down), 118, {
          ...{ pose: 'grab', whose: 'rudek', angle: 180 },
        })
      );
    },
  },

  // The customer wants the hair of a lion. The hairdresser had better ask again: like this?
  'dobrze rozumiem, że': {
    ms: 6400,
    still: 0.7,
    draw(t, k) {
      const leaves = 1 - k.ramp(t, 0.93, 0.99);
      const wish = k.pop(t, 0.04, 0.12) * (1 - k.ramp(t, 0.27, 0.32));
      const asks = calm(k.pop(t, 0.3, 0.4)) * leaves;
      const mark = k.pop(t, 0.42, 0.52);
      const yes = k.pop(t, 0.58, 0.67) * leaves;
      const nod = k.beat(t, 0.56, 0.62) + k.beat(t, 0.62, 0.68);
      const snip = k.hold(t, 0.74, 0.77, 0.86, 0.9) * Math.abs(k.swing(t, 9));

      // He bends down to listen and to ask, and once it is agreed he winks and dances a little.
      const man = { x: 348, y: 320, height: 214, flip: true };
      const wink = k.hold(t, 0.72, 0.78, 0.87, 0.94);
      const says = ['welcome', 0.4261 + 0.074 * wink + 0.006 * k.swing(t, 2)];
      const lean =
        -3.5 * k.hold(t, 0.06, 0.13, 0.24, 0.3) -
        4 * k.hold(t, 0.33, 0.41, 0.54, 0.6) +
        2.2 * wink * k.swing(t, 9);
      const breath = 0.01 * k.swing(t, 3) - 0.025 * k.beat(t, 0.38, 0.46);
      const tilted = ({ x, y }) => {
        const [turn, dx, dy] = [(lean * Math.PI) / 180, x - man.x, (y - man.y) * (1 + breath)];
        return {
          x: man.x + dx * Math.cos(turn) - dy * Math.sin(turn),
          y: man.y + dx * Math.sin(turn) + dy * Math.cos(turn),
        };
      };
      const voice = tilted(k.face('dzejson', ...says, man).voice);
      // His paw moves a little when he winks, and the scissors have to follow.
      const paw = [k.lerp(0.4253, 0.4075, wink), -k.lerp(0.654, 0.6712, wink)];
      const barber =
        k.shadow(man.x, man.y, 70) +
        k.at(
          man.x,
          man.y,
          k.actor('dzejson', ...says, { ...man, x: 0, y: 0, shadow: 0 }) +
            k.at(paw[0] * man.height, paw[1] * man.height, scissors(k, 0.35 + 0.65 * snip), {
              ...{ angle: 8, scale: 0.95 },
            }),
          { angle: lean, sy: 1 + breath }
        );
      const chair =
        k.shadow(104, 322, 50) +
        k.at(50, 236, k.solid(k.pill(0, 0, 30, 96, 15), 'teal', 5), { angle: -9 }) +
        k.line('M104 290V314M80 318H128', 'steel', 11) +
        k.solid(k.pill(104, 290, 112, 20, 10), 'teal', 5);
      const cape = 'M-32-52Q8-32 47-50C58-24 64 0 60 13Q4 25-52 13C-54-4-46-32-32-52Z';
      const customer =
        k.bird(0, 0, 100, {
          tone: 'sky',
          open: Math.max(k.beat(t, 0.04, 0.2), nod),
          blink: k.beat(t, 0.46, 0.49) + k.beat(t, 0.86, 0.89),
        }) +
        k.solid(cape, 'paper', 8) +
        k.clip(cape, k.line('M-20-48L-34 30M8-40V34M36-48L50 30', '#8adccd', 7, 0.8)) +
        k.line('M-32-52Q8-32 47-50', '#42b0a9', 7);
      const beak = { x: 158, y: 214 };
      const like =
        k.at(-40, 53, lionBird(k), { scale: 0.96 }) +
        k.at(74, 0, k.question(0, 0, 38), {
          scale: mark,
          angle: 9 * k.shake(t, 0.46, 0.6, 2),
        });
      return (
        k.backdrop('rose') +
        chair +
        k.at(100, 276 - 8 * nod, customer, { scale: 0.94, angle: 5 * nod }) +
        barber +
        bubble(k, 'speech', voice, [150 - voice.x, 93 - voice.y, 240, 144], like, asks) +
        bubble(
          k,
          'speech',
          beak,
          [50, 26, 88, 78],
          k.at(0, 1, lion(k), { scale: 0.6 }),
          calm(wish)
        ) +
        bubble(k, 'speech', beak, [50, 25, 78, 66], k.check(0, 0, 25), yes)
      );
    },
  },

  // Kawa goes in at the ear, krowa comes out in the head.
  'przesłyszeć się': {
    ms: 6000,
    still: 0.78,
    draw(t, k) {
      const leaves = 1 - k.ramp(t, 0.93, 0.99);
      const said = calm(k.pop(t, 0.03, 0.12)) * leaves;
      const flies = k.ramp(t, 0.2, 0.37);
      const thinks = calm(k.pop(t, 0.38, 0.48)) * leaves;
      const turns = k.span(t, 0.48, 0.58);

      const dog = { x: 216, y: 334, height: 256 };
      const cup = k.at(-2.5, -11, coffee(k), { scale: 0.42 });
      const [fx, fy] = [k.lerp(90, 206, flies), k.lerp(78, 152, flies) - 60 * flies * (1 - flies)];
      const turned = turns < 0.5 ? cup : k.at(0, 9, cow(k, k.swing(t, 8)), { scale: 0.72 });
      const inside = k.at(0, 0, turned, {
        sx: Math.max(0.02, Math.abs(Math.cos(Math.PI * turns))),
      });
      return (
        k.backdrop('sky') +
        k.actor('szarlotka', 'hear', 2 * t, dog) +
        bubble(k, 'speech', { x: 2, y: 160 }, [88, -82, 140, 106], cup, said) +
        (flies > 0 && flies < 1
          ? k.at(fx, fy, cup, {
              scale: k.lerp(1, 0.2, flies),
              angle: 30 * k.swing(flies, 1.5),
            })
          : '') +
        bubble(k, 'thought', { x: 334, y: 194 }, [54, -104, 172, 146], inside, thinks, '#cfeed2')
      );
    },
  },

  // Two build one bridge, each as he has understood it.
  nieporozumienie: {
    ms: 6500,
    still: 0.76,
    draw(t, k) {
      const start = { left: 0.03, right: 0.075 };
      const steps = (who) => [0, 1, 2].map((i) => start[who] + 0.13 * i);
      // A stone comes from above, bounces once, and in the end falls into the water, the last one first.
      const drops = (who) =>
        steps(who).map((at, i) => {
          const u = k.span(t, at, at + 0.075);
          const sinks = k.span(t, 0.92 - 0.016 * i, 0.975 - 0.016 * i);
          const above =
            u < 0.6 ? 260 * (1 - (u / 0.6) ** 2) : 12 * Math.sin((Math.PI * (u - 0.6)) / 0.4);
          return 220 * sinks ** 2 - above;
        });
      // After each stone they hop on. When it all comes down, they hop back to where they began.
      const hop = (who) => {
        const u = steps(who).map((at) => [t, at + 0.055, at + 0.115]);
        const back = [t, 0.875, 0.935];
        return {
          gone: u.reduce((sum, one) => sum + k.ramp(...one) / 3, 0) * (1 - k.ramp(...back)),
          lift: u.reduce((sum, one) => sum + 20 * k.beat(...one), 0) + 40 * k.beat(...back),
        };
      };
      const [left, right] = [hop('left'), hop('right')];
      const sees = k.hold(t, 0.05, 0.12, 0.42, 0.48);
      const mood =
        0.4 * k.span(t, 0.5, 0.6) +
        0.03 * k.swing(t, 2) * k.hold(t, 0.6, 0.65, 0.78, 0.84) +
        0.6 * k.span(t, 0.85, 0.98);
      const act = t < 0.5 ? ['rest', k.span(t, 0, 0.5)] : ['try_again', mood];

      const crest = 'q15-9 30 0t30 0'.repeat(10);
      const wave = (y, tone, shift) =>
        k.path(k.d`M${60 * k.after(t, shift) - 90} ${y}${crest}V400H-90Z`, tone);
      return (
        k.backdrop('butter', { ground: 0, shape: false }) +
        k.path(k.disc(240, 196, 190), '#ffedba') +
        k.path(k.disc(240, 196, 138), '#ffdc83') +
        wave(304, 'sky', 0) +
        k.at(236, 250, halfBridge(k, -1, drops('left'))) +
        k.at(244, 184, halfBridge(k, 1, drops('right'))) +
        wave(322, 'blue', 0.5) +
        k.actor('teodor', ...act, {
          ...{ x: 74 + 94 * left.gone, y: 240, height: 162, lift: left.lift },
          gaze: { x: 0.8 * sees, y: -0.4 * sees },
        }) +
        k.actor('karolina', ...act, {
          ...{ x: 414 - 96 * right.gone, y: 174, height: 150, lift: right.lift },
          ...{ flip: true, gaze: { x: -0.8 * sees, y: 0.5 * sees } },
        })
      );
    },
  },

  // One talks about the stars. The front row has brought its nightcaps.
  wykład: {
    ms: 6500,
    still: 0.68,
    draw(t, k) {
      const bang = 0.875;
      const shows = 0.5 * k.ramp(t, 0, 0.24) + 0.2 * k.span(t, 0.24, 0.8) + 0.3 * k.ramp(t, 0.8, 1);
      // Who sits where, when each one falls asleep, and how it leans then.
      const row = [
        { x: 76, h: 102, tone: 'gold', at: 0.34, lean: 14, cap: 'blue' },
        { x: 187, h: 76, tone: 'sky', at: 0.42, lean: -9, cap: 'coral' },
        { x: 304, h: 108, tone: 'leaf', at: 0.26, lean: 22, cap: 'plum', flip: true, snores: true },
        { x: 412, h: 96, tone: 'coral', at: 0.5, lean: -13, cap: 'teal', flip: true },
      ];
      const birds = row.map(({ x, h, tone, at, lean, cap, flip, snores }, i) => {
        const wakes = bang + 0.008 * i;
        const tired = k.hold(t, at - 0.12, at - 0.02, wakes, wakes + 0.015);
        const worn = Math.min(1.08, k.pop(t, at, at + 0.07));
        const sleeps = k.hold(t, at - 0.01, at + 0.05, wakes, wakes + 0.015);
        const thrown = k.span(t, wakes, wakes + 0.095);
        const s = h / 100;
        const breath = sleeps * k.swing(t, 4, i / 4);
        const claps = k.hold(t, wakes, wakes + 0.02, 0.97, 1);
        const hat =
          worn && thrown < 1
            ? k.at(0, -46 * (1 - Math.min(1, worn)) - 330 * thrown, nightcap(k, cap, breath), {
                opacity: Math.min(1, 2 * worn) * (1 - k.ramp(thrown, 0.75, 1)),
                angle: -60 * thrown,
              })
            : '';
        return k.at(
          x,
          376 - 30 * k.beat(t, wakes, wakes + 0.07),
          k.bird(0, 0, 100, {
            tone,
            blink: Math.max(0.45 * tired, sleeps),
            wing: claps * Math.abs(k.swing(t, 24, i / 5)),
            open: snores ? sleeps * (0.75 + 0.35 * k.swing(t, 4, i / 4)) : 0.6 * claps,
          }) + hat,
          {
            angle: (lean + 1.6 * breath) * sleeps - (flip ? -10 : 10) * (1 - tired),
            sx: flip ? -s : s,
            sy: s * (1 + 0.025 * breath),
          }
        );
      });
      const asleep = k.hold(t, 0.36, 0.44, bang - 0.02, bang);
      const ring = (side) => k.line(`M-52 0A52 13 0 0 ${side} 52 0`, 'paper', 6.5, side ? 0.55 : 1);
      const board =
        k.solid(k.pill(0, 0, 206, 154, 16), 'wood', 7) +
        k.inset(k.pill(0, 0, 184, 132, 8), 'navy', 5) +
        k.line('M-78 44C-82-34 40-80 72-14', '#c6e8fc', 4, 0.45) +
        k.at(0, -4, ring(1) + k.solid(k.disc(0, 0, 30), 'gold', 5) + ring(0), { angle: -17 }) +
        k.star(66, 38, 10) +
        k.star(-60, -36, 7) +
        k.solid(k.disc(72, -14, 8), 'coral', 2);
      return (
        k.backdrop('dusk', { ground: 268 }) +
        k.at(318, 100, board) +
        k.actor('profesor', 'signature', shows, { x: 158, y: 290, height: 232 }) +
        birds.join('') +
        k.at(0, 0, k.zzz(398, 236, 2 * t, { size: 25, tone: 'paper' }), { opacity: asleep }) +
        k.solid(k.pill(240, 370, 540, 58, 14), 'wood', 8) +
        k.line('M30 351H150', '#fff6dc', 5, 0.5)
      );
    },
  },

  // Ping! The postman of the phone is in a hurry: bonk, there is the edge. He takes a run-up, and out
  // he comes with a letter that is much too big for a phone.
  wiadomość: {
    ms: 6000,
    still: 0.68,
    draw(t, k) {
      const [bonks, runs, back] = [0.22, 0.345, 0.87];
      const lit = k.ramp(t, 0.07, 0.1) * (1 - k.ramp(t, 0.955, 0.995));
      const rings = k.hold(t, 0.07, 0.08, 0.16, 0.19);
      const out = calm(k.pop(t, runs, runs + 0.13)) * (1 - k.ramp(t, back, back + 0.06));
      // He flies in from the left, hits the edge and falls back. The second time he is faster.
      const comes = k.span(t, 0.12, bonks) ** 1.6;
      const falls = k.ramp(t, bonks, bonks + 0.05) - k.ramp(t, runs - 0.02, runs + 0.02);
      const starts = k.beat(t, runs - 0.06, runs + 0.01);
      const leaves = k.ramp(t, back + 0.05, back + 0.08);
      const x = k.lerp(k.lerp(-190, -34, comes) - 15 * falls - 10 * starts, 40, out) - 150 * leaves;
      const y = k.lerp(
        66 + 7 * falls + 5 * k.swing(t, 9) * (1 - falls),
        84 + 3 * k.swing(t, 2),
        out
      );
      const size = k.lerp(0.6, 1.42, out);
      const flat = k.beat(t, bonks - 0.004, bonks + 0.035);
      const flies = Math.max(
        k.hold(t, 0.1, 0.12, bonks - 0.01, bonks),
        k.beat(t, runs - 0.03, runs + 0.12)
      );
      const open =
        (0.46 * k.ramp(t, 0.5, 0.56) + 0.34 * k.span(t, 0.55, 0.65)) * (1 - k.ramp(t, 0.8, 0.86));
      const sheet = k.span(open, 0.45, 0.52);
      const letter = (far) =>
        k.at(114, -27, k.letter(0, 0, 112, { open: far, sheet: k.heart(0, 2, 17, 'red') }), {
          angle: 3 + 5 * k.shake(t, runs + 0.06, 0.62, 3),
        });
      const postman = k.at(
        x,
        y,
        k.bird(0, 0, 100, {
          tone: 'gold',
          wing: flies * (0.5 + 0.5 * k.swing(t, 30)) + 0.35 * k.beat(t, 0.52, 0.68),
          blink: falls > 0.4 && t < 0.3 ? 1 : k.beat(t, 0.74, 0.77),
        }) +
          letter(Math.min(open, 0.45)) +
          (sheet ? k.at(0, 0, letter(open), { opacity: sheet }) : ''),
        {
          angle: -5 * flies + 9 * k.shake(t, bonks, bonks + 0.12, 2) + 2 * k.swing(t, 2) * out,
          sx: size * (1 - 0.2 * flat),
          sy: size * (1 + 0.13 * flat),
        }
      );
      const clouds =
        'M-74-92a15 15 0 0 1 27-9a13 13 0 0 1 13 21H-66a10 10 0 0 1-8-12ZM14-20a12 12 0 0 1 22-8a11 11 0 0 1 12 17H20a8 8 0 0 1-6-9ZM-60 112a16 16 0 0 1 29-10a14 14 0 0 1 14 22H-52a11 11 0 0 1-8-12Z';
      const screen =
        k.path('M-80-150H80V150H-80Z', 'day') +
        k.path(clouds, '#ffffff', 0.8) +
        (t > 0.1 && t < 0.97 ? postman : '') +
        k.path('M-80-150H-20L-80 40Z', '#ffffff', 0.16) +
        k.path('M-80-150H80V150H-80Z', '#1c2049', 0.78 * (1 - lit));
      // What has left the phone lies over its edge. A ring shows where he comes through the glass.
      const outside = 'M8-190C-14-90-14 60 14 190H420V-190Z';
      const ring = (wide, faint) =>
        k.line(
          k.d`M${4 - wide} ${-18}A${10 + wide} ${(66 + 2 * wide) * Math.min(1, out)} 0 1 0 ${4 - wide} ${-17}Z`,
          '#ffffff',
          4.5,
          faint * k.span(out, 0.1, 0.6)
        );
      const badge = k.pop(t, 0.08, 0.16) * (1 - k.ramp(t, 0.95, 0.985));
      const tilts =
        -6 +
        4 * rings * k.swing(t, 45) +
        9 * k.shake(t, bonks, bonks + 0.13, 2) +
        3 * k.beat(t, runs, runs + 0.1);
      const ping = [0.075, 0.125].flatMap((at) =>
        [-1, 1].map((side) =>
          k.burst(146 + 66 * side, 62, 44, k.span(t, at, at + 0.08), {
            count: 3,
            from: side < 0 ? -0.22 : 0.02,
            to: side < 0 ? -0.02 : 0.22,
            width: 9,
          })
        )
      );
      return (
        k.backdrop('night') +
        k.gradient('day', ['#d9f1fd', '#a8dbf8', '#7fc2ee']) +
        k.halo('screen-light', '#8fc6ff', 0.75) +
        k.oval(146, 188, 240, 225, 'screen-light', lit) +
        k.shadow(150, 336, 104) +
        ping.join('') +
        k.at(
          146,
          186 - 8 * k.beat(t, bonks, bonks + 0.06),
          k.phone(0, 0, 296, { tone: 'coral', screen }) +
            (out > 0.02 ? ring(4, 0.75) + ring(14, 0.3) + k.clip(outside, postman) : '') +
            k.at(
              73,
              -139,
              k.solid(k.disc(0, 0, 24), 'red', 4) + k.write('1', -1, 0, 27, '#fff8ea', 24),
              { scale: badge * (1 + 0.08 * rings * k.swing(t, 20)) }
            ),
          { angle: tilts }
        ) +
        k.burst(222, 208, 30, k.span(t, bonks, bonks + 0.07), {
          count: 5,
          from: 0.08,
          to: 0.42,
          width: 8,
          tone: 'coral',
        })
      );
    },
  },

  // Not tomorrow. One leap, right over it.
  pojutrze: {
    ms: 5600,
    still: 0.43,
    draw(t, k) {
      const [from, to] = [0.33, 0.52];
      const flies = k.span(t, from, to);
      const plan = k.ramp(t, 0.1, 0.25);
      const leaves = k.span(t, 0.88, 0.96);
      const comes = k.span(t, 0.87, 0.95);

      // How far each day gives way: today under the crouch, tomorrow ducks, the third at the landing.
      const crouch = k.hold(t, 0.25, 0.31, 0.32, 0.345);
      const again = k.beat(t, 0.945, 1);
      const duck = k.hold(t, 0.35, 0.41, 0.46, 0.56);
      const lands =
        k.beat(t, to - 0.01, to + 0.1) -
        0.35 * k.beat(t, to + 0.07, to + 0.17) +
        0.7 * k.hold(t, 0.84, 0.87, 0.88, 0.9);
      const low = [0.07 * crouch + 0.05 * again, 0.15 * duck, 0.11 * lands];
      const days = [88, 240, 392];
      const page = (i, day, tone) =>
        k.shadow(days[i], 322, 64) +
        k.at(days[i], 320, k.calendar(0, -61, 110, { day, tone }), {
          sx: 1 + 0.45 * low[i],
          sy: 1 - low[i],
        });
      const top = (i) => 320 - 123 * (1 - low[i]);

      // While it waits it breathes and croaks.
      const croak = k.beat(t, 0.02, 0.09) + 0.7 * k.beat(t, 0.68, 0.75);
      const jumper = (x, y, u, flat) =>
        k.at(
          x,
          y,
          frog(k, {
            leap: k.hold(u, 0, 0.2, 0.72, 1),
            blink: k.hold(t, 0.62, 0.63, 0.8, 0.81),
            croak: u > 0 && u < 1 ? 0 : croak,
          }),
          {
            angle: k.lerp(-30, 28, u) * k.hold(u, 0, 0.14, 0.84, 1),
            sx: 0.93 * (1 + 0.13 * flat),
            sy: 0.93 * (1 - 0.22 * flat + 0.02 * croak),
          }
        );
      const arc = (a, b, u, high) => [
        k.lerp(a[0], b[0], u),
        k.lerp(a[1], b[1], u) - 4 * high * u * (1 - u),
      ];
      const [today, target] = [
        [days[0], top(0)],
        [days[2], top(2)],
      ];
      const first = leaves ? arc(target, [610, 210], leaves, 70) : arc(today, target, flies, 72);
      return (
        k.backdrop('rose') +
        k.burst(days[2], 254, 84, k.span(t, to, to + 0.13), { count: 10, width: 10 }) +
        page(0, '5', 'teal') +
        page(1, '6', 'steel') +
        page(2, '7', 'coral') +
        k.at(0, 0, k.arrow(122, 168, 362, 168, { bend: 170, width: 14, grow: plan }), {
          opacity: 1 - k.ramp(t, 0.84, 0.9),
        }) +
        (leaves < 1 ? jumper(...first, leaves || flies, crouch + lands) : '') +
        (comes ? jumper(...arc([-130, 210], today, comes, 70), comes, again) : '')
      );
    },
  },

  // Three days wait along the road. The light tries the far ones, but it is the nearest one's turn.
  najbliższy: {
    ms: 6400,
    still: 0.6,
    draw(t, k) {
      // Where the days stand, how big they are there, and from when to when the light is on them.
      const days = [
        { date: '17', x: 412, y: 226, scale: 0.34, from: 0.05, to: 0.17 },
        { date: '10', x: 322, y: 265, scale: 0.54, from: 0.2, to: 0.33 },
        { date: '3', x: 150, y: 332, scale: 1.12, from: 0.37, to: 0.92 },
      ];
      const art = days.map(({ date, x, y, scale, from, to }, i) => {
        const near = i === 2;
        const on = k.hold(t, from, from + 0.035, to, to + (near ? 0.06 : 0.03));
        const hopes = k.hold(t, from + 0.02, from + 0.055, to - 0.01, to + 0.02);
        const jumps = near
          ? k.beat(t, 0.4, 0.49) + 0.55 * k.beat(t, 0.66, 0.74) + 0.55 * k.beat(t, 0.75, 0.83)
          : 0.7 * k.beat(t, from + 0.04, from + 0.1);
        const crouch = near ? k.beat(t, 0.37, 0.42) + 0.8 * k.beat(t, 0.485, 0.54) : 0;
        const sulks = near ? 0 : k.hold(t, to, to + 0.05, 0.92, 0.99);
        const breath = 0.012 * k.swing(t, 3, i / 3);
        const body = livelyDay(k, date, {
          lit: near ? on : 0.15 * on,
          cheer: near ? on * (0.9 + 0.1 * k.swing(t, 11)) : 0.85 * hopes,
          mood: near ? on : hopes - sulks,
          wake: near ? 1 - k.beat(t, 0.24, 0.27) - k.beat(t, 0.56, 0.59) : 1 - 0.55 * sulks,
        });
        const bright = (rx, ry, up) =>
          k.oval(x, y - up * scale, rx * scale, ry * scale, 'glow', on);
        return {
          light:
            bright(168, 168, 100) +
            (near ? k.burst(x, y - 116, 134, k.span(t, 0.41, 0.53), { count: 14, width: 9 }) : '') +
            bright(130, 27, 0),
          page:
            k.shadow(x, y, 74 * scale, 0.9 - 0.4 * jumps) +
            k.at(x, y - 34 * jumps * scale, body, {
              scale,
              sx: 1 - breath + 0.06 * crouch,
              sy: 1 + breath - 0.09 * crouch - 0.05 * sulks,
            }),
        };
      });
      const glints = [
        [40, 112, 13, 0.52],
        [262, 86, 16, 0.6],
        [246, 46, 10, 0.7],
        [64, 62, 11, 0.79],
      ].map(([x, y, r, at]) => k.sparkle(x, y, r * k.beat(t, at - 0.07, at + 0.09), '#fffdf0'));
      const edge = (side) => curve(k, roadside(side));
      const way = edge(-1) + 'L' + curve(k, roadside(1).reverse()).slice(1) + 'Z';
      return (
        k.backdrop('mint', { ground: 200 }) +
        k.at(0, 5, k.path(way, '#4a1533', 0.16)) +
        k.path(way, 'cream') +
        art.map((one) => one.light).join('') +
        art.map((one) => one.page).join('') +
        glints.join('')
      );
    },
  },
};
