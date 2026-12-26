import { friend } from '../people/actors.mjs';
import { both, repeat } from './common.mjs';
import { fire } from './rescue.mjs';

function wings(k, t, x, y, size) {
  return both((s) =>
    k.at(
      x + s * 38 * size,
      y,
      k.path('M-3 15Q22-65 117-61Q90-32 119 27Q88 4 66 40Q41 28 24 61Z', 'navy') +
        k.path('M4 13Q36-53 104-55Q79-24 103 11Q82 4 64 29Q44 21 29 45Z', 'plum') +
        k.line('M6 17Q45-23 64 31M44-2Q70-31 99-50', '#4d335f', 6),
      { sx: s, angle: s * (5 + 12 * k.swing(t, 3)), scale: size }
    )
  );
}

export function devil(k, t, x, y, size) {
  const turn = 8 * k.swing(t, 3);
  const hand = 138 + 4 * k.swing(t, 2);
  return k.at(
    x,
    y,
    k.at(
      -55,
      -43,
      k.line('M11 3C-89 17-120 12-118-58', 'wine', 15) +
        k.line('M11-1C-88 12-119 8-118-58', 'red', 9) +
        k.path('M-144-49L-124-94L-94-54L-116-58Z', 'red'),
      { angle: turn }
    ) +
      wings(k, t, 0, -128, 0.87) +
      friend(k, t, 'fox', 0, 0, 292, {
        mood: 'mean',
        coat: 'red',
        head: 4 * k.swing(t, 2),
        shadow: 0,
        paws: [
          [-70, -64],
          [hand, -107],
        ],
        hat: both((s) =>
          k.at(
            s * 59,
            -54,
            k.path('M-26 7Q5-20-2-65Q40-24 16 24Z', 'navy') +
              k.line('M1-36Q7-24 2-2', '#7779a7', 5),
            { sx: s }
          )
        ),
        chest: k.line('M-48-65Q1-55 50-65', 'navy', 15) + k.path(k.pill(0, -62, 26, 20, 4), 'gold'),
        hold: k.at(
          hand,
          -106,
          k.line('M0 94V-98M-33-97Q-34-47 0-48Q31-48 33-97', 'wine', 12) +
            repeat(3, (i) =>
              k.at(
                (i - 1) * 33,
                -98 + (i === 1 ? -15 : 0),
                k.path('M-14 3L0-28L14 3Z', 'red') + k.path('M-14 3L0-28V3Z', 'coral')
              )
            ) +
            k.line('M0-113V-93', 'red', 10) +
            k.line('M-6-44H6M-6-34H6M-6 91H6', 'gold', 8),
          { angle: 8 + turn * 0.3 }
        ),
      }),
    { scale: size }
  );
}

export function evil(k, t) {
  const wave = k.swing(t, 2);
  const blink = k.beat(t, 0.33, 0.43) + k.beat(t, 0.82, 0.87);
  return (
    k.shadow(236, 303, 113 + 10 * wave) +
    k.at(
      240,
      172 + 9 * wave,
      wings(k, t, 0, -4, 1.22) +
        both((s) =>
          k.at(
            60 * s,
            -71,
            k.path('M-22 8Q28 0 41-55Q62-11 25 31Z', 'wine') + k.line('M20-10L33-24', '#f47856', 5),
            { sx: s }
          )
        ) +
        k.path(
          'M0 110C-31 91-120 31-115-38C-110-112-36-115 0-75C47-120 116-101 117-38C120 32 40 95 0 110Z',
          'wine'
        ) +
        k.path(
          'M0 96C-33 79-107 22-109-43C-104-99-42-112 0-68C43-106 90-96 109-49Q-58-49 0 96Z',
          '#ef594e',
          0.4
        ) +
        k.line('M-85-48Q-81-72-55-76', '#ff9186', 8) +
        both((s) =>
          k.at(
            51 * s,
            -18,
            k.path('M-33 2Q5 1 36-22Q33 41-19 21Z', 'gold') +
              k.oval(3, 8, 7.5, 12, '#46213b') +
              k.oval(0, 3, 3, 4, 'paper'),
            { sx: s, sy: 1 - 0.8 * blink }
          )
        ) +
        k.path('M-47 19Q1 44 51 9Q32 61 5 59Q-25 58-47 19Z', '#391932') +
        k.path('M-33 26L-25 43L-16 29ZM29 23L37 39L44 16Z', 'paper')
    )
  );
}

export function underworld(k, t) {
  return (
    k.path('M0 0H480V360H0Z', '#3c2343') +
    k.oval(239, 227, 234, 230, 'glow', 0.38) +
    k.path('M107 294V155Q110 58 239 22Q368 58 373 155V294Z', 'wine') +
    k.path('M130 294V155Q134 70 239 40Q347 68 350 155V294Z', 'coral') +
    k.oval(240, 218, 99, 167, 'glow') +
    both((s) =>
      k.at(
        240,
        0,
        k.path('M72 282V147L139 80L154 275Z', '#361f40') +
          repeat(3, (i) =>
            k.at(
              82 + 24 * i,
              125 - 23 * i,
              k.line('M0 0V154', '#171832', 12) +
                k.path('M-12 0L0-29L12 0Z', '#211733') +
                k.line('M-5 4V95', '#815275', 3)
            )
          ) +
          k.line('M79 168L138 134M78 233L144 221', '#5b3b62', 11) +
          k.path('M135 278V106L169 75L198 133L193 177L246 142V302Z', 'navy') +
          k.path('M235 0V98L191 55L171 61L160 23L127 47L91 0Z', '#2e1d3b'),
        { sx: s }
      )
    ) +
    k.path('M0 252Q136 219 276 264T480 240V360H0Z', 'orange') +
    repeat(4, (i) =>
      k.at(
        110 * i + 12 * k.swing(t, 2, i / 4),
        293 + (i % 2) * 30,
        k.line('M-25 0Q-10-10 33 0T88-8', '#ffe055', 8)
      )
    ) +
    k.path('M92 356L149 284L197 256L304 265L348 320L386 360Z', 'navy') +
    k.path('M135 312L169 276L219 264L288 268L332 306L237 318Z', '#714553') +
    devil(k, t, 235, 290, 0.61) +
    both(
      (s) =>
        fire(k, 240 + 169 * s, 306, 0.85, k.after(t, -0.12 * s)) +
        fire(k, 240 + s * 116, 342, 0.47, k.after(t, -0.15 * s))
    )
  );
}
