import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  bolt,
  cup,
  drop,
  envelope,
  flower,
  heart,
  sparkles,
  sprig,
  star,
  waves,
} from './props.mjs';
import { bowl, crown, key, lock, stool, tinyHouse, umbrella } from './objects.mjs';

import { washing } from './talk.mjs';
import { storm } from './feelings.mjs';
import { stain, sponge } from '../everyday/chores.mjs';
import { bun } from '../everyday/kitchen.mjs';

/** Same pot and silhouette on both cards. One flower drinks, one still has a price tag. */
function garden(k, t, real) {
  const watered = k.hold(t, 0.12, 0.41, 0.71, 0.91);
  return (
    k.shadow(217, 308, 105) +
    flower(k, t, 203, 262, 220, real ? 'coral' : 'plum', real ? -21 + 19 * watered : 0) +
    k.path('M143 217L160 302H251L270 217Z', 'wood') +
    panel(k, 206, 214, 155, 33, 'orange') +
    (real
      ? k.at(
          361,
          128,
          panel(k, 0, 0, 103, 87, 'teal', 21) +
            k.line('M42-25Q118-44 51 24', 'teal', 16) +
            k.path('M-42 32L-97-23L-84-33L-33-5Z', 'teal') +
            k.line('M-28-25H15', '#beffe4', 7),
          { angle: -23 * watered }
        ) +
        repeat(3, (i) => {
          const f = (t * 2 + i / 3) % 1;
          return drop(
            k,
            267 - 19 * f,
            145 + 48 * f,
            8 * watered * k.hold(f, 0, 0.09, 0.9, 1),
            'blue'
          );
        })
      : k.at(
          299,
          158,
          k.line('M-84-32Q-52 15-24 0', 'navy', 5) +
            k.path('M-38 0L-16-36H114V33H-16Z', 'paper') +
            k.oval(-12, -1, 7, 7, 'wood') +
            repeat(7, (i) => k.line(k.d`M${18 + 12 * i}-20V16`, 'navy', i % 3 === 0 ? 8 : 4)),
          { angle: 11 + 6 * k.swing(t) }
        ))
  );
}

function kettle(k, x, y, w, tone = 'teal', angle = 0, lift = 0) {
  return place(
    k,
    x,
    y,
    w / 216,
    k.line('M39-47Q129-72 92 3Q84 16 61 19', 'navy', 17) +
      k.path('M-63-7Q-90-12-114-57L-89-62Q-73-37-53-37Z', tone) +
      k.oval(-99, -60, 14, 6, 'navy') +
      k.path('M-46-64Q-97 17-64 61Q3 79 68 60Q86 3 48-64Z', tone) +
      k.line('M-53-16Q-48-36-40-42', '#fffefe', 9, 0.81) +
      k.oval(2, -61, 49, 9, 'pine') +
      k.at(2, -61 - lift, k.oval(0, 0, 56, 13, 'navy') + panel(k, 0, -16, 31, 26, 'gold'), {
        angle: lift * 0.43,
      }),
    angle
  );
}
function backpack(k, x, y, h, symbol) {
  return place(
    k,
    x,
    y,
    h / 182,
    k.line('M-21-66Q-19-110 19-86Q30-82 24-59', 'navy', 11) +
      panel(k, 0, 9, 142, 163, 'teal', 47) +
      panel(k, 0, 43, 123, 74, 'blue', 21) +
      k.line('M-45 21H45', 'cream', 7) +
      symbol
  );
}
function whose(k, t, own) {
  const match = k.hold(t, 0.05, 0.39, 0.76, 0.98);
  return (
    friend(k, t, 'fox', 121, 324, 231, {
      mood: own ? 'smile' : 'wonder',
      look: [1, 0],
      paws: [
        [-43, -67],
        [107, -91],
      ],
      hold: heart(k, 0, -79, 19),
    }) +
    backpack(
      k,
      343,
      208,
      216,
      k.oval(0, -29, 36, 36, 'paper') +
        place(
          k,
          0,
          -28,
          0.345,
          portrait(k, t, own ? 'fox' : 'bear', own ? {} : { accessory: 'glasses' })
        )
    ) +
    k.speech(
      221,
      75,
      137,
      101,
      own ? k.check(0, 0, 31, 'leaf', match) : k.cross(0, 0, 31, 'red', match),
      { to: [174, 176] }
    )
  );
}

export function paint(k, t, tone, base) {
  const fill = k.hold(t, 0.06, 0.5, 0.81, 0.97);
  const x = 89 + 170 * fill;
  return (
    k.shadow(233, 306, 160) +
    k.line(k.d`M80 111H${x + 16}M104 149H${x + 26}M84 186H${x + 6}M110 225H${x + 23}`, tone, 58) +
    k.at(
      x,
      132,
      k.line('M0 68L46 82V126H9V150', 'navy', 12) +
        panel(k, 8, 173, 29, 77, 'wood') +
        panel(k, 0, 24, 71, 163, 'steel', 16) +
        panel(k, 0, 24, 61, 169, base, 14) +
        k.line('M-13-34V66', '#ffffff', 8, 0.36),
      { angle: -5 + 9 * fill }
    ) +
    k.oval(102, 295, 54, 10, base) +
    k.oval(180, 303, 18, 6, base)
  );
}
function door(k, x, w, h, tone = 'teal') {
  return k.at(
    x,
    287,
    panel(k, 0, -h / 2, w + 18, h + 19, '#9b552d', 6) +
      panel(k, 0, -h / 2, w, h, tone, 4) +
      k.oval(0.33 * w, -h * 0.52, 8, 8, 'gold')
  );
}

function sweater(k, x, y, w, thick = false) {
  return place(
    k,
    x,
    y,
    w / 262,
    k.path(
      'M-46-100L-95-82L-139 25L-97 48L-74 10L-74 97H74V10L97 48L139 25L95-82L46-100Q0-37-46-100Z',
      thick ? 'plum' : 'paper'
    ) +
      k.line('M-42-99Q0-22 42-99', 'pink', 17) +
      k.line('M-69 86H69M-135 21L-100 39M97 39L136 19', 'pink', 17) +
      (thick
        ? repeat(4, (i) =>
            k.at(
              -51 + i * 34,
              -43,
              k.line('M0 0q28 10 0 25t0 26t0 27t0 28', '#643b8a', 16) +
                k.line('M-2-2q28 10 0 25t0 26t0 27t0 28', '#d6b3f1', 9)
            )
          )
        : star(k, 0, -1, 33, 'pink'))
  );
}

/** A round dish beside the four corners of its takeaway box. */
function roundPizza(k) {
  return (
    k.oval(0, 6, 127, 127, 'wood') +
    k.oval(0, 0, 126, 126, 'orange') +
    k.oval(0, 0, 111, 111, 'red') +
    k.oval(0, 0, 103, 103, 'gold') +
    repeat(8, (i) =>
      k.at(
        0,
        0,
        k.oval(0, -74, 18, 18, 'red') +
          k.oval(7, -78, 4, 4, '#ffb48e') +
          k.path('M12-45Q13-65 33-59Q27-44 12-45Z', 'pine') +
          k.line('M0-120h6', '#ffdb95', 5),
        { angle: i * 45 }
      )
    ) +
    k.oval(0, 0, 23, 23, 'coral') +
    sprig(k, 0, 0, 18, 25)
  );
}

export const pictures = {
  prawdziwy: scene('mint', (k, t) => garden(k, t, true)),
  sztuczny: scene('peach', (k, t) => garden(k, t, false)),
  zwykły: scene(
    'sky',
    (k, t) =>
      k.shadow(239, 280, 149) +
      kettle(k, 245, 190, 258, 'teal', 0, 11 * k.beat(t, 0.22, 0.46) + 7 * k.beat(t, 0.48, 0.68)) +
      k.steam(125, 113, t, { size: 58, tone: '#6198b7' })
  ),
  niezwykły: scene('night', (k, t) => {
    const float = 13 * k.swing(t);
    return (
      k.shadow(239, 289, 156) +
      kettle(k, 248, 184 + float, 237, 'plum', -10 + 4 * k.swing(t)) +
      repeat(6, (i) => {
        const f = (t + i / 6) % 1;
        return star(
          k,
          141 + 159 * f,
          140 - 103 * Math.sin(f * 2),
          24 * (1 - f) * k.ramp(f, 0, 0.1),
          i % 2 ? 'coral' : 'gold',
          f * 132
        );
      }) +
      sparkles(k, t, 253, 177, 139)
    );
  }),
  dziwny: scene(
    'butter',
    (k, t) =>
      k.at(242, 179, washing(k, t, 0, 0, 232), { angle: k.swing(t, 8) * 4 }) +
      k.question(79, 98, 41, 'plum') +
      k.note(393, 108 + 14 * k.swing(t, 4), 29, 'plum', true) +
      waves(k, t, 366, 216, 1.12, -6, 'coral')
  ),
  własny: scene('mint', (k, t) => whose(k, t, true)),
  cudzy: scene('rose', (k, t) => whose(k, t, false)),
  wspólny: scene(
    'sky',
    (k, t) =>
      k.rain(t, { count: 27 }) +
      friend(k, t, 'bear', 165, 324, 177, {
        look: [1, 0],
        paws: [
          [-57, -67],
          [117, -95],
        ],
      }) +
      friend(k, t, 'cat', 321, 328, 166, {
        look: [-1, 0],
        paws: [
          [-131, -104],
          [58, -74],
        ],
      }) +
      umbrella(k, 244, 164, 309, 'coral', 2 * k.swing(t))
  ),
  prosty: scene(
    'mint',
    (k, t) => {
      const go = k.hold(t, 0.09, 0.55, 0.75, 0.98);
      return (
        k.path('M58 360L199 62H288L423 360Z', 'navy') +
        repeat(5, (i) => k.line(k.d`M241 ${312 - 53 * i}v-25`, 'paper', 8)) +
        k.arrow(242, 305, 242, 86, { tone: 'gold', width: 15, grow: go }) +
        tinyHouse(k, 243, 50, 73)
      );
    },
    0.62
  ),
  skomplikowany: scene('mint', (k, t) => {
    const maze =
      'M54 282H323Q415 282 415 197V155Q415 63 342 63H125Q29 63 53 131Q75 183 206 138C293 104 330 225 230 236C157 242 126 197 167 91Q205-3 337 137Q430 248 224 194Q119 166 75 225';
    return (
      k.line(maze, 'navy', 31) +
      k.line(maze, 'paper', 5) +
      k.oval(53, 282, 19, 19, 'coral') +
      k.question(93, 220, 30 + 5 * k.swing(t, 2), 'red') +
      tinyHouse(k, 410, 302, 63)
    );
  }),
  dokładny: scene(
    'sky',
    (k, t) =>
      k.clock(224, 175, 134, { time: 5.05, minute: 3, tone: 'teal' }) +
      panel(k, 347, 275, 191, 82, 'navy', 16) +
      k.write('17:03', 349, 273, 40, '#c6ffe9') +
      k.sparkle(272, 64, 18 + 6 * k.swing(t, 3))
  ),
  główny: scene(
    'peach',
    (k, t) =>
      door(k, 88, 102, 148, 'steel') +
      door(k, 392, 102, 148, 'steel') +
      door(k, 240, 153, 220, 'teal') +
      both((s) => lock(k, 240 + s * 152, 218, 49, 0, 'navy')) +
      k.arrow(240, 294, 240, 141, {
        tone: 'gold',
        width: 15,
        grow: k.hold(t, 0.13, 0.41, 0.72, 0.97),
      })
  ),
  dodatkowy: scene('sky', (k, t) => {
    const add = k.hold(t, 0.15, 0.44, 0.74, 0.93);
    return (
      repeat(4, (i) => stool(k, 88 + (i % 2) * 109, 154 + Math.floor(i / 2) * 139, 88)) +
      k.line('M256 177h56M284 149v56', 'teal', 13) +
      k.at(387, 231 - 25 * k.beat(t, 0.06, 0.37), stool(k, 0, 0, 109, 'coral'), { opacity: add }) +
      k.burst(387, 175, 75, k.span(t, 0.25, 0.61), { tone: 'orange' })
    );
  }),
  zbędny: scene('lilac', (k, t) => {
    const spare = k.hold(t, 0.1, 0.45, 0.72, 0.96);
    return (
      k.shadow(198, 288, 149) +
      panel(k, 202, 198, 231, 173, 'wood') +
      k.path('M85 114L41 58H147L203 114L264 58H363L316 114Z', 'cream') +
      panel(k, 201, 193, 51, 162, '#e5af73', 1) +
      k.at(257 + 119 * spare, 227 + 53 * spare, cup(k, 0, 0, 109, 'blue'), { angle: 31 * spare }) +
      k.cross(375, 129, 53, 'red', spare)
    );
  }),
  przydatny: scene('night', (k, t) => {
    const lit = k.hold(t, 0.07, 0.34, 0.8, 0.97);
    return (
      k.at(
        153,
        196,
        k.path('M35-36L315-91V87L35 35Z', '#ffeaa4', 0.71 * lit) +
          panel(k, -39, 0, 153, 66, 'red', 15) +
          panel(k, 35, 0, 61, 107, 'gold', 16) +
          panel(k, -32, -32, 41, 17, 'gold', 6) +
          k.oval(67, 0, 14, 49, 'paper'),
        { angle: -14 }
      ) +
      k.at(355, 146, key(k, 0, 0, 114, 42), { opacity: lit }) +
      k.sparkle(390, 104, 17 * lit)
    );
  }),
  odpowiedni: scene('sky', (k, t) => {
    const fit = k.hold(t, 0.12, 0.42, 0.72, 0.94);
    return (
      k.shadow(235, 295, 157) +
      lock(k, 306, 185, 158, fit, 'gold') +
      key(k, 108 + 91 * fit, 193, 174, 3, 'teal') +
      k.check(115, 86, 40, 'leaf', fit)
    );
  }),
  nagły: scene(
    'sky',
    (k, t) => {
      const change = k.hold(t, 0.27, 0.32, 0.68, 0.89);
      return (
        k.sun(136, 78, 47, t) +
        k.at(
          0,
          0,
          k.rain(t, { count: 37 }) + storm(k, 225, 88, 229) + bolt(k, 329, 145, 119, 21, 'gold'),
          { opacity: change }
        ) +
        friend(k, t, 'cat', 195, 325, 192, {
          mood: change > 0.4 ? 'wow' : 'smile',
          look: [1, -1],
          lift: 27 * k.beat(t, 0.3, 0.49),
        }) +
        k.exclaim(383, 216, 32 * change, 'coral')
      );
    },
    0.41
  ),
  trwały: scene(
    'mint',
    (k, t) => {
      const wipe = k.hold(t, 0.08, 0.48, 0.7, 0.95);
      return (
        k.shadow(260, 307, 188) +
        k.at(209, 187, sweater(k, 0, 0, 279, false), { angle: -6 }) +
        stain(k, 204, 196, 0.81, '#a11d4f') +
        sponge(k, 162 + 164 * wipe, 160 + 37 * wipe, 0.57, -16) +
        k.hand(185 + 164 * wipe, 171 + 37 * wipe, 75, {
          pose: 'grab',
          whose: 'rudek',
          angle: -58,
        }) +
        k.sparkle(149, 93, 15 * k.beat(t, 0.21, 0.56))
      );
    },
    0.54
  ),
  kruchy: scene('lilac', (k, t) => {
    const crack = k.hold(t, 0.18, 0.34, 0.77, 0.96);
    return (
      k.shadow(223, 296, 125) +
      k.at(
        207,
        163,
        k.path('M-67-116H67Q37-55 82-8Q122 46 63 125H-63Q-115 53-83-8Q-37-50-67-116Z', 'sky') +
          k.oval(0, -114, 69, 15, 'blue') +
          k.oval(0, -113, 52, 10, 'navy') +
          k.line('M-53 68Q-71 33-46 6M-27-50L-35-79', '#fffdfa', 10) +
          k.line('M56-99L13-58L38-19L-5 19L24 72L-19 122', 'navy', 6, crack),
        { angle: 5 * crack }
      ) +
      bolt(k, 350, 68, 71 * crack, 35) +
      drop(k, 273, 241 + 42 * crack, 14 * crack, 'blue')
    );
  }),
  ogromny: scene('mint', (k, t) => {
    const lift = k.beat(t, 0.07, 0.55);
    return (
      k.shadow(252, 298, 186) +
      k.line('M265 101Q230 78 271 41', 'pine', 22) +
      sprig(k, 263, 91, 51, 50) +
      [0, 1, -1].map((s) => k.oval(252 + s * 77, 184, 96, 112 - s * s * 13, 'orange')).join('') +
      k.oval(248, 183, 67, 118, 'orange') +
      k.line('M200 135Q214 92 243 87', '#ffd087', 12) +
      friend(k, t, 'mouse', 76, 319, 103, { mood: 'wow', lift: 10 * lift, look: [1, -1] })
    );
  }),
  gruby: scene(
    'sky',
    (k, t) =>
      k.snow(t, { count: 26 }) +
      sweater(k, 239, 177, 342, true) +
      k.line('M102 317Q240 343 380 318', '#fffefa', 9)
  ),
  cienki: scene(
    'butter',
    (k, t) => {
      const rise = k.hold(t, 0.16, 0.47, 0.76, 0.98);
      return (
        k.shadow(240, 275, 163) +
        k.oval(236, 257, 192, 42, 'paper') +
        k.path('M65 241V151Q89 71 213 98Q270 116 278 191V240Z', 'wood') +
        k.path('M157 239V162Q195 62 276 134Q303 159 293 239Z', 'cream') +
        k.line('M92 150Q103 116 122 115M127 153Q135 128 157 118', '#ffe39b', 10) +
        k.line('M186 163Q198 137 216 135', '#fffcde', 12) +
        k.line('M219 194v2M242 156v2M197 213v2M260 205v1', '#d89b5c', 8) +
        k.at(
          344,
          197 - 105 * rise,
          k.path('M-66 39V-27Q-47-57 43-34L79 31Z', 'cream') + k.line('M-66 39H79', 'wood', 8),
          { angle: 21 - 27 * rise, sy: 0.25 }
        ) +
        both((s) =>
          k.arrow(349, 98 + s * 56, 349, 98 + s * 15, { tone: 'teal', width: 7, grow: rise })
        )
      );
    },
    0.51
  ),
  pilny: scene(
    'peach',
    (k, t) =>
      k.clock(175, 144, 106, { time: 11.95, angle: 5 * k.swing(t, 9) }) +
      envelope(k, 291, 232, 218, -7) +
      k.oval(370, 111, 55, 55, 'red') +
      k.exclaim(370, 111, 35, 'paper')
  ),
  gotowy: scene('mint', (k, t) => {
    const done = k.hold(t, 0.11, 0.44, 0.71, 0.96);
    return (
      k.shadow(237, 302, 194) +
      bowl(k, 232, 235, 281, 'teal') +
      k.steam(234, 197, t, { size: 69 }) +
      k.at(
        234,
        175 - 72 * done,
        k.oval(0, 0, 151, 23, 'steel') +
          k.path('M-139-6Q-105-73 7-68Q111-68 139-8Z', 'steel') +
          k.line('M-102-21Q-88-42-56-45', 'paper', 9) +
          panel(k, 0, -72, 48, 31, 'navy'),
        { angle: 8 * done }
      ) +
      k.check(380, 182, 45, 'leaf', done)
    );
  }),
  pewny: scene(
    'sky',
    (k, t) =>
      k.door(335, 307, 252, { tone: 'teal', open: 0 }) +
      lock(k, 335, 211, 79, 0, 'gold') +
      friend(k, t, 'pup', 127, 321, 225, { mood: 'proud', head: 6 * k.swing(t, 2), look: [1, 0] }) +
      k.speech(173, 69, 134, 93, k.check(0, 0, 31, 'leaf'), { to: [181, 156] })
  ),
  doskonały: scene(
    'butter',
    (k, t) =>
      k.shadow(241, 298, 175) +
      bowl(k, 237, 240, 261, 'coral') +
      k.steam(231, 188, t, { size: 62 }) +
      repeat(5, (i) =>
        star(
          k,
          77 + i * 81,
          88 - 28 * Math.sin((i * Math.PI) / 4),
          31 + 6 * k.swing(t, 2, i / 6),
          'orange'
        )
      )
  ),
  okropny: scene('sky', (k, t) => {
    const wind = k.swing(t, 5);
    return (
      k.rain(t, { count: 74 }) +
      storm(k, 181, 64, 192) +
      friend(k, t, 'pup', 152, 316, 195, {
        mood: 'sick',
        lean: -9 + 3 * wind,
        look: [1, -1],
        paws: [
          [-64, -67],
          [116, -118],
        ],
      }) +
      umbrella(k, 297, 179 + 10 * wind, 189, 'red', 53 + 7 * wind) +
      bolt(k, 376, 80, 74, 18, 'gold')
    );
  }),
  wygodny: scene('peach', (k, t) => {
    const rest = k.hold(t, 0.08, 0.39, 0.73, 0.96);
    return (
      k.shadow(241, 317, 187) +
      panel(k, 243, 171, 286, 267, 'plum', 57) +
      panel(k, 241, 172, 244, 233, '#a581d0', 50) +
      panel(k, 242, 276, 231, 86, '#8156a8', 30) +
      friend(k, t, 'pup', 240, 279 + 20 * rest, 234, {
        mood: 'calm',
        head: 9 * rest,
        paws: [
          [-97, -81],
          [95, -80],
        ],
        shadow: 0,
      }) +
      both(
        (s) =>
          k.oval(240 + 41 * s, 276 + 12 * rest, 32, 31, 'navy') +
          k.oval(240 + 41 * s, 269 + 12 * rest, 28, 19, '#69618c')
      ) +
      both((s) => panel(k, 242 + 131 * s, 254, 83, 123, 'plum', 32)) +
      heart(k, 390, 88, 41 * rest)
    );
  }),
  nowoczesny: scene(
    'mint',
    (k, t) =>
      washing(k, t, 151, 176, 251) +
      k.phone(370, 202, 206, {
        screen: place(k, 0, -21, 0.36, washing(k, t, 0, 0, 178)) + k.check(0, 47, 19, 'leaf'),
      }) +
      waves(k, t, 272, 73, 0.99, -17, 'teal')
  ),
  rzadki: scene('sky', (k, t) => {
    const special = k.hold(t, 0.16, 0.42, 0.7, 0.93);
    return (
      repeat(
        2,
        (row) =>
          k.line(k.d`M23 ${148 + 159 * row}H459`, 'wood', 15) +
          repeat(4, (col) =>
            k.at(82 + 111 * col, 139 + 158 * row, simpleBird(k), {
              scale: 0.79,
              opacity: row === 1 && col === 2 ? 0 : 0.53,
            })
          )
      ) +
      k.bird(305, 296, 99, { tone: 'coral', wing: special }) +
      k.arrow(378, 172, 321, 199, { tone: 'red', bend: 7, width: 8, grow: special })
    );
  }),
  pełny: scene('peach', (k, t) => {
    const top = k.beat(t, 0.12, 0.54);
    return (
      k.shadow(236, 301, 172) +
      k.path('M92 159Q87 18 239 34C389 28 395 160 392 171', 'wood') +
      k.path('M119 157Q121 48 239 59C341 52 367 160 361 167', 'cream') +
      ['coral', 'leaf', 'gold', 'red', 'orange', 'leaf']
        .map((tone, i) =>
          k.at(
            149 + 42 * i,
            129 + 21 * Math.cos(i * 3),
            k.oval(0, 0, 44, 43, tone) + sprig(k, 1, -29, 16, 19)
          )
        )
        .join('') +
      k.path('M73 151H415L362 294H119Z', 'wood') +
      repeat(6, (i) => k.line(k.d`M${118 + i * 48} 177L${145 + i * 37} 282`, '#8e532e', 10)) +
      repeat(3, (i) =>
        k.line(k.d`M${105 + i * 12} ${190 + i * 41}H${386 - i * 13}`, '#fbd287', 14)
      ) +
      panel(k, 242, 159, 354, 33, '#f4b65f') +
      k.at(
        223,
        102 - 35 * top,
        k.oval(0, 0, 48, 44, 'coral') +
          k.line('M-29-11l12-12', '#fff1ad', 8) +
          sprig(k, 0, -33, 17, -16)
      )
    );
  }),
  fioletowy: scene(
    'mint',
    (k, t) =>
      paint(k, t, '#8650b4', 'plum') +
      k.oval(359, 293, 39, 39, '#dc3f44') +
      k.oval(423, 291, 39, 39, '#2d6cba') +
      k.line('M376 291h29M390 277v28', 'paper', 7),
    0.56
  ),
  pomarańczowy: scene(
    'sky',
    (k, t) =>
      paint(k, t, '#f88a28', 'orange') +
      k.oval(351, 268, 69, 67, 'orange') +
      k.line('M303 254Q306 238 326 226', '#ffe4a8', 9) +
      sprig(k, 352, 206, 27, 19),
    0.56
  ),
  granatowy: scene(
    'butter',
    (k, t) =>
      paint(k, t, '#1b3262', '#1b3262') +
      k.at(
        355,
        246,
        k.path('M-77-17L-41-46H41L77-17L55 22L37 14V78H-37V14L-55 22Z', '#1b3262') +
          k.path('M-25-47Q0-24 25-47L0 12Z', 'paper') +
          k.line('M-28-38L0 12L27-37', '#5e7294', 5) +
          k.oval(0, 33, 5, 5, 'gold') +
          k.oval(0, 58, 5, 5, 'gold')
      ),
    0.55
  ),
  beżowy: scene(
    'lilac',
    (k, t) =>
      paint(k, t, '#dcc4a1', '#dcc4a1') + cup(k, 355, 276, 116, '#e1c4a0') + k.steam(355, 237, t),
    0.57
  ),
  okrągły: scene('peach', (k, t) => {
    const turn = k.swing(t) * 8;
    return (
      k.shadow(242, 306, 169) +
      k.at(239, 177, roundPizza(k), { angle: turn }) +
      k.at(239, 177, k.oval(140, 0, 12, 12, 'teal') + k.oval(137, -4, 4, 4, '#fffacd'), {
        angle: 360 * t,
      })
    );
  }),
  kwadratowy: scene(
    'mint',
    (k, t) => {
      const open = k.hold(t, 0.09, 0.43, 0.78, 1);
      const edge = 249 + 104 * open;
      return (
        k.shadow(232, 307, 194) +
        k.at(
          243 - 106 * open,
          182,
          panel(k, 0, 5, 222, 222, 'wood', 9) +
            panel(k, 0, 0, 214, 214, '#ffd9a6', 7) +
            k.at(0, 0, roundPizza(k), { scale: 0.72 })
        ) +
        k.at(
          edge,
          174,
          panel(k, 0, 6, 218, 218, '#ac603b', 8) +
            panel(k, 0, 0, 218, 218, '#f3bf80', 7) +
            k.line(k.pill(0, 0, 193, 193, 4), '#aa5328', 6) +
            k.oval(0, 0, 64, 64, 'coral') +
            k.path('M-42-21Q0-47 42-21L0 41Z', 'gold') +
            k.oval(-12, -7, 11, 11, 'red') +
            k.oval(16, -12, 9, 9, 'red') +
            k.oval(4, 19, 7, 7, 'red') +
            k.line('M-99-57V-99H-57M59 99H99V59', '#fffae5', 10, open)
        )
      );
    },
    0.56
  ),
  tępy: scene(
    'mint',
    (k, t) => {
      const saw = k.swing(t, 4);
      const press = k.hold(t, 0.12, 0.4, 0.68, 0.96);
      return (
        panel(k, 240, 290, 384, 42, 'wood', 12) +
        k.at(235, 269, k.at(0, -72, bun(k, 0, 0, 1.14)), { sy: 1 - 0.26 * press }) +
        repeat(7, (i) => k.oval(88 + 17 * i, 274 - 9 * Math.cos(i), 5, 4, '#b85f26', press)) +
        k.at(
          193 + 27 * saw,
          88 + 41 * press,
          k.path('M-160-28H74V34H-89Q-159 34-160-28Z', 'steel') +
            k.line('M-117 21H40', '#ffffff', 6) +
            panel(k, 137, -9, 151, 46, 'navy') +
            both((s) => k.oval(137 + s * 40, -11, 6, 6, 'steel')),
          { angle: 3 * saw }
        ) +
        k.burst(161, 160, 63, k.span(t, 0.27, 0.58), { tone: 'coral', count: 6 }) +
        k.cross(393, 191, 29, 'red', press)
      );
    },
    0.47
  ),
  zarozumiały: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'cat', 242, 321, 242, {
        mood: 'mean',
        head: -12,
        coat: 'navy',
        hat: crown(k, 1, -91, 137, 6 * k.swing(t)),
        paws: [
          [-53, -66],
          [54, -71],
        ],
      }) +
      both((s) =>
        friend(k, t, s < 0 ? 'pup' : 'mouse', 240 + s * 159, 324, 113, {
          mood: 'bored',
          look: [-s, -1],
        })
      ) +
      sparkles(k, t, 239, 88, 84)
  ),
};

function simpleBird(k) {
  return (
    k.line('M-12-20V0M14-20V0', 'wood', 8) +
    k.oval(0, -55, 46, 49, 'navy') +
    k.path('M-31-56L-71-75Q-71-33-19-28Z', 'blue') +
    k.oval(12, -68, 9, 10, 'paper') +
    k.oval(14, -68, 5, 6, 'navy') +
    k.path('M37-65L65-56L37-51Z', 'orange')
  );
}
