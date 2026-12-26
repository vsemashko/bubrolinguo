import { story } from './stage.mjs';
import { avatar, messenger } from './messenger.mjs';

export const pictures = {
  'napisz na priv': story(
    'lilac',
    (s) =>
      s.item('chat', 199, 165, 233, -5, { tone: 'teal', mark: 'lock' }) +
      s.item('pen', 332, 182, 193, 9 * s.wave) +
      s.item('key', 356, 261, 123, -18 * s.bob)
  ),
  'podeślij link': story(
    'sky',
    (s) =>
      messenger(
        s,
        122,
        175,
        s.box(0, -2, 121, 102, 9, 'sky') +
          s.item('house', 0, -2, 97) +
          s.line('M-54 74H49M-54 91H9', '#7288a9', 7),
        { who: 'fox', angle: -6 }
      ) +
      s.item('link', 269 + 59 * s.accent, 126 - 19 * s.hop, 156, 9 * s.wave) +
      s.item('send', 303 + 74 * s.accent, 235, 127, -3 * s.wave) +
      s.motion(231 + 74 * s.accent, 242, 62)
  ),
  'zaraz odpiszę': story(
    'mint',
    (s) =>
      s.item('shop', 332, 152, 214) +
      s.pal('panda', 'smile', 131, 319, 166, { pose: 'wave' }) +
      s.say('clock', 159, 76, 131, 166, 157) +
      s.item('chat', 292, 251, 140, -9, { mark: 'dots', tone: 'blue' })
  ),
  'wyślij mi głosówkę': story(
    'peach',
    (s) =>
      s.item('mic', 127, 163, 204, 4 * s.wave) +
      s.raised(s.pill(318, 143, 242, 104, 39), 'paper', 6) +
      s.item('audio', 304, 143, 103) +
      s.item('send', 336 + 35 * s.accent, 251, 111, -6) +
      s.motion(271 + 32 * s.accent, 254, 51)
  ),
  'dzięki za info': story(
    'mint',
    (s) =>
      s.item('door', 105, 193, 201) +
      s.item('lock', 137, 242, 90, -7) +
      s.door(362, 294, 221, { open: 0.14 + 0.8 * s.accent }) +
      s.pal('cat', 'smile', 250 + 37 * s.accent, 312, 157, {
        pose: 'wave',
        side: -1,
        jump: 13 * s.hop,
      }) +
      s.say('heart', 236, 77, 145, 272, 168, { scale: 1 + 0.11 * s.bob })
  ),
  'nie ten czat': story(
    'rose',
    (s) =>
      s.pal('mouse', 'oops', 119, 318, 172, { pose: 'shy', lean: 5 * s.ring }) +
      s.say('milk', 152, 84, 145, 133, 156) +
      messenger(
        s,
        345,
        178,
        s.both((i) => avatar(s, i === 1 ? 'fox' : 'bear', 'puzzled', 32 * i, -20, 61)) +
          s.item('chat', 14, 54, 102, 0, { tone: 'sky', mark: 'why' }),
        { who: 'panda', angle: 7 }
      ) +
      s.item('no', 260, 198, 85 * s.accent)
  ),
  'podeślij screena': story('sky', (s) => {
    const error =
      s.box(0, -6, 111, 85, 11, '#ffded1') +
      s.path('M-37 18L-6-38Q0-47 6-38L37 18Q41 27 32 27H-32Q-41 27-37 18Z', 'gold') +
      s.line('M0-15V2', 'navy', 8) +
      s.oval(0, 14, 4, 4, 'navy') +
      s.line('M-43 50H44M-43 68H16', '#94a7bc', 7);
    return (
      messenger(s, 132, 174, error, { who: 'fox', angle: -6 }) +
      s.at(
        274 + 65 * s.accent,
        137 - 34 * s.hop,
        s.raised(s.pill(0, 10, 151, 183, 12), 'paper', 8) +
          s.box(0, -67, 151, 27, 9, 'teal') +
          error,
        { angle: 7, scale: 0.74 + 0.26 * s.accent }
      ) +
      s.item('send', 298 + 98 * s.accent, 270, 121, -4) +
      s.motion(225 + 98 * s.accent, 277, 59) +
      s.glint(230, 85, 24)
    );
  }),
  'pisz śmiało': story(
    'butter',
    (s) =>
      s.pal('rabbit', 'glad', 138, 288, 197, { pose: 'wave' }) +
      s.table(266) +
      s.item('laptop', 292, 224, 225, 0, { mark: 'chat' }) +
      s.item('pen', 361, 153 + 18 * s.wave, 146, -7 * s.wave)
  ),
  'daj znać, czy doszło': story(
    'mint',
    (s) =>
      s.item('photo', 128, 204, 195, -10) +
      s.item('send', 164 + 73 * s.accent, 87 - 26 * s.hop, 104, 8 * s.wave) +
      s.pal('rabbit', 'puzzled', 360, 319, 169, { side: -1, pose: 'shrug' }) +
      s.say('why', 367, 83, 133, 344, 169) +
      s.item('tick', 211, 267, 95 * s.late)
  ),
  'wyślę ci fotkę': story(
    'lilac',
    (s) =>
      s.item('camera', 134, 185, 173, -9 * s.wave) +
      s.item('photo', 337, 160, 197, 7, { subject: 'door' }) +
      s.arrow(158, 262, 288, 272, { bend: -41, width: 11, grow: s.accent })
  ),
  'nie mogę teraz pisać': story(
    'dusk',
    (s) =>
      s.pal('pup', 'worry', 124, 312, 174, { pose: 'wave', head: 6 * s.wave }) +
      s.say('clock', 137, 80, 142, 136, 157) +
      s.item('case', 247, 267, 123) +
      s.item('phone', 362, 183, 218, 8, { mark: 'chat' }) +
      s.item('forbid', 352, 173, 151 * s.accent)
  ),
  'dopiero teraz widzę wiadomość': story(
    'night',
    (s) =>
      s.item('moon', 82, 75, 92) +
      s.item('block', 357, 143, 194) +
      s.item('film', 354, 120, 125, -5 * s.bob) +
      s.pal('fox', 'shock', 154, 300, 188, {
        pose: 'hug',
        head: 3 * s.ring,
        carry: s.item('phone', 0, -19, 44, 7, { mark: 'chat' }),
      }) +
      s.item('surprise', 194, 77, 90 * s.accent, -8) +
      s.item('clock', 372, 245, 125, 0, { hour: 10, minute: 24 })
  ),
  'sorki za spam': story(
    'rose',
    (s) =>
      s.repeat(3, (i) =>
        s.item('photo', 103 + 50 * i, 103 + 71 * i - 8 * s.hop * i, 161, 14 * i - 15, {
          subject: 'cat',
        })
      ) +
      s.pal('pup', 'shy', 371, 313, 161, { pose: 'heart', side: -1, head: 8 * s.bob }) +
      s.say('heart', 340, 84, 146, 365, 171)
  ),
  'możesz to wysłać jeszcze raz': story(
    'sky',
    (s) =>
      s.pal('panda', 'puzzled', 114, 317, 177, { pose: 'shrug', head: 5 * s.wave }) +
      s.say('why', 160, 84, 143, 137, 166) +
      s.raised(s.pill(343, 179, 187, 86, 32), 'paper', 7) +
      s.item('audio', 340, 179, 107) +
      s.arrow(281, 121, 407, 125, { bend: 111, width: 11, grow: 0.46 + 0.54 * s.accent }) +
      s.arrow(402, 243, 279, 246, {
        bend: 105,
        width: 11,
        tone: 'teal',
        grow: 0.46 + 0.54 * s.accent,
      })
  ),
  'to autokorekta': story(
    'peach',
    (s) =>
      s.pal('pig', 'oops', 130, 313, 192, { pose: 'shy', head: 7 * s.ring }) +
      s.say('suit', 164, 76, 135, 158, 150, { think: true }) +
      messenger(
        s,
        351,
        173,
        s.item('chat', -8, -20, 107, 0, { tone: 'blue', mark: 'suit' }) +
          s.item('chat', 15, 61, 103, 0, { tone: 'teal', mark: 'cheese' }),
        { who: 'pup', angle: 5 }
      ) +
      s.item('pen', 276, 180 + 45 * s.accent, 123, -11 * s.bob)
  ),
  'odpisz, jak będziesz mieć chwilę': story(
    'lilac',
    (s) =>
      s.actor('karolina', 'write', s.t, { x: 135, y: 279, height: 232 }) +
      s.table(266) +
      s.item('phone', 347, 226, 165, 7, { mark: 'chat' }) +
      s.item('clock', 395, 78, 111, 0, { hour: 3, speed: 1 }) +
      s.item('case', 241, 261, 116, -6)
  ),
  'nie dochodzą mi wiadomości': story(
    'rose',
    (s) =>
      s.item('send', 94 + 71 * s.accent, 160, 115, 5 * s.ring) +
      s.motion(37 + 71 * s.accent, 172, 46) +
      s.item('stop', 232, 155, 120) +
      s.item('phone', 365, 195, 193, 7, { mark: 'receiver' }) +
      s.item('tick', 340, 265, 87 * s.late)
  ),
  'odezwę się później': story(
    'peach',
    (s) =>
      s.pal('fox', 'smile', 123, 319, 178, { pose: 'wave' }) +
      s.say('chat', 173, 85, 157, 167, 174) +
      s.item('hourglass', 322, 195, 169, 6 * s.bob) +
      s.item('moon', 398, 74, 96)
  ),
  'wyświetlił i nie odpisał': story(
    'sky',
    (s) =>
      messenger(
        s,
        134,
        170,
        s.item('chat', 4, -13, 125, 0, { tone: 'teal', mark: 'tickets' }) +
          s.both((i) =>
            s.at(25 + 8 * i, 52, s.line('M-15-2L-3 10L18-13', 'blue', 6), { opacity: s.accent })
          ) +
          s.line('M-45 87H44', 'steel', 8),
        { who: 'pup', online: false, angle: -5 }
      ) +
      s.pal('rabbit', 'sad', 354, 312, 187, { pose: 'heart', side: -1, head: 6 * s.wave }) +
      s.say('why', 311, 80, 135, 332, 147, { think: true })
  ),
  'piszę z telefonu': story(
    'mint',
    (s) =>
      s.item('phone', 180, 178, 277, -4, { mark: 'chat' }) +
      s.item('laptop', 364, 238, 144, 0, { mark: 'planner' }) +
      s.hand(161 + 14 * s.bob, 238 + 5 * s.swing(s.t, 6), 116, {
        whose: 'rudek',
        pose: 'point',
        angle: 23,
      })
  ),
};
