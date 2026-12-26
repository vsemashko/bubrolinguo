/** Draw the sky and floor first so the light and shadows have their colours. */
export function card(tone, paint, still = 0.35, ms = 4600, ground = 275) {
  return {
    ms,
    still,
    draw(t, k) {
      return k.backdrop(tone, { ground }) + paint(k, t);
    },
  };
}

export const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
export const both = (draw) => draw(-1) + draw(1);

/** Large round eyes have two reflections even when the head turns. */
export function eye(k, x, y, r, blink = 0, look = 0) {
  return k.at(
    x,
    y,
    blink > 0.65
      ? k.line('M-13 1Q0 12 13 1', '#40202a', 5)
      : k.at(
          0,
          0,
          k.oval(0, 0, 16, 19, '#fffdf4') +
            k.oval(look, 1, 13, 16, '#3b1b20') +
            k.oval(look + 1, 9, 7, 5, '#934828', 0.7) +
            k.oval(look - 4, -6, 5.5, 5.8, '#fffdf6') +
            k.oval(look + 6, 3, 2.4, 2.4, '#fffdf6') +
            k.line('M-16-3C-14-23 13-25 16-3', '#44202a', 3.8),
          { sy: 1 - blink }
        ),
    { scale: r / 16 }
  );
}

/** A leaf extends to the right of its stalk. */
export function leaf(k, x, y, angle = 0, scale = 1, tone = 'leaf') {
  return k.at(
    x,
    y,
    k.path('M0 0Q15-41 71-11Q42 29 0 0Z', tone) +
      k.path('M0 0Q41-7 71-11Q42 29 0 0Z', '#174e43', 0.34) +
      k.line('M0 0L45-8', '#d6ef88', 3.6, 0.87),
    { angle, scale }
  );
}

export function daisy(k, x, y, scale = 1, tone = 'paper', angle = 0) {
  return k.at(
    x,
    y,
    repeat(5, (i) => k.at(0, 0, k.oval(0, -17, 13, 18, tone), { angle: i * 72 })) +
      k.oval(0, 1, 12, 12, 'orange') +
      k.oval(-1, -1, 11, 11, 'gold') +
      k.oval(-4, -5, 3, 3, '#fffbc1'),
    { scale, angle }
  );
}

export function grass(k, t, tone = 'leaf') {
  return (
    k.path('M0 235Q146 192 306 237T480 227V360H0Z', '#a0d383') +
    k.path('M0 260Q222 291 480 234V360H0Z', tone) +
    [
      [36, 284, 1],
      [379, 330, 0.7],
      [98, 336, 0.64],
      [433, 280, 0.85],
    ]
      .map(([x, y, s]) =>
        k.at(
          x,
          y,
          k.path(
            'M-17 1Q-33-10-25-24L-7-8Q-12-29 0-35Q7-24 4-9Q13-24 26-21L13 2Z',
            '#d4ee8f',
            0.76
          ),
          { angle: 9 * k.swing(t, 2, x / 400), scale: s }
        )
      )
      .join('')
  );
}

export function drop(k, x, y, size, angle = 0, tone = 'sky') {
  return k.at(
    x,
    y,
    k.path('M0-21C7-10 15-3 15 5A15 15 0 1 1-15 5Q-15-3 0-21Z', tone) +
      k.line('M-8 6q-2-4 3-10', '#ffffff', 4.5, 0.9),
    { scale: size / 20, angle }
  );
}

export function sparkle(k, x, y, t, r = 16) {
  return (
    k.sparkle(x, y, r * k.beat(t, 0, 0.5)) +
    k.sparkle(x + 15, y + 25, r * 0.65 * k.beat(t, 0.22, 0.64))
  );
}
