// Painted props used both on the ground and inside thoughts. In each drawing the
// round head of a screw, a folded corner or a stripe picks up light from the left.
const shine = '#fff6d8';
const ink = '#4c2b36';
const brass = '#a75823';

function clock(
  s,
  { tone = 'coral', hour = 3, minute = 0, ring = false, bells = false, speed = 0 }
) {
  const { at, line, oval, both, t, swing, repeat } = s;
  const bell = at(
    27,
    -33,
    line('M-6 7V-11', 'navy', 6) +
      s.raised('M-18 2A18 16 0 0 1 18 2Z', 'gold', 3) +
      line('M-11-3Q-9-9-3-9', shine, 3),
    { angle: 36 }
  );
  return at(
    0,
    bells ? 5 : 0,
    (bells
      ? both((side) => at(0, 0, bell + line('M21 27L29 43', 'navy', 7), { sx: side })) +
        at(0, -36, line('M0 0V-8M-5-8H5', 'navy', 6), { angle: 25 * swing(t, 14) })
      : '') +
      oval(0, 3, 44, 44, s.ink(tone)) +
      oval(0, 0, 44, 44, tone) +
      oval(0, 0, 36, 36, 'paper') +
      repeat(12, (i) =>
        at(0, 0, line(i % 3 ? 'M0-31v1' : 'M0-31v4', ink, i % 3 ? 2.3 : 3.4), { angle: 30 * i })
      ) +
      at(0, 0, line('M0 0V-17', 'navy', 5.8), {
        angle: 30 * hour + minute / 2 + speed * 30 * s.accent,
      }) +
      at(0, 0, line('M0 0V-26', 'red', 3.6), { angle: minute * 6 + speed * 360 * s.accent }) +
      oval(0, 0, 4.7, 4.7, 'navy') +
      line('M-32-24Q-27-33-18-35', shine, 3.8, 0.85),
    { scale: bells ? 0.92 : 1, angle: ring ? 5 * swing(t, 16) * s.accent : 0 }
  );
}

export const objects = {
  clock,
  alarm: (s, opts) => clock(s, { hour: 7, bells: true, ring: true, ...opts }),
  hourglass: (s) =>
    s.line('M-36-41H36M-36 41H36', 'wood', 12) +
    s.path('M-30-35H30Q30-9 5 0Q30 10 30 35H-30Q-30 10-5 0Q-30-10-30-35Z', '#def4ff') +
    s.line('M-30-35Q-30-9-4 0Q-30 9-30 35M30-35Q30-9 4 0Q30 9 30 35', '#7898b7', 4) +
    s.at(0, 0, s.path('M-22-26H22Q19-10 0-5Q-19-10-22-26Z', 'gold'), { sy: 1 - 0.63 * s.accent }) +
    s.line('M0-5V28', 'gold', 3) +
    s.at(0, 34, s.path('M-24 0Q-5-28 4-24L24 0Z', 'gold'), { sy: 0.33 + 0.7 * s.accent }),
  calendar: (s, { day = 7, tone = 'coral' }) =>
    s.raised(s.pill(0, 3, 84, 78, 10), 'paper', 5, '#c78150') +
    s.path('M-42-10V-27Q-42-37-32-37H32Q42-37 42-27V-10Z', tone) +
    s.both((side) =>
      s.at(22 * side, -37, s.box(0, 0, 9, 21, 4, 'navy') + s.line('M-2-7v8', shine, 2))
    ) +
    s.write(day, 0, 14, 31, 'navy'),
  planner: (s, { busy = false }) =>
    s.raised(s.pill(0, 0, 94, 83, 9), 'cream', 5, '#a9653c') +
    s.box(0, -30, 94, 24, 8, 'teal') +
    s.both((side) => s.box(27 * side, -37, 8, 18, 4, 'navy')) +
    s.repeat(15, (i) =>
      s.box(
        -33 + (i % 5) * 16,
        -6 + Math.floor(i / 5) * 17,
        13,
        13,
        3,
        busy ? ['orange', 'teal', 'plum', 'coral'][i % 4] : i === 8 ? 'coral' : '#b8c5dc'
      )
    ),
  pen: (s) =>
    s.at(
      0,
      0,
      s.raised('M-10-32H10V25L0 46L-10 25Z', 'gold', 3) +
        s.path('M-10 25H10L0 46Z', 'cream') +
        s.path('M-4 38H4L0 48Z', 'navy') +
        s.box(0, -33, 20, 20, 5, 'pink') +
        s.box(0, -23, 21, 9, 1, 'steel') +
        s.line('M-5-15V21', shine, 3),
      { angle: 37 }
    ),
  page: (s) =>
    s.raised('M-33-43H13L34-23V43H-33Z', 'paper', 4, '#b59281') +
    s.path('M13-43L34-23H13Z', 'sky') +
    s.line('M-22-22H0M-22-9H21M-22 4H21M-22 17H10', '#7892b9', 5),
  report: (s) =>
    s.item('page') + s.line('M-16 32Q-8 22-4 30T12 29', 'plum', 4) + s.item('yes', 26, 22, 44),
  poll: (s) =>
    s.raised(s.pill(0, 1, 77, 88, 9), 'teal', 4) +
    s.box(0, 2, 65, 72, 5, 'paper') +
    s.box(0, -35, 35, 15, 4, 'steel') +
    s.repeat(3, (i) =>
      s.at(
        0,
        20 * i - 16,
        s.line('M-3 0H20', 'navy', 5, 0.62) +
          s.line(s.pill(-17, 0, 13, 13, 2), '#6b8d9f', 2.4) +
          (i === 1 ? '' : s.check(-15, -1, 9, 'leaf'))
      )
    ),
  diploma: (s) =>
    s.raised(s.pill(0, -4, 94, 67, 6), 'paper', 4, '#b9975d') +
    s.line(s.pill(0, -4, 82, 55, 3), 'gold', 2.6) +
    s.line('M-17-19H17M-32-7H32M-32 4H8', 'navy', 5, 0.68) +
    s.path('M10 15L5 44L20 35L33 44L29 15Z', 'coral') +
    s.path(s.scallop(19, 14, 15), 'gold') +
    s.oval(19, 14, 9, 9, 'orange'),
  book: (s, { tone = 'teal', mark = 'star' }) =>
    s.raised(s.pill(0, 0, 74, 87, 9), tone, 5) +
    s.path('M-30 43Q-37 41-36 34V-34Q-37-42-30-43H-22V43Z', s.ink(tone), 0.45) +
    s.box(0, 37, 69, 9, 4, 'paper') +
    s.path('M6 33H16V49L11 44L6 49Z', 'red') +
    s.line('M-17-33H22', shine, 4, 0.72) +
    s.item(mark, 5, -4, 42),
  openBook: (s) =>
    s.raised('M-47-33Q-18-36 0-24Q20-37 47-33V35Q20 29 0 38Q-23 29-47 35Z', 'teal', 3) +
    s.both((side) =>
      s.at(
        0,
        0,
        s.path('M0-25Q16-42 41-37V25Q14 23 0 34Z', 'paper') +
          s.line('M9-17Q19-24 32-23M9-6Q19-13 32-12M9 5Q17 0 26 0', '#a68d88', 3.2),
        { sx: side }
      )
    ),
  envelope: (s, { tone = 'paper' }) =>
    s.raised(s.pill(0, 0, 96, 66, 8), tone, 4, '#ad743b') +
    s.path('M-47 26L0-10L47 26Q47 33 38 33H-38Q-47 33-47 26Z', 'cream') +
    s.path('M-48-27Q0 41 48-27Z', '#b4754f', 0.36) +
    s.path('M-47-28Q-43-35-32-34H33Q45-34 47-28L6 2Q0 7-6 2Z', tone) +
    s.oval(0, 4, 10, 10, 'coral') +
    s.oval(-2, 1, 4, 3, '#ffb19a'),
  letter: (s) =>
    s.path('M-46-10L0-44L46-10V37H-46Z', 'wood') +
    s.item('page', 0, -12, 74) +
    s.path('M-46-10L-6 11Q0 15 6 11L46-10V40H-46Z', 'cream') +
    s.item('heart', 0, 18, 30),
  chat: (s, { tone = 'teal', mark = 'dots' }) =>
    s.raised(
      'M-44-20Q-44-35-28-35H27Q44-35 44-18V12Q44 29 27 29H-7L-29 44L-25 29Q-44 29-44 11Z',
      tone,
      4
    ) +
    (mark === 'dots'
      ? s.repeat(3, (i) =>
          s.oval((i - 1) * 21, -2 - 8 * s.beat((s.t + 0.73 * i) % 1, 0.15, 0.46), 6, 6, '#fffdf3')
        )
      : s.item(mark, 0, -3, mark === 'pen' || mark === 'eye' ? 68 : 47)),
  phone: (s, { mark = 'chat', tone = 'navy', ring = false }) =>
    s.at(
      0,
      0,
      s.raised(s.pill(0, 0, 60, 98, 11), tone, 3) +
        s.box(0, -1, 50, 78, 6, 'paper') +
        s.line('M-6-44H6M-5 43H5', '#b2cfdd', 3) +
        s.item(mark, 0, -2, 43) +
        (ring
          ? s.both((side) =>
              s.at(34 * side, 0, s.line('M3-16Q14 0 3 16M11-24Q26 0 11 24', 'gold', 5), {
                sx: side,
              })
            )
          : ''),
      { angle: ring ? 5 * s.swing(s.t, 14) * s.accent : 0 }
    ),
  receiver: (s) =>
    s.raised(
      'M-43-23Q-42-38-27-43Q-19-45-14-35L-7-21Q-4-15-16-9Q-19-3 1 12Q11 19 14 14L18 9Q22 4 30 9L42 17Q48 21 41 34C27 61-47 17-43-23Z',
      'leaf',
      4
    ) +
    s.line('M-35-25L-29-33', '#d9ffe5', 5) +
    s.line('M9-23Q21-22 23-10M12-37Q35-36 38-13', 'teal', 6),
  laptop: (s, { mark = 'chat' }) =>
    s.raised(s.pill(0, -7, 84, 65, 8), 'navy', 4) +
    s.box(0, -7, 72, 50, 4, 'sky') +
    s.path('M-42 24H42L50 35L45 40H-45L-50 35Z', 'steel') +
    s.line('M-11 31H11', 'navy', 4, 0.5) +
    s.item(mark, 0, -7, 42),
  printer: (s) =>
    s.box(0, -25, 67, 44, 3, 'paper') +
    s.line('M-20-35H19M-20-26H8', '#80a5c7', 4) +
    s.raised(s.pill(0, 1, 94, 51, 9), 'navy', 4) +
    s.box(0, -4, 94, 31, 9, 'steel') +
    s.oval(32, -5, 5, 5, 'leaf') +
    s.box(0, 16, 73, 11, 5, '#232239') +
    s.path('M-31 16H31L38 44H-38Z', 'paper') +
    s.line('M-21 25H18M-22 35H5', '#80a5c7', 4),
  tv: (s, { mark = 'play' }) =>
    s.line('M0-18L-21-46M0-18L20-46M-25 26L-32 39M25 26L32 39', 'navy', 6) +
    s.raised(s.pill(0, 0, 94, 66, 11), 'wood', 4) +
    s.box(-9, 0, 65, 52, 10, 'navy') +
    s.oval(33, -10, 7, 7, 'gold') +
    s.line('M31 7h5M31 16h5', 'navy', 4) +
    s.item(mark, -9, 0, 45),
  play: (s) => s.path('M-26-36Q-25-47-16-40L38-6Q47 0 38 6L-16 40Q-26 46-26 36Z', 'paper'),
  camera: (s) =>
    s.box(-9, -27, 42, 27, 6, 'navy') +
    s.raised(s.pill(0, 3, 96, 65, 10), 'teal', 4) +
    s.oval(-5, 5, 27, 27, 'navy') +
    s.oval(-5, 5, 21, 21, 'sky') +
    s.oval(-5, 5, 16, 16, 'navy') +
    s.oval(-10, -2, 7, 7, '#c6f2ff') +
    s.box(33, -16, 16, 11, 3, 'paper') +
    s.glint(36, -24, 18),
  photo: (s, { subject = 'sun' }) =>
    s.raised(s.pill(0, 0, 86, 88, 5), 'paper', 4, '#bda38b') +
    s.box(0, -6, 72, 60, 4, 'sky') +
    s.path('M-36 21L-14-17L5 6L18-7L36 24H-36Z', 'teal') +
    (subject === 'sun'
      ? s.oval(19, -22, 9, 9, 'gold')
      : ['cat', 'dog', 'panda', 'fox', 'pup', 'bear', 'mouse'].includes(subject)
        ? s.portrait(subject, 'smile', 0, -5, 45)
        : s.item(subject, 1, -7, 54)),
  film: (s) =>
    s.raised(s.pill(0, 9, 89, 61, 6), 'navy', 3) +
    s.item('play', 0, 10, 45) +
    s.at(
      -44,
      -22,
      s.box(44, 0, 89, 16, 3, 'navy') +
        s.repeat(4, (i) => s.at(9 + 20 * i, 0, s.path('M0-7H10L3 7H-7Z', 'paper'))),
      { angle: -8 - 8 * s.accent }
    ),
  mic: (s) =>
    s.at(
      0,
      0,
      s.raised('M-15-5L-9 44H9L15-5Z', 'navy', 3) +
        s.oval(0, -18, 25, 26, 'steel') +
        s.line('M-24-14H24', '#747e9a', 7) +
        s.line('M-14-28Q-12-34-6-35', '#fff', 5) +
        s.oval(0, 16, 4, 5, 'coral'),
      { angle: 26 }
    ),
  headphones: (s, { wear = false }) =>
    s.line('M-40 18V-7C-40-59 40-59 40-7V18', 'navy', 10) +
    s.both((side) =>
      s.at(
        36 * side,
        16,
        s.raised(s.pill(0, 0, 24, 46, 11), 'plum', 3) + s.line('M-6-10V8', shine, 3, 0.6)
      )
    ) +
    (wear ? '' : s.item('note', 1, 4, 44)),
  speaker: (s) =>
    s.raised('M-46-13H-27L0-35V35L-27 13H-46Z', 'navy', 4) +
    s.line('M13-18Q30 0 13 18M26-30Q54 0 26 30', 'blue', 7),
  silent: (s) =>
    s.item('speaker') + s.line('M-36-38L37 39', 'paper', 16) + s.line('M-36-38L37 39', 'red', 9),
  audio: (s) =>
    s.repeat(7, (i) =>
      s.at(
        -39 + i * 13,
        0,
        s.box(0, 0, 8, 24 + Math.abs(58 * s.swing(s.t, 3, 0.17 * i)), 4, 'teal')
      )
    ),
  remote: (s, { tone = 'navy' }) =>
    s.raised(s.pill(0, 0, 43, 96, 10), tone, 4) +
    s.oval(-8, -33, 6, 6, 'coral') +
    s.repeat(6, (i) =>
      s.oval(-11 + (i % 3) * 11, -14 + 11 * Math.floor(i / 3), 3.7, 3.7, 'paper')
    ) +
    s.oval(0, 21, 13, 13, 'sky') +
    s.oval(0, 21, 7, 7, 'navy'),
  speakerBox: (s) =>
    s.raised(s.pill(0, 0, 68, 94, 8), 'navy', 4) +
    s.oval(0, -23, 16, 16, 'steel') +
    s.oval(0, -23, 10, 10, 'navy') +
    s.oval(0, 17, 24, 24, 'orange') +
    s.oval(0, 17, 15 + 4 * s.bob, 15 + 4 * s.bob, 'navy') +
    s.oval(0, 17, 7, 7, 'steel'),
  link: (s) =>
    s.at(
      0,
      0,
      s.both((side) => s.at(0, side * 21, s.line(s.pill(0, 0, 34, 48, 17), 'blue', 9))) +
        s.line('M0-15V15', 'navy', 8),
      { angle: 43 }
    ),
  clip: (s) =>
    s.at(
      0,
      0,
      s.line(
        'M-15-18V27C-14 56 26 54 26 28V-26C26-52-13-52-13-27V17C-13 33 9 33 9 17V-21',
        'navy',
        7
      ),
      { angle: 28 }
    ),
  wifi: (s) =>
    s.line('M-42-16Q0-54 42-16M-29 1Q0-25 29 1M-15 17Q0 2 15 17', 'teal', 10) +
    s.oval(0, 33, 7, 7, 'teal'),
  battery: (s) =>
    s.box(42, 0, 12, 22, 5, 'navy') +
    s.line(s.pill(-4, 0, 81, 48, 7), 'navy', 6) +
    s.box(-31, 0, 13, 35, 4, 'coral') +
    s.item('bolt', 0, 1, 46),
  lock: (s) =>
    s.line('M-24 1V-17C-24-54 24-54 24-17V1', 'navy', 10) +
    s.raised(s.pill(0, 15, 74, 55, 10), 'gold', 4) +
    s.oval(0, 9, 9, 9, 'navy') +
    s.line('M0 9V27', 'navy', 8),
  key: (s) =>
    s.at(
      0,
      0,
      s.line('M0-13V43M0 35H18M0 20H13', brass, 13) +
        s.line('M-2-13V40M-2 33H16M-2 18H11', 'gold', 10) +
        s.oval(0, -22, 24, 24, brass) +
        s.oval(-1, -24, 23, 23, 'gold') +
        s.oval(-1, -24, 11, 11, brass) +
        s.line('M-16-31L-11-36', shine, 4),
      { angle: 41 }
    ),
  pin: (s) =>
    s.raised('M0 47C-9 39-35 10-35-11A35 35 0 1 1 35-11C35 11 9 39 0 47Z', 'coral', 4) +
    s.oval(0, -11, 15, 15, 'paper') +
    s.line('M-25-17Q-24-26-15-31', shine, 5),
  tack: (s) =>
    s.at(
      0,
      0,
      s.path('M-4-10L0 47L4-10Z', 'navy') +
        s.raised('M-21-42H21L15-15L29-3H-29L-15-15Z', 'coral', 5) +
        s.line('M-17-38H12', shine, 4),
      { angle: 30 }
    ),
  bulb: (s) =>
    s.oval(0, -11, 56, 56, 'glow') +
    s.raised('M-15 19C-15 8-32 3-32-14A32 32 0 0 1 32-14C32 3 15 8 15 19Z', 'gold', 3) +
    s.line('M-8 14L-11-6Q0 4 11-6L8 14', '#fff5a7', 5) +
    s.box(0, 29, 30, 22, 5, 'steel') +
    s.line('M-14 25H14M-12 34H12M-6 43H6', 'navy', 5) +
    s.line('M-22-15Q-22-25-12-31', shine, 5),
  eye: (s) =>
    s.path('M-47 0Q0-61 47 0Q0 61-47 0Z', 'paper') +
    s.at(
      7 * s.wave,
      0,
      s.oval(0, 0, 26, 26, 'teal') + s.oval(0, 0, 18, 18, 'navy') + s.oval(-7, -8, 7, 7, '#fff')
    ) +
    s.line('M-47 0Q0-61 47 0', ink, 6),
  lens: (s) =>
    s.line('M11 13L41 43', 'navy', 15) +
    s.oval(-10, -10, 35, 35, 'navy') +
    s.oval(-10, -10, 28, 28, 'sky', 0.85) +
    s.line('M-29-15Q-27-26-14-28', '#fff', 6),
  glasses: (s, { tone = 'pink' }) =>
    s.line('M-44-7H44', 'navy', 6) +
    s.both((side) =>
      s.at(
        24 * side,
        0,
        s.oval(0, 0, 21, 21, tone, 0.62) +
          s.line(s.disc(0, 0, 21), 'wine', 5) +
          s.line('M-11-6L-4-12', '#fff', 4)
      )
    ),
  tick: (s) =>
    s.oval(0, 3, 46, 46, '#25745a') + s.oval(0, 0, 46, 46, 'leaf') + s.check(0, 0, 32, '#ffffff'),
  forbid: (s) => s.line(s.disc(0, 0, 43), 'red', 10) + s.line('M-29-29L29 29', 'red', 11),
  send: (s) =>
    s.raised('M-48-9L45-39L22 42L-2 20L-18 36L-21 6Z', 'sky', 3) +
    s.path('M-21 6L45-39L-2 20L-18 36Z', 'blue') +
    s.path('M-48-9L45-39L-21 6Z', 'paper'),
  bell: (s) =>
    s.oval(0, 32, 12, 12, brass) +
    s.line('M0-43V-28', brass, 10) +
    s.raised('M-43 26Q-26 15-26-6C-26-47 26-47 26-6Q26 15 43 26Q0 34-43 26Z', 'gold', 4) +
    s.line('M-16 1Q-16-15-9-19', shine, 6),
  robot: (s) =>
    s.line('M0-33V-44M-42-4V14M42-4V14', 'navy', 8) +
    s.oval(0, -45, 6, 6, 'coral') +
    s.raised(s.pill(0, 0, 83, 62, 11), 'steel', 5) +
    s.box(0, -6, 69, 34, 10, 'navy') +
    s.both((i) => s.oval(i * 17, -6, 7, 8, 'teal')) +
    s.line('M-10 19H10', 'navy', 5),
};
