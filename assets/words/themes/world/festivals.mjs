import { friend } from '../people/actors.mjs';
import { gift } from '../people/props.mjs';
import { bowl } from '../people/objects.mjs';
import { calendar } from '../city/paper.mjs';
import { trip } from '../first/trip.mjs';
import { card, sparkle, both, repeat, leaf, daisy } from './common.mjs';
import { fir, hills, tree } from './scenery.mjs';
import { candle, fire } from './rescue.mjs';
import { snowflake } from './winter.mjs';

export function christmas(k, x, y, scale, t) {
  const balls = [
    [-28, -139, 'red'],
    [33, -102, 'gold'],
    [-45, -73, 'pink'],
    [7, -60, 'sky'],
    [-3, -187, 'gold'],
    [48, -46, 'red'],
  ];
  return k.at(
    x,
    y,
    fir(k, 0, 0, 1, false, 'leaf') +
      k.line('M-34-160Q18-113 40-142M-55-104Q25-52 57-92M-73-53Q0-8 71-55', '#ffd96c', 6) +
      balls
        .map(
          ([dx, dy, tone], i) =>
            k.oval(dx, dy, 13, 13, tone) +
            k.oval(dx - 4, dy - 5, 4, 4, 'paper') +
            k.oval(dx, dy, 24, 24, 'glow', 0.32 + 0.25 * k.swing(t, 3, i / 5))
        )
        .join('') +
      k.star(0, -235, 33, 'gold'),
    { scale }
  );
}

export function fireworks(k, x, y, scale, t, tone = 'gold') {
  const size = k.ramp(t, 0.1, 0.79);
  const flash = k.beat(t, 0.16, 0.51);
  return k.at(
    x,
    y,
    repeat(13, (i) => {
      const distance = 63 + 39 * size + 11 * k.swing(i / 6);
      return k.at(
        0,
        0,
        k.line(k.d`M0 ${-distance}v${10 + 29 * flash}`, tone, 6) +
          k.oval(0, -distance - 16, 6, 6, tone) +
          k.oval(0, -distance * 0.39, 4, 5, '#fff4c9'),
        { angle: (360 * i) / 13 }
      );
    }) + k.oval(0, 0, 81, 81, 'glow', flash * 0.89),
    { scale: scale * size, opacity: 1 - k.ramp(t, 0.67, 1) }
  );
}

function eve(k, t) {
  return (
    christmas(k, 126, 262, 0.91, t) +
    k.path(k.pill(327, 129, 170, 168, 12), 'wood') +
    k.path(k.pill(327, 129, 152, 150, 9), 'navy') +
    k.star(348, 107, 25 + 5 * k.swing(t), 'gold') +
    k.line('M284 59V206M254 146H404', '#f9d29b', 7) +
    k.path('M-6 233H488V360H-6Z', 'paper') +
    k.line('M0 316H490', 'red', 25) +
    candle(k, 237, 256, 0.52, t, 1) +
    bowl(k, 130, 266, 141, 'steel', 'red') +
    k.oval(346, 265, 80, 30, 'steel') +
    k.oval(346, 259, 81, 30, 'cream') +
    repeat(5, (i) =>
      k.at(
        299 + i * 24,
        247 + (i % 2) * 12,
        k.path('M-24 0Q0-32 24 0Q0 27-24 0Z', '#f1c481') + k.line('M-22 0Q0-17 20 0', '#fff3d4', 9),
        { angle: i * 9 }
      )
    )
  );
}

function wafer(k, t) {
  const split = k.hold(t, 0.17, 0.48, 0.72, 0.95);
  return (
    k.shadow(240, 289, 181) +
    both((s) =>
      k.at(
        238 + s * 48 * split,
        168 - 12 * s * split,
        k.path('M-3-93H119V98H-3L9 57L-7 12L4-29Z', '#d4af7d') +
          k.path('M-3-98H117V92H-3L9 57L-7 12L4-29Z', 'paper') +
          k.line('M18-80H99V76H18', '#e5cda9', 5) +
          k.line('M26 18L55-22L90 18M34 11V54H80V9M53 51V30H66V52', '#cba881', 5) +
          k.at(57, -47, k.path('M0-20L6-7L21-6L9 4L13 19L0 10L-12 19L-8 4L-21-6L-7-7Z', '#e7cba1')),
        { sx: s, angle: s * 9 * split }
      )
    ) +
    k.at(
      112 - 47 * split,
      202,
      k.line('M-28 15L-179 64', 'wine', 73) +
        k.path('M-56-29Q-47-58-15-41L20-44Q56-31 34-1Q58 13 14 29Q-36 59-60 38Z', 'orange') +
        k.line('M4-18L35-22M7 8L34 2', '#b35429', 5),
      { angle: -6 }
    ) +
    k.hand(354 + 40 * split, 178, 98, { pose: 'grab', angle: -66, whose: 'profesor' })
  );
}

function egg(k, t) {
  const body = 'M-105 34C-105-48-47-145 0-145C64-145 109-21 108 34C110 172-105 172-105 34Z';
  return (
    k.shadow(238, 306, 117) +
    k.at(
      239,
      182,
      k.solid(body, 'coral', 12) +
        k.path('M-99-9Q0 17 102-10L101 53Q-2 89-99 54Z', 'teal') +
        k.line('M-67-78L-37-52L-3-78L31-52L65-78M-73 91Q2 118 73 91', 'gold', 10) +
        repeat(3, (i) =>
          daisy(k, (i - 1) * 65, i === 1 ? 38 : 29, 0.6, i === 1 ? 'gold' : 'paper', 22)
        ) +
        repeat(5, (i) => k.oval(-76 + 38 * i, -31 + 3 * (i % 2), 7, 8, 'paper')) +
        k.line('M-32-106q13-19 25-18', '#ffdaa4', 8),
      { angle: 7 * k.swing(t, 2) }
    )
  );
}

function lantern(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.oval(0, -99, 149, 164, 'glow', 0.32 + 0.12 * k.swing(t, 4)) +
      k.path(k.pill(0, -93, 112, 159, 27), 'red') +
      k.path(k.pill(0, -97, 86, 127, 23), 'wine') +
      fire(k, 0, -44, 0.53, t) +
      k.line('M-44-133v71', '#ffc7a6', 7, 0.81) +
      k.path(k.pill(0, -19, 141, 37, 8), 'gold') +
      k.path('M-69-153L-52-197L0-222L52-197L69-153Z', 'gold') +
      k.oval(0, -221, 11, 11, 'orange') +
      repeat(5, (i) => k.path(k.pill(-38 + i * 19, -175, 8, 22, 4), '#935127')),
    { scale }
  );
}

export const festivals = {
  święto: card(
    'sky',
    (k, t) =>
      k.at(166, 181, calendar(k, t, '3'), { scale: 1.55, angle: -7 }) +
      k.at(351, 182, trip.flag(k, t), { scale: 1.05 }) +
      sparkle(k, 82, 75, t),
    0.43
  ),
  wigilia: card('night', eve, 0.42, 5100, 0),
  opłatek: card('mint', wafer, 0.53, 5000),
  choinka: card(
    'night',
    (k, t) =>
      christmas(k, 234, 316, 1.02, t) +
      k.snow(t, { count: 27 }) +
      gift(k, 338, 267, 98, 'red') +
      gift(k, 126, 284, 83, 'teal'),
    0.42
  ),
  kolęda: card(
    'night',
    (k, t) =>
      christmas(k, 116, 287, 0.89, t) +
      friend(k, t, 'bunny', 303, 310, 215, {
        mood: 'talk',
        paws: [
          [-58, -85],
          [58, -85],
        ],
        hold:
          k.path('M-73-124L0-108L73-124V-58L0-43L-73-58Z', 'paper') +
          k.note(-27, -84, 15, 'navy') +
          k.note(33, -84, 16, 'navy', true),
      }) +
      k.note(206, 91 + 15 * k.swing(t, 2), 28, 'gold', true) +
      k.note(401, 66 - 24 * k.swing(t, 2), 22, 'pink'),
    0.48
  ),
  prezent: card(
    'mint',
    (k, t) =>
      k.shadow(236, 294, 158) +
      gift(k, 236, 191, 205, 'red', 0.17 * k.beat(t, 0.1, 0.6)) +
      sparkle(k, 346, 75, t, 27) +
      sparkle(k, 104, 161, k.after(t, 0.42)),
    0.35
  ),
  pisanka: card('butter', egg, 0.28),
  sylwester: card(
    'night',
    (k, t) =>
      fireworks(k, 103, 103, 0.81, t, 'coral') +
      fireworks(k, 365, 110, 0.88, k.after(t, 0.17), 'sky') +
      k.clock(236, 190, 103, {
        hour: 11,
        minute: 57 + 3 * k.hold(t, 0.1, 0.41, 0.82, 0.99),
        tone: 'gold',
        numerals: true,
      }) +
      k.at(102, 254, calendar(k, t, 31), { scale: 0.91, angle: -11 }),
    0.63
  ),
  fajerwerki: card(
    'night',
    (k, t) =>
      k.path('M0 294Q168 242 480 297V360H0Z', '#242440') +
      fireworks(k, 139, 112, 0.94, t, 'gold') +
      fireworks(k, 327, 133, 1.12, k.after(t, 0.12), 'coral') +
      fireworks(k, 229, 212, 0.81, k.after(t, 0.28), 'sky') +
      k.bird(198, 319, 66, { tone: 'pink', wing: 0.8 }),
    0.68,
    4200,
    0
  ),
  cmentarz: card(
    'dusk',
    (k, t) =>
      hills(k, '#7f5a85', '#595474') +
      tree(k, 390, 266, 0.81, 4 * k.swing(t), 'pine') +
      repeat(3, (i) =>
        k.at(
          88 + i * 143,
          258 + 17 * (i % 2),
          k.path('M-51 0V-97Q0-172 51-97V0Z', 'steel') +
            k.path(k.pill(0, 1, 128, 24, 7), 'navy') +
            k.line('M0-101V-39M-26-82H26', '#707591', 10) +
            lantern(k, 34, 32, 0.27, t + i / 3),
          { scale: [0.85, 1.27, 0.91][i] }
        )
      ),
    0.45,
    5100,
    0
  ),
  znicz: card(
    'night',
    (k, t) =>
      k.shadow(231, 304, 141) +
      lantern(k, 230, 301, 1.13, t) +
      leaf(k, 171, 283, 185, 1.54, 'pine') +
      daisy(k, 131, 274, 0.98) +
      daisy(k, 82, 285, 0.58, 'gold'),
    0.45
  ),
  ozdoba: card(
    'night',
    (k, t) =>
      k.line('M61 3Q237 46 431 2', '#864130', 20) +
      repeat(6, (i) => leaf(k, 73 + 53 * i, 15 + 8 * k.swing(i / 8), 23 - i * 12, 1.27, 'leaf')) +
      k.at(
        243,
        23,
        k.line('M0 0V61', 'gold', 7) +
          k.oval(0, 167, 105, 104, 'red') +
          k.line('M-92 154Q0 128 93 154M-87 208Q0 246 88 208', 'gold', 9) +
          k.path(k.pill(0, 60, 55, 31, 5), 'gold') +
          k.line('M-67 121Q-53 100-28 97', '#ffccaa', 11) +
          snowflake(k, 0, 185, 33, 0),
        { angle: 11 * k.swing(t) }
      ),
    0.36,
    5100,
    0
  ),
};
