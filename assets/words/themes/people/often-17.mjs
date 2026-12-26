import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  book,
  bolt,
  cup,
  drop,
  flower,
  gift,
  heart,
  magnifier,
  medal,
  shield,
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
  light,
  lock,
  noteCard,
  speaker,
  speechDots,
  stool,
  theatre,
  tinyHouse,
  trophy,
} from './objects.mjs';
import { coin, pair } from './behaviour.mjs';
import { mic } from './talk.mjs';
import { scissors } from './feelings.mjs';
import { thermometer } from './medical.mjs';
import { flag } from './goals.mjs';
import {
  arrive,
  chinese,
  country,
  european,
  flare,
  hall,
  item,
  month,
  page,
  uniform,
} from './atlas.mjs';
import { cabin, fir, tree, water } from '../world/scenery.mjs';
import { candle } from '../world/rescue.mjs';
import { runner } from '../world/incidents.mjs';
import { armchair } from '../everyday/furniture.mjs';

export function cage(k, x, y, w, inside, open = 0) {
  return place(
    k,
    x,
    y,
    w / 200,
    k.line(k.disc(0, -117, 18), 'wood', 9) +
      k.path('M-97 81V-30C-97-131 97-131 97-30V81Z', '#ffeec4', 0.66) +
      k.line('M-97 81V-30C-97-131 97-131 97-30V81', 'gold', 10) +
      k.line('M-88 42H82', '#905736', 8) +
      inside +
      repeat(5, (i) =>
        k.at(-79 + 39 * i, 0, k.line('M0-60V73', 'orange', 6), { opacity: i === 2 ? 1 - open : 1 })
      ) +
      panel(k, 0, 81, 221, 30, 'wood') +
      k.line('M-98-60H98M-96 67H96', 'gold', 10)
  );
}

function torches(k, t, x, y) {
  return k.at(
    x,
    y,
    k.line('M0-84V48M-32-53H32', 'gold', 14) +
      k.oval(0, 0, 97, 106, 'glow', 0.67 + 0.12 * k.swing(t, 2))
  );
}

function fish(k, x, y, angle = 0) {
  return place(
    k,
    x,
    y,
    1,
    k.path('M-57 0L-91-28L-91 28L-57 8Q0 68 70 0Q0-60-57 0Z', 'orange') +
      k.oval(30, -6, 9, 10, 'paper') +
      k.oval(33, -7, 5, 6, 'navy') +
      k.line('M-14-14L-26 7M-2-9L-13 8', 'cream', 6),
    angle
  );
}
function windmill(k, t, x, y) {
  return k.at(
    x,
    y,
    k.line('M0 0V94', 'navy', 25) +
      panel(k, 0, 95, 115, 23, 'teal') +
      k.oval(0, 0, 93, 93, 'paper') +
      k.oval(0, 0, 83, 83, 'sky') +
      k.at(
        0,
        0,
        repeat(3, (i) =>
          k.at(0, 0, k.path('M0 0Q-48-76 6-76Q50-66 16-21Z', 'teal'), { angle: 120 * i })
        ),
        { angle: t * 1080 }
      ) +
      k.oval(0, 0, 18, 18, 'gold')
  );
}

function wall(k, t) {
  return (
    repeat(5, (i) =>
      repeat(7, (j) => panel(k, 85 * j + (i % 2 ? -8 : 34), 166 + i * 46, 81, 42, '#ba6143', 5))
    ) +
    k.line('M0 137H480', '#d58e60', 12) +
    k.at(347, 114 - 42 * k.beat(t, 0.07, 0.47), item(k, t, 'apple', 0, 0, 72), {
      angle: 27 * k.swing(t),
    })
  );
}
export function tape(k, x, y, w, h, story) {
  return (
    panel(k, x, y, w, h, 'navy', 16) +
    panel(k, x, y, w - 18, h - 70, 'cream', 4) +
    both((s) =>
      repeat(9, (i) =>
        panel(k, x + ((i - 4) * (w - 45)) / 8, y + s * (h / 2 - 17), 19, 14, 'paper', 3)
      )
    ) +
    k.at(x, y, story)
  );
}
export function seat(k, x, y, w, tone = 'teal') {
  return place(
    k,
    x,
    y,
    w / 180,
    panel(k, 0, -103, 157, 191, tone, 39) +
      panel(k, 0, -32, 177, 70, tone, 25) +
      both((s) => panel(k, 72 * s, -62, 43, 109, tone, 19)) +
      k.line('M-49-33H47', '#fffefa', 7, 0.49)
  );
}

export const pictures = {
  poniedziałek: scene('mint', (k, t) => {
    const monday = arrive(k, t);
    return (
      panel(k, 241, 168, 403, 226, 'paper', 20) +
      panel(k, 241, 74, 398, 51, 'teal', 15) +
      repeat(7, (i) =>
        k.at(
          79 + i * 54,
          157,
          k.oval(0, -89, 8, 12, 'navy') +
            panel(k, 0, 0, 45, 77, i === 0 ? 'coral' : i < 5 ? 'steel' : '#ffb881') +
            k.write(String(i + 1), 0, 0, 30, i === 0 ? 'paper' : 'navy')
        )
      ) +
      k.arrow(78, 281, 78, 211, { tone: 'coral', width: 10, grow: monday }) +
      cup(k, 316, 273, 120, 'blue') +
      k.steam(318, 227, t, { size: 35 })
    );
  }),
  rower: scene(
    'sky',
    (k, t) =>
      k.shadow(243, 287, 194) +
      item(k, t, 'bike', 229 + 22 * k.swing(t), 157, 365, 0, 'coral') +
      k.motion(79, 142, 54, { tone: 'teal', opacity: arrive(k, t) })
  ),
  wybuch: scene(
    'night',
    (k, t) =>
      flare(k, t, 239, 178, 134) +
      repeat(6, (i) => {
        const f = (t + i / 6) % 1;
        return k.puff(
          239 + 176 * Math.sin(i * 1.04) * f,
          178 - 145 * Math.cos(i * 1.04) * f,
          42,
          f,
          { tone: '#ffc692', opacity: 0.9 * k.ramp(f, 0, 0.09) }
        );
      }) +
      k.burst(239, 178, 123, k.span(t, 0.22, 0.64), { count: 12, tone: 'gold' }),
    0.38
  ),
  uroczy: scene(
    'rose',
    (k, t) =>
      cabin(k, 227, 296, 1.34, { roof: 'coral', glass: 'gold' }) +
      both((s) => flower(k, t, 230 + 155 * s, 314, 99, 'paper', s * 12)) +
      heart(k, 356, 64, 36 + 5 * k.swing(t, 2))
  ),
  głęboko: scene('sky', (k, t) => {
    const down = arrive(k, t);
    return (
      water(k, t, 83, 'blue') +
      k.line('M-8 78Q100 43 245 76Q373 91 495 67', '#d9fff6', 9) +
      fish(k, 209, 114 + 147 * down, 7 * k.swing(t, 4)) +
      k.arrow(365, 116, 365, 287, { tone: 'paper', grow: down, width: 14 }) +
      repeat(4, (i) => {
        const f = (t + i / 4) % 1;
        return k.oval(
          272 + 14 * k.swing(t, 1, i / 4),
          99 + (25 + 145 * down) * (1 - f),
          8 + i,
          8 + i,
          'paper',
          0.54 * k.hold(f, 0, 0.12, 0.84, 1)
        );
      }) +
      sprig(k, 88, 339, 52, -7)
    );
  }),
  muzeum: scene(
    'butter',
    (k, t) =>
      hall(k, 210, 283, 278, star(k, 0, 0, 25), '#a34f36') +
      k.at(356, 206, frameStatue(k, t), { angle: 3 * k.swing(t) })
  ),
  biblioteka: scene('mint', (k, t) => {
    const colors = ['coral', 'teal', 'blue', 'gold', 'plum', 'leaf'];
    return (
      panel(k, 214, 155, 323, 253, 'wood', 9) +
      panel(k, 214, 153, 295, 225, '#804433', 4) +
      repeat(2, (row) =>
        repeat(10, (i) =>
          k.at(
            85 + 28 * i,
            142 + 114 * row,
            panel(k, 0, -43, 24, 90, colors[(i + 2 * row) % 6], 3) +
              k.line('M-7-70H7M-7-13H7', '#fff6bd', 5),
            { angle: i === 6 && !row ? 5 * k.swing(t) : 0 }
          )
        )
      ) +
      panel(k, 212, 149, 322, 13, '#deb073', 4) +
      book(
        k,
        312,
        267,
        223,
        k.line('M-26-15h54M-26 2h45M-26 19h53', '#bda089', 5),
        star(k, 0, 0, 22, 'teal'),
        'coral'
      ) +
      k.sparkle(382, 211, 15 * arrive(k, t))
    );
  }),
  otwarcie: scene(
    'peach',
    (k, t) => {
      const cut = k.hold(t, 0.23, 0.43, 0.74, 0.98);
      return (
        item(k, t, 'shop', 242, 157, 329) +
        both((s) =>
          k.at(
            240 + 204 * s,
            229,
            k.line(
              k.d`M0 0Q${-s * 112} ${24 + 29 * cut} ${-s * (205 - 50 * cut)} ${82 * cut}`,
              'red',
              19
            )
          )
        ) +
        scissors(k, 236, 237, 0.4 * (1 - cut), -21, 0.92) +
        k.burst(229, 212, 54, k.span(t, 0.28, 0.55), { tone: 'gold' })
      );
    },
    0.41
  ),
  kwiecień: month(
    'mint',
    '4',
    (k, t) =>
      flower(k, t, 347, 306, 211, 'pink', 9) +
      flower(k, t, 403, 303, 153, 'gold', -8) +
      k.sun(342, 61, 31, t),
    'leaf'
  ),
  wytrzymać: scene('lilac', (k, t) => {
    const raise = arrive(k, t),
      shake = raise * k.swing(t, 7),
      y = 253 - 30 * raise + 4 * shake;
    return (
      k.shadow(240, 319, 182, 0.34) +
      both((s) =>
        k.at(
          240 + 154 * s,
          y,
          k.line('M-54 1H58', 'steel', 18) +
            panel(k, 0, 2, 43, 122, 'navy', 15) +
            panel(k, 34, 2, 22, 93, 'plum', 10) +
            k.line('M-10-47V30M34-31V19', '#a8b8d5', 6, 0.65),
          { sx: s }
        )
      ) +
      friend(k, t, 'bear', 240, 318, 252, {
        mood: 'pain',
        head: 3 * shake,
        paws: [
          [-102, (y - 318) / 0.84],
          [102, (y - 318) / 0.84],
        ],
        hold: k.at(
          0,
          (y - 318) / 0.84,
          k.line('M-162 0Q0 12 162 0', 'navy', 23) + k.line('M-162-4Q0 8 162-4', 'steel', 9)
        ),
      }) +
      drop(k, 173, 134 + 35 * raise, 11) +
      drop(k, 310, 134 + 22 * raise, 8) +
      both((s) =>
        k.at(240 + 160 * s, y - 82, k.line('M-17 2l-8-15M3-6V-26M21 0l11-12', 'coral', 7), {
          opacity: raise,
        })
      )
    );
  }),
  wizja: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'pup', 127, 322, 219, {
        look: [1, -1],
        mood: 'smile',
        head: -4,
        paws: [
          [-21, -85],
          [19, -83],
        ],
      }) +
      k.thought(
        319,
        125,
        259,
        205,
        cake(k, 0, 34, 152, 0) + cake(k, 0, -13, 99, 0.84 + 0.13 * k.swing(t, 4)),
        { to: [200, 174] }
      ) +
      sparkles(k, t, 329, 128, 95)
  ),
  głodny: scene('butter', (k, t) => {
    const rumble = 3 * k.swing(t, 8);
    return (
      friend(k, t, 'pup', 139, 326, 258, {
        mood: 'sad',
        look: [1, 1],
        paws: [
          [-24, -72],
          [26, -72],
        ],
        head: rumble,
      }) +
      waves(k, t, 202, 261, 0.72, 0, 'coral') +
      k.table(351, 316, 199, 97) +
      k.oval(353, 213, 94, 23, 'paper') +
      k.oval(353, 213, 68, 14, 'cream') +
      k.thought(335, 93, 176, 112, donut(k, 0, 0, 88), { to: [201, 148] })
    );
  }),
  europejski: country('sky', european, (k, t) => item(k, t, 'globe', 355, 250, 151)),
  religia: scene(
    'lilac',
    (k, t) =>
      torches(k, t, 234, 140) +
      book(
        k,
        238,
        238,
        238,
        k.line('M-31-13h55M-31 6h60M-31 25h34', 'wood', 5),
        star(k, 0, 0, 25, 'gold'),
        'plum'
      ) +
      k.moon(116, 109, 38) +
      k.at(
        358,
        98,
        repeat(6, (i) => k.at(0, 0, k.line('M0 0V-38', 'plum', 5), { angle: i * 60 })) +
          k.line(k.disc(0, 0, 37), 'plum', 5),
        { angle: 15 * k.swing(t) }
      )
  ),
  chiński: country(
    'peach',
    chinese,
    (k, t) =>
      bowl(k, 340, 270, 173, 'teal', 'gold') +
      k.at(393, 218, k.line('M-38 31L10-69M-28 33L33-61', 'wood', 8), { angle: k.swing(t, 2) * 5 })
  ),
  zdolność: scene('mint', (k, t) => {
    const breath = k.swing(t, 2);
    return (
      panel(k, 240, 316, 492, 110, 'wood', 9) +
      k.line('M0 266H480', '#ffcb92', 9) +
      noteCard(k, 185, 253, 179, 'paper', -55) +
      noteCard(k, 310, 255, 162, 'cream', 58) +
      k.shadow(245, 266, 155, 0.45) +
      k.oval(278, 203, 104, 57 + 4 * breath, 'orange') +
      k.line('M286 152l-5 18M316 154l-6 22M343 166l-8 17', '#b8572f', 9, 0.64) +
      k.line(
        k.d`M359 219C396 177 439 ${227 + 12 * breath} 388 ${246 + 6 * breath}Q366 258 302 253`,
        '#bb5c2e',
        31
      ) +
      k.line(
        k.d`M359 215C396 173 439 ${223 + 12 * breath} 388 ${242 + 6 * breath}Q366 254 302 249`,
        'orange',
        26
      ) +
      k.oval(298, 249, 21, 14, 'cream') +
      both((s) => k.oval(161 + 50 * s, 256, 33, 17, 'orange')) +
      place(
        k,
        165,
        184 + breath * 3,
        0.97,
        portrait(k, t, 'cat', { mood: 'sleep' }),
        -9 + 2 * breath
      ) +
      k.zzz(268, 129, t, { tone: 'plum' }) +
      k.sparkle(99, 80, 11 * arrive(k, t))
    );
  }),
  straż: scene(
    'sky',
    (k, t) =>
      uniform(k, t, 164, 322, 282, 1, 'pup', 'navy') +
      shield(k, 325, 196, 171, 'blue', star(k, 0, 0, 39)) +
      sparkles(k, t, 317, 167, 84)
  ),
  zamiana: scene('butter', (k, t) => {
    const trade = arrive(k, t);
    return (
      page(k, 123 + 229 * trade, 178, 139, '3', 'teal') +
      page(k, 352 - 229 * trade, 180, 139, '6', 'coral') +
      k.arrow(134, 64, 342, 59, { width: 11, bend: 37, tone: 'teal' }) +
      k.arrow(340, 300, 121, 298, { width: 11, bend: 42, tone: 'red' })
    );
  }),
  talent: scene('lilac', (k, t) => {
    const paint = arrive(k, t),
      tip = 192 - 54 * paint;
    return (
      k.shadow(333, 311, 113) +
      k.line('M267 310L323 53H353L407 310M334 209V292', 'wood', 16) +
      panel(k, 336, 147, 185, 185, 'wood', 9) +
      panel(k, 336, 144, 167, 166, 'paper', 6) +
      k.oval(337, 144, 75, 73, 'sky', 0.51) +
      k.path('M286 197Q329 137 388 197Q339 241 286 197Z', 'plum') +
      place(k, 336, 141, 0.59, portrait(k, 0, 'cat', { accessory: 'bow' }), -6) +
      panel(k, 336, 238, 216, 16, 'wood', 7) +
      friend(k, t, 'pup', 127, 317, 251, {
        mood: 'proud',
        head: 3 * k.swing(t),
        coat: 'teal',
        hat: k.at(-13, -69, k.oval(0, 0, 68, 23, 'navy') + k.oval(0, -23, 10, 9, 'navy'), {
          angle: -10,
        }),
        paws: [
          [-53, -85],
          [94, -105 - 29 * paint],
        ],
        hold: k.at(
          94,
          -105 - 29 * paint,
          k.line('M-22 26L64-44', 'wood', 10) +
            k.line('M45-29L67-47', 'gold', 13) +
            k.path('M59-53Q74-74 92-65Q94-48 73-40Z', 'navy') +
            k.path('M75-62L93-68Q96-53 83-47Z', 'coral'),
          { angle: -10 * paint }
        ),
      }) +
      k.oval(271, tip, 8, 7, 'coral', paint) +
      k.sparkle(438, 66, 21 * paint, 'gold') +
      k.sparkle(249, 45, 11 * paint)
    );
  }),
  reprezentować: scene(
    'mint',
    (k, t) =>
      pair(k, t, 'cat', 'bear', { x: 78, height: 161 }, { x: 390, height: 164 }) +
      friend(k, t, 'mouse', 230, 333, 224, {
        mood: 'talk',
        coat: 'navy',
        paws: [
          [-79, -106],
          [97, -134],
        ],
        accessory: 'glasses',
      }) +
      mic(k, 298, 222, 53, 18) +
      k.speech(329, 64, 148, 88, speechDots(k, t, 0, 0), { to: [301, 154] })
  ),
  sięgnąć: scene('mint', (k, t) => {
    const stretch = arrive(k, t);
    return (
      panel(k, 357, 134, 212, 29, 'wood') +
      item(k, t, 'jar', 332, 80, 95) +
      stool(k, 154, 323, 123) +
      friend(k, t, 'cat', 155, 229, 182, {
        lean: 13 * stretch,
        look: [1, -1],
        paws: [
          [-110, -84],
          [123 + 65 * stretch, -90 - 195 * stretch],
        ],
      })
    );
  }),
  symbol: scene('butter', (k, t) => {
    const shown = arrive(k, t);
    return (
      k.shadow(238, 313, 173) +
      panel(k, 242, 219, 314, 182, '#d08437', 17) +
      k.path('M89 140L220 46Q241 31 261 46L393 140Z', 'orange') +
      panel(k, 240, 181 - 34 * shown, 263, 166, 'paper', 16) +
      heart(k, 240, 176 - 41 * shown, 57 + 7 * shown, 'red', 4 * k.swing(t, 2)) +
      k.path('M87 136L249 237L396 136V293Q396 309 375 309H107Q87 309 87 289Z', 'gold') +
      k.path('M94 300L216 213Q240 195 261 213L391 300Q390 309 375 309H104Z', 'orange') +
      k.line('M101 291L213 213Q239 194 263 213L380 291', '#ffdf83', 8) +
      k.sparkle(73, 98, 22 * shown) +
      k.sparkle(389, 73, 15 * shown)
    );
  }),
  humor: scene('peach', (k, t) => {
    const happy = arrive(k, t);
    return (
      friend(k, t, 'cat', 227, 333, 268, {
        mood: happy > 0.6 ? 'joy' : 'bored',
        lean: 9 * happy - 4,
      }) +
      cup(k, 94, 260, 116, 'teal') +
      k.steam(92, 214, t) +
      noteCard(k, 384, 215, 119, 'paper', 13, coin(k, 10, 42, 19)) +
      k.at(226, 51, k.line('M-34 2Q0 41 34 2', 'coral', 9), { sy: 2 * happy - 1 })
    );
  }),
  poniżej: scene('sky', (k, t) => {
    const low = arrive(k, t);
    return (
      panel(k, 188, 171, 67, 259, 'paper', 33) +
      k.line('M188 68V274', 'steel', 22) +
      k.oval(188, 276, 51, 51, 'paper') +
      k.oval(188, 276, 40, 40, 'blue') +
      k.line(k.d`M188 265V${106 + 107 * low}`, 'blue', 17) +
      repeat(9, (i) =>
        k.line(k.d`M221 ${73 + i * 20}h${i === 4 ? 95 : 23}`, i === 4 ? 'navy' : 'steel', 5)
      ) +
      k.write('0°', 286, 121, 35, 'navy') +
      k.arrow(348, 111, 348, 238, { grow: low, tone: 'blue', width: 15 })
    );
  }),
  przejąć: scene('lilac', (k, t) => {
    const settle = arrive(k, t),
      sway = k.swing(t, 2);
    return (
      armchair(
        k,
        323,
        314,
        0.95,
        'teal',
        k.at(
          0,
          -6 + 7 * settle,
          k.oval(0, -124, 63, 51, 'orange') +
            k.oval(0, -114, 39, 39, 'cream') +
            both(
              (s) => k.oval(50 * s, -81, 23, 20, 'orange') + k.oval(51 * s, -78, 14, 12, 'pink')
            ) +
            place(
              k,
              1,
              -182 + 2 * sway,
              0.77,
              portrait(k, t, 'cat', { mood: settle > 0.48 ? 'proud' : 'smile', look: [-1, 0] }),
              -5 + 2 * sway
            )
        )
      ) +
      friend(k, t, 'fox', 106, 317, 227, {
        mood: settle > 0.44 ? 'wow' : 'worry',
        look: [1, 0],
        head: -4 - 6 * settle,
        paws: [
          [-63, -83],
          [85, -99 - 33 * settle],
        ],
      }) +
      k.exclaim(122, 62, 32 * settle, 'coral') +
      k.heart(407, 58, 18 * settle)
    );
  }),
  zapisać: scene(
    'mint',
    (k, t) => {
      const amount = k.hold(t, 0.06, 0.58, 0.72, 0.98);
      const point = (u) => [108 + 174 * u, 234 - 24 * u + 8 * k.swing(u, 5)];
      const [x, y] = point(amount),
        angle = 36 + 4 * k.swing(t, 5),
        radians = (angle * Math.PI) / 180;
      return (
        k.shadow(208, 307, 164) +
        k.at(
          213,
          183,
          panel(k, 6, 9, 263, 232, 'wood', 15) +
            panel(k, 0, 0, 263, 232, 'paper', 15) +
            repeat(5, (i) => k.line(k.d`M-111 ${44 * i - 76}H107`, '#c7dee6', 4)) +
            k.line('M-98-87H37M-98-43H87', 'navy', 9, 0.5),
          { angle: -8 }
        ) +
        k.line(
          repeat(65, (i) => {
            const [cx, cy] = point((i * amount) / 64);
            return k.d`${i ? 'L' : 'M'}${cx} ${cy}`;
          }),
          'blue',
          6
        ) +
        k.at(x, y, item(k, t, 'pencil', 0, -109, 213), { angle }) +
        k.hand(x + Math.sin(radians) * 96, y - Math.cos(radians) * 96, 77, {
          whose: 'rudek',
          pose: 'grab',
          angle: -58,
        })
      );
    },
    0.39,
    5000
  ),
  aktor: scene(
    'dusk',
    (k, t) =>
      theatre(k, t) +
      friend(k, t, 'fox', 202, 318, 252, {
        mood: 'proud',
        lean: 9 * k.beat(t, 0.2, 0.52),
        coat: 'navy',
        paws: [
          [-93, -129],
          [114, -121],
        ],
      }) +
      k.at(
        357,
        155,
        k.line('M-13 25L-51 108', 'wood', 8) +
          k.path('M-64-52Q0-8 64-52Q56 54 0 64Q-56 54-64-52Z', 'paper') +
          both((s) => k.oval(26 * s, -4, 12, 8, 'navy')) +
          k.line('M-24 20Q0 44 24 20', 'red', 6),
        { angle: 11 + 6 * k.swing(t, 2) }
      )
  ),
  grudzień: month(
    'sky',
    '12',
    (k, t) =>
      fir(k, 364, 308, 0.8, true) +
      star(k, 362, 113, 26, 'gold', 12 * k.swing(t)) +
      gift(k, 389, 288, 91, 'red'),
    'red'
  ),
  zastrzelić: scene('lilac', (k, t) => {
    const shot = arrive(k, t);
    return tape(
      k,
      240,
      175,
      417,
      284,
      k.path('M-198 55L-139-31L-99 11L-44-44L41 49L127-20L199 44V103H-198Z', '#deb47d') +
        k.at(
          -112,
          -3,
          k.path('M-41-34H62V-6H2L-15 42H-47L-33-10Z', 'navy') + k.line('M-28 1L-35 28', 'wood', 17)
        ) +
        k.at(
          90,
          28,
          friend(k, t, 'fox', 0, 50, 108, {
            shadow: 0,
            mood: 'sleep',
            lean: 57 * shot,
            coat: 'navy',
          }),
          { angle: 4 }
        ) +
        k.at(-24, -20, flare(k, t, 0, 0, 39), { scale: shot })
    );
  }),
  mucha: scene('sky', (k, t) => {
    const land = k.hold(t, 0.15, 0.46, 0.7, 0.96);
    return (
      item(k, t, 'newspaper', 227, 204, 290, -9) +
      item(k, t, 'fly', 317 - 64 * land, 63 + 97 * land, 152, -14 + 6 * k.swing(t, 6)) +
      waves(k, t, 345, 127, 0.78, -7, 'teal')
    );
  }),
  ustawić: scene('butter', (k, t) => {
    const hour = arrive(k, t);
    return (
      k.shadow(212, 302, 139) +
      k.clock(196, 169, 123, { time: 2 + 2 * hour, tone: 'blue' }) +
      k.hand(293, 116 + 27 * hour, 121, { whose: 'rudek', angle: -68 }) +
      k.arrow(170, 69, 270, 94, { tone: 'coral', width: 9, bend: 45, grow: hour })
    );
  }),
  wytłumaczyć: scene(
    'sky',
    (k, t) =>
      pair(
        k,
        t,
        'bear',
        'mouse',
        {
          accessory: 'glasses',
          mood: 'talk',
          paws: [
            [-64, -71],
            [116, -117],
          ],
        },
        { mood: 'wonder', head: 7 * k.swing(t, 2) }
      ) +
      k.speech(230, 81, 209, 127, item(k, t, 'laptop', 0, 3, 111), { to: [168, 161] }) +
      light(k, 237, 221, 65, arrive(k, t))
  ),
  fragment: scene('mint', (k, t) => {
    const line = arrive(k, t);
    return (
      book(
        k,
        232,
        189,
        357,
        repeat(5, (i) => k.line(k.d`M-32 ${i * 16 - 27}h60`, '#9b7952', 5)),
        k.line(k.d`M-33 5h${65 * line}`, 'gold', 16) +
          repeat(5, (i) => k.line(k.d`M-32 ${i * 16 - 27}h60`, '#9b7952', 5)),
        'blue'
      ) + k.arrow(345, 49, 330, 162, { tone: 'coral', width: 12, grow: line })
    );
  }),
  analiza: scene(
    'peach',
    (k, t) =>
      item(k, t, 'chart', 207, 159, 285) +
      magnifier(k, 245 + 44 * k.swing(t), 179, 83, -7) +
      k.sparkle(272, 112, 17 * k.beat(t, 0.22, 0.49))
  ),
  ucieczka: scene(
    'sky',
    (k, t) => {
      const run = k.span(t, 0.06, 0.92);
      return (
        cage(k, 153, 172, 226, '', 1) +
        k.at(0, 0, runner(k, t, 'mouse', 154 + 279 * run, 311, 137, 'wow'), {
          opacity: k.hold(t, 0.03, 0.13, 0.83, 0.96),
        }) +
        k.motion(105 + 249 * run, 257, 55, {
          tone: 'blue',
          opacity: k.hold(t, 0.16, 0.45, 0.78, 0.93),
        })
      );
    },
    0.62
  ),
  ekspert: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'bear', 165, 324, 262, {
        accessory: 'glasses',
        coat: 'navy',
        mood: 'think',
        paws: [
          [-63, -72],
          [103, -102],
        ],
        hold: medal(k, 0, -76, 34),
      }) +
      item(k, t, 'gear', 335, 169, 198) +
      magnifier(k, 314, 162, 63, 79) +
      k.check(373, 69, 34, 'leaf', arrive(k, t))
  ),
  lekki: scene('sky', (k, t) => {
    const lift = arrive(k, t);
    return (
      friend(k, t, 'mouse', 144, 320, 198, {
        mood: 'joy',
        paws: [
          [-74, -74],
          [123, -111 - 118 * lift],
        ],
      }) +
      item(k, t, 'suitcase', 296, 235 - 105 * lift, 161, 13 * lift) +
      k.arrow(403, 245, 401, 104, { width: 11, tone: 'teal', grow: lift })
    );
  }),
  paść: scene('mint', (k, t) => {
    const fall = arrive(k, t);
    return (
      item(k, t, 'sofa', 243, 222, 347) +
      k.at(
        0,
        -53 * fall,
        friend(k, t, 'cat', 146, 291, 204, {
          mood: fall > 0.56 ? 'sleep' : 'bored',
          lean: 79 * fall,
          shadow: 1 - fall,
        })
      ) +
      k.zzz(310, 131, t, { size: 31, tone: 'blue' })
    );
  }),
  istnienie: scene('butter', (k, t) => {
    const found = arrive(k, t);
    return (
      panel(k, 314, 178, 252, 268, 'wood', 17) +
      panel(k, 314, 178, 221, 238, '#753e34', 9) +
      k.oval(310, 185, 110, 110, 'glow', found) +
      item(k, t, 'vacuum', 317, 212, 191) +
      k.at(
        202,
        60,
        panel(k, 108, 118, 216, 242, 'wood', 10) +
          panel(k, 106, 119, 189, 210, '#d68a5c', 8) +
          k.oval(182, 121, 13, 13, 'gold'),
        { sx: 1 - 0.89 * found }
      ) +
      friend(k, t, 'cat', 111, 316, 218, {
        mood: found > 0.5 ? 'wow' : 'think',
        look: [1, 0.34],
        head: 5 - 8 * found,
        paws: [
          [-62, -68],
          [84, -94 - 28 * found],
        ],
      }) +
      k.exclaim(99, 65, 33 * found, 'coral') +
      k.sparkle(377, 112, 23 * found) +
      k.sparkle(270, 170, 11 * found)
    );
  }),
  klatka: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 302, 152) +
      cage(
        k,
        239,
        178,
        256,
        k.bird(-1, 39, 112, {
          tone: 'teal',
          wing: 0.45 + 0.38 * k.swing(t, 3),
          blink: k.beat(t, 0.6, 0.68),
        })
      )
  ),
  pojazd: scene('sky', (k, t) => {
    const go = k.swing(t);
    return (
      item(k, t, 'tram', 165 + 21 * go, 105, 213) +
      item(k, t, 'bike', 360 - 19 * go, 254, 168) +
      item(k, t, 'car', 147 + 15 * go, 262, 183) +
      k.line('M13 323H466', 'paper', 8)
    );
  }),
  gracz: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'bear', 191, 348, 288, {
        hat: k.oval(17, -75, 29, 20, 'steel'),
        accessory: 'glasses',
        look: [1, 1],
        paws: [
          [-83, -64],
          [71, -71],
        ],
      }) +
      k.table(239, 368, 469, 119) +
      k.at(
        304,
        204,
        repeat(3, (i) =>
          k.at(
            (i - 1) * 25,
            0,
            panel(k, 1, 3, 56, 86, 'navy', 5) +
              panel(k, 0, 0, 56, 86, 'paper', 5) +
              heart(k, 0, -12, 14),
            { angle: 16 * (i - 1) }
          )
        ),
        { angle: 6 * k.swing(t, 2) }
      ) +
      item(k, t, 'dice', 146, 241, 79, -8)
  ),
  start: scene(
    'mint',
    (k, t) => {
      const run = k.span(t, 0.27, 0.9);
      return (
        k.path('M-3 243H485V360H-3Z', 'coral') +
        k.line('M-3 264H484M-3 326H484M182 242L208 360', 'paper', 8) +
        flag(k, t, 197, 245, 191, 'gold') +
        k.at(0, 0, runner(k, t, 'pup', 115 + 299 * run, 311, 211, 'smile'), {
          opacity: k.hold(t, 0, 0.12, 0.83, 0.98),
        }) +
        k.arrow(285, 172, 433, 172, { width: 11, grow: arrive(k, t), tone: 'leaf' })
      );
    },
    0.36
  ),
  fizyczny: scene('butter', (k, t) => {
    const raise = arrive(k, t);
    return (
      friend(k, t, 'pup', 242, 332, 255, {
        mood: 'pain',
        paws: [
          [-143, -70 - 18 * raise],
          [143, -70 - 18 * raise],
        ],
      }) +
      panel(k, 242, 292 - 27 * raise, 223, 86, 'wood', 9) +
      k.line(k.d`M149 ${260 - 27 * raise}l179 60M327 ${260 - 27 * raise}l-178 60`, '#e1a56f', 12) +
      drop(k, 143, 161 + 41 * raise, 13 * raise)
    );
  }),
  przerażać: scene('night', (k, t) => {
    const shock = arrive(k, t);
    return (
      friend(k, t, 'fox', 126, 332, 228, {
        mood: 'scared',
        head: -9 * shock,
        look: [1, 0],
        lift: 26 * shock,
        paws: [
          [-73, -160],
          [80, -171],
        ],
      }) +
      noteCard(k, 335, 180, 195, 'paper', 9, coin(k, 24, 44, 20)) +
      bolt(k, 352, 113, 102, -7, 'gold') +
      k.exclaim(77, 71, 29 * shock, 'gold')
    );
  }),
  uśmiech: scene('rose', (k, t) => {
    const grin = arrive(k, t);
    return (
      k.path('M100 362Q104 251 222 248Q330 253 347 362Z', 'teal') +
      k.line('M161 291Q221 340 286 291', 'cream', 16) +
      k.oval(222, 350, 10, 10, 'gold') +
      place(
        k,
        224,
        182,
        1.52,
        portrait(k, t, 'cat', { mood: grin > 0.42 ? 'laugh' : 'bored' }),
        3 * k.swing(t)
      ) +
      k.arrow(420, 238, 283, 259, { tone: 'coral', width: 12, grow: grin }) +
      sparkles(k, t, 228, 162, 165)
    );
  }),
  fundusz: scene('mint', (k, t) => {
    const deposit = arrive(k, t);
    return (
      item(k, t, 'jar', 221, 203, 251) +
      coin(k, 229, 56 + 131 * deposit, 33) +
      k.at(349, 247, item(k, t, 'palm', 0, 0, 147), { angle: 6 * k.swing(t) }) +
      coin(k, 301, 297, 21, -24)
    );
  }),
  fabryka: scene(
    'sky',
    (k, t) =>
      item(k, t, 'factory', 201, 169, 275) +
      panel(k, 266, 281, 380, 29, 'navy') +
      repeat(8, (i) => k.oval(106 + 46 * i, 281, 8, 8, 'steel')) +
      repeat(3, (i) =>
        k.at(
          94 + 122 * (i + t),
          239,
          panel(k, 0, 0, 53, 64, 'paper', 6) + k.line('M-23-8H24M13-2v20', 'teal', 5),
          { opacity: k.hold((t + i) / 3, 0, 0.09, 0.91, 1) }
        )
      )
  ),
  głośno: scene(
    'lilac',
    (k, t) =>
      speaker(k, 134, 174, 225, 5 * k.swing(t, 7)) +
      waves(k, t, 233, 193, 2.4 + 0.39 * k.swing(t, 5), 0, 'plum') +
      k.note(377, 98 + 17 * k.swing(t, 3), 41, 'coral', true)
  ),
  księżniczka: scene(
    'rose',
    (k, t) =>
      k.path('M-6 329Q195 265 487 304V362H-6Z', 'leaf') +
      friend(k, t, 'bunny', 184, 320, 242, {
        coat: 'pink',
        mood: 'smile',
        head: -5 + 3 * k.swing(t),
        hat: crown(k, 4, -86, 122),
        hold: heart(k, 0, -80, 23, 'red'),
      }) +
      item(k, t, 'castle', 357, 213, 181) +
      sparkles(k, t, 181, 103, 87)
  ),
  całkowity: scene(
    'mint',
    (k, t) => {
      const full = arrive(k, t);
      return (
        panel(k, 228, 176, 370, 142, 'navy', 25) +
        panel(k, 418, 174, 28, 66, 'navy', 9) +
        repeat(6, (i) =>
          panel(k, 96 + 53 * i, 176, 44, 111, full * 6 >= i + 1 ? 'leaf' : 'steel', 7)
        ) +
        k.at(240, 286, k.write('100', 0, 0, 52, 'pine') + k.check(97, 0, 31, 'leaf'), {
          opacity: full,
        })
      );
    },
    0.56
  ),
  przebywać: scene('butter', (k, t) => {
    const swing = k.swing(t);
    return (
      panel(k, 240, 283, 320, 214, 'wood', 8) +
      both((s) =>
        k.at(
          240 + 75 * s,
          292,
          panel(k, 0, 0, 140, 188, '#914f32', 14) +
            panel(k, 0, 0, 126, 177, 'wood', 10) +
            k.oval(-45 * s, 9, 12, 12, 'gold')
        )
      ) +
      panel(k, 240, 182, 351, 26, '#834534', 10) +
      panel(k, 240, 175, 357, 16, 'wood', 9) +
      k.oval(226, 148, 118, 20, '#743d26', 0.49) +
      k.oval(264, 121, 80, 45 + 2 * swing, 'orange') +
      k.line('M266 83L262 99M293 88L288 105M316 96L308 107', '#ab4b24', 8) +
      k.line(k.d`M315 122Q365 119 346 184Q335 227 ${368 + 23 * swing} 224`, '#ad4b29', 27) +
      k.line(k.d`M315 121Q365 115 346 182Q335 224 ${368 + 23 * swing} 221`, 'orange', 22) +
      k.oval(368 + 23 * swing, 221, 14, 12, 'cream') +
      both((s) => k.oval(170 + s * 38, 161, 22, 13, 'cream')) +
      place(k, 171, 103 + 2 * swing, 0.71, portrait(k, t, 'cat', { mood: 'calm' }), -6) +
      item(k, t, 'pin', 391, 71 + 6 * k.swing(t, 2), 84)
    );
  }),
  dziwnie: scene(
    'sky',
    (k, t) =>
      friend(k, t, 'pup', 220, 310, 242, {
        mood: 'wonder',
        head: 12 * k.swing(t),
        hat: item(k, t, 'shoe', 0, -93, 144, 16, 'coral'),
      }) +
      k.question(365, 106, 38, 'plum') +
      k.note(86, 217, 25, 'teal')
  ),
  przejrzeć: scene('butter', (k, t) => {
    const turn = k.swing(t, 2);
    return (
      k.shadow(236, 294, 179) +
      book(
        k,
        232,
        177,
        349,
        k.line('M-36-24h68M-36-3h56M-36 17h48', 'wood', 5),
        tinyHouse(k, 0, 0, 74)
      ) +
      k.at(
        232,
        180,
        k.path('M0-78Q84-113 153-90V84Q75 65 0 101Z', 'paper') +
          k.line('M25-45h98M25-12h92M25 25h84', 'steel', 8),
        { sx: turn, opacity: 0.91 }
      ) +
      magnifier(k, 346, 230, 60, -11)
    );
  }),
  scenariusz: scene(
    'lilac',
    (k, t) =>
      noteCard(k, 176, 172, 218, 'paper', -9, star(k, 28, 45, 19, 'coral')) +
      item(k, t, 'film', 351, 203, 190, 6 * k.swing(t, 2)) +
      item(k, t, 'pen', 102, 235, 128, -27)
  ),
  wojenny: scene('dusk', (k, t) =>
    tape(
      k,
      238,
      172,
      413,
      282,
      k.path('M-197 89Q-50 37 197 80V103H-197Z', '#a67d4e') +
        both((s) => item(k, t, 'sword', s * 44, 10, 199, s * (37 - 8 * k.swing(t, 2)))) +
        flare(k, t, 0, -6, 53)
    )
  ),
  nocny: scene(
    'night',
    (k, t) =>
      k.moon(93, 64, 37) +
      item(k, t, 'fridge', 341, 186, 244) +
      friend(k, t, 'cat', 149, 317, 187, { mood: 'sleep', foot: 11 * k.swing(t, 3) }) +
      k.oval(303, 195, 114, 106, 'glow', 0.55 + 0.19 * k.swing(t))
  ),
  więzień: scene(
    'lilac',
    (k, t) =>
      panel(k, 240, 182, 323, 295, 'navy') +
      friend(k, t, 'bear', 239, 333, 265, {
        mood: 'sad',
        coat: 'steel',
        paws: [
          [-76, -117],
          [74, -112],
        ],
      }) +
      repeat(5, (i) => panel(k, 114 + i * 63, 182, 11, 285, 'steel', 5)) +
      lock(k, 346, 252, 95, 0, 'gold')
  ),
  uwolnić: scene('sky', (k, t) => {
    const out = arrive(k, t);
    return (
      cage(k, 152, 188, 228, '', out) +
      k.bird(155 + 199 * out, 235 - 74 * out, 111, {
        tone: 'teal',
        wing: 0.5 + 0.5 * k.swing(t, 5),
      }) +
      k.motion(216, 139, 65, { tone: 'teal', opacity: out }) +
      lock(k, 352, 267, 90, out)
    );
  }),
  adwokat: scene(
    'butter',
    (k, t) =>
      friend(k, t, 'bear', 153, 325, 289, {
        accessory: 'glasses',
        coat: 'navy',
        mood: 'talk',
        hold: k.path('M-33-120L0-56L35-118Z', 'paper') + k.path('M-12-114H12L8-72H-8Z', 'teal'),
        paws: [
          [-66, -76],
          [98, -112],
        ],
      }) +
      item(k, t, 'scales', 339, 150, 194) +
      item(k, t, 'briefcase', 316, 269, 133)
  ),
  plac: scene(
    'sky',
    (k, t) =>
      tinyHouse(k, 82, 129, 160, 'coral') +
      tinyHouse(k, 392, 124, 165, 'teal') +
      k.path('M0 204Q241 183 480 204V360H0Z', '#e7c093') +
      k.oval(240, 278, 155, 44, 'steel') +
      k.oval(240, 276, 127, 26, 'sky') +
      panel(k, 240, 214, 44, 112, 'cream') +
      k.oval(240, 171, 84, 21, 'steel') +
      both((s) =>
        k.line(
          k.d`M240 163Q${240 + s * 95} ${18 + 14 * k.swing(t, 2)} ${240 + s * 103} 237`,
          'blue',
          8
        )
      ) +
      k.sun(241, 52, 24, t)
  ),
  biegać: scene(
    'sky',
    (k, t) =>
      item(k, t, 'bus', 354 + 23 * k.swing(t), 215, 223) +
      runner(k, t, 'fox', 126 + 12 * k.swing(t, 2), 308, 196, 'wow') +
      k.motion(84, 224, 61, { tone: 'blue' })
  ),
  burmistrz: scene(
    'mint',
    (k, t) =>
      hall(k, 319, 277, 239, star(k, 0, 0, 26), 'teal') +
      friend(k, t, 'pup', 130, 319, 267, {
        accessory: 'moustache',
        coat: 'navy',
        mood: 'talk',
        hold: k.line('M-43-103Q0-60 43-103', 'gold', 8) + star(k, 0, -77, 23, 'gold'),
      }) +
      mic(k, 220, 241, 61, 24)
  ),
  gotować: scene('peach', (k, t) => {
    const bubble = (i) => {
      const f = (t * 3 + i / 5) % 1;
      return k.oval(153 + i * 36, 141 - 47 * f, 8, 8, 'sky', 0.78 * k.hold(f, 0, 0.13, 0.8, 1));
    };
    return (
      k.shadow(239, 291, 174) +
      panel(k, 235, 283, 342, 36, 'navy') +
      panel(k, 234, 251, 238, 28, 'coral') +
      both((s) => k.line(k.d`M${240 + s * 92} 177h${s * 69}`, 'navy', 21)) +
      panel(k, 238, 195, 238, 124, 'steel', 29) +
      k.oval(238, 139, 119, 29, 'navy') +
      k.oval(237, 144, 105, 19, 'sky') +
      repeat(6, bubble) +
      k.steam(239, 126, t, { size: 79 }) +
      k.line('M143 177V226', '#fffefa', 12, 0.82)
    );
  }),
  konsekwencja: scene(
    'lilac',
    (k, t) => {
      const fall = arrive(k, t);
      return (
        k.shadow(240, 283, 196) +
        repeat(5, (i) =>
          k.at(
            65 + i * 72,
            276,
            panel(k, 0, -79, 38, 161, i % 2 ? 'plum' : 'teal', 6) +
              k.oval(0, -118, 8, 8, 'paper') +
              k.line('M-15-79H15', 'paper', 5),
            { angle: 56 * k.hold(t, i * 0.1, i * 0.1 + 0.26, 0.71, 0.97) }
          )
        ) +
        k.arrow(93, 62, 384, 56, { tone: 'coral', width: 10, bend: 28, grow: fall })
      );
    },
    0.47
  ),
  darmowy: scene(
    'butter',
    (k, t) =>
      item(k, t, 'gift', 165, 191, 254) +
      k.at(
        328,
        121,
        panel(k, 0, 0, 179, 93, 'paper', 18) +
          k.write('0', -26, 1, 55, 'pine') +
          coin(k, 37, 0, 28),
        { angle: 14 + 7 * k.swing(t) }
      ) +
      sparkles(k, t, 165, 199, 125)
  ),
  mur: scene('sky', (k, t) => tree(k, 328, 244, 1.02, 4 * k.swing(t)) + wall(k, t)),
  sierpień: month(
    'butter',
    '8',
    (k, t) => windmill(k, t, 355, 190) + k.sun(350, 56, 28, t),
    'orange'
  ),
  liga: scene(
    'mint',
    (k, t) =>
      item(k, t, 'scorecard', 188, 170, 267) +
      trophy(k, 350, 189, 201) +
      item(k, t, 'ball', 209, 279, 98, 35 * k.swing(t, 2))
  ),
  niewielki: scene(
    'sky',
    (k, t) =>
      tinyHouse(k, 240, 226, 137) +
      tree(k, 397, 297, 1.02, 3 * k.swing(t)) +
      both((s) =>
        k.arrow(240 + s * 177, 223, 240 + s * 85, 223, {
          tone: 'navy',
          grow: arrive(k, t),
          width: 11,
        })
      )
  ),
  przywrócić: scene('mint', (k, t) => {
    const returnIt = arrive(k, t);
    return (
      item(k, t, 'folder', 157, 200, 212) +
      k.at(367 - 178 * returnIt, 212 - 69 * k.beat(t, 0.11, 0.5), noteCard(k, 0, 0, 121), {
        angle: -9 * returnIt,
      }) +
      k.arrow(364, 97, 178, 90, { tone: 'teal', bend: -61, width: 13, grow: returnIt }) +
      k.check(358, 248, 39, 'leaf', returnIt)
    );
  }),
  typowy: scene(
    'peach',
    (k, t) =>
      repeat(3, (i) => cup(k, 105 + 133 * i, 215, 110, 'blue')) +
      k.steam(228, 173, t, { size: 58 }) +
      k.arrow(235, 65, 235, 126, { width: 11, tone: 'teal' })
  ),
  temperatura: scene(
    'sky',
    (k, t) =>
      k.sun(367, 89, 44, t) +
      thermometer(k, 205, 172, 301, 0.5 + 0.45 * k.swing(t), -90) +
      k.write('23°', 96, 110, 41, 'red') +
      k.snow(t, { count: 22, ground: 311 })
  ),
  styczeń: month(
    'sky',
    '1',
    (k, t) =>
      fir(k, 351, 308, 0.86, true) +
      k.snow(t, { count: 24 }) +
      k.burst(375, 74, 46, k.span(t, 0.13, 0.63), { tone: 'coral' }),
    'blue'
  ),
  listopad: month(
    'dusk',
    '11',
    (k, t) =>
      candle(k, 359, 299, 0.78, t, 1, 'wine') +
      k.at(393, 132 + 19 * k.swing(t), sprig(k, 0, 0, 27, 42, 'orange'), {
        angle: 23 * k.swing(t),
      }),
    'plum'
  ),
  zimno: scene(
    'sky',
    (k, t) =>
      k.snow(t, { count: 35 }) +
      friend(k, t, 'bear', 174 + 4 * k.swing(t, 13), 323, 263, {
        mood: 'sick',
        coat: 'blue',
        paws: [
          [-19, -92],
          [18, -89],
        ],
        hold: panel(k, 0, -103, 133, 36, 'coral'),
      }) +
      thermometer(k, 368, 181, 242, 0.15, -90) +
      k.write('-4', 343, 55, 34, 'blue')
  ),
  porównanie: scene('sky', (k, t) => {
    const compare = arrive(k, t);
    return (
      both((s) =>
        k.at(
          240 + s * 109,
          299,
          k.line('M-78 3V-68M78 3V-68', 'wood', 16) +
            panel(k, 0, -80, 208, 23, 'wood', 9) +
            panel(k, 0, -70, 195, 9, '#7f482f', 4) +
            k.line('M-34-101V-148', 'navy', 12) +
            panel(k, -34, -97, 43, 9, 'navy') +
            panel(k, -34, -151, 112, 77, 'navy', 9) +
            panel(k, -34, -154, 101, 60, 'sky', 5) +
            k.line('M-77-146L-59-172M-62-145L-44-171', 'paper', 5, 0.73) +
            cup(k, 62, -117, 58, 'teal') +
            (s < 0
              ? noteCard(k, 9, -126, 57, 'paper', 23) +
                noteCard(k, -14, -103, 70, 'cream', -63) +
                item(k, t, 'pencil', -58, -109, 75, -74) +
                item(k, t, 'apple', 37, -109, 51)
              : k.sparkle(72, -168, 24 * compare))
        )
      ) +
      both((s) => k.arrow(240, 64, 240 + s * 105, 64, { tone: 'teal', width: 13, grow: compare }))
    );
  }),
  skrzywdzić: scene('rose', (k, t) => {
    const eat = arrive(k, t),
      sway = k.swing(t, 2);
    return (
      friend(k, t, 'fox', 122, 314, 270, {
        mood: eat > 0.6 ? 'sorry' : 'smile',
        look: [1, 0.35],
        head: -5 * eat,
        paws: [
          [-42, -90 - 26 * eat],
          [48, -88 - 26 * eat],
        ],
        hold: donut(k, 4, -94 - 30 * eat, 85, -10 + 9 * sway),
      }) +
      friend(k, t, 'bunny', 352, 320, 246, {
        mood: eat > 0.5 ? 'cry' : 'wonder',
        look: [-1, 0.43],
        head: 6 * eat,
        paws: [
          [-71, -109 + 18 * eat],
          [64, -105 + 27 * eat],
        ],
      }) +
      panel(k, 240, 321, 498, 106, 'wood', 16) +
      k.oval(248, 302, 107, 30, 'navy', 0.22) +
      k.oval(246, 296, 106, 29, 'paper') +
      k.oval(246, 294, 82, 18, '#d2e8e8') +
      repeat(5, (i) => k.oval(203 + i * 21, 293 + 6 * k.swing(i * 0.31), 5 + (i % 3), 4, 'wood')) +
      k.at(
        253,
        92 - 9 * eat,
        heart(k, 0, 0, 39) + k.line('M-2-26L-8-10L4-6L-7 11L4 13L0 33', '#ffe9de', 5 * eat)
      )
    );
  }),
};

function frameStatue(k, t) {
  return (
    panel(k, 0, 79, 141, 32, 'steel') +
    panel(k, 0, 40, 87, 64, 'cream') +
    k.path('M-45 21Q-83-37-25-57L-48-83H48L25-57Q83-37 45 21Z', 'wood') +
    k.line('M-33-48L-17-40L-5-48L11-40L27-48', '#ffe7a4', 6) +
    k.sparkle(48, -45, 15 * arrive(k, t))
  );
}
