/** A glint stays at the top left of each eye. The lower lids come up when the animal blinks. */
function eye(k, x, y, r, blink, look = 0) {
  const shape =
    blink > 0.55
      ? k.line('M-13 3Q0 12 13 3', '#361c23', 5)
      : k.at(
          0,
          0,
          k.oval(0, 1, 16, 19, '#fffdf3') +
            k.oval(look, 1, 13, 16, '#3b1a1b') +
            k.oval(look + 1, 9, 7, 5, '#8f4922', 0.66) +
            k.oval(look - 4, -6, 5.5, 5.8, '#fffdf6') +
            k.oval(look + 6, 3, 2.4, 2.4, '#fffdf6') +
            k.line('M-16-3C-14-23 13-25 16-3', '#44202a', 3.8),
          { sy: 1 - blink }
        );
  return k.at(x, y, shape, { scale: r / 16 });
}

// He catches a drop at the very tip of his bill and shakes it off again.
function duck(t, k) {
  const background =
    k.backdrop('sky', { ground: 0 }) +
    k.gradient('mallard', ['#46bc87', '#138469', '#07565e', '#153d54']) +
    k.gradient('chest', ['#d68a4c', '#ae582e', '#793837']) +
    k.gradient('feather', ['#f0e2c1', '#c4b598', '#958682']) +
    k.gradient('pond', ['#80dbe3', '#51bfd3', '#3499c4']);
  const dive = k.hold(t, 0.28, 0.41, 0.48, 0.62);
  const shake = k.shake(t, 0.62, 0.83, 2);
  const blink = k.beat(t, 0.08, 0.14) + k.hold(t, 0.35, 0.405, 0.5, 0.55);
  const ripple = k.after(t, 0.42);
  const drift = 11 * k.swing(t, 1, -0.23);
  const bob = 5 * k.swing(t, 2);
  const quack = k.beat(t, 0.72, 0.82) + k.beat(t, 0.85, 0.95);
  const reed = (x, h, lean) =>
    k.at(
      x,
      216,
      k.line(k.d`M0 0V${-h}`, '#518052', 6) +
        k.line(k.d`M0 ${-h}v37`, '#965033', 16) +
        k.line(k.d`M-2 ${-h}v26`, '#da9061', 4),
      { angle: lean + 2 * k.swing(t) }
    );
  const head =
    k.path('M236 153C194 79 250 35 300 44C354 48 373 112 344 152Q301 201 237 167Z', 'mallard') +
    k.path(
      'M246 61C227 59 216 29 227 24Q248 22 266 44Q268 26 287 27Q299 38 289 54Q269 48 246 61Z',
      '#32a380'
    ) +
    k.line('M241 96Q246 73 264 64', '#86ecd0', 8, 0.8) +
    k.line('M235 166Q256 188 297 178', '#fff8e4', 14) +
    k.line('M297 83Q309 71 325 80', '#124e4e', 6) +
    eye(k, 310, 109, 20, blink, 3) +
    k.oval(291, 141, 16, 9, '#ffb690', 0.83) +
    k.at(
      329,
      136,
      k.at(
        0,
        0,
        k.path('M-1 0Q41-7 90 2C86 22 25 36-1 0Z', '#b9561c') +
          k.path('M2-1L82 3Q30 15 2-1Z', '#742932'),
        { angle: 13 * quack }
      ) +
        k.solid('M-4-7Q13-30 30-21Q40-11 77-11Q102-10 93 3Q24 21-4-7Z', 'gold', 5) +
        k.line('M16-15Q22-19 25-16', '#a66424', 4.6) +
        k.line('M43-4L72-5', '#fff5a8', 4.6)
    );
  const wing = k.at(
    243,
    204,
    k.path('M8-7C-30-49-91-7-153-29C-147 14-99 54-34 47Q19 37 8-7Z', '#854838', 0.43) +
      k.solid('M9-21C-31-60-84-12-159-38C-134 16-88 42-32 31C4 27 24-2 9-21Z', 'feather', 6) +
      k.path('M-145-22Q-116 8-78 7Q-57 14-31 6Q-75 50-145-22Z', '#fffbea') +
      k.path('M-141-23Q-112-2-58-8L-81 13Q-120 6-141-23Z', 'blue') +
      k.line('M-79-20Q-63-25-49-26M-31-13l9-2', '#fffcf4', 5, 0.85),
    { angle: 6 + 12 * dive + 5 * k.swing(t, 2) }
  );
  const body =
    k.line('M116 185C78 186 50 151 68 141Q90 130 90 154', '#343452', 12) +
    k.path('M112 200Q71 202 45 172Q72 159 130 179Z', 'navy') +
    k.solid(
      'M76 159C148 196 186 142 246 157C324 164 357 215 344 256C323 314 142 316 97 238Q79 203 76 159Z',
      'paper',
      10
    ) +
    k.path('M234 156C318 150 365 214 344 257C304 256 260 240 244 211Z', 'chest') +
    wing +
    head;
  const drop = k.span(t, 0.55, 0.79);
  const inAir = 4 * drop * (1 - drop);
  const x = 225 + drift;
  const swimmer = k.at(x, 236 + bob, k.at(-225, -236, body), {
    angle: 37 * dive + 5 * shake + 1.6 * k.swing(t, 2),
  });
  return (
    background +
    k.path('M0 162Q96 188 174 209H0ZM480 166Q407 172 383 207H480Z', '#7dc690') +
    reed(34, 112, -4) +
    reed(32, 85, 6) +
    k.path('M0 218Q5 160 38 140Q20 184 26 211Q32 162 89 144L54 212Z', 'leaf') +
    k.path('M0 200Q240 191 480 200V360H0Z', 'pond') +
    k.line('M16 218h36M392 213h55M31 307h32M362 317h46M142 335h96', '#c6ffff', 6, 0.8) +
    k.oval(x, 264, 172, 26, '#1f648d', 0.38) +
    k.clip('M0 0H480V260Q230 284 0 257Z', swimmer) +
    k.at(
      x,
      266,
      k.line('M-168-5Q-133 4-95 4M-79 7Q23 19 141-2M-111 24Q-78 30-23 29', '#defdf8', 6) +
        k.line('M26 27Q72 26 102 20', '#3496ad', 6),
      { sx: 1 + 0.07 * k.swing(t, 3) }
    ) +
    k.at(417, 263, k.oval(0, 0, 94, 12, '#d7ffff', 0.73) + k.oval(0, 0, 82, 9, '#4fc1d1'), {
      scale: 0.25 + 3 * ripple,
      opacity: 1 - k.ramp(ripple, 0.02, 0.38),
    }) +
    k.at(
      419 + 19 * drop,
      204 + 71 * drop - 91 * inAir,
      k.path('M0-15Q19 8 0 12Q-19 8 0-15Z', 'blue') + k.oval(-3, 1, 2.5, 3.8, '#ffffff'),
      { scale: inAir }
    ) +
    k.sparkle(382, 286, 13 * k.beat(t, 0.73, 0.96)) +
    k.sparkle(79, 281, 11 * k.beat(t, 0.08, 0.29))
  );
}

// The sheep jumps the fence. The next one in the count looks just like her.
function sheep(t, k) {
  const background =
    k.backdrop('night', { ground: 0 }) +
    k.gradient('fleece', ['#ffffff', '#fff9ec', '#f5e1da']) +
    k.gradient('woolLeg', ['#745770', '#4c405d', '#3a2f4d']);
  const leap = k.span(t, 0.27, 0.73);
  const high = 4 * leap * (1 - leap);
  const landing = k.shake(t, 0.73, 0.92, 2);
  const crouch = k.beat(t, 0.13, 0.29) + k.beat(t, 0.71, 0.84);
  const blink = k.beat(t, 0.02, 0.09) + k.beat(t, 0.73, 0.81);
  const nod = 4 * k.swing(t, 2) + 10 * landing;
  const rails = k.at(
    635 - 790 * k.ramp(t, 0.17, 0.83),
    309,
    k.shadow(0, 0, 97) +
      k.solid(k.pill(0, -32, 177, 28, 5), 'wood', 6) +
      k.line('M-80-38h150', '#ffdb92', 4, 0.7) +
      [-56, 56]
        .map((x) =>
          k.at(
            x,
            0,
            k.path('M-15-2V-46L-4-57Q0-61 4-57L15-46V0Z', 'wood') +
              k.path('M-15-2V-46L-4-57L0-58V0Z', '#ffe799', 0.42) +
              k.oval(0, -31, 5, 5, 'navy')
          )
        )
        .join('')
  );
  const foot = (x, turn, near) =>
    k.at(
      x,
      43,
      k.path('M-19 0H19L15 63Q0 68-15 63Z', near ? 'woolLeg' : '#41334e') +
        k.path('M-15 52Q-2 57 15 52Q29 68 19 73Q-2 80-16 74Q-20 65-15 52Z', '#2e2342') +
        k.line('M10 62l-1 9', '#65517b', 4),
      { angle: turn * high + (near ? 4 : -5), sy: near ? 1 : 0.91 }
    );
  const fleece =
    'M-120-20C-139-45-111-77-87-72C-81-99-42-102-24-87C-7-107 30-102 39-84C65-97 97-76 92-58C136-48 141 0 124 18C139 42 110 75 84 70C75 94 43 94 24 83C8 103-24 98-38 85C-58 99-93 89-99 70C-135 69-148 45-137 21Q-155-5-120-20Z';
  const wool =
    k.at(-126, -2, k.path('M12 12Q-28 30-44 4Q-59-23-33-29Q-26-49 1-30Z', 'paper'), {
      angle: 12 * k.swing(t, 4),
    }) +
    k.solid(fleece, 'fleece', 13, '#b995a5') +
    k.path(
      'M-124 11Q-118 42-87 34Q-70 57-47 44Q-22 60-7 45Q8 65 34 47Q55 57 69 43C57 91 5 73-3 80Q-24 85-43 71Q-78 85-91 58Q-129 52-124 11Z',
      '#ddc9dc',
      0.55
    ) +
    k.line(
      'M-104-42Q-98-55-80-53M-60-64Q-50-76-34-70M-28-32Q-40-18-29-10Q-13-3-10-19M-85 11Q-74 23-62 10',
      '#e3c9be',
      6,
      0.8
    ) +
    k.line('M-105-48Q-101-58-85-59M-61-71Q-46-83-37-78', '#ffffff', 7);
  const ear = (side) =>
    k.at(
      side * 54,
      -31,
      k.path('M-5-10C6-29 55-25 67-4C67 22 17 26-3 11Z', 'woolLeg') +
        k.path('M15-3Q37-16 57-3Q44 12 15 6Z', 'pink'),
      { sx: side, angle: side * (27 - 43 * high + 14 * landing) }
    );
  const head = k.at(
    90,
    -9 - 5 * high,
    k.at(0, 12, k.oval(-2, 14, 72, 52, '#41284e', 0.2)) +
      k.line('M-63 25Q-30 83 32 64', '#cb3d3f', 17) +
      k.at(
        -22,
        64,
        k.line('M0 0v12', '#ae6428', 9) +
          k.oval(0, 28, 7, 9, '#744227') +
          k.solid('M-20 27C-12 21-20 4 0 4C20 4 12 21 20 27Q1 32-20 27Z', 'gold', 4) +
          k.line('M-8 17l2-5', '#fff5a8', 4),
        { angle: 23 * high + 20 * landing }
      ) +
      ear(-1) +
      ear(1) +
      k.solid('M-71-21C-68-77 61-89 70-26C77 26 52 71 0 71C-46 71-76 33-71-21Z', 'woolLeg', 7) +
      k.oval(-46, 24, 13, 7, '#ef9194', 0.82) +
      k.oval(46, 24, 13, 7, '#ef9194', 0.82) +
      eye(k, -28, 3, 16, blink, 3) +
      eye(k, 33, 3, 16, blink, 2) +
      k.oval(4, 43, 33, 22, '#ac8690') +
      k.path('M-7 29Q4 24 15 29Q14 39 4 41Q-6 39-7 29Z', '#301b2c') +
      k.line('M4 39v6Q-3 55-12 47M4 45Q12 55 20 46', '#442335', 4.4) +
      k.solid(
        'M-68-31C-82-47-67-72-45-69C-36-92-4-90 5-78C22-94 49-85 51-65C75-64 78-25 56-23C41-17 26-20 18-31C8-11-18-10-28-26Q-49-9-68-31Z',
        'fleece',
        6,
        '#b995a5'
      ) +
      k.line('M-30-53Q-15-64-4-55Q5-40-12-41', '#e3c9be', 5),
    { angle: nod - 6 * high }
  );
  return (
    background +
    k.moon(48, 49, 28) +
    k.sparkle(448, 107, 12 + 4 * k.swing(t, 2)) +
    k.path('M0 222Q83 169 213 220Q347 143 480 196V360H0Z', '#486890') +
    k.path('M0 241Q161 282 480 216V360H0Z', '#328078') +
    k.path('M0 261Q221 243 480 286V360H0Z', 'leaf') +
    k.line('M17 306l7 7l7-12M386 328l7 6l12-15M64 339l6-8M447 277l5 8l6-7', '#ade98f', 5) +
    k.shadow(233, 315, 144 - 39 * high, 1 - 0.56 * high) +
    rails +
    k.at(
      227,
      314 - 73 * high,
      k.at(
        0,
        -119,
        foot(-52, 26, false) +
          foot(89, -34, false) +
          foot(-92, 47, true) +
          foot(31, -40, true) +
          wool +
          head
      ),
      { sy: 1 - 0.115 * crouch, sx: 1 + 0.04 * crouch }
    ) +
    k.puff(124, 302, 26, k.span(t, 0.72, 0.94)) +
    k.puff(322, 301, 19, k.span(t, 0.74, 0.91))
  );
}

// A raindrop lands on the shell. The snail pulls in both feelers, then looks up after it.
function snail(t, k) {
  const background =
    k.backdrop('mint', { ground: 0 }) +
    k.gradient('shell', ['#ffc86a', '#f67539', '#d2462d', '#9c2837']) +
    k.gradient('snail', ['#ace666', '#6dcc73', '#35a57a', '#238578']);
  const fall = k.span(t, 0.12, 0.33);
  const fly = k.span(t, 0.33, 0.64);
  const tuck = k.hold(t, 0.33, 0.4, 0.47, 0.64);
  const bounce = k.shake(t, 0.33, 0.53, 2);
  const blink = k.hold(t, 0.33, 0.365, 0.48, 0.55) + k.beat(t, 0.82, 0.88);
  const slide = 11 * k.swing(t, 2);
  const look = -k.hold(t, 0.17, 0.28, 0.62, 0.76);
  const length = 72 - 35 * tuck;
  const feeler = (x, turn) =>
    k.at(
      x,
      -33,
      k.line(k.d`M0 0Q-4-38 0 ${-length}`, '#268374', 17) +
        k.line(k.d`M-3-7Q-8-38-2 ${-length}`, '#76d19c', 7) +
        k.oval(0, -length, 23, 25, 'snail') +
        eye(k, 0, -length - 2, 17, blink, 2 + 5 * look),
      { angle: turn + 3 * k.swing(t, 2) + 3 * look }
    );
  const head = k.at(
    344 + slide,
    180 + 20 * tuck,
    feeler(-17, -9) +
      feeler(22, 21) +
      k.solid('M-72-4C-72-75 63-78 64-11C65 32 30 54-3 52Q-67 52-72-4Z', 'snail', 7) +
      k.oval(-36, 4, 14, 9, '#fe9175') +
      k.oval(40, 2, 13, 9, '#fe9175') +
      k.line('M-14 3Q4 29 22 2', '#44202a', 6) +
      k.line('M-44-30Q-38-35-31-36', '#c0f7ab', 7),
    { angle: 2 * k.swing(t, 2) + 3 * look }
  );
  const back =
    k.solid(
      'M-81 85C-127 46-116-48-62-82C2-124 89-92 103-19C116 35 94 86 55 95C10 106-54 106-81 85Z',
      'shell',
      11
    ) +
    k.line(
      'M60 84C116 21 78-74 0-69C-88-64-103 57-28 68C43 79 73-3 20-25C-26-44-51 9-21 26Q3 38 9 15',
      '#9d392b',
      19
    ) +
    k.line(
      'M61 79C113 18 76-78 0-73C-88-68-103 53-28 64C43 75 73-7 20-29C-26-48-51 5-21 22Q3 34 9 11',
      '#ffbc59',
      11
    ) +
    k.line('M-92-19Q-85-51-53-71M-37-79l8-3', '#fff4bd', 10, 0.88) +
    k.line('M-50 29Q-57 14-50 1', '#ffa965', 6, 0.9);
  const drop = (x, y, r) =>
    k.at(
      x,
      y,
      k.oval(0, 0, 15, 14, '#2087ae', 0.77) +
        k.oval(-1, -2, 14, 13, '#85def1', 0.95) +
        k.oval(-5, -6, 5, 4, '#ffffff') +
        k.oval(6, 4, 3.8, 2.5, '#c7ffff'),
      { scale: r }
    );
  const body = k.d`M42 266C70 236 155 226 250 227Q298 207 ${284 + slide} 164L${383 + slide} 195C374 239 360 264 323 276C254 301 184 273 120 282Q50 287 42 266Z`;
  return (
    background +
    k.path('M-9 260Q209 207 493 265V360H-9Z', 'leaf') +
    k.path('M-8 314Q219 261 489 298V360H-8Z', 'pine') +
    k.line(
      'M-8 314Q223 257 489 297M124 290L59 347M216 282L148 365M325 281L268 368M404 287L371 362',
      '#94d77b',
      7
    ) +
    k.shadow(214, 282, 172) +
    k.solid(body, 'snail', 7) +
    k.line('M77 269Q122 263 186 269T312 261', '#bce873', 8) +
    head +
    k.at(183 + 0.48 * slide, 143 + 3 * k.swing(t, 2) + 6 * bounce, back, {
      angle: 3 * k.swing(t, 2) + 6 * bounce,
    }) +
    drop(401, 273, 0.8) +
    drop(431, 283, 0.45) +
    drop(
      178 - 148 * fly,
      -28 + 65 * fall * fall + 224 * fly * fly - 80 * fly * (1 - fly),
      1.08 * (1 - k.ramp(t, 0.635, 0.69))
    ) +
    k.sparkle(100, 72, 17 * k.beat(t, 0.57, 0.82)) +
    k.sparkle(393, 264, 9 * k.beat(t, 0, 0.25))
  );
}

export const pictures = {
  kaczka: { ms: 4600, still: 0.2, draw: duck },
  owca: { ms: 3900, still: 0.49, draw: sheep },
  ślimak: { ms: 4600, still: 0.1, draw: snail },
};
