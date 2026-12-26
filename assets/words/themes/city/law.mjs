import { box, badge, tick, times, glint, seal } from './paint.mjs';

export function scales(k, t) {
  const tilt = 11 * k.swing(t, 2) * (1 - tick(k, t));
  const pan = (x, y) =>
    k.at(
      x,
      y,
      k.line('M-29 54L0 0L29 54', 'navy', 3.3) +
        k.path('M-32 51Q-27 79 0 79Q27 79 32 51Z', 'gold') +
        k.line('M-29 54H29', 'orange', 5)
    );
  return (
    k.line('M0-59V57', 'wood', 12) +
    box(k, 0, 66, 103, 16, 6, 'navy', 4) +
    box(k, 0, 52, 55, 14, 4, 'gold', 3) +
    k.at(0, -39, k.line('M-55 0H55', 'wood', 9), { angle: tilt }) +
    pan(-53, -39 - tilt) +
    pan(53, -39 + tilt) +
    badge(k, 0, -46, 17, 'gold', seal(k, 0, 0, 11, '#974d22')) +
    glint(k, t, -10, -54, 8)
  );
}

export function gavel(k, t) {
  return k.at(
    0,
    0,
    k.line('M-25 0H78', '#713820', 20) +
      k.line('M-20-4H74', '#ce7942', 13) +
      box(k, -30, 0, 56, 95, 11, 'wood', 4) +
      box(k, -30, -44, 67, 17, 7, 'wine', 4) +
      box(k, -30, 44, 67, 17, 7, 'wine', 4) +
      box(k, -30, -26, 56, 11, 3, 'gold') +
      box(k, -30, 26, 56, 11, 3, 'gold') +
      glint(k, t, -49, -25, 9),
    { angle: 28 }
  );
}

export function ballot(k, t) {
  return (
    box(k, 0, 17, 142, 107, 9, 'teal', 5) +
    box(k, 0, -32, 158, 24, 7, 'navy', 3) +
    box(k, 0, -35, 106, 7, 3, '#151834') +
    badge(k, 0, 25, 32, 'paper', k.check(0, 0, 20, 'leaf', tick(k, t)))
  );
}

export function noEntry(k, t) {
  return badge(k, 0, 0, 68, 'red', box(k, 0, 0, 103, 23, 4, 'paper')) + glint(k, t, -48, -44);
}

export function bars(k, t) {
  return (
    box(k, 0, -6, 154, 144, 6, 'navy', 6) +
    box(k, 0, -5, 129, 117, 6, '#242444') +
    times(5, (i) => box(k, -54 + 27 * i, -5, 10, 117, 3, 'steel', 2)) +
    glint(k, t, 28, -33)
  );
}

export const law = { scales, gavel, ballot, noEntry, bars };
