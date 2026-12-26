import { story } from '../phrases/stage.mjs';
import { coin } from '../everyday/stage.mjs';
import { cake, chilli, plate } from '../everyday/kitchen.mjs';
import { butterfly } from '../world/insects.mjs';
import { cabin, tree } from './trail.mjs';

/** The first thing leaves its outline behind while the second one takes its place. */
function moreTime(gain) {
  return story(
    gain ? 'mint' : 'peach',
    (s) => {
      const f = s.ramp(s.t, 0.16, 0.71);
      const enter = gain ? f : 1 - f;
      return (
        s.shadow(237, 297, 176) +
        s.item('clock', 151, 175, 209, -7, { tone: 'blue', speed: 2 }) +
        s.at(336, 156 + 94 * (1 - enter), s.item('calendar', 0, 0, 162, 8, { day: 2 }), {
          opacity: (0.23 + 0.76 * enter) * s.hold(s.t, 0, 0.1, 0.84, 1),
        }) +
        s.item(gain ? 'plus' : 'minus', 265, 162, 94) +
        s.item(gain ? 'star' : 'drop', 394, 65, 57 + 9 * s.bob)
      );
    },
    0.56
  );
}

function clockFace(s, x, y, tone = 'teal', hour = 8) {
  return s.item('clock', x, y, 177, 0, { hour, tone, minute: 5 * s.wave });
}

export const pictures = {
  zmienić: story(
    'peach',
    (s) =>
      s.shadow(233, 301, 172) +
      s.item('shirt', 231, 182, 255, 0, { tone: 'blue' }) +
      s.clip(
        s.d`M72 48H${86 + 273 * s.accent}V311H72Z`,
        s.item('shirt', 231, 182, 255, 0, { tone: 'coral' })
      ) +
      s.item('brush', 155 + 230 * s.accent, 153 - 30 * s.bob, 162, -81) +
      s.item('paint', 386, 265, 118),
    0.19
  ),
  zwiększyć: story(
    'mint',
    (s) =>
      s.shadow(240, 295, 202) +
      s.item('alarm', 99, 223, 105, -4) +
      s.item('alarm', 310, 183, 187 + 65 * s.accent, 5, { tone: 'blue' }) +
      s.arrow(78, 128, 201, 52, { tone: 'pine', width: 12, bend: 28 })
  ),
  zmniejszyć: story(
    'sky',
    (s) =>
      s.table(266) +
      s.item('coffee', 121, 181, 209, 0, { tone: 'teal' }) +
      s.item('coffee', 356, 201 + 28 * s.accent, 145 - 40 * s.accent) +
      s.arrow(249, 67, 375, 154, { tone: 'red', bend: 26, width: 13 })
  ),
  skrócić: story(
    'mint',
    (s) =>
      s.path('M0 158Q110 122 248 150Q383 184 480 126V361H0Z', 'leaf') +
      s.line('M64 278Q29 188 85 121C127 58 258 45 342 91Q448 137 408 279', '#86af71', 40) +
      s.line('M64 278Q29 188 85 121C127 58 258 45 342 91Q448 137 408 279', '#fff3c1', 26) +
      tree(s, 185, 225, 0.96) +
      tree(s, 313, 219, 0.82) +
      tree(s, 237, 230, 0.86) +
      s.line('M63 283H417', '#ffe9b7', 34) +
      s.arrow(65, 283, 409, 283, { tone: 'red', width: 10, grow: 0.2 + 0.8 * s.accent }) +
      s.oval(61, 282, 13, 13, 'red') +
      s.line('M411 283V195', 'navy', 6) +
      s.path('M412 194L466 205L412 223Z', 'coral') +
      s.pal('mouse', 'glad', 77 + 233 * s.accent, 285, 121, { pose: 'run', lean: 9 })
  ),
  'pogorszyć się': story(
    'rose',
    (s) =>
      s.item('report', 214, 180, 309, -7) +
      s.line('M137 188l19-9 10 18 9-30 3 35 21-10 5 24 33-38 26 26 14-62', 'wine', 6, s.accent) +
      s.arrow(344, 66, 398, 265, { tone: 'red', width: 12, bend: 27, grow: 0.46 + 0.54 * s.accent })
  ),
  rozwijać: story(
    'sky',
    (s) =>
      s.table(292) +
      s.item('plant', 71, 248, 112) +
      s.item('plant', 191, 221, 167) +
      s.item('plant', 353, 208 - 36 * s.accent, 210 + 75 * s.accent) +
      s.arrow(57, 161, 219, 59, { tone: 'pine', width: 12, bend: 33 }) +
      s.glint(326, 80)
  ),
  powodować: story(
    'peach',
    (s) =>
      s.table(284) +
      s.item('cake', 119, 204, 182) +
      s.item('plus', 111, 67, 75) +
      s.arrow(208, 151, 284, 151, { tone: 'red', width: 9 }) +
      s.repeat(3, (i) =>
        s.pal(['mouse', 'pup', 'cat'][i], 'glad', 303 + 74 * i - 42 * s.accent, 280 - i * 25, 110, {
          pose: 'run',
          side: -1,
          phase: i * 0.07,
        })
      )
  ),
  zniknąć: story(
    'lilac',
    (s) =>
      s.pal('pup', 'oops', 341, 316, 230, { pose: 'quiet', look: -1 }) +
      s.table(270) +
      plate(s, 161, 241, 134) +
      s.at(157, 171, cake(s, 0, 0, 0.76), { opacity: 1 - s.accent, scale: 1 - 0.32 * s.accent }) +
      s.puff(163, 180, 92, s.span(s.t, 0.14, 0.56)) +
      s.at(
        0,
        0,
        s.repeat(6, (i) => s.oval(107 + 25 * i, 231 + 18 * (i % 2), 6, 4, 'wood')) +
          s.item('why', 164, 127, 99, 7 * s.bob) +
          s.oval(315, 185, 5, 4, '#944624') +
          s.oval(306, 178, 4, 3, '#944624') +
          s.oval(333, 245, 6, 6, '#a35935'),
        { opacity: s.accent }
      )
  ),
  'pojawić się': story(
    'butter',
    (s) =>
      s.repeat(3, (i) => {
        const up = s.hold(s.t, 0.05 + i * 0.13, 0.26 + i * 0.13, 0.79, 0.99);
        return s.at(
          0,
          0,
          s.oval(91 + 149 * i, 348 - 110 * up, 56, 56, ['coral', 'plum', 'leaf'][i]) +
            s.portrait(['bear', 'mouse', 'panda'][i], 'glad', 91 + 149 * i, 251 - 110 * up, 133),
          { opacity: up }
        );
      }) +
      s.table(213) +
      s.item('popcorn', 227, 236, 160, -3 * s.bob) +
      s.glint(168, 171)
  ),
  'stać się': story(
    'sky',
    (s) =>
      s.table(300) +
      s.item('leaf', 100, 235, 144) +
      s.repeat(6, (i) => s.oval(55 + i * 14, 183 + 8 * s.swing(s.t, 3, i / 5), 16, 17, 'leaf')) +
      s.oval(124, 175, 6, 6, 'navy') +
      s.arrow(156, 109, 265, 109, { tone: 'plum', bend: 25, width: 12 }) +
      s.at(352, 180 - 20 * s.bob, butterfly(s, s.t), { scale: 0.68 }),
    0.45
  ),
  zostawić: story(
    'mint',
    (s) =>
      s.table(255) +
      s.item('plant', 365, 147, 214) +
      s.item('key', 208, 246 - 24 * (1 - s.accent), 157, 12) +
      s.hand(136 - 218 * s.accent, 209 - 55 * s.accent, 102, {
        angle: 83,
        whose: 'rudek',
        pose: 'grab',
      }),
    0.23
  ),
  brakować: story(
    'sky',
    (s) =>
      cabin(s, 211, 301, 1.39, 'coral', 'navy', 'wood') +
      s.box(267, 224, 79, 85, 8, 'navy') +
      s.item('why', 265, 223, 62, 7 * s.wave) +
      s.item('window', 396, 140 - 10 * s.bob, 136, 9) +
      s.arrow(388, 222, 326, 222, { tone: 'wine', width: 10 })
  ),
  wystarczyć: story(
    'peach',
    (s) =>
      s.table(236) +
      s.repeat(
        3,
        (i) =>
          s.item('plate', 131 + i * 107, 239, 115) +
          s.item('dumpling', 130 + i * 107, 218, 101, 5 * s.swing(s.t, 2, i / 3))
      ) +
      s.item('tick', 238, 104, 144, -5)
  ),
  dodać: story(
    'butter',
    (s) =>
      s.shadow(210, 315, 179) +
      cake(s, 216, 239, 0.86) +
      chilli(s, 318 - 77 * s.accent, 64 + 92 * s.accent, 0.72, 68 * s.accent) +
      s.item('plus', 93, 104, 94, 5 * s.wave) +
      s.burst(231, 163, 76, s.span(s.t, 0.31, 0.52), { tone: 'orange' }),
    0.28
  ),
  zawierać: story('mint', (s) => {
    const slice = (x, y, r) =>
      s.at(
        x,
        y,
        s.oval(0, 0, 54, 54, 'orange') +
          s.oval(0, 0, 48, 48, 'cream') +
          s.oval(0, 0, 43, 43, 'orange') +
          s.repeat(8, (i) => s.at(0, 0, s.line('M0-44V0', '#fff0bf', 4), { angle: 45 * i })) +
          s.oval(0, 0, 8, 8, 'paper'),
        { scale: r / 54, angle: 5 * s.wave }
      );
    return (
      s.shadow(149, 312, 130) +
      s.item('bottle', 144, 174, 291, 0, { tone: 'orange' }) +
      slice(144, 211, 42) +
      s.line('M270 70H249V280H270', 'pine', 8) +
      s.item('drop', 324, 83, 99) +
      slice(377, 177, 57) +
      s.raised('M281 250L312 229L350 244L349 289L316 310L281 293Z', 'paper', 5, '#adaaaf') +
      s.path('M281 250L316 263L316 310L281 293Z', '#c6d6e5') +
      s.path('M316 263L350 244V289L316 310Z', '#9fb1bf') +
      s.glint(313, 246)
    );
  }),
  większość: story(
    'sky',
    (s) =>
      s.shadow(234, 306, 211) +
      s.repeat(12, (i) =>
        s.item(
          i < 9 ? 'apple' : 'pear',
          105 + 90 * (i % 4),
          83 + 90 * Math.floor(i / 4),
          90,
          i < 9 ? 5 * s.swing(s.t, 2, i * 0.1) : 0
        )
      )
  ),
  mnóstwo: story(
    'peach',
    (s) =>
      s.repeat(27, (i) =>
        coin(
          s,
          60 + (i % 9) * 45,
          105 + 73 * Math.floor(i / 9) + 13 * s.swing(s.t, 2, i / 7),
          25 + 4 * (i % 3),
          s.t + i / 11
        )
      ) + s.stars(258, 161, 154)
  ),
  prawie: story(
    'sky',
    (s) => {
      const step = s.hold(s.t, 0.06, 0.65, 0.82, 1);
      return (
        s.path('M-2 221L478 134L486 282L-5 367Z', 'coral') +
        s.line('M-2 253L487 169M-2 338L487 248', 'paper', 6) +
        s.at(
          345,
          243,
          s.box(0, 0, 42, 158, 0, 'paper') +
            s.repeat(8, (i) => s.box(i % 2 ? -10 : 10, 20 * i - 70, 21, 20, 0, 'navy')),
          { angle: -10 }
        ) +
        s.line('M330 182V38', 'navy', 9) +
        s.path(
          s.d`M334 39Q366 ${28 + 9 * s.bob} 401 42L443 40L412 68L447 95Q385 81 334 99Z`,
          'gold'
        ) +
        s.pal('rabbit', 'delight', 79 + 173 * step, 299 - 39 * step, 204, {
          pose: 'run',
          lean: 12,
          jump: 8 * Math.abs(s.swing(s.t, 4)),
        }) +
        s.motion(47 + 116 * step, 223 - 39 * step, 66, {
          tone: 'blue',
          opacity: 0.31 + 0.56 * step,
        })
      );
    },
    0.68
  ),
  około: story(
    'mint',
    (s) =>
      s.item('train', 244, 240, 201) +
      clockFace(s, 210, 117, 'coral', 8) +
      s.line('M75 132l-23-20 23-19M349 132l23-20-23-19', 'pine', 11) +
      s.repeat(3, (i) => s.oval(406, 74 + 36 * i, 6, 6, 'teal', 0.75))
  ),
  ponad: story(
    'peach',
    (s) =>
      clockFace(s, 144, 177, 'blue', 1) +
      s.item('plus', 269, 175, 68) +
      s.item('clock', 368, 177, 122, 5, { minute: 11 + 4 * s.wave, hour: 12 }) +
      s.arrow(84, 298, 407, 298, { width: 11, tone: 'pine', grow: s.accent })
  ),
  zbyt: story(
    'rose',
    (s) =>
      s.table(273) +
      s.item('coffee', 199, 201, 229) +
      s.path(
        s.d`M121 167Q144 117 197 142Q234 120 258 145L273 186Q269 218 251 202V${210 + 64 * s.accent}Q236 ${234 + 64 * s.accent} 231 204Q201 221 182 180Q140 211 121 167Z`,
        '#9b4c23'
      ) +
      s.item('surprise', 359, 118, 109, 9 * s.bob)
  ),
  dość: story(
    'mint',
    (s) =>
      s.table(258) +
      s.pal('cat', 'relief', 121, 272, 216, { pose: 'chest' }) +
      s.at(
        323,
        173,
        s.raised(s.pill(0, 0, 189, 228, 13), 'paper', 7) +
          s.repeat(3, (i) =>
            s.at(
              0,
              i * 46 - 63,
              s.box(-53, 0, 27, 27, 4, 'sky') +
                s.line('M-22 0H63', '#74809c', 8) +
                s.check(
                  -53,
                  -3,
                  19,
                  'pine',
                  s.hold(s.t, 0.1 + i * 0.11, 0.25 + i * 0.11, 0.74 + i * 0.04, 0.91 + i * 0.04)
                )
            )
          ) +
          s.item('yes', 42, 65, 68, 6 * s.bob),
        { angle: 5 + 2 * s.wave }
      ) +
      s.item('pen', 234, 265, 131, 18)
  ),
  'o wiele': story(
    'sky',
    (s) =>
      s.table(287) +
      s.item('pear', 76, 251, 81) +
      s.item('pear', 320, 160, 262 + 44 * s.accent, -4) +
      s.item('surprise', 124, 124, 99, 5 * s.wave)
  ),
  zniszczyć: story(
    'peach',
    (s) =>
      s.pal('dog', 'oops', 103, 308, 194) +
      s.at(289, 180, s.clip('M-110-115L78-115L0 8L-105 50Z', s.item('openBook', 0, 0, 201)), {
        angle: -14 * s.accent,
      }) +
      s.at(
        314 + 26 * s.accent,
        213 + 25 * s.accent,
        s.clip('M-107 53L3 11L82-115H112V116H-106Z', s.item('openBook', 0, 0, 201)),
        { angle: 27 * s.accent }
      ) +
      s.item('bolt', 310, 92, 116, 7 * s.bob)
  ),
  dotyczyć: story(
    'mint',
    (s) =>
      s.pal('bear', 'talk', 102, 310, 178, { pose: 'show' }) +
      s.pal('rabbit', 'puzzled', 364, 311, 204, { side: -1 }) +
      s.say('clock', 231, 99, 190, 115, 164)
  ),
  zależeć: story(
    'sky',
    (s) =>
      s.item('alarm', 124, 91, 117, 6 * s.ring) +
      s.pal('cat', 'grumpy', 121, 314, 163, { pose: 'chest' }) +
      s.pal('cat', 'glad', 356, 313, 171, { pose: 'cheer' }) +
      s.item('sun', 352, 83, 129, 4 * s.wave) +
      s.line('M237 33V312', '#6a94b7', 4, 0.6)
  ),
  należeć: story(
    'butter',
    (s) =>
      s.pal('panda', 'glad', 134, 304, 230, { pose: 'chest' }) +
      s.item('pack', 360, 224, 171, 8) +
      s.item('heart', 389, 251, 47) +
      s.item('heart', 158, 251, 39) +
      s.arrow(349, 110, 231, 83, { tone: 'coral', width: 12, bend: 45 + 5 * s.wave })
  ),
  stracić: moreTime(false),
  zyskać: moreTime(true),
};
