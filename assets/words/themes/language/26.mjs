import { story } from '../phrases/stage.mjs';
import { leaf } from '../everyday/stage.mjs';
import { cake, bun, plate, knife } from '../everyday/kitchen.mjs';
import { shirt } from '../everyday/wardrobe.mjs';
import { raspberry } from '../everyday/produce.mjs';
import { cabin, fox, tree, meadow, paws, marker } from './trail.mjs';
import { water, boat } from '../world/scenery.mjs';
import { civic, columns, crowd } from './public.mjs';
import { neighbour, detail, profession, microphone, shelves, laptop } from './frequent.mjs';

/** Wind bends the whole stem at the base. The curled centre stays inside the outer petals. */
function rose(s) {
  const opening = 0.89 + 0.11 * s.accent;
  return (
    s.shadow(232, 314, 117) +
    s.at(
      226,
      309,
      s.line('M0 0Q35-102 21-163', 'pine', 14) +
        s.path('M15-31L4-54L22-46M25-78L44-95L24-98Z', 'pine') +
        s.line('M12-39Q-31-80-61-75M17-44Q63-43 92-75', 'pine', 6) +
        leaf(s, -34, -68, 219, 1.34) +
        leaf(s, 48, -53, -20, 1.24, 'teal') +
        s.at(
          24,
          -190,
          s.path('M-6 87Q-67 57-95 59Q-81 85-22 98Q27 110 86 55Q59 51 24 61Z', 'pine') +
            s.at(
              0,
              0,
              s.path(
                'M-86-13Q-123-45-83-67Q-71-96-31-77Q8-109 48-84Q93-92 97-49Q133-21 99 5L37 39Z',
                '#bc244a'
              ) +
                s.path(
                  'M-83-41Q-74-84-30-65Q4-98 45-73Q86-71 92-48Q40-54 21-29L-33-2Z',
                  '#fe7c85'
                ) +
                s.path('M-61 7Q-80-41-34-53Q5-79 45-53C80-57 96-26 72 5L10 47Z', 'red') +
                s.path('M-49-33C-31-60 24-69 49-42C82-10 33 3-10 17Q-44 15-49-33Z', '#9b2248') +
                s.path(
                  'M-42-21Q-51-53-4-55Q41-58 43-34Q44-15 9-12Q-10-12-10-27Q-7-40 7-34Q21-33 10-26Q34-25 23-38Q9-51-15-41Q-36-28-15-10L10-1L-14 8Z',
                  '#ff8a87'
                ) +
                s.path('M-60-31Q5-17 42 21L21 51Q-52 33-60-31Z', '#ec3959') +
                s.path('M-109-40C-94-48-66-34-42-16Q14 21 5 76Q-89 66-109-40Z', 'coral') +
                s.path(
                  'M82-47Q122-66 132-31Q106-36 106-11C106 71 29 104-50 71Q-14 17 26-9Q68-27 82-47Z',
                  'red'
                ) +
                s.path('M93-39Q113-54 132-31Q102-39 62-2Q73-19 93-39Z', '#ff9294') +
                s.path('M-119-20C-131 4-93 72-40 85Q15 94 60 61C-4 64-15-1-119-20Z', '#cc2546') +
                s.path(
                  'M-124-25Q-109-36-75-22C-17-1-6 54 74 52Q16 84-20 62Q-73 45-95-1Z',
                  '#f24054'
                ) +
                s.line(
                  'M-110-24Q-71-19-50-1M-19 30Q19 61 46 58M24 7Q71-14 82-32',
                  '#ff9896',
                  6,
                  0.87
                ),
              { scale: opening }
            ),
          { angle: -7 + 4 * s.bob }
        ) +
        s.glint(-62, -232, 14) +
        s.glint(100, -76, 12, 0.27),
      { angle: 4 * s.wave }
    )
  );
}

function dragon(s) {
  const flame = s.hold(s.t, 0.15, 0.41, 0.69, 0.89);
  const nod = s.shake(s.t, 0.32, 0.6, 3);
  return (
    s.shadow(184, 305, 156) +
    s.at(
      171,
      209,
      s.path('M-34 46Q-76 25-97-15L-117-61L-70-48L-57-88L-11-46Z', 'pine') +
        s.line('M-26 0L-91-46M-25 6L-54-57', '#8fc774', 6),
      { angle: 16 * s.bob }
    ) +
    s.path('M190 170C94 108 148 285 39 252C70 328 204 281 221 261Z', 'teal') +
    s.raised('M151 191Q129 132 218 151Q275 187 268 254Q245 313 171 284Z', 'leaf', 9) +
    s.oval(226, 237, 42, 45, 'cream') +
    s.box(162, 283, 60, 31, 16, 'pine') +
    s.box(258, 283, 48, 31, 14, 'pine') +
    s.at(
      218,
      128,
      s.path('M-77 0L-106-21L-78-32L-83-70L-41-53L-22-99L-3-60Z', 'gold') +
        s.raised('M-73 21C-110-80 54-107 61-19Q126-35 111 27Q105 52 47 49Q8 79-43 50Z', 'leaf', 8) +
        s.path('M-37 42Q-8 52 44 31H107Q87 67 22 61Q-5 65-37 42Z', 'cream') +
        s.oval(20, -20, 22, 25, 'paper') +
        s.oval(26, -19, 15, 20, '#382130') +
        s.oval(23, -28, 6, 7, 'paper') +
        s.oval(78, -3, 6, 5, 'pine') +
        s.oval(97, -9, 5, 4, 'pine') +
        s.line('M23 23Q44 43 104 26', '#702638', 9) +
        s.path('M39 32L52 46L57 34ZM72 35L81 48L89 33Z', 'paper') +
        s.oval(-10, 14, 17, 9, '#fdab6b') +
        s.at(97, 27, s.item('fire', 70, 0, 151, 87 + 7 * s.ring), { scale: flame }),
      { angle: 3 + 5 * nod }
    )
  );
}

function iceCube(s) {
  const y = 61 + 188 * s.ramp(s.t, 0.15, 0.65) - 145 * (1 - s.ramp(s.t, 0, 0.15));
  return (
    s.table(286) +
    s.oval(216, 277, 156, 31, 'cream') +
    s.raised('M92 154H329Q315 275 243 275H174Q105 261 92 154Z', 'teal', 9) +
    s.line('M322 170C404 154 388 230 306 237', 'teal', 22) +
    s.oval(210, 155, 119, 35, 'paper') +
    s.oval(211, 155, 103, 23, 'wood') +
    s.clip(
      'M0 0H480V155Q197 195 0 159Z',
      s.at(
        203,
        y,
        s.raised(s.pill(0, 0, 101, 98, 17), 'sky', 8) +
          s.line('M-32 9V-27H11', '#fffefa', 9) +
          s.oval(31, 13, 10, 10, '#459ad6', 0.4),
        { angle: 18 + 14 * s.wave }
      )
    ) +
    s.burst(210, 152, 88, s.span(s.t, 0.33, 0.61), { tone: 'wood', count: 6, from: 0.72, to: 1.28 })
  );
}

function colour(s, tone, mark) {
  return (
    s.shadow(243, 307, 164) +
    s.raised(s.pill(236, 161, 281, 235, 37), tone, 9) +
    s.line('M119 130V93Q119 67 157 67H205', 'paper', 10, 0.66) +
    s.at(329, 232, mark, { angle: 5 * s.bob }) +
    s.glint(114, 91, 16)
  );
}

export const pictures = {
  katolicki: story(
    'sky',
    (s) =>
      meadow(s) +
      tree(s, 415, 270, 1.11) +
      detail(s, 'church', 219, 168, 285) +
      s.bird(385, 150, 63, { wing: s.accent, tone: 'paper' })
  ),
  gubernator: story(
    'butter',
    (s) =>
      columns(s, 348, 261, 184) +
      neighbour(s, 'chief', 137, 300, 233, 'wave') +
      s.item('flag', 70, 84, 108, 5 * s.wave)
  ),
  morda: story(
    'mint',
    (s) =>
      s.portrait('dog', 'glad', 225, 136, 250, { look: 1 }) +
      s.table(213) +
      s.both((d) => s.oval(227 + d * 103, 214, 24, 17, 'cream')) +
      detail(s, 'cutlet', 306, 249, 163, -4 * s.bob)
  ),
  postawa: story(
    'lilac',
    (s) =>
      neighbour(s, 'man', 231, 315, 261, 'smile') +
      s.line('M106 42V313M91 313H127', 'navy', 8) +
      s.arrow(365, 288, 365, 56, { tone: 'teal', width: 14, grow: s.accent })
  ),
  utwór: story(
    'rose',
    (s) =>
      s.item('openBook', 221, 217, 286, 5) +
      s.item('song', 174, 144 - 26 * s.bob, 144, -11) +
      s.item('note', 311, 101 - 28 * s.wave, 105, 14) +
      s.glint(108, 70, 21)
  ),
  powstanie: story(
    'peach',
    (s) =>
      civic(s, 'flag', 213, 118, 169, 6 * s.bob) +
      crowd(s, ['bear', 'rabbit', 'panda'], 312, 166, 295, 237, 'cheer', 'serious') +
      s.burst(248, 104, 110, s.span(s.t, 0.26, 0.61))
  ),
  biblia: story(
    'lilac',
    (s) =>
      s.shadow(235, 303, 165) +
      s.at(
        236,
        170,
        s.item('book', 0, 0, 293, 0, { tone: 'wine', mark: 'dots' }) +
          s.box(16, 0, 152, 87, 9, 'wine') +
          s.line('M13-69V65M-31-27H56', 'gold', 20),
        { angle: -10 }
      ) +
      s.glint(304, 106, 22)
  ),
  siedzenie: story(
    'peach',
    (s) =>
      s.raised(s.pill(331, 137, 231, 172, 26), 'navy', 6) +
      s.box(331, 136, 208, 151, 18, 'sky') +
      s.clip(
        s.pill(331, 136, 208, 151, 18),
        s.sun(384, 94, 23, s.t) +
          s.path('M210 181L268 142L346 173L459 124V222H211Z', 'leaf') +
          s.repeat(5, (i) => tree(s, 201 + 88 * (i - s.t), 214, 0.52))
      ) +
      s.line('M67 221H480', '#9f7258', 13) +
      s.shadow(188, 310, 149) +
      civic(s, 'busSeat', 178, 182, 270) +
      s.item('plant', 201, 151, 154, 4 * s.wave) +
      s.line('M112 87L234 226', 'navy', 11) +
      s.box(232, 222, 21, 24, 5, 'red') +
      s.glint(95, 134)
  ),
  organizm: story(
    'mint',
    (s) =>
      neighbour(s, 'son', 193, 313, 256, 'wave') +
      s.item('heart', 201, 220, 68 + 7 * s.bob) +
      s.line('M254 219H289L307 194L320 253L345 170L361 217H425', 'red', 6)
  ),
  klimat: story(
    'dusk',
    (s) =>
      s.item('lamp', 92, 182, 175, -5) +
      s.item('chair', 337, 182, 249) +
      s.item('coffee', 176, 240, 143, -4) +
      s.item('song', 201, 90 + 9 * s.wave, 91, 9)
  ),
  centrala: story(
    'butter',
    (s) =>
      s.item('office', 239, 125, 201) +
      s.line('M240 202V254M80 247V221H392V251', 'navy', 7) +
      s.repeat(3, (i) => s.item('house', 83 + 155 * i, 269, 101, -3 * s.bob)) +
      s.glint(250, 91, 18)
  ),
  szary: story('sky', (s) => colour(s, '#8893a2', shirt(s, 0, 0, 0.76, '#c7c9cd', 8))),
  cywilny: story(
    'peach',
    (s) =>
      columns(s, 230, 257, 260) +
      civic(s, 'wedding', 304, 221, 186, 3 * s.wave) +
      civic(s, 'document', 131, 251, 119, -12)
  ),
  kluczowy: story(
    'mint',
    (s) =>
      s.repeat(3, (i) =>
        s.item('key', 93 + 150 * i, 207, i === 1 ? 223 : 130, i === 1 ? -5 + 7 * s.wave : -19, {
          opacity: i === 1 ? 1 : 0.5,
        })
      ) +
      s.item('star', 231, 56, 91) +
      s.stars(250, 161, 111)
  ),
  wprowadzenie: story(
    'peach',
    (s) =>
      s.item('openBook', 233, 198, 337) +
      s.arrow(88, 67, 140, 126, {
        width: 11,
        tone: 'red',
        bend: 24,
        grow: 0.38 + 0.62 * s.accent,
      }) +
      s.oval(159, 208, 27, 27, 'paper') +
      s.write(1, 159, 208, 38, 'wine') +
      s.glint(138, 141, 16)
  ),
  słuszny: story(
    'mint',
    (s) =>
      s.pal('rabbit', 'joy', 125, 310, 213, { pose: 'point' }) +
      civic(s, 'scales', 334, 164, 203, 4 * s.wave) +
      s.item('tick', 317, 245, 102)
  ),
  poprawka: story(
    'butter',
    (s) =>
      s.item('page', 198, 166, 294, -8) +
      s.line('M117 181l118-14', 'red', 9) +
      s.item('pen', 268 + 63 * s.accent, 153 - 13 * s.bob, 171, 11) +
      s.item('tick', 335, 257, 106)
  ),
  argument: story(
    'sky',
    (s) =>
      s.pal('panda', 'talk', 107, 310, 179, { pose: 'point' }) +
      s.say('cake', 235, 100, 167, 128, 157) +
      s.pal('cat', 'love', 371, 303, 181, { side: -1 }) +
      s.item('clock', 244, 262, 99, 0, { speed: 1 })
  ),
  wampir: story(
    'night',
    (s) =>
      s.moon(393, 73, 35) +
      s.path(
        'M159 217L69 158Q144 140 241 166Q320 138 403 158L316 214L406 331Q244 276 64 331Z',
        'wine'
      ) +
      s.path('M174 186Q142 244 112 316Q188 302 226 319H301Q368 303 385 322L306 180Z', '#272340') +
      s.path('M179 217L220 317H264L303 213Z', 'paper') +
      s.portrait('wolf', 'glad', 238, 147, 227) +
      s.path('M212 197L219 227L230 201ZM245 201L256 227L264 196Z', '#fffdf1') +
      s.at(
        239,
        269,
        s.solid('M0 0L-49-25Q-60-29-58 21Q-53 34-1 13L50 31Q59 21 55-18Q50-27 0 0Z', 'red', 6) +
          s.box(0, 5, 21, 23, 6, 'gold'),
        { angle: 6 * s.wave }
      ) +
      s.repeat(2, (i) =>
        s.at(
          59 + i * 35,
          72 - i * 32 + 12 * s.wave,
          s.path('M-28 3Q-22-17-1-3Q21-14 28 3Q15-2 12 7Q5 3 0 13Q-7 4-13 9Q-14 1-28 3Z', 'navy'),
          { sy: 0.81 + 0.39 * s.swing(s.t, 4, i * 0.24) }
        )
      )
  ),
  depresja: story(
    'lilac',
    (s) =>
      neighbour(s, 'woman', 118, 306, 191, 'sad') +
      s.item('rain', 126, 78, 139, 3 * s.bob) +
      neighbour(s, 'doctor', 365, 309, 207, 'talk', true) +
      s.item('heart', 259, 145, 78, 8 * s.wave)
  ),
  kostka: story('peach', iceCube, 0.295),
  litość: story(
    'mint',
    (s) =>
      s.pal('pup', 'worry', 149, 311, 233, { pose: 'heart' }) +
      s.say('heart', 343, 103, 171, 219, 159) +
      s.item('film', 357, 256, 140, -9)
  ),
  gdziekolwiek: story(
    'sky',
    (s) =>
      s.item('map', 241, 178, 315, -5) +
      s.item('case', 125, 253, 152, -12) +
      s.item('pin', 163, 111 - 8 * s.bob, 74, -6) +
      s.item('pin', 357, 213 + 9 * s.wave, 78, 12)
  ),
  wiecznie: story(
    'peach',
    (s) =>
      s.item('infinity', 242, 174, 373) +
      s.item('key', 109, 192 + 24 * s.wave, 109, 20 * s.bob) +
      s.item('key', 381, 170 - 24 * s.wave, 102, 180 - 20 * s.bob) +
      s.item('why', 237, 67, 81, -4 * s.wave)
  ),
  starożytny: story(
    'butter',
    (s) =>
      columns(s, 193, 298, 305) +
      civic(s, 'scroll', 347, 226, 162, 9) +
      s.item('pen', 399, 162, 113, 6 * s.wave) +
      s.glint(105, 135)
  ),
  różowy: story('mint', (s) => colour(s, 'pink', s.item('flower', 0, 0, 145, 4, { tone: 'pink' }))),
  rzut: story(
    'sky',
    (s) => {
      const f = s.ramp(s.t, 0.12, 0.76);
      return (
        s.shadow(359, 303, 85) +
        s.raised('M282 181H433L409 299H307Z', 'teal', 7) +
        s.oval(358, 181, 77, 18, 'navy') +
        s.line('M320 217l9 54M357 217v54M393 217l-8 54', '#195870', 8, 0.62) +
        s.hand(98, 163, 113, { angle: 43, pose: 'open', whose: 'dzejson' }) +
        s.at(
          102 + 254 * f,
          152 + 45 * f - 413 * f * (1 - f),
          s.raised(s.scallop(0, 0, 32, 8), 'paper', 5) +
            s.line('M-16-15l29 12-15 17 20 4', 'steel', 4),
          { angle: 540 * f, opacity: s.hold(s.t, 0, 0.1, 0.69, 0.78) }
        ) +
        s.motion(144, 122, 50, { angle: -47, tone: 'blue', opacity: s.accent })
      );
    },
    0.48
  ),
  wezwanie: story(
    'mint',
    (s) =>
      s.shadow(234, 306, 159) +
      s.letter(196, 221, 259, { open: s.accent, sheet: s.item('surprise', 0, -7, 84) }) +
      civic(s, 'fileStamp', 344, 239, 144, 14),
    0.59
  ),
  inspektor: story('butter', (s) =>
    profession(s, 'inspector', 'fridge', 'show', s.item('lens', 287, 224, 145, -14 + 5 * s.wave))
  ),
  pułapka: story(
    'rose',
    (s) =>
      s.table(266) +
      s.line('M86 261H392L135 96M324 262L312 212', 'wood', 19) +
      s.line('M134 98L131 265', 'navy', 9) +
      s.item('price', 239, 125, 124, 3 * s.wave) +
      s.item('cheese', 225, 232 - 13 * s.hop, 114, 9) +
      s.portrait('mouse', 'love', 373, 230, 112, { angle: -5 })
  ),
  powszechny: story(
    'peach',
    (s) =>
      crowd(s, ['dog', 'cat', 'bear'], 308, 154, 302, 239, 'cheer', 'glad') +
      s.repeat(3, (i) =>
        s.item('smile', 85 + i * 151, 85 + 8 * s.swing(s.t, 2, i / 5), 91, -7 + i * 6)
      )
  ),
  słynny: story(
    'lilac',
    (s) =>
      plate(s, 230, 282, 172) +
      cake(s, 232, 193, 1.04) +
      s.both((d) => s.item('camera', 236 + d * 156, 109, 115, d * 11)) +
      s.stars(242, 119, 124)
  ),
  brązowy: story('butter', (s) => colour(s, '#884626', s.item('chocolate', 0, 0, 166, -14))),
  gniew: story(
    'rose',
    (s) =>
      s.portrait('bear', 'mad', 237, 200, 270, { angle: 3 * s.ring }) +
      s.both((d) => s.puff(229 + d * 144, 186 - 54 * s.accent, 52, s.after(s.t, 0.19))) +
      s.item('fire', 237, 73, 109, 5 * s.bob)
  ),
  smok: story('butter', dragon),
  codzienny: story(
    'mint',
    (s) =>
      s.item('tram', 147, 226, 251) +
      s.raised(s.pill(236, 85, 402, 90, 18), 'paper', 7) +
      s.repeat(7, (i) => s.item('yes', 73 + 54 * i, 86, 42, 6 * s.swing(s.t, 2, i / 7))) +
      s.pal('mouse', 'worry', 369, 322, 141, { pose: 'run', lean: -9, side: -1 })
  ),
  naprzód: story(
    'sky',
    (s) =>
      meadow(s, true) +
      paws(s, 67, 304, 335, 278, 7) +
      fox(s, s.t, 176 + 62 * s.wave, 296, 1.14, { step: s.swing(s.t, 4), pack: true }) +
      marker(s, 390, 263, 0.78) +
      s.arrow(228, 54, 401, 54, { width: 12, tone: 'pine', grow: 0.65 + 0.35 * s.accent })
  ),
  wczorajszy: story(
    'peach',
    (s) =>
      s.table(257) +
      s.item('soup', 127, 209, 187, -3 * s.bob) +
      detail(s, 'yesterday', 337, 125, 201, 8) +
      s.arrow(365, 270, 240, 253, { bend: 20, width: 10, tone: 'plum' })
  ),
  autostrada: story(
    'sky',
    (s) =>
      s.path('M-10 146Q124 89 240 140Q318 104 502 134V360H-10Z', 'leaf') +
      s.path('M190 125H290L505 375H-25Z', '#4a5578') +
      s.path('M236 125H244L255 360H225Z', 'gold') +
      s.both((d) =>
        s.repeat(4, (i) =>
          s.at(240 + d * (32 + i * 21), 144 + 53 * i, s.line('M0 0v22', 'paper', 4), {
            angle: -21 * d,
          })
        )
      ) +
      civic(s, 'topCar', 143 + 25 * s.wave, 255 - 45 * s.wave, 95, 119, 'coral') +
      civic(s, 'topCar', 320 + 21 * s.bob, 220 + 37 * s.bob, 74, -119, 'teal') +
      s.item('sun', 353, 63, 102)
  ),
  czym: story(
    'butter',
    (s) =>
      s.table(271) +
      cake(s, 160, 197, 0.92) +
      knife(s, 335, 119, 11, 0.74) +
      s.item('why', 384, 97, 96, 7 * s.bob)
  ),
  aresztowanie: story(
    'sky',
    (s) =>
      detail(s, 'policeCar', 146, 231, 236) +
      s.item('lock', 349, 164, 188, 5 * s.wave) +
      s.item('surprise', 121, 76, 96, -6 * s.bob)
  ),
  środkowy: story(
    'lilac',
    (s) =>
      s.repeat(3, (i) =>
        civic(s, 'busSeat', 94 + 146 * i, 210, 161, 0, i === 1 ? 'gold' : 'blue')
      ) +
      s.arrow(240, 35, 240, 117 + 8 * s.bob, { tone: 'red', width: 12 }) +
      s.glint(287, 148)
  ),
  flota: story(
    'sky',
    (s) =>
      water(s, s.t, 153) +
      boat(s, 236, 200, 1.3, 4 * s.wave) +
      s.both((d) => boat(s, 242 + d * 143, 258 + 9 * s.wave * d, 0.93, 6 * s.bob * d)) +
      s.item('sun', 374, 73, 110)
  ),
  zdrada: story(
    'rose',
    (s) =>
      s.pal('dog', 'cry', 118, 307, 187, { pose: 'shy' }) +
      s.item('shop', 363, 171, 198, 0, { mark: 'cake' }) +
      s.item('broken', 226, 96, 129, -8 + 7 * s.ring)
  ),
  unia: story(
    'sky',
    (s) =>
      s.oval(242, 179, 146, 146, 'blue') +
      s.repeat(12, (i) => s.at(240, 175, s.item('star', 0, -119, 37, -30 * i), { angle: 30 * i })) +
      s.item('globe', 243, 177, 154, 6 * s.wave) +
      s.glint(327, 103)
  ),
  cykl: story(
    'mint',
    (s) =>
      s.item('shirt', 231, 82, 135, 5 * s.bob) +
      s.item('wash', 337, 242, 151, 1.5 * s.wave) +
      s.item('chair', 130, 237, 157) +
      s.arrow(307, 55, 400, 159, { tone: 'pine', width: 10, bend: 37 }) +
      s.arrow(261, 286, 193, 286, { tone: 'pine', width: 10, bend: 18 }) +
      s.arrow(76, 155, 148, 69, { tone: 'pine', width: 10, bend: 26 })
  ),
  wyprawa: story(
    'sky',
    (s) =>
      meadow(s, true) +
      detail(s, 'mountain', 342, 130, 203) +
      tree(s, 72, 235, 1.2) +
      fox(s, s.t, 183 + 38 * s.wave, 308, 1.14, {
        pack: true,
        step: s.swing(s.t, 4),
        prop: s.item('map', 28, -4, 106),
      }) +
      s.item('compass', 391, 256, 109, -10)
  ),
  kobiecy: story(
    'lilac',
    (s) =>
      neighbour(s, 'woman', 158, 304, 237, 'talk') +
      microphone(s, 321, 183, 124, -7) +
      s.item('audio', 365, 65, 123) +
      s.glint(369, 146)
  ),
  odpowiednio: story(
    'sky',
    (s) =>
      s.sun(388, 73, 39, s.t) +
      s.pal('pup', 'joy', 206, 319, 261, { pose: 'wave' }) +
      s.item('glasses', 206, 158, 142, 3 * s.wave, { tone: 'blue' }) +
      s.item('scarf', 202, 236, 136) +
      s.item('yes', 386, 209, 108)
  ),
  róża: story('mint', rose),
  wkurzyć: story(
    'rose',
    (s) =>
      s.pal('cat', 'mad', 115, 303, 207, { pose: 'point', head: 6 * s.ring }) +
      s.item('printer', 353, 211, 172, 4 * s.ring) +
      s.item('bolt', 254, 86, 109, -14) +
      s.puff(373, 112, 54, s.t, { tone: '#978c9b' })
  ),
  ukończyć: story(
    'butter',
    (s) =>
      civic(s, 'graduate', 133, 175, 209, -5, 'glad') +
      s.item('diploma', 326, 207, 191, 8) +
      s.confetti() +
      s.item('tick', 360, 73, 91, -6 * s.wave)
  ),
  potencjalny: story(
    'mint',
    (s) =>
      s.pal('panda', 'puzzled', 105, 315, 181, { pose: 'think' }) +
      s.thought(
        303,
        118,
        273,
        156,
        s.item('plate', -41, 7, 111) + s.item('why', 52, 8, 66, 8 * s.wave),
        { to: [160, 149] }
      ) +
      detail(s, 'sink', 357, 256, 141, 3 * s.bob)
  ),
  porządny: story(
    'peach',
    (s) =>
      s.table(266) +
      plate(s, 233, 237, 190) +
      detail(s, 'cutlet', 197, 192, 168) +
      bun(s, 336, 199, 0.48) +
      s.item('tick', 343, 71, 99, -6 * s.bob) +
      s.steam(169, 122, s.t)
  ),
  online: story(
    'mint',
    (s) =>
      laptop(
        s,
        239,
        197,
        389,
        s.repeat(4, (i) =>
          s.at(
            -40 + 79 * (i % 2),
            -38 + 51 * Math.floor(i / 2),
            s.box(0, 0, 72, 45, 5, 'paper') +
              s.portrait(['pup', 'cat', 'pig', 'fox'][i], 'talk', 0, 2, 41, { phase: i / 4 })
          )
        )
      ) + s.item('wifi', 395, 61, 126, -6 * s.wave)
  ),
  słabo: story(
    'peach',
    (s) =>
      s.item('stairs', 152, 204, 192) +
      s.pal('cat', 'worry', 163, 173, 124, { pose: 'shrug' }) +
      s.item('phone', 337, 162, 210, -6, { mark: 'wifi' }) +
      s.at(
        337,
        162,
        s.box(0, 0, 98, 118, 8, 'paper') +
          s.repeat(4, (i) =>
            s.box(-32 + 22 * i, 19 - i * 8, 15, 19 + i * 16, 6, i ? 'steel' : 'red')
          ),
        { angle: -6 }
      ) +
      s.item('surprise', 418, 130, 65, -7 * s.bob)
  ),
  rozwalić: story(
    'sky',
    (s) =>
      neighbour(s, 'baby', 111, 302, 139, 'sleep') +
      s.repeat(6, (i) => {
        const fall = s.hold(s.t, 0.16 + i * 0.03, 0.51 + i * 0.03, 0.8, 0.99);
        return s.at(
          292 + (i % 2 ? -1 : 1) * fall * (52 + 12 * i),
          269 - 39 * i * (1 - fall) - 52 * fall * (1 - fall),
          s.raised(s.pill(0, 0, 48, 37, 5), ['red', 'teal', 'gold'][i % 3], 6),
          { angle: fall * (i % 2 ? 70 : -47) }
        );
      }) +
      s.puff(338, 234, 64, s.span(s.t, 0.47, 0.83)),
    0.49
  ),
  personel: story(
    'mint',
    (s) =>
      s.repeat(3, (i) =>
        civic(s, ['clerk', 'cashier', 'courier'][i], 91 + 145 * i, 208, 156, -3 + 3 * i, 'wave')
      ) +
      s.item('bell', 244, 76, 108, 9 * s.bob) +
      s.line('M42 300H437', 'wood', 12)
  ),
  doradca: story(
    'butter',
    (s) =>
      civic(s, 'clerk', 122, 212, 190, -3, 'show') +
      s.say('bulb', 217, 93, 163, 165, 161) +
      s.pal('mouse', 'puzzled', 366, 306, 153, { side: -1, pose: 'think' })
  ),
  kurtka: story(
    'sky',
    (s) =>
      s.shadow(234, 311, 154) +
      s.at(
        238,
        183,
        s.raised(s.pill(0, -95, 152, 112, 54), 'teal', 8) +
          s.oval(0, -102, 61, 36, 'pine') +
          s.both((d) =>
            s.at(
              0,
              0,
              s.raised('M65-99Q105-110 118-63L164 69L119 87L71-13Z', 'teal', 6) +
                s.line('M125 86l38-14', 'navy', 14),
              { sx: d }
            )
          ) +
          s.raised(s.pill(0, 6, 194, 225, 24), 'teal', 7) +
          s.repeat(4, (i) => s.line(s.d`M-92 ${-63 + 48 * i}h184`, '#1b787d', 5, 0.73)) +
          s.line('M0-102V113', '#e5f7ea', 7) +
          s.box(0, -76, 13, 28, 5, 'gold') +
          s.both((d) => s.at(0, 0, s.line('M32 77l39-38', 'navy', 8), { sx: d })),
        { angle: 4 * s.wave }
      ) +
      s.glint(148, 130)
  ),
  parking: story(
    'mint',
    (s) =>
      detail(s, 'parking', 215, 188, 298, 1 * s.bob) +
      s.raised(s.pill(356, 100, 124, 111, 15), 'blue', 7) +
      s.write('P', 354, 98, 74, 'paper') +
      s.glint(387, 66)
  ),
  sok: story('peach', (s) => {
    const wave = 5 * s.bob;
    return (
      s.table(283) +
      s.shadow(233, 285, 156) +
      s.raised(
        'M138 85 Q138 73 152 71 Q220 60 308 71 Q322 73 322 85 L300 261 Q298 283 230 283 Q162 283 160 261Z',
        'sky',
        5,
        '#567c9e'
      ) +
      s.path('M143 84H317L294 261 Q235 282 166 261Z', '#fffbea', 0.86) +
      s.path('M152 123H307L289 253Q242 270 172 253Z', '#c0274e') +
      s.path('M154 129Q199 164 304 129L293 216Q232 244 166 222Z', '#e43357') +
      s.oval(230, 125, 78, 14 + wave * 0.54, '#ff7381') +
      s.line('M151 79Q221 62 308 79', '#768ea3', 5, 0.65) +
      s.at(
        247,
        175,
        s.line('M0 0L28-127H86', '#186678', 16) + s.line('M-3-7L24-131H86', 'teal', 10),
        { angle: 5 * s.wave }
      ) +
      s.line('M161 92L171 158M176 179L179 199', '#fffefa', 10, 0.9) +
      s.line('M142 84Q219 100 319 84', '#fffefe', 7) +
      s.repeat(5, (i) => {
        const f = s.after(s.t * 2, i / 5);
        return s.oval(206 + (i % 3) * 26, 236 - 92 * f, 4, 4, '#ffbba0', s.beat(f, 0, 1));
      }) +
      raspberry(s, 130, 243, 0.6, -15) +
      raspberry(s, 341, 253, 0.5, 14) +
      s.glint(302, 148, 19)
    );
  }),
  pojedynczy: story(
    'lilac',
    (s) =>
      s.table(290) +
      s.repeat(2, (i) => s.item('shoe', 107 + 34 * i, 138 + 72 * i, 137, -9, { tone: 'sky' })) +
      s.item('shoe', 340, 182 - 14 * s.hop, 171, 8) +
      s.oval(344, 88, 31, 31, 'teal') +
      s.write(1, 344, 86, 36, 'paper')
  ),
  wzgórze: story(
    'sky',
    (s) =>
      s.sun(85, 77, 34, s.t) +
      s.path('M-25 342Q221-54 512 282V360H-25Z', 'leaf') +
      s.path('M155 360Q368 288 244 246Q194 225 270 152Q183 212 219 252Q293 293 30 360Z', 'cream') +
      cabin(s, 258, 168, 0.77) +
      tree(s, 374, 245, 0.87) +
      tree(s, 126, 259, 0.65)
  ),
  raj: story(
    'butter',
    (s) =>
      s.item('cloud', 208, 228, 367) +
      s.pal('cat', 'delight', 232, 223, 174, { pose: 'cheer', jump: 15 * s.hop }) +
      s.item('pot', 97, 218, 122, -14 + 6 * s.wave) +
      s.item('price', 364, 116, 116, 22) +
      s.stars(241, 132, 174)
  ),
  administracja: story(
    'sky',
    (s) =>
      s.item('block', 128, 163, 238) +
      civic(s, 'clerk', 340, 200, 189, 4, 'show') +
      s.item('wrench', 228, 237, 123, 18 * s.wave) +
      s.glint(291, 257)
  ),
  zrealizować: story(
    'mint',
    (s) =>
      s.item('planner', 209, 168, 288, -6) +
      s.item('tick', 317, 243, 156, 3 * s.wave) +
      s.burst(318, 235, 77, s.span(s.t, 0.24, 0.68), { tone: 'gold', count: 9 })
  ),
  żywność: story(
    'butter',
    (s) =>
      s.shadow(245, 309, 156) +
      s.raised('M89 161H390L363 304H122Z', 'wood', 8) +
      s.item('milk', 185, 133, 158, -6) +
      s.item('bread', 309, 119, 189, 14) +
      s.item('apple', 239, 169, 121, -4 * s.wave) +
      s.repeat(3, (i) => s.box(240, 191 + 43 * i, 315 - i * 18, 32, 8, 'orange')) +
      s.both((d) => s.line(s.d`M${240 + 97 * d} 185v98`, 'cream', 13, 0.6))
  ),
  sprzeciw: story(
    'rose',
    (s) =>
      s.pal('bear', 'mad', 116, 302, 203, { pose: 'point' }) +
      s.say('no', 232, 82, 151, 154, 139) +
      detail(s, 'vacuum', 351, 212, 192, -6 * s.bob)
  ),
  postępowanie: story(
    'peach',
    (s) =>
      s.pal('cat', 'oops', 119, 276, 197, { pose: 'shy' }) +
      s.pal('bear', 'skeptic', 339, 277, 212, { pose: 'point', side: -1 }) +
      s.table(235) +
      s.item('chocolate', 195 + 46 * s.accent, 240, 136, 68) +
      s.item('why', 259, 79, 89, 6 * s.wave)
  ),
  napad: story(
    'night',
    (s) =>
      s.item('film', 325, 106, 173, 3 * s.bob) +
      s.pal('pig', 'laugh', 142, 302, 205, { pose: 'hug', head: -8 }) +
      s.item('popcorn', 310, 248 - 18 * s.hop, 137, 9 * s.bob) +
      s.both((d) => s.oval(297 + 47 * d, 186 - 35 * s.hop, 10, 9, 'paper'))
  ),
  położenie: story(
    'mint',
    (s) =>
      s.item('block', 206, 156, 241) +
      s.item('shop', 206, 244, 171) +
      s.item('pin', 357, 131 - 10 * s.hop, 137, 6 * s.wave) +
      s.arrow(370, 247, 294, 173, { width: 11, tone: 'plum' })
  ),
  nareszcie: story(
    'butter',
    (s) =>
      s.item('planner', 112, 177, 188, -5) +
      s.item('tick', 142, 191, 67) +
      s.pal('cat', 'delight', 344, 302, 208, { pose: 'cheer', jump: 29 * s.hop }) +
      s.confetti()
  ),
  wspólnota: story(
    'mint',
    (s) =>
      s.item('block', 242, 128, 203) +
      crowd(s, ['pig', 'pup', 'panda'], 312, 151, 296, 240, 'wave', 'glad') +
      s.item('heart', 398, 74, 63, 7 * s.wave)
  ),
  funkcjonować: story(
    'butter',
    (s) =>
      civic(s, 'gear', 301, 171, 226) +
      civic(s, 'gear', 158, 97, 135, -720 * s.t) +
      s.item('coffee', 121, 235, 143) +
      s.item('bolt', 231, 179, 93, -10)
  ),
  zjawisko: story(
    'night',
    (s) =>
      s.item('moon', 62, 55, 80) +
      s.repeat(4, (i) =>
        s.at(
          157 + i * 82,
          134 - i * 34,
          s.line('M-100-12L0 39', 'sky', 6) + s.item('star', 1, 41, 57),
          { angle: 7 * s.wave, opacity: 0.85 - i * 0.13 }
        )
      ) +
      s.path('M-1 343L117 195L207 251L253 205L407 326L485 201V360H-1Z', 'navy') +
      s.item('lens', 341, 227, 159, 12 * s.wave)
  ),
  aktywność: story(
    'sky',
    (s) =>
      meadow(s, true) +
      s.item('sofa', 83, 221, 135) +
      s.item('fridge', 399, 155, 167) +
      s.pal('bear', 'proud', 128 + 142 * s.accent, 314, 157, { pose: 'run', lean: 7 }) +
      s.motion(159, 180, 59, { tone: 'coral' }) +
      s.arrow(162, 76, 290, 76, { width: 11, tone: 'blue' })
  ),
  czynnik: story(
    'peach',
    (s) =>
      s.table(266) +
      cake(s, 152, 188, 0.91) +
      s.steam(173, 96, s.t, { size: 61 }) +
      s.pal('cat', 'love', 366, 272, 169, { side: -1, pose: 'hug', lean: -8 * s.accent }) +
      s.arrow(275, 103, 309, 130, { width: 9, bend: 17, tone: 'wine' })
  ),
  korona: story(
    'lilac',
    (s) =>
      s.shadow(234, 307, 164) +
      s.at(
        238,
        164,
        s.item('crown', 0, 0, 323) +
          s.item('heart', 0, 60, 54) +
          s.both((d) => s.oval(d * 79, 57, 14, 14, 'teal')),
        { angle: -4 + 3 * s.bob }
      ) +
      s.stars(241, 168, 162)
  ),
  górny: story('sky', (s) => shelves(s, 0, ['chocolate', 'cheese', 'milk'])),
  dopuścić: story(
    'mint',
    (s) =>
      s.door(224, 287, 231, { open: s.accent, tone: 'teal', room: 'day' }) +
      s.pal('mouse', 'glad', 96, 315, 144, { pose: 'run' }) +
      s.item('tick', 370, 178, 151, -4 * s.bob)
  ),
  przysłać: story(
    'lilac',
    (s) =>
      s.item('phone', 126, 169, 247, -8, { mark: 'tap' }) +
      s.item('photo', 336 - 87 * s.accent, 170 - 42 * s.hop, 164, 9, { subject: 'tap' }) +
      s.arrow(366, 278, 226, 278, { tone: 'blue', width: 10 })
  ),
  suchy: story(
    'peach',
    (s) =>
      s.table(246) +
      bun(s, 206, 191, 1.08, -7) +
      s.item('drop', 368, 98, 133) +
      s.item('no', 369, 103, 126, -6 * s.bob) +
      s.repeat(7, (i) => s.oval(155 + 29 * i, 283 - 11 * (i % 3), 5, 4, 'wood'))
  ),
  placówka: story(
    'sky',
    (s) =>
      s.shadow(205, 300, 169) +
      s.item('office', 197, 176, 262) +
      civic(s, 'postbox', 353, 230, 149, 5) +
      s.item('envelope', 324, 111 - 17 * s.hop, 130, 13 * s.wave)
  ),
};
