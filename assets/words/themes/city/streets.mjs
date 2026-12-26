import { scene, close } from './stage.mjs';
import { box, badge, tick, times, glint, passing } from './paint.mjs';
import { rule } from './paper.mjs';
import {
  ride,
  shelter,
  accident,
  crowdedTram,
  crush,
  townSquare,
  hatchback,
  ridingHelmet,
} from './roadside.mjs';

export function street(k, t, p, moving = false) {
  const slide = moving ? 160 * t : 0;
  return (
    k.path('M0 245H480V360H0Z', '#62617b') +
    k.path('M0 236H480V249H0Z', 'steel') +
    times(moving ? 10 : 8, (i) => rule(k, -112 + i * 80 - slide, 314, 43, '#fff6dc', 7))
  );
}

export function rail(k, y = 257) {
  return (
    times(12, (i) => box(k, 10 + 42 * i, y, 17, 36, 4, 'wood')) +
    box(k, 240, y, 490, 11, 3, 'navy') +
    rule(k, 0, y - 4, 480, 'steel', 5)
  );
}

export function timetable(k, t, p, train = false) {
  return (
    box(k, 0, 0, 148, 158, 12, 'navy', 6) +
    box(k, 0, 13, 134, 115, 8, 'paper') +
    p(train ? 'train' : 'bus', -32, -58, 0.31) +
    k.write(train ? '2' : '15', 39, -59, 20, 'gold') +
    times(3, (i) =>
      k.at(
        0,
        -23 + 36 * i,
        box(k, 0, 0, 124, 27, 4, i === 1 && tick(k, t) > 0.42 ? '#ffc967' : '#e5e9ec') +
          k.write(['9:10', '9:30', '9:50'][i], -17, 0, 18, 'navy') +
          k.arrow(27, 0, 49, 0, { width: 3.3, tone: 'teal' })
      )
    )
  );
}

function junction(k) {
  return (
    k.path('M159 0H323V98H480V262H323V360H159V262H0V98H159Z', '#616477') +
    k.line(
      'M240 0v36m0 22v29M240 272v39m0 21v29M0 181h36m24 0h36m24 0h20M339 181h36m24 0h36m24 0h36',
      '#fff6da',
      6
    )
  );
}

function fenderBender(k, t, p) {
  const x = 88 + 59 * k.ramp(t, 0.07, 0.44) - 3 * k.shake(t, 0.44, 0.72, 2);
  return (
    street(k, t, p) +
    passing(k, t, p('car', x, 211, 1.23, -4 * k.shake(t, 0.44, 0.72, 2))) +
    p('car', 349, 211, 1.23, 0, 'blue') +
    k.burst(247, 219, 57, k.span(t, 0.38, 0.76), { count: 8, tone: 'gold', width: 8 }) +
    k.puff(247, 161, 39, k.span(t, 0.4, 0.73))
  );
}

function ticketMachine(k, t, p) {
  return (
    box(k, 0, 3, 121, 156, 15, 'teal', 6) +
    box(k, 0, -31, 97, 62, 8, 'navy') +
    p('bus', -16, -31, 0.35) +
    k.write('3', 29, -32, 23, 'paper') +
    box(k, 0, 18, 98, 15, 4, 'navy') +
    p('fareTicket', 0, 24 + 26 * tick(k, t), 0.51) +
    box(k, 0, 63, 104, 10, 5, '#198582')
  );
}

export const streets = {
  przystanek: scene('sky', shelter, 0.55),
  korek: scene(
    'peach',
    (k, t, p, u) =>
      k.path('M0 80H480V307H0Z', '#626273') +
      rule(k, 0, 193, 480, '#fffae1', 6) +
      times(3, (i) =>
        p('topCar', 77 + i * 159 + 6 * u, 141, 0.97, 0, ['teal', 'blue', 'coral'][i])
      ) +
      times(3, (i) =>
        p('topCar', 82 + i * 159 - 6 * u, 245, 0.97, 0, ['gold', 'coral', 'plum'][i])
      ) +
      k.at(404, 46, p('traffic', 0, 0, 0.68, 0, 'red'), { angle: -90 })
  ),
  skrzyżowanie: scene(
    'mint',
    (k, t, p, u) =>
      junction(k) +
      p('topCar', 69 + 62 * u, 218, 0.87) +
      p('topCar', 282, 93 + 34 * u, 0.79, 90, 'blue') +
      p('traffic', 374, 65, 0.64),
    0.43,
    4800,
    0
  ),
  chodnik: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('house', 131, 112, 1.12) +
      p('shop', 355, 117, 1.17) +
      box(k, 240, 201, 489, 76, 1, 'steel') +
      times(6, (i) => k.line(k.d`M${50 + i * 86} 165l-27 70`, '#8e92a1', 4)) +
      p('mouse', 168 + 83 * u, 147 + 3 * k.swing(t, 6), 0.82, 4) +
      k.arrow(332, 298, 276, 223, { tone: 'gold', width: 10, grow: u })
  ),
  przejście: scene(
    'mint',
    (k, t, p, u) =>
      k.path('M0 69H480V290H0Z', '#61657a') +
      times(6, (i) => box(k, 236, 91 + 35 * i, 202, 19, 3, 'paper')) +
      p('topCar', 64, 226, 0.79, 0, 'coral') +
      p('rabbit', 226, 117 + 81 * u, 1.02, 6) +
      p('traffic', 397, 100, 0.9, 0, 'leaf')
  ),
  objazd: scene(
    'butter',
    (k, t, p, u) =>
      k.line('M-28 248H504M67 248V91H401V248', '#67697c', 84) +
      box(k, 234, 248, 67, 85, 6, 'coral', 4) +
      k.cross(234, 245, 34, 'paper') +
      k.line('M67 239V91H401V219', 'gold', 9) +
      k.arrow(402, 198, 402, 245, { tone: 'gold', width: 11 }) +
      p('topCar', 143 + 157 * u, 91, 0.79, 0, 'teal'),
    0.5,
    4400,
    0
  ),
  mandat: scene(
    'rose',
    (k, t, p, u) =>
      street(k, t, p) +
      p('car', 183, 199, 1.71) +
      p('receipt', 338, 142, 1.42, 8, '100') +
      badge(k, 370, 214, 39, 'red', k.write('!', 0, 0, 41, 'paper')) +
      glint(k, t, 352, 191, 9 * u)
  ),
  zaparkować: scene(
    'mint',
    (k, t, p, u) =>
      box(k, 238, 172, 433, 267, 19, '#64667e') +
      k.line('M49 246V82H431V246M169 82V252M307 82V252', '#fff9da', 6) +
      p('topCar', 105, 162, 0.93, -90, 'blue') +
      p('topCar', 370, 164, 0.94, -90, 'gold') +
      p('topCar', 241, 297 - 124 * u, 0.91, -90, 'coral') +
      k.check(241, 266, 26, '#afffa6', u)
  ),
  skręcić: scene(
    'mint',
    (k, t, p, u) =>
      junction(k) +
      k.arrow(201, 303, 391, 140, { bend: 167, width: 11, tone: 'gold' }) +
      p('topCar', 202 + 95 * u, 257 - 116 * u, 0.88, -90 + 90 * u),
    0.3,
    4400,
    0
  ),
  wysiąść: scene('sky', (k, t, p) => ride(k, t, p, true), 0.56),
  'rozkład jazdy': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(224, 311, 172) +
      k.at(159, 177, timetable(k, t, p), { scale: 1.72, angle: -4 }) +
      p('clock', 378, 200 - 20 * u, 1.06, 0, 9.5)
  ),
  wypadek: scene('butter', accident, 0.62, 4700),
  kierowca: scene('sky', (k, t, p) => {
    const turn = (k.swing(t) * 19 * Math.PI) / 180;
    const reach = 43 * Math.cos(turn),
      lift = 43 * Math.sin(turn);
    return (
      box(k, 240, 249, 453, 213, 40, 'coral') +
      box(k, 240, 174, 334, 265, 50, 'navy') +
      box(k, 240, 173, 311, 240, 46, 'sky') +
      k.line('M108 132L163 68M119 152L143 125', '#effbff', 8, 0.76) +
      p('bear', 240, 150, 1.37, 0, {
        paws: [
          [-reach, 65 - lift],
          [reach, 65 + lift],
        ],
        hold: p('wheelHandle', 0, 65, 0.66, -44 * k.swing(t)),
      }) +
      k.path('M10 294Q239 258 470 294V361H10Z', 'coral') +
      [-1, 1].map((s) => k.oval(240 + 161 * s, 312, 34, 19, '#fff8bc')).join('') +
      k.line('M186 314H294M201 332H279', 'wine', 9)
    );
  }),
  'prawo jazdy': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(229, 289, 181) +
      p('idCard', 208, 160, 1.99, -5) +
      p('car', 333, 221 - 8 * u, 1.14, 4, 'blue')
  ),
  zatłoczony: scene('sky', crowdedTram),
  most: scene(
    'sky',
    (k, t, p) => {
      const u = k.span(t, 0, 1);
      return (
        k.path('M0 281H480V360H0Z', 'teal') +
        k.path('M0 180H480V312H405Q239 23 73 312H0Z', 'wood') +
        k.line('M0 178H480', 'navy', 18) +
        k.line('M0 157H480', 'steel', 8) +
        times(12, (i) => k.line(k.d`M${20 + 40 * i} 156v18`, 'navy', 5)) +
        p('car', -98 + 680 * u, 108, 0.89, 0, 'coral') +
        k.line('M50 331h62M275 301h76M394 340h53', '#b6f1e8', 5)
      );
    },
    0.48
  ),
  dzielnica: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('tower', 155, 116, 1.35) +
      p('tower', 316, 126, 1.15) +
      p('shop', 94, 201, 1.04) +
      p('house', 243, 201, 1.08) +
      p('house', 388, 199, 1.02, 0, 'teal') +
      p('marker', 243, 86 - 11 * u, 0.79)
  ),
  światła: close('sky', 'traffic', 1.84, 320),
  pas: scene(
    'mint',
    (k, t, p, u) =>
      k.path('M0 61H480V298H0Z', '#67697c') +
      times(6, (i) => rule(k, i * 84, 180, 51, 'paper', 5)) +
      box(k, 239, 238, 480, 100, 0, '#308f8e') +
      p('topCar', 107 + 179 * u, 236, 1.08) +
      k.arrow(395, 132, 395, 222, { tone: 'gold', width: 9, grow: u })
  ),
  zakręt: scene(
    'mint',
    (k, t, p, u) =>
      k.line('M-10 262H189Q386 262 358-35', '#64667e', 112) +
      k.line('M-10 262H189Q386 262 358-35', 'cream', 5) +
      p('topCar', 104 + 184 * u, 245 - 43 * u * u, 0.77, -28 * u, 'gold') +
      k.arrow(103, 97, 231, 175, { bend: -21, width: 10, tone: 'coral', grow: u }),
    0.41,
    4100,
    0
  ),
  tłok: scene('lilac', crush),
  skasować: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(211, 306, 154) +
      p('punch', 171, 166, 1.62) +
      p('fareTicket', 336 - 95 * u, 253 - 24 * u, 1.14, 4) +
      k.hand(396 - 95 * u, 265 - 24 * u, 91, { angle: -53, pose: 'grab', whose: 'rudek' }) +
      k.burst(169, 196, 45, k.span(t, 0.2, 0.73), { tone: 'teal' })
  ),
  wsiąść: scene('butter', (k, t, p) => ride(k, t, p, false), 0.4),
  dojechać: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('house', 340, 158, 1.32) +
      p('marker', 333, 62 - 10 * u, 0.56) +
      p('car', 96 + 109 * u, 213, 1.22, -2) +
      k.check(385, 221, 28, 'leaf', u)
  ),
  wyprzedzić: scene(
    'mint',
    (k, t, p) => {
      const ride = k.ramp(t, 0.04, 0.93);
      return (
        k.path('M0 62H480V311H0Z', '#606171') +
        times(6, (i) => rule(k, 84 * i, 180, 46, 'cream', 6)) +
        p('topCar', 228, 244, 1.09, 0, 'blue') +
        passing(
          k,
          t,
          p('topCar', 73 + 330 * ride, 239 - 121 * k.hold(t, 0.04, 0.31, 0.69, 0.93), 1.01)
        ) +
        k.arrow(86, 55, 365, 55, { tone: 'orange', width: 8, grow: tick(k, t) })
      );
    },
    0.57
  ),
  'zatrzymać się': scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('traffic', 371, 145, 1.44, 0, 'red') +
      p('car', 110 + 65 * u, 205, 1.32) +
      rule(k, 283, 282, 149, 'paper', 8)
  ),
  hamować: scene(
    'peach',
    (k, t, p, u) =>
      street(k, t, p) +
      p('car', 172 + 123 * u, 191, 1.55, 7 * k.beat(t, 0.18, 0.63)) +
      k.motion(166, 187, 86, { tone: '#c47747', opacity: u }) +
      k.puff(171, 247, 38, k.span(t, 0.2, 0.7)) +
      k.line('M46 286L191 278M74 298L166 291', 'navy', 6, u)
  ),
  zatankować: scene(
    'sky',
    (k, t, p, u) =>
      street(k, t, p) +
      p('gas', 134, 157, 1.41) +
      p('car', 323, 212, 1.38, 0, 'teal') +
      k.line(k.d`M210 89Q194 ${102 + 54 * u} 249 214`, 'navy', 8)
  ),
  opona: scene(
    'sky',
    (k, t, p) =>
      k.shadow(225, 312, 157) +
      p('wheel', 243, 166, 2.1) +
      times(18, (i) =>
        k.at(243, 166, k.line('M-8-126l13 7', '#8d99af', 6), { angle: i * 20 + t * 720 })
      )
  ),
  hulajnoga: scene(
    'mint',
    (k, t, p) =>
      street(k, t, p, true) +
      p('scooter', 227 + 15 * k.swing(t), 166, 1.93, -2) +
      k.motion(124, 239, 57, { tone: 'teal' })
  ),
  stłuczka: scene('peach', fenderBender, 0.54),
  prędkość: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(214, 294, 163) +
      k.oval(241, 162, 139, 131, 'navy') +
      times(11, (i) =>
        k.at(241, 162, k.line('M0-108V-90', i > 7 ? 'coral' : 'cream', 8), { angle: i * 24 - 120 })
      ) +
      k.at(241, 162, k.line('M0 0V-87', 'coral', 11), { angle: -113 + 195 * u }) +
      k.oval(241, 162, 19, 19, 'gold') +
      p('car', 245, 232, 0.81)
  ),
  ratusz: scene('sky', townSquare),
  ławka: scene(
    'mint',
    (k, t, p, u) =>
      k.bench(239, 301, 346, { tone: 'wood', metal: 'navy' }) +
      k.bird(349, 214 - 18 * k.beat(t, 0.27, 0.68), 83, {
        tone: 'gold',
        flip: true,
        open: u,
        wing: u,
      })
  ),
  bagażnik: scene('sky', (k, t, p) => k.at(240, 209, hatchback(k, t, p, true), { scale: 1.04 })),
  kasownik: scene(
    'butter',
    (k, t, p, u) =>
      k.line('M217 0V360', 'steel', 27) +
      p('punch', 218, 162, 1.66) +
      p('fareTicket', 293, 266 - 12 * u, 1.29, -6)
  ),
  kanar: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 298, 161) +
      p('inspector', 128, 172, 1.53, 4, 'wave') +
      p('fareTicket', 324, 196, 1.35, 8) +
      p('magnifier', 342 - 38 * u, 182, 1.12, -6)
  ),
  rondo: scene(
    'mint',
    (k, t, p, u) =>
      junction(k) +
      k.oval(240, 180, 151, 151, '#616477') +
      k.oval(240, 180, 79, 79, 'leaf') +
      k.line(k.disc(240, 180, 109), '#fffae4', 4) +
      k.at(240, 180, p('topCar', 0, -111, 0.6, 180), { angle: -360 * t }) +
      k.arrow(146, 227, 326, 225, { bend: -132, width: 8, tone: 'gold', grow: 0.85 + 0.15 * u }),
    0.11,
    4700,
    0
  ),
  hamulec: scene(
    'lilac',
    (k, t, p, u) =>
      box(k, 240, 179, 446, 291, 39, '#515473', 6) +
      box(k, 240, 188, 408, 239, 28, 'navy') +
      k.line('M74 267H405M87 287H393', '#636788', 9) +
      k.line('M344 70v77', 'steel', 15) +
      box(k, 349, 189, 62, 151, 15, '#292d4e', 5) +
      times(4, (i) => box(k, 349, 148 + 27 * i, 39, 9, 4, '#757e9b')) +
      p('brake', 157, 156, 1.37 - 0.21 * u) +
      k.arrow(249, 70, 207, 118, { tone: 'gold', width: 12, grow: u }) +
      k.at(
        156,
        248 - 39 * u,
        k.path('M-42 184L-38 12Q-21-26 20-5Q53-1 67 184Z', 'blue') +
          k.solid('M-60-19C-64-77 29-78 46-36L58 42Q3 75-44 53Z', 'coral', 8) +
          k.line('M-54-16Q-47-57 14-50Q32-50 37-27', '#fff5da', 10) +
          k.line('M-26-17H21M-23 0H25M-19 18H27', '#fff7db', 8),
        { angle: -14 + 9 * u }
      )
  ),
  kierownica: scene(
    'sky',
    (k, t, p) => box(k, 240, 242, 431, 154, 36, 'steel', 5) + p('wheelHandle', 236, 168, 1.82)
  ),
  kask: scene('mint', (k, t) => k.shadow(231, 304, 168) + ridingHelmet(k, t)),
  biletomat: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(231, 310, 147) +
      k.at(217, 165, ticketMachine(k, t, p), { scale: 1.8 }) +
      p('coin', 362, 191 - 42 * u, 0.69)
  ),
  ulgowy: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 304, 189) +
      p('student', 124, 175, 1.37, 0, 'glad') +
      p('fareTicket', 303, 201, 1.56, 6) +
      p('percent', 337, 125 - 27 * u, 0.87)
  ),
};
