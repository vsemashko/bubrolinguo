import { story } from '../phrases/stage.mjs';
import { coin, leaf, shine } from '../everyday/stage.mjs';
import { bun, chilli, soup } from '../everyday/kitchen.mjs';
import { kettle } from '../everyday/cooking.mjs';
import { boat, water } from '../world/scenery.mjs';
import { butterfly } from '../world/insects.mjs';
import { civic } from './public.mjs';
import { tree, meadow, pennant } from './trail.mjs';

function blueberry(s, x, y, size, angle) {
  return s.at(
    x,
    y,
    s.oval(3, 10, 58, 56, '#332965') +
      s.oval(0, 0, 58, 58, 'blue') +
      s.oval(9, 8, 47, 45, '#4e438a', 0.51) +
      s.path('M-29-31Q-9-27 4-45Q11-23 32-19Q13-9 12 7Q-5-7-25 1Q-19-15-29-31Z', '#312352') +
      s.oval(1, -17, 9, 10, '#7368b7') +
      shine(s, -35, -16, 0, 0.68),
    { angle, scale: size / 116 }
  );
}

function bubble(s, x, y, r) {
  return s.at(
    x,
    y,
    s.oval(0, 0, 98, 98, 'sky', 0.4) +
      s.line(s.disc(0, 0, 98), '#fffdfd', 5, 0.8) +
      s.line('M-89 14Q-100-55-39-80', '#f4acdb', 11) +
      s.line('M-49 74Q23 113 73 48', '#65c5cd', 11) +
      s.line('M30-86Q61-81 86-44', '#ffe8a7', 9) +
      s.line('M-65-32Q-55-56-32-66', '#ffffff', 14, 0.93) +
      s.oval(-72, -4, 7, 9, 'paper') +
      s.glint(61, 56, 20),
    { scale: r / 100 }
  );
}

function pickets(s, t) {
  return (
    meadow(s) +
    tree(s, 73, 239, 1.3) +
    tree(s, 417, 252, 1.12) +
    s.box(243, 193, 475, 29, 6, 'wood') +
    s.box(243, 261, 477, 29, 6, 'wood') +
    s.repeat(7, (i) =>
      s.at(
        44 + 65 * i,
        292,
        s.raised('M-25 0V-153L0-181L25-153V0Z', 'cream', 7) +
          s.line('M-7-145V-77', '#fffdfa', 7) +
          s.line('M-11-104h2M-11-34h2', '#975835', 7)
      )
    ) +
    s.bird(304, 112, 76, {
      tone: 'coral',
      wing: s.beat(t, 0.23, 0.63),
      blink: s.beat(t, 0.64, 0.73),
    })
  );
}

function bubbles(s) {
  return (
    s.oval(236, 310, 191, 21, 'shade') +
    s.line('M95 339L116 235', 'plum', 18) +
    s.line(s.disc(129, 191, 46), 'plum', 12) +
    bubble(s, 281 + 14 * s.wave, 157 - 19 * s.bob, 109) +
    bubble(s, 109, 91 + 15 * s.bob, 38) +
    bubble(s, 401, 256 + 12 * s.wave, 47)
  );
}

function necktie(s) {
  return (
    s.raised('M58 359L76 103Q84 67 156 49H327Q401 67 409 103L427 359Z', 'sky', 9) +
    s.path('M141 49L207 20H268L331 49L286 215L241 307L195 212Z', 'paper') +
    s.path('M211 50H268L287 77L240 134L193 77Z', 'steel') +
    s.at(
      239,
      110,
      s.raised('M-21 0H20L46 155L0 199L-44 155Z', 'red', 6) +
        s.path(
          'M-29 59L26 30L30 53L-33 86ZM-37 117L36 79L40 102L-41 145ZM-27 171L43 132L45 153L-11 188Z',
          '#f4996d'
        ) +
        s.raised(
          s.soft(
            [
              [-42, -41],
              [42, -41],
              [20, 13],
              [-20, 13],
            ],
            10
          ),
          'wine',
          5
        ) +
        s.line('M-24-30h35', '#f17963', 5),
      { angle: 4 * s.wave }
    ) +
    s.path('M158 49L207 20L223 58L177 122ZM324 49L270 20L255 58L305 122Z', '#ffffff') +
    s.glint(257, 88, 11)
  );
}

function pumpkin(s) {
  const u = s.swing(s.t, 2);
  return (
    s.shadow(241, 301, 174) +
    s.line('M231 120Q218 72 253 46', 'pine', 23) +
    s.line('M225 90Q225 70 245 54', 'leaf', 7) +
    leaf(s, 249, 61, 24 + 6 * u, 1.35) +
    s.line('M208 109C191 32 133 102 169 107Q184 109 173 86', 'leaf', 7) +
    [0, 4, 1, 3, 2]
      .map((i) =>
        s.at(
          240 + (i - 2) * 47,
          196 + 2 * u,
          s.oval(0, 4, 72, 97, '#ae4c19') +
            s.oval(-4, -2, 70, 95, 'orange') +
            s.line('M-49-33Q-41-66-22-75', '#ffdd8d', 10, 0.9),
          { angle: (i - 2) * 6, sy: 1.13 - 0.075 * Math.abs(i - 2) }
        )
      )
      .join('') +
    s.glint(201, 119, 15)
  );
}

function skull(s) {
  return (
    s.shadow(246, 315, 152) +
    s.at(
      238,
      172,
      s.raised(
        'M-74 60Q-123 51-122-28C-123-164 120-172 124-32Q129 50 75 58L68 108Q65 128 45 131H-46Q-67 130-69 111Z',
        'paper',
        10,
        '#ae8797'
      ) +
        s.both((d) =>
          s.at(
            d * 53,
            -8,
            s.oval(0, 0, 42, 45, '#d5af9c') +
              s.oval(0, 4, 39, 41, '#494063') +
              s.line('M-26-16Q-15-32 4-28', '#726999', 6)
          )
        ) +
        s.path('M0 21Q-38 76-5 60L0 56Q30 73 18 42Z', '#68405a') +
        s.line('M-60 83Q1 92 61 83M-34 75v39M0 76v42M35 74v40', '#a9786c', 6) +
        s.line('M-83-70Q-68-99-27-105', '#ffffff', 12) +
        s.glint(66, -86, 17),
      { angle: 4 * s.wave }
    )
  );
}

export const pictures = {
  uroda: story(
    'rose',
    (s) =>
      s.portrait('fox', 'glad', 178, 173, 213) +
      s.item('flower', 102, 79, 99, 5 * s.wave) +
      s.item('mirror', 355, 218, 162, 9) +
      s.stars(233, 153, 148)
  ),
  krawat: story('butter', necktie),
  dynia: story('mint', pumpkin),
  czaszka: story('lilac', skull),
  biegun: story(
    'night',
    (s) =>
      s.moon(79, 70, 37) +
      s.item('globe', 243, 210, 270, 5 * s.bob) +
      s.oval(246, 106, 52, 22, 'paper') +
      pennant(s, s.t, 235, 114, 97) +
      s.snow(s.t, { count: 27 })
  ),
  dworzec: story(
    'sky',
    (s) =>
      s.box(244, 161, 377, 197, 18, 'cream') +
      s.box(245, 74, 401, 35, 13, 'red') +
      s.both(
        (d) =>
          s.box(241 + 122 * d, 174, 88, 133, 37, 'navy') +
          s.box(241 + 122 * d, 162, 66, 106, 24, 'sky')
      ) +
      s.box(241, 181, 137, 231, 51, 'teal') +
      s.box(240, 198, 112, 165, 44, 'navy') +
      s.line('M210 281L161 361M268 281L318 361', 'navy', 10) +
      s.line('M185 328H294M170 349H308', 'wood', 8) +
      s.item('clock', 241, 66, 109, 0, { speed: 0.5 }) +
      s.item('train', 239, 241 - 6 * s.accent, 172)
  ),
  stołek: story(
    'peach',
    (s) =>
      s.shadow(235, 297, 165) +
      s.line('M192 132L168 251M291 123L322 255', '#914629', 26) +
      s.line('M138 123L100 294M336 126L369 294', 'wood', 29) +
      s.line('M123 224H352', 'wood', 19) +
      s.oval(241, 121, 147, 51, '#8e4328') +
      s.oval(240, 105, 149, 53, 'wood') +
      s.oval(241, 100, 131, 39, '#f1b571') +
      s.line('M157 111Q213 121 275 104T320 93', '#c77c46', 7) +
      s.glint(137, 82, 17)
  ),
  pozory: story(
    'mint',
    (s) =>
      s.pal('wolf', 'shock', 180, 318, 241, { pose: 'shy', lean: -4 * s.bob }) +
      s.at(365 + 15 * s.wave, 106 - 23 * s.bob, butterfly(s, s.t), { scale: 0.54 }),
    0.46
  ),
  woń: story(
    'butter',
    (s) =>
      s.table(266) +
      bun(s, 161, 194, 1.07, -5) +
      s.steam(169, 94, s.t, { size: 56 }) +
      s.oval(364, 241, 50, 33, 'teal') +
      s.portrait('dog', 'joy', 360, 194, 135, { angle: -9 }) +
      s.oval(325, 264, 16, 12, 'cream') +
      s.oval(401, 264, 16, 12, 'cream') +
      s.line(
        'M230 116Q323 51 334 113Q339 156 302 133Q277 116 307 113',
        'paper',
        8,
        0.55 + 0.43 * s.accent
      )
  ),
  zasadzka: story(
    'night',
    (s) =>
      s.moon(404, 65, 39) +
      s.item('pine', 236, 170, 263) +
      s.both((d) =>
        s.portrait(
          d === 1 ? 'mouse' : 'rabbit',
          'puzzled',
          235 + 143 * d,
          235 - 25 * s.accent,
          121,
          { angle: 9 * d }
        )
      ) +
      s.box(239, 302, 505, 103, 10, 'pine') +
      s.item('gift', 247, 250, 104)
  ),
  pamiętnik: story(
    'rose',
    (s) =>
      s.shadow(247, 300, 169) +
      s.item('book', 209, 168, 288, -9, { mark: 'heart', tone: 'plum' }) +
      s.item('lock', 288, 194, 111, -11) +
      s.item('pen', 366, 199, 161, 5 * s.wave) +
      s.glint(283, 151, 14)
  ),
  fabuła: story(
    'lilac',
    (s) =>
      s.item('film', 222, 108, 159) +
      s.box(240, 242, 444, 131, 9, 'navy') +
      s.repeat(
        3,
        (i) =>
          s.box(97 + 143 * i, 240, 126, 101, 6, 'paper') +
          s.item(['case', 'car', 'house'][i], 98 + 143 * i, 237, 105, 4 * s.swing(s.t, 2, i / 6))
      ) +
      s.repeat(20, (i) => s.box(42 + i * 21, 302, 12, 8, 1, 'paper'))
  ),
  listonosz: story(
    'sky',
    (s) =>
      meadow(s) +
      civic(s, 'postbox', 356, 213, 181) +
      civic(s, 'courier', 144, 187, 209, 0, 'wave') +
      s.item('envelope', 245, 199 - 19 * s.hop, 137, -9)
  ),
  mielizna: story(
    'sky',
    (s) =>
      s.sun(396, 63, 28, s.t) +
      water(s, s.t, 159) +
      s.oval(221, 246, 195, 66, 'gold') +
      s.oval(219, 232, 185, 59, 'cream') +
      boat(s, 234, 201, 1.53, 12 + 2 * s.wave) +
      s.line('M110 251h29M301 271h24M150 274h13', 'wood', 6, 0.51)
  ),
  rozkosz: story(
    'peach',
    (s) =>
      s.pal('cat', 'delight', 245, 305, 224, { pose: 'cheer', jump: 24 * s.hop }) +
      s.both((d) =>
        s.item('heel', 230 + 149 * d, 243 + 22 * s.wave * d, 136, 68 * d + 26 * s.bob)
      ) +
      s.item('heart', 136, 76, 74) +
      s.stars(233, 147, 161)
  ),
  płot: story('sky', (s) => pickets(s, s.t)),
  lada: story(
    'butter',
    (s) =>
      civic(s, 'cashier', 224, 141, 206) +
      s.box(234, 275, 414, 127, 11, 'wood') +
      s.box(234, 268, 377, 81, 8, 'cream') +
      s.raised(s.pill(234, 202, 441, 30, 9), 'teal', 7) +
      s.item('bag', 97, 153, 95, -3) +
      civic(s, 'calculator', 371, 145, 112, 3 * s.wave)
  ),
  bańka: story('lilac', bubbles),
  ukrop: story(
    'sky',
    (s) =>
      kettle(s, 303, 206, 0.81, s.t) +
      s.steam(160, 131, s.t, { size: 75 }) +
      s.item('tea', 97, 239, 164, -6) +
      s.item('fire', 393, 254, 96, 6 * s.bob)
  ),
  frajer: story(
    'peach',
    (s) =>
      s.pal('dog', 'oops', 111, 309, 207, { pose: 'shy' }) +
      s.item('water', 339, 218, 196, 2 * s.wave) +
      s.item('cash', 316, 84, 171, 8, { amount: 20 }) +
      s.item('surprise', 173, 70, 91)
  ),
  krewny: story(
    'mint',
    (s) =>
      s.line('M241 96v61H116v71M241 157H362v71', 'pine', 11) +
      s.portrait('bear', 'glad', 239, 75, 111) +
      s.portrait('bear', 'joy', 115, 241, 131) +
      s.portrait('bear', 'proud', 363, 241, 132) +
      s.item('heart', 237, 160, 63, 9 * s.wave)
  ),
  jagoda: story(
    'peach',
    (s) =>
      s.shadow(241, 287, 194) +
      leaf(s, 233, 128, -25 + 6 * s.wave, 2.52) +
      leaf(s, 218, 132, 226, 1.91) +
      blueberry(s, 152, 201, 178, -19) +
      blueberry(s, 312, 202, 173, 18) +
      blueberry(s, 239, 139 - 9 * s.bob, 194, -6) +
      s.glint(193, 114, 17)
  ),
  uprawa: story(
    'sky',
    (s) =>
      s.item('sun', 76, 59, 98) +
      s.raised('M58 237H422L392 319H87Z', 'wood', 9) +
      s.box(239, 233, 391, 31, 9, 'orange') +
      s.repeat(3, (i) =>
        s.at(
          131 + 108 * i,
          222,
          s.line('M0 0V-100', 'pine', 7) +
            leaf(s, 0, -38, 214, 0.91) +
            leaf(s, 0, -76, -13, 0.86) +
            chilli(s, 20, -86, 0.48, 18 * s.bob),
          { scale: 0.65 + 0.22 * i + 0.13 * s.accent }
        )
      )
  ),
  chytry: story(
    'butter',
    (s) =>
      s.pal('fox', 'skeptic', 224, 308, 249, { pose: 'hug', look: 1 }) +
      s.item('coins', 225, 240, 141) +
      coin(s, 369, 285 - 22 * s.hop, 35, -0.18 * s.bob) +
      s.glint(215, 195)
  ),
  chudy: story(
    'mint',
    (s) =>
      s.table(294) +
      soup(s, 187, 186, 0.94, s.t) +
      s.item('butter', 370, 121, 139) +
      s.item('no', 371, 110, 148, 8 * s.wave)
  ),
  niedbały: story(
    'rose',
    (s) =>
      s.raised('M109 320Q113 237 225 233Q355 235 360 323Z', 'teal', 6) +
      s.portrait('dog', 'oops', 227, 187, 226) +
      s.repeat(5, (i) =>
        s.at(169 + i * 28, 126, s.path('M-18 17Q-30-13 9-74Q4-31 31 16Z', 'wood'), {
          angle: 21 * (i - 2) + s.wave * 9,
        })
      ) +
      s.line('M166 300l-3 23M254 299l5 23', '#e9fff0', 6) +
      s.line('M156 301l23 5M240 311l25-9M267 291l18 13', '#90502d', 5) +
      civic(s, 'scissors', 396, 241, 125, 23)
  ),
  przytomny: story('sky', (s) => {
    const awake = s.hold(s.t, 0.18, 0.39, 0.78, 0.96);
    return (
      s.shadow(237, 321, 183) +
      s.line('M147 24H392M230 25L179 67M297 25L254 67', 'navy', 8) +
      s.box(245, 291, 273, 58, 28, 'navy') +
      s.raised(s.pill(230, 177, 359, 242, 48), 'coral', 7) +
      s.box(230, 158, 326, 154, 26, 'navy') +
      s.box(230, 158, 311, 137, 19, 'sky') +
      s.clip(
        s.pill(230, 158, 311, 137, 19),
        s.at(
          225,
          181 - 17 * awake,
          s.box(0, 68, 124, 80, 30, 'teal') +
            s.portrait('cat', awake > 0.45 ? 'amazed' : 'sleep', 0, 0, 137, {
              angle: 10 - 13 * awake,
            })
        )
      ) +
      s.line('M136 88V228M311 88V228', 'navy', 12) +
      s.line('M59 249H400', 'gold', 16) +
      s.both((d) => s.oval(230 + d * 121, 279, 18, 10, 'paper')) +
      s.at(333, 113, s.item('surprise', 0, 0, 74), { angle: 12, scale: awake }) +
      s.line('M22 133H80M-4 158H41M24 181H61', '#4c8bbe', 8, 0.6 + 0.28 * s.bob)
    );
  }),
  owocny: story(
    'mint',
    (s) =>
      s.line('M221 296V156M221 187L141 133M218 202L324 142', 'wood', 29) +
      s.oval(223, 138, 169, 96, 'leaf') +
      s.shadow(232, 310, 162) +
      s.repeat(5, (i) =>
        s.item('apple', 105 + i * 60, 124 + 57 * (i % 2) + 8 * s.swing(s.t, 2, i * 0.2), 75)
      ) +
      s.item('tick', 337, 262, 103, -7)
  ),
  hodować: story(
    'butter',
    (s) =>
      s.item('fridge', 189, 172, 301) +
      s.box(189, 216, 164, 132, 9, 'navy') +
      s.item('cheese', 187, 224, 124) +
      s.line('M346 228L412 289', 'navy', 27) +
      s.oval(320, 173, 88, 84, 'navy') +
      s.oval(320, 172, 76, 73, '#e1fbff') +
      s.clip(
        s.disc(320, 172, 72),
        s.item('cheese', 302, 236, 205) +
          s.repeat(5, (i) =>
            s.at(
              273 + i * 24,
              202,
              s.line('M0 0L-5-37', 'pine', 5) +
                s.oval(-5, -38, 11, 11, i % 2 ? 'leaf' : 'teal') +
                s.oval(-7, -41, 3, 3, 'paper'),
              { angle: -14 + i * 6, sy: 0.48 + (i % 3) * 0.35 + 0.46 * s.accent }
            )
          )
      ) +
      s.line('M271 145Q288 116 315 115', '#fffefa', 8) +
      s.glint(376, 124, 16)
  ),
  kpić: story(
    'lilac',
    (s) =>
      s.pal('pup', 'puzzled', 101, 312, 165, { pose: 'shrug' }) +
      civic(s, 'espresso', 325, 202, 200) +
      s.item('tears', 330, 123, 128, 5 * s.bob) +
      coin(s, 190, 224, 31, 0)
  ),
  ubliżać: story(
    'peach',
    (s) =>
      s.pal('wolf', 'mad', 115, 300, 177, { pose: 'point' }) +
      s.pal('fox', 'cry', 373, 315, 166, { side: -1 }) +
      s.speech(
        230,
        81,
        210,
        105,
        s.item('bolt', -57, 0, 62) +
          s.item('knot', 0, 0, 62, 7 * s.bob) +
          s.item('fire', 60, 0, 60),
        { to: [131, 147] }
      )
  ),
};
