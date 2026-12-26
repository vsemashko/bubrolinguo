import { person } from './cast.mjs';
import { counter, nap, offer } from './actions.mjs';
import {
  scene,
  ground,
  together,
  slide,
  fade,
  shade,
  item,
  pal,
  cast,
  say,
  think,
  dream,
  point,
  glint,
  rays,
  arrow,
  choose,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, cream, box } from './brush.mjs';

export const pictures = {
  bez: scene(
    'sky',
    item('wardrobe', 134, 180, 271),
    item('list', 359, 187, 172),
    item('no', 360, 181, 137, 'show')
  ),
  praca: scene(
    'mint',
    item('tower', 350, 166, 264),
    slide(
      104,
      0,
      together(pal('woman', 93, 192, 'walk'), item('briefcase', 139, 274, 91, 'sway', 4))
    ),
    item('clock', 121, 83, 115, 'rest', 0, 'teal')
  ),
  oko: scene(
    'peach',
    item('eye', 239, 177, 359),
    (t, k) =>
      k.line('M103 101Q201 27 311 72', '#6e3128', 14) +
      k.sparkle(190, 153, 16 * k.beat(t, 0.12, 0.54))
  ),
  przed: scene(
    'butter',
    pal('daughter', 210, 221, 'read', 267),
    counter(235),
    item('openBook', 205, 245, 206),
    think('list', 359, 100, 147, [291, 144]),
    item('pen', 385, 252, 116, 'rock', 20)
  ),
  nigdy: scene(
    'night',
    pal('boy', 135, 224, 'no', 277),
    counter(244),
    item(watch(8), 333, 114, 169),
    offer('pizza', 288, 241, 129, 1, 'szarlotka', 78),
    say('no', 182, 65, 112, [182, 137])
  ),
  tutaj: scene('lilac', item('list', 200, 189, 304), point(240, 270, -73, 142, 'teodor'), (t, k) =>
    k.line('M139 274H232', 'red', 6, 0.75 + 0.2 * k.swing(t, 3))
  ),
  właśnie: scene(
    'sky',
    item('landscape', 166, 147, 211),
    item('rain', 359, 100, 160),
    pal('woman', 255, 197, 'ask'),
    item('bucket', 363, 270, 115, 'rock'),
    glint(102, 156, 22),
    glint(223, 87, 18, 0.23)
  ),
  zawsze: scene(
    'mint',
    item('shop', 391, 185, 159),
    ...['son', 'girl', 'boy'].map((name, i) =>
      slide(24, 0, pal(name, 67 + 93 * i, 129, 'walk', 309, 1))
    ),
    (t, k) =>
      k.at(
        142,
        90,
        k.arrow(-81, 12, 85, 11, { bend: 100, width: 11, tone: 'blue' }) +
          k.arrow(85, 28, -80, 29, { bend: 57, width: 11, tone: 'blue' }),
        { angle: 6 * k.swing(t) }
      )
  ),
  pani: scene(
    'peach',
    pal('clerk', 244, 211, 'wave', 275),
    (t, k) => k.line('M42 252V39H437V252', 'teal', 15),
    counter(232),
    (t, k) => box(k, 102, 105, 73, 71, 16, 'teal', 5) + k.write('3', 102, 101, 39, 'paper'),
    offer('letter', 273, 272, 124, 1, 'szarlotka', 89)
  ),
  jako: scene(
    'sky',
    shade(234, 311, 184),
    item('chair', 227, 182, 285),
    item('coat', 213, 170, 169, 'rock', -6),
    item('shirt', 251, 208, 156, 'rest', 9, 'coral'),
    item('cap', 157, 105, 120, 'sway', -19),
    think('wardrobe', 367, 83, 145, [310, 151])
  ),
  pod: scene(
    'mint',
    item('shut', 240, 124, 224),
    (t, k) => k.path('M-3 238H483V359H-3Z', 'wood'),
    item('key', 239, 291, 141, 'rest', 27),
    (t, k) => {
      const lift = k.hold(t, 0.12, 0.41, 0.7, 0.94);
      return (
        k.path(
          k.d`M83 218H396L448 ${323 - lift * 43}Q240 ${343 - lift * 95} 27 ${323 - lift * 43}Z`,
          'teal'
        ) +
        k.line(
          k.d`M81 234L66 ${313 - lift * 42}Q240 ${327 - lift * 93} 414 ${313 - lift * 42}L397 234`,
          cream,
          6,
          0.74
        )
      );
    },
    fade(0.13, 0.3, 0.79, 0.94, arrow(90, 311, 159, 302, 19))
  ),
  rozumieć: scene(
    'butter',
    pal('woman', 100, 186, 'talk'),
    pal('son', 364, 176, 'yes'),
    say('words', 162, 70, 153, [144, 171]),
    think('yes', 327, 82, 135, [342, 156])
  ),
  wiele: scene(
    'lilac',
    shade(233, 299, 202),
    ...[4, 3, 2, 1].flatMap((n, row) =>
      Array.from({ length: n }, (_, i) =>
        item(
          'donut',
          240 + (i - (n - 1) / 2) * 95,
          254 - row * 58,
          118,
          row === 3 ? 'bounce' : 'rest'
        )
      )
    )
  ),
  osoba: scene(
    'rose',
    pal('woman', 106, 178, 'point', 267),
    pal('man', 377, 182, 'hold', 267),
    counter(239),
    item('birthday', 239, 235, 137),
    arrow(76, 35, 97, 67, 0, 'blue')
  ),
  rzecz: scene(
    'butter',
    shade(227, 300, 182),
    item('car', 243, 223, 297),
    item('suitcase', 286, 101, 107),
    item('gift', 181, 109, 91, 'rest', -8),
    point(212, 69, 154, 92, 'teodor')
  ),
  stać: scene(
    'sky',
    item('traffic', 392, 123, 168),
    item('car', 230, 205, 182),
    item('taxi', 78, 226, 116),
    (t, k) => k.line('M0 271H480', cream, 8),
    slide(117, 0, (t, k) =>
      k.at(
        82,
        309,
        k.path('M-34 2Q21-1 26-28Q40-24 34 8H-32Z', 'leaf') +
          k.oval(29, -27, 11, 11, 'leaf') +
          k.oval(34, -29, 3, 3, 'navy') +
          k.line('M27-34l-7-10M34-34l3-12', 'pine', 4) +
          k.oval(-5, -14, 22, 22, 'orange') +
          k.line('M-5-14Q-2-2 6-14Q10-29-9-26Q-26-20-11 0', 'wood', 4),
        { angle: 2 * k.swing(t) }
      )
    )
  ),
  naprawdę: scene(
    'peach',
    pal('girl', 143, 222, 'wow'),
    item(watch(5, 0, true), 330, 175, 230),
    item('yes', 385, 252, 116, 'show'),
    item('sun', 260, 66, 79)
  ),
  przy: scene(
    'night',
    item('closedFridge', 244, 167, 267),
    pal('girl', 95, 138, 'talk'),
    pal('son', 383, 146, 'talk'),
    say('words', 86, 105, 129, [111, 188]),
    say('words', 389, 94, 117, [387, 180])
  ),
  prawda: scene(
    'rose',
    item('bin', 206, 232, 189),
    item('cake', 206, 142, 154),
    slide(141, -56, item('newspaper', 208, 152, 183, 'rock', 15)),
    slide(70, 0, item('lens', 135, 162, 165, 'sway')),
    glint(214, 124)
  ),
  nikt: scene(
    'mint',
    item('plate', 241, 222, 238, 'rest'),
    item('question', 239, 99, 148, 'sway'),
    pal('son', 89, 131, 'ask'),
    pal('daughter', 396, 128, 'ask'),
    (t, k) => each(6, (i) => k.oval(209 + 11 * i, 228 + 8 * k.swing(i / 6), 4, 4, 'wood'))
  ),
  koniec: scene(
    'sky',
    ...['son', 'girl', 'father', 'man'].map((who, i) =>
      pal(who, 72 + 111 * i, i > 1 ? 160 : 120, 'smile', 306, -1)
    ),
    arrow(394, 45, 405, 117, 5),
    say('question', 302, 93, 105, [346, 170])
  ),
  świat: scene('sky', shade(233, 314, 162), item('globe', 234, 176, 292), (t, k) =>
    k.at(234, 176, k.at(0, -126, item('plane', 0, 0, 85)(t, k)), { angle: 360 * t })
  ),
  dziękować: scene(
    'lilac',
    pal('man', 104, 202, 'wave'),
    say('heart', 207, 73, 155, [163, 162]),
    slide(-66, 0, item('letter', 369, 193, 170)),
    item('cake', 365, 259, 155)
  ),
  dzięki: scene(
    'mint',
    (t, k) =>
      k.path('M0 180Q243 120 480 171V360H0Z', 'leaf') +
      k.path('M0 273C189 228 284 300 480 204V279Q279 356 0 338Z', 'cream'),
    item('tree', 380, 165, 141),
    item('house', 300, 174, 113),
    slide(91, -13, item('car', 181, 270, 169, 'rock')),
    think('map', 114, 106, 177, [171, 189])
  ),
  wrócić: scene(
    'peach',
    item('house', 116, 188, 225),
    slide(-88, 0, together(pal('girl', 392, 160, 'walk'), item('plant', 335, 274, 84, 'sway'))),
    arrow(411, 91, 220, 95, 55, 'teal')
  ),
  dużo: scene(
    'butter',
    item('clock', 240, 188, 226),
    ...[
      [87, 93],
      [411, 132],
      [80, 257],
      [385, 271],
    ].map(([x, y], i) =>
      item('clock', x, y, i % 2 ? 109 : 124, 'float', i * 16, i % 2 ? 'plum' : 'teal')
    )
  ),
  pomóc: scene(
    'sky',
    pal('mother', 131, 231, 'hold'),
    pal('son', 347, 165, 'hold'),
    item('plate', 243, 212, 130, 'sway', 24),
    item('heart', 289, 96, 98, 'pulse'),
    (t, k) => k.at(240, 318, k.table(0, 29, 443, 53, { tone: 'teal' }))
  ),
  wyglądać: scene(
    'peach',
    pal('man', 132, 221, 'think'),
    item('photo', 336, 185, 235, 'rest', 6),
    (t, k) => k.at(339, 167, pal('man', 0, 121, 'sad', 63)(t, k), { angle: 6 })
  ),
  albo: scene(
    'sky',
    (t, k) => k.path('M238 0H480V360H238Z', 'navy') + k.line('M238 0V360', 'paper', 11),
    item('sun', 106, 89, 101),
    slide(48, 0, pal('boy', 76, 161, 'run')),
    nap('boy', 363, 222, 204, 'plum'),
    item('moon', 417, 85, 76)
  ),
  niż: scene(
    'sky',
    pal('dog', 101, 151, 'smile'),
    pal('son', 372, 153, 'think'),
    ...[0, 1, 2].map((i) => item('photo', 65 + 44 * i, 99, 84, 'sway', -15 + i * 13)),
    item('photo', 370, 95, 94, 'float'),
    (t, k) => k.line('M211 147L271 189L211 231', 'plum', 18)
  ),
  znać: scene(
    'butter',
    pal('woman', 120, 217, 'yes'),
    think('map', 275, 100, 167, [194, 135]),
    item('house', 368, 194, 163),
    slide(76, 0, item('car', 225, 272, 132))
  ),
  wielki: scene(
    'rose',
    item('sofa', 253, 158, 379),
    pal('boy', 70, 107, 'wow'),
    arrow(106, 45, 144, 99, 10)
  ),
  u: scene(
    'mint',
    item('mirror', 369, 155, 227),
    item('chair', 144, 232, 189),
    pal('daughter', 144, 164, 'sit', 267),
    pal('man', 329, 206, 'point'),
    (t, k) => item('scissors', 224, 191 + 5 * k.swing(t, 3), 108, 'rock', -65)(t, k),
    glint(192, 147)
  ),
  znaleźć: scene(
    'butter',
    shade(219, 274, 207),
    item('remote', 110, 178, 161, 'rest', -24, 'plum'),
    item('remote', 241, 160, 197, 'bounce'),
    item('remote', 358, 180, 163, 'rest', 21, 'teal'),
    item('lens', 256, 155, 202, 'sway'),
    glint(191, 88)
  ),
  problem: scene(
    'sky',
    item('lift', 335, 182, 242),
    pal('woman', 113, 207, 'sad'),
    item('birthday', 163, 262, 123),
    item('no', 337, 193, 113, 'pulse'),
    say('exclaim', 185, 81, 120, [153, 136])
  ),
  zobaczyć: scene(
    'mint',
    pal('mother', 133, 193, 'wow'),
    (t, k) =>
      k.at(
        323,
        185,
        k.solid(
          'M-35-85Q-11-25-49-9C-118 41-53 95 0 100Q93 96 76 24Q72 1 43-12Q12-29 34-85Z',
          'blue',
          6
        ) +
          k.oval(0, -85, 41, 9, 'navy') +
          k.line('M-43 14Q-62 29-54 52', cream, 8)
      ),
    item('tag', 390, 195, 119, 'sway', 13),
    glint(276, 168),
    say('exclaim', 171, 74, 114, [174, 163])
  ),
  kilka: scene(
    'lilac',
    shade(232, 296, 189),
    item('pillow', 185, 230, 200, 'rest', 3),
    item('pillow', 211, 151, 192, 'bounce', -6),
    item('clock', 332, 195, 146, 'rest', 5, 'coral')
  ),
  mały: scene(
    'rose',
    item('pan', 127, 185, 237),
    item('pan', 359, 258, 108, 'rock'),
    arrow(382, 87, 356, 193, 18, 'plum'),
    shade(360, 308, 70)
  ),
  duży: scene(
    'mint',
    item('bag', 307, 172, 286),
    item('bag', 87, 256, 101, 'sway'),
    arrow(74, 83, 201, 109, 22, 'blue')
  ),
  kobieta: scene(
    'peach',
    (t, k) =>
      each(6, (i) =>
        k.at(
          257 + 31 * i,
          220,
          box(k, 0, 0, 29, 181, 5, 'wood', 4) +
            rect(
              k,
              0,
              8,
              28,
              165,
              5,
              'teal',
              i < 3 ? 0.93 : i === 3 ? k.hold(t, 0.1, 0.4, 0.7, 0.96) : 0
            )
        )
      ),
    pal('woman', 136, 212, 'point'),
    item('paint', 210, 271, 102, 'rest', 0, 'teal'),
    (t, k) =>
      k.at(222, 213, k.line('M-29 12L27-13', 'navy', 10) + box(k, 29, -17, 25, 34, 4, 'teal', 3), {
        angle: 19 * k.swing(t, 3),
      })
  ),
  trochę: scene(
    'butter',
    counter(257),
    item('coffee', 147, 200, 198),
    (t, k) =>
      k.at(
        328,
        172,
        box(k, 0, 9, 119, 204, 23, 'sky', 6) +
          rect(k, 0, 6, 104, 181, 14, 'paper') +
          box(k, 0, 74, 104, 41, 9, 'wood', 3) +
          k.oval(0, 51, 52, 10, '#773926') +
          k.line('M-37-64V19', '#ffffff', 9),
        { angle: 4 * k.swing(t) }
      ),
    glint(288, 109)
  ),
  żaden: scene(
    'sky',
    (t, k) =>
      box(k, 236, 190, 377, 266, 16, 'paper', 8) +
      each(3, (i) => k.line(k.d`M96 ${130 + i * 67}h275`, 'steel', 5)),
    ...['teal', 'red', 'navy'].flatMap((c, i) => [
      item('pen', 117 + i * 112, 151, 154, 'rest', -21, c),
      item('no', 87 + i * 112, 248, 61, 'show'),
    ])
  ),
  daleko: scene(
    'sky',
    item('tower', 66, 102, 105),
    item('road', 254, 212, 296, 'rest', -29),
    pal('mother', 401, 181, 'think'),
    arrow(334, 96, 126, 60, 37, 'red')
  ),
  wyjść: scene(
    'butter',
    item('door', 123, 181, 275),
    slide(
      141,
      0,
      together(pal('woman', 151, 202, 'walk'), item('briefcase', 201, 267, 83, 'rock'))
    ),
    arrow(224, 56, 389, 67, 15, 'teal')
  ),
  czekać: scene(
    'lilac',
    item('bench', 130, 268, 220),
    pal('boy', 116, 163, 'sit', 271),
    item('clock', 334, 131, 175),
    item('flower', 360, 264, 108, 'sway')
  ),
  drugi: choose('sky', ['pancake', 'pancake', 'pancake'], 1),
  można: scene(
    'mint',
    item('sofa', 236, 178, 327),
    pal('cat', 219, 147, 'sleep', 246),
    say('yes', 391, 83, 118, [338, 133]),
    glint(389, 147)
  ),
  stan: scene(
    'butter',
    shade(168, 275, 166),
    item('car', 169, 202, 287),
    glint(223, 153),
    pal('chief', 386, 145, 'sad'),
    think('hammer', 354, 86, 139, [373, 161])
  ),
  pisać: scene(
    'rose',
    item('openBook', 206, 195, 298, 'rest', -8),
    (t, k) =>
      item(
        'pen',
        246 + 86 * k.hold(t, 0.1, 0.64, 0.79, 1),
        127 + 9 * k.swing(t, 8),
        191,
        'rest',
        8
      )(t, k),
    item('rain', 380, 258, 106)
  ),
  aby: scene(
    'dusk',
    item(watch(5, 0, true), 368, 111, 157),
    pal('woman', 126, 201, 'sleep', 269),
    counter(242),
    item('coffee', 260, 215, 164),
    item('sun', 260, 74, 91)
  ),
  zły: scene(
    'rose',
    pal('father', 148, 244, 'angry'),
    item('alarm', 342, 211, 182),
    rays(340, 142, 60, 'red'),
    item('bolt', 230, 66, 78, 'rock')
  ),
  ostatni: choose('night', ['film', 'film', 'film'], 2, ['blue', 'teal', 'red']),
  więcej: scene(
    'sky',
    item('parcel', 109, 234, 143),
    arrow(182, 185, 259, 185, 8),
    ...[
      [292, 229],
      [398, 231],
      [345, 139],
    ].map(([x, y], i) => item('parcel', x, y, 128, i === 2 ? 'bounce' : 'rest'))
  ),
  stary: scene(
    'butter',
    item('bike', 204, 197, 345, 'rock', 4, 'wood'),
    item('sound', 391, 92, 90, 'sway', 15, 'wine'),
    (t, k) => k.line('M145 145l19 11l-20 8l15 9', '#883d23', 7)
  ),
  sposób: scene(
    'mint',
    item('shut', 91, 194, 196),
    pal('grandpa', 211, 167, 'think'),
    think('bulb', 260, 82, 141, [239, 151]),
    item('table', 355, 246, 153),
    item('cookie', 347, 176, 77, 'rock')
  ),
  wszyscy: scene(
    'peach',
    ...['boy', 'mother', 'gran', 'man', 'son'].map((name, i) =>
      pal(name, 61 + i * 89, i === 2 ? 164 : 118, 'beam', 311)
    ),
    (t, k) => k.line('M37 145V123Q243 72 443 123V145', 'blue', 8),
    item('yes', 238, 55, 78, 'show')
  ),
  potrzebować: dream('dusk', 'father', 'palm', 'sad', 'suitcase'),
  lubić: scene(
    'sky',
    (t, k) =>
      k.window(229, 161, 194, 190, {
        open: 0.82,
        inside: k.at(0, 26, person(k, t, 'girl', 'beam'), { scale: 0.85 }),
      }),
    (t, k) => k.rain(t, { count: 25 }),
    item('heart', 383, 93, 102, 'pulse')
  ),
  żyć: scene(
    'mint',
    (t, k) => k.path('M0 292Q220 207 480 271V360H0Z', 'leaf'),
    pal('gran', 157, 217, 'cheer'),
    item('flower', 330, 251, 138, 'sway'),
    item('sun', 361, 81, 125),
    (t, k) =>
      k.bird(265, 166 + 14 * k.swing(t), 69, { tone: 'coral', wing: 0.5 + 0.5 * k.swing(t, 4) })
  ),
  miasto: scene(
    'sky',
    item('city', 234, 161, 308),
    slide(145, 0, item('taxi', 88, 294, 135)),
    item('tree', 414, 261, 116)
  ),
  rodzina: scene(
    'rose',
    pal('mother', 119, 218, 'smile'),
    pal('father', 366, 228, 'smile'),
    pal('son', 196, 142, 'cheer', 323),
    pal('daughter', 285, 130, 'wave', 329),
    item('heart', 238, 86, 120, 'pulse')
  ),
  pracować: scene(
    'sky',
    item('plant', 377, 167, 162),
    pal('man', 175, 217, 'read', 251),
    counter(238),
    item('laptop', 215, 227, 139),
    item('coffee', 336, 240, 98)
  ),
  kochać: scene(
    'rose',
    item('heart', 239, 131, 171, 'pulse'),
    pal('daughter', 97, 184, 'beam'),
    pal('son', 383, 185, 'beam'),
    glint(333, 66)
  ),
  dlatego: scene(
    'butter',
    cast('teodor', 118, 213, 'rest'),
    item('today', 325, 170, 212),
    slide(-37, 54, item('gift', 362, 119, 78)),
    glint(356, 102)
  ),
  lub: scene(
    'lilac',
    item('door', 128, 204, 201),
    (t, k) =>
      k.door(356, 298, 180, {
        tone: 'teal',
        room: 'day',
        open: 1 - k.hold(t, 0.12, 0.37, 0.72, 0.98),
      }),
    item('or', 238, 107, 108, 'sway')
  ),
  dostać: scene(
    'sky',
    rays(206, 184, 99, 'gold', 7),
    pal('son', 347, 187, 'cheer'),
    offer('drum', 210, 214, 178)
  ),
  przyjść: scene(
    'butter',
    item('door', 336, 182, 251),
    slide(83, -2, together(pal('girl', 136, 198, 'walk'), item('bouquet', 196, 254, 89, 'rock'))),
    arrow(66, 73, 176, 75, 42, 'teal')
  ),
  droga: scene(
    ground('mint', 0),
    item('road', 226, 188, 381),
    item('tree', 390, 82, 133),
    item('tree', 79, 173, 152),
    slide(20, -32, item('car', 229, 239, 124, 'rock'))
  ),
  nad: scene(
    'peach',
    item('table', 240, 249, 245),
    item('lamp', 240, 87, 180, 'sway'),
    arrow(87, 130, 142, 91, 5, 'teal')
  ),
  zabić: scene(
    'night',
    item('snow', 102, 84, 119, 'float'),
    (t, k) =>
      k.plant(241, 317, 239, { droop: k.hold(t, 0.08, 0.39, 0.78, 0.96) }) +
      k.snow(t, { count: 27 }),
    (t, k) =>
      k.at(
        331,
        203 + 72 * k.hold(t, 0.12, 0.43, 0.78, 0.96),
        k.oval(0, 0, 31, 29, 'red') + k.line('M-14-19L0-28L14-19', 'leaf', 8),
        { angle: 37 * k.swing(t) }
      )
  ),
  grać: scene(
    'butter',
    pal('gran', 124, 224, 'beam', 259),
    pal('girl', 357, 176, 'wow', 252),
    (t, k) =>
      k.oval(239, 280, 261, 87, 'wood') +
      k.oval(239, 271, 251, 79, 'teal') +
      k.oval(239, 268, 220, 55, 'pine', 0.62),
    item('cards', 144, 207, 117, 'rock', -6),
    item('cards', 344, 232, 108, 'sway', 17),
    slide(44, 55, item('cards', 194, 219, 94, 'rest', 53))
  ),
  trzy: scene(
    'peach',
    shade(242, 282, 199),
    ...[0, 1, 2].map((i) => (t, k) => {
      const x = 92 + 149 * i;
      const on = k.after(t, i * 0.22);
      return (
        k.burst(x, 164, 62, k.span(on, 0.04, 0.56), { tone: 'orange', width: 5 }) +
        item('bulb', x, 185, 151, 'sway', i * 8 - 8)(on, k)
      );
    })
  ),
  wziąć: scene(
    'sky',
    item('rain', 88, 100, 131),
    slide(
      78,
      -73,
      together(item('coat', 213, 222, 211), (t, k) =>
        k.hand(254, 165, 94, { angle: -116, whose: 'rudek', pose: 'grab' })
      )
    )
  ),
  godzina: scene('mint', shade(238, 320, 154), (t, k) =>
    k.clock(235, 178, 139, {
      time: 3 + k.hold(t, 0.08, 0.62, 0.86, 1),
      since: 3,
      tone: 'blue',
      numerals: true,
    })
  ),
  ważny: scene(
    'butter',
    rays(239, 153, 116, 'orange'),
    item('envelope', 231, 193, 287),
    item('exclaim', 361, 98, 126, 'rock')
  ),
  szkoła: scene(
    'sky',
    item('school', 252, 155, 294),
    item('backpack', 113, 249, 146, 'rock'),
    item('tree', 415, 227, 138)
  ),
  słuchać: scene(
    'peach',
    pal('daughter', 347, 198, 'wave'),
    item('candy', 128, 180, 167, 'rock'),
    (t, k) =>
      each(3, (i) =>
        k.at(191 + i * 24, 176, k.line('M0-29Q32 0 0 29', 'plum', 7), {
          opacity: k.hold(t, 0.1 + i * 0.11, 0.23 + i * 0.11, 0.67, 0.95),
        })
      )
  ),
  ojciec: scene(
    'sky',
    pal('father', 158, 251, 'hold'),
    pal('daughter', 350, 149, 'beam'),
    item('hammer', 76, 207, 113, 'rock', -25),
    glint(42, 154)
  ),
  jechać: scene(
    'mint',
    slide(74, 0, together(item('car', 192, 206, 334), item('suitcase', 198, 65, 112, 'rock'))),
    (t, k) => k.motion(89 + 21 * k.swing(t), 209, 55, { tone: '#419590' })
  ),
  dziś: scene(
    'mint',
    item('today', 213, 178, 304),
    item('apple', 337, 248, 142, 'bounce'),
    item('sun', 375, 78, 95)
  ),
  zdjęcie: scene(
    'lilac',
    item('photo', 188, 175, 267, 'rest', -8),
    item('camera', 342, 237, 184, 'rock', 8)
  ),
  oczywiście: scene(
    'sky',
    cast('dzejson', 149, 238, 'glad'),
    say('yes', 337, 125, 212, [234, 162]),
    item('star', 370, 261, 112, 'bounce')
  ),
  pamiętać: scene(
    'peach',
    pal('woman', 118, 219, 'think'),
    think('phone', 318, 117, 203, [184, 129]),
    item('lock', 303, 252, 113),
    item('question', 388, 237, 91, 'pulse')
  ),
  pomoc: scene(
    'mint',
    (t, k) =>
      k.path('M0 0H480V294H0Z', 'cream') +
      each(3, (i) =>
        k.at(
          57 + i * 111,
          148,
          rect(k, 0, 0, 108, 297, 3, 'sky') +
            each(4, (j) => k.sparkle(0, -97 + 66 * j, 15, 'paper'))
        )
      ),
    pal('girl', 139, 187, 'point'),
    pal('boy', 361, 184, 'hold'),
    (t, k) =>
      k.at(261, 178, rect(k, 0, 0, 68, 227, 6, 'teal') + k.line('M0-94V91', cream, 7), {
        angle: 6 * k.swing(t),
      })
  ),
  niech: scene(
    'sky',
    pal('boy', 160, 218, 'beam', 275),
    counter(244),
    item('soup', 164, 237, 157),
    item('phone', 359, 186, 215),
    item('sound', 431, 108, 66, 'pulse')
  ),
  ile: scene(
    'lilac',
    ...[0, 1, 2, 3].map((i) => item('cookie', 100 + i * 94, 235, 114, 'sway')),
    item('question', 236, 93, 125, 'bounce')
  ),
  wtedy: scene(
    'peach',
    item('photo', 214, 171, 287, 'rest', -9),
    pal('son', 205, 150, 'wave', 224),
    item('tram', 363, 248, 161, 'rock')
  ),
  pieniądze: scene(
    'mint',
    shade(230, 300, 184),
    item('money', 198, 172, 268, 'sway'),
    item('coins', 327, 220, 158, 'bounce')
  ),
  szybko: scene(
    'sky',
    (t, k) => {
      const u = k.hold(t, 0.1, 0.38, 0.76, 0.97);
      // The line meets the running boy's right hand throughout his stride.
      const step = k.swing(t, 7);
      const arm = ((18 - 45 * step) * Math.PI) / 180;
      const gripX = 77 + 85 * u + 0.62 * (30 + 37 * Math.sin(arm));
      const gripY =
        253 + 0.62 * (19 + 37 * Math.cos(arm) + 2 * k.swing(t, 2, 77 / 2800) - 5 * Math.abs(step));
      return (
        k.cloud(318 - 81 * k.swing(t), 83, 121) +
        k.path('M0 274Q231 183 480 261V360H0Z', 'leaf') +
        k.line(
          k.d`M${gripX} ${gripY}Q${180 + 93 * u} 218 ${245 + 122 * u} ${151 - 40 * u}`,
          'navy',
          3
        ) +
        item('kite', 245 + 122 * u, 151 - 40 * u, 191, 'sway', 19)(t, k) +
        k.motion(161 + 111 * u, 146 - 40 * u, 74, { angle: -20, tone: 'blue' })
      );
    },
    slide(85, 0, pal('son', 77, 124, 'run'))
  ),
};
