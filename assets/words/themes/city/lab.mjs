import { box, badge, seal, times, gloss, glint, tick } from './paint.mjs';
import { rule, page } from './paper.mjs';

export function apple(k, t) {
  return (
    k.path('M-3-45C-83-90-88 30-42 63Q-21 75-1 67Q30 78 46 58C89 0 64-77-3-45Z', 'red') +
    k.path('M-4-43Q22-63 56-34Q71-17 63 17Q49 59 20 64Q41 55 42 21Q47-24-4-43Z', '#a22b3b', 0.4) +
    k.line('M-49-12Q-44-31-26-35', '#ffdbb0', 9) +
    k.line('M-3-37Q-4-62-16-77', '#744021', 8) +
    k.at(
      -8,
      -57,
      k.path('M0 0Q15-36 56-19Q49 14 0 0Z', 'leaf') + k.line('M4-2L41-14', '#baed81', 4),
      { angle: 8 * k.swing(t) }
    )
  );
}

export function abacus(k, t) {
  return (
    box(k, 0, 0, 156, 132, 11, 'wood', 6) +
    box(k, 0, 0, 132, 107, 3, 'paper') +
    times(4, (row) => {
      const n = [4, 3, 2, 1][row],
        u = tick(k, t, 0.07 + row * 0.1, 0.2 + row * 0.1);
      return k.at(
        0,
        -37 + 25 * row,
        rule(k, -66, 0, 132, 'steel', 5) +
          times(5, (i) =>
            k.oval(4 + 13 * i - (i < n ? 60 * u : 0), 0, 6.8, 11, row % 2 ? 'teal' : 'coral')
          )
      );
    }) +
    rule(k, -64, -61, 62, '#ffdea4', 4)
  );
}

export function scorecard(k, t, n = '5') {
  return page(
    k,
    rule(k, -40, -49, 55, 'navy', 7) +
      times(3, (j) =>
        k.at(
          0,
          -25 + 19 * j,
          rule(k, -42, 0, 55) +
            (n === '1' || (n === '3' && j === 1)
              ? k.cross(31, 0, 8, 'red')
              : k.check(31, 0, 8, 'leaf'))
        )
      ) +
      k.at(16, 45, k.line(k.disc(0, 0, 20), 'red', 3) + k.write(n, 0, 0, 22, 'red'), {
        scale: tick(k, t, 0.16, 0.47),
      })
  );
}

function flower(k, t) {
  return (
    k.line('M0 67V-17', 'pine', 6) +
    k.path('M0 42Q-41 50-52 15Q-7 12 0 42ZM0 56Q38 58 51 24Q7 17 0 56Z', 'leaf') +
    k.at(
      0,
      -21,
      times(6, (i) =>
        k.at(0, 0, k.oval(0, -33, 17, 25, i % 2 ? 'coral' : 'pink'), { angle: 60 * i })
      ) + badge(k, 0, 0, 22, 'gold'),
      { angle: 5 * k.swing(t) }
    )
  );
}

export function flask(k, t, tone = 'teal') {
  const fizzy = times(4, (i) => {
    const u = (t + i / 4) % 1;
    return k.oval(
      -12 + 7 * i + 3 * k.swing(u),
      42 - 94 * u,
      3 + (i % 3),
      3 + (i % 3),
      '#ffffff',
      0.95 * k.beat(u, 0, 1)
    );
  });
  return (
    k.path('M-20-64H19V-24L62 44Q73 70 49 71H-52Q-72 70-61 45L-20-24Z', 'sky') +
    k.path('M-14-61H13V-22L55 46Q64 64 46 65H-45Q-61 65-53 45L-14-22Z', '#deffff', 0.94) +
    k.path(
      k.d`M-28 4Q-7 ${-6 + 10 * k.swing(t, 2)} 29 4L54 46Q64 64 46 65H-45Q-61 65-53 45Z`,
      tone
    ) +
    k.line('M-29 17L-43 43', '#f2fff9', 5.5, 0.77) +
    k.line('M21 22h12M21 34h17M21 46h24', '#fff9d6', 3.3) +
    fizzy +
    box(k, 0, -66, 54, 13, 5, 'teal', 2) +
    gloss(k, t, -21, -68, 37)
  );
}

export function microscope(k, t) {
  const focus = 7 * k.swing(t);
  return (
    k.line('M26-35C83-15 58 52 3 55', 'navy', 25) +
    k.line('M25-37C74-17 55 43 7 52', 'blue', 18) +
    k.at(
      -12,
      -27 + focus,
      box(k, 0, -28, 24, 49, 6, 'navy') +
        box(k, 0, -47, 39, 14, 4, 'teal') +
        box(k, 0, 2, 41, 57, 7, 'sky', 3) +
        box(k, 0, 26, 24, 20, 3, 'steel') +
        box(k, 0, 35, 34, 11, 3, 'navy') +
        k.line('M-11-18V7', '#e8f7ff', 5),
      { angle: 29 }
    ) +
    box(k, -20, 26, 106, 13, 5, 'navy', 3) +
    box(k, -32, 15, 51, 9, 4, 'steel') +
    k.oval(-33, 8, 7, 5, 'red') +
    badge(k, 38, -16, 16, 'teal', k.oval(0, 0, 7, 7, 'navy')) +
    box(k, 0, 64, 138, 22, 10, 'teal', 4)
  );
}

export function atom(k, t) {
  return (
    times(3, (i) => {
      const a = 2 * Math.PI * (t + i / 3);
      return k.at(
        0,
        0,
        k.line('M-80 0C-80-32 80-32 80 0S-80 32-80 0Z', 'blue', 4) +
          k.oval(80 * Math.cos(a), 24 * Math.sin(a), 9, 9, 'gold'),
        { angle: 60 * i }
      );
    }) + badge(k, 0, 0, 18, 'coral')
  );
}

export function globe(k, t) {
  return (
    box(k, 0, 64, 85, 15, 6, 'wood', 4) +
    k.line('M0 58V42M23-77C79-53 67 83-31 45', 'navy', 9) +
    k.at(
      0,
      -13,
      k.oval(0, 0, 57, 57, 'blue') +
        k.path(
          'M-49-23Q-42-43-27-48L-15-39L-18-27L0-13L-13-1L-14 8L-26 9L-34-4L-48-9ZM-21 9L1 11L16 21L2 36L-7 51Q-20 42-19 26ZM13-50L23-47L18-38L42-35L54-11L34-6L23-16L7-12L0-32Z',
          'leaf'
        ) +
        k.line('M-12-55Q20-17-12 55M-52-12Q-13 9 54 4', '#c4f4fe', 2, 0.56) +
        glint(k, t, -36, -32, 9),
      { angle: 19 + 4 * k.swing(t) }
    )
  );
}

export function robot(k, t) {
  const blink = k.beat(t, 0.13, 0.21);
  const bob = 4 * k.swing(t, 2);
  return (
    box(k, 0, 39, 83, 56, 17, 'steel', 4) +
    box(k, 0, 44, 55, 26, 5, 'teal') +
    times(3, (i) =>
      k.oval(-14 + 14 * i, 44, 5, 5, i === Math.round(3 * t) % 3 ? 'gold' : '#d0fff8')
    ) +
    k.at(
      0,
      bob,
      k.line('M0-51V-77', 'navy', 5) +
        k.oval(0, -76, 8, 8, 'coral') +
        box(k, 0, -13, 149, 38, 12, 'teal', 4) +
        box(k, 0, -15, 125, 93, 26, 'steel', 5) +
        box(k, 0, -14, 105, 66, 21, 'navy') +
        [-23, 23]
          .map((x) => k.oval(x + 3 * k.swing(t), -20, 8, 12 - 10 * blink, '#82fff0'))
          .join('') +
        k.line('M-11-1Q0 9 11-1', '#82fff0', 4),
      { angle: 5 * k.swing(t) }
    )
  );
}

export function ribbon(k, t) {
  return (
    k.line('M-72-73L5 20L66-74', 'blue', 29) +
    k.line('M-72-73L5 20L66-74', '#d8eaff', 6) +
    badge(k, 0, 24, 52, 'gold', seal(k, 0, 0, 36, 'orange')) +
    glint(k, t, 23, -14)
  );
}

export const lab = {
  apple,
  abacus,
  scorecard,
  flower,
  flask,
  microscope,
  atom,
  globe,
  robot,
  ribbon,
};
