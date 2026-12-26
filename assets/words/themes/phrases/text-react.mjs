import { story } from './stage.mjs';
import { messenger } from './messenger.mjs';

export const pictures = {
  rel: story(
    'sky',
    (s) =>
      s.both((i) =>
        s.item('photo', 240 + 111 * i, 184, 184, i * (7 + 3 * s.wave), {
          subject: i < 0 ? 'cat' : 'dog',
        })
      ) +
      s.item('link', 236, 170 - 12 * s.hop, 90, -7 * s.wave) +
      s.glint(244, 80)
  ),
  'ale cringe': story(
    'rose',
    (s) =>
      s.pal('pig', 'shy', 145, 322, 205, { pose: 'shy', lean: -8 * s.accent }) +
      s.item('tv', 338, 175, 187, 0, { mark: 'mic' }) +
      s.item('song', 319, 82, 92, -8 * s.wave) +
      s.item('no', 365, 264, 83 * s.accent)
  ),
  'to jest złoto': story('butter', (s) => {
    const edge = 415 - 215 * s.accent,
      lift = 21 * s.accent;
    return (
      s.shadow(335, 307, 115) +
      s.raised(s.pill(333, 169, 179, 264, 21), 'teal', 8) +
      s.line('M245 119H421', 'navy', 9) +
      s.line('M266 71V98', 'paper', 10) +
      s.box(333, 211, 153, 159, 9, 'paper') +
      s.line('M259 212H406M259 281H406', 'sky', 9) +
      s.item('milk', 304, 169, 79) +
      s.item('cheese', 361, 184, 81) +
      s.item('fish', 335, 247, 90) +
      s.raised(s.d`M248 120L${edge} ${121 - lift}V${301 + lift}L248 301Z`, 'teal', 6) +
      s.line(s.d`M${edge - 8 + 16 * s.accent} ${209 - lift}v46`, 'paper', 9) +
      s.pal('cat', 'wink', 117 + 31 * s.early, 311, 175, { pose: 'point', lean: 7 * s.accent }) +
      s.item('medalStar', 96, 73, 109, 9 * s.wave) +
      s.glint(395, 138, 20)
    );
  }),
  'w punkt': story(
    'mint',
    (s) =>
      s.item('target', 230, 178, 286) +
      s.item('envelope', 232, 179, 103, 7) +
      s.item('dart', 303 + 148 * (1 - s.accent), 114 - 121 * (1 - s.accent), 145) +
      s.burst(234, 177, 71, s.span(s.t, 0.31, 0.61))
  ),
  'bez spiny': story(
    'sky',
    (s) =>
      s.pal('panda', 'relief', 114, 312, 192, { pose: 'lower', head: -4 * s.wave }) +
      s.pal('fox', 'smile', 336, 314, 178, { side: -1, pose: 'hug', head: 6 * s.wave }) +
      s.item('guitar', 362, 265, 151, 22 + 8 * s.bob) +
      s.note(359, 78 + 12 * s.bob, 34, 'plum', true) +
      s.say('heart', 146, 78, 139, 112, 160, { scale: 0.94 + 0.13 * s.wave })
  ),
  'co ja czytam': story(
    'lilac',
    (s) =>
      s.pal('dog', 'shock', 113, 315, 189, { pose: 'shy', lean: 6 * s.ring }) +
      s.say('why', 157, 79, 135, 138, 166) +
      messenger(
        s,
        337,
        177,
        s.item('box', 0, -2, 121, 7) +
          s.line('M-51 76H5', 'plum', 8) +
          s.item('coins', 39, 72, 61, -3 * s.bob),
        { angle: 7, who: 'mouse' }
      ) +
      s.item('price', 414, 140, 110, 15 + 8 * s.ring)
  ),
  'robi robotę': story(
    'dusk',
    (s) =>
      s.at(
        208,
        162,
        s.raised(s.pill(0, 0, 320, 235, 21), 'paper', 8) +
          s.box(0, -12, 292, 183, 12, 'sky') +
          s.item('mountains', -12, -12, 210) +
          s.item('sun', 78, -52, 84 + 17 * s.accent) +
          s.box(0, -12, 292, 183, 12, 'navy', 0.44 * (1 - s.accent)) +
          s.glint(-45, -42, 25) +
          s.glint(102, 12, 17),
        { angle: -5 }
      ) +
      s.item('bulb', 392, 96, 123, 8 * s.wave) +
      s.line('M102 302H359', 'navy', 11) +
      s.line(s.d`M102 302H${152 + 145 * s.accent}`, 'gold', 11) +
      s.oval(152 + 145 * s.accent, 302, 18, 18, 'paper') +
      s.hand(152 + 145 * s.accent, 305, 95, { pose: 'point', angle: -34, whose: 'rudek' })
  ),
  'samo życie': story(
    'sky',
    (s) =>
      s.item('calendar', 353, 101, 144, 6, { day: 6 }) +
      s.pal('bear', 'sad', 151, 277, 204, { pose: 'shy', head: 8 * s.ring }) +
      s.path('M115 185L151 168L195 182L180 224L159 209L118 221Z', 'paper') +
      s.item('bed', 214, 220, 322) +
      s.puff(258, 175, 48, (s.t * 2) % 1) +
      s.item('medicine', 408, 258, 108, 8 * s.wave)
  ),
  'nie ogarniam': story(
    'peach',
    (s) =>
      s.repeat(3, (i) =>
        s.item('planner', 103 + 131 * i, 93 + 9 * s.swing(s.t, 2, i * 0.22), 125, 12 * i - 12, {
          busy: i !== 1,
        })
      ) +
      s.pal('mouse', 'puzzled', 207, 324, 169, { pose: 'shrug', look: s.bob }) +
      s.item('why', 342, 227, 105, -8 * s.wave)
  ),
  'czapki z głów': story(
    'mint',
    (s) =>
      s.pal('bear', 'smile', 108, 311, 179, { pose: 'wave', head: -5 * s.wave }) +
      s.item('hat', 111 + 65 * s.accent, 134 - 55 * s.accent, 127, 11 * s.wave) +
      s.pal('cat', 'glad', 343, 253, 174, { pose: 'point', side: -1 }) +
      s.set('bike', 334, 315, 211, { height: 0.34 }) +
      s.item('medal', 346, 210, 61, -6 * s.wave) +
      s.glint(400, 89, 20) +
      s.line(s.d`M90 69l-17-12M107 48l-8-20M237 60l17-19`, 'gold', 7, s.accent)
  ),
  'cała ja': story(
    'lilac',
    (s) =>
      s.pal('dog', 'sleep', 114, 266, 147, { pose: 'hug', head: 7 * s.wave }) +
      s.item('bed', 132, 246, 227) +
      s.item('mirror', 345, 174, 268) +
      s.pal('dog', 'sleep', 345, 265, 151, { pose: 'hug', shadow: false, head: 7 * s.wave }) +
      s.zzz(390, 108, s.t, { size: 17 }) +
      s.item('heart', 170, 86 - 7 * s.hop, 82 + 6 * s.bob)
  ),
  'bez kitu': story(
    'mint',
    (s) =>
      s.item('tram', 127, 220, 192) +
      s.line('M25 281H228', 'navy', 6) +
      s.at(
        340,
        184,
        s.raised(s.pill(0, 0, 210, 210, 13), 'paper', 9) +
          s.box(0, -13, 181, 154, 9, 'sky') +
          s.pal('bear', 'glad', -38, 54, 112, { pose: 'wave', shadow: false }) +
          s.pal('panda', 'wink', 43, 56, 112, { side: -1, pose: 'chest', shadow: false }),
        { angle: -6 }
      ) +
      s.item('tick', 256, 262, 91 * s.accent) +
      s.item('surprise', 135, 83, 84, 7 * s.ring)
  ),
  'to mi zrobiło dzień': story(
    'butter',
    (s) =>
      s.item('sun', 137, 90, 137) +
      s.item('photo', 319, 163, 211, 9, { subject: 'dog' }) +
      s.pal('rabbit', 'delight', 137, 328, 162, { pose: 'cheer', jump: 24 * s.hop }) +
      s.item('heart', 265, 246, 99 + 9 * s.bob)
  ),
  'co za akcja': story(
    'sky',
    (s) =>
      s.path('M0 176Q219 132 480 185V360H0Z', 'leaf') +
      s.line('M0 251H480M241 149V360', '#fff', 6, 0.7) +
      s.repeat(3, (i) =>
        s.pal(
          ['dog', 'pup', 'dog'][i],
          'glad',
          82 + i * 135 + 46 * s.accent,
          246 + 23 * (i % 2),
          120,
          { pose: 'run', jump: 21 * Math.abs(s.swing(s.t, 2, 0.17 * i)), lean: 9 }
        )
      ) +
      s.item('ball', 264 + 96 * s.wave, 296, 88, 360 * s.t) +
      s.item('surprise', 188, 71, 91, -6)
  ),
  'ale klimat': story(
    'night',
    (s) =>
      s.both((i) => s.item('house', 239 + i * 104, 246, 184, -3 * i)) +
      s.line('M0 34Q240 158 480 34', 'navy', 6) +
      s.repeat(9, (i) => {
        const x = 26 + 53 * i;
        const u = x / 480;
        const y = 53 + 248 * u * (1 - u);
        return (
          s.line(s.d`M${x} ${y - 20}v13`, 'navy', 6) +
          s.air(x, y, 26 + 7 * s.swing(s.t, 2, i / 6)) +
          s.oval(x, y, 9, 13, i % 2 ? 'coral' : 'gold')
        );
      }) +
      s.snow(s.t, { count: 27 })
  ),
  'no ja nie mogę': story(
    'rose',
    (s) =>
      s.pal('fox', 'grumpy', 132, 323, 179, { pose: 'lower', head: 8 * s.bob }) +
      s.item('phone', 334, 179, 239, 6 * s.ring, { mark: 'lock' }) +
      s.item('no', 321, 191, 113 * s.accent) +
      s.repeat(3, (i) => s.oval(71 + 45 * i, 96, 12, 12, i === 2 ? 'coral' : 'navy'))
  ),
  'padłam ze śmiechu': story(
    'peach',
    (s) =>
      s.pal('rabbit', 'laugh', 136, 316, 203, {
        pose: 'chest',
        lean: -8 * s.accent,
        head: -9 * s.bob,
      }) +
      s.raised(s.pill(340, 169, 218, 191, 24), 'navy', 8) +
      s.box(340, 157, 191, 146, 12, 'sky') +
      s.pal('pup', 'amazed', 316, 224, 124, { pose: 'cheer', shadow: false }) +
      s.item('bouquet', 383 + 6 * s.accent, 115 + 68 * s.accent, 84, 17 * s.wave) +
      s.line('M259 247H420', 'steel', 8) +
      s.line('M259 247H352', 'coral', 8) +
      s.item('heart', 333, 62, 69, 7 * s.wave)
  ),
  'to szanuję': story(
    'sky',
    (s) =>
      s.pal('pup', 'proud', 114, 318, 181, { pose: 'point' }) +
      s.pal('mouse', 'glad', 368, 317, 152, { side: -1, pose: 'show' }) +
      s.item('wallet', 195 + 68 * s.accent, 241, 129, -8 * s.ring) +
      s.item('medal', 238, 98, 118, -6 * s.wave)
  ),
  'jak żyć': story(
    'lilac',
    (s) =>
      s.item('shop', 313, 177, 253) +
      s.item('lock', 329, 208, 109, 4 * s.ring) +
      s.pal('cat', 'cry', 101, 321, 135, { pose: 'shrug' }) +
      s.item('why', 109, 104, 102, 12 * s.wave)
  ),
  'i po co mi to było': story(
    'rose',
    (s) =>
      s.pal('bear', 'sigh', 233, 316, 181, { pose: 'lower', head: 7 * s.wave }) +
      s.repeat(6, (i) =>
        s.item(
          'chat',
          83 + 61 * i,
          89 + 41 * Math.abs(i - 2.5) + 8 * s.swing(s.t, 2, i * 0.2),
          77,
          9 * (i - 2.5),
          { tone: ['blue', 'plum', 'teal'][i % 3] }
        )
      ) +
      s.item('why', 232, 45, 57, 8 * s.bob)
  ),
};
