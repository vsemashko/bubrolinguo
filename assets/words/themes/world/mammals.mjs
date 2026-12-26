import { card, eye, grass, leaf, daisy, both, repeat } from './common.mjs';

const cocoa = '#47212a';
const muzzle = (k, x, y, size = 1) =>
  k.at(
    x,
    y,
    k.path('M-16-3C-18-15 17-16 16-3Q14 8 0 12Q-15 7-16-3Z', cocoa) +
      k.oval(-4, -6, 5, 2.4, '#e89571', 0.73) +
      k.line('M0 10v5Q-10 26-18 17M0 15Q9 26 18 17', cocoa, 4),
    { scale: size }
  );

/** Seated fox and wolf from the side. The tip of a fox's tail is white. */
export function canine(k, t, wolf = false) {
  const hide = wolf ? '#7386a4' : 'orange';
  const shadow = wolf ? 'navy' : '#a4492b';
  const light = wolf ? 'steel' : 'paper';
  const howl = wolf ? k.hold(t, 0.17, 0.4, 0.59, 0.79) : 0;
  const whisk = wolf ? 5 : 12;
  const blink = k.beat(t, 0.77, 0.84) + howl;
  const tail = k.at(
    -48,
    -34,
    k.path(
      'M16 12C-43 50-120 12-135-24C-152-65-125-94-161-136C-96-140-51-101-51-64Q-44-13 12-22Z',
      hide
    ) +
      k.path(
        'M-161-136Q-110-138-78-113L-94-95L-83-79L-107-79L-109-62L-138-75Q-137-106-161-136Z',
        wolf ? 'navy' : 'paper'
      ) +
      k.path('M-131-38Q-99 22-2-9L5 16Q-114 54-131-38Z', shadow, 0.5) +
      k.line('M-117-61Q-112-42-106-39', '#fff3bd', 7, 0.64),
    { angle: whisk * k.swing(t) }
  );
  const head = k.at(
    39,
    -164,
    both((s) =>
      k.at(
        s * 46,
        -42,
        k.path('M-31 16Q-40-26-16-78Q-5-92 32 7Z', hide) +
          k.path('M-20-10L-12-55Q5-35 15-1Z', wolf ? '#d8a09d' : '#bb4434') +
          k.line('M-14-73l-1 4', shadow, 10),
        { sx: s, angle: s * (8 + 5 * k.swing(t, 3)) }
      )
    ) +
      k.path(
        'M-85-7C-84-83 60-101 75-28Q77-5 102 11L87 29Q39 77-11 60L-84 30L-71 21L-100 11Z',
        hide
      ) +
      k.path('M-95 10Q-35 0 14 31Q43 1 98 11Q82 51 24 61Q-24 67-84 30L-71 21Z', light) +
      k.path('M-56-45Q-25-64-17-26L-4-10L-39-22Z', shadow, 0.32) +
      k.path('M35-39Q49-69 70-42L70-23L36-16Z', shadow, 0.32) +
      eye(k, -15, -9, 16, blink, 3) +
      eye(k, 54, -12, 14, blink, 3) +
      k.oval(-34, 16, 12, 6, '#eb816d', 0.73) +
      (wolf
        ? k.at(
            50,
            21,
            k.oval(22, 16, 26, 10 + 11 * howl, cocoa) +
              k.oval(22, 17 + 12 * howl, 11, 5, 'pink') +
              k.path('M-30-9Q14-5 54-18Q80 13 40 14H-9Z', 'steel') +
              k.oval(53, -12, 15, 12, cocoa)
          )
        : muzzle(k, 22, 28, 1.02)),
    { angle: wolf ? -7 - 37 * howl : 7 * k.swing(t, 2) }
  );
  return (
    tail +
    k.oval(-13, -71, 80, 68, hide) +
    k.oval(-37, -48, 66, 47, hide) +
    k.path('M-60-6Q-85-103 10-176L67-168Q98-107 65-42Z', hide) +
    k.path('M-19-138Q31-90 83-155Q102-83 48-38L45-53L29-25Q-23-90-19-138Z', light) +
    k.oval(-23, -10, 38, 12, shadow) +
    both((s) =>
      k.at(
        43 + 26 * s,
        0,
        k.line('M-7-68L-2-14', hide, 26) +
          k.path('M-15-39L10-30L10-17Q36-9 23 0H-16Z', shadow) +
          k.line('M10-7h4', '#ffffff', 3, 0.52)
      )
    ) +
    head
  );
}

function bear(k, t) {
  const doze = k.hold(t, 0.44, 0.58, 0.77, 0.9);
  return (
    k.path('M2 308Q50 8 241 10T479 310Z', '#738caa') +
    k.path('M35 314Q79 39 240 39T449 317Z', 'navy') +
    k.snow(t, { count: 22 }) +
    k.oval(232, 268, 157, 86, 'wood') +
    k.at(
      236,
      161 + 51 * doze,
      both((s) => k.oval(s * 93, -70, 38, 39, 'wood') + k.oval(s * 93, -69, 25, 24, '#854237')) +
        k.solid('M-117 11C-124-135 123-135 118 16C123 144-128 152-117 11Z', 'wood', 12) +
        k.line('M-85-39Q-72-62-49-67', '#ffc88f', 10, 0.8) +
        both((s) => eye(k, 53 * s, 1, 18, doze, 1) + k.oval(71 * s, 32, 14, 9, '#fe956a', 0.67)) +
        k.oval(0, 51, 54, 43, 'cream') +
        muzzle(k, 0, 35, 1.69),
      { angle: 5 * doze }
    ) +
    k.path('M0 260Q61 240 127 284Q233 274 314 287Q402 240 480 252V360H0Z', '#e7faff') +
    both((s) =>
      k.at(
        239 + s * 103,
        267,
        k.oval(0, 0, 48, 35, 'wood') + k.line('M-20 18v12M0 23v9M20 17v12', '#824933', 5)
      )
    ) +
    k.at(0, 0, k.zzz(314, 167, t, { size: 24, tone: 'sky' }), { opacity: doze })
  );
}

function hare(k, t) {
  const hop = k.beat(t, 0.44, 0.72);
  const x = 255 + 25 * k.swing(t, 1, 0.43);
  const munch = k.swing(t, 6);
  return (
    grass(k, t) +
    k.shadow(x, 311, 137 - 22 * hop) +
    k.at(
      x,
      304 - 19 * hop,
      k.oval(-91, -49, 37, 35, 'paper') +
        k.oval(-29, -73, 86, 70, 'steel') +
        k.oval(6, -53, 51, 49, 'paper') +
        k.oval(-53, -49, 50, 45, 'steel') +
        k.oval(-38, -13, 56, 19, 'paper') +
        k.oval(59, -12, 36, 17, 'paper') +
        k.at(
          23,
          -135,
          both((s) =>
            k.at(
              35 * s,
              -35,
              k.path('M-18 23Q-50-116-4-117Q37-119 17 21Z', 'steel') +
                k.path('M-6 10Q-29-102-4-101Q13-102 5 6Z', 'pink') +
                k.path('M-26-80Q-24-122 0-117Q16-115 18-88Q-9-103-26-80Z', 'navy'),
              { angle: s * (13 + 5 * k.swing(t, 2)) - 14 + 4 * hop }
            )
          ) +
            k.oval(0, 0, 88, 68, 'steel') +
            k.oval(29, 31, 55, 34, 'paper') +
            eye(k, -15, -10, 18, k.beat(t, 0.25, 0.3), 3) +
            eye(k, 56, -12, 14, k.beat(t, 0.25, 0.3), 3) +
            k.oval(-42, 14, 15, 9, 'pink') +
            k.oval(30, 18, 12, 8, 'pink') +
            k.line('M30 24v7Q36 39 45 32M30 31Q22 38 16 32', cocoa, 4) +
            k.at(
              37,
              34,
              k.path('M0 0Q49-9 75 28Q63 69 36 51Z', 'orange') +
                k.line('M33 8l-7 11M52 18l-9 13', '#c86424', 4) +
                leaf(k, 64, 39, -28, 0.96) +
                leaf(k, 63, 40, 9, 0.94),
              { angle: munch * 3 }
            ),
          { angle: 4 * munch }
        ) +
        k.line(k.d`M41-66L62 ${-65 + 4 * munch}`, '#aabbcb', 34) +
        k.oval(62, -65 + 4 * munch, 23, 26, 'steel'),
      { angle: hop * 3 }
    )
  );
}

export function nut(k, x, y, r) {
  return k.at(
    x,
    y,
    k.path('M-29-10Q-32 31 0 40Q35 29 28-10Z', 'wood') +
      k.line('M-14 3q0 12 9 18', '#ffd197', 6) +
      k.line('M0-15Q0-32 9-39', '#6b3924', 8) +
      k.path('M-33-4Q-34-31 0-30T34-4Q0 7-33-4Z', '#89482d') +
      k.line('M-20-15Q-10-24 0-22', '#d18a57', 5),
    { scale: r / 35 }
  );
}

function squirrel(k, t) {
  const nibble = k.hold(t, 0.12, 0.34, 0.76, 0.93);
  const lift = 26 * nibble + 4 * nibble * k.swing(t, 8);
  const tail = k.at(
    181,
    255,
    k.path(
      'M56 27C-59 83-155-3-142-106C-125-243 35-239 15-145C3-88-43-103-49-79C-66-25 34-28 56 27Z',
      'orange'
    ) +
      k.path('M-106-59C-161-169-26-225-9-150C-29-191-113-146-106-59Z', '#ffe4a3') +
      k.path('M-139-69Q-105 33-11 7Q-71 39-126-7Z', '#c96322'),
    { angle: 6 * k.swing(t) }
  );
  return (
    k.shadow(211, 300, 168) +
    tail +
    k.oval(240, 232, 81, 75, 'orange') +
    k.oval(268, 236, 48, 60, 'cream') +
    k.oval(221, 249, 50, 44, 'orange') +
    k.oval(231, 295, 49, 17, '#c9531e') +
    k.at(
      270,
      127,
      both((s) =>
        k.at(
          s * 41,
          -49,
          k.path('M-19 25Q-32-11-7-50L-4-37L13-58L23 22Z', 'coral') +
            k.path('M-7 4L-1-26L10 3Z', '#89382c'),
          { angle: 12 * s }
        )
      ) +
        k.oval(0, 0, 81, 66, 'orange') +
        k.oval(35, 32, 52, 32, 'paper') +
        eye(k, -8, -4, 17, k.beat(t, 0.77, 0.84), 4) +
        eye(k, 61, -8, 12, k.beat(t, 0.77, 0.84), 2) +
        k.oval(-30, 20, 13, 7, 'coral') +
        muzzle(k, 44, 19, 0.78) +
        k.path(k.pill(44, 40, 15, 14, 3), '#fffefa'),
      { angle: 4 * k.swing(t, 3) }
    ) +
    nut(k, 323, 231 - lift, 39) +
    k.at(
      311,
      231 - lift,
      k.oval(43, 1, 14, 20, '#bc5c22') +
        k.line('M-49-14Q-55 21-14 9', '#dd6528', 28) +
        k.oval(-17, 10, 19, 17, 'orange')
    )
  );
}

function hedgehog(k, t) {
  const stomp = k.swing(t, 6);
  const quill = (i, n, r, w, tone) =>
    k.at(217, 222, k.path(k.d`M${-w} -30L0 ${-r}L${w} -30Z`, tone), {
      angle: -109 + (i * 191) / n + 2 * stomp,
    });
  return (
    grass(k, t, 'teal') +
    k.shadow(217, 302, 176) +
    both((s) => k.oval(237 + 72 * s, 287 + stomp * 4 * s, 25, 15, '#5b3324')) +
    k.at(
      0,
      -5 * Math.abs(stomp),
      k.oval(214, 211, 153, 86, '#6e3a34') +
        repeat(16, (i) => quill(i, 15, 177 - 11 * (i % 2), 52, i % 2 ? '#783831' : '#894832')) +
        repeat(13, (i) => quill(i, 12, 146 - (i % 3) * 8, 46, i % 2 ? 'wood' : '#a45939')) +
        repeat(10, (i) => quill(i, 9, 107 - (i % 2) * 8, 37, '#683332')) +
        k.path(
          'M336 117Q365 138 386 201L437 221Q395 314 229 283C152 223 239 124 336 117Z',
          'cream'
        ) +
        k.oval(258, 166, 27, 24, 'wood') +
        k.oval(257, 169, 17, 14, '#923d32') +
        eye(k, 347, 191, 19, k.beat(t, 0.68, 0.74), 3) +
        k.oval(326, 222, 16, 9, 'pink') +
        k.oval(424, 218, 19, 16, cocoa) +
        k.oval(418, 212, 6, 4, 'paper') +
        k.line('M381 240Q387 249 399 238', cocoa, 4)
    ) +
    k.puff(102, 290, 25, (6 * t) % 1)
  );
}

export const woodland = {
  wilk: card(
    'night',
    (k, t) => {
      const call = k.span(t, 0.3, 0.62);
      return (
        k.moon(412, 61, 40) +
        k.shadow(229, 316, 174) +
        k.path('M0 304Q180 276 395 301L438 360H0Z', '#53637e') +
        k.at(221, 293, canine(k, t, true), { scale: 0.93 }) +
        k.at(362, 119, k.line('M-3-9Q15 0 12 17M7-23Q32-4 27 24', '#bedcfa', 5), {
          scale: 0.8 + call,
          opacity: k.hold(t, 0.24, 0.31, 0.52, 0.65),
        })
      );
    },
    0.48,
    5300,
    0
  ),
  lis: card(
    'butter',
    (k, t) =>
      grass(k, t) +
      k.shadow(225, 306, 160) +
      k.at(246, 304, canine(k, t)) +
      daisy(k, 81, 283, 0.66, 'paper', 13 * k.swing(t)),
    0.26,
    4300,
    0
  ),
  niedźwiedź: card('sky', bear, 0.28, 5200, 0),
  zając: card('mint', hare, 0.25, 4400, 0),
  wiewiórka: card('sky', squirrel, 0.4),
  jeż: card('peach', hedgehog, 0.21, 3900, 0),
};

// Deer and goat share the pointed ears, but the horns tell them apart.
function horned(k, t, deer) {
  const turn = k.swing(t, 2);
  const nod = deer ? 5 * turn : k.hold(t, 0.1, 0.29, 0.62, 0.85) * 16;
  const tone = deer ? 'wood' : 'cream';
  const ears = both((s) =>
    k.at(
      s * 66,
      -39,
      k.path('M-17 1Q3-29 66-26Q61 17 2 15Z', tone) +
        k.path('M1 4Q21-14 52-17Q37 6 1 4Z', '#e5847c'),
      { sx: s, angle: s * (deer ? 7 * turn : 23 + 5 * turn) }
    )
  );
  const horns = both((s) =>
    k.at(
      s * 42,
      -58,
      deer
        ? k.line(
            'M0 0Q-7-19 27-32Q65-48 59-87M48-53Q29-62 32-87M23-30Q7-48 12-65M58-69Q85-64 92-93',
            '#784632',
            14
          )
        : k.path('M-17 5Q-21-83 43-82Q12-61 16 13Z', 'steel') +
            k.line('M-12-29L12-25M-11-46L15-39', '#7a7291', 4),
      { sx: s }
    )
  );
  const face =
    horns +
    ears +
    k.solid('M-89 2Q-101-78-10-78Q89-86 89-11C88 36 49 93 1 93Q-64 91-89 2Z', tone, 9) +
    k.path('M-26-74Q-5-42 26-75Q14 2 37 40H-32Q-16 7-26-74Z', deer ? '#f4b77a' : 'paper') +
    both(
      (s) =>
        eye(k, 44 * s, -2, 18, k.beat(t, 0.22, 0.28), -2) +
        k.oval(62 * s, 23, 14, 7, '#f19583', 0.76)
    ) +
    (deer ? '' : k.path('M-33 68Q-40 92-11 110L0 100L14 119Q40 99 32 68Z', 'steel')) +
    k.oval(0, 51, 48, 35, deer ? 'cream' : '#f1ae91') +
    (deer
      ? muzzle(k, 0, 43, 1.35)
      : k.line('M-16 39L-10 43M16 39L10 43M-14 62Q0 68 14 62', cocoa, 6) +
        k.at(
          12,
          65,
          k.line('M0 0Q55 0 118-24', '#5a9a54', 5) +
            leaf(k, 56, -5, 9, 0.9) +
            leaf(k, 64, -6, -37, 0.8),
          { angle: 4 * k.swing(t, 6) }
        ));
  return (
    grass(k, t) +
    k.oval(236, 335, 107, 114, tone) +
    (deer
      ? both(
          (s) =>
            k.oval(233 + 79 * s, 315, 10, 7, 'cream') + k.oval(232 + 57 * s, 340, 9, 6, 'cream')
        )
      : k.line('M163 305Q221 337 306 303', 'coral', 21) + k.oval(234, 326, 23, 23, 'gold')) +
    k.at(239, deer ? 186 : 180, face, { angle: nod, scale: deer ? 1 : 1.03 })
  );
}

function boar(k, t) {
  const root = k.hold(t, 0.22, 0.39, 0.61, 0.8);
  const shake = k.swing(t, 9) * root;
  const leg = (x) =>
    k.at(
      x,
      220,
      k.path('M-17-24H17L9 77H-10Z', '#65454a') + k.path('M-13 57H12L24 79H-17Z', cocoa)
    );
  return (
    grass(k, t) +
    k.shadow(236, 299, 178) +
    [119, 148, 248, 283].map(leg).join('') +
    k.line('M105 149Q51 133 56 198', '#563240', 8) +
    k.oval(56, 203, 9, 17, '#68332d') +
    k.path(
      'M81 167Q88 107 176 98L153 85L196 91L183 68L226 83L222 59L278 85L284 68L309 103C356 135 306 249 207 251Q67 251 81 167Z',
      '#824838'
    ) +
    k.path('M92 159Q112 105 205 119L177 103Q256 104 271 143Q194 138 92 159Z', '#ab6540') +
    k.line(
      'M122 174l15 5M143 155l16 6M183 157l21 8M139 194l25 9M200 191l25 7',
      '#522335',
      6,
      0.65
    ) +
    k.at(
      282,
      158,
      k.path('M-46-24L-62-88Q-30-93-3-56L45-67L89-80L70-10Z', '#582936') +
        k.path('M-37-29L-48-69Q-28-67-18-47Z', '#e08b82') +
        k.solid('M-66-5Q-62-69 7-65Q59-67 81-3L130 7L114 61C-13 122-71 65-66-5Z', '#94574a', 10) +
        eye(k, 28, -7, 16, k.beat(t, 0.16, 0.24), 2) +
        k.line('M1-36L29-31', cocoa, 6) +
        k.line('M22 51Q55 69 102 37', cocoa, 6) +
        k.path('M76 58Q41 75 46 21Q61 48 76 41Z', 'paper') +
        k.at(
          119,
          31,
          k.oval(0, 0, 30, 35, '#eb9281') + both((s) => k.oval(11 * s, 1, 6, 11, '#823742')),
          { angle: 8 }
        ),
      { angle: 30 * root + 2 * shake }
    ) +
    k.puff(370, 292, 35, k.span(t, 0.34, 0.64), { tone: '#cf9c64' }) +
    nut(k, 401 + 26 * root, 293 - 18 * root, 19)
  );
}

export function mouse(k, t, cheese = true) {
  const sniff = 3 * k.swing(t, 7);
  const rear = k.swing(t, 2);
  return (
    k.shadow(236, 298, 177) +
    k.line(k.d`M122 260C-26 327 1 ${135 + 31 * rear} 70 180C110 214 47 228 45 196`, '#d26679', 9) +
    k.oval(190, 221, 111, 72, 'steel') +
    both((s) => k.oval(209 + 79 * s, 288, 29, 12, 'pink')) +
    k.at(
      263,
      182,
      both((s) => k.oval(s * 59, -57, 57, 57, 'steel') + k.oval(s * 59, -57, 41, 40, 'pink')) +
        k.path('M-92-9C-93-97 62-95 77-33Q84-10 127 26L114 42Q-66 111-92-9Z', 'steel') +
        k.path('M-37 45Q44 48 109 26Q74 66-37 57Q-52 51-37 45Z', 'paper') +
        eye(k, 16, -7, 20, k.beat(t, 0.66, 0.72), 4) +
        k.oval(-8, 23, 17, 9, 'pink') +
        k.line('M80 27L21 23M81 34L27 52M88 25L75 5', '#706480', 3.5) +
        k.oval(119, 28 + sniff, 14, 13, '#da545f') +
        k.oval(115, 24 + sniff, 4, 4, 'paper'),
      { angle: sniff }
    ) +
    (cheese
      ? k.at(
          378,
          278,
          k.path('M-57-10L-15-41L57-25V33L-57 13Z', 'gold') +
            k.path('M-57-10L-15-41L57-25L14 3Z', '#ffe690') +
            k.path('M14 3L57-25V33L14 25Z', '#d58d2a') +
            k.oval(29, 6, 8, 7, '#ae5f20') +
            k.oval(8, -21, 9, 6, '#efb23c') +
            k.oval(-25, -22, 5, 4, '#efb23c')
        )
      : '')
  );
}

function frog(k, t) {
  const leap = k.beat(t, 0.48, 0.78);
  const croak = k.beat(t, 0.14, 0.43);
  const catchFly = k.beat(t, 0.08, 0.23);
  return (
    k.path('M0 175Q240 135 480 192V360H0Z', 'teal') +
    k.oval(242, 306, 196, 30, '#126874', 0.53) +
    k.oval(240, 289, 198, 35, 'leaf') +
    k.path('M205 322L271 291L318 322L301 341Z', '#319997') +
    k.at(
      230,
      190 - 51 * leap,
      both((s) =>
        k.at(
          s * 80,
          48,
          k.oval(0, 0, 64, 42, 'leaf') +
            k.line('M-20 2Q23-28 37-3', '#227652', 6) +
            k.line('M9 35l18 13M21 31l26 7M37 24l17 1', '#6fbc67', 11),
          { sx: s, angle: -s * leap * 37 }
        )
      ) +
        k.oval(0, 20, 90, 75, 'leaf') +
        k.oval(0, 32, 63 + 17 * croak, 55 + 11 * croak, '#d9eb7b') +
        both((s) =>
          k.at(s * 55, 77, k.line('M0-51V10M0 6l-24 13M4 5L1 26M8 3l19 15', '#94d461', 13), {
            angle: -s * leap * 40,
          })
        ) +
        k.path('M-103-36Q-89-102 0-98T103-36Q119 25 0 26T-103-36Z', 'leaf') +
        both(
          (s) =>
            k.oval(s * 56, -86, 43, 42, 'leaf') +
            eye(k, s * 56, -89, 27, k.beat(t, 0.31, 0.39), 4) +
            k.oval(s * 82, -25, 17, 8, 'pink')
        ) +
        k.line('M-59-22Q0 22 59-22', '#215445', 7) +
        (catchFly > 0.01
          ? k.line(k.d`M28-8Q65-15 ${28 + 150 * catchFly} ${-8 - 98 * catchFly}`, 'pink', 13)
          : '')
    ) +
    k.at(
      410 + 8 * k.swing(t, 5),
      78 + 6 * k.swing(t, 4),
      both((s) => k.oval(s * 7, -7, 8, 12, 'paper')) + k.oval(0, 3, 11, 8, 'navy'),
      { opacity: 1 - k.hold(t, 0.13, 0.16, 0.84, 0.97) }
    )
  );
}

export const moreAnimals = {
  dzik: card('peach', boar, 0.31, 4900, 0),
  koza: card('mint', (k, t) => horned(k, t, false), 0.4, 4400, 0),
  jeleń: card('sky', (k, t) => horned(k, t, true), 0.49, 5000, 0),
  mysz: card('lilac', (k, t) => mouse(k, t), 0.21),
  żaba: card('sky', frog, 0.23, 4400, 0),
};
