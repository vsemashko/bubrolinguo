const ink = '#362130';
const cream = '#fffbec';

function pupils(s, distance, y, r, look = 1) {
  return s.both((side) =>
    s.at(
      side * distance,
      y,
      s.oval(0, 0, r, r * 1.12, cream) +
        s.oval(r * 0.2 * look, 0, r * 0.78, r * 0.9, ink) +
        s.oval(-r * 0.15, -r * 0.36, r * 0.29, r * 0.3, '#fff'),
      { sy: 1 - 0.77 * s.beat(s.t, 0.78, 0.85) }
    )
  );
}
function pony(s, { long = false }) {
  const fur = long ? 'steel' : 'wood';
  return (
    s.both((side) =>
      s.at(
        17 * side,
        -24,
        s.oval(0, -11, 7, long ? 23 : 14, fur) + s.oval(1, -11, 3.8, long ? 16 : 9, 'pink'),
        { angle: side * 24 }
      )
    ) +
    s.oval(0, 1, 29, 39, fur) +
    s.path('M-25-24L-16-40L-5-36L4-43L19-34L8-23L-6-14L-5-25Z', long ? 'navy' : 'wine') +
    s.oval(0, 24, 34, 22, 'cream') +
    pupils(s, 14, -4, 8, -1) +
    s.both((side) => s.oval(side * 12, 18, 3.7, 4.2, ink)) +
    (long
      ? s.line('M-12 36Q-5 27 11 30', ink, 3.5)
      : s.path('M-21 27Q0 33 21 27Q12 49-7 42Q-19 38-21 27Z', 'wine') +
        s.line('M-13 32L-5 34L3 34L13 32', '#fff', 6))
  );
}
export const animals = {
  fly: (s) =>
    s.line('M-11 0L-23 23M-11 3L-9 24M5 5L13 25', ink, 5) +
    s.oval(-8, 0, 26, 17, 'navy') +
    s.at(-6, -8, s.oval(-11, -15, 13, 24, '#c7e9fc'), { angle: -35 + 17 * s.swing(s.t, 14) }) +
    s.at(2, -11, s.oval(0, -12, 12, 23, cream), { angle: 19 + 27 * s.swing(s.t, 14) }) +
    s.oval(20, 0, 18, 18, ink) +
    s.oval(24, -6, 9, 10, 'coral') +
    s.oval(22, -9, 4, 4, cream),
  sheep: (s, { tone = 'paper', other = 'navy' }) =>
    s.both((side) => s.line(s.d`M${side * 20} 10V32`, other, 8)) +
    s.path(s.scallop(-7, -3, 34, 10), tone) +
    s.oval(23, -7, 19, 23, other) +
    s.line('M2-18l10 4M31-19l12-1', other, 8) +
    s.path(s.scallop(21, -23, 14, 7), tone) +
    s.at(23, -5, pupils(s, 7, 0, 5) + s.oval(1, 11, 4, 2.4, 'pink')),
  fish: (s, { tone = 'orange' }) =>
    s.at(-28, 0, s.path('M0 0L-21-26Q-11 0-21 26Z', tone), { angle: 8 * s.bob }) +
    s.path('M-13-24Q-12-47 15-26L-5-11Z', 'coral') +
    s.oval(9, 0, 36, 28, tone) +
    s.path('M-25 8Q6 16 42 5Q17 44-13 22Z', 'cream', 0.75) +
    s.path('M6-4Q-4-10-19 3Q-7 19 6-4Z', 'coral') +
    s.at(
      28,
      -6,
      s.oval(0, 0, 10, 11, cream) + s.oval(2, 0, 8, 8, ink) + s.oval(-1, -3, 3, 3, cream)
    ) +
    s.line('M29 9Q31 14 38 11', ink, 2.4),
  snake: (s) =>
    s.line('M-27 41C59 26-55-1 0-17', 'pine', 23) +
    s.line('M-27 39C59 24-55-3 0-19', 'leaf', 20) +
    s.oval(9, -21, 25, 20, 'leaf') +
    s.at(8, -22, pupils(s, 9, -2, 7)) +
    s.line('M16-12Q27-7 41-15M33-11L41-8', 'red', 3.5),
  turtle: (s) =>
    s.at(
      0,
      2,
      s.line('M-27 0L-31 22M8 3L14 23', 'leaf', 11) +
        s.oval(32, -5, 15, 16, 'leaf') +
        s.oval(36, -10, 5, 6, cream) +
        s.oval(37, -10, 3.5, 4, ink) +
        s.line('M35 2l6-1', ink, 2) +
        s.path('M-45 8C-46-38 21-45 24 8Z', 'pine') +
        s.path('M-28-9L-17-24L-4-25L6-8L-11 2Z', 'leaf') +
        s.line('M-45 8H23', '#adb650', 7)
    ),
  donkey: (s) => pony(s, { long: true }),
  horse: (s) => pony(s, {}),
  chick: (s) =>
    s.at(
      0,
      0,
      s.oval(0, 5, 40, 37, 'gold') +
        s.oval(-15, -29, 11, 13, 'orange') +
        s.oval(3, -34, 10, 13, 'orange') +
        pupils(s, 16, 2, 10) +
        s.path('M-11 13Q0 5 11 13L0 23Z', 'orange')
    ),
  monkey: (s) =>
    s.both((side) =>
      s.at(33 * side, -5, s.oval(0, 0, 15, 16, 'wood') + s.oval(0, 0, 10, 11, 'pink'))
    ) +
    s.oval(0, 0, 38, 39, 'wood') +
    s.oval(-13, -3, 18, 23, 'cream') +
    s.oval(13, -3, 18, 23, 'cream') +
    s.oval(0, 15, 24, 17, 'cream') +
    pupils(s, 13, -4, 8) +
    s.oval(0, 8, 5, 4, ink) +
    s.line('M-11 16Q0 26 11 16', ink, 3),
  whale: (s) =>
    s.path('M-18 4Q-47-10-44-32Q-35-20-26-32Q-32-14-18 4Z', 'blue') +
    s.oval(3, 5, 39, 26, 'blue') +
    s.path('M-34 11Q12 21 41 2Q49 22 17 30Q-21 35-34 11Z', 'paper') +
    s.oval(24, -2, 5, 5, 'navy') +
    s.line('M-10-25Q-23-44-33-36M-7-25Q1-43 16-39', 'sky', 5),
};
