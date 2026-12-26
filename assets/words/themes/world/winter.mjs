import { card, leaf, eye, repeat, both, drop, daisy, sparkle } from './common.mjs';
import { fir, car, cabin, cloud, hills } from './scenery.mjs';
import { pet } from './pets.mjs';

export function snowflake(k, x, y, r, t = 0, tone = '#fffefa') {
  return k.at(
    x,
    y,
    repeat(6, (i) => k.at(0, 0, k.line('M0 0V-39M-12-34L0-23L12-34', tone, 6), { angle: i * 60 })),
    { angle: 60 * t, scale: r / 42 }
  );
}

export function thermometer(k, x, y, u, tone = 'red', scale = 1) {
  return k.at(
    x,
    y,
    k.path(k.pill(3, 3, 111, 270, 24), '#35547d', 0.25) +
      k.solid(k.pill(0, 0, 109, 270, 24), 'paper', 8) +
      k.line('M-16-100V75', '#a6cde2', 32) +
      k.oval(-16, 77, 34, 35, '#9cc3dc') +
      k.oval(-16, 78, 27, 27, tone) +
      k.line(k.d`M-16 82V${63 - 159 * u}`, tone, 18) +
      k.line('M-32 78q0-12 11-16', '#fff', 6, 0.87) +
      repeat(10, (i) => k.line(k.d`M12 ${i * 17 - 99}h${i % 3 ? 12 : 24}`, 'navy', 5)),
    { scale }
  );
}

export function ice(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.path(
      k.soft(
        [
          [-94, -55],
          [-30, -93],
          [94, -74],
          [94, 48],
          [38, 86],
          [-93, 65],
        ],
        16
      ),
      '#a7ebfc'
    ) +
      k.path(
        k.soft(
          [
            [39, -36],
            [94, -74],
            [94, 48],
            [39, 86],
          ],
          12
        ),
        '#55bddb'
      ) +
      k.path(
        k.soft(
          [
            [-94, -55],
            [-30, -93],
            [94, -74],
            [38, -36],
          ],
          12
        ),
        '#e7fcff'
      ) +
      k.path(
        k.soft(
          [
            [-85, -38],
            [26, -26],
            [26, 77],
            [-84, 59],
          ],
          11
        ),
        '#71ceef'
      ) +
      k.line('M-73 26L-47-10M-60 44L-21-9M51 3l20-28', '#dafcff', 8) +
      k.oval(3, 30, 9, 10, '#c7ffff') +
      k.oval(11, 10, 5, 6, '#efffff') +
      k.line('M-52-64l27-14h28', '#ffffff', 8),
    { scale, angle }
  );
}

export function boot(k, x, y, scale = 1, angle = 0, tone = 'gold') {
  return k.at(
    x,
    y,
    k.path('M-76-135H18V-72Q24-54 70-52Q108-49 105-7H-76Z', tone) +
      k.path(k.pill(-29, -137, 111, 23, 9), 'navy') +
      k.path(k.pill(16, -9, 195, 23, 9), 'navy') +
      k.line('M-59-109V-55M55-39Q77-39 82-33', '#fff2c7', 8, 0.9) +
      k.line('M-73-27H92', '#b14b2a', 6) +
      k.line('M-8-108H6M-7-91H7', '#fff2ce', 7),
    { scale, angle }
  );
}

function heat(k, t) {
  const run = 21 * k.hold(t, 0.1, 0.56, 0.78, 0.99);
  return (
    k.sun(133, 118, 63, t) +
    k.shadow(305, 319, 105) +
    k.at(
      304,
      166,
      k.path('M-70 2H68L7 143Q0 158-7 143Z', 'orange') +
        k.line(
          'M-37 16L20 89M-6 14L34 64M27 21L-15 93M55 19L-5 113M-3 15L-29 63',
          '#994022',
          6,
          0.52
        ) +
        k.path(
          k.d`M-82-9C-93-138 89-154 81-12Q93 12 70 14C53 14 67 ${43 + run} 53 ${48 + run}C36 ${53 + run} 45 12 25 14Q12 27-4 18C-26 13-27 53-41 47Q-52 46-55 19Q-91 23-82-9Z`,
          'pink'
        ) +
        k.line('M-62-44Q-55-64-36-71', '#ffe2d8', 10)
    ) +
    drop(
      k,
      356,
      215 + 101 * k.ramp(t, 0.51, 0.85),
      10 * k.hold(t, 0.53, 0.63, 0.79, 0.9),
      0,
      'pink'
    ) +
    repeat(3, (i) =>
      k.at(
        64 + i * 52,
        263 + 11 * k.swing(t, 2, i / 3),
        k.line('M0 0q-19-20 1-44t0-42', '#e9792b', 8, 0.78)
      )
    )
  );
}

function cold(k, t) {
  const shiver = 4 * k.swing(t, 16);
  return (
    k.shadow(217, 306, 123) +
    k.at(
      231 + shiver,
      302,
      k.bird(0, 0, 183, {
        tone: 'sky',
        blink: k.beat(t, 0.46, 0.54),
        open: 0.38 + 0.34 * k.swing(t, 12),
      }) +
        k.line('M-64-74Q-20-42 57-68', 'red', 32) +
        k.line('M-40-72L-80 14', 'red', 25) +
        k.line('M-68-8l-24-9M-44-78l-8 22M16-69l-2 17', '#ffe4c5', 9) +
        k.path('M-83-156C-74-236 46-251 74-173Z', 'coral') +
        k.line('M-80-154L65-174', 'red', 26) +
        k.oval(-28, -229, 22, 22, 'paper')
    ) +
    k.snow(t, { count: 27 }) +
    snowflake(k, 373, 117, 43, t) +
    snowflake(k, 79, 158, 29, -t)
  );
}

function snowman(k, t) {
  const turn = 4 * k.swing(t, 2);
  return (
    k.path('M0 268Q245 204 480 262V360H0Z', '#ecf9ff') +
    k.shadow(232, 311, 147) +
    k.at(308, 196, k.line('M0 0L82-56L107-58M81-55V-89M80-54L106-86', '#815138', 9), {
      angle: turn * 4,
    }) +
    k.line('M174 192L79 141L51 146M76 141L73 113M79 141L45 117', '#815138', 10) +
    k.oval(236, 237, 101, 84, '#bfd9f3') +
    k.oval(230, 232, 95, 80, '#f8fffc') +
    repeat(3, (i) => k.oval(241, 201 + i * 38, 10, 10, 'navy')) +
    k.at(
      233,
      126,
      k.oval(0, 0, 76, 68, '#def1ff') +
        k.oval(-5, -4, 69, 60, '#fbfff7') +
        k.path('M-58-47Q-65-111 40-92L51-52Z', 'navy') +
        k.line('M-67-49H60', 'navy', 14) +
        k.line('M-45-64L39-64', 'red', 12) +
        k.oval(-36, -89, 17, 17, 'paper') +
        both((s) => eye(k, 24 * s, -12, 10, k.beat(t, 0.21, 0.26), 1)) +
        k.path('M-1 0L79 14L-2 19Q-16 12-1 0Z', 'orange') +
        repeat(5, (i) => k.oval(-28 + 14 * i, 35 - 2 * (i - 2) ** 2, 4, 4, 'navy')),
      { angle: turn }
    ) +
    k.line('M177 157Q230 187 299 158', 'red', 27) +
    k.at(
      267,
      168,
      k.line('M1 0L51 68', 'coral', 30) + k.line('M7 28l24-14M26 50l23-14', 'paper', 9),
      { angle: -3 * turn }
    ) +
    k.snow(t, { count: 29 })
  );
}

function drift(k, t) {
  const sink = 11 * k.swing(t);
  return (
    hills(k, '#7899bd', '#deecfa') +
    fir(k, 65, 215, 0.72, true) +
    fir(k, 385, 230, 0.86, true) +
    car(k, 247, 271, 1.15, 'coral') +
    k.at(
      0,
      sink,
      k.path(
        'M-10 221Q21 181 126 222Q157 206 244 236Q352 164 382 188Q409 161 490 168V372H-10Z',
        '#9cd1ed'
      ) + k.path('M-10 238Q105 185 262 248Q385 171 493 216V372H-10Z', '#f1faff')
    ) +
    k.path('M0 292Q206 344 480 245V360H0Z', '#d4eefe') +
    k.snow(t, { count: 51 })
  );
}

function melting(k, t) {
  const u = k.hold(t, 0.09, 0.75, 0.81, 0.99);
  return (
    k.sun(384, 75, 35, t) +
    k.oval(233, 282, 111 + 97 * u, 18 + 30 * u, '#509fcc') +
    k.oval(231, 275, 104 + 91 * u, 17 + 26 * u, '#9de2f9') +
    ice(k, 224, 175 + 79 * u, 1.18 - 0.96 * u, 4 - 7 * u) +
    drop(k, 311 - 64 * u, 207 + 77 * ((t * 3) % 1), 9 * Math.max(0, k.swing(t, 3))) +
    sparkle(k, 119, 252, t)
  );
}

function thaw(k, t) {
  const spring = k.hold(t, 0.05, 0.55, 0.79, 0.99);
  const melt = (k.after(t, 0.13) * 2) % 1;
  const drip = 13 * k.hold(melt, 0.03, 0.34, 0.88, 1);
  return (
    hills(k) +
    k.sun(398, 69, 32, t) +
    cabin(k, 291, 222, 0.92, { snow: true }) +
    k.path('M0 202Q113 246 300 225Q388 201 480 217V360H0Z', '#f3ffff') +
    k.oval(225, 287, 100 + 146 * spring, 16 + 51 * spring, 'leaf') +
    k.oval(149, 280, 54 + 63 * spring, 10 + 24 * spring, '#53b0df') +
    k.oval(151, 275, 45 + 55 * spring, 7 + 21 * spring, '#a8e7fa') +
    k.oval(134, 272, 18 + 28 * melt, 4 + 4 * melt, '#f6ffff', 1 - melt) +
    k.oval(134, 272, 13 + 26 * melt, 2 + 4 * melt, '#a8e7fa', 1 - melt) +
    k.path('M-8 39Q89 26 189 16L201 62Q138 53 0 90Z', 'wood') +
    repeat(3, (i) => {
      const len = [73, 109, 66][i] - 21 * spring;
      return k.at(
        [42, 132, 180][i],
        [63, 48, 41][i],
        k.path(k.d`M-22-9L-4 ${len}Q0 ${len + 12} 4 ${len}L21-9Z`, '#519acc') +
          k.path(k.d`M-21-9L-2 ${len}L7-9Z`, '#aee7ff') +
          k.line('M-11 0L-6 28', '#ffffff', 4)
      );
    }) +
    k.path(
      'M0 20Q43-8 106 9Q135-5 187 3Q204 9 202 33Q191 53 177 45Q149 31 130 51Q111 65 86 52Q26 83 0 68Z',
      '#f9ffff'
    ) +
    drop(k, 132, 165 - 21 * spring + 109 * melt * melt, drip, 0, 'blue') +
    k.at(
      318,
      310,
      leaf(k, 0, 0, 205, 0.73) +
        leaf(k, 0, 0, -13, 0.74) +
        k.line('M0 0V-34', 'pine', 5) +
        daisy(k, 0, -39, 0.78),
      { scale: spring }
    ) +
    sparkle(k, 183, 83, t)
  );
}

export const winter = {
  upał: card('butter', heat, 0.52),
  mróz: card(
    'sky',
    (k, t) =>
      k.snow(t) +
      thermometer(k, 138, 178, 0.09 + 0.015 * k.swing(t), 'blue') +
      snowflake(k, 315, 143, 86, t) +
      k.write('-20°', 319, 266, 48, 'navy'),
    0.3
  ),
  zmarznąć: card('lilac', cold, 0.3, 4200),
  lód: card(
    'sky',
    (k, t) =>
      k.shadow(229, 286, 178) +
      ice(k, 182, 193, 1.09, -9) +
      ice(k, 309, 232, 0.85, 16) +
      sparkle(k, 153, 129, t, 21) +
      sparkle(k, 330, 204, k.after(t, 0.42)),
    0.31
  ),
  stopień: card(
    'mint',
    (k, t) =>
      thermometer(k, 139, 177, 0.66 + 0.12 * k.swing(t)) +
      k.write('23', 282, 175, 89, 'navy') +
      k.line(k.disc(379, 132, 17), 'navy', 10) +
      k.burst(379, 132, 43, k.span(t, 0.13, 0.61), { count: 9, width: 6, tone: 'orange' }),
    0.39
  ),
  'ochłodzić się': card(
    'sky',
    (k, t) => {
      const down = k.hold(t, 0.1, 0.51, 0.76, 0.98);
      return (
        k.sun(135, 99, 36, t) +
        cloud(k, 123, 128, 0.75 * down) +
        thermometer(k, 254, 181, 0.83 - 0.52 * down, down > 0.5 ? 'blue' : 'red') +
        k.arrow(375, 87, 375, 162 + 94 * down, { width: 20, tone: 'blue' })
      );
    },
    0.52
  ),
  zaspa: card('sky', drift, 0.32, 4700, 0),
  bałwan: card('sky', snowman, 0.43, 4800, 0),
  topnieć: card('butter', melting, 0.39),
  odwilż: card('sky', thaw, 0.54, 5100, 0),
  susza: card(
    'butter',
    (k, t) =>
      k.sun(338, 96, 49, t) +
      k.path('M0 180Q183 153 480 184V360H0Z', 'wood') +
      k.path(
        'M226 167L204 193L265 225L191 265L273 318L238 363H280L299 313L217 265L283 220L223 190Z',
        'wine'
      ) +
      k.path(
        'M200 267L94 241L69 194L85 247L191 277ZM261 227L343 222L382 260L489 215L387 272L338 233Z',
        '#672e33'
      ) +
      k.path('M101 360L147 296L201 265L151 307L127 360Z', '#703b35') +
      k.line('M131 201Q156 80 67 95', '#9c6436', 10) +
      leaf(k, 74, 95, 124 + 6 * k.swing(t), 0.95, '#b0813b') +
      leaf(k, 130, 135, 49 + 6 * k.swing(t), 0.8, '#be9346'),
    0.37,
    4900,
    0
  ),
  ślisko: card(
    'sky',
    (k, t) => {
      const slide = k.swing(t, 1, 0.67);
      return (
        k.path('M0 229L480 193V360H0Z', '#8ed8eb') +
        k.line('M45 338L151 236M109 339L211 234M306 318L419 223', '#d7ffff', 12) +
        k.shadow(253 + 92 * slide, 263, 155) +
        k.at(
          241 + 48 * slide,
          203,
          k.line(k.d`M-96-227L${-85 + 39 * slide} 6M28-227L${-1 - 39 * slide} -58`, 'navy', 59) +
            boot(k, -67, 44, 0.89, 19 * slide, 'coral') +
            boot(k, 52, 21, 1, -17 - 16 * slide, 'gold')
        ) +
        k.motion(81 + 31 * slide, 217, 72) +
        sparkle(k, 396, 270, t)
      );
    },
    0.43,
    4200,
    0
  ),
  zmoknąć: card(
    'sky',
    (k, t) =>
      k.oval(226, 298, 164, 29, '#4797b5') +
      k.at(223, 302, pet(k, t, { tired: true }), { angle: 2 * k.swing(t, 9), scale: 1.04 }) +
      k.rain(t, { count: 41, tone: '#3186c9' }) +
      both((s) => drop(k, 219 + 88 * s, 197 + 77 * ((t * 3) % 1), 13 * k.beat((t * 3) % 1, 0, 1))),
    0.43
  ),
};
