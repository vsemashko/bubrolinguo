import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, cup, drop, flower, gift, heart, medal, sparkles, star, waves } from './props.mjs';
import {
  cake,
  donut,
  frame,
  key,
  lock,
  noteCard,
  theatre,
  tinyHouse,
  umbrella,
} from './objects.mjs';
import { blanket, pillow } from './medical.mjs';

// Ends of a tiny storm cloud, and its three separate lobes.
export function storm(k, x, y, w = 170, tone = 'navy') {
  return place(
    k,
    x,
    y,
    w / 160,
    k.path(
      'M-51 26C-96 24-89-32-53-27C-42-67 3-66 16-36C52-55 72-28 63-14C92-5 80 30 55 27Z',
      tone
    ) + k.line('M-40-28Q-28-50-8-44', '#dfd8f6', 7, 0.5)
  );
}

export function nervous(k, t, kind, x, y, h, extra = {}) {
  const tremble = 3 * k.swing(t, 10);
  return (
    friend(k, t, kind, x + tremble, y, h, {
      mood: 'worry',
      head: tremble,
      paws: [
        [-14, -103],
        [14, -103],
      ],
      ...extra,
    }) +
    drop(
      k,
      x - 0.31 * h,
      y - 0.69 * h + 43 * k.ramp(t, 0.27, 0.63),
      h * 0.047 * k.hold(t, 0.18, 0.32, 0.63, 0.77)
    )
  );
}

function bedroom(k, t, person) {
  return pillow(k, 197, 143, 305, -5) + person + blanket(k, t, 223, 'plum');
}

export function scissors(k, x, y, open = 0, angle = 0, scale = 1) {
  return place(
    k,
    x,
    y,
    scale,
    both((s) =>
      k.at(
        0,
        0,
        k.path('M-6 10L0-108Q12-107 8 5L4 33L-7 32Z', 'steel') +
          k.line(k.disc(0, 51, 21), s < 0 ? 'blue' : 'teal', 12),
        { angle: s * (14 + 16 * open) }
      )
    ) + k.oval(0, 0, 9, 9, 'navy'),
    angle
  );
}

export const pictures = {
  cierpliwy: scene('mint', (k, t) => {
    const wait = k.hold(t, 0.07, 0.34, 0.76, 0.96);
    return (
      friend(k, t, 'pup', 127, 319, 239, {
        mood: 'smile',
        head: -4,
        look: [1, 0],
        paws: [
          [-13, -64],
          [14, -64],
        ],
      }) +
      k.clock(335, 102, 76, { time: 3 + 1.5 * wait, tone: 'blue' }) +
      k.table(332, 320, 215, 95) +
      cake(k, 328, 190, 115, 0)
    );
  }),
  uparty: scene('butter', (k, t) => {
    const stomp = k.beat(t, 0.19, 0.43) + k.beat(t, 0.5, 0.74);
    return (
      k.arrow(219, 70, 410, 70, { tone: 'blue', width: 18 }) +
      friend(k, t, 'cat', 173, 324, 273, {
        mood: 'angry',
        look: [-1, 0],
        head: -11,
        paws: [
          [16, -75],
          [-13, -80],
        ],
        lift: 11 * stomp,
        lean: -4,
      }) +
      k.arrow(144, 244, 51, 244, {
        tone: 'red',
        width: 12,
        grow: k.hold(t, 0.06, 0.32, 0.72, 0.96),
      }) +
      k.puff(220, 301, 25, k.span(t, 0.41, 0.58))
    );
  }),
  nieśmiały: scene('peach', (k, t) => {
    const peek = k.hold(t, 0.13, 0.45, 0.62, 0.96);
    return (
      friend(k, t, 'bunny', 154 + 94 * peek, 323, 236, {
        mood: 'shy',
        look: [1, 0],
        lean: 7 * peek,
        paws: [
          [-72, -92],
          [30, -160],
        ],
        coat: 'plum',
      }) +
      panel(k, 83, 171, 275, 399, 'wood', 11) +
      panel(k, 59, 160, 262, 391, 'coral', 12) +
      panel(k, 84, 86, 149, 136, 'red', 8) +
      panel(k, 84, 271, 149, 107, 'red', 8) +
      k.oval(184, 198, 23, 23, 'navy') +
      k.oval(179, 193, 21, 21, 'gold') +
      k.oval(173, 184, 6, 6, '#fffada') +
      k.oval(214, 221, 17, 19, 'paper', peek)
    );
  }),
  leniwy: scene('sky', (k, t) => {
    const sway = k.swing(t);
    return (
      k.sun(371, 62, 31, t) +
      k.line('M24-16L41 372M454-6L443 366', 'wood', 29) +
      k.at(
        240,
        175,
        k.path('M-210-103Q-19 31 204-100Q25 233-210-103Z', 'teal') +
          k.at(
            -27,
            -24,
            k.oval(71, 24, 76, 45, 'teal') +
              place(k, -41, -13, 0.64, portrait(k, t, 'cat', { mood: 'sleep' }), -42),
            { angle: 7 }
          ) +
          k.path('M-211-103Q0 148 211-103Q29 289-211-103Z', 'coral') +
          k.line('M-167-41Q-5 133 170-42', '#ffd88e', 9),
        { angle: 2.6 * sway }
      ) +
      k.zzz(153, 101, t, { size: 24, tone: 'blue' })
    );
  }),
  szczery: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'pup', 161, 336, 295, {
        look: [1, 0],
        mood: 'talk',
        paws: [
          [-7, -87],
          [93, -114],
        ],
        hold: heart(k, 0, -85, 41),
      }) +
      k.speech(361, 99, 170, 132, heart(k, 0, 0, 40 + 5 * k.swing(t, 2)), { to: [250, 178] }) +
      k.sparkle(405, 64, 17 * k.beat(t, 0.27, 0.62))
  ),
  zazdrosny: scene('lilac', (k, t) => {
    const want = k.hold(t, 0.16, 0.37, 0.66, 0.92);
    return (
      friend(k, t, 'cat', 105, 315, 212, {
        mood: 'jealous',
        look: [1, 0],
        head: 5 * want,
        paws: [
          [16, -72],
          [-14, -75],
        ],
      }) +
      friend(k, t, 'bear', 358, 316, 230, {
        mood: 'joy',
        coat: 'blue',
        paws: [
          [-60, -78],
          [60, -78],
        ],
        hold: medal(k, 0, -70, 33),
      }) +
      k.thought(160, 73, 161, 106, medal(k, 0, -5, 28), { to: [169, 134] }) +
      k.arrow(182, 189, 304, 237, { tone: 'plum', bend: 7, width: 8, grow: want })
    );
  }),
  dumny: scene('butter', (k, t) => {
    const pride = k.beat(t, 0.1, 0.72);
    return (
      panel(k, 335, 168, 195, 265, 'wood') +
      panel(k, 334, 165, 169, 244, '#edaf68', 6) +
      k.line('M334 47V287', '#ad6435', 5) +
      both((s) => k.oval(334 + 16 * s, 171, 8, 8, 'navy')) +
      friend(k, t, 'pup', 147, 316, 252, {
        mood: 'proud',
        head: -9,
        lean: -4,
        paws: [
          [-59, -59],
          [112, -84 - 37 * pride],
        ],
      }) +
      medal(k, 144, 250, 27, 6) +
      sparkles(k, t, 335, 90, 54)
    );
  }),
  'martwić się': scene(
    'lilac',
    (k, t) =>
      nervous(k, t, 'fox', 178, 326, 285, { look: [1, -1] }) +
      k.thought(366, 91, 178, 129, k.clock(0, 0, 49, { time: 11.5 + 0.12 * k.swing(t) }), {
        to: [251, 139],
      }) +
      k.phone(349, 257, 131, { screen: k.question(0, 2, 18, 'coral'), angle: 9 * k.swing(t, 4) })
  ),
  'denerwować się': scene(
    'dusk',
    (k, t) =>
      theatre(k, t) +
      nervous(k, t, 'cat', 149, 326, 244, { coat: 'navy' }) +
      k.line('M323 324V180L287 143', 'navy', 10) +
      k.oval(323, 324, 47, 10, 'navy') +
      k.at(
        281,
        144,
        panel(k, 0, 0, 81, 39, 'navy', 18) +
          k.oval(-29, 0, 28, 29, 'steel') +
          k.line('M-50 0H-11M-32-22V21', '#828b9e', 5),
        { angle: 10 }
      ) +
      k.note(360, 96 + 11 * k.swing(t), 23, 'gold', true)
  ),
  'nudzić się': scene('sky', (k, t) => {
    const tilt = 0.6 + 0.4 * k.swing(t);
    return (
      k.clock(375, 81, 48, { time: 4.71 + 0.04 * k.swing(t), tone: 'teal' }) +
      friend(k, t, 'bear', 187, 368, 316, {
        mood: 'bored',
        look: [1, -1],
        head: -13 * tilt,
        paws: [
          [-54, -153],
          [67, -85],
        ],
      }) +
      k.table(236, 366, 481, 92) +
      noteCard(k, 296, 297, 77, 'cream', -78) +
      k.line('M375 318L431 282', 'blue', 9)
    );
  }),
  zaskoczyć: scene(
    'rose',
    (k, t) => {
      const up = k.hold(t, 0.18, 0.34, 0.65, 0.85);
      return (
        friend(k, t, 'fox', 124, 314, 232, {
          mood: up > 0.3 ? 'gasp' : 'smile',
          head: -10 * up,
          paws: [
            [-58, -86 - 68 * up],
            [77, -90 - 69 * up],
          ],
          lift: 18 * up,
          look: [1, 0],
        }) +
        k.at(332, 339 - 171 * up, cake(k, 0, 0, 173, 0.83 + 0.16 * k.swing(t, 5)), {
          opacity: up,
        }) +
        k.at(326, 269, gift(k, 0, 0, 167, 'plum', 0.2 * up), { opacity: 1 - up }) +
        k.burst(332, 146, 91, k.span(t, 0.19, 0.51), {
          tone: 'coral',
          from: -0.38,
          to: 0.39,
          count: 8,
        }) +
        k.exclaim(240, 69, 32 * up)
      );
    },
    0.36
  ),
  tęsknić: scene('dusk', (k, t) => {
    const missing = k.hold(t, 0.13, 0.41, 0.75, 0.94);
    return (
      friend(k, t, 'mouse', 154, 336, 261, {
        mood: 'sad',
        look: [1, -1],
        head: -6,
        paws: [
          [-31, -76],
          [21, -87],
        ],
      }) +
      k.thought(
        347,
        104,
        218,
        162,
        place(k, 0, 0, 0.72, portrait(k, t, 'bear', { accessory: 'bow' })),
        { to: [213, 185] }
      ) +
      frame(
        k,
        287,
        278,
        108,
        place(k, 0, 0, 0.47, portrait(k, t, 'bear', { accessory: 'bow' })),
        10
      ) +
      heart(k, 186, 248, 32 * missing)
    );
  }),
  żałować: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'pup', 185, 323, 276, {
        mood: 'cry',
        head: -5,
        look: [1, 1],
        paws: [
          [-51, -88],
          [96, -79],
        ],
        hat: k.path('M-53-46Q-52-126-11-105L-1-58L23-91L35-52Z', 'wood'),
      }) +
      scissors(k, 328, 211, 0.51 + 0.38 * k.swing(t, 2), 33, 0.9) +
      k.line('M303 306q18 24 31 6t27 3M383 303q-6-16 13-21', 'wood', 9)
  ),
  wada: scene(
    'sky',
    (k, t) =>
      tinyHouse(k, 243, 210, 270, 'coral') +
      k.line('M289 155L260 192L294 220L260 250L271 302', '#78433c', 7) +
      k.oval(342, 104, 58, 58, 'red') +
      k.line('M314 104h55', 'paper', 16) +
      k.arrow(158, 57, 253, 165, {
        tone: 'red',
        width: 11,
        bend: 17,
        grow: k.hold(t, 0.1, 0.4, 0.72, 0.98),
      })
  ),
  zaleta: scene(
    'mint',
    (k, t) => {
      const climb = k.hold(t, 0.09, 0.63, 0.77, 0.99);
      const step = 3 * climb;
      const jump = Math.abs(Math.sin(Math.PI * step));
      return (
        k.path('M-3 317H65V279H129V241H193V203H258V165H332V124H482V360H-3Z', 'teal') +
        repeat(5, (i) => k.line(k.d`M${65 + 64 * i} ${279 - 38 * i}h60`, '#edffde', 6)) +
        friend(k, t, 'fox', 95 + 65 * step, 277 - 38 * step, 144, {
          mood: 'joy',
          foot: 23 * k.swing(t, 5),
          lift: 21 * jump,
          head: 5,
          look: [1, 0],
        }) +
        k.at(391, 73, k.oval(0, 0, 45, 45, 'leaf') + k.line('M-23 0H23M0-23V23', 'paper', 11), {
          scale: 0.87 + 0.13 * climb,
        }) +
        k.arrow(79, 170, 170, 71, {
          width: 11,
          tone: 'pine',
          bend: 7,
          grow: k.hold(t, 0.16, 0.51, 0.79, 1),
        })
      );
    },
    0.42
  ),
  zaufanie: scene('peach', (k, t) => {
    const handOver = k.hold(t, 0.05, 0.48, 0.69, 0.96);
    return (
      friend(k, t, 'cat', 106, 317, 226, {
        look: [1, 0],
        paws: [
          [-60, -64],
          [114, -121],
        ],
      }) +
      friend(k, t, 'pup', 368, 317, 231, {
        look: [-1, 0],
        paws: [
          [-119, -117],
          [61, -73],
        ],
      }) +
      key(k, 217 + 50 * handOver, 211 - 29 * k.beat(t, 0.1, 0.43), 120, -23 + 37 * handOver) +
      lock(k, 246, 82, 85, handOver, 'coral')
    );
  }),
  radość: scene(
    'butter',
    (k, t) => {
      const hop = 44 * k.beat(t, 0.12, 0.63);
      return (
        friend(k, t, 'bunny', 237, 324, 224, {
          mood: 'joy',
          lift: hop,
          paws: [
            [-118, -182],
            [118, -182],
          ],
          foot: 23,
        }) +
        both((s) =>
          k.note(236 + 158 * s, 119 + 18 * k.swing(t, 2, s / 4), 31, s < 0 ? 'blue' : 'plum', s > 0)
        ) +
        both((s) => star(k, 238 + s * 179, 242 + 24 * k.swing(t, 2), 25, 'coral', 25 * s))
      );
    },
    0.385
  ),
  strach: scene('night', (k, t) => {
    const pulse = 3 * k.swing(t, 8);
    return (
      k.at(
        343,
        121,
        k.path(
          'M-75 83Q-101-66-27-82L0-56L47-81Q97-32 89 87Q54 51 24 87Q-27 56-75 83Z',
          '#241e48'
        ) + both((s) => k.oval(s * 34, -7, 21, 13, 'gold') + k.oval(34 * s, -7, 6, 12, 'navy')),
        { angle: pulse }
      ) +
      friend(k, t, 'mouse', 149, 330, 246, {
        mood: 'scared',
        paws: [
          [-33, -148],
          [32, -148],
        ],
        look: [1, -1],
        lean: -4 + 0.5 * pulse,
      }) +
      drop(k, 52, 115 + 6 * pulse, 12)
    );
  }),
  'przestraszyć się': scene(
    'mint',
    (k, t) => {
      const jump = k.hold(t, 0.15, 0.28, 0.55, 0.89);
      return (
        friend(k, t, 'cat', 154 - 32 * jump, 323, 208, {
          mood: jump > 0.5 ? 'gasp' : 'smile',
          lift: 97 * jump,
          head: -9 * jump,
          look: [1, 1],
          paws: [
            [-92, -98 - 69 * jump],
            [92, -98 - 69 * jump],
          ],
        }) +
        k.at(
          420 - 94 * jump,
          261,
          k.line('M0 5C-120-207-144-12-114 29', 'navy', 14) +
            panel(k, -111, 32, 89, 23, 'navy') +
            panel(k, 0, 0, 159, 93, 'coral', 45) +
            k.oval(18, 33, 33, 33, 'navy') +
            k.oval(18, 33, 23, 23, 'steel') +
            k.line('M-36-8h19M-36 5h19', 'wine', 6)
        ) +
        k.exclaim(199, 61, 23 * jump)
      );
    },
    0.38
  ),
  złość: scene(
    'rose',
    (k, t) => {
      const kick = k.beat(t, 0.22, 0.5);
      return (
        friend(k, t, 'bear', 136, 319, 249, {
          mood: 'angry',
          lean: -4 * kick,
          foot: 23 * kick,
          look: [1, 1],
        }) +
        k.at(
          307 + 59 * kick,
          238 - 17 * kick,
          k.line('M-23-54V-79H23V-54', 'navy', 10) +
            panel(k, 0, 0, 148, 125, 'teal', 18) +
            both((s) => k.line(k.d`M${s * 44}-56v110`, 'cream', 13)),
          { angle: 19 * kick }
        ) +
        bolt(k, 267, 95, 90, -18) +
        k.burst(224, 287, 45, k.span(t, 0.21, 0.47), { tone: 'coral' })
      );
    },
    0.29
  ),
  wściekły: scene('peach', (k, t) => {
    const shake = 5 * k.swing(t, 9);
    return (
      friend(k, t, 'fox', 236 + shake, 325, 293, {
        mood: 'fury',
        paws: [
          [-87, -101 + 3 * shake],
          [88, -92 - 3 * shake],
        ],
        head: shake,
      }) +
      both(
        (s) =>
          k.puff(240 + s * 136, 122, 50, (2 * t + 0.25 * s + 1) % 1, {
            opacity: 0.9 * k.ramp((2 * t + 0.25 * s + 1) % 1, 0, 0.1),
          }) + bolt(k, 240 + s * 164, 85 + shake, 72, s * 19)
      )
    );
  }),
  ulga: scene('mint', (k, t) => {
    const safe = k.hold(t, 0.15, 0.4, 0.79, 0.96);
    return (
      friend(k, t, 'pup', 187, 326, 295, {
        mood: safe > 0.6 ? 'calm' : 'worry',
        head: -8 * safe,
        paws: [
          [-29, -88],
          [58, -64],
        ],
        coat: 'teal',
      }) +
      repeat(3, (i) =>
        k.at(247 + 68 * safe, 183 + 16 * i, k.line('M0 0q24 9 50 0', '#fffefa', 6), {
          opacity: safe,
        })
      ) +
      k.at(361, 100, k.oval(0, 0, 66, 66, 'paper') + k.check(0, 0, 45, 'leaf', safe)) +
      drop(k, 97, 96 + 58 * safe, 15 * (1 - safe))
    );
  }),
  nadzieja: scene(
    'sky',
    (k, t) => {
      const grow = k.hold(t, 0.14, 0.52, 0.77, 0.99);
      return (
        k.sun(350, 72, 33, t) +
        friend(k, t, 'bear', 131, 319, 226, {
          look: [1, 1],
          paws: [
            [-68, -64],
            [92, -100],
          ],
          accessory: 'glasses',
        }) +
        k.oval(323, 306, 96, 24, 'wood') +
        k.at(315, 306, flower(k, t, 0, 0, 162, 'pink'), { scale: 0.16 + 0.84 * grow }) +
        heart(k, 233, 163 - 78 * grow, 27 * grow)
      );
    },
    0.57
  ),
  rozczarowanie: scene(
    'lilac',
    (k, t) => {
      const open = k.hold(t, 0.08, 0.4, 0.66, 0.97);
      return (
        friend(k, t, 'bunny', 147, 317, 239, {
          mood: open > 0.6 ? 'sad' : 'smile',
          head: 12 * open,
          look: [1, 1],
        }) +
        gift(k, 325, 241, 147, 'blue', 0.71 * open) +
        k.at(321, 168, k.puff(0, 0, 29, k.span(t, 0.24, 0.62)), { opacity: open }) +
        k.at(259, 65, k.oval(0, 0, 48, 44, 'paper') + k.cross(0, 0, 33, 'coral'), { scale: open })
      );
    },
    0.52
  ),
  zachwyt: scene('dusk', (k, t) => {
    const light = 0.93 + 0.13 * k.swing(t, 3);
    return (
      friend(k, t, 'pup', 244, 333, 323, {
        mood: 'gasp',
        extra: both((s) => star(k, 34 * s, -3, 20 * light)),
        paws: [
          [-66, -155],
          [66, -155],
        ],
      }) +
      sparkles(k, t, 239, 177, 140) +
      both((s) => star(k, 242 + s * 163, 111, 30 * light, 'gold', s * 17))
    );
  }),
  'wzruszyć się': scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bear', 190, 352, 315, {
        mood: 'smile',
        head: -5,
        paws: [
          [-29, -91],
          [23, -94],
        ],
        hold: heart(k, 0, -94, 32, 'red'),
        extra: drop(
          k,
          38,
          12 + 29 * k.ramp(t, 0.3, 0.72),
          10 * k.hold(t, 0.16, 0.32, 0.64, 0.84),
          'sky'
        ),
      }) + k.thought(370, 104, 161, 131, heart(k, 0, 0, 37), { to: [287, 176] })
  ),
  wdzięczny: scene(
    'mint',
    (k, t) => {
      const nod = k.beat(t, 0.21, 0.6);
      return (
        friend(k, t, 'mouse', 111, 305, 220, {
          look: [1, 0],
          paws: [
            [-58, -76],
            [144, -113],
          ],
        }) +
        friend(k, t, 'cat', 365, 320, 228, {
          mood: 'calm',
          head: -10 * nod,
          lean: -9 * nod,
          paws: [
            [-71, -104],
            [-34, -91],
          ],
        }) +
        umbrella(k, 234, 157, 126, 'plum', -7) +
        heart(k, 308, 63, 29 * nod)
      );
    },
    0.38
  ),
  niepokój: scene('dusk', (k, t) => {
    const listen = 0.5 + 0.5 * k.swing(t);
    return (
      k.door(331, 307, 252, { open: 0.18 * listen, tone: 'plum' }) +
      nervous(k, t, 'bear', 130 + 9 * listen, 317, 251, {
        lean: 10 * listen,
        look: [1, 0],
        paws: [
          [-69, -76],
          [83, -187],
        ],
      }) +
      k.question(241, 62, 29 + 4 * listen, 'navy')
    );
  }),
  nastrój: scene('sky', (k, t) => {
    const good = k.hold(t, 0.11, 0.41, 0.75, 0.96);
    return (
      k.at(115, 84, storm(k, 0, 0, 142) + bolt(k, 0, 52, 48, 10, 'orange'), {
        opacity: 1 - good * 0.68,
      }) +
      k.at(357, 81, k.sun(0, 0, 36, t), { opacity: 0.42 + 0.58 * good }) +
      friend(k, t, 'cat', 241, 325, 224, {
        mood: good > 0.6 ? 'joy' : 'sad',
        lean: -8 + 16 * good,
      }) +
      k.at(224, 79, k.arrow(0, 0, 0, -45, { tone: 'coral', width: 10 }), {
        angle: -71 + 141 * good,
      })
    );
  }),
  'cieszyć się': scene('butter', (k, t) => {
    const home = k.hold(t, 0.09, 0.39, 0.74, 0.98);
    return (
      k.door(329, 305, 242, {
        open: home,
        tone: 'coral',
        inside: friend(k, t, 'cat', 12, -3, 145, { hat: '', mood: 'smile', coat: 'teal' }),
      }) +
      friend(k, t, 'bear', 113, 322, 245, {
        accessory: 'glasses',
        look: [1, 0],
        mood: home > 0.68 ? 'joy' : 'smile',
        paws: [
          [-69 - 36 * home, -73 - 86 * home],
          [69 + 33 * home, -73 - 81 * home],
        ],
        lift: 21 * home,
      }) +
      heart(k, 218, 58, 27 * home)
    );
  }),
  'śmiać się': scene('peach', (k, t) => {
    const laugh = k.swing(t, 5);
    return (
      friend(k, t, 'mouse', 240, 419, 392, {
        mood: 'laugh',
        head: 7 * laugh,
        paws: [
          [-33, -88],
          [32, -94],
        ],
        lift: 6 + 6 * laugh,
      }) +
      both(
        (s) =>
          drop(k, 238 + s * (89 + 17 * laugh), 196 + 11 * laugh, 14, 'blue', -s * 31) +
          waves(k, t, 240 + s * 144, 141, 1.05 + 0.2 * laugh, s < 0 ? 180 : 0, 'orange')
      )
    );
  }),
  uwielbiać: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bunny', 154, 327, 244, {
        mood: 'joy',
        paws: [
          [-62, -78],
          [75, -129],
        ],
        look: [1, 0],
      }) +
      k.thought(343, 123, 238, 162, donut(k, 0, 0, 119, 12 * k.swing(t)), { to: [245, 188] }) +
      repeat(3, (i) =>
        heart(
          k,
          276 + 52 * i,
          276 - 34 * k.swing(t, 2, i / 3),
          22 + 3 * k.swing(t, 2, i / 3),
          'red',
          i * 9 - 9
        )
      )
  ),
  nienawidzić: scene(
    'rose',
    (k, t) => {
      const push = k.hold(t, 0.12, 0.46, 0.7, 0.96);
      return (
        k.at(
          298 + 53 * push,
          178,
          k.solid(k.pill(0, 0, 166, 208, 15), 'paper', 6) +
            panel(k, 0, -80, 168, 53, 'coral', 12) +
            both((s) => panel(k, 45 * s, -104, 17, 45, 'steel', 9)) +
            repeat(21, (i) =>
              panel(
                k,
                ((i % 7) - 3) * 20,
                -22 + 31 * Math.floor(i / 7),
                16,
                26,
                i % 7 ? '#d8cbb5' : 'red',
                4
              )
            ) +
            k.line(k.pill(-60, 9, 23, 106, 5), '#982438', 4) +
            k.cross(33, 70, 23, 'red', push),
          { angle: 12 * push }
        ) +
        friend(k, t, 'pup', 139, 310, 254, {
          mood: 'angry',
          look: [-1, 0],
          head: -9 * push,
          paws: [
            [-54, -94],
            [93 + 39 * push, -103 - 29 * push],
          ],
        }) +
        k.burst(251, 187, 45, k.span(t, 0.35, 0.59), { tone: 'red', count: 6 })
      );
    },
    0.53
  ),
  ciekawość: scene('butter', (k, t) => {
    const peek = k.hold(t, 0.12, 0.44, 0.7, 0.97);
    return (
      panel(k, 322, 176, 224, 274, 'steel', 18) +
      panel(k, 323, 193, 194, 167, 'navy', 15) +
      panel(k, 323, 192, 172, 140, '#9b4c33') +
      repeat(3, (i) => k.oval(258 + 64 * i, 76, 17, 17, 'navy')) +
      k.at(321, 214, cake(k, 0, 0, 114, 0), { sy: 1.04 - 0.42 * peek }) +
      k.at(
        323,
        270,
        panel(k, 0, -82, 196, 165, 'navy', 14) +
          panel(k, 0, -87, 165, 124, '#4a3957') +
          k.line('M-67-149H67', 'steel', 8),
        { sy: 1 - 1.42 * peek }
      ) +
      friend(k, t, 'fox', 91 + 35 * peek, 312, 225, {
        head: 14 * peek,
        lean: 11 * peek,
        mood: 'wonder',
        look: [1, 1],
        paws: [
          [-73, -76],
          [98, -110],
        ],
      }) +
      k.question(127, 52, 29, 'orange')
    );
  }),
  wrażliwy: scene(
    'sky',
    (k, t) =>
      friend(k, t, 'bunny', 210, 334, 260, {
        mood: 'worry',
        head: 3 * k.swing(t, 4),
        paws: [
          [-64, -196],
          [76, -193],
        ],
      }) +
      k.note(394, 119 + 18 * k.swing(t, 3), 34, 'plum', true) +
      waves(k, t, 334, 100, 0.77, 180, 'coral') +
      bolt(k, 127, 81, 67, -53, 'red')
  ),
  odwaga: scene('night', (k, t) => {
    const step = k.hold(t, 0.09, 0.47, 0.75, 0.98);
    return (
      k.moon(98, 66, 29) +
      k.path('M286 318Q296 162 421 76Q475 92 480 126V360H286Z', 'navy') +
      both(
        (s) =>
          k.oval(395 + s * 34, 165, 19, 12, 'gold') + k.oval(395 + s * 34, 165, 5, 11, '#211d37')
      ) +
      friend(k, t, 'mouse', 108 + 81 * step, 311, 201, {
        mood: 'proud',
        lean: 7,
        look: [1, 0],
        paws: [
          [-64, -74],
          [102, -127],
        ],
        foot: 12 * k.swing(t, 4),
      }) +
      k.at(
        178 + 81 * step,
        217,
        k.path('M0-15L189-103V101L0 18Z', '#ffe481', 0.41) +
          panel(k, -9, 0, 76, 28, 'coral') +
          panel(k, 24, 0, 21, 51, 'steel', 5),
        { angle: -16 + 3 * k.swing(t) }
      )
    );
  }),
  'pewność siebie': scene(
    'lilac',
    (k, t) =>
      k.oval(238, 188, 177, 166, 'glow', 0.83) +
      friend(k, t, 'pup', 240, 323, 295, {
        mood: 'proud',
        head: -13,
        lean: -4,
        coat: 'navy',
        paws: [
          [-54, -65],
          [53, -65],
        ],
        hold: k.path('M-42-126Q-144-172-155-29L-53-48Z', 'coral') + star(k, 0, -82, 27),
      }) +
      both((s) => star(k, 234 + s * 166, 139 - 18 * k.swing(t, 2), 19, 'gold', 28 * s))
  ),
  szczęście: scene(
    'night',
    (k, t) =>
      k.moon(388, 66, 35) +
      bedroom(k, t, place(k, 203, 134, 1.07, portrait(k, t, 'cat', { mood: 'joy' }), -9)) +
      heart(k, 208, 235, 42 + 6 * k.swing(t, 3)) +
      cup(k, 372, 278, 107, 'teal') +
      k.steam(369, 236, t, { size: 41 })
  ),
  zadowolony: scene('mint', (k, t) => {
    const ok = k.hold(t, 0.08, 0.39, 0.72, 0.97);
    return (
      friend(k, t, 'cat', 163, 317, 283, {
        mood: 'calm',
        head: -8 * ok,
        coat: 'teal',
        paws: [
          [-53, -71],
          [96, -99],
        ],
      }) +
      noteCard(k, 327, 172, 161, 'paper', 13 - 8 * ok, k.check(31, 43, 23, 'leaf', ok)) +
      sparkles(k, t, 333, 85, 51)
    );
  }),
};
