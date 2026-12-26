import { card, eye, grass, leaf, daisy, repeat } from './common.mjs';

// The same bird feeder attracts a sparrow, a pigeon and a crow. The beak, bib,
// markings and posture distinguish the visitors before the colours do.
export function visitor(k, t, kind = 'sparrow', wing = 0, peck = 0) {
  const pigeon = kind === 'pigeon',
    crow = kind === 'crow';
  const plumage = pigeon ? 'steel' : crow ? 'navy' : 'wood';
  const dark = crow ? '#1f2039' : pigeon ? '#596688' : '#754030';
  const cheek = crow ? '#525577' : pigeon ? 'teal' : 'paper';
  const nod = peck * 37 + 3 * k.swing(t, 2);
  return (
    k.line('M-25-40V-5h16M21-40V-5h16M-25-5h-9M21-5h-8', crow ? '#393049' : '#c35f30', 8) +
    k.at(
      -56,
      -58,
      k.path('M-7 8Q-28 2-94-11L-93-36L0-10Z', dark) +
        k.path('M-4-8Q-47-21-83-37Q-91-22-76-17L-5 5Z', plumage),
      { angle: 8 * wing + 7 * k.swing(t, 2), scale: crow ? 1 : 0.77 }
    ) +
    k.path('M-88-85C-58-128-7-125 24-144C53-159 98-106 82-58C63-1-45-4-88-85Z', plumage) +
    k.path('M-50-47Q18-63 66-99Q79-90 82-79C87-17-2 2-50-47Z', crow ? '#282845' : 'cream') +
    k.at(
      48,
      -94,
      k.path('M-56-25Q-26 13 3 19Q20 9 44-21L26-64L-32-53Z', cheek) +
        k.oval(2, -48, 52, 48, crow ? 'navy' : pigeon ? '#657597' : 'wood') +
        (pigeon
          ? k.line('M-35-22Q-8-4 19-17', '#91e3c2', 7) + k.line('M-29-12Q-10-2 2-7', '#976baf', 7)
          : crow
            ? k.path('M-28-75Q-40-98-55-93Q-49-75-45-69Z', dark)
            : k.path('M-44-65Q-18-109 30-80Q-26-87-44-65Z', dark) +
              k.path('M-39-45Q-25-66 16-52L38-46Q13-13-16-18Q-32-23-39-45Z', 'paper') +
              k.path('M26-30L41-40Q44-14 16-2L-2-12Z', '#502732')) +
        k.at(
          42,
          -48,
          k.path(
            crow ? 'M-3-8Q29-15 58 11Q16 30-6 10Z' : 'M0-8Q16-9 33 4Q13 23-5 13Z',
            crow ? dark : 'orange'
          ) + k.line(crow ? 'M2 5Q17 10 54 11' : 'M3 5L29 5', crow ? '#55536f' : '#9a4c29', 3.4),
          { angle: 12 * peck }
        ) +
        eye(k, 16, -53, crow ? 14 : 13, k.beat(t, 0.64, 0.71), 3) +
        k.oval(8, -30, 10, 5, '#ffb399', crow ? 0.38 : 0.72),
      { angle: nod, sy: pigeon ? 1.14 : 1 }
    ) +
    k.at(
      -5,
      -87,
      k.path('M20-12C1-44-56-36-102-5Q-77 28-33 36C-5 39 34 8 20-12Z', dark) +
        k.path('M20-11Q-2-49-83-12Q-46 17-17 19Q15 16 20-11Z', plumage) +
        (pigeon
          ? k.line('M-65-17l19 35M-43-24l20 38', dark, 10)
          : k.line('M-74-7l30 9M-55-15l29 9M-31-20l18 5', crow ? '#8189aa' : '#f1ba79', 5, 0.8)),
      { angle: 48 * wing - 8 }
    )
  );
}

function hen(k, t) {
  const bob = 5 * k.swing(t, 2);
  const peck = k.beat(t, 0.27, 0.54);
  const lift = k.hold(t, 0.1, 0.32, 0.71, 0.9);
  return (
    grass(k, t) +
    k.shadow(226, 307, 164) +
    k.oval(96, 296, 27, 34, 'paper') +
    k.line('M86 287q0-9 8-14', '#ffffff', 6) +
    k.line('M173 247v48h26M173 295l-15 7M271 244v54h24M271 298l-16 7', '#d07430', 12) +
    k.at(
      197 + 31 * lift,
      202 - 18 * lift + bob,
      k.at(
        -74,
        -20,
        k.path(
          'M0 25Q-54 21-85-7Q-81-21-51-20Q-103-56-72-73Q-51-73-27-55Q-54-102-31-104Q-3-100 31-23Z',
          'pine'
        ) + k.line('M-69-58Q-45-55-6-8M-26-83Q-6-57 11-27', '#89d5ad', 7),
        { angle: bob - 3 }
      ) +
        k.solid('M-114-21Q-31-50 30-58C134-87 140 70 11 80Q-95 87-114-21Z', 'orange', 9) +
        k.at(
          0,
          -16,
          k.path('M18-7C6-44-68-35-86 2Q-77 24-49 26Q-26 51-6 34Q25 23 18-7Z', 'coral') +
            k.line('M-66 4q13-8 26-9M-45 18q10-14 22-13', '#ffca74', 7),
          { angle: 21 * lift }
        ) +
        k.at(
          63,
          -28,
          k.path(
            'M-14-73Q-45-108-26-116Q-8-123-5-105Q0-140 20-130Q33-124 28-103Q44-117 51-102Q56-82 35-71Z',
            'red'
          ) +
            k.solid(
              'M-53-48C-52-108 50-115 58-51Q62-24 47 9L25 1L12 20L-9 8L-26 22L-46 2L-70 10Q-53-12-53-48Z',
              'paper',
              7
            ) +
            k.oval(54, -17, 13, 22, 'red') +
            k.path('M44-46Q68-50 84-32L45-28Z', 'gold') +
            eye(k, 19, -54, 15, k.beat(t, 0.5, 0.56), 3) +
            k.oval(16, -29, 13, 7, 'pink'),
          { angle: 39 * peck + (3 * bob) / 5 }
        )
    )
  );
}

function turkey(k, t) {
  const fan = k.hold(t, 0.06, 0.27, 0.75, 0.93);
  const nod = 5 * k.swing(t, 2);
  return (
    grass(k, t) +
    k.shadow(239, 303, 165) +
    repeat(11, (i) =>
      k.at(
        230,
        221,
        k.path('M-14-10Q-83-192-3-193Q74-194 14-10Z', i % 2 ? 'wood' : 'wine') +
          k.path('M-37-141Q-40-181-5-182Q31-186 33-141Q0-122-37-141Z', i % 2 ? 'gold' : 'orange') +
          k.line('M-29-130Q1-119 27-131', 'cream', 7) +
          k.line('M0-104V-40', '#813d2c', 5),
        { angle: (i - 5) * (8 + 9 * fan), sy: 0.82 + 0.16 * fan, sx: 0.75 + 0.22 * fan }
      )
    ) +
    k.line('M210 258v44h-15m15 0h19M268 261v41h22m-22 0h-14', '#c4612d', 10) +
    k.oval(236, 207, 96, 79, '#793e35') +
    k.oval(240, 189, 78, 79, 'wood') +
    k.path('M228 242Q169 224 173 173Q183 222 228 242Z', '#ffca78') +
    k.at(
      246,
      199,
      k.line('M6-4Q-4-45 16-84', '#327c97', 50) +
        k.oval(15, -79, 44, 43, 'teal') +
        k.oval(11, -82, 40, 39, 'sky') +
        k.path('M36-81Q70-83 82-61L36-56Z', 'gold') +
        k.line('M40-86Q61-84 56-46T47-12', 'red', 17) +
        k.line('M44-89q13 6 8 27', '#ff9c79', 5) +
        eye(k, 17, -88, 15, k.beat(t, 0.77, 0.84), 3),
      { angle: nod }
    )
  );
}

function stork(k, t) {
  const step = k.hold(t, 0.1, 0.27, 0.65, 0.82);
  const turn = 6 * k.swing(t, 2);
  return (
    grass(k, t) +
    daisy(k, 69, 279, 0.55) +
    daisy(k, 404, 259, 0.39, 'gold') +
    k.shadow(216, 313, 129) +
    k.line('M191 199V310h28m-28 0l17 9', '#d34934', 10) +
    k.at(
      222,
      198,
      k.line('M0 0v52', '#ce3928', 10) +
        k.at(0, 52, k.line('M0 0V60h31m-31 0l16 7', '#e85237', 10), { angle: -43 * step }),
      { angle: -14 * step }
    ) +
    k.path('M223 147Q124 120 68 212L136 205L115 225Q196 237 232 184Z', 'navy') +
    k.solid(
      'M97 171C138 123 217 138 247 113C286 82 306 173 266 205C205 252 126 197 97 171Z',
      'paper',
      9
    ) +
    k.path('M216 154Q156 130 98 169L64 202Q138 204 168 195L154 210Q213 208 216 154Z', 'navy') +
    k.line('M98 183Q144 157 186 164', '#7e809d', 7) +
    k.line('M251 162Q279 141 255 93Q248 71 278 71', '#fffaf0', 40) +
    k.at(
      269,
      74,
      k.oval(6, 0, 45, 43, 'paper') +
        k.path('M33-5L178 15L33 17Z', 'coral') +
        k.line('M35 9L159 14', '#b4382b', 3) +
        eye(k, 11, -4, 15, k.beat(t, 0.47, 0.54), 3) +
        k.oval(9, 21, 11, 6, 'pink'),
      { angle: turn + 12 * step }
    )
  );
}

export const birds = {
  gołąb: card(
    'peach',
    (k, t) => {
      const peck = k.beat(t, 0.54, 0.71);
      return (
        k.shadow(236, 308, 148) +
        k.at(226, 307, visitor(k, t, 'pigeon', k.beat(t, 0.12, 0.34), peck), {
          scale: 1.26,
          angle: 13 * peck,
        }) +
        k.oval(383, 310, 9, 5, 'gold', 1 - peck) +
        k.oval(397, 290, 8, 5, 'gold') +
        k.oval(353, 325, 6, 4, 'orange')
      );
    },
    0.3
  ),
  bocian: card('sky', stork, 0.43, 4800, 0),
  kura: card('butter', hen, 0.64, 4600, 0),
  indyk: card('mint', turkey, 0.38, 4800, 0),
  wróbel: card(
    'sky',
    (k, t) => {
      const hop = k.beat(t, 0.14, 0.42);
      return (
        k.line('M-4 289Q211 243 490 283', '#9d5a39', 27) +
        k.line('M16 276L138 261', '#e2a766', 6) +
        leaf(k, 86, 272, 153, 1.3) +
        leaf(k, 385, 272, -24, 1.4) +
        k.at(238 + 12 * k.swing(t), 255 - 44 * hop, visitor(k, t, 'sparrow', hop), {
          scale: 1.03,
        }) +
        k.note(394, 114 - 33 * hop, 23, 'blue', true)
      );
    },
    0.45,
    4200,
    0
  ),
  wrona: card(
    'lilac',
    (k, t) => {
      const fall = k.span(t, 0.22, 0.52);
      const lift = k.hold(t, 0.08, 0.28, 0.7, 0.95);
      return (
        k.shadow(245, 304, 199) +
        k.at(214, 302, visitor(k, t, 'crow', 0.5 * lift), { scale: 1.18, angle: 3 * lift }) +
        k.at(
          388,
          146 + 139 * fall * fall - 29 * k.beat(t, 0.52, 0.68),
          k.oval(0, 0, 23, 24, 'wood') + k.line('M-4-18Q9-4-5 20', '#743a25', 5),
          { angle: 104 * fall, opacity: k.hold(t, 0.04, 0.18, 0.79, 0.9) }
        ) +
        k.burst(389, 298, 31, k.span(t, 0.51, 0.63), { to: 0.26, from: -0.28, count: 4, width: 5 })
      );
    },
    0.39
  ),
};
