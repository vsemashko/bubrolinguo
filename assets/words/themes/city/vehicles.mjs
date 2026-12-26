import { box, badge, tick, times, gloss, glint } from './paint.mjs';
import { rule } from './paper.mjs';

/** Wheels turn independently of the carriage, so they can brake before its springs settle. */
export function wheel(k, t) {
  return (
    k.oval(0, 0, 66, 66, 'navy') +
    k.line(k.disc(0, 0, 55), '#1e2544', 6) +
    k.oval(0, 0, 41, 41, 'steel') +
    k.at(
      0,
      0,
      times(6, (i) => k.at(0, 0, box(k, 0, -26, 11, 19, 4, '#596282'), { angle: 60 * i })) +
        k.oval(0, 0, 11, 11, 'blue'),
      { angle: 720 * t }
    ) +
    k.line('M-34-18Q-28-30-13-34', '#ecf6ff', 6, 0.8)
  );
}

export function car(k, t, tone = 'coral') {
  return (
    k.path(
      'M-74 0L-50-37Q-38-55-3-54Q28-54 42-11L65-5Q81-1 80 21L78 36Q15 45-77 36Q-90 17-74 0Z',
      tone
    ) +
    k.path('M-55-8L-38-35Q-31-43-13-43L-14-10ZM-6-44Q18-44 30-11H-6Z', '#d4f4ff') +
    k.line('M-63 2L58-3', '#ffffdc', 4, 0.68) +
    k.line('M-6 10h11', k.ink(tone), 5) +
    k.path('M-82 23Q0 34 79 21V34Q44 44-77 37Z', k.ink(tone), 0.44) +
    k.oval(69, 10, 9, 7, '#fff2a1') +
    box(k, -75, 13, 9, 13, 3, 'red') +
    [-48, 48].map((x) => k.at(x, 36, wheel(k, t), { scale: 0.31 })).join('') +
    gloss(k, t, -25, -31, 39)
  );
}

export function topCar(k, t, tone = 'coral') {
  return (
    box(k, 0, 1, 145, 78, 26, tone, 5) +
    box(k, -9, 0, 91, 67, 13, 'navy') +
    k.path('M20-30Q43-32 43 0Q43 32 20 30L15 0Z', 'sky') +
    box(k, -13, 0, 58, 50, 10, tone, 2) +
    rule(k, -31, -16, 28, '#fff2da', 4) +
    [-1, 1]
      .map(
        (side) =>
          box(k, 60, side * 23, 8, 15, 4, '#fff6b8') + box(k, -63, side * 22, 8, 17, 4, 'red')
      )
      .join('') +
    gloss(k, t, 28, -14, 8)
  );
}

export function bus(k, t, tone = 'gold') {
  return (
    box(k, -1, -5, 163, 96, 16, tone, 5) +
    box(k, -1, -16, 155, 57, 9, 'navy') +
    times(3, (i) => box(k, -58 + i * 33, -18, 28, 40, 4, 'sky')) +
    box(k, 32, -3, 26, 70, 3, 'steel') +
    box(k, 32, -18, 20, 34, 2, 'sky') +
    k.line('M32-36V32', 'navy', 3) +
    k.path('M52-39H69Q78-37 76-26L76 9H52Z', 'sky') +
    rule(k, -75, 20, 86, '#fff3cc', 6) +
    box(k, 66, 26, 19, 10, 4, 'paper') +
    [-52, 52].map((x) => k.at(x, 43, wheel(k, t), { scale: 0.25 })).join('') +
    gloss(k, t, -69, -27, 126)
  );
}

export function wagon(k, t, tone = 'blue') {
  return (
    box(k, 0, 37, 173, 10, 4, 'navy') +
    box(k, 0, -1, 153, 87, 9, tone, 4) +
    box(k, 0, -44, 156, 15, 6, 'steel', 3) +
    box(k, -55, 0, 23, 69, 4, 'navy') +
    box(k, -55, -14, 15, 25, 3, 'sky') +
    times(
      3,
      (i) =>
        box(k, -22 + i * 37, -13, 31, 34, 5, 'navy') + box(k, -22 + i * 37, -13, 26, 28, 4, 'sky')
    ) +
    rule(k, -34, 19, 103, 'paper', 6) +
    [-55, -33, 33, 55].map((x) => k.at(x, 44, wheel(k, t), { scale: 0.15 })).join('') +
    gloss(k, t, -27, -20, 75)
  );
}

export function train(k, t, tone = 'teal') {
  return (
    k.path('M-81-46L-12-46Q29-46 72 16Q95 48 59 48H-81Z', tone) +
    k.path('M-81-29H-58V7H-81ZM-50-29H-23V7H-50ZM-14-29H12Q30-19 48 7H-14Z', 'navy') +
    rule(k, -80, 17, 143, 'cream', 6) +
    box(k, 58, 28, 17, 7, 3, 'gold') +
    box(k, 0, 45, 144, 8, 4, 'navy') +
    [-61, -38, 30, 53].map((x) => k.at(x, 46, wheel(k, t), { scale: 0.15 })).join('') +
    gloss(k, t, -10, -14, 40)
  );
}

export function tram(k, t) {
  return (
    k.line('M-8-35L20-64L-18-81M-40-81H4', 'navy', 5) +
    box(k, 0, 0, 161, 96, 15, 'coral', 4) +
    box(k, 0, -9, 152, 58, 12, 'navy') +
    times(3, (i) => box(k, -59 + i * 32, -10, 25, 39, 4, 'sky')) +
    box(k, 30, 2, 22, 65, 3, 'steel') +
    k.line('M30-26V32', 'navy', 3) +
    box(k, 61, -10, 22, 39, 3, 'sky') +
    rule(k, -74, 26, 81, '#ffffce', 6) +
    k.oval(66, 31, 7, 7, 'gold') +
    [-48, 48].map((x) => k.at(x, 51, wheel(k, t), { scale: 0.16 })).join('') +
    gloss(k, t, -69, -14, 126)
  );
}

export function stop(k, t) {
  return (
    box(k, 0, 17, 15, 133, 4, 'navy', 3) +
    box(k, 0, -36, 101, 93, 12, 'blue', 4) +
    box(k, 0, -36, 83, 75, 5, 'paper') +
    k.at(0, -37, bus(k, t, 'gold'), { scale: 0.43 }) +
    box(k, 11, 35, 34, 47, 3, 'paper', 3) +
    times(4, (i) => rule(k, 1, 21 + i * 9, 19, '#9b95ad', 3))
  );
}

export function traffic(k, t, fixed) {
  const color = fixed ?? (t < 0.24 || t > 0.93 ? 'red' : t < 0.4 || t > 0.76 ? 'gold' : 'leaf');
  return (
    box(k, 0, 64, 23, 33, 4, 'navy', 4) +
    box(k, 0, -7, 79, 148, 15, 'navy', 5) +
    ['red', 'gold', 'leaf']
      .map((light, i) => {
        const y = -52 + i * 45;
        return (
          (color === light
            ? k.oval(
                0,
                y,
                43 + 5 * k.swing(t, 3),
                43 + 5 * k.swing(t, 3),
                'glow',
                0.33 + 0.14 * k.swing(t, 3)
              )
            : '') +
          k.oval(0, y, 22, 22, '#20213b') +
          k.oval(0, y, 19, 19, light, color === light ? 1 : 0.25) +
          k.oval(-6, y - 7, 6, 5, '#fffae3', color === light ? 0.76 : 0.14)
        );
      })
      .join('')
  );
}

export function brake(k, t) {
  return k.at(
    0,
    0,
    k.line('M0-70V10', 'steel', 18) +
      box(k, 0, 21, 111, 91, 13, 'navy', 6) +
      times(5, (i) => rule(k, -38, -9 + i * 15, 76, '#838ba6', 7)),
    { angle: -14 + 14 * tick(k, t) }
  );
}

export function wheelHandle(k, t) {
  return k.at(
    0,
    0,
    k.line(k.disc(0, 0, 65), 'navy', 20) +
      k.line('M-65-5Q-11 0-5 60M65-5Q11 0 5 60M-51-6H51', 'navy', 15) +
      badge(k, 0, 0, 25, 'steel', k.oval(0, 0, 14, 14, 'navy')) +
      k.line('M-57-23Q-50-47-21-60', '#8993b4', 4),
    { angle: 63 * k.swing(t) }
  );
}

export function helmet(k, t) {
  return (
    k.line('M-45 19Q-20 70 29 60L37 33', 'navy', 8) +
    k.path('M-72 18C-80-89 70-89 75 13L16 22L8 49H-29Q-57 52-72 18Z', 'coral') +
    k.path('M-28 5Q17-17 74-8L77 13L10 23L6 42L-19 40Z', 'navy') +
    k.path('M-14 8Q18-6 68-3L72 7L5 17L-8 27Z', 'sky') +
    k.line('M-56-9Q-51-33-23-44', '#ffe7c0', 7) +
    k.oval(-38, 17, 8, 8, 'navy') +
    gloss(k, t, 1, 9, 46)
  );
}

export function scooter(k, t) {
  return (
    [-57, 57].map((x) => k.at(x, 51, wheel(k, t), { scale: 0.22 })).join('') +
    k.line('M-59 46H28L52 20L57 47', 'teal', 12) +
    k.line('M51 27L36-66', 'navy', 9) +
    k.line('M9-66H63', 'teal', 12) +
    rule(k, -41, 42, 58, '#b1f8dd', 4) +
    gloss(k, t, 27, -66, 18)
  );
}

export function gas(k, t) {
  return (
    k.line('M37 0C87-9 49 66 66 66Q79 66 77 17L75-38L59-53', 'navy', 9) +
    box(k, -13, -4, 102, 141, 11, 'coral', 6) +
    box(k, -13, -35, 81, 48, 7, 'paper') +
    k.write('35', -13, -34, 27, 'navy') +
    box(k, -14, 65, 122, 16, 6, 'navy') +
    k.path('M-13 0Q-48 40-12 44Q18 41-13 0Z', 'gold') +
    glint(k, t, -22, 27, 9)
  );
}

export function busSeat(k, t, tone = 'blue') {
  return (
    box(k, 0, 58, 25, 37, 6, 'navy', 3) +
    box(k, 0, -19, 101, 110, 23, tone, 6) +
    box(k, 0, -58, 81, 32, 12, 'cream') +
    k.line('M-54-9V33M54-9V33', 'navy', 10) +
    box(k, 0, 31, 96, 29, 11, tone, 6) +
    gloss(k, t, -32, 23, 58)
  );
}

export function fareTicket(k, t, number = '1') {
  return (
    k.ticket(0, 0, 162, { tone: 'gold', mark: k.write(number, 0, 0, 29, 'navy') }) +
    glint(k, t, -54, -21, 8)
  );
}

export function punch(k, t) {
  return (
    box(k, 0, -2, 119, 155, 22, 'gold', 5) +
    box(k, 0, -38, 99, 48, 8, 'navy') +
    k.check(0, -38, 18, '#8de8b0', tick(k, t)) +
    box(k, 0, 17, 96, 23, 6, 'orange') +
    box(k, 0, 20, 85, 11, 4, 'navy') +
    times(3, (i) => k.oval(-19 + i * 19, 49, 6, 6, 'navy'))
  );
}

export const vehicles = {
  wheel,
  car,
  topCar,
  bus,
  wagon,
  tram,
  train,
  busStop: stop,
  traffic,
  brake,
  wheelHandle,
  helmet,
  scooter,
  gas,
  busSeat,
  fareTicket,
  punch,
};
