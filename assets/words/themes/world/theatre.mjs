import { friend } from '../people/actors.mjs';
import { theatre, crown } from '../people/objects.mjs';
import { megaphone } from '../people/neighbours.mjs';
import { microphone } from '../city/tools.mjs';
import { card, both, repeat } from './common.mjs';

// The hands approach from the sides. The thumbs remain on the palm side.
function clapping(k, t) {
  const close = k.beat((t * 4) % 1, 0.04, 0.78);
  return (
    k.burst(240, 149, 91, (t * 4) % 1, {
      count: 9,
      tone: 'gold',
      from: -0.28,
      to: 0.28,
      width: 12,
    }) +
    both((s) =>
      k.at(
        240 + s * (74 - 23 * close),
        226,
        k.path('M-16 13L46 0L115 158H8Z', s < 0 ? 'teal' : 'coral') +
          k.path(
            'M-49-69Q-59-93-45-131C-39-149-23-142-24-128Q-20-160-2-147Q4-146 4-121Q15-154 25-132L29-114Q45-138 49-104L57-25Q53 22 17 20Q-11 34-32-14L-64-54Q-80-86-49-69Z',
            s < 0 ? '#d58851' : '#ffce99'
          ) +
          k.line(
            'M-24-125L-20-88M4-119L9-83M29-110L32-82M-49-68Q-10-47-10-30',
            '#915233',
            5,
            0.73
          ) +
          k.path(k.pill(16, 26, 94, 29, 9), s < 0 ? 'teal' : 'coral'),
        { angle: s * (11 - 12 * close), sx: s }
      )
    )
  );
}

export function slate(k, x, y, scale, t) {
  return k.at(
    x,
    y,
    k.path(k.pill(0, 20, 180, 120, 11), 'navy') +
      k.line('M-66 16H63M-66 45H65M-21 17V60M24 17V60', '#eadbcc', 6) +
      k.at(
        0,
        -29,
        k.path(k.pill(0, 0, 180, 26, 2), '#343347') +
          repeat(5, (i) => k.at(i * 33 - 60, 0, k.path('M-19 12L-7-12H9L-4 12Z', 'paper')))
      ) +
      k.at(
        -82,
        -42,
        k.path(k.pill(81, -13, 181, 31, 3), 'navy') +
          repeat(5, (i) => k.at(i * 33 + 12, -12, k.path('M-6 14L-19-14H0L14 14Z', 'paper'))) +
          k.oval(1, 1, 7, 7, 'gold'),
        { angle: -21 * k.hold(t, 0.1, 0.26, 0.4, 0.47) }
      ),
    { scale }
  );
}

function violin(k, t) {
  const slide = k.swing(t, 2);
  const wood =
    'M-17-76C-36-80-68-65-58-36Q-56-26-68-24C-30-13-34 34-72 34Q-64 39-71 50C-99 94-54 127 0 123C57 127 96 87 70 50Q64 37 74 34C38 34 31-13 68-24Q56-26 58-36C68-65 37-80 17-76Z';
  return (
    k.shadow(219, 308, 147) +
    k.at(
      201,
      195,
      k.solid(wood, 'wood', 9) +
        k.path(wood, '#a13e25', 0.46) +
        k.at(0, 0, k.path(wood, 'wood') + k.line(wood, '#fdac54', 3), { scale: 0.91 }) +
        k.at(0, 1, k.line(wood, '#8e3f22', 2.4), { scale: 0.84 }) +
        k.path('M-16-59L-13-148H11L16-63L19 17H-19Z', 'navy') +
        k.path(k.pill(0, -143, 28, 47, 7), 'wood') +
        k.oval(0, -161, 17, 14, '#98462b') +
        k.oval(-2, -164, 16, 12, 'wood') +
        k.line('M-10-166Q-1-177 6-165Q6-158-2-162', '#ffcd88', 4) +
        both((s) =>
          k.at(
            0,
            0,
            k.line('M9-144H22M10-127H22', 'navy', 6) +
              k.oval(24, -144, 6, 7, 'navy') +
              k.oval(24, -127, 6, 7, 'navy') +
              k.line('M28 11C40 1 36 20 33 28L29 43Q24 58 38 53M27 29H37', '#522033', 4.8) +
              k.oval(29, 10, 4, 4, '#592328') +
              k.oval(39, 51, 4, 4, '#592328'),
            { sx: s }
          )
        ) +
        k.path('M-18 68H18Q9 89 6 120H-6Q-9 85-18 68Z', 'navy') +
        k.path('M-18 44Q0 38 18 44L21 50L-21 50Z', 'cream') +
        repeat(4, (i) =>
          k.line(k.d`M${i * 3 - 4.5}-121L${i * 7 - 10.5} 45L${i * 5 - 7.5} 75`, '#ffedca', 1.8)
        ) +
        k.path('M-69 82C-70 59-28 68-20 84Q-9 105-23 110Q-52 108-69 82Z', 'navy') +
        k.line('M-46-41Q-48-51-39-55M-59 60L-55 54', '#ffdc9e', 6),
      { angle: 22 }
    ) +
    k.at(
      227 + 48 * slide,
      215 + 19.4 * slide,
      k.line('M-150 15L-158-3Q-23 9 153-2', '#763f33', 7) +
        k.line('M-148 13H125', '#ece7d9', 5) +
        k.path(k.pill(119, 7, 33, 23, 4), 'navy') +
        k.oval(120, 8, 5, 5, 'cream') +
        k.line('M89 1H99M143-2H155', 'gold', 10),
      { angle: 22 }
    ) +
    k.note(367, 84 + 17 * slide, 34, 'plum', true)
  );
}

function curtain(k, t) {
  const open = k.hold(t, 0.06, 0.47, 0.68, 0.96);
  return (
    k.path('M0 271H480V360H0Z', 'wood') +
    k.oval(240, 279, 148, 34, 'glow') +
    k.path('M201 0H279L378 276H93Z', '#ffebac', 0.26) +
    both((s) =>
      k.at(
        240 + 210 * s * open,
        0,
        k.path(
          'M1 0H-254V324Q-210 358-191 320Q-139 354-121 313Q-96 348-51 319Q-20 354 2 311Z',
          'red'
        ) +
          repeat(4, (i) => k.path(k.d`M${-35 - i * 58} 0l-20 321q19 22 30-7Z`, 'wine', 0.68)) +
          k.line('M-13 13L-12 308', '#ff9f87', 7, 0.64),
        { sx: -s }
      )
    ) +
    k.path('M-7 0H490V32Q437 81 351 41Q244 92 131 41Q44 82-7 25Z', 'wine')
  );
}

export const performance = {
  widz: card(
    'lilac',
    (k, t) =>
      k.path(k.pill(243, 182, 251, 232, 44), 'red') +
      friend(k, t, 'pup', 237, 310, 244, { mood: 'wonder', look: [0, -1] }) +
      both((s) =>
        k.at(
          245 + 147 * s,
          302,
          k.path(k.pill(0, 0, 117, 129, 20), 'wine') + k.path(k.pill(0, -23, 76, 51, 13), 'red')
        )
      ) +
      k.at(
        237,
        153,
        k.line(k.disc(-26, 0, 30) + k.disc(26, 0, 30), 'navy', 8) +
          both((s) => k.oval(26 * s, 0, 24, 24, 'sky', 0.48)) +
          k.line('M55 14L74 90', '#f8ca75', 7),
        { angle: 5 * k.swing(t) }
      ),
    0.36
  ),
  przedstawienie: card(
    'night',
    (k, t) =>
      k.oval(233, 238, 235, 203, 'glow', 0.61) +
      friend(k, t, 'bunny', 149, 303, 183, {
        mood: 'talk',
        look: [1, 0],
        hat: crown(k, 0, -94, 115),
      }) +
      friend(k, t, 'fox', 307, 303, 208, {
        look: [-1, 0],
        lean: -9,
        paws: [
          [-108, -143],
          [69, -56],
        ],
      }) +
      theatre(k, t, 0.87) +
      k.heart(221, 91, 18 + 6 * k.swing(t), 'red'),
    0.41
  ),
  wystąpić: card(
    'night',
    (k, t) =>
      k.path('M197 0H281L397 287H86Z', '#fff2c4', 0.43) +
      k.oval(234, 293, 163, 32, 'glow') +
      friend(k, t, 'cat', 212, 300, 242, {
        mood: 'talk',
        paws: [
          [-103, -136 + 26 * k.swing(t, 2)],
          [71, -111],
        ],
      }) +
      k.at(277, 196, microphone(k, t), { scale: 0.68, angle: -46 }) +
      k.note(359, 124 + 16 * k.swing(t), 26, 'gold'),
    0.43
  ),
  oklaski: card('lilac', clapping, 0.39, 3800, 0),
  reżyser: card(
    'peach',
    (k, t) =>
      friend(k, t, 'bear', 123, 315, 248, {
        mood: 'talk',
        accessory: 'glasses',
        hat: k.at(
          -8,
          -67,
          k.oval(0, 0, 83, 27, 'navy') +
            k.oval(-18, -16, 79, 31, 'navy') +
            k.line('M-32-37L-21-53', 'navy', 9) +
            k.line('M-73-19Q-54-35-32-33', '#8b8fb5', 6),
          { angle: -11 }
        ),
        look: [1, 0],
        hold: megaphone(k, 90, -122, 124, -10),
        paws: [
          [-100, -174 - 19 * k.beat(t, 0.22, 0.58)],
          [67, -96],
        ],
      }) +
      k.shadow(350, 301, 112) +
      slate(k, 352, 217, 1.06, t) +
      k.burst(414, 148, 31, k.span(t, 0.42, 0.6), { tone: 'orange' }),
    0.34
  ),
  chór: card(
    'night',
    (k, t) =>
      ['bunny', 'bear', 'cat']
        .map((type, i) =>
          friend(k, t, type, 99 + 141 * i, 299, i === 1 ? 238 : 203, {
            mood: 'talk',
            phase: i * 0.12,
            coat: 'teal',
            paws: [
              [-63, -94],
              [66, -94],
            ],
            hold:
              k.path('M-73-124L0-108L73-124V-58L0-43L-73-58Z', 'paper') +
              k.line('M0-108V-44M-54-98l31 8M23-91l33-7', 'wood', 4),
          })
        )
        .join('') +
      k.note(79, 60 + 10 * k.swing(t), 27, 'gold', true) +
      k.note(396, 74 - 12 * k.swing(t), 29, 'pink'),
    0.57
  ),
  skrzypce: card('butter', violin, 0.57),
  kurtyna: card('night', curtain, 0.25, 4800, 0),
};
