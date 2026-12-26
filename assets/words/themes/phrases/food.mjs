const glint = '#fff7e2';
const brown = '#78452d';
const baked = '#cb6b25';

export const food = {
  coffee: (s, { tone = 'coral', steam = true, saucer = true }) =>
    s.line('M26-16C53-26 50 14 29 13', tone, 10) +
    (saucer ? s.oval(-5, 37, 44, 7, 'paper') : '') +
    s.raised('M-39-19H29Q28 34-4 34Q-37 34-39-19Z', tone, 3) +
    s.oval(-5, -19, 34, 8, 'paper') +
    s.oval(-5, -18, 28, 5, '#733223') +
    s.line('M-30-7Q-29 5-24 10', glint, 5, 0.85) +
    (steam ? s.steam(-6, -25, s.t, { size: 17 }) : ''),
  tea: (s) =>
    s.item('coffee', 0, 0, 100, 0, { tone: 'teal' }) +
    s.line('M3-21L10 5', '#ffffff', 2) +
    s.box(10, 9, 13, 16, 2, 'gold'),
  milk: (s) =>
    s.path('M-31-23L-18-43H15L31-22V42H-31Z', 'paper') +
    s.path('M15-43L31-22V42H16V-21Z', '#e7cda9') +
    s.line('M-18-43H15', 'blue', 7) +
    s.box(-7, 8, 47, 38, 2, 'sky') +
    s.item('drop', -7, 7, 30),
  water: (s) =>
    s.raised('M-35-35H35L26 40H-26Z', 'paper', 3, '#6aaac3') +
    s.path('M-29-12Q0-17 29-12L22 33H-22Z', 'sky') +
    s.oval(0, -35, 35, 7, 'steel') +
    s.oval(0, -34, 30, 4, 'paper') +
    s.line('M-22-20L-18 17', glint, 4),
  bottle: (s, { tone = 'teal', oil = false }) =>
    s.raised(
      'M-11-40H11V-19Q25-15 25-2V39Q25 45 19 45H-19Q-25 45-25 39V-2Q-25-15-11-19Z',
      tone,
      4
    ) +
    s.box(0, -41, 28, 11, 4, 'navy') +
    s.box(0, 14, 50, 31, 2, 'paper') +
    (oil ? s.path('M0 2C21 29-19 29 0 2Z', 'gold') : s.item('drop', 0, 14, 24)) +
    s.line('M-15-3l1-5', glint, 4),
  soup: (s, { tone = 'blue' }) =>
    s.oval(0, 34, 27, 6, tone) +
    s.raised('M-44-11H44C39 48-39 48-44-11Z', tone, 3) +
    s.oval(0, -11, 44, 11, 'paper') +
    s.oval(0, -10, 38, 7, 'orange') +
    s.line('M-18-11l7 1M9-9l7-1', 'pine', 4) +
    s.line('M-32 6Q-27 16-21 19', glint, 4) +
    s.steam(1, -15, s.t, { size: 23 }),
  spoon: (s) =>
    s.at(
      0,
      0,
      s.line('M0-9V44', 'steel', 8) +
        s.oval(0, -22, 17, 24, 'steel') +
        s.oval(-1, -24, 11, 16, '#a1aabc') +
        s.line('M-7-28L-5-33', glint, 3),
      { angle: 40 }
    ),
  plate: (s) =>
    s.oval(0, 5, 47, 35, '#b9bdd1') +
    s.oval(0, 0, 47, 35, 'paper') +
    s.oval(0, 0, 41, 31, 'teal') +
    s.oval(0, 0, 37, 27, 'paper') +
    s.oval(0, 0, 29, 19, 'cream'),
  pot: (s, { hot = true, tone = 'coral', open = false }) =>
    s.line('M-46 0H46', 'navy', 9) +
    s.raised('M-37-15H37V22Q37 39 22 39H-22Q-37 39-37 22Z', tone, 4) +
    s.line('M-27 0V20', glint, 5, 0.8) +
    (open
      ? s.oval(0, -15, 37, 8, 'navy')
      : s.at(
          0,
          -15 - (hot ? 3 * s.swing(s.t, 6) : 0),
          s.oval(0, -11, 9, 7, 'navy') + s.raised('M-41 0Q0-23 41 0Z', 'steel', 4),
          { angle: hot ? 3 * s.swing(s.t, 6) : 0 }
        )) +
    (hot ? s.steam(0, -30, s.t, { size: 15 }) : ''),
  pan: (s) =>
    s.line('M0 19L44 0', 'navy', 10) +
    s.path('M-49 10H24Q22 32-13 32Q-45 32-49 10Z', 'navy') +
    s.oval(-13, 10, 36, 9, 'steel') +
    s.oval(-13, 10, 30, 6, '#32364e'),
  pancake: (s) =>
    s.oval(0, 4, 48, 20, baked) +
    s.oval(0, 0, 48, 20, 'gold') +
    s.line('M-36 0Q-26-11-9-11', glint, 4) +
    s.line('M-20 1h2M-6 10h4M10-7h4M28 0h3', baked, 4, 0.65),
  eggs: (s) =>
    s.at(
      -14,
      -4,
      s.path('M0-39C27-39 46 39 0 39C-46 39-27-39 0-39Z', 'cream') +
        s.line('M-17 0Q-16-16-8-22', glint, 6),
      { angle: -17 }
    ) +
    s.at(
      17,
      9,
      s.path('M0-39C27-39 46 39 0 39C-46 39-27-39 0-39Z', '#ffd093') +
        s.line('M-17 0Q-16-16-8-22', glint, 6),
      { angle: 19 }
    ),
  cheese: (s) =>
    s.path('M-44-5L8-32L42-14V23L-44 35Z', 'gold') +
    s.path('M-44-5L8-32L42-14L-44 1Z', '#ffe993') +
    s.oval(-21, 13, 7, 7, 'orange') +
    s.oval(6, 5, 9, 9, 'orange') +
    s.oval(28, 13, 5, 5, 'orange') +
    s.oval(15, -17, 8, 4, 'orange'),
  bread: (s) =>
    s.raised('M-45 5C-44-29 36-45 46-2Q51 27 9 31Q-43 39-45 5Z', 'orange', 6, '#954b25') +
    s.line('M-30-11l12 15M-7-20L4-5M15-22L26-9', '#fff1b7', 7) +
    s.line('M-31 13L-26 17', glint, 4),
  butter: (s) =>
    s.path('M-42-9L5-27L43-12V12L-7 32L-42 19Z', 'gold') +
    s.path('M-42-9L5-27L43-12L-6 6Z', '#fff2ab') +
    s.path('M-7 32V6L43-12V12Z', 'orange'),
  sandwich: (s) =>
    s.raised('M-42 7H42Q32 37 0 37Q-32 37-42 7Z', 'orange', 4) +
    s.line('M-42 9Q-34 2-23 12T0 12T23 12T43 11', 'leaf', 10) +
    s.box(0, 0, 86, 11, 5, 'red') +
    s.path('M-40-7L-10 5L0-4L25 4L40-7Z', 'gold') +
    s.path('M-44-8Q-41-39 0-39Q40-39 44-8Z', 'orange') +
    s.line('M-25-21l4-3M-9-29l4 2M8-21l3-4M24-25l4 2', glint, 4),
  pizza: (s) =>
    s.oval(0, 3, 46, 46, baked) +
    s.oval(0, -1, 46, 46, 'orange') +
    s.oval(0, -1, 40, 40, 'gold') +
    s.repeat(6, (i) =>
      s.at(
        0,
        0,
        s.oval(0, -23, 8, 8, 'coral') +
          s.oval(-2, -24, 5, 5, 'red') +
          s.line('M11-22L9-17', 'pine', 4),
        { angle: i * 60 }
      )
    ) +
    s.line('M-31-19L31 19M0-36V36M-31 19L31-19', baked, 2),
  dumpling: (s) =>
    s.raised(
      'M-44 5C-39-38 33-38 44 5Q52 19 37 20Q32 32 19 27Q11 36 0 31Q-12 37-19 27Q-34 33-36 20Q-50 19-44 5Z',
      'cream',
      5,
      '#ba773d'
    ) +
    s.line('M-33 9Q2 22 33 9M-21 16l-2 4M0 18v6M20 17l2 5', '#d0924a', 4) +
    s.line('M-25-6Q-20-15-5-17', glint, 5),
  broccoli: (s) =>
    s.path('M-11 45L-16 5L-34-2L-27-15L-3-7L12-28L26-21L12 3L11 45Z', 'leaf') +
    s.oval(0, -22, 25, 24, 'pine') +
    s.oval(-23, -10, 21, 19, 'pine') +
    s.oval(22, -12, 21, 20, 'pine') +
    s.line('M-12-29l4-3M-29-13l3-2M16-15l6-3', '#88cb5d', 6),
  apple: (s) =>
    s.line('M0-21Q0-42-8-47', brown, 6) +
    s.item('leaf', 15, -35, 29, 16) +
    s.raised('M0-24Q-36-41-41-6Q-41 44-1 39Q34 48 41-4Q42-39 0-24Z', 'red', 5) +
    s.line('M-32-3Q-31-15-23-18', glint, 6, 0.83),
  pear: (s) =>
    s.line('M0-32Q-1-42 5-47', brown, 6) +
    s.item('leaf', 16, -37, 29, 24) +
    s.raised(
      'M-34 17C-34-4-17-7-16-25C-14-42 13-42 16-25C17-7 34-4 34 17C34 52-34 52-34 17Z',
      '#b1d953',
      5
    ) +
    s.line('M-20 12Q-15-4-8-14', glint, 6, 0.75),
  plum: (s) =>
    s.line('M-1-23Q1-38-9-44', brown, 5) +
    s.item('leaf', 14, -34, 30, 24) +
    s.oval(0, 6, 33, 38, 'plum') +
    s.line('M0-27Q20-1 2 32', '#5b3878', 4, 0.66) +
    s.line('M-21 0Q-19-13-11-16', glint, 6, 0.76),
  tomato: (s) =>
    s.oval(0, 7, 42, 36, 'red') +
    s.path('M-35-25L-8-29L-11-45L3-34L21-46L15-30L36-25L16-22L14-12L1-20L-19-13L-14-23Z', 'leaf') +
    s.line('M-30 4Q-28-5-20-9', glint, 6, 0.83),
  parsley: (s) =>
    s.both((side) =>
      s.at(
        side * 10,
        -13,
        s.line('M0 41L0 0', 'pine', 6) + s.path(s.scallop(0, -6, 25, 6), 'leaf'),
        { angle: side * 30 }
      )
    ) + s.item('leaf', 0, 1, 44, -45),
  banana: (s) =>
    s.raised('M-42-10Q8 31 37-34L41-40L47-36L43-27Q34 42-16 26Q-49 14-42-10Z', 'gold', 4, baked) +
    s.line('M-34 2Q2 30 31-4', glint, 4) +
    s.line('M-41-9l-3-3M42-37l3-4', brown, 7),
  meat: (s) =>
    s.line('M2-3L34-33', 'paper', 14) +
    s.oval(33, -37, 9, 8, 'cream') +
    s.oval(40, -29, 9, 8, 'cream') +
    s.raised('M13-17C39 9-10 50-32 29C-61 1-15-47 13-17Z', 'wood', 5) +
    s.line('M-28 1Q-20-13-9-13', '#ffe199', 7),
  cake: (s) =>
    s.path('M-43-15L4-30L43-17V23L-4 39L-43 24Z', 'orange') +
    s.path('M-43 3L-4 18L43 1V10L-4 27L-43 12Z', 'paper') +
    s.path('M-43-16L4-32L43-18V-7L-4 9L-43-5Z', 'pink') +
    s.path('M-43-16L4-32L43-18L-4-2Z', 'paper') +
    s.oval(0, -29, 10, 10, 'red') +
    s.line('M0-40l6-8', 'pine', 4),
  birthday: (s) =>
    s.raised(s.pill(0, 12, 81, 48, 9), 'pink', 4) +
    s.oval(0, 34, 42, 8, 'pink') +
    s.oval(0, -10, 40, 9, 'paper') +
    s.line('M-35 16Q-26 29-16 16T4 16T24 16Q31 22 36 17', glint, 5.4) +
    s.repeat(3, (i) =>
      s.at((i - 1) * 23, -26, s.box(0, 5, 7, 22, 3, 'teal') + s.item('fire', 0, -14, 18, 3 * s.bob))
    ),
  ice: (s, { tone = 'paper' }) =>
    s.raised('M-26-6H26L1 46Z', 'orange', 3) +
    s.line('M-13 4L8 16M-7 17L6 24', '#ad512d', 3) +
    s.oval(0, -15, 29, 28, tone) +
    s.oval(-19, -5, 13, 10, tone) +
    s.oval(21, -7, 11, 10, tone) +
    s.line('M-15-20L-10-28', '#fff', 5),
  chocolate: (s) =>
    s.raised(s.pill(0, 0, 64, 92, 4), 'wood', 3, '#602e1d') +
    s.repeat(6, (i) =>
      s.at(
        -15 + 30 * (i % 2),
        -31 + 28 * Math.floor(i / 2),
        s.box(0, 0, 25, 24, 3, '#703424') + s.box(-1, -2, 20, 19, 3, '#a75630')
      )
    ) +
    s.path('M-32 24L32 2V46H-32Z', 'coral') +
    s.line('M-31 22L31 1', 'paper', 5),
  salt: (s) =>
    s.raised('M-17-24H17L25 36Q21 45 0 45Q-21 45-25 36Z', 'paper', 3) +
    s.box(0, -28, 43, 22, 5, 'steel') +
    s.line('M-11-31v1M1-31v1M12-31v1', 'navy', 5) +
    s.item('snow', 0, 12, 27),
  mustard: (s) =>
    s.raised('M-10-21Q-26-18-26 6V40H26V6Q26-18 10-21Z', 'gold', 4) +
    s.path('M-10-25L-3-47H3L10-25Z', 'red') +
    s.box(0, -24, 28, 9, 4, 'coral') +
    s.oval(0, 11, 20, 15, 'paper') +
    s.item('drop', 0, 11, 25),
  waffle: (s) =>
    s.raised(s.pill(0, 0, 78, 79, 9), 'gold', 4, baked) +
    s.repeat(16, (i) =>
      s.box(-25 + 17 * (i % 4), -25 + 17 * Math.floor(i / 4), 11, 11, 2, 'orange')
    ),
  gingerbread: (s) =>
    s.raised(s.scallop(0, 0, 43, 10), 'wood', 4) +
    s.line(s.scallop(0, 0, 33, 10), glint, 4) +
    s.item('heart', 0, 0, 41),
  popcorn: (s) =>
    s.repeat(7, (i) =>
      s.path(s.scallop(-31 + (i % 4) * 19 + (i > 3 ? 8 : 0), i > 3 ? -30 : -12, 14, 6), 'cream')
    ) +
    s.path('M-35-10H35L25 43H-25Z', 'paper') +
    s.line('M-23-6l6 44M0-6V38M23-6l-6 44', 'coral', 10),
};
