import { friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  bolt,
  book,
  cup,
  envelope,
  heart,
  magnifier,
  medal,
  sparkles,
  star,
  waves,
} from './props.mjs';
import {
  balloon,
  bowl,
  cake,
  donut,
  light,
  noteCard,
  speechDots,
  theatre,
  tinyHouse,
  trophy,
  umbrella,
} from './objects.mjs';
import { pair } from './behaviour.mjs';
import { item } from './atlas.mjs';

export function warning(k, x, y, h = 118) {
  return place(
    k,
    x,
    y,
    h / 118,
    k.path('M-9-53Q0-71 9-53L68 49Q77 63 58 63H-58Q-77 63-68 49Z', 'red') +
      k.path('M0-38L49 47H-49Z', 'cream') +
      k.exclaim(0, 14, 24, 'navy')
  );
}
export function washing(k, t, x, y, h = 173) {
  return place(
    k,
    x,
    y,
    h / 174,
    panel(k, 1, 1, 144, 177, 'steel', 16) +
      panel(k, -3, -5, 139, 171, 'paper', 13) +
      panel(k, -29, -62, 61, 23, 'teal', 5) +
      k.oval(38, -62, 13, 13, 'navy') +
      k.oval(0, 15, 57, 57, 'navy') +
      k.oval(0, 15, 46, 46, 'sky') +
      k.at(
        0,
        15,
        k.path('M-43-5Q-11 30 43-6Q38 41 3 42Q-35 42-43-5Z', 'blue') +
          k.oval(5, -16, 11, 11, 'paper') +
          k.oval(-12, -27, 6, 6, 'paper'),
        { angle: 360 * t }
      )
  );
}
function boot(k, x, y, w, tone) {
  return place(
    k,
    x,
    y,
    w / 116,
    k.path('M-51-53H9V-7Q67-12 59 32H-55Z', tone) +
      panel(k, 1, 28, 119, 15, 'paper', 5) +
      k.line('M8-7l-6 15M23-6l-4 14', 'cream', 7)
  );
}
function phone(k, x, y, w, tone) {
  return place(
    k,
    x,
    y,
    w / 80,
    panel(k, 0, 0, 80, 140, 'navy', 13) +
      panel(k, 0, -1, 69, 125, tone, 8) +
      panel(k, 0, -53, 28, 6, 'navy', 3) +
      k.line('M-23 13L11-39', '#fffefa', 8, 0.51) +
      k.oval(0, 53, 6, 6, 'paper')
  );
}
export function mic(k, x, y, w = 90, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 80,
    panel(k, 0, 24, 28, 95, 'navy', 9) +
      k.oval(0, -26, 34, 37, 'steel') +
      k.line('M-31-26H31M-17-48V-13M0-55V-12M17-48V-13', '#78819c', 5) +
      k.oval(1, 35, 6, 8, 'coral'),
    angle
  );
}

export const pictures = {
  wyjaśnić: scene('butter', (k, t) => {
    const point = k.swing(t, 2);
    return (
      panel(k, 323, 142, 250, 231, 'wood', 15) +
      panel(k, 323, 142, 233, 212, 'pine', 10) +
      washing(k, t, 317, 143, 156) +
      friend(k, t, 'bear', 110, 321, 224, {
        accessory: 'glasses',
        look: [1, 0],
        mood: 'talk',
        paws: [
          [-61, -68],
          [105, -88],
        ],
      }) +
      k.at(182, 251, k.line('M0 0L107-81', 'gold', 8) + k.oval(107, -81, 8, 8, 'coral'), {
        angle: 14 * point,
      })
    );
  }),
  opowiadać: scene(
    'dusk',
    (k, t) =>
      friend(k, t, 'cat', 99, 328, 211, {
        accessory: 'moustache',
        mood: 'talk',
        look: [1, -1],
        paws: [
          [-94, -94 + 19 * k.swing(t, 3)],
          [115, -128 - 16 * k.swing(t, 3)],
        ],
      }) +
      k.speech(
        324,
        111,
        272,
        178,
        tinyHouse(k, -25, 2, 119, 'blue', 'gold') +
          k.path('M-114 29Q-47 6 24 33Q66 9 111 42Q37 81-85 67Z', 'sky') +
          k.at(
            61,
            1,
            k.oval(0, 28, 28, 26, 'steel') +
              k.oval(0, -12, 22, 22, 'steel') +
              k.oval(-7, -16, 3, 4, 'navy') +
              k.oval(7, -16, 3, 4, 'navy') +
              k.line('M-1-8l-17 3', 'orange', 6)
          ) +
          repeat(9, (i) => {
            const f = (t + i / 9) % 1;
            return k.oval(i * 22 - 94, f * 100 - 56, 4, 4, 'sky', k.hold(f, 0, 0.1, 0.88, 1));
          }),
        { to: [201, 213] }
      )
  ),
  opisać: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'pup', 115, 317, 224, {
        mood: 'talk',
        look: [1, 0],
        paws: [
          [-61, -70],
          [112, -111],
        ],
      }) +
      k.speech(
        321,
        106,
        237,
        157,
        umbrella(k, -26, 2, 129, 'coral', -11) +
          k.oval(67, -25, 19, 19, 'coral') +
          k.oval(67, 19, 19, 19, 'gold'),
        { to: [184, 176] }
      ) +
      umbrella(k, 340, 270, 131, 'coral', 49 + 4 * k.swing(t))
  ),
  przeprosić: scene('peach', (k, t) => {
    const bow = k.hold(t, 0.12, 0.38, 0.63, 0.98);
    return (
      pair(
        k,
        t,
        'fox',
        'mouse',
        {
          height: 199,
          x: 143,
          mood: 'sorry',
          lean: 14 * bow,
          paws: [
            [-14, -83],
            [16, -82],
          ],
        },
        { height: 199, x: 328, mood: bow > 0.54 ? 'smile' : 'angry' }
      ) +
      k.speech(228, 70, 133, 91, heart(k, 0, 0, 29), { to: [198, 149] }) +
      boot(k, 291, 299, 81, 'blue') +
      boot(k, 214 - 36 * bow, 299, 77, 'coral')
    );
  }),
  zaproponować: scene(
    'sky',
    (k, t) =>
      pair(
        k,
        t,
        'bunny',
        'pup',
        {
          mood: 'talk',
          height: 183,
          paws: [
            [-62, -70],
            [109, -113],
          ],
        },
        { height: 211, mood: 'wonder' }
      ) +
      k.speech(
        226,
        91,
        204,
        120,
        cup(k, -26, 13, 80, 'teal') +
          k.steam(-30, -18, t, { size: 26 }) +
          k.question(55, 0, 32, 'coral'),
        { to: [154, 181] }
      ) +
      k.table(237, 322, 135, 81) +
      cup(k, 216, 218, 58, 'teal') +
      cup(k, 273, 218, 54, 'coral')
  ),
  ustalić: scene('butter', (k, t) => {
    const agree = k.hold(t, 0.14, 0.39, 0.74, 0.94);
    return (
      k.calendar(240, 110, 184, { tone: 'blue', day: '8' }) +
      pair(
        k,
        t,
        'cat',
        'bear',
        {
          height: 153,
          x: 84,
          mood: 'talk',
          paws: [
            [-59, -77],
            [99, -167],
          ],
        },
        {
          height: 154,
          x: 394,
          head: 6 * agree,
          paws: [
            [-112, -161],
            [68, -77],
          ],
        }
      ) +
      k.oval(241, 246, 52, 52, 'leaf', agree) +
      k.check(240, 245, 34, 'paper', agree)
    );
  }),
  ostrzec: scene('rose', (k, t) => {
    const panic = k.hold(t, 0.14, 0.33, 0.77, 0.93);
    return (
      friend(k, t, 'mouse', 141, 315, 241, {
        mood: 'gasp',
        look: [1, 1],
        paws: [
          [-72, -91],
          [102, -111 - 55 * panic],
        ],
      }) +
      k.speech(304, 85, 155, 134, warning(k, 0, 0, 86), { to: [206, 169] }) +
      friend(k, t, 'pup', 386, 326, 155, { mood: 'angry', look: [-1, 0], head: -7 * panic }) +
      waves(k, t, 329, 246, 0.72, 180, 'red')
    );
  }),
  przekonać: scene(
    'mint',
    (k, t) => {
      const choose = k.hold(t, 0.19, 0.51, 0.76, 0.98);
      return (
        pair(
          k,
          t,
          'bear',
          'pup',
          {
            mood: 'talk',
            paws: [
              [-55, -70],
              [109, -94],
            ],
          },
          {
            mood: choose > 0.52 ? 'joy' : 'think',
            paws: [
              [-112, -94],
              [66, -81],
            ],
          }
        ) +
        cake(k, 211 + 47 * choose, 243, 133, 0) +
        k.speech(
          331,
          69,
          132,
          88,
          choose > 0.54 ? k.check(0, 0, 32, 'leaf') : k.question(0, 0, 28, 'plum'),
          { to: [344, 137] }
        )
      );
    },
    0.62
  ),
  namówić: scene(
    'dusk',
    (k, t) => {
      const sing = k.hold(t, 0.2, 0.48, 0.67, 0.98);
      return (
        theatre(k, t) +
        pair(
          k,
          t,
          'fox',
          'bear',
          {
            x: 135,
            height: 197,
            mood: 'talk',
            paws: [
              [-70, -87],
              [137, -113],
            ],
          },
          {
            x: 332,
            height: 228,
            mood: sing > 0.6 ? 'talk' : 'shy',
            paws: [
              [-89, -96 - 41 * sing],
              [79, -78],
            ],
          }
        ) +
        mic(k, 222 + 33 * sing, 220 - 13 * sing, 57, 15 * sing) +
        k.note(244, 74, 31 * sing, 'gold', true) +
        k.note(178, 93, 15 * sing, 'paper')
      );
    },
    0.54
  ),
  zachęcić: scene(
    'peach',
    (k, t) => {
      const near = k.hold(t, 0.12, 0.54, 0.76, 0.99);
      return (
        panel(k, 347, 194, 210, 212, 'wood', 11) +
        panel(k, 347, 170, 184, 147, 'sky', 8) +
        panel(k, 346, 180, 158, 99, '#633a4a', 6) +
        repeat(6, (i) =>
          k.at(
            257 + 35 * i,
            94,
            panel(k, 0, -13, 36, 68, i % 2 ? 'coral' : 'cream', 4) +
              k.oval(0, 18, 18, 17, i % 2 ? 'red' : 'paper')
          )
        ) +
        donut(k, 311, 197, 72, -8) +
        donut(k, 386, 195, 66, 13) +
        panel(k, 345, 236, 205, 20, 'cream', 6) +
        friend(k, t, 'cat', 84 + 89 * near, 317, 187, {
          mood: 'joy',
          foot: 18 * k.swing(t, 4),
          look: [1, 0],
          head: 5 * near,
        }) +
        repeat(3, (i) =>
          k.at(278 - 22 * near, 162 + 16 * i, k.line('M-34 2Q-8-12 5 0T46-3', '#fffdf4', 6), {
            angle: 5 * k.swing(t, 2, i / 3),
          })
        ) +
        heart(k, 193, 83, 29 * near)
      );
    },
    0.5
  ),
  zaprzeczyć: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'cat', 153, 337, 281, {
        mood: 'mean',
        look: [1, 0],
        head: 10 * k.swing(t, 3),
        extra: k.oval(18, 30, 7, 5, 'wood') + k.oval(39, 44, 5, 4, 'wood'),
      }) +
      k.speech(
        347,
        114,
        200,
        158,
        donut(k, 0, 0, 94) + k.cross(0, 0, 61, 'red', k.hold(t, 0.12, 0.4, 0.72, 0.97)),
        { to: [228, 180] }
      ) +
      k.oval(337, 285, 94, 23, 'paper') +
      repeat(5, (i) => k.oval(283 + i * 25, 281 + 7 * Math.sin(i), 6, 4, 'wood'))
  ),
  kłótnia: scene('rose', (k, t) => {
    const tug = 14 * k.swing(t, 4);
    return (
      pair(
        k,
        t,
        'cat',
        'fox',
        {
          height: 223,
          mood: 'angry',
          lean: 6,
          paws: [
            [-63, -72],
            [100 + tug, -119],
          ],
        },
        {
          height: 224,
          mood: 'angry',
          lean: -6,
          paws: [
            [-104 + tug, -116],
            [66, -81],
          ],
        }
      ) +
      k.at(
        241 + tug,
        229,
        panel(k, 0, 0, 119, 43, 'navy', 9) +
          k.oval(-41, -3, 9, 9, 'red') +
          repeat(4, (i) => panel(k, -12 + i * 16, -1, 9, 19, 'steel', 3)),
        { angle: tug * 0.52 }
      ) +
      bolt(k, 235, 104, 121, 13, 'red')
    );
  }),
  rozmówca: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'pup', 93, 321, 189, {
        mood: 'talk',
        look: [1, 0],
        paws: [
          [-65, -78],
          [122, -185],
        ],
      }) +
      k.phone(186, 197, 122, { angle: -9, screen: speechDots(k, t, 0, 0, 0.44) }) +
      k.phone(335, 173, 273, {
        angle: 6,
        screen:
          place(k, 0, -18, 0.59, portrait(k, t, 'cat', { mood: 'talk' })) +
          speechDots(k, t, 0, 65, 0.77),
      }) +
      k.arrow(238, 69, 279, 116, { tone: 'coral', width: 10, bend: 0 })
  ),
  milczeć: scene(
    'sky',
    (k, t) =>
      friend(k, t, 'mouse', 173, 334, 289, {
        mood: 'think',
        look: [1, -1],
        extra: k.oval(0, 44, 9, 10, '#64282a'),
        paws: [
          [-63, -75],
          [5, -148 + 7 * k.swing(t, 2)],
        ],
      }) +
      k.speech(
        370,
        88,
        157,
        115,
        speechDots(k, t, 0, 0, 1.04) + k.line('M-45 32L45-30', 'red', 11),
        { to: [255, 168] }
      )
  ),
  wspomnieć: scene('butter', (k, t) => {
    const aside = k.hold(t, 0.3, 0.43, 0.63, 0.76);
    return (
      friend(k, t, 'bear', 146, 324, 242, {
        mood: 'talk',
        look: [1, -1],
        head: 3 * k.swing(t, 4),
      }) +
      k.speech(
        324,
        93,
        260,
        116,
        speechDots(k, t, -57, 0, 0.78) +
          k.at(4, 4, cake(k, 0, 0, 69, 0.8), { scale: aside }) +
          speechDots(k, t, 67, 0, 0.76),
        { to: [214, 173] }
      ) +
      k.clock(359, 251, 54, { tone: 'teal', time: 4.7 + 0.3 * aside })
    );
  }),
  'odezwać się': scene('peach', (k, t) => {
    const post = k.hold(t, 0.15, 0.37, 0.71, 0.91);
    return (
      k.shadow(217, 306, 134) +
      k.phone(194, 178, 278, {
        angle: -5 + post * k.swing(t, 8) * 2,
        screen:
          place(k, 0, -26, 0.61, portrait(k, t, 'fox', { mood: 'smile' })) +
          speechDots(k, t, 0, 59, 0.84),
      }) +
      k.at(338, 236 - 92 * post, envelope(k, 0, 0, 143, 4), { opacity: post }) +
      k.oval(407, 93, 29, 29, 'red', post) +
      k.exclaim(407, 94, 16 * post, 'paper') +
      k.burst(340, 148, 88, k.span(t, 0.25, 0.58), { tone: 'teal', count: 6 })
    );
  }),
  przedstawić: scene('sky', (k, t) => {
    const gesture = k.swing(t, 2);
    return (
      friend(k, t, 'bear', 238, 274, 236, {
        mood: 'talk',
        head: 6 * gesture,
        look: [gesture, 0],
        paws: [
          [-118, -125 + 27 * gesture],
          [113, -125 - 27 * gesture],
        ],
      }) +
      pair(
        k,
        t,
        'pup',
        'cat',
        { height: 147, x: 82, y: 333 },
        { height: 151, x: 392, y: 333, accessory: 'bow' }
      ) +
      k.arrow(166, 65, 77, 145, { tone: 'teal', width: 9, bend: 19, grow: 0.72 + 0.27 * gesture }) +
      k.arrow(313, 65, 412, 144, { tone: 'teal', width: 9, bend: -19, grow: 0.73 - 0.26 * gesture })
    );
  }),
  pochwalić: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'bunny', 133, 321, 231, {
        mood: 'joy',
        look: [1, 0],
        paws: [
          [-65, -55],
          [111, -100],
        ],
      }) +
      k.speech(
        326,
        81,
        224,
        104,
        repeat(3, (i) => star(k, 56 * (i - 1), 0, 26 + 4 * k.swing(t, 2, i / 3))),
        { to: [225, 185] }
      ) +
      cake(k, 330, 253, 165, 0.83 + 0.14 * k.swing(t, 4))
  ),
  krytykować: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'cat', 147, 313, 232, {
        mood: 'angry',
        look: [1, 1],
        paws: [
          [-67, -76],
          [88, -72],
        ],
        head: 8 * k.swing(t, 3),
      }) +
      k.speech(
        319,
        91,
        253,
        123,
        repeat(4, (i) => star(k, 53 * (i - 1.5), 0, 24, i === 0 ? 'gold' : 'steel')),
        { to: [216, 187] }
      ) +
      bowl(k, 339, 274, 164, 'blue', 'leaf') +
      k.steam(336, 235, t)
  ),
  pogratulować: scene(
    'butter',
    (k, t) => {
      const clap = k.beat(t, 0.12, 0.29) + k.beat(t, 0.33, 0.5) + k.beat(t, 0.54, 0.71);
      const d = 43 - 26 * clap;
      return (
        k.shadow(331, 315, 131) +
        panel(k, 331, 287, 194, 61, 'teal', 8) +
        k.write('1', 331, 286, 38, 'paper') +
        friend(k, t, 'bear', 331, 253, 216, {
          mood: 'proud',
          look: [-1, 0],
          paws: [
            [-92, -90],
            [67, -96],
          ],
          hold: medal(k, 0, -85, 32),
        }) +
        friend(k, t, 'fox', 121, 314, 215, {
          mood: 'joy',
          look: [1, 0],
          head: 5 * k.swing(t, 2),
          paws: [
            [-d, -106],
            [d, -105],
          ],
        }) +
        trophy(k, 231, 173 - 8 * clap, 104) +
        sparkles(k, t, 256, 99, 61) +
        k.burst(121, 242, 51, k.span(t, 0.34, 0.62), { tone: 'coral', width: 7 })
      );
    },
    0.42
  ),
  życzyć: scene(
    'night',
    (k, t) =>
      friend(k, t, 'pup', 122, 326, 207, {
        mood: 'talk',
        paws: [
          [-71, -78],
          [96, -133 - 29 * k.swing(t)],
        ],
        look: [1, -1],
      }) +
      k.speech(
        319,
        126,
        262,
        181,
        k.moon(-25, 0, 51) +
          star(k, 50, -23, 27, 'gold', 7 * k.swing(t, 2)) +
          k.sparkle(48, 34, 12, 'sky'),
        { to: [190, 196], tone: 'plum' }
      ) +
      heart(k, 317, 285, 29 + 4 * k.swing(t, 2), 'coral')
  ),
  rada: scene(
    'sky',
    (k, t) =>
      friend(k, t, 'bear', 125, 318, 225, {
        accessory: 'glasses',
        mood: 'talk',
        look: [1, 0],
        paws: [
          [-65, -71],
          [104, -100],
        ],
      }) +
      k.speech(318, 93, 208, 153, light(k, 0, 2, 80, k.hold(t, 0.19, 0.39, 0.79, 0.92)), {
        to: [204, 171],
      }) +
      book(
        k,
        327,
        251,
        192,
        k.line('M-24-20H29M-24 0H26M-24 20H15', 'wood', 5),
        k.check(0, 0, 22, 'leaf')
      )
  ),
  doradzić: scene(
    'peach',
    (k, t) => {
      const choice = k.hold(t, 0.11, 0.49, 0.73, 0.94);
      return (
        friend(k, t, 'cat', 119, 318, 236, {
          mood: 'talk',
          accessory: 'glasses',
          look: [1, 0],
          paws: [
            [-69, -76],
            [123, -122],
          ],
        }) +
        phone(k, 271, 211, 91, 'plum') +
        phone(k, 389, 211, 91, 'teal') +
        k.check(389, 79, 34, 'leaf', choice) +
        k.cross(264, 82, 28, 'red', choice)
      );
    },
    0.57
  ),
  pocieszyć: scene(
    'mint',
    (k, t) => {
      const close = k.hold(t, 0.07, 0.4, 0.74, 0.96);
      return (
        friend(k, t, 'bear', 116 + 42 * close, 315, 225, {
          look: [1, 1],
          paws: [
            [-65, -76],
            [120, -107],
          ],
        }) +
        friend(k, t, 'bear', 324 - 27 * close, 319, 166, {
          accessory: 'bow',
          coat: 'plum',
          mood: close > 0.93 ? 'smile' : 'cry',
        }) +
        balloon(k, 390, 147 - 92 * close, 35, 'coral', 13) +
        heart(k, 236, 96, 26 * close)
      );
    },
    0.31
  ),
  szczegół: scene('lilac', (k, t) => {
    const shift = 15 * k.swing(t);
    return (
      noteCard(k, 180, 167, 228, 'paper', -6, heart(k, 24, 41, 11)) +
      magnifier(k, 245 + shift, 238, 79, -16) +
      k.sparkle(263 + shift, 199, 13 * k.beat(t, 0.39, 0.63))
    );
  }),
  dosłownie: scene(
    'sky',
    (k, t) => {
      const go = k.hold(t, 0.15, 0.61, 0.76, 1);
      return (
        panel(k, 244, 321, 530, 48, 'navy') +
        k.line('M52 321H133M194 321H275M328 321H409', 'paper', 6) +
        k.line('M102 91V300', '#4c5369', 11) +
        panel(k, 103, 64, 152, 73, 'navy', 13) +
        k.write('8:00', 103, 63, 38, '#feec98') +
        item(k, t, 'bus', 242 + 102 * go, 208, 235) +
        friend(k, t, 'fox', 111 + 27 * go, 297, 152, {
          mood: 'wow',
          foot: 23 * k.swing(t, 4),
          paws: [
            [-59, -88],
            [109, -163],
          ],
        }) +
        k.at(342, 65, panel(k, 0, 0, 151, 72, 'coral', 14) + k.write('8:01', 0, 0, 38, 'paper'), {
          opacity: go,
        }) +
        k.arrow(196, 66, 253, 66, { width: 9, tone: 'teal', grow: go })
      );
    },
    0.61
  ),
  'dać sobie spokój': scene('lilac', (k, t) => {
    const quit = k.hold(t, 0.15, 0.46, 0.71, 0.94);
    return (
      friend(k, t, 'fox', 121, 313, 220, {
        mood: 'bored',
        lean: -8 * quit,
        look: [-1, 0],
        paws: [
          [-65, -76],
          [92, -131 - 29 * quit],
        ],
      }) +
      panel(k, 370, 172, 137, 231, 'wood', 13) +
      k.line('M355 59V283', '#91422d', 7) +
      k.at(343, 62, panel(k, -33, 107, 79, 215, '#e7aa65', 9) + k.oval(-7, 126, 8, 8, 'navy'), {
        angle: 16,
      }) +
      noteCard(k, 231, 192 + 95 * quit, 98, 'paper', -9 + 91 * quit, k.cross(32, 52, 19, 'red'))
    );
  }),
};
