import { scene, say } from './stage.mjs';
import { box, badge, seal, tick, times, profile } from './paint.mjs';
import { screen } from './things.mjs';
import { rule } from './paper.mjs';

/** The top of the desk is at y=232. A cup and folders can stand here in many scenes. */
export function desk(k, tone = 'wood', width = 360, x = 240) {
  return (
    k.shadow(x, 315, width * 0.52) +
    box(k, x, 281, width - 28, 72, 5, tone, 5) +
    box(k, x, 275, width - 52, 47, 5, k.ink(tone)) +
    box(k, x, 275, width - 60, 40, 4, tone) +
    box(k, x, 269, 41, 9, 4, 'gold', 2) +
    box(k, x, 238, width, 21, 6, tone, 5) +
    rule(k, x - width / 2 + 13, 232, width - 36, '#ffdea6', 4)
  );
}

function applicants(k, t, p, count) {
  return times(count, (i) =>
    k.at(86 + i * 153, 156 + 11 * k.swing(t, 1, i / 4), p('resume', 0, 0, 1.08), {
      angle: (i - 1) * 11,
    })
  );
}

function adjacent(k, t, p) {
  return (
    k.shadow(236, 294, 194) +
    p('clerk', 124, 175, 1.27, 5, 'glad') +
    p('rabbit', 345, 174, 1.27, -5, 'wave')
  );
}

function workshop(k, t, p, u) {
  const learner = (x, y, coat, head) =>
    k.at(
      x,
      y,
      box(k, 0, 45, 95, 80, 23, coat, 4) +
        [-1, 1].map((s) => k.oval(35 * s, -16, 17, 17, head)).join('') +
        k.oval(0, 0, 51, 43, head) +
        k.line('M-28-21Q-13-36 12-29', '#fff3d4', 6, 0.44) +
        box(k, 0, 72, 109, 35, 11, 'wood', 4),
      { angle: k.swing(t, 2, x / 515) * 4 }
    );
  return (
    k.shadow(121, 276, 88) +
    p('chalkboard', 311, 142, 1.58) +
    p('professor', 98, 173, 1.21, 0, {
      action: 'talk',
      paws: [
        [-48, 46],
        [62, 21],
      ],
      hold: k.line(k.d`M54 26L${175 + 21 * u} ${-31 - 32 * u}`, 'wood', 6),
    }) +
    learner(235, 269, 'teal', 'wood') +
    learner(369, 269, 'blue', 'steel') +
    k.at(198, 303, k.line('M0 0L-16-54', 'teal', 20) + k.oval(-16, -65, 13, 14, 'wood'), {
      angle: -42 + 31 * u,
    })
  );
}

function coffeeBreak(k, t, p, u) {
  return (
    k.shadow(152, 285, 123) +
    k.oval(154, 270, 120, 23, 'steel') +
    k.oval(154, 266, 120, 22, 'paper') +
    p('hot', 156, 188, 1.27) +
    badge(k, 346, 146, 91, 'blue', k.oval(0, 0, 77, 77, 'paper')) +
    k.path('M346 146V72A74 74 0 0 1 420 146Z', 'gold') +
    times(12, (i) => k.at(346, 146, k.line('M0-67v7', 'navy', 4), { angle: 30 * i })) +
    k.at(346, 146, k.line('M0 0V-56', 'navy', 7), { angle: 90 * u }) +
    k.oval(346, 146, 8, 8, 'navy') +
    badge(k, 346, 253, 41, 'teal', k.line('M-9-14V14M9-14V14', 'paper', 11))
  );
}

export const work = {
  'rozmowa kwalifikacyjna': scene(
    'peach',
    (k, t, p, u) =>
      p('chief', 112, 152, 1.21, 6, 'talk') +
      p('fox', 366, 158, 1.16, -5, 'left') +
      desk(k, 'wood', 396) +
      p('resume', 246, 174, 0.82, 8) +
      k.speech(230, 62, 99, 70, k.write('?', 0, -1, 42, 'navy'), { to: [165, 109] }) +
      k.at(326, 264, p('briefcase', 0, 0, 0.82, 3 + 6 * u))
  ),
  doświadczenie: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(240, 302, 181) +
      p('resume', 167, 161, 1.74, -8) +
      p('briefcase', 311, 221, 1.23, 7) +
      times(3, (i) =>
        seal(k, 263 + i * 63, 90 - 13 * k.beat(t, 0.1 * i, 0.4 + 0.1 * i), 25 * u, 'orange')
      )
  ),
  zatrudnić: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 302, 196) +
      p('document', 334, 153, 1.47, 6) +
      p('check', 357, 227, 0.86 * u) +
      p('rabbit', 127, 173, 1.54, 1, {
        action: 'glad',
        paws: [
          [-51, 38],
          [42, 34],
        ],
        hold: p('briefcase', 41, 55, 0.46, -6),
      })
  ),
  szkolenie: scene('sky', workshop),
  obowiązek: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(254, 307, 160) +
      p('list', 188, 169, 1.67, -4) +
      p('timer', 337, 216, 1.04) +
      k.at(344, 93, badge(k, 0, 0, 39, 'red', k.write('!', 0, 0, 43, 'paper')), { scale: u })
  ),
  nadgodziny: scene(
    'night',
    (k, t, p) =>
      k.moon(56, 53, 30) +
      p('clock', 391, 88, 0.87, 0, 22) +
      p('bear', 209, 142, 1.45, 3, 'worry') +
      desk(k, 'wood', 389) +
      p('hot', 112, 190, 0.65) +
      p('notebook', 329, 180, 0.74, 8) +
      k.zzz(289, 80, t, { size: 16, tone: 'cream' })
  ),
  podwyżka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(211, 300, 176) +
      p('bills', 125, 218, 1.19, -5) +
      p('bills', 352, 214 - 100 * u, 1.14, 7) +
      k.arrow(220, 190, 215, 56, { grow: u, tone: 'leaf', bend: 50, width: 14 }) +
      p('coin', 336, 222, 0.67 * u, 0, 'star')
  ),
  współpracownik: scene(
    'sky',
    (k, t, p) =>
      adjacent(k, t, p) +
      desk(k, 'teal', 419) +
      p('briefcase', 240, 193, 0.72) +
      p('hot', 64, 214, 0.38) +
      p('hot', 406, 210, 0.38)
  ),
  wypłata: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(234, 305, 166) +
      k.at(229, 207 - 96 * u, p('bills', 0, 0, 1.35, -4), { angle: 3 * k.swing(t) }) +
      p('envelope', 237, 222, 1.78, 4, 'sky') +
      p('coin', 358, 252, 0.71)
  ),
  awans: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 317, 195) +
      times(3, (i) =>
        box(k, 130 + i * 111, 278 - 26 * i, 108, 71 + 52 * i, 6, ['teal', 'blue', 'plum'][i], 4)
      ) +
      p('fox', 130 + 222 * u, 178 - 104 * u, 0.78, 0, 'wave') +
      k.arrow(77, 186, 248, 78, { bend: 50, grow: u, width: 11 }) +
      p('rosette', 346, 222, 0.83),
    0.51,
    4800
  ),
  przerwa: scene('peach', coffeeBreak),
  umiejętność: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(224, 306, 153) +
      p('worker', 228, 172, 1.58, -4, 'show') +
      p('gear', 91, 148 - 30 * u, 0.7) +
      p('gear', 371, 128 + 9 * k.swing(t, 2), 0.71, 0, 'orange') +
      k.burst(234, 117, 91, k.span(t, 0.16, 0.61), { count: 5, from: -0.19, to: 0.19 })
  ),
  zespół: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(241, 303, 200) +
      p('mouse', 99, 203, 1.11, 4, 'show') +
      p('fox', 371, 200, 1.13, -6, 'wave') +
      p('panda', 232, 180, 1.45, 0, 'glad') +
      p('trophy', 237, 274 - 24 * u, 0.67)
  ),
  odpowiedzialny: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(224, 308, 194) +
      p('bear', 172, 174, 1.55, 0, {
        paws: [
          [-32, 52],
          [54, 41],
        ],
        hold: p('list', -49, 54, 0.47, -12) + p('shield', 89, 34, 0.72 + 0.05 * u, 7),
      })
  ),
  zwolnić: scene(
    'rose',
    (k, t, p, u) =>
      k.door(378, 309, 247, { open: u }) +
      p('mouse', 119 + 63 * u, 188, 1.32, -3, 'worry') +
      p('briefcase', 162 + 82 * u, 245, 0.87) +
      k.arrow(235, 107, 352, 107, { tone: 'coral', width: 10, grow: u }) +
      p('no', 82, 84, 0.65 * u)
  ),
  kierownik: scene(
    'lilac',
    (k, t, p, u) =>
      p('chief', 230, 153, 1.58, 0, 'wave') +
      desk(k, 'wood', 380) +
      p('hot', 384, 191, 0.61) +
      box(k, 223, 227, 134, 50, 5, 'navy', 4) +
      times(3, (i) => seal(k, 179 + i * 44, 228, 16 * u))
  ),
  pracodawca: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(227, 304, 168) +
      p('tower', 138, 163, 1.66) +
      p('chief', 308, 177, 1.53, -6, 'show') +
      p('document', 207, 234 - 8 * u, 0.84, 12)
  ),
  stanowisko: scene(
    'mint',
    (k, t, p, u) =>
      p('chair', 257, 166, 1.56) +
      desk(k, 'wood', 372) +
      p('monitor', 133, 168, 0.92) +
      p('hot', 356, 191, 0.61) +
      k.at(
        245,
        248,
        box(k, 0, 0, 109, 48, 6, 'navy', 3) + profile(k, -27, 0, 16) + rule(k, 2, 0, 39, 'paper'),
        { angle: 6 * k.swing(t), scale: 0.9 + 0.1 * u }
      )
  ),
  zawód: scene(
    'peach',
    (k, t, p) =>
      k.shadow(232, 311, 174) +
      p('fox', 214, 160, 1.75, 2, {
        paws: [
          [-63, 35],
          [63, 27],
        ],
        hold:
          p('scissors', 83, 4, 0.72, 12) +
          k.at(
            -68,
            23,
            box(k, 0, 0, 15, 71, 4, 'navy') +
              times(10, (i) => rule(k, 6, i * 6 - 28, 16, 'navy', 3)),
            { angle: -19 + 6 * k.swing(t) }
          ),
      })
  ),
  etat: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(239, 302, 178) +
      p('monthly', 171, 137, 1.52, -6) +
      p('briefcase', 314, 195, 1.39, 7, 'teal') +
      p('check', 181, 243, 0.75 * u)
  ),
  życiorys: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(216, 313, 156) +
      p('resume', 208, 172, 1.86, -7) +
      times(3, (i) =>
        seal(
          k,
          166 + 54 * i,
          263 - 6 * i,
          17 * tick(k, t, 0.04 + 0.09 * i, 0.2 + 0.09 * i),
          'orange'
        )
      ) +
      p('pen', 336 + 14 * u, 163, 1.37, 27)
  ),
  rekrutacja: scene(
    'lilac',
    (k, t, p, u) =>
      applicants(k, t, p, 3) +
      p('magnifier', 171 + 92 * u, 152, 1.55, -6) +
      p('check', 232, 264, 0.68 * u)
  ),
  zastępstwo: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(232, 300, 194) +
      p('chalkboard', 239, 144, 1.37) +
      p('singer', 121 - 27 * u, 209, 1.11, -7, 'worry') +
      p('scientist', 369 - 56 * u, 199, 1.27, 0, 'show') +
      k.note(68, 85, 24, 'plum') +
      p('atom', 407, 80, 0.51) +
      k.arrow(249, 272, 168, 257, { tone: 'teal', width: 10, bend: 17, grow: u })
  ),
  zastąpić: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(229, 290, 196) +
      k.at(114, 182, p('shop', 0, 0, 1.16) + p('hot', -37, 22, 0.4), { opacity: 1 - 0.37 * u }) +
      p('espresso', 358, 185, 1.23, 0) +
      k.arrow(167, 71, 307, 71, { tone: 'coral', width: 10, grow: u, bend: 38 })
  ),
  delegacja: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(246, 313, 194) +
      p('tower', 368, 160, 1.49) +
      p('suitcase', 141, 170, 1.66, -3) +
      p('briefcase', 265 + 5 * u, 242, 1.11, 8) +
      k.arrow(184, 71, 285, 73, { tone: 'blue', bend: 38, grow: u, width: 9 })
  ),
  współpraca: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 302, 195) +
      p('clerk', 124, 175, 1.4, 4, {
        action: 'glad',
        paws: [
          [-46, 44],
          [43, 54],
        ],
        hold: p('gear', 55, 50, 0.57, 0, 'blue'),
      }) +
      p('rabbit', 357, 177, 1.35, -4, {
        paws: [
          [-37, 55],
          [55, 21],
        ],
        hold: k.at(-46 - 10 * u, 53, p('gear', 0, 0, 0.51, 23, 'orange'), { sx: -1 }),
      })
  ),
  zadanie: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(232, 310, 149) +
      p('list', 209, 170, 1.86, -5) +
      p('pencil', 320 + 16 * u, 112 + 58 * u, 1.26, 33)
  ),
  premia: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(244, 302, 177) +
      p('bills', 184, 196, 1.55, -8) +
      p('gift', 318, 189, 1.33, 5) +
      p('coin', 267, 147 - 81 * u, 0.78 * u, 0, 'star')
  ),
  bezrobocie: scene(
    'dusk',
    (k, t, p, u) =>
      k.shadow(240, 298, 176) +
      p('bear', 168, 180, 1.44, 0, 'worry') +
      p('emptyWallet', 278, 235, 0.94, 9) +
      p('briefcase', 349, 120, 0.86) +
      k.cross(345, 117, 53, 'red', u)
  ),
  doświadczony: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(227, 314, 157) +
      p('professor', 218, 169, 1.7, -6, 'glad') +
      p('rosette', 310, 213, 0.99, -10) +
      times(3, (i) => seal(k, 322 + 36 * i, 115 - 13 * i, 16 * u, 'orange'))
  ),
  pracowity: scene(
    'butter',
    (k, t, p, u) =>
      p('fox', 218, 142, 1.39, -4) +
      desk(k, 'wood', 395) +
      times(5, (i) => p('book', 362, 221 - i * 24, 0.49, i % 2 ? 7 : -5, i % 2 ? 'plum' : 'teal')) +
      p('list', 102, 179, 0.75, -9) +
      p('pencil', 136 + 14 * k.swing(t, 4), 143 + 29 * u, 0.69, 27)
  ),
  zarządzać: scene(
    'lilac',
    (k, t, p, u) =>
      p('chief', 233, 92, 0.87, 0, 'show') +
      k.line('M238 166V185M94 205V185H381V205M238 182V206', 'navy', 6, u) +
      p('bear', 96, 263, 0.69) +
      p('mouse', 238, 264, 0.69) +
      p('fox', 382, 263, 0.69)
  ),
  zrezygnować: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(229, 307, 178) +
      p('rabbit', 123, 185, 1.33, -7, 'worry') +
      p('document', 251 + 96 * u, 176, 1.44, 10) +
      k.arrow(182, 251, 301, 251, { tone: 'navy', width: 9, grow: u }) +
      p('no', 355, 142, 0.75 * u)
  ),
  organizować: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(222, 304, 175) +
      p('monthly', 179, 145, 1.61, -6) +
      p('list', 342, 192 - 9 * u, 1.31, 9) +
      p('pencil', 260, 225, 0.95, 39)
  ),
  polecenie: say('peach', 'chief', 'list', 'show', -4),
  zdalny: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 309, 190) +
      k.at(
        227,
        170,
        screen(
          k,
          t,
          p('bear', -33, 1, 0.5, -4, 'wave') +
            p('rabbit', 34, 2, 0.48, 3, 'talk') +
            k.line('M0-40V40', '#bccade', 2)
        ),
        { scale: 2.05 }
      ) +
      p('hot', 386, 247 - 4 * u, 0.87)
  ),
  pensja: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(225, 302, 192) +
      p('calendar', 152, 143, 1.55, -8, 10) +
      p('bills', 313, 232 - 24 * u, 1.57, 6)
  ),
};
