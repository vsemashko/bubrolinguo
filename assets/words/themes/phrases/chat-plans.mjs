import { story } from './stage.mjs';

export const pictures = {
  'co tam': story(
    'sky',
    (s) =>
      s.pal('fox', 'wave', 109, 311, 182, { pose: 'wave', head: 7 * s.wave }) +
      s.say('why', 136, 78, 121, 174, 163) +
      s.pal('dog', 'glad', 362, 317, 169, { side: -1, pose: 'cheer' }) +
      s.say('sun', 328, 90, 134, 321, 166)
  ),
  'dawno się nie widzieliśmy': story(
    'mint',
    (s) =>
      s.pal('dog', 'amazed', 91, 321, 184, { pose: 'wave', jump: 12 * s.hop }) +
      s.pal('mouse', 'glad', 305, 316, 229, { side: -1, pose: 'point' }) +
      s.repeat(10, (i) => s.line(s.d`M423 ${73 + i * 25}h${i % 2 ? 13 : 24}`, 'wood', 4)) +
      s.line('M417 49V321', 'wood', 8) +
      s.line('M380 220H423M352 92H423', 'coral', 8)
  ),
  'a co u ciebie': story(
    'sky',
    (s) =>
      s.pal('fox', 'talk', 112, 312, 169, { pose: 'point' }) +
      s.pal('bear', 'puzzled', 364, 318, 172, { side: -1, pose: 'chest' }) +
      s.say('house', 147, 77, 132, 147, 160) +
      s.arrow(221, 86, 286, 86, { width: 9, bend: 17, grow: s.accent }) +
      s.item('why', 343, 85, 91, 8 * s.ring)
  ),
  'masz chwilę': story(
    'rose',
    (s) =>
      s.raised(s.pill(136, 169, 189, 228, 12), 'paper', 8) +
      s.box(136, 151, 163, 163, 7, 'sky') +
      s.pal('panda', 'glad', 95, 213, 105, { shadow: false }) +
      s.pal('cat', 'glad', 177, 214, 106, { shadow: false }) +
      s.item('heart', 136, 89, 52) +
      s.item('clock', 342, 126, 153, -8, { speed: 0.12 }) +
      s.hand(197, 251, 126, { pose: 'grab', whose: 'szarlotka', angle: -49 }) +
      s.item('why', 378, 235, 91, -8 * s.wave)
  ),
  'możemy pogadać': story(
    'mint',
    (s) =>
      s.item('bus', 139, 183, 229) +
      s.portrait('panda', 'smile', 115, 162, 55) +
      s.pal('rabbit', 'puzzled', 362, 310, 166, { side: -1, pose: 'wave' }) +
      s.say('chat', 305, 88, 133, 326, 161) +
      s.line('M-3 263H231', 'navy', 7)
  ),
  'masz dziś czas': story(
    'sky',
    (s) =>
      s.pal('mouse', 'talk', 118, 311, 203, { pose: 'show' }) +
      s.say('clock', 197, 76, 151, 154, 150) +
      s.set('film', 354, 247, 165, { height: 0.38 }) +
      s.item('tickets', 341, 256 - 11 * s.hop, 161, -12)
  ),
  'wyskoczymy na kawę': story(
    'peach',
    (s) =>
      s.box(366, 112, 192, 159, 11, 'paper') +
      s.box(366, 112, 174, 144, 6, 'sky') +
      s.line('M284 172H451', 'navy', 6) +
      s.item('train', 367 + 13 * s.bob, 115, 126) +
      s.pal('cat', 'smile', 112, 272, 192, { pose: 'wave' }) +
      s.say('why', 211, 79, 131, 163, 138) +
      s.table(251) +
      s.item('coffee', 154, 249, 139, -2) +
      s.item('tea', 322, 241, 157, 3 * s.wave)
  ),
  'jak ci pasuje': story(
    'lilac',
    (s) =>
      s.pal('rabbit', 'puzzled', 239, 333, 184, { pose: 'shrug', look: s.wave }) +
      s.say('car', 112, 104, 144, 191, 209, { angle: -4 * s.wave }) +
      s.say('hourglass', 363, 102, 148, 291, 203, { angle: 8 * s.bob })
  ),
  'pasuje mi': story(
    'mint',
    (s) =>
      s.item('planner', 194, 169, 275, -7) +
      s.item('clock', 385, 89, 127, -6, { hour: 6 }) +
      s.item('pen', 310 - 28 * s.accent, 133 + 26 * s.accent, 176, 3 * s.ring) +
      s.hand(308, 168, 103, { whose: 'teodor', pose: 'grab', angle: -51 }) +
      s.item('yes', 235, 286, 87 * s.accent)
  ),
  'to jesteśmy umówieni': story(
    'sky',
    (s) =>
      s.pal('mouse', 'smile', 96 + 21 * s.accent, 317, 153, { pose: 'point' }) +
      s.pal('cat', 'wink', 384 - 21 * s.accent, 317, 167, { pose: 'point', side: -1 }) +
      s.item('film', 237, 99, 150, 4 * s.wave) +
      s.item('tick', 238, 227, 90 * s.accent)
  ),
  'gdzie jesteś': story(
    'peach',
    (s) =>
      s.raised(s.pill(235, 95, 440, 134, 12), 'teal', 8) +
      s.repeat(3, (i) =>
        s.item('clock', 104 + 134 * i, 91, 118, 0, {
          hour: 5 + i,
          tone: ['red', 'teal', 'plum'][i],
        })
      ) +
      s.pal('mouse', 'worry', 199, 332, 142, { pose: 'think', look: s.wave }) +
      s.item('phone', 267, 241, 85, 5 * s.ring, { mark: 'chat' }) +
      s.item('why', 334, 245, 92, 9 * s.bob)
  ),
  'już idę': story(
    'mint',
    (s) =>
      s.box(66, 280, 130, 142, 8, 'wood') +
      s.item('tap', 74, 148, 112) +
      s.box(72, 215, 132, 34, 11, 'steel') +
      s.pal('pup', 'glad', 125 + 105 * s.accent, 308, 194, {
        pose: 'run',
        jump: 13 * Math.abs(s.bob),
        lean: 11,
      }) +
      s.motion(194, 233, 54, { opacity: s.accent }) +
      s.box(408, 298, 131, 129, 12, 'wood') +
      s.item('soup', 402, 187, 131)
  ),
  'jestem w drodze': story(
    'sky',
    (s) =>
      s.path('M-16 210H490V360H-10Z', 'sky') +
      s.path('M0 216H480V319H412Q245 212 67 319H0Z', 'wood') +
      s.line('M0 206H480', 'cream', 17) +
      s.item('car', 134 + 122 * s.accent, 159, 153, -2 * s.ring) +
      s.item('truck', 398, 166, 107) +
      s.item('pin', 123 + 122 * s.accent, 72, 82)
  ),
  'będę za chwilę': story(
    'sky',
    (s) =>
      s.raised(s.pill(347, 153, 201, 245, 8), 'cream', 7) +
      s.box(347, 35, 221, 22, 10, 'navy') +
      s.box(347, 112, 136, 114, 6, 'sky') +
      s.box(345, 239, 64, 69, 6, 'teal') +
      s.pal('cat', 'smile', 341, 174, 114, { pose: 'wave', shadow: false }) +
      s.raised(s.pill(348, 182, 154, 32, 6), 'teal', 5) +
      s.repeat(6, (i) => s.box(288 + 24 * i, 157, 6, 36, 2, 'navy')) +
      s.line('M274 138H422', 'navy', 7) +
      s.pal('bear', 'smile', 77 + 76 * s.accent, 312, 149, { pose: 'run', jump: 11 * s.hop }) +
      s.item('clock', 103, 97, 125)
  ),
  'trochę się spóźnię': story(
    'dusk',
    (s) =>
      s.item('tram', 241 + 120 * s.accent, 203, 187) +
      s.motion(147 + 120 * s.accent, 173, 54) +
      s.pal('dog', 'worry', 106 + 35 * s.accent, 321, 149, {
        pose: 'run',
        lean: 7,
        jump: 10 * Math.abs(s.bob),
      }) +
      s.item('alarm', 154, 92, 139, 7)
  ),
  'zaraz oddzwonię': story(
    'mint',
    (s) =>
      s.pal('cat', 'oops', 116, 284, 199, { pose: 'show' }) +
      s.say('receiver', 230, 79, 157, 167, 151) +
      s.table(246) +
      s.item('card', 267, 251, 154, -9) +
      s.hand(307, 268, 106, { whose: 'teodor', angle: -59, pose: 'grab' }) +
      s.item('clock', 385, 109, 128, 0, { speed: 0.12 })
  ),
  'odezwij się': story(
    'sky',
    (s) =>
      s.item('train', 128, 163, 193) +
      s.line('M23 249H221', 'navy', 8) +
      s.item('phone', 335, 172, 251, 7, { mark: 'chat' }) +
      s.item('send', 241 + 40 * s.accent, 110 - 46 * s.hop, 84, 4 * s.wave) +
      s.motion(244, 103, 61)
  ),
  'jesteśmy w kontakcie': story(
    'peach',
    (s) =>
      s.pal('bear', 'smile', 113, 324, 165, { pose: 'wave' }) +
      s.pal('rabbit', 'glad', 378, 321, 181, { side: -1, pose: 'wave' }) +
      s.item('link', 248, 191, 111, 12 * s.wave) +
      s.item('envelope', 245 + 112 * s.wave, 90, 116, 7 * s.bob)
  ),
  'do usłyszenia': story(
    'lilac',
    (s) =>
      s.pal('fox', 'smile', 143, 320, 202, { pose: 'wave' }) +
      s.say('receiver', 321, 101, 178, 205, 172, { angle: 7 * s.bob }) +
      s.item('audio', 342, 240, 142)
  ),
  'dobra, lecę': story(
    'butter',
    (s) =>
      s.item('shop', 365, 184, 187) +
      s.pal('rabbit', 'wink', 105 + 74 * s.accent, 320, 175, {
        pose: 'run',
        lean: 11,
        jump: 15 * s.hop,
      }) +
      s.item('clock', 107, 85, 109, 0, { hour: 5, minute: 55 }) +
      s.motion(44 + 73 * s.accent, 241, 59) +
      s.puff(95, 308, 46, (s.t * 2) % 1)
  ),
};
