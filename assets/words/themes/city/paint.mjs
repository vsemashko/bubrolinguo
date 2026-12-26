/** City props use local coordinates, roughly 160 × 160 about their centre.
 * The rim is drawn twice instead of clipping it, so identical parts can share a scene. */
export const box = (k, x, y, w, h, r, tone, depth = 0) => {
  const shape = k.pill(x, y, w, h, r);
  return (
    (depth ? k.at(0.45 * depth, depth, k.path(shape, k.ink(tone), 0.86)) : '') + k.path(shape, tone)
  );
};

export const times = (count, paint) => Array.from({ length: count }, (_, i) => paint(i)).join('');

export function badge(k, x, y, r, tone, art = '') {
  return (
    k.oval(x + 2, y + r * 0.1, r, r, k.ink(tone), 0.84) +
    k.oval(x, y, r, r, tone) +
    k.line(
      k.d`M${x - r * 0.78} ${y - r * 0.17}Q${x - r * 0.63} ${y - r * 0.7} ${x - r * 0.18} ${y - r * 0.8}`,
      '#fffae5',
      r * 0.115,
      0.8
    ) +
    k.at(x, y, art)
  );
}

export const tick = (k, t, start = 0.16, finish = 0.38) => k.hold(t, start, finish, 0.8, 0.97);
export const glint = (k, t, x, y, r = 13) => k.sparkle(x, y, r * k.beat(t, 0.32, 0.72));

/** A one-way action returns to its starting place while the moving piece is out of sight. */
export const passing = (k, t, piece) => k.at(0, 0, piece, { opacity: k.hold(t, 0, 0.11, 0.86, 1) });

/** A small moving gleam, like the reflection of a high window. */
export function gloss(k, t, x, y, w) {
  const u = k.span(t, 0.26, 0.64);
  return k.at(x + w * u, y, k.line('M-3 5L3-5M4 5L8-2', '#ffffff', 3.3), {
    opacity: 0.76 * k.beat(t, 0.26, 0.64),
  });
}

/** A five-pointed stamp on a coin, parcel or certificate. */
export const seal = (k, x, y, r, tone = 'gold') =>
  k.at(x, y, k.path('M0-10L3-4L10-3L5 2L6 9L0 6L-6 9L-5 2L-10-3L-3-4Z', tone), { scale: r / 10 });

export const heart = (k, x, y, r, tone = 'coral') =>
  k.at(
    x,
    y,
    k.path('M0 10C-22-5-5-15 0-5C5-15 22-5 0 10Z', tone) + k.line('M-7-3Q-7-5-5-5', '#fff5dc', 1.8),
    { scale: r / 10 }
  );

export const plus = (k, x, y, r, tone = 'cream') =>
  k.at(x, y, k.line('M-7 0H7M0-7V7', tone, 6), { scale: r / 10 });

/** A circular dot portrait used on applications and passports. */
export const profile = (k, x, y, r, tone = 'teal') =>
  k.at(
    x,
    y,
    k.oval(0, 0, 20, 20, tone) +
      k.oval(0, -5, 7.3, 7.7, '#fffbed') +
      k.path('M-13 12C-13 0 13 0 13 12Q0 24-13 12Z', '#fffbed'),
    { scale: r / 20 }
  );

export function eyes(k, t, spread = 19, look = 1, expression = '') {
  const blink = k.beat(t, 0.04, 0.105) + k.beat(t, 0.72, 0.79);
  return [-1, 1]
    .map((side) =>
      k.at(
        side * spread,
        0,
        (expression === 'glad' || blink > 0.64
          ? k.line(expression === 'glad' ? 'M-8 1Q0-11 8 1' : 'M-8 1Q0 7 8 1', '#40202a', 3.6)
          : k.at(
              0,
              0,
              k.oval(0, 0, 10.5, 12.2, '#fffbed') +
                k.oval(2 * look, 0, 8.2, 10.8, '#412024') +
                k.oval(2 * look + 1, 4, 4.2, 3.8, '#87432c') +
                k.oval(2 * look - 2.6, -4, 3.5, 3.7, '#ffffff') +
                k.oval(2 * look + 3.8, 1, 1.3, 1.5, '#fff9dc') +
                k.line('M-10-3Q0-21 10-3', '#40202a', 2.4),
              { sy: 1 - blink }
            )) +
          (expression === 'worry'
            ? k.line(k.d`M${-7 * side}-19Q0-14 ${8 * side}-15`, '#572943', 3.3)
            : '') +
          k.oval(side * 9, 13, 8, 4.6, '#ef7867', 0.66)
      )
    )
    .join('');
}
