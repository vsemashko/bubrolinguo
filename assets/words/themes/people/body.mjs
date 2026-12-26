import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, cup, flower, sprig, waves } from './props.mjs';
import { blanket, capsule, pillow } from './medical.mjs';

const skin = '#ffc785';
const dark = '#793b2d';
const ink = '#492131';

/** Two thin rings settle on exactly the part of the body being named. */
function mark(k, t, x, y, r) {
  const pulse = 0.5 + 0.5 * k.swing(t, 2);
  return (
    k.line(k.disc(x, y, r + 3 + 10 * pulse), '#fffdf4', 5, 0.93 - 0.7 * pulse) +
    k.line(k.disc(x, y, r), '#cc3241', 6) +
    k.oval(x, y, r - 3, r - 3, 'coral', 0.15 + 0.08 * pulse)
  );
}

function arm(k, t, part) {
  const swell = k.hold(t, 0.07, 0.39, 0.73, 0.98);
  const bulge = part === 'muscle' ? swell : 0.21;
  const sleeve = part === 'upper' ? 69 : 93;
  const bicep = k.d`M54 152L99 148Q118 ${140 - 18 * bulge} 146 ${137 - 32 * bulge}Q193 ${125 - 72 * bulge} 246 162L281 81L354 105Q341 249 304 274Q259 305 181 269L55 238Z`;
  return (
    k.shadow(237, 299, 163) +
    k.solid(bicep, skin, 11, '#cc6f44') +
    k.path('M-6 125Q30 114 68 137L91 251L-6 253Z', 'teal') +
    k.line(k.d`M${sleeve - 19} 139L${sleeve} 245`, '#297782', 13) +
    k.line(k.d`M${sleeve - 26} 139L${sleeve - 6} 245`, '#77d5cc', 7) +
    k.line('M231 166Q249 182 245 206M276 208Q268 232 270 246', '#da7849', 6, 0.7) +
    k.line(
      k.d`M125 ${165 - 21 * bulge}Q156 ${139 - 43 * bulge} 188 ${149 - 40 * bulge}`,
      '#ffecb0',
      9
    ) +
    k.at(
      318,
      89,
      k.solid('M-48 21Q-61-4-48-33Q-30-62 30-45Q61-38 55 6L34 45L-20 50Z', skin, 6, '#cc794d') +
        repeat(4, (i) =>
          k.at(
            -39 + 22 * i,
            -22 + 3 * Math.abs(i - 1),
            panel(k, 0, 2, 24, 49, '#ca7147', 12) +
              panel(k, -1, -2, 22, 44, skin, 11) +
              k.line('M-6-10Q-4-16 0-15', '#ffeabf', 4),
            { angle: 5 * i - 6 }
          )
        ) +
        k.line('M-42 18Q-28-15 17-5', '#cc7243', 28) +
        k.line('M-44 14Q-28-19 18-9', skin, 23) +
        k.line('M-32-3L-16-9', '#fff0bc', 6) +
        k.line('M9 33Q26 34 31 16', '#d98656', 5),
      { angle: 9 - 8 * bulge + 2 * k.swing(t, 2) }
    ) +
    (part === 'muscle'
      ? k.burst(181, 149, 91, k.span(t, 0.28, 0.63), {
          tone: 'coral',
          from: -0.18,
          to: 0.12,
          count: 6,
        })
      : part === 'upper'
        ? mark(k, t, 163, 197, 58)
        : mark(k, t, 291, 239, 49))
  );
}

/** Continuous contour from wrist to thumb and all four fingers. */
function hand(k, x, y, h, angle = 0) {
  const shape =
    'M-56 520L-51 119Q-52 96-71 77L-128 8C-150-20-128-39-105-24L-78 3Q-69 11-71-9L-84-125C-86-152-53-155-49-130L-37-52Q-33-45-32-54L-38-164C-39-193-4-199-2-168L3-57Q6-47 8-58L15-147C18-173 50-170 49-144L44-50Q44-42 49-46L61-92C68-113 96-104 93-83L84-6Q87 66 66 99Q57 117 61 147L76 520Z';
  return place(
    k,
    x,
    y,
    h / 327,
    k.solid(shape, skin, 8, '#ce7445') +
      k.line(
        'M-65 9Q-25 34-30 78M-42-10Q-4-21 45-7M-2 48Q24 20 57 29M-32 106Q-6 115 33 104',
        '#d98250',
        5,
        0.82
      ) +
      k.line(
        'M-74-118L-68-77M-27-157L-25-109M25-141L24-118M73-80L70-66M-123-13L-107-2',
        '#ffe8ac',
        6,
        0.97
      ) +
      k.line('M-73-89l16-3M-28-102l17-1M23-86l15 1M63-55l12 3', '#e69e60', 4),
    angle
  );
}
function face(k, t, options = {}) {
  const { mouth = 'smile', blush = false, hair = 'wood', shut = false, look = 0 } = options;
  const blink = k.beat(t, 0.22, 0.31) + k.beat(t, 0.77, 0.83);
  const features =
    both(
      (s) =>
        k.at(
          s * 41,
          2,
          shut || blink > 0.6
            ? k.line('M-12 2Q0 14 12 2', ink, 5)
            : k.oval(0, 0, 16, 19, 'paper') +
                k.oval(look, 0, 11, 15, ink) +
                k.oval(look - 4, -6, 5, 5, '#fffefa')
        ) +
        k.oval(s * 65, 26, 18, 11, s > 0 && blush ? '#ef5d5d' : '#f18b74', 0.84) +
        k.at(s * 40, -25, k.line('M-11 0Q2-8 12 0', dark, 6))
    ) +
    k.path('M-4 4Q-4 13-9 19Q-1 26 6 22', '#e7905f') +
    (mouth === 'smile'
      ? k.line('M-23 45Q0 63 23 45', ink, 5)
      : mouth === 'sip'
        ? k.oval(12, 48, 9, 13, ink)
        : k.oval(0, 51, 23, 20 + 6 * k.swing(t, 2), ink));
  return (
    k.oval(0, -29, 112, 102, hair) +
    both((s) => k.oval(102 * s, 8, 19, 26, '#e79560') + k.oval(102 * s, 7, 10, 14, '#da7c59')) +
    k.solid(
      'M-102-36C-102-137 100-143 102-34C110 60 61 88 0 90C-82 87-109 46-102-36Z',
      skin,
      8,
      '#da8058'
    ) +
    k.path(
      'M-102-1C-130-137-27-140 2-126C36-153 136-101 101-3Q106-71 53-83Q22-46-40-54Q-12-67-18-91Q-100-78-102-1Z',
      hair
    ) +
    k.line('M-78-77Q-61-96-39-98', '#ffe9b9', 8, 0.5) +
    features
  );
}

function bust(k, t, x, y, options = {}) {
  const { length = 0, coat = 'teal', tilt = 0, overlay = '', neck = '', ...rest } = options;
  return k.at(
    x,
    y,
    k.path('M-176 257Q-189 155-89 132L-41 114H41L92 131Q185 151 176 257Z', coat) +
      k.path('M-38 53H38Q32 102 53 131Q0 183-53 131Q-30 103-38 53Z', '#dd8653') +
      k.path('M-32 81Q-5 103 29 81L32 124Q3 151-35 124Z', skin) +
      k.line('M-58 126Q0 187 58 126', '#fff6da', 14) +
      k.line('M-128 166Q-111 153-96 152M-72 203V222M78 187L90 214', '#fffef4', 6, 0.32) +
      neck +
      k.at(0, -length, face(k, t, rest) + overlay, { angle: tilt })
  );
}

function organ(k, t, art, name) {
  const pinch = 0.5 + 0.5 * k.swing(t, 3);
  return (
    k.oval(240, 185, 172, 146, 'glow', 0.5) +
    k.shadow(244, 306, 134) +
    k.at(240, 175, art, { sx: 1 + 0.025 * pinch, sy: 1 - 0.045 * pinch }) +
    (name === 'stomach'
      ? k.line('M406 187q25 12 1 36M425 178q31 19 1 55', 'coral', 6, 0.35 + 0.6 * pinch)
      : '')
  );
}

/** From the side, kneeling puts both shins on the ground. In a squat the heels stay down. */
function seated(k, t, kneel) {
  const lean = k.hold(t, 0.08, 0.46, 0.72, 0.98);
  const hip = kneel ? [165, 195] : [131, 249];
  const bent = kneel ? [217, 292] : [223, 215];
  const foot = kneel ? [99, 286] : [184, 287];
  const sleeve = kneel ? 'teal' : 'coral';
  const jeans = (far) => {
    const [x, y] = hip;
    const [a, b] = bent;
    const [u, v] = foot;
    const line = k.d`M${x} ${y}L${a} ${b}L${u} ${v}`;
    return k.at(
      far ? 32 : 0,
      far ? -10 : 0,
      k.line(line, '#223b68', 51) +
        k.line(line, far ? '#3468a1' : 'blue', 45) +
        k.line(k.d`M${x + 2} ${y - 12}L${a - 8} ${b - 9}`, '#9cc8ec', 5, 0.61) +
        k.at(
          u,
          v,
          k.path('M-18-15H15L29-8Q72-11 72 16L66 26H-17Q-24 13-18-15Z', far ? 'wine' : 'red') +
            k.line('M-16 21H67', '#fff7ce', 8) +
            k.line('M22-4l-6 9M36-4l-6 9', 'paper', 5),
          { angle: kneel ? -86 : 0, sx: kneel ? 0.76 : 0.91 }
        )
    );
  };
  const bend = 4 + 9 * lean;
  const [x, y] = hip;
  const reach = kneel ? [139 + 18 * lean, 4 + 10 * lean] : [144 + 11 * lean, -65 + 7 * lean];
  const [cx, cy] = reach;
  const shirt = 'M-53 5C-61-32-52-102-24-115Q6-132 33-105Q65-82 49 1Q2 20-53 5Z';
  return (
    k.shadow(191, 318, 152) +
    (kneel
      ? flower(k, t, 375, 307, 142, 'coral', 8) + sprig(k, 341, 315, 38)
      : k.at(
          319,
          146,
          panel(k, 83, 86, 149, 181, 'steel', 13) +
            panel(k, 83, 98, 126, 126, 'navy', 10) +
            panel(k, 83, 96, 109, 91, '#b06937', 9) +
            k.path(k.d`M43 112C45 ${73 - 13 * lean} 116 ${73 - 13 * lean} 124 112Z`, 'gold') +
            k.line('M37 115H132M40 43H125', 'paper', 7) +
            k.oval(47, 17, 11, 11, 'navy') +
            k.oval(84, 17, 11, 11, 'navy') +
            k.oval(121, 17, 11, 11, 'coral')
        )) +
    jeans(true) +
    jeans(false) +
    k.at(
      x,
      y,
      k.path(shirt, sleeve) +
        k.path('M-54-16Q-18 2 50-17L47 4Q-4 20-54 4Z', k.ink(sleeve), 0.38) +
        k.line('M-26-109Q2-90 27-109', 'cream', 10) +
        k.line(k.d`M25-84Q41 ${cy - 4} ${cx - 27} ${cy}`, k.ink(sleeve), 38) +
        k.line(k.d`M25-85Q40 ${cy - 10} ${cx - 29} ${cy - 2}`, sleeve, 31) +
        k.line(k.d`M${cx - 49} ${cy - 22}l-9 30`, 'cream', 6) +
        k.oval(cx - 8, cy, 21, 17, skin) +
        k.line(k.d`M${cx - 2} ${cy + 5}l8 3`, '#da8854', 3) +
        k.at(21, -115, face(k, t, { hair: kneel ? 'wood' : 'navy', look: 4 }), {
          scale: 0.53,
          angle: 5 + 2 * k.swing(t),
        }),
      { angle: bend }
    ) +
    (kneel ? mark(k, t, 222, 289, 34) : k.sparkle(373, 237, 14 * k.beat(t, 0.24, 0.66)))
  );
}
export const pictures = {
  ramię: scene('mint', (k, t) => arm(k, t, 'upper')),
  łokieć: scene('sky', (k, t) => arm(k, t, 'elbow')),
  kolano: scene(
    'lilac',
    (k, t) =>
      k.shadow(255, 320, 154) +
      k.path('M-5 55L258 84Q364 100 336 168L289 295H208L216 182L-6 165Z', skin) +
      k.path('M-6 38L210 62Q193 109 197 187L-6 174Z', 'blue') +
      k.line('M186 61Q167 113 175 178', 'sky', 9) +
      k.line('M215 179Q256 168 281 188M317 150Q319 117 287 110', '#d27d50', 7) +
      k.path('M203 255H301L323 270Q413 269 421 309L209 313Z', 'coral') +
      k.line('M206 309H419', 'cream', 13) +
      k.line('M306 266l-11 18M328 270l-10 14', 'paper', 8) +
      mark(k, t, 290, 135, 58)
  ),
  paznokieć: scene(
    'rose',
    (k, t) => {
      const coat = k.hold(t, 0.1, 0.51, 0.78, 0.97);
      return (
        k.at(
          198,
          196,
          panel(k, 0, 89, 164, 436, '#dd9364', 80) +
            panel(k, -6, 86, 152, 431, skin, 73) +
            panel(k, 0, -29, 111, 144, '#ffd9b8', 48) +
            panel(k, 0, -30, 99, 137, '#fff1c8', 42) +
            k.path(
              k.d`M-47-59Q-41-100 0-98Q46-99 49-55V${-49 + 73 * coat}Q0 ${-77 + 76 * coat}-48 ${-49 + 73 * coat}Z`,
              'red',
              coat
            ) +
            k.line('M-28-43Q-28-68-15-74', '#fffefa', 9, 0.74) +
            k.line('M-39 99Q-2 86 41 98M-33 116Q3 106 29 114', '#e4a06d', 7),
          { angle: 7 }
        ) +
        k.at(
          223 + 52 * (1 - coat),
          146 + 54 * coat,
          k.path('M-17 1Q-19 7-16 12H16Q21 8 10-50H-10Z', 'wine') +
            k.line('M0-49V-120', 'navy', 15) +
            panel(k, 0, -143, 64, 100, 'plum', 12) +
            k.line('M-17-173V-118', '#d8b8ff', 7),
          { angle: 42 }
        ) +
        k.sparkle(147, 132, 22 * k.beat(t, 0.52, 0.77))
      );
    },
    0.61
  ),
  kręgosłup: scene('sky', (k, t) => {
    const bend = 0.5 + 0.5 * k.swing(t);
    const x = (i) => 236 + (18 + 14 * bend) * Math.sin(i / 2);
    return (
      k.solid(k.pill(240, 181, 306, 321, 32), 'navy', 13) +
      k.path(
        'M117 134Q159 92 200 95L211 42H278L278 93Q341 90 359 136L341 284L274 315H193L131 282Z',
        'sky',
        0.18
      ) +
      repeat(8, (i) =>
        both((s) =>
          k.at(x(i + 3), 100 + i * 18, k.path('M0-3Q70-31 94 18Q71-7 0 10Z', 'sky', 0.46), {
            sx: s * (0.6 + 0.25 * Math.sin(i / 2)),
          })
        )
      ) +
      repeat(14, (i) =>
        k.at(
          x(i),
          45 + 19.7 * i,
          panel(k, 0, 0, 37 + i, 15, 'paper', 6) +
            k.path('M-21-5L-34 4L-20 1M21-5L34 4L21 1', 'cream') +
            k.oval(0, 0, 6, 6, 'gold', 0.3 + 0.7 * k.beat(t, i / 22, i / 22 + 0.35)),
          { angle: -15 * Math.cos(i / 2) }
        )
      ) +
      k.line('M127 43v49M351 265v44', 'sky', 6, 0.65)
    );
  }),
  żołądek: scene('mint', (k, t) =>
    organ(
      k,
      t,
      k.solid(
        'M-38-132H-2Q-8-90 12-73C69-151 156-57 113 35C88 88 28 102-27 79Q-88 45-85 112H-124Q-136 17-64 8Q-28 3-37-61Z',
        'pink',
        11
      ) +
        k.line('M25-62Q52-97 83-62', '#ffdfd2', 12) +
        k.line('M-110 100Q-111 10-40 35Q15 60 65 10', '#bd4561', 8, 0.57) +
        k.line('M-23-122V-83', '#ffdfd2', 9),
      'stomach'
    )
  ),
  mózg: scene('sky', (k, t) => {
    const half =
      'M0-87Q-27-117-61-92Q-104-91-109-50Q-145-32-127 8Q-145 38-105 60Q-99 99-56 93Q-31 116 0 94Z';
    return (
      organ(
        k,
        t,
        both((s) =>
          k.at(
            s * 3,
            0,
            k.path(half, 'pink') +
              k.line(
                'M0-78V90M-61-92Q-82-78-64-52Q-42-34-62-9M-109-50Q-101-22-81-20M-127 8Q-94 1-76 21T-35 18M-103 61Q-77 46-58 62Q-50 71-55 91M-28-60Q-40-46-28-25T-34 4M-47 62Q-32 71-22 48',
                '#ce4f6b',
                7
              ) +
              k.line('M-87-53Q-86-66-75-70M-47-78Q-36-89-25-81', '#ffe7dc', 8),
            { sx: s }
          )
        )
      ) +
      k.at(384, 99, bolt(k, 0, 0, 66, 21, 'gold'), { scale: 0.76 + 0.25 * k.swing(t, 3) }) +
      k.sparkle(129, 68, 16 * k.beat(t, 0.33, 0.58))
    );
  }),
  kość: scene(
    'mint',
    (k, t) =>
      k.shadow(240, 301, 155) +
      k.at(
        240,
        182,
        k.solid(
          'M-104-28Q-154-106-189-52Q-208-24-174 0Q-209 29-188 53Q-152 101-104 28H104Q154 103 187 53Q208 25 175 0Q211-33 187-55Q151-102 104-28Z',
          'paper',
          10
        ) + k.line('M-179-39Q-159-63-137-42M-73-14H88', '#ffffff', 11),
        { angle: -20 + 6 * k.swing(t) }
      )
  ),
  mięsień: scene('butter', (k, t) => arm(k, t, 'muscle'), 0.53),

  skóra: scene('peach', (k, t) => {
    const rub = k.hold(t, 0.04, 0.5, 0.82, 1);
    return (
      k.sun(365, 73, 39, t) +
      k.at(
        218,
        201,
        panel(k, -17, 0, 520, 136, '#ed966d', 62) +
          panel(k, -35, -6, 510, 124, skin, 61) +
          k.path('M-224-66H-101V62H-224Z', '#ffdfb4') +
          repeat(13, (i) => k.oval(-69 + i * 15, 20 * Math.sin(i * 4), 4, 3, '#da8854')) +
          k.line(
            k.d`M-51-23Q${-55 + 88 * rub} 34 ${-49 + 151 * rub} 7`,
            '#fffcf0',
            27,
            0.98 - 0.32 * rub
          ),
        { angle: 12 }
      ) +
      k.hand(178 + 140 * rub, 183 + 38 * rub, 148, { whose: 'szarlotka', angle: -34 })
    );
  }),
  gardło: scene(
    'butter',
    (k, t) =>
      bust(k, t, 223, 149, {
        mouth: 'sip',
        neck: k.oval(0, 113, 30, 26, '#e45049', 0.64 + 0.3 * k.swing(t, 3)),
      }) + k.arrow(408, 180, 271, 255 + 6 * k.swing(t), { bend: -20 })
  ),
  policzek: scene(
    'mint',
    (k, t) =>
      bust(k, t, 225, 164, { blush: true, coat: 'coral', tilt: -4 }) + mark(k, t, 292, 185, 29)
  ),
  czoło: scene(
    'sky',
    (k, t) =>
      bust(k, t, 228, 173, { hair: 'navy', coat: 'blue' }) +
      k.arrow(394, 59, 252 + 6 * k.swing(t), 119, { bend: 34, tone: 'coral', width: 13 }) +
      k.oval(225, 130, 21, 9, 'coral', 0.5)
  ),
  szyja: scene('lilac', (k, t) => {
    const long = k.hold(t, 0.1, 0.43, 0.69, 0.94);
    return (
      bust(k, t, 238, 167, {
        length: 23 * long,
        coat: 'blue',
        neck:
          panel(k, 0, 120, 115, 42, 'teal', 18) +
          k.path('M37 110Q123 87 166 122V170Q130 145 39 139Z', 'teal') +
          k.line('M-31 106l4 24M98 108l1 29M134 116l1 29', '#a9f3da', 8),
      }) + k.arrow(63, 246, 175, 264, { tone: 'coral', bend: -15, width: 12 })
    );
  }),
  dłoń: scene(
    'mint',
    (k, t) =>
      k.at(240, 392, hand(k, 0, -189, 287), { angle: 5 * k.swing(t, 2) }) +
      k.burst(234, 209, 152, k.span(t, 0.15, 0.74), { tone: 'gold', count: 10 }),
    0.47
  ),
  oddech: scene('sky', (k, t) => {
    const air = k.hold(t, 0.07, 0.36, 0.59, 0.91);
    return (
      bust(k, t, 149, 164, { shut: true, mouth: 'sip', tilt: -6, coat: 'plum' }) +
      repeat(3, (i) =>
        k.at(237 + 80 * air, 184 + 29 * i, k.line('M-29 0Q-10-12 5 0Q32 17 51 3', '#ffffff', 9), {
          scale: 0.87 + 0.29 * air,
        })
      ) +
      k.at(
        402 + 18 * air,
        139 - 20 * air,
        k.path('M-19 25Q-76-41 24-44Q47-5-19 25Z', 'leaf') + k.line('M-28 39L10-28', '#ccf795', 5),
        { angle: 27 * air }
      )
    );
  }),
  oddychać: scene('lilac', (k, t) => {
    const inhale = 0.5 + 0.5 * k.swing(t, 2);
    return (
      k.shadow(240, 307, 164) +
      both((s) =>
        k.at(
          240 + s * 10,
          121,
          k.path('M3-6C48-91 132 32 137 120C147 210 31 173 6 127Z', 'pink') +
            k.line('M16 33Q37 61 85 77M50 61L51 105M85 76L104 51M85 79L108 120', '#fff2dd', 10) +
            k.line('M32-12Q51-24 73 4', '#ffdad2', 12),
          { sx: s * (0.84 + 0.17 * inhale), sy: 0.85 + 0.15 * inhale }
        )
      ) +
      k.line('M240 34V144M201 172L240 144L283 173', 'steel', 26) +
      repeat(7, (i) => k.line(k.d`M228 ${42 + i * 14}h24`, '#8e9da8', 5)) +
      both((s) =>
        k.arrow(240 + s * 100, 54, 240 + s * (124 + 48 * inhale), 54, { tone: 'blue', width: 10 })
      )
    );
  }),
  ziewać: scene('dusk', (k, t) => {
    const yawn = k.hold(t, 0.15, 0.41, 0.65, 0.92);
    return (
      friend(k, t, 'cat', 223, 436, 421, {
        mood: yawn > 0.3 ? 'sleep' : 'bored',
        head: -6 * yawn,
        paws: [
          [-53, -84],
          [48, -88 - 48 * yawn],
        ],
        extra: k.at(0, 47, k.oval(0, 0, 23, 26, ink) + k.oval(0, 14, 14, 8, '#e56f74'), {
          scale: yawn,
        }),
      }) + k.bird(396, 262, 95, { tone: 'gold', flip: true, wing: yawn, angle: 14 * yawn })
    );
  }),
  'drapać się': scene('peach', (k, t) => {
    const up = k.hold(t, 0.07, 0.29, 0.74, 0.95);
    const scratch = 7 * up * k.swing(t, 7);
    const x = 291 + 37 * up + scratch;
    const y = 246 - 145 * up + scratch;
    return (
      friend(k, t, 'bear', 213, 326, 282, {
        mood: 'think',
        head: 6 * up,
        look: [1, -1],
        paws: [
          [-61, -68],
          [72, -81],
        ],
      }) +
      k.line(k.d`M267 251Q${337 + 51 * up} 224 ${x} ${y}`, '#9b3b2a', 35) +
      k.line(k.d`M267 249Q${333 + 51 * up} 221 ${x} ${y}`, 'coral', 29) +
      k.at(
        x,
        y,
        k.oval(-11, 0, 28, 21, 'wood') +
          k.line('M-24-11L-42-25M-29-1L-48-8M-30 10L-46 6', 'wood', 12) +
          k.line('M-17-4l-16-8M-20 7l-14-2', '#87391f', 3),
        { angle: 12 * up }
      ) +
      k.at(307, 55, k.line('M-21-9l7 15M4-15l-1 16M28-8L17 6', 'coral', 7), { opacity: up }) +
      k.question(413, 107, 30, 'plum')
    );
  }),
  'trząść się': scene('sky', (k, t) => {
    const shake = k.swing(t, 15);
    return (
      k.snow(t, { count: 27 }) +
      friend(k, t, 'pup', 240 + 6 * shake, 329, 292, {
        mood: 'worry',
        head: 3 * shake,
        paws: [
          [-15, -85],
          [14, -87],
        ],
        hold: k.line('M-59-116Q0-97 61-115', 'plum', 35),
      }) +
      both((s) => waves(k, t, 240 + s * 135, 195, 1.27, s < 0 ? 180 : 0, 'blue'))
    );
  }),
  drzemka: scene(
    'peach',
    (k, t) =>
      k.sun(376, 67, 28, t) +
      pillow(k, 179, 187, 276, -6) +
      place(k, 171, 161, 1.05, portrait(k, t, 'cat', { mood: 'sleep' }), -9 + 2 * k.swing(t)) +
      blanket(k, t, 222, 'blue') +
      k.clock(359, 204, 82, { tone: 'coral', hour: 3, minute: 15 + 3 * k.swing(t), since: 3 }) +
      k.zzz(234, 84, t, { tone: 'plum', size: 24 })
  ),
  nadgarstek: scene(
    'sky',
    (k, t) =>
      k.at(
        226,
        202,
        hand(k, 0, -94, 245, 0) +
          panel(k, 5, 31, 96, 55, 'teal', 10) +
          k.clock(5, 31, 38, { tone: 'gold', time: 3 + 0.5 * k.swing(t) }),
        { angle: 56 }
      ) + k.arrow(100, 91, 178, 181, { tone: 'coral', bend: 14, width: 12 })
  ),
  pięta: scene(
    'mint',
    (k, t) =>
      k.shadow(231, 302, 176) +
      k.at(
        215,
        246,
        k.solid(
          'M-83-241H34L29-117Q46-54 157-42C197-37 212-1 178 18Q145 38 76 16Q17-17-48 38C-109 70-154 12-113-47Q-85-87-83-241Z',
          skin,
          11,
          '#cc794d'
        ) +
          k.line('M-75-117Q-64-138-45-123M148-18Q170-12 176-22', '#d79760', 6) +
          k.path('M-97-316H43V-136H-99Z', 'blue') +
          k.line('M-93-150H38', 'sky', 9) +
          k.line('M115-30Q143-31 161-19', '#ffedb5', 8) +
          k.line('M142-16Q145 5 129 13', '#ce7147', 5),
        { angle: 3 * k.swing(t) }
      ) +
      mark(k, t, 134, 242, 48)
  ),
  warga: scene('rose', (k, t) => {
    const part = 4 + 6 * k.swing(t, 2);
    return (
      k.oval(241, 183, 184, 145, 'cream') +
      k.oval(239, 183, 142, 36, '#7f293b') +
      k.at(
        240,
        184 - part,
        k.path(
          'M-151 0Q-112-23-73-54Q-45-76 0-47Q48-78 83-47Q117-19 151 0Q88-14 40 4Q2 20-39 4Q-101-13-151 0Z',
          'red'
        ) + k.line('M-75-35Q-50-53-27-39', '#ffada6', 10)
      ) +
      k.at(
        240,
        184 + part,
        k.path('M-151-4Q-54 2-18 11Q12 17 56 6Q118-5 151-4C71 92-86 89-151-4Z', 'coral') +
          k.line('M-51 26Q-13 37 19 29', '#ffb8a7', 9)
      ) +
      k.arrow(395, 71, 305, 118, { tone: 'plum', bend: 7, width: 11 })
    );
  }),
  wątroba: scene('butter', (k, t) =>
    organ(
      k,
      t,
      k.solid(
        'M-157 16C-168-79-84-120 17-92Q83-80 155-76Q181-38 128-7Q50 32 10 5Q-46 50-104 93C-162 137-161 62-157 16Z',
        'wine',
        15
      ) +
        k.path('M31-86Q100-71 155-76C190-48 126 22 22 7Q48-27 31-86Z', '#b44651') +
        k.line('M31-86Q42-27 22 7', '#731d36', 8) +
        k.line('M-132-24Q-112-68-57-75', '#fa887e', 12, 0.86) +
        k.path('M-38 36Q-18 13 0 17Q21 60-7 69Q-28 74-38 36Z', 'leaf')
    )
  ),
  nerka: scene('sky', (k, t) =>
    organ(
      k,
      t,
      k.line('M-10-117V103', 'red', 18) +
        k.line('M12-117V102', 'blue', 18) +
        both((s) =>
          k.at(
            0,
            0,
            k.line('M0-12L67-45', 'red', 14) +
              k.line('M9 10L78-20', 'blue', 13) +
              k.line('M86-11Q29-30 30 125', '#f5e2a2', 11) +
              k.solid(
                k.d`M70-21Q24-32 48-86Q94-151 144-81Q191 3 127 77C81 117 29 59 63 28Q${91 + s} 2 70-21Z`,
                'red',
                8
              ) +
              k.line('M73-80Q94-103 119-75', '#ffa88d', 9),
            { sx: s }
          )
        )
    )
  ),
  klęczeć: scene('mint', (k, t) => seated(k, t, true)),
  kucać: scene('butter', (k, t) => seated(k, t, false)),
  połykać: scene(
    'sky',
    (k, t) => {
      const swallow = k.ramp(t, 0.2, 0.67);
      return (
        bust(k, t, 217, 154, { shut: swallow > 0.12 && swallow < 0.92, mouth: 'sip', tilt: -7 }) +
        k.at(234 - 15 * swallow, 198 + 93 * swallow, capsule(k, 0, 0, 44, -45 - 35 * swallow), {
          opacity: k.hold(t, 0.06, 0.16, 0.6, 0.81),
        }) +
        k.arrow(315, 206, 315, 309, {
          width: 11,
          tone: 'blue',
          grow: k.hold(t, 0.21, 0.58, 0.8, 0.95),
        }) +
        cup(k, 391, 260, 103, 'teal')
      );
    },
    0.46
  ),
  żuć: scene('mint', (k, t) => {
    const chew = k.swing(t, 5);
    return (
      k.path('M74 360Q92 217 162 169L306 173Q417 228 434 360Z', 'paper') +
      both((s) =>
        k.at(
          240 + s * 105,
          86,
          k.path('M-8 39Q-31-7 4-59Q24-1 47 17Z', 'gold') +
            k.path('M-2 23Q105-26 104 31Q92 77 19 67Z', 'navy') +
            k.oval(58, 35, 32, 14, 'pink'),
          { sx: s }
        )
      ) +
      place(k, 239, 166, 1.52, portrait(k, t, 'pup', { mood: 'calm' })) +
      k.at(
        242 + 4 * chew,
        232 + 6 * chew,
        k.oval(0, 0, 98, 62, 'pink') +
          both((s) => k.oval(s * 36, -11, 12, 16, '#991f45')) +
          k.line('M-12 19Q18 32 48 10', ink, 6) +
          k.at(46, 12, sprig(k, 45, 34, 32, 74) + k.line('M0 0L42 34', 'pine', 6), {
            angle: 19 * chew,
          })
      )
    );
  }),
  'czesać się': scene(
    'peach',
    (k, t) => {
      const comb = k.hold(t, 0.06, 0.45, 0.7, 1);
      return (
        bust(k, t, 220, 186, { hair: 'wood', coat: 'navy' }) +
        k.at(
          159 + 147 * comb,
          66 + 23 * comb,
          panel(k, 0, 0, 193, 23, 'coral', 10) +
            repeat(13, (i) => k.line(k.d`M${-80 + i * 11} 4V43`, 'coral', 7)),
          { angle: -26 + 46 * comb }
        ) +
        k.hand(217 + 145 * comb, 31 + 80 * comb, 81, {
          whose: 'szarlotka',
          skin,
          pose: 'grab',
          angle: -114,
        }) +
        k.sparkle(111, 118, 17 * k.beat(t, 0.38, 0.68))
      );
    },
    0.36
  ),
  drzemać: scene(
    'butter',
    (k, t) =>
      panel(k, 217, 182, 239, 260, 'teal', 51) +
      friend(k, t, 'bear', 215, 327, 263, {
        accessory: 'glasses',
        mood: 'sleep',
        head: 7 + 12 * k.swing(t, 2),
        paws: [
          [-78, -82],
          [79, -82],
        ],
      }) +
      both((s) => panel(k, 217 + 126 * s, 247, 62, 151, 'teal', 27)) +
      k.zzz(305, 131, t, { size: 31, tone: 'blue' }) +
      cup(k, 396, 293, 79, 'coral')
  ),
  chrapać: scene('night', (k, t) => {
    const breath = k.swing(t, 3);
    return (
      pillow(k, 165, 184, 290, 8) +
      place(
        k,
        163,
        165 + 5 * breath,
        1.17,
        portrait(k, t, 'fox', { mood: 'sleep', extra: k.oval(0, 45, 12, 13 + 7 * breath, ink) }),
        -8
      ) +
      blanket(k, t, 241, 'plum') +
      waves(k, t, 252, 205, 1.4 + 0.42 * breath, -21, '#fffdae') +
      pillow(k, 397, 173, 133, -6) +
      k.at(397, 158, portrait(k, t, 'mouse', { mood: 'angry' }), { scale: 0.6 }) +
      k.path('M318 225Q366 181 480 196V295L315 263Z', 'teal') +
      k.moon(319, 56, 31)
    );
  }),
};
