import { box, repeat, relief, scene, coin, cat, leaf } from './stage.mjs';
import { armchair, sofa } from './furniture.mjs';
import { shirt, shoe, jacket } from './wardrobe.mjs';
import { appliance, hanger } from './home.mjs';
import { lemon, tomato, carrot, raspberry } from './produce.mjs';
import { bun } from './kitchen.mjs';
import { truck } from './renting.mjs';
import { diner } from './cooking.mjs';

export function receipt(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-96 129V-131H96V129' + 'l-8-9l-8 9'.repeat(12) + 'Z', 'paper', 7) +
      box(k, -2, -91, 107, 17, 'teal') +
      repeat(4, (i) =>
        k.at(0, -54 + 26 * i, k.line(k.d`M-74 0h${i % 2 ? 70 : 90}M48 0h24`, '#bba890', 8))
      ) +
      k.line('M-74 44H74', '#ac9583', 4) +
      k.line('M-66 59h60M28 59h43', 'navy', 7) +
      repeat(21, (i) => box(k, -69 + 7 * i, 91, i % 3 ? 3 : 6, 27, 'navy', 1)),
    { angle, scale }
  );
}

export function priceTag(k, x, y, scale, tone = 'coral', angle = 0, number = '') {
  return k.at(
    x,
    y,
    relief(
      k,
      'M-66-38Q-66-50-56-60L-11-106Q0-117 12-106L57-62Q66-53 66-39V77Q66 90 53 90H-53Q-66 90-66 77Z',
      tone,
      6
    ) +
      k.oval(0, -74, 15, 15, 'cream') +
      k.oval(0, -74, 9, 9, 'navy') +
      (number
        ? k.write(number, 0, 13, 51, 'paper')
        : k.line('M-28 45L28-19', 'paper', 10) +
          k.line(k.disc(-26, -13, 13) + k.disc(27, 39, 13), 'paper', 8)),
    { angle, scale }
  );
}

export function basket(k, x, y, scale, tone = 'coral', inside = '', lift = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 83, 159) +
      k.oval(0, -43, 159, 39, k.ink(tone)) +
      inside +
      k.line('M-81-39Q0-219 101-39', 'navy', 19) +
      relief(k, 'M-152-46H152L121 69Q0 90-121 69Z', tone, 7) +
      repeat(8, (i) => box(k, -99 + i * 28, 16, 13, 73, k.ink(tone), 6, 0.68)) +
      box(k, 0, -49, 334, 30, tone, 13) +
      k.line('M-147-54H141', '#fff2c4', 6, 0.71) +
      k.at(
        0,
        -36,
        k.line('M-77-2L-46-101Q-43-108-34-108H38Q48-108 50-100L81-2', 'navy', 16) +
          box(k, 0, -107, 91, 28, 'gold', 12),
        { sy: 1 - lift }
      ) +
      k.oval(-77, -40, 14, 14, 'navy') +
      k.oval(81, -40, 14, 14, 'navy') +
      k.oval(-77, -40, 8, 8, 'steel') +
      k.oval(81, -40, 8, 8, 'steel'),
    { scale }
  );
}

export function parcel(k, x, y, scale, angle = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 99, 157) +
      k.path('M-131-55L-33-116L130-72V58L38 110L-131 73Z', 'wood') +
      k.path('M-131-55L-33-116L130-72L38-13Z', '#ffdc9c') +
      k.path('M-131-55L38-13V110L-131 73Z', '#e7a75d') +
      k.path('M-72-40L24-101L67-89L-30-30V3L-45-3L-56 4L-72-4Z', 'paper') +
      k.line('M-120-49L33-11', '#fff1b7', 4) +
      k.at(
        -60,
        33,
        box(k, 0, 0, 89, 43, 'paper', 5) +
          repeat(12, (i) => box(k, -36 + i * 6, 0, i % 3 ? 2 : 5, 27, 'navy', 1)),
        { angle: 12 }
      ) +
      k.line('M67 58V10M57 25L67 9L77 17M98 41V-8M88 8L98-9L109 4M57 73L111 44', '#6e371d', 6),
    { angle, scale }
  );
}

export function jar(k, x, y, scale, tone = 'red', angle = 0) {
  return k.at(
    x,
    y,
    k.shadow(0, 81, 75) +
      box(k, 0, 5, 131, 157, 'cream', 26) +
      box(k, 0, 9, 119, 135, tone, 22) +
      box(k, 0, -69, 129, 34, 'navy', 10) +
      k.line('M-50-75H42', '#9caac5', 5) +
      k.oval(0, 8, 44, 41, 'paper') +
      k.oval(0, 15, 21, 21, tone) +
      leaf(k, 0, 5, -25, 0.54) +
      k.line('M-51-34v59', '#ffffff', 5, 0.76),
    { angle, scale }
  );
}

export function stall(k, x, y, scale, tone = 'coral', goods = '') {
  return k.at(
    x,
    y,
    k.shadow(0, -3, 175) +
      k.line('M-128-7V-217M128-7V-217', '#7a4129', 17) +
      relief(k, k.pill(0, -51, 287, 100, 9), 'wood', 6) +
      repeat(7, (i) => box(k, -120 + i * 40, -49, 31, 76, '#edb573', 5)) +
      goods +
      box(k, 0, -108, 320, 26, 'cream') +
      repeat(8, (i) =>
        k.at(
          -140 + 40 * i,
          -217,
          k.path('M-20 1V-17H20V0Q20 22 0 22Q-20 22-20 1Z', i % 2 ? 'cream' : tone) +
            k.path(
              k.d`M-20-17L${-18 + (3.5 - i) * 6}-61H${16 + (3.5 - i) * 6}L20-17Z`,
              i % 2 ? 'paper' : tone
            ) +
            k.path('M-20-17H20V-6H-20Z', '#863d29', 0.15)
        )
      ),
    { scale }
  );
}

export function hat(k, x, y, scale = 1, tone = 'plum', angle = 0) {
  return k.at(
    x,
    y,
    k.oval(1, 5, 152, 42, k.ink(tone)) +
      k.oval(0, 0, 153, 42, tone) +
      k.path('M-106-1L-88-85Q-80-121-11-100Q76-126 90-79L104 2Q21 27-106-1Z', tone) +
      k.path('M-97-40Q0-13 97-40L103-9Q6 21-103-8Z', 'gold') +
      k.line('M-72-67Q-68-87-35-82', '#fff2c4', 9, 0.64) +
      box(k, 22, -17, 48, 32, 'navy') +
      box(k, 22, -17, 30, 18, 'gold', 4),
    { scale, angle }
  );
}

function tryOn(k, t) {
  const lower = k.hold(t, 0.1, 0.4, 0.7, 1);
  return (
    box(k, 191, 325, 193, 142, 'teal', 29) +
    cat(k, t, 194, 221, 1.08, { mood: 'joy' }) +
    hat(k, 190, 107 + 41 * lower, 0.87, 'plum', -8 + 4 * k.swing(t)) +
    hat(k, 367, 292, 0.58, 'coral', 14) +
    k.sparkle(100, 135, 18 * k.beat(t, 0.33, 0.6))
  );
}

function safetySeal(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path('M-41 22L-51 108L-19 87L4 105L8 16Z', 'red') +
      k.path('M39 22L51 110L18 89L-4 105L-9 10Z', 'coral') +
      k.path(k.scallop(0, 0, 69, 12), 'gold') +
      k.oval(0, 0, 54, 54, 'paper') +
      k.check(0, 0, 41, 'leaf', k.hold(t, 0.07, 0.39, 0.85, 1)),
    { scale }
  );
}

function wrapped(k, t) {
  const shift = 9 * k.swing(t);
  return (
    k.shadow(239, 302, 181) +
    k.at(
      230,
      177,
      relief(k, k.pill(0, 0, 194, 265, 14), 'teal', 8) +
        box(k, 0, -114, 69, 12, 'navy') +
        box(k, 0, 14, 170, 213, '#a5e1e9', 22) +
        [-1, 1]
          .map((s) =>
            k.at(
              0,
              0,
              k.line('M-27 53L40-64', 'steel', 18) + k.line(k.disc(-30, 60, 24), 'coral', 14),
              { sx: s, angle: s * 4 }
            )
          )
          .join('') +
        k.oval(0, 2, 9, 9, 'navy') +
        k.line('M-64-54L-38-79M-65-5L0-69M36 21L59-3', '#ffffff', 9, 0.82),
      { angle: -11 + shift }
    ) +
    k.sparkle(347, 132, 19 * k.beat(t, 0.18, 0.62))
  );
}

function fittingRoom(k, t) {
  const part = k.hold(t, 0.08, 0.47, 0.71, 0.96);
  return (
    box(k, 237, 196, 273, 258, '#78466d') +
    box(k, 230, 191, 243, 236, 'cream') +
    hanger(k, 246, 132, 0.43) +
    shirt(k, 251, 198, 0.57, 'teal', 5 * k.swing(t)) +
    k.at(
      358,
      70,
      k.path('M-263 0H19Q11 124 39 252Q0 265-47 251Q-107 276-142 251Q-229 270-265 250Z', 'plum') +
        repeat(6, (i) => k.line(k.d`M${-248 + 45 * i} 12q-23 95 6 221`, '#65468f', 14, 0.53)),
      { sx: 1 - 0.8 * part }
    ) +
    k.line('M65 57H408', 'navy', 14) +
    k.oval(57, 57, 15, 15, 'gold') +
    k.oval(420, 57, 15, 15, 'gold') +
    k.at(93, 187, priceTag(k, 0, 0, 0.56, 'coral', -11), { angle: 5 * k.swing(t) })
  );
}

function cart(k, t) {
  const nudge = 14 * k.swing(t, 2);
  return (
    k.shadow(237, 302, 176) +
    k.at(
      227 + nudge,
      178,
      k.line('M-162-112H-115L-64 75H136', 'navy', 14) +
        k.line('M-176-113h57', 'coral', 29) +
        k.path('M-96-64H165L132 50H-64Z', '#cbeffa', 0.72) +
        repeat(5, (i) => k.line(k.d`M${-62 + 48 * i}-64L${-38 + 37 * i} 48`, 'steel', 10)) +
        k.line('M-96-64H165L132 50H-64ZM-80-23H151M-74 10H143', '#556887', 10) +
        k.line('M-96-65H165', 'teal', 17) +
        [-54, 122]
          .map((x) =>
            k.at(
              x,
              101,
              k.oval(0, 0, 26, 26, 'navy') +
                k.oval(0, 0, 16, 16, 'steel') +
                k.oval(0, 9, 4, 4, 'navy'),
              { angle: 6 * nudge }
            )
          )
          .join('')
    )
  );
}

function bag(k, t) {
  const sway = 5 * k.swing(t);
  return (
    k.shadow(240, 291, 162) +
    k.at(
      240,
      44,
      k.line('M-89 84Q-38-108 47 79M-38 80Q63-115 91 89', 'teal', 19) +
        carrot(k, 27, 73, 0.59, 32) +
        bun(k, -61, 86, 0.64, 9) +
        tomato(k, 63, 103, 0.61) +
        relief(k, 'M-119 68L118 66L143 232Q112 252 63 241H-113Q-153 232-119 68Z', 'teal', 6) +
        k.line('M-93 99Q-2 277 87 99', '#146967', 11) +
        k.line('M-90 94Q-2 265 84 94', '#d5f4b2', 11) +
        leaf(k, -28, 219, -17, 0.94),
      { angle: sway }
    )
  );
}

function shelf(k, t) {
  return (
    k.line('M87 220V304L172 220M391 220V304L306 220', 'navy', 16) +
    k.line('M91 225V286M395 225V285', 'steel', 5) +
    k.path('M34 205L58 172H409L441 205Z', '#e5ac70') +
    relief(k, k.pill(237, 220, 413, 37, 8), 'wood', 6) +
    k.line('M56 215H200M230 215H284', '#ffdb95', 5) +
    jar(k, 111, 125, 0.82, 'red') +
    jar(k, 222, 142, 0.62, 'plum') +
    jar(k, 316, 132, 0.74, 'orange') +
    k.arrow(434, 63, 402, 191, { tone: 'coral', width: 11, grow: 0.91 + 0.08 * k.swing(t) })
  );
}

function ticketValue(k, t) {
  const deposit = k.hold(t, 0.12, 0.57, 0.78, 1);
  const mark =
    box(k, 0, 0, 89, 46, 'blue', 8) +
    repeat(3, (i) => box(k, -28 + i * 28, -6, 19, 17, 'paper', 3)) +
    k.oval(-26, 22, 10, 10, 'navy') +
    k.oval(26, 22, 10, 10, 'navy');
  return (
    k.shadow(236, 294, 190) +
    k.at(
      325,
      231,
      box(k, -41, 53, 25, 40, 'pink') +
        box(k, 42, 53, 25, 40, 'pink') +
        k.line('M63-14Q111-27 90-48Q72-57 71-32Q71-7 110-23', 'pink', 8) +
        relief(k, 'M-79-14Q-84-50-61-65L-44-44C89-92 124 48 10 54Q-61 61-79-14Z', 'pink', 5) +
        k.oval(-71, 12, 29, 25, 'coral') +
        k.oval(-82, 11, 4, 8, 'wine') +
        k.oval(-65, 11, 4, 8, 'wine') +
        k.oval(-42, -13, 7, 9, 'navy') +
        k.oval(-43, -16, 3, 3, 'paper') +
        k.line('M-16-43H27', 'wine', 8) +
        k.line('M36-33Q59-24 63-3', '#ffdada', 7)
    ) +
    k.clip('M270 0H401V189H270Z', coin(k, 330, 68 + 150 * deposit, 34, 0.16 * k.swing(t, 2))) +
    k.ticket(131, 171, 210, { tone: 'gold', mark, angle: -14 }) +
    k.sparkle(382, 153, 19 * k.beat(t, 0.38, 0.66))
  );
}

function piano(k, t) {
  return (
    k.shadow(226, 307, 196) +
    box(k, 98, 247, 26, 132, 'wood') +
    box(k, 344, 247, 26, 132, 'wood') +
    relief(k, k.pill(221, 140, 318, 164, 9), '#704231', 8) +
    k.line('M83 76H348M92 159H343', '#cf9565', 5) +
    k.line('M98 140l42-26M152 137l13-10M286 126l41-28', '#ac765d', 6) +
    repeat(16, (i) => box(k, 71 + 20 * i, 192, 18, 57, 'paper', 2)) +
    [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15]
      .map((i) => box(k, 61 + 20 * i, 179, 11, 34, 'navy', 2))
      .join('') +
    k.line('M294 68L343 127', '#c7926e', 5) +
    priceTag(k, 371, 183, 0.56, 'teal', -12 + 6 * k.swing(t), '2') +
    k.note(192, 119, 26, 'gold', true)
  );
}

function counter(k, y) {
  return (
    box(k, 240, y + 65, 510, 137, 'wood') +
    box(k, 240, y, 505, 21, 'cream') +
    k.line(k.d`M18 ${y + 31}h115M157 ${y + 31}h42M327 ${y + 46}h106`, '#9b4d25', 6, 0.48)
  );
}

function sell(k, t) {
  const sale = k.hold(t, 0.09, 0.62, 0.74, 0.96);
  const x = 282 + 52 * sale;
  const y = 123 + 18 * sale;
  const money = 322 - 78 * sale;
  return (
    box(k, 117, 249, 139, 112, 'teal', 39) +
    k.line(k.d`M153 224Q${x - 26} 244 ${x} ${y}`, 'teal', 32) +
    cat(k, t, 117, 158, 0.85, { mood: 'joy', angle: -3 * sale }) +
    k.path('M92 218L120 231L147 217L128 245H112Z', 'cream') +
    k.at(
      x,
      y,
      k.line('M-60 0H60', 'steel', 21) +
        [-1, 1]
          .map((s) =>
            k.at(
              s * 59,
              0,
              box(k, 0, 0, 36, 85, 'navy', 11) +
                box(k, 24 * s, 0, 19, 48, 'teal') +
                k.line('M-8-28V12', '#aabae0', 5)
            )
          )
          .join('') +
        k.oval(0, 4, 23, 24, 'orange') +
        k.line('M-14-6L-14 3M-4-10L-4 3', '#a85429', 3),
      { angle: -9 + 12 * sale }
    ) +
    counter(k, 257) +
    k.oval(69, 247, 20, 16, 'orange') +
    k.hand(money - 8, 238, 84, { pose: 'open', whose: 'teodor', angle: -97 }) +
    coin(k, money + 26, 222, 33, 0.11 * k.swing(t)) +
    k.sparkle(money + 9, 192, 15 * k.beat(t, 0.46, 0.78)) +
    repeat(10, (i) =>
      k.at(
        24 + 48 * i,
        17,
        k.path('M-24-20H24V9Q23 34 0 34Q-24 34-24 9Z', i % 2 ? 'cream' : 'coral')
      )
    )
  );
}

function haggle(k, t) {
  const offer = k.hold(t, 0.24, 0.47, 0.71, 0.98);
  return (
    diner(k, t, 107, 192, 0.77, 'smile', 4 * offer, 'navy') +
    box(k, 368, 277, 125, 100, 'teal', 26) +
    k.line('M334 237Q365 275 402 237', '#ffefc9', 9) +
    cat(k, t, 367, 191, 0.77, { tone: 'cream', mood: 'worried', angle: -4 * offer }) +
    k.at(
      265,
      209 - 12 * offer,
      relief(k, k.pill(0, 0, 71, 97, 9), 'navy', 6) +
        box(k, 0, -24, 52, 21, '#b3e4d7', 4) +
        repeat(9, (i) =>
          box(
            k,
            -19 + (i % 3) * 19,
            2 + Math.floor(i / 3) * 16,
            14,
            11,
            i === 8 ? 'coral' : 'paper',
            3
          )
        ) +
        k.oval(35, 21, 15, 20, 'cream'),
      { angle: 11 + 4 * offer }
    ) +
    counter(k, 285) +
    jar(k, 176, 248, 0.45, 'plum') +
    k.oval(63, 277, 20, 13, 'orange') +
    k.oval(409, 277, 22, 14, 'cream') +
    k.speech(109, 68, 124, 70, k.write('10', 0, 0, 40, 'navy'), { to: [131, 131] }) +
    k.at(362, 65, k.speech(0, 0, 114, 67, k.write('7', 0, 0, 42, 'navy'), { to: [-18, 60] }), {
      scale: 0.77 + 0.28 * offer,
    })
  );
}

function extraCharge(k, t) {
  const pay = k.hold(t, 0.06, 0.56, 0.8, 0.98);
  const x = 393 - 52 * pay;
  const y = 97 + 99 * pay;
  return (
    k.shadow(237, 302, 191) +
    k.at(
      137,
      214,
      repeat(8, (i) =>
        k.at(
          -63 + 18 * i,
          -68 - 13 * Math.sin(i),
          relief(k, k.pill(0, 0, 18, 119, 4), 'gold', 4) + k.line('M-4-49V-18', '#fff0ad', 5),
          { angle: -14 + 4 * i }
        )
      ) +
        relief(k, 'M-88-59Q0-15 88-59L65 67Q0 90-63 66Z', 'coral', 8) +
        k.path('M-82-37Q0-1 83-37L78-12Q0 14-78-11Z', 'cream') +
        k.star(0, 35, 23, 'gold')
    ) +
    repeat(3, (i) => k.at(307, 276 - 15 * i, coin(k, 0, 0, 57), { sy: 0.34 })) +
    k.line('M253 157h39M272 137v40', 'navy', 10) +
    coin(k, x, y, 43, 0.09 * k.swing(t, 2)) +
    k.hand(x + 17, y - 29, 81, { angle: -148, pose: 'grab', whose: 'szarlotka' })
  );
}

export const pictures = {
  przymierzyć: scene('sky', tryOn),
  promocja: scene(
    'mint',
    (k, t) =>
      basket(
        k,
        204,
        217,
        0.91,
        'teal',
        lemon(k, -76, -66, 0.94) + lemon(k, 44, -89, 0.99) + lemon(k, 0, -57, 0.81),
        0.97
      ) + priceTag(k, 363, 149, 1.03, 'coral', 16 + 5 * k.swing(t))
  ),
  paragon: scene(
    'mint',
    (k, t) =>
      k.shadow(239, 316, 163) +
      receipt(k, 239, 168, 1.06, -6 + 4 * k.swing(t)) +
      coin(k, 349, 266, 47, 0.16 * k.swing(t, 2))
  ),
  zwrot: scene('peach', (k, t) => {
    const back = k.hold(t, 0.1, 0.59, 0.73, 0.98);
    const x = 304 - 90 * back;
    return (
      k.at(
        96,
        174,
        box(k, 0, 9, 119, 106, 'cream') +
          box(k, -23, 18, 44, 71, 'sky') +
          box(k, 29, 30, 34, 63, 'navy') +
          repeat(5, (i) =>
            k.at(-62 + i * 31, -43, k.path('M-15-30H16V9Q0 35-15 9Z', i % 2 ? 'cream' : 'coral'))
          )
      ) +
      counter(k, 250) +
      receipt(k, 369, 141, 0.37, 11) +
      parcel(k, x, 195, 0.55) +
      k.hand(x + 49, 201, 81, { angle: -95, pose: 'grab', whose: 'rudek' }) +
      k.arrow(367, 89, 97, 83, { tone: 'blue', bend: -76, width: 11, grow: 0.79 + 0.21 * back })
    );
  }),
  wymienić: scene(
    'mint',
    (k, t) =>
      shoe(k, 107, 191, 0.67, 'blue') +
      shoe(k, 346, 187, 0.89, 'coral') +
      k.arrow(93, 124, 360, 104, {
        width: 12,
        tone: 'teal',
        bend: 83,
        grow: k.hold(t, 0.05, 0.34, 0.76, 1),
      }) +
      k.arrow(359, 253, 103, 251, {
        width: 12,
        tone: 'plum',
        bend: 83,
        grow: k.hold(t, 0.2, 0.51, 0.8, 1),
      })
  ),
  reklamacja: scene(
    'butter',
    (k, t) =>
      receipt(k, 186, 170, 0.91, -8) +
      k.clock(314, 208, 88, { angle: 8, tone: 'teal' }) +
      k.line('M312 121l-27 45l29 41l-15 28l27 49', 'navy', 6) +
      k.exclaim(371, 79, 31 + 3 * k.swing(t, 3), 'red')
  ),
  gwarancja: scene(
    'sky',
    (k, t) =>
      appliance(
        k,
        190,
        300,
        0.85,
        k.oval(0, -119, 92, 92, 'navy') + k.oval(0, -119, 78, 78, 'sky')
      ) + safetySeal(k, 330, 200, 1.15, t)
  ),
  rozmiar: scene(
    'peach',
    (k, t) =>
      shirt(k, 133, 203, 0.75, 'teal') +
      shirt(k, 319, 171, 1.03, 'coral') +
      k.arrow(136, 309, 338, 309, {
        width: 10,
        tone: 'navy',
        grow: k.hold(t, 0.07, 0.47, 0.75, 1),
      }) +
      k.line('M188 301v16M222 301v16M256 301v16M290 301v16', 'navy', 5)
  ),
  koszyk: scene('sky', (k, t) =>
    basket(
      k,
      238,
      222,
      1.07,
      'coral',
      bun(k, -33, -68, 0.71, -4) + carrot(k, 68, -92, 0.52, 21),
      0.07 * k.swing(t)
    )
  ),
  dostawa: scene(
    'sky',
    (k, t) =>
      truck(k, 229 + 16 * k.swing(t), 294, 1.04, t, parcel(k, -59, -117, 0.53)) +
      k.motion(79, 106, 54, { tone: '#3977ad' }) +
      k.motion(61, 205, 44, { tone: '#3977ad' })
  ),
  jakość: scene(
    'lilac',
    (k, t) =>
      shoe(k, 201, 218, 1.23, 'teal', -5) +
      safetySeal(k, 333, 119, 1.04, t) +
      k.sparkle(122, 139, 17 * k.beat(t, 0.27, 0.63))
  ),
  opakowanie: scene('butter', wrapped),
  przymierzalnia: scene('sky', fittingRoom),
  sprzedawca: scene(
    'butter',
    (k, t) =>
      box(k, 229, 262, 177, 179, 'teal', 24) +
      cat(k, t, 227, 144, 0.98, { angle: 4 * k.swing(t) }) +
      box(k, 236, 323, 454, 94, 'wood') +
      box(k, 236, 277, 484, 24, 'cream') +
      jar(k, 130, 230, 0.51, 'red') +
      jar(k, 207, 230, 0.51, 'leaf') +
      box(k, 351, 231, 123, 71, 'navy') +
      box(k, 355, 187, 71, 29, 'teal') +
      k.line('M310 222h53M310 235h68', 'steel', 6)
  ),
  wyprzedaż: scene(
    'lilac',
    (k, t) =>
      shirt(k, 133, 205, 0.73, 'blue', -9) +
      shirt(k, 343, 211, 0.68, 'teal', 9) +
      shirt(k, 239, 170, 0.91, 'plum') +
      priceTag(k, 237, 98, 0.67, 'coral', 7 * k.swing(t))
  ),
  zniżka: scene(
    'mint',
    (k, t) =>
      priceTag(k, 154, 166, 1.12, 'navy', -17, '50') +
      priceTag(k, 316, 184, 1.18, 'coral', 13 + 3 * k.swing(t), '25') +
      k.line('M104 211L210 183', 'red', 10) +
      k.arrow(396, 86, 407, 217, { tone: 'leaf', width: 11 })
  ),
  metka: scene('butter', (k, t) => {
    const a = -9 + 6 * k.swing(t);
    const x = 367 - 61 * Math.sin((a * Math.PI) / 180);
    const y = 141 + 61 * Math.cos((a * Math.PI) / 180);
    return (
      jacket(k, 171, 168, 1.04, 'navy') +
      priceTag(k, x, y, 0.83, 'coral', a, '19') +
      k.line('M291 231Q314 89 367 141', 'navy', 5) +
      k.line('M292 214Q315 99 363 136', '#f2d89e', 2)
    );
  }),
  półka: scene('peach', shelf),
  wózek: scene('sky', cart),
  siatka: scene('peach', bag),
  paczka: scene(
    'mint',
    (k, t) =>
      parcel(k, 236, 176, 1.26, 1.2 * k.swing(t)) +
      k.at(
        164,
        216,
        box(k, 0, 0, 98, 49, 'paper', 3) +
          repeat(12, (i) => box(k, -37 + 7 * i, 0, i % 3 ? 3 : 5, 32, 'navy', 1)),
        { angle: 13 }
      ) +
      k.sparkle(313, 90, 18 * k.beat(t, 0.2, 0.57))
  ),
  towar: scene(
    'butter',
    (k, t) =>
      box(k, 234, 293, 420, 32, 'wood') +
      jar(k, 106, 202, 0.91, 'red') +
      parcel(k, 231, 213, 0.58) +
      basket(k, 333, 236, 0.56, 'teal', tomato(k, 12, -91, 1.06), 0.94) +
      priceTag(k, 237, 122, 0.68, 'coral', 8 * k.swing(t), '8')
  ),
  wybór: scene(
    'mint',
    (k, t) =>
      box(k, 239, 258, 437, 25, 'wood') +
      ['leaf', 'red', 'orange', 'plum']
        .map((tone, i) => jar(k, 86 + i * 102, 180, 0.72, tone))
        .join('') +
      k.hand(84 + 306 * k.hold(t, 0.1, 0.65, 0.76, 1), 214, 104, { angle: -22, whose: 'rudek' })
  ),
  'opłacać się': scene('mint', ticketValue, 0.352),
  dostępny: scene(
    'butter',
    (k, t) =>
      ['blue', 'coral', 'teal']
        .map((tone, i) => armchair(k, 87 + i * 153, 273, 0.49, tone))
        .join('') + k.check(239, 102, 57, 'leaf', k.hold(t, 0.04, 0.38, 0.77, 1))
  ),
  używany: scene('sky', piano),
  stoisko: scene(
    'sky',
    (k, t) =>
      stall(
        k,
        239,
        312,
        0.98,
        'teal',
        jar(k, -90, -154, 0.52, 'red') +
          jar(k, -12, -154, 0.52, 'plum') +
          bun(k, 75, -143, 0.43, 4 * k.swing(t))
      ) + priceTag(k, 358, 253, 0.5, 'coral', 14 + 5 * k.swing(t), '9')
  ),
  targ: scene(
    'mint',
    (k, t) =>
      stall(k, 125, 248, 0.67, 'teal', carrot(k, 36, -155, 0.36, 37) + tomato(k, -54, -141, 0.55)) +
      stall(k, 339, 260, 0.69, 'coral', raspberry(k, -60, -148, 0.51) + bun(k, 49, -150, 0.56)) +
      k.bird(218 + 12 * k.swing(t), 321, 78, { tone: 'gold', wing: k.beat(t, 0.23, 0.65) })
  ),
  dopłacić: scene('lilac', extraCharge, 0.38),
  'targować się': scene('peach', haggle),
  sprzedać: scene('mint', sell, 0.38),
  dostarczyć: scene(
    'sky',
    (k, t) =>
      k.door(314, 303, 262, { open: 0.57, tone: 'teal' }) +
      parcel(k, 86 + 187 * k.hold(t, 0.08, 0.47, 0.73, 1), 256, 0.57) +
      k.hand(43 + 187 * k.hold(t, 0.08, 0.47, 0.73, 1), 261, 97, {
        angle: 77,
        pose: 'grab',
        whose: 'dzejson',
      }) +
      k.check(134, 81, 39, 'leaf', k.hold(t, 0.38, 0.58, 0.78, 1)),
    0.63
  ),
  okazja: scene(
    'peach',
    (k, t) =>
      sofa(k, 216, 298, 0.86, 'teal') +
      priceTag(k, 357, 131, 0.92, 'coral', 12 + 4 * k.swing(t)) +
      coin(k, 110, 282, 37, 0.09 * k.swing(t, 2)) +
      k.sparkle(203, 109, 17 * k.beat(t, 0.31, 0.71))
  ),
  podróbka: scene(
    'lilac',
    (k, t) =>
      k.watch(151, 178, 61, { hour: 2 - t, minute: 60 * t, tone: 'gold', strap: 'navy' }) +
      k.watch(336, 178, 61.5, { time: 2, tone: 'orange', strap: 'navy' }) +
      k.line('M358 124l-35 33l16 16l-20 43', 'navy', 5) +
      k.cross(381, 249, 36, 'red', k.hold(t, 0.13, 0.45, 0.83, 0.95))
  ),
};
