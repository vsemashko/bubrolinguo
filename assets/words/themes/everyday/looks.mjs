import { box, repeat, relief, scene, cat, shine } from './stage.mjs';
import { mirror } from './furniture.mjs';
import { shirt, pants, jacket, glasses, shoe, sock, button } from './wardrobe.mjs';
import { hanger } from './home.mjs';
import { comb, stain } from './chores.mjs';

export function gem(k, x, y, scale, tone = 'teal', angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-49-9L-25-38H25L49-9L0 41Z', tone, 4) +
      k.path('M-49-9H49L25-38H-25Z', '#fffaf6', 0.35) +
      k.path('M-19-9L0 41L18-9Z', '#ffffff', 0.31) +
      k.path('M-25-38H-4L-19-9H-49Z', '#fff4d8', 0.49) +
      k.line('M-46-10H46M-1-36L-19-10L-1 35M-1-36L17-10L-1 35', '#fff4cb', 3, 0.82),
    { angle, scale }
  );
}

export function ring(k, x, y, scale, t, angle = 0) {
  return k.at(
    x,
    y,
    k.line(k.disc(4, 4, 82), '#ad5a1b', 29) +
      k.line(k.disc(0, 0, 82), 'gold', 24) +
      shine(k, -58, -58, -3, 1.26) +
      k.path('M-52-108L-25-72H25L52-108Z', 'gold') +
      gem(k, 0, -118, 1.12, 'sky') +
      k.sparkle(48, -129, 21 * k.beat(t, 0.17, 0.61)),
    { angle, scale }
  );
}

export function necklace(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.line('M-147-119Q-126 43 0 64Q122 43 147-119', '#9c5e19', 7) +
      repeat(21, (i) => {
        const u = i / 20;
        const side = u < 0.5 ? -1 : 1;
        const a = 1 - Math.abs(2 * u - 1);
        return k.oval(
          side * (147 * (1 - a) ** 2 + 252 * a * (1 - a)),
          -119 * (1 - a) ** 2 + 86 * a * (1 - a) + 64 * a * a,
          9,
          10,
          'gold'
        );
      }) +
      k.at(
        0,
        56,
        k.line('M0 0v41', 'gold', 11) +
          gem(k, 0, 86, 1.23, 'teal') +
          k.sparkle(-24, 66, 21 * k.beat(t, 0.12, 0.47)),
        { angle: 12 * k.swing(t) }
      ),
    { scale }
  );
}

function earring(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.line('M-32-82Q-30-141 2-137Q43-134 5-46', '#a25722', 10) +
      k.line('M-34-84Q-30-144 2-140Q40-137 2-48', 'gold', 7) +
      k.oval(0, -59, 17, 17, 'gold') +
      k.at(
        0,
        -48,
        k.line('M0 0C-109 108-23 160 0 155C35 160 106 108 0 0Z', 'gold', 16) +
          gem(k, 0, 98, 0.87, 'plum') +
          k.sparkle(-15, 83, 15 * k.beat(t, 0.26, 0.65)),
        { angle: 9 * k.swing(t, 2) }
      ),
    { scale }
  );
}

function coat(k, t) {
  const turn = 4 * k.swing(t);
  return (
    k.shadow(236, 320, 160) +
    k.at(237, 70, hanger(k, 0, 17, 0.54) + jacket(k, 0, 111, 0.95, 'teal', 0, true), {
      angle: turn,
    })
  );
}

function glove(k, t) {
  const flex = k.swing(t, 2);
  return (
    k.shadow(236, 303, 144) +
    k.at(
      242,
      176,
      [-62, -20, 22, 63]
        .map((x, i) =>
          k.at(
            x,
            0,
            relief(
              k,
              k.pill(0, [-54, -71, -59, -42][i], 42, [137, 154, 143, 120][i], 21),
              'coral',
              6
            ) + k.line(k.d`M-9 ${[-94, -117, -102, -77][i]}v51`, '#ffa985', 6),
            { angle: (i - 1.6) * (7 + 3 * flex) }
          )
        )
        .join('') +
        k.at(-60, 66, relief(k, k.pill(0, -48, 55, 123, 26), 'coral', 6), {
          angle: -47 + 9 * flex,
        }) +
        k.path('M-83-19Q-1-29 86-11Q90 60 51 98H-52Q-103 41-83-19Z', 'coral') +
        box(k, 0, 106, 144, 43, 'paper', 13) +
        repeat(8, (i) => box(k, -57 + i * 16, 105, 6, 36, '#edc399', 3)) +
        k.heart(1, 33, 32, 'paper'),
      { angle: 16 + 2 * flex }
    )
  );
}

function pocket(k, t) {
  const reveal = k.hold(t, 0.1, 0.39, 0.7, 0.96);
  return (
    relief(k, k.pill(238, 172, 349, 315, 30), 'blue', 7) +
    k.line('M87 33V312M391 33V312', '#ecc18b', 6) +
    k.at(
      243,
      192 - 121 * reveal,
      relief(k, k.pill(0, 0, 191, 91, 9), 'leaf', 6) +
        k.line(k.pill(0, 0, 169, 66, 6), '#b2eba0', 4) +
        k.oval(0, 0, 43, 35, 'pine') +
        k.write('20', 0, 0, 32, '#fefad7'),
      { angle: -9 }
    ) +
    relief(k, 'M112 109H365V245L237 299L112 245Z', 'navy', 5) +
    k.line('M124 126H351V234L237 283L125 234Z', '#ecbc73', 4) +
    k.line('M126 135H349', '#efc17d', 4) +
    k.line('M129 180Q207 172 238 218Q264 178 345 180', '#f5c984', 6) +
    k.sparkle(328, 74, 15 * k.beat(t, 0.27, 0.61))
  );
}

function sewing(k, t) {
  const sew = k.hold(t, 0.06, 0.44, 0.68, 0.93);
  return (
    k.at(
      215,
      195,
      relief(k, k.pill(0, 0, 281, 265, 14), 'teal', 9) +
        k.line('M-112-132V132M106-132V132', '#defad8', 5) +
        repeat(12, (i) => k.line(k.d`M-98 ${-121 + 21 * i}v8M92 ${-121 + 21 * i}v8`, 'cream', 4)),
      { angle: -9 }
    ) +
    button(k, 198, 195, 98, 'gold') +
    k.line('M173 171l48 48', '#fbf7da', 9) +
    k.line(
      k.d`M176 218L${179 + 39 * sew} ${214 - 42 * sew}Q${288 + 48 * sew} 280 ${320 + 78 * (1 - sew)} ${57 - 46 * (1 - sew)}`,
      '#fffdf9',
      7
    ) +
    k.at(
      221 + 78 * (1 - sew),
      170 - 46 * (1 - sew),
      k.line('M0 0L91-103', '#3d4a61', 9) +
        k.line('M0 0L90-104', 'steel', 5) +
        k.line('M81-94Q103-133 104-117Q104-110 85-91', 'steel', 6)
    )
  );
}

function belt(k, t) {
  const pull = 41 * k.beat(t, 0.17, 0.7);
  return (
    k.shadow(233, 285, 188) +
    k.oval(229, 161, 188, 82, '#724531') +
    k.oval(228, 151, 154, 51, 'cream') +
    k.at(
      0,
      0,
      k.path('M41 152Q232 229 417 152V244Q235 320 41 244Z', 'wood') +
        k.line('M49 172Q231 245 406 172M49 229Q232 303 406 229', '#ffdca8', 5)
    ) +
    k.at(
      243 - pull,
      232,
      k.path('M-79-32H166L191 0L166 32H-79Z', '#904b2b') +
        repeat(5, (i) => k.oval(146 - i * 29, 0, 6, 7, '#3b1a14'))
    ) +
    k.line(k.pill(164, 227, 130, 95, 16), '#a26326', 20) +
    k.line(k.pill(161, 222, 130, 95, 16), 'gold', 16) +
    k.line('M163 225H232', 'gold', 12) +
    k.sparkle(109, 184, 15 * k.beat(t, 0.09, 0.52))
  );
}

function heel(k, t) {
  return (
    k.shadow(250, 283, 189) +
    k.at(
      227,
      177,
      k.path(
        'M-130-74Q-79-91-30-65C44-20 23 43 94 32Q153 30 180 72Q110 121 46 95Q-32-18-88 5L-97 97H-114Z',
        'wine'
      ) +
        k.path(
          'M-126-87Q-91-148-25-87Q13-13 68 19Q123 12 171 62Q122 95 51 84C-19-27-112-14-127 31Z',
          'red'
        ) +
        k.path('M-91-90Q-19-102 5-19L54 33Q26 42 13 27Q-48-50-91-48Z', 'cream') +
        k.line('M103 39L141 52', '#ffaf9f', 8) +
        box(k, -106, 96, 26, 10, 'navy', 3),
      { angle: 2 * k.swing(t, 2) }
    ) +
    k.arrow(39, 146, 101, 220, { width: 11, tone: 'blue' })
  );
}

function skirt(k, t) {
  const turn = 6 * k.swing(t, 2);
  return (
    k.shadow(240, 302, 163) +
    k.at(
      239,
      58,
      relief(
        k,
        'M-77-3H77Q89 90 164 203Q139 226 106 212Q74 242 28 222Q-6 249-46 222Q-89 237-119 213Q-151 216-168 192Q-98 104-77-3Z',
        'plum',
        9
      ) +
        k.path(
          'M-54 15Q-73 149-119 212Q-91 242-48 223Q-37 108-54 15ZM37 15Q0 183 28 222Q70 242 106 212Q49 103 37 15Z',
          '#754492'
        ) +
        k.line('M-68 21Q-86 145-122 185M-10 34L-13 203M62 43Q82 127 129 191', '#c1a8e1', 7, 0.8) +
        box(k, 0, 0, 167, 42, 'navy') +
        k.oval(0, 0, 10, 10, 'gold'),
      { angle: turn }
    )
  );
}

function style(k, t) {
  const sweep = 8 * k.swing(t, 2);
  return (
    cat(k, t, 225, 222, 1.28, { angle: 0 }) +
    k.at(
      224,
      111,
      k.path(
        'M-108 32C-183-69-27-91-36-66C5-128 113-90 100-31C169-2 90 69 37 43Q-16 58-43 19Q-75 56-108 32Z',
        '#6e3626'
      ) + k.line('M-104 9Q-100-38-50-32M-36 6Q-37-56 34-51Q68-42 64-16Q48 14 29-8', '#c07d47', 12),
      { angle: sweep }
    ) +
    comb(k, 372, 179, 0.59, 61 + sweep, 'teal')
  );
}

function facialHair(k, t, beard = true) {
  const twitch = 3 * k.swing(t, 3);
  return (
    cat(k, t, 238, 167, 1.35, { angle: 0 }) +
    (beard
      ? k.at(
          238,
          212,
          relief(
            k,
            'M-107-28Q-71-8-50 13Q0-9 54 11Q78-18 105-33Q105 28 88 60Q71 84 54 73Q20 114 0 107Q-50 108-64 76Q-96 80-106 32Z',
            'wood',
            8
          ) + k.line('M-70 18Q-63 49-40 52M-11 38Q-22 60-7 78M43 32Q51 49 34 62', '#e6b16e', 7),
          { angle: twitch }
        )
      : '') +
    k.at(
      239,
      188,
      [-1, 1]
        .map((s) =>
          k.at(
            0,
            0,
            k.path('M0 3Q19-9 42-2Q73 22 97 5Q90 26 70 35Q39 47 0 19Z', '#662f21') +
              k.line('M14 7Q28 0 44 12', '#b26334', 6),
            { sx: s, angle: s * twitch }
          )
        )
        .join('')
    )
  );
}

function shave(k, t) {
  const clean = k.hold(t, 0.07, 0.67, 0.8, 1);
  const x = 129 + 181 * clean;
  const y = 212 + 32 * Math.sin(clean * Math.PI);
  return (
    k.path('M92 360V294Q95 215 210 214Q325 212 330 294V360Z', 'teal') +
    k.path('M151 247L212 302L266 246Z', 'cream') +
    cat(k, t, 214, 164, 1.31, { angle: 0 }) +
    repeat(10, (i) => {
      const size = 1 - k.ramp(clean, (i - 1) / 10, (i + 1) / 10);
      return k.at(
        123 + i * 20,
        201 + 35 * Math.sin(i / 3),
        k.oval(1, 4, 27, 29, '#cce8ec') +
          k.oval(-1, -1, 26, 27, 'paper') +
          k.oval(-7, -8, 11, 8, '#ffffff'),
        { scale: size }
      );
    }) +
    k.at(
      x,
      y,
      box(k, 0, 45, 24, 97, 'navy') +
        box(k, 0, 0, 89, 43, 'teal', 12) +
        k.line('M-34-8h68M-34 5h68', 'steel', 6) +
        k.line('M-18-9h19', '#fffdf7', 4),
      { angle: -25 }
    ) +
    k.line(k.d`M324 337Q359 268 ${x + 30} ${y + 65}`, 'teal', 52) +
    k.oval(x + 27, y + 62, 31, 31, 'orange') +
    k.at(x + 28, y + 62, k.line('M-25-10L-7-6M-27 4L-8 9', '#a45423', 4), { angle: -36 }) +
    k.sparkle(100, 185, 17 * k.beat(t, 0.32, 0.69))
  );
}

function paws(k, x, y, span, radius = 16) {
  return [-1, 1]
    .map((side) =>
      k.at(
        x + side * span,
        y,
        k.oval(0, 0, radius, radius * 1.14, 'orange') +
          k.line('M-6 7L-4 14M3 9L5 15', '#a95829', 2.4),
        { sx: side }
      )
    )
    .join('');
}

function scarf(k, t) {
  const tail = 9 * k.swing(t);
  const end = (x, angle) =>
    k.at(
      x,
      115,
      box(k, 0, 72, 83, 191, 'coral') +
        k.line('M-40 114H40M-40 139H40', '#ffebac', 13) +
        repeat(6, (i) => k.line(k.d`M${-35 + i * 14} 165v22`, 'wine', 7)),
      { angle }
    );
  return (
    k.oval(241, 114, 140, 68, 'wine') +
    k.oval(240, 106, 95, 34, 'cream') +
    end(261, -18 + tail) +
    end(186, 11 - tail) +
    relief(k, 'M102 95Q222 161 382 93L360 167Q255 219 117 165Z', 'coral', 8) +
    k.line('M128 121Q245 171 356 120', '#ffdb90', 10) +
    box(k, 254, 147, 73, 91, 'red', 19)
  );
}

export const pictures = {
  płaszcz: scene('peach', coat),
  rękawiczka: scene('sky', glove),
  bielizna: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 283, 166) +
      k.at(
        235,
        163,
        relief(k, 'M-154-62H154L145 11Q64-6 43 96H-43Q-52 17-149 10Z', 'blue', 9) +
          box(k, 0, -65, 313, 39, 'paper') +
          k.line('M-144-61H146', 'teal', 6) +
          k.line('M-139 0Q-50 4-36 86M136 2Q54-6 31 85', '#ffeda9', 12),
        { angle: 5 * k.swing(t) }
      )
  ),
  garnitur: scene(
    'butter',
    (k, t) =>
      pants(k, 307, 211, 0.92, 'navy') +
      jacket(k, 178, 155, 1.03, 'navy', -5 + 2 * k.swing(t)) +
      k.sparkle(261, 113, 18 * k.beat(t, 0.13, 0.62))
  ),
  kieszeń: scene('peach', pocket),
  guzik: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 293, 151) +
      k.at(244, 161, button(k, 0, 0, 122, 'coral', true), { angle: 17 * k.swing(t) }) +
      k.sparkle(149, 88, 17 * k.beat(t, 0.22, 0.52))
  ),
  pasek: scene('sky', belt),
  obcas: scene('mint', heel),
  spódnica: scene('rose', skirt),
  plama: scene(
    'butter',
    (k, t) =>
      shirt(k, 236, 176, 1.39, 'paper', 5, stain(k, 17, 4, 0.78, '#842964')) +
      k.arrow(394, 79, 312, 148, { tone: 'coral', width: 10, grow: 0.86 + 0.14 * k.swing(t, 2) })
  ),
  przyszyć: scene('sky', sewing, 0.35),
  'przebrać się': scene(
    'butter',
    (k, t) =>
      jacket(k, 116, 172, 0.72, 'navy', -6) +
      shirt(k, 365, 182, 0.73, 'coral', 6) +
      k.arrow(178, 84, 301, 84, {
        width: 10,
        tone: 'teal',
        bend: 47,
        grow: k.hold(t, 0.05, 0.36, 0.75, 0.99),
      }) +
      k.arrow(300, 271, 175, 271, {
        width: 10,
        tone: 'blue',
        bend: 37,
        grow: k.hold(t, 0.25, 0.58, 0.77, 0.99),
      })
  ),
  modny: scene(
    'lilac',
    (k, t) =>
      jacket(k, 239, 342, 1.19, 'navy') +
      k.at(
        237,
        251,
        k.path('M-57-17L-8 1L-50 36ZM52-22L8 4L53 36Z', 'coral') + k.oval(0, 9, 15, 14, 'red')
      ) +
      cat(k, t, 238, 176, 1.33) +
      glasses(k, 237, 148, 0.8, -7 + 3 * k.swing(t), true, 'coral') +
      k.at(
        243,
        64,
        box(k, 0, 1, 159, 72, 'navy', 28) +
          box(k, 0, 20, 161, 14, 'coral') +
          box(k, 0, 38, 227, 21, 'navy'),
        { angle: -8 }
      ) +
      k.sparkle(315, 133, 18 * k.beat(t, 0.25, 0.64))
  ),
  luźny: scene('sky', (k, t) => {
    const stretch = 1 + 0.048 * k.swing(t, 2);
    return (
      k.shadow(240, 320, 118) +
      paws(k, 240, 311, 23, 17) +
      pants(k, 240, 252, 0.49, 'navy') +
      k.at(240, 185, paws(k, 0, 4, 158, 20) + shirt(k, 0, 0, 1.23, 'teal'), { sx: stretch }) +
      cat(k, t, 240, 99, 0.75, { mood: 'joy', angle: 3 * k.swing(t) }) +
      k.arrow(180, 249, 80 - 9 * k.swing(t, 2), 249, { width: 9, tone: 'navy' }) +
      k.arrow(300, 249, 400 + 9 * k.swing(t, 2), 249, { width: 9, tone: 'navy' })
    );
  }),
  ciasny: scene(
    'rose',
    (k, t) =>
      k.shadow(237, 271, 159) +
      shoe(k, 236, 191, 1.27, 'plum', 4 * k.swing(t, 3)) +
      k.arrow(39, 90, 127, 162, { width: 11, tone: 'red' }) +
      k.arrow(431, 105, 348, 177, { width: 11, tone: 'red' })
  ),
  'w kratkę': scene('peach', (k, t) =>
    shirt(
      k,
      236,
      183,
      1.39,
      'red',
      4 * k.swing(t),
      k.clip(
        'M-48-89L-92-78L-136-22L-96 12L-70-11V87H70V-12L95 13L137-20L92-78L46-90Q7-21-48-89Z',
        repeat(9, (i) => box(k, -115 + 29 * i, 0, 12, 189, 'navy', 2, 0.58)) +
          repeat(7, (i) => box(k, 0, -76 + i * 27, 285, 13, 'navy', 1, 0.6)) +
          k.line('M-40-91V88M46-91V88M-105-87V20M103-87V20M-70 39H70M-137-27H136', '#ffefcc', 3)
      )
    )
  ),
  fryzura: scene('mint', style),
  broda: scene('butter', (k, t) => facialHair(k, t)),
  wąsy: scene(
    'sky',
    (k, t) => facialHair(k, t, false) + k.arrow(238, 321, 240, 235, { width: 10, tone: 'coral' })
  ),
  okulary: scene(
    'peach',
    (k, t) =>
      k.shadow(242, 270, 178) +
      glasses(k, 239, 182, 1.21, -6 + 4 * k.swing(t)) +
      k.sparkle(122, 164, 22 * k.beat(t, 0.15, 0.57))
  ),
  biżuteria: scene(
    'lilac',
    (k, t) =>
      box(k, 240, 177, 391, 265, 'navy', 22) +
      ring(k, 139, 220, 0.69, t, -14) +
      earring(k, 344, 180, 0.69, k.after(t, 0.25)) +
      necklace(k, 228, 109, 0.38, t)
  ),
  szczupły: scene('mint', (k, t) => {
    const bounce = 6 * k.swing(t, 2);
    return (
      k.shadow(243, 318, 90) +
      k.oval(207, 309, 24, 13, '#6d4532') +
      k.oval(268, 309, 24, 13, '#6d4532') +
      pants(k, 238, 244, 0.55, 'navy') +
      [-1, 1]
        .map((s) => k.at(238, 164, k.line(k.d`M68-8L${72 + bounce} 40`, 'orange', 20), { sx: s }))
        .join('') +
      paws(k, 238, 207, 72 + bounce, 13) +
      shirt(k, 238, 158, 0.59, 'teal') +
      cat(k, t, 238, 97, 0.62, { angle: 2 * k.swing(t) }) +
      k.arrow(50, 174, 128 + bounce, 174, { tone: 'blue', width: 10 }) +
      k.arrow(426, 174, 348 - bounce, 174, { tone: 'blue', width: 10 })
    );
  }),
  'golić się': scene('mint', shave),
  wygląd: scene(
    'rose',
    (k, t) =>
      mirror(
        k,
        270,
        179,
        0.96,
        t,
        k.clip(
          k.disc(0, 0, 112),
          jacket(k, -5, 59, 0.63, 'navy') + cat(k, t, -1, -43, 0.66, { angle: 9 * k.swing(t) })
        )
      ) + comb(k, 123, 234, 0.61, -51, 'teal')
  ),
  rękaw: scene(
    'butter',
    (k, t) =>
      shirt(k, 226, 180, 1.28, 'teal', 3 * k.swing(t), '', 'teal') +
      k.at(226, 180, k.path('M70-84L93-78L139-20L97 15L70-9Z', 'coral'), {
        angle: 3 * k.swing(t),
        scale: 1.28,
      }) +
      k.arrow(424, 46, 360, 114, { width: 10, tone: 'navy' })
  ),
  kolczyk: scene('lilac', (k, t) => earring(k, 242, 173, 0.94, t) + k.shadow(251, 319, 99)),
  pierścionek: scene(
    'rose',
    (k, t) => k.shadow(220, 310, 148) + ring(k, 216, 199, 1.06, t, 14 + 4 * k.swing(t))
  ),
  naszyjnik: scene('lilac', (k, t) => necklace(k, 240, 147, 1.01, t)),
  szalik: scene('sky', scarf),
  skarpetka: scene(
    'butter',
    (k, t) => k.shadow(241, 313, 153) + sock(k, 245, 165, 1.13, 'blue', 13 + 7 * k.swing(t))
  ),
  schludny: scene(
    'sky',
    (k, t) =>
      k.shadow(236, 323, 123) +
      k.oval(201, 318, 23, 13, '#492d3f') +
      k.oval(274, 318, 23, 13, '#492d3f') +
      pants(k, 237, 254, 0.54, 'navy') +
      paws(k, 237, 251, 90, 16) +
      jacket(k, 237, 194, 0.7, 'navy') +
      cat(k, t, 237, 99, 0.7, { mood: 'joy', angle: 3 * k.swing(t) }) +
      k.sparkle(117, 123, 24 * k.beat(t, 0.2, 0.64)) +
      k.sparkle(335, 206, 18 * k.beat(t, 0.32, 0.78))
  ),
};
