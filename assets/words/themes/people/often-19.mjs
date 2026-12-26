import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  book,
  cup,
  drop,
  envelope,
  flower,
  heart,
  magnifier,
  shield,
  sparkles,
  sprig,
  star,
} from './props.mjs';
import { balloon, bowl, crown, donut, noteCard, theatre, tinyHouse } from './objects.mjs';
import { coin } from './behaviour.mjs';
import { flag } from './goals.mjs';
import { warning, mic } from './talk.mjs';
import { pen } from '../city/paper.mjs';
import {
  arrive,
  banner,
  country,
  crowd,
  gate,
  hall,
  item,
  month,
  page,
  profile,
  spanish,
  uniform,
} from './atlas.mjs';
import { pin, wand } from './often-18.mjs';
import { cabin, car, cloud, fir, hills, ridge, tree, water } from '../world/scenery.mjs';
import { fire } from '../world/rescue.mjs';

/** Uniform detail on a dark shoulder strap, shown beside the officer. */
export function insignia(k, x, y, senior = false) {
  return place(
    k,
    x,
    y,
    1,
    k.path('M-54-89L0-127L54-89V114H-54Z', 'pine') +
      k.line('M-45 99V-85L0-115L46-85V99', '#a0c677', 5) +
      k.oval(0, -89, 10, 10, 'gold') +
      repeat(3, (i) => star(k, 0, -53 + i * 40, 19, 'paper')) +
      (senior ? k.line('M-39 64H39M-39 83H39', 'paper', 9) : '')
  );
}
function mask(k, x, y, w, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 250,
    k.path(
      'M-123-46Q-52-77 0-35Q62-76 123-46Q111 31 73 35Q30 44 0 17Q-39 45-77 34Q-116 26-123-46Z',
      'plum'
    ) +
      both((s) =>
        k.at(
          s * 61,
          -7,
          k.path('M-37 0Q-5-27 31-18Q25 23-19 14Z', 'paper') +
            k.line('M-49-32Q-8-56 39-39', 'gold', 6),
          { sx: s }
        )
      ) +
      star(k, 0, -22, 14),
    angle
  );
}
function pig(k, t) {
  const nod = 5 * k.swing(t),
    ear = 6 * k.swing(t, 3),
    blink = k.beat(t, 0.16, 0.28) + k.beat(t, 0.81, 0.9);
  const hoof = (x, y, tone) =>
    k.at(
      x,
      y,
      k.path('M-25-63H21L18-8Q3 3-17-7Z', tone) +
        k.path('M-19-16Q1-24 18-16Q29-8 20 2H5L1-6L-2 2H-19Q-24-5-19-16Z', 'wine')
    );
  return (
    k.oval(236, 286, 186, 44, 'wood') +
    k.oval(229, 286, 151, 31, '#a25a39') +
    k.line('M101 165C42 165 47 108 69 121C89 138 60 162 33 140', '#df7180', 10) +
    hoof(159, 278, '#d76f83') +
    hoof(327, 278, '#d76f83') +
    k.oval(207, 175, 132, 90, '#e4788c') +
    k.oval(205, 166, 130, 87, 'pink') +
    k.line('M113 126Q146 91 199 92', '#ffd2bf', 10, 0.75) +
    hoof(120, 296, 'pink') +
    hoof(280, 296, 'pink') +
    k.oval(129, 228, 17, 11, 'wood', 0.66) +
    k.oval(107, 213, 9, 7, 'wood', 0.66) +
    k.at(
      319,
      158,
      both((s) =>
        k.at(
          s * 59,
          -57,
          k.path('M-35-9C-24-36 22-68 44-54Q60-43 25 26Z', '#d56878') +
            k.path('M-31-12Q6-68 41-53Q55-39 21 17Z', 'pink') +
            k.path('M-11-8Q7-36 31-41Q39-31 16 6Z', '#e67681'),
          { sx: s, angle: s * ear }
        )
      ) +
        k.oval(1, 5, 97, 88, '#d36276') +
        k.oval(0, 0, 96, 88, 'pink') +
        both(
          (s) =>
            k.at(
              s * 41,
              -14,
              k.oval(0, 0, 17, 20, 'paper') +
                k.oval(1, 0, 12, 16, '#442034') +
                k.oval(-3, -7, 5, 5, 'paper'),
              { sy: 1 - 0.88 * blink }
            ) +
            k.oval(s * 65, 21, 17, 9, '#f77c87') +
            k.at(s * 42, -46, k.line('M-8 0Q0-8 13 1', '#6b3645', 5), { sx: s })
        ) +
        k.line('M-17 63Q0 77 17 63', '#6e233a', 5) +
        k.oval(0, 30, 51, 32, '#d6486a') +
        k.oval(0, 24, 51, 31, '#ff7789') +
        both((s) => k.oval(s * 18, 23, 9, 13, 'wine')) +
        k.line('M-35 12Q-24 2-14 3', '#ffdfcf', 6),
      { angle: nod }
    ) +
    k.oval(364, 295, 18, 8, '#743921', 0.62) +
    k.oval(88, 276, 12, 6, '#743921', 0.64)
  );
}
function rope(k, t) {
  const climb = arrive(k, t),
    sway = 7 * k.swing(t),
    x = 263 + sway;
  return (
    k.shadow(226, 319, 111, 0.76 - 0.45 * climb) +
    k.line('M35 41H443', 'wood', 19) +
    k.line(k.d`M250 45Q${x} 60 ${x} 124V287`, '#9b5629', 32) +
    k.line(k.d`M246 45Q${x - 4} 60 ${x - 4} 124V287`, '#f9c173', 21) +
    repeat(11, (i) => k.line(k.d`M${x - 13} ${74 + 19 * i}l24 9`, '#a35c2e', 5)) +
    panel(k, 252, 45, 43, 33, 'navy', 10) +
    panel(k, x, 300, 44, 32, 'coral', 12) +
    friend(k, t, 'pup', x - 53, 315 - 68 * climb, 197, {
      look: [1, -1],
      mood: 'proud',
      shadow: 0,
      foot: 20 * k.swing(t, 3),
      paws: [
        [72, -93 + 12 * k.swing(t, 2)],
        [81, -141 + 10 * k.swing(t, 2)],
      ],
      hold:
        k.line('M79-162V-57', '#9b5629', 45) +
        k.line('M75-162V-57', '#f9c173', 30) +
        repeat(4, (i) => k.line(k.d`M62 ${-160 + 28 * i}l36 12`, '#a35c2e', 6)),
    }) +
    k.arrow(348, 247, 348, 99, { tone: 'teal', width: 12, grow: climb })
  );
}
function flameOut(k, t) {
  const safe = arrive(k, t);
  return (
    cabin(k, 327, 274, 1.12) +
    k.at(376, 161, fire(k, 0, 0, 0.64, t), { scale: 1 - safe }) +
    friend(k, t, 'pup', 104, 311, 175, {
      coat: 'red',
      mood: 'think',
      paws: [
        [-61, -66],
        [103, -108],
      ],
      look: [1, -1],
    }) +
    k.line(k.d`M168 239Q229 ${48 - 53 * safe} 367 145`, 'sky', 13, 0.84) +
    k.check(338, 53, 31, 'leaf', safe)
  );
}

function board(k, x, y, w, art) {
  return place(
    k,
    x,
    y,
    w / 277,
    panel(k, 0, 0, 277, 236, 'navy', 17) +
      panel(k, 0, 0, 258, 218, 'paper', 13) +
      panel(k, 0, -89, 258, 41, 'teal', 8) +
      repeat(3, (i) => k.oval(-108 + 20 * i, -90, 6, 6, '#edffff')) +
      k.at(0, 13, art)
  );
}

export const pictures = {
  handlowy: scene(
    'mint',
    (k, t) =>
      item(k, t, 'shop', 182, 174, 278) +
      page(k, 361, 196, 149, '7', 'teal') +
      item(k, t, 'bag', 310, 262, 123, 7 * k.swing(t, 2)) +
      k.check(365, 78, 33, 'leaf', arrive(k, t))
  ),
  dowódca: scene(
    'sky',
    (k, t) =>
      crowd(k, t, 153, 291, 286, ['pup', 'cat', 'mouse']) +
      uniform(k, t, 340, 330, 264, 3, 'bear') +
      k.arrow(305, 97, 129, 111, { tone: 'coral', width: 12, bend: -46, grow: arrive(k, t) })
  ),
  koszulka: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 312, 157) +
      item(k, t, 'shirt', 240, 171, 317, 5 * k.swing(t), 'coral') +
      star(k, 286, 141, 31, 'paper', 6 * k.swing(t))
  ),
  porucznik: scene(
    'butter',
    (k, t) =>
      uniform(k, t, 159, 316, 262, 3, 'cat') +
      insignia(k, 350, 181) +
      k.sparkle(373, 121, 19 * arrive(k, t))
  ),
  kompletnie: scene(
    'sky',
    (k, t) =>
      k.rain(t, { count: 56 }) +
      k.oval(234, 306, 159, 31, 'blue', 0.51) +
      friend(k, t, 'fox', 220 + 5 * k.swing(t, 12), 310, 245, { mood: 'sick', head: -7 }) +
      repeat(4, (i) => {
        const f = (2 * t + i / 4) % 1;
        return drop(
          k,
          113 + i * 69,
          113 + (i % 2) * 37 + 111 * f,
          8 * k.hold(f, 0, 0.1, 0.87, 1),
          'blue'
        );
      }) +
      k.write('100', 386, 75, 35, 'navy') +
      item(k, t, 'percent', 443, 74, 43)
  ),
  brama: scene('sky', (k, t) => {
    const open = arrive(k, t);
    return (
      hills(k) +
      k.path('M214 160H262L389 360H86Z', '#728296') +
      k.line('M212 161L85 360M264 161L393 360', 'paper', 6, 0.79) +
      k.line('M238 285V264M238 323V348', 'cream', 7) +
      k.shadow(237, 219 + 40 * open, 72) +
      car(k, 237, 218 + 40 * open, 0.46 + 0.1 * open, 'blue') +
      gate(k, 240, 302, 291, 0.75 * open)
    );
  }),
  sesja: scene('night', (k, t) => {
    const study = arrive(k, t);
    return (
      k.moon(410, 62, 29) +
      friend(k, t, 'bear', 149, 265, 233, {
        mood: 'bored',
        accessory: 'glasses',
        look: [0.42, 1],
        head: 5 * study,
      }) +
      k.calendar(334, 136, 117, { day: '4' }) +
      k.exclaim(409, 166, 22 + 3 * k.swing(t, 3), 'gold') +
      panel(k, 238, 308, 451, 94, 'wood', 16) +
      k.path('M49 218H426L467 299Q471 314 457 314H21Q7 312 15 298Z', '#da9257') +
      book(
        k,
        149,
        253,
        157,
        k.line('M-31-22H27M-31 1H24M-31 24H19', 'steel', 8),
        k.line('M-29-21H27M-29 1H28M-29 25H19', 'steel', 8)
      ) +
      noteCard(k, 325, 261, 87, 'paper', 79) +
      item(k, t, 'pencil', 353, 267, 119, 51 + 6 * k.swing(t, 3))
    );
  }),
  luty: month(
    'lilac',
    '2',
    (k, t) =>
      k.snow(t, { count: 15 }) +
      heart(k, 357, 190, 69 + 7 * k.swing(t, 3)) +
      k.write('28', 360, 293, 39, 'plum'),
    'plum'
  ),
  królestwo: scene(
    'sky',
    (k, t) =>
      ridge(k) +
      hills(k) +
      item(k, t, 'castle', 242, 194, 249) +
      crown(k, 241, 61, 124, 5 * k.swing(t))
  ),
  podejrzewać: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'bear', 125, 318, 218, {
        mood: 'wonder',
        look: [1, -1],
        head: 5 * k.swing(t),
        paws: [
          [-61, -71],
          [36, -141],
        ],
      }) +
      k.thought(322, 113, 216, 156, place(k, 0, 0, 0.65, portrait(k, t, 'cat', { mood: 'mean' })), {
        to: [193, 167],
      }) +
      k.question(420, 85, 27, 'plum') +
      k.at(323, 265, cup(k, 0, 0, 89, 'coral'), { angle: 77 })
  ),
  maska: scene('dusk', (k, t) => {
    const up = arrive(k, t);
    return (
      k.shadow(226, 289, 177) +
      k.at(240, 171, mask(k, 0, 0, 352) + k.line('M114 32L160 135', 'wood', 12), {
        angle: -11 + 5 * up,
      }) +
      sparkles(k, t, 225, 151, 134)
    );
  }),
  przesłuchanie: scene(
    'night',
    (k, t) =>
      k.path('M193 50L292 50L414 277H73Z', '#ffe192', 0.42) +
      uniform(k, t, 112, 298, 238, 1, 'pup', 'navy') +
      friend(k, t, 'fox', 368, 286, 215, { mood: 'worry', look: [-1, 0] }) +
      k.table(243, 363, 474, 112) +
      noteCard(k, 192, 259, 71, 'cream', -83) +
      k.speech(230, 81, 123, 105, k.question(0, 0, 29, 'navy'), { to: [157, 158] }) +
      drop(k, 294, 147 + 34 * arrive(k, t), 13 * arrive(k, t))
  ),
  świnia: scene('mint', pig),
  okay: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'pup', 135, 327, 230, {
        mood: 'smile',
        head: 8 * k.swing(t, 2),
        look: [1, -1],
      }) +
      k.clock(335, 231, 76, { time: 6, tone: 'blue' }) +
      k.speech(264, 79, 177, 116, k.check(0, 0, 44, 'leaf', arrive(k, t)), { to: [187, 165] })
  ),
  miecz: scene(
    'lilac',
    (k, t) =>
      k.shadow(238, 297, 138) +
      item(k, t, 'sword', 224, 181, 306, -15 + 8 * k.swing(t)) +
      k.sparkle(254, 95, 21 * arrive(k, t))
  ),
  teatr: scene(
    'dusk',
    (k, t) =>
      theatre(k, t, 0.8 + 0.12 * k.swing(t)) +
      k.oval(236, 279, 171, 28, 'glow', 0.8) +
      mask(k, 196, 141, 179, -21) +
      mask(k, 313, 183, 146, 21) +
      k.ticket(239, 251, 156, { tone: 'gold', angle: -12 })
  ),
  miejscowy: scene(
    'mint',
    (k, t) =>
      tinyHouse(k, 133, 209, 187, 'coral') +
      item(k, t, 'shop', 346, 219, 186) +
      pin(k, 234, 103 + 8 * k.swing(t), 35, 'red') +
      friend(k, t, 'cat', 250, 332, 148, { mood: 'smile', coat: 'navy' })
  ),
  nim: scene('sky', (k, t) => {
    const eat = arrive(k, t);
    return (
      k.door(371, 299, 219, { open: 0.21 + 0.64 * eat, tone: 'wood', room: 'day', flip: true }) +
      friend(k, t, 'bunny', 136, 319, 247, {
        mood: eat > 0.4 ? 'joy' : 'smile',
        head: -4 * eat,
        paws: [
          [-44, -98 - 25 * eat],
          [41, -95 - 25 * eat],
        ],
        hold: k.at(
          0,
          -95 - 25 * eat,
          panel(k, 0, 12, 88, 17, 'wood', 8) +
            panel(k, 0, 0, 96, 12, 'leaf', 6) +
            panel(k, 0, -8, 84, 11, 'red', 4) +
            k.path('M-47-10Q-49-43-3-43Q48-43 46-10Z', 'gold') +
            k.line('M-29-25Q-18-34-4-33', 'cream', 6)
        ),
      }) +
      item(k, t, 'backpack', 260, 260, 116, -7, 'teal') +
      k.arrow(202, 109, 282, 109, { tone: 'coral', width: 11, grow: eat })
    );
  }),
  nielegalny: scene(
    'peach',
    (k, t) =>
      hills(k) +
      car(k, 214, 278, 1.13, 'blue') +
      item(k, t, 'noEntry', 355, 136, 157, 5 * k.swing(t)) +
      item(k, t, 'idCard', 128, 73, 137, -9) +
      k.cross(158, 82, 33, 'red', arrive(k, t))
  ),
  'uśmiechnąć się': scene('mint', (k, t) => {
    const smile = arrive(k, t);
    return (
      friend(k, t, 'pup', 151, 325, 246, {
        mood: smile > 0.5 ? 'joy' : 'bored',
        head: -6 * smile,
        look: [1, 1],
      }) +
      item(k, t, 'bike', 335, 225, 226, -7 + 6 * smile, 'coral') +
      heart(k, 323, 94, 42 * smile)
    );
  }),
  flaga: scene(
    'sky',
    (k, t) =>
      cloud(k, 346 + 18 * k.swing(t), 119, 0.8) +
      k.shadow(214, 322, 135) +
      banner(
        k,
        t,
        228,
        175,
        273,
        panel(k, 0, 0, 242, 158, '#fffdf4', 0) + panel(k, 0, 39.5, 242, 79, '#d72c49', 0)
      )
  ),
  pozytywny: scene(
    'mint',
    (k, t) =>
      envelope(k, 183, 212, 254, -9) +
      noteCard(k, 305, 153, 167, 'paper', 13, k.check(35, 47, 19, 'leaf')) +
      k.oval(126, 91, 56, 56, 'leaf') +
      k.line('M100 90H152M126 64V116', 'paper', 14) +
      sparkles(k, t, 144, 131, 84)
  ),
  spalić: scene('dusk', (k, t) => {
    const flame = arrive(k, t);
    return (
      k.shadow(234, 307, 162) +
      both((s) =>
        k.at(240, 253, panel(k, 0, 0, 262, 36, 'wood', 18) + k.line('M-97-5H71', '#955124', 5), {
          angle: 15 * s,
        })
      ) +
      fire(k, 231, 246, 1.14 * flame + 0.21, t)
    );
  }),
  skazać: scene(
    'lilac',
    (k, t) =>
      item(k, t, 'gavel', 160, 176, 249, 24 * arrive(k, t)) +
      item(k, t, 'bars', 355, 173, 165) +
      k.arrow(219, 293, 352, 289, { tone: 'wine', width: 10, grow: arrive(k, t) })
  ),
  lina: scene('mint', rope),
  niebezpieczeństwo: scene(
    'sky',
    (k, t) =>
      water(k, t, 184) +
      k.path('M-10 280Q154 214 357 360H-10Z', 'gold') +
      flag(k, t, 116, 302, 218, 'red') +
      warning(k, 335, 174, 157) +
      k.burst(335, 174, 111, k.span(t, 0.13, 0.64), { tone: 'coral' })
  ),
  skala: scene('butter', (k, t) => {
    const score = arrive(k, t);
    return (
      bowl(k, 191, 257, 174, 'blue') +
      k.steam(196, 224, t) +
      panel(k, 240, 111, 395, 118, 'paper', 17) +
      repeat(10, (i) =>
        k.at(
          67 + i * 38,
          97,
          k.write(String(i + 1), 0, 38, 19, 'navy') +
            k.oval(0, 0, 16, 16, i < Math.floor(8 * score) ? 'teal' : 'steel')
        )
      ) +
      k.arrow(334, 256, 334, 174, { tone: 'coral', width: 10, grow: score })
    );
  }),
  szaleństwo: scene('peach', (k, t) => {
    const surprise = arrive(k, t);
    return (
      k.calendar(83, 83, 98, { day: '11' }) +
      repeat(3, (i) => {
        const size = [0.62, 0.84, 0.72][i],
          x = 216 + i * 85,
          y = i === 1 ? 288 : 303;
        return k.at(
          x,
          y,
          fir(k, 0, 0, size, false, i === 1 ? 'pine' : 'teal') +
            star(k, 0, -279 * size, 18, 'gold', i * 6 + 5 * k.swing(t)) +
            repeat(5, (j) =>
              k.oval(
                (j % 2 ? 1 : -1) * size * (20 + j * 4),
                size * (-180 + 28 * j),
                8,
                j % 2 ? 9 : 8,
                j % 2 ? 'coral' : 'gold'
              )
            ),
          { angle: i === 1 ? 0 : (i - 1) * 7 }
        );
      }) +
      friend(k, t, 'pup', 111, 322, 189, {
        mood: surprise > 0.44 ? 'gasp' : 'wonder',
        head: -6 * surprise,
        look: [1, -0.38],
        paws: [
          [-72, -102 - 38 * surprise],
          [72, -102 - 38 * surprise],
        ],
      }) +
      k.exclaim(160, 94, 29 * surprise, 'red')
    );
  }),
  sportowy: scene(
    'mint',
    (k, t) =>
      item(k, t, 'shirt', 180, 147, 247, -8, 'blue') +
      k.write('7', 178, 147, 71, 'paper') +
      item(k, t, 'shoe', 265, 264, 181, 4, 'coral') +
      item(k, t, 'ball', 367, 185 - 27 * k.beat(t, 0.14, 0.68), 129, 360 * t)
  ),
  bezpośrednio: scene(
    'sky',
    (k, t) =>
      profile(k, t, 'cat', 102, 179, 73) +
      profile(k, t, 'bear', 379, 179, 74) +
      k.arrow(188, 178, 291, 178, { tone: 'teal', width: 12, grow: arrive(k, t) }) +
      item(k, t, 'receiver', 244, 79, 107, -13)
  ),
  świadomość: scene('lilac', (k, t) => {
    const next = arrive(k, t);
    return (
      friend(k, t, 'bear', 125, 313, 232, {
        mood: next > 0.44 ? 'joy' : 'bored',
        head: -5 * next,
        look: [1, -1],
      }) +
      k.thought(
        321,
        119,
        240,
        170,
        k.at(
          0,
          0,
          panel(k, 0, 0, 168, 91, 'teal', 12) +
            panel(k, 0, 7, 155, 60, 'paper', 7) +
            repeat(7, (i) => panel(k, -63 + i * 21, 8, 15, 37, i < 5 ? 'steel' : 'coral', 5)) +
            k.at(21 + 21 * next, 8, k.line(k.pill(0, 0, 23, 49, 6), 'navy', 5))
        ),
        { to: [182, 167] }
      ) +
      panel(k, 232, 310, 438, 71, 'wood', 12) +
      cup(k, 241, 269, 82, 'teal') +
      k.steam(239, 234, t, { size: 31 }) +
      noteCard(k, 346, 280, 74, 'paper', 79)
    );
  }),
  robot: scene('sky', (k, t) => {
    const shake = 5 * k.swing(t, 7);
    return (
      k.shadow(226, 315, 188) +
      panel(k, 138, 196, 91, 221, 'coral', 31) +
      panel(k, 218, 292, 294, 46, 'red', 18) +
      k.line('M100 121V223', '#ffba94', 9) +
      k.at(
        286 + shake,
        137,
        k.line('M0-31V88', 'navy', 17) +
          k.line('M0-8Q-71 59 0 89Q71 59 0-8M0-8Q-26 62 0 89', 'steel', 8)
      ) +
      panel(k, 219, 83, 283, 88, 'coral', 39) +
      k.oval(144, 83, 29, 30, 'navy') +
      k.oval(144, 83, 20, 20, 'steel') +
      k.at(144, 83, k.line('M0 0V-14', 'navy', 7), { angle: 37 + shake }) +
      k.line('M221 58H310', '#ffcbab', 8) +
      bowl(k, 283, 223, 196, 'steel', 'cream') +
      k.oval(287 + shake, 192, 42, 12, '#e1b46d', 0.71)
    );
  }),
  oryginalny: scene(
    'mint',
    (k, t) =>
      noteCard(k, 159, 168, 173, 'steel', -14) +
      noteCard(k, 248, 184, 211, 'paper', 3, medalSymbol(k)) +
      k.check(375, 91, 42, 'leaf', arrive(k, t))
  ),
  grzech: scene('dusk', (k, t) => {
    const take = arrive(k, t);
    return (
      k.line('M336 62V197M291 102H381', 'cream', 16) +
      k.shadow(147, 260, 83) +
      item(k, t, 'wallet', 146 + 66 * take, 206, 153, 8 * take) +
      k.hand(62 + 94 * take, 203, 103, { whose: 'rudek', pose: 'grab', angle: 105 }) +
      k.cross(317, 229, 61, 'red', take)
    );
  }),
  ocalić: scene('sky', flameOut),
  skrzydło: scene('sky', (k, t) => {
    const wing = 0.6 + 0.4 * k.swing(t, 2);
    return (
      k.shadow(229, 309, 134) +
      k.bird(237, 299, 201, { tone: 'teal', wing }) +
      k.arrow(66, 72, 162, 165 - 35 * wing, { tone: 'coral', width: 12, bend: -21 })
    );
  }),
  laboratorium: scene(
    'mint',
    (k, t) =>
      k.table(241, 344, 432, 81) +
      item(k, t, 'microscope', 168, 157, 213) +
      item(k, t, 'flask', 321, 202, 139) +
      repeat(4, (i) => {
        const f = (t * 2 + i / 4) % 1;
        return k.oval(
          315 + 9 * k.swing(t, 2, i / 4),
          188 - 93 * f,
          6 + i,
          6 + i,
          'plum',
          0.71 * k.hold(f, 0, 0.13, 0.86, 1)
        );
      })
  ),
  strój: scene(
    'butter',
    (k, t) =>
      friend(k, t, 'cat', 220, 335, 278, {
        coat: 'navy',
        mood: 'mean',
        hat:
          k.path(
            'M-101-41Q-90-58-56-64Q-54-135 0-122Q47-127 59-66L103-44L98-29Q24-52-96-31Z',
            'navy'
          ) + star(k, 0, -87, 23, 'paper'),
        extra: k.line('M-80-30L52 7', 'navy', 7) + k.oval(-34, -2, 23, 24, 'navy'),
        hold: k.line('M-42-78H42M-36-55H35', 'paper', 11),
        paws: [
          [-58, -73],
          [92, -107],
        ],
      }) + item(k, t, 'sword', 347, 200, 163, 13 * k.swing(t, 2))
  ),
  bezpiecznie: scene(
    'mint',
    (k, t) =>
      car(k, 194 + 14 * k.swing(t), 271, 1.02, 'blue') +
      shield(k, 342, 132, 161, 'teal', k.check(0, 0, 38, 'paper', arrive(k, t))) +
      k.line('M39 299H420', 'paper', 10)
  ),
  portal: scene(
    'sky',
    (k, t) =>
      board(
        k,
        224,
        164,
        309,
        [-1, 1]
          .map((s) =>
            k.at(
              0,
              45 * s,
              tinyHouse(k, -74, 3, 69, s < 0 ? 'coral' : 'teal') +
                k.line('M-15-6H98M-15 17H67', '#9e9894', 9)
            )
          )
          .join('')
      ) + item(k, t, 'pointer', 319 + 37 * k.swing(t), 266, 111, -11)
  ),
  podróżować: scene(
    'sky',
    (k, t) =>
      item(k, t, 'globe', 218, 173, 282) +
      item(k, t, 'suitcase', 355, 243, 162, 6) +
      item(k, t, 'plane', 131 + 208 * arrive(k, t), 94 - 32 * k.beat(t, 0.07, 0.55), 127, -13)
  ),
  zawieść: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'bear', 137, 323, 236, {
        mood: 'sad',
        look: [1, 1],
        paws: [
          [-69, -76],
          [81, -87],
        ],
      }) +
      k.thought(319, 99, 199, 147, cup(k, 0, 0, 93, 'teal'), { to: [202, 188] }) +
      k.table(332, 316, 201, 84) +
      repeat(4, (i) =>
        k.at(278 + i * 31, 229, k.oval(0, 0, 16, 9, 'wood') + k.line('M-10 1h20', '#7f3b21', 3), {
          angle: i * 45,
        })
      ) +
      k.cross(379, 74, 37, 'red', arrive(k, t))
  ),
  piąty: scene(
    'sky',
    (k, t) =>
      panel(k, 196, 177, 197, 311, 'cream', 11) +
      repeat(5, (i) =>
        k.at(
          197,
          269 - i * 48,
          repeat(
            3,
            (j) =>
              panel(k, -61 + j * 59, 0, 48, 37, i === 4 ? 'gold' : 'blue', 5) +
              k.line(k.d`M${-61 + j * 59}-15v30`, 'paper', 4)
          )
        )
      ) +
      panel(k, 196, 28, 227, 29, 'coral', 7) +
      k.write('5', 382, 78, 67, 'navy') +
      k.arrow(362, 125, 287, 82, { tone: 'coral', width: 11, grow: arrive(k, t) })
  ),
  pierś: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 291, 188) +
      k.oval(235, 194, 195, 114, 'steel') +
      k.oval(233, 182, 195, 113, 'paper') +
      k.oval(233, 182, 167, 90, 'cream') +
      sprig(k, 141, 179, 47, -21) +
      sprig(k, 328, 214, 44, 19) +
      k.at(
        227,
        186,
        k.path('M-114-6C-100-91 21-74 98-18Q155 59 59 59C-14 40-104 110-114-6Z', 'orange') +
          repeat(5, (i) =>
            k.at(-71 + 34 * i, 2, k.line('M-9-31L13 28', '#ab5328', 10), {
              angle: 10 * k.swing(t, 2),
            })
          ),
        { angle: -9 }
      ) +
      k.steam(243, 145, t, { size: 66 })
  ),
  kontrakt: scene('butter', (k, t) => {
    const sign = arrive(k, t);
    return (
      k.at(
        224,
        175,
        panel(k, 5, 8, 249, 277, 'wood', 14) +
          panel(k, 0, 0, 249, 277, 'paper', 15) +
          item(k, t, 'ball', -63, -85, 77) +
          k.line('M-7-99H83M-7-76H65M-89-30H86M-89-4H61M-89 23H80M-89 51H16', 'steel', 9) +
          k.line('M-86 106H27', 'navy', 4, 0.7) +
          k.line(
            k.d`M-82 93l${28 * sign} ${-28 * sign}l${11 * sign} ${28 * sign}l${19 * sign} ${-17 * sign}l${26 * sign} ${6 * sign}`,
            'blue',
            6
          ) +
          k.at(-82 + 84 * sign, 93 - 11 * sign, place(k, 0, -96, 96 / 82, pen(k, t)), {
            angle: 40 + 4 * k.swing(t, 4),
          }) +
          k.oval(77, 81, 29, 29, 'leaf') +
          k.check(77, 80, 15, 'paper', sign),
        { angle: -5 }
      ) + k.sparkle(373, 87, 20 * sign)
    );
  }),
  zabójca: scene('night', (k, t) => {
    const found = arrive(k, t);
    return (
      book(
        k,
        237,
        192,
        365,
        k.line('M-28-28H33M-28-11H33M-28 4H28M-28 24H36', 'wood', 5),
        k.path('M-39 39Q-36 9-16 8Q-45-21-19-40Q12-59 26-32Q36-9 15 8Q40 14 42 39Z', 'navy') +
          k.question(0, -7, 15, 'paper'),
        'wine'
      ) + magnifier(k, 296 + 27 * found, 174, 73, -13)
    );
  }),
  sekcja: scene(
    'lilac',
    (k, t) =>
      panel(k, 231, 92, 227, 19, 'navy') +
      k.line('M231 55V153M105 95V154M357 95V154', 'navy', 10) +
      repeat(3, (i) => k.oval(104 + i * 127, 208, 60, 60, i === 1 ? 'gold' : 'paper')) +
      item(k, t, 'ball', 105, 207, 93) +
      item(k, t, 'chess', 231, 208, 101) +
      item(k, t, 'mic', 361, 209, 94) +
      k.arrow(231, 330, 231, 275, { tone: 'coral', width: 10, grow: arrive(k, t) })
  ),
  jajko: scene(
    'peach',
    (k, t) =>
      k.shadow(215, 308, 156) +
      k.at(
        201,
        181,
        k.line('M82 0H224', 'navy', 44) +
          k.line('M147-8H210', '#7e87a1', 9) +
          k.oval(0, 7, 137, 123, 'red') +
          k.oval(0, 0, 137, 123, 'steel') +
          k.oval(0, 0, 123, 111, 'navy') +
          item(k, t, 'egg', 0, 0, 198, 8 + 4 * k.swing(t, 2)),
        { angle: -19 }
      ) +
      k.steam(218, 113, t, { size: 52 })
  ),
  szczególny: scene(
    'mint',
    (k, t) =>
      page(k, 226, 180, 217, '1', 'teal') +
      k.at(320, 217, star(k, 0, 0, 81, 'gold'), { angle: 11 + 8 * k.swing(t) }) +
      sparkles(k, t, 323, 187, 86)
  ),
  wesoły: scene(
    'butter',
    (k, t) =>
      friend(k, t, 'fox', 230, 317, 235, {
        mood: 'laugh',
        lean: 7 * k.swing(t, 3),
        lift: 19 * k.beat(t, 0.12, 0.54),
        paws: [
          [-94, -118],
          [98, -129],
        ],
      }) +
      balloon(k, 72, 104, 48, 'teal', 9 * k.swing(t)) +
      balloon(k, 396, 113, 51, 'coral', -11 * k.swing(t)) +
      k.note(315, 56, 27, 'plum', true)
  ),
  zamach: scene('dusk', (k, t) => {
    const hit = arrive(k, t),
      shake = k.beat(t, 0.35, 0.55);
    return (
      hills(k) +
      friend(k, t, 'bear', 336, 319, 247, {
        mood: hit > 0.5 ? 'gasp' : 'wonder',
        coat: 'wine',
        look: [-1, 0],
        head: 4 * shake,
        hat: crown(k, 3, -86, 124, -6),
        paws: [
          [-72, -106],
          [65, -79],
        ],
      }) +
      shield(k, 239 + 6 * shake, 219, 147, 'teal', star(k, 0, 0, 33, 'gold')) +
      k.at(
        131 + 49 * hit,
        198,
        k.line('M-103 0H-10', 'wood', 10) +
          k.path('M-119-20L-88-20L-69 0L-88 20H-119L-99 0Z', 'red') +
          k.path('M-32-14L1 0L-32 14Z', 'navy'),
        { angle: 7 - 6 * hit }
      ) +
      k.at(174, 199, k.line('M-21-19l-16-16M3-32l-2-26M-28 19l-17 16M-5 23l-2 21', 'gold', 8), {
        opacity: hit,
      }) +
      k.exclaim(431, 100, 26 * hit, 'red')
    );
  }),
  idealnie: scene('sky', (k, t) => {
    const fit = arrive(k, t);
    const edge = 'M0-108V-43C0-28-30-52-44-31C-72 15-15 30-4 18Q0 15 0 34V104';
    return (
      k.shadow(240, 291, 174) +
      k.at(
        224,
        186,
        k.path(edge + 'H-122Q-150 104-150 78V-80Q-150-108-122-108Z', 'teal') +
          k.line('M-129-76Q-129-87-113-87H-34', 'paper', 7, 0.63)
      ) +
      k.at(
        224 + 83 * (1 - fit),
        186,
        k.path(edge + 'H124Q150 104 150 78V-80Q150-108 124-108Z', 'coral') +
          k.line(edge, 'paper', 6) +
          k.line('M29-87H103', 'paper', 7, 0.69)
      ) +
      k.check(314, 192, 42, 'paper', fit) +
      k.sparkle(247, 58, 18 * fit)
    );
  }),
  dwójka: scene(
    'peach',
    (k, t) =>
      k.shadow(197, 291, 161) +
      k.at(169, 177, k.write('2', 0, 0, 219, 'coral', 26), { angle: 6 * k.swing(t) }) +
      both((s) => star(k, 330, 173 + s * 57, 48, 'gold', s * 16 * k.swing(t)))
  ),
  dziennik: scene(
    'lilac',
    (k, t) =>
      book(
        k,
        230,
        191,
        358,
        repeat(5, (i) => k.line(k.d`M-28 ${i * 17 - 31}H22`, '#997064', 5)),
        k.line('M-29-33h59M-29-16h52M-29 1h55', 'wood', 5) + heart(k, 0, 29, 18),
        'plum'
      ) +
      item(k, t, 'pencil', 351, 159, 161, 13 + 7 * k.swing(t, 3)) +
      k.moon(109, 59, 27)
  ),
  'gdzie indziej': scene('sky', (k, t) => {
    const there = arrive(k, t);
    return (
      item(k, t, 'map', 237, 195, 292) +
      pin(k, 124, 171, 31) +
      k.cross(124, 156, 40, 'wine') +
      k.arrow(180, 108, 323, 112, { tone: 'teal', bend: 63, grow: there, width: 10 }) +
      k.at(361, 137, pin(k, 0, 0, 33, 'teal'), { scale: there })
    );
  }),
  państwowy: scene(
    'sky',
    (k, t) =>
      hall(k, 207, 297, 253, star(k, 0, 0, 23), 'navy') +
      banner(
        k,
        t,
        322,
        90,
        133,
        panel(k, 0, 0, 242, 158, 'paper', 0) + panel(k, 0, 40, 242, 79, 'red', 0)
      ) +
      item(k, t, 'stamp', 382, 245, 148, 8)
  ),
  handel: scene(
    'mint',
    (k, t) =>
      item(k, t, 'shop', 113, 153, 187) +
      item(k, t, 'laptop', 356, 201, 187) +
      k.at(247, 95 - 25 * k.beat(t, 0.12, 0.51), item(k, t, 'parcel', 0, 0, 95), {
        angle: 6 * k.swing(t),
      }) +
      k.arrow(174, 292, 334, 292, { bend: -37, tone: 'teal', grow: arrive(k, t), width: 11 }) +
      coin(k, 223, 248, 23)
  ),
  magiczny: scene('night', (k, t) => {
    const magic = arrive(k, t);
    return (
      k.shadow(203, 313, 133) +
      k.path('M95 194H313L292 297Q203 330 116 297Z', 'navy') +
      k.oval(203, 193, 138, 29, 'plum') +
      k.oval(203, 191, 119, 21, '#261e3a') +
      k.clip(
        'M70 10H334V198H70Z',
        k.oval(201, 324 - 116 * magic, 50, 45, 'paper') +
          place(
            k,
            201,
            246 - 116 * magic,
            0.75,
            portrait(k, t, 'bunny', { mood: 'joy', accessory: 'bow' }),
            -5 * magic
          )
      ) +
      k.path('M66 189Q203 225 341 189Q349 226 202 225Q60 226 66 189Z', 'plum') +
      k.path('M103 234Q205 260 305 234L300 266Q203 293 109 266Z', 'coral') +
      k.at(
        201,
        206,
        both((s) => k.oval(s * 43, 0, 15, 12, 'paper')),
        { scale: magic }
      ) +
      star(k, 203, 262, 24, 'gold') +
      wand(k, 384, 145, 131, -13 + 16 * magic) +
      repeat(5, (i) =>
        star(
          k,
          341 + i * 20,
          94 + 31 * i + 5 * k.swing(t, 2, i / 6),
          10 + 5 * magic,
          'gold',
          360 * t
        )
      ) +
      k.sparkle(78, 98, 22 * magic) +
      k.sparkle(307, 55, 17 * magic)
    );
  }),
  odpuścić: scene('sky', (k, t) => {
    const skip = arrive(k, t);
    return (
      panel(k, 339, 133, 188, 186, 'wood', 11) +
      panel(k, 339, 131, 166, 163, 'blue', 5) +
      k.clip('M256 49H422V212H256Z', k.rain(t, { count: 62 }) + cloud(k, 366, 97, 0.58, 'steel')) +
      k.line('M339 49V216M255 135H421', 'cream', 8) +
      panel(k, 339, 220, 210, 18, 'wood', 8) +
      item(k, t, 'shoe', 333, 275, 166, 3, 'blue') +
      k.cross(376, 262, 33, 'red', skip) +
      friend(k, t, 'cat', 129, 317, 241, {
        mood: skip > 0.4 ? 'joy' : 'think',
        look: [1, 0],
        paws: [
          [-42, -90 - 19 * skip],
          [44, -90 - 19 * skip],
        ],
        hold: donut(k, 0, -95 - 19 * skip, 95),
      })
    );
  }),
  region: scene(
    'mint',
    (k, t) =>
      item(k, t, 'map', 220, 189, 321) +
      k.at(
        285,
        225,
        k.path('M-74-11L-17-47L31-36L54 11L24 48L-62 41Z', 'coral', 0.83) +
          k.path('M-59 21L-9-24L5 10L18-6L36 22Z', 'teal')
      ) +
      pin(k, 291, 144 - 13 * arrive(k, t), 33, 'blue')
  ),
  ukarać: scene('peach', (k, t) => {
    const turn = arrive(k, t);
    return (
      friend(k, t, 'fox', 137, 318, 236, {
        mood: 'sorry',
        head: -6 * turn,
        look: [1, 0.5],
        paws: [
          [-52, -92],
          [52, -92],
        ],
        hold: k.clock(0, -91, 52, { time: 11.35 }),
      }) +
      k.shadow(333, 317, 96) +
      k.oval(342, 249, 69, 67, 'orange') +
      k.line('M311 213l26 22M337 208l21 19M359 206l19 13', '#b74725', 10, 0.75) +
      k.at(
        340,
        161,
        both((s) => k.at(60 * s, -36, k.path('M-41-15Q22-89 28-53L29 14Z', 'orange'), { sx: s })) +
          k.oval(0, 0, 90, 78, 'orange') +
          k.line('M-32-65l12 28M-5-70v36M24-68l-8 27M-83 8l26 3M85 2l-21 7', '#ae4923', 9, 0.74),
        { angle: 9 * turn }
      ) +
      k.line(
        k.d`M350 290Q404 319 424 ${267 - 35 * turn}Q431 ${247 - 36 * turn} 409 ${229 - 36 * turn}`,
        '#c85b31',
        32
      ) +
      k.line(
        k.d`M350 286Q404 315 424 ${263 - 35 * turn}Q431 ${243 - 36 * turn} 409 ${225 - 36 * turn}`,
        'orange',
        25
      ) +
      k.oval(409, 225 - 36 * turn, 16, 15, 'cream') +
      k.line('M239 128l-12-19M253 108l-3-23M224 149l-21-12', 'red', 6, turn)
    );
  }),
  'uspokoić się': scene('mint', (k, t) => {
    const calm = arrive(k, t);
    return (
      friend(k, t, 'bear', 212 + 4 * (1 - calm) * k.swing(t, 16), 325, 275, {
        mood: calm > 0.63 ? 'calm' : 'worry',
        accessory: 'glasses',
        paws: [
          [-24, -98],
          [24, -95],
        ],
      }) +
      repeat(3, (i) =>
        k.at(293 + 58 * calm, 144 + 22 * i, k.line('M-32 1q14-12 33 0t35-3', '#fffefa', 7), {
          opacity: calm,
        })
      ) +
      heart(k, 209, 231, 25 * (0.6 + 0.42 * calm))
    );
  }),
  nieprawda: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'pup', 127, 323, 217, {
        mood: 'angry',
        head: 12 * k.swing(t, 3),
        look: [1, -1],
      }) +
      k.speech(
        311,
        123,
        238,
        171,
        item(k, t, 'film', 0, 2, 172) + k.cross(0, 0, 74, 'red', arrive(k, t)),
        { to: [183, 197] }
      )
  ),
  zniszczenie: scene('dusk', (k, t) => {
    const wind = k.hold(t, 0.14, 0.53, 0.72, 0.98);
    return (
      panel(k, 164, 235, 172, 103, 'cream', 6) +
      panel(k, 163, 247, 51, 79, 'wood', 6) +
      k.at(162 + 132 * wind, 173 - 91 * wind, k.path('M-101 0L0-71L104 0Z', 'red'), {
        angle: 31 * wind,
      }) +
      k.line('M85 221L111 243L97 269L124 287', 'wood', 6) +
      k.at(368, 286, tree(k, 0, 0, 0.78), { angle: 51 * wind }) +
      k.rain(t, { count: 24 }) +
      k.motion(166, 73, 81, { tone: 'paper' })
    );
  }),
  przeznaczyć: scene('sky', (k, t) => {
    const distribute = arrive(k, t);
    return (
      item(k, t, 'cashbag', 116, 224, 177) +
      item(k, t, 'school', 361, 228, 184) +
      k.arrow(145, 122, 351, 117, { bend: 99, tone: 'teal', width: 11, grow: distribute }) +
      coin(k, 157 + 161 * distribute, 144 - 47 * k.beat(t, 0.08, 0.48), 23)
    );
  }),
  społeczność: scene(
    'mint',
    (k, t) =>
      item(k, t, 'school', 234, 110, 178) +
      crowd(k, t, 240, 315, 426, ['cat', 'bunny', 'bear', 'pup']) +
      heart(k, 229, 182, 26 + 5 * k.swing(t, 2))
  ),
  głupota: scene(
    'sky',
    (k, t) =>
      k.path('M0 204Q209 178 480 216V360H0Z', 'paper') +
      friend(k, t, 'mouse', 218 + 8 * k.swing(t, 3), 284, 206, {
        mood: 'wow',
        lean: 12,
        look: [1, 1],
        paws: [
          [-102, -141],
          [87, -142],
        ],
      }) +
      k.line('M75 328L179 313L165 288L302 302L322 282L427 275M302 302L377 355', 'blue', 7) +
      warning(k, 373, 124, 111)
  ),
  technika: scene('butter', (k, t) => {
    const wind = arrive(k, t),
      flutter = wind * k.swing(t, 5);
    return (
      k.path('M43 366Q69 255 170 258Q274 253 294 366Z', 'teal') +
      k.line('M126 298Q167 343 215 301', 'cream', 13) +
      place(
        k,
        171,
        210,
        1.14,
        portrait(k, t, 'pup', { mood: wind > 0.5 ? 'joy' : 'smile', look: [1, -0.5] }),
        -5 * wind
      ) +
      k.at(
        161,
        135,
        k.path(
          'M-68 16Q-90-4-63-36Q-82-37-107-28Q-89-64-52-52Q-67-77-80-77Q-35-92-10-50Q-14-86-34-98Q14-91 35-41Q68-66 56-6Q29 19 10-10Q-13 25-35-4Q-58 24-68 16Z',
          'wood'
        ) + k.line('M-47-39Q-26-42-21-16M-4-35Q4-27 4-15', '#ffd4a2', 7, 0.65),
        { angle: -12 * wind + 5 * flutter, sy: 0.67 + 0.34 * wind }
      ) +
      repeat(3, (i) =>
        k.at(288, 87 + i * 19, k.line(k.d`M0 0Q-32 ${8 * flutter} -66 -6`, 'blue', 6, 0.72), {
          sx: 0.44 + 0.56 * wind,
        })
      ) +
      k.at(
        371,
        112,
        k.line('M2 32L-5 153Q-20 177 23 203L69 280', 'navy', 8) +
          panel(k, 7, 59, 39, 112, 'teal', 14) +
          panel(k, 2, 63, 18, 28, 'gold', 6) +
          k.path('M-85-23L-6-44Q63-52 66 3Q63 52-13 43L-85 20Z', 'coral') +
          panel(k, -84, 0, 21, 55, 'navy', 6) +
          k.oval(30, 0, 26, 34, 'navy') +
          repeat(3, (i) => k.line(k.d`M${19 + 11 * i}-19v38`, 'steel', 5)) +
          k.line('M-56-20L-18-31', 'paper', 6, 0.75),
        { angle: 6 + 2 * flutter }
      ) +
      k.hand(370, 196, 85, { whose: 'rudek', pose: 'grab', angle: -28 })
    );
  }),
  'zmęczyć się': scene('peach', (k, t) => {
    const slump = arrive(k, t);
    return (
      k.path('M291 304V223H337V160H394V96H492V352H292Z', 'steel') +
      friend(k, t, 'bear', 170, 324, 245, {
        mood: 'pain',
        lean: 18 * slump,
        head: 11 * slump,
        paws: [
          [-49, -62],
          [56, -53],
        ],
      }) +
      drop(k, 138, 178 + 71 * k.ramp(t, 0.23, 0.69), 14 * slump) +
      k.puff(273, 211, 37, k.span(t, 0.26, 0.79))
    );
  }),
  etap: scene('lilac', (k, t) => {
    const now = arrive(k, t);
    return (
      k.line('M43 213H438', 'navy', 10) +
      repeat(3, (i) =>
        k.at(
          101 + i * 139,
          213,
          k.oval(0, 0, 53, 53, i === 1 ? 'teal' : 'paper') +
            k.write(String(i + 1), 0, 1, 39, i === 1 ? 'paper' : 'navy')
        )
      ) +
      k.arrow(239, 54, 239, 134, { grow: now, tone: 'coral', width: 12 })
    );
  }),
  hiszpański: country(
    'sky',
    spanish,
    (k, t) => cup(k, 364, 264, 111, 'teal') + k.steam(367, 221, t, { size: 52 })
  ),
  pismo: scene(
    'peach',
    (k, t) =>
      noteCard(k, 152, 156, 191, 'paper', -9) +
      envelope(k, 291, 233, 224, 6, 'red') +
      item(k, t, 'pen', 353, 133, 173, 23 + 5 * k.swing(t))
  ),
  umyć: scene('sky', (k, t) => {
    const scrub = 19 * k.swing(t, 4);
    return (
      item(k, t, 'tap', 149, 90, 156) +
      k.line('M203 131V241', 'sky', 17) +
      k.hand(213 + scrub, 220, 138, { pose: 'grab', angle: 69, whose: 'rudek' }) +
      k.hand(208 - scrub, 217, 137, { pose: 'open', angle: -69, whose: 'teodor' }) +
      repeat(9, (i) =>
        k.oval(
          138 + i * 23,
          181 + 44 * k.swing(t, 2, i / 9),
          13 + (i % 3) * 5,
          12 + (i % 3) * 5,
          'paper',
          0.84
        )
      )
    );
  }),
  zima: scene(
    'sky',
    (k, t) =>
      ridge(k) +
      k.path('M0 231Q291 161 480 211V360H0Z', 'paper') +
      fir(k, 92, 287, 0.87, true) +
      fir(k, 417, 273, 0.74, true) +
      k.oval(252, 259, 68, 58, 'steel') +
      k.oval(249, 249, 66, 59, 'paper') +
      k.oval(244, 161, 48, 50, 'paper') +
      both((s) => k.oval(244 + s * 17, 151, 5, 7, 'navy')) +
      k.path('M242 163L314 171L241 177Z', 'orange') +
      panel(k, 244, 204, 115, 23, 'coral') +
      k.snow(t, { count: 38 })
  ),
  komunikacja: scene(
    'sky',
    (k, t) =>
      item(k, t, 'busStop', 103, 170, 174) +
      item(k, t, 'tram', 313, 116, 194) +
      item(k, t, 'bus', 257 + 39 * k.swing(t), 240, 231) +
      k.line('M30 319H453', 'paper', 8)
  ),
  'wycofać się': scene('peach', (k, t) => {
    const leave = arrive(k, t);
    return (
      k.path('M0 0H103Q119 140 41 211L83 327H0ZM480 0H391Q379 144 438 211L403 327H480Z', 'wine') +
      panel(k, 240, 335, 492, 61, 'wood', 8) +
      k.line('M279 305H385M332 305V190', 'navy', 12) +
      mic(k, 323, 152, 83, -25) +
      friend(k, t, 'bear', 224 - 99 * leave, 303, 213, {
        mood: 'worry',
        head: -6 * leave,
        look: [1, 0],
        foot: 15 * k.swing(t, 3),
        paws: [
          [-65, -93],
          [75, -106 - 21 * leave],
        ],
      }) +
      k.arrow(267, 63, 133, 63, { tone: 'wine', width: 11, grow: leave })
    );
  }),
  'nadawać się': scene('mint', (k, t) => {
    const plant = arrive(k, t),
      x = 263 - 37 * plant;
    return (
      k.shadow(229, 301, 117) +
      k.path('M153 144H304L289 295Q230 310 168 295Z', 'paper') +
      k.oval(229, 145, 75, 15, 'sky') +
      flower(k, t, x, 193 + 40 * plant, 172, 'coral', 9 - 16 * plant) +
      k.path('M167 203Q233 215 291 203L282 287Q230 300 175 287Z', 'sky', 0.75) +
      k.line('M176 170L184 257', 'paper', 9, 0.78) +
      k.check(371, 126, 37, 'leaf', plant) +
      k.sparkle(110, 133, 22 * plant)
    );
  }),
  korzyść: scene('sky', (k, t) => {
    const climb = arrive(k, t);
    return (
      repeat(4, (i) =>
        k.at(
          64 + i * 113,
          318 - i * 46,
          panel(k, 0, 88, 111, 178, 'steel', 6) + panel(k, 0, -1, 118, 15, 'paper', 6)
        )
      ) +
      friend(k, t, 'cat', 172 + 111 * climb, 265 - 47 * climb - 30 * k.beat(t, 0.1, 0.4), 194, {
        mood: 'proud',
        foot: 17 * k.swing(t, 3),
        paws: [
          [-75, -126],
          [72, -143],
        ],
      }) +
      heart(k, 400, 104, 49 + 5 * k.swing(t, 2)) +
      k.line('M364 101h19l9-15l11 30l11-16h18', 'paper', 7) +
      k.sparkle(449, 51, 18 * climb)
    );
  }),
};

function medalSymbol(k) {
  return k.oval(28, 38, 27, 27, 'coral') + star(k, 28, 38, 16, 'gold');
}
