import { story } from './stage.mjs';

// A small list highlights the point the speaker is making.
function numbered(n, object) {
  return story(
    n === 1 ? 'mint' : 'lilac',
    (s) =>
      s.raised(s.pill(236, 178, 365, 248, 23), 'paper', 8) +
      [1, 2]
        .map((j) => {
          const active = j === n;
          return s.at(
            243,
            67 + 72 * j,
            s.box(0, 0, 320, 62, 18, active ? 'teal' : '#e6ddcf') +
              s.oval(-124, 0, 22, 22, active ? 'paper' : '#d0c4b5') +
              s.write(j, -124, 0, 28, active ? 'navy' : '#9b8e7d') +
              s.line('M-80 0H43', active ? '#e7fffb' : '#c3b6a4', 11) +
              (active ? s.item(object, 119, 0, 93, 9 * s.wave) : ''),
            { scale: active ? 0.98 + 0.07 * s.accent : 0.92 }
          );
        })
        .join('')
  );
}

export const pictures = {
  'moim zdaniem': story(
    'rose',
    (s) =>
      s.pal('cat', 'laugh', 133, 321, 199, { pose: 'chest', lean: 3 * s.bob }) +
      s.say('smile', 190, 77, 133, 158, 159) +
      s.item('film', 341, 207, 166, 6) +
      s.item('sad', 394, 128, 64, -9 * s.wave)
  ),
  'z jednej strony': story(
    'sky',
    (s) =>
      s.item('sun', 85, 74, 95) +
      s.item('mountains', 145, 179, 249) +
      s.path('M-3 249Q247 206 486 270V366H-3Z', 'leaf') +
      s.item('chair', 341, 228, 184, -6) +
      s.pal('cat', 'relief', 334, 274, 167, { pose: 'heart', head: 6 * s.wave }) +
      s.item('heart', 241, 105 - 15 * s.hop, 81, -5 * s.bob)
  ),
  'po pierwsze': numbered(1, 'speaker'),
  'po drugie': numbered(2, 'chocolate'),
  'na przykład': story(
    'peach',
    (s) =>
      s.pal('rabbit', 'proud', 112, 278, 198, { pose: 'point' }) +
      s.say('no', 243, 82, 132, 167, 134) +
      s.table(252) +
      s.item('shirt', 283, 253, 163, 13, { tone: 'sky' }) +
      s.item('iron', 336, 192, 158, -6 * s.bob)
  ),
  'w związku z tym': story(
    'sky',
    (s) =>
      s.set('lift', 105, 310, 191) +
      s.item('no', 105, 222, 102) +
      s.item('stairs', 340, 232, 224) +
      s.pal('bear', 'worry', 225 + 119 * s.accent, 268 - 102 * s.accent, 136, {
        pose: 'run',
        jump: 7 * Math.abs(s.bob),
      }) +
      s.item('drop', 299, 89, 37, 8 * s.ring)
  ),
  'w przeciwieństwie do': story(
    'butter',
    (s) =>
      s.path('M242 0H480V360H214Z', 'sky', 0.62) +
      s.pal('bear', 'glad', 116, 280, 198, { pose: 'show' }) +
      s.pal('pup', 'smile', 368, 291, 190, { pose: 'hug', side: -1 }) +
      s.table(243) +
      s.item('pot', 131, 251, 154, 3 * s.ring) +
      s.item('plate', 350, 267, 159) +
      s.item('spoon', 393, 258, 117, -9 * s.bob)
  ),
  'w porównaniu z': story(
    'lilac',
    (s) =>
      s.box(320, 173, 228, 254, 12, 'wood') +
      s.box(319, 160, 197, 196, 5, '#824426') +
      s.line('M232 100H405', 'cream', 7) +
      s.pal('panda', 'amazed', 320, 243, 156, { pose: 'show', shadow: false }) +
      s.item('bath', 108, 262, 177, 3 * s.wave) +
      s.item('ruler', 159, 147, 138, 88)
  ),
  'w zależności od': story(
    'sky',
    (s) =>
      s.path('M0 278H480V360H0Z', '#7c8d9f') +
      s.line('M0 308H480', 'navy', 6) +
      s.item('tram', 108 + 169 * s.accent, 241, 191) +
      s.item('clock', 117, 95, 126, -6, { hour: 8, minute: 15, tone: 'teal' }) +
      s.item('clock', 366, 98, 132, 4, { hour: 9, tone: 'coral' }) +
      s.arrow(200, 88, 278, 88, { bend: 17, grow: 0.6 + 0.4 * s.accent, width: 9, tone: 'blue' })
  ),
  'mimo że': story(
    'night',
    (s) =>
      s.item('moon', 369, 84, 104) +
      s.item('bed', 291, 223, 297) +
      s.portrait('cat', 'sleep', 201, 161, 116, { angle: 8 }) +
      s.zzz(234, 97, s.t, { size: 17 }) +
      s.item('alarm', 104, 247, 143, 0, { ring: true }) +
      s.burst(105, 225, 85, s.span(s.t, 0.22, 0.69), { tone: 'gold' })
  ),
  'wręcz przeciwnie': story(
    'peach',
    (s) =>
      s.door(124, 312, 246, { open: 0.86 * (1 - s.accent) }) +
      s.burst(174, 184, 81, s.span(s.t, 0.24, 0.64), { tone: 'orange' }) +
      s.pal('bear', 'grumpy', 327, 313, 226, { pose: 'chest', head: 8 * s.ring }) +
      s.say('smile', 275, 76, 125, 287, 145)
  ),
  'co więcej': story(
    'mint',
    (s) =>
      s.door(336, 311, 237, {
        open: 0.91 * s.accent,
        inside: s.pal('rabbit', 'surprise', 2, -3, 174, { shadow: false, pose: 'wave' }),
      }) +
      s.pal('dog', 'smile', 116 + 37 * s.accent, 311, 198, {
        pose: 'hug',
        carry: s.item('box', 0, -24, 54),
      }) +
      s.item('cap', 126 + 31 * s.accent, 114, 94, -12) +
      s.glint(223, 197)
  ),
  'w rezultacie': story(
    'night',
    (s) =>
      s.oval(239, 319, 183, 25, 'shade') +
      s.pal('fox', 'oops', 119, 312, 172, { pose: 'shrug' }) +
      s.pal('dog', 'sad', 353, 312, 166, { side: -1, pose: 'shy' }) +
      s.say('ticket', 236, 93, 183, 154, 166) +
      s.item('no', 239, 81, 91 * s.accent) +
      s.item('popcorn', 235, 256, 141, 7 * s.ring)
  ),
  'dzięki temu': story(
    'sky',
    (s) =>
      s.item('house', 128, 180, 185) +
      s.item('phone', 135, 206, 62, -4) +
      s.path('M-6 260L488 239V358H-6Z', '#748c9a') +
      s.line('M31 315H118M187 305H282M355 298H447', 'paper', 8) +
      s.item('tree', 401, 151, 183) +
      s.pal('mouse', 'delight', 206 + 81 * s.accent, 279, 161, {
        pose: 'run',
        jump: 9 * Math.abs(s.bob),
      }) +
      s.item('sun', 302, 69, 105)
  ),
  'pod względem': story(
    'mint',
    (s) =>
      s.item('block', 139, 151, 240) +
      s.item('stairs', 347, 226, 223) +
      s.pal('cat', 'worry', 242 + 85 * s.accent, 283 - 112 * s.accent, 127, {
        pose: 'run',
        carry: s.item('dumbbell', 0, -24, 79),
        jump: 5 * Math.abs(s.bob),
      })
  ),
  podsumowując: story('lilac', (s) => {
    const shut = s.accent;
    return (
      s.table(282) +
      s.repeat(3, (i) =>
        s.item('page', 129 + i * 113 + (1 - i) * 61 * shut, 146 + 22 * i, 157, -15 + i * 15)
      ) +
      s.item('book', 234, 288 - 59 * shut, 188, -3 * s.wave, { tone: 'plum', mark: 'star' }) +
      s.hand(302, 202, 103, { angle: -59, pose: 'grab', whose: 'profesor' })
    );
  }),
  'tym bardziej, że': story(
    'dusk',
    (s) =>
      s.path('M0 191H480V295H0Z', '#7a7c93') +
      s.line('M12 265H477', 'paper', 9) +
      s.item('bus', 187 + 171 * s.accent, 200, 166) +
      s.pal('rabbit', 'sigh', 118, 313, 190, { pose: 'run', jump: 5 * Math.abs(s.bob) }) +
      s.pal('cat', 'oops', 251, 312, 146, { pose: 'shrug', look: 1 }) +
      s.motion(270, 127, 81, { opacity: s.accent })
  ),
  'nie da się ukryć, że': story(
    'butter',
    (s) =>
      s.line('M16 21H312', 'teal', 37) +
      s.item('paint', 326, 68, 124, 11) +
      s.hand(329, 100, 98, { pose: 'grab', angle: -57, whose: 'teodor' }) +
      s.repeat(5, (i) => {
        const u = (s.t * 2 + i / 5) % 1;
        return s.oval(272 + i * 19, 67 + 219 * u, 6, 11, 'teal', s.hold(u, 0, 0.16, 0.82, 1));
      }) +
      s.oval(350, 289, 85, 19, 'teal') +
      s.pal('pup', 'oops', 137, 312, 194, { pose: 'shrug', lean: 3 * s.ring }) +
      s.oval(158, 253, 14, 9, 'teal')
  ),
  'warto zauważyć, że': story(
    'sky',
    (s) =>
      s.box(333, 138, 213, 216, 8, '#93cabe') +
      s.line('M238 55H420', 'teal', 35) +
      s.line('M270 65v37M343 65v63M406 65v53', 'teal', 15) +
      s.pal('mouse', 'surprise', 105, 275, 191, { pose: 'point' }) +
      s.table(278) +
      s.item('coffee', 147, 269, 116) +
      s.hand(340, 139, 103, { whose: 'teodor', angle: -58, pose: 'point' }) +
      s.oval(336, 145, 12, 13, 'teal', s.accent)
  ),
  'nie ulega wątpliwości, że': story(
    'peach',
    (s) =>
      s.set('sofa', 236, 303, 354, { height: 0.41 }) +
      s.repeat(10, (i) =>
        s.at(129 + 21 * i, 206 + 12 * s.swing(i / 6), s.path('M-6 2L-3-7L10 3L-2 6Z', 'gold'), {
          angle: 53 * i,
        })
      ) +
      s.oval(260, 207, 14, 9, 'orange') +
      s.at(
        191 + 72 * s.accent,
        204,
        s.line('M32 31L105 94', 'navy', 21) +
          s.oval(0, 0, 63, 63, '#ffec9b', 0.25) +
          s.line(s.disc(0, 0, 65), 'navy', 11) +
          s.line('M-39-21Q-31-40-7-43', '#fff9e8', 8)
      ) +
      s.pal('mouse', 'oops', 367, 197, 138, { pose: 'quiet', shadow: false })
  ),
  'jak wiadomo': story(
    'mint',
    (s) =>
      s.shadow(238, 302, 181) +
      s.item('car', 243, 194, 327) +
      s.portrait('bear', 'talk', 184, 136, 83, { look: 1 }) +
      s.portrait('cat', 'skeptic', 270, 139, 71, { look: -1 }) +
      s.say('map', 343, 71, 122, 222, 131) +
      s.glint(102, 211)
  ),
  'z mojego punktu widzenia': story(
    'night',
    (s) =>
      s.path('M299 0H401L457 227H205Z', 'cream', 0.18) +
      s.oval(342, 231, 124, 23, '#cd8f77') +
      s.pal('cat', 'glad', 354, 225, 161, { pose: 'cheer', jump: 12 * s.hop }) +
      s.item('mic', 288, 157, 72, -7 * s.wave) +
      s.item('note', 427, 69, 65, 13) +
      s.pal('mouse', 'sad', 82, 331, 159, { head: -8, look: 1 }) +
      s.at(
        190 + 21 * s.bob,
        227,
        s.path('M-69 145Q-78 17 0 19Q76 18 80 145Z', 'coral') +
          s.line('M-44 66Q1 103 51 66', '#ffc38e', 13) +
          s.both(
            (d) => s.oval(d * 61, -82, 28, 30, 'wood') + s.oval(d * 65, -85, 14, 16, '#a45232')
          ) +
          s.oval(0, -29, 73, 71, 'wood') +
          s.line('M-52-54Q-39-80-9-83', '#ffdeae', 7, 0.54)
      )
  ),
  'jeśli chodzi o': story(
    'mint',
    (s) =>
      s.pal('bear', 'glad', 132, 319, 197, { pose: 'cheer', jump: 17 * s.hop }) +
      s.say('ball', 280, 89, 158, 213, 167, { angle: 28 * s.wave }) +
      s.item('tv', 358, 234, 165, 0, { mark: 'ball' })
  ),
  'na dłuższą metę': story(
    'sky',
    (s) =>
      s.item('house', 100, 219, 173) +
      s.item('block', 375, 205, 185) +
      s.item('calendar', 235, 96, 129, 4, { day: 31 }) +
      s.line('M61 320H404', 'teal', 8) +
      s.repeat(5, (i) =>
        s.item('coin', 87 + 74 * i, 294, 55, -12 * s.wave, {
          opacity: s.hold(s.t, 0.03 + i * 0.07, 0.13 + i * 0.07, 0.8, 1),
        })
      )
  ),
  'w gruncie rzeczy': story(
    'peach',
    (s) =>
      s.pal('dog', 'grumpy', 121, 309, 207, { pose: 'chest' }) +
      s.say('no', 154, 72, 134, 157, 142) +
      s.item('case', 330, 229, 201, 4 * s.wave) +
      s.item('heart', 328, 179 - 77 * s.accent, 51 + 48 * s.accent, -8 * s.wave) +
      s.glint(378, 75)
  ),
  'co prawda': story(
    'lilac',
    (s) =>
      s.confetti() +
      s.item('song', 92, 84, 119, -16) +
      s.item('ring', 389, 78, 101) +
      s.pal('pig', 'oops', 242, 299, 211, { pose: 'show', lean: 10 * s.bob, jump: 21 * s.hop }) +
      s.item('shoe', 227 + 22 * s.bob, 296 - 21 * s.hop, 99, -11 * s.wave) +
      s.item('shoe', 267 - 21 * s.bob, 314 - 21 * s.hop, 101, 28 * s.bob, { flip: true })
  ),
  'bez względu na': story(
    'sky',
    (s) =>
      s.pal('mouse', 'worry', 100 + 29 * s.accent, 314, 154, {
        pose: 'run',
        lean: 7,
        jump: 12 * Math.abs(s.bob),
      }) +
      s.item('bus', 279 + 79 * s.accent, 251, 197) +
      s.item('clock', 226, 102, 149, 0, { hour: 8, minute: 0 }) +
      s.motion(197 + 71 * s.accent, 217, 77)
  ),
  'na podstawie': story(
    'lilac',
    (s) =>
      s.item('openBook', 236, 217, 264) +
      s.at(
        218,
        175 - 72 * s.accent,
        s.raised(s.pill(0, 0, 213, 123, 6), 'navy', 6) +
          s.box(0, 0, 159, 105, 6, 'sky') +
          s.item('mountains', 0, 8, 121) +
          s.both((d) => s.repeat(5, (i) => s.box(92 * d, -44 + i * 22, 13, 11, 2, 'paper'))),
        { angle: -9 + 8 * s.accent }
      ) +
      s.glint(334, 72)
  ),
  'krótko mówiąc': story(
    'sky',
    (s) =>
      s.item('car', 338, 243, 235) +
      s.snow(s.t, { count: 27 }) +
      s.pal('pup', 'sad', 118, 313, 196, { pose: 'point' }) +
      s.say('calendar', 187, 76, 138, 169, 149) +
      s.at(
        208,
        245,
        s.raised('M-25 16L-40-7Q-40-23-23-14V-38Q-17-63 7-51Q31-48 24-19V19Z', 'teal', 6) +
          s.box(0, 20, 61, 24, 7, 'paper') +
          s.path(s.scallop(4, -22, 11), '#9d5736'),
        { angle: 8 * s.bob }
      )
  ),
  'na zakończenie': story(
    'butter',
    (s) =>
      s.pal('panda', 'serious', 121, 281, 223, {
        pose: 'point',
        carry: s.item('suit', 0, -21, 56),
      }) +
      s.say('why', 256, 83, 153, 181, 173) +
      s.pal('mouse', 'unsure', 374, 293, 151, { side: -1, pose: 'chest' }) +
      s.table(254) +
      s.item('book', 222, 268, 131, 7 * s.wave) +
      s.item('pen', 332, 277, 113, 22)
  ),
  'o ile wiem': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'unsure', 125, 317, 186, { pose: 'think', head: 6 * s.wave }) +
      s.say('key', 319, 111, 193, 201, 158, { think: true, angle: 14 * s.wave }) +
      s.item('why', 341, 256, 99, -8 * s.bob)
  ),
  ewentualnie: story(
    'mint',
    (s) =>
      s.pal('fox', 'think', 109, 310, 188, { pose: 'think', head: 7 * s.bob }) +
      s.say(s.item('calendar', 0, 0, 101, -7, { day: 3 }), 132, 81, 132, 110, 171) +
      s.say(s.item('calendar', 0, 0, 117, 6, { day: 4, tone: 'teal' }), 321, 105, 167, 181, 181) +
      s.item('bath', 355, 267, 169)
  ),
  'w odpowiedzi na': story(
    'peach',
    (s) =>
      s.pal('bear', 'talk', 113, 286, 190, { pose: 'show' }) +
      s.say('why', 130, 74, 135, 149, 146) +
      s.pal('cat', 'serious', 361, 272, 168, { pose: 'quiet', side: -1 }) +
      s.say('dots', 342, 74, 142, 344, 154) +
      s.table(255) +
      s.repeat(3, (i) => s.item('plate', 246, 298 - 14 * i, 132)) +
      s.item('spoon', 321, 287, 110, 24)
  ),
  'z poważaniem': story('mint', (s) => {
    const u = s.hold(s.t, 0.09, 0.58, 0.81, 0.99);
    const x = 155 + 142 * u;
    return (
      s.raised(s.pill(210, 172, 278, 287, 16), 'paper', 8, '#be9366') +
      s.repeat(4, (i) => s.line(s.d`M115 ${75 + 35 * i}h${155 + (i % 2) * 35}`, '#9babc5', 9)) +
      s.item('heart', 125, 249, 67) +
      s.line(s.d`M157 253L${x} 253`, 'teal', 6) +
      s.item('pen', x + 47, 192, 155, 0) +
      s.hand(x + 41, 192, 94, { angle: -66, pose: 'grab', whose: 'profesor' })
    );
  }),
  'zwracać się z prośbą o': story(
    'night',
    (s) =>
      s.actor('rudek', 'write', s.t, { x: 133, y: 278, height: 206 }) +
      s.say('silent', 286, 83, 146, 201, 149) +
      s.table(273) +
      s.item('printer', 342, 229, 168, 4 * s.ring)
  ),
  'z góry dziękuję': story(
    'mint',
    (s) =>
      s.item('stairs', 331, 182, 242) +
      s.pal('dog', 'smile', 111, 316, 181, { pose: 'wave' }) +
      s.pal('bear', 'worry', 233 + 124 * s.accent, 278 - 120 * s.accent, 142, {
        pose: 'hug',
        carry: s.item('box', 0, -23, 54),
      }) +
      s.say('heart', 136, 83, 121, 147, 151)
  ),
  'uprzejmie informuję, że': story(
    'sky',
    (s) =>
      s.item('stairs', 339, 175, 229) +
      s.item('ball', 359, 119, 107, 360 * s.t) +
      s.item('forbid', 363, 123, 141) +
      s.pal('bear', 'talk', 106, 319, 191, { pose: 'point' }) +
      s.say('letter', 165, 89, 128, 168, 155)
  ),
  'w załączniku': story(
    'mint',
    (s) =>
      s.item('envelope', 177, 192, 234, -7) +
      s.item('photo', 321, 222 - 36 * s.accent, 158, 8, { subject: 'soup' }) +
      s.item('clip', 280, 101 + 20 * s.accent, 138, -9 * s.ring)
  ),
  'w razie potrzeby': story(
    'lilac',
    (s) =>
      s.item('bed', 175, 221, 259) +
      s.portrait('bear', 'sleep', 110, 178, 101) +
      s.zzz(108, 105, s.t, { size: 24 }) +
      s.item('alarm', 373, 234, 142, -6) +
      s.item('why', 343, 97, 96, 8 * s.wave)
  ),
  'zgodnie z': story(
    'butter',
    (s) =>
      s.item('door', 342, 165, 252) +
      s.pal('bear', 'serious', 121, 290, 215, {
        pose: 'hug',
        carry: s.item('openBook', 0, -16, 75),
      }) +
      s.item('hammer', 266, 239, 142, 27 + 19 * s.bob) +
      s.glint(326, 91)
  ),
};
