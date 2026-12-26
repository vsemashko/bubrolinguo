import { person } from './cast.mjs';
import { counter, nap, offer, nail } from './actions.mjs';
import {
  scene,
  together,
  slide,
  fade,
  shade,
  item,
  pal,
  cast,
  say,
  think,
  tell,
  dream,
  point,
  glint,
  rays,
  arrow,
  choose,
  raw,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, cream, box } from './brush.mjs';

export const pictures = {
  // The early bird sees itself in the mirror.
  być: scene(
    'sky',
    item('sun', 69, 66, 85),
    item('bird', 130, 237, 204, 'sway', 0, 'gold'),
    shade(327, 314, 117),
    item('mirror', 330, 171, 287, 'rest', 5),
    item('bird', 338, 191, 148, 'flip', 3, 'gold')
  ),
  nie: scene('lilac', pal('boy', 212, 275, 'no'), say('no', 375, 104, 161, [292, 156])),
  to: scene(
    'mint',
    shade(234, 293, 211),
    item('coffee', 115, 215, 155, 'rest', -7),
    item('mug', 241, 207, 187, 'rock'),
    item('tea', 366, 227, 140),
    point(245, 118, 166, 101)
  ),
  w: scene(
    'peach',
    shade(206, 315, 164),
    item('fridge', 207, 174, 297),
    item('phone', 258, 164, 62, 'rest', 10),
    item('apple', 165, 241, 61),
    slide(-155, 0, item('key', 337, 162, 94, 'pulse', 19), 0.05, 0.36),
    arrow(431, 91, 309, 151, 24)
  ),
  się: scene('butter', item('shut', 113, 177, 273), item('no', 108, 148, 65, 'pulse'), (t, k) =>
    k.window(335, 184, 147, 162, {
      open: 0.91,
      inside: k.actor('profesor', 'rest', t, {
        x: 5,
        y: 162 - 61 * k.hold(t, 0.11, 0.4, 0.7, 0.94),
        height: 158,
        shadow: 0,
      }),
    })
  ),
  i: scene(
    'sky',
    shade(229, 264, 218),
    item('cutlet', 101, 195, 172),
    item('fries', 240, 184, 163, 'sway'),
    item('plus', 330, 168, 62, 'pulse'),
    item('mustard', 405, 197, 143, 'bounce')
  ),
  z: scene(
    'lilac',
    shade(238, 297, 190),
    item('tea', 179, 190, 258),
    item('honey', 349, 223, 171, 'rock'),
    (t, k) =>
      k.at(
        242,
        100,
        k.line('M-50 37L105-40', 'wood', 12) +
          k.oval(-42, 34, 27, 13, 'orange') +
          k.line(k.d`M-48 38v${17 + 21 * k.beat(t, 0.12, 0.65)}`, 'gold', 6),
        { angle: 7 * k.swing(t) }
      )
  ),
  na: scene(
    'butter',
    shade(237, 302, 190),
    item('keyboard', 240, 212, 339),
    pal('cat', 245, 195, 'sleep', 226),
    (t, k) => k.zzz(314, 119, t, { size: 20 })
  ),
  on: scene(
    'sky',
    pal('man', 143, 229, 'wave'),
    arrow(93, 34, 128, 83, 0, 'blue'),
    item('car', 332, 239, 222),
    item('bird', 326, 129, 83, 'float', 0, 'steel')
  ),
  że: scene(
    'peach',
    item('alarm', 139, 191, 235, 'rock'),
    say('sun', 345, 116, 188, [231, 173]),
    item('bed', 352, 258, 172)
  ),
  ten: choose(
    'rose',
    ['backpack', 'backpack', 'backpack'],
    0,
    ['teal', 'blue', 'blue'],
    [156, 117, 105]
  ),
  do: scene(
    'mint',
    (t, k) =>
      k.door(361, 307, 244, {
        open: 0.91,
        inside: k.at(0, -72, k.oval(0, 0, 66, 26, '#d8b27f') + item('cake', 2, -30, 98)(t, k)),
      }),
    slide(85, 0, pal('daughter', 83, 170, 'walk')),
    arrow(180, 79, 265, 90, 35)
  ),
  mieć: scene(
    'sky',
    pal('girl', 245, 252, 'think'),
    item('clock', 245, 245, 135, 'rock'),
    (t, k) => [-1, 1].map((i) => k.oval(245 + i * 51, 253, 13, 16, '#ffce99')).join(''),
    glint(304, 205)
  ),
  ja: scene(
    'rose',
    rays(276, 168, 113, 'gold', 8),
    pal('son', 278, 248, 'self'),
    counter(257),
    item('cake', 130, 231, 141),
    (t, k) =>
      k.at(281, 187, k.oval(-10, 1, 3.8, 3.2, '#ac5930') + k.oval(3, 5, 4, 3, '#c97038'), {
        opacity: k.hold(t, 0.1, 0.3, 0.78, 0.97),
      })
  ),
  co: scene(
    'butter',
    pal('daughter', 104, 185, 'ask'),
    item('parcel', 325, 217, 225, 'rock'),
    item('question', 322, 73, 109, 'bounce')
  ),
  o: scene(
    'dusk',
    item('sun', 385, 79, 98),
    nap('boy', 333, 222, 238, 'gold'),
    item(watch(6, 0, true), 139, 170, 231)
  ),
  jak: scene(
    'mint',
    cast('profesor', 114, 222, 'think'),
    item('map', 331, 210, 239, 'sway'),
    item('train', 381, 80, 113, 'float'),
    item('question', 269, 82, 72, 'pulse')
  ),
  a: scene(
    'sky',
    pal('father', 122, 217, 'hold', 254),
    item('sink', 124, 267, 186),
    item('plate', 165, 190, 79, 'rock'),
    item('washer', 359, 214, 190),
    (t, k) => k.zzz(359, 118, t, { size: 23 })
  ),
  tak: scene(
    'mint',
    pal('girl', 262, 265, 'yes'),
    say('yes', 102, 101, 165, [191, 151]),
    glint(390, 146)
  ),
  ale: scene(
    'lilac',
    pal('chief', 113, 187, 'think'),
    shade(313, 287, 145),
    item('art', 315, 187, 269, 'rest', -4),
    think('question', 173, 70, 115, [123, 128]),
    glint(421, 91, 23),
    glint(198, 267, 13, 0.21)
  ),
  móc: scene(
    'peach',
    pal('daughter', 114, 178, 'talk'),
    say('sound', 231, 102, 181, [174, 202]),
    pal('grandpa', 373, 210, 'wave'),
    (t, k) =>
      k.at(273, 159, k.line('M1-12Q14-2 1 11M14-23Q42 2 15 23', 'blue', 6), {
        opacity: k.hold(t, 0.14, 0.29, 0.7, 0.88),
      })
  ),
  ty: scene(
    'lilac',
    pal('woman', 267, 246, 'wow'),
    item('film', 97, 110, 147, 'rock', -9),
    point(328, 201, -56, 123, 'teodor')
  ),
  który: scene(
    'butter',
    ...['gold', 'teal', 'red'].map((c, i) =>
      item('key', 88 + i * 153, 137, 123, i === 1 ? 'float' : 'rest', 88, c)
    ),
    item('lock', 241, 258, 118),
    item('question', 406, 249, 85, 'sway')
  ),
  za: scene(
    'sky',
    item('clock', 137, 166, 220),
    item('next', 273, 165, 76, 'pulse'),
    item('door', 381, 204, 194),
    item('suitcase', 307, 261, 116, 'rock')
  ),
  mój: scene(
    'peach',
    pal('mother', 248, 238, 'self', 272),
    counter(246),
    item('coffee', 173, 246, 115),
    think('heart', 373, 89, 116, [314, 111])
  ),
  chcieć: scene(
    'rose',
    pal('woman', 125, 190, 'wow'),
    think('bag', 252, 94, 153, [191, 151]),
    item('shop', 367, 220, 183),
    item('tag', 359, 233, 74, 'sway', -19)
  ),
  wiedzieć: scene(
    'mint',
    pal('grandpa', 108, 214, 'yes'),
    think('bulb', 327, 112, 212, [177, 117]),
    item('yes', 319, 257, 115, 'show')
  ),
  po: scene(
    'dusk',
    item('sun', 85, 75, 92),
    item('palm', 91, 211, 183),
    slide(109, 0, pal('man', 169, 176, 'walk')),
    slide(109, 0, item('suitcase', 234, 265, 118, 'rock', 9)),
    think('palm', 338, 90, 178, [320, 150])
  ),
  czy: scene(
    'butter',
    pal('boy', 132, 219, 'ask'),
    item('question', 323, 140, 176, 'sway'),
    item('yes', 262, 269, 70, 'show'),
    item('no', 392, 269, 70, 'show')
  ),
  od: scene(
    'mint',
    item('week', 126, 145, 192),
    item('pin', 67, 125, 65, 'pulse'),
    (t, k) =>
      k.path('M-8 295Q240 251 489 284V360H-8Z', 'teal') + k.line('M46 287V334', 'paper', 11),
    slide(130, 0, pal('girl', 197, 178, 'run', 315)),
    (t, k) =>
      k.puff(160 + 78 * k.hold(t, 0.11, 0.46, 0.74, 0.98), 298, 29, (t * 3) % 1, {
        opacity: 0.9 * k.ramp((t * 3) % 1, 0, 0.14),
      })
  ),
  robić: scene(
    'sky',
    cast('teodor', 112, 197, 'match', 257),
    counter(236),
    (t, k) =>
      box(k, 285, 238, 238, 44, 7, 'wood') + k.line('M173 229H247M288 244H348', cream, 5, 0.65),
    nail(248, 216)
  ),
  dla: scene(
    'rose',
    pal('girl', 350, 196, 'beam', 286),
    counter(250),
    offer('cake', 203, 207, 172),
    item('heart', 276, 84, 66, 'pulse')
  ),
  tylko: scene(
    'night',
    item('screen', 279, 159, 260),
    item('film', 276, 155, 126, 'rock'),
    pal('cat', 130, 177, 'sleep'),
    item('hourglass', 372, 252, 117, 'sway')
  ),
  taki: scene(
    'sky',
    item('sun', 292, 111, 182),
    (t, k) => k.path('M0 257Q145 197 263 243T480 224V360H0Z', 'leaf'),
    pal('daughter', 171, 179, 'cheer'),
    item('flower', 317, 253, 126, 'sway'),
    item('flower', 387, 265, 97, 'sway', 14, 'gold'),
    (t, k) => k.cloud(87 + 15 * k.swing(t), 69, 99)
  ),
  my: scene(
    'mint',
    pal('girl', 143, 216, 'wave'),
    pal('son', 313, 226, 'cheer'),
    say('heart', 231, 61, 125, [205, 142])
  ),
  siebie: scene(
    'lilac',
    item('mirror', 333, 173, 273),
    pal('daughter', 339, 152, 'beam', 266, -1),
    pal('daughter', 113, 224, 'wow'),
    item('gift', 204, 252, 142)
  ),
  bardzo: scene(
    'rose',
    rays(321, 143, 107, 'coral'),
    pal('mother', 111, 202, 'cheer'),
    item('heart', 322, 149, 209, 'pulse'),
    item('gift', 316, 269, 128)
  ),
  musieć: scene(
    'peach',
    item('door', 102, 179, 257),
    slide(-62, 0, pal('gran', 313, 185, 'walk')),
    item(watch(11, 0, true), 365, 109, 141),
    say('exclaim', 185, 88, 98, [201, 167])
  ),
  człowiek: scene('sky', pal('man', 196, 276, 'wave'), item('plant', 361, 228, 162)),
  rok: scene(
    'mint',
    item('month', 240, 188, 234),
    item('snow', 81, 94, 98, 'sway'),
    item('flower', 391, 92, 102, 'float'),
    item('sun', 389, 265, 104),
    item('tree', 77, 261, 110, 'rock', 0, 'orange'),
    glint(247, 59)
  ),
  swój: scene(
    'sky',
    cast('rudek', 137, 242, 'rest'),
    (t, k) => {
      const x = 368 - 67 * k.hold(t, 0.1, 0.42, 0.71, 0.96);
      return (
        item('hammer', x, 197, 174, 'rest', -12)(t, k) +
        k.hand(x - 13, 242, 104, { whose: 'teodor', pose: 'grab', angle: -65 })
      );
    },
    think('heart', 201, 74, 114, [179, 117])
  ),
  przez: scene(
    'peach',
    item('radio', 92, 212, 152),
    (t, k) => each(3, (i) => rect(k, 192 + 33 * i, 180, 13, 211, 4, 'wood')),
    slide(166, 0, item('note', 112, 110, 77, 'float')),
    pal('boy', 372, 179, 'sad'),
    item('pillow', 304, 201, 87, 'sway', 76)
  ),
  dobry: scene(
    'mint',
    pal('boy', 363, 171, 'beam'),
    offer('gift', 220, 218, 147, -1, 'szarlotka', 99),
    item('heart', 241, 97, 105, 'pulse')
  ),
  jeśli: scene(
    'night',
    nap('son', 307, 195, 297, 'blue'),
    rays(76, 194, 69),
    item('phone', 81, 202, 132, 'rock', -12),
    item('moon', 389, 71, 82)
  ),
  mówić: scene(
    'peach',
    pal('grandpa', 127, 240, 'talk'),
    say('sound', 342, 126, 207, [196, 170]),
    item('bird', 342, 257, 139, 'sway', 0, 'teal')
  ),
  czas: scene(
    'mint',
    shade(248, 310, 167),
    item('clock', 222, 173, 293),
    item('hourglass', 360, 229, 158, 'sway', 11)
  ),
  coś: scene(
    'butter',
    item('car', 238, 216, 346, 'rock'),
    item('question', 102, 101, 90, 'bounce'),
    (t, k) => k.burst(363, 159, 40, k.after(t, 0.14), { tone: 'coral' })
  ),
  dobrze: scene(
    'sky',
    cast('karolina', 145, 232, 'glad'),
    say('yes', 332, 141, 222, [231, 178]),
    glint(390, 83)
  ),
  powiedzieć: tell('lilac', 'mother', 'no', 'talk', 'candy'),
  zostać: scene(
    'butter',
    pal('man', 373, 210, 'wave'),
    item('chair', 93, 236, 164),
    item('table', 221, 254, 182),
    item('soup', 219, 162, 100),
    arrow(289, 56, 103, 133, 64, 'teal')
  ),
  wszystko: scene(
    'mint',
    cast('teodor', 109, 226, 'rest'),
    item('list', 318, 175, 291),
    glint(405, 91)
  ),
  twój: scene(
    'peach',
    item('sink', 138, 223, 211),
    pal('son', 355, 169, 'wow'),
    offer('plate', 206, 188, 128, -1, 'teodor', 57),
    arrow(188, 82, 302, 119, 38)
  ),
  sam: scene(
    'lilac',
    rays(344, 179, 93, 'gold'),
    pal('father', 109, 226, 'hold'),
    item('hammer', 176, 260, 116, 'sway'),
    item('wardrobe', 347, 188, 235)
  ),
  jeden: scene(
    'sky',
    shade(227, 294, 169),
    item('donut', 238, 180, 289, 'rock'),
    arrow(62, 69, 117, 133, -16, 'blue')
  ),
  by: scene(
    'rose',
    cast('profesor', 123, 221, 'think'),
    (t, k) =>
      k.thought(
        340,
        132,
        215,
        179,
        k.at(-27, 13, raw('shoe', t, k, 'coral'), { scale: 0.45, angle: -9 + 16 * k.swing(t, 2) }) +
          k.at(23, -17, raw('shoe', t, k, 'navy'), { scale: 0.44, angle: 12 + 15 * k.swing(t, 2) }),
        { to: [206, 127] }
      ),
    item('note', 408, 217, 62, 'float'),
    item('note', 273, 75, 66, 'float', -9, 'coral')
  ),
  pan: scene(
    'butter',
    pal('chief', 165, 241, 'talk'),
    pal('father', 365, 164, 'smile'),
    item('cap', 360, 166, 135, 'rock', -9),
    glint(145, 153)
  ),
  tu: scene('mint', item('map', 216, 185, 305), point(306, 174, -61, 124, 'karolina')),
  bo: scene(
    'night',
    nap('boy', 291, 193, 338, 'plum'),
    item('shoe', 117, 292, 123, 'rest', -6),
    item('shoe', 61, 272, 99, 'rest', 13),
    item('moon', 380, 67, 89)
  ),
  teraz: scene(
    'sky',
    rays(220, 164, 111),
    item('clock', 228, 166, 282, 'rest', 0, 'teal'),
    point(272, 184, -59, 140)
  ),
  raz: scene(
    'sky',
    item('mountain', 249, 189, 365),
    (t, k) => {
      const u = k.hold(t, 0.12, 0.58, 0.7, 0.95);
      return k.at(
        241 - 117 * u,
        133 + 132 * u,
        k.at(0, -38, person(k, t, 'son', 'hold'), { scale: 0.4 }) +
          k.line('M-41-1H34Q41-1 40-9', 'red', 6),
        { angle: -36, sx: -1 }
      );
    },
    (t, k) => k.write('1', 386, 76, 58, 'blue')
  ),
  nasz: scene(
    'butter',
    pal('son', 97, 171, 'cheer'),
    pal('daughter', 381, 164, 'cheer'),
    (t, k) => box(k, 241, 282, 133, 77, 11, 'teal', 8) + k.write('2', 241, 286, 46, 'paper'),
    item('trophy', 241, 163, 173, 'rock'),
    glint(281, 96, 23)
  ),
  więc: scene(
    'lilac',
    item('shut', 364, 185, 267),
    pal('girl', 159, 201, 'sad'),
    think('key', 113, 72, 132, [126, 137]),
    item('no', 131, 72, 73, 'show')
  ),
  inny: choose('sky', ['flower', 'cactus', 'flower'], 1, ['coral', undefined, 'coral']),
  iść: scene(
    'mint',
    item('shop', 355, 169, 192),
    slide(111, 0, pal('son', 93, 175, 'walk')),
    arrow(120, 72, 256, 106, 38, 'teal')
  ),
  nic: scene(
    'lilac',
    shade(245, 301, 174),
    (t, k) => {
      const apart = k.hold(t, 0.06, 0.36, 0.71, 0.96);
      const y = 206 - 39 * apart;
      const tilt = 6 + 13 * apart;
      return (
        k.hand(153 - 27 * apart, y, 142, { whose: 'karolina', pose: 'open', angle: -tilt }) +
        k.hand(327 + 27 * apart, y, 142, {
          whose: 'szarlotka',
          pose: 'open',
          angle: tilt,
          flip: true,
        })
      );
    },
    item('no', 240, 109, 119, 'pulse')
  ),
  myśleć: dream('mint', 'woman', 'today', 'think', 'phone'),
  dzień: scene(
    'sky',
    item('sun', 248, 126, 214),
    item('city', 240, 227, 243),
    (t, k) => k.cloud(85 + 21 * k.swing(t), 110, 112) + k.cloud(402, 76, 96)
  ),
  kto: scene(
    'rose',
    pal('son', 96, 163, 'ask'),
    pal('girl', 382, 162, 'wow'),
    (t, k) => k.at(239, 217, k.oval(0, -44, 52, 52, 'navy') + rect(k, 0, 48, 125, 104, 42, 'navy')),
    item('question', 238, 172, 80, 'pulse', 0, 'gold'),
    item('cookie', 244, 272, 81, 'rock')
  ),
  kiedy: scene(
    'sky',
    item('today', 202, 188, 292),
    item('clock', 109, 256, 107),
    item('question', 370, 137, 152, 'bounce')
  ),
  dać: scene(
    'mint',
    pal('girl', 352, 187, 'hold'),
    (t, k) => {
      const give = k.hold(t, 0.08, 0.42, 0.71, 0.95);
      return (
        k.at(
          126 + 93 * give,
          202 - 22 * give,
          k.at(-12, -5, raw('pen', t, k, 'plum'), { scale: 0.73, angle: -51 }) +
            k.at(31, -19, raw('pen', t, k, 'teal'), { scale: 0.69, angle: -27 })
        ) +
        k.hand(126 + 93 * give, 224 - 22 * give, 121, { whose: 'teodor', pose: 'grab', angle: 53 })
      );
    },
    say('heart', 322, 70, 121, [316, 134])
  ),
  tam: scene(
    'sky',
    item('road', 254, 237, 275, 'rest', -13),
    item('house', 380, 104, 137),
    item('pin', 386, 46, 74, 'sway'),
    point(199, 180, 66, 130, 'teodor')
  ),
  też: scene(
    'butter',
    pal('father', 117, 187, 'sad', 263),
    pal('daughter', 360, 168, 'sad', 267),
    counter(242),
    item('pan', 122, 237, 119),
    item('pan', 354, 237, 119),
    (t, k) => k.steam(121, 179, t, { tone: '#835944' }) + k.steam(353, 179, t, { tone: '#835944' }),
    say('question', 237, 78, 127, [190, 139])
  ),
  gdzie: scene(
    'lilac',
    shade(210, 308, 172),
    item('sofa', 210, 194, 268),
    item('remote', 243, 214, 119, 'rest', 53),
    slide(-95, -88, item('pillow', 228, 197, 173, 'rest', -5)),
    item('question', 395, 97, 96, 'bounce'),
    glint(286, 174)
  ),
  jaki: scene(
    'peach',
    item('soup', 212, 182, 295),
    item('question', 384, 106, 119, 'float'),
    item('lens', 296, 213, 167, 'sway')
  ),
  widzieć: scene(
    'mint',
    pal('mother', 117, 201, 'wow'),
    item('sink', 346, 222, 228),
    glint(312, 149, 25),
    glint(407, 201, 23, 0.21),
    (t, k) =>
      k.line('M183 176L261 151M183 187L268 184', cream, 5, k.hold(t, 0.12, 0.25, 0.71, 0.97))
  ),
  no: scene(
    'night',
    pal('grandpa', 105, 172, 'yes'),
    item('chess', 278, 223, 159, 'sway'),
    item('chess', 383, 248, 113, 'rest', 0, 'cream'),
    item('moon', 369, 75, 84),
    say('yes', 218, 74, 133, [147, 169])
  ),
  życie: scene(
    'sky',
    (t, k) => k.path('M0 281Q153 230 480 279V360H0Z', 'leaf'),
    item('soil', 84, 258, 123),
    item('plant', 203, 225, 129),
    item('tree', 348, 183, 243),
    (t, k) =>
      k.at(352, 87, k.bird(0, 0, 59, { tone: 'coral', wing: 0.5 + 0.5 * k.swing(t, 4) }), {
        angle: 7 * k.swing(t),
      })
  ),
  cały: scene(
    'rose',
    shade(234, 306, 162),
    (t, k) =>
      k.at(
        237,
        174,
        k.oval(0, 7, 131, 131, 'wood') +
          k.oval(0, 0, 131, 131, 'orange') +
          k.oval(0, 0, 118, 118, 'gold') +
          each(6, (i) =>
            k.at(
              0,
              0,
              k.oval(-10, -72, 25, 24, 'red') +
                k.oval(-17, -83, 9, 6, 'coral') +
                k.line('M19-88l9 15', 'leaf', 11) +
                k.line('M0 0L-60-102', '#db892b', 5),
              { angle: i * 60 }
            )
          ) +
          k.line('M-106-66Q-93-93-65-106', cream, 8),
        { angle: 7 * k.swing(t) }
      ),
    glint(139, 91),
    glint(330, 255, 15, 0.2)
  ),
  ktoś: scene(
    'peach',
    item('door', 164, 182, 285),
    (t, k) =>
      k.at(
        173,
        162,
        k.oval(0, -18, 36, 36, 'navy') +
          rect(k, 0, 55, 80, 74, 19, 'navy') +
          k.line('M-19 74V119M19 74V119', 'navy', 25) +
          k.question(0, -18, 22, 'gold'),
        { opacity: k.hold(t, 0.18, 0.41, 0.69, 0.89) }
      ),
    item('cake', 354, 245, 164, 'rock')
  ),
  jakiś: scene(
    'butter',
    item('parcel', 199, 192, 273),
    item('scissors', 329, 234, 157, 'sway'),
    item('question', 350, 88, 105, 'pulse')
  ),
  nowy: scene(
    'sky',
    shade(236, 307, 164),
    (t, k) => rect(k, 225, 234, 216, 134, 13, 'teal') + k.oval(225, 177, 106, 17, 'navy'),
    slide(0, -92, item('alarm', 225, 197, 164), 0.09, 0.38, 0.71, 0.97),
    (t, k) => box(k, 225, 246, 218, 122, 13, 'teal', 8) + rect(k, 225, 240, 37, 110, 4, 'gold'),
    item('star', 362, 81, 75, 'pulse'),
    glint(179, 103, 23)
  ),
  chodzić: scene(
    'lilac',
    (t, k) => k.path('M0 280Q154 243 480 296V360H0Z', 'plum', 0.36),
    (t, k) =>
      each(6, (i) =>
        k.at(47 + i * 66, 286 + 11 * (i % 2), k.oval(0, 0, 17, 7, 'plum', 0.44), {
          opacity: k.hold(t, 0.015 * i, 0.06 + 0.05 * i, 0.74, 0.98),
        })
      ),
    slide(169, 0, pal('girl', 126, 207, 'walk')),
    item('note', 112, 97, 99, 'float'),
    item('note', 387, 155, 83, 'float', 18, 'coral')
  ),
  może: dream('peach', 'grandpa', 'question', 'think', 'cable'),
  prosić: scene(
    'butter',
    pal('woman', 119, 195, 'talk'),
    say('salt', 209, 82, 171, [170, 165]),
    pal('father', 363, 206, 'hold'),
    item('salt', 322, 247, 100, 'sway')
  ),
  każdy: scene(
    'sky',
    ...['son', 'father', 'daughter'].map((name, i) =>
      together(
        pal(name, 95 + 146 * i, i === 1 ? 184 : 140, 'hold', 264),
        fade(0.06 + i * 0.12, 0.16 + i * 0.12, 0.81, 0.96, item('yes', 98 + i * 145, 57, 58))
      )
    ),
    counter(242),
    ...[0, 1, 2].map((i) => item('plate', 98 + i * 145, 263, 112, 'rock'))
  ),
  miejsce: scene(
    'mint',
    item('parking', 224, 190, 320),
    item('pin', 223, 123, 122, 'float'),
    glint(224, 195)
  ),
  dwa: scene(
    'peach',
    shade(241, 275, 201),
    item('alarm', 132, 183, 193),
    item('alarm', 339, 184, 193, 'rest', 0, 'teal')
  ),
  gdy: scene(
    'sky',
    item('chair', 236, 261, 123),
    pal('girl', 236, 207, 'sit', 283),
    counter(251),
    item('coffee', 234, 237, 116),
    say('question', 93, 111, 127, [151, 175]),
    say('question', 381, 101, 139, [325, 177])
  ),
  dziecko: scene('lilac', pal('baby', 227, 239, 'sleep'), item('moon', 387, 72, 86), (t, k) =>
    k.zzz(316, 202, t, { size: 19 })
  ),
  pierwszy: scene(
    'sky',
    shade(232, 303, 185),
    rays(239, 214, 99),
    item('medal', 239, 166, 282, 'rest'),
    (t, k) => k.write('1', 240, 218, 51, 'navy')
  ),
  wy: scene(
    'rose',
    pal('daughter', 190, 195, 'wave'),
    pal('boy', 346, 198, 'beam'),
    item('cake', 267, 278, 109),
    point(123, 197, 66, 129, 'rudek')
  ),
  dom: scene(
    'mint',
    shade(235, 306, 177),
    item('house', 223, 181, 300),
    item('tree', 377, 223, 183),
    item('sun', 368, 72, 92)
  ),
  sprawa: scene(
    'butter',
    cast('teodor', 114, 212, 'talk'),
    item('binder', 321, 185, 244, 'rock', 9),
    item('exclaim', 390, 66, 85, 'pulse')
  ),
  dlaczego: scene(
    'sky',
    cast('profesor', 143, 237, 'think'),
    (t, k) =>
      k.at(318, 237 - 52 * k.hold(t, 0.12, 0.4, 0.65, 0.91), raw('bike', t, k), {
        scale: 1.04,
        angle: -21,
      }),
    say('question', 232, 68, 109, [194, 124])
  ),
};
