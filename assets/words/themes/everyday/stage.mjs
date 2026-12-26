/** A word fills a 480 × 360 stage. A still must also tell the story without motion. */
export function scene(tone, draw, still = 0.46, ms = 4400, ground = 274) {
  return { ms, still, draw: (t, k) => k.backdrop(tone, { ground }) + draw(k, t) };
}

export const repeat = (count, part) => Array.from({ length: count }, (_, i) => part(i)).join('');

/** A rounded rectangle of flat colour. Boxes can repeat without sharing a clip path. */
export const box = (k, x, y, w, h, tone, r = 9, opacity = 1) =>
  k.path(k.pill(x, y, w, h, r), tone, opacity);

/** Place a small relief under the shape, with the light coming from its upper left. */
export function relief(k, shape, tone, depth = 7) {
  return k.at(0.35 * depth, depth, k.path(shape, k.ink(tone), 0.88)) + k.path(shape, tone);
}

export const leaf = (k, x, y, angle, scale = 1, tone = 'leaf') =>
  k.at(
    x,
    y,
    k.path('M0 0C11-34 40-30 70-12C52 8 24 20 0 0Z', tone) +
      k.path('M0 0Q33-10 70-12Q37 24 0 0Z', '#145946', 0.42) +
      k.line('M-3 1Q22-6 44-9', '#d5ed97', 3.3, 0.93),
    { angle, scale }
  );

/** Two arcs of shine, one on the curved top and a smaller one on the side. */
export const shine = (k, x, y, angle = 0, scale = 1) =>
  k.at(
    x,
    y,
    k.line('M-12 9Q-7-8 12-10', '#fffde8', 7, 0.85) + k.oval(-14, 21, 3.8, 4.2, '#fffde8', 0.75),
    { angle, scale }
  );

export function drop(k, x, y, scale = 1, tone = 'blue', angle = 0) {
  return k.at(
    x,
    y,
    k.path('M0-29Q-33 10-10 21Q0 26 10 21Q33 10 0-29Z', tone) +
      k.line('M-8 1Q-14 10-3 14', '#ebfcff', 4.2, 0.88),
    { angle, scale }
  );
}

export function bubbles(k, x, y, t, count = 4, size = 14) {
  return repeat(count, (i) => {
    const f = k.after(t, i / count);
    const s = k.hold(f, 0, 0.2, 0.76, 1);
    const r = size * (0.6 + 0.38 * (i % 3)) * s;
    return k.at(
      x + (i - (count - 1) / 2) * 28 + 9 * k.swing(f, 1, i / 4),
      y - 91 * f,
      k.oval(0, 0, 18, 18, '#d9faff', 0.62) +
        k.line(k.disc(0, 0, 18), '#ffffff', 2.2, 0.84) +
        k.line('M-12-3Q-10-10-4-12', '#fffefa', 4.5),
      { scale: r / 18 }
    );
  });
}

/** A coin on its edge. At the narrowest point the rim is still visible. */
export function coin(k, x, y, r, turn = 0) {
  return k.at(
    x,
    y,
    k.oval(2, 3, 29, 29, '#ae6321') +
      k.oval(0, 0, 29, 29, 'gold') +
      k.oval(0, 0, 22, 22, '#d98d22') +
      k.oval(0, 1.8, 21, 20, 'gold') +
      k.path('M0-14L4-5L14-4L7 3L9 13L0 8L-9 13L-7 3L-14-4L-4-5Z', '#fff3b1') +
      k.line('M-21-13Q-18-20-10-22', '#fffceb', 4),
    { sx: 0.16 + 0.84 * Math.abs(Math.cos(Math.PI * turn)), scale: r / 29 }
  );
}

/** A small expressive customer, with room in the foreground for what it is tasting or buying. */
export function cat(
  k,
  t,
  x,
  y,
  scale,
  { mood = 'smile', angle = 0, blink = k.beat(t, 0.1, 0.17), ears = 0, tone = 'orange' } = {}
) {
  const face =
    'M-81-32Q-95-107-79-111Q-68-114-32-82Q0-91 33-81Q69-115 79-111Q95-106 82-33C105 21 75 68 0 68C-72 68-110 25-81-32Z';
  const eye = (side) =>
    k.at(
      38 * side,
      -18,
      (mood === 'joy' || blink > 0.62
        ? k.line('M-12-1Q1-15 12-1', '#482331', 5.7)
        : mood === 'sour'
          ? k.line(side < 0 ? 'M-10-9L8 0L-10 8' : 'M10-9L-8 0L10 8', '#482331', 6)
          : k.oval(0, 0, 14, 17, '#fff8df') +
            k.oval(1, 1, 11, 15, '#422436') +
            k.oval(-2, -5, 4.7, 5, '#fffdf9') +
            k.oval(6, 5, 2, 2, '#fffdf9')) + k.oval(9 * side, 22, 13, 7, '#eb6958', 0.68)
    );
  const mouth =
    mood === 'sour'
      ? k.path('M-17 33Q-17 14 0 17Q18 14 17 33Q0 45-17 33Z', '#5b2524') +
        k.path('M-9 35Q0 18 10 35Q0 40-9 35Z', 'pink')
      : mood === 'worried'
        ? k.line('M-14 32Q0 16 14 32', '#53232a', 5)
        : mood === 'open'
          ? k.oval(0, 27, 14, 13, '#6b2628') + k.oval(0, 34, 10, 5, 'pink')
          : k.line('M-20 21Q-13 34 0 20Q12 34 21 21', '#59292c', 5);
  return k.at(
    x,
    y,
    relief(k, face, tone, 6) +
      k.at(-60, -65, k.path('M-17-31L10-10Q-5-5-15 5Z', '#e5766c'), { angle: ears }) +
      k.at(60, -65, k.path('M17-31L-10-10Q5-5 15 5Z', '#e5766c'), { angle: -ears }) +
      k.path('M-26-82Q-16-40-8-85L8-85Q12-53 23-81Z', '#954024', 0.38) +
      k.path('M0 0C-72-6-69 53 0 55C70 53 72-6 0 0Z', 'cream') +
      eye(-1) +
      eye(1) +
      k.path('M-12 4Q0-2 12 4Q13 11 0 15Q-13 11-12 4Z', '#713431') +
      k.line('M0 14v7M-56 17L-94 10M-56 27L-94 33M56 17L94 10M56 27L94 33', '#673338', 3.8) +
      mouth,
    { scale, angle }
  );
}
