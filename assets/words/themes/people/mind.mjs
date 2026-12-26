import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, cup, magnifier, sparkles, star } from './props.mjs';
import {
  bowl,
  cake,
  donut,
  frame,
  key,
  light,
  speechDots,
  tinyHouse,
  umbrella,
} from './objects.mjs';
import { pair } from './behaviour.mjs';
import { washing } from './talk.mjs';
import { storm } from './feelings.mjs';
import { props } from '../city/props.mjs';
import { item } from './atlas.mjs';
import { detergent } from '../everyday/chores.mjs';
import { bed } from '../everyday/furniture.mjs';

export function rocket(k, x, y, h, angle = 0, flame = 1) {
  return place(
    k,
    x,
    y,
    h / 210,
    k.at(0, 66, k.path('M-29 1L0 71L29 1Z', 'orange') + k.path('M-16 0L1 46L16 0Z', 'gold'), {
      sy: flame,
    }) +
      k.path('M-25 8Q-84 6-74 78L-26 49ZM25 8Q84 6 74 78L26 49Z', 'red') +
      k.path('M-36 66Q-61-56 0-115Q61-56 36 66Z', 'paper') +
      k.path('M-36-53Q-27-91 0-115Q27-91 36-53Z', 'coral') +
      k.oval(0, -9, 30, 30, 'navy') +
      k.oval(0, -9, 23, 23, 'sky') +
      k.line('M-14-12L-7-21', '#fffefa', 6) +
      panel(k, 0, 66, 79, 21, 'navy', 6),
    angle
  );
}
function tie(k, x, y, tone, angle) {
  return k.at(
    x,
    y,
    k.path('M-14-42H14L21 33L0 53L-21 33Z', tone) +
      k.line('M-13 21L15 0M-12 1L13-16', '#fff6cf', 6) +
      k.path('M-25-53H25L11-27H-11Z', tone),
    { angle }
  );
}
function foot(k, x, y, angle) {
  return k.at(
    x,
    y,
    k.oval(0, -16, 24, 32, 'wood') +
      k.oval(0, 26, 20, 13, 'wood') +
      k.line('M-18-29l31 14M-17-11L15 2', '#9c5638', 6),
    { angle }
  );
}

export const pictures = {
  opinia: scene(
    'mint',
    (k, t) =>
      tinyHouse(k, 241, 221, 216, 'teal') +
      k.speech(
        133,
        81,
        197,
        97,
        repeat(3, (i) => star(k, 56 * (i - 1), 0, 26 + 4 * k.swing(t, 2, i / 3))),
        { to: [200, 154] }
      ) +
      k.speech(361, 99, 149, 91, star(k, -32, 0, 25) + star(k, 27, 0, 25, 'steel'), {
        to: [307, 168],
      })
  ),
  uważać: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'pup', 142, 321, 242, {
        mood: 'think',
        head: 6 * k.swing(t),
        look: [1, -1],
        paws: [
          [-61, -68],
          [47, -149],
        ],
      }) +
      k.thought(
        328,
        112,
        231,
        173,
        k.clock(0, 3, 61, { time: 6.25 }) + k.question(57, -38, 22, 'plum'),
        { to: [213, 177] }
      )
  ),
  twierdzić: scene('lilac', (k, t) => {
    const earlier = k.hold(t, 0.07, 0.53, 0.76, 0.98);
    return (
      friend(k, t, 'fox', 121, 308, 216, {
        mood: 'talk',
        look: [1, 0],
        paws: [
          [-61, -72],
          [111, -118],
        ],
      }) +
      k.speech(
        307,
        93,
        248,
        144,
        k.clock(22, 0, 52, { time: 9 - 2 * earlier }) +
          k.arrow(-15, 3, -78, 0, { tone: 'coral', width: 8 }),
        { to: [199, 189] }
      ) +
      k.at(
        325,
        253,
        panel(k, 0, 0, 145, 86, 'paper', 20) +
          panel(k, 0, -38, 147, 32, 'plum') +
          star(k, 0, 11, 25)
      )
    );
  }),
  'wydawać się': scene('night', (k, t) => {
    const shadow = k.hold(t, 0.05, 0.4, 0.68, 0.94);
    return (
      k.moon(93, 68, 31) +
      k.path('M60 252L290 103L396 230L62 308Z', '#ffde93', 0.71) +
      k.at(
        332,
        145,
        k.path('M-73 77Q-98 17-64-35L-69-104L-10-53L47-88L51-15Q105 18 67 86Z', '#17152f') +
          both((s) => k.oval(s * 28, 0, 10, 19, 'gold')),
        { scale: 0.62 + 0.38 * shadow }
      ) +
      friend(k, t, 'cat', 141, 326, 136, { mood: 'smile', head: -8 * shadow, look: [1, -1] })
    );
  }),
  'zgadzać się': scene('sky', (k, t) => {
    const agree = k.hold(t, 0.17, 0.47, 0.76, 0.98);
    return (
      pair(
        k,
        t,
        'cat',
        'bear',
        { height: 187, mood: 'smile', head: 6 * k.swing(t, 2) },
        { height: 192, mood: 'smile', head: 5 * k.swing(t, 2) }
      ) +
      k.speech(128, 74, 158, 104, k.check(0, 0, 39, 'leaf'), { to: [132, 163] }) +
      k.speech(352, 74, 158, 104, k.check(0, 0, 37, 'leaf', agree), { to: [360, 160] }) +
      bowl(k, 237, 281, 126, 'coral') +
      k.steam(239, 249, t)
    );
  }),
  pomysł: scene('lilac', (k, t) => {
    const glow = k.hold(t, 0.08, 0.31, 0.78, 0.96);
    return (
      friend(k, t, 'mouse', 240, 366, 213, {
        mood: glow > 0.6 ? 'joy' : 'think',
        paws: [
          [-63, -70],
          [83, -85 - 65 * glow],
        ],
      }) + light(k, 239, 105, 101, glow)
    );
  }),
  'zastanowić się': scene(
    'mint',
    (k, t) => {
      const which = k.swing(t);
      return (
        friend(k, t, 'fox', 236, 343, 234, {
          mood: 'think',
          head: 9 * which,
          look: [which, -1],
          paws: [
            [-61, -80],
            [36, -153],
          ],
        }) +
        k.thought(101, 90, 134, 148, tie(k, 0, 0, 'blue', -9), { to: [157, 177] }) +
        k.thought(373, 90, 138, 148, tie(k, 0, 0, 'coral', 9), { to: [310, 178] }) +
        k.question(239, 65, 29, 'plum')
      );
    },
    0.29
  ),
  porównać: scene('peach', (k, t) => {
    const tilt = 6 * k.swing(t, 2);
    return (
      place(k, 240, 217, 1.3, props.scales(k, t)) +
      both((s) =>
        k.at(
          240 + 69 * s,
          177 + s * tilt,
          panel(k, 0, 0, 96, 156, 'navy', 14) +
            panel(k, 0, 0, 82, 141, s < 0 ? 'sky' : 'teal') +
            k.oval(0, 52, 6, 6, 'paper') +
            k.write(s < 0 ? '5' : '7', 0, -2, 49, 'paper'),
          { scale: 0.71, angle: 4 * s }
        )
      )
    );
  }),
  ocenić: scene(
    'butter',
    (k, t) => {
      const score = k.hold(t, 0.13, 0.48, 0.75, 0.96);
      return (
        cake(k, 228, 226, 245, 0) +
        repeat(5, (i) => star(k, 84 + 79 * i, 80, 31, i < 4 * score ? 'orange' : 'steel')) +
        k.sparkle(373, 202, 18 * score)
      );
    },
    0.54
  ),
  'domyślić się': scene(
    'rose',
    (k, t) => {
      const knows = k.hold(t, 0.12, 0.42, 0.76, 0.98);
      return (
        k.door(362, 312, 268, { tone: 'teal', open: 0.14 * knows }) +
        friend(k, t, 'pup', 113, 326, 204, { mood: knows > 0.5 ? 'wow' : 'think', look: [1, 0] }) +
        k.thought(199, 88, 179, 128, item(k, t, 'paint', 0, 0, 94), { to: [120, 157] }) +
        repeat(4, (i) =>
          k.oval(370 - i * 44, 326 - 8 * (i % 2), 17 * knows, 8 * knows, '#b74564')
        ) +
        k.exclaim(43, 101, 25 * knows, 'red')
      );
    },
    0.56
  ),
  zgadnąć: scene('sky', (k, t) => {
    const flip = k.hold(t, 0.13, 0.42, 0.67, 0.96);
    return (
      k.shadow(226, 294, 180) +
      repeat(3, (i) =>
        k.at(
          102 + i * 139,
          174,
          panel(k, 0, 4, 125, 179, 'navy', 14) +
            panel(k, 0, 0, 124, 176, i === 1 && flip > 0.5 ? 'paper' : 'teal', 14) +
            (i === 1 && flip > 0.5
              ? place(k, 0, 4, 0.57, portrait(k, t, 'bear', { accessory: 'glasses' }))
              : k.question(0, 0, 41, 'paper')),
          { sx: i === 1 ? Math.max(0.02, Math.abs(1 - 2 * flip)) : 1, angle: (i - 1) * 8 }
        )
      ) +
      k.check(242, 48, 29, 'leaf', flip)
    );
  }),
  zagadka: scene(
    'mint',
    (k, t) =>
      k.shadow(231, 300, 179) +
      repeat(3, (i) =>
        k.at(
          103 + i * 137,
          256,
          panel(k, 0, 0, 98 + 13 * i, 92, ['blue', 'orange', 'teal'][i], 19) +
            k.oval(0, -44, 50 + 7 * i, 15, 'paper') +
            k.oval(0, -44, 41 + 6 * i, 10, 'navy')
        )
      ) +
      k.at(
        230 + 39 * k.swing(t),
        98,
        k.oval(0, 0, 68, 22, 'teal') + panel(k, 0, -22, 35, 27, 'navy', 8),
        { angle: 5 * k.swing(t, 2) }
      ) +
      k.question(355, 99, 40, 'plum')
  ),
  'przypomnieć sobie': scene('sky', (k, t) => {
    const rain = k.hold(t, 0.14, 0.39, 0.73, 0.98);
    return (
      k.at(0, 0, k.rain(t, { count: 32 }), { opacity: rain }) +
      friend(k, t, 'bunny', 126, 328, 218, {
        mood: rain > 0.5 ? 'gasp' : 'smile',
        look: [1, -1],
        paws: [
          [-73, -113],
          [68, -118],
        ],
      }) +
      k.thought(
        330,
        135,
        237,
        169,
        k.line('M-88-39H89', 'navy', 4) +
          k.path('M-62-38H-8L-1 35H-70Z', 'teal') +
          k.path('M18-38H76V44H54L46 5L39 44H17Z', 'blue') +
          repeat(4, (i) => panel(k, [-57, -15, 25, 72][i], -38, 10, 22, 'wood', 4)),
        { to: [204, 181] }
      ) +
      k.exclaim(342, 273, 33 * rain)
    );
  }),
  wątpić: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'cat', 144, 326, 239, {
        mood: 'wonder',
        look: [1, -1],
        head: 9 * k.swing(t, 2),
        paws: [
          [-66, -76],
          [41, -143],
        ],
      }) +
      k.phone(348, 168, 248, {
        angle: 8,
        screen: repeat(3, (i) =>
          k.at(
            0,
            -64 + 58 * i,
            panel(k, 0, 0, 95, 39, 'teal') + speechDots(k, t, 0, 0, 0.73, 'paper')
          )
        ),
      }) +
      k.question(244, 68, 31, 'plum')
  ),
  uwierzyć: scene('butter', (k, t) => {
    const proof = k.hold(t, 0.09, 0.43, 0.76, 0.96);
    return (
      pair(
        k,
        t,
        'bear',
        'mouse',
        {
          mood: 'talk',
          paws: [
            [-65, -71],
            [109, -100],
          ],
        },
        { mood: proof > 0.6 ? 'wow' : 'think', head: 7 * proof }
      ) +
      frame(k, 239, 221, 142, place(k, 0, 0, 0.51, portrait(k, t, 'cat', { mood: 'smile' })), 8) +
      k.speech(
        333,
        66,
        130,
        99,
        proof > 0.48 ? k.exclaim(0, 0, 28, 'coral') : k.question(0, 0, 26, 'plum'),
        { to: [327, 144] }
      )
    );
  }),
  'wyobrazić sobie': scene(
    'sky',
    (k, t) =>
      friend(k, t, 'mouse', 122, 321, 203, { mood: 'calm', head: -9 }) +
      k.thought(
        319,
        125,
        250,
        184,
        k.path('M-47 57Q-127 19-89-26Q-18-1-47 57M47 57Q128 19 90-26Q18-1 47 57Z', 'sky') +
          friend(k, t, 'mouse', 0, 64, 124, {
            mood: 'joy',
            shadow: 0,
            lift: 12 * k.beat(t, 0.13, 0.58),
            paws: [
              [-118, -118],
              [113, -122],
            ],
          }),
        { to: [184, 172] }
      )
  ),
  wyobraźnia: scene('lilac', (k, t) => {
    const fly = k.hold(t, 0.08, 0.49, 0.73, 0.95);
    return (
      panel(k, 123, 238, 156, 111, 'wood', 6) +
      k.path('M45 184L23 146H101L121 183L143 147H222L202 184Z', 'cream') +
      k.arrow(143, 123, 247, 83, { bend: 39, width: 10, tone: 'plum', grow: fly }) +
      rocket(k, 322 + 17 * fly, 181 - 18 * fly, 201, 23, 0.85 + 0.16 * k.swing(t, 5)) +
      sparkles(k, t, 333, 151, 108)
    );
  }),
  pojęcie: scene('mint', (k, t) => {
    const dots = 0.5 + 0.5 * k.swing(t, 2);
    return (
      friend(k, t, 'pup', 241, 342, 216, {
        mood: 'wonder',
        look: [0, -1],
        paws: [
          [-103, -109],
          [100, -102],
        ],
      }) +
      k.thought(242, 70, 201, 116, k.question(0, 0, 29, 'navy'), { to: [251, 127] }) +
      donut(k, 74, 209, 94, 15 * dots) +
      k.oval(371, 281, 69, 21, 'paper') +
      repeat(4, (i) => k.oval(342 + 18 * i, 277 + 7 * Math.sin(i), 5, 4, 'wood'))
    );
  }),
  powód: scene(
    'peach',
    (k, t) => {
      const late = k.hold(t, 0.12, 0.47, 0.74, 0.97);
      return (
        k.sun(77, 61, 24, t) +
        bed(k, 308, 313, 0.7, 1, 'plum') +
        place(k, 302, 161, 0.61, portrait(k, t, 'cat', { mood: 'sleep' }), -8 + 4 * k.swing(t)) +
        k.zzz(375, 133, t, { tone: 'plum', size: 19 }) +
        k.clock(124, 182, 77, { time: 7, tone: 'blue', angle: 3 * k.swing(t, 2) }) +
        k.line('M100 117L121 147L98 175L137 207L120 244', 'navy', 6) +
        k.arrow(169, 110, 239, 124, { tone: 'coral', width: 10, bend: 17, grow: late }) +
        k.question(208, 66, 23, 'red')
      );
    },
    0.5
  ),
  skutek: scene(
    'sky',
    (k, t) => {
      const spill = k.hold(t, 0.07, 0.29, 0.52, 0.8);
      const foam = k.hold(t, 0.21, 0.59, 0.78, 0.99);
      return (
        washing(k, t, 185, 173, 241) +
        k.at(366, 112, detergent(k, 0, 0, 0.56), { angle: -53 - 43 * spill }) +
        k.line('M283 121Q245 125 233 163', 'teal', 8, spill) +
        repeat(14, (i) => {
          const f = k.beat(k.after(t, i / 14), 0, 1);
          const x = 192 + foam * ((i % 2 ? 1 : -1) * i * 10 + 11 * k.swing(t, 2, i / 7));
          const y = 204 + foam * (50 + 4 * i) - 37 * f;
          const r = (17 + 7 * (i % 3)) * foam;
          return (
            k.oval(x, y, r, r, '#c7f5ff', 0.93) +
            k.oval(x - r * 0.3, y - r * 0.39, r * 0.26, r * 0.23, '#ffffff')
          );
        }) +
        repeat(8, (i) => k.oval(95 + i * 32, 301 + 5 * Math.sin(i), 33 * foam, 23 * foam, 'paper'))
      );
    },
    0.57
  ),
  dowód: scene('butter', (k, t) => {
    const x = 313 + 17 * k.swing(t);
    return (
      panel(k, 226, 191, 364, 214, 'teal', 27) +
      k.line(k.pill(225, 190, 326, 181, 16), '#a6ebe8', 6) +
      foot(k, 104, 229, 29) +
      foot(k, 198, 149, 39) +
      foot(k, 299, 217, 31) +
      magnifier(k, x, 205, 74, -12)
    );
  }),
  racja: scene('mint', (k, t) => {
    const nod = k.hold(t, 0.17, 0.46, 0.75, 0.96);
    return (
      pair(
        k,
        t,
        'pup',
        'cat',
        {
          mood: 'proud',
          look: [1, 0],
          paws: [
            [-62, -67],
            [106, -112],
          ],
        },
        { mood: 'calm', head: 11 * k.swing(t, 2), lean: -7 * nod }
      ) +
      k.speech(147, 73, 137, 102, storm(k, 0, 0, 91) + bolt(k, 23, 23, 32), { to: [138, 143] }) +
      k.speech(347, 73, 151, 107, k.check(0, 0, 33, 'leaf', nod), { to: [342, 149] }) +
      umbrella(k, 234, 217, 118, 'coral', -11)
    );
  }),
  'pomylić się': scene('peach', (k, t) => {
    const wrong = k.hold(t, 0.15, 0.45, 0.67, 0.93);
    return (
      both((s) =>
        k.at(
          239 + s * 116,
          173,
          panel(k, 0, 0, 181, 260, 'wood', 9) +
            panel(k, 0, 4, 157, 251, s < 0 ? 'coral' : 'teal', 8) +
            k.write(s < 0 ? '2' : '3', 0, -71, 45, 'paper') +
            k.oval(48, 18, 16, 16, 'navy') +
            k.oval(45, 15, 12, 12, 'gold')
        )
      ) +
      key(k, 164, 217, 105, 19 * wrong) +
      k.cross(95, 198, 41, 'wine', wrong) +
      k.check(341, 199, 39, 'paper', wrong)
    );
  }),
  'spodziewać się': scene(
    'sky',
    (k, t) =>
      friend(k, t, 'bunny', 126, 316, 230, {
        mood: 'wonder',
        look: [1, -1],
        head: -4 * k.swing(t),
      }) +
      k.thought(323, 104, 209, 154, place(k, 0, 0, 0.84, props.parcel(k, t)), { to: [219, 164] }) +
      k.clock(353, 256, 57, { time: 6.05, tone: 'coral' })
  ),
  przewidzieć: scene('mint', (k, t) => {
    const stormy = k.hold(t, 0.11, 0.43, 0.72, 0.98);
    return (
      k.sun(88, 76, 34, t) +
      friend(k, t, 'cat', 130, 319, 197, {
        mood: 'smile',
        look: [1, 0],
        paws: [
          [-67, -76],
          [162, -93],
        ],
      }) +
      umbrella(k, 271, 230, 156, 'coral', 8) +
      k.thought(
        340,
        101,
        215,
        164,
        storm(k, 0, -9, 130) +
          repeat(5, (i) => k.line(k.d`M${-49 + 23 * i} 24l-5 ${14 + 13 * stormy}`, 'blue', 7)),
        { to: [192, 162] }
      )
    );
  }),
  oczywisty: scene(
    'butter',
    (k, t) => {
      const fit = k.hold(t, 0.17, 0.6, 0.8, 0.95);
      return (
        k.shadow(236, 294, 179) +
        k.solid(k.pill(241, 215, 388, 162, 28), 'teal', 11) +
        k.oval(122, 215, 46, 46, '#246562') +
        k.oval(122, 210, 41, 41, 'coral') +
        panel(k, 357, 214, 85, 87, '#246562', 9) +
        panel(k, 357, 210, 75, 78, 'blue', 9) +
        star(k, 238, 214, 59, '#244861') +
        k.at(238, 76 + 136 * fit, star(k, 0, 0, 54, 'gold'), { angle: 12 * (1 - fit) }) +
        k.hand(249, 55 + 126 * fit, 78, { pose: 'grab', angle: 155, whose: 'rudek' }) +
        k.sparkle(357, 92, 18 * k.beat(t, 0.42, 0.83))
      );
    },
    0.38
  ),
  wpływ: scene('peach', (k, t) => {
    const effect = k.hold(t, 0.14, 0.49, 0.7, 0.98);
    return (
      cup(k, 123, 219, 140, 'teal') +
      k.steam(123, 166, t, { size: 67 }) +
      k.arrow(177, 96, 272, 81, { tone: 'coral', bend: 46, width: 12, grow: effect }) +
      friend(k, t, 'bear', 356, 313, 227, {
        mood: effect > 0.54 ? 'joy' : 'sleep',
        lift: 33 * effect,
        paws: [
          [-88, -82 - 76 * effect],
          [89, -77 - 71 * effect],
        ],
      })
    );
  }),
  'wszystko mi jedno': scene(
    'mint',
    (k, t) => {
      const shrug = 14 * k.beat(t, 0.15, 0.52);
      return (
        friend(k, t, 'mouse', 241, 322, 214, {
          mood: 'bored',
          paws: [
            [-116, -114 - shrug],
            [116, -114 - shrug],
          ],
          head: 3 * k.swing(t),
        }) +
        k.at(105, 90, place(k, 0, 0, 0.73, props.car(k, t))) +
        k.at(364, 90, place(k, 0, 0, 0.75, props.bus(k, t))) +
        k.line('M215 79h42M215 99h42', 'teal', 10)
      );
    },
    0.34
  ),
};
