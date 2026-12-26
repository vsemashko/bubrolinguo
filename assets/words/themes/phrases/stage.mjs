import { face, player } from './cast.mjs';
import { objects } from './objects.mjs';
import { food } from './food.mjs';
import { places } from './places.mjs';
import { animals } from './animals.mjs';
import { notes } from './notes.mjs';
import { things } from './things.mjs';

const props = { ...objects, ...food, ...places, ...animals, ...notes, ...things };

/** Each prop has a nominal size of 100 and an origin at its centre. */
export function stage(k, t) {
  const { at, oval, path, line, shadow, pill, d, swing, beat, hold, shake } = k;
  const s = {
    ...k,
    t,
    wave: swing(t),
    bob: swing(t, 2),
    accent: hold(t, 0.09, 0.3, 0.69, 0.93),
    late: hold(t, 0.37, 0.54, 0.79, 0.97),
    early: hold(t, 0, 0.1, 0.32, 0.49),
    hop: beat(t, 0.12, 0.53),
    ring: shake(t, 0.26, 0.54, 3),
    repeat: (count, part) => Array.from({ length: count }, (_, i) => part(i)).join(''),
    both: (part) => part(-1) + part(1),
    box: (x, y, w, h, r, tone, opacity = 1) => path(pill(x, y, w, h, r), tone, opacity),
    // Small things often stand side by side. These raised edges need no SVG ids.
    raised: (way, tone, depth = 3, edge = k.ink(tone)) =>
      at(0, depth, path(way, edge, 0.88)) + path(way, tone),
    air: (x, y, r) => oval(x, y, r, r, 'glow', 0.8),
    glint: (x, y, r = 17, shift = 0) => k.sparkle(x, y, r * beat((t + shift) % 1, 0.3, 0.79)),
    pal: (...args) => player(s, ...args),
    portrait: (who, mood, x, y, w, opts = {}) =>
      at(x, y, face(s, who, mood, opts), { scale: w / 76, angle: opts.angle ?? 0 }),
    item(name, x = 0, y = 0, size = 100, angle = 0, style = {}) {
      if (!Object.hasOwn(props, name)) throw Error('Missing prop: ' + name);
      if (size < 0.01 || style.opacity === 0) return '';
      return at(x, y, props[name](s, style), {
        scale: size / 100,
        angle,
        sx: style.flip ? -1 : 1,
        opacity: style.opacity ?? 1,
      });
    },
    // A real object has its foot on the floor, even when it jumps.
    set(name, x, base, w, options = {}) {
      const { height = 0.46, angle = 0, rise = 0 } = options;
      return (
        shadow(x, base, w * 0.53, 0.85) +
        s.item(name, x, base - height * w - rise, w, angle, options)
      );
    },
    // The bubble is a prop too. Its contents can be an object or a miniature scene.
    say(icon, x, y, size, tx, ty, options = {}) {
      const { think = false, scale = 1, tone = 'paper', flip = false, angle = 0 } = options;
      const art =
        !icon || icon.startsWith('<')
          ? icon
          : s.item(icon, 0, 0, size * 0.53 * scale, angle, { flip });
      if (think) return k.thought(x, y, size, size * 0.8, art, { to: [tx, ty], tone });
      return k.speech(x, y, size, size * 0.79, art, { to: [tx, ty], tone });
    },
    table(y = 269, tone = 'wood') {
      return (
        s.box(240, y + 68, 540, 125, 16, tone) +
        line(d`M-8 ${y}H488`, '#ffdea2', 17) +
        line(d`M-8 ${y + 13}H488`, '#ac6541', 9, 0.61)
      );
    },
    stars(x, y, r = 88) {
      return (
        k.sparkle(x - r, y - 16, 14 + 5 * swing(t, 2)) +
        k.sparkle(x + r * 0.75, y - r * 0.8, 19 - 7 * swing(t, 2)) +
        k.sparkle(x + r, y + r * 0.3, 12 + 4 * swing(t, 3))
      );
    },
    confetti(x = 240, y = 155, w = 215, h = 151) {
      const colors = ['coral', 'sky', 'gold', 'pink', 'leaf'];
      return s.repeat(19, (i) => {
        const u = (i * 0.417 + t) % 1;
        return at(
          x + (i % 2 ? -1 : 1) * w * (0.36 + (0.55 * ((i * 7) % 13)) / 13) + 8 * swing(u),
          y + (2 * u - 1) * h,
          s.box(0, 0, 7, i % 3 ? 16 : 7, 3, colors[i % 5]),
          { angle: 360 * u * ((i % 3) + 1), opacity: hold(u, 0, 0.15, 0.68, 1) }
        );
      });
    },
  };
  return s;
}

/** The key frame is normally in the pause after the main action. */
export function story(tone, draw, still = 0.53, ms = 4600, ground = 282) {
  return {
    ms,
    still,
    draw(t, k) {
      return k.backdrop(tone, { ground }) + draw(stage(k, t));
    },
  };
}
