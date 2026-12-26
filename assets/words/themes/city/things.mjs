import { box, badge, times, gloss, glint, seal, heart, tick } from './paint.mjs';

export function shield(k, t, mark = '') {
  return (
    k.path('M-65-47Q-22-52 0-77Q20-52 65-47C67 21 51 49 0 78C-51 49-67 21-65-47Z', 'navy') +
    k.path('M-56-39Q-18-45 0-63Q18-45 56-39C56 10 41 45 0 65C-41 45-56 10-56-39Z', 'teal') +
    k.path('M0-63V65C-41 45-56 10-56-39Q-18-45 0-63Z', '#77dbb5', 0.5) +
    (mark || k.check(0, 0, 42, '#fffada', tick(k, t))) +
    glint(k, t, -45, -48)
  );
}

export function padlock(k, t, open = false) {
  const u = open ? tick(k, t) : 0;
  return (
    k.at(
      -18 * u,
      -15 * u,
      k.line('M-34-4V-39C-34-84 34-84 34-39V-4', 'navy', 17) +
        k.line('M-37-22V-40Q-35-59-18-67', '#a7bdda', 5),
      { angle: -15 * u }
    ) +
    box(k, 0, 27, 118, 92, 15, open ? 'teal' : 'gold', 6) +
    k.line('M-47 4Q-47-10-33-10H1', '#fff7cc', 5, 0.87) +
    k.oval(0, 19, 15, 15, 'navy') +
    k.path('M-6 28L-10 50H10L6 28Z', 'navy') +
    glint(k, t, -41, -8, 8)
  );
}

export function key(k, t, tone = 'gold') {
  return k.at(
    0,
    0,
    k.path('M-34-11H64L77 1L70 13H60V28H44V12H29V22H16V12H-34Z', '#b5712c') +
      k.path('M-34-15H64L77-3L70 9H60V24H44V8H30V18H16V8H-34Z', tone) +
      k.line('M-22-8H57', '#fff1b1', 5) +
      badge(
        k,
        -43,
        0,
        38,
        tone,
        k.oval(-10, 0, 12, 12, '#b46c26') + k.oval(-10, 1, 8, 8, 'cream')
      ) +
      glint(k, t, -57, -30),
    { angle: -30 }
  );
}

export function house(k, t, tone = 'coral') {
  return (
    box(k, 0, 20, 129, 97, 5, 'cream', 6) +
    box(k, 37, -33, 22, 57, 3, 'wood') +
    k.path('M-67-11L0-71L67-11Z', 'paper') +
    k.line('M-74-7L0-68L74-7', k.ink(tone), 17) +
    k.line('M-75-13L-1-74L73-13', tone, 16) +
    k.line('M-54-34L-6-73', '#ffffff', 4, 0.76) +
    box(k, 21, 35, 39, 69, 6, 'teal', 2) +
    k.oval(31, 35, 4, 4, 'gold') +
    box(k, -31, 20, 39, 43, 4, 'blue', 3) +
    box(k, -31, 20, 34, 37, 3, 'sky') +
    k.line('M-31 0V39M-48 18h34', 'paper', 4) +
    box(k, 21, 68, 54, 9, 3, 'wood') +
    k.oval(0, -29, 13, 13, 'teal') +
    k.oval(0, -29, 9, 9, 'sky') +
    gloss(k, t, -43, 11, 22)
  );
}

export function bag(k, t, tone = 'coral') {
  return (
    k.line('M-28-21V-48C-28-85 28-85 28-48V-21', 'wine', 9) +
    k.path('M-55-35H55L70 72H-70Z', k.ink(tone)) +
    k.path('M-57-40H55L67 66H-69Z', tone) +
    k.path('M41-40H54L68 66L49 50Z', k.ink(tone), 0.58) +
    k.line('M-44-31H33', '#fff5e3', 4, 0.75) +
    k.oval(-28, -28, 5, 5, 'wine') +
    k.oval(26, -28, 5, 5, 'wine') +
    k.at(-2, -28, k.line('M-26 0C-26 55 27 55 28 0', 'cream', 6), { angle: 2 * k.swing(t, 2) }) +
    heart(k, -3, 38, 19, 'paper')
  );
}

export function shop(k, t, sign = '') {
  return (
    box(k, 0, 10, 142, 112, 5, 'cream', 5) +
    box(k, 34, 25, 40, 81, 4, 'pine') +
    box(k, 34, 17, 29, 53, 2, 'sky') +
    box(k, -29, 17, 65, 58, 4, 'teal') +
    box(k, -29, 16, 56, 48, 3, 'sky') +
    k.oval(47, 37, 3, 3, 'gold') +
    box(k, 1, 63, 153, 13, 4, 'wood', 3) +
    box(k, 0, -49, 151, 35, 4, 'red') +
    times(7, (i) =>
      k.at((i - 3) * 22, -23, k.path('M-10-30H10L11 1Q0 21-11 1Z', i % 2 ? 'paper' : 'coral'))
    ) +
    (sign || k.at(-30, 18, seal(k, 0, 0, 19), { angle: 9 * k.swing(t) })) +
    gloss(k, t, 26, 8, 15)
  );
}

export function magnifier(k, t) {
  return (
    k.line('M25 25L70 70', 'navy', 24) +
    k.line('M30 30L67 67', 'wood', 19) +
    k.line('M42 38L62 58', '#ffcd88', 4) +
    k.line(k.disc(-10, -10, 52), 'navy', 12) +
    k.oval(-10, -10, 46, 46, '#96edff', 0.38) +
    k.line('M-45-17Q-39-41-17-44', '#f8fffc', 8, 0.88) +
    glint(k, t, -46, -46)
  );
}

export function screen(k, t, inside = '', tone = 'navy') {
  return (
    box(k, 0, 51, 39, 31, 6, 'steel') +
    box(k, 0, 65, 81, 10, 5, 'navy', 3) +
    box(k, 0, -10, 163, 116, 11, tone, 5) +
    box(k, 0, -14, 146, 91, 5, 'paper') +
    k.at(0, -14, inside) +
    k.oval(61, 40, 3, 3, 'leaf') +
    gloss(k, t, -66, -53, 90)
  );
}

export function phone(k, t, inside = '', tone = 'navy') {
  return (
    box(k, 0, 0, 96, 164, 18, tone, 5) +
    box(k, -1, -1, 84, 149, 12, 'paper') +
    box(k, -1, -68, 37, 8, 4, 'navy') +
    box(k, 0, 65, 29, 4, 2, 'navy') +
    k.at(0, 0, inside) +
    gloss(k, t, -29, -57, 58)
  );
}

export function shopClock(k, t, hour = 10) {
  return k.clock(0, 0, 70, { tone: 'blue', time: hour + 0.38 * k.swing(t) });
}

export function chart(k, t, sign = 1) {
  const grow = 0.25 + 0.75 * tick(k, t);
  return (
    box(k, 0, 3, 156, 132, 11, 'paper', 5) +
    k.line('M-58-45V46H60', '#667288', 4) +
    times(4, (i) => {
      const high = (sign === 1 ? 17 + 14 * i : 59 - 14 * i) * grow;
      return box(k, -38 + 26 * i, 42 - high / 2, 18, high, 3, sign === 1 ? 'teal' : 'coral');
    }) +
    k.arrow(-42, sign === 1 ? -6 : -42, 52, sign === 1 ? -45 : -9, {
      tone: sign === 1 ? 'leaf' : 'red',
      width: 7,
      bend: sign * 8,
      grow,
    })
  );
}

export function calculator(k, t, number = '24') {
  return (
    box(k, 0, 0, 119, 151, 17, 'navy', 5) +
    box(k, 0, -42, 98, 42, 7, '#bee9d8') +
    k.write(number, 0, -42, 25, 'pine') +
    times(4, (i) =>
      times(3, (j) => box(k, 26 * i - 39, 25 * j - 4, 19, 17, 4, i === 3 ? 'coral' : 'paper', 2))
    ) +
    k.line('M32-5h14m-7-7v14M33 21h12M34 43h10m-10 6h10', 'wine', 2.6) +
    gloss(k, t, -36, -54, 70)
  );
}

export function ring(k, t, kind = 'check') {
  return (
    badge(
      k,
      0,
      0,
      60,
      kind === 'check' ? 'leaf' : kind === 'question' ? 'blue' : 'red',
      kind === 'check'
        ? k.check(0, 1, 40, '#fffaf2', tick(k, t))
        : kind === 'question'
          ? k.write('?', 1, -2, 68, 'paper')
          : k.cross(0, 0, 39, 'paper', tick(k, t))
    ) + glint(k, t, -44, -43, 9)
  );
}

export function hot(k, t) {
  return (
    k.line('M42-28C97-47 87 30 39 23', '#e4c4a4', 17) +
    k.line('M42-31C92-47 86 28 39 20', 'paper', 12) +
    k.path('M-65-43Q-64 61-30 65H15Q53 64 54-43Z', 'paper') +
    k.path('M-61-4Q-4 8 51-4L47 10Q-4 26-59 10Z', 'coral') +
    k.oval(-5, -43, 59.5, 13, '#fff6dd') +
    k.oval(-5, -43, 51, 9, '#693223') +
    k.oval(-14, -45, 29, 3, '#9b5b33') +
    k.line('M-52-22Q-49 14-38 28', '#ffffff', 5, 0.74) +
    k.steam(-6, -46, t, { size: 31 })
  );
}

export function handle(k, t) {
  return (
    k.path(
      'M-58-62Q-48-77-35-73L-10-50Q-3-40-26-21Q-13 3 21 23Q35 2 47 10L73 36Q79 47 58 64Q34 82-20 36Q-82-18-58-62Z',
      'leaf'
    ) +
    k.line('M-49-58Q-45-64-39-61L-23-47', '#e4fdba', 5) +
    k.line('M14-39Q34-36 37-16M14-56Q51-52 54-16', 'teal', 7, tick(k, t))
  );
}

export function chat(k, t, tone = 'teal') {
  return k.at(
    0,
    0,
    k.path(
      'M-73-28Q-73-58-43-58H40Q73-58 73-25V8Q73 38 40 38H7Q-12 67-55 65Q-36 51-38 38H-45Q-73 38-73 9Z',
      tone
    ) +
      k.line('M-59-29Q-57-45-42-45H-18', '#ffffff', 5, 0.7) +
      times(3, (i) => k.oval(26 * i - 26, -8 - 5 * k.swing(t, 2, i / 6), 8, 8, 'paper'))
  );
}

export function brief(k, t) {
  return (
    k.oval(0, -1, 73, 71, 'navy') +
    k.oval(0, -3, 69, 69, 'paper') +
    times(12, (i) => k.at(0, -3, k.line('M0-59v5', 'navy', 4), { angle: i * 30 })) +
    k.at(0, -3, k.line('M0 0V-38', 'blue', 7), { angle: 85 }) +
    k.at(0, -3, k.line('M0 0V-52', 'coral', 4), { angle: 360 * t }) +
    k.oval(0, -3, 7, 7, 'navy')
  );
}

export const things = {
  espresso: (k, t) =>
    box(k, 0, 0, 134, 148, 15, 'coral', 4) +
    box(k, 0, 19, 114, 84, 7, 'navy') +
    box(k, 0, -18, 30, 27, 6, 'steel') +
    k.line('M-29-47h45', 'wine', 8) +
    k.oval(39, -45, 10, 10, 'gold') +
    box(k, 0, 59, 132, 17, 5, 'steel') +
    k.line('M0-6V26', '#aa5c30', 5, tick(k, t)) +
    k.at(0, 23, hot(k, t), { scale: 0.51 }),
  key,
  house,
  bag,
  shop,
  magnifier,
  handle,
  chat,
  shield,
  clock: shopClock,
  timer: brief,
  hot,
  padlock,
  unlocked: (k, t) => padlock(k, t, true),
  chart,
  loss: (k, t) => chart(k, t, -1),
  check: ring,
  no: (k, t) => ring(k, t, 'cross'),
  question: (k, t) => ring(k, t, 'question'),
  calculator,
  monitor: screen,
  mobile: phone,
  flag: (k, t) =>
    k.line('M-52-71V73', 'navy', 8) +
    k.path(
      k.d`M-49-65C-6-90 18 ${-33 + 9 * k.swing(t)} 71-55V32C18 ${54 + 9 * k.swing(t)}-6-3-49 21Z`,
      'red'
    ) +
    k.path(
      k.d`M-49-65C-6-90 18 ${-33 + 9 * k.swing(t)} 71-55V-12C18 ${10 + 9 * k.swing(t)}-6-46-49-22Z`,
      'paper'
    ) +
    k.oval(-52, -73, 8, 8, 'gold'),
};
