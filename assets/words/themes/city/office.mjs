import { scene, close } from './stage.mjs';
import { box, badge, tick, times, glint, seal, heart } from './paint.mjs';
import { rule, signature } from './paper.mjs';
import { desk } from './work.mjs';
import { barcode } from './post.mjs';

export function townHall(k, t, p) {
  return (
    p('tower', 0, 8, 0.94) +
    box(k, 0, -36, 122, 23, 4, 'paper', 3) +
    box(k, 0, 50, 53, 52, 5, 'navy') +
    box(k, -11, 52, 17, 45, 2, 'sky') +
    box(k, 11, 52, 17, 45, 2, 'sky') +
    seal(k, 0, -36, 10, 'coral') +
    p('flag', 12, -83, 0.34)
  );
}

function sealOnPaper(k, t, p) {
  const mark = tick(k, t, 0.42, 0.46);
  const lower = k.hold(t, 0.17, 0.41, 0.49, 0.68);
  return (
    k.shadow(236, 294, 173) +
    k.path('M36 174L372 161L445 283L123 315Z', 'paper') +
    k.line('M100 191L184 187M115 214L245 207M133 237L229 231', '#bcb7bb', 8) +
    k.at(293, 239, k.line(k.disc(0, 0, 57), 'red', 7) + seal(k, 0, 0, 40, 'red'), {
      sy: 0.47,
      opacity: mark,
    }) +
    p('stamp', 264 + 24 * lower, 113 + 52 * lower, 1.28, -8 * (1 - lower), true)
  );
}

export function checked(k, t, p, positive = true) {
  const u = tick(k, t, 0.24, 0.51);
  const label = positive ? 'check' : 'no';
  return (
    k.shadow(221, 305, 168) +
    p('form', 187, 167, 1.71, -7) +
    k.at(322, 195, p(label, 0, 0, 1.2), { scale: u, angle: 9 * k.shake(t, 0.45, 0.72) }) +
    k.burst(322, 195, 68, k.span(t, 0.42, 0.75), { tone: positive ? 'leaf' : 'red', width: 7 })
  );
}

function municipalOffice(k, t, p, u) {
  return (
    k.shadow(237, 314, 213) +
    box(k, 240, 201, 420, 214, 11, 'cream', 6) +
    box(k, 240, 106, 443, 25, 9, 'navy', 5) +
    p('flag', 241, 57, 0.56) +
    times(4, (i) => {
      const x = 87 + 102 * i;
      return (
        box(k, x, 208, 91, 135, 6, 'wood', 4) +
        box(k, x, 205, 80, 120, 5, 'sky') +
        badge(k, x, 143, 21, 'navy', k.write(i + 1, 0, 0, 22, 'paper')) +
        (i === 1
          ? p('clerk', x, 216, 0.68, 0, 'talk')
          : k.line(k.d`M${x - 29} 213l23-30M${x - 21} 223l21-29`, '#e5f4ff', 6)) +
        box(k, x, 263, 96, 12, 4, 'teal', 2)
      );
    }) +
    p('form', 167 + 27 * u, 276 - 9 * u, 0.5, 8)
  );
}

function rejected(k, t, p) {
  const down = k.hold(t, 0.1, 0.33, 0.41, 0.62);
  const mark = k.hold(t, 0.3, 0.38, 0.77, 0.94);
  return (
    k.shadow(240, 307, 187) +
    k.at(
      189,
      176,
      box(k, 0, 0, 273, 236, 12, 'paper', 7) +
        box(k, -35, -87, 148, 13, 6, 'navy') +
        k.bench(-12, 42, 155, { tone: 'wood', metal: 'navy' }) +
        k.line('M-110 66H-9M-110 85H21', '#aaa8bc', 8),
      { angle: -7 }
    ) +
    k.at(273, 232, k.line(k.disc(0, 0, 55), 'red', 8) + k.cross(0, 0, 36, 'red'), {
      opacity: mark,
      angle: -8,
    }) +
    p('stamp', 365 - 88 * down, 109 + 55 * down, 1.08, 11 * (1 - down), true)
  );
}

function courierRide(k, t, p, u) {
  const x = 202 + 44 * u;
  return (
    k.shadow(x, 311, 182) +
    k.line('M45 314H435', 'steel', 8) +
    k.at(
      x,
      179,
      k.line('M-28 107H78L113 73L126 109', 'teal', 15) +
        k.line('M115 73L98-23', 'navy', 12) +
        p('wheel', -29, 109, 0.32) +
        p('wheel', 127, 109, 0.32) +
        p('parcel', -95, 30, 1.03, -5) +
        k.line('M-169 50L-15 33', 'wine', 12) +
        k.line('M-165 95H-4', 'navy', 10) +
        p('courier', 13, -3, 1.38, 4, {
          paws: [
            [-40, 47],
            [60, -7],
          ],
        }) +
        k.line('M80-12H135', 'teal', 15) +
        k.oval(97, -11, 15, 15, 'orange') +
        k.motion(-139, -47, 42, { tone: '#c47747', opacity: u })
    )
  );
}

export const office = {
  urząd: scene('sky', municipalOffice),
  wniosek: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(216, 308, 165) +
      p('form', 184, 169, 1.74, -8) +
      p('folder', 326, 231 - 15 * u, 1.19, 7)
  ),
  wypełnić: scene(
    'mint',
    (k, t, p) => {
      const filled = [0.06, 0.32, 0.58].map((start) => tick(k, t, start, start + 0.18));
      const turn = k.ramp(t, 0.24, 0.32) + k.ramp(t, 0.5, 0.58);
      const position = filled[0] + filled[1] + filled[2] - turn;
      return (
        k.shadow(216, 310, 146) +
        p('blank', 183, 172, 1.83) +
        times(3, (i) => rule(k, 116, 141 + 53 * i, 1 + 123 * filled[i], 'blue', 7)) +
        k.at(0, 0, p('pen', 187 + 123 * Math.max(0, position), 70 + 53 * turn, 1.26, 45), {
          opacity: k.hold(t, 0.01, 0.06, 0.77, 0.83),
        })
      );
    },
    0.455
  ),
  złożyć: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(210, 308, 175) +
      p('counter', 285, 169, 1.72, 0, '3') +
      k.at(98 + 155 * u, 251 - 33 * u, p('form', 0, 0, 0.85, 27 - 18 * u)) +
      k.hand(62 + 130 * u, 302 - 48 * u, 101, { angle: 43, pose: 'grab', whose: 'profesor' })
  ),
  zaświadczenie: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(226, 315, 140) + p('fileStamp', 222, 162, 1.82, -8) + p('check', 346, 222, 0.82 * u)
  ),
  opłata: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(205, 305, 163) +
      p('receipt', 174, 170, 1.75, -6, '25') +
      p('coin', 299, 239, 1.07, 0, '5') +
      p('cash', 331, 186 - 54 * u, 1.22, 9)
  ),
  odebrać: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(236, 298, 180) +
      p('counter', 148, 178, 1.52) +
      p('envelope', 172 + 136 * u, 192 + 34 * u, 1.12 + 0.29 * u, -8) +
      k.hand(225 + 135 * u, 231 + 34 * u, 113, { angle: -51, pose: 'grab', whose: 'rudek' })
  ),
  załatwić: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(240, 309, 178) +
      p('clerk', 135, 175, 1.44, 4, 'glad') +
      p('folder', 325, 202, 1.33, 6) +
      p('check', 320, 123, 0.94 * u)
  ),
  'karta pobytu': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(222, 304, 168) +
      p('passport', 174, 164, 1.66, -13) +
      p('idCard', 285, 201, 1.63, 9, 'teal') +
      p('house', 334, 97 - 16 * u, 0.79)
  ),
  'dowód osobisty': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 297, 176) +
      p('idCard', 228, 166, 2.12, -6) +
      k.at(368, 242, badge(k, 0, 0, 44, 'blue', seal(k, 0, 0, 24, 'paper')), { scale: u })
  ),
  podpis: scene('peach', (k, t, p) => {
    const u = tick(k, t, 0.07, 0.54);
    return k.at(
      228,
      175,
      box(k, 0, 0, 337, 205, 8, 'paper', 6) +
        rule(k, -127, -65, 169, '#b1afb5', 8) +
        rule(k, -127, -42, 217, '#b1afb5', 8) +
        rule(k, -124, 53, 230, '#ba9b86', 5) +
        k.cross(-127, 33, 12, 'red') +
        k.at(0, 33, signature(k, t), { scale: 2.55 }) +
        p('pen', -59 + 213 * u, -40, 1.18, 30),
      { angle: -6 }
    );
  }),
  załącznik: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 306, 163) +
      p('envelope', 182, 179, 1.76, -9) +
      p('document', 312, 171, 1.44, 10) +
      p('clip', 305, 108 - 27 * u, 0.78, 4)
  ),
  pieczątka: scene('mint', sealOnPaper, 0.71),
  przedłużyć: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(230, 305, 177) +
      p('calendar', 129, 181, 1.21, -6, 16) +
      p('calendar', 351, 181, 1.21, 6, 23) +
      k.arrow(126, 79, 340, 78, { bend: 61, width: 10, tone: 'teal', grow: u }) +
      badge(k, 240, 234, 47, 'leaf', k.write('+7', 0, 0, 34, 'paper'))
  ),
  formularz: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(226, 310, 154) +
      p('blank', 218, 169, 1.87, -6) +
      k.arrow(391, 143, 307, 154 + 55 * u, { bend: -23, grow: u, width: 11, tone: 'teal' })
  ),
  obywatelstwo: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(212, 316, 160) +
      p('flag', 296, 148, 1.51) +
      p('passport', 162, 184, 1.61, -6) +
      p('check', 324, 230, 0.78 * u)
  ),
  urzędnik: scene(
    'mint',
    (k, t, p) =>
      p('clerk', 210, 140, 1.48, 2, 'talk') +
      desk(k, 'wood', 365) +
      p('stamp', 350, 188, 0.66) +
      p('folder', 127, 192, 0.73, -5)
  ),
  decyzja: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(239, 316, 189) +
      box(k, 240, 228, 275, 166, 13, 'blue', 6) +
      p('document', 239, 186 - 54 * u, 1.32, -3) +
      k.path('M103 153L241 235L377 153V291Q377 307 361 307H120Q103 307 103 291Z', 'sky') +
      k.line('M114 295L204 222M365 295L277 223', '#588dc0', 5) +
      badge(k, 240, 237, 33, 'red', seal(k, 0, 0, 20, 'gold')) +
      p('check', 396, 97, 0.67 * u) +
      p('no', 83, 97, 0.67 * u)
  ),
  zgoda: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(234, 307, 202) +
      p('rabbit', 124, 188, 1.37, 3, {
        action: 'glad',
        paws: [
          [-47, 46],
          [82, 31],
        ],
      }) +
      p('bear', 354, 188, 1.37, -3, {
        action: 'glad',
        paws: [
          [-77, 31],
          [46, 45],
        ],
      }) +
      p('check', 242, 91 - 18 * u, 0.85 * u)
  ),
  zezwolenie: scene(
    'sky',
    (k, t, p, u) =>
      k.door(316, 312, 253, { open: u }) +
      p('document', 151, 173, 1.6, -7) +
      p('check', 214, 210, 0.93 * u)
  ),
  meldunek: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(218, 304, 173) +
      p('house', 146, 181, 1.69) +
      p('idCard', 316, 228, 1.19, 10) +
      p('marker', 309, 110 - 15 * u, 0.84)
  ),
  'akt urodzenia': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(237, 302, 177) +
      p('scroll', 157, 156, 1.64, -9) +
      p('child', 328, 190 + 5 * k.swing(t), 1.46, 9) +
      heart(k, 240, 86, 24 * u)
  ),
  tożsamość: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(232, 303, 193) +
      p('fox', 123, 170, 1.48, 3) +
      p('idCard', 327, 184, 1.53, 0) +
      p('fox', 265, 195, 0.48, 0) +
      k.check(328, 265, 34, 'leaf', u)
  ),
  cudzoziemiec: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(235, 315, 192) +
      p('globe', 175, 155, 1.67) +
      p('suitcase', 342, 190, 1.35, 7) +
      p('passport', 147 + 38 * u, 245, 0.91, -8, 'blue')
  ),
  pełnomocnictwo: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(226, 306, 190) +
      p('rabbit', 114, 199, 1.17, 7, 'show') +
      p('clerk', 375, 191, 1.28, -4, 'left') +
      p('document', 166 + 101 * u, 181, 1.05, 6) +
      k.arrow(116, 73, 314, 73, { grow: u, bend: 37, width: 10, tone: 'teal' })
  ),
  potwierdzić: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(226, 298, 173) +
      p('monitor', 218, 173, 1.83) +
      box(k, 217, 154, 260, 134, 8, 'paper') +
      p('robot', 152, 151, 0.71, -6) +
      box(k, 273, 153, 85, 80, 11, 'steel') +
      box(k, 273, 153, 71, 66, 8, 'paper') +
      k.check(273, 152, 34, 'leaf', u) +
      k.hand(353 - 66 * u, 242 - 67 * u, 112, { angle: -43, pose: 'point', whose: 'rudek' })
  ),
  koperta: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(233, 303, 177) +
      k.letter(238, 205, 286, {
        open: 0.74 * u,
        tone: 'cream',
        sheet: rule(k, -62, -6, 114, 'blue'),
      }),
    0.065
  ),
  'list polecony': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(225, 302, 167) +
      p('envelope', 231, 164, 2.11, -6) +
      k.at(318, 210, barcode(k, 0, 0, 103), { angle: -6 }) +
      p('postalStamp', 343, 82, 0.55 + 0.12 * u, -6)
  ),
  awizo: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(221, 311, 175) +
      p('postbox', 174, 176, 1.68) +
      k.at(
        242 + 87 * u,
        184 + 24 * u,
        box(k, 0, 0, 159, 122, 4, 'paper', 4) +
          p('parcel', -39, 0, 0.41) +
          rule(k, 0, -24, 60, 'navy', 6) +
          rule(k, 0, -2, 46) +
          rule(k, 0, 20, 51),
        { angle: 11 }
      )
  ),
  numerek: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(234, 307, 153) +
      p('counter', 166, 166, 1.66, 0, '42') +
      p('stub', 308 + 11 * u, 199, 1.46, 12)
  ),
  odrzucić: scene('rose', rejected, 0.68, 4300),
  wymagać: scene(
    'peach',
    (k, t, p, u) =>
      p('clerk', 129, 163, 1.38, 4, 'show') +
      desk(k, 'wood', 392) +
      p('list', 317, 151, 1.42, 6) +
      k.at(369, 221, badge(k, 0, 0, 49, 'coral', k.write('!', 0, 0, 47, 'cream')), { scale: u })
  ),
  niezbędny: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(239, 302, 176) +
      p('padlock', 348, 171, 1.32) +
      p('key', 100 + 66 * u, 184, 1.33, 30) +
      k.burst(176, 182, 96, k.span(t, 0.11, 0.74), { tone: 'orange', count: 8 })
  ),
  pobyt: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(242, 306, 190) +
      p('house', 253, 145, 1.57) +
      p('suitcase', 127, 224, 1.02, -8) +
      p('calendar', 349, 223, 1.01, 8, 7) +
      glint(k, t, 353, 163, 10 * u)
  ),
  odwołanie: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(222, 303, 163) +
      p('fileStamp', 140, 152, 1.45, -8) +
      p('no', 181, 222, 0.73) +
      p('envelope', 342, 213, 1.14, 8) +
      k.arrow(342, 131, 229, 76, { grow: u, bend: 75, tone: 'blue', width: 10 })
  ),
  nieważny: scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(233, 300, 178) +
      p('fareTicket', 197, 176, 1.81, -8) +
      p('calendar', 353, 100, 1.01, 8, 1) +
      p('no', 346, 222, 0.95 * u, -4)
  ),
  rejestracja: scene(
    'sky',
    (k, t, p, u) =>
      p('counter', 185, 170, 1.71, 0, 1) +
      p('doctor', 179, 175, 0.88, 0, 'talk') +
      box(k, 185, 246, 287, 20, 7, 'wood', 5) +
      p('calendar', 344, 191 - 12 * u, 1.25, 8, 14)
  ),
  zameldowanie: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(224, 312, 165) +
      p('tower', 186, 173, 1.67) +
      p('suitcase', 319, 213, 1.02, 6) +
      p('key', 221 + 39 * u, 176, 1.05, 5)
  ),
  przesyłka: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(232, 311, 178) +
      p('parcel', 220, 168, 2.08, -3) +
      p('postalStamp', 321, 106, 0.49, 13) +
      glint(k, t, 152, 89, 13 * u)
  ),
  kurier: scene('sky', courierRide),
  paczkomat: close('sky', 'locker', 1.98, 325),
  kalendarz: close('lilac', 'monthly', 2.12, 314, -5),
};
