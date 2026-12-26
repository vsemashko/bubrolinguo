import { each, both, ball, box, rect, cream } from './brush.mjs';

export const watch =
  (hour, minute = 0, ring = false, tone = 'coral') =>
  (t, k) =>
    k.clock(0, ring ? 13 : 0, ring ? 67 : 86, {
      tone,
      hour,
      minute,
      bells: ring,
      t,
      ring: ring ? k.hold(t, 0.12, 0.29, 0.7, 0.91) : 0,
    });

/** Seven spots describe a week, so the calendar does not rely on initials. */
export function month(k, t, highlight = 'month') {
  const page =
    box(k, 0, 0, 196, 156, 15, 'paper', 7) +
    box(k, -1, -63, 194, 44, 12, 'coral', 4) +
    both((s) => box(k, 55 * s, -77, 14, 32, 7, 'steel', 3));
  const today = highlight === 'yesterday' ? 8 : highlight === 'tomorrow' ? 10 : 9;
  return (
    page +
    each(28, (i) => {
      const week = highlight === 'week' && i >= 7 && i < 14;
      const every = highlight === 'month' || highlight === 'all';
      const on = week || every || i === today;
      return k.at(
        -75 + (i % 7) * 25,
        -24 + 25 * Math.floor(i / 7),
        rect(k, 0, 0, 20, 19, 4, on ? (every ? 'teal' : 'coral') : '#e9d8c0') +
          (on
            ? k.line(
                'M-5 0L-1 5L6-5',
                cream,
                3,
                highlight === 'all'
                  ? 1
                  : 0.93 * k.ramp(t, 0.15 + 0.01 * i, 0.21 + 0.01 * i) * (1 - k.ramp(t, 0.81, 0.97))
              )
            : ''),
        { scale: on && !week && !every ? 1 + 0.18 * k.beat(t, 0.18, 0.66) : 1 }
      );
    })
  );
}
function clock(k, t, c = 'blue') {
  return k.clock(0, 0, 86, { tone: c, minute: 60 * t, hour: 9 - t });
}
function handset(k, t, c = 'leaf') {
  return k.at(
    0,
    0,
    k.path(
      'M-59-58C-81-13-28 53 24 68Q60 78 71 42Q75 29 47 15Q29 5 17 26Q-11 19-28-15Q-6-27-15-47Q-34-85-59-58Z',
      c
    ) + k.line('M-55-39Q-58-11-34 15', cream, 7, 0.72),
    { angle: 6 * k.swing(t, 5) }
  );
}

export const signs = {
  yes: (k, t, c = 'leaf') => k.check(0, 0, 91, c, 0.84 + 0.16 * k.swing(t, 2)),
  no: (k, t, c = 'red') => k.cross(0, 0, 91, c),
  plus: (k, t, c = 'teal') => k.line('M-71 0H71M0-71V71', c, 37),
  equal: (k, t, c = 'blue') => k.line('M-71-29H71M-71 30H71', c, 25),
  question: (k, t, c = 'plum') => k.question(0, 0, 81, c),
  exclaim: (k, t, c = 'red') => k.exclaim(0, 0, 82, c),
  heart: (k, t, c = 'red') =>
    k.at(0, 0, k.heart(0, 0, 82, c), { scale: 1 + 0.1 * k.beat(t, 0.25, 0.62) }),
  star: (k, t, c = 'gold') => k.star(0, 0, 94, c) + k.sparkle(48, -45, k.beat(t, 0.24, 0.61) * 18),
  next: (k, t, c = 'coral') =>
    k.arrow(-70, 4, 70, 4, { tone: c, width: 29, grow: 0.8 + 0.2 * k.swing(t) }),
  again: (k, t, c = 'blue') =>
    k.at(0, 0, k.line('M62-19A67 67 0 1 0 57 33M15-28L62-19L78-65', c, 24), {
      angle: 360 * k.ramp(t, 0.17, 0.77),
    }),
  or: (k, t, c = 'plum') =>
    k.line('M0 74V7M-65-65L0 7L65-65', c, 20) +
    k.line('M-72-16L-65-65L-16-56M16-56L65-65L72-14', c, 20),
  note: (k, t, c = 'plum') => k.note(0, 0, 78, c, true),
  words: (k, t, c = 'navy') =>
    each(3, (i) => ball(k, 61 * i - 61, -10 * k.beat(k.after(t, i * 0.1), 0.14, 0.53), 23, c)),
  sound: (k, t, c = 'blue') =>
    each(5, (i) =>
      k.at(
        -72 + 36 * i,
        0,
        rect(k, 0, 0, 22, 44 + (i % 2 ? 54 : 15) + 38 * k.swing(t, 4, i / 5), 11, c)
      )
    ),
  stop: (k, t, c = 'red') => k.line(k.disc(0, 0, 74), c, 19) + k.line('M-52-52L52 52', c, 19),
  sun: (k, t) => k.sun(0, 0, 58, t),
  moon: (k) => k.moon(0, 0, 83),
  rain: (k, t) =>
    k.cloud(0, -29, 178, 'steel') +
    each(5, (i) =>
      each(2, (j) => {
        const f = (t * 4 + j / 2 + i / 5) % 1;
        return k.at(-56 + 30 * i, 14 + 62 * f, k.line('M2-8L-4 9', 'blue', 7), {
          opacity: k.hold(f, 0, 0.19, 0.79, 1),
        });
      })
    ),
  snow: (k, t) =>
    k.at(
      0,
      0,
      each(6, (i) =>
        k.at(0, 0, k.line('M0 0V-87M0-44L23-66M0-44L-23-66', 'sky', 11), { angle: i * 60 })
      ),
      { angle: 60 * t }
    ),
  bolt: (k) => k.solid('M-4-91H64L18-15H61L-30 98L-9 14H-61Z', 'gold', 6),
  clock,
  alarm: (k, t, c) => watch(7, 0, true, c)(t, k),
  hourglass(k, t) {
    // Two pours and two half-turns return the highlights as well as the sand to their starting place.
    const phase = k.after(t, 0.25);
    const u = k.hold(phase, 0, 0.32, 0.5, 0.82);
    const down = phase < 0.5;
    const flow = k.hold(phase % 0.5, 0, 0.05, 0.25, 0.32);
    const angle = 180 * (k.ramp(phase, 0.32, 0.49) + k.ramp(phase, 0.82, 0.99));
    return k.at(
      0,
      0,
      k.path('M-56-65Q-54-20-10 0Q-53 20-56 67H56Q53 20 9 0Q55-22 56-65Z', 'paper') +
        k.at(0, down ? -2 : -2 - 59 * u, k.path('M-42-59H42Q33-14 0 0Q-33-14-42-59Z', 'gold'), {
          sy: 1 - u,
          sx: Math.sqrt(1 - u),
        }) +
        k.line(down ? 'M0 1V60' : 'M0-1V-60', 'gold', 3, flow) +
        k.at(0, down ? 2 + 59 * (1 - u) : 2, k.path('M-42 59H42Q33 14 0 0Q-33 14-42 59Z', 'gold'), {
          sy: u,
          sx: Math.sqrt(u),
        }) +
        both((s) => box(k, 0, s * 73, 138, 26, 10, 'wood')),
      { angle }
    );
  },
  month,
  week: (k, t) => month(k, t, 'week'),
  today: (k, t) => month(k, t, 'today'),
  tomorrow: (k, t) => month(k, t, 'tomorrow'),
  yesterday: (k, t) => month(k, t, 'yesterday'),
  message: (k, t, c = 'teal') =>
    k.speech(0, -10, 175, 114, signs.words(k, t, 'paper'), { tone: c, to: [-50, 81] }),
  phone: (k, t, c = 'navy') =>
    k.phone(0, 0, 192, {
      tone: c,
      screen: k.at(0, 0, handset(k, t), { scale: 0.49 }),
      angle: 5 * k.shake(t, 0.15, 0.75, 7),
    }),
  receiver: handset,
  call: (k, t, c = 'leaf') =>
    handset(k, t, c) +
    k.line('M10-82Q75-72 80-8M9-53Q50-47 50-8M9-26Q27-23 27-5', c, 10, 0.7 + 0.3 * k.swing(t, 4)),
  camera(k, t, c = 'navy') {
    return (
      box(k, 0, -49, 90, 54, 10, c) +
      box(k, 0, 6, 196, 127, 23, c, 8) +
      rect(k, 0, 0, 190, 52, 5, 'teal') +
      rect(k, 59, -32, 37, 18, 4, cream) +
      k.oval(-6, 6, 55, 55, 'steel') +
      k.oval(-6, 6, 45, 45, 'navy') +
      ball(k, -6, 6, 34, 'blue') +
      k.sparkle(56, -28, 57 * k.beat(t, 0.29, 0.52))
    );
  },
  film: (k, _t) =>
    box(k, 0, 6, 191, 139, 12, 'navy') +
    both((s) => each(6, (i) => rect(k, -73 + i * 29, s * 53 + 5, 16, 13, 3, 'paper'))) +
    rect(k, 0, 5, 157, 83, 4, 'teal') +
    k.path('M-18-22L37 5L-18 33Z', 'paper'),
  screen: (k, t, c = 'teal') =>
    box(k, 0, 0, 194, 140, 11, 'navy') +
    rect(k, 0, -2, 173, 110, 7, c) +
    both((s) => k.line(k.d`M${s * 59} 65l${s * 18} 21`, 'navy', 10)) +
    k.line('M-60-38l-13 18M-34-39l-29 34', cream, 6, 0.55),
  mic: (k, t, c = 'navy') =>
    k.line('M0 37V84M-43 84H43M-63-4C-62 73 62 73 63-4', c, 14) +
    box(k, 0, -27, 87, 126, 40, c, 6) +
    each(4, (i) => k.line(k.d`M-25 ${-63 + i * 19}h50`, 'steel', 7)) +
    k.oval(0, 16, 6, 6, 'coral', 0.66 + 0.3 * k.swing(t, 7)),
  radio: (k, t, c = 'coral') =>
    k.line('M-67-49L51-96', 'steel', 8) +
    box(k, 0, 12, 190, 133, 16, c, 9) +
    rect(k, -1, -24, 160, 29, 6, 'cream') +
    k.line(k.d`M${32 * k.swing(t)}-35v20`, 'red', 5) +
    each(5, (i) => k.line(k.d`M-69 ${5 + i * 12}h76`, 'navy', 5)) +
    ball(k, 48, 29, 25, 'steel') +
    k.line('M49 10V25', 'navy', 4),
  controller: (k, t, c = 'navy') =>
    k.solid(
      'M-77-37Q-61-65-28-49Q0-37 28-49Q61-65 77-37C94-6 109 71 76 72Q55 73 36 38H-36Q-59 80-81 70Q-110 58-77-37Z',
      c,
      8
    ) +
    k.line('M-74-6H-31M-53-27V16', 'paper', 11) +
    ball(k, 47, 5, 12, 'coral') +
    ball(k, 68, -17, 12, 'gold') +
    k.oval(0, 16, 7, 7, 'leaf', 0.6 + 0.37 * k.swing(t, 3)),
  key: (k, t, c = 'gold') =>
    k.at(
      0,
      0,
      k.line('M-31 0H82M62 3V25M38 5V21', k.ink(c), 26) +
        k.line('M-35-5H80M60-2V20M35 0V16', c, 25) +
        k.line(k.disc(-49, 0, 36), k.ink(c), 21) +
        k.line(k.disc(-51, -4, 36), c, 20) +
        k.line('M-77-14Q-72-31-54-32M-9-10H64', cream, 6, 0.81),
      { angle: -41 }
    ),
  lock: (k, t, c = 'gold') =>
    k.line('M-43-13V-41C-43-105 43-105 43-41V-14', 'navy', 17) +
    box(k, 0, 27, 141, 111, 19, c, 9) +
    k.oval(0, 17, 14, 14, 'navy') +
    k.path('M-4 14H4L11 55H-11Z', 'navy') +
    k.line('M-55 16V-6H-22', cream, 6, 0.78),
};
