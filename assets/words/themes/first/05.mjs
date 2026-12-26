import { counter, offer, nap, nail } from './actions.mjs';
import {
  scene,
  timed,
  slide,
  shade,
  item,
  pal,
  cast,
  say,
  point,
  glint,
  rays,
  arrow,
  think,
  raw,
  together,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, box, cream } from './brush.mjs';

export const pictures = {
  głupi: scene(
    'butter',
    pal('son', 224, 208, 'ask'),
    item('shoe', 223, 91, 157, 'rock', 9),
    item('cap', 354, 275, 133, 'rest', 168),
    item('question', 364, 107, 117, 'bounce')
  ),
  córka: scene(
    'rose',
    pal('father', 120, 237, 'beam'),
    pal('daughter', 322, 147, 'wave'),
    item('flower', 246, 284, 84, 'sway'),
    say('heart', 242, 93, 145, [195, 169])
  ),
  różny: scene(
    'sky',
    (t, k) => box(k, 237, 182, 397, 229, 22, 'wood', 9) + rect(k, 237, 174, 367, 186, 16, 'cream'),
    item('key', 102, 163, 126, 'rock', 18),
    item('cable', 236, 170, 135, 'sway', 4, 'teal'),
    item('scissors', 370, 164, 146, 'rest', -12),
    (t, k) => box(k, 236, 300, 108, 24, 8, 'gold', 5)
  ),
  krew: scene('mint', shade(210, 308, 148), item('blood', 190, 175, 264, 'rock', -11), (t, k) =>
    k.at(
      327,
      194 + 9 * k.swing(t, 2),
      k.solid('M-51 3Q-7-63 1-77Q14-50 47 5C77 97-67 97-51 3Z', 'red', 7) +
        k.line('M-31 16L-19-4', cream, 8)
    )
  ),
  'nazywać się': scene(
    'peach',
    pal('dog', 224, 263, 'smile'),
    item('crown', 218, 74, 107, 'sway'),
    (t, k) => k.line('M151 209Q210 249 288 209', 'red', 11) + k.oval(221, 235, 16, 19, 'gold'),
    think('badge', 374, 112, 137, [299, 160])
  ),
  'uczyć się': scene(
    'mint',
    (t, k) =>
      box(k, 240, 172, 430, 284, 25, 'coral', 10) +
      rect(k, 238, 154, 391, 217, 14, 'navy') +
      rect(k, 240, 142, 368, 176, 12, 'sky') +
      k.line('M55 247H420', 'cream', 7),
    slide(-62, 0, item('city', 206, 152, 145)),
    (t, k) => k.line('M217 54V233', 'navy', 10),
    pal('girl', 322, 205, 'read', 272),
    item('openBook', 322, 241, 141, 'rock'),
    item('flag', 102, 146, 101)
  ),
  punkt: scene(
    'sky',
    item('list', 172, 179, 255),
    (t, k) =>
      k.at(
        340,
        173,
        k.oval(0, 0, 81, 81, 'teal') +
          k.oval(0, -5, 74, 74, 'leaf') +
          k.write('+1', 0, -4, 52, cream),
        { scale: 0.84 + 0.16 * k.beat(t, 0.16, 0.68) }
      ),
    glint(391, 107)
  ),
  oznaczać: scene(
    'sky',
    (t, k) =>
      k.path('M-3 243H483V359H-3Z', 'navy') +
      k.line('M0 316H270M273 247V358', cream, 8) +
      k.line('M367 149V268', 'navy', 15),
    item('traffic', 368, 132, 205),
    slide(80, 0, item('car', 79, 234, 201, 'rock')),
    (t, k) =>
      k.at(111, 266, k.motion(0, 0, 62, { tone: 'paper' }), {
        opacity: k.hold(t, 0.1, 0.17, 0.3, 0.43),
      })
  ),
  czarny: scene(
    'butter',
    counter(227),
    item('glass', 365, 206, 132),
    (t, k) => rect(k, 365, 228, 64, 52, 10, 'paper'),
    item('mug', 185, 183, 243, 'rock', 0, '#1c1b27'),
    glint(107, 138)
  ),
  brak: scene(
    'lilac',
    item('oven', 185, 194, 249),
    item('shoe', 179, 205, 124, 'rock', -6),
    pal('boy', 370, 154, 'ask'),
    think('bread', 343, 91, 156, [359, 166])
  ),
  chłopiec: scene(
    'sky',
    pal('boy', 211, 264, 'cheer'),
    item('ball', 356, 261, 123, 'bounce'),
    glint(384, 99)
  ),
  polski: scene(
    'mint',
    item('flag', 180, 132, 215),
    item('dumplings', 304, 231, 256, 'rock'),
    glint(374, 172)
  ),
  szef: scene(
    'peach',
    item('shut', 354, 167, 248),
    pal('chief', 137, 242, 'point'),
    item('briefcase', 232, 265, 131, 'sway')
  ),
  cztery: scene(
    'sky',
    ...['teal', 'gold', 'coral', 'plum'].map((c, i) =>
      together(
        shade(82 + i * 105, 286, 52),
        item('chair', 82 + i * 105, 216, 148, 'rest', 0, c),
        (t, k) =>
          k.at(
            82 + i * 105,
            102,
            k.oval(0, 0, 26, 26, 'paper') + k.write(i + 1, 0, 0, 30, 'navy'),
            { scale: 0.8 + 0.22 * k.beat(t, 0.05 * i, 0.58 + 0.05 * i) }
          )
      )
    )
  ),
  numer: scene(
    'mint',
    (t, k) =>
      k.phone(198, 180, 302, {
        screen:
          each(9, (i) =>
            k.at(
              ((i % 3) - 1) * 41,
              Math.floor(i / 3) * 40 - 41,
              k.oval(
                0,
                0,
                18,
                18,
                k.blend('#d7eaf6', k.colors.gold, k.hold(9 * t - i, 0, 0.16, 0.83, 1))
              ) + k.write(i + 1, 0, 0, 19)
            )
          ) +
          k.oval(0, 82, 14, 14, 'leaf') +
          k.line('M-38-85H33', 'steel', 8),
      }),
    item('receiver', 360, 168, 133, 'rock'),
    point(264, 195, -39, 98, 'szarlotka')
  ),
  prezydent: scene(
    'sky',
    item('city', 344, 190, 228),
    pal('chief', 140, 257, 'talk'),
    (t, k) => k.line('M107 203L170 258', cream, 18) + k.line('M101 211L163 264', 'red', 9),
    item('flag', 355, 74, 108, 'sway')
  ),
  świetny: scene(
    'sky',
    pal('daughter', 144, 213, 'cheer'),
    rays(322, 123, 97, 'gold', 8),
    think('bulb', 324, 124, 206, [228, 153]),
    glint(367, 99)
  ),
  lekarz: scene(
    'mint',
    pal('doctor', 145, 232, 'wave'),
    pal('boy', 329, 158, 'smile'),
    say('heart', 277, 82, 131, [224, 152]),
    (t, k) =>
      k.at(389, 81, k.line('M-24 0H24M0-24V24', 'teal', 17), { scale: 0.93 + 0.06 * k.swing(t, 2) })
  ),
  spać: scene('night', item('moon', 369, 75, 99), nap('cat', 245, 176, 359, 'teal'), (t, k) =>
    k.sparkle(99, 64, 16 + 6 * k.swing(t))
  ),
  broń: scene(
    'lilac',
    (t, k) =>
      box(k, 237, 304, 349, 42, 9, 'wood') + rect(k, 237, 149, 311, 257, 25, '#98d4ec', 0.66),
    item('sword', 205, 163, 232, 'rest', 13),
    item('shield', 309, 203, 141),
    (t, k) =>
      k.line('M111 111L177 49M128 142L219 51', cream, 11, 0.57) +
      k.sparkle(193, 72, 17 * k.beat(t, 0.18, 0.68))
  ),
  ciekawy: scene(
    'night',
    item('moon', 402, 74, 86),
    pal('girl', 152, 219, 'wow', 259),
    counter(236),
    item('newspaper', 225, 229, 148, 'rock', 6),
    item('lamp', 259, 81, 146),
    glint(267, 201)
  ),
  sprawić: scene(
    'rose',
    pal('son', 348, 183, 'cheer'),
    offer('gift', 197, 214, 177),
    item('heart', 285, 88, 102, 'pulse'),
    glint(184, 115)
  ),
  możliwy: scene(
    'lilac',
    item(watch(8), 119, 116, 132),
    item('door', 343, 185, 253),
    slide(90, 0, pal('woman', 119, 155, 'walk')),
    glint(378, 98),
    say('yes', 210, 87, 105, [196, 157])
  ),
  siostra: scene(
    'rose',
    pal('girl', 95, 173, 'point'),
    pal('daughter', 358, 157, 'hold'),
    slide(121, 0, item('shirt', 176, 263, 104, 'sway', 0, 'plum')),
    say('heart', 235, 101, 146, [166, 184])
  ),
  przypominać: scene(
    'peach',
    (t, k) => k.phone(198, 180, 302, { screen: item(watch(7, 0, true), 0, 0, 145, 'rock')(t, k) }),
    item('exclaim', 361, 165, 141, 'bounce'),
    rays(361, 157, 72, 'coral', 7)
  ),
  ruch: scene(
    'sky',
    item('city', 332, 111, 205),
    (t, k) =>
      k.path('M-3 158L200 159L229 211H-3Z', '#afced4') +
      k.line('M-2 158H194', cream, 5) +
      rect(k, 240, 272, 490, 114, 0, '#6683a4') +
      each(6, (i) => k.line(k.d`M${18 + i * 86} 265h43`, cream, 6)),
    slide(-87, 0, item('taxi', 172, 214, 131)),
    slide(108, 0, item('car', 207, 278, 149)),
    slide(99, 0, together(pal('boy', 72, 107, 'walk', 157), item('suitcase', 38, 128, 63, 'rock')))
  ),
  drzwi: scene(
    'peach',
    item('door', 214, 181, 298, 'rest', 0, 'teal'),
    pal('cat', 370, 142, 'talk'),
    item('sound', 371, 120, 67, 'sway')
  ),
  mąż: scene(
    'sky',
    pal('mother', 109, 158, 'smile'),
    pal('husband', 319, 239, 'think'),
    item('ring', 197, 247, 99, 'rock'),
    glint(339, 163, 14),
    think('question', 172, 89, 145, [233, 150])
  ),
  ulica: scene(
    'sky',
    item('house', 98, 128, 165),
    item('tower', 257, 117, 185),
    item('tree', 388, 149, 133),
    (t, k) =>
      rect(k, 240, 269, 480, 91, 0, '#566987') +
      each(5, (i) => k.line(k.d`M${16 + 103 * i} 277h61`, cream, 6)),
    slide(179, 0, item('car', 93, 240, 134, 'rest', 0, 'teal'))
  ),
  pies: scene(
    'mint',
    pal('dog', 174, 269, 'smile'),
    (t, k) => {
      const u = k.hold(t, 0.09, 0.38, 0.72, 0.95);
      return k.at(
        421 - 84 * u,
        221 - 42 * u,
        k.line('M-21-26L26 27', 'paper', 26) +
          each(4, (i) =>
            k.oval(
              (i > 1 ? 1 : -1) * 30 + (i % 2 ? 7 : -7),
              (i > 1 ? 1 : -1) * 30 + (i % 2 ? -7 : 7),
              15,
              15,
              'cream'
            )
          ) +
          k.hand(16, 16, 89, { pose: 'grab', angle: -69, whose: 'teodor' }),
        { angle: 9 * k.swing(t) }
      );
    },
    item('heart', 313, 85, 87, 'pulse')
  ),
  biały: scene(
    'night',
    shade(234, 307, 196),
    item('sofa', 236, 178, 327, 'rest', 0, '#fffefa'),
    glint(83, 103, 23),
    glint(388, 91, 23, 0.31),
    glint(245, 182, 19, 0.17)
  ),
  wykonać: scene(
    'night',
    (t, k) =>
      k.path('M194 0H284L423 311H50Z', '#fff2bc', 0.42) +
      k.oval(241, 310, 191, 24, '#fadb98', 0.61),
    cast('bociana', 224, 243, 'talk'),
    item('note', 112, 137, 98, 'float', -14, 'coral'),
    item('note', 356, 175, 115, 'sway', 15, 'cream'),
    item('star', 363, 77, 76, 'pulse')
  ),
  przyjąć: scene(
    'mint',
    item('door', 327, 184, 243),
    pal('doctor', 298, 177, 'wave'),
    slide(97, 0, pal('son', 67, 145, 'walk')),
    (t, k) => box(k, 105, 95, 89, 79, 12, 'paper', 5) + k.line('M80 91H130M105 67V115', 'teal', 13)
  ),
  dojść: scene(
    'sky',
    item('shop', 365, 165, 208),
    slide(179, -32, pal('woman', 74, 168, 'walk')),
    (t, k) => each(4, (i) => k.oval(63 + i * 37, 313 - i * 6, 10, 5, '#558bad', 0.75)),
    item('pin', 357, 61, 83, 'bounce')
  ),
  miły: scene(
    'butter',
    pal('clerk', 157, 267, 'beam', 324),
    (t, k) => box(k, 151, 306, 287, 95, 9, 'wood') + k.line('M25 260V27H273V260', 'teal', 12),
    say('heart', 360, 114, 167, [222, 143]),
    item('flower', 364, 247, 143, 'sway')
  ),
  wspaniały: scene(
    'sky',
    (t, k) =>
      k.window(239, 176, 264, 208, {
        open: 0.94,
        shutters: 'teal',
        inside: k.sun(67, -57, 29, t) + k.at(-12, 33, raw('mountain', t, k), { scale: 1.28 }),
      }),
    glint(167, 89, 27),
    glint(308, 142, 21, 0.21)
  ),
  milion: scene(
    'lilac',
    item('coins', 237, 218, 216, 'rock'),
    (t, k) => k.write('1 000 000', 236, 72, 58, 'navy'),
    glint(94, 172, 26)
  ),
  długi: scene(
    'mint',
    item('shut', 392, 181, 231),
    ...['girl', 'son', 'woman', 'father', 'gran'].map((name, i) =>
      pal(name, 61 + i * 70, 99 + (i % 2) * 18, 'smile', 306 - i * 5, 1)
    ),
    (t, k) =>
      k.at(163, 110, k.line('M-113 0H89M76-14L89 0L76 14', 'teal', 12), {
        sx: 0.89 + 0.1 * k.swing(t),
      })
  ),
  fakt: scene(
    'sky',
    item('newspaper', 170, 175, 268, 'rest', -8),
    item('alarm', 324, 227, 144, 'rock'),
    item('yes', 329, 101, 117, 'show'),
    glint(107, 73)
  ),
  odpowiedź: scene(
    'peach',
    item('mailbag', 124, 214, 176),
    offer('letter', 274, 164, 179, 1, 'rudek', 111),
    item('plant', 398, 276, 96)
  ),
  rozmowa: scene(
    'rose',
    pal('woman', 114, 175, 'talk'),
    pal('daughter', 348, 138, 'talk'),
    say('words', 133, 73, 146, [134, 168]),
    say('soup', 339, 98, 163, [323, 192]),
    item('clock', 231, 250, 134, 'rock')
  ),
  zająć: scene(
    'sky',
    item('month', 130, 126, 207),
    counter(246),
    (t, k) => box(k, 256, 264, 237, 39, 7, 'wood', 6),
    nail(236, 245)
  ),
  tysiąc: scene(
    'butter',
    item('list', 131, 185, 217, 'rock', -9),
    (t, k) => k.write('1000', 337, 125, 65, 'navy'),
    item('hourglass', 344, 247, 124, 'sway')
  ),
  zginąć: timed(
    4200,
    0.245,
    scene(
      'mint',
      item('desk', 233, 227, 319),
      slide(35, 73, item('pen', 190, 93, 142, 'rest', 57)),
      (t, k) => box(k, 231, 195, 248, 89, 9, 'wood') + box(k, 230, 188, 77, 14, 7, 'gold'),
      item('question', 355, 74, 106, 'pulse')
    )
  ),
  ostatnio: scene(
    'sky',
    item('week', 144, 126, 231),
    pal('father', 363, 186, 'think', 242),
    counter(234),
    item('salad', 139, 231, 141),
    item('pizza', 354, 248, 126, 'rock', 32)
  ),
  powrót: scene(
    'peach',
    item('mailbag', 114, 207, 167),
    slide(
      -78,
      0,
      together(pal('father', 378, 178, 'walk'), item('suitcase', 315, 273, 102, 'rock'))
    ),
    think('palm', 372, 77, 142, [333, 135])
  ),
  lecieć: scene(
    'sky',
    item('sun', 98, 68, 87),
    (t, k) => k.cloud(85 + 21 * k.swing(t), 243, 121) + k.cloud(361, 278, 164),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.48, 0.7, 0.95);
      return (
        item('plane', 152 + 112 * u, 211 - 94 * u, 256, 'rest', -14)(t, k) +
        k.motion(42 + 118 * u, 222 - 98 * u, 74, { tone: 'paper', angle: -18 })
      );
    }
  ),
  gadać: scene(
    'peach',
    item('stairs', 230, 226, 239),
    pal('gran', 111, 154, 'talk'),
    pal('mother', 304, 128, 'talk', 189),
    say('words', 125, 89, 128, [147, 176]),
    item('pan', 401, 278, 120, 'rock'),
    (t, k) => k.steam(409, 209, t, { size: 41 })
  ),
  język: scene(
    'sky',
    item('globe', 234, 213, 212),
    say('words', 101, 98, 131, [169, 173], 'blue'),
    say('words', 369, 85, 136, [315, 156], 'plum'),
    item('sound', 231, 64, 78, 'sway', 0, 'coral')
  ),
  klasa: scene(
    'mint',
    (t, k) =>
      box(k, 244, 99, 357, 155, 8, 'wood') +
      rect(k, 243, 99, 337, 139, 5, 'pine') +
      k.line('M98 116L140 63L182 116ZM222 61h57v57h-57ZM315 74l68 45', cream, 6),
    ...['girl', 'boy', 'daughter'].map((name, i) => pal(name, 108 + 131 * i, 119, 'wave', 280)),
    counter(258),
    ...['coral', 'plum', 'teal'].map((tone, i) =>
      item('book', 108 + i * 131, 286, 67, 'rest', 74, tone)
    )
  ),
  rodzaj: scene(
    'butter',
    (t, k) => k.path('M238 0H480V360H238Z', 'navy') + k.line('M238 0V360', 'paper', 7),
    item('clock', 119, 93, 128),
    slide(63, 0, pal('boy', 67, 147, 'run')),
    item('moon', 371, 93, 87),
    nap('daughter', 356, 226, 202, 'pink')
  ),
  pięć: scene(
    'lilac',
    ...[
      [144, 103],
      [313, 103],
      [72, 245],
      [237, 245],
      [398, 245],
    ].map(([x, y], i) => (t, k) => {
      const turn = k.after(t, 0.16 * i);
      return item('star', x, y, 117, 'bounce')(turn, k);
    })
  ),
  wczoraj: scene(
    'dusk',
    item('yesterday', 129, 150, 192),
    arrow(289, 180, 215, 180, -5, 'plum', 10),
    item('today', 368, 151, 164),
    item('moon', 116, 269, 103, 'float'),
    item('sun', 363, 273, 104)
  ),
  świetnie: scene(
    'mint',
    cast('teodor', 156, 198, 'write', 260),
    counter(212),
    item('letter', 266, 224, 127),
    item('star', 338, 129, 136, 'show'),
    glint(378, 106)
  ),
  przeciwko: scene(
    'sky',
    pal('girl', 98, 139, 'angry'),
    pal('boy', 236, 147, 'angry'),
    pal('father', 378, 165, 'angry'),
    (t, k) =>
      k.line('M151 271V105M321 264V105', 'wood', 8) + box(k, 235, 96, 274, 112, 15, 'paper', 7),
    item('paint', 232, 89, 97),
    item('stop', 232, 97, 128, 'show')
  ),
};
