import { story } from './stage.mjs';

export const pictures = {
  'wiesz co': story(
    'butter',
    (s) =>
      s.pal('cat', 'talk', 108, 296, 175, { pose: 'point' }) +
      s.pal('dog', 'wink', 358, 280, 161, { pose: 'think', side: -1 }) +
      s.say('pizza', 115, 72, 131, 151, 154) +
      s.say('dumpling', 346, 83, 151, 315, 159) +
      s.table(265) +
      s.item('phone', 228, 246, 118, 12, { mark: 'receiver' })
  ),
  'słuchaj, mam pytanie': story(
    'mint',
    (s) =>
      s.pal('mouse', 'talk', 117, 324, 188, { pose: 'wave', lean: 3 * s.wave }) +
      s.say('why', 220, 85, 157, 167, 174) +
      s.item('bike', 334, 225, 203) +
      s.item('lock', 355, 136, 82, 9 * s.bob)
  ),
  'o co chodzi': story(
    'lilac',
    (s) =>
      s.set('block', 319, 239, 178) +
      s.repeat(3, (i) =>
        s.pal(['cat', 'bear', 'panda'][i], 'shock', 220 + i * 89, 315, 107 + i * 4, {
          phase: i * 0.2,
        })
      ) +
      s.pal('rabbit', 'puzzled', 97, 316, 197, { pose: 'shrug', head: 6 * s.wave }) +
      s.say('why', 122, 81, 123, 136, 157)
  ),
  'w sensie': story(
    'sky',
    (s) =>
      s.pal('mouse', 'puzzled', 230, 314, 178, { pose: 'shrug', look: s.wave, head: 5 * s.bob }) +
      s.say(s.item('clock', 0, 0, 96, 0, { hour: 6, tone: 'orange' }), 112, 113, 159, 187, 172) +
      s.say(s.item('clock', 0, 0, 95, 0, { hour: 10, tone: 'blue' }), 364, 105, 154, 292, 183) +
      s.item('why', 242, 86, 84, 7 * s.wave)
  ),
  'co masz na myśli': story(
    'peach',
    (s) =>
      s.pal('panda', 'puzzled', 143, 317, 183, { pose: 'think', look: s.bob }) +
      s.say('paint', 297, 107, 191, 200, 163, { think: true, angle: 16 * s.wave }) +
      s.repeat(3, (i) => s.oval(266 + i * 66, 252, 31, 31, ['leaf', 'gold', 'plum'][i])) +
      s.item('why', 331, 251, 48)
  ),
  'chodzi o to, że': story(
    'rose',
    (s) =>
      s.pal('fox', 'serious', 116, 314, 207, { pose: 'chest' }) +
      s.say('why', 199, 77, 124, 159, 153) +
      s.pal('dog', 'oops', 360, 314, 177, { pose: 'shy', side: -1 }) +
      s.table(285) +
      s.item('coins', 247, 273, 104) +
      s.item('no', 243, 260, 83 * s.accent)
  ),
  'no tak': story(
    'mint',
    (s) =>
      s.pal('dog', 'amazed', 118, 313, 196, { pose: 'think', head: 7 * s.accent }) +
      s.say('bulb', 213, 83, 129, 161, 154, { think: true }) +
      s.item('shop', 355, 218, 191) +
      s.item('lock', 374, 258, 94, -6 * s.bob)
  ),
  'w sumie': story(
    'sky',
    (s) =>
      s.path('M-3 249Q247 151 483 231V360H-3Z', 'gold') +
      s.item('beach', 300, 143, 226) +
      s.item('sun', 101, 82, 117) +
      s.pal('panda', s.accent > 0.5 ? 'glad' : 'think', 149, 307, 157, {
        pose: 'think',
        head: 5 * s.wave,
      }) +
      s.item('case', 305, 260, 139, 3 * s.ring) +
      s.say('yes', 194, 106, 108, 177, 183)
  ),
  'swoją drogą': story(
    'peach',
    (s) =>
      s.item('planner', 365, 126, 171, -6) +
      s.pal('bear', 'puzzled', 107, 304, 189, { pose: 'wave' }) +
      s.say('why', 184, 71, 137, 156, 147) +
      s.table(266) +
      s.line('M284 309V226L251 202', 'navy', 10) +
      s.item('mic', 246, 190, 103, -69)
  ),
  'tak w ogóle': story(
    'mint',
    (s) =>
      s.door(114, 314, 229, { open: 0.91 * s.accent }) +
      s.pal('rabbit', 'smile', 291, 312, 202, { pose: 'wave' }) +
      s.say(s.portrait('rabbit', 'smile', 0, 12, 65), 361, 71, 143, 345, 154) +
      s.item('key', 208, 251, 92, 9 * s.wave)
  ),
  'wracając do tematu': story(
    'sky',
    (s) =>
      s.pal('dog', 'talk', 124, 312, 205, { pose: 'point' }) +
      s.item('calendar', 328, 177, 212, -7, { day: 4, tone: 'teal' }) +
      s.arrow(408, 251, 223, 246, {
        tone: 'coral',
        width: 10,
        grow: 0.43 + 0.57 * s.accent,
        bend: 64,
      })
  ),
  'daj mi dokończyć': story(
    'mint',
    (s) =>
      s.pal('bear', 'talk', 116, 320, 215, { pose: 'wave' }) +
      s.say('dots', 151, 80, 138, 169, 161) +
      s.pal('mouse', 'oops', 369, 320, 181, { pose: 'quiet', side: -1 }) +
      s.item('wait', 239, 220, 72, 3 * s.wave)
  ),
  'szczerze mówiąc': story(
    'lilac',
    (s) =>
      s.pal('pup', 'shy', 139, 316, 224, { pose: 'chest', head: -7 * s.wave }) +
      s.item('heart', 146, 257, 69 + 7 * s.bob) +
      s.say('cake', 324, 110, 208, 225, 170, { scale: 0.91 + 0.14 * s.accent }) +
      s.item('plate', 324, 278, 155)
  ),
  'jak by to powiedzieć': story(
    'mint',
    (s) =>
      s.pal('pig', 'unsure', 151, 317, 215, { pose: 'think', look: s.wave }) +
      s.say('dots', 277, 81, 163, 220, 157) +
      s.item('birthday', 347, 226, 164, 5 * s.ring)
  ),
  'coś w tym jest': story(
    'butter',
    (s) =>
      s.pal('pup', 'worry', 350 + 34 * s.accent, 313, 146, {
        pose: 'run',
        jump: 9 * Math.abs(s.bob),
      }) +
      s.motion(312, 241, 61) +
      s.at(
        119 + 36 * s.accent,
        248,
        s.oval(0, 0, 92, 49, 'navy') +
          s.oval(0, -11, 91, 46, 'steel') +
          s.oval(0, -15, 78, 37, 'paper') +
          s.oval(9, -20, 22, 10, 'teal')
      ) +
      s.say('bulb', 274, 93, 144, 332, 194, { think: true })
  ),
  'tak czy siak': story(
    'sky',
    (s) =>
      s.item('car', 95, 109, 132) +
      s.item('train', 102, 251, 121) +
      s.both((i) =>
        s.arrow(169, 184 + 68 * i, 275, 178 + 19 * i, {
          width: 11,
          grow: 0.41 + 0.59 * s.accent,
          bend: i * 22,
        })
      ) +
      s.item('sea', 366, 174, 167, 4 * s.wave)
  ),
  'i co z tego': story(
    'peach',
    (s) =>
      s.pal('cat', 'shrug', 98, 315, 166, { pose: 'shrug', head: 9 * s.bob }) +
      s.set('bike', 311, 310, 238, { height: 0.34 }) +
      s.say('yes', 261, 88, 157, 152, 162) +
      s.glint(390, 208)
  ),
  'jakby co': story(
    'night',
    (s) =>
      s.item('moon', 102, 79, 105) +
      s.item('house', 137, 208, 197) +
      s.item('phone', 346, 185, 208, -8, { mark: 'receiver', ring: true }) +
      s.hand(368, 252, 95, { pose: 'grab', angle: -32, whose: 'rudek' }) +
      s.item('key', 189, 239, 98, -13 * s.bob)
  ),
  'tak się składa, że': story(
    'rose',
    (s) =>
      s.pal('fox', 'wink', 123, 314, 189, { pose: 'point', lean: 4 * s.bob }) +
      s.pal('fox', 'glad', 356, 317, 181, { pose: 'show', side: -1, phase: 0.19 }) +
      s.item('coffee', 243, 253, 85, -3 * s.bob) +
      s.item('link', 232, 91, 113, -7 * s.wave)
  ),
  'wiesz, jak jest': story(
    'peach',
    (s) =>
      s.pal('bear', 'sigh', 182, 310, 244, { pose: 'hug', head: -4 * s.wave }) +
      s.pal('pup', 'glad', 257, 318, 124, { pose: 'cheer', jump: 31 * Math.abs(s.bob) }) +
      s.item('ball', 343 + 42 * s.wave, 273 - 70 * s.hop, 82) +
      s.item('clock', 351, 90, 135, 0, { speed: 2 })
  ),
};
