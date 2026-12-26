import {
  scene,
  item,
  pal,
  shade,
  glint,
  arrow,
  slide,
  together,
  rays,
  say,
  point,
} from '../first/stage.mjs';
import { city, prop, flag, soldier, digit, frame } from './often.mjs';
import { box, repeat, relief, coin, cat } from './stage.mjs';
import { shoe, sock, cloth } from './wardrobe.mjs';
import { bed, cushion, movingBox } from './furniture.mjs';
import { priceTag, jar } from './shopping.mjs';
import { folded, mug } from './home.mjs';
import { tree as pine, meadow } from '../language/trail.mjs';
import { butterfly } from '../world/insects.mjs';
import { cake, plate, fork, knife, soup } from './kitchen.mjs';
import { friend } from '../people/actors.mjs';
import { book } from '../people/props.mjs';
import { diner } from './cooking.mjs';
import { hammer, driver } from './repairs.mjs';

function treasure(t, k) {
  const high = k.hold(t, 0.12, 0.46, 0.71, 0.99);
  return (
    k.shadow(236, 307, 187) +
    k.at(
      235,
      171,
      k.path('M-144 2Q-148-105-37-104H38Q149-108 144 2Z', 'wood') +
        k.line('M-100-90V-5M101-90V-5', 'gold', 26) +
        k.line('M-137-1H137', '#663531', 21),
      { angle: -5 * high, sy: 0.21 + high }
    ) +
    k.oval(236, 174, 147, 29, '#67362b') +
    repeat(9, (i) =>
      coin(k, 116 + i * 29, 184 - high * (39 + 29 * Math.sin(i)), 31, 0.14 * k.swing(t, 2, i / 9))
    ) +
    relief(k, k.pill(236, 235, 304, 126, 14), 'wood', 9) +
    box(k, 237, 182, 323, 25, 'gold') +
    box(k, 130, 243, 29, 116, 'gold') +
    box(k, 347, 243, 29, 116, 'gold') +
    box(k, 236, 205, 68, 61, 'gold') +
    k.oval(236, 199, 10, 10, 'navy') +
    box(k, 236, 212, 11, 21, 'navy') +
    k.sparkle(190, 103, 23 * k.beat(t, 0.26, 0.59))
  );
}

function mosquito(t, k) {
  const attack = k.hold(t, 0.1, 0.48, 0.58, 0.91);
  return (
    k.at(
      99 + 137 * attack,
      92 + 65 * attack,
      k.line('M0 0L82 39', '#442737', 5) +
        k.at(-19, -7, k.oval(-12, -19, 16, 30, '#d4f7ff'), { angle: -22 + 24 * k.swing(t, 21) }) +
        k.line('M-40 9l-12 26M-20 8l6 30M-36 19l10 23', '#46314a', 4) +
        k.oval(-26, 0, 39, 19, '#694268') +
        k.oval(8, 3, 18, 19, '#473348') +
        k.oval(15, -3, 8, 7, 'paper') +
        k.oval(18, -3, 4, 4, 'navy')
    ) + k.burst(320, 196, 45, k.span(t, 0.4, 0.65), { tone: 'orange' })
  );
}

function ghost(t, k) {
  const wave = 10 * k.swing(t, 2);
  return (
    k.shadow(236, 309, 127) +
    k.at(
      234,
      167 + 12 * k.swing(t),
      k.path(
        k.d`M-103 119V-25C-103-155 103-155 103-25V119Q79 ${144 + wave} 58 113Q25 86 0 116Q-30 ${143 - wave}-54 116Q-77 87-103 119Z`,
        'paper'
      ) +
        k.oval(-39, -17, 15, 24, 'navy') +
        k.oval(39, -17, 15, 24, 'navy') +
        k.oval(0, 23, 19, 21 + 6 * k.swing(t, 2), 'navy') +
        k.oval(-61, 15, 13, 7, 'pink') +
        k.oval(61, 15, 13, 7, 'pink') +
        k.line('M-84 61Q-149 37-127-9M88 61Q148 37 131-9', 'paper', 35),
      { angle: 4 * k.swing(t) }
    )
  );
}

function sunrise(t, k) {
  const rise = k.hold(t, 0.08, 0.42, 0.68, 0.99);
  return (
    k.sun(239, 302 - 140 * rise, 83, t) +
    k.path('M0 250Q117 187 237 260Q370 205 480 242V360H0Z', 'leaf') +
    k.cloud(79 - 26 * rise, 156, 135) +
    k.cloud(377 + 40 * rise, 221, 167)
  );
}

function classroom(t, k) {
  return (
    k.line('M54 282L78 102M263 282L233 102', '#704132', 14) +
    relief(k, k.pill(146, 139, 244, 183, 12), 'wood', 7) +
    box(k, 147, 137, 219, 159, 'pine', 4) +
    k.line('M75 186L132 92L209 177Z', '#fff7dd', 6) +
    k.line(k.disc(158, 140, 38), '#ffc565', 4) +
    pal('chief', 347, 247, 'point')(t, k) +
    k.line('M268 219L204 148', '#7f4834', 8)
  );
}

function birthdayStage(t, k) {
  return (
    k.path('M196-20L270-20L434 309H72Z', '#fff0af', 0.35) +
    k.oval(233, 302, 159, 36, 'glow') +
    k.path(
      'M0 0H142Q122 154 65 212Q104 235 95 306H0ZM480 0H337Q349 169 415 213L378 306H480Z',
      'red'
    ) +
    k.line('M7 210l58 6M415 215l61-6', 'gold', 14) +
    box(k, 237, 319, 534, 35, 'wood') +
    k.bird(229, 294, 177, {
      tone: 'gold',
      open: 0.5 + 0.5 * k.swing(t, 4),
      wing: k.beat(t, 0.14, 0.56),
    }) +
    k.note(315, 93 + 9 * k.swing(t), 28, 'cream', true)
  );
}

function stepping(t, k) {
  const progress = k.hold(t, 0.1, 0.4, 0.73, 1);
  return (
    bed(k, 166, 286, 0.68, 1, 'plum') +
    k.at(
      184 + 156 * progress,
      303 - 15 * k.beat(t, 0.1, 0.43),
      pal('son', 0, 177 + 42 * progress, progress > 0.5 ? 'cheer' : 'sleep', 0)(t, k),
      { angle: -75 * (1 - progress) }
    ) +
    k.arrow(235, 134, 286, 57, { width: 11, tone: 'teal' })
  );
}

export const pictures = {
  choroba: scene(
    'lilac',
    pal('boy', 141, 211, 'sad'),
    city('medicine', 304, 208, 156, 'rock'),
    city('capsule', 387, 268, 98, 'sway'),
    prop('medicine', 334, 92, 93, 'pulse')
  ),
  były: scene('peach', (t, k) => {
    const still = friend(k, t, 'bear', 0, 62, 132, {
      coat: 'navy',
      accessory: 'glasses',
      chest: k.path('M-16-113L0-69L17-113Z', 'coral'),
    });
    return (
      k.at(
        123,
        179,
        relief(k, k.pill(0, 0, 184, 212, 9), 'cream', 6) +
          box(k, 0, -13, 163, 167, '#dfad7a', 5) +
          still +
          box(k, 0, -13, 163, 167, '#824628', 4, 0.17) +
          k.line('M-30 86h60', '#af8662', 6),
        { angle: -6 }
      ) +
      k.arrow(219, 110, 282, 109, { tone: 'blue', bend: 24, width: 8 }) +
      friend(k, t, 'bear', 354, 302, 217, {
        head: -5,
        accessory: 'glasses',
        coat: 'wine',
        paws: [
          [-54, -70],
          [54, -71],
        ],
        hold: item('envelope', 0, -70, 127, 'rest', 3 * k.swing(t))(t, k),
      })
    );
  }),
  nazwa: scene('mint', (t, k) => {
    const a = 3 * k.swing(t);
    return (
      k.table(237, 350, 409, 82) +
      k.line('M331 89V252', 'wood', 12) +
      box(k, 331, 258, 84, 17, 'wood') +
      k.at(
        329,
        90,
        relief(k, k.pill(0, 0, 199, 83, 10), 'paper', 7) +
          k.line('M-67-11h57M4-11h55M-63 13h111', 'teal', 10),
        { angle: a }
      ) +
      soup(k, 181, 210, 0.9, t, 'blue') +
      k.arrow(94, 57, 208, 83, {
        tone: 'coral',
        width: 10,
        bend: 27,
        grow: 0.91 + 0.07 * k.swing(t),
      })
    );
  }),
  podjąć: scene(
    'sky',
    pal('girl', 119, 202, 'think'),
    item('alarm', 335, 163, 208, 'rock'),
    item('yes', 273, 243, 117, 'show'),
    item('today', 354, 267, 89)
  ),
  dawno: scene(
    'butter',
    frame(120, 186, 153, 'daughter', -8),
    item('hourglass', 236, 178, 101, 'sway'),
    pal('woman', 352, 228, 'wave'),
    pal('dog', 398, 91, 'smile')
  ),
  traktować: scene('peach', (t, k) => {
    const rock = 4 * k.swing(t, 2);
    return (
      friend(k, t, 'bear', 217, 311, 269, {
        accessory: 'glasses',
        mood: 'joy',
        coat: 'pine',
        head: rock,
        paws: [
          [-39, -67],
          [41, -67],
        ],
        hold: jar(k, 1, -69, 0.62, 'gold', rock),
      }) +
      k.heart(358, 131 + rock, 35, 'red') +
      k.heart(113, 81 - rock, 19, 'coral')
    );
  }),
  wśród: scene('lilac', (t, k) => {
    const rise = k.hold(t, 0.11, 0.44, 0.68, 0.96);
    return (
      k.shadow(240, 302, 190) +
      box(k, 240, 217, 373, 134, '#9b5836', 22) +
      sock(k, 134, 168, 0.81, 'blue', -19) +
      sock(k, 329, 176, 0.9, 'teal', 17) +
      sock(k, 178, 211, 0.66, 'gold', 15) +
      sock(k, 376, 193, 0.61, 'coral', 34) +
      item('remote', 246, 173 - 39 * rise, 193, 'rest', -8 + 7 * rise)(t, k) +
      relief(k, k.pill(239, 266, 407, 78, 15), 'wood', 6) +
      box(k, 239, 258, 107, 17, '#945229') +
      k.sparkle(295, 66, 21 * k.beat(t, 0.32, 0.71))
    );
  }),
  dzieciak: scene(
    'butter',
    (t, k) => k.table(237, 302, 372, 206),
    pal('boy', 235, 164, 'laugh', 310),
    item('paint', 355, 267, 109, 'sway')
  ),
  zwierzę: scene(
    'mint',
    pal('cat', 139, 212, 'smile'),
    pal('dog', 338, 217, 'beam'),
    item('bird', 235, 84, 144, 'float')
  ),
  posiadać: scene('rose', (t, k) => {
    const offer = k.hold(t, 0.09, 0.46, 0.73, 0.97);
    return (
      friend(k, t, 'bear', 196, 315, 285, {
        coat: 'navy',
        accessory: 'glasses',
        head: -4,
        look: [3, 2],
        paws: [
          [-68, -72],
          [99 + 25 * offer, -75 - 29 * offer],
        ],
        hold: city('card', 146 + 25 * offer, -92 - 29 * offer, 147, 'rest', -9)(t, k),
      }) + k.check(349, 81, 35, 'leaf', offer)
    );
  }),
  kasa: scene('mint', (t, k) => {
    const sale = k.hold(t, 0.12, 0.52, 0.76, 1);
    return (
      friend(k, t, 'bunny', 331, 279, 230, {
        look: [-3, 1],
        paws: [
          [-88, -84],
          [91, -79],
        ],
        coat: 'plum',
      }) +
      box(k, 239, 306, 513, 131, 'wood') +
      k.line('M0 248H480', '#ffe4bd', 18) +
      item('bag', 95, 213, 147, 'rest', -5)(t, k) +
      k.at(
        222,
        231,
        box(k, 0, 2, 140, 96, 'navy') +
          box(k, 0, -25, 130, 38, 'steel') +
          box(k, -28, -58, 61, 23, 'navy') +
          box(k, -28, -58, 45, 11, 'teal') +
          box(k, 1, 16, 104, 26, '#7889a1') +
          box(k, 3, 16, 31, 9, 'navy') +
          repeat(8, (i) => box(k, -49 + i * 14, -24, 9, 10, i > 5 ? 'orange' : 'paper', 2)) +
          box(k, 37, -49 - 18 * sale, 34, 10 + 36 * sale, 'paper', 3) +
          k.line('M28-59H47M27-69H47', '#ba946a', 3, sale)
      ) +
      city('terminal', 388, 228, 99, 'rest', 10)(t, k)
    );
  }),
  wersja: scene(
    'sky',
    ...[-1, 0, 1].map((s, i) =>
      together(item('fish', 230 + s * 136, 194, 88 + i * 39, 'sway'), (t, k) =>
        k.write(String(i + 1), 231 + s * 136, 86, 33, 'navy')
      )
    )
  ),
  podstawa: scene(
    'butter',
    shade(234, 301, 174),
    (t, k) => relief(k, k.pill(229, 269, 339, 63, 12), 'wood', 9) + mug(k, 225, 177, 0.73, t),
    arrow(411, 110, 367, 229, 17)
  ),
  skarb: scene('sky', treasure),
  publiczny: scene('mint', (t, k) => {
    const enter = k.hold(t, 0.07, 0.48, 0.78, 1);
    return (
      k.shadow(240, 294, 187) +
      relief(k, k.pill(241, 179, 308, 214, 11), 'cream', 8) +
      box(k, 241, 81, 324, 76, 'teal') +
      book(k, 241, 78, 86) +
      [-1, 1]
        .map((s) =>
          k.at(
            240 + s * 109,
            201,
            box(k, 0, 0, 71, 120, 'navy') +
              repeat(3, (i) => box(k, -19 + i * 19, 0, 15, 99, ['coral', 'gold', 'sky'][i], 4)) +
              k.line('M-26-26H24M-26 20H24', 'cream', 5)
          )
        )
        .join('') +
      k.door(241, 286, 141, { open: 0.65 + 0.24 * enter, tone: 'blue' }) +
      pal('man', 74 + 54 * enter, 157, 'walk', 314)(t, k) +
      pal('gran', 406 - 53 * enter, 142, 'walk', 314)(t, k)
    );
  }),
  angielski: scene(
    'sky',
    flag('en', 203, 128, 278, -6),
    item('book', 326, 244, 197, 'rock'),
    item('sound', 114, 256, 99, 'sway')
  ),
  zabawa: scene(
    'peach',
    pal('girl', 96, 176, 'laugh'),
    pal('son', 384, 177, 'cheer'),
    slide(78, -27, item('ball', 178, 204, 99, 'bounce')),
    rays(235, 119, 53)
  ),
  auto: scene(
    'mint',
    shade(231, 287, 194),
    item('car', 227, 200, 348, 'rock'),
    item('key', 355, 81, 135, 'sway', 21)
  ),
  zaatakować: scene(
    'night',
    pal('father', 366, 207, 'afraid'),
    mosquito,
    item('moon', 88, 237, 107)
  ),
  'zdarzyć się': scene(
    'lilac',
    pal('woman', 235, 234, 'wow'),
    (t, k) => shoe(k, 161, 281, 0.49, 'blue', -9) + shoe(k, 302, 283, 0.61, 'coral', 10),
    item('exclaim', 354, 106, 82, 'show')
  ),
  znak: scene(
    'butter',
    (t, k) =>
      k.line('M232 279V96', '#575d6f', 20) +
      relief(k, 'M235 38L392 226H80Z', 'red', 6) +
      k.path('M235 71L355 211H115Z', 'paper') +
      k.exclaim(235, 158, 36 + 3 * k.swing(t, 3), 'navy'),
    shade(233, 286, 93)
  ),
  duch: scene('night', ghost, item('moon', 400, 89, 101)),
  dzisiejszy: scene(
    'mint',
    item('today', 223, 164, 309),
    item('sun', 384, 72, 109, 'sway'),
    item('soup', 332, 260, 153, 'rock')
  ),
  daleki: scene(
    'sky',
    (t, k) =>
      k.sun(325, 76, 29, t) +
      k.cloud(127, 75, 104) +
      k.path('M84 201L204 63L248 108L280 92L392 205Z', '#7594c8') +
      k.path('M161 112L204 63L248 108L280 92L302 115L278 110L248 129L206 103L194 117Z', 'paper') +
      k.path('M0 180Q119 131 231 192Q329 137 480 158V360H0Z', 'leaf') +
      k.path('M0 239Q189 177 309 236Q411 263 480 226V360H0Z', '#72be90') +
      k.path(
        'M385 190Q168 240 328 268Q470 291 337 360H126Q313 296 237 274Q106 224 385 190Z',
        '#f4c792'
      ),
    pal('man', 86, 231, 'wave', 315),
    pal('woman', 398, 91, 'wave', 194),
    arrow(170, 170, 340, 156, 24, 'blue', 8)
  ),
  drogi: scene(
    'lilac',
    (t, k) => cake(k, 193, 201, 1.11, 4 * k.swing(t)),
    (t, k) => priceTag(k, 365, 121, 0.89, 'coral', 17, '99'),
    city('stack', 337, 273, 126, 'bounce')
  ),
  pozycja: scene(
    'peach',
    item('sofa', 236, 222, 320),
    item('pillow', 325, 202, 112, 'rock'),
    (t, k) => k.at(237, 172, pal('man', 0, 203, 'sleep', 96)(t, k), { angle: 81 + 3 * k.swing(t) })
  ),
  forma: scene('mint', (t, k) => {
    const curl = k.hold(t, 0.1, 0.47, 0.67, 0.94);
    const y = -73 - 93 * curl;
    return (
      friend(k, t, 'bear', 241, 323, 286, {
        coat: 'blue',
        mood: 'proud',
        head: 4 * k.swing(t),
        paws: [
          [-141, y],
          [141, y],
        ],
        hold:
          prop('dumbbell', -141, y, 101, 'rest', -16 * curl)(t, k) +
          prop('dumbbell', 141, y, 101, 'rest', 16 * curl)(t, k),
        chest: k.line('M-43-91H43', 'cream', 8),
      }) +
      k.line('M71 99l-20-19M66 114l-25-3M409 99l20-19M415 114l25-3', 'orange', 6, 0.2 + 0.8 * curl)
    );
  }),
  kwestia: scene(
    'rose',
    item('pizza', 240, 216, 288),
    item('question', 239, 86, 120, 'pulse'),
    item('yes', 79, 138, 84, 'sway'),
    item('no', 405, 131, 86, 'rock')
  ),
  para: scene(
    'mint',
    shade(224, 263, 184),
    (t, k) =>
      shoe(k, 165, 148, 0.97, 'blue', -16 + 4 * k.swing(t)) + shoe(k, 304, 222, 1.02, 'blue', -14),
    glint(127, 101)
  ),
  kawa: scene(
    'rose',
    (t, k) =>
      mug(k, 190, 210, 1.04, t, 'cream') +
      repeat(5, (i) =>
        k.at(
          291 + 22 * i,
          285 + 12 * Math.sin(i * 3),
          k.oval(0, 0, 15, 10, '#773429') + k.line('M-10-2Q-3 3 9-2', '#c27f56', 3),
          { angle: i * 54 }
        )
      ),
    glint(109, 158)
  ),
  przeprowadzić: scene(
    'peach',
    (t, k) =>
      k.window(335, 149, 154, 178, { open: 0.12 }) +
      k.line('M231 52H438', 'wood', 11) +
      k.at(
        380,
        53,
        k.path('M-7 0H43L49 187L33 176L27 199L8 181L-4 194Z', 'plum') +
          k.line('M8 16L13 144M27 18L33 127', '#bda2dc', 7),
        { angle: 3 * k.swing(t) }
      ) +
      k.line('M424 256l10 15M396 251l-7 17', 'plum', 5),
    pal('man', 102, 218, 'talk'),
    say('words', 203, 78, 133, [146, 158]),
    pal('cat', 309, 144, 'smile')
  ),
  przyznać: scene('butter', (t, k) => {
    const taste = k.hold(t, 0.05, 0.41, 0.6, 0.99);
    const x = 269 - 114 * taste;
    const y = 221 - 39 * taste;
    const grip = 3 - 39 * (1 - taste);
    return (
      diner(k, t, 127, 150, 0.91, 'joy', -5 * taste, 'navy') +
      k.line(k.d`M164 209Q${x + 24} 219 ${x + 78} ${y + grip}`, 'navy', 25) +
      box(k, 240, 311, 510, 118, 'wood') +
      soup(k, 306, 241, 0.82, t, 'teal') +
      k.at(
        x,
        y,
        k.line(k.d`M0 0L89 ${grip}`, 'steel', 12) +
          k.oval(0, 0, 23, 11, 'steel') +
          k.oval(0, -1, 16, 7, 'orange') +
          k.oval(78, grip, 19, 17, 'orange')
      ) +
      k.speech(310, 76, 114, 80, k.check(0, 0, 24, 'leaf', taste), { to: [215, 129] })
    );
  }),
  obok: scene(
    'lilac',
    (t, k) =>
      repeat(5, (i) => box(k, 287 + i * 31, 214, 29, 159, 'coral', 14)) +
      k.steam(349, 127, t, { size: 56 }),
    pal('father', 195, 226, 'sit'),
    arrow(242, 100, 264, 218, 10, 'blue', 9)
  ),
  czysty: scene(
    'peach',
    item('window', 229, 173, 283),
    glint(177, 134, 26),
    glint(283, 191, 24, 0.18),
    glint(350, 108, 23, 0.25)
  ),
  materiał: scene(
    'mint',
    (t, k) => cloth(k, 215, 200, 1.24, -3, 'plum', 'cream'),
    item('scissors', 329, 103, 145, 'rock'),
    (t, k) => cushion(k, 356, 241, 0.62, 13 + 4 * k.swing(t), 'plum')
  ),
  okres: scene('butter', (t, k) => {
    const span = k.hold(t, 0.07, 0.53, 0.75, 0.98);
    return (
      k.shadow(236, 307, 184) +
      relief(k, k.pill(227, 177, 349, 240, 18), 'paper', 8) +
      box(k, 227, 81, 352, 64, 'coral', 14) +
      [-1, 1]
        .map((s) =>
          k.at(227 + s * 107, 56, k.oval(0, 12, 16, 15, 'wine') + box(k, 0, -1, 18, 47, 'steel'))
        )
        .join('') +
      repeat(21, (i) =>
        box(k, 95 + (i % 7) * 43, 142 + 53 * Math.floor(i / 7), 33, 31, '#ccd5e2', 6)
      ) +
      box(k, 140 + 85 * span, 195, 36 + 170 * span, 35, 'teal', 12) +
      k.oval(140, 195, 10, 10, 'paper') +
      k.oval(140 + 170 * span, 195, 10, 10, 'paper') +
      k.at(367, 254, k.clock(0, 0, 65, { tone: 'blue', hour: 3 - t, minute: 60 * t }))
    );
  }),
  wprowadzić: scene(
    'sky',
    item('list', 177, 169, 256),
    item('today', 345, 124, 141, 'sway'),
    item('yes', 323, 264, 112, 'show'),
    point(211, 153, -41, 101)
  ),
  kapitan: scene('sky', (t, k) => {
    const nod = k.swing(t, 2);
    return (
      meadow(k) +
      k.line('M42 321Q230 279 442 321', '#fbffe9', 6) +
      friend(k, t, 'pup', 78, 276, 161, { coat: 'teal', look: [3, 0], head: 5 }) +
      friend(k, t, 'bear', 410, 276, 158, { coat: 'teal', look: [-3, 0], head: -5 }) +
      friend(k, t, 'fox', 242, 325, 281, {
        coat: 'teal',
        mood: 'proud',
        head: 2 * nod,
        paws: [
          [-77, -76],
          [92, -159 + 5 * nod],
        ],
        hold: item('ball', -57, -72, 117, 'rest', 3 * nod)(t, k),
        front: k.at(68, -127, box(k, 0, 0, 49, 29, 'gold', 5) + k.star(0, 0, 12, 'red'), {
          angle: -36,
        }),
      }) +
      k.sparkle(315, 184, 13 + 4 * nod)
    );
  }),
  las: scene(
    'sky',
    (t, k) =>
      meadow(k, true) +
      repeat(7, (i) =>
        pine(
          k,
          49 + 61 * i,
          246 + 20 * Math.sin(i),
          1 + 0.43 * Math.abs(Math.sin(i)),
          i % 2 ? 'pine' : 'leaf'
        )
      ) +
      k.at(320 + 24 * k.swing(t), 86 + 26 * k.swing(t, 2), butterfly(k, t), { scale: 0.32 })
  ),
  zatrzymać: scene('sky', (t, k) => {
    const stop = k.hold(t, 0.07, 0.44, 0.81, 0.98);
    return (
      meadow(k) +
      box(k, 240, 293, 505, 136, '#647086') +
      repeat(5, (i) => k.path(k.d`M${313 + i * 7} ${238 + i * 22}h74l12 12h-88Z`, 'paper')) +
      k.line('M408 89V236', 'navy', 10) +
      k.oval(408, 109, 42, 42, 'red') +
      k.line('M385 109H431', 'paper', 12) +
      friend(k, t, 'pup', 310, 259, 173, {
        coat: 'blue',
        mood: 'talk',
        look: [-3, 0],
        paws: [
          [-109, -136 - 48 * stop],
          [69, -56],
        ],
      }) +
      item('car', 112 + 48 * stop, 245, 206, 'rest', 1 - k.beat(t, 0.31, 0.55) * 5)(t, k) +
      k.line('M31 201H67M14 220H43', '#ffffff', 5, 0.78 * (1 - stop))
    );
  }),
  podróż: scene('sky', (t, k) => {
    const travel = k.hold(t, 0.04, 0.62, 0.81, 0.99);
    return (
      k.sun(99, 66, 34, t) +
      k.cloud(315, 72, 137) +
      meadow(k) +
      k.line('M-20 269H510', '#655561', 6) +
      repeat(11, (i) => k.line(k.d`M${8 + i * 48} 272l-4 4`, 'wood', 6)) +
      item('train', 191 + 92 * travel, 166, 278, 'rest')(t, k) +
      box(k, 241, 321, 519, 88, '#b39589') +
      k.line('M0 278H480', '#ffdfa0', 9) +
      pal('girl', 84, 168, 'wave', 321)(t, k) +
      item('suitcase', 157, 280, 104, 'rest', -8)(t, k)
    );
  }),
  krok: scene('peach', (t, k) => {
    const step = k.hold(t, 0.05, 0.61, 0.76, 1);
    const lift = k.beat(t, 0.05, 0.63);
    const x = 203 + 151 * step;
    const y = 257 - 70 * lift;
    return (
      k.shadow(251, 292, 194) +
      k.line('M207-20L130 99L117 244', '#324468', 66) +
      box(k, 119, 215, 78, 32, '#48608b', 5) +
      shoe(k, 155, 255, 0.72, 'teal') +
      k.line(k.d`M237-20L${x + 24} ${y - 153}L${x - 29} ${y - 25}`, 'blue', 67) +
      k.at(x - 23, y - 38, box(k, 0, 0, 78, 31, 'navy', 5), { angle: 12 }) +
      shoe(k, x, y, 0.75, 'coral', -11 * lift) +
      k.arrow(226, 299, 384, 299, { tone: 'coral', bend: 5, width: 9, grow: 0.69 + 0.31 * step })
    );
  }),
  prywatny: scene(
    'lilac',
    prop('chocolate', 180, 190, 236, 'sway'),
    item('lock', 313, 226, 148, 'rock'),
    item('no', 347, 81, 109, 'show')
  ),
  ufać: scene('sky', (t, k) => {
    const shift = 16 * k.swing(t);
    return (
      meadow(k) +
      k.path('M115 226L349 226L443 360H25Z', 'sky') +
      k.line('M77 332h83M333 332h42', '#c9fcff', 5) +
      k.path('M50 286L429 286L461 313H18Z', 'wood') +
      k.line('M18 313H461', '#815137', 10) +
      repeat(6, (i) => k.line(k.d`M${67 + i * 66} 289l-4 18`, '#855338', 4)) +
      friend(k, t, 'cat', 141 + shift, 293, 207, {
        look: [2, 0],
        coat: 'gold',
        foot: 5 * k.swing(t, 2),
        paws: [
          [-95, -116],
          [123, -111],
        ],
        hat: box(k, 0, 2, 169, 42, 'plum', 18) + k.line('M-62-8H24', '#c29ae4', 5),
      }) +
      friend(k, t, 'pup', 324 + shift, 293, 226, {
        look: [-3, 2],
        coat: 'teal',
        head: -6,
        foot: -6 * k.swing(t, 2),
        paws: [
          [-122, -101],
          [91, -138],
        ],
      }) +
      k.heart(222 + shift, 108, 19 + 3 * k.swing(t, 2), 'coral')
    );
  }),
  słońce: scene('sky', sunrise),
  nauczyciel: scene('butter', classroom),
  dawny: scene(
    'peach',
    frame(115, 170, 156, 'girl'),
    frame(322, 169, 161, 'woman', 7),
    item('clock', 221, 246, 112, 'rock')
  ),
  idealny: scene(
    'mint',
    (t, k) =>
      relief(k, k.pill(240, 185, 416, 271, 24), 'teal', 9) +
      k.line(k.pill(240, 185, 394, 248, 17), '#87eadc', 4) +
      plate(k, 240, 180, 118, 'gold', 0.95) +
      fork(k, 79, 119, 0, 0.79, 'navy') +
      knife(k, 407, 119, 0, 0.79, 'navy') +
      k.star(240, 180, 48, 'gold') +
      k.sparkle(312, 108, 20 * k.beat(t, 0.16, 0.57)) +
      k.sparkle(135, 226, 16 * k.beat(t, 0.32, 0.77))
  ),
  wrażenie: scene('lilac', (t, k) => {
    const grow = k.hold(t, 0.07, 0.57, 0.75, 0.99);
    return (
      friend(k, t, 'pup', 98, 307, 193, {
        mood: 'wow',
        head: -9,
        look: [4, -4],
        paws: [
          [-72, -76],
          [68, -102],
        ],
      }) +
      k.table(311, 305, 247, 108) +
      repeat(10, (i) =>
        k.at(
          311,
          188 - i * (7 + 7 * grow),
          box(k, 0, 1, 136, 18, i % 3 ? '#ccabb0' : 'coral', 3) +
            box(k, -2, -4, 133, 14, 'paper', 3) +
            k.line('M-56-3h76', '#d7c3bf', 2),
          { angle: 4 * Math.sin(i) }
        )
      ) +
      k.path(
        k.d`M251 ${118 - 63 * grow}L297 ${121 - 63 * grow}L309 ${151 - 63 * grow}L262 ${149 - 63 * grow}Z`,
        'gold'
      ) +
      k.line('M181 91l-14-19M193 111l17-14M177 107h-22', 'orange', 6, grow)
    );
  }),
  służba: scene(
    'night',
    item('door', 307, 163, 259),
    pal('dog', 168, 196, 'smile'),
    item('moon', 102, 79, 103),
    item('badge', 196, 252, 87, 'sway')
  ),
  mowa: scene(
    'lilac',
    pal('grandpa', 172, 238, 'talk'),
    (t, k) =>
      box(k, 166, 277, 125, 108, 'wood') +
      box(k, 166, 227, 169, 22, 'navy') +
      k.star(166, 275, 26, 'gold'),
    say('sound', 343, 106, 188, [231, 178]),
    item('mic', 269, 236, 102, 'sway', -21)
  ),
  normalny: scene('butter', (t, k) => {
    const choose = k.hold(t, 0.1, 0.43, 0.76, 1);
    return (
      k.table(235, 349, 412, 95) +
      k.cup(332, 251, 96, { tone: 'pink', band: '', drink: 'paper' }) +
      repeat(4, (i) => k.oval(300 + i * 21, 148 - 19 * Math.sin(i), 21, 21, 'paper')) +
      k.oval(336, 112, 13, 12, 'red') +
      k.line('M335 102l11-12', 'pine', 5) +
      k.cup(144, 251, 119, { tone: 'teal', band: '', steam: t }) +
      k.check(120, 63, 29, 'leaf', choose)
    );
  }),
  ponownie: scene(
    'sky',
    item('laptop', 229, 200, 331),
    item('again', 238, 154, 127, 'spin', 0, 'gold')
  ),
  przeżyć: scene('peach', (t, k) => {
    const cheer = k.beat(t, 0.1, 0.74);
    return (
      k.window(321, 129, 161, 154, { open: 0.2 }) +
      movingBox(
        k,
        335,
        309,
        0.76,
        1,
        hammer(k, -36, -186, 0.54, -21) + driver(k, 51, -167, 0.42, 16)
      ) +
      friend(k, t, 'bear', 136, 310, 241, {
        mood: 'laugh',
        coat: 'teal',
        lift: 12 * cheer,
        paws: [
          [-95, -118 - 55 * cheer],
          [103, -120 - 49 * cheer],
        ],
      }) +
      k.burst(142, 140, 110, k.span(t, 0.17, 0.68), { tone: 'orange', count: 9, width: 6 })
    );
  }),
  całkowicie: scene('mint', (t, k) => {
    const full = k.hold(t, 0.02, 0.4, 0.78, 1);
    return (
      k.shadow(233, 300, 182) +
      box(k, 408, 192, 42, 77, 'steel', 13) +
      relief(k, k.pill(220, 192, 350, 170, 28), 'navy', 8) +
      box(k, 220, 192, 326, 144, 'paper', 17) +
      repeat(5, (i) =>
        box(k, 96 + 62 * i, 192, 55, 126, 'leaf', 9, k.ramp(full, i * 0.2, i * 0.2 + 0.16))
      ) +
      k.check(218, 59, 32, 'leaf', k.hold(t, 0.27, 0.43, 0.79, 1)) +
      k.sparkle(390, 110, 24 * k.beat(t, 0.29, 0.72))
    );
  }),
  armia: scene(
    'sky',
    soldier(90, 282, 172),
    soldier(385, 282, 172),
    soldier(231, 312, 236),
    item('flag', 341, 79, 96, 'sway')
  ),
  bądź: scene(
    'rose',
    pal('girl', 108, 205, 'talk'),
    say('charger', 233, 83, 151, [164, 158]),
    pal('boy', 360, 194, 'hold'),
    item('cable', 249, 251, 119, 'rock')
  ),
  test: scene('lilac', (t, k) => {
    const mark = k.hold(t, 0.14, 0.42, 0.74, 0.96);
    return (
      relief(k, k.pill(192, 180, 254, 286, 21), 'navy', 8) +
      box(k, 192, 185, 222, 251, 'paper') +
      box(k, 192, 59, 101, 45, 'steel') +
      repeat(3, (i) =>
        k.at(
          133,
          118 + i * 64,
          k.line(k.pill(0, 0, 38, 38, 7), '#ab9291', 4) +
            k.line('M42-9h84M42 7h65', '#b5a29b', 7) +
            k.check(0, 0, 17, 'leaf', i === 2 ? mark : 1)
        )
      ) +
      k.at(
        122 + 26 * mark,
        251 - 16 * mark,
        k.path('M0 0L13-38L117-139L148-110L36-9Z', 'blue') +
          k.path('M0 0L13-38L36-9Z', 'cream') +
          k.line('M0 0l8-8', 'navy', 8) +
          k.line('M39-51L117-125', '#caebff', 5)
      ) +
      k.hand(225 + 26 * mark, 156 - 16 * mark, 91, { pose: 'grab', angle: -114, whose: 'teodor' })
    );
  }),
  sześć: scene(
    'sky',
    (t, k) => digit(k, 102, 171, 6, 1.19, 'blue'),
    ...Array.from({ length: 6 }, (_, i) =>
      item(
        'chair',
        226 + 91 * (i % 3),
        111 + 133 * Math.floor(i / 3),
        104,
        i === 5 ? 'bounce' : 'rest'
      )
    )
  ),
  wstać: scene('mint', stepping, item('alarm', 86, 86, 107, 'rock')),
  zapewnić: scene('sky', (t, k) => {
    const offer = k.hold(t, 0.08, 0.58, 0.76, 0.99);
    return (
      k.window(112, 139, 145, 183, { open: 0.14 }) +
      friend(k, t, 'pup', 267, 307, 245, {
        coat: 'wine',
        head: -4,
        look: [2, 2],
        hat:
          box(k, 0, -92, 91, 57, 'wine', 11) +
          box(k, 0, -79, 93, 12, 'gold') +
          k.line('M-30-102h45', '#efad97', 5),
        paws: [
          [-89 + 33 * offer, -57],
          [90 + 33 * offer, -57],
        ],
        hold:
          folded(k, 33 * offer, -44, 0.72, 'teal') +
          folded(k, 33 * offer, -84, 0.69, 'paper', 'blue'),
      }) +
      k.sparkle(380, 193, 17 * k.beat(t, 0.27, 0.68))
    );
  }),
  polityka: scene(
    'lilac',
    city('bank', 229, 148, 231),
    city('flag', 237, 73, 125, 'sway'),
    pal('chief', 111, 157, 'talk'),
    pal('clerk', 359, 167, 'talk'),
    item('message', 244, 235, 134, 'sway')
  ),
  zabawny: scene(
    'peach',
    pal('grandpa', 114, 243, 'talk'),
    say((t, k) => cat(k, t, 0, 9, 0.87, { mood: 'joy' }), 250, 87, 135, [157, 151]),
    pal('son', 372, 175, 'laugh')
  ),
  dokument: scene(
    'mint',
    city('document', 211, 169, 251),
    city('idCard', 321, 255, 166, 'rock', 7),
    glint(132, 123)
  ),
  niesamowity: scene('rose', (t, k) => {
    const breathe = k.beat(t, 0.12, 0.73);
    return (
      friend(k, t, 'pup', 135, 309, 234, {
        mood: 'wow',
        head: 6 * breathe,
        look: [3, 1],
        paws: [
          [-71, -79],
          [68, -88],
        ],
      }) +
      k.table(344, 310, 200, 76) +
      plate(k, 341, 228, 86, 'teal') +
      repeat(3, (i) =>
        k.at(363, 219 - 13 * i, item('cookie', 0, 0, 131, 'rest')(t, k), { sy: 0.38 })
      ) +
      item('cookie', 310, 197, 122, 'rest', -27)(t, k) +
      k.at(
        -15 * breathe,
        -8 * breathe,
        k.line(
          'M327 132Q336 113 305 114Q273 114 278 138Q285 157 307 138M287 87Q256 63 228 115',
          'coral',
          6,
          0.48 + 0.4 * breathe
        )
      ) +
      k.sparkle(392, 145, 18 * breathe) +
      k.line('M54 90L39 66M70 74L67 49M97 71L108 54', 'orange', 7)
    );
  }),
  suma: scene(
    'sky',
    city('receipt', 152, 178, 230, 'rest', -8, '24'),
    city('calculator', 317, 167, 197, 'sway'),
    arrow(258, 294, 178, 231, 20)
  ),
  scena: scene('night', birthdayStage),
};
