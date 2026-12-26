import { story } from './stage.mjs';

// Each chef gets a hat. The pot remains empty although every spoon is busy.
function chef(s, x, y, tone, phase) {
  return s.at(
    x,
    y + 5 * s.swing(s.t, 2, phase),
    s.oval(0, 0, 31, 29, tone) +
      s.oval(0, 6, 24, 20, 'cream') +
      s.both((i) => s.oval(10 * i, 3, 3.8, 5, 'navy')) +
      s.oval(0, 15, 5, 4, 'wine') +
      s.box(0, -23, 54, 23, 5, 'paper') +
      s.oval(-19, -34, 15, 14, 'paper') +
      s.oval(17, -34, 15, 14, 'paper') +
      s.oval(0, -39, 18, 16, 'paper') +
      s.line('M-19-19H19', '#efd5b3', 3)
  );
}

export const pictures = {
  'lepiej późno niż wcale': story(
    'butter',
    (s) =>
      s.item('clock', 124, 130, 165, 3 * s.wave, { tone: 'teal', hour: 3, speed: 5 }) +
      s.pal('panda', 'proud', 337, 319, 234, { pose: 'hug', head: -4 * s.wave }) +
      s.item('diploma', 196, 253 - 21 * s.accent, 181, -14 + 6 * s.accent) +
      s.glint(254, 149, 22)
  ),
  'bez pracy nie ma kołaczy': story(
    'peach',
    (s) =>
      s.table() +
      s.item('pot', 115, 255, 165, 0, { hot: false, open: true }) +
      s.item('spoon', 128 + 22 * s.bob, 162, 165, -15 - 28 * s.bob) +
      s.arrow(182, 185, 267, 186, { grow: 0.43 + 0.57 * s.accent, bend: 27, width: 11 }) +
      s.item('cake', 357, 253 - 22 * s.accent, 166, 4 * s.ring) +
      s.stars(347, 207, 86)
  ),
  'gdzie kucharek sześć, tam nie ma co jeść': story(
    'mint',
    (s) =>
      s.repeat(6, (i) =>
        s.at(
          54 + 74 * i,
          102 + 6 * s.wave,
          s.box(0, 60, 65, 112, 23, 'paper') +
            s.box(0, 89, 54, 51, 7, ['teal', 'coral', 'plum'][i % 3]) +
            chef(s, 0, 0, ['wood', 'pink', 'gold', 'orange', 'steel', 'plum'][i], i * 0.15)
        )
      ) +
      s.table(199) +
      s.item('pot', 240, 239, 196, s.ring * 6, { hot: false, open: true }) +
      s.both((d) => s.item('spoon', 238 + d * 78, 174, 99, -42 + d * (31 + 9 * s.bob))) +
      s.item('why', 242, 253, 71, -5 * s.wave)
  ),
  'nie chwal dnia przed zachodem słońca': story(
    'dusk',
    (s) =>
      s.item('sun', 306, 102 + 119 * s.accent, 180) +
      s.path('M-9 193Q135 135 283 203Q414 168 490 177V360H-9Z', 'pine') +
      s.pal('cat', 'serious', 131, 319, 219, { pose: 'quiet', head: -4 * s.wave }) +
      s.item('cupWin', 331, 244, 126) +
      s.item('wait', 333, 250, 81, 3 * s.ring)
  ),
  'nie wszystko złoto, co się świeci': story(
    'night',
    (s) =>
      s.air(218, 149, 188) +
      s.item('rock', 242, 201, 305) +
      s.at(
        219,
        180,
        s.path('M-111 2L-69-58L-17-85L49-61L16-36L29-8L-26 10L-35 48L-95 34Z', 'gold'),
        { opacity: 1 - 0.48 * s.accent }
      ) +
      s.stars(220, 178, 132) +
      s.item('lens', 342 - 47 * s.accent, 222, 165, -9 * s.bob)
  ),
  'kto pyta, nie błądzi': story(
    'sky',
    (s) =>
      s.pal('rabbit', 'puzzled', 112, 322, 183, { pose: 'point' }) +
      s.say('why', 132, 79, 118, 125, 155) +
      s.item('map', 343, 194, 228, -5 * s.wave) +
      s.arrow(221, 185, 307, 142, { grow: s.accent, bend: 20, width: 10 }) +
      s.item('tick', 382, 268, 81 * s.accent)
  ),
  'apetyt rośnie w miarę jedzenia': story(
    'sky',
    (s) =>
      s.item('window', 263, 131, 229) +
      s.repeat(4, (i) =>
        s.set('plant', 192 + 66 * i, 321, 103 + i * 15, { rise: 6 * s.swing(s.t, 2, i / 6) })
      ) +
      s.pal('panda', 'love', 93, 317, 181, { pose: 'hug', carry: s.item('plant', 0, -28, 53) })
  ),
  'co nagle, to po diable': story(
    'lilac',
    (s) =>
      s.pal('bear', 'shock', 105, 296, 166, { pose: 'shy' }) +
      s.item('laptop', 298, 228, 255, 0, { mark: 'envelope' }) +
      s.item('send', 279 + 109 * s.accent, 181 - 99 * s.accent, 105, 4 * s.wave) +
      s.motion(325, 110, 66, { opacity: s.accent }) +
      s.table(295) +
      s.item('page', 202, 280, 112, -33) +
      s.item('clip', 219, 247, 75) +
      s.item('surprise', 118, 74, 89, 6 * s.ring)
  ),
  'prawdziwych przyjaciół poznaje się w biedzie': story('sky', (s) => {
    const lift = 24 * s.accent;
    return (
      s.item('stairs', 361, 181, 228) +
      s.at(
        42 * s.accent,
        -lift,
        s.pal('mouse', 'worry', 78, 309, 154, { pose: 'show' }) +
          s.pal('bear', 'glad', 321, 309, 184, { pose: 'show', side: -1 }) +
          s.item('wash', 192, 210, 149, -7 * s.wave)
      ) +
      s.item('heart', 237, 60, 78, 6 * s.bob)
    );
  }),
  'wszędzie dobrze, ale w domu najlepiej': story(
    'peach',
    (s) =>
      s.item('window', 169, 109, 155) +
      s.item('sofa', 210, 221, 255) +
      s.pal('panda', 'relief', 202, 252, 159, { pose: 'heart', head: 8 * s.wave }) +
      s.item('case', 385, 260, 134, 3 * s.ring) +
      s.item('heart', 340, 84, 108, -5 * s.bob)
  ),
  'jak sobie pościelesz, tak się wyśpisz': story(
    'night',
    (s) =>
      s.item('moon', 337, 80, 87) +
      s.shadow(233, 306, 191) +
      s.item('bed', 238, 209, 396) +
      s.portrait('cat', 'sleep', 133, 146, 119, { angle: -14 }) +
      s.raised('M187 188Q194 147 269 155Q324 147 388 184V268H182Z', 'teal', 8) +
      s.repeat(3, (i) => s.item('star', 226 + i * 60, 207 + 4 * s.bob, 32, 12)) +
      s.zzz(170, 117, s.t, { size: 31 })
  ),
  'co kraj, to obyczaj': story(
    'peach',
    (s) =>
      s.item('globe', 234, 117, 185, 7 * s.wave) +
      s.table(237) +
      s.item('dumpling', 111, 251, 146, -7) +
      s.item('pizza', 260, 263, 128, 12 * s.wave) +
      s.item('sandwich', 389, 251, 107, 9)
  ),
  'pierwsze koty za płoty': story(
    'sky',
    (s) =>
      s.shadow(234, 307, 186) +
      s.line('M41 254H441M41 283H441', 'wood', 21) +
      s.repeat(7, (i) =>
        s.at(
          56 + i * 61,
          297,
          s.path('M-18 7V-75L0-95L18-75V7Z', 'cream') + s.oval(0, -42, 4, 4, 'wood')
        )
      ) +
      s.pal('cat', 'shock', 128 + 214 * s.accent, 298 - 123 * s.hop, 141, {
        pose: 'cheer',
        lean: 15 * s.bob,
        shadow: false,
      }) +
      s.puff(347, 305, 49, s.span(s.t, 0.53, 0.73)),
    0.295,
    4190
  ),
  'do trzech razy sztuka': story(
    'butter',
    (s) =>
      s.table(255) +
      s.repeat(3, (i) =>
        s.item('pot', 82 + i * 157, 205, 147, i === 2 ? 3 * s.ring : 0, {
          tone: i === 2 ? 'teal' : 'navy',
          hot: i < 2,
        })
      ) +
      s.repeat(2, (i) => s.item('no', 82 + i * 157, 99, 69, -4)) +
      s.item('tick', 395, 94 - 7 * s.hop, 92 * s.accent) +
      s.stars(390, 120, 59)
  ),
  'nie ma dymu bez ognia': story(
    'night',
    (s) =>
      s.line('M102 302L342 265M149 268L330 307', 'wood', 24) +
      s.item('fire', 237, 222, 172 + 18 * s.wave, 6 * s.bob) +
      s.repeat(4, (i) => {
        const f = (s.t + 0.25 * i + 0.094) % 1;
        return s.puff(218 + 26 * s.swing(f), 160 - 118 * f, 57, f, {
          tone: '#ddd5db',
          opacity: 0.9 * s.ramp(f, 0, 0.16),
        });
      })
  ),
  'cicha woda brzegi rwie': story(
    'night',
    (s) =>
      s.path('M162 0H319L444 307H46Z', 'cream', 0.17) +
      s.oval(244, 302, 187, 27, 'paper', 0.4) +
      s.pal('mouse', s.accent > 0.4 ? 'delight' : 'shy', 223, 315, 227, {
        pose: 'show',
        jump: 17 * s.hop,
      }) +
      s.item('mic', 307, 197 - 9 * s.bob, 99, -4 * s.wave) +
      s.item('song', 374, 92 - 37 * s.hop, 117 * s.accent) +
      s.note(108, 105 + 21 * s.wave, 39 * s.accent, 'gold', true) +
      s.item('glasses', 222, 175 - 15 * s.hop, 122, 2 * s.wave)
  ),
  'darowanemu koniowi w zęby się nie zagląda': story(
    'mint',
    (s) =>
      s.raised('M36 257V105L218 28L411 108V273Z', 'wood', 8) +
      s.box(224, 167, 256, 160, 8, '#80432c') +
      s.line('M45 97L216 23L405 103', 'coral', 21) +
      s.item('horse', 212, 154 - 9 * s.hop, 187, 4 * s.wave) +
      s.box(232, 289, 411, 117, 10, 'wood') +
      s.line('M24 243H436', '#ebb377', 18) +
      s.item('gift', 127, 275, 137, -9) +
      s.item('lens', 353, 206, 135, 6 * s.bob) +
      s.item('forbid', 328, 182, 121)
  ),
};
