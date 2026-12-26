import { box, tick, times, glint, heart, profile } from './paint.mjs';
import { rule } from './paper.mjs';
import { parcel } from './tools.mjs';

/** The postal box and the locker share the gold lid. The latter swings a hatch outwards. */
function locker(k, t, mode) {
  const open = mode === 'closed' ? 0 : tick(k, t);
  const angle = 2.28 * open;
  const width = 64 * Math.cos(angle);
  const edge = 10 * Math.sin(angle);
  const panel = (x, y, w, h) =>
    box(k, x, y, w, h, 2, 'gold') + k.oval(x + w / 2 - 5, y, 2, 2, 'navy');
  return (
    box(k, 0, 2, 155, 146, 7, '#ad5933', 4) +
    box(k, 0, -68, 165, 18, 8, 'navy', 3) +
    times(4, (i) => panel(-55, -42 + i * 32, 42, 29)) +
    panel(1, -42, 64, 29) +
    panel(1, 54, 64, 29) +
    panel(56, -42, 42, 29) +
    panel(56, 54, 42, 29) +
    box(k, 56, 6, 40, 61, 3, 'navy') +
    box(k, 56, -6, 32, 28, 2, '#163553') +
    k.check(56, -5, 13, '#83ecb4', open) +
    k.line('M46 15h2m7 0h2m7 0h2M46 24h2m7 0h2m7 0h2', 'steel', 4) +
    box(k, 1, 6, 64, 60, 2, 'navy') +
    (mode !== 'empty' ? k.at(0, 8, parcel(k, t), { scale: 0.36 }) : '') +
    k.path(
      k.d`M-31-24L${-31 + width} ${-24 - edge}V${36 + edge}L-31 36Z`,
      width > 0 ? 'gold' : 'orange'
    ) +
    k.oval(-31 + 0.87 * width, 6, 3, 3, 'navy') +
    k.line('M-31-18v9M-31 17v9', 'steel', 4)
  );
}

export function marker(k, t, tone = 'coral') {
  return (
    k.path('M-58-18C-58-97 58-97 58-18Q58 22 0 81Q-58 22-58-18Z', tone) +
    k.oval(0, -20, 31, 31, '#fff9e6') +
    k.oval(0, -20, 22, 22, '#854232', 0.17) +
    k.line('M-46-27Q-42-55-18-62', '#fff4d7', 7) +
    glint(k, t, -38, -49)
  );
}

export function barcode(k, x, y, w = 100) {
  return k.at(
    x,
    y,
    box(k, 0, 0, 110, 63, 5, 'paper', 2) +
      times(18, (i) =>
        k.line(
          k.d`M${-43 + 5 * i}-19v${i % 7 === 0 ? 42 : 36}`,
          'navy',
          i % 3 === 0 ? 2 : i % 3 === 1 ? 4 : 3
        )
      ),
    { scale: w / 110 }
  );
}

export function postalStamp(k, t, tone = 'teal') {
  const cuts =
    times(
      12,
      (i) => k.oval(-53, i * 11 - 60, 6, 6, 'paper') + k.oval(53, i * 11 - 60, 6, 6, 'paper')
    ) +
    times(
      9,
      (i) => k.oval(i * 11 - 44, -65, 6, 6, 'paper') + k.oval(i * 11 - 44, 65, 6, 6, 'paper')
    );
  return (
    cuts +
    box(k, 0, 0, 107, 132, 3, 'paper') +
    box(k, 0, 0, 88, 111, 3, tone) +
    k.oval(11, -20, 21, 21, 'gold') +
    k.path('M-44 12L-17-21L12 20L25 1L44 25V55H-44Z', 'pine') +
    k.line('M-39-29h14M-21-38h17', '#f5ffff', 4) +
    k.write('5', 20, 35, 22, 'cream') +
    glint(k, t, 22, -34)
  );
}

export function postbox(k, t) {
  return (
    box(k, 0, 6, 132, 135, 17, 'red', 6) +
    box(k, 0, -55, 142, 24, 12, 'coral', 4) +
    box(k, 0, -24, 105, 19, 6, 'wine') +
    box(k, 0, -25, 93, 9, 3, 'navy') +
    box(k, 0, 21, 75, 47, 5, 'paper', 2) +
    k.line('M-30 4L0 28L30 4', '#b67857', 4) +
    k.oval(48, 55, 6, 6, 'gold') +
    glint(k, t, -51, -58, 9)
  );
}

export function counter(k, t, number = '2') {
  return (
    box(k, 0, 0, 156, 141, 7, 'teal', 4) +
    box(k, 0, -4, 138, 121, 5, 'sky') +
    box(k, 0, -56, 67, 39, 7, 'navy', 3) +
    k.write(number, 0, -56, 27, 'paper') +
    k.path('M-30 49V26C-30-13 30-13 30 26V49Z', '#224053') +
    k.line('M-55-23l10-17M-46-15l11-19', '#ffffff', 5, 0.65) +
    box(k, 0, 51, 169, 16, 5, 'wood', 4) +
    k.oval(51, -35, 7, 7, tick(k, t) > 0.42 ? 'leaf' : 'gold')
  );
}

export function stub(k, t, n = '42') {
  return (
    k.path('M-52-63H52V65' + 'l-6.5-6l-6.5 6'.repeat(8) + 'Z', 'paper') +
    box(k, 0, -43, 86, 22, 5, 'teal') +
    times(3, (i) => profile(k, -15 + 15 * i, -43, 8, '#237a86')) +
    k.write(n, 0, 2, 42, 'navy') +
    k.line('M-35 42h6m11 0h6m11 0h6m11 0h6m11 0h6', '#d39668', 4) +
    glint(k, t, 32, -55, 10)
  );
}

function clip(k, t) {
  return k.at(
    0,
    0,
    k.line('M-33 11V-41C-33-83 31-83 31-41V39C31 81-13 81-13 39V-29Q-13-48 12-45V34', 'navy', 12) +
      k.line('M-35 8V-42C-34-83 28-83 28-42V37C28 76-16 76-16 38V-30Q-16-48 10-46V32', 'steel', 9) +
      glint(k, t, -28, -57, 10),
    { angle: 27 }
  );
}

function child(k, t) {
  return (
    k.path('M-54-4Q-83-70-11-67Q66-87 55-5Q66 27 0 77Q-63 40-54-4Z', 'sky') +
    k.oval(0, -25, 42, 38, 'cream') +
    k.oval(-14, -24, 4, 5, 'navy') +
    k.oval(14, -24, 4, 5, 'navy') +
    k.oval(0, -9, 12, 10, 'pink') +
    k.oval(0, -7, 7, 7, 'coral') +
    k.line('M-47-5L23 43M49-6L-23 45', '#d4f7ff', 12) +
    heart(k, 2, 47, 13 + 2 * k.swing(t), 'paper')
  );
}

export const post = {
  locker,
  marker,
  postalStamp,
  postbox,
  counter,
  stub,
  clip,
  child,
  barcode: (k, t) => barcode(k, 0, 0, 156) + rule(k, -69, -26 + 56 * tick(k, t), 138, 'coral', 4),
  wedding: (k, t) =>
    k.line(k.disc(-23, 12, 44), '#d67b23', 13) +
    k.line(k.disc(23, 12, 44), '#d67b23', 13) +
    k.line(k.disc(-23, 9, 44), 'gold', 11) +
    k.line(k.disc(23, 9, 44), 'gold', 11) +
    heart(k, 0, -45, 24 + 3 * k.swing(t, 2)) +
    glint(k, t, 61, -15, 14),
};
