import { friend, portrait } from '../people/actors.mjs';
import { cake, balloon } from '../people/objects.mjs';
import { calendar } from '../city/paper.mjs';
import { things } from '../first/things.mjs';
import { card, sparkle, both, repeat, daisy } from './common.mjs';
import { flowers } from './fitness.mjs';
import { streamer } from './pastimes.mjs';
import { christmas } from './festivals.mjs';
import { candle } from './rescue.mjs';

function greeting(k, t) {
  const open = k.hold(t, 0.1, 0.4, 0.69, 0.97);
  return (
    k.shadow(236, 303, 143) +
    k.letter(236, 224, 237, {
      open,
      tone: 'teal',
      sheet: k.heart(0, -8, 39, 'red') + k.line('M-65 41H62', '#ae835e', 6),
    }) +
    daisy(k, 103, 158 - 42 * open, 0.98 * open, 'pink', 73 * open) +
    daisy(k, 370, 135 - 51 * open, 0.78 * open, 'gold', -23 * open)
  );
}

function costume(k, t) {
  const wing = 17 * k.swing(t, 3);
  const hood =
    k.path('M-99-11Q-112-124 0-122Q111-120 95-9Q29-67-11-49Q-68-51-99-11Z', 'leaf') +
    both((s) =>
      k.at(
        s * 41,
        -83,
        k.path('M-22-21L-10-66L22-20Z', 'gold') +
          k.oval(0, 0, 24, 24, 'paper') +
          k.oval(0, 1, 13, 16, 'navy') +
          k.oval(-5, -4, 5, 5, 'paper'),
        { angle: s * 16 }
      )
    ) +
    k.oval(0, -53, 51, 26, 'teal') +
    both(
      (s) =>
        k.oval(16 * s, -53, 6, 6, 'pine') +
        k.path(k.d`M${s * 41}-42l${-8 * s} 22l${-8 * s}-19Z`, 'paper')
    );
  return (
    both((s) =>
      k.at(
        237 + 54 * s,
        192,
        k.path('M-9 10Q23-93 126-63Q72-32 99-5Q47-19 57 20Q21-1 16 31Z', 'teal') +
          k.line('M-2 19Q28-62 116-62M47-40L55 7', '#236e61', 7),
        { sx: s, angle: s * wing }
      )
    ) +
    friend(k, t, 'fox', 236, 310, 227, {
      hat: hood,
      coat: 'leaf',
      mood: 'joy',
      paws: [
        [-111, -104],
        [111, -106],
      ],
    })
  );
}

function custom(k, t) {
  return (
    christmas(k, 373, 223, 0.71, t) +
    k.at(100, 96, calendar(k, t, 24), { scale: 0.86, angle: -7 }) +
    k.path('M0 192H480V360H0Z', 'wood') +
    k.line('M0 235H480', 'red', 89) +
    candle(k, 236, 206, 0.73, t) +
    [94, 231, 369]
      .map((x, i) =>
        k.at(
          x,
          i === 1 ? 288 : 243,
          k.oval(0, 0, 63, 38, 'steel') +
            k.oval(0, -4, 63, 39, 'paper') +
            k.oval(0, -4, 44, 26, 'cream') +
            (i === 1
              ? k.burst(0, 0, 68, k.span(t, 0.13, 0.69), { tone: 'gold', count: 8, width: 5 })
              : k.oval(0, -4, 43, 24, 'red') + k.oval(2, -8, 14, 9, 'paper'))
        )
      )
      .join('')
  );
}

function ribbon(k, t) {
  const cut = k.hold(t, 0.27, 0.39, 0.79, 0.96);
  return (
    streamer(k, t) +
    both((s) =>
      k.at(
        238 + s * 166,
        293,
        k.line('M0 0V-143', 'wood', 12) +
          k.oval(0, -146, 16, 16, 'gold') +
          k.oval(0, 0, 43, 10, 'navy') +
          k.at(
            0,
            -91,
            k.path('M0-15L166-22V16L0 21Z', 'red') + k.line('M4-8l152-6', '#ff9f91', 6),
            { angle: -s * 48 * cut, sx: -s }
          )
      )
    ) +
    k.at(231, 163 - 31 * cut, things.scissors(k, t), { scale: 1.04, angle: 147 + 9 * cut }) +
    k.burst(235, 202, 79, k.span(t, 0.28, 0.62), { tone: 'gold' })
  );
}

function surprise(k, t) {
  const lift = k.pop(t, 0.13, 0.42) * (1 - k.ramp(t, 0.7, 0.95));
  return (
    k.shadow(238, 303, 144) +
    k.at(235, 216 - 72 * lift, portrait(k, t, 'bunny', { mood: 'wow' }), { scale: 0.81 * lift }) +
    k.path(k.pill(240, 249, 224, 118, 12), 'coral') +
    k.path(k.pill(240, 248, 45, 119, 4), 'gold') +
    k.at(
      237 + 109 * lift,
      188 - 98 * lift,
      k.path(k.pill(0, 0, 245, 40, 9), 'red') +
        k.path(k.pill(0, 0, 51, 40, 3), 'gold') +
        k.line('M0-14C-92-79-103-5 0-14C93-7 92-79 0-14Z', 'gold', 11),
      { angle: 26 * lift, scale: 1 - 0.24 * lift }
    ) +
    k.burst(204, 147, 98, k.span(t, 0.18, 0.64), { count: 6, from: 0.65, to: 0.96 })
  );
}

function decorate(k, t) {
  return (
    k.shadow(237, 297, 169) +
    cake(k, 233, 206, 244, 0) +
    repeat(5, (i) => {
      const land = k.hold(t, 0.03 + i * 0.1, 0.35 + i * 0.1, 0.79, 0.97);
      return daisy(
        k,
        137 + 47 * i,
        9 + 148 * land - 8 * (i % 2),
        0.59 * land,
        i % 2 ? 'coral' : 'paper',
        230 * land
      );
    }) +
    k.hand(354, 161 - 129 * k.hold(t, 0.47, 0.77, 0.81, 0.95), 93, {
      angle: -159,
      pose: 'grab',
      whose: 'profesor',
    })
  );
}

export const celebrations = {
  życzenia: card('peach', greeting, 0.49),
  imieniny: card(
    'mint',
    (k, t) =>
      k.at(156, 142, calendar(k, t, 24), { scale: 1.31, angle: -8 }) +
      k.at(
        167,
        247,
        k.path(k.pill(0, 0, 199, 63, 12), 'teal') + k.write('EWA', 0, 0, 38, 'paper'),
        { angle: -8 }
      ) +
      flowers(k, 341, 191, 1.26, 13 + 7 * k.swing(t, 2)),
    0.32
  ),
  przebranie: card('butter', costume, 0.34),
  zwyczaj: card('night', custom, 0.44, 5300, 0),
  obchodzić: card(
    'lilac',
    (k, t) =>
      balloon(k, 76, 108, 38, 'coral', 7 * k.swing(t)) +
      balloon(k, 390, 101, 41, 'teal', -5 * k.swing(t)) +
      friend(k, t, 'pup', 228, 287, 194, {
        mood: 'joy',
        hat:
          k.path('M-50-56L-16-148L21-58Z', 'coral') +
          k.oval(-15, -148, 13, 13, 'gold') +
          k.line('M-31-85L3-96', 'paper', 10),
      }) +
      cake(k, 237, 270, 144, 0.75 + 0.2 * k.swing(t, 6)),
    0.41
  ),
  uroczystość: card('butter', ribbon, 0.39, 5000),
  niespodzianka: card('sky', surprise, 0.42),
  udekorować: card('rose', decorate, 0.61),
  gospodarz: card(
    'peach',
    (k, t) =>
      k.solid(k.pill(189, 175, 250, 310, 12), 'wood', 8) +
      k.path(k.pill(191, 176, 224, 285, 8), 'teal') +
      k.path('M77 36L29 69V307L77 318Z', 'cream') +
      friend(k, t, 'bear', 198, 303, 221, {
        mood: 'smile',
        lean: 3 * k.swing(t),
        paws: [
          [-74, -82],
          [126, -68],
        ],
      }) +
      cake(k, 311, 208, 129, 0.64) +
      k.oval(290, 252, 16, 10, 'wood') +
      sparkle(k, 365, 139, t),
    0.46
  ),
};
