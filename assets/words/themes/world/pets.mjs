import { both, card, eye, grass, leaf, repeat } from './common.mjs';

// The ears, muzzle and whiskers distinguish the pets in these short stories.
export function pet(
  k,
  t,
  { cat = false, close = 0, lick = 0, tired = false, bow = 0, step = 0 } = {}
) {
  const hide = cat ? 'orange' : 'wood';
  const ears = both((side) =>
    k.at(
      side * 50,
      -38,
      cat
        ? k.path('M-29 12L4-49Q10-57 14-50L31 21Z', 'orange') +
            k.path('M-11 0L6-33L16 2Z', '#db6661')
        : k.path('M-12 13Q-18-32 19-9Q58 20 47 60Q32 86 13 54Z', '#714138') +
            k.line('M15 5Q30 19 34 31', '#ae6941', 6),
      { sx: side, angle: side * 5 * k.swing(t, 3) }
    )
  );
  const tail = k.at(
    -29,
    -41,
    cat
      ? k.line('M0 16C-96 1-51-93-82-78', 'orange', 21) + k.line('M-76-79L-81-78', 'cream', 22)
      : k.path('M8 16C-32 15-71-21-66-52Q-58-77-43-54Q-20-17 8-17Z', 'wood') +
          k.path('M-66-45Q-66-84-43-54L-30-35L-45-35L-51-24Z', 'cream'),
    { angle: 21 * k.swing(t, 5) }
  );
  return (
    tail +
    k.oval(0, -54, 58, 56, hide) +
    k.oval(3, -49, 36, 37, 'paper') +
    both(
      (s) =>
        k.oval(32 * s, -14 + 6 * s * step, 31, 16, hide) +
        k.oval(31 * s, -10 + 6 * s * step, 24, 11, 'paper')
    ) +
    k.line('M-47-87Q0-60 49-87', 'teal', 15) +
    k.oval(0, -66, 12, 13, 'gold') +
    k.at(
      0,
      -135 + bow,
      ears +
        k.oval(0, 0, 76, 58, hide) +
        (cat
          ? k.path('M-27-54L-21-30L-11-55L0-21L13-54L22-31L29-54Z', '#b43c28')
          : k.path('M-27-56Q-4-60 13-57L9 5Q56 25 31 44H-29Q-61 20-9 4Z', 'paper') +
            k.oval(-36, -10, 28, 30, '#774036')) +
        both(
          (s) =>
            eye(k, 30 * s, -6, 16, Math.max(k.beat(t, 0.77, 0.84), close), 1) +
            k.oval(48 * s, 16, 11, 6, '#ef9178', 0.8)
        ) +
        k.oval(0, 28, 31, 21, 'cream') +
        (cat
          ? both((s) => k.at(0, 0, k.line('M33 25L81 20M33 32L79 38', '#723d2a', 3), { sx: s }))
          : '') +
        k.at(
          0,
          33,
          k.path('M-13 0Q-16 29 0 29Q16 29 13 0Z', 'pink') + k.line('M0 4v13', '#da4c69', 3),
          { scale: lick }
        ) +
        k.path('M-13 14Q0 6 13 14Q9 25 0 25Q-9 25-13 14Z', cat ? '#dd6b69' : '#422230') +
        k.line(tired ? 'M-14 40Q0 28 14 40' : 'M0 24V31Q-8 39-16 32M0 31Q9 39 16 32', '#512137', 4),
      { angle: 3 * k.swing(t, 2) + 0.18 * bow }
    )
  );
}

// The same dog as on the leash turns to watch the white tip of his wagging tail.
function tail(k, t) {
  const wag = k.swing(t, 4);
  const blink = k.beat(t, 0.15, 0.23) + k.beat(t, 0.78, 0.85);
  const paw = (x, y, tone) =>
    k.at(
      x,
      y,
      k.path('M-16-55Q-11-89 16-57L15-28Q42-13 34-3Q21 5-15 0Q-25-3-16-55Z', tone) +
        k.path('M-18-14Q7-24 26-18Q44-6 28-1H-13Q-21-3-18-14Z', 'cream') +
        k.line('M8-10L10-3M20-12L23-4', '#c89260', 2.5)
    );
  return (
    k.shadow(211, 306, 173) +
    k.at(
      255,
      209,
      k.path('M-25-3C36-17 73-36 88-91C102-134 135-139 152-110C179-66 132 28 8 38Z', 'wood') +
        k.path('M-15 25C89 15 139-22 150-98Q161-80 145-47Q111 31 8 38Z', '#833e1f', 0.56) +
        k.path(
          'M80-67C92-114 117-140 145-119Q162-103 157-69L135-81L133-57L114-72L100-55Z',
          'paper'
        ) +
        k.line('M100-89Q108-111 121-112', '#ffffff', 7) +
        k.line('M30-8Q65-19 78-43', '#f2ac55', 7) +
        k.line('M58-101Q67-135 97-146M173-109Q194-77 176-45', '#e45633', 8, 0.87),
      { angle: 17 * wag }
    ) +
    paw(169, 299, '#8e4324') +
    paw(256, 299, '#8e4324') +
    k.path(
      'M105 151Q131 139 180 167C254 154 298 181 298 226Q291 270 213 266Q108 274 98 226Z',
      'wood'
    ) +
    k.path('M97 195Q124 215 145 228Q190 253 253 247Q124 303 97 231Z', 'cream') +
    paw(122, 306, 'wood') +
    paw(234, 306, 'wood') +
    k.line('M90 164Q138 192 178 161', 'teal', 15) +
    k.oval(165, 183, 12, 14, 'gold') +
    k.at(
      132,
      117 - 4 * k.swing(t, 2),
      k.oval(63, 1, 29, 53, '#75412a') +
        k.oval(2, -4, 82, 69, 'wood') +
        k.path('M11-71L44-64L46-14Q74-8 79 21Q73 51 24 51L4 6Z', 'paper') +
        k.oval(0, -8, 31, 34, '#8e4624') +
        k.at(
          -60,
          -32,
          k.path('M-7-11C-56 12-55 88-14 92Q31 95 18 42Q22-19-7-11Z', '#733c2a') +
            k.line('M-16 12Q-29 34-28 55', '#ad6d43', 7),
          { angle: 8 * wag }
        ) +
        eye(k, 6, -13, 19, blink, 4) +
        eye(k, 58, -16, 13, blink, 3) +
        k.oval(-9, 19, 14, 7, '#eb8673') +
        k.oval(54, 24, 46, 27, 'cream') +
        k.path('M42 35Q40 72 62 68Q78 64 74 31Z', 'pink') +
        k.line('M56 33v18', '#d55265', 4) +
        k.line('M24 28Q38 47 59 32L65 14M59 32Q78 44 85 25', '#452232', 5) +
        k.oval(69, 6, 18, 12, '#462129') +
        k.oval(64, 2, 6, 3, '#ec9c8b'),
      { angle: -7 - 4 * wag }
    )
  );
}

function fur(k, t) {
  const stroke = k.swing(t, 2);
  return (
    k.shadow(189, 304, 158) +
    k.at(177, 305, pet(k, t, { cat: true, close: k.beat(t, 0.1, 0.47) }), { scale: 1.04 }) +
    k.at(
      267,
      166 + 54 * stroke,
      k.path('M11-7H130Q145 5 130 23H11Z', 'wood') +
        k.path(k.pill(11, 7, 48, 92, 12), 'teal') +
        repeat(6, (i) => k.line(k.d`M-12 ${i * 13 - 26}h-26`, 'navy', 6)),
      { angle: 16 }
    ) +
    repeat(5, (i) =>
      k.at(
        275 + i * 28,
        247 + 28 * k.swing(t, 2, i * 0.19),
        k.path('M-15 0Q-23-15-8-16Q1-30 11-12Q27-8 16 6Q19 22 0 18Q-22 25-15 0Z', 'orange') +
          k.line('M-8-5Q-4-12 4-9', '#fff1b7', 4),
        { angle: 360 * t + 40 * i, scale: 0.66 + i * 0.15 }
      )
    )
  );
}

function leash(k, t) {
  const lunge = k.hold(t, 0.12, 0.34, 0.61, 0.8);
  const x = 180 - 22 * lunge;
  return (
    grass(k, t) +
    k.shadow(x, 307, 115) +
    k.line(k.d`M${x} 241Q312 ${261 - 187 * lunge} 343 96`, '#9b2038', 20) +
    k.line(k.d`M${x} 238Q307 ${254 - 187 * lunge} 339 91`, 'coral', 12) +
    k.at(
      363,
      70,
      k.line('M-17 37C-78-47 65-48 18 2L-17 37Z', '#9b2038', 20) +
        k.line('M-17 37C-78-47 65-48 18 2L-17 37Z', 'coral', 12),
      { angle: 8 * lunge }
    ) +
    k.at(x, 305, pet(k, t, { lick: 0.78, step: k.swing(t, 7) }), { scale: 1.03 }) +
    k.line(k.d`M${x + 46} 218l14 3`, 'gold', 11)
  );
}

function vet(k, t) {
  const beat = k.beat(t, 0.24, 0.31) + k.beat(t, 0.34, 0.42);
  return (
    k.shadow(241, 314, 178) +
    k.line('M274 139V90H385V139', 'navy', 23) +
    k.solid(k.pill(324, 211, 213, 181, 29), 'paper', 10) +
    k.path(k.pill(324, 144, 211, 41, 12), 'coral') +
    k.line('M338 195v72M303 231h70', 'red', 25) +
    k.at(164, 309, pet(k, t, { cat: true, tired: true }), { scale: 1.07 }) +
    k.line('M295-10V62C295 217 239 239 167 250', 'navy', 12) +
    k.line('M259 0V35Q292 92 320 35V0', 'steel', 12) +
    k.oval(161, 250, 27, 27, 'navy') +
    k.oval(160, 249, 21, 21, 'steel') +
    k.oval(158, 247, 15, 15, 'teal') +
    k.heart(57, 61, 24 + 9 * beat, 'red')
  );
}

function feed(k, t) {
  const dip = k.hold(t, 0.31, 0.43, 0.69, 0.83);
  const fill = k.hold(t, 0.08, 0.32, 0.73, 0.97);
  return (
    k.shadow(208, 304, 183) +
    k.at(154, 300, pet(k, t, { cat: true, bow: 31 * dip, lick: dip, close: dip }), {
      scale: 1.03,
    }) +
    k.at(
      358,
      28,
      k.path('M-44 98L-72-6L35-23L24 74Z', 'orange') +
        k.path('M-44 86L24 60L24 77L-44 99Z', 'navy') +
        k.oval(-12, 39, 23, 19, 'paper') +
        k.path('M-25 43Q-6 28 9 44Q-6 56-25 43Z', 'coral'),
      { angle: 12 * fill }
    ) +
    repeat(10, (i) => {
      const u = (t * 3 + i / 10) % 1;
      return k.oval(
        323 - 49 * u + 17 * k.swing(i / 6),
        104 + 156 * u * u,
        9,
        7,
        'wood',
        k.hold(t, 0.01, 0.1, 0.42, 0.55)
      );
    }) +
    k.oval(274, 262, 77, 18, 'navy') +
    repeat(8, (i) => k.oval(216 + 16 * i, 255 - 11 * fill * Math.sin(i * 0.48), 15, 11, 'wood')) +
    k.solid('M198 259Q277 282 351 259L368 312Q288 329 184 310Z', 'teal', 7) +
    k.path('M250 290Q268 272 291 290Q270 310 250 290L240 301V279Z', 'paper')
  );
}

function stroke(k, t) {
  const rub = k.swing(t, 3);
  return (
    k.shadow(219, 311, 175) +
    k.at(
      214,
      307,
      pet(k, t, { close: k.hold(t, 0.12, 0.22, 0.71, 0.83), lick: 0.83, bow: 4 * Math.abs(rub) }),
      { scale: 1.25 }
    ) +
    k.hand(217 + 59 * rub, 91 + 10 * Math.abs(rub), 109, {
      whose: 'rudek',
      pose: 'grab',
      angle: 171,
    }) +
    k.heart(368, 128 - 48 * k.swing(t), 28 + 6 * rub, 'red')
  );
}

function bite(k, t) {
  const chew = k.hold(t, 0.1, 0.3, 0.38, 0.65);
  const eaten = k.hold(t, 0.29, 0.34, 0.83, 0.97);
  const x = 343 - 80 * chew,
    y = 225 + 9 * chew;
  const apple = 'M0-51C-74-90-88 59-10 65Q52 81 70-12Q61-75 0-51Z';
  const cut = k.d`M-145-48H${-130 + 82 * eaten}q27 3 19 24q27 16 6 36q11 17-11 32H-145Z`;
  const fruit =
    k.solid(apple, 'red', 8) +
    k.path('M-39-43Q-62-29-48 13Q-26 48 10 54Q46 41 59-13Q52-58 5-42Z', 'coral') +
    k.at(
      0,
      0,
      k.path('M-39-49Q-12-47-13-24Q5-5-8 12Q-2 38-28 46Q-70 4-39-49Z', 'cream') +
        k.oval(-12, -5, 4, 7, '#87422a'),
      { opacity: eaten }
    ) +
    k.line('M18-32q16-10 25 5', '#fff4cb', 8);
  const crumbs = k.span(t, 0.33, 0.63);
  return (
    k.shadow(174, 301, 132) +
    k.shadow(x, 300, 88, 0.81 - 0.42 * chew) +
    k.at(
      169,
      299,
      pet(k, t, {
        bow: 18 * chew,
        close: k.beat(t, 0.23, 0.42),
        lick: 0.51 * k.beat(t, 0.47, 0.7),
      }),
      { scale: 1.18, angle: 7 * chew }
    ) +
    k.at(
      x,
      y,
      k.line('M0-40L-8-79', '#673327', 10) + leaf(k, -5, -65, -18, 0.83) + k.cut(cut, fruit),
      { scale: 1.12, angle: -5 + 5 * chew }
    ) +
    repeat(4, (i) =>
      k.oval(
        224 + 13 * i + 19 * crumbs,
        223 + 77 * crumbs * crumbs - (20 + 7 * i) * Math.sin(crumbs * Math.PI),
        4,
        5,
        'cream',
        k.beat(crumbs, 0, 1)
      )
    ) +
    k.burst(234, 231, 51, k.span(t, 0.28, 0.49), { from: 0.11, to: 0.61, count: 5, tone: 'gold' })
  );
}

export const pets = {
  ogon: card('sky', tail, 0.11, 3800),
  futro: card('sky', fur, 0.26, 4300),
  smycz: card('mint', leash, 0.48, 4600, 0),
  weterynarz: card('lilac', vet, 0.35, 4000),
  karmić: card('peach', feed, 0.21, 4800),
  głaskać: card('rose', stroke, 0.48, 4900),
  ugryźć: card('mint', bite, 0.52, 4100),
};
