import { props } from './props.mjs';
import { tick } from './paint.mjs';

/** A set, then its action. p(name,x,y,scale,angle,detail) places a local drawing.
 * u is one held beat, used for a question appearing or an action reaching its goal. */
export function scene(tone, action, still = 0.5, ms = 4400, ground = 278) {
  return {
    ms,
    still,
    draw(t, k) {
      const p = (item, x = 240, y = 180, scale = 1, angle = 0, detail) => {
        const paint = typeof item === 'function' ? item : props[item];
        return k.at(x, y, paint(k, t, detail), { scale, angle });
      };
      return k.backdrop(tone, { ground }) + action(k, t, p, tick(k, t));
    },
  };
}

/** A close view of an object on the table. Parts of it move in its own drawing. */
export function close(tone, item, scale, base, angle = 0, detail) {
  return scene(
    tone,
    (k, t, p) => k.shadow(240, base, 148) + p(item, 240, 178, scale, angle, detail),
    0.47,
    4100,
    base - 37
  );
}

/** A document or device, and a detail or small object associated with it. */
export function detail(
  tone,
  main,
  item,
  { x = 340, y = 216, scale = 1, angle = -7, tilt = 9, size = 1.65 } = {}
) {
  return scene(
    tone,
    (k, t, p, u) =>
      k.shadow(231, 313, 173) +
      p(main, 185, 175, size, angle) +
      k.at(0, 0, p(item, x, y + 30 * (1 - u), scale * (0.78 + 0.22 * u), tilt + 3 * k.swing(t)), {
        opacity: u,
      })
  );
}

/** A companion explains, asks or offers something in a speech bubble. */
export function say(tone, speaker, item, action = 'talk', tilt = 0) {
  return scene(
    tone,
    (k, t, p, u) =>
      k.shadow(140, 310, 105) +
      p(speaker, 137, 196, 1.36, 0, action) +
      k.at(337, 107, k.speech(0, 0, 216, 169, p(item, 0, 0, 0.89, tilt), { to: [-123, 100] }), {
        scale: 0.72 + 0.28 * u,
        opacity: u,
      })
  );
}

/** The return trip is hidden behind the resting objects. */
export function send(
  tone,
  from,
  to,
  item,
  { left = 1.14, right = 1.14, size = 0.67, angle = 0 } = {}
) {
  return scene(
    tone,
    (k, t, p) => {
      const progress = k.ramp(t, 0.16, 0.74);
      const x = k.lerp(119, 363, progress);
      const air = 4 * progress * (1 - progress);
      const lift = k.hold(t, 0.06, 0.2, 0.7, 0.84);
      const land = k.shake(t, 0.72, 0.93, 2);
      return (
        k.shadow(119, 297, 100) +
        k.shadow(361, 297, 100) +
        p(from, 119, 207, left, -3 * k.beat(t, 0.12, 0.33)) +
        p(to, 359, 206, right, 5 * land) +
        k.at(
          x,
          179 - 99 * air,
          k.motion(-58, 0, 44, { angle: 0, opacity: air }) +
            p(item, 0, 0, 1, angle - 15 + progress * 30),
          { scale: size * lift }
        ) +
        k.burst(357, 166, 64, k.span(t, 0.71, 0.89), { tone: 'gold' })
      );
    },
    0.45,
    4600,
    265
  );
}
