import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, book, flower, gift, heart, star, waves } from './props.mjs';
import { cake, key, speechDots, stool, theatre, trophy, umbrella } from './objects.mjs';
import { pillow } from './medical.mjs';
import { scissors, storm } from './feelings.mjs';
import { shoe } from '../everyday/wardrobe.mjs';
import { priceTag } from '../everyday/shopping.mjs';

/** A short scene between two neighbours. They keep eye contact even when they take turns. */
export function pair(k, t, left, right, a = {}, b = {}) {
  return (
    friend(k, t, left, a.x ?? 106, a.y ?? 314, a.height ?? 209, { look: [1, 0], ...a }) +
    friend(k, t, right, b.x ?? 374, b.y ?? 314, b.height ?? 209, {
      look: [-1, 0],
      phase: 0.34,
      ...b,
    })
  );
}
export function coin(k, x, y, r = 26, angle = 0) {
  return place(
    k,
    x,
    y,
    r / 28,
    k.oval(2, 3, 28, 28, '#b06021') +
      k.oval(0, 0, 28, 28, 'gold') +
      k.oval(0, 0, 21, 21, '#e28e30') +
      star(k, 0, 0, 15, 'gold'),
    angle
  );
}

export const pictures = {
  zachowanie: scene(
    'mint',
    (k, t) =>
      stool(k, 203, 309, 134) +
      friend(k, t, 'pup', 203, 281, 223, { mood: 'calm', coat: 'blue' }) +
      scissors(k, 355, 128, 0.5 + 0.45 * k.swing(t, 5), -18, 0.75) +
      k.oval(89, 78, 43, 43, 'leaf') +
      k.check(89, 78, 28, 'paper', k.hold(t, 0.18, 0.45, 0.77, 0.97))
  ),
  'zachowywać się': scene(
    'lilac',
    (k, t) =>
      theatre(k, t) +
      pair(
        k,
        t,
        'mouse',
        'cat',
        { x: 155, height: 178, mood: 'calm' },
        { x: 314, height: 181, mood: 'calm' }
      ) +
      k.speech(
        230,
        81,
        161,
        96,
        speechDots(k, t, 0, 0, 1.1, 'navy') + k.line('M-41 27L42-26', 'coral', 9),
        { to: [244, 178] }
      ) +
      panel(k, 240, 311, 360, 61, 'wine', 13)
  ),
  grzeczny: scene('sky', (k, t) => {
    const stand = k.hold(t, 0.12, 0.42, 0.74, 0.92);
    return (
      k.line('M18 45H470M86 46V318M368 46V318', 'steel', 12) +
      both((s) =>
        k.at(235 + 96 * s, 45, k.line('M0 0V43', 'navy', 6) + k.line(k.disc(0, 60, 17), 'gold', 9))
      ) +
      stool(k, 231, 304, 114, 'blue') +
      friend(k, t, 'cat', 165 - 58 * stand, 310, 197, {
        paws: [
          [-57, -73],
          [112, -111],
        ],
        lean: 8 * stand,
        look: [1, 0],
      }) +
      friend(k, t, 'bear', 379, 305, 196, { accessory: 'glasses', look: [-1, 0] }) +
      k.arrow(295, 129, 244, 197, { bend: -14, width: 9, tone: 'teal', grow: stand })
    );
  }),
  bezczelny: scene('peach', (k, t) => {
    const snatch = k.hold(t, 0.2, 0.36, 0.63, 0.8);
    return (
      k.hand(154, 206, 169, { whose: 'rudek', pose: 'grab', angle: 36 }) +
      k.at(
        304 - 35 * snatch,
        219 - 41 * snatch,
        k.bird(29, 2, 146, { tone: 'steel', flip: true, wing: 0.65 + 0.32 * k.swing(t, 5) }) +
          panel(k, -107, -91, 92, 19, 'gold', 5),
        { angle: -12 * snatch }
      ) +
      k.burst(165, 165, 48, k.span(t, 0.23, 0.58), { tone: 'coral' }) +
      k.exclaim(71, 95, 34, 'red')
    );
  }),
  złośliwy: scene('rose', (k, t) => {
    const sting = k.hold(t, 0.19, 0.44, 0.76, 0.99);
    return (
      pair(
        k,
        t,
        'fox',
        'bunny',
        { mood: 'mean', head: 6 },
        { mood: sting > 0.4 ? 'sad' : 'smile', height: 185, head: 8 * sting }
      ) +
      k.speech(219, 78, 186, 101, bolt(k, 0, 0, 69, 32), { to: [158, 193] }) +
      bolt(k, 244 + 32 * sting, 148 + 30 * sting, 52 * sting, 54)
    );
  }),
  szanować: scene(
    'mint',
    (k, t) => {
      const nod = k.beat(t, 0.12, 0.51) + k.beat(t, 0.56, 0.87);
      return (
        pair(
          k,
          t,
          'cat',
          'bear',
          {
            mood: 'talk',
            paws: [
              [-54, -72],
              [99, -113],
            ],
          },
          {
            mood: 'calm',
            head: -9 * nod,
            lean: -9 * nod,
            paws: [
              [-19, -89],
              [18, -88],
            ],
          }
        ) +
        k.speech(185, 81, 140, 96, speechDots(k, t, 0, 1), { to: [137, 168] }) +
        k.oval(332, 61, 40, 40, 'leaf') +
        k.check(332, 61, 23, 'paper')
      );
    },
    0.32
  ),
  wspierać: scene(
    'sky',
    (k, t) => {
      const lift = k.hold(t, 0.13, 0.57, 0.75, 0.98);
      const x = 313 - 25 * lift;
      const y = 314 - 42 * lift;
      const grip = 215 - 35 * lift;
      return (
        k.path('M0 217H190V273H317V315H480V360H0Z', 'teal') +
        k.line('M0 217H187M194 273H315M321 315H480', '#9cddc7', 7) +
        friend(k, t, 'pup', 140, 217, 180, {
          look: [1, 1],
          head: 5 + 4 * lift,
          paws: [
            [-61, -68],
            [132, (grip - 217) / 0.6],
          ],
        }) +
        friend(k, t, 'fox', x, y, 179, {
          look: [-1, -1],
          mood: lift > 0.67 ? 'joy' : 'worry',
          paws: [
            [(232 - x) / 0.596, (grip - y) / 0.596],
            [79, -91],
          ],
          foot: 14 * k.swing(t, 2),
        }) +
        heart(k, 263, 60, 31 * lift) +
        k.arrow(404, 264, 404, 120, { tone: 'pine', width: 10, grow: lift })
      );
    },
    0.6
  ),
  oszukać: scene('butter', (k, t) => {
    const trick = k.hold(t, 0.12, 0.4, 0.71, 0.93);
    return (
      k.phone(332, 183, 258, {
        angle: 8,
        screen: k.line('M-49-91L16-22L8 3L49 35M17-21L32-36L49-35M8 3L-29 54L-13 94', 'navy', 5),
      }) +
      friend(k, t, 'fox', 120, 316, 228, {
        mood: 'mean',
        look: [1, 0],
        coat: 'plum',
        paws: [
          [-67, -76],
          [117, -123],
        ],
      }) +
      k.at(
        322 - 87 * trick,
        186,
        panel(k, 0, 0, 124, 202, 'teal', 17) +
          k.line('M-44-78H41M-44-54H16', '#bff4ef', 8) +
          star(k, 0, 27, 42),
        { angle: 9 - 19 * trick }
      ) +
      k.exclaim(424, 72, 29 * trick, 'red')
    );
  }),
  kłamać: scene('peach', (k, t) => {
    const blush = k.hold(t, 0.14, 0.42, 0.74, 0.99);
    return (
      friend(k, t, 'mouse', 154, 332, 236, {
        mood: 'worry',
        look: [-1, 0],
        extra:
          both((s) => k.oval(s * 69, -56, 24, 24, 'red', 0.61 * blush)) +
          k.oval(0, 24, 11, 7, 'paper') +
          k.oval(7, 22, 6, 6, 'pink'),
      }) +
      k.speech(350, 104, 210, 137, cake(k, 0, 9, 99, 0) + k.cross(0, 0, 48, 'red', blush), {
        to: [231, 179],
      }) +
      k.oval(333, 300, 88, 21, 'paper') +
      repeat(6, (i) => k.oval(287 + 18 * i, 299 + 7 * Math.sin(2 * i), 6, 4, 'wood'))
    );
  }),
  dotrzymać: scene(
    'mint',
    (k, t) => {
      const back = k.hold(t, 0.15, 0.52, 0.77, 0.94);
      return (
        pair(
          k,
          t,
          'bear',
          'mouse',
          {
            accessory: 'glasses',
            paws: [
              [-56, -97],
              [45 + 121 * back, -96],
            ],
            height: 227,
          },
          {
            mood: 'smile',
            paws: [
              [-156 + 91 * back, -108],
              [63, -68],
            ],
          }
        ) +
        k.calendar(226, 83, 115, { day: '5', tone: 'coral' }) +
        k.check(306, 78, 33, 'leaf', back) +
        k.at(
          193 + 94 * back,
          241,
          book(k, 0, 0, 112, star(k, 0, 0, 24), heart(k, 0, 0, 22), 'teal'),
          { angle: 7 - 12 * back }
        )
      );
    },
    0.55
  ),
  obiecać: scene('sky', (k, t) => {
    const oath = k.hold(t, 0.13, 0.39, 0.63, 0.91);
    return (
      friend(k, t, 'cat', 194, 322, 294, {
        mood: 'talk',
        look: [1, 0],
        coat: 'navy',
        paws: [
          [3, -86],
          [112, -123 - 88 * oath],
        ],
        hold: heart(k, 1, -85, 41),
      }) + k.speech(382, 74, 143, 103, k.check(0, 0, 44, 'leaf', oath), { to: [272, 163] })
    );
  }),
  wybaczyć: scene('rose', (k, t) => {
    const nod = k.hold(t, 0.14, 0.41, 0.67, 0.96);
    return (
      pair(
        k,
        t,
        'pup',
        'bunny',
        {
          mood: 'sorry',
          lean: 9 * nod,
          height: 220,
          paws: [
            [-64, -71],
            [152, -83],
          ],
        },
        {
          mood: nod > 0.46 ? 'smile' : 'sad',
          lean: -8 * nod,
          paws: [
            [-130, -93],
            [64, -66],
          ],
          height: 195,
        }
      ) +
      flower(k, t, 235, 268, 161, 'red', 8) +
      heart(k, 250, 57, 32 * nod)
    );
  }),
  przesadzać: scene('lilac', (k, t) => {
    const grow = k.hold(t, 0.08, 0.44, 0.74, 0.98);
    const fish =
      k.path('M-53-2L-85-29V29L-53 4Q5 69 88 0Q1-65-53-2Z', 'teal') +
      k.oval(48, -6, 9, 10, 'paper') +
      k.oval(51, -6, 5, 6, 'navy') +
      k.line('M-23-6l-12 17M-9-6l-13 17', 'sky', 5);
    return (
      friend(k, t, 'bear', 126, 327, 191, {
        mood: 'talk',
        head: 8,
        paws: [
          [-127, -128],
          [129, -123],
        ],
      }) +
      k.speech(302, 103, 288, 161, place(k, 0, 0, 0.33 + 1.16 * grow, fish), { to: [184, 228] }) +
      k.oval(329, 296, 88, 20, 'paper') +
      place(k, 328, 288, 0.41, fish)
    );
  }),
  wina: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'pup', 176, 339, 288, {
        mood: 'sorry',
        look: [1, 1],
        head: 5 * k.swing(t, 2),
        extra: k.oval(22, 38, 10, 9, 'paper') + k.oval(-34, 28, 6, 5, 'wood'),
      }) +
      k.oval(335, 275, 114, 34, 'steel') +
      k.oval(331, 270, 115, 31, 'paper') +
      repeat(7, (i) =>
        k.oval(264 + 23 * i, 273 + 9 * k.swing(t, 0, i / 7), 7, 5, i % 2 ? 'wood' : 'pink')
      ) +
      k.arrow(391, 87, 244, 182, {
        tone: 'red',
        bend: -28,
        width: 12,
        grow: k.hold(t, 0.07, 0.33, 0.7, 0.96),
      })
  ),
  'przyznać się': scene('sky', (k, t) => {
    const confess = k.hold(t, 0.08, 0.37, 0.72, 0.9);
    return (
      friend(k, t, 'fox', 175, 319, 254, {
        mood: 'sorry',
        look: [1, 0],
        paws: [
          [-97, -87 - 146 * confess],
          [6, -89],
        ],
      }) +
      k.speech(363, 107, 169, 159, k.clock(0, 0, 57, { time: 6 - confess }), { to: [247, 195] }) +
      k.arrow(311, 283, 209, 246, { tone: 'blue', bend: 26, width: 11, grow: confess })
    );
  }),
  lekceważyć: scene(
    'sky',
    (k, t) =>
      storm(k, 340, 86, 178) +
      k.rain(t, { count: 27, ground: 317 }) +
      friend(k, t, 'cat', 127, 318, 232, {
        mood: 'bored',
        look: [-1, 0],
        lean: -5,
        foot: 14 * k.swing(t, 4),
      }) +
      umbrella(k, 327, 231, 169, 'coral', 9) +
      k.cross(334, 225, 65, 'wine', k.hold(t, 0.12, 0.37, 0.76, 0.98))
  ),
  nawyk: scene('mint', (k, t) => {
    const spin = 360 * t;
    return (
      k.phone(237, 176, 224, { screen: speechDots(k, t, 0, 0, 0.9, 'blue') }) +
      k.at(
        237,
        180,
        both((s) =>
          k.at(
            0,
            0,
            k.line('M-132 39Q-163-62-69-119', 'teal', 15) +
              k.path('M-65-90L-31-132L-98-131Z', 'teal'),
            { sx: s, sy: s }
          )
        ),
        { angle: spin }
      ) +
      k.clock(378, 268, 54, { time: t * 12, tone: 'coral' })
    );
  }),
  'przyzwyczaić się': scene(
    'dusk',
    (k, t) =>
      pillow(k, 160, 169, 244, -9) +
      place(k, 153, 154, 1, portrait(k, t, 'bear', { mood: 'sleep' }), -9) +
      k.path('M0 241Q183 190 342 268V361H0Z', 'plum') +
      k.zzz(203, 112, t, { size: 31 }) +
      k.clock(372, 231, 80, { angle: k.swing(t, 16) * 6, time: 7, tone: 'coral' }) +
      waves(k, t, 328, 132, 0.74, -127, 'navy')
  ),
  rozsądny: scene(
    'butter',
    (k, t) => {
      const choose = k.hold(t, 0.12, 0.48, 0.76, 0.96);
      return (
        friend(k, t, 'bear', 110, 308, 232, {
          accessory: 'glasses',
          look: [1, 0],
          mood: choose > 0.76 ? 'smile' : 'think',
          paws: [
            [-62, -67],
            [65 + 29 * choose, -149 + 68 * choose],
          ],
        }) +
        shoe(k, 308, 107, 0.72, 'plum', -3) +
        priceTag(k, 409, 107, 0.51, 'navy', 10, '80') +
        shoe(k, 307, 244, 0.72, 'teal', -4) +
        priceTag(k, 410, 244, 0.51, 'leaf', 6, '40') +
        k.check(324, 308, 27, 'pine', choose)
      );
    },
    0.58
  ),
  ostrożny: scene('sky', (k, t) => {
    const avoid = k.hold(t, 0.03, 0.35, 0.71, 0.97);
    return (
      k.oval(314, 302, 132, 26, 'blue', 0.52) +
      k.line('M261 303h33M326 296h68', '#cff7ff', 6) +
      k.path('M376 115L448 267H303Z', 'gold') +
      k.exclaim(376, 206, 25, 'navy') +
      friend(k, t, 'mouse', 146 - 29 * avoid, 310, 236, {
        mood: 'worry',
        look: [1, 1],
        lean: -5 * avoid,
        paws: [
          [-97, -124],
          [92, -117],
        ],
        foot: 31 * avoid,
      })
    );
  }),
  roztargniony: scene('mint', (k, t) => {
    return (
      panel(k, 345, 175, 182, 302, 'paper', 21) +
      panel(k, 345, 125, 155, 167, 'sky', 9) +
      panel(k, 344, 259, 155, 98, 'steel', 9) +
      panel(k, 345, 131, 160, 9, 'paper', 4) +
      key(k, 343, 89, 105, 10 + 6 * k.swing(t)) +
      panel(k, 344, 187, 115, 7, 'paper', 3) +
      panel(k, 309, 164, 32, 44, 'paper', 7) +
      panel(k, 309, 140, 21, 11, 'blue', 3) +
      panel(k, 309, 162, 28, 12, 'sky', 3) +
      panel(k, 344, 257, 102, 13, 'navy', 7) +
      friend(k, t, 'bear', 133, 324, 240, {
        accessory: 'glasses',
        mood: 'wow',
        look: [1, -1],
        paws: [
          [-68, -69],
          [86, -89],
        ],
      }) +
      k.question(213, 52, 32, 'plum')
    );
  }),
  gaduła: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'pup', 148, 326, 224, {
        mood: 'talk',
        head: 8 * k.swing(t, 4),
        paws: [
          [-60, -78],
          [82, -87],
        ],
      }) +
      scissors(k, 277, 256, 0.5 * k.beat(t, 0.2, 0.6), 28, 0.66) +
      k.speech(291, 63, 179, 93, speechDots(k, t, 0, 0, 1.2, 'plum'), { to: [198, 136] }) +
      k.speech(385, 167, 137, 84, speechDots(k, t, 0, 0, 0.94, 'teal'), { to: [231, 188] }) +
      k.speech(402, 264, 95, 63, speechDots(k, t, 0, 0, 0.71, 'coral'), { to: [330, 217] })
  ),
  hojny: scene('butter', (k, t) => {
    const hand = k.hold(t, 0.11, 0.49, 0.7, 0.95);
    return (
      friend(k, t, 'cat', 122, 304, 224, {
        accessory: 'moustache',
        look: [1, 0],
        paws: [
          [-56, -66],
          [113, -103],
        ],
      }) +
      friend(k, t, 'cat', 349, 314, 162, {
        mood: 'joy',
        coat: 'plum',
        look: [-1, 0],
        accessory: 'bow',
        paws: [
          [-116, -88],
          [56, -77],
        ],
      }) +
      gift(k, 206 + 57 * hand, 229, 85, 'teal') +
      repeat(3, (i) =>
        coin(k, 242 + 42 * i, 147 - i * 18 - 36 * k.beat(t, 0.11 + i * 0.1, 0.47 + i * 0.1), 21)
      )
    );
  }),
  skromny: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'bunny', 189, 323, 247, {
        mood: 'shy',
        head: 9 * k.swing(t, 2),
        look: [-1, 1],
        paws: [
          [-15, -76],
          [20, -75],
        ],
        coat: 'teal',
      }) +
      trophy(k, 350, 240, 161) +
      k.speech(364, 69, 138, 88, star(k, 0, 0, 27), { to: [291, 132] })
  ),
  towarzyski: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'cat', 88, 312, 173, { look: [1, 0], mood: 'joy' }) +
      friend(k, t, 'bear', 397, 309, 189, { look: [-1, 0], mood: 'smile', phase: 0.31 }) +
      friend(k, t, 'pup', 235, 337, 245, {
        mood: 'talk',
        paws: [
          [-95, -91],
          [95, -95],
        ],
        head: 6 * k.swing(t, 2),
      }) +
      k.speech(106, 75, 149, 82, speechDots(k, t, 0, 0, 1.1, 'plum'), { to: [135, 166] }) +
      k.speech(370, 56, 143, 78, heart(k, 0, 0, 26), { to: [340, 135] })
  ),
};
