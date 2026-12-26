import { story } from './stage.mjs';
import { messenger } from './messenger.mjs';

export const pictures = {
  'kto wpada': story(
    'mint',
    (s) =>
      s.item('tree', 380, 119, 164) +
      s.pal('bear', 'talk', 133, 321, 183, { pose: 'wave' }) +
      s.say('why', 232, 82, 143, 191, 169) +
      s.line('M270 304L352 190M345 302L266 191', 'navy', 10) +
      s.path('M236 189H381Q349 279 274 240Z', 'coral') +
      s.item('fire', 302, 176, 77 + 8 * s.bob) +
      s.item('meat', 352, 177, 89, -8 * s.wave)
  ),
  'wchodzisz w to': story(
    'rose',
    (s) =>
      s.both((i) =>
        s.pal(i < 0 ? 'pup' : 'cat', i < 0 ? 'smile' : 'unsure', 237 + i * 132, 315, 146, {
          pose: i < 0 ? 'point' : 'shrug',
          side: -i,
          phase: 0.21 * i,
        })
      ) +
      s.item('gift', 239, 241 - 19 * s.hop, 156, 6 * s.wave) +
      s.item('why', 240, 91, 97, 5 * s.ring)
  ),
  'piszę się na to': story(
    'sky',
    (s) =>
      s.path('M0 237Q118 193 244 236T480 246V360H0Z', 'blue') +
      s.pal('mouse', 'delight', 245, 256, 172, { pose: 'wave', shadow: false }) +
      s.at(
        224,
        251,
        s.raised('M-179-35Q0 11 179-35Q168 48 0 46Q-161 51-179-35Z', 'gold', 8) +
          s.line('M-76-88L96 59', 'wood', 12) +
          s.line('M66 33L111 72', 'orange', 26),
        { angle: 3 * s.wave }
      ) +
      s.item('yes', 361, 95, 101 * s.accent)
  ),
  'pasuje ci jutro': story(
    'lilac',
    (s) =>
      s.pal('panda', 'puzzled', 112, 312, 181, { pose: 'wave', head: 6 * s.wave }) +
      s.say('why', 157, 82, 141, 139, 159) +
      s.item('calendar', 345, 142, 201, 7, { day: 8, tone: 'teal' }) +
      s.item('case', 286, 255 - 14 * s.hop, 137, -5 * s.bob)
  ),
  'o której się widzimy': story(
    'peach',
    (s) =>
      s.item('film', 103, 97, 128, -6) +
      s.pal('bear', 'puzzled', 141, 317, 169, {
        pose: 'hug',
        carry: s.item('ice', 0, -24, 52, 9, { tone: 'pink' }),
      }) +
      s.item('clock', 343, 168, 215, 0, { hour: 7, tone: 'plum' }) +
      s.item('why', 215, 77, 83, 7 * s.bob)
  ),
  'gdzie dokładnie': story(
    'mint',
    (s) =>
      s.item('map', 224, 177, 303, -4) +
      s.item('lens', 290 + 7 * s.wave, 157, 200) +
      s.item('pin', 270 + 7 * s.wave, 137, 73, -4) +
      s.item('train', 115, 244, 146)
  ),
  'wyślij pinezkę': story(
    'sky',
    (s) =>
      messenger(
        s,
        124,
        170,
        s.box(0, 11, 127, 128, 14, '#bcdfac') +
          s.line('M-54-20L49 16L5 65M-24 64L15-1L22-39', 'paper', 11) +
          s.item('pin', 0, -12 - 9 * s.hop, 98),
        { angle: -6, who: 'mouse' }
      ) +
      s.oval(337, 181, 110, 21, 'leaf', 0.41) +
      s.repeat(3, (i) =>
        s.item('tree', 268 + 69 * i, 142 - 13 * (i % 2), 90 + 38 * (i % 2), 5 * s.wave)
      ) +
      s.item('send', 283 + 96 * s.accent, 242 - 44 * s.hop, 124, 7 * s.wave) +
      s.motion(222 + 86 * s.accent, 247, 62)
  ),
  'za ile będziesz': story(
    'butter',
    (s) =>
      s.pal('dog', 'puzzled', 128, 283, 182, { pose: 'point', head: 6 * s.bob }) +
      s.say('clock', 149, 75, 136, 149, 154) +
      s.table(256) +
      s.item('pot', 326, 223, 198, 0, { open: true }) +
      s.at(
        332,
        190,
        s.repeat(8, (i) => s.line(s.d`M${-19 + 6 * i} 1l${3 * i - 8} -91`, 'gold', 5)),
        { angle: 17 + 4 * s.bob }
      ) +
      s.item('why', 415, 86, 66, 8 * s.ring)
  ),
  'jestem na miejscu': story(
    'mint',
    (s) =>
      s.item('map', 342, 192, 185, -7) +
      s.pal('panda', 'smile', 131, 324, 176, { pose: 'wave', head: 4 * s.wave }) +
      s.item('pack', 214, 257, 131, 9) +
      s.item('pin', 145, 90 - 17 * s.hop, 103) +
      s.item('tick', 383, 100, 98 * s.accent)
  ),
  'daj znać, jak dojedziesz': story(
    'night',
    (s) =>
      s.item('moon', 89, 79, 98) +
      s.item('house', 367, 178, 177) +
      s.item('car', 109 + 126 * s.accent, 263, 128) +
      s.item('chat', 234, 113, 133, 4 * s.wave, { tone: 'paper', mark: 'yes' })
  ),
  'wbijaj do nas': story(
    'sky',
    (s) =>
      s.item('tv', 338, 100, 150, 0, { mark: 'ball' }) +
      s.line('M251 171H440', 'wood', 12) +
      s.set('chair', 351, 315, 156, { height: 0.4 }) +
      s.pal('fox', 'smile', 131, 302, 193, { pose: 'wave', head: 4 * s.bob }) +
      s.line('M164 289V331M264 289V331', 'wood', 12) +
      s.raised(s.pill(214, 282, 181, 23, 11), 'wood', 6) +
      s.at(214, 262, s.item('pizza', 0, 0, 142, 7 * s.wave), { sy: 0.57 })
  ),
  'plan aktualny': story(
    'peach',
    (s) =>
      s.item('planner', 142, 144, 211, -7) +
      s.item('tickets', 175, 247 - 16 * s.hop, 171, 8 * s.bob) +
      s.pal('cat', 'unsure', 366, 310, 168, { side: -1, pose: 'think', head: 5 * s.wave }) +
      s.say('why', 334, 79, 141, 362, 157)
  ),
  'może być o szóstej': story(
    'butter',
    (s) =>
      s.item('clock', 218, 175, 264, 0, { hour: 6, tone: 'teal' }) +
      s.item('chat', 364, 122 - 13 * s.hop, 141, 8, { tone: 'sky', mark: 'why' }) +
      s.glint(118, 105)
  ),
  'zgarnąć cię po drodze': story(
    'mint',
    (s) =>
      s.pal('pup', 'smile', 107 + 65 * s.accent, 234, 157, { pose: 'wave', shadow: false }) +
      s.set('car', 112 + 65 * s.accent, 307, 211, { height: 0.36 }) +
      s.pal('rabbit', 'puzzled', 371, 315, 177, { side: -1, pose: 'wave', phase: 0.24 }) +
      s.say('why', 275, 72, 131, 213, 133, { angle: 8 * s.wave })
  ),
  'będę za pięć minut': story(
    'rose',
    (s) =>
      s.pal('mouse', 'smile', 88 + 54 * s.accent, 315, 173, {
        pose: 'run',
        lean: 9,
        jump: 11 * Math.abs(s.bob),
      }) +
      s.motion(44 + 52 * s.accent, 268, 47) +
      s.say('tea', 152, 78, 144, 142, 164) +
      s.item('clock', 343, 182, 215, 0, { hour: 3, minute: 5 * s.accent, tone: 'plum' }) +
      s.path('M343 182V117A65 65 0 0 1 375.5 126Z', 'gold', 0.52) +
      s.oval(411, 87, 42, 42, 'leaf') +
      s.write('+5', 411, 87, 35, 'paper')
  ),
  'mam obsuwę': story(
    'peach',
    (s) =>
      s.item('planner', 344, 135, 202, 7, { busy: true }) +
      s.pal('pup', 'worry', 101, 275, 177, { pose: 'shy', lean: 4 * s.ring }) +
      s.table(253) +
      s.item('laptop', 232, 255, 170, 0, { mark: 'chat' }) +
      s.item('alarm', 392, 241, 126, 9) +
      s.item('surprise', 161, 66, 76, 9 * s.wave)
  ),
  'nie czekaj na mnie': story(
    'lilac',
    (s) =>
      s.pal('cat', 'smile', 128, 312, 174, { pose: 'hug', carry: s.item('openBook', 0, -21, 58) }) +
      s.say('no', 171, 81, 135, 137, 156) +
      s.item('hourglass', 335, 103, 129, 6 * s.wave) +
      s.pal('rabbit', 'glad', 330 + 53 * s.accent, 314, 146, {
        pose: 'run',
        jump: 12 * Math.abs(s.bob),
      }) +
      s.motion(274 + 52 * s.accent, 261, 40)
  ),
  'jestem pod blokiem': story(
    'dusk',
    (s) =>
      s.item('block', 319, 160, 262) +
      s.item('car', 121 + 36 * s.accent, 260, 184) +
      s.item('pin', 146, 132 - 19 * s.hop, 135) +
      s.shadow(137, 320, 102)
  ),
  'czekam na ciebie': story(
    'mint',
    (s) =>
      s.pal('dog', 'smile', 111, 273, 182, { pose: 'chest', head: 5 * s.wave }) +
      s.item('chair', 365, 207, 161) +
      s.table(257) +
      s.item('tea', 175, 251, 105) +
      s.item('coffee', 307, 237, 114) +
      s.item('clock', 257, 87, 117, 0, { speed: 0.21 })
  ),
  'widzimy się jutro': story(
    'sky',
    (s) =>
      s.item('calendar', 232, 105, 159, -4, { day: 8 }) +
      s.pal('cat', 'wink', 95, 304, 150, { pose: 'wave', jump: 8 * s.hop }) +
      s.pal('dog', 'glad', 381, 304, 149, { side: -1, pose: 'wave', phase: 0.32 }) +
      s.item('tickets', 236, 260 - 11 * s.hop, 144, 8 * s.wave) +
      s.item('sun', 369, 78, 105)
  ),
};
