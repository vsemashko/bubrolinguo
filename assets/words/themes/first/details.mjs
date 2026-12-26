import { each, both, ball, box, rect, cream } from './brush.mjs';
import { scene, shade, item, arrow } from './stage.mjs';

/** Seven columns from Monday, with a warmer weekend. The notes underneath echo the example. */
export function weekday(day, reminder, tone) {
  const x = 70 + (day - 1) * 56;
  return scene(
    tone,
    shade(232, 282, 196),
    (t, k) =>
      box(k, 240, 169, 431, 191, 21, 'paper', 9) +
      box(k, 240, 97, 429, 50, 16, 'teal') +
      both((s) => box(k, 240 + 157 * s, 72, 17, 45, 9, 'steel')) +
      each(7, (i) => {
        const current = i === day - 1;
        const dy = current ? 11 * k.beat(t, 0.17, 0.64) : 0;
        return k.at(
          70 + i * 56,
          178 - dy,
          rect(
            k,
            0,
            0,
            47,
            current ? 91 : 72,
            9,
            current ? 'coral' : i >= 5 ? '#f1ceb3' : '#d7e4db'
          ) +
            k.write(i + 1, 0, -6, 32, current ? '#ffffff' : 'navy') +
            (current ? k.check(0, 27, 15, cream) : '')
        );
      }),
    arrow(x, 20, x, 74, 0, 'red', 8),
    (t, k) =>
      k.at(
        385,
        260,
        ball(k, 0, 0, 44, 'paper') + item(reminder, 0, -1, 76)(t, k) + ball(k, 0, -40, 8, 'red'),
        { angle: 6 * k.swing(t, 2) }
      )
  );
}

export function portico(t, k) {
  return (
    box(k, 0, 73, 195, 26, 4, 'steel') +
    rect(k, 0, 10, 166, 104, 0, '#7087a1') +
    each(5, (i) =>
      k.at(
        i * 36 - 72,
        12,
        box(k, 0, 0, 20, 115, 3, 'paper', 3) + both((s) => rect(k, 0, s * 50, 26, 12, 3, 'cream'))
      )
    ) +
    k.path('M-100-48L0-95L100-48L97-33H-98Z', 'paper') +
    k.path('M-71-49L0-84L71-49Z', 'teal') +
    k.star(0, -62, 13)
  );
}

export function van(t, k) {
  return (
    box(k, -28, -18, 136, 107, 9, 'blue') +
    k.line('M-75-45H23M-75-25H23M-75-5H23', 'sky', 5, 0.63) +
    rect(k, -3, 38, 195, 23, 4, 'navy') +
    k.path('M43-44H70L101-2V36H43Z', 'coral') +
    k.path('M54-34H68L89-4H54Z', 'sky') +
    k.line('M91 15H97', cream, 7) +
    [-66, -26, 68]
      .map((x) =>
        k.at(
          x,
          49,
          k.oval(0, 0, 20, 20, 'navy') +
            k.oval(0, 0, 11, 11, 'steel') +
            k.at(0, 0, k.line('M-7 0H7', 'navy', 3), { angle: 720 * t })
        )
      )
      .join('')
  );
}

export function chalkboard(t, k) {
  return (
    box(k, 0, 0, 198, 144, 6, 'wood', 6) +
    rect(k, -1, -1, 181, 125, 1, 'pine') +
    k.line('M-75-11L-42-49L-11-11ZM6-44L41-44L41-13H6ZM-71 15H12M-71 31H-6', cream, 4) +
    k.line(k.d`M-74 48H${-69 + 83 * k.hold(t, 0.17, 0.61, 0.82, 1)}`, cream, 4) +
    box(k, 50, 52, 55, 18, 3, 'coral', 3)
  );
}

export function wedge(t, k) {
  return (
    k.path('M-81 27L-36-54L87-31V43L-81 72Z', 'orange') +
    k.path('M-82 21L85-30V38L-82 72Z', 'gold') +
    k.path('M-82 22L-36-56L85-30Z', '#ffe178') +
    [
      [-29, -22, 13],
      [25, -28, 8],
      [54, 8, 11],
      [-28, 38, 10],
      [14, 20, 6],
    ]
      .map(
        ([x, y, r]) =>
          k.oval(x, y, r, 0.74 * r, '#cb7430') +
          k.oval(x + 2, y + 2, r - 2, 0.74 * r - 2, '#de9238')
      )
      .join('')
  );
}

export function ship(t, k) {
  return k.at(
    0,
    0,
    box(k, 7, -6, 93, 43, 6, 'steel') +
      box(k, 14, -37, 55, 32, 5, 'navy') +
      each(3, (i) => rect(k, -2 + i * 15, -39, 8, 12, 1, 'sky')) +
      k.line('M5-51V-93', 'navy', 5) +
      k.path('M6-93L52-78L6-65Z', 'coral') +
      k.path('M-96 7H98L65 67H-66Z', 'navy') +
      k.path('M-80 44H77L64 68H-66Z', 'coral') +
      each(5, (i) => k.oval(-58 + 29 * i, 25, 7, 7, 'sky')),
    { angle: 5 * k.swing(t, 2) }
  );
}

export function weight(t, k) {
  return (
    k.line('M-86 0H86', 'steel', 18) +
    both((s) =>
      k.at(51 * s, 0, box(k, 0, 0, 29, 116, 8, 'navy') + box(k, 27 * s, 0, 23, 84, 7, 'blue'))
    )
  );
}

export function sock(t, k) {
  return (
    k.solid('M-56-87H18L10 19Q21 39 61 39C95 44 89 92 43 90L-31 81Q-66 77-56 34Z', 'teal', 6) +
    box(k, -20, -78, 86, 24, 7, 'cream') +
    k.line('M-49-39H10M-49-20H10', cream, 7) +
    k.path('M49 40Q20 59 44 89C90 93 98 37 49 40Z', 'gold')
  );
}

export function cone(t, k) {
  return (
    k.path('M-54-3H52L5 99Z', 'orange') +
    k.line('M-33 10L18 60M-16 2L26 39M25 25L-7 54', '#a45220', 5, 0.48) +
    k.oval(0, -19, 58, 39, 'cream') +
    k.oval(-22, -45, 37, 35, 'pink') +
    k.oval(29, -38, 30, 31, 'gold') +
    ball(k, 4, -72, 17, 'red') +
    k.line(k.d`M-30-13V${24 * k.beat(t, 0.13, 0.72)}`, 'pink', 13)
  );
}

export function snowman(t, k) {
  return (
    k.oval(0, 44, 55, 47, 'paper') +
    k.line('M-46 34l-41-17M47 36l29 23', 'wood', 8) +
    k.at(
      7,
      -20,
      k.oval(0, 0, 44, 40, 'paper') +
        both((s) => k.oval(14 * s, -6, 5, 7, 'navy')) +
        k.path('M-3 0L42 11L-1 13Z', 'orange') +
        k.line('M-11 25Q-2 17 10 25', 'navy', 4) +
        box(k, 0, -43, 80, 17, 7, 'coral') +
        box(k, 0, -66, 61, 44, 17, 'teal'),
      { angle: 17 + 8 * k.swing(t, 2) }
    ) +
    k.line('M0 42v1M-3 66v1', 'navy', 12)
  );
}

export function diploma(t, k) {
  return (
    k.path('M-68-73H76V75H-68Z', 'paper') +
    both((s) => box(k, -4, s * 73, 162, 20, 7, 'cream')) +
    k.line('M-42-41H49M-42-20H30M-42 2H46', '#8d9198', 7) +
    k.path('M13 29L50 21L67 87L45 80L28 92Z', 'coral') +
    ball(k, 30, 29, 24, 'gold') +
    k.star(30, 26, 16, 'red')
  );
}

export function lampShade(t, k) {
  const light = k.hold(t, 0.2, 0.47, 0.71, 0.96);
  return (
    k.oval(27, -45, 92, 70, 'glow', light * 0.86) +
    k.line('M-30 72L-72-9L-16-66L25-54', 'navy', 11) +
    box(k, -30, 73, 95, 21, 11, 'teal') +
    ball(k, -71, -8, 14, 'gold') +
    k.at(
      32,
      -46,
      k.oval(0, 10, 16, 16, 'gold') + k.path('M-45 8Q-29-47 4-45Q36-42 46 8Z', 'teal'),
      { angle: -31 }
    )
  );
}
