export type Cue = 'right' | 'wrong' | 'finished' | 'ring' | 'pickup' | 'hangup';
/** `step` is a place on the scale: every right answer in a row sounds a tone higher. */
export type Clip = { word: string } | { cue: Cue; step?: number };
type Active = { clip: Clip; stop?: () => void };
type Play = (clip: Clip, ended: () => void) => () => void;

const scale = [0, 2, 4, 5, 7, 9, 11, 12];
/** How much faster a sound is played to stand on this step of a major scale. */
export const pitch = (step = 0) => 2 ** (scale[Math.min(step, scale.length - 1)] / 12);

/** Keep feedback in order across tasks. Rapid taps replace stale pronunciations. */
export function lessonSounds(play: Play) {
  let queue: Clip[] = [];
  let active: Active | undefined;
  let busy = false;

  function stop() {
    const current = active;
    active = undefined;
    current?.stop?.();
  }
  function next() {
    if (busy || active) return;
    const clip = queue.shift();
    if (!clip) return;
    const current: Active = { clip };
    active = current;
    current.stop = play(clip, () => {
      if (active !== current) return;
      active = undefined;
      next();
    });
  }
  function clear() {
    queue = [];
    stop();
  }
  return {
    word(word: string) {
      queue = queue.filter((c) => 'cue' in c);
      if (active && 'word' in active.clip) stop();
      queue.push({ word });
      next();
    },
    /** `run`: how many answers in a row have been right, this one included. */
    cue(cue: Cue, run = 1) {
      queue.push(run > 1 ? { cue, step: run - 1 } : { cue });
      next();
    },
    // The character and microphone have priority over both kinds of short clip.
    setBusy(value: boolean) {
      busy = value;
      if (busy) stop();
      else next();
    },
    clear,
  };
}
