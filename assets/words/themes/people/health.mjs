import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, cup, drop, flower, heart, shield, sparkles, star, waves } from './props.mjs';
import {
  ambulance,
  bandage,
  blanket,
  capsule,
  clinic,
  cross,
  germ,
  medic,
  medicine,
  paper,
  pillow,
  syringe,
  thermometer,
} from './medical.mjs';

// A cough comes in pairs. A sneeze takes a breath first, then comes in one big burst.
function cough(k, t, kind, concert = false) {
  const first = k.beat(t, 0.22, 0.36);
  const second = k.beat(t, 0.4, 0.56);
  const shake = first + second;
  const sound = concert ? k.note(355, 75, 31, 'plum', true) + k.note(286, 45, 17, 'blue') : '';
  return (
    sound +
    friend(k, t, kind, 167, 335, 307, {
      mood: shake > 0.42 ? 'sneeze' : 'gasp',
      head: 4 + 10 * shake,
      lean: 3 * shake,
      look: [1, 0],
      paws: [
        [-57, -62],
        [60, -148 - 9 * shake],
      ],
      coat: concert ? 'navy' : 'plum',
      hold: concert
        ? k.path('M-29-119L0-108L30-119L28-90L0-102L-29-90Z', 'red')
        : panel(k, 0, -103, 132, 27, 'teal'),
    }) +
    [0.23, 0.41]
      .map((start) => {
        const f = k.span(t, start, start + 0.29);
        return (
          k.puff(233 + 148 * f, 195 - 27 * f, 54, f) + k.puff(249 + 170 * f, 209 + 40 * f, 26, f)
        );
      })
      .join('') +
    waves(k, t, 324, 198, 1.05 + 0.4 * shake, 6, concert ? 'coral' : 'plum')
  );
}

function tissue(k, x, y, w, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 120,
    k.path(
      'M-61-32Q-50-47-21-38Q-9-53 6-33Q42-46 61-28L42 9L63 37L24 42L-3 31L-33 42L-62 35L-45 0Z',
      'paper'
    ) + k.line('M-24-11L-12 17M21-14L14 12M-43 4L-42 10', '#e3c9b0', 5),
    angle
  );
}
function report(k, t) {
  const stamp = k.pop(t, 0.25, 0.48) * (1 - k.ramp(t, 0.83, 0.98));
  return (
    medic(k, t, 114, 311, 247, { look: [1, 0], kind: 'pup', mood: 'talk' }) +
    k.at(
      292,
      173,
      paper(k, 0, 0, 198, 'teal', k.at(0, 0, capsule(k, 42, 61, 62, -30), { scale: stamp })),
      { angle: 7 + 3 * k.swing(t) }
    ) +
    medicine(k, 397, 266, 126, 'coral', 'pill')
  );
}
function knee(k, x, y, w, mark = '') {
  return place(
    k,
    x,
    y,
    w / 290,
    k.path('M-146-121L80-90C150-85 154-7 98 0L42 119L-28 121L-20-26L-148-15Z', '#e7a075') +
      k.path('M-146-121L80-90C147-78 141-17 88-10L26 119L-28 120L-20-34L-146-23Z', '#ffd4a6') +
      k.path('M-147-126L-12-114Q-39-55-23-15L-148-11Z', 'blue') +
      k.line('M-37-110Q-62-49-47-28', 'sky', 7) +
      k.line('M89-7Q69-7 54-22', '#e5a377', 5) +
      mark
  );
}
function scratch(k, x, y, w, scar = false) {
  return place(
    k,
    x,
    y,
    w / 100,
    k.line('M-49 14Q-11 0-5-8Q3-2 48-15', scar ? '#c88068' : '#be3a39', 8) +
      (scar
        ? k.line('M-31-1l6 17M-12-11l7 16M14-15l6 17M32-17l5 13', '#b6655e', 4)
        : k.line('M-31 6L-6-4L25-8', '#ed7160', 4))
  );
}

function clinicLamp(k, t, x, y) {
  return k.at(
    x,
    y,
    k.line('M0-110V-16', 'navy', 17) +
      panel(k, 0, -26, 134, 54, 'teal', 28) +
      k.oval(0, 0, 78, 27, 'navy') +
      k.oval(0, -2, 67, 20, 'gold') +
      repeat(5, (i) => k.oval(23 * (i - 2), -4, 9, 10, '#fffbea')) +
      k.oval(0, 36, 116, 95, 'glow', 0.71 + 0.14 * k.swing(t, 2))
  );
}

export const pictures = {
  przychodnia: scene(
    'mint',
    (k, t) =>
      clinic(k, t, 219, 179, 340) +
      friend(k, t, 'pup', 383 + 12 * k.swing(t), 311, 109, {
        coat: 'plum',
        look: [-1, 0],
        foot: 12 * k.swing(t, 4),
      }) +
      k.plant(48, 306, 96, { sway: k.swing(t) }),
    0.42
  ),

  skierowanie: scene(
    'sky',
    (k, t) =>
      paper(k, 127, 182, 193, 'teal', heart(k, 43, 59, 25), -7) +
      medic(k, t, 361, 310, 209, { look: [-1, 0], kind: 'bear', accessory: 'glasses' }) +
      k.arrow(207, 133, 319, 69, {
        tone: 'blue',
        grow: k.hold(t, 0.12, 0.39, 0.73, 0.96),
        bend: 52,
        width: 12,
      }),
    0.59
  ),
  badanie: scene('lilac', (k, t) => {
    const fill = k.hold(t, 0.08, 0.4, 0.65, 0.95);
    return (
      k.shadow(251, 307, 168) +
      [0, 1, 2]
        .map((i) => {
          const level = [95, 122, 70][i] + (i === 1 ? 32 * fill : 0);
          return k.at(
            143 + 95 * i,
            277,
            k.path('M-33-193V-25C-32 19 32 19 33-25V-193Z', 'paper') +
              k.path(
                k.d`M-26 ${-level}V-24Q-24 0 0 0Q24 0 26-24V${-level}Z`,
                i === 1 ? 'red' : 'wine'
              ) +
              panel(k, 0, -201, 78, 35, i === 1 ? 'blue' : 'teal', 9) +
              k.line('M-18-169V-79', '#ffffff', 8, 0.64) +
              panel(k, 0, -117, 67, 47, 'paper', 5) +
              cross(k, 0, -117, 29, 'teal') +
              k.line('M7-168h16M13-150h10', '#6d6177', 5),
            { angle: i === 1 ? 3 * k.swing(t) : 0 }
          );
        })
        .join('') +
      panel(k, 241, 281, 332, 42, 'blue') +
      k.line('M83 253V197H396V253', 'navy', 13) +
      k.line('M91 210H388', 'sky', 5) +
      k.sparkle(272, 132, 13 * fill)
    );
  }),
  recepta: scene('peach', report),
  lek: scene(
    'mint',
    (k, t) => {
      const lift = k.beat(t, 0.24, 0.57);
      return (
        k.shadow(226, 306, 186) +
        medicine(k, 183, 173, 252, 'teal', 'pill') +
        capsule(k, 323, 259, 145, -28 + lift * 16) +
        capsule(k, 331, 178 - 72 * lift, 119, 33 + 178 * lift, 'blue') +
        k.oval(247, 307, 37, 11, 'steel') +
        k.oval(247, 300, 37, 11, 'paper') +
        k.line('M234 289l20 19', '#cebbad', 4)
      );
    },
    0.36
  ),

  objaw: scene('butter', (k, t) => {
    const hot = k.hold(t, 0.09, 0.29, 0.74, 0.94);
    return (
      friend(k, t, 'bear', 223, 350, 312, { mood: 'sick', head: -6 }) +
      k.speech(361, 83, 164, 115, thermometer(k, 0, 0, 135, hot, -23), { to: [291, 155] }) +
      k.exclaim(71, 162, 28 + 5 * k.swing(t, 3), 'red') +
      drop(k, 143, 128 + 44 * k.ramp(t, 0.23, 0.66), 13 * hot, 'sky', 9)
    );
  }),
  kaszel: scene('rose', (k, t) => cough(k, t, 'cat'), 0.48),
  katar: scene(
    'mint',
    (k, t) => {
      const wipe = k.hold(t, 0.14, 0.32, 0.59, 0.86);
      return (
        friend(k, t, 'bunny', 206, 361, 297, {
          mood: 'worry',
          head: 3 * k.swing(t, 3),
          extra: k.oval(0, 22, 12, 10, 'coral'),
          paws: [
            [-53, -92 - 49 * wipe],
            [51, -92 - 49 * wipe],
          ],
          hold: k.at(
            0,
            -95 - 46 * wipe,
            k.path(
              'M-65-32Q-50-47-21-38Q-9-53 6-33Q42-46 61-28L42 9L63 37L24 42L-3 31L-33 42L-62 35L-45 0Z',
              'sky'
            ) + tissue(k, 0, 4, 112),
            { angle: 4 * k.swing(t, 3) }
          ),
        }) +
        panel(k, 372, 278, 155, 100, 'teal', 15) +
        k.oval(370, 234, 50, 12, 'navy') +
        tissue(k, 367, 211, 89, -10) +
        tissue(k, 71, 307, 91, 21) +
        tissue(k, 124, 310, 59, -18)
      );
    },
    0.42
  ),
  'przeziębić się': scene('sky', (k, t) => {
    const chill = k.hold(t, 0.14, 0.31, 0.74, 0.94);
    return (
      k.snow(t, { count: 27 }) +
      friend(k, t, 'fox', 220 + 5 * chill * k.swing(t, 13), 323, 276, {
        mood: chill > 0.3 ? 'sick' : 'smile',
        head: -7,
        paws: [
          [-32, -84],
          [10, -90],
        ],
        front: k.at(
          0,
          -109,
          k.path('M35 0Q107-43 176-16L168 17Q99-8 36 22Z', 'coral') +
            panel(k, 0, 0, 162, 41, 'red', 19) +
            k.line('M-51-14l5 26M-31-14l4 26M89-12l4 24', '#fff3d4', 9),
          { angle: 3 * k.swing(t, 3) }
        ),
      }) +
      k.line('M67 143q-19 9 0 21t-5 23M381 116q16 13 0 25t0 26', 'blue', 6, chill)
    );
  }),
  zwolnienie: scene('lilac', (k, t) => {
    const step = k.hold(t, 0.09, 0.42, 0.79, 1);
    return (
      paper(
        k,
        157,
        171,
        210,
        'coral',
        k.oval(38, 63, 26, 26, 'teal') + k.check(38, 63, 18, 'paper'),
        -8
      ) +
      k.at(
        335,
        184,
        panel(k, 0, 0, 193, 142, 'paper', 17) +
          panel(k, 0, -57, 194, 44, 'blue', 12) +
          repeat(
            5,
            (i) =>
              panel(k, 33 * i - 66, -58, 10, 35, 'navy', 5) +
              panel(k, 33 * i - 66, 0, 26, 26, 'steel', 5) +
              panel(k, 33 * i - 66, 38, 26, 26, 'steel', 5)
          ) +
          k.line(k.d`M-73 1h${145 * step}`, 'coral', 15)
      ) +
      cup(k, 316, 280, 96, 'coral') +
      k.steam(318, 241, t, { size: 35 })
    );
  }),
  wyzdrowieć: scene(
    'sky',
    (k, t) => {
      const well = k.hold(t, 0.15, 0.32, 0.75, 0.93);
      return (
        k.sun(383, 71, 32, t) +
        pillow(k, 241, 212, 287) +
        friend(k, t, 'cat', 242, 398, 278, {
          mood: well > 0.4 ? 'joy' : 'sick',
          lift: 59 * well,
          paws: [
            [-77 - 32 * well, -98 - 94 * well],
            [82 + 31 * well, -98 - 102 * well],
          ],
        }) +
        blanket(k, t, 252, 'teal') +
        k.burst(238, 157, 114, k.span(t, 0.23, 0.54), {
          tone: 'orange',
          from: 0.11,
          to: 0.88,
          count: 7,
          width: 6,
        }) +
        k.check(75, 90, 44, 'leaf', well)
      );
    },
    0.39
  ),
  ból: scene('lilac', (k, t) => {
    const pulse = 0.85 + 0.13 * k.swing(t, 3, 0.25);
    return (
      friend(k, t, 'pup', 238, 330, 289, {
        mood: 'pain',
        lean: 1.6 * k.swing(t, 3),
        paws: [
          [-78, -206],
          [78, -206],
        ],
      }) +
      bolt(k, 76, 108, 111 * pulse, -38) +
      bolt(k, 396, 113, 106 * pulse, 44) +
      bolt(k, 243, 49, 59 * pulse, 10)
    );
  }),
  karetka: scene(
    'sky',
    (k, t) =>
      k.shadow(229, 286, 201) +
      ambulance(k, t, 238 + 20 * k.swing(t), 172 + 3 * k.swing(t, 6), 361) +
      k.motion(73, 196, 46, { tone: 'blue' }) +
      k.line('M29 311H122M159 311H225M300 311H454', '#fffcec', 8),
    0.48
  ),
  uczulenie: scene(
    'butter',
    (k, t) => {
      const sneeze = k.beat(t, 0.29, 0.5);
      return (
        flower(k, t, 356, 307, 196, 'coral', 8) +
        repeat(7, (i) =>
          k.oval(
            311 - 17 * k.swing(t, 1, i / 7) - i * 9,
            117 + 9 * i + 15 * k.swing(t, 2, i / 6),
            5,
            5,
            'orange'
          )
        ) +
        friend(k, t, 'mouse', 154, 336, 254, {
          mood: sneeze > 0.4 ? 'sneeze' : 'sick',
          head: 14 * sneeze,
          look: [1, 0],
          paws: [
            [-67, -76],
            [47, -146],
          ],
          extra: k.oval(0, 22, 17, 14, 'red') + k.oval(-5, 17, 4, 3, '#ffb497'),
        }) +
        k.puff(223 + 71 * k.span(t, 0.35, 0.56), 182, 38, k.span(t, 0.35, 0.59))
      );
    },
    0.46
  ),
  ciśnienie: scene('peach', (k, t) => {
    const angle = -54 + 76 * k.hold(t, 0.12, 0.45, 0.65, 0.91) + 7 * k.swing(t, 5);
    return (
      k.shadow(234, 296, 187) +
      k.line(
        'M190 219C131 329 24 255 57 170C94 92 182 238 319 194C471 150 413 301 336 285',
        'navy',
        14
      ) +
      k.oval(185, 143, 111, 111, 'navy') +
      k.oval(182, 140, 96, 96, 'paper') +
      repeat(13, (i) =>
        k.at(182, 140, k.line('M0-73V-84', i > 9 ? 'coral' : 'navy', 6), { angle: i * 20 - 120 })
      ) +
      k.at(182, 140, k.path('M-9 0L0-76L8 4Z', 'red'), { angle }) +
      k.oval(182, 140, 13, 13, 'navy') +
      heart(k, 182, 193, 23, 'red') +
      k.at(
        348,
        216,
        panel(k, 0, -65, 38, 67, 'steel', 8) +
          k.path('M-51 8C-51-68 48-80 51 9C54 95-51 95-51 8Z', 'teal') +
          k.line('M-31 5Q-32-14-19-24', '#c8ffee', 9),
        { angle: 17, sx: 1 - 0.15 * k.beat(t, 0.26, 0.48) }
      )
    );
  }),
  zastrzyk: scene(
    'mint',
    (k, t) => {
      const press = k.hold(t, 0.31, 0.57, 0.71, 0.91);
      return (
        k.shadow(244, 302, 159) +
        syringe(k, 247, 162, 363, press, -33) +
        drop(k, 89, 255 + 51 * press, 10 * k.hold(t, 0.24, 0.38, 0.55, 0.72), 'blue')
      );
    },
    0.39
  ),
  plaster: scene(
    'sky',
    (k, t) => {
      const stamp = k.pop(t, 0.27, 0.52) * (1 - k.ramp(t, 0.85, 0.99));
      return (
        k.shadow(228, 279, 155) +
        k.at(239, 178, bandage(k, 0, 0, 342) + k.at(0, 0, heart(k, 0, 0, 30), { scale: stamp }), {
          angle: -24 + 3 * k.swing(t),
        }) +
        k.burst(239, 177, 106, k.span(t, 0.25, 0.56), { tone: 'coral' })
      );
    },
    0.47
  ),
  siniak: scene(
    'peach',
    (k, t) =>
      knee(
        k,
        226,
        183,
        422,
        k.oval(79, -56, 36, 27, '#b17f90', 0.71) +
          k.oval(81, -54, 28, 21, 'plum', 0.87) +
          k.oval(72, -58, 12, 8, '#895182', 0.7)
      ) +
      bolt(k, 408, 62, 43 + 12 * k.swing(t, 3), 38, 'plum') +
      bolt(k, 436, 108, 35, 65, 'plum')
  ),
  'skaleczyć się': scene('butter', (k, t) => {
    const cut = k.hold(t, 0.21, 0.32, 0.73, 0.91);
    return (
      k.hand(190 - 18 * cut, 144 + 21 * cut, 186, { whose: 'szarlotka', angle: 23 }) +
      k.at(
        292 + 41 * cut,
        124 - 4 * cut,
        k.solid(k.pill(0, 0, 222, 141, 7), 'paper', 6) +
          heart(k, 0, -13, 41) +
          k.line('M-59 39H-11M8 39H65', '#ddbda2', 6),
        { angle: 7 + 12 * cut }
      ) +
      k.at(
        180,
        184,
        scratch(k, 0, 0, 45) + drop(k, 20, 19, 8, 'coral') + bolt(k, -42, -21, 49, -49),
        { scale: cut }
      )
    );
  }),
  zemdleć: scene('mint', (k, t) => {
    const faint = k.hold(t, 0.22, 0.42, 0.68, 0.88);
    return (
      k.shadow(225, 315, 166, faint) +
      friend(k, t, 'bear', 149 - 48 * faint, 306 - 28 * faint, 257, {
        mood: faint > 0.3 ? 'sleep' : 'wow',
        lean: 77 * faint,
        shadow: 1 - faint,
        accessory: 'glasses',
      }) +
      repeat(4, (i) =>
        star(
          k,
          151 + 139 * faint + 81 * k.swing(t, 2, i / 4),
          58 + 76 * faint + 19 * k.swing(t, 2, 0.25 + i / 4),
          15 + i * 2,
          'gold',
          i * 35 + 360 * t
        )
      )
    );
  }),
  schudnąć: scene('lilac', (k, t) => {
    const moved = k.hold(t, 0.08, 0.41, 0.72, 0.96);
    return (
      k.shadow(238, 307, 171) +
      k.solid(k.pill(221, 187, 317, 251, 43), 'teal', 13) +
      k.oval(219, 121, 78, 62, '#297d86') +
      k.oval(219, 120, 71, 54, 'paper') +
      repeat(9, (i) => k.at(219, 135, k.line('M0-46V-58', 'navy', 5), { angle: i * 17 - 68 })) +
      k.at(219, 134, k.line('M0 0V-49', 'red', 6), { angle: 35 - 67 * moved }) +
      k.oval(219, 134, 9, 9, 'navy') +
      both((s) =>
        k.at(
          219 + 62 * s,
          231,
          k.oval(0, 18, 22, 32, '#d3fde2') +
            k.oval(0, -19, 29, 25, '#d3fde2') +
            repeat(5, (i) =>
              k.oval((-23 + i * 12) * s, -49 + 3 * i, 6 - 0.8 * i, 8 - 0.65 * i, '#d3fde2')
            ),
          { angle: s * 12 }
        )
      ) +
      k.arrow(411, 89, 411, 235, { grow: moved, tone: 'leaf', width: 15 })
    );
  }),
  pogotowie: scene(
    'butter',
    (k, t) =>
      k.phone(138, 181, 279, {
        screen:
          k.write('112', 0, -35, 47, 'navy') +
          k.oval(0, 44, 36, 36, 'teal') +
          cross(k, 0, 44, 48, 'paper'),
        angle: -8,
      }) +
      waves(k, t, 239, 111, 1, -17) +
      k.shadow(329, 278, 113) +
      ambulance(k, t, 341 + 8 * k.swing(t), 224, 212)
  ),
  zabieg: scene(
    'mint',
    (k, t) => {
      // The nurse settles a clean dressing under the paw and presses it down.
      const press = k.hold(t, 0.12, 0.48, 0.72, 0.95);
      const y = 170 + 70 * press;
      return (
        k.shadow(252, 314, 162) +
        medic(k, t, 137, 313, 259, {
          nurse: true,
          kind: 'bear',
          look: [1, 1],
          paws: [
            [-57, -77],
            [106, (y - 320) / 0.86],
          ],
        }) +
        k.at(
          331,
          271,
          k.path(
            'M-42-34H159V43H-44C-74 47-105 32-112 9Q-117-25-88-28Q-89-49-69-51Q-56-53-42-34Z',
            '#df8c4a'
          ) +
            k.path(
              'M-42-35H158V35H-43C-72 38-105 29-112 6Q-116-24-87-27Q-89-49-69-51Q-57-52-42-35Z',
              '#ffd39c'
            ) +
            k.line('M-111 2L-90 3M-105 17L-87 18M-87-27Q-76-17-63-22', '#d18b59', 4) +
            panel(k, 119, 1, 147, 90, 'plum', 18) +
            panel(k, 50, 1, 25, 97, 'navy', 10) +
            k.oval(-26, -13, 15, 12, '#ef8b79')
        ) +
        k.at(298, y + 2, bandage(k, 0, 0, 117, 0, 'paper') + cross(k, 0, 0, 28, 'teal'), {
          angle: 8 * (1 - press),
        }) +
        k.oval(242, y - 3, 17, 14, 'wood') +
        k.sparkle(344, 203, 19 * k.beat(t, 0.46, 0.84))
      );
    },
    0.55
  ),
  operacja: scene(
    'sky',
    (k, t) =>
      clinicLamp(k, t, 272, 60) +
      medic(k, t, 131, 295, 243, {
        kind: 'mouse',
        extra: panel(k, 0, 42, 110, 55, 'sky', 16) + k.line('M-44 35H44M-44 50H44', '#fffefa', 4),
        head: 7 * k.swing(t, 2),
        look: [1, 1],
      }) +
      pillow(k, 351, 258, 198, 5) +
      k.at(349, 233, portrait(k, t, 'pup', { mood: 'sleep' }), { scale: 0.72, angle: 12 }) +
      k.path('M31 252Q93 201 189 231Q267 207 320 268L391 282V312H31Z', 'teal') +
      panel(k, 236, 313, 432, 32, 'navy') +
      k.line('M59 307H379', '#7183ae', 6) +
      k.at(
        391,
        128,
        panel(k, 0, 0, 133, 84, 'navy') +
          panel(k, 0, 0, 115, 67, '#17324a') +
          k.line(
            k.d`M-49 5h22l8-10l11 12L4 ${-21 - 9 * k.swing(t, 5)}l12 46l11-18h22`,
            '#9bffcc',
            5
          )
      )
  ),
  szczepienie: scene('sky', (k, t) => {
    const safe = k.hold(t, 0.28, 0.49, 0.8, 0.98);
    return (
      shield(k, 280, 174, 231, 'leaf', k.check(0, 0, 42, 'paper', safe)) +
      syringe(k, 149, 173, 239, 0.3 * safe, -51) +
      germ(k, t, 395 + 33 * safe, 89, 29) +
      germ(k, t, 415 + 19 * safe, 238, 25, 'coral') +
      k.sparkle(315, 72, 17 * safe)
    );
  }),
  gips: scene('peach', (k, t) => {
    const wiggle = k.swing(t, 2);
    return (
      friend(k, t, 'cat', 221, 345, 292, {
        head: 4 * wiggle,
        mood: 'smile',
        paws: [
          [-52, -68],
          [72, -115],
        ],
      }) +
      k.line('M153 222L147 279Q213 319 308 233L279 219', 'blue', 10) +
      k.at(
        241,
        267,
        k.oval(95, -8, 32, 28, 'orange') +
          panel(k, -2, 0, 177, 69, 'paper', 27) +
          repeat(5, (i) => k.line(k.d`M${-66 + 29 * i}-26l5 52`, '#d4cbd0', 3)) +
          heart(k, -29, 1, 16) +
          star(k, 27, -3, 19, 'teal') +
          k.line('M-63 7l12-17M49 10q8-11 19 2', 'plum', 4),
        { angle: -16 + wiggle * 3 }
      )
    );
  }),
  rana: scene(
    'sky',
    (k, t) =>
      knee(k, 204, 182, 397, scratch(k, 76, -59, 64) + drop(k, 70, -31, 10, 'coral')) +
      bandage(k, 379 + 13 * k.swing(t), 231, 164, -54 + 9 * k.swing(t, 2))
  ),
  blizna: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'bear', 188, 420, 408, { mood: 'think', head: -4, look: [1, 1] }) +
      scratch(k, 236, 227, 71, true) +
      k.arrow(403, 202, 293 + 11 * k.swing(t, 2), 229, { tone: 'coral', width: 12, bend: -18 })
  ),
  złamać: scene(
    'lilac',
    (k, t) => {
      const snap = k.hold(t, 0.18, 0.24, 0.76, 0.94);
      return (
        k.shadow(230, 239, 161) +
        both((s) =>
          k.at(
            240 + 31 * s * snap,
            172,
            k.path('M0-26H154V26H0L13 12L1 3L17-13Z', 'gold') +
              k.path('M0-26L27-18L11-4L25 7L13 16L22 26H0L13 12L1 3L17-13Z', '#ffe8bd') +
              k.line('M31-14H144', '#fffbbe', 6) +
              k.line('M31 17H144', '#b86a29', 8) +
              (s > 0
                ? panel(k, 152, 0, 29, 55, 'steel', 5) + panel(k, 169, 0, 22, 51, 'coral', 6)
                : k.path('M154-26L190 0L154 26Z', 'cream') + k.path('M178-8L190 0L178 8Z', 'navy')),
            { sx: s, angle: s * 20 * snap }
          )
        ) +
        bolt(k, 238, 101, 64 * snap, 18) +
        k.burst(239, 170, 54, k.span(t, 0.18, 0.44), { tone: 'orange' })
      );
    },
    0.32
  ),
  'zarazić się': scene('peach', (k, t) => {
    const puff = k.span(t, 0.24, 0.65);
    const sick = k.hold(t, 0.55, 0.69, 0.82, 1);
    return (
      friend(k, t, 'cat', 103, 307, 226, {
        mood: 'sick',
        head: k.beat(t, 0.22, 0.34) * 16,
        look: [1, 0],
      }) +
      friend(k, t, 'pup', 379, 316, 241, {
        mood: sick > 0.42 ? 'sick' : 'wow',
        look: [-1, 0],
        phase: 0.26,
      }) +
      germ(
        k,
        t,
        169 + 143 * puff,
        175 - 68 * Math.sin(Math.PI * puff),
        31 * k.hold(t, 0.24, 0.33, 0.58, 0.66)
      ) +
      k.arrow(159, 72, 304, 67, {
        grow: k.hold(t, 0.14, 0.39, 0.77, 0.92),
        bend: 38,
        tone: 'plum',
        width: 10,
      }) +
      drop(k, 328, 197, 12 * sick)
    );
  }),
  wysypka: scene('butter', (k, t) => {
    const dots = [
      [64, -72],
      [89, -57],
      [71, -39],
      [56, -55],
      [91, -79],
      [34, -75],
      [35, -43],
      [77, -16],
      [39, -19],
      [16, -61],
      [12, -28],
      [12, 3],
    ];
    return knee(
      k,
      240,
      181,
      429,
      dots
        .map(([x, y], i) => {
          const r = 6 * k.hold(t, i * 0.026, i * 0.026 + 0.12, 0.74, 0.98);
          return k.oval(x, y, r + 3, r + 2, '#ffb3a5') + k.oval(x, y, r, r, '#cf4052');
        })
        .join('')
    );
  }),
  zatrucie: scene('lilac', (k, t) => {
    const sick = 3 * k.swing(t, 8);
    return (
      friend(k, t, 'mouse', 154, 332, 269, {
        mood: 'sick',
        paws: [
          [-24, -68],
          [24, -68],
        ],
        lean: sick,
        coat: 'leaf',
      }) +
      bolt(k, 149, 268, 62, 24) +
      k.thought(
        354,
        115,
        210,
        157,
        k.path('M-48-8L-80-30V28L-48 9Q13 59 64 0Q15-54-48-8Z', 'teal') +
          k.cross(28, -6, 10, 'navy') +
          k.line('M-22-9l-12 21M-8-9l-11 21', '#afe8d5', 5) +
          waves(k, t, 0, -36, 0.46, -90, 'leaf'),
        { to: [217, 182] }
      ) +
      k.exclaim(351, 265, 36, 'coral')
    );
  }),
  maść: scene('mint', (k, t) => {
    const squeeze = k.hold(t, 0.13, 0.46, 0.7, 0.97);
    return (
      k.shadow(239, 291, 171) +
      k.at(
        249,
        161,
        panel(k, -114, 0, 64, 43, 'steel', 8) +
          k.path(
            k.d`M-99-31L-77-58Q19 ${-62 + 24 * squeeze} 133-64V64Q19 ${62 - 24 * squeeze}-77 58L-99 31Z`,
            'paper'
          ) +
          k.path('M74-56L131-64V64L74 57Z', 'teal') +
          panel(k, 133, 0, 17, 139, 'steel', 6) +
          cross(k, -18, 0, 68, 'teal'),
        { angle: -26 }
      ) +
      k.at(110, 235, k.line('M11-7C-51 9-22 41 13 40Q61 38 44 14', 'paper', 26), {
        scale: squeeze,
      }) +
      k.at(
        326,
        269,
        panel(k, 0, 0, 68, 64, 'teal', 12) + k.line('M-19-20v40M-4-20v40', '#a1ddd0', 5),
        { angle: 12 }
      )
    );
  }),
  bandaż: scene('sky', (k, t) => {
    const turn = k.swing(t);
    return (
      k.shadow(241, 281, 196) +
      k.path(
        k.d`M108 152Q219 ${195 + 31 * turn} 402 150L432 240Q261 ${286 + 27 * turn} 90 233Z`,
        'cream'
      ) +
      k.line('M270 218l115-26M272 231l115-26', '#dca773', 4) +
      k.at(
        182 + 13 * turn,
        171,
        k.path('M-49-91H28A89 91 0 0 1 28 91H-49Z', 'paper') +
          k.oval(-50, 0, 66, 91, 'cream') +
          k.oval(-50, 0, 56, 79, 'paper') +
          k.oval(-50, 0, 39, 62, 'cream') +
          k.oval(-50, 0, 31, 51, 'paper') +
          k.oval(-50, 0, 19, 32, '#995843') +
          repeat(6, (i) => k.line(k.d`M19 ${-65 + 26 * i}h55`, '#dfbf9a', 4, 0.75)),
        { angle: 4 * turn }
      ) +
      k.at(
        378,
        190,
        k.line('M-17-10l36 21', 'steel', 10) +
          k.oval(-17, -10, 8, 8, 'navy') +
          k.oval(19, 11, 8, 8, 'navy')
      )
    );
  }),
  krople: scene('butter', (k, t) => {
    const phase = (t * 3) % 1;
    const fall = k.span(phase, 0.12, 0.76);
    const ripple = k.after(phase, 0.74);
    return (
      k.shadow(240, 304, 132) +
      k.at(
        318,
        112,
        panel(k, 68, 0, 101, 59, 'teal', 29) +
          panel(k, 21, 0, 43, 86, 'navy', 9) +
          k.path('M0-19H-77L-115-7V7L-77 19H0Z', 'paper') +
          k.path('M0-9H-70L-106-4V4L-70 11H0Z', 'sky') +
          k.line('M47-16H86', '#abf2e6', 7),
        { angle: -39 }
      ) +
      drop(k, 225, 199 + 68 * fall * fall, 11 * k.hold(phase, 0, 0.2, 0.62, 0.8), 'blue') +
      k.path('M116 255H333Q300 327 178 310Q133 300 116 255Z', 'steel') +
      k.oval(224, 255, 109, 23, 'paper') +
      k.oval(224, 257, 93, 15, 'sky') +
      k.oval(225, 255, 46 * ripple, 9 * ripple, 'paper', 1 - ripple)
    );
  }),
  odporność: scene(
    'sky',
    (k, t) =>
      shield(k, 240, 173, 245, 'teal', cross(k, 0, 0, 80, 'paper')) +
      both((s) =>
        germ(k, t, 240 + s * (153 + 29 * k.swing(t, 2)), 128 + s * 35, 39, s < 0 ? 'plum' : 'coral')
      ) +
      sparkles(k, t, 237, 169, 116) +
      k.shadow(239, 320, 131)
  ),
  pielęgniarka: scene(
    'rose',
    (k, t) =>
      medic(k, t, 226, 324, 268, {
        nurse: true,
        kind: 'bunny',
        accessory: 'bow',
        paws: [
          [-67, -76],
          [79, -91],
        ],
        hold: paper(k, 57, -79, 84, 'teal', k.check(33, 62, 18, 'leaf'), 8),
      }) +
      medicine(k, 98, 256, 108, 'teal', 'heart') +
      k.sparkle(135, 184, 15 * k.beat(t, 0.32, 0.59))
  ),
  kichać: scene(
    'mint',
    (k, t) => {
      const wind = k.hold(t, 0.24, 0.36, 0.44, 0.61);
      const up = k.beat(t, 0.12, 0.29);
      const out = k.span(t, 0.33, 0.61);
      return (
        friend(k, t, 'pup', 167, 333, 302, {
          mood: wind > 0.49 ? 'sneeze' : 'gasp',
          head: 19 * wind - 13 * up,
          paws: [
            [-68, -69],
            [53, -122 - 20 * wind],
          ],
          hold: tissue(k, 62, -149, 88, 18),
        }) +
        k.puff(245 + 168 * out, 194 - 39 * out, 66, out) +
        k.puff(228 + 180 * out, 193 + 29 * out, 42, out) +
        k.motion(412, 161, 67, { tone: 'blue', opacity: wind }) +
        k.burst(219, 192, 109, k.span(t, 0.32, 0.55), {
          tone: 'blue',
          from: 0.08,
          to: 0.36,
          count: 5,
        })
      );
    },
    0.426
  ),
  kaszleć: scene(
    'butter',
    (k, t) =>
      k.path('M0 0H107Q121 104 28 212L71 360H0ZM480 0H408Q390 123 464 211L426 360H480Z', 'red') +
      k.line('M5 210L42 214M442 212L478 207', 'gold', 11) +
      cough(k, t, 'fox', true) +
      k.line('M385 314V202L328 158', 'navy', 10) +
      k.oval(385, 319, 50, 10, 'navy') +
      k.at(
        326,
        159,
        panel(k, 11, 0, 58, 25, 'navy', 12) +
          k.oval(-16, 0, 22, 22, 'steel') +
          k.line('M-19-14v28M-10-13v26', '#67758b', 4),
        { angle: 27 }
      ),
    0.296
  ),
  leczyć: scene('peach', (k, t) => {
    const up = k.hold(t, 0.1, 0.39, 0.71, 0.97);
    const x = 245 + 56 * up,
      y = 246 + 4 * k.swing(t, 3);
    return (
      friend(k, t, 'bear', 329, 316, 230, {
        mood: up > 0.77 ? 'smile' : 'sick',
        look: [-1, 0],
        phase: 0.14,
        paws: [
          [-63, -46],
          [57, -53],
        ],
      }) +
      medic(k, t, 130, 313, 248, {
        look: [1, 0],
        paws: [
          [-53, -68],
          [105, -86],
        ],
      }) +
      k.line(k.d`M147 272Q133 318 198 272L217 241Q233 240 ${x} ${y}`, 'navy', 9) +
      k.oval(216, 241, 16, 15, 'orange') +
      k.line(k.d`M223 241L${x} ${y}`, 'steel', 8) +
      k.oval(x, y, 21, 21, 'navy') +
      k.oval(x - 2, y - 2, 16, 16, 'steel') +
      k.oval(x - 2, y - 2, 10, 10, 'teal') +
      heart(k, 263, 63, 38 * up)
    );
  }),
  ulotka: scene('lilac', (k, t) => {
    const fold = 0.56 + 0.44 * k.hold(t, 0.04, 0.33, 0.7, 0.98);
    return (
      medicine(k, 112, 192, 214, 'blue', 'pill') +
      k.at(
        320,
        180,
        repeat(3, (i) =>
          k.at(
            (i - 1) * 83,
            0,
            k.path(
              i % 2 ? 'M-42-99L42-114V105L-42 119Z' : 'M-42-114L42-99V119L-42 105Z',
              i % 2 ? 'cream' : 'paper'
            ) +
              (i === 0
                ? cross(k, 0, -67, 44, 'teal')
                : capsule(k, 0, -63, 48, -32, i === 1 ? 'coral' : 'blue')) +
              repeat(7, (j) =>
                k.line(k.d`M-28 ${-23 + j * 18}h${j % 3 === 2 ? 34 : 52}`, '#918992', 5)
              )
          )
        ),
        { sx: fold, angle: -5 }
      )
    );
  }),
  przeziębienie: scene(
    'peach',
    (k, t) =>
      friend(k, t, 'bear', 215, 331, 299, {
        mood: 'sick',
        head: -6,
        hold:
          panel(k, 0, -105, 144, 36, 'red', 17) + k.line('M-46-115l4 20M-22-115l4 20', 'gold', 8),
      }) +
      tissue(k, 131, 256, 124, 14 * k.swing(t)) +
      cup(k, 343, 280, 137, 'teal') +
      k.steam(337, 230, t, { size: 51 })
  ),
  grypa: scene('night', (k, t) => {
    const shiver = 4 * k.swing(t, 11);
    return (
      pillow(k, 222, 166, 338, -8) +
      place(k, 227 + shiver, 164, 1.08, portrait(k, t, 'cat', { mood: 'sick' }), -8) +
      thermometer(k, 338, 217 + shiver, 196, 1, 9) +
      blanket(k, t, 237, 'plum') +
      germ(k, t, 401, 67, 41, 'coral') +
      drop(k, 124, 124 + 35 * k.ramp(t, 0.2, 0.6), 13 * k.hold(t, 0.1, 0.22, 0.6, 0.8))
    );
  }),
  syrop: scene('mint', (k, t) => {
    const fill = k.hold(t, 0.16, 0.46, 0.72, 0.96);
    return (
      k.shadow(220, 299, 170) +
      medicine(k, 173, 171, 242, 'coral', 'heart') +
      k.at(
        350,
        175,
        k.line('M0-23V128', 'steel', 24) +
          k.oval(0, -53, 47, 70, 'steel') +
          k.oval(-2, -55, 40, 59, '#7995a6') +
          k.oval(-3, -48, 32 * fill, 48 * fill, 'wine') +
          k.line('M-21-70Q-24-64-23-56', '#ffabac', 7, fill),
        { angle: 15 + 7 * k.swing(t) }
      )
    );
  }),
  apteka: scene(
    'peach',
    (k, t) =>
      clinic(k, t, 236, 177, 354, true) +
      medicine(k, 114, 264, 131, 'teal') +
      capsule(k, 359, 280, 122, -28 + 12 * k.swing(t), 'coral')
  ),
  dentysta: scene('sky', (k, t) => {
    const look = k.beat(t, 0.2, 0.62);
    return (
      medic(k, t, 143, 320, 248, {
        kind: 'bear',
        look: [1, 0],
        paws: [
          [-69, -86],
          [107, -120],
        ],
      }) +
      k.at(
        341,
        192,
        k.path(
          'M-73-62Q-63-107-6-85Q58-110 75-63C87-31 60-8 56 33C52 100 19 101 14 44Q0-8-13 44C-26 106-54 98-59 35C-61-9-87-25-73-62Z',
          'paper'
        ) + k.line('M-55-56Q-47-70-32-66', '#ffffff', 11)
      ) +
      k.at(
        231,
        214,
        k.line('M0 0L36-39', 'steel', 13) +
          k.oval(46, -56, 31, 34, 'steel') +
          k.oval(46, -56, 23, 26, 'sky') +
          k.line('M34-60l11-11', '#fffefb', 7),
        { angle: 19 * look }
      ) +
      k.sparkle(393, 132, 22 * look)
    );
  }),
  okulista: scene(
    'mint',
    (k, t) =>
      panel(k, 351, 150, 180, 219, 'paper', 10) +
      repeat(4, (i) =>
        repeat(i + 1, (j) =>
          k.at(
            351 + 39 * (j - i / 2),
            81 + i * 45,
            k.line('M13-12A18 18 0 1 0 13 12', 'navy', 10),
            { scale: 0.87 - 0.15 * i, angle: 90 * ((i + j) % 4) }
          )
        )
      ) +
      medic(k, t, 157, 332, 280, {
        kind: 'mouse',
        look: [1, 0],
        accessory: 'glasses',
        paws: [
          [-68, -78],
          [102, -109],
        ],
        hold: k.at(102, -109, k.line('M0 0L82-74', 'navy', 7) + k.oval(82, -74, 9, 9, 'coral'), {
          angle: 19 * k.swing(t),
        }),
      })
  ),
  znieczulenie: scene(
    'lilac',
    (k, t) => {
      const sleep = k.hold(t, 0.11, 0.42, 0.73, 0.98);
      const breath = 5 * k.swing(t, 2);
      return (
        pillow(k, 208, 177, 308, -8) +
        place(
          k,
          196,
          151 + breath,
          1.22,
          portrait(k, t, 'pup', { mood: sleep > 0.42 ? 'sleep' : 'worry' }),
          -5
        ) +
        blanket(k, t, 259, 'teal') +
        k.at(
          204,
          199 + breath,
          k.line('M-56-13L-109-43M54-22L100-66', '#6891b8', 10) +
            k.solid(
              'M-33-36Q-5-66 23-38Q38-28 55 4Q64 41 8 45Q-67 46-64 12Q-59-21-33-36Z',
              'sky',
              5
            ) +
            k.line('M-42-2Q-34-24-16-30', '#f6fcf9', 8) +
            k.oval(8, 19, 24, 24, 'blue') +
            k.oval(8, 19, 17, 17, 'navy')
        ) +
        k.line(k.d`M212 ${218 + breath}C270 217 276 317 356 313Q399 311 424 372`, 'navy', 27) +
        k.line(k.d`M212 ${217 + breath}C269 217 276 312 356 308Q400 307 424 373`, 'steel', 18) +
        k.at(0, 0, k.zzz(309, 149, t, { tone: 'plum', size: 28 }), { opacity: sleep }) +
        k.at(388, 168, bolt(k, 0, 0, 78, 15), { opacity: 1 - sleep })
      );
    },
    0.56
  ),
};
