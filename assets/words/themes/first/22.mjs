import { person, pet, expression } from './cast.mjs';
import { counter, offer, writing, nap } from './actions.mjs';
import {
  scene,
  timed,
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
  weather,
  raw,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, box, ball, cream, blossom, both } from './brush.mjs';
import { weekday, portico, weight, van, diploma, lampShade } from './details.mjs';

// A ballot slips through an opening, not through the box itself.
function ballot(t, k) {
  const down = k.hold(t, 0.12, 0.55, 0.79, 1);
  return (
    box(k, 0, 40, 169, 116, 12, 'teal') +
    rect(k, 0, -13, 184, 30, 7, 'navy') +
    k.clip(
      'M-100-120H100V-10H-100Z',
      k.at(0, -62 + 88 * down, box(k, 0, 0, 99, 97, 5, 'paper', 3) + k.check(0, 0, 39), {
        angle: -12 * (1 - down),
      })
    ) +
    k.line('M-40 1H43', 'sky', 5) +
    k.star(0, 43, 29)
  );
}

/** The rider's feet and the visible crank revolve about the same centre. */
function cyclist(t, k) {
  const radius = 18;
  const leg = (s) => {
    const a = 4 * Math.PI * t;
    const x = -7 + s * radius * Math.cos(a);
    const y = 31 + s * radius * Math.sin(a);
    return (
      k.line(k.d`M-29-40Q${33 + s * 13} ${-46 + s * radius * Math.sin(a)} ${x} ${y}`, 'navy', 14) +
      box(k, x + 4, y, 25, 11, 4, 'teal', 3)
    );
  };
  return (
    leg(-1) +
    item('bike', 0, 0, 200, 'rest', 0, 'coral')(t, k) +
    leg(1) +
    k.at(-32, -73, k.clip('M-120-120H120V64H-120Z', person(k, t, 'son', 'point')), {
      angle: 8,
      scale: 0.58,
    }) +
    k.line('M-15-61Q9-44 32-57', 'teal', 13) +
    k.oval(31, -57, 8, 7, '#ffc48d')
  );
}

function chessboard(t, k) {
  return (
    box(k, 240, 258, 380, 117, 6, 'wood') +
    each(3, (i) =>
      each(6, (j) =>
        rect(k, 87 + j * 61, 222 + 31 * i, 61, 31, 1, (i + j) % 2 ? '#8f4936' : '#ffe6b8')
      )
    )
  );
}

export const pictures = {
  dziennie: scene(
    'mint',
    item('sun', 85, 84, 108),
    item('week', 302, 123, 214),
    counter(229),
    (t, k) =>
      each(8, (i) => {
        const f = k.hold(t, 0.02 + 0.062 * i, 0.11 + 0.062 * i, 0.77, 0.97);
        return k.at(
          63 + 50 * i,
          228 - 14 * k.beat(t, 0.02 + 0.062 * i, 0.18 + 0.062 * i),
          raw('glass', t, k),
          { scale: 0.34, opacity: 0.48 + 0.52 * f }
        );
      }),
    glint(338, 183)
  ),
  ćwiczenie: scene(
    'sky',
    item('sofa', 112, 228, 173),
    (t, k) => {
      const u = (1 - k.swing(t, 2, 0.25)) / 2;
      const y = 231 - 127 * u;
      return (
        item(weight, 296, y, 257, 'rest', 3 * k.swing(t, 2))(t, k) +
        k.hand(294, y - 16, 127, { whose: 'dzejson', pose: 'grab' })
      );
    },
    glint(371, 137)
  ),
  jednakże: scene(
    'peach',
    item('stairs', 340, 200, 223),
    pal('boy', 91, 162, 'point', 257),
    item('bike', 141, 243, 207),
    item('stop', 333, 204, 117, 'show'),
    say('yes', 194, 77, 132, [141, 141])
  ),
  otoczyć: scene(
    'lilac',
    pal('daughter', 240, 201, 'wow', 309),
    item('medal', 242, 242, 80),
    (t, k) =>
      [
        [109, 91, 117],
        [236, 42, 180],
        [372, 96, -122],
        [108, 232, 57],
        [375, 231, -59],
      ]
        .map(([x, y, a], i) => {
          const f = k.hold(t, 0.04 + i * 0.038, 0.32 + i * 0.021, 0.66, 0.97);
          return k.at(
            x + (x - 240) * 0.43 * (1 - f),
            y + (y - 173) * 0.85 * (1 - f),
            k.line('M0 26V199', 'navy', 25) +
              box(k, 0, 23, 68, 42, 6, i % 2 ? 'red' : 'blue') +
              ball(k, 0, -12, 28, 'steel') +
              k.line('M-20-10H21M-17-20H16', 'navy', 5),
            { angle: a + 5 * k.swing(t, 2, 0.2 * i) }
          );
        })
        .join('')
  ),
  środa: weekday(3, 'alarm', 'peach'),
  rozważyć: scene(
    'butter',
    pal('grandpa', 237, 195, 'think', 249),
    think('yes', 95, 94, 167, [178, 129]),
    think('no', 384, 90, 153, [304, 122]),
    counter(221),
    item('pan', 239, 227, 132),
    item('coins', 378, 235, 109)
  ),
  kuzyn: scene(
    'sky',
    item('door', 149, 163, 235),
    pal('son', 148, 158, 'wave', 260),
    slide(
      -55,
      0,
      together(pal('boy', 381, 187, 'hold'), item('pillow', 384, 266, 108, 'rest', -9))
    ),
    arrow(389, 63, 343, 112, 12)
  ),
  blok: scene(
    'butter',
    shade(210, 315, 175),
    item('flats', 219, 168, 315),
    say('fish', 395, 135, 130, [293, 187])
  ),
  idea: scene(
    'mint',
    pal('son', 143, 205, 'think'),
    glint(412, 75, 18),
    think('bulb', 325, 113, 216, [228, 137]),
    (t, k) =>
      k.line('M293 246L270 312M341 246L367 312', 'navy', 10) +
      k.solid('M237 223H397Q390 303 317 293Q251 292 237 223Z', 'coral', 6) +
      k.oval(317, 223, 81, 12, 'navy') +
      each(6, (i) => k.line(k.d`M${259 + i * 23} 214l-9 16`, 'steel', 5)) +
      each(3, (i) => k.oval(278 + 39 * i, 216, 15, 7, 'wood')) +
      k.steam(318, 196, t, { size: 24 })
  ),
  gwarantować: scene(
    'sky',
    pal('man', 141, 192, 'self', 259),
    (t, k) =>
      k.at(
        142,
        71,
        box(k, 0, 7, 93, 50, 12, 'paper') +
          each(3, (i) => k.oval(29 * (i - 1), -13 + (i % 2 ? -8 : 0), 25, 25, 'paper')) +
          k.line('M-38 16H37', '#d5b680', 5)
      ),
    say('yes', 304, 96, 169, [206, 145]),
    counter(217),
    item('soup', 310, 196, 200),
    glint(376, 161)
  ),
  krzyż: scene(
    'mint',
    item('shop', 239, 210, 239, 'rest', 0, 'teal'),
    (t, k) =>
      k.at(
        239,
        82,
        k.line('M-43 0H43M0-43V43', '#1a8554', 37) + k.line('M-44-11H-17M-9-35V-14', '#62d08a', 6),
        { scale: 1 + 0.08 * k.swing(t, 2) }
      ),
    glint(279, 44)
  ),
  departament: scene(
    'lilac',
    item(portico, 108, 124, 154),
    pal('clerk', 364, 181, 'read', 242),
    counter(213),
    offer('letter', 210, 205, 158, -1, 'rudek', 137, -9),
    (t, k) => {
      const u = k.beat(t, 0.16, 0.51);
      return k.at(
        244 + 73 * (1 - u),
        169 + 62 * u,
        box(k, 0, 0, 81, 18, 4, 'navy') +
          box(k, 0, -20, 32, 34, 8, 'wood') +
          ball(k, 0, -49, 21, 'wood'),
        { angle: 8 * (1 - u) }
      );
    },
    fade(0.32, 0.44, 0.78, 0.96, item('yes', 244, 235, 74))
  ),
  czyn: scene(
    'rose',
    pal('son', 104, 180, 'point', 264),
    pal('girl', 369, 169, 'beam', 270),
    counter(234),
    slide(99, 0, item('cake', 175, 220, 139)),
    item('heart', 234, 101, 110, 'pulse')
  ),
  ciężarówka: scene(
    'sky',
    (t, k) =>
      k.path('M-3 297L486 292V360H-3Z', '#8594af') +
      k.line('M7 335H101M151 334H261M311 333H404', cream, 7),
    slide(43, 0, together(item(van, 196, 173, 357), item('sofa', 145, 137, 123, 'rest', 0, 'gold')))
  ),
  głód: scene(
    'night',
    item('moon', 75, 69, 82),
    item('closedFridge', 342, 182, 242),
    pal('boy', 112, 194, 'sad'),
    think('bread', 202, 86, 149, [152, 145]),
    (t, k) =>
      both((s) =>
        k.at(113, 251, k.line('M40-19Q58-3 40 14M50-26Q78 1 50 21', 'gold', 5), {
          sx: s,
          opacity: 0.64 + 0.33 * k.swing(t, 5),
        })
      )
  ),
  bezpośredni: scene(
    'sky',
    item('city', 97, 88, 124),
    item('mountain', 384, 83, 133),
    (t, k) =>
      k.line('M94 159H388', 'teal', 8) +
      both((s) => ball(k, 240 + 145 * s, 159, 11, 'teal')) +
      k.line('M19 300H459M19 311H459', '#6a5362', 5),
    slide(230, 0, item('train', 124, 222, 199))
  ),
  stowarzyszenie: scene(
    'peach',
    pal('man', 97, 161, 'talk', 242),
    pal('woman', 237, 176, 'talk', 228),
    pal('grandpa', 374, 158, 'talk', 239),
    counter(208),
    item('openBook', 236, 227, 111),
    item('coffee', 91, 222, 77),
    item('coffee', 390, 226, 76),
    (t, k) =>
      each(3, (i) =>
        k.at(101 + i * 138, 183 - (i % 2) * 18, k.star(0, 0, 10, 'gold'), {
          angle: 5 * k.swing(t, 3),
        })
      ),
    glint(263, 48, 15)
  ),
  // A threatening silhouette is seen only on a film screen.
  terrorysta: scene(
    'night',
    item('screen', 237, 164, 389),
    (t, k) =>
      k.at(
        143,
        161,
        k.oval(0, 41, 71, 34, 'navy') +
          rect(k, 0, -17, 93, 105, 43, 'navy') +
          rect(k, 0, -19, 75, 31, 16, '#eaa478') +
          k.line('M-25-24L-7-15M7-15L25-24', '#3e1b25', 7) +
          k.line('M-16-13v1M16-13v1', '#3e1b25', 6)
      ),
    item('plane', 309, 161, 131, 'sway', -20),
    item('exclaim', 381, 93, 66, 'pulse')
  ),
  śnieg: scene(
    'night',
    item('city', 233, 199, 254),
    weather('snow', 58),
    (t, k) => k.path('M-4 301Q101 267 212 300Q290 277 485 296V365H-4Z', 'paper'),
    item('snow', 104, 94, 116, 'spin')
  ),
  siedziba: scene(
    'sky',
    item('tower', 211, 169, 276, 'rest', 0, 'teal'),
    item('tree', 80, 215, 145),
    item('pin', 340, 103, 136, 'float'),
    slide(-43, 0, pal('chief', 374, 150, 'walk')),
    slide(-43, 0, item('briefcase', 345, 283, 74))
  ),
  rasa: scene(
    'butter',
    pal('dog', 122, 207, 'smile'),
    (t, k) =>
      k.shadow(333, 307, 98) +
      k.at(
        313,
        220,
        k.oval(20, 29, 78, 40, '#8a401e') +
          k.line('M76 21Q109-4 96-45', 'wood', 12) +
          both(
            (s) =>
              k.line(k.d`M${25 + 43 * s} 30v45`, '#8a401e', 17) +
              k.oval(18 + 43 * s, 73, 18, 10, '#7c3011')
          ) +
          k.at(
            -27,
            -5,
            k.oval(0, 0, 51, 55, 'wood') +
              both((s) => k.oval(s * 49, 5, 14, 41, '#6b2e17')) +
              k.oval(0, 23, 29, 20, '#ffc586') +
              k.at(0, 0, expression(k, t, 'smile'), { scale: 0.75 }) +
              k.oval(1, 7, 9, 7, 'navy'),
            { angle: 6 * k.swing(t, 2) }
          ),
        { scale: 1.04 }
      ),
    (t, k) => k.oval(152, 265, 14, 17, '#78361f', 0.82),
    glint(333, 122, 16)
  ),
  nisko: scene(
    'sky',
    item('sun', 370, 66, 99),
    item('tree', 111, 185, 221),
    slide(99, 0, item('bird', 211, 258, 118, 'rest', 0, 'navy')),
    arrow(264, 73, 271, 204, 11, 'blue')
  ),
  zestaw: scene(
    'mint',
    item('bike', 343, 132, 180),
    (t, k) => box(k, 189, 212, 296, 145, 16, 'teal') + rect(k, 189, 208, 272, 119, 10, '#235766'),
    item('hammer', 109, 194, 163, 'rest', -22),
    item('rule', 177, 193, 142, 'rest', -37),
    item('cable', 267, 202, 132, 'rest', 7),
    (t, k) =>
      box(k, 189, 266, 303, 82, 12, 'teal') +
      box(k, 189, 231, 51, 43, 9, 'steel') +
      box(k, 189, 226, 28, 30, 6, 'gold'),
    glint(208, 236)
  ),
  'poruszać się': scene(
    'sky',
    item('city', 360, 106, 175),
    (t, k) => k.line('M18 303H460', 'navy', 9) + k.motion(89, 212, 60, { tone: 'blue' }),
    slide(161, 0, item(cyclist, 129, 223, 220), 0.02, 0.52, 0.62, 0.99)
  ),
  studiować: scene(
    'butter',
    cast('dzejson', 149, 216, 'read'),
    item(diploma, 342, 194, 153, 'sway', 13),
    (t, k) =>
      k.at(
        146,
        82,
        k.path('M-81 0L0-33L81 0L0 29Z', 'navy') +
          k.line('M55 0V39', 'gold', 5) +
          ball(k, 56, 40, 7, 'gold'),
        { angle: 5 * k.swing(t) }
      )
  ),
  pisanie: scene(
    'lilac',
    (t, k) =>
      box(k, 212, 175, 261, 274, 12, 'paper', 6) +
      each(5, (i) => k.line(k.d`M114 ${99 + i * 39}H306`, 'steel', 3)) +
      k.line('M113 88H253M114 126H283', 'blue', 6),
    writing(116, 166, 146, 'teodor'),
    glint(321, 278)
  ),
  rewolucja: scene(
    'sky',
    cast('teodor', 111, 189, 'glad'),
    (t, k) =>
      each(7, (i) =>
        k.oval(
          199 + i * 28,
          294 + 6 * (i % 2),
          7,
          4,
          'wood',
          1 - k.hold(t, 0.06 + i * 0.05, 0.16 + i * 0.05, 0.61, 0.89)
        )
      ),
    slide(146, 0, item('robot', 203, 263, 159), 0.02, 0.48, 0.7, 0.98),
    think('vacuum', 303, 97, 181, [169, 168]),
    glint(376, 215),
    glint(225, 273, 19, 0.09)
  ),
  mail: scene(
    'mint',
    item('laptop', 227, 193, 305),
    slide(96, -64, item('envelope', 222, 171, 153, 'rock')),
    arrow(308, 193, 404, 138, 19, 'blue')
  ),
  utrata: scene(
    'peach',
    item('screen', 334, 131, 213),
    pal('son', 103, 187, 'ask'),
    think('remote', 169, 85, 139, [136, 146]),
    item('question', 336, 129, 109, 'pulse'),
    item('sofa', 325, 261, 175)
  ),
  przewaga: scene(
    'sky',
    (t, k) => box(k, 241, 91, 253, 99, 16, 'navy') + k.write('3 : 1', 239, 87, 63, cream),
    pal('boy', 126, 162, 'cheer'),
    pal('son', 366, 148, 'sad'),
    item('ball', 226, 262, 112, 'bounce')
  ),
  koszula: scene(
    'lilac',
    shade(235, 303, 167),
    item('coat', 234, 176, 299, 'rest', 0, 'paper'),
    (t, k) =>
      k.at(314, 223, k.path(k.scallop(0, 0, 19), 'red') + k.oval(16, -28, 6, 6, 'red'), {
        scale: k.pop(t, 0.19, 0.51) * (1 - k.ramp(t, 0.8, 1)),
      })
  ),
  godny: scene(
    'mint',
    pal('man', 113, 160, 'read', 232),
    pal('grandpa', 347, 166, 'think', 235),
    chessboard,
    item('chess', 157, 218, 122, 'rest', -4, 'cream'),
    slide(-49, 0, item('chess', 321, 204, 124))
  ),
  delikatny: scene(
    'rose',
    item('washer', 359, 183, 193),
    (t, k) => {
      const y = 157 + 13 * k.swing(t, 2);
      return (
        item('shirt', 161, y, 203, 'rest', -12, 'pink')(t, k) +
        k.hand(174, y + 47, 163, { pose: 'open', whose: 'szarlotka', angle: 22 })
      );
    },
    glint(213, 101)
  ),
  genialny: scene(
    'night',
    pal('woman', 135, 224, 'cheer'),
    rays(324, 142, 87),
    item('bulb', 324, 158, 199, 'pulse'),
    item('star', 406, 192, 87, 'pulse'),
    glint(324, 77)
  ),
  medal: scene(
    'sky',
    shade(226, 312, 165),
    item('medal', 225, 171, 299, 'sway'),
    glint(274, 184, 30),
    item('coffee', 380, 258, 127)
  ),
  oskarżenie: scene(
    'peach',
    pal('girl', 316, 228, 'wow'),
    item('cake', 115, 228, 124, 'rest', -5),
    point(234, 216, 42, 117, 'rudek'),
    item('exclaim', 393, 69, 86, 'pulse'),
    (t, k) => each(8, (i) => k.oval(287 + i * 8, 244 + 11 * k.swing(i / 6), 5, 4, '#833c2d'))
  ),
  telewizor: scene(
    'mint',
    item('screen', 211, 159, 309),
    (t, k) =>
      k.at(212, 144, k.path('M-31-42L50 0L-31 42Z', cream), { scale: 1 + 0.1 * k.swing(t, 3) }),
    (t, k) => {
      const u = k.hold(t, 0.06, 0.36, 0.65, 0.95);
      return (
        item('remote', 388 - 41 * u, 244 - 34 * u, 159, 'rest', -31)(t, k) +
        k.hand(407 - 41 * u, 270 - 34 * u, 96, { pose: 'grab', angle: -37, whose: 'rudek' })
      );
    }
  ),
  urodzić: scene(
    'rose',
    pal('mother', 193, 247, 'beam'),
    (t, k) =>
      k.at(263, 230 + 5 * k.swing(t, 2), person(k, t, 'baby', 'sleep'), { angle: 54, scale: 0.7 }) +
      k.line('M166 216Q162 288 277 269', 'plum', 20) +
      k.oval(274, 266, 16, 13, '#ffc08b'),
    item('heart', 351, 98, 104, 'pulse'),
    glint(394, 130, 12)
  ),
  spojrzenie: scene(
    'peach',
    (t, k) => {
      const u = k.hold(t, 0.12, 0.43, 0.65, 0.95);
      return k.at(
        240,
        126,
        both((s) =>
          k.at(
            s * 141,
            24,
            k.oval(0, 0, 45, 91, '#853518') +
              k.oval(1, 5, 39, 75, '#ad481c') +
              k.line('M-16-31Q-27 4-10 33', '#d5692e', 7),
            { angle: s * (-14 + 4 * k.swing(t, 2)) }
          )
        ) +
          ball(k, 0, 0, 140, '#c66128', 0.76) +
          k.path('M-16-100Q-22-29-47-10L4 2L38-7Q13-30 17-103Z', '#fbd19d') +
          both(
            (s) =>
              k.oval(s * 30, 65, 57, 38, '#ffd9a1') +
              k.oval(62 * s + 4, 0, 50, 53, cream) +
              k.at(
                60 * s - 11 + 29 * u,
                10,
                k.oval(1, 0, 27, 34, '#382030') +
                  k.oval(-7, -12, 9, 10, '#fff') +
                  k.oval(4, 16, 10, 6, '#824623')
              ) +
              k.at(62 * s + 7, -57, k.line('M-26 4Q-4-10 21 3', '#643323', 10), {
                angle: s * 6 * k.swing(t, 2),
              })
          ) +
          k.oval(0, 58, 27, 19, '#382030') +
          k.oval(-8, 53, 9, 5, cream, 0.7)
      );
    },
    counter(213),
    (t, k) =>
      both((s) =>
        k.at(
          240 + 135 * s,
          210 + 2 * k.swing(t, 3),
          ball(k, 0, 0, 38, 'orange', 0.63) + k.line('M-14 3V16M7 3V18', '#b75d25', 4)
        )
      ),
    (t, k) => item('cake', 130 + 220 * k.hold(t, 0.12, 0.43, 0.65, 0.95), 246, 137)(t, k),
    glint(368, 164)
  ),
  korekta: scene(
    'sky',
    item('letter', 215, 198, 269),
    (t, k) => k.line(k.d`M141 121H${146 + 125 * k.hold(t, 0.1, 0.55, 0.8, 1)}`, 'red', 7),
    slide(125, 0, item('pen', 207, 70, 153, 'rest', 9, 'red'), 0.1, 0.55, 0.8, 1)
  ),
  platforma: scene(
    'lilac',
    item('laptop', 219, 180, 329),
    (t, k) =>
      rect(k, 219, 154, 229, 169, 8, 'paper') +
      rect(k, 219, 91, 230, 41, 7, 'navy') +
      each(4, (i) => rect(k, 135 + i * 56, 210, 43, 16, 5, i < 3 ? 'leaf' : 'steel')) +
      k.check(243, 151, 31, 'teal') +
      k.at(150, 152, raw('book', t, k, 'plum'), { scale: 0.38, angle: -11 }),
    point(304, 204, -61, 115, 'teodor')
  ),
  ministerstwo: scene(
    'sky',
    item(portico, 205, 177, 308),
    item('flag', 341, 86, 130, 'sway'),
    item('list', 337, 237, 146, 'rock', 14)
  ),
  domek: scene(
    (t, k) =>
      k.backdrop('sky', { ground: 0 }) +
      k.path('M0 155Q230 200 480 156V360H0Z', 'leaf') +
      k.path('M0 269Q109 213 480 287V360H0Z', 'sky') +
      k.line('M23 306h92M228 291h47M386 339h50', cream, 8),
    item('tree', 318, 138, 213, 'sway'),
    item('house', 186, 174, 157),
    item('house', 82, 131, 108, 'rest', 0, 'teal')
  ),
  odnośnie: scene(
    'butter',
    pal('clerk', 113, 214, 'ask'),
    say('question', 209, 77, 122, [164, 158]),
    (t, k) =>
      k.at(
        337,
        184,
        box(k, 0, 0, 172, 208, 15, 'paper') +
          rect(k, 0, -18, 151, 154, 7, 'sky') +
          k.path('M-76 6Q-13-7 76-5V55H-76Z', 'teal') +
          k.path('M-76 56Q-41-12 76 41V59H-76Z', 'gold') +
          item('palm', 5, -20, 133, 'sway')(t, k) +
          k.sun(-41, -54, 19, t) +
          k.line('M-60 78H23', 'steel', 5),
        { angle: 8 + 3 * k.swing(t) }
      )
  ),
  aktywny: scene(
    'sky',
    cast('dzejson', 215, 223, 'glad'),
    item(weight, 357, 210, 149, 'bounce'),
    item('bolt', 112, 119, 128, 'sway')
  ),
  zabronić: scene(
    'lilac',
    pal('doctor', 113, 225, 'point'),
    say('stop', 264, 95, 170, [179, 171]),
    pal('cat', 370, 164, 'angry'),
    item('bag', 286, 269, 118, 'rock'),
    (t, k) => k.line('M305 229L350 247', 'orange', 19) + k.oval(305, 229, 10, 9, cream)
  ),
  nudny: scene(
    'night',
    item('film', 162, 128, 227),
    pal('boy', 346, 163, 'sleep'),
    item('fries', 227, 259, 105),
    (t, k) => k.zzz(352, 132, t)
  ),
  cierpienie: scene(
    'rose',
    pal('father', 220, 227, 'sad'),
    (t, k) => {
      const u = k.shake(t, 0.17, 0.77, 7);
      return k.at(
        221 + 6 * u,
        252 - 3 * u,
        box(k, 0, 0, 278, 15, 7, 'steel') +
          both(
            (s) =>
              box(k, 104 * s, 0, 36, 117, 6, 'navy') +
              box(k, 140 * s, 0, 26, 81, 6, 'blue') +
              k.oval(48 * s, -6, 16, 15, '#fab074') +
              k.line(k.d`M${48 * s - 6} -9v8M${48 * s + 3} -9v8`, '#d7895a', 3)
          ),
        { angle: 4 * u }
      );
    },
    item('clock', 376, 96, 105),
    item('droplet', 139, 162, 50, 'float')
  ),
  poznanie: scene(
    'mint',
    item('door', 337, 176, 252),
    pal('woman', 333, 166, 'wave', 281),
    pal('son', 110, 178, 'point'),
    slide(-129, 0, pal('dog', 337, 118, 'smile', 324)),
    say('heart', 201, 94, 141, [146, 180])
  ),
  wołać: scene(
    'butter',
    pal('mother', 124, 227, 'talk'),
    (t, k) =>
      each(3, (i) =>
        k.at(192, 152, k.line('M6-26Q43-6 10 24', 'orange', 8), {
          scale: 0.68 + i * 0.42,
          opacity: 0.6 + 0.4 * k.swing(t, 4, 0.2 * i),
        })
      ),
    pal('boy', 378, 131, 'run'),
    (t, k) => k.table(244, 306, 152, 64),
    item('soup', 257, 225, 125)
  ),
  obrońca: scene(
    'sky',
    (t, k) =>
      k.path('M0 245H480V360H0Z', '#87ca7a') +
      k.line('M58 299V67H412V299M29 301H446', cream, 12) +
      each(9, (i) => k.line(k.d`M${78 + i * 39} 74V292`, cream, 4, 0.8)) +
      each(6, (i) => k.line(k.d`M61 ${96 + i * 33}H408`, cream, 4, 0.73)),
    pal('son', 222, 177, 'cheer'),
    (t, k) => {
      const f = k.hold(t, 0.1, 0.4, 0.57, 0.97);
      return (
        item('ball', 419 - 103 * f, 289 - 94 * f, 87, 'rest', -180 * f)(t, k) +
        k.motion(372, 231, 53, { tone: 'teal', angle: 36 })
      );
    }
  ),
  towarzyszyć: scene(
    'mint',
    pal('man', 113, 197, 'smile', 264),
    (t, k) => k.table(176, 316, 291, 79),
    item('pan', 199, 201, 129),
    pal('dog', 350, 143, 'beam'),
    (t, k) =>
      each(3, (i) => {
        const f = k.after(t, i / 3);
        return k.oval(
          264 + 32 * f,
          212 + 99 * f * f,
          7,
          5,
          'wood',
          k.hold(f, 0.03, 0.13, 0.8, 0.99)
        );
      }),
    think('cutlet', 360, 106, 160, [355, 177])
  ),
  wpuścić: scene(
    'peach',
    pal('woman', 104, 205, 'point'),
    (t, k) =>
      k.door(343, 301, 233, { tone: 'teal', open: 0.86 * k.hold(t, 0.04, 0.32, 0.71, 0.99) }),
    slide(-104, 17, pal('daughter', 347, 147, 'walk', 284), 0.23, 0.57, 0.68, 0.89),
    arrow(279, 93, 185, 115, 26, 'teal')
  ),
  niezależny: scene(
    'butter',
    pal('cat', 175, 235, 'smile'),
    item('crown', 174, 91, 117, 'sway'),
    offer('fish', 332, 244, 154, 1, 'rudek', 97),
    glint(228, 87)
  ),
  pasażer: scene(
    'sky',
    item('tram', 240, 184, 379),
    (t, k) =>
      k.clip(
        k.pill(204, 166, 65, 91, 9),
        k.at(205, 180, person(k, t, 'boy', 'wave'), { scale: 0.47 })
      ),
    arrow(131, 61, 181, 105, 14, 'red', 8)
  ),
  reguła: scene(
    'butter',
    item('shop', 347, 176, 215),
    slide(74, 0, together(pal('boy', 127, 163, 'walk'), item('bag', 83, 263, 89))),
    think('bread', 122, 102, 167, [147, 171]),
    arrow(205, 113, 272, 143, 12, 'teal', 8)
  ),
  wyjaśnienie: scene(
    'sky',
    item('fridge', 133, 177, 244),
    item('remote', 137, 182, 89, 'rest', 63),
    pal('girl', 364, 180, 'talk'),
    say(
      (t, k) => item('screen', 0, -2, 181)(t, k) + item('remote', 63, 32, 89, 'rest', 18)(t, k),
      307,
      81,
      161,
      [322, 165]
    )
  ),
  salon: scene(
    'peach',
    item('landscape', 166, 93, 162),
    item('sofa', 183, 218, 263),
    item('pillow', 119, 207, 96, 'rest', -34),
    (t, k) =>
      k.at(183, 204, pet(k, t, 'dog', 'sleep'), { angle: -67, scale: 0.61 }) +
      k.zzz(166, 154, t, { size: 17 }),
    (t, k) => k.table(382, 303, 125, 101),
    item(lampShade, 404, 149, 137)
  ),
  miasteczko: scene(
    'sky',
    (t, k) =>
      k.path('M0 206Q256 166 480 227V360H0Z', '#93c970') +
      k.path('M0 270Q277 202 480 262V333Q236 291 0 337Z', '#97a9bb'),
    item('church', 219, 126, 180),
    item('house', 98, 178, 143),
    item('shop', 360, 173, 169),
    item('pizza', 361, 170, 70, 'sway'),
    slide(162, 0, item(cyclist, 102, 275, 111))
  ),
  'różnić się': scene(
    'mint',
    pal('son', 120, 204, 'smile'),
    pal('son', 356, 204, 'smile'),
    item('cap', 354, 120, 155, 'rest', 7),
    (t, k) => {
      const f = k.hold(t, 0.12, 0.43, 0.65, 0.95);
      const x = 181 + 155 * f;
      return (
        item('lens', x, 91, 135)(t, k) +
        k.hand(x + 45, 133, 81, { pose: 'grab', angle: -63, whose: 'teodor' })
      );
    }
  ),
  odbiór: scene(
    'sky',
    pal('clerk', 301, 179, 'smile', 242),
    counter(215),
    slide(-69, 0, item('parcel', 270, 203, 174)),
    (t, k) => {
      const f = k.hold(t, 0.15, 0.4, 0.68, 0.9);
      return k.hand(52 + 93 * f, 256 - 32 * f, 106, { pose: 'grab', angle: 51, whose: 'teodor' });
    },
    item('yes', 404, 109, 91, 'show')
  ),
  wtorek: weekday(2, 'yes', 'sky'),
  dama: scene(
    'rose',
    pal('gran', 223, 235, 'smile'),
    (t, k) =>
      k.at(
        221,
        91,
        k.oval(0, 0, 112, 21, 'plum') +
          box(k, 0, -26, 133, 61, 23, 'plum') +
          k.line('M-61-8H59', 'pink', 13) +
          blossom(k, 61, -15, 29, 'paper'),
        { angle: 4 * k.swing(t) }
      ),
    item('bag', 291, 276, 96, 'sway'),
    (t, k) => both((s) => k.oval(223 + s * 48, 258 + 2 * k.swing(t, 2), 15, 17, 'paper'))
  ),
  byle: scene(
    'butter',
    pal('boy', 123, 180, 'ask', 241),
    say('clock', 262, 92, 181, [180, 128]),
    counter(219),
    item('fries', 141, 216, 129),
    item('salad', 353, 211, 137),
    item('stop', 353, 218, 103, 'show')
  ),
  struktura: scene(
    'mint',
    (t, k) => k.line('M242 118V168M98 208V168H384V205M242 168V204', 'teal', 8),
    pal('gran', 242, 109, 'smile', 135),
    pal('son', 98, 108, 'wave'),
    pal('mother', 242, 117, 'smile'),
    pal('father', 384, 120, 'point')
  ),
  dotąd: scene(
    'sky',
    item('week', 239, 121, 207),
    counter(238),
    item('plant', 110, 194, 163),
    item('cactus', 232, 223, 105),
    item('plant', 358, 181, 179, 'rest', 0, 'teal'),
    glint(151, 131, 16),
    glint(403, 113, 18, 0.18)
  ),
  wyborczy: timed(
    4650,
    0.23,
    scene('sky', item('school', 134, 136, 217), item(ballot, 322, 184, 222), glint(414, 152))
  ),
  wykluczyć: scene(
    'peach',
    pal('son', 106, 169, 'no'),
    pal('dog', 372, 163, 'talk'),
    (t, k) => k.table(240, 318, 160, 103),
    item('cake', 235, 175, 124),
    item('no', 101, 89, 82, 'show'),
    item('question', 362, 98, 93, 'pulse'),
    (t, k) => each(5, (i) => k.oval(349 + 12 * i, 272 + 12 * k.swing(i / 5), 6, 4, '#814029'))
  ),
  pozbawić: scene(
    'night',
    item('moon', 86, 79, 107),
    nap('boy', 209, 181, 308, 'blue', 'sad'),
    (t, k) =>
      each(4, (i) => {
        const u = k.after(t, i / 4);
        return k.at(
          427 - 217 * u,
          133 - 54 * Math.sin(Math.PI * u),
          k.note(0, 0, 39 + 12 * u, 'gold'),
          { angle: 11 * k.swing(u, 2), opacity: k.hold(u, 0.02, 0.19, 0.73, 0.96) }
        );
      }),
    item('radio', 397, 249, 122, 'rock')
  ),
  strategia: scene(
    'mint',
    chessboard,
    item('chess', 148, 189, 147, 'rest', 0, 'paper'),
    item('chess', 341, 191, 137),
    (t, k) =>
      k.line('M155 103L250 106V183H288', 'teal', 8) +
      k.line('M279 165L301 183L279 201', 'teal', 8) +
      k.oval(153, 104, 11, 11, 'teal'),
    point(251, 126, -111, 89, 'rudek')
  ),
  republika: scene(
    'peach',
    item(portico, 236, 162, 291),
    item('openBook', 157, 245, 173),
    item('flag', 371, 110, 134, 'sway')
  ),
  dodatkowo: scene(
    'mint',
    item('parcel', 157, 197, 225),
    item('coins', 311, 260, 131),
    offer('money', 315, 167, 151, 1, 'rudek', 125, -8),
    item('plus', 246, 109, 71, 'show')
  ),
  ludzkość: scene(
    'night',
    item('globe', 243, 186, 245),
    pal('woman', 105, 147, 'wave'),
    pal('man', 377, 133, 'wave'),
    item('moon', 375, 76, 105),
    item('rocket', 92, 84, 104, 'float', 31)
  ),
  spod: scene(
    'peach',
    (t, k) => k.shadow(202, 301, 163),
    slide(213, 0, pal('cat', 155, 128, 'smile', 316)),
    (t, k) =>
      box(k, 55, 201, 23, 199, 9, 'wood') +
      box(k, 302, 229, 24, 141, 8, 'wood') +
      box(k, 178, 168, 239, 80, 17, 'cream') +
      box(k, 175, 202, 253, 23, 5, 'wood') +
      box(k, 202, 161, 167, 65, 11, 'sky') +
      k.line('M137 134V189', cream, 6),
    item('pillow', 105, 132, 95, 'rest', -9),
    fade(0.12, 0.37, 0.69, 0.97, arrow(128, 260, 254, 265, 14, 'blue'))
  ),
  galeria: scene(
    'sky',
    (t, k) =>
      box(k, 238, 151, 369, 226, 14, 'steel') +
      rect(k, 238, 154, 320, 197, 12, '#edf6ff') +
      each(6, (i) => box(k, 105 + i * 53, 84, 38, 43, 5, 'sky')),
    item('shop', 135, 188, 171),
    item('shop', 344, 188, 171, 'rest', 0, 'teal'),
    slide(76, 0, together(pal('woman', 167, 146, 'walk'), item('bag', 133, 276, 85)))
  ),
  wieczny: scene(
    'lilac',
    cast('profesor', 119, 211, 'read'),
    (t, k) => {
      const a = 2 * Math.PI * t;
      const track = each(
        81,
        (i) =>
          k.d`${i ? 'L' : 'M'}${87 * Math.sin((i * Math.PI) / 40)} ${-49 * Math.sin((i * Math.PI) / 20)}`
      );
      return k.at(
        334,
        146,
        k.line(track, 'blue', 21) + ball(k, 87 * Math.sin(a), -49 * Math.sin(2 * a), 13, 'gold'),
        { angle: -6 }
      );
    },
    item('ticket', 339, 258, 123, 'rest', 9)
  ),
  założenie: scene(
    'butter',
    pal('mother', 111, 199, 'think'),
    think(
      (t, k) =>
        k.at(-26, 12, person(k, t, 'baby', 'sleep'), { scale: 0.86, angle: -37 }) +
        item(watch(8), 71, -15, 99)(t, k),
      307,
      126,
      254,
      [179, 171]
    ),
    item('pillow', 326, 254, 159, 'rest', 12)
  ),
  miliard: scene(
    'mint',
    (t, k) => k.write('1 000 000 000', 241, 85, 44, 'navy'),
    item('money', 152, 211, 198, 'rock'),
    item('coins', 313, 201, 183),
    glint(316, 144, 24)
  ),
  podział: scene(
    'sky',
    pal('father', 105, 171, 'talk', 218),
    pal('woman', 353, 171, 'talk', 218),
    counter(210),
    item('pan', 115, 224, 112),
    item('sink', 356, 248, 134),
    (t, k) =>
      k.at(239, 271, pet(k, t, 'dog', 'beam'), { scale: 0.69 }) +
      each(5, (i) => k.oval(191 + i * 17, 321 + 7 * k.swing(i / 5), 5, 4, 'wood'))
  ),
  miara: scene(
    'peach',
    pal('father', 218, 246, 'smile'),
    (t, k) => {
      const u = k.hold(t, 0.12, 0.42, 0.71, 0.94);
      const x = 402 - u * 85;
      return (
        k.line(k.d`M164 220Q211 252 275 224L${x} 227`, 'gold', 19) +
        each(10, (i) =>
          k.line(k.d`M${172 + i * 11} ${224 + 11 * Math.sin((i / 9) * Math.PI)}v6`, 'wood', 3)
        ) +
        k.hand(x - 17, 228, 93, { pose: 'grab', angle: -76, whose: 'teodor' })
      );
    },
    (t, k) => k.at(88, 169, raw('rule', t, k), { angle: -47, scale: 1.04 })
  ),
  papieros: scene(
    'sky',
    (t, k) =>
      k.at(
        235,
        184,
        box(k, 0, 0, 261, 40, 7, 'paper') +
          rect(k, 86, -2, 83, 38, 5, 'orange') +
          box(k, -124, -2, 17, 37, 4, 'wine'),
        { angle: -9 }
      ),
    item('stop', 234, 186, 287, 'show')
  ),
  zaledwie: scene(
    'mint',
    item('vacuum', 318, 248, 175),
    (t, k) =>
      k.clock(157, 171, 117, { hour: 9, minute: 0 }) +
      k.path('M157 171V72A99 99 0 0 1 207 85Z', 'gold', 0.63) +
      k.at(157, 171, k.line('M0 0V-97', 'coral', 8), {
        angle: 30 * k.hold(t, 0.09, 0.43, 0.76, 0.98),
      }),
    glint(366, 176)
  ),
  kółko: scene(
    'sky',
    item('today', 213, 181, 315),
    (t, k) =>
      k.at(174, 184, k.line(k.disc(0, 0, 29), 'red', 7), { scale: 0.95 + 0.11 * k.swing(t, 2) }),
    item('pen', 353, 152, 176, 'sway', -8, 'red')
  ),
  cudownie: scene(
    'dusk',
    nap('girl', 185, 183, 290, 'plum'),
    item('bird', 384, 252, 131, 'bounce', 0, 'coral'),
    item('sun', 369, 77, 115),
    glint(275, 137)
  ),
  ominąć: scene(
    'peach',
    item('door', 390, 156, 214),
    (t, k) => k.table(197, 241, 163, 77),
    item('birthday', 197, 110, 148),
    (t, k) => {
      const f = k.hold(t, 0.09, 0.58, 0.67, 0.95);
      return pal('son', 70 + 308 * f, 114, 'walk', 306 + 29 * Math.sin(Math.PI * f))(t, k);
    },
    (t, k) => k.motion(130, 291, 64, { tone: 'teal' })
  ),
  młodzież: scene(
    'sky',
    (t, k) =>
      k.path('M0 203Q275 175 480 193V360H0Z', 'teal') +
      k.path('M0 249Q255 228 480 285V360H0Z', 'gold'),
    pal('son', 100, 186, 'wave'),
    pal('daughter', 245, 179, 'beam'),
    pal('boy', 385, 192, 'cheer'),
    item('note', 161, 76, 94, 'bounce'),
    item('note', 328, 87, 71, 'float', 17, 'coral')
  ),
};
