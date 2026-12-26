import { scene } from './stage.mjs';
import { box, badge, times, glint } from './paint.mjs';
import { rule, page } from './paper.mjs';

function dripping(k, t, p, tap) {
  const u = (t + 0.08) % 1;
  const start = tap ? 197 : 169;
  const x = tap ? 309 : 239;
  return (
    (tap ? p('tap', 207, 141, 1.83) : p('pipe', 239, 111, 1.96)) +
    k.oval(x, 300, 88, 15, '#47b1d5', 0.66) +
    k.oval(x, 296, 62, 7, '#adebff', 0.87) +
    p(
      'droplet',
      x,
      start + (302 - start) * u * u,
      0.42 * k.hold(u, 0, 0.29, 0.93, 1),
      2 * k.swing(t)
    ) +
    k.at(x, 296, k.oval(0, 0, 86, 13, '#dbfeff') + k.oval(0, 0, 71, 10, '#4ba2d8'), {
      scale: 0.33 + u,
      opacity: 1 - k.ramp(u, 0.02, 0.41),
    })
  );
}

export const rent = {
  'czy ogłoszenie jest aktualne': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(217, 302, 158) +
      k.at(
        191,
        169,
        page(k, p('house', 0, -21, 0.51) + rule(k, -36, 31, 76) + rule(k, -36, 49, 49)),
        { scale: 1.75, angle: -6 }
      ) +
      p('timer', 337, 188, 1.24) +
      p('question', 355, 89 - 12 * u, 0.68)
  ),
  wynajem: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 312, 169) +
      p('house', 181, 159, 1.72) +
      p('key', 295 + 19 * u, 216, 1.51, 7) +
      p('cash', 326, 107, 1.07, 8)
  ),
  'kiedy można obejrzeć mieszkanie': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(232, 303, 168) +
      p('tower', 145, 170, 1.57) +
      p('monthly', 306, 215, 1.35, 7) +
      p('magnifier', 288 - 73 * u, 123, 1.08, -7) +
      k.write('?', 370, 92 - 17 * u, 54, 'navy')
  ),
  metraż: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(225, 302, 182) +
      p('floorPlan', 207, 153, 1.76, -6) +
      p('ruler', 265, 246, 1.76, -7) +
      k.arrow(138, 294, 380, 272, { width: 8, grow: u })
  ),
  'bez pośredników': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(238, 305, 204) +
      p('house', 241, 105, 1.05) +
      p('rabbit', 111, 195, 1.25, 4, {
        action: 'glad',
        paws: [
          [-42, 56],
          [57 + 18 * u, 33],
        ],
      }) +
      p('fox', 371, 195, 1.25, -4, {
        action: 'left',
        paws: [
          [-62 - 13 * u, 34],
          [49, 47],
        ],
      }) +
      p('key', 206 + 34 * u, 235, 0.79, 22 + 8 * u)
  ),
  'wolne od zaraz': scene(
    'mint',
    (k, t, p, u) =>
      k.door(166, 312, 275, { open: u }) +
      p('suitcase', 309, 201, 1.25, 8) +
      p('check', 369, 115, 0.93 * u)
  ),
  'ile wynosi kaucja': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(225, 292, 184) +
      p('house', 140, 149, 1.34) +
      p('padlock', 257, 209, 1.07, -8) +
      p('savings', 349, 223, 1.07) +
      p('question', 330, 90 - 8 * u, 0.91)
  ),
  'umowa najmu': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(225, 309, 170) +
      p('house', 313, 155, 1.51) +
      p('document', 167, 171, 1.68, -7) +
      p('key', 304 - 8 * u, 243, 1.13, 8)
  ),
  'co jest wliczone w cenę': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(242, 312, 175) +
      p('label', 155, 163, 1.36, -7, '75') +
      p('droplet', 315, 104, 0.64) +
      p('bolt', 391, 122, 0.7) +
      p('house', 341, 236, 0.96) +
      p('question', 215, 247, 0.74 * u)
  ),
  'czynsz administracyjny': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(241, 317, 173) +
      p('tower', 158, 169, 1.78) +
      p('receipt', 338, 172, 1.35, 9, '240') +
      p('coin', 225, 251 - 13 * u, 0.91)
  ),
  'opłaty za media': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(223, 301, 155) +
      p('receipt', 236, 170, 1.62, 0, '75') +
      p('droplet', 94, 171 + 8 * k.swing(t), 0.96) +
      p('bolt', 372, 138 - 14 * u, 1.04) +
      p('stack', 337, 260, 0.93)
  ),
  zaliczka: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(238, 305, 203) +
      p('house', 359, 181, 1.16) +
      p('bills', 118, 182, 1.13, -6) +
      p('cash', 125 + 124 * u, 146 - 67 * u, 0.86, 5) +
      box(k, 238, 285, 227, 35, 13, 'navy', 3) +
      box(k, 163, 285, 58, 21, 7, 'leaf') +
      k.line('M209 275v19M266 275v19M322 275v19', '#acb4c6', 4)
  ),
  wodomierz: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(213, 303, 160) + p('meter', 216, 175, 1.94) + p('droplet', 368, 225 - 10 * u, 0.94)
  ),
  'spisać stan licznika': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(234, 307, 186) +
      p('meter', 137, 141, 1.24) +
      p('notebook', 303, 206, 1.37, 7) +
      box(k, 307, 210, 101, 32, 5, 'cream') +
      k.write('0348', 305, 210, 23, 'navy') +
      p('pen', 345 + 52 * u, 143, 1.04, 30)
  ),
  'zgłosić usterkę': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(219, 303, 178) +
      p('pipe', 151, 156, 1.46) +
      p('droplet', 146, 238 + 20 * k.swing(t, 2), 0.48) +
      p('handle', 342, 192, 1.24) +
      badge(k, 328, 90, 42, 'red', k.write('!', 0, 0, 42, 'paper')) +
      glint(k, t, 281, 93, 13 * u)
  ),
  wyciek: scene('sky', (k, t, p) => dripping(k, t, p, false), 0.63, 3200),
  'cieknie kran': scene('mint', (k, t, p) => dripping(k, t, p, true), 0.63, 3300),
  'nie ma ciepłej wody': scene(
    'sky',
    (k, t, p, u) =>
      p('tap', 171, 140, 1.55) +
      p('droplet', 257, 244, 0.78) +
      times(3, (i) =>
        k.at(
          325 + i * 32,
          132 + 8 * k.swing(t, 2, i / 3),
          k.line('M0 49C-24 13 22-4 0-48', 'coral', 9)
        )
      ) +
      k.line('M306 195L407 64', 'wine', 15, u) +
      k.at(
        258,
        248,
        times(3, (i) =>
          k.at(0, 0, k.line('M0-19V19M-6-15L0-10L6-15M-6 15L0 10L6 15', 'paper', 3.3), {
            angle: 60 * i,
          })
        )
      )
  ),
  'przedłużyć umowę': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(215, 313, 173) +
      p('document', 159, 163, 1.73, -7) +
      p('calendar', 328, 198, 1.37, 7, 31) +
      k.arrow(243, 115, 336, 81, { bend: 71, grow: u, width: 8, tone: 'teal' })
  ),
  'zwrot kaucji': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(234, 307, 185) +
      p('wallet', 124, 213, 1.18, -5) +
      p('house', 363, 205, 1.22) +
      p('cash', 359 - 173 * k.ramp(t, 0.12, 0.74), 117 - 39 * k.beat(t, 0.12, 0.74), 0.91 * u, -6) +
      k.arrow(303, 285, 214, 278, { bend: -31, width: 9, grow: u, tone: 'teal' })
  ),
};
