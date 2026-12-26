import { friend } from '../people/actors.mjs';
import { things } from '../first/things.mjs';
import { trip } from '../first/trip.mjs';
import { card, sparkle, both, repeat } from './common.mjs';

export function pencil(k, x, y, angle = 0, scale = 1, tone = 'gold') {
  return k.at(
    x,
    y,
    k.path(k.pill(0, -88, 26, 135, 5), tone) +
      k.line('M-7-135V-28', 'paper', 4, 0.75) +
      k.path('M-13-25H13L0 1Z', '#f4bd86') +
      k.path('M-5-8H5L0 1Z', 'navy') +
      k.path(k.pill(0, -155, 27, 17, 5), 'coral') +
      k.path(k.pill(0, -144, 28, 12, 3), 'steel'),
    { angle, scale }
  );
}

export function streamer(k, t) {
  return (
    k.line('M-6 7Q227 134 490 5', '#9d3e42', 5) +
    repeat(9, (i) =>
      k.at(
        30 + i * 52,
        23 + 45 * Math.sin((Math.PI * (i + 0.1)) / 8.3),
        k.path('M-24 0H24L0 48Z', ['teal', 'coral', 'gold', 'plum'][i % 4]),
        { angle: 21 - 5 * i + 5 * k.swing(t, 2, i * 0.1) }
      )
    )
  );
}

function videoGame(k, t) {
  const press = k.beat(t, 0.22, 0.46);
  return (
    k.shadow(236, 294, 179) +
    k.at(
      240,
      172,
      k.solid(
        'M-172 53Q-150-86-108-91Q-51-101 0-84Q44-98 97-91Q142-96 170 46C192 141 131 137 74 61H-74Q-196 183-172 53Z',
        'navy',
        10
      ) +
        k.path(k.pill(-88, -23, 91, 32, 8), 'steel') +
        k.path(k.pill(-88, -23, 32, 93, 9), 'steel') +
        k.line('M-98-51V-34M-117-32H-99', '#fff1d2', 6) +
        ['gold', 'coral', 'teal', 'plum']
          .map((tone, i) =>
            k.at(
              91 + 34 * k.swing(i / 4),
              -19 + 34 * k.swing(i / 4, 1, -0.25),
              k.oval(0, 0, 20, 20, '#252640') +
                k.oval(0, -3 + (i === 1 ? press * 5 : 0), 16, 16, tone) +
                k.oval(-4, -9, 6, 3, 'paper', 0.75)
            )
          )
          .join('') +
        both((s) => k.oval(s * 35, 24, 25, 24, '#1c1c38') + k.oval(s * 32, 20, 16, 16, 'steel')),
      { angle: 6 * k.swing(t, 2) }
    ) +
    k.burst(366, 149, 35, k.span(t, 0.32, 0.6), { tone: 'gold' })
  );
}

function board(k, t) {
  const jump = k.hold(t, 0.1, 0.48, 0.72, 0.95);
  const piece = (x, y, tone) =>
    k.at(
      x,
      y,
      k.oval(0, 2, 24, 11, '#443347', 0.29) +
        k.path('M-22 0Q-5-16-12-33H12Q5-15 22 0Q0 14-22 0Z', tone) +
        k.oval(0, -37, 17, 17, tone) +
        k.oval(-5, -44, 6, 4, 'paper', 0.74)
    );
  return (
    k.at(
      218,
      190,
      k.solid(k.pill(0, 0, 349, 224, 20), 'wood', 9) +
        k.path(k.pill(0, -5, 330, 204, 15), 'paper') +
        repeat(18, (i) =>
          k.path(
            k.pill(-124 + 52 * (i % 6), -66 + 62 * Math.floor(i / 6), 47, 51, 7),
            ['#f1cb85', '#a1d9e3', '#e4b7cf', '#8ed8ac'][(i * 3 + Math.floor(i / 6)) % 4]
          )
        ) +
        piece(-125 + 104 * jump, 54 - 44 * k.beat(t, 0.17, 0.48), 'red') +
        piece(84, -51, 'teal') +
        piece(14, 2, 'plum'),
      { angle: -8 }
    ) +
    k.at(376, 232 - 24 * k.beat(t, 0.07, 0.29), things.dice(k, t), {
      scale: 0.63,
      angle: 16 + 94 * jump,
    })
  );
}

function crossword(k, t) {
  const fill = k.hold(t, 0.16, 0.51, 0.73, 0.98);
  return (
    k.shadow(218, 306, 159) +
    k.at(
      204,
      180,
      k.solid(k.pill(0, 0, 277, 286, 13), 'paper', 8) +
        repeat(49, (i) =>
          k.path(
            k.pill(-102 + (i % 7) * 34, -104 + Math.floor(i / 7) * 34, 31, 31, 1),
            [0, 5, 9, 10, 12, 15, 19, 21, 27, 29, 33, 36, 38, 39, 43, 48].includes(i)
              ? 'navy'
              : '#ddd6c9'
          )
        ) +
        repeat(7, (i) => k.path(k.pill(-102 + 34 * i, -2, 31, 31, 1), '#fff4c9')) +
        repeat(5, (i) =>
          k.at(-68 + 34 * i, -3, k.write('KOTKI'[i], 0, 0, 21, 'navy'), {
            opacity: k.ramp(fill, 0.15 * i, 0.14 + 0.15 * i),
          })
        ) +
        pencil(k, -68 + 151 * fill, 4, 43, 1.12),
      { angle: -5 }
    )
  );
}

function collection(k, t) {
  const stamps = ['palm', 'castle', 'car', 'plane', 'tent', 'bike'];
  return (
    k.shadow(239, 302, 189) +
    k.solid(k.pill(240, 179, 379, 250, 20), 'navy', 10) +
    stamps
      .map((thing, i) =>
        k.at(
          117 + 121 * (i % 3),
          121 + 114 * Math.floor(i / 3),
          k.path(k.pill(0, 0, 99, 94, 5), i % 2 ? 'cream' : 'sky') +
            k.at(0, 0, trip[thing](k, t), { scale: 0.42 }),
          { angle: 3 * k.swing(t, 1, i / 6) }
        )
      )
      .join('') +
    sparkle(k, 381, 74, t)
  );
}

function draw(k, t) {
  const u = k.hold(t, 0.06, 0.67, 0.8, 0.99);
  const points = [
    [109, 233],
    [109, 157],
    [192, 83],
    [275, 157],
    [275, 233],
    [109, 233],
  ];
  let tip = points[0];
  const house = points
    .slice(1)
    .map(([x, y], i) => {
      const part = k.span(u, i / 5, (i + 1) / 5);
      if (!part) return '';
      const [a, b] = points[i];
      tip = [k.lerp(a, x, part), k.lerp(b, y, part)];
      return k.line(k.d`M${a} ${b}L${tip[0]} ${tip[1]}`, 'blue', 8);
    })
    .join('');
  return (
    k.solid(k.pill(201, 169, 313, 259, 16), 'paper', 9) +
    k.line('M148 220V173H189V220M228 178h25v25h-25Z', '#d4c7b5', 6) +
    house +
    pencil(k, tip[0], tip[1], 43, 1.31) +
    k.hand(tip[0] + 71, tip[1] - 69, 102, { angle: -61, whose: 'rudek', pose: 'grab' })
  );
}

function knitting(k, t) {
  const needle = 5 * k.swing(t, 5);
  return (
    k.shadow(232, 303, 197) +
    k.line(k.d`M107 247Q116 316 200 287T374 ${213 + needle}`, 'red', 8) +
    k.at(
      116,
      242,
      k.oval(0, 0, 73, 71, 'red') +
        repeat(7, (i) =>
          k.at(0, 0, k.line('M-50 37Q-30-46 60-27', '#ffa181', 5, 0.77), { angle: i * 47 })
        ),
      { angle: 6 * k.swing(t, 3) }
    ) +
    both((s) =>
      k.at(290, 152, k.line('M0 108V-130', 'wood', 12) + k.oval(1, -127, 11, 11, 'gold'), {
        angle: s * (37 + needle),
      })
    ) +
    k.at(
      284,
      211,
      k.path('M-80-56Q-15-88 84-59L74 79L-86 67Z', 'coral') +
        repeat(5, (j) =>
          k.at(
            0,
            -50 + j * 25,
            k.line(
              'M-66 0l11 9 11-9 11 9 11-9 11 9 11-9 11 9 11-9 11 9 11-9 11 9 11-9',
              j % 2 ? 'cream' : 'red',
              8
            )
          )
        ),
      { angle: needle * 0.6 }
    )
  );
}

function party(k, t) {
  return (
    streamer(k, t) +
    friend(k, t, 'fox', 154, 313, 195, {
      mood: 'joy',
      foot: 23,
      lift: 14 * k.beat(t, 0.11, 0.44),
      paws: [
        [-88, -156],
        [82, -93],
      ],
    }) +
    friend(k, t, 'bear', 320, 314, 202, {
      mood: 'laugh',
      lean: 7 * k.swing(t, 3),
      paws: [
        [-85, -168],
        [87, -142],
      ],
    }) +
    repeat(14, (i) => {
      const u = (t + i * 0.13) % 1;
      return k.at(
        30 + i * 31,
        40 + 263 * u,
        k.path(k.pill(0, 0, 8, 17, 3), ['coral', 'teal', 'gold'][i % 3]),
        { angle: 720 * t + i * 45, opacity: k.hold(u, 0, 0.2, 0.77, 1) }
      );
    })
  );
}

function repair(k, t) {
  const tap = k.hold(t, 0.12, 0.32, 0.39, 0.65) + k.beat(t, 0.66, 0.98);
  const down = k.hold(t, 0.28, 0.39, 0.88, 1);
  return (
    k.table(237, 322, 421, 111) +
    k.shadow(161, 226, 123) +
    k.path('M73 221V124L148 60L225 119V223Z', 'wood') +
    k.path('M223 119L268 106V209L223 223Z', '#924929') +
    k.path('M78 123L149 65L219 121V139L149 90L78 143Z', '#924929', 0.7) +
    k.line('M78 154H220M78 195H220', '#9e5430', 4, 0.69) +
    k.line('M80 159H210M80 200H210', '#ffd396', 3, 0.54) +
    k.path('M36 130L141 38L197 39L286 104L255 131L157 60L58 141Z', 'red') +
    k.line('M45 131L149 50L246 129', 'coral', 20) +
    k.line('M42 126L147 43L246 119', '#ffbf9b', 6) +
    k.oval(147, 142, 36, 36, 'cream') +
    k.oval(147, 143, 30, 30, 'navy') +
    k.line('M147 190L131 198', '#703b31', 14) +
    k.oval(132, 197, 7, 7, 'gold') +
    k.path(k.pill(152, 218, 191, 21, 5), 'wood') +
    k.line('M62 210H240', '#ffca80', 6) +
    k.bird(102, 103, 54, { tone: 'sky', wing: k.beat(t, 0.31, 0.59), open: down }) +
    k.at(
      356,
      211,
      k.path(k.pill(0, 0, 131, 45, 6), 'wood') +
        k.line('M-54-17H55', '#ffdf94', 6) +
        k.line(k.d`M-29-24V${-62 + 20 * down}h-9h19`, 'navy', 7)
    ) +
    k.at(388, 106 + 22 * tap, things.hammer(k, t), { scale: 0.73, angle: -46 - 40 * tap }) +
    k.burst(327, 164, 37, k.span(t, 0.27, 0.55), { tone: 'orange', count: 6, width: 6 }) +
    k.at(
      222,
      239,
      k.path(k.pill(0, 0, 145, 22, 4), 'gold') +
        repeat(9, (i) => k.line(k.d`M${-55 + 14 * i}-8v${i % 2 ? 7 : 11}`, '#8e5527', 2.6)),
      { angle: -4 }
    )
  );
}

export const pastimes = {
  rozrywka: card('lilac', videoGame, 0.37),
  'gra planszowa': card('mint', board, 0.44, 5100, 0),
  krzyżówka: card('butter', crossword, 0.46),
  kolekcja: card('peach', collection, 0.34),
  rysować: card('mint', draw, 0.53, 5000),
  'robić na drutach': card('sky', knitting, 0.32),
  impreza: card('lilac', party, 0.31),
  taniec: card(
    'rose',
    (k, t) =>
      friend(k, t, 'bunny', 225 + 18 * k.swing(t, 2), 314, 229, {
        mood: 'joy',
        lift: 25 * k.beat(t, 0.12, 0.43),
        lean: 13 * k.swing(t, 3),
        foot: 34,
        paws: [
          [-106, -151 + 55 * k.swing(t, 3)],
          [104, -164 - 45 * k.swing(t, 3)],
        ],
      }) +
      k.note(90, 99 + 25 * k.swing(t), 31, 'plum', true) +
      k.note(364, 97 - 17 * k.swing(t), 29, 'red') +
      k.note(417, 221 + 31 * k.swing(t, 2), 22, 'teal', true),
    0.42
  ),
  'bawić się': card(
    'sky',
    (k, t) =>
      friend(k, t, 'cat', 147, 277, 192, { mood: 'joy', look: [1, 0] }) +
      friend(k, t, 'pup', 333, 265, 185, { mood: 'laugh', look: [-1, 0] }) +
      k.path('M90 204L250 245L383 210L383 298L249 327L90 288Z', 'wood') +
      k.path('M92 204L246 237L224 269L51 231ZM247 239L381 210L424 238L280 267Z', '#ffcb76') +
      k.at(230, 136 - 64 * k.beat(t, 0.12, 0.62), things.dice(k, t), {
        scale: 0.38,
        angle: 360 * t,
      }),
    0.46
  ),
  majsterkować: card('butter', repair, 0.31),
  nuda: card(
    'sky',
    (k, t) =>
      friend(k, t, 'mouse', 159, 308, 235, {
        mood: 'bored',
        lean: 4 * k.swing(t),
        head: 9,
        paws: [
          [-76, -133],
          [62, -69],
        ],
      }) +
      k.clock(359, 118, 74, { hour: 9, minute: 24 + 8 * k.swing(t), tone: 'plum' }) +
      k.at(348, 262, k.line('M-33 0v.1M0 0v.1M33 0v.1', 'navy', 13), {
        opacity: 0.55 + 0.36 * k.swing(t, 2),
      }),
    0.42
  ),
};
