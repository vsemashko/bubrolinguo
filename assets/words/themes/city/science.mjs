import { scene } from './stage.mjs';
import { box, badge, times, glint } from './paint.mjs';
import { desk } from './work.mjs';
import { rule } from './paper.mjs';

function cutApple(k, t, side) {
  return k.at(
    0,
    0,
    k.path('M-3-60Q52-78 66-32C79 11 47 76-3 63Z', 'red') +
      k.path('M-3-50Q44-69 56-23C62 20 34 61-3 54Z', 'cream') +
      k.oval(10, 4, 5, 11, '#764322') +
      k.line('M-2-58L3-78', 'wood', 8) +
      (side === 1 ? k.path('M1-69Q16-90 42-75Q22-61 1-69Z', 'leaf') : '') +
      glint(k, t, 57, -31, 10),
    { sx: side }
  );
}

const ingot = (k, x, y) =>
  k.at(
    x,
    y,
    k.path('M-53 12L-44-11L21-24L46-18L54 5L-28 25Z', '#cb711c') +
      k.path('M-53 12L-44-11L-22-5L-28 25Z', 'gold') +
      k.path('M-44-11L21-24L46-18L-22-5Z', '#fff2a1') +
      k.path('M-22-5L46-18L54 5L-28 25Z', 'gold') +
      k.line('M-41-10L-21-5L30-15', '#fffbea', 3)
  );

function log(k, t) {
  return k.at(
    0,
    0,
    k.path('M-51-37L48-37Q73-37 73 0Q73 37 48 37H-51Z', 'wood') +
      k.line('M-30-23Q-6-21 26-28M-16 11Q12 6 62 14M-23 27L45 23', '#945229', 5, 0.72) +
      k.line('M-16-9Q29-15 58-5', '#ffcf98', 4, 0.67) +
      k.oval(-49, 0, 27, 37, 'cream') +
      k.oval(-49, 0, 21, 30, 'wood') +
      k.oval(-50, 0, 17, 26, 'cream') +
      k.oval(-50, 0, 12, 19, 'wood') +
      k.oval(-49, 0, 9, 15, 'cream') +
      k.line('M-47-5L-41 4L-33-2L-25 8', '#90522b', 3) +
      k.at(
        9,
        -32,
        k.line('M0 0L15-20', 'wood', 9) + k.path('M15-20Q22-44 51-32Q39-13 15-20Z', 'leaf'),
        { angle: 7 * k.swing(t) }
      ),
    { angle: -19 }
  );
}

function checkup(k, t, p, u) {
  const x = 237 + 53 * u;
  const pulse = k.beat(t, 0.32, 0.49) + k.beat(t, 0.53, 0.73);
  return (
    k.shadow(240, 305, 211) +
    p('mouse', 338, 191, 1.31, -3, 'worry') +
    p('doctor', 139, 165, 1.62, 0, {
      action: 'talk',
      paws: [
        [-49, 51],
        [54 + 33 * u, 43],
      ],
    }) +
    k.line(k.d`M149 239C180 323 218 263 ${x} 237`, 'navy', 10) +
    badge(k, x, 237, 19, 'navy', k.oval(0, 0, 13, 13, 'steel')) +
    k.at(335, 65, k.line('M-87 0h32l14-17l17 30l15-46l18 57l14-24h49', 'red', 8), {
      scale: 0.88 + 0.12 * pulse,
      opacity: 0.36 + 0.64 * u,
    })
  );
}

function strength(k, t, p, u) {
  const y = 54 - 26 * u + 1.3 * k.swing(t, 6);
  const bar =
    k.line('M-118 0H118', 'navy', 9) +
    k.line('M-115-2H115', '#a7b0c9', 3) +
    [-1, 1]
      .map((s) =>
        k.at(
          s * 84,
          0,
          box(k, 0, 0, 24, 80, 7, 'navy', 3) +
            box(k, 0, 0, 8, 79, 3, 'sky') +
            box(k, 21 * s, 0, 15, 62, 5, 'navy', 3) +
            box(k, -16 * s, 0, 7, 26, 2, 'gold')
        )
      )
      .join('');
  return (
    k.shadow(239, 319, 197) +
    p('bear', 240, 165, 1.79, 0, {
      paws: [
        [-51, y],
        [51, y],
      ],
      hold: k.at(0, y, bar),
    }) +
    k.line('M40 104l30 17M89 71l13 26M440 104l-30 17M391 71l-13 26', 'orange', 9, u)
  );
}

function glassware(k, t) {
  const bottle =
    'M125 71H178V122C178 146 226 153 226 194V282Q226 302 200 302H101Q75 302 75 282V194C75 153 125 146 125 122Z';
  const jar =
    'M267 158H378V181Q397 194 397 214V279Q397 302 375 302H268Q247 302 247 279V214Q247 194 267 181Z';
  const rim = (x, y, r) =>
    k.oval(x, y, r, 10, 'paper') +
    k.oval(x, y, r - 7, 6, '#5698ad') +
    k.oval(x, y + 3, r - 13, 3, '#cef4fc');
  const vessel = (shape, tone, x, r) =>
    k.path(shape, tone, 0.27) +
    k.line(shape, '#5195a4', 7, 0.91) +
    k.oval(x, 281, r, 11, '#327387', 0.33) +
    k.oval(x, 277, r - 9, 6, '#dcfff7', 0.81) +
    k.line(k.d`M${x - r + 9} 199v55M${x + r - 8} 198v28`, '#f8fffe', 11);
  return (
    k.shadow(239, 305, 195) +
    k.line('M95 249l107-40M266 243l109-42', '#fff7da', 16, 0.74) +
    vessel(bottle, 'teal', 151, 66) +
    vessel(jar, 'sky', 322, 65) +
    k.line('M106 207Q176 162 215 178M279 207Q320 177 360 192', '#e6ffff', 13, 0.65) +
    k.line('M143 85V124Q143 143 118 159', '#f7ffff', 10) +
    box(k, 151, 73, 71, 22, 6, 'teal', 4) +
    rim(151, 65, 36) +
    box(k, 322, 164, 132, 27, 6, 'sky', 3) +
    rim(322, 154, 65) +
    k.line('M261 174l123-9', '#e4ffff', 6) +
    k.at(
      353,
      103 - 9 * k.swing(t),
      box(k, 0, 0, 140, 28, 8, 'gold', 5) +
        k.oval(0, -11, 69, 12, '#ffe899') +
        times(9, (i) => k.line(k.d`M${-57 + i * 14} 2v10`, '#ce8727', 3)),
      { angle: 12 + 4 * k.swing(t) }
    ) +
    glint(k, t, 102, 187, 23) +
    glint(k, t, 379, 244, 18)
  );
}

function corner(k, t, p, u) {
  const angle = ((41 + 27 * u) * Math.PI) / 180;
  const point = (r) => [87 + r * Math.cos(angle), 289 - r * Math.sin(angle)];
  const [x, y] = point(281);
  const [a, b] = point(119);
  return (
    k.path(k.d`M87 289H206A119 119 0 0 0 ${a} ${b}Z`, 'gold') +
    k.line(k.d`M206 289A119 119 0 0 0 ${a} ${b}`, 'coral', 13) +
    k.line(k.d`M${x} ${y}L87 289H411`, 'navy', 14) +
    badge(k, 87, 289, 15, 'coral') +
    k.arrow(348, 130, 221, 209, { bend: -23, grow: u, width: 11, tone: 'teal' })
  );
}

function neuralNet(k, t) {
  const nodes = [
    [-51, -21],
    [-51, 21],
    [0, -32],
    [0, 0],
    [0, 32],
    [50, -22],
    [50, 22],
  ];
  return (
    k.line(
      'M-51-21L0-32L50-22L0 0L50 22L0 32L-51 21L0 0ZM-51-21L0 32L50-22M-51 21L0-32L50 22',
      'navy',
      4
    ) +
    nodes
      .map(([x, y], i) =>
        badge(k, x, y, 10 + 2 * k.swing(t, 2, i / 6), i === 3 ? 'coral' : i < 2 ? 'teal' : 'blue')
      )
      .join('')
  );
}

export const science = {
  naukowiec: scene(
    'mint',
    (k, t, p) =>
      p('scientist', 159, 148, 1.53, 4) +
      desk(k, 'teal', 393) +
      p('flask', 104, 205, 0.52) +
      p('microscope', 318, 168, 1.04)
  ),
  zbadać: scene('sky', checkup),
  odkryć: scene(
    'night',
    (k, t, p, u) =>
      k.moon(82, 73, 34) +
      k.at(
        275,
        174,
        k.oval(0, 0, 126, 126, 'glow', u) +
          k.at(
            0,
            0,
            k.oval(0, 0, 69, 69, 'coral') +
              k.line('M-58-34Q-3-9 68-14M-67 4Q-4 36 58 31', '#fdc185', 9) +
              k.line('M-64-14C-186 14-99 54 46 12Q158-21 74-31', 'gold', 8),
            { angle: 15 * k.swing(t) }
          ),
        { scale: u }
      ) +
      p('magnifier', 193 + 37 * u, 171, 1.55, 77) +
      glint(k, t, 357, 81, 18)
  ),
  wynalazek: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(231, 313, 173) +
      p('gear', 166, 218, 1.13, 0, 'blue') +
      p('lamp', 284, 151, 1.25) +
      p('gear', 343, 238 - 17 * u, 0.83, 0, 'orange')
  ),
  wynik: scene(
    'mint',
    (k, t, p, u) =>
      box(k, 237, 166, 337, 213, 24, 'navy', 9) +
      box(k, 153, 161, 129, 169, 12, 'teal') +
      box(k, 322, 161, 129, 169, 12, 'coral') +
      k.write(u > 0.63 ? '3' : '2', 150, 155, 94, 'paper') +
      k.write('1', 321, 155, 94, 'paper') +
      k.write(':', 237, 158, 53, 'paper') +
      p('trophy', 235, 264, 0.85)
  ),
  wzór: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(241, 315, 154) +
      p('chalkboard', 239, 179, 1.93) +
      box(k, 238, 163, 280, 193, 8, 'pine') +
      k.write('S', 149, 111, 39, 'paper') +
      k.line('M181 106h30M181 119h30', 'paper', 5) +
      k.write('A', 246, 113, 36, 'paper') +
      k.oval(277, 113, 4, 4, 'paper') +
      k.write('B', 309, 113, 36, 'paper') +
      k.line('M120 211V158H206V211H120', 'gold', 6) +
      k.write('A', 161, 235, 22, 'paper') +
      k.write('B', 232, 186, 25, 'paper') +
      k.at(304, 193, p('ruler', 0, 0, 0.64, -40 + 20 * u))
  ),
  siła: scene('sky', strength),
  ciepło: scene(
    'peach',
    (k, t, p, u) =>
      k.oval(233, 167, 195, 181, 'glow', u) +
      k.shadow(231, 298, 144) +
      box(k, 231, 225, 249, 121, 27, 'steel', 5) +
      times(6, (i) => box(k, 132 + i * 40, 225, 32, 144, 14, 'paper', 5)) +
      times(3, (i) =>
        k.at(
          161 + i * 68,
          87 + 16 * k.swing(t, 2, i / 3),
          k.line('M0 47C-22 8 26-5 0-48', 'coral', 12, 0.8)
        )
      )
  ),
  powierzchnia: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(240, 294, 154) +
      k.path('M60 155C76 337 407 337 418 155Z', 'paper') +
      k.oval(239, 155, 179, 59, '#fffae7') +
      k.oval(239, 156, 164, 45, 'orange') +
      k.at(
        225 + 28 * k.swing(t),
        145,
        k.line('M-59 8Q0 41 59 8M-51-8Q2-31 50-8', '#ffeab7', 4, 0.68) +
          k.oval(0, 0, 33, 16, '#db561a') +
          k.oval(0, -5, 30, 14, '#ff994a') +
          k.oval(0, -6, 16, 8, '#ee641a')
      ) +
      times(4, (i) => k.oval(117 + 69 * i, 167 + 9 * k.swing(t, 2, i / 3), 11, 4, 'leaf')) +
      k.arrow(337, 50, 277, 132, { tone: 'blue', grow: u, width: 11 })
  ),
  kształt: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 279, 206) +
      k.at(113, 169, k.path('M0-69L73 56H-73Z', 'coral'), { angle: 10 * k.swing(t) }) +
      box(k, 241, 165, 113, 113, 15, 'teal', 7) +
      badge(k, 371, 170 - 16 * u, 57, 'gold')
  ),
  koło: scene(
    'sky',
    (k, t, p) => {
      const a = 2 * Math.PI * k.ramp(t, 0.08, 0.79);
      const path = Array.from(
        { length: 64 },
        (_, i) =>
          k.d`${i ? 'L' : 'M'}${217 + 117 * Math.cos((a * i) / 63)} ${177 + 117 * Math.sin((a * i) / 63)}`
      ).join('');
      const tilt = 0.67 + Math.max(0, -Math.sin(a) - 0.25) * 1.15;
      return (
        k.oval(217, 177, 117, 117, 'paper') +
        k.line(path, 'blue', 12, k.hold(t, 0.08, 0.13, 0.84, 1)) +
        p(
          'pencil',
          217 + 117 * Math.cos(a) + 55 * Math.sin(tilt),
          177 + 117 * Math.sin(a) - 55 * Math.cos(tilt),
          0.68,
          (tilt * 180) / Math.PI
        )
      );
    },
    0.764
  ),
  kąt: scene('butter', corner),
  gwiazda: scene(
    'night',
    (k, t, p, u) =>
      k.oval(240, 172, 174, 162, 'glow', 0.46 + 0.46 * u) +
      k.at(240, 168, k.star(0, 0, 134), { angle: 8 * k.swing(t) }) +
      glint(k, t, 147, 129, 20) +
      k.sparkle(408, 237, 18 - 6 * k.swing(t)) +
      k.sparkle(96, 249, 12 + 5 * k.swing(t, 2))
  ),
  powietrze: scene(
    'sky',
    (k, t, p, u) =>
      k.cloud(360, 93, 138) +
      k.sun(90, 79, 31, t) +
      k.line(
        'M37 163H252C307 163 293 100 252 123M93 204H341C409 204 392 136 355 160M64 242H250Q301 243 271 276',
        'blue',
        11
      ) +
      k.at(
        80 + 272 * u,
        185 + 48 * k.swing(t),
        k.path('M-42-3Q0-47 48 1Q-7 41-42-3Z', 'leaf') + rule(k, -37, 0, 54, '#b7ea7d', 5),
        { angle: 180 * k.swing(t) }
      )
  ),
  złoto: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(246, 281, 163) +
      k.at(228, 202, ingot(k, -53, 8) + ingot(k, 55, 8) + ingot(k, 1, -29 - 13 * (1 - u)), {
        scale: 1.55,
      }) +
      p('coin', 361, 228, 0.82, 5, 'star') +
      glint(k, t, 171, 131, 19)
  ),
  drewno: scene(
    'mint',
    (k, t) => k.shadow(230, 287, 194) + k.at(242, 182, log(k, t), { scale: 1.93 })
  ),
  szkło: scene('lilac', glassware),
  zmierzyć: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(234, 307, 180) +
      p('parcel', 233, 156, 1.79) +
      p('ruler', 229, 260, 1.88) +
      k.line('M102 220V309M355 220V309', 'navy', 5) +
      k.arrow(111, 305, 354, 305, { width: 8, tone: 'red', grow: u }) +
      k.write('0', 124, 276, 19, 'wine') +
      k.write('20', 325, 276, 19, 'wine')
  ),
  obliczyć: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(241, 306, 169) +
      p('calculator', 176, 164, 1.66, -5, '42') +
      k.hand(326 - 110 * u, 237, 113, { angle: -59, whose: 'profesor' }) +
      k.at(357, 110, k.speech(0, 0, 154, 93, k.write('6X7', 0, 0, 35, 'navy'), { to: [-56, 77] }))
  ),
  liczba: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(244, 302, 175) +
      times(4, (i) => p('apple', 92 + i * 96, 247 - 7 * k.swing(t, 2, i / 4), 0.58)) +
      badge(k, 237, 112, 77, 'teal', k.write('4', 0, 0, 93, 'paper')) +
      glint(k, t, 174, 72, 17 * u)
  ),
  połowa: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(226, 299, 170) +
      k.at(231 - 52 * u, 186, cutApple(k, t, -1), { scale: 1.63, angle: -9 * u }) +
      k.at(232 + 52 * u, 186, cutApple(k, t, 1), { scale: 1.63, angle: 9 * u }) +
      k.line('M232 45v28m0 26v28m0 26v28m0 26v28m0 26v28', 'teal', 5, u)
  ),
  'sztuczna inteligencja': scene(
    'sky',
    (k, t, p) =>
      k.shadow(174, 309, 138) +
      p('robot', 170, 192, 1.64, -5) +
      k.thought(356, 91, 188, 144, neuralNet(k, t), { to: [266, 154] })
  ),
};
