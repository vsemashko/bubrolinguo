/** Unit 2, the first half: still and already, a cake shop, a shower, a difference and a delay. */

const { sin, cos, abs, max, min, PI } = Math;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const eyeColor = '#33202a';
/** Rows of numbers: '94 146 30, 126 140 -20' is [[94, 146, 30], [126, 140, -20]]. */
const rows = (text) => text.split(',').map((row) => row.trim().split(/\s+/).map(Number));
/** How wide a bird is while it turns from one side (-1) to the other (1): never thinner than this. */
const turned = (side) => (side < 0 ? min(-0.16, side) : max(0.16, side));

// ——— jeszcze ———

/** The hour between a red sky and a dark one is violet, not grey. `night` goes from 0 to 1. */
const afterglow = (k, night) =>
  k.path('M0 0H480V360H0Z', '#c22f92', max(0, 1.3 * night * (1 - night)));

/** The air of a whole day: bright at noon, red when the sun is low, dark when `night` is 1. */
function daylight(k, night) {
  const low = night < 0.5;
  const by = low ? 2 * night : 2 * night - 1;
  const mix = (noon, dusk, dark) => (low ? k.blend(noon, dusk, by) : k.blend(dusk, dark, by));
  return (
    k.backdrop(low ? 'butter' : 'dusk', { to: low ? 'dusk' : 'night', by, shape: false }) +
    k.clip(
      'M0 0H480V298Q240 276 0 298Z',
      k.path(k.disc(236, 286, 236), mix('#ffedba', '#f8b096', '#373f77')) +
        k.path(k.disc(236, 286, 170), mix('#ffdc83', '#ee8b86', '#46508f'))
    ) +
    (low ? '' : afterglow(k, by))
  );
}

// Around his head in the bed, from the place for a hat: past his ear, his cheek and his chin.
const headline =
  rows(`-200 -44, 50 -44, 60 6, 92 20, 99 40, 93 50, 84 58, 81 68, 69 83, 54 92, 22 101,
  -30 114, -60 126, -200 126`);

/**
 * The sleeping head of Pan Rudek, as if his feet were at 0 0. The rest of him is under the quilt, his
 * tail too. The letters over his ear are left out: they would lie down with him.
 */
function sleeper(k, t) {
  const cat = { x: 0, y: 0, height: 262, shadow: 0 };
  const { crown, angle } = k.face('rudek', 'doze', t, cat);
  const turn = ((angle + 14) * PI) / 180;
  const around = headline.map(([x, y]) => [
    crown.x + x * cos(turn) - y * sin(turn),
    crown.y + x * sin(turn) + y * cos(turn),
  ]);
  return k.clip(k.soft(around, 1), k.actor('rudek', 'doze', t, cat));
}

/** The arm that pulls the alarm clock at x y close, as one hugs a teddy. It starts under his chin. */
function cuddle(k, x, y, squeeze) {
  const way = k.d`M206 242C218 ${276 + squeeze} ${x - 48} ${y + 80} ${x - 6} ${y + 71}C${x + 22} ${y + 66} ${x + 42} ${y + 54} ${x + 53} ${y + 36 - squeeze}`;
  const toe = (dx, dy) => k.solid(k.disc(dx, dy, 10.5), '#f9b062', 3);
  const paw =
    k.solid(
      'M-22 2C-22-14-12-22 2-22C16-22 24-12 24 2C24 16 14 24 0 24C-14 24-22 16-22 2Z',
      '#f0903a',
      5
    ) +
    toe(-20, -12) +
    toe(-23, 3) +
    toe(-16, 16);
  return (
    k.at(3, 7, k.line(way, '#12403f', 37, 0.22)) +
    k.line(way, '#6d1c2a', 37) +
    k.at(-1, -4, k.line(way, 'wine', 28.5)) +
    k.at(-3, -11, k.line(way, '#b84a46', 6, 0.55)) +
    k.at(
      x + 57,
      y + 30 - squeeze,
      k.solid(k.pill(-4, 11, 46, 21, 10), '#a23a3c', 4) + k.at(2, -9, paw),
      {
        angle: -8,
      }
    )
  );
}

// ——— już ———

const coal = '#2b2f45';
const twig = '#8a5330';

/** A young leaf that grows up from 0 0, 28 high. */
const leaflet = (k) =>
  k.solid('M0 0C-13-7-15-21-7-30C6-24 9-10 0 0Z', 'leaf', 3) +
  k.line('M-1-4Q-5-13-6-22', '#c9efc4', 2.2, 0.7);

/**
 * A snowman with his foot at 0 0, 298 high with the pot on his head. `shock` 0…1 opens his mouth and
 * brings his twigs to his cheeks, `look` turns his eyes to the right, `calm` shuts them, `hop` throws
 * the pot off his head, and with `buds` his own twigs begin to grow leaves.
 */
function snowman(k, t, { shock, look, calm, hop, buds }) {
  const { lerp } = k;
  const ball = (y, r) => k.solid(k.disc(0, y, r), 'snow', 0.16 * r, '#5f93c8');
  const [wide, high] = [6.4 + 3 * shock, 8 + 5.4 * shock];
  const open = 1 - 0.9 * k.beat(t, 0.08, 0.12);
  const eye = (x) =>
    calm > 0.5
      ? k.line(k.d`M${x - 9} -10Q${x} -19 ${x + 9} -10`, coal, 5)
      : k.oval(x + 3 * look, -14 + look, wide, high * open, coal) +
        k.oval(x + 5 * look - 1.5, -14.5 - 0.36 * high, 0.36 * wide, 0.3 * high * open, '#ffffff');
  const brow = (x, side) => {
    const [y, tilt] = [-28 - 8 * shock, 3.5 * side * shock];
    return k.line(k.d`M${x - 10} ${y + tilt}Q${x} ${y - 7} ${x + 10} ${y - tilt}`, twig, 5.5);
  };
  const gasp =
    k.oval(0, 0, 14, 17, '#5b1f2f') +
    k.clip(k.pill(0, 0, 28, 34, 14), k.oval(0, 16, 12, 10, 'coral'));
  const mouth =
    shock < 0.5
      ? k.line('M-16 17Q-4 34 13 31Q24 29 31 19', coal, 5.5)
      : k.at(6, 27, gasp, { scale: k.ramp(shock, 0.5, 1) });
  const carrot =
    k.solid('M0-9C15-13 36-6 46 3C36 10 15 13 0 10C-9 7-9-6 0-9Z', 'orange', 3) +
    k.line('M15-8L18-2M27 8L29 3', '#c2540f', 2.8);

  // A twig bends, it has no elbow. A side shoot shows that it was alive once.
  const arm = (side) => {
    const wave = side > 0 ? 8 * k.swing(t, 3) : 5 * k.swing(t, 3, 0.2);
    const from = [side * 42, -124];
    const bend = [side * lerp(88, 124, shock), lerp(-112, -112, shock)];
    const hand = [side * lerp(112, side > 0 ? 60 : 53, shock), lerp(-172 + wave, -170, shock)];
    const at = (u) =>
      [0, 1].map((i) => lerp(lerp(from[i], bend[i], u), lerp(bend[i], hand[i], u), u));
    const turn = side * lerp(28, -24, shock) - 90;
    const finger = (off, long) => {
      const angle = ((turn + off) * PI) / 180;
      return k.d`M${hand[0]} ${hand[1]}l${long * cos(angle)} ${long * sin(angle)}`;
    };
    const [sx, sy] = at(0.5);
    const shoot = k.d`M${sx} ${sy}l${side * 13} 9`;
    const leaves = [
      [sx + side * 12, sy + 8, side * 78, 0],
      [...at(0.62), side * 52, 0.35],
    ].map(([x, y, angle, wait]) =>
      k.at(x, y, leaflet(k), { angle, scale: 0.92 * k.span(buds, wait, 0.65 + wait) })
    );
    return (
      k.line(k.d`M${from[0]} ${from[1]}Q${bend[0]} ${bend[1]} ${hand[0]} ${hand[1]}`, twig, 9) +
      k.line(finger(0, 22) + finger(-42, 18) + finger(42, 18) + shoot, twig, 7) +
      leaves.join('')
    );
  };
  const pot =
    k.line('M-42-22C-63-26-63-47-42-45M42-22C63-26 63-47 42-45', '#24284a', 7) +
    k.solid('M-42-4V-44Q-42-58-28-58H28Q42-58 42-44V-4Z', 'navy', 7) +
    k.solid(k.pill(0, -4, 98, 14, 7), 'navy', 3) +
    k.line('M-29-16V-41', '#fff6dc', 5.5, 0.55);
  const scarf =
    k.solid('M4 10L30 8L36 60Q26 67 11 64Z', 'teal', 5) +
    k.line('M13 52L33 50', '#8adccd', 6) +
    k.solid(
      'M-50-12C-28 5 28 5 50-12C58-3 58 9 50 15C26 31-26 31-50 15C-58 9-58-3-50-12Z',
      'teal',
      5
    );
  const cheeks = k.oval(-31, 12, 11, 8, '#ff8f78', 0.55) + k.oval(43, 12, 8, 7, '#ff8f78', 0.55);
  return (
    ball(-60, 67) +
    ball(-125, 51) +
    k.path(k.disc(-9, -111, 5.5) + k.disc(-7, -88, 5.5), coal) +
    ball(-200, 57) +
    k.at(0, -150, scarf) +
    k.at(0, -200, cheeks + eye(-15) + eye(24) + brow(-15, 1) + brow(25, -1) + mouth) +
    k.at(7 + 2 * look, -198, carrot, { angle: -7 * shock }) +
    arm(-1) +
    arm(1) +
    k.at(-3, -243 - 7 * shock - 20 * hop, pot, { angle: -8 + 7 * shock + 9 * hop })
  );
}

/** The first tulip around the place where it comes out of the snow, 150 high. */
function tulip(k, sway) {
  const cup = 'M0 0C-30-4-40-34-30-66C-18-58-12-56 0-74C12-56 18-58 30-66C40-34 30-4 0 0Z';
  return (
    k.line('M0 0C2-22-2-44 0-70', 'leaf', 10) +
    k.solid('M0 0C-28-8-46-40-44-72C-18-56-2-28 0 0Z', 'leaf', 5) +
    k.solid('M0 0C26-6 44-32 46-58C20-48 4-24 0 0Z', 'leaf', 5) +
    k.at(
      0,
      -66,
      k.solid(cup, 'red', 7) +
        k.path('M0-2C-16-14-18-42 0-66C18-42 16-14 0-2Z', 'coral') +
        k.line('M-24-46Q-26-30-20-20', '#ffc9b8', 5, 0.8),
      { angle: 4 * sway }
    )
  );
}

const lawn =
  'M-80 2C-84-8-64-14-47-13C-33-19-12-19 2-16C20-20 42-18 53-12C70-12 84-6 80 3C76 13 50 17 30 16C10 20-16 20-32 16C-55 17-76 12-80 2Z';
/** Blades of grass: 'x y height lean' for each. */
const grass = (k, list, tone) =>
  k.path(
    rows(list)
      .map(
        ([x, y, h, lean]) =>
          k.d`M${x - 3.6} ${y}Q${x - 1} ${y - 0.6 * h} ${x + lean} ${y - h}Q${x + 4} ${y - 0.5 * h} ${x + 3.6} ${y}Z`
      )
      .join(''),
    tone
  );

/** Where the snow has gone: a piece of spring around 0 0, 160 wide. */
const meadow = (k) =>
  k.at(0, 1, k.path(lawn, '#ffffff'), { sx: 1.09, sy: 1.24 }) +
  grass(
    k,
    '-70 -4 15 -5, -60 -8 20 2, -49 -10 15 -3, -36 -13 19 4, -24 -14 14 -3, 22 -14 15 4, 35 -13 21 -3, 47 -11 15 4, 60 -8 20 3, 71 -4 14 6',
    'leaf'
  ) +
  k.solid(lawn, 'leaf', [0, 5]) +
  k.path('M-62-2C-58-10-20-13 4-10C-8-4-44 2-62-2Z', '#c9efc4', 0.45);
const tufts =
  '-15 9 17 -6, -6 11 22 -2, 4 11 18 3, 13 9 21 7, -52 10 13 -4, -44 11 16 2, 47 9 15 5';

/** A drop around 0 0, 21 high. */
const drop = (k, tone = 'blue') =>
  k.path('M0-12C6-4 9 0 9 6A9 9 0 0 1-9 6C-9 0-6-4 0-12Z', tone) +
  k.line('M-4 6Q-4 10 0 11', '#ffffff', 2.6, 0.85);

// ——— cukiernia ———

const roof =
  'M64 172C58 138 82 116 120 116H324C362 116 386 138 380 172C380 190 360 192 356 176C352 168 342 170 342 182C342 210 318 212 316 188C314 174 300 174 298 184C296 198 278 198 276 184C274 174 260 174 258 184C256 200 238 200 236 184C234 174 220 174 218 182C216 196 198 196 196 182C194 174 180 174 178 186C176 202 156 202 154 186C152 174 138 174 136 184C134 196 116 196 114 182C112 172 102 172 98 180C92 194 66 190 64 172Z';
const cap =
  'M126 84C122 58 142 46 166 46H278C302 46 322 58 318 84C316 96 302 96 298 86C294 78 284 80 282 88C280 104 260 104 258 88C256 78 242 78 240 88C238 100 222 100 220 88C218 78 204 78 202 90C200 108 180 108 178 90C176 78 164 78 160 86C156 100 130 100 126 84Z';
// Sugar on the icing: x, y and how it lies.
const sprinkles = rows(`94 146 30, 126 140 -20, 160 152 60, 194 140 10, 228 154 -40, 260 140 24,
  292 152 -10, 324 140 50, 352 156 -30, 154 66 20, 188 74 -30, 222 64 40, 256 74 -10, 288 66 30`);

/** Whipped cream with its foot at x y, 33 high. */
const cream = (k, x, y, size = 1) =>
  k.at(
    x,
    y,
    k.solid(
      'M-14 0C-16-8-9-11-8-13C-9-18-4-20-3-23C-3-27 0-29 3-33C5-28 8-26 7-21C11-19 11-14 9-12C15-10 16-6 14 0Z',
      'paper',
      3.4
    ) + k.line('M-8-12Q0-8 8-12M-3-22Q2-19 6-22', '#e6cfae', 1.8, 0.8),
    { scale: size }
  );

/** What stands in the shop window: x and the art. Two small cakes and the floors of a big one. */
function goods(k) {
  const cherry = (y) => k.path(k.disc(1, y, 5), 'red');
  const small = (paper, top) =>
    k.path('M-16-22H16L11 0H-11Z', paper) +
    k.line('M-6-18L-4-4M6-18L4-4', '#4a1533', 1.8, 0.25) +
    k.solid(
      'M-19-20C-21-31-13-34-10-38C-9-46-2-46 1-53C6-46 12-44 11-38C16-34 21-30 19-20Z',
      top,
      3
    ) +
    cherry(-53);
  const floor = (y, w, h, tone) => k.solid(k.pill(0, y, w, h, 6), tone, 3.4);
  const frill = (y, w) => {
    const bow = (i) => k.d`A${w / 8} ${w / 8} 0 0 1 ${w / 2 - (w / 4) * i} ${y + 4}`;
    return k.path(
      k.d`M${-w / 2} ${y}H${w / 2}V${y + 4}` + [1, 2, 3, 4].map(bow).join('') + 'Z',
      'paper'
    );
  };
  const dots = [-14, 0, 14].map((x) => k.disc(x, -32, 3)).join('');
  return [
    [118, small('teal', 'paper')],
    [230, small('plum', 'pink')],
    [174, floor(-49, 28, 15, 'pink') + frill(-57, 28) + cherry(-61)],
    [174, floor(-33, 46, 18, 'paper') + k.path(dots, 'coral')],
    [174, floor(-13, 66, 22, 'pink') + frill(-24, 66) + floor(1, 78, 6, 'steel')],
  ];
}

/** The shop. `stock` 0…1 is what is left of each of the goods, `open` its door, `chew` 0…1 a bite. */
function cakeShop(k, { stock, open, chew }) {
  const things = goods(k);
  const display = [4, 3, 2, 0, 1].map((i) =>
    k.at(things[i][0], 300, things[i][1], { scale: max(0, stock[i]) })
  );
  const pane = k.pill(174, 262, 160, 92, 10);
  const stripe = (i) => {
    const [x, top] = [82 + 23 * i, 90 + 21 * i];
    return k.path(
      k.d`M${top} 196H${top + 21}L${x + 23} 224A11.5 11.5 0 0 1 ${x} 224Z`,
      i % 2 ? 'paper' : 'coral'
    );
  };
  const slab = (i) =>
    k.solid(k.pill(18 + 28 * (i % 2), -17 - 27 * (i >> 1), 22, 21, 4), '#8a4a2a', 2.6);
  const door =
    k.inset('M278 320V244Q278 210 310 210Q342 210 342 244V320Z', '#ffd98a', 4) +
    k.at(
      278,
      320,
      k.solid('M0 0V-76Q0-110 32-110Q64-110 64-76V0Z', '#6f3820', 4) +
        range(6).map(slab).join('') +
        k.solid(k.disc(32, -91, 10), '#ffe9ad', 2) +
        k.path(k.disc(56, -44, 4.5), 'gold'),
      { sx: 1 - 0.86 * open }
    );
  const sugar = sprinkles.map(([x, y, angle], i) =>
    k.at(x, y, k.line('M-5 0H5', ['gold', 'teal', 'coral', 'blue', 'paper'][i % 5], 6.5), { angle })
  );
  const cherry =
    k.line('M224 24Q230 6 250 7', 'pine', 5.5) +
    k.solid(k.disc(222, 34, 21), 'red', 5) +
    k.line('M209 30Q211 21 219 19', '#ffffff', 5, 0.85);
  return (
    k.solid('M134 130V80Q134 58 156 58H288Q310 58 310 80V130Z', '#f0bf74', 7) +
    k.path('M134 104H310V114H134Z', 'pink') +
    k.solid('M88 160H356V306Q356 320 342 320H102Q88 320 88 306Z', '#f0bf74', 9) +
    k.path('M88 270H356V282H88Z', 'pink') +
    cream(k, 98, 124) +
    cream(k, 346, 124) +
    k.solid(roof, 'pink', 8) +
    [152, 186, 258, 292].map((x, i) => cream(k, x, i % 3 ? 49 : 52, 0.95)).join('') +
    k.solid(cap, 'pink', 7) +
    sugar.join('') +
    k.at(0, -9 * chew, cherry) +
    k.inset(
      pane,
      '#fff0bd',
      6,
      k.oval(174, 250, 90, 64, 'glow') + k.path('M88 302H260V312H88Z', 'wood') + display.join('')
    ) +
    k.line(pane, 'paper', 7) +
    k.path('M91 224H257V238H91Z', '#4a1533', 0.15) +
    range(8).map(stripe).join('') +
    k.solid(k.pill(174, 196, 176, 13, 6.5), 'coral', 3.4) +
    door +
    k.solid(k.pill(310, 321, 86, 10, 5), 'paper', 3)
  );
}

/** The guest after his visit: a bird like a ball, 100 high, with its feet at 0 0. `pat` -1…1. */
function roundBird(k, { full, pat }) {
  const body = 'M-46-44C-46-74-26-96 4-96C36-96 52-72 50-44C48-18 28-6 2-6C-26-6-46-18-46-44Z';
  const wing = 'M6-8C-12-12-28 2-30 20C-12 28 10 22 14 4Q13-6 6-8Z';
  const eyes = full
    ? k.line('M8-70Q15-77 22-70M36-71Q41-76 46-71', eyeColor, 4)
    : k.oval(15, -70, 6, 7, eyeColor) +
      k.oval(17.4, -73, 2.3, 2.3, '#ffffff') +
      k.oval(41, -71, 4.4, 5.8, eyeColor);
  return (
    k.line('M-12-10V-3M16-10V-3', '#c8641f', 6) +
    k.line('M-20-2H-5M9-2H25', '#c8641f', 5.5) +
    k.path(
      'M-30-54C-44-62-58-68-68-64C-72-58-68-50-60-46C-68-44-68-36-62-33C-52-30-42-28-32-28Z',
      '#5b9fdb'
    ) +
    k.path(
      'M6-92C7-101 1-107-7-107C-4-103-4-99-6-96C-11-100-16-100-19-97C-15-95-12-92-10-88Z',
      'sky'
    ) +
    k.solid(body, 'sky', 7) +
    k.clip(body, k.oval(16, -30, 36, 30, '#fff3dc', 0.95)) +
    k.at(-20, -46, k.path(wing, '#5b9fdb'), { angle: -26 * pat }) +
    eyes +
    k.oval(3, -58, 7.5, 5, '#ff8f78', 0.65) +
    k.path('M26-64Q42-68 56-58Q42-50 26-52Z', 'orange') +
    // Cream on the beak gives him away.
    k.solid('M44-60C43-67 51-70 54-66C61-68 66-61 61-56C59-49 46-51 44-60Z', 'paper', 2)
  );
}

// ——— prysznic ———

/** Foam: a soft cloud made of discs [x, y, r]. Bubbles on it tell it from wool. */
const foam = (k, discs, { shade = 8, folds = '', bubbles = [] } = {}) =>
  k.solid(discs.map((one) => k.disc(...one)).join(''), 'foam', shade, '#5f9fd4') +
  (folds && k.line(folds, '#cfe5f5', 4)) +
  bubbles
    .map(
      ([x, y, r]) =>
        k.path(k.disc(x, y, r), '#d3ebfa', 0.85) +
        k.line(k.disc(x, y, r), '#8cc4ee', 0.16 * r + 0.8) +
        k.oval(x - 0.36 * r, y - 0.4 * r, 0.26 * r, 0.32 * r, '#ffffff')
    )
    .join('');

// What Dzejson wears under the shower, around his feet at 0 0.
const suit = rows(`-66 -92 20, -40 -98 18, -12 -97 17, 16 -95 16, 44 -94 17, 70 -80 19, -78 -66 22,
  76 -56 23, -66 -40 23, -36 -28 22, -2 -24 23, 36 -28 22, 62 -36 22, -36 -60 42, 36 -58 42,
  0 -86 16`);
const suitFolds =
  'M-70-82Q-66-94-54-94M20-86Q28-96 42-92M-66-30Q-58-20-46-22M42-22Q56-20 62-30M-10-50Q0-60 12-52';
const suitBubbles = rows(`-50 -64 11, -26 -84 7, -14 -36 9, 2 -76 6, 22 -64 12, 48 -70 6, 56 -48 10,
  30 -28 8, -64 -46 6, -40 -34 7, 6 -18 5, -30 -56 4.5, 42 -46 4`);
const curls = rows(
  '-30 4 14, -10 -2 19, 14 -2 18, 30 7 11, -12 -19 15, 9 -21 14, 0 -35 11, 7 -46 6.5'
);

/** His hair of foam around the top of his head. `limp` 0…1 lets it hang down on one side. */
function hairdo(k, limp) {
  const bent = ([x, y, r]) => {
    const up = max(0, -y / 46);
    return [x - 36 * limp * up ** 1.4, y + 30 * limp * up ** 2, r];
  };
  const [tx, ty] = bent([0, -35]);
  const tip = k.d`M${tx - 6} ${ty + 5}Q${tx - 4} ${ty - 3} ${tx + 4} ${ty - 3}`;
  const bubbles = rows('-14 -8 7, 12 -12 5, 22 6 4').map(bent);
  return foam(k, curls.map(bent), { shade: 6, folds: 'M-26 8Q-26-2-18-4' + tip, bubbles });
}

const pipe = 'M234 18V0Q234-20 262-20H500';
const showerHead = (k) =>
  k.line(pipe, '#8b98ab', 18) +
  k.line(pipe, 'steel', 13) +
  k.solid('M132 56C136 26 184 12 232 12C280 12 328 26 332 56Z', 'steel', 7) +
  k.solid(k.pill(232, 58, 214, 17, 8.5), 'steel', 4) +
  k.line('M156 41C168 30 192 23 210 22', '#ffffff', 5, 0.9);

const rubberDuck = (k) =>
  k.solid(
    'M-30-10C-26-20-12-13-4-16C-14-40 24-46 26-20C26-10 32-10 30 2C28 16-22 18-30 4Z',
    'gold',
    5
  ) +
  k.solid('M22-26C32-28 38-24 42-20C36-16 28-14 22-17Z', 'orange', 2) +
  k.oval(12, -27, 3.2, 3.8, eyeColor) +
  k.line('M-10-2Q0 5 10-2', '#dc982c', 3.5);

// ——— różnica ———

const timber = '#ffdf9f';

/** The lower part of a gnawed tree with its foot at 0 0, up to a waist that is 2 `w` wide. */
function stump(k, w, bitten) {
  const cone = k.path(k.d`M-15-39L${-w}-58H${w}L15-39Q0-32-15-39Z`, timber);
  const marks = k.line('M-8-39L-3-50M1-37L2-49M9-40L6-50', '#d9a25a', 2.6);
  return (
    k.solid(
      k.d`M-21 2C-15-12-15-26-15-38L${-w}-58H${w}L15-38C15-26 15-12 22 2Q2 9-21 2Z`,
      'bark',
      5
    ) + k.at(0, 0, cone + marks, { opacity: bitten })
  );
}

/** Its leaves and apples. */
function foliage(k) {
  const leaves = '-30 -136 29, 27 -138 30, 0 -122 26, -20 -168 30, 20 -172 30, 0 -150 36';
  const apples = '-27 -132 6.5, 6 -152 6.5, 32 -160 6.5, 22 -122 6.5, -18 -172 6.5';
  const discs = (list) =>
    rows(list)
      .map((one) => k.disc(...one))
      .join('');
  return (
    k.solid(discs(leaves), 'leaf', 9) +
    k.line('M-42-148Q-40-162-28-164M0-190Q8-198 18-196M14-138Q18-150 30-150', '#b9e4b4', 4, 0.8) +
    k.path(discs(apples), 'red')
  );
}

/** All that is above the waist: this part falls. */
const upperTree = (k, w, bitten) =>
  k.solid(k.d`M${-w}-58L-14-78C-12-96-12-112-11-130H11C12-112 12-96 14-78L${w}-58Z`, 'bark', 5) +
  k.at(0, 0, k.path(k.d`M${-w}-58L-14-77Q0-71 14-77L${w}-58Z`, timber), { opacity: bitten }) +
  foliage(k);

/** The same tree before anybody has touched it. */
const tree = (k) =>
  k.solid(
    'M-21 2C-15-12-15-26-14-58C-13-90-12-112-11-130H11C12-112 13-90 14-58C15-26 15-12 22 2Q2 9-21 2Z',
    'bark',
    5
  ) + foliage(k);

/** One of the two pictures of the puzzle, around its middle: the same day, the same hill. */
function puzzlePage(k, x, art, { angle, jolt = 0 }) {
  const view =
    k.path('M-110-150H110V150H-110Z', 'view') +
    k.sun(-58, -102, 17) +
    k.path('M10-92a9 9 0 0 1 8-15a13 13 0 0 1 24-2a9 9 0 0 1 8 17Z', '#ffffff', 0.9) +
    k.path('M-110 72C-50 46 50 50 110 78V150H-110Z', '#a5dcaa') +
    k.path('M-110 102C-40 86 50 88 110 106V150H-110Z', '#7cc58e');
  return k.at(
    x,
    180 - 5 * abs(jolt),
    k.path(k.pill(7, 11, 208, 290, 18), '#4a1533', 0.2) +
      k.solid(k.pill(0, 0, 208, 290, 18), 'paper', 6) +
      k.clip(k.pill(0, 0, 184, 266, 10), view + art),
    { angle: angle + 1.2 * jolt }
  );
}

// The ring of the red pencil. Its end does not quite meet its beginning.
const ringAt = (u) => {
  const [turn, r] = [6.7 * u - 2.2, 1 + 0.09 * u];
  return [410 + 55 * r * cos(turn), 262 + 57 * r * sin(turn)];
};
const redPencil = (k) =>
  k.solid('M-11-30L0 0L11-30Z', timber, 3) +
  k.path('M-4-11L0 0L4-11Z', 'red') +
  k.solid('M-11-30Q-7-24-4-30Q0-24 4-30Q7-24 11-30V-360H-11Z', 'red', 5) +
  k.line('M-4-38V-360', '#ffb3a0', 4, 0.7);

// ——— opóźnienie ———

/** The carriage with its rails at 0 0. While `waited` goes to 1, one guest grows a beard. */
function carriage(k, t, waited) {
  const seat = (x, tone, blink) =>
    k.inset(
      k.pill(x, -66, 58, 52, 10),
      '#ffe7a3',
      5,
      k.oval(x, -64, 40, 34, 'glow', 0.9) + k.bird(x - 11, -13, 78, { tone, blink })
    );
  // It begins as a tuft under the beak. A thin white line there would look like a grin.
  const [tuft, long] = [k.ramp(waited, 0.01, 0.22), 20 + 56 * waited];
  const hair = k.d`M-15-3C-8 4 10 4 17-5C22 ${0.3 * long} 14 ${0.75 * long} 3 ${long}C-6 ${0.8 * long}-20 ${0.35 * long}-15-3Z`;
  const locks = k.d`M-6 5Q-7 ${0.35 * long} 0 ${0.7 * long}M7 4Q9 ${0.3 * long} 4 ${0.62 * long}`;
  const wheel = (x) => k.solid(k.disc(x, -14, 18), 'navy', 4) + k.path(k.disc(x, -14, 6.5), 'gold');
  return (
    k.solid(k.pill(0, -60, 158, 96, 18), 'teal', 8) +
    k.path('M-79-32H79V-21H-79Z', '#fff6dc', 0.85) +
    seat(-38, 'coral', k.beat(t, 0.5, 0.53) + k.beat(t, 0.64, 0.67)) +
    seat(40, 'gold', waited > 0.6 ? 1 : k.beat(t, 0.3, 0.33)) +
    k.solid(k.pill(0, -110, 172, 16, 8), 'navy', 4) +
    k.line('M-76-113H-30', '#8d95bd', 3.5) +
    wheel(-46) +
    wheel(46) +
    (tuft > 0.03
      ? k.at(
          -34,
          -56,
          k.solid(hair, '#fffdf6', 4, '#a99cc4') + k.line(locks, '#d9d2e4', 2.6, waited),
          { angle: 3 * k.swing(t, 4, 0.1), scale: tuft }
        )
      : '')
  );
}

/** The engine, a snail with its foot on the rails at 0 0. `head`, `shell` and `tail` creep on by themselves. */
function snailEngine(k, t, { head, shell, tail }) {
  const body = k.d`M${-118 + tail}-16C${-86 + tail}-22 ${-40 + shell}-20 ${shell}-20C${46 + shell}-20 ${66 + head}-30 ${72 + head}-62C${76 + head}-92 ${92 + head}-106 ${112 + head}-102C${138 + head}-98 ${144 + head}-70 ${134 + head}-40C${124 + head}-8 ${98 + head} 1 ${64 + head} 1H${-112 + tail}C${-130 + tail} 1 ${-134 + tail}-12 ${-118 + tail}-16Z`;
  const eye = (from, x, y, r) => {
    // It is in no hurry: the lids are half shut, and sometimes all the way.
    const lid = k.lerp(-0.1, 0.75, k.beat(t, 0.42, 0.47)) * r;
    const edge = k.d`M${-r} ${lid}Q0 ${lid + 0.2 * r} ${r} ${lid}`;
    const ball =
      k.solid(k.disc(0, 0, r), 'paper', 3) +
      k.oval(3, 2, 0.42 * r, 0.5 * r, eyeColor) +
      k.oval(1, 0.5, 0.14 * r, 0.15 * r, '#ffffff') +
      k.clip(
        k.disc(0, 0, r),
        k.path(k.d`${edge}V${-r}H${-r}Z`, '#f7d9a3') + k.line(edge, '#c98f52', 2.6)
      );
    return (
      k.line(k.d`M${from + head}-96Q${from + head}-118 ${x + 1.4 * head} ${y}`, '#f3cf94', 10) +
      k.at(x + 1.4 * head, y, ball)
    );
  };
  const boiler =
    k.solid('M-15-94H15L11-54H-11Z', 'navy', 5) +
    k.solid(k.pill(0, -96, 44, 14, 6), 'gold', 3) +
    k.solid(k.disc(0, 0, 64), 'coral', 10) +
    k.line(
      'M52 16C40 52-34 56-46 8C-52-38 14-56 26-16C32 14-8 24-14 2C-16-10-4-16 4-10',
      '#fff6dc',
      8,
      0.95
    ) +
    k.line('M-50-22C-44-38-34-46-22-51', '#ffd9c8', 6, 0.7);
  return (
    eye(120, 134, -140, 15) +
    k.solid(body, '#ffdba0', 8) +
    eye(98, 92, -148, 17) +
    k.oval(114 + head, -57, 9, 6.5, '#ff8f78', 0.6) +
    k.line(k.d`M${114 + head}-74Q${126 + head}-64 ${138 + head}-76`, '#8a3d12', 4.5) +
    k.at(shell - 8, -72, boiler, { angle: 1.5 * k.swing(t, 4, 0.1) })
  );
}

// ——— stygnąć ———

const bowl = 'M86 180C88 262 150 308 240 308C330 308 392 262 394 180Z';
const foot =
  'M184 303H296Q306 303 306 313V315Q306 325 296 325H184Q174 325 174 315V313Q174 303 184 303Z';
const surface = 'M100 182A140 36 0 0 1 380 182A140 36 0 0 1 100 182Z';

/** The bowl on its foot, without what is in it. */
const dish = (k, tone, shade) => k.solid(foot, tone, 5, shade) + k.solid(bowl, tone, 13, shade);
const rim = (k, tone, shade) =>
  k.oval(240, 181, 155, 44, tone) + k.oval(240, 180, 146, 39, shade, 0.5);

/** What swims in the soup while it is hot. */
function soup(k, t) {
  const fat = rows('134 176 9, 168 202 12, 246 160 9, 236 208 9, 300 196 12, 330 172 8');
  const slice = (x, y, r) =>
    k.solid(
      k.d`M${x - r} ${y}A${r} ${0.42 * r} 0 1 1 ${x + r} ${y}A${r} ${0.42 * r} 0 1 1 ${x - r} ${y}Z`,
      'gold',
      2.4
    ) + k.oval(x, y, 0.45 * r, 0.18 * r, '#e8953a', 0.8);
  const dill = (x, y, angle) =>
    k.at(x, y, k.line('M-9 0H9M-4 0L-8-4M-4 0L-8 4M2 0L-2-4M2 0L-2 4', 'leaf', 2.8), { angle });
  return (
    k.path(surface, 'soup') +
    fat
      .map(([x, y, r], i) => k.oval(x + 2 * k.swing(t, 2, i / 6), y, r, 0.4 * r, '#ffcf7d', 0.75))
      .join('') +
    slice(148, 186 + k.swing(t, 2), 15) +
    slice(196, 174 + k.swing(t, 2, 0.3), 14) +
    slice(272, 186 + k.swing(t, 2, 0.6), 14) +
    dill(174, 168, 20) +
    dill(134, 198, -30) +
    dill(222, 194, 60) +
    dill(318, 184, 10)
  );
}

/** Icicles along the near edge of the bowl, right of `edge`. */
function icicles(k, edge) {
  return rows('250 18, 274 32, 298 22, 322 38, 344 24, 364 32, 381 20')
    .map(([x, long]) => {
      const y = 177 + 44 * Math.sqrt(1 - ((x - 240) / 155) ** 2);
      const g = long * k.ramp(x - edge, 10, 90);
      const way = k.d`M${x - 8} ${y}H${x + 8}Q${x + 3} ${y + 0.6 * g} ${x} ${y + g}Q${x - 3} ${y + 0.6 * g} ${x - 8} ${y}Z`;
      return g > 1
        ? k.path(way, '#f4fbff') + k.line(k.d`M${x - 3} ${y + 3}V${y + 0.5 * g}`, '#ffffff', 2.4)
        : '';
    })
    .join('');
}

/** A bird on skates with its feet at 0 0, 76 high. */
const skater = (k, options) =>
  k.line('M-4 0V4M-11 4H-1Q3 4 3 1', '#8b98ab', 3) +
  k.line('M9 0V5M3 5H15Q19 5 19 1', '#5f6d84', 3) +
  k.bird(0, 0, 76, { tone: 'plum', ...options }) +
  k.solid('M-19-40C-6-30 19-30 33-42L35-32C21-19-8-19-23-29Z', 'coral', 2.4) +
  k.solid('M-17-34C-32-36-44-28-57-32L-55-19C-42-17-30-23-15-25Z', 'coral', 2.4);

// ——— wybierać ———

/** Values at some moments, [[t, value], …], with a soft step from one to the next. */
function track(k, t, keys) {
  const i = max(
    1,
    keys.findIndex(([end]) => end >= t)
  );
  const [[from, a], [to, b]] = [keys[i - 1], keys[i]];
  return k.lerp(a, b, k.ramp(t, from, to));
}

/** The tail of a chameleon: a coil around 0 0 that gets thinner to its end in the middle. */
function coil(k) {
  const edge = (side) =>
    range(23).map((i) => {
      const u = i / 22;
      const turn = 2 * PI * (0.5 - 1.6 * u);
      const r = 43 - 37 * u + side * (10.5 - 6 * u);
      return [r * sin(turn), -r * cos(turn)];
    });
  const inner = edge(-1).reverse();
  return k.soft([[-150, 30], [-150, 53.5], ...edge(1), ...inner], 6);
}

/**
 * A chameleon with its feet at 0 0, in one flavour: its skin, the deep one and a light one. `left`
 * and `right` is where its eyes look, each for itself. `glad` turns the wavering mouth into a smile,
 * `gape` opens it, `full` puffs up its cheeks, `lean` tips its head.
 */
function chameleon(k, [skin, deep, pale], { left, right, glad, gape, full, lean }, marks) {
  const both = (part) => part(-1) + part(1);
  const turret = (side, [lx, ly]) => {
    const [x, y] = [66 * side, -16];
    const ring = (r, far, tone, shade) =>
      k.solid(k.disc(x + far * lx, y + far * ly, r), tone, shade);
    const [px, py] = [x + 13 * lx, y + 12 * ly];
    return (
      ring(38, 0, deep, 5) +
      ring(33, 3, skin, 5) +
      ring(24, 8, pale, 3) +
      (glad > 0.5
        ? k.line(k.d`M${px - 11} ${py + 5}Q${px} ${py - 13} ${px + 11} ${py + 5}`, eyeColor, 6)
        : k.oval(px, py, 12, 12.5, eyeColor) + k.oval(px - 4, py - 4.5, 4, 4, '#ffffff'))
    );
  };
  const mouth =
    gape > 0.3
      ? k.oval(0, 27, 15, 13, '#7a2418')
      : glad > 0.5
        ? k.line('M-36 21Q0 48 36 21', eyeColor, 6)
        : k.line('M-34 27Q-24 17-12 26T12 26T34 24', eyeColor, 6);
  const head =
    k.solid('M-50-34C-40-70-22-98 0-108C20-98 40-70 50-34Z', deep, 7) +
    k.line('M-22-52Q-14-76 0-88M2-50V-74M24-52Q18-70 10-80', pale, 4.5, 0.45) +
    k.solid(
      'M-88 4C-88-32-54-54 0-54C54-54 88-32 88 4C88 36 56 58 0 58C-56 58-88 36-88 4Z',
      skin,
      9
    ) +
    k.line('M-9-10v.1M9-10v.1', eyeColor, 5, 0.6) +
    both((side) => k.oval(49 * side, 30, 14 + 6 * full, 9 + 5 * full, '#ff8f78', 0.75)) +
    mouth +
    turret(-1, left) +
    turret(1, right);
  return (
    k.at(186, -52, k.solid(coil(k), deep, 5)) +
    both((side) => k.solid(k.pill(38 * side, -8, 50, 20, 10), deep, 4)) +
    k.solid(
      'M-36-156C-66-134-76-82-66-38C-60-10-36 0 0 0C36 0 60-10 66-38C76-82 66-134 36-156Z',
      skin,
      9
    ) +
    k.path(
      'M0-150C-38-146-46-90-42-46C-38-18-22-8 0-8C22-8 38-18 42-46C46-90 38-146 0-150Z',
      pale
    ) +
    k.line('M-40-104Q0-90 40-104M-42-74Q0-60 42-74M-38-44Q0-30 38-44', deep, 4, 0.35) +
    marks +
    // Both arms go up from the shoulders. The hands come later, in front of what they hold.
    both((side) => {
      const way = `M${50 * side}-122Q${88 * side}-84 ${113 * side}-112`;
      return k.line(way, deep, 27) + k.at(-2, -3, k.line(way, skin, 20));
    }) +
    k.at(0, -192, k.at(0, 0, head), { angle: lean })
  );
}

/** Two fingers of it around the cone at 0 0. */
const clasp = (k, [skin, deep]) =>
  k.solid(k.pill(0, 8, 44, 17, 8), deep, 4) + k.solid(k.pill(0, -7, 46, 18, 9), skin, 4);

/** A cone with its rim at 0 0. */
function waffle(k) {
  const cone = 'M-29-6H29L5 82Q0 90-5 82Z';
  const grid = 'M-30 6L22 58M-14-8L30 36M-34 34L10 78M30 6L-22 58M14-8L-30 36M34 34L-10 78';
  return (
    k.solid(cone, '#dd9a55', 5) +
    k.clip(cone, k.line(grid, '#a9662f', 3.4, 0.5)) +
    k.solid(k.pill(0, -4, 68, 15, 7), '#e8ad68', 3)
  );
}
/** A scoop of ice cream that lies on 0 0, with something on top. */
const scoop = (k, tone, topping) =>
  k.solid(
    'M-41-4C-46-46-26-70 0-70C26-70 46-46 41-4C36 8 27-2 21 5C13 13 7 0-1 7C-10 14-17 0-24 5C-32 10-39 6-41-4Z',
    tone,
    8
  ) +
  k.line('M-26-32C-25-44-19-52-10-56', '#ffffff', 6.5, 0.7) +
  topping;

export const pictures = {
  // The alarm clock does what it can. He hugs it like a teddy, and he is still asleep. A whole day
  // goes by.
  jeszcze: {
    ms: 6500,
    still: 0.5,
    draw(t, k) {
      const [morning, noon, evening] = [
        k.ramp(t, 0, 0.23),
        k.ramp(t, 0.6, 0.8),
        k.ramp(t, 0.77, 1),
      ];
      const hours = 12 * morning + 2 * noon + 10 * evening;
      // The long hand goes round more slowly than it should, or one would not see it.
      const minute = 60 * ((3 * morning + 2 * noon + 3 * evening) % 1);
      const night = 1 - k.hold(hours, 3, 9.5, 15.5, 22);
      const ring = k.hold(t, 0.235, 0.26, 0.545, 0.57);

      // Sun and moon hang on one big wheel behind the stage.
      const wheel = (shift) => {
        const turn = 2 * PI * ((hours + shift) / 24);
        return [286 + 290 * sin(turn), 352 - 290 * cos(turn)];
      };
      const [sun, moon] = [wheel(12), wheel(0)];
      const sky =
        (sun[1] < 345 ? k.sun(...sun, 30, t) : '') + (moon[1] < 345 ? k.moon(...moon, 30) : '');

      // The arm comes out from under his chin and pulls the clock to his cheek.
      const out = k.ramp(t, 0.36, 0.41) * (1 - k.ramp(t, 0.86, 0.92));
      const near = k.pop(t, 0.4, 0.5) * (1 - k.ramp(t, 0.88, 0.97));
      const squeeze = 5 * k.beat(t, 0.52, 0.62);
      const [x, y] = [
        k.lerp(352, 332, near),
        206 - 7 * ring * abs(k.swing(t, 27)) * (1 - 0.6 * near),
      ];
      const clock = k.clock(0, 0, 54, {
        hour: (hours % 12) - minute / 60,
        minute,
        bells: true,
        ring,
        t: 3 * t,
      });
      const rays = [0.25, 0.345, 0.44].map((at) =>
        k.burst(x, y - 16, 84, k.span(t, at, at + 0.095), {
          count: 4,
          from: 0.03,
          to: 0.25,
          tone: 'coral',
          width: 9,
        })
      );
      const breath = 3 * k.swing(t, 2, 0.75);
      const hem = k.d`M166 276C166 246 184 ${222 - breath} 214 ${212 - breath}`;
      const quilt = k.d`${hem}C262 ${194 - breath} 372 ${196 - breath} 424 222Q440 230 440 250V300C440 314 430 318 410 318C330 322 240 322 178 316C164 308 164 292 166 276Z`;
      const seams =
        'M150 296C230 270 350 262 450 280M160 258C230 230 350 222 450 238M236 190C226 226 224 276 232 330M300 180C296 220 296 274 302 330M368 180C368 220 370 274 376 330';
      const pillow =
        'M64 240C42 204 48 142 90 138C124 118 184 130 196 170C210 208 202 256 164 264C120 274 82 266 64 240Z';
      // The bed trembles with the clock. He does not mind.
      const shiver = 1.2 * ring * k.swing(t, 54);
      return (
        daylight(k, night) +
        k.clip('M0 0H480V298Q240 276 0 298Z', sky) +
        k.shadow(240, 332, 226) +
        k.at(
          shiver,
          0,
          k.solid(
            'M22 326V172Q22 140 50 140Q78 140 78 172V326Q78 332 72 332H28Q22 332 22 326Z',
            'wood',
            7
          ) +
            k.solid(k.pill(230, 272, 330, 44, 16), 'paper', 7) +
            k.solid(pillow, '#e9f6f1', 9, '#5a9c94') +
            k.line('M82 234C76 224 74 212 75 202M94 242C90 236 88 230 88 224', '#b9d8d2', 4) +
            k.solid('M44 290H446V312Q446 316 442 316H48Q44 316 44 312Z', 'wood', 6) +
            k.solid(quilt, 'teal', 9) +
            k.clip(quilt, k.line(seams, '#8adccd', 3, 0.5) + k.line(hem, 'paper', 28)) +
            k.solid(
              'M420 326V232Q420 206 441 206Q462 206 462 232V326Q462 332 456 332H426Q420 332 420 326Z',
              'wood',
              6
            )
        ) +
        rays.join('') +
        k.at(x, y, clock, { angle: -9 * near }) +
        (out > 0.02
          ? k.at(206, 246, k.at(-206, -246, cuddle(k, x, y, squeeze)), { scale: out })
          : '') +
        k.at(shiver, 0, k.at(298, 300, sleeper(k, t), { angle: -47 })) +
        k.zzz(146, 114, 2 * t, { size: 26, side: -1, tone: k.blend('#4a87d3', '#a9d4f5', night) })
      );
    },
  },

  // The first tulip, and somebody made of snow who thinks that it is much too soon. And then his own
  // twigs begin to grow leaves.
  już: {
    ms: 6400,
    still: 0.74,
    draw(t, k) {
      const sprout = k.pop(t, 0.27, 0.4) * (1 - k.ramp(t, 0.83, 0.9));
      const swell = k.hold(t, 0.16, 0.27, 0.9, 0.99);
      const sunny = k.hold(t, 0.32, 0.48, 0.82, 0.92);
      const shock = k.hold(t, 0.35, 0.4, 0.88, 0.95);
      const melt = k.hold(t, 0.46, 0.8, 0.87, 0.97);
      const green = k.hold(t, 0.42, 0.58, 0.8, 0.88);
      const start = k.beat(t, 0.33, 0.39) + 0.8 * k.beat(t, 0.6, 0.66);
      const hop = k.beat(t, 0.355, 0.47) + 0.7 * k.beat(t, 0.625, 0.72);
      const mood = {
        shock,
        hop,
        look: k.hold(t, 0.18, 0.23, 0.88, 0.94),
        buds: k.span(t, 0.62, 0.72) * (1 - k.ramp(t, 0.86, 0.92)),
        // The snow has covered the flower again. What a relief.
        calm: k.hold(t, 0.89, 0.91, 0.97, 0.99),
      };
      // It flies off his forehead and runs down his sides, but never over his face.
      const sweat = rows(
        `-62 -216 -30 -26 0.44, 62 -222 28 -24 0.5, -60 -56 -4 36 0.56, -62 -216 -30 -26 0.64,
        60 -62 4 40 0.67, 62 -222 28 -24 0.7, -60 -56 -4 36 0.75`
      ).map(([x, y, dx, dy, at]) => {
        const u = k.span(t, at, at + 0.14);
        const [far, low] = [x + dx * u, y + (dy < 0 ? 4 * dy * u * (1 - u) + 22 * u : dy * u * u)];
        return k.at(168 + 0.92 * far, 326 + 0.92 * low, drop(k), {
          opacity: k.hold(u, 0, 0.15, 0.8, 1),
          angle: dy < 0 ? 0.6 * dx : 0,
        });
      });
      const crumbs = [-1.5, -0.8, -0.2, 0.7, 1.3].map((way, i) => {
        const u = k.span(t, 0.275, 0.42);
        const y = 296 - (110 + 18 * i) * u + 160 * u * u;
        const r = (8 - i) * (1 - k.ramp(u, 0.7, 1));
        return u && r ? k.oval(384 + 60 * way * u, y, r, 0.9 * r, '#ffffff') : '';
      });
      const [top, side] = [-16 - 24 * swell, -8 - 8 * swell];
      const heap = k.d`M-66 0C-50 ${side}-32 ${top} 0 ${top}C32 ${top} 50 ${side} 66 0Z`;
      return (
        k.backdrop('sky', { ground: 0 }) +
        k.gradient('snow', ['#ffffff', '#f7fbff', '#dcecf9']) +
        k.gradient('field', ['#ffffff', '#e4f1fb', '#b9d9f1'], 'x2="0" y2="1"') +
        k.gradient('heap', ['#ffffff', '#f6fbfe', '#dcedf9'], 'x2="0" y2="1"') +
        // The sun looks round the corner. It does not come up behind the flower.
        k.at(
          k.lerp(546, 402, sunny),
          k.lerp(-66, 76, sunny),
          k.oval(0, 0, 130, 130, 'glow', 0.9) + k.sun(0, 0, 34, t)
        ) +
        k.at(0, 0, k.snow(t, { count: 24 }), { opacity: 1 - sunny }) +
        k.path('M0 300C80 276 180 288 260 294C340 300 410 284 480 292V360H0Z', 'field') +
        k.shadow(170, 327, 88, 0.5) +
        k.oval(168, 328, 68 + 40 * melt, 9 + 6 * melt, '#9fcdf0', 0.9 * melt) +
        k.at(382, 324, meadow(k), { scale: green }) +
        k.at(382, 322, tulip(k, k.swing(t, 4)), { scale: max(0, 1.14 * sprout) }) +
        k.at(382, 324, grass(k, tufts, '#7ccb8b'), { scale: green }) +
        k.at(382, 328, k.path(heap, 'heap'), { sx: 1 - green, sy: (1 - green) ** 0.7 }) +
        k.at(
          168 + 1.4 * k.swing(t, 32) * (k.hold(t, 0.38, 0.4, 0.44, 0.58) + k.beat(t, 0.63, 0.74)),
          327,
          snowman(k, t, mood),
          {
            angle: 2 * k.swing(t, 3) * (1 - shock) - 5 * shock,
            sx: 0.92 * (1 + 0.06 * melt + 0.05 * start),
            sy: 0.92 * (1 - 0.07 * melt - 0.07 * start + 0.03 * hop),
          }
        ) +
        sweat.join('') +
        crumbs.join('')
      );
    },
  },

  // A shop that is a cake itself. One goes in thin and comes out round.
  cukiernia: {
    ms: 6500,
    still: 0.8,
    draw(t, k) {
      // The bites one hears from outside. Each time something is missing in the window.
      const bites = [0.22, 0.26, 0.3, 0.345, 0.39];
      const chew = bites.reduce((sum, at) => sum + k.beat(t, at - 0.01, at + 0.04), 0);
      const stock = bites.map(
        (at, i) =>
          1 -
          k.ramp(t, at, at + 0.015) +
          k.pop(t, 0.63 + 0.03 * ((5 - i) % 5), 0.71 + 0.03 * ((5 - i) % 5))
      );
      const plop = k.shake(t, 0.555, 0.72, 2);
      const open = k.hold(t, 0.09, 0.12, 0.165, 0.19) + k.hold(t, 0.43, 0.45, 0.6, 0.64);

      // He goes in, and on behind the wall to where the cakes are.
      const [comes, enters, gone] = [
        k.ramp(t, 0, 0.09),
        k.ramp(t, 0.11, 0.14),
        k.ramp(t, 0.135, 0.17),
      ];
      const thin = k.lerp(548, 354, comes) - 54 * enters - 62 * gone;
      // He comes back from the depth of the shop. The door is too narrow now, until it lets him go.
      const near = k.ramp(t, 0.43, 0.475);
      const stuck = k.hold(t, 0.465, 0.49, 0.545, 0.57);
      const pushes = k.hold(t, 0.49, 0.5, 0.535, 0.545) * k.swing(t, 70);
      const leaves = k.span(t, 0.9, 1) ** 2;
      const x = 1.6 * pushes + k.lerp(296, 398, k.pop(t, 0.54, 0.625)) + 200 * leaves;
      const full = k.hold(t, 0.605, 0.625, 0.88, 0.9) + stuck > 0.5;
      const pat = k.swing(t, 14) * k.hold(t, 0.64, 0.68, 0.86, 0.9);
      const love = k.span(t, 0.65, 0.89);
      // What one sees through the door: only the part that its leaf leaves free.
      const leaf = 264 + 64 * (1 - 0.86 * min(1, open));
      const free = 30 * k.span(t, 0.525, 0.54);
      const doorway = k.d`M${leaf - free} 340V196H296Q${328 + free} 196 ${328 + free} 230V340Z`;
      const guest = k.at(
        x,
        k.lerp(314, 326, near) - 26 * k.beat(t, 0.545, 0.625),
        roundBird(k, { full, pat }),
        {
          angle: 6 * k.swing(t, 12) * k.span(t, 0.89, 0.92),
          scale: k.lerp(0.36, 1, near),
          sx: 1 - 0.34 * stuck + 0.03 * plop,
          sy: 1 + 0.06 * stuck - 0.05 * plop + 0.015 * k.swing(t, 4),
        }
      );
      const visitor = k.at(
        thin,
        326 - 9 * abs(k.swing(comes, 1.5)) - 9 * enters,
        k.bird(0, 0, 44, { flip: true, sx: 0.82, sy: 1.1 }),
        { scale: 1 - 0.18 * enters }
      );
      const street =
        k.shadow(214, 324, 178) +
        k.at(208, 322, k.at(-222, -322, cakeShop(k, { stock, open, chew })), {
          sx: 1 + 0.035 * chew + 0.02 * plop + 0.006 * pushes,
          sy: 1 - 0.045 * chew - 0.02 * plop,
        }) +
        (t < 0.17
          ? k.shadow(thin, 327, 20, 1 - enters) + (gone ? k.clip(doorway, visitor) : visitor)
          : '') +
        (t > 0.43
          ? k.shadow(x, 328, 48, k.span(t, 0.47, 0.5)) + (t < 0.54 ? k.clip(doorway, guest) : guest)
          : '') +
        k.at(430 + 6 * k.swing(love, 1.5), 214 - 56 * love, k.heart(0, 0, 15), {
          scale: k.hold(love, 0, 0.2, 0.8, 1),
        });
      // A little smaller, so that the cherry has air above it.
      return k.backdrop('mint') + k.at(228, 328, k.at(-236, -328, street), { scale: 0.94 });
    },
  },

  // He sings in his suit of foam until the water stops. It is only taking a deep breath.
  prysznic: {
    ms: 6500,
    still: 0.13,
    draw(t, k) {
      // The water runs from `back` over the end of the round to `off`.
      const [off, back] = [0.36, 0.74];
      const long = 1 - back + off;
      const song = k.after(t, back) / long;
      const sings = song < 1;
      const slam = k.beat(t, 0.63, 0.72);
      const plop = k.beat(t, 0.555, 0.6);
      const up = k.hold(t, 0.4, 0.44, 0.59, 0.63);
      const boar = {
        x: 232,
        y: 318,
        height: 214,
        gaze: { x: 0.3 * up, y: -up },
        lean: sings ? 2.5 * k.swing(song, 3) : 0,
        sx: 1 + 0.08 * slam + 0.02 * plop,
        sy: 1 - 0.11 * slam - 0.03 * plop,
      };
      const act = sings ? ['talk', (2 * song) % 1] : ['rest', k.span(t, off, back)];
      const { crown: hair, angle, voice, mouth } = k.face('dzejson', ...act, boar);
      const snout = [mouth.x + 40, mouth.y - 34];

      // Each drop knows when it has left the shower, so the water stops from the top.
      const rain = (jets, size, tone) => {
        const drops = jets.flatMap(([x, slant, end = 322], i) =>
          range(4).map((j) => {
            const u = k.after(8 * t, 0.37 * i + j / 4);
            const y = 66 + 270 * u;
            const falls = y < end - size && k.after(t - u / 8, back) < long;
            return falls ? k.d`M${x + slant * u} ${y}l${(slant * size) / 270} ${size}` : '';
          })
        );
        return drops.join('') && k.line(drops.join(''), tone, 6, 0.9);
      };
      const far = [138, 160, 182, 206, 232, 256, 280, 304, 326].map((x, i) => [x, 8 * i - 32]);
      const near = rows('148 -38, 172 -26, 196 -8 126, 252 8 120, 292 30, 316 38');
      const falls = k.span(t, 0.52, 0.556) ** 2;
      const last =
        t < 0.557 &&
        k.at(snout[0], k.lerp(74, snout[1] - 10, falls), drop(k, '#4a9fe0'), {
          scale: 1.15 * k.ramp(t, 0.44, 0.52),
          sy: 1 + 0.25 * falls,
        });

      // The gush: a wall of water with its lower and its upper edge.
      const [low, high] = [
        k.lerp(66, 322, k.span(t, 0.62, 0.642)),
        k.lerp(66, 322, k.span(t, 0.7, 0.728) ** 1.5),
      ];
      const wall = () => {
        // Its sides billow on their way down, and only when it lets go of the shower is it open above.
        const edge = (side) => {
          const count = max(1, Math.round((low - high) / 22));
          return range(count + 1).map((i) => {
            const y = k.lerp(high, low, i / count);
            const billow =
              7 * k.ramp(y, 74, 120) * k.swing(y / 74, 1, (side < 0 ? 0.3 : 0) - 40 * t);
            return [232 + side * (99 + 0.06 * (y - 66)) + billow, y];
          });
        };
        const crest = range(5).map((i) => [308 - 38 * i, high + (i % 2 ? 0 : 0.09 * (high - 66))]);
        const outline = [...edge(-1), ...edge(1).reverse(), ...crest];
        const streaks = rows('144 7, 168 4, 190 9, 220 5, 248 10, 276 4, 298 8, 320 5').map(
          ([x, wide], i) => {
            const from = k.lerp(high, low, k.after(18 * t, 0.31 * i));
            const to = min(low - 6, from + 64);
            return to > from ? k.line(k.d`M${x} ${from}V${to}`, '#ffffff', wide, 0.7) : '';
          }
        );
        return (
          k.path(k.soft(outline, 11), 'water', 0.72) +
          k.clip(k.soft(outline, 11), k.path('M120 40H158V340H120Z', '#ffffff', 0.28)) +
          streaks.join('')
        );
      };
      // Where it lands it turns white.
      const churn = k.hold(t, 0.638, 0.655, 0.715, 0.745);
      const surf = range(10).map((i) => {
        const r = (13 + 6 * abs(k.swing(t, 22, 0.37 * i))) * (0.55 + 0.45 * churn);
        return k.disc(115 + 26 * i, 324 - 0.6 * r, r);
      });
      const spray = [-1, 1].flatMap((side) =>
        range(5).map((i) => {
          const u = k.span(t, 0.64 + 0.012 * i, 0.78 + 0.01 * i);
          const [x, y] = [
            104 + (44 + 26 * i) * u,
            306 - (110 + 40 * i) * u + (180 + 26 * i) * u * u,
          ];
          const r = (11 - 1.5 * i) * (1 - k.ramp(u, 0.6, 1));
          return u && r ? k.oval(232 + side * x, y, r, r, i % 2 ? '#7cc1f3' : '#ffffff') : '';
        })
      );
      const bubbles = range(5).map((i) => {
        const [u, side, r] = [k.after(t, i / 5), i % 2 ? 1 : -1, 9 + 3 * (i % 3)];
        const ball =
          k.path(k.disc(0, 0, r), '#ffffff', 0.4) +
          k.line(k.disc(0, 0, r), '#ffffff', 2, 0.9) +
          k.oval(-0.35 * r, -0.35 * r, 0.24 * r, 0.3 * r, '#ffffff');
        return k.at(236 + side * (112 + 36 * u) + 7 * k.swing(t, 3, i / 5), 262 - 200 * u, ball, {
          scale: k.hold(u, 0, 0.12, 0.88, 0.98),
        });
      });
      const notes = ['blue', 'coral'].map((tone, i) => {
        const u = k.after(3 * t + 0.9, i / 2);
        return k.at(voice.x + 34 + 44 * u, voice.y - 6 - 96 * u, k.note(0, 0, 21, tone, i === 1), {
          angle: 12 * k.swing(t, 4, i / 3),
          scale: k.hold(song, 0.03, 0.08, 0.9, 0.98) * k.hold(u, 0, 0.2, 0.75, 1),
        });
      });

      // His hair droops when the water stops, is washed flat, and jumps up again.
      const limp = k.hold(t, 0.38, 0.5, 0.63, 0.65);
      const flat = t < 0.78 ? k.ramp(t, 0.63, 0.645) : 1 - k.pop(t, 0.78, 0.86);
      const hop = 34 * k.beat(t, 0.64, 0.76);
      const rattle = 1.6 * k.hold(t, 0.585, 0.6, 0.7, 0.72) * k.swing(t, 80);
      return (
        k.backdrop('lilac') +
        k.gradient('foam', ['#ffffff', '#f6fcff', '#dcedf9']) +
        k.gradient('water', ['#8ccbf5', '#6cb8f0', '#4a9fe0']) +
        rain(far, 30, '#5fb1ee') +
        k.at(rattle, 0, showerHead(k)) +
        k.shadow(236, 340, 186) +
        k.solid('M54 316H418C418 334 404 343 386 343H86C68 343 54 334 54 316Z', 'paper', 6) +
        k.oval(236, 316, 182, 14, '#a9d8f7') +
        k.oval(236, 314, 168, 10, '#cdeafc') +
        k.actor('dzejson', ...act, boar) +
        k.at(232, 318, foam(k, suit, { folds: suitFolds, bubbles: suitBubbles }), {
          angle: boar.lean,
          sx: boar.sx,
          sy: boar.sy,
        }) +
        k.at(hair.x, hair.y + 6, hairdo(k, limp), {
          angle: angle + (sings ? 6 * k.swing(song, 3, -0.15) : 0),
          sx: 1 + 0.25 * flat,
          sy: 1 - 0.7 * flat,
        }) +
        foam(k, rows('90 314 12, 110 309 16, 134 315 13'), { shade: 5, bubbles: [[104, 309, 5]] }) +
        k.at(368, 318 - hop + 1.5 * k.swing(t, 3), rubberDuck(k), {
          angle: 3 * k.swing(t, 3, 0.25) - 0.5 * hop,
        }) +
        rain(near, 34, '#ffffff') +
        (last || '') +
        k.burst(...snout, 22, k.span(t, 0.555, 0.61), {
          count: 5,
          from: -0.22,
          to: 0.22,
          tone: '#5fb1ee',
          width: 5,
        }) +
        (low - high > 6 ? wall() : '') +
        k.at(0, 0, k.solid(surf.join(''), 'foam', 4, '#5f9fd4'), { opacity: min(1, 1.5 * churn) }) +
        spray.join('') +
        bubbles.join('') +
        notes.join('')
      );
    },
  },

  // Find the difference: a beaver and a tree, a beaver and … He has no idea what one is talking about.
  różnica: {
    ms: 6500,
    still: 0.82,
    draw(t, k) {
      const paints =
        k.gradient('view', ['#e6f6fd', '#c0e4f8', '#a5d6f4'], 'x2="0" y2="1"') +
        k.gradient('bark', ['#dc9a5c', '#c57f46', '#9d5c33'], 'x2="1" y2="0"');
      const near = k.hold(t, 0.12, 0.17, 0.35, 0.4);
      const gnaw = k.ramp(t, 0.18, 0.35);
      const chews = k.hold(t, 0.165, 0.19, 0.335, 0.36);
      const teeth = chews * k.swing(t, 24);
      const fall = k.span(t, 0.37, 0.5) ** 2.6;
      const thud = k.shake(t, 0.49, 0.62, 3);
      const innocent = k.hold(t, 0.44, 0.48, 0.92, 0.96);
      const eyes = k.hold(t, 0.05, 0.08, 0.4, 0.44) - innocent;

      // Both of them breathe and blink in time. Only one gets hungry.
      const calm = { x: -26, y: 118, height: 150 };
      const hungry = {
        ...calm,
        x: -26 + 12 * near + 1.5 * teeth,
        gaze: { x: eyes, y: -innocent },
        lean: 16 * near + 2 * teeth,
        sy: 1 - 0.1 * near,
      };
      const phase = (2 * t) % 1;
      const act = chews ? ['talk', (0.25 + 0.05 * teeth) * chews] : ['rest', phase];

      const w = k.lerp(14.5, 2.5, gnaw);
      const bitten = min(1, 3 * gnaw);
      // It tips over and slides off its stump, out of the picture.
      const slides = k.ramp(fall, 0.4, 1);
      const falling =
        fall < 1
          ? k.at(4 + 48 * slides, -58 + 14 * slides, k.at(-4, 58, upperTree(k, w, bitten)), {
              angle: 104 * fall,
            })
          : '';
      // Where the chips land, how they lie and how high they fly: up and away, or down past his paws.
      // They stay there until the tree grows again.
      const chips = rows(
        `84 116 10 50, 30 115 40 4, 88 107 -40 64, 60 126 20 30, 40 124 -25 4, 76 124 60 56,
        18 121 0 4, 92 118 -15 72`
      ).map(([x, y, turn, up], i) => {
        const u = k.span(t, 0.185 + 0.019 * i, 0.265 + 0.019 * i);
        const [cx, cy] = [k.lerp(56, x, u), k.lerp(56, y, up > 9 ? u : u * u) - up * sin(PI * u)];
        const chip = k.path('M-7-3H7L5 4H-6Z', timber);
        return u && t < 0.92 ? k.at(cx, cy, chip, { angle: turn + 320 * (1 - u) }) : '';
      });
      const plant =
        t < 0.18 || t > 0.92
          ? k.at(56, 114, tree(k), { scale: t < 0.5 ? 1 : 0.3 + 0.7 * k.pop(t, 0.92, 0.99) })
          : k.at(56, 114, falling + stump(k, w, bitten));

      // The red pencil comes, draws its ring, and goes.
      const drawn = k.ramp(t, 0.6, 0.72);
      const ring = range(41).map((i) => {
        const [x, y] = ringAt(min(i / 40, drawn));
        return (i ? 'L' : 'M') + k.n(x) + ' ' + k.n(y);
      });
      const away = 1 - k.hold(t, 0.55, 0.6, 0.74, 0.8);
      const [px, py] = ringAt(drawn);
      const whistle = k.hold(t, 0.5, 0.54, 0.88, 0.92);
      const u = k.after(5 * t, 0.6);
      const note = k.at(291 - 11 * u, 162 - 46 * u, k.note(0, 0, 16, 'navy'), {
        angle: -10 * k.swing(t, 5),
        scale: whistle * k.hold(u, 0, 0.2, 0.75, 1),
      });
      return (
        k.backdrop('dusk') +
        paints +
        puzzlePage(k, 124, k.at(56, 114, tree(k)) + k.actor('teodor', 'rest', phase, calm), {
          angle: -1.4,
          jolt: 0.4 * thud,
        }) +
        puzzlePage(k, 356, plant + k.actor('teodor', ...act, hungry) + chips.join(''), {
          angle: 1.4,
          jolt: thud,
        }) +
        note +
        (drawn
          ? k.at(0, 0, k.line(ring.join(''), 'red', 9), { opacity: 1 - k.ramp(t, 0.9, 0.94) })
          : '') +
        (away < 1
          ? k.at(px + 150 * away, py - 230 * away, redPencil(k), { angle: 28, scale: 1.1 })
          : '')
      );
    },
  },

  // It was due at six. The engine is a snail, and one of the guests has grown a beard.
  opóźnienie: {
    ms: 6500,
    still: 0.72,
    draw(t, k) {
      const over = k.ramp(t, 0.89, 0.995);
      const time = 6 + 3 * k.ramp(t, 0.03, 0.86) + 9 * over;
      const waited = k.ramp(t, 0.12, 0.72) * (1 - k.ramp(t, 0.89, 0.95));
      const night = k.hold(t, 0.14, 0.36, 0.89, 1);
      // Four times it stretches. The shell follows, then its tail, and at last the carriage.
      const pull = (later) => 7 * k.swing(t, 4, -later);
      const creep = { head: pull(0), shell: pull(0.14), tail: pull(0.2) };
      const car = 110 + pull(0.24);
      const way = (160 * t + 6 * k.swing(t, 4, 0.4) + 40) % 40;
      const sleepers = range(14).map((i) =>
        k.solid(k.pill(40 * i - way + 10, 330, 24, 13, 5), 'wood', 3)
      );
      const smoke = range(3).map((i) => {
        const u = k.after(t, i / 3);
        return k.puff(284 + creep.shell - 60 * u, 134 - 62 * u, 30, u, { opacity: 0.85 });
      });
      return (
        k.backdrop('dusk', { to: 'night', by: night }) +
        afterglow(k, night) +
        k.clock(88, 88, 56, { time, since: over ? undefined : 6, tone: 'blue' }) +
        smoke.join('') +
        sleepers.join('') +
        k.line('M-10 319H490', '#6f7c90', 9) +
        k.line('M-10 316.5H490', '#e8eef2', 3) +
        k.oval(car, 248, 130, 84, 'glow', 0.4 * night) +
        k.shadow(car, 317, 88, 0.6) +
        k.shadow(306, 317, 130, 0.6) +
        k.line(k.d`M${car + 70} 288H${210 + creep.tail}`, 'navy', 9) +
        k.at(car, 312, carriage(k, t, waited)) +
        k.at(306, 316, snailEngine(k, t, creep)) +
        (waited > 0.6 ? k.zzz(car + 58, 194, 2 * t, { size: 18, tone: '#fff6dc' }) : '')
      );
    },
  },

  // Nobody comes to eat, and the soup gets cold: so cold that there is skating on it.
  stygnąć: {
    ms: 6500,
    still: 0.66,
    draw(t, k) {
      const cold = k.ramp(t, 0.12, 0.54) * (1 - k.ramp(t, 0.88, 0.97));
      // Where the ice begins. It comes from the right.
      const edge = k.lerp(398, 180, cold);
      const shore = k.d`M${edge} 130C${edge + 26} 152 ${edge - 22} 166 ${edge + 8} 182C${edge + 34} 196 ${edge - 14} 206 ${edge + 18} 236`;
      const cracks = 'M262 156L288 166L304 158M334 208L348 196L370 199';
      const frost = k.d`M${edge + 6} 150V200C${edge + 10} 223 ${edge + 58} 224 ${edge + 50} 250C${edge + 43} 270 ${edge + 80} 282 ${edge + 70} 328`;

      // It skates round and round, and the ice keeps the trace.
      const [from, to] = [0.46, 0.88];
      const spot = (at) => {
        const turn = 5 * PI * k.span(at, from, to);
        return [294 + 62 * cos(turn), 184 + 15 * sin(turn)];
      };
      const [x, y] = spot(t);
      const glide = max(-1, min(1, (x - spot(t - 0.012)[0]) / 2.4));
      const facing = t < from ? -1 : t > to ? k.lerp(-1, 1, k.span(t, to, to + 0.02)) : glide;
      const trace = range(41)
        .map((i) => t - 0.12 + 0.003 * i)
        .filter((at) => at > from && at < to)
        .map(spot)
        .map(([a, b], i) => (i ? 'L' : 'M') + k.n(a) + ' ' + k.n(b + 4));
      const comes = 1 - k.ramp(t, 0.42, 0.49);
      const flees = k.span(t, to, 0.97) ** 1.4;
      const px = x + 150 * comes + 120 * flees;
      const guest = skater(k, {
        wing: flees ? 0.5 + 0.5 * k.swing(t, 40) : 0.35 + 0.35 * k.swing(t, 5),
        blink: k.beat(t, 0.72, 0.75),
        open: flees ? 1 : 0,
      });

      const flakes = range(11).map((i) => {
        const u = k.after(2 * t, 0.5698 * i);
        const fx = 236 + 240 * k.after(0.7549 * i, 0) + 8 * k.swing(u, 1, 0.3 * i);
        return k.d`M${fx} ${-10 + 250 * u}v.1`;
      });
      const air = (offset, color, opacity) =>
        `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`;
      return (
        k.backdrop('peach') +
        `<radialGradient id="${k.id('frost')}">${air(0, '#74b9ec', 1) + air(0.45, '#acd8f6', 0.95) + air(0.72, '#dcf0fb', 0.75) + air(1, '#f3fafd', 0)}</radialGradient>` +
        k.gradient('soup', ['#f7a04a', '#ea7a2c', '#cf5a22']) +
        k.gradient('ice', ['#f4fbff', '#d8effc', '#a9d5f4']) +
        k.oval(k.lerp(800, 470, cold), 180, 330, 330, 'frost') +
        k.at(0, 0, k.line(flakes.join(''), '#ffffff', 9), { opacity: k.ramp(cold, 0.3, 0.8) }) +
        k.shadow(240, 326, 150) +
        k.clip(
          frost + 'H60V150Z',
          dish(k, 'coral') + k.line('M112 214C124 250 152 276 186 288', '#ffc9b8', 9, 0.7)
        ) +
        k.clip(frost + 'H420V150Z', dish(k, '#a9d5f6', '#58a5e4')) +
        k.clip(bowl + foot, k.line(frost, '#ffffff', 5)) +
        rim(k, 'cream', '#d9a877') +
        k.clip(surface, soup(k, t)) +
        k.clip(
          shore + 'H420V130Z',
          rim(k, '#eef8ff', '#7fbdec') +
            k.path(surface, 'ice') +
            k.line(cracks, '#ffffff', 2.4, 0.9) +
            (trace.length > 1 ? k.line(trace.join(''), '#ffffff', 4) : '')
        ) +
        k.clip(surface, k.line(shore, '#ffffff', 5)) +
        icicles(k, edge) +
        k.at(290, 158, k.steam(0, 0, 2 * t, { size: 74 }), { opacity: 1 - k.ramp(cold, 0, 0.5) }) +
        k.at(164, 160, k.steam(0, 0, 2 * t + 0.2, { size: 74 }), { opacity: 1 - 0.45 * cold }) +
        (t > 0.42 && t < 0.97
          ? k.clip(
              surface,
              k.oval(px, y + 6, 24, 5, '#2b6ea8', 0.28 * max(0, 1 - 4 * flees) * (1 - comes))
            ) +
            k.at(px, y - 220 * flees - 150 * comes ** 1.6, guest, {
              angle: 7 * k.swing(t, 5, 0.1) * (1 - flees),
              sx: turned(facing),
            })
          : '')
      );
    },
  },

  // Mango or mint? A chameleon can look at both at the same time, and each half of its skin has made
  // up its mind. It sways and sways until its head spins. In the end the tongue decides.
  wybierać: {
    ms: 6500,
    still: 0.02,
    draw(t, k) {
      const mango = ['#f7bd3f', '#d9852a', '#ffecb8'];
      const mint = ['#4bbdb1', '#23807f', '#cdf3e6'];
      // 0 is all mango, 1 is all mint.
      const taste = track(
        k,
        t,
        rows(`0 0.5, 0.05 0.5, 0.13 0, 0.2 0, 0.29 1, 0.36 1, 0.43 0, 0.46 0, 0.52 1, 0.54 1, 0.6 0.5,
          0.71 0.5, 0.745 0, 0.93 0, 1 0.5`)
      );
      const dizzy = k.hold(t, 0.57, 0.61, 0.67, 0.71);
      const licks = k.hold(t, 0.745, 0.77, 0.785, 0.815);
      const full = k.hold(t, 0.81, 0.82, 0.86, 0.9);
      const eye = (side) => {
        // It leaves its own flavour only when the other one has won.
        const other = k.ramp(side < 0 ? taste : 1 - taste, 0.62, 0.95);
        const spin = 2 * PI * 6 * side * t;
        const [x, y] = [side * (1 - 2 * other), -0.1];
        return [k.lerp(x, cos(spin), dizzy), k.lerp(y, sin(spin), dizzy)];
      };
      const looks = {
        left: eye(-1),
        right: eye(1),
        glad: k.hold(t, 0.81, 0.816, 0.94, 0.945),
        gape: k.hold(t, 0.74, 0.745, 0.815, 0.82),
        full,
        lean: 15 * (taste - 0.5) + 2 * k.swing(t, 4) - 5 * licks + 5 * dizzy * k.swing(t, 9),
      };
      // The two flavours meet at a line that waves like the water in a glass.
      const x = taste < 0.5 ? k.lerp(280, 0, 2 * taste) : k.lerp(0, -210, 2 * taste - 1);
      const wave = (shift) => x + 9 * k.swing(t, 5, shift);
      const tide = k.d`M${wave(0)}-340C${wave(0.2) + 22}-250 ${wave(0.4) - 26}-170 ${wave(0.6)}-90Q${wave(0.7) + 14}-40 ${wave(0.8)} 30H290V-340Z`;
      const stripes = k.line(
        'M-64-60Q-54-52-46-52M-67-84Q-58-76-48-76M-62-108Q-54-100-46-100',
        mango[1],
        5,
        0.6
      );
      const dots = rows('58 -56 5, 57 -76 6, 55 -98 5')
        .map(([a, b, r]) => k.oval(a, b, r, r, mint[1], 0.7))
        .join('');
      const pose = (art) => k.at(236, 326, art, { sx: 0.87, sy: 0.87 + 0.012 * k.swing(t, 4) });

      const cherry =
        k.line('M2-82Q8-98 20-102', '#4b7a3a', 4) + k.solid(k.disc(0, -76, 12), 'red', 4);
      const chips = k.line(
        'M-22-14l5 3M-2-28l4-4M18-18l5-2M10-50l-4-3M-14-46l4 2M28-36l1 5',
        '#5a2f1e',
        6.5
      );
      const near = (side) => k.ramp(side < 0 ? 1 - taste : taste, 0.5, 1);
      const hold = (side) => [236 + 112 * side, 216 - 12 * near(side)];
      const [[ax, ay], [bx, by]] = [hold(-1), hold(1)];
      const high = t < 0.93 ? 0 : 230 * (1 - k.span(t, 0.93, 0.965) ** 2);
      const lands = k.beat(t, 0.955, 0.995);
      const eaten = t > 0.785 && t < 0.93;
      const golden = scoop(k, 'gold', cherry);
      // Out like an arrow, and back with the whole scoop.
      const [mx, my] = [236, 178];
      const tip = [k.lerp(mx, ax + 22, licks), k.lerp(my, ay - 36, licks)];
      const tongue =
        licks > 0.01
          ? k.line(
              k.d`M${mx} ${my}Q${(mx + tip[0]) / 2} ${my - 6} ${tip[0]} ${tip[1]}`,
              '#d9536b',
              17
            ) +
            k.line(
              k.d`M${mx} ${my - 2}Q${(mx + tip[0]) / 2} ${my - 9} ${tip[0]} ${tip[1] - 2}`,
              '#ff8a95',
              11
            ) +
            k.solid(k.disc(tip[0], tip[1], 13), '#ff8a95', 4)
          : '';
      const wonders = 1 - k.hold(t, 0.04, 0.08, 0.95, 0.99) + k.hold(t, 0.57, 0.6, 0.69, 0.72);
      return (
        k.backdrop('rose') +
        k.shadow(240, 328, 96) +
        k.at(238, 37, k.question(0, 0, 20, 'plum'), {
          scale: wonders,
          angle: 7 * k.swing(t, 6),
        }) +
        pose(chameleon(k, mango, looks, stripes)) +
        pose(k.clip(tide, chameleon(k, mint, looks, dots))) +
        k.at(ax, ay, waffle(k), { angle: -6 }) +
        k.at(bx, by, waffle(k) + k.at(0, -4, scoop(k, 'teal', chips)), { angle: 6 }) +
        (eaten && licks > 0.01
          ? k.at(tip[0] - 22 * licks, tip[1] + 32, golden, { scale: 0.35 + 0.65 * licks })
          : '') +
        tongue +
        (eaten
          ? ''
          : k.at(ax, ay - 4 - high, golden, {
              angle: -6,
              sx: 1 + 0.12 * lands,
              sy: 1 - 0.14 * lands,
            })) +
        // The tide also runs over the hands.
        k.at(ax - 3, ay + 26, clasp(k, taste > 0.8 ? mint : mango), { angle: -14 }) +
        k.at(bx + 3, by + 26, clasp(k, taste < 0.27 ? mango : mint), { angle: 14 })
      );
    },
  },
};
