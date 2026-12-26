import { story } from '../phrases/stage.mjs';
import { bun, plate } from '../everyday/kitchen.mjs';
import { coin } from '../everyday/stage.mjs';
import { pennant, fox, tree, meadow, van, marker, cabin } from './trail.mjs';
import { blanket, pillow } from '../people/medical.mjs';
import { civic } from './public.mjs';

/** The tip writes in the direction in which the mark is revealed. */
function extraLine(s, x, y, tone = 'blue') {
  const f = s.ramp(s.t, 0.12, 0.68);
  return s.at(
    x,
    y,
    s.clip(
      s.d`M-74-21h${1 + 156 * f}v42h${-1 - 156 * f}Z`,
      s.line('M-71 7q19-22 27-6t26 3q11-25 21 4t22-1q12-23 21-1t27-1', tone, 6)
    ) + s.item('pen', -23 + 145 * f, -55 + 6 * s.swing(f, 4), 156, 7 * s.bob),
    { opacity: s.hold(s.t, 0, 0.1, 0.84, 1) }
  );
}

function shift(s, first, second, turn = 0) {
  return (
    s.shadow(234, 307, 180) +
    s.item(first, 114, 213, 181, -7 * s.wave) +
    s.arrow(122, 104, 338, 96, {
      bend: 68,
      width: 12,
      tone: 'plum',
      grow: 0.41 + 0.59 * s.accent,
    }) +
    s.item(second, 358, 201 - 12 * s.hop, 207, turn)
  );
}

function sprinkle(s, careful) {
  return (
    s.table(266) +
    (careful ? s.item('coffee', 156, 206, 176) : s.item('box', 384, 137, 156, -37)) +
    (careful ? s.item('salt', 318, 93, 163, -120 + 7 * s.ring) : '') +
    s.repeat(28, (i) => {
      const u = s.after(s.t * 2, i / 28);
      const x = careful ? 231 - 97 * u : 315 - (69 + (181 * ((i * 11) % 27)) / 27) * u;
      const y = careful ? 136 + 67 * u * u : 114 + 165 * u * u;
      return s.at(
        x + ((i % 4) - 2) * 9,
        y,
        s.box(
          0,
          0,
          careful ? 7 : 22,
          careful ? 7 : 19,
          3,
          careful ? 'paper' : ['blue', 'coral', 'teal', 'gold'][i % 4]
        ),
        { angle: 360 * u, opacity: s.hold(u, 0, 0.17, 0.85, 1) }
      );
    }) +
    (careful
      ? ''
      : s.repeat(12, (i) =>
          s.at(
            54 + i * 27,
            273 + 8 * (i % 3),
            s.box(0, 0, 23, 19, 3, ['blue', 'gold', 'teal'][i % 3]),
            { angle: 27 * i }
          )
        ))
  );
}

function transfer(s, spill) {
  const u = s.accent;
  if (spill)
    return (
      s.table(248) +
      s.oval(254, 273, 139 * u, 29 * u, '#5daffd', 0.67) +
      s.oval(90, 307, 23 * u, 7 * u, '#5daffd') +
      s.oval(112, 238, 15 * u, 5 * u, '#5daffd') +
      s.at(319, 209, s.item('water', 0, -58, 173), { angle: -82 * u }) +
      s.at(124, 76, s.item('surprise', 0, 0, 105), { scale: u })
    );
  return (
    s.table(263) +
    s.item('water', 140, 204, 156) +
    s.at(234, 83, s.item('bottle', 0, 88, 176, 0, { tone: 'blue' }), { angle: -55 - 46 * u }) +
    s.line('M236 86Q169 93 155 190', 'sky', 12, u) +
    s.item('plus', 357, 231, 124, 3 * s.wave)
  );
}

export const pictures = {
  przepisać: story(
    'mint',
    (s) =>
      civic(s, 'doctor', 109, 197, 173, 0, 'show') +
      s.item('page', 318, 179, 262, 9) +
      s.item('plus', 282, 122, 57) +
      s.item('pen', 379, 228, 154, 6 * s.bob) +
      s.item('medicine', 265, 264, 83)
  ),
  dopisać: story(
    'butter',
    (s) =>
      s.item('page', 205, 168, 300) +
      extraLine(s, 201, 245) +
      s.item('plus', 363, 72, 88, 4 * s.wave)
  ),
  wypisać: story(
    'sky',
    (s) =>
      s.item('page', 126, 164, 218, -7) +
      s.line('M62 143h113', 'gold', 10, 0.66) +
      s.arrow(156, 91, 307, 65, { bend: 42, width: 9, tone: 'navy' }) +
      s.raised(s.pill(333, 211, 172, 140, 11), 'paper', 5) +
      extraLine(s, 330, 225)
  ),
  wyrobić: story(
    'peach',
    (s) =>
      s.shadow(233, 299, 151) +
      civic(s, 'passport', 202, 172, 243, -7) +
      civic(s, 'idCard', 309, 229, 169, 8) +
      s.item('tick', 360, 101, 103, -7 * s.bob)
  ),
  dorobić: story(
    'lilac',
    (s) =>
      s.item('film', 292, 143, 239, 3 * s.wave) +
      s.pal('pup', 'glad', 109, 300, 169, { pose: 'wave' }) +
      s.item('cash', 268, 269 - 23 * s.hop, 157, -14) +
      s.item('plus', 400, 213, 80)
  ),
  przerobić: story(
    'butter',
    (s) => shift(s, 'shirt', 'bag', 7) + civic(s, 'scissors', 236, 178, 104, 19 * s.bob)
  ),
  odrobić: story(
    'sky',
    (s) =>
      s.pal('mouse', 'serious', 227, 267, 223, { pose: 'show' }) +
      s.table(236) +
      s.item('openBook', 236, 249, 221, -4) +
      s.item('pen', 322, 212, 117, 6 * s.bob) +
      s.item('tick', 393, 112, 85, 5 * s.wave)
  ),
  podrobić: story(
    'peach',
    (s) =>
      s.both((d) => s.item('photo', 237 + 112 * d, 162, 200, 7 * d)) +
      s.item('lens', 285 + 40 * s.wave, 215, 164) +
      s.item('no', 371, 246, 82)
  ),
  nastawić: story(
    'mint',
    (s) =>
      s.item('alarm', 211, 175, 280, 0, { speed: 2, ring: false }) +
      s.hand(339, 148, 121, { pose: 'grab', angle: -66 + 13 * s.bob, whose: 'rudek' }) +
      s.glint(326, 82)
  ),
  odstawić: story(
    'lilac',
    (s) =>
      s.table(266) +
      s.item('coffee', 218 - 94 * s.accent, 196, 182) +
      s.item('no', 121, 92, 111) +
      s.hand(297 - 94 * s.accent, 221, 133, { pose: 'open', angle: -90, whose: 'szarlotka' })
  ),
  donieść: story(
    'butter',
    (s) =>
      s.table(264) +
      plate(s, 221, 254, 182) +
      bun(s, 141, 222, 0.57) +
      bun(s, 291, 222, 0.57) +
      bun(s, 224, 69 + 98 * s.accent, 0.54, 4 * s.bob) +
      s.arrow(337, 64, 337, 151, { tone: 'teal', width: 10 })
  ),
  unieść: story(
    'sky',
    (s) =>
      s.shadow(219, 307, 139) +
      s.item('bag', 228, 233 - 72 * s.accent, 191, 4 * s.wave) +
      s.hand(226, 162 - 72 * s.accent, 124, { angle: 154, pose: 'grab', whose: 'dzejson' }) +
      s.arrow(395, 250, 395, 93, { tone: 'pine', width: 13 })
  ),
  dołożyć: story(
    'mint',
    (s) =>
      s.table(281) +
      s.item('gift', 181, 188, 234) +
      civic(s, 'receipt', 309 + 54 * (1 - s.accent), 157 + 59 * s.accent, 126, 17) +
      s.item('plus', 351, 68, 71, 7 * s.bob)
  ),
  nałożyć: story(
    'night',
    (s) =>
      s.moon(403, 62, 32) +
      s.oval(190, 182, 154, 166, 'wood') +
      s.oval(190, 182, 144, 157, 'sky') +
      s.box(190, 291, 155, 113, 55, 'plum') +
      s.portrait('cat', 'joy', 190, 181, 224) +
      s.oval(129, 201, 20, 11, 'paper') +
      s.oval(242, 204, 9 + 14 * s.accent, 12, 'paper') +
      s.hand(255 + 82 * (1 - s.accent), 198, 121, { angle: -62, whose: 'szarlotka' }) +
      s.table(307) +
      s.box(338, 290, 131, 62, 20, 'pink') +
      s.oval(338, 263, 66, 15, 'paper') +
      s.path('M307 262Q316 251 341 236Q330 252 369 262Z', 'paper') +
      s.glint(84, 92)
  ),
  dopytać: story(
    'sky',
    (s) =>
      s.pal('pup', 'puzzled', 105, 309, 178, { pose: 'point' }) +
      s.item('phone', 350, 206, 189, 7 * s.wave, { mark: 'wrench' }) +
      s.say('calendar', 190, 96, 157, 120, 164) +
      s.item('why', 272, 76, 71, -9 * s.wave)
  ),
  wypytać: story(
    'lilac',
    (s) =>
      s.pal('bear', 'talk', 97, 302, 181, { pose: 'wave' }) +
      s.pal('fox', 'shock', 385, 303, 193, { side: -1 }) +
      s.repeat(3, (i) =>
        s.say(
          'why',
          162 + i * 76,
          65 + (i % 2) * 34 + 6 * s.swing(s.t, 2, i / 3),
          103,
          142 + i * 65,
          144 + (i % 2) * 24
        )
      ) +
      civic(s, 'scissors', 236, 231, 122, 8 * s.bob)
  ),
  'rozmyślić się': story(
    'butter',
    (s) =>
      s.pal('dog', 'puzzled', 225, 319, 171, { pose: 'think', head: 12 * s.wave }) +
      s.say('soup', 98, 104, 145, 167, 175) +
      s.item('no', 91, 107, 99, 6 * s.bob, { opacity: 0.79 }) +
      s.say('dumpling', 351, 101, 166, 269, 192) +
      s.item('yes', 404, 177, 73)
  ),
  'zamyślić się': story(
    'mint',
    (s) =>
      s.pal('cat', 'puzzled', 121, 289, 198, { pose: 'think' }) +
      s.table(266) +
      s.item('planner', 209, 266, 135, -11) +
      s.item('pen', 316, 269, 106, 38) +
      s.thought(313, 122, 217, 137, s.item('dots', 0, 0, 108), { to: [186, 140] })
  ),
  przeczekać: story(
    'sky',
    (s) =>
      s.rain(s.t, { count: 38 }) +
      s.item('house', 231, 179, 307) +
      s.portrait('cat', 'smile', 290, 206, 62) +
      s.item('clock', 377, 255, 140, -7, { speed: 2 })
  ),
  odczekać: story(
    'lilac',
    (s) =>
      s.set('hourglass', 156, 292, 221) +
      s.item('clock', 332, 139, 171, 4, { minute: 30, hour: 3 }) +
      s.item('tick', 350, 254, 115, 3 * s.bob, { opacity: s.late })
  ),
  'wygadać się': story(
    'sky',
    (s) =>
      s.pal('pig', 'oops', 131, 319, 216, { pose: 'quiet' }) +
      s.item('mic', 244, 245, 143, -27) +
      s.say('gift', 324, 92, 176, 177, 152) +
      s.item('surprise', 378, 218, 87, 9 * s.ring)
  ),
  zagadać: story(
    'lilac',
    (s) =>
      s.item('lift', 238, 155, 278) +
      s.pal('fox', 'talk', 99, 321, 183, { pose: 'wave' }) +
      s.pal('mouse', 'surprise', 372, 320, 154, { side: -1 }) +
      s.say('dots', 154, 86, 142, 101, 147)
  ),
  'przespać się': story(
    'dusk',
    (s) =>
      s.raised(s.pill(173, 133, 287, 194, 30), 'navy', 10) +
      s.clip(
        s.pill(173, 133, 258, 166, 19),
        s.box(173, 133, 278, 171, 0, 'blue') +
          s.moon(92, 100, 31) +
          s.path('M-3 198L66 165L143 183L233 146L340 187V225H-3Z', '#466a91') +
          s.repeat(4, (i) => tree(s, 70 + (i - s.t) * 93, 225, 0.6)) +
          s.line('M55 138L136 47M77 144L165 45', '#f1f9ff', 10, 0.26)
      ) +
      s.line('M-10 237H239', 'wood', 12) +
      s.raised(s.pill(362, 193, 166, 260, 32), 'plum', 10) +
      s.raised(s.pill(334, 307, 216, 49, 21), 'plum', 7) +
      s.box(321, 256, 131, 84, 38, 'coral') +
      s.portrait('rabbit', 'sleep', 307 + 4 * s.bob, 201, 146, { angle: 20 + 2 * s.bob }) +
      s.at(
        317,
        284,
        s.raised('M-73-28Q-4-48 59-33L76 32H-99Z', 'teal', 6) +
          s.line('M-70-15Q-10-33 59-22M-87 9Q-19-9 71 3', '#acede1', 8) +
          s.both((d) => s.oval(41 * d, -29, 19, 15, 'paper')),
        { sy: 1 + 0.06 * s.bob }
      ) +
      s.zzz(376, 135, s.t, { size: 24, tone: 'navy' }) +
      s.box(86, 322, 225, 58, 8, 'wood') +
      s.item('sandwich', 105, 266, 133)
  ),
  zaspać: story(
    'sky',
    (s) =>
      s.sun(397, 74, 31, s.t) +
      s.box(211, 221, 337, 196, 31, 'wood') +
      pillow(s, 192, 197, 245, -5) +
      s.at(
        176,
        187 - 38 * s.accent,
        s.box(0, 98, 141, 126, 37, 'plum') +
          s.portrait('bear', 'shock', 0, 0, 180, { angle: -7 * s.ring })
      ) +
      blanket(s, s.t, 235, 'teal') +
      s.oval(115, 236 + 4 * s.bob, 22, 18, 'wood') +
      s.oval(232, 233 + 5 * s.bob, 22, 18, 'wood') +
      s.item('alarm', 365, 218, 191, 12 * s.shake(s.t, 0.06, 0.87, 10), { hour: 10 }) +
      s.item('surprise', 282, 84, 78, 11)
  ),
  'wyspać się': story(
    'butter',
    (s) =>
      s.item('bed', 151, 254, 234) +
      s.pal('cat', 'delight', 300, 292, 201, { pose: 'cheer', jump: 27 * s.hop }) +
      s.item('sun', 92, 73, 137) +
      s.stars(230, 133, 156)
  ),
  odespać: story(
    'night',
    (s) =>
      s.moon(67, 66, 33) +
      s.box(203, 210, 315, 201, 26, 'wood') +
      pillow(s, 198, 181, 274, 4) +
      s.portrait('panda', 'sleep', 192, 164, 203, { angle: -9 + 3 * s.wave }) +
      blanket(s, s.t, 212, 'plum') +
      s.both((d) => s.oval(200 + d * 78, 213 + 5 * s.bob, 24, 17, 'navy')) +
      s.item('clock', 378, 93, 135, 0, { speed: 3, tone: 'teal' }) +
      s.zzz(113, 131, s.t, { size: 21, tone: 'paper' })
  ),
  'obejść się': story(
    'peach',
    (s) =>
      s.pal('dog', 'proud', 138, 305, 218, { pose: 'show' }) +
      s.item('cake', 357, 177, 151) +
      s.item('no', 357, 172, 166, 4 * s.bob)
  ),
  'przejść się': story(
    'mint',
    (s) =>
      meadow(s, true) +
      s.item('shop', 355, 164, 188) +
      fox(s, s.t, 125 + 73 * s.accent, 317, 1.11, { step: s.swing(s.t, 4), shirt: 'plum' }) +
      s.item('sun', 99, 64, 113)
  ),
  'rozejść się': story(
    'rose',
    (s) =>
      s.item('broken', 238, 104, 143, 4 * s.wave) +
      s.pal('cat', 'sad', 171 - 84 * s.accent, 302, 158, { side: -1, pose: 'run', look: -1 }) +
      s.pal('bear', 'sad', 311 + 84 * s.accent, 302, 154, { pose: 'run' }) +
      s.both((d) => s.arrow(235 + d * 90, 97, 235 + d * 174, 97, { tone: 'wine', width: 10 }))
  ),
  'dosiąść się': story(
    'mint',
    (s) =>
      s.pal('bear', 'glad', 120, 269, 182, { pose: 'wave' }) +
      s.item('chair', 343, 255, 158) +
      s.pal('pup', 'smile', 348, 253 - 69 * (1 - s.accent), 139, { side: -1 }) +
      s.table(237) +
      s.item('tea', 157, 223, 108) +
      s.item('tea', 300, 224, 100) +
      s.arrow(273, 44, 273, 135, { tone: 'teal', width: 9 })
  ),
  'przesiąść się': story(
    'sky',
    (s) =>
      s.item('bus', 105, 199, 192) +
      s.item('train', 374, 188, 188) +
      s.pal('rabbit', 'glad', 184 + 108 * s.accent, 319, 122, { pose: 'run' }) +
      s.arrow(151, 75, 313, 72, { tone: 'pine', bend: 46, width: 12 })
  ),
  'zasiedzieć się': story(
    'night',
    (s) =>
      s.moon(72, 73, 35) +
      s.item('clock', 361, 98, 148, 0, { speed: 4, hour: 9 }) +
      s.pal('bear', 'sleep', 176, 280, 199, { head: -8 }) +
      s.table(238) +
      s.item('openBook', 215, 250, 183) +
      s.item('book', 360, 258, 123, 12)
  ),
  dosypać: story('sky', (s) => sprinkle(s, true)),
  rozsypać: story('lilac', (s) => sprinkle(s, false)),
  przelać: story(
    'mint',
    (s) =>
      s.item('phone', 81, 181, 189, -4, { mark: 'card' }) +
      s.item('phone', 391, 185, 188, 5, { mark: 'yes' }) +
      coin(s, 135 + 220 * s.accent, 160 - 46 * s.hop, 52, s.wave * 0.11) +
      s.arrow(162, 244, 319, 244, { tone: 'teal', width: 12 }),
    0.209
  ),
  rozlać: story('peach', (s) => transfer(s, true)),
  dolać: story('sky', (s) => transfer(s, false)),
  dobiec: story(
    'mint',
    (s) =>
      meadow(s, true) +
      pennant(s, s.t, 365, 286, 186) +
      s.pal('dog', 'glad', 145 + 148 * s.accent, 303, 161, { pose: 'run', lean: 14 }) +
      s.motion(112 + 90 * s.accent, 219, 75, { tone: 'paper' }) +
      s.burst(367, 109, 66, s.span(s.t, 0.31, 0.52), { tone: 'gold' }),
    0.39
  ),
  wybiec: story(
    'peach',
    (s) =>
      s.door(104, 289, 224, { open: 1, tone: 'blue' }) +
      s.pal('rabbit', 'glad', 151 + 193 * s.accent, 313, 206, { pose: 'run', lean: 13 }) +
      s.motion(192, 190, 84, { tone: 'coral' }) +
      s.arrow(228, 79, 385, 79, { tone: 'teal', width: 11 })
  ),
  przecenić: story(
    'butter',
    (s) =>
      s.item('shirt', 132, 165, 222, 5 * s.wave) +
      s.write(100, 349, 94, 51, 'navy') +
      s.line('M278 135L421 58', 'red', 11) +
      s.arrow(363, 136, 363, 202, { tone: 'teal', width: 8 }) +
      s.item('cash', 341, 260, 197, -9, { amount: 50 })
  ),
  'przejeść się': story(
    'rose',
    (s) =>
      s.pal('pig', 'worry', 238, 294, 217, { pose: 'hug' }) +
      s.table(259) +
      s.repeat(4, (i) => plate(s, 113, 282 - i * 17, 91)) +
      s.item('pizza', 353, 269, 147, -5) +
      s.item('no', 388, 145, 113, 5 * s.wave)
  ),
  zjechać: story(
    'sky',
    (s) =>
      s.path('M-4 86Q112 116 486 296V360H-4Z', 'leaf') +
      s.line('M-20 142L495 349', 'steel', 70) +
      tree(s, 42, 266, 1.01) +
      s.at(113 + 206 * s.accent, 196 + 83 * s.accent, van(s, 0, 0, 0.84, s.t), { angle: 22 }) +
      s.arrow(222, 46, 412, 120, { tone: 'blue', width: 12 })
  ),
  podjechać: story(
    'sky',
    (s) =>
      meadow(s, true) +
      cabin(s, 387, 222, 0.83) +
      marker(s, 293, 225, 0.58) +
      van(s, 54 + 162 * s.accent, 310, 1.01, s.t, { tone: 'teal' }) +
      s.arrow(55, 81, 271, 81, { width: 11, tone: 'navy', grow: 0.4 + 0.6 * s.accent })
  ),
};
