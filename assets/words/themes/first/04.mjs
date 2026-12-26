import { person } from './cast.mjs';
import { counter, offer, nap } from './actions.mjs';
import {
  scene,
  slide,
  fade,
  shade,
  item,
  pal,
  cast,
  say,
  think,
  glint,
  rays,
  arrow,
  weather,
  raw,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, box, cream } from './brush.mjs';

export const pictures = {
  telefon: scene(
    'sky',
    shade(234, 306, 191),
    item('phone', 206, 188, 234, 'rest', -12),
    slide(109, -33, item('pillow', 201, 156, 215, 'rest', 8)),
    (t, k) =>
      k.burst(153, 170, 81, k.span(t, 0.16, 0.73), { from: 0.5, to: 1, count: 5, tone: 'blue' })
  ),
  pokój: scene(
    'peach',
    item('landscape', 153, 96, 164),
    item('sofa', 151, 239, 254),
    item('door', 368, 182, 239),
    item('suitcase', 298, 263, 116, 'rock')
  ),
  wojna: scene(
    'dusk',
    item('castle', 239, 187, 276),
    item('sword', 213, 189, 238, 'sway', 10),
    item('sword', 268, 189, 238, 'flip', -10),
    rays(239, 151, 35, 'orange')
  ),
  razem: scene(
    'butter',
    pal('boy', 127, 175, 'hold', 259),
    pal('girl', 359, 176, 'hold', 257),
    counter(235),
    item('pan', 237, 234, 162),
    item('heart', 241, 75, 82, 'pulse'),
    (t, k) => k.steam(239, 185, t, { size: 31 })
  ),
  wciąż: scene(
    'peach',
    item('month', 124, 103, 179),
    pal('man', 128, 148, 'sad', 321),
    item('tap', 342, 126, 207),
    item('bucket', 371, 268, 123),
    (t, k) => k.oval(358, 321, 103, 9 + 4 * k.swing(t), 'blue', 0.46)
  ),
  plan: scene(
    'mint',
    item('week', 185, 175, 270),
    item('list', 338, 183, 212, 'rock', 9),
    item('pen', 365, 220, 214, 'sway', 8)
  ),
  informacja: scene(
    'sky',
    item('train', 127, 239, 216),
    (t, k) => k.line('M273 303V69H424V303', 'navy', 10),
    item('list', 348, 155, 192),
    item('no', 360, 160, 103, 'show'),
    pal('boy', 244, 106, 'ask')
  ),
  ciało: scene(
    'mint',
    (t, k) => k.oval(240, 189, 150, 146, 'glow'),
    pal('boy', 240, 251, 'cheer'),
    (t, k) =>
      [-1, 1]
        .map((i) =>
          k.at(
            240 + i * 116,
            159 + 13 * k.swing(t, 5),
            k.line('M-34 0H34', 'navy', 8) +
              box(k, 22, 0, 16, 42, 5, 'blue') +
              box(k, -22, 0, 16, 42, 5, 'blue')
          )
        )
        .join(''),
    item('heart', 240, 231, 61, 'pulse')
  ),
  jeżeli: scene(
    'lilac',
    pal('mother', 118, 185, 'sad'),
    say(watch(5, 5), 175, 69, 123, [192, 149]),
    item('moon', 369, 84, 93),
    item('today', 342, 216, 185),
    item('no', 339, 216, 138, 'show')
  ),
  zaraz: scene(
    'sky',
    item('shut', 189, 182, 290),
    (t, k) =>
      k.at(
        188,
        163,
        k.line('M-61 0L0-56L61 0', 'wood', 5) +
          box(k, 0, 27, 135, 86, 9, 'paper', 5) +
          k.at(0, 29, raw('hourglass', t, k), { scale: 0.44 }),
        { angle: 5 * k.swing(t) }
      ),
    pal('man', 384, 177, 'think')
  ),
  mało: scene(
    'peach',
    shade(244, 302, 181),
    item('plate', 231, 179, 308),
    item('cookie', 231, 182, 75, 'rock'),
    item('lens', 248, 198, 185, 'sway')
  ),
  dokładnie: scene(
    'butter',
    cast('profesor', 123, 209, 'search'),
    item('today', 334, 165, 233),
    slide(-9, 0, item('lens', 342, 145, 143, 'rock')),
    glint(284, 107)
  ),
  żona: scene(
    'rose',
    pal('father', 110, 178, 'smile'),
    pal('mother', 330, 226, 'beam'),
    item('ring', 213, 241, 108, 'rock'),
    item('heart', 224, 89, 84, 'pulse')
  ),
  umrzeć: scene('night', item('book', 362, 225, 172, 'rest', 15, 'plum'), (t, k) => {
    const lit = 1 - k.hold(t, 0.27, 0.53, 0.78, 1);
    return (
      k.oval(187, 292, 96, 23, 'wood') +
      box(k, 189, 218, 108, 149, 22, 'paper') +
      k.oval(187, 145, 52, 18, 'cream') +
      k.line('M188 145V118', 'navy', 8) +
      k.oval(187, 114, 140, 130, 'glow', lit * 0.8) +
      k.at(187, 119, k.path('M0 0Q-48-15 0-71Q49-17 0 0Z', 'gold'), { scale: lit }) +
      k.at(187, 113, k.steam(0, 0, t, { count: 2, size: 49 }), { opacity: 1 - lit })
    );
  }),
  źle: scene(
    'lilac',
    item('shirt', 197, 176, 302, 'rest', 0, 'teal'),
    (t, k) =>
      k.line('M198 136L227 286', 'navy', 5) +
      each(3, (i) => k.oval(197 + 11 * i, 163 + 42 * i, 8, 8, 'gold')),
    item('no', 374, 104, 121, 'bounce')
  ),
  'dowiedzieć się': scene(
    'mint',
    pal('woman', 349, 191, 'wow'),
    offer('letter', 173, 177, 192, -1, 'teodor', 90),
    say('exclaim', 296, 69, 119, [311, 118])
  ),
  'zajmować się': scene(
    'sky',
    pal('father', 162, 211, 'read', 262),
    counter(231),
    item('calculator', 219, 227, 147, 'rest', 6),
    item('briefcase', 377, 232, 133),
    item('coins', 92, 267, 119)
  ),
  sytuacja: scene(
    'peach',
    cast('teodor', 129, 228, 'think'),
    item('sink', 349, 228, 188),
    item('bucket', 260, 270, 99),
    think('question', 235, 79, 132, [193, 137]),
    (t, k) => k.oval(349, 312, 124, 13, 'blue', 0.58)
  ),
  dzwonić: scene(
    'rose',
    pal('mother', 152, 238, 'wave', 315, -1),
    item('receiver', 77, 181, 77, 'rock', 20),
    say('sound', 295, 89, 145, [228, 153]),
    pal('son', 359, 164, 'wave', 315, -1),
    item('receiver', 314, 218, 58, 'rock', 7)
  ),
  między: scene(
    'sky',
    item('tower', 66, 184, 138),
    item('tower', 409, 184, 138, 'rest', 0, 'cream'),
    (t, k) => k.line('M0 292H480M0 305H480', 'navy', 5),
    slide(87, 0, item('train', 150, 217, 180)),
    arrow(238, 69, 238, 156, 0, 'red')
  ),
  facet: scene(
    'sky',
    item('rain', 153, 71, 109),
    pal('man', 224, 213, 'ask'),
    item('bouquet', 317, 244, 127, 'sway'),
    weather('rain', 16)
  ),
  potrafić: scene(
    'night',
    cast('bociana', 128, 214, 'talk'),
    item('flats', 366, 212, 182, 'rock'),
    (t, k) =>
      each(3, (i) =>
        k.at(199 + 19 * i, 154, k.line('M0-41Q32 0 0 41', 'gold', 8), {
          opacity: k.hold(t, 0.1 + 0.08 * i, 0.23 + 0.08 * i, 0.63, 0.94),
        })
      ),
    (t, k) => k.oval(353, 111, 92, 96, 'glow', k.hold(t, 0.19, 0.41, 0.69, 0.97))
  ),
  książka: scene(
    'butter',
    shade(227, 296, 151),
    item('openBook', 230, 178, 327),
    (t, k) => k.at(254, 93, k.path('M-14-31H14V86L0 68L-14 86Z', 'red'), { angle: 8 * k.swing(t) }),
    glint(119, 87)
  ),
  zmiana: scene(
    (t, k) => k.backdrop('sky', { to: 'peach', by: k.hold(t, 0.09, 0.46, 0.74, 0.98) }),
    shade(242, 306, 128),
    (t, k) => {
      const u = k.hold(t, 0.09, 0.46, 0.74, 0.98);
      return (
        k.gradient('leafFall', [
          k.blend('#93d696', '#ffbd6b', u),
          k.blend('#55ab72', '#f39235', u),
          k.blend('#368163', '#d66f22', u),
        ]) +
        item('tree', 228, 172, 278, 'rest', 0, 'leafFall')(t, k) +
        each(5, (i) =>
          k.at(
            346 + 27 * Math.sin(i),
            123 + 33 * i + 49 * u,
            k.path('M-8 7Q-12-12 11-11Q11 12-8 7Z', 'orange'),
            { angle: i * 47 * u, opacity: u }
          )
        )
      );
    },
    (t, k) => k.cloud(82 + 27 * k.swing(t), 69, 103)
  ),
  firma: scene(
    'peach',
    item('tower', 248, 174, 259),
    pal('chief', 102, 163, 'talk'),
    pal('clerk', 375, 143, 'wave'),
    item('plant', 239, 266, 126)
  ),
  jakby: scene(
    'sky',
    cast('rudek', 107, 202, 'sorry'),
    item('door', 358, 184, 232),
    think('snow', 246, 89, 158, [166, 145])
  ),
  cześć: scene(
    'butter',
    pal('woman', 101, 215, 'wave'),
    pal('chief', 370, 219, 'wave'),
    say('sound', 239, 77, 136, [174, 141]),
    glint(239, 169)
  ),
  następny: scene(
    'sky',
    item('clock', 235, 88, 146),
    slide(46, 0, item('train', 300, 225, 172, 'rest', 0, 'teal')),
    slide(26, 0, item('train', 97, 225, 201)),
    arrow(124, 76, 124, 147, 10, 'red')
  ),
  dobro: scene(
    'mint',
    pal('gran', 137, 195, 'point', 257),
    pal('boy', 344, 149, 'beam', 241),
    counter(225),
    slide(109, 0, item('bread', 151, 233, 128, 'rock')),
    item('heart', 252, 90, 93, 'pulse')
  ),
  miłość: scene(
    'rose',
    pal('woman', 115, 186, 'beam', 259),
    pal('man', 353, 181, 'beam', 258),
    counter(227),
    item('plate', 251, 258, 172),
    slide(98, -13, item('pizza', 152, 245, 115, 'sway', -31)),
    item('heart', 237, 79, 119, 'pulse')
  ),
  przypadek: scene(
    'peach',
    item('oven', 328, 210, 212),
    pal('woman', 120, 179, 'wow'),
    slide(-85, 26, item('cake', 317, 221, 110)),
    (t, k) =>
      k.hand(378 - 85 * k.hold(t, 0.1, 0.38, 0.76, 0.97), 258, 74, {
        pose: 'grab',
        angle: -56,
        whose: 'szarlotka',
      }),
    item('phone', 217, 112, 113, 'rock', -15),
    (t, k) => k.burst(217, 112, 63, k.span(t, 0.17, 0.82), { tone: 'blue' })
  ),
  poznać: scene(
    'lilac',
    pal('girl', 111, 183, 'wow'),
    item('cap', 103, 145, 141, 'rest', -8),
    (t, k) =>
      k.phone(328, 176, 272, {
        screen: k.at(0, 0, person(k, t, 'girl', 'smile'), { scale: 0.69 }),
      }),
    item('no', 387, 260, 89, 'show')
  ),
  'bać się': scene(
    'night',
    (t, k) => k.path('M324 197L49 312L75 65Z', '#919adb', 0.4),
    cast('teodor', 131, 191, 'sorry'),
    item('calculator', 333, 173, 239, 'rock', 9),
    (t, k) => k.at(318, 106, k.cross(0, 0, 31), { opacity: k.hold(t, 0.13, 0.43, 0.65, 0.95) }),
    item('bolt', 140, 78, 94, 'rock')
  ),
  jutro: scene(
    'sky',
    item('sun', 94, 113, 139),
    item('tomorrow', 308, 159, 265),
    item('shoe', 310, 277, 139, 'rest', -3),
    item('shoe', 185, 285, 121, 'rock', -6, 'blue'),
    glint(292, 127)
  ),
  przecież: scene(
    'mint',
    item('bench', 175, 231, 268, 'rest', 0, 'pink'),
    pal('boy', 164, 155, 'sit', 281),
    (t, k) => each(3, (i) => k.line(k.d`M149 ${232 + i * 7}h35`, 'pink', 6)),
    item('paint', 382, 239, 139),
    say('exclaim', 269, 75, 130, [221, 150])
  ),
  sądzić: scene(
    'peach',
    item('door', 136, 163, 265),
    slide(-53, 0, item('sofa', 236, 227, 215, 'rock')),
    pal('man', 381, 158, 'think'),
    think('question', 341, 86, 145, [351, 174])
  ),
  oba: scene(
    'sky',
    shade(234, 307, 169),
    (t, k) =>
      box(k, 238, 172, 403, 216, 26, 'teal', 8) +
      box(k, 238, 295, 205, 32, 8, 'navy', 5) +
      k.clock(148, 170, 76, { hour: 7 - t, minute: 60 * t, tone: 'coral' }) +
      k.clock(330, 170, 76, { hour: 11 - t, minute: 30 + 60 * t, tone: 'blue' }),
    glint(136, 113),
    glint(327, 113, 14, 0.34)
  ),
  nazwać: scene(
    'butter',
    pal('woman', 110, 178, 'talk'),
    item('bike', 327, 225, 211, 'rock'),
    say('rocket', 269, 93, 159, [166, 184])
  ),
  środek: scene(
    'night',
    item('moon', 93, 82, 91),
    nap('mother', 321, 211, 256, 'plum'),
    item(watch(12), 107, 221, 171),
    think('bulb', 284, 79, 109, [247, 142])
  ),
  znowu: scene(
    'sky',
    item('fridge', 336, 174, 257),
    item('shirt', 335, 182, 88, 'rock', 0, 'red'),
    cast('profesor', 112, 198, 'think'),
    think('shirt', 168, 69, 123, [168, 133])
  ),
  chłopak: scene(
    'mint',
    pal('son', 224, 204, 'smile', 265),
    counter(228),
    item('pan', 131, 237, 141),
    item('pan', 342, 236, 143, 'rock', 0, 'blue'),
    item('heart', 360, 98, 96, 'pulse')
  ),
  płacić: scene(
    'butter',
    counter(212),
    item('pizza', 135, 199, 177, 'rest', -16),
    offer('card', 295, 149, 170, 1, 'rudek', 102, -17),
    (t, k) =>
      box(k, 228, 251, 119, 63, 12, 'navy') +
      rect(k, 218, 251, 74, 34, 8, 'teal') +
      k.check(222, 251, 18, 'paper', k.hold(t, 0.26, 0.49, 0.72, 0.95))
  ),
  gra: scene(
    'lilac',
    item('screen', 236, 133, 250),
    slide(95, -31, item('star', 179, 129, 66, 'spin')),
    item('controller', 244, 262, 234, 'sway')
  ),
  system: scene(
    'sky',
    ...['blue', 'blue', 'steel', 'steel'].flatMap((tone, i) => {
      const x = 139 + 195 * (i % 2),
        y = 101 + 142 * Math.floor(i / 2);
      return [
        (t, k) =>
          box(k, x, y, 145, 108, 14, tone) + rect(k, x - 2, y - 39, 152, 31, 9, k.ink(tone)),
        item(i < 2 ? 'cable' : 'parcel', x, y + 11, 71, i === 1 ? 'rock' : 'rest'),
      ];
    }),
    arrow(237, 134, 237, 212, 0, 'blue', 9)
  ),
  skąd: scene(
    'lilac',
    pal('girl', 114, 189, 'ask'),
    pal('son', 344, 217, 'beam'),
    item('coat', 345, 249, 99),
    say('question', 187, 90, 149, [161, 169])
  ),
  często: scene(
    'peach',
    cast('karolina', 123, 212, 'mic'),
    (t, k) =>
      each(3, (i) =>
        k.at(272 + i * 67, 88 + 17 * (i % 2), k.question(0, 0, 34, 'plum'), {
          scale: 0.7 + 0.33 * k.swing(t, 2, i * 0.22),
        })
      ),
    item('clock', 340, 232, 166)
  ),
  mieszkać: scene(
    'mint',
    item('tower', 211, 169, 280),
    (t, k) =>
      k.window(211, 106, 82, 82, { open: 0.87, inside: pal('son', 0, 98, 'wave', 66)(t, k) }),
    item('shop', 212, 252, 174, 'rest', 0, 'gold'),
    item('bread', 194, 268, 74, 'rock'),
    item('sun', 386, 85, 119)
  ),
  spotkanie: scene(
    'sky',
    pal('chief', 105, 182, 'talk', 275),
    pal('woman', 370, 191, 'point', 282),
    counter(229),
    item('coffee', 130, 232, 94),
    item('tea', 339, 232, 97),
    item('clock', 231, 82, 109, 'rock'),
    item('list', 234, 251, 97, 'rest', -17)
  ),
  siedzieć: scene(
    'butter',
    (t, k) => k.bench(240, 309, 332),
    pal('girl', 225, 186, 'sit', 286),
    item('note', 363, 92, 95, 'float'),
    item('bird', 103, 196, 93, 'sway')
  ),
  niektóry: scene(
    'mint',
    item('sun', 366, 99, 126),
    slide(42, 0, pal('boy', 65, 157, 'run', 312)),
    slide(42, 0, pal('daughter', 158, 133, 'run', 312)),
    nap('girl', 362, 226, 187, 'plum')
  ),
  istnieć: scene(
    'peach',
    pal('boy', 116, 169, 'sad', 252),
    pal('girl', 365, 168, 'sad', 252),
    counter(224),
    item('cake', 114, 248, 134),
    item('cake', 362, 248, 134),
    say('yes', 244, 79, 146, [175, 147])
  ),
  witać: scene(
    'sky',
    item('door', 108, 191, 232),
    pal('woman', 173, 200, 'wave'),
    slide(-69, -19, pal('dog', 398, 166, 'smile')),
    item('heart', 321, 84, 119, 'pulse')
  ),
  twarz: scene(
    'butter',
    item('mirror', 239, 176, 307, 'rest'),
    (t, k) => k.clip(k.pill(240, 173, 187, 228, 92), pal('father', 240, 279, 'smile', 360)(t, k)),
    glint(131, 105, 18),
    glint(341, 254, 13, 0.24)
  ),
  odpowiedzieć: scene(
    'sky',
    pal('mother', 103, 181, 'ask'),
    pal('son', 361, 145, 'talk'),
    say('question', 116, 72, 126, [137, 151]),
    fade(0.11, 0.34, 0.79, 0.95, say('coffee', 338, 84, 157, [342, 182])),
    arrow(241, 114, 187, 121, 13, 'teal', 9)
  ),
  początek: scene(
    'mint',
    cast('dzejson', 347, 211, 'rest'),
    item('chair', 137, 252, 159),
    pal('son', 132, 167, 'sit', 279),
    (t, k) =>
      k.at(
        0,
        4 * k.swing(t, 2),
        k.line('M308 246Q263 253 256 178', 'navy', 32) +
          k.line('M244 206L270 201', cream, 5) +
          k.oval(255, 172, 18, 19, 'wood') +
          item('scissors', 224, 146, 107, 'rock', -73)(t, k)
      ),
    (t, k) =>
      k.at(192, 119 + 82 * k.hold(t, 0.2, 0.4, 0.73, 0.96), k.line('M-12 3Q4 14 14-9', 'wood', 7), {
        opacity: k.hold(t, 0.12, 0.43, 0.76, 0.98),
      })
  ),
  cóż: scene(
    'peach',
    pal('boy', 129, 211, 'ask'),
    item('plate', 343, 222, 196, 'rock'),
    item('words', 318, 85, 117)
  ),
  moment: scene(
    'lilac',
    cast('profesor', 127, 207, 'talk'),
    (t, k) =>
      k.at(
        331,
        157,
        box(k, 0, 0, 209, 211, 12, 'paper', 9) +
          k.line('M-79-71H73M-79-49H28', 'steel', 8) +
          k.at(0, 18, raw('hourglass', t, k), { scale: 0.67 })
      ),
    item('pen', 365, 240, 115, 'sway')
  ),
  zamknąć: scene(
    'sky',
    (t, k) =>
      k.window(218, 163, 227, 189, {
        shutters: 'teal',
        inside: k.at(0, 20, person(k, t, 'clerk', 'smile'), { scale: 0.71 }),
        open: 1 - k.hold(t, 0.09, 0.39, 0.84, 0.98),
      }),
    counter(276),
    offer('envelope', 279, 265, 154, 1, 'profesor', 136),
    item('clock', 385, 73, 109)
  ),
  głos: scene(
    'peach',
    cast('karolina', 138, 245, 'talk'),
    item('mic', 323, 225, 174, 'rock', 26),
    item('sound', 328, 84, 155, 'rest', 0, 'teal')
  ),
  program: scene(
    'sky',
    item('screen', 231, 164, 361),
    item('pan', 225, 153, 167),
    item('remote', 357, 253, 161, 'sway', 26)
  ),
  walczyć: scene(
    'mint',
    pal('father', 120, 177, 'angry', 256),
    counter(223),
    item('cucumber', 250, 233, 220, 'rock'),
    (t, k) => {
      const u = k.hold(t, 0.07, 0.45, 0.69, 0.95);
      return (
        k.at(
          280,
          215,
          rect(k, 0, 0, 173, 56, 11, '#ccf6ff', 0.4) +
            k.line('M-57-19L-17 26L26-25L58 21', cream, 5),
          { angle: -43 }
        ) +
        k.path(
          k.d`M304 166L${349 + 42 * u} ${151 - 25 * u}L${349 + 42 * u} ${180 - 25 * u}L346 188Z`,
          'paper',
          0.8
        ) +
        k.hand(342 + 42 * u, 166 - 25 * u, 91, { pose: 'grab', angle: -72, whose: 'teodor' })
      );
    },
    item('bolt', 230, 85, 72, 'bounce')
  ),
  walka: scene(
    'lilac',
    item('landscape', 235, 109, 177),
    item('chair', 235, 235, 167),
    pal('gran', 104, 161, 'point'),
    pal('woman', 365, 158, 'angry'),
    slide(66, 0, item('bag', 166, 210, 110)),
    (t, k) => k.burst(235, 204, 62, k.span(t, 0.23, 0.69), { tone: 'coral' })
  ),
  wieczór: scene(
    (t, k) => k.backdrop('dusk', { to: 'night', by: k.hold(t, 0.04, 0.45, 0.67, 0.95) }),
    item('moon', 368, 72, 93),
    item('house', 169, 172, 236),
    item('tree', 352, 226, 194),
    (t, k) => k.oval(164, 189, 143, 147, 'glow', 0.7 * k.hold(t, 0.1, 0.4, 0.7, 0.95)),
    (t, k) => k.at(197, 134, k.note(72, -21 + 8 * k.swing(t), 30, 'paper', true))
  ),
  wolny: scene(
    'mint',
    item('today', 119, 139, 193),
    nap('cat', 291, 213, 289, 'gold'),
    item('sun', 369, 72, 98)
  ),
  tata: scene(
    'sky',
    item('sofa', 240, 205, 365),
    (t, k) => k.at(198, 166, person(k, t, 'father', 'sleep'), { angle: -16, scale: 0.92 }),
    (t, k) => k.solid('M127 190Q151 178 203 206Q272 194 279 230L280 275H126Z', 'plum', 6),
    pal('boy', 324, 122, 'sit', 269),
    item('ball', 390, 282, 93, 'sway'),
    (t, k) => k.zzz(234, 105, t, { size: 21 })
  ),
  rano: scene(
    'butter',
    item('sun', 341, 112, 155),
    cast('rudek', 136, 236, 'doze'),
    item('coffee', 315, 241, 172, 'rock')
  ),
};
