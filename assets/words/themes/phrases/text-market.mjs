import { story } from './stage.mjs';

export const pictures = {
  'oddam za darmo': story(
    'mint',
    (s) =>
      s.item('chair', 226, 236, 155) +
      s.item('chair', 369, 235, 156, 0, { tone: 'sky' }) +
      s.pal('cat', 'wink', 106, 309, 155, { pose: 'point', head: 6 * s.wave }) +
      s.say('heart', 146, 79, 137, 123, 166) +
      s.line('M360 195Q336 132 326 105', 'wood', 5) +
      s.item('coin', 312, 88, 121 + 7 * s.bob, 0, { amount: 0 })
  ),
  'stan bardzo dobry': story(
    'sky',
    (s) =>
      s.at(
        207,
        200,
        s.line('M-16-151C-17-176 22-177 16-151L0-133V-119L-99-57H96L0-119', 'navy', 9) +
          s.item('jacket', 0, 0, 254),
        { angle: 3 * s.wave }
      ) +
      s.item('tick', 373, 115, 119, 6 * s.ring) +
      s.stars(213, 174, 166)
  ),
  'jaka cena': story(
    'peach',
    (s) =>
      s.item('sofa', 183, 208, 274) +
      s.at(
        349,
        139,
        s.raised('M-65-43H26L76 0L26 43H-65Z', 'gold', 7) +
          s.item('why', -13, 0, 66) +
          s.oval(48, 0, 8, 8, 'paper'),
        { angle: 8 * s.wave }
      )
  ),
  'odbiór osobisty': story(
    'lilac',
    (s) =>
      s.door(123, 287, 226, { open: 0.72 }) +
      s.pal('pup', 'smile', 131, 316, 159, { pose: 'point' }) +
      s.pal('fox', 'wink', 375, 312, 161, { side: -1, pose: 'point' }) +
      s.item('mirror', 225 + 25 * s.accent, 215, 174, 4 * s.wave) +
      s.item('pin', 261, 75, 92 + 6 * s.bob)
  ),
  'ile za całość': story(
    'butter',
    (s) =>
      s.table(285) +
      s.repeat(4, (i) =>
        s.item('book', 92 + 67 * i, 232, 112, -6, { tone: ['teal', 'coral', 'plum', 'navy'][i] })
      ) +
      s.line('M52 160V132H332V160', 'navy', 9) +
      s.item('coins', 378, 203, 119) +
      s.item('why', 234, 73, 84, 6 * s.wave)
  ),
  'czy są jakieś wady': story(
    'lilac',
    (s) =>
      s.item('photo', 163, 174, 238, -7, { subject: 'shirt' }) +
      s.item('lens', 304 + 24 * s.wave, 218, 191, -8) +
      s.at(
        282 + 24 * s.wave,
        201,
        s.path('M-29-12L-7-27L0-10L26-15L20 12L4 29L-12 11L-26 17Z', 'navy') +
          s.line('M-20 1L12 3M-18 10L13 13', 'paper', 3)
      ) +
      s.item('why', 376, 104, 101, -9)
  ),
  'cena do negocjacji': story(
    'mint',
    (s) =>
      s.pal('dog', 'talk', 91, 302, 146, { pose: 'point' }) +
      s.pal('bear', 'puzzled', 393, 302, 146, { side: -1, pose: 'shrug' }) +
      s.say('price', 123, 79, 139, 112, 166, { angle: 7 * s.ring }) +
      s.say('coins', 360, 79, 138, 356, 175) +
      s.set('bike', 242, 316, 212, { height: 0.36 }) +
      s.arrow(192, 96, 275, 93, { width: 8, bend: 37, grow: 0.4 + 0.6 * s.accent })
  ),
  'mogę prosić o wymiary': story('sky', (s) => {
    const w = 117 + 185 * s.accent;
    return (
      s.line('M84 215V310M395 215V310', 'wood', 19) +
      s.box(238, 232, 311, 42, 6, 'wood') +
      s.raised(s.pill(241, 206, 363, 24, 9), 'wood', 6) +
      s.raised(s.pill(64 + w / 2, 179, w, 32, 5), 'gold', 4) +
      s.repeat(19, (i) =>
        i * 16 < w - 3 ? s.line(s.d`M${69 + 16 * i} 165v${i % 2 === 0 ? 16 : 9}`, 'navy', 3.3) : ''
      ) +
      s.line('M64 165V213', 'navy', 7) +
      s.at(
        64 + w,
        154,
        s.raised('M-38 36V-7C-38-57 43-59 43-3V21Q43 36 28 36Z', 'coral', 7) +
          s.oval(2, 0, 22, 22, 'navy') +
          s.oval(2, 0, 14, 14, 'steel')
      ) +
      s.hand(87 + w, 127, 99, { whose: 'teodor', pose: 'grab', angle: 153 }) +
      s.item('why', 104, 81, 80, 9 * s.wave)
    );
  }),
  'czy można zarezerwować': story(
    'peach',
    (s) =>
      s.pal('mouse', 'unsure', 109, 285, 164, { pose: 'point' }) +
      s.say('why', 142, 78, 138, 136, 157) +
      s.table(266) +
      s.item('lamp', 351, 172, 221) +
      s.line('M338 190L275 225', 'wood', 6) +
      s.item('calendar', 254, 246, 116, 6 * s.ring, { day: 8 }) +
      s.item('lock', 395, 259, 92, 5 * s.wave)
  ),
  'to ja biorę': story(
    'mint',
    (s) =>
      s.pal('dog', 'delight', 117, 319, 173, { pose: 'wave', jump: 15 * s.hop }) +
      s.item('bike', 327, 229, 210) +
      s.item('bag', 390, 155, 83, 4 * s.wave) +
      s.item('tick', 234, 89, 114 * s.accent)
  ),
  'kto pierwszy, ten lepszy': story(
    'butter',
    (s) =>
      s.line('M329 90V310', 'wood', 8) +
      s.repeat(9, (i) =>
        s.box(339 + 32 * (i % 3), 98 + 27 * Math.floor(i / 3), 32, 27, 1, i % 2 ? 'paper' : 'navy')
      ) +
      s.pal('mouse', 'worry', 78 + 31 * s.accent, 305, 126, {
        pose: 'run',
        jump: 9 * Math.abs(s.bob),
      }) +
      s.pal('cat', 'glad', 177 + 67 * s.accent, 312, 155, {
        pose: 'run',
        lean: 9,
        jump: 11 * Math.abs(s.bob),
      }) +
      s.item('medal', 195 + 68 * s.accent, 84, 108) +
      s.item('tickets', 399, 240, 109, 6 * s.wave)
  ),
  'można prosić o więcej zdjęć': story(
    'sky',
    (s) =>
      s.pal('rabbit', 'puzzled', 115, 303, 185, {
        pose: 'hug',
        carry: s.item('camera', 0, -15, 56),
      }) +
      s.say('why', 159, 72, 131, 140, 165) +
      s.repeat(3, (i) =>
        s.item('photo', 303 + 28 * i, 101 + 69 * i, 158, 13 * i - 12, {
          subject: ['flower', 'plant', 'leaf'][i],
        })
      ) +
      s.item('plus', 250, 201, 87 + 7 * s.bob)
  ),
  'czy jest możliwość wysyłki': story(
    'peach',
    (s) =>
      s.pal('panda', 'puzzled', 123, 311, 187, { pose: 'hug', carry: s.item('box', 0, -19, 50) }) +
      s.say('why', 162, 82, 142, 139, 166) +
      s.set('truck', 310 + 32 * s.accent, 304, 230, { height: 0.34 }) +
      s.item('pin', 355, 98 - 15 * s.hop, 107)
  ),
  'chętnie przygarnę': story(
    'mint',
    (s) =>
      s.pal('rabbit', 'love', 136, 323, 193, { pose: 'show', jump: 14 * s.hop }) +
      s.item('plant', 340 - 37 * s.accent, 194, 214, 6 * s.wave) +
      s.item('tomato', 369, 169, 83, -4 * s.bob) +
      s.item('heart', 166, 88, 84 + 7 * s.bob)
  ),
  'do odbioru od zaraz': story(
    'sky',
    (s) =>
      s.door(341, 290, 243, { open: 0.21 + 0.75 * s.accent }) +
      s.pal('fox', 'smile', 138, 306, 191, { pose: 'wave' }) +
      s.say('clock', 137, 80, 147, 156, 156) +
      s.set('box', 288 - 37 * s.accent, 317, 147, { height: 0.42, angle: -5 * s.wave }) +
      s.item('bolt', 387, 178, 87, 7 * s.bob)
  ),
  'wysyłka w cenie': story(
    'butter',
    (s) =>
      s.line('M210 197C293 88 421 39 402 137', 'wood', 8) +
      s.at(
        318,
        140,
        s.raised('M-106-72H48L113 0L48 72H-106Q-124 72-124 51V-52Q-124-72-106-72Z', 'paper', 8) +
          s.oval(83, 0, 11, 11, 'wood') +
          s.item('truck', -49, 1, 125) +
          s.item('tick', 29, 0, 72, 7 * s.ring),
        { angle: -7 + 4 * s.wave }
      ) +
      s.set('box', 135, 315, 181, { height: 0.42 }) +
      s.both((i) => s.item('dice', 124 + 35 * i, 138, 72, 12 * i)) +
      s.item('coins', 335, 262, 128, 6 * s.wave)
  ),
  'ustawiam się w kolejce': story(
    'lilac',
    (s) =>
      s.set('chair', 392, 298, 135, { height: 0.4 }) +
      s.repeat(3, (i) =>
        s.pal(
          ['mouse', 'pup', 'cat'][i],
          i === 0 ? 'smile' : 'unsure',
          57 + 106 * i + (i === 0 ? 16 * s.accent : 12),
          312 - i * 15,
          124,
          { pose: i === 0 ? 'wave' : 'rest', phase: 0.24 * i }
        )
      ) +
      s.say('plus', 105, 103, 127, 104, 197) +
      s.arrow(192, 109, 343, 109, { width: 11, grow: 0.4 + 0.6 * s.accent })
  ),
  'gdzie można odebrać': story(
    'sky',
    (s) =>
      s.item('train', 348, 129, 174) +
      s.line('M247 214H455', 'navy', 6) +
      s.pal('mouse', 'puzzled', 123, 311, 173, { pose: 'hug', carry: s.item('book', 0, -18, 48) }) +
      s.say('why', 167, 80, 137, 134, 157) +
      s.item('map', 308, 241, 172, -7 + 4 * s.wave)
  ),
  'proszę o adres': story(
    'mint',
    (s) =>
      s.pal('pup', 'talk', 129, 317, 187, { pose: 'hug', carry: s.item('phone', 0, -17, 43) }) +
      s.say('why', 162, 89, 144, 157, 167) +
      s.item('house', 343, 214, 220) +
      s.item('pin', 353, 96 - 12 * s.hop, 116, -7 * s.wave)
  ),
  'już nieaktualne': story(
    'rose',
    (s) =>
      s.raised(s.pill(165, 174, 227, 234, 17), 'paper', 7) +
      s.line('M78 83H234M78 105H166', '#8a97b6', 8) +
      s.line('M86 147V249H244V147M86 194H244', 'wood', 12) +
      s.item('plant', 196, 163, 61) +
      s.item('book', 125, 225, 47) +
      s.item('no', 171, 197, 122 * s.accent) +
      s.pal('cat', 'sad', 371, 315, 161, { pose: 'shrug', head: 6 * s.bob }) +
      s.item('clock', 363, 90, 120, 0, { speed: 2 })
  ),
};
