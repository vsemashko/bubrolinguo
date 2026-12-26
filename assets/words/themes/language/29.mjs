import { story } from '../phrases/stage.mjs';
import { snowman } from '../first/details.mjs';
import { civic, crowd, columns } from './public.mjs';
import { neighbour, detail, tribunal, microphone, laptop, shelves } from './frequent.mjs';
import { tree, cabin, meadow } from './trail.mjs';
import { measure } from './places.mjs';
import { visitor } from '../world/birds.mjs';
import { boat, water } from '../world/scenery.mjs';
import { ferris } from '../world/trails.mjs';
import { coin, leaf } from '../everyday/stage.mjs';
import { toast, spoon, soup, cake, plate } from '../everyday/kitchen.mjs';

function burstToast(s) {
  const u = s.beat(s.t, 0.12, 0.69);
  const toaster =
    s.raised(s.pill(243, 239, 231, 124, 27), 'coral', 9) +
    s.line('M159 198H316', 'wine', 15) +
    s.box(246, 246, 89, 29, 14, 'cream') +
    s.line('M353 234h31', 'navy', 10) +
    s.box(374, 234, 37, 17, 7, 'gold');
  return (
    s.shadow(241, 310, 167) +
    toaster +
    s.clip(
      'M0 0H480V197H0Z',
      toast(s, 192 - 25 * u, 231 - 138 * u, 0.63, -14 * u) +
        toast(s, 276 + 34 * u, 241 - 124 * u, 0.63, 18 * u) +
        spoon(s, 237, 226 - 173 * u, 5, 0.42)
    ) +
    s.burst(235, 171, 122, s.span(s.t, 0.17, 0.54), {
      from: 0.68,
      to: 1.32,
      count: 7,
      tone: 'gold',
    })
  );
}

function barberApron(s) {
  return (
    s.shadow(231, 316, 111) +
    s.line('M234 218V304M188 305H280', '#89393e', 16) +
    s.oval(232, 40, 17, 16, 'gold') +
    s.solid(
      'M209 47L256 47Q248 75 293 79L321 97L307 146L285 132L292 253H171L182 133L157 146L142 97L170 79Q213 75 209 47Z',
      'paper',
      7
    ) +
    s.line('M177 83L194 148M289 83L270 139', 'navy', 13) +
    s.solid(
      'M187 108Q233 119 277 108Q276 147 300 161L326 278Q231 303 139 278L166 161Q189 147 187 108Z',
      'wine',
      7
    ) +
    s.line('M167 163Q227 179 296 163', 'coral', 9) +
    s.path(
      'M232 80Q191 43 190 66L196 95Q198 101 232 84Q255 99 266 94L272 62Q262 53 232 80Z',
      'navy'
    ) +
    s.oval(231, 79, 11, 11, 'gold') +
    s.line('M188 197V247Q231 264 274 247V197', '#fc986b', 5) +
    s.at(232, 196, civic(s, 'scissors', 0, 0, 96, 17), { angle: 5 * s.bob }) +
    s.box(232, 229, 94, 42, 7, 'red') +
    s.line('M193 210H271', '#ffd787', 5) +
    s.item('heart', 383, 96 - 16 * s.hop, 80, 12) +
    s.item('heart', 93, 134 - 12 * s.bob, 53, -13) +
    s.stars(230, 136, 172)
  );
}

function salon(s, cut) {
  const x = cut ? 198 : 284;
  const snip = s.hold(s.t, 0.25, 0.42, 0.71, 0.85);
  const height = cut ? 1 - 0.41 * snip : 0.5 + 0.51 * s.accent;
  const hair = s.at(
    x,
    139,
    s.path(
      'M-80 8Q-65-5-85-59Q-55-54-44-35Q-49-91-30-102Q-17-63-1-58Q19-112 47-105Q23-70 31-48Q54-70 94-69Q65-42 68 0Q-5-18-80 8Z',
      '#80402b'
    ) +
      s.path('M-65-10L-72-45L-33-19L-38-81L-9-33Q16-80 34-89Q9-22 60-57L49-13Z', 'wood') +
      s.line('M-59-19L-61-27M-21-26L-28-54M-1-26L14-53', '#f9b561', 6),
    { sy: height, angle: cut ? 0 : 8 * s.wave }
  );
  return (
    s.box(x, 186, 289, 291, 66, 'wood') +
    s.box(x, 182, 268, 268, 58, 'sky') +
    s.at(x, 0, s.path('M-124 160L-27 53H1L-122 185ZM60 307L126 245V267L81 307Z', '#ffffff', 0.56)) +
    s.at(
      x,
      300,
      s.raised('M-114 19Q-111-85-55-86H55Q111-85 114 19Z', cut ? 'teal' : 'navy', 7) +
        s.line('M-84 7L-69-30M-49 10L-44-30M84 7L69-30M50 10L44-30', '#a7dceb', 7, 0.6)
    ) +
    s.portrait(cut ? 'dog' : 'pup', cut ? 'puzzled' : 'amazed', x, 190, 224, {
      look: cut ? 1 : -1,
    }) +
    hair +
    (cut
      ? civic(s, 'scissors', 328 - 65 * snip, 96 + 9 * s.wave, 181, -73) +
        s.at(
          301 + 68 * snip,
          82 + 211 * s.span(s.t, 0.35, 0.76),
          s.path('M-18-23Q17-17 8-49Q44-29 17 1Q4 14-18-23Z', 'wood'),
          { angle: 360 * s.span(s.t, 0.35, 0.8), opacity: s.hold(s.t, 0.34, 0.42, 0.71, 0.78) }
        )
      : s.at(
          86,
          206,
          s.raised('M-45-83H45L31 57H-30Z', 'teal', 7) +
            s.box(0, 68, 64, 26, 6, 'navy') +
            s.line('M-34-72H34', '#d2fff5', 6) +
            s.item('drop', 0, -15, 66) +
            s.glint(-31, -41, 18),
          { angle: -9 + 3 * s.bob }
        ) +
        s.glint(326, 71, 22) +
        s.glint(273, 52, 15, 0.12))
  );
}

function glass(s) {
  return (
    s.raised(s.pill(232, 176, 327, 272, 18), 'wood', 9) +
    s.box(230, 174, 293, 239, 12, 'sky') +
    tree(s, 338, 217, 0.88) +
    s.portrait('cat', 'skeptic', 177, 224, 168, { look: 1 }) +
    s.box(230, 174, 286, 235, 11, '#81d6ed', 0.24) +
    s.path('M88 128L167 57H233L89 192ZM207 292L353 60H375V82L237 291Z', '#ffffff', 0.54) +
    s.box(231, 176, 14, 252, 4, 'paper') +
    s.box(231, 173, 299, 14, 4, 'paper') +
    s.at(340, 299, visitor(s, s.t, 'pigeon', s.accent), { scale: 0.61, sx: -1 }) +
    s.glint(139, 106, 18)
  );
}

function potato(s) {
  return (
    s.shadow(246, 299, 166) +
    s.at(
      236,
      191,
      s.raised(
        'M-154 12Q-159-73-88-101C-23-122 126-101 153-24Q174 42 98 68C20 87-45 128-110 100Q-154 78-154 12Z',
        '#e7a458',
        10
      ) +
        s.line('M-133-19Q-119-70-61-79', '#ffe0a2', 13, 0.9) +
        [
          [-111, 36],
          [-23, 58],
          [11, -42],
          [57, 8],
          [100, -20],
          [-68, -24],
          [-53, 9],
        ]
          .map(([x, y]) =>
            s.at(x, y, s.oval(0, 0, 9, 6, '#a76435') + s.line('M-6 7Q0 12 9 5', '#f5c97d', 4), {
              angle: x,
            })
          )
          .join(''),
      { angle: -9 + 3 * s.bob }
    ) +
    s.at(361, 262, s.item('leaf', 0, 0, 121, 13) + s.item('leaf', -46, 23, 92, -146))
  );
}

export const pictures = {
  era: story(
    'sky',
    (s) =>
      columns(s, 113, 271, 173) +
      s.arrow(117, 76, 347, 71, {
        width: 11,
        bend: 27,
        tone: 'blue',
        grow: 0.61 + 0.39 * s.accent,
      }) +
      detail(s, 'city', 349, 188, 191) +
      s.item('hourglass', 224, 225, 129, -8 * s.wave)
  ),
  kongres: story(
    'peach',
    (s) =>
      civic(s, 'chief', 235, 92, 134, 2, 'show') +
      s.box(235, 185, 158, 78, 6, 'wood') +
      s.box(236, 149, 186, 20, 5, 'navy') +
      microphone(s, 298, 124, 39, -17) +
      s.item('globe', 234, 190, 49) +
      crowd(s, ['bear', 'dog', 'mouse', 'pup'], 314, 101, 322, 240, 'show', 'talk') +
      civic(s, 'idCard', 101, 98, 93, -10 * s.bob)
  ),
  godność: story(
    'mint',
    (s) =>
      s.pal('cat', 'proud', 236, 309, 246, { pose: 'chest', head: -6 * s.wave }) +
      civic(s, 'ribbon', 306, 249, 80) +
      s.stars(234, 146, 153)
  ),
  nerwowy: story(
    'rose',
    (s) =>
      s.pal('bear', 'worry', 177, 261, 218, { pose: 'shy', head: 6 * s.ring }) +
      s.table(244) +
      s.repeat(4, (i) => s.item('pen', 173 + 47 * i, 251 + 9 * i, 143 - 15 * i, -53 + s.bob * 3)) +
      s.item('clock', 361, 104, 144, 0, { speed: 2 })
  ),
  testować: story('sky', (s) => salon(s, false)),
  olbrzymi: story(
    'sky',
    (s) =>
      s.oval(232, 304, 266, 47, 'paper') +
      cabin(s, 97, 262, 0.64) +
      s.at(292, 174, snowman(s.t, s), { scale: 1.46 }) +
      s.snow(s.t, { count: 27 })
  ),
  mroczny: story(
    'night',
    (s) =>
      s.door(278, 300, 247, {
        open: 0.57 + 0.14 * s.wave,
        room: 'night',
        tone: 'plum',
        frame: 'navy',
      }) +
      s.oval(125, 77, 88, 84, 'glow', 0.38 + 0.23 * s.bob) +
      s.item('bulb', 124, 86, 109, 9 * s.wave) +
      s.pal('mouse', 'worry', 111, 311, 128, { pose: 'shy' })
  ),
  finanse: story(
    'butter',
    (s) =>
      civic(s, 'calculator', 141, 170, 237, -9) +
      civic(s, 'chart', 345, 129, 161, 7) +
      s.item('coins', 319, 257, 185, 3 * s.bob)
  ),
  odejście: story(
    'lilac',
    (s) =>
      s.door(362, 294, 239, { open: s.accent, tone: 'teal', flip: true }) +
      neighbour(s, 'chief', 194 + 95 * s.accent, 315, 195, 'walk') +
      s.item('case', 123 + 93 * s.accent, 260, 116, -7) +
      s.arrow(80, 74, 249, 70, { tone: 'navy', bend: 26, width: 11 })
  ),
  paszport: story(
    'sky',
    (s) =>
      s.shadow(219, 311, 136) +
      civic(s, 'passport', 215, 186, 278, -12) +
      s.item('plane', 334, 92 - 27 * s.wave, 146, -14) +
      s.glint(210, 109, 17)
  ),
  rozbić: story('peach', (s) => {
    const f = s.accent;
    return (
      s.table(255) +
      s.both((d) =>
        s.at(
          241 + d * 59 * f,
          164 + 46 * f,
          s.clip(
            d < 0
              ? 'M-150-118H-9L14-49L-11 0L9 42L-17 120H-150Z'
              : 'M-9-118H150V120H-17L9 42L-11 0L14-49Z',
            s.item('coffee', 0, 0, 218, 0, { steam: false, saucer: false, tone: 'teal' })
          ),
          { angle: d * 34 * f }
        )
      ) +
      s.burst(230, 226, 79, s.span(s.t, 0.13, 0.43), { tone: 'red' }) +
      s.item('bolt', 237, 91, 129, 8 * s.ring)
    );
  }),
  powiązanie: story(
    'night',
    (s) =>
      s.item('bed', 117, 217, 192) +
      s.moon(106, 81, 35) +
      s.item('book', 372, 175, 169, 6) +
      s.item('link', 244, 156, 129, 12 * s.wave)
  ),
  wyskoczyć: story('mint', burstToast, 0.411, 3800),
  marny: story(
    'peach',
    (s) =>
      s.table(212) +
      s.shadow(233, 290, 196) +
      s.oval(233, 232, 193, 66, '#cc9e94') +
      s.oval(233, 222, 193, 65, 'paper') +
      s.line('M60 221C92 148 384 153 407 223', '#4b9eaf', 7) +
      s.oval(233, 220, 149, 40, '#edd3bd') +
      s.oval(232, 226, 147, 35, 'cream') +
      s.repeat(3, (i) => s.item('dumpling', 178 + i * 52, 215 - 9 * (i % 2), 51, 4 - 7 * i)) +
      s.item('why', 253, 82 - 7 * s.bob, 88) +
      s.hand(314 + 9 * s.wave, 244, 99, { pose: 'point', angle: -69, whose: 'rudek' })
  ),
  komisarz: story(
    'sky',
    (s) =>
      civic(s, 'inspector', 292, 181, 244, -3, 'show') +
      detail(s, 'policeCar', 146, 257, 171, 6) +
      detail(s, 'badge', 109, 104, 117, 8 * s.wave)
  ),
  gust: story(
    'lilac',
    (s) =>
      s.item('mirror', 245, 159, 236) +
      s.item('shirt', 100, 232, 162, -5, { tone: 'teal' }) +
      s.item('shirt', 372, 230, 151, 9, { tone: 'coral' }) +
      s.item('heart', 140, 85 - 13 * s.hop, 90, -7)
  ),
  seksowny: story('rose', barberApron),
  pokryć: story(
    'sky',
    (s) =>
      cabin(s, 161, 268, 1.18) +
      tree(s, 350, 291, 1.29) +
      s.path(
        s.d`M0 ${308 - 39 * s.accent}Q137 ${281 - 49 * s.accent} 480 ${324 - 61 * s.accent}V360H0Z`,
        'paper'
      ) +
      s.line('M51 148L159 71L278 144', 'paper', 26, s.accent) +
      s.snow(s.t, { count: 48, ground: 288 })
  ),
  korporacja: story(
    'sky',
    (s) =>
      detail(s, 'tower', 104, 170, 191) +
      detail(s, 'tower', 323, 166, 217) +
      civic(s, 'tower', 224, 150, 275) +
      civic(s, 'briefcase', 316, 269, 129, 5 * s.bob)
  ),
  smaczny: story(
    'peach',
    (s) =>
      s.pal('rabbit', 'delight', 146, 247, 224, { pose: 'cheer' }) +
      s.table(234) +
      soup(s, 272, 237, 0.68, s.t, 'blue') +
      s.item('heart', 338, 90 - 18 * s.hop, 105, 6)
  ),
  zwolennik: story(
    'butter',
    (s) =>
      s.pal('panda', 'proud', 135, 310, 205, { pose: 'cheer' }) +
      s.say('alarm', 325, 102, 163, 193, 142) +
      s.item('yes', 353, 235, 93, -6 * s.bob)
  ),
  zamieszkać: story(
    'mint',
    (s) =>
      cabin(s, 310, 253, 1.18, 'coral') +
      s.item('box', 298, 279, 122, -6) +
      neighbour(s, 'woman', 111, 307, 213, 'wave') +
      s.item('key', 186, 226, 99, 17 * s.wave)
  ),
  słusznie: story(
    'sky',
    (s) =>
      s.rain(s.t, { count: 28 }) +
      detail(s, 'umbrella', 177, 165, 286, 7 * s.wave) +
      s.item('tick', 337, 225, 147, 4 * s.bob)
  ),
  aktorka: story(
    'lilac',
    (s) =>
      s.path('M147 0L-8 353H409L214 0Z', '#fff2c7', 0.51) +
      neighbour(s, 'woman', 188, 305, 231, 'cheer') +
      s.item('film', 361, 121, 155, -8) +
      s.item('cupWin', 332, 257, 111, 6 * s.bob)
  ),
  zatoka: story(
    'sky',
    (s) =>
      water(s, s.t, 178) +
      s.path('M0 153Q147 174 146 216Q148 291 338 263Q435 233 389 158L480 137V360H0Z', 'leaf') +
      s.path('M0 168Q123 179 117 223Q116 332 368 283Q479 232 413 156L480 143V360H0Z', 'gold') +
      boat(s, 262, 218, 0.88, 6 * s.bob) +
      detail(s, 'palm', 70, 173, 174, 5 * s.wave)
  ),
  rozprawa: story('butter', tribunal),
  moneta: story(
    'mint',
    (s) => s.shadow(229, 306, 134) + coin(s, 235, 176, 129, 0.29 * s.wave) + s.glint(139, 104, 27)
  ),
  chaos: story(
    'peach',
    (s) =>
      s.table(274) +
      ['pan', 'eggs', 'pot', 'milk', 'spoon', 'cake', 'cheese']
        .map((name, i) =>
          s.item(
            name,
            81 + ((i * 149) % 331),
            97 + ((i * 69) % 191),
            118,
            (i - 3) * 22 + 19 * s.swing(s.t, 2, i / 6)
          )
        )
        .join('')
  ),
  ciemno: story(
    'night',
    (s) =>
      s.moon(365, 64, 33) +
      cabin(s, 331, 267, 1, 'plum', 'navy', 'gold') +
      tree(s, 445, 312, 0.89, 'navy') +
      s.path('M-3 15H483V360H-3Z', '#110c39', 0.36) +
      s.oval(109, 129, 103, 103, 'glow', 0.7 + 0.23 * s.bob) +
      detail(s, 'lamp', 100, 150, 129, -6) +
      neighbour(s, 'woman', 196, 311, 174, 'walk')
  ),
  asystent: story(
    'mint',
    (s) =>
      civic(s, 'professor', 125, 190, 196, -3, 'show') +
      civic(s, 'student', 344, 220, 174, 3, 'glad') +
      s.item('page', 240, 228 - 14 * s.hop, 107, 9 * s.wave) +
      s.item('lens', 296, 87, 104, 4 * s.wave)
  ),
  lalka: story(
    'rose',
    (s) =>
      s.shadow(233, 306, 124) +
      s.at(
        239,
        170,
        s.both((d) =>
          s.at(
            0,
            0,
            s.line('M27 60L39 122', '#ffd09f', 24) +
              s.oval(44, 119, 24, 17, 'red') +
              s.line('M34 10L93 44', '#ffd09f', 23) +
              s.oval(98, 43, 17, 14, 'cream') +
              s.oval(64, -66, 41, 46, 'wood'),
            { sx: d }
          )
        ) +
          s.raised('M-37-23H36L76 85Q0 112-76 85Z', 'plum', 7) +
          s.item('heart', 0, 48, 55) +
          s.oval(0, -54, 70, 69, '#ffcb94') +
          s.path('M-70-48C-85-150 96-148 70-52Q25-88-20-94Q-38-64-70-48Z', 'wood') +
          s.both(
            (d) =>
              s.oval(28 * d, -54, 9, 13, 'navy') +
              s.oval(28 * d - 3, -59, 3, 4, 'paper') +
              s.oval(39 * d, -35, 11, 6, '#ef9384')
          ) +
          s.line('M-14-29Q0-15 14-29', 'wine', 5) +
          s.item('flower', 55, -93, 54),
        { angle: 6 * s.wave }
      )
  ),
  wstęp: story(
    'butter',
    (s) =>
      s.item('openBook', 250, 186, 354) +
      s.box(167, 192, 103, 126, 8, 'paper') +
      s.item('flag', 173, 177, 93, 4 * s.wave) +
      s.arrow(68, 62, 116, 124, { width: 11, tone: 'plum' })
  ),
  powietrzny: story(
    'sky',
    (s) =>
      detail(s, 'castle', 222, 227, 201) +
      s.oval(232, 296, 187, 39, 'paper') +
      s.item('cloud', 98, 203, 159) +
      s.item('cloud', 361, 222, 193) +
      s.item('plane', 236 + 91 * s.wave, 107 - 14 * s.bob, 162, -13)
  ),
  zarządzanie: story(
    'lilac',
    (s) =>
      s.item('fridge', 327, 192, 242) +
      s.item('planner', 284, 128, 172, -6) +
      neighbour(s, 'woman', 110, 308, 196, 'point') +
      s.item('pen', 193, 188, 101, -17 * s.bob)
  ),
  wyrwać: story(
    'sky',
    (s) =>
      s.hand(180, 204, 147, { pose: 'open', angle: 53, whose: 'rudek' }) +
      s.motion(216, 112, 83, { angle: -14, tone: 'blue' }) +
      s.item('page', 217 + 151 * s.accent, 187 - 89 * s.accent, 167, -16 + 44 * s.wave)
  ),
  prezentacja: story(
    'mint',
    (s) =>
      s.raised(s.pill(258, 145, 306, 187, 9), 'paper', 8) +
      s.box(256, 47, 334, 17, 7, 'navy') +
      s.line('M107 247H411', 'navy', 10) +
      civic(s, 'chart', 287, 147, 162, 0) +
      neighbour(s, 'man', 102, 312, 169, 'point') +
      s.line(s.d`M153 224L${212 + 56 * s.accent} 167`, 'wood', 6)
  ),
  podlegać: story(
    'peach',
    (s) =>
      civic(s, 'chief', 235, 79, 117, 0, 'show') +
      s.line('M235 146V178H105V212M235 178H364V212', 'navy', 7) +
      s.both((d) => civic(s, 'worker', 236 + 130 * d, 254, 122, 3 * s.wave * d)) +
      s.arrow(146, 171, 192, 98, { tone: 'blue', width: 9, bend: 17 })
  ),
  'w międzyczasie': story(
    'rose',
    (s) =>
      detail(s, 'oven', 108, 189, 193) +
      s.item('cake', 348, 229, 174, 3 * s.bob) +
      s.line('M232 46V308', 'plum', 5, 0.5) +
      s.item('clock', 233, 92, 111, 0, { speed: 2 })
  ),
  ziemniak: story('mint', potato),
  bezdomny: story(
    'dusk',
    (s) =>
      s.item('house', 334, 153, 222, 0, { opacity: 0.43 }) +
      neighbour(s, 'man', 168, 309, 178, 'sad') +
      s.item('case', 267, 272, 116, 6) +
      s.item('heart', 316, 117, 81, 3 * s.wave)
  ),
  czapka: story(
    'sky',
    (s) =>
      s.shadow(240, 291, 143) +
      s.item('cap', 239, 162, 322, -12 + 4 * s.wave) +
      s.snow(s.t, { count: 21, ground: 309 })
  ),
  szyba: story('mint', glass),
  zaburzenie: story(
    'night',
    (s) =>
      s.item('bed', 195, 226, 279) +
      s.moon(393, 78, 33) +
      s.portrait('cat', 'shock', 128, 164, 101) +
      s.item('phone', 319, 233, 129, 22, { ring: true, mark: 'bolt' }) +
      s.zzz(218, 115, s.t, { size: 24, tone: 'paper' }) +
      s.item('no', 264, 95, 85)
  ),
  pomnik: story(
    'sky',
    (s) =>
      meadow(s) +
      tree(s, 73, 264, 0.96) +
      tree(s, 413, 252, 1.14) +
      s.shadow(241, 310, 167) +
      s.raised(s.pill(240, 294, 260, 32, 6), 'navy', 6) +
      s.box(240, 239, 198, 84, 5, 'steel') +
      s.path('M286 198H339V279H286Z', '#8896ab') +
      s.raised(s.pill(218, 242, 94, 46, 5), 'gold', 4) +
      s.line('M191 235H246M201 249H238', '#a05d34', 5) +
      s.raised(
        'M137 187Q151 164 203 147L203 108L265 110L263 144Q320 148 343 188Z',
        '#7186a1',
        9,
        '#354467'
      ) +
      s.path(
        'M151 188Q169 163 203 150L243 188ZM214 152L255 136L291 154L285 188L262 188Z',
        'steel'
      ) +
      s.path('M175 178L196 166L224 188H212ZM274 158L302 169L306 188H291Z', '#8299b2') +
      s.path(
        'M196 93Q182 61 226 41Q266 25 284 71L284 88L298 110L284 114L280 135Q277 148 252 144L214 133Z',
        'steel'
      ) +
      s.path(
        'M204 128Q196 116 188 104Q171 113 176 91C148 81 173 55 180 56Q173 35 201 37Q224 7 248 34Q283 13 294 46Q309 72 268 71Q232 60 231 102L214 109Z',
        '#637d9d'
      ) +
      s.line('M191 64Q189 43 219 52M221 58Q225 36 250 47M186 87Q193 67 210 77', '#afbfd0', 7) +
      s.oval(228, 105, 14, 18, 'steel') +
      s.line('M223 108q0-12 9-9M255 85l17-2M257 96q7 4 14-1M265 123h14', '#586884', 5) +
      s.raised(s.pill(242, 195, 245, 20, 5), 'navy', 6) +
      s.at(359, 194, visitor(s, s.t, 'pigeon', s.hop * 0.43, s.late), { scale: 0.45, sx: -1 })
  ),
  link: story(
    'lilac',
    (s) =>
      s.item('phone', 132, 181, 231, -7, { mark: 'chat' }) +
      s.item('link', 248, 154, 144, 8 * s.bob) +
      s.item('page', 366, 196, 178, 6) +
      s.item('cake', 363, 221, 104)
  ),
  obowiązywać: story(
    'sky',
    (s) =>
      s.pal('cat', 'sleep', 132, 305, 203, { pose: 'hug' }) +
      s.zzz(174, 100, s.t) +
      s.item('silent', 334, 164, 164) +
      s.item('tick', 382, 265, 90, 4 * s.bob)
  ),
  równowaga: story(
    'peach',
    (s) =>
      s.oval(233, 303, 124, 21, 'shade') +
      s.path('M174 305L236 235L299 305Z', 'teal') +
      s.at(
        236,
        232,
        s.box(0, 0, 368, 28, 8, 'wood') +
          s.both((d) => s.item('ball', 119 * d, -60, 110, 23 * d * s.wave)),
        { angle: 8 * s.bob }
      )
  ),
  zaznaczyć: story(
    'mint',
    (s) =>
      s.item('planner', 212, 177, 313, -6) +
      s.line(s.disc(241, 194, 30), 'red', 9, s.accent) +
      s.item('pen', 329 + 24 * s.bob, 140, 188, 9 * s.wave)
  ),
  'toczyć się': story(
    'butter',
    (s) =>
      s.line('M-10 216L490 318', 'wood', 19) +
      s.at(
        -111 + 702 * s.t,
        119 + 143 * s.t,
        s.oval(0, 0, 65, 65, 'orange') +
          s.oval(-12, -19, 43, 39, '#ffbb4a') +
          s.line('M-39-22Q-27-43-13-41', '#fff9c8', 8) +
          leaf(s, 0, -55, -26, 0.69),
        { angle: 635 * s.t }
      ) +
      s.arrow(147, 58, 333, 92, { tone: 'red', width: 12 }),
    0.556
  ),
  tron: story(
    'lilac',
    (s) =>
      s.shadow(235, 310, 149) +
      s.both((d) => s.line(s.d`M${232 + 82 * d} 227v80`, 'wood', 23)) +
      s.raised(s.pill(236, 149, 204, 218, 58), 'gold', 9) +
      s.box(236, 150, 173, 187, 46, 'wine') +
      s.item('crown', 237, 103, 122, 3 * s.wave) +
      s.raised(s.pill(235, 228, 254, 61, 23), 'red', 9) +
      s.both((d) => s.box(235 + 112 * d, 213, 38, 88, 17, 'gold')) +
      s.glint(318, 175, 18)
  ),
  jabłko: story(
    'mint',
    (s) =>
      s.shadow(229, 304, 148) +
      s.item('apple', 226, 176, 308, 5 * s.wave) +
      s.glint(150, 129, 26) +
      s.glint(325, 209, 14, 0.32)
  ),
  cywilizacja: story(
    'sky',
    (s) =>
      detail(s, 'tent', 94, 228, 148) +
      detail(s, 'city', 336, 177, 255) +
      s.arrow(86, 90, 226, 85, { bend: 30, tone: 'pine', width: 10, grow: 0.64 + 0.36 * s.accent })
  ),
  bolesny: story(
    'peach',
    (s) =>
      detail(s, 'leg', 207, 159, 275, -14 + 5 * s.ring) +
      s.box(298, 285, 70, 58, 7, 'red') +
      s.burst(284, 251, 104, s.span(s.t, 0.2, 0.77), { tone: 'coral' }) +
      s.item('bolt', 341, 134, 148, 19)
  ),
  licencja: story(
    'sky',
    (s) =>
      laptop(s, 173, 184, 275, s.item('lock', 0, -15, 94, 5 * s.bob)) +
      civic(s, 'fileStamp', 335, 189, 198, 12) +
      s.item('tick', 391, 273, 89, -6)
  ),
  laptop: story(
    'sky',
    (s) =>
      laptop(s, 235, 199, 375, s.portrait('cat', 'sleep', 0, -2, 111)) +
      s.zzz(309, 120, s.t, { size: 23 }) +
      s.glint(100, 111)
  ),
  siódmy: story(
    'butter',
    (s) =>
      s.shadow(233, 283, 208) +
      s.repeat(7, (i) =>
        s.item(
          'key',
          40 + i * 62,
          191 - (i === 6 ? 39 * s.accent : 0),
          i === 6 ? 108 : 82,
          4 * s.swing(s.t, 2, i / 7),
          { opacity: i === 6 ? 1 : 0.73 }
        )
      ) +
      s.write(7, 412, 56, 41, 'navy') +
      s.item('tick', 409, 279, 79)
  ),
  wstępny: story(
    'peach',
    (s) =>
      s.item('planner', 197, 176, 293, -8) +
      s.item('pen', 300 + 36 * s.wave, 182, 214, 11) +
      s.item('why', 376, 72, 78, -7 * s.wave)
  ),
  obsługiwać: story(
    'mint',
    (s) =>
      s.table(266) +
      s.item('tea', 93, 223, 105) +
      civic(s, 'clerk', 240, 141, 189, 4 * s.bob, 'show') +
      plate(s, 240, 247, 90) +
      s.item('cake', 249, 207, 96) +
      s.item('coffee', 374, 225, 129)
  ),
  radiowy: story(
    'peach',
    (s) =>
      detail(s, 'radio', 165, 207, 232, -6) +
      microphone(s, 346, 180, 144, 6 * s.wave) +
      s.item('audio', 260, 66, 119)
  ),
  dieta: story(
    'mint',
    (s) =>
      s.table(277) +
      s.item('plate', 231, 238, 254) +
      s.item('apple', 157, 181, 125, -6) +
      s.item('broccoli', 290, 179, 161, 9 * s.wave) +
      s.item('planner', 374, 78, 101, 12)
  ),
  pyszny: story(
    'rose',
    (s) =>
      s.pal('panda', 'love', 241, 269, 232, { pose: 'cheer', jump: 21 * s.hop }) +
      s.table(245) +
      plate(s, 246, 258, 122) +
      cake(s, 245, 219, 0.61) +
      s.both((d) => s.item('heart', 236 + 157 * d, 124 - 19 * s.hop, 61, 12 * d))
  ),
  ciąć: story('butter', (s) => salon(s, true), 0.35),
  dolny: story('sky', (s) => shelves(s, 2, ['cheese', 'pear', 'chocolate'])),
  obrót: story(
    'sky',
    (s) =>
      s.shadow(227, 312, 171) +
      ferris(s, 234, 167, 0.99, s.t * 5) +
      s.arrow(88, 86, 218, 35, { tone: 'plum', bend: 26, width: 10 })
  ),
  pomocny: story(
    'peach',
    (s) =>
      neighbour(s, 'son', 136, 300, 189, 'hold') +
      s.item('phone', 229, 216, 128, 26, { mark: 'drop' }) +
      neighbour(s, 'gran', 364, 303, 197, 'wow', true) +
      s.item('heart', 233, 83 - 17 * s.hop, 95)
  ),
  ciuch: story(
    'lilac',
    (s) =>
      detail(s, 'wardrobe', 164, 165, 275) +
      s.item('shirt', 335, 222 - 57 * s.accent, 213, 5 * s.wave, { tone: 'coral' }) +
      s.arrow(413, 61, 294, 57, { tone: 'navy', bend: -24, width: 10 })
  ),
  stado: story(
    'mint',
    (s) =>
      s.table(286, 'wood') +
      s.line('M-6 164H486', 'navy', 10) +
      s.repeat(6, (i) =>
        s.at(
          82 + 150 * (i % 3),
          160 + 131 * Math.floor(i / 3),
          visitor(
            s,
            s.t,
            'pigeon',
            s.beat(s.after(s.t, i / 7), 0.12, 0.46),
            s.beat(s.after(s.t, i / 7), 0.54, 0.81)
          ),
          { scale: 0.51, sx: i % 3 === 2 ? -1 : 1 }
        )
      )
  ),
  publiczność: story(
    'night',
    (s) =>
      s.path('M180 0H280L382 197H79Z', '#fff2c3', 0.48) +
      microphone(s, 232, 115, 91, 7 * s.bob) +
      s.item('song', 318, 82, 89, 13) +
      crowd(s, ['bear', 'pig', 'pup', 'cat'], 328, 116, 335, 240, 'cheer', 'glad') +
      s.confetti()
  ),
  znaczny: story(
    'mint',
    (s) =>
      s.item('fridge', 149, 179, 271) +
      s.item('cash', 148, 177, 128, -12) +
      civic(s, 'chart', 340, 182, 185, 3 * s.wave) +
      s.glint(399, 102)
  ),
  legalny: story(
    'sky',
    (s) =>
      civic(s, 'scales', 146, 169, 223) +
      s.item('book', 321, 216, 192, 11, { tone: 'navy' }) +
      s.item('tick', 365, 102, 128, -8 * s.wave)
  ),
  dystans: story(
    'butter',
    (s) =>
      s.pal('cat', 'skeptic', 97, 258, 164, { pose: 'chest' }) +
      neighbour(s, 'woman', 387, 260, 184, 'wave', true) +
      s.item('sandwich', 355, 217, 96, -12) +
      measure(s, 238, 305, 297 + 21 * s.wave)
  ),
  cios: story(
    'rose',
    (s) =>
      s.pal('bear', 'shock', 125, 313, 196, { pose: 'shy', head: 7 * s.ring }) +
      s.item('shop', 351, 195, 182, 0, { mark: 'cake' }) +
      s.item('lock', 355, 238, 104) +
      s.item('bolt', 228, 101, 114, -10)
  ),
  winić: story(
    'peach',
    (s) =>
      detail(s, 'oven', 343, 205, 202, 4 * s.ring) +
      s.pal('cat', 'mad', 96, 312, 172, { pose: 'point' }) +
      s.say('no', 243, 91, 149, 139, 171) +
      s.puff(370, 64, 56, s.t, { tone: '#958c87' })
  ),
  ceremonia: story(
    'lilac',
    (s) =>
      s.table(264) +
      s.item('coffee', 237, 222, 196) +
      s.item('crown', 228, 70, 94, 5 * s.bob) +
      s.both((d) => s.item('candle', 244 + d * 154, 184, 164, 1.9 * s.bob)) +
      s.stars(250, 137, 156)
  ),
  obsesja: story(
    'rose',
    (s) =>
      s.line('M42 96H425', 'navy', 19) +
      s.repeat(3, (i) =>
        s.at(
          111 + i * 122,
          108,
          s.raised('M-48-13H46V161H-48Z', ['teal', 'blue', 'teal'][i], 7) +
            s.line('M-38 126H36M-38 140H36', 'cream', 7),
          { angle: i === 1 ? 10 * (1 - s.accent) : 0 }
        )
      ) +
      s.item('ruler', 239, 288, 191, 0) +
      s.glint(229, 105, 19)
  ),
  zlecenie: story(
    'butter',
    (s) =>
      civic(s, 'folder', 183, 193, 241, -7) +
      s.item('report', 244, 162, 165, 5) +
      s.item('alarm', 357, 213, 161, 5) +
      s.glint(345, 117)
  ),
  żądanie: story(
    'sky',
    (s) =>
      s.item('bus', 145, 181, 218) +
      s.box(359, 178, 41, 372, 5, 'gold') +
      s.raised(s.pill(355, 172, 111, 141, 22), 'navy', 8) +
      s.oval(355, 170, 39, 39, 'red') +
      s.hand(354, 200 - 36 * s.accent, 114, { angle: -26, whose: 'rudek' }) +
      s.burst(355, 166, 69, s.span(s.t, 0.25, 0.69), { tone: 'coral' })
  ),
};
