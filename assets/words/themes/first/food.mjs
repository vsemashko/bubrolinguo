import { each, both, ball, box, rect, cream, leaf } from './brush.mjs';

const dish = (k, y = 57) =>
  k.oval(0, y + 7, 96, 23, '#839abf') +
  k.oval(0, y, 98, 23, 'paper') +
  k.oval(0, y, 87, 18, 'teal') +
  k.oval(0, y, 82, 16, 'paper');
const dots = (k, points, tone) =>
  points.map(([x, y, r]) => k.oval(x, y, r, 0.68 * r, tone)).join('');
const cherry = (k, x, y) =>
  k.at(
    x,
    y,
    k.line('M1-9Q-1-26 14-30', 'pine', 4) + leaf(k, 2, -22, -100, 0.4) + ball(k, 0, 0, 14, 'red')
  );

function mug(k, t, tone = 'coral', tea = false) {
  return (
    dish(k, 65) +
    k.line('M44-20C113-54 106 39 48 32', k.ink(tone), 17) +
    k.line('M43-24C111-57 103 34 48 28', tone, 15) +
    k.solid('M-80-43Q-78 66-15 65Q51 72 56-43Z', tone, 8) +
    k.oval(-12, -44, 69, 19, 'paper') +
    k.oval(-12, -41, 61, 13, tea ? '#a94910' : '#431f1a') +
    (tea
      ? k.line('M4-39L23-27V3', '#c68c41', 2.4) + rect(k, 23, 9, 17, 21, 2, 'leaf')
      : k.path('M-11-40C-37-52-54-36-11-31C20-36 15-49-11-40Z', '#fbd0a0')) +
    k.line('M-67-18Q-64 4-56 12', cream, 8, 0.73) +
    k.steam(-12, -47, t, { size: 35 })
  );
}
function icing(k, t, x, y) {
  const run = 11 * k.beat(t, 0.19, 0.75);
  return k.at(
    x,
    y,
    k.path(
      k.d`M-68-8Q-28-32 58-26Q71-8 61-1Q56 0 56 ${7 + run}Q49 ${19 + run} 43 ${7 + run}Q42 1 36 4L-64 17Q-83 12-68-8Z`,
      'pink'
    ) + k.line('M-59 1Q-28-10 15-11', '#fff5d4', 6, 0.8)
  );
}
const flatCake = (k, y) =>
  k.at(
    0,
    y,
    k.oval(0, 6, 78, 26, '#bb5a1d') +
      k.oval(0, 1, 78, 25, 'gold') +
      k.oval(0, -3, 76, 23, '#ffd582') +
      dots(
        k,
        [
          [-62, 0, 6],
          [-42, -13, 4],
          [12, -17, 3],
          [52, 6, 9],
          [26, 12, 4],
        ],
        '#de8834'
      )
  );
export const food = {
  coffee: mug,
  tea: (k, t, c = 'teal') => mug(k, t, c, true),
  cake(k, t) {
    return (
      dish(k, 57) +
      k.path('M-76-12L67-39V38Q63 49-64 64Q-76 63-76 57Z', 'gold') +
      k.path('M-76 20L65-1V16L-76 36Z', 'paper') +
      k.line('M-72 27L62 7', '#cb354b', 7) +
      k.path('M-77-10L10-47Q58-60 70-32L-76-1Z', 'cream') +
      icing(k, t, -4, -15) +
      cherry(k, 21, -45) +
      dots(
        k,
        [
          [-45, 11, 3],
          [-13, 39, 4],
          [27, 28, 2],
          [13, -1, 3],
        ],
        '#c36d21'
      )
    );
  },
  birthday(k, t) {
    return (
      dish(k, 64) +
      rect(k, 0, 26, 164, 76, 18, 'pink') +
      k.oval(0, 45, 82, 20, 'red') +
      k.oval(0, 40, 82, 17, 'paper') +
      rect(k, 0, 10, 164, 67, 13, 'pink') +
      k.oval(0, -21, 82, 21, 'paper') +
      each(6, (i) => k.oval(25 * i - 63, -14 + 5 * Math.sin(i / 2), 15, 17, 'paper')) +
      each(3, (i) =>
        k.at(
          (i - 1) * 38,
          -36,
          box(k, 0, 0, 12, 38, 3, ['teal', 'coral', 'plum'][i], 2) +
            k.line('M-5-6l10-6M-5 8l10-6', cream, 3, 0.86) +
            k.at(0, -21, k.path('M0 0Q-16-2 0-23Q13-2 0 0Z', 'gold'), {
              angle: 8 * k.swing(t, 6, i / 3),
            })
        )
      )
    );
  },
  donut(k, t) {
    return (
      dish(k, 59) +
      k.oval(0, 6, 82, 59, 'orange') +
      k.path('M-81 9Q-3 32 80 7L77 17Q19 43-80 22Z', '#ffde90') +
      k.path(
        'M-76-17C-50-66 44-67 74-23C80-8 58 11 50-2Q42-13 37 2Q24 19 13 3Q7-6 2 12Q-10 29-20 1Q-23-8-35-1Q-72 8-76-17Z',
        'paper'
      ) +
      k.line('M-42-26l12-5M-4-40l9 5M21-23l10-4M-16-13l9-4M41-31l9 5', 'orange', 6) +
      k.oval(66, 12, 18, 14, 'red') +
      k.oval(70, 20 + 6 * k.swing(t), 7, 12, 'red') +
      k.oval(62, 7, 5, 4, '#ffb0ac')
    );
  },
  pancake: (k, t) =>
    dish(k, 59) +
    flatCake(k, 34) +
    flatCake(k, 15) +
    flatCake(k, -5) +
    k.oval(4, -9, 41, 12, 'red') +
    cherry(k, -12, -23) +
    k.steam(10, -36, t, { size: 29 }),
  honey(k, t) {
    return (
      box(k, 0, 19, 128, 134, 30, 'gold', 8) +
      box(k, 0, -54, 111, 21, 7, 'wood') +
      k.path('M-51-44Q-42-13-34-36Q-25-47-19-14Q-11 0-4-18Q-2-29 17-44Z', 'orange') +
      k.line('M-49-11V47', cream, 7, 0.67) +
      rect(k, 4, 30, 82, 63, 15, 'paper') +
      k.at(
        6,
        31,
        k.oval(-8, -13, 8, 12, 'sky') +
          k.oval(6, -13, 8, 12, 'sky') +
          k.oval(0, 1, 25, 16, 'gold') +
          k.line('M-10-12v25M3-12v25', 'navy', 6) +
          k.oval(16, 0, 3, 4, 'navy'),
        { angle: 8 * k.swing(t, 3) }
      )
    );
  },
  cutlet: (k) =>
    dish(k, 44) +
    k.oval(0, 9, 82, 49, '#914022') +
    k.oval(-4, 1, 80, 46, 'wood') +
    each(4, (i) => k.at(-46 + 30 * i, 0, k.line('M-12 24L12-25', '#974321', 7))) +
    leaf(k, 27, -25, 19, 1) +
    leaf(k, 28, -27, -34, 0.9),
  fries(k, t) {
    return (
      each(7, (i) =>
        k.at(
          (i - 3) * 20,
          -28 + (i % 3) * 8,
          box(k, 0, 0, 20, 106, 5, 'gold', 4) + k.line('M-5-42V-16', cream, 4),
          { angle: (i - 3) * 6 + 2 * k.swing(t, 3, i / 5) }
        )
      ) +
      k.solid('M-85-17Q-2 12 86-17L64 78Q0 91-66 78Z', 'red', 8) +
      k.star(0, 37, 29)
    );
  },
  mustard: (k) =>
    box(k, 0, 21, 101, 132, 26, 'gold', 7) +
    k.path('M-27-43L-11-88Q0-97 11-88L27-43Z', 'orange') +
    box(k, 0, -44, 74, 18, 4, 'red') +
    rect(k, 0, 23, 98, 49, 9, 'paper') +
    k.path('M0 0Q33 41 0 41Q-32 40 0 0Z', 'gold') +
    k.line('M-36 57v9', cream, 7),
  salad: (k) =>
    dish(k, 63) +
    each(5, (i) =>
      k.at(
        32 * i - 66,
        -8 + (i % 2) * 14,
        k.path(k.scallop(0, 0, 36, 6), i % 2 ? 'leaf' : '#7ab147')
      )
    ) +
    ball(k, -22, -22, 27, 'coral') +
    ball(k, 48, -18, 20, 'red') +
    k.path('M-95 4Q-72 72 2 70Q63 71 94 4Z', 'teal') +
    k.line('M-91 5Q-4 19 90 5', cream, 12),
  soup(k, t) {
    return (
      dish(k, 66) +
      k.solid('M-93 0Q-73 74-8 71Q61 75 84 1Z', 'teal', 8) +
      k.line('M-66 24Q-47 50-11 55', cream, 7, 0.75) +
      k.oval(-4, -2, 90, 25, 'paper') +
      k.oval(-4, 0, 82, 17, 'orange') +
      dots(
        k,
        [
          [-30, -1, 7],
          [9, 9, 6],
          [24, -1, 5],
          [-54, 4, 5],
        ],
        '#d44f2d'
      ) +
      k.line('M-17 3l14-6M-4-5l-3 9', 'leaf', 5) +
      k.line('M44 0L89-68', 'steel', 12) +
      k.line('M62-28l22-34', cream, 3) +
      k.steam(-12, -22, t, { size: 47 })
    );
  },
  mug: (k, t, c = 'blue') => mug(k, t, c),
  pan(k, t, c = 'coral') {
    return (
      both((s) => rect(k, s * 76, 15, 45, 23, 8, 'navy')) +
      box(k, 0, 30, 143, 110, 30, c, 9) +
      k.line('M-56 8v34', cream, 7, 0.78) +
      k.at(
        0,
        -27 - 8 * k.beat(t, 0.2, 0.7),
        box(k, 0, -27, 38, 24, 11, 'navy') +
          k.path('M-73 1C-61-41 62-41 73 1Z', c) +
          box(k, 0, 2, 163, 14, 7, 'steel', 3),
        { angle: 4 * k.swing(t, 8) }
      ) +
      k.steam(29, -55, t, { size: 31 })
    );
  },
  plate: (k) =>
    k.oval(0, 5, 96, 78, '#819aba') +
    k.oval(0, 0, 96, 78, 'paper') +
    k.oval(0, 0, 84, 66, 'blue') +
    k.oval(0, 0, 79, 61, 'paper') +
    k.oval(0, 0, 56, 41, '#f3dbb7') +
    k.oval(2, 3, 53, 39, 'paper'),
  fork: (k) =>
    k.line('M-25-80V-40Q-25-11 0-13Q25-13 25-40V-80M0-80V33', 'steel', 13) +
    box(k, 0, 56, 32, 78, 13, 'teal') +
    k.oval(0, 73, 4, 4, cream),
  salt: (k) =>
    box(k, 0, 14, 106, 142, 24, 'sky', 7) +
    k.path('M-45 0Q-29 15 44-7V46Q42 73 28 73H-29Q-45 72-45 50Z', 'paper') +
    box(k, 0, -61, 95, 40, 14, 'steel') +
    k.line('M-21-66v1M-3-69v1M15-65v1', 'navy', 7) +
    k.line('M-33-24V35', cream, 7),
  pizza(k, t) {
    return (
      k.solid('M-68-62Q0-96 85-36L-40 84Q-50 86-51 76Z', 'gold', 7) +
      k.line('M-69-62Q12-97 84-37', '#c85d25', 24) +
      k.line('M-69-67Q12-102 84-42', '#ffac49', 15) +
      dots(
        k,
        [
          [-29, -33, 17],
          [16, -6, 16],
          [-26, 24, 13],
          [25, -41, 10],
        ],
        'red'
      ) +
      leaf(k, -11, -1, -64, 0.54) +
      leaf(k, 32, -14, 8, 0.38) +
      k.path(k.d`M-30 65V${70 + 11 * k.swing(t)}Q-35 ${85 + 11 * k.swing(t)}-41 68Z`, 'gold')
    );
  },
  bread: (k) =>
    k.solid('M-94 15Q-69-73 38-42C133-14 102 66 8 67Q-94 65-94 15Z', 'orange', 10) +
    k.line('M-62-17q11 23 32 26M-20-35q11 25 36 34M27-34Q40-9 58-7', '#ffdf96', 11) +
    k.line('M-74 23Q-50 45-23 42', '#ffe5ae', 6, 0.8),
  dumplings(k, t) {
    const piece = (x, y, r) =>
      k.at(
        x,
        y,
        k.path('M-56 6C-38-48 38-48 56 6Q6 39-56 6Z', 'cream') +
          k.line('M-54 7Q0 38 54 7', '#d99c57', 6) +
          each(7, (i) => k.oval((i - 3) * 16, 18 - (i - 3) ** 2, 8, 6, '#ffd191')),
        { angle: r }
      );
    return (
      dish(k, 38) +
      piece(-20, -8, -21) +
      piece(40, 8, 22) +
      piece(-20, 42, 7) +
      k.steam(11, -27, t, { size: 42 })
    );
  },
  fish: (k, t) =>
    k.at(-71, 1, k.path('M13 0L-27-41Q-41-34-34-4Q-45 42-29 37Z', 'coral'), {
      angle: 14 * k.swing(t, 4),
    }) +
    k.path('M-36-25Q-26-73 23-63L6-25Z', 'teal') +
    k.oval(7, 0, 79, 43, 'sky') +
    k.oval(43, 2, 9, 12, 'paper') +
    k.oval(46, 3, 6, 8, 'navy') +
    k.path('M6-4Q-42-23-25 16Q1 23 6-4Z', 'blue') +
    k.line('M60 12Q67 17 75 12', 'navy', 4),
  apple: (k, t, c = 'red') =>
    k.solid('M0-41C-58-73-98-18-58 52Q-33 87 0 74Q41 91 61 46C92-12 55-75 0-41Z', c, 9) +
    k.line('M-48-17Q-45-31-30-34', cream, 9) +
    k.line('M0-30Q3-63-13-74', '#783d23', 10) +
    leaf(k, 0, -49, 8 + 6 * k.swing(t, 2), 1.2),
  glass: (k, t) =>
    k.path('M-66-72L-51 82Q0 99 51 82L66-72Z', '#ebfaff') +
    k.path(k.d`M-53-20Q0 ${-12 + 15 * k.swing(t, 3)} 53-20L44 75Q0 85-44 75Z`, 'sky') +
    k.line('M-65-73Q0-56 65-73Q0-91-65-73M-38-40L-32 51', cream, 7) +
    each(4, (i) => {
      const a = (t + i / 4) % 1;
      return k.oval(i % 2 ? -6 : 22, 66 - 79 * a, 5, 5, '#fff', k.hold(a, 0, 0.18, 0.74, 1));
    }),
  candy: (k, t, c = 'pink') =>
    both((s) =>
      k.at(
        46 * s,
        0,
        k.path('M0 0L43-34L42-7L50 21L39 35Z', c) +
          k.line('M4 0L29-8M4 2L38 15', k.ink(c), 4, 0.54),
        { sx: s, angle: s * 5 * k.swing(t, 3) }
      )
    ) +
    ball(k, 0, 0, 57, c) +
    k.line('M-42-29L13 43M-13-43L39 28', cream, 13),
  cookie: (k) =>
    ball(k, 0, 2, 73, 'orange') +
    dots(
      k,
      [
        [-31, -29, 12],
        [12, -49, 9],
        [30, 22, 12],
        [-15, 33, 8],
        [0, -4, 12],
        [43, -13, 8],
        [-46, 7, 8],
      ],
      '#83351f'
    ),
  cucumber: (k) =>
    k.solid('M-41 70C-66 97-109 56-79 32L39-75Q93-92 85-37Z', 'leaf', 7) +
    k.line('M-68 44L43-60M-34 45L61-44', '#bde677', 5) +
    k.line('M-38 8v1M0-22v1M31-33v1M-15 14v1', '#207354', 5),
  egg: (k) =>
    k.solid(
      'M-76 27C-116-11-51-27-30-57C9-108 61-64 59-42C131 6 76 72 41 60Q-44 83-76 27Z',
      'paper',
      7
    ) + ball(k, 2, -7, 44, 'gold', 0.84),
};
