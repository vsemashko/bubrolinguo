import { story } from './stage.mjs';
import { avatar, messenger } from './messenger.mjs';

export const pictures = {
  siema: story(
    'sky',
    (s) =>
      s.item('sun', 372, 77, 111) +
      s.pal('cat', 'wink', 100, 313, 196, { pose: 'wave', jump: 13 * s.hop }) +
      s.pal('fox', 'smile', 338, 254, 183, { pose: 'wave', side: -1, phase: 0.23 }) +
      s.set('bike', 316, 311, 194, { height: 0.34, angle: 2 * s.wave })
  ),
  sorki: story(
    'rose',
    (s) =>
      s.pal('rabbit', 'shy', 122, 318, 202, { pose: 'heart', head: 8 * s.wave }) +
      s.say('heart', 186, 69, 126, 160, 169) +
      messenger(
        s,
        347,
        173,
        s.item('link', -8, -21, 94) +
          s.item('no', 36, -15, 63, 5 * s.ring) +
          s.item('chat', 16, 61, 99 * s.accent, 0, { mark: 'link', tone: 'sky' }),
        { who: 'fox', angle: 5 }
      )
  ),
  git: story(
    'mint',
    (s) =>
      s.shadow(206, 289, 163) +
      s.item('bike', 211, 178, 284, 3 * s.wave) +
      s.item('wrench', 130, 115, 128, 12 * s.ring) +
      s.item('tick', 360, 106, 120 * s.accent) +
      s.glint(318, 208)
  ),
  zajawka: story(
    'butter',
    (s) =>
      s.repeat(4, (i) =>
        s.set('plant', 74 + 107 * i, 297, 121 + 33 * (i % 2), { angle: 6 * s.wave })
      ) +
      s.pal('dog', 'love', 224, 318, 208, { pose: 'heart', head: -4 * s.wave }) +
      s.item('leaf', 161, 87 - 10 * s.hop, 71, 7 * s.bob) +
      s.item('leaf', 307, 94 + 5 * s.wave, 64, -11)
  ),
  przypał: story(
    'night',
    (s) =>
      s.item('moon', 82, 78, 94) +
      s.pal('mouse', 'oops', 172, 322, 181, { pose: 'shy', lean: 3 * s.ring }) +
      s.item('phone', 342, 166, 209, 8, { mark: 'chat' }) +
      s.oval(390, 91, 29, 29, 'paper') +
      s.oval(390, 91, 21 + 4 * s.bob, 21 + 4 * s.bob, 'leaf') +
      s.item('surprise', 211, 91, 87)
  ),
  'obczaj to': story(
    'lilac',
    (s) =>
      s.pal('mouse', 'amazed', 118, 313, 177, { pose: 'point', jump: 10 * s.hop }) +
      s.say('surprise', 143, 83, 128, 121, 161) +
      s.item('map', 327, 178, 252, -7) +
      s.item('brush', 370, 251, 128, -10 * s.bob) +
      s.glint(354, 71, 22)
  ),
  'idziemy na szamę': story(
    'peach',
    (s) =>
      s.pal('pup', 'smile', 119, 324, 177, { pose: 'run', lean: 8, jump: 11 * Math.abs(s.bob) }) +
      s.say('why', 184, 89, 145, 159, 185) +
      s.item('sandwich', 346, 222, 186, -6 * s.wave) +
      s.glint(353, 128)
  ),
  ziomek: story(
    'mint',
    (s) =>
      s.item('block', 231, 123, 164) +
      s.pal('bear', 'glad', 116, 309, 146, { pose: 'wave' }) +
      s.pal('panda', 'wink', 352, 314, 162, { side: -1, pose: 'wave' }) +
      s.at(
        238 + 61 * s.wave,
        269 - 69 * Math.abs(s.bob),
        s.oval(0, 0, 39, 39, 'orange') +
          s.line('M-37 0H37M0-38V38M-29-24Q-6 0-29 24M29-24Q6 0 29 24', 'navy', 3),
        { angle: 360 * s.t }
      )
  ),
  zmykać: story(
    'dusk',
    (s) =>
      s.item('tram', 331, 210, 215) +
      s.pal('fox', 'wink', 111 + 63 * s.accent, 313, 157, {
        pose: 'run',
        lean: 10,
        jump: 16 * s.hop,
      }) +
      s.item('moon', 111, 79, 98) +
      s.motion(37 + 71 * s.accent, 243, 57) +
      s.puff(91, 287, 39, (s.t * 2) % 1)
  ),
  sztos: story(
    'lilac',
    (s) =>
      s.confetti() +
      s.item('headphones', 240, 184, 273, -8 * s.bob, { wear: true }) +
      s.item('fire', 237, 225 - 20 * s.hop, 142, 5 * s.wave) +
      s.both((i) => s.item('note', 236 + i * 165, 131 + 13 * i * s.bob, 87, i * 8))
  ),
  hejka: story(
    'rose',
    (s) =>
      s.pal('rabbit', 'glad', 117, 318, 171, { pose: 'wave', jump: 15 * s.hop }) +
      s.say('heart', 154, 77, 145, 131, 166) +
      messenger(
        s,
        347,
        175,
        s.repeat(
          3,
          (i) =>
            avatar(
              s,
              ['pup', 'fox', 'panda'][i],
              i === 1 ? 'wink' : 'smile',
              -38,
              i * 55 - 35,
              52
            ) +
            s.item('chat', 22, i * 55 - 35, 63, 0, {
              tone: ['teal', 'blue', 'pink'][i],
              mark: i === 1 ? 'heart' : 'dots',
            })
        ),
        { who: 'bear', angle: 5 }
      )
  ),
  nara: story(
    'dusk',
    (s) =>
      s.item('moon', 82, 72, 93) +
      s.pal('mouse', 'wink', 150, 318, 189, { pose: 'wave', lean: 5 * s.bob }) +
      messenger(
        s,
        344,
        183,
        s.item('battery', -3, -22, 125, -6 * s.ring) +
          s.item('chat', 21, 60, 82, 2, { mark: 'moon', tone: 'plum' }),
        { angle: 8, who: 'pup', online: false }
      )
  ),
  luz: story(
    'mint',
    (s) =>
      s.pal('dog', 'relief', 133, 302, 181, { pose: 'shrug', head: 5 * s.wave }) +
      s.say('yes', 175, 81, 138, 169, 157) +
      s.table(266) +
      s.item('wallet', 293, 253, 147, 6) +
      s.item('cash', 360 - 58 * s.accent, 169 + 27 * s.accent, 149, -12 + 8 * s.wave)
  ),
  mega: story(
    'butter',
    (s) =>
      s.pal('cat', 'glad', 119, 302, 202, { pose: 'cheer', jump: 29 * s.hop }) +
      s.item('page', 342, 182, 237, 8) +
      s.item('star', 316, 238 - 17 * s.hop, 137 + 10 * s.bob, 7 * s.wave) +
      s.burst(326, 182, 79, s.span(s.t, 0.27, 0.7), { tone: 'coral' }) +
      s.glint(251, 91, 23) +
      s.glint(414, 251, 17)
  ),
  'ale lipa': story(
    'lilac',
    (s) =>
      s.pal('panda', 'sad', 133, 321, 183, { pose: 'lower', head: -7 * s.wave }) +
      s.item('ticket', 322, 212, 195, 9) +
      s.item('no', 323, 215, 151 * s.accent) +
      s.item('song', 289, 89 + 9 * s.wave, 115)
  ),
  'dla beki': story(
    'rose',
    (s) =>
      s.at(
        144,
        177,
        s.raised(s.pill(0, 0, 221, 236, 16), 'paper', 7) +
          s.box(0, -20, 193, 153, 13, 'sky') +
          s.portrait('pup', 'wink', 0, -15, 127) +
          s.item('hat', -18, -66, 104, -13 + 6 * s.wave) +
          s.both((i) =>
            s.at(0, 6, s.path('M-3 3Q13-13 25 0Q35 9 44-3C47 17 20 24 0 11Z', 'navy'), { sx: i })
          ) +
          s.item('heart', -71, 87, 41) +
          s.line('M-37 84H68', '#beb1b1', 10),
        { angle: -7 }
      ) +
      s.pal('fox', 'laugh', 363, 312, 175, { side: -1, pose: 'chest', head: 8 * s.bob }) +
      s.item('tears', 352, 78, 101, 8 * s.wave)
  ),
  spina: story(
    'peach',
    (s) =>
      s.pal('cat', 'mad', 115, 272, 192, { pose: 'point', head: 5 * s.ring }) +
      s.pal('pup', 'grumpy', 359, 275, 187, { pose: 'point', side: -1, head: -5 * s.ring }) +
      s.item('bolt', 238, 96, 116, 7 * s.wave) +
      s.table(235) +
      s.item('pizza', 178, 265, 151, 7) +
      s.item('page', 302, 247, 146, -11 * s.ring) +
      s.item('coin', 336, 294, 69)
  ),
  kminić: story(
    'sky',
    (s) =>
      s.pal('bear', 'puzzled', 116, 314, 196, { pose: 'think', head: 7 * s.bob }) +
      s.say('why', 157, 82, 137, 123, 159, { think: true }) +
      s.pal('cat', 'laugh', 356, 313, 182, { pose: 'chest', side: -1, lean: 6 * s.wave }) +
      s.say('tears', 325, 86, 145, 367, 151)
  ),
  'wracać na chatę': story(
    'dusk',
    (s) =>
      s.item('moon', 112, 74, 101) +
      s.item('house', 350, 166, 224) +
      s.path('M336 260H303L176 360H357Z', '#fbd597') +
      s.pal('cat', 'smile', 106 + 116 * s.accent, 311, 172, {
        pose: 'hug',
        carry: s.item('book', 0, -17, 49),
        lean: 4 * s.bob,
        jump: 11 * Math.abs(s.bob),
      }) +
      s.motion(48 + 110 * s.accent, 268, 37)
  ),
  'dać czadu': story(
    'night',
    (s) =>
      s.confetti() +
      s.air(240, 178, 179) +
      s.pal('fox', 'glad', 234, 323, 217, { pose: 'hug', lean: 6 * s.bob, jump: 26 * s.hop }) +
      s.item('guitar', 279, 258 - 26 * s.hop, 185, 24 + 7 * s.wave) +
      s.item('fire', 89, 108, 103, 7 * s.bob) +
      s.item('song', 380, 98, 88, -12)
  ),
};
