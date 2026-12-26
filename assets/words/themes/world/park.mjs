import { friend, portrait } from '../people/actors.mjs';
import { card, eye, grass, leaf, daisy, repeat, both } from './common.mjs';
import { hills, water, tree, fir, cabin, ridge } from './scenery.mjs';
import { fire } from './rescue.mjs';
import { mushroom, stone } from './outdoors.mjs';
import { boot } from './winter.mjs';
import { ferris } from './trails.mjs';

export function fish(k, x, y, scale, t, tone = 'gold') {
  return k.at(
    x,
    y,
    k.path('M-28 1L-82-36Q-91-8-83 29Z', tone) +
      k.path('M-31-16Q-24-53 20-42L38-7Z', 'coral') +
      k.path('M-52 0Q-5-69 70-6Q36 53-52 0Z', tone) +
      k.line('M-3-7L-24 0L-5 8', '#ffd48b', 6) +
      k.oval(40, -8, 8, 8, 'navy') +
      k.oval(38, -10, 3.5, 3.5, 'paper'),
    { scale, angle: 8 * k.swing(t, 3) }
  );
}

function rod(k, t) {
  const h = 189.5 + 7 * k.swing(t, 3);
  return (
    hills(k) +
    water(k, t, 235) +
    k.line('M49 303Q180 31 365 79', '#774330', 11) +
    k.line('M49 303L103 213', 'navy', 25) +
    k.oval(126, 243, 29, 30, 'navy') +
    k.oval(126, 243, 21, 21, 'steel') +
    k.at(126, 243, k.line('M-7 0H33', 'red', 8) + k.oval(32, 0, 9, 10, 'coral'), {
      angle: 720 * t,
    }) +
    k.line(k.d`M124 221Q172 86 354 79L365 ${h}`, '#344363', 3) +
    k.oval(361, 269, 68, 17, '#ffffdf', 0.64) +
    k.oval(361, 269, 59, 13, '#7dc1ef') +
    k.at(
      365,
      h,
      k.oval(0, 0, 12, 27, 'paper') +
        k.path('M-12 0Q-8-49 10 0Z', 'red') +
        k.line('M0 22v31q18 17 20-8', 'navy', 5)
    ) +
    fish(k, 223 + 47 * k.swing(t), 286, 0.72, t)
  );
}

/** Anchored at the lips, so the fish follows the line or exhales bubbles. */
export function goldfish(k, t, x, y, scale, angle) {
  return k.at(
    x,
    y,
    k.at(
      -141,
      5,
      k.path('M5 5Q-71-52-88-33Q-74 7-88 41Q-39 49 5 5Z', 'coral') +
        k.line('M-26 6L-66-12M-28 10L-66 26', '#feba79', 6),
      { angle: 16 * k.swing(t, 5) }
    ) +
      k.path('M-129-25Q-114-76-49-58L-53-16ZM-139 27L-116 61L-76 41Z', 'coral') +
      k.path('M-162 10Q-128-47-79-46Q-30-45 0 0C-22 52-103 83-162 10Z', 'gold') +
      k.path('M-153 18Q-89 56 0 0Q-23 51-85 51Q-118 50-153 18Z', 'cream') +
      k.line('M-60-21Q-83 3-57 26', '#d1772c', 5) +
      k.line('M-125-11Q-105-35-79-36', '#fff6c1', 7) +
      k.path('M-72 7C-86 0-127-10-113 17Q-107 28-72 7Z', 'orange') +
      k.line('M-106 10L-91 11', '#ffcf69', 5) +
      eye(k, -36, -12, 14, 0, 3) +
      k.oval(-43, 11, 11, 5, '#ff8361') +
      k.line('M-19 1Q-14 10 0 0', '#833937', 4),
    { angle, scale }
  );
}

function catchFish(k, t) {
  const pull = k.ramp(t, 0.12, 0.53);
  const x = 333 + 14 * k.swing(t, 2);
  const y = 276 - 185 * pull + 6 * k.swing(t, 4);
  const tip = 82 - 51 * pull;
  const splash = k.span(t, 0.31, 0.72);
  return (
    hills(k) +
    water(k, t, 211) +
    k.path('M0 219L43 224Q102 234 117 287Q89 337 158 360H0Z', 'leaf') +
    k.line('M17 219L7 155M38 224L53 177M44 229L85 193', 'pine', 9) +
    k.line('M7 155L4 133M53 178L61 155', 'wood', 15) +
    boot(k, 54, 299, 0.44, -10) +
    k.oval(241, 298, 111, 21, '#e1fcff', 0.85) +
    k.oval(241, 298, 96, 15, '#68b3d9') +
    k.at(
      0,
      0,
      k.line(k.d`M-8 104Q133 -6 ${x} ${tip}`, '#803e24', 11) +
        k.line(k.d`M-8 101Q133 -9 ${x} ${tip - 3}`, '#e7ab67', 4) +
        k.line(k.d`M-9 135Q126 19 ${x} ${tip}V${y}q1 23-19 9`, 'navy', 4) +
        k.oval(x, tip, 8, 8, 'navy') +
        k.oval(x, tip, 4, 4, 'paper') +
        k.clip(
          'M0 0H480V290Q305 311 137 289L89 209H0Z',
          goldfish(k, t, x, y, 1.13, -36 + 8 * k.swing(t, 4))
        ),
      { opacity: k.hold(t, 0, 0.09, 0.81, 0.99) }
    ) +
    [
      [-120, 133],
      [-164, 82],
      [-83, 59],
      [94, 109],
      [140, 69],
      [124, 162],
      [186, 113],
    ]
      .map(([drift, height], i) => {
        const phase = k.span(splash, (i % 3) * 0.065, 1);
        const side = Math.sign(drift);
        return k.at(
          245 + side * 56 + drift * phase,
          286 - height * Math.sin(Math.PI * phase),
          k.path('M-7 0Q-5-7 0-17L8 0Q9 10 0 11Q-9 12-7 0Z', '#f4ffff') + k.oval(0, 2, 5, 6, 'sky'),
          {
            angle: side * (69 - 128 * phase),
            scale: 0.71 + (i % 3) * 0.22,
            opacity: k.hold(phase, 0, 0.13, 0.69, 1),
          }
        );
      })
      .join('')
  );
}

function walk(k, t) {
  const travel = 19 * k.swing(t);
  const step = k.swing(t, 4);
  const rise = 6 * step * step;
  const leg = (x, v, fur) =>
    k.at(x, -33, k.line('M0-5L0 21', fur, 15) + k.oval(4, 23, 13, 9, 'paper'), { angle: 39 * v });
  return (
    grass(k, t) +
    tree(k, 49, 224, 0.61) +
    k.path('M0 305Q256 262 480 292V338Q175 306 0 354Z', '#ebc591') +
    k.at(
      travel,
      0,
      friend(k, t, 'bunny', 126, 304, 220, {
        look: [1, 0.4],
        foot: 31 * step,
        lift: rise,
        paws: [
          [-68, -99],
          [81, -113],
        ],
      }) +
        k.shadow(327, 303, 92) +
        k.at(
          313,
          303 - rise,
          k.at(
            -37,
            -51,
            k.path('M7 8Q-45-3-52-38C-52-56-35-56-29-39Q-26-26 8-14Z', 'wood') +
              k.path('M-52-31Q-55-59-41-49L-28-39L-31-32L-39-34L-40-21Z', 'paper'),
            { angle: 12 * k.swing(t, 5) }
          ) +
            leg(-18, -step, '#934b31') +
            leg(49, step, '#934b31') +
            k.path(
              'M-43-68Q-21-76 18-69Q28-106 67-86Q83-29 40-27H-42C-66-29-64-62-43-68Z',
              'wood'
            ) +
            k.path('M2-31Q39-46 31-73L65-81Q78-24 34-26Z', 'paper') +
            leg(-42, step, 'wood') +
            leg(23, -step, 'wood') +
            k.line('M25-78L66-68', 'teal', 12) +
            k.oval(57, -52, 8, 9, 'gold') +
            k.at(
              52,
              -108,
              k.oval(0, 0, 44, 37, 'wood') +
                k.path('M13-34Q26-29 29-8Q72-11 60 15Q52 32 9 25Z', 'paper') +
                k.path('M19 18Q15 48 32 43Q38 41 36 21Z', 'pink') +
                k.line('M12 12Q24 29 44 14', '#502137', 4) +
                k.oval(57, -1, 12, 9, '#432435') +
                eye(k, 16, -10, 11, k.beat(t, 0.68, 0.76), 3) +
                k.at(
                  -24,
                  -21,
                  k.path('M10 1C-16-18-42 33-22 49Q8 62 10 1Z', '#7e422d') +
                    k.line('M-8 7Q-21 17-22 29', '#ac6a43', 5),
                  { angle: 9 * step }
                ),
              { angle: 4 * step }
            ) +
            k.line('M-123-82Q-54-39 24-76', 'red', 8) +
            k.line(k.disc(24, -76, 6), 'gold', 4)
        )
    )
  );
}

export function lounger(k, x, y, scale, tilt = 0) {
  return k.at(
    x,
    y,
    k.line('M-99-7L93-109M-94-138L92-9M-21-219L134-41M-10-44L118-104', '#824828', 17) +
      k.path('M-149-207L-21-232Q-6-94 151-97L47-57Q-90-63-149-207Z', 'paper') +
      repeat(4, (i) =>
        k.at(
          i * 32,
          0,
          k.path(
            k.d`M-149 ${-207 - i * 6}l18-4Q-88-89 46 ${-57 - 10 * i}l-20 1Q-114-79-149 ${-207 - i * 6}Z`,
            i % 2 ? 'coral' : 'teal'
          )
        )
      ) +
      k.line('M-155-221L-64-78L37-64M-113-53L101-121M85-27L-30-114', 'wood', 12) +
      k.oval(-36, -88, 9, 9, 'navy'),
    { scale, angle: tilt }
  );
}

function gathering(k, t) {
  const fall = k.hold(t, 0.13, 0.56, 0.67, 0.95);
  return (
    grass(k, t) +
    mushroom(k, 80, 303, 0.57, -12) +
    mushroom(k, 407, 291, 0.47, 10) +
    k.line('M153 243Q166 56 258 75T322 210', '#a05224', 15) +
    mushroom(k, 253, 161 + 94 * fall, 0.63, -23 + 19 * fall) +
    mushroom(k, 197, 245, 0.56, -6) +
    mushroom(k, 282, 260, 0.56, 19) +
    k.path('M119 195Q239 225 357 195L318 293Q221 320 157 291Z', 'wood') +
    k.line(
      'M121 197Q240 217 356 197M151 241Q240 254 339 239M164 273Q212 284 328 277',
      '#ffca7e',
      12
    ) +
    repeat(6, (i) =>
      k.at(161 + 32 * i, 215, k.line('M0 0L0 71', '#88492f', 7, 0.6), { angle: -12 + 4 * i })
    )
  );
}

function swingSeat(k, t) {
  const travel = 45 * k.swing(t);
  const rise = 6 * k.swing(t) ** 2;
  return (
    grass(k, t) +
    both((s) => k.line(k.d`M${240 + s * 172} 302L${240 + s * 112} 57`, 'wood', 21)) +
    k.line('M73 49H401', '#89532f', 22) +
    k.shadow(240, 302, 119) +
    both((s) => k.line(k.d`M${239 + 81 * s} 51l${travel} ${214 - rise}`, '#3e4266', 7)) +
    k.at(
      239 + travel,
      54 - rise,
      k.path(k.pill(0, 213, 191, 28, 8), 'coral') +
        k.line('M-84 206H60', '#ffedaa', 6) +
        friend(k, t, 'pup', 0, 199, 173, {
          mood: 'joy',
          foot: 33,
          shadow: 0,
          paws: [
            [-140 - 0.66 * travel, -123],
            [140 - 0.66 * travel, -127],
          ],
        })
    )
  );
}

function picnic(k, t) {
  const smoke = (t * 2) % 1;
  return (
    grass(k, t) +
    k.shadow(249, 303, 163) +
    k.line('M268 198L155 303M211 198L336 303M200 256H293', 'navy', 14) +
    k.oval(156, 299, 23, 23, 'navy') +
    k.oval(156, 299, 11, 11, 'steel') +
    k.path('M112 135Q114 234 230 234Q361 234 365 135Z', 'red') +
    k.oval(238, 139, 128, 26, 'navy') +
    repeat(8, (i) => k.line(k.d`M${142 + i * 26} 121v33`, 'steel', 5)) +
    repeat(3, (i) =>
      k.at(
        168 + i * 68,
        140,
        k.line('M-13 3Q-3-27 21 3', '#de703d', 24) + k.line('M-9-3L-2 2M0-12L6-5', '#883027', 4),
        { angle: i * 39 - 61 }
      )
    ) +
    k.steam(218, 114, t, { size: 56 }) +
    k.puff(277, 76, 37, smoke)
  );
}

function dive(k, t) {
  const u = k.swing(t);
  return (
    water(k, t, 0, 'teal') +
    k.path('M-6 320Q217 279 496 330V362H-6Z', '#ffc571') +
    leaf(k, 64, 330, -76, 1.52, 'pine') +
    leaf(k, 410, 336, -104, 1.6) +
    fish(k, 111 + 47 * u, 255, 0.72, t) +
    k.at(
      252 + 26 * u,
      149 + 18 * k.swing(t, 2),
      k.at(
        -84,
        37,
        k.oval(-12, 0, 81, 39, 'navy') +
          k.path(k.pill(-28, -28, 118, 36, 16), 'gold') +
          both((s) =>
            k.at(
              -72,
              12 * s,
              k.line('M0 0L-39-5', 'navy', 21) + k.path('M-39-14L-96-28L-94 15L-39 6Z', 'coral'),
              { angle: s * 13 + 10 * k.swing(t, 3) }
            )
          ),
        { angle: -15, scale: 0.76 }
      ) +
        portrait(k, t, 'bear', {
          extra:
            k.path(k.pill(0, -8, 157, 72, 25), 'navy', 0.86) +
            k.path(k.pill(0, -6, 139, 56, 17), 'sky', 0.62) +
            both((s) => k.oval(34 * s, -4, 12, 12, 'navy') + k.oval(32 * s - 2, -7, 4, 4, 'paper')),
        }) +
        k.line('M15 48H85Q111 46 109-10V-92', 'gold', 14) +
        k.path(k.pill(109, -92, 25, 31, 5), 'coral') +
        k.oval(1, 46, 22, 17, 'navy') +
        k.oval(2, 46, 14, 12, 'steel') +
        k.line('M-3 42V49M4 42V49', 'navy', 3.3),
      { angle: 8 + 5 * u }
    ) +
    repeat(6, (i) => {
      const rise = (2 * t + i / 6) % 1;
      return k.at(
        383 + 18 * u + 42 * rise + 11 * k.swing(t, 3, i / 4),
        132 + 13 * k.swing(t, 2) - 117 * rise,
        k.oval(0, 0, 7 + i, 7 + i, '#d7faff', 0.66) + k.oval(-2, -3, 3, 3, '#f1ffff'),
        { opacity: k.hold(rise, 0, 0.1, 0.83, 1) }
      );
    })
  );
}

export const park = {
  spacer: card('sky', walk, 0.424, 5100, 0),
  wędka: card('sky', rod, 0.36, 4600, 0),
  złowić: card('sky', catchFish, 0.56, 4700, 0),

  zbierać: card('mint', gathering, 0.31, 4500, 0),
  działka: card(
    'sky',
    (k, t) =>
      hills(k) +
      cabin(k, 123, 238, 0.91, { wall: 'wood' }) +
      tree(k, 398, 235, 0.73, 3 * k.swing(t)) +
      repeat(3, (i) =>
        k.at(
          167 + i * 88,
          260 + i * 15,
          k.path('M-48-28H36L71 32H-41Z', 'wood') +
            leaf(k, 0, 0, 239, 1.1) +
            leaf(k, 1, 1, -29, 0.94) +
            k.oval(0, 0, 17, 14, 'coral')
        )
      ) +
      daisy(k, 58, 291, 0.7, 'gold'),
    0.36,
    4600,
    0
  ),
  ognisko: card(
    'night',
    (k, t) =>
      k.moon(382, 62, 38) +
      fir(k, 80, 261, 0.78) +
      fir(k, 412, 276, 0.62) +
      k.shadow(230, 306, 169) +
      repeat(7, (i) => stone(k, 101 + 43 * i, 287 + 22 * k.swing(i / 14), 0.32, 0, 'steel')) +
      fire(k, 227, 280, 1.18, t) +
      k.line('M465 60L227 171', 'wood', 9) +
      k.at(256, 154, k.path(k.pill(0, 0, 67, 33, 12), 'paper'), { angle: -22 }),
    0.41,
    4800,
    0
  ),
  leżak: card(
    'sky',
    (k, t) =>
      water(k, t, 147, 'teal') +
      k.path('M0 221Q288 205 480 234V360H0Z', 'gold') +
      k.shadow(226, 309, 178) +
      lounger(k, 232, 303, 1.02, 3 * k.swing(t, 2)) +
      k.sun(386, 80, 36, t),
    0.46,
    4900,
    0
  ),
  huśtawka: card('sky', swingSeat, 0.33, 4400, 0),
  'wesołe miasteczko': card(
    'dusk',
    (k, t) =>
      ferris(k, 206, 163, 1.03, t) +
      k.path('M317 216L381 135L456 216V296H317Z', 'coral') +
      k.path('M345 215L381 135L421 215H406V296H356V215Z', 'paper') +
      k.path('M368 295L381 224L396 295Z', 'navy') +
      k.line('M381 136V92', 'navy', 6) +
      k.path('M382 94L429 111L382 128Z', 'gold'),
    0.34,
    5600
  ),
  sanki: card(
    'sky',
    (k, t) =>
      ridge(k) +
      fir(k, 412, 245, 0.77, true) +
      k.path('M0 145Q146 228 480 246V360H0Z', '#f1faff') +
      k.at(
        238 + 49 * k.swing(t),
        244,
        both((s) =>
          k.at(
            0,
            17 * s,
            k.line('M-130-2H97Q163-3 145-49', '#8b4937', 13) +
              k.line('M-94-44V-7M89-44V-9', 'red', 18)
          )
        ) +
          repeat(3, (i) =>
            k.at(
              0,
              -72 + 15 * i,
              k.path(k.pill(0, 0, 258, 15, 4), 'wood') + k.line('M-120-5H120', '#f4bd86', 4)
            )
          ) +
          k.line('M126-64Q209-81 211 11', 'coral', 6),
        { angle: 9 }
      ) +
      k.puff(73, 228, 23, (t * 3) % 1),
    0.46,
    4400,
    0
  ),
  grill: card('sky', picnic, 0.31, 4300, 0),
  nurkować: card('sky', dive, 0.45, 4400, 0),
};
