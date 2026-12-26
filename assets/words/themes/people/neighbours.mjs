import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, envelope, flower, heart, star, waves } from './props.mjs';
import { bowl, cake, noteCard, radio, speaker, speechDots, tinyHouse } from './objects.mjs';
import { pair } from './behaviour.mjs';
import { blanket, pillow } from './medical.mjs';
import { storm } from './feelings.mjs';
import { basket } from '../everyday/shopping.mjs';
import { bun } from '../everyday/kitchen.mjs';

/** The wall is the boundary between the two neighbours. */
export function wall(k, x, w = 45) {
  return k.at(
    x,
    0,
    panel(k, 0, 180, w, 400, '#d4a080', 0) +
      repeat(10, (i) =>
        k.line(k.d`M${-w / 2} ${36 * i}h${w}M${i % 2 ? -w / 5 : w / 5} ${36 * i}v36`, '#f8cfaa', 5)
      )
  );
}
export function megaphone(k, x, y, w = 190, angle = 0) {
  return place(
    k,
    x,
    y,
    w / 180,
    panel(k, -44, 27, 34, 72, 'navy', 9) +
      k.path('M-54-16L63-63V63L-54 16Z', 'paper') +
      k.path('M-35 11L67 25V63L-51 16Z', '#d4c1b4') +
      panel(k, -65, 0, 51, 52, 'red') +
      k.oval(63, 0, 28, 66, 'coral') +
      k.oval(66, 0, 19, 53, 'wine') +
      k.oval(65, 0, 9, 24, 'navy'),
    angle
  );
}
export function drum(k, t, x, y, w = 147) {
  const boom = k.swing(t, 6);
  return place(
    k,
    x,
    y,
    w / 163,
    panel(k, 0, 0, 159, 107, 'coral', 12) +
      k.oval(0, 51, 80, 13, 'gold') +
      k.line('M-73-34l21 74l24-69l26 78l27-76l23 74l24-82', 'paper', 6) +
      k.oval(0, -46, 83, 23, 'gold') +
      k.oval(0, -49, 75, 18, 'paper') +
      both((s) =>
        k.at(s * 92, -102, k.line('M0 0L62 36', 'wood', 10) + k.oval(62, 36, 13, 13, 'navy'), {
          sx: -s,
          angle: -s * 15 + 14 * boom,
        })
      )
  );
}

export const pictures = {
  skarga: scene('butter', (k, t) => {
    const add = k.hold(t, 0.07, 0.46, 0.72, 0.96);
    return (
      k.shadow(226, 307, 171) +
      panel(k, 201, 193, 288, 197, '#bf772e', 19) +
      noteCard(k, 185, 159, 166, 'cream', -9) +
      noteCard(k, 253, 144 + 25 * add, 172, 'paper', 5, k.exclaim(29, 38, 19, 'red')) +
      k.path('M61 176H345L317 305H42Z', 'gold') +
      panel(k, 196, 233, 134, 54, 'paper') +
      k.line('M153 224H231M153 244H206', '#b88050', 6) +
      k.at(344, 198 - 59 * add, envelope(k, 0, 0, 170, -11) + k.exclaim(0, -24, 24, 'red'), {
        angle: 12 * add,
      })
    );
  }),
  'skarżyć się': scene(
    'peach',
    (k, t) =>
      pair(
        k,
        t,
        'pup',
        'bear',
        {
          mood: 'sad',
          paws: [
            [-63, -72],
            [99, -113],
          ],
        },
        { accessory: 'glasses', coat: 'navy', head: 6 * k.swing(t, 2) }
      ) +
      k.speech(230, 81, 184, 122, speaker(k, -26, 0, 93, 3) + waves(k, t, 16, 0, 0.88, 0, 'red'), {
        to: [162, 190],
      })
  ),
  narzekać: scene(
    'butter',
    (k, t) =>
      k.sun(85, 74, 37, t) +
      friend(k, t, 'cat', 206, 340, 247, {
        mood: 'angry',
        head: 7 * k.swing(t, 3),
        look: [1, 1],
        extra: k.oval(1, 47, 10, 5 + 3 * k.swing(t, 6), 'wine'),
      }) +
      bowl(k, 350, 262, 170, 'teal') +
      k.steam(351, 226, t) +
      k.speech(351, 83, 163, 111, storm(k, 0, 0, 112), { to: [274, 164] })
  ),
  awantura: scene('rose', (k, t) => {
    const move = k.swing(t, 4);
    return (
      pair(
        k,
        t,
        'cat',
        'bear',
        { mood: 'angry', lean: 7 + 3 * move, extra: k.oval(0, 46, 16, 11, 'wine') },
        { mood: 'angry', lean: -7 + 3 * move, extra: k.oval(0, 46, 13, 10, 'wine') }
      ) +
      cake(k, 242, 276, 127, 0) +
      bolt(k, 239, 153, 119, -12 + 5 * move) +
      both((s) => k.exclaim(241 + 69 * s, 65, 21 + 4 * s * move, 'red'))
    );
  }),
  zakłócać: scene('night', (k, t) => {
    const noise = k.hold(t, 0.09, 0.36, 0.69, 0.94);
    return (
      k.moon(77, 76, 36) +
      pillow(k, 133, 211, 198) +
      place(k, 123, 204, 0.88, portrait(k, t, 'cat', { mood: noise > 0.5 ? 'angry' : 'sleep' })) +
      k.path('M0 258Q93 227 239 274V360H0Z', 'plum') +
      wall(k, 253, 40) +
      radio(k, t, 390, 229, 136, 6 * noise) +
      waves(k, t, 306, 211, 1.31 * noise, 180, 'gold') +
      bolt(k, 200, 119, 63 * noise, 23, 'gold')
    );
  }),
  tupać: scene(
    'lilac',
    (k, t) => {
      const hit = k.beat(t, 0.29, 0.53) + k.beat(t, 0.67, 0.9);
      return (
        k.shadow(248, 299, 178) +
        k.at(
          216,
          258 - 103 * (1 - hit),
          k.path('M-88-294H66L54-71L-83-33Z', 'blue') +
            panel(k, -9, -121, 164, 45, 'navy') +
            k.path('M-89-103L43-100L56-62Q159-59 163 13L-103 16Z', 'coral') +
            k.path('M62-60Q150-63 162-4H99Q96-49 62-60Z', 'paper') +
            panel(k, 29, 17, 283, 34, 'cream') +
            repeat(3, (i) => k.line(k.d`M${23 * i - 13} ${-85 + 13 * i}l-20 18`, 'paper', 8)) +
            star(k, -53, -44, 24, 'paper'),
          { angle: 9 * (1 - hit) }
        ) +
        k.puff(104, 292, 52, k.span(t, 0.36, 0.59)) +
        k.puff(390, 291, 46, k.span(t, 0.78, 1)) +
        both((s) => bolt(k, 244 + 174 * s, 245, 71 * hit, 41 * s, 'red'))
      );
    },
    0.406
  ),
  szczekać: scene(
    'sky',
    (k, t) => {
      const bark = k.beat(t, 0.12, 0.29) + k.beat(t, 0.34, 0.52) + k.beat(t, 0.56, 0.77);
      return (
        friend(k, t, 'pup', 182, 341, 306, {
          mood: 'angry',
          head: -12 * bark,
          look: [1, 0],
          extra: k.oval(0, 47, 17, 6 + 12 * bark, '#6e2929'),
        }) +
        waves(k, t, 287, 156, 1.35 + 0.6 * bark, -18, 'coral') +
        panel(k, 240, 316, 493, 29, 'wood') +
        repeat(7, (i) =>
          k.at(
            31 + 69 * i,
            291,
            k.path('M-21 73V-37L0-56L21-37V73Z', 'cream') + k.oval(0, 24, 5, 5, 'wood')
          )
        )
      );
    },
    0.43
  ),
  trzasnąć: scene(
    'sky',
    (k, t) => {
      const slam = k.hold(t, 0.18, 0.54, 0.62, 0.7);
      const rebound = 5 * k.shake(t, 0.67, 0.83, 3);
      return (
        k.window(239 + rebound, 178, 271, 211, {
          open: 0.91 * slam,
          shutters: 'teal',
          inside: k.sun(33, -35, 31, t),
        }) +
        k.burst(240, 184, 126, k.span(t, 0.64, 0.88), { tone: 'coral' }) +
        both((s) => bolt(k, 241 + 185 * s, 123, 81 * k.beat(t, 0.61, 0.83), 32 * s, 'red'))
      );
    },
    0.71
  ),
  głośnik: scene('butter', (k, t) => {
    const beat = 0.5 + 0.5 * k.swing(t, 6);
    return (
      k.shadow(237, 299, 149) +
      speaker(k, 239, 168, 250, beat) +
      both((s) => waves(k, t, 237 + s * 106, 176, 1.2 + 0.44 * beat, s < 0 ? 180 : 0, 'teal')) +
      k.note(389, 74, 33, 'plum', true)
    );
  }),
  podsłuchiwać: scene('lilac', (k, t) => {
    const closer = k.hold(t, 0.14, 0.43, 0.68, 0.98);
    return (
      friend(k, t, 'mouse', 89 + 42 * closer, 313, 224, {
        mood: 'wonder',
        head: 9 * closer,
        look: [1, 0],
        paws: [
          [-61, -68],
          [84, -203],
        ],
      }) +
      wall(k, 252, 37) +
      k.speech(369, 91, 157, 101, speechDots(k, t, 0, 0), { to: [372, 187] }) +
      friend(k, t, 'fox', 375, 318, 164, { mood: 'talk', look: [-1, 0] }) +
      waves(k, t, 315, 192, 0.62, 180, 'plum')
    );
  }),
  plotka: scene(
    'rose',
    (k, t) => {
      const tell = k.hold(t, 0.07, 0.34, 0.68, 0.95);
      const whisper = (kind, x, h, phase) =>
        friend(k, t, kind, x, 307, h, {
          mood: 'talk',
          look: [1, 0],
          head: 7 * phase,
          lean: 4 * phase,
          paws: [
            [-57, -80],
            [64, -105 - 58 * phase],
          ],
        });
      return (
        whisper('cat', 81, 179, 1 - tell) +
        whisper('bear', 233, 199, tell) +
        friend(k, t, 'pup', 390, 308, 172, {
          mood: tell > 0.42 ? 'wow' : 'smile',
          head: -9 * tell,
          look: [-1, 0],
        }) +
        k.at(142 + 159 * tell, 74, k.speech(0, 0, 145, 91, heart(k, 0, 0, 29), { to: [-17, 75] }), {
          angle: 4 * k.swing(t),
        }) +
        k.at(165 + 139 * tell, 199, speechDots(k, t, 0, 0, 0.64, 'plum'))
      );
    },
    0.48
  ),
  plotkować: scene('peach', (k, t) => {
    const whisper = k.hold(t, 0.07, 0.37, 0.65, 0.93);
    return (
      pair(
        k,
        t,
        'fox',
        'pup',
        {
          height: 236,
          x: 119,
          lean: 11 * whisper,
          mood: 'mean',
          paws: [
            [-64, -71],
            [62, -154],
          ],
        },
        { x: 356, height: 222, lean: -12 * whisper, mood: 'wow' }
      ) +
      k.speech(233, 66, 164, 104, heart(k, -29, 0, 28) + k.question(28, 0, 23, 'plum'), {
        to: [212, 148],
      }) +
      speechDots(k, t, 248, 186, 0.67, 'wine')
    );
  }),
  'wtrącać się': scene('mint', (k, t) => {
    const intrude = k.hold(t, 0.1, 0.34, 0.69, 0.99);
    return (
      pair(k, t, 'cat', 'mouse', { height: 199, mood: 'wow' }, { height: 201, mood: 'angry' }) +
      k.speech(94, 71, 131, 82, speechDots(k, t, 0, 0, 0.88), { to: [124, 141] }) +
      k.speech(390, 84, 139, 92, speechDots(k, t, 0, 0, 0.72), { to: [364, 149] }) +
      friend(k, t, 'bear', 239, 552 - 228 * intrude, 229, {
        mood: 'talk',
        paws: [
          [-107, -99],
          [110, -95],
        ],
      }) +
      k.exclaim(243, 68, 31 * intrude, 'red')
    );
  }),
  znosić: scene('butter', (k, t) => {
    const noise = k.swing(t, 12);
    return (
      friend(k, t, 'pup', 127 + noise * 4, 327, 244, {
        mood: 'pain',
        paws: [
          [-78, -205],
          [78, -205],
        ],
      }) +
      wall(k, 259) +
      k.at(
        373 + 6 * noise,
        167,
        k.line('M-111 2H-33', 'steel', 12) +
          panel(k, 0, 0, 106, 65, 'orange', 9) +
          panel(k, 35, 58, 45, 75, 'navy', 7) +
          panel(k, -54, 0, 27, 41, 'navy', 4) +
          k.line('M1-16H29M1 0H29', 'wine', 6)
      ) +
      k.hand(413 + 6 * noise, 229, 86, { pose: 'grab', whose: 'rudek', angle: -28 }) +
      waves(k, t, 224, 132, 0.69, 202, 'coral')
    );
  }),
  spokój: scene('mint', (k, t) => {
    const breeze = k.swing(t);
    return (
      k.sun(361, 75, 37, t) +
      k.path('M0 232Q176 267 480 218V360H0Z', 'sky') +
      k.path('M92 310Q153 255 220 266Q297 239 403 311Z', 'leaf') +
      friend(k, t, 'bunny', 239, 305, 219, {
        mood: 'calm',
        head: 3 * breeze,
        paws: [
          [-23, -73],
          [23, -74],
        ],
      }) +
      flower(k, t, 116, 303, 105, 'paper', -9) +
      k.line(k.d`M${58 + 16 * breeze} 272h46M${353 - 14 * breeze} 259h72`, 'paper', 5)
    );
  }),
  krzyczeć: scene(
    'rose',
    (k, t) =>
      friend(k, t, 'bear', 142, 327, 264, {
        mood: 'angry',
        extra: k.oval(0, 46, 16, 14, 'wine'),
        look: [1, 0],
        head: -8,
        paws: [
          [-67, -76],
          [116, -105],
        ],
      }) +
      megaphone(k, 288, 194, 164, -9 + 6 * k.swing(t, 3)) +
      k.oval(247, 235, 20, 15, 'wood') +
      waves(k, t, 384, 173, 1.2 + 0.29 * k.swing(t, 6), -10, 'red')
  ),
  obudzić: scene(
    'sky',
    (k, t) => {
      const awake = k.hold(t, 0.15, 0.33, 0.72, 0.98);
      const rise = 59 * awake;
      return (
        k.sun(60, 59, 27, t) +
        pillow(k, 169, 200, 242, -6) +
        friend(k, t, 'cat', 163, 419 - rise, 307, {
          mood: awake > 0.45 ? 'gasp' : 'sleep',
          head: -16 + 11 * awake,
          look: [1, 0],
          shadow: 0,
          paws: [
            [-69, -78],
            [67, -78],
          ],
        }) +
        blanket(k, t, 257, 'teal') +
        k.oval(97, 276 - 21 * awake, 22, 18, 'orange') +
        k.oval(222, 275 - 20 * awake, 23, 17, 'orange') +
        k.clock(359, 205, 83, { time: 6, tone: 'coral', angle: 8 * awake * k.swing(t, 13) }) +
        waves(k, t, 391, 100, 0.82, -57, 'coral') +
        k.exclaim(255, 60, 28 * awake, 'red')
      );
    },
    0.43
  ),
  hałasować: scene('night', (k, t) => {
    const hit = k.swing(t, 6);
    return (
      k.moon(65, 64, 28) +
      friend(k, t, 'pup', 235, 324, 241, {
        mood: 'joy',
        paws: [
          [-110, -176 + 4 * hit],
          [120, -176 - 4 * hit],
        ],
      }) +
      drum(k, t, 240, 285, 163) +
      both((s) => waves(k, t, 240 + s * 116, 250, 1.22 + 0.2 * hit, s > 0 ? 0 : 180, 'gold')) +
      k.note(364, 97, 30, 'pink', true)
    );
  }),
  podwórko: scene(
    'sky',
    (k, t) =>
      tinyHouse(k, 71, 142, 163, 'red') +
      tinyHouse(k, 408, 135, 173, 'blue') +
      k.path('M0 205Q237 170 480 207V360H0Z', 'leaf') +
      k.path('M182 363L232 197H270L378 363Z', 'cream') +
      k.bench(204, 256, 216) +
      k.plant(74, 303, 123, { sway: k.swing(t) }) +
      k.bird(328 + 11 * k.swing(t), 281, 59, { tone: 'plum', wing: k.beat(t, 0.21, 0.56) }) +
      k.oval(405, 291 - 33 * k.beat(t, 0.35, 0.71), 27, 27, 'coral') +
      k.sun(260, 61, 28, t)
  ),
  życzliwy: scene(
    'peach',
    (k, t) => {
      const open = k.hold(t, 0.07, 0.44, 0.71, 0.96);
      return (
        k.door(224, 306, 260, { open, room: 'day', tone: 'teal' }) +
        friend(k, t, 'cat', 94, 320, 181, {
          mood: 'joy',
          look: [1, 0],
          paws: [
            [-61, -83],
            [98, -161],
          ],
        }) +
        friend(k, t, 'bear', 368 - 53 * open, 315, 201, {
          accessory: 'glasses',
          look: [-1, 0],
          foot: 12 * k.swing(t, 3),
          paws: [
            [-61, -83],
            [63, -86],
          ],
        }) +
        basket(k, 365 - 53 * open, 282, 0.42, 'coral', bun(k, -38, -73, 0.62, 9), 0.63) +
        heart(k, 323, 77, 32 * open, 'red')
      );
    },
    0.54
  ),
};
