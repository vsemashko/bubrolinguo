import { person, pet } from './cast.mjs';
import { counter, offer, writing, nail, snip } from './actions.mjs';
import {
  scene,
  together,
  slide,
  shade,
  item,
  pal,
  cast,
  say,
  think,
  glint,
  rays,
  arrow,
  weather,
  fade,
  raw,
} from './stage.mjs';
import { watch } from './signs.mjs';
import { each, rect, box, ball, cream, blossom, both } from './brush.mjs';
import {
  weekday,
  portico,
  chalkboard,
  wedge,
  ship,
  sock,
  cone,
  snowman,
  lampShade,
} from './details.mjs';

// The cup is off its saucer. The last of the coffee pours out as it tips.
function spill(t, k) {
  const fall = k.hold(t, 0.07, 0.37, 0.7, 0.95);
  const angle = -90 * (1 - fall);
  return (
    k.oval(22, 56, 71 * fall, 10, '#703726') +
    k.at(
      -19 + 42 * (1 - fall),
      61 + 61 * Math.sin((angle * Math.PI) / 180),
      k.line('M-28-76Q-34-127 19-114Q40-111 40-76', 'teal', 12) +
        box(k, -2, -44, 124, 91, 16, 'teal', 8) +
        k.oval(51, -44, 18, 44, 'paper') +
        k.oval(53, -40, 14, 39, '#632b21') +
        k.line('M-41-73H13', cream, 8),
      { angle }
    )
  );
}

export const pictures = {
  ujawnić: scene(
    'mint',
    cast('szarlotka', 100, 194, 'talk'),
    counter(242),
    item('cake', 300, 202, 199),
    (t, k) => {
      const f = k.hold(t, 0.1, 0.4, 0.7, 0.98);
      return k.at(
        302 + 37 * f,
        261 - 138 * f,
        k.solid('M-120 0C-116 -151 116 -151 120 0Z', 'steel', 8) +
          k.line('M-88 -43Q-73 -81 -37 -87', cream, 12, 0.87) +
          box(k, 0, -2, 252, 18, 8, 'navy') +
          ball(k, 0, -114, 17, 'gold'),
        { sy: 0.78, angle: 12 * f }
      );
    },
    glint(227, 175, 18, 0.05)
  ),
  medium: scene(
    'sky',
    item('screen', 254, 119, 216),
    item('newspaper', 125, 216, 185, 'rock', -9),
    item('radio', 349, 235, 195),
    item('sound', 235, 106, 108, 'rest', 0, 'paper')
  ),
  doświadczyć: scene(
    'peach',
    (t, k) =>
      each(4, (i) =>
        each(2, (j) =>
          box(
            k,
            307 + 89 * j + 25 * (i % 2),
            151 + i * 41,
            86,
            39,
            4,
            i % 2 ? '#ce7054' : '#e98e67'
          )
        )
      ),
    pal('boy', 135, 199, 'sad'),
    (t, k) => {
      const u = k.beat(t, 0.16, 0.47) + k.beat(t, 0.53, 0.85);
      return (
        k.at(
          352,
          163,
          item('hammer', 0, -24, 172, 'rest', -27)(t, k) +
            k.hand(0, 14, 92, { whose: 'teodor', pose: 'grab', angle: -56 }),
          { angle: 52 - 95 * u }
        ) +
        each(6, (i) =>
          k.puff(230 + i * 17, 232 - 111 * k.after(t, i / 6), 42, k.after(t, i / 6), {
            tone: '#ccb5a5',
            opacity: 0.9 * k.ramp(k.after(t, i / 6), 0, 0.15),
          })
        )
      );
    },
    (t, k) => each(4, (i) => k.oval(95 + 17 * i, 142 + 13 * (i % 3), 6, 4, '#bc9282', 0.73))
  ),
  sekret: scene(
    'rose',
    pal('gran', 118, 192, 'talk'),
    pal('girl', 356, 143, 'think'),
    say('lock', 236, 93, 164, [159, 178]),
    item('soup', 239, 257, 129)
  ),
  tablica: scene(
    'butter',
    item(chalkboard, 233, 165, 351, 'rest'),
    item('rule', 353, 230, 149, 'sway', -21),
    glint(103, 62)
  ),
  organ: scene(
    'mint',
    pal('doctor', 113, 196, 'point'),
    item('heart', 306, 166, 208, 'pulse'),
    (t, k) => k.line('M218 181H263L280 164L295 210L312 126L325 186L341 168L353 181H399', cream, 8)
  ),
  wybuchnąć: scene(
    'sky',
    pal('boy', 93, 183, 'laugh', 260),
    pal('girl', 386, 184, 'laugh', 259),
    counter(235),
    (t, k) =>
      item(
        'birthday',
        239,
        187,
        190,
        'rest',
        20 * k.beat(t, 0.18, 0.7) + 13 * k.beat(t, 0.71, 0.98)
      )(t, k),
    (t, k) =>
      each(2, (i) =>
        k.at(i ? 386 : 93, 94, k.line('M-20-56L-26-74M0-59V-84M22-56L30-71', 'orange', 6), {
          scale: 0.82 + 0.1 * k.swing(t, 4),
        })
      )
  ),
  kiepski: scene(
    'lilac',
    pal('boy', 116, 184, 'sad', 252),
    counter(237),
    item('laptop', 313, 177, 258),
    (t, k) =>
      rect(k, 313, 157, 184, 133, 8, '#e1f4ff') +
      each(3, (i) => {
        const r = 27 + 23 * i;
        return k.line(
          k.d`M${313 - r} ${187 - 16 * i}q${r} ${-34 - 18 * i} ${r * 2} 0`,
          i === 0 ? 'coral' : '#b1c8da',
          11,
          i ? 0.8 : 0.66 + 0.32 * k.swing(t, 6)
        );
      }) +
      ball(k, 313, 204, 9, 'red')
  ),
  gabinet: scene(
    'dusk',
    pal('chief', 232, 220, 'sleep', 261),
    (t, k) => k.table(237, 326, 411, 114),
    item(lampShade, 103, 166, 124),
    item('folder', 347, 188, 102),
    (t, k) => k.zzz(295, 125, t, { size: 21 })
  ),
  wykonanie: scene(
    'butter',
    item('list', 101, 103, 145, 'rest', -8),
    (t, k) =>
      each(6, (i) =>
        k.oval(
          122 + i * 23,
          300 + 8 * (i % 2),
          8,
          5,
          'wood',
          1 - k.hold(t, 0.32 - i * 0.04, 0.44 - i * 0.04, 0.71, 0.97)
        )
      ),
    slide(
      -111,
      0,
      together(pal('woman', 387, 199, 'point', 316, -1), item('vacuum', 290, 250, 151))
    ),
    fade(0.36, 0.45, 0.69, 0.79, item('yes', 123, 152, 91, 'pulse'))
  ),
  żałosny: scene(
    'sky',
    weather('snow'),
    shade(238, 297, 149),
    item(snowman, 232, 193, 221, 'sway', 14),
    item('droplet', 270, 183, 37, 'float')
  ),
  aparat: scene(
    'peach',
    shade(234, 293, 179),
    item('camera', 231, 179, 311, 'rock', -4),
    item('photo', 369, 251, 119, 'rest', 12)
  ),
  wręcz: scene(
    'rose',
    pal('father', 132, 242, 'angry'),
    (t, k) => item(watch(6, 0, true), 340, 210, 198, 'rest', 12 * k.shake(t, 0.12, 0.8, 6))(t, k),
    say('exclaim', 282, 72, 132, [196, 148]),
    (t, k) =>
      k.line('M358 84L363 58M385 90L403 63M404 105L432 88', 'red', 7, 0.72 + 0.22 * k.swing(t, 5))
  ),
  uderzenie: scene(
    'mint',
    item('art', 111, 184, 179, 'rest', -7),
    (t, k) =>
      k.line('M55 114L111 73L170 111', 'wood', 5) +
      k.oval(111, 73, 9, 9, 'navy') +
      box(k, 311, 262, 269, 51, 5, 'wood') +
      k.line('M190 254H271M292 271H406', '#854121', 4, 0.65),
    nail(271, 237)
  ),
  żądać: scene(
    'dusk',
    pal('cat', 130, 213, 'angry'),
    say('fish', 332, 114, 213, [202, 173]),
    item('plate', 326, 257, 123),
    item('exclaim', 414, 183, 84, 'rock')
  ),
  modlitwa: scene(
    'night',
    item('church', 132, 162, 200),
    pal('mother', 322, 221, 'pray'),
    item('candle', 218, 260, 131),
    glint(313, 61),
    glint(397, 78, 11, 0.31)
  ),
  poszukiwać: scene(
    'butter',
    item('shop', 119, 144, 192),
    item('donut', 114, 160, 91),
    pal('clerk', 326, 203, 'talk'),
    say('question', 235, 79, 148, [276, 150]),
    (t, k) => {
      const x = 255 + 86 * k.hold(t, 0.1, 0.4, 0.71, 0.98);
      return (
        item('lens', x, 204, 209)(t, k) +
        k.hand(x + 53, 259, 94, { angle: -43, pose: 'grab', whose: 'dzejson' })
      );
    }
  ),
  brawo: scene('sky', item('medal', 240, 90, 145, 'pulse'), (t, k) => {
    const clap = k.beat(t, 0.03, 0.27) + k.beat(t, 0.3, 0.54) + k.beat(t, 0.57, 0.81);
    return (
      k.hand(130 + 86 * clap, 163, 166, { pose: 'open', whose: 'rudek', angle: 18 }) +
      k.hand(350 - 86 * clap, 163, 166, {
        pose: 'open',
        whose: 'szarlotka',
        flip: true,
        angle: -18,
      }) +
      k.burst(240, 150, 81, k.span(k.after(t, 0.42), 0, 0.19), {
        tone: 'orange',
        count: 5,
        from: -0.27,
        to: 0.27,
      })
    );
  }),
  stolica: scene(
    'mint',
    item('country', 161, 191, 265),
    item('city', 312, 203, 220),
    item('crown', 313, 78, 143, 'float'),
    (t, k) => k.star(161, 170, 28 + 5 * k.swing(t, 2), 'red'),
    glint(266, 66)
  ),
  żółty: scene(
    'lilac',
    item('fridge', 163, 171, 258),
    item(wedge, 159, 165, 119),
    item(wedge, 318, 234, 201, 'rock', -8),
    (t, k) => ball(k, 361, 85, 47, 'gold')
  ),
  obietnica: scene(
    'sky',
    pal('boy', 122, 210, 'self'),
    item('sink', 343, 223, 204),
    say('yes', 255, 87, 166, [175, 170]),
    item('plate', 369, 189, 92, 'sway', 56)
  ),
  wóz: scene('peach', (t, k) => {
    const f = k.hold(t, 0.06, 0.47, 0.68, 0.97);
    return (
      k.shadow(191 + 65 * f, 293, 151) +
      k.at(
        187 + 65 * f,
        173,
        k.line('M65 36L176-61L197-55', 'wood', 14) +
          k.at(-40, -63, raw('flower', t, k), { angle: -9, scale: 0.76 }) +
          k.at(21, -61, raw('flower', t, k, 'gold'), { angle: 24, scale: 0.66 }) +
          k.path('M-138-56H136L116 45H-117Z', '#8a452d') +
          each(3, (i) => box(k, 0, -43 + i * 37, 288 - 13 * i, 32, 8, '#db8146')) +
          both(
            (s) =>
              box(k, 88 * s, -8, 17, 118, 6, '#8a482f') +
              k.at(
                80 * s,
                69,
                ball(k, 0, 0, 49, 'navy') +
                  ball(k, 0, 0, 35, 'gold') +
                  each(3, (i) => k.at(0, 0, k.line('M-32 0H32', 'wood', 7), { angle: 60 * i })) +
                  ball(k, 0, 0, 11, 'steel'),
                { angle: 78 * f }
              )
          ),
        { angle: 1.8 * k.swing(t, 3) }
      )
    );
  }),
  ostateczny: scene(
    'mint',
    shade(210, 304, 139),
    item('list', 208, 173, 273),
    (t, k) => {
      const seal = k.hold(t, 0.29, 0.4, 0.76, 0.98);
      return (
        k.at(247, 237, ball(k, 0, 0, 53, 'teal') + k.check(0, 1, 33, cream), { scale: seal }) +
        k.at(
          278 + 48 * seal,
          110 - 24 * seal + 89 * k.beat(t, 0.1, 0.47),
          box(k, 0, 0, 104, 26, 10, 'wine') +
            box(k, 0, 13, 91, 11, 5, 'navy') +
            k.solid('M-28-70Q-12-24-30-10H30Q12-24 28-70Z', 'wood', 4) +
            ball(k, 0, -63, 31, 'wood'),
          { angle: 18 * seal }
        )
      );
    },
    glint(281, 208, 15, 0.1)
  ),
  zdarzenie: scene(
    'sky',
    pal('chief', 113, 187, 'wow', 252),
    (t, k) => k.table(278, 305, 290, 132),
    item(spill, 299, 133, 140),
    (t, k) => {
      const f = k.hold(t, 0.26, 0.45, 0.76, 0.91);
      return (
        k.line('M334 174Q341 208 344 298', '#713420', 9, 0.86 * f) +
        k.oval(341, 306, 69 * f, 12, '#713420', 0.91)
      );
    },
    item('exclaim', 181, 74, 111, 'show')
  ),
  // An old detective film, framed by the perforated edges of the film stock.
  pistolet: scene(
    'lilac',
    item('film', 237, 183, 391),
    (t, k) =>
      rect(k, 237, 192, 307, 164, 9, '#b4d6db') +
      k.at(
        241,
        195,
        k.solid('M-108-54H87V-14H58L74 57H27L6-12H-108Z', 'navy', 6) +
          rect(k, 42, -30, 42, 12, 4, 'steel') +
          k.line('M-23-15Q-22 26 15 9M-2-11L-8-3', 'navy', 7) +
          k.line('M34 10L45 43', 'wood', 12),
        { angle: -5 + 3 * k.swing(t) }
      ),
    glint(164, 117, 15)
  ),
  senator: scene(
    'mint',
    item(portico, 156, 157, 246),
    pal('chief', 336, 217, 'talk'),
    (t, k) => box(k, 329, 275, 177, 85, 8, 'wood') + k.line('M275 236v-36h22', 'navy', 7),
    item('flag', 241, 120, 87, 'sway')
  ),
  interesujący: scene(
    'butter',
    item('washer', 359, 189, 189),
    pal('girl', 144, 236, 'wow'),
    item('openBook', 144, 253, 155),
    glint(244, 129, 24),
    glint(213, 101, 12, 0.18)
  ),
  zmarły: scene(
    'dusk',
    item('photo', 226, 165, 276),
    (t, k) =>
      k.clip(k.pill(224, 149, 182, 156, 6), pal('grandpa', 221, 159, 'smile', 250)(t, k)) +
      k.line('M244 50L331 128', '#37253e', 20),
    item('candle', 351, 246, 141),
    item('flower', 144, 259, 121, 'rest', -64, 'paper')
  ),
  schody: scene(
    'sky',
    item('stairs', 238, 174, 296),
    slide(86, -84, item('shoe', 135, 188, 111, 'rock')),
    arrow(94, 147, 217, 46, 9, 'blue')
  ),
  pogląd: scene(
    'peach',
    pal('son', 97, 150, 'yes'),
    pal('boy', 383, 150, 'no'),
    think('yes', 122, 90, 152, [136, 174]),
    think('no', 360, 90, 152, [351, 161]),
    item('table', 243, 257, 174),
    item(sock, 249, 175, 117, 'rest', 80)
  ),
  wielkość: scene(
    'lilac',
    item('fish', 239, 126, 262, 'float'),
    item('rule', 240, 219, 299, 'rest', 43),
    item('fish', 167, 292, 110, 'sway'),
    (t, k) => k.line('M113 178V72M367 178V72', '#9353ae', 4, 0.69)
  ),
  zeznanie: scene(
    'mint',
    pal('cat', 119, 201, 'talk', 257),
    pal('clerk', 362, 170, 'read', 259),
    counter(223),
    item('mic', 214, 200, 125),
    item('folder', 347, 255, 124, 'rest', -9),
    say('sound', 243, 84, 153, [196, 147])
  ),
  brudny: scene(
    'peach',
    (t, k) =>
      k.oval(221, 294, 194, 41, '#964d32') +
      each(4, (i) => k.oval(102 + 76 * i, 318 - 12 * (i % 2), 31, 5, '#c2754c')),
    pal('dog', 234, 250, 'beam', 303),
    (t, k) =>
      [
        [188, 265],
        [227, 232],
        [270, 269],
        [302, 119],
        [153, 164],
        [207, 116],
      ]
        .map(([x, y], i) =>
          k.at(x, y, k.path(k.scallop(0, 0, i % 2 ? 17 : 13, 7), '#683021', 0.88), {
            scale: 0.94 + 0.11 * k.swing(t, 2, i / 6),
          })
        )
        .join('') +
      both((s) =>
        each(3, (i) => {
          const u = k.after(t, i / 3);
          return k.oval(
            233 + s * (109 + 77 * u),
            298 - 111 * Math.sin(u * Math.PI),
            8,
            11,
            '#974d32',
            k.hold(u, 0.04, 0.18, 0.76, 0.97)
          );
        })
      )
  ),
  procedura: scene(
    'sky',
    pal('clerk', 333, 172, 'read', 240),
    item('list', 116, 121, 168),
    counter(220),
    offer('ticket', 220, 227, 144, -1, 'teodor', 133, -11),
    slide(-55, 0, item('money', 391, 256, 134), 0.23, 0.56, 0.67, 0.95),
    glint(325, 209, 15, 0.24)
  ),
  świętować: scene(
    'rose',
    cast('rudek', 105, 191, 'doze'),
    rays(335, 129, 90, 'gold'),
    item('birthday', 330, 201, 220),
    item('gift', 242, 267, 125),
    (t, k) =>
      each(9, (i) => {
        const u = k.after(t, i / 9);
        return k.at(
          135 + i * 31,
          27 + 159 * u,
          rect(k, 0, 0, 10, 19, 3, ['teal', 'red', 'gold'][i % 3]),
          { angle: 400 * u, opacity: k.hold(u, 0.03, 0.1, 0.69, 0.96) }
        );
      })
  ),
  prędko: scene('sky', slide(-61, 0, pal('dog', 401, 188, 'talk')), (t, k) => {
    const f = k.hold(t, 0.15, 0.37, 0.71, 0.97);
    const x = 281 - 143 * f;
    return (
      item(cone, x, 146 - 24 * f, 201, 'rest', -11 * f)(t, k) +
      k.hand(x - 4, 188 - 14 * f, 101, { pose: 'grab', whose: 'rudek', angle: 27 }) +
      k.motion(x + 111, 78, 76, { angle: 178, tone: 'blue' })
    );
  }),
  dar: scene(
    'lilac',
    cast('karolina', 170, 235, 'mic'),
    (t, k) =>
      each(4, (i) => {
        const u = k.after(t, i / 4);
        return k.at(
          257 + 147 * u,
          159 - 93 * u + 20 * k.swing(u, 2),
          k.note(0, 0, 31 + 5 * k.swing(t, 2), i % 2 ? 'plum' : 'teal'),
          { opacity: k.hold(u, 0.02, 0.14, 0.81, 0.97) }
        );
      }),
    glint(101, 86, 16),
    glint(391, 146, 16, 0.22)
  ),
  cenny: scene(
    'butter',
    rays(211, 148, 114, 'orange'),
    item('book', 203, 167, 234, 'rock', -12, 'plum'),
    item('ring', 346, 246, 137, 'pulse'),
    glint(338, 196)
  ),
  krzesło: scene(
    'sky',
    shade(234, 307, 125),
    item('chair', 234, 176, 292, 'rest', 0, 'teal'),
    (t, k) => {
      const u = k.hold(t, 0.1, 0.4, 0.7, 0.98);
      return item(
        'cap',
        363 - 137 * u,
        102 + 54 * u - 35 * k.beat(t, 0.08, 0.42),
        119,
        'rest',
        39 - 50 * u,
        'coral'
      )(t, k);
    }
  ),
  legenda: scene(
    'night',
    item('openBook', 199, 240, 235),
    item('castle', 233, 117, 161, 'show'),
    item('star', 364, 88, 84, 'spin'),
    (t, k) => k.oval(347, 273, 66, 34, 'steel'),
    glint(322, 249, 25)
  ),
  dowodzić: scene(
    'mint',
    item('shirt', 189, 167, 251, 'rest', 0, 'teal'),
    (t, k) =>
      each(11, (i) =>
        k.oval(175 + 29 * k.swing(i / 6), 126 + 7 * i, 7, 5, i % 2 ? 'wood' : 'gold')
      ),
    item('cake', 376, 206, 143),
    (t, k) => {
      const u = k.hold(t, 0.15, 0.4, 0.75, 0.98);
      const x = 311 - 115 * u;
      return (
        item('lens', x, 191, 197)(t, k) +
        k.hand(x + 53, 243, 92, { angle: -43, pose: 'grab', whose: 'dzejson' })
      );
    }
  ),
  osiągnięcie: scene(
    'sky',
    rays(242, 100, 81),
    pal('daughter', 240, 161, 'lift', 305),
    item('trophy', 240, 89, 143),
    item('alarm', 87, 246, 136, 'rock'),
    glint(237, 50, 24)
  ),
  kosmiczny: scene(
    'night',
    item('globe', 124, 236, 204),
    (t, k) => {
      const f = k.hold(t, 0.05, 0.46, 0.64, 0.98);
      return k.at(210 + 97 * f, 226 - 103 * f, raw('rocket', t, k), { angle: 42, scale: 1.04 });
    },
    item('moon', 398, 238, 104, 'float'),
    glint(394, 96),
    glint(222, 47, 9, 0.1),
    glint(101, 119, 15, 0.22)
  ),
  nawzajem: scene(
    'peach',
    pal('boy', 119, 170, 'talk', 274),
    pal('daughter', 360, 174, 'talk', 276),
    counter(236),
    item('plate', 124, 260, 131),
    item('plate', 351, 260, 142),
    item('bread', 351, 228, 108),
    fade(0.02, 0.24, 0.68, 0.85, say('heart', 168, 61, 124, [170, 165], 'red')),
    fade(0.22, 0.4, 0.79, 0.98, say('heart', 308, 60, 122, [302, 167], 'plum'))
  ),
  kartka: scene(
    'mint',
    shade(197, 311, 157),
    (t, k) =>
      box(k, 200, 172, 221, 271, 6, 'paper', 5) +
      k.path('M242 302L306 237V302Z', '#efcf9d') +
      each(3, (i) => k.line(k.d`M124 ${84 + i * 31}h${99 + (i % 3) * 16}`, '#9b95a9', 8)),
    writing(123, 215, 132)
  ),
  historyczny: scene('butter', (t, k) =>
    k.at(
      240,
      177,
      box(k, 0, 0, 355, 248, 14, '#e6b278') +
        box(k, 0, -1, 331, 229, 14, '#ffecbc') +
        both(
          (s) => box(k, 0, s * 110, 402, 32, 14, '#d59b57') + ball(k, -177, s * 110, 15, '#87512b')
        ) +
        item('castle', -54, 0, 214)(t, k) +
        item('flag', 84, -41, 101, 'sway')(t, k) +
        each(3, (i) => k.line(k.d`M50 ${29 + 18 * i}h${77 - i * 8}`, '#bc7e40', 6)),
      { angle: -4 + 1.6 * k.swing(t) }
    )
  ),
  wiosna: scene(
    'sky',
    item('sun', 369, 84, 121),
    (t, k) => k.path('M0 249Q186 168 480 258V360H0Z', 'leaf'),
    item('tree', 177, 159, 248, 'sway'),
    (t, k) =>
      each(5, (i) =>
        blossom(k, 131 + i * 21, 88 + 43 * (i % 2), 14 + 4 * k.swing(t, 2, i / 4), 'pink')
      ),
    item('flower', 329, 245, 144, 'sway'),
    item('flower', 405, 262, 91, 'sway', 14, 'paper')
  ),
  oświadczenie: scene(
    'lilac',
    pal('boy', 105, 173, 'talk', 253),
    pal('daughter', 369, 169, 'ask', 252),
    counter(217),
    item('mic', 204, 186, 123),
    (t, k) =>
      k.at(
        287,
        232,
        k.solid('M-51-23L-31-12L-9-28L4 13L-45 21Z', 'teal', 5) +
          k.solid('M2-4L31-22L50 9L34 16Z', 'teal', 4) +
          k.path('M-9 24L13 14L21 23Z', 'teal'),
        { angle: 5 }
      ),
    say(
      (t, k) =>
        k.solid('M-49-75H49Q20-40 44-15C87 51 24 83-11 71Q-75 64-43-13Q-16-43-49-75Z', 'teal', 8) +
        k.line('M-19-40L14-18L-12 8L10 52', cream, 8),
      244,
      70,
      145,
      [175, 134]
    )
  ),
  koleżanka: scene(
    'mint',
    pal('woman', 117, 203, 'wave', 260),
    pal('clerk', 359, 190, 'smile', 234),
    counter(223),
    item('laptop', 351, 234, 141),
    item('coffee', 112, 218, 101),
    slide(-59, 0, item('charger', 288, 203, 100), 0.04, 0.45, 0.63, 0.94),
    glint(190, 175, 13)
  ),
  chleb: scene(
    'sky',
    shade(238, 280, 190),
    item('bread', 223, 175, 348, 'rock'),
    (t, k) =>
      k.steam(218, 103, t, { size: 53 }) +
      each(6, (i) => k.oval(342 + 18 * k.swing(i / 5), 259 + i * 6, 5, 3, 'orange'))
  ),
  dzieje: scene(
    'butter',
    item('openBook', 236, 227, 278),
    item('castle', 126, 123, 155, 'show'),
    item('city', 342, 126, 150, 'show'),
    arrow(191, 85, 275, 85, 15, 'wood', 9)
  ),
  perspektywa: scene(
    'sky',
    pal('boy', 111, 198, 'sad'),
    think(
      (t, k) =>
        item('landscape', 0, -2, 196)(t, k) +
        box(k, 35 + 25 * k.swing(t, 2), -25, 67, 43, 9, 'gold'),
      312,
      111,
      250,
      [208, 182]
    ),
    item('bucket', 317, 256, 123),
    item('droplet', 385, 276, 66, 'bounce')
  ),
  łza: scene(
    'rose',
    item('eye', 221, 133, 305),
    (t, k) => item('droplet', 301, 182 + 83 * k.beat(t, 0.06, 0.73), 94)(t, k),
    glint(287, 232, 15)
  ),
  rezultat: scene(
    'mint',
    (t, k) =>
      k.at(253, 197, person(k, t, 'son', 'sad'), { scale: 1.25 }) +
      k.path('M196 132L189 85L216 98L212 52L247 82L258 37L270 89L309 67L296 128Z', '#75372a') +
      k.line('M238 95L231 82M263 86L260 67', '#b26336', 6),
    snip(108, 105, 98, 149),
    (t, k) =>
      each(4, (i) => {
        const f = k.after(t, i / 4);
        return k.at(123 + i * 28, 113 + 194 * f, k.path('M-9-6Q-2 7 11 4Q-4 17-9-6Z', '#75372a'), {
          angle: 400 * f,
          opacity: k.hold(f, 0.06, 0.24, 0.7, 0.94),
        });
      }),
    item('cap', 371, 253, 141, 'rest', 16)
  ),
  okręt: scene(
    'sky',
    (t, k) =>
      k.path('M0 225Q211 208 480 226V360H0Z', 'teal') +
      each(4, (i) => k.line(k.d`M${14 + 111 * i} ${282 + (i % 2) * 34}q29 8 71 0`, cream, 7, 0.72)),
    item(ship, 239, 161, 304),
    (t, k) => k.line('M82 251Q216 258 402 248', '#d2ffff', 7)
  ),
  odciąć: scene(
    'peach',
    item('shirt', 141, 170, 235, 'rest', 0, 'teal'),
    (t, k) => {
      const f = k.hold(t, 0.32, 0.54, 0.73, 0.96);
      return (
        k.line('M211 113L262 158', 'navy', 5) +
        k.at(
          262 + 59 * f,
          158 + 95 * f,
          k.line('M0 0L42 15', 'navy', 5) + item('tag', 56, 36, 108, 'rest', -21)(t, k),
          { angle: 15 * f }
        )
      );
    },
    snip(309, 113, -133, 168),
    (t, k) => k.burst(263, 157, 31, k.span(t, 0.33, 0.56), { tone: 'orange', count: 6 })
  ),
  wspólnie: scene(
    'sky',
    item('landscape', 247, 91, 133),
    pal('father', 110, 194, 'hold'),
    pal('daughter', 369, 163, 'hold'),
    (t, k) => {
      const y = 237 + 6 * k.swing(t, 2);
      return (
        box(k, 234, y + 16, 164, 76, 15, 'teal') +
        each(3, (i) => item('plate', 186 + i * 42, y - 10, 81, 'rest', 73)(t, k)) +
        box(k, 234, y, 174, 18, 8, 'navy') +
        k.line(k.d`M171 ${y + 28}H296`, cream, 4, 0.86)
      );
    }
  ),
  niezbyt: scene(
    'sky',
    pal('son', 110, 178, 'read', 250),
    counter(232),
    item('soup', 264, 194, 228),
    (t, k) => {
      const f = k.hold(t, 0.15, 0.34, 0.65, 0.88);
      return (
        item('salt', 339, 87, 117, 'rest', -119 * f + 6 * k.shake(t, 0.23, 0.7, 4))(t, k) +
        k.hand(358, 88 - 13 * f, 85, { pose: 'grab', angle: -105, whose: 'rudek' }) +
        each(6, (i) => {
          const u = k.after(t, i / 6);
          return k.oval(
            298 + 9 * k.swing(i / 6) - 22 * u,
            115 + 79 * u,
            4,
            4,
            '#fff',
            k.hold(t, 0.24, 0.33, 0.62, 0.75) * k.hold(u, 0.01, 0.17, 0.89, 0.99)
          );
        })
      );
    }
  ),
  szok: scene(
    'lilac',
    pal('girl', 134, 221, 'wow'),
    item('letter', 329, 178, 206, 'rock'),
    item('money', 346, 155, 113, 'bounce'),
    item('exclaim', 212, 81, 91, 'pulse')
  ),
  startować: scene(
    'sky',
    (t, k) =>
      each(3, (i) => {
        const u = k.after(t, i / 3);
        return k.puff(44 + 21 * i, 253 - 46 * u, 32, u, {
          tone: cream,
          opacity: 0.9 * k.ramp(u, 0, 0.16),
        });
      }),
    (t, k) =>
      k.path('M0 281L480 258V360H0Z', '#63728b') +
      k.line('M9 323L88 319M129 317L207 313M277 307L359 301', cream, 8),
    (t, k) => {
      const f = k.hold(t, 0.05, 0.55, 0.72, 0.97);
      const x = 132 + 207 * f,
        y = 240 - 141 * f * f;
      return (
        k.shadow(x, 283, 88 - 32 * f, 0.7 - 0.59 * f) +
        k.at(
          x,
          y,
          k.path('M-76-9L-101-56L-79-56L-42-24Z', 'red') +
            k.solid('M-108-26H70Q113-26 132-3Q118 18 74 17L-62 14Z', 'paper', 6) +
            k.path('M-85-7H116L104 3H-70Z', 'coral') +
            each(6, (i) => rect(k, -47 + i * 21, -16, 11, 11, 4, 'blue')) +
            k.path('M66-23L89-22L101-13H72Z', 'navy') +
            k.solid('M9 2H61L-8 43H-44Z', 'steel', 5) +
            box(k, 12, 25, 55, 21, 9, 'navy') +
            k.line('M29 17V32', 'sky', 5),
          { angle: -29 * f }
        )
      );
    }
  ),
  zmęczony: scene(
    'dusk',
    item('sofa', 243, 201, 321),
    item('pillow', 154, 173, 140, 'rest', -29),
    (t, k) =>
      k.at(235, 178, person(k, t, 'daughter', 'sleep'), { angle: -63, scale: 0.82 }) +
      k.zzz(209, 102, t),
    item('moon', 380, 80, 89)
  ),
  stamtąd: scene(
    'lilac',
    item('stairs', 120, 203, 212),
    arrow(123, 76, 254, 68, 31, 'blue'),
    slide(
      98,
      0,
      together(
        pal('man', 248, 201, 'hold'),
        item('honey', 209, 252, 68),
        item('honey', 285, 252, 68),
        item('honey', 247, 251, 73),
        (t, k) => box(k, 246, 278, 136, 9, 3, 'wood')
      )
    )
  ),
  wodny: scene(
    'sky',
    item('sink', 220, 188, 251),
    (t, k) =>
      k.line('M204 114Q211 141 204 168', 'blue', 13, 0.68) +
      each(8, (i) => {
        const u = k.after(t, i / 8),
          s = i % 2 ? 1 : -1;
        return k.oval(
          216 + s * (44 + 128 * u),
          167 - 85 * Math.sin(Math.PI * u),
          7,
          11,
          'blue',
          k.hold(u, 0.02, 0.22, 0.71, 0.96)
        );
      }),
    item('droplet', 398, 91, 112, 'float'),
    glint(337, 116)
  ),
  opór: scene('mint', item('bath', 154, 218, 260), (t, k) => {
    const pull = k.hold(t, 0.09, 0.38, 0.72, 0.97);
    const x = 355 - 33 * pull + 6 * k.shake(t, 0.34, 0.76, 6);
    return (
      k.at(x, 216, pet(k, t, 'cat', 'angry'), { angle: 15 * pull, scale: 0.97, sx: -1 }) +
      k.line(k.d`M${x - 32} 254L266 216`, 'orange', 20) +
      k.oval(262, 214, 11, 15, cream) +
      k.line('M318 99L305 72M343 90L347 60M365 99L388 80', 'red', 7, pull) +
      k.motion(438, 250, 34, { tone: 'wood', angle: 2 })
    );
  }),
  użytkownik: scene(
    'sky',
    pal('man', 181, 212, 'read', 244),
    counter(219),
    item('laptop', 194, 222, 159),
    (t, k) => k.oval(269, 254, 21, 12, 'navy') + k.line('M268 245V249', cream, 3),
    think('badge', 348, 99, 167, [250, 150]),
    item('coffee', 390, 226, 111)
  ),
  tło: scene(
    'butter',
    pal('boy', 132, 112, 'wave', 216),
    item('birthday', 306, 183, 209),
    (t, k) =>
      k.line(k.pill(239, 169, 410, 294, 11), cream, 12) +
      rect(k, 239, 286, 419, 63, 5, 'paper', 0.94) +
      k.heart(392, 288, 18, 'coral'),
    arrow(164, 61, 118, 92, 13, 'teal', 9)
  ),
  duma: scene(
    'mint',
    pal('father', 136, 236, 'beam'),
    item('shelf', 345, 188, 206),
    item('star', 275, 79, 106, 'pulse'),
    glint(389, 111)
  ),
  picie: scene(
    'peach',
    item('bus', 139, 183, 206),
    pal('girl', 337, 225, 'smile'),
    item('glass', 291, 256, 106),
    (t, k) =>
      k.line('M293 268L308 198L337 195', 'red', 7) +
      k.oval(
        294 + 9 * ((t * 3) % 1),
        266 - 52 * ((t * 3) % 1),
        3,
        3,
        cream,
        k.hold((t * 3) % 1, 0.06, 0.17, 0.82, 0.97)
      )
  ),
  'ukazać się': scene(
    'lilac',
    cast('profesor', 114, 206, 'glad'),
    (t, k) =>
      box(k, 333, 278, 222, 39, 7, 'wood') +
      each(3, (i) =>
        k.at(
          330 - i * 3,
          245 - 13 * i,
          box(k, 0, 0, 143, 17, 5, i === 2 ? 'plum' : 'navy') + rect(k, 1, -1, 130, 9, 3, 'paper'),
          { angle: i % 2 ? 4 : -3 }
        )
      ),
    rays(334, 109, 84),
    slide(0, -95, item('book', 326, 231, 173, 'rest', 11, 'plum')),
    glint(386, 79)
  ),
  wisieć: scene('butter', (t, k) => {
    const angle = 8 + 6 * k.swing(t, 2);
    return (
      k.oval(240, 48, 8, 7, 'navy') +
      k.at(240, 49, k.line('M-94 95L0 0L94 95', 'wood', 5) + item('art', 0, 151, 264)(t, k), {
        angle,
      })
    );
  }),
  'napić się': scene(
    'sky',
    item('mountain', 352, 167, 232),
    pal('boy', 142, 236, 'smile'),
    (t, k) => {
      const f = k.hold(t, 0.1, 0.39, 0.66, 0.97);
      const x = 175 - 33 * f,
        y = 222 - 28 * f;
      return (
        k.line(k.d`M188 258L${x + 35} ${y + 38}`, 'gold', 22) +
        k.at(
          x,
          y,
          k.at(29, 33, raw('glass', t, k), { scale: 0.45 }) +
            k.oval(42, 44, 13, 12, '#df9161') +
            k.oval(40, 38, 12, 7, '#ffc28a'),
          { angle: -14 * f }
        )
      );
    }
  ),
  odnieść: scene(
    'mint',
    item('house', 98, 202, 188),
    slide(-102, 0, together(pal('woman', 389, 194, 'walk'), item('pan', 338, 260, 90))),
    arrow(369, 75, 171, 107, 38, 'blue')
  ),
  tragedia: scene(
    'dusk',
    (t, k) =>
      k.at(
        229,
        171,
        k.solid('M-112-106Q0-67 112-106Q127 70 0 124Q-121 71-112-106Z', 'paper', 9) +
          both((s) =>
            k.at(
              53 * s,
              -9,
              k.path('M-37-15Q0-7 32-35Q22 25-37-15Z', 'navy') +
                k.line('M-37-46Q-12-30 20-60', 'navy', 8),
              { sx: -s }
            )
          ) +
          k.path('M-62 79Q0-11 62 79Q0 41-62 79Z', 'navy') +
          item('droplet', 58, 13 + 45 * k.beat(t, 0.1, 0.72), 50)(t, k),
        { angle: -13 + 4 * k.swing(t) }
      ),
    (t, k) =>
      both((s) =>
        k.at(
          240,
          0,
          k.path('M-245-3H-93Q-94 121-178 203Q-128 262-131 364H-254Z', 'wine') +
            k.line('M-143 0Q-129 87-199 186M-198 214Q-164 279-176 362', '#ca4459', 15) +
            k.line('M-244 208L-168 201', 'gold', 18),
          { sx: s }
        )
      )
  ),
  wnieść: scene(
    'sky',
    item('door', 358, 180, 254),
    slide(
      48,
      0,
      together(
        pal('man', 62, 154, 'hold'),
        pal('father', 317, 151, 'hold'),
        item('wardrobe', 190, 210, 205)
      )
    ),
    arrow(211, 60, 282, 76, 13, 'teal')
  ),
  wzrosnąć: scene(
    'mint',
    (t, k) =>
      each(4, (i) => {
        const h = 55 + 46 * i * k.hold(t, 0.07, 0.43, 0.71, 0.99);
        return box(k, 92 + 93 * i, 295 - h / 2, 67, h, 9, i === 3 ? 'coral' : 'teal');
      }),
    arrow(68, 194, 353, 61, 23, 'blue')
  ),
  czwartek: weekday(4, 'palm', 'mint'),
};
