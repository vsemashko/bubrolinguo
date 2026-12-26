import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { star, sparkles } from './props.mjs';
import { props as things } from '../first/props.mjs';
import { props as city } from '../city/props.mjs';

/** Common tools, dishes and vehicles, centred in a square of the given width. */
export function item(k, t, name, x, y, w = 160, angle = 0, tone) {
  const shape = things[name] ?? city[name];
  return place(k, x, y, w / (things[name] ? 200 : 160), shape(k, t, tone), angle);
}

export const arrive = (k, t) => k.hold(t, 0.09, 0.4, 0.72, 0.96);

export function gate(k, x, y, w = 245, open = 0) {
  return place(
    k,
    x,
    y,
    w / 240,
    both((s) =>
      k.at(
        96 * s,
        0,
        panel(k, 0, -88, 37, 187, 'wood', 4) +
          panel(k, 0, -184, 49, 21, '#8e4832', 6) +
          k.oval(0, -207, 19, 19, 'gold') +
          k.at(
            17,
            -35,
            k.path('M-3-7V-123Q49-166 79-165V23H-3Z', 'navy') +
              repeat(4, (i) => panel(k, 9 + i * 19, -45, 10, 106, 'teal', 5)) +
              k.oval(68, -71, 7, 7, 'gold'),
            { sx: 1 - 0.91 * open }
          ),
        { sx: -s }
      )
    ) + panel(k, 0, 4, 243, 13, 'steel', 5)
  );
}

/** The front portico carries the symbol of the institution. */
export function hall(k, x, y, w = 211, art = '', tone = 'red') {
  return place(
    k,
    x,
    y,
    w / 260,
    panel(k, 0, -63, 225, 129, '#a46b46', 7) +
      panel(k, 0, -44, 74, 95, 'navy', 25) +
      repeat(4, (i) =>
        k.at(
          -94 + i * 62,
          0,
          panel(k, 0, -67, 34, 136, 'cream', 6) +
            panel(k, 0, -9, 45, 20, 'paper', 5) +
            panel(k, 0, -119, 47, 19, 'paper', 5) +
            k.line('M-8-100V-28', '#ffffff', 5, 0.83)
        )
      ) +
      k.path('M-138-138L0-215L138-138Z', tone) +
      k.path('M-103-142L0-200L107-142Z', 'paper', 0.42) +
      panel(k, 0, -132, 274, 19, 'paper', 4) +
      panel(k, 0, -2, 248, 14, 'paper', 5) +
      panel(k, 0, 12, 271, 15, 'steel', 5) +
      k.at(0, -166, art)
  );
}

export function crowd(k, t, x, y, width = 360, colors = ['pup', 'cat', 'mouse', 'bear']) {
  return colors
    .map((kind, i) =>
      friend(
        k,
        t,
        kind,
        x + ((i - (colors.length - 1) / 2) * width) / colors.length,
        y,
        (1.21 * width) / colors.length,
        {
          phase: i / colors.length,
          look: [i < colors.length / 2 ? 1 : -1, -1],
          lift: 9 * k.beat((t + i / colors.length) % 1, 0.21, 0.57),
        }
      )
    )
    .join('');
}

export function page(k, x, y, w, number, tone = 'coral') {
  return place(
    k,
    x,
    y,
    w / 192,
    panel(k, 0, 8, 186, 218, '#ae7754', 17) +
      panel(k, -3, 2, 190, 218, 'cream', 17) +
      panel(k, 0, -4, 190, 210, 'paper', 17) +
      panel(k, 0, -86, 195, 53, tone, 13) +
      both(
        (s) =>
          panel(k, 61 * s, -101, 15, 51, 'navy', 7) + k.line(k.d`M${61 * s - 3}-118v25`, 'steel', 4)
      ) +
      k.write(number, 0, 18, 89, 'navy') +
      k.line('M-53 78H53', '#d6af91', 6)
  );
}
export function month(tone, number, token, paint = 'teal') {
  return scene(
    tone,
    (k, t) =>
      k.shadow(236, 301, 191) +
      k.at(188, 178, page(k, 0, 0, 222, number, paint), { angle: -5 + 2 * k.swing(t) }) +
      token(k, t) +
      k.sparkle(99, 67, 13 * k.beat(t, 0.16, 0.54)),
    0.43
  );
}

export function banner(k, t, x, y, w, face) {
  return place(
    k,
    x,
    y,
    w / 258,
    k.line('M-124 126V-128', 'navy', 13) +
      k.oval(-124, -133, 14, 14, 'gold') +
      k.at(
        -119,
        -103,
        k.at(121, 79, face) +
          k.path('M0 0H120L0 122Z', '#ffffff', 0.12) +
          k.path('M209 0H242V158H181Z', '#541831', 0.11),
        { sx: 0.97 + 0.03 * k.swing(t), angle: 1.9 * k.swing(t, 2) }
      ) +
      panel(k, -124, 129, 75, 18, 'navy', 6)
  );
}

/** A national flag next to one of the familiar places or objects in the entry. */
export function country(tone, pattern, token) {
  return scene(
    tone,
    (k, t) =>
      k.shadow(226, 316, 183) +
      banner(k, t, 219, 174, 263, pattern(k)) +
      token(k, t) +
      k.sparkle(100, 39, 12 * k.beat(t, 0.27, 0.61)),
    0.36
  );
}

export const european = (k) =>
  panel(k, 0, 0, 242, 158, '#2748b2', 0) +
  repeat(12, (i) => star(k, 50 * k.swing(i / 12), -50 * k.swing(i / 12, 1, 0.25), 9, 'gold'));

export const chinese = (k) =>
  panel(k, 0, 0, 242, 158, '#df3133', 0) +
  star(k, -80, -39, 23, '#fff269') +
  [
    [-42, -65],
    [-26, -47],
    [-26, -23],
    [-42, -7],
  ]
    .map(([x, y], i) => star(k, x, y, 8, '#fff269', i * 25))
    .join('');

export const spanish = (k) =>
  panel(k, 0, 0, 242, 158, 'red', 0) +
  panel(k, 0, 0, 242, 79, 'gold', 0) +
  k.at(
    -51,
    0,
    k.path('M-15-13H15V12Q0 31-15 12Z', 'red') +
      panel(k, 0, 2, 7, 31, 'cream', 0) +
      panel(k, 0, 3, 33, 7, 'paper', 0) +
      both((s) => panel(k, s * 21, 1, 6, 36, 'steel', 3)) +
      k.path('M-15-27L0-21L15-27L11-15H-11Z', 'red')
  );

export const british = (k) =>
  panel(k, 0, 0, 242, 158, '#253168', 0) +
  k.path('M-121-79H-88L121 60V79H87L-121-60ZM121-79H88L-121 60V79H-87L121-60Z', '#fffaf0') +
  k.path(
    'M-121-79H-104L0-9V2ZM121-79V-69L13 5H-3ZM121 79H105L0 8V-2ZM-121 79V68L-11-4H3Z',
    '#c72648'
  ) +
  panel(k, 0, 0, 242, 47, '#fffaf0', 0) +
  panel(k, 0, 0, 46, 158, '#fffaf0', 0) +
  panel(k, 0, 0, 242, 28, '#bd2844', 0) +
  panel(k, 0, 0, 28, 158, '#bd2844', 0);

export function flare(k, t, x, y, r = 108) {
  const pop = k.hold(t, 0.12, 0.36, 0.61, 0.89);
  const tips =
    repeat(24, (i) => {
      const a = (2 * Math.PI * i) / 24;
      const length = i % 2 ? r * 0.49 : r * (0.9 + 0.1 * Math.sin(i * 37));
      return k.d`${i ? 'L' : 'M'}${length * Math.cos(a)} ${length * Math.sin(a)}`;
    }) + 'Z';
  return k.at(
    x,
    y,
    k.path(tips, 'coral') +
      k.at(0, 0, k.path(tips, 'gold'), { scale: 0.75, angle: 11 }) +
      k.at(0, 0, k.path(tips, 'paper'), { scale: 0.42 }) +
      sparkles(k, t, 0, 0, r),
    { scale: 0.5 + 0.57 * pop, angle: 8 * pop }
  );
}

export function uniform(k, t, x, y, h, stripes = 1, kind = 'bear', coat = 'pine') {
  const hat = k.at(
    0,
    -65,
    panel(k, 0, 0, 148, 52, coat, 19) +
      panel(k, 0, 22, 157, 17, 'navy', 8) +
      k.oval(0, -2, 16, 16, 'gold') +
      star(k, 0, -3, 11, 'red')
  );
  return friend(k, t, kind, x, y, h, {
    hat,
    coat,
    mood: 'think',
    head: 2 * k.swing(t),
    hold:
      repeat(stripes, (i) => star(k, -24 + 19 * i, -87, 9)) +
      k.line('M-47-107L44-50', '#ffdfa0', 9),
    paws: [
      [-53, -69],
      [62, -82],
    ],
  });
}

export function profile(k, t, kind, x, y, r, options = {}) {
  return place(
    k,
    x,
    y,
    r / 100,
    k.oval(0, 0, 105, 105, 'paper') +
      k.oval(0, 0, 95, 95, 'sky') +
      place(k, 0, 11, 0.87, portrait(k, t, kind, options))
  );
}
