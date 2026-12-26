const light = '#fff9df';

const wheels = (s) =>
  s.both((side) => s.at(29 * side, 22, s.oval(0, 0, 12, 12, 'navy') + s.oval(0, 0, 6, 6, 'steel')));
function coach(s, { tone = 'teal', tram = false }) {
  return (
    (tram ? s.line('M-16-29L-29-39L-10-49H10L-12-38L2-29', 'navy', 3) : '') +
    s.raised(s.pill(0, -3, 96, 56, 10), tone, 3) +
    s.repeat(4, (i) => s.box(-33 + 22 * i, -13, 17, 20, 3, 'sky')) +
    s.line('M-44 4H44', light, 4) +
    s.oval(42, 14, 4, 4, 'gold') +
    wheels(s)
  );
}
export const places = {
  house: (s, { tone = 'coral' }) =>
    s.raised(s.pill(0, 10, 72, 65, 4), 'paper', 4, '#c48557') +
    s.box(21, -26, 14, 32, 1, 'wood') +
    s.raised('M-48-9L-4-44Q0-47 4-44L48-9L39 0L0-28L-39 0Z', tone, 4) +
    s.box(-9, 23, 21, 39, 4, 'teal') +
    s.oval(-4, 23, 2, 2, 'gold') +
    s.box(18, 13, 16, 19, 3, 'sky') +
    s.line('M18 5V21M11 13H25', light, 2),
  block: (s, { tone = 'cream' }) =>
    s.raised(s.pill(0, 0, 78, 88, 5), tone, 4, '#a0654f') +
    s.box(0, -42, 88, 9, 3, 'navy') +
    s.repeat(9, (i) =>
      s.box(-24 + 24 * (i % 3), -26 + 19 * Math.floor(i / 3), 16, 13, 2, i === 4 ? 'gold' : 'blue')
    ) +
    s.box(0, 32, 22, 25, 2, 'teal') +
    s.line('M-15 19H15', 'navy', 4),
  shop: (s, { mark = 'bread' }) =>
    s.raised(s.pill(0, 4, 88, 72, 5), 'cream', 5) +
    s.box(-18, 10, 41, 38, 4, 'sky') +
    s.box(22, 16, 24, 52, 4, 'teal') +
    s.oval(16, 17, 2, 2, 'gold') +
    s.item(mark, -19, 10, 37) +
    s.path('M-39-36H39L47-15H-47Z', 'coral') +
    s.repeat(7, (i) =>
      s.at(
        -40 + 13.3 * i,
        -16,
        s.path('M-6.7 0H6.7Q5 16 0 12Q-6 13-6.7 0Z', i % 2 ? 'paper' : 'red') +
          (i % 2 ? s.path(s.d`M-6.7 0L${(3 - i) * 2 - 5.8}-20h11.6L6.7 0Z`, 'paper') : '')
      )
    ),
  office: (s) =>
    s.path('M-49-24L0-44L49-24V-17H-49Z', 'navy') +
    s.oval(0, -28, 6, 6, 'gold') +
    s.repeat(4, (i) =>
      s.at(
        -33 + 22 * i,
        6,
        s.box(0, 0, 13, 46, 2, 'paper') +
          s.box(0, -19, 18, 6, 2, 'steel') +
          s.box(0, 21, 18, 7, 2, 'steel')
      )
    ) +
    s.box(0, 34, 90, 9, 2, 'blue') +
    s.box(0, 42, 99, 9, 2, 'navy'),
  mountains: (s) =>
    s.path('M-20 33L22-33L50 33Z', 'teal') +
    s.path('M-47 33L-12-43L32 33Z', 'blue') +
    s.path('M-26-12L-12-43L8-10L-6-15L-11-6L-16-16Z', 'paper') +
    s.line('M-44 34H45', 'pine', 6),
  mountain: (s) =>
    s.path('M-47 36L-12-29L5-29L47 36Z', 'teal') +
    s.path('M-28 3L-12-29L0-29L18-8L6-12L-4-3L-12-12Z', 'paper'),
  sea: (s) =>
    s.item('sun', 17, -17, 50) +
    s.repeat(3, (i) =>
      s.at(0, i * 13, s.line('M-44 0Q-33-10-22 0T0 0T22 0T44 0', ['sky', 'blue', 'teal'][i], 8))
    ),
  globe: (s) =>
    s.oval(0, 0, 45, 45, 'blue') +
    s.path(
      'M-37-23L-24-36L-11-40L-5-27L-20-20L-12-6L-22 8L-35-6ZM1-43L23-36L38-19L27-13L15-20L4-12L-2-26ZM-1-3L30-10L33 2L22 11L13 34L0 22L5 12L-9 5Z',
      'leaf'
    ) +
    s.line('M-39-6Q-37-22-23-31', light, 4, 0.72),
  map: (s) =>
    s.path('M-46-28L-17-40L14-31L45-40V31L15 41L-17 31L-46 41Z', 'paper') +
    s.path('M-17-40L14-31V41L-17 31Z', '#f4e3bf') +
    s.line('M-43 13L-13-15L1-10L-13 25M-5 8L25 20L44 0', 'teal', 6) +
    s.item('pin', 17, -10, 49),
  compass: (s) =>
    s.oval(0, 0, 45, 45, 'navy') +
    s.oval(0, 0, 38, 38, 'paper') +
    s.repeat(8, (i) => s.at(0, 0, s.line('M0-34v5', 'navy', 3), { angle: i * 45 })) +
    s.at(
      0,
      0,
      s.path('M-9 0L0-35L9 0Z', 'coral') +
        s.path('M-9 0L0 35L9 0Z', 'blue') +
        s.oval(0, 0, 5, 5, 'navy'),
      { angle: 27 + 7 * s.ring }
    ),
  sign: (s) =>
    s.box(0, 7, 10, 80, 2, 'wood') +
    s.raised('M-42-38H28L46-22L28-8H-42Z', 'teal', 4) +
    s.line('M-25-24H22M12-31L23-24L12-17', light, 5),
  car: (s, { tone = 'coral' }) =>
    s.raised('M-46 15L-43-3Q-41-10-34-10L-21-26Q-11-36 13-28L27-10Q48-10 48 10V18H-46Z', tone, 4) +
    s.path('M-26-10L-15-24H-4V-10ZM2-10V-24H11L21-10Z', 'sky') +
    s.line('M-39-2H19', light, 3, 0.7) +
    s.oval(43, 3, 5, 5, 'gold') +
    wheels(s),
  taxi: (s) =>
    s.item('car', 0, 0, 100, 0, { tone: 'gold' }) +
    s.box(-2, -34, 24, 10, 3, 'navy') +
    s.line('M-13 4h3M-2 4h3M9 4h3', 'navy', 6),
  bus: coach,
  tram: (s, opts) => coach(s, { tone: 'coral', tram: true, ...opts }),
  train: (s) =>
    s.line('M-35 42L-17 20M35 42L17 20M-21 34H21', 'navy', 6) +
    s.raised(s.pill(0, -6, 72, 69, 13), 'blue', 4) +
    s.box(0, -15, 58, 27, 6, 'sky') +
    s.line('M0-27V-3', 'navy', 4) +
    s.oval(-22, 13, 7, 7, 'gold') +
    s.oval(22, 13, 7, 7, 'gold') +
    s.line('M-7 12H7', 'paper', 6),
  truck: (s) =>
    s.box(28, 1, 37, 43, 8, 'teal') +
    s.raised('M14-22H28L46-1V17H14Z', 'teal', 4) +
    s.path('M22-15H28L39-2H22Z', 'sky') +
    s.raised(s.pill(-17, -6, 60, 48, 5), 'gold', 4) +
    s.item('box', -17, -5, 37) +
    wheels(s),
  bike: (s) =>
    s.both((side) =>
      s.at(side * 30, 17, s.line(s.disc(0, 0, 18), 'navy', 5) + s.oval(0, 0, 4, 4, 'steel'))
    ) +
    s.line('M-30 17L-14-10H16L-2 17H-30M-3 17L-17-22M30 17L15-26H24', 'teal', 5) +
    s.line('M-25-23H-11', 'navy', 6),
  boat: (s) =>
    s.path('M-47 19H48L30 40H-30Z', 'coral') +
    s.line('M-5-44V19', 'wood', 5) +
    s.path('M2-40L37 10H2Z', 'paper') +
    s.path('M-12-28L-34 10H-12Z', 'gold'),
  plane: (s) =>
    s.raised(
      'M-49-6L-31-5L8-13L-10-45L4-46L28-15L44-12Q54-6 42 2L18 5L-5 38L-22 38L0 5H-36Z',
      'paper',
      5,
      '#7689b6'
    ) +
    s.path('M-49-6L-37-23L-24-7Z', 'coral') +
    s.line('M-16-3h32', 'blue', 4),
  beach: (s) =>
    s.oval(0, 33, 49, 10, 'gold') +
    s.at(
      2,
      -23,
      s.line('M0-11V57', 'wood', 6) +
        s.path('M-46 0C-37-48 38-42 46 0Z', 'coral') +
        s.path('M-18 0Q-16-31 0-31Q17-31 18 0Z', 'paper'),
      { angle: 22 }
    ),
  chair: (s, { tone = 'teal' }) =>
    s.line('M-22 2L-30 42M22 2L30 42', 'wood', 8) +
    s.raised(s.pill(0, -14, 62, 54, 10), tone, 3) +
    s.raised(s.pill(0, 10, 76, 15, 7), 'wood', 4) +
    s.line('M-20-28H11', light, 5, 0.65),
  sofa: (s, { tone = 'teal' }) =>
    s.both((side) => s.box(side * 32, 32, 10, 15, 3, 'wood')) +
    s.raised(s.pill(0, -4, 85, 54, 14), tone, 4) +
    s.raised(s.pill(0, 14, 95, 28, 8), tone, 4) +
    s.line('M-32 12H32M0-22V-1', light, 3, 0.62) +
    s.both((side) => s.raised(s.pill(side * 41, 6, 18, 37, 8), tone, 3)),
  bed: (s) =>
    s.line('M-43-26V32M43-2V32M-39 20H39', 'wood', 9) +
    s.box(0, 7, 81, 18, 4, 'paper') +
    s.box(-29, -4, 24, 13, 6, 'paper') +
    s.box(12, 5, 56, 23, 6, 'sky') +
    s.repeat(3, (i) => s.line(s.d`M${-6 + 17 * i} 1v10`, light, 4)),
  wash: (s) =>
    s.raised(s.pill(0, 0, 73, 91, 9), 'paper', 5, '#8397aa') +
    s.oval(0, 9, 27, 27, 'navy') +
    s.oval(0, 9, 21, 21, 'sky') +
    s.at(
      0,
      9,
      s.path('M-19 0Q0-10 19 0Q16 20 0 20Q-19 19-19 0Z', 'teal') + s.oval(8, -6, 4, 4, 'paper'),
      { angle: s.t * 360 }
    ) +
    s.box(-12, -31, 30, 10, 3, 'steel') +
    s.oval(21, -31, 6, 6, 'coral'),
  fridge: (s) =>
    s.raised(s.pill(0, 0, 63, 93, 9), 'teal', 4) +
    s.line('M-31-12H31', 'navy', 4) +
    s.line('M-22-33v11M-22-2v18', light, 5) +
    s.item('apple', 9, 23, 28),
  iron: (s) =>
    s.raised('M-45 21Q-29-17 35-17L47 27H-45Z', 'teal', 5) +
    s.line('M-21-15Q-7-40 28-33L35-15', 'navy', 8) +
    s.line('M-41 19H40', 'paper', 6),
  mirror: (s) =>
    s.oval(0, 0, 35, 47, 'wood') +
    s.oval(0, 0, 29, 41, 'sky') +
    s.line('M-18-5L1-27M-8 9L12-12', '#fff', 6, 0.79),
  door: (s) =>
    s.raised(s.pill(0, -1, 72, 91, 5), 'wood', 4) +
    s.box(0, -16, 52, 37, 4, 'cream') +
    s.box(0, 24, 49, 23, 4, '#9b6239') +
    s.oval(22, 7, 7, 7, 'gold') +
    s.line('M-41 43H41', 'navy', 5),
  window: (s) =>
    s.raised(s.pill(0, 0, 80, 84, 6), 'paper', 5, '#9b745e') +
    s.box(0, 0, 69, 72, 3, 'sky') +
    s.item('sun', 15, -15, 30) +
    s.path('M-34 24Q0 3 34 22V36H-34Z', 'leaf') +
    s.line('M0-37V36M-34 1H34M-45 40H45', light, 7),
  lift: (s) =>
    s.raised(s.pill(0, 0, 85, 90, 5), 'navy', 4) +
    s.box(-18, 4, 32, 70, 3, 'steel') +
    s.box(18, 4, 32, 70, 3, 'steel') +
    s.path('M-14-35L-8-43L-2-35ZM2-43L8-35L14-43Z', 'gold'),
  stairs: (s) =>
    s.raised('M-45 35V14H-23V-5H0V-24H22V-42H44V35Z', 'teal', 5) +
    s.line('M-45 14H-23M-23-5H0M0-24H22M22-42H44', light, 4),
  lamp: (s) =>
    s.line('M0-14V34M-24 39H24', 'wood', 8) +
    s.raised('M-24-39H24L42 4H-42Z', 'gold', 4) +
    s.line('M-17-31L-25-5', light, 5) +
    s.oval(0, 7, 16, 6, 'paper'),
  tap: (s, { drip = 1 }) => {
    const fall = (2 * s.t + 0.24) % 1;
    return (
      s.line('M-38 38V-9Q-38-27-18-27Q-1-27-1-9V-5H33V8', 'navy', 15) +
      s.line('M-40 33V-9Q-40-29-18-29Q-3-29-3-9V-7H32V4', 'steel', 12) +
      s.line('M12-9V-26M0-27H23', 'blue', 7) +
      s.item('drop', 32, 18 + 20 * fall, 17 * drip, 0, { opacity: s.hold(fall, 0, 0.18, 0.81, 1) })
    );
  },
  bath: (s) =>
    s.line('M-27 21L-32 36M27 21L32 36', 'navy', 6) +
    s.path('M-46-5H46Q39 30 0 30Q-39 30-46-5Z', 'paper') +
    s.repeat(4, (i) => s.oval(-25 + 17 * i, -9 - (i % 2) * 9, 13, 13, 'sky')) +
    s.line('M-46-5H46', 'teal', 7),
  piano: (s) =>
    s.raised(s.pill(0, 0, 92, 70, 8), 'navy', 5) +
    s.box(0, 15, 81, 27, 3, 'paper') +
    s.repeat(6, (i) => s.line(s.d`M${-29 + 12 * i} 2v13`, 'navy', 6)) +
    s.line('M-35-25H34', 'wood', 4),
  tree: (s) =>
    s.box(0, 17, 13, 59, 3, 'wood') +
    s.oval(0, -13, 32, 34, 'leaf') +
    s.line('M-17-18Q-16-30-10-30', '#c2ee9b', 5),
  pine: (s) =>
    s.box(0, 33, 14, 25, 4, 'wood') +
    s.path('M0-44L27-14H17L36 8H23L43 32H-43L-23 8H-36L-17-14H-27Z', 'pine') +
    s.item('star', 0, -37, 23) +
    s.line('M-13-13L6-6M-25 4L20 17', 'gold', 4),
};
