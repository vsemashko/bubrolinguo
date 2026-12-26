import { both, card, daisy, eye, leaf, repeat } from './common.mjs';

const dark = '#482032';

// The heavy, furry bee carries pollen on both back legs. A wasp has a long joint
// between the thorax and the striped abdomen, and its legs trail behind it.
export function striped(k, t, wasp = false) {
  const sway = k.swing(t, 3);
  const flap = k.swing(t, 13);
  const wing = (far) =>
    k.at(
      2,
      -25,
      k.path('M-3 4C-51 8-128-84-83-108C-45-132-7-56 4-5Z', '#65aec9') +
        k.path('M-6-2C-53 0-115-84-81-102C-49-119-20-62-4-10Z', far ? '#c2e9f4' : '#e8fbff') +
        k.line('M-10-10Q-36-35-73-87M-34-38L-71-52M-45-51L-49-80', '#94d1e4', 3.5) +
        k.line('M-92-78Q-94-92-82-98', '#fff', 6),
      { angle: far ? 56 + 8 * flap : 11 + 12 * flap, scale: far ? 0.94 : 1 }
    );
  const rear = wasp
    ? k.path('M-158 15Q-110-49-47-17L-8-7L-10 7L-47 15Q-103 61-158 15Z', 'gold') +
      k.path(
        'M-162 15Q-145-10-128-11L-115 35ZM-101-24Q-102 5-80 32L-66 26Q-78 3-81-25ZM-58-21L-20-7L-20 11L-45 16Z',
        dark
      ) +
      k.line('M-123-7L-108-13M-76-18l8 1', '#fffac2', 5)
    : k.path('M-116-5L-151 10L-115 24Z', dark) +
      k.oval(-58, 3, 73, 58, 'gold') +
      k.path(
        'M-117-31Q-129 1-107 46Q-121 40-128 22Q-136-7-117-31ZM-88-50Q-103 12-73 59L-47 60Q-73 7-64-54ZM-31-50Q-46 6-16 51L7 29L-9-33Z',
        dark
      ) +
      k.path('M-128 12Q-71 66-6 15L-6 43Q-73 86-116 41Z', '#a34523', 0.26) +
      k.line('M-111-21L-98-33M-58-37L-45-38', '#fff4bd', 6);
  const legs = (far) =>
    ['M-8 22L-23 56L-53 76L-66 76', 'M7 25L14 56L-1 84L-15 85', 'M24 24L44 46L57 73L45 77']
      .map((way, i) =>
        k.at(
          far ? 10 : 0,
          far ? -4 : 0,
          k.line(way, far ? '#86404a' : dark, far ? 5 : 7) +
            (!wasp && i === 0
              ? k.oval(-38, 64, 16, 14, 'orange') + k.oval(-42, 60, 8, 7, 'gold')
              : ''),
          { angle: (far ? -12 : 0) + (i - 1) * 3 * sway + (wasp ? 14 : 0), sy: wasp ? 1.14 : 0.94 }
        )
      )
      .join('');
  const thorax = wasp
    ? k.oval(9, -2, 40, 44, dark) + k.line('M-10-31Q2-38 15-30M-21-19L-28-9', '#ef982b', 6)
    : k.path(
        'M-42-9Q-57-32-37-35Q-34-57-15-47Q-3-63 12-46Q36-53 38-32Q58-21 44 2Q57 21 41 26Q36 47 15 42Q-3 58-19 42Q-42 50-42 27Q-58 17-42-9Z',
        'orange'
      ) + k.line('M-33-19Q-37-32-22-29Q-17-44-5-38M-37 5L-33 10', '#ffe995', 6);
  const blink = k.beat(t, 0.46, 0.54);
  return (
    legs(true) +
    wing(true) +
    rear +
    wing(false) +
    thorax +
    legs(false) +
    k.at(
      68,
      -1,
      both((s) =>
        k.at(s * 14, -33, k.line('M0 0Q-7-29 17-49', dark, 5) + k.oval(17, -49, 7, 7, dark), {
          angle: s * 23 + 4 * sway,
        })
      ) +
        k.oval(0, 0, wasp ? 44 : 51, wasp ? 42 : 48, wasp ? dark : 'orange') +
        k.oval(1, wasp ? 3 : -5, wasp ? 37 : 47, wasp ? 34 : 42, 'gold') +
        eye(k, -6, -8, 15, blink, 3) +
        eye(k, 28, -10, 11, blink, 3) +
        k.oval(-22, 12, 10, 6, '#ef7865') +
        k.line('M3 16Q17 26 26 12', dark, 4),
      { angle: 5 * sway }
    )
  );
}

export function butterfly(k, t) {
  const spread = 0.44 + 0.56 * (0.5 + 0.5 * k.swing(t, 5));
  return (
    both((s) =>
      k.at(
        0,
        0,
        k.path('M0 0C11-84 150-158 150-67C150-25 122 1 101 13Q144 71 88 100Q43 124 6 46Z', 'navy') +
          k.path('M10 1C30-70 140-127 138-66Q139 7 11 15Z', 'coral') +
          k.path('M16 28Q119-10 102 58Q100 88 68 91Q49 93 16 28Z', 'orange') +
          k.path('M24-7Q67-83 111-80Q89-28 24-7Z', 'gold') +
          k.oval(79, 45, 19, 21, 'plum') +
          k.oval(79, 45, 11, 13, 'sky') +
          k.line('M65-80l.1.1M108-96v.1M142-46v.1M114 32v.1M49 85v.1', '#fffde0', 9),
        { sx: s * spread }
      )
    ) +
    k.oval(0, 20, 17, 58, 'navy') +
    both((s) =>
      k.at(8 * s, -33, k.line('M0 0Q4-45 32-45', dark, 5) + k.oval(33, -45, 6, 6, dark), { sx: s })
    ) +
    k.oval(0, -29, 26, 27, 'navy') +
    both((s) => eye(k, 11 * s, -27, 9, k.beat(t, 0.7, 0.76), 1))
  );
}

function ladybug(k, t) {
  const open = 45 * k.hold(t, 0.42, 0.55, 0.69, 0.8);
  const wiggle = k.swing(t, 5);
  return (
    leaf(k, 38, 276, -15, 6.1) +
    k.at(
      241,
      183 + 8 * k.swing(t, 2),
      both((s) =>
        k.at(
          0,
          0,
          repeat(3, (i) =>
            k.at(62, -31 + 54 * i, k.line('M0 0L42 9L59-10', dark, 9), {
              angle: 8 * wiggle * (i === 1 ? 1 : -1),
            })
          ),
          { sx: s }
        )
      ) +
        k.oval(0, -82, 68, 57, 'navy') +
        both((s) =>
          k.at(22 * s, -108, k.line('M0 0L20-33', dark, 6) + k.oval(22, -35, 7, 7, dark), { sx: s })
        ) +
        both((s) => eye(k, s * 28, -105, 13, k.beat(t, 0.2, 0.29), s)) +
        k.oval(0, 12, 93, 106, 'navy') +
        both((s) =>
          k.at(
            s * 4,
            -70,
            k.path('M0 3C74-14 130 102 69 168Q42 198 0 187Z', 'red') +
              k.path('M1 3C52-8 92 44 85 107Q67 168 1 174Z', 'coral') +
              k.oval(34, 43, 17, 17, dark) +
              k.oval(58, 92, 18, 18, dark) +
              k.oval(25, 139, 17, 17, dark) +
              k.line('M69 68Q66 48 53 35', '#ffded2', 7),
            { sx: s, angle: -s * open }
          )
        ),
      { angle: 20 + 2 * wiggle, scale: 0.92 }
    )
  );
}

function spider(k, t) {
  const y = 170 + 29 * k.swing(t, 2);
  return (
    k.line('M30 0L450 360M0 180H480M450 0L30 360M240 0V360', '#ffffff', 3, 0.76) +
    repeat(4, (i) =>
      k.at(
        240,
        185,
        k.line(
          'M0-61Q19-32 58-48Q43-11 75 0Q53 17 58 48Q26 38 0 62Q-20 36-58 48Q-39 12-75 0Q-38-18-58-48Q-23-32 0-61Z',
          '#fffbea',
          1.8,
          0.73
        ),
        { scale: i * 0.96 + 0.6 }
      )
    ) +
    k.line(k.d`M240 0V${y}`, '#f1ffff', 6) +
    k.at(
      240,
      y,
      both((s) =>
        k.at(
          0,
          0,
          repeat(4, (i) =>
            k.at(
              41,
              -29 + 23 * i,
              k.line(
                k.d`M0 0L${56 + 7 * i} ${-71 + 18 * i}L${110 + 7 * (i % 2)} ${-35 + 36 * i}`,
                '#432d56',
                12
              ),
              { angle: 6 * k.swing(t, 4, i / 4) }
            )
          ),
          { sx: s }
        )
      ) +
        k.oval(0, -22, 82, 75, 'plum') +
        k.path('M-47-51Q-24-73-7-55M0-58Q19-81 44-60L2-48Z', '#f0b2de') +
        k.oval(0, 22, 72, 61, 'navy') +
        both(
          (s) =>
            eye(k, s * 26, 11, 21, k.beat(t, 0.23, 0.31), 1) + k.oval(48 * s, 35, 10, 6, 'pink')
        ) +
        k.line('M-17 42Q-3 60 17 42', '#fff2d6', 5),
      { angle: 8 * k.swing(t) }
    )
  );
}

function ant(k, t) {
  const step = k.swing(t, 6);
  const x = 214 + 35 * k.swing(t);
  const legs = (far) =>
    [-1, 1]
      .map((side) =>
        k.at(
          side * 19 + (far ? 13 : -4),
          6,
          k.line('M0 1L15 41L30 65H44', far ? '#9b3440' : '#592235', far ? 7 : 9),
          { sx: side, angle: (far ? -1 : 1) * 12 * step, sy: far ? 0.86 : 1 }
        )
      )
      .join('');
  return (
    k.shadow(x, 308, 157) +
    k.at(
      x,
      231 - 4 * Math.abs(step),
      legs(true) +
        k.oval(-92, -13, 62, 47, 'wine') +
        k.line('M-139-22Q-125-49-91-46', '#e57c67', 7) +
        k.path('M-151-5Q-122 17-64 4L-42 15Q-117 66-151-5Z', '#62162d', 0.55) +
        k.oval(-9, -7, 42, 35, 'red') +
        legs(false) +
        k.at(
          34,
          -123,
          k.path('M-55-39L-25-62L53-50L48 26L21 48L-57 34Z', 'paper') +
            k.path('M-56-38L-25-62L53-50L24-26Z', '#fffefa') +
            k.path('M24-26L53-50L48 26L21 48Z', '#dfd8ec') +
            k.line('M-33-14v.1M-10 8v.1M7-2v.1M-35 19v.1M34 14v.1M39-18v.1', '#ddcbd0', 7),
          { angle: 4 * step }
        ) +
        k.line('M-15-20L-35-64L-18-92M16-15L20-75L44-78', '#752540', 8) +
        k.oval(70, -17, 53, 53, 'red') +
        k.oval(66, -21, 50, 48, 'coral') +
        k.line('M81-57L104-93L134-80M101-42L145-60L164-33', dark, 6) +
        k.oval(134, -80, 6, 6, dark) +
        k.oval(164, -33, 6, 6, dark) +
        eye(k, 85, -24, 18, k.beat(t, 0.49, 0.56), 3) +
        k.oval(61, -2, 10, 6, 'pink') +
        k.line('M85 8Q102 19 109 1', dark, 4)
    )
  );
}

export const insects = {
  pszczoła: card(
    'mint',
    (k, t) => {
      const approach = k.hold(t, 0.13, 0.34, 0.65, 0.82);
      return (
        k.line('M325 294L305 370', '#46845c', 10) +
        leaf(k, 316, 325, 193) +
        daisy(k, 321, 286, 1.8, 'paper', 13 * approach) +
        k.at(192 + 43 * approach, 172 + 21 * approach + 5 * k.swing(t, 5), striped(k, t), {
          angle: 3 + 15 * approach,
          scale: 1.04,
        })
      );
    },
    0.39,
    4300,
    0
  ),
  osa: card(
    'butter',
    (k, t) =>
      k.shadow(236, 307, 142) +
      k.at(248 + 39 * k.swing(t), 184 + 15 * k.swing(t, 2, 0.75), striped(k, t, true), {
        scale: 1.06,
        angle: -8 * k.swing(t, 3),
      }),
    0.18
  ),
  biedronka: card('sky', ladybug, 0.14, 4500, 0),
  mrówka: card('peach', ant, 0.33, 4000),
  pająk: card('lilac', spider, 0.33, 4900, 0),
  motyl: card(
    'rose',
    (k, t) =>
      leaf(k, 182, 339, -7, 2.4) +
      leaf(k, 199, 342, 216, 2.1) +
      daisy(k, 243, 310, 1.27) +
      k.at(240 + 31 * k.swing(t), 171 + 25 * k.swing(t, 2), butterfly(k, t), {
        angle: 8 * k.swing(t, 2),
        scale: 1.12,
      }),
    0.25,
    4900,
    0
  ),
};
