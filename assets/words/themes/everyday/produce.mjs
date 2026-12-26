import { box, repeat, leaf, relief, shine, scene, drop } from './stage.mjs';
import { plate, bowl, bun, soup } from './kitchen.mjs';

export function carrot(k, x, y, scale = 1, angle = 0, wiggle = 0) {
  return k.at(
    x,
    y,
    [-34, 0, 34]
      .map((turn, i) =>
        k.at(
          -1,
          -51,
          k.path(
            'M-8 9Q-24-11-16-29Q-33-46-13-50C-26-83 12-85 10-57Q25-52 17-34Q26-21 5 10Z',
            i === 1 ? 'pine' : 'leaf'
          ) + k.line('M-1 0L-4-49', '#b7ed87', 4),
          { angle: turn + wiggle * (i === 0 ? 1 : -1) }
        )
      )
      .join('') +
      relief(k, 'M-49-31C-58-93 54-91 46-31Q37 45 8 116Q3 129-5 116Q-39 49-49-31Z', 'orange', 6) +
      k.line('M-32-37Q-30-55-12-55', '#ffdf96', 8) +
      k.line('M-43-14L-19-17M41 3L13 0M-24 34L-8 33M19 54L6 53M-9 85h6', '#bd531c', 5, 0.78),
    { scale, angle }
  );
}

export function tomato(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    relief(k, 'M-64 4C-72-60-15-47 0-48Q63-57 65 3C64 76-61 80-64 4Z', 'red', 6) +
      k.path('M0-50Q-12-64-37-57L-19-45L-45-31L-8-35L3-21L11-39L39-38L16-51L29-65Z', 'leaf') +
      k.line('M0-45Q-1-63 7-68', '#347e45', 8) +
      shine(k, -40, -11, -8, 0.78),
    { scale, angle }
  );
}

export function lemon(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.oval(2, 5, 71, 71, 'orange') +
      k.oval(0, 0, 71, 71, 'gold') +
      k.oval(0, 0, 63, 63, '#fffbe1') +
      repeat(8, (i) =>
        k.at(
          0,
          0,
          k.path(
            'M-2-9V-52Q-3-60-10-57Q-26-55-36-44Q-40-40-36-37L-9-6Q-3-2-2-9Z',
            i % 2 ? '#fadc4d' : '#ffc333'
          ) + k.line('M-12-44L-8-30M-24-40l4 4', '#fffcaf', 4),
          { angle: i * 45 }
        )
      ),
    { scale, angle }
  );
}

export function raspberry(k, x, y, scale = 1, angle = 0) {
  const rows = [
    [-42, 4, 36],
    [-11, 5, 34],
    [20, 4, 35],
    [48, 3, 33],
    [72, 2, 27],
  ];
  return k.at(
    x,
    y,
    k.path('M-72-32Q-64-66 0-62T72-28Q56 74 0 87Q-66 70-72-32Z', '#a1153b') +
      rows
        .map(([cy, n, step]) =>
          repeat(n, (i) => {
            const dx = (i - (n - 1) / 2) * step;
            return k.at(
              dx,
              cy - 0.002 * dx * dx,
              k.oval(0, 2, 20, 20, '#a6154d') +
                k.oval(0, -2, 19.5, 19, i % 2 ? '#ef2a56' : '#f63961') +
                k.oval(-3, -8, 15, 12, '#ff8480', 0.51) +
                k.oval(-7, -12, 6, 4, '#ffe8b1', 0.76)
            );
          })
        )
        .join('') +
      leaf(k, 0, -55, -13, 1.08) +
      leaf(k, 0, -55, 218, 1.04) +
      k.line('M0-54Q3-82 21-99', '#388351', 11),
    { scale, angle }
  );
}

function greenery(k, x, y, angle, scale = 1, tone = 'leaf') {
  return k.at(
    x,
    y,
    k.path(
      'M-11 0Q-47-24-42-49C-73-49-58-69-52-73Q-71-78-52-93Q-61-119-40-110Q-34-131-20-119Q-21-146 1-129Q12-142 16-121Q40-137 39-108Q71-112 52-89Q70-79 45-65Q50-38 12 0Z',
      tone
    ) +
      k.path('M0-2Q-22-70 1-128Q9-55 0-2Z', '#daec6e', 0.48) +
      k.line(
        'M0-2Q-7-40 1-109M-2-47Q-25-58-30-78M-3-66Q24-71 25-97M-3-32Q17-43 21-62M-1-80L-23-104',
        '#d8fa99',
        4.1,
        0.9
      ) +
      k.line('M-46-93q0-12 12-10M21-114q7-3 9 2', '#d5f685', 4, 0.68),
    { angle, scale }
  );
}

function cherry(k, x, y, angle, size, tone, sour = false) {
  return k.at(
    x,
    y,
    k.line('M0 5Q0 68 19 124', '#467738', 7) +
      relief(k, 'M17 112C61 92 94 134 63 179C45 201-5 208-30 170C-46 137-23 96 17 112Z', tone, 6) +
      shine(k, -12, 132, -10, 0.86) +
      k.line('M6 116Q14 125 29 116', '#802638', 5) +
      (sour ? k.line('M9 170Q17 158 30 170M-8 148l10 5l-10 4M42 146l-9 6l9 5', '#4f1b34', 5) : ''),
    { scale: size, angle }
  );
}

/** Soft curds break into irregular crumbs when a piece is lifted. */
function curds(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.path(
      'M-16 4Q-24-9-13-12Q-8-20 1-15Q15-18 17-5Q25 6 13 10Q7 19-4 14Q-18 19-16 4Z',
      '#d4b895'
    ) +
      k.path('M-18 1Q-22-9-10-11Q-8-19 1-15Q15-18 17-5Q23 3 12 9Q5 13-7 11Q-17 13-18 1Z', 'paper') +
      k.oval(-4, -6, 9, 7, '#fffefa') +
      k.oval(9, 4, 4, 3, '#ecdbbe'),
    { scale }
  );
}

function honey(k, t) {
  const high = k.hold(t, 0.08, 0.36, 0.69, 0.96);
  const x = 230 + 50 * high;
  const y = 147 - 74 * high;
  return (
    k.shadow(218, 318, 160) +
    box(k, 209, 221, 202, 183, '#b36a29', 47) +
    box(k, 206, 214, 199, 179, 'gold', 43) +
    box(k, 206, 229, 191, 137, 'orange', 35) +
    k.oval(206, 160, 91, 21, '#e99822') +
    k.oval(206, 156, 82, 16, 'gold') +
    k.line('M130 198V231M130 252v7', '#ffebac', 9) +
    box(k, 207, 129, 154, 42, 'gold') +
    k.oval(207, 114, 80, 17, '#90581a') +
    k.oval(207, 117, 68, 11, 'orange') +
    box(k, 207, 229, 126, 82, 'paper', 24) +
    k.path('M207 192L241 211V249L207 267L173 249V211Z', 'gold') +
    k.oval(210, 230, 25, 17, '#503431') +
    k.oval(202, 229, 17, 17, 'gold') +
    k.line('M200 216V244', '#503431', 7) +
    k.oval(224, 226, 3, 4, '#ffebb1') +
    k.at(197, 208, k.oval(0, 0, 12, 16, '#fffefa'), { angle: -44 }) +
    k.oval(214, 211, 8, 14, '#fff9e0') +
    k.line(k.d`M${x} ${y}Q${x - 6} 86 244 117`, '#dd7809', 11, high) +
    k.clip(
      'M0 0H480V360H350V122L267 127Q190 141 0 124Z',
      k.at(
        x,
        y,
        k.line('M0 0H142', 'wood', 19) +
          repeat(5, (i) =>
            k.at(
              i * 14 - 28,
              0,
              box(k, 0, 3, 14, 63, '#aa5416', 7) + box(k, 0, -1, 12, 59, 'gold', 6)
            )
          ) +
          k.line('M-24-17h47', '#fff7b2', 6),
        { angle: -21 }
      )
    ) +
    k.sparkle(100, 160, 17 * k.beat(t, 0.39, 0.71))
  );
}

function plum(k, t) {
  const split = k.hold(t, 0.14, 0.39, 0.78, 1);
  const whole = k.at(
    222 - 47 * split,
    192,
    k.line('M0-81Q-5-130-36-142', '#623923', 11) +
      leaf(k, -11, -109, -4 + 7 * k.swing(t), 1.25) +
      k.oval(0, 3, 94, 105, '#503477') +
      k.oval(-6, -3, 91, 104, 'plum') +
      k.line('M2-99Q47-45 33 37T2 100', '#50336e', 7, 0.67) +
      shine(k, -56, -46, 1, 1.49),
    { angle: -9 }
  );
  return (
    k.shadow(239, 299, 185) +
    k.at(
      216 + 138 * split,
      209 + 20 * split,
      k.oval(0, 0, 71, 82, '#634090') +
        k.oval(0, -4, 63, 72, 'gold') +
        k.oval(0, -3, 48, 61, '#ffee92') +
        k.oval(0, -1, 21, 36, 'wood') +
        k.line('M-9 9Q-12-14-4-21', '#f5b96d', 4),
      { angle: 27 * split, scale: 0.73 + 0.27 * split }
    ) +
    whole
  );
}

function cabbage(k, t) {
  const up = k.hold(t, 0.04, 0.49, 0.6, 0.97);
  return (
    k.shadow(245, 291, 187) +
    k.oval(236, 175, 131, 122, '#589448') +
    k.oval(228, 170, 127, 117, '#b9d858') +
    k.path('M121 151Q157 13 309 84Q261 55 215 136Q159 185 121 151Z', '#d9e879') +
    k.path('M146 124Q190 72 236 77Q262 56 302 87Q242 82 245 165Q212 130 146 124Z', '#94bf42') +
    k.path(
      'M140 123Q156 66 242 110Q267 116 278 142Q252 50 326 113Q368 146 300 225Q217 235 140 123Z',
      '#8cbd42'
    ) +
    k.line(
      'M153 99Q244 105 273 175M270 158Q286 91 319 125M216 122L193 145M252 142L229 169M244 133L237 113',
      '#f6fba4',
      5.5,
      0.92
    ) +
    k.at(
      234,
      293,
      k.path('M-2 0C-81 17-149-71-126-148Q-113-171-91-151Q-10-132 40-57Q60-3-2 0Z', 'leaf') +
        k.line(
          'M-9-5Q-71-35-105-139M-66-68L-104-78M-49-48L-59-100M-31-21L-73-34M-90-104L-118-114M-79-94L-81-132',
          '#c9f39c',
          7
        ),
      { angle: -5 + up * 6 }
    ) +
    k.at(
      235,
      297,
      k.path('M-27 0C-63-31-37-107 80-173Q117-196 128-157C166-56 77 19-27 0Z', '#7cba4b') +
        k.path('M14-8Q80-34 111-138Q130-56 14-8Z', 'leaf') +
        k.line(
          'M-6-5Q75-49 95-141M62-70L58-123M33-38L84-49M29-40L23-92M79-95L115-117M10-22L50-23',
          '#cef69d',
          7
        ),
      { angle: up * 7 - 1 }
    ) +
    k.path('M217 300Q241 281 263 290L276 301Q266 313 227 308Z', 'cream') +
    drop(k, 315 + 43 * t, 143 + 130 * t * t, 0.8 * k.beat(t, 0, 1), 'sky')
  );
}

function watermelon(k, t) {
  const turn = k.swing(t) * 5;
  return (
    k.shadow(222, 306, 187) +
    k.at(
      176,
      179,
      k.oval(0, 0, 138, 126, 'pine') +
        k.oval(-4, -6, 133, 119, 'leaf') +
        k.line(
          'M-13-118Q-73 1-12 104M-49-109Q-155 5-45 101M12-115Q75 3 21 108M48-105Q140 1 58 99',
          '#29704e',
          16
        ) +
        shine(k, -79, -74, -5, 1.5),
      { angle: turn }
    ) +
    k.at(
      304,
      204,
      relief(k, 'M-143 22Q5 231 143 22L0-108Z', 'pine', 6) +
        k.path('M-136 17Q0 193 136 17L0-108Z', '#e5f1a7') +
        k.path('M-126 8Q0 166 126 8L0-108Z', 'red') +
        [
          [-67, 14],
          [-37, -22],
          [0, -55],
          [39, -20],
          [72, 13],
          [-24, 41],
          [22, 39],
        ]
          .map(([x, y]) =>
            k.at(x, y, k.path('M0-9Q13 10 0 10Q-13 10 0-9Z', '#3c2633'), { angle: -x / 2 })
          )
          .join('') +
        k.line('M-94 8L-56-29', '#ffb8a0', 9),
      { angle: -5 + turn }
    ) +
    k.sparkle(321, 66, 15 * k.beat(t, 0.11, 0.36))
  );
}

function garlic(k, t) {
  const drift = k.hold(t, 0.2, 0.5, 0.78, 1);
  const clove = 'M-11-50C-1 3-76-3-43 50Q-24 69 23 54Q73 35 33-15Q14-41-11-50Z';
  return (
    k.shadow(211, 300, 174) +
    k.line(
      'M167 287l-17 14M181 290l-12 15M187 287l-5 18M203 287l6 18M222 284l13 13M233 287l16 9',
      '#b77f3b',
      5
    ) +
    k.at(
      209,
      201,
      relief(
        k,
        'M-20-153L23-159Q-4-108 30-67C97-47 146 53 73 84Q-6 109-86 78C-148 45-97-45-33-66Q-13-86-20-153Z',
        'paper',
        10
      ) +
        k.path('M-17-150L-2-149Q-9-64-37-44Q-108 9-71 81Q-130 1-47-52Q-16-82-17-150Z', '#dbbecc') +
        k.path('M-6-88Q-52-31-54 25Q-52 72-29 91Q-83 70-76 6Q-66-36-6-88Z', '#e6c6d9') +
        k.path('M-7-41Q-26 19-6 79Q-39 49-7-41Z', '#fffefd') +
        k.path('M16-81Q96-14 68 61Q60 87 28 90Q70 52 16-81Z', '#debad0') +
        k.line('M7-76C63-17 63 58 27 91M-3-56Q-54 16-23 89M25-54Q108 3 71 75', '#b983a2', 4) +
        k.line('M-57 43Q-72 6-42-32M10-48Q40-3 28 46', '#ffffff', 8, 0.85) +
        k.line('M-16-142H16', '#b98153', 6) +
        k.line('M-12-149l5-12M-1-149l2-18M10-149l6-15', '#d5a467', 4),
      { angle: 3 + 5 * k.shake(t, 0.23, 0.57, 2) }
    ) +
    k.at(
      249 + 88 * drift,
      268 - 32 * k.beat(t, 0.22, 0.55),
      relief(k, clove, 'cream', 6) +
        k.path('M-8-39Q-2-4 21 9Q41 29 23 47Q47 27 35 1Q18-36-8-39Z', '#e9c3cf') +
        k.line('M-7-16Q27 7 11 42', '#cda671', 5) +
        k.line('M-26 20q10-11 13-24', '#fffefa', 7),
      { angle: 58 * drift - 5 }
    )
  );
}

function cheese(k, t) {
  const lift = k.hold(t, 0.12, 0.46, 0.68, 0.94);
  const scatter = k.span(t, 0.23, 0.46);
  const cheese =
    k.path(
      'M81 174L208 119L317 156L312 198L296 217L283 210L277 231L251 238L248 253L216 263L211 273L190 268L171 270L90 236Z',
      '#d1b592'
    ) +
    k.path('M82 171L202 197L201 265L81 234Z', 'cream') +
    k.path(
      'M201 198L316 155L314 198L294 219L279 214L278 231L249 238L245 252L235 248L228 259L203 266Z',
      '#e4d1b7'
    ) +
    k.path(
      'M81 172Q72 157 93 141L171 85Q189 73 204 81L313 136Q328 146 313 159L220 202Q204 212 183 206Z',
      'paper'
    ) +
    k.line('M94 152L174 96Q184 89 198 92', '#fffefa', 11) +
    [
      [106, 184],
      [150, 202],
      [190, 215],
      [233, 206],
      [292, 195],
      [218, 192],
      [233, 184],
      [244, 179],
      [272, 157],
      [215, 151],
      [165, 129],
      [180, 122],
      [136, 167],
      [259, 201],
      [260, 242],
      [213, 240],
      [284, 215],
      [232, 247],
      [204, 259],
      [257, 210],
      [245, 226],
      [270, 225],
      [242, 241],
      [239, 261],
      [231, 226],
      [210, 231],
      [235, 214],
      [282, 206],
      [256, 187],
      [299, 198],
      [246, 191],
      [197, 197],
      [226, 165],
      [192, 167],
      [117, 150],
      [122, 190],
      [155, 182],
      [160, 219],
      [142, 233],
      [135, 206],
      [181, 211],
      [157, 157],
      [182, 189],
      [137, 136],
      [123, 219],
      [168, 241],
      [312, 218],
      [292, 234],
    ]
      .map(([x, y], i) => curds(k, x, y, 0.27 + 0.15 * (i % 3)))
      .join('');
  return (
    plate(k, 240, 254, 208, 'teal', 0.37) +
    k.oval(219, 248, 135, 31, '#af835c', 0.27) +
    cheese +
    k.line(
      'M129 144l15-10M173 179l17-4M181 122l10 8M214 158l-12-8M253 139l7 6M229 118l-12 8M161 143l10 2M225 168l9-10',
      'pine',
      6
    ) +
    curds(k, 121, 254, 0.54) +
    curds(k, 150, 272, 0.33) +
    curds(k, 287, 263, 0.57) +
    curds(k, 328, 242, 0.36) +
    k.at(
      331 + 16 * lift,
      219 - 108 * lift,
      k.line('M-9 9L111-79', 'steel', 17) +
        k.line('M31-26L105-79', '#fffefa', 4) +
        k.oval(0, 8, 45, 24, '#7c879e') +
        k.oval(-2, 3, 44, 23, 'steel') +
        curds(k, -3, 3, 1.3) +
        curds(k, -20, -7, 0.7) +
        curds(k, 13, -12, 0.88) +
        k.line('M-17 2l12-3M8-7l7 5', 'leaf', 5),
      { angle: -7 + 9 * lift }
    ) +
    k.at(361, 203 + 47 * scatter, curds(k, 0, 0, 0.44), {
      opacity: k.hold(t, 0.24, 0.29, 0.62, 0.94),
    }) +
    leaf(k, 319, 277, -38, 0.93) +
    leaf(k, 322, 277, 8, 1.05)
  );
}

function flour(k, t) {
  const puff = k.span(t, 0.28, 0.78);
  const jump = k.beat(t, 0.17, 0.35);
  return (
    k.shadow(234, 306, 184) +
    k.at(
      200,
      191 - 14 * jump,
      relief(k, 'M-75-117Q-17-132 73-116L86-32Q121 69 80 110H-81Q-115 79-88-22Z', 'cream', 7) +
        box(k, 0, -111, 169, 33, '#c78149', 6) +
        k.line('M-70-115H67', '#ffdc99', 7) +
        box(k, 0, 0, 127, 126, 'teal', 27) +
        k.line(
          'M-1 49V-49M-1 33L-33 9M-1 33L31 9M-1 8L-31-13M-1 8L29-13M-1-17L-23-32M-1-17L22-32',
          '#ffda6f',
          10
        ) +
        k.line('M-67 81H59', '#daa566', 5),
      { angle: -5 + 3 * k.shake(t, 0.32, 0.61, 2) }
    ) +
    k.path(
      'M216 297Q253 293 268 265T310 233Q362 237 379 272Q394 290 428 299Q332 329 216 297Z',
      'paper'
    ) +
    k.line('M253 310h2M400 313h1M374 321h1M242 300h4', '#fffef7', 7) +
    k.puff(303, 232 - 97 * puff, 53, puff) +
    k.puff(391, 221 - 42 * puff, 34, puff) +
    k.puff(334, 233 - 148 * puff, 21, puff)
  );
}

function cream(k, t) {
  const dip = k.hold(t, 0.11, 0.39, 0.62, 0.91);
  return (
    bowl(
      k,
      217,
      208,
      0.97,
      'blue',
      'paper',
      k.path('M-117 12Q-87-23-40-23Q-6-21 29-63Q32-42 71-32Q111-28 116 10Q21 39-117 12Z', 'paper') +
        k.line('M-77-4Q-4-10 27-32M-16 13Q26 10 52-14', '#f0d7b4', 5)
    ) +
    k.at(
      249 + 44 * dip,
      181 - 85 * dip,
      k.line('M0 0L174-78', 'steel', 18) +
        k.line('M12-8L168-79', '#fffdfa', 4) +
        k.oval(0, 4, 53, 21, '#77819b') +
        k.oval(0, -2, 54, 19, 'steel') +
        k.path('M-45 1Q-31-25-15-22Q0-21 2-36Q5-21 19-21Q37-25 46 0Q8 24-45 1Z', 'paper'),
      { angle: 8 }
    ) +
    drop(k, 295, 119 + 53 * k.ramp(t, 0.4, 0.63), 0.72 * k.beat(t, 0.4, 0.63), 'paper')
  );
}

export const pictures = {
  mąka: scene('sky', flour, 0.51),
  śmietana: scene('lilac', cream, 0.52),
  twaróg: scene('mint', cheese, 0.53),
  czosnek: scene('lilac', garlic, 0.66),
  kapusta: scene('butter', cabbage, 0.44),
  miód: scene('mint', honey, 0.5),
  śliwka: scene('peach', plum, 0.65),
  marchew: scene(
    'mint',
    (k, t) =>
      k.shadow(225, 293, 165) +
      carrot(k, 211, 176, 1.22, 38 + 3 * k.swing(t), 7 * k.swing(t, 2)) +
      [0, 1, 2]
        .map((i) =>
          k.at(
            257 + 41 * i,
            285 - 7 * i - 14 * k.beat(t, 0.07 + i * 0.12, 0.38 + i * 0.12),
            k.oval(0, 7, 43, 29, '#c44c19') +
              k.oval(0, 0, 43, 29, 'orange') +
              k.oval(0, 0, 25, 17, 'gold') +
              k.oval(0, 0, 17, 11, 'orange') +
              k.line('M-29-11l7-4', '#ffdf96', 5),
            { angle: -3 - 9 * i }
          )
        )
        .join('') +
      k.line('M97 290h5M143 308h3M161 291h5', '#a96546', 7) +
      k.puff(110, 281 - 30 * k.ramp(t, 0.5, 0.8), 22, k.span(t, 0.5, 0.8))
  ),
  sałata: scene(
    'peach',
    (k, t) =>
      k.shadow(243, 303, 185) +
      [-54, -23, 14, 44]
        .map((a, i) =>
          greenery(
            k,
            240,
            290,
            a + 5 * k.swing(t, 2, i / 6),
            i === 1 ? 1.99 : 1.75,
            i % 2 ? 'leaf' : '#7ec449'
          )
        )
        .join('') +
      greenery(k, 238, 298, -8 + 3 * k.swing(t, 2), 1.21, '#9ccf46') +
      drop(k, 314 + 3 * k.swing(t), 215 + 42 * k.beat(t, 0.25, 0.65), 0.54, 'sky')
  ),
  kasza: scene('sky', (k, t) => {
    const rows = [
      [-48, 5],
      [-33, 8],
      [-18, 11],
      [0, 13],
      [15, 11],
    ];
    const grain = (x, y, i, size = 1) =>
      k.at(
        x,
        y,
        k.path(
          'M-9 1Q-8-4 0-9Q13-1 8 6Q-8 12-9 1Z',
          ['#b1652e', '#b9783f', '#e9ad5e', '#ecd187'][i % 4]
        ) + k.line('M-5 3L0-4L1 3', '#ffdb95', 2, 0.82),
        { angle: i * 31, scale: size }
      );
    return (
      bowl(
        k,
        222,
        199,
        1.08,
        'teal',
        '#b47832',
        k.path('M-132 5Q-71-64-12-63Q46-70 129 9Q29 59-132 5Z', '#b37637') +
          rows
            .map(([y, n], row) =>
              repeat(n, (i) =>
                grain(
                  (i - (n - 1) / 2) * 18 + 4 * Math.sin(i + row),
                  y + 5 * Math.sin(i * 4 + row),
                  i + row * 7
                )
              )
            )
            .join('')
      ) +
      k.at(
        299,
        76,
        k.line('M0 0L148-47', 'wood', 21) +
          k.line('M15-8L144-51', '#efc586', 5) +
          k.oval(0, 4, 65, 21, '#864e2f') +
          k.oval(-3, -2, 66, 21, 'wood') +
          repeat(8, (i) => grain(-39 + 11 * i, -12 - 6 * Math.sin(i), i, 1.04)),
        { angle: 7 * k.swing(t, 2) }
      ) +
      repeat(5, (i) => {
        const f = k.after(2 * t, i / 5);
        return grain(251 - 33 * f, 77 + 67 * f * f, i, k.hold(f, 0, 0.1, 0.86, 1));
      })
    );
  }),
  malina: scene(
    'mint',
    (k, t) =>
      k.shadow(238, 297, 148) +
      raspberry(k, 186, 177, 1.27, -5 + 4 * k.swing(t)) +
      k.shadow(327, 296, 106) +
      k.at(
        321,
        238,
        leaf(k, 4, 15, -52 + 4 * k.swing(t), 1.4) +
          leaf(k, 8, 21, -4, 1.43) +
          k.oval(0, 0, 75, 59, '#a01547') +
          repeat(11, (i) =>
            k.at(
              51 * k.swing(i / 11),
              37 * k.swing(i / 11, 1, 0.25),
              k.oval(0, 3, 21, 21, '#ba1741') +
                k.oval(-1, 0, 20, 20, 'red') +
                k.oval(-6, -8, 10, 7, '#ff7381') +
                k.oval(-8, -9, 4, 3, '#ffebb1')
            )
          ) +
          k.oval(0, -2, 31, 20, '#8e173d') +
          k.line('M-19-9Q0-25 21-9', '#ef5471', 6),
        { angle: 12 + 3 * k.swing(t) }
      ) +
      k.sparkle(82, 147, 15 * k.beat(t, 0.55, 0.78))
  ),
  wiśnia: scene(
    'sky',
    (k, t) =>
      k.shadow(239, 303, 116) +
      leaf(k, 179, 46, 22, 1.54) +
      cherry(k, 185, 44, -13 + 5 * k.swing(t), 1.34, 'red', true) +
      drop(k, 314, 240 + 54 * k.ramp(t, 0.33, 0.68), 0.6 * k.beat(t, 0.33, 0.68), 'sky')
  ),
  czereśnia: scene(
    'mint',
    (k, t) =>
      k.shadow(243, 289, 166) +
      cherry(k, 217, 47, 25 + 5 * k.swing(t), 1.28, 'wine') +
      cherry(k, 217, 47, -25 - 5 * k.swing(t), 1.35, 'red') +
      leaf(k, 217, 46, 21 + 9 * k.swing(t), 1.69) +
      k.sparkle(364, 183, 17 * k.beat(t, 0.6, 0.87))
  ),
  winogrono: scene(
    'butter',
    (k, t) =>
      k.shadow(238, 311, 148) +
      k.at(
        239,
        36,
        k.line('M0 75Q-35 22 17-7', '#86542a', 12) +
          leaf(k, -5, 14, 25, 1.39) +
          leaf(k, -7, 14, 173, 1.23) +
          [3, 4, 3, 2, 1]
            .map((count, i) =>
              repeat(count, (j) => {
                const x = (j - (count - 1) / 2) * 55;
                const fall = i === 4 ? 12 * k.beat(t, 0.36, 0.68) : 0;
                return k.at(
                  x,
                  72 + 40 * i + fall,
                  k.oval(0, 3, 35, 35, '#51276c') +
                    k.oval(0, 0, 34, 34, 'plum') +
                    shine(k, -12, -12, 0, 0.61)
                );
              })
            )
            .join(''),
        { angle: 4 * k.swing(t) }
      ),
    0.16
  ),
  arbuz: scene('sky', watermelon),
  rosół: scene(
    'peach',
    (k, t) =>
      soup(k, 230, 175, 1.25, t, 'blue') +
      leaf(k, 336, 298, 12, 1.53) +
      carrot(k, 99, 278, 0.46, -51, 3 * k.swing(t))
  ),
  bułka: scene(
    'lilac',
    (k, t) =>
      plate(k, 241, 265, 190, 'teal') +
      k.steam(218, 121, t, { size: 60 }) +
      bun(k, 239, 188, 1.33, -5 * k.beat(t, 0.22, 0.61)) +
      k.line('M92 271h6M107 281h2M320 276h5M353 267h3', '#b66521', 7)
  ),
};
