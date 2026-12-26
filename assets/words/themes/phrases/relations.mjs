import { story } from './stage.mjs';

export const pictures = {
  'zadać pytanie': story(
    'butter',
    (s) =>
      s.pal('bear', 'puzzled', 152, 316, 230, { pose: 'wave', head: -9 * s.accent }) +
      s.say('why', 336, 120, 194, 228, 180, { angle: 8 * s.wave, scale: 0.8 + 0.26 * s.accent }) +
      s.item('openBook', 322, 260, 131, -9)
  ),
  'zabrać głos': story(
    'mint',
    (s) =>
      s.actor('rudek', 'talk', s.t, { x: 235, y: 283, height: 231 }) +
      s.table(237) +
      s.line('M313 269V210L268 180', 'navy', 9) +
      s.oval(266, 180, 17, 12, 'navy') +
      s.box(313, 273, 72, 14, 7, 'navy') +
      s.say('silent', 377, 91, 138, 311, 159) +
      s.item('page', 146, 276, 101, -16)
  ),
  'nawiązać kontakt': story(
    'mint',
    (s) =>
      s.item('window', 370, 178, 188) +
      s.pal('dog', 'amazed', 364, 292, 146, { side: -1, pose: 'wave' }) +
      s.pal('mouse', 'smile', 111 + 34 * s.accent, 323, 193, { pose: 'wave', jump: 13 * s.hop }) +
      s.say('chat', 203, 82, 136, 188, 171)
  ),
  'utrzymywać kontakt': story(
    'sky',
    (s) =>
      s.both((i) =>
        s.item('house', 235 + 142 * i, 225, 172, 0, { tone: i === 1 ? 'teal' : 'coral' })
      ) +
      s.line('M95 147Q236-18 387 147', '#ffffff', 8, 0.76) +
      s.item(
        'envelope',
        239 + 132 * s.wave,
        133 - 60 * Math.abs(s.swing(s.t, 1, 0.25)),
        100,
        16 * s.bob
      ) +
      s.item('heart', 236, 227, 71 + 11 * s.bob)
  ),
  'dotrzymać słowa': story(
    'night',
    (s) =>
      s.item('moon', 75, 64, 80) +
      s.pal('pup', 'smile', 131, 319, 194, { pose: 'point' }) +
      s.item('phone', 246, 214, 106, -12, { mark: 'receiver', ring: true }) +
      s.item('clock', 358, 116, 193, -5, { hour: 11, minute: 59, tone: 'plum' }) +
      s.item('yes', 353, 269, 109 * s.accent)
  ),
  'dotrzymać towarzystwa': story(
    'peach',
    (s) =>
      s.pal('dog', 'smile', 130, 288, 190, { pose: 'show', lean: 3 * s.wave }) +
      s.pal('fox', 'wink', 373 - 27 * s.accent, 280, 190, { pose: 'heart', side: -1 }) +
      s.table(257) +
      s.item('birthday', 239, 256, 158, 4 * s.wave) +
      s.both((i) => s.item('tea', 238 + 143 * i, 288, 86))
  ),
  'stracić cierpliwość': story(
    'sky',
    (s) =>
      s.item('map', 134, 128, 169) +
      s.pal('cat', 'mad', 311, 320, 195, { pose: 'cheer', lean: 7 * s.ring }) +
      s.item('car', 152, 258, 172, 3 * s.ring) +
      s.say('no', 314, 77, 133, 296, 151)
  ),
  'mieć pretensje': story(
    'butter',
    (s) =>
      s.pal('rabbit', 'grumpy', 134, 320, 213, { pose: 'point', head: 8 * s.wave }) +
      s.set('plant', 337, 319, 194, { droop: 1, angle: 5 * s.ring }) +
      s.say('surprise', 262, 83, 130, 194, 189, { angle: 6 * s.ring })
  ),
  'złożyć życzenia': story(
    'peach',
    (s) =>
      s.pal('bear', 'glad', 127, 311, 203, { pose: 'wave' }) +
      s.item('receiver', 49, 192, 78, -8 * s.wave) +
      s.say('birthday', 321, 111, 205, 202, 173) +
      s.item('alarm', 330, 263, 128, 0, { hour: 6 })
  ),
  'zawracać głowę': story(
    'lilac',
    (s) =>
      s.pal('bear', 'grumpy', 182, 322, 202, { pose: 'chest', head: 8 * s.ring }) +
      s.pal('mouse', 'talk', 367, 318, 154, { side: -1, pose: 'wave' }) +
      s.repeat(3, (i) =>
        s.item('chat', 84 + 108 * i, 83 + 20 * s.swing(s.t, 2, 0.25 * i), 83 + i * 8, -7 + 8 * i, {
          tone: ['paper', 'gold', 'sky'][i],
          mark: 'why',
        })
      )
  ),
  'mieć rację': story(
    'sky',
    (s) =>
      s.at(0, 0, s.snow(s.t, { count: 27 })) +
      s.pal('mouse', 'sigh', 145, 322, 201, { pose: 'heart' }) +
      s.item('cap', 146, 75 + 28 * s.accent, 145, 5 * s.ring) +
      s.say('yes', 353, 133, 161, 216, 175) +
      s.item('snow', 351, 258, 93, 60 * s.t)
  ),
  'dojść do porozumienia': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'smile', 114, 315, 177, { pose: 'point', lean: 5 * s.accent }) +
      s.pal('cat', 'glad', 373, 315, 166, { side: -1, pose: 'point', lean: -5 * s.accent }) +
      s.say('yes', 169, 85, 125, 133, 173) +
      s.say('yes', 318, 82, 127, 339, 180) +
      s.pal('pup', 'smile', 243, 331, 113, { jump: 24 * s.hop })
  ),
  'zrobić wrażenie': story(
    'lilac',
    (s) =>
      s.pal('fox', 'proud', 170, 322, 252, { head: -6 * s.wave }) +
      s.item('suit', 169, 267, 125) +
      s.line('M216 273L262 303', 'navy', 4) +
      s.item('price', 274, 286, 78, -16 * s.bob) +
      s.pal('mouse', 'amazed', 386, 306, 152, { side: -1, pose: 'shy' }) +
      s.stars(230, 193, 166)
  ),
  'okazać szacunek': story(
    'peach',
    (s) =>
      s.item('door', 343, 200, 215) +
      s.pal('panda', 'smile', 366, 318, 161, { pose: 'wave', side: -1 }) +
      s.pal('cat', 'relief', 102, 315, 201, { pose: 'chest', lean: 20 * s.accent }) +
      s.item('hat', 134 + 126 * s.accent, 79 + 169 * s.accent, 111, 23 * s.accent)
  ),
  'mieć zaufanie do': story(
    'sky',
    (s) =>
      s.pal('dog', 'wink', 126, 311, 184, { pose: 'point' }) +
      s.say('sun', 212, 81, 161, 173, 164) +
      s.item('rain', 359, 104, 144) +
      s.item('boot', 344, 249 - 27 * s.hop, 137, 6 * s.wave) +
      s.item('bag', 303, 264, 135, -6)
  ),
  'wejść w słowo': story(
    'rose',
    (s) =>
      s.pal('dog', 'talk', 103, 315, 166, { pose: 'point' }) +
      s.pal('cat', 'oops', 374, 316, 169, { side: -1, pose: 'wave' }) +
      s.say('dots', 157, 98, 165, 127, 197) +
      s.say('surprise', 351 - 67 * s.accent, 90, 139, 337, 193, { tone: 'gold' }) +
      s.item('scarf', 240, 288, 128, 71)
  ),
  'zmienić temat': story(
    'sky',
    (s) =>
      s.pal('pup', 'talk', 236, 329, 171, { pose: 'shrug', look: s.wave }) +
      s.say('bolt', 100, 116, 132, 180, 185) +
      s.say('fire', 376, 116, 133, 296, 181) +
      s.arrow(176, 101, 301, 96, { bend: 68, width: 10, grow: 0.21 + 0.79 * s.accent })
  ),
  'utrzymać w tajemnicy': story(
    'lilac',
    (s) =>
      s.pal('bear', 'serious', 121, 313, 221, { pose: 'quiet', head: 6 * s.wave }) +
      s.door(347, 316, 241, {
        open: 0.14 + 0.78 * s.accent,
        inside: s.item('birthday', 16, -67, 103),
      }) +
      s.item('balloon', 274, 109 - 10 * s.bob, 74, -8)
  ),
  'dać do zrozumienia': story(
    'butter',
    (s) =>
      s.pal('panda', 'wink', 113, 306, 211, { pose: 'point', carry: s.item('suit', 0, -24, 52) }) +
      s.say('star', 243, 73, 125, 186, 146) +
      s.pal('rabbit', 'puzzled', 364, 314, 178, { side: -1, pose: 'think' }) +
      s.item('why', 386, 87, 87, -5 * s.bob)
  ),
  'mieć coś przeciwko': story(
    'sky',
    (s) =>
      s.item('block', 350, 171, 221) +
      s.pal('cat', 'talk', 101, 310, 167, { pose: 'show' }) +
      s.item('trumpet', 188, 214, 129, -17 + 3 * s.bob) +
      s.say('no', 333, 136, 155, 396, 121) +
      s.note(206, 107 - 19 * s.hop, 25, 'plum', true)
  ),
  'postawić na swoim': story(
    'night',
    (s) =>
      s.path('M-3 0H142Q130 156-2 313Z', 'red') +
      s.path('M480 0H340Q350 156 480 310Z', 'red') +
      s.oval(238, 297, 190, 33, 'cream', 0.66) +
      s.path('M245 268Q344 265 355 185Q387 298 252 298Z', 'leaf') +
      s.path('M317 228L302 201L340 213L331 178L359 196Z', 'pine') +
      s.pal('mouse', 'proud', 219, 301, 218, { pose: 'chest', head: 4 * s.bob }) +
      s.at(
        219,
        113,
        s.raised('M-94 32Q-97-55-1-63Q95-59 92 31Q0-17-94 32Z', 'leaf', 7) +
          s.both((d) => s.oval(47 * d, -27, 15, 20, 'paper') + s.oval(47 * d, -25, 7, 10, 'navy')) +
          s.repeat(5, (i) =>
            s.at(-60 + 30 * i, 4 + Math.abs(i - 2) * 4, s.path('M-10 0H10L1 14Z', 'paper'))
          ),
        { angle: 3 * s.wave }
      )
  ),
  'stanąć w obronie': story(
    'rose',
    (s) =>
      s.pal('dog', 'serious', 126, 313, 195, { pose: 'point', lean: 2 * s.bob }) +
      s.set('cake', 357, 305, 144, { height: 0.39 }) +
      s.item('shield', 232, 245, 143, -9 + 3 * s.bob) +
      s.hand(371, 137 - 34 * s.hop, 106, { whose: 'rudek', pose: 'grab', angle: 175 }) +
      s.burst(283, 165, 47, s.span(s.t, 0.28, 0.75))
  ),
  'pójść na rękę': story(
    'mint',
    (s) =>
      s.item('clock', 118, 106, 135, 0, { hour: 5, minute: 1 }) +
      s.pal('rabbit', 'wink', 346, 312, 219, { pose: 'point', side: -1 }) +
      s.table(266) +
      s.item('report', 148 + 80 * s.accent, 236, 132, -12) +
      s.hand(99 + 83 * s.accent, 269, 82, { pose: 'grab', angle: 58, whose: 'rudek' }) +
      s.item('tick', 227, 119, 76 * s.accent)
  ),
  'mieć dość': story(
    'night',
    (s) =>
      s.item('moon', 399, 69, 87) +
      s.pal('cat', 'grumpy', 132, 325, 192, { pose: 'lower' }) +
      s.say('cheese', 235, 96, 164, 179, 161, { think: true }) +
      s.item('broccoli', 345, 237, 147) +
      s.item('no', 343, 247, 143 * s.accent)
  ),
  'wpaść w złość': story(
    'rose',
    (s) =>
      s.pal('pup', 'mad', 162, 323, 213, { pose: 'cheer', lean: 6 * s.ring }) +
      s.item('map', 350, 225, 181, -9 * s.bob) +
      s.item('bolt', 112, 75, 92, 7) +
      s.item('bolt', 244, 71, 77, -14) +
      s.puff(303, 106, 45, s.span(s.t, 0.31, 0.73))
  ),
  'wziąć do siebie': story(
    'lilac',
    (s) =>
      s.pal('dog', 'sad', 307, 325, 217, { pose: 'chest', head: 7 * s.accent, side: -1 }) +
      s.say('dots', 122, 98, 154, 66, 188) +
      s.arrow(107, 211, 261, 245, { bend: -73, width: 9, grow: 0.23 + 0.77 * s.accent }) +
      s.item('broken', 304, 262, 64 + 4 * s.bob)
  ),
  'poprawić humor': story(
    'sky',
    (s) =>
      s.pal('fox', s.accent > 0.42 ? 'delight' : 'sad', 135, 317, 198, {
        jump: 25 * s.hop,
        pose: s.accent > 0.42 ? 'cheer' : 'lower',
      }) +
      s.set('planner', 337, 310, 178, { busy: true }) +
      s.item('no', 343, 220, 169 * s.accent) +
      s.item('sun', 312, 79, 117 * s.accent)
  ),
  'działać na nerwy': story(
    'butter',
    (s) =>
      s.pal('mouse', 'grumpy', 350 + 3 * s.swing(s.t, 12), 326, 192, { side: -1, pose: 'shy' }) +
      s.item('alarm', 128, 187, 211, 0, { speed: 1 }) +
      s.item('bolt', 269, 124, 91, -8 * s.wave)
  ),
  'mieć poczucie humoru': story(
    'sky',
    (s) =>
      s.pal('bear', 'laugh', 138, 317, 221, { pose: 'heart' }) +
      s.box(348, 216, 16, 207, 6, 'steel') +
      s.box(347, 123, 167, 136, 14, 'navy') +
      s.item('calendar', 348, 124, 111, 0, { day: '?' }) +
      s.item('bus', 364 + 12 * s.bob, 267, 166)
  ),
  'zrobić przykrość': story(
    'peach',
    (s) =>
      s.pal('rabbit', 'cry', 338, 319, 202, { pose: 'shy', head: -8 }) +
      s.item('soup', 123, 230, 186) +
      s.say('no', 116, 80, 124, 105, 143) +
      s.item('broken', 245, 156 + 15 * s.hop, 89, 6 * s.wave)
  ),
  'udzielić rady': story(
    'butter',
    (s) =>
      s.pal('dog', 'talk', 147, 222, 164, { pose: 'point', shadow: false }) +
      s.set('taxi', 146, 312, 216, { height: 0.33 }) +
      s.pal('mouse', 'puzzled', 375, 322, 151, { pose: 'think', side: -1 }) +
      s.say('bulb', 314, 89, 160, 212, 140, { scale: 0.69 + 0.32 * s.accent })
  ),
  'zostawić w spokoju': story(
    'sky',
    (s) =>
      s.both((d) => s.line(s.d`M286 ${195 + d * 41}H427`, 'steel', 18)) +
      s.repeat(6, (i) => s.raised(s.pill(291 + 28 * i, 195, 22, 148, 11), 'paper', 5, '#8a9db2')) +
      s.pal('dog', 'serious', 123, 321, 195, { pose: 'point' }) +
      s.item('stop', 223, 235, 88, -12 * s.wave) +
      s.say('shirt', 132, 79, 141, 132, 165)
  ),
  'wyjść z założenia': story(
    'mint',
    (s) =>
      s.pal('cat', 'relief', 112, 322, 188, { pose: 'chest' }) +
      s.say('shirt', 203, 82, 152, 146, 164, { think: true }) +
      s.set('wash', 373, 309, 178) +
      s.repeat(3, (i) =>
        s.item('shirt', 220 + 48 * i, 240 + 8 * s.swing(s.t, 2, i / 3), 88, 15 * i - 13, {
          tone: ['plum', 'teal', 'coral'][i],
        })
      ) +
      s.raised('M163 249H357L342 307Q339 321 325 321H191Q178 321 175 307Z', 'gold', 6) +
      s.raised(s.pill(259, 252, 205, 20, 8), 'orange', 4) +
      s.repeat(6, (i) => s.box(198 + i * 24, 292, 10, 26, 5, 'wood', 0.56))
  ),
  'zrobić na złość': story('lilac', (s) => {
    const load = s.accent;
    return (
      s.item('lift', 335, 172, 268) +
      s.item('no', 334, 164, 101 * load) +
      s.at(
        51 * load,
        0,
        s.pal('mouse', 'mad', 66, 307, 164, { pose: 'point', lean: 6 * s.ring }) +
          s.item('fridge', 183, 218, 162, -7 + 3 * s.ring)
      ) +
      s.item('bolt', 133, 85, 87, -11 * s.ring)
    );
  }),
  'zyskać zaufanie': story(
    'mint',
    (s) =>
      s.pal('bear', 'glad', 103, 259, 194, { pose: 'heart' }) +
      s.pal('fox', 'smile', 348, 274, 206, { pose: 'point', side: -1 }) +
      s.say('heart', 201, 83, 151, 154, 166) +
      s.table(252) +
      s.item('soup', 122, 245, 129) +
      s.item('soup', 339, 249, 130) +
      s.item('spoon', 279, 226 - 32 * s.accent, 91, -54 + 17 * s.bob)
  ),
};
