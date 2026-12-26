import { scene, item, pal, shade, glint, arrow, slide, rays, think } from '../first/stage.mjs';
import { city, prop, flag, frame, stars } from './often.mjs';
import { box, repeat, relief, coin, cat, shine, drop } from './stage.mjs';
import { key, movingBox, lamp, cabinet } from './furniture.mjs';
import { mug } from './home.mjs';
import { shirt, glasses } from './wardrobe.mjs';
import { flame } from './cooking.mjs';
import { cake, plate, soup } from './kitchen.mjs';
import { meadow, tree as pine } from '../language/trail.mjs';
import { friend, portrait } from '../people/actors.mjs';
import { shield, book, magnifier } from '../people/props.mjs';
import { lock } from '../people/objects.mjs';
import { carrot } from './produce.mjs';
import { brush, paint } from './repairs.mjs';

function swatches(t, k) {
  return (
    ['red', 'orange', 'gold', 'leaf', 'teal', 'blue', 'plum']
      .map((tone, i) =>
        k.at(
          238,
          277,
          relief(k, k.pill(0, -95, 70, 246, 13), 'paper', 6) +
            box(k, 0, -169, 54, 76, tone, 5) +
            box(k, 0, -96, 54, 59, tone, 4, 0.65) +
            box(k, 0, -44, 54, 39, tone, 4, 0.36),
          { angle: (i - 3) * (9 + 13 * k.hold(t, 0.08, 0.46, 0.76, 1)) }
        )
      )
      .join('') +
    k.oval(239, 275, 16, 16, 'navy') +
    k.oval(234, 268, 6, 6, 'steel')
  );
}

function signal(t, k) {
  const change = k.hold(t, 0.1, 0.27, 0.97, 1);
  return (
    k.line('M231 205V342', '#647789', 26) +
    relief(k, k.pill(231, 156, 132, 279, 25), 'navy', 9) +
    repeat(3, (i) =>
      k.at(
        231,
        71 + 84 * i,
        k.oval(0, 0, 43, 43, '#212840') +
          k.oval(
            0,
            1,
            37,
            37,
            ['red', 'gold', '#35ea89'][i],
            i === 2 ? change + 0.12 : i === 0 ? 1 - 0.8 * change : 0.31
          ) +
          shine(k, -12, -12, 0, 0.72)
      )
    ) +
    k.burst(232, 240, 71, k.span(t, 0.26, 0.63), { tone: 'leaf' })
  );
}

function horse(t, k) {
  const nod = k.hold(t, 0.08, 0.48, 0.72, 0.99);
  const leg = (x, tone, tilt) =>
    k.at(
      x,
      191,
      k.path('M-18 0H26L9 48L12 95H-11L-13 48Z', tone) +
        k.path('M-12 70L10 65L12 98H-12Z', 'cream') +
        relief(k, 'M-12 91L12 91Q26 94 27 106H-17Z', 'navy', 4),
      { angle: tilt }
    );
  return (
    meadow(k) +
    k.shadow(224, 303, 168) +
    k.at(
      122,
      161,
      k.path('M26 10Q-28-38-57 8C-89 49-46 79-92 112Q-17 108-21 49Q-21 11 26 26Z', '#6d3029') +
        k.line('M-32 5Q-48 18-51 49Q-50 71-58 81', '#a4452f', 9),
      { angle: 7 * k.swing(t, 2) }
    ) +
    leg(159, '#a25a31', -6) +
    leg(274, '#a25a31', -8) +
    k.path('M212 140Q238 58 274 64L270 139L195 172L204 148L174 154Z', '#79392a') +
    relief(
      k,
      'M101 191C99 133 135 126 186 137Q238 144 247 83Q258 53 302 74L311 107L288 221Q277 242 249 234Q192 253 127 229Q98 218 101 191Z',
      'wood',
      6
    ) +
    k.line('M121 174Q126 148 161 153', '#ffdaa3', 8, 0.8) +
    leg(126, 'wood', 9) +
    leg(244, 'wood', 2) +
    k.at(
      311,
      109 + 12 * nod,
      k.path('M-54-29Q-74-73-61-82Q-33-76-27-49L-12-52Q-4-86 12-81Q21-63 9-33Z', 'wood') +
        k.path('M-49-33Q-61-60-55-67L-33-43ZM-3-47L7-69L7-37Z', '#f0a27d') +
        relief(
          k,
          'M-66-12Q-67-49-23-54Q19-57 44-13L78 25Q103 61 63 76Q21 84-12 46Q-65 41-66-12Z',
          'wood',
          5
        ) +
        k.path('M0-45Q19-32 23-10L63 41L37 53L8 4L-13-33Z', 'cream') +
        k.path(
          'M-56-35Q-57-67-20-64Q18-61 31-37Q12-47 4-36L-22-17L-24-36Q-43-16-56-13Z',
          '#723226'
        ) +
        k.oval(-19, -1, 15, 19, 'paper') +
        k.oval(-14, 1, 11, 15, '#352438') +
        k.oval(-11, -6, 4, 5, '#fff') +
        k.at(
          48,
          45,
          k.oval(0, 0, 43, 33, '#fcd3a6') +
            k.oval(17, -10, 6, 9, '#744331') +
            k.line('M-27 4Q-9 24 11 14', '#7f3b35', 5),
          { angle: 9 }
        ),
      { angle: -11 + 15 * nod }
    ) +
    item('apple', 388, 271, 76, 'rest', 3 * k.swing(t))(t, k)
  );
}

function bareTree(t, k) {
  return (
    k.path('M-3 282Q223 228 490 283V360H-3Z', 'paper') +
    k.line(
      'M238 285L230 134L218 83M231 140L159 83L146 36M228 179L304 127L322 68M157 83L87 90M259 157L343 172L385 135',
      'wood',
      22
    ) +
    k.line(
      'M86 89L56 52M91 93L65 108M238 131L272 62M325 79L369 62M324 73L315 44M347 177L380 200',
      '#7c492c',
      9
    ) +
    k.line('M55 45L82 81L140 79M319 162L341 158L381 128', '#fffefa', 9) +
    k.snow(t, { count: 27 })
  );
}

function stadium(t, k) {
  return (
    k.shadow(236, 294, 179) +
    k.path('M51 172Q234 240 429 172L372 278Q237 321 103 278Z', 'paper') +
    repeat(8, (i) =>
      k.at(
        113 + i * 36,
        232 - 0.0016 * (126 - i * 36) ** 2,
        k.path('M-13-26H12L10 56L-14 56Z', i % 2 ? 'red' : 'coral')
      )
    ) +
    k.oval(239, 168, 190, 57, 'steel') +
    k.oval(239, 166, 171, 45, 'leaf') +
    k.line('M129 144H334V185H129Z M238 144V188', '#fffedb', 4) +
    k.oval(237, 164, 29, 14, '#91d569') +
    k.line('M192 153V33', 'navy', 7) +
    flag('pl', 270, 73, 154, 3)(t, k)
  );
}

function election(t, k) {
  const vote = k.hold(t, 0.04, 0.66, 0.75, 1);
  return (
    k.shadow(226, 302, 181) +
    box(k, 226, 175, 319, 66, 'navy', 14) +
    box(k, 225, 164, 224, 33, '#171a38', 9) +
    k.at(
      207,
      45 + 185 * vote,
      relief(k, k.pill(0, 0, 157, 122, 6), 'paper', 7) + k.check(0, 1, 41),
      { angle: -14 }
    ) +
    relief(k, k.pill(226, 242, 321, 121, 11), 'teal', 7) +
    box(k, 226, 192, 345, 31, 'blue') +
    flag('pl', 225, 248, 94)(t, k)
  );
}

function cuffs(t, k) {
  const close = k.hold(t, 0.12, 0.46, 0.8, 0.97);
  const x = 58 - 26 * close;
  return (
    friend(k, t, 'pup', 117, 305, 211, {
      coat: 'blue',
      look: [3, 0],
      head: 5,
      paws: [
        [-61, -81],
        [111, -91],
      ],
      hat:
        k.path('M-80-73Q-1-131 80-73L63-48H-63Z', 'navy') +
        box(k, 0, -52, 152, 16, 'navy') +
        k.star(0, -76, 16, 'gold'),
      chest: k.star(-26, -83, 17, 'gold'),
    }) +
    friend(k, t, 'bear', 315, 312, 258, {
      coat: 'steel',
      look: [-3, 1],
      head: -4,
      mood: 'worry',
      paws: [
        [-x, -72],
        [x, -72],
      ],
      front:
        k.line(k.d`M${-x} -74H${x}`, 'navy', 9) +
        [-1, 1]
          .map((s) =>
            k.at(
              s * x,
              -74,
              k.line(k.disc(0, 0, 24), 'navy', 14) +
                k.line(k.disc(0, -2, 24), 'steel', 8) +
                k.oval(0, 0, 17, 17, 'wood') +
                k.line('M-8 7l1 5M1 7l1 5', '#7f452a', 3) +
                box(k, 0, 22, 25, 14, 'navy', 4) +
                k.oval(0, 22, 3, 3, 'gold')
            )
          )
          .join(''),
    }) +
    k.sparkle(366, 245, 21 * k.beat(t, 0.38, 0.64))
  );
}

function mouth(t, k) {
  const open = k.beat(t, 0.17, 0.76);
  return (
    k.oval(238, 171, 159, 142, '#ffc794') +
    k.line('M230 103Q213 133 246 123', '#cc744d', 9) +
    [-1, 1].map((s) => k.oval(239 + 105 * s, 146, 34, 19, '#ff977d')).join('') +
    k.at(
      238,
      194,
      k.path('M-108-8Q-21-38 0-22Q21-38 108-8C90 19 80 75 0 75C-65 77-89 38-108-8Z', 'coral') +
        k.path('M-92-4Q-4 9 92-4Q77 57 0 58Q-72 60-92-4Z', '#702633') +
        k.path('M-77-3Q0 6 77-3L66 13Q0 26-67 13Z', 'paper') +
        k.path('M-46 47Q-21 25 0 37Q22 25 46 47Q0 71-46 47Z', 'pink'),
      { sy: 0.4 + 0.7 * open }
    ) +
    k.arrow(440, 282, 353, 222, { tone: 'blue', width: 10 })
  );
}

function bride(t, k) {
  return (
    k.shadow(205, 308, 148) +
    k.path('M83 253Q87 13 206 30Q334 17 355 260Z', '#ffffff', 0.71) +
    pal('girl', 207, 246, 'beam', 298)(t, k) +
    relief(
      k,
      'M164 184Q210 201 248 180Q252 240 338 290Q207 326 83 293Q153 251 164 184Z',
      'paper',
      5
    ) +
    k.path('M162 187Q216 207 251 184L258 206Q213 226 153 206Z', 'pink') +
    item('bouquet', 258, 224, 133, 'sway')(t, k) +
    item('flower', 165, 89, 61, 'rock')(t, k)
  );
}

function lecture(t, k) {
  return (
    box(k, 236, 99, 253, 152, 'navy') +
    box(k, 236, 97, 234, 137, 'paper') +
    city('chart', 237, 99, 151)(t, k) +
    pal('chief', 407, 166, 'point', 211)(t, k) +
    repeat(3, (i) =>
      repeat(5, (j) => {
        const x = 65 + 83 * j - 13 * i;
        return k.at(
          x,
          225 + 42 * i,
          k.oval(0, -18 + 3 * k.swing(t, 2, j / 7), 25, 25, i % 2 ? 'wood' : 'navy') +
            box(k, 0, 16, 67, 62, i % 2 ? 'blue' : 'teal', 14)
        );
      })
    )
  );
}

function mystery(t, k) {
  return (
    k.at(
      187,
      179,
      relief(k, k.pill(0, 0, 213, 269, 16), 'navy', 9) +
        k.line('M-74-126V125', '#c89f73', 8) +
        k.oval(12, -54, 42, 37, 'paper') +
        box(k, 12, -21, 48, 31, 'paper') +
        k.oval(-4, -54, 11, 12, 'navy') +
        k.oval(27, -54, 11, 12, 'navy') +
        k.line('M-21 33L52 76M50 32L-23 74', 'paper', 14),
      { angle: -7 }
    ) +
    item('lens', 333, 204, 195, 'sway')(t, k) +
    k.question(386, 79, 29, 'coral')
  );
}

function may(t, k) {
  return (
    item('month', 222, 175, 285)(t, k) +
    box(k, 224, 87, 126, 58, 'coral') +
    k.write('5', 218, 84, 42, 'paper') +
    item('flower', 115, 250, 124, 'sway')(t, k) +
    item('flower', 354, 195, 154, 'float')(t, k) +
    k.at(
      370 + 27 * k.swing(t),
      69 + 11 * k.swing(t, 2),
      k.bird(0, 0, 43, { tone: 'teal', wing: k.beat(t, 0.21, 0.5) })
    )
  );
}

function support(t, k) {
  const high = k.hold(t, 0.12, 0.51, 0.78, 0.96);
  const y = 275 - 47 * high;
  return (
    k.shadow(237, 304, 139) +
    item('wardrobe', 237, y - 94, 226)(t, k) +
    friend(k, t, 'pup', 81, 310, 191, {
      look: [3, 2],
      lean: 3 * high,
      paws: [
        [-53, -64],
        [109, (y - 310) / 0.64],
      ],
    }) +
    friend(k, t, 'cat', 393, 310, 191, {
      coat: 'coral',
      look: [-3, 2],
      lean: -3 * high,
      paws: [
        [-109, (y - 310) / 0.64],
        [53, -64],
      ],
    }) +
    k.oval(151, y - 3, 13, 12, 'cream') +
    k.oval(323, y - 3, 13, 12, 'orange')
  );
}

export const pictures = {
  kolor: scene('mint', swatches, glint(152, 96)),
  kiedykolwiek: scene('peach', (t, k) => {
    const proud = k.beat(t, 0.17, 0.61);
    return (
      k.clock(108, 105, 66, { tone: 'blue', hour: 3 - t, minute: 60 * t }) +
      k.table(237, 334, 398, 81) +
      plate(k, 242, 250, 161, 'teal') +
      cake(k, 242, 179, 0.86) +
      k.star(318, 75, 27 + 5 * proud, 'gold') +
      k.star(385, 103, 23, 'gold') +
      k.star(245, 68, 22, 'gold') +
      k.sparkle(325, 142, 17 * proud)
    );
  }),
  stanowić: scene(
    'mint',
    (t, k) =>
      k.oval(217, 180, 132, 132, 'blue') +
      k.at(4 * k.swing(t), 0, k.path('M217 48A132 132 0 0 1 217 312Z', 'gold')),
    item('house', 284, 172, 111, 'bounce'),
    city('cash', 108, 189, 129, 'sway')
  ),
  pacjent: scene(
    'sky',
    pal('father', 148, 209, 'sad'),
    city('doctor', 340, 182, 214, 'rock'),
    city('medical', 106, 264, 94, 'sway'),
    item('exclaim', 229, 106, 65, 'show')
  ),
  zielony: scene('sky', (t, k) => {
    const go = k.hold(t, 0.29, 0.69, 0.81, 0.98);
    return (
      meadow(k) +
      k.path('M0 272Q229 235 480 251V360H0Z', '#687892') +
      repeat(5, (i) => k.path(k.d`M${153 + 55 * i} 265h29l-18 86h-45Z`, 'paper')) +
      k.at(-112, 20, signal(t, k), { scale: 0.75 }) +
      pal('girl', 193 + 148 * go, 170, go > 0.01 ? 'walk' : 'smile', 235 + 75 * go)(t, k) +
      pal('dog', 265 + 143 * go, 91, 'walk', 243 + 77 * go)(t, k)
    );
  }),
  zamiar: scene('peach', (t, k) => {
    const prep = k.hold(t, 0.1, 0.42, 0.78, 1);
    return (
      friend(k, t, 'bear', 124, 314, 221, {
        look: [3, -3],
        mood: 'think',
        head: -4,
        paws: [
          [-68, -73],
          [88, -87],
        ],
        hold: brush(k, 69, -46, 0.54, 25, 'teal'),
      }) +
      paint(k, 321, 254, 0.58, 'teal', 6) +
      k.thought(
        310,
        92,
        233,
        138,
        box(k, 0, 0, 135, 80, 'teal') +
          k.window(1, -2, 57, 54, { open: 0.07 * prep }) +
          k.line('M-63 31H65', '#bcf2dc', 6),
        { to: [194, 132] }
      )
    );
  }),
  szacunek: scene(
    'rose',
    pal('gran', 345, 227, 'beam'),
    (t, k) =>
      k.at(135, 302, pal('man', 0, 192, 'smile', 0)(t, k), { angle: 16 * k.beat(t, 0.1, 0.75) }),
    item('heart', 242, 73, 81, 'pulse')
  ),
  martwy: scene('sky', bareTree),
  narodowy: scene('sky', stadium),
  doprowadzić: scene('mint', (t, k) => {
    const push = k.hold(t, 0.04, 0.2, 0.65, 0.98);
    return (
      k.shadow(243, 267, 207) +
      repeat(6, (j) => {
        const i = 5 - j;
        const turn = k.hold(t, 0.06 + 0.054 * i, 0.25 + 0.054 * i, 0.72 + 0.016 * i, 0.98);
        return k.at(
          85 + 49 * i,
          251,
          relief(
            k,
            k.pill(0, -72, 34, 144, 8),
            ['teal', 'blue', 'plum', 'coral', 'orange', 'pine'][i],
            4
          ) +
            k.line('M-10-72H10', 'paper', 3) +
            repeat(2, (n) => k.oval(0, -105 + n * 62, 6, 6, 'paper')),
          { angle: turn * (i === 5 ? 74 : 45) }
        );
      }) +
      k.hand(62 + 32 * push, 120 + 16 * push, 100, { pose: 'point', whose: 'rudek', angle: 87 })
    );
  }),
  koń: scene('sky', horse),
  bogaty: scene(
    'lilac',
    city('cashbag', 195, 184, 239, 'bounce'),
    city('stack', 328, 252, 174),
    item('crown', 320, 100, 121, 'sway'),
    glint(275, 137)
  ),
  'interesować się': scene('butter', (t, k) => {
    const page = k.swing(t, 2);
    return (
      friend(k, t, 'pup', 142, 296, 236, {
        accessory: 'glasses',
        look: [0, 4],
        head: 3 * page,
        coat: 'teal',
        paws: [
          [-92, -70],
          [92, -70],
        ],
        hold: book(
          k,
          0,
          -70,
          195,
          carrot(k, 0, 0, 0.31, 26),
          k.line('M-25-24H21M-25-7H29M-25 9H11M-25 23H25', 'steel', 5)
        ),
      }) +
      k.table(357, 311, 194, 88) +
      soup(k, 354, 183, 0.57, t, 'coral') +
      k.heart(288, 79 - page * 5, 25, 'red')
    );
  }),
  usiąść: scene('peach', (t, k) => {
    const sit = k.hold(t, 0.12, 0.56, 0.77, 1);
    const y = 86 + 73 * sit;
    return (
      k.shadow(232, 312, 148) +
      k.line('M137 305V109M285 305V109', 'wood', 18) +
      relief(k, k.pill(211, 144, 177, 106, 17), 'coral', 7) +
      box(k, 218, 237, 204, 36, 'wood', 10) +
      k.line('M133 253V307M304 253V307', '#914c2d', 17) +
      k.at(
        0,
        y,
        relief(k, 'M170 40Q234 8 284 47L300 93Q224 118 166 98Z', 'teal', 6) +
          k.line('M190 68L155 85M273 66L307 84', 'teal', 31) +
          k.oval(155, 85, 17, 16, 'cream') +
          k.oval(307, 85, 17, 16, 'cream')
      ) +
      [-1, 1]
        .map((s) => {
          const x = 231 + s * 34 + 21 * sit;
          return (
            k.line(k.d`M${231 + s * 34} ${y + 87}L${x} 257V290`, 'navy', 34) +
            k.oval(x + 4, 300 - 16 * sit, 26, 13, '#553547')
          );
        })
        .join('') +
      k.at(226, y, portrait(k, t, 'pup', { mood: sit > 0.65 ? 'joy' : 'smile' }), {
        scale: 0.81,
        angle: -5 * sit,
      }) +
      k.arrow(375, 87, 375, 174 + 61 * sit, { width: 11, tone: 'teal' })
    );
  }),
  polityczny: scene('lilac', election),
  dusza: scene('sky', (t, k) => {
    const pulse = k.beat(t, 0.19, 0.65);
    return (
      k.shadow(238, 297, 145) +
      k.at(
        238,
        180,
        shirt(k, 0, 0, 1.08, 'plum') +
          k.line('M-60-4l-17-10M-60 2l-13 8M42 54l15 5M42 62l13 6', '#f0d7b1', 5) +
          box(k, -39, 45, 33, 26, '#d891ac', 5) +
          k.line('M-49 37l4 4M-33 50l4 4', 'cream', 3) +
          k.oval(9, -9, 84, 86, 'glow', 0.66 * pulse) +
          k.heart(6, -6, 35 + 8 * pulse, 'coral') +
          k.sparkle(42, -30, 12 * pulse),
        { angle: 3 * k.swing(t) }
      ) +
      k.burst(238, 172, 111, k.span(t, 0.15, 0.63), { count: 7, tone: 'gold', width: 6 })
    );
  }),
  agent: scene('peach', (t, k) => {
    const hand = k.hold(t, 0.09, 0.48, 0.74, 0.96);
    return (
      item('house', 334, 164, 221)(t, k) +
      friend(k, t, 'bear', 132, 314, 242, {
        accessory: 'glasses',
        coat: 'navy',
        look: [3, 2],
        head: -4,
        chest: k.path('M-11-113L11-113L8-95L15-64L0-48L-15-64L-7-95Z', 'coral'),
        paws: [
          [-66, -76],
          [91 + 28 * hand, -76],
        ],
        hold: key(k, 121 + 28 * hand, -76, 0.81, -12 + 5 * hand),
      }) +
      k.sparkle(304, 208, 16 * k.beat(t, 0.32, 0.81))
    );
  }),
  aresztować: scene('sky', cuffs),
  słaby: scene(
    'mint',
    pal('boy', 133, 197, 'sad'),
    city('battery', 332, 165, 184, 'rock', 0, 0.14),
    item('no', 342, 256, 89, 'show')
  ),
  warto: scene('peach', (t, k) => {
    const scan = k.hold(t, 0.06, 0.6, 0.83, 1);
    const x = 161 + 55 * scan;
    const y = 125 + 55 * scan;
    return (
      city('form', 181, 175, 250, 'rest', -8)(t, k) +
      magnifier(k, x, y, 69, -4) +
      k.hand(x + 96, y + 85, 88, { angle: -62, pose: 'grab', whose: 'szarlotka' }) +
      k.check(365, 104, 33, 'leaf', scan)
    );
  }),
  osobisty: scene(
    'lilac',
    city('idCard', 182, 157, 236, 'sway'),
    city('padlock', 345, 227, 153, 'rock'),
    glint(102, 92)
  ),
  koleś: scene('sky', (t, k) => {
    const breath = 3 * k.swing(t, 2);
    return (
      meadow(k) +
      k.bench(240, 318, 394) +
      k.at(
        235,
        192 + breath,
        k.line('M20 6L87-32L140 10', 'navy', 35) +
          k.line('M12 12L138 21', 'blue', 37) +
          k.oval(147, 19, 21, 32, '#553b3c') +
          k.oval(134, 1, 16, 24, '#462737') +
          box(k, -2, 0, 124, 80, 'teal', 38) +
          k.line('M32-17L-28 1M-19-26L27-5', 'pine', 24) +
          k.oval(17, 0, 16, 15, 'coral') +
          k.oval(-29, 0, 15, 14, 'coral')
      ) +
      k.at(
        143,
        161 + breath,
        portrait(k, t, 'fox', { mood: 'sleep' }) +
          glasses(k, 0, 1, 0.54, 0, true, 'navy') +
          item('cap', 0, -66, 211, 'rest', 4, 'blue')(t, k),
        { angle: -26, scale: 0.87 }
      ) +
      k.zzz(295, 101, t, { tone: 'navy', size: 24 })
    );
  }),
  pozostały: scene('butter', (t, k) => {
    const take = k.hold(t, 0.11, 0.52, 0.71, 0.96);
    const x = 257 + 107 * take;
    const y = 183 - 105 * take;
    return (
      k.shadow(222, 292, 170) +
      k.oval(216, 207, 158, 43, '#8e4a36') +
      item('apple', 141, 177, 114, 'rest')(t, k) +
      item('apple', 216, 174, 124, 'rest', 9, 'leaf')(t, k) +
      item('apple', x, y, 119, 'rest', -12)(t, k) +
      k.hand(x + 30, y - 19, 85, { pose: 'grab', angle: -139, whose: 'teodor' }) +
      relief(k, 'M58 208Q223 248 374 208Q348 300 216 300Q88 300 58 208Z', 'teal', 7) +
      k.line('M87 236Q216 277 345 236', '#a0e9ce', 8) +
      k.arrow(170, 52, 170, 111, { tone: 'blue', width: 10, grow: 0.67 + 0.33 * take })
    );
  }),
  napis: scene(
    'lilac',
    (t, k) =>
      mug(k, 192, 209, 1.08, t, 'teal') +
      box(k, 192, 213, 149, 91, 'cream') +
      k.line('M142 191H187M201 191H242M142 212H230M142 233H178M193 233H240', '#b77a4a', 8),
    arrow(390, 99, 270, 173, 16)
  ),
  bić: scene(
    'night',
    (t, k) =>
      k.clock(196, 164, 120, { hour: 12, minute: 0, tone: 'gold', angle: 2 * k.swing(t, 8) }),
    city('bell', 345, 232, 146, 'sway'),
    item('note', 368, 85, 87, 'float', 0, 'gold')
  ),
  dyrektor: scene('mint', (t, k) => {
    const read = 4 * k.swing(t, 2);
    return (
      box(k, 223, 174, 245, 242, 'navy', 42) +
      friend(k, t, 'bear', 223, 299, 243, {
        mood: 'think',
        accessory: 'glasses',
        coat: 'navy',
        head: read,
        look: [2, 3],
        paws: [
          [-78, -82],
          [75, -84],
        ],
        chest: k.path('M-16-114L13-114L1-99L14-63L0-46L-14-63L-3-99Z', 'coral'),
      }) +
      box(k, 237, 290, 316, 72, 'wood', 9) +
      k.table(237, 337, 425, 114) +
      k.at(
        241,
        218,
        box(k, 0, 0, 103, 54, 'paper', 5) + k.line('M-34-12H22M-34 2H34M-34 15H2', 'steel', 5),
        { angle: 7 }
      ) +
      lamp(k, 396, 221, 0.81, 0.83, 'teal') +
      item('pen', 288, 212, 83, 'rest', -14 + read)(t, k) +
      k.oval(305, 199, 15, 14, 'wood') +
      box(k, 106, 210, 91, 36, 'navy', 6) +
      k.star(107, 209, 13, 'gold')
    );
  }),
  biedny: scene(
    'peach',
    pal('man', 130, 223, 'sad'),
    city('emptyWallet', 331, 186, 202, 'rock'),
    (t, k) => coin(k, 335, 286, 23, t * 2)
  ),
  ulubiony: scene(
    'mint',
    pal('girl', 124, 213, 'beam'),
    think('sofa', 318, 118, 193, [191, 178]),
    item('heart', 302, 242, 124, 'pulse')
  ),
  niski: scene(
    'butter',
    item('tower', 145, 157, 284),
    item('house', 353, 235, 173, 'rock'),
    arrow(343, 43, 343, 133, 0, 'blue')
  ),
  tył: scene(
    'sky',
    item('bus', 237, 202, 339, 'rock'),
    arrow(73, 61, 119, 155, 12, 'red'),
    item('moon', 369, 90, 81, 'float')
  ),
  układ: scene('mint', (t, k) => {
    const shake = 7 * k.swing(t, 3) * k.hold(t, 0.08, 0.19, 0.75, 0.93);
    return (
      friend(k, t, 'fox', 121, 309, 217, {
        look: [3, 0],
        head: 5,
        coat: 'teal',
        paws: [
          [-67, -76],
          [150, -97 + shake],
        ],
      }) +
      friend(k, t, 'bear', 360, 308, 216, {
        look: [-3, 0],
        head: -4,
        coat: 'blue',
        paws: [
          [-155, -96 + shake],
          [72, -66],
        ],
      }) +
      k.at(
        239,
        238 + 0.72 * shake,
        k.oval(0, 0, 25, 15, 'wood') + k.line('M-17 1L-1 9M-15-6L3 3', 'coral', 8)
      ) +
      k.speech(211, 77, 127, 81, item('pan', 0, 0, 71)(t, k), { to: [168, 134] }) +
      k.check(315, 64, 23, 'leaf', k.hold(t, 0.1, 0.4, 0.72, 0.97))
    );
  }),
  iż: scene(
    'lilac',
    item('letter', 133, 194, 221, 'sway'),
    arrow(221, 148, 272, 145, 13, 'teal', 9),
    item('lift', 362, 183, 196),
    item('no', 360, 174, 128, 'rock')
  ),
  usta: scene('butter', mouth),
  panna: scene('rose', bride, glint(130, 89, 19)),
  sala: scene('lilac', lecture),
  umieścić: scene('peach', (t, k) => {
    const place = k.hold(t, 0.07, 0.51, 0.73, 0.99);
    const x = 316 - 75 * place;
    const y = 66 + 32 * place;
    return (
      cabinet(k, 228, 314, 0.68, 0.15, 'wood') +
      item('cactus', x, y, 133, 'rest')(t, k) +
      k.hand(x + 27, y + 37, 87, { pose: 'grab', angle: -109, whose: 'szarlotka' }) +
      k.sparkle(193, 129, 20 * k.beat(t, 0.42, 0.79))
    );
  }),
  złoty: scene(
    'lilac',
    (t, k) =>
      k.watch(227, 182, 69, {
        time: 3 + 0.22 * k.swing(t),
        strap: 'gold',
        tone: 'gold',
        angle: -21,
      }),
    glint(180, 113, 24),
    glint(307, 218, 16, 0.21)
  ),
  szczególnie: scene(
    'sky',
    ...[-1, 0, 1].map(
      (s, i) => (t, k) =>
        k.clock(235 + s * 141, 194, i === 1 ? 73 : 57, {
          time: [6, 12, 8][i],
          tone: i === 1 ? 'coral' : 'steel',
        })
    ),
    item('sun', 233, 72, 97, 'pulse'),
    rays(232, 188, 77, 'gold')
  ),
  wartość: scene('dusk', (t, k) => {
    const glow = 0.72 + 0.26 * k.swing(t);
    return (
      k.table(237, 343, 407, 83) +
      lamp(k, 134, 254, 1.22, glow, 'gold') +
      k.oval(268, 208, 122, 104, 'glow', glow) +
      frame(297, 177, 126, 'gran', 7)(t, k) +
      k.heart(372, 102, 25 + 5 * glow, 'coral') +
      coin(k, 348, 240, 26, 0.07 * k.swing(t)) +
      k.sparkle(248, 118, 16 * k.beat(t, 0.13, 0.54))
    );
  }),
  słodki: scene(
    'rose',
    pal('dog', 191, 240, 'beam'),
    item('heart', 329, 107, 117, 'pulse'),
    item('shoe', 315, 259, 155, 'rock'),
    glint(276, 46)
  ),
  oddział: scene('sky', (t, k) => {
    const route = k.hold(t, 0.04, 0.54, 0.77, 0.99);
    return (
      k.at(104, 188, city('bank', 0, 0, 160)(t, k)) +
      k.shadow(108, 271, 89) +
      k.line('M185 197Q236 186 244 112L295 112M185 197Q240 191 245 258H303', 'teal', 8) +
      k.oval(198, 194, 12, 12, 'teal') +
      city('bank', 355, 108, 117)(t, k) +
      city('bank', 355, 250, 124)(t, k) +
      item('pin', 288, 214 - 12 * route, 74, 'rest')(t, k) +
      k.sparkle(408, 223, 12 * route)
    );
  }),
  obcy: scene(
    'butter',
    pal('boy', 126, 217, 'ask'),
    pal('dog', 339, 155, 'wave'),
    item('question', 301, 99, 112, 'float')
  ),
  wymyślić: scene(
    'lilac',
    pal('woman', 150, 224, 'think'),
    item('bulb', 337, 125, 170, 'show'),
    rays(337, 125, 86),
    glint(293, 92)
  ),
  zgodnie: scene(
    'mint',
    item('list', 139, 174, 214),
    item('clock', 339, 161, 197, 'sway'),
    item('yes', 249, 251, 111, 'pulse')
  ),
  wyraźnie: scene('sky', (t, k) => {
    const clear = k.hold(t, 0.07, 0.45, 0.77, 0.99);
    const x = 111 + 228 * clear;
    return (
      k.window(239, 176, 372, 258, { open: 0 }) +
      k.clip(
        k.pill(239, 175, 339, 224, 6),
        k.sun(305, 118, 38, t) +
          k.path('M65 225L124 143L185 202L271 145L402 231V301H65Z', 'leaf') +
          item('house', 226, 212, 121)(t, k) +
          k.path(k.d`M${x} 60H416V309H${x}Q${x + 24} 189 ${x} 60Z`, '#d7e8ef', 0.84) +
          repeat(5, (i) => drop(k, x + 34 + i * 47, 95 + (i % 3) * 49, 0.44, 'sky'))
      ) +
      k.line(k.pill(239, 176, 340, 224, 7), 'cream', 9) +
      k.at(
        x,
        179,
        relief(k, k.pill(0, 0, 64, 217, 14), 'teal', 6) + k.line('M-15-87V93', '#8de5cc', 6)
      ) +
      k.hand(x + 9, 181, 101, { pose: 'grab', angle: -83, whose: 'rudek' }) +
      k.sparkle(158, 109, 20 * k.beat(t, 0.32, 0.64))
    );
  }),
  morderstwo: scene('dusk', mystery),
  wezwać: scene('sky', (t, k) => {
    const call = k.hold(t, 0.08, 0.42, 0.77, 0.98);
    return (
      k.door(362, 310, 231, { tone: 'coral', open: 0 }) +
      lock(k, 405, 215, 59) +
      friend(k, t, 'cat', 128, 311, 217, {
        mood: 'talk',
        look: [2, 0],
        coat: 'teal',
        head: 3,
        paws: [
          [-66, -76],
          [96, -95 - 70 * call],
        ],
        hold: item('phone', 92, -130 - 70 * call, 103, 'rest', -12)(t, k),
      }) +
      k.speech(212, 81, 129, 74, key(k, -16, 0, 0.43, -11), { to: [160, 139] })
    );
  }),
  wsparcie: scene('peach', support),
  jakikolwiek: scene(
    'mint',
    ...['teal', 'coral', 'wood'].map(
      (tone, i) => (t, k) => k.table(89 + 151 * i, 261, 116 + i, 92, { tone })
    ),
    item('or', 236, 93, 136, 'sway'),
    item('yes', 381, 116, 82, 'show')
  ),
  niebezpieczny: scene(
    'butter',
    item('bolt', 235, 198, 154, 'rock', 0, 'orange'),
    (t, k) =>
      k.line('M238 41L395 289H82Z', 'red', 21) + k.sparkle(405, 246, 13 * k.beat(t, 0.28, 0.55))
  ),
  powodzenie: scene('mint', (t, k) => {
    const cheer = k.beat(t, 0.12, 0.64);
    return (
      friend(k, t, 'fox', 191, 318, 257, {
        coat: 'teal',
        mood: 'laugh',
        lift: 25 * cheer,
        head: -5 * cheer,
        paws: [
          [-94, -117 - 36 * cheer],
          [98, -116 - 22 * cheer],
        ],
        hold: city('diploma', 168, -134 - 23 * cheer, 153, 'rest', 6 + 3 * cheer)(t, k),
      }) +
      k.star(353, 83, 27 + 6 * cheer, 'gold') +
      k.sparkle(408, 119, 14 * cheer) +
      k.sparkle(84, 98, 19 * cheer) +
      k.sparkle(335, 258, 16 * k.beat(t, 0.35, 0.79))
    );
  }),
  szczerze: scene('rose', (t, k) => {
    const speak = k.swing(t, 2);
    return (
      friend(k, t, 'bear', 130, 313, 216, {
        coat: 'teal',
        mood: 'talk',
        head: 4 * speak,
        look: [3, 0],
        paws: [
          [-15, -90],
          [109, -107],
        ],
      }) +
      friend(k, t, 'pup', 356, 312, 216, {
        look: [-3, 0],
        mood: 'wonder',
        head: -4,
        hat: item('cap', 0, -66, 188, 'rest', 7, 'blue')(t, k),
      }) +
      k.speech(169, 75, 136, 83, k.heart(1, 0, 22 + 3 * speak, 'red'), { to: [162, 137] })
    );
  }),
  przyjaciółka: scene(
    'peach',
    pal('girl', 163, 201, 'beam'),
    pal('daughter', 316, 206, 'wave'),
    item('heart', 242, 83, 106, 'pulse'),
    prop('chocolate', 243, 248, 83, 'float')
  ),
  śmieszny: scene('lilac', (t, k) => {
    const laugh = k.swing(t, 3);
    return (
      friend(k, t, 'pup', 109, 310, 204, {
        mood: 'laugh',
        lean: 4 * laugh,
        paws: [
          [-34, -63],
          [40, -65],
        ],
      }) +
      k.at(
        319,
        178,
        relief(k, k.pill(0, 0, 206, 222, 10), 'wine', 7) +
          box(k, 0, 0, 181, 205, 'paper') +
          box(k, 0, -13, 149, 137, 'sky') +
          k.at(
            0,
            -11,
            portrait(k, t, 'cat', { mood: 'wow' }) +
              glasses(k, 0, -8, 0.51, 12, true, 'coral') +
              k.oval(1, 24, 16, 14, 'red') +
              k.path('M-54 74L-6 55L36 85L-5 75L-44 97Z', 'plum'),
            { scale: 0.66, angle: -11 + 5 * laugh }
          ) +
          k.line('M-57 71H45M-57 85H3', '#c89774', 6),
        { angle: 6 }
      ) +
      k.line('M48 124L29 98M64 107L52 76M88 96L91 61', 'orange', 6)
    );
  }),
  fajnie: scene('sky', (t, k) => {
    const jump = k.beat(t, 0.09, 0.69);
    const x = 202 + 78 * k.hold(t, 0.04, 0.68, 0.78, 1);
    return (
      meadow(k, true) +
      k.shadow(x, 310, 133) +
      k.at(
        x,
        296 - 54 * jump,
        k.oval(-64, 14, 15, 15, 'navy') +
          k.oval(65, 14, 15, 15, 'navy') +
          k.oval(-64, 14, 6, 6, 'steel') +
          k.oval(65, 14, 6, 6, 'steel') +
          k.line('M-99-11Q-92 0-73 0H73Q90-1 99-14', 'coral', 15) +
          friend(k, t, 'pup', 0, -8, 207, {
            shadow: 0,
            mood: 'laugh',
            coat: 'teal',
            head: -8,
            lean: -4,
            paws: [
              [-119, -117 - 34 * jump],
              [117, -137 - 19 * jump],
            ],
            hat: glasses(k, 0, -2, 0.52, 0, true, 'navy'),
          }),
        { angle: -11 * jump }
      ) +
      k.line('M49 222h53M73 250h58M54 271h25', '#fffdf1', 8) +
      k.star(386, 108 - 23 * jump, 31, 'gold') +
      k.sparkle(416, 155, 15 * jump)
    );
  }),
  kłopot: scene(
    'peach',
    item('door', 291, 177, 247),
    slide(72, 0, item('wardrobe', 117, 212, 224, 'rock')),
    item('exclaim', 391, 122, 122, 'pulse')
  ),
  dbać: scene('mint', (t, k) => {
    const polish = k.swing(t, 3);
    return (
      k.shadow(231, 296, 180) +
      [124, 310]
        .map((x) =>
          k.at(
            x,
            228,
            repeat(5, (i) => k.at(0, 0, k.line('M-54 0H54', '#7eb7c9', 3), { angle: i * 36 }))
          )
        )
        .join('') +
      prop('bike', 217, 175, 309, 'rest')(t, k) +
      k.line('M208 229l15 23M197 253h36', 'navy', 9) +
      k.at(
        283 + 27 * polish,
        143,
        relief(k, 'M-49-33Q3-17 42-35L60 23Q12 48-59 31Z', 'coral', 6) +
          k.line('M-41 19Q-20 27 35 14', '#ffc8a7', 7)
      ) +
      k.hand(290 + 27 * polish, 127, 99, { pose: 'grab', angle: -128, whose: 'szarlotka' }) +
      k.sparkle(109, 166, 19 * k.beat(t, 0.08, 0.59)) +
      k.sparkle(196, 134, 16 * k.beat(t, 0.36, 0.76)) +
      k.heart(139, 65, 21 + 4 * polish, 'red')
    );
  }),
  maj: scene('mint', may),
  obóz: scene(
    'night',
    (t, k) => pine(k, 380, 273, 1.43) + flame(k, 333, 290, 1.22, t),
    item('tent', 177, 219, 232),
    item('moon', 127, 68, 93)
  ),
  prawy: scene('sky', (t, k) => {
    const show = k.hold(t, 0.06, 0.43, 0.73, 0.97);
    return (
      relief(k, k.pill(238, 203, 385, 220, 18), 'blue', 8) +
      k.line('M240 118V309M68 113H405', '#ffcf80', 5) +
      key(k, 317, 195 - 79 * show, 0.64, 57) +
      [-1, 1]
        .map((s) =>
          k.at(
            237 + 91 * s,
            208,
            relief(k, 'M-72-60H72V43L0 77L-72 43Z', s === 1 ? 'teal' : 'navy', 6) +
              k.line('M-62-49H62V38L0 66L-62 38Z', '#f3c585', 4) +
              k.line('M-60-38H60', '#f3c585', 3)
          )
        )
        .join('') +
      k.arrow(151, 57, 351, 57, { tone: 'coral', width: 12, grow: 0.82 + 0.18 * show })
    );
  }),
  jazda: scene('sky', (t, k) => {
    const ride = k.hold(t, 0.04, 0.65, 0.76, 1);
    return (
      meadow(k) +
      k.sun(383, 58, 27, t) +
      pine(k, 359, 237, 0.88) +
      pine(k, 312, 239, 0.63) +
      k.line('M77 91V254', 'navy', 11) +
      item('traffic', 77, 123, 137, 'rest', 0, 'leaf')(t, k) +
      k.path('M0 263Q223 226 480 259V346Q232 319 0 353Z', '#58677f') +
      repeat(6, (i) => k.line(k.d`M${18 + i * 91} 303h38`, 'cream', 6)) +
      item('car', 174 + 152 * ride, 223, 246, 'rest', -2)(t, k)
    );
  }),
  klucz: scene(
    'lilac',
    shade(234, 283, 162),
    (t, k) => key(k, 174, 136, 1.94, 28 + 5 * k.swing(t)),
    glint(98, 109, 23)
  ),
  opieka: scene('butter', (t, k) => {
    const water = k.hold(t, 0.1, 0.36, 0.71, 0.94);
    const angle = -11 - 19 * water;
    const r = (angle * Math.PI) / 180;
    const x = 358 - 139 * Math.cos(r) + 66 * Math.sin(r);
    const y = 101 - 139 * Math.sin(r) - 66 * Math.cos(r);
    return (
      k.plant(149, 306, 206, { pot: 'coral', sway: k.swing(t, 2), droop: 0.42 * (1 - water) }) +
      k.at(
        358,
        101,
        k.line('M41-26Q114-51 93 9Q85 38 50 38', 'pine', 15) +
          k.line('M-25-3L-130-69', 'teal', 24) +
          k.path('M-149-51L-122-96L-108-58Z', 'steel') +
          relief(k, k.pill(0, 2, 127, 106, 27), 'teal', 8) +
          k.oval(0, -48, 59, 15, 'pine') +
          k.line('M-41-22V14', '#a3ecea', 7) +
          k.heart(12, 6, 22, 'paper'),
        { angle }
      ) +
      k.line(k.d`M${x} ${y}Q174 129 177 206`, '#8edfff', 6, water) +
      repeat(6, (i) => {
        const f = k.after(t * 2, i / 6);
        return drop(
          k,
          x + (173 - x) * f + 9 * Math.sin(i),
          y + (202 - y) * f,
          0.4 * water * k.beat(f, 0, 1),
          'sky'
        );
      }) +
      k.sparkle(98, 143, 12 * k.beat(t, 0.51, 0.88))
    );
  }),
  babcia: scene(
    'rose',
    pal('gran', 200, 279, 'beam'),
    (t, k) => cake(k, 340, 248, 0.73, 3 * k.swing(t)) + k.heart(342, 95, 43 + 5 * k.swing(t))
  ),
  znany: scene(
    'sky',
    city('singer', 229, 179, 230, 'rock'),
    (t, k) => stars(k, t, 229, 148, 132),
    item('mic', 335, 225, 99, 'sway'),
    item('camera', 108, 222, 102, 'rock')
  ),
  bronić: scene('peach', (t, k) => {
    const guard = k.hold(t, 0.11, 0.46, 0.7, 0.96);
    return (
      movingBox(k, 165, 294, 0.83, 1) +
      friend(k, t, 'cat', 275, 322, 260, {
        coat: 'teal',
        mood: 'angry',
        lean: -4 * guard,
        paws: [
          [-93, -101],
          [72, -87],
        ],
        hold: shield(k, 94, -82, 139, 'blue', k.star(0, 1, 29, 'gold')),
      }) +
      k.line('M397 138L427 116M409 167L449 155M388 108L404 86', 'coral', 7, guard)
    );
  }),
  telewizja: scene(
    'lilac',
    item('screen', 224, 169, 327),
    item('rain', 235, 145, 132, 'float'),
    item('remote', 393, 251, 144, 'rock', -23)
  ),
  przybyć: scene(
    'mint',
    item('door', 349, 175, 264),
    slide(131, 0, pal('woman', 88, 194, 'walk')),
    slide(122, 0, item('suitcase', 66, 260, 97, 'sway'))
  ),
  uczeń: scene('butter', (t, k) => {
    const ask = k.hold(t, 0.08, 0.47, 0.72, 0.98);
    return (
      box(k, 226, 194, 163, 148, '#8e4f32', 14) +
      friend(k, t, 'mouse', 225, 301, 245, {
        coat: 'teal',
        look: [1, -3],
        head: 3 * ask,
        mood: 'talk',
        paws: [
          [-80, -81],
          [111, -83 - 139 * ask],
        ],
      }) +
      box(k, 237, 281, 300, 67, 'wood') +
      k.table(237, 328, 379, 102) +
      book(k, 238, 226, 116, k.line('M-22-17H22M-23 0H14', 'steel', 5), k.star(0, 1, 19, 'gold')) +
      city('pencil', 325, 233, 85, 'rest', 59)(t, k) +
      item('backpack', 100, 258, 123, 'rest', -11)(t, k) +
      k.line('M341 79l25-21M350 107l36-5M319 62l1-26', 'orange', 7, ask)
    );
  }),
  zbrodnia: scene('night', (t, k) => {
    const x = 248 + 57 * k.hold(t, 0.06, 0.49, 0.73, 1);
    return (
      k.path('M-20 142Q226 126 486 111V363H-20Z', '#3d4069') +
      k.shadow(151, 159, 102) +
      item('policeCar', 150, 103, 179, 'rest')(t, k) +
      k.line('M37 178V304M450 55V276', 'steel', 12) +
      k.line('M37 188L450 63', 'gold', 24) +
      repeat(13, (i) => k.line(k.d`M${58 + i * 30} ${190 - i * 9.1}l-12-17`, 'navy', 8)) +
      repeat(4, (i) =>
        k.at(
          99 + i * 72,
          276 - (i % 2) * 30 - i * 12,
          k.oval(0, -3, 20, 11, '#aa8ba4') + box(k, -25, -4, 9, 16, '#aa8ba4', 4),
          { angle: -18 }
        )
      ) +
      magnifier(k, x, 221, 62, -8) +
      k.hand(x + 94, 294, 91, { pose: 'grab', angle: -41, whose: 'teodor' })
    );
  }),
  płakać: scene(
    'lilac',
    (t, k) =>
      cat(k, t, 225, 182, 1.46, { mood: 'worried' }) +
      repeat(4, (i) => {
        const f = k.after(t * 2, i / 4);
        return drop(
          k,
          i % 2 ? 272 : 176,
          172 + 124 * f,
          0.73 * k.hold(f, 0, 0.13, 0.74, 1),
          'blue'
        );
      })
  ),
};
