import { both, friend, panel, place, portrait, repeat, scene } from './actors.mjs';
import { bolt, book, cup, flower, magnifier, sparkles, star, waves } from './props.mjs';
import { cake, donut, frame, noteCard, speaker } from './objects.mjs';
import { pillow } from './medical.mjs';
import { wall } from './neighbours.mjs';
import { item } from './atlas.mjs';

export function ear(k, x, y, h = 230) {
  return place(
    k,
    x,
    y,
    h / 244,
    k.solid(
      'M-65 12C-132-100 31-173 75-72C117 26 40 22 33 83C29 133-40 138-49 90Q-54 66-65 12Z',
      '#f4ac72',
      10,
      '#c3684d'
    ) +
      k.path(
        'M-49-25C-67-104 49-123 56-46C62-1 16-9 13 56Q-4 93-28 68Q-46 44-16 28Q-4 4-36 6Z',
        '#d4775c'
      ) +
      k.line('M-48-28C-46-76 21-74 27-27Q29-9 3 10', '#ffcf8f', 17) +
      k.line('M-8 16Q-22-9-44 1Q-55 19-40 29', '#ffdbaa', 14) +
      k.oval(-12, 30, 15, 18, '#8e443e') +
      k.line('M-66-58Q-54-87-26-96', '#ffe6b4', 10)
  );
}

export function eye(k, x, y, w = 246, look = 0, blink = 0) {
  return place(
    k,
    x,
    y,
    w / 250,
    k.at(
      0,
      0,
      k.path('M-126 0Q-16-144 126 0Q6 142-126 0Z', 'paper') +
        k.at(
          look * 25,
          0,
          k.oval(0, 0, 65, 68, 'teal') +
            k.oval(0, 0, 52, 55, 'pine') +
            k.oval(0, 0, 37, 42, '#312237') +
            k.oval(-13, -14, 18, 18, '#fffefa') +
            k.oval(20, 15, 7, 7, '#fffefa')
        ) +
        k.line('M-126 0Q-16-144 126 0', '#40212d', 14) +
        k.line('M-122 5Q-4 146 124 3', '#8c5349', 6),
      { sy: 1 - 0.91 * blink }
    )
  );
}

function sniff(k, t, x, y) {
  return repeat(3, (i) =>
    k.at(x, y + i * 19, k.line('M-50 0Q-32-14-12 0T35-3', '#fffefa', 7), {
      angle: -14 + 5 * k.swing(t, 2, i / 3),
      opacity: 0.72 + 0.24 * k.swing(t, 2, i / 3),
    })
  );
}

function switchLight(k, on) {
  return (
    k.line('M239-11V57', '#63718e', 11) +
    k.path('M179 131Q240 111 299 131L469 362H11Z', '#ffe697', 0.66 * on) +
    k.oval(240, 149, 94, 92, 'glow', on) +
    k.oval(240, 127, 33, 34, on > 0.38 ? 'gold' : 'steel') +
    k.path('M166 135L200 51H280L314 135Q240 113 166 135Z', 'coral') +
    k.line('M205 102l10-35', '#ffdeae', 7)
  );
}

export const pictures = {
  wzrok: scene(
    'mint',
    (k, t) =>
      eye(k, 233, 180, 359, k.swing(t), k.beat(t, 0.17, 0.28) + k.beat(t, 0.73, 0.81)) +
      k.line('M90 83Q147 39 226 39', '#694039', 12) +
      k.sparkle(373, 136, 18 * k.beat(t, 0.29, 0.55))
  ),
  słuch: scene(
    'sky',
    (k, t) =>
      ear(k, 180, 179, 276) +
      waves(k, t, 336, 168, 1.71 + 0.12 * k.swing(t, 4), 180, 'blue') +
      k.note(394, 144 + 11 * k.swing(t, 3), 40, 'plum', true)
  ),
  zapach: scene(
    'butter',
    (k, t) =>
      k.shadow(236, 307, 157) +
      k.oval(231, 293, 151, 27, 'paper') +
      k.oval(226, 292, 116, 17, '#7c504a', 0.24) +
      cup(k, 216, 231, 174, 'teal') +
      k.steam(218, 175, t, { size: 101 }) +
      [74, 123, 353]
        .map((x, i) =>
          k.at(
            x,
            310 - i * 4,
            k.oval(0, 0, 23, 14, 'wood') + k.line('M-18 1Q0-8 19 1', '#6b3428', 4),
            { angle: 30 - i * 33 }
          )
        )
        .join('')
  ),
  pachnieć: scene(
    'lilac',
    (k, t) =>
      friend(k, t, 'pup', 220, 335, 273, { mood: 'calm', head: 4 * k.swing(t) }) +
      both((s) => flower(k, t, 241 + s * 115, 321, 121, 'plum', s * 18)) +
      sparkles(k, t, 222, 160, 119) +
      k.steam(357, 149, t, { size: 55, count: 2 })
  ),
  powąchać: scene('peach', (k, t) => {
    const close = k.hold(t, 0.11, 0.44, 0.65, 0.97);
    return (
      friend(k, t, 'bear', 150 + 32 * close, 341, 264, {
        mood: close > 0.76 ? 'calm' : 'smile',
        head: 11 * close,
        look: [1, 1],
        lean: 12 * close,
        paws: [
          [-57, -77],
          [128, -77],
        ],
      }) +
      flower(k, t, 306, 305, 149, 'coral', 20 - 54 * close) +
      k.at(226 + 33 * close, 152, sniff(k, t, 0, 0), {
        scale: 0.75 - 0.41 * close,
        opacity: 1 - close,
      })
    );
  }),
  poczuć: scene('butter', (k, t) => {
    const smell = k.hold(t, 0.15, 0.41, 0.77, 0.99);
    return (
      friend(k, t, 'fox', 132, 314, 213, {
        mood: smell > 0.6 ? 'wow' : 'smile',
        look: [1, 0],
        head: -8 * smell,
      }) +
      panel(k, 346, 230, 173, 165, 'steel') +
      panel(k, 346, 243, 143, 97, 'navy') +
      both((s) => k.oval(346 + s * 49, 172, 13, 13, 'navy')) +
      k.path('M295 256Q292 209 314 242Q336 204 353 246Q387 214 397 257Z', 'wood') +
      repeat(3, (i) => {
        const f = (t + i / 3) % 1;
        return k.puff(357 - 68 * f, 160 - 103 * f, 40 + 3 * i, f, {
          tone: '#817587',
          opacity: 0.88 * k.ramp(f, 0, 0.12),
        });
      }) +
      k.exclaim(163, 78, 30 * smell, 'coral')
    );
  }),
  spojrzeć: scene('mint', (k, t) => {
    const quick = k.hold(t, 0.17, 0.25, 0.56, 0.65);
    return (
      friend(k, t, 'cat', 142, 329, 264, {
        mood: 'think',
        head: -12 * quick,
        look: [quick, -quick],
        turn: 8 * quick,
      }) +
      k.clock(359, 96, 81, { time: 3 + 0.05 * k.swing(t), tone: 'blue' }) +
      repeat(3, (i) => k.oval(240 + 23 * i, 137 - 11 * i, 5, 5, 'teal', quick))
    );
  }),
  'gapić się': scene('peach', (k, t) => {
    const stare = k.hold(t, 0.08, 0.39, 0.74, 0.96);
    return (
      item(k, t, 'fridge', 352, 167, 278) +
      friend(k, t, 'pup', 115 + 15 * stare, 326, 231, {
        mood: 'wow',
        look: [1, 0],
        lean: 6 * stare,
      }) +
      repeat(4, (i) => k.oval(218 + 16 * i, 169, 4, 4, '#653955', 0.55 + 0.4 * stare)) +
      donut(k, 340, 153, 83, 9) +
      k.sparkle(385, 128, 15 * k.beat(t, 0.21, 0.64))
    );
  }),
  'przyjrzeć się': scene('butter', (k, t) => {
    const close = k.hold(t, 0.11, 0.42, 0.66, 0.97);
    return (
      noteCard(k, 356, 178, 171, 'paper', 5, star(k, 20, 45, 19, 'coral')) +
      friend(k, t, 'bear', 120 + 23 * close, 318, 241, {
        mood: 'think',
        look: [1, 1],
        lean: 12 * close,
        paws: [
          [-66, -76],
          [88, -71],
        ],
      }) +
      magnifier(k, 280 + 38 * close, 169 + 12 * close, 67, 86)
    );
  }),
  obserwować: scene('sky', (k, t) => {
    const turn = k.swing(t);
    return (
      place(k, 225, 172, 1.54, portrait(k, t, 'cat', { look: [turn, 0] })) +
      k.at(
        233 + 21 * turn,
        173,
        panel(k, 0, 0, 184, 78, 'navy') +
          both((s) =>
            k.at(
              s * 89,
              0,
              k.oval(0, 0, 81, 83, 'navy') +
                k.oval(0, 0, 66, 67, 'steel') +
                k.oval(0, 0, 58, 58, 'sky') +
                k.path('M-49 20L-18-22L8 9L25-8L51 20Q5 90-49 20Z', 'teal') +
                k.oval(24, -29, 11, 11, 'gold') +
                k.line('M-40-17L-23-33', '#ffffff', 9)
            )
          ),
        { angle: 5 * turn }
      ) +
      both((s) => k.oval(233 + 21 * turn + 154 * s, 225, 31, 34, 'orange'))
    );
  }),
  widać: scene('sky', (k, t) => {
    const clear = k.hold(t, 0.11, 0.42, 0.72, 0.98);
    const hills =
      k.path('M-162 85L-41-91L55 52L109-46L186 89V112H-163Z', 'teal') +
      k.path('M-82-32L-41-91L-2-34L-47-46Z', 'paper') +
      k.sun(61, -61, 18, t) +
      both((s) =>
        k.at(s * 108 * clear, 6, k.oval(0, 0, 153, 76, 'paper', 0.75), {
          opacity: 1 - 0.87 * clear,
        })
      );
    return k.window(239, 170, 315, 212, { open: 0.93, inside: hills, shutters: 'blue' });
  }),
  głuchy: scene(
    'lilac',
    (k, t) =>
      ear(k, 165, 184, 237) +
      waves(k, t, 340, 187, 1.42, 180, 'plum') +
      speaker(k, 402, 184, 114, 4 * k.swing(t, 3)) +
      k.line('M82 296L244 72', 'paper', 26) +
      k.line('M82 296L244 72', 'red', 16)
  ),
  dźwięk: scene('butter', (k, t) => {
    const ring = k.swing(t, 5) * k.hold(t, 0.07, 0.31, 0.7, 0.91);
    return (
      k.shadow(236, 305, 153) +
      k.at(
        240,
        153,
        k.line(k.disc(0, -90, 26), 'orange', 13) +
          k.oval(28 * ring, 101, 28, 28, 'wood') +
          k.path('M-101 89C-48 59-100-77 0-77C98-77 50 53 101 89Z', 'gold') +
          panel(k, 0, 90, 222, 29, 'orange', 13) +
          k.line('M-52-12Q-51-45-21-52', '#fffccc', 10),
        { angle: 9 * ring }
      ) +
      both((s) => waves(k, t, 239 + s * 116, 132, 1.21 + 0.28 * ring, s < 0 ? 180 : 0, 'coral'))
    );
  }),
  brzmieć: scene(
    'mint',
    (k, t) =>
      k.phone(149, 173, 264, {
        screen:
          place(k, 0, -12, 0.54, portrait(k, t, 'cat', { mood: 'talk' })) +
          waves(k, t, 12, 65, 0.56, -90),
        angle: -7,
      }) +
      k.note(338, 120 + 14 * k.swing(t, 2), 52, 'plum', true) +
      k.note(399, 208, 28, 'blue') +
      repeat(15, (i) => {
        const h = 7 + 32 * Math.abs(k.swing(t, 4, i / 7));
        return k.line(k.d`M${246 + 13 * i} ${264 - h}v${2 * h}`, 'teal', 8);
      })
  ),
  skrzypieć: scene('peach', (k, t) => {
    const hinge = k.hold(t, 0.11, 0.51, 0.72, 1);
    return (
      k.door(206, 310, 259, { open: 0.87 * hinge, tone: 'wood' }) +
      waves(k, t, 331, 146, 1.25, 0, 'wine') +
      k.line(k.d`M82 118l-18 15l14 16l-18 16l${7 * k.swing(t, 8)} 23`, 'coral', 8)
    );
  }),
  usłyszeć: scene('sky', (k, t) => {
    const hear = k.hold(t, 0.12, 0.43, 0.68, 0.98);
    return (
      friend(k, t, 'cat', 142, 330, 279, {
        mood: hear > 0.55 ? 'wow' : 'sleep',
        head: 9 * hear,
        look: [1, 0],
        paws: [
          [-68, -69],
          [73, -67 - 137 * hear],
        ],
      }) +
      wall(k, 325, 38) +
      k.note(411, 130 + 15 * k.swing(t, 3), 32, 'plum', true) +
      waves(k, t, 291, 117, 0.8, 180, 'blue') +
      k.exclaim(200, 43, 23 * hear, 'coral')
    );
  }),
  światło: scene('night', (k, t) => {
    const shine = 0.25 + 0.75 * k.hold(t, 0.14, 0.39, 0.69, 0.99);
    return (
      switchLight(k, shine) +
      k.at(
        240,
        297,
        book(
          k,
          0,
          0,
          178,
          both((s) => k.line(k.d`M-28 ${s * 14}h54`, '#9b7955', 5)),
          star(k, 0, 0, 25)
        ),
        { opacity: shine }
      )
    );
  }),
  ciemność: scene(
    'night',
    (k, t) => {
      const dark = k.hold(t, 0.12, 0.28, 0.74, 0.91);
      const blink = k.beat(t, 0.47, 0.57);
      return (
        switchLight(k, 1 - dark) +
        friend(k, t, 'cat', 180, 336, 202, {
          mood: 'wow',
          look: [1, 0],
          head: -4,
          coat: 'teal',
          paws: [
            [-62, -80],
            [93, -115],
          ],
        }) +
        k.table(359, 322, 156, 75) +
        cake(k, 360, 211, 113, 0) +
        k.path('M0 0H480V360H0Z', '#201b49', 0.79 * dark) +
        both((s) =>
          k.at(
            180 + s * 23,
            205,
            k.oval(0, 0, 12, 14, '#ffe9a7') + k.oval(3 * k.swing(t, 2), 1, 6, 10, '#231942'),
            { opacity: dark, sy: 1 - 0.8 * blink }
          )
        ) +
        k.at(
          0,
          0,
          k.moon(389, 80, 31) +
            k.sparkle(315, 64, 7 + 3 * k.swing(t)) +
            k.sparkle(90, 124, 10 - 3 * k.swing(t)),
          { opacity: dark }
        )
      );
    },
    0.39
  ),
  błyszczeć: scene(
    'lilac',
    (k, t) =>
      k.shadow(240, 299, 168) +
      both((s) => panel(k, 240 + 136 * s, 152, 91, 36, 'navy')) +
      k.solid(k.pill(240, 207, 260, 165, 43), 'steel', 12) +
      k.path('M114 177V164H257L152 280Q122 270 117 248Z', '#ffffff', 0.58) +
      k.path('M189 278L287 161H338L238 282Z', '#ffffff', 0.34) +
      k.oval(240, 124, 141, 42, 'navy') +
      k.oval(240, 118, 141, 42, 'steel') +
      panel(k, 240, 69, 76, 44, 'navy') +
      k.line('M138 107Q173 89 207 90', '#fffefa', 8) +
      k.sparkle(355, 114, 31 * (0.6 + 0.39 * k.swing(t, 2))) +
      k.sparkle(145, 188, 23 * (0.6 + 0.36 * k.swing(t, 3)))
  ),
  przezroczysty: scene('sky', (k, t) => {
    const down = k.hold(t, 0.04, 0.43, 0.75, 0.98);
    return (
      k.shadow(237, 299, 179) +
      cake(k, 238, 230, 209, 0) +
      k.at(
        0,
        -154 * (1 - down),
        k.path('M63 284V181C63 10 417 10 417 181V284Z', '#b7edff', 0.35) +
          k.line('M63 284V181C63 10 417 10 417 181V284Z', '#fffefa', 8) +
          k.line('M83 171Q86 116 147 99', '#fffefa', 13, 0.76) +
          k.oval(239, 66, 32, 28, 'teal') +
          k.oval(230, 56, 10, 7, '#c2fffb') +
          k.line('M57 287H423', 'teal', 12)
      )
    );
  }),
  gładki: scene('mint', (k, t) => {
    const touch = k.hold(t, 0.04, 0.5, 0.72, 0.98);
    return (
      k.shadow(239, 284, 176) +
      panel(k, 239, 225, 378, 124, 'wood', 24) +
      panel(k, 235, 208, 361, 99, '#ecae63', 26) +
      k.line('M79 175H389M168 199H350M98 239H240', '#fff0ad', 8) +
      k.hand(114 + 224 * touch, 181, 121, { angle: 173, whose: 'szarlotka' }) +
      k.sparkle(114 + 159 * touch, 219, 23 * touch)
    );
  }),
  szorstki: scene('peach', (k, t) => {
    const twitch = k.swing(t, 6);
    return (
      k.shadow(240, 293, 176) +
      panel(k, 240, 226, 344, 122, 'wood') +
      repeat(6, (row) =>
        k.at(
          94,
          176 + 18 * row,
          k.line('M0 0' + 'l8-8l9 13l8-7'.repeat(11), row % 2 ? '#7b4123' : '#f3bf85', 7)
        )
      ) +
      k.hand(212 + 15 * twitch, 171 - 11 * Math.abs(twitch), 126, {
        angle: 170,
        whose: 'szarlotka',
      }) +
      both((s) => bolt(k, 214 + s * 68, 123, 55, 43 * s, 'red'))
    );
  }),
  miękki: scene('lilac', (k, t) => {
    const sink = k.hold(t, 0.09, 0.36, 0.71, 0.94);
    return (
      k.shadow(238, 299, 174) +
      k.at(240, 225, pillow(k, 0, 0, 343), { sy: 0.74 - 0.18 * sink }) +
      place(k, 238, 110 + 85 * sink, 1.01, portrait(k, t, 'bear', { mood: 'calm' }), -6 * sink) +
      both((s) => k.oval(240 + s * 109, 219, 69, 61, 'paper', sink))
    );
  }),
  twardy: scene(
    'sky',
    (k, t) => {
      const hit = k.beat(t, 0.14, 0.43) + k.beat(t, 0.5, 0.79);
      return (
        k.shadow(239, 294, 179) +
        panel(k, 230, 241, 284, 116, 'navy') +
        panel(k, 223, 227, 273, 102, 'steel') +
        k.line('M107 192H273', '#ffffff', 8) +
        k.at(
          356,
          106,
          k.line('M0 0L-156-44', 'wood', 29) +
            panel(k, -151, -36, 131, 56, 'navy') +
            panel(k, -151, -65, 127, 18, 'steel', 5),
          { angle: 8 - 30 * hit }
        ) +
        k.burst(181, 169, 66, k.span(t, 0.24, 0.46), { tone: 'coral' })
      );
    },
    0.285
  ),
  lepki: scene('butter', (k, t) => {
    const lift = k.hold(t, 0.12, 0.46, 0.78, 0.98);
    return (
      panel(k, 240, 278, 365, 73, 'wood') +
      k.oval(240, 243, 141, 30, 'orange') +
      k.oval(230, 237, 136, 23, 'gold') +
      k.path(k.d`M190 238Q224 221 209 ${214 - 111 * lift}H254Q233 204 281 239Z`, 'gold') +
      k.line(k.d`M219 217V${208 - 81 * lift}`, '#fffcc3', 7, 0.8) +
      k.hand(234, 226 - 112 * lift, 144, { angle: 184, whose: 'rudek' })
    );
  }),
  śliski: scene(
    'sky',
    (k, t) => {
      const hop = k.beat(t, 0.13, 0.73);
      return (
        k.hand(177, 208, 176, { pose: 'open', whose: 'szarlotka', angle: 49 }) +
        k.at(
          230 + 102 * hop,
          189 - 86 * hop,
          panel(k, 0, 3, 155, 85, 'teal', 41) +
            panel(k, -5, -5, 146, 75, '#82e1cb', 36) +
            k.line('M-46-16Q-37-23-14-23', '#fffefa', 9),
          { angle: 22 - 56 * hop }
        ) +
        repeat(8, (i) =>
          k.oval(139 + 38 * i, 143 + 53 * k.swing(t, 1, i / 7), 8 + i, 8 + i, 'paper', 0.74)
        ) +
        k.motion(230, 133, 61, { angle: -42, opacity: hop })
      );
    },
    0.36
  ),
  rozpoznać: scene('mint', (k, t) => {
    const same = k.hold(t, 0.18, 0.48, 0.79, 0.95);
    return (
      frame(
        k,
        143,
        175,
        186,
        place(k, 0, 0, 0.51, portrait(k, t, 'bear', { accessory: 'moustache' })),
        -9
      ) +
      frame(
        k,
        339,
        164,
        188,
        place(k, 0, 0, 0.52, portrait(k, t, 'bear', { accessory: 'glasses' })),
        9
      ) +
      k.oval(241, 234, 43, 43, 'leaf', same) +
      k.check(240, 235, 27, 'paper', same)
    );
  }),
  odróżnić: scene('peach', (k, t) => {
    const focus = k.hold(t, 0.09, 0.41, 0.68, 0.99);
    return (
      both((s) => friend(k, t, 'mouse', 240 + 103 * s, 318, 216, { coat: 'teal', mood: 'smile' })) +
      k.at(
        389,
        121,
        k.path('M0 2Q-53-37-44 4Q-42 38 0 7Q48 38 44 0Q41-36 0 2Z', 'red') +
          k.oval(0, 4, 13, 14, 'coral'),
        { angle: 12, scale: 0.68 + 0.18 * focus }
      ) +
      k.line(k.disc(389, 123, 40), '#bb3244', 5, focus) +
      k.arrow(230, 41, 350, 82, { tone: 'coral', width: 10, bend: 17, grow: focus })
    );
  }),
};
