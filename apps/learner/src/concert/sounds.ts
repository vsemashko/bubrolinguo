export type Cue = 'right' | 'wrong' | 'finished';
export type Clip = { word: string } | { cue: Cue };
type Active = { clip: Clip; stop?: () => void };
type Play = (clip: Clip, ended: () => void) => () => void;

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
    cue(cue: Cue) {
      queue.push({ cue });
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
