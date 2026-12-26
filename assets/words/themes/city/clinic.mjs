import { scene } from './stage.mjs';
import { box, badge, times, plus } from './paint.mjs';
import { rule, page } from './paper.mjs';
import { phone } from './things.mjs';
import { desk } from './work.mjs';

function reschedule(k, t, p, u) {
  return (
    k.shadow(236, 303, 197) +
    box(k, 209, 179, 311, 245, 21, 'teal', 8) +
    box(k, 209, 196, 284, 183, 12, 'paper') +
    [-1, 1].map((s) => box(k, 209 + s * 82, 61, 24, 52, 10, 'navy', 3)).join('') +
    box(k, 203, 151, 226, 65, 11, '#e3e7ed') +
    box(k, 203, 237, 226, 66, 11, '#d7f0db') +
    k.write('10:00', 161, 151, 34, 'navy') +
    k.write('16:00', 161, 237, 34, 'pine') +
    k.line('M100 151H224', 'red', 6, u) +
    badge(k, 274, 147 + 89 * u, 26, 'leaf', plus(k, 0, 0, 18)) +
    k.arrow(348, 141, 346, 241, { tone: 'coral', width: 12, bend: 93, grow: u })
  );
}

function waitingRoom(k, t, p) {
  const fish = (x, y, tone, dir) =>
    k.at(
      x,
      y,
      k.path('M-16 0L-34-12V12Z', tone) +
        k.oval(0, 0, 21, 14, tone) +
        k.oval(9, -3, 4, 4, 'navy') +
        k.line('M-7-8q-8 9 0 16', 'cream', 4),
      { sx: dir }
    );
  return (
    k.shadow(237, 306, 211) +
    box(k, 368, 244, 142, 107, 9, 'wood', 4) +
    box(k, 368, 138, 150, 123, 12, 'navy', 6) +
    box(k, 368, 139, 135, 105, 6, 'sky') +
    k.line('M312 108H424', '#eaffff', 6) +
    k.line('M319 186l3-24M324 186l10-17M404 186l7-21', 'pine', 6) +
    fish(380 + 13 * k.swing(t), 135, 'orange', -1) +
    fish(358 - 11 * k.swing(t), 165, 'blue', 1) +
    k.bench(163, 308, 265, { tone: 'teal' }) +
    p('rabbit', 151, 192, 1.17, -2, {
      action: 'worry',
      paws: [
        [-29, 50],
        [29, 50],
      ],
      hold: p('stub', 0, 48, 0.48, 6, '12'),
    }) +
    p('clock', 231, 77, 0.76, 0, 10.5)
  );
}

export const clinic = {
  'umówić się na wizytę': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(226, 307, 154) +
      p('monthly', 179, 149, 1.66, -3) +
      p('doctor', 333, 204, 1.22, 5, 'glad') +
      p('check', 164, 191, 0.67 * u)
  ),
  'jaki jest najbliższy wolny termin': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(236, 301, 172) +
      p('monthly', 213, 174, 1.87) +
      k.arrow(387, 130, 233, 212, { tone: 'coral', width: 10, grow: u, bend: -16 }) +
      p('question', 371, 83, 0.68)
  ),
  'lekarz rodzinny': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(228, 305, 197) +
      p('doctor', 126, 169, 1.51, 0, 'show') +
      p('rabbit', 323, 160, 1.32, -5, 'left') +
      p('child', 306, 249 + 5 * k.swing(t), 0.79, 8) +
      k.heart(241, 86, 26 * u)
  ),
  teleporada: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(226, 313, 173) +
      k.at(
        179,
        170,
        phone(k, t, p('doctor', 0, -7, 0.54, 0, 'talk') + box(k, 0, 49, 26, 13, 5, 'leaf')),
        { scale: 1.75, angle: -6 }
      ) +
      p('handle', 336, 145 - 10 * u, 1.15, 12 * k.swing(t, 3)) +
      times(3, (i) => k.oval(307 + i * 33, 244, 9, 10 + 11 * k.swing(t, 4, i / 5) ** 2, 'teal'))
  ),
  'przełożyć wizytę': scene('lilac', reschedule),
  'odwołać wizytę': scene(
    'rose',
    (k, t, p, u) =>
      k.shadow(229, 310, 191) +
      p('calendar', 187, 168, 1.75, -6, 12) +
      badge(k, 102, 254, 45, 'leaf', plus(k, 0, 0, 27)) +
      p('no', 355, 218, 1.13 * u)
  ),
  'czy potrzebuję skierowania': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 302, 181) +
      p('doctor', 134, 185, 1.39, 4, 'show') +
      p('medical', 301, 179, 1.48, 8) +
      p('question', 378, 102 - 9 * u, 0.73)
  ),
  'czy mają państwo ten lek': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(226, 307, 188) +
      p('pharmacy', 152, 177, 1.53) +
      p('medicine', 338, 191, 1.37, 8) +
      k.write('?', 259, 99 - 17 * u, 54, 'teal')
  ),
  'zrealizować receptę': scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(239, 302, 196) +
      p('medical', 128, 178, 1.49, -7) +
      p('medicine', 353, 192, 1.34) +
      k.arrow(175, 63, 328, 72, { bend: 41, grow: u, tone: 'leaf', width: 10 }) +
      p('capsule', 261, 232, 0.62, 21)
  ),
  zamiennik: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 304, 189) +
      p('medicine', 125, 188, 1.35, -4, 'blue') +
      p('medicine', 354, 188, 1.35, 4, 'coral') +
      k.arrow(193, 117, 287, 117, { bend: 27, width: 8, grow: u, tone: 'teal' }) +
      k.arrow(287, 214, 193, 214, { bend: 27, width: 8, grow: u, tone: 'coral' })
  ),
  poradnia: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(223, 308, 146) +
      p('tower', 211, 169, 1.76) +
      badge(k, 211, 102, 53, 'paper', plus(k, 0, 0, 37, 'red')) +
      p('doctor', 346, 222 - 8 * u, 0.98, 4, 'wave')
  ),
  'rejestracja telefoniczna': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(232, 306, 183) +
      box(k, 161, 256, 230, 67, 7, 'wood', 4) +
      p('counter', 164, 155, 1.49, 0, 1) +
      p('clerk', 160, 154, 0.8, 0, 'talk') +
      box(k, 166, 224, 255, 16, 6, 'wood', 4) +
      p('handle', 351, 147, 1.24, 8 * k.swing(t, 2)) +
      p('calendar', 308, 251, 0.74 * u, 8, 7) +
      badge(k, 112, 261, 27, 'leaf', plus(k, 0, 0, 18))
  ),
  'mam wizytę na dziesiątą': scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(231, 305, 175) +
      p('doctor', 147, 184, 1.41, 0, 'show') +
      k.clock(323, 139, 112, { time: 10, tone: 'blue' }) +
      k.check(331, 252, 31, 'leaf', u)
  ),
  poczekalnia: scene('butter', waitingRoom),
  'do którego gabinetu mam iść': scene(
    'sky',
    (k, t, p, u) =>
      k.door(113, 302, 237, { open: 0 }) +
      k.door(368, 297, 229, { open: 0.03 }) +
      badge(k, 117, 121, 35, 'teal', k.write('1', 0, 0, 36, 'paper')) +
      badge(k, 367, 125, 35, 'teal', k.write('2', 0, 0, 36, 'paper')) +
      p('doctor', 241, 237, 0.96, 2, 'show') +
      p('question', 239, 118 - 17 * u, 0.59)
  ),
  'odebrać wyniki badań': scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(232, 307, 161) +
      k.at(
        191,
        160,
        page(
          k,
          plus(k, -24, -39, 18, 'red') +
            rule(k, 13, -37, 33) +
            k.line('M-42 9H-27L-19-4L-6 28L8-10L22 7H41', 'teal', 5) +
            rule(k, -39, 44, 74)
        ),
        { scale: 1.75, angle: -7 }
      ) +
      p('flask', 338, 199 - 7 * u, 1.29, 5, 'plum') +
      k.check(271, 247, 33, 'leaf', u)
  ),
  farmaceuta: scene(
    'mint',
    (k, t, p, u) =>
      p('scientist', 214, 133, 1.45, -2, 'talk') +
      desk(k, 'teal', 379) +
      p('medicine', 100, 186, 0.61, 0, 'blue') +
      p('medicine', 348, 183 - 12 * u, 0.84) +
      p('capsule', 227, 239, 0.54, 38) +
      badge(k, 369, 68, 35, 'leaf', plus(k, 0, 0, 22))
  ),
  'kod e-recepty': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(223, 308, 155) +
      k.at(
        187,
        167,
        phone(
          k,
          t,
          plus(k, 0, -36, 20, 'red') +
            k.write('2971', 0, 7, 23, 'navy') +
            rule(k, -31, 27, 61, 'teal', 3)
        ),
        { scale: 1.71, angle: -5 }
      ) +
      p('medicine', 325, 202 - 7 * u, 1.22, 7)
  ),
  'bez recepty': scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(235, 297, 181) +
      p('medicine', 138, 179, 1.54) +
      k.at(0, 0, p('medical', 325, 167, 1.33, 9), { opacity: 0.72 }) +
      k.cross(325, 152, 78, 'red', u)
  ),
  'apteka dyżurna': scene(
    'night',
    (k, t, p, u) =>
      k.moon(74, 76, 37) +
      k.shadow(236, 295, 180) +
      k.oval(245, 186, 196, 151, 'glow', 0.71 + 0.2 * u) +
      p('pharmacy', 216, 157, 1.54) +
      badge(k, 362, 219, 57, 'teal', k.write('24', 0, 0, 47, 'paper')) +
      k.sparkle(373, 73, 11 + 6 * k.swing(t))
  ),
};
