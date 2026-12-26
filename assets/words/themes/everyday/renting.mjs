import { box, repeat, relief, scene, cat } from './stage.mjs';
import {
  bed,
  sofa,
  cushion,
  armchair,
  ceiling,
  movingBox,
  key,
  cabinet,
  lamp,
} from './furniture.mjs';
import { plankFloor, appliance } from './home.mjs';
import { shoe } from './wardrobe.mjs';
import { kettle } from './cooking.mjs';
import { paint } from './repairs.mjs';

export function cottage(k, x, y, scale, tone = 'coral', lights = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 158) +
      relief(k, k.pill(0, -95, 262, 172, 8), 'cream', 5) +
      box(k, 0, -13, 287, 22, 'wood') +
      box(k, 92, -199, 39, 99, 'wood') +
      box(k, 92, -251, 53, 19, 'red') +
      ceiling(k, -5, -195, 0.82, tone) +
      box(k, -68, -72, 70, 126, 'teal', 12) +
      k.oval(-45, -71, 5, 5, 'gold') +
      box(k, 54, -91, 111, 97, 'wood', 9) +
      box(k, 54, -91, 92, 82, 'sky', 4) +
      box(k, 54, -91, 92, 82, 'gold', 4, lights) +
      k.line('M55-134V-51M8-92H99', 'paper', 7) +
      box(k, 54, -43, 126, 17, 'wood'),
    { scale }
  );
}

export function tree(k, x, y, scale, t = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 61) +
      box(k, 0, -57, 21, 116, 'wood') +
      k.at(
        0,
        -93,
        k.oval(0, 0, 67, 65, 'pine') +
          k.oval(-8, -11, 62, 62, 'leaf') +
          k.oval(-24, -31, 28, 21, '#a1de79') +
          k.oval(17, -9, 25, 24, '#73bc5c') +
          k.line('M0 50V-17M0 29L28 4M0 6L-25-15', '#315f45', 8),
        { angle: 4 * k.swing(t) }
      ),
    { scale }
  );
}

export function block(k, x, y, scale, tone = 'teal', shop = false, t = 0) {
  const front =
    box(k, 0, -50, 182, 89, shop ? 'gold' : 'cream', 4) +
    box(k, 0, -41, 49, 81, 'navy') +
    box(k, 0, -47, 36, 61, 'sky') +
    [-60, 60]
      .map(
        (dx) =>
          box(k, dx, -48, 46, 49, shop ? '#ffc35e' : 'sky', 3) +
          k.line(k.d`M${dx - 12}-39l20-21`, '#fff9df', 5, 0.81)
      )
      .join('') +
    (shop ? repeat(9, (i) => box(k, -90 + 22 * i, -87, 23, 37, i % 2 ? 'paper' : 'coral', 9)) : '');
  return k.at(
    x,
    y,
    k.shadow(0, 0, 122) +
      relief(k, k.pill(0, -144, 209, 279, 12), tone, 8) +
      box(k, 0, -286, 231, 25, 'navy') +
      repeat(3, (row) =>
        repeat(3, (column) =>
          k.at(
            (column - 1) * 65,
            -245 + row * 55,
            box(k, 0, 0, 44, 40, 'paper', 5) +
              box(k, 0, 0, 34, 32, 'sky', 3) +
              box(
                k,
                0,
                0,
                34,
                32,
                'gold',
                3,
                k.beat(k.after(t, (row * 3 + column) / 10), 0, 0.53)
              ) +
              k.line('M0-15V15', 'paper', 4)
          )
        )
      ) +
      front,
    { scale }
  );
}

export function truck(k, x, y, scale, t = 0, load = '') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 197) +
      relief(k, k.pill(-61, -122, 223, 171, 14), 'cream', 7) +
      box(k, -63, -116, 197, 143, '#ffdea2') +
      load +
      k.path('M48-161Q121-167 133-143L181-77V-26H48Z', 'coral') +
      k.path('M75-136H121L157-86H75Z', 'sky') +
      k.line('M105-126l-19 25M122-122l-18 25', '#fffdf9', 5) +
      box(k, 90, -71, 33, 12, 'navy') +
      box(k, 174, -61, 24, 17, 'gold') +
      box(k, 0, -34, 384, 27, 'navy') +
      [-109, 108]
        .map((s) =>
          k.at(
            s,
            -31,
            k.oval(0, 0, 39, 39, '#30304b') +
              k.oval(0, 0, 24, 24, 'steel') +
              k.oval(0, 0, 13, 13, 'navy') +
              k.oval(0, -17, 4, 4, 'paper'),
            { angle: 720 * t }
          )
        )
        .join(''),
    { scale }
  );
}

function lift(k, t) {
  const open = k.hold(t, 0.14, 0.49, 0.69, 0.98);
  return (
    k.shadow(232, 314, 174) +
    relief(k, k.pill(211, 186, 288, 267, 19), 'navy', 9) +
    box(k, 211, 183, 251, 242, '#9b795e', 5) +
    k.path('M85 64L115 90H307L337 64V303L308 270H113L85 302Z', '#e7c696') +
    box(k, 210, 177, 197, 185, 'cream') +
    k.bird(212, 277, 125, {
      tone: 'teal',
      wing: k.beat(t, 0.38, 0.74),
      open: k.beat(t, 0.49, 0.68),
    }) +
    k.note(248, 126, 20, 'coral', true) +
    [-1, 1]
      .map((s) =>
        k.at(
          211 + s * 126,
          182,
          box(k, -61, 0, 123, 246, 'steel', 5) +
            k.line('M-97-101v195M-80-100V98', '#ffffff', 5, 0.56),
          { sx: s * (1 - 0.92 * open) }
        )
      )
      .join('') +
    box(k, 210, 45, 128, 55, 'navy') +
    k.write(open > 0.5 ? '3' : '2', 217, 43, 32, '#b3ffb5') +
    box(k, 391, 186, 53, 109, 'navy') +
    k.path('M377 168L391 150L405 168Z', 'gold') +
    k.path('M377 204L391 222L405 204Z', 'steel')
  );
}

function studio(k, t) {
  return (
    plankFloor(k, 255) +
    k.window(122, 98, 133, 126, { open: 0.23, inside: k.sun(0, -18, 25, t) }) +
    cabinet(k, 342, 301, 0.66) +
    box(k, 329, 139, 220, 16, 'cream') +
    kettle(k, 360, 91, 0.34, t) +
    k.cup(286, 131, 41, { tone: 'coral', band: '', steam: t }) +
    bed(k, 136, 310, 0.63, 1, 'plum')
  );
}

function warmth(k, t) {
  return (
    k.shadow(245, 291, 186) +
    k.line('M64 309v-74H418v73M67 137H408', 'steel', 22) +
    repeat(7, (i) =>
      k.at(
        110 + i * 44,
        194,
        box(k, 2, 4, 43, 181, '#b82e36', 19) +
          box(k, 0, 0, 41, 178, 'coral', 18) +
          k.line('M-8-64V57', '#ffb686', 8) +
          k.oval(0, -66, 10, 6, '#a12c2e')
      )
    ) +
    box(k, 64, 126, 49, 34, 'navy') +
    box(k, 417, 128, 34, 36, 'navy') +
    repeat(3, (i) =>
      k.steam(137 + 91 * i, 98, k.after(t, i / 3), { tone: '#da5732', size: 50, count: 2 })
    )
  );
}

function meter(k, t) {
  const count = Math.floor(t * 10) % 10;
  const roll = 63 * k.ramp((10 * t) % 1, 0.64, 1);
  return (
    k.shadow(230, 318, 174) +
    relief(k, k.pill(230, 174, 309, 276, 40), 'navy', 9) +
    box(k, 231, 171, 281, 246, 'paper', 28) +
    box(k, 231, 105, 229, 76, 'navy', 12) +
    repeat(
      4,
      (i) =>
        box(k, 153 + 52 * i, 105, 47, 63, i === 3 ? 'coral' : '#313145', 4) +
        (i === 3
          ? k.clip(
              k.pill(309, 105, 47, 63, 4),
              k.write(String(count), 309, 105 - roll, 40, '#ffffff') +
                k.write(String((count + 1) % 10), 309, 168 - roll, 40, '#ffffff')
            )
          : k.write(['0', '8', '2'][i], 153 + 52 * i, 105, 40, '#ffffff'))
    ) +
    k.oval(171, 215, 58, 58, 'steel') +
    k.oval(171, 215, 49, 49, 'paper') +
    k.at(171, 215, k.line('M-41 0H41M0-41V41', 'navy', 7) + k.line('M-41 0H-15', 'red', 9), {
      angle: 720 * t,
    }) +
    k.path('M292 160L247 222H282L271 275L330 198H299L319 160Z', 'gold') +
    k.oval(105, 174, 7, 7, 'steel') +
    k.oval(357, 174, 7, 7, 'steel')
  );
}

function notice(k, t) {
  const out = k.hold(t, 0.14, 0.42, 0.74, 0.98);
  return (
    k.shadow(221, 310, 193) +
    k.at(
      221,
      180,
      relief(k, k.pill(0, 0, 212, 267, 9), 'paper', 8) +
        box(k, -52, -68, 58, 53, 'teal') +
        k.path('M-92-78L-52-112L-12-78Z', 'coral') +
        k.line('M0-80H79M0-54H62M-78-11H74M-78 13H29M-78 38H78', '#c5ad96', 9) +
        k.line('M-59 86Q-32 58-26 77T-4 82T23 77T47 87', 'blue', 6),
      { angle: -9 }
    ) +
    key(k, 308, 216 + 52 * out, 1.04, 18) +
    k.cross(333, 113, 61, 'red', out)
  );
}

function fit(k, t) {
  const inPlace = k.hold(t, 0.13, 0.55, 0.72, 0.96);
  return (
    k.shadow(232, 306, 211) +
    relief(k, k.pill(223, 170, 345, 261, 21), 'wood', 9) +
    box(k, 225, 172, 308, 223, '#704235') +
    box(k, 219, 168, 315, 14, 'wood') +
    shoe(k, 145, 129, 0.53, 'coral') +
    shoe(k, 296, 129, 0.53, 'coral') +
    shoe(k, 147, 237, 0.53, 'teal') +
    shoe(k, 404 - 98 * inPlace, 253 - 16 * inPlace, 0.53, 'teal', 14 - 14 * inPlace) +
    k.check(386, 84, 38, 'leaf', inPlace)
  );
}

function outlook(k, t) {
  return (
    k.window(236, 161, 274, 213, {
      open: 0.84 + 0.12 * k.swing(t),
      inside:
        k.sun(53, -42, 25, t) +
        k.path('M-155 31Q-43-48 61 46L163 4V113H-153Z', 'leaf') +
        tree(k, -69, 76, 0.78, t) +
        tree(k, 108, 76, 0.45, t) +
        k.path('M-21 56Q72 31 137 61V107H-49Z', 'sky') +
        k.line('M4 86h45M77 72h22', '#e5ffff', 4),
    }) + box(k, 237, 302, 411, 21, 'wood')
  );
}

export function lens(k, x, y, r, art = '') {
  return k.at(
    x,
    y,
    k.line('M63 63L135 135', 'navy', 32) +
      k.line('M77 72l48 48', '#8293ca', 7) +
      k.oval(0, 0, 94, 94, 'navy') +
      k.oval(0, 0, 81, 81, '#c7efff') +
      art +
      k.line('M-63-9Q-57-52-22-61', '#ffffff', 8),
    { scale: r / 94 }
  );
}

function inspect(k, t) {
  const dx = 62 * k.swing(t);
  return (
    cottage(k, 199, 291, 0.93, 'coral') +
    lens(
      k,
      263 + dx,
      167,
      100,
      k.oval(0, 0, 72, 72, 'cream') +
        box(k, 1, -1, 88, 102, 'wood') +
        box(k, 0, -1, 72, 89, 'sky') +
        k.line('M-35-5H36M1-42V41', '#fffefc', 8) +
        k.line('M25 25l-12-8L28 4', 'navy', 4)
    )
  );
}

function restore(k, t) {
  const fresh = k.hold(t, 0.08, 0.62, 0.82, 1);
  return (
    cabinet(k, 205, 296, 0.98, 0, 'wood') +
    k.clip(k.d`M15 5H${35 + 318 * fresh}V351H15Z`, cabinet(k, 205, 296, 0.98, 0, 'teal')) +
    k.at(
      69 + 261 * fresh,
      153,
      k.line('M0 66H38V-63H-5M0 69V151', 'navy', 9) +
        box(k, 0, 104, 28, 87, 'coral') +
        box(k, 0, 0, 55, 197, 'teal') +
        k.line('M-16-80V48', '#c3f6e5', 6)
    ) +
    paint(k, 375, 279, 0.42, 'teal', 9)
  );
}

export const pictures = {
  kawalerka: scene('peach', studio),
  parter: scene(
    'sky',
    (k, t) =>
      block(k, 221, 320, 0.99, 'teal', true, t) +
      k.arrow(440, 242, 331, 264, { width: 12, tone: 'coral' }) +
      k.bird(67, 307, 58, { tone: 'orange', wing: k.beat(t, 0.18, 0.61) })
  ),
  winda: scene('lilac', lift, 0.55),
  osiedle: scene(
    'sky',
    (k, t) =>
      tree(k, 77, 261, 1, t) +
      block(k, 124, 269, 0.66, 'teal', false, t) +
      block(k, 339, 259, 0.79, 'coral', false, t) +
      block(k, 235, 311, 0.9, 'gold', false, t) +
      tree(k, 390, 317, 0.61, t) +
      tree(k, 88, 312, 0.58, t)
  ),
  przeprowadzka: scene('sky', (k, t) => {
    const x = 228 + 14 * k.swing(t);
    return (
      k.path('M0 295H480V360H0Z', 'navy') +
      repeat(6, (i) => box(k, 107 * i - 107 * t, 337, 62, 7, 'paper')) +
      truck(
        k,
        x,
        300,
        1,
        t,
        movingBox(k, -71, -66, 0.59, 1, cushion(k, 0, -147, 0.67, 6, 'coral'))
      ) +
      k.motion(79, 142, 51, { opacity: 0.7 })
    );
  }),
  'przeprowadzić się': scene(
    'mint',
    (k, t) =>
      cottage(k, 104, 293, 0.45, 'blue') +
      cottage(k, 364, 299, 0.53, 'coral') +
      k.arrow(127, 122, 349, 112, { width: 13, bend: 114, tone: 'teal' }) +
      movingBox(
        k,
        112 + 207 * k.hold(t, 0.12, 0.59, 0.72, 0.95),
        307 - 17 * k.beat(t, 0.1, 0.56),
        0.49
      ),
    0.37
  ),
  pośrednik: scene(
    'mint',
    (k, t) =>
      cottage(k, 306, 288, 0.77, 'coral') +
      box(k, 130, 259, 156, 194, 'navy', 33) +
      k.path('M77 194L126 340L177 191Z', 'paper') +
      k.path('M113 192L126 221L111 263L128 292L143 266L129 220L144 192Z', 'blue') +
      cat(k, t, 127, 137, 0.98, { angle: 5 * k.swing(t) }) +
      key(k, 235, 232, 1.29, 18 + 5 * k.swing(t, 2)) +
      k.oval(189, 254, 31, 24, 'orange')
  ),
  ogrzewanie: scene('butter', warmth),
  licznik: scene('mint', meter),
  współlokator: scene(
    'peach',
    (k, t) =>
      sofa(
        k,
        237,
        307,
        1.05,
        'teal',
        k.bird(-78, -79, 118, { tone: 'plum', open: k.beat(t, 0.24, 0.59) }) +
          box(k, 75, -105, 98, 86, 'navy', 25) +
          cat(k, t, 71, -181, 0.74, { mood: 'worried', angle: -6 + 4 * k.swing(t, 2) }) +
          k.at(
            76,
            -99,
            relief(k, 'M-49-25Q-26-26 0-13Q25-26 49-25V24Q26 26 0 36Q-25 26-49 24Z', 'coral', 4) +
              k.path('M-42-31Q-18-32 0-19Q19-32 42-31V18Q19 19 0 28Q-20 19-42 18Z', 'paper') +
              k.line('M0-17V26', '#d2a075', 4) +
              k.line('M-34-15L-11-8M-34-4L-13 2M11-8L32-15M12 2L33-4', '#a47958', 3) +
              k.oval(-45, 0, 10, 14, 'orange') +
              k.oval(45, 0, 10, 14, 'orange'),
            { angle: 3 * k.swing(t) }
          ) +
          k.at(
            -19,
            -155,
            k.line('M0 0L42 73', 'gold', 11) +
              k.line('M9 15h1M17 29h1M26 45h1', '#7f5327', 5) +
              k.line('M39 71l6-3', 'orange', 9),
            { angle: 6 * k.swing(t, 2) }
          )
      ) + k.note(223, 55, 24 + 4 * k.swing(t, 2), 'coral', true)
  ),
  wypowiedzenie: scene('sky', notice),
  'zmieścić się': scene('mint', fit, 0.58),
  przestronny: scene(
    'lilac',
    (k, t) =>
      plankFloor(k, 243) +
      k.window(243, 92, 144, 113, { inside: k.sun(19, -4, 25, t) }) +
      armchair(k, 101, 312, 0.48, 'teal') +
      lamp(k, 412, 296, 0.74) +
      k.arrow(234, 198, 168 - 24 * k.beat(t, 0.15, 0.73), 198, { width: 10, tone: 'blue' }) +
      k.arrow(245, 198, 314 + 35 * k.beat(t, 0.15, 0.73), 198, { width: 10, tone: 'blue' })
  ),
  okolica: scene(
    'mint',
    (k, t) =>
      k.oval(239, 217, 209, 101, 'leaf') +
      k.line('M34 238Q126 299 278 260T424 214M182 165L282 293', '#f1cd9b', 26) +
      block(k, 130, 201, 0.46, 'coral', false, t) +
      tree(k, 360, 235, 0.87, t) +
      cottage(k, 230, 282, 0.56, 'gold') +
      tree(k, 91, 251, 0.48, t) +
      k.at(
        240,
        55 + 8 * k.swing(t),
        k.path('M0 59C-100-48 100-48 0 59Z', 'red') + k.oval(0, 1, 13, 13, 'paper')
      )
  ),
  widok: scene('peach', outlook),
  obejrzeć: scene('sky', inspect),
  odnowić: scene('butter', restore, 0.35),
  wyposażenie: scene(
    'mint',
    (k, t) =>
      k.line('M82 116V284', 'navy', 11) +
      k.oval(82, 96, 79, 91, 'glow', 0.71) +
      relief(k, 'M23 104L51 31Q83 24 113 31L141 104Z', 'gold', 6) +
      k.oval(82, 104, 59, 12, 'cream') +
      k.line('M41 83L55 43', '#fff8c6', 6) +
      k.line('M122 106V148', 'wood', 4) +
      k.oval(122, 148, 6, 7, 'gold') +
      sofa(k, 158, 307, 0.67, 'coral', cushion(k, -68, -130, 0.51, 9, 'gold', k.swing(t))) +
      appliance(
        k,
        373,
        298,
        0.62,
        k.oval(0, -117, 89, 89, 'navy') + k.oval(0, -117, 76, 76, 'sky')
      ) +
      kettle(k, 381, 76, 0.31, t)
  ),
  'zadomowić się': scene(
    'lilac',
    (k, t) =>
      movingBox(k, 352, 291, 0.64, 1) +
      armchair(
        k,
        183,
        311,
        1.05,
        'teal',
        cat(k, t, 0, -168, 0.86, { mood: 'joy', angle: -9 }) +
          cushion(k, 0, -76, 0.57, -7, 'gold', k.swing(t, 2))
      ) +
      k.heart(329, 74, 34 + 5 * k.swing(t, 2))
  ),
};
