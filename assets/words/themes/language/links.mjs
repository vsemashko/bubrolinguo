import { story } from '../phrases/stage.mjs';
import { water } from '../world/scenery.mjs';
import { egg, plate } from '../everyday/kitchen.mjs';
import { sofa } from '../everyday/furniture.mjs';
import { cabin, fox } from './trail.mjs';

// A conjunction needs both halves of a thought. Use the things, people and surprises of the example.
const line = (s) => s.line('M240 38V313', '#6e547b', 5, 0.28);
const versus = (s, a, b) =>
  line(s) + s.item(a, 117, 166, 196, -5 + 4 * s.bob) + s.item(b, 360, 196, 192, 6 - 4 * s.bob);
const empty = (s, x, y) =>
  s.raised(s.pill(x, y, 148, 37, 8), 'wood', 6) + s.oval(x, y - 7, 65, 13, 'cream');
const spotlight = (s, x, y, r) => s.oval(x, y, r + 18 * s.accent, r + 18 * s.accent, 'glow');

export const pictures = {
  chociaż: story(
    'peach',
    (s) =>
      s.pal('pup', 'proud', 126, 312, 202, { pose: 'point' }) +
      s.item('hammer', 219, 212, 105, 14 * s.wave) +
      s.at(341, 175, s.box(0, 0, 222, 21, 6, 'wood') + s.item('plant', 0, -66, 144), {
        angle: 12 + 3 * s.bob,
      }) +
      s.item('yes', 330, 271, 83)
  ),
  'mimo to': story(
    'mint',
    (s) =>
      s.table(266) +
      s.item('report', 99, 165, 204, -12) +
      s.item('pot', 309, 203, 231, 3 * s.ring) +
      s.steam(310, 131, s.t, { size: 50 }) +
      s.at(
        290,
        162,
        s.oval(0, 0, 91, 16, 'orange') +
          s.box(55, 33, 23, 82, 11, 'orange') +
          s.oval(-32, -13, 36, 19, 'gold') +
          s.oval(24, -20, 43, 24, 'gold'),
        { sy: s.accent }
      ) +
      s.item('surprise', 411, 89, 80, 7 * s.bob)
  ),
  jednak: story(
    'butter',
    (s) =>
      s.pal('bear', 'love', 228, 309, 212, { pose: 'hug', look: 1 }) +
      s.thought(91, 90, 121, 116, s.item('broccoli', 0, 0, 81), { to: [160, 141] }) +
      s.item('no', 93, 93, 102, 0, { opacity: 0.44 }) +
      s.item('pizza', 361, 175 - 16 * s.hop, 171, -15 + 8 * s.wave) +
      s.item('heart', 298, 66, 55, 6)
  ),
  natomiast: story(
    'sky',
    (s) =>
      line(s) +
      s.pal('dog', 'glad', 118, 239, 186, { pose: 'show' }) +
      s.pal('pup', 'delight', 366, 237, 182, { pose: 'hug', phase: 0.2 }) +
      s.table(238) +
      s.item('pan', 123, 230, 182, 6 * s.bob) +
      s.item('pancake', 105, 182 - 56 * s.hop, 96, 26 * s.wave) +
      s.item('cake', 357, 223, 150, -5)
  ),
  żeby: story(
    'lilac',
    (s) =>
      s.item('fridge', 118, 176, 276) +
      s.item('cake', 154, 215 - 18 * s.accent, 119) +
      s.item('lock', 196, 144, 82) +
      s.arrow(247, 188, 298, 188, { tone: 'pine', width: 10 }) +
      s.item('calendar', 378, 168, 152, 8, { day: 7 })
  ),
  gdyby: story(
    'sky',
    (s) =>
      s.pal('fox', 'puzzled', 105, 324, 202, { pose: 'think', head: -6 * s.wave }) +
      s.thought(
        310,
        131,
        284,
        198,
        s.item('tram', -19, 13, 152) + s.item('clock', 58, -39, 76, 0, { hour: 8 }),
        { to: [167, 163] }
      ) +
      s.item('why', 367, 265, 87, 9 * s.bob)
  ),
  'chyba że': story(
    'lilac',
    (s) =>
      s.item('bed', 197, 243, 302) +
      s.portrait('cat', 'sleep', 122, 217, 115) +
      s.box(230, 133, 493, 23, 8, 'wood') +
      s.item('drill', 318, 74 + 5 * s.swing(s.t, 14), 164, 44) +
      s.item('bolt', 317, 168, 64, 14 * s.bob)
  ),
  'pod warunkiem, że': story(
    'mint',
    (s) =>
      s.pal('mouse', 'talk', 222, 315, 212, { pose: 'point', look: 1 }) +
      s.say('soup', 370, 94, 153, 289, 173) +
      s.item('mic', 105, 207, 149, -21) +
      s.item('lock', 121, 233 - 93 * s.accent, 95, -5 * s.bob)
  ),
  dopóki: story(
    'peach',
    (s) =>
      s.pal('rabbit', 'puzzled', 92, 304, 168, { pose: 'chest' }) +
      s.pal('panda', 'glad', 390, 303, 145, { side: -1 }) +
      s.raised(s.pill(236, 215, 164, 176, 13), 'steel', 8) +
      s.box(236, 234, 144, 107, 9, 'navy') +
      s.box(236, 234, 124, 86, 7, '#974527') +
      s.item('cake', 238, 240, 94) +
      s.repeat(3, (i) => s.oval(190 + 48 * i, 154, 10, 10, 'navy')) +
      s.item('hourglass', 236, 70, 100, 8 * s.wave)
  ),
  odkąd: story(
    'mint',
    (s) =>
      s.item('plate', 85, 221, 128) +
      s.repeat(4, (i) => s.item('plate', 86, 208 - i * 27, 124, -4 + i * 3)) +
      s.arrow(146, 78, 264, 78, { tone: 'pine', width: 11 }) +
      s.raised(s.pill(343, 181, 173, 188, 12), 'steel', 6) +
      s.box(345, 109, 132, 17, 5, 'navy') +
      s.oval(393, 109, 5, 5, 'leaf') +
      s.box(343, 191, 153, 131, 8, 'navy') +
      s.repeat(
        5,
        (i) =>
          s.oval(293 + 25 * i, 194, 16, 43, '#457588') + s.oval(291 + 25 * i, 194, 12, 39, 'paper')
      ) +
      s.box(345, 224, 153, 23, 3, 'sky') +
      s.path(s.d`M257 261H429L448 ${264 + 42 * s.accent}H237Z`, 'steel') +
      s.glint(394, 124, 18)
  ),
  'poza tym': story(
    'peach',
    (s) =>
      s.table(272) +
      s.item('clock', 117, 167, 196, -6, { speed: 2, hour: 3 }) +
      s.item('plus', 246, 140, 68) +
      empty(s, 360, 243) +
      s.item('gingerbread', 360, 160, 119, 6 * s.wave) +
      s.item('no', 358, 157, 141, 4 * s.bob)
  ),
  oprócz: story(
    'sky',
    (s) =>
      s.repeat(3, (i) =>
        s.pal(['mouse', 'bear', 'rabbit'][i], 'talk', 60 + 99 * i, 292, 113, {
          pose: 'show',
          phase: i * 0.1,
        })
      ) +
      s.item('song', 134, 94, 99, 4 * s.bob) +
      s.item('mic', 247, 101, 96, -12) +
      s.box(322, 208, 6, 221, 4, '#5989be') +
      s.item('house', 395, 218, 137) +
      s.portrait('cat', 'sleep', 399, 217, 54)
  ),
  zamiast: story(
    'rose',
    (s) =>
      s.item('alarm', 124, 192, 197) +
      s.item('no', 125, 199, 192, 0, { opacity: 0.69 }) +
      s.arrow(146, 71, 333, 71, { width: 11, tone: 'plum', bend: 46 }) +
      s.item('drill', 355, 188 + 6 * s.swing(s.t, 17), 209, 34) +
      s.burst(395, 263, 63, s.after(s.t * 3, 0), { tone: 'gold' })
  ),
  'z powodu': story(
    'night',
    (s) =>
      s.table(265) +
      s.item('bulb', 107, 116, 129) +
      s.item('no', 103, 110, 142) +
      s.arrow(181, 131, 266, 131, { tone: 'paper', width: 9 }) +
      spotlight(s, 321, 121, 120) +
      s.item('candle', 317, 190, 192, 2 * s.bob) +
      s.item('ice', 402, 219, 114, 11 * s.wave)
  ),
  wbrew: story(
    'sky',
    (s) =>
      s.sun(358, 98, 55, s.t) +
      s.pal('mouse', 'skeptic', 243, 314, 224, { pose: 'shrug' }) +
      s.at(
        90,
        156,
        s.item('phone', 0, 0, 163) + s.box(0, 0, 82, 112, 5, 'sky') + s.item('rain', 0, 0, 85),
        { angle: -9 }
      ) +
      s.item('boot', 361, 257, 123, 7 * s.bob)
  ),
  według: story(
    'sky',
    (s) =>
      water(s, s.t, 176) +
      s.item('car', 319, 188, 216, 6 * s.bob) +
      s.item('phone', 112, 177, 254, -9, { mark: 'house' }) +
      s.item('why', 314, 70, 78, -7 * s.wave)
  ),
  'między innymi': story(
    'butter',
    (s) =>
      s.line('M-16 143L226-28L502 146', '#915333', 29) +
      s.line('M-30 134L224-32L515 143', 'wood', 19) +
      s.table(277) +
      s.item('pine', 137, 158, 228, -6) +
      s.item('pine', 71, 207, 151, -11) +
      s.item('pine', 198, 190, 154, 8) +
      s.item('case', 133, 285, 150, 3) +
      s.pal('bear', 'glad', 333, 297, 175 + 46 * s.accent, { pose: 'wave', shadow: false }) +
      s.item('glasses', 333, 298 - (175 + 46 * s.accent) * 0.62, 125, 2 * s.wave) +
      s.raised('M250 213H423L412 312H261Z', 'wood', 6) +
      s.path('M250 213L224 246H309L332 213L364 247H451L423 213Z', '#f4bd76') +
      s.box(337, 276, 65, 33, 5, 'cream') +
      s.line('M322 272h31M322 282h16', '#a57050', 4)
  ),
  'przede wszystkim': story(
    'mint',
    (s) =>
      s.item('bed', 377, 134, 137, 6, { opacity: 0.6 }) +
      s.table(281) +
      plate(s, 173, 246, 150) +
      egg(s, 164, 215, 1.3, -7) +
      s.item('coffee', 353, 235, 111) +
      s.item('crown', 167, 83 - 11 * s.hop, 107, -8)
  ),
  zwłaszcza: story(
    'lilac',
    (s) =>
      s.table(274) +
      s.item('gift', 83, 228, 116, 0, { tone: 'blue' }) +
      s.item('gift', 390, 223, 127, 0, { tone: 'teal' }) +
      spotlight(s, 232, 165, 134) +
      s.item('gift', 233, 162 - 23 * s.hop, 208, 5 * s.bob) +
      s.stars(233, 149, 123)
  ),
  raczej: story(
    'sky',
    (s) =>
      s.item('shop', 269, 166, 202) +
      s.line('M67 155C58 12 432 9 432 184Q432 300 203 295', 'teal', 12) +
      s.write(3, 410, 84, 41, 'navy') +
      fox(s, s.t, 117, 288, 0.88, { mood: 'oh', lean: 7 * s.wave }) +
      s.item('why', 85, 70, 74)
  ),
  chyba: story(
    'peach',
    (s) =>
      cabin(s, 354, 273, 1.14) +
      s.pal('cat', 'puzzled', 116, 312, 201, { pose: 'think' }) +
      s.item('key', 194, 259, 106, 13 * s.bob) +
      s.thought(181, 74, 134, 91, s.item('why', 0, 0, 61), { to: [139, 143] })
  ),
  prawdopodobnie: story(
    'dusk',
    (s) =>
      s.item('phone', 98, 181, 197, -7, { ring: true, mark: 'receiver' }) +
      s.thought(308, 129, 250, 184, s.item('alarm', -11, 4, 125), { to: [175, 129] }) +
      s.item('why', 390, 62, 54, 9 * s.bob) +
      s.write(6, 318, 270, 42, 'navy')
  ),
  'w każdym razie': story(
    'sky',
    (s) => {
      const u = s.after(s.t * 3, 0);
      const fall = s.span(u, 0.07, 0.68);
      const ring = s.span(u, 0.67, 1);
      return (
        s.box(240, 15, 497, 60, 8, 'paper') +
        s.path('M161 44Q176 9 228 22Q282 9 319 45Z', '#b5a58d', 0.5) +
        s.line('M191 13l38 10 -16 7 28 13 13-16 21 5 10-17', '#856156', 6) +
        s.line('M236 44Q227 60 239 70Q253 68 247 43', '#53ade3', 9) +
        s.pal('cat', 'unsure', 90, 302, 184, { head: 10, look: 1 }) +
        s.pal('bear', 'puzzled', 393, 302, 185, { side: -1, head: -9, look: -1 }) +
        s.shadow(241, 310, 96) +
        s.raised('M161 230H319L306 297Q245 328 175 297Z', 'blue', 5) +
        s.oval(240, 230, 81, 20, 'navy') +
        s.oval(240, 232, 73, 14, 'sky') +
        s.line('M161 240Q240 328 319 240', '#d7ecf6', 7) +
        s.line('M214 280q28 10 54-1', 'navy', 12) +
        s.oval(240, 232, 10 + 49 * ring, 3 + 6 * ring, '#eefaff', s.beat(ring, 0, 1)) +
        s.item('drop', 241, 66 + 155 * fall * fall, 55, 0, {
          opacity: s.hold(u, 0.01, 0.14, 0.6, 0.7),
        }) +
        s.both((d) =>
          s.oval(
            240 + d * (17 + 22 * ring),
            225 - 40 * s.beat(ring, 0, 1),
            7,
            8,
            'blue',
            s.beat(ring, 0, 1)
          )
        )
      );
    },
    0.48
  ),
  'z drugiej strony': story(
    'mint',
    (s) =>
      versus(s, 'lift', 'stairs') +
      s.both((d) =>
        s.arrow(241 + d * 24, 49, 241 + d * 124, 49, {
          tone: 'plum',
          width: 10,
          grow: 0.86 + 0.12 * d * s.wave,
        })
      )
  ),
  coraz: story(
    'peach',
    (s) =>
      s.repeat(3, (i) =>
        s.item('chat', 69 + 137 * i, 224 - i * 37, 84 + i * 63 + 8 * s.bob, -5, { mark: 'dots' })
      ) + s.arrow(43, 152, 277, 49, { tone: 'teal', bend: 54, width: 11 })
  ),
  przynajmniej: story(
    'butter',
    (s) =>
      s.table(249) +
      s.item('pan', 166, 210, 239) +
      s.oval(126, 199, 63, 18, '#462c2c') +
      s.puff(139, 141, 70, s.t, { tone: '#958790' }) +
      s.item('alarm', 353, 140, 171) +
      s.item('tick', 382, 242, 94)
  ),
  nawet: story('butter', (s) => {
    const rise = 24 * s.hold(s.t, 0.02, 0.28, 0.66, 0.9);
    const y = 178 - rise;
    return (
      s.shadow(238, 319, 128) +
      s.both((d) =>
        s.line(
          s.d`M${236 + d * 38} 290Q${236 + d * 115} 265 ${236 + d * 101} ${y + 19}`,
          '#9b592d',
          32
        )
      ) +
      s.box(236, 277, 108, 76, 23, 'teal') +
      s.both((d) => s.oval(236 + d * 31, 312, 30, 15, 'wood')) +
      s.portrait('pup', 'proud', 236, 243, 139) +
      s.at(
        236,
        y - 46,
        s.box(0, -24, 145, 98, 20, 'plum') +
          s.line('M-70 25L-96 67M70 25L96 67', 'navy', 16) +
          s.raised(s.pill(0, 22, 187, 26, 12), 'wood', 6) +
          s.pal('cat', 'amazed', 0, 24, 113, { shadow: false, pose: 'chest' }) +
          s.both(
            (d) =>
              s.oval(101 * d, 68, 21, 17, 'wood') +
              s.line(s.d`M${96 * d} 62v8m${9 * d}-6v9`, '#914027', 3)
          )
      ) +
      s.item('surprise', 73, 118, 84, 6 * s.bob)
    );
  }),
  wcale: story(
    'night',
    (s) =>
      sofa(
        s,
        235,
        317,
        0.94,
        'plum',
        s.at(
          -18,
          -105,
          s.oval(15, -9, 94, 46, 'orange') +
            s.portrait('cat', 'sleep', -38, -54, 140, { angle: -13 + 2 * s.bob }) +
            s.raised('M-25-49Q64-75 87-49Q120-19 104 48Q40 73-25 43Q-6 14-25-49Z', 'teal', 5) +
            s.line('M-15-28Q30-41 90-26', '#b2f6d5', 9) +
            s.oval(-32, -7, 22, 13, 'orange')
        )
      ) +
      s.zzz(234, 124, s.t, { size: 23, tone: 'paper' }) +
      s.item('film', 367, 255, 140, 8) +
      s.item('no', 360, 76, 80)
  ),
  zresztą: story(
    'lilac',
    (s) =>
      s.pal('fox', 'skeptic', 122, 311, 239, { pose: 'shrug' }) +
      s.say('no', 298, 87, 138, 197, 124) +
      s.item('tv', 352, 228, 189, 4 * s.bob)
  ),
  inaczej: story(
    'butter',
    (s) =>
      versus(s, 'pan', 'soup') +
      s.arrow(133, 66, 331, 66, { bend: 42, width: 9, tone: 'teal' }) +
      s.arrow(346, 301, 143, 301, { bend: 42, width: 9, tone: 'coral' })
  ),
  właściwie: story(
    'lilac',
    (s) =>
      s.item('door', 338, 175, 247) +
      s.item('stairs', 298, 280, 130) +
      s.pal('pup', 'puzzled', 125, 310, 213, { pose: 'think', head: -11 + 6 * s.bob }) +
      s.item('why', 217, 56, 71)
  ),
  'w razie czego': story(
    'peach',
    (s) =>
      s.item('phone', 151, 176, 266, -8, { mark: 'receiver' }) +
      spotlight(s, 323, 185, 115) +
      s.item('shield', 334, 210, 203, 5 * s.bob) +
      s.item('plus', 334, 192, 103)
  ),
  'od czasu do czasu': story(
    'mint',
    (s) =>
      s.item('planner', 237, 148, 245) +
      s.table(288) +
      s.item('pizza', 87, 234, 136, -6) +
      s.item('pizza', 389, 233, 141, 3) +
      s.item('broccoli', 234, 241 - 31 * s.hop, 126, 5 * s.bob)
  ),
};
