import { scene } from './stage.mjs';
import { box, badge, tick, seal, heart, passing } from './paint.mjs';
import { desk } from './work.mjs';
import { pet } from '../first/cast.mjs';

function vote(k, t, p) {
  const u = k.ramp(t, 0.12, 0.68);
  const y = 72 + 144 * u;
  const slip = box(k, 0, 0, 119, 108, 5, 'paper', 3) + k.check(0, -2, 32, 'leaf');
  return (
    k.shadow(236, 301, 174) +
    p('ballot', 234, 190, 1.56) +
    k.clip(
      'M0 0H480V135H0Z',
      k.at(234, y, slip, { angle: 7 - 6 * u, opacity: k.hold(t, 0, 0.1, 0.7, 0.89) })
    ) +
    k.hand(265 + 277 * (1 - tick(k, t, 0.05, 0.16)), Math.min(126, y - 46), 89, {
      pose: 'grab',
      whose: 'rudek',
      angle: -128,
    })
  );
}

function elections(k, t, p, u) {
  const poster = (x, name, tone, angle) =>
    k.at(
      x,
      139,
      box(k, 0, 0, 159, 196, 9, 'paper', 5) +
        box(k, 0, -12, 134, 139, 7, tone) +
        p(name, 0, -11, 0.82, 0, 'glad') +
        k.line('M-51 75H35', 'navy', 7),
      { angle }
    );
  return (
    k.shadow(240, 307, 168) +
    poster(120, 'bear', 'sky', -5) +
    poster(357, 'rabbit', 'pink', 5) +
    p('ballot', 239, 245, 0.94) +
    p('flag', 247, 101, 0.62) +
    k.at(235, 168 + 12 * u, box(k, 0, 0, 80, 54, 4, 'paper', 2) + k.check(0, 0, 17, 'leaf', u), {
      angle: -5,
    })
  );
}

function resident(k, t, p, u) {
  return (
    k.shadow(231, 308, 194) +
    box(k, 213, 167, 325, 276, 12, 'cream', 6) +
    box(k, 205, 158, 253, 222, 10, 'wood', 4) +
    box(k, 205, 158, 230, 200, 6, 'navy') +
    k.path(
      'M92 59H167Q133 155 108 191L141 256H92ZM318 59H247Q282 155 307 191L275 256H318Z',
      'teal'
    ) +
    p('mouse', 200, 175 - 5 * u, 1.24, 2, 'wave') +
    box(k, 204, 253, 291, 28, 8, 'paper', 6) +
    p('marker', 372, 100 - 9 * u, 0.93) +
    k.plant(346, 299, 104, { sway: k.swing(t) })
  );
}

function volunteer(k, t, p, u) {
  return (
    k.shadow(233, 306, 202) +
    k.at(349, 201, pet(k, t, 'dog'), { scale: 1.04 }) +
    k.line('M210 216Q264 319 345 224', 'wine', 7) +
    k.line('M318 225Q348 236 381 225', 'coral', 12) +
    badge(k, 350, 236, 10, 'gold') +
    p('rabbit', 129, 178, 1.49, 1, {
      action: 'glad',
      paws: [
        [-47, 48],
        [55, 25],
      ],
      hold: box(k, 0, 49, 42, 37, 8, 'paper') + heart(k, 0, 49, 14),
    }) +
    heart(k, 295, 91 - 8 * u, 33)
  );
}

function emptyPurse(k, t, p, u) {
  const flutter = k.at(
    329 + 48 * u,
    151 - 73 * u,
    [-1, 1]
      .map((s) =>
        k.at(s * 5, 0, k.oval(s * 8, -2, 12, 16, 'cream'), {
          angle: 27 * s * k.swing(t, 6),
          sx: 0.8 + 0.2 * k.swing(t, 6),
        })
      )
      .join('') + k.oval(0, 0, 5, 11, 'wine')
  );
  return (
    k.shadow(234, 302, 193) +
    p('mouse', 123, 181, 1.43, 0, 'worry') +
    k.at(
      328,
      222,
      k.path('M-96 6Q-79-46-53-54H61Q89-28 92 20Q97 72-3 75Q-106 76-96 6Z', 'wine') +
        k.oval(0, -33, 81, 44, 'gold') +
        k.oval(0, -33, 70, 34, '#492939') +
        k.oval(-12, -79, 14, 14, 'gold') +
        k.oval(13, 11, 14, 14, 'gold') +
        k.line('M-69 31Q-55 54-22 52', '#fa9583', 6),
      { angle: 8 * k.swing(t) }
    ) +
    k.line('M314 148l5-8M328 125l9-10M349 106l6-8', 'navy', 4, u) +
    flutter
  );
}

export const society = {
  społeczeństwo: scene(
    'mint',
    (k, t, p) =>
      k.shadow(239, 302, 210) +
      p('tower', 224, 129, 1.14) +
      p('house', 85, 163, 0.92) +
      p('shop', 372, 153, 1.06) +
      p('senior', 103, 241, 0.88, 4, 'glad') +
      p('fox', 232, 214, 1.13, -3, 'wave') +
      p('mouse', 345, 237, 0.93, 0, 'left')
  ),
  państwo: scene(
    'sky',
    (k, t, p) =>
      k.shadow(229, 304, 168) + p('bank', 212, 177, 1.59, 0, 'navy') + p('flag', 334, 145, 1.47)
  ),
  rząd: scene(
    'butter',
    (k, t, p, u) =>
      p('flag', 249, 83, 0.79) +
      p('clerk', 114, 180, 1.04) +
      p('chief', 232, 144, 1.24, 2, 'talk') +
      p('rabbit', 373, 177, 1.02, -4, 'left') +
      desk(k, 'wood', 401) +
      p('microphone', 289, 202, 0.47, -42) +
      seal(k, 240, 278, 20 * u, 'gold')
  ),
  ustawa: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(230, 302, 187) +
      p('bank', 308, 159, 1.44) +
      p('scroll', 154, 168, 1.63, -6) +
      p('check', 289, 239, 0.78 * u)
  ),
  prawo: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(228, 302, 170) +
      p('book', 179, 171, 1.61, -7, 'wine') +
      p('scales', 317, 184 - 13 * u, 1.26)
  ),
  obywatel: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 298, 173) +
      p('flag', 319, 134, 1.27) +
      p('bear', 168, 175, 1.47, 4, 'glad') +
      p('idCard', 286, 255 - 10 * u, 1.02, 8)
  ),
  mieszkaniec: scene('sky', resident),
  wybory: scene('sky', elections),
  głosować: scene('mint', vote, 0.29),
  władza: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(228, 307, 187) +
      p('flag', 381, 141, 0.94) +
      p('chief', 192, 144, 1.34, 0, 'show') +
      box(k, 210, 262, 189, 91, 9, 'wood', 5) +
      box(k, 210, 224, 220, 26, 6, 'gold', 5) +
      k.line('M289 209V179', 'navy', 8) +
      p('microphone', 286, 169, 0.48, -41) +
      seal(k, 210, 267, 25 * u, '#fffada')
  ),
  wolność: scene(
    'sky',
    (k, t, p, u) => {
      const fly = k.ramp(t, 0.06, 0.86);
      return (
        k.sun(78, 55, 22, t) +
        k.shadow(150, 301, 134) +
        k.line('M46 289V173C46 59 230 59 230 173V289Z', 'navy', 11) +
        k.line('M89 289V111M135 289V89M181 289V101', 'navy', 7, 0.73) +
        k.at(230, 231, box(k, 37, 0, 78, 125, 6, 'teal') + box(k, 37, 0, 58, 112, 5, '#c7e9ef'), {
          sx: -1 + 1.85 * u,
        }) +
        k.line('M230 176v20M230 261v20', 'teal', 8) +
        passing(
          k,
          t,
          k.bird(139 + 238 * fly, 241 - 104 * fly + 7 * k.swing(t, 3), 87, {
            tone: 'gold',
            wing: 0.5 + 0.5 * k.swing(t, 7),
            open: u,
            blink: k.beat(t, 0.08, 0.13),
          })
        )
      );
    },
    0.66
  ),
  sprawiedliwy: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(234, 311, 183) +
      p('scales', 234, 169, 1.85) +
      [136, 334]
        .map((x, i) => p('apple', x, 148 + (i ? 1 : -1) * 19 * k.swing(t, 2) * (1 - u), 0.53))
        .join('')
  ),
  sąd: scene(
    'sky',
    (k, t, p) =>
      k.shadow(236, 310, 179) +
      p('bank', 237, 165, 1.75, 0, 'plum') +
      p('scales', 230, 147, 0.81) +
      p('gavel', 332, 242, 0.93)
  ),
  wyrok: scene(
    'butter',
    (k, t, p) => {
      const hit = k.beat(t, 0.16, 0.84);
      return (
        p('judge', 134, 150, 1.41, 3, {
          action: 'talk',
          paws: [
            [-49, 50],
            [73, 6],
          ],
        }) +
        desk(k, 'wood', 386) +
        box(k, 331, 220, 121, 18, 6, 'wine', 4) +
        k.at(237, 163, k.at(63, 0, p('gavel', 0, 0, 0.91, -28), { sx: -1 }), {
          angle: -38 * (1 - hit),
        }) +
        k.oval(236, 164, 18, 18, 'wood') +
        k.burst(331, 200, 49, k.span(t, 0.48, 0.74), { tone: 'orange', count: 6 })
      );
    },
    0.55
  ),
  przestępstwo: scene(
    'night',
    (k, t, p, u) =>
      k.moon(393, 72, 35) +
      p('wallet', 179, 204, 1.53, -6) +
      k.hand(366 - 96 * u, 183, 124, {
        angle: -97,
        pose: 'grab',
        whose: 'dzejson',
        skin: '#4e4569',
      }) +
      k.at(144, 80, badge(k, 0, 0, 36, 'coral', k.write('!', 0, 0, 37, 'paper')), { scale: u })
  ),
  więzienie: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(229, 304, 168) +
      box(k, 241, 172, 332, 236, 17, 'navy', 8) +
      p('fox', 207, 188, 1.1, 0, 'worry') +
      [103, 150, 264, 321, 375].map((x) => box(k, x, 176, 15, 222, 4, 'steel', 4)).join('') +
      box(k, 239, 285, 335, 23, 7, 'navy') +
      p('padlock', 345, 197, 0.87, 7 * u)
  ),
  kara: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(224, 307, 200) +
      p('judge', 110, 178, 1.39, 0, {
        paws: [
          [-46, 46],
          [61, 29],
        ],
        hold: k.at(77, 20, p('gavel', 0, 0, 0.59, -18 + 13 * u), { sx: -1 }),
      }) +
      p('receipt', 365, 155, 1.43, 6, '150') +
      badge(k, 307, 258, 37, 'red', k.write('-', 0, 0, 30, 'cream'))
  ),
  zakaz: scene(
    'sky',
    (k, t, p) =>
      k.shadow(235, 309, 99) +
      box(k, 237, 251, 29, 111, 8, 'navy', 3) +
      p('noEntry', 236, 137, 1.64, 4 * k.swing(t))
  ),
  pozwolić: scene(
    'mint',
    (k, t, p, u) =>
      k.door(315, 311, 251, { open: u }) +
      p('bear', 119, 177, 1.46, 0, 'show') +
      k.arrow(170, 213, 303, 206, { tone: 'leaf', width: 10, grow: u, bend: 19 }) +
      p('check', 232, 96, 0.68 * u)
  ),
  przestrzegać: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(234, 307, 184) +
      box(k, 343, 236, 20, 119, 5, 'navy') +
      p('noEntry', 343, 125, 1.15) +
      p('mouse', 117 + 27 * u, 196, 1.29, -4) +
      p('check', 198, 65, 0.66)
  ),
  wolontariusz: scene('mint', volunteer),
  bieda: scene('dusk', emptyPurse),
  zbiórka: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(229, 301, 177) +
      p('bag', 113, 210, 1.13, -9, 'teal') +
      p('parcel', 354, 207, 1.24, 5) +
      p('gift', 234, 225, 1.24) +
      heart(k, 239, 96 - 8 * u, 53, 'red') +
      k.burst(239, 84, 48, k.span(t, 0.12, 0.76), { tone: 'gold' })
  ),
};
