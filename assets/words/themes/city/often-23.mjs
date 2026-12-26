import { scene } from './stage.mjs';
import { box, badge, times, glint, seal, heart, plus } from './paint.mjs';
import { rule } from './paper.mjs';
import { phone, screen } from './things.mjs';
import { browser } from './devices.mjs';
import { desk } from './work.mjs';
import { townHall } from './office.mjs';
import { street } from './streets.mjs';
import { soundBars } from './tech.mjs';
import {
  suspect,
  refrigerator,
  outsideStairs,
  parade,
  committee,
  mystery,
  service,
  carrying,
  chairman,
  atelier,
  missingPoster,
  catCarton,
} from './anecdotes.mjs';
import {
  cheese,
  hat,
  guitar,
  trousers,
  paw,
  openBox,
  devil,
  bearToy,
  loo,
  gender,
  nightAlarm,
} from './extra.mjs';
import { room } from '../first/room.mjs';
import { trip } from '../first/trip.mjs';
import { things } from '../first/things.mjs';
import { food } from '../first/food.mjs';
import { person, pet } from '../first/cast.mjs';
import { sock } from '../everyday/wardrobe.mjs';

function corridor(k, t, p) {
  const side = (s) =>
    k.at(
      240,
      0,
      k.path('M-240 0L-61 99V246L-240 360Z', 'sky') +
        k.path('M-240 289L-61 215V243L-240 350Z', 'teal') +
        [-1, 1]
          .map((n) => {
            const x = n < 0 ? -221 : -126;
            const h = n < 0 ? 1 : 0.64;
            return k.at(
              x,
              179,
              k.path('M0-120L61-92V88L0 128Z', 'navy') +
                k.path('M5-109L54-88V86L5 116Z', 'wood') +
                box(k, 33, -59, 28, 21, 3, 'paper') +
                k.oval(44, 14, 5, 6, 'gold'),
              { scale: h }
            );
          })
          .join(''),
      { sx: s }
    );
  return (
    k.path('M0 0H480V360H0Z', 'paper') +
    k.path('M177 246H308L480 360H0Z', 'cream') +
    side(1) +
    side(-1) +
    box(k, 240, 172, 124, 145, 3, '#c7eaf0') +
    box(k, 240, 194, 61, 103, 3, 'teal') +
    box(k, 240, 117, 43, 33, 5, 'leaf') +
    plus(k, 240, 117, 13, 'paper') +
    times(3, (i) => box(k, 240, 22 + 26 * i, 121 - 31 * i, 11 - 2 * i, 4, 'gold')) +
    p('mouse', 217 + 26 * k.swing(t), 255 + 4 * k.swing(t, 6), 0.72, 4)
  );
}

function pictureFrame(k, t, photo) {
  return (
    box(k, 0, 0, 168, 173, 4, 'cream', 6) +
    box(k, 0, -13, 149, 128, 3, 'sky') +
    k.sun(43, -48, 11, t) +
    photo +
    k.at(0, 0, box(k, -32, -84, 67, 13, 3, '#eadc9b'), { angle: -5 })
  );
}

function radioBooth(k, t, p) {
  return (
    box(k, 236, 110, 395, 159, 10, 'navy', 6) +
    box(k, 237, 110, 368, 130, 6, '#7f739f') +
    k.at(295, 94, soundBars(k, t, '#c4fff2'), { scale: 1.55 }) +
    p('fox', 136, 157, 1.31, 4, 'talk') +
    k.line('M82 153Q73 56 135 56Q208 58 196 143', 'navy', 10) +
    box(k, 73, 137, 26, 53, 11, 'blue', 4) +
    box(k, 200, 137, 26, 53, 11, 'blue', 4) +
    desk(k, 'wood', 422) +
    k.line('M276 210V192L256 176', 'navy', 8) +
    p('microphone', 254, 170, 0.56, -58) +
    box(k, 318, 252, 159, 89, 6, 'navy', 4) +
    times(5, (i) =>
      k.at(
        264 + 27 * i,
        251,
        k.line('M0-29V29', 'steel', 4) + box(k, 0, 19 * k.swing(t, 2, i / 7), 17, 10, 3, 'coral')
      )
    )
  );
}

function experiment(k, t, p, u) {
  const drop = k.span(t, 0.18, 0.52);
  const reaction = k.hold(t, 0.42, 0.56, 0.81, 0.97);
  const vial = 'M-81-46L-68-33V84Q-68 100-53 100H53Q68 100 68 84V-46Z';
  const surface = 19 - 24 * reaction;
  const sample =
    k.path(vial, '#b1eaf8', 0.59) +
    k.line(vial, '#397694', 7) +
    k.path(
      k.d`M-62 ${surface}Q-22 ${surface - 11} 0 ${surface}T62 ${surface}V80Q62 94 51 94H-51Q-62 94-62 80Z`,
      'teal'
    ) +
    k.path(
      k.d`M-62 ${surface}Q-22 ${surface - 11} 0 ${surface}T62 ${surface}V80Q62 94 51 94H-51Q-62 94-62 80Z`,
      'plum',
      reaction
    ) +
    k.line('M-51-26V68', '#ffffff', 8, 0.81) +
    times(6, (i) => k.line(k.d`M55 ${-23 + 18 * i}h${i % 2 ? -21 : -13}`, '#29546d', 5)) +
    times(11, (i) => {
      const phase = (t * 2 + i / 11) % 1;
      const r = 6 + (i % 4) * 2;
      return k.oval(
        -43 + ((i * 29) % 80),
        69 - 174 * phase,
        r,
        r,
        i % 2 ? '#ffffff' : 'pink',
        reaction * k.beat(phase, 0, 1)
      );
    });
  const pipette =
    k.path('M-17-98H17V-34L6-7V0H-6V-7L-17-34Z', 'sky') +
    k.path('M-11-83H11V-34L3-6H-3L-11-34Z', 'coral') +
    k.line('M-8-77V-44', '#fff7f9', 5) +
    box(k, 0, -103, 54, 24, 7, 'navy', 3) +
    box(k, 0, -144, 43, 69, 18, 'coral', 4) +
    k.line('M-11-157v20', '#ffdbb6', 6);
  return (
    k.shadow(236, 304, 205) +
    p('flask', 119, 221, 1.14, 0, 'coral') +
    k.at(308, 203, sample) +
    k.at(292, 96 + 9 * u, pipette, { angle: -72 + 4 * u }) +
    k.at(292, 120 + 92 * drop, k.path('M0-15Q-23 13 0 15Q22 13 0-15Z', 'coral'), {
      scale: k.hold(t, 0.14, 0.24, 0.46, 0.54),
    }) +
    k.burst(307, 168, 67, k.span(t, 0.43, 0.78), {
      tone: 'gold',
      count: 6,
      width: 8,
      from: -0.42,
      to: 0.42,
    }) +
    glint(k, t, 352, 269, 13)
  );
}

export const often23 = {
  korytarz: scene('mint', corridor),
  przestępca: scene('night', suspect),
  eksperyment: scene('lilac', experiment, 0.48, 4700),
  wówczas: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(237, 299, 168) +
      k.at(
        161,
        157,
        pictureFrame(k, t, k.at(-5, -19, person(k, t, 'daughter', 'wave'), { scale: 0.64 })),
        { scale: 1.39, angle: -7 }
      ) +
      k.at(344, 202, person(k, t, 'mother', 'smile'), { scale: 1.05 }) +
      k.arrow(343, 102, 276, 66, { bend: -31, grow: u, tone: 'plum', width: 8 })
  ),
  wsadzić: scene('sky', refrigerator, 0.41),
  trójka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 316, 177) +
      p('scorecard', 169, 171, 1.68, -7, '3') +
      p('ribbon', 344, 195 - 12 * u, 1.02, 6) +
      k.write('3', 340, 200, 32, 'wine')
  ),
  studio: scene('lilac', radioBooth),
  płeć: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(229, 304, 168) +
      p('blank', 155, 163, 1.57, -7) +
      p(gender, 315, 159 + 5 * u, 1.33) +
      k.check(230, 230, 30, 'leaf', u)
  ),
  ser: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(218, 303, 167) +
      k.oval(230, 268, 187, 50, 'steel') +
      k.oval(230, 258, 188, 47, 'paper') +
      p(cheese, 229, 159 - 2 * u, 2.09, 3) +
      p(cheese, 339, 253, 0.69, 15 * k.swing(t))
  ),
  śmiech: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(238, 305, 155) +
      k.at(234, 167, person(k, t, 'girl', 'laugh'), { scale: 1.37, angle: 5 * k.swing(t, 3) }) +
      k.burst(234, 165, 90, k.span(t, 0.07, 0.66), { tone: 'coral' }) +
      p('droplet', 298, 143 + 14 * u, 0.21, 18)
  ),
  zabawka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 300, 172) +
      p(bearToy, 195, 166, 1.67, -4) +
      p(openBox, 339, 231, 0.97, 6) +
      k.sparkle(315, 93, 14 * u)
  ),
  dwadzieścia: scene(
    'lilac',
    (k, t, p, u) =>
      times(20, (i) =>
        seal(
          k,
          76 + 36 * (i % 10),
          211 + 58 * Math.floor(i / 10),
          15 + 2 * k.swing(t, 2, i / 10),
          i < 10 ? 'blue' : 'plum'
        )
      ) +
      k.write('20', 239, 103, 108, 'navy') +
      glint(k, t, 307, 77, 14 * u)
  ),
  śliczny: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(222, 306, 169) +
      p(things.shirt, 228, 158, 1.53, -6, 'teal') +
      heart(k, 238, 140, 41 + 4 * k.swing(t), 'paper') +
      heart(k, 362, 99 - 26 * u, 24) +
      heart(k, 381, 159 - 18 * u, 14) +
      glint(k, t, 152, 91, 14)
  ),
  oby: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(217, 308, 155) +
      p('rabbit', 167, 183, 1.35, -4, 'glad') +
      k.thought(341, 111, 186, 128, k.sun(0, 0, 27, t), { to: [223, 131] }) +
      k.at(176, 216, k.oval(-10, 0, 15, 19, 'cream') + k.oval(10, 0, 15, 19, 'cream'), {
        angle: 7 * k.swing(t),
      }) +
      p(trip.umbrella, 341, 254, 0.76, 14 * u)
  ),
  zewnętrzny: scene('sky', outsideStairs),
  świadomy: scene(
    'mint',
    (k, t, p, u) =>
      p('professor', 154, 141, 1.27, -4, 'talk') +
      desk(k, 'wood', 398) +
      times(3, (i) => p('hot', 117 + i * 111, 200, 0.5)) +
      k.thought(315, 93, 167, 136, p('hot', -21, 6, 0.45) + k.write('3', 37, 2, 37, 'navy'), {
        to: [233, 135],
      }) +
      k.check(405, 142, 24, 'leaf', u)
  ),
  ogólny: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 299, 187) +
      p(trip.map, 219, 168, 1.56, -8) +
      k.line(k.pill(221, 171, 346, 271, 21), 'teal', 6, u) +
      p('check', 369, 253, 0.74)
  ),
  piękno: scene(
    'dusk',
    (k, t, p, u) =>
      k.sun(309, 100, 49, t) +
      p(trip.mountain, 231, 184, 1.77) +
      p('flower', 133, 251, 0.94, 8) +
      heart(k, 141, 108 - 23 * u, 29, 'paper') +
      glint(k, t, 252, 68)
  ),
  toaleta: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(216, 308, 162) +
      p(loo, 192, 169, 1.74) +
      k.at(
        384,
        106,
        box(k, 0, 0, 67, 65, 8, 'paper', 5) +
          k.oval(-29, 0, 18, 33, 'steel') +
          k.oval(-29, 0, 9, 15, 'wood') +
          box(k, 15, 44, 37, 48 + 12 * u, 3, 'paper')
      )
  ),
  marsz: scene('mint', parade, 0.42),
  uczestnik: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(234, 304, 182) +
      p('student', 174, 166, 1.53, -4, 'wave') +
      p('diploma', 318, 216, 1.19, 7) +
      badge(k, 173, 222, 25, 'sky', k.write('5', 0, 0, 25, 'navy')) +
      glint(k, t, 325, 189, 12 * u)
  ),
  łapa: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(208, 315, 177) +
      k.at(326, 189, pet(k, t, 'dog'), { scale: 1.23 }) +
      p(paw, 155, 169, 1.47, -12 + 5 * u)
  ),
  krótko: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(231, 304, 181) +
      p('rabbit', 126, 188, 1.34, 4, 'talk') +
      k.speech(284, 91, 157, 105, k.at(0, 0, soundBars(k, t), { scale: 0.94 - 0.24 * u }), {
        to: [195, 143],
      }) +
      box(k, 352, 157, 34, 27, 6, 'navy') +
      badge(
        k,
        352,
        230,
        74,
        'blue',
        k.oval(0, 0, 61, 61, 'paper') +
          k.path('M0 0V-56A56 56 0 0 1 43-36Z', 'gold') +
          k.at(0, 0, k.line('M0 0V-50', 'coral', 7), { angle: 50 * u }) +
          k.write('0:05', 0, 20, 24, 'navy')
      )
  ),
  klasyczny: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(227, 294, 173) +
      p('bank', 219, 162, 1.63, 0, 'wood') +
      p('book', 313, 222, 1.06, 9, 'wine') +
      glint(k, t, 152, 84, 15 * u)
  ),
  sądowy: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(237, 302, 176) +
      p('fileStamp', 150, 165, 1.56, -8) +
      p('scales', 350, 119, 1.07) +
      p('gavel', 323, 260 - 9 * u, 0.93, -8)
  ),
  wciągnąć: scene(
    'night',
    (k, t, p, u) =>
      k.moon(62, 59, 25) +
      k.shadow(236, 307, 180) +
      p('bear', 110 + 27 * u, 193, 1.32, 7, {
        paws: [
          [-41, 46],
          [55, 38],
        ],
        hold: p('remote', 61, 33, 0.43, 17),
      }) +
      k.at(
        335,
        152,
        screen(
          k,
          t,
          p('play', 0, -2, 0.42) +
            rule(k, -57, 30, 112, 'steel', 6) +
            rule(k, -57, 30, 76 * u, 'red', 6)
        ),
        { scale: 1.33 }
      ) +
      k.line('M204 143l24-14M211 162h22M208 183l23 13', 'gold', 6, u)
  ),
  kurde: scene(
    'rose',
    (k, t, p, u) =>
      k.door(356, 304, 235, { open: 0 }) +
      k.shadow(141, 296, 106) +
      k.at(142, 178, person(k, t, 'woman', 'angry'), { scale: 1.13 }) +
      k.burst(147, 92, 75, k.span(t, 0.05, 0.63), {
        tone: 'coral',
        count: 6,
        from: -0.23,
        to: 0.23,
      }) +
      k.write('!', 245, 98 - 12 * u, 61, 'red') +
      p('mobile', 316, 248, 0.67, 13)
  ),
  akta: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(228, 307, 160) +
      times(3, (i) =>
        p('folder', 195 + 36 * i, 148 + 43 * i, 1.42, (i - 1) * 13, ['blue', 'teal', 'gold'][i])
      ) +
      p('clip', 298, 149 - 11 * u, 0.74, -11)
  ),
  komitet: scene('mint', committee),
  kopia: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 300, 185) +
      p('printer', 168, 156, 1.4) +
      p('idCard', 309, 119, 1.14, 8) +
      p('idCard', 251 + 73 * u, 152 + 90 * u, 1.14, 8)
  ),
  koszmar: scene(
    'night',
    (k, t, p, u) =>
      p(room.bed, 221, 242, 1.56) +
      p('mouse', 161, 191, 0.92, 12, 'worry') +
      k.thought(321, 100, 192, 137, p(devil, 0, 0, 0.76), { to: [221, 151] }) +
      p('droplet', 110, 175 + 18 * u, 0.24, 21)
  ),
  słoneczny: scene(
    'sky',
    (k, t, p, u) =>
      k.sun(213, 153, 76, t) +
      k.cloud(329 + 56 * u, 217, 127) +
      p(trip.tree, 98, 240, 0.76, 4 * k.swing(t))
  ),
  czyj: scene(
    'butter',
    (k, t, p, u) =>
      p(room.fridge, 166, 161, 1.44) +
      p(things.cap, 169, 159, 0.73, -7, 'coral') +
      p('fox', 349, 208, 1.08, -7, 'left') +
      p('question', 322, 87 - 8 * u, 0.75)
  ),
  rządowy: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(221, 308, 156) +
      k.at(
        224,
        167,
        browser(
          k,
          t,
          k.at(-30, 20, townHall(k, t, p), { scale: 0.5 }) +
            rule(k, 11, -20, 42, 'navy', 6) +
            rule(k, 11, -1, 50, 'steel', 5) +
            rule(k, 11, 17, 45, 'steel', 5)
        ),
        { scale: 1.9 }
      ) +
      p('check', 339, 224, 0.81 * u)
  ),
  tajemniczy: scene('night', mystery),
  znalezienie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(227, 299, 172) +
      sock(k, 138, 162, 0.98, 'coral', -11) +
      sock(k, 304, 168, 0.93, 'coral', 11) +
      p('magnifier', 355 - 25 * u, 169, 1.26) +
      k.check(416, 74, 25, 'leaf', u)
  ),
  centralny: scene(
    'sky',
    (k, t, p, u) =>
      times(8, (i) =>
        k.at(241, 179, p('house', 0, -126, 0.51, -45 * i, 'blue'), { angle: i * 45 })
      ) +
      k.at(241, 179, p('house', 0, 0, 0.98) + k.line(k.disc(0, 0, 81), 'coral', 5, u), {
        scale: 0.83 + 0.11 * u,
      })
  ),
  demon: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(229, 305, 151) +
      p(devil, 219, 158 - 11 * k.swing(t), 1.49, -4) +
      p(openBox, 343, 236, 0.93, 6) +
      p('coin', 337, 177 - 11 * u, 0.49)
  ),
  alarm: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(230, 300, 157) +
      p(nightAlarm, 230, 177, 1.77) +
      k.line('M75 64l33 35M42 130l51 13M381 87l40-39M384 140l55-11', 'coral', 11, u)
  ),
  nakaz: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      box(k, 169, 217, 26, 158, 8, 'navy', 5) +
      badge(k, 169, 126, 97, 'blue', k.arrow(-48, 0, 48, 0, { tone: 'paper', width: 16 })) +
      p('car', 293 + 56 * u, 244, 1.16)
  ),
  długość: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(237, 303, 192) +
      p('ruler', 230, 226, 2.33, -4) +
      k.line('M47 108V230M413 92V222', 'navy', 7) +
      k.arrow(232, 127, 61, 132, { tone: 'coral', grow: u, width: 10 }) +
      k.arrow(232, 127, 397, 121, { tone: 'coral', grow: u, width: 10 })
  ),
  zemsta: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(235, 303, 197) +
      p('fox', 100, 189, 1.17, 4, 'worry') +
      p('bear', 380, 184, 1.18, -5, 'left') +
      k.arrow(130, 92, 340, 86, { bend: 85, width: 9, grow: u }) +
      p('scissors', 224, 133, 0.67, 12) +
      k.arrow(345, 303, 127, 303, { bend: 55, width: 9, tone: 'plum', grow: u }) +
      p('remote', 247, 229, 0.67, 35)
  ),
  telewizyjny: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(236, 294, 173) +
      k.at(
        207,
        163,
        screen(k, t, p('fox', 0, -2, 0.52, 0, 'talk') + p('microphone', 42, 17, 0.27, -48)),
        { scale: 1.9 }
      ) +
      p('remote', 357, 218, 1.08, 14 + 9 * u)
  ),
  dziedzina: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 299, 183) +
      p('opened', 218, 239, 1.38) +
      p('atom', 124, 110, 0.91, 7) +
      p('flask', 238, 95 - 7 * u, 0.73) +
      p('globe', 355, 136, 0.97, 7)
  ),
  ponadto: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(236, 307, 190) +
      p('house', 116, 186, 1.2) +
      badge(k, 240, 172, 26, 'teal', plus(k, 0, 0, 16)) +
      k.at(
        361,
        170,
        box(k, 0, 0, 144, 177, 7, 'wood', 5) +
          box(k, 0, -4, 120, 145, 5, 'sky') +
          p('trash', 2, 16, 0.61, 6) +
          k.line('M-60-42H60M0-74V-42', 'cream', 7) +
          box(k, 0, 78, 159, 15, 4, 'paper', 3),
        { scale: 0.68 + 0.32 * u }
      )
  ),
  czyjś: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(222, 304, 154) +
      p('chair', 226, 184, 1.47) +
      p(hat, 206, 132, 1.35, -8) +
      k.zzz(301, 151, t, { tone: 'blue', size: 24 }) +
      p('question', 364, 108 - 7 * u, 0.68)
  ),
  moda: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(226, 312, 187) +
      p(trousers, 157, 166, 1.65, -9) +
      p(hat, 314, 117 - 9 * u, 1.17, 8) +
      p(things.shoe, 335, 239, 1.04, -5, 'plum') +
      glint(k, t, 352, 72, 17)
  ),
  zrozumienie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(224, 306, 173) +
      p('rabbit', 148, 189, 1.32, 7, 'worry') +
      p('bear', 329, 178, 1.42, -6, 'show') +
      heart(k, 239, 91 - 8 * u, 38) +
      p('droplet', 96, 199 + 6 * k.swing(t), 0.23)
  ),
  niezwykle: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(218, 303, 185) +
      p(food.cake, 272, 168, 1.65 + 0.12 * u, -4) +
      p('mouse', 84, 237, 0.72, 3, 'show') +
      k.write('!', 85, 138 - 11 * u, 45, 'coral')
  ),
  przekonanie: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(224, 303, 164) +
      p('professor', 168, 175, 1.44, 4, 'show') +
      k.thought(341, 117, 166, 126, p('check', 0, 0, 0.64), { to: [244, 135] }) +
      k.write('100', 329, 251, 45, 'navy') +
      p('percent', 400, 251, 0.41 * u)
  ),
  rock: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(220, 301, 155) +
      p(guitar, 219, 180, 1.56, -6) +
      k.note(367, 117 - 11 * u, 33, 'gold', true) +
      k.note(108, 96 + 9 * k.swing(t, 2), 24, 'pink') +
      k.burst(179, 212, 59, k.span(t, 0.16, 0.74), { tone: 'gold', count: 6 })
  ),
  zajęcie: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(239, 302, 158) +
      p(room.sofa, 212, 207, 1.35) +
      p('fox', 212, 163, 1.05, -6, 'glad') +
      p('opened', 233, 231, 0.83, 6 * u) +
      k.plant(396, 285, 112, { sway: k.swing(t) })
  ),
  przeciwieństwo: scene(
    'lilac',
    (k, t, p, u) =>
      k.path('M242 0H480V360H242Z', '#343555') +
      k.sun(111, 86, 33, t) +
      k.moon(365, 82, 44) +
      p('bear', 114, 219, 1.14, -3, 'wave') +
      p('fox', 365, 221, 1.1, 10, 'glad') +
      k.at(366, 282, box(k, 0, 0, 178, 65, 21, 'plum', 4) + k.line('M-75-22H75', '#cebbf4', 8)) +
      k.zzz(389, 174, t, { tone: 'cream', size: 18 }) +
      k.arrow(243, 151, 183, 151, { width: 9, tone: 'plum', grow: u }) +
      k.arrow(243, 151, 305, 151, { width: 9, tone: 'gold', grow: u })
  ),
  przemysł: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(239, 303, 199) +
      p('factory', 136, 203, 1.15) +
      p('factory', 324, 159, 1.48) +
      p('gear', 275, 241, 0.82, 0, 'orange') +
      p('gear', 372, 236, 0.71, 11 * u, 'blue')
  ),
  wskazówka: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(220, 304, 147) +
      p('clock', 196, 166, 1.9, 0, 8.2) +
      k.arrow(394, 81, 288, 113, { width: 11, tone: 'coral', grow: u, bend: 17 }) +
      p('lamp', 360, 233, 0.76)
  ),
  medycyna: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 301, 163) +
      p('book', 154, 173, 1.53, -6, 'teal') +
      badge(k, 163, 155, 52, 'paper', plus(k, 0, 0, 34, 'red')) +
      p('microscope', 345, 190 - 12 * u, 1.22)
  ),
  wideo: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(241, 303, 184) +
      k.at(
        204,
        167,
        box(k, 0, 0, 272, 187, 13, 'navy', 6) +
          box(k, 0, 0, 228, 128, 4, 'sky') +
          p('play', 0, 0, 0.76) +
          times(2, (i) => times(8, (j) => box(k, -106 + j * 30, -79 + 158 * i, 17, 11, 3, 'paper')))
      ) +
      p('camera', 352, 228 - 7 * u, 1.01, 6)
  ),
  troszkę: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(211, 298, 152) +
      k.path('M127 86H338L316 286H149Z', 'paper') +
      k.path('M144 99H321L303 271H161Z', '#bce9f1') +
      k.path('M159 248Q230 259 306 248L303 271H161Z', 'blue') +
      p('droplet', 231, 169 + 67 * u, 0.33) +
      k.arrow(404, 203, 318, 252, { width: 10, grow: u })
  ),
  sms: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(218, 306, 149) +
      k.at(176, 168, phone(k, t, p('chat', 0, -7, 0.44)), { scale: 1.66, angle: -6 }) +
      k.speech(329, 126, 185, 139, p('parcel', 0, 0, 0.77), { to: [230, 190] }) +
      p('bell', 349, 242, 0.63 + 0.05 * u)
  ),
  spółka: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(228, 305, 188) +
      p('tower', 237, 138, 1.49) +
      p('chief', 102, 210, 1.11, 4, 'show') +
      p('fox', 375, 214, 1.12, -4, 'left') +
      p('document', 236, 227 - 11 * u, 0.94, 8)
  ),
  inteligentny: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(221, 304, 159) +
      p('robot', 159, 182, 1.36, -5) +
      k.thought(325, 110, 178, 138, p('lamp', 0, 3, 0.68), { to: [231, 144] }) +
      p('check', 326, 233, 0.79 * u)
  ),
  policyjny: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p(trip.policeCar, 160, 169, 1.22) +
      k.at(339, 193, pet(k, t, 'dog'), { scale: 1.03 }) +
      k.at(
        345,
        111,
        k.path('M-54-12L0-33L54-12L41 20H-39Z', 'navy') +
          box(k, 0, 9, 92, 16, 6, 'blue', 3) +
          box(k, 0, 24, 106, 13, 6, 'navy') +
          seal(k, 0, -6, 13, 'gold'),
        { angle: 7 }
      ) +
      badge(k, 338, 248, 18, 'navy', seal(k, 0, 0, 11 * u))
  ),
  zakres: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(233, 299, 180) +
      p('list', 159, 164, 1.58, -6) +
      p('hot', 281, 211, 0.75) +
      k.line(k.pill(196, 166, 289, 275, 19), 'teal', 7, u) +
      p('trash', 405, 210, 0.7, 7) +
      k.cross(403, 105, 24, 'red', u)
  ),
  fundacja: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(238, 302, 181) +
      k.at(355, 195, pet(k, t, 'dog'), { scale: 1.04 }) +
      p(openBox, 166, 210, 1.3) +
      p(paw, 143, 249, 0.42, 4) +
      p('coin', 181, 74 + 72 * u, 0.64) +
      heart(k, 316, 72 - 8 * u, 26)
  ),
  serwis: scene('sky', service),
  niezależnie: scene(
    'mint',
    (k, t, p, u) =>
      k.sun(104, 85, 34, t) +
      k.cloud(364, 90, 153, 'navy') +
      times(5, (i) => {
        const drop = (t + i / 6) % 1;
        return k.line(
          k.d`M${311 + i * 25} ${132 + 56 * drop}l-7 21`,
          'blue',
          5,
          k.hold(drop, 0, 0.12, 0.87, 1)
        );
      }) +
      k.shadow(219, 303, 120) +
      k.at(174 + 94 * u, 193, person(k, t, 'man', 'walk'), { scale: 1.09 })
  ),
  określenie: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(226, 296, 156) +
      p('gift', 173, 180, 1.42, -7) +
      k.line('M196 117Q264 20 307 118', 'wood', 5) +
      k.at(
        321,
        165,
        box(k, 0, 0, 169, 114, 11, 'paper', 6) +
          k.oval(-60, 0, 8, 8, 'wood') +
          times(3, (i) => rule(k, -31, -22 + 23 * i, 61 + 17 * (i % 2), 'teal', 8)),
        { angle: 7 + 6 * u }
      )
  ),
  pochodzenie: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(237, 314, 162) +
      k.line('M126 104V155H354V104M240 155V211', 'wood', 11) +
      k.at(240, 239, pet(k, t, 'cat'), { scale: 0.78 }) +
      p(things.crown, 239, 181 - 8 * u, 0.51, -4) +
      times(2, (i) =>
        k.at(
          123 + i * 233,
          89,
          badge(k, 0, 0, 66, 'wood', k.oval(0, 0, 57, 57, 'paper')) +
            k.at(0, 1, pet(k, t, 'cat'), { scale: 0.51, sx: i ? 1 : -1 }),
          { angle: 7 * (i ? 1 : -1) }
        )
      )
  ),
  czytanie: scene(
    'night',
    (k, t, p, u) =>
      k.moon(69, 75, 31) +
      p(room.bed, 235, 215, 1.68) +
      p('bear', 190, 135, 1.18, -7, 'glad') +
      p('opened', 217, 245 - 11 * u, 1.19, 5) +
      k.zzz(301, 148, t, { size: 21, tone: 'gold' })
  ),
  śmierdzieć: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 294, 171) +
      p(food.fish, 163, 228, 1.24, 7) +
      p('fox', 347, 188, 1.24, -4, 'worry') +
      times(3, (i) =>
        k.at(
          103 + 53 * i,
          116 + 9 * k.swing(t, 3, i / 4),
          k.line('M0 49C-24 13 22-4 0-48', 'pine', 8, 0.69)
        )
      ) +
      p('droplet', 393, 175 + 8 * u, 0.21, 17)
  ),
  inwestycja: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(221, 296, 167) +
      p('savings', 184, 230, 1.35) +
      p(trip.tree, 253, 137, 0.85 + 0.35 * u) +
      p('coin', 207, 122 - 16 * u, 0.49) +
      p('coin', 305, 97 - 17 * u, 0.44) +
      k.arrow(353, 258, 380, 104, { width: 9, tone: 'teal', grow: u })
  ),
  ograniczenie: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(249, 303, 159) +
      p(food.cake, 147, 213, 0.96) +
      badge(
        k,
        330,
        102,
        77,
        'red',
        k.oval(0, 0, 66, 66, 'paper') + k.write('1', 0, 0, 78, 'navy')
      ) +
      k.at(341, 255, p('mouse', 0, 0, 0.77, 0, 'worry'), { angle: 5 * u })
  ),
  uczciwy: scene(
    'mint',
    (k, t, p, u) =>
      p('cashier', 146, 142, 1.41, 6, 'talk') +
      desk(k, 'wood', 365) +
      p('scales', 325, 159, 1.04) +
      p('apple', 131, 205, 0.47) +
      p('check', 255, 82 - 8 * u, 0.69)
  ),
  nieść: scene('sky', carrying, 0.46),
  krąg: scene(
    'butter',
    (k, t, p, u) =>
      k.oval(240, 191, 148, 103, 'teal') +
      k.oval(240, 191, 105, 63, '#fff2c4') +
      ['fox', 'mouse', 'rabbit', 'clerk', 'panda', 'bear']
        .map((name, i) => {
          const a = (2 * Math.PI * i) / 6;
          return p(
            name,
            240 + 172 * Math.cos(a),
            177 + 126 * Math.sin(a),
            0.69,
            5 * k.swing(t, 2, i / 6)
          );
        })
        .join('') +
      heart(k, 240, 187, 29 * u)
  ),
  przewodniczący: scene('peach', chairman),
  akademia: scene('sky', atelier),
  zaginąć: scene('mint', missingPoster),
  sektor: scene(
    'lilac',
    (k, t, p, u) =>
      k.oval(224, 177, 181, 136, 'steel') +
      k.oval(224, 177, 166, 118, 'navy') +
      times(8, (i) =>
        k.at(224, 177, k.path('M-28-102L28-102L17-68H-17Z', i === 1 ? 'gold' : 'blue'), {
          angle: i * 45,
          sx: 1.12,
        })
      ) +
      k.oval(224, 177, 91, 58, 'leaf') +
      k.line('M224 121v111', 'cream', 3) +
      k.arrow(409, 42, 317, 100, { width: 8, grow: u, tone: 'coral' })
  ),
  widocznie: scene(
    'night',
    (k, t, p, u) =>
      k.moon(72, 69, 32) +
      k.shadow(225, 301, 163) +
      p('fox', 174, 183, 1.28, 8, 'glad') +
      p('opened', 172, 258, 1.02, 7) +
      k.zzz(209, 132, t, { tone: 'paper', size: 22 }) +
      k.thought(356, 123, 159, 127, k.moon(0, 0, 36), { to: [235, 127] }) +
      k.write('?', 346, 245, 39 + 11 * u, 'gold')
  ),
  sumienie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(218, 308, 164) +
      p('bear', 182, 174, 1.54, -3, 'glad') +
      heart(k, 194, 224, 31 + 6 * u) +
      k.thought(342, 107, 166, 126, p(food.cake, 0, 0, 0.54), { to: [236, 139] }) +
      k.check(343, 222, 36, 'leaf', u)
  ),
  pudełko: scene('peach', (k, t, p) => catCarton(k, t, p, pet(k, t, 'cat', 'sleep'))),
  status: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(238, 303, 179) +
      p('parcel', 159, 163, 1.37, -7) +
      k.at(
        336,
        165,
        phone(
          k,
          t,
          p('parcel', 0, -26, 0.4) +
            rule(k, -26, 25, 53, 'steel', 7) +
            rule(k, -26, 25, 42 * u + 1, 'teal', 7) +
            k.check(0, 42, 12, 'leaf', u)
        ),
        { scale: 1.58, angle: 5 }
      )
  ),
  aha: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(246, 310, 204) +
      p('rabbit', 105, 196, 1.29, 3, 'glad') +
      p('courier', 361, 192, 1.31, -4, {
        paws: [
          [-53, 43],
          [45, 53],
        ],
        hold: p(food.pizza, -21, 55, 0.48),
      }) +
      k.speech(228, 77, 132, 108, p('lamp', 0, 0, 0.49 + 0.04 * u), { to: [172, 149] })
  ),
};
