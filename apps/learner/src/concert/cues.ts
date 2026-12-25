import { playClip } from './clip';
import type { Cue } from './sounds';

/** Phones play their cues as files. */
export const speaker = {
  wake: () => undefined,
  rest: () => undefined,
  play: (cue: Cue, rate: number, ended: () => void) =>
    playClip('/concert-cues/' + cue + '.wav', undefined, ended, rate),
};
