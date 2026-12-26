import {
  scene,
  shade,
  item,
  pal,
  say,
  slide,
  point,
  glint,
  rays,
  arrow,
  weather,
} from '../first/stage.mjs';
import { friend } from '../people/actors.mjs';
import { underworld } from './storybook.mjs';
import { pants, sock } from '../everyday/wardrobe.mjs';
import { trip } from '../first/trip.mjs';
import { movingVan } from '../city/business.mjs';
import { things } from '../first/things.mjs';
import { cake } from '../people/objects.mjs';
import { card, daisy, leaf, both, repeat, grass, sparkle } from './common.mjs';
import { city, neighbour, panel, page, table, lectern } from './vignettes.mjs';
import { hills, water, tree, cabin, fir, cloud } from './scenery.mjs';
import { fire, candle } from './rescue.mjs';
import { runner } from './incidents.mjs';
import { football, goal } from './match.mjs';
import { fish } from './park.mjs';
import { bar } from './fitness.mjs';
import { sprout } from './plants.mjs';
import { umbrella } from './sky.mjs';
import { christmas } from './festivals.mjs';
import { streamer } from './pastimes.mjs';
import { paperStack } from './waste.mjs';

export const pictures = {
  strzał: card(
    'sky',
    (k, t) => {
      const u = k.ramp(t, 0.12, 0.58);
      return (
        grass(k, t) +
        goal(k, 241, 247, 1.25) +
        k.at(
          0,
          0,
          football(k, 102 + 148 * u, 291 - 170 * u, 63 - 29 * u, 290 * u) +
            k.at(53 + 127 * u, 313 - 148 * u, k.motion(0, 0, 95, { angle: -45, tone: 'orange' }), {
              opacity: k.hold(t, 0.12, 0.3, 0.48, 0.59),
            }),
          { opacity: k.hold(t, 0, 0.08, 0.79, 0.96) }
        ) +
        k.burst(251, 118, 54, k.span(t, 0.54, 0.79), { tone: 'gold' })
      );
    },
    0.48
  ),

  męski: card(
    'mint',
    (k, t) =>
      k.shadow(238, 306, 191) +
      k.at(
        172,
        174,
        k.path('M-117-61L-63-111L-32-115H34L68-110L118-62L97 111H-97Z', 'navy') +
          k.path('M-65-100L0 101L62-102L35-122H-32Z', 'paper') +
          k.path('M-65-101L-96-52L-65-43L-83-24L-7 99L-25 23Z', 'blue') +
          k.path('M65-101L96-52L65-43L83-24L7 99L25 23Z', 'blue') +
          k.path('M-43-110L-31-132Q-5-112 31-132L47-109L0-85Z', 'steel') +
          k.at(
            0,
            -85,
            k.path('M-20-10H21L11 12L19 108L0 136L-19 108L-11 13Z', 'red') +
              k.path('M-12 21L11 6L13 24L-14 40ZM-16 70L15 51L17 70L-16 90Z', 'coral') +
              k.line('M-8 9H8', 'wine', 5),
            { angle: 4 * k.swing(t) }
          ) +
          both((s) => k.at(0, 0, k.path('M0-94L31-132L56-110L37-67Z', 'paper'), { sx: s })) +
          k.line('M-90-27L-84-30M-82-10L-24 80M86 10L53 17', '#97b1da', 5) +
          k.oval(0, 87, 9, 9, 'gold'),
        { angle: -5 }
      ) +
      k.at(
        363,
        178,
        k.path(k.pill(0, 43, 35, 147, 16), 'teal') +
          k.path(k.pill(0, 34, 19, 119, 9), 'navy') +
          repeat(6, (i) => k.line(k.d`M-8 ${26 + i * 10}h16`, 'teal', 4)) +
          k.path('M-14-20L-35-55H35L14-20Z', 'navy') +
          panel(k, 0, -66, 109, 48, 'navy', 9) +
          panel(k, 0, -65, 97, 32, 'steel', 5) +
          k.line('M-40-71H40M-40-61H40', '#5f6e86', 4) +
          k.line('M-35-78H14', 'paper', 4),
        { angle: 11 + 4 * k.swing(t, 2) }
      ) +
      sparkle(k, 418, 89, t, 16),
    0.31
  ),

  przemoc: scene(
    'rose',
    neighbour('bunny', 345, 308, 195, 'scared'),
    (t, k) =>
      k.hand(171 + 14 * k.swing(t, 3), 168, 132, { pose: 'grab', angle: 87, whose: 'dzejson' }),
    city('noEntry', 121, 233, 128, 'show')
  ),
  setka: scene(
    'sky',
    item('photo', 111, 156, 156, 'rest', -11),
    item('photo', 170, 173, 155, 'rest', 12),
    item('camera', 325, 211, 219),
    (t, k) => k.write('100', 321, 72, 57, 'navy')
  ),
  użycie: scene(
    'peach',
    (t, k) =>
      panel(k, 218, 170, 253, 224, 'paper', 13) +
      k.line(k.d`M93 177h${125 + 61 * k.hold(t, 0.1, 0.38, 0.76, 0.97)}`, '#986c55', 5),
    slide(61, 0, item('scissors', 248, 165, 196, 'rock', -123))
  ),
  istota: scene(
    'butter',
    item('pillow', 228, 253, 247),
    neighbour('cat', 221, 267, 197, 'sleep'),
    (t, k) => k.zzz(289, 109, t, { size: 23 }),
    item('heart', 373, 122, 91, 'pulse')
  ),
  błagać: scene(
    'sky',
    neighbour('mouse', 159, 304, 231, 'cry', (k, t) => ({
      paws: [
        [-14, -114],
        [14, -114],
      ],
      head: -7 + 4 * k.swing(t),
    })),
    say('no', 346, 107, 169, [222, 157]),
    item('note', 366, 239, 87, 'sway', 4, 'plum')
  ),
  równie: scene(
    'peach',
    table(208),
    item('soup', 104, 190, 181),
    item('equal', 236, 178, 78, 'pulse'),
    item('soup', 367, 190, 181),
    glint(154, 154),
    glint(405, 160, 20, 0.05)
  ),
  ciemny: scene(
    'night',
    item('shut', 169, 171, 241),
    item('coat', 323, 169, 183, 'sway', 6, 'navy'),
    (t, k) =>
      k.path('M0 0H480V360H0Z', '#161937', 0.54) +
      k.oval(221 + 103 * k.swing(t), 179, 116, 111, 'glow', 0.47),
    item('moon', 417, 61, 73)
  ),
  występ: scene(
    'night',
    neighbour('fox', 221, 295, 231, 'talk', (k, t) => ({
      paws: [
        [-116, -128 - 37 * k.swing(t, 2)],
        [71, -111],
      ],
    })),
    city('microphone', 279, 194, 88, 'rock', -42),
    item('bouquet', 354, 247, 129, 'sway'),
    item('note', 98, 95, 89, 'float', 6, 'gold')
  ),
  udzielić: scene(
    'mint',
    city('clerk', 103, 154, 172),
    pal('man', 390, 202, 'ask', 271),
    table(249),
    slide(92, 0, city('document', 162, 253, 105, 'rock')),
    say('words', 219, 81, 151, [151, 152])
  ),
  zakup: scene(
    'butter',
    item('bag', 179, 178, 249, 'sway', 0, 'teal'),
    city('receipt', 329, 171, 154, 'rock', -9),
    item('apple', 294, 231, 124, 'bounce')
  ),
  dodatek: scene(
    'peach',
    table(177),
    item('cutlet', 121, 190, 216),
    item('plus', 245, 179, 73, 'pulse', 0, 'sky'),
    slide(-35, 0, item('fries', 380, 186, 164, 'rock'))
  ),
  'umówić się': scene(
    'sky',
    pal('woman', 93, 192, 'talk'),
    pal('man', 395, 198, 'wave'),
    item('today', 243, 201, 158),
    (t, k) => k.clock(233, 79, 56, { hour: 5, minute: 2 * k.swing(t), tone: 'teal' }),
    city('check', 291, 251, 79, 'show')
  ),
  uprawiać: card(
    'mint',
    (k, t) =>
      runner(k, t, 'fox', 121 + 19 * k.swing(t), 294, 222, 'smile') +
      football(k, 306, 242 - 34 * k.beat(t, 0.16, 0.51), 48, t * 360) +
      k.motion(226, 219, 43) +
      k.at(350, 112, bar(k, 0, 0, 0.62, -15, 182)),
    0.32
  ),
  czerwiec: card(
    'sky',
    (k, t) =>
      page(k, 152, 168, 1.05, 6, t) +
      k.sun(352, 104, 43, t) +
      daisy(k, 319, 251, 0.92, 'paper') +
      daisy(k, 391, 260, 0.81, 'pink') +
      leaf(k, 319, 282, -11),
    0.4
  ),
  wstyd: card(
    'rose',
    (k, t) => {
      const hide = k.hold(t, 0.12, 0.43, 0.75, 0.96);
      const hand = 72 - 22 * hide;
      const up = -82 - 72 * hide;
      return (
        k.at(87, 125 - 27 * hide, k.note(0, 0, 29, 'plum', true), {
          angle: -13,
          opacity: 1 - 0.64 * hide,
        }) +
        friend(k, t, 'bunny', 239, 327, 269, {
          mood: 'shy',
          turn: -4 * hide,
          look: [-1, 1],
          head: -8 * hide,
          coat: 'plum',
          paws: [
            [-hand, up],
            [hand, up + 8],
          ],
          extra: both((s) =>
            k.at(
              s * 58,
              24,
              k.oval(0, 0, 20, 13, '#ff7383', 0.56 * hide) +
                k.line('M-8 3L-4-4M2 5L6-2', '#e94861', 3.3, hide)
            )
          ),
          hold: both((s) =>
            k.at(s * hand, up + (s === 1 ? 8 : 0), k.line('M0 0L-6 33', 'plum', 29), {
              opacity: hide,
              sx: s,
            })
          ),
        }) +
        k.at(356, 157, k.line('M-13-3L6-27M-2 12L27-2M3 32L32 32', 'coral', 8), { scale: hide })
      );
    },
    0.51
  ),

  otwarty: scene(
    'butter',
    item('shop', 194, 162, 291),
    item('door', 290, 228, 147),
    arrow(397, 241, 327, 244, 6, 'teal'),
    city('check', 375, 66, 85, 'show')
  ),
  faktycznie: scene(
    'peach',
    pal('man', 108, 223, 'wow'),
    item('yes', 351, 90, 116, 'pulse'),
    item('soup', 328, 219, 206),
    (t, k) => fire(k, 228, 156, 0.53, t)
  ),
  walić: card(
    'lilac',
    (k, t) => {
      const hit = k.beat((t * 3) % 1, 0.14, 0.77);
      return (
        k.shadow(236, 294, 173) +
        panel(k, 221, 248, 354, 87, 'wood') +
        repeat(3, (i) =>
          k.line(k.d`M${106 + i * 76} 232v${i === 1 ? -55 + 8 * hit : -28}m-12 0h24`, 'navy', 9)
        ) +
        k.at(267, 105 + 29 * hit, things.hammer(k, t), { angle: -39 - 47 * hit }) +
        k.burst(182, 185, 43, k.span((t * 3) % 1, 0.35, 0.76), { tone: 'gold' })
      );
    },
    0.495
  ),
  katastrofa: scene(
    'sky',
    neighbour('bear', 98, 291, 189, 'wow'),
    table(240),
    (t, k) =>
      k.at(293, 239, cake(k, 0, -66, 208), { angle: 27 * k.hold(t, 0.12, 0.45, 0.78, 0.96) }),
    item('exclaim', 418, 71, 77, 'rock', -6, 'red')
  ),
  bieg: card(
    'sky',
    (k, t) =>
      k.path('M0 164H480V360H0Z', 'coral') +
      k.line('M0 198H480M0 317H480', 'paper', 7) +
      runner(k, t, 'bear', 156 + 73 * k.swing(t), 303, 217, 'mean') +
      city('timer', 361, 128, 136)(t, k) +
      k.motion(69, 191, 68),
    0.34
  ),
  poszukiwanie: scene(
    'mint',
    (t, k) => k.snow(t, { count: 27 }),
    item('glasses', 310, 238, 176, 'rock'),
    slide(148, 0, item('lens', 126, 162, 218, 'sway')),
    item('question', 393, 97, 102, 'pulse')
  ),
  'dziwić się': scene(
    'lilac',
    neighbour('bear', 148, 305, 235, 'wow', (k, t) => ({
      head: 9 * k.swing(t, 2),
      paws: [
        [-80, -131],
        [82, -146],
      ],
    })),
    item('exclaim', 303, 111, 118, 'bounce', 9, 'red'),
    item('question', 385, 119, 119, 'pulse'),
    item('soup', 349, 255, 162)
  ),
  sport: scene(
    'mint',
    shade(234, 291, 189),
    item('shoe', 160, 244, 212, 'rock'),
    (t, k) => football(k, 312, 157, 94, 71 * k.swing(t)),
    city('timer', 130, 93, 126)
  ),

  mleko: card(
    'sky',
    (k, t) =>
      k.shadow(231, 302, 139) +
      k.at(
        194,
        174,
        k.path('M-97-55L-53-116H47L90-58V126H-96Z', 'paper') +
          k.path('M-97-55L-53-116H47L2-55Z', 'blue') +
          k.path('M2-55L47-116L90-58V125H2Z', '#a3ccdd') +
          panel(k, -2, -118, 109, 18, 'navy', 3) +
          k.path('M-95 65Q-36 24 2 68V125H-95Z', 'sky') +
          k.path('M-43-32C-41-15-6-4-18 20Q-44 48-69 21Q-80 5-43-32Z', 'blue'),
        { angle: 3 * k.swing(t) }
      ) +
      k.path('M278 154H402L383 301H294Z', '#b4dfeb') +
      k.path(k.d`M288 188Q333 ${174 + 9 * k.swing(t)} 390 189L377 286H303Z`, '#fffefa') +
      k.line('M295 166L303 232', '#fff', 8) +
      sparkle(k, 372, 179, t)
  ),
  oskarżyć: scene(
    'rose',
    pal('woman', 101, 220, 'angry'),
    (t, k) =>
      repeat(5, (i) => panel(k, 273 + 32 * i, 203, 31, 147, 'steel', 13)) +
      k.line('M251 160H421M251 239H421', '#97a4b9', 9),
    item('sound', 348, 87, 108, 'pulse'),
    arrow(173, 171, 241, 199, 0, 'red', 12)
  ),
  kino: scene(
    'night',
    item('screen', 236, 130, 247),
    item('film', 236, 114, 151, 'pulse'),
    (t, k) =>
      repeat(6, (i) =>
        k.at(
          35 + i * 81,
          300,
          panel(k, 0, 9, 72, 84, 'wine', 17) + k.oval(0, -38, 30, 31, '#34253f')
        )
      ),
    item('ticket', 365, 231, 141, 'sway')
  ),
  spokojny: card(
    'sky',
    (k, t) =>
      hills(k) +
      cabin(k, 131, 217, 0.73, { roof: 'teal' }) +
      tree(k, 46, 242, 0.5, 2 * k.swing(t)) +
      cabin(k, 329, 218, 0.61) +
      k.path('M0 251H480V360H0Z', '#8a92a4') +
      k.line('M15 301H107M160 301H247M298 301H384M435 301H492', 'paper', 7) +
      item('traffic', 413, 199, 144, 'rest', 0, 'leaf')(t, k) +
      cloud(k, 232 + 21 * k.swing(t), 69, 0.58),
    0.48
  ),
  wypaść: card(
    'sky',
    (k, t) => {
      const u = k.span(t, 0.21, 0.56);
      return (
        k.oval(243, 279, 171, 44, '#4e9fbb') +
        k.oval(256, 279, 84, 21, '#8bd3eb') +
        k.at(
          127,
          26,
          k.path('M-145-78H145V102L41 136L-145 105Z', 'blue') +
            k.path('M-81-46L114-18L95 73L-7 94L-94 57Z', 'navy') +
            k.line('M-81-37L-82 44L-2 81L83 62L105-9', '#ffc55e', 5) +
            k.oval(5, 13, 9, 9, 'gold'),
          { angle: -14 }
        ) +
        k.at(143 + 122 * u, 98 + 172 * u * u, item('key', 0, 0, 133, 'rest')(t, k), {
          angle: 180 * u,
          opacity: k.hold(t, 0.1, 0.2, 0.79, 0.92),
        }) +
        k.puff(251, 262, 47, k.span(t, 0.54, 0.73), { tone: '#bdefff' })
      );
    },
    0.48
  ),
  wspaniale: scene(
    'butter',
    pal('girl', 125, 226, 'cheer'),
    say('star', 316, 101, 186, [193, 145]),
    item('mic', 277, 233, 128, 'sway'),
    item('note', 392, 212, 92, 'bounce', 11, 'plum')
  ),
  leczenie: scene(
    'sky',
    city('doctor', 113, 181, 218),
    table(225),
    city('medicine', 294, 196, 156),
    city('capsule', 344, 279, 127, 'rock'),
    city('check', 395, 106, 82, 'show')
  ),
  własność: scene(
    'mint',
    pal('man', 128, 240, 'smile'),
    item('umbrella', 299, 178, 217, 'rock'),
    city('idCard', 342, 255, 158, 'sway')
  ),
  profil: card(
    'peach',
    (k, t) =>
      k.shadow(232, 315, 155) +
      panel(k, 223, 175, 295, 291, 'paper', 21) +
      panel(k, 223, 160, 257, 224, 'sky', 8) +
      k.path(
        'M123 268Q124 234 179 221L171 158Q127 52 228 68C278 70 282 102 281 131Q282 145 298 155Q309 165 287 168L289 178L285 183Q302 190 288 194Q295 219 262 223L244 222L242 268Z',
        '#ffc489'
      ) +
      k.path('M172 193L191 174Q202 224 256 216L242 235V268H182Z', '#dd865d') +
      k.path(
        'M169 213Q110 183 130 116Q141 76 189 73Q212 50 247 61L274 68L297 62Q293 101 256 103L222 119L205 155L187 161Z',
        '#753939'
      ) +
      k.path(
        'M149 143Q182 100 219 98Q263 104 285 77Q262 88 222 72Q179 97 147 84Q157 102 170 103Z',
        '#954627'
      ) +
      k.line('M144 137Q155 98 184 96M205 78Q221 70 241 76', '#c06e42', 7) +
      k.oval(185, 166, 21, 24, '#f8aa74') +
      k.line('M176 166Q182 149 194 165L185 172', '#be603e', 5) +
      k.line('M235 125Q252 115 272 126', '#682f29', 6) +
      k.at(
        257,
        141,
        k.oval(-2, 0, 14, 15, 'paper') +
          k.oval(2, 0, 10, 13, '#39243d') +
          k.oval(5, -4, 4, 4, 'paper'),
        { sy: 1 - 0.86 * k.beat(t, 0.54, 0.64) }
      ) +
      k.oval(235, 171, 17, 9, '#ff836c', 0.63) +
      k.line('M258 181Q266 191 286 182M280 163L284 164', '#ac453a', 4.5) +
      k.path('M178 219Q211 252 241 239L274 272H110Q118 229 178 219Z', 'blue') +
      k.line('M175 223Q201 251 241 246', '#d8f8ff', 8) +
      k.arrow(435, 115, 317, 158, { width: 12, tone: 'red', grow: 0.9 + 0.1 * k.swing(t) }),
    0.34
  ),

  pomimo: scene(
    'lilac',
    weather('rain', 47),
    pal('man', 164, 186, 'run'),
    pal('woman', 310, 197, 'run'),
    (t, k) => umbrella(k, 253, 103, 0.89, -3 * k.swing(t))
  ),
  konferencja: scene(
    'sky',
    city('screen', 165, 111, 200),
    city('chart', 164, 94, 117),
    pal('woman', 347, 188, 'talk', 239),
    (t, k) =>
      lectern(k, 337, 245, 0.56, 'teal') +
      repeat(5, (i) =>
        k.at(
          50 + i * 94,
          329,
          panel(k, 0, 9, 88, 84, 'navy', 17) + k.oval(0, -43, 36, 37, i % 2 ? 'wood' : 'cream')
        )
      )
  ),
  anioł: card(
    'sky',
    (k, t) =>
      cloud(k, 243, 284, 1.52) +
      both((s) =>
        k.at(
          237 + 55 * s,
          176,
          k.path(
            'M-6 28Q2-74 142-85Q140-57 105-37Q127-38 135-29Q108-5 80 2Q98 2 96 24Q42 63-6 28Z',
            'paper'
          ) + k.line('M30 0Q72-29 88-56', '#d5dfe8', 9),
          { sx: s, angle: s * 11 * k.swing(t, 2) }
        )
      ) +
      friend(k, t, 'bear', 239, 285, 187, { coat: 'paper', shadow: 0, mood: 'joy' }) +
      k.oval(241, 69, 64, 16, 'gold') +
      k.oval(241, 69, 49, 9, 'paper') +
      sparkle(k, 307, 64, t),
    0.46
  ),
  piekło: card('night', underworld, 0.38, 4800, 0),

  tani: scene(
    'butter',
    item('ticket', 152, 174, 226),
    city('label', 330, 147, 157, 'sway', 4, '1'),
    arrow(316, 211, 317, 277, 0, 'leaf'),
    city('coin', 389, 265, 87, 'bounce')
  ),
  tradycja: scene(
    'night',
    (t, k) => christmas(k, 150, 279, 0.91, t),
    table(235),
    item('soup', 157, 245, 167),
    (t, k) => candle(k, 319, 254, 0.78, t),
    item('again', 399, 91, 99, 'sway', -7, 'gold')
  ),
  zawodowy: scene(
    'mint',
    pal('father', 148, 231, 'smile'),
    city('briefcase', 316, 252, 159),
    item('scissors', 334, 109, 144, 'rock')
  ),
  transport: card(
    'sky',
    (k, t) =>
      hills(k) +
      k.path('M0 258H480V360H0Z', '#616982') +
      k.line('M12 328H117M193 328H284M349 328H466', 'paper', 9) +
      k.at(219 + 47 * k.swing(t), 188, movingVan(k, t), { scale: 1.75 }) +
      k.motion(90, 203, 74, { tone: 'blue' })
  ),
  lipiec: card(
    'mint',
    (k, t) =>
      page(k, 152, 166, 1.06, 7, t) +
      k.at(395, 180, trip.palm(k, t), { scale: 0.95, angle: -11 }) +
      item('suitcase', 322, 255, 108, 'rock')(t, k)
  ),
  całość: card(
    'peach',
    (k, t) => {
      const joined = k.hold(t, 0.12, 0.45, 0.72, 0.97);
      const distance = 53 * (1 - joined);
      return (
        k.shadow(237, 282, 181) +
        k.oval(237, 254, 201, 52, 'steel') +
        k.oval(237, 247, 201, 47, 'paper') +
        both((s) =>
          k.at(
            237 + s * distance,
            145,
            k.path('M-1 0H130V83Q122 128-1 128Z', 'wood') +
              k.path('M-1 70Q102 70 130 31V52Q107 91-1 91Z', 'cream') +
              k.path('M-1 91Q106 91 130 52V65Q103 101-1 101Z', 'red') +
              k.path(
                'M-1 0H130V24Q122 46 109 40Q96 32 91 49Q84 73 66 58Q55 40 39 54Q19 70-1 57Z',
                'pink'
              ) +
              k.path('M-1-52C170-52 179 41-1 41Z', 'paper') +
              k.path('M0-48C153-47 167 33 0 34Z', '#ffced2') +
              k.line('M83-32Q117-23 119-8', '#fff5dc', 6) +
              [
                [35, -32],
                [94, -9],
                [43, 15],
              ]
                .map(([x, y]) =>
                  k.at(
                    x,
                    y,
                    k.oval(0, 2, 21, 10, 'paper') +
                      k.line('M0-17Q-1-35 15-42', 'pine', 4) +
                      k.path('M1-23Q18-38 28-23Q11-13 1-23Z', 'leaf') +
                      k.oval(0, -11, 15, 16, 'red') +
                      k.oval(-4, -17, 5, 4, '#ffb8a0')
                  )
                )
                .join(''),
            { sx: s }
          )
        ) +
        k.at(390, 79, k.oval(0, 0, 39, 39, 'leaf') + k.check(0, 0, 25, 'paper'), {
          scale: k.hold(t, 0.39, 0.56, 0.74, 0.94),
        }) +
        sparkle(k, 98, 122, t, 18)
      );
    },
    0.58
  ),

  reagować: scene(
    'mint',
    neighbour('cat', 130, 299, 213, 'wow', (k, t) => ({ head: 9 * k.swing(t, 2) })),
    item('sound', 238, 93, 103, 'pulse'),
    item('soup', 337, 225, 171),
    item('exclaim', 377, 84, 81, 'bounce', 0, 'coral')
  ),
  polityk: scene(
    'sky',
    city('ballot', 343, 243, 176),
    pal('woman', 166, 218, 'talk', 284),
    city('microphone', 83, 219, 101, 'sway'),
    item('flag', 341, 103, 166, 'sway')
  ),
  wioska: card(
    'sky',
    (k, t) =>
      k.sun(68, 65, 29, t) +
      k.path('M0 148Q99 104 207 142T480 103V360H0Z', '#7fc495') +
      k.path('M0 179Q117 143 249 175T480 148V360H0Z', 'leaf') +
      fir(k, 422, 161, 0.34) +
      fir(k, 88, 173, 0.23) +
      k.shadow(343, 150, 75) +
      cabin(k, 343, 150, 0.56, { roof: 'teal' }) +
      k.shadow(156, 197, 72) +
      cabin(k, 156, 197, 0.64, { roof: 'red' }) +
      k.path('M0 218Q186 170 480 221V360H0Z', '#a0d381') +
      k.path(
        'M337 150Q418 187 371 234Q336 257 325 258L239 245L165 199H147Q136 227 191 251Q234 279 209 295L94 360H241Q283 312 278 288Q387 277 415 229Q436 181 349 150Z',
        '#ffcf81'
      ) +
      tree(k, 58, 277, 0.48, 4 * k.swing(t)) +
      k.shadow(251, 300, 112) +
      cabin(k, 252, 296, 0.83, { roof: 'coral' }) +
      fir(k, 429, 313, 0.51) +
      k.line('M320 304H401M318 318H403', 'wood', 8) +
      repeat(4, (i) => k.at(324 + 24 * i, 310, k.path('M-6 21V-17L0-27L6-17V21Z', 'wood'))) +
      daisy(k, 61, 321, 0.46, 'paper') +
      daisy(k, 97, 301, 0.38, 'gold') +
      k.puff(369, 67, 18, (2 * t) % 1) +
      k.puff(188, 95, 20, (t + 0.1) % 1),
    0.41,
    4800,
    0
  ),

  październik: card(
    'butter',
    (k, t) =>
      page(k, 164, 169, 1.09, 10, t) +
      tree(k, 369, 285, 0.73, 3 * k.swing(t), 'orange') +
      repeat(4, (i) => {
        const fall = (t + i / 4) % 1;
        return leaf(
          k,
          304 + 44 * i + 10 * k.swing(t, 2, i / 4),
          136 + 178 * fall,
          t * 360 + i * 29,
          0.49 * k.hold(fall, 0, 0.1, 0.92, 1),
          'coral'
        );
      })
  ),
  bywać: scene(
    'sky',
    item('week', 132, 121, 188),
    slide(54, 0, pal('man', 81, 163, 'run')),
    (t, k) => bar(k, 336, 189, 0.78, 11),
    item('again', 350, 90, 93, 'pulse')
  ),
  życzenie: scene(
    'night',
    neighbour('bunny', 126, 298, 213, 'calm'),
    table(248),
    (t, k) =>
      cake(k, 299, 251, 181, 1 - k.hold(t, 0.28, 0.61, 0.75, 0.98)) +
      k.puff(281, 139, 22, k.span(t, 0.46, 0.74)),
    item('star', 366, 75, 92, 'pulse')
  ),

  'modlić się': scene(
    'night',
    neighbour('bear', 142, 309, 216, 'calm', (k, t) => ({
      paws: [
        [-12, -121],
        [12, -121],
      ],
      head: 7 + 4 * k.swing(t),
    })),
    item('church', 339, 178, 177),
    item('star', 303, 61, 72, 'pulse', -9, 'gold'),
    (t, k) => candle(k, 248, 298, 0.51, t)
  ),
  tajny: scene(
    'lilac',
    item('folder', 195, 184, 277),
    item('lock', 231, 192, 161, 'rock'),
    item('cake', 357, 247, 151),
    glint(304, 85)
  ),
  normalnie: scene(
    'mint',
    item('bus', 146, 205, 216),
    item('week', 332, 102, 178),
    city('check', 346, 235, 112, 'show'),
    glint(188, 133)
  ),
  gratulacje: scene(
    'butter',
    (t, k) => streamer(k, t),
    neighbour('bear', 130, 307, 188, 'joy', () => ({
      paws: [
        [-90, -177],
        [90, -176],
      ],
    })),
    neighbour('cat', 342, 309, 187, 'proud'),
    item('medal', 341, 255, 71, 'sway'),
    item('star', 229, 160, 79, 'bounce')
  ),
  bitwa: scene(
    'peach',
    item('castle', 239, 159, 212),
    item('sword', 188, 214, 178, 'rock', 9),
    (t, k) => k.at(302, 216, things.sword(k, t), { angle: -11, sx: -1 }),
    item('shield', 239, 252, 131, 'pulse'),
    rays(238, 179, 73, 'orange')
  ),
  konkretny: scene(
    'sky',
    (t, k) => k.clock(171, 170, 127, { numerals: true, hour: 3, minute: 0, tone: 'navy' }),
    point(269, 171, -81, 133),
    city('check', 379, 81, 93, 'bounce')
  ),
  producent: scene(
    'mint',
    city('factory', 157, 146, 224),
    city('worker', 363, 202, 163),
    city('parcel', 218, 257, 107, 'rock'),
    city('gear', 329, 83, 84)
  ),
  deszcz: card(
    'sky',
    (k, t) =>
      hills(k) +
      k.rain(t, { count: 47, tone: '#3b83c6' }) +
      cloud(k, 227 + 17 * k.swing(t), 119, 1.52, 'steel') +
      k.oval(228, 310, 149, 21, '#b5eeff') +
      k.oval(216, 307, 113, 13, '#6fbce3')
  ),
  współpracować: scene(
    'sky',
    neighbour('cat', 109, 295, 205, 'smile', () => ({
      paws: [
        [-46, -78],
        [113, -103],
      ],
    })),
    neighbour('pup', 368, 296, 207, 'smile', () => ({
      paws: [
        [-103, -103],
        [60, -68],
      ],
    })),
    city('parcel', 237, 234, 147, 'rock'),
    city('gear', 193, 79, 79),
    city('gear', 263, 94, 76, 'rest', 0, 'orange')
  ),
  niemal: card(
    'mint',
    (k, t) => {
      const progress = k.ramp(t, 0.06, 0.62);
      const visible = k.hold(t, 0, 0.1, 0.76, 0.99);
      const bar = 86 + 222 * progress;
      return (
        k.path('M0 246H480V360H0Z', 'coral') +
        k.line('M0 272H480M0 329H480', 'cream', 7) +
        repeat(10, (i) =>
          panel(
            k,
            390 + 16 * (i % 2),
            255 + Math.floor(i / 2) * 19,
            16,
            19,
            ((i % 2) + Math.floor(i / 2)) % 2 ? 'navy' : 'paper',
            0
          )
        ) +
        panel(k, 239, 99, 360, 61, 'navy', 16) +
        panel(k, 239, 99, 340, 43, 'paper', 9) +
        k.at(
          0,
          0,
          panel(k, 70 + bar / 2, 99, bar, 43, 'teal', 8) +
            runner(k, t, 'bunny', 74 + 239 * progress, 309, 151, 'wow') +
            k.motion(34 + 210 * progress, 224, 45, { tone: 'teal' }),
          { opacity: visible }
        ) +
        k.arrow(394, 29, 395, 61, { tone: 'red', width: 9, grow: 0.86 + 0.13 * k.swing(t, 2) })
      );
    },
    0.59
  ),

  plaża: card(
    'sky',
    (k, t) =>
      water(k, t, 129, 'teal') +
      k.path('M-3 222Q193 172 480 249V360H-3Z', 'gold') +
      k.sun(85, 71, 29, t) +
      k.at(286, 174, trip.umbrella(k, t), { angle: 16, scale: 1.32 }) +
      k.at(
        176,
        291,
        panel(k, 0, 0, 189, 72, 'coral', 4) +
          both((s) => k.line(k.d`M${s * 67}-31V31`, 'paper', 13)),
        { angle: -13 }
      ) +
      football(k, 381, 287, 38, 53 * k.swing(t)),
    0.45,
    4700,
    0
  ),
  dziura: card(
    'peach',
    (k, t) =>
      k.shadow(215, 309, 136) +
      k.cut(k.disc(216, 236, 25), sock(k, 232, 174, 1.2, 'teal', -5)) +
      k.line(k.disc(216, 236, 27), '#237384', 6) +
      k.arrow(383, 251, 260 + 7 * k.swing(t), 235, { width: 16, tone: 'red' })
  ),
  torba: scene(
    'mint',
    shade(234, 311, 148),
    item('bag', 228, 172, 278, 'sway', -2, 'plum'),
    glint(148, 119, 24),
    glint(301, 242, 16, 0.22)
  ),
  waga: scene(
    'lilac',
    shade(221, 306, 179),
    (t, k) =>
      panel(k, 224, 269, 259, 71, 'navy') +
      panel(k, 222, 266, 145, 47, '#b9ebd0') +
      k.write('23', 224, 266, 34, 'navy'),
    item('suitcase', 219, 135, 212, 'rock')
  ),
  drobny: scene(
    'butter',
    item('lens', 290, 181, 233, 'sway'),
    city('coin', 257, 162, 69, 'rock'),
    city('stack', 111, 232, 134),
    glint(195, 114, 15)
  ),
  opowieść: scene(
    'sky',
    item('openBook', 164, 248, 196),
    neighbour('pup', 343, 287, 168, 'talk'),
    (t, k) =>
      k.speech(169, 89, 222, 114, fish(k, 0, 0, 0.92 + 0.12 * k.swing(t), t), { to: [268, 174] })
  ),
  wewnątrz: card(
    'mint',
    (k, t) =>
      k.shadow(237, 298, 157) +
      panel(k, 230, 218, 266, 142, 'blue', 25) +
      k.oval(230, 151, 134, 42, '#294771') +
      k.at(227, 164, sprout(k, t, 99, 5), { scale: 0.91 }) +
      k.path('M98 154Q226 224 365 154L357 282Q223 316 104 284Z', 'sky') +
      k.arrow(425, 71, 326, 126, { width: 12, tone: 'red', grow: 0.88 + 0.12 * k.swing(t) })
  ),
  prokurator: scene(
    'lilac',
    pal('chief', 137, 224, 'angry', 269),
    table(222),
    city('form', 204, 236, 117, 'rest', -8),
    city('scales', 333, 136, 157),
    item('question', 239, 76, 74, 'pulse')
  ),
  tona: scene(
    'sky',
    shade(233, 306, 181),
    (t, k) => paperStack(k, 173, 292, 1.13) + paperStack(k, 167, 198, 0.99, -5),
    item('cactus', 368, 217, 167, 'sway'),
    (t, k) => k.write('1000', 359, 69, 39, 'navy') + k.write('KG', 361, 113, 28, 'navy')
  ),
  konieczny: scene(
    'mint',
    item('shut', 166, 166, 241),
    slide(-81, 18, item('key', 368, 166, 136, 'rock')),
    item('exclaim', 377, 78, 84, 'pulse', 5, 'red')
  ),
  palić: card(
    'night',
    (k, t) =>
      panel(k, 240, 175, 328, 261, 'wood', 25) +
      panel(k, 240, 180, 254, 175, 'navy', 25) +
      k.line('M174 248L308 231M173 234L310 253', '#b87046', 21) +
      fire(k, 232, 241, 0.77, t) +
      fire(k, 287, 249, 0.41, t + 0.22) +
      k.line('M109 56H372', '#ffbd6d', 10) +
      sparkle(k, 98, 259, t)
  ),
  mila: scene(
    'sky',
    (t, k) =>
      hills(k) +
      tree(k, 411, 237, 0.51) +
      k.at(256, 251, trip.road(k, t), { scale: 1.49 }) +
      k.line('M167 111V302', 'wood', 19) +
      panel(k, 168, 109, 203, 123, 'blue') +
      k.write('1 MI', 142, 107, 40, 'paper') +
      k.line('M204 108H247M225 85L248 108L225 131', '#ffffff', 8),
    slide(0, -29, item('car', 264, 278, 132))
  ),
  potężny: card(
    'night',
    (k, t) => {
      const strike = k.hold(t, 0.11, 0.32, 0.44, 0.64);
      const fall = k.ramp(t, 0.22, 0.54);
      const reset = k.ramp(t, 0.76, 0.98);
      const crown =
        k.path('M-26-69L28-76L30 7L13 19L-2-2L-10 14L-25-3Z', 'wood') +
        k.path(
          'M-102-100Q-112-131-82-141Q-76-173-38-164Q3-200 33-168Q77-168 81-137Q112-105 91-67Q90-34 51-45Q19-24-11-46Q-52-30-72-60Q-111-53-102-100Z',
          'pine'
        ) +
        k.line('M-3-15V-86L-38-117M-4-55L48-103', 'wood', 14) +
        k.line('M-77-107Q-74-138-56-139M-39-149L-25-151', '#91ce8b', 7, 0.66);
      return (
        hills(k, '#405574', '#234953') +
        fir(k, 411, 269, 0.69, false, '#172a43') +
        fir(k, 44, 297, 0.62, false, '#172a43') +
        k.rain(t, { count: 51, ground: 320, tone: '#a0cbee' }) +
        cloud(k, 103 + 11 * k.swing(t), 69, 1.3, '#696987') +
        cloud(k, 361 + 8 * k.swing(t), 57, 1.73, '#697c9d') +
        k.oval(169, 146, 153, 206, 'glow', 0.79 * strike) +
        k.shadow(163, 310, 106) +
        k.path(
          'M77 316L117 281L133 164L149 191L159 166L172 203L188 180L184 258L229 301L189 295L195 322L157 300Z',
          'wood'
        ) +
        k.path('M153 206L161 172L171 212L187 184L184 264L213 292L173 276Z', '#713735') +
        k.line('M141 205L130 267L111 290', '#efac58', 8) +
        k.at(159 + 45 * fall, 181 + 48 * fall, crown, {
          angle: 76 * fall + 4 * k.swing(t, 4),
          scale: 0.91,
          opacity: 1 - reset,
        }) +
        k.at(159, 181, crown, { angle: 4 * k.swing(t, 4), scale: 0.91, opacity: reset }) +
        k.at(
          0,
          0,
          k.path('M258-15L146 84L190 89L136 183L249 69L206 63L304-12Z', 'gold') +
            k.path('M268-15L168 77L202 80L154 158L232 74L193 69L284-9Z', 'paper') +
            k.line('M170 68L137 60L111 87L83 79L57 110M237 33L274 21L289 52L318 53', 'gold', 5),
          { opacity: strike }
        ) +
        k.burst(163, 184, 47, k.span(t, 0.18, 0.57), { count: 8, width: 9, tone: 'gold' }) +
        leaf(
          k,
          319 + 45 * (fall - reset),
          128 + 9 * k.swing(t, 4),
          -23 + 114 * (fall - reset),
          0.61
        ) +
        leaf(
          k,
          78 + 49 * (fall - reset),
          113 + 10 * k.swing(t, 4),
          -169 + 42 * (fall - reset),
          0.49
        )
      );
    },
    0.43,
    5100,
    0
  ),

  spodnie: card(
    'mint',
    (k, t) =>
      k.shadow(229, 311, 152) +
      pants(k, 231, 173, 1.22, 'blue', 5 * k.swing(t)) +
      sparkle(k, 299, 84, t)
  ),
};
