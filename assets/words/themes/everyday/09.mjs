import { scene, item, pal, shade, glint, arrow, slide, rays, say } from '../first/stage.mjs';
import { city, prop, waves } from './often.mjs';
import { box, repeat, relief, cat, bubbles, drop } from './stage.mjs';
import { folded } from './home.mjs';
import { cabinet, lamp, sofa } from './furniture.mjs';
import { tree, block } from './renting.mjs';
import { soup, cake, plate, salt } from './kitchen.mjs';
import { broom, iron } from './chores.mjs';
import { ladder } from './repairs.mjs';
import { jar, priceTag, hat } from './shopping.mjs';
import { meadow } from '../language/trail.mjs';
import { friend, portrait } from '../people/actors.mjs';
import { medal, book, bolt } from '../people/props.mjs';
import { trophy, donut } from '../people/objects.mjs';
import { shoe } from './wardrobe.mjs';
import { diner } from './cooking.mjs';

function rapeseed(t, k) {
  return (
    k.sun(377, 63, 29, t) +
    k.cloud(99, 80, 113) +
    k.path('M-9 183Q156 115 320 161Q407 184 490 149V360H-9Z', 'leaf') +
    k.path('M0 197Q207 168 480 209V360H0Z', 'gold') +
    k.path('M-15 347L212 186L244 183L108 360H-11ZM323 360L258 185L278 185L443 360Z', '#d08a31') +
    repeat(18, (i) => {
      const x = 17 + ((i * 91) % 456);
      return k.at(
        x,
        216 + ((43 * i) % 139),
        k.line('M0 0L6-23', 'pine', 5) +
          k.oval(5, -26, 14, 10, '#ffee55') +
          k.oval(5, -29, 5, 4, '#e68c15'),
        { angle: 9 * k.swing(t, 2, i / 16) }
      );
    })
  );
}

function yellowTree(t, k) {
  return (
    tree(k, 221, 315, 1.66, t) +
    k.at(259, 151, cat(k, t, 0, 0, 0.49, { mood: 'worried' }), { angle: 6 * k.swing(t) }) +
    ladder(k, 373, 322, 0.68, -17)
  );
}

function construction(t, k) {
  const built = k.hold(t, 0.07, 0.59, 0.78, 1);
  const hoist = 124 + 55 * built;
  return (
    k.cloud(90, 64, 127) +
    k.line('M55 302H438', '#b68562', 12) +
    box(k, 99, 168, 53, 254, 'gold', 6) +
    repeat(5, (i) => k.at(99, 64 + i * 48, k.line('M-16-16L16 16M16-16L-16 16', '#b77822', 5))) +
    box(k, 199, 55, 335, 26, 'gold', 6) +
    box(k, 52, 80, 54, 33, 'orange') +
    box(k, 139, 92, 55, 56, 'navy') +
    box(k, 139, 90, 42, 38, 'sky', 6) +
    k.line(k.d`M254 69V${hoist - 24}M334 69V${hoist - 24}`, 'navy', 5) +
    k.at(
      293,
      hoist,
      relief(k, k.pill(0, 0, 180, 69, 6), 'teal', 6) +
        repeat(3, (i) => box(k, -54 + 54 * i, 0, 37, 42, 'cream', 4)) +
        repeat(3, (i) => box(k, -54 + 54 * i, 0, 28, 33, 'sky', 4))
    ) +
    box(k, 293, 257, 185, 90, 'teal', 5) +
    box(k, 293, 269, 51, 66, 'navy', 5) +
    box(k, 236, 255, 37, 44, 'cream') +
    box(k, 351, 255, 37, 44, 'cream') +
    k.burst(293, 211, 91, k.span(t, 0.48, 0.7), { tone: 'orange', width: 5, count: 7 })
  );
}

function meeting(t, k) {
  return (
    item('today', 235, 79, 128)(t, k) +
    friend(k, t, 'pup', 113, 273, 197, {
      mood: 'talk',
      coat: 'navy',
      look: [3, 1],
      paws: [
        [-61, -85],
        [90, -125],
      ],
    }) +
    friend(k, t, 'bear', 359, 275, 201, {
      accessory: 'glasses',
      look: [-3, 1],
      head: 5 * k.swing(t, 2),
    }) +
    k.table(237, 315, 391, 102) +
    k.at(
      239,
      219,
      box(k, 0, 0, 93, 43, 'paper', 5) + k.line('M-35-9H21M-35 2H34M-35 12H4', 'steel', 4),
      { angle: -5 }
    ) +
    k.cup(112, 212, 37, { tone: 'coral', band: '', steam: t }) +
    k.cup(350, 211, 38, { tone: 'teal', band: '', steam: k.after(t, 0.13) })
  );
}

function suitcase(t, k) {
  const open = k.hold(t, 0.1, 0.47, 0.78, 1);
  return (
    k.shadow(222, 309, 151) +
    k.line('M112 196Q139 38 232 58Q311 63 328 171', 'navy', 15) +
    k.path('M75 132Q205 83 363 131L352 289L87 289Z', '#ab4336') +
    k.at(
      248 + 72 * open,
      200 - 121 * open,
      k.line('M-58 3L59 3M43 3V31M19 3V24', 'gold', 20) + k.line(k.disc(-71, 3, 33), 'gold', 18),
      { angle: 23 }
    ) +
    k.hand(206 + 72 * open, 182 - 121 * open, 81, {
      pose: 'grab',
      angle: -139,
      whose: 'szarlotka',
    }) +
    relief(k, 'M85 137H360L391 293Q221 310 55 293Z', 'teal', 7) +
    k.line('M111 153Q177 297 321 149', 'navy', 15) +
    k.line('M113 151Q177 292 319 148', '#7dd6bf', 7)
  );
}

function short(t, k) {
  const pulse = 9 * k.swing(t, 2);
  return (
    [0, 1]
      .map((i) =>
        k.at(
          96,
          i ? 224 : 97,
          box(k, i ? 58 : 138, 0, i ? 116 : 276, 39, i ? 'teal' : 'navy', 5) +
            k.path(i ? 'M111-19L165 0L111 19Z' : 'M272-19L326 0L272 19Z', 'cream') +
            k.path(i ? 'M145-7L165 0L145 7Z' : 'M306-7L326 0L306 7Z', 'navy') +
            box(k, -11, 0, 32, 40, 'pink', 8) +
            box(k, 10, 0, 17, 40, 'steel', 3)
        )
      )
      .join('') + k.arrow(218, 309, 178 + 0.5 * pulse, 257, { width: 11, tone: 'coral' })
  );
}

function rowboat(t, k) {
  return (
    k.sun(371, 79, 37, t) +
    waves(199, 'teal')(t, k) +
    k.at(
      240 + 13 * k.swing(t),
      209,
      k.oval(0, -21, 176, 37, 'wood') +
        k.oval(0, -24, 160, 29, '#673c32') +
        k.path('M-152-34L-78-47L-43 0L-124 0ZM54-47L93-42L118-4L83 0Z', 'wood') +
        k.path('M-180-29Q-4 36 175-34L133 48Q26 75-127 55Z', 'coral') +
        k.line('M-175-23Q-6 34 174-31', 'cream', 10) +
        k.at(
          0,
          -1,
          k.line('M-101-112L101 113', 'wood', 12) +
            k.path('M46 80L64 58L138 117Q151 138 119 141Z', 'gold'),
          { angle: 18 * k.swing(t, 2) }
        ),
      { angle: 3 * k.swing(t) }
    )
  );
}

function database(t, k) {
  return (
    k.shadow(184, 299, 148) +
    repeat(3, (i) =>
      k.at(
        180,
        204 - 61 * i,
        box(k, 0, 26, 202, 67, i % 2 ? 'teal' : 'blue', 6) +
          k.oval(0, 57, 101, 23, i % 2 ? 'teal' : 'blue') +
          k.oval(0, 0, 101, 23, i % 2 ? '#9ae7d0' : '#bde6fe') +
          k.oval(-65, 31, 9, 9, '#fff37c', 0.68 + 0.3 * k.swing(t, 3, i / 3))
      )
    ) +
    item('phone', 349, 190, 204, 'sway')(t, k) +
    item('book', 345, 174, 79, 'float')(t, k)
  );
}

function seconds(t, k) {
  const turn = 6 * k.hold(t, 0.25, 0.42, 0.79, 0.96);
  return (
    k.clock(236, 178, 133, { tone: 'teal', time: 4 }) +
    k.at(236, 178, k.line('M0 15V-111', 'red', 6) + k.oval(0, 0, 11, 11, 'red'), { angle: turn }) +
    k.write('1', 383, 83, 56, 'coral') +
    k.burst(251, 77, 32, k.span(t, 0.46, 0.77), { tone: 'gold' })
  );
}

export const pictures = {
  boleć: scene(
    'peach',
    pal('man', 214, 241, 'sad'),
    item('parcel', 354, 246, 158),
    item('bolt', 143, 207, 96, 'rock'),
    rays(141, 207, 42, 'red')
  ),
  los: scene(
    'mint',
    item('ticket', 236, 178, 291, 'rock'),
    item('dice', 120, 255, 140, 'bounce'),
    item('question', 371, 94, 105, 'pulse'),
    glint(228, 146)
  ),
  pole: scene('sky', rapeseed, item('house', 169, 124, 131), item('ball', 327, 249, 75, 'rock')),
  służyć: scene(
    'mint',
    (t, k) => k.table(237, 312, 356, 139) + iron(k, 288, 139, 0.39, t),
    pal('dog', 163, 125, 'sleep', 305),
    item('laptop', 137, 122, 121)
  ),
  wyjście: scene(
    'sky',
    item('door', 232, 162, 291),
    slide(-59, 0, pal('boy', 215, 126, 'walk')),
    arrow(208, 141, 54, 143, -11, 'teal', 13)
  ),
  niezły: scene(
    'butter',
    pal('girl', 125, 217, 'beam'),
    say('bulb', 314, 112, 212, [176, 157]),
    item('yes', 353, 253, 112, 'show'),
    glint(324, 73, 18)
  ),
  mistrz: scene('butter', (t, k) => {
    const up = k.hold(t, 0.06, 0.46, 0.7, 0.99);
    return (
      k.shadow(226, 315, 139) +
      relief(k, k.pill(216, 291, 205, 61, 11), 'blue', 7) +
      k.star(216, 291, 21, 'gold') +
      friend(k, t, 'bear', 206, 266, 233, {
        mood: 'laugh',
        coat: 'teal',
        head: -4,
        paws: [
          [-102, -161],
          [151, -129 - 55 * up],
        ],
        hold: trophy(k, 153, -181 - 55 * up, 137),
        chest: medal(k, 0, -85, 32),
      }) +
      k.sparkle(373, 46, 22 * k.beat(t, 0.18, 0.65)) +
      k.line('M78 83l-34-10M93 60L71 32M377 144l26 11M382 117H421', 'coral', 6)
    );
  }),
  postać: scene(
    'lilac',
    item('screen', 236, 179, 339),
    pal('boy', 231, 179, 'wave', 258),
    item('film', 379, 257, 93, 'sway')
  ),
  wiara: scene(
    'sky',
    shade(333, 300, 108),
    item('church', 332, 196, 216),
    (t, k) =>
      friend(k, t, 'pup', 131, 307, 226, {
        mood: 'sleep',
        head: -4,
        coat: 'plum',
        paws: [
          [-17, -64],
          [17, -64],
        ],
        hold: k.heart(0, -95, 30 + 4 * k.swing(t, 2), 'coral'),
      }) + k.sparkle(218, 74, 16 * k.beat(t, 0.25, 0.67))
  ),
  drzewo: scene('sky', yellowTree),
  szybki: scene(
    'butter',
    slide(63, 0, pal('son', 233, 244, 'run')),
    (t, k) =>
      k.motion(167, 209, 111, { tone: '#c58136' }) + k.motion(172, 144, 72, { tone: '#c58136' }),
    item('clock', 408, 81, 90, 'rock')
  ),
  internet: scene(
    'mint',
    item('globe', 218, 174, 261, 'sway'),
    prop('wifi', 342, 99, 143, 'pulse'),
    item('laptop', 339, 259, 155),
    item('phone', 102, 235, 115, 'rock')
  ),
  park: scene(
    'sky',
    (t, k) =>
      meadow(k, true) +
      tree(k, 84, 252, 1.32, t) +
      tree(k, 366, 232, 1.1, t) +
      k.bench(204, 263, 161),
    slide(84, 0, pal('girl', 195, 128, 'run', 320))
  ),
  jednostka: scene('mint', (t, k) => {
    const measure = k.hold(t, 0.13, 0.44, 0.7, 0.96);
    return (
      k.shadow(237, 268, 187) +
      k.at(
        239,
        196,
        relief(k, k.pill(0, 21, 385, 94, 12), 'gold', 9) +
          repeat(19, (i) => k.line(k.d`M${-171 + 19 * i} -24v${i % 3 ? 16 : 37}`, '#8e4a29', 5)) +
          box(k, -28.5, -4, 55, 48, 'coral', 4, 0.74 * measure) +
          k.line('M-57-33V-74M0-33V-74M-57-63H0', 'navy', 6) +
          k.write('1', -29, -103, 48, 'blue') +
          k.line('M-161 43H153', '#ffedaa', 6),
        { angle: -11 + 3 * measure }
      )
    );
  }),
  obecny: scene(
    'sky',
    city('calendar', 215, 159, 240),
    item('yes', 346, 235, 123, 'show'),
    glint(174, 100)
  ),
  powstać: scene('sky', construction),
  straszny: scene('night', (t, k) => {
    const open = k.hold(t, 0.13, 0.46, 0.69, 0.98);
    const blink = k.beat(t, 0.51, 0.59);
    return (
      k.shadow(330, 310, 119) +
      relief(k, k.pill(323, 174, 219, 261, 8), 'wood', 9) +
      box(k, 323, 179, 187, 218, '#241831') +
      [-1, 1]
        .map((s) =>
          k.at(320 + 27 * s, 146, k.oval(0, 0, 18, 11, 'gold') + k.oval(0, 0, 6, 9, '#261626'), {
            angle: -19 * s,
            sy: 1 - 0.88 * blink,
          })
        )
        .join('') +
      k.line('M293 181Q322 213 349 181', '#edc69c', 6) +
      [-1, 1]
        .map((s) =>
          k.at(
            321 + 94 * s,
            175,
            box(k, -48, 0, 96, 226, 'wood') +
              box(k, -51, -7, 68, 181, '#ad6237') +
              k.oval(-85, 12, 10, 10, 'gold'),
            { sx: s * (1 - 0.68 * open), sy: 1 + 0.07 * open }
          )
        )
        .join('') +
      box(k, 323, 52, 236, 22, 'wood') +
      friend(k, t, 'pup', 104, 311, 204, {
        mood: 'scared',
        head: -7,
        look: [4, -3],
        lean: -3 * open,
        paws: [
          [-43, -122],
          [43, -122],
        ],
      }) +
      k.line('M91 96L78 61M117 93L124 55M143 100L169 73', 'orange', 7, open)
    );
  }),
  palec: scene(
    'lilac',
    (t, k) =>
      k.hand(166, 70 + 14 * k.swing(t, 2), 218, { whose: 'rudek' }) +
      k.at(180, 150, box(k, -8, 0, 82, 42, 'paper', 13) + k.line('M-16 0H4M-6-10V10', 'red', 7), {
        angle: -10,
      }),
    arrow(367, 103, 238, 140, 21, 'navy')
  ),
  wobec: scene(
    'rose',
    (t, k) =>
      friend(k, t, 'pup', 107, 310, 205, {
        mood: 'talk',
        look: [4, 0],
        head: 4,
        paws: [
          [-67, -76],
          [111, -112],
        ],
      }) +
      friend(k, t, 'cat', 353, 312, 217, {
        look: [-4, -1],
        mood: 'wonder',
        head: -5 + 3 * k.swing(t),
        hat: hat(k, 0, -61, 0.68, 'plum', -3),
      }) +
      k.speech(169, 73, 137, 77, k.check(0, 0, 23, 'leaf', k.hold(t, 0.11, 0.41, 0.8, 0.97)), {
        to: [150, 143],
      })
  ),
  dostęp: scene(
    'mint',
    item('door', 281, 169, 275),
    city('unlocked', 139, 151, 151, 'sway'),
    slide(88, 0, pal('cat', 102, 130, 'walk')),
    item('yes', 388, 123, 82, 'show')
  ),
  partia: scene('lilac', (t, k) => {
    const move = k.hold(t, 0.13, 0.53, 0.75, 0.99);
    return (
      friend(k, t, 'bear', 105, 266, 203, {
        accessory: 'glasses',
        mood: 'sleep',
        head: -10,
        coat: 'wine',
      }) +
      friend(k, t, 'cat', 373, 266, 220, {
        look: [-4, 4],
        mood: 'think',
        paws: [
          [-103, -68],
          [57, -124],
        ],
      }) +
      box(k, 242, 306, 517, 147, 'wood') +
      relief(k, k.pill(239, 267, 300, 125, 8), 'navy', 7) +
      repeat(8, (i) =>
        repeat(4, (j) =>
          box(k, 116.5 + i * 35, 226 + j * 27, 35, 27, (i + j) % 2 ? '#b76643' : '#ffdfb6', 1)
        )
      ) +
      [128, 191, 236, 344]
        .map((x, i) =>
          item('chess', x, 221 + (i % 2) * 37, 76, 'rest', 0, i < 2 ? 'navy' : 'paper')(t, k)
        )
        .join('') +
      item(
        'chess',
        319 - 41 * move,
        274 - 25 * k.beat(t, 0.14, 0.53),
        76,
        'rest',
        0,
        'paper'
      )(t, k) +
      k.zzz(176, 106, t, { size: 20, tone: 'plum' })
    );
  }),
  'odbyć się': scene('sky', meeting),
  okno: scene(
    'peach',
    (t, k) =>
      k.window(237, 169, 257, 218, {
        open: k.hold(t, 0.1, 0.53, 0.7, 1),
        inside: k.bird(4, 101, 126, { wing: k.beat(t, 0.23, 0.71), open: k.beat(t, 0.41, 0.55) }),
      }),
    glint(107, 73)
  ),
  stacja: scene(
    'sky',
    (t, k) =>
      box(k, 232, 290, 521, 46, 'steel') +
      k.line('M84 237V64H381V237', 'navy', 11) +
      box(k, 232, 61, 379, 26, 'teal'),
    item('clock', 239, 101, 104),
    slide(76, 0, item('train', 142, 209, 284)),
    item('suitcase', 370, 235, 123, 'sway')
  ),
  wyciągnąć: scene('lilac', suitcase, glint(280, 68)),
  obrona: scene('sky', (t, k) => {
    const save = k.hold(t, 0.1, 0.44, 0.65, 0.99);
    const jump = k.beat(t, 0.11, 0.75);
    return (
      meadow(k) +
      repeat(10, (i) => k.line(k.d`M${110 + i * 34} 72v201`, '#f8f8e9', 3, 0.7)) +
      repeat(6, (i) => k.line(k.d`M108 ${87 + i * 34}h309`, '#f8f8e9', 3, 0.7)) +
      k.line('M107 287V66H414V287', 'paper', 14) +
      friend(k, t, 'pup', 272 - 30 * save, 305, 197, {
        coat: 'coral',
        look: [-4, -3],
        lift: 36 * jump,
        lean: -9 * jump,
        mood: 'think',
        paws: [
          [-143, -170],
          [92, -143],
        ],
      }) +
      item('ball', 61 + 45 * save, 123 + 15 * save, 96, 'rest', 45 * save)(t, k) +
      k.burst(110, 134, 54, k.span(t, 0.33, 0.62), { tone: 'orange', count: 6, width: 6 })
    );
  }),
  uderzyć: scene('sky', (t, k) => {
    const hit = k.beat(t, 0.22, 0.6);
    const x = 169 + 42 * hit;
    return (
      k.table(341, 306, 221, 139) +
      k.line('M63-37L85 279', '#364673', 57) +
      shoe(k, 108, 283, 0.65, 'teal') +
      k.line(k.d`M113-28L${x} 165L${x - 32} 254`, 'blue', 64) +
      shoe(k, x - 5, 266, 0.63, 'coral', -4) +
      k.line(k.d`M${x - 22} 141L${x - 14} 165`, '#9bceff', 6) +
      bolt(k, 227, 144, 63 * hit, 12, 'gold') +
      k.burst(222, 167, 66, k.span(t, 0.24, 0.62), { tone: 'coral', width: 7, count: 7 })
    );
  }),
  dziewczynka: scene(
    'mint',
    pal('daughter', 194, 259, 'hold'),
    item('art', 331, 210, 153, 'rest', -8),
    item('pen', 111, 218, 122, 'rest', -67),
    (t, k) =>
      k.oval(111, 220, 15, 14, '#dc8958') +
      k.oval(276, 221, 15, 14, '#dc8958') +
      k.sparkle(382, 164, 18 * k.beat(t, 0.19, 0.67))
  ),
  znajomy: scene(
    'sky',
    pal('man', 130, 210, 'wave'),
    pal('father', 347, 222, 'wave'),
    item('message', 237, 82, 145, 'sway')
  ),
  tekst: scene(
    'peach',
    city('document', 201, 167, 251, 'rest', -7),
    city('pen', 322, 175, 182, 'rock', 9),
    arrow(403, 248, 283, 185, 18, 'teal')
  ),
  żart: scene('butter', (t, k) => {
    const pop = k.hold(t, 0.12, 0.38, 0.67, 0.97);
    return (
      friend(k, t, 'pup', 115, 308, 220, {
        mood: 'laugh',
        lean: 3 * k.swing(t, 3),
        head: -10,
        paws: [
          [-36, -67],
          [39, -70],
        ],
      }) +
      k.shadow(331, 308, 120) +
      k.at(331, 208, k.line('M-87 0H107', 'coral', 25), {
        angle: -5 - 30 * pop,
        opacity: 1 - pop,
      }) +
      k.at(
        330,
        226,
        k.line('M0 0Q-49-9 0-19T0-37T0-55T0-73', 'navy', 9) +
          k.at(
            0,
            -110,
            k.oval(0, 0, 66, 54, 'cream') +
              k.path('M-45-37L-20-87L16-49L51-85L45-34Z', 'plum') +
              k.oval(-21, -84, 10, 10, 'gold') +
              k.oval(52, -83, 10, 10, 'gold') +
              k.oval(0, 0, 16, 15, 'coral') +
              k.line('M-42-9q10-16 20-1M22-12q12-12 21 3M-27 21Q-2 46 27 20', 'navy', 6),
            { angle: 7 * k.swing(t, 3) }
          ),
        { sy: pop }
      ) +
      relief(k, k.pill(330, 260, 175, 88, 10), 'coral', 7) +
      box(k, 331, 222, 193, 23, 'wine') +
      k.star(330, 265, 24, 'gold') +
      k.burst(330, 112, 78, k.span(t, 0.19, 0.57), { count: 7, width: 6, tone: 'orange' })
    );
  }),
  śpiewać: scene('sky', (t, k) => {
    const belt = 6 * k.swing(t, 2);
    return (
      k.line('M71 244V81Q72 26 122 31Q163 34 162 71', 'steel', 18) +
      relief(k, 'M121 89Q123 48 162 46Q201 48 204 89Z', 'navy', 5) +
      k.line('M121 91H204', 'steel', 12) +
      repeat(9, (i) => {
        const f = k.after(t, i / 9);
        return drop(k, 118 + (i % 3) * 29 - 11 * f, 105 + 97 * f, 0.41 * k.beat(f, 0, 1), 'blue');
      }) +
      k.at(247, 157, portrait(k, t, 'pup', { mood: 'talk' }), { scale: 1.04, angle: belt - 9 }) +
      repeat(13, (i) =>
        k.oval(67 + i * 29, 245 + 6 * Math.sin(i), 29, 23, i % 2 ? '#eeffff' : '#bde6f8')
      ) +
      relief(k, 'M47 246H428Q416 321 338 321H140Q61 321 47 246Z', 'teal', 8) +
      box(k, 238, 250, 404, 28, 'paper', 13) +
      k.oval(169, 245, 21, 15, 'cream') +
      k.oval(303, 246, 21, 15, 'cream') +
      bubbles(k, 372, 224, t, 3, 14) +
      k.note(386, 108 - belt, 31, 'plum', true) +
      k.note(303, 63 + belt, 21, 'navy')
    );
  }),
  krótki: scene('mint', short),
  uczynić: scene('peach', (t, k) => {
    const warm = k.hold(t, 0.05, 0.52, 0.74, 0.98);
    return (
      k.window(116, 97, 145, 111, { room: 'night' }) +
      item('snow', 88, 90, 54, 'sway')(t, k) +
      item('snow', 146, 106, 42, 'sway')(t, k) +
      sofa(
        k,
        328,
        307,
        0.64,
        'teal',
        friend(k, t, 'pup', -23, -38, 244, {
          mood: 'joy',
          coat: 'blue',
          accessory: 'glasses',
          paws: [
            [-73, -67],
            [72, -67],
          ],
          hold: book(k, 0, -68, 142),
        })
      ) +
      lamp(k, 407, 310, 0.84, 0.35 + 0.63 * warm, 'coral') +
      k.oval(120, 242, 134, 115, 'glow', 0.71 * warm) +
      k.line('M8 273H177M7 221H166', 'steel', 13) +
      repeat(6, (i) =>
        relief(k, k.pill(51 + i * 27, 248, 23, 99, 10), i % 2 ? 'cream' : 'paper', 4)
      ) +
      repeat(3, (i) =>
        k.at(60 + 56 * i, 200 - 12 * warm, k.line('M0 0Q-14-9-3-20Q9-26 1-33', 'orange', 6), {
          opacity: warm,
        })
      )
    );
  }),
  niby: scene(
    'mint',
    pal('mother', 121, 209, 'think'),
    say('salad', 321, 94, 213, [171, 175]),
    (t, k) => cabinet(k, 318, 319, 0.68, 0.78),
    prop('chocolate', 321, 194, 88, 'sway')
  ),
  dokonać: scene('sky', (t, k) => {
    const snap = k.hold(t, 0.09, 0.46, 0.77, 0.98);
    const y = 95 + 88 * snap;
    return (
      k.shadow(238, 291, 155) +
      relief(k, 'M102 183H373L352 276Q235 295 123 276Z', '#87caed', 7) +
      k.path('M128 212H349L340 265Q225 279 138 265Z', 'teal') +
      k.oval(235, 183, 135, 22, '#1b748b') +
      k.line('M147 214L154 254', '#cdffff', 8) +
      k.at(
        237,
        y,
        relief(k, k.pill(0, 0, 299, 36, 13), 'blue', 8) +
          k.oval(0, -15, 142, 15, '#89befe') +
          box(k, 0, 1, 63, 38, 'navy') +
          k.line('M-126-8H-65', '#e6fbff', 6),
        { angle: -9 * (1 - snap) }
      ) +
      k.hand(214, y - 29, 112, { pose: 'grab', angle: 171, whose: 'rudek' }) +
      k.burst(351, 182, 61, k.span(t, 0.29, 0.64), { count: 7, tone: 'orange', width: 7 }) +
      k.check(376, 96, 39, 'leaf', k.hold(t, 0.31, 0.5, 0.73, 0.96))
    );
  }),
  organizacja: scene(
    'lilac',
    item('suitcase', 147, 196, 211),
    item('map', 321, 125, 189, 'rest', 9),
    item('ticket', 329, 243, 203, 'rock'),
    item('yes', 239, 120, 87, 'show')
  ),
  niebo: scene(
    'sky',
    (t, k) =>
      k.sun(350, 84, 44, t) +
      k.cloud(165 + 13 * k.swing(t), 116, 222) +
      k.cloud(277 - 21 * k.swing(t), 215, 150) +
      k.path('M0 313Q213 255 480 316V360H0Z', 'leaf'),
    item('bird', 96, 221, 92, 'float')
  ),
  kawałek: scene(
    'mint',
    (t, k) => plate(k, 234, 264, 193) + cake(k, 229, 167, 1.12, -6),
    arrow(366, 55, 319, 122, 20, 'red', 10),
    glint(159, 196)
  ),
  pamięć: scene(
    'rose',
    (t, k) =>
      friend(k, t, 'pup', 119, 317, 232, {
        look: [4, -4],
        mood: 'think',
        head: -7,
        paws: [
          [-61, -70],
          [43, -128],
        ],
      }) +
      k.thought(
        303,
        115,
        266,
        168,
        donut(k, -34, 4, 88, -8) + priceTag(k, 48, 3, 0.46, 'coral', 9 + 4 * k.swing(t), '6'),
        { to: [200, 169] }
      ) +
      k.sparkle(408, 66, 18 * k.beat(t, 0.21, 0.73))
  ),
  popełnić: scene('lilac', (t, k) => {
    const spill = k.hold(t, 0.12, 0.43, 0.7, 0.97);
    return (
      diner(k, t, 127, 141, 0.93, 'worried', -5, 'teal') +
      box(k, 240, 310, 517, 126, 'wood') +
      k.cup(295, 271, 89, { tone: 'cream', band: '', drink: '#a63851' }) +
      k.at(317, 93, salt(k, 0, 0, 0.64, -158 + 7 * spill), { angle: 4 * k.swing(t, 4) }) +
      k.hand(327, 78, 79, { whose: 'teodor', pose: 'grab', angle: -118 }) +
      repeat(12, (i) => {
        const f = k.after(t, i / 12);
        return k.oval(
          287 + 4 * Math.sin(i) + 5 * k.swing(t, 4),
          142 + 41 * f,
          4,
          4,
          'paper',
          spill * k.beat(f, 0, 1)
        );
      }) +
      k.cross(393, 191, 22, 'red', spill)
    );
  }),
  nadejść: scene(
    'butter',
    item('oven', 211, 204, 243),
    item('alarm', 353, 97, 147, 'rock'),
    item('cake', 204, 208, 113, 'show'),
    rays(354, 98, 73, 'orange')
  ),
  hotel: scene('sky', (t, k) => {
    const arrive = k.hold(t, 0.11, 0.55, 0.74, 0.98);
    return (
      block(k, 191, 314, 0.94, 'blue', false, t) +
      box(k, 190, 57, 191, 52, 'navy') +
      [-1, 0, 1]
        .map((i) => k.star(190 + 56 * i, 57, 20 + 2 * k.swing(t, 2, i / 6), 'gold'))
        .join('') +
      box(k, 191, 229, 135, 24, 'coral') +
      k.oval(190, 313, 89, 8, 'navy', 0.29) +
      friend(k, t, 'pup', 387 - 51 * arrive, 315, 161, {
        coat: 'teal',
        look: [-3, 0],
        foot: 4 * k.swing(t, 3),
        paws: [
          [-63, -83],
          [91, -79],
        ],
      }) +
      item('suitcase', 435 - 51 * arrive, 279, 98, 'rest', 7)(t, k)
    );
  }),
  zatem: scene(
    'peach',
    item('fridge', 113, 166, 224),
    arrow(212, 158, 290, 157, 17),
    item('shop', 371, 164, 179),
    item('pizza', 339, 240, 143, 'bounce')
  ),
  przyjęcie: scene(
    'rose',
    pal('girl', 91, 190, 'cheer'),
    pal('boy', 388, 187, 'cheer'),
    item('birthday', 239, 227, 176, 'sway'),
    prop('balloon', 233, 93, 142, 'float')
  ),
  zadać: scene(
    'sky',
    pal('boy', 122, 191, 'ask'),
    say('question', 236, 93, 147, [163, 189]),
    pal('chief', 361, 228, 'think'),
    item('clock', 244, 259, 119, 'rock')
  ),
  odwiedzić: scene('mint', (t, k) => {
    const visit = k.hold(t, 0.08, 0.54, 0.76, 0.96);
    return (
      k.door(329, 303, 262, { open: 0.72 + 0.25 * visit, tone: 'coral' }) +
      friend(k, t, 'bear', 334, 308, 187, {
        accessory: 'glasses',
        look: [-3, 1],
        paws: [
          [-88, -154 + 8 * k.swing(t, 3)],
          [62, -74],
        ],
      }) +
      friend(k, t, 'fox', 85 + 53 * visit, 316, 181, {
        coat: 'teal',
        look: [3, 0],
        foot: 6 * k.swing(t, 3),
        paws: [
          [-56, -70],
          [78, -79],
        ],
        hold: jar(k, 119, -88, 0.63, 'red', 2 * k.swing(t)),
      })
    );
  }),
  ilość: scene(
    'peach',
    item('washer', 343, 168, 257),
    (t, k) =>
      repeat(5, (i) =>
        folded(
          k,
          146,
          283 - 38 * i,
          0.64,
          ['teal', 'pink', 'cream', 'blue', 'plum'][i],
          'paper',
          i * 2 - 3
        )
      ),
    item('question', 126, 61, 80, 'pulse')
  ),
  łódź: scene('sky', rowboat),
  komputer: scene(
    'mint',
    city('monitor', 240, 165, 272),
    item('landscape', 242, 149, 164, 'rest'),
    city('keyboard', 214, 281, 164),
    city('mouseButton', 363, 273, 72, 'rock'),
    glint(315, 93)
  ),
  obecnie: scene('peach', (t, k) => {
    const stir = 8 * k.swing(t, 3);
    return (
      item('today', 116, 119, 164)(t, k) +
      diner(k, t, 309, 155, 0.89, 'smile', 2 * k.swing(t), 'teal') +
      box(k, 241, 313, 512, 134, 'wood') +
      soup(k, 222, 235, 0.76, t, 'coral') +
      k.line(k.d`M${244 + stir} 235L${352 + stir} 208`, 'wood', 11) +
      k.oval(244 + stir, 235, 19, 10, 'wood') +
      k.oval(345 + stir, 211, 19, 17, 'orange')
    );
  }),
  baza: scene('mint', database),
  zdecydować: scene('lilac', (t, k) => {
    const choice = k.hold(t, 0.11, 0.52, 0.78, 0.99);
    return (
      box(k, 237, 157, 376, 208, 'navy', 14) +
      box(k, 237, 156, 353, 185, '#58547c', 9) +
      item('film', 153, 146, 157, 'rest')(t, k) +
      item('film', 324, 146, 157, 'rest')(t, k) +
      box(k, 154, 146, 127, 65, '#8dc6ea', 3) +
      k.path('M92 174L121 137L142 154L171 121L216 174Z', 'pine') +
      k.oval(124, 130, 13, 13, 'gold') +
      box(k, 324, 146, 127, 65, '#965eaa', 3) +
      k.heart(324, 145, 24, 'pink') +
      k.line(k.pill(153 + 171 * choice, 149, 165, 128, 13), 'gold', 7) +
      k.check(354, 182, 23, 'leaf', choice) +
      prop('popcorn', 138, 261, 116, 'rest')(t, k) +
      item('remote', 313, 274, 105, 'rest', -24 + 13 * choice)(t, k) +
      k.hand(328, 303, 80, { pose: 'grab', angle: -22, whose: 'szarlotka' })
    );
  }),
  oczekiwać: scene(
    'sky',
    pal('chief', 126, 238, 'think'),
    item('clock', 359, 113, 151),
    item('hourglass', 272, 229, 151, 'rock')
  ),
  zmusić: scene('mint', (t, k) => {
    const roll = k.beat(t, 0.12, 0.71);
    return (
      k.window(239, 106, 197, 143, { room: 'night' }) +
      repeat(14, (i) => {
        const f = k.after(t, i / 14);
        return k.at(
          171 + ((i * 29) % 150) - 12 * f,
          53 + 96 * f,
          k.line('M0 0l-7 11', '#3e8cc5', 4),
          { opacity: k.beat(f, 0, 1) }
        );
      }) +
      friend(k, t, 'pup', 104, 314, 209, { look: [3, 3], head: 5, mood: 'worry', coat: 'blue' }) +
      friend(k, t, 'cat', 382, 315, 200, { look: [-3, 3], head: -5, mood: 'think', coat: 'plum' }) +
      box(k, 240, 311, 528, 130, 'wood') +
      book(
        k,
        237,
        251,
        155,
        k.line('M-29-24H23M-29-5H22M-29 12H7', 'steel', 8),
        item('dice', 0, 0, 68, 'rest')(t, k)
      ) +
      item('dice', 108 + 23 * roll, 283 - 10 * roll, 55, 'rest', 30 * roll)(t, k) +
      item('chess', 368, 253, 73, 'rest', 0, 'teal')(t, k)
    );
  }),
  wróg: scene('dusk', (t, k) => {
    const ring = k.shake(t, 0.11, 0.77, 6);
    return (
      sofa(
        k,
        152,
        317,
        0.69,
        'plum',
        friend(k, t, 'cat', 0, -32, 259, {
          look: [3, 2],
          mood: 'angry',
          paws: [
            [-81, -149],
            [76, -159],
          ],
        })
      ) +
      k.table(371, 316, 158, 103) +
      item('alarm', 371 + 4 * ring, 148, 136, 'rest', 5 * ring)(t, k) +
      bolt(k, 273, 140, 75 + 5 * ring, 13, 'orange') +
      k.line('M302 99l-17-25M329 76l-4-25M405 71l18-26M427 92l26-8', 'coral', 7)
    );
  }),
  gazeta: scene(
    'butter',
    shade(234, 285, 173),
    item('newspaper', 233, 174, 297, 'sway', -9),
    item('glasses', 331, 225, 153, 'rock')
  ),
  energia: scene('sky', (t, k) => {
    const cycle = 4 * Math.PI * (t - 0.17);
    const turn = Math.cos(cycle);
    const jump = Math.max(0, -turn) ** 2;
    const y = 208 - 46 * jump;
    const arc = 2 * (163 - 140 * turn) - y;
    const rope = k.line(k.d`M124 ${y}Q236 ${arc} 353 ${y}`, '#8e4a4b', 6);
    const front = k.ramp(Math.sin(cycle), -0.14, 0.14);
    return (
      meadow(k) +
      k.at(0, 0, rope, { opacity: 1 - front }) +
      friend(k, t, 'pup', 237, 313, 227, {
        mood: 'laugh',
        coat: 'teal',
        lift: 46 * jump,
        foot: 20 * jump,
        paws: [
          [-148, -139],
          [148, -139],
        ],
        hold: k.line('M-160-137L-131-145M160-137L131-145', 'coral', 13),
      }) +
      k.at(0, 0, rope, { opacity: front }) +
      bolt(k, 402, 93, 76 + 12 * jump, 8, 'gold') +
      k.line('M84 160l-28-12M92 138l-13-24M373 263l26-15M380 286l36 6', 'orange', 6, jump)
    );
  }),
  'do widzenia': scene(
    'peach',
    item('door', 311, 175, 281),
    pal('woman', 312, 189, 'wave'),
    slide(-38, 0, pal('mother', 145, 181, 'wave', 318, -1))
  ),
  społeczny: scene('sky', (t, k) => {
    const sweep = k.swing(t, 2);
    return (
      k.path('M-20 240H113V175H196V113H274V51H500V309H-10Z', '#9cb8d2') +
      k.line('M0 240H113V175H196V113H274V51H500', '#f0f7ff', 9) +
      box(k, 238, 326, 506, 89, '#edd0ab') +
      friend(k, t, 'pup', 104, 303, 197, {
        coat: 'teal',
        look: [3, 3],
        head: 5,
        paws: [
          [-64, -66],
          [121, -111],
        ],
      }) +
      friend(k, t, 'cat', 376, 305, 191, {
        coat: 'plum',
        look: [-4, 2],
        head: -7,
        paws: [
          [-84, -81],
          [71, -62],
        ],
      }) +
      k.at(193, 222, broom(k, 0, 37, 0.52, -1 + 6 * sweep) + k.oval(-3, 5, 14, 13, 'cream')) +
      k.at(
        297,
        293,
        k.path('M-47 10L0-33H51L59 10Z', 'teal') +
          k.line('M25-20L15-74', 'teal', 14) +
          k.line('M-39 9H58', 'pine', 7) +
          k.oval(15, -63, 12, 14, 'orange')
      ) +
      repeat(7, (i) => k.oval(231 + i * 7 + 9 * sweep, 293 + 6 * Math.cos(i), 5, 4, '#825242'))
    );
  }),
  sekunda: scene('peach', seconds),
  raport: scene(
    'sky',
    city('document', 202, 170, 253, 'rest', -7),
    city('chart', 305, 180, 171, 'sway', 6),
    city('pen', 371, 234, 101, 'rock')
  ),
  wszelki: scene('mint', (t, k) => {
    const pack = k.hold(t, 0.09, 0.51, 0.74, 0.98);
    return (
      meadow(k) +
      item('mountain', 342, 126, 207)(t, k) +
      k.shadow(217, 318, 132) +
      k.at(
        218,
        313,
        box(k, 0, -118, 205, 149, 'pine', 43) +
          item('map', -49, -163, 126, 'rest', -12)(t, k) +
          k.at(
            49,
            -176 + 33 * pack,
            box(k, 0, 6, 109, 96, 'coral', 14) +
              k.line('M-21-42V-58H21V-42', 'navy', 9) +
              k.line('M-22 0H22M0-22V22', 'paper', 13),
            { angle: 11 }
          ) +
          k.at(
            -1,
            -160 + 11 * pack,
            box(k, 0, 0, 41, 108, 'navy') +
              box(k, 0, -49, 66, 34, 'gold') +
              k.oval(0, -63, 31, 9, 'paper') +
              box(k, 0, -4, 23, 11, 'teal'),
            { angle: -9 }
          ) +
          box(k, -108, -53, 47, 83, 'pine', 15) +
          box(k, 108, -53, 47, 83, 'pine', 15) +
          relief(k, 'M-98-134Q0-106 98-134L111-24Q111 3 82 4H-84Q-112 2-111-21Z', 'teal', 8) +
          k.line('M-87-121Q0-99 86-121', '#9cebdd', 6) +
          box(k, 0, -49, 136, 68, 'cream', 13) +
          k.line('M-56-67H55', 'wood', 5) +
          box(k, -42, -57, 8, 21, 'gold', 4)
      ) +
      k.check(97, 82, 35, 'leaf', pack)
    );
  }),
  sporo: scene(
    'peach',
    (t, k) =>
      soup(k, 123, 146, 0.62, t, 'blue') +
      soup(k, 337, 147, 0.62, t, 'teal') +
      soup(k, 225, 234, 0.76, t, 'coral')
  ),
};
