import { both, panel, place, repeat } from './actors.mjs';

/** These small props can recur in a frame without sharing a mask or clip path. */
export const heart = (k, x, y, r, tone = 'red', angle = 0) =>
  place(
    k,
    x,
    y,
    r / 40,
    k.path('M-39-5C-42-32-14-42 0-22C14-42 41-31 39-6Q36 14 0 37Q-38 15-39-5Z', tone) +
      k.path('M-24 13Q-7 27 0 28Q29 9 39-11Q42 8 0 37Q-19 24-24 13Z', '#96223c', 0.35) +
      k.line('M-28-10Q-28-21-17-21', '#fffcd7', 5.2, 0.86),
    angle
  );
export const star = (k, x, y, r, tone = 'gold', angle = 0) =>
  place(
    k,
    x,
    y,
    r / 50,
    k.path(
      'M-5-44Q0-55 5-44L17-19L44-16Q53-15 47-8L27 12L31 40Q33 49 24 44L0 32L-25 45Q-33 48-31 39L-27 12L-48-9Q-53-16-43-16L-17-19Z',
      tone
    ) +
      k.path(
        'M-31 32L-1 22L24 33L20 9L46-14L48-10L27 12L31 39Q32 48 24 44L0 32L-25 44Q-32 48-31 39Z',
        '#954135',
        0.24
      ) +
      k.line('M-12-10L-1-32', '#fffee1', 7, 0.78),
    angle
  );

export function bolt(k, x, y, h = 60, angle = 0, tone = 'red') {
  return place(
    k,
    x,
    y,
    h / 80,
    k.path('M2-40H28L9-8H28L-14 40L-5 7H-25Z', tone) + k.line('M6-32L-8-10', '#fffad3', 4.4, 0.67),
    angle
  );
}
export function waves(k, t, x, y, scale = 1, angle = 0, tone = 'blue') {
  return place(
    k,
    x,
    y,
    scale,
    repeat(3, (i) =>
      k.at(i * 17, 0, k.line('M0-29Q23 0 0 29', tone, 6), {
        scale: 0.6 + i * 0.39,
        opacity: 0.65 + 0.35 * k.swing(t, 4, -0.22 * i),
        sx: 1,
        sy: 1.04 + 0.13 * k.swing(t, 4, -0.22 * i),
      })
    ),
    angle
  );
}

export const drop = (k, x, y, r = 12, tone = 'sky', angle = 0) =>
  place(
    k,
    x,
    y,
    r / 18,
    k.path('M0-27C-6-14-20-4-18 7C-14 28 14 28 18 7C20-4 5-18 0-27Z', tone) +
      k.line('M-10 5Q-11 0-8-5', '#fffefa', 5, 0.85),
    angle
  );

export function sprig(k, x, y, r = 35, angle = 0, tone = 'leaf') {
  return place(
    k,
    x,
    y,
    r / 32,
    k.path('M0 0Q-43-15-30-56Q7-36 0 0Q1-47 41-46Q38-8 0 0Z', tone) +
      k.line('M-2-4Q-9-24-20-36M0-2Q15-23 27-32', '#b4e896', 4),
    angle
  );
}
export function bloom(k, x, y, r = 30, tone = 'pink', angle = 0) {
  return place(
    k,
    x,
    y,
    r / 35,
    repeat(5, (i) => k.at(0, 0, k.oval(0, -19, 14, 19, tone), { angle: i * 72 })) +
      k.oval(0, 0, 14, 14, 'gold') +
      k.oval(-4, -5, 5, 4, '#fffada', 0.8),
    angle
  );
}
export function flower(k, t, x, y, h = 135, tone = 'pink', angle = 0) {
  return place(
    k,
    x,
    y,
    h / 135,
    k.line('M0 0Q11-62 0-107', 'pine', 6) +
      sprig(k, 4, -15, 25) +
      bloom(k, 0, -103, 31, tone, 15 * k.swing(t, 2)),
    angle + 3 * k.swing(t)
  );
}
export function sparkles(k, t, x, y, r = 70, tone = '#fffefa') {
  return repeat(5, (i) => {
    const a = (2 * Math.PI * i) / 5;
    return k.sparkle(
      x + r * Math.sin(a),
      y - r * Math.cos(a),
      r * 0.15 * (0.6 + 0.55 * k.swing(t, 2, i / 5)),
      tone
    );
  });
}
export function medal(k, x, y, r = 48, angle = 0) {
  return place(
    k,
    x,
    y,
    r / 48,
    k.path('M-37-49L-11 12H12L38-49H10L0-21L-10-49Z', 'red') +
      k.oval(0, 34, 41, 40, '#b46822') +
      k.oval(0, 30, 41, 40, 'gold') +
      k.oval(0, 30, 31, 31, '#df8b29') +
      star(k, 0, 28, 25, 'cream'),
    angle
  );
}
export function envelope(k, x, y, w = 100, angle = 0, seal = 'red') {
  return place(
    k,
    x,
    y,
    w / 120,
    panel(k, 0, 0, 120, 83, '#d59b60') +
      panel(k, 0, -2, 118, 78, 'cream') +
      k.line('M-50 30L0-5L50 30', '#eab582', 4) +
      k.path('M-57-33L-7 5Q0 11 8 5L58-33Q58-40 50-42H-50Q-57-42-57-33Z', 'paper') +
      k.line('M-55-30L-7 7Q0 13 8 7L55-29', '#e9b27e', 5) +
      k.oval(0, 5, 13, 13, seal) +
      k.oval(-4, 1, 4, 3, '#fffefa', 0.7),
    angle
  );
}
export function gift(k, x, y, w = 120, tone = 'coral', open = 0) {
  return place(
    k,
    x,
    y,
    w / 130,
    panel(k, 0, 2, 123, 107, tone, 12) +
      k.path('M-62-45H61V-15H-62Z', '#6e2743', 0.21) +
      panel(k, 0, 0, 23, 110, 'gold', 2) +
      k.at(
        0,
        -50 - 64 * open,
        k.line('M0-8C-11-56-71-29 0-6C70-27 22-57 0-8', 'gold', 11) +
          panel(k, 0, 0, 138, 29, tone, 8) +
          panel(k, 0, 0, 23, 29, 'gold', 2) +
          k.line('M-55-7h27', '#fffefa', 5, 0.7),
        { angle: -14 * open }
      )
  );
}
export function shield(k, x, y, w = 150, tone = 'teal', sign = '') {
  return place(
    k,
    x,
    y,
    w / 144,
    k.path('M0-83Q-24-66-72-60Q-78 48 0 90Q78 48 72-60Q30-65 0-83Z', 'steel') +
      k.path('M0-69Q-28-52-59-50Q-63 40 0 75Q64 39 59-50Q23-56 0-69Z', tone) +
      k.path('M0-62V66Q-53 34-51-45Z', '#fffbea', 0.23) +
      sign
  );
}
export function magnifier(k, x, y, r = 63, angle = 0) {
  return place(
    k,
    x,
    y,
    r / 63,
    k.line('M40 43L105 107', 'navy', 25) +
      k.line('M63 65L98 99', 'wood', 29) +
      k.line('M62 60L85 82', '#ffe3aa', 5) +
      k.oval(0, 0, 57, 57, 'sky', 0.26) +
      k.line(k.disc(0, 0, 58), 'navy', 13) +
      k.line('M-42-9Q-40-29-19-38', '#fffeff', 8, 0.8),
    angle
  );
}

/** An open book with room for a picture on each page. */
export function book(k, x, y, w = 180, left = '', right = '', tone = 'red') {
  return place(
    k,
    x,
    y,
    w / 200,
    panel(k, 0, 7, 210, 120, tone, 10) +
      both((s) =>
        k.at(
          0,
          0,
          k.path('M1-48Q35-66 94-56V53Q36 45 1 61Z', 'paper') +
            k.line('M4-44V52', '#c7946f', 4, 0.54),
          { sx: s }
        )
      ) +
      k.at(-48, 0, left) +
      k.at(48, 0, right)
  );
}
export function cup(k, x, y, w = 100, tone = 'coral') {
  return place(
    k,
    x,
    y,
    w / 100,
    k.line('M33-23C79-39 76 25 36 20', tone, 13) +
      k.path('M-43-33Q-41 41-13 42H14Q42 37 43-33Z', tone) +
      k.oval(0, -32, 43, 12, 'paper') +
      k.oval(0, -31, 36, 8, '#773d29') +
      k.line('M-31-9Q-29 7-24 12', '#fffefa', 7, 0.65)
  );
}
