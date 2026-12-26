import { story } from './stage.mjs';

function needle(s, x, y, size, angle) {
  return s.at(
    x,
    y,
    s.path('M-3-31Q0-45 3-31L0 47Z', 'navy') +
      s.line(s.pill(0, -35, 7, 18, 4), 'navy', 3) +
      s.line('M1-36Q21-54 31-37T64-35', 'coral', 4),
    { angle, scale: size / 100 }
  );
}

function mill(s) {
  return s.at(
    343,
    197,
    s.raised('M-52 96L-30-31H30L52 96Z', 'cream', 7) +
      s.path('M-44-31L-8-73Q0-81 9-73L44-31Z', 'coral') +
      s.box(0, 66, 34, 57, 15, 'wood') +
      s.at(
        0,
        -18,
        s.repeat(4, (i) =>
          s.at(
            0,
            0,
            s.line('M0 0V-101', 'wood', 8) +
              s.box(11, -65, 22, 70, 3, 'paper') +
              s.line('M0-89h22M0-65h22M0-42h22', '#c89f71', 4),
            { angle: i * 90 }
          )
        ),
        { angle: 90 * s.t }
      ) +
      s.oval(0, -18, 12, 12, 'navy')
  );
}

function target(s, x, y, w) {
  const shot = s.hold(s.t, 0.12, 0.32, 0.82, 0.96);
  return (
    s.shadow(x, y + w * 0.46, w * 0.44) +
    s.item('target', x, y, w, 4 * s.ring) +
    s.item('dart', x + w * 0.21 + 200 * (1 - shot), y - w * 0.2 - 126 * (1 - shot), w * 0.49) +
    s.burst(x, y, w * 0.2, s.span(s.t, 0.32, 0.59))
  );
}

export const pictures = {
  'bułka z masłem': story(
    'mint',
    (s) =>
      s.shadow(232, 303, 192) +
      s.item('bread', 222, 211, 313, -2) +
      s.item('butter', 214, 89 + 40 * s.accent, 126, 5 * s.ring) +
      s.item('tick', 382, 107, 91 + 10 * s.hop) +
      s.glint(150, 133)
  ),
  'trzymać kciuki': story(
    'lilac',
    (s) =>
      s.both((i) =>
        s.at(
          238 + 97 * i,
          210 - 16 * s.hop,
          s.raised('M-40 188L-48 38H51L43 188Z', i === 1 ? 'teal' : 'coral', 7) +
            s.box(0, 61, 113, 29, 12, 'paper') +
            s.raised(s.pill(0, -4, 126, 108, 33), 'orange', 7) +
            s.box(0, -30, 42, 99, 20, 'gold') +
            s.repeat(3, (j) => s.raised(s.pill(19, 31 * j - 45, 112, 30, 15), 'orange', 3)) +
            s.line('M-20-50H15', '#ffdd8f', 6),
          { sx: i, angle: 10 * i * s.bob }
        )
      ) +
      s.item('heart', 239, 74 - 10 * s.hop, 83 + 8 * s.bob) +
      s.stars(245, 135, 177)
  ),
  'robić z igły widły': story(
    'sky',
    (s) =>
      needle(s, 84, 186, 164, 5 * s.wave) +
      s.arrow(147, 201, 211, 166, { bend: 40, width: 12, grow: 0.58 + 0.42 * s.accent }) +
      s.at(
        327,
        188,
        s.line('M0 124V-24', 'wood', 21) +
          s.line('M-56-120V-56Q-56-36 0-30Q56-36 56-56V-120M0-30V-123', 'navy', 14) +
          s.line('M-60-111V-71M-4-109V-68M52-112V-74', 'steel', 5),
        { angle: 8, scale: 0.67 + 0.33 * s.accent }
      )
  ),
  'owijać w bawełnę': story(
    'butter',
    (s) =>
      s.pal('panda', 'puzzled', 112, 310, 172, { pose: 'think', head: 6 * s.wave }) +
      s.say('why', 139, 75, 136, 135, 171) +
      s.set('lamp', 339, 304, 231, { height: 0.43 }) +
      s.line('M325 217Q287 202 262 251', 'wood', 5) +
      s.item('price', 239, 256, 123, 12 - 7 * s.bob) +
      s.repeat(3, (i) =>
        s.at(
          224 + i * 28,
          227 + 7 * (i % 2),
          s.path(s.scallop(0, 0, 21, 8), '#c9bcb0') + s.path(s.scallop(0, -4, 21, 8), 'paper'),
          { scale: s.hold(s.t, 0.07 + 0.07 * i, 0.27 + 0.07 * i, 0.7, 0.98) }
        )
      )
  ),
  'wpaść jak śliwka w kompot': story(
    'butter',
    (s) => {
      const fruit = s.item('plum', 233, 92 + 112 * s.accent - 30 * s.hop, 120, 17 * s.ring);
      return (
        s.shadow(240, 305, 158) +
        s.raised('M108 143H372L345 293Q240 316 135 293Z', 'paper', 8) +
        s.oval(240, 144, 132, 34, 'steel') +
        s.oval(240, 148, 121, 26, 'wine') +
        fruit +
        s.path('M122 151Q237 195 358 151L337 281Q236 300 145 281Z', 'red', 0.67) +
        s.line('M150 188L161 256', '#fff4d6', 13, 0.9) +
        s.both((i) => s.item('drop', 237 + 95 * i, 134 - 55 * s.hop, 61 * s.hop, 20 * i)) +
        s.item('surprise', 376, 89, 80 * s.accent, 12)
      );
    },
    0.29
  ),
  'spaść z nieba': story('sky', (s) => {
    const down = s.hold(s.t, 0.06, 0.35, 0.81, 0.99);
    return (
      s.item('cloud', 306, 70, 201) +
      s.actor('dzejson', 'glad', s.t, { x: 339, y: 308, height: 208, lift: 84 * (1 - down) }) +
      s.pal('mouse', down > 0.6 ? 'glad' : 'worry', 100, 317, 149, { pose: 'cheer' }) +
      s.item('case', 206, 241 - 55 * down, 112, 7 * s.wave) +
      s.item('case', 266, 274, 114, 0, { tone: 'coral' }) +
      s.item('case', 164, 290, 101, -6, { tone: 'plum' }) +
      s.puff(335, 304, 58, s.span(s.t, 0.31, 0.57))
    );
  }),
  'rzucać słowa na wiatr': story(
    'sky',
    (s) =>
      s.pal('cat', 'talk', 117, 324, 213, { pose: 'show' }) +
      s.repeat(3, (i) => {
        const f = (s.t + i / 3) % 1;
        return s.item(
          'chat',
          190 + 246 * f,
          148 - 89 * f + 17 * s.swing(f, 2),
          84 - 25 * f,
          -32 * f,
          { tone: ['teal', 'blue', 'plum'][i], opacity: s.hold(f, 0, 0.13, 0.8, 1) }
        );
      }) +
      s.line('M228 184Q250 200 321 172T424 158Q456 141 418 124M251 211Q284 222 376 186', '#fff', 8)
  ),
  'nabić w butelkę': story(
    'mint',
    (s) =>
      s.pal('fox', 'wink', 353, 302, 223, { pose: 'point', side: -1 }) +
      s.table(277) +
      s.item('bottle', 134, 185, 276, -6 + 4 * s.wave) +
      s.portrait('mouse', 'worry', 134, 224, 83, { angle: -7 }) +
      s.item('coin', 207 + 86 * s.accent, 203 + 72 * s.accent, 94, 12 * s.wave) +
      s.item('coins', 378, 278, 113) +
      s.glint(378, 234)
  ),
  'lać wodę': story(
    'mint',
    (s) =>
      s.item('openBook', 250, 254, 233) +
      s.item('bottle', 137, 108, 176, 115 + 13 * s.bob) +
      s.line('M213 145Q261 159 257 220', 'sky', 15) +
      s.oval(238, 297, 138 + 39 * s.accent, 28, 'blue', 0.34) +
      s.repeat(3, (i) => {
        const f = (s.t * 2 + 0.38 * i + 0.09) % 1;
        return s.item('drop', 281 + i * 42, 203 + 52 * f, 30, 12, {
          opacity: s.hold(f, 0, 0.14, 0.85, 1),
        });
      })
  ),
  'co ma piernik do wiatraka': story(
    'sky',
    (s) =>
      s.shadow(113, 279, 90) +
      s.item('gingerbread', 113, 198, 168, 12 * s.wave) +
      s.item('why', 215, 86, 99, 8 * s.bob) +
      mill(s)
  ),
  'pójść po rozum do głowy': story(
    'sky',
    (s) =>
      s.item('mountains', 338, 142, 214) +
      s.pal('bear', 'think', 139, 314, 191, { pose: 'think' }) +
      s.say('bulb', 176, 77, 145, 179, 161, { think: true }) +
      s.item('boat', 330, 251, 181, 4 * s.wave) +
      s.item('price', 389, 223, 85, -17 + 6 * s.bob)
  ),
  'dolać oliwy do ognia': story(
    'dusk',
    (s) =>
      s.shadow(232, 304, 168) +
      s.line('M105 300L333 251M114 254L338 301', 'wood', 30) +
      s.item('fire', 221, 218 - 28 * s.accent, 132 + 98 * s.accent, 6 * s.bob) +
      s.item('bottle', 362, 82, 147, -109 - 10 * s.bob, { tone: 'leaf', oil: true }) +
      s.line('M297 108Q273 116 267 154', 'gold', 11) +
      s.burst(210, 179, 93, s.span(s.t, 0.16, 0.61), { tone: 'gold' })
  ),
  'wyjść na jaw': story(
    'peach',
    (s) =>
      s.item('shop', 137, 129, 196) +
      s.pal('rabbit', 'shock', 363, 315, 212, { pose: 'shy', jump: 15 * s.hop }) +
      s.set('bag', 145, 313, 151) +
      s.item('dumpling', 153 + 63 * s.accent, 250 - 82 * s.accent, 131, 7 * s.bob) +
      s.burst(216, 168, 58, s.span(s.t, 0.22, 0.85), { tone: 'orange' })
  ),
  'nie mój cyrk, nie moje małpy': story(
    'sky',
    (s) =>
      s.path('M39 144L156 43L272 144V290H39Z', 'paper') +
      s.repeat(3, (i) =>
        s.path(s.d`M${39 + 77 * i} 290V144L156 43L${77 + 77 * i} 144V290Z`, 'coral')
      ) +
      s.item('monkey', 113, 196, 104, -12 * s.bob) +
      s.item('monkey', 212, 149 + 19 * s.bob, 77, 13) +
      s.pal('cat', 'proud', 357 + 13 * s.wave, 320, 196, { pose: 'run', head: -9 })
  ),
  'upiec dwie pieczenie na jednym ogniu': story(
    'night',
    (s) =>
      s.item('fire', 239, 248, 172 + 12 * s.bob, 5 * s.wave) +
      s.line('M52 136H425M67 117V309M406 117V309', 'wood', 14) +
      s.both((i) => s.item('meat', 237 + i * 83, 131, 158, -13 * i + 9 * s.wave)) +
      s.glint(288, 75, 16) +
      s.glint(105, 65, 21, 0.29)
  ),
  'kupić kota w worku': story(
    'lilac',
    (s) =>
      s.shadow(217, 308, 148) +
      s.portrait('cat', 'wink', 210, 194 - 71 * s.accent, 148, { angle: 5 * s.wave }) +
      s.raised(
        'M113 136L288 136L271 172C402 310 234 317 146 303C68 295 102 214 143 174Z',
        'wood',
        11
      ) +
      s.line('M131 157Q198 173 280 157', 'gold', 14) +
      s.item('price', 297, 194, 88, 41) +
      s.item('coins', 382, 262, 123)
  ),
  'mieć pełne ręce roboty': story(
    'sky',
    (s) =>
      s.pal('bear', 'worry', 234, 318, 229, { pose: 'show', lean: 3 * s.bob }) +
      s.item('pine', 380, 129, 181, 10 + 6 * s.wave) +
      s.item('bag', 355, 255, 124, -6 * s.bob) +
      s.item('gift', 106, 216, 130, 5 * s.ring) +
      s.item('box', 113 + 6 * s.wave, 112, 107, 8 * s.ring) +
      s.item('drop', 172, 117, 43)
  ),
  'wziąć nogi za pas': story(
    'butter',
    (s) => {
      const dash = s.hold(s.t, 0.21, 0.51, 0.78, 1);
      return (
        s.item('car', 125, 223, 191) +
        s.item('page', 131, 99, 149, -11) +
        s.item('coins', 170, 128, 79) +
        s.pal('rabbit', 'shock', 252 + 119 * dash, 299, 175, {
          pose: 'run',
          jump: 22 * Math.abs(s.bob),
          side: 1,
          lean: 11 * dash,
        }) +
        s.motion(312, 225, 95, { opacity: dash }) +
        s.puff(286, 301, 43, s.span(s.t, 0.24, 0.72))
      );
    },
    0.49
  ),
  'szukać igły w stogu siana': story(
    'sky',
    (s) =>
      s.shadow(214, 305, 184) +
      s.raised('M49 288Q110 70 198 65Q321 64 382 292Z', 'gold', 10) +
      s.repeat(25, (i) =>
        s.at(
          197 + ((i % 5) - 2) * (23 + 8 * Math.floor(i / 5)),
          97 + 43 * Math.floor(i / 5),
          s.line('M-9-14L9 16', i % 3 ? '#d59034' : '#ffeba0', 7),
          { angle: i % 2 ? 7 : 109 }
        )
      ) +
      s.item('lens', 292 + 18 * s.wave, 191, 205, -4 * s.wave) +
      needle(s, 267 + 18 * s.wave, 166, 91, 37)
  ),
  'szukać dziury w całym': story(
    'peach',
    (s) =>
      s.raised(s.pill(191, 178, 262, 262, 13), 'paper', 8) +
      s.item('pizza', 192, 180, 244, 4 * s.wave) +
      s.item('lens', 330 - 61 * s.accent, 163 + 42 * s.wave, 185, -10) +
      s.at(
        309 - 61 * s.accent,
        148 + 42 * s.wave,
        s.oval(0, 0, 49, 49, 'gold') +
          s.oval(5, 3, 28, 27, 'coral') +
          s.line('M-38-16Q-30-34-12-36', '#fff6bd', 8) +
          s.oval(0, 1, 6, 6, 'wine')
      ) +
      s.item('why', 391, 92, 81, 12)
  ),
  'od deski do deski': story(
    'mint',
    (s) => {
      const leaf = s.hold(s.t, 0.13, 0.6, 0.86, 1);
      return (
        s.pal('bear', 'serious', 226, 318, 257, { pose: 'hug', look: 2 * leaf - 1 }) +
        s.table(271) +
        s.item('openBook', 235, 248, 213) +
        s.at(
          235,
          248,
          s.path('M0-57Q31-96 91-83V41Q39 27 0 59Z', 'cream') +
            s.line('M11-42Q37-64 71-56M11-21Q48-40 69-32', '#bb9e86', 8),
          { sx: 1 - 2 * leaf, opacity: 1 - Math.abs(1 - 2 * leaf) ** 5 }
        ) +
        s.line('M146 318H331', '#937460', 6) +
        s.line(s.d`M146 318H${146 + 185 * leaf}`, '#9de486', 7)
      );
    },
    0.51
  ),
  'na pierwszy rzut oka': story('lilac', (s) => {
    const angle = 1 - 1.31 * s.accent;
    return (
      s.pal('mouse', 'puzzled', 97, 309, 162, { pose: 'think', lean: 10 * s.accent }) +
      s.shadow(335, 317, 111) +
      s.box(327, 175, 166, 269, 17, 'teal') +
      s.box(327, 133, 144, 157, 8, 'paper') +
      s.box(328, 125, 133, 133, 8, '#bde6f8') +
      s.line('M265 146H387M266 189H388', '#fffbeb', 7) +
      s.at(250, 126, s.box(73, 0, 147, 160, 11, 'teal') + s.line('M115-42V12', 'paper', 11), {
        sx: angle,
      }) +
      s.item('why', 151, 81, 104, -4 * s.ring)
    );
  }),
  'na czarną godzinę': story(
    'night',
    (s) =>
      s.item('moon', 75, 68, 93) +
      s.item('clock', 379, 89, 145, 3, { tone: 'plum', hour: 10, speed: 0.16 }) +
      s.item('chocolate', 204, 85 + 48 * s.accent, 173, -11 + 4 * s.ring) +
      s.item('case', 213, 225, 242, 3 * s.wave) +
      s.item('lock', 273, 243, 92, 8 * s.wave) +
      s.glint(158, 95)
  ),
  'jak grom z jasnego nieba': story(
    'sky',
    (s) =>
      s.item('sun', 372, 91, 139) +
      s.pal('dog', 'shock', 264, 320, 183, { pose: 'shy', lean: 4 * s.ring }) +
      s.item('bolt', 158, 115, 184 + 30 * s.hop, -13 * s.ring) +
      s.burst(145, 117, 91, s.span(s.t, 0.14, 0.56))
  ),
  'strzał w dziesiątkę': story(
    'mint',
    (s) =>
      target(s, 193, 177, 278) +
      s.set('headphones', 360, 311, 148, { angle: 6 * s.ring }) +
      s.glint(95, 99)
  ),
  'prosto z mostu': story(
    'sky',
    (s) =>
      s.pal('fox', 'serious', 120, 296, 197, { pose: 'point' }) +
      s.pal('dog', 'shock', 359, 288, 177, { pose: 'show', side: -1 }) +
      s.say('cake', 245, 86, 147, 172, 168) +
      s.table(266) +
      s.item('soup', 273, 247, 181, 4 * s.ring) +
      s.item('why', 400, 67, 86, -7 * s.wave)
  ),
  'kropla w morzu': story(
    'sky',
    (s) =>
      s.item('drop', 240, 83 + 136 * s.accent, 90 - 24 * s.accent) +
      s.repeat(5, (i) =>
        s.at(
          0,
          207 + 35 * i,
          s.path(
            'M-60 0Q-25-24 10 0T80 0T150 0T220 0T290 0T360 0T430 0T500 0V60H-60Z',
            ['sky', 'blue', 'teal', 'blue', 'navy'][i]
          ),
          { sx: 1 + 0.05 * s.bob }
        )
      ) +
      s.oval(240, 218, 87 * s.accent, 8, '#e1fdff', 0.6),
    0.21,
    4200,
    0
  ),
  'mieć związane ręce': story(
    'rose',
    (s) =>
      s.both((i) =>
        s.item('palm', 240 + 58 * i + 7 * i * s.bob, 210, 210, -6 * i, { flip: i === 1 })
      ) +
      s.item('rope', 237, 247, 285, 3 * s.bob) +
      s.item('lock', 240, 252, 95, 11 * s.ring)
  ),
  'burza w szklance wody': story(
    'lilac',
    (s) =>
      s.shadow(235, 314, 146) +
      s.item('water', 236, 178, 308, 3 * s.wave) +
      s.item('storm', 231, 142, 164, 6 * s.ring) +
      s.line('M169 233Q186 248 219 236T298 231', '#fff', 7)
  ),
  'mieć z głowy': story(
    'mint',
    (s) =>
      s.pal('cat', s.accent > 0.42 ? 'relief' : 'worry', 169, 319, 197, { pose: 'lower' }) +
      s.item('bag', 167 + 184 * s.accent, 85 + 156 * s.accent - 42 * s.hop, 142, 8 * s.ring) +
      s.item('tick', 349, 94, 105 * s.accent)
  ),
  'utknąć w martwym punkcie': story(
    'peach',
    (s) =>
      s.line('M44 277H422', 'paper', 29) +
      s.item('car', 148 + 36 * s.accent + 4 * s.ring, 203, 203) +
      s.repeat(6, (i) =>
        s.raised(s.pill(337 + 64 * (i % 2), 94 + 66 * Math.floor(i / 2), 59, 62, 7), 'coral', 4)
      ) +
      s.item('stop', 344, 163, 99) +
      s.puff(60, 249, 28, (2 * s.t) % 1)
  ),
  'od ręki': story(
    'sky',
    (s) =>
      s.hand(146, 199, 168, { pose: 'open', whose: 'rudek', angle: -73 }) +
      s.item('key', 235, 130 + 13 * s.hop, 154, 6 * s.ring) +
      s.item('bolt', 392, 123, 100, 10) +
      s.motion(200, 121, 69, { tone: '#ffffff' })
  ),
  'na oko': story(
    'butter',
    (s) =>
      s.item('eye', 118, 143, 168, -9 * s.wave) +
      s.item('soup', 292, 248, 171) +
      s.item('salt', 337, 90, 114, -118 - 13 * s.bob) +
      s.repeat(9, (i) => {
        const f = (3 * s.t + i * 0.16) % 1;
        return s.oval(
          283 + 9 * s.swing(i * 0.21),
          122 + 84 * f,
          4,
          4,
          'paper',
          s.hold(f, 0, 0.12, 0.81, 1)
        );
      })
  ),
  'na własną rękę': story(
    'mint',
    (s) =>
      s.item('lift', 335, 172, 289) +
      s.actor('rudek', 'rest', s.t, { x: 133, y: 316, height: 216 }) +
      s.at(
        346 - 29 * s.accent,
        137,
        s.box(0, 0, 115, 91, 9, 'paper') + s.item('silent', 0, 0, 71),
        { angle: 10 - 10 * s.accent }
      ) +
      s.hand(339, 167, 90, { pose: 'grab', whose: 'rudek', angle: -38 - 5 * s.bob })
  ),
  'krok po kroku': story('mint', (s) => {
    const step = s.accent;
    return (
      s.item('stairs', 255, 206, 339) +
      s.pal('cat', 'smile', 100 + 114 * step, 299 - 102 * step, 120, {
        pose: 'run',
        jump: 8 * Math.abs(s.swing(s.t, 5)),
      }) +
      s.item('pizza', 370, 74, 89, 8 * s.bob) +
      s.glint(393, 51)
    );
  }),
  'klamka zapadła': story(
    'butter',
    (s) =>
      s.item('door', 192, 179, 304) +
      s.oval(265, 205, 28, 28, 'navy') +
      s.at(265, 204, s.line('M0 0H-96', 'gold', 26) + s.line('M-15-6H-79', '#ffecec', 6), {
        angle: -31 * s.accent,
      }) +
      s.item('lock', 366, 244, 136 * s.accent, 5 * s.ring)
  ),
  'iść jak po maśle': story(
    'sky',
    (s) =>
      s.shadow(227, 295, 205) +
      s.item('butter', 231, 207, 370, -4) +
      s.item('shoe', 167 + 126 * s.accent, 132 - 18 * s.hop, 130, -8 * s.wave) +
      s.motion(91 + 126 * s.accent, 129, 51) +
      s.glint(382, 211)
  ),
  'gra niewarta świeczki': story(
    'night',
    (s) =>
      s.air(318, 112, 167) +
      s.item('candle', 318, 185, 216, 3 * s.wave) +
      s.item('dice', 139, 232, 150, 12 * s.ring) +
      s.item('no', 166, 93, 105 * s.accent, -12)
  ),
  'flaki z olejem': story(
    'lilac',
    (s) =>
      s.item('film', 145, 172, 221) +
      s.pal('pup', 'sleep', 337, 315, 199, { head: -12, pose: 'lower' }) +
      s.zzz(309, 121, s.t, { side: 1, size: 30 })
  ),
  'musztarda po obiedzie': story(
    'rose',
    (s) =>
      s.table(214) +
      s.item('plate', 171, 242, 235) +
      s.item('spoon', 91, 259, 143, -64) +
      s.item('mustard', 368, 116 + 71 * s.accent, 168, 9 * s.ring) +
      s.item('clock', 147, 92, 105, 6, { hour: 3, speed: 1 })
  ),
  'w mgnieniu oka': story(
    'peach',
    (s) =>
      s.at(230, 177, s.item('eye', 0, 0, 320), { sy: 1 - 0.93 * s.beat(s.t, 0.38, 0.53) }) +
      s.item('clock', 352, 228, 129, 3 * s.ring, { hour: 7, speed: 2 }) +
      s.glint(126, 125),
    0.61,
    3400,
    0
  ),
};
