import { scene, close, send } from './stage.mjs';
import { box, badge, glint, heart, tick, times } from './paint.mjs';

// The money disappears at the mouth of a wallet rather than through its far side.
function deposit(k, t, p) {
  const fall = k.span(t, 0.12, 0.44);
  const y = 45 + 123 * fall * fall;
  const shake = k.shake(t, 0.42, 0.64, 2);
  return (
    k.shadow(236, 307, 142) +
    p('pig', 227, 200 + 3 * shake, 1.66, 2 * shake) +
    k.clip('M90 0H330V126H90Z', p('coin', 216, y, 0.58 * k.ramp(t, 0, 0.1), -13 + 13 * fall)) +
    k.burst(217, 118, 39, k.span(t, 0.37, 0.64), { count: 5, from: -0.22, to: 0.22 }) +
    k.note(321, 107 - 49 * k.ramp(t, 0.46, 0.74), 19 * tick(k, t, 0.46, 0.55), 'teal', true)
  );
}

function withdraw(k, t, p) {
  const out = k.ramp(t, 0.19, 0.59);
  const reach = k.hold(t, 0.05, 0.19, 0.66, 0.92);
  const x = 155 + 158 * out + 360 * (1 - reach);
  const y = 243 + 5 * out;
  return (
    k.shadow(153, 309, 139) +
    p('atm', 154, 168, 1.77) +
    k.at(x, y, k.at(0, 0, p('cash', 0, 0, 1.14, -13 * out), { sy: 0.11 + 0.89 * out }), {
      opacity: k.ramp(out, 0, 0.3),
    }) +
    k.hand(x + 62, y + 12, 101, { pose: 'grab', angle: -68, whose: 'profesor' }) +
    k.arrow(301, 98, 412, 158, { width: 13, bend: 27, grow: tick(k, t), tone: 'teal' }) +
    k.burst(148, 246, 57, k.span(t, 0.3, 0.67), {
      from: 0.5,
      to: 0.78,
      count: 4,
      width: 7,
      tone: 'gold',
    })
  );
}

// The hand feeds two notes into a broad slot. The balance changes only after both are inside.
function payIn(k, t, p) {
  const reach = k.hold(t, 0.04, 0.22, 0.71, 0.95);
  const fed = k.ramp(t, 0.28, 0.67);
  const paper = 263 - 205 * fed;
  const balance = k.hold(t, 0.62, 0.66, 0.85, 0.91);
  const empty = 1 - k.hold(t, 0.56, 0.62, 0.91, 0.98);
  return (
    box(k, 240, 74, 431, 223, 29, 'navy', 7) +
    box(k, 240, 93, 401, 147, 21, 'teal', 6) +
    box(k, 233, 70, 181, 62, 10, '#c7f5eb') +
    k.at(235, 70, k.write('0', 0, 0, 39, 'pine'), { opacity: empty }) +
    k.at(235, 70, k.write('+200', 0, 0, 39, 'pine'), { opacity: balance }) +
    box(k, 242, 141, 340, 29, 11, 'navy') +
    k.line('M87 136H398', '#9fdfd3', 5) +
    k.clip(
      'M0 141H480V360H0Z',
      k.at(
        223,
        paper + 120 * (1 - reach) * (1 - fed),
        p('cash', -13, -28, 1.44, -8, 'blue') + p('cash', 14, 21, 1.46, 4),
        { opacity: reach * (1 - k.ramp(t, 0.63, 0.67)) }
      )
    ) +
    k.arrow(89, 266, 89, 181, { width: 11, tone: 'teal', grow: reach }) +
    k.hand(304 + 90 * (1 - reach), Math.max(168, paper + 16) + 235 * (1 - reach), 121, {
      angle: -26,
      pose: 'grab',
      whose: 'rudek',
    }) +
    k.burst(336, 74, 44, k.span(t, 0.61, 0.8), { count: 4, from: -0.12, to: 0.28, tone: 'gold' })
  );
}

const currency = (k, t, x, y, code, tone = 'gold') =>
  k.at(
    x,
    y,
    badge(
      k,
      0,
      0,
      60,
      tone,
      code === '€'
        ? k.line('M16-21C-21-46-27 43 16 22M-23-6H6M-23 6H2', 'navy', 7)
        : code === '$'
          ? k.line('M16-17C-6-35-32-7 0 0C31 7 11 36-16 19M0-31V30', 'wine', 7)
          : k.write(code, 0, 1, 39, 'wine')
    ) + glint(k, t, -37, -41, 10)
  );

function exchange(k, t) {
  const u = k.swing(t);
  return (
    k.shadow(241, 292, 183) +
    currency(k, t, 122, 198 + 12 * u, 'ZŁ') +
    currency(k, t, 353, 159 - 12 * u, '€', 'steel') +
    k.arrow(126, 98, 321, 69, { bend: 61, width: 11, grow: tick(k, t, 0.02, 0.3) }) +
    k.arrow(342, 240, 143, 278, { bend: 48, width: 11, tone: 'teal', grow: tick(k, t, 0.21, 0.49) })
  );
}

function settling(tone, extra) {
  return scene(tone, (k, t, p, u) => {
    const change = extra ? 2 : -2;
    const h = 5 + change;
    const incoming = k.ramp(t, 0.14, 0.48);
    return (
      k.shadow(229, 302, 168) +
      p('receipt', 137, 166, 1.76, -7, '5') +
      times(5, (i) => k.line(k.d`M${249 + i * 35} 247v13`, '#8e5861', 25, 0.19)) +
      k.line('M244 273H402', '#925562', 5, 0.56) +
      times(h, (i) =>
        p(
          'coin',
          249 + (i % 5) * 35,
          249 - 67 * Math.floor(i / 5) - 43 * (1 - incoming),
          0.29 * tick(k, t, 0.02, 0.14),
          0,
          '1'
        )
      ) +
      badge(
        k,
        348,
        87,
        46,
        extra ? 'leaf' : 'coral',
        k.write(extra ? '+2' : '-2', 0, 1, 36, 'paper')
      ) +
      k.arrow(349, 148, 348, 207, { tone: extra ? 'leaf' : 'coral', grow: u, width: 8 })
    );
  });
}

export const money = {
  oszczędzać: scene('mint', deposit, 0.235, 3900),
  pożyczyć: scene(
    'sky',
    (k, t, p, u) => {
      const s = k.ramp(t, 0.17, 0.66);
      return (
        k.shadow(240, 302, 207) +
        p('rabbit', 104, 211, 1.16, -5, 'show') +
        p('fox', 381, 211, 1.16, 5, 'show') +
        k.at(152 + 177 * s, 183 - 99 * 4 * s * (1 - s), p('cash', 0, 0, 0.8, -18 + 36 * s), {
          opacity: u,
        }) +
        k.arrow(321, 262, 159, 262, { bend: 59, tone: 'blue', grow: u, width: 9 })
      );
    },
    0.41
  ),
  dług: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(242, 301, 172) +
      p('emptyWallet', 174, 208, 1.59, -8) +
      p('receipt', 325, 150, 1.53, 7, '100') +
      k.at(343, 216, badge(k, 0, 0, 55, 'red', k.write('-100', 0, 0, 33, '#fff6dd')), {
        scale: 0.78 + 0.22 * u,
      }) +
      k.oval(95, 154 - 16 * u, 11, 15, 'sky')
  ),
  rachunek: scene('butter', (k, t, p) => {
    const passed = k.hold(t, 0.12, 0.43, 0.74, 0.97);
    return (
      k.shadow(224, 311, 194) +
      p('hot', 104, 219, 1.25) +
      k.at(
        318 + 196 * (1 - passed),
        170,
        k.at(
          -30,
          0,
          box(k, 0, 0, 221, 297, 18, 'navy', 6) +
            box(k, 0, 0, 200, 273, 10, 'wine') +
            p('receipt', -12, -7, 1.53, 0, '86') +
            p('pen', 75, -4, 1.36, 9)
        ),
        { angle: 10 - 4 * passed }
      )
    );
  }),
  przelew: scene(
    'sky',
    (k, t, p) => {
      const u = k.ramp(t, 0.16, 0.81);
      return (
        k.shadow(111, 287, 100) +
        k.shadow(366, 287, 100) +
        p('bank', 110, 202, 1.03) +
        p('bank', 367, 202, 1.03, 0, 'teal') +
        k.arrow(107, 107, 372, 107, { tone: 'coral', bend: 80, width: 7 }) +
        p(
          'coin',
          106 + 256 * u,
          102 - 38 * 4 * u * (1 - u),
          0.63 * tick(k, t, 0.05, 0.19),
          0,
          'star'
        )
      );
    },
    0.45
  ),
  wypłacić: scene('peach', withdraw, 0.59),
  gotówka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 299, 188) +
      p('cash', 193, 124, 1.77, -14 * u, 'blue') +
      p('cash', 182, 180, 1.77, 6 * u) +
      p('savings', 353, 231, 1.08)
  ),
  konto: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(246, 313, 173) +
      p('bank', 181, 163, 1.69) +
      p('card', 322, 229, 1.43, 8, 'teal') +
      k.at(248, 109 - 20 * u, p('check', 0, 0, 0.54), { opacity: u })
  ),
  kredyt: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 306, 191) +
      p('house', 180, 153, 1.64) +
      p('document', 323, 190, 1.55, 9) +
      p('cashbag', 156, 233, 1.05) +
      k.at(349, 80 - 8 * u, p('percent', 0, 0, 0.73, 5), { opacity: u })
  ),
  reszta: scene(
    'peach',
    (k, t, p) => {
      const release = k.ramp(t, 0.12, 0.53);
      return (
        p('receipt', 124, 163, 1.56, -8, '98') +
        k.hand(326, 170, 174, { pose: 'open', whose: 'rudek', angle: -16 }) +
        p(
          'coin',
          318,
          63 + 159 * release * release,
          0.79 * tick(k, t, 0.04, 0.18),
          -15 + 27 * release,
          '2'
        ) +
        k.burst(317, 226, 56, k.span(t, 0.51, 0.81))
      );
    },
    0.54
  ),
  podatek: scene(
    'lilac',
    (k, t, p) => {
      const u = k.ramp(t, 0.11, 0.64);
      return (
        k.shadow(244, 306, 206) +
        p('stack', 111, 237, 1.62, 0, 7) +
        p('bank', 351, 216, 1.14) +
        k.at(117 + 237 * u, 147 - 70 * 4 * u * (1 - u), p('percent', 0, 0, 0.81), {
          opacity: tick(k, t, 0.04, 0.16),
        }) +
        k.arrow(179, 197, 250, 198, { width: 10, tone: 'plum', grow: tick(k, t) })
      );
    },
    0.37
  ),
  wydać: send('rose', 'wallet', 'bag', 'cash', { left: 1.26, right: 1.1, size: 0.8 }),
  portfel: close('sky', 'wallet', 2.22, 324, -4),
  bankomat: close('mint', 'atm', 1.8, 321, 0, 'out'),
  ubezpieczenie: scene('sky', (k, t, p, u) => {
    const rain = k.rain(t, { count: 27, ground: 289 });
    return (
      rain +
      k.shadow(229, 308, 169) +
      p('house', 190, 185, 1.54) +
      k.at(310, 203, p('shield', 0, 0, 1.37), { scale: 0.85 + 0.15 * u }) +
      k.sparkle(373, 136, 18 * k.beat(t, 0.3, 0.64))
    );
  }),
  'stać mnie na': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(221, 309, 178) +
      p('wallet', 155, 204, 1.38, -8) +
      p('label', 327, 141, 1.2, 8, '80') +
      p('check', 325, 241, 0.81 * u)
  ),
  koszt: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(231, 298, 131) +
      p('label', 242, 166, 1.72, -9, '125') +
      p('coin', 325, 243 - 12 * u, 1.13, 11, 'star')
  ),
  wydatek: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(226, 309, 193) +
      p('note', 163, 169, 1.67, -9) +
      p('pen', 281 + 42 * u, 139, 1.29, 36) +
      p('coin', 352, 246, 0.95) +
      badge(k, 388, 194, 30, 'red', k.write('-', 0, 0, 29, 'paper'))
  ),
  dochód: scene(
    'mint',
    (k, t, p) => k.shadow(232, 302, 176) + p('chart', 225, 145, 1.75) + p('savings', 312, 240, 1.23)
  ),
  oszczędności: scene(
    'butter',
    (k, t, p) =>
      k.shadow(235, 314, 178) + p('jar', 188, 169, 1.86, -6) + p('bills', 339, 224, 1.14, 12)
  ),
  rata: scene(
    'sky',
    (k, t, p) => {
      const due = k.ramp(t, 0.09, 0.62);
      return (
        k.shadow(236, 307, 197) +
        times(3, (i) =>
          p('calendar', 100 + 139 * i, 143 - 15 * k.beat(t, i * 0.2, 0.3 + i * 0.2), 0.92, 0, 10)
        ) +
        times(3, (i) => p('coin', 100 + 139 * i, 236, 0.72, 0, '1')) +
        k.check(99 + 278 * due, 273, 33, 'leaf', tick(k, t))
      );
    },
    0.35
  ),
  odsetki: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(225, 302, 167) +
      p('savings', 165, 199, 1.74) +
      p('percent', 329, 110, 1.14, 12) +
      p('coin', 324, 233 - 18 * u, 0.66 * u) +
      k.write('+', 232, 223, 40, 'pine')
  ),
  procent: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(242, 299, 161) +
      badge(k, 237, 168, 132, 'navy') +
      p('percent', 237, 165, 1.59, 6 * k.swing(t)) +
      k.burst(239, 162, 110, u * 0.64, { count: 10, width: 5, tone: 'gold' })
  ),
  waluta: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(244, 291, 192) +
      p('cash', 244, 128, 1.75, -13, 'teal') +
      currency(k, t, 127, 201 + 8 * u, 'ZŁ') +
      currency(k, t, 244, 226 - 8 * u, '€', 'steel') +
      currency(k, t, 362, 202 + 8 * u, '$')
  ),
  kurs: scene('butter', exchange),
  kantor: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(240, 309, 181) +
      p('shop', 235, 165, 2.1) +
      k.at(183, 207, currency(k, t, 0, 0, '€', 'steel'), { scale: 0.58 }) +
      k.at(343, 94, currency(k, t, 0, 0, 'ZŁ'), { scale: 0.59 }) +
      k.arrow(221, 178, 304, 119, { tone: 'navy', grow: u, width: 8, bend: 27 })
  ),
  wpłacić: scene('mint', payIn, 0.39),
  spłacić: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(224, 291, 175) +
      p('document', 145, 163, 1.69, -8) +
      p('house', 343, 168, 1.27) +
      p('check', 226, 226, 1.02 * u) +
      glint(k, t, 265, 186)
  ),
  zarobić: send('peach', 'briefcase', 'wallet', 'bills', { left: 1.18, right: 1.22, size: 0.69 }),
  emerytura: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(143, 308, 105) +
      k.shadow(337, 303, 95) +
      p('senior', 139, 183, 1.48, -4, 'glad') +
      p('monthly', 329, 111, 1.16, 4) +
      k.at(332, 228 - 72 * u, p('cash', 0, 0, 1.04, -6), { opacity: u }) +
      p('envelope', 335, 241, 1.12, -6, 'teal') +
      p('coin', 275, 253, 0.64)
  ),
  zasiłek: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(241, 306, 173) +
      p('form', 181, 163, 1.73, -7) +
      p('envelope', 316, 206, 1.46, 7, 'cream') +
      p('cash', 318, 219 - 88 * u, 1.09, -2)
  ),
  spadek: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(242, 304, 173) +
      p('scroll', 158, 155, 1.5, -8) +
      p('house', 328, 181, 1.45) +
      p('key', 226, 234 - 18 * u, 1.16, 5)
  ),
  skąpy: scene('rose', (k, t, p, u) => {
    const y = 53 - 8 * u;
    return (
      k.shadow(236, 307, 142) +
      p('bear', 213, 164, 1.74, -4, {
        action: 'worry',
        paws: [
          [-30, y + 1],
          [29, y + 2],
        ],
        hold: p('coin', 0, y, 0.54, 6),
      }) +
      p('padlock', 365, 139, 0.82 * u, 12)
    );
  }),
  rozrzutny: scene(
    'peach',
    (k, t, p) =>
      k.shadow(226, 305, 202) +
      p('bag', 96, 223, 1.07, -12, 'teal') +
      p('bag', 382, 220, 1.08, 13) +
      p('fox', 237, 204, 1.33, 0, 'show') +
      times(3, (i) => {
        const u = (t + i / 3) % 1;
        return k.at(92 + 139 * i, 143 - 91 * u, p('cash', 0, 0, 0.63, 39 * u - 16), {
          opacity: k.beat(u, 0, 1),
        });
      })
  ),
  kwota: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(227, 314, 162) +
      p('receipt', 199, 165, 1.78, -4, '279') +
      p('magnifier', 335 - 115 * u, 226, 1.57, -18) +
      glint(k, t, 150, 185, 10)
  ),
  skarbonka: scene(
    'butter',
    (k, t, p) =>
      k.shadow(231, 298, 164) +
      p('pig', 216, 175, 2.04, 3 * k.swing(t, 2)) +
      p('coin', 365, 263, 0.84, 8, '2')
  ),
  zrzutka: scene(
    'mint',
    (k, t, p) => {
      const pool = times(3, (i) => {
        const f = k.span(t, 0.09 + i * 0.14, 0.36 + i * 0.14);
        return p(
          'coin',
          k.lerp(94 + 145 * i, 239, k.ramp(f, 0, 0.77)),
          57 + 184 * f * f,
          0.65 * k.hold(t, 0, 0.08, 0.34 + i * 0.14, 0.39 + i * 0.14),
          32 * f
        );
      });
      return (
        k.shadow(233, 304, 170) +
        k.clip('M0 0H480V190H0Z', pool) +
        box(k, 239, 239, 237, 124, 14, 'teal', 6) +
        k.line('M182 193H296', 'navy', 11) +
        heart(k, 238, 245, 39 + 3 * k.swing(t, 2), 'paper')
      );
    },
    0.295
  ),
  płatność: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(224, 311, 151) +
      p('terminal', 173, 165, 1.8) +
      p('card', 385 - 70 * u, 228 - 42 * u, 1.28, -13, 'blue') +
      k.burst(252, 131, 39, k.span(t, 0.35, 0.68), { count: 4, from: -0.11, to: 0.31 })
  ),
  abonament: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(237, 314, 172) +
      p('monthly', 186, 150, 1.64) +
      p('card', 318, 244, 1.23, 9, 'plum') +
      k.arrow(324, 151, 341, 56, { tone: 'teal', bend: 79, grow: u, width: 9 })
  ),
  nadpłata: settling('mint', true),
  niedopłata: settling('peach', false),
};
