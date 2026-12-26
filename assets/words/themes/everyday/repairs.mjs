import { box, repeat, relief, scene, drop, shine } from './stage.mjs';
import { mirror, ceiling } from './furniture.mjs';

export function hammer(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-12 5H13L19 206Q2 224-17 207Z', 'wood', 5) +
      box(k, 0, 168, 45, 115, 'teal', 15) +
      k.line('M-16 132H16M-16 155H16M-16 178H16M-16 201H16', '#176066', 6, 0.7) +
      relief(
        k,
        'M-83-37H-50L-42-25L-12-36C30-42 71-32 99 14C72-4 44-6 28 11L13 34H-21L-45 21L-53 34H-83Z',
        'steel',
        8
      ) +
      k.line('M-54-29V25', '#63718c', 6) +
      k.line('M-28-19Q13-30 47-16', '#fffdf4', 8) +
      box(k, -5, -3, 26, 43, 'navy', 6) +
      k.line('M-71-25V8', '#fffcf6', 5),
    { angle, scale }
  );
}

export function driver(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M0 0V175', 'steel', 15) +
      k.line('M-3 0V167', '#ffffff', 4) +
      k.path('M-13 150L-17 189H17L13 150Z', 'navy') +
      relief(k, k.pill(0, -29, 62, 143, 23), 'coral', 6) +
      box(k, 0, 43, 82, 28, 'navy', 11) +
      k.line('M-13-68V8M13-68V8', '#a62f34', 11) +
      k.line('M-20-64V3', '#ffbb90', 5),
    { angle, scale }
  );
}

export function wrench(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(
      k,
      'M-19-64Q-75-84-50-136L-22-105H9L16-128L-4-155Q63-153 57-99Q54-77 18-61L15 69Q51 95 26 126Q-2 150-33 121Q-53 89-18 68Z',
      'steel',
      7
    ) +
      k.oval(-1, 103, 17, 17, 'navy') +
      k.line('M-5-49L-5 60', '#fffdf7', 7) +
      k.line('M7-50V56', '#8799ac', 5),
    { angle, scale }
  );
}

function nail(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-11 0H11V167L0 196L-11 167Z', 'steel', 4) +
      k.line('M-4 15V164', '#ffffff', 5) +
      box(k, 0, -1, 88, 21, 'navy', 7) +
      k.oval(0, -8, 44, 12, 'steel') +
      k.line('M-26-10L10-10', '#fffefc', 5),
    { angle, scale }
  );
}

function driveNail(k, t) {
  const first = k.beat(t, 0.11, 0.37);
  const second = k.beat(t, 0.43, 0.72);
  const driven = 27 * k.hold(t, 0.23, 0.27, 0.88, 1) + 36 * k.hold(t, 0.57, 0.61, 0.88, 1);
  const y = 177 + driven;
  const swing = first + second;
  const angle = -90 + 18 * (1 - swing);
  const height = y - 67 - 26 * (1 - swing);
  return (
    k.clip('M0 0H480V259H0Z', nail(k, 169, y, 0.77)) +
    box(k, 232, 296, 399, 79, 'wood', 9) +
    k.path('M36 259L85 234H409L431 259Z', '#edb577') +
    k.line('M64 288h109M279 305h115M248 285h57', '#784321', 7, 0.65) +
    hammer(k, 168, height, 0.72, angle) +
    k.hand(
      168 - 117 * Math.sin((angle * Math.PI) / 180),
      height + 117 * Math.cos((angle * Math.PI) / 180),
      91,
      { pose: 'grab', angle: angle - 12, whose: 'rudek' }
    ) +
    k.burst(169, y, 63, k.span(t, 0.235, 0.39), { count: 7, tone: 'orange' }) +
    k.burst(169, y, 63, k.span(t, 0.565, 0.73), { count: 7, tone: 'orange' })
  );
}

function tighten(k, t) {
  const turn = k.swing(t, 3);
  const push = k.hold(t, 0.04, 0.67, 0.85, 1);
  const y = 202 + 46 * push;
  return (
    k.path('M48 269L98 235H406L450 269Z', '#e7a869') +
    k.oval(213, 250, 27, 6, '#99532b') +
    k.clip(
      'M0 0H480V251H0Z',
      k.at(
        213,
        y,
        k.line('M0 0V94', 'navy', 16) +
          repeat(6, (i) => k.line(k.d`M-12 ${16 + 11 * i - 3 * turn}l24-7`, 'steel', 6)) +
          box(k, 0, 0, 62, 16, 'navy', 6) +
          k.oval(0, -5, 31, 10, 'steel') +
          k.line(k.d`M${-22 * turn} -10L${22 * turn} 0`, 'navy', 5)
      )
    ) +
    driver(k, 213, y - 126, 0.66) +
    k.hand(224 + 8 * turn, y - 134, 95, {
      pose: 'grab',
      whose: 'profesor',
      angle: -128 + 10 * turn,
    }) +
    k.at(
      213,
      y - 62,
      k.line('M-16-18C-103-17-85 27 0 23Q63 20 65 0', 'teal', 9) +
        k.path('M48 1L64-19L80 2Z', 'teal'),
      { angle: 5 * turn }
    ) +
    box(k, 249, 302, 401, 72, 'wood') +
    k.line('M62 275H427M147 306H289M312 319H378', '#ffca90', 7)
  );
}

export function glue(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.path('M-19-90L-6-171H6L19-90Z', 'orange') +
      box(k, 0, -82, 75, 47, 'coral', 8) +
      relief(k, 'M-32-66Q-79-54-79-9V110Q-77 128 0 128Q77 128 79 110V-9Q79-54 32-66Z', 'paper', 7) +
      box(k, 0, 28, 139, 112, 'teal', 24) +
      drop(k, 0, 28, 1.64, 'paper') +
      k.line('M-64-17Q-63-45-39-48', '#ffffff', 8),
    { scale, angle }
  );
}

export function brush(k, x, y, scale = 1, angle = 0, tone = 'teal', length = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-54-8L-26-39L-21-148Q-2-170 21-148L26-39L54-8Z', 'wood', 6) +
      k.oval(0, -130, 9, 10, 'navy') +
      k.line('M-9-112V-58', '#ffdb95', 5) +
      box(k, 0, 83, 104, 121, 'cream', 6) +
      repeat(10, (i) => k.line(k.d`M${-43 + i * 9} 57v81`, '#c6915d', 4)) +
      k.path(
        k.d`M-52 90Q-32 83-16 101Q3 114 16 97Q33 74 52 89V145H27Q21 ${154 + length} 12 145H-52Z`,
        tone
      ) +
      relief(k, k.pill(0, 26, 119, 63, 8), 'steel', 6) +
      k.line('M-51 9H49M-51 42H49', '#fbfeff', 5) +
      k.line('M-42 25v1M42 25v1', '#687692', 9),
    { scale, angle }
  );
}

export function paint(k, x, y, scale, tone = 'teal', flow = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 95, 134) +
      relief(k, 'M-93-68H93V77Q0 115-93 77Z', 'steel', 6) +
      box(k, 0, 16, 187, 94, 'paper', 5) +
      k.oval(0, 19, 41, 38, tone) +
      k.oval(0, -69, 98, 25, 'steel') +
      k.oval(0, -67, 90, 17, tone) +
      k.path(
        k.d`M-65-77Q-44-57-17-63V-33Q-28-22-37-32Q-50-47-51 ${flow - 16}Q-58 ${flow - 2}-69 ${flow - 13}Z`,
        tone
      ) +
      k.line('M-96-16Q-129 109 40 95Q105 80 96-15', '#57617d', 6) +
      k.oval(96, -19, 8, 8, 'navy'),
    { scale }
  );
}

export function ladder(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 133) +
      k.line('M-81-7L-42-265H38L86-7', 'wood', 22) +
      k.line('M-76-11L-40-258H37L89-11', '#f1b975', 7) +
      repeat(
        5,
        (i) =>
          k.line(k.d`M${-44 - i * 6} ${-226 + 43 * i}H${45 + i * 6}`, '#ad5d27', 22) +
          k.line(k.d`M${-44 - i * 6} ${-231 + 43 * i}H${45 + i * 6}`, '#f6c587', 11)
      ) +
      box(k, 0, -266, 126, 31, 'teal') +
      box(k, -81, -7, 42, 26, 'navy') +
      box(k, 88, -7, 42, 26, 'navy'),
    { scale, angle }
  );
}

export function gear(k, x, y, r, tone = 'steel', angle = 0) {
  return k.at(
    x,
    y,
    repeat(10, (i) => k.at(0, 0, box(k, 0, -79, 33, 42, tone, 6), { angle: i * 36 })) +
      k.oval(0, 0, 81, 81, tone) +
      k.oval(0, 0, 58, 58, k.ink(tone), 0.44) +
      k.oval(0, 2, 47, 45, tone) +
      k.oval(0, 0, 27, 27, 'navy') +
      shine(k, -46, -46, -2, 1.35),
    { angle, scale: r / 100 }
  );
}

function tape(k, t) {
  const pull = k.hold(t, 0.06, 0.53, 0.74, 1);
  const end = 347 + 72 * pull;
  const y = 245 - 57 * pull;
  return (
    k.shadow(236, 294, 173) +
    k.line(k.disc(204, 166, 87), '#aa6321', 63) +
    k.line(k.disc(186, 159, 87), '#e09a25', 63) +
    k.line(k.disc(167, 152, 87), 'gold', 63) +
    k.line(k.disc(167, 152, 64), 'paper', 15) +
    k.line('M74 113Q105 52 174 54', '#fff9bd', 11) +
    k.path(
      k.d`M160 264Q239 274 ${end} ${y - 40}L${end + 18} ${y + 13}Q273 319 194 283Z`,
      '#d58d22'
    ) +
    k.path(
      k.d`M160 263Q236 255 ${end - 5} ${y - 42}L${end + 17} ${y + 5}Q255 295 194 280Z`,
      'gold'
    ) +
    k.line(k.d`M216 263Q274 247 ${end - 36} ${y - 13}`, '#fff5b0', 6) +
    k.path(k.d`M${end - 5} ${y - 42}l22 47l-46-9Z`, 'cream')
  );
}

function cable(k, t) {
  const side = 14 * k.swing(t);
  const cord = k.d`M109 106C50 213 87 259 172 270C359 300 396 119 266 107C180 89 153 197 218 222Q301 262 358 ${195 + side}`;
  return (
    k.line(cord, '#414265', 23) +
    k.line(cord, '#696b96', 11) +
    k.at(
      116,
      93,
      box(k, 0, -8, 63, 86, 'navy', 12) +
        box(k, 0, -62, 43, 34, 'steel', 5) +
        k.line('M-10-66h1M10-66h1', 'navy', 6) +
        k.line('M-15 9H15', 'teal', 8),
      { angle: 27 }
    ) +
    k.at(
      363,
      190 + side,
      box(k, 0, 0, 42, 73, 'navy') +
        box(k, 0, -45, 32, 28, 'steel') +
        box(k, 0, -48, 23, 10, 'navy', 4) +
        k.line('M-10 14h21', 'teal', 7),
      { angle: 37 }
    ) +
    k.sparkle(408, 110, 15 * k.beat(t, 0.29, 0.75))
  );
}

function broken(k, t) {
  const crack = k.hold(t, 0.09, 0.34, 0.78, 1);
  const split =
    'M248 41L219 92L265 128L221 165L252 195L224 227L260 285M223 166L182 171L165 194L142 208M265 128L316 113L337 116';
  return (
    mirror(k, 238, 172, 0.91, t) +
    k.line(split, '#23415a', 8, crack) +
    k.at(4, 1, k.line(split, '#fffefa', 3, crack)) +
    k.burst(235, 166, 108, k.span(t, 0.14, 0.51), { tone: 'coral' }) +
    k.at(
      368,
      274 + 14 * k.swing(t),
      k.path('M-27 21L0-28L32 10L8 16Z', 'sky') + k.line('M-8 9L0-6', '#ffffff', 6)
    )
  );
}

function leak(k, t) {
  return (
    box(k, 236, 190, 309, 332, 'cream', 5) +
    ceiling(k, 235, 116, 1) +
    k.rain(t, { count: 27, ground: 109 }) +
    k.path('M203 147L223 162L245 153L274 164L287 148Z', 'wood') +
    k.oval(237, 299, 140, 21, 'sky') +
    repeat(2, (i) => {
      const u = k.after(t, i / 2);
      return (
        drop(k, 237, 165 + 126 * u * u, 0.94 * k.hold(u, 0, 0.15, 0.78, 1), 'blue') +
        k.oval(237, 294, 94 * u, 7 * u, '#d7f8ff', 1 - u)
      );
    })
  );
}

function blocked(k, t) {
  return (
    k.at(
      225,
      176,
      k.oval(0, 21, 202, 116, 'steel') +
        k.oval(0, 15, 192, 109, 'paper') +
        k.oval(0, 15, 164, 92, 'sky') +
        k.oval(0, 21, 75, 51, 'navy') +
        k.oval(0, 18, 65, 41, 'steel') +
        repeat(6, (i) => k.at(0, 0, k.oval(0, 29, 6, 6, 'navy'), { angle: 60 * i })) +
        k.line(
          'M-74 5C-11-40 51 84 78-15C-54-62-49 61 48 39Q75-40-44-16T-35 33Q4 76 74 19',
          '#863e25',
          10
        ) +
        k.line('M-77-7Q-40 76 21 9Q56-15 71 27', '#ce7c4a', 8)
    ) +
    k.cross(382, 87, 41, 'red') +
    drop(k, 205, 44 + 73 * t * t, 0.87 * k.beat(t, 0, 1), 'blue')
  );
}

function toaster(k, t) {
  const apart = k.hold(t, 0.09, 0.46, 0.73, 0.97);
  const x = 246 + 25 * apart;
  return (
    k.shadow(224, 303, 185) +
    k.at(
      x,
      216,
      box(k, -69, 68, 28, 21, 'navy', 6) +
        box(k, 69, 68, 28, 21, 'navy', 6) +
        relief(k, k.pill(0, 0, 207, 129, 20), 'steel', 6) +
        box(k, 0, 1, 173, 96, 'navy') +
        k.line(
          'M-65-5V-24Q-53-41-42-25V24Q-34 40-23 23V-26Q-11-40 0-24V25Q11 39 22 24V-26Q32-37 43-25V25Q52 39 64 25V6',
          '#eab280',
          8
        ) +
        k.oval(-60, -32, 7, 7, 'steel') +
        k.oval(60, 31, 7, 7, 'steel')
    ) +
    k.at(
      x - 22 * apart,
      149 - 79 * apart,
      relief(k, 'M-107 8L-80-21H83L107 9V23H-107Z', 'coral', 6) +
        k.line('M-58-10H61M-68 5H71', 'navy', 9) +
        k.line('M-91 15H11', '#ffc69e', 5),
      { angle: -6 * apart }
    ) +
    k.at(
      x - 145 * apart,
      216 + 10 * apart,
      relief(k, k.pill(0, 0, 207, 129, 19), 'coral', 8) +
        k.line('M-87-33Q-89-49-69-49H-12', '#ffcead', 6) +
        k.oval(43, 13, 28, 28, 'cream') +
        k.oval(43, 12, 20, 20, 'navy') +
        k.line('M43 12l8-11', 'paper', 5) +
        k.line('M-72-6h48M-72 7h48M-72 20h48', 'wine', 5),
      { angle: -9 * apart }
    ) +
    repeat(2, (i) =>
      k.at(
        x + (i ? 32 : -34),
        147 - 35 * apart,
        k.line('M0 0V23', 'navy', 9) +
          k.line('M-7 11L7 6M-7 19L7 14', 'steel', 4) +
          box(k, 0, -1, 22, 9, 'navy', 3),
        { scale: apart, angle: i ? 23 : -18 }
      )
    ) +
    driver(k, 411, 227, 0.48, 33)
  );
}

function instructions(k, t) {
  const show = k.hold(t, 0.19, 0.53, 0.81, 1);
  return k.at(
    237,
    179,
    relief(k, k.pill(0, 0, 367, 243, 18), 'blue', 7) +
      box(k, 0, -1, 346, 224, 'paper', 12) +
      k.line('M0-110V111', '#d5baa4', 6) +
      k.write('1', -139, -79, 31, 'teal') +
      k.write('2', 37, -79, 31, 'teal') +
      k.at(
        -88,
        22,
        box(k, 0, 24, 118, 29, 'wood') +
          nail(k, 0, -53, 0.49) +
          k.arrow(57, -72, 35, -23, { width: 6 })
      ) +
      k.at(
        89,
        22,
        box(k, 0, 24, 118, 29, 'wood') + nail(k, 0, 1, 0.25) + hammer(k, -5, -42, 0.35, -62)
      ) +
      k.check(128, 73, 28, 'leaf', show),
    { angle: -6 }
  );
}

export const pictures = {
  narzędzie: scene(
    'sky',
    (k, t) =>
      hammer(k, 123, 110 + 12 * k.swing(t), 0.85, -19 + 3 * k.swing(t)) +
      driver(k, 343, 120 - 12 * k.swing(t), 0.83, 6) +
      wrench(k, 226, 147 - 15 * k.beat(t, 0.22, 0.7), 0.78, 22 + 4 * k.swing(t, 2)) +
      relief(k, 'M61 177H419L386 318H95Z', 'coral', 7) +
      box(k, 241, 185, 375, 37, 'red') +
      box(k, 242, 219, 57, 79, 'gold') +
      box(k, 242, 222, 22, 12, 'navy') +
      k.sparkle(213, 52, 17 * k.beat(t, 0.22, 0.59))
  ),
  młotek: scene(
    'mint',
    (k, t) =>
      k.shadow(215, 303, 124) +
      hammer(k, 293, 113, 1.04, 32 + 4 * k.swing(t)) +
      k.sparkle(239, 75, 13 * k.beat(t, 0.4, 0.69))
  ),
  gwóźdź: scene(
    'lilac',
    (k, t) =>
      k.shadow(191, 308, 97) +
      nail(k, 295, 75, 1.28, 27) +
      k.sparkle(255, 66, 21 * k.beat(t, 0.09, 0.66))
  ),
  wbić: scene('sky', driveNail, 0.2),
  przykręcić: scene('butter', tighten, 0.39),
  klej: scene(
    'mint',
    (k, t) =>
      k.shadow(237, 301, 147) +
      glue(k, 232, 187, 0.94, -4) +
      drop(k, 325, 111 + 134 * t * t, k.beat(t, 0, 1), 'paper') +
      k.oval(340, 294, 49, 12, 'paper', 0.9)
  ),
  skleić: scene(
    'lilac',
    (k, t) => {
      const close = k.hold(t, 0.31, 0.61, 0.82, 1);
      return (
        k.shadow(237, 308, 173) +
        k.at(
          139 + 42 * close,
          239,
          relief(k, 'M-80-60H36V-22Q82-41 82 0Q82 44 36 21V61H-80Z', 'teal', 6)
        ) +
        k.at(
          320 - 63 * close,
          239,
          relief(k, 'M-40-60H80V61H-40V22Q6 42 6 0Q6-42-40-22Z', 'coral', 6)
        ) +
        glue(k, 310 + 42 * close, 84 - 9 * close, 0.49, -134) +
        drop(k, 249, 144 + 74 * k.ramp(t, 0.08, 0.39), 0.66 * k.beat(t, 0.05, 0.48), 'paper') +
        k.at(220 + 42 * close, 239, k.line('M-14-26Q12-13-4 13M-4 17L-8 22', 'paper', 9), {
          scale: k.hold(t, 0.29, 0.41, 0.51, 0.65),
        }) +
        k.sparkle(235, 197, 17 * k.beat(t, 0.5, 0.82))
      );
    },
    0.32
  ),
  taśma: scene('mint', tape),
  farba: scene(
    'peach',
    (k, t) =>
      paint(k, 207, 191, 1.26, 'plum', 21 * k.beat(t, 0.19, 0.84)) +
      brush(k, 343, 154, 0.76, 25, 'plum', 13 * k.swing(t)) +
      k.oval(347, 309, 58, 12, 'plum')
  ),
  malować: scene('butter', (k, t) => {
    const move = k.hold(t, 0.1, 0.6, 0.82, 1);
    return (
      box(k, 129 + 126 * move, 135, 105 + 254 * move, 103, 'teal', 14) +
      brush(k, 98 + 258 * move, 223, 0.73, -163, 'teal') +
      k.hand(73 + 258 * move, 282, 82, { angle: -19, pose: 'grab', whose: 'rudek' })
    );
  }),
  pędzel: scene(
    'lilac',
    (k, t) =>
      brush(k, 221, 159, 0.95, 29 + 4 * k.swing(t), 'coral', 14 * k.beat(t, 0.22, 0.55)) +
      drop(k, 163, 292 + 23 * t * t, 0.47 * k.beat(t, 0.11, 0.79), 'coral') +
      k.oval(184, 321, 97, 14, 'coral')
  ),
  drabina: scene(
    'mint',
    (k, t) =>
      ladder(k, 232, 328, 0.82, 0) +
      k.bird(236, 98, 76, { flip: true, wing: k.beat(t, 0.22, 0.58), blink: k.beat(t, 0.63, 0.77) })
  ),
  kabel: scene('peach', cable),
  część: scene(
    'butter',
    (k, t) =>
      gear(k, 171, 184, 139, 'blue', -360 * t) +
      gear(k, 368, 133, 77, 'teal', 720 * t) +
      gear(k, 344, 261, 64, 'coral', -720 * t)
  ),
  remont: scene(
    'peach',
    (k, t) => {
      const y = 201 - 156 * k.hold(t, 0.09, 0.55, 0.69, 0.99);
      return (
        box(k, 240, 132, 490, 274, '#fde7c6') +
        box(k, 240, 269, 495, 22, 'wood', 4) +
        box(k, 94, 125, 212, 267, 'teal', 3) +
        k.path(k.d`M193 ${y}H332V257H193Z`, 'teal') +
        k.line('M8 253H303', '#4d9d91', 7) +
        ladder(k, 97, 317, 0.9, 4) +
        k.at(
          262,
          y,
          k.line('M12 0H85V33Q85 41 74 42L22 56Q12 60 12 70V105', 'navy', 11) +
            k.line('M82 8V30Q82 38 72 39L22 53', 'steel', 6) +
            relief(k, k.pill(0, 0, 145, 51, 13), 'teal', 6) +
            k.line('M-57-14H40', '#94e3d8', 7) +
            k.oval(62, 0, 10, 23, 'pine') +
            k.oval(62, 0, 6, 9, 'steel') +
            box(k, 12, 109, 32, 70, 'coral', 11)
        ) +
        paint(k, 375, 257, 0.65, 'teal', 11) +
        k.hand(275, y + 111, 78, { pose: 'grab', whose: 'szarlotka', angle: -33 })
      );
    },
    0.36
  ),
  pęknąć: scene('peach', broken),
  przeciekać: scene('sky', leak),
  'zatkać się': scene('lilac', blocked),
  rozebrać: scene('mint', toaster),
  bezpiecznik: scene('sky', (k, t) => {
    const off = k.hold(t, 0.16, 0.4, 0.63, 0.91);
    return (
      relief(k, k.pill(235, 180, 298, 264, 31), 'steel', 13) +
      repeat(3, (i) =>
        k.at(
          148 + i * 87,
          180,
          box(k, 0, 0, 81, 203, 'paper') +
            box(k, 0, 0, 58, 105, 'navy') +
            box(
              k,
              0,
              i === 1 ? -31 + 60 * off : -31,
              66,
              49,
              i === 1 && off > 0.5 ? 'red' : 'leaf'
            ) +
            k.oval(0, 77, 12, 12, 'steel') +
            k.line('M-6 77h12', '#667287', 4)
        )
      ) +
      k.at(235, 59, relief(k, 'M-1-42L-31 9H-6L-16 38L29-10H7L18-42Z', 'gold', 4), {
        scale: 0.92 + 0.08 * off,
      }) +
      k.burst(234, 180, 69, k.span(t, 0.22, 0.48), { tone: 'orange' })
    );
  }),
  instrukcja: scene('mint', instructions, 0.57),
};
