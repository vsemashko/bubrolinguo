export type Cue = 'right' | 'wrong' | 'finished' | 'ring' | 'pickup' | 'hangup';
/** `step` is a place on the scale: every right answer in a row sounds a tone higher. */
export type Clip = { word: string } | { cue: Cue; step?: number };
type Active = { stop?: () => void };
type Play = (clip: Clip, ended: () => void) => () => void;

const scale = [0, 2, 4, 5, 7, 9, 11, 12];
/** How much faster a sound is played to stand on this step of a major scale. */
export const pitch = (step = 0) => 2 ** (scale[Math.min(step, scale.length - 1)] / 12);

/**
 * A verdict belongs to the finger, so it sounds at once, whoever is speaking. A word waits for the
 * character and for the verdict, and only the last one of several taps is said.
 */
export function lessonSounds(play: Play) {
  const cues = new Set<Active>();
  let word: Active | undefined;
  let waiting: string | undefined;
  let busy = false;

  function hush() {
    const current = word;
    word = undefined;
    current?.stop?.();
  }
  function say() {
    if (waiting === undefined || busy || cues.size) return;
    hush();
    const clip = { word: waiting };
    waiting = undefined;
    const current: Active = {};
    word = current;
    current.stop = play(clip, () => {
      if (word === current) word = undefined;
    });
  }
  return {
    word(text: string) {
      waiting = text;
      say();
    },
    /** `run`: how many answers in a row have been right, this one included. */
    cue(cue: Cue, run = 1) {
      const current: Active = {};
      cues.add(current);
      current.stop = play(run > 1 ? { cue, step: run - 1 } : { cue }, () => {
        if (cues.delete(current)) say();
      });
    },
    // The character and the microphone have priority over words.
    setBusy(value: boolean) {
      busy = value;
      if (busy) hush();
      else say();
    },
    clear() {
      waiting = undefined;
      hush();
      const sounding = [...cues];
      cues.clear();
      for (const { stop } of sounding) stop?.();
    },
  };
}
