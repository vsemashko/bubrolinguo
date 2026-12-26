import { friend, portrait } from '../people/actors.mjs';
import { bed } from '../everyday/furniture.mjs';
import { key } from '../city/things.mjs';
import { cash } from '../city/cash.mjs';
import { calendar } from '../city/paper.mjs';
import { trip } from '../first/trip.mjs';
import { things } from '../first/things.mjs';
import { card, sparkle, both, repeat } from './common.mjs';
import { ridge, tree, fir, hills, cabin } from './scenery.mjs';
import { passport } from './transit.mjs';
import { fire } from './rescue.mjs';

export function bell(k, x, y, scale, t) {
  const ring = k.shake(t, 0.25, 0.58, 4);
  return k.at(
    x,
    y,
    k.path(k.pill(0, -8, 126, 21, 8), 'navy') +
      k.at(
        0,
        -19,
        k.line('M0-67v22', 'wood', 12) +
          k.oval(0, -66, 16, 8, 'navy') +
          k.path('M-54-4C-51-72 51-72 54-4Z', 'gold') +
          k.line('M-50-6H50', '#b76522', 10) +
          k.line('M-34-22Q-29-33-15-37', '#fff3ad', 8),
        { angle: 9 * ring }
      ) +
      k.burst(0, -36, 65, k.span(t, 0.21, 0.6), {
        count: 6,
        width: 8,
        from: -0.19,
        to: 0.19,
        tone: 'orange',
      }),
    { scale }
  );
}

function packs(k, t) {
  const fold = k.hold(t, 0.1, 0.49, 0.72, 0.95);
  return (
    k.shadow(236, 294, 179) +
    k.solid(k.pill(235, 174, 293, 194, 30), 'navy', 10) +
    k.path(k.pill(230, 170, 269, 166, 19), 'sky') +
    k.at(227, 80 + 104 * fold, things.shirt(k, t, 'coral'), {
      angle: 21 - 18 * fold,
      scale: 0.69,
    }) +
    k.at(299, 106 + 103 * fold, things.shoe(k, t), { scale: 0.65, angle: -62 + 39 * fold }) +
    k.path(k.pill(233, 257, 312, 87, 23), 'teal') +
    k.line('M92 233H358', '#daf3d8', 7) +
    k.line('M195 238V266H272V238', '#35435e', 15) +
    k.path(k.pill(134, 248, 20, 34, 6), 'gold') +
    k.path(k.pill(330, 248, 20, 34, 6), 'gold')
  );
}

function sleepingBag(k, t) {
  const pull = k.hold(t, 0.11, 0.43, 0.63, 0.94);
  return (
    k.moon(381, 80, 40) +
    fir(k, 74, 292, 0.79) +
    fir(k, 368, 264, 0.46) +
    k.shadow(218, 322, 166) +
    k.at(
      218,
      185,
      k.path(k.pill(0, -2, 173, 313, 78), '#225a65') +
        k.oval(0, -71, 72, 78, 'navy') +
        k.at(0, -77 + 23 * pull, portrait(k, t, 'bear', { mood: 'sleep' }), { scale: 0.7 }) +
        k.at(
          0,
          -19 * pull,
          k.path('M-86-45Q-12 1 77-41L84 101Q81 173 1 173Q-88 173-86 99Z', 'teal') +
            repeat(4, (i) => k.at(0, 39 * i, k.line('M-74-7Q-4 26 74-8', '#206578', 5))) +
            k.line('M8-22V149', '#ffca60', 6) +
            k.path(k.pill(8, -21, 14, 24, 4), 'gold')
        ),
      { angle: 25, scale: 0.91 }
    ) +
    k.zzz(286, 108, t, { size: 19, tone: 'paper' })
  );
}

function guestHouse(k, t) {
  return (
    hills(k) +
    tree(k, 405, 272, 0.72, k.swing(t) * 5) +
    tree(k, 68, 263, 0.56, -4 * k.swing(t)) +
    k.shadow(236, 308, 194) +
    k.path(k.pill(235, 198, 268, 203, 9), 'cream') +
    k.path('M69 118L124 48H352L405 118Z', 'red') +
    repeat(4, (i) =>
      k.at(
        143 + i * 64,
        155,
        k.path(k.pill(0, 0, 43, 60, 8), 'navy') +
          k.path(k.pill(0, 0, 36, 53, 4), 'sky') +
          k.line('M-16-2H16M0-25V24', 'paper', 4)
      )
    ) +
    k.path(k.pill(235, 253, 81, 93, 7), 'wood') +
    k.line('M235 212v87', 'cream', 5) +
    k.path('M110 192H360L379 217H92Z', 'teal') +
    both((s) =>
      k.at(
        237 + 87 * s,
        253,
        k.path(k.pill(0, 0, 41, 43, 5), 'sky') + k.line('M0-18V19M-20 1H20', 'navy', 4)
      )
    ) +
    k.at(
      234,
      84,
      k.path(k.pill(0, 0, 111, 40, 9), 'paper') +
        repeat(3, (i) => k.star((i - 1) * 32, 0, 13 + k.swing(t, 2, i / 3), 'gold'))
    )
  );
}

function counter(k, t, leave) {
  const x = leave ? 304 : 390;
  const shift = leave ? 68 * k.ramp(t, 0.64, 0.96) : 0;
  const visibility = leave ? k.hold(t, 0, 0.12, 0.82, 1) : 1;
  const slide = k.ramp(t, 0.17, 0.69);
  const reach = k.hold(t, 0.04, 0.19, 0.7, 0.88);
  const keyX = k.lerp(165, x - 91, leave ? 1 - slide : slide);
  return (
    (leave
      ? k.path('M286 283V112A86 86 0 0 1 458 112V283Z', 'wood') +
        k.path('M298 279V112A74 74 0 0 1 446 112V279Z', 'sky') +
        k.sun(383, 84, 23, t) +
        k.path('M298 238Q368 184 446 213V280H298Z', 'leaf') +
        k.path('M408 122L454 105V286L408 271Z', 'wood') +
        k.line('M414 129V258L444 269', '#ffcc95', 5) +
        k.oval(419, 199, 7, 7, 'gold') +
        k.clock(81, 53, 32, { hour: 10, minute: 0 })
      : k.path(k.pill(82, 50, 123, 49, 10), 'wood') +
        repeat(3, (i) => k.star(46 + i * 36, 49, 16, 'gold'))) +
    friend(k, t, 'cat', 86, 278, 179, {
      coat: 'teal',
      mood: 'smile',
      look: [1, 0.4],
      accessory: 'bow',
      paws: [
        [-67, -76],
        [71 + 47 * reach, -80 - 46 * reach],
      ],
    }) +
    k.at(
      shift,
      0,
      friend(k, t, 'fox', x, leave ? 304 : 286, leave ? 214 : 197, {
        coat: 'blue',
        mood: 'talk',
        shadow: leave ? 1 : 0,
        look: [-1 + shift / 34, 0.5],
        foot: shift * 0.47,
        paws: [
          [-68 - 31 * reach, -86 - 56 * reach],
          [74, -79],
        ],
      }),
      { opacity: visibility }
    ) +
    k.path(k.pill(leave ? 88 : 233, 266, leave ? 226 : 518, 100, 7), 'wood') +
    k.line(leave ? 'M0 217H203' : 'M0 217H480', '#ffdda3', 15) +
    bell(k, 44, 224, 0.42, t) +
    k.at(leave ? 389 + shift * 0.49 : 330, 275, trip.suitcase(k, t, 'teal'), {
      scale: 0.67,
      angle: -shift * 0.22,
      opacity: visibility,
    }) +
    k.at(keyX, 192 - 56 * k.beat(t, 0.15, 0.71), key(k, t), {
      scale: 0.74,
      angle: 19,
      opacity: k.hold(t, 0.08, 0.19, 0.71, 0.83),
    }) +
    k.arrow(leave ? 270 : 181, 66, leave ? 151 : 315, 66, {
      tone: leave ? 'coral' : 'teal',
      width: 14,
    }) +
    (leave
      ? k.path(
          'M116 214H177V274L169 266L160 274L151 266L142 274L133 266L124 274L116 266Z',
          'paper'
        ) + k.line('M128 228H164M128 239H151M128 253H162', '#a88171', 5)
      : k.at(152, 267, passport(k, t), { scale: 0.49, angle: 12 }))
  );
}

export const lodging = {
  nocleg: card(
    'night',
    (k, t) =>
      k.moon(394, 72, 36) +
      bed(k, 232, 321, 0.86, 0.96, 'teal') +
      k.zzz(301, 112, t, { size: 25, tone: 'paper' }),
    0.39
  ),
  zarezerwować: card(
    'sky',
    (k, t) =>
      k.at(146, 122, calendar(k, t, 21), { scale: 1.18, angle: -8 }) +
      bed(k, 327, 283, 0.65, 1, 'plum') +
      k.at(
        141,
        253,
        k.oval(0, 0, 58, 58, 'leaf') + k.check(0, 0, 41, '#ffffff', k.ramp(t, 0.1, 0.31)),
        { scale: k.hold(t, 0.1, 0.36, 0.78, 0.96) }
      ),
    0.48
  ),
  bagaż: card(
    'mint',
    (k, t) =>
      k.shadow(231, 302, 201) +
      k.at(180, 170, trip.suitcase(k, t, 'coral'), { scale: 1.47, angle: 5 * k.swing(t, 2) }) +
      k.at(337, 214, trip.bag(k, t, 'teal'), { scale: 1.04, angle: 6 * k.swing(t) }),
    0.32
  ),
  pamiątka: card(
    'butter',
    (k, t) =>
      k.shadow(234, 309, 146) +
      k.oval(236, 151, 121, 121, '#7ec5e7') +
      k.oval(234, 148, 114, 115, '#d7f0f9') +
      k.at(233, 159, trip.castle(k, t), { scale: 0.94 }) +
      k.line('M140 123Q153 79 183 69M197 61l7-1', '#fffffc', 9) +
      k.clip(k.disc(236, 150, 113), k.snow(t, { count: 27, ground: 270 })) +
      k.solid(k.pill(237, 272, 228, 62, 18), 'wood', 9) +
      k.heart(237, 272, 22, 'red'),
    0.46
  ),
  'spakować się': card('lilac', packs, 0.26),
  plecak: card(
    'peach',
    (k, t) =>
      k.shadow(233, 297, 159) +
      k.at(234, 162, trip.backpack(k, t), { scale: 1.42, angle: 5 * k.swing(t, 2) }) +
      sparkle(k, 346, 133, t),
    0.4
  ),
  namiot: card(
    'night',
    (k, t) =>
      k.moon(91, 86, 33) +
      hills(k, '#52658d', 'pine') +
      fir(k, 409, 249, 0.74) +
      k.at(218, 183, trip.tent(k, t, 'teal'), { scale: 1.52 }) +
      fire(k, 389, 305, 0.4, t),
    0.35,
    4400,
    0
  ),
  wypożyczyć: card(
    'sky',
    (k, t) =>
      k.shadow(242, 301, 174) +
      k.at(241, 218, trip.bike(k, t), { scale: 1.23 }) +
      k.at(132, 75, cash(k, t), { scale: 0.58, angle: -8 }) +
      k.arrow(191, 83, 345, 83, {
        width: 10,
        tone: 'coral',
        grow: k.hold(t, 0.04, 0.32, 0.78, 0.96),
      }) +
      k.arrow(350, 323, 125, 323, {
        width: 10,
        tone: 'blue',
        grow: k.hold(t, 0.29, 0.55, 0.8, 0.99),
      }),
    0.57
  ),
  schronisko: card(
    'dusk',
    (k, t) =>
      ridge(k, '#665687') +
      hills(k, '#648783', 'pine') +
      fir(k, 404, 255, 0.77) +
      fir(k, 71, 255, 0.52) +
      cabin(k, 234, 296, 1.04, { glass: 'gold', snow: true, wall: 'wood' }) +
      k.puff(288, 103, 23, t),
    0.43,
    4800,
    0
  ),
  śpiwór: card('night', sleepingBag, 0.43),
  pensjonat: card('sky', guestHouse, 0.31, 5500, 0),
  recepcja: card(
    'peach',
    (k, t) =>
      friend(k, t, 'fox', 178, 314, 271, { coat: 'teal', accessory: 'bow', mood: 'smile' }) +
      k.path('M0 221H480V360H0Z', 'wood') +
      k.line('M0 229H480', '#ffcf85', 18) +
      bell(k, 355, 232, 1.06, t) +
      k.at(174, 280, key(k, t), { scale: 0.67, angle: 40 }),
    0.43
  ),
  'zameldować się': card('mint', (k, t) => counter(k, t, false), 0.46),
  'wymeldować się': card('lilac', (k, t) => counter(k, t, true), 0.46),
};
