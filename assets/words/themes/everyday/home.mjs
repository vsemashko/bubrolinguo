import { scene, box, relief, repeat, shine, cat, drop, bubbles } from './stage.mjs';
import {
  cabinet,
  cushion,
  sofa,
  mattress,
  bed,
  lamp,
  armchair,
  movingBox,
  tap,
  mirror,
  carpet,
  ceiling,
} from './furniture.mjs';
import { spoon, fork, plate, bun } from './kitchen.mjs';

export function folded(k, x, y, scale, tone = 'teal', stripe = 'cream', angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-140-18L-101-42H119L142-20V17Q140 26 127 26H-127Q-143 22-140-18Z', tone, 5) +
      k.line('M-132-14H134', '#ffeecf', 4, 0.68) +
      k.line('M-107 6H114', k.ink(tone), 5, 0.58) +
      k.line('M-67-40L-84-17V23M-50-40L-63-17V23', stripe, 8, 0.87) +
      k.line('M113-7Q129 6 115 18', '#fffdf8', 4, 0.7),
    { scale, angle }
  );
}

function pillow(k, t) {
  const pulse = k.beat(t, 0.19, 0.61);
  const x = 372 + 25 * k.swing(t);
  return (
    k.shadow(236, 294, 190) +
    cushion(k, 227, 191 - 18 * pulse, 1.31, -8 - 4 * k.swing(t), 'paper', pulse) +
    k.at(
      x,
      75 + 21 * k.swing(t, 1, 0.25),
      k.path('M-24 30C-50 2-17-35 42-35Q32 24-24 30Z', 'sky') +
        k.line('M-45 44Q-16 27 22-12M-11 21V-9M4 5L21 3', '#fffdf4', 5),
      { angle: 12 * k.swing(t) }
    )
  );
}

function blanket(k, t) {
  const nod = 3 * k.swing(t, 2);
  return (
    k.shadow(239, 296, 160) +
    cat(k, t, 226, 137, 1.08, { mood: 'joy', angle: nod }) +
    k.path('M96 148Q199 215 344 160Q378 185 373 282Q223 326 99 288Q64 210 96 148Z', 'coral') +
    k.path('M96 151Q219 211 303 209L166 291L91 262Z', 'red') +
    k.path('M105 289Q254 192 352 156Q387 193 376 288Q212 330 105 289Z', 'coral') +
    k.line('M101 165L224 218M148 284L349 180M116 188L191 217M174 293L346 202', '#ffde92', 8) +
    k.at(
      0,
      nod,
      k.cup(312, 296, 96, { tone: 'teal', band: '', steam: t }) +
        k.oval(254, 259, 27, 22, 'orange') +
        k.oval(363, 261, 27, 22, 'orange')
    )
  );
}

export function plankFloor(k, y) {
  return (
    k.path(k.d`M0 ${y}H480V360H0Z`, 'wood') +
    repeat(5, (i) =>
      k.line(k.d`M0 ${y + 42 * i}H480M${63 + i * 77} ${y}L${i * 104} 360`, '#9b542b', 4)
    ) +
    repeat(4, (i) => k.line(k.d`M${39 + i * 92} ${y + 24 + 42 * i}h54`, '#eeb26a', 5))
  );
}

function floor(k, t) {
  const step = k.hold(t, 0.14, 0.42, 0.83, 0.99);
  const foot = (x, y, tone, angle) =>
    k.at(
      x,
      y,
      k.oval(0, 0, 31, 43, tone, 0.7) +
        box(k, 0, 48, 44, 33, tone, 13, 0.7) +
        k.line('M-9-24h19M-16-9h29M-14 8h29', '#ffe2a8', 5, 0.49),
      { angle }
    );
  return (
    box(k, 240, 94, 490, 35, 'cream', 2) +
    plankFloor(k, 112) +
    foot(119, 230, '#80402a', 44) +
    k.at(0, 0, foot(238, 163, '#80402a', 49), { opacity: step }) +
    k.arrow(366, 47, 327, 154, { tone: 'teal', width: 13 }) +
    k.line('M340 219l17-23l3 15l26-15', '#fee288', 6, step)
  );
}

function pictureWall(k, t) {
  const tilt = 6 * k.swing(t) + 10 * k.shake(t, 0.24, 0.54, 2);
  return (
    repeat(5, (j) =>
      repeat(5, (i) => box(k, 119 * i - (j % 2 ? 54 : 0), 25 + 56 * j, 113, 51, '#eda77b', 5))
    ) +
    box(k, 240, 292, 500, 29, 'paper') +
    k.line('M69 92v4M99 62v4M303 113v4M406 133v4M391 221v4', '#9d4c32', 8) +
    k.at(
      225,
      53,
      k.line('M-70 66L0 0L70 66', '#75442c', 6) +
        k.oval(0, 0, 8, 8, 'navy') +
        relief(k, k.pill(0, 128, 224, 153, 6), 'wood', 6) +
        box(k, 0, 128, 192, 124, 'cream', 4) +
        box(k, 0, 128, 166, 102, 'sky', 3) +
        k.path('M-83 160L-35 99L-3 136L29 111L83 164V179H-83Z', 'teal') +
        k.oval(54, 102, 18, 18, 'gold'),
      { angle: tilt }
    ) +
    k.arrow(439, 66, 383, 151, { width: 11, tone: 'navy' })
  );
}

function roof(k, t) {
  const x = 68 * k.swing(t, 1);
  return (
    box(k, 239, 265, 321, 193, 'cream', 7) +
    box(k, 274, 284, 202, 155, 'wood', 9) +
    repeat(3, (i) => k.line(k.d`M185 ${230 + 42 * i}H363`, '#734129', 6)) +
    box(k, 130, 248, 57, 78, 'sky') +
    box(k, 125, 104, 46, 99, 'wine') +
    box(k, 125, 57, 64, 17, 'red') +
    ceiling(k, 230, 166, 1.02) +
    k.at(
      244 + x * 0.68,
      47 - 10 * Math.abs(k.swing(t, 2)),
      k.oval(0, 0, 24, 24, 'paper') +
        k.path('M0-12L12-3L7 11H-7L-12-3Z', 'navy') +
        k.line('M0-11V-20M-9 10L-16 17M9 10L16 17', '#586484', 4),
      { angle: x * 1.6 }
    ) +
    k.arrow(416, 31, 363, 116, { width: 9, tone: 'blue' })
  );
}

function room(k, t) {
  return (
    k.window(225, 87, 136, 120, { sky: 'night', inside: k.moon(24, -13, 28), open: 1 }) +
    cabinet(k, 390, 316, 0.44) +
    lamp(k, 390, 204, 0.55, 0.8, 'gold') +
    bed(k, 179, 308, 0.84, 1, 'plum') +
    k.zzz(136, 150, t, { size: 21, side: -1, tone: 'paper' })
  );
}

/** The front of a domestic appliance, above its four feet. */
export function appliance(k, x, y, scale, inside, tone = 'paper') {
  return k.at(
    x,
    y,
    k.shadow(0, 0, 157) +
      k.line('M-86-8v6M86-8v6', 'navy', 25) +
      relief(k, k.pill(0, -153, 248, 286, 23), tone, 8) +
      k.line('M-113-224H113', '#69758c', 5, 0.54) +
      box(k, -62, -257, 84, 38, 'steel') +
      k.line('M-87-261h53', '#6c7585', 6) +
      k.oval(84, -259, 23, 23, 'navy') +
      k.oval(84, -262, 18, 18, 'steel') +
      k.line('M84-269l6-7', '#475778', 5) +
      box(k, 28, -258, 42, 29, 'navy', 5) +
      k.line('M18-259v1M30-259v1M42-259v1', '#94f3b3', 6) +
      inside,
    { scale }
  );
}

function wash(k, t) {
  const turn = 720 * t;
  return (
    appliance(
      k,
      226,
      329,
      1,
      k.oval(0, -117, 95, 95, 'steel') +
        k.oval(0, -117, 86, 86, 'navy') +
        k.at(
          0,
          -117,
          k.oval(0, 0, 73, 73, 'blue') +
            k.path('M-63-18Q-52-54-24-54Q0-8 38-42Q75-12 41 36Q-47 60-63-18Z', 'coral') +
            k.path('M-46 28Q-18-15 17-11Q35 13 61 19Q20 78-46 28Z', 'gold') +
            k.oval(37, -2, 18, 19, 'paper'),
          { angle: turn }
        ) +
        k.line('M-55-128Q-54-153-30-168', '#e9ffff', 10, 0.83) +
        box(k, 84, -118, 20, 47, 'steel') +
        bubbles(k, -6, -65, t, 3, 11)
    ) + bubbles(k, 362, 239, t, 4, 19)
  );
}

function dishes(k, t) {
  const open = k.hold(t, 0.08, 0.38, 0.68, 0.97);
  const rack =
    box(k, 0, 21, 198, 14, 'steel', 5) +
    k.line('M-80 19V-1M-35 19V-1M10 19V-1M56 19V-1', '#8ba2b2', 5);
  const rows =
    k.at(
      0,
      -175,
      ['coral', 'teal', 'gold']
        .map((tone, i) =>
          k.at(
            -68 + i * 64,
            -3,
            k.line('M15-5Q42-13 34 8Q31 14 17 10', tone, 8) +
              relief(k, 'M-23-23H22L18 19Q1 25-18 19Z', tone, 3) +
              k.oval(0, -22, 23, 6, 'paper') +
              k.oval(0, -22, 18, 4, k.ink(tone)) +
              k.line('M-14-12L-11 5', '#fff9da', 4, 0.8),
            { angle: 7 }
          )
        )
        .join('') + rack
    ) +
    k.at(
      0,
      -91,
      repeat(5, (i) =>
        k.at(
          -71 + 34 * i,
          -5,
          k.oval(0, 0, 23, 33, '#65809c') +
            k.oval(-4, 0, 22, 32, 'paper') +
            k.oval(-6, 0, 15, 24, 'sky') +
            k.oval(-6, 0, 13, 19, 'paper'),
          { angle: 11 }
        )
      ) + rack
    );
  return (
    appliance(
      k,
      240,
      305,
      0.93,
      box(k, 0, -123, 215, 193, 'navy', 8) +
        rows +
        k.at(
          0,
          -26,
          box(k, 0, -98, 228, 199, 'steel') +
            box(k, 0, -172, 178, 21, 'navy') +
            box(k, 0, -168, 163, 10, '#627491'),
          { sy: 1 - 1.22 * open, sx: 1 + 0.14 * open }
        )
    ) + k.sparkle(313, 170, 25 * k.beat(t, 0.33, 0.68))
  );
}

function oven(k, t) {
  const rise = k.hold(t, 0.13, 0.58, 0.74, 0.96);
  return appliance(
    k,
    240,
    331,
    1,
    box(k, 0, -123, 219, 182, 'navy', 18) +
      box(k, 0, -111, 194, 133, '#6d322c', 12) +
      k.oval(0, -107, 94, 71, 'glow', 0.66 + 0.11 * k.swing(t, 3)) +
      k.at(
        0,
        -97,
        k.path('M-68 5C-78-42-35-42-8-44Q66-53 68 5Z', 'gold') +
          k.line('M-37-29l-9 18M-9-31l-9 18M19-31l-9 18', '#be6522', 6),
        { sy: 0.28 + 0.82 * rise }
      ) +
      k.path('M-79-97H80L71-68H-69Z', 'coral') +
      k.line('M-90-65H90', '#bbc9d9', 6) +
      box(k, 0, -198, 194, 22, 'steel') +
      k.line('M-75-117L-39-161M-62-103L-37-133', '#fff7ec', 8, 0.51),
    'steel'
  );
}

function curtains(k, t, thin) {
  const spread = k.hold(t, 0.1, 0.41, 0.76, 0.98);
  const breeze = k.swing(t, 2);
  return (
    k.window(237, 153, 262, 200, { open: 0.82, inside: k.sun(-11, -28, 36, t) }) +
    k.line('M49 32H431', 'navy', 12) +
    k.oval(43, 32, 14, 14, 'gold') +
    k.oval(437, 32, 14, 14, 'gold') +
    [-1, 1]
      .map((s) =>
        k.at(
          238 + s * 159,
          39,
          k.path(
            'M-160 0H30Q26 157 45 265Q26 294-4 272Q-28 293-53 277T-106 281Q-144 296-181 273Q-127 174-160 0Z',
            thin ? '#ffffff' : 'plum'
          ) +
            repeat(4, (i) =>
              k.at(
                -21 - 37 * i,
                0,
                k.path(
                  'M-14 3Q9 112-23 268Q-14 276 2 276Q18 76-5 3Z',
                  thin ? '#d6ecfc' : '#633a8e',
                  0.58
                )
              )
            ) +
            (thin
              ? k.line('M-158 253Q-134 265-110 255T-56 254T0 254T46 254', '#c3d6e8', 7)
              : box(k, -53, 164, 166, 24, 'gold', 6)),
          {
            sx: s * (0.99 - (thin ? 0.31 : 0.51) * spread),
            angle: s * 1.7 * breeze,
            opacity: thin ? 0.73 : 1,
          }
        )
      )
      .join('')
  );
}

function socket(k, t) {
  const insert = k.hold(t, 0.13, 0.49, 0.67, 0.96);
  const grip = 357 - 136 * insert;
  const tip = Math.max(164, grip - 128);
  return (
    relief(k, k.pill(161, 168, 246, 246, 39), 'paper', 11) +
    k.line('M56 95V80Q56 62 77 62H135', '#ffffff', 8) +
    k.oval(161, 168, 94, 94, 'steel') +
    k.oval(164, 173, 88, 85, '#fff3d6') +
    k.oval(164, 130, 15, 15, 'navy') +
    k.oval(164, 206, 15, 15, 'navy') +
    k.oval(104, 168, 12, 12, 'steel') +
    k.oval(99, 164, 5, 5, '#ffffff') +
    [130, 206]
      .map(
        (y) =>
          k.line(k.d`M${tip} ${y}H${grip - 33}`, '#576981', 18) +
          k.line(k.d`M${tip + 2} ${y - 3}H${grip - 33}`, '#cddeed', 10)
      )
      .join('') +
    k.line(k.d`M${grip} 168C${grip + 130} 168 421 283 518 294`, 'navy', 23) +
    k.at(
      grip,
      168,
      box(k, 60, 0, 36, 46, 'navy', 9) +
        relief(k, 'M-43-70H-2Q42-67 50-30V30Q42 67-2 70H-43Z', 'navy', 6) +
        box(k, -41, 0, 29, 148, 'blue', 14) +
        k.line('M-17-48Q13-50 24-24', '#a8bde6', 7) +
        k.line('M-5-13V15M13-11V12', '#65789f', 6)
    )
  );
}

export function hanger(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.line('M-30-91C-33-136 42-136 34-90Q34-78 3-59V-33', 'navy', 13) +
      k.line('M0-41L-170 57Q-198 77-167 87H163Q200 87 169 56Z', '#8a4922', 23) +
      k.line('M0-45L-170 53Q-198 73-167 83H163Q200 83 169 52Z', 'wood', 17) +
      k.line('M-9-46L-121 17', '#ffd697', 5) +
      box(k, 0, -41, 50, 24, 'gold', 12),
    { scale, angle }
  );
}

function towel(k, t) {
  return (
    k.line('M41 78H431', 'navy', 17) +
    k.oval(42, 78, 18, 18, 'steel') +
    k.oval(432, 78, 18, 18, 'steel') +
    k.at(
      243,
      79,
      box(k, 10, 89, 209, 211, 'pine', 14) +
        relief(k, k.pill(-4, 108, 211, 240, 12), 'teal', 6) +
        k.line('M-102 181H94M-102 201H94', '#fff2c6', 9) +
        k.line('M-89 14Q-89 3-74 0H52', '#b3eee3', 7) +
        repeat(13, (i) => k.line(k.d`M${-98 + i * 16} 228v14`, '#fff8dd', 5)),
      { angle: 2 * k.swing(t) }
    ) +
    drop(k, 380, 157 + 155 * t, 0.73 * k.beat(t, 0, 1), 'blue')
  );
}

export function tumbler(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.shadow(0, 110, 141) +
      relief(k, 'M-111-126H111L90 86Q86 111 0 111Q-88 110-91 86Z', '#b7edfb', 7) +
      k.oval(0, -126, 111, 25, 'paper') +
      k.oval(0, -126, 99, 19, '#9dd2e9') +
      k.path('M-93-53H93L79 87Q0 109-78 87Z', 'sky') +
      k.at(0, -54, k.oval(0, 0, 93, 17, '#5cc3ea'), { angle: 3 * k.swing(t) }) +
      k.line('M-86-92L-67 58M-54 78L-38 81', '#ffffff', 9, 0.82) +
      bubbles(k, 17, 68, t, 3, 8),
    { scale }
  );
}

export function mug(k, x, y, scale, t, tone = 'coral') {
  return k.at(
    x,
    y,
    k.shadow(0, 90, 132) +
      k.line('M68-37Q160-79 148-7Q142 37 81 44', k.ink(tone), 27) +
      k.line('M68-42Q160-84 148-12Q142 32 81 39', tone, 22) +
      relief(k, 'M-96-75H96V45Q96 88 61 88H-57Q-97 87-96 48Z', tone, 8) +
      k.oval(0, -77, 96, 23, 'paper') +
      k.oval(0, -74, 85, 16, '#6c3629') +
      k.line('M-72-38V46', '#fff1d2', 9, 0.76) +
      k.heart(1, 8, 44, 'paper') +
      k.steam(1, -91, t, { size: 40 }),
    { scale }
  );
}

/** The stopper slips behind the front lip, then comes free of the bottle. */
function neck(k, x, y, inside) {
  return k.at(
    x,
    y,
    relief(k, 'M-49 14H49L55 91Q62 121 106 151V228H-106V151Q-58 117-55 91Z', 'pine', 6) +
      k.line('M-32 31L-36 90Q-39 108-54 123', '#8cebb8', 10, 0.74) +
      k.oval(0, 0, 61, 19, 'leaf') +
      k.oval(0, 0, 46, 12, '#124536') +
      inside +
      k.path('M-61 0Q0 35 61 0V22Q60 46 0 46Q-64 44-61 22Z', 'leaf') +
      k.line('M-51 9Q-19 25 25 18', '#bcf4aa', 5, 0.8) +
      k.line('M-53 40Q0 66 53 40', '#113e38', 7, 0.64)
  );
}

function corkscrew(k, t) {
  const pull = k.hold(t, 0.09, 0.43, 0.66, 0.94);
  return (
    neck(
      k,
      235,
      285,
      k.at(
        0,
        -173 - 66 * pull,
        box(k, 0, 167, 83, 68, 'wood', 11) +
          k.oval(0, 133, 41, 9, '#ffd3a0') +
          k.line('M-29 158h7M0 178h6M22 160h4M-24 186h5', '#7b3b22', 5) +
          k.line('M0 0V41Q-48 54 1 69T0 99T0 128L0 142', 'navy', 13) +
          k.line('M-3 7V39Q-50 51-3 66T-3 96T-3 125', 'steel', 7) +
          relief(k, k.pill(0, 0, 255, 58, 28), 'wood', 8) +
          k.line('M-100-10H79', '#ffd7a3', 8) +
          box(k, 0, 6, 60, 61, 'steel', 12),
        { angle: 3 * k.swing(t, 2) }
      )
    ) + k.burst(235, 249, 74, k.span(t, 0.23, 0.59), { count: 6, width: 8 })
  );
}

function opener(k, t) {
  const tilt = k.hold(t, 0.1, 0.4, 0.63, 0.95);
  const pop = k.hold(t, 0.29, 0.54, 0.59, 0.86);
  const tool = (shape) => k.at(155, 162 - 22 * tilt, shape, { angle: 8 - 31 * tilt });
  return (
    neck(k, 147, 204, '') +
    tool(
      k.line('M48 0H254', 'navy', 54) +
        k.line('M86-5H247', 'teal', 45) +
        k.line('M89-15H228', '#b9eff0', 6) +
        k.line('M-77 21Q-91-38-56-51Q-20-64 31-50Q71-42 64-4L60 23', 'navy', 26) +
        k.line('M-78 16Q-90-38-55-54Q-20-66 31-51Q70-42 63-6L60 21', 'steel', 21)
    ) +
    k.at(
      147 - 59 * pop - 9 * tilt,
      192 - 25 * tilt - 104 * pop,
      box(k, 0, 0, 125, 32, 'red') +
        k.oval(0, -14, 62, 15, 'coral') +
        k.line('M-43-18Q-22-25 12-23', '#ffcea1', 5) +
        repeat(9, (i) => box(k, -54 + 13.5 * i, 7, 6, 20, '#a73731', 2)),
      { angle: -9 * tilt - 31 * pop }
    ) +
    tool(
      k.line('M-76 18Q-80 47-49 48H34Q58 48 61 21', 'steel', 21) +
        relief(k, 'M-31 45V31Q-30 20-18 20H13Q26 20 26 31V45Z', 'steel', 5) +
        k.line('M-48 42H-29M-23 27H9', '#ffffff', 5)
    ) +
    k.burst(87, 79, 54, k.span(t, 0.31, 0.7))
  );
}

function sink(k, t) {
  return (
    box(k, 227, 279, 83, 166, 'steel', 24) +
    k.shadow(232, 329, 115) +
    relief(k, 'M58 179Q60 262 228 269Q382 262 405 177Z', 'paper', 8) +
    k.oval(232, 175, 177, 54, 'paper') +
    k.oval(232, 177, 146, 40, 'steel') +
    k.oval(232, 188, 128, 27, '#c7e9ef') +
    k.oval(232, 199, 24, 10, 'navy') +
    tap(k, 205, 105, 0.9, 0.87, t) +
    box(k, 351, 150, 62, 27, 'pink', 13)
  );
}

function tub(k, t) {
  return (
    k.shadow(235, 316, 206) +
    k.line('M105 290v25M367 290v25', 'navy', 20) +
    relief(k, 'M43 149L430 149Q425 290 360 296H112Q55 294 43 149Z', 'paper', 9) +
    k.oval(237, 152, 196, 45, 'paper') +
    k.oval(237, 148, 174, 31, 'sky') +
    k.line('M83 214Q89 243 117 258', '#b9d1da', 8) +
    tap(k, 99, 87, 0.72, 0.9, t) +
    k.bird(305, 151 + 5 * k.swing(t), 84, {
      tone: 'gold',
      flip: true,
      open: k.beat(t, 0.42, 0.59),
    }) +
    repeat(12, (i) =>
      k.oval(99 + 25 * i, 169 + 5 * k.swing(t, 2, i / 5), 23, 18 + 5 * Math.sin(i), '#ffffff')
    ) +
    bubbles(k, 212, 136, t, 5, 12) +
    k.note(376, 67, 25, 'navy', true)
  );
}

function attic(k, t) {
  return (
    k.path('M-10 237L239-28L492 237V360H-10Z', 'wood') +
    k.line('M-12 243L240-11L492 243M1 281H478M244 9V272', '#7a4538', 21) +
    k.line('M111 126H368', '#a0653a', 23) +
    k.oval(237, 109, 59, 59, 'cream') +
    k.oval(237, 109, 49, 49, 'sky') +
    k.line('M237 60V157M191 109H284', '#fff6cf', 9) +
    k.path('M218 103L270 120L408 293L129 297Z', '#fff2b0', 0.29) +
    movingBox(k, 147, 322, 0.88, 1) +
    movingBox(k, 317, 314, 0.8) +
    k.at(369, 223, k.line('M-8 67V-94Q-17-121 5-121M22 67V-94Q15-122 32-122', 'teal', 16), {
      angle: -24,
    }) +
    repeat(7, (i) => k.oval(189 + i * 20, 182 + 27 * k.swing(t, 1, i / 7), 3, 3, '#fff1c7', 0.72))
  );
}

function terrace(k, t) {
  return (
    k.sun(383, 69, 34, t) +
    k.path('M0 189Q107 84 268 165Q383 93 480 147V285H0Z', 'leaf') +
    plankFloor(k, 262) +
    repeat(10, (i) => box(k, 19 + 49 * i, 212, 12, 120, 'cream', 5)) +
    box(k, 231, 143, 520, 22, 'wood') +
    k.table(191, 317, 237, 119) +
    plate(k, 141, 196, 58) +
    bun(k, 141, 176, 0.37) +
    k.cup(233, 194, 62, { tone: 'teal', band: '', steam: t }) +
    k.plant(378, 309, 151, { pot: 'coral', sway: k.swing(t, 2) })
  );
}

export const pictures = {
  mebel: scene(
    'mint',
    (k, t) =>
      cabinet(k, 138, 293, 0.68) +
      lamp(k, 122, 129, 0.57, 0.8 + 0.2 * k.swing(t)) +
      armchair(k, 313, 306, 0.95, 'coral', cushion(k, 0, -131, 0.48, -9, 'gold', k.swing(t)))
  ),
  szuflada: scene(
    'sky',
    (k, t) =>
      cabinet(k, 237, 309, 1.07, k.hold(t, 0.13, 0.42, 0.71, 0.97)) +
      k.arrow(363, 85, 423, 164, { width: 10, tone: 'teal' })
  ),
  kanapa: scene(
    'butter',
    (k, t) =>
      sofa(
        k,
        239,
        297,
        1.05,
        'teal',
        cushion(k, -79, -124, 0.45, -18, 'coral', k.swing(t)) +
          k.bird(41, -80, 88, { tone: 'plum', blink: 0.98, sy: 1 + 0.03 * k.swing(t, 2) })
      ) + k.zzz(329, 121, t, { size: 20 })
  ),
  poduszka: scene('sky', pillow),
  kołdra: scene(
    'lilac',
    (k, t) =>
      bed(k, 240, 313, 1.1, 0.94 + 0.06 * k.swing(t, 2), 'coral') +
      k.arrow(348, 47, 333, 166, { width: 11, tone: 'navy' })
  ),
  koc: scene('lilac', blanket),
  pościel: scene(
    'mint',
    (k, t) =>
      k.shadow(237, 313, 183) +
      folded(k, 234, 268, 1.2, 'blue') +
      folded(k, 245, 219, 1.19, 'paper', 'blue') +
      folded(k, 239, 169, 1.1, 'teal') +
      cushion(k, 244, 103, 0.78, -5, 'paper', k.swing(t, 2)) +
      k.sparkle(83, 137, 19 * k.beat(t, 0.15, 0.66))
  ),
  dywan: scene(
    'peach',
    (k, t) =>
      k.at(238, 167, carpet(k, 0, 0, 1.07, 'coral', 0.99 + 0.04 * k.swing(t)), { angle: -9 }) +
      k.sparkle(349, 204, 19 * k.beat(t, 0.2, 0.72))
  ),
  lustro: scene(
    'lilac',
    (k, t) =>
      mirror(k, 237, 178, 0.98, t, cat(k, t, -2, 20, 0.72, { angle: 8 * k.swing(t) })) +
      k.sparkle(356, 102, 18 * k.beat(t, 0.23, 0.57))
  ),
  parapet: scene(
    'peach',
    (k, t) =>
      k.window(238, 111, 286, 193, { open: 0.38, inside: k.sun(-39, -38, 30, t) }) +
      k.plant(155, 226, 159, { sway: k.swing(t) }) +
      k.letter(319, 202, 98, { tone: 'paper' }) +
      box(k, 237, 238, 427, 43, 'wood') +
      k.arrow(239, 323, 239, 263, { tone: 'navy', width: 12 })
  ),
  podłoga: scene('mint', floor),
  ściana: scene('peach', pictureWall),
  dach: scene('sky', roof),
  sypialnia: scene('night', room),
  pralka: scene('lilac', wash),
  zmywarka: scene('mint', dishes),
  piekarnik: scene('butter', oven),
  gniazdko: scene('peach', socket, 0.22),
  klamka: scene(
    'mint',
    (k, t) =>
      box(k, 105, 159, 513, 470, 'wood') +
      box(k, 383, 182, 32, 460, 'cream') +
      relief(k, k.pill(288, 173, 110, 256, 47), 'navy', 8) +
      k.oval(288, 125, 35, 35, 'steel') +
      k.oval(288, 220, 15, 15, '#151834') +
      box(k, 288, 237, 15, 31, '#151834') +
      k.at(
        288,
        125,
        relief(k, k.pill(-83, 0, 219, 47, 21), 'gold', 7) + k.line('M-172-10H-66', '#fff2ad', 7),
        { angle: -22 * k.beat(t, 0.23, 0.82) }
      )
  ),
  wieszak: scene(
    'sky',
    (k, t) => k.line('M0 53H480', 'steel', 19) + hanger(k, 242, 182, 1.11, 7 * k.swing(t))
  ),
  próg: scene(
    'mint',
    (k, t) =>
      k.door(238, 281, 247, { open: 0.54 + 0.2 * k.swing(t), room: 'day' }) +
      box(k, 242, 283, 249, 28, 'wood') +
      box(k, 244, 274, 247, 11, 'gold') +
      k.arrow(423, 188, 356, 275, { width: 12 })
  ),
  ręcznik: scene('lilac', towel),
  łyżka: scene(
    'peach',
    (k, t) =>
      k.shadow(231, 302, 132) +
      spoon(
        k,
        172,
        99,
        -36 + 3 * k.swing(t),
        1.31,
        'steel',
        k.oval(0, 5, 24, 32, 'gold') + shine(k, -11, -7, 0, 0.49)
      ) +
      drop(k, 139, 145 + 125 * t * t, 0.82 * k.beat(t, 0, 1), 'gold')
  ),
  widelec: scene(
    'mint',
    (k, t) =>
      k.shadow(252, 312, 134) +
      fork(k, 190, 102, -24 + 2 * k.swing(t), 1.18) +
      k.line(
        k.d`M132 113Q190 79 238 122T${300 + 18 * k.swing(t, 2)} 149M144 124Q190 92 225 128T302 171`,
        'gold',
        9
      )
  ),
  szklanka: scene('lilac', (k, t) => tumbler(k, 240, 200, 1.1, t)),
  kubek: scene('mint', (k, t) => mug(k, 202, 208, 1.09, t)),
  korkociąg: scene('peach', corkscrew),
  otwieracz: scene('butter', opener, 0.52),
  materac: scene(
    'peach',
    (k, t) =>
      k.shadow(225, 299, 191) +
      mattress(k, 239, 286, 1.06, 'paper', k.beat(t, 0.36, 0.66)) +
      k.bird(231, 140 + 63 * k.beat(t, 0.33, 0.65), 93, {
        wing: k.beat(t, 0.19, 0.51),
        tone: 'teal',
      }),
    0.28
  ),
  prześcieradło: scene(
    'mint',
    (k, t) =>
      mattress(k, 239, 269, 0.99) +
      k.at(
        225 - 22 * k.beat(t, 0.13, 0.75),
        189 - 39 * k.beat(t, 0.13, 0.75),
        relief(
          k,
          'M-183-17L-104-110H112L142-64Q78-38 96 24Q97 79 42 100L13 106L-38 127L-91 122L-149 129L-181 123Z',
          'paper',
          5
        ) +
          k.path('M48 99Q74 73 43 2L134-66Q86-37 96 24Q97 79 48 99Z', 'cream') +
          k.line('M-172-6Q-75 9 42-1M-141 21l-7 92M-54 12l-7 87M43 4Q68 48 45 93', '#d8c6b8', 6)
      ),
    0.57
  ),
  zasłona: scene('peach', (k, t) => curtains(k, t, false), 0.32),
  firanka: scene('mint', (k, t) => curtains(k, t, true)),
  umywalka: scene('lilac', sink),
  wanna: scene('sky', tub),
  strych: scene('dusk', attic),
  taras: scene('sky', terrace),
};
