import { friend } from '../people/actors.mjs';
import { trophy } from '../people/objects.mjs';
import { things } from '../first/things.mjs';
import { card, sparkle, both, repeat } from './common.mjs';
import { runner } from './incidents.mjs';

/** The patch in the middle and its five seams turn with the ball. */
export function football(k, x, y, r, turn = 0) {
  return k.at(
    x,
    y,
    k.oval(0, 0, r, r, 'steel') +
      k.oval(-0.04 * r, -0.06 * r, 0.94 * r, 0.93 * r, 'paper') +
      k.at(
        0,
        0,
        k.path('M-29-10L0-33L29-10L18 23H-18Z', 'navy') +
          repeat(5, (i) =>
            k.at(
              0,
              0,
              k.line('M0-29V-72', '#5d5971', 4) + k.path('M-26-87Q0-100 26-87L16-63H-16Z', 'navy'),
              { angle: 72 * i }
            )
          ),
        { angle: turn, scale: r / 96 }
      ) +
      k.at(0, 0, k.line('M-75-18Q-68-47-51-53', '#ffffff', 9, 0.72), { scale: r / 96 })
  );
}

export function goal(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.path('M-130 1L-101-152H103L134 1Z', '#328461', 0.58) +
      repeat(8, (i) => k.line(k.d`M${-115 + 33 * i} 0L${-98 + 28 * i}-152`, '#e3ffec', 4, 0.8)) +
      repeat(5, (i) =>
        k.line(k.d`M${-126 + 5 * i} ${-16 - 29 * i}h${252 - 10 * i}`, '#e3ffec', 4, 0.8)
      ) +
      k.line('M-133 4V-164H133V4', 'navy', 25) +
      k.line('M-133 1V-164H133V1', '#fffdf3', 16),
    { scale }
  );
}

function pitch(k, t) {
  return (
    k.path('M0 94H480V360H0Z', 'leaf') +
    k.line('M0 145H480M0 299H480', '#9fdf88', 26, 0.54) +
    k.line('M22 358L126 180H372L460 357', '#e6ffcb', 6) +
    repeat(12, (i) =>
      k.oval(
        i * 44,
        80 + 5 * k.swing(t, 2, i / 6),
        23,
        22,
        ['blue', 'gold', 'teal', 'coral'][i % 4]
      )
    )
  );
}

function field(k, t) {
  const x = 263 + 107 * k.swing(t);
  return (
    k.path(k.pill(240, 180, 411, 264, 16), 'pine') +
    repeat(8, (i) => k.path(k.pill(65 + i * 50, 180, 51, 249, 3), i % 2 ? 'leaf' : '#70ba74')) +
    k.line(k.pill(240, 180, 373, 220, 4), '#f4fff5', 6) +
    k.line(k.disc(240, 180, 47) + 'M240 69V291', '#f4fff5', 6) +
    both((s) =>
      k.at(240, 181, k.line('M183-60H128V60H183M186 31H209V-31H185', '#f4fff5', 6), { sx: s })
    ) +
    k.shadow(x, 222, 41) +
    football(k, x, 177 + 17 * k.swing(t, 2), 31, t * 360)
  );
}

function shoot(k, t) {
  const kick = k.beat(t, 0.13, 0.48);
  const u = k.ramp(t, 0.29, 0.62);
  const x = 209 + 141 * u;
  const y = 262 - 158 * u - 10 * Math.sin(Math.PI * u);
  return (
    pitch(k, t) +
    goal(k, 342, 159, 0.76) +
    k.shadow(121, 320, 93, 0.65) +
    k.at(
      69 + 29 * kick,
      269 - 14 * kick,
      k.line('M-97-187L-25-136L-21-26', 'navy', 60) +
        k.path('M-55-133L2-143L15-20L-45-24Z', 'paper') +
        k.line('M-53-124L3-131M-51-106L5-113', 'red', 9) +
        k.line('M-32 21V40M9 21V40M54 21V40', 'navy', 15) +
        k.path(
          'M-59 5L-52-43Q-45-51-26-41Q-5-32 5-51L43-23Q83-19 79 14Q76 26 58 26H-39Q-55 22-59 5Z',
          'red'
        ) +
        k.path('M-45-40Q-21-26 5-48L46-22Q75-19 78 3L-55 9Z', 'coral') +
        k.line('M-53 16H61Q72 16 77 10', 'cream', 10) +
        k.line('M12-35L1-20M24-27L15-14M36-20L26-9', 'paper', 6) +
        k.path('M-44-31L-16-16L-22-5L-49-18Z', 'gold'),
      { angle: -9 - 17 * kick, scale: 0.91 }
    ) +
    k.at(
      0,
      0,
      k.shadow(x, 311 - 149 * u, 53 - 18 * u, 0.67) +
        k.at(x - 56, y + 33, k.motion(0, 0, 49), { angle: -40, opacity: k.beat(t, 0.31, 0.56) }) +
        football(k, x, y, 49 - 20 * u, 413 * u),
      { opacity: k.hold(t, 0.01, 0.1, 0.79, 0.94) }
    ) +
    k.burst(350, 105, 43, k.span(t, 0.56, 0.8), { width: 7 })
  );
}

export function whistle(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.oval(-16, 0, 38, 38, 'steel') +
      k.path('M-21-38H72V-5H11L-12 21Z', 'steel') +
      k.oval(-17, 0, 23, 23, 'navy') +
      k.oval(-17, 0, 14, 14, 'steel') +
      k.path('M19-38H41V-21H19Z', '#66566a') +
      k.line('M-5-27H10M48-26H62', '#fffdf8', 6),
    { scale, angle }
  );
}

function referee(k, t) {
  const wave = 38 * k.hold(t, 0.09, 0.43, 0.69, 0.94);
  return (
    pitch(k, t) +
    friend(k, t, 'bear', 215, 321, 277, {
      mood: 'mean',
      coat: 'navy',
      paws: [
        [-93, -152],
        [117, -179 - wave],
      ],
      chest: repeat(3, (i) => k.line(k.d`M${-29 + 28 * i}-112v63`, 'paper', 13)),
      hold: k.at(
        128,
        -231 - wave,
        k.path(k.pill(0, 0, 62, 99, 9), 'red') + k.line('M-20-36v24', '#ffae89', 6),
        { angle: 10 }
      ),
      front: whistle(k, -7, -141, 0.72, 182),
    }) +
    k.burst(126, 182, 51, k.span(t, 0.28, 0.57), { count: 5, from: 0.55, to: 0.87, tone: 'gold' })
  );
}

function fan(k, t) {
  const sway = 6 * k.swing(t, 3);
  return (
    friend(k, t, 'cat', 237, 310, 244, {
      mood: 'laugh',
      coat: 'coral',
      lean: sway,
      paws: [
        [-135, -222],
        [135, -222],
      ],
      hold:
        k.path('M-151-239H-119V-100H-157ZM119-239H151L157-100H119Z', 'red') +
        k.line('M-136-226V-315Q0-353 136-315V-226', 'red', 37) +
        repeat(7, (i) =>
          k.at(
            -114 + 38 * i,
            -320 - 12 * Math.sin((Math.PI * i) / 6),
            k.line('M0-16V16', 'paper', 16),
            { angle: -14 + 5 * i }
          )
        ) +
        k.line('M-152-126h31M121-126h31M-152-151h31M121-151h31', 'paper', 12),
    }) +
    k.note(60, 144 - 18 * k.swing(t), 23, 'red') +
    k.note(408, 106 + 12 * k.swing(t), 28, 'plum', true)
  );
}

function score(k, left, right, t) {
  return (
    k.solid(k.pill(240, 92, 253, 125, 18), 'navy', 7) +
    k.write(left, 168, 92, 70, '#ffc299') +
    k.write(':', 240, 92, 65, 'paper') +
    k.write(right, 310, 92, 70, '#8becdf') +
    k.oval(240, 46, 6, 6, '#ed7052', 0.7 + 0.3 * k.swing(t, 3))
  );
}

export const match = {
  drużyna: card(
    'sky',
    (k, t) =>
      pitch(k, t) +
      ['bear', 'bunny', 'fox']
        .map((animal, i) =>
          friend(k, t, animal, 105 + 137 * i, 286, i === 1 ? 238 : 199, {
            coat: 'teal',
            mood: i === 1 ? 'joy' : 'smile',
            lean: i === 1 ? 0 : (1 - i) * 6,
            phase: i * 0.27,
            paws: [
              [-79, -115],
              [76, -115],
            ],
            chest:
              k.path(k.pill(0, -81, 54, 49, 9), 'paper') +
              k.write(['9', '7', '5'][i], 0, -81, 34, 'navy'),
          })
        )
        .join('') +
      football(k, 312, 281, 36, 8 * k.swing(t)),
    0.31,
    4700,
    0
  ),
  zawodnik: card(
    'mint',
    (k, t) =>
      k.path('M0 228H480V360H0Z', 'coral') +
      k.line('M0 252H480M0 318H480', 'paper', 7) +
      runner(k, t, 'fox', 216 + 57 * k.swing(t), 300, 255, 'smile', {
        coat: 'blue',
        chest: k.path(k.pill(0, -85, 74, 47, 5), 'paper') + k.write('12', 0, -85, 29, 'navy'),
      }) +
      k.motion(90, 194, 61),
    0.38
  ),
  boisko: card('mint', field, 0.11, 5100, 0),
  bramka: card(
    'sky',
    (k, t) =>
      pitch(k, t) + goal(k, 238, 285, 1.31) + football(k, 196 + 53 * k.swing(t), 277, 32, 360 * t),
    0.4,
    4300,
    0
  ),
  strzelić: card('sky', shoot, 0.389, 4600, 0),
  piłka: card(
    'mint',
    (k, t) => {
      const up = Math.abs(k.swing(t, 1));
      return (
        k.shadow(236, 310, 154 - 32 * up, 1 - 0.34 * up) +
        football(k, 236, 198 - 44 * up, 113, 360 * t) +
        k.burst(232, 299, 104, k.span(t, 0.47, 0.69), { count: 5, from: -0.23, to: 0.23 })
      );
    },
    0.31
  ),
  sędzia: card('sky', referee, 0.46, 4700, 0),
  kibic: card('butter', fan, 0.47),
  wygrać: card(
    'lilac',
    (k, t) => {
      const rise = k.hold(t, 0.07, 0.29, 0.73, 0.92);
      return (
        k.burst(291, 140, 103, k.span(t, 0.19, 0.56), { tone: 'gold' }) +
        friend(k, t, 'bunny', 149, 311, 239, {
          mood: 'joy',
          paws: [
            [-114, -178],
            [103, -140 - 38 * rise],
          ],
          lift: 12 * rise,
        }) +
        trophy(k, 305, 203 - 66 * rise, 196) +
        sparkle(k, 381, 73, t)
      );
    },
    0.42
  ),
  przegrać: card(
    'lilac',
    (k, t) =>
      score(k, '0', '3', t) +
      friend(k, t, 'bear', 97, 321, 201, { coat: 'coral', mood: 'cry', head: -12 }) +
      friend(k, t, 'pup', 377, 315, 160, {
        coat: 'teal',
        mood: 'joy',
        paws: [
          [-87, -192],
          [87, -207],
        ],
      }) +
      football(k, 231, 283, 34, 8 * k.swing(t)),
    0.54
  ),
  remis: card(
    'sky',
    (k, t) => {
      const touch = k.hold(t, 0.08, 0.33, 0.71, 0.96);
      const hand = [87 + 38 * touch, -69 - 46 * touch + 8 * touch * k.swing(t, 4)];
      const low = [75, -83];
      return (
        k.path('M0 279Q216 258 480 279V360H0Z', 'leaf') +
        k.at(53, 0, score(k, '2', '2', t), { scale: 0.78 }) +
        both((s) =>
          friend(k, t, s < 0 ? 'fox' : 'cat', 240 + 103 * s, 318, 222, {
            coat: s < 0 ? 'coral' : 'teal',
            mood: 'smile',
            look: [-s, 0],
            head: -s * 4 * touch,
            paws: s < 0 ? [[-low[0], low[1]], hand] : [[-hand[0], hand[1]], low],
          })
        ) +
        k.burst(240, 226, 28, k.span(t, 0.24, 0.55), {
          tone: 'gold',
          count: 6,
          width: 6,
          from: -0.19,
          to: 0.19,
        }) +
        football(k, 240, 295, 33, 23 * k.swing(t))
      );
    },
    0.41
  ),

  zawody: card(
    'mint',
    (k, t) =>
      k.path('M0 186H480V360H0Z', 'coral') +
      k.line('M0 236H480M0 336H480', 'paper', 7) +
      runner(k, t, 'cat', 166 + 56 * k.swing(t), 228, 186) +
      runner(k, t + 0.22, 'bear', 264 + 62 * k.swing(t), 323, 213) +
      k.line('M389 29V326', 'navy', 12) +
      repeat(12, (i) =>
        k.path(
          k.pill(397 + 16 * (i % 4), 55 + 16 * Math.floor(i / 4), 17, 17, 1),
          (i + Math.floor(i / 4)) % 2 ? 'paper' : 'navy'
        )
      ),
    0.44,
    4200,
    0
  ),
  przeciwnik: card(
    'rose',
    (k, t) =>
      both((s) =>
        friend(k, t, s < 0 ? 'cat' : 'bear', 240 + s * 135, 275, 208, {
          look: [-s, 0],
          mood: 'mean',
          lean: -8 * s,
        })
      ) +
      k.table(237, 330, 430, 89) +
      repeat(8, (i) => k.path(k.pill(92 + i * 41, 247, 40, 20, 1), i % 2 ? 'paper' : 'navy')) +
      k.at(176 + 53 * k.hold(t, 0.15, 0.46, 0.74, 0.96), 203, things.chess(k, t), { scale: 0.44 }) +
      k.at(291, 203, things.chess(k, t, 'paper'), { scale: 0.44 }),
    0.42
  ),
};
