import { playClip } from './clip.web.ts';
import type { Cue } from './sounds.ts';

const cues: Cue[] = ['right', 'wrong', 'finished', 'ring', 'pickup', 'hangup'];
const file = (cue: Cue) => '/concert-cues/' + cue + '.wav';
/** A learner who has gone away for so long does not need the loudspeaker. */
const IDLE = 5 * 60_000;
/** Nobody hears it, but with real silence the browser lets the loudspeaker sleep after a while. */
const HUM = 1e-5;

/**
 * Cues that come together with the finger. A file takes up to 0.7 seconds to be heard, because the
 * loudspeaker has to wake up first. So it stays awake during a lesson, and the cues are in memory.
 */
export function cueSpeaker(browser: Partial<Pick<typeof window, 'AudioContext' | 'fetch'>>) {
  const ready = new Map<Cue, AudioBuffer>();
  let context: AudioContext | undefined;
  let idle: ReturnType<typeof setTimeout> | undefined;

  async function load(cue: Cue, into: AudioContext) {
    try {
      const response = await browser.fetch!(file(cue));
      if (response.ok) ready.set(cue, await into.decodeAudioData(await response.arrayBuffer()));
    } catch {
      // It is played as a file instead.
    }
  }
  /** Has to come from a press at first, or the browser refuses. */
  function wake() {
    if (!browser.AudioContext || !browser.fetch) return;
    if (!context) {
      context = new browser.AudioContext();
      const hum = context.createConstantSource();
      hum.offset.value = HUM;
      hum.connect(context.destination);
      hum.start();
      for (const cue of cues) void load(cue, context);
    }
    if (context.state !== 'running') void context.resume().catch(() => undefined);
    clearTimeout(idle);
    idle = setTimeout(rest, IDLE);
  }
  function rest() {
    clearTimeout(idle);
    if (context?.state === 'running') void context.suspend().catch(() => undefined);
  }
  /** `rate`: faster is higher. */
  function play(cue: Cue, rate: number, ended: () => void) {
    const sound = ready.get(cue);
    const awake = context?.state === 'running';
    wake();
    if (!context || !awake || !sound) return playClip(file(cue), undefined, ended, rate);
    const source = context.createBufferSource();
    source.buffer = sound;
    source.playbackRate.value = rate;
    source.onended = ended;
    source.connect(context.destination);
    source.start();
    return () => {
      source.onended = null;
      source.stop();
    };
  }
  return { wake, rest, play };
}

export const speaker = cueSpeaker(typeof window === 'undefined' ? {} : window);
