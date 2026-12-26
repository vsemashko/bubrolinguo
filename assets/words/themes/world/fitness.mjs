import { friend } from '../people/actors.mjs';
import { card, sparkle, both, repeat, daisy, leaf } from './common.mjs';
import { runner } from './incidents.mjs';
import { ridge } from './scenery.mjs';

/** The heavier the bar, the farther apart the two loaded ends. */
export function bar(k, x, y, scale, angle = 0, wide = 330) {
  return k.at(
    x,
    y,
    k.line(k.d`M${-wide / 2} 0H${wide / 2}`, 'steel', 18) +
      both((s) =>
        k.at(
          s * (wide / 2 - 39),
          0,
          k.path(k.pill(0, 0, 36, 102, 9), 'navy') +
            k.path(k.pill(28, 0, 23, 76, 8), 'blue') +
            k.line('M-8-35V22M27-29v36', '#b7c8e5', 5, 0.73),
          { sx: s }
        )
      ),
    { scale, angle }
  );
}

function weights(k, t) {
  const flex = k.hold(t, 0.1, 0.39, 0.61, 0.85);
  return (
    friend(k, t, 'bear', 231, 302, 267, {
      paws: [
        [-108, -64 - flex * 52],
        [108, -64 - flex * 52],
      ],
      hold: bar(k, 0, -64 - flex * 52, 1, 1.3 * k.swing(t, 7), 370),
      mood: flex > 0.62 ? 'pain' : 'smile',
      head: -4 * flex,
    }) + k.burst(382, 183, 42, k.span(t, 0.27, 0.54), { count: 5, from: 0.05, to: 0.43 })
  );
}

function gym(k, t) {
  return (
    k.shadow(217, 306, 191) +
    k.line('M101 283V56M334 283V56M76 290h61M310 290h56', 'navy', 22) +
    bar(k, 216, 103 + 47 * k.beat(t, 0.16, 0.74), 1.07, 0, 309) +
    k.line('M168 254V308M278 248V308', 'navy', 19) +
    k.solid(k.pill(223, 237, 196, 45, 11), 'coral', 7) +
    bar(k, 361, 277, 0.65, -11, 159) +
    k.clock(236, 53, 33, { hour: 8 - t, minute: t * 60, tone: 'blue' })
  );
}

function skis(k, t) {
  return (
    ridge(k) +
    k.path('M0 233Q220 161 480 242V360H0Z', '#f1faff') +
    both((s) =>
      k.at(
        240 + 47 * s,
        189,
        k.line('M61-118V110M46 97H76', 'navy', 7) +
          k.line('M61-139v33', 'red', 11) +
          k.path('M-21 142V-99Q-22-149 2-163Q25-141 21-99V142Z', s < 0 ? 'red' : 'blue') +
          k.line('M-14-81L14-68M-14-59L14-46M-13 100L12 112', 'paper', 8) +
          k.path(k.pill(0, 12, 52, 32, 7), 'navy') +
          k.path(k.pill(0, 48, 48, 22, 6), 'steel'),
        { angle: s * (21 + 2 * k.swing(t)), sx: s }
      )
    ) +
    k.snow(t, { count: 27 })
  );
}

function skates(k, t) {
  return (
    k.shadow(226, 298, 186) +
    both((s) =>
      k.at(
        227 + 88 * s,
        187 + s * 23,
        k.line('M-59 13V49M55 23V52', '#556c88', 17) +
          k.line('M-90 54H90Q120 54 116 29', '#697d9c', 12) +
          k.line('M-89 51H87Q113 51 115 31', '#efffff', 5) +
          k.path('M-84-108H6L23-40Q44-14 90-12Q111-9 102 26H-84Z', s < 0 ? 'teal' : 'paper') +
          k.path(k.pill(8, 21, 199, 21, 6), 'navy') +
          k.path(k.pill(-41, -102, 108, 27, 6), s < 0 ? 'paper' : 'coral') +
          k.line('M-15-72L7-74M-11-55L13-58M-4-38L18-43M10-20L32-29', 'navy', 7) +
          k.line('M-65-72v27', '#fffffa', 7, 0.74),
        { angle: s * 13 + 3 * k.swing(t), scale: 1.04 }
      )
    ) +
    sparkle(k, 373, 255, t)
  );
}

function climb(k, t) {
  const step = k.hold(t, 0.21, 0.61, 0.75, 0.96);
  const feet = 328 - 80 * step;
  const left = 183 - 80 * k.hold(t, 0.3, 0.56, 0.74, 0.95);
  const right = 155 - 80 * k.hold(t, 0.07, 0.41, 0.8, 1);
  const grip = (x, y, angle, tone) =>
    k.at(
      x,
      y,
      k.path('M-28 1Q-23-14-2-12Q28-16 30 5Q25 16 6 16H-15Q-31 16-28 1Z', '#422b59', 0.61) +
        k.path('M-28-3Q-23-19-2-17Q28-21 30 0Q25 11 6 11H-15Q-31 11-28-3Z', tone) +
        k.line('M-18-8L-5-11', '#ffffff', 4, 0.66) +
        k.oval(11, 0, 4, 4, '#532f54', 0.62),
      { angle }
    );
  return (
    k.path('M0 0H323L371 131L329 251L362 360H0Z', '#8c769f') +
    k.path('M0 0L45 173L114 184L23 232L0 360ZM323 0L243 74L358 100Z', '#655783') +
    k.path('M0 35L143 0L57 176ZM142 360L315 251L354 360Z', '#ffd4ee', 0.16) +
    k.line(k.d`M304 0Q343 ${feet - 48} 209 ${feet - 36}`, 'coral', 8) +
    both(
      (s) =>
        grip(190 + s * 80, s < 0 ? 185 : 157, s * 11, 'gold') +
        grip(190 + s * 80, s < 0 ? 105 : 77, -s * 12, 'gold')
    ) +
    grip(168, 335, -5, 'teal') +
    grip(212, 256, 7, 'teal') +
    grip(89, 285, 15, 'teal') +
    grip(190, 33, -7, 'teal') +
    friend(k, t, 'cat', 190, feet, 210, {
      mood: 'smile',
      look: [-0.8, -1],
      shadow: 0,
      foot: 30 * k.beat(t, 0.21, 0.61),
      paws: [
        [-80 / 0.7, (left - feet) / 0.7],
        [80 / 0.7, (right - feet) / 0.7],
      ],
      coat: 'teal',
      chest:
        k.line('M-43-103L-14-59M44-100L15-58', 'navy', 12) +
        k.line('M-56-65Q-4-43 56-65', 'gold', 16) +
        k.path(k.pill(13, -55, 23, 19, 4), 'navy') +
        k.oval(13, -56, 6, 6, 'steel'),
    }) +
    k.arrow(408, 259, 408, 79, { width: 14, tone: 'teal', grow: 0.66 + 0.34 * step })
  );
}

function jump(k, t) {
  const up = Math.abs(k.swing(t));
  const rope = k.swing(t, 2, 0.75);
  const y = 303 - 77 * up;
  return (
    k.shadow(235, 314, 117 - 39 * up, 1 - 0.48 * up) +
    friend(k, t, 'bunny', 235, y, 195, {
      shadow: 0,
      mood: 'joy',
      foot: 33 * up,
      paws: [
        [-107, -100],
        [107, -100],
      ],
    }) +
    k.line(
      k.d`M165 ${y - 65}C-95 ${y - 78 + rope * 161} 573 ${y - 78 + rope * 161} 304 ${y - 65}`,
      'coral',
      8
    ) +
    k.burst(235, 301, 69, k.span(t, 0.02, 0.22), { from: -0.21, to: 0.21 }) +
    k.burst(235, 301, 69, k.span(t, 0.52, 0.71), { from: -0.21, to: 0.21 })
  );
}

function throwBall(k, t) {
  const flight = k.ramp(t, 0.16, 0.67);
  const x = 183 + 200 * flight;
  const y = 191 - 104 * 4 * flight * (1 - flight) + 28 * flight;
  return (
    k.line('M423 69V306', 'navy', 16) +
    k.solid(k.pill(419, 133, 56, 139, 8), 'paper', 8) +
    k.path('M328 165H427L410 230H350Z', '#739cbe', 0.66) +
    repeat(4, (i) => k.line(k.d`M${330 + i * 28} 166L${351 + i * 17} 222`, 'paper', 4)) +
    friend(k, t, 'fox', 109, 304, 193, {
      look: [1, -1],
      paws: [
        [-67, -80],
        [93, -150 - 74 * k.hold(t, 0.16, 0.5, 0.66, 0.89)],
      ],
    }) +
    k.at(
      x,
      y,
      k.oval(0, 0, 31, 31, 'orange') +
        k.line('M-5-29Q-36 0-5 29M8-29Q36 0 8 29M-29 0H29', 'wine', 4),
      { angle: 360 * flight, opacity: k.hold(t, 0, 0.1, 0.72, 0.84) }
    ) +
    k.line('M325 164H434', 'red', 10) +
    k.burst(377, 166, 45, k.span(t, 0.49, 0.79), { tone: 'gold' })
  );
}

export function flowers(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M0 65L-46-49M0 62L42-53M0 66V-93', 'pine', 8) +
      leaf(k, 11, 0, -25, 0.88) +
      leaf(k, -4, -1, 211, 1.04) +
      daisy(k, -43, -43, 1.07, 'pink') +
      daisy(k, 0, -88, 1.11, 'gold') +
      daisy(k, 40, -54, 1.06, 'coral') +
      daisy(k, -7, -37, 0.84) +
      k.path('M0 33Q-35 2-44 35Q-20 62 0 33Q29 68 42 39Q39 5 0 33Z', 'red'),
    { scale, angle }
  );
}

function catching(k, t) {
  const descent = k.ramp(t, 0.09, 0.44);
  const lift = 63 * k.beat(t, 0.16, 0.68);
  const reach = k.hold(t, 0.1, 0.4, 0.76, 0.96);
  const x = 81 + 145 * descent;
  const y = 147 + descent * (83 - lift) - 25 * Math.sin(Math.PI * descent);
  return (
    k.at(x, y, flowers(k, 0, 0, 0.84, -40 + 11 * descent), {
      opacity: k.hold(t, 0, 0.08, 0.8, 0.91),
    }) +
    friend(k, t, 'mouse', 336, 323, 221, {
      mood: 'joy',
      look: [-1, -1],
      lift,
      foot: 0.5 * lift,
      paws: [
        [-76 - 48 * reach, -86 - 2 * reach],
        [75 + 18 * reach, -89 - 26 * reach],
      ],
    }) +
    k.burst(234, 197, 43, k.span(t, 0.38, 0.65), {
      width: 7,
      tone: 'gold',
      count: 5,
      from: 0.31,
      to: 0.72,
    }) +
    sparkle(k, 113, 147, t)
  );
}

function warmup(k, t) {
  const bend = 23 * k.swing(t);
  return (
    k.shadow(239, 319, 165) +
    k.path(k.pill(236, 307, 374, 52, 20), 'teal') +
    friend(k, t, 'pup', 240, 303, 241, {
      mood: 'smile',
      lean: bend,
      head: -bend * 0.54,
      paws: [
        [-108, -187 + 4 * bend],
        [110, -187 - 4 * bend],
      ],
      foot: 23,
    }) +
    k.motion(412, 111, 43, { angle: -53, tone: 'coral' }) +
    k.motion(66, 111, 43, { angle: 233, tone: 'coral' })
  );
}

function soreness(k, t) {
  const pain = k.swing(t, 3);
  const flex = k.hold(t, 0.04, 0.29, 0.76, 0.93);
  return (
    k.shadow(366, 313, 78) +
    bar(k, 363, 277, 0.72, 0, 209) +
    friend(k, t, 'bear', 180, 312, 259, {
      mood: 'pain',
      lean: 5 + 3 * pain,
      head: -12,
      paws: [
        [-72 + 135 * flex, -75 - 12 * flex + 5 * pain],
        [77, -46 + 4 * pain],
      ],
      hold:
        k.line(
          k.d`M-43-110Q-72 -103 ${-72 + 135 * flex} ${-75 - 12 * flex + 5 * pain}`,
          'red',
          21,
          flex
        ) + k.oval(64, -85, 30 + 3 * pain, 30 + 3 * pain, 'coral', 0.52 * flex),
    }) +
    k.at(304, 194 + pain * 6, k.path('M-6-44L-34 2H-11L-26 39L23-11H-3L26-44Z', 'red'), {
      angle: 27,
    }) +
    k.burst(302, 197, 50, k.span(t, 0.18, 0.61), { count: 6, tone: 'coral', from: -0.06, to: 0.41 })
  );
}

function injury(k, t) {
  const turn = 3 * k.swing(t);
  return (
    k.bench(239, 314, 392) +
    friend(k, t, 'fox', 190, 285, 230, {
      mood: 'worry',
      head: 11,
      look: [0.8, 0.8],
      paws: [
        [-73, -86],
        [77, -80],
      ],
      front: k.at(
        35,
        -33,
        k.path('M-31-13Q-32-37-4-34L29-34L54-8L79-9Q107-9 102 17L80 25L10 28Z', '#9a8292') +
          k.path('M-33-20Q-32-42-5-40L32-40L53-14L80-16Q108-16 102 11L80 19L10 22Z', 'paper') +
          k.line('M0-37L22 19M-16-36L7 16M19-38L42 18M37-26L54 13', 'steel', 5) +
          k.line('M78-8v21M68 2H88', 'red', 7),
        { angle: 8 + turn }
      ),
    }) +
    k.at(
      340,
      105,
      k.line('M-21 0L-16 99L0 136V211M21 0L16 99L0 136M-27 0H27M-17 63H17', 'wood', 12) +
        k.line('M-28 0H28M-18 65H18M0 197V211', 'navy', 16),
      { angle: -14 }
    ) +
    k.burst(270, 271, 33, k.span(t, 0.17, 0.65), {
      count: 5,
      width: 7,
      from: -0.07,
      to: 0.27,
      tone: 'red',
    })
  );
}

export const fitness = {
  trening: card('peach', weights, 0.47),
  siłownia: card('lilac', gym, 0.32),
  narty: card('sky', skis, 0.43, 4500, 0),
  łyżwy: card('sky', skates, 0.35),
  'wspinać się': card('sky', climb, 0.52, 4600, 0),
  skakać: card('mint', jump, 0.27, 3900),
  rzucić: card('butter', throwBall, 0.39, 4400),
  złapać: card('lilac', catching, 0.44, 4400),
  rozgrzewka: card('butter', warmup, 0.18),
  kondycja: card(
    'mint',
    (k, t) =>
      runner(k, t, 'bunny', 141 + 13 * k.swing(t), 293, 218, 'smile') +
      k.heart(334, 141, 72 + 8 * k.swing(t, 4), 'red') +
      k.line('M257 136H303L316 115L330 175L346 96L363 136H424', 'paper', 8) +
      k.motion(63, 239, 52),
    0.31
  ),
  kontuzja: card('sky', injury, 0.35),

  zakwasy: card('peach', soreness, 0.41),
};
