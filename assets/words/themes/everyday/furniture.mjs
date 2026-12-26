import { box, repeat, relief, shine, drop } from './stage.mjs';

/** Most furniture stands on the line y, centred on x. */
export function cabinet(k, x, y, scale = 1, open = 0, tone = 'wood') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 161) +
      k.line('M-100-12V-34M100-12V-34', '#71362a', 21) +
      box(k, 0, -122, 267, 201, k.ink(tone), 14) +
      box(k, -2, -127, 260, 197, tone, 10) +
      box(k, 0, -227, 292, 26, k.ink(tone), 9) +
      box(k, -2, -234, 292, 20, tone, 10) +
      k.line('M-129-239H-41', '#fff6c1', 5, 0.82) +
      [2, 1, 0]
        .map((i) => {
          const shift = i === 0 ? open : 0;
          return k.at(
            0,
            -187 + i * 60,
            box(k, 0, 0, 237, 53, k.ink(tone), 5) +
              (shift > 0
                ? k.at(
                    0,
                    0,
                    k.path('M-117-25H117L135 50H-135Z', '#894b34') +
                      k.path('M-108-17H108L121 42H-121Z', '#502730') +
                      k.at(
                        -40,
                        3,
                        k.line('M5 0H63M43-2v12M53-2v9', 'gold', 8) +
                          k.line(k.disc(-8, 0, 13), 'gold', 9),
                        { angle: -12 }
                      ) +
                      box(k, 63, 18, 44, 21, 'teal') +
                      box(k, 70, 17, 35, 18, 'steel'),
                    { sy: shift }
                  )
                : '') +
              k.at(
                0,
                55 * shift,
                relief(k, k.pill(0, 1, 231, 51, 7), tone, 4) +
                  k.line('M-106-15h58', '#ffedbe', 4, 0.65) +
                  k.oval(0, 3, 14, 13, k.ink(tone)) +
                  k.oval(-1, -1, 12, 11, 'gold') +
                  k.oval(-4, -5, 4, 3, '#fff5b0'),
                { sx: 1 + 0.19 * shift }
              )
          );
        })
        .join(''),
    { scale }
  );
}

export function cushion(k, x, y, scale = 1, angle = 0, tone = 'cream', puff = 0) {
  const shape =
    'M-102-11Q-102-34-117-73Q-124-92-100-88Q-66-72-22-77Q53-76 96-85Q118-94 114-65Q102-27 104-9Q107 38 116 71Q120 97 91 89Q7 71-91 86Q-127 99-115 68Q-102 21-102-11Z';
  return k.at(
    x,
    y,
    relief(k, shape, tone, 7) +
      k.path('M-109-78L-78-47L-91-69Q-22-56 34-65Q-65-57-109-78Z', '#ffffff', 0.66) +
      k.line('M-76-50Q-24-65 30-58M58-56l8-2', '#ffffff', 8, 0.7) +
      k.line('M92-68L73-43M103 62L79 48M-104 71L-78 48', k.ink(tone), 6, 0.34) +
      k.path('M-101 55Q-11 79 87 49Q106 69 102 78Q-2 60-110 79Z', k.ink(tone), 0.22),
    { angle, scale, sy: 0.91 + 0.13 * puff, sx: 1.04 - 0.04 * puff }
  );
}

export function sofa(k, x, y, scale = 1, tone = 'teal', seat = '') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 198) +
      k.line('M-148-44V-7M148-44V-7', '#743e34', 26) +
      relief(k, k.pill(0, -115, 342, 206, 46), tone, 10) +
      [-1, 1]
        .map((s) =>
          k.at(
            s * 75,
            -149,
            relief(k, k.pill(0, 0, 142, 121, 25), tone, 7) +
              k.line('M-51-29q1-17 26-18', '#fffbed', 6, 0.52) +
              k.oval(0, 1, 9, 10, k.ink(tone), 0.67) +
              k.oval(-1, 4, 7, 6, tone)
          )
        )
        .join('') +
      relief(k, k.pill(0, -59, 321, 63, 19), tone, 9) +
      k.line('M-132-75H127', '#fff9da', 6, 0.6) +
      seat +
      [-1, 1]
        .map((s) =>
          k.at(
            161 * s,
            -83,
            relief(k, k.pill(0, 0, 65, 123, 27), tone, 9) +
              k.line('M-18-24Q-20-45 0-48', '#fffce4', 7, 0.67)
          )
        )
        .join(''),
    { scale }
  );
}

export function mattress(k, x, y, scale = 1, tone = 'paper', squash = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-180-78L-120-158H122L180-78V-23Q180 2 152 2H-153Q-180 2-180-23Z', 'steel', 8) +
      k.path(
        'M-179-74L-118-160Q-111-169-91-169H98Q118-169 127-156L177-73Q181-45 156-43H-151Q-180-43-179-74Z',
        tone
      ) +
      k.line('M-175-49Q-172-38-145-38H153Q174-38 176-50M-165-14H167', 'blue', 5, 0.68) +
      repeat(4, (i) =>
        repeat(3, (j) => k.oval((i - 1.5) * (56 + 8 * j), -141 + j * 36, 6.5, 4.4, '#915661', 0.16))
      ) +
      k.line('M-99-13h34M65-13h34', '#fff7db', 8),
    { scale, sy: 1 - 0.18 * squash }
  );
}

export function bed(k, x, y, scale = 1, cover = 1, sheets = 'teal') {
  const f = cover;
  return k.at(
    x,
    y,
    k.shadow(0, -6, 204) +
      box(k, 0, -140, 289, 207, 'wood', 27) +
      box(k, 0, -164, 257, 124, 'cream', 21) +
      k.line('M-153-61V-11M153-61V-11', '#834331', 21) +
      box(k, 0, -60, 362, 59, 'wood', 17) +
      mattress(k, 0, -63, 0.95) +
      cushion(k, -65, -186, 0.51, -5, 'paper') +
      cushion(k, 65, -185, 0.51, 7, 'paper') +
      k.at(
        0,
        -96,
        relief(k, 'M-186-5L-141-86H141L186-5V44Q181 55 162 56H-171Q-187 51-186-5Z', sheets, 6) +
          k.line('M-144-69H144M-161-34H161M-179 3H179M-174 38H174', '#fffce8', 4, 0.62) +
          [-2, -1, 0, 1, 2]
            .map((n) => k.line(k.d`M${n * 52}-78L${n * 63} 4V51`, '#fffce8', 4, 0.52))
            .join('') +
          box(k, 0, -79, 299, 27, 'paper', 13),
        { sy: 0.1 + 0.9 * f }
      ),
    { scale }
  );
}

export function lamp(k, x, y, scale = 1, light = 0.8, tone = 'coral') {
  return k.at(
    x,
    y,
    k.oval(0, -99, 120, 143, 'glow', light) +
      k.line('M0-108V-4', 'navy', 10) +
      k.oval(0, -3, 47, 10, 'navy') +
      k.line('M42-94V-43', '#714935', 4) +
      k.oval(42, -43, 7, 8, 'gold') +
      relief(k, 'M-65-81L-40-161Q0-175 40-161L65-81Z', tone, 6) +
      k.oval(0, -81, 65, 12, '#ffc970') +
      k.oval(0, -81, 54, 10, '#fffed9', light) +
      k.line('M-44-101L-29-150', '#fff5d5', 7, 0.8),
    { scale }
  );
}

export function armchair(k, x, y, scale = 1, tone = 'coral', inside = '') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 143) +
      k.line('M-78-6V-35M78-6V-35', '#81452a', 22) +
      relief(k, k.pill(0, -155, 211, 205, 64), tone, 9) +
      k.line('M-76-188Q-84-235-20-238', '#fff4cc', 7, 0.69) +
      k.line('M-38-180h1M38-180h1', k.ink(tone), 13, 0.49) +
      relief(k, k.pill(0, -69, 233, 73, 28), tone, 9) +
      k.line('M-83-86H75', '#fff8ca', 6, 0.57) +
      inside +
      [-1, 1]
        .map((s) =>
          k.at(
            s * 108,
            -96,
            relief(k, k.pill(0, 0, 64, 122, 31), tone, 8) +
              k.oval(0, -30, 30, 30, tone) +
              k.oval(-4, -33, 19, 18, k.ink(tone), 0.34) +
              shine(k, -8, -39, 8, 0.64)
          )
        )
        .join(''),
    { scale }
  );
}

export function movingBox(k, x, y, scale = 1, open = 0, inside = '') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 128) +
      box(k, 0, -64, 212, 131, 'wood', 5) +
      box(k, 0, -112, 210, 47, '#73381c', 5) +
      inside +
      k.path('M-106-109H106V0H-106Z', '#e4a462') +
      k.path('M-106-110H-77V0H-106Z', '#c27a40') +
      k.path('M-104-109L-68-143H103L106-109Z', '#fbd79d', 1 - open) +
      box(k, 5, -91, 37, 44, 'cream', 3, 1 - open) +
      (open > 0
        ? [-1, 1]
            .map((s) =>
              k.at(96 * s, -112, k.path('M-7 0H55L71-33H7Z', 'cream'), {
                sx: s,
                angle: s * 14 * open,
                opacity: open,
              })
            )
            .join('')
        : '') +
      k.line('M39-26V-64M28-50L39-64L49-50M67-26V-64M57-50L67-64L77-50M23-20H80', '#915124', 5) +
      k.line('M-56-67H-20', '#8d4a2d', 10),
    { scale }
  );
}

export function key(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M21 0H119M75 0V25M110 0V32', '#a56121', 22) +
      k.line('M21-4H119M75-4V21M110-4V27', 'gold', 18) +
      k.line(k.disc(0, 3, 35), '#99511b', 23) +
      k.line(k.disc(0, -2, 35), 'gold', 23) +
      shine(k, -24, -26, 0, 0.84) +
      k.line('M44-10H91', '#fff3bf', 5),
    { angle, scale }
  );
}

export function tap(k, x, y, scale = 1, water = 0, t = 0) {
  return k.at(
    x,
    y,
    k.line('M-54 66V-31Q-54-75-13-75H14Q58-75 58-26', '#687b96', 31) +
      k.line('M-57 64V-31Q-57-78-16-78H11Q55-78 55-29', 'steel', 26) +
      k.line('M-64 6V-35Q-64-83-19-83', '#ffffff', 6) +
      box(k, -54, 62, 70, 24, 'steel') +
      box(k, 55, -24, 39, 20, 'navy') +
      k.line('M-95 35V9M-116 8H-76', 'steel', 15) +
      k.oval(-95, 8, 9, 8, 'coral') +
      (water > 0
        ? k.line('M55-8V88', 'sky', 19, water) +
          k.line('M50-6V76', '#c9fbfe', 4, water) +
          k.oval(54, 91, 36 + 5 * k.swing(t, 4), 9, 'sky', water)
        : drop(k, 56, 1 + 74 * t * t, k.beat(t, 0, 1) * 0.58, 'sky')),
    { scale }
  );
}

export function mirror(k, x, y, scale, t, inside = '') {
  return k.at(
    x,
    y,
    k.oval(4, 6, 137, 156, '#a16a38') +
      k.oval(0, 0, 137, 156, 'gold') +
      k.oval(0, 0, 119, 138, 'navy') +
      k.oval(0, 0, 113, 131, 'sky') +
      k.oval(-13, -12, 94, 105, '#d7f0ff') +
      inside +
      k.at(
        0,
        0,
        k.line('M-82-9L-14-101M-72 54L38-92', '#ffffff', 14, 0.46) +
          k.line('M8 92L83-10', '#ffffff', 9, 0.58),
        { angle: 5 * k.swing(t) }
      ),
    { scale }
  );
}

export function carpet(k, x, y, scale, tone = 'coral', unroll = 1) {
  return k.at(
    x,
    y,
    repeat(17, (i) => k.line(k.d`M${(i - 8) * 20} -106v222`, '#fff9e7', 9)) +
      relief(k, k.pill(0, 0, 356, 195, 9), tone, 5) +
      k.line(k.pill(0, 0, 330, 175, 5), '#ffe096', 7) +
      k.path('M-133 0L0-69L133 0L0 69Z', 'navy') +
      k.path('M-109 0L0-54L109 0L0 54Z', 'gold') +
      repeat(5, (i) => k.at((i - 2) * 31, 0, k.path('M0-12L14 0L0 12L-14 0Z', tone))) +
      k.line('M-146-53l18 11l20-11M109 51l20-11l17 11', '#ffeedb', 6),
    { scale, sy: unroll }
  );
}

export function ceiling(k, x, y, scale, tone = 'coral') {
  return k.at(
    x,
    y,
    k.path('M-200 28L-83-100H102L211 28Z', tone) +
      k.path('M-200 28L-83-100L19 28Z', '#922c31') +
      k.path('M-177 27L-83-78L-4 27Z', 'cream') +
      k.oval(-86, -10, 21, 21, 'navy') +
      k.oval(-86, -10, 14, 14, 'sky') +
      k.line('M-43-77H119M-24-48H144M0-16H173M29 13H194', '#fdb086', 6) +
      k.line('M-11-97L83 25M43-98L143 26M-203 30H205', '#853232', 8),
    { scale }
  );
}
