import { scene, box, relief, repeat, drop, bubbles, leaf } from './stage.mjs';
import { bed, tap, lamp } from './furniture.mjs';
import { shirt, pants, sock, glasses, cloth } from './wardrobe.mjs';
import { plate, salt } from './kitchen.mjs';
import { plankFloor } from './home.mjs';

export function iron(k, x, y, scale, t = 0) {
  return k.at(
    x,
    y,
    k.line('M93-88C185-13 104 76 213 99Q244 105 273 147L530 358', '#554265', 13) +
      k.line('M94-93C177-12 98 72 211 93Q244 99 273 141L530 352', '#ab91b1', 5) +
      k.shadow(-5, 83, 169) +
      k.line('M-42-34Q-27-93 99-92L125-9', 'navy', 34) +
      k.line('M-32-66Q0-91 74-97', '#9698c5', 7) +
      box(k, 0, -36, 53, 33, 'coral', 12) +
      relief(k, 'M-163 71Q-96-41 54-22L86-78Q145-61 139 71Z', 'teal', 9) +
      k.path('M-121 52Q-58-10 56-3L95 39Q-31 34-121 52Z', 'sky') +
      k.line('M-96 30Q-20-20 40 1', '#fffdf1', 8) +
      k.oval(106, -14, 9, 10, 'orange') +
      k.line('M-154 77H141', 'navy', 24) +
      k.line('M-151 72H140', 'steel', 13) +
      k.steam(-145, 49, t, { size: 35, count: 2 }),
    { scale }
  );
}

export function broom(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M0 12V-192', 'wood', 19) +
      k.line('M-4-190V-14', '#f5c087', 5) +
      box(k, 0, -186, 25, 43, 'teal') +
      relief(k, 'M-31-10H31L78 91Q16 110-79 90Z', 'gold', 6) +
      repeat(8, (i) => k.line(k.d`M${(i - 3.5) * 7} 11L${(i - 3.5) * 17} 90`, '#b77123', 5, 0.68)) +
      box(k, 0, 9, 83, 27, 'coral', 8) +
      box(k, 0, 30, 98, 11, 'wine', 4) +
      k.line('M-25 3H7', '#ffcf9c', 6),
    { angle, scale }
  );
}

export function sponge(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-132-42L-104-65H116L137-46V58H-132Z', 'pine', 8) +
      box(k, 0, -8, 272, 112, 'gold', 23) +
      k.path('M-132-17Q-5-33 132-19V27Q124 53 89 47H-107Q-137 49-132 9Z', 'orange', 0.61) +
      repeat(15, (i) =>
        k.oval(
          -108 + ((i * 61) % 226),
          -45 + ((i * 23) % 74),
          5 + (i % 4),
          5 + (i % 3),
          '#9b5b20',
          0.47
        )
      ) +
      k.line('M-112-39Q-110-51-83-50H8', '#fff3b6', 8),
    { angle, scale }
  );
}

/** One dirt mark, with small splashes around it. */
export function stain(k, x, y, scale = 1, tone = '#784522') {
  return k.at(
    x,
    y,
    k.path(
      'M-49-7Q-66-49-32-32Q-3-15-12-52Q-2-75 13-27C74-53 45-18 37-6Q78 29 24 20Q30 66 8 46Q-21 25-16 47Q-42 56-40 23Q-86 36-49-7Z',
      tone
    ) +
      k.oval(52, -40, 8, 7, tone) +
      k.oval(-37, -62, 6, 6, tone) +
      k.oval(63, 5, 7, 9, tone) +
      k.line('M-31-9Q-19-4-12-9', '#fff1bb', 7, 0.37),
    { scale }
  );
}

export function comb(k, x, y, scale, angle, tone = 'teal') {
  return k.at(
    x,
    y,
    repeat(15, (i) => box(k, -134 + i * 19, 4, 11, i < 8 ? 100 : 109, tone, 6)) +
      relief(k, k.pill(0, -45, 306, 39, 14), tone, 6) +
      k.line('M-133-53H73', '#fffad6', 7, 0.8),
    { scale, angle }
  );
}

function vacuum(k, t) {
  const x = 117 + 39 * k.swing(t, 2);
  return (
    plankFloor(k, 221) +
    k.line(k.d`M319 226C500 223 392-3 297 46Q227 60 ${x + 45} 157`, 'navy', 24) +
    k.line(k.d`M319 221C500 218 392-8 297 41Q227 55 ${x + 45} 152`, '#7987ad', 9) +
    k.shadow(337, 296, 106) +
    k.oval(337, 232, 95, 64, 'teal') +
    box(k, 332, 205, 158, 78, 'teal', 33) +
    box(k, 328, 167, 68, 24, 'navy') +
    k.oval(366, 217, 16, 15, 'gold') +
    k.oval(288, 267, 37, 37, 'navy') +
    k.oval(288, 267, 22, 22, 'steel') +
    k.oval(396, 271, 28, 28, 'navy') +
    k.oval(396, 271, 17, 17, 'steel') +
    repeat(9, (i) => {
      const s = k.after(t, i / 9);
      return k.oval(x + 72 * Math.cos(i) * (1 - s), 331 - 53 * s, 5, 5, 'cream', k.beat(s, 0, 1));
    }) +
    k.at(
      x,
      272,
      k.line('M0 5L54-141', 'steel', 22) +
        k.line('M42-103L62-144', 'navy', 28) +
        relief(k, k.pill(0, 0, 163, 34, 11), 'navy', 7) +
        box(k, 0, -8, 81, 39, 'teal', 8) +
        k.line('M-24-15H8', '#bfecc4', 5)
    )
  );
}

function powder(k, t) {
  const scoop = k.hold(t, 0.11, 0.48, 0.66, 0.96);
  return (
    k.shadow(236, 294, 186) +
    k.at(
      162,
      185,
      relief(k, k.pill(0, 0, 188, 225, 17), 'blue', 7) +
        k.path('M-88-106L-61-137H117L95-105Z', 'sky') +
        k.path('M94-105L117-137V83L94 111Z', 'navy') +
        box(k, 0, -88, 173, 23, 'coral') +
        k.oval(0, 11, 77, 73, 'paper') +
        shirt(k, 0, 13, 0.43, 'teal') +
        k.sparkle(48, -23, 14 * k.beat(t, 0.58, 0.88), 'gold')
    ) +
    k.at(
      332,
      117,
      k.line('M0 0L108-19', 'teal', 22) +
        k.path('M-63-20Q-63 63 0 57Q45 57 53-20Z', 'teal') +
        k.oval(-5, -21, 58, 18, 'paper') +
        k.line('M-45 0Q-43 21-19 31', '#8fdcd9', 7),
      { angle: -42 * scoop }
    ) +
    repeat(20, (i) => {
      const u = k.after(t * 3, i / 20);
      return k.oval(
        276 + 43 * u + 11 * Math.sin(11 * i),
        143 + 132 * u,
        3.8,
        3.8,
        '#fffdf7',
        scoop
      );
    }) +
    k.path('M234 296Q265 285 290 260T364 273Q395 288 406 302Q310 321 234 296Z', 'paper')
  );
}

export function detergent(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.line('M26-56Q99-123 106-39Q115 19 74 34', 'teal', 22) +
      box(k, -21, -99, 77, 63, 'teal') +
      box(k, -21, -136, 89, 39, 'coral', 11) +
      k.line('M-51-144h46', '#ffae96', 6) +
      relief(
        k,
        'M-57-90L19-90Q38-43 69-14Q98 31 94 98Q95 115 70 115H-71Q-104 117-88 61Q-74 24-89-17Q-101-51-57-90Z',
        'teal',
        8
      ) +
      k.line('M-76-24Q-81-48-55-64', '#aaf4ec', 9) +
      k.oval(-1, 34, 59, 61, 'paper') +
      drop(k, 0, 28, 1.56, 'blue'),
    { scale }
  );
}

function dust(k, t) {
  const swipe = k.hold(t, 0.07, 0.79, 0.83, 0.99);
  const x = 26 + 397 * swipe;
  return (
    box(k, 242, 300, 490, 140, 'wood') +
    box(k, 240, 178, 497, 85, '#934d42') +
    k.line('M-3 190H486', '#623335', 20) +
    repeat(12, (i) => box(k, 22 + 40 * i, 252, 36, 81, 'paper', 4)) +
    [1, 2, 4, 5, 6, 8, 9, 11].map((i) => box(k, 2 + 40 * i, 235, 19, 49, 'navy', 4)).join('') +
    repeat(17, (i) => {
      const px = 6 + i * 30;
      const remain = 1 - k.ramp(x, px - 30, px + 30);
      return (
        k.oval(px, 176 + 3 * Math.sin(i), 32, 18 + 3 * Math.cos(i), '#ad9ba2', remain) +
        k.oval(px + 5, 162 - 2 * Math.sin(i), 22, 14, '#dbc9c0', 0.79 * remain) +
        k.oval(px + 2, 135 - 10 * Math.sin(i), 4, 4, '#a08c8b', remain)
      );
    }) +
    repeat(5, (i) => {
      const f = k.after(t, i / 5);
      return k.puff(x + 61 + i * 14, 154 - 93 * f, 31, f, { tone: '#a79198' });
    }) +
    repeat(10, (i) =>
      k.oval(
        x + 41 + ((i * 69) % 122),
        36 + ((i * 47) % 97) + 9 * k.swing(t, 2, i / 9),
        i % 2 ? 3 : 5,
        4,
        '#7c656c',
        0.65
      )
    ) +
    k.at(
      x,
      162,
      relief(
        k,
        'M-79 13Q-70-15-41-22Q-10-47 35-33Q74-26 82 13Q56 28-2 23Q-42 28-79 13Z',
        'teal',
        6
      ) +
        k.line('M-54 9Q-19 18 42 7', '#a1fff1', 7) +
        k.line('M27-22Q56-11 60 17', 'pine', 8)
    ) +
    k.hand(x - 3, 130, 91, { angle: 149, pose: 'grab', whose: 'rudek' }) +
    k.sparkle(99, 159, 18 * k.beat(t, 0.29, 0.63)) +
    k.sparkle(244, 158, 15 * k.beat(t, 0.51, 0.86))
  );
}

export function bin(k, x, y, scale = 1, tilt = 0, inside = '') {
  return k.at(
    x,
    y,
    k.shadow(0, 117, 128) +
      k.oval(0, -70, 108, 33, 'navy') +
      inside +
      relief(k, 'M-108-69Q-35-35 108-69L83 101Q-5 126-83 101Z', 'teal', 8) +
      k.line('M-77-24L-62 76M-24-20L-18 80M28-20L24 79M78-24L64 73', '#9be2cc', 11) +
      k.at(
        -108,
        -75,
        box(k, 105, 0, 232, 34, 'pine') +
          box(k, 108, -20, 61, 24, 'pine') +
          k.line('M13-7h57', '#abebcf', 6),
        { angle: -tilt }
      ),
    { scale }
  );
}

function brush(k, t) {
  return (
    k.shadow(243, 295, 181) +
    k.at(
      247,
      167,
      repeat(12, (i) =>
        k.at(
          -143 + 26 * i,
          20,
          k.path('M-8-7L-13 65H10L7-7Z', i % 2 ? 'navy' : '#756087') +
            k.line('M-7 32l1 20', '#d2bde9', 4, 0.46)
        )
      ) +
        k.line('M-92-31Q-109-107 0-98T91-31', 'wood', 30) +
        k.line('M-82-78Q-47-94 15-93', '#ffde98', 6) +
        relief(k, k.pill(0, -6, 345, 67, 30), 'wood', 9) +
        k.line('M-146-12H117', '#ffdfae', 7),
      { angle: -11 + 4 * k.swing(t, 2) }
    ) +
    bubbles(k, 151, 274, t, 4, 13)
  );
}

function washingLine(k, t) {
  const lifted = k.hold(t, 0.1, 0.46, 0.76, 1);
  const reach = k.hold(t, 0.1, 0.46, 0.5, 0.75);
  return (
    k.sun(425, 43, 23, t) +
    k.line('M0 49Q255 112 480 52', 'navy', 6) +
    shirt(k, 150, 158, 0.71, 'coral', 8 * k.swing(t)) +
    sock(k, 281, 131, 0.51, 'plum', 12 * k.swing(t, 1, 0.08)) +
    k.at(0, 159 - 159 * lifted, sock(k, 360, 127, 0.51, 'plum', 12 * k.swing(t, 1, 0.11)), {
      opacity: lifted,
    }) +
    [103, 193, 288, 367]
      .map((x, i) =>
        k.at(x, i > 2 ? 72 : 80, box(k, 0, 0, 15, 46, 'wood', 4) + k.oval(0, 0, 5, 5, 'steel'), {
          angle: 7 * i,
        })
      )
      .join('') +
    k.hand(363, 140 + 258 * (1 - reach), 74, {
      pose: 'grab',
      whose: 'rudek',
      angle: -28,
    })
  );
}

function tidyDesk(k, t) {
  return (
    k.table(234, 307, 365, 119) +
    lamp(k, 100, 184, 0.85, 0.9, 'teal') +
    repeat(
      3,
      (i) =>
        box(k, 242, 174 - i * 19, 124, 19, ['blue', 'gold', 'coral'][i], 5) +
        box(k, 256, 174 - i * 19, 94, 10, 'paper', 3)
    ) +
    k.plant(366, 186, 128, { sway: k.swing(t, 2) }) +
    k.sparkle(317, 96, 19 * k.beat(t, 0.23, 0.58)) +
    k.sparkle(170, 134, 13 * k.beat(t, 0.36, 0.78))
  );
}

function rinse(k, t) {
  const rinse = k.hold(t, 0.16, 0.75, 0.87, 1);
  const tilt = 8 * k.swing(t);
  return (
    relief(k, 'M33 176H444L426 285Q421 316 386 317H99Q51 318 48 285Z', 'steel', 8) +
    box(k, 239, 210, 419, 126, 'paper', 37) +
    box(k, 238, 218, 382, 95, 'steel', 31) +
    box(k, 237, 233, 352, 63, '#72b7ce', 22) +
    k.line('M85 244H161M316 232H368', '#c7f7ff', 5) +
    tap(k, 165, 104, 0.94, 0, t) +
    k.at(241, 210, plate(k, 0, 0, 123, 'teal', 0.59), { angle: -12 + tilt }) +
    k.line('M217 93V200', 'sky', 21) +
    k.line('M213 94V195', '#bdfaff', 5) +
    k.oval(218, 201, 29 + 6 * k.swing(t, 4), 9, 'sky') +
    repeat(11, (i) => {
      const radius = (i % 2 ? 26 : 16) * (1 - rinse);
      const x = 147 + i * 18;
      const y = 176 + (i % 3) * 11 + 47 * rinse;
      return (
        k.oval(x, y, radius + 2, radius + 2, '#79c3db', 1 - rinse) +
        k.oval(x - 2, y - 2, radius, radius, '#d7f6fe', 0.95) +
        k.oval(x - radius * 0.49, y - radius * 0.51, radius * 0.34, radius * 0.28, '#ffffff')
      );
    }) +
    bubbles(k, 311, 205, t, 3, 10) +
    k.hand(349, 171, 78, { angle: -116, whose: 'szarlotka', pose: 'grab' }) +
    k.sparkle(269, 171, 18 * k.beat(t, 0.54, 0.85))
  );
}

function soak(k, t) {
  const fill = k.hold(t, 0.03, 0.53, 0.76, 1);
  const level = 193 - 64 * fill;
  const stream = k.hold(t, 0.02, 0.13, 0.41, 0.58);
  return (
    k.moon(382, 60, 37) +
    k.sparkle(315, 55, 9 + 4 * k.swing(t)) +
    k.shadow(236, 307, 154) +
    k.path('M73 105Q81 284 140 298Q231 321 329 298Q392 276 396 106Z', '#d4f7ff', 0.78) +
    k.line('M73 105Q81 284 140 298Q231 321 329 298Q392 276 396 106', '#a9dcf9', 8) +
    k.oval(235, 105, 162, 28, '#b3edff', 0.73) +
    k.oval(235, 105, 145, 20, '#5e8aba', 0.61) +
    k.path(
      k.d`M${103 - 18 * fill} ${level}Q114 263 147 285Q224 308 321 285Q362 267 ${365 + 19 * fill} ${level}Z`,
      'sky'
    ) +
    k.oval(234, level, 131 + 18 * fill, 22, '#95e8fa') +
    k.oval(182, level, 37 + 9 * k.swing(t, 3), 9, '#52b9da', stream) +
    k.line(k.d`M139 -25Q181 29 182 ${level}`, 'sky', 22 * stream, stream) +
    k.line(k.d`M133 -24Q170 25 176 ${level - 8}`, '#deffff', 6 * stream, stream) +
    repeat(12, (i) => {
      const row = i < 5 ? 2 : i < 9 ? 1 : 0;
      const col = i < 5 ? i : i < 9 ? i - 5 : i - 9;
      const x = 234 + (col - 1 - row / 2) * 49;
      const y = 265 - row * (27 + 11 * fill) + 4 * k.swing(t, 2, i / 12) + 6 * Math.sin(i);
      return k.at(
        x,
        y,
        relief(
          k,
          'M-22-9C-24-26 17-28 25-6C33 18 1 32-6 15Q-8 9-6 5Q-21 4-22-9Z',
          i % 3 ? 'wine' : 'cream',
          3
        ) +
          k.line('M-13-10Q-9-16 0-13', '#fff7d4', 5, 0.77) +
          k.line('M-8 3Q4-2 5 7', i % 3 ? '#e98b83' : '#c89164', 4),
        { angle: i * 47, scale: 0.72 + 0.29 * fill }
      );
    }) +
    k.line('M100 128Q106 201 127 239M136 254L145 267M371 133L364 182', '#ffffff', 8, 0.88) +
    k.line('M75 110Q222 161 394 110', '#e1ffff', 6) +
    bubbles(k, 313, 226, t, 3, 7) +
    bubbles(k, 169, 221, t, 2, 6)
  );
}

export const pictures = {
  żelazko: scene('lilac', (k, t) => iron(k, 203, 191, 1.03, t)),
  prasować: scene(
    'mint',
    (k, t) =>
      box(k, 220, 266, 465, 43, 'wood') +
      foldedShirt(k, t) +
      iron(k, 228 + 96 * k.swing(t), 179, 0.68, t),
    0.35
  ),
  zamiatać: scene(
    'sky',
    (k, t) =>
      plankFloor(k, 241) +
      repeat(15, (i) =>
        k.oval(
          151 + 181 * k.hold(t, 0.1, 0.57, 0.8, 0.92) + 32 * Math.sin(i),
          284 + 21 * Math.cos(i),
          7,
          5,
          '#673925',
          k.hold(t, 0.01, 0.08, 0.66, 0.79)
        )
      ) +
      broom(
        k,
        128 + 181 * k.hold(t, 0.1, 0.57, 0.62, 0.97),
        202 - 14 * k.beat(t, 0.62, 0.97),
        0.85,
        25 - 6 * k.swing(t)
      ) +
      k.puff(315, 271 - 39 * k.ramp(t, 0.36, 0.8), 45, k.span(t, 0.36, 0.86)),
    0.27
  ),
  ścierka: scene(
    'butter',
    (k, t) =>
      plate(k, 234, 203, 162, 'blue', 0.64) +
      cloth(k, 233 + 67 * k.swing(t, 2), 164, 0.79, -13, 'teal') +
      k.hand(288 + 67 * k.swing(t, 2), 169, 89, { whose: 'rudek', pose: 'grab', angle: -59 })
  ),
  gąbka: scene(
    'sky',
    (k, t) =>
      k.shadow(236, 277, 175) +
      sponge(k, 232, 193, 1.24, -9 + 3 * k.swing(t)) +
      bubbles(k, 274, 132, t, 5, 21) +
      bubbles(k, 94, 258, t, 3, 14)
  ),
  proszek: scene('lilac', powder),
  płyn: scene(
    'peach',
    (k, t) =>
      k.shadow(238, 302, 159) + detergent(k, 236, 183, 1.06) + bubbles(k, 368, 256, t, 4, 22)
  ),
  kurz: scene('butter', dust),
  brud: scene(
    'rose',
    (k, t) =>
      plankFloor(k, 102) +
      stain(k, 217, 205, 1.67) +
      k.at(333, 113, stain(k, 0, 0, 0.69), { scale: k.hold(t, 0.15, 0.43, 0.78, 1) }) +
      drop(k, 266, 23 + 96 * t * t, k.beat(t, 0, 1), '#773f25')
  ),
  kosz: scene('peach', (k, t) =>
    bin(
      k,
      218,
      191,
      1.06,
      22 + 4 * k.swing(t),
      k.at(
        -49,
        -87,
        k.path('M-19-20H33V40H-19Z', 'paper') + k.line('M-10-10H21M-10 1h25', '#ab9481', 4),
        { angle: -15 }
      ) +
        k.oval(27, -84, 38, 33, 'coral') +
        leaf(k, 47, -98, -19, 0.65)
    )
  ),
  poukładać: scene(
    'sky',
    (k, t) => {
      const place = k.hold(t, 0.07, 0.49, 0.81, 1);
      const lift = k.hold(t, 0.51, 0.66, 0.73, 0.86);
      const x = 440 - 79 * place;
      const y = 99 + 70 * place;
      return (
        box(k, 241, 269, 418, 34, 'wood') +
        salt(k, 119, 169, 1.04, 0, 'red') +
        salt(k, 240, 169, 1.04, 0, 'leaf') +
        salt(k, x, y, 1.04, (1 - place) * 17, 'gold') +
        k.hand(x + 17 + 56 * lift, y - 63 - 158 * lift, 78, {
          pose: 'grab',
          angle: -155,
          whose: 'teodor',
        }) +
        k.sparkle(357, 101, 21 * k.beat(t, 0.56, 0.81))
      );
    },
    0.396
  ),
  pościelić: scene(
    'peach',
    (k, t) =>
      bed(k, 243, 302, 1.06, k.hold(t, 0.17, 0.63, 0.74, 0.99), 'teal') +
      k.hand(318, 259 - 102 * k.hold(t, 0.17, 0.63, 0.74, 0.99), 84, {
        pose: 'grab',
        whose: 'szarlotka',
        angle: -54,
      }) +
      k.sparkle(103, 173, 17 * k.beat(t, 0.59, 0.86)),
    0.45
  ),
  wietrzyć: scene(
    'mint',
    (k, t) =>
      k.window(223, 157, 212, 214, {
        open: k.hold(t, 0, 0.39, 0.68, 1),
        inside: k.sun(-52, -56, 23, t),
      }) +
      k.at(
        53 * k.swing(t),
        0,
        k.line(
          'M125 153C212 193 343 78 362 118Q368 150 329 138M140 183C198 229 372 122 389 193Q389 207 359 204',
          '#fffef7',
          9
        ) + leaf(k, 213, 220, 9 + 22 * k.swing(t, 2), 0.78)
      )
  ),
  szczotka: scene('sky', brush),
  rozwiesić: scene('sky', washingLine),
  namoczyć: scene('dusk', soak, 0.41),
  porządek: scene('butter', tidyDesk),
  zabrudzić: scene('sky', (k, t) => {
    const fall = k.span(t, 0.03, 0.33);
    return (
      pants(k, 211, 172, 1.31, 'paper', -6) +
      k.at(274, 222, stain(k, 0, 0, 0.76, '#804520'), {
        scale: k.hold(t, 0.31, 0.42, 0.78, 0.98),
      }) +
      k.at(365 - 91 * fall, -27 + 249 * fall * fall, drop(k, 0, 0, 0.76, '#804520'), {
        opacity: k.hold(t, 0.02, 0.08, 0.31, 0.36),
      })
    );
  }),
  spłukać: scene('mint', rinse, 0.337),
  mydło: scene(
    'sky',
    (k, t) =>
      plate(k, 240, 247, 188, 'teal') +
      k.at(
        236,
        178,
        relief(k, k.pill(0, 0, 272, 135, 56), 'pink', 12) +
          k.line(k.pill(0, 0, 234, 102, 39), '#e3778a', 6) +
          k.line('M-91-22Q-83-31-64-31H4', '#fff4e8', 8) +
          k.path('M-20 22Q-16-16 35-11Q29 19-20 22Z', '#ffdfd6'),
        { angle: -7 }
      ) +
      bubbles(k, 167, 149, t, 6, 20) +
      bubbles(k, 365, 240, t, 4, 21)
  ),
  grzebień: scene(
    'peach',
    (k, t) =>
      k.shadow(237, 281, 166) +
      comb(k, 240, 168, 1.16, -21 + 5 * k.swing(t), 'plum') +
      k.sparkle(282, 94, 17 * k.beat(t, 0.3, 0.62))
  ),
  chusteczka: scene(
    'lilac',
    (k, t) =>
      k.shadow(231, 295, 193) +
      relief(k, k.pill(239, 224, 324, 131, 16), 'teal', 8) +
      k.path('M78 168L129 128H395L400 170Z', '#98ddd0') +
      k.oval(236, 156, 82, 17, 'navy') +
      k.at(
        234,
        155,
        k.path('M-39 6L-91-68Q-17-66 16-113L77-88L34 7Z', 'paper') +
          k.line('M-21-7L-49-53M0-12L23-84', '#eaceb9', 6),
        { angle: 4 * k.swing(t), sy: 0.93 + 0.16 * k.swing(t, 2) }
      ) +
      k.line('M115 261H365', '#f3efd0', 8) +
      k.heart(233, 219, 25, 'paper')
  ),
  miotła: scene(
    'mint',
    (k, t) => k.shadow(194, 306, 126) + broom(k, 216, 216, 0.98, 25 + 5 * k.swing(t))
  ),
  ściereczka: scene(
    'peach',
    (k, t) =>
      cloth(k, 177 + 22 * k.swing(t, 2), 157, 1.12, -6 + 4 * k.swing(t), 'coral', 'cream') +
      glasses(k, 295, 226, 0.86, 14 - 4 * k.swing(t, 2)) +
      k.sparkle(347, 206, 21 * k.beat(t, 0.18, 0.66))
  ),
  odkurzać: scene('sky', vacuum),
};

function foldedShirt(k, t) {
  return (
    k.at(222, 221, shirt(k, 0, 0, 1.33, 'paper'), { sy: 0.29 }) +
    k.path('M123 245L198 247L189 319L139 310Z', 'paper') +
    k.line('M139 256L151 302M165 250L180 282', '#d8b890', 5) +
    k.sparkle(327, 217, 17 * k.beat(t, 0.49, 0.78))
  );
}
