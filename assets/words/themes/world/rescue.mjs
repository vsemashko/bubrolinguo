import { friend, portrait } from '../people/actors.mjs';
import { shield, padlock } from '../city/things.mjs';
import { card, sparkle, repeat, both } from './common.mjs';
import { cabin, water } from './scenery.mjs';

/** A curling flame and its two tongues of light. Its foot remains at x,y. */
export function fire(k, x, y, scale, t) {
  const sway = 6 * k.swing(t, 4);
  return k.at(
    x,
    y,
    k.oval(0, -71, 137, 156, 'glow', 0.58) +
      k.path(
        'M-28-1Q-95-35-55-104Q-51-72-34-78Q-44-138 8-169Q-2-109 41-86Q56-98 55-116C104-31 45 12-28-1Z',
        'red'
      ) +
      k.path('M-28-4Q-62-29-47-77L-26-52Q-30-93-2-127Q10-86 35-68L48-79Q65-26 20-3Z', 'orange') +
      k.path('M-14-2Q-53-37-22-63L-11-42L7-82Q14-62 26-40Q39-1-14-2Z', 'gold') +
      k.path('M-6-4Q-21-19 0-43Q22-22 8-5Z', '#fff2ab') +
      repeat(4, (i) => {
        const u = (t * 3 + i / 4) % 1;
        return k.oval(
          (i % 2 ? 1 : -1) * (26 + 20 * u) + sway,
          -99 - 108 * u,
          4,
          8,
          'gold',
          k.beat(u, 0, 1)
        );
      }),
    { scale, sy: 1 + 0.08 * k.swing(t, 5), angle: sway }
  );
}

/** A candle rests on the table. The wick remains after blowing it out. */
export function candle(k, x, y, scale = 1, t = 0, light = 1, tone = 'coral') {
  return k.at(
    x,
    y,
    k.oval(0, 0, 86, 19, '#9b6684') +
      k.oval(0, -6, 86, 17, 'gold') +
      k.path('M-44-131H44V-8Q3 10-44-8Z', tone) +
      k.line('M-29-111V-27', '#ffd3a6', 7, 0.72) +
      k.path('M-44-125Q-33-76-18-108Q0-125 9-93Q28-67 30-117L44-127Z', '#ffb776') +
      k.oval(0, -130, 44, 11, 'cream') +
      k.line('M0-130L2-150', '#5c3243', 5) +
      fire(k, 1, -144, 0.46 * light, t),
    { scale }
  );
}

export function buoy(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line(k.disc(0, 5, 92), 'wine', 48) +
      k.line(k.disc(0, 0, 92), 'paper', 45) +
      repeat(4, (i) =>
        k.at(
          0,
          0,
          k.path('M-38-108Q-1-122 38-108L23-65Q0-72-23-65Z', 'coral') +
            k.line('M-17-106Q-6-110 8-107', '#ffd8ad', 5),
          { angle: 90 * i }
        )
      ),
    { scale, angle }
  );
}

export function helmet(k, t) {
  return k.at(
    0,
    -49,
    k.path('M-84 5C-88-105 91-107 86 5Z', 'red') +
      k.path('M-16-76H15L27-7H-23Z', 'coral') +
      k.line('M-83-9Q-3-31 83-9', 'gold', 11) +
      k.line('M-95 4Q0-11 95 4', 'wine', 15) +
      k.path('M-25-49L0-56L25-49Q24-7 0-7Q-24-9-25-49Z', 'gold') +
      fire(k, 0, -12, 0.17, t)
  );
}

export function extinguish(k, x, y, t) {
  const jet = k.hold(t, 0.17, 0.4, 0.6, 0.77);
  return k.at(
    x,
    y,
    k.line('M21-172Q135-201 104-85', '#343350', 15) +
      k.path('M87-110L120-104L131-20L51-31Z', 'navy') +
      k.line('M0-174V-221L81-200M1-219L70-225', 'navy', 15) +
      k.oval(-18, -192, 25, 26, 'steel') +
      k.oval(-18, -192, 19, 19, 'paper') +
      k.at(-18, -192, k.line('M0 0L-8-10', 'navy', 5), { angle: 87 * jet }) +
      k.path(k.pill(0, -90, 120, 190, 43), 'red') +
      k.path(k.pill(0, -11, 117, 30, 7), 'wine') +
      k.line('M-37-112V-140Q-30-163-13-163', '#ffa47f', 10) +
      k.path(k.pill(0, -85, 74, 89, 8), 'paper') +
      fire(k, 0, -56, 0.36, t) +
      k.line('M-22-51L24-114', 'navy', 7) +
      repeat(3, (i) =>
        k.puff(87 + i * 12, -22 + 21 * jet, 20 * jet, (3 * t + i / 3) % 1, { opacity: jet })
      )
  );
}

function fighter(k, t) {
  const reach = 12 * k.swing(t, 3);
  const wet = k.hold(t, 0.12, 0.5, 0.75, 0.98);
  return (
    friend(k, t, 'bear', 184, 306, 235, {
      hat: helmet(k, t),
      coat: 'navy',
      look: [1, 0],
      paws: [
        [-36, -67],
        [87, -95],
      ],
      chest: k.line('M-37-57H37', 'gold', 13),
      hold:
        k.line('M-90 98Q-135-51-61-65L68-85', 'red', 25) +
        k.line('M52-80L158-120', '#597090', 34) +
        k.line('M129-108L159-120', 'gold', 40),
    }) +
    fire(k, 415, 304, 0.72 - 0.64 * wet, t) +
    k.line(k.d`M317 211Q399 ${151 + reach} 416 ${234 + 42 * wet}`, 'sky', 22) +
    k.line(k.d`M317 207Q399 ${147 + reach} 416 ${230 + 42 * wet}`, '#e1faff', 7) +
    k.puff(409, 278, 36, k.span(t, 0.42, 0.81))
  );
}

function rescue(k, t) {
  const pull = k.hold(t, 0.13, 0.61, 0.8, 0.98);
  const x = 171 + 139 * pull;
  const y = 243 - 23 * pull + 6 * k.swing(t, 3);
  return (
    water(k, t, 121) +
    k.shadow(x, y + 24, 102) +
    k.line(k.d`M${x + 77} ${y}Q444 ${178 + 26 * pull} 480 126`, '#95603a', 11) +
    k.at(x, y, buoy(k, 0, 0, 0.98), { sy: 0.45 }) +
    k.at(x, y - 48, portrait(k, t, 'cat', { mood: pull > 0.6 ? 'joy' : 'scared' }), {
      scale: 0.86,
    }) +
    k.at(
      x,
      y,
      k.line('M-88 11Q-19 68 88 11', 'paper', 26) +
        k.line('M-26 36Q-5 41 22 37', 'red', 26) +
        both((s) => k.oval(52 * s, 14, 16, 16, 'orange'))
    ) +
    k.hand(413 + 72 * (1 - pull), 151 + 22 * (1 - pull), 87, {
      pose: 'grab',
      angle: -116,
      whose: 'profesor',
    })
  );
}

export const rescueScenes = {
  bezpieczeństwo: card(
    'mint',
    (k, t) =>
      k.shadow(239, 302, 146) +
      k.at(240, 170, shield(k, t, k.at(0, -4, padlock(k, t), { scale: 0.51 })), {
        scale: 1.75,
        angle: 5 * k.swing(t),
      }) +
      sparkle(k, 340, 81, t),
    0.44
  ),
  pożar: card(
    'night',
    (k, t) =>
      k.shadow(243, 296, 156) +
      cabin(k, 244, 298, 1.42, { glass: 'gold', roof: 'wine' }) +
      fire(k, 170, 208, 0.88, t) +
      fire(k, 277, 187, 0.79, t + 0.31) +
      fire(k, 346, 290, 0.8, t + 0.52) +
      fire(k, 126, 298, 0.55, t + 0.56),
    0.48
  ),
  strażak: card('sky', fighter, 0.14),
  gaśnica: card('mint', (k, t) => k.shadow(234, 306, 145) + extinguish(k, 196, 291, t), 0.4),
  uratować: card('sky', rescue, 0.63, 5100, 0),
  utonąć: card(
    'sky',
    (k, t) => {
      const sink = k.ramp(t, 0.09, 0.8);
      return (
        k.gradient('deep', ['#50c9cd', '#2386a8', '#24648d']) +
        water(k, t, 112, 'deep') +
        k.path('M65 118L-4 315L174 118ZM194 118L9 360H126L218 118Z', '#b7f9fa', 0.23) +
        k.at(
          0,
          0,
          k.phone(181 + 86 * sink, 79 + 206 * sink, 188, {
            angle: 19 + 39 * sink,
            glass: 'sky',
            screen: k.write('!', 0, 0, 52, 'red'),
          }),
          { opacity: k.hold(t, 0, 0.14, 0.74, 0.96) }
        ) +
        k.path('M0 126Q109 104 239 122T480 124V360H0Z', '#26798e', 0.26) +
        repeat(6, (i) => {
          const u = (2 * t + i / 6) % 1;
          return k.oval(
            223 + 65 * k.swing(t, 2, i / 6),
            269 - 160 * u,
            5 + i,
            6 + i,
            '#e5ffff',
            k.hold(t, 0.09, 0.43, 0.79, 1) * k.beat(u, 0, 1)
          );
        }) +
        k.line('M0 122Q106 104 232 122T480 122', '#d1ffff', 7) +
        k.at(378, 222, k.arrow(0, -39, 0, 49, { tone: '#cdffff', width: 10 }), {
          opacity: k.hold(t, 0.24, 0.43, 0.71, 0.9),
        })
      );
    },
    0.56,
    5000,
    0
  ),
  ogień: card(
    'night',
    (k, t) =>
      k.oval(236, 191, 238, 173, 'glow', 0.26) +
      k.line('M138 279L349 243', '#693842', 58) +
      k.line('M121 257L327 287', 'wood', 54) +
      k.oval(328, 286, 23, 26, 'cream') +
      k.oval(328, 286, 12, 15, 'wood') +
      fire(k, 220, 263, 1.22, t) +
      fire(k, 292, 267, 0.66, t + 0.23),
    0.24
  ),
  zapalić: card(
    'night',
    (k, t) => {
      const approach = k.hold(t, 0.09, 0.31, 0.52, 0.78);
      return (
        candle(k, 194, 312, 1.09, t, k.hold(t, 0.29, 0.45, 0.82, 0.99)) +
        k.at(
          319 - 125 * approach,
          99 + 49 * approach,
          k.line('M0 0L160 82', 'wood', 13) + k.oval(0, 0, 13, 11, 'red') + fire(k, 0, -7, 0.38, t)
        )
      );
    },
    0.43
  ),
  zgasić: card(
    'night',
    (k, t) => {
      const out = k.hold(t, 0.17, 0.45, 0.77, 0.96);
      return (
        candle(k, 215, 304, 1.02, t, 1 - out) +
        k.at(
          380,
          131,
          k.line('M64-19H7Q-34-28-15-46M85 0H-42M56 19H-1Q-29 22-18 37', '#acceee', 6),
          { opacity: out }
        ) +
        k.puff(217 + 42 * out, 140 - 62 * out, 55, k.span(t, 0.37, 0.79), { tone: '#c7cfe7' })
      );
    },
    0.49
  ),
};
