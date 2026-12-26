import { box, times, glint, eyes } from './paint.mjs';

export function cheese(k, t) {
  return (
    k.path('M-80-9L14-57Q59-62 78-22L72 42L-78 64Z', '#dd8729') +
    k.path('M-80-11L14-59Q59-64 78-24L-79 13Z', '#ffe780') +
    k.path('M-79 13L78-24V37L-77 60Z', 'gold') +
    k.line('M-68-8L13-48', '#fff2c2', 5, 0.87) +
    [
      [-50, 31, 9, 10],
      [-18, 37, 5, 6],
      [5, 18, 14, 13],
      [37, 25, 7, 8],
      [54, 2, 9, 10],
      [-14, -9, 10, 5],
      [26, -34, 11, 6],
      [50, -28, 6, 3],
    ]
      .map(
        ([x, y, a, b]) =>
          k.oval(x, y + 2, a, b, '#ffec9e') +
          k.oval(x, y, a, b, '#de8824') +
          k.oval(x + 1, y + 1, a * 0.72, b * 0.65, '#efaa36')
      )
      .join('') +
    glint(k, t, 14, -53, 8)
  );
}

export function hat(k, t, tone = 'plum') {
  return (
    k.oval(0, 32, 84, 21, k.ink(tone)) +
    k.oval(0, 26, 84, 21, tone) +
    k.path('M-55 23L-41-44Q-38-57-23-52L6-45L34-52Q46-54 48-38L53 24Z', tone) +
    k.path('M-51-7Q0 5 52-6V14Q0 29-54 13Z', 'coral') +
    k.line('M-37-22L-34-37L-19-33', '#e1b5ef', 5) +
    box(k, 10, 7, 22, 18, 3, 'gold') +
    glint(k, t, 12, -2, 7)
  );
}

export function guitar(k, t) {
  return k.at(
    0,
    0,
    k.solid(
      'M-42-25Q-26-10-12-19L10-21Q29-15 33-50Q51-28 37-1Q31 10 47 29Q69 61 26 77Q-26 94-53 57Q-65 41-43 18Q-28 8-42-25Z',
      'coral',
      6
    ) +
      k.path('M-18-10L29-14Q4 4 22 20L40 42L19 61L-12 48Z', 'cream') +
      box(k, 0, -37, 23, 99, 4, 'wood', 3) +
      k.path('M-11-79L-17-107Q-5-115 18-100L10-78Z', 'gold') +
      times(3, (i) => k.line(k.d`M-18 ${-104 + i * 9}H15`, 'steel', 5)) +
      times(6, (i) => k.line(k.d`M-10 ${-69 + i * 11}H10`, 'navy', 2)) +
      box(k, 0, 10, 31, 9, 3, 'navy') +
      box(k, 0, 28, 31, 8, 2, 'navy') +
      box(k, 0, 49, 33, 10, 3, 'steel', 2) +
      times(4, (i) => k.line(k.d`M${-7 + 4.5 * i}-97V49`, '#ffffdf', 1.8)) +
      k.oval(34, 51, 5, 5, 'navy') +
      k.oval(23, 60, 5, 5, 'navy') +
      glint(k, t, -37, 33, 9),
    { angle: 41 + 5 * k.swing(t) }
  );
}

export function trousers(k, t) {
  return (
    k.path('M-49-75H49L64 78L8 82L0-10L-8 82L-64 78Z', 'blue') +
    k.line('M-47-65H47', 'navy', 10) +
    k.line('M-44-35Q-18-42-21-60M44-35Q18-42 21-60M-58 66l42 3M58 66l-42 3', '#afd5fc', 5) +
    k.oval(0, -65, 5, 5, 'gold') +
    glint(k, t, 0, -66, 6)
  );
}

export function paw(k, t) {
  const wiggle = k.swing(t, 2);
  return (
    k.path('M-53 40Q-31 13-32 1Q0-34 34 3L60 42Q84 86 31 79Q0 66-31 79Q-88 85-53 40Z', 'wood') +
    k.path('M-36 44Q-15 17-11 13Q7-4 22 17L43 47Q47 64 25 61Q1 55-23 61Q-48 61-36 44Z', '#ffa594') +
    times(4, (i) => {
      const high = i === 1 || i === 2;
      return k.at(
        (i - 1.5) * 39,
        high ? -49 : -17,
        k.oval(0, 0, 20, 29, 'wood') + k.oval(0, -3, 13, 16, '#ffb09c'),
        { angle: i * 18 - 27 + wiggle * 6 }
      );
    })
  );
}

export function openBox(k, t) {
  return (
    k.path('M-72-38L-28-63L74-48V51L19 72L-72 49Z', 'wood') +
    k.path('M-72-38L-28-63L74-48L19-21Z', '#754124') +
    k.path('M-72-38L19-21V72L-72 49Z', '#edac60') +
    k.path('M-71-38L-82-9L6 10L19-21Z', '#ffdc91') +
    k.path('M19-21L34 11L87-16L74-48Z', '#ffc570') +
    k.path('M-37 5L-9 10V63L-37 56Z', 'cream') +
    glint(k, t, -54, -27, 9)
  );
}

export function devil(k, t) {
  const wing = k.swing(t, 3);
  return (
    [-1, 1]
      .map((s) =>
        k.at(s * 43, 9, k.path('M-11-6Q25-43 50-28Q30-19 48-4Q29-5 34 14Q8 10-1 31Z', 'plum'), {
          sx: s,
          angle: s * wing * 13,
        })
      )
      .join('') +
    k.line('M36 36Q82 59 82 13', 'red', 6) +
    k.path('M68 13L85-4L96 19Z', 'red') +
    k.oval(0, 24, 43, 47, 'red') +
    k.path('M-48-33Q-68-60-49-81Q-39-56-20-61ZM48-33Q68-60 49-81Q39-56 20-61Z', 'wine') +
    k.oval(0, -17, 58, 51, 'coral') +
    k.at(0, -19, eyes(k, t, 21, 1)) +
    k.line('M-33-43L-11-37M34-43L12-37', '#7b2330', 5) +
    k.path('M-18 2Q0 16 21 2Q0 33-18 2Z', 'wine') +
    k.path('M-15 4L-4 7L-10 15ZM15 4L4 7L10 15Z', 'paper')
  );
}

export function bearToy(k, t) {
  const tilt = 6 * k.swing(t, 2);
  return (
    k.oval(0, 31, 45, 43, 'wood') +
    k.oval(0, 31, 32, 37, 'cream') +
    [-1, 1]
      .map(
        (s) =>
          k.oval(s * 48, 20, 16, 28, 'wood') +
          k.oval(s * 38, 58, 26, 22, 'wood') +
          k.oval(s * 38, 59, 15, 12, 'cream')
      )
      .join('') +
    k.at(
      0,
      -31,
      [-1, 1]
        .map((s) => k.oval(s * 38, -25, 19, 19, 'wood') + k.oval(s * 38, -25, 12, 12, 'cream'))
        .join('') +
        k.oval(0, 0, 53, 43, 'wood') +
        k.oval(-20, -6, 6, 7, 'navy') +
        k.oval(20, -6, 6, 7, 'navy') +
        k.oval(0, 13, 21, 15, 'cream') +
        k.oval(0, 7, 10, 7, '#6c2d23') +
        k.line('M0 10V17Q-5 24-11 18M0 17Q5 24 11 18', '#6c2d23', 3),
      { angle: tilt }
    ) +
    k.path('M-21 7L0 17L21 6V31L0 21L-21 31Z', 'red') +
    k.oval(0, 18, 8, 7, 'coral')
  );
}

export function loo(k, t) {
  return (
    box(k, -53, -28, 46, 107, 8, 'paper', 5) +
    box(k, -53, -77, 56, 11, 5, 'steel', 3) +
    box(k, -53, -67, 17, 8, 4, 'teal') +
    k.at(-19, -8, k.oval(0, -29, 14, 42, 'steel') + k.oval(3, -30, 10, 37, 'paper'), {
      angle: -12 + 3 * k.swing(t),
    }) +
    k.path('M-62 0H74Q74 38 23 48L29 72H-52Q-42 45-62 0Z', 'paper') +
    k.path('M-48 24Q-22 47 23 42L18 51Q-23 51-38 70H-48Q-39 45-48 24Z', '#d4ddea') +
    box(k, -11, 72, 91, 10, 4, 'steel', 3) +
    k.oval(8, 0, 69, 15, 'steel') +
    k.oval(8, -6, 69, 15, 'paper') +
    k.oval(10, -7, 51, 9, 'sky') +
    glint(k, t, 45, -11, 11)
  );
}

export function gender(k, t) {
  return (
    k.line(k.disc(-26, -13, 36) + 'M-26 23V78M-51 54H-1', 'plum', 13) +
    k.line(k.disc(24, 16, 36) + 'M49-10L82-48H49M82-48V-15', 'teal', 13) +
    glint(k, t, 68, -44, 8)
  );
}

export function nightAlarm(k, t) {
  const ring = 14 * k.shake(t, 0.17, 0.74, 7);
  return k.at(
    0,
    0,
    k.line('M-35 33L-51 65M35 33L51 65', 'navy', 12) +
      k.at(-42, -53, k.path('M-28 1Q-28-36 1-28Q28-28 28 1Z', 'gold'), { angle: -36 }) +
      k.at(42, -53, k.path('M-28 1Q-28-36 1-28Q28-28 28 1Z', 'gold'), { angle: 36 }) +
      k.oval(0, 0, 60, 60, 'red') +
      k.oval(0, 0, 51, 51, 'paper') +
      times(12, (i) => k.at(0, 0, k.line('M0-44v6', 'navy', 4), { angle: i * 30 })) +
      k.line('M0-36V25', 'navy', 8) +
      k.oval(0, 0, 7, 7, 'gold'),
    { angle: ring }
  );
}
