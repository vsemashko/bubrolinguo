import { scene } from './stage.mjs';
import { box, badge, tick, times, glint, seal, heart } from './paint.mjs';
import { rule, page } from './paper.mjs';
import { desk } from './work.mjs';
import { townHall } from './office.mjs';

import { street } from './streets.mjs';
import { hatchback } from './roadside.mjs';
import {
  lineUp,
  shoppingList,
  innerBag,
  magnet,
  braveKnight,
  clothesRail,
  sleepingPatient,
  nightWatch,
  suspectDog,
  costumeBall,
} from './anecdotes.mjs';
import { wrench } from '../everyday/repairs.mjs';
import {
  handbag,
  spoon,
  stick,
  sandwich,
  sugar,
  saturn,
  bottle,
  cannon,
  ball,
  littleBird,
} from './keepsakes.mjs';
import { nightAlarm, trousers } from './extra.mjs';
import { room } from '../first/room.mjs';
import { trip } from '../first/trip.mjs';
import { things } from '../first/things.mjs';
import { food } from '../first/food.mjs';
import { person, pet } from '../first/cast.mjs';
import { sock } from '../everyday/wardrobe.mjs';

function stars(k, t, x, y) {
  return times(5, (i) =>
    seal(k, x + i * 51, y - 10 * k.beat(t, 0.12 * i, 0.4 + 0.12 * i), 20, 'gold')
  );
}

function tunnel(k, t, p, u) {
  return (
    k.path('M-3 282Q0 41 207 67Q372-33 483 231V317H-3Z', 'pine') +
    k.path('M88 270V185C88-15 391-15 391 185V270Z', 'steel') +
    k.path('M111 270V184C111 19 368 19 368 184V270Z', 'navy') +
    k.path('M163 270V190C163 91 318 91 318 190V270Z', '#27253f') +
    k.oval(239, 185, 26, 32, '#c7e9f4') +
    k.path('M214 207H265L448 360H22Z', '#64677e') +
    k.line('M239 224V241M239 265V293M239 328V355', 'cream', 7) +
    k.line('M142 174l16 2M323 176l16-2M178 140l15 5M287 145l15-5', '#ffdc80', 8) +
    k.at(256 + 54 * u, 207 + 89 * u, hatchback(k, t, p, false), { scale: 0.085 + 0.29 * u })
  );
}

function picture(k, t) {
  return (
    box(k, 0, 0, 170, 152, 5, 'cream', 6) +
    box(k, 0, -12, 149, 109, 3, 'sky') +
    k.at(0, -10, person(k, t, 'man', 'wave'), { scale: 0.47 }) +
    k.write('2016', 0, 60, 15, 'navy')
  );
}

export const often24 = {
  budżet: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(230, 315, 181) +
      p('list', 159, 160, 1.66, -8) +
      p('calculator', 336, 176, 1.29, 6, '500') +
      p('savings', 225, 252 - 10 * u, 0.93)
  ),
  rejon: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(225, 306, 180) +
      k.path('M51 83L181 45L305 88L431 49V273L305 312L183 265L51 303Z', 'paper') +
      k.path('M60 92L176 58V254L60 291Z', 'leaf') +
      k.path('M186 58L300 98V295L186 253Z', 'sky') +
      k.path('M309 99L420 64V266L309 298Z', 'teal') +
      k.line(
        'M66 197L143 152L185 188L291 154L333 227L406 204M110 100L143 152L130 237M377 101L358 143L397 166',
        'cream',
        8
      ) +
      k.path('M160 111L225 98L295 130L320 211L252 242L172 230L134 168Z', 'gold', 0.76) +
      p('marker', 236, 125 - 11 * u, 0.84)
  ),
  prezentować: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(224, 302, 183) +
      p('rabbit', 124, 169, 1.41, 7, 'show') +
      box(k, 333, 266, 180, 89, 9, 'teal', 5) +
      p(food.birthday, 325, 142 - 5 * u, 0.97) +
      k.burst(327, 129, 75, k.span(t, 0.19, 0.69), { tone: 'coral', count: 6 })
  ),
  utworzyć: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(220, 301, 205) +
      p('busStop', 388, 171, 1.16) +
      ['rabbit', 'mouse', 'fox']
        .map((name, i) =>
          p(name, 82 + 119 * i + (i - 1) * 23 * (1 - u), 213 + (i - 1) * 69 * (1 - u), 0.94, 3)
        )
        .join('') +
      k.arrow(102, 91, 308, 90, { width: 9, bend: 25, tone: 'teal', grow: u })
  ),
  geniusz: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(234, 306, 175) +
      p('professor', 154, 177, 1.42, -3, {
        action: 'glad',
        paws: [
          [-45, 42],
          [52, 42],
        ],
        hold: p('remote', 61, 36, 0.48, 33),
      }) +
      k.at(337, 146, p('lamp', 0, 0, 1.13), { angle: 6 * k.swing(t) }) +
      k.sparkle(84, 98, 17 * u)
  ),
  lotniczy: scene(
    'sky',
    (k, t, p, u) =>
      k.cloud(126, 92, 139) +
      p(trip.plane, 265 + 27 * u, 135 - 13 * u, 1.25, -9) +
      p('fareTicket', 192, 242, 1.57, -6, '42')
  ),
  zapis: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(230, 303, 157) +
      p('monthly', 194, 164, 1.8, -5) +
      k.line(k.pill(237, 199, 50, 43, 9), 'red', 6, u) +
      p('pen', 293 + 27 * u, 100, 1.41, 40)
  ),
  standard: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(225, 298, 173) +
      p('tower', 240, 186, 1.39) +
      p('house', 123, 218, 0.97) +
      p('house', 359, 218, 0.97) +
      stars(k, t, 137, 57) +
      glint(k, t, 241, 49, 10 * u)
  ),
  pominąć: scene(
    'mint',
    (k, t, p, u) =>
      times(3, (i) =>
        k.at(
          113 + i * 127,
          197,
          box(k, 0, 0, 96, 123, 12, i === 1 ? 'steel' : 'teal', 5) +
            k.write(i + 1, 0, 0, 56, 'paper')
        )
      ) +
      k.cross(239, 197, 57, 'red', u) +
      k.arrow(112, 126, 366, 125, { bend: 155, width: 10, tone: 'blue', grow: u })
  ),
  liczny: scene(
    'sky',
    (k, t, p) =>
      k.shadow(244, 310, 205) +
      ['fox', 'mouse', 'rabbit', 'clerk', 'panda', 'bear', 'student', 'singer', 'worker']
        .map((name, i) => {
          const back = i < 5;
          return p(
            name,
            back ? 71 + i * 84 : 92 + (i - 5) * 98,
            back ? 123 : 236,
            back ? 0.86 : 1.04,
            3 * k.swing(t, 2, i / 9),
            i % 2 ? 'wave' : 'glad'
          );
        })
        .join('')
  ),
  pomieszczenie: scene(
    'butter',
    (k, t, p, u) =>
      box(k, 240, 168, 383, 255, 5, 'wood', 4) +
      box(k, 240, 163, 359, 237, 3, 'cream') +
      p(room.window, 165, 127, 0.88) +
      p(room.sofa, 218, 229, 1.05) +
      k.plant(362, 294, 155, { sway: k.swing(t) }) +
      p(room.lamp, 281, 102, 0.52, 6 * u)
  ),
  choćby: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(234, 301, 172) +
      p('handle', 144, 189, 1.29, -6) +
      box(k, 336, 68, 31, 34, 6, 'navy') +
      badge(
        k,
        336,
        172,
        101,
        'blue',
        k.oval(0, 0, 87, 87, 'paper') +
          k.at(0, 0, k.line('M0 0V-67', 'navy', 9), { angle: 72 * u }) +
          k.oval(0, 0, 10, 10, 'navy') +
          k.write('1:00', 0, 37, 29, 'navy')
      ) +
      glint(k, t, 280, 104, 14)
  ),
  towarzysz: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(218, 302, 180) +
      k.at(142 + 48 * u, 174, person(k, t, 'boy', 'walk'), { scale: 1.19 }) +
      k.at(290 + 42 * u, 215, pet(k, t, 'dog'), { scale: 0.86 }) +
      heart(k, 263, 91, 27 * u)
  ),
  'doczekać się': scene(
    'peach',
    (k, t, p, u) =>
      k.door(325, 307, 252, { open: u }) +
      p('rabbit', 124, 192, 1.32, 2, {
        action: 'glad',
        paws: [
          [-34, 54],
          [34, 54],
        ],
        hold: p('timer', 0, 54, 0.43),
      }) +
      p('check', 337, 161, 0.77 * u)
  ),
  pełnić: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(214, 301, 184) +
      k.at(162, 171, pet(k, t, 'cat'), { scale: 1.37 }) +
      p(nightAlarm, 333, 181, 1.21) +
      k.note(313, 72 - 11 * u, 25, 'coral', true)
  ),
  zaliczyć: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(230, 311, 174) +
      p('student', 133, 179, 1.4, -5, 'glad') +
      p('scorecard', 320, 173, 1.5, 6, '3') +
      k.check(246, 222, 39, 'leaf', u)
  ),
  stawka: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 299, 178) +
      p('timer', 144, 141, 1.34) +
      p('label', 314, 181, 1.44, 11, '60') +
      p('coin', 181, 247 - 7 * u, 0.81)
  ),
  utrzymanie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(236, 303, 183) +
      k.at(131, 171, pet(k, t, 'cat'), { scale: 1.19 }) +
      p('wallet', 329, 160, 1.22, 5) +
      p(food.fish, 225, 249, 0.79) +
      p('coin', 327 - 55 * u, 237, 0.56)
  ),
  tunel: scene('sky', tunnel),
  tylny: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      k.shadow(239, 291, 206) +
      k.path(
        'M36 190L68 95Q75 75 119 75H241Q289 75 324 158L414 173Q443 189 442 218V248Q390 268 41 249Z',
        'coral'
      ) +
      k.path('M70 167L90 107Q95 94 118 94H180V167ZM196 94H238Q283 96 298 167H196Z', '#ceeffa') +
      k.line('M55 181H425M108 194H143', '#ffe7ca', 7) +
      p(food.cake, 130, 134, 0.43) +
      k.line('M87 102l81 61', 'navy', 6) +
      box(k, 428, 205, 20, 19, 6, 'gold') +
      box(k, 46, 203, 14, 24, 5, 'red') +
      p('wheel', 121, 251, 0.66) +
      p('wheel', 350, 251, 0.66) +
      k.arrow(48, 38, 103, 84, { width: 11, tone: 'teal', grow: u })
  ),
  wszechświat: scene(
    'night',
    (k, t, p, u) =>
      k.sun(93, 92, 36, t) +
      k.at(234, 174, k.line(k.disc(0, 0, 135), '#878ec4', 3), { sy: 0.49, angle: -24 }) +
      p(saturn, 272, 137, 1.47, -9) +
      p(trip.globe, 118, 238, 0.76, 8) +
      k.moon(385, 257, 33) +
      k.sparkle(378, 69, 17 * u)
  ),
  przypuszczać: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(223, 303, 192) +
      k.at(129, 176, person(k, t, 'girl', 'think'), { scale: 1.21 }) +
      k.at(335, 219, pet(k, t, 'cat'), { scale: 0.87 }) +
      k.thought(303, 88, 157, 117, sock(k, 0, 0, 0.39, 'coral', 9), { to: [182, 113] }) +
      k.write('?', 406, 98 - 12 * u, 48, 'plum')
  ),
  litera: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(236, 288, 143) +
      box(k, 238, 169, 194, 225, 24, 'teal', 10) +
      k.write('A', 235, 164, 155, 'paper') +
      p('magnifier', 340 - 75 * u, 185, 1.63, 7)
  ),
  faza: scene(
    'mint',
    (k, t, p, u) =>
      times(
        3,
        (i) =>
          box(k, 110 + i * 129, 159, 99, 127, 9, i === 1 ? 'gold' : 'paper', 4) +
          k.write(i + 1, 110 + i * 129, 157, 55, i === 1 ? 'wine' : 'navy')
      ) +
      k.arrow(114, 245, 363, 245, { width: 9, grow: u, tone: 'teal' }) +
      k.arrow(239, 34, 239, 83, { width: 8, grow: u })
  ),
  tradycyjny: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(233, 302, 180) +
      k.at(142, 178, person(k, t, 'gran', 'wave'), { scale: 1.19 }) +
      p('wedding', 330, 168, 1.37, 5) +
      p(room.bouquet, 242, 236 - 5 * u, 0.75)
  ),
  powiat: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(222, 293, 174) +
      p(trip.country, 203, 151, 1.42, -8) +
      k.at(318, 210, townHall(k, t, p), { scale: 0.97 }) +
      k.arrow(355, 67, 259, 119, { grow: u, width: 8, bend: -31, tone: 'teal' })
  ),
  szereg: scene('mint', lineUp),
  przyciągnąć: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(232, 301, 199) +
      p(food.bread, 126, 215, 1.1) +
      k.steam(121, 155, t, { size: 52 }) +
      k.at(383 - 58 * u, 191, pet(k, t, 'cat'), { scale: 1.04, sx: -1 }) +
      k.arrow(351, 69, 164, 78, { width: 10, grow: u, bend: 14, tone: 'orange' })
  ),
  zapas: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(229, 316, 176) +
      box(k, 236, 179, 348, 264, 13, 'wood', 6) +
      box(k, 236, 176, 317, 239, 5, '#936445') +
      times(2, (j) => times(4, (i) => p(bottle, 118 + 78 * i, 115 + 115 * j, 0.68, 0))) +
      box(k, 234, 170, 327, 14, 4, 'wood') +
      glint(k, t, 114, 97, 11 * u)
  ),
  pozdrawiać: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(223, 306, 166) +
      k.at(157, 171, person(k, t, 'gran', 'wave'), { scale: 1.27 }) +
      p('envelope', 320, 198 - 10 * u, 1.29, 6) +
      heart(k, 336, 92 - 16 * u, 31)
  ),
  dookoła: scene(
    'sky',
    (k, t, p) => {
      const side = Math.sin(2 * Math.PI * t);
      const dog = k.at(242 + 163 * Math.cos(2 * Math.PI * t), 218 + 53 * side, pet(k, t, 'dog'), {
        scale: 0.67,
        angle: -6 * side,
      });
      return (
        k.oval(237, 266, 170, 67, '#ffffff', 0.34) +
        (side < 0 ? dog : '') +
        k.table(237, 262, 182, 117) +
        p('hot', 235, 118, 0.47) +
        (side >= 0 ? dog : '') +
        k.arrow(70, 101, 393, 101, { bend: 111, width: 8 })
      );
    },
    0.36
  ),
  tworzenie: scene('mint', shoppingList, 0.45),
  kanapka: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(230, 295, 181) +
      k.oval(236, 225, 199, 71, 'steel') +
      k.oval(236, 216, 198, 70, 'paper') +
      p(sandwich, 238, 172, 1.97, -7 + 4 * u)
  ),
  czyżby: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(218, 306, 173) +
      p(room.fridge, 152, 166, 1.38) +
      p('mouse', 339, 211, 1.07, -6, 'worry') +
      k.write('?!', 323, 91 - 18 * u, 54, 'plum')
  ),
  treść: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(229, 298, 171) +
      p('envelope', 164, 206, 1.37, -7) +
      k.at(
        303,
        166,
        page(
          k,
          times(4, (i) => rule(k, -39, -29 + i * 18, 78, i === 2 ? 'coral' : '#7994b4', 6)) +
            k.line(k.pill(0, -1, 96, 81, 5), 'teal', 3, u)
        ),
        { scale: 1.69, angle: 7 }
      )
  ),
  dwór: scene(
    'sky',
    (k, t, p, u) =>
      k.path('M0 250Q229 211 480 258V360H0Z', 'paper') +
      p('house', 169, 177, 1.49) +
      p(trip.tree, 366, 147, 1.16) +
      k.at(279 + 27 * u, 248, pet(k, t, 'dog'), { scale: 0.83 }) +
      k.snow(t, { count: 27 })
  ),
  specjalista: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(228, 307, 194) +
      p(room.washer, 340, 178, 1.2) +
      p('worker', 132, 169, 1.5, -4, {
        paws: [
          [-44, 44],
          [48, 44],
        ],
        hold: wrench(k, 61, 34, 0.33, 15 + 5 * u),
      }) +
      p('rosette', 386, 87 - 12 * u, 0.66, 7)
  ),
  instytucja: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(221, 301, 164) +
      k.at(185, 168, townHall(k, t, p), { scale: 1.42 }) +
      p('opened', 332, 206 + 6 * u, 1.22, 6)
  ),
  wnętrze: scene('rose', innerBag),
  ni: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(230, 299, 180) +
      p(things.coat, 131, 175, 1.08, -7) +
      p(trousers, 347, 173, 1.16, 5) +
      k.cross(126, 170, 62, 'red', u) +
      k.cross(346, 172, 62, 'red', u)
  ),
  sprzed: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(228, 307, 180) +
      p(picture, 152, 176, 1.39, -6) +
      box(k, 352, 201, 156, 141, 12, 'paper', 5) +
      box(k, 352, 154, 156, 54, 10, 'coral', 3) +
      box(k, 310, 126, 14, 31, 5, 'navy') +
      box(k, 393, 126, 14, 31, 5, 'navy') +
      k.write('2026', 352, 226, 36, 'navy') +
      k.arrow(371, 80, 254, 51, { bend: 38, grow: u, width: 11, tone: 'plum' })
  ),
  oczekiwanie: scene(
    'sky',
    (k, t, p, u) =>
      k.door(341, 306, 228, { open: 0 }) +
      p('bear', 138, 184, 1.36, -4, 'worry') +
      p('timer', 222, 238, 0.86, 7) +
      k.thought(237, 77, 132, 100, p('parcel', 0, 0, 0.56), { to: [163, 112] }) +
      k.sparkle(252, 60, 7 * u)
  ),

  cukier: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(217, 308, 178) +
      p(food.tea, 166, 200, 1.36) +
      p(sugar, 321, 242, 0.97, -7) +
      p(sugar, 371, 235, 0.97, 7) +
      p(sugar, 171, 58 + 58 * u, 0.68, 19 * u)
  ),
  metal: scene('mint', magnet),
  kij: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(236, 307, 150) +
      k.at(240, 175, pet(k, t, 'dog'), { scale: 1.43 }) +
      p(stick, 236, 205, 2.18, 7 + 2 * u)
  ),
  odważny: scene('dusk', braveKnight),
  kompletny: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(227, 296, 187) +
      box(k, 217, 167, 323, 214, 21, 'navy', 6) +
      box(k, 217, 161, 305, 189, 13, 'cream') +
      p(spoon, 124, 165, 0.96, -18) +
      p(food.fork, 208, 161, 0.89) +
      p('hot', 302, 181, 0.59) +
      p('check', 369, 235, 0.84 * u)
  ),
  zidentyfikować: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(226, 302, 179) +
      p('scientist', 120, 177, 1.4, 4, {
        paws: [
          [-45, 42],
          [52, 42],
        ],
      }) +
      p(food.soup, 320, 213, 1.23) +
      p('magnifier', 252 + 15 * u, 188, 1.1, 100) +
      k.check(393, 78, 27, 'leaf', u)
  ),
  finał: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(220, 291, 165) +
      p('trophy', 235, 150, 1.46) +
      k.line('M55 271H422', 'cream', 17) +
      times(9, (i) => box(k, 64 + i * 43, 271, 21, 17, 1, 'navy')) +
      times(2, (i) =>
        k.burst(94 + 289 * i, 108, 46, k.span(t, 0.12, 0.76), { tone: 'gold', count: 9 })
      ) +
      k.sparkle(228, 56, 17 * u)
  ),
  demokracja: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(224, 293, 194) +
      p('chalkboard', 239, 122, 1.29) +
      ['mouse', 'fox', 'bear']
        .map((name, i) =>
          p(name, 100 + 140 * i, 214, 1.04, 0, {
            action: 'glad',
            paws: [
              [-43, 49],
              [67, 29 - 76 * u],
            ],
          })
        )
        .join('') +
      box(k, 239, 296, 419, 46, 12, 'wood', 4) +
      k.check(240, 292, 22, 'paper', u)
  ),
  pocisk: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(238, 297, 188) +
      box(k, 234, 264, 390, 56, 11, 'wood', 6) +
      p(cannon, 145, 152, 1.12, -4) +
      box(k, 334, 224, 121, 22, 6, 'navy', 3) +
      p(ball, 334, 163, 0.81) +
      k.arrow(231, 71, 303, 116, { tone: 'coral', width: 10, grow: u })
  ),
  przyjemny: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(226, 300, 172) +
      p(room.sofa, 216, 191, 1.47) +
      p('fox', 213, 156, 1.12, 8, 'glad') +
      p('hot', 320, 222, 0.64) +
      heart(k, 343, 94 - 13 * u, 31)
  ),
  współczesny: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(229, 304, 193) +
      p('robot', 159, 160, 1.49, -4) +
      p('laptop', 321, 215, 1.18, 5) +
      p('antenna', 351, 90 - 7 * u, 0.69)
  ),
  uszkodzić: scene('rose', (k, t, p, u) => {
    const lift = k.ramp(t, 0.01, 0.18);
    const fall = k.span(t, 0.18, 0.45);
    return (
      k.shadow(236, 294, 170) +
      p('parcel', 218, 198 - 58 * (lift - fall * fall), 1.47, 6 * k.shake(t, 0.42, 0.68)) +
      k.at(208, 219, k.line('M-3-47L18-24L-7-10L4 6L-7 54', 'wine', 8), {
        opacity: tick(k, t, 0.42, 0.48),
      }) +
      k.burst(220, 230, 124, k.span(t, 0.38, 0.71), { tone: 'coral' }) +
      k.write('!', 357, 91 - 5 * u, 63, 'red')
    );
  }),
  sprawca: scene('peach', (k, t, p, u) => suspectDog(k, t, p, u, pet, food.plate)),
  sos: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(230, 307, 172) +
      p(food.plate, 238, 206, 1.58) +
      times(8, (i) => k.oval(173 + 20 * i, 225 + 11 * k.swing(i * 0.7), 43, 24, 'gold')) +
      k.oval(243, 204, 97, 32, 'red') +
      k.oval(229, 194, 63, 16, 'coral') +
      k.at(252, 103, p(spoon, 0, 0, 0.98, 60) + k.oval(31, 0, 35, 15, 'red'), {
        angle: -8 + 8 * u,
      }) +
      k.line(k.d`M272 107Q277 148 248 ${193 + 9 * k.swing(t)}`, 'red', 12 * u)
  ),
  bal: scene('night', (k, t, p, u) => costumeBall(k, t, p, u, person)),
  funkcjonariusz: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(235, 302, 190) +
      p(trip.policeCar, 160, 216, 1.11) +
      p('inspector', 310, 168, 1.52, -3, 'wave') +
      badge(k, 296, 225, 19, 'navy', seal(k, 0, 0, 12 * u))
  ),
  obserwacja: scene(
    'mint',
    (k, t, p) =>
      k.shadow(221, 307, 179) +
      p('rabbit', 159, 169, 1.53, 0, {
        paws: [
          [-44, -4],
          [44, -4],
        ],
        hold:
          k.line('M-26-16H27', 'navy', 13) +
          [-1, 1]
            .map((s) =>
              badge(
                k,
                s * 24,
                -16,
                24,
                'navy',
                k.oval(0, 0, 18, 18, 'sky') + glint(k, t, -7, -7, 7)
              )
            )
            .join(''),
      }) +
      k.line('M497 300L426 221L295 209M417 217l39-51', 'wood', 13) +
      k.path('M448 174Q406 142 424 114Q454 117 448 174Z', 'leaf') +
      p(littleBird, 354, 164 - 7 * k.beat(t, 0.22, 0.46), 1, -4, 'coral')
  ),
  próbka: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(234, 293, 151) +
      p('medicine', 175, 162, 1.63, -3, 'plum') +
      p('medicine', 345, 227, 0.74, 5, 'plum') +
      k.arrow(239, 74, 332, 147, { tone: 'plum', grow: u, width: 8, bend: 41 })
  ),
  ogólnie: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(218, 303, 168) +
      p('house', 155, 184, 1.46) +
      p(things.paint, 326, 204, 0.97, 5) +
      p(things.hammer, 320, 114, 0.76, 13 * u) +
      k.line(k.pill(227, 172, 378, 276, 24), 'teal', 6, u) +
      k.check(356, 269, 29, 'leaf', u)
  ),
  front: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(235, 298, 183) +
      k.path('M291 102L373 72V242L291 279Z', 'wood') +
      k.path('M191 40L257 21L397 118L314 149Z', 'wine') +
      p('house', 193, 162, 1.65) +
      k.line('M88 156V273H300V156Z', 'teal', 7, u) +
      k.arrow(394, 290, 300, 229, { width: 11, bend: 28, grow: u, tone: 'coral' })
  ),
  'zaangażować się': scene('night', nightWatch),
  ukochany: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(224, 303, 175) +
      p('bear', 204, 171, 1.57, -1, {
        action: 'glad',
        paws: [
          [-40, 42],
          [40, 42],
        ],
        hold: p(things.shirt, 0, 50, 0.62, 0, 'teal') + heart(k, 1, 50, 16, 'coral'),
      }) +
      heart(k, 353, 106, 32 * u) +
      heart(k, 310, 64, 16 * u)
  ),
  instytut: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(227, 300, 160) +
      p('bank', 203, 167, 1.66, 0, 'teal') +
      p('atom', 333, 101, 1.01) +
      p('flask', 321, 217 - 9 * u, 1.13)
  ),
  banda: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(238, 300, 183) +
      p(food.bread, 232, 224, 1.07) +
      p(littleBird, 111, 186 - 23 * u, 1.01, -13) +
      p(littleBird, 229, 110 - 4 * u, 1.03, 5, 'gold') +
      k.at(369, 177, p(littleBird, 0, 0, 0.97, -8, 'plum'), { sx: -1 })
  ),
  działo: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(232, 303, 178) +
      p(cannon, 233, 167, 1.82, -2) +
      p(ball, 367, 264, 0.67) +
      glint(k, t, 351, 90, 17 * u)
  ),
  lekarstwo: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(236, 298, 156) +
      p('medicine', 193, 155, 1.76, 3, 'coral') +
      p('capsule', 312, 211, 0.91, 12) +
      p('capsule', 352, 258, 0.67, 16, 'teal') +
      glint(k, t, 303, 161, 12 * u)
  ),
  wyruszyć: scene(
    'dusk',
    (k, t, p, u) =>
      k.sun(367, 85, 36, t) +
      p(trip.mountain, 337, 203, 1.28) +
      k.shadow(133 + 58 * u, 308, 113) +
      p('fox', 104 + 66 * u, 186, 1.21, 6, {
        action: 'glad',
        step: k.swing(t, 3),
        paws: [
          [-49, 34],
          [53, 44],
        ],
        hold: p('suitcase', -48, 62, 0.49, -11),
      }) +
      k.arrow(179, 75, 264, 90, { tone: 'teal', grow: u, width: 9, bend: 21 })
  ),
  szafa: scene('butter', (k, t, p, u) => clothesRail(k, t, p, u, things.shirt)),
  ciocia: scene(
    'peach',
    (k, t, p, u) =>
      k.at(163, 160, person(k, t, 'woman', 'wave'), { scale: 1.32 }) +
      k.at(335, 184, person(k, t, 'boy', 'smile'), { scale: 0.91 }) +
      desk(k, 'wood', 389) +
      p(food.soup, 239, 216, 0.76) +
      heart(k, 306, 78 - 6 * u, 29)
  ),
  kosmos: scene(
    'night',
    (k, t, p, u) =>
      p(trip.globe, 139, 220, 1.06) +
      p(saturn, 356, 114, 0.88, 12, 'plum') +
      p(trip.rocket, 197 + 51 * u, 193 - 67 * u, 1.13, 29) +
      k.sparkle(96, 65, 21 * u) +
      k.sparkle(380, 234, 11 + 6 * k.swing(t))
  ),
  nawiązać: scene(
    'sky',
    (k, t, p, u) =>
      k.door(231, 304, 237, { open: 0.23 * u }) +
      p('bear', 88, 214, 1.04, 0, 'talk') +
      p('mouse', 384, 210, 1.08, -1, {
        action: 'left',
        paws: [
          [-44, 40],
          [36, 50],
        ],
        hold: p('mobile', -46, 41, 0.41, 8),
      }) +
      p('chat', 117, 96, 0.68, -8) +
      p('chat', 359, 88, 0.66 * u, 5, 'blue') +
      k.arrow(184, 102, 297, 100, { grow: u, width: 9, tone: 'teal', bend: 47 })
  ),
  generalny: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 303, 211) +
      p(room.sofa, 318, 172, 1.11) +
      p(things.vacuum, 103 + 42 * u, 207, 1.05) +
      p(things.bucket, 376, 251, 0.69, -4) +
      k.line(k.d`M${278 + 12 * u} 235l-37-151`, 'wood', 11) +
      k.at(
        278 + 9 * u,
        235,
        box(k, 0, 0, 94, 34, 8, 'teal', 3) +
          times(6, (i) => k.line(k.d`M${-35 + 14 * i} 11v22`, 'gold', 13)),
        { angle: -12 }
      ) +
      glint(k, t, 253, 110, 23) +
      k.sparkle(408, 142, 17 * u)
  ),
  porozumienie: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(230, 302, 181) +
      p('chair', 340, 183, 1.29, 0, 'teal') +
      k.at(338, 146, pet(k, t, 'cat', 'sleep'), { scale: 0.76 }) +
      p('fox', 124, 188, 1.3, 1, 'glad') +
      p('check', 232, 62, 0.69 * u)
  ),
  kopać: scene(
    'mint',
    (k, t) =>
      k.oval(311, 273, 96, 26, '#6d4032') +
      k.oval(319, 278, 75, 15, '#432834') +
      k.at(201, 184 + 16 * k.swing(t, 4), pet(k, t, 'dog'), {
        scale: 1.31,
        angle: 21 + 8 * k.swing(t, 4),
      }) +
      times(5, (i) => {
        const f = (2 * t + i / 5) % 1;
        return k.oval(200 - 143 * f, 277 - 87 * 4 * f * (1 - f), 10, 7, 'wood', k.beat(f, 0, 1));
      }) +
      k.puff(291, 244, 27, k.span(t, 0.26, 0.69))
  ),
  terytorium: scene(
    'peach',
    (k, t, p, u) =>
      p(room.bed, 226, 196, 1.57) +
      k.at(186, 142, pet(k, t, 'cat'), { scale: 0.92 }) +
      k.line(k.pill(237, 177, 399, 272, 28), 'coral', 6, u) +
      k.at(
        307,
        119,
        k.line('M0-54V84', 'navy', 7) +
          box(k, 56, -17, 112, 71, 7, 'teal', 3) +
          k.oval(56, -8, 17, 15, 'cream') +
          times(4, (i) => k.oval(35 + i * 14, -28 - 6 * k.swing((0.5 * i) / 3), 5, 7, 'cream')),
        { angle: 4 * k.swing(t) }
      )
  ),
  zachorować: scene('sky', sleepingPatient),
  świątynia: scene(
    'butter',
    (k, t, p, u) =>
      k.sun(367, 76, 32, t) +
      k.shadow(236, 307, 178) +
      p(trip.church, 222, 164, 1.53) +
      p('flower', 363, 247 - 7 * u, 0.72, 4)
  ),
  podziwiać: scene(
    'sky',
    (k, t, p, u) =>
      p(trip.mountain, 305, 184, 1.49) +
      k.sun(343, 72, 29, t) +
      p('rabbit', 112, 199, 1.17, 6, 'glad') +
      heart(k, 157, 93 - 10 * u, 26) +
      heart(k, 206, 66, 14 * u)
  ),
  torebka: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(222, 302, 166) +
      p(handbag, 217, 171, 1.67, -3) +
      p(food.candy, 352, 236 - 5 * u, 0.63, -8) +
      p('key', 316, 269, 0.73, 15)
  ),
};
