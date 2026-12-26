import {
  scene,
  item,
  pal,
  shade,
  glint,
  arrow,
  slide,
  fade,
  rays,
  say,
  think,
} from '../first/stage.mjs';
import { city, prop, flag, boat, waves } from './often.mjs';
import { box, repeat, relief, cat, shine, drop, coin } from './stage.mjs';
import { cake, plate, bun } from './kitchen.mjs';
import { shoe } from './wardrobe.mjs';
import { priceTag, basket } from './shopping.mjs';
import { bed, key, cushion, sofa } from './furniture.mjs';
import { comb } from './chores.mjs';
import { cottage, block } from './renting.mjs';
import { airliner } from '../world/transit.mjs';
import { backpack } from '../language/trail.mjs';
import { friend, portrait } from '../people/actors.mjs';
import { umbrella, lock } from '../people/objects.mjs';

function runClub(t, k) {
  return (
    k.line('M-25 291Q245 313 504 290', '#e5996c', 73) +
    k.line('M-25 291Q245 313 504 290', '#fff9d1', 6) +
    ['girl', 'man', 'boy']
      .map((name, i) => pal(name, 82 + i * 147, [181, 217, 178][i], 'run', 301)(t, k))
      .join('') +
    k.line('M60 58Q231 19 415 58', 'navy', 6) +
    repeat(8, (i) =>
      k.at(
        86 + i * 43,
        53 - 17 * Math.sin((i / 7) * Math.PI),
        k.path('M-15 0H15L1 32Z', i % 2 ? 'coral' : 'gold'),
        { angle: 6 * k.swing(t, 2, i / 7) }
      )
    )
  );
}

function bottle(t, k) {
  return (
    k.at(
      156,
      183,
      relief(k, 'M-27-141H27V-64Q69-31 69 14V118Q0 135-69 118V15Q-69-30-27-63Z', 'pine', 8) +
        box(k, 0, -132, 63, 38, 'wine') +
        box(k, 0, 45, 138, 84, 'cream', 4) +
        k.line('M-47-10Q-47-30-32-37', '#b5deab', 7) +
        repeat(6, (i) =>
          k.oval([-21, 0, 21, -10, 11, 0][i], [28, 28, 28, 48, 48, 68][i], 12, 12, 'plum')
        )
    ) +
    k.at(
      332,
      206,
      k.line('M0 10V87', 'steel', 15) +
        k.oval(0, 89, 56, 11, 'steel') +
        k.path('M-71-79H71V-20Q69 43 0 42Q-74 41-71-25Z', '#fffbe9') +
        k.path('M-58-42H58Q62 25 0 29Q-57 26-58-42Z', 'wine') +
        k.oval(0, -43, 58, 14, 'red') +
        k.line('M-49-33Q-51-10-37-4', '#fff7db', 6, 0.82),
      { angle: 6 * k.swing(t) }
    )
  );
}

function cash(t, k) {
  return (
    k.at(
      230,
      176,
      relief(k, k.pill(0, 0, 366, 187, 13), 'leaf', 10) +
        k.line(k.pill(0, 0, 333, 151, 9), '#bcf0a0', 6) +
        k.oval(0, 0, 81, 73, '#D6F4A8') +
        k.line('M27-31C-22-68-47-7-3-3C55 0 23 62-34 32M0-57V57', '#20634c', 12) +
        k.write('1', -121, 0, 50, 'cream') +
        k.write('1', 121, 0, 50, 'cream'),
      { angle: -11 + 4 * k.swing(t) }
    ) + k.sparkle(375, 91, 14 * k.beat(t, 0.14, 0.66))
  );
}

function ship(t, k) {
  return (
    k.cloud(90, 91, 129) +
    k.sun(376, 67, 32, t) +
    waves(215, 'teal')(t, k) +
    boat(k, 239 + 21 * k.swing(t), 201 + 5 * k.swing(t, 2), 1, -3 + 3 * k.swing(t, 2)) +
    k.line('M42 271q25 12 63 0M174 274q54 9 104 0M351 271h72', '#d1fff4', 7)
  );
}

function roots(t, k) {
  const antique = (x, y, s) =>
    k.at(
      x,
      y,
      relief(k, k.pill(0, 0, 142, 235, 32), 'wood', 8) +
        box(k, 0, 45, 65, 112, 'wine', 17) +
        k.at(0, 0, k.line('M0 0v67', 'gold', 8) + k.oval(0, 70, 20, 20, 'gold'), {
          angle: 11 * k.swing(t, 2),
        }) +
        k.clock(0, -47, 59, { tone: 'gold', hour: 4 - t, minute: 60 * t }),
      { scale: s }
    );
  return (
    k.table(237, 342, 409, 61) +
    k.at(
      151,
      187,
      relief(k, k.pill(0, 0, 202, 195, 9), 'cream', 7) +
        box(k, 0, -12, 182, 155, '#e1ac6d', 3) +
        antique(-47, -15, 0.54) +
        friend(k, t, 'bear', 39, 61, 124, { coat: 'wood', accessory: 'moustache', look: [-2, 0] }) +
        box(k, 0, -12, 182, 155, '#87482a', 1, 0.18) +
        k.line('M-34 75h68', '#bf8d5c', 6),
      { angle: -5 }
    ) +
    antique(350, 158, 1.02) +
    k.arrow(180, 72, 280, 60, { tone: 'teal', width: 8, bend: 27, grow: 0.91 + 0.07 * k.swing(t) })
  );
}

function half(t, k) {
  const pulse = 4 * k.swing(t);
  return (
    k.oval(240, 172, 140, 140, '#d9b685') +
    k.oval(240, 166, 137, 137, 'paper') +
    k.at(5 + pulse, 0, k.path('M240 37A129 129 0 0 1 240 295Z', 'teal')) +
    repeat(12, (i) => k.at(240, 166, k.line('M0-116V-102', 'navy', 6), { angle: i * 30 })) +
    k.line('M240 65V266', 'navy', 11) +
    k.oval(240, 166, 14, 14, 'gold') +
    k.arrow(425, 91, 340, 154, { tone: 'red', width: 10 })
  );
}

export const pictures = {
  przekazać: scene('peach', (t, k) => {
    const give = k.hold(t, 0.08, 0.64, 0.75, 0.98);
    const x = 208 + 63 * give;
    const y = 243 - 23 * k.beat(t, 0.09, 0.66);
    return (
      friend(k, t, 'fox', 110, 308, 243, {
        look: [3, 3],
        head: -4,
        paws: [
          [-68, -75],
          [(x - 157) / 0.81, (y - 297) / 0.81],
        ],
      }) +
      friend(k, t, 'bear', 366, 308, 243, {
        look: [-3, 3],
        head: 5,
        phase: 0.22,
        paws: [
          [(x - 319) / 0.81, (y - 297) / 0.81],
          [67, -72],
        ],
      }) +
      item('parcel', x, y, 125, 'rest', 3 * k.swing(t))(t, k) +
      k.oval(x - 48, y + 11, 15, 14, 'coral') +
      k.oval(x + 48, y + 11, 15, 14, 'wood') +
      k.arrow(164, 74, 311, 74, { tone: 'teal', width: 10, bend: 43, grow: 0.79 + 0.21 * give })
    );
  }),
  ciężko: scene('mint', (t, k) => {
    const lift = k.beat(t, 0.15, 0.69);
    return (
      friend(k, t, 'fox', 238, 314, 285, {
        look: [1, 3],
        mood: 'pain',
        lean: 3 * k.swing(t, 2),
        head: -6,
        paws: [
          [-78, -69 - 8 * lift],
          [78, -69 - 8 * lift],
        ],
        hold: item('parcel', 0, -69 - 8 * lift, 177, 'rest', 2 * k.swing(t, 3))(t, k),
      }) +
      drop(k, 356, 88 + 72 * t, 0.87 * k.beat(t, 0, 1), 'blue') +
      k.line('M79 222l-11 19M89 241l-8 14M382 222l13 17M373 243l8 13', 'coral', 6)
    );
  }),
  potrzebny: scene('sky', city('locker', 336, 183, 236), (t, k) => {
    const scan = k.hold(t, 0.1, 0.44, 0.67, 0.96);
    return (
      k.at(
        110 + 24 * scan,
        185,
        relief(k, k.pill(0, 0, 111, 203, 21), 'navy', 6) +
          box(k, 0, 0, 98, 186, 'paper', 18) +
          box(k, 0, -78, 40, 9, 'navy', 4) +
          repeat(13, (i) => box(k, -36 + i * 6, 7, i % 3 ? 3 : 5, 49, 'navy', 1)) +
          box(k, 0, 4 + 31 * k.swing(t), 84, 6, 'coral', 3) +
          k.check(0, -45, 15, 'leaf', scan) +
          k.line('M-20 78H20', 'navy', 5),
        { angle: -8 + 6 * scan }
      ) +
      k.arrow(174, 151, 257, 148, { tone: 'teal', bend: 26, width: 8, grow: 0.85 + 0.15 * scan })
    );
  }),
  pochodzić: scene('lilac', roots),
  cena: scene(
    'mint',
    item('ticket', 176, 203, 255, 'sway', -9),
    (t, k) => priceTag(k, 344, 176, 1.05, 'coral', 9 + 6 * k.swing(t), '29'),
    item('coins', 115, 278, 142, 'bounce')
  ),
  styl: scene(
    'butter',
    pal('father', 220, 260, 'beam'),
    (t, k) =>
      k.at(
        221,
        220,
        k.path('M-49-19L0-4L49-19V20L3 4L-49 20Z', 'coral') + k.oval(0, 0, 12, 12, 'red'),
        { angle: 7 * k.swing(t, 2) }
      ),
    item('glasses', 235, 145, 129, 'sway'),
    glint(319, 107, 25)
  ),
  włosy: scene(
    'sky',
    pal('woman', 207, 314, 'beam', 339),
    (t, k) => comb(k, 347, 118 + 18 * k.swing(t), 0.61, 64, 'teal'),
    arrow(72, 59, 133, 98, 9, 'coral', 9)
  ),
  kochanie: scene(
    'rose',
    pal('husband', 149, 207, 'talk'),
    pal('mother', 337, 225, 'smile'),
    say('heart', 234, 79, 158, [181, 152]),
    glint(119, 168, 12)
  ),
  uczucie: scene('rose', (t, k) => {
    const pulse = k.beat(t, 0.14, 0.56);
    return (
      friend(k, t, 'bunny', 237, 325, 260, {
        mood: 'joy',
        coat: 'teal',
        lift: 6 * pulse,
        paws: [
          [-47, -68],
          [47, -68],
        ],
        hold: k.heart(0, -79, 45 + 5 * pulse, 'red'),
      }) +
      k.heart(105, 119, 21 + 6 * pulse, 'coral') +
      k.heart(372, 174 - 22 * pulse, 25, 'pink') +
      k.sparkle(373, 78, 15 * k.beat(t, 0.31, 0.84))
    );
  }),
  centrum: scene(
    'sky',
    item('city', 233, 199, 341),
    item('pin', 236, 93, 133, 'bounce'),
    item('tram', 108, 265, 151, 'sway')
  ),
  karta: scene(
    'peach',
    city('terminal', 348, 196, 184),
    slide(62, -15, city('card', 117, 177, 226, 'sway', -7)),
    glint(321, 148, 19)
  ),
  samolot: scene(
    'sky',
    (t, k) =>
      k.cloud(96, 122, 92) +
      k.cloud(375, 237, 146) +
      airliner(k, 231 + 38 * k.swing(t), 178 - 16 * k.swing(t), 0.94, -8 + 3 * k.swing(t)),
    glint(102, 136)
  ),
  pewność: scene('mint', (t, k) => {
    const check = k.hold(t, 0.17, 0.43, 0.75, 0.96);
    return (
      k.door(145, 311, 246, { tone: 'coral', open: 0.41 * (1 - check) }) +
      lock(k, 210, 215, 73, 1 - check) +
      friend(k, t, 'bear', 343, 309, 207, {
        look: [-3, 1],
        head: 4,
        mood: check > 0.85 ? 'joy' : 'think',
        paws: [
          [-111, -116],
          [68, -66],
        ],
      }) +
      k.check(320, 69, 34, 'leaf', check)
    );
  }),
  klub: scene('sky', runClub),
  trudno: scene(
    'rose',
    pal('woman', 119, 221, 'ask'),
    think('cake', 301, 94, 189, [174, 174]),
    item('no', 360, 138, 74, 'rock'),
    (t, k) => plate(k, 316, 279, 122, 'blue') + bun(k, 340, 239, 0.62, 5 * k.swing(t))
  ),
  specjalny: scene(
    'peach',
    item('dumplings', 232, 261, 218),
    rays(229, 105, 73),
    (t, k) =>
      k.at(
        230,
        109,
        k.line('M-169 0H166', 'wood', 29) +
          relief(k, k.pill(0, 0, 231, 71, 26), 'gold', 7) +
          k.line('M-88-18H54', '#fff4ba', 8),
        { angle: -9 + 3 * k.swing(t) }
      ),
    glint(341, 93)
  ),
  zdrowie: scene(
    'mint',
    item('heart', 214, 165, 252, 'pulse'),
    (t, k) => k.line('M96 167H170L189 132L218 210L239 168H316', '#fffdf7', 9),
    city('medical', 350, 267, 140, 'sway')
  ),
  uznać: scene('sky', (t, k) => {
    const press = k.beat(t, 0.045, 0.48);
    const y = 163 - 105 * (1 - press);
    return (
      city('document', 164, 172, 226, 'rest', -7)(t, k) +
      k.at(195, 206, k.check(0, 0, 26, 'leaf'), { opacity: k.hold(t, 0.24, 0.29, 0.79, 0.97) }) +
      city('stamp', 198, y, 135, 'rest', 2)(t, k) +
      k.hand(206, y - 27, 80, { pose: 'grab', angle: -139, whose: 'rudek' }) +
      city('cash', 360, 238, 154, 'rest', 9)(t, k)
    );
  }),
  kontrola: scene('butter', (t, k) => {
    const x = 241 + 46 * k.hold(t, 0.06, 0.51, 0.7, 1);
    return (
      friend(k, t, 'pup', 101, 292, 218, {
        look: [3, 3],
        coat: 'blue',
        accessory: 'glasses',
        hat:
          k.path('M-70-53Q-66-129 66-90L75-54Z', 'navy') +
          box(k, 0, -58, 159, 22, 'navy') +
          k.star(0, -79, 19, 'gold'),
        paws: [
          [-65, -61],
          [(x - 189) / 0.727, -51],
        ],
      }) +
      k.ticket(315, 201, 220, { angle: -9 }) +
      k.at(
        x,
        175,
        k.oval(0, 0, 47, 45, '#b4efff', 0.46) +
          k.line(k.disc(0, 0, 50), 'navy', 12) +
          k.line('M-34 36L-100 87', 'navy', 21) +
          k.line('M-28-19L-11-34M-17-12L0-27', '#ffffff', 6)
      ) +
      k.oval(x - 88, 255, 16, 15, 'cream')
    );
  }),
  jakoś: scene('mint', (t, k) => {
    const u = k.hold(t, 0.11, 0.62, 0.77, 1);
    const hop = 26 * k.beat(t, 0.12, 0.63);
    return (
      k.path('M115 204Q156 268 53 360H425Q318 260 360 204Z', 'sky') +
      k.line('M137 280h39M258 320h72M264 215h32', '#caf8fa', 6) +
      [123, 223, 322]
        .map(
          (x, i) =>
            k.oval(x, 280 - 16 * i, 44, 19, '#688193') + k.oval(x, 274 - 16 * i, 43, 17, 'steel')
        )
        .join('') +
      friend(k, t, 'pup', 123 + 100 * u, 272 - 16 * u, 196, {
        lift: hop,
        lean: 6 * k.swing(t, 2),
        head: 5,
        mood: 'worry',
        look: [4, 3],
        paws: [
          [-105, -142],
          [105, -132],
        ],
      }) +
      item('question', 338, 100, 92, 'pulse')(t, k) +
      k.line('M37 283L17 234M35 282L55 220M421 289L404 261M422 289L449 237', 'pine', 9)
    );
  }),
  ciąg: scene(
    'lilac',
    item('clock', 240, 112, 183),
    ...[-1, 0, 1].map((s, i) =>
      fade(
        i * 0.09,
        0.15 + i * 0.09,
        0.76,
        1,
        item('receiver', 239 + s * 134, 261, 126, 'sway', 0, ['blue', 'teal', 'coral'][i])
      )
    )
  ),
  wino: scene('lilac', shade(234, 307, 180), bottle, glint(291, 150)),
  piosenka: scene('sky', (t, k) => {
    const swing = 5 * k.swing(t, 2);
    return (
      friend(k, t, 'cat', 206, 315, 285, {
        mood: 'talk',
        head: swing,
        coat: 'plum',
        paws: [
          [-102, -104 - swing],
          [78, -79],
        ],
        hold: item('mic', 79, -109, 102, 'rest', -18)(t, k),
      }) +
      k.note(365, 104 + swing, 36, 'navy', true) +
      k.note(70, 102 - swing, 27, 'blue') +
      k.note(378, 196 - 26 * k.beat(t, 0.03, 0.62), 20, 'coral')
    );
  }),
  doktor: scene(
    'mint',
    city('doctor', 211, 184, 258, 'sway'),
    city('medical', 352, 253, 132),
    city('capsule', 352, 103, 116, 'float', 22)
  ),
  bliski: scene(
    'peach',
    pal('woman', 170, 235, 'wave'),
    pal('man', 320, 222, 'beam'),
    item('heart', 245, 78, 87, 'pulse'),
    item('phone', 140, 259, 101, 'rock', -12)
  ),
  umieć: scene('mint', (t, k) => {
    const snip = 8 * k.swing(t, 4);
    return (
      friend(k, t, 'bear', 116, 309, 220, {
        look: [4, -2],
        accessory: 'glasses',
        paws: [
          [-65, -81],
          [137, -148],
        ],
      }) +
      box(k, 328, 286, 186, 81, 'plum', 34) +
      cat(k, t, 330, 204, 0.85, { mood: 'joy' }) +
      k.path(
        'M263 160Q244 122 292 122Q314 79 354 112Q402 91 402 146Q398 178 347 166Q323 154 296 167Z',
        '#783c2b'
      ) +
      k.line('M269 146Q276 129 295 135Q334 95 352 132Q382 129 388 138', '#b7774d', 7) +
      comb(k, 375, 105 + 5 * k.swing(t), 0.38, 34, 'blue') +
      item('scissors', 236, 151, 123, 'rest', 15 + snip)(t, k) +
      k.sparkle(408, 64, 16 * k.beat(t, 0.21, 0.66))
    );
  }),
  pół: scene('sky', half),
  mocno: scene(
    'peach',
    (t, k) =>
      plate(k, 225, 246, 170, 'teal') +
      cake(k, 224, 167, 1.06, 2 * k.shake(t, 0.12, 0.6)) +
      k.hand(124, 231, 111, { whose: 'rudek', pose: 'grab', angle: 58 }) +
      k.hand(342, 240, 122, { whose: 'szarlotka', pose: 'grab', angle: -56 })
  ),
  interes: scene(
    'sky',
    item('shop', 213, 171, 279),
    item('bike', 160, 232, 216, 'rock'),
    city('stack', 369, 246, 152, 'bounce'),
    glint(348, 156)
  ),
  miło: scene(
    'butter',
    pal('woman', 122, 217, 'wave'),
    pal('chief', 348, 220, 'beam'),
    say('flower', 240, 86, 159, [166, 153]),
    glint(284, 55)
  ),
  rola: scene(
    'lilac',
    (t, k) => box(k, 236, 322, 511, 36, 'wood'),
    pal('son', 233, 203, 'beam'),
    item('tree', 228, 126, 180, 'sway'),
    (t, k) => k.path('M0 0H107Q87 211 0 306ZM480 0H370Q398 222 480 306Z', 'wine')
  ),
  ukryć: scene(
    'mint',
    pal('girl', 154, 210, 'wow', 301),
    slide(119, 0, item('cake', 116, 236, 132, 'sway')),
    item('wardrobe', 320, 173, 292),
    item('question', 60, 90, 77, 'float')
  ),
  pracownik: scene(
    'sky',
    city('worker', 139, 189, 252, 'rock'),
    city('printer', 334, 202, 183),
    item('badge', 238, 266, 96, 'sway', 14)
  ),
  chory: scene('peach', (t, k) => {
    const breath = 4 * k.swing(t, 2);
    return (
      cushion(k, 218, 170, 1.25, 4, 'paper') +
      cat(k, t, 221, 157 + breath, 1.12, { mood: 'worried', angle: -3 }) +
      k.at(
        266,
        183 + breath,
        k.line('M-29 0H107', 'navy', 25) +
          k.line('M-29 0H107', 'paper', 20) +
          k.line('M-20 1H62', 'red', 6) +
          k.oval(-20, 1, 6, 6, 'red') +
          k.line('M39-9V-3M55-9V-3M73-9V-3M91-9V-3', 'navy', 3),
        { angle: 9 + 2 * k.swing(t) }
      ) +
      k.at(
        0,
        breath,
        relief(k, 'M50 219Q117 192 208 233Q300 193 382 225L411 297Q265 349 47 305Z', 'plum', 8) +
          k.line('M71 248Q230 313 389 254M68 269Q220 331 390 278', '#ffc6d9', 8) +
          k.oval(125, 215, 23, 17, 'orange') +
          k.oval(303, 218, 23, 17, 'orange')
      ) +
      drop(k, 97, 96 + 58 * t, 0.82 * k.beat(t, 0, 1), 'blue')
    );
  }),
  dolar: scene('butter', shade(213, 300, 188), cash),
  klient: scene('lilac', (t, k) => {
    const lift = k.beat(t, 0.09, 0.66);
    return (
      friend(k, t, 'fox', 126, 315, 252, {
        look: [3, 2],
        coat: 'plum',
        mood: 'talk',
        paws: [
          [-54, -78],
          [60, -83 - 7 * lift],
        ],
        hold: basket(k, 2, -42 - 8 * lift, 0.5, 'teal', shoe(k, 16, -85, 0.68, 'gold'), 0.67),
      }) +
      friend(k, t, 'bunny', 342, 274, 206, {
        look: [-3, 1],
        paws: [
          [-93, -94],
          [57, -69],
        ],
        coat: 'teal',
      }) +
      relief(k, k.pill(350, 262, 202, 105, 14), 'wood', 6) +
      box(k, 350, 207, 222, 21, 'cream') +
      box(k, 415, 185, 69, 32, 'navy') +
      box(k, 414, 164, 45, 17, 'steel') +
      k.line('M394 182H417M394 190H435', 'steel', 4) +
      k.oval(299, 203, 17, 13, 'paper') +
      k.oval(359, 261, 27, 25, 'gold') +
      coin(k, 359, 261, 24)
    );
  }),
  proces: scene(
    'mint',
    (t, k) =>
      repeat(3, (i) =>
        k.at(
          92 + 144 * i,
          193,
          k.shadow(0, 77, 69) +
            relief(k, k.pill(0, 0, 101, 142, 24), 'paper', 5) +
            box(k, 0, -64, 108, 27, 'blue') +
            k.line('M-41-70H29', '#bddcff', 5) +
            box(k, 0, 46 - 17 * i, 90, 33 + 33 * i, '#cf964f', 10) +
            repeat(8, (j) => {
              const f = k.after(t, j / 8);
              return k.oval(
                -26 + ((j * 17) % 54),
                53 - (20 + 33 * i) * f,
                4,
                4,
                '#ffecb7',
                k.hold(f, 0, 0.18, 0.8, 1)
              );
            }) +
            k.line('M-35-32V29', '#ffffff', 5, 0.65)
        )
      ),
    arrow(139, 83, 336, 83, 24, 'teal', 10)
  ),
  kontakt: scene(
    'sky',
    item('receiver', 115, 185, 180, 'rock'),
    item('receiver', 360, 185, 170, 'rock', 0, 'blue'),
    item('sound', 239, 165, 108, 'pulse'),
    item('heart', 234, 270, 83, 'float')
  ),
  nauka: scene(
    'lilac',
    item('openBook', 225, 229, 273),
    city('atom', 217, 106, 144, 'spin'),
    city('pencil', 368, 206, 113, 'sway', 24)
  ),
  leżeć: scene(
    'peach',
    item('closedFridge', 220, 217, 228),
    (t, k) =>
      k.at(180, 92, key(k, 0, 0, 0.62, 0), { sy: 0.66 }) +
      k.sparkle(153, 80, 15 * k.beat(t, 0.13, 0.61)),
    arrow(360, 56, 279, 86, 4)
  ),
  zupełnie: scene(
    'mint',
    pal('father', 108, 223, 'think'),
    think('question', 319, 111, 203, [175, 172]),
    prop('cheese', 332, 258, 139, 'float')
  ),
  ładny: scene(
    'rose',
    item('bouquet', 216, 134, 208, 'sway'),
    (t, k) =>
      k.line('M191 108l19 66M233 119l-17 63', 'leaf', 7) +
      relief(
        k,
        'M147 162H287Q246 204 281 243Q311 321 210 307Q114 321 148 246Q186 200 147 162Z',
        'teal',
        5
      ) +
      shine(k, 174, 251),
    rays(354, 98, 54),
    item('heart', 362, 101, 84, 'pulse')
  ),
  święty: scene(
    'night',
    pal('grandpa', 237, 224, 'sleep'),
    (t, k) =>
      k.oval(242, 70, 94, 30, 'glow') +
      k.line('M164 70C163 43 322 43 322 70S164 97 164 70Z', 'gold', 8),
    glint(303, 55),
    glint(131, 171, 12, 0.3)
  ),
  spotkać: scene(
    'peach',
    item('shop', 241, 136, 224),
    slide(52, 0, pal('man', 83, 175, 'wave')),
    slide(-55, 0, pal('chief', 397, 181, 'wave')),
    item('exclaim', 221, 117, 73, 'show')
  ),
  zamierzać: scene(
    'dusk',
    pal('mother', 111, 217, 'think'),
    think('bed', 311, 105, 221, [180, 159]),
    item('alarm', 353, 269, 133, 'rock')
  ),
  but: scene(
    'sky',
    shade(240, 264, 181),
    (t, k) => shoe(k, 231, 182, 1.46, 'coral', -11 + 4 * k.swing(t)),
    glint(349, 156, 25)
  ),
  kazać: scene(
    'mint',
    pal('mother', 110, 221, 'point'),
    say('cap', 241, 78, 160, [165, 140]),
    pal('son', 376, 167, 'sad')
  ),
  dół: scene('sky', (t, k) => {
    const down = k.hold(t, 0.13, 0.53, 0.76, 0.98);
    return (
      block(k, 200, 310, 0.93, 'teal', true, t) +
      k.arrow(367, 76, 367, 237 + 51 * down, { tone: 'coral', width: 15 }) +
      k.line('M327 303H416', 'navy', 9) +
      k.line('M96 308H302', 'coral', 10, 0.5 + 0.5 * down)
    );
  }),
  linia: scene(
    'sky',
    (t, k) =>
      k.line('M51 249H431', 'teal', 13) +
      repeat(
        4,
        (i) => k.oval(60 + i * 119, 249, 16, 16, 'navy') + k.oval(60 + i * 119, 249, 9, 9, 'paper')
      ),
    slide(197, 0, item('tram', 126, 169, 221)),
    item('pin', 394, 110, 88, 'bounce')
  ),
  serio: scene(
    'rose',
    pal('woman', 112, 222, 'wow'),
    say('question', 243, 82, 163, [171, 153]),
    (t, k) => cake(k, 350, 240, 0.74, 4 * k.swing(t, 2))
  ),
  fajny: scene('mint', (t, k) => {
    const turn = k.swing(t, 3);
    return (
      sofa(
        k,
        237,
        326,
        1.01,
        'teal',
        friend(k, t, 'pup', 0, -39, 230, {
          mood: 'laugh',
          coat: 'coral',
          head: 6 * turn,
          paws: [
            [-74, -82 - 5 * turn],
            [74, -82 + 5 * turn],
          ],
          hold: item('controller', 0, -80, 175, 'rest', 5 * turn)(t, k),
        })
      ) +
      k.star(389, 72 + 8 * turn, 31, 'gold') +
      k.sparkle(91, 74, 16 * k.beat(t, 0.2, 0.77))
    );
  }),
  nagroda: scene(
    'butter',
    shade(227, 304, 139),
    item('trophy', 212, 163, 264, 'bounce'),
    item('medal', 346, 222, 144, 'sway', 12),
    glint(125, 99, 19)
  ),
  łóżko: scene(
    'lilac',
    (t, k) => bed(k, 241, 308, 1.06, 1, 'teal'),
    item('alarm', 358, 80, 125, 'rock'),
    (t, k) => k.zzz(136, 106, t, { size: 19, side: -1 })
  ),
  żołnierz: scene('sky', (t, k) => {
    const march = 4 * k.swing(t, 2);
    return (
      cottage(k, 359, 286, 0.48, 'coral') +
      backpack(k, 98, 220 + march, 0.81, -12, 'pine') +
      friend(k, t, 'bear', 177, 311, 269, {
        coat: 'pine',
        head: 4,
        lean: 2 * k.swing(t, 2),
        foot: march,
        paws: [
          [-59, -103],
          [86, -151],
        ],
        look: [3, 0],
        chest:
          k.line('M-35-127L41-38', '#8da56a', 15) +
          box(k, -27, -73, 25, 24, '#758c48', 3) +
          k.oval(-29, -78, 3, 3, 'gold'),
        hat:
          k.path('M-85-39Q-85-111-6-111Q77-113 83-39Z', 'pine') +
          k.path('M-61-65Q-41-98-18-80L-5-67L-33-52ZM23-85Q40-99 61-72L51-58L30-63Z', '#98b06b') +
          box(k, 0, -43, 180, 17, 'pine') +
          k.star(6, -68, 17, 'gold'),
      })
    );
  }),
  amerykański: scene(
    'peach',
    flag('us', 207, 134, 279, -6),
    item('pancake', 308, 251, 217, 'sway')
  ),
  bank: scene('sky', shade(159, 286, 121), city('bank', 162, 177, 213), (t, k) => {
    const open = k.hold(t, 0.07, 0.48, 0.73, 0.99);
    return (
      k.shadow(284, 303, 171) +
      relief(k, k.pill(310, 218, 193, 166, 19), 'navy', 8) +
      box(k, 310, 216, 169, 139, 'steel', 16) +
      box(k, 310, 216, 144, 116, '#464565') +
      repeat(6, (i) => k.at(273, 260 - 11 * i, coin(k, 0, 0, 33), { sy: 0.36 })) +
      repeat(3, (i) => k.at(329, 259 - 11 * i, coin(k, 0, 0, 29), { sy: 0.36 })) +
      k.at(
        392,
        217,
        relief(k, k.pill(-81, 0, 164, 136, 9), 'blue', 7) +
          k.line(k.disc(-91, 0, 39), 'steel', 12) +
          k.at(-91, 0, k.line('M-34 0H34M0-34V34', 'steel', 11), { angle: 88 * open }) +
          k.oval(-91, 0, 15, 15, 'navy'),
        { sx: 1 - 1.42 * open, sy: 1 + 0.09 * open }
      ) +
      k.sparkle(282, 170, 17 * k.beat(t, 0.34, 0.76))
    );
  }),
  sen: scene('night', (t, k) => {
    const y = 5 * k.swing(t);
    return (
      k.moon(74, 61, 28) +
      k.sparkle(155, 40, 8 + 3 * k.swing(t, 2), 'paper') +
      k.shadow(223, 304, 199) +
      cushion(k, 150, 217, 1.03, -7, 'paper') +
      k.at(168, 185 + y, portrait(k, t, 'pup', { mood: 'sleep' }), { angle: -13, scale: 0.84 }) +
      k.at(
        0,
        y,
        relief(k, 'M77 253Q151 229 246 196Q387 160 432 281Q293 337 84 310Z', 'blue', 7) +
          k.line('M88 265Q200 241 264 209M94 284Q212 264 271 229', '#9be6fc', 7) +
          k.oval(170, 228, 22, 17, 'cream')
      ) +
      k.thought(
        341,
        91,
        197,
        122,
        k.at(
          0,
          y,
          k.path('M-64 19L23 9L63 21L-20 37Z', 'coral') +
            k.line('M-45 19L-16 29L34 21', 'gold', 5) +
            friend(k, t, 'pup', -2, 21, 64, {
              mood: 'joy',
              paws: [
                [-102, -145],
                [92, -150],
              ],
            })
        ),
        { to: [230, 154] }
      )
    );
  }),
  bezpieczny: scene(
    'mint',
    city('shield', 225, 174, 275),
    prop('chocolate', 221, 165, 114, 'pulse'),
    item('lock', 341, 253, 129, 'sway')
  ),
  ciężki: scene(
    'butter',
    (t, k) => backpack(k, 226, 194 + 5 * k.swing(t, 3), 1.81, -6, 'coral'),
    prop('rock', 167, 102, 84, 'rock'),
    prop('rock', 237, 96, 79, 'rock'),
    arrow(386, 108, 386, 261, 0, 'red', 12)
  ),
  statek: scene('sky', ship),
  ludzki: scene('sky', (t, k) => {
    const lean = k.hold(t, 0.12, 0.51, 0.79, 1);
    const x = 208 + 49 * lean;
    return (
      repeat(16, (i) => {
        const fall = k.after(t, i / 16);
        const px = 25 + ((i * 83) % 459) - 30 * fall;
        const outside = k.ramp(Math.abs(px - x), 103, 134);
        return k.at(px, 23 + 254 * fall, k.line('M0 0l-6 14', 'blue', 5), {
          opacity: 0.61 * k.beat(fall, 0, 1) * outside,
        });
      }) +
      k.oval(304, 309, 151, 22, '#76bfe1') +
      k.line('M294 315h38M197 309h41M382 309h52', '#d4f7fa', 5) +
      umbrella(k, x, 143, 249, 'coral', -4) +
      friend(k, t, 'bear', 145, 309, 193, {
        coat: 'teal',
        look: [4, 3],
        head: 5,
        paws: [
          [-55, -68],
          [(x - 141) / 0.644, -175],
        ],
      }) +
      friend(k, t, 'cat', 335, 309, 139, {
        mood: lean > 0.63 ? 'joy' : 'sad',
        coat: 'gold',
        look: [-2, -4],
        head: -8,
      }) +
      k.heart(404, 147, 18 * lean, 'red')
    );
  }),
};
