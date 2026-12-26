import { trip } from '../first/trip.mjs';
import { friend } from '../people/actors.mjs';
import { card, repeat, both, daisy, leaf, sparkle } from './common.mjs';
import { cloud, car, hills, water, tree } from './scenery.mjs';
import { earth } from './green.mjs';

/** Side-on airliner with a retractable pair of wheels. */
export function airliner(k, x, y, scale, angle, gear = 0) {
  return k.at(
    x,
    y,
    k.path('M-54-16L-92-78L-56-79L34-18Z', 'steel') +
      both((s) =>
        k.at(
          s * 77,
          20,
          k.line('M0 0v28', 'steel', 10) +
            k.oval(0, 29, 12, 12, 'navy') +
            k.oval(0, 29, 5, 5, 'steel'),
          { sy: gear }
        )
      ) +
      k.path(
        'M-151-20L-167-87L-133-85L-90-21H98Q155-18 159 14Q159 34 85 34H-68Q-144 34-151-20Z',
        'paper'
      ) +
      k.path('M-151-20L-167-87L-133-85L-90-21Z', 'coral') +
      k.path('M-142 1Q-127 36-72 34H117Q151 34 158 16Q134 23-58 18Z', '#b7cde0') +
      k.path('M107-18L111 1L153 5Q133-16 107-18Z', 'navy') +
      repeat(7, (i) => k.path(k.pill(-98 + i * 28, -1, 15, 19, 6), 'blue')) +
      k.at(
        0,
        13,
        k.path('M-23 0L-89 71H-45L55 0Z', 'steel') + k.path('M-73 54L-88 71H-45L-22 54Z', 'red'),
        { sy: 0.83 - 0.48 * gear }
      ) +
      k.path(k.pill(23, 42, 44, 32, 12), 'navy') +
      k.oval(42, 41, 9, 15, 'teal') +
      k.line('M-149-71L-137-68M-21 25H16', '#fffcda', 6),
    { scale, angle }
  );
}

export function runway(k) {
  return (
    k.path('M0 247H480V360H0Z', '#626482') +
    k.line('M-25 304H78M153 304H245M327 304H409', 'paper', 11) +
    k.line('M0 339H480', 'gold', 6)
  );
}

function airport(k, t) {
  const x = 321 + 19 * k.swing(t);
  return (
    hills(k) +
    k.path(k.pill(95, 203, 59, 142, 7), 'paper') +
    k.path('M54 162L27 98H170L144 162Z', 'navy') +
    k.path('M57 115H138L132 143H65Z', 'sky') +
    k.line('M75 132l10-13M103 136l10-14', '#f4faff', 5) +
    k.line('M96 98V44', 'navy', 9) +
    k.oval(96, 42, 9, 9, 'red') +
    k.oval(96, 42, 23, 23, 'glow', k.beat(t, 0.16, 0.51)) +
    runway(k) +
    airliner(k, x, 137 - 39 * k.swing(t), 0.78, -12)
  );
}

function landing(k, t) {
  const roll = k.hold(t, 0.12, 0.58, 0.77, 0.98);
  return (
    cloud(k, 351, 78, 0.69) +
    hills(k) +
    runway(k) +
    k.shadow(191 + 127 * roll, 286, 155, 0.45 + 0.55 * roll) +
    airliner(k, 166 + 135 * roll, 135 + 95 * roll, 1, -7 + 8 * roll, 0.75 + 0.25 * roll) +
    k.puff(227, 275, 29, k.span(t, 0.54, 0.73))
  );
}

function flightBoard(k, t, departure) {
  const move = k.swing(t);
  return (
    k.line('M101-10V75M378-10V75', 'steel', 12) +
    k.solid(k.pill(240, 150, 414, 218, 19), 'navy', 10) +
    k.path(k.pill(240, 150, 378, 185, 10), '#262341') +
    k.at(159 + 23 * move, 145 + (departure ? -1 : 1) * 19 * move, trip.plane(k, t), {
      scale: 0.88,
      angle: departure ? -29 : 28,
    }) +
    k.line('M67 221H246', 'steel', 7) +
    k.arrow(278, departure ? 183 : 93, 380, departure ? 93 : 185, {
      tone: departure ? 'gold' : 'leaf',
      width: 17,
    }) +
    (departure
      ? k.at(347, 269, trip.suitcase(k, t, 'teal'), { scale: 0.75 })
      : k.at(
          325,
          338,
          k.line('M0 7l-25-91M0 6l51-100M0 6V-117', '#237856', 7) +
            leaf(k, 1, -25, -12, 0.74) +
            daisy(k, -26, -79, 0.81, 'pink') +
            daisy(k, 35, -86, 0.84, 'gold') +
            daisy(k, 0, -103, 0.82),
          { angle: 4 * move }
        ))
  );
}

/** A carriage and the rounded leading end of an electric train. The top rail is y=0. */
export function express(k, t) {
  const wheel = (x) =>
    k.at(
      x,
      -13,
      k.oval(0, 0, 13, 13, 'navy') +
        k.oval(0, 0, 8, 8, 'steel') +
        k.at(0, 0, k.line('M-6 0H6M0-6V6', '#5b6280', 3), { angle: 720 * t })
    );
  const windows = (start, count) =>
    repeat(count, (i) =>
      k.at(
        start + i * 41,
        -88,
        k.path(k.pill(0, 0, 35, 34, 6), 'navy') +
          k.path(k.pill(-1, -1, 29, 27, 4), 'sky') +
          k.line('M-9 4L-1-6', '#e6fbff', 4, 0.83)
      )
    );
  const unit =
    k.line('M-109-125L-156-157L-105-185M-131-185H-81', 'navy', 6) +
    k.path(k.pill(-136, -135, 78, 15, 6), 'steel') +
    k.path(k.pill(-144, -71, 159, 118, 19), 'paper') +
    k.path(k.pill(-57, -76, 42, 100, 6), 'navy') +
    repeat(4, (i) => k.line(k.d`M${-67 + 6 * i}-115V-37`, '#666680', 3)) +
    k.path('M-47-130H76C127-130 178-86 210-58Q243-22 187-17L-47-12Z', 'paper') +
    k.path('M-218-33H-70V-12H-218ZM-47-33L222-39Q221-12 139-13H-47Z', 'blue') +
    k.path('M-220-64H-69V-49H-220ZM-47-64H198L221-47L-47-49Z', 'teal') +
    windows(-193, 3) +
    windows(26, 2) +
    k.path('M94-115C119-115 161-87 184-66L114-71Z', 'navy') +
    k.path('M116-106L153-79L124-80Z', 'sky') +
    k.path(k.pill(-20, -68, 37, 97, 5), 'teal') +
    k.path(k.pill(-20, -88, 27, 36, 4), 'navy') +
    k.line('M-20-111V-23', '#c0f1ee', 3) +
    k.path('M127-69Q187-66 212-51Q183-44 138-48Z', 'coral') +
    k.line('M183-54L198-54', '#fff6ae', 6) +
    k.line('M-201-119H-149M-37-119H52', '#fff', 6);
  return (
    k.line('M-214-16H183', 'navy', 9) +
    unit +
    [-181, -72, 10, 153]
      .map((x) => k.at(x, 0, k.path(k.pill(0, -20, 61, 15, 6), 'navy') + wheel(-16) + wheel(16)))
      .join('')
  );
}

export function railJourney(k, t) {
  const travel = 240 * k.swing(t, 1, 0.25);
  const shift = 28 * k.swing(t);
  return (
    cloud(k, 351 + travel * 0.19, 64, 0.72) +
    hills(k, '#98cabb', '#6da389') +
    k.path('M0 260H480V360H0Z', '#928792') +
    repeat(13, (i) =>
      k.at(51 * i - 72 - ((t * 102) % 51), 302, k.path('M0-42H25L-7 33H-39Z', 'wood'))
    ) +
    k.line('M0 263H480M0 311H480', 'navy', 13) +
    k.line('M0 258H480M0 306H480', 'steel', 5) +
    k.line('M0 91H480', '#465776', 5) +
    k.at(239 + shift, 260, express(k, t), { scale: 0.91 })
  );
}

function platform(k, t) {
  const arrive = k.hold(t, 0.08, 0.49, 0.81, 0.99);
  return (
    hills(k) +
    k.line('M0 62H480', '#5d6a80', 4) +
    k.at(54 + 71 * arrive, 223, express(k, t), { scale: 0.87 }) +
    k.path('M0 215H480V360H0Z', 'steel') +
    k.line('M0 219H480', 'navy', 8) +
    k.line('M0 238H480', 'gold', 18) +
    repeat(19, (i) => k.line(k.d`M${12 + 26 * i} 236v5`, '#b67a23', 5)) +
    k.line('M90 254l-69 111M229 254l-18 111M375 254l52 111', '#8b9caf', 3, 0.66) +
    k.shadow(390, 301, 75) +
    k.line('M392 49V298', 'navy', 12) +
    k.solid(k.pill(392, 95, 111, 113, 13), 'blue', 7) +
    k.write('2', 392, 93, 69, 'paper') +
    k.shadow(274, 323, 93) +
    k.at(273, 259, trip.suitcase(k, t, 'coral'), { scale: 0.7, angle: 5 * k.swing(t) })
  );
}

function transfer(k, t) {
  const step = k.ramp(t, 0.13, 0.78);
  const air = Math.sin(Math.PI * step);
  return (
    k.line('M18 146H245M18 154H245', '#635e72', 6) +
    k.at(134, 144, express(k, t), { scale: 0.5 }) +
    k.line('M248 303H460', '#645a71', 7) +
    k.at(353, 231, trip.bus(k, t), { scale: 1.04 }) +
    k.arrow(99, 266, 244, 286, { bend: -53, tone: 'teal', width: 12 }) +
    k.at(95 + 177 * step, 209 + 40 * step - 42 * air, trip.suitcase(k, t, 'coral'), {
      scale: 0.49,
      angle: 19 * step,
      opacity: k.hold(t, 0.01, 0.13, 0.78, 0.93),
    }) +
    k.clock(335, 84, 54, {
      hour: 8,
      minute: 12 + 15 * k.hold(t, 0.15, 0.65, 0.78, 0.97),
      tone: 'navy',
    })
  );
}

function border(k, t) {
  const up = k.hold(t, 0.19, 0.54, 0.67, 0.95);
  return (
    hills(k) +
    k.path('M150 360L225 193H297L463 360Z', '#69647f') +
    tree(k, 52, 244, 0.6) +
    k.at(
      339,
      205,
      k.path(k.pill(0, 0, 45, 158, 8), 'navy') +
        k.path(k.pill(0, -29, 52, 87, 5), 'paper') +
        k.path(k.pill(0, -49, 48, 31, 5), 'red')
    ) +
    k.at(111, 145, trip.flag(k, t), { scale: 0.91 }) +
    k.at(
      86,
      228,
      k.line('M0 0V87', 'navy', 32) +
        k.at(
          0,
          0,
          k.path(k.pill(142, 0, 300, 29, 6), 'paper') +
            repeat(5, (i) => k.at(31 + 55 * i, 0, k.path('M-17 14L-5-14H18L7 14Z', 'red'))),
          { angle: -42 * up }
        ) +
        k.oval(0, 0, 22, 22, 'navy') +
        k.oval(0, 0, 12, 12, 'gold')
    )
  );
}

export function passport(k, t) {
  return (
    k.path(k.pill(5, 3, 155, 205, 13), '#4d2139') +
    k.path(k.pill(0, 0, 155, 205, 13), 'wine') +
    k.line('M-59-81V85', '#da7964', 4) +
    k.line('M-24-73H39M-26 71H45', 'gold', 7) +
    k.at(8, 0, earth(k, 0, 0, 0.37, t))
  );
}

function visa(k, t) {
  const stamp = k.hold(t, 0.25, 0.38, 0.76, 0.98);
  return (
    k.shadow(212, 288, 186) +
    k.at(149, 169, passport(k, t), { angle: -9, scale: 1.1 }) +
    k.at(
      301,
      177,
      k.solid(k.pill(0, 0, 193, 248, 14), 'cream', 9) +
        k.path(k.pill(0, -63, 155, 67, 7), 'sky') +
        k.at(0, -64, trip.plane(k, t), { scale: 0.36, angle: -29 }) +
        k.line('M-70-10H36M-70 11H63M-70 32H24M-70 52H77M-70 71H62M-70 89H30', '#b89380', 6) +
        k.at(
          26,
          39,
          k.line(k.disc(0, 0, 52), 'teal', 7) +
            k.check(0, 0, 27, 'teal') +
            k.line('M-38 28H33', '#1d7868', 4),
          { angle: -23, scale: 1.19 - 0.19 * stamp, opacity: stamp }
        ),
      { angle: 10 }
    ) +
    sparkle(k, 371, 216, t)
  );
}

function checkIn(k, t) {
  const go = k.hold(t, 0.1, 0.76, 0.87, 0.96);
  return (
    k.line('M23 263H451', 'navy', 52) +
    repeat(10, (i) => k.oval(29 + i * 47, 263, 18, 18, 'steel')) +
    k.at(122 + 168 * go, 152, trip.suitcase(k, t), { scale: 0.98 }) +
    k.path(k.pill(379, 223, 137, 157, 12), 'teal') +
    k.at(
      377,
      98,
      k.solid(k.pill(0, 0, 155, 112, 17), 'navy', 8) +
        k.path(k.pill(0, 0, 141, 96, 12), '#193546') +
        k.check(0, 0, 44, 'leaf', k.ramp(go, 0, 0.43))
    ) +
    k.at(345, 231, passport(k, t), { scale: 0.52, angle: -12 })
  );
}

function cabinView(k, t, train) {
  const glass = train
    ? k.path(k.pill(0, 0, 179, 156, 14), 'sky') +
      k.path('M-111 16Q-57-32 19 3T102-16V98H-110Z', 'leaf') +
      k.at(-92 * k.swing(t), 36, tree(k, 0, 0, 0.35))
    : k.oval(0, 0, 56, 66, 'sky') + cloud(k, 8 + 14 * k.swing(t), 16, 0.33);
  return (
    k.path(k.pill(239, 107, train ? 209 : 143, 175, train ? 21 : 79), 'navy') +
    k.clip(k.pill(239, 107, train ? 179 : 111, 139, train ? 12 : 65), k.at(239, 107, glass)) +
    both((s) =>
      k.at(
        236 + 158 * s,
        231,
        k.path(
          'M-42-125H13Q39-125 39-99V1Q116-2 119 35Q118 73 97 73H-24Q-43 72-43 40Z',
          train ? 'teal' : 'blue'
        ) +
          k.path(k.pill(1, -95, 75, 69, 11), 'paper') +
          k.line('M9 34H88', '#9dccea', 8),
        { sx: -s }
      )
    ) +
    (train
      ? k.at(230, 260, trip.bag(k, t), { scale: 0.61, angle: 5 * k.swing(t) })
      : friend(k, t, 'cat', 206, 295, 187, {
          coat: 'teal',
          mood: 'joy',
          paws: [
            [-88, -91],
            [84, -165 + 18 * k.swing(t, 3)],
          ],
          look: [1, 0],
        }))
  );
}

function ferry(k, t) {
  const wave = 5 * k.swing(t, 3);
  return (
    hills(k) +
    water(k, t, 215) +
    k.at(
      237 + 28 * k.swing(t),
      203 + wave,
      k.path(k.pill(-85, -57, 136, 127, 11), 'paper') +
        k.path(k.pill(-89, -128, 166, 19, 8), 'red') +
        repeat(3, (i) => k.path(k.pill(-124 + 39 * i, -88, 27, 42, 6), 'navy')) +
        k.line('M-85-135V-175', '#756177', 7) +
        k.path('M-84-175L-31-159L-84-147Z', 'red') +
        car(k, 72, -6, 0.62, 'gold') +
        k.path('M-192-9H202L135 75H-117Z', 'navy') +
        k.path('M-167 21H177L160 45H-147Z', 'coral') +
        repeat(5, (i) => k.oval(-107 + 47 * i, 8, 7, 7, 'paper')),
      { angle: wave * 0.47 }
    ) +
    k.at(wave, 0, k.line('M86 287Q230 301 379 285M47 302H183', '#f3ffff', 6))
  );
}

function hitchhike(k, t) {
  const ride = k.hold(t, 0.1, 0.57, 0.75, 0.98);
  return (
    hills(k) +
    k.path('M0 242H480V360H0Z', 'navy') +
    k.line('M219 324H307M351 324H438', 'paper', 9) +
    car(k, 414 - 96 * ride, 253, 0.73, 'teal') +
    k.at(
      122,
      204,
      k.path(
        'M-37 47Q-60 12-42-44L-34-127C-28-158-2-154 6-133L7-52L55-57C85-55 82-34 74-25C93-18 86 5 78 7Q90 26 70 40Q67 70 23 64L-18 63Z',
        'wood'
      ) +
        k.line('M70-26L36-24M72 4L32 6M66 31L32 30', '#7a4132', 5) +
        k.line('M-25-116v29', '#f6c880', 7) +
        k.path('M-45 54H50L81 194H-68Z', 'coral') +
        k.path(k.pill(1, 63, 112, 37, 8), 'gold'),
      { angle: -8 + 7 * k.swing(t, 2) }
    )
  );
}

export const transit = {
  lotnisko: card('sky', airport, 0.36, 5000, 0),
  peron: card('sky', platform, 0.36, 4600, 0),
  przesiadka: card('mint', transfer, 0.34),
  granica: card('sky', border, 0.33, 5200, 0),
  wiza: card('lilac', visa, 0.47),
  odprawa: card('mint', checkIn, 0.42),
  pokład: card('peach', (k, t) => cabinView(k, t, false), 0.46),
  lądować: card('sky', landing, 0.48, 4700, 0),
  prom: card('sky', ferry, 0.34, 4800, 0),
  przedział: card('lilac', (k, t) => cabinView(k, t, true), 0.56),
  autostop: card('sky', hitchhike, 0.48, 4900, 0),
  odlot: card('mint', (k, t) => flightBoard(k, t, true), 0.27),
  przylot: card('peach', (k, t) => flightBoard(k, t, false), 0.28),
};
