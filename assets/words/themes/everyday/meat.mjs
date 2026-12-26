import { scene, relief, repeat, leaf } from './stage.mjs';
import { plate, pan, bowl } from './kitchen.mjs';
import { lemon } from './produce.mjs';

export function salami(k, x, y, r, angle = 0) {
  return k.at(
    x,
    y,
    k.oval(0, 4, 43, 40, 'wine') +
      k.oval(0, 0, 43, 39, '#ffd9b6') +
      k.oval(0, -1, 38, 34, '#c64442') +
      k.line('M-8-21h.1M7-5l4 2M-22 8h1M19 11v3M-4 21l3-1M17-20v1M-19-9l2 1', '#ffccae', 8) +
      k.line('M-29-1v1M2 7v1M4-16v1M28-6h.1', '#752b32', 4),
    { angle, scale: r / 43 }
  );
}

function coldCuts(k, t) {
  const turn = k.swing(t, 2);
  return (
    k.shadow(237, 302, 181) +
    k.at(
      241,
      201,
      relief(k, k.pill(0, 0, 376, 187, 57), 'wood', 12) +
        k.line('M-143-72h231M-158 55H-85M36 73H127', '#ffc679', 5, 0.65) +
        leaf(k, -62, -22, 222, 1.3) +
        leaf(k, -53, -23, 273, 1.35) +
        repeat(3, (i) =>
          k.at(
            60 + 44 * i,
            -24,
            k.path('M-32-53L25-47C41-37 34 49 12 55L-26 49Q-43 40-32-53Z', '#ac3739') +
              k.path('M-33-52Q-6-69 24-47L18 36Q-12 23-25 46Z', 'pink') +
              k.oval(-4, 39, 23, 11, 'wine') +
              k.line('M-22-45L-17 26', '#ffdaca', 7),
            { angle: 18 }
          )
        ) +
        repeat(5, (i) => salami(k, -128 + i * 43, 9 + i * 9, 48, 16 * i)) +
        k.at(87 + turn * 6, 42, leaf(k, 0, 0, 7, 0.86) + leaf(k, 0, 0, 66, 0.6)),
      { angle: -5 + 1.3 * turn }
    ) +
    k.at(
      183 - 38 * k.beat(t, 0.16, 0.74),
      163 - 64 * k.beat(t, 0.16, 0.74),
      salami(k, 0, 0, 50, 62) + k.line('M7-9L105-119M2-16L97-125', 'steel', 8),
      { angle: -5 * k.swing(t) }
    )
  );
}

/** A bone with two rounded knuckles. */
const bone = (k, x, y, angle) =>
  k.at(
    x,
    y,
    k.line('M0 5H108', '#e5c4a4', 32) +
      k.line('M0 0H107', '#fff3d8', 30) +
      k.oval(112, -14, 21, 21, 'paper') +
      k.oval(112, 14, 21, 21, 'paper') +
      k.line('M103-22l6-3', '#ffffff', 5),
    { angle }
  );

function ham(k, t) {
  const slide = k.hold(t, 0.12, 0.46, 0.69, 1);
  return (
    plate(k, 240, 279, 210, 'leaf') +
    k.at(
      216,
      189,
      bone(k, 31, -31, -35) +
        relief(
          k,
          'M-45-83Q33-74 66-110Q115-97 112-31C88-15 80 59 20 85Q-46 121-83 70Z',
          '#99402d',
          10
        ) +
        k.line('M12-64l60 60M-6-31l54 52M15 27l56-88M47 40l43-82', '#dc844d', 8) +
        k.oval(-49, 3, 87, 98, 'wine') +
        k.oval(-55, 0, 81, 91, 'cream') +
        k.oval(-57, 1, 71, 79, 'pink') +
        k.path(
          'M-112-2Q-101-45-56-51Q-7-40-8 7Q-16 44-50 47Q-72 72-101 40Q-115 30-112-2Z',
          '#dd696b'
        ) +
        k.line(
          'M-42-34Q-57-9-25-3M-93 29Q-74 5-54 15M-90-22l-5 8M-73 37l10 2M-34 25l5 4',
          '#ffbbb5',
          5,
          0.83
        ) +
        k.line('M-109-21Q-91-55-63-55M-38 38l4-8', '#ffa9ab', 8),
      { angle: -5 * k.swing(t) }
    ) +
    k.at(
      250 + 62 * slide,
      222 + 36 * slide,
      k.oval(0, 7, 80, 40, '#8e3233') +
        k.oval(0, 0, 80, 40, 'cream') +
        k.oval(0, 0, 72, 33, 'pink') +
        k.oval(-8, 2, 47, 19, '#e1747b') +
        k.line('M-46 4l9-7M-19 9h8M14-7l9 1', '#ffcabb', 5, 0.81),
      { angle: -9, sy: 0.6 + 0.4 * slide }
    ) +
    leaf(k, 319, 279, 15, 1.1)
  );
}

function animal(k, x, y, pig, t) {
  const shade = pig ? '#bd6278' : '#7b463e';
  const face = pig ? 'pink' : 'paper';
  const blink = k.beat(t, 0.65, 0.74);
  const horn = k.path('M-5-4Q10-4 24-24Q33 3 8 15Z', 'gold');
  const ear = pig ? 'M-12-2Q5-27 21-19L22 11Q12 23-12-2Z' : 'M-6 2Q14-20 35 0Q15 23-6 2Z';
  return k.at(
    x,
    y,
    k.oval(1, 4, 79, 79, '#674045', 0.17) +
      k.oval(0, 0, 79, 79, '#fff7dd') +
      [-1, 1]
        .map((s) =>
          k.at(
            s * 38,
            -30,
            (pig ? '' : k.at(-9, -7, horn)) +
              k.at(
                0,
                1,
                k.path(ear, shade) +
                  k.path(pig ? 'M2-8L13-15L17 2Z' : 'M10 1Q18-8 25 0Q15 11 10 1Z', 'pink'),
                { angle: 6 * k.swing(t, 2, s / 4) }
              ),
            { sx: s }
          )
        )
        .join('') +
      k.oval(0, 7, 51, 55, shade) +
      k.oval(0, 3, 51, 54, face) +
      (pig
        ? ''
        : k.path('M-48-13Q-40-54-12-48Q3-15-15-1Q-32 19-48-13Z', 'navy') +
          k.path('M19-46Q36-41 47-17Q21 4 19-46Z', 'navy')) +
      [-1, 1]
        .map((s) =>
          k.at(
            24 * s,
            -6,
            k.oval(0, 0, 10, 12, 'paper') +
              k.oval(0, 0, 7, 9, '#432432') +
              k.oval(-2, -3, 3, 3, '#ffffff'),
            { sy: 1 - 0.8 * blink }
          )
        )
        .join('') +
      k.oval(0, 29, pig ? 29 : 41, pig ? 21 : 23, pig ? '#df6e83' : '#efaa8d') +
      k.line(
        pig ? 'M-10 23v10M10 23v10' : 'M-17 21l4 4M17 21l-4 4M-6 38q6 5 12 0',
        shade,
        pig ? 8 : 5
      ),
    { scale: 0.87, angle: 5 * k.swing(t) }
  );
}

export function beef(k, x, y, scale = 1, angle = 0, cooked = false) {
  return k.at(
    x,
    y,
    relief(
      k,
      'M-146-2C-108-109 25-98 83-63C182-8 145 77 79 82C-25 91-25 12-84 51Q-169 76-146-2Z',
      cooked ? '#854026' : '#b23537',
      17
    ) +
      k.path(
        'M-145-12C-100-111 17-92 79-64C169-26 153 67 69 75C9 76-10 17-60 32Q-156 77-145-12Z',
        'cream'
      ) +
      k.path(
        'M-131-10C-103-85 16-83 73-54C150-25 142 44 82 59C25 74-11 0-68 20Q-147 59-131-10Z',
        cooked ? 'wood' : 'red'
      ) +
      (cooked
        ? k.line(
            'M-43-59L-95 21M-4-60L-56 8M28-52L-15 8M63-48L11 21M97-25L42 42M118-5L78 48',
            '#79381b',
            9
          )
        : k.line(
            'M-118 19Q-54-32-60-61M-71-14Q-6-26 1-66M4 13Q32-4 63-4T109-34M74 53Q51 11 67 0',
            '#ffb0a1',
            7
          )),
    { angle, scale }
  );
}

function chop(k, t) {
  const outer =
    'M-121-46C-77-107 30-117 88-65Q108-48 109-8Q114 16 153 38L142 55Q89 41 63 48Q26 91-25 91C-109 103-160 24-121-46Z';
  return (
    plate(k, 232, 264, 210, 'teal') +
    k.at(
      213,
      184,
      k.solid(outer, '#bb5c4d', 12) +
        k.path(
          'M-114-46C-62-109 44-102 90-52Q123-9 93 9Q71 22 52 46C-8 133-177 66-114-46Z',
          'cream'
        ) +
        k.path('M-98-44Q-41-95 40-68C107-49 90 8 48 41Q5 85-54 62Q-130 42-98-44Z', 'pink') +
        k.path('M-86-27Q-42-69 25-53Q72-35 45 4Q-4-22-75 7Z', '#de6772') +
        k.path('M-6 27Q16 14 43 23Q-2 77-56 44Z', '#dd6f76') +
        k.line('M-73 25Q-26 6 55 18M-19-60Q-10-28-30 1M-24-25L-51-31M13 21l-10 27', '#ffe7cb', 6) +
        k.path('M92-38Q113 26 184 18Q210 16 208 39Q199 60 167 49Q88 53 73 0Z', 'cream') +
        k.line('M95-7Q119 37 178 31', '#fffef6', 7),
      { angle: -4 + 3 * k.swing(t) }
    ) +
    leaf(k, 269, 275, 6, 1.34) +
    leaf(k, 278, 273, -20, 1.19) +
    animal(k, 374, 83, true, t)
  );
}

function bacon(k, t) {
  return (
    pan(
      k,
      195,
      223,
      0.94,
      -8,
      [-1, 0, 1]
        .map((i) =>
          k.at(
            0,
            i * 32 - 8,
            k.path(
              'M-128-15Q-108-34-72-16T-3-17T60-21T126-17V8Q97 25 61 10T-3 10T-68 12T-128 8Z',
              'wine'
            ) +
              k.path(
                'M-128-16Q-108-35-72-17T-3-18T60-22T126-18V2Q96 17 61 3T-3 4T-68 6T-128 2Z',
                'coral'
              ) +
              k.line('M-127-10Q-105-24-72-9T-3-10T60-15T125-9', '#ffdeba', 8),
            { angle: 1 + 3 * k.swing(t, 3, i / 5), sx: 0.92, sy: 0.82 + 0.1 * k.swing(t, 3, i / 4) }
          )
        )
        .join('')
    ) +
    k.steam(196, 125, t, { size: 60 }) +
    repeat(7, (i) => {
      const phase = k.after(t, i / 7);
      return k.oval(
        96 + 31 * i,
        143 - 40 * k.swing(phase, 1),
        3.7,
        4.4,
        'gold',
        k.beat(phase, 0, 0.5)
      );
    })
  );
}

function salmon(k, t) {
  const slice = (x, y, n) =>
    k.at(
      x,
      y,
      relief(k, 'M-130 19L-117-25L37-64Q78-70 123-27V24Q46 60-130 58Z', 'navy', 10) +
        k.path('M-130 19L-117-25L37-64Q78-70 123-27V16Q46 52-130 51Z', '#ee7964') +
        k.path('M-130 19L-117-25L37-64Q78-70 123-27Q35 13-130 19Z', '#ff996e') +
        repeat(5, (i) =>
          k.at(-103 + 44 * i, -24 - 7 * i, k.line('M0 0l19 32l-7 36', '#ffdac6', 6))
        ) +
        k.line('M-117-21L27-57', '#ffe2d0', 6),
      { angle: n }
    );
  return (
    plate(k, 237, 259, 209, 'teal') +
    slice(195, 153, -11) +
    slice(249, 231, 3) +
    lemon(k, 353, 128 - 15 * k.beat(t, 0.2, 0.65), 0.81, 10 * k.swing(t)) +
    leaf(k, 339, 254, -21, 1.2) +
    leaf(k, 339, 254, 16, 1.2) +
    k.sparkle(99, 129, 15 * k.beat(t, 0.49, 0.77))
  );
}

export function herring(k, x, y, scale, angle, tail = 0) {
  return k.at(
    x,
    y,
    k.at(-92, 0, k.path('M11 0Q-24-27-63-46Q-45-1-63 49Q-27 32 11 0Z', 'navy'), { angle: tail }) +
      k.path('M-33-31Q-59-54-17-66L21-33ZM-30 17Q-55 43-25 60L23 24Z', 'blue') +
      relief(k, 'M-106-1C-44-78 102-56 146 0Q72 100-106-1Z', 'steel', 6) +
      k.path('M-106-1C-44-78 102-56 146 0Q76-21 56-14Q-14-26-106-1Z', '#39799b') +
      repeat(7, (i) =>
        k.at(i * 18 - 59, -1 - k.swing(i / 14) * 12, k.line('M-6 0Q-9 12 3 12', '#8d9cae', 3))
      ) +
      k.line('M69-30Q32-2 73 41', '#688499', 5) +
      k.oval(100, -6, 16, 16, 'paper') +
      k.oval(103, -5, 11, 11, '#17243c') +
      k.oval(99, -8, 3.8, 4, '#ffffff') +
      k.path('M6-4Q-4 30-42 28Q-35 3 6-4Z', 'blue') +
      k.line('M124 11l10 1', '#526888', 4),
    { angle, scale }
  );
}

export const pictures = {
  wędlina: scene('mint', coldCuts),
  wołowina: scene(
    'lilac',
    (k, t) =>
      plate(k, 229, 259, 207, 'teal') +
      beef(k, 210, 204, 1.03, -9) +
      leaf(k, 262, 282, 19, 1.4) +
      leaf(k, 271, 283, -14, 1.2) +
      animal(k, 369, 90, false, t)
  ),
  szynka: scene('sky', ham, 0.66),
  boczek: scene('butter', bacon),
  wieprzowina: scene('mint', chop),
  łosoś: scene('mint', salmon),
  śledź: scene(
    'peach',
    (k, t) =>
      plate(k, 240, 222, 212, 'blue', 0.49) +
      herring(k, 242, 193, 1.19, -12, 9 * k.swing(t, 2)) +
      lemon(k, 121, 259, 0.63, 10 * k.swing(t)) +
      leaf(k, 263, 250, 10, 1.5) +
      k.sparkle(295, 133, 19 * k.beat(t, 0.2, 0.55))
  ),
  surowy: scene(
    'mint',
    (k, t) => {
      const split = k.hold(t, 0.08, 0.33, 0.71, 0.95);
      const fall = k.ramp(t, 0.27, 0.64);
      const half = 'M0-57C-95-55-93 58 0 57L-15 35L1 21L-9-3L3-21L-9-34Z';
      const y = 114 + 113 * fall;
      const splash = k.beat(t, 0.52, 0.76);
      return (
        bowl(
          k,
          240,
          221,
          0.94,
          'teal',
          'paper',
          k.oval(0, 6, 74, 20, '#f7deb2', 0.73) +
            k.oval(0, 5, 45, 19, 'gold', k.hold(t, 0.56, 0.65, 0.82, 0.98))
        ) +
        k.at(
          0,
          0,
          k.path(
            k.d`M203 109Q230 122 223 ${y - 12}Q199 ${y + 13} 211 ${y + 23}Q245 ${y + 42} 273 ${y + 20}Q288 ${y + 6} 265 ${y - 15}Q251 116 278 101Q251 139 231 130Z`,
            '#fffae5',
            0.88
          ) +
            k.oval(240, y, 33, 33, 'orange') +
            k.oval(237, y - 3, 32, 31, 'gold') +
            k.oval(222, y - 14, 10, 6, '#fffbd1') +
            k.oval(237, y - 20, 4, 4, 'paper'),
          { opacity: k.hold(t, 0.19, 0.31, 0.54, 0.64) }
        ) +
        [-1, 1]
          .map(
            (s) =>
              k.at(
                240 + s * (74 * split - 2),
                105 - 17 * split,
                relief(k, half, 'wood', 5) +
                  k.path(half, '#f8bf79') +
                  k.path(
                    'M-1-56L-10-34L2-21L-9-3L1 21L-15 35L0 57Q-35 36-26 5Q-36-30-1-56Z',
                    'cream'
                  ) +
                  k.line('M-54-12Q-46-36-26-41', '#fff9d6', 7),
                { sx: -s * 1.1, angle: s * 35 * split }
              ) +
              k.oval(
                240 + s * (49 + 23 * splash),
                206 - 39 * splash,
                7 * splash,
                12 * splash,
                'paper'
              )
          )
          .join('')
      );
    },
    0.455
  ),
};
