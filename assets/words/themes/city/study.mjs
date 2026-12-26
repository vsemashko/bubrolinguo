import { scene, close, detail } from './stage.mjs';
import { box, tick, times, glint } from './paint.mjs';
import { rule, page, opened } from './paper.mjs';
import { desk } from './work.mjs';

// The final mark is revealed only after the student has finished reading.
function result(passed) {
  return scene(
    passed ? 'mint' : 'rose',
    (k, t, p, u) =>
      k.shadow(236, 307, 196) +
      p(
        passed ? 'student' : 'professor',
        134,
        185 - 34 * k.beat(t, 0.32, 0.63),
        1.37,
        passed ? -5 : 5,
        passed ? 'glad' : 'worry'
      ) +
      p('scorecard', 334, 164, 1.58, 7, passed ? '5' : '1') +
      p(passed ? 'check' : 'no', 250, 238, 0.78 * u) +
      (passed
        ? k.burst(152, 121, 94, k.span(t, 0.31, 0.69), { count: 5, from: -0.22, to: 0.22 })
        : '')
  );
}

function lines(k, t) {
  const u = tick(k, t);
  return (
    times(4, (i) =>
      k.at(
        -63,
        -35 + i * 19,
        rule(k, 0, 0, i === 2 ? 28 : 47, '#917574', 4) + rule(k, 74, 0, 49, '#917574', 4)
      )
    ) + rule(k, -64, -8, 1 + 48 * u, 'coral', 4)
  );
}

// Two scripts facing one another, with an arrow to show the direction.
function languages(k, t) {
  return (
    k.write('A', -37, -10, 38, 'teal') +
    k.at(33, -7, k.line('M-3-19l3 5M-17-9H17M10-8Q4 11-16 17M-9-6Q-3 8 16 17', 'red', 4.6)) +
    k.arrow(-44, 28, 44, 28, { grow: tick(k, t), tone: 'blue', width: 5, bend: 17 })
  );
}

function writing(k, t, p, isPen) {
  const x = 89 + 174 * k.ramp(t, 0.12, 0.68);
  const tip = 245 + 6 * k.swing(t, 8);
  // Lift the nib before it glides back to the beginning of the line.
  const back = k.ramp(t, 0.75, 0.98);
  const lift = 22 * k.beat(t, 0.68, 0.99);
  return (
    k.path('M36 193L353 168L466 303L103 342Z', 'paper') +
    k.line('M89 261L384 246M115 302L411 282', '#d6d2c8', 5) +
    k.line(
      k.d`M90 245L${x} ${tip}`,
      isPen ? 'blue' : '#686679',
      5,
      k.hold(t, 0.12, 0.18, 0.77, 0.95)
    ) +
    p(isPen ? 'pen' : 'pencil', k.lerp(x, 89, back) + 86, tip - 106 - lift, 1.68, 39) +
    (isPen ? '' : k.at(398, 267, p('eraser', 0, 0, 0.49), { angle: 12 }))
  );
}

function example(k, t, p, u) {
  return (
    k.shadow(225, 302, 211) +
    p('chalkboard', 316, 176, 1.58) +
    box(k, 316, 158, 228, 151, 3, 'pine') +
    k.at(
      315,
      162,
      k.line(
        'M0-29C-63-68-65 59-4 38Q55 57 51-9Q45-51 0-29ZM1-29Q-3-47-10-52M2-38Q9-59 31-52Q23-32 2-38Z',
        '#fffad9',
        6
      )
    ) +
    p('professor', 114, 183, 1.32, 2, {
      action: 'talk',
      paws: [
        [-54, 49],
        [41, 54],
      ],
      hold: p('apple', 47, 44, 0.51),
    }) +
    k.arrow(201, 211, 249, 167, { width: 8, bend: 17, grow: u, tone: 'gold' })
  );
}

function senses(k, t, p, u) {
  const castle =
    box(k, 0, 21, 80, 48, 3, 'wood') +
    [-36, 36]
      .map((x) =>
        k.at(
          x,
          0,
          box(k, 0, 6, 28, 69, 2, 'cream', 3) +
            k.path('M-20-24L0-51L20-24Z', 'coral') +
            box(k, 0, -6, 9, 16, 3, 'navy')
        )
      )
      .join('') +
    box(k, 0, 30, 22, 32, 9, 'wine') +
    k.line('M-16-5V-21M0-5V-21M16-5V-21', 'wood', 12);
  const zip =
    k.path('M-50-33L-17-49L0 0L17-49L50-33V48H-50Z', 'blue') +
    k.line('M-20-45L0 4L20-45M0 4V48', 'navy', 12) +
    times(6, (i) =>
      k.line(k.d`M${-17 + 3 * i} ${-39 + i * 8}l-6 2M${17 - 3 * i} ${-39 + i * 8}l6 2`, 'gold', 5)
    ) +
    times(5, (i) => k.line(k.d`M-4 ${8 + i * 8}h8`, 'gold', 4)) +
    k.at(0, 14 - 6 * u, box(k, 0, 0, 21, 29, 6, 'gold', 2) + box(k, 0, 4, 9, 8, 2, 'navy'));
  return (
    k.shadow(244, 323, 165) +
    p('opened', 239, 243, 1.45) +
    k.thought(115, 91, 165, 146, k.at(0, 1, castle, { scale: 0.89 }), { to: [178, 167] }) +
    k.thought(357, 90, 166, 146, k.at(0, 0, zip, { scale: 0.89 }), { to: [305, 164] }) +
    k.write('?', 238, 105 - 15 * u, 44, 'navy')
  );
}

function classTest(k, t, p, u) {
  const x = 172 + 42 * u;
  return (
    p('student', 144, 141, 1.37, 0, {
      action: 'worry',
      paws: [
        [-42, 57],
        [50 + 29 * u, 35],
      ],
    }) +
    p('timer', 383, 94, 0.88) +
    desk(k, 'teal', 405) +
    k.path('M119 209L278 196L356 270L175 296Z', 'paper') +
    k.line('M161 221l97-8M194 257l100-11M210 273l106-12', '#b2b6bf', 5) +
    k.line(k.d`M172 238L${x} ${238 - 4 * u}`, 'blue', 5) +
    p('pen', x + 45, 174 - 4 * u, 0.89, 36) +
    k.oval(214 + 39 * u, 188, 17, 17, 'steel')
  );
}

export const study = {
  egzamin: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 302, 171) +
      p('list', 177, 157, 1.69, -7) +
      p('timer', 356, 112, 0.99) +
      p('pencil', 231 + 31 * u, 193, 1.26, 32)
  ),
  zdać: result(true),
  oblać: result(false),
  ocena: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(219, 313, 173) +
      p('scorecard', 194, 170, 1.79, -7) +
      p('pen', 303 + 16 * u, 139, 1.38, 34) +
      k.burst(236, 249, 51, k.span(t, 0.34, 0.69), { count: 5, from: 0.19, to: 0.71 })
  ),
  notatka: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(234, 307, 161) +
      k.at(
        202,
        177,
        box(k, 0, 0, 205, 202, 5, 'gold', 5) +
          times(3, (j) =>
            k.at(
              0,
              -39 + 37 * j,
              k.line(
                'M-74 0Q-50-24-54-4Q-49 14-37-4Q-25-24-21-5Q-13 9 2-6Q5-15 12 0Q17 5 33-9L66-9',
                '#a75b2d',
                5
              )
            )
          ) +
          k.path('M40 100L102 52V100Z', '#cb8025') +
          k.path('M40 100V53H102Z', '#fff1ad'),
        { angle: -9 }
      ) +
      p('pen', 329, 146 + 21 * u, 1.45, 27)
  ),
  wymowa: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(211, 311, 146) +
      p('rabbit', 151, 176, 1.49, 4, 'talk') +
      p('microphone', 326, 213, 1.15, -47) +
      times(3, (i) =>
        k.line(
          k.d`M${227 + 15 * i} ${130 - 10 * i}q${13 + i * 5} ${18 + i * 9} 0 ${36 + 16 * i}`,
          'teal',
          6,
          u
        )
      )
  ),
  słownik: scene(
    'butter',
    (k, t, p) =>
      k.shadow(234, 306, 150) +
      p('book', 223, 164, 1.76, -5, 'teal') +
      k.at(230, 123, box(k, 0, 0, 126, 60, 6, 'cream') + k.write('A-Z', 0, 0, 36, 'navy'), {
        angle: -5,
      }) +
      p('magnifier', 253, 145, 1.2, 4 * k.swing(t))
  ),
  przetłumaczyć: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(233, 308, 194) +
      p('document', 111, 181, 1.17, -8) +
      p('envelope', 364, 193, 1.12, 6) +
      k.at(240, 110, languages(k, t), { scale: 1.55 }) +
      k.arrow(170, 227, 283, 227, { width: 9, bend: -24, grow: u })
  ),
  zapamiętać: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(195, 300, 146) +
      p('professor', 164, 176, 1.53, 0, 'glad') +
      k.thought(351, 109, 167, 136, p('apple', 0, 0, 0.61), { to: [230, 112] }) +
      p('check', 369, 236, 0.79 * u)
  ),
  zapomnieć: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(241, 302, 183) +
      p('professor', 161, 185, 1.42, 0, 'worry') +
      k.thought(317, 98, 173, 136, k.write('?', 1, 0, 63, 'navy'), { to: [211, 109] }) +
      k.at(
        357,
        238,
        k.line('M0-69V50Q-12 77-29 54', 'navy', 7) +
          k.path('M-83-13Q0-115 83-13Q46-37 23-10Q-4-36-30-10Q-56-34-83-13Z', 'coral'),
        { angle: 17 + 5 * u }
      )
  ),
  poprawić: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(217, 306, 164) +
      p('scorecard', 186, 168, 1.68, -7, '3') +
      k.cross(190, 148, 19, 'red', 1 - u) +
      k.check(197, 152, 20, 'leaf', u) +
      p('pen', 299 - 16 * u, 89 + 12 * k.swing(t, 3), 1.21, 40)
  ),
  pomyłka: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(229, 286, 178) +
      p('handle', 134, 178, 1.42, -4) +
      p('rabbit', 343, 178, 1.21, -4, 'worry') +
      p('no', 222, 137, 0.73 * u) +
      k.write('?', 396, 76 - 11 * u, 45, 'wine')
  ),
  przykład: scene('mint', example),
  zajęcia: scene(
    'butter',
    (k, t, p) =>
      p('professor', 235, 128, 1.23, 0, 'talk') +
      desk(k, 'wood', 416) +
      p('opened', 240, 204, 0.83, 0) +
      p('student', 79, 249, 0.95, 6) +
      p('panda', 394, 251, 0.94, -5, 'left')
  ),
  'skupić się': scene(
    'sky',
    (k, t, p, u) =>
      p('mouse', 236, 133, 1.32, -3) +
      desk(k, 'teal', 348) +
      p('opened', 234, 231, 1.34) +
      k.line(k.pill(179, 223, 85, 62, 7), 'coral', 6, u) +
      k.line('M198 136L171 170M244 137L200 170', '#ffffff', 4, u)
  ),
  ćwiczyć: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(151, 306, 124) +
      p('singer', 146, 174, 1.56, 2, {
        action: 'talk',
        paws: [
          [-42, 45],
          [55, 39],
        ],
        hold: p('microphone', 61, 20, 0.47, -35),
      }) +
      times(3, (i) =>
        k.note(
          293 + 58 * i,
          165 - i * 32 - 12 * k.swing(t, 3, i / 3),
          28,
          i === 1 ? 'plum' : 'blue',
          i === 2
        )
      ) +
      k.line('M416 195Q419 238 349 239H283', 'teal', 10, 0.42 + 0.58 * u) +
      k.arrow(319, 239, 271, 239, { tone: 'teal', width: 10, grow: 0.5 + 0.5 * u })
  ),
  podręcznik: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(236, 311, 176) +
      p('book', 180, 172, 1.74, -8, 'blue') +
      p('atom', 193, 175, 0.65) +
      p('ruler', 336, 174, 1.49, -72) +
      p('pencil', 353, 201 + 11 * u, 1.31, 19)
  ),
  wypracowanie: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(230, 312, 147) +
      p('blank', 183, 179, 1.6, -14) +
      k.at(
        229,
        164,
        page(
          k,
          rule(k, -33, -48, 66, 'navy', 7) +
            times(5, (i) => rule(k, -41, -28 + 16 * i, i === 4 ? 54 : 81, '#7c9aca', 4)) +
            rule(k, -41, 54, 1 + 50 * u, '#7c9aca', 4)
        ),
        { scale: 1.87, angle: 2 }
      ) +
      p('pen', 331, 207, 1.41, 26)
  ),
  rozdział: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 293, 174) +
      k.at(240, 181, opened(k, t, lines(k, t)), { scale: 2.24 }) +
      k.at(
        322,
        67,
        k.path('M-20-26H20V62L0 40L-20 62Z', 'coral') + k.write('1', 0, 4, 30, 'paper'),
        { angle: 3 * k.swing(t), scale: 0.91 + 0.09 * u }
      )
  ),
  zdanie: scene('sky', (k, t, p, u) =>
    k.at(
      235,
      168,
      box(k, 0, 0, 395, 205, 16, 'paper', 5) +
        times(3, (i) =>
          times(4, (j) =>
            box(k, -134 + j * 84, -53 + 53 * i, 70, 19, 6, i === 1 ? 'teal' : '#c6ccd6')
          )
        ) +
        k.oval(164, 6, 9, 9, 'coral') +
        rule(k, -167, 23, 1 + 340 * u, 'orange', 6),
      { angle: -5 }
    )
  ),
  znaczenie: scene('peach', senses),
  tłumaczenie: scene(
    'butter',
    (k, t) =>
      k.shadow(241, 305, 172) + k.at(240, 172, opened(k, t, languages(k, t)), { scale: 2.24 })
  ),
  błąd: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(237, 326, 168) +
      p('chalkboard', 241, 179, 1.94) +
      box(k, 241, 163, 280, 192, 6, 'pine') +
      k.write('2+2', 180, 147, 51, 'paper') +
      k.line('M253 139h25M253 154h25', 'paper', 5) +
      k.write('5', 323, 147, 52, 'cream') +
      k.at(322, 147, k.line('M-27 21C-66-52 44-62 37 2Q32 61-28 33L-37 28', '#ff7961', 8), {
        opacity: u,
      }) +
      k.cross(317, 217, 20, '#ff8368', u)
  ),
  biegle: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 309, 155) +
      p('fox', 193, 186, 1.42, -3, 'talk') +
      p('chat', 320, 89, 0.91, -8) +
      p('chat', 352, 182 - 8 * u, 0.71, 7, 'blue') +
      p('chat', 341, 256 - 8 * u, 0.6, -4, 'plum')
  ),
  poziom: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(228, 307, 176) +
      times(
        4,
        (i) =>
          box(
            k,
            107 + i * 87,
            247 - i * 26,
            80,
            89 + i * 54,
            7,
            ['teal', 'blue', 'plum', 'navy'][i],
            4
          ) + k.write(i + 1, 107 + i * 87, 248, 33, 'paper')
      ) +
      p('cap', 282, 72 - 14 * u, 0.69)
  ),
  postęp: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(244, 297, 176) +
      p('chart', 237, 160, 1.84) +
      p('student', 115 + 54 * u, 243 - 30 * u, 0.92, 0, 'glad') +
      glint(k, t, 356, 82, 16)
  ),
  uczelnia: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(233, 312, 196) +
      p('bank', 239, 193, 1.62, 0, 'teal') +
      p('cap', 239, 87 - 16 * u, 1.06, 5)
  ),
  stypendium: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(230, 304, 189) +
      p('graduate', 139, 175, 1.39, -5, 'glad') +
      p('cashbag', 328, 188 - 14 * u, 1.22) +
      p('diploma', 235, 239, 0.93, 7)
  ),
  przedmiot: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(237, 307, 181) +
      p('book', 159, 201, 1.28, -8, 'plum') +
      p('globe', 316, 155, 1.46, 7) +
      p('ruler', 241, 246 - 10 * u, 1.71, 15)
  ),
  wiedza: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(238, 305, 169) +
      p('opened', 240, 236, 1.63) +
      p('lamp', 247, 111 - 9 * u, 1.09) +
      k.sparkle(99, 129, 19 * u) +
      k.sparkle(374, 98, 12 * u)
  ),
  korepetycje: scene(
    'peach',
    (k, t, p, u) =>
      p('professor', 115, 146, 1.42, 5, 'talk') +
      p('student', 365, 148, 1.15, -5, 'left') +
      desk(k, 'wood', 408) +
      p('opened', 244, 221, 1.11) +
      p('pencil', 243 + 26 * u, 182, 0.72, 37)
  ),
  ściąga: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(240, 314, 174) +
      p('list', 182, 174, 1.69, -8) +
      k.at(
        329,
        150 + 26 * u,
        box(k, 0, 0, 89, 126, 4, 'cream', 4) +
          times(9, (i) => rule(k, -34, -48 + i * 12, 60 + 7 * (i % 2), '#557ab8', 4)),
        { angle: 12 }
      ) +
      k.hand(363, 216 + 26 * u, 85, { whose: 'rudek', pose: 'grab', angle: -32 })
  ),
  sprawdzian: scene('sky', classTest),
  policzyć: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 295, 181) +
      p('abacus', 236, 163, 1.75) +
      k.hand(165 + 140 * u, 234, 107, { whose: 'profesor', angle: -28 })
  ),
  opanować: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(237, 312, 181) +
      p('student', 233, 164, 1.57, -3, 'glad') +
      p('opened', 119, 252, 1.06, -6) +
      p('ribbon', 364, 229, 0.96, 8) +
      k.check(365, 71, 35, 'leaf', u)
  ),
  sprawdzić: detail('mint', 'list', 'magnifier', { x: 162, y: 196, size: 1.78, scale: 1.51 }),
  podkreślić: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(238, 298, 180) +
      k.at(225, 179, opened(k, t), { scale: 2.22 }) +
      rule(k, 251, 193, 1 + 107 * u, 'red', 7) +
      p('pen', 301 + 107 * u, 120, 1.08, 35)
  ),
  zeszyt: close('peach', 'notebook', 1.85, 320, -8),
  długopis: scene('sky', (k, t, p) => writing(k, t, p, true), 0.38),
  ołówek: scene('mint', (k, t, p) => writing(k, t, p, false), 0.39),
  gumka: scene(
    'lilac',
    (k, t, p, u) =>
      k.at(
        212,
        202,
        box(k, 0, 0, 329, 197, 6, 'paper', 5) +
          times(5, (i) => rule(k, -139, -67 + 33 * i, 278, '#bed2dc', 3)) +
          rule(k, -129, -7, 268 - 143 * u, '#7b7184', 6),
        { angle: -8 }
      ) +
      p('eraser', 336 - 87 * u, 153, 1.41, 14) +
      times(5, (i) => k.oval(259 + i * 18, 229 + 10 * k.swing(i * 0.4), 6 * u, 3, '#da9a9e'))
  ),
  linijka: scene('peach', (k, t, p, u) =>
    k.at(
      232,
      194,
      box(k, 0, 0, 354, 181, 5, 'paper', 5) +
        rule(k, -139, -36, 1 + 263 * u, 'blue', 5) +
        p('ruler', 0, 12, 2) +
        p('pen', -112 + 263 * u, -78, 0.63, 32),
      { angle: -12 }
    )
  ),
  nożyczki: scene(
    'mint',
    (k, t, p) =>
      k.path('M30 46H224L161 117L254 57H442V107H265L161 164L44 127Z', 'gold') +
      p('scissors', 228, 185, 1.75, -19)
  ),
  świadectwo: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(220, 310, 159) +
      p('scorecard', 208, 162, 1.84, -7, '5') +
      p('rosette', 319, 213, 1.22 + 0.08 * u, 8)
  ),
  dyplom: close('mint', 'diploma', 2.03, 317, -5),
  matura: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(248, 303, 183) +
      p('cap', 151, 103, 1.24, -8) +
      p('scorecard', 320, 169, 1.55, 9) +
      p('calculator', 150, 231, 1.01, -11, '96') +
      k.check(362, 225, 38, 'leaf', u)
  ),
};
