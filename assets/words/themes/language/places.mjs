import { box, relief, repeat, scene } from '../everyday/stage.mjs';
import { bun } from '../everyday/kitchen.mjs';
import { hot, key } from '../city/things.mjs';
import {
  backpack,
  cabin,
  carton,
  fox,
  marker,
  meadow,
  paws,
  pennant,
  pin,
  tree,
  van,
} from './trail.mjs';

/** A measurement with a cap at either end. */
export function measure(k, x, y, length, angle = 0, tone = 'navy') {
  const r = length / 2;
  return k.at(
    x,
    y,
    k.line(k.d`M${-r} 0H${r}M${-r} -13v26M${r} -13v26`, tone, 7) +
      repeat(7, (i) => k.line(k.d`M${((i - 3) * length) / 8} -2v${i === 3 ? 14 : 7}`, tone, 4)),
    { angle }
  );
}

export function sea(k, t, y = 180) {
  return (
    k.path(k.d`M0 ${y}Q119 ${y - 10} 240 ${y}T480 ${y}V360H0Z`, 'blue') +
    k.path(k.d`M0 ${y + 28}Q119 ${y + 61} 240 ${y + 35}T480 ${y + 38}V360H0Z`, 'teal') +
    repeat(9, (i) =>
      k.at(
        51 + (i % 3) * 165 + k.swing(t, 2, i * 0.22) * 13,
        y + 20 + 44 * Math.floor(i / 3) + 5 * k.swing(t, 2, i / 6),
        k.line('M-29 0q16 8 32-1q17 7 28-2', '#c6fbfe', 4, 0.78)
      )
    )
  );
}

function sunOverSea(rising) {
  return scene(
    rising ? 'sky' : 'dusk',
    (k, t) => {
      const u = k.ramp(t, 0.08, 0.92);
      const y = 68 + 165 * (rising ? 1 - u : u);
      return (
        k.at(0, 0, k.oval(227, y, 178, 164, 'glow') + k.sun(227, y, 63, t), {
          opacity: k.hold(t, 0, 0.15, 0.85, 1),
        }) +
        sea(k, t, 197) +
        repeat(5, (i) =>
          k.oval(226 + k.swing(t, 2, i / 6) * 13, 216 + i * 17, 63 - i * 8, 4, '#ffe596', 0.82)
        ) +
        k.at(
          0,
          0,
          k.arrow(398, rising ? 205 : 61, 398, rising ? 63 : 205, {
            tone: rising ? 'orange' : 'paper',
            width: 13,
          }),
          { opacity: 0.93 }
        ) +
        k.line('M27 109q14-12 28 1q14-15 29-8M88 78q10-8 22 3q7-11 20-6', 'navy', 5)
      );
    },
    rising ? 0.535 : 0.546,
    5200,
    0
  );
}

function pool(deep) {
  return scene(
    'sky',
    (k, t) => {
      const surface = deep ? 107 : 232;
      const submarine = k.at(
        191 + 21 * k.swing(t),
        215 + 9 * k.swing(t, 2),
        k.line('M-3-31v-29h29', 'navy', 15) +
          box(k, 23, -60, 12, 25, 'gold') +
          k.path('M-70-8L-111-33V27L-70 11Z', 'coral') +
          relief(k, k.pill(0, 0, 171, 86, 43), 'gold', 7) +
          [-35, 24]
            .map(
              (x) =>
                k.oval(x, 0, 22, 22, 'navy') +
                k.oval(x, 0, 16, 16, 'sky') +
                k.line(k.d`M${x - 8} -3l7-7`, 'paper', 5)
            )
            .join('')
      );
      return (
        k.sun(394, 49, 22, t) +
        (deep ? '' : fox(k, t, 220, 283 + 4 * k.swing(t), 1.28, { shirt: 'red', arm: -52 })) +
        k.at(0, 0, sea(k, t, surface), { opacity: deep ? 1 : 0.67 }) +
        (deep ? submarine : '') +
        k.path('M0 298Q231 268 480 297V360H0Z', 'cream') +
        k.line('M46 306l13-4M352 320h30M88 327h18', '#cb8c49', 6) +
        measure(k, 348, (290 + surface) / 2, 264 - surface, 90) +
        (deep
          ? repeat(4, (i) => {
              const a = k.after(t, i / 4);
              return k.oval(
                292 + 16 * k.swing(a),
                213 - 88 * a,
                10 - 5 * a,
                10 - 5 * a,
                'paper',
                0.83 * (1 - a) * k.ramp(a, 0, 0.09)
              );
            })
          : '')
      );
    },
    0.48,
    4600,
    0
  );
}

function crossing(wide) {
  return scene('butter', (k, t) => {
    const gap = wide ? 257 : 97;
    const left = 240 - gap / 2;
    const walk = k.swing(t, 3);
    return (
      k.path(k.d`M${left} 80h${gap}L${480 - left + 82} 360H${left - 82}Z`, 'cream') +
      fox(k, t, wide ? 240 : 235, 290 + 6 * walk, wide ? 1.09 : 0.67, {
        mood: wide ? 'joy' : 'oh',
        step: walk,
      }) +
      [0, 1]
        .map((side) =>
          k.at(
            side ? 480 : 0,
            0,
            box(k, left / 2 - 2, 175, left + 5, 234, side ? 'coral' : 'teal') +
              repeat(
                2,
                (i) =>
                  box(k, left - 62, 112 + 94 * i, 64, 69, 'paper', 6) +
                  box(k, left - 62, 112 + 94 * i, 55, 59, 'sky', 5) +
                  k.line(
                    k.d`M${left - 62} ${83 + 94 * i}v58M${left - 89} ${112 + 94 * i}h54`,
                    '#ffffff',
                    5
                  )
              ) +
              box(k, left / 2 - 3, 60, left + 26, 26, 'navy', 8),
            { sx: side ? -1 : 1 }
          )
        )
        .join('') +
      measure(k, 240, 74, gap - 16)
    );
  });
}

function hillside(k, t) {
  return (
    k.path('M-15 333L111 114Q131 83 152 116L258 311Z', '#699bb8') +
    k.path('M75 174L112 113Q131 82 153 117L189 176L142 157L121 176L111 156Z', 'paper') +
    k.path('M101 324L261 81Q280 52 302 84L462 321Z', 'teal') +
    k.path('M280 69L283 308L463 321L301 82Q289 65 280 69Z', '#215c79', 0.45) +
    k.path('M206 165L262 81Q280 52 302 84L349 155L307 142L276 169L251 143Z', 'paper') +
    k.path('M-10 267Q95 238 297 301L492 260V360H-10Z', 'leaf') +
    tree(k, 86, 320, 0.82) +
    tree(k, 385, 316, 0.62) +
    pennant(k, t, 279, 79, 59)
  );
}

function map(k, t) {
  return k.at(
    0,
    0,
    k.shadow(240, 307, 216) +
      k.path('M41 78L178 47L302 74L438 42V271L302 307L178 274L41 305Z', 'paper') +
      k.path('M56 89L178 62L302 89L424 59V259L302 290L178 259L56 286Z', '#bada8c') +
      k.path('M56 144Q126 109 211 187Q316 273 424 180V260L302 290L178 259L56 286Z', 'sky') +
      k.path('M178 47L302 74V307L178 274Z', '#42765c', 0.16) +
      tree(k, 105, 143, 0.4) +
      tree(k, 137, 135, 0.33) +
      cabin(k, 362, 157, 0.45) +
      k.line(
        'M79 235l21-12m17-10l20-9m20-8l24-4m22 0l17 3m22 3l20-1m20-5l22-9m15-9l17-10',
        'red',
        6
      ) +
      k.sparkle(382, 230, 14 * k.beat(t, 0.22, 0.71))
  );
}

export const pictures = {
  'na zewnątrz': scene(
    'sky',
    (k, t) =>
      meadow(k) +
      cabin(k, 329, 264, 1.34) +
      k.shadow(122, 299, 111) +
      k.at(
        128,
        192,
        k.line('M0-78V90Q0 125 24 105', 'navy', 9) +
          relief(
            k,
            'M-108-7Q-84-83 0-82Q84-83 108-7Q73-27 53 0Q0-25-53 0Q-72-24-108-7Z',
            'coral',
            6
          ) +
          k.path('M-53 0Q-36-80 0-82Q41-73 53 0Q0-25-53 0Z', 'gold'),
        { angle: -9 + 3 * k.swing(t) }
      ) +
      k.rain(t, { count: 27, ground: 294, tone: '#457cba' }) +
      k.arrow(282, 64, 158, 65, { tone: 'navy', bend: -29, width: 11 })
  ),
  'w środku': scene('peach', (k, t) => {
    const inside = k.hold(t, 0.07, 0.39, 0.69, 0.97);
    return (
      carton(
        k,
        240,
        222,
        1.54,
        1,
        k.bird(8, 20 - 43 * inside, 92, { tone: 'sky', wing: k.beat(t, 0.4, 0.7), open: inside })
      ) + k.arrow(105, 37, 156, 111 + 7 * k.swing(t), { tone: 'red', width: 10, bend: 19 })
    );
  }),
  'na górze': scene(
    'lilac',
    (k, t) =>
      repeat(
        4,
        (i) =>
          box(k, 251, 79 + i * 68, 215, 56, 'cream') +
          box(k, 274, 80 + i * 68, 54, 49, i ? 'wood' : 'pine', 5) +
          k.oval(292, 85 + 68 * i, 4, 4, 'gold')
      ) +
      k.at(203, 76, key(k, t), { scale: 0.68, angle: -30 + 6 * k.swing(t) }) +
      k.arrow(87, 287, 87, 64, { tone: 'navy', width: 15 }) +
      k.sparkle(180, 51, 14 + 4 * k.swing(t, 2))
  ),
  'na dole': scene(
    'mint',
    (k, t) =>
      k.shadow(255, 317, 153) +
      relief(k, k.pill(258, 176, 238, 285, 14), 'paper', 8) +
      repeat(6, (i) => box(k, 247, 72 + 28 * i, i % 2 ? 174 : 149, 9, 'steel')) +
      k.line('M162 278h184', '#a5b7ba', 5) +
      k.line('M186 272Q202 216 209 260T245 249Q248 281 270 263T312 267', 'blue', 6) +
      k.arrow(85, 65, 85, 269 + 6 * k.swing(t, 2), { tone: 'red', width: 15 })
  ),
  naprzeciwko: scene(
    'sky',
    (k, t) =>
      meadow(k) +
      k.path('M199 167H285L320 360H161Z', 'steel') +
      cabin(k, 107, 278, 0.94) +
      cabin(k, 372, 278, 0.94, 'blue') +
      k.arrow(133, 75, 346, 75, { tone: 'navy', width: 10 }) +
      k.arrow(347, 105, 134, 105, { tone: 'navy', width: 10 }) +
      k.bird(185, 313, 72, { tone: 'plum', wing: k.beat(t, 0.1, 0.56) }) +
      tree(k, 433, 327, 0.73)
  ),
  wokół: scene(
    'mint',
    (k, t) => {
      const x = 239 + 172 * k.swing(t, 1, 0.25),
        y = 231 + 83 * k.swing(t);
      const walker = fox(k, t, x, y, 0.53, {
        look: -2 * k.swing(t),
        head: 6 * k.swing(t),
        step: k.swing(t, 6),
      });
      return (
        k.oval(239, 235, 195, 103, 'cream') +
        k.oval(239, 235, 128, 62, 'leaf') +
        (t > 0.5 ? walker : '') +
        cabin(k, 239, 250, 1.1) +
        k.arrow(53, 155, 152, 64, { tone: 'pine', bend: 36, width: 10 }) +
        (t <= 0.5 ? walker : '')
      );
    },
    0.25,
    5600
  ),
  pomiędzy: scene(
    'lilac',
    (k, t) =>
      k.shadow(232, 299, 226) +
      fox(k, t, 242, 295, 1.12, { mood: 'oh', lean: 5 * k.swing(t) }) +
      backpack(k, 98, 198, 1.65, -4, 'blue') +
      backpack(k, 380, 199, 1.62, 4, 'coral') +
      k.arrow(236, 28, 236, 76, { tone: 'navy', width: 10 })
  ),
  wzdłuż: scene(
    'sky',
    (k, t) =>
      k.sun(399, 62, 27, t) +
      sea(k, t, 131) +
      k.path('M0 179Q117 273 480 235V360H0Z', 'cream') +
      repeat(5, (i) =>
        k.at(
          51 + 95 * i,
          188 + 13 * i,
          k.line('M0 0v59', 'wood', 5) +
            k.path('M-45 0Q0-69 45 0Z', i % 2 ? 'coral' : 'teal') +
            k.path('M-18 0Q0-69 18 0Z', 'paper') +
            k.oval(0, 61, 36, 6, '#c47748', 0.42),
          { scale: 0.8, angle: 4 * k.swing(t, 2, i / 8) }
        )
      ) +
      k.arrow(64, 294, 391, 321, { tone: 'orange', bend: -12, width: 10 })
  ),
  'z tyłu': scene(
    'butter',
    (k, t) =>
      fox(k, t, 208, 239, 1.07, { head: -8, lean: -13 }) +
      van(k, 249, 308, 1.34, 0, { tone: 'blue' }) +
      k.arrow(49, 62, 107, 103 + 7 * k.swing(t), { tone: 'red', width: 12 })
  ),
  róg: scene(
    'sky',
    (k, t) =>
      meadow(k) +
      k.line('M-20 301H342V38', '#627589', 102) +
      k.line('M5 300h60m20 0h63m21 0h63m114-78v-56m0-31V86', '#ffefc2', 7) +
      cabin(k, 177, 243, 1.21, 'orange') +
      box(k, 176, 191, 169, 74, 'navy') +
      repeat(7, (i) => box(k, 96 + i * 26, 153, 26, 32, i % 2 ? 'coral' : 'paper', 7)) +
      bun(k, 172, 196, 0.4) +
      pin(k, 348, 287 + 9 * k.swing(t), 1.25)
  ),
  kierunek: scene(
    'butter',
    (k, t) =>
      k.oval(241, 288, 212, 51, 'shade', 0.6) +
      marker(k, 238, 311, 1.73 + 0.03 * k.swing(t), 'teal') +
      k.at(
        234,
        221,
        k.path('M65-22H-48L-80 0L-48 24H65Z', 'coral') +
          k.line('M36 0H-48M-31-13L-48 0L-31 13', '#fff8e4', 7),
        { scale: 1.36, angle: -6 }
      ) +
      k.sparkle(377, 99, 19 * k.beat(t, 0.38, 0.77))
  ),
  odległość: scene(
    'mint',
    (k, t) =>
      cabin(k, 87, 242, 0.81) +
      cabin(k, 396, 242, 0.76, 'plum') +
      paws(k, 79, 269, 405, 269, 9) +
      measure(k, 240, 318, 315) +
      k.arrow(160, 77, 320, 77, { width: 11, tone: 'blue', bend: 14 * k.swing(t) })
  ),
  gdzieś: scene(
    'butter',
    (k, t) =>
      map(k, t) + pin(k, 211 + 78 * k.swing(t), 220, 1.19, 'red', k.question(0, 0, 12, 'navy'))
  ),
  nigdzie: scene(
    'rose',
    (k, t) =>
      k.shadow(269, 314, 162) +
      fox(k, t, 206, 309, 1.4, { mood: 'sleep', head: 4 * k.swing(t) }) +
      k.at(359, 262, hot(k, t), { scale: 0.82 }) +
      k.thought(379, 100, 154, 109, van(k, 0, 31, 0.45, t) + k.cross(0, 0, 48), { to: [321, 184] })
  ),
  wszędzie: scene(
    'lilac',
    (k, t) =>
      map(k, t) +
      repeat(7, (i) =>
        pin(
          k,
          [89, 148, 212, 279, 338, 393, 233][i],
          [236, 177, 127, 245, 191, 246, 229][i] + 6 * k.swing(t, 2, i / 5),
          0.67,
          i % 2 ? 'red' : 'plum'
        )
      )
  ),
  stąd: scene(
    'mint',
    (k, t) =>
      map(k, t) +
      pin(k, 91, 224, 1.14) +
      k.oval(93, 232, 38, 12, 'glow') +
      k.arrow(135, 148, 292, 110, {
        tone: 'navy',
        bend: 51,
        width: 11,
        grow: k.hold(t, 0.04, 0.43, 0.84, 0.97),
      })
  ),
  dokąd: scene(
    'sky',
    (k, t) =>
      hillside(k, t) +
      marker(k, 130, 287, 1.26) +
      k.speech(361, 99, 146, 112, k.question(0, 0, 32 + 3 * k.swing(t), 'red'), {
        to: [243, 141],
      }) +
      paws(k, 199, 313, 296, 235, 4)
  ),
  tędy: scene(
    'peach',
    (k, t) =>
      k.door(347, 295, 248, { open: 1, room: 'day', tone: 'blue', flip: true }) +
      k.arrow(110, 95, 297, 100, { bend: 24, tone: 'teal', width: 13 }) +
      k.hand(267 + 18 * k.swing(t), 194, 128, { angle: 81, whose: 'rudek' })
  ),
  wschód: sunOverSea(true),
  zachód: sunOverSea(false),
  głęboki: pool(true),
  płytki: pool(false),
  wysokość: scene('sky', (k, t) => hillside(k, t) + measure(k, 438, 180, 254, 90)),
  szeroki: crossing(true),
  wąski: crossing(false),
  'znajdować się': scene(
    'sky',
    (k, t) =>
      meadow(k) +
      tree(k, 415, 277, 1.36) +
      tree(k, 68, 263, 0.96) +
      cabin(k, 240, 294, 1.03) +
      pin(k, 240, 111 + k.swing(t) * 8, 0.93) +
      k.oval(240, 305, 125, 17, 'glow', 0.7)
  ),
  wieś: scene(
    'sky',
    (k, t) =>
      k.sun(358, 79, 41, t) +
      meadow(k, true) +
      tree(k, 52, 219, 0.93) +
      cabin(k, 165, 233, 0.93) +
      cabin(k, 303, 211, 0.71, 'wood') +
      tree(k, 435, 241, 1.16) +
      repeat(5, (i) => box(k, 51 + i * 35, 284, 17, 70, 'paper', 4)) +
      box(k, 113, 282, 181, 17, 'cream', 6) +
      k.bird(340, 304, 96, {
        tone: 'coral',
        wing: k.beat(t, 0.36, 0.71),
        open: k.beat(t, 0.25, 0.56),
      })
  ),
};
