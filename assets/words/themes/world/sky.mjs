import { card, leaf, repeat, drop, grass, sparkle } from './common.mjs';
import { cabin, cloud, car, fir, hills, tree } from './scenery.mjs';

/** The centre of the canopy, the runner on the shaft, and the hooked handle. */
export function umbrella(k, x, y, scale, angle, open = 1) {
  return k.at(
    x,
    y,
    k.line('M0-102V121Q0 161-30 155Q-54 151-51 128', 'navy', 12) +
      k.line('M0 108V125Q0 161-30 155Q-54 151-51 128', 'wood', 19) +
      k.line('M-42 145q-6-4-5-13', '#ffe0a2', 5) +
      k.at(
        0,
        -85,
        k.path(
          'M-149 100Q-135 4 0 0Q133 4 149 100Q103 74 75 106Q33 78 0 109Q-44 78-76 106Q-108 74-149 100Z',
          'red'
        ) +
          k.path('M-76 106Q-79 51 0 0Q76 40 75 106Q36 77 0 109Q-44 78-76 106Z', 'gold') +
          k.path('M-149 100Q-132 9 0 0Q-71 28-76 106Q-108 74-149 100Z', 'coral') +
          k.path('M0 0Q61 34 74 105Q31 75 0 109Z', 'orange') +
          k.line('M-112 60Q-97 35-68 29', '#ffd7b1', 9) +
          k.line('M-140 99v4M-75 105v3M0 108v4M74 105v4M145 99v4', 'navy', 7),
        { sx: 0.18 + 0.82 * open, sy: 2.01 - 1.01 * open }
      ),
    { scale, angle }
  );
}

function bolt(k, x, y, scale) {
  const zig = 'M5-123L-73 16H-8L-39 121L75-25H9L57-123Z';
  return k.at(
    x,
    y,
    k.oval(0, 0, 131, 164, 'glow', 0.59) +
      k.at(5, 9, k.path(zig, '#e6801d')) +
      k.path(zig, 'gold') +
      k.path('M17-117L-39 0H19L-19 83L53-15H-8L49-117Z', '#fff6b8'),
    { scale }
  );
}

function storm(k, t) {
  const flash = k.beat(t, 0.22, 0.46);
  return (
    hills(k, '#65658c', '#40597b') +
    fir(k, 48, 293, 0.66, false, '#222c50') +
    fir(k, 126, 259, 0.46, false, '#222c50') +
    cabin(k, 327, 284, 0.65, { roof: 'wine', glass: 'gold' }) +
    k.rain(t, { count: 32, ground: 344, tone: '#a0cbee' }) +
    k.oval(190, 144, 236, 215, 'glow', 0.32 * flash) +
    cloud(k, 70 + 31 * k.swing(t), 89, 1.32, '#676e96') +
    cloud(k, 357 + 23 * k.swing(t), 76, 1.65, '#585e8d') +
    cloud(k, 209, 94, 1.65, 'steel') +
    bolt(k, 220, 207, 0.62 + 0.08 * flash)
  );
}

function fog(k, t) {
  const wind = 66 * k.swing(t);
  const bank = (x, y, r, strength) => k.oval(x, y, r, 0.31 * r, 'mist', strength);
  return (
    k.halo('mist', '#f1faff', 0.96) +
    k.halo('lampGlow', '#ffe8a0', 0.92) +
    hills(k, '#83b1c7', '#769ca2') +
    fir(k, 427, 242, 0.83, false, '#638294') +
    cabin(k, 330, 225, 0.84, { wall: 'steel', roof: '#7f7b88', glass: 'gold' }) +
    k.path('M-16 360Q101 264 322 203Q262 278 430 360Z', '#71849b') +
    k.path(
      'M164 360L196 341L221 341L194 360ZM229 323L251 305H265L247 323ZM268 285L284 268H291L281 285Z',
      '#eff9ff',
      0.8
    ) +
    bank(255 + wind, 179, 357, 0.94) +
    bank(366 - wind, 216, 274, 0.96) +
    fir(k, 64, 298, 1.08, false, '#366479') +
    bank(161 - wind, 256, 316, 0.78) +
    k.line('M130 308V78Q131 51 164 51H177', '#4d5576', 12) +
    k.oval(177, 113, 103, 103, 'lampGlow') +
    k.path('M147 88L87 289Q188 306 283 242L203 87Z', '#fff2c7', 0.31) +
    k.oval(177, 89, 20, 20, 'gold') +
    k.oval(176, 87, 13, 16, '#fffada') +
    k.path('M147 86Q152 49 177 49Q201 49 206 86Z', 'navy') +
    k.line('M155 82H198', '#77819d', 4) +
    bank(121 + wind, 290, 310, 0.63) +
    bank(438 + wind, 221, 282, 0.75) +
    bank(18 - wind, 143, 237, 0.54)
  );
}

// The roots stay put. Wind bends the crown to the right and pulls the canopy inside out.
function gale(k, t) {
  const gust = k.hold(t, 0.06, 0.33, 0.72, 0.96);
  const force = gust * 0.9 + 0.07 * k.swing(t, 4);
  const crown = 115 + 67 * force;
  const top = 117 + 33 * force;
  const air = 41 * force;
  return (
    hills(k, '#96b6ad', '#65897a') +
    k.oval(101, 309, 91, 16, 'shade') +
    k.path(
      k.d`M46 305Q58 ${top + 18} ${crown} ${top - 16}L${crown + 11} ${top - 7}Q91 ${top + 47} 91 305Z`,
      'wood'
    ) +
    k.at(
      crown,
      top,
      k.path(
        'M-68-10Q-56-74 35-73L13-57Q62-70 109-33L85-24Q119-16 124 23Q87 12 86 33L107 48Q40 52 15 38C-34 74-103 40-68-10Z',
        'pine'
      ) +
        k.path('M-52-30Q-15-65 12-61L-4-48Q67-66 89-31Q44-52 27-25Q-5-8-52-14Z', 'leaf', 0.72) +
        k.line('M-55 42Q-27 4 54-18M-23 13L-24-26M3-1Q33 14 69 14', '#804a2a', 10) +
        k.line('M-30-38L-9-47', '#b0e88e', 7),
      { angle: 4 * force - 2 }
    ) +
    k.at(
      air,
      0,
      k.line(
        'M-60 71Q70 26 232 69Q293 82 412 39M-53 99Q43 68 107 77M-9 265Q168 296 336 254M237 112Q337 101 466 76',
        '#effcff',
        7,
        0.9
      )
    ) +
    k.at(
      339 + 28 * k.swing(t),
      211 - 60 * force,
      k.line('M0-49V84Q0 113-24 110Q-43 109-39 90', 'navy', 8) +
        k.line('M0 75V84Q0 113-24 110Q-43 109-39 90', 'wood', 12) +
        k.path(
          'M-90-71Q-65-57-47-79Q-23-61 0-82Q31-61 48-77Q68-59 94-72C89 22-78 27-90-71Z',
          'coral'
        ) +
        k.path('M-47-79Q-23-61 0-82Q31-61 48-77Q42-13 0-3Q-46-16-47-79Z', 'gold') +
        k.line('M0-4Q-31-13-47-76M0-4Q36-17 48-76M0-4V-80', '#813037', 3, 0.68) +
        k.oval(0, -4, 7, 7, 'navy'),
      { angle: 100 + 22 * force + 8 * k.swing(t, 3), scale: 0.87 }
    ) +
    repeat(6, (i) =>
      leaf(
        k,
        640 * ((i / 6 + 2 * t) % 1) - 80,
        80 + i * 40 + 15 * k.swing(t, 2, i / 6),
        185 + 720 * t + i * 40,
        0.58,
        'gold'
      )
    )
  );
}

function shade(k, t) {
  const west = k.swing(t, 1, 0.75);
  const reach = 1 - 0.16 * west;
  return (
    k.sun(365 + 38 * west, 74, 37, t) +
    grass(k, t) +
    k.at(
      282,
      281,
      k.path(
        'M5 8L-66 16Q-70 46-143 43Q-224 50-201 28Q-260 13-174 4Q-168-20-94-12Q-44-11-67 4Z',
        '#255660',
        0.71
      ),
      { sx: reach }
    ) +
    tree(k, 282, 281, 0.96, 2 * k.swing(t)) +
    k.at(
      145,
      299,
      k.bird(0, 0, 64, { tone: 'sky', blink: k.beat(t, 0.58, 0.64), wing: k.beat(t, 0.1, 0.32) }),
      { angle: 4 * k.swing(t, 2) }
    )
  );
}

function forecast(k, t) {
  const day = k.hold(t, 0.1, 0.32, 0.6, 0.87);
  return (
    k.shadow(242, 302, 189) +
    k.solid(k.pill(240, 175, 402, 235, 21), 'navy', 10) +
    k.path(k.pill(240, 173, 375, 208, 15), 'paper') +
    repeat(3, (i) => {
      const x = 117 + i * 123;
      return (
        k.path(k.pill(x, 169, 112, 178, 10), i === 1 ? 'teal' : '#c6e7ef') +
        k.line(k.d`M${x - 26} 98h52`, i === 1 ? '#deffe5' : '#84adc5', 8) +
        k.write(['22°', '16°', '18°'][i], x, 231, 25, i === 1 ? 'paper' : 'navy')
      );
    }) +
    k.sun(116, 161, 29, t) +
    cloud(k, 241, 151, 0.47) +
    repeat(3, (i) => drop(k, 217 + 22 * i, 183 + 6 * k.swing(t, 3, i / 3), 8, -7, 'blue')) +
    k.sun(354, 143, 20, t) +
    cloud(k, 371, 171, 0.35) +
    k.at(117 + 123 * day, 57, k.path('M-14-31H14L0-10Z', 'coral'))
  );
}

function wind(k, t) {
  const gust = k.beat(t, 0.1, 0.59);
  return (
    grass(k, t) +
    k.line('M125 305V58', 'navy', 12) +
    k.oval(125, 55, 12, 12, 'gold') +
    k.at(
      125,
      86,
      k.path('M0 0Q47-40 90-18T192-19L222-36L206-6L220 39Q180 68 109 45Q45 21 0 60Z', 'coral') +
        k.path('M51-23Q75-26 99-12T136-5L143 55L103 44Q80 35 48 36Z', 'paper') +
        k.line('M10 6q14-12 27-14', '#fdd1ad', 6),
      { sy: 1 + 0.16 * k.swing(t, 3), angle: 12 - 15 * gust }
    ) +
    k.at(
      33 * k.swing(t),
      0,
      k.line(
        'M78 192H376Q425 192 414 160Q399 131 374 154M55 221H301Q328 221 321 242Q316 263 292 251M189 274h53',
        '#ffffff',
        9,
        0.88
      )
    ) +
    repeat(4, (i) => {
      const u = (t + i / 4) % 1;
      return leaf(
        k,
        592 * u - 67,
        215 + 65 * k.swing(t, 2, i / 4),
        720 * u,
        0.61,
        i % 2 ? 'pine' : 'gold'
      );
    })
  );
}

function rainbow(k, t) {
  const shine = k.beat(t, 0.25, 0.71);
  return (
    k.sun(390, 72, 29, t) +
    hills(k) +
    ['#e74454', '#ff902b', '#ffd541', '#68c876', '#34bbcd', '#497bd6', '#9a60cb']
      .map((tone, i) => {
        const r = 195 - i * 17;
        return k.line(k.d`M${240 - r} 253A${r} ${r} 0 0 1 ${240 + r} 253`, tone, 18);
      })
      .join('') +
    cloud(k, 75 - 16 * shine, 254, 0.78) +
    cloud(k, 389 + 16 * shine, 256, 0.91) +
    sparkle(k, 188, 100, t, 21) +
    sparkle(k, 315, 159, k.after(t, 0.32), 16)
  );
}

export const sky = {
  burza: card('night', storm, 0.33, 5300, 0),
  ulewa: card(
    'sky',
    (k, t) =>
      hills(k, '#7eafc5', '#6b9db6') +
      k.oval(235, 295, 219, 24, '#47759d') +
      car(k, 229, 290, 0.76, 'coral', 1.8 * k.swing(t, 4)) +
      k.rain(t, { count: 70, tone: '#cbe9ff' }) +
      cloud(k, 244 + 18 * k.swing(t), 110, 1.48, '#67749a') +
      repeat(3, (i) => k.puff(102 + i * 127, 291, 19, (t * 4 + 0.29 * i) % 1, { tone: '#d6f7ff' })),
    0.22,
    4500,
    0
  ),
  mgła: card('sky', fog, 0.08, 5900, 0),
  cień: card('butter', shade, 0.34, 5200, 0),
  prognoza: card('mint', forecast, 0.36),
  parasol: card(
    'sky',
    (k, t) =>
      k.rain(t, { count: 29 }) +
      k.shadow(239, 319, 116) +
      umbrella(k, 230, 150, 1.03, -9 + 4 * k.swing(t), k.hold(t, 0.04, 0.22, 0.77, 0.94))
  ),
  wiać: card('sky', wind, 0.31, 4300, 0),
  chmura: card(
    'sky',
    (k, t) =>
      k.sun(325, 110, 49, t) + cloud(k, 238 + 43 * k.swing(t), 203 + 5 * k.swing(t, 2), 1.65),
    0.23,
    5400,
    0
  ),
  błyskawica: card(
    'night',
    (k, t) =>
      bolt(k, 231, 174, 1.07 + 0.07 * k.swing(t, 2)) +
      k.burst(240, 165, 135, k.span(t, 0.18, 0.61), { count: 10, width: 8, tone: '#fef0ab' }),
    0.39,
    3900,
    0
  ),
  tęcza: card('sky', rainbow, 0.36, 5000, 0),
  wichura: card('lilac', gale, 0.46, 4200, 0),
};
