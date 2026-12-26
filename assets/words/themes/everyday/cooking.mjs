import { scene, box, repeat, relief, leaf, cat, shine, coin, drop } from './stage.mjs';
import {
  bun,
  plate,
  spoon,
  fork,
  knife,
  bowl,
  pan,
  pot,
  broth,
  soup,
  egg,
  toast,
  salt,
  chilli,
  cake,
} from './kitchen.mjs';
import { carrot, tomato, lemon } from './produce.mjs';

export function flame(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path(
      'M-28 15Q-45-7-25-38Q-23-21-19-19Q-20-45 3-65Q0-47 20-30L22-45Q46-8 26 16Q0 41-28 15Z',
      'coral'
    ) + k.path('M-14 17Q-27 4-5-25Q-4-10 4-11L8-26Q27 1 17 17Q0 33-14 17Z', 'gold'),
    { scale, sy: 0.98 + 0.12 * k.swing(t, 5), angle: 5 * k.swing(t, 3) }
  );
}

export function stove(k, x, y, t) {
  return k.at(
    x,
    y,
    k.shadow(0, 22, 157) +
      box(k, 0, 9, 297, 46, 'navy', 22) +
      box(k, -2, 0, 290, 36, 'steel', 18) +
      k.oval(92, 2, 12, 12, 'navy') +
      k.oval(93, 1, 7, 7, 'coral') +
      repeat(5, (i) => flame(k, -82 + 41 * i, -33, 0.65, k.after(t, i / 8))) +
      k.line('M-127-10v-41h41M126-10v-41H82', 'navy', 12)
  );
}

/** A lemon-yellow kettle. Its whistle can be seen as well as heard. */
export function kettle(k, x, y, scale, t) {
  const ring = k.hold(t, 0.23, 0.43, 0.69, 0.86);
  return k.at(
    x,
    y,
    k.shadow(0, 126, 167) +
      k.at(
        0,
        0,
        k.line('M-86-27C-138-181 131-199 92-20', 'navy', 24) +
          k.line('M-64-118Q-31-146 17-137', '#a2aed6', 6) +
          k.path('M-69 25L-120 10L-164-53L-202-42L-165 52L-76 92Z', 'gold') +
          k.line('M-188-37L-157 34', '#fff2c4', 8) +
          k.at(-180, -51, box(k, 0, 1, 63, 22, 'navy'), {
            angle: -16 - 8 * ring * k.swing(t, 15),
          }) +
          relief(
            k,
            'M-136 93Q-137 5-95-26Q0-97 95-26Q137 5 136 93Q129 121 0 121Q-130 121-136 93Z',
            'gold',
            8
          ) +
          k.oval(0, -29, 97, 22, 'orange') +
          k.oval(0, -37, 92, 21, 'gold') +
          box(k, 0, -59, 52, 27, 'navy', 12) +
          k.line('M-103 61Q-101 26-79 9', '#fffed5', 11) +
          k.line('M-129 87Q0 114 130 87', 'coral', 14) +
          k.oval(0, 37, 29, 30, 'paper') +
          k.path('M-18 46Q3 14 23 33Q4 33-5 50Z', 'teal'),
        { angle: 1.6 * ring * k.swing(t, 12) }
      ) +
      k.steam(-181, -65, t, { size: 35 }) +
      (ring > 0.02 ? k.note(-148, -112 - 29 * ring, 16, 'navy', true) : ''),
    { scale }
  );
}

function recipe(k, t) {
  const mark = k.hold(t, 0.22, 0.46, 0.78, 0.98);
  return (
    k.shadow(240, 307, 213) +
    k.at(
      225,
      181,
      relief(k, k.pill(0, 0, 387, 249, 21), 'coral', 8) +
        [-1, 1]
          .map((s) =>
            k.at(
              0,
              0,
              k.path('M0-103Q73-136 177-109V103Q66 77 0 112Z', 'paper') +
                k.line('M7-96V94', '#d7bd93', 5, 0.65),
              { sx: s }
            )
          )
          .join('') +
        carrot(k, -101, -31, 0.48, 34) +
        tomato(k, -60, 2, 0.49) +
        k.line('M-151 50h48M-90 50h39M-151 69h72', '#b19876', 6) +
        [0, 1, 2]
          .map((i) =>
            k.at(
              47,
              -65 + 45 * i,
              box(k, 0, 0, 25, 25, '#cbba9c', 5) +
                box(k, 0, 0, 19, 19, 'paper', 3) +
                k.check(3, -3, 19, 'leaf', i ? (i === 1 ? mark : 0) : 1) +
                k.line('M28 0h62', '#c6a785', 8)
            )
          )
          .join('') +
        k.path('M12-107Q21-111 39-111V-58L25-69L12-58Z', 'teal'),
      { angle: -5 }
    ) +
    spoon(k, 368, 148 - 16 * k.swing(t), -15, 0.91, 'wood')
  );
}

function ingredient(k, t) {
  const drop = k.hold(t, 0.12, 0.42, 0.61, 0.88);
  return (
    pot(k, 236, 190, 0.87, 'teal', broth(k, t), null) +
    k.at(236, 193, k.oval(0, 0, 97, 21, 'gold') + k.at(0, 0, broth(k, t), { scale: 0.81 })) +
    carrot(k, 114, 133, 0.59, 39) +
    tomato(k, 245, 73 + 88 * drop, 0.77, -26 * drop) +
    leaf(k, 318, 164, -62, 1.52) +
    leaf(k, 325, 157, -22, 1.58) +
    k.sparkle(272, 52, 16 * k.beat(t, 0.19, 0.38)) +
    k.burst(244, 161, 49, k.span(t, 0.39, 0.61))
  );
}

function seasoning(k, t) {
  return (
    k.shadow(235, 303, 185) +
    salt(k, 124, 201, 1.19, -9, '#a94b22') +
    salt(k, 335, 189, 1.28, 7, 'pine') +
    salt(k, 228, 190, 1.55, 2 * k.swing(t, 3), '#f3a024') +
    chilli(k, 285, 277, 0.84, 61) +
    leaf(k, 120, 308, -11, 1.14) +
    k.line('M181 289v1M202 304h2M98 313h1M356 295v2M374 271v2', '#944625', 7) +
    k.sparkle(193, 93, 15 * k.beat(t, 0.05, 0.38))
  );
}

function slice(k, t) {
  const cut = k.beat(t, 0.19, 0.53) + k.beat(t, 0.56, 0.9);
  return (
    k.shadow(241, 294, 190) +
    relief(k, k.pill(238, 250, 389, 97, 28), 'wood', 12) +
    k.line('M69 272H261M304 274h53', '#ffcd88', 6) +
    k.at(
      170,
      207,
      k.path('M-103-2Q42-50 102-7L102 41Q26 57-103-2Z', 'orange') +
        k.line('M-31-8l-3 15M-3-15l-4 20M52 22L45 40', '#b64b1d', 6) +
        k.line('M4-8Q38-17 73-10', '#ffeaa4', 6) +
        k.oval(98, 17, 14, 26, 'gold')
    ) +
    repeat(3, (i) =>
      k.at(
        290 + i * 35 + 8 * cut,
        221 + 7 * k.swing(i / 6),
        k.oval(5, 0, 17, 28, 'orange') +
          k.oval(-1, 0, 16, 27, 'gold') +
          k.oval(-1, 0, 10, 19, 'orange') +
          k.line('M-9-13l3-4', '#fff4ba', 4),
        { angle: 12 + i * 20 + 7 * cut }
      )
    ) +
    k.at(
      251,
      99 + 94 * cut,
      relief(k, 'M-126-2Q-72-38 55-29L87-24V32H-80Q-114 29-126-2Z', 'steel', 4) +
        k.line('M-105 3Q-65 25 68 23', '#ffffff', 6) +
        box(k, 132, -12, 136, 35, 'navy', 11) +
        k.line('M88-11v1M169-11v1', 'steel', 8),
      { angle: -10 + 15 * cut }
    ) +
    k.hand(378, 61 + 94 * cut + 28 * cut, 96, { whose: 'teodor', pose: 'grab', angle: 215 }) +
    k.burst(286, 224, 43, k.span(t, 0.35, 0.47))
  );
}

/** The paws rest on the counter. Each taste has a different object and reaction. */
export function diner(k, t, x, y, scale, mood, angle = 0, coat = 'teal', reaching = false) {
  return k.at(
    x,
    y,
    k.path('M-83 155C-78 94-72 41 0 42Q74 37 83 155Z', coat) +
      k.line('M-51 64Q0 103 51 64', '#fff1d2', 11) +
      k.oval(0, 104, 6, 6, '#ffe4bd') +
      cat(k, t, 0, 0, 1, { mood, angle }) +
      k.oval(-60, 125, 24, 17, 'orange') +
      (reaching ? k.line('M55 92Q93 110 107 83', coat, 32) : k.oval(60, 125, 24, 17, 'orange')),
    { scale }
  );
}

function taste(k, t) {
  const sip = k.hold(t, 0.15, 0.4, 0.61, 0.87);
  const x = 258 - 91 * sip,
    y = 242 - 78 * sip;
  const angle = -19 + 19 * sip;
  return (
    diner(k, t, 145, 131, 0.98, sip > 0.6 ? 'open' : 'smile', 4 * sip) +
    box(k, 240, 312, 526, 123, 'wood', 9) +
    k.line('M-10 256H492', '#ffc97f', 14) +
    soup(k, 268, 248, 0.72, t, 'teal') +
    k.at(
      x,
      y,
      k.line('M0 0L175-6', 'steel', 16) +
        k.line('M18-5L162-10', '#ffffff', 4.5) +
        k.oval(0, 4, 43, 17, '#7c839b') +
        k.oval(0, 0, 44, 16, 'steel') +
        k.oval(0, -3, 36, 11, 'gold') +
        k.oval(-4, -7, 11, 5, 'orange'),
      { angle }
    ) +
    k.hand(x + 137, y - 47 * (1 - sip) - 3, 90, { whose: 'rudek', pose: 'grab', angle: -84 }) +
    k.question(333, 81, 31 + 5 * k.swing(t, 2), 'blue')
  );
}

// The mug stays inside the microwave while the light and turntable come on.
function heat(k, t) {
  const on = k.hold(t, 0.09, 0.32, 0.72, 0.94);
  return (
    k.shadow(240, 302, 218) +
    box(k, 240, 289, 366, 33, 'navy') +
    k.solid(k.pill(239, 180, 422, 229, 37), 'teal', 12) +
    k.inset(k.pill(192, 178, 284, 186, 22), 'navy', 9) +
    k.oval(194, 174, 144, 99, 'glow', 0.57 * on) +
    k.oval(193, 233, 106, 20, 'steel') +
    k.oval(193, 229, 105, 19, 'paper') +
    k.cup(177 + 14 * k.swing(t), 231, 98, { tone: 'coral', band: '', drink: '#532b23' }) +
    k.at(185, 142, k.steam(0, 0, t, { size: 35, count: 3 }), { opacity: on }) +
    k.line('M72 128L94 106M74 164L134 104', '#bceeff', 8, 0.39) +
    box(k, 389, 126, 78, 57, 'navy', 10) +
    repeat(3, (i) =>
      k.at(368 + i * 20, 129, k.line('M0 14q-7-10 0-17t0-17', '#ffe39b', 4.5, 0.24 + 0.76 * on), {
        angle: 6 * k.swing(t, 3, i / 4),
      })
    ) +
    k.oval(390, 217, 40, 40, 'navy') +
    k.oval(388, 214, 34, 34, 'steel') +
    k.at(388, 214, k.line('M0-22V-6', 'navy', 8), { angle: 81 * on }) +
    k.sparkle(272, 160, 17 * on)
  );
}

function snowflake(k, x, y, size, angle) {
  return k.at(
    x,
    y,
    repeat(6, (i) =>
      k.at(0, 0, k.line('M0 0V-29M-9-18L0-10L9-18', '#ffffff', 5), { angle: i * 60 })
    ),
    { angle, scale: size / 30 }
  );
}
function freeze(k, t) {
  const freeze = k.hold(t, 0.15, 0.57, 0.77, 0.96);
  return (
    k.shadow(247, 298, 169) +
    k.at(
      235,
      181,
      relief(k, k.pill(0, 0, 232, 218, 36), 'blue', 12) +
        box(k, 0, -10, 214, 199, 'sky', 31) +
        carrot(k, -27, -12, 0.77, 30) +
        tomato(k, 35, 43, 0.72) +
        box(k, 0, -10, 214, 199, '#9fddfb', 31, 0.66 * freeze) +
        k.line('M-90-58Q-90-87-61-87H-28M51 75h25', '#edfaff', 10) +
        snowflake(k, 42, -40, 42 * freeze, 12 * k.swing(t, 2)),
      { angle: -7 }
    ) +
    snowflake(k, 85, 103, 30, t * 60) +
    snowflake(k, 391, 208, 37, 27 + t * 60) +
    k.snow(t, { count: 20 })
  );
}

function salting(k, t) {
  const tilt = k.hold(t, 0.1, 0.33, 0.62, 0.89);
  return (
    soup(k, 214, 213, 0.9, t, 'coral') +
    k.at(330, 79, salt(k, 0, 0, 0.95, -61 - 47 * tilt), { angle: 5 * k.swing(t, 7) }) +
    repeat(12, (i) => {
      const f = k.after(t * 3, i / 12);
      return k.oval(240 + 17 * Math.cos(i) - 38 * f, 112 + 107 * f * f, 3.8, 3.8, '#fffefa', tilt);
    })
  );
}

function peel(k, t) {
  const turn = k.swing(t, 2);
  return (
    k.shadow(214, 294, 149) +
    k.at(
      206,
      184,
      k.oval(0, 8, 105, 117, '#b07541') +
        k.oval(0, 0, 105, 116, '#d2924f') +
        k.path('M-86-65C-24-150 98-127 105 0Q52-41 0-19Q-61 7-86-65Z', 'cream') +
        k.line('M-64-63Q-37-97 8-96', '#fffde8', 9) +
        k.line('M-43 52v3M-68 5v2M11 68v1M56 11v4M-24 21v1', '#99512a', 10) +
        k.path('M43-24Q71-73 115-27L105-7Q71-47 43-24Z', 'wood'),
      { angle: 4 * turn }
    ) +
    k.at(
      294,
      169 + 15 * turn,
      k.line('M0 0C128 40-28 78 73 113Q106 124 146 99', '#c78945', 24) +
        k.line('M-2-5C112 27-27 80 74 105Q112 114 144 95', '#ffdb95', 11) +
        k.line('M-33-4L-22-49Q6-80 49-41L49 10', 'navy', 14) +
        k.line('M-24-1L44 6', 'steel', 17) +
        k.line('M8-58L38-128', 'teal', 29) +
        k.line('M6-73L23-119', '#9affdf', 6),
      { angle: 7 * turn }
    )
  );
}

function avocado(k, t) {
  const ripe = k.hold(t, 0.15, 0.44, 0.7, 0.95);
  const half = 'M0-125C55-125 53-64 91 4C143 130-139 137-91 4C-55-64-55-125 0-125Z';
  return (
    k.shadow(232, 296, 156) +
    k.at(
      195,
      202,
      k.path(half, 'leaf') +
        k.path(half, 'pine', ripe) +
        k.at(-10, -124, leaf(k, 0, 0, 194 - 8 * k.swing(t), 0.98)) +
        k.line('M-23-72Q-44-11-63 2', '#b1e391', 8, 0.64),
      { angle: -16 }
    ) +
    k.at(
      175 + 144 * ripe,
      214,
      k.path(half, 'pine') +
        k.at(0, 1, k.path(half, '#9ed346'), { scale: 0.92 }) +
        k.at(0, 1, k.path(half, '#ffec9f'), { scale: 0.78 }) +
        k.oval(0, 30, 44, 45, 'wood') +
        shine(k, -19, 8, 0, 0.98),
      { angle: 24, scale: 0.92, opacity: ripe }
    ) +
    k.check(357, 61, 34, 'pine', ripe)
  );
}

export const pictures = {
  przepis: scene('mint', recipe, 0.55),
  składnik: scene('peach', ingredient, 0.29),
  przyprawa: scene('butter', seasoning, 0.24),
  kroić: scene('mint', slice, 0.288),
  smażyć: scene(
    'lilac',
    (k, t) =>
      stove(k, 197, 306, t) +
      pan(
        k,
        187,
        183,
        0.93,
        -2,
        egg(k, 0, -12 - 58 * k.beat(t, 0.19, 0.58), 1.35, 16 * k.swing(t))
      ) +
      k.steam(293, 153, t, { size: 46 }),
    0.24
  ),
  spróbować: scene('butter', taste, 0.44),
  smakować: scene('rose', (k, t) => {
    const yum = k.hold(t, 0.09, 0.3, 0.71, 0.96);
    return (
      diner(k, t, 198, 138, 1.03, yum > 0.6 ? 'joy' : 'smile', 6 * k.swing(t, 2), 'plum', true) +
      box(k, 240, 324, 508, 125, 'wood') +
      k.line(k.d`M254 241Q281 262 305 ${278 - 42 * yum}`, 'plum', 32) +
      plate(k, 226, 291, 168, 'blue') +
      cake(k, 195, 255, 0.66) +
      k.at(
        326,
        188 - 42 * yum,
        fork(k, 0, 0, 14, 0.63, 'blue') +
          k.path('M-21-19L16-36L34-27V-4H-18Z', 'gold') +
          k.line('M-15-13L26-22', 'pink', 8),
        { angle: 6 * k.swing(t) }
      ) +
      k.oval(305 - 8 * k.swing(t), 278 - 42 * yum, 24, 21, 'orange') +
      k.heart(381, 73, 28 + 5 * k.swing(t, 2), 'red') +
      k.heart(72, 134, 19 + 3 * k.swing(t, 2), 'red')
    );
  }),
  'najeść się': scene(
    'sky',
    (k, t) =>
      k.shadow(239, 312, 163) +
      k.line('M305 268Q403 306 383 219Q370 182 399 178', 'orange', 24) +
      k.line('M384 233l-14 3M383 211l-14 5', '#c85a28', 7) +
      k.oval(181, 294, 39, 22, 'orange') +
      k.oval(300, 294, 39, 22, 'orange') +
      k.oval(240, 217, 118 + 7 * k.swing(t, 2), 87, 'orange') +
      k.oval(240, 234, 98 + 7 * k.swing(t, 2), 72, 'cream') +
      cat(k, t, 235, 124, 0.96, { mood: 'joy', angle: -5 }) +
      k.oval(171 + 10 * k.swing(t, 2), 238, 35, 25, 'orange') +
      k.oval(298 - 10 * k.swing(t, 2), 236, 35, 25, 'orange') +
      k.line('M239 270q4 6 8 0', '#c7874e', 5) +
      plate(k, 94, 288, 82, 'teal') +
      k.line('M72 283h2M116 289h1', '#c27c31', 6) +
      k.sparkle(364, 180, 17 * k.beat(t, 0.4, 0.8))
  ),
  świeży: scene(
    'sky',
    (k, t) =>
      k.shadow(233, 308, 194) +
      k.at(
        238,
        267,
        relief(k, k.pill(0, 0, 370, 75, 27), 'wood', 9) + k.line('M-159 25H91', '#ffd494', 5),
        { angle: -2 }
      ) +
      k.steam(219, 133, t, { size: 77 }) +
      bun(k, 172, 221, 1.05, -10) +
      bun(k, 300, 256, 0.88, 10) +
      k.sparkle(334, 112, 25 * k.beat(t, 0.21, 0.64)) +
      k.sparkle(378, 173, 16 * k.beat(t, 0.38, 0.71))
  ),
  ostry: scene(
    'butter',
    (k, t) =>
      flame(k, 294, 180, 2.2, t) +
      flame(k, 174, 205, 1.9, k.after(t, 0.3)) +
      k.shadow(241, 309, 155) +
      chilli(k, 213, 215, 1.32, 26 + 4 * k.swing(t, 2)) +
      k.puff(341, 112 - 60 * t, 35, t)
  ),
  kwaśny: scene(
    'sky',
    (k, t) =>
      diner(k, t, 157, 154, 1.11, 'sour', -8 + 4 * k.swing(t, 6), 'blue', true) +
      box(k, 240, 335, 515, 92, 'wood') +
      drop(k, 94, 164 + 87 * k.ramp(t, 0.35, 0.75), 0.91 * k.beat(t, 0.35, 0.75), 'blue') +
      k.shadow(328, 305, 129) +
      lemon(k, 337, 211, 1.26, -18 + 6 * k.swing(t, 2)) +
      k.oval(267, 246, 27, 19, 'orange')
  ),
  przekąska: scene(
    'mint',
    (k, t) =>
      plate(k, 241, 276, 184, 'blue') +
      k.at(
        229,
        219,
        toast(k, 0, -18, 0.91, -8) +
          leaf(k, 12, 7, 6, 1.25) +
          egg(k, 0, -50 - 34 * k.beat(t, 0.2, 0.72), 1.1, -13),
        { angle: 3 }
      ) +
      tomato(k, 342, 236, 0.74, 11)
  ),
  posiłek: scene(
    'peach',
    (k, t) =>
      plate(k, 222, 191, 158, 'teal', 0.79) +
      egg(k, 190, 150, 1.21, -12) +
      bun(k, 257, 238, 0.69, 11) +
      tomato(k, 313, 151, 0.58) +
      fork(k, 45, 103, 0, 0.91) +
      knife(k, 423, 97, 0, 0.94, 'wood') +
      k.steam(251, 182, t, { size: 43 })
  ),
  napiwek: scene(
    'mint',
    (k, t) =>
      plate(k, 216, 249, 174, 'blue') +
      k.at(
        204,
        214,
        relief(k, k.pill(0, -6, 161, 151, 4), 'paper', 5) +
          k.line('M-53-57h53M-53-37h101M-53-17h92M-50 17h104', '#ae9a83', 7) +
          k.line('M-46 43h70', 'teal', 10),
        { angle: -12 }
      ) +
      coin(k, 314, 217, 40, 0) +
      coin(k, 360, 245, 36, 0) +
      coin(
        k,
        243,
        -48 + 281 * k.ramp(t, 0.13, 0.55),
        42 * k.hold(t, 0.05, 0.16, 0.76, 0.99),
        2 * k.ramp(t, 0.13, 0.55)
      ) +
      k.heart(337, 104, 22 + 8 * k.swing(t, 2)),
    0.43
  ),
  patelnia: scene(
    'peach',
    (k, t) =>
      pan(k, 181, 190 + 12 * k.swing(t), 0.96, -11 + 3 * k.swing(t)) +
      k.sparkle(86, 148, 17 * k.beat(t, 0.24, 0.57))
  ),
  garnek: scene(
    'sky',
    (k, t) =>
      k.steam(255, 154, t, { size: 50 }) +
      pot(k, 232, 159, 1.06, 'coral', '', 0.06 + 0.35 * k.beat(t, 0.1, 0.71)),
    0.29
  ),
  ciasto: scene(
    'lilac',
    (k, t) =>
      plate(k, 239, 283, 189, 'teal') +
      cake(k, 237, 182, 1.25, -3) +
      k.at(340, 73 + 50 * k.beat(t, 0.23, 0.71), fork(k, 0, 0, 163, 0.82), { angle: 15 }) +
      k.sparkle(92, 189, 19 * k.beat(t, 0.54, 0.92))
  ),
  obrać: scene('mint', peel),
  mieszać: scene(
    'sky',
    (k, t) =>
      pot(k, 238, 175, 0.96, 'coral', broth(k, t), null) +
      k.clip(
        'M0 0H480V174Q240 229 0 174Z',
        spoon(
          k,
          235 + 71 * k.swing(t, 2),
          200 + 8 * k.swing(t, 2, 0.25),
          -148 + 16 * k.swing(t, 2),
          0.86,
          'wood'
        )
      ) +
      k.arrow(123, 112, 301, 117, { bend: 71, grow: k.hold(t, 0.13, 0.43, 0.69, 0.91), width: 10 })
  ),
  podgrzać: scene('lilac', heat),
  zamrozić: scene('sky', freeze),
  posolić: scene('dusk', salting),
  przypalić: scene(
    'peach',
    (k, t) =>
      k.puff(168, 139 - 88 * t, 63, t, { tone: '#817386' }) +
      k.puff(262, 141 - 105 * k.after(t, 0.4), 56, k.after(t, 0.4), { tone: '#665969' }) +
      pan(
        k,
        184,
        218,
        0.96,
        -5,
        k.at(0, -8, toast(k, 0, 0, 1.04, -4, 0.52 + 0.48 * k.beat(t, 0.1, 0.83)), { sy: 0.47 })
      ) +
      k.cross(383, 98, 36),
    0.41
  ),
  miska: scene(
    'butter',
    (k, t) =>
      k.at(235, 297, bowl(k, 0, -130, 1.21, 'teal'), { angle: 4 * k.swing(t, 2) }) +
      k.sparkle(108, 150, 17 * k.beat(t, 0.23, 0.65))
  ),
  czajnik: scene('sky', (k, t) => kettle(k, 267, 176, 1.07, t)),
  sztućce: scene(
    'lilac',
    (k, t) =>
      k.shadow(247, 314, 181) +
      fork(k, 134, 91, -8 + 3 * k.swing(t), 1.04, 'teal') +
      knife(k, 234, 94, 0, 1.04, 'coral') +
      spoon(k, 349, 96, 7 - 3 * k.swing(t), 1.04) +
      k.sparkle(326, 71, 15 * k.beat(t, 0.13, 0.44))
  ),
  gorzki: scene(
    'rose',
    (k, t) =>
      diner(k, t, 138, 139, 1.05, 'sour', -9 + 5 * k.swing(t, 3), 'navy') +
      box(k, 240, 314, 527, 110, 'wood') +
      plate(k, 317, 285, 112, 'teal') +
      k.cup(312, 282, 123, { tone: 'paper', band: '', drink: '#271622', steam: t }) +
      k.line('M42 101l-22-12M37 127l-19 4', '#ba5454', 7) +
      repeat(3, (i) =>
        k.at(
          252 + 24 * i,
          313,
          k.oval(0, 0, 13, 9, '#854426') + k.line('M-9-1Q-1-4 9 2', '#ffbd88', 2.8),
          { angle: 27 * i }
        )
      )
  ),
  słony: scene('peach', (k, t) => {
    const tooMuch = k.hold(t, 0.12, 0.41, 0.69, 0.99);
    return (
      diner(k, t, 130, 142, 1.02, 'worried', 4 * k.swing(t), 'teal') +
      box(k, 240, 322, 509, 107, 'wood') +
      bowl(k, 303, 229, 0.87, 'blue', 'gold', broth(k, t)) +
      k.at(305, 223, k.path('M-59 2Q-22-9-11-27Q4-44 25-15Q40-4 72 3Q10 19-59 2Z', 'paper'), {
        scale: tooMuch,
      }) +
      salt(k, 378, 113, 0.96, -112 - 10 * tooMuch) +
      repeat(12, (i) =>
        k.oval(304 + 13 * Math.cos(i), 161 + 45 * k.after(t * 3, i / 12), 3, 3, '#fffefa', tooMuch)
      ) +
      k.exclaim(255, 87, 28 * tooMuch, 'red')
    );
  }),
  dojrzały: scene('peach', avocado, 0.53),
  zepsuty: scene(
    'lilac',
    (k, t) =>
      k.clock(224, 177, 128, { time: 3 + 0.015 * k.swing(t, 8), tone: 'blue', angle: -9 }) +
      k.line('M233 50l-17 42l29 29l-44 59l24 43l-38 71', '#313255', 8) +
      k.at(
        329,
        266 + 5 * k.swing(t, 2),
        k.path('M-28 14L-18-29L19-15L32 20Z', 'sky') + k.line('M-11-10l13 6', '#fff9de', 5),
        { angle: 4 * k.swing(t) }
      ) +
      k.cross(371, 109, 37)
  ),
};
