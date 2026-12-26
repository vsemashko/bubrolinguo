import { badge, box, glint, gloss, heart, seal, tick, times } from './paint.mjs';
import { rule } from './paper.mjs';

export function scissors(k, t) {
  const open = 15 * k.swing(t, 2);
  return (
    [-1, 1]
      .map((side) =>
        k.at(
          0,
          0,
          k.path('M-8 9L-4-86Q14-72 8 13L9 35H-8Z', 'steel') +
            k.line('M-2-70L-4-12', '#fffefa', 3) +
            k.line('M0 19L-2 36', side < 0 ? 'blue' : 'coral', 13) +
            k.line(k.disc(-5, 54, 21), side < 0 ? 'blue' : 'coral', 11),
          { angle: (27 + open) * side, sx: side }
        )
      )
      .join('') + badge(k, 0, 0, 9, 'navy', k.oval(0, 0, 3, 3, 'paper'))
  );
}

export function ruler(k, t) {
  return (
    box(k, 0, 0, 166, 45, 5, 'gold', 5) +
    k.oval(-71, 3, 6, 6, '#a85b23') +
    times(11, (i) => k.line(k.d`M${-57 + i * 13}-21v${i % 5 === 0 ? 21 : 11}`, '#8e4a22', 3)) +
    rule(k, -53, 13, 116, '#ffec92', 3) +
    gloss(k, t, -49, 5, 104)
  );
}

export function eraser(k, t) {
  return k.at(
    0,
    0,
    box(k, 0, 1, 152, 77, 13, 'pink', 8) +
      k.line('M-57-25H51', '#ffd8d2', 6) +
      box(k, 23, 1, 87, 83, 4, 'teal', 4) +
      k.path('M-21-26L66 8V24L-21-10Z', '#9cd8c7', 0.66) +
      k.line('M-13 30H52', '#cdfff3', 4) +
      seal(k, 25, 0, 21, '#fffae7') +
      glint(k, t, -38, -26, 10),
    { angle: -29 }
  );
}

export function notebook(k, t) {
  return (
    box(k, 0, 0, 114, 151, 9, 'blue', 6) +
    box(k, 3, -2, 104, 143, 6, 'paper', 2) +
    times(8, (i) => rule(k, -33, -48 + i * 14, 78, '#b3cad6', 2.4)) +
    k.line('M-19-62V61', '#dc8b80', 2.5) +
    times(6, (i) =>
      k.at(-49, -54 + i * 21, k.oval(5, 0, 5, 5, 'navy') + rule(k, -11, 0, 16, 'steel', 5))
    ) +
    k.line(
      'M-7-35Q0-45 3-36Q5-42 9-35Q11-41 18-36L38-36M-7-22Q0-31 6-21Q8-27 21-22',
      '#4162ae',
      3.3,
      tick(k, t)
    )
  );
}

export function trophy(k, t) {
  return (
    k.line('M-42-49H-71Q-71 1-28 1M42-49H71Q71 1 28 1', 'orange', 11) +
    box(k, 0, 23, 21, 56, 7, 'gold', 3) +
    k.path('M-51-64C-50 47 50 47 51-64Z', 'gold') +
    box(k, 0, -66, 113, 13, 6, 'gold', 2) +
    k.line('M-38-48Q-37-22-21-10', '#fff9bd', 6) +
    seal(k, 4, -32, 23, '#d58021') +
    box(k, 0, 49, 61, 13, 5, 'orange', 3) +
    box(k, 0, 63, 91, 21, 6, 'navy', 5) +
    box(k, 0, 64, 43, 11, 3, 'gold') +
    glint(k, t, 43, -65, 13)
  );
}

export function suitcase(k, t) {
  return (
    k.line('M-19-27V-72H19V-27', 'navy', 9) +
    k.line('M-19-44V-65M19-44V-65', 'steel', 5) +
    box(k, -34, 71, 16, 19, 7, 'navy') +
    box(k, 34, 71, 16, 19, 7, 'navy') +
    box(k, 0, 6, 109, 117, 16, 'coral', 6) +
    k.line('M-37-23V43M35-23V43M-11-23V43M13-23V43', '#b4423b', 5, 0.6) +
    k.line('M-40-35Q-38-44-30-44H18', '#ffd1ad', 4.4) +
    badge(k, -21, -9, 17, 'sky', seal(k, 0, 0, 12, 'paper')) +
    k.at(23, 23, box(k, 0, 0, 37, 29, 4, 'paper') + heart(k, 0, 0, 11), {
      angle: -9 + 4 * k.swing(t),
    })
  );
}

export function gift(k, t, tone = 'coral') {
  return (
    box(k, 0, 17, 125, 92, 8, tone, 5) +
    box(k, 0, 18, 23, 90, 3, 'gold') +
    k.at(
      0,
      -29 - 9 * tick(k, t),
      k.line('M-4-9C-63-4-38-75 0-12C47-76 57-10 4-8', 'gold', 11) +
        box(k, 0, 0, 141, 29, 8, tone, 5) +
        box(k, 0, -1, 26, 30, 4, 'gold') +
        rule(k, -58, -7, 31, '#ffedcd', 4),
      { angle: -5 * k.beat(t, 0.07, 0.63) }
    ) +
    glint(k, t, 19, -63, 11)
  );
}

export function parcel(k, t) {
  return (
    k.path('M-74-43L-32-66L76-46V44L32 67L-74 49Z', 'wood') +
    k.path('M-74-43L-32-66L76-46L32-24Z', '#ffd68a') +
    k.path('M-74-43L32-24V67L-74 49Z', '#e7a458') +
    k.path('M-36-36L6-59L27-55L-15-32V-4L-20-10L-27-6L-36-11Z', 'cream') +
    k.at(
      -38,
      22,
      box(k, 0, 0, 51, 29, 3, 'paper') +
        k.line('M-19-7v14M-12-7v14M-2-7v14M7-7v14M17-7v14', 'navy', 3) +
        k.line('M-7-7v14M12-7v14', 'navy', 4),
      { angle: 9 }
    ) +
    k.line('M13 46V19M4 28L13 18L22 30M2 50L24 54', '#853d20', 4) +
    gloss(k, t, -21, -47, 27)
  );
}

export function microphone(k, t) {
  const sound = tick(k, t);
  return k.at(
    0,
    0,
    k.path('M-20 1L-14 76Q0 88 14 76L20 1Z', 'navy') +
      box(k, 0, 21, 36, 13, 4, 'coral') +
      k.oval(0, -32, 44, 45, 'navy') +
      k.oval(0, -35, 41, 40, 'steel') +
      times(6, (j) =>
        times(6, (i) => {
          if ((i - 2.5) ** 2 + (j - 2.5) ** 2 > 9) return '';
          return k.oval((i - 2.5) * 10, -35 + (j - 2.5) * 10, 2.4, 2.4, '#667792');
        })
      ) +
      rule(k, -39, -36, 78, 'navy', 7) +
      k.line('M-5 38V62', '#a4a8cc', 4, 0.65) +
      k.line('M-50-23L-67-18M-49-46L-69-54M51-24L66-18M51-45L70-54', 'gold', 5, sound),
    { angle: 21 }
  );
}

export function gear(k, t, tone = 'teal') {
  return k.at(
    0,
    0,
    times(8, (i) => k.at(0, 0, box(k, 0, -57, 29, 33, 6, tone), { angle: 45 * i })) +
      k.oval(0, 0, 58, 58, tone) +
      k.oval(0, 0, 36, 36, k.ink(tone), 0.72) +
      k.oval(-1, -2, 29, 29, '#fff2d6') +
      k.oval(0, 0, 16, 16, 'navy') +
      k.line('M-44-17Q-36-34-18-43', '#fff8dc', 6, 0.71),
    { angle: t * 360 }
  );
}

export function lamp(k, t) {
  const u = tick(k, t);
  return (
    k.oval(0, -21, 102, 105, 'glow', u) +
    k.path(
      'M-48-20C-60-96 60-96 48-20Q45-4 23 25V41H-23V25Q-45-4-48-20Z',
      u > 0.42 ? 'gold' : 'steel'
    ) +
    k.line('M-34-29Q-33-45-18-50', '#fffee9', 8) +
    k.line('M-8 38V3Q-29-30-3-7Q27-33 10 3V38', '#aa5c21', 4) +
    box(k, 0, 49, 51, 32, 8, 'navy', 4) +
    k.line('M-17 42H16M-17 53H16', 'steel', 5) +
    k.oval(0, 69, 13, 6, 'navy') +
    k.burst(0, -19, 63, k.span(t, 0.21, 0.83), { width: 5, count: 7, from: -0.33, to: 0.33 })
  );
}

export function factory(k, t) {
  return (
    k.puff(47, -63, 18, k.after(t, 0.29), { tone: '#fff8e4' }) +
    box(k, 45, -8, 27, 118, 4, 'coral') +
    k.line('M34-60H56M34-38H56', 'cream', 8) +
    k.path('M-76-6L-36-38V-8L13-38V-8L65-38V64H-76Z', 'teal') +
    box(k, -6, 57, 153, 16, 3, 'navy', 4) +
    times(
      3,
      (i) =>
        box(k, -55 + i * 44, 10, 27, 24, 4, 'paper') + k.line(k.d`M${-55 + i * 44} 2v17`, 'sky', 4)
    ) +
    box(k, -6, 44, 43, 25, 4, 'navy')
  );
}

export function chair(k, t, tone = 'blue') {
  return (
    k.line('M0 19V58M-41 69L0 55L41 69', 'navy', 10) +
    k.oval(-43, 70, 10, 10, 'navy') +
    k.oval(43, 70, 10, 10, 'navy') +
    box(k, 0, -29, 96, 98, 28, tone, 6) +
    k.line('M-35-46Q-34-64-17-66H14', '#ccf5ff', 6, 0.7) +
    k.line('M-53 20V-11M53 20V-11', 'navy', 9) +
    k.line('M-66-11h23M43-11h23', 'navy', 13) +
    box(k, 0, 17, 112, 30, 12, tone, 7) +
    gloss(k, t, -44, 7, 67)
  );
}

export function podium(k, t) {
  return (
    box(k, 0, 41, 166, 75, 4, 'teal', 4) +
    box(k, 0, 13, 64, 130, 6, 'blue', 5) +
    k.write('2', -57, 31, 21, 'paper') +
    k.write('3', 57, 31, 21, 'paper') +
    k.write('1', 0, 1, 35, 'paper') +
    seal(k, 0, 42, 18, 'gold') +
    glint(k, t, 9, 36, 8)
  );
}

export const tools = {
  scissors,
  ruler,
  eraser,
  notebook,
  trophy,
  suitcase,
  gift,
  parcel,
  microphone,
  gear,
  lamp,
  factory,
  chair,
  podium,
  cap: (k, t) =>
    k.path('M-52-12H50V37Q0 9-52 37Z', 'navy') +
    k.path('M-83-19L0-56L83-19L0 15Z', '#485782') +
    k.line('M0-22L67-10L66 29', 'gold', 7) +
    k.at(66, 29, k.line('M0 0V22', 'gold', 13), { angle: 17 * k.swing(t, 2) }) +
    k.oval(0, -22, 8, 7, 'gold'),
  tower: (k, t) =>
    box(k, 0, 0, 108, 151, 6, 'teal', 5) +
    times(4, (j) =>
      times(3, (i) =>
        box(
          k,
          -32 + 32 * i,
          -56 + j * 27,
          18,
          17,
          3,
          j === 1 && i === 2 && tick(k, t) > 0.42 ? 'gold' : 'sky'
        )
      )
    ) +
    box(k, 0, 57, 40, 36, 4, 'navy'),
};
