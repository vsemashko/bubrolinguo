import { box, badge, tick, times, gloss, glint } from './paint.mjs';
import { rule } from './paper.mjs';

export function handbag(k, t) {
  return (
    k.line('M-42-9Q-39-95 0-84Q42-91 45-10', 'wine', 12) +
    k.path('M-61-32H61L78 62Q78 75 58 75H-61Q-81 75-78 57Z', 'wine') +
    k.path('M-61-37H61L76 54Q76 67 57 67H-62Q-79 67-77 52Z', 'coral') +
    k.path('M-62-29Q-63 7 0 15Q64 12 62-29Z', '#ce423f') +
    k.path('M-62-34Q-63 1 0 8Q64 4 62-34Z', 'pink') +
    k.line('M-50 13L-55 44', '#ffd2bc', 5) +
    box(k, 0, 9, 29, 25, 5, 'gold', 3) +
    k.oval(0, 8, 7, 5, 'wine') +
    glint(k, t, 8, 0, 9)
  );
}

export function spoon(k, t) {
  return k.at(
    0,
    0,
    k.line('M0-32V76', '#658896', 16) +
      k.line('M-1-32V73', 'steel', 15) +
      k.oval(0, -39, 31, 43, '#456680') +
      k.oval(-1, -41, 30, 43, 'steel') +
      k.oval(-1, -38, 22, 32, '#899fae') +
      k.line('M-17-48Q-13-64 4-66M-4 18V51', '#ffffff', 5, 0.87) +
      glint(k, t, -13, -59, 8),
    { angle: 19 }
  );
}

export function stick(k, t) {
  return k.at(
    0,
    0,
    k.path('M-81-11Q-29-2 23-11L56-40L64-32L48-14L87-16V1Q0 24-83 9Z', 'wood') +
      k.oval(-81, -1, 6, 11, 'cream') +
      k.path('M58-31Q43-60 72-61Q86-37 58-31Z', 'leaf') +
      k.line('M-71-3Q-27 4 16-2M29-8L51-29', '#ffcf9f', 4),
    { angle: -9 + 3 * k.swing(t) }
  );
}

export function sandwich(k, t) {
  const cheese = tick(k, t);
  const cucumber =
    k.oval(0, 0, 22, 14, 'pine') +
    k.oval(0, -3, 19, 12, 'leaf') +
    k.oval(0, -4, 13, 8, '#d7f4a8') +
    k.oval(0, -4, 4, 3, '#9cc568');
  return (
    k.path('M-87-24Q-90-42-67-40H64Q88-42 87-25L80 34Q79 55 54 55H-61Q-81 55-84 34Z', 'wood') +
    k.path('M-86-27Q-92-48-60-52H58Q93-52 87-23L72 25Q68 40 48 40H-57Q-78 40-80 27Z', 'orange') +
    k.path('M-81-23Q-85-41-57-44H57Q85-46 79-20L67 21Q63 34 48 34H-55Q-71 34-74 23Z', 'cream') +
    k.path(
      'M-72-7Q-88-28-63-31Q-52-43-27-33L56-36Q75-41 78-22Q91-2 69 5Q68 31 48 18Q22 45 4 25Q-26 43-42 23Q-76 35-72-7Z',
      'leaf'
    ) +
    k.at(
      0,
      -16 + 12 * cheese,
      k.path('M-71-25L41-42L80 7L-46 34Z', '#da841c') +
        k.path('M-71-30L41-47L80 2L-46 29Z', 'gold') +
        k.oval(-22, 12, 7, 4, '#de9633') +
        k.oval(51, -2, 7, 4, '#dd8b2a') +
        k.oval(-30, -16, 26, 17, 'red') +
        k.oval(-30, -20, 26, 16, 'coral') +
        k.path('M-47-21Q-38-31-32-23L-41-16ZM-24-18Q-16-30-10-19L-19-15Z', '#ffb776') +
        k.at(9, -27, cucumber) +
        k.at(31, -13, cucumber) +
        k.at(5, -6, cucumber)
    )
  );
}

export function sugar(k, t) {
  return (
    k.path('M-47-26L-12-52L49-31V25L11 55L-47 34Z', '#aec8e2') +
    k.path('M-47-26L-12-52L49-31L10-6Z', '#ffffff') +
    k.path('M-47-26L10-6V55L-47 34Z', 'paper') +
    k.line('M-37-11v1M-18 25v1M2 32v1M-31 16v1M-5 8v1', '#dfd4ba', 4.5) +
    k.line('M20 14v1M36-11v1M35 21v1', '#edf8ff', 4.5) +
    glint(k, t, 14, -16, 10)
  );
}

export function saturn(k, t, tone = 'coral') {
  return k.at(
    0,
    0,
    k.oval(0, 0, 55, 55, tone) +
      k.path('M-46-27Q-7-10 48-30L52-16Q1 8-53-14Z', '#ffde97', 0.66) +
      k.path('M-35 42Q3 53 38 39L44 33Q-4 41-42 32Z', '#ffe4aa', 0.68) +
      k.line('M-48-17C-143 22-17 42 56 10Q104-9 49-18', '#fff0a7', 9) +
      glint(k, t, -31, -42, 10),
    { angle: -12 + 5 * k.swing(t) }
  );
}

export function bottle(k, t) {
  return (
    box(k, 0, 12, 99, 127, 17, 'gold', 4) +
    box(k, 0, -55, 94, 32, 8, 'teal', 5) +
    rule(k, -34, -60, 57, '#9bfff2') +
    box(k, 0, 17, 99, 53, 3, 'paper') +
    k.line('M-32 28l21-22m-5 24l21-22m-4 25L22 9M12 32L32 10', 'orange', 7) +
    gloss(k, t, -28, -33, 55)
  );
}

export function cannon(k, t) {
  return (
    k.at(
      -8,
      -4,
      k.path('M-49-25L78-43L82-12L-48 18Q-78 14-74-8Q-71-23-49-25Z', 'navy') +
        box(k, 74, -30, 18, 49, 6, 'steel', 5) +
        k.line('M-43-13L56-29', '#acb4cd', 5) +
        rule(k, -56, 13, 64, 'wood', 9),
      { angle: -11 + 3 * k.swing(t) }
    ) +
    k.line('M-75 63L20 26L49 59', 'wood', 17) +
    k.oval(-11, 34, 41, 41, '#64311b') +
    k.oval(-11, 32, 39, 39, 'wood') +
    times(5, (i) => k.at(-11, 32, k.line('M0 0V-30', '#713920', 6), { angle: 72 * i })) +
    badge(k, -11, 32, 11, 'gold')
  );
}

export function ball(k, t) {
  return (
    badge(k, 0, 0, 57, 'navy') + k.oval(10, 8, 35, 34, '#22223d', 0.33) + glint(k, t, -40, -35, 12)
  );
}

export function littleBird(k, t, tone = 'wood') {
  return (
    k.line('M-9 23V52H-1M12 23V52H21', 'orange', 6) +
    k.path('M-27 2L-64-23L-58 2L-37 19Z', k.ink(tone)) +
    k.oval(-4, 3, 44, 37, tone) +
    k.oval(16, -22, 35, 32, tone) +
    k.at(-4, -2, k.oval(-20, 5, 21, 13, k.ink(tone), 0.51), { angle: 35 * k.swing(t, 3) }) +
    k.oval(23, -28, 7, 8, 'navy') +
    k.oval(21, -31, 2, 2, 'paper') +
    k.path('M47-29L70-21L47-16Z', 'gold')
  );
}
