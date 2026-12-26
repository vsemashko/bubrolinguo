import { each, both, ball, box, rect, cream, leaf, blossom } from './brush.mjs';

function frame(k, art, tone = 'wood') {
  return (
    box(k, 0, 0, 194, 160, 14, tone, 8) +
    rect(k, -2, -3, 166, 134, 6, cream) +
    rect(k, -2, -3, 150, 118, 4, 'sky') +
    art
  );
}

function counter(k, tone) {
  return (
    box(k, 0, 40, 186, 98, 9, tone, 7) +
    box(k, 0, -13, 198, 23, 8, 'steel', 5) +
    k.line('M-80-18H32', cream, 4) +
    k.line('M0 5V73M-17 16V35M17 16V35', '#854221', 6, 0.65)
  );
}

function cupboard(k, t, c = 'wood', shelf = false) {
  const panel = (s) =>
    k.at(
      s * 38,
      4,
      box(k, 0, 0, 69, 154, 5, c, 4) +
        rect(k, -1, -1, 50, 128, 4, k.ink(c), 0.21) +
        k.oval(-s * 23, 2, 6, 6, 'gold')
    );
  return (
    box(k, 0, 0, 166, 179, 8, c, 8) +
    rect(k, 0, 3, 150, 158, 4, '#653822') +
    box(k, 0, -86, 181, 16, 5, c, 4) +
    each(
      3,
      (i) =>
        (shelf
          ? each(6, (j) =>
              k.at(
                -62 + 23 * j,
                -52 + 50 * i,
                rect(
                  k,
                  0,
                  0,
                  18,
                  37 - (j % 3) * 3,
                  2,
                  ['coral', 'teal', 'gold', 'paper', 'plum', 'leaf'][(i + j) % 6]
                ) + k.line('M-6-8H6', cream, 3, 0.8),
                { angle: j === 5 ? -6 : 0 }
              )
            )
          : '') + box(k, 0, -30 + 50 * i, 153, 9, 3, 'wood', 2)
    ) +
    (shelf ? '' : both(panel))
  );
}

const foam = (k, t) =>
  each(9, (i) => {
    const f = (t + i / 9) % 1;
    return k.oval(
      -66 + i * 16,
      -29 - 38 * f,
      10 + 6 * (i % 2),
      10 + 6 * (i % 2),
      '#f8feff',
      0.87 * k.hold(f, 0, 0.24, 0.68, 1)
    );
  });
export const room = {
  sofa(k, t, c = 'teal') {
    return (
      both((s) => box(k, s * 65, 64, 16, 32, 5, 'wood', 4)) +
      box(k, 0, -8, 174, 116, 32, c, 8) +
      both(
        (s) => box(k, s * 39, -29, 75, 80, 19, c, 5) + k.oval(s * 35, -29, 5, 5, k.ink(c), 0.48)
      ) +
      box(k, 0, 34, 180, 51, 14, c, 8) +
      rect(k, 0, 19, 152, 23, 12, cream, 0.17) +
      both((s) => box(k, s * 82, 18, 35, 79, 17, c, 7)) +
      k.line('M-88 1V18M-60-45Q-60-58-42-58', cream, 5, 0.69)
    );
  },
  chair: (k, t, c = 'coral') =>
    both((s) => box(k, s * 45, 8, 15, 168, 5, 'wood', 4)) +
    box(k, 0, -54, 120, 56, 13, c) +
    k.line('M-46-65H15', cream, 5, 0.64) +
    box(k, 0, 18, 129, 27, 9, c),
  desk: (k, t, c = 'wood') => k.table(0, 68, 190, 115, { tone: c }),
  bench: (k, t, c = 'wood') => k.bench(0, 70, 185, { tone: c }),
  wardrobe: cupboard,
  shelf: (k, t, c = 'wood') => cupboard(k, t, c, true),
  fridge(k, t, c = 'sky') {
    return (
      box(k, 0, 0, 146, 194, 20, c, 8) +
      box(k, 0, -63, 140, 60, 13, 'paper') +
      rect(k, 0, 27, 123, 111, 10, '#98c4d2') +
      rect(k, 0, 18, 109, 91, 5, '#c7e6ec') +
      k.line('M-48-70H-18', '#79aaa9', 7) +
      k.line('M-57 21H57M-51 64H51', cream, 7) +
      k.path('M-24-54Q-20-64-14-58L-2-42L-27-43Z', '#fd7f5e') +
      k.oval(33, -61, 10, 10, 'gold')
    );
  },
  closedFridge: (k, t, c = 'teal') =>
    box(k, 0, 0, 134, 194, 20, c, 9) +
    k.line('M-63-31H59', k.ink(c), 7) +
    k.line('M-45-71V-50M-45-12V28', cream, 8) +
    k.at(
      18,
      -58,
      rect(k, 0, 0, 34, 42, 3, 'paper') + k.oval(0, -16, 6, 6, 'coral') + k.heart(1, 3, 10),
      { angle: 11 }
    ),
  washer(k, t, c = 'paper') {
    return (
      box(k, 0, 0, 160, 188, 12, c, 8) +
      rect(k, 0, -68, 142, 38, 8, 'sky') +
      k.line('M-53-71H-22', '#4772a7', 7) +
      ball(k, 43, -68, 13, 'navy') +
      k.oval(0, 14, 64, 64, 'steel') +
      k.oval(0, 15, 53, 53, 'navy') +
      k.at(
        0,
        15,
        k.path('M-47 0Q-42-47-5-47C44-46 61 19 29 36Q-5 5-47 0Z', 'blue') +
          k.path('M-46-1Q-9-24 0 3Q13 24 40 14C19 69-49 48-46-1Z', 'pink') +
          k.oval(-11, 11, 14, 14, 'paper', 0.74) +
          k.oval(19, -23, 10, 10, 'paper', 0.7),
        { angle: 360 * t * 2 }
      ) +
      k.line('M-40 5Q-35-15-16-23', cream, 7, 0.87)
    );
  },
  sink(k, t, c = 'wood') {
    const d = (k.after(t, 0.22) * 3) % 1;
    return (
      counter(k, c) +
      k.line('M-63-26V-66Q-62-90-40-90Q-13-90-13-63', 'steel', 15) +
      k.line('M-67-35V-65Q-65-84-50-86', cream, 4.7) +
      k.oval(-13, -56 + 45 * d * d, 5, 7, 'sky', 1 - d * d) +
      k.oval(0, -17, 65, 10, '#739ab8') +
      foam(k, t)
    );
  },
  tap(k, t) {
    const u = (t * 3) % 1;
    return (
      box(k, -41, -6, 32, 132, 9, 'steel') +
      box(k, -41, 58, 74, 20, 6, 'navy') +
      k.line('M-39-29H22Q58-29 58 2', 'steel', 32) +
      box(k, 58, 7, 45, 19, 5, 'steel') +
      box(k, -40, -77, 83, 22, 10, 'coral') +
      k.oval(-40, -80, 11, 11, 'blue') +
      k.line('M-48 38V-22Q-47-39-30-39H30', cream, 6, 0.76) +
      k.at(
        58,
        23 + 58 * u * u,
        k.path('M0-15Q26 13 0 15Q-23 13 0-15Z', 'blue') + k.oval(-4, 3, 3, 4, cream),
        { scale: k.hold(u, 0, 0.25, 0.8, 1) }
      )
    );
  },
  shower(k, t) {
    return (
      k.line('M-77 82V-49Q-77-88-28-88Q10-88 10-60', 'steel', 17) +
      k.path('M-41-22Q-31-68 11-68Q54-68 60-22Z', 'steel') +
      box(k, 10, -22, 118, 16, 8, 'navy') +
      each(5, (i) =>
        each(3, (j) => {
          const f = (t * 4 + j / 3 + i / 5) % 1;
          return k.oval(-34 + i * 22, -11 + 100 * f, 4, 10, 'blue', k.hold(f, 0, 0.1, 0.8, 1));
        })
      )
    );
  },
  bath: (k, t) =>
    both((s) => box(k, s * 58, 65, 20, 31, 5, 'steel')) +
    k.path('M-95 0H93Q90 62 45 64H-42Q-87 61-95 0Z', 'paper') +
    k.line('M-77 14Q-72 38-53 45', '#f4be90', 6) +
    k.at(0, 27, foam(k, t)) +
    box(k, 0, -5, 200, 20, 10, 'sky'),
  oven: (k, t) =>
    box(k, 0, 0, 167, 174, 16, 'paper', 7) +
    rect(k, 0, 14, 140, 116, 9, 'navy') +
    rect(k, 0, 23, 117, 78, 6, '#513741') +
    k.oval(0, 23, 86, 87, 'glow', 0.26 + 0.12 * k.swing(t, 3)) +
    each(4, (i) => ball(k, -51 + i * 35, -63, 11, 'steel')) +
    k.line('M-55-29H55', 'steel', 8) +
    k.line('M-45 47H45', '#f78e43', 5),
  bed: (k, t, c = 'sky') =>
    box(k, -84, 15, 19, 132, 9, 'wood') +
    box(k, 0, 23, 178, 42, 13, 'paper') +
    k.at(-51, -3, box(k, 0, 0, 64, 28, 12, 'cream'), { angle: -9 }) +
    box(k, 30, 18, 112, 59, 12, c, 6) +
    k.line('M-6-6V34', cream, 8, 0.74) +
    box(k, 86, 34, 15, 93, 7, 'wood') +
    box(k, 0, 48, 184, 21, 5, 'wood'),
  pillow: (k) =>
    k.solid(
      'M-86-45Q-95-69-62-59Q0-45 66-59Q98-68 84-37Q75-7 87 36Q97 67 60 59Q0 46-60 61Q-98 72-84 34Q-75-3-86-45Z',
      'paper',
      7
    ) + k.line('M-67-28Q-63-42-40-37M49 42Q73 42 65 21', '#e7c7a6', 6),
  ovenGlove: (k) =>
    k.solid(
      'M-36 72Q-66-43-42-68C-17-92 32-75 31-23L42-35C60-58 86-17 69 1L30 58L24 72Z',
      'coral',
      7
    ) +
    box(k, -4, 69, 83, 32, 8, 'paper') +
    k.heart(-4, -7, 22, 'pink'),
  lamp: (k, t, c = 'gold') =>
    k.oval(0, 23, 121, 119, 'glow', 0.75 + 0.2 * k.swing(t)) +
    k.line('M0-98V-50', 'navy', 9) +
    ball(k, 0, 15, 29, 'paper') +
    k.solid('M-77 10Q-73-54 0-56Q72-54 78 10Z', c, 7) +
    k.line('M-56-9Q-41-33-19-37', cream, 7),
  bulb: (k, t) =>
    k.oval(0, -24, 119, 119, 'glow', 0.71 + 0.26 * k.swing(t)) +
    k.solid('M-28 47C-22 8-61 7-61-32C-59-106 61-106 61-32C62 3 26 10 28 47Z', 'gold', 7) +
    k.line('M-42-32Q-39-55-22-61M-10 42L-20-6L0 4L20-6L10 42', cream, 6) +
    box(k, 0, 61, 57, 38, 11, 'navy') +
    k.line('M-22 58L19 51M-22 71L19 64', 'steel', 6),
  table: (k, t, c = 'wood') => k.table(0, 71, 190, 126, { tone: c }),
  door: (k, t, c = 'coral') =>
    k.door(0, 90, 168, { tone: c, open: 0.92 * k.hold(t, 0.15, 0.4, 0.65, 0.95) }),
  shut: (k, t, c = 'teal') =>
    k.door(0, 90, 168, { tone: c, open: 1 - k.hold(t, 0.12, 0.37, 0.72, 0.98) }),
  window: (k, t, c = 'coral') =>
    k.window(0, 0, 124, 145, { shutters: c, open: 0.6 + 0.12 * k.swing(t) }),
  mirror: (k, t) =>
    k.oval(0, 0, 76, 97, 'wood') +
    k.oval(0, -2, 67, 86, 'sky') +
    k.line('M-45 7L13-56M11 6L41-26', '#d8f6ff', 12, 0.9) +
    k.sparkle(38, 20, 16 * k.beat(t, 0.1, 0.74)),
  art: (k, t) =>
    frame(
      k,
      k.oval(-24, -21, 23, 23, 'gold') +
        k.path('M-76 25L-41-7L-8 22L20-32L72 22V54H-76Z', 'teal') +
        k.path('M-76 37Q-4 0 72 29V54H-76Z', 'leaf')
    ) + k.sparkle(76, -63, 13 * k.beat(t, 0.12, 0.6)),
  landscape: (k, t) =>
    k.window(0, -5, 152, 143, {
      open: 0.9,
      inside:
        k.sun(-21, -37, 18, t) +
        k.path('M-79 27L-34-11L-3 6L41-27L76 9V80H-79Z', 'leaf') +
        k.path('M-91 45Q0 3 78 25V78H-87Z', 'teal'),
    }),
  plant: (k, t, c = 'coral') => k.plant(0, 89, 174, { pot: c, sway: k.swing(t, 2) }),
  cactus: (k, t) =>
    k.line('M0 46V-70M-51-26V-6Q-51 11 0 11M44-48V-25Q42-10 0-10', 'leaf', 28) +
    k.line('M-4-55V22M-54-29V-6M41-49V-32', '#a0ec8b', 5) +
    blossom(k, 4, -78, 18 + 3 * k.swing(t, 2), 'pink') +
    box(k, 0, 56, 83, 58, 12, 'coral') +
    box(k, 0, 29, 100, 21, 6, 'orange'),
  flower: (k, t, c = 'pink') =>
    k.line('M-4 91Q15 24 0-50', 'pine', 11) +
    leaf(k, 1, 39, 12, 1.35) +
    leaf(k, 2, 16, -89, 1.3) +
    k.at(0, -34, blossom(k, 0, 0, 60, c), { angle: 6 * k.swing(t) }),
  bouquet: (k, t) =>
    k.path('M-66-31L-8 92H15L69-24Z', 'paper') +
    leaf(k, 10, 2, -105, 1.7) +
    leaf(k, -7, 3, 20, 1.6) +
    each(5, (i) =>
      blossom(
        k,
        -55 + i * 26,
        -37 + (i % 2 ? 20 : -10),
        32,
        ['coral', 'gold', 'pink', 'plum', 'coral'][i]
      )
    ) +
    k.line('M-22 51L19 49', 'red', 9) +
    k.at(0, 53, k.heart(0, 0, 14), { angle: 4 * k.swing(t) }),
  soil: (k) =>
    k.path('M-95 42Q-67-4-46 1Q-22-72 39-12Q77 3 91 45Q10 79-95 42Z', '#844026') +
    k.line('M-64 23l14-10M-34 34l29-8M0-20l18 11M27 27l16 5', '#c6764a', 8) +
    leaf(k, 0, -25, -76, 0.8) +
    leaf(k, 3, -23, 9, 0.95),
};
