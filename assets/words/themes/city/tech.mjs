import { scene, close } from './stage.mjs';
import { box, badge, tick, times, profile, glint, passing } from './paint.mjs';
import { phone, screen } from './things.mjs';
import { rule } from './paper.mjs';
import { browser, battery } from './devices.mjs';

export const soundBars = (k, t, tone = 'teal') =>
  times(11, (i) => {
    const h = 7 + (36 - 4 * Math.abs(i - 5)) * (0.6 + 0.4 * k.swing(t, 4, i / 7));
    return k.line(k.d`M${10 * i - 50} ${-h}v${2 * h}`, tone, 6.6);
  });

function passcode(k, t) {
  return (
    box(k, 0, 0, 164, 43, 9, 'paper', 5) +
    box(k, 0, 0, 154, 33, 7, '#e1e4ec') +
    times(6, (i) => k.oval(-55 + i * 22, 0, 7, 7, 'navy', tick(k, t, 0.06 * i, 0.08 + 0.06 * i)))
  );
}

function searchBox(k, t, p) {
  return (
    box(k, 0, 2, 172, 46, 16, 'sky', 3) +
    box(k, 0, 0, 167, 40, 15, 'paper') +
    p('magnifier', -60, -1, 0.18) +
    rule(k, -37, 0, 50 + 40 * tick(k, t), '#9499a6', 6)
  );
}

function mail(sender) {
  return scene(
    sender ? 'peach' : 'sky',
    (k, t, p, u) => {
      const progress = k.ramp(t, 0.14, 0.73);
      return (
        k.shadow(242, 301, 191) +
        k.at(
          0,
          0,
          p('fox', 113, 188, 1.31, 5, {
            paws: [
              [-53, 42],
              [61, 54],
            ],
          }),
          { opacity: sender ? 1 : 0.54 }
        ) +
        k.at(
          0,
          0,
          p('mouse', 364, 198, 1.21, -7, {
            action: 'left',
            paws: [
              [-60, 43],
              [45, 55],
            ],
          }),
          { opacity: sender ? 0.54 : 1 }
        ) +
        p('envelope', 140 + 199 * progress, 258 - 6 * k.beat(t, 0.14, 0.73), 0.75 * u, 6) +
        k.arrow(sender ? 68 : 409, 31, sender ? 112 : 361, 75, {
          bend: 7,
          width: 8,
          tone: 'coral',
          grow: u,
        })
      );
    },
    sender ? 0.33 : 0.61
  );
}

function keyboardDemo(k, t, p) {
  const pos = 4 + 2.5 * k.swing(t);
  const x = 2.25 * (18 * pos - 64);
  return (
    k.shadow(233, 290, 175) +
    p('keyboard', 233, 164, 2.25, -6, { key: pos }) +
    k.hand(230 + x, 137 - 0.105 * x + 6 * k.swing(t, 6), 89, { angle: -26, whose: 'rudek' })
  );
}

function clickDemo(k, t, p, u) {
  return (
    k.shadow(235, 301, 191) +
    box(k, 334, 114, 208, 156, 18, 'navy', 6) +
    box(k, 334, 114, 189, 136, 9, 'paper') +
    box(k, 332, 114, 151, 66, 21, u > 0.45 ? 'leaf' : 'blue', 5) +
    k.check(331, 113, 25, 'paper', u) +
    p('pointer', 404 - 19 * u, 210 - 35 * u, 0.7, -9) +
    p('mouseButton', 132, 169, 1.56, 6) +
    k.burst(94, 103, 48, k.span(t, 0.18, 0.7), { tone: 'coral' }) +
    k.hand(108 - 9 * u, 158 - 42 * u, 95, { angle: -18, whose: 'rudek' })
  );
}

function deletePhoto(k, t, p) {
  const drop = k.ramp(t, 0.1, 0.76);
  const photo =
    box(k, 0, 0, 119, 124, 5, 'paper', 6) +
    box(k, 0, -10, 104, 86, 4, 'sky') +
    k.oval(25, -31, 13, 13, 'gold') +
    k.path('M-51 28L-22-20L7 15L19-8L51 31H-51Z', 'pine');
  return (
    k.shadow(253, 310, 175) +
    passing(
      k,
      t,
      k.at(100 + 177 * drop, 112 + 102 * drop * drop, photo, { angle: -17 + 21 * drop })
    ) +
    p('trash', 280, 208, 1.38) +
    p('no', 385, 77, 0.61 * tick(k, t))
  );
}

function callBack(k, t, p, u) {
  return (
    k.shadow(209, 303, 164) +
    k.at(
      162,
      170,
      phone(
        k,
        t,
        profile(k, 0, -27, 21, 'blue') +
          p('handle', -4, 23, 0.32, -1) +
          k.arrow(7, 4, 25, 22, { tone: 'red', width: 5 })
      ),
      { scale: 1.6, angle: -6 }
    ) +
    p('handle', 330, 196, 0.98, 7 * k.swing(t, 3)) +
    k.arrow(409, 122, 268, 88, { bend: -70, tone: 'blue', width: 12, grow: u })
  );
}

function updateApp(k, t, p, u) {
  return (
    k.shadow(227, 308, 172) +
    k.at(
      231,
      177,
      screen(
        k,
        t,
        p('gear', 0, -14, 0.31, 0, 'blue') +
          box(k, 0, 21, 111, 14, 6, 'steel') +
          box(k, -51 + 48 * u, 21, 5 + 96 * u, 9, 4, 'teal')
      ),
      { scale: 2.08 }
    ) +
    k.arrow(347, 202, 347, 70, { tone: 'coral', width: 13, grow: u })
  );
}

export const tech = {
  hasło: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(237, 294, 173) +
      p('padlock', 242, 149, 1.52) +
      k.at(240, 232, passcode(k, t), { scale: 1.88 }) +
      glint(k, t, 175, 89, 12 * u)
  ),
  zasięg: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(208, 290, 167) +
      p('antenna', 156, 154, 1.53) +
      times(4, (i) =>
        box(k, 269 + 33 * i, 237 - 18 * i, 23, 41 + 36 * i, 6, i < 4 * u ? 'leaf' : 'steel', 3)
      )
  ),
  ekran: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(240, 311, 162) +
      k.at(
        240,
        166,
        screen(
          k,
          t,
          box(k, 0, 0, 145, 91, 5, 'sky') +
            k.oval(31, -19, 14, 14, 'gold') +
            k.path('M-71 43L-35-16L1 32L29-3L72 43Z', 'leaf') +
            k.line('M-52-30L-65-5M-35-30L-56 8', '#ffffff', 5, 0.54 + 0.35 * u)
        ),
        { scale: 2.08 }
      )
  ),
  klawiatura: scene('lilac', keyboardDemo),
  drukarka: close('mint', 'printer', 2.05, 299),
  plik: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 302, 163) +
      p('folder', 182, 187, 1.66, -7) +
      p('file', 310, 196 - 68 * u, 1.34, 8, 'blue')
  ),
  ładowarka: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(237, 299, 178) +
      k.line('M171 224C186 335 317 332 317 254', 'navy', 11) +
      k.at(
        317,
        160,
        phone(
          k,
          t,
          k.at(0, 20, battery(k, t, 0.16 + 0.84 * u), { scale: 0.44 }) + p('bolt', 0, -24, 0.35)
        ),
        { scale: 1.53 }
      ) +
      p('plug', 123, 151, 1.09, -13)
  ),
  aplikacja: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(211, 315, 167) +
      k.at(
        187,
        170,
        phone(
          k,
          t,
          times(3, (i) =>
            times(2, (j) =>
              box(
                k,
                -18 + 36 * j,
                -34 + 36 * i,
                26,
                26,
                7,
                ['teal', 'blue', 'gold', 'plum', 'leaf', 'pink'][i * 2 + j],
                2
              )
            )
          )
        ),
        { scale: 1.72, angle: -5 }
      ) +
      p('app', 222 + 139 * u, 109 + 54 * u, 0.24 + 0.89 * u, 6 * u)
  ),
  powiadomienie: scene(
    'peach',
    (k, t, p) =>
      k.shadow(227, 307, 168) +
      k.at(178, 165, phone(k, t, p('chat', 0, 0, 0.41)), { scale: 1.66, angle: -9 }) +
      p('bell', 321, 152, 1.35) +
      badge(k, 380, 86, 32, 'red', k.write('1', 0, 0, 34, 'paper')) +
      k.burst(327, 178, 78, k.span(t, 0.15, 0.79), {
        count: 5,
        from: 0.09,
        to: 0.48,
        tone: 'orange',
      })
  ),
  'zalogować się': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(241, 290, 180) +
      k.at(
        204,
        166,
        screen(k, t, profile(k, 0, -13, 22) + k.at(0, 26, passcode(k, t), { scale: 0.59 })),
        { scale: 1.82 }
      ) +
      p('unlocked', 347, 185, 1.15, 7) +
      p('check', 242, 229, 0.63 * u)
  ),
  pobrać: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(228, 305, 147) +
      k.cloud(230, 85, 255) +
      p('laptop', 234, 224, 1.37) +
      k.arrow(230, 84, 230, 212, { tone: 'coral', width: 16, grow: u })
  ),
  usunąć: scene('rose', deletePhoto, 0.33),
  wyłączyć: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(232, 311, 176) +
      k.at(
        208,
        158,
        screen(
          k,
          t,
          box(k, 0, 0, 143, 89, 4, u > 0.64 ? '#272843' : 'sky') +
            k.line('M-9-18C-34-7-22 26 0 26S34-9 10-18M0-29V1', 'coral', 8)
        ),
        { scale: 1.93 }
      ) +
      k.hand(328 - 109 * u, 198 - 59 * u, 103, { whose: 'rudek', angle: -58 })
  ),
  nagrać: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(224, 287, 156) +
      p('camera', 194, 164, 1.68, -7) +
      badge(
        k,
        333,
        138,
        56,
        'paper',
        k.oval(0, 0, 28 + 3 * k.swing(t, 4), 28 + 3 * k.swing(t, 4), 'red')
      ) +
      k.hand(395 - 54 * u, 217 - 57 * u, 102, { angle: -35, whose: 'profesor' })
  ),
  kliknąć: scene('sky', clickDemo),
  udostępnić: scene(
    'mint',
    (k, t, p, u) =>
      k.line('M153 171L309 89M153 171L309 255', 'teal', 11, u) +
      p('file', 107, 174, 1.15, -7) +
      p('fox', 355, 92, 0.87, 8, 'left') +
      p('rabbit', 357, 259, 0.86, -5, 'left') +
      p('file', 181 + 83 * u, 146 - 30 * u, 0.43 * u, 10) +
      p('file', 181 + 83 * u, 192 + 33 * u, 0.43 * u, -10)
  ),
  strona: close('butter', 'browser', 2.03, 317, -4),
  wyszukiwarka: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(229, 304, 155) +
      k.at(223, 150, browser(k, t, k.at(0, -5, searchBox(k, t, p), { scale: 0.75 })), {
        scale: 1.81,
      }) +
      p('magnifier', 218 + 52 * u, 162, 1.23, 6)
  ),
  przeglądarka: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(238, 306, 187) +
      p('browser', 171, 171, 1.59, -8) +
      p('globe', 329, 199 - 19 * u, 1.33)
  ),
  wyszukać: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(228, 305, 182) +
      box(k, 229, 182, 367, 229, 22, 'paper', 6) +
      k.at(230, 103, searchBox(k, t, p), { scale: 2.15 }) +
      times(
        3,
        (i) =>
          box(k, 102, 181 + 39 * i, 33, 28, 5, ['teal', 'blue', 'gold'][i]) +
          rule(k, 139, 181 + 39 * i, 120 + 56 * (i % 2), i === 0 ? 'pine' : '#7d7299', 10)
      ) +
      p('pointer', 392 - 42 * u, 163, 0.67)
  ),
  skopiować: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(225, 303, 170) +
      p('file', 155, 156, 1.6, -7) +
      k.at(0, 0, p('file', 157 + 147 * u, 192, 1.61, 8), { opacity: u }) +
      k.arrow(220, 63, 315, 83, { tone: 'blue', bend: 26, width: 8, grow: u })
  ),
  wkleić: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(231, 293, 181) +
      k.at(
        156,
        169,
        box(k, 0, 0, 149, 202, 15, 'teal', 5) +
          box(k, 0, 1, 128, 177, 6, 'paper') +
          box(k, 0, -89, 77, 32, 8, 'steel', 5) +
          p('file', 0, 3, 0.76),
        { angle: -7 }
      ) +
      p('browser', 332, 188, 1.31, 3) +
      p('file', 166 + 157 * u, 150, 0.73, 6, 'coral')
  ),
  wydrukować: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(225, 309, 178) +
      p('printer', 261, 171, 1.67, 0, true) +
      p('file', 103, 103, 0.85, -11, 'blue') +
      k.arrow(113, 163, 166, 211, { bend: -14, width: 7, grow: u })
  ),
  wysłać: scene('sky', (k, t, p) => {
    const u = k.ramp(t, 0.07, 0.85);
    return (
      k.at(
        116,
        198,
        phone(
          k,
          t,
          profile(k, 0, -31, 17) +
            rule(k, -25, 0, 45, 'steel', 5) +
            rule(k, -25, 11, 30, 'steel', 5) +
            k.arrow(-20, 36, 21, 36, { tone: 'teal', width: 6 })
        ),
        { scale: 1.27, angle: -8 }
      ) +
      passing(
        k,
        t,
        k.motion(189 + 78 * u, 149, 84, { tone: '#77a5dc', angle: -22, opacity: 4 * u * (1 - u) }) +
          p('envelope', 124 + 262 * u, 202 - 108 * u, 1.13, -13)
      ) +
      k.arrow(212, 264, 362, 193, { tone: 'teal', bend: -32, width: 9, grow: tick(k, t) })
    );
  }),
  odpisać: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(216, 308, 148) +
      p('mobile', 232, 171, 1.71) +
      p('chat', 299, 109, 0.91, -4, 'blue') +
      k.at(161, 226, p('chat', 0, 0, 0.92 * u, 3), { sx: -1 }) +
      k.arrow(377, 182, 278, 247, { bend: -63, tone: 'coral', width: 9, grow: u })
  ),
  oddzwonić: scene('lilac', callBack),
  aktualizacja: scene('mint', updateApp),
  'zawiesić się': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(237, 313, 179) +
      k.at(
        222,
        167,
        screen(
          k,
          t,
          times(8, (i) =>
            k.at(0, 1, k.oval(0, -29, 6, 6, 'teal', 1 - i / 10), {
              angle: 45 * i + 360 * k.ramp(t, 0.03, 0.34),
            })
          )
        ),
        { scale: 2.1 }
      ) +
      p('pointer', 349 + 9 * k.shake(t, 0.44, 0.63), 231, 0.87) +
      k.at(
        365,
        104,
        times(6, (i) =>
          k.at(0, 0, k.line('M0 0V-40M0-20L-9-29M0-20L9-29', 'blue', 5), { angle: 60 * i })
        ),
        { scale: u }
      )
  ),
  połączenie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(232, 295, 181) +
      k.at(122, 175, phone(k, t, p('fox', 0, 0, 0.59)), { scale: 1.31, angle: -6 }) +
      k.at(356, 175, phone(k, t, p('bear', 0, 0, 0.61, 0, 'left')), { scale: 1.31, angle: 6 }) +
      k.at(237, 96, p('handle', 0, 0, 0.67), { scale: u }) +
      k.at(239, 196, soundBars(k, t), { scale: 0.81 })
  ),
  urządzenie: scene(
    'sky',
    (k, t, p) =>
      k.shadow(233, 305, 177) +
      p('laptop', 233, 155, 1.87) +
      p('mobile', 371, 221, 1.07, 8) +
      k.watch(116, 225, 32, { angle: -18, time: 7 + 0.3 * k.swing(t) })
  ),
  sprzęt: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(231, 309, 211) +
      p('printer', 120, 145, 1.04) +
      p('monitor', 304, 145, 1.27) +
      p('keyboard', 188, 246, 1.1, -3, { key: 4 + 2.7 * k.swing(t) }) +
      p('mouseButton', 338, 248, 0.58, 8 * u)
  ),
  sieć: scene(
    'sky',
    (k, t, p, u) =>
      k.line('M239 162L105 95M235 163L344 96M232 166L87 254M235 166L394 252', 'teal', 8, u) +
      p('globe', 235, 181, 1.1) +
      p('mobile', 92, 90, 0.79) +
      p('laptop', 364, 95, 0.89) +
      p('printer', 93, 258, 0.8) +
      p('tower', 382, 250, 0.87)
  ),
  wtyczka: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 296, 187) +
      box(k, 367, 169, 158, 183, 22, 'paper', 6) +
      k.oval(367, 169, 71, 71, 'steel') +
      k.line('M367 132v1M367 206v1', 'navy', 16) +
      k.line(k.d`M${46 + 106 * u} 207Q${46 + 106 * u} 283 -15 280`, 'navy', 14) +
      p('plug', 148 + 106 * u, 169, 1.36, 90)
  ),
  'rozładować się': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(222, 316, 157) +
      k.at(
        211,
        166,
        phone(
          k,
          t,
          k.at(0, -12, battery(k, t, 0.96 - 0.88 * u), { scale: 0.48 }) +
            k.write(Math.round(97 - 93 * u), 0, 29, 25, 'wine')
        ),
        { angle: -6, scale: 1.78 }
      ) +
      p('bolt', 348, 156, 0.93) +
      k.arrow(360, 226, 360, 287, { tone: 'red', width: 11, grow: u })
  ),
  zablokować: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(219, 314, 154) +
      p('mobile', 188, 165, 1.71, -6) +
      p('padlock', 276, 179 - 17 * u, 1.36, 8) +
      p('no', 371, 216, 0.65 * u)
  ),
  nadawca: mail(true),
  odbiorca: mail(false),
};
