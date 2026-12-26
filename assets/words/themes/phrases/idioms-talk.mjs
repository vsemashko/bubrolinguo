import { story } from './stage.mjs';

export const pictures = {
  'znaleźć wspólny język': story(
    'rose',
    (s) =>
      s.pal('bear', 'glad', 111, 317, 189, { pose: 'hug', lean: 3 * s.bob }) +
      s.pal('mouse', 'smile', 366, 318, 179, { pose: 'hug', side: -1, lean: -3 * s.bob }) +
      s.both((i) =>
        s.item('guitar', 240 + 76 * i, 252, 131, -i * (18 + 5 * s.bob), { flip: i === 1 })
      ) +
      s.say('song', 228, 78, 149, 167, 155, { scale: 0.92 + 0.12 * s.bob })
  ),
  'o wilku mowa': story(
    'peach',
    (s) =>
      s.item('door', 363, 167, 297) +
      s.pal('fox', 'talk', 113, 319, 169, { pose: 'point' }) +
      s.say(s.portrait('wolf', 'smile', 0, 3, 69), 140, 84, 157, 126, 180) +
      s.pal('wolf', 'wink', 386 - 63 * s.accent, 329, 184, {
        pose: 'wave',
        side: -1,
        jump: 11 * s.hop,
      }) +
      s.glint(394, 146)
  ),
  'tak między nami': story(
    'lilac',
    (s) =>
      s.pal('cat', 'talk', 164, 319, 202, { pose: 'quiet', lean: 6 * s.accent }) +
      s.pal('rabbit', 'puzzled', 325, 321, 197, { side: -1, lean: -4 * s.accent, phase: 0.16 }) +
      s.say('lock', 208, 72, 148, 207, 144, { angle: 7 * s.ring })
  ),
  'nie mam zielonego pojęcia': story(
    'butter',
    (s) =>
      s.pal('dog', 'puzzled', 124, 316, 193, { pose: 'shrug', head: 7 * s.wave }) +
      s.item('tv', 341, 123, 192) +
      s.item('why', 102, 79, 105, -9 * s.bob) +
      s.table(292) +
      s.item('remote', 263, 268, 114, -12, { tone: 'red' }) +
      s.item('remote', 362, 270, 119, 23)
  ),
  'trafić w sedno': story(
    'peach',
    (s) =>
      s.pal('mouse', 'amazed', 106, 317, 165, { pose: 'point' }) +
      s.say('target', 306, 134, 264, 172, 198, { scale: 1.24 }) +
      s.item('dart', 349 + 121 * (1 - s.accent), 94 - 127 * (1 - s.accent), 98, 3 * s.ring) +
      s.burst(305, 134, 41, s.span(s.t, 0.25, 0.58)) +
      s.item('yes', 315, 273, 104 * s.accent)
  ),
  'czytać między wierszami': story(
    'butter',
    (s) =>
      s.item('page', 207, 181, 345) +
      s.item('lens', 258 + 49 * s.wave, 195, 195, 2 * s.bob) +
      s.item('cake', 235 + 49 * s.wave, 178, 78, -4) +
      s.glint(201, 132)
  ),
  'brać na serio': story(
    'sky',
    (s) =>
      s.pal('panda', 'serious', 166, 316, 228, { pose: 'chest', head: 4 * s.wave }) +
      s.say('house', 348, 103, 158, 260, 169) +
      s.item('report', 336, 237, 134, -5 * s.bob)
  ),
  'robić sobie jaja': story(
    'butter',
    (s) =>
      s.pal('fox', 'wink', 118, 320, 202, { pose: 'show', lean: 6 * s.wave }) +
      s.item('eggs', 316, 213 - 55 * s.hop, 207, 9 * s.wave) +
      s.item('smile', 336, 230 - 54 * s.hop, 83, 19) +
      s.item('surprise', 385, 71, 86, 7 * s.bob)
  ),
  'słowo daję': story(
    'sky',
    (s) =>
      s.pal('bear', 'serious', 193, 323, 253, { pose: 'chest', head: 3 * s.wave }) +
      s.line('M220 261Q314 304 335 205', 'wood', 39) +
      s.item('palm', 342, 166, 118, 6 * s.wave, { tone: 'wood' }) +
      s.item('heart', 201, 256, 57 + 9 * s.bob) +
      s.glint(347, 73)
  ),
  'nie ma dwóch zdań': story(
    'rose',
    (s) =>
      s.pal('cat', 'glad', 127, 319, 204, { pose: 'hug', carry: s.item('ice', 4, -24, 49) }) +
      s.pal('rabbit', 'glad', 343, 319, 225, {
        pose: 'hug',
        carry: s.item('ice', 5, -24, 53, 0, { tone: 'cream' }),
      }) +
      s.say('heart', 229, 76, 142, 177, 142) +
      s.glint(314, 71, 16)
  ),
  'nadawać na tych samych falach': story(
    'lilac',
    (s) =>
      s.pal('mouse', 'laugh', 111, 321, 189, { pose: 'heart' }) +
      s.pal('panda', 'laugh', 371, 321, 174, { phase: 0.22, side: -1, pose: 'heart' }) +
      s.repeat(2, (i) =>
        s.at(
          105 + 13 * s.wave,
          72 + 34 * i,
          s.line('M0 0q25-42 50 0t50 0t50 0t50 0t50 0', i ? 'blue' : 'teal', 10)
        )
      ) +
      s.item('heart', 243, 200, 76 + 9 * s.bob)
  ),
  'kawa na ławę': story(
    'peach',
    (s) =>
      s.pal('dog', 'serious', 113, 275, 218, { pose: 'point' }) +
      s.pal('bear', 'shock', 358, 270, 190, { pose: 'show', side: -1 }) +
      s.table(247) +
      s.item('coffee', 117, 258, 123) +
      s.item('page', 271, 237, 157, 12) +
      s.item('coins', 321 + 21 * s.accent, 264, 111) +
      s.say('why', 237, 76, 123, 168, 161)
  ),
  'puścić farbę': story(
    'mint',
    (s) =>
      s.pal('fox', 'oops', 119, 311, 203, { pose: 'quiet', head: 5 * s.ring }) +
      s.pal('dog', 'shock', 364, 311, 177, { pose: 'shy', side: -1 }) +
      s.say('bike', 242, 93, 164, 170, 182) +
      s.item('lock', 242, 241, 94, 12 * s.wave)
  ),
  'puścić mimo uszu': story(
    'butter',
    (s) =>
      s.pal('bear', 'wink', 154, 285, 237, { pose: 'point' }) +
      s.say('no', 321, 77, 145, 228, 129) +
      s.table(270) +
      s.pal('dog', 'love', 374, 332, 154, { pose: 'cheer', jump: 12 * s.hop }) +
      s.item('meat', 217 + 70 * s.accent, 245 - 39 * s.hop, 106, -19 + 9 * s.wave)
  ),
  'ni z gruszki, ni z pietruszki': story(
    'sky',
    (s) =>
      s.pal('rabbit', 'shock', 110, 317, 191, { pose: 'show' }) +
      s.pal('pup', 'talk', 368, 316, 181, { pose: 'point', side: -1 }) +
      s.say('sun', 101, 78, 115, 91, 148) +
      s.say('cash', 334, 84, 143, 337, 173) +
      s.item('surprise', 219, 135, 89, 12 * s.ring)
  ),
  'iść w zaparte': story(
    'rose',
    (s) =>
      s.item('photo', 128, 185, 196, -8, { subject: 'car' }) +
      s.pal('pup', 'grumpy', 347, 320, 209, { pose: 'chest', look: 1, head: 8 * s.bob }) +
      s.say('no', 296, 75, 136, 317, 158, { scale: 0.8 + 0.24 * s.bob })
  ),
  'mieć ostatnie słowo': story(
    'lilac',
    (s) =>
      s.item('tv', 136, 152, 210, 0, { mark: 'film' }) +
      s.pal('bear', 'proud', 343, 314, 223, { pose: 'point', side: -1 }) +
      s.item('remote', 233, 237, 136, -41, { tone: 'red' }) +
      s.say('yes', 315, 64, 126, 356, 135)
  ),
  'ani mi się śni': story(
    'night',
    (s) =>
      s.item('moon', 91, 79, 95) +
      s.pal('cat', 'grumpy', 141, 326, 184, { pose: 'chest', head: 7 * s.wave }) +
      s.say('car', 322, 127, 204, 217, 202, { think: true }) +
      s.item('forbid', 322, 126, 147 * s.accent)
  ),
  'trzymać się na uboczu': story(
    'dusk',
    (s) =>
      s.pal('mouse', 'laugh', 69, 300, 125, { pose: 'cheer', lean: 6 * s.wave }) +
      s.pal('dog', 'glad', 185, 310, 139, { pose: 'show', jump: 21 * s.hop }) +
      s.item('song', 103, 116 + 13 * s.bob, 117, -9) +
      s.item('balloon', 200, 98, 93, 13 * s.wave) +
      s.pal('cat', 'shy', 397, 312, 157, { side: -1, pose: 'chest', head: -4 })
  ),
  'łapać za słówka': story(
    'mint',
    (s) =>
      s.pal('panda', 'skeptic', 117, 309, 207, { pose: 'point' }) +
      s.say('clock', 327, 108, 205, 182, 156) +
      s.at(
        267 + 59 * s.accent,
        124,
        s.oval(0, 0, 66, 66, 'sky', 0.12) +
          s.line('M47 48L103 107', 'wood', 19) +
          s.line(s.disc(0, 0, 66), 'navy', 10) +
          s.line('M-42-10Q-35-31-13-41', '#fff', 7),
        { angle: 6 * s.wave }
      ) +
      s.item('hourglass', 291, 266, 107, -8 * s.wave)
  ),
};
