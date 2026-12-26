import { badge, box, glint, gloss, heart, plus, profile, seal, tick, times } from './paint.mjs';

export function rule(k, x, y, length, tone = '#9394a2', width = 5) {
  return k.line(k.d`M${x} ${y}h${length}`, tone, width);
}

export function signature(k, t) {
  const u = tick(k, t, 0.07, 0.54);
  const ink =
    'M-42 6C-20-2-29-24-36-14C-41-7-31 13-21 7C-12 4-10-19-17-12C-26-1-12 13-5 5Q0-7 4 2Q7 11 13 0Q18-6 21 3Q24 9 30-1Q33-7 38-1';
  // Stroke length, rather than a clip, lets the original and a copy sit side by side.
  return `<g stroke-dasharray="${k.n(188 * u)} 200">${k.line(ink, '#315fbb', 4.2, Math.min(1, 13 * u))}</g>`;
}

export function page(k, content, tone = 'paper') {
  return (
    box(k, 0, 0, 115, 148, 6, tone, 5) +
    content +
    k.path('M34-74H57V-49L34-52Z', '#d4c2b9') +
    k.path('M34-74H58V-49Z', '#fffdf4') +
    k.line('M-46-64h34', '#ffffff', 3.5)
  );
}

export function document(k, t, mark = '') {
  return page(
    k,
    rule(k, -42, -46, 53, 'navy', 8) +
      rule(k, -42, -26, 79) +
      rule(k, -42, -13, 70) +
      rule(k, -42, 0, 77) +
      rule(k, -42, 13, 48) +
      (mark || rule(k, -39, 49, 59, '#beb6a5', 2) + k.at(-8, 41, signature(k, t), { scale: 0.78 }))
  );
}

export function rosette(k, t, color = 'red') {
  return (
    k.path('M-18 17L-34 74L-12 66L-3 80L9 18Z', color) +
    k.path('M4 23L13 75L24 62L42 68L23 10Z', color) +
    k.path(k.scallop(0, -8, 43, 12), color) +
    badge(k, 0, -10, 32, 'gold', seal(k, 0, 0, 22, '#fff9d1')) +
    glint(k, t, -13, -34, 11)
  );
}

export function form(k, t, kind = 'part') {
  const line = (i) => {
    const y = -13 + i * 29;
    const width = [72, 53, 64][i];
    const f =
      kind === 'blank'
        ? 0
        : kind === 'full'
          ? 1
          : k.hold(t, 0.03 + 0.18 * i, 0.21 + 0.18 * i, 0.82, 0.97);
    return (
      k.line(k.pill(0, y, 90, 20, 3), '#9dabc0', 2) +
      (f
        ? k.line(
            Array.from({ length: 31 }, (_, j) => {
              const x = j / 30;
              return k.d`${j ? 'L' : 'M'}${-38 + width * x * f} ${y + 4 * k.swing(x * f, 4 + i, 0.27)}`;
            }).join(''),
            'blue',
            3.4
          )
        : '')
    );
  };
  return page(
    k,
    profile(k, -28, -44, 16, 'teal') +
      rule(k, -3, -50, 28, 'navy', 5.5) +
      rule(k, -3, -37, 41) +
      times(3, line)
  );
}

function diploma(k, t) {
  return (
    box(k, 0, 0, 154, 118, 7, 'paper', 5) +
    k.line(k.pill(0, 0, 139, 104, 4), '#d7a254', 3) +
    k.line(k.pill(0, 0, 130, 95, 3), '#edc167', 1.5) +
    rule(k, -35, -32, 70, 'navy', 7) +
    rule(k, -50, -15, 100) +
    rule(k, -50, -2, 91) +
    rule(k, -44, 32, 49, '#ccbaa8', 2) +
    k.at(-23, 26, signature(k, t), { scale: 0.57 }) +
    k.at(42, 34, rosette(k, t), { scale: 0.62, angle: -8 })
  );
}

function passport(k, t, tone = 'wine') {
  return (
    box(k, 0, 0, 116, 146, 11, 'paper', 4) +
    box(k, 0, -3, 117, 146, 9, tone, 4) +
    k.line('M-46-69V65', '#391f38', 3, 0.41) +
    k.line('M-36-66H34', '#ffffff', 3, 0.44) +
    k.line(
      k.disc(5, -9, 32) +
        'M5-41C-16-26-16 7 5 23C26 7 26-26 5-41M-26-9H36M-21-26Q5-20 31-26M-21 8Q5 3 31 8',
      '#ffdf81',
      3.5
    ) +
    k.line(k.pill(4, 44, 31, 16, 2), '#ffdf81', 3) +
    k.oval(4, 44, 4, 4, 'gold') +
    glint(k, t, -9, -34)
  );
}

export function idCard(k, t, tone = 'sky') {
  return (
    box(k, 0, 0, 156, 106, 11, tone, 5) +
    k.path('M-78-15Q0 1 78-14V43Q78 53 67 53H-67Q-78 53-78 43Z', 'paper') +
    rule(k, -61, -34, 69, 'paper', 7) +
    profile(k, -40, 14, 24, 'blue') +
    rule(k, -3, 0, 57, 'navy', 6) +
    rule(k, -3, 15, 66) +
    rule(k, -3, 29, 44) +
    box(k, 48, -32, 32, 19, 3, 'paper') +
    k.path('M32-32H64V-23H32Z', 'red') +
    gloss(k, t, -50, -32, 60)
  );
}

export function scroll(k, t) {
  return (
    k.path('M-47-59Q-18-80 39-66L51 60Q13 78-48 61Z', 'cream') +
    box(k, 0, -59, 116, 24, 12, 'wood', 4) +
    box(k, 0, 61, 116, 24, 12, 'wood', 4) +
    box(k, 0, -60, 96, 23, 8, 'paper') +
    box(k, 0, 59, 96, 23, 8, 'paper') +
    rule(k, -26, -29, 52, 'wine', 7) +
    rule(k, -33, -11, 68, '#b57752') +
    rule(k, -33, 1, 63, '#b57752') +
    rule(k, -33, 13, 69, '#b57752') +
    k.at(18, 36, rosette(k, t), { scale: 0.5 })
  );
}

export function book(k, t, tone = 'red') {
  return (
    box(k, 0, 4, 128, 139, 11, k.ink(tone), 3) +
    box(k, 1, 0, 121, 138, 9, 'paper', 3) +
    k.line('M-47 61H55', '#dec6a6', 2) +
    box(k, -2, -8, 127, 133, 9, tone, 3) +
    rule(k, -46, -65, 87, '#fff5cf', 3.8) +
    k.line('M-46-62V48', '#482136', 3, 0.29) +
    box(k, 7, -24, 76, 45, 5, 'cream', 2) +
    rule(k, -18, -29, 50, 'navy', 5) +
    rule(k, -10, -16, 34, 'wood', 4) +
    k.path('M22 56V81L32 75L41 82V56Z', 'gold') +
    gloss(k, t, -27, -56, 70)
  );
}

export function opened(k, t, details = '') {
  const sway = 4 * k.swing(t);
  return (
    k.path('M-84-50Q-40-60 0-44Q40-60 84-50V61Q41 52 0 69Q-43 52-84 61Z', 'teal') +
    k.path('M-80-48Q-40-61 0-42Q40-61 80-48V55Q39 47 0 60Q-39 47-80 55Z', '#dab58d') +
    k.path(
      k.d`M-75 ${-54 + sway}Q-40-69 0-49Q39-70 75 ${-53 - sway}V49Q35 39 0 55Q-36 37-75 49Z`,
      'paper'
    ) +
    k.line('M0-49V55', '#c69b80', 3.6, 0.56) +
    (details ||
      times(2, (j) =>
        times(6, (i) =>
          rule(
            k,
            -62 + 74 * j,
            -37 + 13 * i,
            i % 3 === 2 ? 36 : 48,
            i === 0 ? 'coral' : '#bfa895',
            4
          )
        )
      )) +
    k.path('M45-58V-22L53-30L60-23V-59Z', 'coral')
  );
}

/** A writing tool around its midpoint. Its tip is 82 units below the origin. */
export function pen(k, t, pencil = false) {
  return (
    k.path('M-14 45L0 82L14 45Z', pencil ? 'cream' : 'steel') +
    k.path('M-5 69L0 82L5 69Z', 'navy') +
    box(k, 0, -12, 28, 119, 5, pencil ? 'gold' : 'blue', 2) +
    k.line('M-6-61V39', '#fff5ca', 4, 0.62) +
    rule(k, -12, -55, 24, pencil ? 'steel' : 'gold', 8) +
    (pencil
      ? box(k, 0, -72, 29, 17, 5, 'pink')
      : box(k, 0, -76, 17, 14, 3, 'navy') + k.line('M12-53H18V-14', 'gold', 6)) +
    glint(k, t, -8, -53, 7)
  );
}

function stamp(k, t, plain = false) {
  return (
    k.path('M-29-43Q-37-81 0-81Q38-81 28-43Q15-18 21 16H-21Q-14-19-29-43Z', 'wood') +
    k.line('M-20-52Q-24-66-7-71', '#ffe7a7', 5) +
    box(k, 0, 23, 123, 33, 10, 'navy', 4) +
    box(k, 0, 48, 105, 19, 5, 'red', 4) +
    rule(k, -47, 18, 55, '#9494b7', 5) +
    (plain ? '' : k.oval(0, 75, 60, 8, '#da3142', 0.15 + 0.34 * tick(k, t)))
  );
}

export function envelope(k, t, tone = 'cream') {
  return (
    box(k, 0, 0, 154, 102, 9, tone, 5) +
    k.path('M-74 45L-12-9L14-9L74 45Z', '#e7ba8a', 0.56) +
    k.line('M-71 46L0-10L71 46', '#cd906a', 2.8, 0.72) +
    k.path('M-76-42Q-76-51-66-51H66Q76-51 76-42L7 12Q0 18-7 12Z', 'paper') +
    k.line('M-72-38L-7 13Q0 18 7 13L72-38', '#ae7857', 3.3, 0.66) +
    heart(k, 0, 12, 16 + 1.6 * k.swing(t, 2), 'red')
  );
}

export function folder(k, t, tone = 'gold') {
  return (
    k.path('M-77-50Q-77-61-65-61H-17L-6-49H68Q77-49 77-41V54H-77Z', k.ink(tone)) +
    k.at(
      0,
      -6 - 12 * tick(k, t),
      box(k, 0, 0, 124, 111, 5, 'paper', 2) + rule(k, -49, -38, 57, 'navy') + rule(k, -49, -25, 92),
      { angle: -5 }
    ) +
    k.path('M-82-23Q-82-33-72-33H72Q82-33 82-23L75 53Q74 63 63 63H-63Q-74 63-75 53Z', tone) +
    rule(k, -66, -22, 64, '#fff6ca', 5) +
    box(k, 0, 17, 68, 31, 4, 'cream', 2) +
    rule(k, -20, 16, 40, '#b38b73')
  );
}

export function calendar(k, t, day = 10) {
  return (
    box(k, 0, 3, 136, 135, 13, 'paper', 5) +
    box(k, 0, -42, 136, 45, 12, 'coral', 3) +
    [-33, 33].map((x) => box(k, x, -65, 12, 27, 6, 'navy', 2)).join('') +
    k.write(day, 0, 21, 54, 'navy') +
    rule(k, -37, 56, 74, '#df653a', 3.5 * tick(k, t))
  );
}

const monthly = (k, t, selected = 17) =>
  box(k, 0, 0, 153, 131, 12, 'paper', 4) +
  box(k, 0, -46, 153, 39, 9, 'teal', 2) +
  [-42, 42].map((x) => box(k, x, -63, 12, 26, 6, 'navy', 2)).join('') +
  times(28, (i) => {
    const x = -57 + (i % 7) * 19,
      y = -11 + Math.floor(i / 7) * 18;
    return i === selected
      ? k.oval(x, y, 9 + 1.4 * k.swing(t, 2), 9 + 1.4 * k.swing(t, 2), 'coral')
      : box(k, x, y, 12, 11, 3, i % 7 > 4 ? '#f0aa90' : '#c6cbd3');
  });

function chalkboard(k, t) {
  return (
    k.line('M-49-33L-65 76M50-33L65 76', 'wood', 10) +
    box(k, 0, -6, 161, 117, 7, 'wood', 4) +
    box(k, 0, -8, 146, 100, 3, 'pine') +
    k.line('M-51-42H25M-51-25H39M-51-10H21', '#f8f6dd', 6) +
    k.check(37, 13, 16, '#ffe57d', tick(k, t)) +
    box(k, -19, 42, 37, 8, 2, 'paper')
  );
}

export function label(k, t, price = '25') {
  return (
    k.path('M-77-32L-44-65H67Q77-65 77-55V50Q77 60 67 60H-44L-77 27Z', 'coral') +
    k.path('M-77-36L-44-67H67Q77-67 77-57V44Q77 54 67 54H-44L-77 23Z', 'gold') +
    k.oval(-51, -7, 11, 11, '#aa541e') +
    k.line('M-55-8Q-89-17-86-45Q-78-70-61-49', '#8b4631', 4) +
    k.write(price, 18, -5, 49, 'wine') +
    glint(k, t, 56, -48, 11)
  );
}

export const papers = {
  document,
  form,
  diploma,
  passport,
  idCard,
  scroll,
  book,
  opened,
  pen,
  stamp,
  envelope,
  folder,
  calendar,
  monthly,
  chalkboard,
  label,
  rosette,
  pencil: (k, t) => pen(k, t, true),
  blank: (k, t) => form(k, t, 'blank'),
  resume: (k, t) =>
    page(
      k,
      profile(k, -24, -39, 21) +
        rule(k, 6, -46, 29, 'navy', 6) +
        rule(k, 6, -30, 37) +
        times(4, (i) => rule(k, -41, -3 + i * 15, [79, 47, 83, 60][i])) +
        gloss(k, t, -36, -48, 26)
    ),
  note: (k, t) => k.at(0, 0, document(k, t), { angle: 3 }),
  signature: (k, t) => k.at(0, 0, signature(k, t), { scale: 1.75 }),
  list: (k, t) =>
    page(
      k,
      times(3, (i) =>
        k.at(
          -24,
          -40 + i * 39,
          k.line(k.pill(-4, 0, 24, 24, 4), '#b2a898', 2.5) +
            k.check(-3, 0, 12, 'leaf', tick(k, t, 0.04 + i * 0.14, 0.19 + i * 0.14)) +
            rule(k, 20, 0, 46, '#738e92')
        )
      )
    ),
  medical: (k, t) => document(k, t, plus(k, 0, 41, 19 + 2 * k.swing(t), 'red')),
  fileStamp: (k, t) => document(k, t, k.at(12, 40, rosette(k, t), { scale: 0.46 })),
};
