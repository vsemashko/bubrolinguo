import type { Line } from './schema.ts';

/** One recording, with a cue in milliseconds for the start of each turn. */
export type VoiceTrack = { url: string; starts: number[] };

/** Short interruptions can pass between the player's default progress events. */
export const cueInterval = 75;
/** A missing local recording can stall without reporting an error. */
export const trackTimeout = 8000;

export function followTrack(
  lines: Line[],
  slow: boolean,
  track: VoiceTrack | undefined,
  change: (line: Line) => void
) {
  if (slow || !lines.length || !track) return;
  const { url, starts } = track;
  if (
    typeof url !== 'string' ||
    !/^\/radio-audio\/[\w.-]+\.m4a$/.test(url) ||
    !Array.isArray(starts) ||
    starts.length !== lines.length ||
    starts[0] !== 0 ||
    !lines.every((_, i) => Number.isSafeInteger(starts[i]) && (!i || starts[i] > starts[i - 1]))
  )
    return;

  let index = 0;
  let time = 0;
  return {
    url,
    get index() {
      return index;
    },
    /** Both players report seconds. Only movement of the media clock counts as progress. */
    sync(seconds: number) {
      if (!Number.isFinite(seconds) || seconds === time) return false;
      time = seconds;
      const next = starts.findLastIndex((start) => start / 1000 <= seconds);
      if (next >= 0 && next !== index) {
        index = next;
        change(lines[index]);
      }
      return true;
    },
    reached({ currentTime, duration }: { currentTime: number; duration: number }) {
      const start = starts[index];
      const end = starts[index + 1] ?? duration * 1000;
      if (!Number.isFinite(currentTime) || !Number.isFinite(end) || end <= start) return;
      const fraction = (Math.round(currentTime * 1000) - start) / (end - start);
      return lines[index][1].length * Math.max(0, Math.min(1, fraction));
    },
  };
}
