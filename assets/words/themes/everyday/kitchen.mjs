import { box, leaf, relief, shine } from './stage.mjs';

/** The centre of the dish is x, y. Its rim stays visible under the food. */
export function plate(k, x, y, r, tone = 'teal', aspect = 0.28) {
  return k.at(
    x,
    y,
    k.oval(3, 57, 185, 24, 'shade') +
      k.oval(0, 11, 166, 45, '#8fa2ba') +
      k.oval(0, 0, 172, 49, 'paper') +
      k.oval(0, 0, 161, 42, tone) +
      k.oval(0, 0, 155, 38, 'paper') +
      k.oval(0, -2, 130, 31, '#af732f', 0.17) +
      k.oval(0, 2, 126, 29, 'paper'),
    { scale: r / 172, sy: aspect / 0.285 }
  );
}

/** Silverware turns about the business end. */
export function spoon(k, x, y, angle = 0, scale = 1, tone = 'steel', contents = '') {
  return k.at(
    x,
    y,
    relief(k, 'M-9 25Q-8 106-15 177C-17 211 17 211 15 177Q8 106 9 25Z', tone, 4) +
      k.line('M-3 62L-7 177', '#fff7da', 4, 0.82) +
      k.oval(0, 5, 37, 48, k.ink(tone), 0.84) +
      k.oval(0, 0, 37, 48, tone) +
      k.oval(0, 0, 29, 39, k.ink(tone), 0.34) +
      k.oval(2, 5, 25, 33, tone) +
      k.line('M-21-19Q-13-40 3-36', '#fffefa', 5, 0.91) +
      contents,
    { angle, scale }
  );
}

export function fork(k, x, y, angle = 0, scale = 1, handle = 'steel') {
  return k.at(
    x,
    y,
    relief(
      k,
      'M-29-43Q-25-48-23-42V12H-13V-43Q-9-49-6-43V12H6V-43Q10-48 13-43V12H23V-42Q26-47 29-43V13Q30 36 9 44V140H-9V44Q-30 36-29 13Z',
      'steel',
      4
    ) +
      relief(k, k.pill(0, 143, 28, 119, 13), handle, 4) +
      k.line('M-6 97V177', '#fff5dc', 4, 0.83),
    { angle, scale }
  );
}

export function knife(k, x, y, angle = 0, scale = 1, handle = 'navy') {
  return k.at(
    x,
    y,
    relief(k, 'M15-54C-35-32-37 10-37 63H15Z', 'steel', 5) +
      k.line('M-26 48Q-25-5-7-23', '#fffdf4', 6) +
      relief(k, k.pill(1, 131, 29, 145, 10), handle, 4) +
      k.line('M1 82v.1M1 168v.1', '#fff4d8', 8),
    { angle, scale }
  );
}

/** The centre is on the lip. Soup, fruit and even soapsuds fit inside. */
export function bowl(k, x, y, scale = 1, tone = 'blue', fill = '', inside = '') {
  return k.at(
    x,
    y,
    k.shadow(4, 113, 139) +
      box(k, 0, 104, 121, 22, k.ink(tone)) +
      relief(k, 'M-151 0Q-130 110 0 110Q130 110 151 0Z', tone, 6) +
      k.line('M-129 25Q-105 74-56 83', '#fff8e4', 8, 0.61) +
      k.line('M-126 43Q0 77 128 43', '#fff8d8', 5, 0.77) +
      k.oval(0, 0, 155, 43, 'paper') +
      k.oval(0, 0, 143, 35, k.ink(tone)) +
      k.oval(0, 6, 139, 28, fill || tone) +
      inside,
    { scale }
  );
}

export function toast(k, x, y, scale = 1, angle = 0, burnt = 0) {
  const shape = 'M-76-18C-121-68-56-97 0-95C59-97 117-63 76-18V77Q76 92 58 92H-58Q-76 92-76 77Z';
  return k.at(
    x,
    y,
    relief(k, shape, '#bd6822', 6) +
      k.at(0, 1, k.path(shape, 'cream'), { scale: 0.87 }) +
      k.at(0, 0, k.path(shape, '#492333', burnt), { scale: 0.93 }) +
      k.line('M-45-39v1M-22-58v2M-34-17v1M29 43v2M48 22v2M38 61v1', '#ae6131', 7, 0.5),
    { scale, angle }
  );
}

export function bun(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.shadow(3, 65, 112) +
      relief(k, 'M-112 14C-111-85 92-100 112 6Q124 64 12 67Q-110 69-112 14Z', 'orange', 7) +
      k.path('M-107 8C-86-86 94-84 109 1C76 53-75 50-107 8Z', 'gold') +
      [-48, 0, 48]
        .map((cx, i) =>
          k.at(
            cx,
            i === 1 ? -31 : -23,
            k.path('M-16 20Q-11-18 17-28Q17-3-16 20Z', '#b65722') +
              k.line('M-19 18Q-12-17 11-27', '#fff5b4', 6)
          )
        )
        .join('') +
      k.line('M-70 13l5-3M-35 22l6-4M7 16l6 1M63 7l4-4M48 24l5-1', '#fff3bf', 5.5),
    { scale, angle }
  );
}

export function pan(k, x, y, scale = 1, angle = 0, inside = '') {
  return k.at(
    x,
    y,
    k.shadow(3, 89, 179) +
      k.line('M104-1L276-79', '#343353', 30) +
      k.line('M160-27L266-74', 'coral', 43) +
      k.line('M164-35L243-69', '#ffc5a0', 7) +
      k.oval(266, -74, 9, 9, 'navy') +
      k.path('M-157 1C-150 116 135 118 155 2Z', 'navy') +
      k.line('M-125 41Q-97 65-48 67', '#8393ba', 7) +
      k.oval(0, 0, 157, 62, 'steel') +
      k.oval(0, 0, 146, 52, '#232338') +
      k.oval(0, 7, 133, 43, 'navy') +
      k.oval(-29, 4, 89, 22, '#adc1dd', 0.23) +
      inside,
    { scale, angle }
  );
}

export function pot(k, x, y, scale = 1, tone = 'coral', inside = '', open = 0) {
  return k.at(
    x,
    y,
    k.shadow(1, 144, 157) +
      k.line(
        'M-111 32H-155Q-186 33-167 60Q-157 70-111 70M111 32H155Q186 33 167 60Q157 70 111 70',
        'navy',
        20
      ) +
      relief(k, 'M-122 0L-115 98Q-113 138-66 141H66Q112 138 115 98L122 0Z', tone, 7) +
      k.line('M-102 44L-97 96Q-96 112-84 116', '#fff6db', 10, 0.72) +
      k.line('M-71 116h10', '#fff6db', 8, 0.66) +
      k.oval(0, 0, 128, 35, 'steel') +
      k.oval(0, 1, 118, 28, k.ink(tone)) +
      inside +
      (open === null
        ? ''
        : k.at(
            -15 * open,
            -5 - 101 * open,
            k.oval(0, 0, 131, 33, '#697891') +
              k.path('M-128-7C-100-72 100-72 128-7Q0 44-128-7Z', 'steel') +
              k.line('M-95-17Q-61-39-29-38', '#fffdf0', 7) +
              box(k, 0, -53, 29, 30, 'navy') +
              box(k, 0, -71, 66, 23, 'navy', 10) +
              k.line('M-21-76H7', '#98a3cf', 5),
            { angle: -13 * open }
          )),
    { scale }
  );
}

/** A clear broth, with noodles, carrot rounds and fresh herbs. */
export function broth(k, t = 0) {
  return (
    k.oval(0, 6, 112, 22, 'gold') +
    k.at(
      4 * k.swing(t, 2),
      3,
      k.line('M-86-1Q-68 14-50 0T-16 2T24 3T58 3M-37 13Q-19 4 2 14T51 13', '#fff0ad', 5) +
        k.oval(-57, 8, 17, 9, 'orange') +
        k.oval(38, -6, 16, 8, 'orange') +
        leaf(k, -14, -2, 0, 0.42) +
        leaf(k, 66, 12, -7, 0.44) +
        leaf(k, -14, -2, 213, 0.35)
    )
  );
}

export function soup(k, x, y, scale, t, tone = 'teal') {
  return k.at(
    x,
    y,
    k.steam(4, -17, t, { size: 59 }) +
      bowl(k, 0, 0, 1, tone, 'gold', k.at(0, 1, broth(k, t), { scale: 1.16 })),
    { scale }
  );
}

export function egg(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(
      k,
      'M-60-15C-54-43-32-34-11-40C18-48 35-24 50-21C81-14 77 14 46 21C22 23 11 47-16 38C-36 32-64 44-69 15Q-75-5-60-15Z',
      'paper',
      4
    ) +
      k.oval(2, -4, 30, 24, 'orange') +
      k.oval(0, -10, 28, 21, 'gold') +
      shine(k, -12, -20, -6, 0.52),
    { scale, angle }
  );
}

export function salt(k, x, y, scale = 1, angle = 0, tone = 'paper') {
  return k.at(
    x,
    y,
    relief(k, 'M-32-50Q-9-59 32-50L49 61Q48 76 33 78H-33Q-48 76-49 61Z', 'sky', 5) +
      k.path('M-28-14Q-11-27 30-10L40 58Q39 68 31 68H-31Q-39 68-40 58Z', tone) +
      k.line('M-22-37L-30 39', '#ffffff', 6, 0.8) +
      box(k, 0, -63, 78, 40, 'navy', 14) +
      k.oval(0, -79, 38, 12, 'steel') +
      k.oval(0, -83, 5, 3, 'navy') +
      k.oval(-16, -76, 5, 3, 'navy') +
      k.oval(16, -76, 5, 3, 'navy') +
      k.line('M-25-57H-10', '#8f9abc', 6),
    { scale, angle }
  );
}

/** A lobster-red chilli with a curved green stem. */
export function chilli(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-35-62C38-76 62-4 9 56Q-15 84-68 94C-28 64-21 25-42-9Q-53-40-35-62Z', 'red', 6) +
      k.line('M-29-31Q-26-47-10-47', '#ffb997', 9) +
      k.path('M-47-45Q-14-98 24-51L4-53L-4-36L-24-49Z', 'leaf') +
      k.line('M-12-60Q-22-89-49-90', '#397c48', 12),
    { angle, scale }
  );
}

export function cake(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-124 0L83-54Q135-37 124 18V82Q32 95-124 77Z', 'orange', 7) +
      k.path('M-124 18Q-3 38 124 27V50Q35 65-124 45Z', 'paper') +
      k.path('M-124 49Q0 70 124 56V68Q35 79-124 62Z', '#c5264d') +
      k.path('M-124 0L83-54Q119-43 124 17Q91 32 70 26Q57 69 44 24Q-36 29-124 15Z', 'pink') +
      k.path('M-124 0L83-54Q105-41 119-8Q49 15-124 0Z', 'paper') +
      k.oval(36, -31, 30, 19, 'paper') +
      k.oval(48, -45, 22, 17, 'paper') +
      k.oval(42, -55, 19, 19, 'red') +
      shine(k, 35, -63, 0, 0.43) +
      leaf(k, 57, -56, -8, 0.6),
    { scale, angle }
  );
}
