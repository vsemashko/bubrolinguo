import { story } from './stage.mjs';
import { messenger } from './messenger.mjs';

// The abbreviation never appears on the card. The answer has to come from the situation.
export const pictures = {
  nwm: story(
    'lilac',
    (s) =>
      s.pal('cat', 'unsure', 123, 320, 192, { pose: 'shrug', head: 6 * s.wave }) +
      s.say('why', 222, 76, 138, 169, 159) +
      s.item('film', 354, 207, 167) +
      s.item('clock', 333, 250, 101, 0, { hour: 8, speed: 1 })
  ),
  dzk: story(
    'rose',
    (s) =>
      messenger(
        s,
        129,
        174,
        s.box(-12, -10, 103, 91, 14, 'sky') +
          s.item('poll', -12, -10, 96) +
          s.item('chat', 22, 69 - 8 * s.hop, 80, -5, { tone: 'pink', mark: 'heart' }),
        { angle: -6, who: 'mouse' }
      ) +
      s.pal('pup', 'glad', 353, 318, 182, { pose: 'heart', head: 7 * s.wave, side: -1 }) +
      s.say('heart', 298, 81, 151, 332, 168, { scale: 1 + 0.15 * s.bob }) +
      s.glint(415, 115, 23)
  ),
  wgl: story(
    'peach',
    (s) =>
      s.pal('panda', 'worry', 346, 317, 173, { side: -1, pose: 'chest', head: 5 * s.bob }) +
      s.repeat(3, (i) =>
        s.item('chat', 98 + 41 * i, 87 + i * 76, 102 + 6 * s.bob, -5, {
          tone: ['teal', 'blue', 'navy'][i],
        })
      ) +
      s.item('why', 295, 88, 102, 7 * s.ring)
  ),
  spk: story(
    'mint',
    (s) =>
      s.pal('bear', 'proud', 131, 306, 191, { pose: 'point', head: 5 * s.wave }) +
      s.say('yes', 188, 83, 147, 167, 159) +
      s.table(266) +
      s.item('calendar', 362, 128, 165, 7, { day: 8 }) +
      s.item('book', 287 + 35 * s.accent, 252, 131, -9 * s.bob)
  ),
  zw: story(
    'sky',
    (s) =>
      s.item('door', 334, 165, 233) +
      s.item('box', 381, 271, 109, 8) +
      s.pal('rabbit', 'talk', 117 + 64 * s.accent, 321, 161, { pose: 'run', jump: 11 * s.hop }) +
      s.arrow(222, 94, 89, 102, { bend: -89, width: 11, grow: 0.3 + 0.7 * s.accent })
  ),
  jbc: story(
    'butter',
    (s) =>
      s.set('car', 148 + 19 * s.accent, 304, 237, { height: 0.33 }) +
      s.both((i) =>
        s.pal(i < 0 ? 'pup' : 'cat', 'smile', 366 + 49 * i, 315, 127, {
          side: -1,
          pose: 'wave',
          jump: 7 * (i < 0 ? s.early : s.late),
        })
      ) +
      s.say(
        s.both((i) =>
          s.at(
            34 * i,
            2,
            s.box(0, -32, 34, 23, 10, 'teal') +
              s.raised(s.pill(0, 0, 50, 45, 11), 'blue', 4) +
              s.line(s.d`M${18 * i}-17L${-16 * i} 15`, 'cream', 6) +
              s.raised(s.pill(0, 23, 56, 17, 7), 'teal', 5)
          )
        ),
        244,
        85,
        171,
        172,
        159
      ) +
      s.item('plus', 358, 92, 68 + 7 * s.wave)
  ),
  pw: story(
    'lilac',
    (s) =>
      s.item('envelope', 209, 181, 305, -6 * s.wave) +
      s.item('lock', 312, 224, 151, 7 * s.ring) +
      s.glint(324, 151)
  ),
  pzdr: story(
    'sky',
    (s) =>
      s.item('photo', 163, 171, 234, -12, { subject: 'house' }) +
      s.item('pin', 130, 88, 103, 7 * s.bob) +
      s.pal('rabbit', 'glad', 349, 317, 188, { side: -1, pose: 'wave', jump: 17 * s.hop })
  ),
  kc: story(
    'rose',
    (s) =>
      s.pal('panda', 'love', 117, 283, 185, { pose: 'heart', head: -7 * s.wave }) +
      s.pal('rabbit', 'glad', 359, 275, 177, { side: -1, pose: 'point' }) +
      s.table(257) +
      s.item('plate', 310 - 96 * s.accent, 278, 173) +
      s.item('dumpling', 310 - 96 * s.accent, 245, 143) +
      s.say('heart', 221, 80, 150, 152, 152, { scale: 1 + 0.15 * s.bob })
  ),
  xd: story(
    'night',
    (s) =>
      s.path('M121 146L390 18L437 264L118 231Z', '#fff2ab', 0.27) +
      s.pal('cat', 'laugh', 337, 301, 223, { pose: 'chest', head: 6 * s.bob, side: -1 }) +
      s.item('phone', 122, 176, 207, -13 + 3 * s.wave, { mark: 'bulb' }) +
      s.hand(123, 264, 119, { whose: 'karolina', angle: 36, pose: 'grab' }) +
      s.item('tears', 232, 75, 94, 12 * s.wave)
  ),
  cb: story(
    'mint',
    (s) =>
      s.item('door', 112, 168, 250) +
      s.pal('mouse', 'amazed', 350, 318, 178, { side: -1, pose: 'show', jump: 12 * s.hop }) +
      s.item('gift', 158 + 78 * s.accent, 246 - 35 * s.hop, 151, 6 * s.wave) +
      s.item('surprise', 337, 78, 89, 6 * s.ring) +
      s.glint(253, 146, 19)
  ),
  sb: story(
    'lilac',
    (s) =>
      s.actor('teodor', 'glad', s.t, { x: 168, y: 308, height: 233 }) +
      s.table(257) +
      s.item('tea', 354 - 98 * s.accent, 244 - 19 * s.hop, 125, 5 * s.wave) +
      s.arrow(371, 160, 262, 102, { bend: 85, width: 12, grow: 0.35 + 0.65 * s.accent })
  ),
  bd: story(
    'sky',
    (s) =>
      s.item('clock', 140, 166, 200, 0, { hour: 7, minute: 30, tone: 'teal' }) +
      s.item('pin', 379, 116, 117) +
      s.pal('fox', 'smile', 244 + 75 * s.accent, 321, 132, {
        pose: 'run',
        jump: 12 * Math.abs(s.bob),
      }) +
      s.item('yes', 273, 91, 82 * s.accent)
  ),
  ocb: story(
    'rose',
    (s) =>
      s.pal('pup', 'puzzled', 244, 325, 193, { pose: 'shrug', look: s.bob }) +
      s.repeat(5, (i) =>
        s.item(
          'chat',
          74 + i * 81,
          68 + 21 * Math.abs(i - 2) + 10 * s.swing(s.t, 2, i * 0.2),
          79,
          -12 + 6 * i,
          { tone: ['teal', 'blue', 'paper', 'plum', 'teal'][i], mark: i === 2 ? 'why' : 'dots' }
        )
      )
  ),
  nmzc: story(
    'mint',
    (s) =>
      s.pal('dog', 'glad', 106, 304, 162, { pose: 'wave', jump: 12 * s.hop }) +
      s.pal('bear', 'wink', 328, 227, 160, { side: -1, pose: 'wave', shadow: false }) +
      s.set('car', 319, 313, 232, { height: 0.35 }) +
      s.say('heart', 177, 83, 151, 136, 172, { scale: 1 + 0.13 * s.bob })
  ),
  imo: story(
    'sky',
    (s) =>
      s.pal('mouse', 'talk', 117, 324, 169, { pose: 'chest' }) +
      s.say('pin', 206, 83, 151, 150, 180, { angle: 7 * s.wave }) +
      s.item('tree', 345, 174, 151) +
      s.item('map', 318, 256, 137, -9)
  ),
  btw: story(
    'peach',
    (s) =>
      s.pal('fox', 'talk', 117, 309, 178, { pose: 'point' }) +
      s.say('book', 192, 82, 152, 159, 171, { angle: 7 * s.wave }) +
      s.item('film', 364, 198, 168, 7) +
      s.item('clock', 328, 273, 102, 0, { hour: 8 }) +
      s.item('why', 406, 79, 75, 7 * s.bob)
  ),
  pls: story(
    'lilac',
    (s) =>
      s.pal('rabbit', 'worry', 124, 317, 196, { pose: 'heart', head: 8 * s.wave }) +
      s.say('pin', 254, 95, 177, 168, 173) +
      s.item('phone', 358, 218, 162, -7, { mark: 'battery' })
  ),
  tbh: story(
    'rose',
    (s) =>
      s.pal('bear', 'relief', 135, 326, 214, { pose: 'heart', head: 4 * s.wave }) +
      s.item('heart', 135, 267, 59 + 5 * s.bob) +
      s.say('house', 318, 104, 181, 208, 177) +
      s.item('openBook', 331, 258, 171, -7)
  ),
  omg: story(
    'butter',
    (s) =>
      s.confetti() +
      s.pal('mouse', 'amazed', 137, 323, 193, { pose: 'shy', jump: 22 * s.hop }) +
      s.item('tickets', 330, 186, 191, -8 * s.wave) +
      s.item('surprise', 173, 77, 97 * s.accent) +
      s.item('song', 374, 85, 78, 11)
  ),
};
