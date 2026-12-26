import { story } from '../phrases/stage.mjs';
import { bed, cushion } from '../everyday/furniture.mjs';
import { fox, cabin, meadow, wheelBag } from './trail.mjs';

/** A week that can show recurring dates without spelling out the answer. */
function week(s, cells, today, kind = 'yes') {
  return s.at(
    242,
    189,
    s.raised(s.pill(0, 0, 410, 142, 17), 'paper', 8) +
      s.box(0, -52, 411, 45, 14, 'teal') +
      s.repeat(7, (i) =>
        s.at(
          55 * (i - 3),
          0,
          s.box(0, -70, 13, 35, 6, 'navy') +
            s.box(0, 16, 50, 73, 7, today === i ? 'gold' : '#eee0ca') +
            (cells.includes(i) ? s.item(kind, 0, 14, 41, 4 * s.swing(s.t, 2, i / 6)) : '')
        )
      )
  );
}

function clockAtTwelve(night) {
  return story(
    night ? 'night' : 'sky',
    (s) =>
      (night ? s.moon(99, 90, 54) : s.sun(93, 92, 42, s.t)) +
      s.shadow(267, 314, 162) +
      s.clock(267, 181, 125, { time: 12, tone: night ? 'plum' : 'teal', numerals: true }) +
      s.burst(267, 181, 129, s.span(s.t, 0.31, 0.78), { tone: night ? '#fff5b7' : 'gold' }) +
      s.glint(355, 95, 21)
  );
}

export function twoSteps(s, first, second) {
  return (
    s.shadow(236, 294, 212) +
    s.at(118, 196, s.item(first, 0, 0, 181, 3 * s.wave), { opacity: 0.57 + 0.43 * s.accent }) +
    s.at(367, 197, s.item(second, 0, 0, 179, -4 * s.bob), { opacity: 0.37 + 0.63 * s.late }) +
    s.oval(107, 65, 33, 33, 'teal') +
    s.write(1, 107, 65, 34, 'paper') +
    s.oval(363, 65, 33, 33, 'blue') +
    s.write(2, 363, 65, 34, 'paper') +
    s.arrow(172, 67, 309, 67, { width: 11, tone: 'navy', grow: 0.41 + 0.59 * s.accent })
  );
}

export const pictures = {
  wiek: story(
    'butter',
    (s) =>
      s.pal('bear', 'glad', 81, 308, 113, { pose: 'wave' }) +
      s.pal('bear', 'joy', 211, 306, 177, { pose: 'show', phase: 0.2 }) +
      s.pal('bear', 'proud', 363, 300, 212, { phase: 0.7 }) +
      s.item('glasses', 362, 170, 114, 4 * s.wave, { tone: 'sky' }) +
      s.arrow(67, 137, 284, 56, { tone: 'teal', width: 10, bend: 41 })
  ),
  chwila: story(
    'sky',
    (s) =>
      s.at(184, 197, s.item('hourglass', 0, 0, 238, 7 * s.bob)) +
      s.shadow(192, 318, 137) +
      s.hand(350, 97, 145, { whose: 'rudek' }) +
      s.glint(127, 136)
  ),
  przedwczoraj: story(
    'sky',
    (s) =>
      s.shadow(236, 303, 207) +
      s.repeat(3, (i) => {
        const x = 86 + i * 153;
        const chosen = i === 0;
        return s.at(
          x,
          179,
          s.item('calendar', 0, 0, 134, 0, { day: 12 + i, tone: chosen ? 'teal' : 'coral' }) +
            (chosen ? s.item('car', 0, 96, 109) + s.glint(-39, 63) : s.item('rain', 0, 93, 85)),
          {
            angle: chosen ? -4 * s.bob : 0,
            scale: chosen ? 1 + 0.1 * s.accent : 1,
            opacity: chosen ? 1 : 0.76,
          }
        );
      }) +
      s.arrow(388, 66, 103, 66, {
        tone: 'navy',
        bend: -33,
        width: 11,
        grow: 0.42 + 0.58 * s.accent,
      })
  ),
  wkrótce: story(
    'mint',
    (s) =>
      s.door(180, 309, 256, { open: 0.28 * s.late, tone: 'teal' }) +
      s.item('clock', 335, 198, 168, 4, { speed: 0.28, hour: 11, minute: 43 }) +
      s.sparkle(373, 112, 21 * s.accent)
  ),
  niedawno: story(
    'lilac',
    (s) =>
      s.table(266) +
      s.item('plant', 150, 157, 232, 4 * s.bob) +
      s.item('price', 204, 208, 99, 15) +
      s.item('calendar', 347, 170, 145, 5, { day: 8 }) +
      s.arrow(378, 75, 235, 68, { width: 10, bend: -27, tone: 'navy' })
  ),
  wreszcie: story(
    'sky',
    (s) =>
      meadow(s) +
      cabin(s, 354, 267, 1.08) +
      s.pal('rabbit', 'delight', 148, 307, 226, { pose: 'cheer', jump: 21 * s.hop }) +
      s.item('key', 226, 114 - 42 * s.hop, 137, 10 * s.wave) +
      s.glint(308, 78, 17)
  ),
  nagle: story(
    'night',
    (s) =>
      s.pal('cat', s.accent > 0.6 ? 'shock' : 'sad', 156, 304, 223, { jump: 13 * s.hop }) +
      s.item('popcorn', 302, 254, 142, -6 + 15 * s.ring) +
      s.at(338, 116, s.item('bolt', 0, 0, 139, -7) + s.burst(0, 0, 80, s.span(s.t, 0.15, 0.46)), {
        scale: s.accent,
      })
  ),
  ciągle: story(
    'peach',
    (s) =>
      s.item('clock', 189, 182, 259, 0, { speed: 3, tone: 'teal' }) +
      s.item('infinity', 337, 225, 199, -11 + 8 * s.wave) +
      s.glint(121, 87)
  ),
  zwykle: story(
    'mint',
    (s) =>
      week(s, [0, 1, 2, 3, 4, 6], 3) +
      s.item('coffee', 130, 72, 97, 5 * s.wave) +
      s.item('clock', 339, 280, 121, 6, { hour: 7, speed: 0.1 })
  ),
  'od razu': story(
    'rose',
    (s) =>
      s.item('phone', 141, 170, 254, -9, { mark: 'chat', ring: true }) +
      s.item('bolt', 234, 149, 113, 6 * s.bob) +
      s.item('chat', 348, 171 - 13 * s.accent, 155, 8, { mark: 'yes' }) +
      s.motion(312, 253, 66, { tone: 'plum' })
  ),
  natychmiast: story(
    'butter',
    (s) =>
      cabin(s, 317, 299, 1.21, 'red') +
      s.bird(309 + 52 * s.accent, 96 - 32 * s.hop, 67, {
        tone: 'navy',
        wing: s.accent,
        open: s.accent,
      }) +
      s.pal('cat', 'mad', 87, 303, 172, { pose: 'point', look: 1 }) +
      s.say('surprise', 138, 74, 128, 121, 151, { angle: 7 * s.bob })
  ),
  'na razie': story(
    'peach',
    (s) =>
      s.item('box', 371, 237, 151) +
      cushion(s, 152, 254, 0.99, 4, 'sky', s.accent) +
      s.portrait('cat', 'sleep', 155, 223, 174, { angle: -9 }) +
      s.zzz(234, 146, s.t, { size: 31, tone: 'plum' }) +
      s.say('bed', 366, 81, 164, 258, 172, { think: true })
  ),
  'w końcu': story(
    'night',
    (s) =>
      s.item('film', 99, 148, 153) +
      s.arrow(156, 80, 251, 80, { tone: 'gold', bend: 26, width: 10 }) +
      bed(s, 298, 308, 0.86, 1, 'blue') +
      s.portrait('pup', 'sleep', 287, 153, 132, { angle: 6 }) +
      s.zzz(363, 113, s.t, { size: 21, tone: 'paper' })
  ),
  najpierw: story('butter', (s) => twoSteps(s, 'coffee', 'chat'), 0.34),
  jednocześnie: story(
    'mint',
    (s) =>
      s.pal('panda', 'puzzled', 244, 314, 214, { pose: 'run' }) +
      s.item('phone', 98, 179 + 8 * s.bob, 140, -15) +
      s.item('key', 371, 203 - 6 * s.bob, 139, 14) +
      s.item('clock', 235, 58, 87, 0, { speed: 1 })
  ),
  'z góry': story('lilac', (s) => twoSteps(s, 'cash', 'hammer'), 0.47),
  'spóźnić się': story(
    'sky',
    (s) =>
      s.item('clock', 104, 94, 152, 3, { hour: 9, minute: 17, speed: 0.23 }) +
      s.door(363, 290, 232, { tone: 'coral', open: 1 - s.accent, flip: true }) +
      s.pal('mouse', 'worry', 106 + 85 * s.accent, 316, 156, { pose: 'run', lean: 9 }) +
      s.motion(114, 245, 69, { tone: 'blue', opacity: s.accent })
  ),
  trwać: story(
    'mint',
    (s) =>
      s.clock(237, 148, 122, { time: 10 + 3 * s.accent, since: 10, tone: 'teal' }) +
      s.line('M52 302H426', 'paper', 21) +
      s.line(s.d`M52 302H${140 + 200 * s.accent}`, 'coral', 17) +
      s.oval(140 + 200 * s.accent, 302, 17, 17, 'red')
  ),
  minąć: story(
    'butter',
    (s) =>
      s.item('calendar', 308, 169, 244, 4, { day: 15 }) +
      s.at(
        248 - 162 * s.accent,
        166 + 31 * s.accent,
        s.item('calendar', 0, 0, 167, 2, { day: 1, tone: 'blue' }),
        { angle: -12 * s.accent, opacity: 1 - 0.51 * s.accent }
      ) +
      s.motion(187, 257, 69, { angle: 180, tone: 'blue' })
  ),
  przyszłość: story(
    'night',
    (s) =>
      s.shadow(236, 307, 152) +
      s.box(232, 286, 187, 51, 15, 'gold') +
      s.oval(231, 162, 136, 135, 'glow') +
      s.oval(231, 162, 122, 122, 'sky', 0.87) +
      s.oval(228, 166, 109, 110, 'plum', 0.62) +
      s.item('house', 231, 171 - 9 * s.bob, 157) +
      s.line('M138 131Q145 91 187 73', '#ffffff', 11, 0.86) +
      s.stars(230, 178, 150)
  ),
  przeszłość: story(
    'peach',
    (s) =>
      s.table(292) +
      s.item('openBook', 250, 218, 276, 4) +
      s.item('photo', 217, 139, 179, -11 + 2 * s.wave) +
      s.item('photo', 326, 169, 159, 12, { subject: 'heart' }) +
      s.arrow(343, 65, 117, 67, { width: 12, tone: 'wine', bend: -43 })
  ),
  zeszły: story(
    'lilac',
    (s) =>
      s.shadow(233, 299, 216) +
      s.item('calendar', 112, 176, 178, -6, { day: 19, tone: 'teal' }) +
      s.item('calendar', 361, 192, 166, 7, { day: 26, tone: 'coral' }) +
      s.arrow(314, 81, 157, 72, { tone: 'navy', bend: -65 + 6 * s.wave, width: 12 }) +
      s.write('-7', 113, 297, 34, 'navy') +
      s.glint(173, 146)
  ),
  doba: story(
    'dusk',
    (s) =>
      s.item('sun', 85, 84, 135) +
      s.item('moon', 398, 270, 119) +
      s.oval(238, 179, 127, 127, 'navy') +
      s.oval(238, 179, 109, 109, 'sky') +
      s.path('M238 70A109 109 0 0 1 238 288Z', '#54548f') +
      s.write(24, 240, 172, 78, 'paper') +
      s.at(238, 179, s.oval(0, -126, 12, 12, 'gold'), { angle: 360 * s.t }),
    0.412
  ),
  południe: clockAtTwelve(false),
  północ: clockAtTwelve(true),
  budzik: story(
    'rose',
    (s) =>
      s.shadow(243, 313, 142) +
      s.item('alarm', 240, 176, 296) +
      s.both((d) =>
        s.at(241, 140, s.line('M147-54Q177-25 168 17M179-80Q217-41 206-11', 'wine', 11, s.accent), {
          sx: d,
        })
      )
  ),
  'co drugi dzień': story(
    'lilac',
    (s) =>
      week(s, [0, 2, 4, 6], -1, 'star') +
      s.arrow(80, 85, 183, 85, { bend: 60, tone: 'plum', width: 9 }) +
      s.arrow(189, 85, 293, 85, { bend: 60, tone: 'plum', width: 9 }) +
      s.item('dumbbell', 232, 290, 114, 5 * s.wave),
    0.41
  ),
  'w samą porę': story(
    'sky',
    (s) =>
      s.item('clock', 146, 159, 242, -6, { hour: 11, minute: 57, speed: 0.05, tone: 'teal' }) +
      s.item('tick', 317, 238, 147, 4 * s.bob) +
      s.glint(384, 163, 24)
  ),
  pośpiech: story(
    'butter',
    (s) =>
      wheelBag(s, 231, 303, 1.43, 14 * s.wave) +
      s.item('boot', 91, 131, 129, -26 * s.bob) +
      s.item('shirt', 351, 106 - 31 * s.hop, 142, 21 * s.wave) +
      s.item('alarm', 370, 254, 123) +
      s.motion(124, 269, 68, { tone: 'orange' })
  ),
  'spieszyć się': story(
    'mint',
    (s) =>
      s.item('clock', 324, 145, 226, 5, { hour: 8, minute: 53, speed: 0.22 }) +
      fox(s, s.t, 141 + 31 * s.wave, 308, 1.23, {
        pack: true,
        step: s.swing(s.t, 6),
        lean: 16,
        mood: 'oh',
      }) +
      s.motion(78, 188, 68, { tone: 'blue' }) +
      s.puff(61, 294, 27, s.after(s.t, 0.21))
  ),
  zwlekać: story(
    'peach',
    (s) =>
      s.pal('dog', 'sleep', 146, 316, 236, { head: 11 }) +
      s.item('hourglass', 339, 184, 184, -6) +
      s.item('calendar', 314, 71, 109, 9, { day: 30 }) +
      s.zzz(62, 107, s.t, { size: 22 })
  ),
  tymczasem: story(
    'mint',
    (s) =>
      s.line('M239 26V328', 'teal', 5, 0.5) +
      s.pal('pig', 'talk', 112, 296, 187, { pose: 'wave' }) +
      s.item('receiver', 174, 162, 123, -11 * s.bob) +
      s.item('pot', 356, 217, 198, 0, { hot: true }) +
      s.steam(369, 141, s.t, { size: 55 }) +
      s.item('clock', 238, 86, 111, 0, { speed: 3 })
  ),
  tymczasowy: story(
    'butter',
    (s) =>
      s.shadow(237, 295, 181) +
      s.item('box', 119, 257, 125) +
      s.item('box', 343, 255, 124) +
      s.at(236, 203, s.box(0, 0, 376, 25, 6, 'wood') + s.item('plant', 86, -73, 142), {
        angle: 4 * s.bob,
      }) +
      s.item('hourglass', 145, 101, 135, -6)
  ),
};
