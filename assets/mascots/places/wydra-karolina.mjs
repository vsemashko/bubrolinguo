/**
 * Karolina's radio studio in the wheelhouse of a boat. By day the sun comes in from the river, in
 * the evening the ship's lantern, the red light and the lamp on the mixing desk are on.
 *
 * On the wide stage of a laptop the window is long and goes up beyond the edge, and the furniture
 * stands low: a sentence covers the water, but not the town, the microphone or the desk.
 */
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const swing = (t, turns = 1, shift = 0) => Math.sin(2 * Math.PI * (turns * t + shift));

const channels = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
const hex = (values) =>
  '#' + values.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
/** Mixes two colours written as #rrggbb. */
const blend = (a, b, u) => {
  const to = channels(b);
  return hex(channels(a).map((v, i) => v * (1 - u) + to[i] * u));
};
/** A colour as it looks in coloured light. Two colours together turn grey, so it keeps its own. */
const under = (color, light) => {
  const by = channels(light);
  const lit = channels(color).map((v, i) => (v * by[i]) / 255);
  const grey = 0.3 * lit[0] + 0.59 * lit[1] + 0.11 * lit[2];
  return hex(lit.map((v) => Math.max(0, Math.min(255, grey + 1.18 * (v - grey)))));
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

/** The same thing in another place: what was at `from` comes to `to`. */
const put = (art, [x, y], [toX, toY], scale) =>
  at(toX - scale * x, toY - scale * y, art, { scale });

const glass =
  'M454 167.5Q559 167.5 664 185Q690 190 690 216V372Q690 398 664 398H244Q218 398 218 372V216Q218 190 244 185Q349 167.5 454 167.5Z';
/** The same between the edges of the frame, and everything around it. */
const around =
  'M0 0H900V900H0ZM454 178.5Q559 178.5 662 196Q679 200 679 216V372Q679 387 664 387H244Q229 387 229 372V216Q229 200 246 196Q349 178.5 454 178.5Z';
/** Both for the wide stage. */
const wideGlass =
  'M625 302Q780 302 934 316Q960 320 960 346V522Q960 548 934 548H316Q290 548 290 522V346Q290 320 316 316Q470 302 625 302Z';
const wideAround =
  'M-230 240H1130V880H-230ZM625 313Q780 313 932 327Q949 330 949 346V522Q949 537 934 537H316Q301 537 301 522V346Q301 330 318 327Q470 313 625 313Z';
const cloud = 'M8 0C-6 0-4-16 10-15C12-30 34-32 40-20C48-34 72-28 70-14C84-18 92 0 78 0Z';
// Shade is never black or grey.
const shadow = '#0b3a48';
// The light of the evening on things in the room, near a lamp and outside.
const [room, lamp, dusk] = ['#6796a0', '#cfa283', '#4d4a86'];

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
    /** A colour of the day, in the evening in the given light. */
    const q = (color, light = room) => (night ? under(color, light) : color);
    /** A chubby thing: a crescent of shade along the edge that looks away from the light. */
    const solid = (d, fill, dx = -5, dy = -6, shade = shadow, strength = 0.24) => {
      const id = scope + 'o' + named++;
      return (
        `<clipPath id="${id}"><path id="${id}p" d="${d}"/></clipPath><g clip-path="url(#${id})">` +
        `<use href="#${id}p" fill="${fill}"/><use href="#${id}p" fill="${shade}" opacity="${strength}"/>` +
        `<use href="#${id}p" x="${dx}" y="${dy}" fill="${fill}"/><use href="#${id}p" fill="${url('volume')}"/></g>`
      );
    };

    /** The same art once more, `moves` to the right and down. */
    const again = (name, art, moves) =>
      `<g id="${scope}${name}">${art}</g>` +
      moves.map(([x, y]) => `<use href="#${scope}${name}" x="${x}" y="${y}"/>`).join('');
    /** Many small rectangles: one path for each colour. */
    const tiles = (list) =>
      [...new Set(list.map(([color]) => color))]
        .map((color) =>
          path(
            list
              .filter(([own]) => own === color)
              .map(([, x, y, w, h]) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`)
              .join(''),
            color
          )
        )
        .join('');

    const rock = swing(t, 2);
    const ink = night ? '#0f2c3a' : '#24505a';
    const white = '#ffffff';
    const cream = night ? '#7eb0a5' : '#fff3dc';
    const edge = night ? '#4f7f80' : '#e2c193';
    const [gold, coral, straw] = ['#f8c54c', '#f0694b', '#fff3dc'].map((color) => q(color, lamp));
    const [wood, bark, oak] = [
      q('#d08a4e', lamp),
      q('#9a5c33', '#8f8390'),
      q('#d08a4e', '#94848c'),
    ];

    // ------------------------------------------------------------- the river
    const house = (x, w, top, wall, roof, kind) => {
      const lit = q(wall, dusk);
      const roofs = {
        gable: `M${x - 3} ${top}L${x + w / 2} ${top - 21}L${x + w + 3} ${top}Z`,
        steps: `M${x} ${top + 1}V${top - 6}h6v-7h6v-7h${w - 24}v7h6v7h6V${top + 1}Z`,
        hood: `M${x - 2} ${top}q4-17 12-18h${w - 20}q8 1 12 18z`,
      };
      const rows = top < 306 ? [9, 23] : [11];
      const panes = rows.flatMap((y, row) =>
        [0.2, 0.55].map((side, col) => {
          const on = night && (x + row + col) % 3;
          return [on ? '#ffd277' : q('#5d93a6', dusk), x + w * side, top + y, w * 0.22, 10];
        })
      );
      return (
        box(x, top, w, 346 - top, 0, lit) +
        path(roofs[kind], kind === 'steps' ? lit : q(roof, dusk)) +
        box(x + w * 0.76, top, w * 0.24, 346 - top, 0, shadow, 0.14) +
        (wide ? tiles(panes) : panes.map(([color, ...size]) => box(...size, 2, color)).join(''))
      );
    };
    // The opera with a stork's nest on its chimney: Bociana lives across the river.
    const opera =
      box(355, 306, 74, 40, 0, q('#fbe6c4', dusk)) +
      path('M351 308L392 288L433 308Z', q('#f3c9a0', dusk)) +
      path('M371 292C371 268 381 262 392 260C403 262 413 268 413 292Z', q('#6fbca4', dusk)) +
      line('M392 261V250', q('#d99a3c', dusk), 3) +
      box(418, 274, 9, 30, 1, q('#c9694f', dusk)) +
      path('M409 275Q422 282 436 275L431 267H414Z', q('#9a6a44', dusk)) +
      line('M423 268V259', q('#e2553a', '#8a5a80'), 1.8) +
      path(
        'M414 259Q417 249 425 251Q426 241 431 242Q434 244 432 248Q432 261 423 262Z',
        q(white, '#a5a0d0')
      ) +
      line('M433 244L441 247', q('#e2553a', '#a8648a'), 2.2) +
      line('M365 318V340M379 318V340M405 318V340M419 318V340', q('#e0b68a', dusk), 5) +
      box(386, 320, 12, 26, 5, night ? '#ffd277' : '#a8604a');
    const town =
      house(212, 42, 311, '#ffe0ac', '#d9694c', 'steps') +
      house(296, 42, 302, '#f8cb70', '#c9563f', 'gable') +
      house(254, 43, 306, '#f5a68c', '#b5503f', 'hood') +
      house(430, 38, 308, '#a6d5ba', '#d9694c', 'gable') +
      opera;
    // Light on the water: bars across a line, which wander down slowly.
    const shimmer = (d, color, width, opacity, dash) =>
      line(
        d,
        color,
        width,
        opacity,
        ` stroke-dasharray="${dash}" stroke-dashoffset="${n(-((40 * t) % 8))}"`
      );
    const mirrored = night
      ? shimmer('M224 348V372M306 348V384M392 348V390M454 348V376', '#ffcf7a', 9, 0.8, '2.2 5.8') +
        shimmer(
          'M266 348V378M322 348V374M438 348V384M306 348V372M392 348V376',
          '#ffcf7a',
          15,
          0.5,
          '1.6 6.4'
        ) +
        shimmer('M404 350V398', '#ffe9c0', 26, 0.45, '1.8 6.2')
      : path(
          'M212 346H254V362H212ZM254 346H297V368H254ZM355 346H429V360H355ZM430 346H468V366H430Z',
          '#fff3d2',
          0.28
        ) +
        shimmer('M640 346V398', '#fbfff2', 34, 0.5, '2 6') +
        shimmer('M640 346V372', '#fbfff2', 56, 0.5, '1.6 6.4') +
        line('M232 384h26M300 360h18M392 386h34M480 362h26M500 384h30', '#f2fff5', 3, 0.7);

    const smoke = range(3).map((i) => {
      const u = (6 * t + i / 3) % 1;
      return oval(
        -46 - 34 * u,
        -44 - 22 * u,
        4 + 7 * u,
        3.6 + 6 * u,
        q(white, '#8a83b8'),
        0.85 * (1 - u)
      );
    });
    const [hull, trim] = [q('#ee6547', '#a5789a'), q('#275c69', dusk)];
    const lit = night ? '#ffdd8c' : '#6fb6cc';
    const tug =
      smoke.join('') +
      line('M-58-10Q-88 6-120-2', q('#a9784c', dusk), 1.8) +
      at(
        -138,
        0,
        path('M-24-5H24L13 10H-13ZM0-26L14-5H-14Z', q('#fffdf4', '#b9a8c4')) +
          path('M0-5H24L13 10H0ZM0-26L14-5H0Z', q('#c9dde6', '#9c92c0')),
        { angle: 4 * swing(t, 5) }
      ) +
      line('M-56-12V-36', q('#fff3dc', dusk), 2) +
      path('M-56-36H-74V-30H-56Z', q(white, '#a39cc8')) +
      path('M-56-30H-74V-24H-56Z', q('#e2453a', '#9a86b0')) +
      path('M-58-15Q-60 4-47 13H46Q60 4 71-21Q56-12 40-12H-50Q-55-12-58-15Z', hull) +
      path('M-55 3Q-52 13-45 13H46Q55 9 61 2Z', trim) +
      line('M-55-12H42Q56-13 69-20', q('#fff0d2', '#a59ac0'), 4) +
      box(-51, -40, 14, 28, 3, q('#f8c54c', '#a08aa8')) +
      box(-53, -42, 18, 8, 3, trim) +
      path('M-30-14V-36Q-30-42-24-42H15Q21-42 23-36L27-14Z', q('#fff3dc', '#a59ac0')) +
      box(-36, -47, 66, 8, 4, q('#2f9296', '#7f8fc4')) +
      [-23, -6].map((x) => box(x, -34, 12, 13, 3, lit)).join('') +
      box(11, -34, 9, 13, 3, lit);

    const moon =
      oval(404, 214, 46, 46, url('pale')) +
      path('M409 199A15 15 0 1 0 418 220A12 12 0 0 1 409 199Z', '#fff0c4');
    const sky = night
      ? moon +
        line(
          'M236 214h.1M322 196h.1M372 186h.1M368 240h.1M470 178h.1M548 192h.1M600 206h.1M660 214h.1M640 240h.1M520 222h.1',
          '#fff3d6',
          2.6,
          0.85,
          round
        ) +
        path(
          'M200 262C240 252 290 252 330 258C380 248 440 254 480 262C420 270 280 272 200 262Z',
          '#e9877f',
          0.55
        ) +
        path('M500 246C550 238 620 238 700 246V252C630 258 560 256 500 246Z', '#c56a86', 0.5)
      : at(262, 246, path(cloud, white, 0.85)) +
        at(486, 236, path(cloud, white, 0.9), { scale: 1.5 }) +
        at(612, 210, path(cloud, white, 0.6), { scale: 0.8 });
    const wideView = () => {
      // The water line of the town comes to 440: its roofs stand above a long sentence.
      const bank = (art) => put(art, [212, 346], [517, 440], 0.86);
      return (
        `<g clip-path="${url('glass')}">` +
        box(285, 296, 690, 160, 0, url('sky')) +
        (night
          ? line('M330 372h.1M548 340h.1M640 346h.1M890 340h.1', '#fff3d6', 2.8, 0.85, round) +
            path('M285 404Q400 386 480 400Q580 384 680 404Q480 420 285 404Z', '#e9877f', 0.55) +
            path('M650 388Q800 372 975 388V396Q800 408 650 388Z', '#c56a86', 0.5) +
            at(420, 154, moon)
          : at(306, 392, path(cloud, white, 0.85), { scale: 1.2 }) +
            at(742, 396, path(cloud, white, 0.9), { scale: 1.6 }) +
            at(520, 366, path(cloud, white, 0.6))) +
        at(
          0,
          1.6 * rock,
          bank(
            path(
              'M-50 336Q60 286 180 318Q300 300 400 322Q480 286 560 306Q660 280 750 312V350H-50Z',
              q('#b4dfcd', '#5a4f8c')
            ) +
              house(588, 44, 305, '#f5a68c', '#b5503f', 'gable') +
              town +
              path(
                'M-40 346V330C-20 314 0 320 6 332C24 316 48 320 54 334C70 324 88 328 92 346ZM464 346C462 330 480 322 488 326C494 312 514 312 518 324C530 314 546 322 546 332C560 322 578 326 580 336L584 346ZM636 346C640 324 664 326 672 334C684 326 696 328 704 334L750 330V346Z',
                q('#6fb49c', '#444880')
              )
          ) +
            box(285, 437, 690, 116, 0, url('water')) +
            bank(mirrored) +
            at(210 + 920 * ((t + 0.2) % 1), 508 + 1.2 * swing(t, 5), tug)
        ) +
        line(wideGlass, shadow, 18, 0.2, ' transform="translate(4 7)"') +
        '</g>'
      );
    };
    const squareView = () =>
      `<g clip-path="${url('glass')}">` +
      box(210, 150, 490, 200, 0, url('sky')) +
      sky +
      // The boat rocks a little, so the far bank goes up and down.
      at(
        0,
        1.6 * rock,
        path(
          'M210 334Q300 300 400 322Q480 286 560 306Q640 290 700 312V350H210Z',
          q('#b4dfcd', '#5a4f8c')
        ) +
          town +
          path(
            'M464 346C462 330 480 322 488 326C494 312 514 312 518 324C530 314 546 322 546 332C560 322 578 326 580 336C596 324 614 328 620 336C640 322 664 326 672 334C684 326 696 328 704 334V346Z',
            q('#6fb49c', '#444880')
          ) +
          box(204, 342, 500, 70, 0, url('water')) +
          mirrored +
          at(110 + 740 * ((t + 0.151) % 1), 365 + 1.2 * swing(t, 5), tug)
      ) +
      line(glass, shadow, 18, 0.2, ' transform="translate(4 7)"') +
      '</g>';

    // -------------------------------------------------------------- the wall
    const [dark, dim] = [night ? '#04222e' : '#2f8f8c', 0.07];
    const wall = wide
      ? box(-230, 240, 1360, 640, 0, url('wall')) +
        path('M-45 240H10V730H-45ZM175 240H230V730H175ZM1000 240H1055V730H1000Z', dark, dim) +
        box(-230, 240, 1360, 500, 0, url('boards'))
      : box(0, 0, 900, 900, 0, url('wall')) +
        path(
          'M65 90H120V730H65ZM340 90H395V730H340ZM505 90H560V730H505ZM780 90H835V730H780Z',
          dark,
          dim
        ) +
        box(0, 80, 900, 660, 0, url('boards'));
    // The sun goes through the three panes, the moon only through the middle one.
    const pane = (x, w, more = 1) =>
      wide ? box(x, 570, w, 180, 0, url('ray'), more) : box(x, 420, w, 330, 0, url('ray'), more);
    const rays = wide
      ? `<g id="${scope}rays" transform="matrix(1 0 .5 1 -285 0)">${night ? pane(504, 260) : pane(294, 212, 0.7) + pane(506, 248) + pane(754, 206, 0.8)}</g>`
      : `<g transform="matrix(1 0 .5 1 -210 0)">${night ? pane(330, 250) : pane(222, 118, 0.7) + pane(338, 236) + pane(568, 124, 0.8)}</g>`;
    const framed = (outline, posts, rivets, [x, y, w]) =>
      line(outline, shadow, 22, 0.16, ' transform="translate(4 8)"') +
      line(outline, edge, 22) +
      line(outline, cream, 17, 1, ' transform="translate(-1 -2)"') +
      path(posts(0), cream) +
      path(posts(9), edge) +
      line(outline, night ? '#3b6668' : '#c79f69', 6, 1, round + rivets) +
      box(x + 6, y + 18, w - 10, 20, 8, shadow, 0.16) +
      box(x, y, w, 26, 9, edge) +
      box(x, y - 1, w, 20, 8, cream);
    const frame = wide
      ? framed(
          wideGlass,
          (dx) => `M${500 + dx} 306H512V548H${500 + dx}ZM${748 + dx} 306H760V548H${748 + dx}Z`,
          ' stroke-dasharray="0 51.81" stroke-dashoffset="25.9"',
          [268, 543, 714]
        )
      : framed(
          glass,
          (dx) =>
            dx
              ? 'M343 174H346V398H343ZM573 174H576V398H573Z'
              : 'M334 172H346V398H334ZM564 172H576V398H564Z',
          ' stroke-dasharray="0 51.07" stroke-dashoffset="25.5"',
          [196, 398, 518]
        );
    const beam = wide
      ? path('M-230 230H1130V300Q450 262 -230 300Z', shadow, 0.16) +
        path('M-230 230H1130V290Q450 252 -230 290Z', url('beam')) +
        line('M-230 287Q450 249 1130 287', q('#ffdca6', '#a8785c'), 4, 0.7)
      : path('M0 0H900V128Q450 88 0 128Z', shadow, 0.16) +
        path('M0 0H900V118Q450 78 0 118Z', url('beam')) +
        line(
          'M0 78Q200 52 420 58M480 60Q700 62 900 82M120 92Q300 72 520 74',
          q('#a96c3a', lamp),
          3,
          0.35,
          round
        ) +
        line('M0 114Q450 74 900 114', q('#ffdca6', '#a8785c'), 4, 0.7);

    // ------------------------------------------------- what makes the sound
    const capsule =
      'M-40-20C-40-44-26-56 0-56C26-56 40-44 40-20V20C40 44 26 56 0 56C-26 56-40 44-40 20Z';
    const gleam = q('#8fc3c6', lamp);
    const mic =
      line('M551 103L450 208M544 110L443 214M450 208L516 268M443 214L508 275', ink, 5) +
      line('M551 102L450 207M450 207L516 267', gleam, 1.6, 0.9) +
      line('M532 126L478 181', gold, 11, 1, ' stroke-dasharray="2.6 3.4"') +
      box(530, 84, 36, 30, 8, ink) +
      oval(548, 99, 7, 7, coral) +
      oval(446, 211, 12, 12, ink) +
      oval(446, 211, 5.5, 5.5, gold) +
      at(
        528,
        336,
        line('M-49 4V-32Q-49-69 0-69Q49-69 49-32V4', ink, 7) +
          line('M-51 0V-32Q-50-66-6-70', gleam, 2, 0.9) +
          solid(capsule, url('steel'), -5, -5) +
          `<clipPath id="${scope}grille"><path d="M-32-19C-32-38-20-48 0-48C20-48 32-38 32-19V19C32 38 20 48 0 48C-20 48-32 38-32 19Z"/></clipPath><g clip-path="${url('grille')}">` +
          box(-40, -56, 80, 112, 0, ink) +
          line('M-24-50V50M-12-50V50M0-50V50M12-50V50M24-50V50', url('steel'), 6.5) +
          line(
            'M-26-50V50M-14-50V50M-2-50V50M10-50V50M22-50V50',
            night ? '#ffe2b0' : white,
            1.6,
            0.8
          ) +
          '</g>' +
          box(-43, -10, 86, 20, 7, q('#dc982c', lamp)) +
          box(-43, -11, 86, 16, 7, gold) +
          line('M-34-7H-8', '#fff6dc', 3, night ? 0.6 : 0.85, round) +
          oval(-49, 4, 8, 8, coral) +
          oval(49, 4, 8, 8, coral) +
          line('M-30-26Q-26-44-8-49', white, 5, night ? 0.45 : 0.9, round),
        { angle: -14 }
      );

    // Today's guest has a microphone and headphones, but says nothing.
    const lips = 1.6 + 1.6 * Math.max(0, swing(t, 6));
    const fin = q('#d9552b', '#e9b090');
    const fish =
      path('M12 0L25-12Q22 0 25 12ZM-4-12Q4-20 11-12Q6-9-4-12Z', fin) +
      solid(
        'M-18 1C-15-13 6-15 15-2C8 13-13 14-18 1Z',
        q('#fb8a3c', '#f2c2a0'),
        -2,
        -3,
        '#a8321c'
      ) +
      path('M0 3Q8 2 10 8Q3 10 0 3Z', fin) +
      oval(-8, -3, 4.8, 5.2, white) +
      oval(-9.4, -4, 2.6, 3, '#2b2230') +
      oval(-17.4, 3, lips, lips * 1.2, '#7c2a1c');
    const bubbles = range(2).map((i) => {
      const u = (3 * t + i / 2) % 1;
      const r = 1.6 + 1.4 * u;
      return oval(-23 + 3 * swing(u, 1.5), 2 - 18 * u, r, r, white, 0.8 * (1 - u ** 4));
    });
    const cup = (side) =>
      box(side * 43 - 4, -12, 8, 34, 4, ink) +
      solid(
        `M${side * 46 - 1}-16h2q11 0 11 11v20q0 11-11 11h-2q-11 0-11-11v-20q0-11 11-11z`,
        coral,
        -3,
        -4
      );
    const bowl = at(
      632,
      357,
      (night ? oval(0, 4, 84, 70, url('water-glow')) : '') +
        oval(0, 0, 42, 42, night ? '#9fd6d8' : white, night ? 0.16 : 0.34) +
        path('M-39-15A42 42 0 1 0 39-15Z', url('pool'), 0.86) +
        line('M22 36Q14 22 23 10T20-8M28 32Q36 20 28 8', q('#3f9a77', '#8fb7a6'), 4, 1, round) +
        oval(-15, 33, 8, 5, q('#f7b08c', lamp)) +
        oval(-3, 37, 8, 5, straw) +
        oval(10, 36, 8, 5, coral) +
        bubbles.join('') +
        at(-2 + 3 * swing(t, 2), 10 + 2 * swing(t, 3, 0.2), fish) +
        oval(0, -15, 39, 6, night ? '#a9dcdc' : '#dcf7f3', 0.75) +
        line('M-33-6A34 34 0 0 1-15-31', white, 5, night ? 0.5 : 0.95, round) +
        line('M34 8A35 35 0 0 1 24 26', white, 3, night ? 0.3 : 0.6, round) +
        line('M-20-38Q0-32 20-38', white, 3, night ? 0.4 : 0.8) +
        line('M-46 0C-52-64 52-64 46 0', ink, 8) +
        line('M-22-47Q0-54 22-47', coral, 11, 1, round) +
        cup(-1) +
        cup(1) +
        line('M-52-6V8', '#ffd0b8', 3, night ? 0.5 : 0.9, round)
    );

    // The red light: somebody is speaking. The paper plane came at a bad moment.
    const air =
      box(98, 324, 100, 58, 14, shadow, 0.24) +
      solid(
        'M104 318H180Q192 318 192 330V360Q192 372 180 372H104Q92 372 92 360V330Q92 318 104 318Z',
        q('#2c6470', '#8fa8b4'),
        -3,
        -4
      ) +
      box(101, 327, 82, 36, 9, url('live')) +
      line('M106 334Q107 331 112 331H134', white, 3, 0.55, round) +
      oval(142, 345, 5.5, 5.5, '#fff6e4') +
      line(
        'M130 337q-6 8 0 16M154 337q6 8 0 16M120 332q-10 13 0 26M164 332q10 13 0 26',
        '#fff6e4',
        4,
        1,
        round
      );
    const plane = at(
      104,
      304,
      path('M0 0L58-26L46-3Z', q('#f4faff', '#b89aa0')) +
        path('M0 0L46-3L41 13Z', q('#7fb2de', '#a07f94')) +
        path('M0 0L46-3L64 6Z', q('#c5e0f5', '#c9949a')),
      { angle: 4 }
    );
    // Pyramids of foam: all their upper sides are one path, all their left sides another…
    const sides = [
      'h39l-19.5 19.5z',
      'v39l19.5-19.5z',
      'm39 0v39l-19.5-19.5z',
      'm0 39h39l-19.5-19.5z',
    ];
    // On the wide stage the foam hangs from the beam.
    const [columns, rows, left, top] = wide ? [3, 7, -215, 274] : [4, 6, 34, 182];
    const live = wide ? [-156, 470] : [142, 345];
    const foam =
      box(left + 4, top + 10, 39 * columns + 2, 39 * rows, 8, shadow, 0.18) +
      sides
        .map((side, i) =>
          path(
            range(columns * rows)
              .map((k) =>
                wide && k % columns
                  ? `m39 0${side.replace(/^m[ \d]+/, '')}`
                  : `M${left + 39 * (k % columns)} ${top + 39 * Math.floor(k / columns)}${side}`
              )
              .join(''),
            url('foam' + i)
          )
        )
        .join('');

    const buoy = at(
      760,
      352,
      oval(5, 8, 48, 48, shadow, 0.2) +
        oval(0, 0, 25, 25, night ? '#175860' : '#7cc6bc') +
        `<g fill="none"><circle r="36" stroke="${q('#c94434', lamp)}" stroke-width="24"/>` +
        `<circle cx="-1.5" cy="-2" r="36" stroke="${coral}" stroke-width="20"/>` +
        `<circle cx="-.7" cy="-1" r="36" stroke="${straw}" stroke-width="22" stroke-dasharray="20 36.55" stroke-dashoffset="10"/>` +
        `<path d="M-30-30A43 43 0 0 1-6-43" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${night ? 0.3 : 0.7}"/></g>` +
        line(
          'M-44-17Q-60-60 0-50Q60-60 44-17M-44 17Q-54 52 0 49Q54 52 44 17',
          q('#e9c78f', lamp),
          4
        ) +
        oval(0, -51, 5, 5, ink),
      { angle: 8 }
    );

    const brass = night ? '#e0a857' : '#e2a945';
    const lantern =
      line('M0 0V60', q('#c99a62', lamp), 3.5) +
      line('M-9 70A9 9 0 1 1 9 70', brass, 4) +
      path('M-22 88Q-19 71 0 69Q19 71 22 88Z', brass) +
      box(-17, 90, 34, 40, 8, night ? '#fff2c6' : '#fff7dd', night ? 1 : 0.82) +
      oval(0, 111, 7, 11, night ? white : '#ffe9a8') +
      line('M-15 92V128M0 92V128M15 92V128M-17 109H17', q('#b67f2c', lamp), 2.6) +
      box(-26, 85, 52, 8, 4, q('#c98f35', lamp)) +
      box(-22, 127, 44, 10, 5, brass) +
      line('M-13 81Q-10 75-3 74', '#fff6dc', 3, 0.8, round);
    const swinging = { angle: 2.2 * rock };

    // --------------------------------------------------------- the furniture
    // Records at the back: calm colours, because she stands in front of them.
    const quiet = '#8f93a6';
    const spines = [
      [60, 13, 92, '#dfe6cf'],
      [74, 10, 86, '#eab79c'],
      [85, 15, 94, '#f4ead0'],
      [101, 9, 89, '#5aa9a6'],
      [111, 14, 93, '#ecd6a2'],
      [126, 10, 85, '#b9dcc9'],
      [137, 13, 91, '#eab79c'],
    ];
    const sleeves = spines.map(
      ([x, w, h, color]) =>
        box(x, 740 - h, w, h, 2, q(color, quiet)) +
        (wide ? '' : box(x, 740 - h, 3, h, 1, white, 0.25))
    );
    const gleams = wide
      ? path(spines.map(([x, , h]) => `M${x} 740v${-h}h3v${h}z`).join(''), white, 0.25)
      : '';
    const [hole, felt] = night ? ['#0f3d49', '#1b5a63'] : ['#439698', '#64b3ad'];
    const cabinet =
      oval(170, 768, 176, 17, url('shade')) +
      path('M62 742H78L74 768H64ZM262 742H278L276 768H266Z', bark) +
      solid('M44 632H296V740Q296 752 284 752H56Q44 752 44 740Z', url('mint'), -6, -4) +
      box(56, 644, 104, 98, 6, hole) +
      sleeves.join('') +
      gleams +
      at(151, 740, box(0, -88, 9, 88, 2, q('#f4ead0', quiet)), { angle: -7 }) +
      box(56, 644, 104, 12, 6, shadow, 0.25) +
      box(172, 644, 112, 98, 6, felt) +
      oval(228, 701, 36, 36, hole) +
      oval(227, 699, 30, 30, night ? '#1f666d' : '#74c0b8') +
      oval(228, 701, 12, 12, hole) +
      oval(226, 698, 8, 8, night ? '#2c7a7e' : '#9adacf') +
      oval(228, 656, 8, 8, hole) +
      box(44, 636, 252, 9, 0, shadow, 0.16) +
      path(
        'M56 614H284Q290 614 294 618L304 631H36L46 618Q50 614 56 614Z',
        night ? '#6fa39d' : '#fff8e6'
      ) +
      box(36, 627, 268, 13, 6, night ? '#4a7d7f' : '#ecd0a4') +
      at(
        254,
        617,
        path('M2 0H50L58-62L8-68Z', shadow, 0.16) +
          path('M-4 0L46 2L50-62L0-66Z', q('#f7b36a', '#b09a94')) +
          path('M-1-44Q12-54 24-44T49-44L46 2L-4 0Z', q('#2f8a92', quiet)) +
          path('M-2-24Q12-34 23-24T48-24L46 2L-4 0Z', q('#53b3b0', quiet)) +
          oval(26, -50, 8, 8, q('#fff0cf', '#a89a94')),
        { angle: 4 }
      ) +
      box(62, 618, 172, 8, 4, shadow, 0.22) +
      path(
        'M78 592H214Q218 592 220 595L228 607H64L72 595Q74 592 78 592Z',
        q('#eab479', '#a8949a')
      ) +
      box(64, 604, 164, 17, 5, oak) +
      oval(141, 599, 58, 11, shadow, 0.5) +
      oval(140, 594, 57, 10.5, night ? '#0a2230' : '#1b3d47') +
      oval(140, 594, 38, 6.8, night ? '#143646' : '#2d5661') +
      oval(140, 594, 36, 6.3, night ? '#0a2230' : '#1b3d47') +
      oval(140, 593.6, 17, 3.4, coral) +
      path(
        'M140 594L87 590.4Q96 586 108 585ZM140 594L193 597.6Q184 602 172 603Z',
        white,
        night ? 0.16 : 0.3
      ) +
      line('M212 600V588L180 592', q('#fff3dc', '#b5a0a0'), 3.4, 1, round);

    // The mixing desk is moored like a boat. On the wide stage it has more channels.
    const count = wide ? 11 : 8;
    const more = 37 * (count - 8);
    const near = range(count).map((i) =>
      blend('#ffdcb2', '#94858c', Math.min(1, Math.abs(i - count + 4.8) / 5))
    );
    const slot = (i, y) =>
      666 + more / 2 + (i * 37 - 18.5 * (count - 1)) * (0.94 + (y - 630) / 760);
    const caps = [
      '#f0694b',
      '#fff3dc',
      '#f8c54c',
      '#fff3dc',
      '#8fd8c8',
      '#fff3dc',
      '#f8c54c',
      '#f0694b',
      '#fff3dc',
      '#8fd8c8',
      '#f8c54c',
    ];
    // What is alike in all of them is one stroke.
    const levels = [0.62, 0.35, 0.2, 0.42, 0.7, 0.52, 0.3, 0.12, 0.4, 0.66, 0.5].slice(0, count);
    const spots = levels.map((level, i) => {
      const y = 660 + 30 * level;
      return [slot(i, y), y];
    });
    const slots = range(count).map((i) => `M${n(slot(i, 657))} 657L${n(slot(i, 695))} 695`);
    const faders =
      line(slots.join(''), night ? '#0a2835' : '#174550', 5, 1, round) +
      line(spots.map(([x, y]) => `M${n(x - 5)} ${n(y + 2)}h10`).join(''), shadow, 13, 0.35, round) +
      spots.map(([x, y], i) => box(x - 11, y - 7, 22, 12, 4, q(caps[i], near[i]))).join('') +
      line(spots.map(([x, y]) => `M${n(x - 7)} ${n(y - 1)}h14`).join(''), shadow, 1.6, 0.35);
    const turns = [4, -3, 5, 0, -5, 3, 1, -4, 2, 5, -2]
      .slice(0, count)
      .map((turn, i) => [n(slot(i, 640)), turn]);
    const knobs =
      line(turns.map(([x]) => `M${n(x - 1)} 642h4`).join(''), shadow, 15, 0.35, round) +
      (wide
        ? ['#fff3dc', '#8fd8c8'].map((color, odd) =>
            line(
              turns
                .filter((_, i) => i % 2 === odd)
                .map(([x]) => `M${n(x - 2)} 639h4`)
                .join(''),
              q(color, near[5]),
              14,
              1,
              round
            )
          )
        : turns.map(([x], i) => oval(x, 639, 9, 7, q(i % 2 ? '#8fd8c8' : '#fff3dc', near[i])))
      ).join('') +
      line(turns.map(([x, turn]) => `M${x} 639l${turn}-4.5`).join(''), ink, 2.4, 1, round);
    const meter = (x) =>
      box(x, 578, 76, 38, 8, ink) +
      box(x + 4, 582, 68, 30, 5, night ? '#ffd98c' : '#fff0cc') +
      line(`M${x + 12} 603q26-22 52 0`, '#7c5a3c', 2, 0.7) +
      line(`M${x + 54} 595q6 4 10 8`, '#e2453a', 3.4) +
      line(`M${x + 38} 613l-21-19`, '#3b2c33', 2.2, 1, round) +
      oval(x + 38, 613, 5, 4, '#3b2c33');
    const lights = range(16).map((i) => {
      const [col, row] = [Math.floor(i / 4), i % 4];
      const color = ['#ff5a45', '#ffd15c', '#7fe0a4', '#7fe0a4'][row];
      const on = row >= [1, 2, 3, 2][col];
      const paint = on ? color : blend(color, '#1b4a55', 0.72);
      return [paint, (wide ? 804 : 706) + 26 * col, 580 + 9 * row, 17, 6];
    });
    const rope = (d) =>
      line(d, q('#c99a62', lamp), 9, 1, round) +
      line(d, q('#f0d2a0', lamp), 6.5, 1, ' stroke-dasharray="5 2.6"');
    const bollard =
      oval(412, 775, 56, 13, url('shade')) +
      solid(
        'M388 772Q385 742 394 732V718H430V732Q439 742 436 772Z',
        night ? '#24566a' : '#2f6b78',
        -6,
        0
      ) +
      solid(
        'M380 712Q380 696 412 696Q444 696 444 712Q444 722 412 722Q380 722 380 712Z',
        night ? '#2f6a7c' : '#3f8390',
        -4,
        -5
      ) +
      line('M392 706Q400 701 416 701', white, 3.4, night ? 0.3 : 0.55, round) +
      box(376, 766, 72, 12, 5, night ? '#1c4759' : '#27596a') +
      rope('M392 738Q412 748 432 736') +
      rope('M391 748Q412 758 433 746');
    /** A place on the right half, which has moved away for the additional channels. */
    const far = (x) => x + more;
    const desk =
      path(`M506 716H${far(828)}L${far(824)} 774H510Z`, url('under')) +
      oval(664 + more / 2, 780, 236 + more / 2, 22, url('shade')) +
      box(506, 752, far(320), 11, 5, bark) +
      path(
        `M494 724H528L521 782H498ZM${far(804)} 724H${far(838)}L${far(834)} 782H${far(811)}Z`,
        bark
      ) +
      path(
        `M494 724H505L506 782H498ZM${far(804)} 724H${far(815)}L${far(819)} 782H${far(811)}Z`,
        oak
      ) +
      solid(
        `M512 578Q512 568 522 568H${far(810)}Q${far(820)} 568 ${far(820)} 578V636H512Z`,
        night ? '#1f626a' : '#3b8b90',
        -5,
        4,
        white,
        0.12
      ) +
      (wide
        ? again('meter', meter(526), [
            [86, 0],
            [172, 0],
          ])
        : meter(526) + meter(612)) +
      (night && !wide ? oval(607, 597, 150, 52, url('warm'), 0.3) : '') +
      box(700 + (more && 98), 574, 108, 44, 7, ink) +
      (wide ? tiles(lights) : lights.map(([color, ...size]) => box(...size, 2.5, color)).join('')) +
      path(`M508 624H${far(824)}L${far(848)} 704H484Z`, url('panel')) +
      path(`M508 624H${far(824)}L${far(826)} 631H506Z`, shadow, 0.3) +
      knobs +
      faders +
      solid('M494 602Q506 596 514 606L490 718H462Z', wood, -5, -2) +
      solid(
        `M${far(838)} 602Q${far(826)} 596 ${far(818)} 606L${far(842)} 718H${far(870)}Z`,
        wood,
        4,
        -2
      ) +
      box(464, 710, far(404), 17, 7, bark) +
      box(460, 697, far(412), 25, 10, wood) +
      box(462, 697, far(408), 11, 5.5, q('#eeb67c', lamp)) +
      line(`M474 701H${far(700)}`, '#fff0cc', 3, night ? 0.55 : 0.9, round);
    // Whoever sits at this desk is at the helm.
    const helm = at(
      682,
      722,
      line(
        range(4)
          .map((i) => {
            const [dx, dy] = [54 * Math.cos((i * Math.PI) / 4), 54 * Math.sin((i * Math.PI) / 4)];
            return `M${n(-dx)} ${n(-dy)}L${n(dx)} ${n(dy)}`;
          })
          .join(''),
        q('#b8703a', lamp),
        7,
        1,
        round
      ) +
        `<g fill="none"><circle r="35" stroke="${bark}" stroke-width="13"/><circle cx="-.6" cy="-1.2" r="35" stroke="${wood}" stroke-width="10"/><path d="M-30-19A36 36 0 0 1 2-37" stroke="#fff0cc" stroke-width="3" stroke-linecap="round" opacity="${night ? 0.4 : 0.8}"/></g>` +
        oval(0, 0, 12, 12, q('#b67f2c', lamp)) +
        oval(-0.6, -1, 9, 9, gold),
      { angle: 9 * swing(t) }
    );
    const reading =
      box(780, 560, 38, 10, 5, ink) +
      line('M800 562L841 512L760 459', ink, 6, 1, round + ' stroke-linejoin="round"') +
      oval(841, 512, 6, 6, gold) +
      at(
        742,
        480,
        box(-9, -36, 18, 14, 5, ink) +
          solid(
            'M-12-26Q0-34 12-26L15-10Q31 3 33 24H-33Q-31 3-15-10Z',
            gold,
            -4,
            -3,
            '#a8501c',
            0.34
          ) +
          oval(0, 24, 33, 8.5, q('#d99a3a', lamp)) +
          oval(0, 24.5, 29, 6.5, night ? '#fff6d8' : '#fff3dc') +
          (night ? oval(0, 28, 10, 8, white) : oval(0, 26, 9, 5, '#ffe49a')) +
          line('M-20 10Q-16-2-8-9', '#fff6dc', 4, night ? 0.6 : 0.85, round),
        { angle: 38 }
      );

    const [from, span] = wide ? [-230, 1360] : [0, 900];
    const floor =
      box(from, 722, span, 26, 0, q('#dff3e6')) +
      box(from, 722, span, 4, 0, white, night ? 0.12 : 0.6) +
      box(from, 742, span, 6, 0, shadow, 0.2) +
      box(from, 746, span, 154, 0, url('floor')) +
      line(
        range(wide ? 21 : 15)
          .map((i) => i - (wide ? 3 : 0))
          .map((i) => `M${i * 70 - 40} 747L${n(450 + (i * 70 - 490) * 1.6)} 900`)
          .join(''),
        q('#a8703f', '#a07860'),
        2,
        0.4
      ) +
      (night
        ? oval(wide ? 330 : 300, 800, 380, 70, url('warm'), 0.45)
        : path(
            wide
              ? 'M392 754H588L684 880H440ZM606 754H834L960 880H706ZM852 754H1034L1200 880H984Z'
              : 'M352 754H462L548 880H398ZM478 754H706L890 880H580ZM722 754H836L1040 880H916Z',
            '#fff3c4',
            0.5
          ));
    // The lantern lights the wall and the frame, but not the evening outside: that would turn grey.
    const [lx, ly] = wide ? [250, 405] : [279, 210];
    const glow = night
      ? `<g clip-path="${url('around')}">${oval(lx, ly, 200, 180, url('warm'), 0.75)}</g>` +
        oval(lx, ly - 3, 64, 60, url('warm'), 0.8)
      : '';
    const cone = night
      ? path('M703 479Q618 560 496 704H790Q774 610 755 519Z', url('cone')) +
        oval(728, 500, 130, 116, url('warm'), 0.8)
      : '';

    const red = night
      ? [
          ['#f0604a', '#8a3140', '#2c6d72'],
          ['#c94a41', '#5f2c40', '#1f5a62'],
          ['#b8433f', '#4f2a3f', '#184d57'],
          ['#ff7355', '#a03a42', '#103f4b'],
        ]
      : [
          ['#c9e4d3', '#aee4d8', '#aee4d8'],
          ['#a9d8c9', '#92d5ca', '#92d5ca'],
          ['#94c9bd', '#76c2ba', '#76c2ba'],
          ['#8fbfb2', '#5fb1ab', '#5fb1ab'],
        ];
    const defs =
      // A breath of light on the upper left of a thing, a breath of shade on its lower right.
      `<linearGradient id="${scope}volume" x2=".45" y2="1">${stops([
        [0, white, night ? 0.16 : 0.32],
        [0.42, white, 0],
        [0.5, night ? '#04202e' : '#1c3f66', 0],
        [1, night ? '#04202e' : '#1c3f66', night ? 0.42 : 0.24],
      ])}</linearGradient>` +
      ball(
        'wall',
        night
          ? [
              [0, '#2f8582'],
              [0.5, '#185a60'],
              [1, '#092c3b'],
            ]
          : [
              [0, '#bde8da'],
              [0.5, '#86cbc0'],
              [1, '#43979a'],
            ],
        wide ? ' cx=".3" cy=".42" r=".8"' : ' cx=".42" cy=".62" r=".78"'
      ) +
      fade(
        'sky',
        night
          ? ['#141f4d', '#3a3b7c', '#a35a80', '#f7a978']
          : ['#8fd3ec', '#c4ecee', '#fbf4dc', '#ffe3b4']
      ) +
      fade('water', night ? ['#d98f7d', '#49508f', '#15275a'] : ['#cdeee0', '#76cccb', '#3a9fa9']) +
      fade('beam', night ? ['#8a6249', '#4a3335'] : ['#f3c288', '#bd7f46']) +
      fade('floor', night ? ['#80593f', '#3f2f3a'] : ['#f3cf9c', '#cf9c66']) +
      fade(
        'steel',
        night ? ['#cfe3da', '#7ba5aa', '#35596b'] : ['#fbfdf8', '#d3e2df', '#88abb0'],
        ''
      ) +
      (night
        ? ball(
            'panel',
            [
              [0, '#5a9488'],
              [0.4, '#2c6a6c'],
              [1, '#113c49'],
            ],
            ` gradientUnits="userSpaceOnUse" cx="${632 + more}" cy="662" r="290"`
          )
        : fade('panel', ['#2f7a82', '#1f5b66'])) +
      fade('pool', night ? ['#4f9ea6', '#1f5f74'] : ['#a9e6e4', '#5bbcc6']) +
      fade('mint', night ? ['#3a8485', '#235f68'] : ['#93d6ca', '#6cb9b1'], 'x2="1" y2="1"') +
      `<linearGradient id="${scope}under" x2="0" y2="1">${stops([
        [0, night ? '#05202c' : shadow, 0.75],
        [1, shadow, 0],
      ])}</linearGradient>` +
      `<linearGradient id="${scope}ray">${stops(
        night
          ? [
              [0, '#8f8cf0', 0],
              [0.35, '#8f8cf0', 0.1],
              [0.65, '#8f8cf0', 0.1],
              [1, '#8f8cf0', 0],
            ]
          : [
              [0, '#fffbe0', 0],
              [0.12, '#fffbe0', 0.5],
              [0.88, '#fffbe0', 0.5],
              [1, '#fffbe0', 0],
            ]
      )}</linearGradient>` +
      ball('shade', [
        [0, night ? '#0d0a1c' : '#4a1f30', 0.5],
        [0.6, night ? '#0d0a1c' : '#4a1f30', 0.34],
        [1, night ? '#0d0a1c' : '#4a1f30', 0],
      ]) +
      `<pattern id="${scope}boards" width="55" height="900" x="10" patternUnits="userSpaceOnUse">${box(0, 0, 2, 900, 0, q('#2f8a8a', '#3f7c88'), 0.32)}${box(2, 0, 1.8, 900, 0, q('#eafff4', '#4f8f92'), 0.35)}</pattern>` +
      (night
        ? ball(
            'cone',
            [
              [0, '#ffe2a0', 0.8],
              [0.3, '#ffcf80', 0.3],
              [1, '#ffb860', 0],
            ],
            ' gradientUnits="userSpaceOnUse" cx="727" cy="498" r="250"'
          ) +
          ball('warm', [
            [0, '#ffc873', 0.8],
            [0.4, '#f5a552', 0.34],
            [1, '#c8703a', 0],
          ]) +
          ball('water-glow', [
            [0.35, '#7fe6e0', 0.5],
            [1, '#7fe6e0', 0],
          ]) +
          ball('pale', [
            [0, '#a3aeff', 0.62],
            [1, '#a3aeff', 0],
          ])
        : '') +
      // By day a pale breath: red light on green foam would turn grey.
      ball(
        'red',
        night
          ? [
              [0, '#ff5a40', 0.8],
              [0.4, '#d83a40', 0.35],
              [1, '#7a2458', 0],
            ]
          : [
              [0, '#fff0e4', 0.9],
              [0.5, '#ffe4d4', 0.5],
              [1, '#ffe4d4', 0],
            ]
      ) +
      ball('live', [
        [0, night ? '#ff9b7a' : '#ff8a68'],
        [1, '#ee3a30'],
      ]) +
      red
        .map((tones, i) =>
          ball(
            'foam' + i,
            tones.map((color, k) => [[0.22, 0.5, 1][k], color]),
            ` gradientUnits="userSpaceOnUse" cx="${live[0]}" cy="${live[1]}" r="180"`
          )
        )
        .join('') +
      (night
        ? `<clipPath id="${scope}around"><path d="${wide ? wideAround : around}" clip-rule="evenodd"/></clipPath>`
        : '') +
      `<clipPath id="${scope}glass"><path d="${wide ? wideGlass : glass}"/></clipPath>`;

    const alarm = oval(142, 345, night ? 165 : 90, night ? 125 : 60, url('red'), night ? 0.7 : 0.6);
    if (wide) {
      const lower = (art) => put(art, [462, 782], [688, 810], 0.78);
      const [yellow, sole] = [q('#ffd660', lamp), q('#c9842c', lamp)];
      const boot =
        path('M0-3V-58Q12-63 25-58V-27Q46-22 47-3Z', q('#eba63a', lamp)) +
        path('M0-3V-58Q12-63 21-60V-24Q40-20 42-3Z', yellow) +
        box(-2, -7, 51, 8, 4, sole) +
        line('M0-51Q12-55 25-51', sole, 4) +
        line('M6-42V-20', white, 3.5, night ? 0.25 : 0.7, round);
      return (
        `<defs>${defs}</defs>` +
        wall +
        rays +
        wideView() +
        frame +
        foam +
        beam +
        put(alarm + air + plane, [142, 345], live, 0.92) +
        put(buoy, [760, 352], [1041, 391], 0.74) +
        floor +
        put(cabinet, [36, 768], [-200, 786], 0.86) +
        rope('M744 798Q722 826 682 820Q640 816 610 782') +
        put(bollard, [412, 775], [604, 802], 0.86) +
        lower(desk) +
        (night ? '' : `<use href="#${scope}rays" opacity=".28"/>`) +
        lower(at(more - 38, 0, cone + reading)) +
        oval(988, 819, 50, 8, url('shade')) +
        at(960, 813, again('boot', boot, [[23, 6]]), { scale: 0.8 }) +
        helm +
        glow +
        at(
          250,
          262,
          line('M0 0V50', q('#c99a62', lamp), 3.2) + at(0, 41, lantern, { scale: 0.9 }),
          swinging
        ) +
        put(bowl, [632, 399], [842, 545], 0.92) +
        put(mic, [528, 336], [440, 387], 0.7)
      );
    }
    return (
      `<defs>${defs}</defs>` +
      wall +
      rays +
      squareView() +
      frame +
      beam +
      foam +
      alarm +
      air +
      plane +
      buoy +
      floor +
      cabinet +
      desk +
      bollard +
      rope('M510 762Q486 786 456 768Q436 754 414 742') +
      (night ? '' : `<g opacity=".28">${rays}</g>`) +
      glow +
      cone +
      reading +
      line('M269 82Q279 112 289 82', q('#a87a48', lamp), 5, 1, round) +
      at(279, 96, lantern, swinging) +
      bowl +
      mic
    );
  },
};
