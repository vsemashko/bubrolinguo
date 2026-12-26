import { both, friend, panel, place, repeat, scene } from './actors.mjs';
import { book, cup, drop, gift, heart, medal, sparkles, star } from './props.mjs';
import { key, light, noteCard, theatre, tinyHouse, trophy } from './objects.mjs';
import { props } from '../city/props.mjs';
import { item } from './atlas.mjs';
import { cabinet } from '../everyday/furniture.mjs';

export function flag(k, t, x, y, h = 123, tone = 'red') {
  const wave = 8 * k.swing(t, 3);
  return place(
    k,
    x,
    y,
    h / 123,
    k.line('M0 0V-119', 'navy', 9) +
      k.oval(0, -120, 7, 7, 'gold') +
      k.path(k.d`M3-110Q47 ${-137 + wave} 86-100V-43Q48 ${-69 + wave} 3-51Z`, tone) +
      k.line('M14-98L34-103', '#fffbea', 7, 0.68)
  );
}
function hill(k) {
  return (
    k.path('M-16 360L97 167L157 241L308 77L495 364Z', 'teal') +
    k.path(
      'M97 167L67 220L92 210L115 225L124 202ZM246 145L308 77L354 148L315 133L288 157L279 131Z',
      'paper'
    ) +
    k.path('M304 78L323 151L292 185L332 273L244 360H498Z', '#276f75', 0.48)
  );
}
function barrier(k, x, y, w = 182) {
  return place(
    k,
    x,
    y,
    w / 200,
    both((s) => panel(k, 75 * s, -56, 16, 113, 'navy') + panel(k, 75 * s, -4, 54, 12, 'navy', 5)) +
      panel(k, 0, -103, 208, 59, 'paper', 8) +
      repeat(4, (i) => k.at(-74 + i * 49, -103, k.path('M-18 29H4L23-29H1Z', 'red')))
  );
}

export function target(k, t, x, y, r = 111) {
  const flight = k.hold(t, 0.06, 0.35, 0.77, 0.95);
  return place(
    k,
    x,
    y,
    r / 116,
    k.oval(9, 8, 117, 117, 'wine') +
      repeat(5, (i) => k.oval(0, 0, 117 - 23 * i, 117 - 23 * i, i % 2 ? 'paper' : 'red')) +
      k.at(
        196 * (1 - flight),
        -88 * (1 - flight),
        k.path('M-4 3L24-31L37-9Z', 'navy') +
          k.line('M18-12L153-94', 'navy', 10) +
          k.path('M117-76L138-117L173-137L157-97L197-91L161-68Z', 'teal') +
          k.line('M126-78L173-106', '#b9eff0', 5),
        { scale: 0.93, angle: 5 * k.shake(t, 0.35, 0.64, 3) }
      )
  );
}

function keys(k, x, y, w = 220) {
  return place(
    k,
    x,
    y,
    w / 240,
    panel(k, 0, 1, 243, 92, 'navy') +
      repeat(8, (i) => panel(k, -101 + 29 * i, 1, 25, 76, 'paper', 4)) +
      [1, 2, 4, 5, 6].map((i) => panel(k, -116 + 29 * i, -16, 18, 51, 'navy', 4)).join('')
  );
}

export function mountainPath(k, t, x, y, w = 170) {
  return place(
    k,
    x,
    y,
    w / 200,
    panel(k, 0, 0, 200, 163, 'cream') +
      k.path('M-97-15L-47-57L-7-13L30-63L97-15V78H-97Z', 'leaf') +
      k.path('M-69 82C-37 34 39 61 24 32Q14 15-11-7L5-12Q99 35 36 58Q-2 68-15 82Z', 'paper') +
      flag(k, t, 6, -3, 61)
  );
}
export const pictures = {
  cel: scene(
    'sky',
    (k, t) =>
      k.shadow(197, 304, 168) +
      target(k, t, 195, 172, 129) +
      k.burst(197, 167, 63, k.span(t, 0.33, 0.63), { tone: 'gold', count: 6 }),
    0.47
  ),
  osiągnąć: scene(
    'sky',
    (k, t) => {
      const climb = k.hold(t, 0.07, 0.55, 0.8, 0.97);
      return (
        k.sun(83, 68, 31, t) +
        hill(k) +
        friend(k, t, 'fox', 106 + 166 * climb, 309 - 176 * climb, 117, {
          shadow: 0,
          mood: 'joy',
          paws: [
            [-96, -164],
            [109, -152],
          ],
          foot: 14 * k.swing(t, 5),
        }) +
        flag(k, t, 317, 98, 78) +
        k.check(400, 110, 28, 'leaf', climb)
      );
    },
    0.57
  ),
  sukces: scene('dusk', (k, t) => {
    const bow = 12 * k.beat(t, 0.27, 0.51);
    return (
      theatre(k, t) +
      friend(k, t, 'bunny', 160, 318, 229, {
        mood: 'joy',
        head: bow,
        paws: [
          [-72, -123],
          [89, -87],
        ],
      }) +
      trophy(k, 322, 211, 172) +
      sparkles(k, t, 316, 134, 85) +
      k.note(285, 79, 22, 'gold', true)
    );
  }),
  porażka: scene('lilac', (k, t) => {
    const sad = k.hold(t, 0.16, 0.43, 0.75, 0.98);
    return (
      friend(k, t, 'cat', 141, 315, 226, { mood: 'sad', head: 9 * sad, look: [1, 1] }) +
      panel(k, 325, 107, 223, 119, 'navy', 15) +
      k.write('0:5', 327, 106, 65, '#fff0c1') +
      place(k, 329, 264, 0.74, trophy(k, 0, 0, 160), 77 + 7 * sad) +
      k.cross(223, 71, 25, 'coral', sad)
    );
  }),
  marzenie: scene(
    'night',
    (k, t) =>
      friend(k, t, 'mouse', 115, 322, 193, {
        mood: 'calm',
        head: -9,
        paws: [
          [-16, -100],
          [15, -97],
        ],
      }) +
      k.thought(
        303,
        125,
        287,
        194,
        repeat(3, (i) =>
          k.at(
            -8,
            8 + 14 * i,
            k.line(
              k.d`M-92-31Q-24 ${-101 + 12 * k.swing(t, 2, i / 3)} 7-28Q30 9 88-38`,
              ['#6ce6b5', '#9ddef4', '#d4a0ed'][i],
              14
            )
          )
        ) +
          k.path('M-90 55L-53 4L-21 45L15 0L91 55Z', 'steel') +
          star(k, 71, -46, 16, 'gold', 15 * k.swing(t)),
        { to: [179, 217], tone: 'navy' }
      )
  ),
  marzyć: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'pup', 150, 335, 232, {
        look: [1, -1],
        mood: 'smile',
        head: -11,
        paws: [
          [-43, -124],
          [47, -139],
        ],
      }) +
      k.thought(
        330,
        103,
        236,
        163,
        k.sun(35, -32, 23, t) +
          k.path('M-90 7Q-12 33 90 5L81 40Q3 80-87 37Z', 'sky') +
          k.line('M-63-4V28', 'wood', 5) +
          k.path('M-59-41L-24 0H-59Z', 'coral') +
          k.path('M-77-27V0H-65Z', 'gold') +
          k.line('M-87 14H-21', 'navy', 9),
        { to: [225, 199] }
      )
  ),
  zaplanować: scene(
    'peach',
    (k, t) => {
      const booked = k.hold(t, 0.11, 0.54, 0.7, 0.98);
      return (
        k.calendar(147, 131, 186, { day: '7', tone: 'coral' }) +
        mountainPath(k, t, 334, 216, 216) +
        k.ticket(127, 272, 168, { tone: 'teal', angle: -12 }) +
        k.oval(354, 94, 49, 49, 'leaf', booked) +
        k.check(354, 94, 33, 'paper', booked)
      );
    },
    0.52
  ),
  'starać się': scene(
    'sky',
    (k, t) => {
      const tilt = 8 * k.swing(t, 2);
      return (
        friend(k, t, 'bear', 152, 316, 262, {
          mood: 'worry',
          look: [1, 0],
          paws: [
            [-67, -76],
            [105, -117],
          ],
        }) +
        k.at(
          315,
          199,
          k.oval(7, 3, 111, 12, 'navy') +
            k.oval(7, -3, 111, 9, 'steel') +
            cup(k, -36, -42, 74, 'coral') +
            cup(k, 43, -35, 68, 'teal') +
            k.steam(47, -69, t, { size: 35 }),
          { angle: tilt }
        ) +
        k.oval(245, 214 - 1.1 * tilt, 19, 16, 'wood') +
        drop(k, 74, 134 + 44 * k.ramp(t, 0.14, 0.64), 13 * k.hold(t, 0.07, 0.3, 0.61, 0.9))
      );
    },
    0.39
  ),
  'udać się': scene('mint', (k, t) => {
    const click = k.hold(t, 0.11, 0.45, 0.71, 0.9);
    return (
      k.door(185, 308, 263, { tone: 'teal', open: 0.87 * click }) +
      key(k, 299, 211, 141, 42 * click - 16) +
      k.at(362, 98, k.oval(0, 0, 56, 56, 'leaf') + k.check(0, 0, 37, 'paper'), { scale: click }) +
      sparkles(k, t, 300, 224, 79)
    );
  }),
  rozwiązanie: scene('butter', (k, t) => {
    const click = k.hold(t, 0.11, 0.45, 0.71, 0.97);
    return (
      k.shadow(236, 279, 174) +
      k.at(144, 187, panel(k, 0, 0, 156, 152, 'teal', 18) + k.oval(83, 0, 33, 33, 'teal')) +
      k.at(
        395 - 104 * click,
        187,
        k.path('M-70-76H54Q79-76 79-47V51Q79 76 51 76H-70V29Q-27 32-27 0Q-27-33-70-29Z', 'coral')
      ) +
      light(k, 239, 67, 61, click) +
      k.sparkle(228, 186, 19 * k.beat(t, 0.39, 0.59))
    );
  }),
  rozwiązać: scene('mint', (k, t) => {
    const correct = k.hold(t, 0.08, 0.49, 0.74, 0.95);
    return (
      panel(k, 307, 142, 276, 215, 'wood', 14) +
      panel(k, 306, 141, 254, 191, 'pine') +
      k.write('2 + 3', 309, 110, 49, 'paper') +
      k.line('M256 155h27M256 168h27', '#fffefa', 6) +
      k.at(336, 165, k.write('5', 0, 0, 45, 'gold'), { scale: correct }) +
      friend(k, t, 'bear', 108, 322, 199, {
        accessory: 'glasses',
        look: [1, -1],
        paws: [
          [-62, -67],
          [123, -111],
        ],
      }) +
      k.line('M191 247L261 178', 'gold', 8) +
      k.check(386, 273, 46, 'leaf', correct)
    );
  }),
  'poradzić sobie': scene(
    'peach',
    (k, t) => {
      const fixed = k.hold(t, 0.1, 0.58, 0.76, 0.97);
      return (
        cabinet(k, 325, 299, 0.86, 0, 'wood') +
        friend(k, t, 'cat', 134, 319, 233, {
          mood: fixed > 0.77 ? 'proud' : 'think',
          look: [1, 0],
          paws: [
            [-58, -71],
            [105, -100],
          ],
        }) +
        k.oval(272, 198, 8, 8, 'navy') +
        k.at(
          227,
          242,
          k.line('M0 0L45-44', 'steel', 8) +
            k.line('M-34 34L5-6', 'teal', 20) +
            k.line('M-35 27L-2-3', '#a7e6bf', 5),
          { angle: 4 * k.swing(t, 5) * (1 - fixed) }
        ) +
        k.oval(212, 248, 14, 13, 'orange') +
        k.check(119, 59, 32, 'leaf', fixed) +
        repeat(4, (i) =>
          k.at(302 + i * 29, 317 + 7 * Math.cos(i), k.line('M-9 0H9M9-5V5', 'navy', 5), {
            angle: 23 * i,
          })
        )
      );
    },
    0.61
  ),
  'poddać się': scene('dusk', (k, t) => {
    const quit = k.hold(t, 0.12, 0.43, 0.78, 1);
    return (
      hill(k) +
      friend(k, t, 'pup', 141, 327, 191, {
        mood: 'sad',
        head: -7,
        paws: [
          [-68, -69],
          [106, -74 - 40 * quit],
        ],
      }) +
      flag(k, t, 216, 305 - 30 * quit, 151, 'paper') +
      flag(k, t, 311, 92, 76)
    );
  }),
  wysiłek: scene('butter', (k, t) => {
    const push = k.hold(t, 0.12, 0.4, 0.74, 0.97);
    return (
      k.shadow(315, 304, 125) +
      k.at(
        307 + 21 * push,
        229,
        panel(k, 0, 0, 206, 142, 'wood', 7) +
          k.line('M-79-55L78 55M-78 54L78-55', '#d99956', 17) +
          k.line(k.pill(0, 0, 183, 120, 5), '#865028', 10)
      ) +
      friend(k, t, 'pup', 99 + 24 * push, 315, 209, {
        mood: 'pain',
        lean: 14 * push,
        paws: [
          [116, -71],
          [113, -126],
        ],
        foot: 22 * push,
      }) +
      drop(k, 53, 147 + 26 * push, 13 * push) +
      k.arrow(301, 108, 393, 108, { grow: push, width: 11, tone: 'teal' })
    );
  }),
  wyzwanie: scene('sky', (k, t) => {
    const wobble = 4 * k.swing(t, 2);
    return (
      hill(k) +
      flag(k, t, 311, 93, 76, 'red') +
      friend(k, t, 'mouse', 120, 331, 159, {
        mood: 'think',
        look: [1, -1],
        head: -9,
        paws: [
          [-64, -71],
          [53, -133],
        ],
      }) +
      k.arrow(176, 216, 251, 103, {
        width: 12,
        bend: 28,
        tone: 'gold',
        grow: k.hold(t, 0.05, 0.39, 0.76, 0.95),
      }) +
      k.exclaim(407, 89, 29 + wobble, 'red')
    );
  }),
  szansa: scene('mint', (k, t) => {
    const second = k.hold(t, 0.15, 0.37, 0.77, 0.95);
    return (
      noteCard(k, 109, 187, 154, 'paper', -9, k.cross(31, 43, 20, 'red')) +
      k.arrow(194, 168, 296, 160, { width: 12, bend: 60, tone: 'teal', grow: second }) +
      noteCard(k, 363, 183, 156, 'paper', 7, k.check(31, 44, 21, 'leaf', second)) +
      k.at(239, 255, k.write('2', 0, 0, 56, 'blue'), { scale: second })
    );
  }),
  możliwość: scene('sky', (k, t) => {
    const open = k.hold(t, 0.1, 0.41, 0.73, 0.96);
    return (
      k.door(240, 304, 201, { open: 0.88 * open, tone: 'teal' }) +
      k.at(78, 128, book(k, 0, 0, 117, star(k, 0, 0, 22), heart(k, 0, 0, 19)), {
        angle: -13,
        scale: open,
      }) +
      k.at(390, 139, k.ticket(0, 0, 133, { tone: 'coral' }), { angle: 17, scale: open }) +
      k.at(242, 56, place(k, 0, 0, 0.51, props.briefcase(k, t)), { scale: open }) +
      both((s) =>
        k.arrow(239 + s * 74, 259, 240 + s * 133, 211, { grow: open, tone: 'blue', width: 10 })
      )
    );
  }),
  przygotować: scene(
    'peach',
    (k, t) => {
      const ready = k.hold(t, 0.13, 0.51, 0.74, 0.96);
      return (
        k.table(305, 315, 294, 106) +
        friend(k, t, 'fox', 111, 316, 207, {
          look: [1, 0],
          mood: ready > 0.6 ? 'proud' : 'think',
          paws: [
            [-57, -71],
            [101, -151],
          ],
        }) +
        item(k, t, 'laptop', 305, 137, 231) +
        panel(k, 304, 121, 149, 104, 'paper', 4) +
        repeat(3, (i) =>
          panel(
            k,
            263 + i * 42,
            150 - 11 * i,
            27,
            (22 + i * 23) * ready,
            ['teal', 'blue', 'coral'][i],
            4
          )
        ) +
        k.line('M239 170H365', '#837375', 5) +
        k.line(k.d`M186 211L${244 + 45 * ready} ${134 - 20 * ready}`, 'wood', 9) +
        k.check(414, 53, 28, 'leaf', ready)
      );
    },
    0.56
  ),
  pokonać: scene(
    'mint',
    (k, t) => {
      const jump = k.span(t, 0.17, 0.79);
      const lift = 118 * 4 * jump * (1 - jump);
      return (
        k.arrow(69, 145, 388, 148, {
          tone: 'teal',
          width: 9,
          bend: 199,
          grow: k.hold(t, 0.02, 0.48, 0.8, 0.96),
        }) +
        barrier(k, 241, 310, 167) +
        friend(
          k,
          t,
          'fox',
          -78 + 169 * k.ramp(t, 0, 0.17) + 304 * jump + 170 * k.ramp(t, 0.79, 1),
          322,
          153,
          {
            lift: lift * 1.14,
            foot: (44 * lift) / 118,
            mood: 'joy',
            paws: [
              [-100, -129],
              [96, -170],
            ],
            shadow: 1 - lift / 145,
          }
        )
      );
    },
    0.46
  ),
  zasłużyć: scene(
    'sky',
    (k, t) => {
      const win = k.hold(t, 0.14, 0.49, 0.75, 0.97);
      return (
        noteCard(k, 126, 185, 167, 'paper', -8) +
        repeat(3, (i) =>
          k.check(
            168 + i * 4,
            121 + 33 * i,
            14,
            'leaf',
            k.hold(t, i * 0.1, i * 0.1 + 0.12, 0.79, 0.99)
          )
        ) +
        k.arrow(215, 187, 273, 182, { tone: 'blue', width: 9, grow: win }) +
        k.at(355, 172, medal(k, 0, 0, 78), { angle: 7, scale: win })
      );
    },
    0.53
  ),
  przeszkoda: scene(
    'sky',
    (k, t) =>
      k.path('M0 360L172 94H302L480 360Z', 'navy') +
      k.line('M237 340V258M237 218V138', 'paper', 11) +
      tinyHouse(k, 241, 73, 118) +
      barrier(k, 238, 291, 275) +
      k.oval(238, 164, 50, 50, 'red') +
      panel(k, 238, 164, 65, 17, 'paper', 7) +
      both((s) => k.burst(236 + s * 106, 151, 38, k.span(t, 0.2, 0.7), { tone: 'gold', count: 6 }))
  ),
  zdolny: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'bunny', 222, 337, 237, {
        mood: 'joy',
        paws: [
          [-61, -85 + 9 * k.swing(t, 5)],
          [60, -85 - 11 * k.swing(t, 5)],
        ],
      }) +
      keys(k, 222, 279, 270) +
      both((s) => k.oval(222 + 47 * s, 251 + s * 7 * k.swing(t, 5), 17, 14, 'cream')) +
      k.note(367, 85 + 14 * k.swing(t, 2), 39, 'plum', true) +
      k.note(82, 153 + 15 * k.swing(t, 3), 34, 'coral') +
      star(k, 389, 164, 21, 'gold', 34 * k.swing(t))
  ),
  spełnić: scene(
    'sky',
    (k, t) => {
      const grant = k.hold(t, 0.16, 0.59, 0.74, 0.99);
      return (
        friend(k, t, 'bunny', 112, 312, 189, {
          mood: grant > 0.59 ? 'joy' : 'wonder',
          look: [1, -1],
          paws: [
            [-62, -91],
            [98, -97],
          ],
        }) +
        friend(k, t, 'bear', 363, 317, 239, {
          mood: 'smile',
          look: [-1, 0],
          paws: [
            [-85, -97],
            [64, -75],
          ],
        }) +
        k.at(154, 75, k.thought(0, 0, 156, 111, gift(k, 0, 9, 65, 'coral'), { to: [-30, 68] }), {
          opacity: 1 - 0.39 * grant,
        }) +
        gift(k, 328 - 98 * grant, 237 - 28 * k.beat(t, 0.14, 0.61), 117, 'coral') +
        k.sparkle(228, 147, 19 * k.beat(t, 0.34, 0.68)) +
        heart(k, 267, 59, 27 * grant)
      );
    },
    0.61
  ),
  'odważyć się': scene(
    'sky',
    (k, t) => {
      const leap = k.span(t, 0.26, 0.59);
      const dive = k.ramp(t, 0.75, 1);
      const x = 136 + 215 * leap;
      return (
        k.sun(380, 74, 32, t) +
        panel(k, 96, 226, 223, 24, 'wood', 6) +
        k.line('M62 243V356M108 243V356', 'navy', 15) +
        k.at(
          0,
          0,
          friend(k, t, 'mouse', x, 212 + 199 * leap - 127 * 4 * leap * (1 - leap), 146, {
            mood: leap > 0.17 ? 'joy' : 'worry',
            lean: leap * 34,
            foot: 11,
            shadow: 0,
            paws: [
              [-101, -146],
              [110, -164],
            ],
          }),
          { opacity: (1 - dive) * k.ramp(t, 0, 0.12) }
        ) +
        k.path('M0 275Q144 248 257 281Q359 319 480 267V360H0Z', 'teal') +
        k.puff(361, 287, 69, k.span(t, 0.49, 0.74))
      );
    },
    0.39
  ),
  postanowić: scene('peach', (k, t) => {
    const choose = k.hold(t, 0.14, 0.46, 0.7, 0.96);
    return (
      friend(k, t, 'cat', 117, 319, 226, {
        mood: choose > 0.54 ? 'proud' : 'think',
        look: [1, 0],
        head: 5 * choose,
      }) +
      k.thought(333, 113, 228, 151, k.clock(0, 0, 56, { time: 7 }), { to: [185, 186] }) +
      k.check(333, 259, 54, 'leaf', choose)
    );
  }),
};
