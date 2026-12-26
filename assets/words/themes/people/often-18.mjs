import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  book,
  bolt,
  cup,
  drop,
  flower,
  heart,
  magnifier,
  sparkles,
  sprig,
  star,
  waves,
} from './props.mjs';
import {
  bowl,
  cake,
  crown,
  donut,
  frame,
  key,
  light,
  lock,
  noteCard,
  speechDots,
  tinyHouse,
  umbrella,
} from './objects.mjs';
import { coin } from './behaviour.mjs';
import { germ, medicine } from './medical.mjs';
import { storm } from './feelings.mjs';
import { flag } from './goals.mjs';
import { arrive, crowd, gate, item, profile, uniform } from './atlas.mjs';
import { seat } from './often-17.mjs';
import { boat, cabin, car, cloud, fir, hills, tree, water } from '../world/scenery.mjs';
import { candle } from '../world/rescue.mjs';
import { runner } from '../world/incidents.mjs';
import { movingBox } from '../everyday/furniture.mjs';

/** Pins and the road are shared by local trips and travel across a border. */
export function pin(k, x, y, r, tone = 'red') {
  return place(
    k,
    x,
    y,
    r / 36,
    k.path('M-36 0A36 36 0 1 1 36 0Q35 17 0 64Q-35 17-36 0Z', tone) +
      k.oval(0, -1, 15, 15, 'paper') +
      k.line('M-22-9Q-19-19-8-22', '#fff6b8', 5)
  );
}
export function crossing(k, t, abroad) {
  const arriveAt = arrive(k, t);
  const x = 98 + (abroad ? 281 : 123) * arriveAt;
  return (
    panel(k, 240, 179, 423, 239, 'cream', 21) +
    k.path('M43 69H437V283H43Z', 'sky') +
    k.path('M43 69H281L305 187L267 283H43Z', 'leaf') +
    k.line('M281 66L305 187L267 284', 'paper', 8) +
    k.line('M47 227H436', 'steel', 12) +
    k.line('M69 203H415', 'navy', 25) +
    repeat(10, (i) => k.line(k.d`M${77 + i * 35} 203h18`, 'paper', 4)) +
    pin(k, 98, 123, 27) +
    pin(k, abroad ? 379 : 221, 123, 27, 'blue') +
    car(k, x, 226, 0.37, 'coral')
  );
}
function numberBoard(k, now, high = 24) {
  return (
    panel(k, 226, 169, 388, 237, 'paper') +
    panel(k, 226, 62, 388, 51, 'teal') +
    repeat(high, (i) =>
      panel(
        k,
        73 + (i % 8) * 44,
        119 + Math.floor(i / 8) * 62,
        32,
        41,
        i === now ? 'coral' : 'steel',
        7
      )
    )
  );
}
export function wand(k, x, y, w, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 160,
    k.line('M-69 45L61-46', 'navy', 19) + k.line('M-65 42L-46 29M44-34L61-46', 'paper', 18),
    angle
  );
}
export function crewCap(k, n = 1) {
  return k.at(
    0,
    -61,
    panel(k, 0, -12, 136, 54, 'paper', 19) +
      k.line('M-67 4H67', 'navy', 14) +
      k.line('M-52 14Q0 22 56 14', 'navy', 8) +
      repeat(n, (i) => star(k, -15 * (n - 1) + 30 * i, -15, 14, 'gold'))
  );
}
export function dress(k, x, y, w = 182, angle = 0, tone = 'teal') {
  return place(
    k,
    x,
    y,
    w / 191,
    k.path(
      'M-39-105L-78-84L-65-43L-43-50L-35-16Q-55 20-96 81Q0 128 96 81Q51 17 35-16L43-50L65-43L78-84L39-105Q7-65-39-105Z',
      tone
    ) +
      k.line('M-31-99Q0-60 31-99', '#fff1d5', 7) +
      k.path('M-79 74L-38 15L-47 83M32-7L50 87L78 78Z', '#104668', 0.25) +
      panel(k, 0, -17, 91, 16, 'gold', 5) +
      repeat(4, (i) =>
        repeat(3 + i, (j) => k.oval((j - 1 - 0.5 * i) * 21, 6 + 22 * i, 4, 4, 'cream', 0.86))
      ) +
      both((s) =>
        k.at(
          s * 46,
          41,
          k.path('M-16-9H13V2Q3 23-14 6Z', '#056d70') + k.line('M-15-9H12', 'cream', 4),
          { sx: s, angle: s * 13 }
        )
      ) +
      k.line('M-79 78Q0 112 78 78', 'cream', 6, 0.73) +
      panel(k, 0, -17, 20, 20, 'orange', 5) +
      panel(k, 0, -17, 11, 11, 'cream', 4),
    angle
  );
}
function redLight(k, x, y, h) {
  return place(
    k,
    x,
    y,
    h / 198,
    panel(k, 0, 0, 87, 198, 'navy') +
      ['red', '#897348', '#2f644c'].map((c, i) => k.oval(0, -60 + 60 * i, 25, 25, c)).join('') +
      k.oval(0, -60, 42, 42, 'glow', 0.32)
  );
}
function hugeBook(k, x, y, w) {
  return place(
    k,
    x,
    y,
    w / 251,
    panel(k, 0, 28, 246, 177, 'wine', 13) +
      panel(k, 0, 21, 230, 161, 'cream', 8) +
      repeat(5, (i) => k.line(k.d`M-87 ${57 + i * 9}H108`, '#d7ad6c', 4)) +
      panel(k, -2, -37, 247, 168, 'red', 12) +
      k.line('M-86-115V38', '#9b2b2c', 9) +
      k.line(k.pill(11, -39, 151, 121, 5), 'gold', 5) +
      star(k, 10, -41, 39)
  );
}
function tally(k, t, x, y) {
  return k.at(
    x,
    y,
    k.path('M-92-31L-56-71H56L92-31V72H-92Z', 'teal') +
      panel(k, 0, -31, 192, 22, 'blue', 5) +
      k.line('M-47-51H47', 'navy', 10) +
      k.at(
        0,
        -126 + 74 * arrive(k, t),
        panel(k, 0, -27, 126, 87, 'paper', 7) + k.check(0, -30, 29, 'leaf'),
        { angle: 6 }
      ) +
      panel(k, 0, 23, 184, 102, 'teal', 5) +
      star(k, 0, 21, 34, 'paper')
  );
}

export const pictures = {
  ograniczyć: scene('mint', (k, t) => {
    const limit = arrive(k, t);
    return (
      k.shadow(236, 303, 185) +
      panel(k, 166, 209, 221, 186, 'teal', 43) +
      panel(k, 167, 210, 207, 168, 'sky', 38) +
      repeat(7, (i) =>
        item(
          k,
          t,
          'cookie',
          102 + 61 * (i % 3) + (i === 6 ? 57 : 0),
          252 - 48 * Math.floor(i / 3),
          88,
          (i % 3) * 31
        )
      ) +
      k.line('M77 172Q70 186 74 226', 'paper', 10, 0.62) +
      k.at(
        165,
        69 + 41 * limit,
        panel(k, 0, -17, 76, 45, 'coral', 21) +
          panel(k, 0, 9, 231, 39, 'red', 19) +
          k.line('M-93 2H82', '#ffb19a', 7, 0.83)
      ) +
      k.oval(369, 294, 89, 21, 'paper') +
      item(k, t, 'cookie', 367, 237, 136, -10 * limit) +
      k.hand(363, 166 - 16 * limit, 81, { whose: 'szarlotka', angle: -174, pose: 'point' })
    );
  }),
  potwór: scene('night', (k, t) => {
    const hop = 16 * k.beat(t, 0.12, 0.54);
    const head = (x, y, r, angle) =>
      place(
        k,
        x,
        y,
        r / 65,
        both((s) => k.path(k.d`M${39 * s}-29L${56 * s}-80L${10 * s}-44Z`, 'gold')) +
          k.oval(0, 0, 66, 61, 'plum') +
          k.oval(0, -11, 25, 24, 'paper') +
          k.oval(7 * k.swing(t, 2), -10, 15, 18, 'navy') +
          k.path('M-36 23Q0 34 36 23Q2 61-36 23Z', 'navy') +
          k.path('M-24 26L-13 39L-10 27M17 27L22 40L30 26', 'paper'),
        angle
      );
    return (
      k.shadow(240, 308, 156) +
      k.at(
        241,
        215 - hop,
        k.oval(0, 2, 98, 94, 'plum') +
          both(
            (s) =>
              k.oval(71 * s, 78, 46, 23, 'navy') +
              k.line(k.d`M${s * 69} 0l${s * 82}-15`, 'plum', 37)
          ) +
          both((s) => head(100 * s, -72, 59, 12 * s + 5 * k.swing(t))) +
          head(0, -104, 72, -6 * k.swing(t))
      )
    );
  }),
  wynikać: scene('sky', (k, t) => {
    const show = arrive(k, t);
    return (
      k.at(
        117,
        179,
        panel(k, 5, 6, 155, 227, 'steel', 13) +
          panel(k, 0, 0, 155, 227, 'paper', 13) +
          drop(k, -39, -65, 23, 'blue') +
          k.line('M2-80H49M2-55H33M-54-16H46M-54 8H26', 'navy', 9, 0.61) +
          repeat(4, (i) =>
            panel(k, -40 + 26 * i, 76 - i * 9, 17, 26 + 18 * i, i === 3 ? 'red' : 'teal', 4)
          ),
        { angle: -6 }
      ) +
      k.arrow(194, 145, 265, 131, { tone: 'teal', width: 12, grow: show }) +
      item(k, t, 'bath', 344, 236, 215) +
      k.clock(366, 89, 52, { time: 3 + 3 * show })
    );
  }),
  wykazać: scene(
    'butter',
    (k, t) =>
      noteCard(k, 159, 168, 210, 'paper', -8) +
      item(k, t, 'flask', 307, 213, 185) +
      magnifier(k, 245 + 35 * k.swing(t), 135, 76, 45) +
      k.check(376, 99, 36, 'leaf', arrive(k, t))
  ),
  obawa: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'mouse', 141, 326, 222, {
        mood: 'worry',
        look: [1, -1],
        paws: [
          [-16, -106],
          [16, -102],
        ],
      }) +
      k.thought(323, 112, 235, 151, item(k, t, 'train', 0, 0, 140), { to: [214, 173] }) +
      k.clock(331, 257, 58, { tone: 'coral', time: 11.85 }) +
      drop(k, 57, 152 + 51 * arrive(k, t), 11 * arrive(k, t))
  ),
  podwójny: scene('peach', (k, t) => {
    const two = arrive(k, t);
    return (
      k.shadow(227, 289, 177) +
      cup(k, 145, 219, 153, 'teal') +
      k.at(322, 217, cup(k, 0, 0, 153, 'teal'), { scale: two }) +
      k.steam(142, 162, t, { size: 61 }) +
      k.steam(326, 159, t, { size: 61 * two }) +
      k.write('2', 236, 70, 62, 'navy')
    );
  }),
  pogoda: scene(
    'sky',
    (k, t) =>
      hills(k) +
      k.sun(163, 116, 54, t) +
      cloud(k, 275 + 14 * k.swing(t), 138, 1.05) +
      repeat(5, (i) => {
        const f = (2 * t + i / 5) % 1;
        return drop(k, 246 + 29 * i, 186 + 58 * f, 8 * k.hold(f, 0, 0.11, 0.84, 1), 'blue', 14);
      }) +
      umbrella(k, 152, 248, 158, 'coral', -11)
  ),
  ależ: scene('mint', (k, t) => {
    const smell = arrive(k, t);
    return (
      friend(k, t, 'bear', 110, 317, 239, {
        mood: smell > 0.35 ? 'calm' : 'wow',
        look: [1, 0.34],
        lean: 7 * smell,
        paws: [
          [-68, -69],
          [80, -93 - 26 * smell],
        ],
      }) +
      cake(k, 341, 236, 185, 0.88 + 0.1 * k.swing(t, 4)) +
      k.at(
        336,
        135,
        k.line('M0 0C31-62-53-104-104-66C-134-45-114-15-89-26Q-78-34-91-46', '#b97736', 8, 0.55),
        { angle: 4 * k.swing(t, 2) }
      ) +
      heart(k, 163, 66 - 11 * smell, 24 + 9 * smell, 'red', -17) +
      k.sparkle(423, 127, 18 * smell)
    );
  }),
  posiadanie: scene(
    'butter',
    (k, t) =>
      friend(k, t, 'cat', 141, 321, 242, {
        mood: 'proud',
        look: [1, 0],
        paws: [
          [-62, -67],
          [107, -119],
        ],
      }) +
      item(k, t, 'bike', 325, 233, 237, 0, 'blue') +
      key(k, 217, 201, 87, -21 + 7 * k.swing(t, 2)) +
      lock(k, 356, 80, 74, arrive(k, t), 'teal')
  ),
  stop: scene('sky', (k, t) => {
    const sign = 'M-47-117H47L117-47V47L47 117H-47L-117 47V-47Z';
    return (
      k.shadow(235, 310, 173) +
      k.at(
        179,
        176,
        k.path(sign, 'paper') +
          k.at(0, 0, k.path(sign, 'red'), { scale: 0.91 }) +
          k.clip(
            k.pill(0, 0, 157, 158, 28),
            k.hand(0, -69, 121, {
              pose: 'open',
              whose: 'szarlotka',
              skin: '#fff0c8',
              sleeve: 'red',
            })
          ),
        { angle: -3 * k.swing(t) }
      ) +
      redLight(k, 378, 165, 183) +
      k.burst(378, 109, 39, k.span(t, 0.13, 0.57), { tone: 'coral', count: 6 })
    );
  }),
  praktyka: scene(
    'mint',
    (k, t) =>
      book(
        k,
        113,
        196,
        161,
        item(k, t, 'bike', 0, 0, 59),
        k.line('M-28-19h52M-28 1h45M-28 19h53', 'wood', 5)
      ) +
      k.arrow(177, 96, 274, 90, { bend: 28, width: 11, grow: arrive(k, t) }) +
      friend(k, t, 'cat', 326, 238, 167, {
        head: 4 * k.swing(t, 2),
        foot: 21 * k.swing(t, 4),
        paws: [
          [-61, -83],
          [89, -87],
        ],
      }) +
      item(k, t, 'bike', 335 + 9 * k.swing(t), 242, 216, 2 * k.swing(t, 2), 'coral')
  ),
  wyścig: scene('peach', (k, t) => {
    const run = k.span(t, 0.05, 0.94);
    return (
      k.path('M0 164H480V360H0Z', '#e7785f') +
      k.line('M0 179H480M0 246H480M0 333H480M401 169V342', 'paper', 7) +
      k.at(
        0,
        0,
        runner(k, t, 'mouse', 86 + 337 * run, 211, 122, 'wow') +
          runner(k, t, 'cat', 59 + 241 * run, 322, 161, 'joy'),
        { opacity: k.hold(t, 0, 0.12, 0.84, 0.99) }
      ) +
      flag(k, t, 368, 171, 123, 'navy')
    );
  }),
  pełnia: scene(
    'night',
    (k, t) =>
      k.oval(243, 151, 187, 172, 'glow', 0.53 + 0.09 * k.swing(t, 2)) +
      k.oval(241, 148, 114, 114, '#fff6bb') +
      [
        [173, 103, 23],
        [231, 199, 17],
        [282, 99, 27],
        [305, 173, 13],
        [230, 57, 12],
      ]
        .map(([x, y, r]) => k.oval(x, y, r, r, '#e1c688', 0.59))
        .join('') +
      fir(k, 86, 318, 0.77, false, 'navy') +
      fir(k, 394, 332, 0.85, false, 'navy') +
      k.sparkle(100, 59, 12 + 5 * k.swing(t, 2))
  ),
  porzucić: scene('dusk', (k, t) => {
    const leave = arrive(k, t);
    return (
      k.line('M26 260H448', 'cream', 7) +
      k.at(126, 241, noteCard(k, 0, 0, 117, 'paper', -13, k.cross(31, 43, 20, 'red')), {
        angle: 43 * leave,
      }) +
      runner(k, t, 'bear', 191 + 171 * leave, 306, 181, 'joy') +
      k.arrow(146, 105, 279, 105, { tone: 'navy', width: 11, grow: leave })
    );
  }),
  włączyć: scene('night', (k, t) => {
    const on = arrive(k, t);
    return (
      light(k, 151, 179, 164, on) +
      panel(k, 360, 154, 123, 167, 'paper') +
      panel(k, 360, 146, 78, 119, 'navy') +
      panel(k, 360, 118 + 58 * on, 65, 57, on > 0.5 ? 'leaf' : 'steel') +
      k.hand(363, 123 + 65 * on, 123, { whose: 'rudek', angle: -17 })
    );
  }),
  głosowanie: scene(
    'sky',
    (k, t) =>
      k.shadow(231, 296, 151) +
      k.at(222, 198, tally(k, t, 0, 0), { scale: 1.15 }) +
      k.check(389, 88, 35, 'leaf', arrive(k, t))
  ),
  padać: scene(
    'sky',
    (k, t) =>
      storm(k, 235, 100, 288, 'blue') +
      k.oval(225, 302, 194, 30, 'sky') +
      repeat(7, (i) => {
        const f = (2 * t + i / 7) % 1;
        const ripple = k.after(f, 0.94);
        return (
          drop(
            k,
            98 + i * 51 - 17 * f,
            135 + 161 * f,
            12 * k.hold(f, 0, 0.1, 0.88, 1),
            'blue',
            13
          ) + k.oval(87 + i * 49, 302, 29 * ripple, 7 * ripple, 'paper', 1 - ripple)
        );
      })
  ),
  księga: scene(
    'mint',
    (k, t) =>
      k.shadow(236, 316, 174) +
      k.at(223, 166, hugeBook(k, 0, 0, 262), { angle: -6 }) +
      k.at(
        379,
        193,
        k.line('M-52 96L27-96', 'wood', 7) +
          k.path('M-29 26Q-61-65 37-139Q60-6-29 26Z', 'teal') +
          k.line('M-22 8L24-96', 'cream', 5),
        { angle: 6 * k.swing(t) }
      )
  ),
  ścieżka: scene(
    'sky',
    (k, t) =>
      hills(k) +
      k.oval(240, 191, 191, 26, 'blue') +
      k.path(
        'M162 360Q363 288 228 269Q122 257 234 203H258Q181 242 270 250Q420 274 315 360Z',
        'cream'
      ) +
      fir(k, 82, 290, 0.94) +
      fir(k, 389, 247, 0.81) +
      fir(k, 442, 338, 1.12) +
      boat(k, 261, 182, 0.62, 5 * k.swing(t))
  ),
  winny: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'pup', 158, 317, 251, {
        mood: 'sorry',
        look: [1, 1],
        head: 8 + 4 * k.swing(t, 2),
        extra: k.oval(29, 39, 9, 7, 'wine'),
      }) +
      k.at(
        328,
        227,
        k.line(k.pill(0, 10, 109, 129, 24), '#558bb7', 7) +
          panel(k, 0, -59, 90, 17, 'red') +
          k.oval(0, 61, 45, 11, 'wine') +
          heart(k, 0, 3, 28, 'red'),
        { angle: 12 }
      ) +
      k.question(359, 74, 35, 'plum')
  ),
  wprost: scene('butter', (k, t) => {
    const say = arrive(k, t);
    return (
      friend(k, t, 'fox', 106, 316, 214, {
        mood: say > 0.45 ? 'talk' : 'think',
        look: [1, 0],
        head: -4 * say,
        paws: [
          [-59, -79],
          [81, -87 - 35 * say],
        ],
      }) +
      friend(k, t, 'pup', 376, 317, 204, {
        mood: say > 0.45 ? 'wow' : 'smile',
        look: [-1, 0],
        phase: 0.15,
        head: 8 * say,
      }) +
      bowl(k, 233, 281, 136, 'teal', 'leaf') +
      sprig(k, 226, 272, 32, -21) +
      sprig(k, 237, 268, 31, 20, 'pine') +
      k.speech(
        238,
        90,
        160,
        119,
        sprig(k, 0, 30, 37) +
          k.at(0, 0, k.line(k.disc(0, 0, 43) + 'M-30-30L30 30', 'red', 9), { opacity: say }),
        { to: [158, 181] }
      )
    );
  }),
  album: scene('lilac', (k, t) => {
    const add = arrive(k, t);
    return (
      k.shadow(241, 294, 179) +
      book(
        k,
        239,
        178,
        357,
        frame(k, 0, 0, 74, tinyHouse(k, 0, 0, 53), -7),
        k.at(
          0,
          -71 * (1 - add),
          frame(k, 0, 0, 73, place(k, 0, 0, 0.42, portrait(k, t, 'cat', { mood: 'joy' }))),
          { angle: 8 * add }
        )
      ) +
      k.sparkle(382, 113, 17 * add)
    );
  }),
  pozostawić: scene('sky', (k, t) => {
    const walk = arrive(k, t);
    return (
      item(k, t, 'suitcase', 131, 236, 190, -6) +
      runner(k, t, 'bear', 231 + 150 * walk, 311, 193) +
      k.exclaim(115, 86, 27 * walk, 'red') +
      k.line('M191 299h85', 'cream', 7)
    );
  }),
  istotny: scene('peach', (k, t) => {
    const fall = arrive(k, t);
    return (
      k.at(
        134,
        164,
        panel(k, 2, 7, 192, 226, 'wood', 11) +
          panel(k, 0, 0, 192, 226, 'paper', 11) +
          panel(k, 0, -14, 172, 174, 'sky', 7) +
          cake(k, 0, 2, 131, 0.91),
        { angle: -7 }
      ) +
      k.shadow(344, 286, 102) +
      k.oval(337, 276, 95, 20, 'paper') +
      k.at(
        338,
        277,
        k.path('M-71 0C-100-15-80-30-41-14Q-31-48 38-23Q87-36 73-3Q37 17-71 0Z', 'pink', fall)
      ) +
      k.at(
        327 + 32 * fall,
        220 - 11 * fall,
        panel(k, 0, 9, 148, 74, 'wood', 12) +
          k.line('M-68 8H68', 'cream', 10) +
          k.path(
            'M-74-29C-60-68 68-56 74-35V-9Q58 13 43-16Q14 19 3-10Q-27 12-36-14Q-73 15-74-29Z',
            'pink'
          ) +
          repeat(3, (i) => panel(k, 40 * i - 40, -54, 13, 39, i === 1 ? 'teal' : 'coral', 4)),
        { angle: -71 * fall }
      ) +
      k.exclaim(363, 71, 35 * fall, 'red')
    );
  }),
  norma: scene('mint', (k, t) => {
    const late = arrive(k, t);
    return (
      panel(k, 141, 174, 205, 252, 'paper', 17) +
      panel(k, 141, 73, 205, 54, 'teal', 14) +
      both((s) => panel(k, 141 + 66 * s, 50, 16, 42, 'navy', 7)) +
      repeat(3, (i) =>
        k.at(
          133,
          131 + 62 * i,
          k.oval(-46, 0, 23, 23, 'coral') +
            k.oval(-46, 0, 18, 18, 'cream') +
            k.line('M-54 6L-46 0H-34', 'navy', 4) +
            k.oval(-46, 0, 3, 3, 'red') +
            k.line('M-5-5H58M-5 9H41', 'steel', 7) +
            k.oval(79, 0, 13, 13, 'red', 0.54 + 0.46 * late)
        )
      ) +
      k.line('M249 285H455', 'steel', 12) +
      item(k, t, 'bus', 320 + 29 * late, 217, 180) +
      k.clock(359, 87, 50, { time: 8 + late * 0.25 })
    );
  }),
  detektyw: scene('lilac', (k, t) => {
    const inspect = 12 * k.swing(t);
    return (
      friend(k, t, 'pup', 173, 324, 269, {
        mood: 'think',
        look: [1, 0],
        coat: 'wood',
        hat:
          k.path('M-71-47Q-56-119 0-98Q46-109 74-48Z', 'wood') +
          k.line('M-86-45H96', '#7c4028', 14) +
          k.line('M-44-66H42', 'navy', 16),
        paws: [
          [-61, -68],
          [105, -69],
        ],
      }) +
      magnifier(k, 332 + inspect, 184, 76, 80) +
      k.oval(358, 267, 59, 12, 'paper') +
      donut(k, 348, 239, 62)
    );
  }),
  tłum: scene(
    'sky',
    (k, t) =>
      item(k, t, 'shop', 242, 124, 242) +
      crowd(k, t, 242, 300, 413, ['pup', 'cat', 'mouse']) +
      crowd(k, t, 248, 354, 405, ['fox', 'bear', 'cat'])
  ),
  funkcja: scene(
    'mint',
    (k, t) =>
      k.phone(198, 181, 292, {
        screen: k.clock(0, -48, 42, { time: 7 }) + light(k, 0, 55, 59, arrive(k, t)),
      }) + item(k, t, 'gear', 351, 186, 149)
  ),
  załoga: scene('sky', (k, t) => {
    const tilt = 4 * k.swing(t, 2);
    return (
      water(k, t, 267, 'teal') +
      k.at(
        240,
        198,
        friend(k, t, 'cat', -111, 36, 149, { shadow: 0, coat: 'blue', hat: crewCap(k) }) +
          friend(k, t, 'pup', 116, 36, 147, { shadow: 0, coat: 'blue', hat: crewCap(k) }) +
          friend(k, t, 'bear', 0, 42, 183, { shadow: 0, coat: 'navy', hat: crewCap(k, 2) }) +
          k.path('M-202 13H202L137 97H-131Z', 'navy') +
          k.line('M-181 31H175', 'cream', 13) +
          repeat(5, (i) => k.oval(-108 + 54 * i, 64, 15, 15, 'gold')),
        { angle: tilt }
      )
    );
  }),
  pokaz: scene(
    'night',
    (k, t) =>
      water(k, t, 276, 'navy') +
      [
        [116, 111, 'coral'],
        [233, 151, 'sky'],
        [353, 128, 'gold'],
      ]
        .map(([x, y, c], i) => {
          const f = (t * 2 + i * 0.23) % 1;
          return (
            k.burst(x, y, 82, f, { tone: c, count: 14, width: 9 * k.ramp(f, 0, 0.065) }) +
            repeat(8, (j) =>
              k.sparkle(
                x + 84 * f * k.swing(j / 8),
                y + 84 * f * k.swing(j / 8, 1, 0.25),
                9 * (1 - f) * k.ramp(f, 0, 0.075),
                c
              )
            )
          );
        })
        .join('') +
      boat(k, 194, 284, 0.82, 5 * k.swing(t))
  ),
  rzadko: scene(
    'butter',
    (k, t) =>
      numberBoard(k, 12) +
      item(k, t, 'film', 333, 265, 131, -11) +
      k.arrow(326, 97, 262, 150, { tone: 'red', bend: -15, width: 9, grow: arrive(k, t) })
  ),
  praktycznie: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 280, 187) +
      panel(k, 240, 202, 378, 98, 'navy', 27) +
      panel(k, 240, 201, 356, 76, 'paper', 20) +
      k.at(67, 201, panel(k, 167, 0, 334, 62, 'leaf', 14), { sx: 0.72 + 0.28 * arrive(k, t) }) +
      k.write('99', 235, 103, 63, 'teal') +
      k.at(311, 103, item(k, t, 'percent', 0, 0, 67))
  ),
  ciepły: scene(
    'peach',
    (k, t) =>
      k.shadow(238, 291, 169) +
      bowl(k, 232, 224, 276, 'red', 'gold') +
      k.steam(218, 184, t, { size: 101 }) +
      both((s) => waves(k, t, 231 + 144 * s, 148, 0.74, s < 0 ? 180 : 0, 'orange'))
  ),
  kilometr: scene(
    'sky',
    (k, t) => {
      const walk = arrive(k, t);
      return (
        hills(k) +
        k.path('M0 241L480 218V311L0 327Z', 'navy') +
        k.line('M15 285l433-20', 'paper', 6) +
        pin(k, 63, 224, 33, 'red') +
        pin(k, 409, 213, 33, 'red') +
        k.at(238, 94, panel(k, 0, 0, 241, 94, 'paper', 16) + k.write('1000 M', 0, 0, 43, 'navy')) +
        runner(k, t, 'cat', 113 + 244 * walk, 296, 141)
      );
    },
    0.32
  ),
  upaść: scene(
    'sky',
    (k, t) => {
      const slip = arrive(k, t);
      return (
        k.oval(203, 283, 175, 38, 'paper') +
        k.at(177 + 32 * slip, 104 + 154 * slip, item(k, t, 'bread', 0, 0, 154), {
          angle: 164 * slip,
        }) +
        k.arrow(356, 73, 345, 240, { tone: 'coral', width: 15, grow: slip }) +
        k.burst(210, 266, 82, k.span(t, 0.33, 0.61), { tone: 'orange' })
      );
    },
    0.41
  ),
  pozwolenie: scene(
    'mint',
    (k, t) =>
      item(k, t, 'document', 192, 161, 274, -7) +
      k.oval(326, 229, 83, 83, 'leaf') +
      k.check(326, 230, 54, 'paper', arrive(k, t)) +
      item(k, t, 'stamp', 371, 128 - 39 * arrive(k, t), 118, 11)
  ),
  edukacja: scene(
    'sky',
    (k, t) =>
      item(k, t, 'school', 249, 137, 261) +
      book(
        k,
        216,
        253,
        232,
        k.line('M-27-12H22M-27 4H26M-27 21H11', 'wood', 5),
        star(k, 0, 0, 29, 'orange'),
        'teal'
      ) +
      item(k, t, 'pencil', 372, 222, 141, 24 + 9 * k.swing(t))
  ),
  sukienka: scene('rose', (k, t) => {
    const turn = k.swing(t, 2);
    return (
      k.shadow(244, 318, 129) +
      k.at(
        240,
        194,
        k.line('M-76-97L0-137L77-97M0-137C28-151 10-181-6-164', 'wood', 9) + dress(k, 0, 0, 217),
        { angle: 4 * turn }
      ) +
      sparkles(k, t, 234, 167, 155)
    );
  }),
  przywódca: scene('sky', (k, t) => {
    const step = k.swing(t, 2);
    return (
      fir(k, 69, 235, 0.73) +
      fir(k, 407, 241, 0.51) +
      k.path('M202 209Q111 268 6 360H460Q351 258 270 209Z', 'cream', 0.6) +
      friend(k, t, 'pup', 84, 296, 145, { look: [1, 0], foot: 15 * step, lean: 6 }) +
      friend(k, t, 'mouse', 174, 312, 169, { look: [1, 0], foot: -13 * step, lean: 4 }) +
      friend(k, t, 'fox', 306, 326, 241, {
        mood: 'proud',
        coat: 'teal',
        foot: 17 * step,
        paws: [
          [-68, -77],
          [78, -115],
        ],
        hold: flag(k, t, 78, -85, 147, 'red'),
      }) +
      k.arrow(198, 53, 264, 83, { tone: 'coral', width: 10, bend: 17, grow: arrive(k, t) })
    );
  }),
  myślenie: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'bear', 133, 326, 225, {
        accessory: 'glasses',
        mood: 'think',
        look: [1, -1],
        paws: [
          [-62, -67],
          [36, -148],
        ],
      }) +
      k.thought(317, 115, 234, 174, item(k, t, 'chess', 0, 4, 135), { to: [190, 189] }) +
      item(k, t, 'gear', 339, 265, 111)
  ),
  grób: scene(
    'dusk',
    (k, t) =>
      hills(k, '#f3a899', '#578c73') +
      k.path('M123 281V128C123 18 305 18 305 128V264Z', 'steel') +
      k.line('M213 96V201M180 125H246', '#637786', 11) +
      panel(k, 211, 242, 221, 47, 'steel') +
      k.path('M117 256L316 245L413 321L59 330Z', '#9aa8b8') +
      candle(k, 309, 292, 0.61, t, 1, 'wine') +
      flower(k, t, 149, 302, 91, 'paper', -25)
  ),
  podejście: scene('butter', (k, t) => {
    const add = arrive(k, t),
      fall = k.hold(t, 0.27, 0.46, 0.7, 0.84);
    return (
      friend(k, t, 'bunny', 126, 315, 258, {
        mood: 'think',
        accessory: 'glasses',
        look: [1, 0.63],
        coat: 'teal',
        paws: [
          [-61, -75],
          [90, -111 - 26 * add],
        ],
        hold: k.at(
          90,
          -111 - 26 * add,
          k.line('M-14 9L83-88', 'steel', 11) +
            k.oval(102, -94, 24, 11, 'steel') +
            k.oval(102, -96, 19, 6, 'navy'),
          { angle: -9 + 8 * add }
        ),
      }) +
      panel(k, 240, 336, 492, 108, 'wood', 8) +
      k.line('M320 163V224', 'steel', 35) +
      panel(k, 321, 254, 144, 99, 'coral', 22) +
      k.oval(320, 249, 51, 43, 'paper') +
      repeat(5, (i) => k.at(320, 254, k.line('M0-36v6', 'navy', 5), { angle: -67 + 33 * i })) +
      k.at(320, 254, k.line('M0 0V-30', 'red', 6), { angle: -49 + 86 * add }) +
      k.oval(320, 254, 9, 9, 'navy') +
      bowl(k, 324, 180, 158, 'teal', 'cream') +
      repeat(4, (i) => k.oval(301 + 15 * i, 159 - (i % 2) * 4, 11, 8, 'wine')) +
      k.oval(278 + 11 * add + 27 * fall, 121 - 12 * add + 42 * fall, 11, 8, 'wine') +
      bowl(k, 148, 295, 136, 'blue', 'cream') +
      repeat(6, (i) => k.oval(107 + 16 * i, 276 - (i % 2) * 5, 12, 8, 'wine')) +
      k.sparkle(413, 130, 17 * add)
    );
  }),
  prasa: scene(
    'mint',
    (k, t) =>
      item(k, t, 'newspaper', 173, 151, 262, -14) +
      k.at(
        325,
        203,
        panel(k, 0, 0, 164, 201, 'paper') +
          k.line('M-54-70H49M-56 37H56M-56 63H36', '#827884', 9) +
          item(k, t, 'camera', 0, -20, 130),
        { angle: 11 + 4 * k.swing(t) }
      )
  ),
  ignorować: scene('sky', (k, t) => {
    const settle = arrive(k, t);
    return (
      movingBox(
        k,
        175,
        319,
        0.93,
        1,
        k.at(
          0,
          18 * settle,
          k.oval(0, -153, 65, 58, 'teal') +
            place(
              k,
              -5,
              -211,
              0.97,
              portrait(k, t, 'cat', {
                mood: settle > 0.5 ? 'joy' : 'bored',
                look: [-1, 0],
                turn: -5,
              }),
              -8 * settle
            )
        )
      ) +
      both((s) => k.oval(175 + s * 54, 219, 19, 15, 'orange')) +
      k.shadow(370, 305, 69) +
      k.at(
        375,
        249 - 13 * k.beat(t, 0.05, 0.43),
        k.oval(0, 0, 55, 55, 'coral') +
          k.path('M-55-3Q0-40 54-3Q61 20 48 26Q0-7-49 26Q-55 18-55-3Z', 'gold') +
          k.line('M-37-23Q-32-37-17-40', 'paper', 8, 0.8) +
          star(k, 0, -6, 19, 'paper'),
        { angle: 14 * k.swing(t) }
      ) +
      k.sparkle(432, 187, 17 * settle) +
      k.sparkle(357, 151, 10 * settle)
    );
  }),
  opis: scene(
    'peach',
    (k, t) =>
      panel(k, 217, 169, 322, 235, 'paper', 17) +
      frame(k, 144, 157, 126, tinyHouse(k, 0, 1, 69), -6) +
      repeat(5, (i) =>
        k.line(k.d`M237 ${97 + i * 32}h${(i % 2 ? 87 : 117) * arrive(k, t)}`, '#8e8477', 8)
      ) +
      item(k, t, 'pen', 367, 227, 144, -43 + 8 * k.swing(t, 3))
  ),
  ogród: scene(
    'sky',
    (k, t) =>
      hills(k) +
      tree(k, 157, 263, 0.98, 3 * k.swing(t)) +
      [
        [113, 91],
        [148, 132],
        [192, 110],
        [101, 165],
        [197, 158],
      ]
        .map(([x, y]) => k.oval(x, y, 13, 14, 'red'))
        .join('') +
      cabin(k, 346, 204, 0.73) +
      [0, 1, 2]
        .map((i) => flower(k, t, 248 + i * 74, 312, 91 + 19 * i, i === 1 ? 'gold' : 'coral'))
        .join('')
  ),
  ponieść: scene('rose', (k, t) => {
    const lost = arrive(k, t);
    return (
      item(k, t, 'laptop', 137, 195, 211) +
      k.line('M134 125L113 165L147 173L126 211', 'red', 6) +
      item(k, t, 'wallet', 375, 214, 177, 7) +
      coin(k, 354 - 131 * lost, 112 - 24 * k.beat(t, 0.16, 0.57), 31) +
      k.arrow(327, 66, 201, 72, { tone: 'coral', width: 11, grow: lost })
    );
  }),
  królewski: scene(
    'lilac',
    (k, t) =>
      seat(k, 234, 307, 216, 'wine') +
      crown(k, 237, 95, 156, 6 * k.swing(t)) +
      both((s) => k.line(k.d`M${234 + 87 * s} 207v68`, 'gold', 19)) +
      sparkles(k, t, 237, 146, 116)
  ),
  odrobina: scene(
    'mint',
    (k, t) =>
      bowl(k, 222, 247, 261, 'coral', 'gold') +
      item(k, t, 'salt', 303, 90, 133, -56 + 17 * k.swing(t, 4)) +
      repeat(4, (i) => {
        const f = (t + i / 4) % 1;
        return k.oval(228 + i * 7, 115 + 91 * f, 5, 5, '#fffefa', k.hold(f, 0, 0.09, 0.87, 1));
      })
  ),
  zaś: scene(
    'lilac',
    (k, t) =>
      k.path('M233 0H480V360H233Z', '#fff1d2', 0.61) +
      friend(k, t, 'cat', 116, 309, 201, { mood: 'sleep', head: 12 }) +
      k.zzz(136, 113, t, { tone: 'plum' }) +
      runner(k, t, 'pup', 344, 308, 201, 'joy') +
      k.line('M232 43V313', '#fffefa', 5)
  ),
  pizza: scene(
    'mint',
    (k, t) =>
      k.shadow(231, 291, 174) +
      item(k, t, 'pizza', 237, 173, 319, -10 + 4 * k.swing(t)) +
      k.steam(261, 89, t, { size: 56 })
  ),
  ośrodek: scene(
    'sky',
    (k, t) =>
      hills(k) +
      fir(k, 221, 200, 0.69) +
      fir(k, 453, 200, 0.77) +
      cabin(k, 115, 192, 0.82) +
      cabin(k, 322, 200, 0.85, { roof: 'plum' }) +
      water(k, t, 222) +
      boat(k, 261, 286, 0.84, 5 * k.swing(t, 2))
  ),
  przeciwny: scene('peach', (k, t) => {
    const no = arrive(k, t);
    return (
      crowd(k, t, 147, 313, 259, ['cat', 'bear']) +
      friend(k, t, 'mouse', 382, 325, 174, {
        mood: 'angry',
        head: 6 * k.swing(t, 3),
        look: [-1, 0],
      }) +
      k.speech(133, 83, 194, 132, item(k, t, 'pizza', 0, 1, 105), { to: [101, 175] }) +
      k.speech(367, 86, 147, 119, k.cross(0, 0, 39, 'red', no), { to: [346, 177] })
    );
  }),
  post: scene('sky', (k, t) => {
    const like = arrive(k, t);
    return (
      k.shadow(226, 316, 146) +
      panel(k, 229, 178, 278, 289, 'paper', 19) +
      profile(k, t, 'cat', 147, 80, 30) +
      k.line('M197 67H326M197 86H284', '#648493', 8) +
      panel(k, 230, 174, 225, 129, '#bae4d5', 9) +
      donut(k, 230, 175, 122, -6) +
      heart(k, 144, 272, 18 + 7 * like) +
      speechDots(k, t, 302, 268, 0.93) +
      heart(k, 394, 129 - 61 * like, 34 * like)
    );
  }),
  absolutnie: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'pup', 138, 329, 264, {
        mood: 'angry',
        head: 9 * k.swing(t, 3),
        paws: [
          [-62, -67],
          [94, -143],
        ],
      }) +
      k.speech(334, 109, 206, 168, k.cross(0, 0, 62, 'red', arrive(k, t)), { to: [227, 182] }) +
      key(k, 350, 267, 125, -21)
  ),
  zmierzać: scene(
    'mint',
    (k, t) =>
      k.path('M43 344L269 229H451L229 344Z', 'cream') +
      item(k, t, 'shop', 355, 173, 206) +
      runner(k, t, 'cat', 97 + 109 * arrive(k, t), 327, 177) +
      k.arrow(74, 82, 226, 79, { tone: 'teal', width: 13, bend: 27, grow: arrive(k, t) })
  ),
  kryzys: scene(
    'lilac',
    (k, t) =>
      item(k, t, 'loss', 200, 154, 263) +
      item(k, t, 'emptyWallet', 349, 235, 167, 11) +
      bolt(k, 354, 86, 83, 29 + 6 * k.swing(t, 4), 'red')
  ),
  nienawiść: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bear', 131, 319, 239, {
        mood: 'fury',
        look: [1, 1],
        lean: -5,
        head: 5 * k.swing(t, 4),
        paws: [
          [-57, -64],
          [95, -124],
        ],
      }) +
      bowl(k, 346, 236, 190, 'teal', 'leaf') +
      repeat(3, (i) => sprig(k, 292 + 49 * i, 209, 22, i * 8 - 7)) +
      k.cross(333, 190, 75, 'red', arrive(k, t))
  ),
  strażnik: scene(
    'sky',
    (k, t) =>
      gate(k, 305, 307, 291) +
      uniform(k, t, 130, 320, 258, 1, 'bear', 'navy') +
      item(k, t, 'key', 219, 233, 101, -17)
  ),
  porwać: scene('sky', (k, t) => {
    const blow = arrive(k, t);
    return (
      k.rain(t, { count: 27 }) +
      friend(k, t, 'pup', 134, 327, 191, {
        mood: 'wow',
        look: [1, -1],
        lean: 11 * blow,
        paws: [
          [-61, -68],
          [118, -170],
        ],
      }) +
      umbrella(k, 231 + 130 * blow, 162 - 70 * blow, 163, 'red', 17 + 68 * blow) +
      k.motion(253, 83, 67, { tone: 'teal', opacity: blow })
    );
  }),
  'w lewo': scene(
    'mint',
    (k, t) =>
      k.path('M-6 69H308V366H165V197H-6Z', 'navy') +
      k.line('M240 312V136H90', 'cream', 7) +
      k.arrow(243, 134, 59, 135, { tone: 'gold', grow: arrive(k, t), width: 22 }) +
      k.at(240, 260 - 72 * arrive(k, t), item(k, t, 'topCar', 0, 0, 124), {
        angle: -90 - 44 * arrive(k, t),
      })
  ),
  stosować: scene('butter', (k, t) => {
    const dose = arrive(k, t);
    return (
      friend(k, t, 'pup', 173, 319, 308, {
        mood: 'sick',
        head: -4 * dose,
        look: [1, 0.46],
        paws: [
          [-57, -77],
          [81, -102 - 28 * dose],
        ],
        hold: k.at(
          81,
          -102 - 28 * dose,
          k.line('M15 5L-51-7', 'steel', 12) +
            k.oval(-65, -7, 26, 13, 'steel') +
            k.oval(-67, -10, 21, 8, 'wine'),
          { angle: 4 * dose }
        ),
      }) +
      k.shadow(363, 311, 71) +
      medicine(k, 364, 223, 174, 'teal', 'heart')
    );
  }),
  zranić: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bunny', 149, 327, 236, {
        mood: 'cry',
        accessory: 'bow',
        paws: [
          [-9, -83],
          [16, -84],
        ],
      }) +
      heart(k, 338, 169, 85) +
      k.at(324, 126, bolt(k, 0, 0, 128, 12, 'wine'), { scale: arrive(k, t) }) +
      drop(k, 380, 239 + 33 * arrive(k, t), 15, 'blue')
  ),
  wyjazd: scene(
    'sky',
    (k, t) =>
      item(k, t, 'suitcase', 155, 205, 201, -7) +
      item(k, t, 'plane', 277 + 81 * arrive(k, t), 123 - 46 * arrive(k, t), 159, -19) +
      k.arrow(239, 263, 418, 237, { tone: 'teal', width: 13, grow: arrive(k, t) })
  ),
  krajowy: scene('butter', (k, t) => crossing(k, t, false)),
  zagraniczny: scene('sky', (k, t) => crossing(k, t, true)),
  kradzież: scene('dusk', (k, t) => {
    const taken = arrive(k, t);
    return (
      k.shadow(191, 284, 124, 1 - taken) +
      item(k, t, 'bike', 164 + 179 * taken, 193, 241) +
      lock(k, 128, 253, 69, 1, 'navy') +
      k.line('M32 37V323', 'steel', 13) +
      k.line('M30 241q27 22 58-2', 'navy', 10) +
      k.exclaim(164, 88, 36 * taken, 'coral')
    );
  }),
  wirus: scene(
    'lilac',
    (k, t) =>
      item(k, t, 'laptop', 226, 191, 362) +
      germ(k, t, 225, 171, 67 + 7 * k.swing(t, 3), 'leaf') +
      k.exclaim(385, 82, 32, 'red')
  ),
  religijny: scene(
    'night',
    (k, t) =>
      fir(k, 337, 302, 1.08, true) +
      item(k, t, 'church', 168, 190, 237) +
      candle(k, 329, 309, 0.61, t, 1, 'gold') +
      star(k, 224, 43, 23, 'gold', 11 * k.swing(t))
  ),
  zainteresowanie: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'fox', 131, 316, 229, {
        mood: 'wonder',
        look: [1, 0],
        head: 8 * arrive(k, t),
        paws: [
          [-54, -70],
          [112, -111],
        ],
      }) +
      item(k, t, 'cucumber', 336, 174, 155, -29) +
      magnifier(k, 302, 174, 69, 88) +
      heart(k, 362, 62, 27 + 3 * k.swing(t))
  ),
  wydanie: scene(
    'peach',
    (k, t) =>
      hugeBook(k, 163, 203, 211) +
      k.at(312, 149, hugeBook(k, 0, 0, 175), { angle: 12 + 3 * k.swing(t) }) +
      k.oval(381, 77, 52, 52, 'teal') +
      k.write('2', 381, 77, 49, 'paper')
  ),
  magia: scene('night', (k, t) => {
    const rise = arrive(k, t);
    return (
      k.shadow(200, 309, 143) +
      k.at(
        193,
        204,
        panel(k, 0, 52, 173, 102, 'navy', 16) +
          panel(k, 0, 74, 175, 20, 'red', 4) +
          k.oval(0, 0, 126, 29, 'plum') +
          k.oval(0, 0, 94, 17, 'navy')
      ) +
      k.at(194, 205 - 62 * rise, place(k, 0, 0, 0.78, portrait(k, t, 'bunny', { mood: 'smile' })), {
        scale: rise,
      }) +
      wand(k, 345, 151, 154, -6 - 27 * rise) +
      sparkles(k, t, 208, 129, 109)
    );
  }),
  oficjalnie: scene(
    'sky',
    (k, t) =>
      noteCard(k, 185, 173, 228, 'paper', -6) +
      item(k, t, 'stamp', 329, 183 - 99 * arrive(k, t), 184, 11) +
      k.at(261, 221, medallion(k), { scale: arrive(k, t) })
  ),
  dostrzec: scene('lilac', (k, t) => {
    const part = arrive(k, t);
    return (
      item(k, t, 'tram', 255, 180, 302) +
      both((s) => cloud(k, 232 + s * (60 + 177 * part), 222, 1.64, 'paper')) +
      k.oval(298, 131, 45, 38, 'paper') +
      k.write('7', 298, 130, 44, 'navy') +
      magnifier(k, 301 + 23 * (1 - part), 131, 58, 8)
    );
  }),
  zarząd: scene('mint', (k, t) => {
    const speak = arrive(k, t);
    return (
      ['mouse', 'bear', 'cat']
        .map((kind, i) =>
          friend(k, t, kind, 101 + 139 * i, 264, i === 1 ? 203 : 187, {
            phase: i * 0.2,
            look: [1 - i, -0.4],
            mood: i === 1 ? 'talk' : 'think',
            coat: i === 1 ? 'navy' : 'teal',
            accessory: i === 1 ? 'glasses' : '',
            head: (i - 1) * 5 * speak,
          })
        )
        .join('') +
      panel(k, 240, 288, 439, 83, 'wood', 20) +
      k.path('M51 224H426L466 283Q478 308 447 308H34Q9 308 17 287Z', '#d58e56') +
      k.line('M37 301H440', '#ffbd82', 7) +
      k.oval(245, 264, 75, 22, 'paper') +
      repeat(3, (i) => item(k, t, 'cookie', 207 + i * 38, 259 - (i % 2) * 8, 54, 23 * i)) +
      cup(k, 112, 252, 67, 'paper') +
      cup(k, 370, 252, 67, 'paper') +
      k.speech(308, 55, 120, 59, speechDots(k, t, 0, 0), { to: [268, 101] })
    );
  }),
  wymiana: scene('sky', (k, t) => {
    const replace = arrive(k, t);
    return (
      item(k, t, 'bulb', 124, 163, 159, -19) +
      light(k, 355, 182, 132, replace) +
      k.arrow(154, 75, 315, 74, { tone: 'teal', bend: 47, grow: replace, width: 11 }) +
      k.cross(116, 268, 31, 'red') +
      k.check(361, 284, 29, 'leaf', replace)
    );
  }),
  paliwo: scene(
    'peach',
    (k, t) =>
      item(k, t, 'gas', 162, 170, 231) +
      car(k, 333, 281, 0.77, 'blue') +
      drop(k, 352, 112 + 17 * k.swing(t, 2), 31, 'gold')
  ),
};

function medallion(k) {
  return (
    k.oval(0, 0, 45, 45, 'red', 0.75) +
    k.line(k.disc(0, 0, 34), 'paper', 5) +
    star(k, 0, 0, 17, 'paper')
  );
}
