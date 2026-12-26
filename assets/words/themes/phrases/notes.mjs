// Marks that can be held, traded, or placed in a speech bubble. No answer text.
export const notes = {
  why: (s) => s.question(0, 0, 42, 'plum'),
  surprise: (s) => s.exclaim(0, 0, 42, 'coral'),
  yes: (s) => s.check(0, 0, 46, 'leaf'),
  no: (s) => s.cross(0, 0, 45, 'red'),
  plus: (s) => s.line('M-34 0H34M0-34V34', 'leaf', 18),
  minus: (s) => s.line('M-35 0H35', 'red', 18),
  dots: (s) =>
    s.repeat(3, (i) =>
      s.oval(30 * (i - 1), -13 * s.beat((s.t + 0.72 * i) % 1, 0.15, 0.58), 10, 10, 'blue')
    ),
  wait: (s) => s.line('M-17-33V33M17-33V33', 'navy', 19),
  stop: (s) =>
    s.raised(
      s.soft(
        [
          [-18, -43],
          [18, -43],
          [43, -18],
          [43, 18],
          [18, 43],
          [-18, 43],
          [-43, 18],
          [-43, -18],
        ],
        4
      ),
      'red'
    ) + s.line('M-23 0H23', 'paper', 13),
  heart: (s) =>
    s.raised(
      'M0 43C-19 31-47 10-47-13C-47-43-15-51 0-28C14-51 47-43 47-13C47 10 18 31 0 43Z',
      'coral',
      4
    ) + s.line('M-36-14Q-35-27-25-28', '#ffe2d8', 7),
  broken: (s) => s.item('heart') + s.line('M3-34L-7-8L6-5L-3 15L5 20L0 44', 'paper', 7),
  star: (s) =>
    s.raised(
      'M-4-42Q0-51 5-42L16-20L42-16Q52-15 44-7L25 12L29 37Q31 48 21 43L0 31L-22 43Q-31 48-29 37L-25 12L-44-7Q-52-15-42-16L-15-20Z',
      'gold',
      4
    ) + s.line('M-8-9L-1-26', '#fff5cd', 7),
  spark: (s) =>
    s.sparkle(0, 0, 48, 'gold') + s.sparkle(-31, -22, 14, 'coral') + s.sparkle(26, 28, 12, 'teal'),
  bolt: (s) =>
    s.raised('M0-46H29L9-8H36L-16 46L-4 9H-32Z', 'gold', 4) + s.line('M-14-2L3-33', '#fff1ad', 6),
  note: (s) => s.note(0, 0, 43, 'plum', true),
  song: (s) => s.note(-18, 10, 31, 'teal') + s.note(20, -16, 24, 'coral', true),
  smile: (s) =>
    s.oval(0, 3, 46, 46, '#c5822b') +
    s.oval(0, 0, 46, 46, 'gold') +
    s.line('M-21 7Q0 34 21 7', '#66361f', 7) +
    s.line('M-24-11Q-16-22-9-11M9-11Q16-22 24-11', '#66361f', 5),
  tears: (s) => s.item('smile') + s.oval(-32, 14, 9, 13, 'sky') + s.oval(32, 14, 9, 13, 'sky'),
  sad: (s) =>
    s.oval(0, 2, 46, 46, '#b78221') +
    s.oval(0, 0, 46, 46, 'gold') +
    s.line('M-19 21Q0 0 19 21M-16-9v4M16-9v4', '#622d26', 8) +
    s.oval(23, 7, 5, 8, 'sky'),
  sun: (s) =>
    s.repeat(10, (i) => s.at(0, 0, s.line('M0-38V-46', 'gold', 6), { angle: i * 36 + 36 * s.t })) +
    s.oval(1, 2, 29, 29, 'orange') +
    s.oval(0, 0, 29, 29, 'gold') +
    s.line('M-16-9Q-14-14-9-16', '#fff6cf', 5),
  moon: (s) =>
    s.raised('M18-41A44 44 0 1 0 42 13A36 36 0 0 1 18-41Z', '#ffeda3', 3, '#e1ae62') +
    s.sparkle(22, -9, 16, 'gold'),
  cloud: (s) =>
    s.path('M-30 23C-53 21-55-8-35-14C-30-31-16-39-4-30Q29-42 33-14C53-13 59 17 34 23Z', 'paper') +
    s.path('M-44 12Q11 20 47 5Q44 23 34 23H-31Q-43 20-44 12Z', '#cbdbf4'),
  rain: (s) =>
    s.item('cloud', 0, -16, 93) +
    s.repeat(4, (i) => {
      const fall = (s.t * 3 + 0.4 * i + 0.13) % 1;
      return s.at(-30 + 20 * i, 12 + 14 * fall, s.line('M3-2L-3 12', 'blue', 6), {
        opacity: s.hold(fall, 0, 0.12, 0.86, 1),
      });
    }),
  storm: (s) => s.item('rain') + s.item('bolt', 2, 14, 64, -6),
  drop: (s) =>
    s.raised('M0-49C-7-25-33-14-33 10A33 33 0 1 0 33 10C33-15 7-25 0-49Z', 'sky', 4) +
    s.line('M-20 8Q-19-2-12-9', '#e8fbff', 7),
  snow: (s) =>
    s.repeat(6, (i) =>
      s.at(0, 0, s.line('M0 0V-45M-12-35L0-25L12-35', 'blue', 6), { angle: i * 60 })
    ),
  fire: (s) =>
    s.raised('M-33-9Q-25 2-23 0C-24-19-5-27-9-49Q17-40 23-5L34-18C72 73-64 61-33-9Z', 'coral', 3) +
    s.at(0, 34, s.path('M-19-19Q-8-22-4-53Q15-41 19-17C25 12-29 14-19-19Z', 'gold'), {
      sy: 1 + 0.08 * s.swing(s.t, 6),
    }),
  infinity: (s) => s.line('M0 0C-60-83-60 83 0 0C60-83 60 83 0 0Z', 'plum', 13),
  knot: (s) =>
    s.line('M-47 5C33 38-41-57-12-35C36 3-37 47 6 36C50 28-18-18 25-16Q43-8 43 7', 'coral', 10),
};
