import { scene } from './stage.mjs';
import { box, badge, tick, times, glint, passing } from './paint.mjs';
import { rule } from './paper.mjs';
import { street, timetable, rail } from './streets.mjs';

export const transit = {
  'bilet miesięczny': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 302, 181) +
      p('monthly', 179, 142, 1.54, -8) +
      p('fareTicket', 310, 218 - 10 * u, 1.58, 9, '30')
  ),
  'bilet jednorazowy': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(233, 299, 168) +
      p('bus', 174, 131, 1.29) +
      p('fareTicket', 273, 228, 1.83, -7) +
      glint(k, t, 201, 187, 17 * u)
  ),
  tramwaj: scene('sky', (k, t, p) => {
    const x = 241 + 26 * k.swing(t);
    return (
      rule(k, 0, 27, 480, 'navy', 5) +
      rail(k, 286) +
      p('tram', x, 194, 2.06) +
      k.motion(x - 178, 195, 41, { tone: 'blue' })
    );
  }),
  'przystanek na żądanie': scene(
    'butter',
    (k, t, p, u) =>
      street(k, t, p) +
      p('busStop', 128, 141, 1.46) +
      p('bus', 334, 164, 1.24) +
      badge(
        k,
        249,
        198,
        62,
        'navy',
        badge(k, 0, 0, 44, 'coral', box(k, 0, 0, 32, 31, 5, 'paper'))
      ) +
      k.hand(340 - 77 * u, 269 - 53 * u, 115, { angle: -53, whose: 'rudek' })
  ),
  'czy ten autobus jedzie do centrum': scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('tower', 382, 143, 1.13) +
      p('house', 318, 192, 0.87) +
      p('bus', 134, 173, 1.32) +
      k.arrow(179, 86, 287, 125, { width: 9, tone: 'teal', bend: 22, grow: u }) +
      p('question', 101, 62, 0.69)
  ),
  'gdzie mam się przesiąść': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(244, 297, 188) +
      p('tram', 113, 175, 1.16) +
      p('bus', 363, 171, 1.18) +
      p('question', 239, 84, 0.86 * u) +
      k.line('M100 269H378', 'teal', 9) +
      times(3, (i) => badge(k, 105 + 131 * i, 266, 16, i === 1 ? 'coral' : 'steel'))
  ),
  'jechać z przesiadką': scene(
    'peach',
    (k, t, p, u) =>
      p('bus', 119, 122, 1.18) +
      p('train', 353, 133, 1.19) +
      k.arrow(189, 165, 288, 165, { bend: 17, tone: 'teal', width: 8, grow: u }) +
      k.line('M72 256H407', 'blue', 9) +
      [77, 231, 403]
        .map((x) => badge(k, x, 255, 19, 'paper', k.oval(0, 0, 11, 11, x === 231 ? 'red' : 'blue')))
        .join('') +
      passing(k, t, p('mouse', 168 + 116 * k.ramp(t, 0.13, 0.76), 218, 0.64, 4 * k.swing(t, 4)))
  ),
  'wysiadam na następnym': scene(
    'sky',
    (k, t, p, u) => {
      const arrive = k.ramp(t, 0.34, 0.68);
      const lit = k.hold(t, 0, 0.09, 0.83, 0.98);
      return (
        box(k, 240, 83, 435, 127, 23, 'navy', 6) +
        k.line('M70 87H409', '#8a99b6', 10) +
        k.line('M70 87H188', 'teal', 11) +
        k.line(k.d`M188 87H${188 + 111 * arrive}`, 'teal', 11, lit) +
        [70, 188, 299, 409]
          .map((x, i) =>
            badge(
              k,
              x,
              87,
              i === 2 ? 24 : 16,
              i === 2 ? 'coral' : 'paper',
              k.oval(0, 0, 7, 7, i === 2 ? 'paper' : 'teal')
            )
          )
          .join('') +
        k.arrow(214, 55, 272, 55, { tone: 'gold', width: 8, grow: 0.68 + 0.32 * u }) +
        k.at(0, 0, p('bus', k.lerp(177, 285, arrive), 114, 0.37), { opacity: lit }) +
        k.line('M281 155V369', 'gold', 28) +
        box(k, 281, 235, 114, 128, 24, 'navy', 6) +
        badge(k, 281, 230, 43 - 4 * u, 'coral', box(k, 0, 0, 32, 31, 5, 'paper')) +
        p('rabbit', 154 + 18 * u, 250, 1.12, 0, {
          action: 'talk',
          paws: [
            [-42, 56],
            [61 + 28 * u, 28 - 41 * u],
          ],
        }) +
        k.burst(281, 231, 53, k.span(t, 0.23, 0.7), { tone: 'gold', width: 7 })
      );
    },
    0.48,
    4500
  ),
  pętla: scene(
    'mint',
    (k, t, p, u) =>
      k.line('M-28 91H312C443 91 443 274 312 274H-28', '#717286', 61) +
      k.line('M-28 91H312C443 91 443 274 312 274H-28', 'paper', 4) +
      p('bus', 100 + 111 * u, 71, 0.89, 0) +
      p('busStop', 125, 190, 0.83) +
      k.arrow(312, 274, 201, 274, { tone: 'gold', width: 11, grow: u })
  ),
  'komunikacja zastępcza': scene(
    'sky',
    (k, t, p, u) =>
      k.at(0, 0, k.clip('M0 0H224V360H0Z', rail(k, 250))) +
      k.path('M242 232H480V306H242Z', '#64667e') +
      k.line('M252 277H297M336 277H375M417 277H466', 'cream', 6) +
      p('train', 118, 196, 0.97, 0, 'blue') +
      p('bus', 366, 173, 1.24) +
      k.cross(99, 189, 42, 'red', u) +
      k.arrow(102, 110, 336, 83, { width: 11, grow: u, bend: 84, tone: 'teal' })
  ),
  'poproszę bilet w obie strony': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(238, 307, 171) +
      p('fareTicket', 235, 177, 2.09, -6, '2') +
      k.arrow(80, 83, 391, 55, { tone: 'coral', width: 10, bend: 38, grow: u }) +
      k.arrow(405, 265, 80, 293, { tone: 'teal', width: 10, bend: 36, grow: u })
  ),
  'pociąg bezpośredni': scene(
    'sky',
    (k, t, p, u) =>
      rail(k, 266) +
      p('train', 205 + 44 * u, 155, 1.99) +
      k.line('M79 60H394', '#307d85', 8) +
      [78, 395].map((x) => badge(k, x, 59, 15, 'gold')).join('') +
      k.arrow(155, 60, 318, 60, { width: 8, grow: u, tone: 'coral' })
  ),
  'z którego peronu odjeżdża pociąg': scene(
    'mint',
    (k, t, p, u) =>
      rail(k, 280) +
      k.at(125, 155, timetable(k, t, p, true), { scale: 1.37 }) +
      p('train', 349, 223, 1.03) +
      p('question', 353, 96 - 8 * u, 0.87)
  ),
  wagon: scene(
    'sky',
    (k, t, p, u) =>
      rail(k, 275) +
      p('wagon', 217 + 26 * u, 146, 2.23) +
      k.motion(73, 284, 52, { tone: 'navy', opacity: tick(k, t) })
  ),
  konduktor: scene(
    'butter',
    (k, t, p, u) =>
      rail(k, 238) +
      p('wagon', 320, 161, 1.36) +
      p('inspector', 150, 166, 1.62, 4, 'show') +
      p('fareTicket', 254, 241 - 8 * u, 1.03, 9)
  ),
  miejscówka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(228, 307, 182) +
      p('busSeat', 161, 161, 1.74) +
      k.write('12', 161, 59, 31, 'navy') +
      p('fareTicket', 305, 219, 1.54, 8, '12') +
      p('check', 346, 113, 0.73 * u)
  ),
  'miejsce przy oknie': scene(
    'sky',
    (k, t, p, u) =>
      box(k, 298, 135, 291, 191, 26, 'steel', 5) +
      box(k, 298, 135, 264, 165, 22, 'sky') +
      k.sun(371, 99, 23, t) +
      k.cloud(246 + 32 * u, 103, 71) +
      k.path('M167 200Q262 91 346 212Q277 225 167 215Z', 'leaf') +
      p('busSeat', 139, 183, 1.63) +
      k.arrow(354, 262, 234, 222, { bend: -13, grow: u, tone: 'coral', width: 10 })
  ),
  'czy to miejsce jest wolne': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(242, 306, 191) +
      p('busSeat', 320, 181, 1.58) +
      p('rabbit', 115, 184, 1.28, 5, 'show') +
      k.speech(230, 88, 103, 78, k.write('?', 1, 0, 47, 'navy'), { to: [160, 121] }) +
      k.arrow(190, 205, 252, 205, { width: 7, grow: u })
  ),
  'zdążyć na przesiadkę': scene(
    'butter',
    (k, t, p, u) =>
      rail(k, 242) +
      p('train', 335, 179, 1.19) +
      p('timer', 248, 82, 0.73) +
      k.path('M0 267H480V360H0Z', 'steel') +
      k.line('M0 278H480', '#fffce5', 7) +
      k.shadow(102 + 62 * u, 316, 110) +
      p('rabbit', 80 + 62 * u, 204 - 5 * k.swing(t, 4), 1.2, 8, {
        action: 'worry',
        paws: [
          [-58, 36],
          [59, 36],
        ],
        hold: p('suitcase', 66, 58, 0.48, -19),
      }) +
      k.motion(24 + 34 * u, 209, 38, { tone: 'coral', opacity: u })
  ),
  'jechać na gapę': scene(
    'rose',
    (k, t, p, u) =>
      street(k, t, p) +
      p('bus', 171, 166, 1.56) +
      p('rabbit', 125, 136, 0.58, 0, 'worry') +
      p('fareTicket', 339, 187, 1.16, 7) +
      k.cross(336, 189, 63, 'red', u)
  ),
};
