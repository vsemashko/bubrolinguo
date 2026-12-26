import { badge, box, glint, heart, times } from './paint.mjs';
import { desk } from './work.mjs';

export function suspect(k, t, p, u) {
  const step = k.swing(t, 4, 0.07);
  return (
    k.moon(62, 59, 28) +
    k.shadow(232, 311, 190) +
    box(k, 111, 200, 138, 169, 13, 'steel', 5) +
    box(k, 109, 199, 112, 142, 8, 'navy') +
    k.path('M48 124L9 137V267L48 280Z', 'blue') +
    k.line('M23 186v30', 'steel', 8) +
    k.at(
      241 + 43 * u,
      176 - 7 * step,
      p('fox', 0, 0, 1.32, -5, {
        action: 'worry',
        step,
        paws: [
          [-41, 42],
          [58, 39],
        ],
        hold: p('cashbag', 82, 35, 0.76, -4),
      }) +
        k.at(
          -6,
          -68,
          k.path('M-71 0Q-43-103 18-68Q55-57 71 0Z', 'navy') +
            box(k, 0, 0, 158, 29, 12, 'navy', 4) +
            times(10, (i) => k.line(k.d`M${-62 + 14 * i}-6v12`, '#858ab7', 4)),
          { angle: -11 }
        )
    ) +
    k.motion(166, 228, 54, { opacity: 0.46 + 0.5 * u })
  );
}

export function refrigerator(k, t, p, u) {
  const keyX = 350 - 140 * u;
  const keyY = 165 + 30 * u;
  return (
    k.shadow(191, 318, 172) +
    box(k, 210, 171, 210, 288, 23, 'blue', 6) +
    box(k, 210, 166, 182, 251, 13, 'paper') +
    box(k, 210, 106, 166, 99, 7, 'sky') +
    box(k, 210, 190, 166, 76, 6, '#a4d5e0') +
    k.path('M108 38L34 53Q22 57 22 75V304L108 314Z', 'sky') +
    k.path('M94 61L39 76V281L94 288Z', 'paper') +
    box(k, 68, 227, 35, 74, 7, 'teal') +
    box(k, 68, 190, 23, 14, 4, 'coral') +
    box(k, 64, 262, 68, 20, 5, 'steel', 4) +
    box(k, 64, 139, 68, 20, 5, 'steel', 4) +
    p('apple', 172, 109, 0.42) +
    box(k, 245, 105, 47, 51, 7, 'paper', 3) +
    box(k, 245, 80, 54, 10, 3, 'teal') +
    box(k, 245, 107, 32, 14, 5, 'gold') +
    box(k, 210, 141, 175, 10, 4, 'paper', 3) +
    box(k, 210, 260, 164, 44, 6, 'sky', 3) +
    k.line('M182 252H241', 'navy', 6) +
    p('key', keyX, keyY, 0.82, 32) +
    box(k, 210, 227, 174, 11, 5, 'paper', 3) +
    k.hand(keyX + 54 + 91 * k.hold(t, 0.45, 0.68, 0.78, 0.96), keyY + 14, 92, {
      angle: -78,
      pose: 'grab',
      whose: 'profesor',
    })
  );
}

export function outsideStairs(k, t, p, u) {
  return (
    k.shadow(240, 304, 201) +
    box(k, 158, 198, 181, 198, 8, 'cream', 6) +
    k.path('M42 126L159 34L277 126Z', 'coral') +
    k.line('M46 118L158 30L274 118', 'paper', 11) +
    box(k, 113, 193, 51, 82, 6, 'sky', 3) +
    k.line('M89 188H137M113 153V232', 'paper', 6) +
    box(k, 203, 186, 63, 103, 7, 'teal', 4) +
    k.oval(219, 192, 6, 6, 'gold') +
    k.path('M163 231H226V248H267V265H308V282H378V300H163Z', 'steel') +
    times(4, (i) =>
      k.at(
        225 + i * 41,
        231 + i * 17,
        k.line('M-51-3H0', 'paper', 9) + k.line('M-48 5H0', 'navy', 6)
      )
    ) +
    k.line('M232 244V174L370 232V301', 'wood', 10) +
    k.line('M302 210v55', 'wood', 7) +
    k.line('M347 285H375', 'navy', 6) +
    k.arrow(403, 94, 334, 174, { width: 11, tone: 'coral', grow: u, bend: -21 }) +
    times(7, (i) => k.oval(39 + i * 65, 58 + 14 * k.swing(t, 1, i / 7), 4, 5, '#fffefa'))
  );
}

export function parade(k, t, p, u) {
  const stride = k.swing(t, 3, 0.18);
  const drummer = (name, x, phase, tone) => {
    const foot = phase * stride;
    const drum = k.at(
      0,
      48,
      box(k, 0, 2, 91, 47, 9, tone, 3) +
        k.line('M-42-11L-26 20L-9-11L9 20L26-11L42 20', 'gold', 4) +
        k.oval(0, -16, 48, 9, 'paper') +
        k.line(k.d`M-53 -14L-17 ${-25 + 11 * foot}M53 -14L17 ${-25 - 11 * foot}`, 'wood', 6) +
        k.oval(-17, -25 + 11 * foot, 5, 5, 'gold') +
        k.oval(17, -25 - 11 * foot, 5, 5, 'gold')
    );
    return k.at(
      x + 24 * u,
      188 + 5 * foot,
      p(name, 0, 0, 1.04, 0, {
        action: 'talk',
        paws: [
          [-52, 36],
          [52, 36],
        ],
        hold: drum,
        step: foot,
      }) +
        k.at(
          0,
          -63,
          box(k, 0, -13, 82, 42, 7, tone, 4) +
            box(k, 0, 5, 97, 11, 5, 'navy', 3) +
            badge(k, 0, -14, 10, 'gold') +
            k.line('M25-35l7-21', 'coral', 10),
          { angle: 3 * foot }
        )
    );
  };
  return (
    k.shadow(236, 301, 220) +
    drummer('bear', 72, 1, 'red') +
    drummer('fox', 217, -1, 'blue') +
    drummer('panda', 363, 1, 'red') +
    k.note(154, 58, 22, 'blue', true) +
    k.note(315, 74 - 11 * u, 21, 'plum')
  );
}

export function committee(k, t, p, u) {
  const balloons = ['coral', 'teal', 'gold']
    .map((tone, i) =>
      k.at(
        141 + 98 * i,
        67 + 6 * k.swing(t, 2, i / 3),
        k.line('M0 17l-2 22', 'navy', 3) +
          k.oval(0, 0, 21, 26, tone) +
          k.line('M-12-9L-8-15', '#fff8e4', 5)
      )
    )
    .join('');
  return (
    balloons +
    p('bear', 109, 179, 1.03, 4, 'talk') +
    p('clerk', 235, 164, 1.15, -3) +
    p('mouse', 372, 181, 1.06, -4, 'wave') +
    desk(k, 'wood', 417) +
    box(k, 233, 247, 101, 63, 7, 'paper', 4) +
    k.check(233, 245, 24, 'teal', u) +
    k.line('M135 245H175M313 245H354', 'gold', 11)
  );
}

export function mystery(k, t, p, u) {
  const bottle =
    'M160 111H317V136Q352 153 353 186V271Q353 307 318 307H162Q126 307 126 271V185Q126 153 160 136Z';
  return (
    k.shadow(241, 316, 159) +
    k.oval(241, 189, 193, 169, 'glow', 0.38 + 0.35 * u) +
    k.path(bottle, 'plum') +
    k.line(bottle, '#d7c6f7', 7) +
    k.path('M138 198Q186 219 236 192T341 198V267Q341 295 314 295H166Q138 295 138 267Z', 'teal') +
    k.line('M151 182Q157 163 174 159M149 212V255', '#edeaff', 10, 0.84) +
    k.at(
      241,
      101 - u * 22,
      box(k, 0, 0, 191, 41, 9, 'gold', 5) +
        times(10, (i) => k.line(k.d`M${-80 + i * 18} -7v17`, '#dc9f37', 5)),
      { angle: 9 * u }
    ) +
    k.write('?', 242, 222, 101, 'cream') +
    times(6, (i) =>
      k.oval(
        190 + 24 * i,
        125 + 18 * k.swing(t, 2, i / 6),
        4 + 2 * (i % 3),
        5 + 2 * (i % 3),
        '#aeffe1',
        u
      )
    ) +
    glint(k, t, 336, 179, 21)
  );
}

export function service(k, t, p, u) {
  const spanner =
    k.solid(
      'M-19-34Q-56-58-27-99L-18-68L9-65L24-82L16-106Q57-94 45-51Q37-34 17-28V68Q17 94-5 94Q-25 94-19 64Z',
      'steel',
      5
    ) +
    k.line('M-9-24V54', '#faffff', 6) +
    k.oval(-2, 74, 9, 9, 'navy');
  return (
    k.shadow(237, 299, 191) +
    p('laptop', 194, 164, 1.81) +
    box(k, 194, 139, 223, 135, 13, 'navy') +
    p('gear', 173, 139, 0.81, 0, 'teal') +
    k.at(
      327,
      184,
      k.line(
        'M-19-34Q-56-58-27-99L-18-68L9-65L24-82L16-106Q57-94 45-51Q37-34 17-28V68Q17 94-5 94Q-25 94-19 64Z',
        'navy',
        7
      ) + spanner,
      { angle: 23 + 17 * u }
    ) +
    glint(k, t, 352, 131)
  );
}

export function carrying(k, t, p, u) {
  const step = k.swing(t, 3, 0.12);
  const melon =
    k.oval(0, 47, 63, 31, 'pine') +
    k.oval(0, 44, 63, 31, 'leaf') +
    [-2, -1, 0, 1, 2]
      .map((n) =>
        k.line(
          k.d`M${11 * n} ${17 + 2 * n * n}Q${37 * n} 42 ${12 * n} ${70 - 2 * n * n}`,
          'pine',
          4
        )
      )
      .join('') +
    k.line('M-41 31q9-9 24-10', '#d6f89d', 5) +
    k.line('M61 42q12-8 9-17', 'pine', 5);
  return (
    k.shadow(158 + 128 * u, 321, 133) +
    p('bear', 158 + 128 * u, 165 + 5 * step, 1.48, 4, {
      action: 'worry',
      step,
      paws: [
        [-53, 53],
        [51, 55],
      ],
      hold: melon,
    }) +
    p('droplet', 240 + 128 * u, 136 + 4 * step, 0.22, 14) +
    k.motion(57 + 105 * u, 216, 39, { tone: 'teal', opacity: u })
  );
}

export function chairman(k, t, p, u) {
  const nod = 7 + 5 * k.swing(t, 2);
  return (
    box(k, 229, 169, 172, 221, 43, 'wine', 7) +
    p('clerk', 97, 176, 0.85, 0, 'left') +
    p('mouse', 372, 175, 0.88, 0, 'worry') +
    p('chief', 232, 157, 1.27, nod, 'glad') +
    desk(k, 'wood', 406) +
    k.line('M175 218H306M188 229H323', 'cream', 7) +
    p('gavel', 326, 231, 0.61, -39) +
    k.zzz(302, 103, t, { tone: 'navy', size: 21 }) +
    badge(k, 226, 274, 31, 'navy', heart(k, 0, 0, 15 + 2 * u, 'gold'))
  );
}

export function atelier(k, t, p, u) {
  const easel =
    k.line('M-71 98L-7-114L76 98M-6 97L-8-109', 'wood', 12) +
    box(k, 0, -18, 156, 163, 6, 'paper', 5) +
    k.oval(-30, -57, 19, 19, 'gold') +
    k.path('M-68 46L-20-26L20 13L49-8L66 46Z', 'teal') +
    k.line('M-85 67H87', 'wood', 13) +
    k.at(
      43 + 7 * u,
      21 - 14 * u,
      k.line('M4 23L42 73', 'orange', 10) +
        k.line('M-9 8L10 30', 'navy', 14) +
        k.path('M-24-11Q-14 3-5 0Q7 6-4 19Q-20 24-24-11Z', 'plum'),
      { angle: -14 }
    );
  return (
    k.shadow(238, 302, 201) +
    p('bank', 155, 183, 1.34) +
    p('cap', 131, 90 - 10 * u, 0.79, -10) +
    k.at(332, 198, easel, { angle: -2 })
  );
}

export function missingPoster(k, t, p, u) {
  const parrot = k.at(
    0,
    0,
    k.path('M-24 5L-63 56L-17 42Z', 'teal') +
      k.oval(-3, 4, 36, 45, 'leaf') +
      k.oval(15, -26, 31, 30, 'leaf') +
      k.oval(25, -29, 14, 15, 'cream') +
      k.oval(28, -29, 7, 9, 'navy') +
      k.path('M42-28Q77-25 56 1L41-10Z', 'gold') +
      k.at(-19, 0, k.path('M-18-6Q28-6 18 26L-25 33Z', 'teal'), { angle: -18 * u }) +
      k.line('M-3 44v8M17 37v11', 'wood', 6)
  );
  return (
    k.shadow(236, 307, 180) +
    box(k, 152, 181, 32, 307, 3, 'wood') +
    k.at(
      162,
      164,
      box(k, 0, 0, 215, 243, 7, 'paper', 5) +
        box(k, 0, -22, 172, 160, 6, 'sky') +
        k.at(0, -24, parrot) +
        k.write('?', 1, 88, 44, 'red') +
        k.oval(0, -108, 10, 10, 'coral'),
      { angle: -5 }
    ) +
    k.at(
      366,
      97,
      k.path('M-25 20Q-26-27 21-35Q35 10-25 20Z', 'leaf') + k.line('M-33 33L8-10', '#397b5e', 5),
      { angle: 11 * k.swing(t) }
    ) +
    k.at(359, 205, k.oval(-10, -10, 57, 57, '#fff9e2', 0.93) + p('magnifier', 0, 0, 1.13), {
      angle: 8,
    }) +
    k.write('?', 347, 189, 49, 'navy')
  );
}

export function catCarton(k, t, p, cat) {
  return (
    k.shadow(235, 304, 170) +
    k.path('M106 204L168 146L366 171L306 237Z', 'wood') +
    k.path('M168 146L164 91L369 117L366 171Z', '#ffcb85') +
    k.path('M106 204L168 146L366 171L369 242L124 269Z', '#874124') +
    k.at(235, 156 + 4 * k.swing(t), cat, { scale: 1.04 }) +
    k.path('M106 204L297 227L366 171V266L302 308L106 283Z', 'wood') +
    k.path('M106 204L297 227L302 308L106 283Z', '#e7a358') +
    k.path('M106 204L297 227L280 250L87 225Z', 'gold') +
    k.path('M297 227L366 171L393 195L318 246Z', '#ffce84') +
    k.path('M171 238L207 242L208 294L173 290Z', 'cream') +
    k.zzz(323, 103, t, { size: 20, tone: 'navy' })
  );
}

export function lineUp(k, t, p, u) {
  const duckling = (i) => {
    const y = 7 * k.swing(t, 3, i / 5);
    return k.at(
      64 + i * 116,
      206,
      k.line(k.d`M-11 20v${28 + y}h11M11 20v${28 - y}h11`, 'orange', 7) +
        k.path(
          'M-23-18L-54-26Q-49 14-29 26C-4 44 31 35 38 16C44-5 18-21-23-18Z',
          i === 3 ? 'orange' : 'gold'
        ) +
        k.at(
          -13,
          6,
          k.oval(-2, 1, 25, 15, i === 3 ? '#e6842e' : '#ffb139') +
            k.line('M-15-1Q-6-9 10-4', '#fff0ad', 5),
          { angle: y * 2 }
        ) +
        k.oval(10, -25, 33, 32, i === 3 ? 'orange' : 'gold') +
        k.path('M34-26L57-24Q62-11 37-11Q29-15 34-26Z', 'coral') +
        k.oval(19, -30, 8, 9, 'navy') +
        k.oval(17, -33, 3, 3, '#fffefa') +
        k.oval(31, -13, 7, 4, '#f59666'),
      { scale: 0.91, sy: 1 + (0.018 * y) / 7 }
    );
  };
  return (
    k.shadow(240, 253, 222) +
    k.line('M60 99H420M60 90v20M420 90v20', 'teal', 7, 0.56 + 0.42 * u) +
    times(4, duckling)
  );
}

export function shoppingList(k, t, p, u) {
  const progress = k.hold(t, 0.1, 0.64, 0.78, 0.96);
  const x = 171 + 99 * progress;
  return (
    k.shadow(230, 315, 198) +
    box(k, 184, 179, 257, 260, 14, 'wood', 6) +
    box(k, 184, 180, 232, 231, 6, 'paper') +
    box(k, 184, 60, 117, 43, 9, 'navy', 4) +
    k.line('M155 60H212', 'steel', 8) +
    p('apple', 117, 121, 0.32) +
    p('hot', 117, 181, 0.35) +
    box(k, 117, 246, 28, 34, 4, 'sky', 3) +
    box(k, 117, 224, 17, 14, 2, 'navy') +
    k.line('M171 122H254M171 181H238', 'navy', 8) +
    k.line(k.d`M171 240H${x}`, 'blue', 8) +
    p('pencil', x + 62, 170, 1.14, 41) +
    k.hand(x + 47, 183, 94, { angle: -62, pose: 'grab', whose: 'rudek' }) +
    glint(k, t, 122, 216, 9 * u)
  );
}

export function innerBag(k, t, p, u) {
  return (
    k.shadow(239, 302, 192) +
    k.line('M115 216Q145 21 240 44Q347 25 369 212', 'wine', 21) +
    k.path('M96 143H384L404 262Q394 308 233 308Q83 308 75 262Z', 'coral') +
    k.oval(240, 146, 153, 79, 'pink') +
    k.oval(240, 145, 140, 68, 'wine') +
    p('key', 186, 150 - 17 * u, 0.81, 4) +
    p('card', 282, 155 - 24 * u, 0.68, 12) +
    k.path(
      'M88 151Q111 215 240 206Q362 207 391 149L401 260Q361 296 230 291Q115 290 80 255Z',
      'coral'
    ) +
    k.line('M99 181Q136 227 239 223Q351 225 388 178', '#ffb29c', 7) +
    box(k, 240, 229, 48, 38, 7, 'gold', 4) +
    k.oval(240, 230, 10, 10, 'wine') +
    k.arrow(440, 64, 356, 124, { tone: 'teal', bend: 26, width: 11, grow: u })
  );
}

export function magnet(k, t, p, u) {
  const bolt = (x, y, angle) =>
    k.at(
      x,
      y,
      k.line('M0-29V30', '#597284', 20) +
        k.line('M-3-31V30', 'steel', 14) +
        box(k, 0, 26, 46, 19, 5, 'navy', 4) +
        box(k, 0, 23, 39, 14, 4, 'steel') +
        times(4, (i) => k.line(k.d`M-9 ${-23 + 10 * i}l17-4`, '#6f849b', 4)),
      { angle }
    );
  return (
    k.shadow(234, 307, 182) +
    k.at(
      226,
      133,
      k.line('M-66 44V-15C-66-102 66-102 66-15V44', 'wine', 58) +
        k.line('M-66 39V-16C-66-100 66-100 66-16V39', 'red', 53) +
        k.line('M-81 14V-19Q-81-55-41-74', '#ffb5a8', 7) +
        [-1, 1]
          .map(
            (s) =>
              box(k, 66 * s, 47, 58, 47, 6, 'navy', 5) +
              box(k, 66 * s, 43, 53, 42, 4, 'steel') +
              k.line(k.d`M${s * 66 - 16} 34h25`, '#ffffff', 5)
          )
          .join('')
    ) +
    bolt(121 + 40 * u, 278 - 50 * u, 19 - 14 * u) +
    bolt(351 - 54 * u, 274 - 48 * u, -28 + 21 * u) +
    k.at(
      231,
      282,
      k.line(k.pill(0, 0, 49, 92, 23), 'navy', 7) + k.line(k.pill(-4, -2, 48, 91, 23), 'steel', 6),
      { angle: 69, scale: 0.72 }
    ) +
    k.line('M85 163l24 7M103 134l16 16M357 159l22-9M351 134l15-19', 'orange', 8, u) +
    glint(k, t, 294, 179, 15)
  );
}

export function braveKnight(k, t, p, u) {
  const snout = 12 * k.swing(t);
  return (
    k.shadow(238, 308, 216) +
    k.at(
      361 + snout,
      161,
      k.path('M-39-69L-67-111L-17-92L0-133L32-95L75-113L63-59Z', 'gold') +
        k.path(
          'M95 143H3Q33 74-24 47Q-110 48-110-4Q-118-40-66-43Q-29-134 56-82Q100-49 87 24Z',
          'pine'
        ) +
        k.path('M-85-26Q-102 29-20 27Q23 50 31 141H-3Q21 61-28 48Q-119 53-108-8Z', 'leaf') +
        k.oval(-15, -47, 24, 28, 'cream') +
        k.oval(-24, -49, 12, 16, 'navy') +
        k.oval(-26, -55, 5, 5, 'paper') +
        k.line('M-43-69L8-83', 'pine', 15) +
        k.oval(-82, -20, 8, 6, 'navy') +
        k.line('M-102 12Q-77 24-49 5', 'navy', 7) +
        k.path('M-94 18L-86 39L-74 20M-70 16L-61 34L-52 11Z', 'paper') +
        k.line('M72-61q16 25 8 45', '#8fc26a', 8)
    ) +
    p('mouse', 114 + 12 * u, 199, 1.29, -4, {
      paws: [
        [-41, 46],
        [57, 46],
      ],
      hold: p('shield', 74, 29, 0.7, -6),
    }) +
    k.path('M51 148Q63 80 130 91Q182 95 196 146Z', 'steel') +
    k.line('M55 148H195', 'navy', 9) +
    k.line('M126 95Q99 54 153 49Q144 87 126 95', 'red', 14) +
    k.burst(251, 218, 49, k.span(t, 0.3, 0.76), { tone: 'gold', count: 5, width: 7 })
  );
}

export function clothesRail(k, t, p, u, shirt) {
  return (
    k.shadow(242, 316, 194) +
    box(k, 223, 174, 276, 268, 11, 'wood', 6) +
    box(k, 246, 165, 196, 226, 5, '#70443c') +
    k.line('M153 82H339', 'steel', 8) +
    [175, 233, 291]
      .map((x, i) =>
        k.at(
          x,
          80,
          k.line('M-7 0Q-7-13 3-11Q15-9 5 1L0 6V26L-38 39H38L0 26', 'steel', 5) +
            (i === 2
              ? p(shirt, 0, 85, 0.69, 0, 'teal')
              : k.at(
                  0,
                  83,
                  k.path(
                    'M-29-43L-11-48Q0-34 11-48L29-43L52-17L36 0L29-7V52H-29V-7L-36 0L-52-17Z',
                    i ? 'cream' : 'plum'
                  ) + k.line('M-25 43h49', '#ffcf7e', 6)
                )),
          { angle: 3 * k.swing(t, 2, i / 6) }
        )
      )
      .join('') +
    box(k, 245, 251, 181, 38, 5, 'wood', 3) +
    box(k, 245, 248, 33, 8, 4, 'gold') +
    box(k, 218, 40, 300, 26, 8, 'wood', 4) +
    box(k, 128, 171, 87, 237, 7, 'wood', 5) +
    k.line('M99 77V267', '#ffce98', 6) +
    badge(k, 148, 174, 10, 'gold') +
    k.at(
      350,
      55,
      k.path('M0 0L82-22V248L0 237Z', 'wood') +
        k.line('M14 9L68-6V233L14 224Z', '#8f542c', 5) +
        badge(k, 53, 113, 9, 'gold'),
      { sx: 0.53 + 0.47 * u }
    ) +
    k.line('M103 305v10M328 305v10', 'wine', 15)
  );
}

export function sleepingPatient(k, t, p, u) {
  const wiggle = k.swing(t, 2);
  return (
    k.shadow(235, 314, 213) +
    box(k, 204, 217, 332, 135, 13, 'wood', 7) +
    box(k, 209, 221, 314, 113, 23, 'paper') +
    box(k, 159, 161, 185, 143, 32, 'cream', 6) +
    p('mouse', 156, 142 + 3 * wiggle, 1.35, 4, 'worry') +
    k.at(
      153,
      81 + 3 * wiggle,
      box(k, 0, 0, 111, 31, 9, 'paper', 4) + k.line('M-34-4H34', 'sky', 5),
      { angle: 6 }
    ) +
    p('droplet', 83, 141 + 5 * u, 0.21, 13) +
    box(k, 201, 245, 306, 96, 19, 'sky', 6) +
    box(k, 201, 204, 307, 31, 12, 'teal', 3) +
    k.line('M83 250H241M85 269H176', '#f6fbff', 6, 0.68) +
    p('medicine', 373, 233, 1.07, 8) +
    k.thought(341, 91, 157, 122, p('suitcase', 0, 0, 0.58, 9), { to: [250, 155] })
  );
}

export function nightWatch(k, t, p, u) {
  const brass =
    box(k, 30, 17, 40, 14, 5, 'gold', 2) +
    badge(k, 53, 22, 18, 'gold', k.oval(0, 0, 8, 8, 'navy')) +
    box(k, 34, 11, 8, 6, 2, 'navy');
  return (
    k.moon(383, 58, 27) +
    k.shadow(236, 303, 206) +
    p('house', 353, 208, 1.18) +
    p('fox', 135, 175, 1.51, -4, {
      action: 'talk',
      paws: [
        [-53, 48],
        [58, 30],
      ],
      hold: brass,
    }) +
    k.line('M238 156l19-24M250 183l33-6M250 209l20 7', 'gold', 8, u) +
    k.line('M314 164h10M333 164h10', '#fffad4', 5, u)
  );
}

export function suspectDog(k, t, p, u, pet, plate) {
  return (
    k.table(237, 302, 367, 201) +
    p(plate, 194, 71, 0.56) +
    k.at(237, 211, pet(k, t, 'dog', 'sleep'), { scale: 0.98 }) +
    k.at(
      271,
      237,
      k.line('M-45-24Q-19 6-1-8Q18-13 43-2', 'wine', 27) +
        k.line('M-45-28Q-19 2-1-12Q18-17 43-6', 'coral', 21) +
        k.path('M53-7L65-21V7Z', 'wine') +
        k.line('M-19-19L-12-5M8-22L13-6', '#ffd899', 5),
      { angle: 7 * k.swing(t, 2) }
    ) +
    times(6, (i) => k.oval(113 + 15 * i, 245 + 14 * k.swing(i * 0.7), 5, 4, 'wood')) +
    k.arrow(376, 135, 311, 185, { tone: 'red', width: 10, grow: u })
  );
}

export function costumeBall(k, t, p, u, person) {
  const mask = (x, y, tone, angle) =>
    k.at(
      x,
      y,
      k.path(
        'M-60-20Q-21-19 0-5Q31-18 60-20Q54 31 16 15L0 5L-16 15Q-55 27-60-20ZM-39-5Q-25 10-10-4Q-25-20-39-5ZM10-4Q24 10 39-5Q25-20 10-4Z',
        tone
      ) + badge(k, 0, -8, 8, 'gold'),
      { angle }
    );
  return (
    k.shadow(237, 309, 212) +
    k.at(135, 184, person(k, t, 'girl', 'cheer'), { scale: 1.13, angle: 5 * k.swing(t, 2) }) +
    k.at(333, 190, person(k, t, 'boy', 'laugh'), { scale: 1.13, angle: -5 * k.swing(t, 2) }) +
    mask(133, 144, 'plum', 5 * k.swing(t, 2)) +
    mask(334, 150, 'teal', -5 * k.swing(t, 2)) +
    k.note(415, 73, 25, 'gold', true) +
    k.note(67, 89 - 23 * u, 22, 'pink') +
    times(15, (i) =>
      k.oval(
        24 + 30 * i,
        36 + 53 * ((t + i / 7) % 1),
        5,
        5,
        i % 2 ? 'gold' : 'teal',
        k.beat((t + i / 7) % 1, 0, 1)
      )
    )
  );
}
