import {
  scene,
  shade,
  item,
  pal,
  think,
  say,
  slide,
  together,
  point,
  glint,
  rays,
  arrow,
  weather,
} from '../first/stage.mjs';
import { friend } from '../people/actors.mjs';
import { theatre } from '../people/objects.mjs';
import { trip } from '../first/trip.mjs';
import { card, daisy, leaf, both, repeat, sparkle } from './common.mjs';
import { city, neighbour, panel, page, quantity, table, lectern } from './vignettes.mjs';
import { hills, water, cabin, fir, cloud, ridge } from './scenery.mjs';
import { earth } from './green.mjs';
import { fire } from './rescue.mjs';
import { bin } from './waste.mjs';
import { butterfly } from './insects.mjs';
import { snowflake } from './winter.mjs';
import { paintbrush } from './gallery.mjs';

function compass(dir) {
  const north = dir === 0;
  const west = dir < 0;
  const x = west ? 314 : 163;
  const sunX = 480 - x + (west ? -69 : 65);
  return card(
    west ? 'dusk' : 'sky',
    (k, t) => {
      const wave = 13 * k.shake(t, 0.1, 0.69, 2);
      const time = k.hold(t, 0.06, 0.59, 0.75, 0.97);
      const sunY = west ? 133 + 52 * time : 177 - 74 * time;
      return (
        (north
          ? ridge(k, '#6995b8') +
            k.path('M0 204Q221 188 480 242V360H0Z', '#c3e2f1') +
            fir(k, 424, 283, 0.56, true) +
            fir(k, 349, 316, 0.42, true) +
            snowflake(k, 383, 83, 42, t, '#3274c1')
          : k.oval(sunX, sunY, 117, 129, 'glow', 0.79) +
            k.sun(sunX, sunY, 50, t) +
            (west
              ? k.path(
                  'M0 184Q47 192 75 213L0 251ZM125 207Q256 168 378 151L480 175V260H125Z',
                  '#90568c'
                )
              : k.path('M0 131Q217 117 360 224H0ZM480 173Q440 186 390 229H480Z', '#5aaaa6')) +
            water(k, t, 197, west ? '#905888' : 'teal') +
            k.at(
              sunX,
              202,
              repeat(6, (i) =>
                k.at(
                  6 * k.swing(t, 2, i / 6),
                  16 * i,
                  k.line(
                    k.d`M${-43 + 4 * i} 0H${43 - 4 * i}`,
                    west ? '#ffcd73' : '#fff5b1',
                    9,
                    0.93 - 0.09 * i
                  )
                )
              )
            ) +
            k.at(
              sunX - 8 * k.swing(t) - (west ? 0 : 105),
              west ? 70 : 29,
              k.line(
                'M-42 6Q-25 1-19 16Q-15-1 0 0M18 10Q27 8 32 19Q37 7 46 7',
                west ? '#7b4065' : '#3e5b75',
                5
              )
            )) +
        k.shadow(x, 315, 136) +
        k.at(
          x,
          188,
          k.line(k.disc(0, -141, 21), '#6b4c39', 13) +
            k.line(k.disc(0, -143, 21), 'gold', 9) +
            panel(k, 0, -122, 37, 29, 'wood', 6) +
            k.oval(0, 6, 127, 126, 'navy') +
            k.oval(0, 0, 127, 125, 'gold') +
            k.oval(0, 0, 116, 115, 'navy') +
            k.oval(0, 0, 103, 103, 'paper') +
            repeat(8, (i) =>
              k.at(
                0,
                0,
                k.path('M-18 0L0-77L18 0Z', '#a0bbc5') + k.path('M0 0V-77L18 0Z', '#d4e4dd'),
                { angle: 45 * i, scale: i % 2 ? 0.74 : 1 }
              )
            ) +
            repeat(16, (i) =>
              k.at(0, 0, k.line('M0-98V-90', 'navy', i % 4 ? 3 : 7), { angle: i * 22.5 })
            ) +
            k.line('M-108-53Q-91-88-64-101M-51-108L-42-112', '#fff7cc', 5, 0.93) +
            k.at(
              0,
              0,
              k.path('M-21 0L0 91L21 0Z', 'navy') +
                k.path('M-21 0L0 91V0Z', '#767ca1') +
                k.path('M-23 0L0-105L23 0Z', 'red') +
                k.path('M-23 0L0-105V0Z', 'coral') +
                k.oval(0, 0, 18, 18, 'navy') +
                k.oval(0, -1, 12, 12, 'gold') +
                k.oval(-4, -6, 4, 4, 'paper'),
              { angle: dir + wave }
            )
        )
      );
    },
    0.5,
    4600,
    0
  );
}

function back(k, t) {
  const reach = k.hold(t, 0.07, 0.37, 0.65, 0.97);
  const x = 305 - 72 * reach;
  const y = 275 - 34 * reach + 5 * k.swing(t, 4);
  return (
    k.shadow(199, 326, 122) +
    both((s) =>
      k.at(
        191 + 42 * s,
        306,
        k.oval(0, -6, 30, 29, 'navy') +
          k.oval(4, 4, 37, 17, '#483249') +
          k.line('M-18 1H3', '#865a77', 5)
      )
    ) +
    k.at(
      192,
      111,
      both((s) => k.oval(62 * s, -36, 34, 35, 'wood') + k.oval(62 * s, -34, 23, 21, '#934828')) +
        k.oval(0, 0, 87, 72, 'wood') +
        k.path('M-78 27Q-7 75 83 11Q75 72 3 72Q-55 71-78 27Z', '#8a4523', 0.53) +
        k.line('M-63-31Q-52-46-31-54M-19-58L-9-60', '#ffcb8c', 8),
      { angle: 4 * k.swing(t) }
    ) +
    k.line('M130 198Q87 196 89 265', 'teal', 43) +
    k.oval(89, 270, 24, 24, 'wood') +
    k.path(
      'M118 186L151 161Q191 171 229 161L270 189Q251 222 264 280Q191 304 121 280Q136 223 118 186Z',
      'teal'
    ) +
    k.line('M151 163Q192 188 231 163M126 277Q194 298 256 277', '#ccf4de', 10) +
    k.line('M150 199Q162 214 159 228M229 199Q216 210 218 222M192 194V261', '#217481', 6, 0.68) +
    k.line(k.d`M251 200Q292 205 302 253L${x} ${y}`, '#286774', 46) +
    k.line(k.d`M251 200Q292 205 302 253L${x} ${y}`, 'teal', 38) +
    k.oval(x, y, 24, 21, 'wood') +
    k.at(x, y, k.line('M-11-9l-5-7M-2-12l-4-7', '#854224', 3.3, 0.7)) +
    k.arrow(409, 109, 225 + 8 * k.swing(t, 2), 205, { width: 15, tone: 'red' })
  );
}

function burner(k, t) {
  const flame = (i) => {
    const turn = i / 18;
    const x = 111 * k.swing(turn);
    const y = 34 * k.swing(turn, 1, 0.25);
    const flicker = k.swing(t, 6, turn * 3);
    return k.at(
      241 + x,
      233 + y,
      k.oval(0, -29, 26, 54, 'heat', 0.85) +
        k.path('M-13 3Q-23-15-2-47L0-65Q25-20 13 3Q0 14-13 3Z', 'blue') +
        k.path('M-10 3Q-14-10 0-42Q12-16 10 3Q1 12-10 3Z', '#48e6ff') +
        k.path('M-5 4Q-5-9 0-16Q11 4 3 5Z', '#e7ffff'),
      { sy: 1.04 + 0.12 * flicker, angle: x / 6 + 4 * flicker }
    );
  };
  return (
    k.halo('heat', '#20baff', 0.83) +
    k.shadow(240, 302, 181) +
    k.oval(241, 261, 175, 48, 'navy') +
    k.oval(241, 251, 173, 46, 'steel') +
    k.oval(241, 240, 147, 44, 'navy') +
    repeat(9, (i) => flame(i + 5)) +
    k.oval(241, 235, 96, 31, '#151c38') +
    k.oval(241, 226, 94, 29, 'navy') +
    k.line('M160 214Q194 198 263 201', '#798eae', 6) +
    repeat(9, (i) => flame(i - 4)) +
    both((s) =>
      k.at(
        241,
        244,
        k.path('M121 22H175L166-71L132-89H93V-66H126Z', 'navy') +
          k.line('M168 1L160-66L134-80H105', '#808cb1', 6),
        { sx: s }
      )
    ) +
    k.path('M106 78H376L362 132Q357 171 316 176H164Q121 171 117 133Z', 'wine') +
    k.path('M106 79H376L358 134Q347 157 307 159H174Q133 158 120 127Z', 'red') +
    k.line('M81 91H46V119H100L117 96M366 93H432V118H380L367 105', 'navy', 16) +
    k.line('M111 83H371', 'steel', 15) +
    k.line('M139 102L146 129L158 138M169 143H177', '#ffa982', 8) +
    k.path('M107 74Q133 31 245 31Q349 31 372 74Z', 'steel') +
    k.path(k.pill(241, 32, 63, 26, 12), 'navy') +
    k.line('M149 63Q166 50 200 47', '#fffdf9', 8)
  );
}

export const pictures = {
  podobnie: scene(
    'lilac',
    item('bath', 108, 217, 185),
    item('bird', 104, 159, 99, 'sway'),
    item('equal', 237, 165, 67, 'pulse'),
    item('mic', 389, 207, 116, 'rock'),
    item('bird', 320, 123, 130, 'sway'),
    item('note', 149, 67, 48, 'bounce'),
    item('note', 408, 69, 65, 'bounce')
  ),
  wewnętrzny: card(
    'peach',
    (k, t) =>
      friend(k, t, 'pup', 230, 319, 279, {
        mood: 'sleep',
        coat: 'navy',
        paws: [
          [-67, -76],
          [71, -62],
        ],
        chest: k.clock(0, -78, 42, { hour: 6, minute: 2 + 3 * k.swing(t, 2), tone: 'coral' }),
      }) +
      k.burst(234, 245, 56, k.span(t, 0.16, 0.76), {
        tone: 'orange',
        count: 7,
        from: 0.14,
        to: 0.86,
      }),
    0.49
  ),
  komisja: scene(
    'sky',
    pal('woman', 111, 199, 'read', 242),
    pal('grandpa', 237, 210, 'talk', 242),
    pal('man', 375, 198, 'think', 242),
    table(203),
    city('form', 127, 266, 77, 'rock', 9),
    city('gavel', 245, 252, 95, 'rock'),
    city('pen', 370, 259, 92, 'sway')
  ),
  polegać: scene(
    'mint',
    neighbour('bear', 151, 303, 234, 'smile', () => ({
      paws: [
        [-64, -88],
        [106, -117],
      ],
    })),
    neighbour('bunny', 303, 304, 193, 'calm', (k, t) => ({
      lean: -14 - 5 * k.swing(t),
      paws: [
        [-93, -94],
        [68, -83],
      ],
    })),
    item('heart', 272, 63, 79, 'pulse'),
    glint(319, 63)
  ),
  fan: scene(
    'rose',
    pal('girl', 143, 263, 'cheer'),
    rays(325, 110, 73, 'gold'),
    item('photo', 321, 127, 159, 'sway'),
    item('heart', 344, 241, 108, 'bounce'),
    item('note', 228, 78, 67, 'float')
  ),
  północny: compass(0),
  jajo: card(
    'mint',
    (k, t) =>
      k.shadow(236, 294, 135) +
      k.at(
        238,
        294,
        k.solid(
          'M-103-102C-103-174-56-260 0-258C63-254 111-147 102-88C95 28-89 41-103-102Z',
          'cream',
          12
        ) +
          k.line('M-71-134Q-66-193-27-219', '#fffefa', 14) +
          k.line(
            'M13-178v.1M36-142v.1M47-164v.1M60-93v.1M23-79v.1M-41-57v.1M-20-41v.1',
            '#d19a58',
            7,
            0.64
          ),
        { angle: 5 * k.swing(t, 2) }
      )
  ),
  międzynarodowy: scene(
    'sky',
    (t, k) => earth(k, 240, 172, 1.04, t),
    item('flag', 109, 104, 121, 'sway'),
    (t, k) =>
      k.at(
        379,
        206,
        k.line('M-51-31V98', 'wood', 7) +
          panel(k, 0, 0, 96, 59, 'paper', 1) +
          panel(k, -32, 0, 32, 59, 'blue', 0) +
          panel(k, 32, 0, 32, 59, 'red', 0),
        { angle: 6 * k.swing(t) }
      ),
    item('plane', 277, 98, 118, 'float', -32)
  ),
  'w trakcie': scene(
    'peach',
    pal('woman', 88, 194, 'talk', 256),
    pal('man', 363, 184, 'sleep', 246),
    table(216),
    city('form', 105, 272, 95, 'rock'),
    item('coffee', 356, 265, 87),
    item('hourglass', 227, 119, 155, 'sway')
  ),
  zakład: scene(
    'mint',
    shade(234, 285, 189),
    city('factory', 181, 173, 228),
    city('worker', 363, 218, 156),
    city('gear', 360, 74, 108, 'rest', 0, 'gold')
  ),
  wysoko: scene(
    'sky',
    item('wardrobe', 287, 214, 224),
    pal('cat', 291, 91, 'sit', 113),
    item('vacuum', 108, 265, 141, 'rock'),
    arrow(99, 184, 99, 51, 2, 'teal', 12)
  ),
  zachować: scene(
    'lilac',
    slide(0, 84, city('receipt', 198, 93, 169, 'rock')),
    item('folder', 228, 238, 232),
    item('lock', 349, 222, 127, 'bounce')
  ),
  poczucie: scene(
    'peach',
    pal('woman', 114, 247, 'think'),
    think('shirt', 303, 91, 197, [166, 145]),
    item('shirt', 309, 248, 137, 'sway', -7, 'teal'),
    item('shirt', 389, 237, 128, 'sway', 7, 'blue'),
    item('plus', 399, 116, 57, 'pulse')
  ),
  koncert: scene(
    'night',
    (t, k) => k.path('M164 0H264L404 277H24Z', '#ffde8a', 0.28) + k.oval(233, 278, 187, 46, 'glow'),
    city('singer', 239, 169, 231),
    city('microphone', 316, 206, 97, 'rock'),
    item('note', 100, 81, 104, 'bounce', -6, 'gold'),
    item('note', 389, 88, 81, 'float', 6, 'pink'),
    (t, k) => repeat(6, (i) => k.oval(34 + 82 * i, 350 - 11 * k.swing(t, 4, i / 4), 45, 53, 'navy'))
  ),
  zazwyczaj: scene(
    'butter',
    item('week', 197, 157, 256),
    (t, k) => k.clock(335, 231, 76, { hour: 7, minute: 3 * k.swing(t), tone: 'teal' }),
    item('again', 366, 78, 81, 'rock')
  ),
  mapa: scene(
    'mint',
    shade(227, 301, 159),
    item('map', 218, 179, 311, 'sway', -3),
    item('lens', 363, 224, 132, 'float')
  ),
  dziesięć: card('peach', (k, t) => quantity(k, t, 10), 0.3),
  nastąpić: scene(
    'sky',
    pal('grandpa', 119, 211, 'talk'),
    item('book', 122, 251, 81, 'rock'),
    item('next', 241, 153, 95, 'pulse'),
    pal('man', 381, 184, 'sleep'),
    (t, k) => k.zzz(395, 134, t, { tone: 'plum' })
  ),
  uzyskać: scene(
    'mint',
    pal('woman', 366, 223, 'beam'),
    slide(135, 0, city('diploma', 110, 181, 143, 'rock')),
    arrow(81, 88, 192, 87, 21, 'teal'),
    glint(311, 71)
  ),
  przestrzeń: card(
    'sky',
    (k, t) =>
      k.path('M50 53H430L359 111H124Z', '#83b2d8') +
      k.path('M50 53L122 109V222L50 285Z', '#83c5df') +
      k.path('M430 53L358 109V222L430 285Z', '#6296bf') +
      k.path('M50 285L122 218H359L430 285Z', '#8d819c') +
      both((s) =>
        k.arrow(239 + 14 * s, 165, 241 + (106 + 19 * k.swing(t)) * s, 165, {
          tone: 'teal',
          width: 14,
        })
      ) +
      k.at(102, 247, trip.suitcase(k, t, 'coral'), { scale: 0.45 }),
    0.32,
    4700,
    0
  ),
  strefa: scene(
    'mint',
    item('pin', 240, 141, 181, 'float'),
    (t, k) =>
      k.oval(242, 242, 160 + 16 * k.swing(t), 48, 'teal', 0.61) +
      k.oval(242, 242, 134, 35, '#c7efd5'),
    item('sound', 231, 249, 75),
    item('no', 240, 249, 76, 'pulse')
  ),
  płyta: card(
    'rose',
    (k, t) =>
      k.shadow(242, 298, 151) +
      k.oval(228, 169, 128, 128, 'navy') +
      repeat(5, (i) => k.line(k.disc(228, 169, 66 + i * 12), '#828fb2', 3)) +
      k.at(
        228,
        169,
        k.path('M0 0L-50-111Q-15-130 19-121ZM0 0L61 105L-11 124Z', '#bdcdf6', 0.4) +
          k.oval(0, 0, 53, 53, 'coral') +
          k.oval(0, 0, 14, 14, 'paper') +
          k.note(10, -28, 12, 'paper'),
        { angle: 360 * t }
      ) +
      k.note(386, 99 + 12 * k.swing(t), 28, 'plum', true)
  ),

  data: scene('lilac', item('today', 203, 172, 286), point(185, 201, -56, 113), (t, k) =>
    k.at(361, 102, k.oval(0, 0, 66, 54, 'paper') + k.write('10', 0, -2, 49, 'navy'), {
      angle: 7 * k.swing(t),
    })
  ),
  chętnie: scene(
    'sky',
    pal('woman', 130, 223, 'cheer'),
    item('sofa', 332, 215, 203),
    say('heart', 306, 75, 149, [201, 153])
  ),
  metoda: scene(
    'butter',
    item('shirt', 96, 176, 154, 'rest', 0, 'teal'),
    item('next', 202, 172, 66, 'pulse'),
    (t, k) =>
      repeat(3, (i) =>
        k.at(
          303,
          234 - 44 * i - (i === 2 ? 34 * k.beat(t, 0.22, 0.46) : 0),
          panel(k, 0, 0, 158, 51, ['plum', 'coral', 'teal'][i], 13) +
            k.line('M-51-11H54', '#fff4da', 5, 0.67)
        )
      ),
    city('check', 396, 97, 77, 'show')
  ),
  mocny: scene(
    'peach',
    shade(234, 293, 151),
    item('coffee', 223, 180, 251),
    rays(368, 121, 58, 'gold'),
    item('bolt', 360, 118, 113, 'rock', 9, 'orange')
  ),
  osobiście: scene(
    'rose',
    pal('woman', 140, 267, 'read'),
    table(247),
    item('cake', 300, 243, 167),
    item('lens', 338, 139, 145, 'sway'),
    glint(268, 71)
  ),
  przetrwać: scene(
    'night',
    (t, k) => hills(k, '#52668c', 'pine') + fir(k, 90, 248, 0.66),
    weather('rain', 37),
    item('tent', 262, 207, 233, 'rock'),
    city('check', 373, 85, 92, 'show')
  ),
  udowodnić: scene(
    'sky',
    pal('grandpa', 105, 218, 'talk'),
    city('receipt', 258, 149, 181, 'sway'),
    item('coffee', 353, 230, 166),
    city('check', 365, 87, 84, 'bounce')
  ),
  sprzedaż: scene(
    'mint',
    item('flats', 155, 170, 261),
    city('label', 332, 194, 163, 'sway', 4, '500'),
    item('money', 369, 261, 116, 'rock')
  ),
  stół: card(
    'peach',
    (k, t) =>
      k.shadow(236, 294, 210) +
      k.table(237, 299, 407, 143) +
      k.at(
        112,
        142,
        k.oval(0, -29, 24, 46, 'teal') +
          k.line('M0-51V-77', 'pine', 6) +
          daisy(k, 0, -89, 0.7, 'pink', 13 * k.swing(t))
      ) +
      sparkle(k, 344, 154, t),
    0.35
  ),
  zachodni: compass(-90),
  'pozbyć się': scene(
    'lilac',
    (t, k) => bin(k, 366, 283, 0.86, 'teal', 0.61),
    slide(78, -11, item('chair', 97, 199, 171, 'rock', 11)),
    arrow(143, 89, 253, 75, 25)
  ),
  plecy: card('mint', back, 0.42, 4200),

  bomba: card(
    'lilac',
    (k, t) =>
      k.shadow(215, 297, 151) +
      k.line('M250 104Q266 31 339 76', 'wood', 12) +
      k.at(236, 101, panel(k, 0, 0, 76, 45, 'navy', 6), { angle: 19 }) +
      k.oval(207, 200, 101, 103, 'navy') +
      k.line('M137 169Q148 139 177 130', '#9ab0d9', 12) +
      k.star(339, 76, 37 + 6 * k.swing(t, 4), 'gold') +
      k.burst(338, 79, 56, k.span(t, 0.16, 0.64), { tone: 'coral' })
  ),
  kanał: scene(
    'sky',
    item('screen', 179, 145, 258),
    (t, k) => k.write(t > 0.54 && t < 0.88 ? '2' : '1', 177, 136, 68, 'paper'),
    item('remote', 351, 212, 198, 'rock', 23),
    glint(356, 91)
  ),
  akt: scene(
    'night',
    item('ticket', 236, 227, 221, 'sway'),
    (t, k) =>
      k.write('1', 239, 105, 95, 'gold') +
      theatre(k, t, 0.21 + 0.51 * k.hold(t, 0.1, 0.5, 0.75, 0.91))
  ),
  ząb: card(
    'sky',
    (k, t) =>
      k.shadow(242, 301, 117) +
      k.at(
        237,
        172,
        k.solid(
          'M-99-9C-146-98-60-153-2-112C87-156 140-78 93-4C75 30 88 130 46 130C13 131 25 40 0 40C-27 40-17 130-48 130C-89 130-75 38-99-9Z',
          'paper',
          10,
          '#8fa2ba'
        ) + k.line('M-82-54Q-78-90-43-91M-37-84Q-12-66 16-72', '#ffffff', 11),
        { angle: 3 * k.swing(t) }
      ) +
      sparkle(k, 318, 90, t, 25) +
      sparkle(k, 131, 185, k.after(t, 0.32))
  ),
  ksiądz: scene(
    'sky',
    item('church', 340, 182, 214),
    neighbour('bear', 157, 309, 243, 'talk', () => ({ coat: 'navy' })),
    (t, k) => k.line('M157 239v40M143 252h29', 'gold', 8) + panel(k, 157, 217, 27, 12, 'paper', 2)
  ),
  wrzesień: card(
    'peach',
    (k, t) =>
      page(k, 152, 145, 1.08, 9, t) +
      k.at(338, 213, trip.backpack(k, t, 'teal'), { scale: 1.04 }) +
      leaf(k, 96, 301, -20, 1.24, 'orange') +
      sparkle(k, 397, 111, t)
  ),
  sygnał: scene(
    'mint',
    item('receiver', 172, 170, 256, 'rock', 5),
    item('sound', 324, 122, 143, 'pulse'),
    (t, k) =>
      k.line('M320 190q32 34 8 81M348 182q39 40 14 92', 'teal', 8, 0.55 + 0.41 * k.swing(t, 4))
  ),
  'mieć ochotę': scene(
    'peach',
    pal('son', 143, 234, 'wow'),
    think('dumplings', 320, 123, 229, [200, 161]),
    item('heart', 313, 250, 101, 'bounce')
  ),
  technologia: scene(
    'lilac',
    city('robot', 184, 172, 252),
    city('gear', 345, 104, 121),
    city('plug', 346, 245, 135, 'rock')
  ),
  biznes: scene(
    'butter',
    item('shop', 179, 183, 254),
    city('cash', 330, 231, 157, 'sway'),
    city('chart', 356, 91, 138)
  ),
  restauracja: scene(
    'peach',
    pal('clerk', 113, 247, 'talk'),
    (t, k) => k.table(320, 306, 283, 117),
    item('cutlet', 311, 151, 134),
    item('fork', 219, 168, 97, 'rock', 15),
    item('glass', 400, 166, 84)
  ),
  niebieski: card(
    'mint',
    (k, t) =>
      k.shadow(231, 302, 146) +
      k.at(
        220,
        176,
        k.path(k.pill(0, 0, 226, 228, 35), 'blue') + k.line('M-86-44V-79H-26', '#90ceff', 12),
        { angle: 3 * k.swing(t) }
      ) +
      paintbrush(k, 289, 242, 1.02, 31 + 5 * k.swing(t)) +
      sparkle(k, 325, 78, t)
  ),

  kolacja: scene(
    'night',
    item('moon', 378, 64, 96),
    table(173),
    item('pizza', 200, 216, 234),
    item('glass', 362, 216, 158),
    (t, k) => fire(k, 85, 162, 0.35, t) + panel(k, 85, 191, 25, 69, 'red')
  ),
  magazyn: scene(
    'mint',
    (t, k) =>
      repeat(2, (i) =>
        k.at(
          230,
          136 + 118 * i,
          panel(k, 0, 29, 387, 19, 'wood', 4) +
            both((s) => panel(k, 172 * s, -19, 23, 134, 'navy', 3)) +
            repeat(3, (j) => city('parcel', (j - 1) * 108, -20, 102, 'rest', 0)(t, k))
        )
      ) + sparkle(k, 358, 67, t)
  ),
  'w pobliżu': card(
    'sky',
    (k, t) =>
      hills(k) +
      cabin(k, 334, 250, 0.85, { roof: 'coral' }) +
      friend(k, t, 'fox', 138, 287, 194, { look: [1, 0] }) +
      k.oval(254, 287, 173, 23, '#d9efdf', 0.54) +
      k.oval(259, 290, 161, 13, '#428c65', 0.47) +
      item('pin', 238, 131, 84, 'float')(t, k) +
      k.arrow(186, 239, 231, 236, { width: 9, tone: 'gold' })
  ),
  przenieść: scene(
    'peach',
    slide(
      63,
      0,
      together(pal('man', 79, 198, 'run'), pal('woman', 323, 194, 'run'), (t, k) =>
        k.at(
          200,
          243,
          panel(k, 0, 0, 169, 113, 'navy') +
            panel(k, 0, 19, 166, 45, 'paper', 5) +
            repeat(7, (i) => panel(k, -65 + 21 * i, 10, 10, 32, 'navy', 2)),
          { angle: 3 * k.swing(t, 3) }
        )
      )
    ),
    arrow(143, 66, 294, 66, 0, 'teal')
  ),
  wschodni: compass(90),
  powoli: scene(
    'mint',
    item('stairs', 220, 198, 293),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.76, 0.82, 1);
      return pal('grandpa', 273 - 93 * u, 126, 'run', 178 + 91 * u, -1)(t, k);
    },
    item('hourglass', 373, 221, 121, 'sway')
  ),
  podstawowy: scene(
    'sky',
    item('glass', 116, 206, 173),
    item('next', 234, 190, 84, 'pulse'),
    item('pan', 355, 219, 182),
    item('star', 349, 86, 66, 'bounce')
  ),
  śledzić: scene(
    'peach',
    pal('dog', 108, 198, 'ask'),
    (t, k) => {
      const x = 342 + 52 * k.swing(t);
      return (
        k.line(k.d`M189 177L${x - 43} 134`, '#d7825b', 5) +
        item('cutlet', x, 122, 147, 'float')(t, k)
      );
    },
    item('eye', 208, 85, 84, 'pulse')
  ),
  konkurs: scene(
    'lilac',
    table(196),
    item('cake', 96, 210, 141),
    item('birthday', 239, 213, 146),
    item('donut', 374, 217, 127, 'rock'),
    city('trophy', 235, 75, 105, 'bounce'),
    glint(302, 61)
  ),
  natura: card(
    'sky',
    (k, t) =>
      ridge(k) +
      hills(k) +
      water(k, t, 208, 'teal') +
      fir(k, 56, 247, 0.79) +
      fir(k, 417, 284, 0.84) +
      k.at(244 + 21 * k.swing(t), 179 - 22 * k.swing(t, 2), butterfly(k, t), { scale: 0.44 }) +
      k.path('M0 282Q103 250 235 325V360H0Z', 'leaf') +
      daisy(k, 87, 302, 0.7) +
      daisy(k, 143, 302, 0.52, 'gold'),
    0.45,
    5100,
    0
  ),
  kontrolować: scene(
    'butter',
    city('receipt', 139, 173, 226),
    city('magnifier', 217, 148, 185, 'rock'),
    city('wallet', 358, 234, 167),
    city('check', 378, 104, 97, 'show')
  ),
  dosyć: scene(
    'sky',
    weather('rain', 20),
    neighbour('bear', 120, 296, 210, 'angry'),
    (t, k) => cloud(k, 348, 142 + 5 * k.swing(t), 0.86, 'steel'),
    item('no', 345, 180, 167, 'pulse'),
    point(223, 144, 16, 112)
  ),
  osiem: card('lilac', (k, t) => quantity(k, t, 8), 0.53),
  relacja: scene(
    'mint',
    neighbour('fox', 169, 287, 221, 'talk'),
    item('mic', 224, 236, 117, 'rock', -19),
    item('camera', 366, 168, 173),
    item('sound', 295, 88, 75, 'pulse')
  ),
  gaz: card('lilac', burner, 0.29),

  odzyskać: scene(
    'butter',
    item('fridge', 110, 172, 209),
    slide(92, 0, item('remote', 162, 173, 137, 'rock', 22)),
    pal('son', 376, 213, 'beam'),
    arrow(179, 86, 270, 94, 12, 'teal')
  ),
  silnik: card(
    'mint',
    (k, t) =>
      k.shadow(248, 293, 172) +
      k.at(
        232,
        180 + 3 * k.swing(t, 12),
        k.path('M-132-59H-65V-104H60V-56H107V-29H161V56H91V90H-95V35H-132Z', 'navy') +
          k.path('M-116-44H92V44H65V73H-71V14H-116Z', 'steel') +
          k.line('M-72-87H69M-147-22v49', '#667684', 22) +
          city('gear', 0, 2, 114, 'rest', 0, 'teal')(t, k) +
          city('gear', 84, 41, 71, 'rest', 0, 'orange')(t, k)
      )
  ),
  reakcja: scene(
    'rose',
    item('message', 129, 117, 175, 'rock'),
    item('next', 224, 177, 73, 'pulse'),
    neighbour('cat', 342, 286, 221, 'wow'),
    item('exclaim', 425, 83, 60, 'rock')
  ),
  pusty: scene(
    'butter',
    shade(234, 298, 157),
    item('fridge', 205, 163, 259),
    item('question', 364, 176, 112, 'sway'),
    (t, k) => k.puff(288, 196, 26, t)
  ),
  student: scene(
    'peach',
    city('graduate', 163, 174, 229),
    table(229),
    item('openBook', 228, 255, 177),
    item('coffee', 371, 246, 101),
    item('moon', 347, 95, 98)
  ),
  serial: scene(
    'night',
    item('screen', 207, 159, 336),
    item('remote', 405, 243, 134, 'sway', 22),
    (t, k) =>
      repeat(3, (i) => {
        const active = k.hold(k.after(t, i / 3 - 0.04), 0, 0.08, 1 / 3, 1 / 3 + 0.08);
        return k.at(
          118 + i * 89,
          152 - 6 * active,
          panel(k, 0, 0, 77, 97, 'navy', 8) +
            k.at(0, 0, panel(k, 0, 0, 77, 97, 'gold', 8), { opacity: active }) +
            panel(k, 0, 0, 65, 84, ['sky', 'plum', 'coral'][i], 5) +
            friend(k, t, 'fox', 0, 36, 69, { mood: ['talk', 'wow', 'joy'][i], shadow: 0 }) +
            k.at(22, 29, k.oval(0, 0, 14, 14, 'navy') + k.path('M-4-7L8 0L-4 7Z', 'paper'), {
              opacity: active,
            }) +
            panel(k, 0, 66, 63, 10, '#d7e8eb', 4) +
            k.at(0, 0, panel(k, 0, 66, 63, 10, 'gold', 4), { opacity: active }),
          { scale: 0.91 + 0.14 * active }
        );
      })
  ),
  tuż: scene(
    'mint',
    item('shop', 323, 181, 231),
    pal('boy', 143, 172, 'run'),
    item('pin', 208, 88, 102, 'float')
  ),
  bar: scene(
    'peach',
    pal('clerk', 240, 215, 'talk', 257),
    table(223),
    item('dumplings', 138, 249, 163),
    item('mug', 328, 260, 116),
    city('label', 388, 91, 92, 'sway', 5, '12')
  ),
  premier: scene(
    'sky',
    item('flag', 109, 144, 191, 'sway'),
    pal('chief', 245, 237, 'talk', 275),
    (t, k) => lectern(k, 246, 313, 0.94),
    city('microphone', 384, 257, 91, 'sway', -52),
    item('camera', 84, 266, 131, 'rock')
  ),
};
