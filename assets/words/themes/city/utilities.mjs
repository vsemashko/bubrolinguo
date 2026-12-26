import { box, badge, plus, times, glint, gloss, tick } from './paint.mjs';
import { rule } from './paper.mjs';
import { shop } from './things.mjs';

export function medicine(k, t, tone = 'teal') {
  return (
    box(k, 0, 9, 97, 125, 23, '#b06034', 5) +
    box(k, 0, 6, 96, 118, 22, 'wood') +
    box(k, 0, -55, 89, 29, 6, tone, 3) +
    times(8, (i) => k.line(k.d`M${-35 + 10 * i}-65v18`, '#ffffff', 3, 0.44)) +
    box(k, 0, 15, 97, 65, 4, 'paper') +
    plus(k, 0, 15, 23, tone) +
    rule(k, -30, -29, 26, '#ffe0a6', 5) +
    gloss(k, t, -37, -59, 65)
  );
}

export function capsule(k, t, tone = 'coral') {
  return k.at(
    0,
    0,
    box(k, 0, 0, 73, 146, 36, 'paper', 5) +
      k.path('M-36.5 0V-39C-36-85 36-85 36.5-39V0Z', tone) +
      k.line('M-24-19V-38Q-23-56-6-61', '#fff8e4', 7, 0.76) +
      glint(k, t, -17, -51, 9),
    { angle: 37 }
  );
}

export function pharmacy(k, t) {
  return (
    shop(k, t, plus(k, -29, 15, 21, 'paper')) +
    badge(k, 0, -59, 31, 'leaf', plus(k, 0, 0, 21, 'paper'))
  );
}

export function droplet(k, t, tone = 'sky') {
  return (
    k.path('M0-76C-22-37-56-9-56 20C-56 92 56 92 56 20C56-7 22-37 0-76Z', tone) +
    k.line('M-38 26Q-43 4-24-14', '#f7ffff', 9) +
    glint(k, t, -28, -14, 8)
  );
}

export function tap(k, t) {
  return (
    k.line('M-77-7H31Q56-8 56 18V29', 'navy', 34) +
    k.line('M-77-9H31Q56-9 56 18V28', 'steel', 31) +
    box(k, -68, -10, 20, 62, 5, 'teal', 4) +
    box(k, -8, -36, 25, 48, 7, 'steel', 3) +
    box(k, -8, -56, 78, 18, 8, 'coral', 4) +
    box(k, 56, 31, 43, 17, 5, 'navy', 4) +
    rule(k, -37, -17, 64, '#ffffff', 4) +
    gloss(k, t, -44, -17, 79)
  );
}

export function meter(k, t) {
  const display =
    box(k, 0, -20, 91, 30, 4, 'navy') +
    k.write('034', -16, -20, 18, 'paper') +
    k.write(tick(k, t) > 0.42 ? '8' : '7', 25, -20, 18, 'coral');
  return (
    box(k, 0, 0, 169, 47, 10, 'steel', 5) +
    badge(
      k,
      0,
      0,
      68,
      'blue',
      k.oval(0, 0, 57, 57, 'paper') +
        display +
        times(3, (i) =>
          k.at(
            (i - 1) * 25,
            16,
            k.oval(0, 0, 11, 11, '#abb8c0') +
              k.at(0, 0, k.line('M0 0L0-8', 'red', 3), { angle: 360 * t * (1 + i) })
          )
        )
    )
  );
}

export function pipe(k, t) {
  return (
    box(k, 0, 0, 163, 66, 8, 'steel', 5) +
    rule(k, -71, -17, 142, 'paper', 8) +
    box(k, -42, 0, 22, 82, 5, 'teal', 4) +
    box(k, 45, 0, 22, 82, 5, 'teal', 4) +
    k.line('M-10 33L9 16L-6 7L7-12', 'navy', 5) +
    gloss(k, t, -23, -17, 47)
  );
}

export function bolt(k, t) {
  return (
    k.path('M9-78L-56 0L-8 2L-32 78L61-22H13L44-78Z', '#be6722') +
    k.path('M5-78L-59-5L-9-3L-32 70L56-26H10L41-78Z', 'gold') +
    glint(k, t, 4, -47)
  );
}

export function floorPlan(k, t) {
  return (
    box(k, 0, 0, 161, 142, 8, 'blue', 4) +
    k.line('M-63-53H63V53H-9M-34 53H-63ZM12-53V-15M12 5V53M12-1H39M50-1H62', 'paper', 5) +
    k.line('M-34 52V30Q-15 30-10 52M12-14H31Q30 2 12 4', '#b9efff', 2) +
    k.line('M-49-33H-12M-49-33l8-6M-49-33l8 6M-12-33l-8-6M-12-33l-8 6', 'gold', 3) +
    gloss(k, t, -47, 34, 41)
  );
}

export function scanner(k, t) {
  return k.at(
    0,
    0,
    k.path('M-21-19L21-14L38 64Q34 80 7 76L-14 40Z', 'navy') +
      box(k, 0, -30, 129, 69, 19, 'teal', 4) +
      box(k, -40, -30, 65, 77, 13, 'navy', 5) +
      box(k, -48, -30, 31, 55, 9, 'red') +
      k.line('M-54-49V-18', '#ffdd98', 6, 0.8) +
      box(k, -12, 15, 22, 21, 5, 'coral', 2) +
      rule(k, 10, -49, 36, '#d7faff', 5) +
      glint(k, t, -53, -28, 9),
    { angle: -32 }
  );
}

export const utilities = {
  medicine,
  capsule,
  pharmacy,
  droplet,
  meter,
  tap,
  pipe,
  bolt,
  floorPlan,
  scanner,
  plasticBag: (k, t) =>
    k.path(
      'M-72-6L-48-36V-73H-29V-34Q-28-15 0-15Q28-15 29-34V-73H49V-34L72-5L64 68Q0 77-64 68Z',
      'sky'
    ) +
    k.line('M-47 8L-35 60M45 3L34 54', '#eeffff', 5, 0.65) +
    k.at(
      0,
      21,
      k.path('M-26 13Q-28-21 25-23Q23 19-26 13Z', 'leaf') + k.line('M-27 17L10-9', '#e9ffad', 4),
      { angle: 9 * k.swing(t) }
    ),
};
