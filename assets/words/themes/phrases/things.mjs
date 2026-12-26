const ivory = '#fff5cf';
const brown = '#7d4028';

function ribbon(s, tone) {
  return s.both((side) =>
    s.at(
      0,
      0,
      s.path('M-3-7Q13-31 34-30L24-13L39 0Q15 6-3-7Z', tone) + s.line('M6-9L20-18', ivory, 4, 0.65),
      { sx: side }
    )
  );
}

export const things = {
  palm: (s, { tone = 'orange' }) =>
    s.box(0, 39, 44, 55, 14, 'navy') +
    s.raised(
      'M-25 16L-41-5Q-46-20-35-20L-23-8L-26-33C-26-45-14-47-10-37C-10-52 4-51 5-40Q18-51 20-30Q35-36 32-19L28 9Q24 31 0 32Q-17 31-25 16Z',
      tone,
      4
    ) +
    s.oval(2, 7, 17, 14, '#de7542') +
    s.line('M-10-32v12M5-34v12M20-26v11', brown, 2, 0.75) +
    s.box(0, 38, 53, 13, 6, 'coral'),
  coin: (s, { amount = 1 }) =>
    s.oval(0, 3, 44, 44, '#a55b2a') +
    s.oval(0, -1, 44, 44, 'gold') +
    s.line(s.disc(0, -1, 35), '#dc992c', 4) +
    s.write(amount, 0, 0, typeof amount === 'number' && amount > 9 ? 26 : 42, '#9b5126') +
    s.line('M-32-24Q-27-33-16-37', ivory, 5),
  coins: (s) =>
    s.repeat(3, (i) =>
      s.at(
        -9,
        23 - 18 * i,
        s.box(0, 0, 69, 12, 4, 'orange') +
          s.oval(0, -6, 35, 7, 'gold') +
          s.line('M-21-3V1M-12-2V2', ivory, 3)
      )
    ) + s.item('coin', 20, 18, 57),
  cash: (s, { amount = 100 }) =>
    s.raised(s.pill(0, 0, 97, 57, 5), 'leaf', 4) +
    s.line(s.pill(0, 0, 85, 44, 5), '#d0f09f', 3) +
    s.oval(0, 0, 28, 21, '#c9eea6') +
    s.write(amount, 0, 0, amount > 10 ? 17 : 24, 'pine'),
  wallet: (s) =>
    s.at(0, -15, s.item('cash', 0, 0, 75, -12)) +
    s.raised(s.pill(0, 9, 92, 59, 9), 'wood', 5) +
    s.line('M-37-4H38', ivory, 3, 0.6) +
    s.box(31, 11, 36, 23, 9, 'wine') +
    s.oval(25, 11, 6, 6, 'gold'),
  card: (s) =>
    s.raised(s.pill(0, 0, 95, 61, 9), 'blue', 4) +
    s.box(-22, -7, 22, 17, 4, 'gold') +
    s.line('M-32 14H-6M1 14H14', ivory, 4) +
    s.oval(22, -8, 10, 10, 'coral') +
    s.oval(31, -8, 10, 10, 'gold', 0.9),
  price: (s) =>
    s.raised('M-43-25Q-43-32-36-32H17L47 0L17 32H-36Q-43 32-43 25Z', 'gold', 4) +
    s.oval(27, 0, 5, 5, 'paper') +
    s.line('M-21 17L4-17', brown, 6) +
    s.oval(-21, -10, 5, 5, brown) +
    s.oval(3, 10, 5, 5, brown),
  box: (s) =>
    s.path('M-44-31L-9-46L44-32V29L14 44L-44 34Z', 'wood') +
    s.path('M-44-31L-9-46L44-32L14-19Z', '#ffe297') +
    s.path('M-44-31L14-19V44L-44 34Z', '#efa857') +
    s.path('M-23-26L10-41L24-37L-9-23V-6L-23-8Z', 'cream') +
    s.box(-22, 15, 27, 17, 2, 'paper') +
    s.line('M-30 11v8M-23 11v8M-15 11v8', 'navy', 3),
  gift: (s, { tone = 'coral' }) =>
    s.raised(s.pill(0, 11, 80, 61, 5), tone, 4) +
    s.box(0, -8, 87, 20, 5, tone) +
    s.line('M-39 1H39', brown, 4, 0.37) +
    s.box(0, 11, 17, 64, 2, 'gold') +
    s.at(0, -16, ribbon(s, 'gold')) +
    s.oval(0, -22, 9, 8, 'orange') +
    s.line('M-36-12H-17', ivory, 4, 0.8),
  bag: (s) =>
    s.line('M-24-11V-21C-24-55 24-55 24-21V-11', 'navy', 7) +
    s.raised('M-36-20H36L43 34Q45 44 33 44H-33Q-45 44-43 34Z', 'coral', 4) +
    s.line('M-25-10L-27 21', ivory, 5, 0.75) +
    s.item('star', 6, 11, 36),
  case: (s, { tone = 'teal' }) =>
    s.line(s.pill(0, -33, 34, 21, 6), 'navy', 8) +
    s.both((i) => s.box(29 * i, 37, 11, 17, 4, 'navy')) +
    s.raised(s.pill(0, 1, 93, 65, 10), tone, 5) +
    s.both((i) => s.box(28 * i, 1, 10, 65, 2, 'wood')) +
    s.box(0, -3, 93, 8, 2, '#633728', 0.3) +
    s.box(1, 1, 18, 12, 3, 'gold') +
    s.item('heart', -11, 17, 18),
  pack: (s) =>
    s.line('M-11-34Q-11-54 9-45L13-34', 'navy', 6) +
    s.raised(s.pill(0, 3, 74, 83, 17), 'gold', 4) +
    s.box(0, 20, 65, 38, 12, 'orange') +
    s.line('M-23 12H23M-14-26H13', ivory, 5) +
    s.line('M16 12V24', 'navy', 5),
  hat: (s) =>
    s.raised('M-38 15L-28-26Q-22-36 0-28Q26-36 29-20L36 18Z', 'navy', 3) +
    s.box(0, 7, 67, 13, 2, 'coral') +
    s.oval(0, 20, 50, 13, 'navy') +
    s.line('M-27-7L-23-18', ivory, 4, 0.7),
  cap: (s) =>
    s.raised('M-39 20Q-39-29 0-29Q39-29 39 20Z', 'coral', 4) +
    s.oval(0, -34, 13, 13, 'paper') +
    s.line('M-29 3Q-27-11-17-15', ivory, 5, 0.6) +
    s.box(0, 24, 90, 25, 11, 'paper') +
    s.item('snow', 16, 23, 20),
  crown: (s) =>
    s.raised('M-33 33L-46-27L-18-5L0-39L19-5L46-27L33 33Z', 'gold', 4) +
    s.line('M-34 20H34', '#d78529', 5) +
    s.oval(0, 3, 9, 10, 'coral') +
    s.oval(-2, -1, 3, 3, ivory) +
    s.oval(-44, -27, 5, 5, 'gold') +
    s.oval(0, -38, 5, 5, 'gold') +
    s.oval(44, -27, 5, 5, 'gold'),
  cupWin: (s) =>
    s.both((i) => s.at(0, 0, s.line('M25-25C56-41 48 3 19 3', 'orange', 8), { sx: i })) +
    s.line('M0 5V35', 'gold', 12) +
    s.raised('M-32-38H32C34 28-34 28-32-38Z', 'gold', 4) +
    s.line('M-35-36H35', ivory, 6) +
    s.item('star', 0, -16, 27) +
    s.box(0, 36, 51, 13, 5, 'wood'),
  medal: (s) =>
    s.path('M-40-45H-12L0-23L12-45H40L12 3H-12Z', 'blue') +
    s.item('coin', 0, 14, 68) +
    s.line('M-24-42L-5-7', '#89d1f6', 5),
  target: (s) =>
    s.oval(0, 3, 45, 45, 'wine') +
    s.oval(0, 0, 45, 45, 'paper') +
    s.oval(0, 0, 36, 36, 'coral') +
    s.oval(0, 0, 25, 25, 'paper') +
    s.oval(0, 0, 13, 13, 'red'),
  dart: (s) =>
    s.line('M-44 41L18-18', 'navy', 7) + s.path('M11-10L16-33L40-47L34-28L47-29L30-10Z', 'teal'),
  hammer: (s) =>
    s.at(
      0,
      0,
      s.raised(s.pill(0, 8, 15, 82, 6), 'wood', 3) +
        s.raised('M-30-38H11Q31-38 41-15Q20-26 13-15H-30Z', 'steel', 5) +
        s.line('M-29-39V-14', 'navy', 7),
      { angle: 25 }
    ),
  wrench: (s) =>
    s.at(
      0,
      0,
      s.raised(
        'M-9-9Q-36-24-11-46V-28L0-22L11-28V-46Q36-24 9-9L10 36A10 10 0 0 1-10 36Z',
        'steel',
        4
      ) +
        s.oval(0, 34, 5, 5, 'navy') +
        s.line('M-4-7V23', '#ffffff', 3),
      { angle: 37 }
    ),
  paint: (s) =>
    s.line('M-2 2L26-5L39 2V-24H15', 'navy', 6) +
    s.box(0, 23, 15, 46, 6, 'coral') +
    s.raised(s.pill(-8, -24, 76, 31, 9), 'teal', 4) +
    s.line('M-36-31H4', ivory, 4, 0.68),
  drill: (s) =>
    s.line('M11-16H48', 'navy', 7) +
    s.raised('M-36-34H14V1H-9L-4 42H-29L-28 1H-36Q-51-13-36-34Z', 'gold', 4) +
    s.box(16, -16, 17, 28, 5, 'navy') +
    s.line('M-32-23h13M-32-13h12M-30 37h26', 'navy', 5),
  brush: (s) =>
    s.at(
      0,
      0,
      s.line('M0-13V39', 'wood', 12) +
        s.box(0, -15, 21, 25, 6, 'steel') +
        s.path('M-10-24Q-19-40-3-49Q2-41 10-38V-24Z', 'coral'),
      { angle: 30 }
    ),
  shirt: (s, { tone = 'teal', jacket = false }) =>
    s.raised('M-18-42Q0-25 18-42L44-25L34-3L26-8V40H-26V-8L-34-3L-44-25Z', tone, 4) +
    s.line('M-13-37Q0-23 13-37', ivory, 5) +
    (jacket ? s.line('M0-26V38M-17 1l8 6M17 1l-8 6', 'navy', 4) : s.item('star', 0, 2, 35)),
  suit: (s) =>
    s.item('shirt', 0, 0, 100, 0, { tone: 'navy', jacket: true }) +
    s.path('M-16-39H16L0 6Z', 'paper') +
    s.path('M-6-38H6L3-33L6-23L0-11L-6-23L-3-33Z', 'coral'),
  jacket: (s) => s.item('shirt', 0, 0, 100, 0, { tone: 'coral', jacket: true }),
  boot: (s) =>
    s.raised('M-30-42H11V0C28 4 44 10 39 36H-30Z', 'gold', 4) +
    s.line('M-33 34H38M-31-38H13', 'teal', 9) +
    s.line('M-22-25V9', ivory, 4),
  shoe: (s) =>
    s.raised('M-39-11Q-27 2-17-5L-9-18L9 2Q49 6 46 27H-42Z', 'coral', 4) +
    s.line('M-42 23H44M-8-4L-14 4M3 3L-2 10', 'paper', 6),
  heel: (s) =>
    s.path('M-40-33Q-22-14 7 11Q46 1 47 26Q19 37 2 30Q-18 1-30-1L-32 34H-39Z', 'red') +
    s.line('M0 15Q13 23 25 17', ivory, 4),
  scarf: (s) =>
    s.raised('M-38-22Q-27-42 9-31Q43-32 30-7L38 39L14 44L5-4Q-35 7-38-22Z', 'coral', 4) +
    s.line('M-21-27Q-6-17 17-22M14 24L33 21', 'gold', 7),
  bootLace: (s) => s.line('M-43-18Q-1-49-1 0Q3 45 42 25', 'navy', 6),
  flower: (s) =>
    s.line('M1-9L0 43', 'pine', 5) +
    s.path('M2 32Q4 6 28 8Q18 32 2 32ZM-1 36Q-31 38-31 18Q-11 15-1 36Z', 'leaf') +
    s.path(s.scallop(0, -13, 28, 6), 'pink') +
    s.oval(0, -13, 13, 13, 'gold') +
    s.oval(-3, -18, 5, 4, ivory),
  bouquet: (s) =>
    s.path('M-38-13L-12 44H14L38-13Z', 'leaf') +
    s.repeat(3, (i) =>
      s.at(
        25 * (i - 1),
        i === 1 ? -31 : -16,
        s.path(s.scallop(0, 0, 20, 6), ['paper', 'pink', 'coral'][i]) + s.oval(0, 0, 8, 8, 'gold')
      )
    ) +
    s.at(0, 27, ribbon(s, 'coral'), { scale: 0.62 }),
  leaf: (s) =>
    s.path('M-36 38Q-61-32 43-43Q48 48-36 38Z', 'leaf') +
    s.path('M-36 38L42-42Q48 48-36 38Z', 'pine', 0.46) +
    s.line('M-44 45L21-21M-8 8L-9-16M3-2L23 0', '#b6ec83', 5),
  plant: (s, { droop = 0 }) =>
    s.line('M0 12L3-34', 'pine', 6) +
    s.at(1, -21, s.item('leaf', 19, -12, 41), { angle: 35 * droop + 4 * s.wave }) +
    s.at(0, -4, s.item('leaf', -17, -14, 44, 0, { flip: true }), {
      angle: -54 * droop + 3 * s.bob,
    }) +
    s.raised('M-29 10H29L21 43H-21Z', 'coral', 4) +
    s.box(0, 9, 68, 14, 5, 'orange'),
  balloon: (s) =>
    s.line('M-1 11Q-10 23 4 32Q10 41 2 50', 'navy', 3) +
    s.path('M-8 22L0 8L7 22Z', 'red') +
    s.oval(0, -14, 31, 34, 'coral') +
    s.line('M-20-19Q-20-31-8-36', ivory, 6),
  rock: (s) =>
    s.raised(
      s.soft(
        [
          [-47, 9],
          [-30, -20],
          [-4, -36],
          [31, -22],
          [46, 12],
          [23, 31],
          [-31, 31],
        ],
        9
      ),
      'steel',
      5,
      '#62718d'
    ) +
    s.path('M-25-16L-4-30L15-20L-9-9Z', '#ffffff', 0.72) +
    s.path('M28-13L38 11L17 24L6 10Z', '#707b96', 0.6),
  shield: (s) =>
    s.raised('M-37-35Q-18-33 0-46Q18-33 37-35Q43 17 0 44Q-43 17-37-35Z', 'blue', 4) +
    s.line('M-29-28Q-16-26 0-37Q16-26 29-28Q32 11 0 34Q-32 11-29-28Z', '#9edffb', 4) +
    s.check(0, -5, 24, 'paper'),
  sword: (s) =>
    s.at(
      0,
      0,
      s.raised('M-7 14V-32L0-47L7-32V14Z', 'steel', 3) +
        s.line('M0 11V40', 'wood', 9) +
        s.line('M-19 17H19', 'gold', 8),
      { angle: 43 }
    ),
  cane: (s) => s.line('M-29-10Q-29-39-8-39Q11-39 11-10V43', 'wood', 9),
  flag: (s) =>
    s.line('M-30-39V44', 'navy', 6) +
    s.path('M-28-39Q-10-48 12-36L41-39V0Q20 4 4-2Q-8-9-28 2Z', 'coral'),
  medalStar: (s) => s.raised(s.scallop(0, -3, 42, 12), 'orange', 4) + s.item('star', 0, -4, 69),
  ticket: (s) =>
    s.raised('M-46-28H46V-10A10 10 0 0 0 46 10V28H-46V10A10 10 0 0 0-46-10Z', 'gold', 4) +
    s.item('star', -12, -1, 40) +
    s.line('M20-20v6M20-5v6M20 10v6', 'wine', 4),
  tickets: (s) => s.item('ticket', -8, -10, 87, -23) + s.item('ticket', 8, 9, 90, 8),
  ruler: (s) =>
    s.at(
      0,
      0,
      s.raised(s.pill(0, 0, 95, 27, 4), 'gold', 4) +
        s.repeat(11, (i) => s.at(-40 + 8 * i, -9, s.line(i % 2 ? 'M0 0v5' : 'M0 0v9', 'navy', 3))),
      { angle: -27 }
    ),
  guitar: (s) =>
    s.at(
      0,
      0,
      s.line('M0 13V-42', 'wood', 11) +
        s.box(0, -40, 17, 17, 4, 'wood') +
        s.raised('M-13 8C-35-18 35-18 13 8C62 46-61 58-13 8Z', 'orange', 3) +
        s.oval(0, 14, 9, 9, 'wine') +
        s.line('M-3-38V28M3-38V28', ivory, 1.8),
      { angle: 32 }
    ),
  drum: (s) =>
    s.raised('M-42-9H42V27Q0 49-42 27Z', 'coral', 5) +
    s.line('M-39-8L-23 30L0-3L22 30L39-10', 'gold', 6) +
    s.oval(0, -10, 42, 15, 'paper') +
    s.both((side) =>
      s.at(35 * side, -42, s.line('M0 0L-24 32', 'wood', 5) + s.oval(-24, 32, 5, 5, 'navy'), {
        sx: side,
        angle: s.bob * 8,
      })
    ),
  trumpet: (s) =>
    s.line('M-42 0H19Q32 0 32 19Q30 34 3 29L-16 29Q-35 29-27 4', 'orange', 8) +
    s.path('M0-6Q25-7 43-35V35Q20 5 0 6Z', 'gold') +
    s.line('M-22-17V6M-7-17V6', 'wood', 5),
  ball: (s) =>
    s.oval(0, 0, 44, 44, 'paper') +
    s.path(
      s.soft(
        [
          [-20, -6],
          [-1, -21],
          [20, -6],
          [13, 15],
          [-13, 15],
        ],
        2
      ),
      'navy'
    ) +
    s.repeat(5, (i) =>
      s.at(0, 0, s.path('M-13-40Q0-47 13-40L9-35H-10Z', 'navy') + s.line('M0-39V-16', 'navy', 2), {
        angle: i * 72,
      })
    ),
  ring: (s) =>
    s.line(s.disc(0, 9, 32), 'orange', 9) +
    s.line(s.disc(0, 7, 32), 'gold', 6) +
    s.path('M-18-33L-10-44H11L18-33L0-17Z', 'sky') +
    s.glint(12, -36, 12),
  dumbbell: (s) =>
    s.line('M-47 0H47', 'navy', 8) +
    s.both((side) =>
      s.at(
        side * 30,
        0,
        s.raised(s.pill(0, 0, 17, 58, 4), 'blue', 4) + s.box(14 * side, 0, 9, 38, 4, 'navy')
      )
    ),
  dice: (s) =>
    s.raised(s.pill(0, 0, 77, 77, 12), 'paper', 6, '#ad896e') +
    s.repeat(5, (i) => s.oval([0, -20, -20, 20, 20][i], [0, -20, 20, -20, 20][i], 7, 7, 'red')),
  candle: (s) =>
    s.raised(s.pill(0, 17, 37, 57, 6), 'cream', 3) +
    s.line('M0-10V-27', 'navy', 3) +
    s.item('fire', 0, -29, 41, 4 * s.bob),
  rope: (s) =>
    s.line(
      'M-46-11Q-16-26 0-6Q22-27 46-11M-46 6Q-15-9 0 7Q15-9 46 6M-39 21Q-12 29 0 13Q12 30 39 21',
      'wood',
      9
    ) + s.oval(0, 4, 13, 22, 'gold'),
  medicine: (s) =>
    s.at(
      0,
      0,
      s.raised(s.pill(0, 0, 45, 88, 22), 'paper', 5) +
        s.path('M-22 0V-21A22 22 0 0 1 22-21V0Z', 'coral') +
        s.line('M-13-8v-15', ivory, 5),
      { angle: 38 }
    ),
};
