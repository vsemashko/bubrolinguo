import { story } from './stage.mjs';

export const pictures = {
  'mieć muchy w nosie': story(
    'butter',
    (s) =>
      s.shadow(237, 305, 148) +
      s.portrait('cat', 'grumpy', 226, 181, 266, { look: s.wave, angle: 3 * s.ring }) +
      s.item('fly', 263 + 85 * s.wave, 181 + 49 * s.bob, 43, 12 * s.wave) +
      s.item('fly', 342 - 62 * s.wave, 101 - 58 * s.bob, 49, -17 * s.bob) +
      s.item('fly', 91 + 35 * s.wave, 93 + 30 * s.bob, 51, -13 * s.wave),
    0.46
  ),
  'mieć dwie lewe ręce': story(
    'mint',
    (s) => {
      const slip = s.hold(s.t, 0.12, 0.38, 0.78, 0.98);
      const spill = s.hold(s.t, 0.3, 0.54, 0.78, 0.98);
      return (
        s.table(272) +
        s.oval(242, 289, 124, 23, 'paper') +
        s.oval(281, 292, 89 * spill, 17 * spill, '#984626') +
        s.at(
          229,
          78 + 125 * slip,
          s.item('coffee', 0, 0, 193, 0, { steam: false, saucer: false }),
          { angle: 103 * slip + 6 * s.ring }
        ) +
        s.repeat(4, (i) => {
          const u = s.span(s.t, 0.31 + i * 0.02, 0.56 + i * 0.02);
          return s.oval(
            253 + u * (62 + i * 18),
            266 + 34 * u - 227 * u * (1 - u),
            7,
            8,
            '#9b4b26',
            s.hold(u, 0, 0.1, 0.71, 1)
          );
        }) +
        s.at(
          71,
          181 + 48 * slip,
          `<g id="${s.id('paw')}">${s.hand(0, 0, 122, { pose: 'open', whose: 'rudek', angle: -12 })}</g>`
        ) +
        s.at(401, 185 + 38 * slip, `<use href="#${s.id('paw')}"/>`, { sx: -1 }) +
        s.item('surprise', 142, 79, 71 * slip, -13 * s.ring)
      );
    },
    0.47
  ),
  'mieć węża w kieszeni': story(
    'peach',
    (s) =>
      s.solid('M82 38H398V356H82Z', 'blue', 10) +
      s.line('M97 70H383', '#89c7ff', 6) +
      s.at(239, 170, s.item('snake', 0, 65 - 87 * s.accent, 180, 4 * s.wave)) +
      s.raised('M113 167H368V267L242 329L113 267Z', 'sky', 9) +
      s.line('M124 185H357V260L242 316L124 260Z', '#e7f3ff', 5) +
      s.item('coin', 216, 227, 71) +
      s.item('lock', 266, 248, 81, 4 * s.ring),
    0.56,
    4700,
    0
  ),
  'chodzić z głową w chmurach': story(
    'sky',
    (s) =>
      s.item('sun', 394, 80, 113) +
      s.item('cloud', 172 - 31 * s.wave, 92, 206) +
      s.pal('bear', 'love', 227 + 21 * s.wave, 316, 230, {
        pose: 'run',
        jump: 15 * Math.abs(s.bob),
        head: 5 * s.wave,
      }) +
      s.item('cloud', 80 + 6 * s.bob, 166, 155) +
      s.item('cloud', 323 + 10 * s.wave, 233 + 5 * s.wave, 155) +
      s.item('heart', 252 + 6 * s.bob, 67 - 15 * s.accent, 54 + 9 * s.hop, -9)
  ),
  'mieć głowę na karku': story(
    'mint',
    (s) =>
      s.box(345, 117, 166, 180, 17, 'teal') +
      s.box(345, 116, 145, 159, 12, 'sky') +
      s.item('dumbbell', 345, 104, 121, 0) +
      s.actor('szarlotka', 'talk', s.t, { x: 136, y: 289, height: 219 }) +
      s.table(248) +
      s.item('cake', 321, 204, 151, -3) +
      s.hand(236, 245, 101, { pose: 'grab', angle: 58, whose: 'szarlotka' }) +
      s.item('coin', 225 + 18 * s.accent, 267 - 49 * s.accent, 74, -12 * s.wave) +
      s.glint(347, 143)
  ),
  'mieć nosa': story(
    'mint',
    (s) =>
      s.pal('pup', 'smile', 131, 325, 241, { pose: 'point', lean: 7 * s.accent }) +
      s.set('soup', 354, 314, 178) +
      s.at(259, 148, s.line('M-42 12Q-15-35 22 4Q51 32 69-2M-22 38Q6 11 31 35', '#fff', 8, 0.92), {
        angle: 8 * s.wave,
        opacity: 0.62 + 0.37 * s.bob,
      })
  ),
  'mieć złote ręce': story('sky', (s) => {
    const x = 184 + 8 * s.ring;
    return (
      s.set('wash', x, 316, 261) +
      s.item('wrench', 273, 185, 158, 13 - 24 * s.accent) +
      s.hand(264, 207, 127, { whose: 'teodor', pose: 'grab', angle: -53, skin: '#e3a221' }) +
      s.stars(293, 176, 112) +
      s.item('tick', 382, 84, 94 * s.accent)
    );
  }),
  'słomiany zapał': story(
    'dusk',
    (s) => {
      const flame = s.hold(s.t, 0.06, 0.22, 0.33, 0.57);
      return (
        s.shadow(215, 309, 156) +
        s.repeat(14, (i) =>
          s.at(203, 277, s.line('M0 10V-100', '#e9a43c', 13) + s.line('M-3-7V-92', '#ffdc6b', 5), {
            angle: (i - 7) * 6,
          })
        ) +
        s.box(201, 249, 93, 26, 10, 'wood') +
        s.item('fire', 198, 155 - 43 * flame, 163 * flame, 5 * s.bob) +
        s.puff(198, 137, 75, s.span(s.t, 0.42, 0.81)) +
        s.pal('mouse', s.t > 0.4 && s.t < 0.9 ? 'sigh' : 'amazed', 377, 319, 166, {
          side: -1,
          pose: 'lower',
        })
      );
    },
    0.385,
    3950
  ),
  'czarna owca': story(
    'sky',
    (s) =>
      s.path('M0 250Q110 201 239 248Q349 214 480 246V360H0Z', 'leaf') +
      s.both((i) => s.item('sheep', 244 + 156 * i, 202 + 5 * s.wave * i, 163, -4 * i)) +
      s.shadow(240, 302, 132) +
      s.item('sheep', 240, 215 - 24 * s.hop, 235, 3 * s.wave, { tone: 'navy', other: '#201e38' }) +
      s.item('surprise', 237, 68, 43 + 12 * s.accent)
  ),
  'gruba ryba': story(
    'sky',
    (s) =>
      s.path('M0 67Q90 57 175 74T355 72T530 66V360H0Z', 'teal', 0.61) +
      s.item('fish', 244 + 12 * s.wave, 187 + 8 * s.bob, 336, -3 * s.wave) +
      s.item('crown', 304 + 12 * s.wave, 81 + 9 * s.bob, 96, 10) +
      s.repeat(3, (i) =>
        s.item('fish', 103 + 125 * i + 16 * s.bob, 306 + 4 * s.wave, 68, 2 * s.bob, {
          tone: 'blue',
        })
      ) +
      s.repeat(4, (i) =>
        s.oval(
          407 + 11 * (i % 2) + 8 * s.wave,
          162 - 29 * i + 7 * s.bob,
          7 + i,
          7 + i,
          '#ecffff',
          0.7
        )
      )
  ),
  'zachować zimną krew': story(
    'peach',
    (s) =>
      s.item('fire', 95, 213, 167, 5 * s.bob) +
      s.item('fire', 382, 220, 183, -6 * s.bob) +
      s.pal('panda', 'relief', 233, 318, 247, { pose: 'heart', head: 2 * s.wave }) +
      s.item('snow', 240, 260, 83, 60 * s.t) +
      s.at(0, 0, s.snow(s.t, { count: 14 }), { opacity: 0.68 })
  ),
  'dusza towarzystwa': story(
    'night',
    (s) =>
      s.confetti() +
      s.pal('mouse', 'laugh', 82, 313, 151, { pose: 'cheer', phase: 0.17 }) +
      s.pal('rabbit', 'delight', 400, 313, 161, { pose: 'cheer', phase: 0.33 }) +
      s.pal('fox', 'glad', 236, 326, 221, { pose: 'show', jump: 29 * s.hop, lean: 6 * s.bob }) +
      s.item('mic', 313, 194 - 39 * s.hop, 92, -14 * s.wave) +
      s.item('song', 123, 86 + 9 * s.wave, 80, -8) +
      s.item('song', 382, 76 - 11 * s.wave, 62, 18)
  ),
  'mieć grubą skórę': story(
    'rose',
    (s) =>
      s.pal('bear', 'proud', 313, 322, 253, { pose: 'chest' }) +
      s.item('shield', 207, 216, 190, -9 + 3 * s.ring) +
      s.repeat(3, (i) => {
        const u = (s.t + i / 3) % 1;
        return s.item(
          'bolt',
          71 + 84 * Math.sin(Math.PI * u),
          78 + i * 54 + 32 * u,
          50,
          45 - 96 * u,
          { opacity: s.hold(u, 0, 0.2, 0.77, 1) }
        );
      }) +
      s.glint(129, 166)
  ),
  'trzymać język za zębami': story(
    'rose',
    (s) =>
      s.portrait('bear', 'serious', 205, 181, 268, { look: 1 }) +
      s.item('lock', 214, 241, 88, 7 * s.ring) +
      s.say('gift', 388, 98, 132, 309, 120, { think: true, scale: 0.92 + 0.11 * s.bob })
  ),
  'mieć na końcu języka': story(
    'butter',
    (s) =>
      s.portrait('dog', 'puzzled', 222, 180, 271, { look: 1 }) +
      s.path('M188 229Q224 196 255 227Q230 286 188 229Z', '#652536') +
      s.at(218, 236, s.path('M-25 2Q-8-10 33-4Q110-8 85 17Q-13 50-25 2Z', 'pink'), {
        sx: 0.83 + 0.2 * s.accent,
      }) +
      s.item('why', 331 + 12 * s.wave, 203 - 16 * s.hop, 67, -8 * s.wave)
  ),
  'zapomnieć języka w gębie': story(
    'lilac',
    (s) =>
      s.pal('mouse', 'shock', 159, 325, 250, { pose: 'shy', lean: 2 * s.ring }) +
      s.say('dots', 340, 84, 160, 231, 157) +
      s.set('camera', 373, 315, 159) +
      s.glint(423, 217, 25)
  ),
  'robić dobrą minę do złej gry': story(
    'sky',
    (s) =>
      s.item('storm', 102, 79, 132, 5 * s.wave) +
      s.rain(s.t, { count: 27 }) +
      s.oval(219, 314, 179, 19, 'blue', 0.42) +
      s.pal('cat', 'worry', 177, 318, 222, { pose: 'point', lean: 3 * s.ring }) +
      s.at(
        226 + 91 * s.accent,
        164 + 11 * s.bob,
        s.line('M-42 68L8-10', 'wood', 12) + s.item('smile', 0, 0, 141),
        { angle: 4 * s.wave }
      ) +
      s.item('drop', 144, 211, 37, -12)
  ),
  'patrzeć przez różowe okulary': story(
    'rose',
    (s) =>
      s.portrait('rabbit', 'smile', 233, 194, 228, { look: s.wave }) +
      s.item('glasses', 234, 194, 191, -3 * s.wave) +
      s.both((i) =>
        s.item('heart', 238 + 162 * i, 109 + 15 * s.bob * i, 54 + 9 * s.accent, 12 * i)
      ) +
      s.glint(289, 154)
  ),
  'patrzeć przez palce': story(
    'mint',
    (s) =>
      s.portrait('fox', 'wink', 224, 190, 258, { look: 1 }) +
      s.hand(171, 96, 169, { pose: 'open', whose: 'teodor', angle: -3 + 8 * s.wave }) +
      s.item('clock', 390, 93, 130, 0, { hour: 11, speed: 1 })
  ),
  'nosić na rękach': story(
    'butter',
    (s) =>
      s.confetti() +
      s.hand(263, 232 - 20 * s.hop, 181, { pose: 'open', whose: 'rudek', angle: 97 }) +
      s.pal('mouse', 'glad', 211, 204 - 20 * s.hop, 132, { shadow: false, pose: 'cheer' }) +
      s.item('crown', 211, 65 - 20 * s.hop, 66, 4 * s.wave) +
      s.item('ball', 350, 241, 102, 18 * s.bob)
  ),
  'wejść na głowę': story(
    'peach',
    (s) =>
      s.pal('dog', 'sigh', 230, 335, 223, { pose: 'lower', lean: 3 * s.wave }) +
      s.pal('mouse', 'laugh', 231 + 8 * s.wave, 149, 116, {
        pose: 'cheer',
        jump: 17 * s.hop,
        shadow: false,
      }) +
      s.item('note', 112, 84 + 9 * s.bob, 55, -24) +
      s.item('note', 344, 73 - 8 * s.bob, 49, 21)
  ),
  'żyć jak pies z kotem': story(
    'peach',
    (s) =>
      s.pal('dog', 'mad', 126, 322, 217, { pose: 'point', lean: 4 * s.accent }) +
      s.pal('cat', 'mad', 358, 322, 209, { pose: 'point', side: -1, lean: -4 * s.accent }) +
      s.item('bolt', 238 + 5 * s.ring, 106, 112 + 17 * s.accent, 4 * s.bob) +
      s.burst(239, 95, 70, s.span(s.t, 0.18, 0.58), { tone: 'coral' })
  ),
  'drzeć koty': story(
    'lilac',
    (s) =>
      s.pal('cat', 'grumpy', 111, 316, 181, { pose: 'chest', side: -1, head: 8 * s.wave }) +
      s.pal('cat', 'mad', 364, 316, 181, { pose: 'chest', head: -8 * s.wave, phase: 0.24 }) +
      s.line('M257 35L218 143L255 130L225 240L245 228L231 310', 'coral', 13) +
      s.item('chat', 126, 80, 89, -17, { tone: 'plum', mark: 'no' }) +
      s.item('chat', 360, 82, 96, 12, { mark: 'surprise' })
  ),
  'jak dwie krople wody': story('sky', (s) =>
    s.both(
      (side) =>
        s.shadow(240 + side * 101, 303, 88) +
        s.at(
          240 + side * 101,
          165 - 24 * s.hop,
          s.item('drop', 0, 0, 261) +
            s.both(
              (i) => s.oval(25 * i, 24, 10, 14, 'navy') + s.oval(i * 25 - 3, 19, 4, 5, '#fff')
            ) +
            s.line('M-16 51Q0 68 16 51', '#3c365c', 6),
          { angle: side * 5 * s.wave }
        )
    )
  ),
  'spaść z księżyca': story(
    'night',
    (s) => {
      const fall = s.hold(s.t, 0.13, 0.38, 0.83, 0.99);
      return (
        s.item('moon', 102, 104, 160) +
        s.stars(254, 119, 107) +
        s.shadow(307, 309, 103, fall) +
        s.pal('rabbit', 'shock', 182 + 120 * fall, 168 + 141 * fall, 176, {
          pose: 'show',
          jump: 21 * s.beat(s.t, 0.38, 0.55),
          lean: 26 - 29 * fall,
          shadow: false,
        }) +
        s.item('why', 406, 100, 92 * fall, -17 * s.bob) +
        s.puff(305, 308, 46, s.span(s.t, 0.36, 0.6))
      );
    },
    0.45
  ),
  'wstać lewą nogą': story(
    'sky',
    (s) =>
      s.item('bed', 130, 221, 210) +
      s.item('alarm', 92, 125, 94) +
      s.pal('bear', 'mad', 319, 304, 213, { pose: 'lower', lean: -5 * s.accent }) +
      s.item('boot', 282, 291 - 18 * s.hop, 107, -13 * s.wave) +
      s.item('storm', 367, 61, 103)
  ),
  'mieć serce na dłoni': story(
    'lilac',
    (s) =>
      s.air(237, 128, 161) +
      s.hand(146, 202, 183, { pose: 'open', whose: 'szarlotka', angle: -72 }) +
      s.item('heart', 233, 132 - 14 * s.hop, 161 + 12 * s.bob, -4 * s.wave) +
      s.stars(235, 128, 147)
  ),
  'wyjść z siebie': story(
    'peach',
    (s) =>
      s.at(240 - 74 * s.accent, 310, s.pal('bear', 'serious', 0, 0, 218, { pose: 'lower' }), {
        opacity: 0.53,
      }) +
      s.motion(231, 177, 52, { tone: '#ff8a45', opacity: s.accent }) +
      s.pal('bear', 'mad', 241 + 84 * s.accent, 318, 218, {
        pose: 'cheer',
        jump: 34 * s.hop,
        lean: 6 * s.ring,
      }) +
      s.item('fire', 341, 66, 85 * s.accent, 5 * s.bob)
  ),
  'zadzierać nosa': story(
    'mint',
    (s) =>
      s.pal('cat', 'proud', 210, 319, 235, { head: -18 * s.accent, pose: 'chest' }) +
      s.item('crown', 181, 74, 103, -13 * s.accent) +
      s.item('star', 349, 164 - 57 * s.accent, 64, 10 * s.wave) +
      s.arrow(282, 212, 345, 154, { bend: 20, width: 8, grow: 0.4 + 0.6 * s.accent })
  ),
  'mieć bzika na punkcie': story(
    'sky',
    (s) =>
      s.pal('panda', 'love', 240, 326, 200, { pose: 'heart' }) +
      s.repeat(5, (i) => {
        const a = (i - 2) * 0.67 + 0.12 * s.wave;
        return s.item('guitar', 240 + 163 * Math.sin(a), 224 - 153 * Math.cos(a), 77, 22 * i - 38);
      }) +
      s.item('heart', 239, 273, 58 + 12 * s.bob)
  ),
  'chodzić własnymi drogami': story(
    'mint',
    (s) =>
      s.path('M-10 95Q243 151 495 78V366H-10Z', 'leaf') +
      s.line('M-20 312Q192 227 91 127M110 245Q249 141 405 264', '#fbe6ad', 46) +
      s.item('sign', 93, 124, 143, 0, { flip: true }) +
      s.pal('cat', 'wink', 142 + 109 * s.accent, 261, 155, {
        pose: 'run',
        jump: 11 * Math.abs(s.bob),
      }) +
      s.item('soup', 390, 254, 123)
  ),
  'bratnia dusza': story(
    'rose',
    (s) =>
      s.pal('cat', 'smile', 132 + 25 * s.accent, 328, 218, { pose: 'heart', lean: 4 }) +
      s.pal('dog', 'smile', 350 - 25 * s.accent, 328, 218, {
        pose: 'heart',
        side: -1,
        lean: -4,
        phase: 0.24,
      }) +
      s.item('heart', 242, 84 - 9 * s.hop, 114 + 10 * s.bob) +
      s.stars(245, 95, 116)
  ),
  'w gorącej wodzie kąpany': story(
    'peach',
    (s) =>
      s.pal('pig', 'grumpy', 228, 239, 178, { pose: 'cheer', jump: 28 * s.hop, shadow: false }) +
      s.item('bath', 243, 236, 266) +
      s.steam(121, 180, s.t, { size: 60 }) +
      s.steam(335, 174, s.t, { size: 67 }) +
      s.item('alarm', 380, 86, 127)
  ),
  'mieć oczy dookoła głowy': story(
    'lilac',
    (s) =>
      s.pal('dog', 'amazed', 236, 327, 208, { look: s.wave, pose: 'shrug' }) +
      s.repeat(5, (i) => {
        const a = (i - 2) * 0.77 + 0.22 * s.wave;
        return s.item('eye', 238 + 157 * Math.sin(a), 194 - 128 * Math.cos(a), 91, i * 4 - 12);
      })
  ),
  'spać jak suseł': story(
    'night',
    (s) =>
      s.item('moon', 390, 65, 84) +
      s.item('bed', 241, 213, 327) +
      s.portrait('mouse', 'sleep', 171, 154, 127, { angle: -21 }) +
      s.raised('M223 167Q324 147 363 188V246H213Z', 'plum', 6) +
      s.zzz(181, 108, s.t, { size: 26, side: 1 }) +
      s.item('alarm', 80, 263, 104) +
      s.item('alarm', 391, 277, 100, -13) +
      s.item('alarm', 305, 287, 82, 8)
  ),
  'głodny jak wilk': story(
    'butter',
    (s) =>
      s.portrait('wolf', 'shock', 230, 144, 212, { look: s.wave }) +
      s.table(266) +
      s.item('plate', 240, 291, 174) +
      s.item('sandwich', 239, 246 - 35 * s.hop, 137, 6 * s.wave) +
      s.item('apple', 366, 280, 103, -13) +
      s.item('spoon', 103, 262, 116, -8)
  ),
  'zdrowy jak ryba': story('sky', (s) => {
    const lift = 32 * s.beat(s.t, 0.13, 0.68);
    return (
      s.path('M0 224Q170 150 480 199V360H0Z', 'teal', 0.53) +
      s.item('fish', 227, 235 + 4 * s.bob, 273, 3 * s.wave) +
      s.line(
        s.d`M164 213Q117 157 128 ${114 - lift}M246 193Q236 160 249 ${114 - lift}`,
        '#ed803d',
        17
      ) +
      s.item('dumbbell', 188, 112 - lift, 191) +
      s.item('tick', 394, 99, 90, 4 * s.ring) +
      s.glint(322, 79)
    );
  }),
  'uparty jak osioł': story('peach', (s) => {
    const pull = 15 * s.accent;
    return (
      s.item('sign', 82, 226, 165, 0, { flip: true }) +
      s.shadow(288, 313, 151) +
      s.line(s.d`M90 208Q147 ${230 - pull} 259 191`, 'wood', 7) +
      s.at(
        300 + 8 * s.ring,
        203,
        s.line('M55-8Q107 0 95 57', 'navy', 10) +
          s.both((i) =>
            s.at(44 * i, 0, s.line('M0 38L7 92', 'steel', 25) + s.line('M-1 99h19', 'navy', 20))
          ) +
          s.oval(10, 11, 82, 57, 'steel') +
          s.oval(10, 34, 52, 27, 'paper') +
          s.item('donkey', -38 - pull, -65, 191, -9 + 3 * s.ring) +
          s.line(s.d`M${-89 - pull} -27Q${-36 - pull} -11 ${17 - pull} -29`, 'coral', 7)
      ) +
      s.item('no', 390, 97, 77 * s.accent, -8)
    );
  }),
  'dumny jak paw': story(
    'mint',
    (s) =>
      s.repeat(11, (i) =>
        s.at(
          239,
          241,
          s.line('M0 0V-144', 'pine', 35) +
            s.oval(0, -151, 27, 42, 'leaf') +
            s.oval(0, -161, 21, 28, 'gold') +
            s.oval(0, -161, 13, 19, 'blue') +
            s.oval(0, -155, 8, 11, 'navy'),
          { angle: (i - 5) * (12 + 6 * s.accent), scale: 0.8 + 0.22 * s.accent }
        )
      ) +
      s.pal('panda', 'proud', 238, 326, 174, { pose: 'chest', head: -8 * s.wave }) +
      s.item('shoe', 200, 311, 79) +
      s.item('shoe', 275, 311, 79, 0, { flip: true })
  ),
  'wpaść w oko': story(
    'lilac',
    (s) =>
      s.pal('rabbit', 'love', 118, 309, 212, { pose: 'heart', head: 6 * s.wave }) +
      s.air(332, 137, 148) +
      s.set('lamp', 332, 315, 226, { height: 0.43 }) +
      s.item('heart', 230 + 31 * s.accent, 140 - 61 * s.accent, 68, -11) +
      s.glint(398, 120)
  ),
  'nie w ciemię bity': story('butter', (s) => {
    const x = 167 + 5 * s.wave;
    return (
      s.shadow(229, 313, 187) +
      s.item('car', 217, 214, 317) +
      s.pal('mouse', 'wink', x, 219, 168, { pose: 'point', shadow: false }) +
      s.box(171, 209, 128, 40, 9, 'coral') +
      s.line('M120 189H217', '#ffd3ab', 5) +
      s.say('coins', 317, 86, 165, 209, 124, { think: true }) +
      s.item('coin', 350 + 35 * s.accent, 236, 108, 8 * s.ring) +
      s.glint(353, 187)
    );
  }),
};
