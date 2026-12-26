import { scene } from './stage.mjs';
import { box, tick, times, glint } from './paint.mjs';
import { rule, page, signature } from './paper.mjs';
import { desk } from './work.mjs';
import { townHall } from './office.mjs';
import { barcode } from './post.mjs';
import { phone } from './things.mjs';

export const errands = {
  'urząd skarbowy': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 302, 159) +
      k.at(180, 175, townHall(k, t, p), { scale: 1.39 }) +
      p('percent', 329, 142 - 11 * u, 1.56, 6) +
      p('savings', 316, 247, 0.93)
  ),
  'kto jest ostatni': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(242, 301, 223) +
      ['rabbit', 'mouse', 'fox']
        .map((name, i) => p(name, 414 - i * 108, 210, 1.02, 0, i === 2 ? 'wave' : ''))
        .join('') +
      p('bear', 65, 222, 0.89, 6, 'talk') +
      k.speech(88, 94, 105, 88, k.write('?', 1, 0, 47, 'navy'), { to: [73, 158] }) +
      k.arrow(249, 45, 199, 116, { tone: 'coral', width: 10, grow: u, bend: 10 }) +
      p('counter', 379, 68, 0.59, 0, 1)
  ),
  'do którego okienka mam podejść': scene(
    'sky',
    (k, t, p, u) =>
      p('counter', 119, 134, 1.13, 0, 1) +
      p('counter', 361, 134, 1.13, 0, 2) +
      p('mouse', 238, 254, 1.03, 0, 'worry') +
      k.write('?', 239, 109, 44 + 8 * u, 'navy') +
      k.arrow(152, 266, 108, 222, { tone: 'coral', grow: u, width: 8, bend: 14 }) +
      k.arrow(331, 265, 366, 222, { tone: 'teal', grow: u, width: 8, bend: -14 })
  ),
  rubryka: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(218, 316, 139) +
      p('blank', 183, 172, 1.8) +
      k.line(k.pill(183, 194, 163, 36, 6), 'coral', 7, 0.6 + 0.4 * u) +
      k.hand(340 - 75 * u, 194, 99, { whose: 'profesor', angle: -86 })
  ),
  'drukowanymi literami': scene(
    'mint',
    (k, t, p, u) =>
      k.at(
        235,
        187,
        box(k, 0, 0, 374, 207, 9, 'paper', 5) +
          rule(k, -150, -66, 113, '#9b95a6', 8) +
          times(
            3,
            (i) =>
              box(k, -99 + 95 * i, -6, 82, 86, 6, '#dde5ed') +
              k.at(-99 + 95 * i, -7, k.write('ABC'[i], 0, 0, 49, 'blue'), {
                opacity: tick(k, t, 0.1 * i, 0.16 + 0.1 * i),
              })
          ) +
          rule(k, -138, 67, 252, '#b3b8c2', 5),
        { angle: -5 }
      ) + p('pencil', 342 + 19 * u, 87, 0.87, 33)
  ),
  'gdzie mam się podpisać': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(223, 309, 155) +
      k.at(
        171,
        170,
        page(
          k,
          times(4, (i) => rule(k, -41, -35 + 16 * i, 77)) +
            k.cross(-35, 46, 9, 'red') +
            rule(k, -19, 52, 61, 'navy', 3) +
            k.at(11, 45, signature(k, t), {
              scale: 0.72,
              opacity: k.hold(t, 0.51, 0.73, 0.8, 0.99),
            })
        ),
        { scale: 1.81, angle: -5 }
      ) +
      p('pen', 297 + 11 * u, 187, 1.07, 36) +
      k.speech(367, 61, 103, 76, k.write('?', 0, 0, 46, 'navy'), { to: [305, 91] }),
    0.41
  ),
  oryginał: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(225, 302, 184) +
      k.at(326, 155, p('blank', 0, 0, 1.39, 8), { opacity: 0.48 }) +
      p('fileStamp', 169, 167, 1.83, -7) +
      k.burst(197, 235, 60, k.span(t, 0.16, 0.76), { tone: 'orange', count: 6 }) +
      glint(k, t, 192, 218, 14 * u)
  ),
  'czy wystarczy kopia': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(223, 309, 173) +
      p('form', 164, 155, 1.53, -11) +
      p('form', 279, 182, 1.57, 9) +
      p('question', 371, 96 - 10 * u, 0.89)
  ),
  'urząd stanu cywilnego': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(239, 302, 171) +
      k.at(171, 170, townHall(k, t, p), { scale: 1.4 }) +
      p('wedding', 330, 170 - 10 * u, 1.44, -7) +
      p('child', 280, 252, 0.77)
  ),
  odpis: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(233, 307, 187) +
      p('diploma', 146, 176, 1.22, -9) +
      k.at(0, 0, p('diploma', 166 + 157 * u, 195, 1.22, 6), { opacity: u }) +
      k.arrow(155, 76, 309, 77, { tone: 'teal', width: 9, bend: 45, grow: u })
  ),
  wnioskodawca: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 308, 179) +
      p('mouse', 170, 176, 1.49, -3, 'wave') +
      p('form', 314, 195 - 19 * u, 1.36, 5) +
      k.arrow(286, 62, 191, 55, { tone: 'teal', bend: -32, width: 8, grow: u })
  ),
  pełnomocnik: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(236, 307, 178) +
      p('clerk', 290, 181, 1.46, 6, 'show') +
      p('idCard', 174, 226, 1.15, -7) +
      k.speech(124, 92, 139, 112, p('rabbit', 0, 0, 0.51), { to: [226, 132] }) +
      k.check(343, 247, 31, 'leaf', u)
  ),
  'dołączyć do wniosku': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(238, 300, 177) +
      p('form', 155, 162, 1.64, -5) +
      p('fileStamp', 382 - 105 * u, 209, 1.26, 9) +
      p('clip', 244, 92, 0.8 * u, 7)
  ),
  'uzupełnić braki': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(211, 302, 156) +
      p('blank', 175, 167, 1.68, -5) +
      rule(k, 113, 144, 104, 'blue', 6) +
      rule(k, 127, 241, 94, 'blue', 6) +
      k.at(296 - 115 * u, 188, box(k, 0, 0, 138, 26, 5, 'gold') + rule(k, -55, 0, 91, 'navy', 5), {
        angle: -5,
      }) +
      p('check', 346, 139, 0.88 * u)
  ),
  'opłata skarbowa': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(230, 302, 178) +
      p('fileStamp', 154, 164, 1.66, -7) +
      p('stamp', 329, 127, 1.24, 8, true) +
      p('coin', 299, 246 - 8 * u, 1.04, -5, '5')
  ),
  'numer sprawy': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(233, 306, 150) +
      p('folder', 228, 166, 2.1, -4) +
      k.at(231, 201, box(k, 0, 0, 145, 60, 6, 'paper', 2) + k.write('247', 0, 0, 36, 'navy'), {
        angle: -4,
      }) +
      k.arrow(343, 84, 301, 172, { width: 10, tone: 'coral', bend: -15, grow: u })
  ),
  'czy muszę przyjść osobiście': scene(
    'sky',
    (k, t, p, u) =>
      p('counter', 343, 168, 1.4) +
      p('fox', 129, 191, 1.35, 0, 'talk') +
      k.arrow(158, 287, 323, 287, { tone: 'blue', bend: -36, width: 10, grow: u }) +
      k.speech(211, 73, 125, 94, k.write('?', 0, 0, 51, 'navy'), { to: [164, 143] })
  ),
  'kiedy mogę odebrać dokument': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(232, 303, 182) +
      p('fileStamp', 143, 163, 1.62, -8) +
      p('monthly', 331, 207, 1.37, 7) +
      p('question', 349, 99 - 9 * u, 0.75)
  ),
  'nadać paczkę': scene(
    'mint',
    (k, t, p, u) =>
      p('courier', 356, 160, 1.43, -5, 'left') +
      desk(k, 'wood', 392) +
      p('parcel', 107 + 94 * u, 169, 1.12, -6) +
      k.hand(54 + 92 * u, 192, 86, { pose: 'grab', angle: 53, whose: 'rudek' }) +
      k.arrow(101, 64, 252, 67, { grow: u, bend: 28, width: 8, tone: 'teal' })
  ),
  'kod odbioru': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(242, 306, 185) +
      p('locker', 276, 155, 1.65) +
      k.at(
        139,
        192,
        phone(
          k,
          t,
          p('parcel', 0, -32, 0.4) +
            k.write('5261', 0, 14, 18, 'navy') +
            k.check(0, 43, 15, 'leaf', u)
        ),
        { scale: 1.57, angle: -9 }
      )
  ),
  'czy mogę to wysłać poleconym': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(230, 299, 189) +
      p('rabbit', 128, 184, 1.38, 4, 'talk') +
      p('envelope', 316, 202 - 10 * u, 1.36, -6) +
      p('postalStamp', 392, 135, 0.46, -6) +
      k.at(321, 223, barcode(k, 0, 0, 76), { angle: -6 }) +
      k.write('?', 253, 83, 52, 'plum')
  ),
  'potwierdzenie nadania': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(240, 307, 182) +
      p('parcel', 153, 195, 1.41, -5) +
      p('receipt', 316, 155, 1.52, 7, '15') +
      p('check', 355, 231, 0.78 * u)
  ),
  'potwierdzenie odbioru': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(223, 303, 171) +
      p('envelope', 181, 159, 1.67, -7, 'teal') +
      p('fileStamp', 315, 187, 1.31, 7) +
      p('check', 301, 179, 0.62 * u)
  ),
  'za pobraniem': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(233, 306, 191) +
      p('courier', 127, 165, 1.42, 0, 'show') +
      p('parcel', 158 + 49 * u, 246, 0.89, 6) +
      p('cash', 389 - 81 * u, 135, 1.21, -6) +
      k.hand(429 - 70 * u, 170, 96, { pose: 'grab', angle: -68, whose: 'rudek' })
  ),
  'kod pocztowy': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(238, 302, 179) +
      k.at(
        238,
        172,
        box(k, 0, 0, 363, 228, 13, 'cream', 6) +
          p('postalStamp', 125, -56, 0.57) +
          k.line('M-144-72h107M-144-51h75M-30-14H88M-30 6H114', '#b08663', 9) +
          box(k, 0, 62, 264, 66, 6, 'paper', 3) +
          k.write('00-001', 0, 57, 38, 'navy') +
          rule(k, -105, 84, 1 + 210 * u, 'coral', 4),
        { angle: -4 }
      )
  ),
  etykieta: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(231, 311, 172) +
      p('parcel', 207, 159, 1.83, -6) +
      k.at(322 - 52 * u, 213, barcode(k, 0, 0, 164), { angle: 11 }) +
      k.hand(375 - 47 * u, 249, 84, { pose: 'grab', angle: -48, whose: 'rudek' })
  ),
  'numer przesyłki': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(236, 307, 184) +
      p('parcel', 161, 167, 1.54, -7) +
      k.at(
        292,
        216,
        box(k, 0, 0, 267, 148, 8, 'paper', 5) +
          barcode(k, 0, -24, 140) +
          k.write('2479620', 0, 33, 30, 'navy') +
          rule(k, -88, 57, 1 + 176 * u, 'coral', 5),
        { angle: 6 }
      )
  ),
  skrytka: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(240, 316, 161) +
      p('locker', 215, 171, 1.8, 0, 'empty') +
      k.arrow(394, 299, 214, 205, { tone: 'coral', width: 12, bend: -25, grow: u })
  ),
  'punkt odbioru': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(229, 304, 184) +
      p('shop', 192, 168, 1.73) +
      p('parcel', 290, 241, 1.1, 4) +
      p('marker', 365, 111 - 11 * u, 0.97)
  ),
  gabaryt: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(235, 299, 160) +
      p('parcel', 235, 178, 1.59) +
      k.arrow(110, 62, 349, 62, { width: 8, grow: u, tone: 'navy' }) +
      k.arrow(377, 99, 377, 266, { width: 8, grow: u, tone: 'navy' }) +
      k.arrow(82, 262, 151, 319, { tone: 'teal', width: 8, grow: u })
  ),
  znaczek: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(228, 313, 171) +
      p('envelope', 193, 194, 1.85, -8) +
      p('postalStamp', 306, 163 - 13 * u, 1.57, 8)
  ),
  'skrytka się nie otwiera': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(226, 309, 186) +
      p('locker', 196, 166, 1.71, 0, 'closed') +
      p('padlock', 338 + 8 * k.shake(t, 0.33, 0.7), 185, 1.15) +
      p('no', 241, 156, 0.76 * u)
  ),
  'do kiedy mogę odebrać paczkę': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(228, 306, 169) +
      p('calendar', 178, 147, 1.56, -8, 19) +
      p('parcel', 316, 210 - 9 * u, 1.36, 6) +
      p('question', 331, 84, 0.73 * u)
  ),
  'proszę zostawić paczkę u sąsiada': scene(
    'peach',
    (k, t, p, u) =>
      k.door(130, 287, 220, { open: 0.01 }) +
      k.door(352, 287, 216, { open: u }) +
      p('mouse', 363, 222, 0.73, 0, 'wave') +
      p('parcel', 144 + 135 * u, 267, 0.81) +
      k.arrow(186, 134, 290, 134, { grow: u, bend: 39, width: 8 })
  ),
  'przekierować przesyłkę': scene(
    'mint',
    (k, t, p, u) =>
      p('parcel', 109, 196, 1.14) +
      p('house', 361, 100, 0.98) +
      p('shop', 361, 264, 1.04) +
      k.cross(363, 105, 34, 'red', u) +
      k.arrow(163, 160, 275, 111, { width: 8, tone: 'steel', bend: 28 }) +
      k.arrow(178, 216, 268, 268, { bend: -31, grow: u, width: 9, tone: 'teal' })
  ),
  'zwrot do nadawcy': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(242, 296, 187) +
      p('house', 131, 185, 1.27) +
      p('parcel', 379 - 72 * u, 202, 1.11, 4) +
      k.arrow(373, 125, 175, 82, { bend: 92, grow: u, tone: 'coral', width: 12 })
  ),
  doręczyć: scene(
    'mint',
    (k, t, p, u) =>
      k.door(349, 307, 238, { open: 1 }) +
      p('rabbit', 349, 218, 1.01, 0, 'glad') +
      p('courier', 108, 191, 1.33, 0, 'show') +
      p('parcel', 155 + 102 * u, 222, 0.86, 5) +
      k.check(236, 94, 34, 'leaf', u)
  ),
};
