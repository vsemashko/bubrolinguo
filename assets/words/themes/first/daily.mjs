import { each, both, ball, box, rect, cream } from './brush.mjs';

function book(k, t, c = 'coral') {
  return (
    box(k, 0, 9, 147, 173, 10, k.ink(c), 4) +
    box(k, 1, 2, 142, 172, 8, 'paper') +
    k.line('M-51 83H56', '#e2b77e', 3) +
    k.path('M-41 56H-16V98L-28 91L-41 98Z', 'gold') +
    box(k, -2, -10, 150, 166, 10, c, 6) +
    rect(k, -56, -10, 9, 160, 2, k.ink(c), 0.46) +
    k.line('M-30-62H46M-21-46H37', cream, 5, 0.82) +
    k.star(4, 10, 35, 'gold')
  );
}

function openBook(k, t, c = 'blue') {
  const page = (s) =>
    k.at(
      0,
      0,
      k.path('M-3-50Q35-82 89-58L94 78Q45 57-3 83Z', c) +
        k.path('M0-57Q25-88 85-67V64Q52 42 0 78Z', 'paper') +
        k.path('M0-57L14-64V69L0 78Z', '#7c573c', 0.15) +
        each(5, (i) => k.at(0, -39 + 19 * i, k.line('M18 0Q41-10 73-3', '#ab8877', 4, 0.57))),
      { sx: s }
    );
  const turn = k.swing(t, 1, -0.25);
  return (
    page(-1) +
    page(1) +
    k.at(
      0,
      0,
      k.path('M0-56Q30-89 85-79V47Q40 41 0 78Z', 'cream') +
        each(4, (i) => k.at(0, -45 + 20 * i, k.line('M14 4Q45-14 74-8', '#c09676', 4))),
      { sx: turn, opacity: 1 - Math.abs(turn) ** 4 }
    )
  );
}

const nib = (k, c) =>
  box(k, 0, -13, 36, 148, 5, c, 4) +
  rect(k, 0, -55, 36, 15, 2, 'steel') +
  k.path('M-18 58H18L1 97Z', '#ffcb8a') +
  k.path('M-7 81H7L1 97Z', 'navy') +
  k.line('M-9-33V44', cream, 4, 0.72);

const lines = (k, t, mark) =>
  each(4, (i) => {
    const y = -32 + 28 * i;
    const u = k.hold(t, 0.07 + i * 0.1, 0.18 + i * 0.1, 0.8, 0.99);
    return (
      rect(k, -37, y, 20, 20, 4, '#e5d6bd') +
      k.line(k.d`M-14 ${y}H${24 + (i % 2) * 20}`, '#9b93a3', 6) +
      (mark ? k.check(-37, y, 13, 'leaf', u) : '')
    );
  });
const page = (k, t, mark = true) =>
  box(k, 0, 0, 146, 183, 12, 'teal', 6) +
  rect(k, -2, 2, 121, 156, 6, 'paper') +
  box(k, 0, -76, 70, 23, 5, 'steel') +
  k.oval(0, -81, 7, 7, 'navy') +
  lines(k, t, mark);
function letter(k, t, c = 'cream') {
  const u = k.hold(t, 0.15, 0.43, 0.71, 0.96);
  return k.letter(0, 16, 167, {
    open: u,
    sheet:
      rect(k, 0, 5, 126, 77, 5, 'paper') + k.line('M-47-15h91M-47 3H21M-47 20H39', '#648ca6', 5),
    tone: c,
  });
}
export const daily = {
  book,
  openBook,
  letter,
  list: page,
  folder: (k, t, c = 'gold') =>
    box(k, -40, -56, 99, 51, 11, c) +
    box(k, 0, 6, 180, 146, 12, c) +
    rect(k, 0, -1, 150, 116, 6, 'paper') +
    k.line('M-60-42h89M-60-26h114', 'steel', 5) +
    k.solid('M-98-17Q-101-28-86-27H87Q101-27 96-9L82 81H-80Z', c, 7) +
    rect(k, -37, 4, 59, 16, 3, cream),
  binder: (k, t, c = 'blue') =>
    box(k, 0, 0, 132, 190, 10, c, 7) +
    rect(k, -42, -2, 9, 181, 4, k.ink(c)) +
    rect(k, 8, -35, 68, 64, 5, 'paper') +
    k.line('M-14-49H32M-14-32H19', 'steel', 6) +
    k.oval(10, 44, 19, 19, 'steel') +
    k.oval(10, 44, 12, 12, 'navy'),
  newspaper: (k, _t) =>
    box(k, 0, 0, 174, 157, 8, 'paper', 4) +
    k.line('M-61-55H55', 'navy', 12) +
    rect(k, -33, -3, 75, 60, 4, 'sky') +
    k.oval(-44, -16, 11, 11, 'gold') +
    k.path('M-70 2L-46-3L-33 10L-17-12L4 13V27H-70Z', 'leaf') +
    each(5, (i) => k.line(k.d`M16 ${-29 + i * 13}H66`, 'steel', 5)) +
    k.line('M-66 44H70M-66 59H15', 'steel', 6),
  pen: (k, t, c = 'blue') => k.at(0, 0, nib(k, c), { angle: 38 }),
  rule: (k, _t) =>
    k.at(
      0,
      0,
      box(k, 0, 0, 172, 58, 8, 'gold') +
        each(14, (i) => k.line(k.d`M${-75 + 11 * i}-26v${i % 4 ? 12 : 24}`, '#88482d', 4)),
      { angle: -43 }
    ),
  briefcase: (k, t, c = 'wood') =>
    k.line('M-31-45V-73H31V-45', 'navy', 12) +
    box(k, 0, 9, 184, 129, 20, c, 7) +
    rect(k, 0, -21, 184, 68, 15, k.ink(c), 0.61) +
    both((s) => box(k, s * 51, 8, 21, 30, 4, 'gold', 3)) +
    k.line('M-66-38H28', cream, 5, 0.65),
  calculator: (k, t, c = 'navy') =>
    box(k, 0, 0, 136, 188, 12, c, 9) +
    rect(k, 0, -57, 110, 44, 6, '#b3dfab') +
    k.line('M-19-47H38', 'pine', 5) +
    each(12, (i) =>
      rect(
        k,
        -40 + (i % 4) * 27,
        -10 + 29 * Math.floor(i / 4),
        21,
        22,
        4,
        i % 4 === 3 ? 'coral' : 'paper'
      )
    ),
  keyboard: (k, t) =>
    box(k, 0, 0, 197, 107, 13, 'navy', 7) +
    each(21, (i) =>
      rect(
        k,
        -78 + (i % 7) * 26,
        -32 + 20 * Math.floor(i / 7),
        20,
        15,
        3,
        k.blend(k.colors.paper, k.colors.gold, k.hold(21 * t - i, 0, 0.25, 0.75, 1))
      )
    ) +
    rect(k, 0, 31, 104, 16, 4, 'steel'),
  remote: (k, _t) =>
    box(k, 0, 0, 79, 197, 23, 'navy', 7) +
    ball(k, -14, -65, 11, 'red') +
    each(9, (i) => rect(k, -21 + 21 * (i % 3), -35 + 19 * Math.floor(i / 3), 14, 11, 3, 'paper')) +
    k.oval(0, 46, 26, 26, 'steel') +
    ball(k, 0, 45, 17, 'teal'),
  laptop: (k, t, c = 'navy') =>
    box(k, 0, -12, 162, 128, 12, c) +
    rect(k, 0, -15, 144, 107, 7, 'sky') +
    k.path('M-82 44H81L100 67Q0 77-99 69Z', 'steel') +
    k.line('M-94 70H96', 'navy', 7) +
    k.line('M-60 55H61', cream, 6) +
    k.line('M-49-40H28M-49-20H6M-49 0H44', cream, 8) +
    k.line(k.d`M${-40 + 80 * k.swing(t) * 0.4} 14v14`, 'navy', 4),
  photo: (k, _t) =>
    box(k, 0, 0, 165, 186, 6, 'paper', 7) +
    rect(k, 0, -15, 137, 123, 4, 'sky') +
    k.oval(28, -44, 17, 17, 'gold') +
    k.path('M-68 1L-29-47L14 17L40-10L68 6V43H-68Z', 'leaf') +
    k.path('M-68 27Q4 6 68 35V45H-68Z', 'blue') +
    k.heart(48, 66, 12, 'coral'),
  badge: (k, t, c = 'teal') =>
    box(k, 0, 4, 192, 132, 15, 'paper', 7) +
    rect(k, 0, -44, 187, 26, 9, c) +
    rect(k, -53, 7, 57, 58, 5, 'sky') +
    k.oval(-53, -3, 14, 14, 'navy') +
    k.path('M-75 34Q-75 11-53 12Q-31 13-31 34Z', c) +
    k.line('M-6-9h72M-6 10H38M-6 31H65', 'steel', 7) +
    rect(k, 0, -57, 25, 30, 5, 'navy'),
  parcel: (k, t, c = 'wood') =>
    k.path('M-83-37L-21-70L85-46V49L25 81L-83 60Z', c) +
    k.path('M-83-37L-21-70L85-46L25-15Z', '#f4bd7a') +
    k.path('M25-15L85-46V49L25 81Z', '#904b2f') +
    k.path('M-40-29L23-60L43-56L-16-25V8L-41 3Z', 'cream') +
    k.at(
      -49,
      31,
      rect(k, 0, 0, 44, 26, 4, 'paper') + k.line('M-12-6v10M-5-6v10M6-6v10M12-6v10', 'navy', 3),
      { angle: 12 }
    ),
  gift(k, t, c = 'coral') {
    const lift = k.beat(t, 0.23, 0.72);
    return (
      box(k, 0, 27, 150, 117, 15, c, 6) +
      rect(k, 0, 27, 25, 115, 3, 'gold') +
      k.at(
        0,
        -34 - 30 * lift,
        both((s) =>
          k.at(0, -13, k.line('M0 0C11-48 59-15 44-1Q33 14 0 0Z', 'gold', 11), { sx: s })
        ) +
          box(k, 0, 1, 170, 39, 9, c, 5) +
          rect(k, 0, 0, 27, 39, 3, 'gold') +
          k.line('M-75-9h36', cream, 5, 0.67),
        { angle: 6 * lift }
      ) +
      k.sparkle(71, -35, 20 * lift)
    );
  },
  envelope: (k, t, c = 'cream') => k.letter(0, 0, 172, { tone: c }),
  medal: (k) =>
    k.path('M-82-87H-28L23 10H-28Z', 'blue') +
    k.path('M82-87H28L-23 10H28Z', 'coral') +
    ball(k, 0, 35, 59, 'gold') +
    k.line(k.disc(0, 32, 47), '#fbea91', 5) +
    k.star(0, 33, 35, 'orange'),
  trophy: (k) =>
    both((s) => k.at(0, 0, k.line('M58-54H87Q94 5 38 6', 'gold', 12), { sx: s })) +
    k.line('M0 0V64', 'orange', 18) +
    box(k, 0, 73, 124, 27, 6, 'wood') +
    k.solid('M-62-78H62Q64 25 0 26Q-65 25-62-78Z', 'gold', 8) +
    k.line('M-59-75H59M-44-52Q-42-19-31-14', cream, 8) +
    k.star(5, -30, 29, 'orange'),
  ring: (k) =>
    k.line(k.disc(0, 15, 60), 'orange', 22) +
    k.line(k.disc(-1, 11, 60), 'gold', 17) +
    k.path('M-39-68L-25-87H25L39-68L0-28Z', 'sky') +
    k.path('M-39-68H39L0-28Z', 'blue') +
    k.line('M-17-76L0-45L13-70', cream, 5),
  coins(k, t) {
    const stack = (x, num) =>
      each(num, (i) =>
        k.at(
          x,
          72 - i * 19,
          k.oval(0, 0, 42, 12, '#ba6118') +
            rect(k, 0, -9, 84, 17, 3, 'orange') +
            k.oval(0, -18, 42, 11, 'gold') +
            k.oval(-4, -19, 30, 7, '#ffe49a')
        )
      );
    return stack(-42, 7) + stack(39, 3) + k.sparkle(-78, -55, 20 * k.beat(t, 0.17, 0.71));
  },
  money: (k, _t) =>
    k.at(
      -3,
      -8,
      box(k, 0, 0, 181, 103, 10, 'leaf') +
        k.line(k.pill(0, -1, 155, 78, 8), cream, 5, 0.85) +
        k.oval(-2, 0, 34, 32, '#b5df8b') +
        both((s) => ball(k, s * 61, -1, 9, 'pine')),
      { angle: -20 }
    ) +
    ball(k, 41, 43, 38, 'gold') +
    k.star(41, 42, 20, 'orange'),
  card: (k, t, c = 'blue') =>
    box(k, 0, 0, 184, 121, 13, c, 7) +
    rect(k, 0, -26, 182, 24, 1, 'navy') +
    rect(k, -56, 14, 32, 24, 6, 'gold') +
    k.line('M-68 39H-38M-25 39H-8', cream, 5) +
    k.oval(47, 25, 17, 17, 'orange') +
    k.oval(67, 25, 16, 16, 'coral', 0.8),
  tag: (k, t, c = 'coral') =>
    k.line('M-41-34C-96-46-102-114-62-85Q-38-72-41-34', 'wood', 8) +
    k.solid('M-67-61L-8-73L85 21L14 87L-73-7Z', c, 7) +
    k.oval(-40, -39, 12, 12, 'paper') +
    k.line('M-14 24L44-7', 'paper', 8) +
    k.oval(-6, -8, 9, 9, 'paper') +
    k.oval(32, 32, 9, 9, 'paper'),
  mailbag: (k, _t) =>
    k.line('M-6 26V93', 'wood', 19) +
    box(k, 0, -13, 163, 116, 41, 'blue', 8) +
    box(k, -47, -10, 81, 112, 40, 'navy', 7) +
    k.at(-45, 0, k.letter(0, 0, 87), { angle: -14 }) +
    k.line('M45 15V-83', 'red', 8) +
    rect(k, 64, -72, 40, 26, 3, 'coral'),
};
