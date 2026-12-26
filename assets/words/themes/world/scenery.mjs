import { both, repeat } from './common.mjs';

/** Trees are anchored at the roots. Wind moves the branches, never the trunk base. */
export function tree(k, x, y, scale = 1, lean = 0, tone = 'leaf') {
  return k.at(
    x,
    y,
    k.path('M-16 0Q-8-44-11-129H13Q9-44 19 0Z', 'wood') +
      k.at(
        0,
        -56,
        k.path(
          'M-75-61Q-92-118-56-133C-44-216 39-203 54-146Q96-125 79-74Q117-13 62 8Q0 24-19 6Q-116 21-75-61Z',
          tone
        ) +
          k.path(
            'M-75-61Q-51-21-19-40Q9-24 33-47Q58-33 79-74Q117-13 62 8Q0 24-19 6Q-116 21-75-61Z',
            '#165843',
            0.34
          ) +
          k.line('M-48-122Q-49-150-24-164M-13-173l5-1', '#ffffbd', 10, 0.57) +
          k.line('M0 26V-93M0-51L-37-80M0-34Q29-42 41-78', '#7e5036', 10),
        { angle: lean }
      ),
    { scale }
  );
}

export function fir(k, x, y, scale = 1, snow = false, tone = 'pine') {
  return k.at(
    x,
    y,
    k.path('M-10 0V-57H10V0Z', '#844f3a') +
      repeat(3, (i) =>
        k.at(
          0,
          -32 - i * 51,
          k.path('M-91 0Q-20-73 0-152Q26-72 91 0Q4 19-91 0Z', tone) +
            k.path('M0-152Q26-72 91 0Q44 8 0 8Z', '#124548', 0.32) +
            (snow ? k.path('M-73-21Q-47-21-21-59Q21-33 65-61L91 0Q4 19-91 0Z', '#e7faff') : ''),
          { scale: 1 - 0.14 * i }
        )
      ),
    { scale }
  );
}

export function hills(k, far = '#7ac4b2', near = 'leaf') {
  return (
    k.path('M0 166Q153 143 289 248Q419 145 480 156V360H0Z', far) +
    k.path('M0 212Q147 281 302 226Q395 199 480 235V360H0Z', near)
  );
}

export function ridge(k, tone = '#6d9fc0', snow = 'paper') {
  return (
    k.path('M0 215L98 64L154 140L249 30L326 141L386 88L480 218V360H0Z', tone) +
    k.path(
      'M98 64L65 115L88 109L98 123L113 110L137 118ZM249 30L175 116L213 98L229 130L252 88L269 115L287 102L314 124ZM386 88L342 127L381 118L397 141L397 113L417 131Z',
      snow
    ) +
    k.path(
      'M98 64L154 140L140 169L119 140L114 239ZM249 30L333 153L314 189L288 167L266 225L252 88ZM386 88L480 218V294L372 217Z',
      '#234879',
      0.22
    )
  );
}

/** A stretch of water. Its streaks are reflections, from the shore to the foreground. */
export function water(k, t, y = 210, tone = 'sky') {
  return (
    k.path(k.d`M0 ${y}Q196 ${y - 8} 480 ${y}V360H0Z`, tone) +
    k.at(
      18 * k.swing(t, 2),
      y,
      k.line(
        'M-30 20h92M90 13h68M190 27h141M370 14h41M19 97h81M175 58h69M114 132h30M364 110h77M206 149h94',
        '#ecfcff',
        6,
        0.66
      )
    ) +
    k.at(
      -21 * k.swing(t, 2),
      y,
      k.line('M90 70h58M362 62h140M223 110h76M289 44h75M330 150h45M37 118h27', '#286c9c', 6, 0.41)
    )
  );
}

export function boat(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M-8 0V-103', '#583447', 6) +
      k.path('M-13-99V-8H-72Z', 'paper') +
      k.path('M-3-93Q42-62 57-9H-3Z', 'coral') +
      k.path('M-3-59L26-59L42-35H-3Z', 'cream') +
      k.path('M-77-3H81L49 23H-48Z', 'navy') +
      k.line('M-53 11H39', '#f9b350', 5),
    { scale, angle }
  );
}

export function cabin(
  k,
  x,
  y,
  scale = 1,
  { roof = 'coral', wall = 'cream', glass = 'sky', snow = false } = {}
) {
  return k.at(
    x,
    y,
    k.path(k.pill(48, -129, 26, 66, 4), '#aa5c42') +
      k.path('M-81 0V-94L-4-158L81-94V0Z', wall) +
      k.path('M-81-75L-2-133L81-74V-96L0-153L-81-99Z', '#6e3433', 0.28) +
      k.path(
        k.soft(
          [
            [-105, -97],
            [0, -174],
            [104, -96],
            [92, -81],
            [0, -142],
            [-97, -79],
          ],
          8
        ),
        roof
      ) +
      (snow ? k.line('M-98-101L0-173L97-101', '#eefcff', 15) : '') +
      k.path(k.pill(0, -32, 45, 73, 4), 'wood') +
      k.oval(12, -34, 4, 4, 'gold') +
      both((s) =>
        k.at(
          s * 53,
          -51,
          k.path(k.pill(0, 0, 35, 41, 4), 'navy') +
            k.path(k.pill(0, 0, 28, 34, 2), glass) +
            k.line('M0-18V19M-16 0H16', '#ffeed4', 4)
        )
      ) +
      k.oval(0, -108, 16, 16, 'navy') +
      k.oval(0, -108, 12, 12, glass),
    { scale }
  );
}

export function car(k, x, y, scale = 1, tone = 'coral', angle = 0) {
  return k.at(
    x,
    y,
    k.path(
      'M-128-61L-119-85L-88-89Q-69-148-25-147H15Q67-148 83-94L128-81Q147-70 142-23H-135Z',
      tone
    ) +
      k.path('M-70-92Q-48-134-25-132H-8V-92ZM4-132Q46-135 66-92H4Z', 'navy') +
      k.line('M13-122Q28-126 43-107M-44-104l9-13', '#a1def2', 7) +
      k.line('M-109-77h141', '#fff1d2', 6, 0.78) +
      k.path(k.pill(131, -55, 19, 25, 8), 'paper') +
      k.path(k.pill(-125, -56, 19, 19, 6), 'wine') +
      k.path(k.pill(8, -31, 289, 17, 7), 'steel') +
      both(
        (s) =>
          k.oval(s * 81, -26, 32, 32, 'navy') +
          k.oval(s * 81, -24, 17, 17, 'steel') +
          k.oval(s * 81, -24, 8, 8, 'navy')
      ),
    { scale, angle }
  );
}

export function cloud(k, x, y, scale = 1, tone = 'paper') {
  return k.at(
    x,
    y,
    k.path(
      'M-102 13Q-116-24-78-36Q-59-62-29-48C1-110 74-73 70-32Q111-35 106 12Q96 33 70 33H-79Q-95 30-102 13Z',
      tone
    ) +
      k.path(
        'M-100 19Q-54 21-16 12Q19 27 47 14Q77 23 105 13Q96 33 70 33H-79Q-95 30-100 19Z',
        '#836e9b',
        0.18
      ) +
      k.line('M-10-47Q12-69 36-52M-63-26Q-52-38-38-33', '#ffffff', 8, 0.55),
    { scale }
  );
}
