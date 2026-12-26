import { each, both, ball, box, rect, cream, leaf } from './brush.mjs';

const tyre = (k, t, x, y, r = 20) =>
  k.at(
    x,
    y,
    k.oval(0, 0, r, r, 'navy') +
      k.oval(0, 0, 0.6 * r, 0.6 * r, 'steel') +
      k.oval(0, 0, 0.33 * r, 0.33 * r, '#5f7397') +
      k.line(k.d`M${-0.83 * r} 0v.5M${0.83 * r} 0v.5`, cream, 3, 0.64),
    { angle: 720 * t }
  );

function car(k, t, c = 'coral') {
  return (
    k.at(
      0,
      k.swing(t, 5) * 1.6,
      k.solid(
        'M-97 28Q-98 5-80-4L-53-44Q-43-56-14-55H21Q39-54 57-15Q98-10 98 19V42Q97 48 78 48H-79Q-96 48-97 28Z',
        c,
        7
      ) +
        k.path('M-64-10L-45-39Q-44-44-37-44H18Q29-43 43-10Z', '#9cdcef') +
        k.line('M-6-44V-12', c, 7) +
        k.line('M-29-33L-39-22M10-32L3-21', cream, 5, 0.76) +
        k.line('M-34 2h13M12 2h13', k.ink(c), 4) +
        k.oval(82, 12, 10, 7, cream) +
        k.oval(-88, 11, 6, 8, 'red')
    ) +
    tyre(k, t, -58, 44) +
    tyre(k, t, 58, 44)
  );
}
function train(k, t, c = 'coral', tram = false) {
  return (
    (tram ? k.line('M-45-81H45M0-81L29-65L0-46', 'navy', 5) : '') +
    box(k, 0, 7, 194, 109, 21, c, 8) +
    each(
      3,
      (i) =>
        rect(k, -66 + 47 * i, -10, 35, 49, 7, 'sky') +
        k.at(47 * i, 0, k.line('M-56-24l-16 19', cream, 5, 0.76))
    ) +
    rect(k, 68, 1, 39, 76, 11, 'navy') +
    rect(k, 67, -12, 28, 40, 5, 'sky') +
    k.line('M-88 30H45', cream, 10, 0.89) +
    both((s) => tyre(k, t, s * 59, 59, 15)) +
    (tram ? k.line('M-96 77H96', 'navy', 6) : '')
  );
}
function tower(k, t, c = 'paper', floors = 4) {
  const step = 148 / floors;
  return (
    box(k, 0, 1, 145, 176, 6, c, 8) +
    box(k, 0, -86, 155, 15, 4, 'navy') +
    each(floors, (i) =>
      each(3, (j) =>
        k.at(
          (j - 1) * 42,
          i * step - 74 + step / 2,
          rect(k, 0, 0, 26, step - 7, 3, '#467893') +
            rect(k, 0, 0, 21, step - 12, 2, (i + j) % 3 === 1 ? 'sky' : '#ffdc84') +
            ((i + j) % 3 === 1 ? k.line('M-6 2l9-8', cream, 3, 0.8) : '')
        )
      )
    ) +
    rect(k, -1, 69, 34, 36, 4, 'navy') +
    rect(k, 0, 75, 7, 23, 2, 'steel')
  );
}
function house(k, t, c = 'coral') {
  return (
    k.at(52, -55, k.puff(0, -29, 13, t, { tone: '#ffffff' }) + rect(k, 0, 6, 24, 52, 4, 'wood')) +
    box(k, 0, 18, 151, 131, 12, 'paper', 8) +
    k.path('M-74-8V-32L0-87L74-28V-3L0-56Z', '#73402a', 0.15) +
    k.solid(
      'M-94-20Q-103-27-91-36L-10-89Q-1-96 10-89L91-36Q105-25 91-14Q84-8 71-15L0-61L-74-14Q-87-8-94-20Z',
      c,
      6
    ) +
    k.line('M-75-34L-7-80', cream, 5, 0.59) +
    box(k, 13, 38, 53, 89, 9, 'teal') +
    k.oval(1, 43, 5, 5, 'gold') +
    rect(k, -45, 17, 36, 44, 4, 'sky') +
    k.line('M-45-2V36M-62 17h34', cream, 4) +
    leaf(k, 65, 81, -96, 0.74) +
    leaf(k, 63, 80, 2, 0.78)
  );
}
function continents(k) {
  return k.path(
    'M-81-28L-62-44L-46-42L-33-61L-5-67L7-52L-17-25L-41-12L-48 12L-64 4ZM-46 15L-15 12L0 28L-22 66L-32 58ZM18-65L41-68L68-38L43-31L48-14L22-2L3-24L27-42ZM20 5L53-7L65 14L32 60L22 38L9 28Z',
    'leaf'
  );
}

export const trip = {
  car,
  taxi: (k, t) =>
    car(k, t, 'gold') +
    box(k, 0, -64, 51, 19, 6, 'navy') +
    each(4, (i) => rect(k, -21 + 13 * i, -65, 8, 7, 1, 'paper')),
  policeCar: (k, t) =>
    car(k, t, 'paper') +
    k.line('M-34 21H42', 'blue', 13) +
    box(k, 0, -62, 56, 19, 4, 'blue') +
    rect(k, 13, -63, 26, 15, 3, 'red') +
    k.oval((k.swing(t, 7) > 0 ? 1 : -1) * 15, -64, 36, 36, 'glow', 0.77),
  bus: (k, t, c = 'gold') => train(k, t, c),
  tram: (k, t, c = 'coral') => train(k, t, c, true),
  train: (k, t, c = 'blue') =>
    train(k, t, c) + k.line('M-93 76H94M-94 86H94', '#695151', 4) + k.oval(83, 42, 7, 6, cream),
  bike(k, t, c = 'teal') {
    const wheel = (x) =>
      k.at(
        x,
        32,
        k.line(k.disc(0, 0, 36), 'navy', 7) +
          k.at(0, 0, k.line('M-31 0H31M0-31V31M-23-23L23 23M23-23L-23 23', 'steel', 3), {
            angle: 720 * t,
          }) +
          k.oval(0, 0, 8, 8, 'navy')
      );
    return (
      wheel(-58) +
      wheel(58) +
      k.line('M-58 32L-27-28L-7 32ZM-27-28L37-26L-7 32M58 32L27-57', c, 8) +
      k.line('M-32-37l7 16M-48-40h30M24-57H56l-4 12', 'navy', 8) +
      k.at(-7, 32, k.oval(0, 0, 10, 10, 'steel') + k.line('M0 0L12 12h9', 'navy', 5), {
        angle: 720 * t,
      })
    );
  },
  plane: (k) =>
    k.solid(
      'M-93 7L-90-33L-73-36L-55-12L-15-16L-34-76L-14-77L31-18Q93-21 98-3Q98 18 31 16L-14 76L-33 74L-15 16L-55 12L-73 34L-90 31Z',
      'paper',
      7
    ) +
    k.path('M-93 7L-90-33L-73-36L-55-12L-56 12L-73 34L-90 31Z', 'red') +
    k.line('M68-9Q74-1 67 9M-34-73h19M-34 71h19', 'blue', 7),
  rocket: (k) =>
    k.path('M-40 5Q-69 27-66 78L-26 57H23L66 78Q70 30 39 5Z', 'red') +
    k.solid('M-36 56Q-54-45 0-91Q54-45 36 56Z', 'paper', 6) +
    k.path('M-25-57Q-18-79 0-91Q18-78 25-57Z', 'coral') +
    ball(k, 0, -5, 21, 'sky') +
    k.path('M-21 58L-12 89L0 77L11 94L22 58Z', 'gold'),
  traffic: (k, t, c = 'red') =>
    box(k, 0, 1, 92, 198, 23, 'navy', 7) +
    ['red', 'gold', 'leaf']
      .map((tone, i) =>
        k.at(
          0,
          -60 + 57 * i,
          tone === c
            ? k.oval(0, 0, 50, 43, 'glow', 0.6 + 0.3 * k.swing(t, 2)) + ball(k, 0, 0, 26, tone)
            : k.oval(0, 0, 24, 24, '#252742') + k.oval(-4, -7, 11, 6, '#535779')
        )
      )
      .join(''),
  pin: (k) =>
    k.solid('M-68-22C-73-113 72-114 68-22C66 12 41 52 0 96Q-67 29-68-22Z', 'coral', 8) +
    k.oval(-1, -24, 33, 33, 'paper'),
  parking: (k) =>
    box(k, 0, 0, 193, 166, 19, '#586b86') +
    k.line('M-29-70V69M31-70V69M-81-70H76', cream, 5) +
    both((s) =>
      k.at(
        s * 59,
        -12,
        box(k, 0, 0, 46, 87, 10, s < 0 ? 'blue' : 'coral') +
          rect(k, 0, -20, 38, 17, 5, 'sky') +
          rect(k, 0, 19, 37, 12, 4, 'navy')
      )
    ),
  map(k, t) {
    return (
      k.path('M-94-64L-31-80L27-60L93-80V66L27 83L-31 66L-94 82Z', 'paper') +
      k.path('M-31-80L27-60V83L-31 66ZM-93-64L-32-77V-43L-93-7Z', '#94d396') +
      k.path('M30-58L92-78V65L30 82Z', 'sky') +
      k.line('M-76 50L-42-21L-9 22L48-22', 'red', 6) +
      k.at(45, -25 + 6 * k.swing(t, 2), trip.pin(k), { scale: 0.38 })
    );
  },
  globe: (k, t) =>
    ball(k, 0, 0, 87, 'blue') +
    k.at(0, 0, continents(k), { angle: 12 * k.swing(t) }) +
    k.line('M-62-31Q-55-52-30-63', cream, 8, 0.77),
  country: (k, t, c = 'red') =>
    trip.map(k, t) +
    k.line('M-60-84V-18', 'navy', 7) +
    k.path('M-56-86Q-32-100-3-83V-44Q-32-60-56-46Z', 'paper') +
    k.path('M-56-66Q-32-80-3-64V-44Q-32-60-56-46Z', c),
  flag: (k, t) =>
    k.line('M-65-84V90', 'wood', 10) +
    ball(k, -65, -88, 9, 'gold') +
    k.path(
      k.d`M-62-76C-14-113 33 ${-39 + 11 * k.swing(t)} 88-68V22C40 ${41 + 10 * k.swing(t)}-12-11-62 18Z`,
      'paper'
    ) +
    k.path(
      k.d`M-62-29C-14-66 33 ${8 + 11 * k.swing(t)} 88-22V22C40 ${41 + 10 * k.swing(t)}-12-11-62 18Z`,
      'red'
    ),
  house,
  tower,
  flats: (k, t) => tower(k, t, 'cream', 6),
  city: (k, t) =>
    k.at(0, -14, tower(k, t, 'teal'), { scale: 0.77 }) +
    k.at(-57, 27, tower(k, t, 'paper', 3), { scale: 0.62 }) +
    k.at(53, 38, house(k, t), { scale: 0.56 }) +
    k.at(-4, 70, car(k, t, 'gold'), { scale: 0.31 }),
  hospital: (k, t) =>
    tower(k, t, 'paper', 3) +
    box(k, 0, -53, 73, 71, 11, 'paper') +
    k.line('M-20-54H20M0-74V-34', 'teal', 16),
  school: (k, _t) =>
    box(k, 0, 27, 191, 110, 4, '#efad5d') +
    both((s) =>
      k.at(
        s * 67,
        0,
        each(
          2,
          (i) =>
            rect(k, 0, 1 + i * 34, 38, 27, 2, 'sky') + k.line(k.d`M0 ${-11 + i * 34}v24`, cream, 4)
        )
      )
    ) +
    k.path('M-98-28L-94-48H94L98-28Z', 'blue') +
    box(k, 0, 12, 93, 146, 6, 'paper') +
    k.path('M-58-47L0-91L59-47Z', 'blue') +
    rect(k, 0, 45, 54, 67, 4, 'wood') +
    k.line('M0 13V78', cream, 4) +
    rect(k, 0, -37, 54, 49, 7, 'paper') +
    k.oval(0, -38, 22, 22, 'gold') +
    k.oval(0, -38, 16, 16, 'paper') +
    k.line('M0-48v10l10 4', 'navy', 4),
  shop: (k, t, c = 'coral') =>
    box(k, 0, 20, 161, 136, 9, 'paper') +
    rect(k, -24, 26, 89, 79, 6, 'sky') +
    rect(k, 42, 41, 38, 90, 7, 'teal') +
    k.oval(34, 42, 4, 4, 'gold') +
    k.line('M-55 37l30-34M-32 39l31-35', cream, 5, 0.8) +
    each(7, (i) =>
      k.at(
        -79 + i * 26,
        -42,
        rect(k, 0, 0, 27, 64, 10, i % 2 ? 'cream' : c) +
          k.oval(0, 22, 13.4, 13, i % 2 ? 'paper' : c)
      )
    ) +
    k.line('M-79-72h157', 'wood', 7),
  church: (k) =>
    box(k, 7, 39, 158, 103, 7, 'cream') +
    k.path('M-77-4L18-58L97-4Z', 'coral') +
    box(k, -39, 19, 64, 142, 8, 'paper') +
    k.path('M-81-40L-40-83L1-40Z', 'navy') +
    k.line('M-40-96V-78M-49-91H-31', 'wood', 5) +
    box(k, -39, 62, 32, 55, 15, 'wood') +
    rect(k, -39, -9, 21, 37, 11, 'blue') +
    rect(k, 38, 27, 32, 42, 16, 'sky'),
  castle: (k) =>
    rect(k, 0, 36, 173, 108, 5, 'steel') +
    both((s) =>
      k.at(
        s * 60,
        0,
        box(k, 0, 10, 56, 162, 6, 'steel') +
          k.path('M-34-57L0-96L34-57Z', 'red') +
          rect(k, 0, -18, 18, 35, 9, 'navy')
      )
    ) +
    rect(k, 0, 55, 49, 71, 19, 'wood') +
    k.line('M-22-21v-11M0-21v-11M22-21v-11', 'steel', 14),
  tent: (k, t, c = 'teal') =>
    k.solid('M-95 61L-5-77L52-67L98 61L31 76Z', c, 6) +
    k.path('M-95 61L-5-77L31 76Z', k.ink(c), 0.38) +
    k.path('M-65 62L-12-40L13 69Z', 'navy') +
    k.path('M-65 62L-12-40L-35 45Z', 'gold') +
    k.line('M-8-81L45 80M-4-78L-97 69', cream, 5),
  mountain: (k, _t) =>
    k.path('M-100 71L-47-51L-28-29L9-90L100 73Z', 'blue') +
    k.path('M9-90L-13 72H100Z', 'navy', 0.48) +
    k.path('M-31-23L9-90L49-20L29-32L19-21L6-42L-11-26L-18-36Z', 'paper') +
    k.path('M-100 71Q-38 15 0 55Q62 20 100 73L-1 84Z', 'leaf'),
  tree: (k, t, c = 'leaf') =>
    k.line('M0 90V-28', 'wood', 21) +
    k.line('M-4 48l-23-27M0 23l32-32', 'wood', 12) +
    k.at(
      0,
      -28,
      k.path(k.scallop(0, 0, 68, 9), c) +
        k.path('M-61 16Q-11 60 60 0Q35 63-4 55Q-46 62-61 16Z', k.ink(c), 0.26) +
        k.line('M-44-8Q-29-37-9-42', cream, 8, 0.44),
      { angle: 4 * k.swing(t) }
    ),
  palm: (k, t) =>
    k.line('M-4 85Q16 3 2-36', 'wood', 15) +
    k.at(
      2,
      -40,
      each(5, (i) =>
        k.at(0, 0, k.path('M0 4Q17-40 78-15Q43-8 0 10Z', i % 2 ? 'pine' : 'leaf'), {
          angle: 39 - i * 51,
        })
      ),
      { angle: 5 * k.swing(t, 2) }
    ) +
    ball(k, 3, -33, 13, 'orange') +
    ball(k, -13, -31, 10, 'wood'),
  umbrella: (k, t, c = 'coral') =>
    k.line('M0-74V64Q0 98 28 79L32 67', 'navy', 9) +
    k.path('M-92-9C-84-92 85-92 92-9Q69-31 42-9Q0-32-41-9Q-67-35-92-9Z', c) +
    k.path('M-41-9Q-33-65-2-71Q31-69 42-9Q0-32-41-9Z', 'gold') +
    k.line('M-68-40Q-55-53-41-55', cream, 6),
  bag: (k, t, c = 'orange') =>
    k.line('M-36-16Q-54-91 0-84Q41-89 38-16', k.ink(c), 10) +
    k.solid('M-70-34H70L89 81Q0 95-89 81Z', c, 7) +
    k.line('M-34-29Q-26 22 0 0Q26 20 36-29', cream, 7, 0.85) +
    k.star(0, 46, 21),
  backpack: (k, t, c = 'teal') =>
    k.line('M-24-58Q-25-95 0-91Q29-92 23-58', k.ink(c), 10) +
    both((s) => rect(k, s * 70, 37, 30, 74, 13, k.ink(c))) +
    box(k, 0, 7, 139, 166, 37, c, 8) +
    k.line('M-50-16Q-54-66 0-59Q50-60 50-16', cream, 5, 0.78) +
    box(k, 0, 39, 112, 72, 17, 'gold') +
    k.line('M-40 24H40', '#ad572c', 5) +
    rect(k, 19, 29, 9, 20, 4, 'cream') +
    k.star(0, -30, 20, 'gold'),
  suitcase: (k, t, c = 'blue') =>
    k.line('M-24-36V-84H24V-36', 'navy', 8) +
    both((s) => ball(k, 51 * s, 79, 11, 'navy')) +
    box(k, 0, 12, 140, 130, 23, c, 6) +
    k.line('M-45-40V64M45-40V64', 'gold', 11) +
    k.at(0, -11, box(k, 0, 0, 47, 38, 6, 'cream') + k.heart(1, -2, 13, 'red'), { angle: -14 }) +
    k.line('M-26 40H26', cream, 7),
  stairs: (k) =>
    k.path('M-91 87V50H-52V12H-13V-25H26V-61H64V-91H96V87Z', 'steel') +
    each(4, (i) => k.at(-71 + 39 * i, 49 - 37 * i, k.line('M-20 0h38', 'navy', 6))) +
    k.line('M63-90H95', 'navy', 6),
  lift: (k, t) =>
    box(k, 0, 0, 166, 188, 12, 'navy') +
    rect(k, 0, 15, 143, 142, 4, 'steel') +
    k.line('M0-54V85', 'navy', 6) +
    k.path(
      'M-32-62L-19-83L-5-62Z',
      k.blend(k.colors.steel, k.colors.leaf, k.hold(t, 0.03, 0.1, 0.42, 0.49))
    ) +
    k.path(
      'M7-83L20-62L34-83Z',
      k.blend(k.colors.steel, k.colors.coral, k.hold(t, 0.51, 0.58, 0.9, 0.97))
    ),
  road: (k) =>
    k.path(
      'M-3-96C-24-44 66-26 22 4C-6 24-108 32-89 93H40C6 45 94 18 78-19Q19-42 17-96Z',
      '#595878'
    ) + k.line('M10-68L18-49M45-28L53-17M49 10L32 22M-3 46L-20 66', cream, 6),
};
