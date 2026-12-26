import { card, leaf, daisy, grass, repeat, drop } from './common.mjs';

// The stem grows from the origin. Each blade enters at its own height.
export function sprout(k, t, height, leaves = 4) {
  const sway = 6 * k.swing(t);
  return (
    k.line(k.d`M0 0Q${sway} ${-height * 0.68} 0 ${-height}`, '#397750', 9) +
    repeat(leaves, (i) => {
      const side = i % 2 ? 1 : -1;
      const u = (i + 1) / leaves;
      return leaf(
        k,
        0.5 * sway,
        -u * height,
        -26 + (1 - side) * 115 + 4 * k.swing(t, 2, i / 5),
        (1.55 - 0.44 * u) * Math.min(1, height / 104),
        i % 3 ? 'leaf' : 'pine'
      );
    })
  );
}

export function pot(k, x = 240, y = 311, scale = 1, tone = 'coral') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 109) +
      k.path('M-80-93H80L64-8Q3 10-63-8Z', tone) +
      k.path('M-80-94H80L76-70H-75Z', '#713237', 0.24) +
      k.path(k.pill(0, -95, 184, 30, 11), tone) +
      k.line('M-76-99h43M-56-66l4 38', '#fff0bc', 6, 0.79) +
      k.oval(0, -107, 80, 10, '#753c32') +
      k.path('M-27-48Q-13-36 0-48Q14-36 27-48L27-36Q14-24 0-36Q-12-24-27-36Z', '#fff2c8'),
    { scale }
  );
}

export function twig(k, t) {
  return (
    k.line(
      'M-15 263Q165 214 225 156Q305 82 433 102M168 194Q215 190 326 207M227 153L161 98',
      '#864128',
      21
    ) +
    k.line('M-5 253Q119 218 174 180M265 119Q314 89 370 95', '#d38b4e', 6) +
    leaf(k, 171, 106, 212 + 8 * k.swing(t), 1.46) +
    leaf(k, 188, 119, -70 + 5 * k.swing(t), 1.3) +
    leaf(k, 293, 111, -24, 1.3) +
    leaf(k, 359, 97, 51, 1.18) +
    leaf(k, 326, 206, -3 + 7 * k.swing(t), 1.4) +
    leaf(k, 298, 205, 64 + 4 * k.swing(t), 1.44)
  );
}

export function bush(k, x, y, scale, tone = 'leaf') {
  return k.at(
    x,
    y,
    k.line('M-13 0L-37-44M13 0L52-54M34 0L19-66', '#855538', 9) +
      k.path(
        'M-107-28Q-171-84-108-103Q-103-155-53-145C-29-213 74-192 79-133Q139-125 124-82C185-50 125-6 79-15Q26 9-21-19Q-71-3-107-28Z',
        tone
      ) +
      k.path(
        'M-120-75Q-111-21-72-55Q-60-90-12-69Q29-121 71-71Q111-81 125-46Q112-20 67-28Q21-3-12-25Q-65-5-120-37Z',
        '#22694b',
        0.5
      ) +
      k.line('M-84-108Q-75-131-50-122M-24-147Q-5-166 17-153', '#bbec9a', 9),
    { scale }
  );
}

function shrub(k, t) {
  const wind = 3 * k.swing(t);
  const flowers = [
    [-79, -64],
    [-25, -125],
    [42, -132],
    [13, -73],
    [88, -69],
    [-31, -36],
    [59, -40],
  ];
  return (
    grass(k, t) +
    k.shadow(236, 303, 185) +
    k.at(
      241,
      303,
      bush(k, 0, 0, 1.32) +
        flowers
          .map(([x, y], i) =>
            daisy(
              k,
              x * 1.31,
              y * 1.31,
              0.53 + 0.11 * k.swing(t, 2, i / 5),
              i % 2 ? 'plum' : 'pink',
              wind * 4
            )
          )
          .join(''),
      { angle: wind }
    )
  );
}

function plant(k, t) {
  const set = k.hold(t, 0.12, 0.48, 0.76, 0.98);
  const reach = 1 - k.hold(t, 0.47, 0.65, 0.71, 0.83);
  return (
    k.path('M0 270Q114 257 162 276Q241 306 294 273Q386 249 480 277V360H0Z', 'wood') +
    k.path('M109 279Q170 221 221 274Q260 228 369 275Q243 351 109 279Z', '#753928') +
    k.hand(190 - 243 * (1 - reach), 186 + 74 * set, 90, {
      pose: 'grab',
      whose: 'profesor',
      angle: 72,
    }) +
    k.at(
      239,
      206 + 74 * set,
      k.line('M-28-15L-38 2M0-15L4 5M27-15L35 2', '#e1b080', 7) +
        k.path('M-47-58H47L34-8Q11 3-33-8Z', '#804832') +
        k.at(0, -57, sprout(k, t, 89, 3))
    ) +
    k.at(132 + 67 * set, 286, k.oval(0, 0, 74, 24, 'wood') + k.oval(-29, -9, 12, 6, '#f9c476')) +
    k.at(340 - 56 * set, 287, k.oval(0, 0, 82, 27, 'wood') + k.oval(21, -12, 9, 6, '#ce8341')) +
    k.at(
      398,
      206,
      k.line('M0 15V-95', 'wood', 19) +
        k.path('M-18-89Q-44-133 4-135Q43-134 20-89Z', 'coral') +
        k.path(k.pill(0, -114, 28, 13, 4), '#fcebc9') +
        k.path('M-43-13H38Q62 38 0 90Q-56 43-43-13Z', 'steel') +
        k.line('M0 6V50', '#93a4b7', 7),
      { angle: 17 - 8 * set }
    )
  );
}

function growing(k, t) {
  const growth = k.hold(t, 0.1, 0.63, 0.79, 0.96);
  return (
    k.sun(88, 76, 35, t) +
    k.path('M0 262Q222 224 480 262V360H0Z', 'wood') +
    k.oval(206, 283, 150, 55, '#8e4f37') +
    k.at(204, 263, sprout(k, t, 39 + 148 * growth, 5)) +
    k.oval(206, 275, 111, 20, '#ac603b') +
    k.oval(155, 266, 16, 8, '#d79860') +
    k.solid(k.pill(374, 180, 51, 266, 8), 'gold', 6) +
    repeat(10, (i) => k.line(k.d`M352 ${i * 25 + 66}h${i % 2 ? 11 : 24}`, '#7b4a32', 5)) +
    k.arrow(321, 235, 321, 222 - 155 * growth, { width: 9, tone: 'leaf' })
  );
}

function flower(k, t, wilts) {
  const u = k.hold(t, 0.12, 0.43, 0.68, 0.94);
  const droop = wilts ? u : 0;
  const x = 236 + 75 * droop,
    y = 82 + 74 * droop;
  const open = wilts ? 1 - 0.44 * droop : 0.05 + 0.95 * u;
  return (
    pot(k, 225, 314, 1, 'teal') +
    k.line(k.d`M225 206Q193 88 235 85Q${x + 4} 75 ${x} ${y}`, '#528746', 9) +
    leaf(k, 220, 165, 208 - 57 * droop, 1.54, wilts && droop > 0.9 ? '#ad9c4a' : 'leaf') +
    leaf(k, 212, 143, -27 + 51 * droop, 1.3) +
    k.at(
      x,
      y,
      k.path('M-11 0Q-43-49 0-56Q38-46 12 1Z', 'coral') +
        daisy(k, 0, 0, 1.94 * open, wilts ? 'gold' : 'pink', 37 * u) +
        k.oval(1, 1, 18 * open, 18 * open, 'orange') +
        k.oval(-1, -2, 16 * open, 16 * open, 'gold'),
      { angle: droop * 129 }
    ) +
    (wilts
      ? k.at(x + 8 * droop, 155 + 151 * k.ramp(t, 0.44, 0.74), k.oval(0, 0, 10, 19, 'gold'), {
          angle: 247 * u,
          opacity: k.hold(t, 0.39, 0.45, 0.81, 0.92),
        })
      : k.sparkle(312, 63, 18 * k.beat(t, 0.32, 0.64)) +
        k.sparkle(152, 101, 12 * k.beat(t, 0.39, 0.75)))
  );
}

export const plants = {
  roślina: card(
    'butter',
    (k, t) =>
      pot(k) +
      k.at(237, 204, sprout(k, t, 136, 6), { angle: 5 * k.swing(t) }) +
      drop(k, 327, 133 + 104 * k.ramp(t, 0.29, 0.66), 10 * k.hold(t, 0.08, 0.23, 0.55, 0.65)),
    0.24
  ),
  krzak: card('sky', shrub, 0.25, 4400, 0),
  gałąź: card(
    'sky',
    (k, t) =>
      k.at(-7, 262, k.at(0, -239, twig(k, t)), { angle: 4 * k.swing(t, 2) }) +
      k.at(209, 194 + 115 * k.ramp(t, 0.15, 0.78), leaf(k, 0, 0, 12, 1), {
        angle: 292 * t,
        opacity: k.hold(t, 0.12, 0.21, 0.76, 0.9),
      }),
    0.37,
    5300,
    0
  ),
  sadzić: card('mint', plant, 0.37, 4600, 0),
  rosnąć: card('sky', growing, 0.57, 5100, 0),
  kwitnąć: card('lilac', (k, t) => flower(k, t, false), 0.46),
  więdnąć: card('peach', (k, t) => flower(k, t, true), 0.63),
};
