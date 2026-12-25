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

// What a character does while the learner works on an exercise, in milliseconds a round. The phase
// goes round from 0 to 1 and has to close: the last frame is the first one again. `on` says how
// deep the character is in it. At 0 it is exactly the resting pose of the same phase, at 1 it is
// busy with its prop. So an act lasts as long as the learner needs and can leave at any moment.
export const doings = {
  /** Reads: a sentence or a dialogue is on the screen. */
  read: 4800,
  /** Headphones on, moves to the sound: a recording, a dictation, radio. */
  listen: 3200,
  /** Puts word blocks in a row: an answer made of tiles. */
  build: 4000,
  /** Brings two puzzle pieces together: pairs. */
  match: 3600,
  /** Notebook and pencil: an answer in the learner's own words. */
  write: 3600,
  /** Holds a microphone out to the learner: say it aloud. */
  mic: 3200,
  /** Leans in and nods: the learner is speaking right now. */
  hear: 2800,
  /** Finger at the chin, a thought in the air: the answer is being checked. */
  think: 3200,
  /** Turns a word card over: recall from memory. */
  card: 3600,
  /** Thumbs on a phone: a chat. */
  chat: 3200,
  /** A magnifying glass: looks for mistakes. */
  search: 4400,
  /** Has dozed off: nothing has happened for a long time. */
  doze: 5200,
};
export const isDoing = (event) => event in doings;

// How a character feels after an answer, until the learner goes on. It follows the scenes "correct"
// and "try_again" and is played like the acts above: rounds without a seam, and `on` for its depth.
export const moods = { glad: 3000, sorry: 3600 };
export const isMood = (event) => event in moods;

/** A sway with n whole swings a round, so the round closes. */
export const swing = (t, n = 1, shift = 0) => Math.sin(2 * Math.PI * (n * t + shift));
/** One soft beat inside a round: 0 outside a…b, 1 in the middle. */
export const beat = wave;
/** Rises from a to b, stays, and falls from c to d. */
export function held(t, a, b, c, d) {
  const ease = (x) => {
    const u = Math.max(0, Math.min(1, x));
    return u * u * (3 - 2 * u);
  };
  return ease((t - a) / (b - a)) * (1 - ease((t - c) / (d - c)));
}
