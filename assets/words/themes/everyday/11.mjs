import { scene, item, pal, shade, glint, arrow, slide, rays, think } from '../first/stage.mjs';
import { city, prop, flag, uniform, frame, waves, digit } from './often.mjs';
import { box, repeat, relief, cat, bubbles, leaf, drop } from './stage.mjs';
import { shoe, jacket } from './wardrobe.mjs';
import { bed, movingBox, armchair } from './furniture.mjs';
import { jar } from './shopping.mjs';
import { soup, bun, plate, cake } from './kitchen.mjs';
import { cottage } from './renting.mjs';
import { thermometer } from '../world/winter.mjs';
import { friend, portrait } from '../people/actors.mjs';
import { book, bolt, envelope } from '../people/props.mjs';
import { diner } from './cooking.mjs';
import { meadow } from '../language/trail.mjs';
import { ladder, wrench } from './repairs.mjs';

function foot(t, k) {
  return (
    k.shadow(236, 294, 191) +
    k.at(
      236,
      181,
      relief(
        k,
        'M-136-132L-48-134Q-45-8 43 23Q108 42 129 63Q166 117 5 99C-43 86-88 109-129 87C-175 57-126 11-128-38Z',
        '#f3ac77',
        7
      ) +
        k.path('M-137-133L-49-134L-43-70L-132-66Z', 'blue') +
        k.line('M-130-83L-52-86', '#b8e4ff', 8) +
        k.line('M-80 32Q-64 47-49 32M85 65Q61 80 77 96M112 71L103 90', '#be6a51', 6) +
        k.line('M-141 41Q-147 60-124 73', '#ffe0ac', 8),
      { angle: 3 * k.swing(t, 2) }
    ) +
    k.arrow(349, 81, 285, 174, { width: 11, tone: 'teal' })
  );
}

function beer(t, k) {
  const bubblesTop = repeat(8, (i) =>
    k.oval(-94 + 26 * i, -78 - 16 * Math.cos(i) - 5 * k.swing(t, 3, i / 5), 28, 27, 'paper')
  );
  return (
    k.shadow(223, 309, 171) +
    k.at(
      206,
      184,
      k.line('M79-32Q159-84 158 11T79 79', '#6487ac', 33) +
        k.line('M77-39Q156-91 155 4T77 72', '#d2eef9', 24) +
        relief(k, k.pill(0, 8, 212, 214, 21), 'steel', 8) +
        box(k, 0, 1, 191, 191, 'gold', 15) +
        repeat(4, (i) => box(k, -63 + 42 * i, 11, 24, 142, 'orange', 11, 0.68)) +
        bubbles(k, 0, 60, t, 4, 8) +
        bubblesTop +
        box(k, -54, -44, 27, 84, 'paper', 13) +
        k.line('M-84-50V68', '#fffcea', 7, 0.83)
    )
  );
}

function video(t, k) {
  return (
    k.shadow(219, 274, 151) +
    k.at(
      215,
      182,
      box(k, -4, -99, 141, 61, 'navy', 25) +
        box(k, -4, -99, 102, 24, 'sky', 8) +
        relief(k, 'M91-43L186-97Q215-111 215-85V78Q206 101 186 79L91 28Z', 'navy', 6) +
        box(k, 197, -4, 25, 176, 'steel') +
        relief(k, k.pill(-26, 0, 268, 168, 26), 'teal', 8) +
        box(k, -57, -4, 151, 108, 'navy') +
        box(k, -57, -4, 133, 91, 'sky') +
        k.path('M-118 37L-77-21L-49 14L-28-14L9 37Z', 'leaf') +
        k.oval(-13, -29, 13, 13, 'gold') +
        k.oval(61, -44, 19, 19, 'navy') +
        k.oval(61, -44, 14, 14, 'red', 0.61 + 0.38 * k.swing(t, 5)) +
        k.line('M34 14H78M34 33H71', '#ffe4c1', 7),
      { angle: 3 * k.swing(t) }
    )
  );
}

function code(t, k) {
  return (
    relief(k, k.pill(220, 177, 223, 295, 26), 'navy', 9) +
    box(k, 220, 82, 179, 62, '#9bdec6') +
    repeat(4, (i) =>
      k.oval(168 + i * 34, 82, 10, 10, 'navy', k.hold(t, i * 0.08, 0.1 + i * 0.08, 0.82, 1))
    ) +
    repeat(9, (i) =>
      k.at(
        160 + (i % 3) * 60,
        153 + 56 * Math.floor(i / 3),
        box(k, 0, 0, 48, 40, 'steel', 8) + k.write(String(i + 1), 0, 0, 22, 'navy')
      )
    ) +
    k.hand(222 - 60 * k.swing(t, 2), 208 + 56 * k.swing(t), 94, { whose: 'teodor', angle: -46 })
  );
}

function address(t, k) {
  const u = k.hold(t, 0.11, 0.52, 0.71, 0.96);
  return (
    cottage(k, 304, 272, 0.72, 'teal') +
    k.at(
      151,
      192,
      relief(k, k.pill(0, 0, 189, 129, 9), 'paper', 5) +
        box(k, 62, -38, 37, 35, 'coral') +
        k.line('M-70-34H19M-70-14H39M-26 12H54M-26 32H68', '#aa896c', 7),
      { angle: -11 }
    ) +
    item('pin', 357, 72 + 17 * u, 111, 'bounce')(t, k) +
    box(k, 311, 150, 51, 28, 'blue') +
    k.write('14', 311, 150, 20, 'paper')
  );
}

function planet(t, k) {
  return (
    k.at(
      237,
      181,
      k.oval(0, 3, 179, 61, '#7864ba') +
        k.oval(0, -2, 156, 47, 'navy') +
        k.oval(0, 0, 108, 108, 'orange') +
        k.oval(-5, -6, 104, 101, 'gold') +
        k.path('M-92-51Q0-8 96-45L102-22Q0 16-103-27Z', '#d16434') +
        k.path('M-105-12Q0 31 107-8L105 11Q9 54-104 9Z', '#ffe68d') +
        k.line('M-74-57Q-62-78-37-84', '#fff2c3', 8) +
        k.path('M-180-5C-170 75 174 75 178-5C179 92-180 88-180-5Z', '#b7a4fd') +
        k.at(0, 0, k.oval(0, -143, 16, 16, 'sky'), { angle: 360 * t }),
      { angle: -22 + 4 * k.swing(t) }
    ) +
    k.sparkle(84, 71, 16 + 6 * k.swing(t, 2)) +
    k.sparkle(383, 289, 12 + 5 * k.swing(t))
  );
}

function weekend(t, k) {
  return (
    k.shadow(229, 286, 186) +
    relief(k, k.pill(230, 165, 350, 239, 14), 'paper', 8) +
    box(k, 230, 75, 353, 66, 'coral') +
    repeat(4, (j) => box(k, 98 + j * 87, 45, 19, 44, 'steel')) +
    repeat(21, (i) =>
      box(
        k,
        88 + (i % 7) * 47,
        141 + Math.floor(i / 7) * 49,
        40,
        40,
        i % 7 >= 5 ? 'teal' : '#e6d3bc',
        7,
        i % 7 >= 5 ? 0.16 + 0.84 * k.hold(t, 0.01 * i, 0.18 + 0.01 * i, 0.68, 0.99) : 1
      )
    ) +
    k.line(k.pill(346, 190, 92, 157, 8), 'pine', 5) +
    k.sparkle(376, 155, 17 * k.beat(t, 0.23, 0.57))
  );
}

function berry(k, x, y, n) {
  return k.at(
    x,
    y,
    relief(k, 'M-56-1C-88-85 76-92 60-10Q48 45 4 66Q-34 61-56-1Z', 'red', 6) +
      repeat(3, (i) =>
        k.line(k.d`M${-29 + i * 26} -22v2M${-22 + i * 23} 6v2M${-15 + i * 19} 26v1`, '#ffec85', 6)
      ) +
      leaf(k, 1, -57, 8, 0.71) +
      leaf(k, 0, -58, 179, 0.76),
    { angle: n }
  );
}

function strawberries(t, k) {
  return (
    item('month', 173, 159, 236)(t, k) +
    berry(k, 347, 178, -11 + 7 * k.swing(t)) +
    berry(k, 266, 240, 23)
  );
}

function rider(t, k) {
  const phase = 4 * Math.PI * t;
  const x = 172 + 136 * k.hold(t, 0.07, 0.66, 0.78, 1);
  const pedal = (s) => {
    const ax = s * 18 * Math.cos(phase);
    const ay = s * 18 * Math.sin(phase);
    return (
      k.line(
        k.d`M-28-43L${13 + 0.52 * ax} ${-27 + 0.45 * ay}L${ax} ${17 + ay}`,
        s < 0 ? '#344864' : 'blue',
        23
      ) +
      k.oval(ax + 5, 19 + ay, 18, 8, 'navy') +
      k.line(k.d`M${ax - 12} ${25 + ay}h33`, 'steel', 5)
    );
  };
  return (
    meadow(k, true) +
    k.sun(377, 56, 31, t) +
    item('bus', 364 - 55 * k.swing(t), 135, 133)(t, k) +
    k.line('M233 184H480', '#9e8873', 8) +
    k.at(
      x,
      216,
      k.shadow(0, 89, 145) +
        pedal(-1) +
        [-1, 1]
          .map((s) =>
            k.at(
              s * 77,
              39,
              repeat(5, (i) =>
                k.at(0, 0, k.line('M-42 0H42', 'steel', 3), { angle: i * 36 + 720 * t })
              ) +
                k.line(k.disc(0, 0, 46), 'navy', 10) +
                k.oval(0, 0, 8, 8, 'steel')
            )
          )
          .join('') +
        k.line('M-77 39L-33-28H43L-2 17H-65M0 17L-41-55M77 39L37-60H57', 'teal', 12) +
        k.line('M-58-54H-20M39-60H59', 'navy', 13) +
        k.line('M-29-44L-33-27', 'coral', 48) +
        k.line('M-18-68L39-56', 'coral', 23) +
        k.oval(44, -57, 14, 13, 'cream') +
        pedal(1) +
        k.at(
          -21,
          -111 + 2 * k.swing(t, 2),
          portrait(k, t, 'pup', { mood: 'smile', look: [3, 0] }) +
            k.path('M-87-23Q-86-115 0-115Q82-115 87-42L19-52Z', 'coral') +
            k.line('M-62-44Q-45-84-5-94M32-62L65-60', '#ffdea0', 8),
          { scale: 0.65, angle: 7 }
        )
    )
  );
}

function dawn(t, k) {
  const page = 3 * k.swing(t);
  return (
    k.moon(375, 73, 36) +
    bed(k, 217, 318, 0.93, 1, 'navy') +
    cat(k, t, 217, 124 + page, 0.76, { mood: 'joy', angle: 4 }) +
    k.at(
      219,
      219,
      book(
        k,
        0,
        0,
        137,
        prop('whale', 0, 0, 69)(t, k),
        k.line('M-25-24H24M-25-7H29M-25 9H16M-25 25H19', 'steel', 5)
      ) +
        k.oval(-65, 4, 14, 13, 'orange') +
        k.oval(65, 4, 14, 13, 'orange'),
      { angle: page }
    ) +
    k.zzz(141, 109, t, { size: 21, tone: 'paper', side: -1 })
  );
}

export const pictures = {
  prawnik: scene(
    'peach',
    city('judge', 152, 177, 241, 'sway'),
    city('form', 337, 177, 182, 'rest', 11),
    city('pen', 295, 226, 137, 'rock')
  ),
  kamera: scene('sky', video, glint(117, 125, 17)),
  misja: scene('night', (t, k) => {
    const arm = k.hold(t, 0.08, 0.46, 0.74, 0.97);
    return (
      k.path('M0 210Q237 135 480 210V366H0Z', '#bd5a43') +
      k.oval(382, 303, 56, 13, '#883d37') +
      k.oval(69, 224, 45, 11, '#823b37') +
      item('globe', 369, 75, 96, 'rest')(t, k) +
      k.shadow(200, 302, 135) +
      k.at(
        187,
        218,
        k.line('M-44-44V-137Q-41-161-19-162H34', 'steel', 15) +
          relief(k, k.pill(5, -139, 122, 57, 15), 'paper', 5) +
          box(k, 5, -139, 104, 42, 'navy') +
          k.oval(-17, -139, 14, 14, 'sky') +
          k.oval(28, -139, 12, 12, 'sky') +
          k.line('M-78-7V-72M-102-73H-52', 'navy', 10) +
          k.oval(-78, -78, 9, 9, 'red') +
          relief(k, k.pill(0, 0, 203, 91, 16), 'paper', 8) +
          box(k, 0, 1, 145, 44, 'blue') +
          repeat(6, (i) => box(k, -57 + i * 23, 1, 16, 31, 'sky', 3)) +
          repeat(3, (i) =>
            k.at(
              -79 + i * 78,
              57,
              k.oval(0, 0, 35, 35, 'navy') +
                k.oval(0, 0, 20, 20, 'steel') +
                k.oval(0, 0, 8, 8, 'navy')
            )
          )
      ) +
      k.line(k.d`M272 194L328 ${122 + 31 * arm}L379 ${164 + 55 * arm}`, 'steel', 16) +
      k.oval(328, 122 + 31 * arm, 17, 17, 'gold') +
      k.at(379, 171 + 55 * arm, k.line('M0 0L-18 17V34M0 0L18 17V34', 'navy', 9)) +
      relief(k, 'M336 288L350 258L382 247L408 262L420 290Z', '#793f39', 5) +
      k.sparkle(382, 246, 14 * arm)
    );
  }),
  studia: scene(
    'lilac',
    city('graduate', 168, 175, 236, 'sway'),
    city('diploma', 346, 245, 143, 'rock', 9),
    item('book', 323, 124, 145, 'sway')
  ),
  kot: scene(
    'butter',
    (t, k) =>
      movingBox(k, 232, 314, 1.14, 1, cat(k, t, 0, -163, 0.77, { angle: 6 * k.swing(t) })) +
      k.oval(170, 189, 28, 21, 'orange') +
      k.oval(279, 188, 28, 22, 'orange')
  ),
  policjant: scene('sky', (t, k) => {
    const direct = k.swing(t, 2);
    return (
      k.path('M0 235H480V360H0Z', '#7388a0') +
      k.line('M0 315H97M211 315H285M388 315H480', '#fffae8', 8) +
      item('policeCar', 342, 211, 213, 'rest')(t, k) +
      friend(k, t, 'bear', 135, 307, 252, {
        coat: 'blue',
        mood: 'talk',
        look: [3, 0],
        head: -4,
        paws: [
          [-93, -140 - 9 * direct],
          [111, -110],
        ],
        hat: uniform(k, 0, -56, 1.14, t, true),
        chest:
          k.star(28, -83, 18, 'gold') +
          k.line('M-43-48H41', 'navy', 14) +
          box(k, 2, -48, 22, 15, 'gold', 4),
        hold:
          k.line('M82-94L147-152', 'paper', 11) +
          k.oval(154, -159, 27, 27, 'paper') +
          k.oval(154, -159, 18, 18, 'red'),
      })
    );
  }),
  nieco: scene(
    'sky',
    (t, k) =>
      thermometer(k, 120, 168, 0.35, 'blue', 0.76) + thermometer(k, 344, 169, 0.45, 'red', 0.76),
    arrow(199, 180, 269, 153, 13, 'teal', 10)
  ),
  ktokolwiek: scene(
    'peach',
    pal('girl', 86, 171, 'ask', 247),
    pal('son', 241, 165, 'ask', 247),
    pal('boy', 395, 171, 'ask', 247),
    (t, k) =>
      box(k, 240, 300, 520, 132, 'wood') +
      plate(k, 242, 276, 138, 'teal') +
      repeat(8, (i) =>
        k.oval(170 + i * 20, 270 + 12 * Math.sin(i), 5 + (i % 3), 4, i % 2 ? 'wood' : 'orange')
      ) +
      k.oval(252, 265, 14, 13, 'red') +
      k.line('M252 255q0-15 17-17', 'pine', 5) +
      item('question', 235, 39, 61, 'pulse')(t, k)
  ),
  poprzez: scene('butter', (t, k) => {
    const play = k.hold(t, 0.09, 0.54, 0.77, 0.98);
    const x = 212 + 58 * play;
    const y = 112 + 119 * play;
    return (
      friend(k, t, 'pup', 124, 300, 208, {
        look: [4, 0],
        head: 6,
        coat: 'teal',
        paws: [
          [-62, -67],
          [(x - 143) / 0.69, (y - 303) / 0.69],
        ],
      }) +
      box(k, 239, 308, 512, 117, 'wood') +
      relief(k, k.pill(327, 239, 225, 122, 14), 'orange', 7) +
      k.path('M218 188L240 155H417L439 188Z', '#ffd791') +
      box(k, 270, 231, 72, 65, '#793e27', 5) +
      k.oval(378, 234, 32, 31, '#793e27') +
      relief(k, k.pill(x, y, 60, 58, 8), 'blue', 5) +
      k.oval(x - 24, y - 6, 15, 14, 'cream') +
      k.oval(163, 279, 31, 31, 'coral') +
      k.sparkle(298, 191, 16 * k.beat(t, 0.41, 0.73))
    );
  }),
  lewy: scene(
    'peach',
    (t, k) => shoe(k, 131, 203, 0.81, 'teal', -5 * k.swing(t)) + shoe(k, 351, 208, 0.75, 'navy', 0),
    arrow(278, 85, 110, 85, 11, 'red', 14)
  ),
  wola: scene('mint', (t, k) => {
    const no = k.hold(t, 0.11, 0.52, 0.72, 0.98);
    return (
      friend(k, t, 'bear', 228, 309, 247, {
        mood: 'think',
        look: [-3, 1],
        head: -5 * no,
        coat: 'teal',
        paws: [
          [-99, -87],
          [106 + 29 * no, -72],
        ],
        hold: item('apple', -111, -109, 108, 'rest', -8)(t, k),
      }) +
      box(k, 238, 326, 500, 118, 'wood') +
      item('candy', 339 + 57 * no, 266, 118, 'rest', 14 * no)(t, k) +
      k.line('M369 173l23-21M385 202l35-5M347 153l9-27', 'coral', 6, no)
    );
  }),
  stopa: scene('mint', foot),
  piwo: scene('butter', beer, glint(153, 101, 21)),
  partner: scene('dusk', (t, k) => {
    const step = k.swing(t, 2);
    return (
      k.path('M196-10H278L435 302H44Z', '#fff7cf', 0.42) +
      k.oval(239, 296, 189, 35, '#ffd9a1', 0.54) +
      friend(k, t, 'bear', 161 + 13 * step, 299, 217, {
        look: [4, 0],
        mood: 'joy',
        coat: 'navy',
        head: 6,
        lean: 2 * step,
        foot: 14 * step,
        paws: [
          [-98, -139],
          [109, -129 - 16 * step],
        ],
        chest: k.path('M-31-113L0-95L32-113V-74L0-89L-31-74Z', 'coral'),
      }) +
      friend(k, t, 'cat', 320 + 13 * step, 298, 214, {
        look: [-4, 0],
        mood: 'joy',
        accessory: 'bow',
        coat: 'coral',
        head: -7,
        lean: -2 * step,
        foot: -13 * step,
        paws: [
          [-110, -129 - 16 * step],
          [99, -142],
        ],
        chest:
          k.path('M-45-88Q0-60 45-88L96-39Q0-2-96-39Z', 'coral') +
          k.line('M-68-42Q0-19 68-42', 'cream', 7),
      }) +
      k.note(93, 56 + 9 * step, 24, 'plum', true) +
      k.note(390, 85 - 10 * step, 23, 'wine') +
      k.sparkle(237, 72, 18 * k.beat(t, 0.12, 0.65))
    );
  }),
  wiadomo: scene('sky', (t, k) => {
    const arrive = k.hold(t, 0.08, 0.61, 0.78, 1);
    return (
      meadow(k) +
      k.path('M0 236H480V360H0Z', '#687991') +
      k.line('M0 312H126M191 312H350M401 312H480', 'paper', 7) +
      k.line('M200 84V244', 'navy', 10) +
      box(k, 200, 89, 77, 67, 'blue') +
      box(k, 200, 84, 48, 31, 'paper') +
      k.oval(187, 101, 5, 5, 'navy') +
      k.oval(214, 101, 5, 5, 'navy') +
      item('bus', 386 - 64 * arrive, 188, 198, 'rest')(t, k) +
      pal('gran', 91, 194, 'beam', 286)(t, k) +
      k.speech(94, 57, 86, 57, k.check(0, 0, 19, 'leaf', arrive), { to: [104, 104] })
    );
  }),
  domowy: scene(
    'peach',
    item('house', 216, 151, 277),
    (t, k) => plate(k, 290, 273, 143) + cake(k, 280, 219, 0.72, 5 * k.swing(t)),
    glint(150, 127)
  ),
  francuski: scene(
    'lilac',
    flag('fr', 192, 144, 245, -6),
    item('film', 329, 234, 189, 'rock'),
    item('note', 112, 270, 81, 'float')
  ),
  jeździć: scene('sky', rider),
  lekcja: scene(
    'mint',
    city('chalkboard', 208, 136, 281),
    pal('boy', 89, 164, 'read'),
    item('openBook', 259, 252, 159, 'rock'),
    item('pen', 348, 222, 127, 'sway')
  ),
  zdecydowanie: scene(
    'peach',
    (t, k) => k.at(201, 195, sofaArt(k, t)),
    item('yes', 355, 103, 112, 'show'),
    rays(349, 103, 47)
  ),
  wolno: scene(
    'sky',
    item('book', 158, 173, 196),
    item('yes', 92, 86, 74, 'show'),
    item('cookie', 333, 177, 163, 'sway'),
    item('no', 365, 224, 109, 'rock')
  ),
  poprzedni: scene(
    'peach',
    frame(124, 196, 161, 'chief'),
    frame(352, 183, 161, 'woman', 5),
    arrow(287, 68, 124, 60, -28, 'teal', 11)
  ),
  utrzymać: scene(
    'sky',
    pal('father', 235, 237, 'hold'),
    item('bag', 126, 245, 150, 'rock'),
    item('bag', 352, 243, 142, 'sway', 6, 'coral'),
    item('egg', 111, 145, 78, 'bounce')
  ),
  morze: scene(
    'sky',
    waves(163, 'teal'),
    item('sun', 339, 87, 135, 'float'),
    item('palm', 112, 185, 229, 'sway'),
    (t, k) => k.path('M-11 275Q157 229 487 340V360H-11Z', 'gold')
  ),
  rzeczywistość: scene(
    'mint',
    pal('man', 128, 206, 'sad'),
    think('palm', 288, 92, 163, [196, 182]),
    item('laptop', 322, 236, 201),
    item('envelope', 382, 180, 98, 'rock')
  ),
  idiota: scene('peach', (t, k) => {
    const tilt = 6 * k.swing(t);
    return (
      friend(k, t, 'pup', 218, 313, 259, {
        look: [2, 4],
        mood: 'wonder',
        head: 8 + tilt,
        paws: [
          [-93, -70],
          [93, -70],
        ],
        hold: book(
          k,
          0,
          -69,
          184,
          k.line('M-27-19H29M-27 0H18M-27 19H31', '#977e76', 6),
          item('chair', 0, 0, 77, 'rest', 180)(t, k)
        ),
      }) +
      item('question', 368, 93, 76, 'pulse')(t, k) +
      k.line('M123 94L105 67M105 128L75 116', 'orange', 6)
    );
  }),
  kultura: scene(
    'lilac',
    city('bank', 162, 160, 227),
    item('art', 315, 191, 196, 'sway'),
    item('note', 355, 79, 79, 'float'),
    glint(296, 182)
  ),
  strasznie: scene('rose', (t, k) => {
    const glow = k.beat(t, 0.12, 0.66);
    return (
      armchair(
        k,
        129,
        306,
        0.78,
        'coral',
        friend(k, t, 'pup', 0, -43, 227, {
          mood: 'joy',
          coat: 'navy',
          head: 4 * glow,
          paws: [
            [-57, -60],
            [57, -60],
          ],
          hold: k.heart(1, -76, 54 + 5 * glow, 'red'),
        })
      ) +
      k.table(351, 309, 207, 91) +
      item('screen', 350, 137, 181, 'rest')(t, k) +
      k.at(356, 139, k.oval(0, 0, 45, 43, '#ffe2a1') + k.heart(0, 2, 27 + 6 * glow, 'coral')) +
      k.heart(160, 69 - 16 * glow, 17, 'red') +
      k.heart(214, 92 - 6 * glow, 21, 'pink')
    );
  }),
  siedem: scene(
    'butter',
    (t, k) =>
      digit(k, 99, 167, 7, 1.12, 'teal') +
      repeat(7, (i) =>
        jar(
          k,
          i < 4 ? 195 + i * 71 : 229 + (i - 4) * 71,
          i < 4 ? 124 : 232,
          0.45,
          i % 2 ? 'plum' : 'red',
          3 * k.swing(t, 2, i / 6)
        )
      )
  ),
  cierpieć: scene('peach', (t, k) => {
    const hurt = k.beat(t, 0.11, 0.71);
    return (
      armchair(
        k,
        192,
        312,
        0.91,
        'teal',
        k.at(1, -174, portrait(k, t, 'bear', { mood: 'pain', look: [2, 4] }), {
          angle: 7 * hurt,
          scale: 0.84,
        }) +
          box(k, 0, -94, 112, 68, 'plum', 26) +
          k.line('M-28-81V-33M25-77L116-43', 'navy', 31) +
          k.oval(-34, -26, 24, 16, '#603735') +
          k.line('M43-105L86-82', 'plum', 28) +
          k.oval(91, -74, 20, 19, 'wood')
      ) +
      shoe(k, 321, 254, 0.67, 'coral', -11 + 6 * hurt) +
      k.line('M227 214L282 234', 'plum', 22) +
      k.oval(282, 233, 17, 14, 'wood') +
      bolt(k, 351, 172, 78, -3, 'gold') +
      k.line('M309 170l-27-13M381 164l34-14M386 196l28 12', 'red', 6, hurt)
    );
  }),
  kod: scene('lilac', code),
  sezon: scene('mint', strawberries),
  'obawiać się': scene('rose', (t, k) => {
    const nervous = k.beat(t, 0.09, 0.68);
    return (
      friend(k, t, 'pup', 117, 309, 216, {
        mood: 'worry',
        head: -4,
        look: [4, 3],
        paws: [
          [-41, -107],
          [33, -109],
        ],
      }) +
      k.clock(335, 95, 60, { tone: 'blue', hour: 4 - t, minute: 60 * t }) +
      k.at(
        316,
        218,
        k.oval(0, 5, 121, 34, '#994d2d') +
          [-1, 0, 1]
            .map((s, i) => k.at(s * 61, i % 2 ? -21 : 0, berry(k, 0, 0, s * 13), { scale: 0.62 }))
            .join('') +
          relief(k, 'M-119 5Q-16 31 119 5L101 71Q0 102-98 71Z', 'wood', 6) +
          k.line('M-107 23Q0 45 109 23M-99 52Q0 72 102 52', '#fee3a8', 6)
      ) +
      drop(k, 207, 112 + 17 * nervous, 0.71 * nervous, 'blue')
    );
  }),
  wart: scene('night', (t, k) => {
    const mark = k.hold(t, 0.08, 0.46, 0.76, 0.96);
    return (
      box(k, 240, 153, 374, 207, 'navy') +
      box(k, 240, 151, 343, 188, 'paper') +
      k.path('M34 22H133Q147 115 82 169L119 298H24Z', 'wine') +
      k.path('M445 22H348Q337 115 402 169L364 298H456Z', 'wine') +
      k.line('M58 31Q59 99 47 153M408 31Q420 108 431 156', 'coral', 10) +
      k.line('M34 171H85M398 171H449', 'gold', 12) +
      repeat(3, (i) =>
        k.star(
          161 + i * 79,
          i === 1 ? 126 : 142,
          (i === 1 ? 45 : 33) * (0.65 + 0.35 * k.ramp(mark, i / 3, (i + 1) / 3)),
          'gold'
        )
      ) +
      repeat(6, (i) => box(k, 38 + i * 81, 289, 72, 65, 'coral', 23)) +
      k.ticket(227, 260, 184, {
        tone: 'blue',
        angle: -11,
        mark: k.path('M-13-20L21 0L-13 20Z', 'paper'),
      }) +
      k.sparkle(272, 80, 18 * k.beat(t, 0.23, 0.75))
    );
  }),
  minister: scene(
    'sky',
    flag('pl', 360, 106, 166),
    city('chief', 191, 155, 218),
    (t, k) =>
      box(k, 201, 275, 194, 88, 'wood') +
      box(k, 201, 228, 222, 25, 'navy') +
      k.star(201, 274, 24, 'gold'),
    item('mic', 276, 180, 95, 'sway', -20)
  ),
  poświęcić: scene('butter', (t, k) => {
    const listen = k.hold(t, 0.12, 0.45, 0.7, 0.99);
    return (
      k.clock(232, 87, 56, { tone: 'teal', hour: 6 - t, minute: 60 * t }) +
      k.path('M232 87L232 47A40 40 0 0 1 255 54Z', 'coral', 0.85) +
      friend(k, t, 'bear', 105, 308, 198, {
        accessory: 'glasses',
        look: [4, 1],
        head: 8 * listen,
        phase: 0.21,
        coat: 'navy',
        paws: [
          [-61, -68],
          [88, -102],
        ],
      }) +
      friend(k, t, 'pup', 363, 308, 201, {
        mood: 'talk',
        look: [-3, 0],
        head: -4,
        paws: [
          [-82, -134],
          [63, -67],
        ],
      }) +
      k.table(238, 320, 176, 77) +
      book(
        k,
        237,
        230,
        121,
        k.line('M-24-21H21M-24-2H16M-24 18H7', 'steel', 5),
        k.star(0, 0, 23, 'gold')
      ) +
      k.heart(232, 175, 18 * listen, 'red')
    );
  }),
  poinformować: scene('sky', (t, k) => {
    const alert = k.hold(t, 0.09, 0.46, 0.72, 0.97);
    return (
      k.shadow(121, 271, 99) +
      city('bank', 113, 177, 170)(t, k) +
      k.at(
        322,
        170,
        relief(k, k.pill(0, 0, 150, 263, 25), 'navy', 9) +
          box(k, 0, 0, 132, 244, 'paper', 18) +
          box(k, 0, -104, 40, 9, 'navy') +
          k.line('M-23 103H23', 'navy', 6) +
          box(k, 0, 55, 99, 10, 'steel') +
          box(k, -12, 74, 75, 8, 'steel')
      ) +
      envelope(k, 162 + 156 * alert, 152 - 12 * alert, 104, -4 * alert, 'coral') +
      k.hand(376, 237, 86, { pose: 'grab', angle: -62, whose: 'rudek' }) +
      k.line('M381 87l13-28M397 105l27-19M408 127l30-4', 'coral', 7, alert)
    );
  }),
  dno: scene('mint', (t, k) => {
    const reveal = k.hold(t, 0.11, 0.47, 0.75, 0.98);
    return (
      k.shadow(205, 316, 152) +
      k.line('M162 73Q152-4 231 27Q257 36 246 77', 'pine', 15) +
      relief(k, k.pill(203, 182, 239, 254, 61), 'teal', 9) +
      box(k, 204, 182, 202, 218, 'pine', 43) +
      box(k, 204, 185, 173, 187, '#643947', 32) +
      bun(k, 205, 243, 0.54, 0) +
      k.at(
        204,
        184 - 51 * reveal,
        box(k, 0, -9, 151, 55, 'blue', 9) +
          box(k, 3, -10, 140, 36, 'cream') +
          k.line('M-55-11H34M-55-1H49', '#bf9c77', 5)
      ) +
      k.at(
        195,
        114 - 33 * reveal,
        box(k, 0, 0, 139, 52, 'coral', 12) + k.line('M-51-6H43', '#ffd49d', 7),
        { angle: -5 }
      ) +
      k.arrow(408, 129, 304, 258, {
        tone: 'coral',
        bend: -12,
        width: 12,
        grow: 0.7 + 0.3 * reveal,
      }) +
      k.sparkle(249, 231, 15 * k.beat(t, 0.28, 0.67))
    );
  }),
  zwrócić: scene('mint', (t, k) => {
    const back = k.hold(t, 0.07, 0.57, 0.73, 0.96);
    const x = 303 - 119 * back;
    return (
      k.hand(192, 233, 108, { whose: 'teodor', pose: 'open', angle: 79 }) +
      k.at(
        x,
        182,
        relief(k, k.pill(0, 0, 167, 136, 9), 'coral', 8) +
          box(k, 0, 56, 151, 15, 'paper', 4) +
          k.line('M-66-54V43', '#ffb478', 7) +
          k.path('M-32 48H-9V97L-21 85L-32 95Z', 'teal') +
          k.star(7, -7, 26, 'gold'),
        { angle: -8 + 5 * back }
      ) +
      k.hand(x + 71, 176, 107, { whose: 'szarlotka', pose: 'grab', angle: -97 }) +
      k.arrow(333, 74, 151, 68, { tone: 'teal', bend: -42, width: 10, grow: 0.72 + 0.28 * back })
    );
  }),
  metr: scene('butter', (t, k) => {
    const tape = k.hold(t, 0.06, 0.43, 0.78, 1);
    return (
      k.table(235, 300, 367, 128) +
      k.at(
        71,
        125,
        box(k, 164 * tape, 0, 333 * tape + 12, 42, 'gold', 5) +
          repeat(17, (i) =>
            k.line(k.d`M${i * 20 * tape} -19v${i % 4 ? 10 : 21}`, '#7e4927', 4, tape)
          ) +
          box(k, 0, 0, 14, 57, 'navy', 3) +
          box(k, 336 * tape, -3, 75, 77, 'teal', 15) +
          k.oval(336 * tape, -3, 24, 24, 'navy') +
          k.oval(336 * tape, -3, 16, 16, 'steel')
      ) +
      k.line('M72 71V51M72 61H188M287 61H403M403 51V71', 'navy', 6) +
      k.write('1', 238, 61, 44, 'navy')
    );
  }),
  teoria: scene('sky', (t, k) => {
    const explain = k.beat(t, 0.11, 0.75);
    return (
      relief(k, k.pill(292, 149, 302, 218, 14), 'wood', 9) +
      box(k, 292, 149, 278, 194, 'pine') +
      k.line('M238 166L301 91L369 166ZM292 166L301 91M237 176V189H366V176', 'paper', 5) +
      k.oval(300, 90, 7, 7, 'gold') +
      friend(k, t, 'fox', 106, 308, 197, {
        look: [4, -2],
        head: -7,
        accessory: 'glasses',
        coat: 'navy',
        paws: [
          [-69, -76],
          [100, -128],
        ],
        hold: k.line(k.d`M97-125L${230 + 21 * explain} ${-212 + 12 * explain}`, 'wood', 9),
      }) +
      k.sparkle(344, 99, 16 * explain)
    );
  }),
  adres: scene('sky', address),
  dziadek: scene('mint', (t, k) => {
    const snooze = 3 * k.swing(t);
    return (
      armchair(
        k,
        150,
        319,
        0.87,
        'teal',
        box(k, 0, -105, 103, 87, 'wine', 31) +
          [-1, 1]
            .map((s) =>
              k.at(
                s * 28,
                -58,
                k.line('M0-15V21', 'navy', 28) +
                  k.oval(0, 26, 23, 12, '#603438') +
                  k.oval(s * 17, -28, 15, 12, 'wood')
              )
            )
            .join('') +
          k.at(
            0,
            -164 + snooze,
            portrait(k, t, 'bear', { accessory: 'glasses', mood: 'sleep' }) +
              k.path(
                'M-66-44Q-93-57-67-72Q-53-88-27-79Q8-103 29-78Q64-86 72-48Q44-51 26-44Q-8-64-30-45Z',
                'paper'
              ) +
              k.path('M0 33Q-9 19-38 40Q-11 60 0 43Q13 61 39 40Q8 19 0 33Z', 'paper'),
            { angle: -11, scale: 0.78 }
          )
      ) +
      k.table(362, 314, 178, 82) +
      item('screen', 361, 165, 155)(t, k) +
      item('ball', 362 + 21 * k.swing(t), 162, 71, 'rest', 89 * k.swing(t))(t, k) +
      k.zzz(177, 95, t, { side: 1, tone: 'blue', size: 19 })
    );
  }),
  niedługo: scene(
    'sky',
    item('door', 307, 175, 283),
    slide(66, 0, pal('girl', 99, 173, 'walk')),
    item('clock', 91, 95, 118, 'sway'),
    arrow(174, 77, 258, 94, 19, 'teal', 9)
  ),
  południowy: scene(
    'peach',
    item('map', 210, 159, 281),
    arrow(243, 69, 219, 257, 0, 'red', 13),
    item('sun', 357, 258, 109, 'float')
  ),
  ego: scene(
    'butter',
    pal('man', 109, 170, 'beam'),
    think((t, k) => pal('man', 0, 238, 'beam', 118)(t, k), 307, 130, 228, [155, 195]),
    item('crown', 304, 73, 87, 'sway')
  ),
  smutny: scene(
    'night',
    (t, k) =>
      k.oval(322, 183, 165, 184, 'glow', 0.31) +
      k.shadow(327, 303, 116) +
      item('fridge', 327, 178, 252)(t, k) +
      friend(k, t, 'pup', 121, 309, 226, {
        head: -7,
        mood: 'cry',
        look: [3, 2],
        coat: 'blue',
        paws: [
          [-36, -67],
          [36, -67],
        ],
      }) +
      k.moon(72, 59, 25)
  ),
  rosyjski: scene(
    'sky',
    flag('ru', 214, 133, 270, -5),
    item('mic', 343, 223, 168, 'rock', 20),
    item('sound', 150, 259, 113, 'pulse')
  ),
  wojsko: scene('sky', (t, k) => {
    const step = k.swing(t, 3);
    return (
      meadow(k) +
      k.line('M219 45V285', 'wood', 8) +
      flag('pl', 284, 76, 121, 3)(t, k) +
      friend(k, t, 'pup', 100, 305, 189, {
        coat: 'pine',
        foot: 8 * step,
        lean: 2 * step,
        hat: uniform(k, 0, -57, 1.04, t),
      }) +
      friend(k, t, 'bear', 368, 305, 187, {
        coat: 'pine',
        foot: 8 * step,
        lean: 2 * step,
        hat: uniform(k, 0, -57, 1.04, t),
      }) +
      friend(k, t, 'fox', 232, 322, 211, {
        coat: 'pine',
        foot: 8 * step,
        lean: 2 * step,
        paws: [
          [-76, -113],
          [65, -65],
        ],
        hat: uniform(k, 0, -56, 1, t),
        chest: k.line('M-43-103L40-47', '#bcb57e', 11),
      })
    );
  }),
  udawać: scene(
    'lilac',
    pal('son', 143, 214, 'sleep'),
    item('alarm', 351, 216, 169, 'rock'),
    think('no', 284, 78, 141, [212, 151])
  ),
  niemożliwy: scene('night', (t, k) => {
    const stretch = k.beat(t, 0.12, 0.61);
    return (
      ladder(k, 124, 319, 0.69, 0) +
      friend(k, t, 'pup', 132, 145, 131, {
        look: [4, -4],
        mood: 'worry',
        head: 6,
        paws: [
          [-71, -71],
          [116 + 30 * stretch, -136 - 19 * stretch],
        ],
      }) +
      k.moon(366, 101, 63) +
      k.sparkle(423, 63, 12 + 5 * stretch, 'paper') +
      k.sparkle(332, 183, 9 + 4 * k.swing(t), 'gold') +
      k.line('M227 112l10 15M252 112l10 15M276 112l10 15', '#9ab0d9', 5) +
      k.cross(268, 68, 17, 'coral', stretch)
    );
  }),
  póki: scene('dusk', (t, k) => {
    const reach = k.hold(t, 0.1, 0.43, 0.63, 0.97);
    return (
      box(k, 241, 311, 516, 128, 'wood') +
      item('hourglass', 368, 209, 154, 'rest')(t, k) +
      soup(k, 179, 210, 0.82, t, 'teal') +
      k.at(
        154,
        204 - 34 * reach,
        k.line('M-141-47L0 0', 'steel', 14) +
          k.oval(0, 0, 27, 13, 'steel') +
          k.oval(0, -2, 23, 9, 'orange')
      ) +
      k.hand(46, 170 - 34 * reach, 83, { pose: 'grab', angle: 93, whose: 'rudek' }) +
      k.sparkle(416, 137, 13 * k.beat(t, 0.36, 0.8))
    );
  }),
  planeta: scene('night', planet),
  wieść: scene('sky', (t, k) => {
    const spread = k.hold(t, 0.09, 0.6, 0.73, 0.99);
    return (
      friend(k, t, 'cat', 113, 306, 211, {
        mood: 'talk',
        look: [4, 0],
        head: 5,
        coat: 'teal',
        paws: [
          [-65, -73],
          [91, -138],
        ],
      }) +
      friend(k, t, 'pup', 370, 306, 209, {
        mood: spread > 0.45 ? 'wow' : 'think',
        look: [-3, 0],
        head: -4,
        coat: 'coral',
      }) +
      k.speech(
        195 + 75 * spread,
        76,
        171,
        105,
        plate(k, 1, 24, 64, 'teal') + cake(k, 0, -10, 0.39),
        { to: [180, 163] }
      ) +
      k.line('M202 171l28-11M200 188l33 4M195 204l28 23', 'orange', 6, spread) +
      k.sparkle(410, 92, 14 * spread)
    );
  }),
  łatwy: scene('mint', (t, k) => {
    const beam = k.beat(t, 0.06, 0.65);
    return (
      diner(k, t, 136, 167, 0.96, 'joy', -5 * beam, 'teal') +
      k.at(
        138,
        66,
        box(k, 0, 16, 116, 54, 'paper', 13) +
          repeat(3, (i) => k.oval(-42 + i * 42, i === 1 ? -15 : 1, 34, 32, 'paper')) +
          k.line('M-34 25H33', '#c6bdab', 5)
      ) +
      box(k, 240, 311, 534, 139, 'wood') +
      plate(k, 317, 261, 123, 'teal') +
      cake(k, 316, 201, 0.65) +
      k.oval(99, 251, 19, 12, 'orange') +
      k.check(315, 93, 33, 'leaf', beam) +
      k.sparkle(385, 151, 15 * k.beat(t, 0.26, 0.69))
    );
  }),
  niemiecki: scene(
    'peach',
    flag('de', 200, 125, 275, 4),
    item('openBook', 307, 242, 207, 'sway'),
    item('words', 110, 245, 97, 'pulse')
  ),
  powstrzymać: scene('mint', (t, k) => {
    const reach = k.hold(t, 0.11, 0.45, 0.74, 0.96);
    return (
      k.table(237, 343, 407, 79) +
      plate(k, 327, 246, 112, 'teal') +
      cake(k, 325, 192, 0.62) +
      k.hand(106 + 81 * reach, 175, 118, { whose: 'teodor', angle: 86, pose: 'point' }) +
      k.hand(221, 92, 123, { whose: 'szarlotka', angle: -5, pose: 'open' }) +
      k.line('M147 104l-26-18M167 83l-8-35M222 63l5-25', 'coral', 7, reach)
    );
  }),
  tajemnica: scene(
    'lilac',
    item('openBook', 219, 197, 311),
    item('lock', 242, 172, 137, 'rock'),
    item('question', 379, 89, 96, 'pulse')
  ),
  stwierdzić: scene('butter', (t, k) => {
    const found = k.hold(t, 0.11, 0.49, 0.72, 0.98);
    return (
      friend(k, t, 'bear', 109, 302, 204, {
        coat: 'blue',
        mood: 'think',
        head: 7,
        look: [4, 3],
        hat: item('cap', 0, -65, 183, 'rest', 3, 'teal')(t, k),
        paws: [
          [-66, -76],
          [101, -89],
        ],
      }) +
      item('car', 324, 230, 221, 'rest')(t, k) +
      k.oval(263, 285, 37, 11, 'navy') +
      wrench(k, 214, 244, 0.48, 114 - 4 * found) +
      k.oval(178, 229, 14, 13, 'wood') +
      k.line('M281 219l9-16M300 236l16-7', 'orange', 6, found) +
      k.speech(281, 82, 123, 74, k.check(0, 0, 25, 'leaf', found), { to: [182, 163] })
    );
  }),
  radio: scene(
    'sky',
    shade(234, 277, 156),
    item('radio', 220, 182, 302),
    item('note', 393, 98, 94, 'float'),
    item('note', 101, 111, 61, 'bounce', -6, 'blue')
  ),
  weekend: scene('mint', weekend),
  pragnąć: scene('peach', (t, k) => {
    const wish = k.beat(t, 0.14, 0.75);
    return (
      friend(k, t, 'pup', 112, 300, 215, {
        look: [4, -3],
        head: -6,
        mood: 'shy',
        paws: [
          [-19, -94],
          [19, -94],
        ],
      }) +
      item('sink', 338, 243, 216, 'rest')(t, k) +
      k.thought(
        303,
        83,
        214,
        129,
        item('bath', 0, 0, 124, 'rest')(t, k) + k.heart(48, -29, 14 + 4 * wish, 'coral'),
        { to: [174, 148], tone: 'sky' }
      )
    );
  }),
  wojskowy: scene('sky', (t, k) => {
    const sway = 2 * k.swing(t);
    return (
      k.shadow(232, 311, 161) +
      k.at(
        240,
        189,
        jacket(k, 0, 0, 0.86, 'pine', 0, true) +
          [-1, 1]
            .map((s) =>
              k.at(s * 48, -53, box(k, 0, 0, 29, 25, '#79a05d', 4) + k.star(0, 0, 10, 'gold'))
            )
            .join('') +
          k.line('M-78-63L-72-75M76-63L71-75', '#dbae60', 8) +
          uniform(k, 0, -104, 1.19, t),
        { angle: sway }
      )
    );
  }),
  wejście: scene(
    'mint',
    item('door', 304, 168, 288),
    slide(88, 0, pal('man', 89, 188, 'walk')),
    arrow(158, 112, 274, 120, 18, 'teal')
  ),
  profesor: scene('butter', (t, k) => {
    const teach = 4 * k.swing(t, 2);
    return (
      box(k, 335, 129, 199, 179, 'wood') +
      box(k, 335, 128, 184, 162, '#297766') +
      city('atom', 336, 120, 112, 'rest')(t, k) +
      k.line('M272 189h81M374 190h21', '#c1f3cf', 4) +
      friend(k, t, 'fox', 150, 310, 229, {
        coat: 'pine',
        mood: 'talk',
        accessory: 'glasses',
        look: [3, 0],
        head: teach,
        hat:
          k.path('M-89-84L-3-122L91-84L-2-49Z', 'navy') +
          k.line('M-2-86L69-66V-18', 'gold', 6) +
          k.oval(69, -13, 6, 9, 'gold'),
        paws: [
          [-65, -72],
          [101, -126],
        ],
        hold: k.line(k.d`M96-119L${192 + teach} ${-195 + teach}`, 'wood', 9),
      }) +
      box(k, 140, 278, 191, 83, 'wood') +
      box(k, 141, 239, 216, 25, '#955337') +
      book(
        k,
        139,
        242,
        104,
        k.line('M-29-26H22M-29-8H20M-29 12H7', 'steel', 6),
        k.line('M-25-26H25M-25-8H20', 'steel', 6)
      )
    );
  }),
  odnaleźć: scene('peach', (t, k) => {
    const spot = k.hold(t, 0.12, 0.46, 0.78, 0.99);
    const cap = item('cap', 0, -68, 179, 'rest', -7, 'blue')(t, k);
    return (
      k.at(
        126,
        188,
        relief(k, k.pill(0, 0, 182, 202, 9), 'paper', 6) +
          box(k, 0, -9, 162, 165, 'sky') +
          friend(k, t, 'pup', 0, 62, 139, { coat: 'teal', mood: 'joy', hat: cap }),
        { angle: -9 }
      ) +
      k.hand(67, 254, 96, { pose: 'grab', angle: 52, whose: 'rudek' }) +
      friend(k, t, 'pup', 353, 302, 235, {
        coat: 'teal',
        mood: 'joy',
        hat: cap,
        paws: [
          [-84, -145 - 29 * spot],
          [63, -72],
        ],
      }) +
      k.check(234, 84, 29, 'leaf', spot)
    );
  }),
  ryba: scene('sky', waves(13, 'teal'), item('fish', 227, 182, 320, 'float'), (t, k) =>
    bubbles(k, 393, 173, t, 4, 17)
  ),
  ów: scene(
    'rose',
    ...['donut', 'cake', 'cookie'].map((name, i) =>
      item(name, 86 + 154 * i, 219, i === 1 ? 184 : 126, i === 1 ? 'bounce' : 'rest')
    ),
    arrow(259, 39, 233, 111, 8, 'red', 11)
  ),
  dobranoc: scene('night', dawn),
};

function sofaArt(k, t) {
  return armchair(
    k,
    0,
    100,
    0.96,
    'teal',
    box(k, 0, -103, 102, 88, 'blue', 36) +
      [-1, 1]
        .map((s) =>
          k.at(
            s * 29,
            -66,
            k.line('M0-15L0 33', 'navy', 29) +
              k.oval(0, 37, 23, 13, '#52363b') +
              k.oval(s * 15, -22, 14, 12, 'cream')
          )
        )
        .join('') +
      k.at(0, -167 + 3 * k.swing(t), portrait(k, t, 'pup', { mood: 'sleep' }), {
        scale: 0.76,
        angle: -14,
      }) +
      k.zzz(69, -184, t, { tone: 'navy', size: 19 })
  );
}
