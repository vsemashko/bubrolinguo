import {
  scene,
  shade,
  item,
  pal,
  think,
  say,
  slide,
  together,
  point,
  glint,
  rays,
  arrow,
} from '../first/stage.mjs';
import { friend } from '../people/actors.mjs';
import { bandage } from '../people/medical.mjs';
import { trophy } from '../people/objects.mjs';
import { knife } from '../everyday/kitchen.mjs';
import { trip } from '../first/trip.mjs';
import { card, both, repeat, grass, sparkle } from './common.mjs';
import { city, neighbour, panel, page, lectern } from './vignettes.mjs';
import { hills, water, tree, ridge } from './scenery.mjs';
import { fire } from './rescue.mjs';
import { runner } from './incidents.mjs';
import { whistle, football } from './match.mjs';
import { fish } from './park.mjs';
import { bottle } from './waste.mjs';

function uniform(k, t, salute) {
  const raised = k.hold(t, 0.1, 0.38, 0.72, 0.92);
  return friend(k, t, salute ? 'fox' : 'bear', salute ? 221 : 154, 311, 233, {
    coat: salute ? 'navy' : 'pine',
    mood: 'mean',
    hat: k.at(
      0,
      -71 - (salute ? 9 * raised : 0),
      k.path('M-80-9Q-82-69 0-58Q81-58 78-14L72 25H-71Z', salute ? 'navy' : 'pine') +
        k.line('M-77-4H75', 'gold', 11) +
        k.oval(0, 20, 78, 13, '#212640') +
        k.star(0, -23, 18, 'gold'),
      { angle: salute ? 7 * raised : 0 }
    ),
    paws: [
      [-78, -83],
      [84, salute ? -86 - 154 * raised : -92],
    ],
    chest: repeat(salute ? 1 : 3, (i) =>
      panel(k, -29 + i * 20, -79, 14, 9, i % 2 ? 'coral' : 'gold', 2)
    ),
  });
}

export const pictures = {
  halo: scene(
    'mint',
    neighbour('cat', 163, 316, 230, 'talk', () => ({
      paws: [
        [-77, -171],
        [67, -91],
      ],
    })),
    item('receiver', 76, 161, 111, 'rock', 8),
    say('sound', 352, 103, 179, [207, 149]),
    item('question', 371, 241, 94, 'pulse')
  ),
  towarzystwo: scene(
    'sky',
    pal('woman', 100, 213, 'laugh'),
    pal('father', 237, 222, 'talk'),
    pal('girl', 354, 166, 'beam'),
    item('message', 204, 65, 136, 'float'),
    item('heart', 348, 91, 67, 'bounce')
  ),
  generał: card(
    'butter',
    (k, t) =>
      uniform(k, t, false) +
      k.at(328, 201, trip.map(k, t), { scale: 1.04, angle: 13 }) +
      k.at(337, 84, trip.flag(k, t), { scale: 0.57 })
  ),
  biec: card(
    'sky',
    (k, t) =>
      grass(k, t) +
      runner(k, t, 'bunny', 163 + 63 * k.hold(t, 0.08, 0.66, 0.76, 0.98), 301, 219, 'scared') +
      city('postbox', 388, 219, 146)(t, k) +
      k.motion(89 + 49 * k.swing(t), 179, 83),
    0.35
  ),
  teza: scene(
    'peach',
    pal('grandpa', 105, 235, 'talk'),
    city('chalkboard', 324, 162, 210),
    item('bulb', 291, 111, 85, 'pulse'),
    point(301, 156, -65, 114, 'profesor')
  ),
  ładnie: scene(
    'lilac',
    shade(234, 296, 156),
    item('gift', 205, 175, 245, 'sway'),
    item('heart', 372, 117, 95, 'bounce'),
    glint(107, 83, 22),
    glint(319, 202, 25, 0.13)
  ),
  piątek: card(
    'sky',
    (k, t) =>
      page(k, 173, 165, 1.08, 5, t, true) +
      city('briefcase', 356, 236, 133, 'rock')(t, k) +
      k.clock(359, 87, 46, { hour: 17, minute: 2 + 4 * k.swing(t, 2), tone: 'orange' })
  ),
  wzrost: scene(
    'mint',
    pal('girl', 125, 156, 'smile'),
    pal('woman', 276, 239, 'wave'),
    (t, k) =>
      panel(k, 407, 175, 36, 267, 'gold', 5) +
      repeat(13, (i) => k.line(k.d`M393 ${54 + i * 20}h${i % 2 ? 10 : 21}`, 'wood', 4)),
    arrow(353, 268, 355, 61, 1, 'teal')
  ),
  przód: scene(
    'sky',
    shade(234, 295, 151),
    item('coat', 199, 169, 282),
    arrow(412, 109, 245, 162, 8, 'coral', 14),
    glint(203, 160)
  ),
  akurat: scene(
    'peach',
    item('shower', 112, 167, 197),
    item('clock', 246, 81, 93),
    item('phone', 357, 200, 192, 'rock'),
    item('exclaim', 238, 203, 86, 'bounce', 0, 'red')
  ),
  tyłek: card(
    'sky',
    (k, t) => {
      const wag = k.swing(t, 4);
      return (
        hills(k) +
        tree(k, 425, 247, 0.67) +
        k.shadow(236, 324, 191) +
        both((s) => k.at(240 + 145 * s, 256, k.line('M0 0L6 65', 'navy', 22), { sx: s })) +
        k.solid(k.pill(237, 261, 405, 39, 9), 'wood', 6) +
        k.line('M47 246H428', '#ffcd88', 9) +
        k.oval(196, 244, 119, 15, '#753422', 0.51) +
        k.at(
          195,
          241,
          k.path('M-65-107Q-56-171-8-167Q52-170 61-104L78-37H-79Z', 'wood') +
            k.line('M-65-106Q-6-87 63-106', 'teal', 17) +
            k.oval(0, -143, 76, 62, 'wood') +
            k.path('M-62-117Q4-97 65-121Q46-86-3-85Q-46-92-62-117Z', '#823c23', 0.54) +
            k.line('M-42-179Q-24-193-7-190', '#ffd193', 8) +
            both((s) =>
              k.at(
                s * 59,
                -184,
                k.path('M-13 9C-24-28 37-18 37 61C34 93-4 84-10 55Z', '#783c2b') +
                  k.line('M4 3Q19 11 23 37', '#aa5e35', 7),
                { sx: s, angle: s * 5 * wag }
              )
            ) +
            both((s) =>
              k.at(
                70 * s,
                -7,
                k.oval(0, 0, 38, 19, '#9b4e27') +
                  k.oval(10, 4, 28, 12, 'cream') +
                  k.line('M15 5L17 14M25 5L30 12', '#a2664a', 3),
                { sx: s }
              )
            ) +
            k.path(
              'M-92-21Q-106-78-47-87Q-16-95 0-84Q25-96 49-87Q99-78 93-26C89 0 42 13 0 2C-45 12-84 1-92-21Z',
              'wood'
            ) +
            k.path('M-87-21Q-44 4 0-16Q48 5 88-26Q83 3 28 5L0 1Q-66 16-87-21Z', '#9a532f', 0.5) +
            k.line('M-70-55Q-59-72-40-71', '#f3ab62', 7) +
            k.at(
              0,
              -47,
              k.line('M2-4Q-40-12-47-57', '#9a4e28', 26) +
                k.line('M1-7Q-34-12-47-55', 'wood', 23) +
                k.line('M-45-48L-47-59', 'paper', 24),
              { angle: 27 * wag }
            )
        ) +
        k.arrow(407, 135, 270 + 5 * wag, 197, { tone: 'red', width: 15 })
      );
    },
    0.45,
    4500,
    0
  ),

  produkcja: scene(
    'sky',
    city('factory', 207, 122, 216),
    city('gear', 360, 108, 119),
    (t, k) =>
      panel(k, 239, 283, 415, 38, 'navy') +
      repeat(9, (i) => k.oval(54 + 46 * i, 282, 14, 14, 'steel')) +
      repeat(3, (i) =>
        k.at(53 + 370 * ((t + i / 3) % 1), 223, city('parcel', 0, 0, 85)(t, k), {
          opacity: k.hold((t + i / 3) % 1, 0, 0.1, 0.91, 1),
        })
      )
  ),
  rozpocząć: scene(
    'mint',
    pal('chief', 165, 229, 'talk', 274),
    (t, k) => lectern(k, 155, 311, 0.74, 'teal'),
    city('microphone', 263, 156, 98, 'rock'),
    city('play', 360, 113, 136, 'pulse'),
    rays(360, 113, 65)
  ),
  oficer: card(
    'sky',
    (k, t) =>
      uniform(k, t, true) + k.burst(319, 103, 45, k.span(t, 0.23, 0.63), { tone: 'gold', count: 6 })
  ),
  szalony: scene(
    'lilac',
    neighbour('fox', 225, 311, 217, 'laugh', (k, t) => ({
      head: 22 * k.swing(t, 3),
      paws: [
        [-94, -158],
        [92, -159],
      ],
    })),
    item('alarm', 84, 112, 106, 'rock'),
    item('bolt', 387, 93, 106, 'sway'),
    item('dice', 379, 228, 109, 'sway', 17),
    item('star', 124, 248, 77, 'pulse')
  ),
  wpłynąć: scene(
    'sky',
    (t, k) => hills(k) + tree(k, 70, 236, 0.56),
    item('rain', 126, 100, 146, 'sway'),
    (t, k) => k.bench(343, 291, 218),
    arrow(176, 143, 278, 171, 13, 'coral')
  ),
  kontynuować: scene(
    'lilac',
    item('openBook', 163, 191, 236),
    city('play', 338, 130, 148, 'pulse'),
    arrow(263, 271, 387, 271, 0, 'teal', 12)
  ),
  zwycięstwo: scene(
    'mint',
    rays(305, 153, 95, 'orange'),
    pal('grandpa', 126, 245, 'cheer'),
    (t, k) => trophy(k, 308, 172 - 24 * k.beat(t, 0.16, 0.58), 184),
    item('medal', 152, 241, 83, 'rock')
  ),
  trener: scene(
    'sky',
    neighbour('bear', 142, 296, 235, 'talk', () => ({
      coat: 'navy',
      paws: [
        [-57, -93],
        [104, -137],
      ],
    })),
    (t, k) => whistle(k, 154, 192, 0.56, 22) + football(k, 336, 242, 58, 51 * k.swing(t)),
    city('timer', 337, 90, 105, 'rock')
  ),
  rzeczywiście: scene(
    'peach',
    neighbour('pup', 113, 299, 191, 'wow'),
    item('soup', 310, 207, 222),
    (t, k) => fire(k, 305, 169, 0.52, t),
    city('check', 393, 92, 77, 'show')
  ),
  finansowy: scene(
    'mint',
    city('chart', 133, 148, 181),
    city('calculator', 331, 186, 174, 'rock'),
    city('stack', 163, 259, 172),
    glint(231, 52)
  ),
  zaakceptować: scene(
    'sky',
    shade(211, 312, 171),
    city('document', 190, 174, 223, 'sway'),
    city('check', 323, 211, 149, 'show'),
    point(355, 257, -53, 107)
  ),
  artysta: scene(
    'night',
    (t, k) => k.path('M196 0H271L399 312H67Z', '#ffd995', 0.34),
    neighbour('mouse', 242, 303, 227, 'joy', () => ({
      accessory: 'bow',
      paws: [
        [-101, -173],
        [101, -158],
      ],
    })),
    item('note', 361, 104, 101, 'float', 7, 'gold'),
    item('paint', 111, 116, 137, 'sway'),
    glint(385, 221)
  ),

  któryś: scene(
    'mint',
    item('charger', 88, 222, 128, 'sway'),
    item('cable', 236, 207, 146, 'rock'),
    city('plug', 386, 209, 127, 'sway'),
    item('question', 239, 77, 91, 'pulse')
  ),
  bok: scene(
    'butter',
    shade(210, 282, 153),
    city('parcel', 210, 157, 273, 'rock'),
    arrow(420, 122, 326, 163, 9, 'red')
  ),
  model: scene(
    'mint',
    shade(154, 293, 119),
    item('phone', 149, 162, 263),
    city('label', 326, 155, 163, 'sway', 4, '12'),
    glint(376, 231)
  ),
  'wydarzyć się': scene(
    'peach',
    rays(130, 186, 95),
    city('counter', 131, 185, 187),
    pal('boy', 333, 219, 'wow'),
    item('exclaim', 262, 81, 89, 'bounce')
  ),
  rodzice: scene(
    'sky',
    pal('mother', 133, 229, 'beam'),
    pal('father', 326, 239, 'smile'),
    pal('baby', 227, 123, 'cheer', 330),
    item('heart', 232, 75, 81, 'pulse')
  ),
  rak: card(
    'lilac',
    (k, t) =>
      k.at(
        160,
        162,
        k.oval(0, 0, 124, 124, 'paper') +
          k.oval(0, 0, 111, 111, '#799cbc') +
          repeat(10, (i) =>
            k.at(
              76 * k.swing(i / 10),
              76 * k.swing(i / 10, 1, 0.25),
              k.oval(0, 0, 22, 22, 'sky') + k.oval(0, -1, 10, 10, 'teal')
            )
          ) +
          repeat(7, (i) =>
            k.at(
              29 * k.swing(i / 7),
              29 * k.swing(i / 7, 1, 0.25),
              k.oval(0, 0, 23, 22, 'pink') + k.oval(-1, -1, 10, 10, 'wine')
            )
          ),
        { angle: 7 * k.swing(t) }
      ) +
      k.line('M314 265C418 115 412 67 368 64C311 61 317 157 419 257', 'pink', 30) +
      k.line('M355 227L398 155', '#ee7091', 9) +
      sparkle(k, 411, 89, t)
  ),
  wyrazić: scene(
    'peach',
    neighbour('bear', 121, 307, 213, 'talk'),
    say('heart', 301, 114, 221, [197, 160]),
    item('bread', 335, 254, 157, 'rock'),
    glint(378, 65)
  ),
  opcja: scene(
    'sky',
    item('or', 236, 185, 127, 'pulse'),
    item('book', 98, 166, 135, 'sway'),
    item('ball', 368, 157, 134, 'bounce'),
    point(223, 254, 4, 91)
  ),
  niedziela: scene(
    'mint',
    (t, k) => page(k, 177, 153, 1.09, 7, t, true),
    item('alarm', 369, 228, 141, 'rock'),
    (t, k) => k.line('M318 276L422 176', 'red', 11)
  ),
  królowa: scene(
    'lilac',
    pal('mother', 220, 225, 'talk'),
    item('crown', 222, 75, 134, 'sway'),
    (t, k) =>
      k.line('M326 280L352 118', '#8e6239', 11) + k.star(352, 113, 29 + 3 * k.swing(t), 'gold'),
    glint(137, 88)
  ),
  odpowiedzialność: scene(
    'butter',
    neighbour('bear', 118, 299, 217, 'think', () => ({ accessory: 'glasses' })),
    city('list', 264, 136, 155, 'rock'),
    item('plant', 364, 229, 157),
    city('check', 326, 242, 73, 'show')
  ),
  sąsiad: scene(
    'peach',
    (t, k) =>
      both((s) =>
        k.at(
          240 + 115 * s,
          0,
          panel(k, 0, 165, 183, 243, 'wood', 9) +
            panel(k, 0, 170, 166, 230, s === 1 ? 'teal' : 'blue', 5) +
            panel(k, 0, 174, 144, 211, s === 1 ? '#236567' : '#335490', 6) +
            k.path('M-84 57L-42 85V292L-84 283Z', s === 1 ? 'teal' : 'blue') +
            k.line('M-77 72L-52 90V275L-76 272', '#ecffdf', 4, 0.7) +
            k.oval(-50, 187, 8, 7, 'gold') +
            panel(k, 0, 288, 192, 14, 'wood', 6) +
            k.oval(0, 303, 95, 13, s === 1 ? 'teal' : 'coral'),
          { sx: -s }
        )
      ) + k.line('M240 34V285', '#c98866', 6),
    pal('gran', 153, 183, 'smile', 301),
    pal('man', 332, 205, 'wave', 303),
    item('plant', 62, 268, 86),
    (t, k) =>
      k.at(238, 100, k.line('M-26 8L-45-6M0 0V-29M25 10L47-8', 'gold', 8), {
        scale: 0.71 + 0.21 * k.swing(t, 3),
      })
  ),

  popularny: scene(
    'rose',
    neighbour('cat', 234, 312, 246, 'joy'),
    ...[
      [68, 128],
      [138, 67],
      [316, 51],
      [410, 119],
      [374, 209],
      [116, 234],
    ].map(([x, y], i) =>
      item('heart', x, y, i % 2 ? 54 : 71, 'pulse', i % 2 ? 8 : -10, i % 2 ? 'coral' : 'red')
    )
  ),
  powrócić: scene(
    'mint',
    item('house', 123, 182, 218),
    slide(-38, 0, together(pal('man', 337, 187, 'run'), item('suitcase', 421, 263, 105, 'rock'))),
    arrow(371, 82, 214, 106, -46, 'teal')
  ),
  średni: scene(
    'peach',
    ...[91, 157, 209].map((size, i) =>
      item('mug', 78 + i * 143, 270 - size * 0.34, size, 'rest', 0, i === 1 ? 'teal' : 'blue')
    ),
    arrow(217, 51, 217, 129, 0, 'red', 12),
    glint(151, 192)
  ),
  popierać: scene(
    'mint',
    pal('daughter', 95, 196, 'talk'),
    say('pizza', 222, 92, 151, [151, 165]),
    pal('son', 376, 215, 'beam'),
    city('check', 268, 212, 90, 'show')
  ),
  propozycja: scene(
    'sky',
    pal('woman', 111, 214, 'talk'),
    say('tent', 305, 119, 215, [184, 168]),
    item('bulb', 337, 262, 103, 'pulse'),
    glint(402, 76)
  ),
  sugerować: scene(
    'butter',
    pal('dog', 130, 175, 'ask'),
    think('tree', 319, 92, 174, [202, 173]),
    (t, k) =>
      k.line(
        k.d`M149 251Q${225 + 13 * k.swing(t)} 331 311 225C315 181 391 193 374 230Q354 269 311 225`,
        'coral',
        13
      )
  ),
  wujek: scene('peach', pal('father', 104, 222, 'talk'), pal('boy', 375, 145, 'beam'), (t, k) =>
    k.speech(268, 91, 184, 119, fish(k, 0, 0, 0.81 + 0.13 * k.swing(t), t, 'teal'), {
      to: [172, 152],
    })
  ),
  autor: scene(
    'lilac',
    pal('woman', 130, 222, 'smile'),
    city('book', 322, 195, 184, 'rest', 6, 'teal'),
    item('pen', 261, 103, 113, 'sway', 42),
    city('signature', 292, 248, 83, 'rock')
  ),
  internetowy: scene(
    'mint',
    city('laptop', 209, 179, 308),
    city('bank', 212, 149, 137),
    city('padlock', 357, 249, 117, 'bounce'),
    glint(336, 86)
  ),
  obecność: scene(
    'sky',
    city('list', 154, 166, 217, 'sway'),
    pal('cat', 329, 178, 'sit', 245),
    city('keyboard', 331, 258, 173, 'rock')
  ),
  kampania: scene(
    'mint',
    pal('girl', 122, 225, 'talk'),
    (t, k) =>
      bottle(k, 361, 197, 0.87, 6 * k.swing(t)) +
      k.at(
        219,
        201,
        k.path('M-34-10L45-53V39L-34 7Z', 'coral') +
          k.line('M-34-12L-17 26', 'navy', 10) +
          k.line('M61-8h32M62-28l29-21M60 12l28 19', 'gold', 8, 0.72 + 0.26 * k.swing(t, 3)),
        { angle: -14 }
      )
  ),

  powiedzenie: scene(
    'butter',
    pal('gran', 118, 226, 'talk'),
    say('book', 313, 105, 206, [176, 167]),
    item('message', 337, 257, 142, 'sway')
  ),
  obiekt: scene(
    'sky',
    item('tower', 193, 175, 268),
    item('pin', 340, 106, 108, 'float'),
    point(272, 220, -66, 116)
  ),
  obejmować: card(
    'peach',
    (k, t) => {
      const hug = k.hold(t, 0.1, 0.35, 0.7, 0.95);
      return (
        both((s) =>
          friend(k, t, s < 0 ? 'bunny' : 'bear', 238 + (115 - 47 * hug) * s, 301, 221, {
            lean: -s * 8 * hug,
            mood: hug > 0.6 ? 'joy' : 'smile',
            paws:
              s < 0
                ? [
                    [-66, -76],
                    [81, -81],
                  ]
                : [
                    [-102, -109],
                    [74, -86],
                  ],
          })
        ) +
        k.at(
          236,
          245,
          k.line('M-65-22Q-19 11 67-6', 'teal', 29) +
            k.oval(62, -5, 18, 18, 'paper') +
            k.line('M52 20Q-11 36-73 1', 'coral', 31) +
            k.oval(-72, 2, 18, 17, 'wood'),
          { opacity: hug }
        ) +
        k.heart(241, 57, 26 + 7 * k.swing(t, 2), 'red')
      );
    },
    0.48
  ),
  docenić: scene(
    'mint',
    (t, k) => ridge(k) + hills(k),
    neighbour('bear', 148, 294, 223, 'proud'),
    item('bread', 309, 233, 165, 'rock'),
    item('heart', 339, 94, 105, 'pulse'),
    glint(237, 181, 17)
  ),
  'przejmować się': scene(
    'lilac',
    neighbour('bunny', 136, 310, 218, 'worry'),
    think('rain', 325, 110, 221, [203, 165]),
    item('week', 326, 248, 172),
    item('question', 410, 182, 57, 'pulse')
  ),
  wakacje: scene(
    'sky',
    (t, k) =>
      water(k, t, 160) + k.path('M0 243Q184 172 480 245V360H0Z', 'gold') + k.sun(351, 72, 29, t),
    item('palm', 139, 165, 216, 'sway'),
    item('suitcase', 307, 209, 187, 'rock', 9),
    item('glasses', 165, 279, 125, 'rock', 8)
  ),
  element: card(
    'mint',
    (k, t) => {
      const join = k.hold(t, 0.16, 0.51, 0.73, 0.96);
      return (
        k.shadow(226, 290, 178) +
        k.path('M59 81H208V148C121 117 125 233 208 195V276H59Z', 'teal') +
        k.at(
          346 - 138 * join,
          0,
          k.path('M0 81H126V276H0V195C-83 233-87 117 0 148Z', 'gold') +
            k.line('M21 98H101V129', '#ffeda3', 9)
        ) +
        k.sparkle(190, 148, 19 * k.beat(t, 0.46, 0.74))
      );
    },
    0.34
  ),
  sto: card(
    'butter',
    (k, t) =>
      k.write('100', 115, 170, 75, 'navy') +
      panel(k, 334, 174, 223, 236, 'navy', 15) +
      repeat(10, (row) =>
        k.at(
          334,
          75 + 22 * row,
          k.line('M-97 0H97', '#f9dcb6', 3) +
            repeat(10, (col) =>
              k.oval(
                -88 + 19 * col + 7 * k.swing(t, 1, row / 15),
                0,
                8,
                9,
                col < 5 ? 'coral' : 'gold'
              )
            )
        )
      )
  ),
  nóż: card(
    'peach',
    (k, t) =>
      k.shadow(236, 281, 163) +
      panel(k, 242, 219, 358, 125, 'wood', 32) +
      panel(k, 240, 211, 356, 124, '#efbb7f', 32) +
      item('bread', 157, 155, 167, 'rest', -7)(t, k) +
      knife(k, 284, 141, -41 + 6 * k.swing(t), 1.04, 'navy') +
      sparkle(k, 275, 116, t)
  ),
  morderca: scene(
    'night',
    (t, k) =>
      k.at(
        222,
        126,
        k.path(
          'M-119 93Q-116 64-77 48L-89 21Q-88-85-13-97Q87-90 86 22L74 51Q109 58 122 95Z',
          'navy'
        ) +
          k.path('M-64 23Q-50-58 0-52Q49-48 61 19Q46 73 0 76Q-45 65-64 23Z', '#15152f') +
          k.line('M-73-9Q-57-70-13-77M-66 9Q-50-61 8-53', '#8586aa', 6) +
          both((s) =>
            k.at(
              24 * s,
              9,
              k.path('M-16 0L21-14Q17 16-16 0Z', 'cream') + k.oval(4, -2, 4, 5, 'red'),
              { sx: s, sy: 1 - 0.69 * k.beat(t, 0.61, 0.69) }
            )
          ) +
          k.path('M-51 26L0 13L49 22Q40 73-3 72Q-37 63-51 26Z', '#262844') +
          k.line('M-31 50L3 59M0 27L27 32', '#414064', 5),
        { angle: 4 * k.swing(t) }
      ),
    (t, k) =>
      knife(k, 79, 128, -16 + 6 * k.swing(t, 2), 0.66, 'wine') +
      k.oval(101, 202, 25, 24, 'navy') +
      k.line('M90 192L94 200M102 189L106 197', '#72719a', 5),
    item('openBook', 223, 260, 197),
    item('lens', 357, 177, 152, 'sway'),
    item('question', 393, 68, 67, 'pulse', -9, 'gold'),
    glint(49, 118, 15)
  ),

  herbata: scene(
    'mint',
    shade(227, 296, 151),
    item('tea', 232, 186, 249, 'rock', 0, 'coral'),
    (t, k) =>
      k.at(
        348,
        262,
        k.oval(0, 0, 44, 31, 'gold') +
          k.oval(0, 0, 36, 24, '#ffffcd') +
          repeat(6, (i) => k.at(0, 0, k.line('M0 0V-21', '#ecbd28', 4), { angle: i * 60 })),
        { angle: 11 * k.swing(t) }
      )
  ),
  kula: card(
    'sky',
    (k, t) => {
      const x = 251 + 52 * k.swing(t);
      return (
        k.snow(t) +
        k.shadow(x, 302, 157) +
        k.oval(x, 192, 113, 113, '#bbd9ed') +
        k.oval(x - 8, 182, 103, 103, '#f9ffff') +
        k.at(x, 192, k.line('M-49-33v.1M-68-12v.1M-33-4v.1M31 49v.1M52 38v.1', '#b4d7f0', 11), {
          angle: 180 * k.swing(t),
        }) +
        k.motion(94, 206, 62, { tone: 'blue' })
      );
    },
    0.37
  ),
  stały: scene(
    'peach',
    (t, k) => k.table(214, 307, 314, 117),
    item('mug', 185, 149, 123),
    city('padlock', 318, 168, 122, 'rock'),
    item('again', 103, 77, 85, 'sway')
  ),
  wypuścić: scene(
    'sky',
    item('door', 129, 159, 257),
    slide(135, 0, pal('cat', 219, 157, 'run', 291)),
    arrow(240, 110, 409, 110, 0, 'teal')
  ),
  letni: scene(
    'butter',
    shade(184, 299, 147),
    item('sun', 337, 82, 117, 'sway'),
    item('shirt', 165, 168, 238, 'rock', 0, 'teal'),
    item('glasses', 334, 221, 167, 'sway', 10)
  ),
  szkolny: scene(
    'mint',
    item('school', 177, 150, 214),
    item('backpack', 313, 202, 206, 'sway'),
    city('pencil', 407, 221, 135, 'rock', 17)
  ),
  media: scene(
    'sky',
    city('monitor', 155, 156, 214),
    item('newspaper', 173, 227, 192, 'rock', -9),
    item('radio', 358, 220, 170),
    item('message', 361, 94, 136, 'float')
  ),
  zero: scene(
    'lilac',
    shade(141, 291, 106),
    city('emptyWallet', 145, 213, 181, 'sway'),
    (t, k) => k.write('0', 337, 143, 154, 'navy') + sparkle(k, 400, 93, t)
  ),
  ranny: card(
    'rose',
    (k, t) =>
      friend(k, t, 'pup', 188, 317, 251, {
        mood: 'pain',
        head: 7,
        hat: bandage(k, -7, -37, 105, -14),
      }) +
      k.at(
        346,
        124,
        panel(k, 0, 0, 130, 108, 'paper', 13) + k.line('M0-28v56M-26 0h52', 'red', 21),
        { angle: 4 * k.swing(t) }
      )
  ),
  naukowy: scene(
    'mint',
    city('microscope', 146, 176, 226),
    city('atom', 339, 108, 151),
    city('flask', 310, 238, 156, 'rock')
  ),
  masa: scene(
    'sky',
    shade(237, 291, 201),
    ...[0, 1, 2, 3, 4, 5].map((i) =>
      city(
        'parcel',
        [112, 230, 349, 170, 290, 230][i],
        [244, 244, 244, 156, 156, 68][i],
        129,
        i === 5 ? 'rock' : 'rest'
      )
    )
  ),
  tańczyć: scene(
    'dusk',
    neighbour('cat', 172, 299, 226, 'joy', (k, t) => ({
      lean: 12 * k.swing(t, 4),
      foot: 34,
      paws: [
        [-113, -131],
        [104, -164],
      ],
      lift: 21 * k.beat(t, 0.21, 0.56),
    })),
    item('radio', 348, 244, 148),
    item('note', 307, 95, 96, 'bounce', -6, 'paper'),
    item('note', 408, 153, 67, 'sway', 17, 'red')
  ),
};
