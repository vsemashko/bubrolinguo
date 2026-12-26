import { box, relief, repeat } from '../everyday/stage.mjs';

/** A small travelling fox, 180 tall, with its feet on (x,y). The right paw can carry a prop. */
export function fox(k, t, x, y, scale = 1, options = {}) {
  const {
    step = 0,
    head = 0,
    lean = 0,
    flip = false,
    tail = 0,
    arm = 0,
    pack = false,
    prop = '',
    mood = 'smile',
    shirt = 'teal',
    coat = 'orange',
    hat = '',
    look = 0,
    bend = 0,
    pulling = '',
  } = options;
  const bob = 4 * Math.abs(step);
  const close = k.beat(t, 0.07, 0.145) + k.beat(t, 0.78, 0.83) > 0.62;
  const surprised = mood === 'oh';
  const sad = mood === 'sad';
  const eye = (cx) =>
    k.at(
      cx,
      1,
      (close || mood === 'joy' || mood === 'sleep'
        ? k.line(mood === 'sleep' ? 'M-8 0Q0 9 8 0' : 'M-8 2Q0-10 8 2', '#43212c', 4.5)
        : k.oval(0, 0, 10, 12, '#fffefa') +
          k.oval(1 + look, 0, 8.2, 10.6, '#402127') +
          k.oval(2 + look, 5, 4, 3, '#924928') +
          k.oval(-1 + look, -4, 3.8, 4, '#fffdfa') +
          k.oval(5 + look, 1.8, 1.5, 1.5, '#fffdfa')) +
        (sad ? k.line(cx < 0 ? 'M-9-13l13-6' : 'M9-13l-13-6', '#672f27', 4) : '')
    );
  const foot = (side) =>
    k.at(
      side * 19,
      -38 - bob,
      k.line('M0 0L1 26', side < 0 ? '#683a30' : '#8c4633', 19) +
        k.path('M-10 22Q0 17 10 21L18 26Q25 37 15 37H-6Q-15 37-10 22Z', 'navy') +
        k.line('M-8 35H16', '#ffefc0', 4),
      { angle: -step * side * 43 + 4 * side }
    );
  const plume = k.at(
    -19,
    -56,
    relief(k, 'M10 5C-21-46-53-5-86-52C-116 26-46 60 10 5Z', coat, 5) +
      k.path('M-86-52Q-58-20-40-26Q-59-13-48-2L-69-7L-63 9Q-82 7-92 0Q-98-28-86-52Z', 'cream') +
      k.line('M-78 13Q-68 25-42 26', '#ffd78a', 5),
    { angle: tail + 11 * k.swing(t, 2) }
  );
  const ear = (side) =>
    k.at(
      34 * side,
      -24,
      relief(k, 'M-23-8Q8-54 21-54Q32-50 20 24Z', coat, 4) +
        k.path('M-8-7Q8-34 16-37L12 3Z', '#884033') +
        k.path('M-3-7Q4-20 12-24L12 3Z', 'pink'),
      { sx: side, angle: side * (3 + 3 * k.swing(t)) }
    );
  const face = k.at(
    7,
    -110,
    ear(-1) +
      ear(1) +
      relief(
        k,
        'M-59-9C-54-54 43-60 54-19Q58-3 68 8L59 9Q60 18 67 21Q47 50 0 49Q-48 49-68 20L-58 13L-70 8Q-61 1-59-9Z',
        coat,
        5
      ) +
      k.path('M-61 17C-49-2-26 7 6 16C39 4 54 3 62 17Q38 49-1 48Q-43 48-61 17Z', 'paper') +
      k.path('M-13-40Q-5-53 11-43L24-51Q24-37 12-31Z', coat) +
      eye(-19) +
      eye(32) +
      k.oval(-36, 16, 10, 5, '#ff8b79') +
      k.oval(47, 15, 8, 5, '#ff8b79') +
      k.path('M-2 14Q6 10 17 14Q16 22 8 23Q0 23-2 14Z', '#502730') +
      (surprised
        ? k.oval(9, 32, 5, 6, '#643130')
        : k.line(sad ? 'M-1 34Q8 23 18 34' : 'M-3 27Q6 38 18 26', '#5d2d30', 3.3)) +
      hat,
    { angle: head + 2 * k.swing(t, 2) }
  );
  const reach = options.reach ?? 0;
  const paw = k.at(
    22,
    -62,
    k.line(k.d`M-7 0Q5 19 ${29 + reach} 15`, k.ink(shirt), 21) +
      k.line(k.d`M-7-2Q5 15 ${29 + reach} 12`, shirt, 18) +
      k.oval(34 + reach, 12, 12, 11, '#823e31') +
      k.at(34 + reach, 11, prop, { angle: -arm }),
    { angle: arm }
  );
  // A bow pivots at the hips so that the knees and shoes stay on the ground.
  const upper =
    (pack ? backpack(k, -41, -57, 0.53, -14) : '') +
    relief(k, 'M-29-69Q-43-42-34-27Q-3-15 34-27Q42-53 28-76Z', shirt, 5) +
    k.path('M-16-41Q1-36 16-41V-27H-16Z', '#fff2c4', 0.47) +
    k.line('M-28-60Q0-46 28-60', 'coral', 13) +
    k.at(-23, -53, k.line('M1 0L-21 7', 'coral', 11), { angle: 18 * k.swing(t, 3) }) +
    face +
    k.at(
      -26,
      -55,
      k.line('M0 0Q-12 2-17 13', shirt, 17) + pulling + k.oval(-18, 17, 10, 11, '#823e31'),
      { angle: pulling ? 0 : 30 * step }
    ) +
    paw;
  return k.at(
    x,
    y,
    plume +
      foot(-1) +
      foot(1) +
      (bend ? k.at(0, -38 - bob, k.at(0, 38, upper), { angle: bend }) : k.at(0, -bob, upper)),
    { scale, sx: flip ? -1 : 1, angle: lean }
  );
}

/** A zipped rucksack around its centre. */
export function backpack(k, x, y, scale = 1, angle = 0, tone = 'blue') {
  return k.at(
    x,
    y,
    k.line('M-17-47Q-18-88 16-65L19-46', k.ink(tone), 10) +
      relief(k, k.pill(0, 0, 99, 117, 29), tone, 6) +
      k.line('M-35-4V-23Q-32-43-16-43H13Q33-42 34-20', k.ink(tone), 6) +
      box(k, -32, -18, 8, 18, 'gold') +
      box(k, 0, 21, 76, 45, 'cream', 13) +
      k.line('M-29 13H29', 'wood', 4) +
      k.oval(0, -23, 10, 10, 'gold') +
      k.line('M-4-23H4', '#fff4da', 4),
    { angle, scale }
  );
}

export function tree(k, x, y, scale = 1, tone = 'pine') {
  return k.at(
    x,
    y,
    k.line('M0 0V-87', '#92532e', 16) +
      repeat(3, (i) =>
        k.at(
          0,
          -i * 29 - 27,
          k.path('M-43 0Q-53-2-44-13L-5-72Q0-78 5-72L44-13Q53-1 42 0Q0 16-43 0Z', tone) +
            k.path('M-42-7L-4-67L-12-27L-5-34L-20-10Z', '#e7ef95', 0.24),
          { scale: 1 - i * 0.13 }
        )
      ),
    { scale }
  );
}

export function meadow(k, road = false) {
  return (
    k.path('M0 202Q107 96 290 240H0ZM480 168Q361 147 253 224H480Z', '#7dc0ae') +
    k.path('M0 209Q140 178 269 216T480 200V360H0Z', 'leaf') +
    k.path('M0 244Q222 194 480 252V360H0Z', '#a0d36e') +
    k.line('M39 312l9 9l8-14M116 254l6 7l7-9M447 264l-6 10l-11-8', '#4b9d52', 5) +
    (road
      ? k.path('M0 263Q173 238 480 269V337Q191 312 0 346Z', '#ffe0a2') +
        k.line('M91 303h20M50 312h20M394 279h28', '#d89757', 5, 0.72)
      : '')
  );
}

export function cabin(k, x, y, scale = 1, roof = 'coral', door = 'navy', windows = 'sky') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 123) +
      box(k, 0, -59, 166, 118, 'cream', 7) +
      box(k, 0, -6, 173, 13, 'wood') +
      k.path('M-82-114L0-164L82-114Z', 'cream') +
      box(k, 51, -141, 24, 46, 'wood', 4) +
      k.line('M-94-101L0-163L94-101', k.ink(roof), 24) +
      k.line('M-97-107L0-168L97-107', roof, 21) +
      k.line('M-80-121L-20-159', '#fffad1', 4, 0.64) +
      k.oval(0, -118, 15, 15, 'wood') +
      k.oval(0, -118, 11, 11, windows) +
      box(k, -27, -41, 58, 80, 'wood', 14) +
      box(k, -27, -38, 46, 74, door, 10) +
      k.oval(-13, -36, 4, 5, 'gold') +
      box(k, 40, -54, 49, 54, '#ffffff', 6) +
      box(k, 40, -54, 40, 45, windows, 4) +
      k.line('M40-77v46M19-52h42', '#fffdfa', 4) +
      box(k, 40, -26, 59, 8, 'wood'),
    { scale }
  );
}

export function pennant(k, t, x, y, h = 118, tone = 'coral') {
  const wave = 7 * k.swing(t, 3);
  return k.at(
    x,
    y,
    k.line('M0-2V-133', 'navy', 8) +
      k.path(k.d`M2-129Q30 ${wave - 142} 76 ${wave - 106}Q34 ${wave - 95} 2-82Z`, tone) +
      k.oval(0, -134, 7, 7, 'gold') +
      k.line('M12-117l16 5', '#fff7d1', 6),
    { scale: h / 140 }
  );
}

export function pin(k, x, y, scale = 1, tone = 'red', inside = '') {
  return k.at(
    x,
    y,
    relief(k, 'M-34-64C-34-110 34-110 34-64Q34-42 0 0Q-34-42-34-64Z', tone, 4) +
      k.oval(0, -65, 20, 20, 'paper') +
      (inside ? k.at(0, -65, inside) : k.oval(0, -65, 12, 12, tone)) +
      k.line('M-25-67Q-24-80-15-84', '#ffffff', 4, 0.86),
    { scale }
  );
}

/** Cardboard carton, wider than tall, facing the viewer. */
export function carton(k, x, y, scale = 1, open = 0, inside = '') {
  const lip = 126 * open;
  return k.at(
    x,
    y,
    k.shadow(0, 68, 124) +
      box(k, 0, -13, 184, 139, 'wood') +
      k.path('M-87-70H87V24H-87Z', '#6e3925') +
      inside +
      relief(k, 'M-94-41H94V61Q94 67 86 67H-86Q-94 67-94 61Z', '#e69850', 7) +
      k.path('M-14-41H14V-10L4-14L-4-10L-14-16Z', 'cream') +
      box(k, -49, 17, 51, 34, 'paper', 5) +
      k.line('M-66 10h27M-66 20h15', '#b57a49', 4) +
      k.path(k.d`M-94-42L-91-79H${-lip}L${-lip} -42Z`, '#ffcb7e') +
      k.path(k.d`M94-42L91-79H${lip}L${lip} -42Z`, '#ffda9d'),
    { scale }
  );
}

/** A van's wheels turn with its travel. The load stays behind the side panel. */
export function van(
  k,
  x,
  y,
  scale,
  t,
  { tone = 'coral', flip = false, load = '', driver = '', bounce = 0 } = {}
) {
  const wheel = (cx) =>
    k.at(
      cx,
      -25,
      k.oval(0, 0, 26, 26, '#252440') +
        k.oval(0, 0, 19, 19, 'navy') +
        k.oval(0, 0, 14, 14, 'steel') +
        k.line('M-8 0H8M0-8V8', '#697397', 4),
      { angle: 360 * t }
    );
  return k.at(
    x,
    y,
    k.shadow(0, 1, 132) +
      k.at(
        0,
        bounce,
        (load ? k.at(-51, -77, load) : box(k, -52, -76, 127, 83, tone, 17)) +
          relief(
            k,
            'M-122-65Q-122-78-109-78H-9V-116Q-8-130 11-130H43Q65-130 70-115L88-78Q119-75 121-57V-32H-122Z',
            tone,
            6
          ) +
          k.path('M5-113Q5-118 12-118H44Q54-118 57-111L74-77H5Z', '#c6f4f4') +
          k.at(34, -76, driver) +
          k.line('M5-76H75', tone, 5) +
          k.line('M13-108v14', '#ffffff', 5) +
          k.line('M-110-67H-40', '#fff7cd', 6) +
          k.line('M-123-34H118', 'navy', 10) +
          box(k, 110, -56, 20, 20, 'gold') +
          box(k, 115, -34, 29, 14, 'steel') +
          k.line('M7-61h13', k.ink(tone), 6)
      ) +
      wheel(-75) +
      wheel(72),
    { scale, sx: flip ? -1 : 1 }
  );
}

export function marker(k, x, y, scale, tone = 'teal', side = 1) {
  return k.at(
    x,
    y,
    k.shadow(0, 3, 69) +
      box(k, 0, -72, 17, 150, 'wood', 6) +
      k.line('M-4-56V-13', '#ffe297', 4) +
      relief(k, 'M-68-135H49L79-108L49-81H-68Z', tone, 6) +
      k.line('M-41-108H43M28-121L43-108L28-95', '#fffdf1', 8) +
      k.oval(-57, -107, 4, 4, '#532b34'),
    { scale, sx: side }
  );
}

export function stone(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 43) +
      relief(k, 'M-40-7Q-34-33-10-33Q16-42 38-9Q34 3-39 0Z', 'steel', 4) +
      k.line('M-24-20Q-19-26-8-26', '#ffffff', 5),
    { scale }
  );
}

export function wheelBag(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M-19-78V-140H17V-78', '#53627b', 7) +
      k.line('M-21-140H20', 'navy', 11) +
      k.oval(-24, 0, 10, 10, 'navy') +
      k.oval(24, 0, 10, 10, 'navy') +
      relief(k, k.pill(0, -49, 85, 91, 16), 'plum', 7) +
      k.line('M-22-83v66M0-83v66M22-83v66', '#d0b2f6', 6) +
      k.at(18, -55, box(k, 0, 0, 27, 19, 'cream', 4) + k.oval(0, 0, 6, 6, 'coral'), { angle: 17 }),
    { scale, angle }
  );
}

export function paws(k, x1, y1, x2, y2, count = 5) {
  return repeat(count, (i) =>
    k.at(
      k.lerp(x1, x2, i / (count - 1)),
      k.lerp(y1, y2, i / (count - 1)) + (i % 2 ? 7 : -7),
      k.oval(0, 0, 8, 7, '#8f5838', 0.64) + k.line('M6-9v.1M11-1v.1M8 7v.1', '#8f5838', 6, 0.64),
      { angle: (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI }
    )
  );
}

export function bed(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 198) +
      box(k, -153, -51, 28, 119, 'wood', 11) +
      box(k, 147, -34, 26, 80, 'wood', 11) +
      box(k, 0, -46, 288, 50, 'paper', 20) +
      box(k, 0, -24, 321, 28, 'wood') +
      k.at(-94, -78, relief(k, k.pill(0, 0, 101, 43, 20), 'paper', 5), { angle: -12 }),
    { scale }
  );
}
