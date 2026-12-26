import { friend, portrait } from '../people/actors.mjs';
import { book, opened, document } from '../city/paper.mjs';
import { daily } from '../first/daily.mjs';
import { trip } from '../first/trip.mjs';
import { card, sparkle, both, repeat } from './common.mjs';
import { fir, cloud } from './scenery.mjs';
import { butterfly } from './insects.mjs';

/** The gilt frame can hold either a landscape or a portrait. */
export function frame(k, x, y, scale, t, inside = '') {
  return k.at(
    x,
    y,
    k.path(k.pill(3, 8, 325, 248, 14), '#8f4329') +
      k.path(k.pill(0, 0, 323, 246, 14), 'gold') +
      k.line('M-144 104V-108H144', '#ffe99c', 8) +
      k.path(k.pill(0, 0, 267, 186, 4), '#a04c2e') +
      k.at(
        0,
        0,
        inside ||
          k.path('M-125-85H125V85H-125Z', 'sky') +
            k.sun(65, -38, 24, t) +
            cloud(k, -47 + 18 * k.swing(t), -46, 0.32) +
            k.path('M-125-19L-45-7L10-44L77 17L125 2V85H-125Z', '#6d92b4') +
            k.path('M-125 33Q-28-15 125 43V85H-125Z', 'leaf') +
            fir(k, -67, 66, 0.43) +
            fir(k, -21, 72, 0.25)
      ),
    { scale }
  );
}

export function paintbrush(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.path('M-11-62L-9-180Q0-199 9-180L13-62Z', 'wood') +
      k.path(k.pill(0, -62, 36, 47, 5), 'steel') +
      k.path('M-18-43Q-31-19 0 0Q24-11 17-44Z', 'navy') +
      k.path('M-19-26Q0-19 14-29L20-17L1 3Q-23-8-19-26Z', 'teal'),
    { scale, angle }
  );
}

function palette(k, t) {
  return (
    k.shadow(226, 290, 177) +
    k.at(
      206,
      184,
      k.solid(
        'M-134-12C-132-106-21-148 64-109C159-70 147-6 69 0Q22 34 68 64C68 124-134 105-134-12Z',
        'wood',
        10
      ) +
        k.oval(0, 41, 20, 22, '#fde1c6') +
        ['coral', 'gold', 'leaf', 'teal', 'plum']
          .map((c, i) =>
            k.at(
              -121 * Math.cos(0.59 * i) + 5,
              -86 * Math.sin(0.62 * i) - 10,
              k.oval(0, 4, 22, 24, '#814727') +
                k.oval(0, 0, 23, 23, c) +
                k.oval(-6, -9, 9, 5, '#fffbea', 0.73)
            )
          )
          .join(''),
      { angle: -9 }
    ) +
    paintbrush(k, 263, 266, 0.98, 39 + 7 * k.swing(t, 2)) +
    sparkle(k, 102, 105, t)
  );
}

function bust(k, x, y, scale, t) {
  const curl = (a, b, angle, size) =>
    k.at(
      a,
      b,
      k.path('M-16 8C-35-9-11-34 7-20Q26-9 13 10Q-3 31-16 8Z', 'steel') +
        k.line('M-18 2Q-22-12-9-17Q5-21 11-10', '#fffff7', 5, 0.87) +
        k.line('M-13 12C-1 24 16 4 5-6Q-3-13-9-2Q-10 5-4 5', '#7c8aa4', 4, 0.77),
      { angle, scale: size }
    );
  return k.at(
    x,
    y,
    k.path(k.pill(0, -12, 193, 25, 6), 'navy') +
      k.path(k.pill(0, -32, 169, 30, 4), 'steel') +
      k.path('M-58-44L-49-69H47L58-44Z', '#8998b4') +
      k.line('M-75-45H75', '#fff8e4', 6) +
      k.path(k.pill(0, -31, 68, 16, 3), 'gold') +
      k.path(
        'M-97-89Q-91-111-53-124Q-27-134-34-172L20-172Q16-132 38-126Q88-115 106-85Q94-67 62-59H-61Q-92-64-97-89Z',
        'steel'
      ) +
      k.path('M-37-155Q-8-170 27-147L19-131Q15-109-38-101Q-16-125-37-155Z', '#8592a7') +
      k.path('M-72-111Q10-91 46-126Q100-114 106-86Q86-70 51-71Q23-89-17-85L-53-71Z', '#f1f3ef') +
      k.path(
        'M-106-78Q-108-109-61-128C-35-97 26-72 91-75Q74-56 44-53H-55Q-94-60-106-78Z',
        'steel'
      ) +
      k.line('M-61-124Q-29-85 58-67M-75-110Q-52-80-9-64M-88-100L-72-75', '#ffffff', 6, 0.82) +
      k.line('M-54-100Q-4-70 30-70M-72-91L-49-73M35-108L59-117', '#8192a5', 4, 0.75) +
      k.path(
        'M-60-196Q-58-249-12-254Q52-266 55-212L54-201L70-179Q73-173 56-171L54-164L57-160L52-156Q63-135 35-134L3-139Q-46-151-60-196Z',
        'steel'
      ) +
      k.path(
        'M-14-229Q36-258 49-220L52-201L64-179L49-174L50-167L42-162L53-157Q55-140 34-139L8-145Q-7-156-8-181Z',
        '#f5f5ee',
        0.84
      ) +
      k.path('M9-175L29-149L2-144L-25-158L-41-187Z', '#8d9aad', 0.45) +
      k.path('M15-206Q34-218 50-208L43-201L29-187Z', '#99a8b8') +
      k.line('M17-209Q34-218 49-210', '#6b7b95', 4.4) +
      k.path('M22-200Q36-210 44-199Q37-185 22-200Z', '#fffdf1') +
      k.oval(38, -198, 4.7, 5.7, '#808ca6') +
      k.line('M23-201Q38-209 45-201M48-175L54-175M40-161Q48-158 55-162', '#677792', 3.7) +
      k.path(
        'M-51-157C-78-168-93-216-65-247Q-48-279 6-274Q46-273 50-231Q4-244-7-209L-18-184L-45-161Z',
        'steel'
      ) +
      k.path('M-60-187Q-27-229-5-229L-17-188Q-37-164-53-163Z', '#8191aa') +
      curl(-56, -193, -58, 1.05) +
      curl(-56, -226, -19, 1.2) +
      curl(-28, -250, 24, 1.24) +
      curl(5, -252, 33, 1.1) +
      curl(32, -240, 59, 0.79) +
      curl(-18, -220, -33, 1.09) +
      curl(-43, -172, -27, 0.84) +
      k.path('M-11-194Q-27-211-35-191Q-34-171-20-170Q-8-175-11-194Z', 'steel') +
      k.line('M-29-187Q-25-200-17-191L-20-181', '#8490a2', 4) +
      sparkle(k, -83, -212, t, 14) +
      sparkle(k, 78, -91, k.after(t, 0.46), 12),
    { scale }
  );
}

function printer(k, t) {
  const pulse = 3 * k.swing(t, 8);
  return (
    friend(k, t, 'fox', 198, 295, 263, {
      accessory: 'glasses',
      look: [0, 1],
      paws: [
        [-53, -35],
        [57, -42],
      ],
    }) +
    k.path('M0 282H480V360H0Z', 'wood') +
    k.at(
      241,
      245,
      k.at(
        10,
        -14 - 24 * k.hold(t, 0.1, 0.79, 0.84, 0.99),
        k.path(k.pill(0, 0, 139, 92, 4), 'paper') +
          repeat(3, (i) => k.line(k.d`M-43 ${-31 + i * 14}h83`, 'navy', 5))
      ) +
        k.path('M-117-25H122L146 61H-144Z', 'teal') +
        k.line('M-115-26H121', 'navy', 13) +
        repeat(14, (i) =>
          k.oval(
            -86 + (i % 7) * 29,
            5 + Math.floor(i / 7) * 18 + pulse * ((i % 3) - 1),
            10,
            7,
            'paper'
          )
        ) +
        k.line('M-52 46H55', 'navy', 13)
    ) +
    k.at(378, 207, book(k, t, 'red'), { scale: 0.63, angle: 14 })
  );
}

function poem(k, t) {
  return (
    k.at(
      222,
      181,
      k.solid(k.pill(0, 0, 238, 281, 14), 'paper', 8) +
        repeat(8, (i) =>
          k.line(
            k.d`M-79 ${-93 + i * 23 + (i > 3 ? 23 : 0)}h${i % 2 ? 108 : 138}`,
            i % 2 ? 'plum' : 'navy',
            8,
            0.81
          )
        ),
      { angle: -6 }
    ) +
    k.at(
      284,
      298,
      k.path('M-4-23C-53-197 89-234 119-245Q96-199 108-165L62-131L91-139Q47-60 13-65Z', 'teal') +
        k.line('M0 3Q39-145 103-216', '#286857', 8) +
        k.line('M25-131L17-166M41-152L84-173', '#94e3d6', 7),
      { angle: 4 * k.swing(t, 2) }
    )
  );
}

function writerStory(k, t, novel) {
  return (
    k.shadow(241, 301, 174) +
    (novel
      ? repeat(4, (i) =>
          k.at(
            209,
            223 - i * 11,
            k.path(k.pill(0, 0, 277, 141, 18), 'wood') +
              k.path(k.pill(0, -7, 279, 138, 12), 'paper'),
            { angle: -8 }
          )
        )
      : '') +
    (novel
      ? k.at(215, 218, opened(k, t), { scale: 1.86, angle: -6 })
      : k.at(
          235,
          178,
          k.path('M-97-128H60L100-89V133H-97Z', 'paper') +
            k.path('M60-128L100-89H60Z', 'steel') +
            repeat(5, (i) => k.line(k.d`M-71 ${-6 + 22 * i}h${i === 4 ? 71 : 144}`, '#9b795a', 7)),
          { angle: 7 }
        )) +
    k.at(
      248,
      102 - 10 * k.swing(t),
      novel
        ? trip.castle(k, t)
        : k.bird(0, 64, 126, {
            tone: 'coral',
            wing: 0.5 + 0.5 * k.swing(t, 3),
            open: k.beat(t, 0.46, 0.54),
          }),
      { scale: novel ? 0.85 : 0.78 }
    ) +
    sparkle(k, 327, 68, t)
  );
}

function artMaker(k, t) {
  const reveal = k.hold(t, 0.1, 0.5, 0.75, 0.91);
  return (
    k.shadow(237, 299, 157) +
    k.path(k.pill(236, 161, 352, 242, 14), 'paper') +
    k.at(228, 165, butterfly(k, t), { scale: 0.94 * reveal }) +
    k.at(243, 164, k.line('M-57 43Q66 73 163-37', '#ffe196', 7, 1 - reveal)) +
    paintbrush(k, 129 + 210 * reveal, 293 - 125 * reveal, 0.85, 37) +
    sparkle(k, 136, 92, t)
  );
}

function reviews(k, t) {
  return (
    k.shadow(242, 306, 154) +
    k.at(238, 183, document(k, t), { scale: 1.52, angle: -7 }) +
    k.path(k.pill(241, 199, 361, 87, 18), 'navy') +
    repeat(5, (i) => k.star(112 + i * 64, 197, 26, i === 4 ? 'steel' : 'gold')) +
    sparkle(k, 297, 171, t, 22)
  );
}

export const gallery = {
  sztuka: card('peach', palette, 0.49),
  powieść: card('lilac', (k, t) => writerStory(k, t, true), 0.44),
  opowiadanie: card('mint', (k, t) => writerStory(k, t, false), 0.46),
  wiersz: card('rose', poem, 0.33, 5100, 0),
  pisarz: card('butter', printer, 0.37),
  bohater: card(
    'sky',
    (k, t) =>
      k.path(k.d`M226 130Q155 233 ${31 + 22 * k.swing(t)} 253L77 278L85 315L224 238Z`, 'red') +
      friend(k, t, 'cat', 250, 306, 239, {
        coat: 'blue',
        mood: 'proud',
        lean: 9,
        lift: 22 * k.beat(t, 0.23, 0.69),
        paws: [
          [-78, -82],
          [106, -236],
        ],
        chest: k.star(0, -91, 29, 'gold'),
      }) +
      k.motion(148, 162, 94, { angle: -26 }),
    0.42
  ),
  tytuł: card(
    'sky',
    (k, t) =>
      k.at(201, 178, book(k, t, 'teal'), { scale: 1.82 }) +
      k.arrow(420, 72, 304 + 12 * k.swing(t, 2), 128, { tone: 'coral', width: 16, bend: 16 }),
    0.27
  ),
  okładka: card(
    'mint',
    (k, t) =>
      k.shadow(239, 302, 157) +
      k.at(221, 177, daily.book(k, t, 'plum'), { scale: 1.42, angle: -10 }) +
      k.arrow(408, 211, 329 + 13 * k.swing(t), 216, { tone: 'red', width: 11 }) +
      sparkle(k, 286, 136, t),
    0.49
  ),
  tłumacz: card(
    'butter',
    (k, t) =>
      friend(k, t, 'bear', 230, 320, 208, {
        accessory: 'glasses',
        mood: 'talk',
        paws: [
          [-96, -123],
          [106, -131],
        ],
      }) +
      k.speech(105, 83, 139, 87, k.write('PL', 0, 0, 37, 'navy'), { to: [150, 166] }) +
      k.speech(366, 79, 137, 87, k.write('EN', 0, 0, 37, 'navy'), { to: [316, 158] }) +
      k.arrow(188, 63, 275, 63, {
        tone: 'teal',
        width: 9,
        grow: k.hold(t, 0.06, 0.37, 0.73, 0.96),
      }) +
      k.arrow(275, 106, 188, 106, { width: 9, grow: k.hold(t, 0.18, 0.51, 0.73, 0.98) }),
    0.54
  ),
  malarz: card(
    'peach',
    (k, t) =>
      k.line('M244 305L300 96L409 305', 'wood', 18) +
      frame(k, 321, 158, 0.79, t) +
      friend(k, t, 'cat', 115, 308, 216, {
        look: [1, 0],
        paws: [
          [-42, -68],
          [104, -136],
        ],
      }) +
      paintbrush(k, 258, 155 + 31 * k.swing(t, 2), 0.72, -136),
    0.51
  ),
  obraz: card(
    'mint',
    (k, t) => frame(k, 237, 182, 1.17, t) + sparkle(k, 382, 76, t),
    0.42,
    4800,
    0
  ),
  rzeźba: card('peach', (k, t) => k.shadow(236, 309, 147) + bust(k, 238, 309, 1, t), 0.31),
  wystawa: card(
    'butter',
    (k, t) =>
      frame(k, 107, 117, 0.5, t) +
      frame(
        k,
        361,
        117,
        0.54,
        t,
        k.path('M-125-85H125V85H-125Z', 'teal') +
          k.at(0, 8, portrait(k, 0, 'cat', { accessory: 'bow' }), { scale: 0.86 })
      ) +
      k.shadow(234, 282, 87) +
      bust(k, 234, 281, 0.62, t) +
      friend(k, t, 'pup', 104, 324, 147, { look: [1, -1], mood: 'wonder' }) +
      friend(k, t, 'bear', 360, 321, 134, { look: [-1, -1], mood: 'talk' }),
    0.39
  ),
  stworzyć: card('lilac', artMaker, 0.48),
  dzieło: card(
    'night',
    (k, t) =>
      k.path('M199 0H287L410 317H53Z', '#ffecad', 0.31) +
      k.oval(235, 295, 181, 42, 'glow') +
      frame(
        k,
        232,
        181,
        0.89,
        t,
        k.path('M-125-85H125V85H-125Z', 'paper') + k.at(0, 0, butterfly(k, 0.23), { scale: 0.75 })
      ) +
      both((s) => k.star(239 + s * 167, 153 + 12 * k.swing(t, 2), 28, 'gold')) +
      sparkle(k, 365, 87, t),
    0.49
  ),
  recenzja: card('lilac', reviews, 0.37),
};
