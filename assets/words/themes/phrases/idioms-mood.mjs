import { story } from './stage.mjs';

export const pictures = {
  'być w siódmym niebie': story(
    'sky',
    (s) =>
      s.repeat(6, (i) => s.item('cloud', 71 + i * 67, 305 - i * 40 + 5 * s.wave, 116 - i * 5)) +
      s.pal('rabbit', 'delight', 253, 225, 182, {
        jump: 19 * s.hop,
        pose: 'cheer',
        shadow: false,
      }) +
      s.item('cloud', 252, 242 + 3 * s.bob, 201) +
      s.write('7', 250, 246, 43, 'blue') +
      s.stars(230, 136, 157),
    0.37,
    4800,
    0
  ),
  'nie mogę się doczekać': story(
    'sky',
    (s) =>
      s.pal('mouse', 'delight', 134, 310, 204, {
        pose: 'cheer',
        jump: 21 * Math.abs(s.swing(s.t, 3)),
      }) +
      s.say('beach', 327, 104, 219, 196, 151, { think: true }) +
      s.set('case', 337, 314, 162, { angle: 5 * s.ring })
  ),
  'mieć banana na twarzy': story(
    'peach',
    (s) =>
      s.portrait('bear', 'glad', 237, 170, 284, { angle: 3 * s.bob }) +
      s.item('banana', 237, 224, 144 + 25 * s.accent, 7) +
      s.stars(237, 181, 173)
  ),
  'pękać ze śmiechu': story(
    'rose',
    (s) =>
      s.burst(234, 177, 142, s.span(s.t, 0.25, 0.71), { tone: 'coral' }) +
      s.pal('fox', 'laugh', 240, 323, 259, { pose: 'heart', lean: 9 * s.bob, jump: 11 * s.hop }) +
      s.both((i) => s.item('drop', 237 + 117 * i, 154 + 43 * s.bob * i, 50, 37 * -i))
  ),
  'martwić się na zapas': story(
    'lilac',
    (s) =>
      s.pal('dog', 'worry', 126, 320, 213, { pose: 'think', head: 7 * s.wave }) +
      s.say('storm', 306, 89, 199, 191, 126, { think: true }) +
      s.table(286) +
      s.item('calendar', 328, 246, 156, 3, { day: '?' }) +
      s.item('ring', 224, 250, 109, 14 * s.wave)
  ),
  'kamień spadł mi z serca': story('mint', (s) => {
    const off = s.hold(s.t, 0.14, 0.44, 0.77, 1);
    return (
      s.pal('cat', off > 0.63 ? 'relief' : 'worry', 149, 317, 217, { pose: 'heart' }) +
      s.item('heart', 152, 262, 82 + 8 * s.bob) +
      s.item('rock', 157 + 155 * off, 215 + 65 * off - 67 * s.hop, 99, 60 * off) +
      s.puff(308, 303, 35, s.span(s.t, 0.44, 0.7)) +
      s.say('wallet', 335, 105, 167, 223, 174)
    );
  }),
  'mieć tremę': story(
    'night',
    (s) =>
      s.path('M185 0H292L428 311H43Z', '#fff4ba', 0.31) +
      s.oval(242, 301, 191, 26, '#ffec93', 0.58) +
      s.pal('mouse', 'worry', 197 + 4 * s.swing(s.t, 10), 309, 221, { pose: 'shy' }) +
      s.line('M317 181L369 183V298M333 298H406', 'navy', 10) +
      s.item('mic', 316, 183, 84, 53) +
      s.item('drop', 112, 122, 43 + 5 * s.wave, -23)
  ),
  'mieć ciarki': story(
    'lilac',
    (s) =>
      s.item('speakerBox', 353, 211, 191) +
      s.item('song', 318, 82, 111, 8 * s.bob) +
      s.pal('cat', 'amazed', 137 + 4 * s.swing(s.t, 12), 310, 216, {
        pose: 'hug',
        head: -4 * s.wave,
      }) +
      s.both((i) =>
        s.at(
          133 + 92 * i,
          175 + 16 * s.swing(s.t, 4, i / 4),
          s.line('M-7 9L0-10L10-3L16-22', 'blue', 6)
        )
      )
  ),
  'szczęka mi opadła': story(
    'peach',
    (s) =>
      s.portrait('pup', 'shock', 166, 166, 224) +
      s.at(166, 213, s.oval(0, 0, 29, 18, '#451c29') + s.oval(0, 9, 20, 7, '#ef7e89'), {
        sy: 1 + 1.23 * s.accent,
      }) +
      s.item('tickets', 363, 126, 150, 8 * s.ring) +
      s.item('cash', 351, 232, 159, -9)
  ),
  'ręce mi opadają': story(
    'rose',
    (s) =>
      s.pal('bear', 'sigh', 153, 316, 230, { pose: 'lower', head: -8 * s.accent }) +
      s.repeat(3, (i) =>
        s.item('poll', 310 + i * 28, 141 + i * 34 + 8 * s.accent, 145, 9 * i - 10)
      ) +
      s.arrow(53, 155, 53, 258, { tone: 'plum', width: 10, grow: s.accent })
  ),
  'skakać z radości': story(
    'mint',
    (s) =>
      s.confetti() +
      s.pal('dog', 'delight', 135, 327, 191, { pose: 'cheer', jump: 72 * s.hop, lean: -9 }) +
      s.pal('fox', 'glad', 336, 327, 193, {
        pose: 'cheer',
        jump: 74 * s.beat(s.t, 0.21, 0.65),
        lean: 8,
        phase: 0.2,
      }) +
      s.item('star', 235, 69, 75, 11 * s.wave),
    0.364,
    3750
  ),
  'odetchnąć z ulgą': story(
    'sky',
    (s) =>
      s.pal('panda', s.accent > 0.42 ? 'relief' : 'worry', 142, 324, 235, {
        head: -6 * s.accent,
        pose: 'chest',
      }) +
      s.puff(252 + 24 * s.accent, 217, 46, s.span(s.t, 0.24, 0.81)) +
      s.item('train', 347 + 57 * s.accent, 146, 153, 4 * s.ring) +
      s.item('tick', 329, 264, 91 * s.accent)
  ),
  'aż miło': story(
    'mint',
    (s) =>
      s.item('stairs', 320, 192, 270) +
      s.pal('rabbit', 'delight', 103 + 69 * s.accent, 301 - 39 * s.accent, 201, {
        pose: 'run',
        jump: 18 * s.hop,
      }) +
      s.item('plant', 405, 66, 100) +
      s.glint(254, 199, 27) +
      s.glint(364, 107, 19, 0.1) +
      s.item('heart', 245, 76, 83, 4 * s.bob)
  ),
  'z duszą na ramieniu': story(
    'dusk',
    (s) =>
      s.pal('mouse', 'worry', 157, 306, 211, { pose: 'shy', lean: 4 * s.ring }) +
      s.item('heart', 235, 216, 54 + 12 * s.swing(s.t, 6), -12) +
      s.item('cash', 342, 166 - 65 * s.accent, 154, 7 * s.ring) +
      s.item('letter', 344, 221, 182) +
      s.glint(385, 74)
  ),
  'zrobiło mi się głupio': story(
    'peach',
    (s) =>
      s.pal('pig', 'shy', 148, 326, 215, { pose: 'shy', lean: -4 * s.accent }) +
      s.pal('dog', 'puzzled', 364, 323, 147, { side: -1, head: 8 * s.wave, phase: 0.13 }) +
      s.say(s.portrait('cat', 'smile', 0, 0, 68) + s.item('no', 32, 22, 44), 295, 91, 157, 200, 167)
  ),
  'krew mnie zalewa': story(
    'rose',
    (s) =>
      s.pal('cat', 'mad', 142, 320, 220, { pose: 'cheer', lean: 4 * s.ring }) +
      s.item('fire', 151, 80, 81 + 9 * s.bob) +
      s.item('car', 337, 225, 209, 12, { tone: 'blue' }) +
      s.puff(54, 132, 34, (s.t * 2) % 1) +
      s.puff(224, 122, 34, (s.t * 2 + 0.4) % 1)
  ),
  'puściły mi nerwy': story(
    'rose',
    (s) =>
      s.pal('bear', 'mad', 155, 314, 233, { pose: 'cheer', lean: 5 * s.ring, jump: 13 * s.hop }) +
      s.at(275, 106, s.item('audio', 25, 24, 124, 3 * s.wave), { sx: 1 + 0.12 * s.bob }) +
      s.pal('rabbit', 'shock', 384, 317, 156, { pose: 'shy', side: -1 }) +
      s.item('bolt', 238, 76, 90, 8 * s.ring)
  ),
  'mieć po dziurki w nosie': story(
    'butter',
    (s) =>
      s.pal('dog', 'grumpy', 142, 322, 223, { pose: 'shy', head: 5 * s.ring }) +
      s.item('drill', 357 + 5 * s.swing(s.t, 13), 181, 171, 0, { flip: true }) +
      s.both((i) => s.line(s.d`M254 ${165 + 43 * i}l-24 ${-17 * i}l5 ${-19 * i}`, 'coral', 8)) +
      s.item('stop', 344, 76, 88, 6 * s.wave)
  ),
  'mieć doła': story(
    'lilac',
    (s) =>
      s.path('M0 180Q70 147 130 188Q285 246 480 156V360H0Z', '#7f6daa') +
      s.oval(177, 246, 152, 69, 'navy') +
      s.pal('cat', 'sad', 157, 294, 141, { pose: 'chest', shadow: false }) +
      s.pal('dog', 'smile', 367, 256, 172, { pose: 'point', side: -1 }) +
      s.item('cake', 309 - 41 * s.accent, 191 + 18 * s.accent, 124, -5 * s.ring)
  ),
  'głowa do góry': story(
    'sky',
    (s) =>
      s.pal('rabbit', s.accent > 0.5 ? 'smile' : 'sad', 135, 313, 182, {
        pose: 'chest',
        head: 11 - 21 * s.accent,
      }) +
      s.pal('bear', 'glad', 342, 315, 187, { pose: 'wave', side: -1 }) +
      s.say('heart', 227, 83, 147, 291, 171) +
      s.glint(147, 97)
  ),
};
