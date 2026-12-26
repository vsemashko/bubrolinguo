import { story } from './stage.mjs';

export const pictures = {
  'mieć urwanie głowy': story(
    'rose',
    (s) =>
      s.pal('bear', 'worry', 251, 319, 204, { pose: 'shrug', lean: 3 * s.ring }) +
      s.repeat(3, (i) => s.item('box', 82 + 8 * i, 272 - 82 * i, 112, 3 * s.bob)) +
      s.repeat(2, (i) => s.item('gift', 391 - 7 * i, 273 - 94 * i, 122, -5 * s.bob)) +
      s.item('alarm', 248, 72, 109, 7)
  ),
  'na już': story(
    'peach',
    (s) =>
      s.item('office', 376, 116, 146) +
      s.pal('rabbit', 'worry', 268 + 63 * s.accent, 313, 180, {
        pose: 'run',
        lean: 12,
        jump: 11 * Math.abs(s.bob),
        carry: s.item('photo', 3, -31, 47, -11),
      }) +
      s.item('alarm', 124, 179, 187, 0, { hour: 4, minute: 57 }) +
      s.motion(239, 234, 65)
  ),
  'na szybko': story('mint', (s) => {
    const crack = s.hold(s.t, 0.12, 0.35, 0.67, 0.89);
    return (
      s.table(272) +
      s.item('pan', 213, 211, 301) +
      s.both((d) =>
        s.at(
          183 + 65 * d * crack,
          92 - 11 * s.hop,
          s.path(
            'M-28-4Q-23-61 0-58Q24-56 29-3L16-13L6-4L-6-16L-17-2Z',
            d < 0 ? 'cream' : '#ffce94'
          ),
          { angle: d * 38 * crack }
        )
      ) +
      s.oval(
        177,
        89 + 132 * crack,
        17 * (1 - crack),
        24 * (1 - crack),
        'gold',
        crack > 0.97 ? 0 : crack * 2 > 1 ? 1 : crack * 2
      ) +
      s.at(
        171,
        231,
        s.oval(0, 0, 81, 18, 'paper') +
          s.oval(0, -5, 28, 17, 'gold') +
          s.oval(-11, -9, 7, 5, 'cream'),
        { scale: s.hold(s.t, 0.22, 0.38, 0.67, 0.79) }
      ) +
      s.item('cheese', 361, 267, 125) +
      s.item('bolt', 341, 103, 86, -3 * s.bob)
    );
  }),
  'na spokojnie': story(
    'peach',
    (s) =>
      s.item('sofa', 243, 201, 363) +
      s.pal('cat', 'relief', 222, 268, 202, { shadow: false, pose: 'hug', head: -4 * s.wave }) +
      s.item('openBook', 214, 241, 129, -3 * s.bob) +
      s.item('tea', 368, 228, 103) +
      s.item('sun', 85, 76, 79)
  ),
  'na ostatnią chwilę': story(
    'lilac',
    (s) =>
      s.pal('fox', 'shock', 297 + 53 * s.accent, 315, 212, {
        pose: 'run',
        lean: 8,
        jump: 11 * Math.abs(s.bob),
      }) +
      s.item('bag', 241 + 46 * s.accent, 264, 111, -11 * s.bob) +
      s.item('clock', 119, 132, 185, -5, { hour: 11, minute: 54, speed: 0.1 }) +
      s.item('pine', 104, 272, 104) +
      s.motion(220, 215, 56)
  ),
  'na styk': story(
    'sky',
    (s) => {
      const gap = 66 * s.accent;
      return (
        s.box(240, 186, 431, 312, 29, 'coral') +
        s.box(240, 172, 349, 279, 12, 'navy') +
        s.pal('mouse', 'oops', 240, 295, 202, { pose: 'shy', lean: 3 * s.ring }) +
        s.both((i) =>
          s.at(
            240 + (185 - gap) * i,
            169,
            s.box(0, 0, 131, 268, 9, 'teal') +
              s.box(0, -38, 109, 133, 11, 'sky') +
              s.line('M-28-38L2-68M-18-14L26-58', '#e8faff', 7) +
              s.box(-49 * i, 66, 8, 61, 3, 'navy')
          )
        ) +
        s.line('M54 311H427', 'steel', 15)
      );
    },
    0.48,
    4300
  ),
  'wyrobić się w czasie': story(
    'mint',
    (s) =>
      s.item('poll', 162, 182, 242, -7) +
      s.item('clock', 324, 140, 188, 4, { minute: 50 + 8 * s.accent }) +
      s.item('tick', 317, 247, 143 * s.accent, 4 * s.ring) +
      s.stars(277, 174, 157)
  ),
  'w biegu': story(
    'sky',
    (s) =>
      s.motion(144, 163, 112) +
      s.motion(123, 252, 95) +
      s.pal('dog', 'amazed', 193 + 37 * s.accent, 320, 226, {
        pose: 'run',
        jump: 15 * Math.abs(s.bob),
        lean: 8,
      }) +
      s.item('sandwich', 292 + 35 * s.accent, 228 - 14 * Math.abs(s.bob), 106, -13) +
      s.puff(121, 306, 35, (s.t * 2) % 1)
  ),
  'nie mam kiedy': story(
    'lilac',
    (s) =>
      s.set('bag', 135, 307, 218) +
      s.item('book', 143, 162 - 34 * s.accent, 145, 7 * s.bob) +
      s.pal('bear', 'worry', 344, 316, 183, { pose: 'shrug' }) +
      s.say('alarm', 325, 81, 153, 334, 154)
  ),
  'nie wiem, w co ręce włożyć': story(
    'butter',
    (s) =>
      s.item('door', 120, 169, 231) +
      s.burst(65, 118, 39, s.span(s.t, 0.21, 0.69), { tone: 'coral' }) +
      s.pal('panda', 'worry', 239, 311, 202, { pose: 'shrug', look: s.bob, lean: 3 * s.wave }) +
      s.table(270) +
      s.item('phone', 108, 252, 117, -9, { ring: true }) +
      s.item('pot', 366, 246, 152) +
      s.steam(363, 202, s.t, { size: 60 })
  ),
  'po drodze': story(
    'mint',
    (s) =>
      s.line('M-25 279Q195 279 325 238Q409 212 490 167', 'paper', 59) +
      s.item('shop', 192, 144, 177) +
      s.item('house', 393, 112, 136) +
      s.item('car', 81 + 142 * s.accent, 237 - 11 * s.accent, 152, -4) +
      s.glint(137, 160, 20)
  ),
  'rzut beretem': story(
    'sky',
    (s) =>
      s.box(350, 187, 187, 202, 9, 'cream') +
      s.item('clock', 349, 143, 120, 0, { tone: 'teal', minute: 9 }) +
      s.line('M253 79H448', 'navy', 16) +
      s.item('train', 354, 267, 165) +
      s.window(122, 164, 147, 205, {
        open: 0.69,
        inside: s.pal('mouse', 'wink', -4, 120, 170, { shadow: false, pose: 'wave' }),
      }) +
      s.at(
        134 + 151 * s.accent,
        91 - 42 * s.hop,
        s.oval(0, 0, 30, 12, 'red') + s.box(0, 8, 39, 9, 4, 'wine') + s.oval(0, -12, 4, 5, 'coral'),
        { angle: 17 * s.wave }
      )
  ),
  'utknąć w korku': story(
    'sky',
    (s) =>
      s.path('M0 257H480V360H0Z', 'teal') +
      s.path('M0 238H480V347Q240 175 0 347Z', 'wood') +
      s.line('M0 241H480', 'cream', 16) +
      s.path('M-3 116H480V172H-4Z', '#b2cfe7') +
      s.line('M-3 116H480', '#5d869d', 7) +
      s.item('bus', 189 + 2 * s.ring, 172, 201) +
      s.item('car', 345, 194, 119, 0, { tone: 'gold' }) +
      s.item('car', 46, 208, 82) +
      s.item('car', 438, 215, 73, 0, { tone: 'blue' }) +
      s.pal('rabbit', 'smile', 317 + 85 * s.accent, 123, 87, {
        pose: 'run',
        lean: 11,
        jump: 8 * Math.abs(s.bob),
      }) +
      s.item('hourglass', 185, 56, 76, -7 * s.wave)
  ),
  'w żółwim tempie': story(
    'mint',
    (s) =>
      s.shadow(213, 273, 169) +
      s.item('turtle', 193 + 37 * s.accent, 196, 286, 2 * s.bob) +
      s.item('clock', 372, 86, 125, 8, { hour: 8, speed: 5 }) +
      s.line('M39 285H89M98 285h17M368 285H434', '#fff', 8)
  ),
  'mieć pod ręką': story(
    'peach',
    (s) =>
      s.table(239) +
      s.item('phone', 93, 197, 173, -8, { mark: 'receiver' }) +
      s.item('card', 294, 258, 198, 7) +
      s.hand(330 - 29 * s.accent, 178 + 32 * s.accent, 129, {
        whose: 'teodor',
        pose: 'grab',
        angle: 198,
      })
  ),
  'stanąć na głowie': story(
    'rose',
    (s) =>
      s.shadow(236, 318, 133) +
      s.at(237, 109, s.pal('dog', 'worry', 0, 0, 226, { pose: 'cheer', shadow: false }), {
        angle: 179 + 4 * s.bob,
      }) +
      s.item('bed', 388, 175, 120) +
      s.item('why', 88, 147, 94, -8)
  ),
  'iść na łatwiznę': story(
    'peach',
    (s) =>
      s.item('shop', 125, 150, 187, 0, { mark: 'dumpling' }) +
      s.pal('fox', 'wink', 296 + 44 * s.accent, 312, 202, { pose: 'run', head: 4 * s.bob }) +
      s.item('bag', 195 + 68 * s.accent, 262, 125, 8 * s.ring) +
      s.item('dumpling', 206 + 57 * s.accent, 208, 95, -5 * s.bob) +
      s.item('coin', 87, 236, 65)
  ),
  'teraz już z górki': story(
    'sky',
    (s) =>
      s.item('mountains', 181, 160, 262) +
      s.path('M0 112Q153 83 481 285V360H0Z', 'leaf') +
      s.item('bike', 148 + 180 * s.accent, 94 + 70 * s.accent, 164, 21) +
      s.item('flag', 90, 72, 101, 5 * s.bob) +
      s.motion(65 + 185 * s.accent, 138 + 72 * s.accent, 54, { angle: 20 })
  ),
  'z dnia na dzień': story(
    'dusk',
    (s) =>
      s.item('sun', 106, 97, 135) +
      s.item('moon', 369, 91, 127) +
      s.item('calendar', 133, 232, 162, -7, { day: 7 }) +
      s.item('calendar', 359, 236, 163, 6, { day: 8, tone: 'plum' }) +
      s.arrow(184, 143, 289, 131, {
        bend: 43,
        tone: 'paper',
        grow: 0.34 + 0.66 * s.accent,
        width: 13,
      })
  ),
  'od wielkiego dzwonu': story(
    'butter',
    (s) =>
      s.pal('bear', 'glad', 127, 299, 231, { pose: 'cheer' }) +
      s.table(266) +
      s.item('birthday', 316, 206, 192) +
      s.item('tea', 128, 258, 128) +
      s.item('bell', 382, 78, 97, 11 * s.bob) +
      s.confetti(237, 111, 205, 124)
  ),
};
