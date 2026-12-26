import { box, coin, relief, repeat, scene } from '../everyday/stage.mjs';
import { soup, toast, pot, salt, bun } from '../everyday/kitchen.mjs';
import {
  backpack,
  bed,
  cabin,
  fox,
  marker,
  meadow,
  paws,
  pennant,
  stone,
  tree,
  van,
  wheelBag,
} from './trail.mjs';

/** The walker arrives and stops. A short dissolve brings him back to the start, never walking backwards. */
function walk(k, t, from, to, y, size, options = {}) {
  const u = k.ramp(t, 0.09, 0.72);
  const x = k.lerp(from, to, u);
  const step = k.swing(u, 3) * k.hold(t, 0.08, 0.16, 0.63, 0.78);
  const lift = 7 * Math.abs(step);
  return k.at(
    x,
    y,
    k.shadow(0, 0, size * 75) +
      fox(k, t, 0, -lift, size, { step, lean: 3 * step, flip: to < from, ...options }),
    { opacity: k.hold(t, 0, 0.08, 0.92, 1) }
  );
}

function arrival(toward) {
  return scene(
    toward ? 'sky' : 'peach',
    (k, t) => {
      const start = toward ? 60 : 242,
        end = toward ? 242 : 80;
      const dx = 14 * k.swing(t, 2);
      return (
        meadow(k, true) +
        tree(k, 443, 238, 1.3) +
        tree(k, 32, 214, 0.77) +
        cabin(k, 369, 268, 0.93, toward ? 'red' : 'blue') +
        paws(k, 61, 305, 266, 277, 6) +
        k.arrow(toward ? 81 : 259, 74, toward ? 259 : 81, 74, {
          tone: toward ? 'pine' : 'red',
          bend: toward ? 34 : -34,
          width: 12,
        }) +
        k.at(dx, 0, k.oval(toward ? 273 : 72, 73, 28, 26, 'glow', 0.4)) +
        walk(k, t, start, end, 297, 1.05, { pack: true })
      );
    },
    0.48
  );
}

function carLoad(k, t, load) {
  const u = k.ramp(t, 0.06, 0.84);
  const x = k.lerp(-196, 727, u);
  return k.at(
    x,
    278,
    k.motion(-125, -62, 86, { tone: '#fff7db' }) +
      k.puff(-148, -23, 34, k.after(4 * t, 0)) +
      van(k, 0, 0, 1.21, u * 2, { load, tone: 'blue', bounce: 3 * k.swing(u, 5) })
  );
}

function bike(k, t, x, y) {
  const wheel = (cx) =>
    k.at(
      cx,
      0,
      k.line(k.disc(0, 0, 51), '#303153', 12) +
        repeat(5, (i) => k.at(0, 0, k.line('M0-46V46', '#ddf4fd', 4), { angle: 36 * i })) +
        k.oval(0, 0, 7, 7, 'navy'),
      { angle: 720 * t }
    );
  return k.at(
    x,
    y,
    k.oval(0, 54, 165, 18, 'shade') +
      wheel(-92) +
      wheel(92) +
      k.line('M-92 0L-34-79L66-68L-3 0H-92M-43-91L-3 0M92 0L53-107L34-113', 'coral', 12) +
      k.line('M-58-93h35M61-109L34-113', 'navy', 11) +
      k.line(k.d`M-3 0l${16 * k.swing(t, 2)} ${16 * k.swing(t, 2, 0.25)}`, 'navy', 8) +
      k.oval(-3, 0, 12, 12, 'navy') +
      fox(k, t, -37, -59, 1.03, {
        lean: 13 + 2 * k.swing(t, 3),
        step: k.swing(t, 3),
        arm: -8,
        shirt: 'blue',
        head: -10,
      }) +
      k.oval(57, -112, 11, 11, 'gold') +
      k.burst(57, -112, 33, k.after(3 * t, 0), { tone: 'orange', count: 6, width: 5 }),
    { angle: 9, scale: 0.84 }
  );
}

export const pictures = {
  wejść: scene(
    'peach',
    (k, t) => {
      const open = k.hold(t, 0.06, 0.32, 0.73, 0.92);
      const u = k.ramp(t, 0.13, 0.78);
      return (
        k.plant(52, 298, 148, { sway: k.swing(t) }) +
        k.door(336, 281, 237, { flip: true, open, tone: 'teal', frame: 'wood', room: 'room' }) +
        k.arrow(143, 80, 298, 130, { bend: 50, tone: 'red', width: 12 }) +
        walk(k, t, 122, 326, 308 - 34 * u, 1.08 - 0.31 * u, { pack: true })
      );
    },
    0.48
  ),
  przejść: scene(
    'sky',
    (k, t) =>
      meadow(k) +
      tree(k, 74, 197, 1.2) +
      tree(k, 411, 209, 0.83) +
      k.path('M-6 202H488V329H-6Z', '#626986') +
      repeat(6, (i) => k.path(k.d`M${63 + i * 62} 212h38l-15 105h-48Z`, 'paper')) +
      k.arrow(134, 53, 369, 53, { tone: 'blue', width: 12 }) +
      walk(k, t, -88, 577, 279, 1.14),
    0.406,
    5000
  ),
  podejść: arrival(true),
  odejść: arrival(false),
  zejść: scene(
    'lilac',
    (k, t) => {
      const f = k.ramp(t, 0.09, 0.8) * 4;
      const down = Math.floor(f) + k.ramp(f % 1, 0.44, 0.96);
      return (
        repeat(
          5,
          (i) =>
            box(k, 48 + i * 88, 229 + 19 * i, 90, 185 - 38 * i, 'wood', 5) +
            box(k, 48 + i * 88, 137 + 38 * i, 92, 14, 'cream', 4)
        ) +
        k.arrow(288, 30, 444, 163, { tone: 'navy', width: 13 }) +
        k.at(
          0,
          0,
          fox(k, t, 70 + 85 * f, 132 + 38 * down - 8 * k.beat(f % 1, 0, 1), 0.79, {
            step: k.swing(f),
            lean: 8,
            head: 14,
          }),
          { opacity: k.hold(t, 0, 0.06, 0.86, 1) }
        )
      );
    },
    0.46,
    4950
  ),
  wyjechać: scene(
    'sky',
    (k, t) =>
      k.sun(338, 79, 31, t) +
      meadow(k, true) +
      cabin(k, 111, 237, 1.1) +
      tree(k, 11, 253, 1.16) +
      marker(k, 423, 242, 0.69) +
      carLoad(k, t, ''),
    0.47,
    5100
  ),
  zawrócić: scene(
    'mint',
    (k, t) => {
      const turn = k.ramp(t, 0.33, 0.59);
      const x = 100 + 240 * k.hold(t, 0.03, 0.38, 0.53, 0.9);
      return (
        k.path('M0 265L480 221V360H0Z', '#7c8f9c') +
        k.line('M53 328L127 321M188 315L280 304M348 295L431 287', '#fff5d5', 9) +
        k.line('M61 176H249C359 176 359 63 254 63H138M175 30L137 63L175 97', '#125865', 19) +
        k.at(x, 293 - 22 * turn, van(k, 0, 0, 0.85, t * 3, { tone: 'coral' }), {
          sx: (turn > 0.5 ? -1 : 1) * (0.36 + 0.64 * Math.abs(Math.cos(Math.PI * turn))),
          opacity: k.hold(t, 0, 0.05, 0.92, 1),
        }) +
        k.puff(x + (turn > 0.5 ? 116 : -116), 273, 38, k.span(t, 0.61, 0.89))
      );
    },
    0.614,
    4600
  ),
  dotrzeć: scene(
    'sky',
    (k, t) => {
      const u = k.ramp(t, 0.1, 0.64);
      const visible = k.hold(t, 0, 0.1, 0.84, 0.98);
      return (
        meadow(k) +
        tree(k, 43, 261, 1.6) +
        tree(k, 422, 238, 1.11) +
        cabin(k, 347, 252, 1.1) +
        paws(k, 51, 317, 284, 285, 7) +
        pennant(k, t, 310, 314, 117) +
        k.at(103 + 141 * u, 232 - 46 * u, k.letter(0, 0, 129, { seal: 'red' }), {
          angle: -14 + 17 * u,
          opacity: visible,
        }) +
        k.motion(69 + 107 * u, 222 - 42 * u, 50, { tone: 'blue', opacity: visible * (1 - u) }) +
        k.check(249, 56, 36, 'pine', k.hold(t, 0.57, 0.72, 0.83, 0.96))
      );
    },
    0.76
  ),
  ruszyć: scene(
    'mint',
    (k, t) => {
      const u = k.ramp(t, 0.29, 0.78);
      return (
        k.door(419, 270, 173, { open: k.hold(t, 0.29, 0.78, 0.9, 1), tone: 'blue' }) +
        k.arrow(187, 79, 298, 79, {
          tone: 'teal',
          width: 13,
          grow: k.hold(t, 0.12, 0.33, 0.83, 0.97),
        }) +
        walk(k, t, 250, 391, 302, 1, { shirt: 'plum' }) +
        k.at(
          0,
          0,
          k.bird(118 + 165 * u, 316, 110, { tone: 'gold', wing: k.beat(t, 0.23, 0.7), open: u }),
          { opacity: k.hold(t, 0, 0.08, 0.91, 1) }
        ) +
        k.motion(107 + 139 * u, 213, 51, { tone: 'coral', opacity: k.beat(t, 0.3, 0.76) })
      );
    },
    0.53
  ),
  nosić: scene('butter', (k, t) => {
    const step = k.swing(t, 4);
    return (
      k.shadow(256, 308, 148) +
      fox(k, t, 268, 309, 1.49, { step, lean: 4 + 2 * step, arm: 13 * step }) +
      backpack(k, 175, 207 - 7 * Math.abs(step), 1.31, -8 + 3 * step, 'blue') +
      k.line('M231 191Q257 204 268 256', 'navy', 11)
    );
  }),
  przynieść: scene(
    'rose',
    (k, t) => {
      const u = k.ramp(t, 0.07, 0.63);
      const serve = k.ramp(t, 0.6, 0.78);
      const tray = k.at(
        57 + 19 * serve,
        -22 + 21 * serve,
        soup(k, 0, -18, 0.32, t) + box(k, 0, 16, 136, 9, 'steel')
      );
      return (
        k.table(379, 320, 177, 73) +
        walk(k, t, 96, 212, 309, 1.21, { arm: -14 - 14 * u, shirt: 'navy', prop: tray }) +
        k.arrow(296, 78, 399, 145, { tone: 'plum', bend: 46, width: 10 })
      );
    },
    0.52
  ),
  przywieźć: scene(
    'peach',
    (k, t) => {
      const u = k.ramp(t, 0.04, 0.62);
      const vegetables =
        repeat(5, (i) =>
          k.at(
            -44 + i * 21,
            -10,
            box(k, 0, -20, 23, 81, i % 2 ? 'pine' : 'leaf', 11) +
              k.line('M-5-45v22', '#c2efa6', 4) +
              k.line('M0-61v-7', '#456136', 7),
            { angle: (i - 2) * 15 + 3 * k.swing(t, 4) }
          )
        ) +
        box(k, -4, -1, 125, 39, 'wood', 4) +
        k.line('M-58-7H52', '#ffda7d', 5);
      return (
        meadow(k, true) +
        cabin(k, 359, 206, 0.93) +
        k.at(
          0,
          0,
          van(k, 29 + 220 * u, 301, 1.3, t * 2, {
            load: vegetables,
            tone: 'red',
            bounce: 3 * k.shake(t, 0.62, 0.75),
          }),
          { opacity: k.hold(t, 0, 0.1, 0.93, 1) }
        ) +
        k.burst(146, 93, 53, k.span(t, 0.6, 0.8), { tone: 'gold' })
      );
    },
    0.68
  ),
  prowadzić: scene(
    'sky',
    (k, t) =>
      meadow(k, true) +
      tree(k, 415, 242, 1.31) +
      marker(k, 69, 235, 0.81) +
      walk(k, t, 213, 353, 288, 1.08, { arm: -62 }) +
      k.at(
        0,
        0,
        k.bird(144 + 112 * k.ramp(t, 0.19, 0.81), 306, 111, {
          tone: 'plum',
          wing: k.beat(t, 0.32, 0.72),
        }),
        { opacity: k.hold(t, 0, 0.08, 0.91, 1) }
      ) +
      k.arrow(177, 77, 319, 56, { tone: 'navy', bend: 24, width: 10 }),
    0.51
  ),
  ciągnąć: scene(
    'peach',
    (k, t) => {
      const step = k.swing(t, 4);
      const x = 297 + 18 * k.swing(t);
      // The top of the tilted handle is in the left paw, the lower wheel runs along the floor.
      const bag = wheelBag(k, -93, 38, 0.56, 71);
      return (
        k.shadow(x - 91, 310, 167) +
        fox(k, t, x, 305, 1.32, { step, mood: 'oh', arm: -34, pulling: bag }) +
        k.motion(x - 209, 242, 48) +
        k.puff(x - 169, 297, 21, k.after(t, 0.1))
      );
    },
    0.48
  ),
  pchać: scene(
    'mint',
    (k, t) => {
      const stride = k.swing(t, 4);
      const x = 132 + 9 * k.swing(t);
      return (
        k.at(
          -108 * t,
          0,
          repeat(6, (i) => k.line(k.d`M${i * 108} 331h52`, 'paper', 5, 0.64))
        ) +
        van(k, x + 202, 304, 0.94, t * 2, { tone: 'gold' }) +
        k.shadow(x, 307, 74) +
        fox(k, t, x, 302, 1.12, { step: stride, bend: 17, arm: -33, reach: 12, mood: 'oh' }) +
        k.motion(x - 67, 152, 45, { tone: 'teal' }) +
        k.arrow(254, 98, 412, 97, { tone: 'pine', width: 13 }) +
        k.puff(x - 47, 291, 21, k.after(t, 0.42))
      );
    },
    0.43
  ),
  'przewrócić się': scene(
    'butter',
    (k, t) => {
      const tip = k.hold(t, 0.18, 0.51, 0.76, 0.98);
      const pillows = ['teal', 'coral', 'plum', 'sky'];
      return (
        k.shadow(236, 294, 195) +
        fox(k, t, 375, 300, 0.92, { flip: true, mood: 'oh', lean: 7 * tip }) +
        repeat(4, (i) => {
          const turn = k.ramp(t, 0.19 + i * 0.029, 0.53 + i * 0.034) * (1 - k.ramp(t, 0.81, 0.99));
          const toss = 4 * turn * (1 - turn);
          return k.at(
            123 + i * 4 + 73 * i * turn,
            269 - 53 * i + 51 * i * turn - 42 * toss,
            relief(
              k,
              'M-64-23Q-50-14-36-23Q16-30 47-20L64-23Q57-3 64 23L45 18Q6 28-44 19L-64 23Q-58 0-64-23Z',
              pillows[i],
              5
            ) + k.line('M-42-9Q-19-16 7-14', '#fff9da', 5, 0.65),
            { angle: 4 * i + turn * (i % 2 ? 54 : -36) }
          );
        }) +
        k.arrow(186, 69, 298, 136, { bend: 48, tone: 'red', width: 12 }) +
        k.puff(291, 293, 39, k.span(t, 0.54, 0.73))
      );
    },
    0.48
  ),
  spaść: scene(
    'mint',
    (k, t) => {
      const u = k.span(t, 0.22, 0.62);
      const drop = k.hold(t, 0.08, 0.26, 0.79, 0.99);
      const x = 135 + 174 * k.ramp(t, 0.04, 0.48);
      const y = 82 + 211 * u * u - 21 * k.beat(t, 0.62, 0.75);
      return (
        k.table(73, 316, 204, 163) +
        k.oval(308, 299, 147, 40, 'coral') +
        k.oval(311, 300, 129, 29, '#ffe599') +
        k.shadow(x, 302, 90, (0.33 + 0.63 * u) * drop) +
        k.at(
          x,
          y,
          toast(k, 0, 0, 0.68) + box(k, 0, 3, 69, 59, 'gold') + k.line('M-21-17h23', '#fff9cb', 8),
          { angle: 11 + 177 * u, sy: 0.36 + 0.64 * Math.abs(Math.cos(Math.PI * u)), opacity: drop }
        ) +
        k.arrow(403, 72, 403, 239, { tone: 'blue', bend: 26, width: 13 }) +
        k.burst(306, 281, 93, k.span(t, 0.58, 0.72), {
          count: 5,
          from: 0.72,
          to: 1.28,
          tone: 'orange',
        })
      );
    },
    0.489
  ),
  'położyć się': scene(
    'night',
    (k, t) => {
      const rest = k.hold(t, 0.11, 0.44, 0.8, 0.99);
      return (
        k.moon(63, 57, 33) +
        bed(k, 243, 302, 1.15) +
        k.clip(
          'M0 0H480V229H0Z',
          fox(k, t, 253 + 18 * rest, 225 - 46 * rest, 1.04, {
            lean: -88 * rest,
            head: 58 * rest,
            arm: 75 * rest,
            mood: rest > 0.67 ? 'sleep' : 'smile',
          })
        ) +
        k.at(
          306 + 24 * (1 - rest),
          195 + 15 * (1 - rest),
          relief(k, 'M-76-49Q-3-69 82-57Q117-49 113 40Q28 53-89 34Q-78 3-76-49Z', 'blue', 7) +
            k.line('M-55-41Q-53-4-65 25M-41-42Q-41-9-52 27', '#bddefd', 7),
          { sx: 0.6 + 0.4 * rest, sy: 0.65 + 0.35 * rest }
        ) +
        k.at(0, 0, k.zzz(91, 179, t, { tone: 'paper', size: 23, side: -1 }), { opacity: rest })
      );
    },
    0.63,
    5300
  ),
  stanąć: scene(
    'peach',
    (k, t) => {
      const stop = k.hold(t, 0.39, 0.45, 0.76, 0.91);
      return (
        k.shadow(199, 311, 150) +
        k.clock(196, 174, 132, {
          time: 5 + k.hold(t, 0, 0.4, 0.85, 1),
          tone: 'teal',
          numerals: true,
        }) +
        k.at(
          354,
          233,
          relief(
            k,
            k.soft(
              [
                [0, -72],
                [51, -51],
                [72, 0],
                [51, 51],
                [0, 72],
                [-51, 51],
                [-72, 0],
                [-51, -51],
              ],
              9
            ),
            'red',
            6
          ) + k.line('M-14-25v51M14-25v51', '#fff9df', 15),
          { scale: stop, angle: 5 * k.shake(t, 0.42, 0.67) }
        ) +
        k.burst(195, 174, 136, k.span(t, 0.38, 0.57), { tone: 'gold' })
      );
    },
    0.594
  ),
  'schylić się': scene(
    'sky',
    (k, t) => {
      const bend = k.hold(t, 0.19, 0.48, 0.68, 0.96);
      return (
        k.shadow(225, 318, 177) +
        fox(k, t, 184, 307, 1.29, {
          bend: 38 * bend,
          head: 12 * bend,
          arm: -19,
          look: 1,
          reach: 30 * bend,
        }) +
        coin(k, 323, 294, 22, k.swing(t) * 0.12) +
        k.sparkle(340, 270, 12 + 6 * k.swing(t, 3)) +
        k.arrow(286, 62, 414, 196, { bend: 83, tone: 'blue', width: 12 })
      );
    },
    0.54
  ),
  'odwrócić się': scene(
    'butter',
    (k, t) => {
      const look = k.hold(t, 0.25, 0.46, 0.74, 0.96);
      return (
        salt(k, 67, 252, 0.74) +
        k.at(242, 301, fox(k, t, 0, 0, 1.24, { mood: 'oh', look: 1 }), {
          sx: Math.cos(look * Math.PI),
        }) +
        pot(k, 405, 249, 0.4, 'coral', '', 0.5 * look) +
        k.steam(404, 216, t) +
        k.line('M371 118C402 13 102 11 109 98M91 68L109 98L137 72', 'red', 11)
      );
    },
    0.59
  ),
  'zbliżyć się': scene(
    'lilac',
    (k, t) => {
      const u = k.hold(t, 0.09, 0.69, 0.78, 0.99);
      return (
        k.oval(235, 302, 236, 48, 'paper') +
        tree(k, 351, 295, 1.7) +
        k.star(352, 68, 31) +
        repeat(6, (i) =>
          k.oval(
            321 + (i % 3) * 26,
            139 + Math.floor(i / 3) * 49 + 9 * (i % 2),
            7,
            8,
            i % 2 ? 'coral' : 'gold'
          )
        ) +
        k.snow(t, { ground: 290, count: 26 }) +
        fox(k, t, 90 + 116 * u, 250 + 61 * u, 0.6 + 0.49 * u, { pack: true, step: k.swing(t, 4) }) +
        k.arrow(97, 77, 244, 77, { tone: 'blue', width: 14 })
      );
    },
    0.52
  ),
  pędzić: scene(
    'sky',
    (k, t) =>
      k.path('M-10 188L488 262V360H-10Z', 'leaf') +
      k.path('M-10 205L490 293V351L-10 263Z', '#7e879f') +
      k.motion(126, 147, 123, { tone: 'blue', angle: 8 }) +
      k.motion(102, 209, 71, { angle: 8 }) +
      bike(k, t, 237 + 23 * k.swing(t), 231 + 4 * k.swing(t)),
    0.52,
    3500
  ),
  'potknąć się': scene(
    'peach',
    (k, t) => {
      const trip = k.beat(t, 0.19, 0.71);
      return (
        k.shadow(201, 303, 145) +
        fox(k, t, 151 + 32 * trip, 300 - 41 * trip, 1.25, {
          step: 0.3 - 1.2 * trip,
          lean: 6 + 36 * trip,
          arm: -38 * trip,
          mood: trip > 0.4 ? 'oh' : 'smile',
        }) +
        stone(k, 223, 300, 1.15) +
        k.burst(214, 265, 50, k.span(t, 0.3, 0.62), { tone: 'red' }) +
        k.at(
          264 + 120 * trip,
          177 - 77 * trip,
          bun(k, 0, 0, 0.39) + box(k, 0, 26, 118, 9, 'paper'),
          { angle: -7 + 24 * trip }
        )
      );
    },
    0.46,
    4200
  ),
  wpaść: scene(
    'mint',
    (k, t) => {
      const open = k.hold(t, 0.04, 0.36, 0.78, 1);
      const greet = 23 * k.swing(t, 4);
      return (
        k.door(133, 296, 235, { open, room: 'day', tone: 'coral' }) +
        k.at(0, 0, fox(k, t, 158, 292, 0.88, { arm: -76 + greet, mood: 'joy', shirt: 'plum' }), {
          opacity: open,
        }) +
        k.bird(360, 300, 117, {
          flip: true,
          tone: 'gold',
          wing: open,
          open: k.beat(t, 0.37, 0.57),
        }) +
        k.speech(332, 91, 142, 101, k.heart(0, 0, 32, 'red'), { to: [339, 174] })
      );
    },
    0.56
  ),
};
