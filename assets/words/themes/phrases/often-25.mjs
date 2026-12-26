import { story } from './stage.mjs';
import { person } from '../first/cast.mjs';

const trim = '#8d4636';
const bone = '#fff6df';
const carbon = '#30263e';

function money(s, sign) {
  return s.at(
    171,
    170,
    s.oval(0, 8, 121, 121, '#9b6829') +
      s.oval(0, 0, 121, 121, 'gold') +
      s.line(s.disc(0, 0, 109), '#d5952b', 5) +
      s.oval(0, 0, 86, 86, 'steel') +
      s.line('M-87-71Q-70-96-31-106', bone, 7) +
      s.repeat(12, (i) => s.at(0, 0, s.oval(0, -98, 4, 4, '#a16a18'), { angle: 30 * i })) +
      s.line(sign, 'navy', 15),
    { angle: -5 + 5 * s.wave }
  );
}

function metronome(s) {
  return (
    s.shadow(234, 307, 154) +
    s.raised('M103 291L199 52Q235 38 273 52L369 291Z', 'wood', 12) +
    s.path('M147 246L208 60H263L321 246Z', 'cream') +
    s.repeat(8, (i) => s.line(s.d`M${221 - i * 3} ${78 + 20 * i}h${30 + i * 6}`, '#8e5c4c', 5)) +
    s.at(
      236,
      245,
      s.line('M0 0V-211', 'navy', 10) +
        s.raised(s.pill(0, -116, 47, 37, 5), 'steel', 6) +
        s.line('M-17-116H17', 'navy', 4),
      { angle: 37 * s.swing(s.t, 4) }
    ) +
    s.oval(236, 245, 21, 21, 'navy') +
    s.oval(236, 245, 13, 13, 'gold') +
    s.both((i) => s.item('note', 236 + i * 165, 118 + 18 * s.wave * i, 75, 9 * i))
  );
}

function cow(s) {
  const { oval, at, line, path, both, raised, beat, t, wave } = s;
  const horn = path('M0 5Q-3-15 17-28Q30-36 24-19Q19-5 36 11Z', 'cream');
  const foot = (x, y) =>
    at(x, y, s.box(0, 0, 25, 76, 11, 'paper') + s.box(0, 35, 27, 19, 7, 'navy'));
  const eye = (side) =>
    at(
      28 * side,
      -5,
      oval(0, 0, 14, 17, carbon) + oval(-4, -6, 5, 6, bone) + oval(3, 5, 3, 3, '#b07563'),
      { sy: 1 - 0.88 * beat(t, 0.73, 0.81) }
    );
  const head = at(
    308,
    148 + 4 * s.bob,
    both(
      (i) =>
        at(i * 56, -68, horn, { sx: -i }) +
        at(i * 71, -37, oval(0, 0, 37, 20, 'navy') + oval(3 * i, 2, 23, 11, 'pink'), {
          angle: i * (10 + 7 * wave),
        })
    ) +
      raised('M-72-9C-79-85 75-103 73-3Q72 74 1 77Q-63 81-72-9Z', 'paper', 7, '#cea78e') +
      path('M17-67C77-64 91 2 47 17Q7 27 9-12Q21-33 10-53Z', 'navy') +
      both(eye) +
      oval(0, 45, 65, 41, '#cd746d') +
      oval(-3, 41, 63, 38, 'pink') +
      both((i) => oval(24 * i, 36, 7, 9, '#753530')) +
      line('M-15 58Q-2 68 13 56', '#73302b', 4.5),
    { angle: 4 * wave }
  );
  return (
    s.path('M0 248Q230 188 480 249V360H0Z', 'leaf') +
    s.shadow(221, 306, 188) +
    s.at(
      107,
      174,
      line('M0 0Q-42 9-40 68', 'cream', 9) + path('M-40 54Q-61 72-40 91Q-25 79-40 54Z', 'navy'),
      { angle: 12 * s.bob }
    ) +
    foot(131, 248) +
    foot(164, 255) +
    foot(256, 249) +
    foot(281, 256) +
    raised(
      'M81 187C80 79 286 96 303 159C322 213 294 248 220 248C119 262 82 246 81 187Z',
      'paper',
      9,
      '#d7c6ba'
    ) +
    path(
      'M102 142Q127 113 172 114Q202 164 161 173C95 217 81 165 102 142ZM203 245Q182 211 217 194Q243 177 260 219L253 242Z',
      'navy'
    ) +
    head +
    s.item('bell', 327, 249, 58, 8 * wave) +
    s.item('flower', 403, 259, 87, 9 * s.wave)
  );
}

function brain(s, x, y, size) {
  return s.at(
    x,
    y,
    s.both((i) =>
      s.at(
        0,
        0,
        s.raised(
          'M1-36Q6-56 22-38Q41-36 38-21Q55-10 43 2Q54 20 34 27Q35 45 14 40Q7 51 1 37Z',
          'pink',
          4,
          '#aa5964'
        ) +
          s.line(
            'M21-38Q28-26 16-22M39-18Q22-13 30 1M9-9Q29-1 16 11M39 7Q19 11 23 25M8 26Q19 24 13 41',
            '#bf5d7a',
            4
          ),
        { sx: i }
      )
    ) + s.line('M-22-29Q-31-27-31-20', bone, 5),
    { scale: size / 100 }
  );
}

function blazer(s) {
  return (
    s.shadow(239, 301, 172) +
    s.line('M227 33C216-5 271 14 240 42V64M240 64L116 99H358L240 64', 'wood', 9) +
    s.at(
      241,
      183,
      s.raised(
        'M-57-109L-115-84L-155 91L-112 102L-83 26L-87 111H-10L-1 94L10 111H87L82 26L114 102L155 91L115-84L57-109Z',
        'navy',
        8
      ) +
        s.path('M-55-109H55L1 23Z', 'paper') +
        s.both((i) =>
          s.at(
            0,
            0,
            s.path('M0 20L45-111L80-90L54-71L75-57Z', '#6277a3') +
              s.line('M45 42L71 37', '#8ba0c0', 6),
            { sx: i }
          )
        ) +
        s.line('M30-11H64', '#9fb6dc', 6) +
        s.oval(0, 42, 6, 6, 'gold') +
        s.oval(0, 72, 6, 6, 'gold'),
      { angle: 3 * s.wave }
    ) +
    s.glint(277, 133)
  );
}

function ballot(s) {
  return (
    s.raised(s.pill(210, 179, 229, 266, 16), 'wine', 12) +
    s.line('M119 60V305M137 69H302V288H137Z', '#ffde81', 5) +
    s.item('office', 220, 173, 140) +
    s.item('medalStar', 283, 279, 72, -9) +
    s.at(
      346,
      112,
      s.line('M-42-66V145', 'wood', 8) +
        s.path(s.d`M-38-62Q4 ${-82 + 13 * s.bob} 79-55V-17Q-1 ${-44 + 9 * s.bob}-38-23Z`, 'paper') +
        s.path(s.d`M-38-23Q-1 ${-44 + 9 * s.bob} 79-17V20Q-11 ${-6 + 11 * s.bob}-38 14Z`, 'red'),
      { angle: 6 }
    ) +
    s.glint(289, 80)
  );
}

export const pictures = {
  wąż: story(
    'mint',
    (s) =>
      s.shadow(167, 300, 139) +
      s.item('snake', 159, 179, 245, 7 * s.wave) +
      s.line(
        'M471 313H383Q291 313 306 237C323 142 449 187 408 250Q385 284 349 261Q284 208 360 125',
        'teal',
        21
      ) +
      s.at(368, 114, s.box(0, 0, 39, 62, 7, 'orange') + s.box(0, -25, 52, 15, 4, 'navy'), {
        angle: 32,
      }) +
      s.repeat(3, (i) => s.item('drop', 395 + 19 * i, 64 + 22 * i - 14 * s.hop, 30, 39))
  ),
  euro: story(
    'lilac',
    (s) =>
      s.shadow(180, 301, 150) +
      money(s, 'M46-41C-14-103-85 35-15 55Q13 66 44 43M-60-15H25M-60 12H21') +
      s.item('sandwich', 359, 243, 156, 4) +
      s.glint(103, 71)
  ),
  niewolnik: story(
    'sky',
    (s) =>
      s.item('sun', 391, 78, 109) +
      s.path('M-3-3H98V278H-3Z', 'navy') +
      s.repeat(3, (i) => s.line(s.d`M${123 + 32 * i} 5V276`, 'navy', 10)) +
      s.line('M94 4H200V275H96', 'navy', 14) +
      s.shadow(214 + 55 * s.accent, 269, 68) +
      s.at(214 + 55 * s.accent, 159, person(s, s.t, 'father', 'laugh'), { scale: 1.04 }) +
      s.both((i) =>
        s.at(
          239 + i * (58 + 63 * s.accent),
          292,
          s.line(s.pill(0, 0, 113, 47, 23), 'navy', 16) +
            s.line('M-29-21H13', '#94aaca', 6) +
            s.line('M-49 0H-89', 'navy', 13),
          { angle: i * 13 * s.accent, sx: -i }
        )
      ) +
      s.burst(239, 285, 37, s.span(s.t, 0.25, 0.62))
  ),
  tabletka: story(
    'sky',
    (s) =>
      s.item('water', 309, 179, 247) +
      s.shadow(161, 299, 110) +
      s.at(
        149,
        224 - 17 * s.hop,
        s.oval(0, 13, 84, 66, '#b0a7c7') +
          s.oval(0, 0, 84, 66, 'paper') +
          s.line('M-66 32L67-32', '#ac998b', 9) +
          s.line('M-64 24L61-36', '#fff', 4),
        { angle: 9 * s.wave }
      ) +
      s.item('sun', 111, 78, 94)
  ),
  zastępca: story(
    'peach',
    (s) =>
      s.at(325, 166, person(s, s.t, 'clerk', 'read'), { scale: 1.16 }) +
      s.say('beach', 131, 98, 191, 231, 123, { think: true, scale: 0.87 }) +
      s.table(238) +
      s.item('report', 262, 256, 166, -9) +
      s.item('pen', 311 + 21 * s.wave, 228 + 5 * s.swing(s.t, 7), 121, -11) +
      s.raised(s.pill(118, 255, 109, 47, 8), 'gold', 6) +
      s.item('star', 118, 254, 51)
  ),
  marynarka: story('peach', blazer),
  tempo: story('mint', metronome, 0.54, 3900),
  'przyłączyć się': story(
    'butter',
    (s) =>
      s.repeat(3, (i) =>
        s.pal(['bear', 'cat', 'pup'][i], 'smile', 92 + 109 * i, 201 - 14 * (i % 2), 133, {
          pose: i === 2 ? 'wave' : 'rest',
          shadow: false,
          phase: i * 0.17,
        })
      ) +
      s.oval(205, 248, 176, 65, 'wood') +
      s.oval(205, 235, 176, 66, 'paper') +
      s.at(
        191,
        234,
        s.raised(s.pill(0, 0, 208, 112, 11), 'teal', 5) +
          s.repeat(15, (j) =>
            s.box(
              -79 + (j % 5) * 39,
              32 - 32 * Math.floor(j / 5),
              28,
              22,
              6,
              j % 2 ? 'gold' : 'paper'
            )
          ),
        { sy: 0.72 }
      ) +
      s.item('dice', 183, 219 - 13 * s.hop, 73, 53 * s.bob) +
      s.pal('mouse', 'glad', 415 - 40 * s.accent, 324, 128, { pose: 'wave', side: -1 }) +
      s.item('plus', 419, 123, 72 * s.accent)
  ),
  fantastyczny: story(
    'night',
    (s) =>
      s.air(248, 156, 141) +
      s.confetti() +
      s.pal('mouse', 'love', 111, 311, 159, { pose: 'cheer', jump: 24 * s.hop }) +
      s.pal('fox', 'proud', 361, 309, 178, { side: -1, pose: 'point' }) +
      s.say('bulb', 235, 85, 159, 309, 165, { scale: 1.16 }) +
      s.item('send', 233, 227 - 31 * s.hop, 106, -7 * s.wave) +
      s.glint(301, 79, 18)
  ),
  pełno: story(
    'sky',
    (s) =>
      s.item('bag', 239, 197, 269) +
      s.repeat(5, (i) =>
        s.item('page', 144 + 46 * i, 124 - 35 * (i % 2) + 8 * s.bob, 95, -30 + i * 14)
      ) +
      s.raised('M133 142H341L352 290Q356 312 331 312H147Q120 312 125 288Z', 'coral', 7) +
      s.item('star', 235, 232, 96) +
      s.item('page', 382, 248, 123, 37 + 8 * s.wave)
  ),
  napięcie: story(
    'dusk',
    (s) =>
      s.both((i) =>
        s.at(
          238 + 157 * i,
          184,
          s.box(0, 124, 80, 150, 10, 'navy') +
            s.raised(s.pill(0, 0, 91, 149, 33), 'orange', 7) +
            s.repeat(3, (j) => s.line(s.d`M-29 ${j * 22 - 35}h43`, trim, 5)),
          { angle: -i * 8 }
        )
      ) +
      s.line(s.d`M95 194Q240 ${263 - 88 * s.accent} 385 194`, 'wine', 13) +
      s.item('bolt', 236, 139, 145, 6 * s.ring)
  ),
  bateria: story(
    'mint',
    (s) =>
      s.shadow(221, 296, 156) +
      s.at(
        210,
        170,
        s.box(0, -108, 52, 36, 7, 'steel') +
          s.raised(s.pill(0, 5, 147, 211, 12), 'navy', 8) +
          s.box(0, -70, 147, 63, 10, 'orange') +
          s.line('M-20-70H20M0-90V-50', bone, 10) +
          s.line('M-21 77H21', bone, 10) +
          s.item('bolt', 0, 22, 101 + 8 * s.bob),
        { angle: 17 }
      ) +
      s.item('remote', 357, 213, 180, 16)
  ),
  psychiczny: story(
    'mint',
    (s) =>
      s.line('M38 288H439', 'teal', 29) +
      s.pal('bear', 'relief', 151, 295, 181, { pose: 'heart', head: 4 * s.wave }) +
      s.say(brain(s, 0, 0, 98), 259, 83, 182, 214, 155, { think: true }) +
      s.item('plant', 361, 214, 177, 6 * s.wave) +
      s.glint(334, 96, 20)
  ),
  nabrać: story(
    'rose',
    (s) =>
      s.pal('fox', 'skeptic', 120, 316, 177, { pose: 'chest', head: 8 * s.wave }) +
      s.say('no', 159, 85, 136, 135, 161) +
      s.raised(s.pill(345, 164, 188, 216, 12), 'paper', 7) +
      s.item('shoe', 335, 189, 159, -9) +
      s.item('price', 364, 101, 135, 8 * s.ring) +
      s.item('coins', 314, 268, 98)
  ),
  krowa: story('sky', cow),
  rozum: story(
    'mint',
    (s) =>
      s.pal('cat', 'puzzled', 235, 296, 156, { pose: 'think', look: s.wave, head: 8 * s.wave }) +
      s.say('heart', 102, 101, 138, 153, 190, { think: true, scale: 1 + 0.12 * s.bob }) +
      s.say(brain(s, 0, 0, 98), 362, 90, 189, 313, 178, { think: true }) +
      s.table(258) +
      s.both((i) => s.item('shoe', 198 + 53 * i, 274 - 6 * i, 108, -12 * i, { flip: i === 1 })) +
      s.item('wallet', 358, 265, 121, -8 * s.wave)
  ),
  oprzeć: story(
    'peach',
    (s) =>
      s.raised(s.pill(357, 187, 116, 258, 8), 'coral', 9) +
      s.repeat(5, (i) => s.line(s.d`M314 ${79 + 48 * i}H416`, 'cream', 6)) +
      s.at(
        127,
        302,
        s.both((i) => s.box(i * 38, -134, 15, 268, 5, 'wood')) +
          s.repeat(7, (i) => s.box(0, -20 - 37 * i, 74, 13, 3, 'orange')),
        { angle: 10 + 22 * s.accent }
      )
  ),
  płonąć: story(
    'night',
    (s) =>
      s.raised(s.pill(221, 163, 320, 252, 11), 'wood', 8) +
      s.repeat(3, (i) => s.line(s.d`M62 ${85 + 73 * i}H380`, '#9b5030', 6)) +
      s.box(217, 180, 244, 198, 13, 'navy') +
      s.raised(s.pill(222, 50, 365, 31, 9), 'cream', 7) +
      s.raised(s.pill(221, 287, 374, 27, 9), 'wood', 6) +
      s.air(214, 192, 137) +
      s.line('M122 260L298 235M124 237L297 264', 'wood', 19) +
      s.repeat(3, (i) =>
        s.item(
          'fire',
          149 + 57 * i,
          211 - 53 * (i % 2),
          113 + 52 * (i % 2) + 9 * s.swing(s.t, 4, 0.23 * i),
          6 * s.wave
        )
      ) +
      s.repeat(5, (i) => {
        const f = (2 * s.t + 0.23 * i) % 1;
        return s.oval(135 + 36 * i, 149 - 64 * f, 4, 6, 'gold', s.hold(f, 0, 0.18, 0.74, 1));
      }) +
      s.oval(362, 305, 96, 31, 'teal') +
      s.oval(378, 278, 60, 31, 'orange') +
      s.line(s.d`M406 279Q457 ${289 + 8 * s.wave} 442 252`, 'orange', 16) +
      s.portrait('cat', 'sleep', 332, 259, 100, { angle: -8 + 3 * s.bob }) +
      s.zzz(395, 217, s.t, { size: 21 })
  ),
  samochodowy: story(
    'lilac',
    (s) =>
      s.item('car', 217, 194, 327, 2 * s.ring) +
      s.item('key', 371, 253, 137, 8 * s.wave) +
      s.burst(222, 133, 91, s.span(s.t, 0.21, 0.76), {
        from: -0.21,
        to: 0.21,
        count: 5,
        tone: 'coral',
      })
  ),
  stres: story(
    'rose',
    (s) =>
      s.pal('mouse', 'worry', 190 + 4 * s.swing(s.t, 12), 325, 201, { pose: 'shy' }) +
      s.item('alarm', 342, 95, 119) +
      s.item('poll', 335, 234, 138, 7 * s.wave) +
      s.item('bolt', 112, 83, 81, -9) +
      s.item('drop', 118, 182, 47, 8)
  ),
  ogarnąć: story(
    'mint',
    (s) =>
      s.pal('bear', 'proud', 190, 279, 179, { pose: 'show', jump: 13 * s.hop }) +
      s.table(259) +
      s.item('pot', 356, 229, 182, -4 * s.ring, { hot: false }) +
      s.repeat(3, (i) =>
        s.item('plate', 128 + 67 * i * (1 - s.accent), 291 - i * 23, 128, -13 * i * (1 - s.accent))
      ) +
      s.say('yes', 296, 78, 143, 242, 159) +
      s.glint(99, 197, 18)
  ),
  konstytucja: story('butter', ballot),
  romans: story(
    'rose',
    (s) =>
      s.pal('fox', 'love', 110 + 40 * s.accent, 319, 166, { pose: 'heart', lean: 7 }) +
      s.pal('pup', 'shy', 371 - 32 * s.accent, 322, 164, { pose: 'chest', side: -1, lean: -7 }) +
      s.item('letter', 240, 95, 143, 6 * s.wave) +
      s.item('heart', 242, 219, 73 + 6 * s.bob)
  ),
  masło: story(
    'sky',
    (s) =>
      s.table(236) +
      s.item('plate', 221, 215, 288) +
      s.item('butter', 233, 194, 249, -4) +
      s.at(
        344 + 25 * s.wave,
        97,
        s.raised('M-169-10H16V15H-143Q-172 14-169-10Z', 'steel', 4) +
          s.box(30, 2, 114, 37, 12, 'wood'),
        { angle: -13 }
      ) +
      s.glint(159, 178)
  ),
  wyznaczyć: story(
    'mint',
    (s) =>
      s.shadow(211, 300, 161) +
      s.item('planner', 209, 171, 278, -6) +
      s.item('tack', 264, 95 + 53 * s.accent, 138, 6 * s.ring) +
      s.item('clock', 367, 228, 121, 6, { hour: 5 })
  ),
  protest: story(
    'sky',
    (s) =>
      s.repeat(3, (i) =>
        s.pal(['panda', 'fox', 'pup'][i], 'grumpy', 102 + i * 139, 314, 139, {
          pose: 'cheer',
          phase: 0.17 * i,
        })
      ) +
      s.line('M160 264V93M333 255V97', 'wood', 8) +
      s.raised(s.pill(240, 110, 285, 107, 14), 'paper', 7) +
      s.item('alarm', 240, 112, 89, 6 * s.ring) +
      s.item('forbid', 240, 109, 91)
  ),
  znajomość: story(
    'sky',
    (s) =>
      s.door(130, 303, 255, { open: 0.89 }) +
      s.at(130, 206, person(s, s.t, 'woman', 'talk'), { scale: 0.91 }) +
      s.at(351, 200, person(s, s.t, 'mother', 'point', 0.17), { scale: 1.04, sx: -1 }) +
      s.item('salt', 194 + 78 * s.accent, 227, 87, 7 * s.wave) +
      s.say('heart', 252, 76, 125, 304, 137, { scale: 1 + 0.12 * s.bob })
  ),
  widoczny: story(
    'butter',
    (s) =>
      s.item('shirt', 231, 179, 267, 0, { tone: 'paper', jacket: true }) +
      s.path(s.scallop(278, 168, 31, 9), 'wine') +
      s.oval(307, 204, 8, 9, 'wine') +
      s.item('eye', 111, 105, 143, 6 * s.wave) +
      s.arrow(147, 131, 233, 163, { width: 9, grow: s.accent })
  ),
  płaca: story(
    'mint',
    (s) =>
      s.pal('panda', 'glad', 116, 314, 173, { pose: 'wave', jump: 9 * s.hop }) +
      s.item('case', 193, 263, 116, -7) +
      s.item('calendar', 142, 78, 119, -8, { day: 10 }) +
      s.item('cash', 344, 174 - 76 * s.accent, 181, 5) +
      s.item('envelope', 344, 215, 212, 5)
  ),
  runda: story(
    'lilac',
    (s) =>
      s.oval(239, 185, 155, 151, 'wood') +
      s.oval(239, 175, 155, 151, 'paper') +
      s.item('dice', 238, 174, 142, 36 * s.bob) +
      s.both((i) =>
        s.at(
          239,
          179,
          s.arrow(-124, 1, 118, -48, {
            width: 11,
            bend: 172,
            tone: i > 0 ? 'teal' : 'coral',
            grow: 0.45 + 0.55 * s.accent,
          }),
          { angle: i < 0 ? 180 : 0 }
        )
      ) +
      s.hand(336, 239 + 16 * s.bob, 139, { pose: 'grab', angle: -56, whose: 'rudek' })
  ),
  mistrzostwa: story(
    'sky',
    (s) =>
      s.confetti() +
      s.item('globe', 234, 140, 196, 4 * s.wave) +
      s.set('cupWin', 225, 321, 209, { rise: 23 * s.hop }) +
      s.item('ball', 365, 263, 112, 89 * s.accent) +
      s.item('medal', 89, 188, 109, 8 * s.wave)
  ),
  odgrywać: story(
    'peach',
    (s) =>
      s.path('M0 0H147Q136 138 38 339H0ZM480 0H339Q355 171 441 339H480Z', 'red') +
      s.path('M0 0Q82 109 155 18Q240 105 325 18Q402 108 480 0Z', 'wine') +
      s.raised(s.pill(240, 321, 505, 55, 14), 'wood', 6) +
      s.shadow(237, 299, 139) +
      s.at(
        237,
        287 - 13 * s.hop,
        s.pal('dog', 'talk', 0, 0, 211, { pose: 'cheer', shadow: false }) +
          s.item('alarm', 0, -40, 112, 3 * s.ring),
        { angle: 3 * s.wave }
      ) +
      s.note(379, 151 + 12 * s.bob, 25, 'plum', true) +
      s.glint(117, 134, 25)
  ),
  wojownik: story(
    'sky',
    (s) =>
      s.at(216, 191, person(s, s.t, 'boy', 'hold'), { scale: 1.26 }) +
      s.raised('M110 100L177 57L248 58L320 100L300 118H132Z', 'paper', 7) +
      s.path('M110 100L178 57L207 100Z', 'steel') +
      s.item('shield', 125, 249, 153, -8) +
      s.item('sword', 357, 179, 187, 6 + 13 * s.bob)
  ),
  przystojny: story(
    'rose',
    (s) =>
      s.at(222, 181, person(s, s.t, 'chief', 'smile'), { scale: 1.39 }) +
      s.path('M196 181L221 191L245 181V212L221 201L196 212Z', 'coral') +
      s.stars(213, 173, 147) +
      s.item('heart', 380, 140 - 21 * s.hop, 105, 9 * s.wave)
  ),
  rakieta: story(
    'night',
    (s) =>
      s.at(
        151,
        187,
        s.line('M0 16V125', 'teal', 23) +
          s.line('M0 71V131', 'wood', 25) +
          s.oval(0, -49, 66, 79, 'steel') +
          s.oval(0, -49, 58, 70, 'navy') +
          s.repeat(7, (i) => {
            const n = i - 3;
            const half = Math.sqrt(1 - (n * 0.25) ** 2);
            return s.line(
              s.d`M${n * 14} ${-49 - half * 67}v${half * 134}M${-half * 56} ${-49 + n * 16}h${half * 112}`,
              'paper',
              2.4
            );
          }),
        { angle: 23 + 9 * s.bob }
      ) +
      s.oval(245, 124 - 58 * s.hop, 28, 28, 'gold') +
      s.line(s.d`M228 ${104 - 58 * s.hop}q31 10 29 44`, 'paper', 4) +
      s.at(
        350,
        193 - 36 * s.hop,
        s.item('fire', 0, 107, 79 + 12 * s.bob, 180) +
          s.raised('M-28 4L-61 36V76L0 56L61 76V36L28 4Z', 'red', 6) +
          s.raised('M0-94Q-56-50-31 60H31Q56-51 0-94Z', 'paper', 5) +
          s.path('M0-94Q-26-74-32-37H32Q25-72 0-94Z', 'coral') +
          s.oval(0, -4, 24, 24, 'navy') +
          s.oval(0, -4, 17, 17, 'sky') +
          s.oval(-5, -9, 6, 6, bone),
        { angle: 16 }
      )
  ),
  obrazek: story(
    'mint',
    (s) =>
      s.item('openBook', 236, 191, 379, -3) +
      s.at(
        324,
        168,
        s.raised(s.pill(0, 0, 123, 128, 7), 'sky', 4) +
          s.line('M0-42V39', 'steel', 26) +
          s.repeat(4, (i) => s.line(s.d`M-12 ${3 + i * 11}l25-9`, 'navy', 4)) +
          s.oval(0, -23, 34, 32, 'steel') +
          s.item('smile', 0, -24, 52, 7 * s.wave),
        { angle: -4 }
      )
  ),
  brzydki: story(
    'lilac',
    (s) =>
      s.item('jacket', 245, 176, 279, 5 * s.wave) +
      s.repeat(5, (i) => s.oval(193, 129 + 34 * i, 15, 12, ['plum', 'leaf'][i % 2])) +
      s.repeat(3, (i) => s.item(['fish', 'bolt', 'snow'][i], 296, 138 + i * 54, 61)) +
      s.item('sad', 392, 250, 104, 4 * s.wave)
  ),
  płuco: story('sky', (s) => {
    const breathe = 1 + 0.031 * s.swing(s.t, 2);
    return (
      s.shadow(241, 317, 173) +
      s.line('M241 48V144', 'steel', 37) +
      s.repeat(5, (i) => s.line(s.d`M227 ${54 + i * 18}h28`, '#f5f8fe', 5)) +
      s.both((i) =>
        s.at(
          241,
          149,
          s.raised(
            i < 0
              ? 'M-27-48C-63-78-122-1-136 83Q-155 183-48 141Q-7 125-14 80Q-29 23-19-13Z'
              : 'M-25-48C-62-78-125 2-134 86Q-150 183-46 141Q-9 124-27 92Q-46 67-28 39Q-7 4-25-48Z',
            'pink',
            8,
            '#bc5d6e'
          ) +
            s.line('M-65-25Q-99 4-108 45', bone, 8, 0.8) +
            s.line('M-3-7Q-34 7-63 49M-63 49L-96 61M-63 49L-74 99', '#b75463', 11, 0.63) +
            s.line('M-3-10Q-34 4-66 47M-66 47L-96 59M-66 47L-76 97', '#f9d1c5', 8),
          { sx: -i * breathe, sy: breathe }
        )
      ) +
      s.both((i) =>
        s.arrow(241 + i * 153, 196, 241 + i * (179 + 14 * s.bob), 196, { tone: 'blue', width: 7 })
      )
    );
  }),
  lodówka: story('butter', (s) => {
    const door = 1 - 1.6 * s.accent;
    return (
      s.shadow(252, 311, 159) +
      s.item('fridge', 267, 173, 277) +
      s.box(266, 222, 162, 149, 10, 'paper') +
      s.line('M188 224H344', 'sky', 8) +
      s.item('milk', 225, 186, 72) +
      s.item('cheese', 302, 197, 72) +
      s.item('apple', 281, 257, 72) +
      s.at(184, 221, s.box(82, 0, 165, 153, 9, 'teal') + s.box(141, -25, 13, 72, 5, 'paper'), {
        sx: door,
      }) +
      s.glint(337, 202, 18)
    );
  }),
  lew: story(
    'butter',
    (s) =>
      s.oval(241, 294, 194, 26, '#d7af5f', 0.58) +
      s.shadow(246, 297, 183) +
      s.line(s.d`M374 235Q445 258 435 ${175 + 16 * s.wave}`, '#b06028', 16) +
      s.at(435, 171 + 16 * s.wave, s.path('M0 20Q-31 13-21-26Q9-26 13 3Q9 20 0 20Z', 'wood'), {
        angle: 18 * s.wave,
      }) +
      s.oval(302, 234, 98, 63 + 4 * s.bob, '#b4602e') +
      s.oval(299, 230, 97, 62 + 4 * s.bob, 'orange') +
      s.oval(339, 256, 43, 38, 'gold') +
      s.oval(310, 287, 50, 17, 'gold') +
      s.at(
        161,
        175,
        s.raised(s.scallop(0, 0, 125, 14), 'wood', 9, '#8e411e') +
          s.path(s.scallop(0, 0, 107, 11), 'orange') +
          s.both(
            (i) => s.oval(i * 66, -68, 27, 27, 'gold') + s.oval(i * 67, -68, 17, 17, '#d47437')
          ) +
          s.oval(0, 0, 87, 83, 'gold') +
          s.both((i) => s.at(i * 36, 0, s.line('M-16-2Q0 14 16-2', carbon, 8))) +
          s.oval(0, 36, 48, 33, 'cream') +
          s.path('M-16 19Q0 12 16 19Q14 36 0 36Q-12 36-16 19Z', carbon) +
          s.line('M0 36V44M-16 49Q0 59 16 49', carbon, 5),
        { scale: 0.91, angle: -5 + 3 * s.wave, sy: 1 + 0.018 * s.bob }
      ) +
      s.both((i) =>
        s.at(
          157 + i * 52,
          289,
          s.oval(0, 4, 36, 19, '#9b4825') +
            s.oval(0, 0, 36, 19, 'gold') +
            s.line('M-10 14v-7M6 17v-8', '#c37427', 4)
        )
      ) +
      s.zzz(310, 150, s.t, { size: 31, side: 1 })
  ),
  sekretarz: story(
    'mint',
    (s) =>
      s.at(182, 185, person(s, s.t, 'clerk', 'read'), { scale: 1.35 }) +
      s.table(249) +
      s.item('page', 223, 264, 139, 69) +
      s.item('pen', 241 + 46 * s.wave, 221 + 7 * s.swing(s.t, 6), 118) +
      s.item('laptop', 363, 183, 157, 0, { mark: 'poll' })
  ),
  umożliwić: story(
    'sky',
    (s) =>
      s.raised(s.pill(327, 164, 203, 260, 12), 'navy', 9) +
      s.box(327, 184, 177, 220, 7, 'sky') +
      s.path('M307 62L318 46L329 62ZM337 46H359L348 62Z', 'gold') +
      s.line('M257 226H398M251 277H403', 'steel', 8) +
      s.both((i) =>
        s.box(327 + i * (44 + 31 * s.accent), 184, 86 - 62 * s.accent, 216, 3, 'steel')
      ) +
      s.pal('panda', 'glad', 110 + 131 * s.accent, 317, 161, {
        pose: 'run',
        jump: 9 * Math.abs(s.bob),
      }) +
      s.both((i) => s.item('bag', 110 + 131 * s.accent + 56 * i, 269, 93, i * 7 * s.wave)) +
      s.item('tick', 123, 97, 104, -4 * s.wave)
  ),
  skrót: story(
    'mint',
    (s) =>
      s.line('M76 286H391V91', 'paper', 39) +
      s.line('M76 286L382 100', '#deae68', 27) +
      s.item('house', 393, 88, 121) +
      s.item('tree', 106, 118, 124) +
      s.item('tree', 288, 229, 93) +
      s.pal('fox', 'wink', 90 + 158 * s.accent, 278 - 94 * s.accent, 119, {
        pose: 'run',
        lean: 9,
        jump: 10 * Math.abs(s.bob),
      }) +
      s.arrow(78, 313, 339, 151, { width: 9, tone: 'teal', grow: 0.52 + 0.48 * s.accent })
  ),
  osobowość: story(
    'peach',
    (s) =>
      s.item('sofa', 243, 204, 343) +
      s.pal('cat', 'proud', 219, 288, 179, { shadow: false, pose: 'chest', head: 7 * s.wave }) +
      s.item('crown', 210, 104 - 12 * s.hop, 103, -9) +
      s.item('star', 362, 125, 79, 6 * s.wave)
  ),
  rysunek: story(
    'mint',
    (s) =>
      s.at(
        199,
        180,
        s.raised(s.pill(0, 0, 271, 256, 9), 'paper', 8) +
          s.line(
            'M-66-32Q-55-93 0-74Q60-87 68-32C89 73-88 84-66-32ZM-64-47Q-122-34-91 35L-68-4M66-42Q115-22 96 33L70 6',
            '#ac6234',
            9
          ) +
          s.line('M-27-26v6M26-26v6M-7 1H7M-19 24Q0 40 22 21', carbon, 8) +
          s.line('M-49 61V91M51 61V91', 'wood', 7),
        { angle: -5 }
      ) + s.item('pen', 331 + 27 * s.bob, 192, 185, 13)
  ),
  kopalnia: story(
    'dusk',
    (s) =>
      s.path('M0 278L26 149L92 80L187 52L247 82L332 50L394 97L480 243V360H0Z', 'navy') +
      s.path('M122 295V194A108 108 0 0 1 338 194V295Z', '#201b31') +
      s.line('M122 302V123H347V300M106 119H362', 'wood', 24) +
      s.line('M161 351L201 247M345 351L273 247', 'steel', 13) +
      s.at(
        248 + 20 * s.wave,
        229,
        s.repeat(4, (i) => s.item('rock', -52 + i * 33, -32 - (i % 2) * 14, 61, i * 14)) +
          s.raised('M-87-26H87L60 43H-62Z', 'orange', 6) +
          s.both((i) => s.oval(i * 39, 54, 17, 17, 'navy') + s.oval(i * 39, 54, 8, 8, 'steel'))
      ) +
      s.item('lamp', 228, 136, 68)
  ),
  skała: story(
    'sky',
    (s) =>
      s.path('M0 270Q219 215 480 289V360H0Z', 'leaf') +
      s.raised(
        'M43 280L86 191L113 182L131 102L179 50L253 40L311 104L333 165L387 231L405 283Z',
        'steel',
        13,
        '#6a7892'
      ) +
      s.path('M253 40L232 130L258 196L229 285H405L387 231L333 165L311 104Z', '#74859e') +
      s.path('M179 50L131 102L113 182L155 162L217 76L253 40Z', '#fffcf0', 0.72) +
      s.line('M155 161L181 194L157 222M314 111L288 153L314 206L283 255', '#67768b', 7) +
      s.item('tree', 407, 221, 115, 5 * s.wave)
  ),
  lunch: story(
    'peach',
    (s) =>
      s.item('laptop', 261, 147, 224, 0, { mark: 'poll' }) +
      s.table(221) +
      s.item('sandwich', 173, 248, 172) +
      s.item('coffee', 357, 256, 134) +
      s.item('clock', 86, 100, 111, 0, { hour: 12, minute: 12 * s.accent })
  ),
  uszkodzenie: story(
    'rose',
    (s) =>
      s.shadow(231, 302, 159) +
      s.at(
        231,
        179 - 30 * s.hop,
        s.item('box', 0, 0, 261, -6) +
          s.path('M8 12L47 23L14 41L27 64L-9 77L-46 48L-17 29L-48 13Z', '#6e3421') +
          s.line('M-39 12L-79-13L-98 5M15 41L53 64L67 51M-10 81L-48 97', '#aa582a', 6),
        { angle: -4 * s.ring }
      ) +
      s.item('surprise', 397, 130, 113, 8 * s.ring) +
      s.puff(111, 291, 39, s.span(s.t, 0.44, 0.68))
  ),
  chemiczny: story(
    'lilac',
    (s) =>
      s.shadow(195, 309, 146) +
      s.raised(
        'M153 56H231V158L309 274Q319 300 288 300H96Q66 300 80 275L153 158Z',
        'paper',
        9,
        '#8895b6'
      ) +
      s.path('M141 198Q184 215 244 198L295 274Q299 290 278 290H104Q83 290 93 274Z', 'teal') +
      s.box(192, 59, 103, 23, 11, 'steel') +
      s.repeat(4, (i) => {
        const f = (s.t + i * 0.25) % 1;
        return s.oval(
          191 + 17 * s.swing(f, 1, i * 0.21),
          253 - 115 * f,
          8 + i,
          9 + i,
          'sky',
          s.hold(f, 0, 0.16, 0.75, 1)
        );
      }) +
      s.line('M353 175L396 127L437 178L365 230L353 175', 'navy', 8) +
      s.repeat(4, (i) =>
        s.oval(
          [353, 396, 437, 365][i],
          [175, 127, 178, 230][i],
          18,
          18,
          ['orange', 'blue', 'teal', 'coral'][i]
        )
      )
  ),
  rozpoczęcie: story(
    'mint',
    (s) =>
      s.path('M0 209Q262 172 480 211V360H0Z', '#7dc88e') +
      s.item('block', 242, 128, 197) +
      s.path('M140 47L239 15L346 47Z', 'coral') +
      s.item('clock', 242, 57, 79, 0, { hour: 9 }) +
      s.path('M206 216H273L320 360H152Z', 'cream') +
      s.pal('rabbit', 'delight', 110, 309, 144, { pose: 'wave', jump: 13 * s.hop }) +
      s.pal('mouse', 'smile', 372, 312, 137, { pose: 'cheer', phase: 0.19 }) +
      s.line(
        s.d`M0 272L${239 - 42 * s.accent} ${255 + 31 * s.accent}M${242 + 42 * s.accent} ${255 + 31 * s.accent}L480 272`,
        'red',
        16
      ) +
      s.at(
        240,
        260,
        s.both((i) =>
          s.at(0, 0, s.line('M0-49V43', 'navy', 9) + s.line(s.disc(0, 57, 15), 'navy', 8), {
            angle: i * (37 - 23 * s.accent),
          })
        ) + s.oval(0, 0, 8, 8, 'gold'),
        { scale: 0.91 }
      ) +
      s.confetti()
  ),
  'zorientować się': story(
    'butter',
    (s) =>
      s.at(111, 206, person(s, s.t, 'chief', 'wow'), { scale: 1.04 }) +
      s.at(
        330,
        183,
        s.raised('M-42-78Q0-47 42-78L103-35L81 8L61-4V97H-61V-4L-81 8L-103-35Z', 'teal', 8) +
          s.line('M-44-78Q0-34 44-78', 'paper', 8) +
          s.both((i) =>
            s.at(
              0,
              0,
              s.repeat(10, (j) => s.line(s.d`M50 ${-5 + 10 * j}v3`, 'cream', 4)),
              { sx: i }
            )
          ) +
          s.box(0, -39, 41, 46, 3, 'paper') +
          s.line('M-12-47H12M-12-35H5', 'steel', 5),
        { angle: -6 * s.wave }
      ) +
      s.item('bulb', 204, 72, 109, 7 * s.ring) +
      s.glint(330, 123, 18)
  ),

  negatywny: story(
    'sky',
    (s) =>
      s.item('office', 122, 155, 167) +
      s.item('page', 303, 151, 154, -7) +
      s.item('envelope', 309, 224, 235, -7) +
      s.oval(316, 123, 53, 53, 'red') +
      s.line('M284 124H348', 'paper', 16) +
      s.pal('mouse', 'sad', 140, 322, 111, { head: 9 * s.wave })
  ),
  romantyczny: story(
    'night',
    (s) =>
      s.table(253) +
      s.air(240, 128, 168) +
      s.item('candle', 240, 182, 152) +
      s.item('heart', 241, 66 - 9 * s.hop, 72 + 7 * s.bob) +
      s.both(
        (i) =>
          s.item('plate', 240 + i * 116, 275, 138) +
          s.item('cake', 240 + i * 114, 241, 92, 6 * i * s.wave)
      )
  ),
  zabezpieczenie: story(
    'lilac',
    (s) =>
      s.pal('cat', 'skeptic', 88, 287, 156, { pose: 'point', lean: 7 * s.accent }) +
      s.table(266) +
      s.item('birthday', 341, 184, 225) +
      s.item('shield', 231 - 12 * s.accent, 218, 141, -5 * s.bob) +
      s.item('lock', 339, 224, 87, 7 * s.ring) +
      s.glint(202, 141, 16)
  ),
  szósty: story(
    'mint',
    (s) =>
      s.raised(s.pill(187, 179, 187, 282, 9), 'cream', 9) +
      s.box(187, 38, 207, 18, 8, 'navy') +
      s.repeat(6, (i) =>
        s.at(
          187,
          66 + 43 * i,
          s.repeat(3, (j) => s.box(-54 + j * 54, 0, 42, 30, 4, i === 0 ? 'gold' : 'blue'))
        )
      ) +
      s.write('6', 372, 117, 131, 'teal') +
      s.arrow(365, 213, 284, 64, { bend: 91, width: 10, grow: 0.56 + 0.44 * s.accent })
  ),
  majątek: story(
    'butter',
    (s) =>
      s.item('house', 180, 153, 227) +
      s.repeat(3, (i) => s.item('cash', 328, 91 + 32 * i, 141, -4 + i * 8)) +
      s.repeat(4, (i) => s.item('coins', 92 + 91 * i, 267 + 8 * Math.sin(i), 113)) +
      s.glint(133, 222) +
      s.glint(315, 211, 14, 0.2)
  ),
  ciągły: story(
    'lilac',
    (s) =>
      s.pal('bear', 'mad', 115, 310, 171, { pose: 'shy', head: 6 * s.ring }) +
      s.item('phone', 345, 196, 226, 5, { mark: 'receiver', ring: true }) +
      s.repeat(3, (i) => {
        const f = (s.t + i / 3) % 1;
        return s.item(
          'receiver',
          238 - 182 * f,
          103 - 45 * Math.sin(f * Math.PI),
          64 + 17 * f,
          15 * s.swing(f),
          { opacity: s.hold(f, 0, 0.14, 0.83, 1) }
        );
      })
  ),
  biurko: story(
    'peach',
    (s) =>
      s.shadow(241, 317, 209) +
      s.line('M83 171V309M389 171V309', 'wood', 22) +
      s.raised(s.pill(333, 235, 127, 132, 7), 'wood', 6) +
      s.repeat(
        3,
        (i) =>
          s.box(327, 193 + i * 39, 107, 33, 5, 'cream') +
          s.line(s.d`M311 ${193 + i * 39}h28`, 'navy', 6)
      ) +
      s.raised(s.pill(239, 157, 382, 24, 9), 'wood', 7) +
      s.item('lamp', 125, 89, 113, -4 * s.wave) +
      s.item('laptop', 253, 102, 112, 0, { mark: 'page' }) +
      s.item('plant', 361, 102, 91, 5 * s.wave)
  ),
  obrzydliwy: story(
    'mint',
    (s) =>
      s.pal('dog', 'cry', 124, 314, 178, { pose: 'shy', head: -11 * s.accent }) +
      s.table(264) +
      s.item('bottle', 357, 213, 189, 0, { tone: 'leaf' }) +
      s.box(357, 238, 93, 57, 4, 'paper') +
      s.item('plus', 357, 237, 53) +
      s.at(
        299 - 28 * s.accent,
        188,
        s.item('spoon', 0, 0, 133, -126) + s.oval(-29, 0, 16, 10, '#775438'),
        { angle: 7 * s.bob }
      ) +
      s.steam(270 - 28 * s.accent, 179, s.t, { size: 56, tone: '#468758' }) +
      s.item('no', 131, 78, 97 * s.accent)
  ),
  pierścień: story(
    'lilac',
    (s) =>
      s.shadow(237, 302, 133) +
      s.at(
        233,
        194,
        s.line(s.disc(0, 20, 85), 'orange', 33) +
          s.line(s.disc(-5, 15, 84), 'gold', 24) +
          s.path('M-65-84L-39-121H43L67-83L0-27Z', 'plum') +
          s.path('M-65-84L-39-121H43L67-83Z', 'sky') +
          s.path('M-23-84L0-121L23-84L0-27Z', '#e7c8ff') +
          s.line('M-48-92l14-17', bone, 7) +
          s.glint(43, -105, 28),
        { angle: -9 + 5 * s.wave }
      )
  ),
  ślepy: story(
    'sky',
    (s) =>
      s.path('M38 360L159 134H321L447 360Z', 'navy') +
      s.line('M239 153V183M239 215V250M239 284V337', 'cream', 10) +
      s.box(239, 137, 311, 39, 7, 'red') +
      s.repeat(5, (i) => s.at(116 + 59 * i, 137, s.box(0, 0, 26, 39, 2, 'paper'), { angle: 21 })) +
      s.item('stop', 232, 82, 99) +
      s.item('car', 152 + 59 * s.accent, 258, 166, -4 * s.ring)
  ),
  nagi: story(
    'night',
    (s) =>
      s.box(83, 189, 121, 238, 7, '#393c63') +
      s.box(81, 185, 88, 209, 5, '#272e4e') +
      s.oval(106, 202, 8, 8, 'gold') +
      s.box(394, 185, 115, 117, 6, '#dbc7ab') +
      s.box(394, 185, 95, 98, 4, '#596084') +
      s.item('pine', 395, 182, 79) +
      s.line('M238 0V119', 'navy', 13) +
      s.air(236, 161, 205) +
      s.item('bulb', 238, 176, 213, 180 + 3 * s.wave) +
      s.both((i) =>
        s.at(237, 77, s.path('M0 0Q57-41 56-3Q68 39 0 0Z', 'coral'), { sx: i, scale: s.accent })
      ) +
      s.oval(237, 77, 13 * s.accent, 15 * s.accent, 'red') +
      s.glint(173, 171, 24)
  ),
  życiowy: story(
    'butter',
    (s) =>
      s.item('door', 314, 172, 278) +
      s.air(311, 177, 157) +
      s.item('cupWin', 318, 172, 141, 5 * s.wave) +
      s.at(130 + 45 * s.accent, 225, person(s, s.t, 'woman', 'walk'), { scale: 0.93 }) +
      s.glint(343, 95)
  ),
  operacyjny: story(
    'sky',
    (s) =>
      s.shadow(232, 311, 192) +
      s.item('laptop', 232, 190, 351, 0, { mark: 'robot' }) +
      s.line('M140 230H326', 'steel', 12) +
      s.line(s.d`M140 230h${1 + 180 * s.accent}`, 'teal', 12) +
      s.item('tick', 384, 101, 96 * s.late)
  ),
  odkrycie: story(
    'peach',
    (s) =>
      s.pal('panda', 'amazed', 112, 285, 175, { pose: 'point', head: 5 * s.ring }) +
      s.say('bulb', 142, 79, 141, 143, 158) +
      s.table(252) +
      s.line('M373 139Q461 107 411 221L381 223', 'navy', 20) +
      s.path('M286 137L236 111L264 187L295 210Z', 'teal') +
      s.raised(
        'M276 140Q281 115 308 115H354Q382 115 385 143L401 233Q403 258 380 259H280Q250 259 257 234Z',
        'teal',
        7
      ) +
      s.raised(s.pill(329, 112, 111, 20, 10), 'navy', 7) +
      s.box(327, 97, 36, 19, 9, 'navy') +
      s.line('M283 196L290 145', 'paper', 8, 0.72) +
      s.raised(s.pill(331, 261, 159, 24, 10), 'navy', 6) +
      s.oval(329, 261, 8, 8, 'red', s.accent) +
      s.at(388, 222, s.box(18, 0, 41, 16, 7, 'coral'), { angle: -20 + 31 * s.accent }) +
      s.at(0, 0, s.steam(250, 103, s.t, { size: 43 }), { opacity: s.accent }) +
      s.glint(394, 90, 18)
  ),
  komputerowy: story(
    'lilac',
    (s) =>
      s.shadow(233, 303, 207) +
      s.line('M179 175V239M121 239H238', 'navy', 20) +
      s.raised(s.pill(182, 140, 246, 160, 14), 'navy', 9) +
      s.box(182, 136, 219, 133, 4, 'sky') +
      s.item('robot', 182, 136, 119, 4 * s.bob) +
      s.raised(s.pill(371, 172, 92, 203, 12), 'navy', 8) +
      s.oval(371, 138, 21, 21, 'teal') +
      s.oval(371, 138, 13, 13, 'navy') +
      s.oval(371, 212, 7, 7, 'gold') +
      s.raised(s.pill(176, 279, 226, 47, 9), 'steel', 5) +
      s.repeat(20, (i) =>
        s.box(
          87 + (i % 10) * 20,
          270 + 17 * Math.floor(i / 10),
          15,
          11,
          2,
          i === 5 && s.accent > 0.42 ? 'teal' : 'navy'
        )
      ) +
      s.oval(335, 288, 24, 32, 'steel') +
      s.line('M335 262v14', 'navy', 5)
  ),
  blog: story(
    'mint',
    (s) =>
      s.raised(s.pill(216, 171, 317, 242, 21), 'paper', 8) +
      s.box(216, 73, 314, 45, 11, 'teal') +
      s.repeat(3, (i) => s.oval(83 + i * 20, 71, 6, 6, ['coral', 'gold', 'paper'][i])) +
      s.box(146, 157, 132, 95, 9, 'sky') +
      s.item('soup', 145, 161, 113) +
      s.line('M234 128H337M234 154H326M234 181H298M89 231H287M89 254H261', '#788fae', 10) +
      s.item('pen', 356 + 15 * s.wave, 203, 166, -7)
  ),
  fotografia: story(
    'butter',
    (s) =>
      s.at(
        175,
        171,
        s.raised(s.pill(0, 0, 215, 253, 5), 'paper', 6) +
          s.box(0, -14, 190, 192, 3, 'sky') +
          s.at(0, -14, person(s, s.t, 'gran', 'smile'), { scale: 0.82 }),
        { angle: -8 }
      ) +
      s.item('camera', 333, 221, 173, 9) +
      s.glint(403, 165)
  ),
  ojczyzna: story(
    'sky',
    (s) =>
      s.path('M0 215Q147 166 271 215T480 203V360H0Z', 'leaf') +
      s.path('M82 360Q426 251 286 208Q429 228 191 360Z', 'blue') +
      s.item('tree', 103, 162, 132) +
      s.item('house', 229, 158, 161) +
      s.line('M342 49V249', 'wood', 9) +
      s.path(
        s.d`M345 45Q390 ${29 + 9 * s.wave} 449 50V90Q390 ${71 + 9 * s.wave} 345 86Z`,
        'paper'
      ) +
      s.path(
        s.d`M345 86Q390 ${71 + 9 * s.wave} 449 90V130Q390 ${111 + 9 * s.wave} 345 126Z`,
        'red'
      ) +
      s.item('heart', 230, 67, 61 + 7 * s.bob)
  ),
  funt: story(
    'sky',
    (s) =>
      s.shadow(180, 301, 150) +
      money(s, 'M45-37C25-77-35-63-31-23L-24 13Q-18 40-48 54H51M-49 1H19') +
      s.item('coffee', 357, 229, 169) +
      s.glint(111, 100)
  ),
  smutek: story(
    'lilac',
    (s) =>
      s.pal('mouse', 'cry', 141, 282, 209, { pose: 'heart', head: 9 * s.wave }) +
      s.table(261) +
      s.item('broken', 138, 236, 63, -7 * s.wave) +
      s.item('drop', 106, 178 + 43 * s.accent, 32, 6) +
      s.raised(
        'M287 108H400V135Q417 149 417 167V266Q416 289 392 290H292Q269 289 269 268V162Q270 147 287 135Z',
        '#d4e5e9',
        7,
        '#92a7b5'
      ) +
      s.line('M279 111H408M282 128H405', 'steel', 9) +
      s.box(342, 203, 126, 69, 13, 'paper') +
      s.item('apple', 343, 201, 57) +
      s.oval(342, 267, 55, 9, '#af3759', 0.71) +
      s.line('M283 156V192', 'paper', 7) +
      s.at(274, 285, s.raised(s.pill(0, 0, 129, 24, 11), 'coral', 6), { angle: 7 * s.wave })
  ),
  podążać: story(
    'sky',
    (s) =>
      s.raised(s.pill(398, 206, 169, 134, 9), 'cream', 9) +
      s.box(400, 144, 177, 22, 6, 'wood') +
      s.line('M384 163V268M365 181V209M402 181V209', 'wood', 6) +
      s.item('pot', 405, 91, 116) +
      s.pal('pup', 'smile', 100 + 49 * s.accent, 312, 157, {
        pose: 'run',
        jump: 9 * Math.abs(s.bob),
      }) +
      s.at(257 + 54 * s.accent, 207, person(s, s.t, 'father', 'walk')) +
      s.say(s.item('sandwich', 0, 0, 92), 110, 83, 151, 108, 167, { think: true }) +
      s.motion(41 + 47 * s.accent, 269, 41)
  ),
  dokończyć: story(
    'peach',
    (s) =>
      s.pal('bear', 'relief', 137, 263, 211, { pose: 'hug', head: -4 * s.wave }) +
      s.table(248) +
      s.item('plate', 146, 273, 148) +
      s.item('coffee', 152, 236 - 51 * s.accent, 99, -13 * s.accent, { saucer: false }) +
      s.item('poll', 344, 170, 215, 7) +
      s.item('tick', 341, 269, 109 * s.late) +
      s.glint(404, 99, 19)
  ),
  zamówienie: story(
    'mint',
    (s) =>
      s.item('phone', 116, 123, 172, -7, { mark: 'box' }) +
      s.set('truck', 101 + 39 * s.accent, 313, 151, { height: 0.35 }) +
      s.set('box', 342, 302, 236, { height: 0.43 }) +
      s.item('tick', 376, 108, 95 * s.late, 6 * s.wave)
  ),
  chwała: story(
    'night',
    (s) =>
      s.burst(241, 168, 96, s.span(s.t, 0.18, 0.79), { tone: 'gold', count: 14 }) +
      s.air(241, 168, 174) +
      s.item('cupWin', 235, 181, 239, -5 * s.wave) +
      s.stars(231, 154, 147) +
      s.both((i) =>
        s.at(
          240,
          172,
          s.line('M52 127Q160 92 139-22', 'leaf', 6) +
            s.repeat(5, (j) => s.item('leaf', 140 - 3.1 * j * j, -5 + 30 * j, 52, -61 + 18 * j)),
          { sx: i }
        )
      )
  ),
  areszt: story(
    'lilac',
    (s) =>
      s.raised(s.pill(212, 178, 286, 268, 16), 'navy', 9) +
      s.box(212, 178, 260, 239, 8, 'steel') +
      s.at(210, 186, person(s, s.t, 'chief', 'sad'), { scale: 1.04 }) +
      s.repeat(5, (i) => s.line(s.d`M${101 + 55 * i} 48V302`, 'navy', 14)) +
      s.item('lock', 345, 201, 155, 4 * s.ring)
  ),
};
