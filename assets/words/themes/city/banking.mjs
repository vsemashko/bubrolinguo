import { scene } from './stage.mjs';
import { box, badge, plus, profile, tick, times, glint } from './paint.mjs';
import { phone, screen } from './things.mjs';
import { rule, page } from './paper.mjs';

/** Account movements on a little bank screen. */
export function ledger(k, t, p, { bank = true, balance = '250' } = {}) {
  return phone(
    k,
    t,
    (bank ? p('bank', 0, -37, 0.28) : profile(k, 0, -36, 18)) +
      k.write(balance, 0, 0, 20, 'pine') +
      rule(k, -27, 21, 32, '#bac5ca', 4) +
      rule(k, 15, 21, 12, 'leaf', 4) +
      rule(k, -27, 34, 32, '#bac5ca', 4) +
      rule(k, 15, 34, 12, 'red', 4) +
      rule(k, -27, 47, 32, '#bac5ca', 4) +
      rule(k, 15, 47, 12, 'leaf', 4)
  );
}

const transfer = (k, t, p) =>
  p('bank', -36, -4, 0.35) +
  p('bank', 36, -4, 0.35, 0, 'teal') +
  k.arrow(-19, -38, 22, -38, { width: 5, bend: 17, tone: 'coral' }) +
  p('coin', -24 + 46 * k.ramp(t, 0.14, 0.79), -42, 0.22 * tick(k, t, 0.02, 0.14), 0, 'star');

function accountForm(k, t, p, subject) {
  const title = subject === 'title';
  return page(
    k,
    p('bank', -26, -41, 0.29) +
      rule(k, 2, -44, 27, 'navy') +
      rule(k, 2, -31, 39) +
      k.write('02586', 0, 1, 18, 'navy') +
      rule(k, -40, 32, 49, 'blue', 5) +
      rule(k, 18, 32, 21, 'blue', 5) +
      rule(k, -40, 45, 56) +
      k.line(
        k.pill(0, title ? 38 : 1, 96, title ? 36 : 31, 5),
        'coral',
        4,
        0.55 + 0.45 * tick(k, t)
      )
  );
}

export const banking = {
  'otworzyć konto': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(217, 306, 181) +
      p('bank', 181, 173, 1.58) +
      k.at(339, 199, ledger(k, t, p, { balance: '0' }), { scale: 1.26, angle: 7 }) +
      k.at(267, 88, badge(k, 0, 0, 44, 'leaf', plus(k, 0, 0, 28)), { scale: u })
  ),
  'numer konta': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(220, 317, 147) +
      k.at(209, 171, accountForm(k, t, p), { scale: 1.89, angle: -5 }) +
      p('magnifier', 338 - 111 * u, 188, 1.78, -4)
  ),
  'zrobić przelew': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(183, 312, 141) +
      k.at(
        170,
        170,
        phone(
          k,
          t,
          k.at(0, -15, transfer(k, t, p), { scale: 0.57 }) +
            box(k, 0, 36, 64, 23, 6, 'leaf') +
            k.arrow(-13, 36, 14, 36, { width: 4, tone: 'paper' })
        ),
        { scale: 1.69 }
      ) +
      k.hand(255 - 60 * u, 287 - 56 * u, 132, { angle: -56, whose: 'rudek' }) +
      k.burst(185, 230, 38, k.span(t, 0.35, 0.68), { tone: 'teal' })
  ),
  'tytuł przelewu': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(242, 312, 173) +
      k.at(186, 162, accountForm(k, t, p, 'title'), { scale: 1.81, angle: -7 }) +
      p('pen', 253 + 79 * u, 119 + 6 * k.swing(t, 6), 1.52, 40)
  ),
  'przelew nie doszedł': scene('rose', (k, t, p, u) => {
    const send = k.hold(t, 0.1, 0.36, 0.57, 0.85);
    return (
      k.shadow(109, 297, 100) +
      k.shadow(367, 297, 100) +
      p('bank', 106, 203, 1.09) +
      p('bank', 367, 203, 1.09, 0, 'teal') +
      k.line('M106 93Q214 22 367 95', 'red', 6, 0.45) +
      k.line('M235 38V136', 'wine', 12) +
      p('coin', 92 + 99 * send, 110 - 34 * send, 0.55, 13 * send) +
      p('no', 243, 200, 0.87 * u) +
      k.burst(207, 85, 38, k.span(t, 0.36, 0.58), { tone: 'coral', count: 6 })
    );
  }),
  'sprawdzić status przelewu': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(240, 302, 181) +
      k.at(193, 162, screen(k, t, transfer(k, t, p)), { scale: 1.81 }) +
      p('check', 266, 183, 0.46 * u) +
      p('magnifier', 337 - 54 * u, 192, 1.52, -11)
  ),
  saldo: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(241, 307, 168) +
      k.at(183, 169, ledger(k, t, p, { balance: '350' }), { scale: 1.66, angle: -7 }) +
      p('savings', 334, 221, 1.31) +
      k.arrow(332, 122, 232, 169, { width: 9, bend: -31, tone: 'teal', grow: u })
  ),
  'nie mogę się zalogować': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(230, 302, 180) +
      k.at(
        186,
        164,
        screen(
          k,
          t,
          profile(k, 0, -16, 19) +
            box(k, 0, 18, 109, 20, 7, '#c4cbd2') +
            times(5, (i) => k.oval(-30 + i * 15, 18, 4, 4, 'navy'))
        ),
        { scale: 1.75 }
      ) +
      p('padlock', 348, 237, 1.01, 8) +
      p('no', 343 + 12 * k.shake(t, 0.48, 0.68), 118, 0.69 * u)
  ),
  'wylogować się': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(222, 310, 175) +
      k.at(157, 171, phone(k, t, profile(k, 0, -13, 28) + rule(k, -22, 27, 42)), { scale: 1.65 }) +
      k.door(372, 300, 224, { open: u }) +
      k.arrow(183, 162, 296 + 75 * u, 162, { tone: 'coral', width: 15 })
  ),
  infolinia: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(237, 314, 162) +
      p('clerk', 208, 177, 1.58, 0, 'talk') +
      k.line('M112 149C88 13 320 9 301 154', 'navy', 15) +
      box(k, 116, 146, 34, 66, 14, 'navy', 5) +
      box(k, 298, 146, 34, 66, 14, 'navy', 5) +
      k.line('M298 155Q303 218 247 214', 'navy', 7) +
      box(k, 242, 213, 27, 14, 6, 'navy') +
      p('handle', 382, 128 - 9 * u, 0.87, 8 * k.swing(t, 4))
  ),
  'konto osobiste': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(224, 315, 153) +
      p('card', 190, 177, 1.82, -8, 'plum') +
      k.at(326, 196, ledger(k, t, p, { bank: false }), { scale: 1.43, angle: 7 }) +
      k.at(111, 108, profile(k, 0, 0, 49), { scale: u })
  ),
  wpłatomat: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(192, 314, 144) +
      p('payIn', 191, 168, 1.75) +
      k.at(362 - 72 * u, 265 - 6 * u, p('bills', 0, 0, 1.03, -6)) +
      k.arrow(408, 206, 326, 168, { tone: 'blue', width: 12, grow: u, bend: 16 }) +
      k.at(371, 91, badge(k, 0, 0, 42, 'leaf', plus(k, 0, 0, 24)), { scale: 0.85 + 0.15 * u })
  ),
  prowizja: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(232, 305, 173) +
      p('bills', 168, 190, 1.55, -7) +
      p('percent', 332, 102, 1.05, 13) +
      p('coin', 255 + 105 * u, 198 + 36 * u, 0.68 * u, 12, '1') +
      k.arrow(260, 145, 339, 194, { width: 7, tone: 'red', grow: u })
  ),
  'czy to jest płatne': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(201, 298, 151) +
      p('envelope', 167, 202, 1.5, -8) +
      k.at(
        348,
        111,
        k.speech(0, 0, 197, 143, p('coin', -31, 0, 0.72) + k.write('?', 49, 0, 64, 'navy'), {
          to: [-99, 105],
        }),
        { scale: 0.88 + 0.12 * u }
      ) +
      k.hand(206, 252 + 7 * k.swing(t), 110, { pose: 'grab', whose: 'profesor', angle: -27 })
  ),
  'potwierdzenie przelewu': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(252, 314, 177) +
      k.at(
        189,
        130,
        page(k, k.at(0, 0, transfer(k, t, p), { scale: 0.68 }) + rule(k, -34, 40, 59)),
        { scale: 1.36, angle: -9 }
      ) +
      p('envelope', 235, 232, 1.67, 4, 'sky') +
      p('check', 341, 112, 0.97 * u)
  ),
  'wyciąg z konta': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(217, 315, 165) +
      p('card', 329, 199, 1.43, 14) +
      k.at(
        182,
        166,
        page(
          k,
          p('bank', -27, -43, 0.26) +
            rule(k, 1, -45, 33, 'navy', 6) +
            times(
              5,
              (i) =>
                rule(k, -41, -10 + i * 15, 47) +
                rule(k, 16, -10 + i * 15, 25, i % 2 ? 'leaf' : 'coral')
            ) +
            rule(k, 13, 60, u * 30 + 1, 'navy', 3)
        ),
        { scale: 1.86, angle: -5 }
      )
  ),
  'przelew na telefon': scene('sky', (k, t, p) => {
    const u = k.ramp(t, 0.14, 0.79);
    return (
      k.shadow(122, 299, 93) +
      k.shadow(366, 299, 93) +
      k.at(119, 176, ledger(k, t, p, { bank: false }), { angle: -6, scale: 1.44 }) +
      k.at(364, 176, ledger(k, t, p, { balance: '003' }), { angle: 6, scale: 1.44 }) +
      k.arrow(171, 176, 317, 176, { bend: 40, width: 10, tone: 'coral' }) +
      p('coin', 139 + 207 * u, 157 - 41 * 4 * u * (1 - u), 0.78 * tick(k, t))
    );
  }),
  'zlecenie stałe': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(238, 312, 187) +
      p('monthly', 178, 167, 1.63, -6) +
      p('house', 334, 201, 1.19) +
      p('coin', 208 + 106 * u, 103 - 39 * k.beat(t, 0.12, 0.64), 0.58, 0, '1') +
      k.arrow(362, 273, 188, 253, { bend: 63, tone: 'pine', width: 8, grow: u })
  ),
  limit: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(236, 305, 182) +
      p('card', 153, 189, 1.44, -6) +
      times(3, (i) => p('stack', 274 + i * 52, 234, 0.76, 0, 2 + i * 3)) +
      k.line('M243 92H418', '#bf324a', 10) +
      k.arrow(375, 234, 375, 111, { width: 9, tone: 'teal', grow: u }) +
      k.burst(373, 103, 30, k.span(t, 0.32, 0.69), { tone: 'red' })
  ),
  'zastrzec kartę': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(219, 294, 168) +
      p('card', 200, 166, 2.02, -7) +
      p('padlock', 336, 192 + 15 * (1 - u), 1.11, 7) +
      k.at(113, 109, p('no', 0, 0, 0.71), { scale: u }) +
      glint(k, t, 362, 157)
  ),
};
