import { both, friend, panel, place, repeat } from './actors.mjs';
import { heart, star } from './props.mjs';

export const cross = (k, x, y, size, tone = 'teal') =>
  place(k, x, y, size / 70, panel(k, 0, 0, 26, 70, tone, 6) + panel(k, 0, 0, 70, 26, tone, 6));

/** Little capsule with a cap of a different colour. */
export function capsule(k, x, y, w = 92, angle = -35, tone = 'coral') {
  return place(
    k,
    x,
    y,
    w / 100,
    panel(k, 0, 3, 101, 47, '#ae786e', 24) +
      panel(k, 0, 0, 100, 46, 'paper', 23) +
      k.path('M-3-23H27A23 23 0 0 1 27 23H-3Q6 0-3-23Z', tone) +
      k.line('M-34-10H-15M12-10H28', '#fffefa', 6, 0.87),
    angle
  );
}
export function medicine(k, x, y, h = 190, tone = 'blue', label = 'cross') {
  return place(
    k,
    x,
    y,
    h / 200,
    panel(k, 0, -53, 90, 58, '#b07038', 15) +
      panel(k, 0, 19, 131, 160, 'wood', 27) +
      panel(k, 0, 22, 131, 112, 'paper', 10) +
      panel(k, 0, -82, 111, 39, tone, 11) +
      repeat(8, (i) => k.line(k.d`M${i * 12 - 42}-94v21`, '#fff9e6', 4, 0.45)) +
      k.line('M-51-27v92', '#fffefa', 7, 0.58) +
      (label === 'heart'
        ? heart(k, 0, 21, 35, 'red')
        : label === 'pill'
          ? capsule(k, 0, 21, 91, -35)
          : cross(k, 0, 21, 65, tone))
  );
}

export function ambulance(k, t, x, y, w = 340) {
  const pulse = 0.5 + 0.5 * k.swing(t, 7);
  const wheel = (px) =>
    k.at(
      px,
      59,
      k.oval(0, 0, 39, 39, 'navy') +
        k.oval(0, 0, 24, 24, 'steel') +
        k.at(0, 0, both((s) => k.oval(14 * s, 0, 5, 5, '#546480')) + k.oval(0, 0, 7, 7, 'navy'), {
          angle: 720 * t,
        })
    );
  return place(
    k,
    x,
    y,
    w / 340,
    k.oval(64, -88, 60, 55, 'glow', pulse) +
      k.burst(63, -87, 34, (t * 6) % 1, { tone: 'coral', from: -0.23, to: 0.23, count: 5 }) +
      panel(k, 63, -79, 45, 38, 'red', 12) +
      k.oval(62, -82, 16, 10, '#ffb784', pulse) +
      k.path(
        'M-166 64V-71Q-166-93-140-93H11Q32-93 32-68H83Q101-68 113-49L139-4Q168 1 168 23V62Z',
        'paper'
      ) +
      k.path('M43-53H82Q96-53 101-39L120-6H43Z', 'blue') +
      k.path('M70-53H82L56-7H44Z', '#ffffff', 0.4) +
      k.line('M28-59V43', '#dad4ce', 6) +
      k.line('M48 4H62', 'navy', 6) +
      k.line('M-159 21H162', 'coral', 13) +
      panel(k, 150, 12, 27, 17, 'gold', 6) +
      panel(k, 1, 55, 348, 18, 'navy', 6) +
      cross(k, -71, -37, 74, 'coral') +
      wheel(-102) +
      wheel(100)
  );
}

export function clinic(k, t, x, y, w = 320, pharmacy = false) {
  const slide = k.hold(t, 0.17, 0.36, 0.66, 0.86);
  const wing = pharmacy ? 'teal' : 'sky';
  const window = (px, py) =>
    k.at(
      px,
      py,
      panel(k, 0, 0, 61, 61, '#4781a7', 9) +
        panel(k, -2, -4, 52, 48, 'sky', 6) +
        k.path('M-23 13L5-27H23L-9 20H-22Z', '#fffef9', 0.32) +
        k.line('M0-24v42M-25-3h47', 'paper', 5)
    );
  return place(
    k,
    x,
    y,
    w / 340,
    k.shadow(0, 122, 186) +
      panel(k, 0, 22, 334, 192, 'paper', 16) +
      panel(k, 0, -72, 350, 28, wing, 10) +
      both((s) => window(s * 116, 53) + window(s * 116, -24)) +
      panel(k, 0, 3, 152, 239, wing, 17) +
      panel(k, 0, -113, 170, 25, pharmacy ? 'pine' : 'blue', 9) +
      panel(k, 0, -53, 124, 96, 'paper', 14) +
      cross(k, 0, -53, 76, pharmacy ? 'leaf' : 'coral') +
      panel(k, 0, 74, 108, 99, 'navy', 4) +
      both((s) =>
        k.at(
          s * (22 + 23 * slide),
          75,
          panel(k, 0, 0, 43, 94, 'steel', 5) +
            panel(k, 0, -9, 34, 64, 'blue', 3) +
            k.line(k.d`M${s * -11} 0v18`, 'paper', 5)
        )
      ) +
      panel(k, 0, 21, 131, 18, pharmacy ? 'pine' : 'blue', 6) +
      panel(k, 0, 122, 367, 16, 'navy', 6) +
      k.sparkle(24, -73, 17 * k.beat(t, 0.41, 0.61))
  );
}

export function thermometer(k, x, y, w, heat = 1, angle = -10) {
  return place(
    k,
    x,
    y,
    w / 180,
    panel(k, 0, 2, 180, 31, '#9b93b8', 16) +
      panel(k, 0, 0, 179, 28, 'paper', 14) +
      panel(k, -72, 0, 40, 28, 'steel', 14) +
      k.line('M-38 4h107', '#dad2d2', 6) +
      k.line(k.d`M-38 4h${96 * heat}`, 'red', 6) +
      repeat(9, (i) => k.line(k.d`M${10 * i - 31}-9v${i % 2 ? 3 : 6}`, 'navy', 2.4)),
    angle
  );
}
export function syringe(k, x, y, w = 285, press = 0, angle = -35) {
  return place(
    k,
    x,
    y,
    w / 300,
    k.line('M-151 0H-77', '#77828e', 4) +
      panel(k, -86, 0, 35, 22, 'teal', 4) +
      panel(k, -7, 0, 148, 65, 'steel', 8) +
      panel(k, -6, -2, 140, 51, '#d7f4ff', 6) +
      panel(k, -21 - 30 * press, 0, 103 - 60 * press, 45, 'sky', 4) +
      k.line('M-65-15h103', '#fffefa', 6, 0.67) +
      repeat(7, (i) => k.line(k.d`M${-55 + 14 * i} 24v${i % 2 ? -8 : -16}`, 'navy', 4)) +
      k.at(
        37 - 60 * press,
        0,
        panel(k, 57, 0, 110, 24, 'steel', 4) +
          panel(k, 0, 0, 17, 51, 'navy', 5) +
          panel(k, 111, 0, 16, 73, 'teal', 6)
      ) +
      panel(k, 70, 0, 17, 99, 'teal', 7),
    angle
  );
}
export function bandage(k, x, y, w = 190, angle = 0, tone = 'cream') {
  return place(
    k,
    x,
    y,
    w / 200,
    panel(k, 0, 3, 200, 65, '#bf7951', 29) +
      panel(k, 0, 0, 200, 63, tone, 29) +
      panel(k, 0, 0, 72, 48, 'paper', 9) +
      both(
        (s) =>
          repeat(3, (i) => k.oval(s * 58, 14 * i - 14, 4, 4, '#bc8658')) +
          repeat(2, (i) => k.oval(s * 78, 14 * i - 7, 4, 4, '#bc8658'))
      ),
    angle
  );
}

export function germ(k, t, x, y, r, tone = 'plum') {
  return place(
    k,
    x,
    y,
    r / 44,
    repeat(8, (i) =>
      k.at(0, 0, k.line('M0-30V-42', tone, 6) + k.oval(0, -42, 6, 6, tone), { angle: 45 * i })
    ) +
      k.oval(0, 0, 33, 33, tone) +
      k.line('M-16-13l9 5M16-13L7-8M-10 15Q0 3 10 15', '#46203f', 5) +
      k.oval(-10, -2, 4, 5, 'navy') +
      k.oval(10, -2, 4, 5, 'navy'),
    12 * k.swing(t, 2)
  );
}
export function cap(k, nurse = false) {
  return k.at(
    0,
    -69,
    (nurse
      ? k.path('M-51-30L-30-45H31L52-31L41 6H-41Z', 'paper') + cross(k, 0, -19, 32, 'coral')
      : k.path('M-79 29Q-87-41 0-31Q79-36 78 30Q17 5-79 29Z', 'teal') +
        k.line('M-56-1Q-34-20-10-19', '#c2ffdd', 7)) +
      k.line(nurse ? 'M-39 6h80' : 'M-75 29Q0 12 74 28', nurse ? '#aab3c3' : 'pine', 7)
  );
}

export function medic(k, t, x, y, h, options = {}) {
  const { nurse = false, kind = 'cat', ...rest } = options;
  return friend(k, t, kind, x, y, h, {
    coat: nurse ? 'blue' : 'teal',
    hat: cap(k, nurse),
    chest:
      k.line('M-28-111Q-28-63-4-63Q20-63 25-113', 'navy', 5) +
      k.line('M-4-63v18h24', 'navy', 5) +
      k.oval(23, -47, 10, 10, 'steel'),
    ...rest,
  });
}

export function paper(k, x, y, w, header = 'teal', mark = '', angle = 0) {
  return place(
    k,
    x,
    y,
    w / 160,
    panel(k, 4, 7, 160, 197, '#bf8c60') +
      panel(k, 0, 0, 160, 197, 'paper') +
      cross(k, -48, -65, 36, header) +
      k.line('M-15-71H56M-15-54H36', '#628094', 7) +
      k.line('M-57-25H55M-57-4H20M-57 17H56M-57 38H1', '#a6b0bd', 7) +
      k.line('M-56 67q0-16 7-5t7-7t8 3t7 2t6 3h8', 'blue', 4.5) +
      mark,
    angle
  );
}

export const pillow = (k, x, y, w, angle = 0) =>
  place(
    k,
    x,
    y,
    w / 300,
    k.path(
      'M-149-78Q-160-120-115-100Q0-116 114-102Q166-118 146-81Q161 0 144 77Q168 116 118 101Q0 116-120 101Q-163 117-149 76Q-161-3-149-78Z',
      'paper'
    ) + k.line('M-128-75l22 18M128 75l-22-18M128-75l-22 18M-128 75l22-18', '#e3c9b0', 9),
    angle
  );

export function blanket(k, t, y, tone = 'blue') {
  const breath = 5 * k.swing(t, 2);
  return k.at(
    0,
    y + breath,
    k.path('M0 25Q60-15 196 0Q340-18 480 26V230H0Z', tone) +
      k.line('M-12 44Q60 5 196 20Q340 2 490 52', '#fff6da', 11) +
      repeat(5, (i) => star(k, 58 + 88 * i, i % 2 ? 52 : 74, 17, 'cream', i * 19))
  );
}
