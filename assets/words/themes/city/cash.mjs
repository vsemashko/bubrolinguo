import { badge, box, glint, gloss, heart, seal, tick, times } from './paint.mjs';

export function coin(k, t, mark = '1') {
  const silver = mark === '2';
  return (
    badge(k, 0, 0, 56, silver ? 'steel' : 'gold') +
    k.line(k.disc(0, 0, 43), silver ? '#82869c' : '#d2841b', 4) +
    k.oval(0, 0, 39, 39, silver ? 'gold' : '#ffe77c') +
    (mark === 'star'
      ? seal(k, 0, 0, 30, 'orange')
      : mark === 'heart'
        ? heart(k, 0, 0, 28)
        : k.write(mark, 0, 0, mark.length > 1 ? 31 : 47, '#ad591b')) +
    glint(k, t, -32, -36, 12)
  );
}

function stack(k, x, y, count, t, metal = 'gold') {
  return k.at(
    x,
    y,
    times(count, (i) => {
      const top = -11 * i;
      return k.at(
        0,
        top,
        k.path('M-32-3H32V4C31 18-31 18-32 4Z', metal === 'gold' ? '#d3831f' : '#6d7190') +
          k.path('M-32-5H32V2C31 13-31 13-32 2Z', metal) +
          k.line('M-23 0v3M-16 2v3M-8 3v3', '#fff4bd', 2.4, 0.8) +
          k.oval(0, -5, 32, 8, metal === 'gold' ? '#ffe684' : '#cbd7ed')
      );
    }) +
      k.oval(0, 6 - 11 * count, 23, 5, metal === 'gold' ? '#f4bc42' : '#a2afc4') +
      glint(k, t, -18, 6 - 11 * count, 7)
  );
}

export function cash(k, t, tone = 'leaf') {
  return (
    box(k, 0, 0, 158, 84, 6, tone, 4) +
    k.line(k.pill(0, 0, 141, 68, 6), '#edffe2', 2.8, 0.75) +
    k.path(
      'M-67-31Q-45-28-67-13ZM67-31Q45-28 67-13ZM-67 31Q-45 28-67 13ZM67 31Q45 28 67 13Z',
      '#edffe2',
      0.8
    ) +
    k.oval(0, 0, 33, 37, k.ink(tone), 0.47) +
    k.oval(0, 0, 30, 34, '#f1ffd0') +
    k.write('100', 0, 1, 25, k.ink(tone)) +
    k.oval(-49, 0, 8, 8, '#edffe2', 0.8) +
    k.oval(49, 0, 8, 8, '#edffe2', 0.8) +
    gloss(k, t, -64, -27, 126)
  );
}

export function card(k, t, tone = 'blue') {
  return (
    box(k, 0, 0, 157, 99, 13, tone, 5) +
    k.path('M-76-11Q-4 18 76-28V-3Q5 31-76 6Z', '#ffffff', 0.13) +
    box(k, -44, -10, 33, 25, 5, 'gold', 2) +
    k.line('M-60-14H-51V-22M-51-1V-7H-60M-29-14H-36V-7H-29', '#b96625', 2) +
    k.line('M-58 21h23m12 0h23m12 0h22m12 0h15M-58 33h30', '#fffbdc', 4.5, 0.9) +
    k.line('M-63-41H-8', '#cdeaff', 4, 0.65) +
    k.oval(39, -24, 13, 13, 'orange') +
    k.oval(53, -24, 13, 13, '#fff798', 0.86) +
    gloss(k, t, -55, -10, 22)
  );
}

function wallet(k, t, empty = false) {
  const rise = k.hold(t, 0.08, 0.36, 0.69, 0.94);
  return (
    box(k, -2, -5, 143, 107, 13, 'wood', 4) +
    box(k, -4, -1, 136, 104, 11, 'wine') +
    (empty
      ? ''
      : k.at(-3, -8 - 26 * rise, cash(k, t), { scale: 0.73, angle: -12 }) +
        k.at(13, -6 - 12 * rise, card(k, t), { scale: 0.64, angle: 7 })) +
    box(k, 0, 14, 146, 91, 14, 'wood', 6) +
    k.line(k.pill(0, 14, 132, 76, 9), '#ffdf95', 2, 0.8) +
    k.line('M-59-19h45', '#fff2c0', 4, 0.7) +
    box(k, 56, 11, 45, 33, 12, 'wine', 4) +
    badge(k, 49, 11, 9, 'gold')
  );
}

function pig(k, t) {
  const blink = k.beat(t, 0.67, 0.75);
  return (
    k.at(-60, 3, k.line('M0 0C-15 0-22-21-9-21C3-21-3-7-12-10Q-28-13-19-28', '#cc536c', 5), {
      angle: 16 * k.swing(t, 2),
    }) +
    k.line('M-36 33l-4 22M26 33l4 22', '#c8556c', 22) +
    k.line('M-36 31l-4 20M26 31l4 20', 'pink', 20) +
    k.oval(-1, 1, 65, 52, '#d75b6d') +
    k.oval(-4, -3, 64, 52, 'pink') +
    k.line('M-53-21Q-48-34-33-39', '#ffeae1', 6) +
    k.line('M-21-45L13-46', '#a13954', 6) +
    k.at(
      36,
      -34,
      k.path('M-20 1Q-9-29 17-28Q22-6 10 5Z', 'pink') + k.path('M-9-4Q-4-17 10-19L5-3Z', '#c4556d'),
      { angle: 10 * k.swing(t, 2) }
    ) +
    k.oval(39, -10, 5.6, 7 * (1 - 0.8 * blink), '#2d253e') +
    k.oval(38, -12, 1.9, 1.9, '#ffffff', 1 - blink) +
    k.oval(29, 3, 9, 5, '#e96572') +
    k.oval(63, 5, 18, 16, '#d2516b') +
    k.oval(61, 2, 18, 15, '#ffb4bc') +
    k.line('M57 0v4M67 0v4', '#9d3e56', 4) +
    k.line('M34 14Q41 21 47 15', '#90364d', 3)
  );
}

export function pillars(k, t, tone = 'blue') {
  return (
    box(k, 0, 9, 119, 102, 2, '#aa878b') +
    times(4, (i) =>
      k.at(
        -50 + 33 * i,
        6,
        box(k, 0, 0, 21, 92, 3, 'paper') +
          box(k, 0, -41, 28, 12, 4, 'cream', 2) +
          k.line('M-4-25V24', '#ceaba4', 3.3, 0.56) +
          box(k, 0, 42, 27, 12, 4, 'cream', 2)
      )
    ) +
    box(k, 0, 59, 142, 14, 4, 'cream', 3) +
    box(k, 0, 70, 158, 12, 5, tone, 3) +
    k.path('M-78-43L-6-82Q0-85 6-82L78-43V-34H-78Z', tone) +
    k.line('M-58-45L0-74L58-45Z', '#fff2bd', 3, 0.9) +
    badge(k, 0, -57, 13, 'gold', seal(k, 0, 0, 8, '#b56324')) +
    glint(k, t, -4, -64, 6)
  );
}

function atm(k, t, mode = 'idle') {
  const reach = mode === 'out' ? tick(k, t) : 0;
  return (
    box(k, 0, -1, 136, 151, 15, 'navy', 6) +
    box(k, 0, -1, 126, 142, 12, 'teal') +
    box(k, -15, -28, 78, 62, 7, 'navy', 3) +
    box(k, -15, -28, 65, 50, 5, '#c7f5eb') +
    k.arrow(-15, mode === 'deposit' ? -16 : -41, -15, mode === 'deposit' ? -40 : -17, {
      width: 5,
      tone: 'pine',
    }) +
    box(k, 42, -42, 25, 7, 3, 'navy') +
    box(k, 42, -26, 25, 7, 3, 'navy') +
    box(k, 42, -9, 25, 7, 3, 'navy') +
    k.path('M-51 8H12L19 27H-56Z', '#22526c') +
    k.line('M-42 14h5m8 0h5m8 0h5m8 0h5M-44 21h5m9 0h5m9 0h5m9 0h5', 'steel', 4) +
    k.oval(40, 18, 9, 9, 'leaf') +
    k.oval(37, 16, 2, 2, '#e0ffab') +
    box(k, 0, 44, 106, 16, 5, 'navy') +
    k.at(0, 43 + 14 * reach, cash(k, t), { sx: 0.6, sy: 0.37 * reach, opacity: reach }) +
    k.line('M-47 41H47', '#234157', 5)
  );
}

function terminal(k, t, status) {
  return (
    box(k, 0, 1, 107, 151, 17, 'navy', 6) +
    box(k, 0, -36, 85, 51, 7, status === 'void' ? '#ffede2' : '#cbf0e2') +
    (status === 'void'
      ? k.cross(0, -36, 20, 'red', tick(k, t))
      : k.check(0, -38, 22, 'leaf', tick(k, t))) +
    times(3, (j) =>
      k.at(
        0,
        9 + j * 16,
        times(3, (i) => box(k, 25 * i - 25, 0, 19, 10, 3, 'steel', 2))
      )
    ) +
    k.line('M-33 59h12', 'red', 8) +
    k.line('M-6 59h12', 'gold', 8) +
    k.line('M21 59h12', 'leaf', 8)
  );
}

function jar(k, t) {
  return (
    box(k, 0, 8, 117, 129, 28, 'sky', 5) +
    box(k, 0, 7, 103, 114, 21, '#c9f3f5') +
    stack(k, -15, 48, 5, t) +
    stack(k, 16, 50, 3, k.after(t, 0.3)) +
    k.line('M-42-21Q-48-23-44 24M-44 36v2', '#ffffff', 7, 0.73) +
    box(k, 0, -55, 85, 18, 5, 'steel') +
    box(k, 0, -66, 104, 21, 6, 'coral', 4) +
    k.line('M-37-70h34', '#fff7cf', 4, 0.8)
  );
}

function receipt(k, t, total = '42') {
  return (
    k.path('M-51-76H51V76' + 'l-8.5-7l-8.5 7'.repeat(6) + 'Z', 'paper') +
    k.line('M-35-56H14', '#748099', 9) +
    k.line('M-35-34H4M21-34H35M-35-21H-4M18-21H35M-35-8H6M25-8H35', '#bab3ad', 5.5) +
    k.line('M-35 5H35', '#a86b5c', 2.6) +
    k.write(total, 7, 24, 23, 'navy') +
    k.line('M-32 47v9M-21 47v9M-14 47v9M-6 47v9M6 47v9M12 47v9M25 47v9M30 47v9', 'navy', 3) +
    k.line('M-27 47v9M0 47v9M18 47v9', 'navy', 5) +
    k.line('M-21 39h55', 'coral', 3.5, tick(k, t))
  );
}

function percent(k, t) {
  return (
    k.line('M-37 47L37-47', '#b55025', 20) +
    k.line('M-40 42L34-52', 'gold', 18) +
    badge(k, -34, -35, 26, 'gold', k.oval(0, 0, 11, 11, '#cc7730')) +
    badge(k, 34, 32, 26, 'gold', k.oval(0, 0, 11, 11, '#cc7730')) +
    glint(k, t, 33, -47)
  );
}

function cashbag(k, t) {
  return (
    k.path('M-18-43L-35-77Q-21-72-9-77Q7-81 17-74Q25-72 35-77L15-42Z', 'orange') +
    k.path(
      'M-15-45C-30-34-75 7-64 44C-59 70-32 73 0 70C42 74 68 64 66 40C68 10 36-32 16-45Z',
      'gold'
    ) +
    k.line('M-47 11Q-43-4-31-16', '#fff6ae', 7) +
    k.line('M-22-45H23M18-44L37-32M13-43L24-23', 'wine', 7) +
    k.oval(1, 16, 30, 30, '#d78220') +
    k.oval(1, 13, 28, 28, '#ffeb8c') +
    seal(k, 1, 13, 20, '#db841c') +
    glint(k, t, -19, -7, 8)
  );
}

function briefcase(k, t, tone = 'wood') {
  return (
    k.line('M-28-42V-64H28V-42', 'navy', 12) +
    box(k, 0, 4, 152, 112, 14, tone, 6) +
    k.path('M-75-26H75V3Q0 41-75 4Z', k.ink(tone), 0.45) +
    box(k, 0, -19, 153, 59, 14, tone, 3) +
    k.line('M-60-35h59', '#fff0ba', 5, 0.68) +
    [-42, 42]
      .map((x) => box(k, x, 2, 18, 31, 5, 'gold', 3) + k.oval(x - 1, 8, 3, 3, '#996229'))
      .join('') +
    glint(k, t, 44, -7, 9)
  );
}

export const funds = {
  coin,
  cash,
  card,
  wallet,
  emptyWallet: (k, t) => wallet(k, t, true),
  pig,
  bank: pillars,
  atm,
  terminal,
  jar,
  receipt,
  percent,
  cashbag,
  briefcase,
  stack: (k, t, count = 5) => stack(k, 0, 29, count, t),
  savings: (k, t) =>
    stack(k, -27, 23, 7, t) +
    stack(k, 21, 37, 4, k.after(t, 0.31)) +
    k.at(-25, 38, coin(k, t, 'star'), { scale: 0.49 }),
  bills: (k, t) =>
    k.at(0, -11, cash(k, t, 'blue'), { angle: -14 }) +
    k.at(0, 4, cash(k, t), { angle: 4 }) +
    box(k, 8, 0, 30, 106, 4, 'cream', 2) +
    k.line('M1-37v74', '#d8885b', 3),
  payIn: (k, t) => atm(k, t, 'deposit'),
};
