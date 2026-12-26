import { card, leaf, grass, daisy, eye, drop, sparkle, both, repeat } from './common.mjs';
import { ridge, tree, fir, hills, cloud, water, cabin, boat } from './scenery.mjs';
import { boot, snowflake } from './winter.mjs';

export function mushroom(k, x, y, scale = 1, angle = 0) {
  return k.at(
    x,
    y,
    k.path('M-25-130Q-15-69-41-38Q-55 1 1 1Q55 0 42-38Q22-65 31-123Z', 'cream') +
      k.path('M33-127Q19-75 41-41Q57-7 12-1Q33-27 21-45L4-110Z', '#deac78') +
      k.oval(0, -115, 92, 27, '#ebc48b') +
      k.path(
        'M-102-115C-102-230 83-264 107-126Q114-107 94-112Q-5-139-82-109Q-103-102-102-115Z',
        'wood'
      ) +
      k.path('M-100-111Q2-155 97-130L89-165Q132-103 91-112Q-14-135-83-110Z', '#874431') +
      k.line('M-71-152Q-58-181-22-192M-6-196h10', '#ffcf85', 11) +
      k.line('M-24-40L-16-55M-12-27L-8-35', '#deb989', 4),
    { scale, angle }
  );
}

export function stone(k, x, y, scale, angle = 0, tone = 'steel') {
  return k.at(
    x,
    y,
    k.path(
      k.soft(
        [
          [-96, -22],
          [-71, -64],
          [-15, -99],
          [53, -89],
          [91, -58],
          [99, -11],
          [65, 3],
          [-59, 1],
        ],
        18
      ),
      tone
    ) +
      k.path('M-85-39L-20-74L24-70L-16-85L-63-66Z', '#fffbe6', 0.81) +
      k.path('M-86-8L13-24L80-56L96-11L61 1L-62 0Z', '#5a4567', 0.32) +
      k.line('M-19-40l7-1M-34-28v.1M55-52v.1', '#fffdf9', 5, 0.7),
    { scale, angle }
  );
}

function mosquito(k, t) {
  const flap = k.swing(t, 14);
  const legs = (far) =>
    ['M-28 15L-90 53L-99 99L-119 103', 'M0 22L-16 68L10 112L-12 117', 'M21 13L78 45L108 92L129 93']
      .map((d, i) =>
        k.at(far ? 10 : 0, far ? -6 : 0, k.line(d, far ? '#87517b' : 'navy', far ? 5 : 6), {
          angle: (far ? -12 : 4) + 4 * k.swing(t, 3, i / 5),
          sy: far ? 0.84 : 1,
        })
      )
      .join('');
  return (
    k.shadow(236, 301, 165) +
    k.at(
      211 + 18 * k.swing(t),
      172 + 15 * k.swing(t, 3),
      legs(true) +
        k.path('M-170-39C-151-3-75 38-9 12Q-71-27-170-39Z', 'red') +
        k.path(
          'M-170-39L-139-12L-132-33ZM-113-30L-120-4L-108 0L-95-24ZM-76-20L-87 9L-70 14L-59-14ZM-47-10L-55 16L-29 17L-21 5Z',
          'navy'
        ) +
        k.line('M-134-20l36 12', '#ffa78b', 4, 0.83) +
        both((s) =>
          k.at(
            -8,
            -16,
            k.path('M0 0C-104-52-94-157-47-100Q-9-60 0 0Z', '#7cbad8') +
              k.path('M-7-10C-99-63-86-143-50-94Q-17-61-7-10Z', '#e7faff') +
              k.line('M-5-7Q-29-42-61-91M-35-53L-61-66', '#9ecddc', 4),
            { angle: 16 + s * 20 + 8 * flap }
          )
        ) +
        k.oval(7, 0, 46, 43, 'navy') +
        k.line('M-22-17Q-17-28-8-28', '#747bb2', 6) +
        legs(false) +
        k.oval(64, -18, 45, 43, 'plum') +
        k.line('M74-56Q84-92 112-93M82-49Q105-76 134-62', 'navy', 4) +
        eye(k, 85, -33, 16, k.beat(t, 0.7, 0.76), 3) +
        eye(k, 49, -29, 21, k.beat(t, 0.7, 0.76), 4) +
        k.oval(55, -1, 11, 6, 'pink') +
        k.path('M91-10Q96-3 209 39L94 2Q84-8 91-10Z', '#342241') +
        k.line('M97-7L135 1M93 2L128 27', '#54354f', 4),
      { angle: 4 * k.swing(t, 2) }
    )
  );
}

function muddy(k, t) {
  const sink = k.hold(t, 0.18, 0.38, 0.59, 0.78);
  const splash = k.beat(t, 0.3, 0.64);
  return (
    k.oval(236, 291, 190, 43, '#975032') +
    k.oval(151, 270, 82, 38, 'wood') +
    k.at(237, 226 + 54 * sink, boot(k, 0, 0, 1.39, -11 + 15 * sink), { angle: 1 }) +
    k.path(
      'M69 292Q123 284 140 272Q163 260 182 276Q198 251 227 276Q248 286 284 274Q329 261 386 293Q221 366 69 292Z',
      '#88452e'
    ) +
    k.line('M124 296q22-7 39-2M257 304h73', '#db9864', 8) +
    repeat(8, (i) =>
      drop(
        k,
        238 + (i < 4 ? -1 : 1) * (83 + (i % 4) * 19 + 47 * splash),
        248 - (58 + 29 * (i % 4)) * splash,
        (11 + (i % 3) * 3) * splash,
        (i - 3) * 13,
        'wood'
      )
    )
  );
}

function puddle(k, t) {
  const fall = (t * 2) % 1;
  return (
    k.path(
      'M62 258C-24 194 117 181 160 185Q224 147 304 179C444 158 476 215 420 258Q410 302 275 282Q76 327 62 258Z',
      '#448dc3'
    ) +
    k.path(
      'M78 246C6 204 117 184 173 198Q226 162 300 192C451 175 467 224 393 244Q365 279 274 265Q65 309 78 246Z',
      'sky'
    ) +
    k.line('M97 230l45-17M125 242l54-26M318 245l41-19', '#e0fffc', 9) +
    repeat(2, (i) => {
      const u = (i * 0.5 + fall) % 1;
      return k.at(242, 218, k.oval(0, 0, 91, 27, '#d7f6fe') + k.oval(0, 0, 77, 22, '#76bde9'), {
        scale: u + 0.26,
        opacity: (1 - u) * k.ramp(u, 0, 0.11),
      });
    }) +
    drop(k, 239, 37 + 185 * fall * fall, 24 * k.hold(fall, 0, 0.13, 0.8, 1), 2, 'blue') +
    k.oval(409, 295, 26, 10, 'sky') +
    k.oval(52, 296, 15, 7, 'sky')
  );
}

function dawn(k, t, dusk) {
  const u = k.hold(t, 0.07, 0.61, 0.8, 0.99);
  const day = dusk ? 1 - u : u;
  const near = k.blend('#406780', '#5c9471', day);
  return (
    k.path('M0 0H480V360H0Z', '#252b60', 0.57 * (1 - day)) +
    k.at(0, 0, k.moon(396, 76, 37), { opacity: 1 - day }) +
    k.oval(223, 210 - 97 * day, 160, 139, 'glow', 0.65) +
    k.at(0, 0, k.sun(201, 253 - 146 * day, 49, t), { opacity: k.ramp(day, 0, 0.4) }) +
    k.path('M0 140Q105 126 227 214Q354 131 480 166V360H0Z', '#73618c') +
    k.path('M0 173Q99 249 304 209Q429 182 480 195V360H0Z', near) +
    (dusk
      ? cabin(k, 324, 243, 0.73, { glass: 'gold', roof: 'wine' }) +
        k.at(319, 197, k.oval(0, 0, 122, 82, 'glow', 0.4 * (1 - day))) +
        fir(k, 84, 301, 0.96, false, '#243b51') +
        fir(k, 131, 262, 0.6, false, '#32375b')
      : k.at(378, 259, k.bird(0, 0, 101, { tone: 'coral', open: day, wing: 0.63 * day })) +
        k.note(427, 125 - 21 * u, 20, 'navy', true)) +
    k.path('M0 269Q163 283 480 247V360H0Z', dusk ? 'navy' : 'pine') +
    (dusk
      ? repeat(4, (i) => k.sparkle(100 + 82 * i, 48 + 38 * (i % 2), 9 * (1 - day)))
      : k.line('M12 316q36-29 85-14M60 338q42-27 70-12', '#8bc576', 8))
  );
}

function seasons(k, t) {
  const snow = 3 * k.swing(t);
  return (
    k.path('M0 278Q231 238 480 278V360H0Z', 'leaf') +
    k.path('M331 261Q396 227 480 267V360H309Z', '#efffff') +
    k.sun(172, 77, 25, t) +
    cloud(k, 304, 89, 0.54) +
    tree(k, 68, 281, 0.53, snow, 'pink') +
    daisy(k, 57, 191, 0.26) +
    daisy(k, 84, 209, 0.31) +
    tree(k, 180, 296, 0.68, -snow) +
    tree(k, 301, 282, 0.59, 2 * snow, 'orange') +
    leaf(k, 319, 222 + 61 * k.hold(t, 0.1, 0.7, 0.78, 0.99), 360 * t, 0.4, 'gold') +
    fir(k, 414, 272, 0.72, true) +
    snowflake(k, 397, 95, 24, t) +
    k.at(62 + 351 * t, 323, k.path('M0-12L15 10H-15Z', 'coral'), {
      opacity: k.hold(t, 0, 0.1, 0.87, 0.99),
    })
  );
}

function stoneStack(k, t) {
  const wobble = 6 * k.swing(t, 2);
  return (
    k.shadow(248, 301, 164) +
    stone(k, 248, 303, 1.49) +
    stone(k, 235, 174, 0.91, 4, '#a396ad') +
    stone(k, 225, 99, 0.58, wobble, '#7dc1c1') +
    k.line('M377 120q27 23 22 51M75 143q-9-24 16-47', '#fff', 8, 0.74 + 0.21 * k.swing(t, 2))
  );
}

export const outdoors = {
  błoto: card('mint', muddy, 0.4),
  kałuża: card('sky', puddle, 0.3, 4200, 0),
  komar: card('peach', mosquito, 0.37, 4000),
  grzyb: card(
    'mint',
    (k, t) =>
      grass(k, t) +
      k.shadow(237, 302, 159) +
      mushroom(k, 226, 294, 1.19, 3 * k.swing(t)) +
      mushroom(k, 344, 307, 0.51, 14) +
      leaf(k, 163, 301, 214, 1.31),
    0.21,
    4500,
    0
  ),
  liść: card(
    'butter',
    (k, t) =>
      k.shadow(231, 302, 118) +
      k.at(
        113,
        225 + 16 * k.swing(t),
        k.line('M-53 42L19-5', '#945025', 13) +
          leaf(k, 0, 0, -12, 4.14, 'leaf') +
          k.line(
            'M68-26L94-84M134-52L169-116M179-69L208-113M83-31L127 16M157-59L197-18',
            '#d8e98a',
            6
          ),
        { angle: -4 + 5 * k.swing(t, 2) }
      ) +
      sparkle(k, 279, 94, t),
    0.3
  ),
  jezioro: card(
    'sky',
    (k, t) =>
      ridge(k) +
      hills(k) +
      water(k, t, 197, 'teal') +
      boat(k, 269, 266, 0.66, 5 * k.swing(t, 2)) +
      fir(k, 56, 258, 0.73) +
      fir(k, 425, 226, 0.54) +
      k.path('M0 277Q85 258 117 367H0Z', 'pine') +
      k.sparkle(353, 291, 14 * k.beat(t, 0.2, 0.6)),
    0.48,
    5400,
    0
  ),
  świt: card('dusk', (k, t) => dawn(k, t, false), 0.46, 5200, 0),
  zmierzch: card('dusk', (k, t) => dawn(k, t, true), 0.63, 5200, 0),
  'pora roku': card('sky', seasons, 0.49, 6000, 0),
  brzeg: card(
    'sky',
    (k, t) =>
      cloud(k, 134 + 18 * k.swing(t), 74, 0.72) +
      hills(k) +
      water(k, t, 188) +
      k.path('M0 211Q201 245 215 278Q234 322 460 360H0Z', 'gold') +
      k.at(3 * k.swing(t, 2), 1, k.line('M-8 209Q201 245 215 278Q234 322 460 360', '#e8fafa', 14)) +
      stone(k, 83, 289, 0.52, -4) +
      k.bird(148, 274, 82, {
        tone: 'paper',
        wing: k.beat(t, 0.24, 0.55),
        open: k.beat(t, 0.65, 0.76),
      }),
    0.32,
    4700,
    0
  ),
  łąka: card(
    'sky',
    (k, t) =>
      k.sun(376, 96, 39, t) +
      cloud(k, 135 + 18 * k.swing(t), 76, 0.83) +
      hills(k, '#89bca9', '#a3cc66') +
      grass(k, t) +
      repeat(18, (i) => {
        const x = 34 + ((i * 97) % 419),
          y = 232 + ((i * 43) % 115),
          s = (y - 165) / 165;
        return k.at(
          x,
          y,
          k.line('M0 0V-49', '#308053', 6) +
            leaf(k, 0, -8, -17, 0.45) +
            daisy(k, 0, -55, 0.65, ['paper', 'gold', 'pink'][i % 3]),
          { scale: s, angle: 8 * k.swing(t, 2, i / 17) }
        );
      }),
    0.24,
    5200,
    0
  ),
  piasek: card(
    'sky',
    (k, t) =>
      water(k, t, 173) +
      k.path('M0 221Q193 193 480 230V360H0Z', '#ffe299') +
      k.path('M59 294Q121 267 154 188Q205 145 252 211Q303 289 389 304Z', 'gold') +
      k.at(
        289,
        125,
        k.line('M-61 8Q0-133 61 8', '#cc4e31', 10) +
          k.path('M-66 0H68L53 114H-52Z', 'coral') +
          k.path(k.pill(0, 5, 148, 19, 7), 'red') +
          k.line('M-40 29l8 62', '#ffccae', 8),
        { angle: 24 + 8 * k.swing(t) }
      ) +
      repeat(24, (i) => k.oval(98 + ((i * 79) % 289), 293 + ((i * 61) % 38), 4, 3, '#c5822d', 0.5)),
    0.28,
    4300,
    0
  ),
  kamień: card('lilac', stoneStack, 0.26),
};
