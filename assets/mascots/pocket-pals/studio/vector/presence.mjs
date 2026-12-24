// What a character does between its scenes: it breathes, blinks and shifts its
// weight, and while a line is read aloud it speaks. Both loops start and end in
// the shared resting pose, so any scene can follow. Where it looks is up to the
// caller: x and y from -1 to 1, right and down on the screen.
export const loops = { rest: 2600, talk: 2400 };

const wave = (t, a, b) => (t <= a || t >= b ? 0 : Math.sin((Math.PI * (t - a)) / (b - a)) ** 2);
// Syllables of one phrase. Uneven stress keeps the mouth from flapping like a metronome.
const syllables = [0.75, 0.4, 1, 0.35, 0.7, 0.95, 0.3, 0.85, 0.5, 0.3];

/** How far a speaking mouth is open, from 0 to 1. */
export function speech(t) {
  const x = Math.max(0, Math.min(0.99999, t)) * syllables.length;
  const i = Math.floor(x);
  return syllables[i] * Math.sin(Math.PI * (x - i));
}

/** Shared timing. Each rig decides what a nod or a glance looks like on it. */
export function presence(event, t, gaze = { x: 0, y: 0 }) {
  const talk = event === 'talk';
  const on = Math.min(1, t / 0.06, (1 - t) / 0.06);
  return {
    /** The mouth between closed and wide, starting from its resting shape. */
    mouth: (rest, closed, wide) =>
      talk ? rest + Math.max(0, on) * (closed + (wide - closed) * speech(t) - rest) : rest,
    stress: talk
      ? wave(t, 0.12, 0.34) + 0.8 * wave(t, 0.46, 0.66) + 0.6 * wave(t, 0.72, 0.92)
      : 0.35 * wave(t, 0.08, 0.62),
    sway: (talk ? 1 : 0.6) * Math.sin(2 * Math.PI * t),
    hand: talk ? wave(t, 0.06, 0.52) + 0.55 * wave(t, 0.55, 0.96) : 0,
    blink: Math.max(wave(t, 0.37, 0.44), talk ? 0 : wave(t, 0.88, 0.95)),
    glance: gaze.x,
    rise: -gaze.y,
  };
}
export const isPresence = (event) => event in loops;
