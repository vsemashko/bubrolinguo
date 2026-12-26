import { both, panel, place, repeat } from './actors.mjs';
import { star } from './props.mjs';

export function umbrella(k, x, y, w = 190, tone = 'coral', angle = 0) {
  return place(
    k,
    x,
    y,
    w / 210,
    k.line('M0-108V69Q0 101-26 94Q-41 91-41 75', '#62374b', 9) +
      k.path('M-105-9C-93-119 91-122 105-9Q76-37 47-8Q18-37-4-9Q-25-37-51-8Q-75-37-105-9Z', tone) +
      k.path(
        'M-51-8Q-44-78 0-91Q-25-83-4-9Q-25-37-51-8M47-8Q40-71 0-91Q75-75 105-9Q76-37 47-8Z',
        '#ffeeba',
        0.51
      ) +
      k.line('M-79-49Q-67-68-46-76', '#ffffff', 6, 0.83),
    angle
  );
}
export function lock(k, x, y, w = 100, open = 0, tone = 'gold') {
  return place(
    k,
    x,
    y,
    w / 100,
    k.at(
      29,
      -17,
      k.line('M0 13V-22C0-61-59-61-59-22V8', 'navy', 15) +
        k.line('M-4-22C-4-49-51-53-57-25', 'steel', 5),
      { angle: 56 * open }
    ) +
      panel(k, 0, 20, 100, 81, tone, 15) +
      k.oval(0, 12, 12, 12, 'navy') +
      k.line('M0 15V37', 'navy', 10) +
      k.line('M-38-6H-12', '#fffefa', 6, 0.78)
  );
}
export function key(k, x, y, w = 120, angle = 0, tone = 'gold') {
  return place(
    k,
    x,
    y,
    w / 120,
    k.line('M-15 0H51M36 5V20M53 4V14', tone, 15) +
      k.line(k.disc(-36, 0, 23), tone, 14) +
      k.line('M-52-7Q-46-19-33-19', '#fff7db', 4),
    angle
  );
}

export function stool(k, x, y, w, tone = 'wood') {
  return place(
    k,
    x,
    y,
    w / 132,
    both((s) => k.line(k.d`M${s * 41}-88L${s * 50} 0`, tone, 17)) +
      panel(k, 0, -94, 132, 27, tone) +
      k.line('M-50-99H35', '#fff4ba', 5, 0.54)
  );
}

export function cake(k, x, y, w = 182, flame = 1) {
  return place(
    k,
    x,
    y,
    w / 170,
    k.oval(0, 52, 98, 17, 'steel') +
      k.oval(0, 47, 98, 15, 'paper') +
      panel(k, 0, 9, 159, 78, 'wood', 12) +
      k.line('M-74 13H74', 'cream', 10) +
      k.path(
        'M-80-25C-88-60 69-64 80-26V-8Q63 3 55-16Q48-26 38-9Q30 15 16-9Q3-29-9-8Q-16 7-30-9Q-40-29-52-13Q-70 4-80-6Z',
        'pink'
      ) +
      [-45, 0, 45]
        .map((px, i) =>
          k.at(
            px,
            -51,
            panel(k, 0, 0, 13, 39, i === 1 ? 'teal' : 'coral', 4) +
              k.at(
                0,
                -29,
                k.path('M0-18Q-23 13 0 12Q18 13 0-18Z', 'gold') + k.oval(0, 5, 4, 7, 'paper'),
                { scale: flame }
              )
          )
        )
        .join('')
  );
}

export function donut(k, x, y, w = 110, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 120,
    k.line(k.disc(0, 2, 39), 'wood', 45) +
      k.line(k.disc(0, -4, 39), 'gold', 41) +
      k.line(k.disc(0, -8, 39), 'pink', 33) +
      k.line('M-38-8l5 8M4-47l-6 7M-19 23l7 6M30 14l-7 5M34-31l8 5', 'paper', 5) +
      k.line('M-24-38l9-1M-35 12l8-5M8 28l4 4M39-1l6-3M13-43l9-2', 'red', 5),
    angle
  );
}

export function speechDots(k, t, x, y, size = 1, tone = 'navy') {
  return place(
    k,
    x,
    y,
    size,
    repeat(3, (i) => k.oval(25 * i - 25, 5 * k.swing(t, 3, -i * 0.16), 8, 8, tone))
  );
}

export function radio(k, t, x, y, w = 172, loud = 0) {
  return place(
    k,
    x,
    y,
    w / 174,
    k.line('M29-33L84-108', 'navy', 5) +
      k.oval(85, -109, 6, 6, 'navy') +
      panel(k, 0, 0, 174, 113, 'wood', 17) +
      panel(k, 0, -3, 167, 105, 'orange', 16) +
      k.oval(-32, -2, 41, 41, '#844232') +
      k.oval(-32, -2, 36, 36, 'navy') +
      k.oval(-32, -2, 24 + loud * k.swing(t, 7), 24 + loud * k.swing(t, 7), '#67769c') +
      k.oval(-32, -2, 13, 13, 'navy') +
      panel(k, 43, -23, 54, 23, 'cream', 6) +
      k.line('M38-32V-15', 'red', 4) +
      both(
        (s) => k.oval(44 + s * 17, 17, 14, 14, 'navy') + k.oval(41 + s * 17, 14, 10, 10, 'steel')
      )
  );
}

export function light(k, x, y, w = 120, on = 1) {
  return place(
    k,
    x,
    y,
    w / 120,
    k.oval(0, -18, 111, 113, 'glow', on) +
      k.path(
        'M-26 34C-25 16-58 13-57-28C-55-104 55-104 57-28C58 12 27 18 26 34Z',
        on > 0.3 ? 'gold' : 'steel'
      ) +
      k.line('M-35-35Q-33-54-16-58', '#fffdf0', 9) +
      k.line('M-8 26L-15-12L0-4L15-12L8 26', '#965634', 6) +
      panel(k, 0, 50, 59, 39, 'navy') +
      k.line('M-22 41H22M-22 54H22', 'steel', 6) +
      repeat(7, (i) => k.at(0, -25, k.line('M0-72V-92', 'orange', 7, on), { angle: (i - 3) * 34 }))
  );
}

export function speaker(k, x, y, h = 180, boom = 0) {
  return place(
    k,
    x,
    y,
    h / 185,
    panel(k, 1, 1, 132, 187, 'navy', 18) +
      panel(k, 0, 0, 115, 171, '#20283c', 14) +
      k.oval(0, -49, 27, 27, 'steel') +
      k.oval(0, -49, 17, 17, 'navy') +
      k.at(
        0,
        30,
        k.oval(0, 0, 45, 45, 'gold') +
          k.oval(0, 0, 39, 39, '#5e537a') +
          k.oval(0, 0, 18, 18, 'navy') +
          k.oval(-4, -5, 9, 7, '#61749a'),
        { scale: 1 + 0.07 * boom }
      )
  );
}
export function theatre(k, t, open = 1) {
  return (
    both((s) =>
      k.at(
        s > 0 ? 480 : 0,
        0,
        k.path('M0 0H194Q181 132 46 198Q87 277 87 360H0Z', 'wine') +
          k.path('M8 0H141Q122 113 29 193Q61 275 54 360H8Z', 'red') +
          k.line('M13 176L55 187', 'gold', 11),
        { sx: -s * (1.34 - 0.7 * open) }
      )
    ) + k.path('M0 0H480Q445 58 322 23Q230 67 140 23Q28 54 0 0Z', 'red')
  );
}

export function bowl(k, x, y, w = 160, tone = 'teal', fill = 'orange') {
  return place(
    k,
    x,
    y,
    w / 160,
    k.path('M-80-22H80Q62 44 0 39Q-66 44-80-22Z', tone) +
      k.oval(0, -22, 80, 17, 'paper') +
      k.oval(0, -19, 71, 12, fill) +
      k.line('M-59-2Q-53 11-43 13', '#fffefa', 6, 0.73)
  );
}

export function crown(k, x, y, w = 112, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 112,
    k.path('M-45 31L-56-26L-22-9L0-40L24-7L56-30L46 31Z', 'gold') +
      panel(k, 0, 28, 97, 15, 'orange', 5) +
      k.oval(0, 3, 10, 12, 'red') +
      both((s) => k.oval(s * 33, 6, 7, 8, 'teal')),
    angle
  );
}
export const balloon = (k, x, y, r = 45, tone = 'coral', angle = 0) =>
  place(
    k,
    x,
    y,
    r / 45,
    k.line('M0 54Q19 82-2 119Q-13 144 7 162', '#fffbe7', 4) +
      k.oval(0, -2, 45, 56, tone) +
      k.path('M0 41L-9 63H9Z', tone) +
      k.line('M-28-15Q-27-33-12-38', '#fffcdf', 8, 0.79),
    angle
  );
export function noteCard(k, x, y, w = 120, tone = 'paper', angle = 0, stamp = '') {
  return place(
    k,
    x,
    y,
    w / 125,
    panel(k, 4, 4, 125, 155, '#ab755e', 11) +
      panel(k, 0, 0, 125, 155, tone, 11) +
      k.line('M-43-48H41M-43-24H27M-43 0H39M-43 23H-4', '#9c949a', 7) +
      k.line('M-42 51l6-12l6 10l10-17l8 13h8', 'blue', 4) +
      stamp,
    angle
  );
}
export function trophy(k, x, y, h = 180) {
  return place(
    k,
    x,
    y,
    h / 170,
    both((s) => k.at(0, 0, k.line('M48-56Q99-73 83-27Q73 1 43 2', 'orange', 13), { sx: s })) +
      panel(k, 0, 38, 28, 64, 'orange') +
      k.path('M-66-78H66Q62 26 0 26Q-62 26-66-78Z', 'gold') +
      k.line('M-49-54Q-45-27-34-18', '#fffade', 9) +
      star(k, 6, -34, 29, 'orange') +
      panel(k, 0, 61, 83, 21, 'gold', 8) +
      panel(k, 0, 78, 112, 25, 'navy', 6) +
      panel(k, 0, 78, 63, 12, 'gold', 3)
  );
}
export function tinyHouse(k, x, y, w = 170, tone = 'coral', lit = 'sky') {
  return place(
    k,
    x,
    y,
    w / 170,
    panel(k, 53, -53, 22, 57, 'wood', 4) +
      k.path('M-71 61V-11L0-67L71-11V61Z', 'cream') +
      k.path('M-92-9L0-83L92-9L81 3L0-58L-82 3Z', tone) +
      panel(k, -23, 29, 39, 69, 'teal', 6) +
      k.oval(-10, 30, 4, 4, 'gold') +
      panel(k, 29, 13, 44, 43, 'navy', 5) +
      panel(k, 29, 13, 35, 34, lit, 3) +
      k.line('M29-4V29M11 13H46', 'paper', 4) +
      panel(k, 0, 65, 161, 10, 'wood', 3)
  );
}

export function frame(k, x, y, w, image, angle = 0, tone = 'paper') {
  return place(
    k,
    x,
    y,
    w / 150,
    panel(k, 1, 4, 150, 146, '#bc8b76', 9) +
      panel(k, 0, 0, 150, 146, tone, 8) +
      panel(k, 0, -9, 127, 109, 'sky', 3) +
      k.at(0, -5, image),
    angle
  );
}

export function twoDots(k, x, y, r = 18) {
  return k.oval(x, y, r, r, 'teal') + k.check(x, y, r * 0.67, '#fffada');
}
