import { card, drop, eye, leaf, repeat, both, sparkle, daisy } from './common.mjs';
import { car, hills, water, tree } from './scenery.mjs';
import { bottle } from './waste.mjs';
import { visitor } from './birds.mjs';
import { stone } from './outdoors.mjs';
import { sprout } from './plants.mjs';
import { umbrella } from './sky.mjs';

export function earth(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.oval(0, 0, 117, 117, 'blue') +
      k.oval(-4, -5, 110, 110, 'sky') +
      k.path(
        'M-100-38Q-76-96-25-103L-29-79L-59-62L-52-43L-19-37L-14-13L-45-4L-64 19L-86 10Z',
        'leaf'
      ) +
      k.path('M-54 16L-30 6L1 28L-20 59L-26 94L-45 75L-44 48L-69 31Z', 'pine') +
      k.path('M0-62L28-75L39-96Q76-79 97-40L63-32L77-4L47-18L42-39L23-27L0-33Z', 'leaf') +
      k.path('M20-18L46-6L80 34L56 58L39 84L23 50L26 27L-8 15Z', 'leaf') +
      k.line('M-84-50Q-63-87-21-93', '#d8ffd2', 8, 0.76),
    { scale, angle: 7 * k.swing(t) }
  );
}

export function chimney(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path('M-43 0L-34-157H34L48 0Z', 'coral') +
      repeat(5, (i) =>
        k.at(0, -17 - 29 * i, k.line('M-35 0h71M1 0v-22', '#9a3931', 4), { sx: i % 2 ? 1 : -1 })
      ) +
      k.path(k.pill(0, -151, 97, 30, 7), 'wine') +
      k.oval(0, -164, 44, 9, 'navy') +
      repeat(4, (i) => {
        const u = (t * 2 + i / 4) % 1;
        return k.puff(102 * u * u, -172 - 124 * u, 41 + 21 * u, u, { tone: '#6c6582' });
      }),
    { scale }
  );
}

function factory(k, t) {
  return (
    hills(k, '#789695', '#637e73') +
    chimney(k, 180, 185, 0.51, t) +
    chimney(k, 230, 184, 0.63, t) +
    k.path('M87 244V150L145 124V151L201 125V149L269 137V242Z', 'steel') +
    repeat(4, (i) => k.path(k.pill(114 + 42 * i, 177, 28, 25, 3), 'navy')) +
    water(k, t, 207, 'teal') +
    k.path(
      'M-3 241Q56 185 157 226Q202 257 325 234Q400 240 465 297Q286 351 165 294Q87 312-3 299Z',
      '#465564'
    ) +
    bottle(k, 298, 277 + 7 * k.swing(t, 2), 0.49, 71 - 4 * k.swing(t, 2)) +
    k.oval(111, 321, 42, 8, 'navy') +
    k.oval(404, 225, 47, 8, '#465564') +
    k.line('M507 160H404Q372 160 372 196', 'steel', 47) +
    k.line('M344 195h57', 'navy', 16) +
    k.line('M373 204V242', '#51456b', 29) +
    k.oval(377, 244, 54, 10, '#51456b') +
    k.oval(399, 233 + 4 * k.swing(t, 4), 9, 7, '#6f617e')
  );
}

// The last dinosaur fades into its fossil. Both silhouettes use the same feet,
// spine and skull positions so that the transition preserves the animal's shape.
function fossil(k, t) {
  const gone = k.hold(t, 0.28, 0.62, 0.79, 0.99);
  const shadow = '#3a345b';
  const foot = (x, y, tone) =>
    k.at(
      x,
      y,
      k.path('M-16-67Q-13-94 16-70Q10-29 19-17Q33-13 30 0H-19Z', tone) +
        k.line('M9-9V-3M20-8v4', '#e4e797', 4)
    );
  const leg = (x, y, tone) =>
    k.at(
      x,
      y,
      k.line('M0-87L-7-49L0-10H21', tone, 12) +
        k.oval(0, -83, 15, 12, tone) +
        k.oval(-7, -47, 10, 9, tone) +
        k.line('M5-5v4M16-5v4M25-6v4', tone, 6)
    );
  const spine = 'M35 145C72 175 103 184 144 161Q188 126 237 148C296 170 289 109 339 80';
  const skin =
    'M33 140Q94 182 139 143C182 103 221 116 256 128C284 139 290 73 334 52L353 92C320 131 331 203 261 238C207 268 141 245 126 196Q70 200 33 140Z';
  const life =
    foot(177, 285, 'pine') +
    foot(262, 285, 'pine') +
    k.path(skin, 'leaf') +
    k.path(
      'M119 193Q161 213 214 210C304 202 286 136 342 76Q317 145 304 196C262 264 149 274 119 193Z',
      '#c6df7b'
    ) +
    foot(145, 296, 'leaf') +
    foot(225, 298, 'leaf') +
    k.oval(363, 79, 63, 42, 'leaf') +
    k.oval(395, 96, 44, 28, '#b5d86e') +
    eye(k, 359, 73, 17, k.beat(t, 0.13, 0.19), 3) +
    k.oval(338, 91, 11, 6, '#ffb998') +
    k.oval(421, 88, 5, 4, 'pine') +
    k.line('M378 100Q398 115 423 104', '#28493b', 4.5) +
    k.line('M171 151Q200 134 222 143', '#cff4a7', 7) +
    k.line('M175 178v.1M212 167v.1M247 175v.1', '#33825d', 16);
  const teeth = repeat(5, (i) => k.at(364 + i * 14, 94, k.path('M-5-3L0 8L5-3Z', 'paper')));
  const bones =
    leg(175, 284, '#d7ad94') +
    leg(265, 284, '#d7ad94') +
    k.line(
      'M133 158Q130 204 165 214Q208 229 242 205L252 157M240 157L265 201L232 212M176 154L175 202L147 210',
      '#c99c84',
      10
    ) +
    k.line(spine, '#ecbc91', 10) +
    [
      [55, 158],
      [76, 168],
      [98, 173],
      [121, 171],
      [143, 161],
      [165, 148],
      [188, 141],
      [213, 142],
      [237, 148],
      [258, 151],
      [278, 148],
      [295, 136],
      [308, 118],
      [322, 98],
    ]
      .map(([x, y], i) =>
        k.at(x, y, k.path(k.pill(0, 0, i < 4 ? 10 : 16, i < 4 ? 15 : 24, 5), 'cream'), {
          angle: i < 3 ? 26 : i < 7 ? -24 : i < 10 ? 11 : -48,
        })
      )
      .join('') +
    repeat(6, (i) =>
      k.at(142 + 21 * i, 147 + 0.006 * (i * 21 - 46) ** 2, k.line('M0 0Q-16 29 1 57', 'paper', 9), {
        sy: 1.04 - 0.034 * (i - 2.5) ** 2,
        angle: 8 * (i - 2.5),
      })
    ) +
    leg(145, 296, 'cream') +
    leg(226, 298, 'cream') +
    k.path('M316 67Q336 22 383 43L403 61Q438 59 444 91Q426 101 365 90L350 104L326 95Z', 'paper') +
    teeth +
    k.path('M335 97Q376 112 435 102Q411 133 353 117Z', 'cream') +
    k.oval(357, 70, 17, 18, shadow) +
    k.oval(418, 79, 8, 6, shadow) +
    k.line('M379 61l7 14L395 70', shadow, 6);
  const meteor = k.span(t, 0.11, 0.41);
  return (
    k.path('M0 0H480V360H0Z', '#3f4069', gone) +
    k.at(0, 0, k.line('M33 41v1M177 83v1M235 55v1M416 29v1M94 111v1M398 216v1', '#ffefc7', 5), {
      opacity: gone,
    }) +
    k.path('M0 227L88 191L153 230L257 219L382 181L480 209V360H0Z', '#494268', 0.45) +
    k.path('M0 280Q219 245 480 279V360H0Z', '#5c547c') +
    k.shadow(236, 301, 205) +
    k.at(0, 0, life, { opacity: 1 - gone }) +
    k.at(0, 0, bones, { opacity: gone }) +
    k.at(
      195 - 92 * meteor,
      8 + 107 * meteor,
      k.path('M0 0Q6-29 55-62L13-6Z', 'gold') +
        k.oval(0, 0, 14, 14, 'coral') +
        k.oval(-4, -4, 7, 5, '#fff5b4'),
      { opacity: k.beat(meteor, 0, 1) }
    ) +
    repeat(4, (i) =>
      k.puff(139 + i * 57, 170 + 42 * (i % 2), 38, k.span(t, 0.29 + i * 0.04, 0.54 + i * 0.04))
    )
  );
}

function turbine(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path('M-12 0L-5-134H5L13 0Z', '#7397b7') +
      k.path('M-12 0L-5-134H0V0Z', 'paper') +
      repeat(3, (i) =>
        k.at(
          0,
          -132,
          k.path('M-7 0Q-24-50 1-112L12-28L5 0Z', '#6993ba') +
            k.path('M-7 0Q-24-50 1-112L2-28L-1 0Z', 'paper') +
            k.line('M0-83V-97', 'coral', 6),
          { angle: 120 * i + 360 * t }
        )
      ) +
      k.oval(0, -132, 13, 13, 'navy') +
      k.oval(-3, -135, 6, 6, 'steel'),
    { scale }
  );
}

function poison(k, x, y, scale = 1) {
  return k.at(
    x,
    y,
    k.path(k.pill(0, 0, 147, 197, 15), 'plum') +
      k.path(k.pill(0, -93, 160, 20, 5), 'navy') +
      k.path(k.pill(0, 93, 160, 20, 5), 'navy') +
      k.path('M-66 23L0-73L66 23L0 75Z', 'gold') +
      k.oval(0, -2, 32, 28, 'paper') +
      k.path(k.pill(0, 23, 38, 21, 5), 'paper') +
      both((s) => k.oval(13 * s, -1, 9, 10, 'navy')) +
      k.line('M-7 22v8M6 22v8', 'navy', 3.3),
    { scale }
  );
}

export const green = {
  środowisko: card(
    'mint',
    (k, t) =>
      earth(k, 240, 184, 1.05, t) +
      tree(k, 218, 87, 0.3, 5 * k.swing(t)) +
      leaf(k, 144, 234, 219 + 5 * k.swing(t), 1.3) +
      leaf(k, 150, 235, 172, 1.4) +
      leaf(k, 342, 229, -34, 1.34) +
      leaf(k, 331, 234, 25, 1.4) +
      sparkle(k, 311, 88, t),
    0.25,
    5000,
    0
  ),
  zanieczyszczenie: card('sky', factory, 0.34, 5200, 0),
  spaliny: card(
    'sky',
    (k, t) =>
      k.shadow(297, 297, 144) +
      car(k, 291 + 26 * k.swing(t), 290, 1.03, 'coral') +
      repeat(6, (i) => {
        const u = (t * 2 + i / 6) % 1;
        return k.puff(159 + 26 * k.swing(t) - 146 * u, 254 - 91 * u * u, 23 + 41 * u, u, {
          tone: '#69697b',
        });
      }),
    0.35
  ),
  komin: card(
    'sky',
    (k, t) =>
      chimney(k, 196, 289, 1.02, t) +
      k.path('M-12 273L242 216L486 292V360H-10Z', 'red') +
      repeat(3, (i) => k.at(0, 24 * i, k.line('M-6 273L242 223L486 293', '#ae3934', 8))),
    0.41,
    4900,
    0
  ),
  zużyć: card(
    'lilac',
    (k, t) => {
      const used = k.hold(t, 0.09, 0.75, 0.86, 0.97);
      return (
        k.shadow(236, 270, 173) +
        k.path(k.pill(403, 172, 44, 60, 8), 'steel') +
        k.solid(k.pill(226, 171, 332, 169, 22), 'navy', 9) +
        k.path(k.pill(223, 170, 295, 135, 13), '#34273f') +
        repeat(5, (i) =>
          k.path(
            k.pill(113 + i * 55, 170, 42, 111, 8),
            i === 0 ? 'coral' : 'leaf',
            1 - k.ramp(used, 0.79 - i * 0.19, 0.98 - i * 0.19)
          )
        ) +
        k.path('M231 114L191 182H221L211 229L261 159H229Z', 'gold')
      );
    },
    0.56
  ),
  marnować: card(
    'sky',
    (k, t) =>
      k.path('M97 66H217Q285 66 285 132V149H208V128L97 126Z', 'steel') +
      k.line('M106 78H217Q267 78 271 112', '#fffdfa', 8) +
      k.line('M152 71V49M107 48H193', 'navy', 16) +
      k.path(k.pill(247, 141, 94, 23, 7), 'navy') +
      k.oval(244, 297, 138, 39, 'steel') +
      k.oval(244, 294, 88, 23, 'navy') +
      k.line('M247 155V290', '#68bede', 35) +
      repeat(4, (i) => {
        const flow = (t * 3 + i / 4) % 1;
        return k.oval(
          241 + 4 * k.swing(t, 3, i / 4),
          162 + 121 * flow,
          4,
          11,
          '#ccffff',
          0.76 * k.hold(flow, 0, 0.13, 0.85, 1)
        );
      }) +
      k.at(359, 226, k.write('!', 0, 0, 66, 'red'), { angle: 6 * k.swing(t, 3) }),
    0.39
  ),
  chronić: card(
    'lilac',
    (k, t) =>
      k.cut('M94 111H358L324 360H55Z', k.rain(t, { count: 44 })) +
      k.shadow(231, 308, 113) +
      k.at(258, 291, sprout(k, t, 95, 3)) +
      umbrella(k, 216, 119, 0.85, 15 + 5 * k.swing(t)),
    0.51
  ),
  ocieplenie: card(
    'peach',
    (k, t) =>
      k.sun(355, 99, 49, t) +
      earth(k, 184, 189, 1.03, t) +
      both((s) => eye(k, 186 + s * 37, 175, 16, k.beat(t, 0.41, 0.5))) +
      k.oval(185, 217, 14, 20, 'navy') +
      repeat(3, (i) => {
        const fall = (t * 2 + i / 3) % 1;
        return drop(
          k,
          270 + i * 21,
          139 + 154 * fall,
          14 * k.hold(fall, 0, 0.11, 0.87, 1),
          9,
          'blue'
        );
      }) +
      k.arrow(375, 295, 375, 185, { tone: 'red', width: 15, grow: 0.72 + 0.25 * k.swing(t) }),
    0.29
  ),
  odnawialny: card(
    'sky',
    (k, t) =>
      k.sun(374, 82, 37, t) +
      hills(k) +
      turbine(k, 155, 292, 1.04, t) +
      turbine(k, 333, 257, 0.65, t) +
      k.path('M255 212H412L435 302H225Z', 'navy') +
      k.line(
        'M265 225H402L418 291H244ZM258 254h154M310 227L307 290M353 227L361 290',
        '#87c4ee',
        5
      ) +
      sparkle(k, 381, 258, t),
    0.43,
    5100,
    0
  ),
  węgiel: card(
    'butter',
    (k, t) =>
      k.shadow(236, 300, 179) +
      stone(k, 208, 235, 1.22, -9, 'navy') +
      stone(k, 312, 263, 0.93, 21, '#37354b') +
      stone(k, 123, 271, 0.82, 13, '#242433') +
      stone(k, 235, 302, 0.94, -5, '#20202d') +
      stone(k, 379, 306, 0.39, -17, '#272339') +
      sparkle(k, 268, 163, t),
    0.27
  ),
  gatunek: card(
    'mint',
    (k, t) =>
      k.line('M0 261Q242 237 480 258', 'wood', 19) +
      ['pigeon', 'sparrow', 'crow']
        .map((species, i) =>
          k.at(
            90 + i * 151,
            245 - Math.max(0, 16 * k.swing(t, 2, i / 3)),
            visitor(k, t, species, k.beat(t, 0.15 + i * 0.18, 0.36 + i * 0.18)),
            { scale: 0.54 }
          )
        )
        .join('') +
      k.at(90 + 302 * k.ramp(t, 0.1, 0.79), 301, k.path('M-13 12L0-12L13 12Z', 'coral'), {
        opacity: k.hold(t, 0.04, 0.1, 0.77, 0.94),
      }),
    0.43,
    5000,
    0
  ),
  wyginąć: card('dusk', fossil, 0.68, 5400, 0),
  szkodliwy: card(
    'peach',
    (k, t) =>
      k.shadow(239, 310, 152) +
      poison(k, 227, 185, 1.21) +
      repeat(4, (i) =>
        k.puff(224 + 37 * k.swing(t, 2, i / 4), 69 - 52 * ((t + i / 4) % 1), 32, (t + i / 4) % 1, {
          tone: '#8db845',
        })
      ) +
      k.burst(224, 175, 130, k.span(t, 0.13, 0.69), { tone: 'red' }),
    0.42
  ),
  szkodzić: card(
    'mint',
    (k, t) => {
      const wilt = k.hold(t, 0.35, 0.61, 0.74, 0.94);
      const bend = 66 * wilt;
      const hue = k.blend('#499f61', '#b69749', wilt);
      const drip = k.span(t, 0.1, 0.37);
      return (
        k.shadow(115, 301, 112) +
        poison(k, 114, 200, 0.96) +
        k.line('M445-18V54H302V83', 'navy', 44) +
        k.line('M438-18V48H296V82', '#7c8da3', 28) +
        k.line('M279 80H325', 'navy', 16) +
        k.oval(301, 300, 120, 23, 'wood') +
        k.line(
          k.d`M297 293Q295 150 301 ${131 + 12 * wilt}Q${309 + bend * 0.6} ${115 + 10 * wilt} ${320 + bend} ${124 + 61 * wilt}`,
          hue,
          10
        ) +
        leaf(k, 301, 238, 215 - 44 * wilt, 1.3, hue) +
        leaf(k, 301, 209, 331 + 66 * wilt, 1.22, hue) +
        leaf(k, 300, 163, 208 - 36 * wilt, 1.04, hue) +
        daisy(
          k,
          321 + bend,
          125 + 61 * wilt,
          1.07,
          k.blend('#fff9dc', '#ca866d', wilt),
          21 + 54 * wilt
        ) +
        drop(k, 304, 94 + 40 * drip * drip, 20 * k.hold(t, 0.04, 0.18, 0.36, 0.43), 0, 'plum') +
        drop(
          k,
          304,
          99 + 73 * k.ramp(t, 0.47, 0.66),
          17 * k.hold(t, 0.37, 0.51, 0.65, 0.71),
          0,
          'plum'
        ) +
        k.oval(300, 299, 45 * wilt, 9 * wilt, 'plum', wilt) +
        k.at(346 + 47 * wilt, 184 + 68 * wilt, k.oval(0, 0, 11, 20, '#db9574'), {
          angle: 76 * wilt,
          opacity: k.beat(t, 0.41, 0.89),
        })
      );
    },
    0.58,
    4500
  ),
};
