/** Fruit and the kitchen. The same small leaves grow on the fruit and garnish the crêpe. */
function leaf(k, x, y, angle, scale = 1) {
  return k.at(
    x,
    y,
    k.path('M0 0C9-21 34-32 64-15C60 4 25 25 0 0Z', 'leaf') +
      k.path('M0 0Q31-9 64-15C60 4 25 25 0 0Z', '#126345', 0.46) +
      k.line('M-3 1Q15-4 44-10', '#c2eb82', 3.4),
    { angle, scale }
  );
}

// A pear, an apple and a little orange crowd into the bowl. A grape rolls over the rim.
function fruit(t, k) {
  const leap = k.beat(t, 0.12, 0.33);
  const nod = k.shake(t, 0.33, 0.65, 2);
  const pear =
    k.gradient('pear', ['#f4f281', '#c9db4b', '#80b835']) +
    k.at(
      235,
      190,
      k.line('M0-118Q-6-143 12-159', '#70402c', 10) +
        leaf(k, 0, -135, -3 - 10 * nod, 0.9) +
        k.solid(
          'M-64-4C-62-44-35-55-33-97C-31-144 28-145 34-104C41-63 66-48 69-15C77 68-72 74-64-4Z',
          'pear',
          9
        ) +
        k.line('M-20-94Q-17-114-5-114', '#fffcb3', 9) +
        k.line('M-47-10Q-46-27-36-38', '#fffbb6', 8, 0.8) +
        k.line('M20-62v1M34-37v1M14-47v1M25-25v1', '#9d8822', 4.5, 0.65),
      { angle: 5 + 6 * nod }
    );
  const apple = k.at(
    143,
    166,
    k.gradient('apple', ['#ff8260', '#ee3944', '#b91642']) +
      k.solid(
        'M-2-58C-44-81-91-49-75 7C-65 46-45 82-6 69C21 86 55 60 69 14C89-40 46-84-2-58Z',
        'apple',
        9
      ) +
      k.line('M-21-46Q-3-39 14-50', '#a72132', 7) +
      k.line('M-4-46Q-1-77-20-93', '#743b27', 10) +
      leaf(k, -6, -66, -28 + nod * 14) +
      k.line('M-58-9Q-57-30-40-37', '#fff5cb', 12, 0.87) +
      k.oval(-56, 12, 5, 6, '#fff5cb', 0.75),
    { angle: -9 - 5 * nod }
  );
  const orange = k.at(
    328,
    140 - 37 * leap,
    k.solid(k.disc(0, 0, 66), 'orange', 7) +
      k.oval(0, 0, 58, 58, '#fff6ce') +
      Array.from({ length: 8 }, (_, i) =>
        k.at(
          0,
          0,
          k.path(
            'M-3-9Q-1-5 2-8L28-40Q31-45 24-48Q12-54 1-53Q-5-53-4-46Z',
            i % 2 ? '#ff9b24' : '#ffb631'
          ) + k.line('M4-43L3-34M14-43L12-39', '#fff5bd', 4, 0.68),
          { angle: i * 45 }
        )
      ).join(''),
    { angle: -5 + 90 * k.ramp(t, 0.12, 0.33) }
  );
  const bowl =
    k.solid(k.pill(232, 303, 165, 25, 11), 'navy', 5) +
    k.solid('M54 190C64 270 133 304 232 305C342 305 397 266 410 190Q233 220 54 190Z', 'teal', 12) +
    k.line('M59 192Q232 219 405 192', '#146585', 24) +
    k.line('M57 186Q232 213 407 186', 'paper', 20) +
    k.line('M70 183Q123 192 172 193', '#ffffff', 7) +
    k.line('M97 224Q231 242 366 224', '#1d7580', 4, 0.6) +
    Array.from({ length: 7 }, (_, i) => {
      const x = i - 3;
      return k.at(
        232 + 36 * x,
        269 - 2.5 * x * x,
        k.path('M0 9Q-21-1-12-11Q2-9 0 9M3 9Q2-9 14-12Q23-2 3 9', '#fff1be'),
        { angle: -x * 7 }
      );
    }).join('');
  const grape = (x, y, r, shade = 0.24) =>
    k.oval(x + 2, y + 5, r, r, '#38174d', shade) +
    k.oval(x, y, r, r, 'grape') +
    k.oval(x - 0.31 * r, y - 0.4 * r, r * 0.28, r * 0.23, '#f8e3ff', 0.68);
  const drop = k.ramp(t, 0.35, 0.57);
  const roll = k.ramp(t, 0.36, 0.88);
  const bounce = k.beat(t, 0.57, 0.72) + 0.35 * k.beat(t, 0.72, 0.82);
  const x = 373 + 126 * roll;
  const grapes = [
    [375, 161, 22],
    [334, 177, 22],
    [384, 197, 23],
    [360, 183, 24],
    [319, 205, 20],
    [343, 225, 22],
    [371, 225, 21],
    [358, 252, 19],
    [349, 202, 23],
  ];
  return (
    k.backdrop('peach', { ground: 270 }) +
    k.shadow(236, 316, 185) +
    k.oval(232, 183, 181, 37, '#236783') +
    pear +
    apple +
    orange +
    bowl +
    k.gradient('grape', ['#d599e9', '#9655b4', '#5b3490']) +
    k.at(
      345,
      158,
      leaf(k, 0, 0, -12, 1.05) + grapes.map(([gx, gy, r]) => grape(gx - 345, gy - 158, r)).join(''),
      { angle: 4 * nod }
    ) +
    k.shadow(x, 318, 30, drop * (1 - 0.55 * bounce)) +
    k.at(x, 202 + 94 * drop * drop - 27 * bounce, grape(0, 0, 21, 0), {
      scale: k.hold(t, 0.02, 0.1, 0.83, 0.92),
    }) +
    k.sparkle(84, 105, 14 * k.beat(t, 0.62, 0.84))
  );
}

// A bee lands on the last white flower. The strawberry is already ripe.
function strawberry(t, k) {
  const land = k.hold(t, 0.12, 0.41, 0.61, 0.86);
  const tilt = k.swing(t) * 2.2;
  const bend = 7 * land + 3 * k.shake(t, 0.4, 0.55, 2);
  const flower = k.at(
    109,
    269 + bend,
    Array.from({ length: 5 }, (_, i) =>
      k.at(
        0,
        0,
        k.oval(1, -21, 18, 24, '#704234', 0.15) +
          k.oval(0, -24, 18, 24, 'paper') +
          k.line('M-3-15L-3-23', '#ffe8c9', 4),
        { angle: i * 72 + 14 }
      )
    ).join('') +
      k.solid(k.disc(0, 0, 17), 'gold', 4) +
      k.line('M-6-4v1M6-6v1M1 4v1', '#d88326', 4),
    { angle: bend }
  );
  const wing = 17 * k.swing(t, 24) * (1 - land);
  const bee = k.at(
    82 - 9 * k.swing(t) + 14 * land,
    92 + 132 * land + 8 * k.swing(t, 3) * (1 - land),
    k.at(1, -9, k.oval(0, -13, 11, 18, '#8dcad8') + k.oval(0, -12, 9, 16, '#efffff'), {
      angle: 18 + wing,
    }) +
      k.at(-2, -8, k.oval(0, -16, 12, 20, '#9bced7') + k.oval(0, -15, 10, 18, '#ffffff'), {
        angle: -43 - wing,
      }) +
      k.path('M-22-6L-36 2L-19 6Z', '#532942') +
      k.oval(0, 1, 29, 21, 'gold') +
      k.line('M-13-15Q-22-3-14 16M2-16Q-6-2 0 18', '#4a2632', 7) +
      k.line('M17-15Q18-22 26-23', '#4a2632', 3.3) +
      k.oval(19, -1, 3.8, 5, '#48252a') +
      k.oval(14, 7, 5, 3.6, 'coral'),
    { angle: 6 + 14 * land + 6 * k.swing(t, 3) }
  );

  // The rows of seeds follow the curve, with the smaller ones at the edges.
  const seeds = [
    [129, 6, 30],
    [162, 7, 32],
    [198, 6, 33],
    [234, 5, 32],
    [268, 4, 27],
    [296, 2, 26],
  ]
    .map(([y, count, space]) =>
      Array.from({ length: count }, (_, i) => {
        const x = (i - (count - 1) / 2) * space;
        return k.at(
          x,
          y - (x * x) / 490,
          k.oval(0, 1, 7.2, 11, '#ffb998', 0.54) +
            k.oval(0, -1, 7, 10, '#b31335', 0.65) +
            k.path('M-4-1Q-4-6 0-7Q5-5 4-1Q3 6 0 6Q-3 6-4-1Z', '#ffe79a'),
          { angle: x * 0.17, scale: 1 - Math.abs(x) * 0.0026 }
        );
      }).join('')
    )
    .join('');
  const cap =
    'M0 84Q-51 49-93 84Q-72 92-46 93Q-75 108-76 132Q-43 131-12 104Q-7 125 15 139Q32 109 26 96Q50 112 86 103Q70 79 42 74Q59 63 65 47Q28 43 0 84Z';
  const berry =
    k.gradient('berry', ['#ff8059', '#ff4141', '#cc0c39', '#92123b']) +
    k.solid(
      'M0 80C-72 54-126 86-124 155C-121 226-50 320 0 320C47 320 115 229 122 163C130 92 70 54 0 80Z',
      'berry',
      12
    ) +
    seeds +
    k.line('M-111 153Q-111 118-86 104', '#ffe9d0', 11, 0.8) +
    k.oval(-108, 173, 5, 6, '#ffe9d0', 0.85) +
    k.at(3, 8, k.path(cap, '#801032', 0.32)) +
    k.solid(cap, 'leaf', 6) +
    k.line('M-6 85Q-10 56-35 33', '#267858', 14) +
    k.line('M-9 82Q-12 54-36 32', '#62b950', 8) +
    k.line('M-49 111Q-31 94-10 90M5 89L12 107M10 80L43 63', '#b8ec85', 5, 0.87) +
    k.sparkle(-110, 142, 19 * k.beat(t, 0.66, 0.87));
  return (
    k.backdrop('mint', { ground: 270 }) +
    k.shadow(248, 314, 162) +
    leaf(k, 301, 292, -16, 1.9) +
    leaf(k, 301, 294, 16, 1.6) +
    k.at(240, 318, k.at(0, -318, berry), { angle: 9 + tilt }) +
    k.shadow(109, 309, 68) +
    leaf(k, 102, 277, 224, 1.13) +
    leaf(k, 108, 276, 166, 1.17) +
    flower +
    bee
  );
}

// The last slice spins on edge. Its rings are the colour of the soup it is going into.
function beetroot(t, k) {
  const up = k.hold(t, 0.07, 0.28, 0.68, 0.86);
  const wobble = k.shake(t, 0.26, 0.64, 2) + k.shake(t, 0.86, 1, 1);
  const sway = 4 * k.swing(t) + 10 * wobble;
  const greens = (turn, scale, fill) =>
    k.at(
      192,
      148,
      k.line('M-6 2Q-8-43-1-76', '#99204c', 12) +
        k.path(
          'M-5-53C-31-39-49-58-42-76C-36-85-56-95-33-107Q-27-124 0-133C10-119 34-122 32-103C52-95 34-88 42-71C45-54 15-38-5-53Z',
          fill
        ) +
        k.path(
          'M-5-53Q-8-103 0-133Q-27-124-33-107C-56-95-36-85-42-76C-49-58-31-39-5-53Z',
          '#d4f364',
          0.2
        ) +
        k.line('M-5-7Q-8-77 0-111M-5-73Q-22-77-27-93M-5-65Q12-66 25-85', '#c62c50', 5) +
        k.line('M-3-89Q9-91 18-106M-4-95L-16-107M-23-85L-34-87M-14-58L-30-65', '#e55965', 3.3) +
        k.line('M-4-10L-5-54', '#ff8590', 3),
      { angle: turn + sway, scale }
    );
  const disc =
    k.oval(0, 0, 73, 71, 'cutBeet') +
    [58, 42, 26, 10]
      .map((r, i) => k.line(k.disc(0, i - 1, r), '#ff8190', i % 2 ? 5 : 3.5, 0.58))
      .join('') +
    k.line('M-60-29Q-51-53-24-61', '#ffb9ad', 6, 0.84) +
    k.oval(-61, -14, 3, 4, '#ffb9ad', 0.96);
  const squash = 0.26 + 0.7 * up;
  const slice = k.at(
    345 + 17 * k.swing(t, 1, -0.1),
    284 - 54 * up - 19 * k.beat(t, 0.1, 0.32),
    k.oval(0, 0, 75, 72 * squash, '#6e173c') +
      k.at(-4, -10, k.at(0, 0, disc, { angle: 42 * k.swing(t, 1, -0.1) }), { sy: squash }),
    { angle: -14 * up + 8 * wobble }
  );
  const splash = k.beat(t, 0.85, 0.98);
  return (
    k.backdrop('butter', { ground: 268 }) +
    k.gradient('beet', ['#ea6285', '#b32359', '#761644', '#541130']) +
    k.gradient('cutBeet', ['#fa5c7c', '#dc265b', '#98163d']) +
    k.shadow(199, 307, 142) +
    k.shadow(351, 305, 96, 1 - 0.45 * up) +
    greens(-55, 0.94, 'pine') +
    greens(53, 1.19, 'leaf') +
    greens(-7, 1, 'leaf') +
    k.line(
      'M131 276Q133 300 113 302M178 300Q165 325 145 325M161 291Q165 307 134 312',
      '#8d2747',
      2.8
    ) +
    k.solid(
      'M172 130Q192 118 211 130C311 130 317 239 252 279C228 294 194 292 164 309C149 318 127 323 106 318Q132 317 147 300C150 285 92 289 84 216C78 166 121 126 172 130Z',
      'beet',
      11
    ) +
    k.line('M103 203Q107 169 139 156', '#ffad9d', 10, 0.86) +
    k.oval(103, 223, 4.6, 6, '#ffad9d') +
    k.line(
      'M171 133Q192 144 211 133M106 252Q122 270 152 271M232 161Q263 174 266 199M188 283Q206 279 209 275',
      '#791337',
      6,
      0.58
    ) +
    k.line('M115 247Q124 256 141 259M124 235l10 5M204 156q11 0 18 5', '#fa7691', 4, 0.9) +
    k.oval(338, 302, 86, 17, '#b93054', 0.4) +
    k.oval(281, 322, 13, 4, '#b93054', 0.6) +
    k.oval(246, 313, 6, 3, '#b93054', 0.5) +
    slice +
    k.oval(429 + 17 * splash, 293 - 37 * splash, 6 * splash, 9 * splash, 'cutBeet') +
    k.oval(419, 287 - 54 * splash, 4 * splash, 6 * splash, 'cutBeet')
  );
}

// One crêpe rolled, another folded. A runaway blueberry lands in the jam.
function crepe(t, k) {
  const background =
    k.backdrop('lilac', { ground: 237 }) +
    k.gradient('dough', ['#fff5b6', '#ffce66', '#e59525']) +
    k.gradient('baked', ['#ffdf84', '#ffbf48', '#e58b24']) +
    k.gradient('jam', ['#fa5473', '#d51d51', '#921534']) +
    k.gradient('blueberry', ['#92bfea', '#6466b7', '#2d275f']);
  const fall = k.span(t, 0.04, 0.27);
  const bounce = k.beat(t, 0.27, 0.45) + 0.32 * k.beat(t, 0.45, 0.56);
  const drip = 26 * k.hold(t, 0.3, 0.7, 0.84, 0.99);
  const spot = k.hold(t, 0.24, 0.29, 0.83, 0.96);
  const berry = (x, y, angle) =>
    k.at(
      x,
      y,
      k.oval(1, 2, 20, 20, '#311739', 0.19) +
        k.oval(0, 0, 20, 20, 'blueberry') +
        k.at(0, 0, k.path('M-3-7L1-16L5-10L14-11L10-4L13 3L4 2L-2 7L-3 0L-10-4Z', '#342053'), {
          angle,
        }) +
        k.line('M-14-6Q-12-11-8-12', '#b2ddff', 4.5)
    );
  const speckles = (spots) =>
    spots.map(([x, y, r]) => k.oval(x, y, r, 0.63 * r, '#bc5118', 0.41)).join('');
  const roll =
    k.solid('M98 171C71 115 131 80 165 89L391 154L363 228L108 182Q101 181 98 171Z', 'baked', 9) +
    k.line('M119 107Q132 94 156 99L348 151', '#fff0b0', 9) +
    speckles([
      [167, 116, 8],
      [182, 125, 4],
      [207, 124, 11],
      [272, 141, 7],
      [305, 146, 4],
      [320, 159, 9],
    ]) +
    k.at(
      377,
      191,
      k.oval(0, 0, 33, 40, '#b05419') +
        k.oval(-1, 0, 29, 36, 'jam') +
        k.line(
          'M-16 31C-36 19-33-31-3-34C29-39 36 11 15 23C-6 36-22 8-11-6Q-4-16 6-7',
          '#ffcf69',
          10
        ) +
        k.line('M-23-20Q-11-40 7-32', '#ffefa4', 6),
      { angle: 19 }
    );
  const fold =
    'M66 217Q152 159 245 125C263 116 279 119 289 128C302 141 325 145 329 164Q333 175 347 182Q370 200 356 221Q338 250 314 255C278 262 270 279 231 270L67 231Q55 226 66 217Z';
  const pancake =
    k.at(0, 18, k.path(fold, '#a45121')) +
    k.at(-1, 14, k.path(fold, 'dough')) +
    k.at(0, 9, k.path(fold, 'jam')) +
    k.at(2, 5, k.path(fold, '#dc781f')) +
    k.path(fold, 'baked') +
    k.line('M73 221Q159 165 240 136M89 230L236 264Q256 268 279 258', '#ffefb5', 7) +
    k.line(
      'M245 129Q265 119 282 134Q302 149 310 150M321 164Q327 184 344 190Q367 211 335 233',
      '#d77626',
      7
    ) +
    speckles([
      [110, 220, 10],
      [134, 213, 4],
      [144, 230, 8],
      [177, 196, 7],
      [174, 206, 3],
      [200, 236, 12],
      [220, 244, 6],
      [253, 228, 9],
      [269, 233, 5],
      [287, 247, 6],
      [330, 208, 10],
      [313, 221, 6],
      [283, 162, 9],
      [268, 141, 6],
      [199, 176, 3],
    ]) +
    k.path(
      k.d`M164 188Q174 172 215 174Q278 170 291 186C308 201 272 203 261 209Q244 219 234 205C221 196 221 221 212 221C199 223 194 208 193 209Q177 213 177 ${231 + drip}C177 ${251 + drip} 157 ${251 + drip} 157 ${230 + drip}C157 209 148 199 164 188Z`,
      'jam'
    ) +
    k.line(k.d`M177 197Q164 204 164 ${227 + drip}`, '#ff838a', 5, 0.92) +
    k.oval(199, 195, 9, 4, '#ff9b98', 0.88) +
    leaf(k, 237, 165, -51, 1.08) +
    leaf(k, 239, 163, -6, 1.04) +
    berry(211, 155, -35) +
    berry(246, 164, 9) +
    k.at(
      197 - 66 * (1 - fall),
      137 - 185 * (1 - fall * fall) - 36 * bounce,
      berry(0, 0, 22 + 125 * fall + 28 * bounce),
      { opacity: k.hold(t, 0, 0.09, 0.84, 0.99) }
    ) +
    k.sparkle(272, 191, 12 * spot * k.beat(t, 0.35, 0.57));
  const sugar = Array.from({ length: 36 }, (_, i) => {
    const x = 148 + ((i * 71) % 153) + 15 * Math.sin(i * 11);
    const y = 201 + 35 * Math.cos(i * 13.4);
    const r = 1.7 + (1.2 * (i % 3)) / 2;
    const u = k.ramp(t, 0.26 + 0.006 * i, 0.55 + 0.006 * i);
    return k.oval(
      x + 21 * (1 - u),
      y - 252 * (1 - u),
      r,
      r,
      '#fffbea',
      0.91 * (1 - k.ramp(t, 0.84, 1))
    );
  }).join('');
  return (
    background +
    k.shadow(243, 307, 226) +
    k.oval(240, 264, 206, 68, '#909fd7') +
    k.oval(240, 251, 210, 69, 'paper') +
    k.oval(240, 251, 196, 59, '#5aa6bf') +
    k.oval(240, 251, 190, 55, 'paper') +
    k.oval(243, 241, 165, 60, '#a24b1c', 0.24) +
    k.steam(196, 101, t, { size: 56 }) +
    roll +
    pancake +
    sugar
  );
}

export const pictures = {
  owoc: { ms: 4600, still: 0.57, draw: fruit },
  truskawka: { ms: 4600, still: 0.07, draw: strawberry },
  burak: { ms: 4200, still: 0.48, draw: beetroot },
  naleśnik: { ms: 4600, still: 0.75, draw: crepe },
};
