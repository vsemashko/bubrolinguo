import { ball, both, box, cream, each, rect } from './brush.mjs';
import { person, pet } from './cast.mjs';
import { item, raw } from './stage.mjs';

/** A counter cuts off the seated person's legs. Its back edge is y, the working surface y+24. */
export const counter =
  (y = 246, color = 'wood') =>
  (_t, k) =>
    rect(k, 240, y + 70, 500, 140, 4, color) +
    rect(k, 240, y + 29, 500, 58, 4, '#ffd7a3') +
    k.line(k.d`M-12 ${y + 59}H492`, '#9b532f', 5, 0.58) +
    k.line(k.d`M0 ${y + 5}H475`, cream, 4, 0.72);

/** The arm lifts from outside the stage. Its grip follows the lower edge of the object. */
export const offer =
  (name, x, y, w, side = -1, whose = 'rudek', distance = 123, angle = 0) =>
  (t, k) => {
    const give = k.hold(t, 0.09, 0.43, 0.69, 0.97);
    const a = x + side * distance * (1 - give);
    const b = y + 51 * (1 - give) - 15 * k.beat(t, 0.16, 0.51);
    return (
      item(name, a, b, w, 'rest', angle)(t, k) +
      k.hand(a + side * w * 0.32, b + w * 0.2, 110, {
        whose,
        pose: 'grab',
        angle: -58 * side,
        flip: side < 0,
      })
    );
  };

/** A gentle breathing fold, with the head on the pillow and legs tucked under a duvet. */
export function nap(who, x, y, w, tone = 'teal', mood = 'sleep') {
  return (t, k) => {
    const sleep = who === 'cat' ? pet(k, t, 'cat', mood) : person(k, t, who, mood);
    const blanket = 'M-11 38Q21 13 83 36Q105 46 95 89L-10 89Q-21 77-11 38Z';
    return (
      k.shadow(x, y + w * 0.42, w * 0.59) +
      k.at(
        x,
        y,
        box(k, -2, 49, 222, 73, 17, 'paper', 5) +
          box(k, 0, 81, 232, 18, 4, 'wood', 4) +
          box(k, -106, 30, 18, 128, 8, 'wood') +
          box(k, 108, 58, 18, 73, 8, 'wood') +
          k.at(-64, 16, raw('pillow', t, k), { angle: -9, scale: 0.54 }) +
          k.clip('M-100-100H90V31H-100Z', k.at(-41, 15, sleep, { angle: -54, scale: 0.69 })) +
          k.at(
            -6,
            0,
            k.solid(blanket, tone, 6) +
              k.line('M-3 40Q-11 66-2 82', cream, 8) +
              each(3, (i) => k.sparkle(18 + 25 * i, 56 + 7 * (i % 2), 7)),
            { sy: 1 + 0.018 * k.swing(t, 2) }
          ) +
          (mood === 'sleep' ? k.zzz(-36, -30, t, { size: 17, side: 1 }) : ''),
        { scale: w / 230 }
      )
    );
  };
}

/** A pen strokes an informal signature. The point and the newest segment share the same coordinates. */
export function writing(x, y, w, whose = 'profesor') {
  return (t, k) => {
    const f = k.hold(t, 0.08, 0.56, 0.71, 0.97);
    const step = (u) => [
      x + u * w + 5 * k.swing(u, 6),
      y + 9 * k.swing(u, 6, 0.22) + 3 * k.swing(u, 3),
    ];
    const ink = each(61, (i) => {
      const [a, b] = step((f * i) / 60);
      return k.d`${i ? 'L' : 'M'}${a} ${b}`;
    });
    const [a, b] = step(f);
    const lift = k.hold(t, 0.57, 0.71, 0.85, 0.98);
    const dx = a - 36 * lift,
      dy = b - 47 * lift;
    return (
      k.line(ink, '#315dba', 6, k.hold(t, 0.08, 0.11, 0.73, 0.85)) +
      item('pen', dx + 49, dy - 63, 164)(t, k) +
      k.hand(dx + 55, dy - 57, 96, { whose, pose: 'grab', angle: -57 })
    );
  };
}

/** The two scissor blades turn about a shared brass rivet. */
export const snip = (x, y, angle, size) => (t, k) => {
  const cut = k.beat(t, 0.16, 0.51);
  return k.at(
    x,
    y,
    both((s) =>
      k.at(
        0,
        0,
        k.solid('M-8 9Q-14-77-3-99Q6-82 7 11L17 39H6Z', 'steel', 3) +
          k.line(k.disc(12, 56, 22), s < 0 ? 'red' : 'blue', 13),
        { sx: s, angle: -s * (23 - 16 * cut) }
      )
    ) + ball(k, 0, 0, 10, 'gold'),
    { angle, scale: size / 200 }
  );
};

/** The nail sinks with each blow. The hammer turns about the wrist. */
export function nail(x, y) {
  return (t, k) => {
    const strike = k.beat(t, 0.05, 0.27) + k.beat(t, 0.31, 0.53);
    const drop = 11 * (k.ramp(t, 0.15, 0.23) + k.ramp(t, 0.41, 0.5)) * (1 - k.ramp(t, 0.82, 1));
    const hit = k.after(t, t < 0.4 ? 0.16 : 0.42);
    return (
      k.line(k.d`M${x} ${y}v${drop - 33}`, 'navy', 9) +
      k.line(k.d`M${x - 13} ${y + drop - 33}h26`, 'steel', 9) +
      k.at(x + 79, y - 107 + drop, k.at(0, -33, raw('hammer', t, k), { angle: -27, scale: 0.89 }), {
        angle: -15 - 75 * strike,
      }) +
      k.hand(x + 79, y - 103 + drop, 98, { pose: 'grab', angle: -58, whose: 'teodor' }) +
      k.burst(x, y + drop - 33, 37, k.span(hit, 0, 0.18), { count: 5, from: -0.25, to: 0.25 })
    );
  };
}
