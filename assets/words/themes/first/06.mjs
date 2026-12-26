import { person, pet } from './cast.mjs';
import { counter, offer, nap } from './actions.mjs';
import {
  scene,
  ground,
  together,
  slide,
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
  weather,
  raw,
} from './stage.mjs';

import { each, rect, box, cream } from './brush.mjs';

export const pictures = {
  szpital: scene(
    'sky',
    item('hospital', 269, 166, 285),
    item('tree', 416, 225, 129),
    slide(61, 0, item('bus', 58, 269, 173, 'rest', 0, 'gold'))
  ),
  przyjechać: scene(
    'mint',
    item('house', 377, 153, 176),
    slide(141, 0, together(item('taxi', 89, 217, 247), item('suitcase', 95, 100, 92, 'rock'))),
    arrow(148, 68, 263, 63, 18, 'teal')
  ),
  'okazać się': scene(
    'night',
    item('moon', 96, 77, 79),
    item('closedFridge', 324, 178, 252),
    pal('boy', 144, 151, 'wow'),
    (t, k) =>
      each(3, (i) =>
        k.at(
          327 + 73 * Math.sin(i),
          193 - 38 * i - 37 * k.hold(t, 0.1, 0.4, 0.7, 0.97),
          k.note(0, 0, 20, 'gold'),
          { angle: 7 * k.swing(t, 2) }
        )
      ),
    say('question', 184, 109, 91, [183, 191])
  ),
  biuro: scene(
    'sky',
    item('plant', 386, 209, 196),
    (t, k) => k.table(184, 319, 316, 106),
    item('laptop', 187, 155, 168),
    item('coffee', 75, 179, 93),
    item('mug', 301, 179, 96, 'rock')
  ),
  udział: scene(
    'sky',
    (t, k) => k.path('M-3 243H483V359H-3Z', 'coral') + k.line('M-4 284H485M-4 335H485', cream, 7),
    ...['man', 'woman', 'boy'].map((name, i) =>
      slide(
        64 - i * 16,
        0,
        together(pal(name, 81 + 123 * i, 159 - i * 5, 'run', 301 + 11 * i, 1), (t, k) =>
          k.at(
            81 + 123 * i,
            254 + 11 * i,
            box(k, 0, 0, 41, 26, 4, 'paper', 2) + k.write(i + 1, 0, 0, 17, 'navy')
          )
        )
      )
    ),
    item('flag', 392, 91, 113, 'sway')
  ),
  typ: scene(
    'sky',
    pal('man', 236, 178, 'think'),
    think('tent', 119, 98, 165, [175, 171]),
    think('palm', 356, 88, 155, [303, 146])
  ),
  blisko: scene(
    'peach',
    item('house', 153, 182, 213),
    item('shop', 332, 180, 216),
    item('bread', 309, 203, 85),
    arrow(193, 71, 277, 71, 9, 'teal', 12)
  ),
  super: scene(
    'mint',
    item('tent', 333, 213, 218),
    pal('son', 137, 224, 'cheer'),
    rays(248, 88, 52, 'orange'),
    item('star', 249, 88, 97, 'pulse')
  ),
  pozostać: scene(
    'dusk',
    shade(234, 307, 180),
    (t, k) => {
      const fall = k.hold(t, 0.07, 0.4, 0.82, 1);
      const blocks = each(15, (i) => {
        const row = Math.floor(i / 3),
          col = i % 3;
        return k.at(
          128 + 53 * col + fall * (12 * (i % 4) - 34),
          156 + 29 * row + fall * (130 - 29 * row - 12 * (i % 3)),
          box(k, 0, 0, 51, 28, 5, 'steel'),
          { angle: fall * (29 - (i % 4) * 21) }
        );
      });
      return (
        blocks +
        box(k, 306, 195, 102, 205, 10, 'steel', 8) +
        k.path('M242 101L306 25L370 101Z', 'red') +
        rect(k, 306, 151, 31, 53, 16, 'navy') +
        k.path('M276 293V249A30 30 0 0 1 336 249V293Z', 'wood') +
        k.puff(163, 268, 57, k.span(t, 0.29, 0.55))
      );
    },
    glint(342, 143, 23)
  ),
  projekt: scene(
    'lilac',
    (t, k) =>
      k.at(
        212,
        178,
        box(k, 0, 0, 303, 248, 14, 'blue', 7) +
          each(9, (i) => k.line(k.d`M-142 ${i * 26 - 102}H140`, cream, 1, 0.41)) +
          each(11, (i) => k.line(k.d`M${i * 26 - 130}-115V111`, cream, 1, 0.41)) +
          k.line('M-105-81H69V85H-105ZM-17-81V85M-97-55H59M-27 4V22M-9 4V22', cream, 5),
        { angle: -6 }
      ),
    item('rule', 309, 238, 186, 'rock'),
    item('pen', 365, 164, 179, 'sway', 4)
  ),
  noga: scene(
    'butter',
    (t, k) =>
      k.at(
        238,
        143,
        box(k, 0, -12, 341, 42, 12, 'wood', 9) +
          box(k, -137, 83, 27, 171, 8, 'wood') +
          box(k, 137, 68, 27, 143, 8, 'wood') +
          box(k, 137, 151, 92, 28, 5, 'teal') +
          rect(k, 137, 150, 81, 12, 2, 'paper'),
        { angle: 1.9 * k.swing(t, 3) }
      ),
    arrow(212, 255, 339, 199, 28, 'coral', 12),
    item('coffee', 176, 91, 106)
  ),
  trafić: scene(
    'mint',
    (t, k) =>
      k.door(307, 298, 231, {
        tone: 'coral',
        open: 0.04 + 0.45 * k.hold(t, 0.42, 0.6, 0.71, 0.83),
      }),
    item('lock', 350, 187, 118),
    slide(
      83,
      -11,
      together(item('key', 184, 202, 199, 'rest', 42), (t, k) =>
        k.hand(136, 216, 122, { angle: 54, pose: 'grab', whose: 'rudek' })
      )
    ),
    glint(346, 205)
  ),
  muzyka: scene(
    'lilac',
    item('radio', 227, 206, 244, 'rock'),
    item('note', 92, 99, 102, 'float'),
    item('note', 328, 70, 113, 'bounce', 16, 'red'),
    item('glass', 401, 245, 114, 'sway')
  ),
  pić: scene('peach', cast('profesor', 184, 230, 'rest'), (t, k) => {
    const sip = k.hold(t, 0.12, 0.37, 0.56, 0.91);
    return k.at(
      335 - 100 * sip,
      300 - 16 * sip,
      k.cup(0, 0, 85, { tone: 'teal', steam: t, drink: '#995126' }),
      { angle: 17 * sip }
    );
  }),
  spędzić: scene(
    'sky',
    item('tent', 160, 219, 251),
    (t, k) => k.at(142, 238, person(k, t, 'boy', 'sad'), { scale: 0.44 }),
    item('week', 348, 124, 186),
    weather('rain')
  ),
  kościół: scene(
    'mint',
    shade(234, 306, 165),
    item('church', 235, 181, 275),
    item('tree', 378, 235, 159),
    item('sun', 372, 80, 94)
  ),
  wykorzystać: scene(
    'sky',
    item('sofa', 267, 179, 311),
    item('shirt', 249, 238, 180, 'rest', 76, 'coral'),
    pal('dog', 242, 131, 'sleep', 257),
    (t, k) => k.zzz(301, 170, t)
  ),
  nazwisko: scene(
    'butter',
    item('badge', 221, 189, 339),
    (t, k) => k.line('M233 206H293', 'red', 9),
    point(290, 209, -59, 116, 'teodor')
  ),
  mimo: scene(
    'sky',
    item('plant', 346, 235, 158),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.42, 0.71, 0.96);
      const tilt = 36 + 62 * u - 4 * k.swing(t);
      const ang = (tilt * Math.PI) / 180;
      const x = 210 + 27 * Math.cos(ang) + 27 * Math.sin(ang);
      const y = 121 + 27 * Math.sin(ang) - 27 * Math.cos(ang);
      const pour = k.hold(t, 0.22, 0.38, 0.72, 0.84);
      return (
        k.at(210, 121, raw('bucket', t, k), { angle: tilt, scale: 0.675 }) +
        k.hand(174, 118, 86, { pose: 'grab', whose: 'teodor', angle: 61 }) +
        k.line(k.d`M${x} ${y}Q295 147 338 219`, 'sky', 9, pour) +
        each(4, (i) => {
          const f = (t * 4 + i / 4) % 1;
          const g = 1 - f;
          return k.oval(
            g * g * x + 590 * f * g + 338 * f * f,
            g * g * y + 294 * f * g + 219 * f * f,
            5,
            7,
            'blue',
            pour * k.hold(f, 0, 0.14, 0.8, 1)
          );
        })
      );
    },
    weather('rain', 20)
  ),
  ochrona: scene(
    'mint',
    item('shop', 332, 153, 176),
    pal('man', 132, 213, 'think'),
    item('shield', 132, 252, 81, 'pulse'),
    item('backpack', 313, 244, 154, 'rock'),
    glint(111, 243)
  ),
  budynek: scene(
    'sky',
    shade(234, 306, 191),
    item('tower', 211, 169, 276, 'rest', 0, 'cream'),
    item('tree', 380, 221, 199),
    item('tree', 76, 257, 105),
    glint(262, 93),
    glint(167, 142, 14, 0.32)
  ),
  szczęśliwy: scene(
    'rose',
    pal('dog', 215, 239, 'beam'),
    item('heart', 367, 69, 106, 'pulse'),
    (t, k) =>
      k.at(
        214,
        221,
        k.line('M-144 0H142M69 0l32-29', 'wood', 12) + k.line('M-113-2H38', '#f4be8b', 3),
        { angle: 7 * k.swing(t, 3) }
      )
  ),
  moc: scene(
    'butter',
    (t, k) =>
      k.phone(328, 177, 278, {
        screen:
          item('bolt', 0, -9, 127, 'pulse')(t, k) +
          k.line(k.pill(0, 65, 84, 38, 7), 'navy', 6) +
          each(4, (i) =>
            rect(
              k,
              -31 + i * 20,
              65,
              15,
              28,
              3,
              'leaf',
              k.hold(t, 0.008 + i * 0.1, 0.07 + i * 0.1, 0.76, 0.98)
            )
          ),
      }),
    item('charger', 119, 177, 179),
    (t, k) => k.line('M182 235C224 210 182 346 327 312', 'navy', 11)
  ),
  członek: scene(
    'sky',
    pal('boy', 147, 224, 'run'),
    (t, k) => box(k, 147, 237, 57, 38, 5, 'paper', 3) + k.write('7', 147, 237, 25, 'blue'),
    item('badge', 344, 161, 191, 'rock', 9),
    (t, k) => k.at(309, 150, person(k, t, 'boy', 'smile'), { scale: 0.235 }),
    glint(383, 125)
  ),
  potrzeba: scene('peach', item('cactus', 240, 208, 235), item('sun', 94, 90, 121), (t, k) => {
    const u = k.hold(t, 0.06, 0.36, 0.68, 0.96);
    const a = (-73 * u * Math.PI) / 180;
    const x = 376 - 43 * Math.cos(a) + 48 * Math.sin(a),
      y = 96 - 43 * Math.sin(a) - 48 * Math.cos(a);
    return (
      k.at(376, 96, raw('glass', t, k), { angle: -73 * u, scale: 0.66 }) +
      k.line(k.d`M${x} ${y}Q286 124 266 217`, 'sky', 9, k.hold(t, 0.26, 0.4, 0.6, 0.75)) +
      k.oval(
        279,
        154 + 61 * ((t * 2) % 1),
        6,
        9,
        'blue',
        k.hold(t, 0.32, 0.41, 0.69, 0.78) * k.hold((2 * t) % 1, 0.02, 0.15, 0.86, 0.98)
      )
    );
  }),
  parę: scene(
    'lilac',
    item('screen', 227, 146, 224),
    (t, k) => k.at(236, 126, raw('film', t, k), { scale: 0.47 }),
    counter(241),
    item('coffee', 151, 239, 119),
    item('coffee', 323, 239, 119, 'rest', 0, 'teal'),
    item('clock', 389, 79, 97)
  ),
  sklep: scene(
    'mint',
    shade(219, 308, 160),
    item('shop', 234, 177, 306),
    item('bag', 370, 261, 116, 'sway'),
    glint(148, 159)
  ),
  zdobyć: scene(
    'sky',
    pal('girl', 119, 186, 'cheer'),
    pal('son', 350, 186, 'cheer'),
    rays(236, 89, 61),
    item('trophy', 236, 92, 123, 'rock'),
    item('medal', 116, 251, 81, 'rock'),
    item('medal', 350, 251, 81, 'rock')
  ),
  oto: scene(
    'butter',
    item('sofa', 243, 149, 287),
    slide(127, 0, item('robot', 133, 276, 175)),
    glint(268, 255, 16),
    point(360, 216, -138, 104, 'szarlotka')
  ),
  król: scene(
    'lilac',
    item('castle', 333, 174, 206),
    pal('father', 153, 219, 'smile'),
    item('crown', 151, 90, 121, 'sway'),
    glint(111, 47)
  ),
  kolega: scene(
    'peach',
    pal('man', 128, 187, 'point', 257),
    pal('woman', 351, 181, 'talk', 257),
    counter(221),
    item('laptop', 262, 231, 141),
    slide(66, 0, item('pen', 155, 178, 123, 'rock', 57)),
    item('coffee', 358, 243, 79)
  ),
  zaprosić: scene(
    'mint',
    item('letter', 210, 177, 261),
    item('heart', 204, 99, 82, 'pulse'),
    item('tea', 351, 246, 150, 'rock')
  ),
  trudny: scene(
    'sky',
    item('mountain', 249, 179, 389),
    (t, k) => {
      const u = k.hold(t, 0.11, 0.44, 0.74, 0.91);
      return (
        k.at(141 + 56 * u, 226 - 57 * u, person(k, t, 'boy', 'sad'), { scale: 0.72, angle: 14 }) +
        k.line(k.d`M${170 + 56 * u} ${248 - 57 * u}l-9 56`, 'wood', 7)
      );
    },
    item('flag', 278, 73, 82, 'sway')
  ),
  otrzymać: scene(
    'butter',
    pal('clerk', 340, 215, 'smile'),
    offer('envelope', 187, 204, 205, -1, 'profesor', 97),
    say('yes', 263, 81, 119, [301, 139])
  ),
  trzeci: scene(
    'mint',
    item('flats', 205, 181, 306),
    (t, k) =>
      rect(k, 205, 177, 182, 34, 6, 'gold', 0.63 + 0.26 * k.swing(t, 2)) +
      k.write('3', 375, 177, 76, 'navy'),
    arrow(341, 175, 301, 175, 0, 'red', 8)
  ),
  akcja: scene(
    'peach',
    pal('son', 143, 198, 'think', 247),
    counter(217),
    item('coffee', 348, 213, 136),
    (t, k) => {
      const u = k.hold(t, 0.09, 0.38, 0.7, 0.95);
      return k.at(
        179 + 96 * u,
        252,
        k.at(0, 0, raw('newspaper', t, k), { angle: 66, scale: 0.71 }) +
          k.hand(3, 36, 95, { pose: 'grab', angle: 23, whose: 'rudek' })
      );
    }
  ),
  przykro: scene(
    'rose',
    pal('boy', 163, 224, 'sad'),
    counter(271),
    item('plate', 331, 258, 173),
    (t, k) => each(5, (i) => k.oval(138 + i * 14, 183 + 8 * k.swing(i / 5), 4, 4, cream)),
    think('donut', 344, 93, 162, [218, 127])
  ),
  sens: scene(
    'sky',
    item('landscape', 153, 182, 232),
    item('bucket', 371, 259, 109),
    pal('woman', 285, 155, 'ask'),
    say('question', 350, 83, 136, [316, 156]),
    (t, k) => {
      const u = k.shake(t, 0.05, 0.79, 5);
      return (
        k.at(
          151 + 8 * u,
          25,
          rect(k, 0, 0, 153, 67, 4, 'coral') +
            k.line('M-67 13H67M-71 22H72', 'gold', 5) +
            each(11, (i) => k.line(k.d`M${-66 + i * 13} 32l${7 * u} 10`, 'wine', 4)),
          { angle: 3 * u }
        ) +
        each(12, (i) => {
          const f = (2 * t + i / 12) % 1;
          return k.oval(
            95 + (i % 4) * 34 + 7 * k.swing(f, 2),
            73 + 178 * f,
            3 + (i % 3),
            4,
            'wood',
            0.66 * k.hold(f, 0, 0.1, 0.79, 0.99)
          );
        })
      );
    }
  ),
  lecz: scene(
    'dusk',
    nap('cat', 291, 222, 309, 'blue'),
    item('alarm', 104, 156, 147),
    rays(103, 155, 66, 'gold', 7)
  ),
  jedzenie: scene(
    'butter',
    item('fridge', 240, 170, 327),
    item('bread', 189, 184, 97),
    item('apple', 283, 179, 68, 'rock'),
    item('mustard', 168, 250, 66),
    item('fish', 276, 255, 86)
  ),
  robota: scene(
    'mint',
    item('parcel', 341, 206, 173),
    item('parcel', 398, 256, 106),
    pal('man', 141, 211, 'hold'),
    item('vacuum', 235, 254, 127, 'rock'),
    item('bucket', 72, 266, 120)
  ),
  choć: scene(
    'peach',
    item('alarm', 118, 107, 117),
    pal('son', 334, 196, 'beam', 261),
    counter(235),
    item('plate', 201, 255, 179),
    item('egg', 196, 237, 144, 'rock'),
    (t, k) => k.steam(241, 187, t, { size: 56 })
  ),
  cokolwiek: scene(
    'butter',
    pal('boy', 241, 186, 'ask', 243),
    counter(226),
    item('soup', 95, 234, 139),
    item('pizza', 240, 238, 114, 'rock'),
    item('dumplings', 390, 232, 133),
    say('question', 369, 92, 134, [304, 126])
  ),
  lista: scene(
    'sky',
    item('list', 217, 171, 285, 'rest', -5),
    item('pen', 335, 198, 162, 'sway'),
    item('bag', 371, 260, 121, 'rock')
  ),
  'ze względu na': scene(
    'lilac',
    item('landscape', 133, 146, 177),
    item('rain', 107, 116, 124),
    item('sofa', 318, 229, 206),
    pal('dog', 325, 123, 'sleep', 254),
    item('shoe', 124, 264, 131, 'rest', -8)
  ),
  jedynie: scene(
    'butter',
    pal('father', 244, 240, 'ask'),
    ...['teal', 'blue', 'plum'].map((color, i) =>
      item('bag', 97 + 27 * i, 211 + i * 27, 111, 'rock', i * 12 - 18, color)
    ),
    ...['red', 'gold', 'orange'].map((color, i) =>
      item('bag', 362 + 23 * i, 209 + i * 27, 116, 'rock', i * 12 - 9, color)
    ),
    item('exclaim', 379, 81, 95, 'pulse')
  ),
  pora: scene(
    'sky',
    item('window', 168, 156, 244),
    item('alarm', 353, 139, 145),
    item('bucket', 332, 267, 122),
    (t, k) => {
      const u = k.hold(t, 0.08, 0.42, 0.7, 0.96);
      const x = 112 + 92 * u,
        y = 173 - 58 * u;
      return (
        k.at(x, y, box(k, 0, 0, 88, 47, 10, 'gold', 7), { angle: -13 }) +
        k.hand(x - 3, y + 11, 96, { pose: 'grab', angle: 39, whose: 'teodor' })
      );
    },
    glint(138, 130)
  ),
  silny: scene(
    'peach',
    rays(201, 105, 73, 'orange', 5),
    pal('man', 201, 176, 'lift', 318),
    item('washer', 201, 88, 115, 'rest'),
    item('stairs', 367, 235, 159)
  ),
  spokojnie: scene(
    'mint',
    pal('mother', 118, 201, 'beam', 269),
    counter(237),
    item('pan', 319, 228, 167, 'rest', 0, 'teal'),
    (t, k) => k.steam(316, 164, t, { size: 69 }),
    say('heart', 201, 73, 121, [169, 139])
  ),
  łatwo: scene(
    'sky',
    cast('teodor', 126, 217, 'glad'),
    item('vacuum', 329, 230, 182),
    slide(42, 59, item('shirt', 319, 197, 124, 'rock')),
    glint(335, 152)
  ),
  teren: scene(
    ground('mint', 0),
    (t, k) =>
      k.path('M48 174L153 48L384 56L453 234L251 326L54 271Z', '#69b770') +
      k.line('M48 174L153 48L384 56L453 234L251 326L54 271Z', 'pine', 8),
    item('tree', 182, 148, 150, 'sway'),
    item('tree', 296, 192, 166),
    item('pin', 243, 110, 134, 'float')
  ),
  mieszkanie: scene(
    'lilac',
    item('sofa', 271, 164, 258),
    item('parcel', 120, 241, 172, 'rock'),
    item('parcel', 257, 251, 165),
    item('parcel', 376, 223, 144),
    item('art', 133, 72, 111, 'sway')
  ),
  opuścić: scene(
    'peach',
    item('door', 112, 183, 243),
    slide(123, 0, together(pal('woman', 191, 168, 'walk'), item('note', 218, 94, 83, 'float')))
  ),
  atak: scene(
    'sky',
    item('vacuum', 359, 219, 196, 'rock'),
    slide(116, -13, pal('dog', 83, 167, 'angry')),
    item('bolt', 276, 96, 109, 'bounce'),
    (t, k) => k.motion(35 + 86 * k.hold(t, 0.1, 0.38, 0.76, 0.97), 220, 63, { tone: 'blue' })
  ),
  działanie: scene(
    'butter',
    item('openBook', 153, 212, 226),
    item('alarm', 337, 146, 209),
    (t, k) =>
      k.at(
        205,
        120,
        each(8, (i) => k.at(0, 0, box(k, 0, -48, 19, 24, 3, 'navy', 3), { angle: 45 * i })) +
          k.oval(0, 0, 46, 46, 'steel') +
          k.oval(0, 0, 22, 22, 'blue'),
        { angle: 360 * t }
      )
  ),
  poważnie: scene(
    'lilac',
    pal('woman', 131, 191, 'think'),
    think((t, k) => pet(k, t, 'cat', 'smile'), 227, 87, 139, [187, 151]),
    pal('dog', 354, 166, 'sleep'),
    item('fly', 368, 116, 79, 'float')
  ),
  całkiem: scene(
    'rose',
    pal('man', 115, 177, 'smile', 267),
    counter(239),
    item('soup', 287, 224, 192),
    item('yes', 379, 97, 96, 'show')
  ),
  czerwony: scene(
    'sky',
    item('tram', 369, 228, 182, 'rest', 0, 'steel'),
    pal('man', 132, 236, 'wave'),
    item('shirt', 132, 242, 94, 'rest', 0, 'red'),
    glint(102, 211)
  ),
  tamten: scene(
    'sky',
    item('backpack', 133, 194, 228, 'rest', 0, 'sky'),
    item('backpack', 352, 144, 157, 'rock', 0, 'red'),
    arrow(273, 44, 327, 68, 14),
    point(292, 207, 42, 110)
  ),
  uczyć: scene(
    'mint',
    pal('gran', 111, 184, 'point', 244),
    pal('girl', 352, 167, 'read', 259),
    counter(232),
    item('dumplings', 137, 242, 153),
    (t, k) => {
      const f = k.hold(t, 0.16, 0.46, 0.69, 0.99);
      return (
        k.oval(301, 284, 64, 15, '#74452f', 0.25) +
        k.oval(301, 264, 61, 34, '#fff3d4') +
        k.oval(301, 254, 26, 13, 'orange') +
        k.solid(k.d`M240 269Q296 ${327 - 162 * f} 362 269Q302 334 240 269Z`, '#ffecb9', 5) +
        each(5, (i) =>
          k.line(k.d`M${263 + 18 * i} ${286 - 2 * (i - 2) ** 2}l2 9`, '#b67c44', 4, f)
        ) +
        k.hand(319, 306 - 36 * f, 92, { pose: 'grab', angle: -34, whose: 'rudek' })
      );
    },
    think('bulb', 235, 79, 148, [280, 137])
  ),
  list: scene(
    'peach',
    shade(230, 318, 178),
    item('letter', 225, 188, 306),
    item('pen', 369, 171, 170, 'sway'),
    glint(94, 103)
  ),
  'tak samo': scene(
    'mint',
    counter(227),
    item('coffee', 115, 215, 166),
    item('coffee', 357, 215, 166),
    item('sound', 115, 106, 108),
    item('sound', 357, 106, 108)
  ),
  dane: scene(
    'lilac',
    item('list', 180, 173, 268, 'rest', -7),
    item('badge', 329, 216, 222, 'sway', 12),
    item('pen', 349, 99, 130, 'rock')
  ),
  woleć: scene(
    'sky',
    item('stairs', 116, 211, 183),
    item('lift', 382, 211, 174),
    pal('woman', 242, 164, 'think'),
    item('bag', 294, 271, 89),
    think('heart', 166, 93, 136, [220, 172])
  ),
  znów: scene(
    'sky',
    item('bench', 222, 224, 309, 'rest', 0, 'teal'),
    item('umbrella', 121, 196, 182, 'rest', -31),
    slide(69, 0, pal('girl', 305, 165, 'walk')),
    think('question', 366, 83, 149, [342, 152])
  ),
};
