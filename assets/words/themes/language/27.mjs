import { story } from '../phrases/stage.mjs';
import { bandage, cross } from '../people/medical.mjs';
import { wheelBag, meadow, tree, van, paws } from './trail.mjs';
import { eye, leaf } from '../world/common.mjs';
import { water } from '../world/scenery.mjs';
import { football, goal } from '../world/match.mjs';
import { civic, crowd, balance } from './public.mjs';
import { detail, neighbour, microphone } from './frequent.mjs';
import { salt, soup, spoon } from '../everyday/kitchen.mjs';

function playingField(s) {
  return (
    s.path('M-3 159Q255 120 485 158V360H-3Z', 'leaf') +
    s.line('M-20 240H510M-20 295H510', '#e9ffd7', 22, 0.25) +
    s.line('M10 353L83 210H390L470 353', '#ffffd7', 6)
  );
}

function monkey(s) {
  const turn = 6 * s.wave;
  const blink = s.beat(s.t, 0.16, 0.22) + s.beat(s.t, 0.74, 0.8);
  const brown = '#804127';
  return (
    s.line('M-21 313Q196 235 346 277Q420 293 503 243', brown, 44) +
    s.line('M-21 305Q196 227 346 269Q420 285 503 235', 'wood', 29) +
    leaf(s, 382, 270, -24, 1.01) +
    leaf(s, 395, 267, 36, 0.94, 'pine') +
    s.line('M76 -5Q66 73 38 139', 'pine', 8) +
    leaf(s, 67, 48, 29) +
    leaf(s, 57, 79, 167, 0.72) +
    s.at(
      196,
      246,
      s.line('M6-35C-71 36-160 11-147-51C-138-92-78-84-92-47Q-100-31-115-43', brown, 24) +
        s.line('M5-39C-71 31-156 5-143-50Q-129-91-102-65', '#c87741', 11),
      { angle: turn }
    ) +
    s.oval(211, 214, 65, 60, brown) +
    s.oval(212, 204, 62, 60, 'wood') +
    s.oval(219, 219, 40, 44, 'cream') +
    s.both((d) =>
      s.at(
        211 + d * 47,
        253,
        s.oval(0, 3, 28, 21, brown) +
          s.oval(0, 0, 25, 19, 'wood') +
          s.oval(1, 4, 18, 11, '#fac386') +
          s.line('M-11-3v6M1-4v7M13-3v6', '#98513c', 3),
        { angle: 28 * d }
      )
    ) +
    s.at(
      211,
      120,
      s.both((d) =>
        s.at(
          78 * d,
          5,
          s.oval(0, 0, 34, 36, brown) +
            s.oval(0, 0, 24, 26, '#e78e6a') +
            s.oval(-d * 4, 2, 14, 16, '#b25437')
        )
      ) +
        s.oval(0, 3, 84, 78, brown) +
        s.oval(-2, -4, 82, 74, 'wood') +
        s.path('M-34-64Q-49-91-26-96Q-29-82-9-84Q1-105 27-93Q9-84 23-68Z', 'wood') +
        s.path(
          'M0-34C-42-78-85-30-53 12C-100 61-16 78 21 68Q78 61 58 16C86-28 44-81 0-34Z',
          'cream'
        ) +
        s.both((d) => eye(s, d * 30, 0, 15, blink, 2.4) + s.oval(d * 46, 24, 12, 6, '#ef9790')) +
        s.path('M-16 16Q0 6 16 16Q9 30 1 28Q-7 29-16 16Z', '#673729') +
        s.line('M-14 36Q5 56 26 33', '#7d3b31', 5) +
        s.line('M18-32Q31-39 40-31', brown, 4),
      { angle: 7 + turn }
    ) +
    s.at(
      258,
      202,
      s.line('M0 0Q35 53 89 8', brown, 25) +
        s.line('M1-3Q37 44 87 5', 'wood', 19) +
        s.item('hat', 105, -25, 159, -9) +
        s.oval(82, 13, 22, 18, 'wood') +
        s.line('M70 5l2 9M82 3l2 9', '#9c5633', 4),
      { angle: -11 - 17 * s.accent }
    ) +
    s.line('M162 197Q139 220 181 225', 'wood', 24) +
    s.oval(188, 224, 18, 15, '#fcc88f')
  );
}

/** The front paw reaches above the surface and enters behind the crest of the next wave. */
function swimming(s) {
  const stroke = s.swing(s.t, 3);
  const reach = s.swing(s.t, 3, 0.25);
  const x = 255 + 25 * s.wave;
  const y = 212 - 5 * stroke;
  return (
    s.sun(76, 62, 28, s.t) +
    water(s, s.t, 155, 'teal') +
    s.at(
      x,
      y,
      s.clip(
        'M-234-194H213V4L191 5Q156 26 119 14Q66 3 4 14Q-58 25-111 15Q-171-6-213 12L-234 14Z',
        s.oval(-18, 20, 115, 43, '#7b4026') +
          s.at(
            69,
            13,
            s.line('M0 0Q41-58 94-18', '#a9592e', 31) + s.oval(99, -13, 22, 15, 'wood'),
            { angle: 8 + 24 * reach }
          ) +
          s.at(
            27,
            -52,
            s.portrait('bear', 'glad', 0, 0, 186, { look: 1 }) +
              s.path('M-90-12C-99-120 94-121 90-12Q2-45-90-12Z', 'coral') +
              s.line('M-87-17Q-14-42 85-16', '#b43947', 9) +
              s.line('M-62-45Q-48-66-20-67', '#ffb77c', 8) +
              s.line('M-84-2H84', '#303055', 12) +
              s.both((d) =>
                s.at(
                  d * 36,
                  0,
                  s.raised(s.pill(0, 0, 68, 49, 22), 'navy', 4) +
                    s.box(0, -1, 53, 34, 14, 'sky') +
                    s.line('M-12 6L1-7M3 9L15-4', '#fffefa', 6)
                )
              ),
            { angle: 5 * stroke }
          ) +
          s.at(
            -59,
            20,
            s.line('M0 0Q-25-49-52-77Q-63-85-75-73L-117-39', '#8a452d', 36) +
              s.line('M-3-7Q-29-55-55-80L-120-41', 'wood', 30) +
              s.at(
                -126,
                -35,
                s.oval(0, 0, 25, 18, 'wood') + s.line('M-14-7h10M-16 1h10', '#844226', 3),
                { angle: -43 }
              ),
            { angle: 14 + 23 * stroke, sx: 0.92 + 0.08 * reach }
          )
      ) +
        s.line('M-213 12Q-171-6-111 15T4 14T119 14Q156 26 191 5', '#d9ffff', 10) +
        s.line('M-174 36h41M-91 46h58M38 31h52', '#9af4ed', 6)
    ) +
    s.repeat(7, (i) => {
      const u = s.after(s.t * 3, i * 0.041);
      return s.oval(
        x - 162 - i * 8 - 12 * u,
        225 - (31 + i * 5) * s.beat(u, 0.31, 0.89),
        8,
        10,
        '#eeffff',
        s.hold(u, 0.3, 0.43, 0.75, 0.9)
      );
    })
  );
}

function coins(s) {
  const size = 1 - 0.12 * s.bob;
  return (
    s.shadow(234, 307, 171) +
    s.repeat(
      4,
      (i) =>
        s.oval(140, 278 - i * 23, 101, 29, '#99541b') +
        s.oval(140, 270 - i * 23, 101, 31, 'gold') +
        s.line(s.d`M66 ${274 - i * 23}l3 5m18 3l2 5m17-2l1 5`, '#fff0a8', 6)
    ) +
    s.at(
      298,
      190,
      s.oval(6, 0, 110, 110, '#a35820') +
        s.oval(0, 0, 109, 109, 'gold') +
        s.line(s.disc(0, 0, 94), '#bb7828', 5) +
        s.write(1, 0, 5, 111, '#ae641f') +
        s.write(1, -5, 0, 111, '#fff8bc') +
        s.both((d) =>
          s.at(
            0,
            0,
            s.repeat(5, (i) => s.at(0, 0, s.oval(68, 0, 6, 9, '#c88120'), { angle: -50 + i * 25 })),
            { sx: d }
          )
        ),
      { sx: size, angle: -11 + 4 * s.wave }
    ) +
    s.glint(371, 109, 25)
  );
}

export const pictures = {
  ostro: story(
    'sky',
    (s) =>
      s.path('M0 243H480V360H0Z', 'navy') +
      s.line('M0 327H106M152 327H254M330 327H470', 'paper', 11) +
      s.item('bus', 199 + 35 * s.accent, 190, 228, 8 * s.ring) +
      s.motion(122, 198, 98, { tone: 'blue', opacity: s.accent }) +
      s.item('stop', 395, 131, 109) +
      s.puff(139, 259, 34, s.span(s.t, 0.31, 0.67))
  ),
  nieruchomość: story(
    'mint',
    (s) =>
      detail(s, 'flats', 124, 169, 215) +
      s.set('house', 334, 292, 225) +
      s.item('key', 235, 198, 134, -13 + 6 * s.wave)
  ),
  ranek: story(
    'sky',
    (s) =>
      meadow(s, true) +
      s.sun(150, 132 - 43 * s.accent, 42, s.t) +
      tree(s, 389, 243, 0.95) +
      s.item('bike', 236, 227, 223, 6 * s.wave) +
      s.item('snow', 288, 73, 99, 60 * s.t)
  ),
  podanie: story(
    'peach',
    (s) =>
      s.shadow(233, 315, 164) +
      civic(s, 'form', 207, 178, 285, -7) +
      civic(s, 'pen', 333, 207, 182, 12 * s.wave) +
      s.item('envelope', 335, 266, 138, -9)
  ),
  małpa: story('mint', monkey),
  uwięzić: story(
    'lilac',
    (s) =>
      s.item('lift', 216, 175, 317) +
      s.box(216, 188, 128, 203, 5, 'navy') +
      s.pal('cat', 'shock', 216, 276, 147, { pose: 'shy' }) +
      s.both((d) => s.box(216 + d * (60 - 7 * s.ring), 187, 24, 201, 3, 'steel')) +
      s.item('lock', 351, 236, 136, 9 * s.ring)
  ),
  zapobiec: story(
    'peach',
    (s) =>
      s.table(266) +
      s.item('pan', 163, 224, 237, -5) +
      s.item('pancake', 122, 186, 132) +
      s.item('fire', 351, 178, 191) +
      s.item('no', 357, 164, 170, 7 * s.bob) +
      s.glint(140, 130)
  ),
  taksówka: story(
    'sky',
    (s) =>
      detail(s, 'flats', 155, 123, 195) +
      detail(s, 'tower', 313, 156, 169) +
      s.box(237, 274, 515, 120, 7, '#666185') +
      s.line('M6 310h73m91 0h80m80 0h109', 'paper', 7) +
      detail(s, 'taxi', 230 + 31 * s.wave, 208, 318, 2 * s.bob)
  ),
  łaska: story(
    'butter',
    (s) =>
      neighbour(s, 'son', 105, 308, 170, 'hold') +
      s.item('coffee', 198, 228, 111, 3 * s.wave) +
      neighbour(s, 'mother', 360, 308, 213, 'beam', true) +
      s.item('heart', 212, 94, 83, -4)
  ),
  tatuaż: story(
    'peach',
    (s) =>
      s.line('M40 339Q126 109 268 141L520 169', '#9b572f', 126) +
      s.line('M40 329Q126 97 268 129L520 157', '#ffbd88', 118) +
      s.item('shirt', 421, 148, 229, 91, { tone: 'teal' }) +
      s.at(
        214,
        143,
        s.both(
          (d) =>
            s.line(s.disc(-34, 18 * d, 13), 'navy', 6) +
            s.line(s.d`M-23 ${10 * d}L52 ${-21 * d}`, 'navy', 7)
        ),
        { angle: -14 }
      ) +
      s.glint(152, 134, 19)
  ),
  świadczyć: story(
    'butter',
    (s) =>
      s.item('fridge', 111, 180, 239) +
      s.item('cake', 357, 193, 166) +
      s.arrow(209, 112, 276, 112, { width: 9, tone: 'navy' }) +
      s.item('lens', 220 + 27 * s.bob, 201, 143)
  ),
  napaść: story(
    'dusk',
    (s) =>
      s.item('taxi', 135, 224, 208) +
      detail(s, 'policeCar', 340, 248, 203) +
      s.item('surprise', 156, 88, 103, 7 * s.bob) +
      s.item('shield', 328, 110, 141, 7 * s.wave)
  ),
  nauczycielka: story(
    'mint',
    (s) =>
      civic(s, 'chalkboard', 310, 143, 239) +
      neighbour(s, 'woman', 126, 316, 235, 'point') +
      s.line('M185 222L294 125', 'wood', 8) +
      s.item('book', 321, 276, 112, -8) +
      s.glint(307, 115, 13)
  ),
  ekonomiczny: story(
    'sky',
    (s) =>
      s.item('wash', 150, 184, 257) +
      s.item('leaf', 189, 182, 133, -16) +
      s.item('coins', 349, 239, 147, 4 * s.bob) +
      s.arrow(342, 65, 344, 154, { tone: 'pine', width: 10 })
  ),
  pływać: story('sky', swimming),
  przegapić: story(
    'rose',
    (s) =>
      civic(s, 'busStop', 196, 160, 151, 3) +
      s.pal('mouse', 'oops', 96, 315, 151, { pose: 'wave' }) +
      s.item('bus', 307 + 62 * s.accent, 226, 194) +
      s.motion(304, 163, 61, { tone: 'red' }) +
      s.item('chat', 72, 69, 92, -8)
  ),
  lokalizacja: story(
    'mint',
    (s) =>
      s.item('map', 241, 199, 314, 6 * s.wave) +
      s.item('shop', 167, 225, 148, 5) +
      s.item('house', 170, 130, 131, 6) +
      s.glint(332, 96, 23)
  ),
  grosz: story('lilac', coins),
  zakazać: story(
    'butter',
    (s) =>
      civic(s, 'doctor', 136, 198, 219, -5, 'show') +
      s.item('coffee', 334, 186, 174) +
      s.item('no', 337, 182, 210, 6 * s.ring)
  ),
  spór: story(
    'peach',
    (s) =>
      detail(s, 'parking', 240, 255, 158) +
      s.pal('pup', 'mad', 93, 304, 154, { pose: 'point' }) +
      s.pal('cat', 'mad', 390, 306, 153, { side: -1, pose: 'point' }) +
      s.both((d) =>
        s.say('car', 243 + 104 * d, 82, 130, 246 + d * 143, 154, {
          angle: 8 * s.bob,
          tone: d > 0 ? 'cream' : 'paper',
        })
      ) +
      s.item('bolt', 236, 97, 88, 7 * s.wave)
  ),
  omówić: story(
    'sky',
    (s) =>
      s.pal('bear', 'talk', 116, 249, 161, { pose: 'point' }) +
      s.pal('pig', 'talk', 368, 253, 162, { side: -1, phase: 0.33 }) +
      s.table(241) +
      s.item('poll', 285, 253, 130, 73) +
      s.item('pen', 159, 260, 113, 36) +
      s.say('dots', 212, 74, 132, 142, 126) +
      s.item('chat', 331, 73, 76, 6 * s.wave)
  ),
  zaginiony: story(
    'lilac',
    (s) =>
      s.item('tv', 138, 152, 209) +
      s.item('remote', 345, 205, 172, 18, { opacity: 0.19 }) +
      s.item('why', 353, 101, 96, 7 * s.bob) +
      s.item('lens', 255 + 57 * s.wave, 240, 149)
  ),
  sól: story(
    'mint',
    (s) =>
      s.table(276) +
      salt(s, 198, 168, 1.42, 14 * s.wave) +
      s.repeat(19, (i) => s.box(226 + ((37 * i) % 150), 278 + ((47 * i) % 28), 8, 7, 2, 'paper')) +
      s.glint(232, 71)
  ),
  cela: story(
    'lilac',
    (s) =>
      s.box(242, 169, 352, 245, 14, '#525672') +
      s.box(273, 98, 108, 71, 7, 'sky') +
      s.both((d) => s.line(s.d`M${273 + d * 20} 61v73`, 'navy', 10)) +
      s.item('bed', 165, 229, 169) +
      s.box(236, 294, 391, 31, 9, 'steel') +
      s.repeat(5, (i) => s.line(s.d`M${80 + 81 * i} 55V287`, 'navy', 14)) +
      s.item('lock', 349, 190, 126, 5 * s.ring)
  ),
  opracować: story(
    'mint',
    (s) =>
      s.item('map', 156, 185, 234, -7) +
      s.item('planner', 330, 183, 187, 6) +
      s.item('pen', 273 + 23 * s.bob, 162, 183, 6 * s.wave) +
      s.glint(281, 108)
  ),
  twórca: story(
    'sky',
    (s) =>
      neighbour(s, 'man', 115, 302, 201, 'think') +
      s.item('bulb', 215, 88, 133, -7 * s.wave) +
      detail(s, 'controller', 340, 215, 203, 5 * s.bob)
  ),
  odczuwać: story(
    'peach',
    (s) =>
      s.item('piano', 336, 224, 193) +
      neighbour(s, 'husband', 142, 302, 218, 'sad') +
      s.item('bolt', 228, 234, 96, -18 + 6 * s.bob) +
      s.burst(210, 223, 74, s.span(s.t, 0.25, 0.63), { tone: 'coral' })
  ),
  uraz: story(
    'rose',
    (s) =>
      s.shadow(237, 309, 181) +
      s.path('M83-5H204L218 61L235 138Q246 161 228 179L211 247H119L137 167L86 96Z', '#e7a060') +
      s.path('M108-8H190L203 71L141 96Z', '#ffc482') +
      s.solid('M49-6H216L236 92L86 121Z', 'blue', 8) +
      s.line('M80-3L100 105M87 102L232 75', '#e0f6ff', 7) +
      s.path('M122 196L217 199L209 249H109Z', 'paper') +
      s.line('M124 213L211 216', 'teal', 8) +
      s.solid(
        'M105 231Q142 256 203 226Q218 220 225 233Q241 255 280 259Q301 265 303 300H91Z',
        'coral',
        7
      ) +
      s.line('M100 291H295M201 245l-18 19M224 253l-14 14', '#fff9da', 8) +
      bandage(s, 190, 154, 123, -11) +
      football(s, 377, 258, 52, 360 * s.t) +
      s.burst(202, 160, 103, s.span(s.t, 0.16, 0.76), { from: 0.78, to: 1.28, tone: 'red' }) +
      s.item('bolt', 317, 116 - 7 * s.bob, 74, 19)
  ),
  dochodzenie: story(
    'sky',
    (s) =>
      detail(s, 'policeCar', 112, 218, 191) +
      s.item('bike', 327, 167, 240) +
      paws(s, 84, 301, 375, 247, 8) +
      s.item('lens', 267 + 52 * s.wave, 215, 194, 9)
  ),
  karny: story(
    'sky',
    (s) =>
      playingField(s) +
      goal(s, 250, 195, 0.8) +
      s.pal('bear', 'serious', 250 + 41 * s.bob, 197, 107, { pose: 'show' }) +
      s.oval(228, 302, 39, 12, 'paper') +
      football(s, 228, 267 - 66 * s.hop, 39, -90 * s.hop) +
      s.arrow(314, 284, 361, 197, { tone: 'gold', bend: 26, width: 10 })
  ),
  wysłuchać: story(
    'mint',
    (s) =>
      s.pal('panda', 'talk', 107, 307, 164, { pose: 'wave' }) +
      s.pal('pup', 'smile', 356, 313, 196, { side: -1, head: -9 }) +
      s.say('dots', 183, 85, 155, 105, 154) +
      detail(s, 'ear', 322, 92, 134, 6 * s.wave)
  ),
  odbić: story(
    'sky',
    (s) => {
      const f = s.beat(s.t, 0.12, 0.84);
      return (
        playingField(s) +
        goal(s, 334, 234, 0.86) +
        s.pal('pup', 'amazed', 306 - 71 * f, 218, 114, {
          pose: 'cheer',
          lean: -38 * f,
          jump: 34 * f,
        }) +
        s.line('M55 231L152 92L51 48M67 73L51 48L79 40', 'gold', 9) +
        football(s, 60 + 102 * f, 244 - 143 * f, 33, 360 * s.t)
      );
    },
    0.48
  ),
  sława: story(
    'night',
    (s) =>
      s.item('tv', 238, 177, 324) +
      s.item('cake', 230, 178, 132) +
      s.stars(230, 160, 197) +
      s.both((d) => s.item('star', 243 + 145 * d, 62 + 5 * d * s.bob, 76, 15 * d))
  ),
  wizerunek: story(
    'mint',
    (s) =>
      s.item('mirror', 330, 166, 261, 8) +
      s.portrait('cat', 'smile', 320, 123, 98, { angle: 8 }) +
      s.pal('cat', 'proud', 122, 304, 193, { head: 5 * s.wave }) +
      s.glint(370, 73)
  ),
  ważyć: story(
    'butter',
    (s) =>
      balance(s, 9 * s.wave, s.item('pack', 0, 70, 113, 3), s.item('dumbbell', 0, 83, 115, -8)) +
      s.item('why', 239, 56, 74, 7 * s.bob)
  ),
  imperium: story(
    'sky',
    (s) =>
      s.item('globe', 243, 201, 253, -7 * s.wave) +
      s.item('crown', 222, 68, 124, -4) +
      s.both((d) => s.item('shop', 240 + 149 * d, 222, 128, 4 * d, { mark: 'waffle' }))
  ),
  izba: story(
    'peach',
    (s) =>
      s.box(237, 176, 422, 301, 15, 'wood') +
      s.box(237, 171, 395, 280, 8, 'cream') +
      s.item('window', 239, 109, 153) +
      detail(s, 'oven', 125, 225, 164) +
      detail(s, 'bench', 328, 253, 159) +
      s.steam(96, 136, s.t, { size: 35 })
  ),
  zupa: story(
    'sky',
    (s) =>
      s.table(281) +
      soup(s, 210, 165, 1.09, s.t, 'coral') +
      spoon(s, 302, 146, -49 + 8 * s.wave, 0.72)
  ),
  zdobycie: story(
    'lilac',
    (s) =>
      s.item('tickets', 213, 166 - 21 * s.hop, 241, 7 * s.wave) +
      s.hand(241, 223 - 21 * s.hop, 127, { angle: -25, pose: 'grab', whose: 'profesor' }) +
      s.item('song', 394, 102, 108, -14) +
      s.glint(116, 91)
  ),
  władca: story(
    'butter',
    (s) =>
      s.item('chair', 226, 169, 307, -2, { tone: 'wine' }) +
      s.pal('cat', 'proud', 230, 228, 151, { pose: 'chest', shadow: false }) +
      s.item('crown', 236, 57, 104, -4 * s.wave) +
      s.item('fish', 346, 284, 106, 14)
  ),
  prasowy: story(
    'sky',
    (s) =>
      detail(s, 'newspaper', 150, 161, 205, -10) +
      civic(s, 'chief', 330, 169, 178, 2, 'show') +
      s.table(255) +
      s.item('mic', 241, 227, 144, -8 * s.wave) +
      s.item('camera', 342, 274, 116, 7)
  ),
  świąteczny: story(
    'night',
    (s) =>
      s.item('pine', 220, 168, 296) +
      s.item('star', 221, 47, 83, 5 * s.wave) +
      s.item('gift', 128, 265, 131, -9) +
      s.item('gift', 302, 254, 144, 6, { tone: 'blue' }) +
      s.item('song', 362, 119, 107, -7 * s.bob) +
      s.snow(s.t, { count: 27 })
  ),
  ładunek: story(
    'mint',
    (s) =>
      s.item('lift', 216, 175, 319) +
      s.box(217, 180, 244, 246, 12, 'navy') +
      s.item('box', 174, 129 + 8 * s.bob, 143, -4) +
      s.item('case', 283, 148, 116, 9) +
      s.item('sofa', 232, 237, 259)
  ),
  zdrajca: story(
    'peach',
    (s) =>
      s.pal('pup', 'oops', 119, 306, 211, { pose: 'quiet' }) +
      s.item('plate', 320, 243, 210) +
      s.item('cake', 139, 253, 94, -8) +
      s.item('lens', 334, 196 + 37 * s.bob, 159, -8) +
      s.item('why', 337, 82, 84)
  ),
  artystyczny: story(
    'rose',
    (s) =>
      s.table(270) +
      detail(s, 'art', 175, 146, 238, -5) +
      s.item('paint', 349, 213, 167, -13) +
      s.item('brush', 241 + 42 * s.accent, 160 - 33 * s.wave, 145, -68)
  ),
  popołudnie: story(
    'sky',
    (s) =>
      meadow(s) +
      tree(s, 445, 249, 1.12) +
      s.sun(350, 115 + 13 * s.wave, 42, s.t) +
      s.item('clock', 167, 158, 211, 0, { hour: 15, minute: 12 }) +
      detail(s, 'bench', 303, 269, 138)
  ),
  cięcie: story(
    'butter',
    (s) =>
      s.item('cash', 226, 184, 311, -3) +
      s.line('M238 103v18m0 12v18m0 12v18m0 12v18m0 12v18', 'wine', 5) +
      civic(s, 'scissors', 224, 251 - 96 * s.accent, 166, 89)
  ),
  'cofnąć się': story(
    'sky',
    (s) =>
      meadow(s, true) +
      wheelBag(s, 77, 283, 0.98, -9) +
      van(s, 368 - 119 * s.accent, 303, 0.94, s.t, { tone: 'plum' }) +
      s.arrow(342, 93, 119, 93, { tone: 'red', bend: -38, width: 12 })
  ),
  rekord: story(
    'mint',
    (s) =>
      detail(s, 'tent', 238, 192, 347) +
      s.repeat(5, (i) =>
        s.portrait(
          ['bear', 'pup', 'cat', 'pig', 'rabbit'][i],
          i % 2 ? 'glad' : 'surprise',
          150 + 42 * i,
          226 + 31 * (i % 2),
          72,
          { phase: 0.11 * i }
        )
      ) +
      s.item('cupWin', 365, 102 - 16 * s.hop, 112)
  ),
  gitara: story(
    'peach',
    (s) =>
      s.shadow(215, 313, 149) +
      s.item('guitar', 224, 169, 325, 6 + 5 * s.wave) +
      s.item('song', 356, 128 - 17 * s.bob, 127, 11) +
      s.glint(107, 262, 16)
  ),
  matematyka: story(
    'mint',
    (s) =>
      civic(s, 'chalkboard', 232, 167, 324) +
      s.box(235, 152, 242, 151, 4, '#215f50') +
      s.write('2 + 3', 222, 134, 52, 'paper') +
      civic(s, 'calculator', 386, 252, 131, 12) +
      s.item('ruler', 122, 251, 146, -8 * s.wave)
  ),
  oblicze: story(
    'lilac',
    (s) =>
      s.shadow(241, 317, 167) +
      s.raised(s.pill(213, 169, 259, 283, 66), 'wood', 8) +
      s.clip(
        s.pill(213, 169, 235, 258, 54),
        s.box(213, 170, 269, 281, 2, 'teal') +
          s.oval(207, 299, 98, 63, 'navy') +
          s.portrait('panda', 'smile', 208, 161, 205, { angle: 3 * s.wave }) +
          s.path('M67 74L174 29H211L74 154ZM262 319L373 187V225L303 317Z', '#ffffff', 0.42)
      ) +
      s.at(
        304 + 13 * s.wave,
        203 + 7 * s.bob,
        s.line('M46 49L111 112', 'navy', 28) +
          s.clip(
            s.disc(0, 0, 66),
            s.box(0, 0, 146, 146, 0, 'teal') +
              s.portrait('panda', 'smile', -72 - 19 * s.wave, -2 - 10 * s.bob, 325, {
                angle: 3 * s.wave,
              })
          ) +
          s.oval(0, 0, 66, 66, 'sky', 0.12) +
          s.line(s.disc(0, 0, 67), 'navy', 14) +
          s.line('M-42-21Q-29-45-5-45', '#ffffff', 7, 0.88)
      )
  ),
  strzelec: story(
    'sky',
    (s) =>
      playingField(s) +
      goal(s, 331, 195, 0.74) +
      s.pal('cat', 'proud', 123, 311, 191, { pose: 'run', lean: -11 }) +
      football(s, 202 + 145 * s.hop, 276 - 162 * s.hop, 41 - 16 * s.hop, 360 * s.t) +
      s.item('star', 107, 73, 91, -8),
    0.252
  ),
  dziecięcy: story(
    'sky',
    (s) =>
      s.item('rain', 105, 99, 164) +
      s.oval(243, 298, 202, 45, 'sky') +
      neighbour(s, 'daughter', 235, 302 - 26 * s.hop, 201, 'cheer') +
      s.both((d) => s.item('drop', 224 + 110 * d, 259 - 57 * s.hop, 55, d * 32)) +
      s.item('chick', 372, 259, 92, 5 * s.wave)
  ),
  polowanie: story(
    'mint',
    (s) =>
      detail(s, 'parking', 236, 171, 304) +
      s.item('lens', 217 + 26 * s.bob, 184, 176, -6) +
      s.item('yes', 353, 276, 88)
  ),
  zasób: story(
    'butter',
    (s) =>
      s.shadow(233, 304, 207) +
      s.repeat(4, (i) => s.item('box', 95 + 94 * i, 235, 122, 3 * s.swing(s.t, 2, i / 4))) +
      s.repeat(3, (i) => s.item('box', 146 + 94 * i, 139, 112)) +
      s.item('hourglass', 383, 93, 114)
  ),
  skrzynka: story(
    'sky',
    (s) =>
      s.shadow(226, 312, 166) +
      civic(s, 'postbox', 236, 185, 263) +
      s.item('envelope', 241, 64 + 65 * s.accent, 138, -10 + 10 * s.accent) +
      s.glint(335, 100)
  ),
  zaprojektować: story(
    'lilac',
    (s) =>
      s.raised(s.pill(201, 178, 286, 246, 14), 'blue', 8) +
      s.repeat(8, (i) =>
        s.line(s.d`M${82 + i * 33} 66V292M70 ${77 + i * 29}H333`, 'sky', 2, 0.42)
      ) +
      s.line('M107 265V102H277V265ZM108 164H277M111 216H274M189 102V263', 'paper', 7) +
      s.item('ruler', 306, 215, 221, 24) +
      s.item('pen', 326 + 33 * s.bob, 140, 188, -3)
  ),
  dysk: story(
    'sky',
    (s) =>
      s.shadow(230, 316, 155) +
      s.at(
        221,
        173,
        s.raised(s.pill(0, 0, 221, 261, 27), 'navy', 12) +
          s.box(0, -11, 197, 225, 17, 'steel') +
          s.oval(0, -26, 86, 86, '#777e9f') +
          s.oval(0, -26, 78, 78, 'sky') +
          s.at(0, -26, s.path('M-42-64L26-72L0 0L42 64L-24 72Z', '#fffcf5', 0.72), {
            angle: 360 * s.t,
          }) +
          s.oval(0, -26, 19, 19, 'navy') +
          s.oval(0, -26, 9, 9, 'paper') +
          s.line('M68 74L28-4', 'navy', 14) +
          s.oval(67, 74, 14, 14, 'steel'),
        { angle: -9 }
      ) +
      s.item('photo', 360, 229, 129, 11)
  ),
  masowy: story(
    'butter',
    (s) =>
      detail(s, 'donut', 236, 70, 113, 7 * s.bob) +
      s.repeat(5, (i) =>
        s.at(
          60 + 90 * i,
          174,
          s.oval(0, 43, 32, 28, ['teal', 'plum', 'leaf', 'coral', 'sky'][i]) +
            s.portrait(['pig', 'bear', 'cat', 'panda', 'pup'][i], 'joy', 0, 0, 81, {
              angle: 5 * s.swing(s.t, 2, i / 6),
            })
        )
      ) +
      crowd(s, ['rabbit', 'mouse', 'dog', 'fox'], 337, 112, 330, 240, 'wave', 'glad')
  ),
  klinika: story(
    'mint',
    (s) =>
      s.raised(s.pill(83, 73, 91, 92, 16), 'teal', 5) +
      cross(s, 83, 73, 65, 'paper') +
      s.box(361, 137, 164, 203, 12, 'sky') +
      s.box(361, 137, 11, 190, 4, 'paper') +
      s.box(361, 134, 150, 12, 4, 'paper') +
      s.shadow(348, 314, 117) +
      s.box(343, 275, 37, 77, 8, 'steel') +
      s.box(343, 312, 158, 14, 7, 'navy') +
      s.raised(s.pill(340, 241, 221, 29, 14), 'teal', 9) +
      s.pal('cat', 'grumpy', 351, 231, 154, { side: -1, pose: 'chest', shadow: false }) +
      civic(s, 'doctor', 160, 206, 222, 2 * s.bob, 'show') +
      s.line('M113 206Q130 255 191 235C220 331 315 299 337 204', 'navy', 7) +
      s.oval(337, 205, 15, 15, 'navy') +
      s.oval(337, 203, 10, 10, 'steel') +
      s.item('heart', 252, 66 - 8 * s.hop, 51, 7 * s.bob)
  ),
  echo: story(
    'sky',
    (s) =>
      s.item('mountains', 285, 169, 337) +
      s.pal('mouse', 'talk', 112, 315, 159, { pose: 'show' }) +
      s.repeat(3, (i) =>
        s.at(157 + 82 * i + 12 * s.wave, 194 - 22 * i, s.line('M0-48Q41 0 0 48', 'paper', 11), {
          scale: 1.04 - 0.17 * i,
          opacity: 0.8 + 0.2 * s.swing(s.t, 2, i / 3),
        })
      )
  ),
  wypowiedź: story(
    'butter',
    (s) =>
      neighbour(s, 'chief', 137, 300, 211, 'talk') +
      s.say('dots', 323, 102, 192, 209, 139) +
      microphone(s, 299, 243, 79, -11)
  ),
  szczur: story('lilac', (s) => {
    const blink = s.beat(s.t, 0.54, 0.64);
    return (
      s.shadow(241, 301, 199) +
      s.line(s.d`M152 260C23 343 16 ${216 + 27 * s.wave} 52 183Q86 162 95 212`, '#cb748c', 11) +
      s.oval(218, 217, 129, 78, '#5d6485') +
      s.both((d) => s.oval(228 + d * 80, 291, 28, 12, 'pink')) +
      s.at(
        296,
        175,
        s.oval(-69, -46, 47, 51, 'navy') +
          s.oval(-68, -47, 34, 38, 'pink') +
          s.oval(8, -66, 46, 48, 'navy') +
          s.oval(10, -66, 32, 34, 'pink') +
          s.raised('M-85-7Q-58-93 12-55Q62-29 122 39Q-26 129-85-7Z', 'navy', 6) +
          s.oval(23, -5, 18, 21 * (1 - 0.83 * blink), 'paper') +
          s.oval(27, -5, 13, 16 * (1 - 0.83 * blink), '#302737') +
          s.oval(32, -10, 5, 5, 'paper', 1 - blink) +
          s.oval(116, 34, 16, 13, 'pink') +
          s.line('M81 34L38 19M83 47L36 59M93 50L59 78', '#dce9f7', 4),
        { angle: 4 * s.bob }
      ) +
      s.item('cheese', 383, 271, 111, 12)
    );
  }),
  zbiór: story(
    'mint',
    (s) =>
      s.raised(s.pill(238, 175, 353, 245, 21), 'wood', 9) +
      s.repeat(6, (i) =>
        s.at(
          128 + 110 * (i % 3),
          115 + 113 * Math.floor(i / 3),
          s.box(0, 0, 99, 102, 9, 'paper') +
            s.item(
              ['star', 'heart', 'leaf', 'bolt', 'moon', 'sun'][i],
              0,
              0,
              78,
              8 * s.swing(s.t, 2, i / 7)
            )
        )
      )
  ),
  malutki: story(
    'peach',
    (s) =>
      s.item('block', 163, 182, 278) +
      s.box(217, 182, 56, 22, 6, 'wood') +
      s.item('plant', 217, 152, 52, -3 * s.wave) +
      s.at(356, 226, s.item('lens', 0, 0, 162) + s.item('plant', -16, -16, 75, 3 * s.wave), {
        angle: 4 * s.bob,
      }) +
      s.arrow(356, 86, 252, 131, { width: 9, tone: 'navy' })
  ),
  kodeks: story(
    'lilac',
    (s) =>
      s.shadow(210, 308, 175) +
      s.item('book', 203, 171, 291, -11, { tone: 'navy', mark: 'dots' }) +
      civic(s, 'scales', 221, 162, 136, -11) +
      civic(s, 'gavel', 335, 245, 154, -9 + 9 * s.wave)
  ),
  krzyk: story('rose', (s) => {
    const y = 123 + 58 * s.wave;
    return (
      s.box(124, 290, 142, 163, 38, 'teal') +
      s.portrait('cat', 'shock', 128, 180, 212, { angle: -8 + 3 * s.ring }) +
      s.both((d) =>
        s.at(
          127 + d * 74,
          258,
          s.line('M0 52V-22', 'orange', 30) +
            s.oval(0, -29, 22, 31, 'orange') +
            s.line('M-7-49v8M4-49v8', '#a54821', 3),
          { angle: 9 * d }
        )
      ) +
      s.repeat(3, (i) =>
        s.at(251 + 31 * i, 215, s.line('M0-38Q29 0 0 38', 'red', 9), {
          scale: 0.62 + i * 0.32 + 0.09 * s.ring,
        })
      ) +
      s.line(s.d`M394 0V${y}`, 'plum', 4) +
      s.at(
        394,
        y,
        s.both((d) =>
          s.repeat(4, (i) =>
            s.at(0, 0, s.line('M11 0Q48-18 57 4', '#413359', 6), {
              angle: -47 + i * 32 + 3 * s.bob,
              sx: d,
            })
          )
        ) +
          s.oval(0, -17, 31, 34, 'plum') +
          s.oval(0, 11, 30, 26, 'navy') +
          s.both((d) => eye(s, d * 11, 8, 7.8, 0, -1)) +
          s.oval(0, 26, 4, 5, '#ffb9b1')
      ) +
      s.item('surprise', 279, 74, 68, -7)
    );
  }),
  ułatwić: story(
    'mint',
    (s) =>
      s.item('phone', 122, 177, 223, -7, { mark: 'lock' }) +
      s.arrow(208, 170, 267, 170, { tone: 'teal', width: 10 }) +
      civic(s, 'unlocked', 367, 161, 184, 9) +
      s.item('tick', 390, 254, 96, -7 * s.wave)
  ),
  wzmocnić: story(
    'peach',
    (s) =>
      s.raised(s.pill(242, 189, 376, 32, 6), 'wood', 7) +
      s.both((d) =>
        s.at(
          234 + 109 * d,
          212,
          s.line('M0 0V82L-85 0Z', 'navy', 15) + s.oval(0, 57, 4, 4, 'paper'),
          { sx: d }
        )
      ) +
      s.repeat(3, (i) => civic(s, 'jar', 147 + i * 89, 130, 92, 2 * s.bob)) +
      s.item('wrench', 389, 267, 120, 11 * s.wave)
  ),
  srebrny: story(
    'lilac',
    (s) =>
      s.shadow(232, 314, 178) +
      s.at(
        238,
        175,
        s.raised(s.pill(0, 0, 292, 279, 30), 'navy', 10) +
          s.line(s.pill(0, 0, 264, 252, 22), '#c4b5fe', 4, 0.8) +
          s.both((d) =>
            s.at(
              61 * d,
              -62,
              s.oval(4, 7, 37, 44, '#1c263f', 0.76) +
                spoon(s, 0, 0, 0, 0.91) +
                s.at(
                  0,
                  0,
                  s.path(
                    'M-28 1Q-27-33 3-37Q18-38 25-16Q4-19-14 14Q-25 16-28 1Z',
                    '#8493ad',
                    0.88
                  ) + s.line('M-23-8Q-15-30-4-29M11 23L21 5M1 126V89', '#fffefc', 6),
                  { scale: 0.91 }
                ) +
                s.glint(-19, -24, 24, d * 0.065) +
                s.glint(5, 95, 13, -d * 0.13),
              { angle: d * 6 }
            )
          ) +
          s.box(0, 65, 278, 25, 5, 'plum') +
          s.line('M-135 60H133', '#c0abf4', 4) +
          s.item('heart', 0, 64, 58),
        { angle: -6 + 1.6 * s.wave, scale: 0.93 }
      )
  ),
  sojusz: story(
    'mint',
    (s) =>
      s.pal('cat', 'glad', 116, 306, 182, { pose: 'point' }) +
      s.pal('dog', 'joy', 370, 306, 184, { side: -1, pose: 'point' }) +
      s.item('link', 241, 247, 118, -19 * s.wave) +
      s.say('meat', 242, 86, 157, 173, 170)
  ),
};
