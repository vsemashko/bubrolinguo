import { story } from './stage.mjs';

export const pictures = {
  'podjąć decyzję': story(
    'peach',
    (s) =>
      s.pal('rabbit', 'delight', 223, 232, 191, { pose: 'point', look: s.wave }) +
      s.table(237) +
      s.repeat(3, (i) =>
        s.item(
          'ice',
          102 + 139 * i,
          268 - (i === 1 ? 48 * s.accent : 0),
          114,
          i === 1 ? 8 * s.ring : 0,
          { tone: ['pink', 'cream', 'wood'][i] }
        )
      ) +
      s.glint(284, 146, 23) +
      s.item('heart', 351, 95, 89 * s.accent)
  ),
  'popełnić błąd': story(
    'peach',
    (s) =>
      s.pal('panda', 'oops', 133, 324, 213, { pose: 'shy', lean: 5 * s.ring }) +
      s.item('printer', 333, 204, 194, -5 * s.ring) +
      s.item('no', 343, 82, 94 * s.accent) +
      s.puff(299, 106, 38, s.span(s.t, 0.34, 0.79))
  ),
  'ponieść porażkę': story(
    'dusk',
    (s) =>
      s.item('bed', 145, 218, 250) +
      s.pal('bear', 'cry', 348, 312, 202, { pose: 'lower', lean: -8 * s.ring }) +
      s.item('alarm', 139, 142, 163, 0, { hour: 7, bells: true }) +
      s.item('crown', 138, 68 - 7 * s.hop, 107, 9 * s.wave) +
      s.glint(196, 88)
  ),
  'ponieść konsekwencje': story(
    'mint',
    (s) =>
      s.set('tv', 153, 303, 226, { mark: 'play' }) +
      s.pal('dog', 'sigh', 349 - 24 * s.accent, 286, 178, {
        pose: 'wave',
        side: -1,
        lean: -4 * s.accent,
        head: -5 * s.wave,
      }) +
      s.item('remote', 266, 309, 83, 66) +
      s.burst(229, 183, 21, s.span(s.t, 0.25, 0.72), { tone: 'orange' })
  ),
  'odnieść sukces': story(
    'mint',
    (s) =>
      s.confetti() +
      s.pal('dog', 'glad', 178, 326, 247, { pose: 'cheer', jump: 27 * s.hop }) +
      s.set('cupWin', 347, 309, 151) +
      s.item('broccoli', 346, 121 - 9 * s.hop, 114, 10 * s.wave)
  ),
  'osiągnąć cel': story(
    'sky',
    (s) =>
      s.item('sun', 369, 84, 108) +
      s.item('mountain', 226, 221, 357) +
      s.pal('cat', 'glad', 209, 154, 119, { pose: 'cheer', jump: 9 * s.hop, shadow: false }) +
      s.item('flag', 279, 117, 84, 5 * s.ring) +
      s.stars(223, 72, 97)
  ),
  'rozwiązać problem': story('mint', (s) => {
    const twist = s.hold(s.t, 0.11, 0.43, 0.78, 1);
    return (
      s.table(278) +
      s.item('tap', 154, 175, 218, 0, { drip: 1 - twist }) +
      s.item('wrench', 226, 92, 159, 61 - 37 * twist) +
      s.hand(243, 103, 103, { angle: -80 + 25 * twist, pose: 'grab', whose: 'profesor' }) +
      s.item('tick', 360, 236, 117 * twist) +
      s.glint(168, 86)
    );
  }),
  'wyciągnąć wnioski': story(
    'peach',
    (s) =>
      s.set('wash', 117, 302, 214) +
      s.pal('mouse', 'shock', 351, 315, 201, { pose: 'think', head: 7 * s.ring }) +
      s.item('shirt', 272, 236 - 33 * s.hop, 90, -9) +
      s.say('lens', 304, 75, 139, 337, 157, { think: true })
  ),
  'dojść do wniosku': story(
    'butter',
    (s) =>
      s.pal('bear', 'wink', 160, 315, 259, { pose: 'think' }) +
      s.say('pizza', 339, 111, 189, 251, 145, { think: true }) +
      s.table(273) +
      s.item('openBook', 174, 285, 150, 4 * s.wave) +
      s.item('phone', 335, 251, 123, 14, { mark: 'receiver' })
  ),
  'wziąć pod uwagę': story(
    'sky',
    (s) =>
      s.pal('dog', 'serious', 106, 310, 197, { pose: 'point' }) +
      s.item('planner', 318, 172, 221, -4, { busy: true }) +
      s.item('hammer', 315, 187, 115, -27 + 5 * s.wave) +
      s.say('clock', 116, 77, 137, 157, 155)
  ),
  'wziąć udział': story(
    'mint',
    (s) =>
      s.item('poll', 182, 181, 292, -7) +
      s.item('pen', 234 + 48 * s.bob, 132 + 62 * s.accent, 179, 7 * s.wave) +
      s.hand(275 + 48 * s.bob, 91 + 62 * s.accent, 119, {
        pose: 'grab',
        angle: -62,
        whose: 'rudek',
      })
  ),
  'złożyć wniosek': story(
    'sky',
    (s) =>
      s.set('laptop', 163, 316, 248, { mark: 'report' }) +
      s.item('send', 214 + 119 * s.accent, 145 - 74 * s.accent, 87, -8) +
      s.set('office', 362, 303, 169) +
      s.item('tick', 408, 148, 74 * s.late)
  ),
  'zawrzeć umowę': story(
    'lilac',
    (s) =>
      s.pal('cat', 'smile', 100, 305, 154, { pose: 'point' }) +
      s.pal('rabbit', 'glad', 375, 303, 170, { side: -1, pose: 'point' }) +
      s.item('report', 236, 191, 173, -4 * s.wave) +
      s.item('pen', 288, 232, 119, 5 * s.ring) +
      s.item('tick', 240, 70, 83 * s.accent)
  ),
  'wyrazić zgodę': story('sky', (s) => {
    const ok = s.hold(s.t, 0.22, 0.48, 0.78, 0.98);
    return (
      s.pal('bear', ok > 0.6 ? 'glad' : 'serious', 116, 312, 218, {
        pose: 'point',
        head: 7 * s.bob,
      }) +
      s.at(
        330,
        177,
        s.raised(s.pill(0, 0, 193, 245, 21), 'navy', 7) +
          s.box(0, 0, 169, 221, 13, 'paper') +
          s.item('wifi', 0, -43, 104) +
          s.box(0, 52, 124, 64, 32, '#b3c5ca') +
          s.box(0, 52, 124, 64, 32, 'leaf', ok) +
          s.oval(-29 + 58 * ok, 52, 25, 25, 'paper')
      ) +
      s.hand(378 - 23 * ok, 226 + 13 * (1 - ok), 108, { whose: 'teodor', angle: -39 })
    );
  }),
  'stawić czoła': story(
    'lilac',
    (s) =>
      s.item('fridge', 341, 165, 281) +
      s.box(339, 182, 155, 128, 9, 'navy') +
      s.portrait('wolf', 'mad', 343, 190, 134) +
      s.pal('mouse', 'serious', 96 + 19 * s.accent, 313, 183, { pose: 'point' }) +
      s.item('shield', 212, 245, 104, -13 + 6 * s.wave) +
      s.burst(241, 194, 44, s.span(s.t, 0.25, 0.63), { tone: 'gold' })
  ),
  'zdać sobie sprawę': story(
    'sky',
    (s) =>
      s.item('plane', 126 + 164 * s.accent, 77, 137, -13) +
      s.pal('bear', 'shock', 235, 302, 193, { pose: 'shy', jump: 8 * s.hop }) +
      s.set('case', 101, 316, 128) +
      s.set('case', 371, 315, 138, { tone: 'coral' }) +
      s.item('surprise', 136, 104, 75, 7 * s.ring)
  ),
  'mieć wpływ na': story('lilac', (s) => {
    const painted = s.hold(s.t, 0.11, 0.44, 0.74, 0.96);
    const roller = 231 - 127 * painted;
    return (
      s.box(240, 136, 480, 299, 4, '#67b7b2', 0.8 * painted) +
      s.item('bed', 187, 224, 288) +
      s.portrait('cat', painted > 0.5 ? 'sleep' : 'worry', 115, 169, 96) +
      s.item('paint', 381, roller, 136, -11) +
      s.hand(394, roller + 44, 93, { pose: 'grab', angle: -51, whose: 'teodor' }) +
      s.at(0, 0, s.zzz(192, 127, s.t, { size: 22 }), { opacity: painted })
    );
  }),
  'odegrać rolę': story(
    'butter',
    (s) =>
      s.pal('dog', 'smile', 111, 311, 172, { pose: 'hug', carry: s.item('book', 0, -26, 47) }) +
      s.shadow(288, 310, 160) +
      s.item('case', 291, 229, 199) +
      s.item('coffee', 302, 123, 119, 2 * s.ring) +
      s.item('box', 416, 256, 106, 5 * s.wave)
  ),
  'spełnić oczekiwania': story(
    'sky',
    (s) =>
      s.pal('fox', 'skeptic', 108, 315, 158, { pose: 'shrug' }) +
      s.say(
        s.item('block', 0, 0, 76) + s.line('M14-36L6-23L13-15L6-6', 'navy', 3),
        128,
        82,
        141,
        108,
        171,
        { think: true }
      ) +
      s.set('block', 337, 317, 235, { angle: 2 * s.ring }) +
      s.line('M374 108l-15 25 19 7-21 39', 'navy', 5, 0.74) +
      s.item('tick', 212, 210, 72 * s.accent)
  ),
  'zrobić postępy': story(
    'peach',
    (s) =>
      s.pal('cat', 'proud', 238, 296, 216, { pose: 'cheer' }) +
      s.table(247) +
      s.item('pot', 100, 242, 141, 0, { tone: 'navy', hot: false }) +
      s.puff(97, 150, 51, (2 * s.t) % 1, { tone: '#777689' }) +
      s.item('pan', 245, 254, 144) +
      s.item('pancake', 223, 254 - 86 * s.hop, 96, 39 * s.hop) +
      s.item('soup', 376, 238, 140) +
      s.glint(412, 173, 23)
  ),
  'podjąć ryzyko': story(
    'sky',
    (s) =>
      s.item('sun', 79, 73, 109) +
      s.snow(s.t, { count: 27 }) +
      s.pal('bear', 'worry', 168, 311, 206, { pose: 'shy', lean: 3 * s.ring }) +
      s.item('jacket', 343, 55 + 61 * s.accent, 160, -12 * s.wave) +
      s.set('case', 344, 319, 171, { tone: 'teal' })
  ),
  'dać z siebie wszystko': story(
    'dusk',
    (s) =>
      s.path('M286 0H376L458 274H184Z', 'cream', 0.39) +
      s.oval(320, 278, 132, 22, 'wood') +
      s.pal('rabbit', 'delight', 312, 284, 218, {
        pose: 'cheer',
        jump: 23 * s.hop,
        head: -9 * s.wave,
      }) +
      s.item('mic', 224, 182 - 20 * s.hop, 91, 36 + 13 * s.bob) +
      s.item('song', 134, 85, 123, 9 * s.wave) +
      s.pal('mouse', 'shock', 96, 337, 171, { pose: 'shy' }) +
      s.item('headphones', 96, 229, 163, 0, { wear: true })
  ),
  'wprowadzić zmiany': story(
    'butter',
    (s) =>
      s.pal('dog', 'oops', 104, 272, 192, { pose: 'think' }) +
      s.table(253) +
      s.item('openBook', 149, 271, 126, -11) +
      s.item('soup', 148, 256, 66, -7) +
      s.item('bread', 343, 237, 189, 5 * s.wave) +
      s.say('why', 314, 89, 145, 192, 185)
  ),
  'wejść w życie': story(
    'night',
    (s) =>
      s.item('moon', 89, 60, 78) +
      s.box(340, 222, 15, 179, 6, 'steel') +
      s.box(338, 118, 211, 142, 18, 'teal') +
      s.item('bus', 338, 116, 169) +
      s.item('clock', 151, 144, 143, 0, { hour: 11, minute: 58, speed: 2 / 60 }) +
      s.pal('mouse', 'puzzled', 202, 318, 129, { pose: 'shrug' }) +
      s.item('tick', 407, 183, 75 * s.accent)
  ),
  'dojść do skutku': story(
    'peach',
    (s) =>
      s.pal('cat', 'smile', 89, 259, 185, { pose: 'wave' }) +
      s.pal('rabbit', 'glad', 384, 264, 188, { pose: 'wave', side: -1 }) +
      s.item('calendar', 235, 109, 153, 5 * s.ring, { day: 7 }) +
      s.item('yes', 287, 144, 77 * s.accent) +
      s.table(250) +
      s.item('coffee', 126, 257, 124) +
      s.item('tea', 321, 261, 123)
  ),
  'mieć do czynienia z': story(
    'lilac',
    (s) =>
      s.pal('dog', 'amazed', 131, 319, 211, { pose: 'shy', head: 4 * s.wave }) +
      s.item('receiver', 229, 187, 78, -10 * s.wave) +
      s.say('robot', 332, 120, 213, 247, 177) +
      s.item('audio', 344, 262, 155)
  ),
  'wziąć się w garść': story(
    'sky',
    (s) =>
      s.pal('fox', 'serious', 120, 316, 216, { pose: 'heart', head: 4 * s.ring }) +
      s.item('mirror', 338, 168, 285) +
      s.clip(
        s.pill(337, 165, 146, 205, 71),
        s.pal('fox', 'serious', 335, 295, 202, { pose: 'heart', side: -1, head: -4 * s.ring })
      ) +
      s.glint(395, 71)
  ),
  'wziąć się do pracy': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'serious', 137, 269, 248, { pose: 'hug' }) +
      s.table(251) +
      s.item('laptop', 255, 232, 164, 0, { mark: 'poll' }) +
      s.item('coffee', 382, 244, 103) +
      s.box(67, 262, 70, 78, 11, 'blue') +
      s.repeat(3, (i) => s.item('pen', 49 + 18 * i, 216, 89, -53 + i * 10 + 3 * s.bob))
  ),
  'mieć na celu': story(
    'butter',
    (s) =>
      s.pal('cat', 'serious', 101, 315, 176, { pose: 'point' }) +
      s.item('page', 153, 270, 82, -5) +
      s.item('target', 327, 167, 248) +
      s.item('leaf', 328, 168, 110, 5 * s.bob) +
      s.item('dart', 406 + 92 * (1 - s.accent), 102 - 59 * (1 - s.accent), 137)
  ),
  'pójść na kompromis': story(
    'lilac',
    (s) =>
      s.pal('fox', 'smile', 108, 322, 177, { pose: 'hug' }) +
      s.pal('dog', 'relief', 371, 319, 167, { pose: 'chest', side: -1 }) +
      s.item('drum', 151, 284, 113, -6 * s.bob) +
      s.item('headphones', 371, 195, 158, 0, { wear: true }) +
      s.item('heart', 239, 113 - 8 * s.hop, 93 * s.accent)
  ),
  'wziąć na siebie': story(
    'rose',
    (s) =>
      s.pal('pig', 'delight', 234, 273, 217, { pose: 'wave', jump: 8 * s.hop }) +
      s.table(251) +
      s.repeat(3, (i) =>
        s.item('cake', 97 + 141 * i, 281 - (i === 1 ? 27 * s.accent : 0), 121, 4 * s.ring)
      )
  ),
  'być w stanie': story(
    'sky',
    (s) =>
      s.pal('bear', 'glad', 173, 304, 230, { pose: 'point' }) +
      s.table(263) +
      s.repeat(4, (i) => s.item('plate', 366, 297 - i * 13, 126)) +
      s.item('ice', 287, 204 - 25 * s.hop, 125, -14)
  ),
  'mieć okazję': story(
    'rose',
    (s) =>
      s.door(145, 297, 237, { open: s.accent }) +
      s.item('heel', 251 + 64 * s.accent, 249, 163, -6 * s.wave) +
      s.item('heel', 211 + 50 * s.accent, 272, 153, -11 * s.wave) +
      s.stars(276, 169, 121)
  ),
  'nabrać wprawy': story(
    'mint',
    (s) =>
      s.table(270) +
      s.item('pan', 185, 206, 235, 5 * s.bob) +
      s.item('pancake', 155, 184 - 107 * s.hop, 143, 180 * s.accent) +
      s.repeat(5, (i) => s.item('pancake', 360, 278 - 15 * i, 118, -2 * i)) +
      s.glint(364, 181, 17),
    0.31
  ),
  'dotrzymać terminu': story(
    'night',
    (s) =>
      s.item('clock', 335, 154, 222, 0, { hour: 11, minute: 57, speed: 2 / 60 }) +
      s.table(285) +
      s.item('laptop', 156, 233, 200, 0, { mark: 'report' }) +
      s.item('send', 143 + 72 * s.accent, 129 - 47 * s.accent, 93, -13) +
      s.item('tick', 371, 247, 99 * s.accent)
  ),
  'mieć na głowie': story(
    'lilac',
    (s) =>
      s.pal('rabbit', 'worry', 242, 325, 174, { pose: 'shrug', head: 4 * s.wave }) +
      s.item('poll', 236, 110, 133, -5 * s.bob) +
      s.item('hammer', 127, 131, 145, -15 * s.bob) +
      s.item('birthday', 355, 129, 130, 9 * s.wave)
  ),
  'przejąć inicjatywę': story(
    'dusk',
    (s) =>
      s.pal('mouse', 'shy', 79, 304, 137, { phase: 0.2 }) +
      s.pal('pup', 'amazed', 396, 303, 136, { side: -1, phase: 0.31 }) +
      s.pal('rabbit', 'glad', 240, 332, 222 + 31 * s.accent, { pose: 'show', jump: 18 * s.hop }) +
      s.item('mic', 316, 206 - 10 * s.hop, 95, 24) +
      s.item('note', 112, 95 + 7 * s.bob, 74, -12)
  ),
};
