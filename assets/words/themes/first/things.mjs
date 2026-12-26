import { each, both, ball, box, rect, cream, ink } from './brush.mjs';

const shirt = (k, t, c = 'red') =>
  k.solid(
    'M-29-79Q0-61 29-79L58-65L96-4L67 14L47-16L52 76Q0 91-50 76L-47-16L-67 14L-96-4L-58-65Z',
    c,
    8
  ) + k.line('M-27-70Q0-33 27-70M-39 65Q0 73 42 65M-82-9l12 9M82-9L70 0', cream, 8, 0.87);
const playingCard = (k, t, c = 'coral') =>
  box(k, 0, 0, 130, 183, 12, 'paper') +
  k.heart(0, 0, 32, c) +
  both((s) => k.heart(42 * s, 62 * s, 13, c));
export const things = {
  shirt,
  coat: (k, t, c = 'blue') =>
    shirt(k, t, c) +
    k.line('M0-51V71', 'navy', 5) +
    each(3, (i) => ball(k, 11, 26 * i - 15, 6, 'gold')) +
    k.path('M-49-69L-23-85L0-56L-21-19ZM49-69L23-85L0-56L21-19Z', 'cream'),
  shoe(k, t, c = 'coral') {
    return (
      k.solid('M-79-39Q-71-52-54-29Q-39-22-21-38L-12-52L38-17Q99-17 91 29L-82 31Z', c, 7) +
      k.line('M-76 35Q-18 51 84 34', cream, 16) +
      k.line('M-76 44Q-18 60 84 43', 'navy', 5) +
      k.line('M-13-31l-13 18M6-23L-6-4M25-16L14 0', cream, 6) +
      k.oval(-55, 3, 11, 11, 'gold')
    );
  },
  cap: (k, t, c = 'teal') =>
    k.path('M-72 18Q-61-72-6-64C51-67 70-26 71 18Z', c) +
    k.line('M-69 25L75 30Q96 33 91 43', k.ink(c), 16) +
    k.oval(-8, -64, 10, 7, c) +
    k.star(20, -15, 21),
  crown: (k, t, c = 'gold') =>
    k.solid('M-69 62L-89-50L-42-10L0-74L41-10L89-53L68 62Z', c, 7) +
    each(3, (i) => ball(k, (i - 1) * 87, i === 1 ? -71 : -53, 11, 'orange')) +
    ball(k, 0, 19, 19, 'red') +
    both((s) => ball(k, 47 * s, 20, 11, 'sky')) +
    k.line('M-60 48H60', cream, 5, 0.88),
  hammer: (k, t, c = 'steel') =>
    k.at(
      0,
      0,
      box(k, -5, 18, 26, 151, 9, 'wood') +
        box(k, -5, 63, 33, 66, 8, 'teal') +
        k.path('M-86-77H11Q62-78 78-23Q48-48 21-33L-85-24Z', c) +
        box(k, -67, -52, 32, 63, 5, 'navy') +
        k.line('M-41-65H13', cream, 7),
      { angle: 27 }
    ),
  scissors: (k) =>
    k.at(
      0,
      0,
      both((s) =>
        k.at(
          0,
          0,
          k.path('M-7 12Q-44-78-33-90Q-19-83 8 11L24 40L14 54Z', 'steel') +
            k.line(k.disc(27, 61, 23), s < 0 ? 'red' : 'blue', 14),
          { sx: s }
        )
      ) + ball(k, 0, 0, 10, 'gold'),
      { angle: 29 }
    ),
  cable: (k, t, c = 'navy') =>
    k.line('M-70-34C-65 128 62-34-1-18C-72 1 43 135 69-30', c, 14) +
    both(
      (s) =>
        box(k, s * 70, -41, 42, 45, 7, c) +
        box(k, s * 70, -70, 33, 23, 4, 'steel') +
        k.at(s * 70, -71, k.line('M-8 0v.5M7 0v.5', 'navy', 6))
    ),
  charger: (k, _t) =>
    rect(k, 0, -18, 121, 108, 20, 'paper') +
    both((s) => box(k, s * 26, -76, 14, 47, 5, 'steel')) +
    k.path('M-5-51H21L3-21H24L-16 20L-8-7H-29Z', 'gold') +
    k.line('M0 33C0 96 48 88 71 65', 'navy', 12),
  lens: (k) =>
    k.line('M24 28L79 80', 'wood', 29) +
    k.line('M28 34L54 59', 'gold', 26) +
    k.oval(-17, -18, 66, 66, '#c2faff', 0.47) +
    k.line(k.disc(-17, -18, 65), 'navy', 13) +
    k.line('M-62-29Q-57-57-30-63', cream, 7),
  glasses: (k) =>
    both((s) =>
      k.at(
        s * 47,
        0,
        k.oval(0, 0, 40, 36, '#a9e3f2', 0.77) +
          k.line('M-40-26Q0-37 40-28Q42 36 7 37Q-40 41-40-26Z', 'navy', 10) +
          k.line('M-19 6L0-12', cream, 7)
      )
    ) + k.line('M-12-13Q0-28 12-13', 'navy', 10),
  eye: (k, t) =>
    k.at(
      0,
      0,
      k.path('M-94 1Q-1-108 94 0Q0 114-94 1Z', 'paper') +
        k.oval(8 * k.swing(t), 0, 49, 53, 'teal') +
        k.oval(12 * k.swing(t), 1, 33, 38, '#271a26') +
        k.oval(12 * k.swing(t) - 15, -15, 13, 12, '#fff') +
        k.oval(12 * k.swing(t) + 10, 11, 6, 6, '#fff') +
        k.line('M-94 1Q-1-108 94 0', ink, 11),
      { sy: 1 - 0.91 * k.beat(t, 0.63, 0.74) }
    ),
  ear: (k, _t) =>
    k.solid(
      'M-57-18C-71-93 40-119 60-47C73 9 23 24 22 61Q13 96-20 82C-37 74-31 50-37 29Q-48 5-57-18Z',
      '#ffb47b',
      8
    ) + k.line('M-30-23C-16-67 53-50 25-2Q-8 14 0 39M-26 4Q-7-7-20-19', '#bf6342', 12),
  leg: (k) =>
    k.path('M-41-86H20L9 47Q73 51 71 77Q35 93-38 80Z', '#ffbb81') +
    k.path('M-43-91H28L20-10H-39Z', 'blue') +
    k.path('M-40 26H14L14 44Q70 46 72 78L-40 81Z', 'coral') +
    k.line('M-36 71H67M0 42l-12 11M22 49l-8 9', cream, 6),
  blood: (k) =>
    box(k, 0, 5, 74, 175, 29, '#ade2eb', 7) +
    k.path('M-28-15Q0 1 26-15V57Q16 93-13 80Q-29 75-28 48Z', 'red') +
    box(k, 0, -77, 89, 34, 8, 'coral') +
    k.line('M-18-36V48', cream, 6, 0.78),
  droplet: (k) =>
    k.solid('M-63 7Q-11-67 0-91Q14-62 61 5C95 114-87 119-63 7Z', 'sky', 9) +
    k.line('M-40 21L-22-9', cream, 10),
  candle: (k, t) =>
    k.oval(0, 67, 75, 18, 'wood') +
    box(k, 0, 14, 83, 115, 16, 'paper') +
    k.oval(-1, -41, 40, 11, 'cream') +
    k.line('M0-43V-59', 'navy', 6) +
    k.at(
      0,
      -55,
      k.path('M0 0Q-42-8 0-49Q39-13 0 0Z', 'orange') + k.path('M0 0Q-16-6-2-29Q14-8 0 0Z', 'gold'),
      { angle: 6 * k.swing(t, 5) }
    ),
  sword: (k) =>
    k.at(
      0,
      0,
      k.path('M-19-69L0-98L19-69L14 42H-16Z', 'steel') +
        k.path('M0-94L18-69L14 40H0Z', '#94a6b0') +
        box(k, 0, 66, 25, 55, 7, 'wood') +
        box(k, 0, 38, 94, 17, 5, 'gold') +
        ball(k, 0, 38, 10, 'red'),
      { angle: 33 }
    ),
  shield: (k) =>
    k.solid('M-79-63L0-90L78-61C88 13 54 62-1 88Q-85 52-79-63Z', 'blue', 8) +
    k.line('M-59-49L0-69L58-47Q66 27 0 68Q-66 35-59-49Z', cream, 6) +
    k.star(0, -8, 35),
  ball: (k, t) =>
    k.at(
      0,
      0,
      ball(k, 0, 0, 79, 'paper') +
        k.path('M0-26L27-5L18 26H-18L-29-5Z', 'navy') +
        each(5, (i) =>
          k.at(
            0,
            0,
            k.line('M0-19L0-62', 'navy', 4) + k.path('M-24-73Q0-80 22-74L17-56H-15Z', 'navy'),
            { angle: i * 72 }
          )
        ),
      { angle: 360 * t }
    ),
  cards: (k, t) =>
    k.at(-26, 2, playingCard(k, t, 'navy'), { scale: 0.73, angle: -24 }) +
    k.at(27, 2, playingCard(k, t), { scale: 0.8, angle: 12 + 8 * k.swing(t) }),
  chess: (k, t, c = 'navy') =>
    box(k, 0, 72, 131, 25, 11, c) +
    k.path('M-47 63Q-21 17-28-15H28Q21 17 47 63Z', c) +
    box(k, 0, -14, 81, 18, 8, c) +
    ball(k, 0, -48, 39, c),
  drum: (k, t, c = 'red') =>
    rect(k, 0, 21, 151, 102, 8, c) +
    k.oval(0, 67, 75, 20, c) +
    k.line('M-72-22L-39 71L0-10L36 68L73-25', 'gold', 7) +
    k.oval(0, -25, 77, 22, 'gold') +
    k.oval(0, -29, 71, 17, 'paper') +
    both((s) =>
      k.at(s * 80, -86, k.line('M0 0L-59 46', 'wood', 8) + ball(k, -59, 46, 11, 'orange'), {
        sx: s,
        angle: s * 14 * k.swing(t, 6),
      })
    ),
  dice: (k, t, c = 'paper') =>
    box(k, 0, 0, 156, 156, 29, c, 10) +
    each(5, (i) => k.oval([0, -44, -44, 44, 44][i], [0, -44, 44, -44, 44][i], 13, 13, 'navy')),
  ticket: (k, t, c = 'gold') =>
    k.ticket(0, 0, 181, { tone: c, mark: k.star(-21, 0, 31, 'red'), angle: -19 }),
  planePaper: (k) =>
    k.path('M-96-3L96-80L26 84L-15 38L-47 61L-55 20Z', 'paper') +
    k.path('M-54 21L92-77L-17 36L-47 61Z', '#86abd2') +
    k.path('M-42 26L26 84L95-79Z', '#d4e5ef'),
  bin: (k, t, c = 'teal') =>
    k.path('M-72-45H72L55 87H-55Z', c) +
    box(k, 0, -52, 164, 22, 10, c) +
    box(k, 0, -73, 52, 22, 9, c) +
    k.line('M-35-23L-29 58M0-23V58M35-23L29 58', k.ink(c), 9, 0.58),
  vacuum: (k, t, c = 'coral') =>
    k.line('M-61 46V-36C-59-112 52-87 42-10', 'navy', 14) +
    k.oval(34, 30, 62, 47, c) +
    ball(k, 42, 55, 31, 'navy') +
    ball(k, 42, 54, 15, 'steel') +
    box(k, -61, 63, 76, 26, 8, 'steel') +
    k.line('M-61-29V49', 'steel', 15),
  robot: (k, t) =>
    k.oval(0, 9, 92, 55, 'navy') +
    k.oval(-1, -6, 92, 54, 'steel') +
    k.oval(-3, -8, 83, 48, 'paper') +
    k.oval(13, -26, 20, 14, 'navy') +
    k.oval(-15, 7, 9, 5, 'leaf', 0.76 + 0.23 * k.swing(t, 6)),
  paint: (k, t, c = 'pink') =>
    box(k, 0, 24, 142, 128, 22, 'steel') +
    k.oval(0, -38, 72, 22, 'paper') +
    k.oval(0, -35, 66, 17, c) +
    k.path(k.d`M-57-31Q-62 14-50 17Q-44 19-44-7Q-29-2-24 ${25 + 15 * k.swing(t)}Q-8 50-11-18Z`, c) +
    k.line('M-67-18Q0 103 67-18', 'navy', 7),
  bucket: (k) =>
    k.solid('M-81-39H80L65 67Q0 91-68 67Z', 'blue', 8) +
    k.oval(0, -40, 81, 19, 'navy') +
    k.line('M-75-22C-68-110 54-119 75-22', 'steel', 9),
  kite: (k) =>
    k.path('M0-86L75-23L0 56L-75-23Z', 'gold') +
    k.path('M0-86L75-23H0V56L-75-23H0Z', 'red') +
    k.line('M0 56Q13 96 66 66', 'wood', 4),
  bird: (k, t, c = 'coral') =>
    k.bird(7, 77, 151, {
      tone: c,
      open: 0.6 + 0.4 * k.swing(t, 5),
      blink: k.beat(t, 0.57, 0.64),
      wing: 0.36 * k.beat(t, 0.1, 0.52),
    }),
  fly: (k, t) =>
    both((s) =>
      k.at(s * 14, -6, k.oval(0, -19, 20, 39, '#b6e2fc', 0.92), {
        angle: s * (42 + 31 * k.swing(t, 16)),
      })
    ) +
    k.oval(0, 8, 25, 34, 'navy') +
    k.oval(0, 31, 26, 19, ink) +
    both((s) => k.oval(s * 10, 33, 7, 8, '#fff')),
};
