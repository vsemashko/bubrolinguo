import { person } from '../first/cast.mjs';
import { props } from '../first/props.mjs';
import { civic } from './public.mjs';

/** Same people and household objects as in the early frequency groups. */
export function neighbour(s, name, x, feet, height, action = 'smile', flip = false) {
  return (
    s.shadow(x, feet, height * 0.38) +
    s.at(x, feet - height / 2, person(s, s.t, name, action, x / 1600), {
      scale: height / 200,
      sx: flip ? -1 : 1,
    })
  );
}

export function detail(s, name, x, y, width, angle = 0, tone) {
  return s.at(x, y, props[name](s, s.t, tone), { scale: width / 200, angle });
}

/** The upper, middle and lower shelf have their own contents. */
export function shelves(s, which, items) {
  return (
    s.shadow(224, 319, 171) +
    s.raised(s.pill(220, 175, 283, 294, 16), 'wood', 7) +
    s.repeat(3, (i) => {
      const y = 84 + i * 93;
      return (
        s.box(220, y, 244, 79, 6, which === i ? 'cream' : '#ad7748') +
        s.item(items[i], 177, y - 3, 81, 3 * s.wave) +
        s.item(['book', 'apple', 'coffee'][i], 272, y + 1, 74, 7 * which) +
        (i === which ? s.arrow(430, y, 338 + s.wave * 6, y, { tone: 'red', width: 12 }) : '')
      );
    })
  );
}

/** A guest whose work can be seen in a tool, drawing or uniform. */
export function profession(s, role, object, action = 'show', other = '') {
  return (
    s.shadow(148, 305, 124) +
    civic(s, role, 150, 187, 224, 1.9 * s.wave, action) +
    s.shadow(348, 286, 96) +
    s.item(object, 342, 198 - 10 * s.hop, 169, 7 * s.bob) +
    other
  );
}

export function microphone(s, x, y, w, angle = 0) {
  return s.at(
    x,
    y,
    s.line('M0 50v43M-37 94H37', 'navy', 10) +
      s.line('M-58-11V2Q-53 56 0 57Q58 54 58 2V-11', 'navy', 10) +
      s.raised(s.pill(0, -29, 81, 125, 39), 'teal', 7) +
      s.repeat(4, (i) => s.line(s.d`M-25 ${-63 + 17 * i}h50`, '#246171', 7)) +
      s.oval(0, 13, 6, 6, '#fff2b0'),
    { scale: w / 136, angle }
  );
}

/** The screen is centred at the origin of the drawing supplied by the caller. */
export function laptop(s, x, y, w, screen) {
  return s.at(
    x,
    y,
    s.shadow(2, 81, 128) +
      s.raised(s.pill(0, -11, 204, 139, 14), 'navy', 7) +
      s.box(0, -12, 182, 117, 6, 'sky') +
      screen +
      s.path('M-102 59H102L131 83H-131Z', 'steel') +
      s.line('M-124 85H126', 'navy', 8) +
      s.line('M-25 72h50', 'paper', 8),
    { scale: w / 260 }
  );
}

export function tribunal(s) {
  return (
    s.table(262, 'wood') +
    civic(s, 'judge', 218, 155, 205) +
    civic(s, 'gavel', 336, 228, 151, -9 + 12 * s.bob) +
    civic(s, 'scales', 105, 219, 128)
  );
}
