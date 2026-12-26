import { item } from '../first/stage.mjs';
import { props } from '../city/props.mjs';
import { friend } from '../people/actors.mjs';
import { both, repeat, eye } from './common.mjs';

/** The city drawings use a 160-unit square, while the first hundreds use 200. */
export const city = (name, x, y, width, move = 'rest', angle = 0, detail) =>
  item((t, k) => props[name](k, t, detail), x, y, width * 1.25, move, angle);

/** Paws, hats and gestures can move independently of the face. */
export function neighbour(kind, x, feet, height, mood = 'smile', action) {
  return (t, k) =>
    friend(k, t, kind, x, feet, height, {
      mood,
      look: [x > 235 ? -1 : 1, 0],
      phase: x / 3000,
      ...(action ? action(k, t) : {}),
    });
}

export const panel = (k, x, y, w, h, tone = 'paper', r = 12) => k.path(k.pill(x, y, w, h, r), tone);

export const table =
  (y = 236, tone = 'wood') =>
  (t, k) =>
    k.path(k.d`M0 ${y}H480V360H0Z`, tone) + k.line(k.d`M0 ${y + 4}H480`, '#ffdea3', 10);

export function owl(k, x, y, r, t) {
  const flutter = k.beat(t, 0.46, 0.74);
  return k.at(
    x,
    y,
    k.line('M-42 97h27M15 97h27', 'orange', 11) +
      k.oval(0, 18, 77, 79, 'wood') +
      k.oval(0, 42, 52, 48, 'cream') +
      k.path('M-78-90Q-34-72 0-73Q47-71 77-90L68-38Q84 22 0 34Q-78 24-70-38Z', '#904633') +
      both(
        (s) =>
          k.oval(34 * s, -23, 34, 37, 'paper') +
          eye(k, 34 * s, -23, 21, k.beat(t, 0.22, 0.28), 2) +
          k.at(
            59 * s,
            13,
            k.path('M-12 0Q34-25 29 66Q-14 54-12 0Z', '#7a4331') +
              k.line('M2 14l7 16', '#dda469', 5),
            { sx: s, angle: -s * 52 * flutter }
          )
      ) +
      k.line('M-18 50l5 8l7-9M4 50l6 8l8-10', '#dc9751', 5) +
      k.path('M-16-3L0-17L15-3L0 19Z', 'gold') +
      both((s) => k.line(k.disc(37 * s, -24, 36), 'navy', 5)) +
      k.line('M-2-26H2', 'navy', 6),
    { scale: r / 100, angle: 5 * k.swing(t) }
  );
}

export function brain(k, x, y, r, t) {
  return k.at(
    x,
    y,
    k.path(
      'M0-57C-27-87-66-72-66-44C-103-36-96 2-81 17Q-91 51-49 57Q-30 87 0 64Q31 87 47 57Q93 51 84 19C105-7 91-46 65-42Q51-91 0-57Z',
      'pink'
    ) +
      k.line(
        'M0-55Q-8-20 1 4T0 61M-64-36Q-25-40-26-12T-58 13Q-65 12-73 7M-51 49Q-54 15-24 24L-7 38M27-44Q19-5 65-14M73 25Q27 11 31 51',
        '#b74367',
        8
      ) +
      k.line('M-55-53Q-45-67-31-60M-78-19q2-9 12-8', '#ffe6c3', 8) +
      k.sparkle(63, -51, 15 * k.beat(t, 0.21, 0.56)),
    { scale: r / 94 }
  );
}

/** One month is highlighted among twelve, or one day among the seven. */
export function page(k, x, y, scale, n, t, week = false) {
  const count = week ? 7 : 12;
  const w = week ? 244 : 227;
  return k.at(
    x,
    y,
    panel(k, 0, 9, w + 8, 211, '#a8754d') +
      panel(k, 0, 2, w, 211) +
      panel(k, 0, -77, w, 64, 'coral') +
      both((s) => panel(k, 75 * s, -99, 18, 38, 'navy')) +
      k.write(n, 0, -75, 37, 'paper') +
      repeat(count, (i) => {
        const dx = week ? -90 + i * 30 : -78 + 52 * (i % 4);
        const dy = week ? 24 : -14 + 42 * Math.floor(i / 4);
        return k.at(
          dx,
          dy,
          panel(k, 0, 0, week ? 25 : 44, week ? 68 : 34, i === n - 1 ? 'teal' : '#dbc9b4', 5) +
            (i === n - 1 ? k.check(0, 0, 13, '#fffefa', 0.85 + 0.14 * k.swing(t, 2)) : ''),
          { scale: i === n - 1 ? 1 + 0.13 * k.beat(t, 0.25, 0.67) : 1 }
        );
      }),
    { scale }
  );
}

/** A quantity in two rows, with every object individually countable. */
export function quantity(k, t, n) {
  const count = n / 2;
  return (
    k.shadow(240, 304, 168) +
    k.write(n, 238, 93, 105, 'navy') +
    repeat(n, (i) => {
      const x = 241 + ((i % count) - (count - 1) / 2) * 70;
      const up = 9 * k.beat(t, 0.05 + 0.045 * i, 0.28 + 0.045 * i);
      return k.at(
        x,
        191 + Math.floor(i / count) * 68 - up,
        k.oval(2, 5, 27, 27, '#ab503c') +
          k.oval(0, 0, 27, 27, i < count ? 'coral' : 'gold') +
          k.oval(-9, -12, 8, 6, '#fff6c1', 0.84)
      );
    })
  );
}

export function lectern(k, x, y, scale = 1, tone = 'wood') {
  return k.at(
    x,
    y,
    k.path('M-86-136H86L69 0H-69Z', tone) +
      panel(k, 0, -133, 190, 20, 'navy', 6) +
      k.line('M-63-140Q-71-188-38-184', '#423652', 7) +
      k.oval(-35, -184, 14, 9, 'navy') +
      k.oval(0, -71, 34, 32, 'gold') +
      k.star(0, -71, 22, 'paper') +
      k.line('M-80-4H80', '#87543a', 14),
    { scale }
  );
}
