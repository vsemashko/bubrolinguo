import { person } from './cast.mjs';
import { counter, nap, offer } from './actions.mjs';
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
  point,
  glint,
  rays,
  arrow,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, box, cream } from './brush.mjs';

export const pictures = {
  trzeba: scene(
    'sky',
    item('tap', 119, 103, 184),
    item('bucket', 155, 266, 141),
    (t, k) => k.oval(144, 314, 102 + 35 * k.hold(t, 0.1, 0.4, 0.7, 0.95), 15, 'blue', 0.36),
    pal('man', 348, 185, 'wow'),
    say('phone', 297, 75, 128, [330, 149]),
    item('exclaim', 424, 164, 64, 'rock')
  ),
  późno: scene(
    'night',
    item('moon', 102, 79, 107),
    item(watch(11, 54), 316, 142, 255),
    pal('chief', 137, 173, 'sleep'),
    (t, k) => k.zzz(211, 225, t, { size: 20 })
  ),
  dziewczyna: scene(
    'butter',
    pal('daughter', 230, 257, 'wave'),
    item('phone', 343, 201, 146, 'sway', 13),
    item('bag', 101, 253, 115)
  ),
  potem: scene(
    'lilac',
    pal('mother', 202, 219, 'smile', 271),
    counter(236),
    item('coffee', 123, 219, 127),
    offer('mug', 317, 223, 131, 1, 'szarlotka', 107),
    (t, k) => k.write('2', 308, 227, 29, 'paper')
  ),
  mama: scene(
    'rose',
    pal('mother', 172, 245, 'wave', 315, -1),
    pal('son', 329, 142, 'hold'),
    item('receiver', 91, 177, 88, 'rock', 18),
    item('heart', 339, 93, 105, 'pulse'),
    item('cake', 329, 272, 79)
  ),
  // In the example the god of the sea lives under the waves.
  bóg: scene(
    'sky',
    (t, k) =>
      k.path(k.d`M0 64Q88 ${48 + 12 * k.swing(t, 2)} 175 66T480 56V360H0Z`, 'teal') +
      each(8, (i) => {
        const f = k.after(t, i / 8);
        return k.oval(
          41 + i * 54,
          307 - 231 * f,
          8,
          8,
          cream,
          0.32 * k.hold(f, 0.01, 0.1, 0.76, 1)
        );
      }),
    pal('grandpa', 211, 221, 'beam'),
    item('crown', 211, 78, 105),
    (t, k) =>
      k.at(
        344,
        202,
        k.line('M0 96V-90M-41-82V-39Q0 21 41-39V-82', 'gold', 11) +
          each(3, (i) => k.at((i - 1) * 41, -84, k.path('M-16 0L0-28L16 0Z', 'gold'))),
        { angle: 7 * k.swing(t) }
      ),
    item('fish', 80, 215, 119, 'float')
  ),
  pewnie: scene(
    'sky',
    item('washer', 147, 178, 275),
    item('phone', 151, 202, 101, 'spin'),
    think('question', 371, 103, 159, [266, 166])
  ),
  tyle: scene(
    'lilac',
    pal('woman', 115, 171, 'ask', 263),
    counter(243),
    item('laptop', 305, 200, 215),
    ...['teal', 'blue', 'gold', 'orange', 'plum'].map((c, i) =>
      item('lock', 238 + 34 * i, 187, 38, 'pulse', 0, c)
    ),
    think('question', 153, 63, 107, [164, 121])
  ),
  słowo: scene(
    'mint',
    cast('bociana', 128, 250, 'talk'),
    say('fish', 344, 124, 206, [210, 166]),
    (t, k) => rect(k, 339, 254, 166, 51, 13, 'teal') + k.line('M279 255h119', cream, 12)
  ),
  oraz: scene(
    'butter',
    item('window', 171, 105, 159),
    item('bed', 107, 233, 170),
    item('chair', 384, 245, 164),
    item('table', 264, 261, 165),
    item('list', 269, 150, 134, 'rock', -4),
    glint(304, 116)
  ),
  szukać: scene(
    'peach',
    item('newspaper', 158, 173, 256, 'rest', -17),
    item('key', 333, 204, 165, 'rest', 5),
    slide(151, 21, item('lens', 147, 167, 228, 'sway'), 0.07, 0.49),
    glint(304, 142, 20, 0.11)
  ),
  również: scene(
    'mint',
    item('landscape', 334, 109, 173),
    item('rain', 359, 88, 102),
    cast('teodor', 139, 221, 'write', 278),
    counter(236),
    item('week', 312, 207, 166, 'rest', 5),
    item('pen', 234, 222, 107, 'sway', 4)
  ),
  ręka: scene(
    'sky',
    item('art', 142, 151, 208, 'rock', -15),
    (t, k) => k.hand(305, 68, 199, { pose: 'open', whose: 'rudek', angle: 7 + 7 * k.swing(t, 3) }),
    arrow(439, 72, 372, 136, 18)
  ),
  tydzień: scene(
    'sky',
    shade(234, 307, 167),
    item('week', 239, 182, 339),
    arrow(427, 75, 378, 139, -18, 'red')
  ),
  głowa: scene(
    'mint',
    (t, k) => k.at(0, 0, pal('boy', 238, 445, 'think', 499)(t, k)),
    item('note', 111, 71, 91, 'float', -9, 'blue'),
    item('note', 393, 102, 107, 'bounce', 16, 'red')
  ),
  pewien: scene(
    'lilac',
    item('flats', 155, 163, 294),
    (t, k) =>
      k.at(
        157,
        129,
        k.clip(
          k.pill(0, 0, 66, 79, 6),
          rect(k, 0, 0, 71, 79, 6, 'navy') +
            k.at(0, 1, person(k, t, 'man', 'angry'), { scale: 0.45 })
        )
      ),
    pal('son', 361, 175, 'talk'),
    item('note', 311, 126, 79, 'float', 10, 'red'),
    say('question', 387, 83, 111, [359, 154])
  ),
  kolejny: scene(
    'butter',
    shade(230, 278, 198),
    ...['blue', 'teal', 'red', 'plum'].map((c, i) =>
      item('book', 98 + i * 99, 190, 144, i === 3 ? 'show' : 'rest', i === 3 ? 14 : 0, c)
    ),
    arrow(353, 51, 389, 97, 10, 'teal')
  ),
  noc: scene(
    'night',
    pal('dog', 130, 175, 'talk'),
    item('moon', 329, 112, 162),
    item('sound', 221, 130, 79, 'float', -25, 'sky'),
    glint(107, 64),
    glint(407, 201, 12, 0.25)
  ),
  śmierć: scene(
    'night',
    item('book', 190, 198, 219, 'rest', -12, 'plum'),
    (t, k) => k.line('M191 115L253 167', '#312037', 19),
    item('candle', 318, 195, 203),
    item('flower', 129, 278, 111, 'rest', -58, 'paper')
  ),
  film: scene(
    'lilac',
    item('film', 220, 151, 299),
    item('ticket', 334, 251, 181, 'sway'),
    glint(87, 58)
  ),
  także: scene(
    (t, k) => k.backdrop('sky', { to: 'night', by: k.hold(t, 0.08, 0.42, 0.71, 0.96) }),
    item('shop', 221, 189, 265),
    item('coffee', 184, 216, 104),
    fade(0.12, 0.42, 0.7, 0.98, item('moon', 369, 77, 97)),
    (t, k) => k.at(0, 0, k.sun(94, 71, 32, t), { opacity: 1 - k.hold(t, 0.1, 0.4, 0.7, 0.95) }),
    pal('woman', 381, 139, 'walk')
  ),
  przyjaciel: scene(
    'rose',
    pal('boy', 123, 196, 'smile'),
    pal('son', 352, 201, 'smile'),
    slide(40, -8, item('parcel', 195, 247, 165, 'rock')),
    item('heart', 231, 82, 107, 'pulse')
  ),
  pytanie: scene(
    'peach',
    item('openBook', 213, 222, 230),
    say('question', 330, 112, 216, [239, 193]),
    glint(398, 69)
  ),
  znaczyć: scene(
    'sky',
    pal('mother', 123, 224, 'no'),
    say('stop', 223, 80, 147, [177, 156]),
    pal('son', 370, 164, 'sad'),
    item('gift', 259, 275, 119, 'rock')
  ),
  historia: scene(
    'butter',
    pal('man', 104, 179, 'talk', 249),
    pal('girl', 375, 165, 'think', 248),
    counter(232),
    item('soup', 233, 227, 161),
    say('openBook', 237, 80, 148, [168, 146])
  ),
  matka: scene(
    'rose',
    pal('mother', 141, 243, 'smile'),
    item('tea', 183, 270, 99),
    ...['girl', 'son', 'daughter'].map((name, i) =>
      pal(name, 252 + 81 * i, 119 - i * 15, 'wave', 308)
    ),
    item('heart', 333, 114, 106, 'bounce')
  ),
  kraj: scene(
    'sky',
    shade(223, 296, 170),
    item('country', 230, 176, 291, 'rock'),
    item('globe', 381, 249, 121)
  ),
  pokazać: scene(
    'mint',
    item('map', 240, 165, 316, 'rest', -7),
    point(218, 161, -26, 132, 'teodor')
  ),
  kupić: scene(
    'peach',
    item('shop', 338, 130, 202),
    counter(225),
    item('bag', 357, 213, 143),
    offer('money', 194, 171, 153),
    glint(268, 129)
  ),
  aż: scene(
    'butter',
    pal('clerk', 234, 237, 'beam', 266),
    counter(238),
    (t, k) => box(k, 87, 119, 108, 119, 18, 'teal', 7) + k.write('2', 86, 114, 57, 'paper'),
    item('today', 345, 247, 149, 'rock', -9),
    item('exclaim', 392, 104, 75, 'bounce')
  ),
  podczas: scene(
    'sky',
    pal('chief', 102, 179, 'talk', 242),
    pal('woman', 386, 174, 'read', 251),
    item(watch(10), 231, 79, 103),
    counter(224),
    item('list', 104, 228, 108, 'rest', 13),
    slide(109, -77, item('planePaper', 151, 261, 138, 'rock'), 0.14, 0.55)
  ),
  ani: scene(
    'lilac',
    nap('daughter', 230, 222, 286),
    think(
      (t, k) => item('egg', 9, 0, 172)(t, k) + item('no', 16, 5, 103)(t, k),
      100,
      85,
      141,
      [146, 128]
    ),
    think(
      (t, k) => item('washer', 0, 3, 156)(t, k) + item('no', 21, 21, 110)(t, k),
      349,
      85,
      156,
      [250, 149]
    )
  ),
  miesiąc: scene(
    'butter',
    item('month', 216, 175, 321),
    shade(254, 316, 188),
    item('shoe', 356, 270, 161, 'rest', -9),
    item('shoe', 312, 294, 135, 'rock', 3, 'blue'),
    glint(81, 88)
  ),
  nadal: scene(
    'mint',
    pal('girl', 276, 155, 'afraid'),
    item('shut', 182, 175, 286),
    item('again', 375, 91, 99),
    item('sound', 369, 185, 69, 'sway')
  ),
  samochód: scene(
    'sky',
    shade(236, 294, 204),
    item('car', 243, 178, 397),
    glint(320, 95, 22),
    glint(99, 159, 14, 0.23)
  ),
  temu: scene(
    'lilac',
    (t, k) =>
      k.clock(131, 171, 96, {
        hour: 12 - 2 * k.hold(t, 0.11, 0.39, 0.73, 0.96),
        minute: 0,
        tone: 'plum',
      }),
    item('phone', 353, 211, 149, 'rock'),
    think('rain', 338, 84, 143, [292, 141]),
    arrow(309, 216, 210, 270, -34, 'plum')
  ),
  'dziać się': scene(
    'peach',
    pal('daughter', 120, 177, 'ask'),
    item('door', 307, 181, 292),
    fade(0.19, 0.42, 0.71, 0.93, item('birthday', 309, 233, 119)),
    think('question', 168, 91, 144, [155, 163])
  ),
  pytać: scene(
    'mint',
    cast('rudek', 114, 181, 'talk'),
    cast('bociana', 368, 210, 'rest'),
    say('question', 219, 76, 151, [166, 157]),
    item('note', 392, 63, 79, 'sway')
  ),
  dzisiaj: scene(
    'rose',
    item('today', 148, 154, 224),
    pal('woman', 363, 167, 'smile', 265),
    counter(240),
    item('salad', 309, 228, 169),
    glint(143, 123)
  ),
  czytać: scene(
    'sky',
    cast('profesor', 228, 222, 'read', 242),
    item('bath', 243, 255, 255),
    item('openBook', 239, 210, 146, 'rest', 7),
    (t, k) => k.steam(369, 190, t, { size: 56 })
  ),
  młody: scene(
    'peach',
    pal('grandpa', 116, 189, 'smile'),
    pal('son', 336, 174, 'cheer'),
    arrow(377, 33, 337, 104, 9),
    item('parcel', 233, 265, 114, 'rock')
  ),
  wcześnie: scene(
    (t, k) => k.backdrop('dusk', { to: 'sky', by: k.hold(t, 0.08, 0.54, 0.78, 1) }),
    slide(0, -71, item('sun', 126, 221, 147)),
    item(watch(5, 0, true), 304, 185, 249),
    (t, k) => k.zzz(385, 85, t, { size: 18 })
  ),
  patrzeć: scene(
    'peach',
    (t, k) => k.at(122, 189, person(k, t, 'girl', 'wow'), { angle: 8, scale: 1.19 }),
    counter(259),
    item('cake', 337, 225, 172),
    think('heart', 297, 86, 137, [226, 148]),
    glint(366, 193, 23)
  ),
  'podobać się': scene(
    'rose',
    pal('girl', 112, 177, 'sad'),
    pal('woman', 335, 196, 'beam'),
    say('heart', 285, 67, 137, [302, 135]),
    think('scissors', 112, 82, 125, [123, 142])
  ),
  wysoki: scene(
    'sky',
    shade(204, 319, 143),
    item('shelf', 197, 176, 311),
    arrow(369, 289, 368, 59, 0, 'red', 15),
    item('bird', 393, 260, 96, 'sway')
  ),
  woda: scene(
    'lilac',
    shade(219, 303, 133),
    item('glass', 212, 164, 258),
    item('droplet', 344, 190, 126, 'float'),
    glint(146, 122, 21)
  ),
  jeść: scene(
    'night',
    item('fridge', 352, 170, 253),
    item('honey', 383, 229, 64),
    pal('boy', 128, 221, 'smile', 268),
    counter(252),
    slide(-34, -42, item('pizza', 198, 228, 83, 'rest', 104))
  ),
  zabrać: scene(
    'mint',
    counter(235),
    item('fork', 121, 267, 125, 'rest', -92),
    slide(
      137,
      -91,
      together(item('plate', 201, 230, 167), (t, k) =>
        k.hand(259, 241, 88, { whose: 'dzejson', pose: 'grab', angle: -60 })
      )
    )
  ),
  'na pewno': scene(
    'mint',
    item('house', 231, 182, 258),
    item('key', 186, 187, 121, 'rock'),
    item('yes', 386, 93, 130, 'show'),
    pal('boy', 373, 130, 'think')
  ),
  imię: scene(
    'butter',
    pal('daughter', 134, 231, 'wave'),
    item('badge', 333, 213, 219, 'sway'),
    item('question', 360, 84, 93, 'pulse')
  ),
  długo: scene(
    'night',
    item('film', 156, 186, 242),
    item('hourglass', 342, 178, 202),
    item('moon', 65, 61, 72),
    glint(388, 78)
  ),
  syn: scene(
    'sky',
    pal('father', 110, 223, 'smile'),
    pal('son', 329, 172, 'hold'),
    item('shirt', 330, 263, 86, 'rest', -2, 'pink'),
    arrow(323, 55, 331, 122, 16)
  ),
  brać: scene(
    'rose',
    item('house', 106, 178, 163),
    item('stop', 151, 114, 97, 'pulse'),
    slide(
      -87,
      -35,
      together(item('briefcase', 345, 237, 196), (t, k) =>
        k.hand(351, 161, 95, { pose: 'grab', angle: -134, whose: 'profesor' })
      )
    )
  ),
  kiedyś: scene(
    'peach',
    pal('gran', 137, 224, 'think'),
    think('receiver', 303, 94, 181, [206, 129]),
    item('phone', 334, 250, 116, 'rock'),
    (t, k) =>
      k.at(243, 245, k.arrow(42, 0, -31, -66, { tone: 'plum', bend: 26, width: 9 }), {
        angle: 6 * k.swing(t),
      })
  ),
  mężczyzna: scene(
    'mint',
    (t, k) =>
      k.at(
        327,
        227,
        k.oval(0, 41, 98, 36, 'steel') +
          k.oval(0, 34, 94, 23, 'sky') +
          box(k, 0, -2, 32, 55, 6, 'steel') +
          k.oval(0, -29, 67, 19, 'sky') +
          [-1, 1]
            .map((i) =>
              k.at(0, -43, k.line(k.d`M0 0Q-42 ${-109 - 16 * k.swing(t, 2)} -62 12`, 'blue', 7), {
                sx: i,
              })
            )
            .join('')
      ),
    pal('man', 150, 227, 'hold'),
    item('bouquet', 215, 260, 108, 'rock', 19),
    glint(126, 108)
  ),
  wasz: scene(
    'sky',
    pal('dog', 165, 148, 'talk'),
    pal('girl', 278, 181, 'wave'),
    pal('son', 386, 178, 'wave'),
    (t, k) => k.line(k.d`M194 243Q231 ${291 + 9 * k.swing(t)} 244 247`, 'wood', 7),
    point(155, 146, 101, 103, 'teodor')
  ),
  uwaga: scene(
    'sky',
    (t, k) => k.oval(227, 299, 188, 28, 'blue', 0.61) + k.line('M83 300H176M219 288H306', cream, 7),
    (t, k) => k.solid('M55 293L119 87Q126 58 147 85L216 293Z', 'gold', 8),
    item('exclaim', 136, 201, 101, 'rock', 0, 'navy'),
    (t, k) =>
      k.at(319, 201, person(k, t, 'son', 'wow'), {
        angle: 27 * k.hold(t, 0.15, 0.41, 0.69, 0.97),
        scale: 1.02,
      }),
    (t, k) => k.puff(262, 303, 29, k.span(t, 0.4, 0.65), { tone: '#d6f7ff' })
  ),
  czemu: scene(
    'lilac',
    ...['blue', 'teal', 'red', 'gold'].map((c, i) =>
      item('pen', 129 + i * 42, 136, 167, 'sway', i * 16 - 46, c)
    ),
    item('bag', 191, 244, 197),
    item('question', 378, 117, 129, 'bounce')
  ),
  ziemia: scene(
    'mint',
    item('plant', 165, 160, 262, 'rock', -15),
    item('soil', 307, 241, 245),
    (t, k) =>
      each(6, (i) => k.oval(169 + 19 * i, 292 + 6 * k.swing(i / 6), 7 - i * 0.6, 4, '#84472e'))
  ),
  brat: scene(
    'sky',
    pal('son', 111, 177, 'point'),
    pal('boy', 357, 206, 'point'),
    slide(-42, 0, item('shirt', 260, 246, 99, 'sway', 9, 'plum')),
    arrow(364, 33, 352, 84, 0, 'blue')
  ),
  ponieważ: scene(
    'lilac',
    item('sofa', 300, 191, 299),
    pal('cat', 291, 142, 'sleep', 248),
    (t, k) => k.zzz(322, 135, t),
    item('shoe', 101, 277, 141),
    item('shoe', 56, 251, 103, 'rest', -18),
    item('clock', 116, 97, 102)
  ),
  piękny: scene(
    'butter',
    item('landscape', 226, 178, 314),
    item('heart', 395, 102, 96, 'pulse'),
    glint(91, 67, 19),
    glint(302, 147, 15, 0.27)
  ),
  poza: scene(
    'sky',
    (t, k) =>
      k.path('M-3 209Q188 152 485 206V360H-3Z', 'teal') +
      k.path('M-2 273Q182 215 344 359H0Z', 'gold'),
    item('palm', 115, 155, 201),
    item('umbrella', 204, 217, 129, 'sway', 12),
    slide(128, -51, item('bird', 246, 184, 139, 'rest', 0, 'paper')),
    (t, k) => k.line(k.d`M0 131Q121 ${84 + 11 * k.swing(t)} 221 120M203 202l59-7`, cream, 6, 0.86)
  ),
  policja: scene(
    'sky',
    shade(240, 289, 184),
    item('policeCar', 235, 185, 343),
    item('shield', 122, 99, 128, 'rock', -12)
  ),
  minuta: scene(
    'peach',
    (t, k) =>
      k.clock(208, 177, 139, {
        time: 9 + k.hold(t, 0.07, 0.72, 0.83, 1) / 60,
        tone: 'teal',
        numerals: true,
      }),
    (t, k) =>
      k.at(208, 177, k.line('M0 0V-101', 'red', 5) + k.oval(0, 0, 12, 12, 'red'), {
        angle: 360 * t,
      }),
    (t, k) => box(k, 364, 264, 111, 76, 15, 'paper', 5) + k.write('60', 365, 263, 38, 'teal')
  ),
  hej: scene(
    'sky',
    item('shut', 350, 171, 271),
    pal('woman', 146, 207, 'wave'),
    item('bag', 91, 274, 102),
    item('bag', 208, 276, 116, 'sway', 0, 'teal'),
    item('sound', 173, 77, 111, 'float')
  ),
  skończyć: scene(
    'mint',
    cast('karolina', 137, 221, 'mic', 259),
    counter(236),
    item('radio', 329, 228, 166),
    (t, k) =>
      k.at(
        341,
        120,
        k.line('M-56 0H44', cream, 13) +
          k.oval(-51 + 96 * k.hold(t, 0.09, 0.43, 0.75, 0.98), 0, 11, 11, 'blue')
      ),
    item('yes', 404, 114, 76, 'show')
  ),
  jasny: scene(
    'lilac',
    (t, k) =>
      box(k, 236, 202, 372, 208, 27, 'paper', 9) +
      each(11, (i) => k.line(k.d`M${76 + i * 32} 286v23`, '#dac7af', 8)),
    item('coffee', 139, 157, 133, 'rock', -8),
    glint(345, 180, 28),
    glint(291, 232, 18, 0.3)
  ),
  góra: scene(
    'sky',
    shade(236, 320, 198),
    item('mountain', 236, 186, 376),
    item('sun', 96, 97, 105),
    item('flag', 266, 57, 79, 'sway'),
    item('tree', 380, 258, 114)
  ),
  serce: scene(
    'rose',
    rays(222, 148, 125),
    item('heart', 218, 151, 256, 'pulse'),
    item('cake', 356, 245, 164, 'sway')
  ),
  grupa: scene(
    'butter',
    ...['girl', 'boy', 'mother', 'son', 'clerk'].map((name, i) =>
      pal(name, 65 + 86 * i, 122 + (i % 2) * 36, 'smile', 306)
    ),
    (t, k) => k.line('M39 117Q230 35 445 117', 'teal', 10),
    item('flag', 247, 51, 89, 'sway')
  ),
  myśl: scene(
    'mint',
    cast('teodor', 140, 217, 'think'),
    think('bulb', 331, 104, 181, [217, 123]),
    item('bike', 334, 253, 171, 'rock')
  ),
  temat: scene(
    'peach',
    pal('girl', 93, 169, 'talk'),
    pal('son', 382, 171, 'ask'),
    item('table', 236, 265, 177),
    item('tea', 204, 178, 78),
    item('coffee', 276, 180, 76),
    say('rain', 126, 78, 133, [119, 166]),
    say('sink', 338, 77, 138, [346, 166])
  ),
};
