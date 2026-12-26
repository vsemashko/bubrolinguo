import { story } from './stage.mjs';

export const pictures = {
  'nic się nie stało': story(
    'sky',
    (s) =>
      s.item('chair', 141, 243, 177) +
      s.pal('pup', 'smile', 139, 269, 138, { pose: 'wave' }) +
      s.item('chair', 311, 244, 179) +
      s.pal('rabbit', 'shy', 340 - 22 * s.accent, 276, 150, { pose: 'heart', side: -1 }) +
      s.say('heart', 225, 78, 149, 156, 150)
  ),
  'nie przejmuj się': story(
    'peach',
    (s) =>
      s.pal('mouse', s.accent > 0.4 ? 'smile' : 'sad', 108, 317, 135, { pose: 'chest' }) +
      s.pal('bear', 'smile', 261, 314, 182, { side: -1, pose: 'point', lean: -8 * s.accent }) +
      s.item('page', 383, 211, 113, 9) +
      s.item('no', 389, 222, 59) +
      s.item('heart', 157, 96 - 12 * s.hop, 99)
  ),
  'mów śmiało': story(
    'sky',
    (s) =>
      s.pal('rabbit', 'shy', 106, 317, 159, { pose: 'chest' }) +
      s.pal('dog', 'smile', 371, 313, 173, { side: -1, pose: 'show' }) +
      s.item('mic', 280 - 91 * s.accent, 242, 104, -55 * s.accent) +
      s.say('chat', 227, 97, 163, 159, 192, { scale: 0.58 + 0.52 * s.accent })
  ),
  'nie rób sobie kłopotu': story(
    'butter',
    (s) =>
      s.item('house', 370, 167, 159) +
      s.item('car', 113, 234, 167) +
      s.pal('fox', 'smile', 225 + 45 * s.accent, 306, 159, {
        pose: 'wave',
        side: -1,
        jump: 10 * s.hop,
      }) +
      s.say('no', 143, 83, 140, 196, 171)
  ),
  'możesz na mnie liczyć': story(
    'mint',
    (s) =>
      s.pal('fox', 'smile', 113, 326, 192, { pose: 'point', lean: 7 * s.accent }) +
      s.pal('panda', 'wink', 373, 325, 186, { side: -1, pose: 'point', lean: -6 * s.accent }) +
      s.item('box', 239, 276 - 24 * s.accent, 114, 4 * s.ring) +
      s.item('shield', 239, 90, 116, 7 * s.wave)
  ),
  'nie ma pośpiechu': story(
    'mint',
    (s) =>
      s.item('train', 362, 112, 123) +
      s.line('M283 173H459', 'navy', 7) +
      s.bench(197, 319, 299) +
      s.pal('cat', 'relief', 180, 239, 145, { pose: 'hug', carry: s.item('tea', 0, -23, 54) }) +
      s.item('clock', 82, 56, 94, 0, { speed: 0.2 })
  ),
  'nic na siłę': story(
    'dusk',
    (s) =>
      s.bench(242, 312, 372, { tone: 'wood' }) +
      s.note(327, 55 + 8 * s.bob, 37, 'plum', true) +
      s.pal('bear', 'relief', 158, 247, 153, { pose: 'heart', shadow: false }) +
      s.pal('mouse', 'smile', 315, 249, 148, { pose: 'point', side: -1, shadow: false }) +
      s.item('heart', 128, 63, 72, 7 * s.wave)
  ),
  'przykro mi': story(
    'rose',
    (s) =>
      s.pal('pup', 'cry', 167, 319, 175, { pose: 'shy', head: 6 * s.wave }) +
      s.pal('cat', 'sad', 353 - 46 * s.accent, 317, 181, {
        side: -1,
        pose: 'point',
        lean: -9 * s.accent,
      }) +
      s.item('broken', 238, 89, 101, 4 * s.ring)
  ),
  'co za pech': story(
    'dusk',
    (s) =>
      s.item('train', 285 + 100 * s.accent, 195, 151) +
      s.motion(189 + 110 * s.accent, 164, 54) +
      s.pal('rabbit', 'sad', 111, 321, 183, { pose: 'lower', head: -6 * s.accent }) +
      s.item('clock', 206, 90, 127, 0, { hour: 4, minute: 1 }) +
      s.item('ticket', 241, 277, 112, 22 * s.wave)
  ),
  'wracaj do zdrowia': story(
    'mint',
    (s) =>
      s.item('bed', 177, 219, 264) +
      s.portrait('pup', 'sad', 105, 173, 104) +
      s.pal('rabbit', 'smile', 369, 309, 167, { pose: 'hug', carry: s.item('tea', 0, -25, 59) }) +
      s.say('heart', 308, 84, 141, 335, 168)
  ),
  'od czego są przyjaciele': story(
    'night',
    (s) =>
      s.item('moon', 93, 67, 86) +
      s.item('car', 137, 224, 219) +
      s.pal('panda', 'glad', 345, 318, 174, { pose: 'wave', side: -1, jump: 11 * s.hop }) +
      s.say('heart', 288, 85, 143, 313, 167) +
      s.item('case', 247, 269, 108, -6 * s.wave)
  ),
  'dobrze, że jesteś': story(
    'rose',
    (s) =>
      s.pal('dog', 'relief', 103 + 60 * s.accent, 316, 180, { pose: 'show', lean: 6 * s.accent }) +
      s.pal('rabbit', 'smile', 372 - 47 * s.accent, 320, 195, {
        pose: 'show',
        side: -1,
        lean: -6 * s.accent,
      }) +
      s.say('heart', 227, 78, 141, 157, 165, { scale: 0.94 + 0.11 * s.bob })
  ),
  'wierzę w ciebie': story(
    'butter',
    (s) =>
      s.pal('fox', 'glad', 127, 309, 146, { pose: 'cheer', jump: 18 * s.hop }) +
      s.pal('mouse', 'smile', 332, 327, 197, { side: -1, pose: 'chest' }) +
      s.item('case', 386, 294, 96) +
      s.item('star', 309, 84 - 9 * s.hop, 106) +
      s.arrow(147, 131, 244, 97, { bend: 32, width: 9, grow: s.accent })
  ),
  'dobra robota': story(
    'sky',
    (s) =>
      s.item('window', 324, 149, 208) +
      s.pal('bear', 'proud', 140, 322, 198, { pose: 'show' }) +
      s.item('hammer', 247, 226, 124, -11 * s.bob) +
      s.item('medalStar', 154, 274, 79) +
      s.glint(381, 81)
  ),
  'tak trzymaj': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'smile', 126, 299, 201, {
        pose: 'hug',
        carry: s.item('openBook', 0, -20, 58),
      }) +
      s.item('planner', 347, 169, 197, 7, { busy: true }) +
      s.item('star', 354, 225, 129, 9 * s.wave) +
      s.glint(394, 88, 21)
  ),
  'jeszcze nic straconego': story(
    'peach',
    (s) =>
      s.pal('bear', 'glad', 121, 302, 206, { pose: 'point' }) +
      s.say('yes', 169, 85, 140, 143, 147) +
      s.both((i) => s.item('chair', 337 + 56 * i, 241, 129)) +
      s.item('book', 372, 192 - 35 * s.hop, 114, 9 * s.bob)
  ),
  'coś wymyślimy': story(
    'sky',
    (s) =>
      s.pal('cat', 'puzzled', 109, 317, 156, { pose: 'think', head: 4 * s.wave }) +
      s.pal('dog', 'wink', 369, 323, 179, { side: -1, pose: 'point', head: 5 * s.bob }) +
      s.say('bulb', 242, 102, 181, 173, 168, { think: true, scale: 0.6 + 0.58 * s.accent }) +
      s.glint(291, 69)
  ),
  'jakoś to będzie': story(
    'butter',
    (s) =>
      s.repeat(5, (i) =>
        s.pal(
          ['panda', 'cat', 'mouse', 'dog', 'bear'][i],
          i === 2 ? 'oops' : 'smile',
          56 + 92 * i,
          221,
          125 + (i % 2) * 18,
          { phase: i * 0.13, pose: i === 2 ? 'shrug' : 'rest', shadow: false }
        )
      ) +
      s.oval(239, 271, 224, 69, 'wood') +
      s.oval(239, 258, 224, 69, 'cream') +
      s.repeat(5, (i) => s.item('plate', 89 + 75 * i, 252 - 19 * Math.cos(i), 73)) +
      s.item('why', 236, 51, 64, 4 * s.ring)
  ),
  'trudno się mówi': story(
    'lilac',
    (s) =>
      s.pal('panda', 'sigh', 241, 325, 163, { pose: 'shrug', head: -5 * s.wave }) +
      s.item('ticket', 116, 123, 147, -9) +
      s.item('no', 111, 124, 109) +
      s.item('film', 357, 126, 147, 8 * s.wave) +
      s.arrow(179, 89, 278, 100, { width: 9, bend: 37, grow: s.accent })
  ),
  'masz to jak w banku': story(
    'sky',
    (s) =>
      s.box(333, 151, 206, 214, 11, '#8bd2c9') +
      s.item('paint', 326, 130 + 67 * s.accent, 154, -9) +
      s.hand(344, 170 + 67 * s.accent, 112, { whose: 'teodor', angle: -51, pose: 'grab' }) +
      s.pal('pup', 'proud', 117, 318, 181, { pose: 'chest' }) +
      s.say('yes', 161, 85, 137, 162, 165)
  ),
};
