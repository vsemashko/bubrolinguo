/** All props use a 200-unit square centred on their origin. */
export const ink = '#382030';
export const cream = '#fff9e6';
export const each = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
export const both = (draw) => draw(-1) + draw(1);
export const rect = (k, x, y, w, h, r, tone, opacity) =>
  k.path(k.pill(x, y, w, h, r), tone, opacity);

/** Soft corners and a narrow lip of shade along the bottom of a box. */
export function box(k, x, y, w, h, r, tone, depth = 5) {
  return (
    rect(k, x, y, w, h, r, k.ink(tone)) +
    rect(k, x - 0.18 * depth, y - depth / 2, w - 0.36 * depth, h - depth, r, tone)
  );
}

/** A rounded form, lit in the same direction as the stage. */
export function ball(k, x, y, r, tone, sy = 1) {
  return k.at(
    x,
    y,
    k.oval(0, 0, r, r, k.ink(tone)) +
      k.oval(-0.025 * r, -0.052 * r, 0.97 * r, 0.94 * r, tone) +
      k.line(
        k.d`M${-0.68 * r} ${-0.2 * r}Q${-0.62 * r} ${-0.55 * r} ${-0.29 * r} ${-0.66 * r}`,
        cream,
        0.13 * r,
        0.72
      ),
    { sy }
  );
}

export function blossom(k, x, y, r, tone = 'paper') {
  return k.at(
    x,
    y,
    each(5, (i) => k.at(0, 0, k.oval(0, -12, 8, 11, tone), { angle: i * 72 })) +
      k.oval(0, 0, 9, 9, 'gold') +
      k.oval(-3, -3, 3, 3, cream, 0.65),
    { scale: r / 23 }
  );
}

export function leaf(k, x, y, angle, scale = 1, tone = 'leaf') {
  return k.at(
    x,
    y,
    k.path('M0 0Q-7-33 42-38Q40 3 0 0Z', tone) +
      k.path('M0 0L42-38Q40 3 0 0Z', k.ink(tone), 0.32) +
      k.line('M-3 3L24-21', '#c3e991', 3),
    { angle, scale }
  );
}
