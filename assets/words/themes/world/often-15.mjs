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
  arrow,
} from '../first/stage.mjs';
import { portrait } from '../people/actors.mjs';
import { beef } from '../everyday/meat.mjs';
import { sock } from '../everyday/wardrobe.mjs';
import { trip } from '../first/trip.mjs';
import { card, daisy, leaf, both, repeat, sparkle, eye } from './common.mjs';
import { city, neighbour, panel, page, table } from './vignettes.mjs';
import { hills, water, boat, tree, cloud } from './scenery.mjs';
import { airliner } from './transit.mjs';
import { sack } from './waste.mjs';
import { snowflake, ice } from './winter.mjs';

export const pictures = {
  zakończenie: scene(
    'night',
    item('screen', 227, 158, 310),
    (t, k) =>
      panel(k, 218, 191, 187, 13, '#285280', 6) +
      panel(k, 218, 191, 182, 11, 'gold', 5) +
      k.oval(131 + 173 * k.hold(t, 0, 0.47, 0.85, 0.99), 191, 11, 11, 'red'),
    city('stop', 232, 127, 81, 'pulse'),
    pal('girl', 412, 147, 'sad')
  ),
  produkt: scene(
    'mint',
    shade(234, 293, 145),
    city('parcel', 218, 175, 245, 'rock'),
    city('barcode', 334, 92, 98, 'sway'),
    glint(122, 73, 21)
  ),
  mięso: card(
    'peach',
    (k, t) =>
      k.shadow(231, 262, 178) +
      panel(k, 236, 191, 371, 203, 'wood', 32) +
      panel(k, 233, 180, 368, 201, '#f3bb84', 32) +
      beef(k, 246, 170, 0.94, 5 * k.swing(t)) +
      leaf(k, 347, 217, -45, 0.85) +
      leaf(k, 348, 215, 17, 0.83)
  ),
  przerwać: scene(
    'lilac',
    pal('woman', 100, 221, 'talk'),
    say('words', 257, 90, 178, [178, 145]),
    item('mic', 334, 231, 173, 'rock'),
    item('no', 327, 198, 116, 'pulse')
  ),
  podejrzany: scene(
    'mint',
    neighbour('bear', 121, 307, 218, 'worry'),
    table(240),
    (t, k) =>
      k.path('M245 141H371L351 271H267Z', 'teal') +
      k.oval(307, 139, 65, 21, 'paper') +
      k.oval(306, 138, 53, 12, '#dadbba') +
      k.oval(303, 207, 36, 32, 'paper') +
      k.oval(303, 211, 18, 14, 'red') +
      leaf(k, 301, 199, -22, 0.32) +
      k.steam(310, 142, t, { size: 59, tone: '#87a341' }),
    item('question', 414, 101, 77, 'pulse')
  ),
  oficjalny: scene(
    'butter',
    city('document', 184, 172, 226, 'rest', -7),
    city('stamp', 332, 209, 158, 'bounce'),
    item('flag', 341, 98, 97, 'sway')
  ),
  zarówno: scene(
    'sky',
    item('ticket', 122, 176, 174, 'rock'),
    item('plus', 236, 170, 59, 'pulse'),
    item('ticket', 355, 174, 177, 'rock', 9, 'teal'),
    city('check', 114, 256, 78, 'show'),
    city('check', 353, 256, 79, 'show')
  ),
  liceum: scene(
    'sky',
    item('school', 188, 149, 247),
    pal('boy', 349, 188, 'wave'),
    item('backpack', 281, 236, 121, 'sway'),
    item('book', 92, 264, 95, 'rest', 12)
  ),
  śniadanie: scene(
    'butter',
    item('sun', 109, 80, 87, 'sway'),
    table(184),
    item('bread', 118, 183, 165),
    item('egg', 217, 250, 134, 'rock'),
    item('coffee', 357, 197, 174)
  ),
  śledztwo: scene(
    'sky',
    pal('mother', 118, 222, 'think'),
    table(246),
    item('cookie', 316, 228, 124),
    (t, k) => repeat(5, (i) => k.oval(125 + i * 26, 283 + 11 * k.swing(i / 5), 6, 5, 'wood')),
    item('lens', 274, 170, 182, 'sway'),
    item('question', 402, 93, 76, 'bounce')
  ),
  wyjątek: scene(
    'peach',
    ...Array.from({ length: 5 }, (_, i) =>
      item(
        i === 2 ? 'donut' : 'apple',
        63 + 88 * i,
        i === 2 ? 164 : 208,
        i === 2 ? 97 : 84,
        i === 2 ? 'bounce' : 'rest'
      )
    ),
    arrow(238, 49, 238, 93, 0, 'teal', 10),
    glint(268, 129)
  ),
  sprowadzić: scene(
    'sky',
    item('globe', 112, 129, 169),
    item('house', 361, 197, 187),
    arrow(199, 99, 298, 124, 27, 'teal'),
    slide(115, 0, city('espresso', 142, 226, 124, 'rock'))
  ),
  charakter: scene(
    'peach',
    item('sofa', 236, 210, 315),
    neighbour('cat', 221, 232, 204, 'mean', () => ({
      paws: [
        [-36, -106],
        [38, -109],
      ],
    })),
    (t, k) => k.burst(347, 104, 45, k.span(t, 0.22, 0.59), { tone: 'red' })
  ),
  emocja: card(
    'rose',
    (k, t) =>
      ['cry', 'joy', 'wow']
        .map((mood, i) =>
          k.at(
            90 + i * 150,
            180 + 33 * k.swing(t, 2, i / 3),
            portrait(k, t, 'pup', { mood, phase: i * 0.21 }),
            { scale: 0.76 }
          )
        )
        .join('') + k.heart(221, 66, 34 + 7 * k.swing(t, 3), 'red')
  ),
  fala: card(
    'sky',
    (k, t) =>
      k.sun(338, 77, 32, t) +
      water(k, t, 196) +
      k.at(
        15 * k.swing(t),
        0,
        k.path(
          'M-34 247C100 243 74 68 232 67Q345 55 360 162Q276 97 226 179Q205 271 511 264V360H-31Z',
          'teal'
        ) +
          k.path(
            'M107 154Q188-72 360 162Q345 199 322 155Q282 176 274 136Q229 110 190 139Q149 191 107 154Z',
            '#ebfffe'
          ) +
          k.line('M100 222Q134 201 147 166M209 271Q258 321 382 291', '#afeaf2', 11)
      ) +
      k.puff(342, 177, 49, (2 * t) % 1),
    0.34,
    4400,
    0
  ),
  dyskusja: scene(
    'mint',
    pal('woman', 106, 191, 'talk'),
    pal('man', 375, 199, 'talk'),
    say('question', 183, 80, 126, [150, 157]),
    say('yes', 326, 77, 131, [327, 162]),
    (t, k) => sack(k, 234, 298, 0.63, 7 * k.swing(t))
  ),
  gdyż: scene(
    'night',
    item('phone', 108, 165, 161, 'rock'),
    item('no', 124, 163, 121),
    arrow(252, 180, 201, 180, 0, 'gold', 9),
    neighbour('bear', 359, 289, 184, 'sleep'),
    (t, k) => k.zzz(375, 115, t, { tone: 'sky' })
  ),
  prezes: scene(
    'lilac',
    item('tower', 344, 146, 209),
    pal('chief', 137, 220, 'talk'),
    city('briefcase', 247, 246, 119, 'sway'),
    city('chart', 178, 51, 86, 'pulse')
  ),
  'do zobaczenia': scene(
    'peach',
    pal('woman', 102, 235, 'wave'),
    slide(45, 0, together(pal('man', 286, 184, 'wave'), item('suitcase', 375, 273, 96, 'rock'))),
    say('again', 241, 85, 130, [171, 152])
  ),
  zdradzić: scene(
    'lilac',
    pal('man', 98, 203, 'talk'),
    think('lock', 260, 86, 149, [152, 133]),
    city('unlocked', 249, 223, 108, 'bounce'),
    pal('girl', 371, 186, 'wow'),
    item('exclaim', 406, 95, 58, 'pulse')
  ),
  ptak: card(
    'mint',
    (k, t) =>
      k.line('M-5 314Q214 265 480 307', 'wood', 23) +
      leaf(k, 128, 292, 221, 1.33) +
      leaf(k, 358, 282, -25, 1.28) +
      k.bird(239, 282, 212, {
        tone: 'coral',
        open: 0.52 + 0.42 * k.swing(t, 5),
        blink: k.beat(t, 0.16, 0.22),
        wing: 0.41 + 0.4 * k.swing(t, 2),
      }) +
      k.note(393, 85, 26, 'teal'),
    0.35
  ),
  alkohol: card(
    'lilac',
    (k, t) =>
      k.shadow(238, 299, 164) +
      k.path('M124 37H166V117Q213 143 210 184V291Q170 308 83 292V184Q85 138 124 117Z', 'pine') +
      panel(k, 144, 42, 55, 33, 'wine', 5) +
      panel(k, 148, 219, 106, 82, 'cream') +
      repeat(5, (i) => k.oval(123 + 14 * i, 208 + 6 * (i % 2), 10, 10, 'plum')) +
      k.line('M322 211V286M276 293H362', 'steel', 12) +
      k.path('M249 72H390Q405 227 319 228Q236 213 249 72Z', '#ebfaff', 0.78) +
      k.path(
        k.d`M254 146Q306 ${127 + 6 * k.swing(t)} 384 147Q379 218 319 216Q255 211 254 146Z`,
        'wine'
      ) +
      k.line('M266 95v39', '#fff', 8) +
      sparkle(k, 151, 135, t)
  ),

  nadać: scene(
    'mint',
    city('counter', 351, 147, 189),
    slide(121, 0, city('parcel', 107, 217, 163, 'rock')),
    arrow(110, 98, 253, 98, 18, 'teal'),
    city('postalStamp', 166, 236, 63, 'sway')
  ),
  latać: scene(
    'sky',
    table(246),
    item('plate', 203, 269, 173),
    item('plate', 374, 239, 125),
    (t, k) =>
      item('fly', 231 + 121 * k.swing(t), 110 + 39 * k.swing(t, 2), 153, 'sway')(t, k) +
      k.motion(158 + 121 * k.swing(t), 106 + 39 * k.swing(t, 2), 45, { tone: 'blue' })
  ),
  wrzucić: scene(
    'butter',
    item('washer', 308, 187, 269),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.61, 0.8, 0.99);
      return sock(k, 74 + 228 * u, 195 - 98 * Math.sin(u * Math.PI) + 33 * u, 0.69, 'red', 67 * u);
    },
    arrow(105, 219, 207, 235, 0, 'teal')
  ),
  wczesny: card(
    'dusk',
    (k, t) =>
      k.sun(350, 198 - 39 * k.swing(t), 45, t) +
      hills(k, '#75738d', '#48767d') +
      airliner(k, 279 + 31 * k.swing(t), 94, 0.67, -13) +
      k.clock(121, 186, 91, { tone: 'gold', hour: 5, minute: 12 })
  ),
  zapewne: scene(
    'lilac',
    pal('woman', 114, 221, 'think'),
    think('traffic', 309, 123, 200, [183, 158]),
    item('question', 422, 153, 67, 'sway'),
    item('phone', 329, 263, 112, 'rock')
  ),
  czwarty: card(
    'sky',
    (k, t) =>
      panel(k, 217, 179, 187, 302, 'teal') +
      repeat(
        4,
        (i) =>
          panel(k, 216, 75 + i * 69, 153, 56, i === 0 ? 'gold' : 'paper', 6) +
          k.write(4 - i, 217, 75 + i * 69, 35, 'navy')
      ) +
      k.arrow(409, 75, 325 + 11 * k.swing(t, 2), 76, { tone: 'red', width: 15 }) +
      tree(k, 69, 316, 0.51)
  ),
  sobota: card(
    'butter',
    (k, t) =>
      page(k, 156, 166, 1.08, 6, t, true) +
      item('pillow', 354, 245, 143, 'rock')(t, k) +
      k.zzz(322, 158, t, { size: 31, tone: 'plum' })
  ),
  kumpel: scene(
    'mint',
    pal('son', 106, 228, 'laugh'),
    pal('boy', 357, 213, 'wave'),
    item('pizza', 227, 236, 141, 'rock'),
    item('heart', 230, 85, 84, 'pulse')
  ),
  ściągnąć: scene(
    'peach',
    (t, k) =>
      k.table(179, 305, 314, 127) +
      k.at(
        165 + 86 * k.hold(t, 0.11, 0.44, 0.74, 0.98),
        170,
        k.path('M-141-11H147Q153 24 171 78L141 88L103 18H-141Z', 'coral') +
          k.line('M-126-4H134L152 47', '#fff4ba', 8)
      ),
    pal('cat', 399, 134, 'sit'),
    arrow(173, 98, 313, 117, -9, 'navy')
  ),
  wymiar: scene(
    'lilac',
    item('wardrobe', 215, 186, 224),
    arrow(98, 49, 331, 49, 0, 'teal', 9),
    arrow(360, 294, 360, 87, 0, 'coral', 9),
    city('ruler', 409, 185, 159, 'sway', 90)
  ),
  miejski: scene(
    'sky',
    item('city', 234, 140, 263),
    slide(64, 0, item('bike', 189, 239, 211, 'rock', 0, 'coral'))
  ),
  przysięgać: scene(
    'mint',
    neighbour('bear', 153, 307, 218, 'talk', () => ({
      paws: [
        [-41, -104],
        [110, -224],
      ],
    })),
    say('heart', 346, 85, 151, [215, 161]),
    item('cookie', 346, 252, 116, 'rock')
  ),
  wystawić: scene(
    'sky',
    item('house', 136, 179, 221),
    slide(127, 0, item('sofa', 210, 242, 186, 'sway')),
    arrow(243, 79, 372, 124, -9, 'teal')
  ),
  wiatr: card(
    'sky',
    (k, t) =>
      hills(k) +
      tree(k, 95, 286, 0.8, 19 + 12 * k.swing(t)) +
      repeat(5, (i) =>
        leaf(
          k,
          637 * ((t + i / 5) % 1) - 75,
          60 + i * 51,
          360 * t + i * 24,
          0.69,
          i % 2 ? 'orange' : 'gold'
        )
      ) +
      k.at(
        9 * k.swing(t),
        0,
        k.line(
          'M44 145Q209 171 359 116Q430 84 420 133Q413 161 384 148M108 195Q270 232 378 182M222 259h99',
          '#fff',
          9
        )
      ),
    0.46,
    4100,
    0
  ),
  zarzut: scene(
    'rose',
    neighbour('pup', 323, 305, 223, 'worry'),
    item('exclaim', 319, 57, 84, 'pulse'),
    point(213, 152, 79, 137, 'profesor'),
    item('cake', 153, 256, 134, 'sway')
  ),
  agencja: scene(
    'mint',
    city('clerk', 113, 181, 187),
    table(233),
    item('flats', 323, 127, 162),
    item('key', 231, 244, 127, 'rock'),
    city('document', 365, 271, 102, 'rest', 22)
  ),
  pięknie: scene(
    'sky',
    item('bed', 197, 203, 246),
    item('gift', 350, 241, 141, 'rock'),
    glint(66, 214, 21),
    glint(244, 119, 24),
    item('star', 349, 75, 115, 'pulse')
  ),
  lato: card(
    'sky',
    (k, t) =>
      k.sun(168, 113, 61, t) +
      water(k, t, 207, 'teal') +
      k.path('M0 249Q247 221 480 278V360H0Z', 'gold') +
      k.at(337, 181, trip.umbrella(k, t), { scale: 1.04, angle: 15 }) +
      item('glasses', 192, 278, 155, 'rock')(t, k)
  ),
  łazienka: scene(
    'mint',
    item('shower', 122, 135, 192),
    item('bath', 194, 224, 225),
    item('mirror', 363, 112, 117, 'rock'),
    item('sink', 374, 237, 147)
  ),
  ekipa: scene(
    'peach',
    city('worker', 105, 186, 206),
    neighbour('cat', 354, 295, 197, 'smile', (k) => ({
      coat: 'teal',
      hat: panel(k, 0, -58, 171, 34, 'gold'),
    })),
    item('hammer', 216, 213, 122, 'rock', -15),
    city('gear', 243, 85, 86)
  ),
  wątpliwość: scene(
    'butter',
    pal('grandpa', 105, 218, 'think'),
    item('soup', 321, 225, 199),
    think('question', 270, 88, 158, [166, 155])
  ),
  niewinny: scene(
    'mint',
    neighbour('pup', 225, 306, 237, 'wonder'),
    item('shoe', 335, 234, 143, 'rock', 13),
    (t, k) =>
      k.oval(226, 58, 66, 21, 'gold') + k.oval(226, 58, 53, 13, '#fff6ce') + sparkle(k, 279, 61, t)
  ),
  bzdura: scene(
    'lilac',
    item('openBook', 219, 239, 193),
    (t, k) =>
      k.speech(
        230,
        89,
        276,
        127,
        k.at(-60, 0, trip.plane(k), { scale: 0.45 }) + k.line('M-13-6H13M-13 6H13', 'navy', 5),
        { to: [235, 172], tone: 'sky' }
      ),
    item('shoe', 292, 91, 91, 'sway'),
    item('no', 399, 199, 112, 'pulse')
  ),

  płynąć: card(
    'sky',
    (k, t) =>
      cloud(k, 120 + 23 * k.swing(t), 69, 0.64) +
      hills(k) +
      water(k, t, 207, 'teal') +
      boat(k, 239 + 94 * k.swing(t), 226 + 8 * k.swing(t, 2), 1.26, 4 * k.swing(t, 3)) +
      k.motion(136 + 87 * k.swing(t), 243, 61),
    0.38,
    5100,
    0
  ),
  marzec: card(
    'sky',
    (k, t) =>
      page(k, 181, 168, 1.1, 3, t) +
      snowflake(k, 371, 108, 49, t) +
      daisy(k, 364, 228, 0.97, 'paper', 13 * k.swing(t)) +
      leaf(k, 322, 279, -19),
    0.41
  ),
  księżyc: card(
    'night',
    (k, t) =>
      k.moon(232, 166, 108) +
      cloud(k, 214 + 44 * k.swing(t), 273, 0.91, '#767db6') +
      k.star(371, 109, 29, 'gold') +
      k.sparkle(84, 162, 20 + 7 * k.swing(t, 2)),
    0.32,
    5200,
    0
  ),
  wyłącznie: scene(
    'mint',
    item('apple', 102, 188, 144),
    item('donut', 249, 187, 154),
    item('cake', 383, 189, 136),
    city('check', 97, 86, 82, 'show'),
    (t, k) => k.line('M191 231L297 119M327 229L437 125', 'red', 14 + 2 * k.swing(t, 2))
  ),
  doskonale: scene(
    'butter',
    city('scorecard', 222, 179, 224, 'sway', -5, '5'),
    ...[0, 1, 2].map((i) => item('star', 120 + i * 114, 78 - 17 * (i % 2), 77, 'bounce')),
    glint(319, 209, 18)
  ),
  stworzenie: card(
    'mint',
    (k, t) =>
      k.shadow(239, 291, 127) +
      k.at(
        241,
        183 + 8 * k.swing(t, 2),
        both(
          (s) =>
            k.line(k.d`M${39 * s}-72L${72 * s}-117`, 'pine', 10) +
            k.oval(72 * s, -117, 16, 16, 'gold')
        ) +
          k.oval(0, 0, 110, 93, 'teal') +
          both(
            (s) =>
              eye(k, 42 * s, -9, 25, k.beat(t, 0.23, 0.29), 2) +
              k.oval(64 * s, 26, 17, 9, 'pink') +
              k.oval(72 * s, 83, 37, 17, 'leaf')
          ) +
          k.line('M-29 31Q0 61 29 31', 'navy', 8) +
          k.path('M-20 41L-8 54L-4 43Z', 'paper'),
        { angle: 4 * k.swing(t) }
      ) +
      daisy(k, 93, 278, 0.52)
  ),
  owszem: scene(
    'sky',
    pal('man', 128, 215, 'talk'),
    say('yes', 315, 98, 173, [209, 166]),
    item('vacuum', 350, 248, 147, 'rock')
  ),
  książę: scene(
    'mint',
    pal('son', 218, 212, 'wave'),
    item('crown', 214, 90, 116, 'rock'),
    item('sword', 363, 201, 158, 'sway', 19),
    glint(165, 69)
  ),
  okoliczność: scene(
    'lilac',
    item('cake', 120, 197, 173),
    arrow(199, 195, 268, 202, 15, 'teal'),
    neighbour('bear', 362, 305, 197, 'think'),
    think('heart', 298, 81, 143, [315, 137])
  ),
  zimny: card(
    'sky',
    (k, t) =>
      k.shadow(235, 269, 157) +
      ice(k, 175, 182, 1.12, -6) +
      snowflake(k, 334, 137, 69, t, '#4786dd') +
      snowflake(k, 349, 240, 41, -t)
  ),
  zajść: card(
    'dusk',
    (k, t) => {
      const down = k.hold(t, 0.05, 0.54, 0.73, 0.96);
      return (
        k.sun(223, 105 + 157 * down, 66, t) +
        water(k, t, 217, '#825881') +
        k.oval(223, 253, 86, 11, '#ffb560', 1 - down * 0.55) +
        k.oval(223, 288, 43, 6, '#ffd680', 1 - down * 0.59) +
        k.arrow(365, 104, 365, 206, { tone: 'wine', width: 13 })
      );
    },
    0.36,
    5500,
    0
  ),
  prawny: scene(
    'mint',
    city('scroll', 157, 169, 216),
    city('scales', 329, 193, 195),
    city('gavel', 295, 273, 102, 'rock')
  ),
  przekroczyć: scene(
    'peach',
    item('door', 201, 161, 260),
    slide(153, 0, pal('boy', 132, 187, 'run')),
    arrow(284, 75, 407, 75, 0, 'teal'),
    (t, k) => k.line('M171 298H283', 'red', 9)
  ),
  kandydat: scene(
    'sky',
    pal('woman', 315, 233, 'wave'),
    city('resume', 133, 154, 181),
    city('ballot', 219, 243, 156, 'rock')
  ),
  stosunek: scene(
    'butter',
    item('today', 141, 152, 184),
    item('coffee', 336, 213, 196),
    item('heart', 307, 79, 86, 'pulse'),
    item('plus', 224, 187, 67, 'rock')
  ),
  dany: scene(
    'peach',
    item('today', 170, 162, 236),
    point(162, 185, -51, 112),
    item('mustard', 379, 113, 139, 'sway')
  ),
  boski: scene(
    'night',
    (t, k) => k.path('M171 0H316L441 313H29Z', '#ffe8a3', 0.48),
    item('shoe', 149, 213, 165, 'sway', 11, 'gold'),
    item('shoe', 292, 215, 173, 'rock', -15, 'gold'),
    (t, k) => k.oval(242, 88, 77, 27, 'gold') + k.oval(242, 88, 62, 16, '#fffada'),
    glint(124, 121, 22),
    glint(393, 176, 21, 0.11)
  ),
  chęć: scene(
    'sky',
    pal('girl', 122, 231, 'think'),
    think('shoe', 331, 99, 199, [207, 145]),
    item('heart', 338, 247, 118, 'pulse')
  ),
  plus: scene(
    'mint',
    city('briefcase', 139, 183, 187),
    item('plus', 254, 105, 82, 'pulse'),
    item('palm', 356, 198, 168, 'sway'),
    item('sun', 387, 72, 81, 'rock')
  ),
  'skontaktować się': scene(
    'lilac',
    pal('man', 93, 192, 'talk'),
    pal('woman', 381, 184, 'wave'),
    item('receiver', 230, 117, 166, 'sway'),
    item('sound', 286, 230, 88, 'pulse'),
    glint(172, 77)
  ),
};
