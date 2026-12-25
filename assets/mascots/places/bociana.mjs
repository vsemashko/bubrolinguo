/**
 * Bociana's dressing room at the opera. By day the sun comes in from the left, in the evening the
 * bulbs around the mirror are on, and light from the stage falls through the curtain. On a wide stage
 * the way out to the audience is in the middle, between her window and her mirror.
 */
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const swing = (t, turns = 1, shift = 0) => Math.sin(2 * Math.PI * (turns * t + shift));

const channels = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
const hex = (values) =>
  '#' + values.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
/** A colour as it looks in coloured light. Two colours together turn grey, so it keeps its own. */
const under = (color, light) => {
  const by = channels(light);
  const lit = channels(color).map((v, i) => (v * by[i]) / 255);
  const grey = 0.3 * lit[0] + 0.59 * lit[1] + 0.11 * lit[2];
  return hex(lit.map((v) => Math.max(0, Math.min(255, grey + 1.12 * (v - grey)))));
};

const faint = (opacity) => (opacity < 1 ? ` opacity="${n(opacity)}"` : '');
const path = (d, fill, opacity = 1) => `<path d="${d}" fill="${fill}"${faint(opacity)}/>`;
const line = (d, color, width, opacity = 1, more = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${faint(opacity)}${more}/>`;
const round = ' stroke-linecap="round"';
const oval = (x, y, rx, ry, fill, opacity = 1) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${faint(opacity)}/>`;
const box = (x, y, w, h, r, fill, opacity = 1) =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}"${faint(opacity)}/>`;
const at = (x, y, art, { angle = 0, scale = 1 } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${n(angle) ? ` rotate(${n(angle)})` : ''}${scale === 1 ? '' : ` scale(${n(scale)})`}">${art}</g>`;

const cloud = 'M8 0C-6 0-4-16 10-15C12-30 34-32 40-20C48-34 72-28 70-14C84-18 92 0 78 0Z';
const pane = 'M98 400V262A66 66 0 0 1 230 262V400Z';
/** The arched mirror and its frame: everything that lies r away from its middle line. */
const arch = (r, bottom) => `M${500 - r} ${bottom}V392A${r} ${r} 0 0 1 ${500 + r} 392V${bottom}Z`;
// Where the bulbs sit, from the lowest on the left over the top to the lowest on the right.
const bulbs = range(15).map((i) => {
  const far = (i - 7) * 58.9;
  const bow = 150 * (Math.PI / 2);
  const turn = Math.max(-bow, Math.min(bow, far)) / 150;
  return [
    500 + 150 * Math.sin(turn),
    392 - 150 * Math.cos(turn) + Math.max(0, Math.abs(far) - bow),
  ];
});
// Shade is never black or grey.
const shadow = '#5a1230';
// The light of the evening on things in the room, near the mirror and outside.
const [room, warm, dusk] = ['#8f5f7c', '#ecbda2', '#4d4a86'];

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    let named = 0;
    const url = (name) => `url(#${scope}${name})`;
    const stops = (list) =>
      list
        .map(
          ([offset, color, opacity = 1]) =>
            `<stop offset="${offset}" stop-color="${color}"${opacity < 1 ? ` stop-opacity="${opacity}"` : ''}/>`
        )
        .join('');
    const even = (colors) => stops(colors.map((color, i) => [n(i / (colors.length - 1)), color]));
    const fade = (name, colors, way = 'x2="0" y2="1"') =>
      `<linearGradient id="${scope}${name}" ${way}>${even(colors)}</linearGradient>`;
    const ball = (name, list, more = '') =>
      `<radialGradient id="${scope}${name}"${more}>${stops(list)}</radialGradient>`;
    /** Cloth in folds: a pattern of one fold, because not every browser repeats a gradient. */
    const folded = (name, from, width, colors) =>
      fade(name + '1', [...colors, colors[0]], '') +
      `<pattern id="${scope}${name}" x="${from}" width="${width}" height="900" patternUnits="userSpaceOnUse">${box(0, 0, width, 900, 0, url(name + '1'))}</pattern>`;
    /** A colour of the day, in the evening in the given light. */
    const q = (color, light = room) => (night ? under(color, light) : color);
    /** A chubby thing: a crescent of shade along the edge that looks away from the light. */
    const solid = (d, fill, dx = -5, dy = -6, shade = shadow, strength = 0.26) => {
      const id = scope + 'o' + named++;
      return (
        `<clipPath id="${id}"><path id="${id}p" d="${d}"/></clipPath><g clip-path="url(#${id})">` +
        `<use href="#${id}p" fill="${fill}"/><use href="#${id}p" fill="${shade}" opacity="${strength}"/>` +
        `<use href="#${id}p" x="${dx}" y="${dy}" fill="${fill}"/><use href="#${id}p" fill="${url('volume')}"/></g>`
      );
    };
    const put = (name, x, y, { angle = 0, scale = 1, fill = '' } = {}) =>
      `<use href="#${scope}${name}" transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${angle})` : ''}${scale === 1 ? '' : ` scale(${scale})`}"${fill && ` fill="${fill}"`}/>`;

    const white = '#ffffff';
    const cream = q('#fff3e2', '#d8aaa2');
    const [gold, amber, brown] = night
      ? ['#e9ac58', '#c98338', '#8a4a2a']
      : ['#f3c05a', '#d6963a', '#a9682a'];

    // -------------------------------------------------------- over the roofs
    // Two stork chicks: by day one of them practises an aria, at night they sleep.
    const chick = (x, y, turn, sings) =>
      at(
        x,
        y,
        path('M-4-10Q-7-19-1-17Q0-23 4-16Q9-19 7-10Z', q('#f4e8e0', '#9a94c8')) +
          oval(0, 0, 11.5, 11, q('#fffaf4', '#9a94c8')) +
          (sings ? path('M7 2L18.3 11.3L6 7Z', '#c9402f') : '') +
          path(sings ? 'M6-4L24-4.4L7 5Z' : 'M6-4L24 1L7 5Z', q('#ee6a3f', '#a97a98')) +
          (night
            ? line('M0-2q3 3 6 0', '#2c2448', 1.8, 1, round)
            : oval(3, -3, 2.6, 3, '#2b1a24') +
              oval(3.8, -4, 0.9, 0.9, white) +
              oval(0, 4, 3, 2, '#ffb3a0', 0.8)),
        { angle: turn }
      );
    const nest =
      box(148, 338, 36, 66, 2, q('#cf7457', dusk)) +
      path(
        'M148 338H160V404H148ZM148 352h36v3h-36zM148 372h36v3h-36z',
        white,
        night ? 0.05 : 0.18
      ) +
      box(172, 338, 12, 66, 0, shadow, 0.2) +
      box(142, 332, 48, 9, 3, q('#e08e6c', dusk)) +
      (night ? '' : box(140, 308, 24, 14, 6, '#b8364a')) +
      chick(152, 302, night ? 24 : -4) +
      (night ? chick(180, 306, -150) : chick(180, 299, -13, true)) +
      (night ? path('M138 312Q166 300 196 312L192 322H142Z', '#8f3a50') : '') +
      path(
        'M116 312Q140 322 166 321Q194 322 216 311Q212 336 190 340H142Q120 336 116 312Z',
        q('#9a6a44', '#55508c')
      ) +
      line(
        'M112 318L142 326M124 331L160 322M150 336L196 324M176 337L216 322M206 308L190 326M120 308L136 322',
        q('#c69462', '#6a62a0'),
        3,
        1,
        round
      );
    // Far away on the river lies the boat with Karolina's studio. Its red light is on.
    const boat =
      path('M102 362H128L124 370H106Z', q('#3f8f92', '#7f8fc4')) +
      path('M106 362V353H122V362Z', q('#bfe8da', '#7f8fc4')) +
      box(109, 355, 10, 4, 1, night ? '#ffd277' : '#fff3dc') +
      line('M114 353V345', q('#24505a', dusk), 1.4) +
      (night ? oval(114, 344, 9, 9, url('red')) : '') +
      oval(114, 344, 2.2, 2.2, '#ff5a45');
    const sky = night
      ? oval(196, 236, 40, 40, url('pale')) +
        path('M200 222A14 14 0 1 0 210 242A11.5 11.5 0 0 1 200 222Z', '#fff0c4') +
        line(
          'M126 240h.1M142 214h.1M114 270h.1M160 254h.1M216 278h.1M170 206h.1',
          '#fff3d6',
          2.4,
          0.9,
          round
        ) +
        path('M90 296C120 288 170 290 240 298C190 304 130 306 90 296Z', '#c56a86', 0.55)
      : at(108, 262, path(cloud, white, 0.9), { scale: 0.8 }) +
        at(180, 240, path(cloud, white, 0.65), { scale: 0.6 });
    const river =
      path('M90 352Q130 332 170 344T240 338V360H90Z', q('#a3d6c3', '#5a4f8c')) +
      box(90, 354, 150, 30, 0, night ? '#7a5f94' : '#8fd6d2') +
      (wide ? at(12, 0, boat) : boat) +
      path('M90 404V384L112 370L138 388V404Z', q('#d9694c', dusk)) +
      path('M186 404V376L214 358L240 374V404Z', q('#c9563f', dusk)) +
      path('M200 404V386h10v18zM218 404V386h10v18z', night ? '#ffd277' : '#ffe3b4') +
      nest;
    const seen = (outline, art) =>
      `<clipPath id="${scope}pane"><path d="${outline}"/></clipPath><g clip-path="${url('pane')}">${art}${line(outline, shadow, 14, 0.2, ' transform="translate(4 6)"')}</g>`;
    const jamb = 'M84 408V262A80 80 0 0 1 244 262V408Z';
    const casement =
      at(6, 8, path(jamb, shadow, 0.18)) +
      path(jamb, q('#e8c49a', '#a87890')) +
      at(-2, -2, path(jamb, cream)) +
      seen(pane, box(90, 190, 150, 220, 0, url('sky')) + sky + river) +
      line('M98 262H230M164 262V196M164 262L118 214M164 262L210 214', cream, 5) +
      path('M150 262A14 14 0 0 1 178 262Z', cream) +
      line(pane, q('#e8c49a', '#86608c'), 3) +
      box(78, 418, 176, 16, 6, shadow, 0.18) +
      box(72, 402, 184, 21, 8, q('#e8c49a', '#a87890')) +
      box(72, 400, 184, 16, 7, cream);

    // -------------------------------------------------------------- the wall
    const swags = [0, 225, 450, 675]
      .map(
        (x) =>
          path(`M${x - 6} 0V44Q${x + 112} 148 ${x + 231} 44V0Z`, url('swag')) +
          line(
            `M${x + 6} 30Q${x + 112} 112 ${x + 219} 30M${x + 16} 14Q${x + 112} 76 ${x + 209} 14`,
            night ? '#3f0a22' : '#7a1c30',
            5,
            0.4
          ) +
          line(`M${x + 2} 40Q${x + 112} 130 ${x + 223} 40`, night ? '#c9414f' : '#ec6f6f', 4, 0.5) +
          line(
            `M${x - 2} 46Q${x + 112} 148 ${x + 227} 46`,
            gold,
            13,
            1,
            ' stroke-dasharray="4 1.4"'
          ) +
          line(`M${x - 2} 39Q${x + 112} 140 ${x + 227} 39`, amber, 4)
      )
      .join('');
    const tassels = [0, 225, 450, 675, 900]
      .map(
        (x) =>
          path(
            `M${x - 11} 58Q${x} 48 ${x + 11} 58L${x + 14} 104Q${x} 110 ${x - 14} 104Z`,
            url('gold')
          ) +
          oval(x, 48, 10, 10, gold) +
          box(x - 11, 58, 22, 5, 2, brown, 0.6)
      )
      .join('');

    // Everybody knows what storks carry in such a cloth. It hangs on its peg: tonight she sings.
    const bundle =
      path(
        'M290 330C308 350 330 364 330 390C330 414 310 426 290 426C270 426 252 414 252 390C252 364 276 350 290 330Z',
        shadow,
        0.16
      ) +
      line(
        'M276 324C270 300 276 288 285 288S300 300 294 324',
        q('#ecd6cc', '#d8a49c'),
        9,
        1,
        round
      ) +
      oval(285, 299, 9, 9, brown) +
      oval(284, 298, 7.5, 7.5, gold) +
      oval(282, 295.5, 2.6, 2.2, '#fff6dc', 0.8) +
      path('M282 326C266 328 254 324 243 311C258 306 276 310 288 322Z', q('#fff6ee', '#ecc4b8')) +
      path('M284 324C296 312 312 308 328 314C322 328 304 334 288 330Z', q('#ecd6cc', '#cc9590')) +
      solid(
        'M284 324C296 336 324 352 325 382C326 406 304 416 284 416C263 416 243 406 244 382C245 352 272 336 284 324Z',
        q('#fffaf2', '#ecc4b8'),
        -7,
        -5
      ) +
      line(
        'M266 366h.1M286 356h.1M304 370h.1M258 390h.1M280 384h.1M300 396h.1M272 404h.1',
        q('#b9dfea', '#c0a6c4'),
        9,
        0.9,
        round
      ) +
      line(
        'M278 338C268 354 256 364 252 380M290 338C300 354 310 362 316 376M284 342Q282 352 283 362',
        q('#e6c8c0', '#b98898'),
        2.6,
        0.9,
        round
      ) +
      oval(284, 327, 10, 8, q('#f7e6de', '#d8a49c')) +
      line('M290 326Q312 338 310 352', q('#e2707c', warm), 3, 1, round) +
      `<circle cx="310" cy="367" r="8" fill="none" stroke="${gold}" stroke-width="4"/>` +
      box(301, 353, 18, 7, 3.5, night ? '#4f98b4' : '#6fbccd') +
      oval(310, 351, 5, 4, q('#f2b98e', warm));

    const poster = (x, y, turn, paper, art) =>
      at(x, y, box(-47, -62, 100, 132, 3, shadow, 0.18) + box(-50, -66, 100, 132, 3, paper) + art, {
        angle: turn,
      });
    const posters =
      poster(
        718,
        230,
        -8,
        q('#8fc7c0', '#9c8ab4'),
        oval(0, 14, 40, 30, q('#5aa06a', '#9c8ab4')) +
          oval(-20, -14, 13, 13, q('#5aa06a', '#9c8ab4')) +
          oval(-20, -15, 7.5, 8, q('#fff6e4', '#deb09e')) +
          oval(-18, -14, 3.6, 4, '#2b1a24') +
          line('M-28 16Q-16 30 4 28', q('#2f6b4a', '#9c8ab4'), 4, 1, round) +
          path('M-34 62Q-26 42 0 44H20V62Z', q('#b8364a', '#b884a0'))
      ) +
      poster(
        756,
        222,
        4,
        q('#fff0d6', '#deb09e'),
        oval(4, -8, 36, 36, q('#f3c05a', '#eeb090')) +
          path('M-40 58V40Q-14 30 0 38T40 36V58Z', q('#8fcdc0', '#b09aae')) +
          line('M-4 36V22M4 36L8 24', q('#e2553a', '#e0a08c'), 3) +
          path(
            'M-24 24C-22 6-4-2 6-4C6-18 12-30 22-28C32-26 30-14 24-8C24 8 18 26 0 26Z',
            q('#fffaf2', '#eebca8')
          ) +
          path('M-34 20C-24 6-6 2 6 6C4 20-10 30-30 28Z', q('#3b2430', '#a87f90')) +
          path('M27-24L48-36L30-17ZM28-18L46-14L28-12Z', q('#e2553a', '#e0a08c'))
      );

    // ------------------------------------------------------------ the mirror
    const lamp = (i) => {
      const [x, y] = bulbs[i];
      // One bulb sits loose. Now and then it nearly goes out.
      const on =
        i === 4 && t > 0.6 && t < 0.8 ? 1 - 0.8 * Math.sin(15 * Math.PI * (t - 0.6)) ** 2 : 1;
      return on < 1
        ? put('socket', x, y) + `<g opacity="${n(on)}">${put('bulb', x, y)}</g>`
        : put('socket', x, y) + put('bulb', x, y);
    };
    const crown =
      path(
        'M446 236C420 226 404 238 412 250C424 244 434 246 440 256ZM554 236C580 226 596 238 588 250C576 244 566 246 560 256Z',
        amber
      ) +
      path(
        'M500 238C478 236 462 226 458 208C468 210 474 206 476 194C486 200 492 194 500 182C508 194 514 200 524 194C526 206 532 210 542 208C538 226 522 236 500 238Z',
        url('gold')
      ) +
      line('M500 228V196M486 226L474 208M514 226L526 208', brown, 3, 0.45, round);
    const heart = line(
      'M441 372C420 356 414 338 426 332C434 328 440 336 442 342C444 334 452 326 460 331C472 339 460 358 441 372',
      '#d8384a',
      5.5,
      night ? 0.9 : 0.85,
      round + ' stroke-linejoin="round"'
    );
    // On the wide stage it stands lower, without the crown, and the heart sits where one can see it.
    const mirror =
      at(7, 9, path(arch(172, 596), shadow, 0.2)) +
      (wide ? '' : crown) +
      path(arch(172, 596), brown) +
      path(arch(170, 596), url('gold')) +
      path(arch(133, 596), brown, 0.8) +
      path(arch(128, 596), url('glass')) +
      `<clipPath id="${scope}glass2"><path d="${arch(128, 596)}"/></clipPath><g clip-path="${url('glass2')}">` +
      path(
        'M372 470L560 250H610L372 540ZM400 596L628 320V362L440 596Z',
        white,
        night ? 0.07 : 0.32
      ) +
      line(arch(128, 610), shadow, 16, 0.16, ' transform="translate(4 6)"') +
      '</g>' +
      (wide ? at(24, -50, heart) : heart) +
      line('M332 584V394A169 169 0 0 1 669 394V584', '#fff6dc', 2.5, night ? 0.5 : 0.7) +
      range(15).map(lamp).join('');
    const helmet = at(
      wide ? 622 : 664,
      wide ? 282 : 352,
      path(
        'M-40 24C-42-12-22-32 2-32C26-32 46-12 44 24ZM-34 4C-58 6-70-16-60-42Q-48-20-30-16ZM36 4C62 6 74-16 64-42Q52-20 34-16Z',
        shadow,
        0.2
      ) +
        [-1, 1]
          .map(
            (side) =>
              `<g transform="scale(${side} 1)">${solid('M34 2C60 4 74-18 62-46C54-28 44-20 30-18Z', q('#fff0d6', warm), side * -4, -4)}${path('M66-22Q72-34 62-46Q60-36 56-30Q62-28 66-22Z', q('#a9682a', warm))}</g>`
          )
          .join('') +
        solid('M-40 22C-42-14-22-34 0-34C22-34 42-14 40 22Z', url('gold'), -7, -3, '#8a3a1c', 0.4) +
        path('M-6-35Q0-38 6-35L8 20H-8Z', q('#ffe7a8', warm)) +
        line('M-28-6Q-24-22-12-27', '#fff8e0', 4.5, 0.85, round) +
        box(-45, 14, 90, 14, 7, brown) +
        box(-45, 12, 90, 13, 6.5, gold) +
        line('M-34 18.5h.1M-17 18.5h.1M0 18.5h.1M17 18.5h.1M34 18.5h.1', '#fff3cc', 6, 0.9, round),
      { angle: wide ? 28 : 10 }
    );

    // ------------------------------------------------------------- the stage
    // The curtain hangs still at the rod and moves in the draught below it. The slant is in degrees: as
    // a plain factor it is so small that rounding would make the cloth jump.
    const draught = swing(t, 2);
    const drape = (way, still = 2.71) =>
      `<g transform="translate(${n(-still * draught)} 0) skewX(${n(0.5 * draught)})">${path(way, night ? '#8f2238' : '#c23a4a')}${path(way, url('folds'))}${path(way, url('dim'))}</g>`;
    const left =
      'M688 310H792C791 400 792 452 780 520C770 580 752 640 740 764Q730 772 720 764T688 764Z';
    const right =
      'M788 310H872V764Q860 772 850 764T834 764C826 660 818 590 806 530C794 470 789 400 788 310Z';
    const curtain =
      box(730, 420, 110, 340, 0, url('stage')) +
      drape(left) +
      drape(right) +
      // The light of the stage lies on the folds beside the gap.
      oval(792, 610, 76, 170, url('halo'), night ? 0.62 : 0.5) +
      box(688, 312, 184, 16, 0, shadow, 0.35) +
      box(676, 298, 204, 11, 5.5, url('gold')) +
      [702, 726, 750, 774, 806, 830, 854].map((x) => box(x - 4, 294, 8, 22, 4, amber)).join('') +
      oval(676, 303, 11, 11, gold) +
      oval(673, 300, 4, 4, '#fff3cc', 0.8);

    // -------------------------------------------------------- the furniture
    // A quiet folding screen, because she stands in front of it: reeds and lilies, her other home.
    const [lit, dim, reed] = night
      ? ['#8a4258', '#6f3049', '#a4586a']
      : ['#e09d9f', '#c98390', '#b86c7c'];
    const screen =
      path('M276 448L286 470V746H276Z', shadow, 0.14) +
      oval(166, 766, 150, 15, url('shade'), 0.7) +
      path('M42 456Q80 424 120 444V758L42 766Z', lit) +
      path('M120 444Q160 426 198 458V768L120 758Z', dim) +
      path('M198 458Q238 426 276 446V758L198 768Z', lit) +
      oval(204, 548, 42, 42, night ? '#a85e70' : '#f3c4be', 0.55) +
      path(
        [
          [58, -10],
          [72, 14],
          [92, -16],
          [106, 8],
          [134, -8],
          [152, 16],
          [180, 10],
          [214, -12],
          [232, 12],
          [258, -6],
        ]
          .map(([x, lean], i) => {
            const tip = [560, 600, 530, 610, 590, 560, 600, 580, 620, 570][i];
            return `M${x - 5} 736Q${x - 3 + lean / 4} ${(tip + 736) / 2} ${x + 2 * lean} ${tip}Q${x + 5 + lean / 4} ${(tip + 736) / 2} ${x + 5} 736Z`;
          })
          .join(''),
        reed,
        0.55
      ) +
      line(
        'M84 736Q82 600 88 520M144 736Q150 620 142 540M168 736Q164 640 172 580M244 736Q240 600 248 500',
        reed,
        3,
        0.7
      ) +
      line(
        'M88 520L89 488M142 540L140 508M172 580L174 552M248 500L250 466',
        reed,
        11,
        0.75,
        round
      ) +
      path(
        'M54 728Q82 716 110 726Q98 738 78 737L84 730L72 737Q58 736 54 728ZM204 730Q230 716 268 728Q250 742 226 739L234 732L218 738Q208 736 204 730Z',
        reed,
        0.8
      ) +
      line('M54 746H92M132 742H186M150 750H178M210 748H262', reed, 3, 0.5, round) +
      line(
        'M48 460Q82 432 115 450V752L48 760ZM125 450Q160 434 193 462V761L125 752ZM203 462Q238 434 271 452V752L203 761Z',
        gold,
        3,
        night ? 0.5 : 0.8
      );
    const stars = [
      [46, 484, 5],
      [70, 476, 4],
      [91, 502, 5],
      [47, 532, 4],
      [70, 522, 6],
      [94, 546, 4],
      [70, 558, 4],
    ];
    const cloak =
      path(
        'M36 448Q62 424 96 440C104 480 98 520 108 566Q96 580 84 570T58 574T34 568Z',
        q('#4a5796', '#8478ac')
      ) +
      path('M36 448Q62 424 96 440L98 454Q64 440 36 462Z', q('#6a78ba', '#8478ac')) +
      line('M58 452Q54 510 58 570M80 446Q82 510 84 566', q('#36427c', '#8478ac'), 4, 0.7, round) +
      path(
        stars
          .map(
            ([x, y, r]) =>
              `M${x} ${y - r}q1 ${r - 1} ${r} ${r}q-${r - 1} 1-${r} ${r}q-1-${r - 1}-${r}-${r}q${r - 1}-1 ${r}-${r}z`
          )
          .join(''),
        '#ffd98a'
      );

    // A pattern may show a hair between two folds, so the same cloth lies under it.
    const skirt = 'M346 604H654L668 764Q640 772 612 764T556 764T500 764T444 764T388 764T332 764Z';
    const table =
      oval(500, 768, 206, 20, url('shade')) +
      path(skirt, night ? '#8a4258' : '#cc7f8b') +
      path(skirt, url('pleats')) +
      path(
        'M346 604H654L656 626Q628 646 602 628Q576 648 550 628Q526 648 500 628Q474 648 450 628Q424 648 398 628Q372 646 344 626Z',
        q('#fff0e4', '#c99a98')
      ) +
      line(
        'M344 626Q372 646 398 628Q424 648 450 628Q474 648 500 628Q526 648 550 628Q576 648 602 628Q628 646 656 626',
        gold,
        4
      ) +
      box(330, 600, 340, 12, 5, brown, 0.6) +
      box(324, 588, 352, 17, 8.5, amber) +
      box(324, 586, 352, 13, 6.5, q('#fff6ea', warm));
    const bottles =
      path(
        'M366 588H440Q400 582 366 588ZM432 588H500Q470 580 432 588ZM500 588H534Q516 582 500 588Z',
        shadow,
        0.3
      ) +
      oval(384, 566, 21, 21, q('#e98a98', warm)) +
      oval(384, 572, 16, 13, q('#c9566c', warm)) +
      line('M370 558Q374 550 381 549', white, 4, 0.75, round) +
      box(376, 532, 16, 15, 4, gold) +
      line('M392 540Q414 534 420 552', amber, 3.5, 1, round) +
      oval(422, 561, 8, 10, q('#b8364a', warm)) +
      box(438, 556, 50, 32, 9, night ? '#3b7c84' : '#7fc0bc') +
      box(434, 548, 58, 13, 6.5, night ? '#6fa79f' : '#c7e8dc') +
      oval(463, 540, 20, 13, q('#fff6ee', warm)) +
      oval(463, 531, 5, 5, gold) +
      box(506, 548, 14, 40, 5, gold) +
      path('M508 550V528Q513 516 518 528V550Z', q('#d8384a', warm));
    const rose = (x, y, scale, angle, fill) => put('rose', x, y, { scale, angle, fill });
    const [red, pink, milk] = [q('#d9364a', warm), q('#f08a94', warm), q('#ffeadb', warm)];
    const vase =
      path('M596 500Q590 470 606 452M620 500V440M640 500Q650 474 640 456', q('#4f9a6c', warm)) +
      line(
        'M612 540Q604 500 590 486M622 540V480M632 540Q640 506 656 492',
        q('#3f8259', warm),
        5,
        1,
        round
      ) +
      rose(588, 476, 1.15, 10, red) +
      rose(656, 484, 1.1, 60, red) +
      rose(622, 458, 1.3, -20, red) +
      rose(606, 502, 1, 100, pink) +
      rose(640, 506, 1.05, 30, red) +
      solid(
        'M600 520Q622 510 644 520Q640 540 650 562Q652 588 638 588H606Q592 588 594 562Q604 540 600 520Z',
        night ? '#2b6c7a' : '#4aa0a8',
        -5,
        -3
      ) +
      line('M606 532Q610 546 604 562', white, 4, 0.8, round);

    const pouf =
      oval(562, 786, 70, 12, url('shade')) +
      path('M512 752H522L518 788H510ZM602 752H612L614 788H606Z', amber) +
      solid(
        'M500 716Q500 684 562 684Q624 684 624 716V748Q624 760 562 760Q500 760 500 748Z',
        url('plush'),
        -5,
        -4
      ) +
      line('M502 750Q562 768 622 750', gold, 14, 1, ' stroke-dasharray="3.4 1.3"') +
      line('M502 742Q562 760 622 742', amber, 4) +
      path(
        'M508 714Q512 694 562 694Q600 694 612 706Q590 700 562 701Q526 702 508 714Z',
        white,
        night ? 0.16 : 0.24
      ) +
      oval(562, 698, 6, 4, gold);

    // An admirer has come with the roses. He would rather not be seen by a stork.
    const peek = 7 * swing(t, 1) + 3 * swing(t, 2);
    const wink = Math.max(0, swing(t, 3, 0.1)) > 0.97 ? 0.15 : 1;
    const [skin, belly] = [night ? '#6d9d4c' : '#74bd58', night ? '#9fc46a' : '#a6dc7c'];
    const frog = at(
      416,
      690 + 0.6 * peek,
      solid(
        'M-28 6C-30-8-18-14 0-14C18-14 30-8 28 6C28 22 14 30 0 30C-14 30-28 22-28 6Z',
        skin,
        -3,
        -4,
        '#1f4a3a'
      ) +
        oval(-15, -14, 11.5, 11.5, skin) +
        oval(15, -14, 11.5, 11.5, skin) +
        oval(-15, -15, 8, 8 * wink, '#fffbee') +
        oval(15, -15, 8, 8 * wink, '#fffbee') +
        oval(-18, -15, 4, 4.6 * wink, '#24161e') +
        oval(12, -15, 4, 4.6 * wink, '#24161e') +
        path('M-20 10Q0 20 20 10Q14 26 0 26Q-14 26-20 10Z', belly) +
        line('M-17 7q5 5 10 0t9 0 9 0 6-2', '#2b4a2c', 3, 1, round) +
        oval(-22, 4, 4.5, 3, '#f28f7c', 0.7) +
        oval(22, 4, 4.5, 3, '#f28f7c', 0.7) +
        path('M27-22q5 8 0 11q-6-2 0-11Z', '#bfe8f4')
    );
    const roses =
      oval(414, 790, 60, 12, url('shade')) +
      put('leaf', 372, 706, { angle: 200, scale: 1.2 }) +
      put('leaf', 458, 704, { angle: -20, scale: 1.2 }) +
      put('leaf', 384, 682, { angle: 235 }) +
      put('leaf', 446, 678, { angle: -56 }) +
      rose(384, 684, 1.1, 0, pink) +
      rose(448, 682, 1.15, 40, red) +
      frog +
      rose(366, 708, 1.2, 80, red) +
      rose(464, 708, 1.1, -30, pink) +
      rose(394, 722, 1.3, 20, red) +
      rose(436, 724, 1.25, 150, red) +
      rose(415, 738, 1, 60, milk) +
      solid(
        'M374 732H456L446 784Q445 790 438 790H392Q385 790 384 784Z',
        url('gold'),
        -5,
        -2,
        '#8a3a1c',
        0.4
      ) +
      box(368, 726, 94, 11, 5.5, gold) +
      box(368, 726, 94, 5, 2.5, '#fff3cc', night ? 0.35 : 0.6) +
      line('M390 746L394 776', '#fff8e0', 5, 0.6, round);

    // She has sung in Africa every winter: the trunk remembers.
    const plume = (x, y, angle, color, shade) =>
      at(
        x,
        y,
        path(
          'M0 0C-14-12-22-34-13-52C-8-66 8-76 24-68C16-67 13-61 17-55C10-53 9-46 13-42C7-39 8-31 11-28C5-24 6-12 3 0Z',
          color
        ) +
          line(
            'M1 0Q-7-38 10-64M-4-18L-14-24M-5-32L-15-40M-2-46L-8-56M-3-20L6-26M-4-34L6-41',
            shade,
            2,
            0.6,
            round
          ),
        { angle }
      );
    const [leather, hide] = night ? ['#235a68', '#173f50'] : ['#3a919a', '#26707c'];
    const trunk =
      oval(758, 788, 112, 14, url('shade')) +
      solid(
        'M680 700L690 612Q691 602 702 602H814Q825 602 826 612L836 700Z',
        hide,
        -4,
        4,
        white,
        0.12
      ) +
      path('M690 700L699 620Q700 612 708 612H808Q816 612 817 620L826 700Z', url('plush')) +
      line(
        'M700 640L740 700M706 616L770 700M742 612L806 700M778 612L822 672M724 612L701 656M760 612L700 700M796 612L734 700M816 640L770 700',
        gold,
        1.6,
        0.45
      ) +
      plume(822, 706, 22, q('#f3c05a', warm), brown) +
      plume(800, 706, -4, q('#fff3e6', warm), q('#c98f8a', warm)) +
      at(
        752,
        684,
        path('M-28 16L-34-14L-17-1L0-22L17-1L34-14L28 16Z', url('gold')) +
          box(-28, 10, 56, 9, 4, gold) +
          oval(-34, -15, 4.5, 4.5, gold) +
          oval(0, -23, 5, 5, gold) +
          oval(34, -15, 4.5, 4.5, gold) +
          oval(0, 2, 5, 6, '#d8384a') +
          oval(-16, 5, 3.4, 3.4, '#6fbccd') +
          oval(16, 5, 3.4, 3.4, '#6fbccd'),
        { angle: -9 }
      ) +
      solid(
        'M664 706Q664 698 672 698H844Q852 698 852 706V776Q852 788 840 788H676Q664 788 664 776Z',
        url('leather'),
        -5,
        -3
      ) +
      box(662, 696, 192, 13, 6, hide) +
      box(662, 694, 192, 9, 4.5, leather) +
      box(700, 696, 15, 92, 2, q('#8a4a2a', warm)) +
      box(810, 696, 15, 92, 2, q('#8a4a2a', warm)) +
      box(807, 728, 21, 15, 4, gold) +
      box(813, 732, 9, 7, 1.5, brown) +
      path(
        'M664 772V776Q664 788 676 788H690Q688 772 664 768ZM852 768V776Q852 788 840 788H826Q828 772 852 768Z',
        gold
      ) +
      at(
        751,
        748,
        oval(0, 0, 21, 21, q('#ffe2a0', warm)) +
          oval(9, -8, 6, 6, q('#ee6a3f', warm)) +
          path('M-17 10L-4-9L9 10Z', q('#d6963a', warm)) +
          path('M-4-9L9 10H1Z', brown, 0.6) +
          path('M-20 9Q0 5 20 9Q12 21 0 21Q-13 21-20 9Z', q('#f3c05a', warm)),
        { angle: -8 }
      ) +
      at(
        786,
        749,
        box(-15, -18, 30, 36, 4, q('#fff3e2', warm)) +
          line('M0 12Q3 2-1-6', brown, 3.4, 1, round) +
          line(
            'M-1-6Q-10-10-11-2M-1-6Q9-12 11-3M-1-6Q-6-15-12-11M-1-6Q5-16 10-12',
            q('#3f8f62', warm),
            3.2,
            1,
            round
          ),
        { angle: 9 }
      ) +
      path(
        'M662 690C654 710 650 734 650 758q9 6 14-4q9 8 15-5q9 7 14-7q9 5 13-9q9 2 12-11C722 710 728 702 736 694Q722 678 698 681T662 690Z',
        q('#e98a9a', warm)
      ) +
      path(
        'M662 690C655 706 652 722 652 738q9 6 14-4q9 8 14-5q9 7 14-7q9 4 13-9q8 1 11-9C722 704 728 699 736 694Q722 678 698 681T662 690Z',
        q('#f9b4bb', warm)
      ) +
      path(
        'M662 690C657 700 655 710 655 718q8 6 13-3q9 7 14-5q8 6 13-6q9 3 13-8q8 1 10-7Q730 694 736 694Q722 678 698 681T662 690Z',
        q('#ffdcdc', warm)
      ) +
      line(
        'M672 692Q664 716 664 744M690 690Q680 712 679 740M708 689Q696 706 693 732',
        q('#d8566c', warm),
        2,
        0.35,
        round
      );

    const floor =
      box(0, 690, 900, 56, 0, q('#ffeedd', '#a86c80')) +
      box(0, 690, 900, 5, 0, gold, night ? 0.5 : 0.9) +
      box(0, 698, 900, 2, 0, shadow, 0.16) +
      box(0, 741, 900, 6, 0, shadow, 0.2) +
      box(0, 746, 900, 154, 0, url('floor')) +
      line(
        range(15)
          .map((i) => `M${i * 70 - 40} 747L${n(450 + (i * 70 - 490) * 1.6)} 900`)
          .join(''),
        q('#b97a58', '#8f6070'),
        2,
        0.35
      ) +
      oval(540, 802, 330, 44, night ? '#5a1830' : '#a9324a') +
      (night
        ? oval(520, 800, 380, 62, url('warm'), 0.6) + oval(850, 774, 120, 30, url('warm'), 0.75)
        : '') +
      `<ellipse cx="540" cy="801" rx="308" ry="36" fill="none" stroke="${gold}" stroke-width="4" opacity="${night ? 0.6 : 0.85}"/>`;
    const sun = night
      ? ''
      : `<g transform="matrix(1 0 .62 1 -254 0)">${box(94, 416, 140, 336, 0, url('ray'))}</g>` +
        path('M302 754H446L560 880H378Z', '#fff3c4', 0.42);

    const defs =
      // A breath of light on the upper left of a thing, a breath of shade on its lower right.
      `<linearGradient id="${scope}volume" x2=".45" y2="1">${stops([
        [0, white, night ? 0.16 : 0.32],
        [0.42, white, 0],
        [0.5, night ? '#2a0a2c' : '#5c1f50', 0],
        [1, night ? '#2a0a2c' : '#5c1f50', night ? 0.42 : 0.24],
      ])}</linearGradient>` +
      ball(
        'wall',
        night
          ? [
              [0, '#b04c5c'],
              [0.45, '#7a2c44'],
              [1, '#30102a'],
            ]
          : [
              [0, '#f4c3ba'],
              [0.45, '#dc9097'],
              [1, '#a04a60'],
            ],
        // On the wide stage the lightest place is far from her white head.
        wide ? ' cx=".64" cy=".5" r=".8"' : ' cx=".42" cy=".5" r=".74"'
      ) +
      fade(
        'sky',
        night
          ? ['#141f4d', '#3a3b7c', '#a35a80', '#f7a978']
          : ['#8fd3ec', '#c4ecee', '#fbf4dc', '#ffe3b4']
      ) +
      fade('gold', night ? ['#ffdf95', '#dc9640', '#9a5528'] : ['#ffeaae', '#f0b951', '#c98834']) +
      fade('swag', night ? ['#4a0f28', '#8f2438'] : ['#96283c', '#d2454f']) +
      fade(
        'glass',
        night ? ['#d48c7e', '#8f4a5c', '#5f2743'] : ['#fff6ee', '#f4d6d4', '#d9a7b2'],
        'x2=".6" y2="1"'
      ) +
      fade('floor', night ? ['#7a4438', '#3a1c2c'] : ['#f6d3ae', '#d49a76']) +
      (night
        ? ball('warm', [
            [0, '#ffd68a', 0.85],
            [0.4, '#f79a50', 0.36],
            [1, '#c2453a', 0],
          ]) +
          ball('pale', [
            [0, '#93a9ff', 0.62],
            [1, '#93a9ff', 0],
          ]) +
          ball('red', [
            [0, '#ff5a45', 0.9],
            [1, '#ff5a45', 0],
          ])
        : `<linearGradient id="${scope}ray">${stops([
            [0, '#fff6d8', 0],
            [0.15, '#fff6d8', 0.5],
            [0.85, '#fff6d8', 0.5],
            [1, '#fff6d8', 0],
          ])}</linearGradient>`) +
      ball(
        'halo',
        night
          ? [
              [0, '#fff3c4', 1],
              [0.3, '#ffcf74', 0.62],
              [0.62, '#ffa04c', 0.2],
              [1, '#ff8a40', 0],
            ]
          : [
              [0, '#fff6cc', 0.9],
              [0.5, '#ffe49a', 0.4],
              [1, '#ffe49a', 0],
            ]
      ) +
      fade('leather', night ? ['#2a6675', '#17394b'] : ['#3f9aa2', '#28727e']) +
      fade('plush', night ? ['#9c2c44', '#561430'] : ['#c93a50', '#8f2440']) +
      fade('stage', [night ? '#a5303a' : '#d2454f', '#ffb458', '#ffdf90', '#fff0b8']) +
      ball('shade', [
        [0, night ? '#14061a' : '#4a1230', 0.5],
        [0.6, night ? '#14061a' : '#4a1230', 0.32],
        [1, night ? '#14061a' : '#4a1230', 0],
      ]) +
      folded(
        'folds',
        688,
        26,
        night
          ? ['#5e1230', '#8f2238', '#b83246', '#8a2038']
          : ['#93253c', '#c23a4a', '#e2585c', '#bd3648']
      ) +
      `<linearGradient id="${scope}dim" x2="0" y2="1">${stops([
        [0, shadow, 0.3],
        [0.2, shadow, 0],
        [0.7, shadow, 0.08],
        [1, shadow, 0.45],
      ])}</linearGradient>` +
      folded('pleats', 332, 28, night ? ['#8a4258', '#b8646c'] : ['#cc7f8b', '#f0b6b5']) +
      `<g id="${scope}rose"><path d="M0-15C8-21 18-13 16-4C22 4 15 15 5 14C-1 21-13 18-14 9C-22 5-20-8-12-10C-10-19-4-20 0-15Z"/><path d="M-9-4C-6-12 6-12 8-3C9 5-4 8-6 1C-7-4 2-6 3-1M-13 5Q-6 13 4 10M13-4Q15 4 8 9" fill="none" stroke="#7a1230" stroke-width="2.4" stroke-linecap="round" opacity=".5"/><path d="M-12-4Q-9-11-2-12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity="${night ? 0.3 : 0.5}"/></g>` +
      `<g id="${scope}leaf">${path('M0 0C6-11 22-13 32-3C22 8 8 9 0 0Z', q('#4f9a6c', warm))}${line('M3 0Q16-4 28-3', q('#9ed0a4', warm), 2, 0.6)}</g>` +
      `<g id="${scope}socket">${oval(1, 2, 16, 16, brown, 0.55)}${oval(0, 0, 15, 15, night ? '#8a5334' : '#f7dca0')}${oval(0, 0, 12.5, 12.5, night ? '#c08f68' : '#f6e6c4')}${oval(-4, -4.5, 4, 3, white, 0.6)}</g>` +
      `<g id="${scope}bulb">${oval(0, 0, night ? 52 : 24, night ? 52 : 24, url('halo'))}${oval(0, 0, 12.5, 12.5, night ? '#fff9e4' : '#fffbea')}${oval(-4, -4.5, 4, 3, white)}</g>` +
      `<pattern id="${scope}paper" width="64" height="88" patternUnits="userSpaceOnUse">${path('M32 6C46 20 46 34 32 48C18 34 18 20 32 6ZM32 17C25 24 25 30 32 37C39 30 39 24 32 17ZM0 47C13 61 13 74 0 87C-13 74-13 61 0 47ZM64 47C77 61 77 74 64 87C51 74 51 61 64 47Z', night ? '#ffb09a' : '#fff4ea', 0.13)}</pattern>`;

    if (wide) {
      const swag =
        path('M-6-30V44Q112 148 231 44V-30Z', url('swag')) +
        line('M6 30Q112 112 219 30M16 14Q112 76 209 14', night ? '#3f0a22' : '#7a1c30', 5, 0.4) +
        line('M2 40Q112 130 223 40', night ? '#c9414f' : '#ec6f6f', 4, 0.5) +
        line('M-2 46Q112 148 227 46', gold, 13, 1, ' stroke-dasharray="4 1.4"') +
        line('M-2 39Q112 140 227 39', amber, 4) +
        path('M214 58Q225 48 236 58L239 104Q225 110 211 104Z', url('gold')) +
        oval(225, 48, 10, 10, gold) +
        box(214, 58, 22, 5, 2, brown, 0.6);
      const glassed = 'M276 500V420A56 56 0 0 1 388 420V500Z';
      const outer = 'M264 508V420A68 68 0 0 1 400 420V508Z';
      const wideCasement =
        at(6, 8, path(outer, shadow, 0.18)) +
        path(outer, q('#e8c49a', '#a87890')) +
        at(-2, -2, path(outer, cream)) +
        seen(
          glassed,
          box(270, 360, 124, 145, 0, url('sky')) +
            at(176, 119, at(night ? -15 : -40, night ? 43 : 36, sky) + river, { scale: 0.95 })
        ) +
        line('M276 452H388M332 452V500', cream, 5) +
        line(glassed, q('#e8c49a', '#86608c'), 3) +
        box(262, 516, 146, 14, 6, shadow, 0.18) +
        box(254, 500, 156, 19, 8, q('#e8c49a', '#a87890')) +
        box(254, 498, 156, 14, 7, cream);
      const wideCurtain =
        box(560, 440, 150, 320, 0, url('stage')) +
        drape(
          'M480 366H634C633 450 634 500 618 566C604 620 588 670 578 766Q568 774 558 766T520 766T480 766Z',
          3.2
        ) +
        drape(
          'M632 366H770V766Q756 774 744 766T706 766T688 766C678 670 662 620 648 566C632 500 633 450 632 366Z',
          3.2
        ) +
        oval(633, 640, 96, 160, url('halo'), night ? 0.62 : 0.5) +
        box(480, 366, 290, 16, 0, shadow, 0.35) +
        box(470, 354, 312, 11, 5.5, url('gold')) +
        range(12)
          .map((i) => box(490 + 24.4 * i, 350, 8, 22, 4, amber))
          .join('') +
        oval(470, 359, 11, 11, gold) +
        oval(782, 359, 11, 11, gold) +
        oval(467, 356, 4, 4, '#fff3cc', 0.8);
      const wideFloor =
        box(-230, 690, 1360, 56, 0, q('#ffeedd', '#a86c80')) +
        box(-230, 690, 1360, 5, 0, gold, night ? 0.5 : 0.9) +
        box(-230, 698, 1360, 2, 0, shadow, 0.16) +
        box(-230, 741, 1360, 6, 0, shadow, 0.2) +
        box(-230, 746, 1360, 134, 0, url('floor')) +
        line(
          range(19)
            .map((i) => `M${i * 70 - 180} 747L${n(450 + (i * 70 - 630) * 1.5)} 880`)
            .join(''),
          q('#b97a58', '#8f6070'),
          2,
          0.35
        ) +
        oval(650, 806, 430, 44, night ? '#5a1830' : '#a9324a') +
        (night
          ? oval(650, 800, 380, 62, url('warm'), 0.6) + oval(633, 770, 120, 30, url('warm'), 0.75)
          : '') +
        `<ellipse cx="650" cy="805" rx="404" ry="36" fill="none" stroke="${gold}" stroke-width="4" opacity="${night ? 0.6 : 0.85}"/>`;
      const wideSun = night
        ? ''
        : `<g transform="matrix(1 0 .62 1 -310 0)">${box(272, 514, 120, 240, 0, url('ray'))}</g>` +
          path('M430 754H550L618 864H498Z', '#fff3c4', 0.42);
      // Somebody in the stalls has clapped until the flowers flew.
      const thrown =
        path('M582 764H684L742 864H546Z', '#ffd98a', night ? 0.2 : 0.3) +
        line('M666 826Q700 822 738 802M752 834Q716 842 684 836', shadow, 6, 0.3, round) +
        line(
          'M664 822Q700 816 736 798M754 830Q716 838 684 832',
          q('#4f9a6c', warm),
          4.5,
          1,
          round
        ) +
        put('leaf', 704, 813, { angle: -62, scale: 0.8 }) +
        put('leaf', 722, 835, { angle: 20, scale: 0.8 }) +
        rose(742, 795, 0.95, 40, red) +
        rose(676, 832, 0.95, 160, pink) +
        path('M640 806q9-7 14 1q-7 7-14-1ZM774 816q6-8 13-2q-4 9-13 2Z', milk);
      return (
        `<defs>${defs}<g id="${scope}swag2">${swag}</g></defs>` +
        box(-230, 250, 1360, 630, 0, url('wall')) +
        box(-230, 250, 1360, 450, 0, url('paper')) +
        [-225, 0, 225, 450, 675, 900].map((x) => put('swag2', x, 222)).join('') +
        wideCasement +
        at(-614, 253, posters, { scale: 0.64 }) +
        wideFloor +
        wideCurtain +
        at(-232, 10, screen + cloak) +
        at(229.5, 146, bundle, { scale: 0.72 }) +
        (night ? oval(935, 500, 420, 340, url('warm'), 0.6) : '') +
        at(535, 178.4, mirror + table + bottles + vase + helmet, { scale: 0.8 }) +
        wideSun +
        thrown +
        at(422, 136, pouf, { scale: 0.85 }) +
        at(-144, 134, trunk, { scale: 0.85 }) +
        at(-50, 92, roses, { scale: 0.9 })
      );
    }

    return (
      `<defs>${defs}</defs>` +
      box(0, 0, 900, 900, 0, url('wall')) +
      box(0, 0, 900, 700, 0, url('paper')) +
      swags +
      tassels +
      casement +
      posters +
      curtain +
      floor +
      screen +
      cloak +
      bundle +
      (night ? oval(500, 420, 420, 360, url('warm'), 0.6) : '') +
      mirror +
      table +
      bottles +
      vase +
      sun +
      helmet +
      pouf +
      trunk +
      roses
    );
  },
};
