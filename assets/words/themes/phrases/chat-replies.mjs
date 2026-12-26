import { story } from './stage.mjs';

export const pictures = {
  'no raczej': story(
    'rose',
    (s) =>
      s.pal('bear', 'love', 143, 320, 197, { pose: 'point', head: 7 * s.bob }) +
      s.say('yes', 296, 83, 151, 195, 173) +
      s.set('cake', 344, 308, 194, { angle: 5 * s.wave }) +
      s.glint(390, 161)
  ),
  'no proszę': story(
    'sky',
    (s) =>
      s.item('boat', 316, 86, 142, 4 * s.wave) +
      s.path('M-3 116Q120 97 229 125T484 113V263H-3Z', 'teal') +
      s.pal('mouse', 'amazed', 116, 309, 172, { pose: 'wave', jump: 9 * s.hop }) +
      s.pal('cat', 'smile', 356, 312, 166, { side: -1, pose: 'wave' }) +
      s.item('surprise', 211, 132, 73 * s.accent, -8)
  ),
  'jak najbardziej': story(
    'mint',
    (s) =>
      s.hand(151 + 42 * s.accent, 240, 143, { pose: 'grab', angle: 53, whose: 'teodor' }) +
      s.item('card', 219 + 38 * s.accent, 184, 207, -12) +
      s.item('tick', 360, 106, 119 * s.accent) +
      s.glint(175, 144)
  ),
  'chyba żartujesz': story(
    'butter',
    (s) =>
      s.pal('dog', 'shock', 128, 299, 221, { pose: 'shy' }) +
      s.say('why', 205, 72, 138, 178, 132) +
      s.set('car', 352, 253, 184, { height: 0.39 }) +
      s.table(266) +
      s.item('ticket', 236, 284, 141, -9) +
      s.item('coins', 361, 262, 109, 3 * s.ring)
  ),
  'wielkie dzięki': story(
    'sky',
    (s) =>
      s.item('train', 370, 142, 134) +
      s.line('M273 207H465', 'navy', 6) +
      s.pal('fox', 'smile', 132, 211, 154, { pose: 'wave', shadow: false }) +
      s.set('car', 132, 313, 218, { height: 0.34 }) +
      s.pal('rabbit', 'delight', 316, 321, 135, { pose: 'wave', side: -1, jump: 12 * s.hop }) +
      s.say('heart', 252, 75, 126, 295, 187)
  ),
  'nie ma za co': story(
    'mint',
    (s) =>
      s.pal('cat', 'smile', 114, 315, 159, { pose: 'heart' }) +
      s.pal('panda', 'glad', 367, 315, 173, { pose: 'wave', side: -1 }) +
      s.at(
        233,
        242,
        s.path('M-57-11H54Q43 45-18 42Q-62 32-57-11Z', 'sky') +
          s.path('M-57-11Q-51-93 13-60L-13-11Z', 'teal') +
          s.line('M39 2L58-35H79', 'navy', 8) +
          s.both((i) => s.oval(34 * i, 47, 15, 15, 'navy')),
        { angle: 4 * s.wave }
      ) +
      s.item('heart', 195, 98, 72 + 8 * s.bob)
  ),
  'a jak myślisz': story(
    'mint',
    (s) =>
      s.item('mountains', 338, 129, 196) +
      s.item('car', 324, 243, 210) +
      s.at(
        326,
        175,
        s.both((i) => s.line(s.d`M-96 ${7 * i}H82l16-10`, 'wood', 7)),
        { angle: -7 }
      ) +
      s.pal('cat', 'wink', 109, 317, 187, { pose: 'shrug' }) +
      s.say('why', 144, 82, 141, 148, 164)
  ),
  'o kurczę': story(
    'peach',
    (s) =>
      s.item('door', 321, 181, 266) +
      s.item('key', 388, 227, 96, 44 * s.wave) +
      s.pal('mouse', 'shock', 106, 317, 173, { pose: 'shy' }) +
      s.item('chick', 110, 80 - 8 * s.hop, 106, 6 * s.wave)
  ),
  'nie bardzo': story(
    'sky',
    (s) =>
      s.item('tram', 334, 210, 226) +
      s.line('M199 291H468', 'navy', 6) +
      s.pal('bear', 'worry', 90 + 45 * s.accent, 313, 165, { pose: 'run', jump: 9 * s.hop }) +
      s.say('clock', 142, 82, 152, 188, 171) +
      s.item('phone', 219, 246, 90, 12, { mark: 'receiver' })
  ),
  'bez jaj': story(
    'night',
    (s) =>
      s.item('moon', 91, 80, 89) +
      s.pal('cat', 'grumpy', 142, 320, 191, { pose: 'chest', head: 6 * s.wave }) +
      s.item('alarm', 341, 181, 189, -7, { hour: 3, minute: 0 }) +
      s.say('no', 260, 71, 128, 163, 158)
  ),
  'co ty mówisz': story(
    'mint',
    (s) =>
      s.pal('bear', 'shock', 123, 314, 203, { pose: 'shy' }) +
      s.say('surprise', 156, 78, 132, 169, 177) +
      s.item('block', 347, 188, 225) +
      s.item('film', 334, 149, 139, -5 * s.bob)
  ),
  'może być': story(
    'mint',
    (s) =>
      s.item('door', 351, 167, 241) +
      s.pal('rabbit', 'smile', 116, 294, 194, { pose: 'shrug', head: 5 * s.bob }) +
      s.box(166, 261, 274, 27, 12, 'wood') +
      s.box(162, 306, 38, 77, 6, 'wood') +
      s.item('coffee', 237, 219, 91) +
      s.item('yes', 217, 83, 91 * s.accent)
  ),
  'ale jaja': story(
    'rose',
    (s) =>
      s.pal('panda', 'laugh', 116, 316, 181, { pose: 'hug', lean: 3 * s.bob }) +
      s.pal('bear', 'laugh', 361, 316, 187, { pose: 'hug', side: -1, phase: 0.16 }) +
      s.both((i) => s.item('book', 243 + i * 63, 274 - 6 * s.hop, 93, i * 9)) +
      s.item('gift', 244, 88, 114, -6 * s.wave)
  ),
  'nie ma opcji': story(
    'dusk',
    (s) =>
      s.pal('pig', 'grumpy', 145, 313, 198, { pose: 'chest' }) +
      s.say('no', 218, 76, 151, 165, 157) +
      s.item('phone', 344, 211, 149, 12, { mark: 'receiver', ring: true }) +
      s.item('alarm', 384, 97, 96, 0, { hour: 5 })
  ),
  'kto by pomyślał': story(
    'sky',
    (s) =>
      s.item('sun', 375, 70, 98) +
      s.item('beach', 220, 169, 231) +
      s.path('M0 284Q204 217 480 262V360H0Z', 'gold') +
      s.pal('mouse', 'amazed', 103, 324, 129, { pose: 'wave', lean: 3 * s.wave }) +
      s.pal('rabbit', 'smile', 366, 321, 161, { pose: 'wave', side: -1 }) +
      s.item('why', 96, 83, 92, -8 * s.wave)
  ),
  'no i co dalej': story(
    'butter',
    (s) =>
      s.door(340, 300, 247, {
        open: 0.18 + 0.77 * s.accent,
        inside: s.pal('mouse', 'smile', 0, -4, 129, { pose: 'wave', shadow: false }),
      }) +
      s.pal('cat', 'puzzled', 109, 315, 201, { pose: 'think', head: 7 * s.bob }) +
      s.say('why', 186, 79, 132, 151, 151)
  ),
  'nie do wiary': story(
    'butter',
    (s) =>
      s.pal('panda', 'shock', 145, 322, 198, { pose: 'shy', jump: 15 * s.hop }) +
      s.item('wallet', 322 - 58 * s.accent, 222, 141, -9 * s.wave) +
      s.hand(403 - 59 * s.accent, 243, 106, { whose: 'rudek', pose: 'grab', angle: -66 }) +
      s.item('surprise', 242, 86, 98 * s.accent, -7)
  ),
  'no dobra': story(
    'night',
    (s) =>
      s.pal('bear', s.accent > 0.42 ? 'smile' : 'unsure', 118, 312, 169, {
        pose: 'shrug',
        head: 7 * s.wave,
      }) +
      s.item('tv', 323, 218, 204) +
      s.item('moon', 109, 75, 95) +
      s.item('tick', 328, 77, 91 * s.accent)
  ),
  'też mi coś': story(
    'lilac',
    (s) =>
      s.pal('fox', 'proud', 133, 322, 186, { head: -8 * s.wave, pose: 'point' }) +
      s.item('pan', 340, 232, 184, -4 * s.bob) +
      s.item('pancake', 310, 164 - 75 * s.hop, 156, 180 * s.accent) +
      s.glint(278, 65),
    0.32
  ),
  'jeszcze jak': story(
    'night',
    (s) =>
      s.pal('dog', 'sad', 116, 310, 191, { pose: 'heart' }) +
      s.say('house', 225, 103, 166, 171, 166, { think: true }) +
      s.item('piano', 353, 232, 146, 3 * s.wave) +
      s.note(399, 114 + 9 * s.wave, 29, 'gold', true)
  ),
};
