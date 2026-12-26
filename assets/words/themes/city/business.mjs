import { scene } from './stage.mjs';
import { box, badge, seal, times, heart, glint } from './paint.mjs';
import { rule, page } from './paper.mjs';
import { desk } from './work.mjs';

export function movingVan(k, t) {
  return (
    k.path('M-12-19H48L75 11V42H-12Z', 'coral') +
    k.path('M28-11H44L64 11H28Z', 'sky') +
    box(k, -28, -2, 103, 87, 9, 'teal', 5) +
    box(k, 0, 40, 164, 10, 5, 'navy') +
    k.oval(66, 28, 5, 5, '#fff7b2') +
    [-46, 47]
      .map(
        (x) =>
          k.oval(x, 48, 18, 18, 'navy') +
          k.oval(x, 48, 10, 10, 'steel') +
          k.at(x, 48, k.line('M-6 0H6M0-6V6', 'navy', 3), { angle: 720 * t })
      )
      .join('') +
    k.arrow(-56, -6, 0, -6, { tone: 'paper', width: 8 })
  );
}

export function megaphone(k, t, tone = 'coral') {
  return k.at(
    0,
    0,
    k.path('M-46 5L-34 61Q-24 72-13 59L-22 0Z', 'navy') +
      box(k, -43, 0, 58, 50, 12, 'teal', 5) +
      k.path('M-39-22L37-59V59L-39 22Z', tone) +
      k.line('M-24-17L29-43', '#fff8d5', 6, 0.82) +
      k.oval(36, 0, 19, 59, 'paper') +
      k.oval(38, 0, 14, 49, k.ink(tone)) +
      k.oval(32, 0, 8, 19, 'gold') +
      times(3, (i) =>
        k.at(60, 0, k.line('M0 0h19', '#da8b1a', 7, 0.65 + 0.33 * k.swing(t, 4, i / 3)), {
          angle: (i - 1) * 51,
        })
      ),
    { angle: -16 + 3 * k.swing(t, 4) }
  );
}

export function stall(k, t, inside) {
  return (
    box(k, 0, 12, 123, 110, 5, 'wood', 4) +
    box(k, 0, -5, 107, 66, 2, 'navy') +
    times(7, (i) =>
      k.at((i - 3) * 20, -37, k.path('M-8-27H8L10 0Q0 17-10 0Z', i % 2 ? 'paper' : 'teal'))
    ) +
    inside +
    box(k, 0, 28, 142, 12, 5, 'cream', 4) +
    seal(k, 0, 50, 13 + 2 * k.swing(t), 'gold')
  );
}

function wash(k, t, p, u) {
  const brush = (x, phase) =>
    k.at(
      x,
      179,
      box(k, 0, 0, 24, 222, 10, 'navy') +
        times(12, (i) =>
          box(
            k,
            5 * k.swing(t, 4, i / 8 + phase),
            -86 + i * 16,
            70,
            19,
            8,
            i % 2 ? 'teal' : 'blue',
            2
          )
        )
    );
  return (
    k.shadow(240, 286, 210) +
    box(k, 235, 174, 372, 205, 20, 'sky') +
    k.line('M55 271V60H425V271', 'navy', 25) +
    box(k, 240, 64, 412, 60, 21, 'teal', 5) +
    times(4, (i) =>
      k.at(
        139 + i * 64,
        99,
        box(k, 0, 0, 31, 16, 6, 'navy') +
          k.line(
            k.d`M-8 12l-27 ${42 + 15 * u}M0 12v${57 + 7 * u}M8 12l21 ${54 - 5 * u}`,
            '#f3ffff',
            4,
            0.86
          )
      )
    ) +
    p('car', 237, 222, 1.31) +
    brush(87 + 15 * u, 0) +
    brush(393 - 15 * u, 0.25) +
    times(10, (i) =>
      k.oval(
        151 + i * 16,
        186 + 5 * k.swing(t, 2, i / 6) - 22 * Math.sin((i / 9) * Math.PI),
        10 + (i % 4) * 3,
        11 + (i % 4) * 3,
        '#f4fcff',
        0.88
      )
    ) +
    p('coin', 230 + 12 * u, 56, 0.55) +
    glint(k, t, 323, 193, 21) +
    glint(k, t, 142, 134, 14)
  );
}

export const business = {
  przedsiębiorca: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(226, 299, 178) +
      p('shop', 149, 179, 1.58) +
      p('fox', 321, 191, 1.29, -3, 'wave') +
      p('briefcase', 251, 247 - 10 * u, 0.79)
  ),
  działalność: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(242, 303, 185) +
      p('shop', 260, 171, 1.83) +
      p('gear', 115, 204, 1.1, 0, 'blue') +
      p('coin', 362, 119 - 32 * u, 0.79)
  ),
  faktura: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(220, 314, 162) +
      k.at(
        165,
        165,
        page(
          k,
          p('shop', -26, -40, 0.28) +
            rule(k, 2, -44, 32, 'navy') +
            rule(k, 2, -31, 39) +
            times(3, (i) => rule(k, -42, -6 + 15 * i, 43) + rule(k, 12, -6 + 15 * i, 28, 'blue')) +
            rule(k, -43, 35, 84, 'teal', 2.4) +
            k.write('125', 11, 51, 19, 'navy')
        ),
        { scale: 1.75, angle: -6 }
      ) +
      p('calculator', 337, 216, 1.12, -6 + 13 * u, '125')
  ),
  zysk: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 300, 156) +
      p('chart', 187, 160, 1.54, -6) +
      p('cashbag', 328, 213, 1.12) +
      badge(k, 347, 92, 42, 'leaf', k.write('+', 0, 0, 39, 'paper')) +
      p('coin', 286, 106 - 39 * u, 0.42 * u)
  ),
  strata: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(245, 302, 169) +
      p('loss', 277, 145, 1.62, 5) +
      p('emptyWallet', 165, 224, 1.26, -6) +
      badge(k, 122, 107, 40, 'red', k.write('-', 0, 0, 44, 'paper')) +
      k.oval(245, 209 + 57 * u, 9, 13, 'sky')
  ),
  konkurencja: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(236, 307, 202) +
      p('shop', 116, 214 + 4 * k.swing(t, 2), 1.2) +
      k.at(362, 214 - 4 * k.swing(t, 2), stall(k, t, p('hot', 0, 5, 0.3)), { scale: 1.2 }) +
      p('trophy', 239, 103 - 12 * u, 0.83) +
      k.arrow(112, 121, 174, 85, { width: 8, tone: 'coral' }) +
      k.arrow(366, 119, 302, 85, { width: 8, tone: 'teal' })
  ),
  rynek: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(235, 298, 210) +
      p('tower', 144, 141, 1.13) +
      p('house', 334, 163, 1.21) +
      k.at(133, 222, stall(k, t, p('gift', -17, 1, 0.29) + p('gift', 23, 2, 0.28, 0, 'pink')), {
        scale: 1.13,
      }) +
      k.at(343, 222, stall(k, t, p('bills', 0, 3, 0.48)), { scale: 1.12 }) +
      p('coin', 230 + 12 * u, 132, 0.55)
  ),
  produkować: scene('mint', (k, t, p) => {
    const pieces = times(4, (i) => {
      const f = (t + i / 4) % 1;
      return p('parcel', 158 + 288 * f, 241, 0.51 * k.hold(f, 0, 0.08, 0.87, 1));
    });
    return (
      p('factory', 185, 159, 1.64) +
      box(k, 279, 287, 374, 34, 15, 'navy', 5) +
      times(8, (i) => k.oval(127 + 43 * i, 287, 10, 10, 'steel')) +
      pieces +
      p('gear', 100, 224, 0.83, 0, 'orange')
    );
  }),
  reklama: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(232, 303, 166) +
      k.line('M142 174V304M299 174V304', 'navy', 17) +
      box(k, 213, 134, 286, 174, 19, 'paper', 7) +
      p('bag', 188, 129, 1.11, 9) +
      p('label', 282, 81, 0.64, 3, '29') +
      k.at(315, 219, megaphone(k, t), { scale: 1.19, angle: 8 * u })
  ),
  negocjować: scene(
    'peach',
    (k, t, p, u) =>
      p('fox', 111, 164, 1.21, 6, 'talk') +
      p('bear', 366, 164, 1.19, -5, 'left') +
      desk(k, 'wood', 411) +
      k.speech(161, 60, 106, 65, k.write('80', 0, 0, 33, 'navy'), { to: [126, 101] }) +
      k.speech(316, 60, 109, 66, k.write('50', 0, 0, 33, 'teal'), { to: [354, 106] }) +
      p('label', 238, 200, 0.91, 8 * k.swing(t, 2), '65') +
      glint(k, t, 299, 159, 12 * u)
  ),
  ryzyko: scene('rose', (k, t, p, u) => {
    const angle = 11 * k.swing(t, 2);
    return (
      k.shadow(235, 293, 163) +
      k.path('M171 298L236 207L302 298Z', 'navy') +
      k.at(
        236,
        208,
        k.line('M-160 0H160', 'wood', 16) +
          p('cashbag', -97, -68, 0.84) +
          badge(k, 105, -58, 48, 'red', k.write('!', 0, 0, 49, 'paper')),
        { angle }
      ) +
      k.oval(236, 218, 12, 12, 'gold') +
      glint(k, t, 238, 215, 7 * u)
    );
  }),
  ryzykować: scene(
    'dusk',
    (k, t, p, u) =>
      k.path('M0 226L132 211L161 360H0ZM480 222L347 217L325 360H480Z', 'wood') +
      k.line('M122 219Q243 249 360 224', 'navy', 7) +
      p('rabbit', 160 + 117 * u, 152 + 5 * k.swing(t, 2), 0.98, 7 * k.swing(t, 2), 'show') +
      p('coin', 400, 179, 0.64, 0, 'star') +
      k.write('!', 241, 299, 48, 'cream')
  ),
  gospodarka: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(231, 310, 209) +
      p('factory', 110, 219, 1.12) +
      p('bank', 343, 205, 1.18) +
      p('savings', 228, 236, 1.17) +
      k.arrow(74, 126, 384, 57, { width: 11, tone: 'leaf', bend: 47, grow: u })
  ),
  dostawca: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(246, 302, 197) +
      k.at(329, 190, movingVan(k, t), { scale: 1.57 }) +
      p('courier', 137 + 6 * u, 164, 1.64, -3, {
        paws: [
          [-41, 51],
          [41, 52],
        ],
        hold: p('parcel', 0, 51, 0.59),
      })
  ),
  warunek: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(219, 303, 191) +
      p('list', 139, 171, 1.47, -5) +
      k.door(355, 300, 220, { open: u }) +
      k.arrow(209, 170, 306, 170, { width: 11, tone: 'pine', grow: u })
  ),
  branża: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(243, 303, 194) +
      p('factory', 111, 217, 1.09) +
      p('tower', 246, 181, 1.18) +
      p('shop', 368, 222, 1.12) +
      p('gear', 176, 97 - 13 * u, 0.84, 0, 'orange')
  ),
  usługa: scene('sky', wash),
  marka: scene(
    'mint',
    (k, t, p) =>
      k.shadow(230, 309, 178) +
      p('bag', 175, 177, 1.75, -7, 'teal') +
      p('bag', 343, 210, 1.13, 10, 'plum') +
      badge(k, 328, 94, 58, 'coral', heart(k, 0, 0, 34, 'paper')) +
      k.burst(330, 95, 58, k.span(t, 0.16, 0.71), { width: 7, tone: 'orange' })
  ),
  zbankrutować: scene(
    'dusk',
    (k, t, p, u) =>
      k.shadow(228, 305, 175) +
      p('shop', 174, 174, 1.69) +
      k.line('M75 132L251 250M79 244L243 125', 'wood', 18, u) +
      p('loss', 337, 140, 1.1, 6) +
      p('emptyWallet', 322, 252, 1.02, -8)
  ),
};
