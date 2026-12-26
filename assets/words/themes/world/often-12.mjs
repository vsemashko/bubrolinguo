import {
  scene,
  shade,
  item,
  pal,
  think,
  say,
  slide,
  point,
  glint,
  rays,
  arrow,
} from '../first/stage.mjs';
import { friend, portrait } from '../people/actors.mjs';
import { devil, evil } from './storybook.mjs';
import { card, daisy, leaf, both, repeat, grass, sparkle } from './common.mjs';
import { city, owl, neighbour, panel, brain, table } from './vignettes.mjs';
import { hills, water, boat, tree, cabin, fir, cloud } from './scenery.mjs';
import { airliner, railJourney } from './transit.mjs';
import { goldfish } from './park.mjs';
import { earth } from './green.mjs';
import { sprout, pot } from './plants.mjs';
import { fire } from './rescue.mjs';

function groundLine(y) {
  return (t, k) =>
    k.path(k.d`M0 ${y}H480V360H0Z`, '#779aab') + k.line(k.d`M0 ${y + 39}H480`, '#f5f0d7', 6);
}

export const pictures = {
  lot: card(
    'sky',
    (k, t) =>
      cloud(k, 57 - 29 * k.swing(t), 111, 0.66) +
      cloud(k, 389 - 48 * k.swing(t), 263, 1.08) +
      airliner(k, 213 + 52 * k.swing(t), 172 - 17 * k.swing(t, 2), 1.01, -8) +
      k.motion(89 + 52 * k.swing(t), 181, 72, { angle: -9 }),
    0.36,
    5500,
    0
  ),
  właściwy: scene(
    'mint',
    (t, k) =>
      both((s) =>
        k.at(
          237 + 142 * s,
          184,
          panel(k, 0, 0, 91, 157, 'cream', 6) +
            panel(k, 0, 1, 77, 142, 'wood', 4) +
            panel(k, 0, -36, 53, 43, '#9b5536', 5) +
            panel(k, 0, 34, 53, 42, '#9b5536', 5) +
            k.oval(27, 0, 6, 6, 'gold')
        )
      ),
    item('shut', 235, 178, 216, 'rest', 0, 'teal'),
    city('check', 235, 98, 93, 'show'),
    item('key', 239, 273, 116, 'rock')
  ),
  żywy: card(
    'sky',
    (k, t) =>
      water(k, t, 0, 'teal') +
      k.path('M-2 318Q115 285 233 315T482 315V360H-2Z', 'gold') +
      leaf(k, 72, 322, -129, 0.82, 'pine') +
      leaf(k, 66, 326, -85, 0.73, 'leaf') +
      leaf(k, 399, 332, -75, 1.1, 'pine') +
      leaf(k, 402, 335, -122, 0.9, 'leaf') +
      goldfish(k, t, 349 + 32 * k.swing(t), 188 + 16 * k.swing(t, 2), 1.25, 4 * k.swing(t, 3)) +
      repeat(4, (i) => {
        const rise = (2 * t + i / 4) % 1;
        return k.at(
          359 + 37 * k.swing(t) + 36 * rise + 12 * k.swing(t, 2, i / 4),
          184 - 146 * rise,
          k.oval(0, 0, 8 + i, 9 + i, '#d7faff', 0.78) + k.oval(-3, -4, 3.8, 3.8, '#fffffe'),
          { opacity: k.hold(rise, 0, 0.11, 0.85, 1) }
        );
      }) +
      k.heart(162, 74, 23 + 5 * k.swing(t, 4), 'red'),
    0.46,
    4700,
    0
  ),
  następnie: scene(
    'butter',
    city('form', 119, 177, 177, 'rock'),
    arrow(211, 162, 291, 162, 0, 'teal', 13),
    item('hourglass', 368, 187, 172, 'sway')
  ),
  ubranie: scene(
    'sky',
    (t, k) => k.line('M8 48Q270 105 475 45', 'wood', 8),
    item('shirt', 150, 166, 229, 'sway', 4, 'coral'),
    item('coat', 323, 190, 255, 'sway', -5, 'teal'),
    (t, k) => k.line('M112 48v41M189 57v30M303 56v34M365 48v33', 'gold', 15)
  ),
  rzeka: card(
    'sky',
    (k, t) =>
      hills(k) +
      k.path(
        'M196 201Q391 210 285 256Q187 301 440 359H37Q124 273 228 240Q304 218 196 201Z',
        'sky'
      ) +
      tree(k, 96, 257, 0.71, k.swing(t) * 5) +
      fir(k, 419, 253, 0.67) +
      k.line('M108 336l36-23M225 286q-5-13 22-24', '#ffffff', 6) +
      boat(k, 219 + 24 * k.swing(t), 298, 0.36, 7 * k.swing(t, 2)),
    0.36,
    5100,
    0
  ),
  papier: card(
    'lilac',
    (k, t) =>
      k.shadow(239, 291, 165) +
      repeat(4, (i) =>
        k.at(
          251 - 11 * i,
          185 - 6 * i - (i === 3 ? 17 * k.beat(t, 0.22, 0.59) : 0),
          panel(k, 0, 6, 193, 236, '#b3a7be', 9) +
            panel(k, 0, 0, 193, 236, 'paper', 9) +
            k.path('M52 118L96 72Q54 66 52 118Z', '#eed6ae'),
          { angle: 17 - 8 * i + 2 * k.swing(t, i + 1) }
        )
      )
  ),
  medyczny: scene(
    'sky',
    shade(234, 293, 181),
    city('medical', 181, 167, 241, 'sway'),
    city('medicine', 344, 217, 155, 'bounce'),
    glint(365, 128)
  ),
  określić: scene(
    'peach',
    item('soup', 160, 176, 233),
    city('magnifier', 260, 161, 205, 'sway'),
    (t, k) =>
      ['orange', 'gold', 'red'].map((tone, i) => k.oval(231 + 59 * i, 283, 24, 24, tone)).join(''),
    arrow(286, 240, 286, 257, 2, 'navy', 6)
  ),
  prosto: card(
    'sky',
    (k, t) =>
      hills(k) +
      tree(k, 69, 279, 0.59) +
      tree(k, 398, 278, 0.63) +
      k.path('M211 178H269L424 360H57Z', 'navy') +
      k.arrow(241, 312, 241, 140 + 13 * k.swing(t), { tone: 'gold', width: 24 }) +
      k.sun(308, 73, 28, t),
    0.47,
    4300,
    0
  ),
  przyczyna: scene(
    'lilac',
    item('alarm', 106, 165, 187, 'rock'),
    (t, k) => k.line('M42 234L164 104', 'red', 14),
    arrow(199, 180, 270, 180, 0, 'plum'),
    pal('son', 364, 188, 'afraid'),
    item('clock', 350, 64, 92)
  ),
  pociąg: card('sky', railJourney, 0.45, 4600, 0),
  nieźle: scene(
    'mint',
    neighbour('bear', 119, 305, 224, 'smile'),
    table(240),
    item('soup', 263, 229, 169),
    say('yes', 326, 91, 157, [194, 155]),
    item('star', 405, 197, 58, 'pulse')
  ),
  obiad: scene(
    'peach',
    groundLine(230),
    table(181),
    item('soup', 123, 188, 171),
    item('cutlet', 301, 226, 223),
    item('fork', 414, 227, 156, 'rock', 9),
    item('sun', 240, 76, 108, 'sway')
  ),
  mądry: card(
    'butter',
    (k, t) =>
      k.shadow(226, 301, 174) +
      k.at(236, 156, owl(k, 0, 0, 125, t)) +
      k.path(k.pill(233, 292, 269, 41, 11), 'teal') +
      k.path(k.pill(241, 288, 242, 22, 6), 'paper') +
      k.sparkle(373, 87, 20 * k.beat(t, 0.23, 0.69))
  ),
  pański: scene(
    'sky',
    pal('father', 326, 251, 'ask'),
    item('chair', 130, 223, 191),
    pal('dog', 130, 129, 'sit', 236),
    arrow(177, 149, 250, 124, 21, 'teal'),
    item('question', 234, 63, 79, 'pulse')
  ),
  maszyna: scene(
    'mint',
    shade(242, 293, 157),
    city('espresso', 239, 172, 251),
    city('gear', 115, 204, 117),
    city('gear', 365, 112, 83, 'rest', 0, 'orange')
  ),
  oferować: scene(
    'peach',
    pal('clerk', 113, 221, 'talk'),
    item('chair', 365, 208, 223),
    say('tag', 286, 86, 151, [181, 157]),
    arrow(175, 213, 260, 184, 9, 'teal')
  ),
  zamordować: scene(
    'night',
    item('book', 163, 168, 254, 'rest', -7, 'wine'),
    (t, k) =>
      k.at(
        173,
        184,
        panel(k, 0, 0, 120, 128, '#482335', 8) +
          k.line(
            k.disc(0, -38, 13) +
              'M-9-24L-44-13L-40 1L-14-6L-14 8L-35 42L-17 53L3 20L19 49L34 42L16 8V-6L38 4L46-9L13-24Z',
            'paper',
            5
          ),
        { angle: 21 }
      ),
    (t, k) => k.path('M265 228L324 99L382 228Z', 'gold') + k.write('1', 323, 174, 42, 'navy'),
    item('lens', 337, 216, 177, 'sway')
  ),
  rządzić: scene(
    'butter',
    pal('gran', 248, 220, 'talk'),
    item('crown', 245, 75, 103, 'sway'),
    item('pan', 121, 254, 144, 'rock'),
    item('fork', 379, 228, 147, 'sway', 16)
  ),
  bilet: scene(
    'lilac',
    shade(221, 262, 175),
    item('ticket', 221, 175, 326, 'sway'),
    item('note', 368, 103, 103, 'bounce', -6, 'blue'),
    glint(90, 115)
  ),
  obszar: scene(
    'mint',
    item('map', 235, 179, 311),
    (t, k) =>
      k.at(
        170,
        186,
        k.line('M-53-33L14-68L57-24L29 37L-17 63L-63 2Z', '#ad4a34', 6) +
          k.path('M-53-33L14-68L57-24L29 37L-17 63L-63 2Z', 'coral', 0.36 + 0.2 * k.swing(t))
      ),
    point(243, 204, -68, 112)
  ),

  zdrowy: scene(
    'mint',
    shade(234, 293, 179),
    item('apple', 155, 186, 212, 'rock'),
    item('heart', 306, 153, 191, 'pulse'),
    city('check', 331, 244, 106, 'show')
  ),
  komórka: scene(
    'butter',
    shade(243, 310, 134),
    item('phone', 239, 169, 276, 'sway'),
    item('sound', 391, 133, 78, 'pulse'),
    rays(117, 152, 45, 'orange', 6)
  ),
  cud: scene(
    'lilac',
    item('washer', 166, 194, 228),
    (t, k) =>
      both((s) =>
        k.at(
          347 + s * 39,
          151 + 11 * k.swing(t, 2, s * 0.15),
          k.path('M-25-60H22V19L44 36Q53 64 14 64L-24 34Z', 'teal') +
            k.line('M-28-57H23M-25-40H23', 'gold', 10) +
            k.oval(27, 37, 11, 9, 'paper'),
          { angle: s * 12 }
        )
      ),
    glint(308, 56, 31),
    glint(391, 248, 26, 0.1),
    glint(258, 99, 19, 0.17)
  ),
  przyjemność: scene(
    'peach',
    item('sofa', 173, 224, 276),
    neighbour('cat', 164, 253, 184, 'calm'),
    item('coffee', 367, 235, 152, 'sway'),
    item('heart', 276, 73, 84, 'pulse')
  ),
  rodzinny: scene(
    'butter',
    pal('father', 110, 220, 'smile', 271),
    pal('daughter', 235, 166, 'laugh', 259),
    pal('mother', 362, 221, 'smile', 271),
    table(222),
    item('plate', 109, 272, 124),
    item('dumplings', 233, 262, 161),
    item('plate', 367, 272, 125),
    item('heart', 230, 54, 67, 'pulse')
  ),
  cicho: scene(
    'night',
    neighbour('mouse', 143, 314, 240, 'calm'),
    item('sound', 341, 144, 157, 'sway'),
    (t, k) => k.line('M264 215L403 69', 'red', 17),
    item('moon', 337, 278, 75)
  ),
  uniwersytet: scene(
    'mint',
    item('school', 221, 206, 287),
    city('cap', 239, 90, 142, 'sway'),
    glint(333, 94)
  ),
  kierować: scene(
    'sky',
    pal('chief', 113, 249, 'talk'),
    (t, k) => k.line('M183 184H230V115H284M230 184V264H284', 'navy', 8),
    neighbour('bear', 359, 177, 154, 'smile'),
    neighbour('cat', 353, 324, 134, 'talk')
  ),
  efekt: card(
    'mint',
    (k, t) => {
      const proud = k.hold(t, 0.18, 0.48, 0.75, 0.96);
      return (
        k.path('M21 268H185V300H21ZM276 202H454V300H276Z', 'teal') +
        k.path('M185 268H216V248H246V224H276V300H185Z', '#328985') +
        k.line('M22 266H185M277 201H450', '#dbffdf', 8) +
        friend(k, t, 'bear', 100, 262, 167, { mood: 'pain', head: -9, lean: -6, look: [1, 0.8] }) +
        k.at(160, 131 + 14 * k.beat(t, 0.05, 0.45), k.path('M0-16C26 16-21 25-8 0Z', 'blue')) +
        friend(k, t, 'bear', 361, 199, 173, {
          mood: 'joy',
          foot: 24 * proud,
          lift: 7 * proud,
          paws: [
            [-99, -123 - 70 * proud],
            [99, -123 - 70 * proud],
          ],
        }) +
        k.arrow(180, 172, 278, 98, {
          bend: -15,
          width: 12,
          grow: 0.73 + 0.27 * proud,
          tone: 'coral',
        }) +
        k.check(361, 251, 31, '#ecfff7', proud)
      );
    },
    0.56
  ),
  diabeł: card('peach', (k, t) => k.shadow(231, 313, 151) + devil(k, t, 236, 308, 0.89), 0.38),
  cudowny: card(
    'night',
    (k, t) =>
      k.oval(239, 202, 196, 155, 'glow', 0.65) +
      item('pillow', 232, 224, 342)(t, k) +
      k.at(230, 176 + 3 * k.swing(t, 2), portrait(k, t, 'cat', { mood: 'joy' }), {
        angle: -12 + 3 * k.swing(t),
      }) +
      k.path('M69 224Q234 248 395 224L412 318Q236 344 56 318Z', 'teal') +
      k.line('M71 225Q232 250 394 225', '#91ecdb', 17) +
      both(
        (s) =>
          k.oval(222 + s * 68, 237, 19, 17, 'orange') +
          k.oval(222 + s * 68, 238, 16, 12, 'cream') +
          k.star(230 + 111 * s, 278, 15, 'gold')
      ) +
      k.star(224, 51, 24 + 5 * k.swing(t, 2), 'gold') +
      k.star(86, 119, 23 + 5 * k.swing(t, 2, 0.3), 'gold') +
      k.star(383, 98, 28 + 5 * k.swing(t, 2, 0.5), 'gold') +
      sparkle(k, 358, 146, t),
    0.36
  ),

  przyszły: scene(
    'sky',
    item('today', 122, 178, 171),
    arrow(199, 114, 293, 101, 17, 'teal'),
    city('calendar', 348, 183, 181, 'sway', 4, 28),
    glint(422, 119)
  ),
  głównie: card(
    'mint',
    (k, t) =>
      k.shadow(225, 291, 174) +
      k.at(
        203,
        164,
        k.oval(0, 7, 125, 125, 'navy') +
          k.oval(0, 0, 124, 124, 'teal') +
          k.path('M0 0V-124A124 124 0 0 1 124 0Z', 'gold') +
          k.line('M0-123V0H123', 'paper', 8) +
          k.check(-37, 31, 43, 'paper', 0.83 + 0.17 * k.swing(t)),
        { angle: 4 * k.swing(t) }
      )
  ),
  kosztować: scene(
    'peach',
    city('espresso', 171, 189, 211),
    city('label', 345, 206, 162, 'sway', 6, '59'),
    city('coin', 362, 104, 72, 'bounce')
  ),
  rozkaz: scene(
    'mint',
    pal('father', 115, 257, 'talk'),
    say('cutlet', 323, 99, 174, [202, 159]),
    pal('dog', 333, 130, 'sit'),
    item('exclaim', 424, 121, 59, 'rock')
  ),
  codziennie: scene(
    'butter',
    shade(228, 288, 174),
    item('month', 222, 162, 279),
    item('again', 369, 235, 114, 'rock'),
    glint(91, 101, 22)
  ),
  niewiele: card(
    'lilac',
    (k, t) =>
      k.shadow(236, 297, 133) +
      k.path('M118 48H354L321 285Q242 308 150 285Z', '#e7fcff') +
      k.path('M151 244Q234 224 317 244L311 271Q240 292 160 271Z', 'sky') +
      k.oval(235, 243, 84, 11, '#57abc7') +
      k.line('M148 81l14 92', '#fff', 12) +
      k.arrow(431, 228, 359 + 11 * k.swing(t), 247, { tone: 'coral', width: 11 })
  ),
  kuchnia: scene(
    'peach',
    item('fridge', 110, 194, 184),
    item('oven', 266, 212, 175),
    item('sink', 397, 230, 119),
    item('pan', 255, 112, 102, 'sway'),
    item('clock', 362, 75, 78)
  ),
  kwiat: card(
    'mint',
    (k, t) =>
      pot(k, 238, 319, 0.93) +
      k.line('M240 212V104', 'pine', 11) +
      leaf(k, 237, 189, -32, 1.3) +
      leaf(k, 238, 172, 221, 1.34) +
      daisy(k, 242, 106, 2.38, 'coral', 8 * k.swing(t)) +
      sparkle(k, 336, 51, t)
  ),
  kłamstwo: scene(
    'rose',
    pal('man', 114, 221, 'talk'),
    say('yes', 310, 88, 157, [195, 166]),
    think('no', 336, 237, 161, [202, 170])
  ),
  mina: card(
    'sky',
    (k, t) =>
      k.at(
        234,
        177,
        portrait(k, t, 'cat', {
          mood: k.hold(t, 0.1, 0.35, 0.72, 0.95) > 0.5 ? 'wow' : 'smile',
          turn: 5 * k.swing(t, 2),
        }),
        { scale: 1.48 }
      ) + k.exclaim(403, 82, 27, 'coral')
  ),
  autobus: scene(
    'mint',
    groundLine(241),
    shade(184, 255, 158),
    city('busStop', 408, 159, 165),
    slide(
      37,
      0,
      (t, k) =>
        city('bus', 141, 162, 271, 'rest', 0, 'coral')(t, k) +
        panel(k, 138, 69, 96, 39, 'navy', 8) +
        k.write('117', 137, 69, 24, 'gold')
    ),
    glint(246, 164)
  ),
  wyjątkowy: scene(
    'sky',
    shade(236, 296, 197),
    item('star', 96, 199, 111, 'rest', 0, 'steel'),
    item('star', 367, 198, 111, 'rest', 0, 'steel'),
    rays(231, 149, 92),
    item('star', 231, 149, 183, 'pulse'),
    glint(176, 70)
  ),

  naturalny: scene(
    'mint',
    (t, k) => grass(k, t) + tree(k, 132, 290, 0.8, 4 * k.swing(t)),
    item('apple', 297, 211, 183, 'rock'),
    (t, k) => leaf(k, 290, 145, -43, 1.3) + leaf(k, 301, 145, 5, 1.27),
    glint(384, 163, 16)
  ),
  ucho: scene(
    'sky',
    shade(234, 293, 142),
    item('ear', 233, 164, 293, 'sway'),
    item('sound', 371, 156, 78, 'pulse', 0, 'plum')
  ),
  urodziny: scene(
    'butter',
    item('birthday', 222, 186, 258),
    item('gift', 371, 238, 123, 'rock'),
    item('heart', 102, 79, 63, 'bounce'),
    glint(304, 85)
  ),
  rozwój: card(
    'sky',
    (k, t) =>
      repeat(3, (i) => {
        const h = [38, 93, 163][i] + 9 * k.swing(t, 2, i / 6);
        return (
          k.at(89 + 145 * i, 288, sprout(k, t, h, 2 + i), { scale: 0.85 }) +
          k.oval(89 + i * 145, 293, 52, 10, 'wood')
        );
      }) + k.arrow(61, 188, 336, 59, { tone: 'coral', width: 10, grow: 0.73 + 0.26 * k.swing(t) }),
    0.31
  ),
  gorący: scene(
    'peach',
    shade(230, 302, 157),
    item('tea', 198, 210, 231, 'rest', 0, 'red'),
    (t, k) => k.steam(196, 115, t, { size: 74 }) + fire(k, 357, 260, 0.69, t)
  ),
  spoko: scene(
    'mint',
    neighbour('cat', 130, 294, 213, 'calm'),
    say('yes', 326, 116, 194, [198, 148]),
    item('clock', 342, 256, 116, 'rock')
  ),
  seria: scene(
    'lilac',
    ...['coral', 'teal', 'plum'].map((tone, i) =>
      item('book', 111 + 126 * i, 181, 160, 'rest', 0, tone)
    ),
    (t, k) =>
      repeat(3, (i) => k.write(i + 1, 111 + 126 * i, 281, 34, 'navy')) +
      k.arrow(74, 76, 377, 76, {
        grow: k.hold(t, 0.07, 0.45, 0.86, 0.98),
        tone: 'orange',
        width: 9,
      })
  ),
  dołączyć: scene(
    'sky',
    neighbour('bunny', 108, 298, 187, 'smile'),
    neighbour('bear', 220, 298, 180, 'happy'),
    slide(-67, 0, pal('dog', 396, 134, 'run', 291)),
    arrow(414, 125, 313, 151, -7, 'teal')
  ),
  wywołać: scene(
    'butter',
    pal('mother', 91, 211, 'talk'),
    say('vacuum', 245, 83, 142, [158, 150]),
    arrow(220, 162, 291, 185, 0, 'teal'),
    neighbour('fox', 364, 292, 195, 'sleep'),
    (t, k) => k.zzz(389, 131, t, { size: 23 })
  ),
  umysł: scene(
    'sky',
    neighbour('bear', 120, 296, 187, 'think', () => ({ accessory: 'glasses' })),
    (t, k) => k.thought(317, 114, 218, 156, brain(k, 0, 0, 68, t), { to: [178, 155] }),
    item('coffee', 307, 263, 127, 'rock')
  ),
  nos: card(
    'peach',
    (k, t) =>
      k.at(180, 167, portrait(k, t, 'pup', { mood: 'smile', turn: 5 * k.swing(t, 3) }), {
        scale: 1.28,
      }) +
      k.arrow(376, 190, 215 + 5 * k.swing(t, 3), 195, { tone: 'red', width: 12 }) +
      k.steam(395, 236, t, { size: 49 })
  ),
  światowy: card(
    'lilac',
    (k, t) =>
      earth(k, 240, 177, 1.04, t) +
      repeat(5, (i) =>
        k.at(
          240 + 171 * k.swing(t * 0.2 + i / 5),
          177 + 127 * k.swing(t * 0.2 + i / 5, 1, 0.25),
          k.oval(0, 0, 25, 25, 'paper') +
            k.path('M-16-9H16V10H-16Z', 'teal') +
            k.line('M-16-8L0 3L16-8', 'paper', 3)
        )
      ),
    0.51,
    5500,
    0
  ),
  przeciw: scene(
    'rose',
    city('ballot', 172, 223, 227),
    item('no', 321, 117, 131, 'pulse'),
    point(301, 151, -78, 127)
  ),
  wydział: scene(
    'mint',
    item('tower', 144, 165, 251),
    arrow(236, 161, 281, 156, 0, 'teal'),
    city('cap', 359, 137, 159, 'sway'),
    city('book', 350, 241, 106)
  ),
  wystarczająco: scene(
    'sky',
    item('bed', 154, 219, 251),
    item('moon', 96, 75, 82),
    (t, k) => k.clock(335, 152, 91, { hour: 8, minute: 0, numerals: true, tone: 'plum' }),
    city('check', 369, 254, 93, 'show')
  ),
  lokalny: card(
    'peach',
    (k, t) =>
      hills(k) +
      cabin(k, 111, 254, 0.71) +
      cabin(k, 237, 247, 0.88, { roof: 'teal' }) +
      cabin(k, 388, 252, 0.61, { roof: 'plum' }) +
      k.at(
        230,
        244,
        k.oval(0, 10, 109, 33, '#fef9dd', 0.29) + k.line('M-100 0Q-130 40 0 42T98-5', 'gold', 10)
      ) +
      item('pin', 226, 82, 123, 'float')(t, k),
    0.41
  ),
  naród: scene(
    'sky',
    item('flag', 241, 105, 159, 'sway'),
    pal('man', 77, 158),
    pal('gran', 185, 149),
    pal('woman', 293, 157),
    pal('boy', 392, 127, 'wave')
  ),
  zło: card('dusk', evil, 0.48),

  znacznie: scene(
    'butter',
    item('tree', 88, 248, 122),
    item('tree', 344, 160, 287, 'rest', 0, 'pine'),
    arrow(173, 249, 193, 78, 8, 'coral', 13),
    glint(379, 68)
  ),
  okej: scene(
    'lilac',
    pal('daughter', 118, 227, 'beam'),
    say('yes', 315, 95, 172, [185, 163]),
    item('sink', 338, 251, 154)
  ),
  niczym: scene(
    'peach',
    pal('man', 91, 200, 'smile'),
    item('equal', 235, 203, 87, 'pulse'),
    pal('father', 366, 207, 'talk'),
    item('crown', 363, 77, 104, 'sway'),
    think('sofa', 193, 65, 123, [144, 128])
  ),
  mniej: scene(
    'mint',
    shade(121, 256, 98),
    shade(362, 256, 54),
    ...Array.from({ length: 3 }, (_, i) => city('coin', 72 + 49 * i, 218, 87)),
    arrow(215, 204, 290, 204, 7, 'teal'),
    city('coin', 357, 219, 92, 'rock'),
    (t, k) => k.write('3', 119, 114, 52, 'teal') + k.write('1', 357, 114, 52, 'navy')
  ),
  kariera: scene(
    'sky',
    item('stairs', 230, 184, 295),
    pal('woman', 100, 125, 'run', 285),
    city('briefcase', 345, 66, 103, 'sway'),
    arrow(126, 132, 240, 62, 7, 'coral')
  ),
  narkotyk: scene(
    'lilac',
    item('suitcase', 141, 170, 241),
    pal('dog', 341, 166, 'ask'),
    (t, k) =>
      k.at(
        228,
        216,
        panel(k, 0, 0, 91, 107, '#b7d9de', 5) +
          panel(k, 0, 4, 79, 73, 'paper', 5) +
          k.line('M-34-41H34', '#729ab5', 5) +
          k.cross(0, 0, 26, 'red'),
        { angle: 11 + 4 * k.swing(t) }
      ),
    item('lens', 277, 145, 127, 'sway'),
    item('exclaim', 381, 80, 74, 'sway', 4, 'red')
  ),
  sprawiedliwość: scene(
    'butter',
    shade(207, 299, 161),
    city('scales', 184, 169, 244),
    city('gavel', 363, 249, 131, 'rock'),
    glint(308, 86)
  ),
};
