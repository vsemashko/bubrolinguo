import { badge, box, glint, passing, tick, times } from './paint.mjs';

function pavement(k) {
  return (
    k.path('M0 251H480V360H0Z', '#b6c8cb') +
    times(6, (i) => k.line(k.d`M${18 + 85 * i} 254l-30 70`, '#8ca2ac', 4)) +
    k.path('M0 319H480V360H0Z', 'navy') +
    k.line('M0 319H480', 'steel', 15)
  );
}

export function shelter(k, t, p) {
  const busX = -110 + 175 * tick(k, t);
  return (
    k.path('M0 165H480V269H0Z', '#6e7184') +
    p('bus', busX, 153, 1.15, 0, 'blue') +
    pavement(k) +
    k.shadow(270, 271, 190) +
    box(k, 237, 157, 205, 202, 9, 'sky') +
    k.line('M151 154l48-72M166 168l34-51M279 141l46-67', '#e4fdff', 10, 0.7) +
    k.line('M128 255V62H346V255', 'navy', 13) +
    box(k, 235, 60, 258, 37, 14, 'teal', 5) +
    k.line('M122 53H314', '#d1fff0', 6, 0.7) +
    k.line('M176 245V224H301V245', 'navy', 10) +
    box(k, 238, 218, 162, 20, 7, 'wood', 4) +
    p('fox', 232, 157, 0.76, -4, 'wave') +
    p('busStop', 404, 170, 1.17)
  );
}

// Passenger movement is measured from the inside floor to the kerb, including a step between them.
export function ride(k, t, p, exit) {
  const a = k.ramp(t, 0.1, 0.79);
  const out = exit ? a : 1 - a;
  const depth = k.ramp(out, 0.13, 0.95);
  const x = exit ? 174 + 192 * out : 323 - 164 * out;
  const y = 207 + 88 * depth - 12 * k.beat(out, 0.1, 0.53) - 7 * k.beat(out, 0.53, 0.9);
  const size = 0.79 + 0.35 * depth;
  const tone = exit ? 'gold' : 'blue';
  const car =
    k.path('M-16 20H207Q264 20 266 71V222Q265 248 237 248H-16Z', tone) +
    k.path('M-5 41H214Q251 41 251 69V151H-5Z', 'navy') +
    box(k, 44, 96, 109, 91, 9, 'sky') +
    k.line('M24 99l29-39M48 93l16-21', '#ecfafe', 8, 0.8) +
    k.line('M0 169H103', '#fff1d2', 10) +
    p('wheel', 49, 231, 0.59) +
    box(k, 174, 138, 121, 203, 12, 'navy') +
    box(k, 175, 124, 96, 148, 5, '#272b4d') +
    k.line('M124 204V52H223V209', 'steel', 7) +
    k.line('M140 183V78M208 183V78', 'gold', 6) +
    box(k, 173, 208, 110, 15, 4, 'steel') +
    box(k, 174, 231, 124, 14, 4, 'gold', 5) +
    box(k, 250, 202, 16, 28, 5, 'paper');
  const tree = k.at(
    61,
    36,
    k.line('M0 0V-48', 'wood', 6) +
      k.path('M-23-21L-7-46H-17L0-80L17-46H7L25-21Z', 'leaf') +
      k.path('M-19 0H19L15 27H-15Z', 'coral') +
      box(k, 0, 0, 43, 9, 3, 'orange', 2),
    { angle: 5 * k.swing(t, 3) }
  );
  return (
    pavement(k) +
    k.shadow(exit ? 113 : 374, 258, 164) +
    (exit ? '' : p('busStop', 69, 167, 1.18)) +
    k.at(exit ? 0 : 497, 0, car, { sx: exit ? 1 : -1 }) +
    k.arrow(exit ? 291 : 150, exit ? 48 : 93, exit ? 427 : 268, exit ? 93 : 48, {
      tone: exit ? 'coral' : 'teal',
      bend: 38,
      width: 14,
      grow: 0.64 + 0.36 * tick(k, t),
    }) +
    passing(
      k,
      t,
      k.shadow(x, y, 66 * size, 0.84) +
        p(
          exit ? 'fox' : 'rabbit',
          x,
          y - size * 83,
          size,
          exit ? 5 : -5,
          exit
            ? {
                paws: [
                  [-53, 43],
                  [46, 30],
                ],
                hold: p('briefcase', -58, 62, 0.36, -8),
              }
            : {
                paws: [
                  [-44, 55],
                  [54, 44],
                ],
                hold: tree,
              }
        )
    )
  );
}

export function crowdedTram(k, t, p) {
  const wind = k.pill(240, 166, 344, 142, 15);
  return (
    k.shadow(240, 314, 192) +
    k.line('M163 275l-32 84M317 275l32 84', 'steel', 13) +
    k.line('M0 28H480M200 25H283M208 28L235 70L267 28', 'navy', 6) +
    box(k, 240, 185, 383, 233, 27, 'gold', 6) +
    k.path(wind, 'navy') +
    k.clip(
      wind,
      ['rabbit', 'bear', 'clerk', 'panda']
        .map((name, i) =>
          p(name, 112 + i * 85, 185 - 5 * k.swing(t, 2, i / 6), 0.95, i % 2 ? 7 : -6, 'worry')
        )
        .join('') + k.line('M88 115l18-20M361 140l42-46M380 144l32-32', '#d5faff', 7, 0.48)
    ) +
    box(k, 239, 77, 103, 44, 7, 'navy', 3) +
    k.write('15', 239, 77, 30, 'paper') +
    [-1, 1].map((s) => badge(k, 239 + s * 136, 267, 16, 'paper')).join('') +
    k.line('M176 263H304M192 277H288', 'orange', 7)
  );
}

export function crush(k, t, p) {
  const gap = 17 - 16 * tick(k, t);
  const group = (names, y, scale) =>
    names
      .map((name, i) => {
        const col = i - (names.length - 1) / 2;
        return p(
          name,
          240 + col * (100 * scale + gap),
          y + 5 * k.swing(t, 2, i / 4),
          scale,
          -col * 7,
          'worry'
        );
      })
      .join('');
  return (
    k.line('M0 42H480', 'navy', 10) +
    times(3, (i) =>
      k.at(51 + i * 189, 40, k.line('M0 0V18L-18 50H18L0 18', 'wood', 8), { angle: 6 * k.swing(t) })
    ) +
    group(['bear', 'fox', 'panda', 'clerk'], 143, 0.93) +
    group(['rabbit', 'bear', 'mouse'], 236, 1.25) +
    k.line('M10 183l10 9M9 205l12-1M464 194l9-10M462 206l11 1', 'red', 6, tick(k, t))
  );
}

export function accident(k, t, p) {
  const jolt = k.shake(t, 0.28, 0.59, 2);
  const bump = k.hold(t, 0.03, 0.29, 0.8, 0.99);
  const crack = k.ramp(t, 0.33, 0.52);
  const cart = (x, dir, tone, contents) =>
    k.at(
      x,
      185,
      k.line('M-79-81H-49L-12 32L-34 61H82', 'navy', 9) +
        k.line('M-88-81H-57', tone, 16) +
        contents +
        k.path('M-39-55H91L74 30H-10Z', tone, 0.68) +
        k.line(
          'M-39-55H91L74 30H-10ZM-27-13H81M-9-53L5 27M18-53L21 27M43-53V27M67-53L60 27',
          tone,
          7
        ) +
        k.line('M-38-56H90', tone, 14) +
        [-22, 71].map((w) => p('wheel', w, 73, 0.24)).join(''),
      { sx: dir, angle: dir * jolt * 8 }
    );
  const shell =
    k.path('M-39-8L-19 2L-10-10L4 5L18-8L34-4Q29 23 0 23Q-32 22-39-8Z', 'cream') +
    k.line('M-28 4Q-24 14-8 15', '#ffc572', 5);
  return (
    k.shadow(240, 276, 214) +
    cart(91 + 55 * bump, 1, 'teal', p('apple', 55, -67, 0.48) + p('apple', 14, -52, 0.44, -13)) +
    cart(
      391 - 55 * bump,
      -1,
      'blue',
      k.at(12, -49, k.oval(0, 0, 21, 34, 'cream') + k.oval(42, 0, 21, 34, 'paper'), { angle: -12 })
    ) +
    k.burst(240, 109, 67, k.span(t, 0.22, 0.5), { tone: 'orange', width: 10 }) +
    k.at(241, 56 - 3 * k.swing(t), badge(k, 0, 0, 36, 'red', k.write('!', 0, 0, 39, 'paper')), {
      scale: k.hold(t, 0.37, 0.52, 0.76, 0.91),
    }) +
    k.at(
      240,
      298,
      k.oval(0, 0, 83, 22, '#fffdfa') +
        k.oval(1, -8, 28, 19, 'gold') +
        k.oval(-9, -16, 8, 4, '#fff8c4') +
        k.at(-82, -10, shell, { angle: 19 }) +
        k.at(80, -9, shell, { angle: -20 }),
      { scale: crack, opacity: 1 - k.ramp(t, 0.77, 0.94) }
    ) +
    k.at(
      282 - 46 * bump,
      93 + 193 * crack - 44 * k.beat(t, 0.22, 0.43),
      k.oval(0, 0, 23, 31, 'cream'),
      { scale: 1 - crack, angle: 38 * bump, opacity: k.ramp(t, 0.04, 0.16) }
    )
  );
}

export function townSquare(k, t, p) {
  const opening =
    k.path('M-16 0V-26a16 16 0 0 1 32 0V0Z', 'navy') +
    k.path('M-10-3V-25a10 10 0 0 1 20 0V-3Z', 'sky') +
    k.line('M-15-20H15M0-38V-3', '#fff7db', 4);
  const flag = 6 * k.swing(t, 2);
  return (
    k.shadow(240, 305, 219) +
    box(k, 240, 224, 346, 146, 7, 'cream', 6) +
    k.path('M50 163L99 102H381L430 163Z', 'coral') +
    k.line('M53 163H427', 'wine', 8) +
    k.line('M74 230H406', 'wood', 8) +
    [102, 161, 319, 378]
      .map(
        (x) =>
          k.at(x, 219, opening) +
          k.path(k.d`M${x - 23} 298v-32a23 23 0 0 1 46 0v32Z`, 'wood') +
          k.at(x, 297, opening)
      )
      .join('') +
    box(k, 240, 189, 92, 218, 6, '#d7a367', 5) +
    box(k, 240, 189, 79, 218, 4, 'paper') +
    k.path('M179 90Q210 67 240 19Q275 73 301 90Z', 'teal') +
    k.line('M184 90H296', 'pine', 9) +
    k.oval(240, 21, 8, 8, 'gold') +
    p('clock', 240, 143, 0.51, 0, 12) +
    k.path('M213 296V238a27 27 0 0 1 54 0V296Z', 'wine') +
    k.line('M240 215V295', 'wood', 5) +
    k.line('M202 192H278M65 300H415M49 312H431', 'steel', 12) +
    k.line('M350 115V33', 'navy', 6) +
    k.path(
      k.d`M353 35C376 ${20 + flag} 398 ${50 + flag} 425 34V72C398 ${88 + flag} 376 ${58 + flag} 353 73Z`,
      'paper'
    ) +
    k.path(
      k.d`M353 54C376 ${39 + flag} 398 ${69 + flag} 425 53V72C398 ${88 + flag} 376 ${58 + flag} 353 73Z`,
      'red'
    ) +
    k.oval(350, 32, 6, 6, 'gold') +
    k.bird(130, 318 - 12 * k.beat(t, 0.22, 0.6), 51, {
      tone: 'steel',
      open: tick(k, t),
      wing: tick(k, t),
    }) +
    glint(k, t, 245, 21, 13)
  );
}

// A low viewpoint down the tunnel and a raised tailgate need the same rear lights and wheelbase.
export function hatchback(k, t, p, open) {
  const lifting = tick(k, t);
  const pane =
    k.path('M-123-34L-101-97Q-96-115-70-115H70Q96-115 101-97L123-34Z', 'coral') +
    k.path('M-104-44L-90-88Q-85-103-69-103H69Q85-103 90-88L104-44Z', 'navy') +
    k.path('M-96-50L-83-86Q-80-96-66-96H66Q80-96 83-86L96-50Z', 'sky') +
    k.line('M-76-63l24-26M-51-60l14-14', '#f7fdff', 8, 0.76) +
    k.line('M6-53H76', 'navy', 6);
  return (
    k.shadow(0, 104, 181) +
    [-1, 1]
      .map(
        (s) =>
          box(k, 115 * s, 69, 55, 72, 13, 'navy') + box(k, 149 * s, -30, 45, 24, 10, 'coral', 4)
      )
      .join('') +
    k.path(
      'M-153 63Q-165 56-161 3Q-158-38-120-44L-102-95Q-96-120-63-120H63Q96-120 102-95L120-44Q158-38 161 3Q165 56 153 63Z',
      'coral'
    ) +
    box(k, 0, 65, 317, 31, 11, 'wine', 5) +
    box(k, 0, 66, 119, 25, 6, 'navy') +
    box(k, 0, 67, 103, 17, 5, 'cream') +
    (open
      ? box(k, 0, -13, 239, 124, 18, 'navy') +
        box(k, 0, -10, 217, 98, 9, '#292442') +
        p('suitcase', -50, -4, 0.71, 5) +
        p('bag', 53, -12, 0.77, -6, 'teal') +
        k.line(
          k.d`M-112-23L-125 ${-37 - 58 * lifting}M112-23L125 ${-37 - 58 * lifting}`,
          'steel',
          6
        ) +
        k.at(
          0,
          -62 * lifting,
          pane + box(k, 0, -32, 259, 20, 8, 'coral', 3) + box(k, 0, -29, 49, 9, 4, 'navy'),
          { sy: 1 - 0.26 * lifting }
        )
      : pane + k.line('M-99-31H99L88 39H-88Z', 'red', 6) + box(k, 0, -8, 57, 15, 7, 'wine')) +
    [-1, 1]
      .map((s) =>
        k.at(
          s * 141,
          6,
          box(k, 0, 0, 31, 58, 12, 'wine') +
            box(k, 0, -3, 23, 43, 9, 'red') +
            box(k, 0, -8, 21, 18, 6, 'gold') +
            k.line('M-6 10H6', '#fffcda', 6) +
            k.oval(0, 1, 29, 25, 'glow', 0.38 + 0.23 * k.swing(t, 3))
        )
      )
      .join('') +
    k.line('M-126 43H-97M97 43H126', '#ffbeb1', 5)
  );
}

export function ridingHelmet(k, t) {
  const strap =
    k.line('M-112 12Q-87 37-54 101Q-23 145 8 108L64 17M-59 80L-25 16', 'navy', 12) +
    k.line('M-104 18Q-79 51-65 80', 'steel', 4) +
    k.at(20, 88, box(k, 0, 0, 29, 27, 6, 'navy') + box(k, 0, -1, 17, 15, 4, 'gold'), { angle: 27 });
  return k.at(
    228,
    161,
    strap +
      k.path('M81-14Q158-17 186 14Q163 13 96 30Z', 'navy') +
      k.solid(
        'M-145 1Q-145-95-49-116Q86-139 135-32L142 1Q73 3 19 41Q-5 79-46 67Q-131 63-145 1Z',
        'coral',
        12
      ) +
      k.path(
        'M-143 1Q-98 31-23 20Q51-14 137-15L142 1Q66 4 21 41Q-5 79-46 67Q-133 61-143 1Z',
        'navy'
      ) +
      k.path('M-145-12Q-42 17 20-30Q64-53 117-53L127-38Q76-37 27-16Q-78 32-145 2Z', 'gold') +
      k.path(
        'M-111-53Q-98-82-47-94Q-49-61-111-53M-39-95Q12-116 29-87Q-21-84-39-65ZM44-84Q75-85 99-60L43-64Z',
        'wine'
      ) +
      k.line('M-94-91Q-49-120 8-109', '#fff9de', 8, 0.9) +
      k.line('M-110 27L-82 36M64 8L105-4', '#818aa6', 5) +
      badge(k, -34, 41, 20, 'steel', k.oval(0, 0, 9, 9, 'navy')) +
      glint(k, t, -71, -103, 15),
    { angle: -4 + 5 * k.swing(t) }
  );
}
