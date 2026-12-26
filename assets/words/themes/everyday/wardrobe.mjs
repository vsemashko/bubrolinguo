import { box, repeat, relief, shine } from './stage.mjs';

/** Clothes hang at their centre. Sleeves may be singled out or move separately. */
export function shirt(k, x, y, scale, tone = 'teal', angle = 0, detail = '', arm = tone) {
  return k.at(
    x,
    y,
    relief(k, 'M-49-91L-92-78L-139-20L-96 14L-73-9V90H73V-9L95 14L139-20L93-78L44-91Z', arm, 8) +
      k.path('M-50-90Q-35-58 0-58Q34-58 49-90L71-81L71 88H-71V-84Z', tone) +
      k.path('M-47-92Q-10-105 49-92Q42-57 0-58Q-37-58-47-92Z', k.ink(tone)) +
      k.line('M-47-91C-33-45 33-45 47-91M-65 75H65M-124-25l28 22M124-25L96-3', '#fff4d8', 7, 0.72) +
      k.line('M-84-63L-112-28M-57-14V55', '#ffffff', 6, 0.34) +
      k.line('M54 31L71-5M60 52L71 33', k.ink(tone), 5, 0.39) +
      detail,
    { scale, angle }
  );
}

export function pants(k, x, y, scale, tone = 'blue', angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-68-103H68L80 108H16L0-27L-16 108H-80Z', tone, 6) +
      box(k, 0, -94, 142, 24, k.ink(tone), 5) +
      k.oval(3, -94, 6, 6, 'gold') +
      k.line('M-65-78Q-62-46-34-53M65-78Q62-46 34-53M-70 98h46M70 98H24M3-69V-42', '#e2bd78', 5) +
      k.line('M-49-17L-52 60M32-27L41 58', '#fffdf8', 6, 0.35),
    { scale, angle }
  );
}

export function sock(k, x, y, scale = 1, tone = 'coral', angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-26-103H63V58Q62 75 40 85L-25 112Q-76 134-92 85Q-100 54-57 36L-26 20Z', tone, 7) +
      box(k, 18, -98, 104, 35, 'paper', 13) +
      k.line('M-11-106v16M7-106v16M25-106v16M43-106v16', '#c4b5c8', 6) +
      k.line('M-26-57H63M-26-34H63M-26-11H63', '#fff7c3', 12) +
      k.path('M63 27Q14 25 26 91Q63 79 63 58ZM-64 39Q-31 50-37 117C-86 143-128 67-64 39Z', 'paper'),
    { scale, angle }
  );
}

export function jacket(k, x, y, scale, tone = 'navy', angle = 0, coat = false) {
  const edge = coat ? 139 : 93;
  return k.at(
    x,
    y,
    [-1, 1]
      .map((s) =>
        k.at(
          0,
          0,
          relief(k, 'M49-111L88-96L143 68L99 87L53-33Z', tone, 6) +
            k.line('M98 65L131 52', k.ink(tone), 7, 0.45) +
            k.oval(119, 66, 4, 4, 'gold'),
          { sx: s }
        )
      )
      .join('') +
      relief(
        k,
        k.d`M-81-100L-42-116H42L81-100L89 ${edge}H11L0 ${edge - 19}L-13 ${edge}H-89Z`,
        tone,
        7
      ) +
      k.path('M-44-111L0 18L46-111Z', 'paper') +
      k.path('M-15-104L0-83L-13-40L0-7L12-39L1-82L16-104Z', coat ? 'teal' : 'coral') +
      [-1, 1]
        .map((s) =>
          k.at(
            0,
            0,
            k.path('M42-117L74-97L46-79L65-56L-1 20L20-56Z', k.ink(tone)) +
              k.line('M29 51L66 44', '#feefbf', 6, 0.77) +
              k.oval(15, 27, 6, 6, 'gold') +
              k.oval(15, 57, 6, 6, 'gold'),
            { sx: s }
          )
        )
        .join('') +
      (coat
        ? box(k, 0, 10, 174, 22, 'wood', 4) +
          box(k, 0, 10, 48, 31, 'gold', 6) +
          box(k, 0, 10, 30, 17, 'wood', 5)
        : ''),
    { angle, scale }
  );
}

export function glasses(k, x, y, scale = 1, angle = 0, dark = false, frame = 'navy') {
  const glass = dark ? '#424163' : '#a7d8f6';
  return k.at(
    x,
    y,
    k.line('M-127-10L-152-66Q-159-83-138-82M127-10L152-66Q159-83 138-82', frame, 12) +
      k.line('M-34-10Q0-45 34-10', frame, 16) +
      [-1, 1]
        .map((s) =>
          k.at(
            74 * s,
            0,
            k.oval(0, 3, 68, 62, k.ink(frame)) +
              k.oval(0, 0, 68, 62, frame) +
              k.oval(0, 0, 54, 49, glass, dark ? 1 : 0.87) +
              k.line('M-31-7L-6-34M-26 21L15-25', '#fffdf5', 9, dark ? 0.35 : 0.8)
          )
        )
        .join(''),
    { angle, scale }
  );
}

/** An everyday lace-up shoe, toe to the right. */
export function shoe(k, x, y, scale = 1, tone = 'coral', angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-114-54Q-77-27-48-66L-20-68L35-23Q112-8 118 18L113 47H-120Z', tone, 7) +
      k.path('M-111-53Q-87-43-50-67L-33-58Q-65-22-109-35Z', k.ink(tone)) +
      k.path('M54-18Q131-13 119 35H29Z', 'paper') +
      k.line('M-115 35H115Q126 35 123 26', '#fefbec', 24) +
      k.line('M-119 37H103', '#7298b1', 5) +
      k.line('M-38-44L-2-50M-21-26L14-34M-4-10L28-18', '#fffdf2', 8) +
      k.line('M-89 2l26 13l38-5', '#ffdc91', 9),
    { scale, angle }
  );
}

export function button(k, x, y, r, tone = 'coral', thread = false) {
  return k.at(
    x,
    y,
    k.oval(0, 7, 90, 90, k.ink(tone)) +
      k.oval(0, 0, 90, 90, tone) +
      k.oval(0, 0, 70, 70, k.ink(tone), 0.66) +
      k.oval(2, 5, 65, 64, tone) +
      repeat(4, (i) => k.oval(i % 2 ? 21 : -21, i < 2 ? -21 : 21, 11, 11, k.ink(tone))) +
      (thread ? k.line('M-21-21L21 21M21-21L-21 21', '#fff6c1', 11) : '') +
      shine(k, -56, -57, -1, 1.3),
    { scale: r / 90 }
  );
}

export const cloth = (k, x, y, scale, angle = 0, tone = 'blue', trim = 'paper') =>
  k.at(
    x,
    y,
    relief(k, 'M-114-88Q-69-104 14-93L127-57L104 77Q35 101-121 94L-94 5Z', tone, 6) +
      k.path('M-114-88Q-71-125-51-53L-10 91L-121 94L-94 3Z', k.ink(tone), 0.4) +
      k.path('M-96 5L-43-45L-11 84L-120 94Z', tone) +
      k.line('M-100 70L82 57L107-44M-93 54L64 42L88-40', trim, 7, 0.85) +
      k.line('M-59-85L9-80L56-65', '#fffce9', 5, 0.58),
    { scale, angle }
  );
