import { person, pet } from './cast.mjs';
import { props } from './props.mjs';

// Repeated items use the same path id in kit.solid. Keep exactly one definition per stage.
function sharedOutlines(markup) {
  const paths = new Set();
  return markup.replace(/<clipPath id="([^"]+)"><path [^>]+\/><\/clipPath>/g, (clip, id) => {
    if (paths.has(id)) return '';
    paths.add(id);
    return clip;
  });
}

/** Parts are ordered back to front. Positions can be animated independently of the object. */
export function scene(tone, ...parts) {
  return {
    ms: 4600,
    still: 0.42,
    draw(t, k) {
      const back = typeof tone === 'function' ? tone(t, k) : k.backdrop(tone);
      return sharedOutlines(back + parts.map((part) => part(t, k)).join(''));
    },
  };
}

export const timed = (ms, still, art) => ({ ...art, ms, still });
export const ground = (tone, y) => (t, k) => k.backdrop(tone, { ground: y });
export const together =
  (...parts) =>
  (t, k) =>
    parts.map((part) => part(t, k)).join('');
export const slide =
  (dx, dy, part, a = 0.1, b = 0.38, c = 0.76, d = 0.97) =>
  (t, k) => {
    const u = k.hold(t, a, b, c, d);
    return k.at(dx * u, dy * u, part(t, k));
  };
export const fade = (a, b, c, d, part) => (t, k) =>
  k.at(0, 0, part(t, k), { opacity: k.hold(t, a, b, c, d) });
export const shade =
  (x, y, r, strength = 0.95) =>
  (t, k) =>
    k.shadow(x, y, r, strength);

export function raw(name, t, k, paint) {
  if (typeof name === 'function') return name(t, k);
  return props[name](k, t, paint);
}

/** Centred on x, y. Size is the width of the drawing square, angle in degrees. */
export function item(name, x, y, size, move = 'rest', angle = 0, paint) {
  return (t, k) => {
    const swing = k.swing(t, 2);
    const focus = k.beat(t, 0.2, 0.63);
    const pop = k.beat(t, 0.2, 0.5) + 0.4 * k.beat(t, 0.5, 0.7);
    const art = raw(name, t, k, paint);
    switch (move) {
      case 'sway':
        return k.at(x, y, art, { scale: size / 200, angle: angle + 7 * swing });
      case 'rock':
        return k.at(x, y, art, { scale: size / 200, angle: angle + 8 * k.shake(t, 0.24, 0.72, 3) });
      case 'float':
        return k.at(x, y + size * 0.04 * swing, art, {
          scale: size / 200,
          angle: angle + 4 * k.swing(t),
        });
      case 'bounce':
        return k.at(x, y - size * 0.14 * pop, art, { scale: size / 200, angle: angle + 6 * pop });
      case 'pulse':
        return k.at(x, y, art, { scale: (size / 200) * (1 + 0.12 * focus), angle });
      case 'spin':
        return k.at(x, y, art, { scale: size / 200, angle: angle + 360 * k.ramp(t, 0.1, 0.85) });
      case 'flip':
        return k.at(x, y, art, { scale: size / 200, angle, sx: -1 });
      case 'show':
        return k.at(x, y, art, {
          scale: (size / 200) * k.pop(t, 0.11, 0.33) * (1 - k.ramp(t, 0.79, 0.97)),
          angle,
        });
      case 'rest':
        return k.at(x, y, art, { scale: size / 200, angle });
      default:
        throw Error('Unknown motion ' + move);
    }
  };
}

/** A child, adult or pet standing at x, feet, looking into the scene. */
export function pal(name, x, height, act = 'smile', feet = 315, side = x > 240 ? -1 : 1) {
  return (t, k) => {
    const animal = name === 'dog' || name === 'cat';
    const offset = x / 2800;
    const drawing = animal ? pet(k, t, name, act) : person(k, t, name, act, offset);
    const hang = act === 'sit' ? 19 : 0;
    const baseline = 100 - hang;
    return (
      k.shadow(x, feet, height * 0.37, act === 'cheer' ? 0.68 : 1) +
      k.at(x, feet - (height * baseline) / 200, drawing, { scale: height / 200, sx: side })
    );
  };
}

/** One of the course characters, in their usual studio pose. */
export const cast =
  (name, x, height, act = 'rest', y = 315) =>
  (t, k) =>
    k.actor(name, act, t, { x, y, height, flip: x > 240 });

/** The target is a point just in front of the speaker's nose. */
export const bubble = (type, name, x, y, w, to, paint) => (t, k) => {
  const contents = k.at(0, 0, raw(name, t, k, paint), { scale: w * 0.00265 });
  return k.at(x, y, k[type](0, 0, w, w * 0.68, contents, { to: [to[0] - x, to[1] - y] }), {
    scale: 1 + 0.03 * k.swing(t, 2),
  });
};
export const say = (...args) => bubble('speech', ...args);
export const think = (...args) => bubble('thought', ...args);

export function tell(tone, who, what, act = 'talk', extra, kind = 'speech') {
  return scene(
    tone,
    pal(who, 130, 236, act),
    bubble(kind, what, 329, 113, 224, [210, 166]),
    ...(extra ? [item(extra, 340, 260, 131, 'sway')] : [])
  );
}
export const dream = (tone, who, what, act = 'think', extra) =>
  tell(tone, who, what, act, extra, 'thought');
export function point(x, y, angle = -62, size = 120, whose = 'rudek') {
  return (t, k) => {
    const press = 14 * k.beat(t, 0.19, 0.39) + 12 * k.beat(t, 0.42, 0.67);
    const turn = (angle * Math.PI) / 180;
    return k.hand(x + Math.sin(turn) * press, y - Math.cos(turn) * press, size, { whose, angle });
  };
}
export const glint =
  (x, y, r = 17, delay = 0) =>
  (t, k) =>
    k.sparkle(x, y, r * k.beat(k.after(t, delay), 0.18, 0.66));
export const rays =
  (x, y, r, tone = 'gold', count = 9) =>
  (t, k) =>
    k.burst(x, y, r, k.span(t, 0.22, 0.66), { tone, count });
export const arrow =
  (x, y, x2, y2, bend = 0, tone = 'coral', width = 12) =>
  (t, k) =>
    k.arrow(x, y, x2, y2, {
      bend,
      tone,
      width,
      grow: 0.68 + 0.32 * k.hold(t, 0.12, 0.36, 0.72, 0.96),
    });
export const weather =
  (type, count = 30) =>
  (t, k) =>
    k[type](t, { count, ground: 358 });

/** Point to the selected item, while keeping its neighbours for comparison. */
export function choose(tone, names, pick, paints = [], sizes = []) {
  const step = 440 / names.length;
  const at = (i) => 240 + step * (i - (names.length - 1) / 2);
  return scene(
    tone,
    ...names.map((name, i) => {
      const selected = i === pick;
      const size = sizes[i] ?? Math.min(203, step * (selected ? 0.98 : 0.82));
      const base = 274;
      return together(
        shade(at(i), base, step * 0.46),
        item(name, at(i), base - size * 0.42, size, selected ? 'bounce' : 'rest', 0, paints[i])
      );
    }),
    arrow(at(pick), 36, at(pick), 90, 0, 'red', 12)
  );
}

/** The two sides of an addition, a choice, a contrast or a consequence. */
export const pair = (tone, left, link, right, lc, rc) =>
  scene(
    tone,
    shade(109, 285, 94),
    shade(371, 285, 94),
    item(left, 109, 194, 184, 'sway', -5, lc),
    item(right, 371, 194, 184, 'bounce', 4, rc),
    item(link, 240, 160, 79, 'pulse')
  );
export const closeup = (tone, name, move = 'sway', paint, angle = 0) =>
  scene(
    tone,
    shade(240, 306, 162),
    item(name, 240, 177, 279, move, angle, paint),
    glint(102, 99),
    glint(399, 216, 13, 0.31)
  );
