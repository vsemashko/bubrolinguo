import { story } from '../phrases/stage.mjs';
import { coin, leaf } from '../everyday/stage.mjs';
import { cake, pan, toast } from '../everyday/kitchen.mjs';
import { sponge } from '../everyday/chores.mjs';
import { visitor } from '../world/birds.mjs';
import { civic, crowd, columns } from './public.mjs';
import { detail, neighbour, laptop } from './frequent.mjs';
import { water, ridge, boat } from '../world/scenery.mjs';
import { fox, cabin, tree, meadow, marker, backpack } from './trail.mjs';

/** Draw each alternate link edge-on, with its ends in front of the adjacent loops. */
function chain(s) {
  const ring = (x) =>
    s.at(
      x,
      0,
      s.line(s.pill(0, 0, 127, 83, 42), '#283a5d', 29) +
        s.line(s.pill(0, -3, 127, 83, 42), '#9aaac0', 22) +
        s.line('M-55-23Q-47-43-21-43L15-43M45-36Q63-24 63-4', '#f8fbff', 8)
    );
  return (
    s.shadow(235, 291, 186) +
    s.at(
      238,
      175,
      ring(-142) +
        ring(0) +
        ring(142) +
        s.both((d) =>
          s.at(
            71 * d,
            0,
            s.box(0, 2, 112, 33, 16, 'navy') +
              s.box(0, -2, 111, 25, 11, 'steel') +
              s.line('M-44-7h78', '#ffffff', 5)
          )
        ) +
        s.glint(-31, -41, 25) +
        s.glint(173, 32, 19, -0.16),
      { angle: -23 + 5 * s.wave }
    )
  );
}

function fieldOfGrass(s) {
  return (
    s.sun(384, 75, 30, s.t) +
    s.path('M-9 249Q204 110 490 230V365H-9Z', 'leaf') +
    s.repeat(3, (row) =>
      s.repeat(17, (i) => {
        const h = 57 + 32 * (1 + s.swing(i * 0.21, 1, row * 0.26));
        const x = -12 + i * 32;
        return s.at(
          x,
          241 + row * 58,
          s.path(
            s.d`M-20 1Q-26 -45-55 -85Q-19-71-9-33Q-15-93 21 ${-h}Q6-67 16-28Q30-70 55-62Q33-35 22 3Z`,
            ['pine', '#60ae58', '#9ad454'][row]
          ) + s.line('M0-15Q-8-45-1-68', '#d8fa8f', 3, 0.67),
          { angle: 6 * s.swing(s.t, 2, i * 0.068), sy: h / 131 }
        );
      })
    ) +
    s.item('flower', 124, 211, 74, -9 + 5 * s.wave)
  );
}

function molecule(s, x, y, size) {
  return s.at(
    x,
    y,
    s.line('M-52-45L0 0L45 38M0 0L59-53', 'navy', 9) +
      s.oval(0, 0, 23, 23, 'teal') +
      s.oval(-52, -45, 17, 17, 'gold') +
      s.oval(45, 38, 21, 21, 'blue') +
      s.oval(59, -53, 18, 18, 'coral') +
      s.line('M-10-10l4-3M-57-52l1-1M53-61l1-1', '#fffffa', 6),
    { scale: size / 157, angle: 7 * s.bob }
  );
}

export const pictures = {
  inżynier: story(
    'sky',
    (s) =>
      civic(s, 'worker', 117, 187, 209, 0, 'show') +
      civic(s, 'floorPlan', 338, 183, 187, 8) +
      s.item('ruler', 306, 249, 167, -18) +
      civic(s, 'gear', 351, 77, 98)
  ),
  naturalnie: story(
    'mint',
    (s) =>
      s.pal('rabbit', 'talk', 214, 307, 224, { pose: 'show' }) +
      s.item('song', 338, 85 + 9 * s.wave, 113) +
      s.item('mic', 99, 218, 122, -11) +
      s.item('no', 94, 219, 114, 4 * s.wave)
  ),
  powyżej: story(
    'peach',
    (s) =>
      s.item('ticket', 162, 195, 269, 6) +
      s.oval(322, 135, 81, 81, 'teal') +
      s.write('7+', 322, 135, 64, 'paper') +
      s.arrow(434, 236, 434, 74, { tone: 'wine', width: 10, grow: 0.64 + 0.36 * s.accent })
  ),
  uznanie: story(
    'lilac',
    (s) =>
      s.table(266) +
      cake(s, 227, 175, 0.99) +
      s.repeat(3, (i) =>
        s.item('star', 120 + i * 115, 68 + (i === 1 ? -15 : 6), 70 + 8 * s.bob, 12 * i - 14)
      ) +
      civic(s, 'rosette', 346, 245, 123, 6 * s.wave)
  ),
  szeroko: story(
    'butter',
    (s) =>
      s.portrait('cat', 'laugh', 232, 157, 254, { angle: 4 * s.bob }) +
      s.both((d) =>
        s.arrow(222 + d * 17, 289, 224 + d * 148, 289, {
          width: 11,
          tone: 'navy',
          grow: 0.61 + 0.39 * s.accent,
        })
      )
  ),
  skuteczny: story(
    'mint',
    (s) =>
      s.item('alarm', 124, 193, 194, -6) +
      s.pal('cat', 'talk', 336, 294, 217, { pose: 'show', jump: 15 * s.hop }) +
      s.item('tick', 246, 89, 116)
  ),
  słabość: story(
    'rose',
    (s) =>
      civic(s, 'professor', 125, 202, 199, 0, 'glad') +
      s.item('cake', 337, 216, 197, -4 * s.wave) +
      s.item('heart', 201, 79 - 17 * s.hop, 90, -7) +
      s.item('heart', 291, 91, 56, 12)
  ),
  pragnienie: story(
    'night',
    (s) =>
      s.moon(74, 76, 45) +
      s.pal('pup', 'worry', 163, 317, 178, { pose: 'chest' }) +
      s.say('water', 306, 116, 204, 226, 171) +
      s.item('bottle', 380, 246, 136, -6 * s.bob)
  ),
  olej: story(
    'butter',
    (s) =>
      s.table(277) +
      pan(s, 157, 235, 0.98, 0, s.oval(0, 9, 66 + 16 * s.accent, 13, 'gold')) +
      s.at(208, 98, s.item('bottle', 0, 84, 171, 0, { tone: 'orange' }), {
        angle: -97 + 7 * s.wave,
      }) +
      s.line('M216 105Q157 110 153 240', 'gold', 11, s.accent) +
      s.glint(191, 191)
  ),
  realny: story(
    'sky',
    (s) =>
      s.item('calendar', 152, 151, 228, -5, { day: 15 }) +
      s.item('hammer', 333, 209, 195, 14 + 5 * s.bob) +
      s.item('tick', 258, 266, 108) +
      s.item('flower', 373, 75, 90, 8 * s.wave)
  ),
  ostrożnie: story(
    'mint',
    (s) =>
      s.shadow(241, 317, 196) +
      s.hand(228, 211, 141, { pose: 'open', whose: 'rudek' }) +
      s.box(211, 219, 308, 22, 10, 'steel') +
      cake(s, 211, 142, 0.83, 2 * s.wave) +
      s.pal('dog', 'smile', 389, 311, 121, { head: 9 * s.bob, side: -1 }) +
      s.item('surprise', 389, 94, 83)
  ),
  oczyścić: story(
    'sky',
    (s) =>
      detail(s, 'city', 236, 178, 321) +
      s.rain(s.t, { count: 27, ground: 306 }) +
      sponge(s, 123 + 205 * s.accent, 176 + 75 * s.bob, 0.69, 13 * s.wave) +
      s.stars(213, 141, 129)
  ),
  populacja: story(
    'mint',
    (s) =>
      s.path('M0 298Q201 228 480 277V360H0Z', 'leaf') +
      s.repeat(5, (i) =>
        s.at(
          54 + 90 * i,
          297 - (i % 2) * 18,
          visitor(s, s.t, 'sparrow', 0, s.beat(s.after(s.t, 0.12 * i), 0.1, 0.5)),
          { scale: 0.29 + 0.015 * i }
        )
      ) +
      s.repeat(5, (i) => s.box(67 + 86 * i, 157 - i * 11, 45, 36 + 22 * i, 6, 'teal')) +
      s.arrow(62, 107, 397, 31, { width: 9, bend: -14, tone: 'navy' })
  ),
  nota: story(
    'peach',
    (s) =>
      civic(s, 'scorecard', 221, 164, 287, -6) +
      s.item('star', 361, 102, 112, 7 * s.bob) +
      s.hand(251, 249, 119, { pose: 'grab', angle: -32, whose: 'szarlotka' })
  ),
  otoczenie: story(
    'sky',
    (s) =>
      ridge(s) +
      water(s, s.t, 207) +
      s.repeat(4, (i) =>
        tree(s, [31, 106, 389, 459][i], 243 + i * 16, [1.25, 1.04, 1.12, 1.56][i])
      ) +
      boat(s, 236, 254, 0.78, 5 * s.wave)
  ),
  prawdopodobny: story(
    'lilac',
    (s) =>
      s.item('fridge', 344, 167, 281) +
      s.pal('bear', 'puzzled', 109, 311, 175, { pose: 'think' }) +
      s.say('key', 169, 85, 155, 150, 166) +
      s.item('why', 315, 187, 93, 9 * s.wave)
  ),
  łańcuch: story('peach', chain),
  trawa: story('sky', fieldOfGrass),
  publicznie: story(
    'lilac',
    (s) =>
      s.box(235, 209, 391, 31, 9, 'plum') +
      neighbour(s, 'man', 231, 192, 162, 'cheer') +
      s.repeat(5, (i) =>
        s.at(
          57 + i * 92,
          304 + 6 * s.swing(s.t, 2, i / 5),
          s.oval(0, 28, 44, 52, ['teal', 'coral', 'plum', 'leaf', 'gold'][i]) +
            s.oval(0, -15, 37, 41, i % 2 ? 'wood' : 'navy')
        )
      ) +
      s.item('song', 361, 80, 87, 9 * s.bob)
  ),
  pocałunek: story(
    'rose',
    (s) => {
      const step = 23 * s.accent;
      return (
        s.rain(s.t, { count: 27 }) +
        s.line('M-16 313Q122 270 243 289Q366 302 502 276', '#633f45', 34) +
        s.line('M-16 308Q122 265 243 284Q366 297 502 271', 'wood', 24) +
        leaf(s, 382, 282, -23, 0.91) +
        leaf(s, 92, 285, 202, 0.84) +
        s.both((d) =>
          s.at(240 + d * (113 - step), 287, visitor(s, s.t, 'sparrow', 0.5 * s.hop), {
            sx: -d,
            scale: 0.78,
            angle: d * 2,
          })
        ) +
        s.item('heart', 240, 112 - 20 * s.hop, 66 + 24 * s.accent, 2 * s.bob) +
        s.both((d) =>
          s.at(240 + d * 58, 85 - 39 * s.accent, s.item('heart', 0, 0, 33, d * 16), {
            opacity: s.accent,
          })
        )
      );
    },
    0.674
  ),
  tkwić: story(
    'sky',
    (s) =>
      s.path('M0 173H480V360H0Z', 'steel') +
      s.repeat(3, (i) =>
        s.item('car', 88 + i * 152, 237, 146, 2 * s.swing(s.t, 4, i / 3), {
          tone: ['blue', 'coral', 'teal'][i],
        })
      ) +
      detail(s, 'traffic', 381, 88, 149) +
      s.item('clock', 145, 93, 131, 0, { speed: 2 })
  ),
  wyjątkowo: story(
    'mint',
    (s) =>
      s.repeat(4, (i) =>
        s.item(
          i === 2 ? 'apple' : 'cake',
          61 + 119 * i,
          217 - (i === 2 ? 39 * s.accent : 0),
          119,
          3 * s.wave
        )
      ) + s.arrow(296, 43, 296, 106, { tone: 'pine', width: 11 })
  ),
  odmiana: story(
    'butter',
    (s) =>
      s.table(269) +
      s.item('soup', 125, 184, 179) +
      s.item('sandwich', 355, 203, 185) +
      s.arrow(155, 76, 338, 83, { bend: 38, tone: 'teal', width: 12, grow: s.accent })
  ),
  ludność: story(
    'sky',
    (s) =>
      meadow(s) +
      cabin(s, 313, 189, 0.84) +
      tree(s, 124, 225, 1.21) +
      neighbour(s, 'woman', 240, 309, 146, 'wave') +
      neighbour(s, 'boy', 331, 310, 119, 'cheer') +
      neighbour(s, 'grandpa', 140, 304, 139, 'smile') +
      s.item('chick', 69, 268, 86, 5 * s.wave)
  ),
  inicjatywa: story(
    'mint',
    (s) =>
      s.item('block', 357, 143, 181) +
      neighbour(s, 'gran', 132, 296, 215, 'point') +
      s.item('bulb', 235, 78, 107, 4 * s.bob) +
      s.item('plant', 285, 266 - 31 * s.accent, 134)
  ),
  zamknięcie: story(
    'peach',
    (s) =>
      s.item('shop', 194, 170, 294) +
      s.item('lock', 242, 219, 142, 8 * s.ring) +
      s.item('clock', 374, 107, 146, 0, { hour: 18, speed: 1 })
  ),
  kapelusz: story(
    'sky',
    (s) =>
      s.shadow(237, 287, 194) +
      s.item('hat', 239, 166, 386, 5 * s.wave) +
      s.at(362, 125, s.item('leaf', 0, 0, 108, -32), { angle: 8 * s.wave }) +
      s.glint(127, 153)
  ),
  przeprosiny: story(
    'lilac',
    (s) =>
      s.pal('pup', 'shy', 126, 298, 214, { pose: 'point', head: 6 }) +
      s.pal('cat', 'relief', 353, 302, 200, { pose: 'point', side: -1, head: -7 }) +
      s.item('coffee', 220 + 27 * s.accent, 210 - 5 * s.hop, 106) +
      s.item('heart', 239, 79 - 18 * s.hop, 83) +
      s.both((d) => s.oval(236 + d * 35, 233, 16, 14, d < 0 ? 'wood' : 'orange'))
  ),
  dopasować: story(
    'peach',
    (s) =>
      s.table(266) +
      s.item('pot', 156, 199, 210, 0, { open: true, hot: false }) +
      s.item('pot', 373, 242, 127, 0, { tone: 'teal' }) +
      s.at(
        157,
        75 + 88 * s.accent,
        s.oval(0, 0, 91, 18, 'steel') + s.box(0, -16, 57, 23, 11, 'navy')
      ) +
      s.arrow(298, 53, 298, 140, { width: 11, tone: 'plum' }),
    0.195
  ),
  literatura: story(
    'lilac',
    (s) =>
      s.shadow(235, 311, 182) +
      s.repeat(3, (i) =>
        s.item('book', 158 + 68 * i, 177 + 8 * i, 253, 16 * i - 14, {
          tone: ['coral', 'teal', 'plum'][i],
          mark: ['heart', 'leaf', 'star'][i],
        })
      ) +
      s.glint(351, 115)
  ),
  pasja: story(
    'sky',
    (s) =>
      s.pal('bear', 'love', 131, 308, 216, { pose: 'hug' }) +
      s.item('map', 318, 195, 231, 6 * s.wave) +
      s.item('heart', 234, 73 - 12 * s.hop, 107, -8)
  ),
  fizyka: story(
    'mint',
    (s) =>
      civic(s, 'atom', 132, 157, 201, -9) +
      toast(s, 326, 105 + 118 * s.accent, 0.66, 43 * s.wave) +
      s.arrow(425, 70, 425, 247, { width: 10, tone: 'navy' }) +
      s.shadow(320, 305, 121, s.accent)
  ),
  cierpliwość: story(
    'butter',
    (s) =>
      s.pal('panda', 'smile', 131, 318, 202, { pose: 'heart' }) +
      s.item('hourglass', 334, 131, 173, 3 * s.wave) +
      s.item('hammer', 310, 274, 121, -62) +
      s.item('wrench', 401, 266, 113, 28)
  ),
  wyczuwać: story('mint', (s) => {
    const sniff = s.swing(s.t, 4);
    return (
      s.shadow(321, 310, 139) +
      s.item('fridge', 341, 165, 305) +
      s.pal('dog', 'amazed', 117, 309, 193, { head: 8 + 4 * sniff, look: 1, pose: 'chest' }) +
      s.thought(
        176,
        82,
        164,
        103,
        s.line('M-45-16Q-24 47 43-9', '#943732', 36) +
          s.line('M-45-21Q-16 30 43-14', '#ec7056', 23) +
          s.line('M-43-28L-56-42M44-20L55-36', '#8e3b2b', 8) +
          s.line('M-23-8l-8 9M-2 0l-3 9M20-2v8', '#ffca87', 5),
        { to: [137, 150] }
      ) +
      s.line(
        'M294 145Q248 111 220 159C198 204 279 186 253 158Q225 143 218 185Q211 220 165 213',
        '#4d8c84',
        6,
        0.73 + 0.27 * sniff
      )
    );
  }),
  ujrzeć: story(
    'sky',
    (s) =>
      ridge(s) +
      meadow(s) +
      cabin(s, 313, 232, 0.94) +
      tree(s, 429, 272, 0.72) +
      fox(s, s.t, 119, 311, 0.96, { pack: true, mood: 'oh' }) +
      s.burst(313, 134, 91, s.span(s.t, 0.06, 0.88), { tone: 'gold', count: 8 })
  ),
  substancja: story(
    'lilac',
    (s) =>
      s.shadow(232, 311, 133) +
      civic(s, 'flask', 220, 178, 291, 6 * s.bob) +
      molecule(s, 363, 115, 112) +
      s.glint(134, 177)
  ),
  muzyk: story(
    'peach',
    (s) =>
      neighbour(s, 'man', 169, 312, 247, 'talk') +
      s.item('trumpet', 257, 185, 197, 4 * s.wave) +
      s.item('song', 374, 76 + 18 * s.wave, 106, 13) +
      s.item('note', 390, 226, 71, 7 * s.bob)
  ),
  sierżant: story(
    'mint',
    (s) =>
      civic(s, 'inspector', 147, 184, 239, 0, 'show') +
      civic(s, 'idCard', 352, 218, 156, 9) +
      s.at(
        354,
        103,
        s.raised(s.pill(0, 0, 87, 111, 12), 'navy', 6) +
          s.repeat(3, (i) => s.at(0, 24 * i - 20, s.line('M-28-14L0 3L28-14', 'gold', 8)))
      ) +
      s.glint(316, 62)
  ),
  przybycie: story(
    'sky',
    (s) =>
      s.door(122, 294, 228, { open: 1, room: 'day' }) +
      civic(s, 'worker', 235 + 33 * s.accent, 198, 200, -4, 'wave') +
      s.item('wrench', 329, 255, 128, 26) +
      s.item('star', 368, 85, 101, 6 * s.wave)
  ),
  grunt: story(
    'sky',
    (s) =>
      s.sun(379, 67, 26, s.t) +
      s.path('M-4 162Q176 131 492 163V360H-4Z', 'wood') +
      s.path('M-5 149Q160 120 485 156V188Q191 158-8 184Z', 'leaf') +
      s.repeat(8, (i) => s.oval(37 + 57 * i, 233 + 49 * (i % 2), 14, 9, '#744135', 0.52)) +
      s.line(
        'M236 97V237M236 178l-51 26M238 196l51 26M236 233l-33 42M243 219l19 55',
        '#ffe9b8',
        6
      ) +
      leaf(s, 234, 121, -31 + 6 * s.wave, 1.7) +
      leaf(s, 236, 117, 224 + 5 * s.wave, 1.51)
  ),
  chemia: story(
    'butter',
    (s) =>
      s.table(276) +
      molecule(s, 144, 122, 189) +
      civic(s, 'flask', 315, 167, 201, 4 * s.bob) +
      s.repeat(3, (i) => s.oval(316 + i * 18, 64 - 12 * i + 7 * s.wave, 8, 8, 'teal'))
  ),
  atrakcyjny: story(
    'rose',
    (s) =>
      s.pal('rabbit', 'love', 124, 314, 230, { pose: 'cheer' }) +
      s.item('price', 319, 124, 184, 16 * s.wave) +
      s.item('truck', 330, 266, 159) +
      s.glint(370, 93)
  ),
  zainwestować: story(
    'mint',
    (s) =>
      s.table(282) +
      s.item('plant', 311, 170, 231, 3 * s.wave) +
      coin(s, 109, 245, 53, 0) +
      coin(s, 150, 154 - 57 * s.hop, 37, 0.21 * s.wave) +
      s.arrow(53, 155, 177, 53, { bend: 43, width: 12, tone: 'pine' })
  ),
  presja: story(
    'peach',
    (s) =>
      s.pal('dog', 'worry', 241, 301, 174, { pose: 'shy', lean: 3 * s.ring }) +
      s.repeat(3, (i) =>
        s.arrow(47 + i * 188, 52, 159 + i * 82, 121, { tone: 'red', width: 10 + 3 * s.accent })
      ) +
      s.both((d) => s.item('cake', 239 + 156 * d, 228, 127, 4 * s.bob * d))
  ),
  przekaz: story(
    'lilac',
    (s) =>
      s.item('film', 116, 132, 165) +
      s.item('envelope', 232, 240, 162, 5 * s.wave) +
      s.item('bulb', 362, 119, 153, 4 * s.bob) +
      s.arrow(194, 119, 266, 119, { tone: 'plum', width: 9 })
  ),
  niewłaściwy: story(
    'night',
    (s) =>
      s.moon(365, 57, 34) +
      s.item('bed', 309, 252, 238) +
      s.portrait('cat', 'sleep', 248, 207, 102) +
      s.item('phone', 103, 161, 171, -6, { ring: true, mark: 'receiver' }) +
      s.item('no', 162, 223, 105)
  ),
  uchodźca: story(
    'sky',
    (s) =>
      meadow(s, true) +
      cabin(s, 361, 219, 0.93) +
      neighbour(s, 'woman', 161, 311, 192, 'walk') +
      s.item('case', 236, 276, 111, -6) +
      s.item('heart', 358, 116, 69, 6 * s.wave)
  ),
  zerwać: story(
    'mint',
    (s) =>
      s.line('M0 65Q261 131 480 61', 'wood', 8) +
      s.item('shirt', 108, 158, 159, 9 * s.wave) +
      s.item('shirt', 301 + 57 * s.accent, 152 + 77 * s.accent, 154, 33 * s.wave, {
        tone: 'coral',
      }) +
      s.motion(237, 185, 116, { tone: 'blue', angle: 17 }) +
      s.box(104, 91, 16, 46, 6, 'gold')
  ),
  zwyczajny: story(
    'sky',
    (s) =>
      s.item('calendar', 136, 149, 207, -8, { day: 2, tone: 'blue' }) +
      s.item('wash', 337, 194, 196) +
      s.item('phone', 343, 211, 79, 156 * s.wave, { mark: 'dots' })
  ),
  statystyka: story(
    'butter',
    (s) =>
      civic(s, 'chart', 257, 185, 262) +
      s.portrait('dog', 'puzzled', 97, 237, 119) +
      s.repeat(3, (i) =>
        s.at(
          361,
          75 + 57 * i,
          s.box(0, 0, 83, 44, 10, 'paper') + s.write([12, 36, 72][i], 0, 0, 25, 'navy')
        )
      ) +
      s.glint(241, 109)
  ),
  mokry: story(
    'sky',
    (s) =>
      water(s, s.t, 248) +
      s.pal('dog', 'surprise', 225, 304, 231, { head: 9 * s.ring, pose: 'show' }) +
      s.repeat(10, (i) =>
        s.item(
          'drop',
          56 + (i % 5) * 90,
          54 + 154 * Math.floor(i / 5) + 37 * s.swing(s.t, 2, i / 7),
          36,
          11 * s.wave
        )
      )
  ),
  urodzenie: story(
    'peach',
    (s) =>
      neighbour(s, 'baby', 225, 308, 218, 'smile') +
      s.item('heart', 349, 92 - 15 * s.hop, 126, 7 * s.wave) +
      s.item('calendar', 112, 92, 111, -8, { day: 1 })
  ),
  parlament: story(
    'sky',
    (s) =>
      columns(s, 240, 295, 314) +
      civic(s, 'flag', 239, 56, 89, 6 * s.bob) +
      s.both((d) => tree(s, 239 + 182 * d, 301, 0.72))
  ),
  okrutny: story(
    'lilac',
    (s) =>
      s.pal('wolf', 'mad', 155, 319, 222, { pose: 'point' }) +
      s.item('crown', 148, 70, 118, -7 * s.wave) +
      detail(s, 'pillow', 280, 243, 111, -7) +
      s.pal('mouse', 'cry', 392, 312, 119, { side: -1, pose: 'shy' })
  ),
  śmiertelny: story(
    'dusk',
    (s) =>
      s.pal('cat', 'mad', 151, 308, 221, { pose: 'point' }) +
      s.item('remote', 345, 207, 211, -12) +
      s.item('bolt', 238, 79, 110, 7 * s.ring) +
      s.item('surprise', 408, 78, 79)
  ),
  niesamowicie: story(
    'butter',
    (s) =>
      s.pal('cat', 'amazed', 217, 311, 227, { pose: 'cheer', jump: 24 * s.hop }) +
      s.repeat(3, (i) =>
        s.item('star', 81 + 142 * i, [143, 59, 153][i], 82 + 18 * s.wave, 13 * i)
      ) +
      s.confetti()
  ),
  zbiornik: story(
    'sky',
    (s) =>
      s.rain(s.t, { count: 27, ground: 162 }) +
      s.path('M-5-2H109L84 71H-4Z', 'red') +
      s.line('M23 77H99V113Q99 121 116 121H137V160', '#4d6885', 26) +
      s.line('M23 71H95V110Q95 117 115 117H133V148', 'steel', 18) +
      s.shadow(213, 312, 157) +
      s.raised(s.pill(208, 223, 228, 167, 31), 'teal', 7) +
      s.oval(208, 154, 114, 27, 'navy') +
      s.oval(208, 159, 104, 20, 'sky') +
      s.line('M135 139V158', 'blue', 16) +
      s.oval(135, 154, 15 + 8 * s.bob, 4, 'paper', 0.74) +
      s.line('M116 185v78M143 191v77M171 195v69', '#2c756e', 8, 0.69) +
      s.line('M301 223H357V242', 'navy', 22) +
      s.line('M301 219H357V238', 'steel', 15) +
      s.line('M327 200V215M311 200H344', 'red', 10) +
      s.item('drop', 358, 255 + 29 * s.after(3 * s.t, 0), 27, 0, {
        opacity: s.beat(s.after(3 * s.t, 0), 0, 1),
      }) +
      s.box(237, 230, 30, 89, 13, 'cream') +
      s.box(237, 233, 16, 69, 6, 'blue') +
      s.path('M283 361Q330 260 492 302V361Z', 'wood') +
      leaf(s, 372, 301, -26, 1.3) +
      leaf(s, 375, 290, -61, 1.5, 'teal') +
      leaf(s, 375, 314, 206, 0.85)
  ),
  posterunek: story(
    'mint',
    (s) =>
      s.item('office', 196, 171, 272) +
      detail(s, 'badge', 198, 112, 97) +
      detail(s, 'policeCar', 336, 241, 232, 3 * s.wave)
  ),
  czekolada: story(
    'peach',
    (s) =>
      s.shadow(235, 313, 152) +
      s.item('chocolate', 221, 172, 297, -14 + 5 * s.wave) +
      s.both((d) =>
        s.at(
          377,
          185 + 86 * d * 0.54,
          s.raised(s.pill(0, 0, 66, 63, 7), 'wood', 6) +
            s.box(0, 0, 51, 46, 6, '#7c3d25') +
            s.line('M-16 10v-24h25', '#ab633e', 5),
          { angle: 16 * d }
        )
      ) +
      s.glint(153, 101, 21)
  ),
  nadzór: story(
    'butter',
    (s) =>
      neighbour(s, 'gran', 232, 237, 196, 'smile') +
      neighbour(s, 'son', 84, 258, 136, 'read') +
      neighbour(s, 'daughter', 378, 260, 134, 'beam', true) +
      s.table(237) +
      s.raised(s.pill(224, 267, 335, 81, 18), 'navy', 7) +
      s.box(224, 264, 315, 67, 13, 'steel') +
      s.repeat(4, (i) => detail(s, 'cookie', 103 + 80 * i, 261, 64, 4 * s.swing(s.t, 2, i / 6))) +
      s.box(235, 349, 519, 41, 7, '#893f2c') +
      s.at(
        411,
        287 + 18 * (1 - s.accent),
        s.box(0, 51, 70, 62, 18, 'gold') + s.portrait('pup', 'amazed', 0, 0, 102)
      ) +
      s.box(235, 336, 516, 13, 6, 'wood') +
      s.both((d) => s.oval(411 + d * 24, 329, 15, 12, 'wood'))
  ),
  narodzenie: story(
    'night',
    (s) =>
      s.item('pine', 227, 121, 186) +
      s.item('star', 227, 36, 47, 5 * s.wave) +
      crowd(s, ['bear', 'rabbit', 'pig'], 311, 154, 283, 248, 'rest', 'talk') +
      s.both((d) => s.item('song', 239 + 135 * d, 93 + 7 * s.bob, 89, d * 14)) +
      s.snow(s.t, { count: 19 })
  ),
  łącznie: story(
    'peach',
    (s) =>
      s.table(252) +
      s.item('coffee', 95, 158, 143) +
      s.item('plus', 191, 165, 53) +
      s.repeat(3, (i) => detail(s, 'donut', 247 + 69 * i, 163, 91, 6 * s.bob)) +
      s.line('M87 228H400', 'navy', 6) +
      s.item('cash', 245, 279, 162, 5, { amount: 20 })
  ),
  telefoniczny: story(
    'mint',
    (s) =>
      neighbour(s, 'gran', 107, 307, 196, 'talk') +
      neighbour(s, 'son', 366, 308, 148, 'hold', true) +
      s.item('receiver', 175, 160, 91, -18) +
      s.item('receiver', 310, 193, 88, -12, { flip: true }) +
      s.item('audio', 244, 100, 123)
  ),
  przeżycie: story(
    'sky',
    (s) =>
      s.shadow(233, 308, 161) +
      s.at(
        225,
        200,
        s.raised('M-136 23L-107-86Q-102-114-76-114H76Q103-114 108-86L136 23Z', 'coral', 7) +
          s.box(0, -46, 197, 107, 19, 'sky') +
          s.portrait('cat', 'shock', -47, -35, 84, { angle: 6 * s.wave }) +
          s.portrait('pup', 'worry', 47, -35, 84, { angle: 6 * s.wave }) +
          s.both((d) => s.box(102 * d, 71, 44, 55, 12, 'navy')) +
          s.raised(s.pill(0, 35, 281, 86, 24), 'red', 9) +
          s.both((d) => s.oval(95 * d, 33, 24, 21, 'cream')) +
          s.line('M-41 37H41', 'navy', 12),
        { angle: 4 * s.wave }
      ) +
      s.item('surprise', 399, 94, 83, 13 * s.ring)
  ),
  kawał: story(
    'butter',
    (s) =>
      neighbour(s, 'man', 130, 299, 225, 'laugh') +
      neighbour(s, 'husband', 363, 305, 187, 'think', true) +
      s.say('tears', 235, 79, 139, 145, 148)
  ),
  prowincja: story(
    'sky',
    (s) =>
      ridge(s) +
      meadow(s, true) +
      cabin(s, 129, 249, 0.95) +
      tree(s, 42, 255, 0.62) +
      s.item('chick', 203, 292, 76, 6 * s.wave) +
      marker(s, 354, 295, 1.08) +
      cabin(s, 355, 142, 0.31)
  ),
  przeciwnie: story(
    'rose',
    (s) =>
      s.line('M239 34V313', '#9f737b', 6, 0.46) +
      s.pal('mouse', 'sleep', 113, 299, 165, { head: 16, pose: 'chest' }) +
      s.pal('mouse', 'delight', 361, 299, 165, { pose: 'cheer', jump: 24 * s.hop }) +
      s.table(262) +
      s.both((d) => s.at(240 + d * 122, 279, s.item('openBook', 0, 0, 146, 3 * d), { sy: 0.5 })) +
      s.zzz(171, 133, s.t, { size: 23, tone: 'plum' }) +
      s.item('bulb', 346, 78 - 11 * s.hop, 100, 6 * s.wave)
  ),
  przedsiębiorstwo: story(
    'butter',
    (s) =>
      civic(s, 'factory', 294, 140, 223) +
      neighbour(s, 'husband', 116, 308, 176, 'wave') +
      s.item('truck', 325, 253, 165, 2 * s.bob)
  ),
  tryb: story(
    'lilac',
    (s) =>
      s.item('phone', 189, 178, 286, -8, { mark: 'silent' }) +
      civic(s, 'gear', 327, 184, 179) +
      s.item('moon', 369, 71, 91, -4)
  ),
  delikatnie: story(
    'mint',
    (s) =>
      s.pal('bear', 'shy', 118, 306, 211, { pose: 'heart' }) +
      s.item('soup', 339, 224, 193) +
      s.say('salt', 241, 85, 157, 168, 160, { angle: -8 * s.wave })
  ),
  turysta: story(
    'sky',
    (s) =>
      ridge(s) +
      tree(s, 393, 310, 1.16) +
      neighbour(s, 'man', 168, 314, 203, 'ask') +
      backpack(s, 98, 253, 0.94, -11, 'gold') +
      s.item('map', 262, 246, 126, -6 * s.bob)
  ),
  kraina: story(
    'sky',
    (s) =>
      ridge(s) +
      water(s, s.t, 198) +
      tree(s, 50, 311, 1.3) +
      tree(s, 126, 287, 0.74) +
      boat(s, 319, 261, 1.03, 5 * s.bob) +
      s.item('sun', 386, 62, 107)
  ),
  lokal: story(
    'peach',
    (s) =>
      s.item('shop', 221, 183, 300, 0, { mark: 'mirror' }) +
      civic(s, 'scissors', 321, 199, 139, -7) +
      s.glint(192, 97, 19)
  ),
  wstawić: story(
    'sky',
    (s) =>
      s.item('wash', 318, 170, 253) +
      s.item(
        'shirt',
        100 + 206 * s.accent,
        158 + 34 * s.accent,
        144 - 66 * s.accent,
        53 * s.accent
      ) +
      s.arrow(72, 73, 206, 93, { tone: 'navy', width: 11 }),
    0.19
  ),
  farma: story(
    'sky',
    (s) =>
      meadow(s) +
      tree(s, 415, 242, 1.01) +
      cabin(s, 237, 200, 0.91) +
      s.repeat(4, (i) =>
        s.item('sheep', 75 + i * 110, 265 - 9 * s.swing(s.t, 2, i / 4), 117, 5 * i - 11)
      )
  ),
  deska: story(
    'mint',
    (s) =>
      s.shadow(236, 279, 188) +
      s.at(
        238,
        178,
        s.raised(s.pill(0, 0, 397, 129, 11), 'wood', 11) +
          s.line('M-168-44H27M65-44h89', '#ffdaab', 7) +
          s.line(
            'M-166 15Q-110-4-68 7C-30 20-34-31 31-20Q97-1 177-12M-159 43Q-4 17 74 34T186 24',
            '#995328',
            6
          ) +
          s.oval(33, 7, 28, 12, '#8e4a27') +
          s.oval(29, 6, 16, 6, '#b36333'),
        { angle: -19 + 2 * s.bob }
      ) +
      s.glint(386, 99)
  ),
  filmik: story(
    'lilac',
    (s) =>
      laptop(s, 242, 189, 365, s.item('tap', 0, -14, 99) + s.item('play', 0, -9, 58, 4 * s.bob)) +
      s.item('drop', 364, 232 + 31 * s.bob, 66)
  ),
  pustynia: story(
    'butter',
    (s) =>
      s.sun(358, 88, 49, s.t) +
      s.path('M-15 177Q128 99 252 185Q368 228 498 178V360H-15Z', 'gold') +
      s.path('M0 224C143 317 332 129 480 242V360H0Z', 'orange') +
      s.line('M146 245V125M89 166V184Q89 201 146 201M197 138V163Q194 176 146 176', 'leaf', 28) +
      s.line('M140 145v82M85 169v16M193 139v17', '#b5dd76', 5) +
      s.item('flower', 150, 113, 53, 4 * s.wave) +
      s.oval(144, 262, 52, 9, 'wood', 0.59) +
      s.line('M266 264h94M60 312h110M367 289h33', '#ffde8d', 5)
  ),
  ambasador: story(
    'sky',
    (s) =>
      columns(s, 348, 237, 191) +
      neighbour(s, 'chief', 131, 302, 214, 'talk') +
      civic(s, 'flag', 55, 123, 89, 6 * s.wave) +
      s.item('globe', 295, 245, 156, -8 * s.wave)
  ),
  tlen: story(
    'mint',
    (s) =>
      s.window(203, 168, 194, 196, {
        open: s.accent,
        sky: 'day',
        inside: s.item('cloud', 0, -15, 137),
      }) +
      s.line(
        'M154 144C177 73 286 195 385 131Q436 89 371 89M177 185Q315 240 382 184',
        'paper',
        10,
        0.57 + 0.42 * s.accent
      ) +
      s.item('leaf', 329 + 69 * s.accent, 234 + 30 * s.bob, 89, 16 * s.wave)
  ),
};
