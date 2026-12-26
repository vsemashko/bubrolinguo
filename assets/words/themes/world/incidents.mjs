import { friend } from '../people/actors.mjs';
import { key } from '../city/things.mjs';
import { coin } from '../city/cash.mjs';
import { both, card, repeat } from './common.mjs';
import { car, fir, hills } from './scenery.mjs';
import { visitor } from './birds.mjs';
import { sack } from './waste.mjs';
import { stone } from './outdoors.mjs';

/** A short running stride for one of the neighbours. */
export function runner(k, t, kind, x, y, h, mood = 'smile', more = {}) {
  const foot = k.swing(t, 4);
  return friend(k, t, kind, x, y, h, {
    look: [1, 0],
    mood,
    lean: 11,
    lift: 14 * Math.abs(foot),
    foot: 33 * foot,
    paws: [
      [-74, -102 + 32 * foot],
      [79, -104 - 35 * foot],
    ],
    ...more,
  });
}

export function triangle(k, x, y, scale, mark = '') {
  return k.at(
    x,
    y,
    k.path(
      k.soft(
        [
          [0, -108],
          [123, 85],
          [-123, 85],
        ],
        24
      ),
      'red'
    ) +
      k.path(
        k.soft(
          [
            [0, -72],
            [90, 65],
            [-90, 65],
          ],
          8
        ),
        '#fff4c0'
      ) +
      (mark || k.write('!', 0, 9, 83, 'navy', 25)),
    { scale }
  );
}

function thief(k, t) {
  const mask =
    k.path('M-87-21Q0-8 87-21L83 11H-83Z', 'navy') +
    both(
      (s) =>
        k.oval(34 * s, -4, 25, 26, '#242038') +
        k.oval(34 * s, -4, 14, 16, 'paper') +
        k.oval(34 * s + 4, -5, 9, 12, 'navy') +
        k.oval(34 * s, -10, 3, 3, 'paper')
    ) +
    k.path('M-89-37C-94-116 90-108 89-37Z', 'navy') +
    k.line('M-87-46H88', '#352345', 20);
  return runner(k, t, 'cat', 75, 0, 281, 'mean', {
    hat: mask,
    coat: 'navy',
    chest: k.line('M-49-91H47M-45-67H44', 'paper', 11),
    paws: [
      [-86, -119],
      [67, -118 + 18 * k.swing(t, 4)],
    ],
    hold: sack(k, -96, -11, 0.67, 4, 'wood') + k.at(-92, -62, coin(k, t, 'star'), { scale: 0.45 }),
  });
}

export function collision(k, t) {
  const bump = k.hold(t, 0.1, 0.38, 0.48, 0.7);
  const tilt = 6 * k.shake(t, 0.38, 0.66);
  return (
    both((s) =>
      k.at(240 + (169 - 67 * bump) * s, 236, car(k, 0, 0, 0.72, s < 0 ? 'blue' : 'coral', tilt), {
        sx: -s,
      })
    ) +
    k.at(
      240,
      134,
      k.path(
        'M0-70L16-24L55-43L32-4L72 21L22 19L16 62L-9 24L-52 47L-29 5L-67-18L-21-19L-29-58Z',
        'gold'
      ) + k.write('!', 0, 0, 50, 'red'),
      { scale: k.hold(t, 0.32, 0.4, 0.62, 0.75) }
    )
  );
}

function robbed(k, t) {
  const turn = k.swing(t);
  return (
    k.thought(113, 131, 222, 228, k.at(-29 + 9 * turn, 65, thief(k, t), { scale: 0.43 }), {
      to: [244, 183],
    }) +
    friend(k, t, 'mouse', 322, 310, 242, {
      look: [-1, 0],
      mood: 'cry',
      paws: [
        [-62, -94],
        [67, -96],
      ],
      hold:
        k.path('M-68-123L-2-109L71-124L65-46L0-33L-72-45Z', 'wood') +
        k.path('M-62-111L-1-96L65-110L58-62L-2-46L-65-57Z', '#553045') +
        k.line('M-1-96L0-44', '#dca669', 6),
    }) +
    k.at(
      243,
      67,
      k.path('M0 26C-50-6-28-35-9-24L4-12L-7-3L5 7Z', 'red') +
        k.path('M12 27L16 9L6-2L17-12Q45-33 46-4Q42 11 12 27Z', 'red'),
      { angle: 5 * turn }
    )
  );
}

function burglary(k, t) {
  const light = k.hold(t, 0.16, 0.51, 0.63, 0.94);
  return (
    k.solid(k.pill(229, 161, 301, 254, 13), 'wood', 9) +
    k.inset(
      k.pill(229, 161, 270, 218, 3),
      'sky',
      8,
      k.path(
        'M215 61L243 89L286 69L301 111L361 125L324 169L339 215L276 214L238 247L189 209L128 213L151 161L107 112L182 117Z',
        'navy'
      )
    ) +
    k.line('M209 84L203 43M308 107L337 62M151 164L95 185M247 233L248 272', '#f5ffff', 5) +
    k.path(k.d`M122 146L388 ${195 - 118 * light}L427 ${335 - 118 * light}Z`, '#ffffcb', 0.55) +
    k.at(
      118,
      147,
      k.path(k.pill(-26, 0, 74, 31, 9), 'navy') +
        k.path('M-13 0L5-32H25V32H5Z', 'coral') +
        k.oval(25, 0, 8, 32, 'gold'),
      { angle: 20 - 24 * light }
    ) +
    k.hand(80, 144, 82, { angle: 96, whose: 'dzejson', pose: 'grab', skin: '#4f404e' }) +
    k.path('M123 307L185 320L157 293ZM243 318L283 277L273 315ZM310 310L375 297L342 323Z', 'sky')
  );
}

function lost(k, t) {
  const search = k.swing(t, 2);
  const ask = k.hold(t, 0.12, 0.28, 0.75, 0.95);
  return (
    hills(k, '#97d8c0', '#6fb882') +
    k.path('M-16 360Q41 265 193 270Q353 262 494 183L497 255Q369 319 249 360Z', 'cream') +
    k.shadow(104, 321, 89) +
    k.at(119, 267, key(k, t), { scale: 1.04, angle: 9 }) +
    friend(k, t, 'fox', 336, 276, 226, {
      mood: 'worry',
      head: 8 * search,
      look: [search, 0.5],
      coat: 'teal',
      paws: [
        [-91, -108 + 12 * search],
        [95, -110 + 16 * search],
      ],
    }) +
    k.at(
      145,
      103,
      k.thought(
        0,
        0,
        188,
        137,
        k.at(-19, 0, key(k, t), { scale: 0.71, angle: 3 }) + k.question(53, -12, 21, 'wine'),
        { to: [104, 28] }
      ),
      { opacity: ask, scale: 0.85 + 0.15 * ask }
    ) +
    k.sparkle(99, 257, 17 * k.beat(t, 0.24, 0.69))
  );
}

function steal(k, t) {
  const touch = k.hold(t, 0.04, 0.32, 0.7, 0.96);
  const take = k.ramp(t, 0.42, 0.77);
  const x = 208 + 230 * take;
  return (
    k.table(198, 319, 374, 101) +
    k.at(
      x,
      177 - 78 * take,
      k.path(k.pill(0, 0, 157, 94, 12), 'wine') +
        k.path(k.pill(0, -7, 157, 94, 12), 'coral') +
        k.path(k.pill(53, 0, 60, 37, 8), 'red') +
        k.oval(44, -2, 9, 9, 'gold') +
        k.line('M-62-34H19', '#ffd7b3', 6),
      { angle: -15 * take, opacity: k.hold(t, 0.01, 0.11, 0.67, 0.85) }
    ) +
    k.hand(x + 53 + 290 * (1 - touch), 149 - 71 * take, 111, {
      pose: 'grab',
      angle: -105,
      skin: '#3c3145',
      whose: 'dzejson',
    }) +
    k.burst(142, 189, 49, k.span(t, 0.39, 0.61), { tone: 'gold', count: 6 })
  );
}

function hazard(k, t) {
  const f = k.span(t, 0.14, 0.64);
  const spray = k.span(t, 0.57, 0.82);
  return (
    hills(k) +
    k.path('M0 312Q192 219 480 257V360H0Z', '#7e8096') +
    k.line('M41 342Q107 320 156 317M261 308L349 302M431 299H480', '#fff5d5', 9) +
    k.path('M-5 0L119 15L162 86L127 131L113 198L172 278L-4 338Z', 'wood') +
    k.path(
      'M-5 0L117 15L162 86L112 57L64 78L23 58L-4 76ZM116 124L126 130L111 196L99 211L50 185Z',
      '#82473e'
    ) +
    k.path('M-5 87L59 127L19 206L67 264L-5 302ZM12 14L80 23L112 57L64 78Z', '#da9661') +
    k.line('M10 58L70 86L115 54M27 243L69 262L96 227', '#ffda91', 6, 0.62) +
    k.at(147 + 91 * f, 81 + 180 * f * f, stone(k, 0, 27, 0.53, 0, 'navy'), {
      angle: 174 * f,
      opacity: k.hold(t, 0.05, 0.14, 0.72, 0.87),
    }) +
    k.at(0, 0, k.line('M175 71l23 41M202 81l10 19', '#72555d', 7), {
      opacity: k.beat(t, 0.2, 0.59),
    }) +
    k.puff(236, 262, 53, spray) +
    k.shadow(369, 309, 83) +
    k.line('M369 157V304', 'navy', 16) +
    triangle(
      k,
      369,
      158,
      0.81,
      k.path('M-55 45L-11-34L-19 45Z', 'navy') +
        k.oval(5, 0, 10, 9, 'navy') +
        k.oval(28, 32, 14, 12, 'navy')
    )
  );
}

function hidden(k, t) {
  const shut = k.hold(t, 0.4, 0.58, 0.76, 0.95);
  const sink = k.hold(t, 0.13, 0.44, 0.77, 0.94);
  return (
    k.shadow(240, 301, 165) +
    k.path(k.pill(240, 232, 247, 124, 18), 'wood') +
    k.oval(240, 175, 125, 24, '#552b2d') +
    k.at(
      239,
      131 + 72 * sink,
      k.path(k.scallop(0, 0, 67, 11), 'gold') +
        repeat(6, (i) =>
          k.oval(31 * k.swing(i / 6), 28 * k.swing(i / 6, 1, 0.25), 8, 7, '#8b4e24')
        ),
      { angle: 68 * sink }
    ) +
    k.path('M114 176Q224 209 364 176V283Q241 319 114 283Z', 'teal') +
    k.line('M143 211V264', '#a5efde', 10) +
    k.at(
      126,
      176,
      k.path(k.pill(114, 0, 268, 33, 12), 'pine') + k.line('M79-8Q114-74 155-8', 'pine', 14),
      { angle: -34 + 34 * shut }
    )
  );
}

function footprints(k, t) {
  return (
    k.snow(t, { count: 22 }) +
    repeat(5, (i) =>
      k.at(
        85 + 78 * i,
        291 - i * 56 + (i % 2 ? 17 : -6),
        k.oval(0, 7, 23, 19, '#537da7') +
          repeat(4, (j) => k.oval(-29 + j * 19, -15 - 7 * Math.sin(j), 7, 9, '#537da7')),
        {
          angle: 33 + (i % 2 ? 17 : -4),
          scale: 1.28 - i * 0.09,
          opacity: 0.18 + 0.82 * k.hold(t, i * 0.12, i * 0.12 + 0.1, 0.82, 0.99),
        }
      )
    )
  );
}

function slip(k, t) {
  const up = k.beat(t, 0.27, 0.68);
  return (
    k.at(
      240,
      287,
      k.path(
        'M-73 0Q-42 26-9-9Q13-65 30-58Q19-10 48-10L96 0Q46 24 11 8Q18 38-41 22L-7 10Z',
        'gold'
      ) + k.line('M17-55l10 0', '#8c4a31', 9)
    ) +
    runner(k, t, 'fox', 185 + 65 * up, 281, 221, up > 0.3 ? 'wow' : 'smile', {
      lean: 8 - 52 * up,
      lift: 43 * up,
      paws: [
        [-97, -105 - 78 * up],
        [96, -95 - 76 * up],
      ],
    }) +
    k.motion(392, 288, 91, { tone: 'coral' }) +
    k.burst(249, 272, 46, k.span(t, 0.34, 0.62), { tone: 'gold' })
  );
}

export const incidents = {
  złodziej: card(
    'night',
    (k, t) => k.moon(422, 83, 31) + k.at(151 + 27 * k.swing(t), 313, thief(k, t)),
    0.35
  ),
  ukraść: card('peach', steal, 0.52, 5100),
  włamanie: card('night', burglary, 0.31),
  zgubić: card('sky', lost, 0.48, 4600, 0),
  świadek: card(
    'sky',
    (k, t) =>
      k.speech(310, 103, 282, 149, k.at(-126, -86, collision(k, t), { scale: 0.52 }), {
        to: [205, 197],
      }) +
      k.at(130, 311, visitor(k, t, 'pigeon'), { scale: 0.85 }) +
      k.exclaim(142, 80, 20 + 3 * k.swing(t)),
    0.45
  ),
  ofiara: card('lilac', robbed, 0.37),
  ostrzeżenie: card(
    'butter',
    (k, t) =>
      k.line('M237 171V327', 'steel', 32) +
      k.shadow(237, 326, 84) +
      triangle(k, 237, 148, 1.21) +
      k.burst(237, 153, 146, k.span(t, 0.18, 0.67), { count: 9, tone: 'orange' }),
    0.38
  ),
  zagrożenie: card('sky', hazard, 0.47, 4800, 0),
  grozić: card(
    'peach',
    (k, t) =>
      friend(k, t, 'bunny', 327, 305, 221, { mood: 'scared', look: [-1, 0] }) +
      k.hand(118 + 28 * k.swing(t, 3), 70, 190, {
        whose: 'profesor',
        angle: 8 + 17 * k.swing(t, 3),
      }) +
      k.exclaim(227, 80, 17, 'red'),
    0.49
  ),
  uciec: card(
    'sky',
    (k, t) => {
      const run = k.ramp(t, 0.08, 0.84);
      const x = 126 + 240 * run;
      return (
        hills(k) +
        k.path('M0 360Q115 248 145 185Q211 240 480 259V360Z', 'cream') +
        k.line('M188 163H480M188 215H480', '#985b3b', 17) +
        repeat(6, (i) =>
          k.at(
            208 + 52 * i,
            254,
            k.path('M-20 1V-126L0-153L20-126V1Z', 'wood') +
              k.line('M-10-120V-32', '#fceed0', 5, 0.61)
          )
        ) +
        k.path('M0 128L18 94L36 128V261H0ZM28 111L123 69V296L28 256Z', 'wood') +
        k.path('M28 117L122 74V285L28 250Z', 'coral') +
        k.line('M40 132L108 103V256L40 225ZM44 220L105 110', '#ffba78', 6) +
        k.oval(103, 173, 10, 11, 'gold') +
        k.line('M17 141h25M17 219h25', 'navy', 10) +
        k.at(
          0,
          0,
          k.motion(x - 57, 220, 89, { tone: '#efffff', opacity: 0.81 }) +
            k.puff(x - 85, 291, 36, k.span(t, 0.33, 0.62)) +
            runner(k, t, 'bunny', x, 309, 228, 'scared'),
          { opacity: k.hold(t, 0, 0.11, 0.84, 1) }
        )
      );
    },
    0.55,
    4200,
    0
  ),

  gonić: card(
    'sky',
    (k, t) =>
      k.motion(89, 181, 64) +
      runner(k, t, 'pup', 111 + 28 * k.swing(t), 295, 223, 'angry') +
      runner(k, t + 0.13, 'cat', 329 + 23 * k.swing(t), 285, 202, 'scared') +
      k.puff(254, 267, 32, (t * 3) % 1),
    0.43
  ),
  schować: card('sky', hidden, 0.3),
  ślad: card(
    'sky',
    (k, t) =>
      k.path('M0 0H480V360H0Z', '#b8ddf5') +
      k.path('M0 136Q158 70 274 154T480 188V360H0Z', '#d4eefe') +
      fir(k, 59, 156, 0.55, true) +
      fir(k, 415, 331, 0.63, true) +
      footprints(k, t),
    0.67,
    4600,
    0
  ),
  'zderzyć się': card(
    'peach',
    (k, t) =>
      k.path('M0 217H480V360H0Z', '#80769c') +
      k.line('M-7 294H82M131 294H228M279 294H381M430 294H506', 'paper', 9) +
      collision(k, t),
    0.44,
    4400,
    0
  ),
  'poślizgnąć się': card('lilac', slip, 0.45, 4300),
};
