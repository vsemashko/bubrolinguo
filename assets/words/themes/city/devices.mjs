import { box, badge, tick, times, gloss, glint } from './paint.mjs';
import { rule } from './paper.mjs';
import { phone, screen } from './things.mjs';

export function battery(k, t, level = 1) {
  const width = 113 * level;
  return (
    box(k, 68, 0, 20, 37, 5, 'navy') +
    box(k, -6, 0, 141, 83, 12, 'navy', 5) +
    box(k, -6, 0, 128, 70, 7, 'paper') +
    box(k, -63 + width / 2, 0, width, 58, 4, level > 0.29 ? 'leaf' : 'coral') +
    gloss(k, t, -64, -27, 101)
  );
}

export function plug(k, t) {
  return (
    k.line('M-28-55V-82M28-55V-82', 'steel', 12) +
    k.line('M0 25V55Q-1 75 28 75', 'navy', 11) +
    box(k, 0, 26, 34, 26, 5, 'teal', 3) +
    k.path('M-56-48H56V-5Q56 25 0 25Q-56 25-56-7Z', 'navy') +
    box(k, 0, -49, 124, 23, 9, 'teal', 4) +
    k.line('M-39-21Q-42 1-20 8', '#8396c3', 5) +
    gloss(k, t, -42, -51, 74)
  );
}

export function keyboard(k, t, position) {
  const press = Math.round(position?.key ?? 5 + 3 * k.swing(t));
  return (
    box(k, 0, 0, 169, 102, 12, 'navy', 6) +
    box(k, 0, -1, 158, 92, 8, 'steel') +
    times(3, (j) =>
      times(8, (i) =>
        box(k, -64 + 18 * i, -32 + 20 * j, 14, 14, 3, j === 1 && i === press ? 'coral' : 'paper', 2)
      )
    ) +
    box(k, -5, 30, 85, 13, 3, 'paper', 3) +
    box(k, -63, 30, 17, 13, 3, 'teal', 3) +
    box(k, 56, 30, 31, 13, 3, 'teal', 3)
  );
}

export function pointer(k, t) {
  return (
    k.path('M-44-78L69 16L17 23L47 63L9 82L-17 37L-57 71Z', 'navy') +
    k.path('M-35-56L40 8L0 14L30 58L14 65L-14 19L-45 47Z', 'paper') +
    glint(k, t, -28, -42)
  );
}

export function mouseButton(k, t) {
  return (
    k.line('M0-44C-4-78 24-79 51-75', 'navy', 6) +
    box(k, 0, 3, 111, 137, 46, 'steel', 5) +
    k.path('M-55-23Q-50-66-2-65V-13H-55Z', tick(k, t) > 0.42 ? 'teal' : '#e5e9f2') +
    k.path('M55-23Q51-65 3-65V-13H55Z', 'paper') +
    k.line('M-53-13H53M0-64V-18', 'navy', 4) +
    box(k, 0, -39, 14, 30, 7, 'navy', 3)
  );
}

export function printer(k, t, printing = false) {
  const u = printing ? tick(k, t, 0.12, 0.69) : 0.44 + 0.12 * k.swing(t);
  return (
    box(k, 0, -15, 122, 85, 9, 'navy') +
    box(k, 0, -46 + 23 * u, 92, 71, 3, 'paper', 2) +
    box(k, 0, 4, 155, 83, 14, 'navy', 7) +
    box(k, 0, -14, 155, 57, 12, 'teal', 3) +
    rule(k, -61, -30, 51, '#c7ffce', 5) +
    k.oval(53, -15, 7, 7, tick(k, t) > 0.7 ? 'gold' : 'leaf') +
    box(k, 0, 21, 115, 19, 4, '#1d2241') +
    k.at(
      0,
      20,
      box(k, 0, 30, 97, 62, 3, 'paper', 3) +
        rule(k, -34, 14, 47, 'navy', 5.5) +
        rule(k, -34, 29, 69) +
        rule(k, -34, 42, 63),
      { sy: u }
    )
  );
}

export function bell(k, t) {
  return k.at(
    0,
    0,
    k.oval(0, 46, 16, 19, '#9b5b28') +
      k.oval(0, -54, 10, 16, 'orange') +
      k.path('M-66 37Q-48 18-48-13C-48-73 48-73 48-13Q48 18 66 37Z', 'gold') +
      box(k, 0, 36, 139, 17, 7, 'orange', 4) +
      k.line('M-33-8Q-29-34-12-36', '#fff6b4', 7),
    { angle: 26 * k.shake(t, 0.13, 0.74, 4) }
  );
}

export function antenna(k, t) {
  return (
    k.line('M-37 70L0-44L37 70M-19 18L26 48M19 18L-26 48', 'navy', 9) +
    k.oval(0, -40, 14, 14, 'coral') +
    [-1, 1]
      .map((s) =>
        k.at(
          0,
          -40,
          times(3, (i) =>
            k.line(
              k.d`M${23 + i * 16} ${-17 - i * 7}q${12 + 4 * i} ${17 + i * 7} 0 ${34 + i * 14}`,
              'teal',
              6,
              tick(k, t, 0.06 * i, 0.15 + 0.08 * i)
            )
          ),
          { sx: s }
        )
      )
      .join('')
  );
}

function notebookComputer(k, t) {
  return (
    box(k, 0, -10, 146, 101, 8, 'navy', 5) +
    box(k, 0, -13, 132, 82, 6, 'sky') +
    k.oval(33, -33, 12, 12, 'gold') +
    k.path('M-66 27L-34-20L0 17L22-8L66 28Z', 'leaf') +
    k.path('M-71 41H71L84 62H-84Z', 'steel') +
    box(k, 0, 62, 167, 10, 4, 'navy') +
    rule(k, -20, 56, 40, '#8e9ba8', 4) +
    gloss(k, t, -42, -27, 62)
  );
}

export function file(k, t, tone = 'teal') {
  return (
    k.path('M-60-75H17L60-28V72H-60Z', tone) +
    k.path('M17-75V-28H60Z', 'paper') +
    rule(k, -41, -16, 48, '#fff6df', 8) +
    rule(k, -41, 6, 79, '#fff6df', 7) +
    rule(k, -41, 28, 69, '#fff6df', 7) +
    glint(k, t, 14, -37, 9)
  );
}

export function browser(k, t, contents = '') {
  return (
    box(k, 0, 0, 165, 136, 9, 'navy', 5) +
    box(k, 0, 10, 150, 106, 5, 'paper') +
    times(3, (i) => k.oval(-65 + i * 15, -55, 4, 4, ['coral', 'gold', 'leaf'][i])) +
    rule(k, -19, -55, 86, '#abbed9', 7) +
    (contents ||
      box(k, -34, -10, 61, 44, 4, 'sky') +
        k.path('M-63 7L-46-19L-21 7Z', 'leaf') +
        k.oval(-18, -16, 7, 7, 'gold') +
        rule(k, 11, -22, 49, 'navy', 6) +
        rule(k, 11, -5, 41) +
        rule(k, 11, 7, 48) +
        rule(k, -61, 30, 119) +
        rule(k, -61, 45, 95)) +
    gloss(k, t, -18, -55, 69)
  );
}

function trash(k, t) {
  const lift = tick(k, t);
  return (
    k.path('M-58-39H58L47 70H-47Z', 'teal') +
    k.line('M-31-12L-27 53M0-12V53M31-12L27 53', '#146978', 7) +
    k.at(
      0,
      -43 - 20 * lift,
      box(k, 0, -13, 43, 22, 6, 'navy') + box(k, 0, 0, 132, 17, 6, 'teal', 3),
      { angle: 10 * lift }
    )
  );
}

export function camera(k, t) {
  return (
    box(k, -5, -49, 63, 38, 10, 'navy') +
    box(k, -56, -49, 19, 18, 3, 'coral') +
    box(k, 0, 4, 156, 111, 15, 'navy', 6) +
    box(k, 0, 6, 156, 66, 2, 'teal') +
    box(k, 54, -32, 23, 14, 3, 'paper') +
    badge(
      k,
      -6,
      6,
      43,
      'steel',
      k.oval(0, 0, 36, 36, 'navy') +
        k.oval(-2, -3, 25, 25, 'blue') +
        k.oval(-2, -2, 18, 18, '#252651') +
        k.oval(-13, -12, 8, 7, '#c9fbff')
    ) +
    k.sparkle(55, -33, 19 * k.beat(t, 0.26, 0.62))
  );
}

export function remote(k, t) {
  return (
    box(k, 0, -2, 75, 161, 19, 'navy', 5) +
    k.oval(-19, -62, 9, 9, 'coral') +
    times(3, (j) => times(3, (i) => k.oval(-20 + 20 * i, -37 + 17 * j, 6, 6, 'steel'))) +
    k.oval(0, 33, 26, 26, 'teal') +
    k.oval(0, 33, 12, 12, 'navy') +
    k.path('M-4 26L6 33L-4 39Z', 'paper') +
    glint(k, t, -17, -61, 8)
  );
}

export function headphones(k, t) {
  return (
    k.line('M-61 7C-61-91 61-91 61 7', 'navy', 15) +
    k.line('M-54-21Q-37-61-4-60', '#799dc4', 4) +
    [-1, 1]
      .map(
        (s) => box(k, 59 * s, 23, 36, 74, 16, 'teal', 5) + box(k, 42 * s, 22, 15, 67, 7, 'navy', 3)
      )
      .join('') +
    k.note(1, 9 + 8 * k.swing(t), 23, 'plum', true)
  );
}

export const devices = {
  screen,
  phone,
  battery,
  keyboard,
  plug,
  pointer,
  mouseButton,
  printer,
  bell,
  antenna,
  laptop: notebookComputer,
  file,
  browser,
  trash,
  camera,
  remote,
  headphones,
  app: (k, t) =>
    box(k, 0, 0, 129, 129, 27, 'blue', 7) +
    k.path('M-17-40L38-7Q50 0 38 7L-17 40Q-31 50-31 30V-30Q-31-50-17-40Z', 'paper') +
    glint(k, t, -44, -43),
  play: (k, t) =>
    badge(k, 0, 0, 67, 'coral', k.path('M-15-30L31 0L-15 30Z', 'paper')) + glint(k, t, -31, -54),
  stop: (k, t) =>
    badge(k, 0, 0, 61, 'coral', box(k, 0, 0, 51, 51, 6, 'paper')) + glint(k, t, -31, -44),
};
