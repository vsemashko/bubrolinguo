import { card, leaf, repeat, sparkle } from './common.mjs';

// A small manufacturer’s label on the bottle shows a peak and clear water.
export function bottle(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.path(
      'M-21-115H21V-73Q55-57 55-29V102Q55 122 39 122H-39Q-55 122-55 102V-29Q-55-57-21-73Z',
      '#c9f0f8'
    ) +
      k.path('M-45-36Q-5-23 45-36V99Q45 115 30 115H-30Q-45 115-45 99Z', 'sky') +
      k.path(k.pill(0, -118, 55, 26, 6), 'blue') +
      k.line('M-17-124v10M-5-124v10M7-124v10M19-124v10', '#9addff', 4) +
      k.line('M-14-90Q-13-69-30-56Q-42-43-42-22V88', '#ffffff', 8, 0.72) +
      k.line('M-42 71Q0 77 41 71M-42 93Q0 99 41 93', '#3e86bd', 5, 0.7) +
      k.path('M-54-25Q0-17 54-25V53Q-1 60-54 53Z', 'teal') +
      k.path('M-40 28L-4-10L10 8L24-4L42 28Z', 'paper') +
      k.line('M-38 39Q-17 33 0 39T39 39', '#b6efea', 5),
    { scale, angle }
  );
}

export function tin(k, x, y, scale = 1, angle = 0, open = 0) {
  return k.at(
    x,
    y,
    k.path('M-72-68H72V70Q0 101-72 70Z', 'steel') +
      k.oval(0, 69, 73, 17, 'steel') +
      k.oval(0, -68, 74, 20, '#a4a6b0') +
      k.oval(0, -65, 65, 13, '#995039') +
      k.at(
        0,
        -80,
        k.oval(0, 12, 74, 19, 'steel') +
          k.oval(0, 12, 62, 13, '#bdc9ce') +
          k.line('M-45 14Q-41 6-14 6', '#fffbea', 4) +
          k.line('M-12 20Q-29 9-5 8Q18 7 11 19Z', '#697e90', 5),
        { angle: 8 * open, sy: 1 - 2.95 * open }
      ) +
      k.path('M-72-48Q0-25 72-48V52Q0 74-72 52Z', 'coral') +
      k.line('M-58-53V56', '#fffbea', 9, 0.53) +
      k.oval(-10, 14, 30, 30, 'gold') +
      k.oval(14, 15, 28, 30, 'orange') +
      leaf(k, 4, -10, -20, 0.57, 'pine') +
      k.line('M-26 7q0-9 10-11', '#fff5a2', 5),
    { scale, angle }
  );
}

export function sack(k, x, y, scale = 1, angle = 0, tone = 'navy') {
  return k.at(
    x,
    y,
    k.path(
      'M-76-13Q-108-54-24-146Q-16-157-43-189L-9-180L3-192L39-185Q7-158 22-143C72-98 116-31 63-6Q-8 9-76-13Z',
      tone
    ) +
      k.path('M-84-30Q30 8 67-73Q115 8 3 1Q-66-1-84-30Z', '#291a46', 0.31) +
      k.line('M-28-145Q-4-139 25-145', 'gold', 10) +
      k.line('M-57-57Q-47-87-26-103M-7-125l-8 23M8-127l14 23', '#e9edff', 9, 0.45),
    { scale, angle }
  );
}

export function bin(k, x, y, scale = 1, tone = 'pine', lid = 0, mark = '') {
  return k.at(
    x,
    y,
    k.oval(-55, -5, 18, 18, 'navy') +
      k.oval(55, -5, 18, 18, 'navy') +
      k.oval(-55, -4, 8, 8, 'steel') +
      k.oval(55, -4, 8, 8, 'steel') +
      k.path('M-88-170H88L66-9Q0 2-66-9Z', tone) +
      k.path('M-88-170H88L66-9L46-10L55-152H-86Z', '#33173f', 0.22) +
      k.line('M-62-127l11 85', '#ffffdd', 8, 0.61) +
      k.oval(0, -166, 89, 13, '#232338') +
      mark +
      k.at(
        -86,
        -163,
        k.line('M53-10V-33H111V-10', 'navy', 10) +
          k.path(k.pill(87, -6, 203, 26, 9), tone) +
          k.line('M2-12H162', '#ffffff', 5, 0.51),
        { angle: -72 * lid }
      ) +
      k.oval(-85, -169, 9, 9, 'navy'),
    { scale }
  );
}

export function paperStack(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    repeat(5, (i) =>
      k.at(
        -4 * (i % 2),
        -17 * i,
        k.path('M-101-75L84-79L111-51V7L-101 5Q-117-25-101-75Z', 'steel') +
          k.path('M-101-75L84-79L111-51V1L-101-2Q-117-25-101-75Z', 'paper') +
          k.line('M-89-5H91', '#cdc4b9', 4) +
          k.path(k.pill(-54, -40, 63, 38, 2), '#7996a9') +
          k.line('M-4-55h71M-4-40h89M-4-26h81', '#687e9a', 7),
        { angle: i % 2 ? 3 : -2 }
      )
    ) +
      k.line('M-104-52H108M-66-137L-59 8M58-139L54 9', 'wood', 12) +
      k.line('M-100-55H106M-66-135L-59 8M58-136L54 9', '#ffcc7b', 4),
    { scale, angle }
  );
}

function sort(k, t) {
  const fall = k.ramp(t, 0.19, 0.61);
  const object = (x) => (x === 132 ? paperStack(k, 0, 0, 0.4) : tin(k, 0, -13, 0.48));
  return [132, 345]
    .map(
      (x) =>
        k.shadow(x, 311, 91) +
        k.at(x, 94 + 132 * fall, object(x), {
          angle: (x - 240) * 0.17 * (1 - fall),
          opacity: k.hold(t, 0.01, 0.13, 0.51, 0.63),
        }) +
        bin(
          k,
          x,
          300,
          0.81,
          x === 132 ? 'blue' : 'gold',
          0.1,
          k.at(0, -73, object(x), { scale: 1.04 })
        ) +
        k.arrow(x - 61, 39, x - 61, 112, {
          width: 9,
          tone: 'teal',
          grow: k.hold(t, 0.1, 0.24, 0.68, 0.92),
        })
    )
    .join('');
}

function scraps(k, t) {
  const egg =
    k.path('M-46-31L-21-16L-7-40L14-18L44-28Q51 46-3 43Q-53 42-46-31Z', 'paper') +
    k.path('M-46-31L-21-16L-7-40L14-18L44-28Q3 3-46-31Z', '#d5926d');
  return (
    k.shadow(252, 300, 164) +
    k.at(
      323,
      185,
      k.path('M-94-91Q-38-48 38-86Q24-55 13-27T30 44Q-33 11-71 49Q-39-22-94-91Z', 'cream') +
        k.oval(-30, -76, 63, 21, '#c3222d') +
        k.oval(-29, -79, 44, 12, '#ffd7b1') +
        k.line('M-26-77q-9-28 9-38', '#653226', 8) +
        leaf(k, -20, -101, -13, 0.86) +
        k.oval(-34, -8, 6, 9, '#694137') +
        k.path('M-70 47Q-14 25 30 40Q26 77-11 71Q-78 85-70 47Z', 'red'),
      { angle: 24 }
    ) +
    k.at(
      149,
      241,
      k.path(
        'M-11-97Q4-97 11-95L32-10C63-22 115-18 134 14Q88 5 38 28Q33 74-19 64Q4 57-10 20Q-63 63-118 20Q-54 24-19-20Z',
        'gold'
      ) + k.line('M-5-78L0-10M-56 24L-16 5', '#fff5ac', 7),
      { angle: 12 + 4 * k.swing(t) }
    ) +
    k.at(238, 261 - 138 * k.beat(t, 0.16, 0.47), egg, { angle: -26 + 64 * k.swing(t) }) +
    k.at(335, 265, egg, { angle: 23 })
  );
}

export const waste = {
  śmieci: card(
    'peach',
    (k, t) =>
      k.shadow(239, 296, 187) +
      sack(k, 184, 298, 1.26, 3 * k.swing(t)) +
      sack(k, 295, 295, 0.84, -8, 'pine') +
      tin(k, 335, 261, 0.55, 62) +
      bottle(k, 79, 265, 0.39, -43 + 6 * k.swing(t, 2)),
    0.36
  ),
  śmietnik: card(
    'mint',
    (k, t) =>
      k.shadow(229, 304, 141) +
      bin(
        k,
        229,
        290,
        1.04,
        'teal',
        0.39 * k.beat(t, 0.25, 0.69),
        k.at(
          0,
          -85,
          k.path(k.pill(0, 0, 67, 62, 9), 'paper') +
            k.line('M-15-9L-4-23L10-6M13-17L22 4H5M10 15H-17L-8-3', 'teal', 5)
        )
      ),
    0.45
  ),
  segregować: card('sky', sort, 0.225, 4600),
  odpady: card('mint', scraps, 0.53, 4300),
  makulatura: card(
    'lilac',
    (k, t) =>
      k.shadow(229, 281, 182) +
      paperStack(k, 240, 269 - 34 * k.beat(t, 0.12, 0.43), 1.37, 3 * k.shake(t, 0.42, 0.66)) +
      k.puff(87, 257, 19, k.span(t, 0.42, 0.65)),
    0.56
  ),
  butelka: card(
    'butter',
    (k, t) =>
      k.shadow(233, 315, 104) + bottle(k, 240, 184, 1.07, 6 * k.swing(t)) + sparkle(k, 199, 127, t),
    0.09
  ),
  puszka: card(
    'mint',
    (k, t) =>
      k.shadow(235, 295, 149) +
      tin(k, 232, 202, 1.22, -6, k.hold(t, 0.08, 0.42, 0.69, 0.97)) +
      sparkle(k, 321, 126, t),
    0.43
  ),
  jednorazowy: card(
    'sky',
    (k, t) => {
      const toss = k.ramp(t, 0.23, 0.69);
      return (
        k.shadow(347, 299, 97) +
        k.at(
          100 + 233 * toss,
          185 - 97 * k.beat(t, 0.14, 0.56),
          k.path('M-63-72H63L47 76H-47Z', 'paper') +
            k.path('M-58-19H58L52 37H-52Z', 'teal') +
            k.path(k.pill(0, -73, 137, 19, 7), 'coral') +
            k.write('1', 0, 10, 31, '#fffefa'),
          { angle: 12 + 321 * toss, opacity: k.hold(t, 0.01, 0.12, 0.51, 0.68) }
        ) +
        bin(k, 350, 291, 0.92, 'navy', 0.53) +
        k.arrow(186, 79, 267, 81, {
          bend: 42,
          tone: 'coral',
          width: 10,
          grow: k.hold(t, 0.06, 0.22, 0.71, 0.89),
        })
      );
    },
    0.18
  ),
};
