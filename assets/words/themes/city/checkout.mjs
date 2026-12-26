import { scene, detail, send } from './stage.mjs';
import { box, badge, times, seal, tick, glint } from './paint.mjs';
import { rule } from './paper.mjs';
import { screen } from './things.mjs';
import { barcode } from './post.mjs';
import { desk } from './work.mjs';

function tapToPay(k, t, p, u) {
  const wrist = 92 + 37 * u;
  const strap =
    box(k, 0, 0, 74, 237, 17, 'wine', 4) +
    box(k, 0, 0, 112, 128, 26, 'steel', 5) +
    box(k, 0, 0, 96, 110, 22, 'navy') +
    box(k, 57, 0, 9, 26, 4, 'navy') +
    p('card', 0, 1, 0.49, -8) +
    k.line('M-29-39H0', '#d3f0ff', 5);
  return (
    k.shadow(242, 309, 212) +
    p('terminal', 357, 179, 1.52, 6) +
    k.at(wrist, 176, strap, { angle: -14 }) +
    times(3, (i) =>
      k.line(
        k.d`M${204 + 17 * i} ${136 - 10 * i}q${14 + 6 * i} ${20 + 10 * i} 0 ${41 + 20 * i}`,
        'teal',
        8,
        tick(k, t, 0.06 * i, 0.23 + 0.08 * i)
      )
    )
  );
}

function shoppingBag(k, t, p, u) {
  const body =
    'M-129-22L-93-60V-111Q-91-132-73-132H-57Q-42-132-42-112V-79C-42-52 42-52 42-79V-112Q42-132 57-132H73Q92-132 93-111V-60L129-22L112 104Q0 124-112 104Z';
  return (
    k.shadow(240, 307, 159) +
    k.at(
      240,
      184,
      k.path('M-125-26Q0-83 125-26L105 95H-105Z', 'blue') +
        p('apple', -31, -24 - 13 * u, 0.92, 9) +
        p('apple', 49, -26, 0.77, -17, 'leaf') +
        k.path(body, 'sky', 0.9) +
        k.line('M-111-10l26 96M103-17L78 91M-73-115V-74M68-112V-74', '#f9ffff', 8, 0.76) +
        k.line('M-88 89L-84 55M78 90L92 62', '#518fc3', 5, 0.7) +
        k.path('M-39 61Q-41 0 42-2Q42 51-39 61Z', 'pine') +
        k.line('M-46 65L21 18', '#d8fa92', 7),
      { angle: 4 * k.swing(t) }
    )
  );
}

export const checkout = {
  'kasa samoobsługowa': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 319, 197) +
      box(k, 192, 251, 256, 110, 14, 'navy', 6) +
      box(k, 190, 258, 147, 46, 8, 'teal') +
      k.at(
        189,
        124,
        screen(
          k,
          t,
          p('apple', -30, -6, 0.44) +
            k.write('5', 37, -10, 28, 'navy') +
            rule(k, 0, 20, 51, 'teal', 6)
        ),
        { scale: 1.47 }
      ) +
      p('terminal', 373, 200, 0.98, 7) +
      p('apple', 120 + 78 * u, 215, 0.53) +
      rule(k, 126, 265, 131, '#fb8480', 5)
  ),
  'czy mogę zapłacić kartą': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(236, 301, 199) +
      p('bear', 120, 177, 1.47, 6, {
        action: 'talk',
        paws: [
          [-40, 47],
          [58, 39],
        ],
        hold: p('card', 67, 30, 0.59, 7),
      }) +
      k.speech(310, 92, 145, 124, k.write('?', 1, 0, 66, 'navy'), { to: [190, 154] }) +
      p('terminal', 361, 222 - 8 * u, 1.17, 6)
  ),
  'zapłacę gotówką': scene(
    'mint',
    (k, t, p, u) =>
      p('cashier', 332, 148, 1.44, -8, 'left') +
      desk(k, 'wood', 398) +
      p('cash', 111 + 49 * u, 183, 1.32, 8) +
      k.hand(42 + 48 * u, 206, 93, { pose: 'grab', angle: 55, whose: 'rudek' }) +
      p('coin', 299, 224, 0.55, 0, '2')
  ),
  'płatność zbliżeniowa': scene('sky', tapToPay),
  'przyłożyć kartę': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(233, 306, 160) +
      p('terminal', 154, 166, 1.72, -4) +
      p('card', 364 - 103 * u, 158 + 32 * u, 1.31, -8) +
      k.hand(422 - 108 * u, 178 + 32 * u, 103, { whose: 'profesor', pose: 'grab', angle: -69 }) +
      k.burst(148, 103, 63, k.span(t, 0.26, 0.74), { tone: 'teal' })
  ),
  'mam swoją torbę': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(214, 307, 180) +
      p('rabbit', 142, 161, 1.53, 0, 'show') +
      p('apple', 324, 151 - 28 * u, 0.72) +
      p('bag', 320, 222, 1.36, -6, 'teal') +
      k.check(388, 89, 29, 'leaf', u)
  ),
  'poproszę paragon': scene(
    'butter',
    (k, t, p, u) =>
      p('cashier', 127, 153, 1.32, 4, 'talk') +
      desk(k, 'teal', 401) +
      p('receipt', 227 + 75 * u, 169, 1.44, 11) +
      k.hand(352 + 80 * (1 - u), 254, 91, { pose: 'grab', angle: -42, whose: 'rudek' })
  ),
  kasjer: scene(
    'sky',
    (k, t, p, u) =>
      p('cashier', 158, 144, 1.39, 0, {
        action: 'glad',
        paws: [
          [-39, 49],
          [51, 52],
        ],
      }) +
      desk(k, 'teal', 400) +
      p('terminal', 359, 162, 1.12) +
      p('apple', 238, 195, 0.55) +
      k.at(133, 215, p('scanner', 0, 0, 0.72, 5), { sx: -1 }) +
      k.line('M168 211L207 208', 'red', 6, u) +
      k.oval(111, 225, 16, 16, 'cream')
  ),
  skaner: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(239, 291, 164) +
      p('scanner', 271, 157, 1.76, 3 * k.swing(t)) +
      k.at(138, 259, barcode(k, 0, 0, 146), { angle: -9 }) +
      k.line('M151 172L99 229M155 175L184 220', 'coral', 4, u)
  ),
  banknot: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(222, 292, 181) + p('cash', 235, 164, 2.38, -8 + 3 * u) + glint(k, t, 103, 143, 17)
  ),
  reklamówka: scene('lilac', shoppingBag),
  'zeskanować kod kreskowy': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(235, 303, 183) +
      p('parcel', 170, 187, 1.5, -4) +
      k.at(143, 216, barcode(k, 0, 0, 143), { angle: 3 }) +
      p('scanner', 361, 109 + 15 * u, 1.1, 8) +
      k.line(k.d`M306 127L202 ${190 + 42 * u}H85`, 'red', 5, u) +
      p('check', 346, 245, 0.76 * tick(k, t, 0.35, 0.57))
  ),
  anulować: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(231, 309, 179) +
      p('receipt', 141, 156, 1.65, -9) +
      p('terminal', 339, 175, 1.46, 7, 'void') +
      k.at(141, 156, k.line('M-65-34H65', 'red', 8, u), { angle: -9 })
  ),
  'karta stałego klienta': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(236, 301, 181) +
      p('card', 225, 169, 2.07, -8, 'plum') +
      k.at(
        247,
        175,
        box(k, -8, 0, 216, 63, 8, 'paper') +
          times(5, (i) =>
            seal(k, -89 + i * 41, 0, 17 * tick(k, t, 0.05 * i, 0.2 + 0.05 * i), 'orange')
          ),
        { angle: -8 }
      ) +
      p('gift', 367, 220, 0.78, 7 + 5 * u)
  ),
  'na półce była inna cena': scene(
    'peach',
    (k, t, p, u) =>
      box(k, 159, 168, 263, 18, 4, 'wood', 5) +
      p('apple', 132, 103, 0.84, -4) +
      p('label', 155, 205, 0.73, 3, '5') +
      p('receipt', 347, 176, 1.5, 7, '9') +
      k.line('M224 197h46M224 213h46M263 184l-30 43', 'red', 6, u)
  ),
  'dowód zakupu': detail('mint', 'receipt', 'check', { size: 1.74, x: 319, y: 210, scale: 1.14 }),
  'złożyć reklamację': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(235, 303, 175) +
      p('form', 156, 177, 1.64, -5) +
      p('parcel', 324, 214, 1.23, 9) +
      k.line('M325 153l-17 42l28 11l-20 41', 'wine', 7) +
      badge(k, 329, 88, 41, 'red', k.write('!', 0, 0, 44, 'paper')) +
      glint(k, t, 310, 64, 11 * u)
  ),
  'zwrócić towar': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(235, 297, 188) +
      p('shop', 137, 187, 1.36) +
      p('bag', 378 - 51 * u, 201, 1.19, 7) +
      k.arrow(364, 97, 195, 77, { bend: -53, width: 11, grow: u })
  ),
  'czy mogę to wymienić': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(239, 299, 184) +
      p('bag', 121, 191, 1.21, -6) +
      p('bag', 357, 191, 1.21, 6, 'blue') +
      p('question', 238, 76, 0.65) +
      k.arrow(186, 159, 286, 159, { bend: 37, grow: u, width: 8 }) +
      k.arrow(291, 232, 189, 232, { tone: 'blue', grow: u, bend: 37, width: 8 })
  ),
  'zwrot na kartę': send('sky', 'shop', 'card', 'coin', { right: 1.26, size: 0.72 }),
};
