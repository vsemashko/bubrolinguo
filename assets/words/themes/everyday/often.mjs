import { item, pal } from '../first/stage.mjs';
import { props } from '../city/props.mjs';
import { stage } from '../phrases/stage.mjs';
import { box, repeat, relief, shine } from './stage.mjs';

/** The city figures use a 160-unit frame. The conversation props use a 100-unit one. */
export const city = (name, x, y, width, move = 'rest', angle = 0, detail) =>
  item((t, k) => props[name](k, t, detail), x, y, 1.25 * width, move, angle);
export const prop = (name, x, y, width, move = 'rest', angle = 0) =>
  item((t, k) => stage(k, t).item(name), x, y, 2 * width, move, angle);

export function uniform(k, x, y, scale, t, police = false) {
  const tone = police ? 'navy' : 'pine';
  return k.at(
    x,
    y,
    k.path('M-65 0C-55-64 56-67 65 0Q0 22-65 0Z', tone) +
      (police
        ? k.path('M-61-8L-81-33Q0-84 81-33L62-9Z', 'blue')
        : k.path('M-42-20Q-21-46 1-27Q8-13-42-20ZM20-14Q31-41 56-13Z', '#83a357')) +
      box(k, 0, 2, 142, 17, tone, 8) +
      k.oval(0, -14, 16, 16, 'gold') +
      k.path('M0-26L4-17L12-15L6-9L8-2L0-6L-7-2L-5-11L-12-15L-3-17Z', '#fffbcd') +
      k.sparkle(13, -23, 10 * k.beat(t, 0.28, 0.65)),
    { scale, angle: 2 * k.swing(t) }
  );
}

export function soldier(x, y, h, action = 'walk', police = false) {
  return (t, k) =>
    pal('man', x, h, action, y)(t, k) +
    uniform(k, x, y - 0.8 * h - 2 * Math.abs(k.swing(t, 5)), h / 221, t, police);
}

export function waves(y, tone = 'blue') {
  return (t, k) =>
    k.path(k.d`M0 ${y}Q129 ${y - 13} 252 ${y}T505 ${y}V360H0Z`, tone) +
    repeat(4, (i) =>
      repeat(4, (j) =>
        k.at(
          54 + 127 * i + 13 * k.swing(t, 2, j / 6),
          y + 17 + 26 * j,
          k.line('M-31-2Q-22 8-7-1T22-1', '#c9fbff', 5, 0.72)
        )
      )
    );
}

export function boat(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-180-14H182L134 55Q10 66-131 52Z', 'navy', 8) +
      k.path('M-175-4H171L160 12H-161Z', 'coral') +
      repeat(7, (i) => k.oval(-108 + 36 * i, 33, 10, 10, 'paper')) +
      box(k, -2, -50, 259, 79, 'paper', 13) +
      box(k, -31, -100, 121, 45, 'coral') +
      box(k, -31, -124, 135, 15, 'navy') +
      repeat(6, (i) => box(k, -102 + i * 40, -50, 25, 29, 'teal', 5)) +
      k.line('M58-88V-153', 'navy', 6) +
      k.path('M61-150L118-134L61-116Z', 'red') +
      k.line('M-117-25H100', 'gold', 6),
    { scale, angle }
  );
}

export function flag(code, x, y, w, angle = 0) {
  return (t, k) => {
    const horizontal = (colors) =>
      colors.map((c, i) => box(k, 0, -40 + i * 40, 200, 40, c, 0)).join('');
    const inks = {
      pl: () => box(k, 0, -30, 200, 60, 'paper', 0) + box(k, 0, 30, 200, 60, 'red', 0),
      fr: () =>
        ['blue', 'paper', 'red'].map((c, i) => box(k, -67 + i * 67, 0, 67, 120, c, 0)).join(''),
      de: () => horizontal(['#2c2436', 'red', 'gold']),
      ru: () => horizontal(['paper', 'blue', 'red']),
      en: () =>
        box(k, 0, 0, 200, 120, 'navy', 0) +
        k.line('M-94-55L94 55M-94 55L94-55', '#ffffff', 17) +
        k.line('M-94-55L94 55M-94 55L94-55', 'red', 7) +
        k.path('M-100-15H-17V-60H17V-15H100V15H17V60H-17V15H-100Z', 'paper') +
        k.path('M-100-9H-10V-60H10V-9H100V9H10V60H-10V9H-100Z', 'red'),
      us: () =>
        box(k, 0, 0, 200, 120, 'paper', 0) +
        repeat(7, (i) => box(k, 0, -55.4 + 18.46 * i, 200, 9.23, 'red', 0)) +
        box(k, -59, -27.7, 82, 64.6, 'navy', 0) +
        repeat(9, (i) =>
          repeat(i % 2 ? 5 : 6, (j) =>
            k.oval(-93 + 13 * j + (i % 2 ? 6.5 : 0), -54 + i * 6.6, 1.87, 1.87, '#ffffff')
          )
        ),
    };
    return k.at(
      x,
      y,
      box(k, 1, 5, 205, 126, '#6d4037', 5, 0.43) +
        inks[code]() +
        k.line('M-96-59V59', '#ffdba7', 5),
      { scale: w / 200, angle: angle + 3.4 * k.swing(t, 2) }
    );
  };
}

export function digit(k, x, y, count, scale = 1, tone = 'blue') {
  return k.at(
    x,
    y,
    relief(k, k.pill(0, 0, 108, 119, 23), tone, 8) +
      k.write(count, 0, 0, String(count).length > 1 ? 48 : 73, 'paper') +
      shine(k, -38, -44, -10, 0.6),
    { scale }
  );
}

export const path =
  (x, y, n = 6, spacing = 57) =>
  (t, k) =>
    repeat(n, (i) => {
      const u = k.hold(t, 0.03 + i * 0.058, 0.16 + i * 0.06, 0.82, 1);
      return k.at(
        x + i * spacing,
        y + (i % 2 ? 23 : -23),
        k.oval(0, -5, 18, 12, 'navy') + box(k, -21, -4, 12, 19, 'navy', 5),
        { angle: i % 2 ? 17 : -17, opacity: 0.19 + 0.78 * u }
      );
    });

/** A tiny framed portrait, with one or more memories from the same household. */
export function frame(x, y, width, name, angle = -6) {
  return (t, k) =>
    k.at(
      x,
      y,
      relief(k, k.pill(0, 0, 186, 218, 7), 'paper', 6) +
        box(k, 0, -10, 158, 168, 'sky', 3) +
        k.at(0, -8, pal(name, 0, 147, 'smile', 72)(t, k)),
      { angle, scale: width / 186 }
    );
}

export function stars(k, t, x, y, r) {
  return repeat(5, (i) =>
    k.at(x, y, k.sparkle(0, -r, 8 + 7 * k.swing(t, 2, i / 5), 'gold'), {
      angle: 72 * i + 8 * k.swing(t),
    })
  );
}
