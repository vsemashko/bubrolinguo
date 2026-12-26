import mix from '../../public/radio-audio/tracks.json' with { type: 'json' };
import type { VoiceTrack } from './voice-track.ts';

/** Only the full-speed performance uses a mix. The line recordings are independent. */
export const tracks: Readonly<
  Record<string, (VoiceTrack & { ms: number; effects: boolean }) | undefined>
> = mix;
