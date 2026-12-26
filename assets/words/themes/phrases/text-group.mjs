import { story } from './stage.mjs';
import { avatar, messenger } from './messenger.mjs';

// A post holds a picture, an avatar and space for replies. The shared content
// is always drawn inside the paper and the action sits outside it.
function post(s, x, y, subject, angle = 0) {
  return s.at(
    x,
    y,
    s.raised(s.pill(0, 0, 211, 239, 21), 'paper', 8, '#c1a492') +
      s.oval(-65, -82, 20, 20, 'sky') +
      s.portrait('cat', 'smile', -65, -80, 30) +
      s.line('M-28-86H74M-28-70H29', '#8097b7', 7) +
      s.box(0, 13, 175, 126, 11, 'sky') +
      s.item(subject, 0, 15, 125) +
      s.line('M-79 96H-23M-4 96H72', '#c8ae9a', 8),
    { angle }
  );
}
function group(s, x, y, size) {
  return s.at(
    x,
    y,
    s.raised(
      'M-80-32Q-80-62-49-62H49Q80-62 80-32V29Q80 52 54 52H-20L-53 77L-49 52Q-80 52-80 22Z',
      'teal',
      5
    ) +
      avatar(s, 'cat', 'smile', -38, -21, 60, 'sky') +
      avatar(s, 'panda', 'wink', 35, -22, 60, 'pink') +
      avatar(s, 'dog', 'glad', 0, 13, 67, 'gold'),
    { scale: size / 160 }
  );
}

export const pictures = {
  'dodaj mnie do grupy': story(
    'mint',
    (s) =>
      s.pal('mouse', 'smile', 110 + 15 * s.accent, 313, 173, { pose: 'wave', jump: 15 * s.hop }) +
      group(s, 339, 180, 211) +
      s.item('plus', 151 + 59 * s.accent, 81, 92, 7 * s.bob)
  ),
  'ktoś wie, czy': story(
    'sky',
    (s) =>
      s.item('lift', 348, 183, 221) +
      s.pal('cat', 'puzzled', 109, 311, 177, { pose: 'shrug', head: 7 * s.bob }) +
      s.say('why', 161, 85, 146, 153, 161) +
      s.item('tick', 360, 254, 90 * s.late)
  ),
  'możecie kogoś polecić': story(
    'lilac',
    (s) =>
      s.set('bike', 133, 302, 218, { height: 0.35 }) +
      s.item('wrench', 141, 119, 124, -14 * s.bob) +
      s.pal('bear', 'wink', 346, 317, 178, {
        side: -1,
        pose: 'hug',
        carry: s.item('star', 0, -19, 44),
      }) +
      s.say('why', 321, 82, 145, 343, 152)
  ),
  'wrzuć na grupę': story(
    'sky',
    (s) =>
      s.item('planner', 127, 183, 183, -8, { busy: true }) +
      group(s, 351, 231, 172) +
      s.item('send', 201 + 119 * s.accent, 93 - 29 * s.hop, 107, -5 * s.wave) +
      s.motion(136 + 119 * s.accent, 95, 58)
  ),
  'kto jest za': story(
    'butter',
    (s) =>
      s.item('pizza', 236, 178, 220, 10 * s.wave) +
      s.both((i) =>
        s.at(
          238 + i * 151,
          242 - 52 * s.accent,
          s.box(0, 126, 59, 142, 13, 'navy') +
            s.item('palm', 0, 0, 136, 0, { flip: i === 1, tone: i === 1 ? 'orange' : 'wood' }),
          { angle: i * 9 }
        )
      ) +
      s.item('why', 235, 66, 79, 6 * s.wave)
  ),
  'zróbmy ankietę': story(
    'mint',
    (s) =>
      s.item('poll', 179, 182, 285, -5) +
      s.repeat(3, (i) =>
        s.item('calendar', 362, 85 + 95 * i, 95, i === 1 ? 6 * s.wave : 0, {
          day: i + 5,
          tone: ['coral', 'teal', 'plum'][i],
        })
      ) +
      s.item('pen', 258 + 22 * s.wave, 181, 137, -11)
  ),
  'przypnij wiadomość': story(
    'peach',
    (s) =>
      s.item('chat', 219, 195, 245, -6, { mark: 'pin', tone: 'teal' }) +
      s.item('tack', 290, 65 + 32 * s.accent, 121, 6 * s.ring) +
      s.item('photo', 367, 246, 127, 11, { subject: 'cat' }) +
      s.glint(254, 102)
  ),
  'podeślijcie zdjęcia': story(
    'rose',
    (s) =>
      s.repeat(3, (i) =>
        s.item('photo', 113 + 120 * i, 187 + 26 * (i % 2), 157, 12 * i - 14, {
          subject: ['ring', 'song', 'flower'][i],
        })
      ) + s.item('send', 198 + 138 * s.accent, 84 - 23 * s.hop, 117, -9 * s.wave)
  ),
  'bez spamu, proszę': story(
    'lilac',
    (s) =>
      s.pal('fox', 'grumpy', 121, 309, 180, { pose: 'quiet', head: 7 * s.wave }) +
      s.say('shoe', 153, 75, 126, 150, 161) +
      messenger(
        s,
        344,
        173,
        s.repeat(3, (i) =>
          s.item('chat', -19 + i * 17, -28 + i * 50, 83, -4, { tone: ['teal', 'blue', 'plum'][i] })
        ),
        { angle: 5, who: 'mouse' }
      ) +
      s.item('forbid', 348, 193, 157 * s.accent)
  ),
  'wyciszam czat': story(
    'night',
    (s) =>
      s.item('moon', 96, 81, 93) +
      s.item('chat', 183, 204, 229, -5, { tone: 'paper', mark: 'bell' }) +
      s.air(352, 158, 105) +
      s.item('silent', 352, 158, 143, 4 * s.ring) +
      s.air(397, 270, 61) +
      s.zzz(379, 307, s.t, { size: 20 })
  ),
  podbijam: story(
    'sky',
    (s) =>
      post(s, 164, 203 - 45 * s.accent, 'house', -5) +
      s.portrait('pup', 'smile', 200, 228 - 45 * s.accent, 84) +
      s.arrow(359, 274, 359, 78, { width: 23, grow: 0.4 + 0.6 * s.accent, tone: 'teal' }) +
      s.glint(390, 85)
  ),
  'oznacz mnie': story(
    'rose',
    (s) =>
      s.item('photo', 203, 182, 268, -4, { subject: 'mouse' }) +
      s.at(
        341,
        229,
        s.raised('M-58-35H58V35H-58V-9L-84-30L-58-25Z', 'teal', 5) +
          s.oval(-29, -6, 11, 11, 'paper') +
          s.path('M-46 18Q-28-9-11 18Z', 'paper') +
          s.line('M-1-8H39M-1 9H24', 'paper', 7),
        { angle: 6 * s.wave }
      ) +
      s.arrow(307, 139, 263, 153, { width: 7, grow: 0.5 + 0.5 * s.accent }) +
      s.glint(255, 87)
  ),
  'daj lajka': story(
    'lilac',
    (s) =>
      post(s, 166, 176, 'film', -5) +
      s.burst(350, 158, 73, s.span(s.t, 0.31, 0.67)) +
      s.at(
        354,
        161 - 13 * s.hop,
        s.raised(
          'M-40 8L-26-7L-10-25Q-3-31 0-58C3-79 28-68 23-45L16-20H49C69-20 70-3 62 2Q68 14 56 24Q61 33 49 42Q48 57 30 57H-36Z',
          'gold',
          6
        ) +
          s.line('M42 3H61M41 23H54M37 41H48', '#c27c22', 5) +
          s.raised(s.pill(-44, 28, 30, 73, 9), 'blue', 4) +
          s.oval(-44, 48, 5, 5, 'paper'),
        { angle: 6 * s.wave }
      ) +
      s.hand(365, 213 + 12 * s.bob, 119, { whose: 'teodor', angle: -23, pose: 'point' })
  ),
  'link w komentarzu': story(
    'sky',
    (s) =>
      post(s, 179, 170, 'mountains', 4) +
      s.item('chat', 327, 231, 214, -6, { tone: 'paper', mark: 'link' }) +
      s.arrow(356, 75, 357, 134, { grow: s.accent, width: 10, tone: 'coral' })
  ),
  'wrzucę to na relację': story(
    'rose',
    (s) =>
      s.item('phone', 159, 174, 276, -6, { mark: 'mountains' }) +
      s.item('photo', 335, 225 - 102 * s.accent, 155, 8, { subject: 'mountains' }) +
      s.arrow(354, 289, 351, 210, { width: 12, grow: s.accent, tone: 'teal' })
  ),
  'zostaw komentarz': story(
    'mint',
    (s) =>
      post(s, 166, 171, 'waffle', -5) +
      s.item('chat', 343, 185, 182, 7) +
      s.item('pen', 333 + 21 * s.wave, 224, 112, 11 * s.bob)
  ),
  'trzymajmy się tematu': story(
    'butter',
    (s) =>
      s.pal('bear', 'talk', 117, 309, 189, { pose: 'point' }) +
      s.say('soup', 155, 79, 141, 157, 160) +
      s.raised(s.pill(343, 180, 176, 224, 17), 'paper', 8) +
      s.item('soup', 338, 130, 114) +
      s.item('sandwich', 335, 228, 89) +
      s.check(409, 140, 24, 'leaf') +
      s.check(405, 227, 22 * s.accent, 'leaf') +
      s.item('pen', 285, 245 - 83 * s.accent, 97, 9 * s.wave)
  ),
  'podaj dalej': story(
    'sky',
    (s) =>
      s.repeat(3, (i) =>
        s.pal(['bear', 'mouse', 'cat'][i], 'smile', 97 + 144 * i, 309, 152, {
          pose: i === 2 ? 'wave' : 'point',
          phase: 0.15 * i,
          side: i === 2 ? -1 : 1,
          jump: 10 * s.beat(s.t, 0.07 + 0.23 * i, 0.36 + 0.23 * i),
        })
      ) +
      s.repeat(2, (i) =>
        s.arrow(143 + 141 * i, 135, 194 + 141 * i, 135, {
          width: 8,
          bend: 27,
          grow: 0.42 + 0.58 * s.accent,
        })
      ) +
      s.item('envelope', 94 + 284 * s.accent, 78 - 22 * s.hop, 108, 7 * s.wave)
  ),
  'zostaw serduszko': story(
    'rose',
    (s) =>
      s.at(
        158,
        172,
        s.raised(s.pill(0, 0, 204, 242, 14), 'paper', 8) +
          s.box(0, -39, 188, 144, 11, 'sky') +
          s.portrait('cat', 'smile', 0, -37, 128) +
          s.both((i) => s.box(i * 56, -111, 15, 37, 8, 'navy')) +
          s.repeat(14, (i) =>
            s.box(
              -72 + (i % 7) * 24,
              60 + 28 * Math.floor(i / 7),
              17,
              17,
              4,
              i === 4 ? 'coral' : 'steel'
            )
          ),
        { angle: -7 }
      ) +
      s.item('heart', 352, 167 - 22 * s.hop, 178 + 7 * s.bob, 8) +
      s.glint(419, 94, 23) +
      s.hand(363, 216 + 10 * s.bob, 122, { pose: 'point', whose: 'rudek', angle: -32 })
  ),
  'udostępnij post': story(
    'mint',
    (s) =>
      post(s, 143, 183, 'heart', -7) +
      s.both((i) =>
        s.arrow(237, 177, 319, 171 + i * 68, {
          width: 9,
          bend: 19 * i,
          grow: 0.33 + 0.67 * s.accent,
          tone: 'teal',
        })
      ) +
      avatar(s, 'fox', 'smile', 385, 94, 112, 'sky') +
      avatar(s, 'dog', 'glad', 387, 253, 108, 'pink')
  ),
};
