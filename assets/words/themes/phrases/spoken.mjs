import { story } from './stage.mjs';

export const pictures = {
  'daj spokój': story(
    'mint',
    (s) =>
      s.pal('cat', 'wink', 121, 319, 197, { pose: 'wave', head: -4 * s.wave }) +
      s.item('coin', 336 - 53 * s.accent, 215, 123, -11 * s.ring, { amount: 2 }) +
      s.hand(384 - 53 * s.accent, 244, 99, { whose: 'teodor', angle: -56, pose: 'grab' }) +
      s.say('no', 260, 79, 132, 180, 164)
  ),
  'no weź': story(
    'lilac',
    (s) =>
      s.pal('mouse', 'worry', 149, 321, 237, { pose: 'heart', head: 7 * s.wave }) +
      s.item('tickets', 330, 199 - 19 * s.hop, 161, -6 * s.bob) +
      s.item('film', 369, 92, 111) +
      s.glint(282, 119)
  ),
  'nie ma sprawy': story(
    'sky',
    (s) =>
      s.pal('panda', 'glad', 127, 317, 211, { pose: 'point' }) +
      s.say('yes', 208, 92, 139, 184, 147) +
      s.item('drill', 264 + 44 * s.accent, 215, 146, 8 * s.ring) +
      s.hand(249 + 44 * s.accent, 249, 111, { pose: 'grab', angle: -39, whose: 'teodor' })
  ),
  masakra: story(
    'sky',
    (s) =>
      s.box(381, 115, 152, 146, 12, 'teal') +
      s.box(381, 108, 119, 99, 9, 'paper') +
      s.portrait('cat', 'sigh', 379, 113, 89) +
      s.box(377, 221, 167, 76, 11, 'wood') +
      s.pal('bear', 'mad', 96, 316, 174, { pose: 'cheer', lean: 3 * s.ring }) +
      s.pal('rabbit', 'sad', 232, 292, 131, { pose: 'lower' }) +
      s.pal('pup', 'unsure', 320, 314, 119, { pose: 'chest' }) +
      s.item('alarm', 124, 77, 105)
  ),
  ściema: story(
    'peach',
    (s) =>
      s.pal('fox', 'wink', 111, 314, 201, { pose: 'quiet' }) +
      s.say(s.write('1', 0, 0, 49), 103, 78, 112, 139, 146) +
      s.box(340, 173, 196, 274, 11, 'wood') +
      s.box(340, 171, 174, 248, 8, '#78472d') +
      s.repeat(6, (i) => s.item('box', 299 + (i % 2) * 81, 86 + 81 * Math.floor(i / 2), 80)) +
      s.at(
        250,
        173,
        s.raised(s.pill(88, -4, 179, 258, 8), 'teal', 8) + s.box(154, 0, 14, 39, 7, 'gold'),
        { sx: 1 - 1.26 * s.accent }
      )
  ),
  'na luzie': story(
    'mint',
    (s) =>
      s.item('sofa', 236, 227, 333) +
      s.pal('pup', 'relief', 224, 290, 199, { pose: 'lower', head: -9, shadow: false }) +
      s.item('report', 350, 206, 132, 8 * s.wave) +
      s.item('sun', 103, 77, 104)
  ),
  obciach: story(
    'lilac',
    (s) =>
      s.path('M115 0H224L312 294H12Z', 'cream', 0.43) +
      s.oval(175, 297, 138, 20, 'paper') +
      s.pal('bear', 'glad', 154, 297, 232, { pose: 'cheer', lean: 12 * s.bob, jump: 22 * s.hop }) +
      s.pal('rabbit', 'shy', 371, 313, 164, { pose: 'shy', head: -9 * s.accent }) +
      s.item('song', 344, 91, 104, 9 * s.wave)
  ),
  żenada: story(
    'night',
    (s) =>
      s.oval(241, 257, 142, 24, 'plum') +
      s.pal('bear', 'laugh', 242, 253, 196, { pose: 'show', jump: 11 * s.hop }) +
      s.item('mic', 313, 185, 84, -16 * s.wave) +
      s.pal('cat', 'serious', 81, 344, 135, { pose: 'chest' }) +
      s.pal('panda', 'skeptic', 387, 344, 134, { pose: 'chest', side: -1 }) +
      s.say('dots', 121, 105, 117, 96, 189)
  ),
  knajpa: story(
    'sky',
    (s) =>
      s.item('shop', 225, 168, 292, 0, { mark: 'coffee' }) +
      s.set('chair', 73, 327, 101) +
      s.set('chair', 391, 326, 104) +
      s.table(305) +
      s.item('tea', 156, 284, 82, 3 * s.wave) +
      s.item('cake', 276, 287, 88)
  ),
  stówa: story(
    'mint',
    (s) =>
      s.shadow(237, 302, 176) +
      s.item('cash', 222, 162 - 9 * s.hop, 324, -8 * s.wave) +
      s.item('bread', 351, 258, 139, 8) +
      s.glint(135, 104)
  ),
  dycha: story(
    'sky',
    (s) =>
      s.set('car', 167, 302, 256, { height: 0.32 }) +
      s.item('cash', 314, 122, 213, 8 * s.wave, { amount: 10 }) +
      s.item('card', 351, 242, 131, -13) +
      s.item('no', 355, 247, 101 * s.accent)
  ),
  piątka: story(
    'butter',
    (s) =>
      s.burst(239, 145, 98, s.span(s.t, 0.25, 0.71), { tone: 'coral' }) +
      s.both((i) =>
        s.at(
          238 + i * (134 - 65 * s.accent),
          197,
          s.box(0, 142, 72, 154, 12, 'navy') +
            s.item('palm', 0, 0, 169, 0, { flip: i < 0, tone: i < 0 ? 'wood' : 'orange' }),
          { angle: -i * 19 * s.accent }
        )
      ) +
      s.item('star', 238, 69, 76 * s.accent)
  ),
  kumpela: story(
    'rose',
    (s) =>
      s.pal('rabbit', 'wink', 166, 317, 239, { pose: 'quiet', lean: 4 * s.accent }) +
      s.pal('mouse', 'glad', 321, 317, 193, { pose: 'heart', side: -1, lean: -4 * s.accent }) +
      s.item('heart', 261, 79 - 8 * s.hop, 94 + 10 * s.bob)
  ),
  fucha: story(
    'night',
    (s) =>
      s.item('moon', 91, 79, 79) +
      s.air(340, 114, 135) +
      s.item('fridge', 352, 177, 223) +
      s.actor('teodor', 'rest', s.t, { x: 137, y: 315, height: 197 }) +
      s.item('wrench', 222, 225, 129, -17 + 9 * s.wave) +
      s.item('bulb', 338, 115, 78) +
      s.item('coins', 302, 284, 103)
  ),
  gęba: story(
    'peach',
    (s) =>
      s.portrait('wolf', 'grumpy', 226, 191, 267, { angle: -4 * s.wave, look: 1 }) +
      s.item('flower', 386, 241, 163, 9 * s.wave) +
      s.item('drop', 293, 221 + 29 * s.accent, 31)
  ),
  bajer: story(
    'mint',
    (s) =>
      s.set('fridge', 181, 318, 279) +
      s.box(192, 121, 99, 79, 11, 'navy') +
      s.at(193, 119, s.item('wifi', 0, 0, 76) + s.glint(54, -47, 18)) +
      s.hand(211, 137, 102, { angle: -62, whose: 'teodor' }) +
      s.shadow(374, 318, 76) +
      s.item('butter', 377, 283, 117)
  ),
  nudziarz: story(
    'sky',
    (s) =>
      s.pal('bear', 'talk', 117, 320, 186, { pose: 'point' }) +
      s.pal('cat', 'sleep', 366, 319, 174, { pose: 'lower', side: -1, head: -9 }) +
      s.say('printer', 204, 82, 155, 158, 179) +
      s.zzz(314, 147, s.t, { size: 31 })
  ),
  wpadka: story(
    'rose',
    (s) =>
      s.pal('pig', 'shy', 116, 313, 175, { pose: 'shy' }) +
      s.item('letter', 234, 117, 141, -9 * s.bob) +
      s.motion(179, 107, 55) +
      s.pal('cat', 'amazed', 269, 309, 122, { pose: 'shy' }) +
      s.pal('bear', 'serious', 382, 303, 145, { pose: 'chest' }) +
      s.item('surprise', 389, 82, 94, 5 * s.ring)
  ),
  wyluzować: story(
    'sky',
    (s) =>
      s.item('chair', 182, 239, 197) +
      s.pal('panda', 'relief', 180, 278, 207, { pose: 'lower', head: 6 * s.wave }) +
      s.at(
        329,
        126,
        s.both((i) =>
          s.at(
            0,
            0,
            s.oval(0, 61, 24, 27, 'coral') +
              s.oval(0, 61, 14, 16, 'paper') +
              s.path('M-8 43L-4-79Q10-69 7-20L9 43Z', 'steel'),
            { angle: i * (17 + 8 * s.bob) }
          )
        ) + s.oval(0, 0, 9, 9, 'navy'),
        { angle: -31 }
      ) +
      s.hand(378, 170, 114, { pose: 'grab', whose: 'dzejson', angle: -45 }) +
      s.puff(347, 241, 47, s.after(s.t, 0.09))
  ),
  zwariować: story(
    'lilac',
    (s) =>
      s.item('tv', 117, 157, 181, 0, { mark: 'no' }) +
      s.pal('dog', 'shock', 334, 272, 205, { pose: 'shy', lean: 4 * s.ring }) +
      s.table(272) +
      s.repeat(3, (i) =>
        s.item('remote', 131 + 111 * i, 269, 118, -19 + i * 21 + 7 * s.ring, {
          tone: ['coral', 'teal', 'navy'][i],
        })
      )
  ),
  kombinować: story(
    'peach',
    (s) =>
      s.item('clock', 382, 84, 108, 0, { speed: 1 }) +
      s.pal('cat', 'puzzled', 154, 282, 219, { pose: 'think', head: -8 * s.wave }) +
      s.table(261) +
      s.item('openBook', 157, 271, 148, -9) +
      s.item('pot', 325, 237, 182) +
      s.item('why', 278, 99, 90, 6 * s.wave)
  ),
  załapać: story(
    'mint',
    (s) =>
      s.pal('pup', s.accent > 0.44 ? 'laugh' : 'puzzled', 180, 326, 212, {
        pose: 'think',
        head: 7 * s.bob,
      }) +
      s.item('bulb', 204, 73, 111 * s.accent, 4 * s.ring) +
      s.item('clock', 350, 201, 178, 0, { hour: 2, speed: 1 })
  ),
  czaić: story(
    'mint',
    (s) =>
      s.actor('karolina', 'think', s.t, { x: 112, y: 309, height: 192 }) +
      s.oval(338, 299, 116, 20, 'shade') +
      s.at(
        326 + 39 * s.wave,
        256,
        s.oval(0, 7, 89, 43, 'navy') +
          s.oval(0, -7, 88, 43, 'steel') +
          s.oval(-1, -9, 73, 34, 'paper') +
          s.oval(5, -16, 26, 14, 'navy') +
          s.oval(-16, 1, 7, 5, 'leaf')
      ) +
      s.say('bulb', 309, 91, 155, 183, 140, { think: true })
  ),
  nawalić: story(
    'dusk',
    (s) =>
      s.pal('dog', 'shock', 106, 317, 158, { pose: 'shy' }) +
      s.pal('pup', 'sad', 372, 319, 166, { side: -1, pose: 'chest' }) +
      s.item('laptop', 237, 237, 173, 0, { mark: 'wifi' }) +
      s.item('no', 237, 220, 85 * s.accent) +
      s.item('bolt', 241, 86, 109, 8 * s.ring)
  ),
  'padać z nóg': story(
    'lilac',
    (s) =>
      s.at(181, 292, s.pal('dog', 'sleep', 0, 0, 197, { pose: 'lower', shadow: false }), {
        angle: -42 * s.accent,
      }) +
      s.shadow(107, 314, 102) +
      s.pal('mouse', 'glad', 342, 307, 154, { pose: 'cheer', jump: 20 * s.hop }) +
      s.item('drum', 325, 290, 111, 7 * s.bob) +
      s.item('song', 250, 114, 78, -16)
  ),
  'gadać bzdury': story(
    'sky',
    (s) =>
      s.box(111, 248, 182, 89, 9, 'wood') +
      s.item('tv', 115, 135, 187, 0, { mark: 'sun' }) +
      s.item('rain', 357, 85, 157) +
      s.path('M-3 249Q70 220 159 247T339 253T500 252V361H-3Z', 'blue') +
      s.item('chair', 336, 234 + 14 * s.bob, 160, 17 + 12 * s.wave) +
      s.line('M42 291h81M269 260q40-13 107 0M150 321h112', 'paper', 7, 0.71)
  ),
  wkręcić: story(
    'sky',
    (s) =>
      s.path('M0 175H480V360H0Z', 'teal') +
      s.item('whale', 351, 186 - 54 * s.hop, 167, 17 * s.wave) +
      s.oval(88, 297, 203, 87, 'gold') +
      s.pal('fox', 'laugh', 114, 305, 196, { pose: 'point' }) +
      s.item('lens', 213, 211, 91, -23 + 7 * s.wave) +
      s.item('why', 214, 78, 87, 9 * s.bob)
  ),
  ściemniać: story(
    'peach',
    (s) =>
      s.pal('cat', 'wink', 184, 306, 211, { pose: 'hug' }) +
      s.item('phone', 268, 212, 92, 12, { mark: 'receiver' }) +
      s.say('car', 355, 101, 166, 277, 172, { angle: -4 * s.wave }) +
      s.item('bed', 120, 269, 199, 4)
  ),
  'dać znać': story(
    'sky',
    (s) =>
      s.item('tram', 128, 239, 201) +
      s.say('chat', 162, 84, 139, 150, 159) +
      s.item('phone', 335, 169, 231, -10, { ring: true, mark: 'chat' }) +
      s.hand(378, 257, 102, { whose: 'teodor', pose: 'grab', angle: -24 })
  ),
  'strzelić focha': story(
    'rose',
    (s) =>
      s.pal('cat', 'grumpy', 210, 321, 244, { pose: 'chest', look: -1, head: 8 * s.accent }) +
      s.puff(78, 154, 51, (2 * s.t) % 1) +
      s.puff(335, 138, 52, (2 * s.t + 0.22) % 1) +
      s.item('storm', 372, 91, 126)
  ),
  'na maksa': story(
    'night',
    (s) =>
      s.confetti(242, 156, 194, 158) +
      s.pal('fox', 'glad', 141, 314, 223, { pose: 'cheer', jump: 28 * s.hop }) +
      s.set('speakerBox', 355, 316, 182, { angle: 5 * s.ring }) +
      s.note(351, 83 + 6 * s.wave, 41, 'gold', true) +
      s.item('audio', 240, 87, 68, 7 * s.bob)
  ),
  'bez przesady': story(
    'lilac',
    (s) =>
      s.item('bed', 151, 216, 253) +
      s.portrait('cat', 'sleep', 87, 167, 99) +
      s.zzz(118, 105, s.t, { size: 20 }) +
      s.item('alarm', 350, 179, 152, 0, { hour: 6 }) +
      s.item('stop', 333, 222, 102 * s.accent)
  ),
  'no właśnie': story(
    'butter',
    (s) =>
      s.pal('pup', 'oops', 156, 264, 224, { pose: 'think' }) +
      s.table(249) +
      s.item('poll', 208, 269, 137, -13) +
      s.item('bag', 349, 223, 142) +
      s.item('surprise', 308, 84, 111, 8 * s.ring)
  ),
  dawaj: story('sky', (s) => {
    const lift = 32 * s.accent;
    return (
      s.item('stairs', 320, 253, 240) +
      s.at(
        lift,
        -lift,
        s.pal('mouse', 'worry', 71, 313, 142, { pose: 'show' }) +
          s.pal('bear', 'serious', 318, 196, 131, { pose: 'show', side: -1 }) +
          s.item('piano', 195, 201, 156, -26 + 3 * s.ring)
      ) +
      s.say('surprise', 156, 71, 122, 117, 148)
    );
  }),
  'trzymaj się': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'smile', 157, 323, 259, { pose: 'wave', head: 4 * s.bob }) +
      s.item('receiver', 341, 167, 138, 8 * s.wave) +
      s.item('calendar', 348, 270, 99, 5, { day: 7 })
  ),
  'jak leci': story(
    'mint',
    (s) =>
      s.pal('dog', 'smile', 111, 309, 191, { pose: 'wave' }) +
      s.say('why', 150, 74, 151, 163, 148) +
      s.pal('cat', 'laugh', 354, 302, 176, { side: -1, pose: 'run', jump: 21 * s.hop }) +
      s.item('send', 336 + 20 * s.wave, 63 - 10 * s.hop, 105, -8) +
      s.motion(281, 82, 41)
  ),
  'spokojna głowa': story(
    'mint',
    (s) =>
      s.pal('bear', 'relief', 141, 322, 211, { pose: 'heart', head: 7 * s.wave }) +
      s.item('map', 333, 204, 182, 6) +
      s.item('compass', 354, 246, 116) +
      s.item('tick', 317, 83, 95 * s.accent)
  ),
  'na bank': story(
    'sky',
    (s) =>
      s.set('wash', 348, 312, 218) +
      s.pal('fox', 'proud', 119, 309, 171, { pose: 'point' }) +
      s.item('jacket', 244, 202, 129, 8 * s.bob) +
      s.item('key', 239, 216, 61, -8 * s.wave) +
      s.say('yes', 135, 83, 143, 161, 162)
  ),
  'co słychać': story(
    'sky',
    (s) =>
      s.pal('mouse', 'talk', 115, 314, 189, { pose: 'wave' }) +
      s.say('why', 139, 81, 138, 177, 165) +
      s.item('hammer', 259, 218, 112, -34 + 10 * s.bob) +
      s.pal('dog', 'glad', 353, 315, 168, { pose: 'show', side: -1 }) +
      s.item('audio', 361, 84, 81)
  ),
  'nie ma mowy': story(
    'lilac',
    (s) =>
      s.pal('cat', 'grumpy', 137, 323, 204, { pose: 'chest', head: 8 * s.wave }) +
      s.item('mic', 338, 183, 226, 5 * s.bob) +
      s.item('forbid', 338, 181, 195 * s.accent)
  ),
  'no co ty': story(
    'peach',
    (s) =>
      s.item('window', 334, 165, 218) +
      s.pal('fox', 'proud', 147, 323, 216, { pose: 'chest', head: -7 * s.wave }) +
      s.say('why', 187, 72, 115, 192, 139, { angle: 5 * s.bob })
  ),
  'i tyle': story('butter', (s) => {
    const cook = s.hold(s.t, 0.12, 0.44, 0.76, 1);
    return (
      s.table(257) +
      s.item('pan', 245, 195, 315) +
      s.item('eggs', 103, 102 + 40 * s.accent, 126, 17 * s.wave) +
      s.item('butter', 247, 85 + 70 * cook, 99, 17) +
      s.at(203, 225, s.oval(0, 0, 85, 16, 'paper') + s.oval(0, -7, 34, 11, 'gold'), {
        scale: cook,
      }) +
      s.steam(218, 189, s.t, { size: 35 }) +
      s.item('tick', 382, 100, 95 * s.accent)
    );
  }),
};
