import { scene, detail } from './stage.mjs';
import { box, badge, tick, times, gloss, glint, seal, heart, profile } from './paint.mjs';
import { rule, page } from './paper.mjs';
import { phone, screen } from './things.mjs';
import { soundBars } from './tech.mjs';
import { megaphone } from './business.mjs';

export function article(k, t, focus = '') {
  const head = focus === 'head',
    source = focus === 'source';
  return page(
    k,
    box(k, -9, -46, 78, 18, 4, head ? 'coral' : 'navy') +
      rule(k, -41, -46, 62, '#fff9de', 4) +
      box(k, -23, -5, 44, 43, 3, 'sky') +
      k.path('M-42 14L-25-10L-5 14Z', 'leaf') +
      k.oval(-12, -16, 7, 7, 'gold') +
      times(4, (i) => rule(k, 9, -23 + 11 * i, i === 3 ? 25 : 35, '#9b9ba9', 4)) +
      rule(k, -42, 29, 81) +
      rule(k, -42, 41, 76) +
      rule(k, -42, 58, 47, source ? 'coral' : 'blue', 5) +
      (head || source
        ? k.line(
            k.pill(head ? -9 : -19, head ? -46 : 58, head ? 88 : 59, 24, 5),
            'coral',
            3,
            tick(k, t)
          )
        : gloss(k, t, -37, -43, 59))
  );
}

export const media = {
  czasopismo: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(236, 310, 164) +
      k.at(
        234,
        167,
        box(k, -3, 3, 226, 279, 7, 'paper', 5) +
          box(k, 0, -6, 226, 276, 6, 'teal', 4) +
          rule(k, -87, -110, 149, 'paper', 16) +
          rule(k, -87, -84, 104, '#ccf4ef', 7) +
          p('fox', 2, 14, 1.08, -7, 'wave') +
          rule(k, -91, 100, 107, '#f5ffb3', 9) +
          box(k, 79, 99, 49, 44, 3, 'paper') +
          times(6, (i) => k.line(k.d`M${63 + 6 * i} 84v31`, 'navy', i % 2 ? 2 : 4)) +
          badge(k, 79, -77, 28, 'coral', seal(k, 0, 0, 15 * u, 'cream')),
        { angle: -9 }
      )
  ),
  artykuł: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(230, 316, 160) +
      k.at(201, 165, article(k, t), { scale: 1.88, angle: -6 }) +
      p('pen', 345, 174 + 22 * u, 1.25, 28)
  ),
  nagłówek: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(233, 306, 150) +
      k.at(206, 165, article(k, t, 'head'), { scale: 1.85, angle: -4 }) +
      k.arrow(403, 132, 289, 89, { bend: -29, width: 10, tone: 'red', grow: u })
  ),
  dziennikarz: scene(
    'sky',
    (k, t, p) =>
      k.shadow(231, 309, 178) +
      p('fox', 222, 171, 1.57, -1, {
        action: 'talk',
        paws: [
          [-58, 46],
          [67, 33],
        ],
        hold:
          p('notebook', -69, 37, 0.58, -9) +
          p('microphone', 83, 15, 0.63, -19) +
          p('idCard', 0, 53, 0.38, 4),
      })
  ),
  wywiad: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(238, 297, 203) +
      p('rabbit', 119, 181, 1.36, 3, {
        action: 'talk',
        paws: [
          [-47, 44],
          [71 + 14 * u, 38],
        ],
        hold: p('microphone', 77 + 15 * u, 20, 0.59, 1 + 7 * u),
      }) +
      p('bear', 359, 181, 1.34, -5, 'left') +
      p('chat', 295, 68, 0.65)
  ),
  wydarzenie: scene(
    'dusk',
    (k, t, p) =>
      k.shadow(234, 307, 168) +
      p('calendar', 163, 187, 1.65, -4, 16) +
      p('microphone', 339, 193, 1.18, 7) +
      times(3, (i) =>
        k.burst(86 + 146 * i, 75 + 15 * (i % 2), 38, k.span(t, 0.09 + i * 0.05, 0.74), {
          tone: 'gold',
          count: 8,
        })
      )
  ),
  źródło: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(221, 310, 150) +
      k.at(185, 162, article(k, t, 'source'), { scale: 1.76, angle: -4 }) +
      p('magnifier', 159, 276, 1.01, -16) +
      k.arrow(359, 135, 231, 247, { tone: 'teal', width: 10, grow: u })
  ),
  odcinek: scene(
    'night',
    (k, t, p, u) =>
      k.shadow(230, 302, 171) +
      k.at(
        235,
        162,
        screen(
          k,
          t,
          box(k, 0, 0, 139, 84, 5, 'teal') +
            p('play', 0, -2, 0.44) +
            times(4, (i) => k.oval(-21 + i * 14, 33, 3, 3, i === 2 ? 'gold' : 'paper'))
        ),
        { scale: 2.08 }
      ) +
      badge(k, 374, 88, 41, 'plum', k.write('3', 0, 0, 42, 'paper')) +
      glint(k, t, 350, 68, 12 * u)
  ),
  nagranie: scene(
    'mint',
    (k, t, p) =>
      k.shadow(234, 285, 182) +
      p('microphone', 134, 154, 1.38, -17) +
      k.at(304, 166, soundBars(k, t, 'blue'), { scale: 1.93 }) +
      k.oval(287, 248, 14, 14, 'red') +
      k.write('1:35', 349, 248, 29, 'navy')
  ),
  słuchacz: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(233, 308, 148) +
      p('bear', 225, 169, 1.68, 0, 'glad') +
      k.line('M131 151C112 7 333 7 317 151', 'navy', 19) +
      box(k, 133, 156, 38, 77, 18, 'teal', 4) +
      box(k, 315, 156, 38, 77, 18, 'teal', 4) +
      k.note(386, 108 - 23 * u, 29, 'plum', true)
  ),
  czytelnik: scene(
    'mint',
    (k, t, p) =>
      k.shadow(211, 306, 179) +
      p('professor', 187, 155, 1.62, 4, {
        paws: [
          [-64, 58],
          [67, 56],
        ],
        hold: p('opened', 1, 58, 0.92, 3 * k.swing(t)),
      }) +
      p('hot', 380, 241, 0.76)
  ),
  opublikować: scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(238, 302, 167) +
      p('laptop', 219, 187, 1.62, -5) +
      k.at(248 + 53 * u, 187 - 79 * u, article(k, t), { angle: 7, scale: 0.91 }) +
      k.arrow(380, 243, 380, 84, { grow: u, width: 12, tone: 'teal' })
  ),
  komentarz: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(214, 294, 174) +
      p('browser', 190, 145, 1.49, -4) +
      p('chat', 300, 202 + 23 * u, 1.39, 7)
  ),
  fałszywy: scene('rose', (k, t, p, u) => {
    const siren =
      k.path('M-53 3V-51C-53-119 53-119 53-51V3Z', 'red') +
      box(k, 0, 7, 128, 26, 10, 'navy', 4) +
      k.line('M-37-49Q-35-75-18-78', '#fff4d7', 9) +
      k.oval(0, -39, 36, 36, 'glow', 0.5 + 0.45 * k.swing(t, 5)) +
      k.line('M-66-75l-17-10M0-120v-17M68-75l17-10', 'orange', 9);
    return (
      k.shadow(235, 302, 199) +
      box(k, 147, 203, 196, 184, 17, 'steel', 5) +
      box(k, 147, 226, 170, 116, 8, 'navy') +
      box(k, 147, 225, 147, 78, 6, '#853b30') +
      k.path('M91 245L98 219Q102 196 123 206Q155 184 173 208Q200 207 203 244Z', 'gold') +
      k.line('M105 227H189M117 212l27 30M140 205l29 37M166 212l18 25', 'wood', 5, 0.7) +
      k.line('M88 250H207', 'paper', 6) +
      times(3, (i) => badge(k, 92 + 55 * i, 140, 17, 'navy', k.line('M0-8V0', 'steel', 4))) +
      k.steam(142, 116, t, { size: 35 }) +
      k.at(350, 204, siren) +
      p('no', 387, 231, 0.77 * u)
    );
  }),
  sławny: scene(
    'night',
    (k, t, p, u) =>
      k.path('M194 0H292L390 301H55Z', '#ffde8c', 0.39) +
      k.oval(222, 297, 148, 20, 'gold', 0.81) +
      p('singer', 230, 178, 1.41, 4, 'wave') +
      p('camera', 92, 258, 0.85, -19) +
      p('camera', 383, 236, 0.81, 14) +
      seal(k, 338, 83, 31 * u) +
      k.sparkle(100, 122, 16 * k.beat(t, 0.15, 0.66))
  ),
  wpis: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(226, 302, 153) +
      k.at(
        185,
        170,
        phone(
          k,
          t,
          profile(k, -19, -42, 12) +
            rule(k, 0, -42, 31, 'navy', 4) +
            times(3, (i) => rule(k, -30, -16 + 12 * i, 53, '#849aac', 4)) +
            heart(k, -17, 39, 12) +
            p('chat', 16, 38, 0.18)
        ),
        { angle: -6, scale: 1.75 }
      ) +
      p('pencil', 341, 144 + 18 * u, 1.53, 34)
  ),
  ankieta: detail('sky', 'list', 'question', { x: 326, y: 141, size: 1.78, scale: 1.21 }),
  ogłosić: scene(
    'butter',
    (k, t, p, u) =>
      k.shadow(238, 302, 171) +
      p('clerk', 155, 161, 1.48, 5, 'show') +
      k.at(307, 176, megaphone(k, t), { scale: 1.39, angle: -7 * u })
  ),
  pilot: scene(
    'lilac',
    (k, t, p, u) =>
      k.shadow(228, 302, 169) +
      p('monitor', 304, 137, 1.43) +
      p('play', 307, 112, 0.64 * u) +
      p('remote', 156, 188, 1.46, 24)
  ),
  'na bieżąco': scene(
    'sky',
    (k, t, p, u) =>
      k.shadow(222, 310, 171) +
      k.at(168, 167, article(k, t), { scale: 1.59, angle: -8 }) +
      p('timer', 321, 160, 1.3, 4) +
      p('bell', 349, 239, 0.69, 8 * u)
  ),
  zmyślić: scene(
    'peach',
    (k, t, p, u) =>
      k.shadow(169, 300, 120) +
      p('fox', 119, 179, 1.42, -5, 'talk') +
      k.thought(
        323,
        112,
        215,
        164,
        [-1, 1]
          .map((s) =>
            k.at(
              s * 29,
              -5,
              k.path('M-3 5Q17-17 53-32Q60-10 44-1Q56 17 21 18Q19 28-6 28Z', 'sky') +
                k.line('M8 5L37-10', '#f5ffff', 4),
              { sx: s, angle: s * 13 * k.swing(t, 3) }
            )
          )
          .join('') + p('pig', 0, 0, 0.61),
        { to: [215, 149] }
      ) +
      p('no', 345, 254, 0.68 * u)
  ),
  wiarygodny: scene(
    'mint',
    (k, t, p, u) =>
      k.shadow(227, 311, 175) +
      k.at(176, 168, article(k, t, 'source'), { scale: 1.72, angle: -4 }) +
      p('shield', 319, 179 - 6 * u, 1.31, 7)
  ),
};
