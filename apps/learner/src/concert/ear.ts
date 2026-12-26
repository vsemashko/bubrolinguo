/** What the microphone notices: a pause after speech, nobody speaking at all, or no permission. */
export type Notice = 'pause' | 'silence' | 'refused';
/** A phrase may need a different pause after each word. Zero elapsed means speech resumed. */
export type Pause = number | ((elapsed: number) => number);
/** A second listener, on the computer of the learner. It understands more than a browser does. */
export type Ear = {
  /** Starts to record. */
  open: (
    tell: (notice: Notice) => void,
    pause?: Pause
  ) => {
    /** Use the browser's speech events if the recorder has no level meter. */
    metered?: boolean;
    /** A last pass closes the microphone before waiting for a transcript. */
    text: (final?: boolean) => Promise<string>;
    /** The same recording can be heard once the last piece has arrived. */
    take?: () => Promise<Blob | undefined>;
    /** Closes the microphone and forgets the recording. */
    drop: () => void;
  };
};

/** Whoever looks for a word in a foreign language is silent for longer than a browser waits. */
export const PAUSE = 1400;
export const SILENCE = 8000;
/** Stands for the words while the second listener is at work and the browser has heard nothing. */
export const THINKING = '…';
/** A voice is so much louder than the room, and never quieter than this. */
const [OVER, LEAST] = [2.5, 0.006];

/** Follows the loudness of a room, from 0 to 1, and notices pauses. */
export function pauses(pause: Pause = PAUSE) {
  let room: number | undefined;
  let started: number | undefined;
  let last: number | undefined;
  let told = false;
  return (level: number, at: number): Notice | undefined => {
    started ??= at;
    // The room gets louder slowly and quieter at once, so a voice does not count as the room.
    room = room === undefined || level < room ? level : room + (level - room) * 0.002;
    if (level > Math.max(LEAST, room * OVER)) {
      if (typeof pause === 'function') pause(0);
      last = at;
      told = false;
      return undefined;
    }
    if (told) return undefined;
    const since = at - (last ?? started);
    const limit = last === undefined ? SILENCE : typeof pause === 'number' ? pause : pause(since);
    if (since < limit) return undefined;
    told = true;
    return last === undefined ? 'silence' : 'pause';
  };
}
