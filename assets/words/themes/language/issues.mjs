import { story } from '../phrases/stage.mjs';
import { coin } from '../everyday/stage.mjs';
import { bun } from '../everyday/kitchen.mjs';
import { clinic, medicine } from '../people/medical.mjs';
import { cabin, fox, meadow, tree } from './trail.mjs';
import { balance, barrier, civic, crowd, lecture } from './public.mjs';

function together(s, agree) {
  return (
    s.pal('cat', agree ? 'glad' : 'mad', 111, 314, 179, { pose: 'point' }) +
    s.pal('bear', agree ? 'talk' : 'skeptic', 376, 310, 167, { pose: 'show', side: -1 }) +
    s.say('yes', 119, 78, 129, 117, 153) +
    s.say('no', 371, 78, 124, 373, 152) +
    s.item(agree ? 'heart' : 'bolt', 246, 139 - 20 * s.hop, 100)
  );
}

function equalWork(s, fair) {
  const coins = (n) => s.repeat(n, (i) => coin(s, 0, 107 - i * 28, 17, 0));
  return (
    balance(s, (fair ? 0 : -14) + 2 * s.wave, coins(3), coins(fair ? 3 : 1)) +
    civic(s, 'worker', 103, 55, 94, 0, 'glad') +
    civic(s, 'worker', 373, fair ? 55 : 48, 89, 0, fair ? 'glad' : 'worry') +
    (fair
      ? s.line('M212 39h56M212 60h56', 'pine', 11)
      : s.line('M212 44h56M212 66h56M221 79l36-48', 'red', 10))
  );
}

export const pictures = {
  nierówność: story(
    'peach',
    (s) =>
      clinic(s, s.t, 114, 197, 208) +
      cabin(s, 372, 253, 0.69, 'teal') +
      barrier(s, 259, 239, 0.59) +
      s.line('M217 85h57M217 109h57M224 127l43-60', 'red', 11)
  ),
  tolerancja: story('sky', (s) => together(s, true)),
  uprzedzenie: story(
    'butter',
    (s) =>
      s.pal('bear', 'puzzled', 109, 310, 173, { pose: 'think' }) +
      s.pal('wolf', 'shy', 371, 304, 157, { side: -1 }) +
      s.thought(227, 95, 217, 129, s.item('why', 0, 0, 85), { to: [140, 139] }) +
      s.item('no', 242, 101, 96, 7 * s.bob, { opacity: s.early })
  ),
  stereotyp: story(
    'lilac',
    (s) =>
      s.repeat(3, (i) =>
        s.at(
          95 + 139 * i,
          232,
          s.portrait('cat', i === 2 ? 'sleep' : 'talk', 0, 0, 119, { phase: i / 6 }) +
            s.item(i === 2 ? 'silent' : 'mic', 0, -119, 93, 4 * s.wave)
        )
      ) + s.line('M299 59V302', 'plum', 5, 0.58)
  ),
  samotność: story(
    'night',
    (s) =>
      s.moon(362, 75, 48) +
      s.bench(199, 296, 334, { tone: 'wood' }) +
      s.pal('mouse', 'sad', 126, 247, 133, { shadow: false, head: -9 }) +
      s.item('drop', 152, 180 + 35 * s.accent, 38, 0, { opacity: 1 - s.late })
  ),
  uzależnienie: story(
    'lilac',
    (s) =>
      s.portrait('panda', 'worry', 142, 161, 182) +
      s.line('M145 226C111 342 315 327 309 236', 'navy', 12) +
      s.item('phone', 339, 159, 208, 9 * s.wave, { mark: 'heart' }) +
      s.item('lock', 240, 272, 99, -6 * s.bob)
  ),
  migracja: story(
    'sky',
    (s) =>
      meadow(s) +
      cabin(s, 84, 221, 0.65) +
      tree(s, 42, 234, 0.47) +
      s.item('block', 347, 147, 163) +
      s.item('block', 424, 195, 111, 0, { tone: 'sky' }) +
      s.arrow(99, 66, 247, 66, { tone: 'blue', width: 10 }) +
      fox(s, s.t, 136 + 115 * s.accent, 302, 0.79, { pack: true, step: s.swing(s.t, 4) })
  ),
  wolontariat: story(
    'night',
    (s) =>
      s.moon(417, 59, 39) +
      s.pal('dog', 'talk', 207, 286, 221, { pose: 'show' }) +
      s.pal('mouse', 'sleep', 72, 315, 109) +
      s.pal('pup', 'joy', 383, 312, 124, { side: -1 }) +
      s.item('openBook', 226, 242, 178, 4 * s.bob) +
      s.item('heart', 81, 88, 69, 6 * s.wave)
  ),
  dobroczynność: story(
    'butter',
    (s) => {
      const give = s.hold(s.t, 0.02, 0.28, 0.59, 0.9);
      const y = 93 + 20 * give + 177 * s.ramp(s.t, 0.4, 0.7);
      return (
        s.shadow(232, 311, 166) +
        s.raised(
          'M105 203L137 173H333L364 203V292Q364 309 345 309H127Q106 309 106 292Z',
          'teal',
          7
        ) +
        s.raised(s.pill(235, 252, 259, 106, 14), 'teal', 5) +
        s.box(233, 190, 122, 13, 6, 'navy') +
        s.item('heart', 234, 251, 90) +
        s.clip(
          'M0 0H480V192H0Z',
          s.at(
            232 + 304 * (1 - give),
            y,
            coin(s, 0, 0, 46, s.wave * 0.11) + s.glint(-31, -22, 14, 0.15),
            { opacity: s.hold(s.t, 0.01, 0.16, 0.71, 0.83) }
          )
        ) +
        s.hand(251 + 304 * (1 - give), 43 + 40 * give - 93 * s.ramp(s.t, 0.4, 0.59), 104, {
          angle: -114,
          pose: 'grab',
          whose: 'profesor',
        })
      );
    },
    0.36
  ),
  globalizacja: story(
    'sky',
    (s) =>
      s.item('globe', 243, 184, 259, 9 * s.wave) +
      s.repeat(3, (i) =>
        s.item(
          'coffee',
          [89, 228, 389][i],
          [127, 288, 89][i] + 10 * s.swing(s.t, 2, i * 0.2),
          112,
          4 * s.wave
        )
      ) +
      s.arrow(123, 54, 299, 49, { bend: 28, width: 8, tone: 'navy' })
  ),
  konsumpcjonizm: story(
    'rose',
    (s) =>
      s.pal('cat', 'love', 232, 288, 217, { pose: 'cheer' }) +
      s.repeat(5, (i) =>
        s.item('bag', 59 + 88 * i, 265 + (i % 2) * 14 - 17 * s.hop, 115, (i - 2) * 8, {
          tone: ['teal', 'plum', 'coral', 'sky', 'gold'][i],
        })
      ) +
      s.item('price', 341, 87, 98, 17) +
      s.item('card', 89, 106, 131, -16)
  ),
  wykluczenie: story(
    'lilac',
    (s) =>
      s.pal('mouse', 'sad', 76, 308, 130) +
      s.line('M164 39V316', 'plum', 7) +
      crowd(s, ['dog', 'rabbit'], 298, 151, 131, 324, 'wave', 'glad') +
      s.item('wifi', 303, 97, 146, 3 * s.wave) +
      s.item('no', 77, 120, 87)
  ),
  wrażliwość: story(
    'peach',
    (s) =>
      s.pal('bear', 'cry', 132, 314, 213, { pose: 'shy', head: 6 }) +
      s.say('broken', 107, 62, 107, 128, 112) +
      s.pal('rabbit', 'worry', 346, 312, 263, { pose: 'point', side: -1, head: -9, look: -1 }) +
      s.at(
        255 - 34 * s.accent,
        240 - 19 * s.accent,
        s.raised('M-34-33L31-25L47 28L-20 36Z', 'paper', 5, '#cdaba0') +
          s.line('M-23-21L-13 25L32 20', '#70bdb9', 5) +
          s.oval(29, -9, 16, 13, 'paper') +
          s.line('M18-8l-1 6M26-9v8', '#c5a398', 3),
        { angle: 4 * s.bob }
      ) +
      s.item('heart', 246, 90 - 13 * s.hop, 71, 7 * s.wave)
  ),
  dezinformacja: story(
    'butter',
    (s) =>
      s.item('page', 133, 175, 227, -7) +
      s.item('no', 161, 197, 131, 7 * s.ring) +
      s.item('lens', 303, 178, 225, 11 * s.wave) +
      s.item('why', 278, 153, 102) +
      s.glint(362, 261)
  ),
  ubóstwo: story(
    'lilac',
    (s) =>
      s.table(268) +
      s.item('wallet', 112, 177, 201, -34) +
      medicine(s, 372, 177, 180, 'teal') +
      coin(s, 212, 239, 28, 0.15 * s.wave) +
      s.item('minus', 263, 156, 62)
  ),
  bezdomność: story(
    'night',
    (s) =>
      s.item('house', 324, 140, 188, 0, { opacity: 0.43 }) +
      s.pal('bear', 'sad', 143, 310, 199, { pose: 'hug' }) +
      s.item('scarf', 145, 240, 111) +
      s.item('case', 319, 274, 113) +
      s.snow(s.t, { count: 27 })
  ),
  mniejszość: story('lilac', (s) =>
    s.repeat(7, (i) => {
      const x = i < 4 ? 68 + i * 115 : 99 + (i - 4) * 132;
      const y = i < 4 ? 105 : 248;
      return i === 5
        ? s.item('alarm', x, y, 128, 8 * s.ring) +
            s.burst(x, y, 68, s.span(s.t, 0.23, 0.7), { tone: 'coral', width: 6 })
        : s.at(
            x,
            y,
            s.box(0, 0, 97, 96, 23, '#595d95') +
              s.item('moon', -1, -1, 66, 4 * s.swing(s.t, 2, i / 6))
          );
    })
  ),
  różnorodność: story(
    'peach',
    (s) =>
      s.repeat(2, (i) => s.raised(s.pill(240, 162 + i * 137, 417, 20, 6), 'wood', 5)) +
      s.repeat(6, (i) =>
        s.item(
          'coffee',
          105 + (i % 3) * 134,
          107 + 137 * Math.floor(i / 3),
          123,
          2 * s.swing(s.t, 2, i / 6),
          { tone: ['leaf', 'blue', 'coral', 'plum', 'gold', 'teal'][i], steam: true }
        )
      )
  ),
  równouprawnienie: story('mint', (s) => equalWork(s, true)),
  dyskryminacja: story('rose', (s) => equalWork(s, false)),
  przepaść: story(
    'sky',
    (s) =>
      s.sun(324, 65, 28, s.t) +
      s.path('M-21 200L72 142L143 238L276 158L339 216L502 182V365H-21Z', '#8cbacc') +
      s.path('M-2 273L159 212L239 278L355 224L481 252V364H-2Z', '#5789a1') +
      s.path(
        'M-1 200L163 203L152 226L125 230L152 304L145 319L161 362H-1ZM481 151H337L318 201L349 215L323 260L298 267L284 362H481Z',
        'wood'
      ) +
      s.path(
        'M159 204L154 226L125 230L152 304L145 319L161 362H113L76 211ZM334 182L382 176L349 215L323 260L298 267L284 362H316L413 174Z',
        '#813733',
        0.5
      ) +
      s.path(
        'M0 199Q47 185 106 191L165 195Q168 207 159 210Q137 202 108 217L69 208L-2 216ZM480 134L337 142L326 164Q350 174 376 161L399 169L481 151Z',
        'leaf'
      ) +
      tree(s, 406, 147, 0.82) +
      fox(s, s.t, 92, 198, 0.73, { mood: 'oh', lean: 10 + 2 * s.wave, head: 8 }) +
      s.repeat(3, (i) => {
        const u = s.after(s.t, 0.16 + i * 0.1);
        return s.at(
          163 + 63 * u,
          207 + 158 * u * u,
          s.raised(s.pill(0, 0, 18 - i * 3, 11, 5), 'wood', 4),
          { angle: 530 * u, opacity: s.hold(u, 0, 0.12, 0.8, 0.99) }
        );
      })
  ),
  przełom: story(
    'butter',
    (s) =>
      s.box(242, 176, 302, 201, 14, 'navy') +
      s.repeat(5, (i) =>
        s.repeat(3, (j) =>
          s.at(
            144 + 96 * j + (j - 1) * 32 * s.accent,
            96 + i * 40 + (i - 2) * 24 * s.accent,
            s.box(0, 0, 93, 37, 5, 'wood'),
            { angle: (i - 2) * (j - 1) * 13 * s.accent }
          )
        )
      ) +
      spotlightBurst(s) +
      s.item('star', 244, 178, 161 + 63 * s.accent, 16 * s.wave)
  ),
  dostępność: story(
    'mint',
    (s) =>
      s.item('bed', 130, 210, 207) +
      s.item('calendar', 328, 155, 201, -6, { day: 7 }) +
      s.item('tick', 337, 251, 119, 4 * s.bob)
  ),
  niepełnosprawność: story(
    'sky',
    (s) =>
      s.item('film', 367, 95, 152, 6 * s.wave) +
      s.line('M22 326L454 198V328', 'teal', 14) +
      s.path('M24 335L457 208V336Z', 'teal') +
      s.at(
        202 + 59 * s.accent,
        211 - 17 * s.accent,
        s.line('M-48-39V18H41L72 47H94', 'navy', 17) +
          s.box(1, 1, 77, 49, 11, 'blue') +
          s.portrait('pup', 'glad', 7, -72, 117) +
          s.oval(66, 51, 17, 17, 'navy') +
          s.oval(-36, 14, 57, 57, 'navy') +
          s.oval(-36, 14, 44, 44, 'sky') +
          s.at(-36, 14, s.line('M0-38V38M-38 0H38', 'paper', 5), { angle: 85 * s.accent }) +
          s.oval(-36, 14, 10, 10, 'teal'),
        { angle: -16 }
      )
  ),
  przywilej: story(
    'lilac',
    (s) =>
      s.box(245, 298, 196, 76, 15, 'gold') +
      s.pal('cat', 'proud', 246, 262, 156, { pose: 'chest' }) +
      s.item('crown', 249, 85 - 10 * s.hop, 135) +
      s.pal('pup', 'puzzled', 76, 312, 121) +
      s.pal('mouse', 'unsure', 412, 312, 111, { side: -1 })
  ),
  niedobór: story(
    'mint',
    (s) =>
      s.item('sun', 339, 80, 138) +
      s.item('cloud', 335, 122, 165, 5 * s.wave) +
      medicine(s, 123, 180, 224, 'coral', 'pill') +
      s.box(327, 229, 182, 64, 15, 'navy') +
      s.box(261, 229, 27, 42, 5, 'coral') +
      s.item('surprise', 392, 270, 82, 6 * s.bob)
  ),
  obojętność: story(
    'mint',
    (s) =>
      s.item('door', 112, 176, 302, 0, { tone: 'blue' }) +
      s.pal('pup', 'puzzled', 109, 308, 183, { pose: 'shrug' }) +
      s.at(421, 270, s.line('M-64 4Q6 17 10-41Q12-55 1-60', 'orange', 22), { angle: 16 * s.wave }) +
      s.pal('cat', 'sigh', 351, 312, 191, { side: 1, head: 8 }) +
      s.item('case', 222, 279, 122, -5) +
      s.item('why', 211, 85 - 10 * s.hop, 68, 6 * s.wave) +
      s.line('M400 158l24-17M406 173l29-5', '#3e817e', 6, 0.35 + 0.55 * s.accent)
  ),
  przynależność: story(
    'sky',
    (s) =>
      crowd(s, ['panda', 'fox', 'dog'], 314, 151, 287, 240, 'cheer', 'glad') +
      s.repeat(3, (i) => s.item('scarf', 96 + i * 144, 258, 94, -6 + s.wave * 4)) +
      s.item('flag', 241, 85, 131, 7 * s.bob)
  ),
  zrównoważony: story(
    'mint',
    (s) =>
      balance(s, 4 * s.bob, s.item('apple', 0, 79, 106), bun(s, 0, 98, 0.51)) +
      s.item('yes', 241, 51, 71)
  ),
  kontrowersyjny: story(
    'rose',
    (s) =>
      s.pal('bear', 'glad', 91, 276, 162, { pose: 'cheer' }) +
      s.pal('pig', 'grumpy', 388, 269, 164, { pose: 'point', side: -1 }) +
      s.item('pizza', 240, 241, 192, 6 * s.bob) +
      s.say('yes', 109, 63, 111, 88, 119) +
      s.say('no', 375, 60, 117, 376, 117)
  ),
  narażony: story(
    'lilac',
    (s) =>
      s.item('storm', 142, 103, 183, -6) +
      s.item('sun', 364, 80, 114) +
      s.item('window', 263, 232, 193) +
      s.rain(s.t, { count: 27, ground: 301 })
  ),
  skłonny: story('peach', (s) =>
    lecture(s, 'cat', 'glad', 'coffee', 'point', s.item('yes', 348, 264, 114, 6 * s.bob))
  ),
  nadmierny: story(
    'butter',
    (s) =>
      s.pal('mouse', 'worry', 178, 309, 157, { pose: 'cheer' }) +
      s.repeat(4, (i) => s.item('box', 277 + 14 * s.wave * (i - 1), 215 - i * 51, 96, 5 * s.bob)) +
      s.item('surprise', 372, 130, 114)
  ),
  nieunikniony: story(
    'lilac',
    (s) =>
      s.item('calendar', 236, 170, 237, 0, { day: 1 }) +
      s.both((d) =>
        s.arrow(222 + d * 195, 233, 228 + d * 122, 233, {
          tone: 'wine',
          width: 10,
          grow: 0.63 + 0.37 * s.accent,
        })
      ) +
      s.item('alarm', 248, 270, 133, 7 * s.wave)
  ),
  korzystny: story(
    'butter',
    (s) =>
      s.item('gift', 108, 205, 172, 3 * s.wave) +
      s.item('cake', 364, 204, 174, -4 * s.bob) +
      s.arrow(133, 95, 348, 95, { tone: 'teal', width: 10, bend: 39 }) +
      s.arrow(348, 286, 133, 286, { tone: 'teal', width: 10, bend: 39 }) +
      s.item('yes', 234, 182, 92)
  ),
  rozpowszechniony: story(
    'sky',
    (s) =>
      s.item('bus', 301, 153, 254, 1.8 * s.bob) +
      s.repeat(3, (i) =>
        s.pal(['cat', 'mouse', 'pup'][i], 'worry', 64 + 93 * i + 31 * s.accent, 304, 104, {
          pose: 'run',
          lean: 9,
          phase: i / 5,
        })
      )
  ),
  stopniowo: story('mint', (s) => {
    const climb = 3 * s.ramp(s.t, 0.1, 0.85);
    const step = Math.floor(climb) + s.ramp(climb % 1, 0.25, 0.96);
    return (
      s.repeat(4, (i) =>
        s.raised(
          s.pill(84 + 105 * i, 273 - 31 * i, 92, 61 + 62 * i, 8),
          ['blue', 'teal', 'leaf', 'gold'][i],
          6
        )
      ) +
      s.item(
        'shoe',
        85 + 105 * step,
        211 - 62 * step - 33 * s.beat(climb % 1, 0.19, 1),
        99,
        6 * s.bob,
        { opacity: s.hold(s.t, 0, 0.08, 0.91, 1) }
      )
    );
  }),
  stosunkowo: story(
    'lilac',
    (s) =>
      s.item('clock', 149, 128, 203, 0, { hour: 2, speed: 1 }) +
      s.item('clock', 358, 220, 114, 0, { hour: 4, tone: 'teal' }) +
      s.line('M37 275H222M311 305H404', 'navy', 10)
  ),
  powszechnie: story(
    'mint',
    (s) =>
      s.item('globe', 243, 175, 217, 5 * s.wave) +
      s.repeat(5, (i) =>
        s.at(240, 177, s.at(0, -133, s.item('yes', 0, 0, 71), { angle: -72 * i }), {
          angle: 72 * i,
        })
      )
  ),
  'przyczynić się': story(
    'peach',
    (s) =>
      s.table(262) +
      s.item('cake', 121, 192, 186) +
      s.item('office', 362, 183, 196) +
      coin(s, 166 + 135 * s.accent, 90 - 45 * s.hop, 29, s.wave * 0.17) +
      s.arrow(150, 301, 346, 301, { tone: 'pine', width: 11 })
  ),
  uwzględnić: story(
    'sky',
    (s) =>
      s.item('poll', 164, 171, 293, -8) +
      s.item('clock', 353, 208, 171, 4, { speed: 0.4 }) +
      s.item('plus', 332, 76, 87, 8 * s.wave)
  ),
  'starzeć się': story(
    'peach',
    (s) =>
      s.pal('bear', 'glad', 108, 282, 145, { pose: 'wave' }) +
      civic(s, 'senior', 364, 208, 190, 3) +
      s.arrow(129, 73, 340, 73, { tone: 'wine', bend: 47, width: 12, grow: s.accent })
  ),
  przeciwdziałać: story(
    'sky',
    (s) =>
      s.item('fire', 116, 214, 199) +
      s.item('shield', 237, 185, 223, -14 * s.accent) +
      s.pal('dog', 'proud', 374, 314, 178, { side: -1, pose: 'point' })
  ),
  nadużywać: story(
    'rose',
    (s) =>
      s.pal('pig', 'talk', 116, 314, 200, { pose: 'show' }) +
      s.repeat(4, (i) =>
        s.item('chat', 234 + i * 44, 228 - 49 * i, 126, 8 * s.swing(s.t, 4, i / 4), {
          mark: 'surprise',
        })
      ) +
      s.item('no', 397, 259, 96)
  ),
  sprzyjać: story(
    'sky',
    (s) =>
      meadow(s, true) +
      s.sun(358, 98, 46, s.t) +
      fox(s, s.t, 175 + 54 * s.wave, 291, 1.1, {
        step: s.swing(s.t, 5),
        mood: 'joy',
        prop: s.item('ice', 4, -33, 66),
      }) +
      tree(s, 418, 290, 0.77)
  ),
  'sprzeciwić się': story(
    'peach',
    (s) =>
      crowd(s, ['pig', 'rabbit', 'cat'], 266, 164, 293, 240, 'show', 'mad') +
      s.repeat(3, (i) => s.item('no', 94 + 146 * i, 60 + 7 * s.swing(s.t, 2, i / 3), 66)) +
      s.table(265) +
      s.item('broccoli', 242, 254, 127, 7)
  ),
  potępić: story(
    'rose',
    (s) =>
      s.item('page', 238, 177, 279, -5) +
      s.item('no', 243, 159, 160, -8 + 3 * s.wave) +
      s.both((d) => s.item('mic', 236 + 156 * d, 263, 104, -32 * d + 4 * s.bob))
  ),
};

function spotlightBurst(s) {
  return (
    s.oval(235, 168, 173, 168, 'glow', s.accent) +
    s.burst(240, 172, 131, s.span(s.t, 0.17, 0.72), { count: 12, tone: 'gold' })
  );
}
