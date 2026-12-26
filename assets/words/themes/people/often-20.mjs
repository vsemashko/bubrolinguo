import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import {
  bloom,
  bolt,
  drop,
  envelope,
  flower,
  heart,
  magnifier,
  shield,
  sparkles,
  sprig,
  star,
} from './props.mjs';
import { crown, donut, noteCard, speechDots, theatre, tinyHouse, trophy } from './objects.mjs';
import { coin } from './behaviour.mjs';
import { medic } from './medical.mjs';
import { mic } from './talk.mjs';
import { arrive, british, country, crowd, hall, item, profile, uniform } from './atlas.mjs';
import { seat, tape } from './often-17.mjs';
import { pin } from './often-18.mjs';
import { insignia } from './often-19.mjs';
import { boat, cabin, car, cloud, fir, hills, tree, water } from '../world/scenery.mjs';
import { buoy, candle, fire } from '../world/rescue.mjs';
import { runner } from '../world/incidents.mjs';
import { pot, broth } from '../everyday/kitchen.mjs';
import { carrot, tomato } from '../everyday/produce.mjs';

function rails(k, t) {
  return (
    repeat(10, (i) => {
      const f = ((i + t) % 10) / 10;
      return k.at(240, 58 + 328 * f * f, panel(k, 0, 0, 130 + 265 * f * f, 7 + 14 * f, 'wood', 4));
    }) +
    both(
      (s) =>
        k.line(k.d`M${240 + s * 46} 67L${240 + s * 151} 360`, 'navy', 16) +
        k.line(k.d`M${238 + s * 46} 67L${238 + s * 151} 360`, 'steel', 8)
    )
  );
}
function iceCream(k, x, y, h) {
  return place(
    k,
    x,
    y,
    h / 187,
    k.path('M-42-10L0 101L44-10Z', 'gold') +
      k.path('M42-9L0 101L6 0Z', '#c07426', 0.45) +
      k.line('M-24 13L16 38M-13 48L4 57M21 13L-14 40', '#fff3b7', 5) +
      k.oval(0, -29, 51, 40, 'pink') +
      k.oval(-2, -62, 41, 33, 'cream') +
      k.oval(-14, -91, 14, 14, 'red') +
      k.oval(-19, -97, 4, 4, 'paper')
  );
}
function ship(k, x, y, s, angle = 0) {
  return place(
    k,
    x,
    y,
    s,
    k.path('M-144-12H149L111 39H-96Z', 'navy') +
      k.path('M-115 18H127L111 39H-96Z', 'red') +
      panel(k, -77, -48, 66, 79, 'steel', 4) +
      panel(k, -88, -101, 23, 41, 'coral', 4) +
      repeat(3, (i) => panel(k, -92 + 16 * i, -68, 11, 14, 'blue', 3)) +
      repeat(
        4,
        (i) =>
          panel(k, -19 + i * 36, -32, 33, 39, i % 2 ? 'orange' : 'teal', 3) +
          k.line(k.d`M${-23 + i * 36}-43v25`, 'cream', 4)
      ),
    angle
  );
}
function roast(k) {
  return (
    k.oval(227, 225, 182, 68, 'steel') +
    k.oval(224, 215, 181, 64, 'sky') +
    k.oval(224, 218, 134, 54, 'paper') +
    sprig(k, 342, 229, 29, 53) +
    sprig(k, 108, 233, 29, -63) +
    k.oval(229, 161, 116, 79, 'wood') +
    k.oval(219, 148, 104, 71, 'orange') +
    k.line('M149 116Q176 93 211 93', '#ffe598', 11) +
    both((s) =>
      k.at(
        223 + s * 57,
        193,
        k.line('M8 0L99 12', 'cream', 17) +
          k.oval(102, 2, 14, 14, 'paper') +
          k.oval(102, 21, 14, 14, 'paper') +
          k.path('M-51-6Q-39-56 17-28Q30-19 64-12L63 21Q34 16 21 29Q-42 57-51-6Z', 'wood') +
          k.line('M-27-15Q-8-29 12-24', '#ffbd68', 8),
        { sx: s, angle: s * 4 }
      )
    )
  );
}
function bigCake(k, t) {
  const flood = 11 * k.swing(t);
  return (
    k.shadow(236, 294, 173) +
    k.oval(236, 276, 175, 39, 'paper') +
    k.path('M97 247L132 92H347L380 248Q245 313 97 247Z', 'wood') +
    repeat(7, (i) =>
      k.at(123 + i * 38, 178, k.oval(0, 0, 24, 85, 'orange'), { angle: 3 * (i - 3) })
    ) +
    k.path(
      k.d`M121 126Q145 72 236 77Q352 78 356 139Q337 130 327 ${165 + flood}Q304 231 286 136Q252 101 245 ${143 - flood}Q234 186 215 145Q191 119 177 ${181 + flood}Q165 208 145 142Z`,
      'paper'
    ) +
    k.oval(237, 102, 112, 38, 'paper') +
    k.oval(237, 101, 43, 17, 'wood') +
    k.oval(235, 107, 41, 12, '#713718') +
    repeat(8, (i) =>
      k.at(
        237 + 72 * k.swing(i / 8),
        101 + 22 * k.swing(i / 8, 1, 0.25),
        k.oval(0, 0, 7, 5, i % 2 ? 'wine' : 'orange'),
        { angle: 47 * i }
      )
    )
  );
}
function station(k, x, y, w) {
  return place(
    k,
    x,
    y,
    w / 240,
    panel(k, 0, 0, 217, 178, 'cream', 11) +
      k.path('M-124-67L0-127L124-67Z', 'red') +
      panel(k, 0, 41, 63, 92, 'teal', 6) +
      both(
        (s) => panel(k, 74 * s, 24, 54, 55, 'sky', 6) + k.line(k.d`M${74 * s} 1v47`, 'paper', 5)
      ) +
      envelope(k, 0, -36, 65)
  );
}

export const pictures = {
  skok: scene('sky', (k, t) => {
    const u = k.span(t, 0.15, 0.81);
    const jump = 4 * u * (1 - u);
    return (
      k.oval(332, 301, 117, 31, 'gold') +
      panel(k, 103, 298, 143, 17, 'wood', 4) +
      k.line(
        'M94 251Q97 236 104 223M121 197L143 174M172 156L195 148M230 143L255 147M287 158L310 175M332 199L346 223M357 248L361 262',
        '#437aa3',
        6,
        0.62
      ) +
      k.at(
        0,
        0,
        friend(k, t, 'pup', 90 + 279 * u, 302, 161, {
          mood: 'joy',
          foot: 37 * jump,
          paws: [
            [-111, -141],
            [99, -169],
          ],
          lift: 111 * jump,
          lean: 11 * jump,
          shadow: 1 - 0.7 * jump,
        }),
        { opacity: k.hold(t, 0, 0.13, 0.85, 1) }
      ) +
      k.puff(362, 294, 48, k.span(t, 0.77, 0.98))
    );
  }),
  wpisać: scene('mint', (k, t) => {
    const done = arrive(k, t);
    return (
      panel(k, 209, 187, 309, 247, 'paper', 18) +
      repeat(3, (i) =>
        k.line(k.pill(209, 132 + i * 58, 252, 39, 7), i === 1 ? 'teal' : 'steel', 5)
      ) +
      k.line('M111 132h98M108 248h169', '#aea0a0', 6) +
      k.line(
        k.d`M106 191q${16 * done} -18 ${29 * done} 0l${29 * done} -13l${20 * done} 18l${23 * done} -17l${36 * done} 12h${27 * done}`,
        'blue',
        6
      ) +
      k.at(106 + 164 * done, 191, item(k, t, 'pencil', 0, -95, 186), {
        angle: 39 + 3 * k.swing(t, 5),
      })
    );
  }),
  panować: scene(
    'butter',
    (k, t) =>
      item(k, t, 'castle', 347, 188, 198) +
      seat(k, 147, 304, 193, 'wine') +
      friend(k, t, 'bear', 149, 303, 223, {
        accessory: 'moustache',
        coat: 'navy',
        hat: crown(k, 0, -91, 131),
        paws: [
          [-89, -85],
          [101, -110],
        ],
      }) +
      k.line('M227 166L224 294', 'gold', 10) +
      star(k, 228, 162, 28, 'gold', 11 * k.swing(t))
  ),
  brytyjski: country('sky', british, (k, t) =>
    item(k, t, 'bus', 358, 258, 172, 3 * k.swing(t), 'red')
  ),
  tor: scene('sky', (k, t) => {
    const approach = arrive(k, t);
    return (
      hills(k) +
      k.path('M163 62H319L467 360H18Z', '#acb4b1') +
      rails(k, t) +
      k.at(
        240,
        149 + 38 * approach,
        k.shadow(0, 0, 124) +
          both((s) => panel(k, s * 65, -7, 31, 34, 'navy', 9)) +
          panel(k, 0, -80, 206, 149, 'blue', 32) +
          panel(k, 0, -96, 177, 71, 'navy', 14) +
          both((s) =>
            k.at(
              s * 42,
              -96,
              panel(k, 0, 0, 75, 54, 'sky', 7) +
                k.line('M-28 4l21-23M-14 8l17-19', 'paper', 5, 0.79)
            )
          ) +
          k.line('M-97-55L0-28L97-55', 'paper', 10) +
          panel(k, 0, -9, 212, 21, 'navy', 8) +
          both(
            (s) =>
              k.oval(69 * s, -34, 14, 13, 'gold') +
              k.oval(69 * s, -34, 29, 28, 'glow', 0.38 + 0.37 * approach)
          ) +
          panel(k, 0, -145, 67, 13, 'gold', 6) +
          panel(k, 0, -1, 48, 18, 'steel', 5),
        { scale: 0.74 + 0.27 * approach }
      )
    );
  }),
  jasno: scene(
    'mint',
    (k, t) =>
      k.window(238, 172, 281, 222, { open: 0.91, shutters: 'teal', inside: k.sun(0, -28, 43, t) }) +
      k.path('M117 149L39 360H434L343 148Z', '#fffcce', 0.61 + 0.12 * k.swing(t)) +
      k.oval(234, 272, 244, 131, 'glow', 0.88)
  ),
  postępować: scene('sky', (k, t) => {
    const decide = arrive(k, t);
    return (
      friend(k, t, 'pup', 222, 329, 197, {
        mood: 'think',
        look: [1 - 2 * decide, -1],
        head: 8 - 14 * decide,
        paws: [
          [-54, -72],
          [25, -129],
        ],
      }) +
      k.thought(
        113,
        96,
        178,
        132,
        panel(k, 0, 0, 104, 50, 'teal', 10) +
          panel(k, 21, 30, 29, 43, 'navy', 7) +
          panel(k, -48, -1, 25, 32, 'steel', 4) +
          k.line('M-59 0h-24', 'navy', 8) +
          k.line('M18-9H40M18 5H40', 'cream', 5),
        { to: [190, 175] }
      ) +
      k.thought(
        366,
        97,
        163,
        126,
        item(k, t, 'pillow', 0, 14, 102, -7) + k.zzz(2, -11, t, { tone: 'plum', size: 15 }),
        { to: [276, 181] }
      ) +
      k.question(235, 87, 27 + 3 * k.swing(t, 2), 'coral')
    );
  }),
  pułkownik: scene(
    'mint',
    (k, t) =>
      uniform(k, t, 154, 319, 263, 3, 'bear') +
      insignia(k, 357, 175, true) +
      k.sparkle(382, 227, 18 * arrive(k, t))
  ),
  przesłać: scene('sky', (k, t) => {
    const sent = arrive(k, t);
    return (
      item(k, t, 'laptop', 116, 216, 184) +
      item(k, t, 'phone', 383, 193, 169, 11) +
      k.arrow(125, 124, 362, 99, { bend: 111, width: 9, tone: 'blue' }) +
      envelope(k, 121 + 226 * sent, 104 - 39 * k.beat(t, 0.08, 0.42), 91, 12 * k.swing(t)) +
      k.check(315, 293, 26, 'leaf', sent)
    );
  }),
  elektryczny: scene(
    'night',
    (k, t) =>
      k.oval(224, 164, 188, 138, 'glow', 0.67 + 0.15 * k.swing(t, 3)) +
      item(k, t, 'plug', 167, 209, 208, 27) +
      bolt(k, 320, 135, 203, 12, 'gold') +
      k.burst(320, 135, 92, k.span(t, 0.19, 0.64), { tone: 'gold', count: 8 })
  ),
  zakończyć: scene(
    'mint',
    (k, t) => {
      const finish = arrive(k, t),
        x = 87 + 252 * finish;
      return (
        k.path('M-20 240H510V350H-20Z', '#c67556') +
        k.line('M0 260H480M0 327H480', 'cream', 6) +
        k.path('M265 241H288L321 349H289Z', 'paper') +
        k.line('M235 241V53H408V241', 'navy', 10) +
        both((s) => k.oval(321 + s * 87, 51, 10, 10, 'gold')) +
        k.at(
          240,
          60,
          repeat(2, (j) =>
            repeat(8, (i) =>
              panel(k, 10 + i * 20, 10 + j * 20, 20, 20, (i + j) % 2 ? 'navy' : 'paper', 1)
            )
          )
        ) +
        k.burst(340, 175, 79, k.span(t, 0.3, 0.62), { tone: 'gold' }) +
        runner(k, t, 'mouse', x, 309, 191, finish > 0.8 ? 'joy' : 'think', { coat: 'teal' }) +
        k.check(143, 102, 41, 'leaf', finish)
      );
    },
    0.52
  ),
  zwycięzca: scene(
    'butter',
    (k, t) =>
      panel(k, 226, 294, 202, 91, 'teal', 7) +
      k.write('1', 224, 293, 47, 'paper') +
      friend(k, t, 'cat', 223, 254, 214, {
        mood: 'joy',
        lift: 12 * k.beat(t, 0.2, 0.6),
        coat: 'navy',
        paws: [
          [-91, -162],
          [98, -147],
        ],
      }) +
      trophy(k, 332, 119, 126) +
      sparkles(k, t, 320, 104, 89)
  ),
  upadek: scene(
    'sky',
    (k, t) => {
      const fall = k.hold(t, 0.13, 0.47, 0.74, 0.98),
        oof = k.span(t, 0.35, 0.64);
      return (
        hills(k) +
        k.path('M0 277Q213 261 480 281V362H0Z', '#7eae56') +
        k.shadow(149, 298, 128) +
        k.shadow(333, 300, 86) +
        k.at(155 - 20 * fall, 220 - 5 * fall, item(k, t, 'bike', 0, 0, 219, 0, 'blue'), {
          angle: -136 * fall,
        }) +
        k.puff(303, 297, 42, oof) +
        k.at(
          300 + 103 * fall,
          304 - 9 * fall - 48 * k.beat(t, 0.1, 0.4),
          friend(k, t, 'cat', 0, 0, 210, {
            mood: fall > 0.6 ? 'pain' : 'wow',
            shadow: 0,
            foot: 21 * fall,
            paws: [
              [-79, -125],
              [86, -138],
            ],
            hat:
              panel(k, 0, -62, 168, 41, 'coral', 20) +
              k.oval(0, -69, 73, 30, 'coral') +
              k.line('M-44-78h34', 'cream', 6),
          }),
          { angle: -65 * fall }
        ) +
        k.at(295, 128, k.line('M0 0l-10-25M20 5l8-28M40 11l20-15', 'orange', 9), {
          opacity: fall,
        }) +
        sprig(k, 57, 315, 20, -7, 'pine') +
        sprig(k, 418, 319, 20, 19, 'pine')
      );
    },
    0.49
  ),
  japoński: country(
    'sky',
    (k) => panel(k, 0, 0, 242, 158, '#fffefa', 0) + k.oval(0, 0, 47, 47, 'red'),
    (k, t) =>
      k.oval(337, 285, 114, 27, 'navy') +
      repeat(3, (i) =>
        k.at(
          268 + 63 * i,
          253,
          panel(k, 0, 0, 56, 46, 'paper') +
            k.oval(0, -23, 30, 17, i % 2 ? 'orange' : 'coral') +
            panel(k, 0, 0, 14, 48, 'pine', 4),
          { angle: 4 * k.swing(t, i + 1) }
        )
      )
  ),
  chłop: scene('sky', (k, t) => {
    const dig = arrive(k, t);
    return (
      hills(k) +
      cabin(k, 372, 205, 0.74) +
      k.sun(282, 64, 27, t) +
      k.oval(317, 307, 116, 25, 'wood') +
      sprig(k, 344, 305, 33, 12, 'pine') +
      sprig(k, 392, 315, 23, 17, 'leaf') +
      friend(k, t, 'bear', 163, 316, 252, {
        coat: 'teal',
        head: 4 * dig,
        hat:
          panel(k, 0, -71, 137, 61, 'gold', 23) +
          k.oval(0, -49, 106, 17, '#df9a29') +
          k.line('M-61-65H61', 'wood', 12),
        paws: [
          [-64, -76],
          [111, -117 + 11 * dig],
        ],
        hold: k.at(
          111,
          -117 + 11 * dig,
          k.line('M0-75V80', 'wood', 13) +
            k.line('M-23-99H23Q26-66 0-66Q-27-66-29-99Z', 'navy', 11) +
            k.path('M-37 60H37V85Q37 114 0 123Q-36 113-37 84Z', 'steel') +
            k.line('M0 63V100', 'paper', 6),
          { angle: 5 - 2 * dig }
        ),
      })
    );
  }),
  skład: scene('mint', (k, t) => {
    const add = arrive(k, t),
      drizzle = k.swing(t, 2);
    return (
      pot(k, 241, 199, 0.82, 'coral', broth(k, t), null) +
      k.at(115 + 31 * add, 92 + 26 * add, drop(k, 0, 0, 29, 'blue'), { angle: -12 * add }) +
      carrot(k, 235, 84 + 31 * add, 0.51, 19 * drizzle, 2 * drizzle) +
      tomato(k, 361 - 18 * add, 83 + 43 * add, 0.62, -12 * add) +
      k.line('M166 78h28M180 64v28M294 78h28M308 64v28', 'teal', 8) +
      k.steam(209, 180, t, { size: 31 })
    );
  }),
  przejechać: scene(
    'sky',
    (k, t) => {
      const road = k.span(t, 0.04, 0.89);
      return (
        hills(k) +
        k.path('M0 221H480V319H0Z', 'navy') +
        repeat(7, (i) => k.line(k.d`M${i * 69 + 7} 295h39`, 'paper', 7)) +
        both((s) => pin(k, 237 + s * 162, 105, 34, s < 0 ? 'red' : 'blue')) +
        k.line('M119 107H357', 'paper', 7, 0.69) +
        k.at(
          -107 + 753 * road,
          264,
          car(k, 0, 0, 0.68, 'coral') + k.line('M-117-25H-135M-112-47H-153', 'teal', 7)
        )
      );
    },
    0.45
  ),
  motyw: scene(
    'peach',
    (k, t) =>
      panel(k, 240, 175, 382, 259, 'paper', 21) +
      repeat(3, (i) =>
        k.at(
          110 + i * 130,
          163,
          k.line('M-49 57L53 27', 'wood', 8) +
            sprig(k, 38, 33, 16, 6) +
            k.at(
              0,
              0,
              k.oval(0, 1, 36, 32, 'teal') +
                k.oval(15, -24, 24, 24, 'blue') +
                k.oval(22, -30, 6, 6, 'navy') +
                k.path('M35-36L58-25L36-17Z', 'gold') +
                k.path('M10 0Q-25-24-54-9Q-39 24-5 18Z', 'navy') +
                k.line('M-8 29V38M12 27V35', 'wood', 5),
              { angle: 5 * k.swing(t, 2, i / 3) }
            )
        )
      ) +
      k.line(k.pill(239, 174, 117, 201, 23), 'coral', 7, arrive(k, t))
  ),
  spory: scene(
    'butter',
    (k, t) =>
      item(k, t, 'cashbag', 266, 169, 279) +
      coin(k, 90, 278, 36, 12) +
      item(k, t, 'receipt', 398, 156, 132, 7 * k.swing(t)) +
      repeat(4, (i) => coin(k, 109, 245 - 39 * i, 22, -4 * i))
  ),
  krzywda: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bunny', 153, 325, 238, {
        mood: 'cry',
        paws: [
          [-18, -83],
          [16, -86],
        ],
        coat: 'plum',
      }) +
      k.thought(337, 130, 213, 181, heart(k, 0, 0, 57, 'red') + bolt(k, -3, 1, 111, 11, 'paper'), {
        to: [215, 206],
      }) +
      drop(k, 356, 245 + 36 * arrive(k, t), 15, 'blue')
  ),
  ostatecznie: scene('night', (k, t) => {
    const sleep = arrive(k, t);
    return (
      k.moon(410, 59, 25) +
      panel(k, 237, 99, 199, 123, 'navy', 14) +
      panel(k, 237, 98, 177, 98, 'sky', 8) +
      k.path('M220 66L266 98L220 130Z', 'paper') +
      k.at(237, 98, panel(k, 0, 0, 179, 101, '#1d2242', 8), { opacity: sleep }) +
      k.oval(304, 154, 4, 4, 'red') +
      panel(k, 238, 241, 362, 157, 'plum', 51) +
      both((s) => k.at(238 + s * 148, 265, panel(k, 0, 0, 73, 128, 'plum', 28))) +
      place(
        k,
        154,
        202,
        0.72,
        portrait(k, t, 'cat', { mood: sleep > 0.5 ? 'sleep' : 'bored' }),
        16 * sleep
      ) +
      place(
        k,
        316,
        203,
        0.7,
        portrait(k, t, 'pup', { mood: sleep > 0.5 ? 'sleep' : 'bored' }),
        -16 * sleep
      ) +
      k.path('M72 255Q145 232 238 250Q337 233 406 255L422 326H59Z', 'teal') +
      k.line('M84 268Q157 249 238 268Q314 250 394 268', 'cream', 8) +
      item(k, t, 'remote', 227, 281, 92, 64) +
      k.at(0, 0, k.zzz(88, 121, t, { tone: 'cream' }), { opacity: sleep })
    );
  }),
  poparcie: scene('sky', (k, t) => {
    const vote = arrive(k, t);
    return (
      ['cat', 'bear', 'pup', 'mouse']
        .map((kind, i) =>
          friend(k, t, kind, 86 + 103 * i, 317, 155, {
            mood: vote > 0.5 ? 'joy' : 'smile',
            head: -4 + 3 * i,
            look: [i < 2 ? 0.5 : -0.5, -1],
            phase: i * 0.14,
            paws: [
              [-81, -83 - 85 * vote],
              [61, -83],
            ],
          })
        )
        .join('') +
      k.speech(238, 91, 157, 122, item(k, t, 'pizza', 0, 0, 105, -7), { to: [196, 183] }) +
      both((s) => k.check(238 + s * 134, 97, 33, 'leaf', vote))
    );
  }),
  kręcić: scene('peach', (k, t) => {
    const film = k.hold(t, 0.19, 0.35, 0.74, 0.94);
    return (
      theatre(k, t) +
      friend(k, t, 'bunny', 321, 298, 183, { accessory: 'bow', mood: 'talk', look: [-1, 0] }) +
      k.at(
        138,
        162,
        both((s) => k.line(k.d`M0 37L${s * 52} 179`, 'navy', 12)) +
          panel(k, -6, 9, 142, 88, 'navy') +
          k.path('M51-9L109-38V46L51 21Z', 'navy') +
          both((s) =>
            k.at(
              s * 38,
              -52,
              k.oval(0, 0, 36, 36, 'steel') +
                repeat(4, (i) =>
                  k.at(0, 0, k.oval(0, -18, 8, 8, 'navy'), { angle: 90 * i + 720 * t })
                )
            )
          ) +
          k.oval(-45, 9, 12, 12, 'red', film)
      )
    );
  }),
  gorąco: scene(
    'butter',
    (k, t) =>
      k.sun(324, 116, 59, t) +
      friend(k, t, 'cat', 155, 332, 251, { mood: 'sick', head: -6, coat: 'coral' }) +
      drop(k, 87, 149 + 86 * arrive(k, t), 13, 'sky') +
      repeat(3, (i) =>
        k.at(275 + i * 52, 263, k.line('M0 47q-17-23 0-48t0-47', 'orange', 9), {
          angle: 9 * k.swing(t, 3, i / 3),
        })
      )
  ),
  basen: scene(
    'sky',
    (k, t) =>
      panel(k, 236, 205, 398, 220, 'paper', 27) +
      panel(k, 236, 206, 374, 198, 'teal', 21) +
      repeat(3, (i) => k.line(k.d`M57 ${144 + i * 59}h354`, '#fffefa', 5)) +
      repeat(12, (i) =>
        k.oval(74 + 29 * i, 144 + 4 * k.swing(t, 2, i / 6), 9, 7, i % 2 ? 'coral' : 'paper')
      ) +
      both((s) =>
        k.at(126 + 34 * s, 109, k.line('M0 86V-29Q-1-63 23-63Q43-63 43-31', 'navy', 10))
      ) +
      k.line('M92 120H160M92 158H160', 'steel', 8) +
      buoy(k, 331, 244, 0.38, 29 * k.swing(t))
  ),
  pilnować: scene('peach', (k, t) => {
    const peek = arrive(k, t);
    return (
      k.shadow(338, 304, 118) +
      item(k, t, 'oven', 332, 190, 256) +
      k.at(
        332,
        244,
        panel(k, 0, -5, 107, 27, 'steel', 6) +
          k.path(
            k.d`M-49-16Q-58 ${-43 - 25 * peek} 0 ${-46 - 22 * peek}Q56 ${-43 - 28 * peek} 49-16Z`,
            'gold'
          ) +
          k.oval(0, -24, 36, 13, 'glow', 0.63)
      ) +
      friend(k, t, 'pup', 107, 323, 227, {
        mood: peek > 0.5 ? 'wow' : 'think',
        lean: 9 * peek,
        look: [1, 0.62],
        paws: [
          [-58, -76],
          [71, -103],
        ],
      }) +
      k.clock(124, 68, 39, { time: 2 + peek * 0.75 })
    );
  }),
  ocean: scene(
    'sky',
    (k, t) =>
      k.sun(380, 89, 44, t) +
      cloud(k, 91 + 8 * k.swing(t), 69, 0.69) +
      water(k, t, 142, 'blue') +
      ship(k, 222 + 33 * k.swing(t), 202 + 7 * k.swing(t, 3), 0.84, 3 * k.swing(t, 2)) +
      repeat(4, (i) =>
        k.at(
          -27 + i * 142,
          283 + 8 * k.swing(t, 2, i / 4),
          k.line('M-65 0Q-31 31 5 0Q38 28 72 0', '#a2e8ff', 9)
        )
      )
  ),
  włoski: country(
    'sky',
    (k) =>
      panel(k, 0, 0, 242, 158, '#fffefa', 0) +
      panel(k, -81, 0, 81, 158, '#168260', 0) +
      panel(k, 81, 0, 81, 158, 'red', 0),
    (k) => iceCream(k, 365, 236, 160)
  ),
  równy: scene(
    'mint',
    (k, t) =>
      panel(k, 236, 122, 335, 163, 'navy', 18) +
      k.write('2:2', 232, 112, 83, 'paper') +
      both((s) =>
        k.at(
          239 + s * 116,
          260,
          k.path('M-45-34H45V12L0 54L-45 12Z', s < 0 ? 'blue' : 'red') +
            star(k, 0, 0, 23, 'gold', s * 10 * k.swing(t))
        )
      ) +
      k.line('M202 244H271M202 274H271', 'teal', 13)
  ),
  dziewięć: scene(
    'butter',
    (k, t) =>
      k.write('9', 132, 172, 226, 'coral', 24) +
      repeat(9, (i) =>
        star(
          k,
          260 + (i % 3) * 70,
          103 + Math.floor(i / 3) * 75,
          28,
          i === 8 ? 'orange' : 'gold',
          14 * k.swing(t, 2, i / 7)
        )
      )
  ),
  konflikt: scene('lilac', (k, t) => {
    const wind = arrive(k, t);
    return (
      panel(k, 240, 74, 236, 87, 'paper', 18) +
      panel(k, 239, 90, 207, 24, 'navy', 9) +
      k.line('M149 88H325', 'steel', 5) +
      k.oval(329, 56, 6, 6, 'leaf') +
      both((s) =>
        k.at(
          240,
          112,
          k.line(
            k.d`M35 0Q41 ${24 + wind * 24} 67 ${24 + wind * 28}M7 0Q5 48 39 ${55 + wind * 24}`,
            'blue',
            7,
            0.6
          ),
          { sx: s }
        )
      ) +
      friend(k, t, 'cat', 112, 322, 209, {
        mood: 'angry',
        look: [1, 0],
        head: 5 * wind,
        coat: 'blue',
        paws: [
          [-58, -87],
          [87, -107],
        ],
        hold: item(k, t, 'remote', 92, -113, 110, 15),
      }) +
      friend(k, t, 'bear', 366, 322, 206, {
        mood: 'angry',
        look: [-1, 0],
        head: -5 * wind,
        coat: 'coral',
        paws: [
          [-86, -118],
          [64, -76],
        ],
      }) +
      bolt(k, 242, 229, 106, 9 * k.swing(t, 3), 'red')
    );
  }),
  ledwo: scene('dusk', (k, t) => {
    const move = arrive(k, t);
    return (
      cabin(k, 354, 266, 1.08, { glass: 'gold' }) +
      friend(k, t, 'bear', 100 + 86 * move, 322, 211, {
        lean: 22 + 4 * k.swing(t, 2),
        mood: 'pain',
        foot: 12 * k.swing(t, 2),
        head: 11,
      }) +
      drop(k, 111 + 76 * move, 241 + 19 * k.swing(t, 2), 13, 'sky') +
      k.line('M42 281h29M79 299h32M128 291h18', 'paper', 7)
    );
  }),
  honor: scene(
    'mint',
    (k, t) =>
      friend(k, t, 'bear', 170, 324, 269, {
        mood: 'proud',
        coat: 'navy',
        paws: [
          [3, -89],
          [64, -84],
        ],
        hold: heart(k, 0, -94, 32),
      }) +
      shield(k, 349, 187, 172, 'teal', star(k, 0, -4, 40)) +
      sparkles(k, t, 337, 151, 87)
  ),
  szaleć: scene(
    'rose',
    (k, t) => {
      const high = 75 * k.beat(t, 0.05, 0.48) + 69 * k.beat(t, 0.49, 0.94);
      return (
        k.oval(241, 292, 183, 40, 'navy') +
        k.oval(241, 283, 162, 28, 'blue') +
        friend(k, t, 'mouse', 154, 282, 149, {
          mood: 'laugh',
          lift: high,
          foot: 21,
          paws: [
            [-127, -154],
            [115, -153],
          ],
          lean: 8 * k.swing(t, 2),
        }) +
        friend(k, t, 'pup', 329, 280, 174, {
          mood: 'joy',
          lift: 80 - high,
          foot: 27,
          paws: [
            [-127, -165],
            [123, -173],
          ],
          lean: -9 * k.swing(t, 2),
        }) +
        star(k, 239, 62, 27, 'gold', 11 * k.swing(t, 3))
      );
    },
    0.32
  ),
  lider: scene(
    'sky',
    (k, t) =>
      panel(k, 192, 167, 273, 239, 'navy', 20) +
      repeat(3, (i) =>
        k.at(
          176,
          91 + 75 * i,
          panel(k, 0, 0, 217, 58, i === 0 ? 'gold' : 'steel') +
            k.write(String(i + 1), -70, 0, 33, 'navy') +
            k.line('M-32 0H82', 'paper', 7)
        )
      ) +
      trophy(k, 361, 197, 196) +
      k.arrow(367, 49, 287, 88, { tone: 'coral', width: 10, grow: arrive(k, t) })
  ),
  przedstawiciel: scene(
    'peach',
    (k, t) =>
      profile(k, t, 'bear', 108, 116, 62) +
      k.arrow(173, 98, 258, 104, { width: 11, bend: 28, grow: arrive(k, t), tone: 'teal' }) +
      friend(k, t, 'pup', 342, 320, 235, {
        coat: 'navy',
        mood: 'talk',
        look: [-1, 0],
        paws: [
          [-96, -103],
          [61, -74],
        ],
      }) +
      item(k, t, 'briefcase', 222, 257, 148, -6) +
      item(k, t, 'idCard', 101, 250, 109, 8)
  ),
  przeznaczenie: scene('dusk', (k, t) => {
    const meet = arrive(k, t);
    return (
      k.line('M26 109Q121 69 243 231Q338 109 458 137', 'paper', 8) +
      friend(k, t, 'cat', 72 + 89 * meet, 306, 152, {
        mood: 'smile',
        look: [1, 0],
        foot: 12 * k.swing(t, 4),
      }) +
      friend(k, t, 'bear', 398 - 91 * meet, 316, 159, {
        mood: 'smile',
        look: [-1, 0],
        foot: -11 * k.swing(t, 4),
      }) +
      heart(k, 234, 140, 51 * meet) +
      sparkles(k, t, 242, 127, 71)
    );
  }),
  atmosfera: scene(
    'night',
    (k, t) =>
      seat(k, 161, 319, 197, 'plum') +
      k.table(343, 322, 181, 109) +
      candle(k, 328, 206, 0.68, t, 1, 'teal') +
      k.note(144, 71 + 6 * k.swing(t, 2), 33, 'gold', true) +
      k.note(220, 95, 21, 'pink') +
      k.oval(245, 182, 189, 147, 'glow', 0.15 + 0.07 * k.swing(t, 3))
  ),
  kategoria: scene('sky', (k, t) => {
    const point = arrive(k, t);
    return (
      item(k, t, 'idCard', 142, 165, 203, -7) +
      panel(k, 367, 169, 152, 229, 'paper', 11) +
      car(k, 365, 144, 0.45, 'blue') +
      item(k, t, 'bike', 366, 228, 124) +
      k.line(k.pill(365, 116, 139, 92, 9), 'teal', 7, point) +
      k.arrow(237, 150, 300, 116, { grow: point, width: 9, tone: 'coral' })
    );
  }),
  kurczak: scene('butter', (k, t) => roast(k) + k.steam(239, 111, t, { size: 56 })),
  lekko: scene('mint', (k, t) => {
    const peek = 0.15 + 0.36 * arrive(k, t);
    return (
      k.door(231, 308, 265, {
        open: peek,
        tone: 'teal',
        inside: place(k, 29, -107, 0.54, portrait(k, t, 'cat', { mood: 'wonder' })),
      }) + k.arrow(403, 163, 325, 163, { tone: 'coral', width: 10, grow: arrive(k, t) })
    );
  }),
  żal: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bear', 148, 326, 231, { mood: 'cry', head: 4 * k.swing(t, 2), look: [1, 0] }) +
      k.thought(328, 111, 205, 147, place(k, 0, 0, 0.62, portrait(k, t, 'pup', { mood: 'calm' })), {
        to: [200, 182],
      }) +
      heart(k, 323, 259, 44, 'red') +
      drop(k, 352, 290 + 23 * arrive(k, t), 11, 'blue')
  ),
  prowadzenie: scene(
    'mint',
    (k, t) =>
      k.path('M-8 192H486V360H-8Z', 'coral') +
      k.line('M-1 214H481M-1 262H481M-1 334H481', 'paper', 7) +
      runner(k, t, 'mouse', 101, 253, 141, 'wow') +
      runner(k, t, 'pup', 307 + 52 * arrive(k, t), 321, 225, 'joy') +
      k.arrow(171, 96, 287, 100, { width: 11, tone: 'teal', grow: arrive(k, t) })
  ),
  zajrzeć: scene('butter', (k, t) => {
    const open = arrive(k, t);
    return (
      panel(k, 239, 178, 286, 283, 'navy') +
      k.at(233, 167, portrait(k, t, 'cat', { mood: 'wonder', look: [k.swing(t), 0] }), {
        angle: 11,
      }) +
      both((s) =>
        k.at(
          240 + s * (74 + 42 * open),
          178,
          panel(k, 0, 0, 145, 288, 'wood', 9) +
            panel(k, 0, 1, 121, 262, '#dca366', 9) +
            k.oval(-45 * s, 48, 13, 13, 'gold')
        )
      )
    );
  }),
  plemię: scene(
    'mint',
    (k, t) =>
      hills(k) +
      tree(k, 73, 230, 0.72, 5 * k.swing(t)) +
      tree(k, 411, 255, 0.92, 5 * k.swing(t)) +
      cabin(k, 234, 203, 0.89) +
      crowd(k, t, 239, 311, 428, ['cat', 'bear', 'pup', 'bunny']) +
      fire(k, 230, 328, 0.43, t)
  ),
  brzuch: scene('peach', (k, t) => {
    const breath = k.swing(t, 3);
    return (
      friend(k, t, 'bear', 206, 340, 324, {
        mood: 'pain',
        coat: 'teal',
        paws: [
          [-44 + 3 * breath, -62],
          [44 - 3 * breath, -62],
        ],
        chest:
          k.path('M-55-93Q0-106 55-93L58-49Q47-14 1-15Q-45-14-58-47Z', 'wood') +
          k.oval(0, -61, 49 + 2 * breath, 42 + 3 * breath, 'cream') +
          k.line('M-3-61Q0-54 4-61', 'wood', 5) +
          k.line('M-52-96Q0-109 52-96', 'teal', 12),
      }) +
      k.arrow(403, 178, 289, 262, {
        tone: 'coral',
        bend: -15,
        width: 13,
        grow: 0.86 + 0.12 * breath,
      })
    );
  }),
  terapia: scene('mint', (k, t) => {
    const stretch = arrive(k, t);
    return (
      medic(k, t, 109, 312, 225, {
        kind: 'bear',
        look: [1, 0],
        paws: [
          [-46, -78],
          [48, -78],
        ],
        hold: noteCard(k, 0, -83, 85, 'cream', 6, k.check(27, 31, 16, 'leaf', stretch)),
      }) +
      k.oval(332, 274, 112, 42, 'teal') +
      friend(k, t, 'cat', 332, 298, 241, {
        mood: stretch > 0.56 ? 'proud' : 'smile',
        paws: [
          [-54 - 42 * stretch, -91 - 26 * stretch],
          [54 + 42 * stretch, -91 - 26 * stretch],
        ],
        hold: k.at(
          0,
          -91 - 26 * stretch,
          k.line(
            k.d`M${-51 - 42 * stretch} 0Q0 ${32 - 28 * stretch} ${51 + 42 * stretch} 0`,
            'plum',
            13
          ) + both((s) => panel(k, s * (54 + 42 * stretch), 0, 17, 51, 'navy', 8))
        ),
      }) +
      heart(k, 208, 74, 21 * stretch, 'red')
    );
  }),
  pogrzeb: scene(
    'dusk',
    (k, t) =>
      k.shadow(233, 313, 173) +
      k.at(
        225,
        172,
        k.line(k.disc(0, 0, 102), 'pine', 49) +
          repeat(12, (i) =>
            k.at(0, 0, bloom(k, 0, -103, 25, i % 2 ? 'paper' : 'pink', 4 * i), { angle: i * 30 })
          ) +
          k.path('M-45 104L-65 167L0 150L36 167L47 106Z', 'navy') +
          k.line('M0-51V54M-33-23H33', 'gold', 15)
      ) +
      candle(k, 374, 297, 0.54, t, 1, 'wine')
  ),
  federalny: scene(
    'sky',
    (k, t) =>
      hall(k, 237, 196, 196, star(k, 0, 0, 25), 'navy') +
      k.line('M241 201V235M97 240H383M97 240v14M239 240v14M383 240v14', 'blue', 8) +
      repeat(3, (i) => tinyHouse(k, 97 + i * 142, 283, 88, ['coral', 'teal', 'plum'][i])) +
      k.sparkle(272, 53, 19 * arrive(k, t))
  ),
  techniczny: scene(
    'mint',
    (k, t) =>
      car(k, 186, 258, 1.12, 'blue') +
      item(k, t, 'gear', 333, 134, 172) +
      magnifier(k, 309, 212, 59, -17)
  ),
  uczestniczyć: scene(
    'sky',
    (k, t) =>
      k.phone(145, 183, 286, {
        angle: -9,
        screen: profile(k, t, 'mouse', 0, -46, 47) + speechDots(k, t, 0, 46, 0.79),
      }) +
      friend(k, t, 'pup', 342, 316, 238, {
        look: [-1, 0],
        mood: 'talk',
        paws: [
          [-82, -129],
          [66, -76],
        ],
      }) +
      k.speech(310, 73, 141, 93, k.check(0, 0, 33, 'leaf', arrive(k, t)), { to: [318, 146] })
  ),
  wieża: scene(
    'sky',
    (k, t) =>
      cloud(k, 104 + 19 * k.swing(t), 68, 0.89) +
      hills(k) +
      tinyHouse(k, 92, 269, 133) +
      tinyHouse(k, 389, 257, 119, 'teal') +
      panel(k, 238, 198, 122, 219, 'cream', 6) +
      k.path('M154 102L238 17L320 102Z', 'coral') +
      k.clock(238, 149, 43, { time: 2.5, tone: 'navy' }) +
      repeat(3, (i) => panel(k, 204 + 34 * i, 239, 22, 55, 'teal', 9)) +
      panel(k, 238, 301, 143, 23, 'wood', 6) +
      k.arrow(392, 95, 305, 124, { width: 9, grow: arrive(k, t), tone: 'coral' })
  ),
  łeb: scene('butter', (k, t) => {
    const sleepy = k.swing(t, 2);
    return (
      k.shadow(237, 291, 193) +
      k.line(k.d`M339 228Q395 228 412 ${158 - 17 * sleepy}`, 'wood', 27) +
      k.oval(412, 158 - 17 * sleepy, 15, 19, 'cream') +
      k.oval(287, 216, 105, 66 + 4 * sleepy, '#df9f55') +
      k.oval(287, 215, 102, 64 + 4 * sleepy, 'cream') +
      k.oval(324, 195, 43, 32, 'wood') +
      k.oval(355, 254, 39, 26, 'cream') +
      k.line('M355 264l-3 9M370 261l-3 9', '#ba824a', 4) +
      item(k, t, 'shoe', 181, 257, 220, 1, 'navy') +
      k.oval(267, 259, 34, 21, 'cream') +
      k.line('M251 265l-1 8M263 268l-1 8', '#ba824a', 4) +
      place(
        k,
        167,
        158 + 2 * sleepy,
        0.98,
        portrait(k, t, 'pup', { mood: 'calm' }),
        -10 + 2 * sleepy
      ) +
      k.arrow(354, 71, 249, 108, { tone: 'coral', width: 11, grow: arrive(k, t) })
    );
  }),
  lud: scene(
    'mint',
    (k, t) =>
      tinyHouse(k, 81, 138, 128, 'coral') +
      tinyHouse(k, 394, 138, 125, 'teal') +
      k.note(239, 92 + 8 * k.swing(t, 2), 45, 'plum', true) +
      crowd(k, t, 239, 325, 427, ['fox', 'bear', 'pup', 'cat'])
  ),
  przygotowanie: scene('peach', (k, t) => {
    const pack = arrive(k, t);
    return (
      k.shadow(222, 304, 193) +
      k.line('M126 93V55H199V93', 'navy', 11) +
      panel(k, 164, 157, 225, 171, 'blue', 29) +
      panel(k, 164, 156, 201, 146, 'sky', 22) +
      panel(k, 167, 170, 171, 87, 'paper', 15) +
      k.line('M90 144H244', 'teal', 6) +
      k.path('M53 210H275L329 267H101Z', 'navy') +
      panel(k, 137, 226, 137, 46, 'teal', 12) +
      panel(k, 145, 250, 146, 38, 'coral', 9) +
      k.line('M92 221H148M96 246H186', 'paper', 6, 0.73) +
      item(k, t, 'charger', 350 - 111 * pack, 91 + 140 * pack, 103, -14 + 19 * pack) +
      panel(k, 190, 279, 278, 54, 'blue', 14) +
      panel(k, 191, 281, 67, 21, 'navy', 7) +
      both((s) => panel(k, 190 + 97 * s, 279, 17, 53, 'gold', 4)) +
      noteCard(k, 390, 219, 105, 'paper', 12) +
      k.check(417, 104, 26, 'leaf', pack)
    );
  }),
  uruchomić: scene('lilac', (k, t) => {
    const click = arrive(k, t);
    return (
      item(k, t, 'laptop', 223, 177, 349) +
      k.oval(226, 156, 59, 59, click > 0.6 ? 'leaf' : 'steel') +
      k.line('M210 130A34 34 0 1 0 242 130M226 115V147', 'paper', 9) +
      item(k, t, 'pointer', 342 - 68 * click, 269 - 65 * click, 104, -4)
    );
  }),
  cecha: scene('butter', (k, t) => {
    const focus = arrive(k, t);
    return (
      friend(k, t, 'cat', 139, 314, 260, { look: [1, -1], head: 3 * k.swing(t) }) +
      k.line('M154 96L273 67M157 113L277 196', 'coral', 5, 0.66) +
      k.oval(330, 145, 84, 86, 'orange') +
      k.path(
        'M266 105Q288 205 310 64Z M311 64Q333 203 348 65Z M355 68Q379 211 398 96Z',
        '#ac5024'
      ) +
      k.line('M389 204L438 263', 'wood', 26) +
      k.line(k.disc(330, 145, 89), 'navy', 13) +
      k.line('M270 114Q284 88 311 83', 'paper', 8, 0.69) +
      k.at(138, 106, k.line(k.disc(0, 0, 30), 'coral', 6), { opacity: 0.52 + 0.48 * focus })
    );
  }),
  morski: scene(
    'sky',
    (k, t) =>
      cloud(k, 106, 65, 0.76) +
      water(k, t, 162) +
      boat(k, 146, 224 + 5 * k.swing(t, 3), 1.23, 7 * k.swing(t, 2)) +
      buoy(k, 351, 219 + 11 * k.swing(t), 0.74, 15 * k.swing(t))
  ),
  pałac: scene(
    'mint',
    (k, t) =>
      hills(k) +
      both((s) =>
        k.at(
          239 + 132 * s,
          273,
          panel(k, 0, -87, 151, 177, 'cream', 6) +
            k.path('M-86-143L0-213L86-143Z', 'blue') +
            repeat(6, (i) =>
              panel(k, -43 + (i % 3) * 43, -96 + Math.floor(i / 3) * 56, 22, 39, 'teal', 4)
            )
        )
      ) +
      hall(k, 240, 279, 218, crown(k, 0, -2, 67), 'blue') +
      both((s) => flower(k, t, 242 + s * 144, 335, 91, 'pink', 16 * s))
  ),
  poczta: scene(
    'sky',
    (k, t) =>
      station(k, 188, 202, 252) +
      item(k, t, 'postbox', 364, 229, 155) +
      k.at(348, 107, envelope(k, 0, 0, 109), { angle: 8 * k.swing(t) })
  ),
  smak: scene('peach', (k, t) => {
    const like = arrive(k, t);
    return (
      friend(k, t, 'cat', 178, 364, 299, {
        mood: like > 0.5 ? 'joy' : 'wonder',
        look: [1, 1],
        paws: [
          [-62, -71],
          [96, -90 - 44 * like],
        ],
      }) +
      iceCream(k, 341 - 63 * like, 229 - 14 * like, 154, 14 - 24 * like) +
      heart(k, 337, 71, 34 * like)
    );
  }),
  baba: scene('mint', (k, t) => bigCake(k, t) + k.sparkle(327, 118, 20 * arrive(k, t))),
  cichy: scene(
    'night',
    (k, t) =>
      k.moon(341, 83, 36) +
      place(k, 166, 185, 1.24, portrait(k, t, 'cat', { mood: 'sleep' }), -9) +
      k.path('M0 227Q199 206 480 284V360H0Z', 'teal') +
      k.zzz(203, 112, t, { tone: 'sky', size: 24 }) +
      item(k, t, 'sound', 364, 215, 112) +
      k.line('M320 260L407 167', 'coral', 9)
  ),
  ulec: scene('peach', (k, t) => {
    const give = arrive(k, t);
    return (
      friend(k, t, 'bear', 147, 317, 221, {
        look: [1, 1],
        lean: 8 * give,
        mood: give > 0.55 ? 'joy' : 'think',
        paws: [
          [-61, -68],
          [97, -75 - 21 * give],
        ],
      }) +
      donut(k, 351 - 111 * give, 236, 132, -19 * give) +
      k.speech(
        322,
        85,
        146,
        108,
        give > 0.61 ? k.check(0, 0, 34, 'leaf') : k.cross(0, 0, 29, 'red'),
        { to: [212, 148] }
      )
    );
  }),
  filmowy: scene('dusk', (k, t) => {
    const smile = arrive(k, t);
    return (
      tape(
        k,
        238,
        177,
        407,
        291,
        panel(k, 0, 0, 385, 214, 'plum', 4) +
          k.path('M-181-107L-72-107L50 107H-116ZM93-107H170L90 107H-14Z', 'glow', 0.58) +
          k.path('M-98 107Q-83 43-12 44Q56 42 79 107Z', 'navy') +
          k.path('M-49 61H25L-10 103Z', 'paper') +
          place(
            k,
            -12,
            -14,
            0.88,
            portrait(k, t, 'pup', { mood: smile > 0.55 ? 'laugh' : 'smile' }),
            -6 * smile
          ) +
          k.at(
            -11,
            68,
            k.path('M0 0Q-48-34-43 0Q-45 33 0 0Q43 30 43-3Q37-34 0 0Z', 'red') +
              k.oval(0, 0, 10, 10, 'coral')
          ) +
          k.sparkle(100, -53, 18 * smile) +
          k.sparkle(-141, 15, 22 * smile)
      ) + item(k, t, 'film', 388, 270, 120, 8)
    );
  }),
  festiwal: scene('night', (k, t) => {
    const play = k.swing(t, 3);
    return (
      theatre(k, t) +
      k.line('M70 230H422', 'gold', 10) +
      friend(k, t, 'cat', 205, 232, 184, {
        mood: 'talk',
        coat: 'plum',
        head: 5 * play,
        foot: 10 * play,
        paws: [
          [-83, -121 - 32 * play],
          [82, -127],
        ],
        hold: mic(k, 74, -139, 79, -19),
      }) +
      k.note(338, 117 + 10 * play, 38, 'gold', true) +
      k.note(111, 131 - 10 * play, 21, 'cream') +
      crowd(k, t, 239, 343, 376, ['pup', 'bear', 'mouse', 'fox'])
    );
  }),
  późny: scene(
    'night',
    (k, t) =>
      k.moon(346, 71, 33) +
      k.clock(150, 145, 105, { time: 11.5, tone: 'plum' }) +
      item(k, t, 'tram', 323 + 21 * k.swing(t), 237, 231) +
      k.write('23:30', 126, 299, 39, 'paper')
  ),
  wyraz: scene('mint', (k, t) => {
    const bill = arrive(k, t);
    return (
      k.path('M28 364Q49 246 171 240Q284 241 309 364Z', 'teal') +
      k.line('M107 294Q168 340 234 294', 'cream', 15) +
      place(
        k,
        171,
        174,
        1.34,
        portrait(k, t, 'bear', {
          mood: bill > 0.48 ? 'wow' : 'think',
          look: [1, 0.48],
          accessory: 'glasses',
        }),
        -5 * bill
      ) +
      k.line(k.d`M249 332Q292 341 311 ${297 - 28 * bill}`, 'teal', 41) +
      k.at(357, 246 - 32 * bill, item(k, t, 'receipt', 0, 0, 186), {
        angle: 7 + 4 * k.swing(t, 2),
      }) +
      k.oval(311, 297 - 28 * bill, 25, 24, 'wood') +
      k.line(k.d`M304 ${304 - 28 * bill}l-1 10M316 ${304 - 28 * bill}l-1 10`, '#87422a', 3) +
      k.exclaim(350, 73, 35 * bill, 'red')
    );
  }),
  port: scene(
    'sky',
    (k, t) =>
      cloud(k, 142 + 11 * k.swing(t), 77, 0.78) +
      k.line('M318 241V57H444M318 123L382 58', 'orange', 19) +
      k.line('M420 65V125', 'navy', 6) +
      panel(k, 418, 137, 80, 40, 'teal', 5) +
      water(k, t, 233) +
      ship(k, 196 + 24 * k.swing(t), 248, 1.11, 4 * k.swing(t, 2))
  ),
  dziki: scene(
    'mint',
    (k, t) =>
      hills(k) +
      both((s) => fir(k, 239 + s * 148, 287, 1.03, false)) +
      friend(k, t, 'cat', 229, 301, 179, { mood: 'angry', head: 6 * k.swing(t), coat: 'pine' }) +
      repeat(5, (i) => sprig(k, 97 + i * 77, 341, 39 + 5 * k.swing(t, 2, i / 5), 11 * i - 25))
  ),
  przemyśleć: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'bear', 118, 317, 230, {
        mood: 'think',
        head: 6 * k.swing(t),
        look: [1, -1],
        paws: [
          [-61, -74],
          [33, -148],
        ],
      }) +
      k.thought(
        321,
        120,
        227,
        175,
        noteCard(k, 0, 0, 92, 'paper', -9) + item(k, t, 'pen', 58, 11, 101, 28),
        { to: [185, 169] }
      ) +
      k.question(347, 268, 35, 'plum')
  ),
  zegarek: scene(
    'sky',
    (k, t) =>
      k.shadow(223, 324, 113) +
      k.at(
        235,
        174,
        k.watch(0, 0, 70, {
          strap: 'teal',
          tone: 'gold',
          time: 4.2 + 0.15 * k.swing(t),
          angle: -27,
        })
      ) +
      k.sparkle(281, 121, 19 * arrive(k, t))
  ),
  muzyczny: scene(
    'butter',
    (k, t) =>
      k.shadow(202, 290, 157) +
      item(k, t, 'headphones', 189, 175, 268, -8) +
      k.note(337, 124 + 12 * k.swing(t, 2), 58, 'plum', true) +
      k.note(385, 221 + 7 * k.swing(t, 3), 28, 'coral')
  ),
  niedaleko: scene(
    'sky',
    (k, t) =>
      tinyHouse(k, 118, 198, 155, 'coral') +
      item(k, t, 'shop', 333, 188, 177) +
      k.arrow(180, 301, 293, 301, { tone: 'teal', width: 12, grow: arrive(k, t) }) +
      k.clock(236, 79, 46, { time: 0.05, tone: 'coral' })
  ),
};
