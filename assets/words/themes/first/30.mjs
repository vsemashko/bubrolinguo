import { person } from './cast.mjs';
import { counter, offer, writing, nap } from './actions.mjs';
import {
  scene,
  together,
  slide,
  shade,
  item,
  pal,
  cast,
  say,
  think,
  point,
  glint,
  rays,
  arrow,
  raw,
  fade,
} from './stage.mjs';

import { each, rect, box, ball, both, cream, leaf } from './brush.mjs';
import { portico, diploma, wedge } from './details.mjs';
import { scales, gavel } from '../city/law.mjs';
import { gear } from '../city/tools.mjs';

// The two lungs gently expand, while the inflamed region stays localised.
function lungs(t, k) {
  const breath = k.swing(t, 2);
  return (
    k.line('M0-87V-21M0-23L-41 11M0-23L41 11', 'steel', 15) +
    k.line('M-7-70H7M-7-56H7M-7-42H7', cream, 4) +
    both((s) =>
      k.at(
        s * 12,
        0,
        k.solid('M-4-17C5-104 50-75 72-2Q99 101 12 70C-4 63-5 54-4-17Z', 'pink', 8) +
          k.line('M-9-24L31 2L55-4M30 2L35 35L54 43M35 32L18 47', '#d46072', 6),
        { sx: s * (1 + 0.07 * breath), sy: 1 + 0.05 * breath }
      )
    ) +
    k.oval(60, 40, 44, 41, '#d42537', 0.28 + 0.16 * breath) +
    k.oval(57, 42, 22, 22, 'red', 0.81)
  );
}

function stadium(t, k) {
  const crowd = each(27, (i) => {
    const a = (2 * i * Math.PI) / 27;
    return k.oval(
      238 + 159 * Math.sin(a),
      179 + 72 * Math.cos(a) - 5 * k.swing(t, 3, i / 5),
      7,
      8,
      ['coral', 'cream', 'blue', 'gold'][i % 4]
    );
  });
  return (
    k.shadow(240, 304, 193) +
    both((s) =>
      k.at(
        240 + 161 * s,
        129,
        k.line('M0 0V-67', 'navy', 10) +
          box(k, 0, -66, 72, 37, 8, 'navy') +
          each(3, (i) => ball(k, 21 * i - 21, -68, 8, 'gold'))
      )
    ) +
    k.path('M36 189L72 274Q240 360 407 273L443 189Z', 'teal') +
    k.oval(239, 185, 204, 107, 'steel') +
    k.oval(239, 185, 192, 93, 'navy') +
    crowd +
    k.oval(239, 193, 157, 63, 'leaf') +
    k.line('M127 156H347L373 230H99ZM238 157V230', cream, 4) +
    k.oval(236, 193, 37, 21, cream, 0.89) +
    k.oval(236, 193, 31, 16, 'leaf') +
    item('ball', 236, 178 - 27 * k.beat(t, 0.18, 0.61), 76, 'rock')(t, k)
  );
}

function goose(t, k) {
  const hiss = k.beat(t, 0.11, 0.47) + k.beat(t, 0.49, 0.82);
  return (
    k.line('M-45 38V86H-23M-4 38V82H21', 'orange', 9) +
    k.path('M-81 19Q-111-6-88-20L-61 7Z', 'cream') +
    k.oval(-24, 22, 67, 48, 'paper') +
    k.at(
      -21,
      24,
      k.path('M18-5C4-42-57-40-71-19Q-43 32 19 8Z', 'cream') +
        k.line('M-46-11Q-26 7-11-3', '#e8bf9c', 6),
      { angle: 16 * hiss }
    ) +
    k.line('M21 27Q52 12 29-34Q18-63 54-67', 'paper', 35) +
    k.at(
      53,
      -61,
      k.oval(0, 0, 31, 30, 'paper') +
        k.at(18, 9, k.path('M0-4Q42-8 39 5Q15 9 2 6Z', 'orange'), { angle: 19 * hiss }) +
        k.path('M19-4Q48-8 56 10Q41 16 15 6Z', 'gold') +
        k.oval(4, -3, 6, 8, 'navy') +
        k.line('M-8-16L13-8', 'navy', 5),
      { angle: 13 * hiss }
    )
  );
}

// A gold coin whose relief spreads its wings as it turns towards the light.
function eagle(t, k) {
  const turn = k.swing(t, 2);
  const feathers = both((s) =>
    k.at(
      s * 18,
      -5,
      k.path(
        'M-12 8Q3-23 29-22Q62-21 73-58Q82-15 62 1L69-1Q58 21 41 22L49 22Q29 36 7 28Z',
        'paper'
      ) + k.line('M17 7Q56 0 62-27M23 18L52 7', '#d6ae77', 4),
      { sx: s, angle: s * 6 * turn }
    )
  );
  return (
    feathers +
    both((s) => k.line(k.d`M${s * 10} 24L${s * 27} 48L${s * 40} 44`, 'orange', 7)) +
    k.path('M-21 17L-36 64L-18 58L0 71L19 58L36 64L21 17Z', 'paper') +
    k.oval(0, -3, 26, 38, 'paper') +
    k.oval(0, -41, 22, 21, 'paper') +
    k.path('M11-47Q43-54 41-29L9-35Z', 'orange') +
    k.oval(5, -45, 4, 5, 'navy') +
    k.at(0, -67, item('crown', 0, 0, 37)(t, k))
  );
}

function cave(t, k) {
  const bat = (x, y, s) =>
    k.at(
      x,
      y,
      both((side) =>
        k.at(7 * side, 0, k.path('M-5-3Q21-33 42-19Q26-13 31 4Q13-4 13 14Q0 6-7 11Z', 'navy'), {
          sx: side,
          angle: side * 19 * k.swing(t, 5),
        })
      ) +
        k.oval(0, 0, 10, 14, '#21152f') +
        both((side) => k.oval(4 * side, -4, 2, 2, 'gold')),
      { scale: s }
    );
  return (
    k.path(
      'M0 286Q24 213 57 196Q77 73 164 72Q229 26 312 51Q403 82 405 188Q465 214 480 289V360H0Z',
      'steel'
    ) +
    k.path('M66 297Q79 110 236 70Q387 102 424 297Z', '#596184') +
    k.path('M100 306Q151 118 210 119Q367 103 396 307Z', '#211e3c') +
    k.path('M190 117L211 181L232 121L280 104L306 147L332 100L227 77Z', '#596184') +
    k.path('M77 312Q220 274 411 313L480 360H0Z', 'wood') +
    k.oval(255, 309, 151, 27, 'shade') +
    bat(147, 129 + 13 * k.swing(t, 3), 1.2) +
    bat(323, 132 + 8 * k.swing(t, 2), 0.83) +
    (k.oval(213, 230, 8, 7, 'gold') + k.oval(241, 230, 8, 7, 'gold'))
  );
}

function dryer(t, k) {
  const on = k.hold(t, 0.11, 0.32, 0.74, 0.98);
  return k.at(
    0,
    0,
    k.path('M-36 1H-4L-19 92Q-46 97-53 77Z', 'navy') +
      k.path('M-6-59L65-44V-7L-2 6Z', 'coral') +
      ball(k, -30, -28, 53, 'red') +
      ball(k, -32, -28, 33, 'navy') +
      k.at(
        -32,
        -28,
        each(4, (i) => k.at(0, 0, k.oval(6, -14, 8, 14, 'steel'), { angle: i * 90 })),
        { angle: 720 * t }
      ) +
      rect(k, 68, -26, 20, 58, 4, 'navy') +
      k.line('M81-43Q113-54 121-41M81-26H132M81-10Q110 3 127-9', 'sky', 6, 0.44 + 0.55 * on),
    { angle: -11 + 4 * k.swing(t, 4) * on }
  );
}

function bottle(t, k) {
  return (
    k.solid(
      'M-23-84H22L23-40Q23-32 40-24Q56-20 56-3V79Q56 92 44 92H-44Q-56 92-56 79V0Q-56-20-41-24Q-23-32-23-40Z',
      'sky',
      7
    ) +
    box(k, 0, -85, 53, 23, 6, 'navy', 4) +
    rect(k, 0, 27, 105, 66, 8, 'paper') +
    k.write('40', 0, 27, 27, 'blue') +
    k.line('M-39-5L-35-15M-13-57V-41', cream, 6) +
    k.sparkle(38, -12, 13 * k.beat(t, 0.34, 0.8))
  );
}

function fingerprint(t, k) {
  const ridges = each(5, (i) =>
    k.at(
      0,
      6,
      k.line(
        'M-83 43Q-90-88 0-88Q95-79 77 41M-69 69Q-73 63-73 57M44 74L62 50',
        'navy',
        7 + i * 0.68
      ),
      { scale: 1 - i * 0.17, angle: (i - 2) * 5 }
    )
  );
  return (
    ridges +
    k.line('M-17 72Q0 38-1-2', 'navy', 5) +
    k.line(k.d`M-91 ${75 * k.swing(t)}h182`, 'teal', 7, 0.8)
  );
}

function greekFlag(t, k) {
  return k.at(
    0,
    0,
    k.line('M-83-86V90', 'wood', 8) +
      each(9, (i) => rect(k, 3, -74 + 14 * i, 169, 14, 0, i % 2 ? 'paper' : 'blue')) +
      rect(k, -46, -46, 70, 70, 1, 'blue') +
      k.line('M-74-46H-18M-46-73V-19', 'paper', 14),
    { angle: 3 * k.swing(t) }
  );
}

export const pictures = {
  alfa: scene(
    'butter',
    pal('dog', 154, 219, 'smile'),
    (t, k) => item('crown', 151, 108, 121, 'rest', 5 * k.swing(t, 2))(t, k),
    slide(-119, 0, item('vacuum', 459, 230, 161), 0.06, 0.51, 0.73, 0.97),
    fade(0.22, 0.38, 0.77, 0.94, item('exclaim', 284, 105, 87, 'pulse')),
    glint(99, 75)
  ),
  zapowiadać: scene(
    'mint',
    counter(238),
    item('radio', 152, 177, 247),
    say('sun', 337, 90, 160, [235, 166]),
    (t, k) =>
      each(3, (i) =>
        k.at(265, 199, k.line('M8-22Q27 0 8 22', 'teal', 6), {
          scale: 0.77 + i * 0.49,
          opacity: 0.66 + 0.32 * k.swing(t, 4, 0.2 * i),
        })
      ),
    item('tea', 367, 220, 117)
  ),
  dział: scene(
    'sky',
    item('tower', 131, 151, 248),
    (t, k) =>
      rect(k, 131, 175, 154, 40, 5, 'gold', 0.8) + k.line(k.pill(131, 175, 156, 41, 4), 'red', 5),
    (t, k) =>
      k.at(
        321,
        172,
        k.speech(
          0,
          0,
          222,
          186,
          item('tea', -44, 5, 111)(t, k) + item('tea', 51, 23, 98, 'rest', 0, 'plum')(t, k),
          { to: [-116, 5] }
        ),
        { scale: 1 + 0.025 * k.swing(t, 2) }
      )
  ),
  zapalenie: scene(
    'sky',
    pal('doctor', 113, 188, 'point'),
    item(lungs, 315, 159, 257),
    glint(376, 199, 13)
  ),
  prokuratura: scene(
    'mint',
    item(portico, 154, 135, 237),
    counter(220),
    (t, k) => k.at(334, 181, scales(k, t), { scale: 1.04 }),
    item('folder', 158, 219, 140, 'rest', -9)
  ),
  stadion: scene('sky', stadium, glint(378, 49), glint(84, 50, 24, 0.28)),
  agresywny: scene(
    'sky',
    (t, k) =>
      each(3, (i) => box(k, 332 + i * 50, 244, 44, 138, 8, 'wood')) +
      box(k, 382, 249, 173, 20, 6, '#a65229'),
    shade(172, 309, 124),
    slide(53, 0, item(goose, 136, 188, 234, 'rock')),
    (t, k) =>
      k.line(
        'M322 105L343 95M322 122L353 123M321 141L345 154',
        'red',
        7,
        0.67 + 0.33 * k.swing(t, 4)
      ),
    slide(70, -68, item('envelope', 328, 179, 119, 'sway', -17))
  ),
  niedobrze: scene(
    'rose',
    pal('girl', 103, 176, 'sad', 247),
    counter(217),
    item('clock', 252, 95, 141),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.38, 0.72, 0.95);
      const y = 178 - 65 * u;
      return (
        k.solid('M205 212H402Q390 274 304 274Q223 274 205 212Z', 'teal', 7) +
        k.oval(303, 212, 98, 24, 'paper') +
        k.oval(303, 213, 89, 16, '#a95930') +
        k.line(k.d`M323 ${y + 44}Q312 190 326 212`, '#a95930', 9) +
        k.at(
          337,
          y,
          k.line('M-3-7V-84', 'wood', 14) +
            k.line(
              'M0-12C-43 29-20 62 0 59C26 62 40 30 0-12ZM0-12Q-14 40 0 59Q16 40 0-12',
              'steel',
              5
            ) +
            k.oval(0, 51, 18, 8, '#a95930'),
          { angle: 24 }
        )
      );
    }
  ),
  bestia: scene(
    'night',
    item('shut', 135, 184, 257),
    (t, k) =>
      k.at(
        329,
        278,
        k.path('M-97-15L-91-210L-48-175Q-15-197 29-177L81-218L102-22Z', '#201938') +
          both((s) =>
            k.at(44 * s, -127, k.path('M-29-8Q0-8 22-26Q19 8-29-8Z', 'gold'), { sx: s })
          ) +
          k.path('M-28-76Q0-52 28-76Q18-38-28-76Z', cream),
        { angle: 3 * k.swing(t, 2) }
      ),
    pal('cat', 337, 137, 'smile', 320),
    glint(387, 127)
  ),
  uświadomić: scene(
    'lilac',
    pal('woman', 117, 196, 'wow'),
    (t, k) =>
      box(k, 308, 298, 231, 46, 13, 'navy') +
      rect(k, 306, 295, 110, 24, 6, 'sky') +
      k.line(k.d`M304 300l${18 * k.swing(t, 3)}-15`, 'red', 5),
    item('suitcase', 307, 197, 173),
    item('shoe', 325, 132, 110, 'rest', -7),
    item('exclaim', 195, 79, 99, 'show')
  ),
  trudność: scene(
    'dusk',
    nap('boy', 288, 190, 295, 'teal', 'sad'),
    (t, k) => item('alarm', 99, 177, 138, 'rest', 12 * k.shake(t, 0.17, 0.77, 7))(t, k),
    item('bolt', 191, 85, 91, 'pulse')
  ),
  naczynie: scene(
    'sky',
    item('sink', 235, 205, 296),
    item('plate', 216, 150, 147, 'rest', -20),
    item('plate', 284, 157, 138, 'rest', 31),
    (t, k) =>
      each(3, (i) => k.oval(176 + 69 * i, 175 + 6 * k.swing(t, 3, i / 3), 25, 13, '#ecfbff')),
    item('mug', 343, 165, 94, 'rest', 14),
    glint(267, 113)
  ),
  ciastko: scene(
    'lilac',
    counter(227),
    item('coffee', 357, 177, 190),
    item('plate', 170, 209, 221),
    item('cookie', 169, 202, 182, 'rock'),
    glint(116, 142)
  ),
  poranek: scene(
    (t, k) => k.backdrop('dusk', { to: 'sky', by: k.hold(t, 0, 0.46, 0.78, 1) }),
    slide(0, -71, item('sun', 333, 141, 118)),
    cast('rudek', 129, 231, 'doze'),
    counter(254),
    item('coffee', 283, 215, 147),
    item('bread', 391, 253, 108),
    (t, k) => k.cloud(381 - 39 * k.swing(t), 119, 96)
  ),
  jesień: scene(
    'butter',
    item('tree', 177, 175, 288, 'sway', 0, 'orange'),
    item('tree', 355, 185, 237, 'rest', 0, 'gold'),
    (t, k) =>
      each(6, (i) => {
        const u = (t + i / 6) % 1;
        return k.at(
          95 + i * 54 + 23 * k.swing(u, 2),
          104 + 205 * u,
          leaf(k, 0, 0, 360 * u, 0.69, i % 2 ? 'coral' : 'gold'),
          { opacity: k.hold(u, 0, 0.12, 0.85, 1) }
        );
      }),
    item('shoe', 291, 276, 150, 'rock')
  ),
  dawka: scene('mint', shade(210, 308, 154), item('coffee', 211, 204, 238), (t, k) => {
    const a = -13 * k.hold(t, 0.1, 0.4, 0.7, 0.98);
    const f = k.hold(t, 0.21, 0.33, 0.68, 0.83);
    return (
      k.at(
        280,
        83,
        k.line('M0 0L114-18', 'steel', 15) +
          k.oval(-29, 0, 39, 14, 'steel') +
          k.oval(-30, -6, 32, 12, '#603622'),
        { angle: a }
      ) +
      k.hand(352, 65, 90, { pose: 'grab', angle: -84, whose: 'rudek' }) +
      each(6, (i) => {
        const u = (t * 3 + i / 6) % 1;
        return k.oval(
          226 + 6 * k.swing(i / 6),
          97 + 64 * u * u,
          4,
          4,
          '#653c21',
          f * k.hold(u, 0.02, 0.14, 0.77, 0.98)
        );
      })
    );
  }),
  aktualnie: scene(
    'peach',
    pal('woman', 145, 194, 'wow', 252),
    (t, k) =>
      k.at(
        145,
        150 + 17 * (1 - k.hold(t, 0.13, 0.34, 0.66, 0.9)),
        k.solid('M-26 5Q-4-25 23 5Q1 23-26 5Z', '#f3c778', 4) +
          k.line('M-14 4L-11 0M-6 7L-5 3M5 8L5 3', 'wood', 3),
        { scale: 0.86 }
      ),
    counter(221),
    item('dumplings', 152, 229, 136),
    (t, k) =>
      k.phone(335, 187, 209, {
        screen:
          k.at(0, 0, raw('receiver', t, k), { scale: 0.42 }) +
          k.at(0, 0, raw('stop', t, k), { scale: 0.47 }),
        angle: 9 * k.shake(t, 0.14, 0.71, 6),
      }),
    item('clock', 405, 74, 96)
  ),
  mile: scene(
    'rose',
    pal('clerk', 113, 174, 'beam', 241),
    say('heart', 241, 86, 154, [181, 141]),
    pal('woman', 371, 175, 'wow', 247),
    counter(214),
    slide(100, 0, item('badge', 170, 229, 143, 'rest', -7))
  ),
  brutalny: scene(
    'night',
    item('film', 163, 173, 261),
    (t, k) =>
      both((s) =>
        k.at(163 + 34 * s, 175, raw('sword', t, k), {
          scale: 0.61,
          angle: s * (36 - 27 * k.beat(t, 0.16, 0.51)),
          sx: s,
        })
      ),
    rays(169, 152, 42, 'red', 6),
    pal('boy', 369, 162, 'afraid'),
    item('stop', 376, 89, 101, 'show')
  ),
  niepodległość: scene(
    'sky',
    item('flag', 220, 156, 288),
    (t, k) => k.write('1918', 320, 249, 61, 'navy'),
    rays(365, 116, 43, 'gold')
  ),
  pożyczka: scene(
    'mint',
    pal('son', 110, 178, 'talk', 257),
    pal('boy', 367, 173, 'think', 257),
    counter(226),
    arrow(305, 66, 176, 62, 20, 'blue', 9),
    slide(124, 0, item('money', 162, 245, 156, 'rest', -7))
  ),
  płacz: scene(
    'lilac',
    (t, k) =>
      k.shadow(239, 319, 117) +
      k.at(
        239,
        192,
        person(k, t, 'baby', 'cry') +
          both((s) =>
            each(3, (i) => {
              const f = (2 * t + i / 3) % 1;
              return k.at(s * (34 + 52 * f), -26 + 63 * f * f, item('droplet', 0, 0, 23)(t, k), {
                angle: s * 24,
                opacity: k.hold(f, 0, 0.13, 0.72, 1),
              });
            })
          ),
        { scale: 1.3, angle: 5 * k.swing(t, 4) }
      ),
    (t, k) =>
      both((s) =>
        k.at(238 + s * 113, 138, k.line('M-3-15L15-37M5 5L39-2M3 19L25 33', 'plum', 7), {
          sx: s,
          scale: 0.84 + 0.18 * k.swing(t, 4),
        })
      )
  ),
  biologiczny: scene(
    'mint',
    (t, k) =>
      k.oval(240, 175, 130, 130, '#537591') +
      k.path('M240 45A130 130 0 0 1 240 305Z', '#f3c664') +
      k.clock(240, 175, 109, { hour: 9, minute: 0 }) +
      k.at(240, 175, k.line('M0 0V-81', 'coral', 8), { angle: 360 * t }),
    item('moon', 86, 115, 91),
    item('sun', 392, 123, 101),
    item('heart', 240, 251, 99, 'pulse')
  ),
  kredytowy: scene(
    'lilac',
    item('list', 331, 142, 207, 'rest', 12),
    item('card', 190, 201, 245, 'rock', -12, 'teal'),
    item('coins', 337, 248, 124)
  ),
  odcisk: scene(
    'sky',
    (t, k) => k.phone(216, 177, 286, { screen: k.at(0, 0, fingerprint(t, k), { scale: 0.63 }) }),
    (t, k) => {
      const f = k.hold(t, 0.09, 0.38, 0.67, 0.95);
      const x = 310 - 78 * f;
      return (
        item('lens', x, 197, 183)(t, k) +
        k.hand(x + 47, 244, 105, { pose: 'grab', angle: -47, whose: 'rudek' })
      );
    }
  ),
  negocjacje: scene(
    'rose',
    pal('mother', 106, 178, 'talk', 265),
    pal('son', 375, 140, 'ask', 267),
    say('yes', 166, 61, 119, [167, 142]),
    say('no', 333, 65, 123, [319, 179]),
    counter(233),
    item('clock', 232, 186, 141),
    (t, k) =>
      k.at(
        305,
        235,
        k.line('M-41 0H63', 'teal', 14) +
          each(5, (i) => k.line(k.d`M${41 + 5 * i} -4v-14`, cream, 4)),
        { angle: -14 + 5 * k.swing(t, 2) }
      )
  ),
  rozdawać: scene(
    'mint',
    item('shop', 227, 119, 197),
    pal('man', 228, 166, 'hold', 288),
    pal('daughter', 73, 118, 'beam'),
    pal('boy', 397, 125, 'wave'),
    slide(-31, 0, item(wedge, 177, 235, 77)),
    slide(53, 0, item(wedge, 281, 235, 77), 0.28, 0.6, 0.77, 0.95)
  ),
  potwierdzenie: scene(
    'sky',
    item(diploma, 181, 173, 279),
    item('money', 342, 204, 182, 'rock'),
    item('yes', 367, 98, 118, 'show')
  ),
  narazić: scene(
    'peach',
    (t, k) => rect(k, 267, 180, 28, 360, 0, '#ce9e80') + k.line('M281 3V360', '#88452d', 6),
    (t, k) => {
      const x = 125 + 37 * k.hold(t, 0.08, 0.32, 0.71, 0.96) + 2 * k.shake(t, 0.23, 0.7, 17);
      return (
        k.at(
          x,
          139,
          k.line('M17 0H96', 'steel', 15) +
            box(k, 46, 0, 33, 49, 6, 'navy') +
            box(k, -9, 0, 111, 74, 14, 'teal') +
            k.path('M-52 22H-9L-17 108H-73Z', 'teal') +
            box(k, -46, 101, 82, 27, 6, 'navy') +
            k.line('M-44-13H-7M-44-1H-7', cream, 5)
        ) + k.hand(x - 46, 191, 93, { pose: 'grab', angle: 53, whose: 'teodor' })
      );
    },
    pal('woman', 383, 170, 'sad'),
    (t, k) =>
      k.line(
        'M300 120Q326 133 300 154M318 99Q374 137 318 169',
        'red',
        7,
        0.59 + 0.38 * k.swing(t, 6)
      )
  ),
  protokół: scene(
    'mint',
    (t, k) =>
      each(3, (i) => box(k, 174 + 14 * i, 189 - 11 * i, 203, 239, 9, 'paper', 5)) +
      each(4, (i) => k.line(k.d`M129 ${79 + i * 26}h${99 + (i % 3) * 16}`, 'steel', 6)),
    writing(131, 219, 123),
    item('bulb', 383, 90, 109, 'sway')
  ),
  zrzucić: scene(
    'sky',
    cast('rudek', 274, 170, 'rest'),
    (t, k) =>
      k.line('M-9 47Q78 69 151 43', 'navy', 5) +
      box(k, 50, 53, 12, 25, 3, 'wood') +
      box(k, 109, 53, 12, 25, 3, 'wood') +
      k.at(
        79 + 176 * k.hold(t, 0.09, 0.52, 0.73, 0.97),
        98 + 77 * k.hold(t, 0.17, 0.5, 0.75, 0.98),
        raw('shirt', t, k, 'coral'),
        { angle: 31 * k.swing(t, 2) * k.hold(t, 0.12, 0.27, 0.54, 0.79), scale: 0.61 }
      ),
    (t, k) => k.motion(137, 113 + 10 * k.swing(t, 2), 85, { tone: 'blue' })
  ),
  filozofia: scene(
    'lilac',
    cast('profesor', 123, 209, 'think'),
    think('vacuum', 328, 90, 183, [231, 133]),
    (t, k) => k.table(320, 316, 225, 78),
    item('openBook', 322, 209, 127)
  ),
  troska: scene(
    'butter',
    pal('gran', 118, 192, 'smile', 260),
    pal('girl', 363, 159, 'beam', 265),
    counter(233),
    slide(106, 0, item('soup', 126, 221, 135)),
    item('heart', 244, 101, 111, 'pulse')
  ),
  wódka: scene(
    'peach',
    counter(251),
    item(bottle, 143, 163, 242),
    (t, k) =>
      k.at(
        310,
        158,
        k.line('M0 0L84-81', 'steel', 15) +
          k.oval(0, 11, 26, 33, 'steel') +
          k.oval(0, 11, 19, 24, 'sky'),
        { angle: 7 * k.swing(t, 2) }
      ),
    item('cake', 357, 248, 112)
  ),
  imigrant: scene(
    'sky',
    item('globe', 101, 137, 146),
    item('flats', 366, 174, 197),
    arrow(142, 60, 294, 68, 31, 'teal'),
    slide(61, 0, together(pal('man', 155, 149, 'walk'), item('suitcase', 100, 262, 92, 'rock')))
  ),
  przypadkowy: scene(
    'butter',
    item('map', 314, 181, 212),
    pal('boy', 109, 179, 'ask'),
    (t, k) =>
      item(
        'dice',
        148 + 113 * k.hold(t, 0.1, 0.49, 0.79, 0.99),
        96 - 36 * k.beat(t, 0.16, 0.42),
        117,
        'spin'
      )(t, k),
    (t, k) => {
      const a = 53 * k.swing(t, 2);
      return k.at(316, 181, k.line('M-51 0H43M29-20L51 0L29 20', 'red', 11), { angle: a });
    }
  ),
  komentować: scene(
    'peach',
    cast('dzejson', 103, 196, 'talk'),
    pal('boy', 357, 176, 'sad'),
    say(
      (t, k) =>
        item('scissors', -12, -6, 162, 'rock')(t, k) +
        k.oval(48, 40, 9, 9, 'plum') +
        k.oval(74, 40, 9, 9, 'plum'),
      252,
      90,
      183,
      [163, 169]
    ),
    (t, k) =>
      each(3, (i) => {
        const f = k.after(t, i / 3);
        return k.at(298 + 5 * i, 156 + 42 * f, raw('droplet', t, k), {
          scale: 0.115,
          opacity: k.hold(f, 0.01, 0.13, 0.71, 0.99),
        });
      })
  ),
  poprawa: scene(
    (t, k) => k.backdrop('lilac', { to: 'sky', by: k.hold(t, 0.16, 0.46, 0.79, 1) }),
    (t, k) => k.path('M-5 248Q130 204 274 243Q400 213 485 245V365H-5Z', '#8ec97c'),
    item('tree', 360, 229, 144),
    item('house', 172, 196, 154),
    (t, k) =>
      k.at(0, 0, item('rain', 126, 100, 143)(t, k), {
        opacity: 1 - k.hold(t, 0.32, 0.6, 0.77, 0.93),
      }),
    fade(0.12, 0.38, 0.77, 0.98, slide(53, -15, item('sun', 266, 100, 129)))
  ),
  rejestr: scene(
    'mint',
    item('binder', 178, 179, 264, 'rest', -7),
    item('list', 304, 172, 198, 'rest', 8),
    item('pen', 359, 189, 151, 'sway', 8, 'coral')
  ),
  mówienie: scene(
    'sky',
    pal('daughter', 138, 232, 'talk'),
    say('sound', 338, 115, 202, [211, 164]),
    item('flag', 336, 261, 123, 'sway')
  ),
  orzeł: scene(
    'sky',
    shade(232, 314, 165),
    (t, k) =>
      k.at(
        239,
        170,
        ball(k, 0, 0, 145, 'gold') +
          k.line(k.disc(0, -3, 127), '#d88727', 5) +
          k.at(0, 0, eagle(t, k), { scale: 1.23 }),
        { sx: 1 - 0.91 * k.beat(t, 0.64, 0.98) }
      ),
    glint(342, 87, 19)
  ),
  koniecznie: scene(
    'rose',
    cast('szarlotka', 110, 192, 'talk'),
    say('exclaim', 245, 89, 145, [175, 161]),
    counter(242),
    offer('cake', 300, 206, 214, 1, 'rudek', 112),
    glint(361, 128)
  ),
  jaskinia: scene('sky', cave),
  głupio: scene(
    'night',
    pal('woman', 129, 212, 'sad'),
    (t, k) => {
      const angle = 11 + 13 * k.swing(t, 2);
      return k.at(
        199,
        226,
        k.path('M-15-67L-13-198L195-153L9-65Z', cream, 0.52) +
          item('phone', 0, 0, 124)(t, k) +
          k.sparkle(-8, -57, 19) +
          k.oval(-17, 28, 12, 16, '#c67a51'),
        { angle }
      );
    },
    think('phone', 342, 99, 170, [213, 134])
  ),
  grecki: scene(
    'sky',
    item(greekFlag, 157, 150, 224),
    counter(235),
    item('salad', 322, 199, 228),
    (t, k) =>
      each(4, (i) =>
        k.at(257 + 31 * i, 173 + 12 * (i % 2), box(k, 0, 0, 19, 15, 3, 'paper'), { angle: 19 * i })
      )
  ),
  debata: scene(
    'lilac',
    pal('woman', 111, 159, 'talk', 263),
    pal('man', 358, 161, 'talk', 260),
    fade(0.04, 0.18, 0.77, 0.95, say('paint', 166, 63, 130, [166, 143], 'teal')),
    fade(0.25, 0.39, 0.81, 0.97, say('paint', 317, 61, 129, [293, 142], 'pink')),
    counter(228),
    item('mic', 238, 200, 126)
  ),
  oskarżony: scene(
    'peach',
    pal('man', 195, 223, 'sad'),
    (t, k) =>
      k.at(380, 143, gavel(k, t), { scale: 0.93, angle: 14 * k.swing(t, 2) }) +
      box(k, 196, 280, 213, 86, 7, 'wood') +
      each(6, (i) => k.line(k.d`M${120 + i * 30} 249v61`, '#8e4a2d', 9, 0.57)) +
      box(k, 195, 244, 227, 23, 9, 'wood'),
    point(108, 192, 71, 89, 'rudek')
  ),
  beznadziejny: scene(
    'rose',
    pal('father', 109, 208, 'sad'),
    pal('clerk', 367, 185, 'wave'),
    think('badge', 239, 86, 185, [174, 174]),
    item('question', 257, 90, 68, 'show')
  ),
  transakcja: scene(
    'mint',
    counter(227),
    item('shoe', 356, 200, 179),
    (t, k) =>
      k.at(
        183,
        211,
        box(k, 0, 0, 148, 212, 17, 'navy') +
          rect(k, 0, -41, 120, 88, 7, '#cbf0ea') +
          each(12, (i) =>
            box(
              k,
              37 * ((i % 3) - 1),
              22 + 20 * Math.floor(i / 3),
              29,
              16,
              5,
              i === 11 ? 'leaf' : i === 9 ? 'red' : 'steel',
              3
            )
          ) +
          k.at(2, -40, raw('no', t, k), { scale: 0.42 * k.hold(t, 0.3, 0.43, 0.72, 0.92) }),
        { angle: 9 }
      ),
    offer('card', 156, 101, 168, -1, 'rudek', 94, -12)
  ),
  profesjonalny: scene(
    'sky',
    cast('dzejson', 121, 216, 'rest'),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.38, 0.72, 0.98);
      const x = 327 - 36 * u,
        y = 164 - 25 * u;
      return (
        k.at(x, y, dryer(t, k), { scale: 0.85 }) +
        k.hand(x - 24, y + 31, 95, { pose: 'grab', angle: -34, whose: 'teodor' })
      );
    },
    item('star', 404, 72, 78, 'show')
  ),
  przysługa: scene(
    'peach',
    pal('girl', 96, 170, 'wave', 249),
    pal('man', 367, 177, 'smile', 250),
    counter(218),
    item('plant', 365, 228, 103, 'rest', 0, 'plum'),
    item('plant', 273, 208, 126, 'rest', 0, 'teal'),
    slide(93, 0, item('plant', 95, 225, 114)),
    say('heart', 220, 76, 137, [156, 135])
  ),
  opiekun: scene(
    'sky',
    (t, k) =>
      k.path('M0 263Q213 240 480 262V360H0Z', 'teal') + k.line('M17 312H126M339 330H459', cream, 8),
    pal('father', 154, 228, 'hold', 298),
    pal('girl', 304, 155, 'wave', 309),
    item('shield', 339, 100, 135, 'rock')
  ),
  komiks: scene(
    'butter',
    (t, k) =>
      box(k, 239, 181, 411, 297, 13, 'paper') +
      rect(k, 134, 182, 174, 257, 5, 'sky') +
      rect(k, 333, 182, 179, 257, 5, 'teal'),
    pal('boy', 126, 147, 'wow', 296),
    say('exclaim', 154, 102, 105, [161, 177]),
    (t, k) => {
      const f = k.hold(t, 0.06, 0.42, 0.71, 0.98);
      return k.at(
        301 + 39 * f,
        205 - 39 * f,
        k.solid('M-12 11Q-74 25-92 112L-12 94L37 33Z', 'coral', 6) +
          k.at(0, 0, person(k, t, 'boy', 'cheer'), { scale: 0.7 }),
        { angle: 13 }
      );
    },
    glint(390, 91, 16)
  ),
  indywidualny: scene(
    'mint',
    item('window', 239, 85, 128),
    pal('clerk', 105, 178, 'point', 247),
    pal('son', 368, 166, 'read', 256),
    counter(219),
    item('openBook', 236, 227, 161),
    item('pen', 352, 249, 81, 'rest', 15)
  ),
  prywatność: scene(
    'sky',
    (t, k) =>
      k.door(188, 310, 269, { tone: 'teal', open: 0.86 * (1 - k.hold(t, 0.11, 0.4, 0.7, 0.97)) }),
    fade(0.3, 0.42, 0.68, 0.84, item('lock', 223, 177, 106, 'pulse')),
    pal('dog', 361, 164, 'wow'),
    (t, k) =>
      k.line(
        'M337 104L326 76M363 94V62M389 102L401 76',
        'orange',
        7,
        k.hold(t, 0.3, 0.43, 0.62, 0.9)
      )
  ),
  dym: scene('dusk', item('house', 189, 226, 223), (t, k) =>
    each(6, (i) => {
      const u = k.after(t, i / 6);
      return k.puff(245 + 142 * u, 134 - 95 * u, 42 + 18 * u, u, {
        tone: '#7a7082',
        opacity: 0.91 * k.ramp(u, 0, 0.17),
      });
    })
  ),
  moralny: scene(
    'butter',
    pal('boy', 237, 194, 'think', 241),
    counter(210),
    item('plate', 232, 237, 126),
    item('cookie', 232, 227, 101),
    think('yes', 92, 109, 130, [166, 148]),
    think('no', 381, 110, 127, [315, 150])
  ),
  potencjał: scene(
    'lilac',
    item('window', 136, 125, 179),
    pal('chief', 348, 204, 'point'),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.42, 0.71, 0.99);
      return (
        k.path('M72 241Q166 198 263 232V297H72Z', '#886d53', 0.27 * (1 - u)) +
        k.at(159, 222, raw('sofa', t, k), { scale: 1.04, opacity: 0.17 + 0.83 * u })
      );
    },
    think('bulb', 260, 80, 142, [297, 149])
  ),
  zgodny: scene(
    'mint',
    pal('daughter', 108, 176, 'yes'),
    pal('son', 366, 182, 'yes'),
    say('no', 143, 66, 125, [177, 156]),
    say('no', 324, 62, 122, [291, 154]),
    item('sink', 244, 240, 153),
    item('plate', 238, 188, 89, 'sway')
  ),
  priorytet: scene(
    'butter',
    item('sofa', 319, 186, 231),
    pal('girl', 316, 141, 'sit', 232),
    (t, k) => k.at(127, 212, raw('list', t, k), { angle: -14, scale: 0.86, opacity: 0.72 }),
    item('star', 329, 65, 99, 'pulse'),
    glint(378, 52)
  ),
  panika: scene(
    'lilac',
    (t, k) => {
      const x = 211 + 8 * k.shake(t, 0.17, 0.81, 7);
      return (
        k.at(
          x,
          197,
          person(k, t, 'girl', 'panic') +
            item('key', 14, 29, 71, 'rest', 27)(t, k) +
            k.path('M-22 34H22L19 55L0 63L-19 55Z', '#377969') +
            k.line('M-19 37H19', cream, 4),
          { scale: 1.22, angle: 4 * k.swing(t, 5) }
        ) +
        both((s) =>
          k.at(x + s * 96, 118, k.line('M-22-17L-23-44M-6-4L3-33M8 3L25-21', 'wine', 7), {
            sx: s,
            opacity: 0.69 + 0.26 * k.swing(t, 5),
          })
        )
      );
    },
    item('droplet', 124, 148, 49, 'float'),
    item('exclaim', 381, 123, 118, 'pulse'),
    glint(224, 238)
  ),
  zakupy: scene(
    'sky',
    shade(234, 307, 196),
    item('apple', 155, 124, 111, 'rock'),
    item('flower', 344, 118, 144, 'sway'),
    item('bag', 151, 206, 220, 'rest', -8, 'teal'),
    item('bag', 319, 211, 216, 'rest', 7, 'orange'),
    item('tag', 263, 229, 107, 'sway')
  ),
  kostium: scene(
    'rose',
    item('door', 357, 180, 254),
    (t, k) =>
      k.at(
        150,
        196,
        k.solid('M-44-13Q-89 66-110 107Q-22 136 78 110Q47 15 21-14Z', 'wine', 7) +
          k.line('M-96 106Q-20 126 71 107', cream, 11) +
          each(5, (i) => k.star(-70 + 28 * i, 86 + (i % 2) * 9, 7, 'gold')),
        { angle: 3 * k.swing(t, 2) }
      ),
    cast('bociana', 156, 206, 'talk'),
    item('crown', 162, 82, 148, 'sway'),
    glint(208, 63, 18)
  ),
  pokojowy: scene(
    'sky',
    item('sofa', 229, 211, 308),
    pal('boy', 160, 156, 'sit', 235),
    pal('son', 305, 152, 'sit', 236),
    item('remote', 232, 222, 90, 'rest', 71),
    item('heart', 235, 65, 84, 'pulse')
  ),
  dowolny: scene(
    'mint',
    counter(235),
    item('apple', 98, 224, 127, 'rest', 0, 'red'),
    item('cucumber', 226, 219, 152, 'rock'),
    item('apple', 378, 218, 130, 'rest', 0, 'gold'),
    (t, k) => {
      const x = 231 + 133 * k.swing(t, 1, -0.38);
      return k.hand(x, 153, 119, { whose: 'teodor', angle: 175 });
    }
  ),
  wygodnie: scene(
    'peach',
    item('sofa', 217, 192, 291),
    item('pillow', 286, 181, 117, 'rest', 29),
    (t, k) => k.at(205, 171, person(k, t, 'man', 'beam'), { scale: 0.79, angle: 49 }),
    slide(-115, 0, item('robot', 393, 302, 119))
  ),
  wzajemnie: scene(
    'mint',
    pal('girl', 91, 166, 'talk', 266),
    pal('son', 385, 160, 'talk', 265),
    counter(221),
    item('bread', 113, 228, 118),
    item('soup', 306, 226, 112),
    fade(0.03, 0.25, 0.68, 0.83, say('yes', 153, 61, 126, [153, 151])),
    fade(0.25, 0.4, 0.84, 0.97, say('yes', 318, 64, 126, [324, 146]))
  ),
  mechanizm: scene(
    'butter',
    item('clock', 119, 147, 197),
    (t, k) =>
      box(k, 292, 218, 291, 169, 22, 'navy') +
      k.at(231, 219, gear(k, t, 'gold'), { scale: 1.01 }) +
      k.at(362, 219, gear(k, 1 - t + 1 / 16, 'teal'), { scale: 1.01 }) +
      both((s) => k.oval(299 + 130 * s, 151, 7, 7, 'steel'))
  ),
  oszustwo: scene(
    'peach',
    (t, k) =>
      k.phone(153, 177, 276, {
        screen:
          item('message', 0, -32, 102, 'rest', 0, 'blue')(t, k) + item('parcel', 0, 34, 81)(t, k),
      }),
    (t, k) =>
      k.at(
        340,
        153,
        box(k, 0, 0, 143, 141, 56, 'navy') +
          box(k, 0, -16, 116, 43, 20, 'paper') +
          both(
            (s) =>
              k.oval(s * 24, -16, 9, 13, 'navy') +
              k.at(s * 25, -28, k.line('M-10 3L9-2', 'navy', 5), { sx: s })
          ) +
          k.line('M-13 22Q0 37 19 20', cream, 5),
        { angle: 5 * k.swing(t, 2) }
      ),
    item('stop', 344, 245, 114, 'show')
  ),
  mit: scene(
    'night',
    item('openBook', 236, 239, 224),
    (t, k) => {
      const f = k.hold(t, 0.07, 0.45, 0.69, 0.97);
      return k.at(
        240,
        213 - 104 * f,
        k.path('M-111 34Q-141-36-173-23L-125 24L-161 74Q-129 66-111 34Z', 'teal') +
          k.line('M-115 31Q-43 88 25 36Q79-4 55-32', 'teal', 37) +
          k.path('M23-45L16-76L40-55L62-89L67-52L91-61L85-34Z', 'gold') +
          k.solid('M23-16Q14-62 68-56Q87-55 94-27Q156-29 142 6Q126 31 53 13Z', 'teal', 6) +
          ball(k, 66, -28, 13, 'paper') +
          k.oval(71, -29, 6, 9, 'navy') +
          k.oval(119, -9, 4, 5, 'navy') +
          k.line('M96 6Q106 12 128 5', 'navy', 4) +
          k.at(
            -40,
            44,
            k.solid('M0 0Q-63-42-64-113Q-1-110 38-42L57-9L20-24L12 3L-9-24Z', 'leaf', 7) +
              k.line('M-47-92L8-32', 'pine', 6),
            { angle: 11 * k.swing(t, 4) }
          ),
        { scale: 0.25 + 0.75 * f, opacity: f }
      );
    },
    glint(407, 93, 15),
    glint(64, 185, 18, 0.21)
  ),
  końcowy: scene(
    'sky',
    pal('boy', 121, 201, 'read', 249),
    counter(221),
    item('book', 117, 239, 111, 'rest', -8, 'teal'),
    item(diploma, 324, 169, 222, 'rest', 9),
    (t, k) => k.at(324, 80, k.star(0, 0, 35, 'gold'), { angle: 5 * k.swing(t, 2) }),
    glint(362, 75)
  ),
};
