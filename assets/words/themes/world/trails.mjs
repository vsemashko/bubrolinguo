import { friend, portrait } from '../people/actors.mjs';
import { trip } from '../first/trip.mjs';
import { signs } from '../first/signs.mjs';
import { card, sparkle, repeat, both } from './common.mjs';
import { ridge, tree, fir, hills, water, cloud } from './scenery.mjs';

export function landmark(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path('M-132-151H132V-9H-132Z', '#b57559') +
      k.path('M-122-115L-91-147H131V-12H-122Z', '#db985c') +
      k.path('M-33-15V-79C-33-128 33-128 33-79V-15Z', 'wine') +
      k.line('M-31-16V-79C-31-126 31-126 31-79V-16', '#773747', 7) +
      k.line('M0-110V-18M-28-76H29', '#dda074', 5) +
      both((s) =>
        k.at(
          88 * s,
          0,
          k.path('M-17-40V-87A17 17 0 1 1 17-87V-40Z', 'navy') +
            k.line('M0-102V-42M-16-75H16', '#ffca87', 5) +
            k.line('M-18-39H18', 'cream', 7) +
            k.oval(-80 * s, -51, 3.8, 3.8, 'gold')
        )
      ) +
      k.path('M-138-148H138V-109H-138Z', '#69314a', 0.35) +
      [-126, -49, 49, 126]
        .map((i) =>
          k.at(
            i,
            0,
            k.path(k.pill(0, -76, 30, 133, 4), 'paper') +
              k.line('M-6-117V-26M5-117V-26', '#eac595', 5) +
              k.path(k.pill(0, -127, 43, 16, 5), 'cream') +
              k.path(k.pill(0, -22, 43, 14, 4), 'cream') +
              k.line('M-18-128H18M-17-24H17', '#fff8e0', 4)
          )
        )
        .join('') +
      k.path('M-161-142L0-230L161-142Z', 'wood') +
      k.path('M-127-151L0-218L127-151Z', 'cream') +
      k.path('M-94-157L0-206L94-157Z', '#d58d57') +
      k.line('M-150-140H150', '#954d3c', 19) +
      k.line('M-153-145H153', '#ffdfab', 7) +
      k.path(k.pill(0, -9, 318, 24, 6), 'wood') +
      k.line('M-152-15H152', '#ffdbab', 8) +
      k.path(k.pill(0, 7, 344, 16, 5), 'cream') +
      k.clock(0, -179, 27, { hour: 10, minute: 12 + 8 * k.swing(t), tone: 'wine' }),
    { scale }
  );
}

export function marker(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.line('M0 0V-184', '#864830', 19) +
      k.path('M-65-162H61L95-142L61-121H-65Z', 'gold') +
      k.path('M72-115H-74L-103-94L-74-74H72Z', 'coral') +
      k.oval(0, -141, 5, 5, 'navy') +
      k.oval(0, -94, 5, 5, 'navy'),
    { scale }
  );
}

export function ferris(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.line('M-81 144L0 0L82 144', 'navy', 17) +
      k.line('M-112 143H104', 'coral', 20) +
      k.line(k.disc(0, 0, 120), '#8f3841', 11) +
      k.line(k.disc(0, 0, 83), 'coral', 7) +
      repeat(10, (i) => {
        const phase = t * 0.2 + i / 10;
        const x = 120 * k.swing(phase),
          y = 120 * k.swing(phase, 1, 0.75);
        return (
          k.line(k.d`M0 0L${x} ${y}`, 'orange', 5) +
          k.at(
            x,
            y,
            k.line('M-20 23L0 0L20 23', 'navy', 4) +
              k.path(k.pill(0, 24, 51, 29, 9), i % 2 ? 'teal' : 'coral') +
              k.line('M-17 19H17', 'paper', 5),
            { angle: 6 * k.swing(t, 3, phase * 2) }
          )
        );
      }) +
      k.oval(0, 0, 26, 26, 'gold') +
      k.star(0, 0, 16, 'paper'),
    { scale }
  );
}

function cascade(k, t) {
  return (
    ridge(k) +
    k.path('M0 116Q145 73 260 107L423 97L480 132V313H0Z', '#7a7585') +
    k.path('M0 124L74 136L98 231L165 296H0ZM480 116L401 141L347 255L440 319H480Z', '#4a5172') +
    k.path(
      'M0 74Q83 76 161 105L169 138L68 121L0 149ZM317 103Q405 88 483 44V144L382 117L325 127Z',
      'pine'
    ) +
    k.path('M171 92Q233 107 306 90L350 286H127Z', 'sky') +
    repeat(10, (i) => {
      const u = (t * 4 + 0.137 * i) % 1;
      const x = 178 + i * 13 + 3 * (i - 4) * u;
      return k.line(
        k.d`M${x} ${98 + 157 * u}l${(i - 4) * 1.3} 33`,
        '#e9ffff',
        7,
        0.86 * k.hold(u, 0, 0.14, 0.82, 1)
      );
    }) +
    water(k, t, 265, 'teal') +
    repeat(8, (i) =>
      k.puff(130 + i * 31, 260 - 11 * k.swing(t, 3, i / 6), 39, (t * 3 + i / 7) % 1, {
        tone: '#efffff',
      })
    ) +
    fir(k, 47, 291, 0.56) +
    fir(k, 428, 270, 0.75)
  );
}

function coast(k, t) {
  const pulse = 4 * k.swing(t);
  return (
    hills(k) +
    water(k, t, 190, 'teal') +
    k.path('M0 170Q149 146 236 191L194 231L81 272L198 368H0Z', 'wood') +
    k.path('M0 156L89 143L188 163L239 190L20 237H0Z', 'leaf') +
    k.at(
      145,
      205,
      k.path('M-38 0L-22-126H21L40 0Z', 'paper') +
        k.path('M-28-98L24-99L29-67H-31ZM-34-47H34L38-18H-36Z', 'red') +
        k.path(k.pill(0, -121, 70, 14, 4), 'navy') +
        k.path(k.pill(0, -147, 46, 36, 4), 'gold') +
        k.path('M-31-163L0-188L29-163Z', 'navy')
    ) +
    k.path(k.d`M157 61L458 ${80 + 11 * pulse}L410 ${122 + 11 * pulse}Z`, '#fffebe', 0.4) +
    k.at(pulse, 0, k.line('M198 198Q136 253 83 277L178 361', '#eaffff', 12)) +
    cloud(k, 366, 88, 0.67)
  );
}

function zip(k, t) {
  const u = k.ramp(t, 0, 1);
  const x = 119 + 253 * u,
    y = 27 + 68 * u;
  return (
    ridge(k) +
    hills(k) +
    k.line('M-20-10L515 133', 'navy', 9) +
    k.at(
      x,
      y,
      k.line('M-74 84L0 0L45 77', 'navy', 7) +
        k.oval(0, 0, 16, 16, 'orange') +
        k.oval(0, 0, 12, 12, 'gold') +
        k.oval(0, 0, 5, 5, 'navy') +
        friend(k, t, 'fox', -24, 206, 175, {
          mood: 'joy',
          foot: 30 + 9 * k.swing(t, 2),
          lean: 9,
          shadow: 0,
          paws: [
            [-117, -193],
            [83, -237],
          ],
          coat: 'teal',
          chest:
            k.line('M-53-57Q0-37 52-57M-46-101L-13-52L38-105', 'navy', 14) +
            k.path(k.pill(-10, -49, 27, 22, 6), 'gold'),
          hat:
            k.path('M-98-44Q-86-147 47-109Q74-90 88-44Z', 'gold') +
            k.line('M-99-42H89', 'orange', 12),
        }) +
        k.oval(-74, 84, 10, 9, 'coral') +
        k.oval(45, 77, 10, 9, 'coral') +
        k.motion(-114, 116, 43 + 20 * k.beat(t, 0, 1)),
      { opacity: k.hold(t, 0, 0.12, 0.86, 1) }
    )
  );
}

function route(k, t) {
  const u = k.hold(t, 0.1, 0.71, 0.83, 0.95);
  const points = [
    [87, 236],
    [136, 122],
    [211, 206],
    [276, 145],
    [345, 94],
  ];
  const stops = points
    .slice(1)
    .map(([x, y], i) => {
      const [a, b] = points[i],
        f = k.span(u, i * 0.25, (i + 1) * 0.25);
      return k.line(k.d`M${a} ${b}L${k.lerp(a, x, f)} ${k.lerp(b, y, f)}`, 'red', 12);
    })
    .join('');
  return (
    k.path('M44 76L178 37L302 77L425 36V271L302 318L178 277L44 324Z', 'paper') +
    k.path('M178 37L302 77V318L178 277ZM44 192L117 269L44 324Z', '#a7d790') +
    k.path('M302 77L425 36V271L302 318Z', 'sky') +
    k.line('M87 236L136 122L211 206L276 145L345 94', '#bcaaa3', 10) +
    stops +
    k.oval(87, 236, 16, 16, 'teal') +
    k.oval(87, 236, 8, 8, 'paper') +
    k.at(346, 79, trip.pin(k), { scale: 0.45 + 0.12 * k.beat(t, 0.59, 0.78) })
  );
}

export const trails = {
  wycieczka: card(
    'sky',
    (k, t) =>
      hills(k) +
      tree(k, 406, 221, 0.68) +
      k.at(237 + 27 * k.swing(t), 186, trip.bus(k, t), { scale: 1.55 }) +
      repeat(3, (i) =>
        k.at(
          135 + i * 73 + 27 * k.swing(t),
          177 + 4 * k.swing(t, 3, i / 3),
          portrait(k, t, ['cat', 'bear', 'pup'][i], { mood: 'joy' }),
          { scale: 0.27 }
        )
      ) +
      k.at(94, 278, trip.backpack(k, t, 'coral'), { scale: 0.6 }),
    0.35,
    5200,
    0
  ),
  przewodnik: card(
    'butter',
    (k, t) =>
      k.shadow(231, 302, 139) +
      k.at(
        225,
        166,
        k.solid(k.pill(0, 0, 214, 273, 15), 'teal', 12) +
          k.path(k.pill(6, 14, 179, 229, 10), 'paper') +
          k.path(k.pill(10, -6, 203, 251, 10), 'teal') +
          k.line('M-64-117V108', '#14777b', 9) +
          k.at(12, 9, trip.castle(k, t), { scale: 0.76 }) +
          k.at(38, -52, trip.flag(k, t), { scale: 0.29 }),
        { angle: -8 }
      ) +
      k.at(333, 245, trip.map(k, t), { scale: 0.7, angle: 14 }),
    0.47
  ),
  zwiedzać: card(
    'mint',
    (k, t) =>
      k.shadow(290, 271, 169) +
      landmark(k, 290, 256, 0.94, t) +
      friend(k, t, 'bear', 110, 303, 192, {
        look: [1, 0],
        paws: [
          [-41, -111],
          [68, -116],
        ],
        hold: k.at(14, -112, signs.camera(k, t), { scale: 0.62 }),
      }),
    0.39
  ),
  'zgubić się': card(
    'sky',
    (k, t) =>
      hills(k) +
      fir(k, 47, 266, 0.79) +
      fir(k, 409, 251, 0.9) +
      marker(k, 113, 298, 0.73) +
      friend(k, t, 'pup', 261, 307, 228, {
        mood: 'worry',
        head: 11 * k.swing(t),
        paws: [
          [-63, -98],
          [61, -91],
        ],
        hold: k.at(0, -76, trip.map(k, t), { scale: 0.68 }),
      }) +
      k.question(315, 56, 30 + 4 * k.swing(t)),
    0.37,
    4700,
    0
  ),
  wyspa: card(
    'sky',
    (k, t) =>
      k.sun(351, 86, 39, t) +
      water(k, t, 193, 'teal') +
      k.oval(230, 260, 184, 47, '#d7f4e3') +
      k.oval(230, 251, 169, 42, 'gold') +
      k.at(195, 153, trip.palm(k, t), { scale: 1.16, angle: 14 }) +
      k.at(256, 209, trip.palm(k, t), { scale: 0.62, angle: -11 }),
    0.32,
    5200,
    0
  ),
  szlak: card(
    'sky',
    (k, t) =>
      ridge(k) +
      hills(k) +
      k.path('M194 205Q379 229 263 263T241 365H76Q26 287 203 261T194 205Z', '#fed090') +
      fir(k, 68, 263, 0.53) +
      marker(k, 350, 312, 1.1) +
      k.at(328, 265, k.path(k.pill(0, 0, 47, 34, 4), 'paper') + k.line('M-21 0h42', 'red', 11)) +
      k.bird(155 + 24 * k.swing(t), 320, 50, { wing: k.beat(t, 0.1, 0.48) }),
    0.48,
    4800,
    0
  ),
  wybrzeże: card('sky', coast, 0.38, 5100, 0),
  zabytek: card(
    'peach',
    (k, t) =>
      tree(k, 66, 294, 0.46) +
      tree(k, 403, 276, 0.62) +
      k.shadow(226, 301, 191) +
      landmark(k, 235, 284, 1.04, t) +
      sparkle(k, 329, 139, t),
    0.3
  ),
  zamek: card(
    'sky',
    (k, t) =>
      hills(k) +
      fir(k, 56, 296, 0.57) +
      fir(k, 426, 301, 0.51) +
      k.at(237, 182, trip.castle(k, t), { scale: 1.46 }) +
      k.at(276, 92, trip.flag(k, t), { scale: 0.52 }),
    0.54,
    4800,
    0
  ),
  dolina: card(
    'sky',
    (k, t) =>
      ridge(k) +
      hills(k) +
      k.path('M-9 88Q153 196 199 361H0ZM489 96Q303 236 309 361H480Z', 'pine') +
      k.path('M235 229Q303 267 262 283T292 360H220Q155 296 229 281T235 229Z', 'sky') +
      fir(k, 62, 307, 0.77) +
      fir(k, 418, 290, 0.67) +
      cloud(k, 143 + 31 * k.swing(t), 72, 0.66),
    0.51,
    5500,
    0
  ),
  szczyt: card(
    'sky',
    (k, t) =>
      cloud(k, 112 + 17 * k.swing(t), 153, 0.66) +
      cloud(k, 389, 126, 0.64) +
      k.at(222, 250, trip.mountain(k, t), { scale: 1.77 }) +
      k.at(268, 71, trip.flag(k, t), { scale: 0.54 }),
    0.34,
    4900,
    0
  ),
  wodospad: card('sky', cascade, 0.51, 4700, 0),
  atrakcja: card(
    'butter',
    (k, t) =>
      ferris(k, 184, 167, 0.99, t) + k.at(355, 243, signs.camera(k, t), { scale: 0.94, angle: -7 }),
    0.41,
    5700
  ),
  'opalać się': card(
    'sky',
    (k, t) =>
      water(k, t, 167, 'teal') +
      k.sun(364, 90, 45, t) +
      k.path('M0 202Q204 248 480 191V360H0Z', 'gold') +
      k.at(
        224,
        246,
        k.path(k.pill(0, 0, 346, 146, 9), 'coral') +
          both((s) => k.line(k.d`M${140 * s}-66v134`, 'paper', 13)) +
          friend(k, t, 'cat', 96, 22, 191, {
            lean: -80,
            head: 32,
            shadow: 0,
            mood: 'smile',
            extra:
              both(
                (s) =>
                  k.oval(s * 34, -4, 30, 24, 'navy') + k.oval(s * 34 - 2, -10, 14, 6, '#789dae')
              ) + k.line('M-18-8H18', 'navy', 8),
          }),
        { angle: 5 }
      ) +
      sparkle(k, 95, 223, t),
    0.31,
    4800,
    0
  ),
  przygoda: card('sky', zip, 0.38, 4800, 0),
  trasa: card('mint', route, 0.58, 5200, 0),
};
