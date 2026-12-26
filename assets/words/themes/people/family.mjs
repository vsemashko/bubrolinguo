import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  bloom,
  bolt,
  book,
  cup,
  drop,
  flower,
  gift,
  heart,
  sparkles,
  star,
  waves,
} from './props.mjs';

export const bowTie = (k) =>
  k.path('M-29-119L0-108L30-119L28-90L0-102L-29-90Z', 'navy') + k.oval(0, -106, 8, 8, 'red');
const veil = (k) =>
  k.path('M-68-65Q-39-98 9-86Q61-93 84-37Q5-86-68-44Z', 'paper') +
  [-47, -18, 11, 40].map((x) => bloom(k, x, -69, 16, 'paper')).join('');

/** A ring and stone with one broad glint. */
export function ring(k, x, y, r, stone = true, angle = 0) {
  return place(
    k,
    x,
    y,
    r / 49,
    k.line(k.disc(1, 3, 44), '#bb6f29', 13) +
      k.line(k.disc(0, 0, 44), 'gold', 11) +
      k.line('M-41-12Q-38-27-23-37', '#fffada', 6) +
      (stone
        ? k.path('M-27-55L-15-72H15L27-55L0-32Z', 'sky') +
          k.path('M-27-55L-7-55L0-32L-27-55M27-55L7-55L0-32Z', 'blue') +
          k.path('M-7-55L0-72L7-55Z', '#fffeff')
        : ''),
    angle
  );
}
export function couple(k, t, x, y, r = 50) {
  return (
    ring(k, x - 0.64 * r, y - 0.07 * r, r, false) +
    ring(k, x + 0.64 * r, y + 0.07 * r, r, false) +
    k.sparkle(x + r, y - 0.79 * r, r * 0.35 * k.beat(t, 0.22, 0.67))
  );
}
export function starry(k, t, x, y, r = 80) {
  return repeat(6, (i) => {
    const f = (t * 2 + i / 6) % 1;
    return star(
      k,
      x + r * Math.cos(i * 1.52),
      y - 82 * f,
      18 * Math.sin(Math.PI * f),
      i % 2 ? 'gold' : 'coral',
      f * 132
    );
  });
}

function bun(k) {
  return (
    k.oval(18, -77, 28, 21, 'steel') +
    k.path('M-72-38Q-48-92 17-70Q67-69 72-29Q32-50 13-57Q-27-36-72-38Z', 'steel')
  );
}
function cap(k, tone = 'blue') {
  return (
    k.path('M-69-41C-58-113 62-110 71-35Q-5-51-69-41Z', tone) +
    k.line('M-36-41H82', 'navy', 10) +
    k.oval(-3, -90, 8, 6, tone)
  );
}

function photo(k, t, kind, x, y, r, options = {}, chosen = false) {
  const { frame = 'paper', ...rest } = options;
  const pulse = 0.5 + 0.5 * k.swing(t, 2);
  return k.at(
    x,
    y,
    k.oval(1, 5, r + 6, r + 6, '#834d55', 0.17) +
      k.oval(0, 0, r + 6, r + 6, chosen ? 'coral' : frame) +
      k.oval(0, 0, r - 2, r - 2, chosen ? '#fff5b0' : '#bde6df') +
      place(k, 0, 4, r / 112, portrait(k, t, kind, rest)) +
      (chosen ? k.line(k.disc(0, 0, r + 12 + 4 * pulse), 'coral', 5, 0.85 - pulse * 0.53) : '')
  );
}

// The line is descent, the two interlocking bands are marriage. Only the relative in question glows.
function inLaw(k, t, man, elder) {
  const chosen = elder ? 0 : 2;
  const old = man ? { accessory: 'moustache' } : { accessory: 'glasses', hat: bun(k) };
  const child = man ? { accessory: 'bow' } : { hat: cap(k, 'teal') };
  const spouse = man ? { hat: cap(k, 'navy') } : { accessory: 'bow' };
  return (
    k.line('M145 100V269H341', '#796689', 8) +
    k.line('M145 142V187', 'paper', 3) +
    photo(k, t, 'cat', 145, 90, elder ? 64 : 55, old, chosen === 0) +
    photo(k, t, 'cat', 145, 258, 64, child) +
    photo(k, t, 'bear', 360, 258, elder ? 55 : 65, spouse, chosen === 2) +
    couple(k, t, 251, 264, 21) +
    k.arrow(315, 93, elder ? 241 : 357, elder ? 86 : 164, {
      tone: 'coral',
      width: 10,
      bend: 17,
      grow: k.hold(t, 0.07, 0.34, 0.74, 0.97),
    })
  );
}
function marriedSibling(k, t, man) {
  // A fork under the parent's portrait joins the siblings. Rings join one of them to the spouse.
  const primary = man ? { hat: cap(k, 'navy') } : { accessory: 'bow' };
  const sibling = man ? { accessory: 'bow' } : { hat: cap(k, 'teal') };
  return (
    k.line('M146 56V124H79V205M146 124H213V205M213 228H385', '#4c7c95', 8) +
    photo(k, t, 'pup', 146, 62, 47, { accessory: 'glasses', hat: bun(k) }) +
    photo(k, t, 'pup', 79, 221, 54) +
    photo(k, t, 'pup', 213, 221, 52, sibling) +
    k.oval(293, 226, 31, 25, 'paper') +
    couple(k, t, 293, 225, 17) +
    photo(k, t, 'bear', 389, 221, 66, primary, true) +
    k.arrow(350, 48, 386, 122, { tone: 'coral', width: 12, bend: -18 })
  );
}
function broken(k, x, y, r, gap = 0) {
  return place(
    k,
    x,
    y,
    r / 64,
    both((s) =>
      k.at(
        s * gap,
        0,
        k.path('M0-29C23-73 77-46 60-7Q52 19 0 55L14 18L-2 2L8-10Z', 'red') +
          k.line('M20-32Q37-44 47-27', '#ffd3b1', 7, 0.75),
        { sx: s, angle: s * gap * 0.8 }
      )
    )
  );
}
export function infant(k, t, x, y, h, angle = 0) {
  return place(
    k,
    x,
    y,
    h / 250,
    k.oval(0, 1, 87, 121, 'teal') +
      k.oval(0, -42, 80, 74, 'cream') +
      place(k, 0, -38, 0.74, portrait(k, t, 'bear', { mood: 'sleep' })) +
      k.path('M-85-7Q-81 101 14 112Q76 86 79 60Q-16 51-85-7Z', 'sky') +
      k.path('M85-4Q78 77 17 111Q-27 145-62 73Q20 62 85-4Z', 'blue') +
      k.oval(0, -6, 19, 14, 'coral') +
      k.line(k.disc(0, 3, 10), 'cream', 5) +
      star(k, 20, 71, 16, 'cream'),
    angle + 3 * k.swing(t)
  );
}
function block(k, x, y, r, tone) {
  return place(
    k,
    x,
    y,
    r / 42,
    panel(k, 0, 3, 84, 82, tone, 12) +
      panel(k, -3, -3, 75, 73, 'cream', 7) +
      star(k, -3, -4, 28, tone)
  );
}
function fiance(k, t, bride) {
  const up = k.hold(t, 0.13, 0.38, 0.68, 0.95);
  const x = bride ? 310 : 163;
  const person = bride ? 'cat' : 'bear';
  return (
    k.oval(x, 153, 148, 148, 'glow', 0.94) +
    friend(k, t, person, x, 323, 286, {
      accessory: bride ? 'bow' : '',
      hold: bride ? '' : bowTie(k),
      mood: 'smile',
      coat: bride ? 'plum' : 'navy',
      paws: bride
        ? [
            [-92, -104 - 43 * up],
            [64, -64],
          ]
        : [
            [-67, -76],
            [88, -102 - 40 * up],
          ],
    }) +
    ring(k, bride ? 141 : 323, 225 - 53 * up, 61, true, bride ? 13 : -13) +
    k.sparkle(bride ? 129 : 332, 103, 23 * up) +
    heart(k, x + (bride ? 116 : -116), 54, 23 * up)
  );
}
function banner(k, t) {
  return (
    k.line('M0 10Q240 102 480 10', '#985839', 4) +
    repeat(9, (i) =>
      k.at(
        28 + i * 53,
        21 + 34 * Math.sin((i * Math.PI) / 8),
        k.path('M-19 0L0 37L19 0Z', ['red', 'gold', 'teal'][i % 3]),
        { angle: 5 * i - 20 + 6 * k.swing(t, 2, 0.11 * i) }
      )
    )
  );
}

export const pictures = {
  rodzeństwo: scene(
    'mint',
    (k, t) =>
      k.line('M95 165V110H383V164M240 64V163', 'pine', 6) +
      photo(k, t, 'cat', 240, 64, 42, { accessory: 'glasses' }) +
      [92, 237, 381]
        .map((x, i) =>
          friend(k, t, 'cat', x, 312, [153, 195, 131][i], {
            coat: ['plum', 'teal', 'blue'][i],
            mood: i === 1 ? 'joy' : 'smile',
            lift: 13 * k.beat(t, 0.09 + i * 0.17, 0.39 + i * 0.17),
            accessory: i === 0 ? 'bow' : '',
            hat: i === 2 ? cap(k) : '',
          })
        )
        .join('')
  ),

  teściowa: scene('lilac', (k, t) => inLaw(k, t, false, true), 0.51, 4700, 0),
  wnuk: scene('peach', (k, t) => {
    const up = k.hold(t, 0.24, 0.44, 0.71, 0.91);
    return (
      friend(k, t, 'bear', 129, 321, 254, {
        hat: bun(k),
        accessory: 'glasses',
        look: [1, 1],
        paws: [
          [-58, -71],
          [124, -92],
        ],
      }) +
      friend(k, t, 'bear', 310, 319, 173, {
        hat: cap(k),
        look: [-1, -1],
        mood: up > 0.6 ? 'joy' : 'smile',
        lift: 14 * up,
        coat: 'teal',
        paws: [
          [-91, -98],
          [85, -96 - 53 * up],
        ],
      }) +
      k.arrow(332, 53, 332, 125, { tone: 'coral', width: 11, grow: up })
    );
  }),
  rozwód: scene('lilac', (k, t) => {
    const apart = k.hold(t, 0.14, 0.45, 0.77, 0.97);
    return (
      paperMarriage(k, apart) +
      broken(k, 241, 130, 73, 18 * apart) +
      both((s) => ring(k, 240 + s * (42 + 109 * apart), 267, 53, false, 25 * apart * s))
    );
  }),
  'urodzić się': scene('sky', (k, t) => {
    const arrive = k.hold(t, 0.02, 0.27, 0.81, 0.99);
    return (
      k.calendar(145, 151, 192, { day: '29', tone: 'coral' }) +
      infant(k, t, 305, 311 - 114 * arrive, 249, 21) +
      sparkles(k, t, 315, 159, 112) +
      heart(k, 401, 65, 21 * arrive)
    );
  }),
  wychować: scene(
    'butter',
    (k, t) =>
      friend(k, t, 'bear', 136, 317, 273, {
        accessory: 'glasses',
        hat: bun(k),
        look: [1, 1],
        paws: [
          [-65, -77],
          [122, -78],
        ],
      }) +
      friend(k, t, 'bear', 302, 325, 129, { mood: 'joy', coat: 'blue', hat: cap(k) }) +
      friend(k, t, 'bear', 405, 304, 182, { accessory: 'bow', coat: 'plum', phase: 0.23 }) +
      k.arrow(282, 110, 401, 64, {
        tone: 'teal',
        width: 12,
        bend: 25,
        grow: k.hold(t, 0.11, 0.41, 0.74, 0.93),
      })
  ),
  'opiekować się': scene(
    'peach',
    (k, t) => {
      const feed = k.hold(t, 0.12, 0.45, 0.68, 0.95);
      const x = 206 + 32 * feed,
        y = 255 - 9 * feed;
      const angle = 18 - 19 * feed;
      return (
        friend(k, t, 'bunny', 134, 310, 235, {
          look: [1, 1],
          head: 5 + 7 * feed,
          paws: [
            [-57, -72],
            [((x - 134) * 300) / 235, ((y - 310) * 300) / 235],
          ],
        }) +
        friend(k, t, 'cat', 345, 308, 160, {
          head: 10 * feed,
          look: [-1, 1],
          mood: feed > 0.71 ? 'gasp' : 'smile',
        }) +
        k.oval(250, 289, 68, 31, 'teal') +
        k.oval(250, 279, 68, 21, 'paper') +
        k.oval(250, 280, 61, 15, 'gold') +
        k.line('M209 307Q245 317 289 305', '#d6faef', 5) +
        k.at(
          x,
          y,
          k.line('M-8 1H62', 'steel', 12) +
            k.line('M10-2H53', '#fffdf8', 4) +
            k.oval(73, 1, 20, 9, '#7c8294') +
            k.oval(73, -3, 20, 8, 'steel') +
            k.oval(73, -8, 14, 7, 'gold'),
          { angle }
        ) +
        k.oval(x - 5, y + 1, 14, 13, 'paper') +
        heart(k, 288, 85, 32 * feed)
      );
    },
    0.48
  ),
  'kłócić się': scene(
    'rose',
    (k, t) => {
      const a = k.swing(t, 3, 0.06);
      return (
        both((s) =>
          friend(k, t, 'pup', 240 + 116 * s, 321, 246, {
            coat: s < 0 ? 'blue' : 'plum',
            mood: 'angry',
            extra: a * s > 0 ? k.oval(0, 46, 16, 13, '#672234') : '',
            phase: s * 0.13,
            look: [1, 0],
            head: -s * 9,
            lean: -s * 3,
            paws: [
              [-71, -72],
              [90, -103 - 23 * a * s],
            ],
            flip: s > 0,
          })
        ) +
        bolt(k, 238, 93, 101, 11 * a) +
        waves(k, t, 231, 173, 0.65, a > 0 ? 0 : 180, 'red')
      );
    },
    0.41
  ),
  'pogodzić się': scene('mint', (k, t) => {
    const makeUp = k.hold(t, 0.1, 0.4, 0.76, 0.96);
    return (
      both((s) =>
        friend(k, t, s < 0 ? 'cat' : 'mouse', 240 + s * (148 - 47 * makeUp), 321, 245, {
          mood: makeUp > 0.6 ? 'smile' : 'sad',
          phase: s * 0.16,
          paws: [
            [-66, -76],
            [63 + 50 * makeUp, -71 - 34 * makeUp],
          ],
          flip: s > 0,
          look: [1, 0],
        })
      ) +
      heart(k, 240, 73, 41 * makeUp) +
      k.burst(240, 230, 47, k.span(t, 0.31, 0.61), { tone: 'gold', count: 6 })
    );
  }),
  'zakochać się': scene('rose', (k, t) => {
    const love = k.hold(t, 0.15, 0.41, 0.71, 0.93);
    return (
      friend(k, t, 'bear', 169, 323, 294, {
        coat: 'blue',
        extra: both((s) => heart(k, s * 34, -1, 22 * love, 'red')),
        look: [1, 0],
      }) +
      k.thought(
        370,
        117,
        166,
        145,
        place(k, 0, 0, 0.61, portrait(k, t, 'bear', { accessory: 'bow', mood: 'joy' })),
        { to: [244, 196] }
      ) +
      heart(k, 343, 251, 32 * love, 'red', 12)
    );
  }),
  dorosły: scene(
    'sky',
    (k, t) =>
      friend(k, t, 'cat', 175, 320, 302, {
        coat: 'navy',
        accessory: 'moustache',
        paws: [
          [-63, -72],
          [79, -74],
        ],
        hold: bowTie(k),
      }) +
      friend(k, t, 'cat', 372, 324, 128, { hat: cap(k), coat: 'teal', look: [-1, -1] }) +
      k.at(
        273,
        288,
        panel(k, 0, -35, 44, 31, '#894527', 6) +
          panel(k, 0, 0, 103, 74, 'wood', 9) +
          panel(k, 0, -12, 105, 14, '#984c2d', 4) +
          panel(k, 0, -8, 17, 18, 'gold', 4),
        { angle: 6 * k.swing(t, 2) }
      )
  ),
  podobny: scene(
    'butter',
    (k, t) =>
      both((s) =>
        friend(k, t, 'mouse', 240 + s * 111, 316, 225, {
          coat: 'teal',
          hat: cap(k, 'blue'),
          mood: 'joy',
          paws: [
            [-63, -72],
            [87, -123],
          ],
        })
      ) +
      k.at(240, 69, k.line('M-31-8H31M-31 13H31', 'pine', 11), { scale: 1 + 0.11 * k.swing(t, 2) })
  ),
  dzieciństwo: scene('sky', (k, t) => {
    const throwUp = k.beat(t, 0.2, 0.67);
    return (
      k.sun(377, 62, 34, t) +
      k.oval(238, 293, 213, 51, 'gold') +
      friend(k, t, 'pup', 142, 300, 185, {
        hat: cap(k),
        mood: 'joy',
        lift: 32 * throwUp,
        paws: [
          [-64, -72],
          [87, -113 - 58 * throwUp],
        ],
      }) +
      k.at(
        267,
        220 - 138 * throwUp,
        k.oval(0, 0, 39, 39, 'red') + k.path('M-22-31Q5-13 0 39Q-16 36-25 30Q-15-7-33-20Z', 'gold'),
        { angle: 150 * throwUp }
      ) +
      block(k, 344, 270, 42, 'blue') +
      block(k, 385, 207, 33, 'coral')
    );
  }),
  rocznica: scene(
    'peach',
    (k, t) =>
      k.calendar(188, 155, 228, { day: '5' }) +
      flower(k, t, 372, 278, 198, 'pink', 13) +
      flower(k, t, 368, 279, 204, 'coral', -11) +
      couple(k, t, 228, 257, 64) +
      heart(k, 326, 45, 24 + 4 * k.swing(t, 3))
  ),
  wspomnienie: scene(
    'dusk',
    (k, t) =>
      friend(k, t, 'bear', 119, 335, 220, {
        accessory: 'glasses',
        hat: bun(k),
        look: [1, -1],
        head: -5,
      }) +
      k.thought(
        306,
        126,
        287,
        201,
        k.path('M-93 45L-23-54L17 2L44-32L99 45Z', 'teal') +
          k.path('M-51-12L-23-54L4-12L-23-20Z', 'paper') +
          k.sun(49, -40, 15, t),
        { to: [182, 221] }
      ) +
      k.at(
        318,
        285,
        panel(k, 0, 0, 119, 88, 'paper', 6) +
          panel(k, 0, -7, 106, 65, 'sky', 3) +
          k.path('M-53 23L-6-33L14 2L32-14L53 24Z', 'teal'),
        { angle: 8 + 4 * k.swing(t) }
      )
  ),
  przyjaźń: scene(
    'mint',
    (k, t) => {
      const meet = k.hold(t, 0.2, 0.4, 0.57, 0.77);
      return (
        friend(k, t, 'cat', 126, 322, 251, {
          mood: 'joy',
          paws: [
            [-57, -72],
            [118, -124 - 89 * meet],
          ],
          lean: 4 * meet,
        }) +
        friend(k, t, 'bear', 354, 322, 251, {
          mood: 'joy',
          paws: [
            [-118, -124 - 89 * meet],
            [57, -72],
          ],
          lean: -4 * meet,
        }) +
        k.burst(240, 141, 54, k.span(t, 0.33, 0.62), { tone: 'gold' }) +
        star(k, 239, 65, 28 + 5 * meet, 'gold', 9)
      );
    },
    0.475
  ),
  małżeństwo: scene(
    'rose',
    (k, t) =>
      k.at(
        238,
        152,
        panel(k, 3, 5, 275, 216, 'wood', 16) +
          panel(k, 0, 0, 258, 199, 'cream', 11) +
          panel(k, 0, 0, 236, 179, '#c6eadc', 9) +
          place(k, -53, -13, 0.56, portrait(k, t, 'cat', { accessory: 'bow' })) +
          place(k, 53, -13, 0.57, portrait(k, t, 'bear', { accessory: 'moustache' })),
        { angle: -4 }
      ) +
      heart(k, 239, 60, 32 + 4 * k.swing(t, 2)) +
      couple(k, t, 242, 263, 63)
  ),
  wesele: scene('butter', (k, t) => {
    const step = k.swing(t, 4);
    return (
      banner(k, t) +
      friend(k, t, 'bear', 137, 319, 222, {
        coat: 'navy',
        mood: 'joy',
        lift: 12 + 12 * step,
        lean: 6 * step,
        hold: bowTie(k),
        paws: [
          [-79, -125],
          [97, -101],
        ],
      }) +
      friend(k, t, 'cat', 335, 319, 218, {
        coat: 'paper',
        hat: veil(k),
        mood: 'joy',
        lift: 12 - 12 * step,
        lean: 7 * step,
        paws: [
          [-105, -121],
          [95, -158],
        ],
      }) +
      k.note(237, 112, 37, 'plum', true) +
      k.note(419, 95, 20, 'red')
    );
  }),
  synowa: scene('lilac', (k, t) => inLaw(k, t, false, false), 0.49, 4200, 0),
  zięć: scene('peach', (k, t) => inLaw(k, t, true, false), 0.44, 4200, 0),
  przodek: scene(
    'butter',
    (k, t) =>
      k.oval(146, 140, 111, 125, 'wood') +
      k.oval(146, 138, 101, 114, 'gold') +
      k.oval(146, 137, 91, 103, 'cream') +
      place(
        k,
        144,
        148,
        0.86,
        portrait(k, t, 'cat', {
          accessory: 'moustache',
          hat: k.at(
            0,
            -72,
            k.path('M-77-1Q-22-91 74-31L88 8L-84 16Z', 'navy') + star(k, 4, -17, 16, 'gold')
          ),
        })
      ) +
      friend(k, t, 'cat', 356, 325, 192, { mood: 'wow', look: [-1, -1], accessory: 'glasses' }) +
      k.arrow(340, 111, 237, 56, { bend: 14, width: 10, grow: k.hold(t, 0.12, 0.42, 0.63, 0.94) })
  ),
  pokolenie: scene(
    'sky',
    (k, t) =>
      k.line('M32 123L238 28L448 123', 'coral', 19) +
      friend(k, t, 'pup', 124, 315, 218, { hat: bun(k), accessory: 'glasses', coat: 'plum' }) +
      friend(k, t, 'pup', 283, 319, 206, { phase: 0.34, coat: 'teal' }) +
      friend(k, t, 'pup', 405, 331, 125, { hat: cap(k, 'leaf'), coat: 'blue', phase: 0.2 })
  ),
  niemowlę: scene(
    'lilac',
    (k, t) =>
      k.shadow(231, 313, 149) +
      infant(k, t, 240, 171, 287, 19) +
      k.zzz(343, 112, t, { tone: 'plum' }) +
      k.at(
        101,
        235,
        k.line('M0-60V55', 'teal', 15) +
          k.oval(0, -48, 32, 31, 'gold') +
          star(k, 0, -49, 19, 'coral') +
          k.oval(0, 50, 16, 15, 'teal'),
        { angle: -22 + 8 * k.swing(t) }
      )
  ),
  nastolatek: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'fox', 212, 326, 276, {
        mood: 'bored',
        hat: cap(k, 'plum'),
        coat: 'blue',
        extra:
          k.line('M-85-3C-83-112 83-112 85-3', 'navy', 12) +
          both((s) => panel(k, 85 * s, 2, 28, 56, 'plum', 12)),
        paws: [
          [-55, -77],
          [52, -77],
        ],
        hold: panel(k, 0, -66, 72, 89, 'navy') + k.oval(-18, -92, 8, 8, 'sky'),
      }) +
      k.note(363, 106 + 12 * k.swing(t, 2), 39, 'plum', true) +
      k.note(408, 53, 16, 'blue')
  ),
  dorastać: scene(
    'butter',
    (k, t) => {
      const tall = k.hold(t, 0.15, 0.59, 0.75, 0.98);
      return (
        panel(k, 307, 177, 49, 278, 'wood', 9) +
        repeat(12, (i) => k.line(k.d`M287 ${55 + i * 21}h${i % 2 ? 13 : 24}`, 'cream', 5)) +
        friend(k, t, 'mouse', 185, 323, 142 + 137 * tall, { mood: 'smile', coat: 'teal' }) +
        k.arrow(383, 281, 383, 75, { width: 14, tone: 'leaf', grow: tall })
      );
    },
    0.62
  ),
  ciąża: scene('rose', (k, t) => {
    const breath = 2 * k.swing(t, 2);
    return (
      friend(k, t, 'bear', 182, 322, 278, {
        accessory: 'bow',
        coat: 'plum',
        head: 7,
        look: [1, 1],
        paws: [
          [14, -59],
          [92, -90],
        ],
        hold:
          k.at(
            0,
            breath,
            k.path('M-48-104C-33-158 130-134 109-49Q102-12-29-24Q-64-39-48-104Z', 'plum') +
              k.path('M-44-44Q63-8 108-70Q107-12-29-24Z', '#653680', 0.61) +
              k.line('M65-115Q86-106 93-97', '#edd8ff', 6, 0.78) +
              heart(k, 50, -73, 20 + breath, 'pink')
          ) +
          k.line('M-48-100Q-64-69 7-60', 'plum', 27) +
          k.line('M-48-92Q-48-74-17-67', '#ac88d4', 6),
      }) + k.thought(372, 101, 171, 153, infant(k, t, 0, 0, 108, 18), { to: [279, 180] })
    );
  }),
  przedszkole: scene(
    'sky',
    (k, t) =>
      panel(k, 240, 191, 245, 206, 'cream') +
      k.path('M92 101L237 21L386 101Z', 'coral') +
      panel(k, 240, 219, 83, 147, 'teal') +
      k.oval(262, 220, 7, 7, 'gold') +
      star(k, 239, 110, 27, 'gold') +
      friend(k, t, 'pup', 104, 312, 158, { hat: cap(k, 'blue'), mood: 'joy' }) +
      friend(k, t, 'bunny', 377, 308, 127, { accessory: 'bow', mood: 'talk' }) +
      block(k, 233, 294, 33, 'leaf') +
      block(k, 287, 282, 29, 'orange') +
      k.note(360, 91 + 10 * k.swing(t, 2), 24, 'navy', true)
  ),
  bajka: scene('night', (k, t) => {
    const rise = k.hold(t, 0.12, 0.43, 0.67, 0.96);
    return (
      k.moon(381, 69, 32) +
      k.shadow(239, 319, 197) +
      book(
        k,
        238,
        226,
        360,
        k.line('M-32-14H21M-32 1H5M-32 16H27', '#dbb38f', 5),
        k.line('M-31-11H28M-31 6H2M-31 22H19', '#dbb38f', 5),
        'plum'
      ) +
      k.at(
        232,
        214 - 72 * rise,
        k.path('M-97-15L-28 25L97-15V51H-97Z', 'sky') +
          both((s) =>
            k.at(
              s * 69,
              0,
              panel(k, 0, 0, 45, 103, 'cream', 3) +
                k.path('M-34-49L0-108L34-49Z', 'red') +
                panel(k, 0, -12, 16, 30, 'navy', 8)
            )
          ) +
          panel(k, 0, 4, 91, 95, 'paper', 5) +
          k.path('M-53-40L0-101L52-40Z', 'blue') +
          panel(k, 0, 29, 30, 46, 'wood', 16) +
          star(k, 0, -16, 11, 'gold'),
        { sy: rise, opacity: rise }
      ) +
      sparkles(k, t, 230, 124, 111)
    );
  }),
  rozpieszczać: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'bear', 128, 308, 250, {
        hat: bun(k),
        accessory: 'glasses',
        look: [1, 1],
        paws: [
          [-61, -68],
          [101, -116],
        ],
      }) +
      friend(k, t, 'bear', 330, 308, 174, {
        accessory: 'bow',
        mood: 'joy',
        coat: 'plum',
        lift: 15 * k.beat(t, 0.35, 0.61),
      }) +
      gift(k, 238, 252, 95, 'teal') +
      gift(k, 400, 289, 90, 'coral') +
      k.at(
        264,
        144 - 19 * k.beat(t, 0.21, 0.65),
        k.path('M-31 0L0 76L31 0Z', 'gold') +
          k.oval(0, -6, 39, 34, 'pink') +
          k.oval(-8, -43, 32, 28, 'cream') +
          k.oval(-8, -69, 11, 11, 'red')
      )
  ),
  przytulić: scene('rose', (k, t) => {
    const hug = k.hold(t, 0.12, 0.41, 0.77, 0.95);
    return (
      friend(k, t, 'bear', 182 + 20 * hug, 329, 282, {
        mood: hug > 0.6 ? 'joy' : 'smile',
        head: 10 * hug,
        coat: 'teal',
        paws: [
          [-66, -76],
          [88, -103],
        ],
      }) +
      friend(k, t, 'bear', 361 - 83 * hug, 328, 168, {
        mood: hug > 0.6 ? 'calm' : 'sad',
        coat: 'plum',
        head: -9 * hug,
        accessory: 'bow',
      }) +
      k.at(
        0,
        0,
        k.line('M149 245Q190 311 275 269', 'teal', 29) + k.oval(277, 269, 22, 18, 'wood'),
        { opacity: hug }
      ) +
      heart(k, 354, 90, 44 * hug)
    );
  }),
  pocałować: scene('peach', (k, t) => {
    const lean = k.hold(t, 0.1, 0.4, 0.58, 0.87);
    return (
      friend(k, t, 'fox', 141, 329, 268, {
        mood: 'kiss',
        look: [1, 0],
        lean: 23 * lean,
        head: 4 * lean,
        turn: 16,
        paws: [
          [-73, -79],
          [132 - 5 * lean, -72 - 24 * lean],
        ],
      }) +
      k.at(
        308 - 27 * lean,
        228,
        k.oval(19, 80, 89, 21, 'pine') +
          k.oval(16, 74, 89, 20, 'leaf') +
          k.oval(0, 44, 52, 43, 'leaf') +
          k.oval(0, 51, 32, 28, '#b3d573') +
          both(
            (s) =>
              k.oval(s * 49, 63, 29, 17, 'leaf') +
              k.line(k.d`M${s * 44} 78l${s * 16} 4`, '#397e4a', 6)
          ) +
          k.oval(0, 16, 65, 41, 'leaf') +
          both(
            (s) =>
              k.oval(s * 30, -17, 27, 26, 'leaf') +
              k.oval(s * 30, -18, 15, 16, 'paper') +
              k.oval(s * 30 - 4, -20, 9, 10, 'navy')
          ) +
          k.at(14, -46, k.path('M-21 0L-27-28L-8-15L0-36L9-16L29-28L20 0Z', 'gold'), {
            angle: 10,
          }) +
          k.line('M-27 21Q-1 35 25 21', 'pine', 6) +
          k.oval(-45, 16, 11, 7, 'pink')
      ) +
      heart(k, 358, 131 - 51 * lean, 32 * lean, 'red', 12) +
      k.sparkle(216, 207, 9 * lean)
    );
  }),
  'ożenić się': scene('mint', (k, t) => {
    const present = k.hold(t, 0.11, 0.35, 0.77, 0.98);
    return (
      friend(k, t, 'bear', 120, 331, 252, {
        coat: 'navy',
        hold: bowTie(k),
        look: [1, 0],
        paws: [
          [-61, -79],
          [122, -124],
        ],
      }) +
      friend(k, t, 'cat', 353, 324, 245, {
        hat: veil(k),
        look: [-1, 0],
        coat: 'paper',
        paws: [
          [-120, -128],
          [67, -77],
        ],
      }) +
      ring(k, 239, 170, 41 * present, true, 12) +
      heart(k, 239, 64, 28 * present)
    );
  }),
  'rozstać się': scene(
    'dusk',
    (k, t) => {
      const far = k.hold(t, 0.05, 0.61, 0.78, 1);
      return (
        both((s) =>
          friend(k, t, s < 0 ? 'fox' : 'mouse', 240 + s * (77 + 77 * far), 318, 187, {
            mood: 'sad',
            phase: s * 0.15,
            look: [s, 0],
            lean: s * 5 * far,
            foot: 14 * k.swing(t, 5),
          })
        ) +
        broken(k, 241, 94, 58, 14 * far) +
        both((s) => k.arrow(240, 265, 240 + s * 95, 265, { tone: 'wine', width: 10, grow: far }))
      );
    },
    0.62
  ),
  związek: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'cat', 123, 311, 215, {
        look: [1, 0],
        paws: [
          [-64, -70],
          [103, -82],
        ],
      }) +
      friend(k, t, 'bunny', 356, 311, 202, {
        look: [-1, 0],
        paws: [
          [-107, -84],
          [61, -76],
        ],
      }) +
      k.line(
        'M196 254C229 244 189 192 219 197Q231 196 240 222Q249 196 264 197C291 193 250 251 294 253',
        'red',
        6
      ) +
      heart(k, 243, 92, 51 + 6 * k.swing(t, 3))
  ),
  randka: scene(
    'dusk',
    (k, t) =>
      k.moon(343, 67, 30) +
      friend(k, t, 'bear', 110, 303, 206, { coat: 'navy', hold: bowTie(k), look: [1, 0] }) +
      friend(k, t, 'pup', 371, 303, 211, { accessory: 'bow', coat: 'coral', look: [-1, 0] }) +
      k.table(237, 328, 199, 102, { tone: 'wood' }) +
      cup(k, 181, 200, 53, 'teal') +
      cup(k, 294, 200, 53, 'coral') +
      flower(k, t, 242, 219, 116, 'red') +
      panel(k, 240, 199, 33, 49, 'sky', 11) +
      heart(k, 225, 65, 23 + 5 * k.swing(t, 2))
  ),
  wierny: scene('sky', (k, t) => {
    const open = k.hold(t, 0.27, 0.43, 0.78, 0.99);
    return (
      k.door(133, 297, 246, {
        open: open,
        tone: 'teal',
        inside: place(k, 2, -109, 0.52, portrait(k, t, 'cat', { mood: 'smile' })),
      }) +
      k.rain(t, { count: 27, ground: 301 }) +
      friend(k, t, 'pup', 332, 319, 186, {
        mood: open > 0.5 ? 'joy' : 'worry',
        look: [-1, -1],
        lift: 13 * open * open,
      }) +
      heart(k, 257, 98, 33 * open)
    );
  }),
  'przyjaźnić się': scene('sky', (k, t) => {
    const share = k.hold(t, 0.09, 0.39, 0.7, 0.96);
    return (
      friend(k, t, 'fox', 121, 313, 221, {
        look: [1, 0],
        coat: 'teal',
        paws: [
          [-66, -76],
          [90, -83 - 24 * share],
        ],
      }) +
      friend(k, t, 'pup', 358, 313, 222, {
        look: [-1, 0],
        mood: 'joy',
        paws: [
          [-91, -83 - 24 * share],
          [67, -77],
        ],
      }) +
      book(k, 239, 271 - 24 * share, 126, star(k, 0, 0, 24), heart(k, 0, 0, 25)) +
      k.oval(184, 254 - 19 * share, 13, 12, 'coral') +
      k.oval(293, 254 - 19 * share, 13, 12, 'cream') +
      heart(k, 240, 97 - 17 * share, 36 * share, 'coral') +
      k.sparkle(272, 48, 12 * k.beat(t, 0.33, 0.69))
    );
  }),
  młodość: scene('lilac', (k, t) => {
    const dance = k.swing(t, 4);
    return (
      friend(k, t, 'cat', 133, 317, 195, { accessory: 'moustache', look: [1, -1], coat: 'navy' }) +
      k.thought(
        315,
        138,
        248,
        229,
        friend(k, t, 'cat', 0, 77, 164, {
          mood: 'joy',
          lean: 12 * dance,
          foot: 24 * dance,
          lift: 11 * (1 + dance),
          paws: [
            [-76, -154],
            [97, -127],
          ],
        }),
        { to: [195, 197] }
      ) +
      k.note(404, 62, 18, 'plum', true)
    );
  }),
  teść: scene('peach', (k, t) => inLaw(k, t, true, true), 0.53, 4300, 0),
  szwagier: scene('sky', (k, t) => marriedSibling(k, t, true), 0.52, 4400, 0),
  szwagierka: scene('rose', (k, t) => marriedSibling(k, t, false), 0.51, 4400, 0),
  narzeczony: scene('sky', (k, t) => fiance(k, t, false)),
  narzeczona: scene('rose', (k, t) => fiance(k, t, true)),
  chrzest: scene(
    'sky',
    (k, t) => {
      const fall = k.after(t, 0.12);
      const pour = k.hold(t, 0.07, 0.26, 0.53, 0.87);
      return (
        k.oval(235, 95, 156, 132, 'glow') +
        k.line('M72 51V170M37 94H108', 'gold', 15) +
        k.at(
          198,
          61,
          k.path('M-48-12Q0-45 54-13Q34 34-28 25Z', 'gold') +
            k.oval(0, -12, 50, 12, 'cream') +
            k.oval(0, -12, 42, 8, 'sky') +
            k.line('M43-12L102-12', 'gold', 13),
          { angle: -15 * pour }
        ) +
        infant(k, t, 301, 184, 199, -52) +
        k.at(
          397,
          256,
          k.path('M83-31L-40-26Q-78 3-139-20Q-141 21-51 27L88 49Z', 'teal') +
            k.oval(-136, -11, 28, 21, 'wood')
        ) +
        drop(k, 207, 69 + 98 * fall * fall, 12 * k.beat(fall, 0, 0.61), 'blue') +
        panel(k, 164, 309, 41, 50, 'steel', 5) +
        panel(k, 164, 332, 125, 18, 'navy', 8) +
        k.path('M55 249Q61 304 163 305Q248 305 277 249Z', 'steel') +
        k.oval(166, 248, 112, 22, 'paper') +
        k.oval(166, 249, 102, 15, 'sky') +
        k.line('M98 247H170', '#e6fbff', 6) +
        k.sparkle(136, 253, 16 * k.beat(t, 0.33, 0.68))
      );
    },
    0.42
  ),
};

function paperMarriage(k, apart) {
  return both((s) =>
    k.at(
      240 + 36 * apart * s,
      136,
      k.path('M7-95H131Q142-95 142-83V89H7L-3 63L9 22L2-10L10-47L1-75Z', 'paper') +
        k.line('M30-66H105M35-43H111M30 45H109M33 63H90', '#bdb2ab', 6),
      { sx: s, angle: s * 6 * apart }
    )
  );
}
