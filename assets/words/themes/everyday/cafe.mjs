import { scene, relief, repeat, box, leaf, cat, shine, drop } from './stage.mjs';
import { plate, bun, knife, fork, salt, spoon, bowl, chilli, cake } from './kitchen.mjs';
import { lemon, tomato, carrot } from './produce.mjs';
import { salami, beef } from './meat.mjs';
import { diner, flame } from './cooking.mjs';

/** The tray and its silver cover move independently. */
function cloche(k, x, y, scale, lift = 0, meal = '') {
  return k.at(
    x,
    y,
    k.oval(0, 0, 175, 20, 'navy') +
      k.oval(0, -6, 174, 18, 'steel') +
      k.oval(0, -8, 158, 13, 'paper') +
      meal +
      k.at(
        23 * lift,
        -9 - 143 * lift,
        relief(k, 'M-142 0C-131-164 125-164 142 0Q0 21-142 0Z', 'steel', 8) +
          k.line('M-108-34Q-91-85-39-95', '#ffffff', 13) +
          k.oval(-17, -100, 8, 7, '#ffffff') +
          k.line('M-128-7Q0 10 128-7', '#ffffff', 5) +
          box(k, 0, -128, 18, 26, 'navy') +
          box(k, 0, -139, 56, 19, 'gold'),
        { angle: 10 * lift }
      ),
    { scale }
  );
}

function waiter(k, t) {
  const lean = 3 * k.swing(t);
  return (
    k.shadow(226, 316, 202) +
    k.at(
      -8,
      0,
      k.line('M176 191Q230 233 291 153', '#303955', 31) +
        box(k, 200, 248, 134, 132, 'navy', 25) +
        k.path('M158 189H236L201 298Z', 'paper') +
        k.path('M150 177L196 192L241 177V224L196 200L150 224Z', 'red') +
        k.oval(196, 196, 14, 14, 'coral') +
        k.line('M199 231v2M199 251v2', '#493960', 7) +
        k.line('M156 294V319M239 294V319', 'navy', 32) +
        cat(k, t, 194, 127, 0.83, { angle: lean }) +
        k.oval(306, 157, 30, 17, 'orange') +
        cloche(k, 358, 145, 0.63, 0.05 + 0.07 * k.swing(t)) +
        k.at(
          112,
          222,
          box(k, 0, 30, 73, 109, 'paper', 13) +
            k.line('M-29 67H29M-29 75H29', 'teal', 4) +
            k.oval(0, -19, 36, 19, 'orange'),
          { angle: lean * 2 }
        )
    )
  );
}

function chef(k, t) {
  const nod = 3 * k.swing(t, 2);
  return (
    k.shadow(239, 317, 174) +
    box(k, 244, 268, 168, 122, 'paper', 28) +
    k.line('M222 237v2M222 260v2M222 283v2M266 237v2M266 260v2M266 283v2', '#544260', 8) +
    k.path('M153 207L246 231L319 203L254 249L212 289L220 245Z', 'red') +
    cat(k, t, 240, 170, 0.9, { angle: nod }) +
    k.at(
      240,
      101,
      relief(
        k,
        'M-60 13V-4C-138-11-83-90-40-58C-27-99 38-89 41-56C86-81 127-7 61-3V15Z',
        'paper',
        5
      ) +
        k.line('M-32-31v29M2-37v35M34-31v29', '#d6c6c3', 6) +
        box(k, 0, 9, 131, 31, 'paper'),
      { angle: nod }
    ) +
    spoon(k, 372, 136, 18 + 3 * nod, 0.78, 'wood') +
    k.line('M304 242Q318 260 342 227', 'paper', 35) +
    k.oval(343 - 3 * nod, 230, 25, 26, 'orange') +
    k.line('M166 245L130 237', 'paper', 33) +
    k.oval(133, 238, 28, 25, 'orange') +
    k.sparkle(100, 133, 18 * k.beat(t, 0.25, 0.61))
  );
}

function service(k, t) {
  const ring = k.beat(t, 0.14, 0.34);
  return (
    box(k, 352, 229, 125, 118, 'navy', 25) +
    k.path('M301 173L351 183L390 174L350 262Z', 'paper') +
    k.path('M313 183L351 194L389 183V215L352 202L313 215Z', 'red') +
    cat(k, t, 351, 150 - 32 * k.hold(t, 0.18, 0.5, 0.77, 1), 0.84, { angle: 6 * k.swing(t) }) +
    box(k, 237, 299, 524, 131, 'wood') +
    box(k, 240, 241, 507, 34, 'cream') +
    k.shadow(185, 300, 162) +
    box(k, 184, 277, 278, 36, 'navy', 16) +
    k.at(
      184,
      255,
      k.path('M-118 0C-108-174 106-174 118 0Z', 'gold') +
        k.line('M-85-44Q-70-95-27-105', '#fffbc7', 11) +
        box(k, 0, -140 + 12 * ring, 21, 34, 'navy') +
        box(k, 0, -156 + 12 * ring, 65, 21, 'gold') +
        k.line('M-111-6H111', '#db831a', 8),
      { angle: 5 * k.shake(t, 0.28, 0.61, 4) }
    ) +
    k.burst(179, 142, 88, k.span(t, 0.24, 0.67), {
      count: 7,
      tone: 'coral',
      from: -0.22,
      to: 0.19,
    }) +
    k.note(60, 77, 26 + 4 * k.swing(t, 3), 'navy', true)
  );
}

function canape(k, x, y, scale, angle, olive) {
  return k.at(
    x,
    y,
    box(k, 0, 7, 90, 35, 'wood') +
      box(k, 0, -5, 92, 28, 'cream') +
      leaf(k, -42, -23, 14, 1.34) +
      k.oval(0, -27, 46, 16, olive ? '#b95245' : 'red') +
      k.oval(0, -34, 45, 13, olive ? '#ff8b79' : 'coral') +
      k.line('M0-38V-119', 'wood', 5) +
      k.oval(0, -58, 23, 22, olive ? 'pine' : 'gold') +
      shine(k, -9, -64, 0, 0.38) +
      k.path('M-3-122L32-107L-3-93Z', olive ? 'coral' : 'teal'),
    { angle, scale }
  );
}

export function iceCream(k, x, y, scale, t) {
  const melt = 15 * k.beat(t, 0.14, 0.84);
  return k.at(
    x,
    y,
    k.oval(0, 103, 84, 17, '#637aa3') +
      k.oval(0, 98, 84, 15, 'sky') +
      box(k, 0, 69, 32, 63, 'sky') +
      k.at(
        68,
        -71,
        relief(k, k.pill(0, 0, 34, 168, 6), 'gold', 4) +
          k.line('M-13-64l27 16M-13-34l27 16M-13-4l27 16M-13 26l27 16', '#c78325', 9),
        { angle: 21 }
      ) +
      k.oval(-54, -33, 55, 56, 'pink') +
      k.oval(46, -26, 61, 61, '#88482d') +
      k.oval(-5, -80, 55, 55, 'paper') +
      k.path(
        k.d`M-51-101Q-33-151 25-130Q50-120 51-83Q37-67 32-89Q27-101 20-87V${-78 + melt}Q8 ${-56 + melt} 3 ${-77 + melt}V-92C-6-112-23-61-32-92Q-40-104-51-101Z`,
        '#9b462a'
      ) +
      k.oval(-5, -141, 21, 20, 'red') +
      shine(k, -12, -148, 0, 0.4) +
      k.line('M-9-155Q-20-169 4-184', '#416a37', 6) +
      relief(k, 'M-117-25H117Q87 62 0 62Q-90 62-117-25Z', 'sky', 5) +
      k.line('M-112-22H112', '#f6feff', 9) +
      k.line('M-80-3Q-69 19-38 28', '#ffffff', 9, 0.78) +
      k.heart(21, 14, 22, 'coral'),
    { scale }
  );
}

export function drink(k, x, y, scale, t, tone = 'orange') {
  return k.at(
    x,
    y,
    k.shadow(0, 110, 116) +
      relief(k, 'M-89-85H89L66 91Q63 115 0 114Q-63 115-66 91Z', 'sky', 5) +
      k.path('M-74-26Q0-8 74-26L57 91Q0 110-57 91Z', tone) +
      k.oval(0, -81, 89, 23, '#d7f2fe') +
      k.oval(0, -78, 77, 16, tone) +
      k.path('M-76-77H76L73-22Q0-6-73-22Z', tone) +
      repeat(4, (i) =>
        k.at(
          -43 + i * 25,
          -56 + 17 * Math.cos(i * 3) + 4 * k.swing(t, 2, i / 4),
          box(k, 0, 0, 31, 34, '#f3fcff', 7, 0.59) + k.line('M-8-7v9', '#ffffff', 4),
          { angle: 16 * i }
        )
      ) +
      k.line('M11-7L41-139L107-158', 'coral', 13) +
      k.line('M30-104L38-138L90-153', '#ffc4ad', 4) +
      k.line('M-65-57L-50 73', '#ffffff', 9, 0.86) +
      lemon(k, -81, -74, 0.73, 11 * k.swing(t)),
    { scale }
  );
}

function glass(k, t) {
  return (
    k.shadow(240, 311, 132) +
    k.oval(240, 306, 95, 20, 'steel') +
    k.oval(240, 300, 92, 16, '#ebf6f7') +
    box(k, 240, 236, 23, 125, 'steel') +
    relief(k, 'M133 53Q77 210 240 211Q399 210 347 53Z', '#c6ebfa', 7) +
    k.path('M134 102Q134 201 240 201Q348 199 346 102Z', 'wine') +
    k.at(240, 103, k.oval(0, 0, 106, 17, 'red'), { angle: 4 * k.swing(t, 2) }) +
    k.oval(240, 51, 108, 17, 'paper') +
    k.oval(240, 50, 100, 11, '#a4cee9') +
    k.path('M185 78Q161 126 197 181Q221 196 240 195Q196 180 215 78Z', '#ffffff', 0.13) +
    k.line('M326 119Q324 159 293 176M200 301H226', '#fffefa', 7, 0.67) +
    k.line('M153 77Q142 130 170 158M235 224V280', '#ffffff', 8, 0.84) +
    k.sparkle(335, 49, 22 * k.beat(t, 0.21, 0.63))
  );
}

export function napkin(k, x, y, scale, angle, t) {
  return k.at(
    x,
    y,
    relief(k, 'M-102 103L-76-75L16-141L106 101Z', 'paper', 5) +
      k.path('M-102 103L16-141L-5 75Z', '#dfb488') +
      k.path('M-102 103L63-94Q81 5 103 103Z', 'cream') +
      k.path('M-36 103L85-36L114 103Z', 'paper') +
      k.line('M-89 81L-5-17M-9 90L73-1', 'teal', 8) +
      k.line('M20 86h70', 'coral', 5) +
      k.at(59, 55, leaf(k, 0, 0, -55 + 7 * k.swing(t), 0.78) + leaf(k, 0, 0, -98, 0.74)),
    { angle, scale }
  );
}

function order(k, t) {
  const pick = k.hold(t, 0.17, 0.35, 0.64, 0.89);
  return (
    k.at(
      205,
      186,
      relief(k, k.pill(0, 0, 260, 300, 20), 'teal', 9) +
        box(k, 0, -2, 227, 273, 'paper', 10) +
        k.line('M-10-88h91M-10 1h91M-10 90h91', '#bf9a83', 9) +
        bun(k, -63, -85, 0.36) +
        k.cup(-68, 21, 48, { tone: 'coral', band: '' }) +
        cake(k, -67, 85, 0.35) +
        k.line(k.pill(0, 0, 211, 74, 14), '#e36544', 6, pick),
      { angle: -7 }
    ) +
    k.hand(217 + 73 * (1 - pick), 182 + 22 * (1 - pick), 126, { angle: -62, whose: 'rudek' }) +
    k.check(387, 86, 34, 'pine', pick)
  );
}

function serving(k, t) {
  const take = k.hold(t, 0.11, 0.5, 0.74, 0.98);
  const piece =
    k.path('M0 0L118-80Q163 1 124 76Z', 'gold') +
    k.line('M105-65Q144-7 115 54', '#b2632d', 10) +
    salami(k, 82, 1, 24) +
    leaf(k, 32, -14, 14, 0.43);
  return (
    plate(k, 186, 181, 173, 'blue', 0.84) +
    k.at(
      186,
      180,
      k.path('M0 0L114 78A140 135 0 1 1 114-78Z', 'wood') +
        k.path('M0 0L103 65A124 120 0 1 1 103-65Z', 'gold') +
        repeat(5, (i) =>
          k.at(
            0,
            0,
            salami(k, 82, 1, 24, i * 15) +
              leaf(k, 32, -14, 14, 0.43) +
              k.line('M1 1L94 65', '#da893e', 4),
            { angle: 60 * (i + 1) }
          )
        )
    ) +
    k.at(184 + 105 * take, 181 - 20 * take, piece, { angle: -7 * take })
  );
}

function takeout(k, t) {
  const up = k.beat(t, 0.18, 0.82);
  return (
    k.shadow(228, 302, 181) +
    k.at(
      213,
      160 - 18 * up,
      k.line('M-85 0Q0-173 80 0', 'navy', 14) +
        relief(k, 'M-114-5L-82 148H85L114-5Z', 'paper', 9) +
        k.path('M-114-4Q-4-78 114-4L60 23L-6 7L-42 28Z', 'cream') +
        k.path('M-23 5L-9-2L18 6Z', 'cream') +
        k.line('M-112-6L-2 20L114-6', '#ce9e78', 6) +
        k.oval(0, 80, 48, 46, 'teal') +
        k.line('M-18 50V109M-29 50V72Q-18 84-7 72V50M19 75V109', '#fff8dc', 6) +
        k.oval(19, 63, 12, 18, 'paper'),
      { angle: 4 * k.swing(t, 2) }
    ) +
    k.hand(216 + 5 * k.swing(t, 2), 85 - 18 * up, 112, {
      whose: 'teodor',
      pose: 'grab',
      angle: 175,
    }) +
    k.arrow(354, 219, 437, 219, { tone: 'coral', width: 12, grow: 0.8 + 0.2 * up }) +
    k.motion(79, 192, 42, { tone: '#509484', opacity: up })
  );
}

function atTable(k, t) {
  return (
    k.window(126, 106, 144, 122, { inside: k.sun(10, -11, 19, t) }) +
    k.at(
      345,
      243,
      box(k, 12, -29, 133, 173, 'teal', 35) +
        box(k, 10, -18, 115, 136, '#87d8cf', 26) +
        k.line('M-29 17V74M63 17V74', 'wood', 12)
    ) +
    diner(k, t, 336, 127, 0.81, 'joy', 2 * k.swing(t, 2), 'coral') +
    k.table(237, 322, 314, 106) +
    plate(k, 199, 217, 76, 'blue') +
    bun(k, 196, 197, 0.46) +
    k.cup(279, 216, 57, { tone: 'teal', band: '', steam: t }) +
    k.plant(64, 311, 96, { sway: k.swing(t) })
  );
}

function setting(k, t) {
  const arrive = k.hold(t, 0.11, 0.39, 0.77, 0.99);
  return (
    box(k, 238, 183, 400, 294, '#e7aa7c', 29) +
    box(k, 235, 178, 392, 288, '#f3ce9a', 29) +
    plate(k, 235, 168, 127, 'teal', 0.92) +
    napkin(k, 232, 177, 0.65, -9, t) +
    fork(k, 92 - 147 * (1 - arrive), 99, 0, 0.92, 'blue') +
    knife(k, 379 + 155 * (1 - arrive), 102, 0, 0.92, 'blue') +
    k.sparkle(333, 90, 16 * k.beat(t, 0.38, 0.67))
  );
}

function visitor(k, t) {
  const open = k.hold(t, 0.06, 0.3, 0.73, 0.89);
  return (
    k.door(148, 315, 271, { open, tone: 'teal', room: 'day' }) +
    k.at(
      307,
      186 - 4 * k.swing(t, 2),
      box(k, 0, 61, 135, 138, 'navy', 23) +
        cat(k, t, 1, -17, 0.86, { angle: 3 * k.swing(t) }) +
        k.path('M-91-82Q-72-131 40-114L76-82Z', 'blue') +
        box(k, -2, -85, 164, 18, 'navy') +
        k.line('M-51 136v9M47 135v9', 'navy', 28) +
        k.at(
          -42,
          66,
          box(k, 0, 0, 111, 74, 'coral') +
            box(k, 0, -5, 18, 81, 'gold') +
            k.line('M0-39C-41-34-39-82 0-39Q40-80 32-50Q28-38 0-39Z', 'gold', 8),
          { angle: -9 }
        ) +
        k.oval(-92, 67, 22, 17, 'orange') +
        k.oval(10, 66, 24, 17, 'orange')
    ) +
    k.heart(409, 85, 18 + 7 * k.swing(t, 2))
  );
}

export const pictures = {
  kelner: scene('mint', waiter),
  kucharz: scene('sky', chef),
  danie: scene(
    'lilac',
    (k, t) => {
      const up = k.hold(t, 0.11, 0.46, 0.73, 0.96);
      return (
        k.shadow(235, 303, 191) +
        cloche(
          k,
          232,
          290,
          0.91,
          up,
          beef(k, -10, -42, 0.54, 0, true) + tomato(k, 85, -39, 0.48) + leaf(k, 47, -21, 23, 0.83)
        ) +
        k.sparkle(404, 137, 19 * k.beat(t, 0.35, 0.63))
      );
    },
    0.52
  ),
  przystawka: scene(
    'sky',
    (k, t) =>
      plate(k, 234, 264, 203, 'teal') +
      canape(k, 118, 231, 1.03, -9, true) +
      canape(k, 239, 236 - 42 * k.beat(t, 0.15, 0.77), 1.2, 0, false) +
      canape(k, 353, 230, 1.03, 9, true)
  ),
  deser: scene('rose', (k, t) => iceCream(k, 232, 199, 0.96, t)),
  zamówić: scene('peach', order),
  obsługa: scene('sky', service),
  porcja: scene('mint', serving),
  napój: scene('rose', (k, t) => drink(k, 224, 202, 1.04, t)),
  kieliszek: scene('lilac', glass),
  filiżanka: scene(
    'mint',
    (k, t) =>
      plate(k, 224, 262, 190, 'teal') +
      k.cup(210, 257, 137, { tone: 'paper', band: '', drink: '#98522c', steam: t }) +
      k.heart(216, 189, 29, 'coral') +
      spoon(k, 221, 282, -94, 0.55)
  ),
  talerz: scene(
    'peach',
    (k, t) =>
      plate(k, 236, 164, 181, 'blue', 0.77) +
      k.sparkle(130, 91, 19 * k.beat(t, 0.16, 0.61)) +
      k.sparkle(345, 266, 16 * k.beat(t, 0.37, 0.83))
  ),
  serwetka: scene(
    'mint',
    (k, t) => plate(k, 239, 256, 181, 'teal') + napkin(k, 223, 157, 0.98, 2 * k.swing(t), t)
  ),
  polecić: scene('butter', (k, t) => {
    const point = k.hold(t, 0.11, 0.43, 0.75, 0.98);
    return (
      diner(k, t, 129, 161, 0.95, 'smile', 4 * k.swing(t), 'teal', true) +
      k.line(
        k.d`M198 249Q${223 + 19 * point} 239 ${224 + 11 * point} ${259 - 53 * point}`,
        'teal',
        32
      ) +
      k.oval(224 + 11 * point, 259 - 53 * point, 22, 18, 'orange') +
      box(k, 238, 326, 500, 108, 'wood') +
      plate(k, 326, 277, 137, 'blue') +
      cake(k, 335, 220, 0.76) +
      k.speech(268, 71, 142, 88, k.star(0, 0, 31 + 3 * k.swing(t, 2)), { to: [200, 139] })
    );
  }),
  'na wynos': scene('mint', takeout),
  'na miejscu': scene('peach', atTable),
  osobno: scene('lilac', (k, t) => {
    const gap = k.hold(t, 0.11, 0.42, 0.73, 0.97);
    return (
      plate(k, 211 - 68 * gap, 249, 129, 'blue') +
      beef(k, 220 - 68 * gap, 200, 0.65, -9, true) +
      bowl(k, 283 + 88 * gap, 214, 0.53, 'coral', 'red') +
      k.arrow(243, 111, 128, 111, { width: 11, tone: 'teal', grow: gap }) +
      k.arrow(255, 111, 370, 111, { width: 11, tone: 'teal', grow: gap })
    );
  }),
  wegetariański: scene(
    'butter',
    (k, t) =>
      carrot(k, 170, 127, 0.8, -19) +
      tomato(k, 302, 156, 0.98, 9) +
      leaf(k, 187, 154, -63, 1.62) +
      leaf(k, 332, 184, -28, 1.3) +
      bowl(
        k,
        235,
        199,
        1.11,
        'leaf',
        'pine',
        leaf(k, -81, 12, -16, 1.36) + leaf(k, 12, 11, 8, 1.18)
      ) +
      k.check(390, 73, 34, 'pine', k.hold(t, 0, 0.27, 0.8, 1))
  ),
  pikantny: scene('peach', (k, t) => {
    const burn = k.hold(t, 0.08, 0.4, 0.75, 0.97);
    return (
      diner(k, t, 288, 139, 1.01, burn > 0.42 ? 'open' : 'smile', -9 * burn, 'navy') +
      box(k, 240, 311, 517, 109, 'wood') +
      flame(k, 135, 194, 1.61 * burn, t) +
      chilli(k, 130, 207, 1.09, 15 + 4 * k.swing(t)) +
      drop(k, 207, 117 + 78 * k.ramp(t, 0.19, 0.8), 0.77 * k.beat(t, 0.16, 0.89), 'blue') +
      drink(k, 387, 256, 0.52, t, 'blue')
    );
  }),
  nakryć: scene('mint', setting, 0.54),
  podać: scene(
    'sky',
    (k, t) => {
      const pass = k.hold(t, 0.08, 0.61, 0.71, 0.98);
      const reach = k.hold(t, 0.22, 0.48, 0.75, 0.95);
      const x = 139 + 166 * pass;
      return (
        k.shadow(x, 302, 97) +
        k.hand(412 - 159 * reach, 227, 116, { whose: 'teodor', pose: 'open', angle: -70 }) +
        salt(k, x, 182, 1.16, 4 * k.swing(t)) +
        k.hand(x - 47 - 51 * k.beat(t, 0.53, 0.79), 201, 107, {
          whose: 'rudek',
          pose: 'grab',
          angle: 79,
        }) +
        k.arrow(151, 49, 329, 49, { width: 11, bend: 27, tone: 'teal', grow: 0.72 + 0.28 * reach })
      );
    },
    0.47
  ),
  gość: scene('butter', visitor),
};
