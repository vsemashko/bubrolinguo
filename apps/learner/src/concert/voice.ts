import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { createAudioPlayer } from 'expo-audio';
import { clipKey, slowRate } from './voice-profiles';
import { cueInterval, followTrack, trackTimeout, type VoiceTrack } from './voice-track';
import type { Line } from './schema';

export type Listening = {
  /** Keep just the latest take in memory for replay during this exercise. */
  keepTake?: boolean;
  /** One local recording and its original transcript. Discarding the take aborts its analysis. */
  onTake?: (blob: Blob, words: string, signal: AbortSignal) => void;
  /** Silence between sentences before the microphone finishes a longer answer, in ms. */
  pause?: number;
  /** Silence allowed after the transcript so far in a fixed-answer exercise. */
  phrase?: (text: string) => number;
  /** Show the remaining pause once, or clear the indicator with zero. */
  countdown?: (ms: number) => void;
  /** Tells whether what has been heard is a whole answer. Then nobody has to wait for silence. */
  complete?: (text: string) => boolean;
  /** The microphone stays open after a pause, and the learner can go on. */
  stays?: boolean;
  /** What the browser has heard, and what the second listener has. */
  compare?: (browser: string, own: string) => void;
};

/** No voice, no microphone, or a microphone that has heard nothing. */
export type Failure = 'audio' | 'mic' | 'silent';

/** Native uses the exported Polish clips. Keyboard dictation stays in the editable input. */
export function useVoice(
  _onText: (text: string) => void,
  clips: Record<string, string> = {},
  _how?: Listening
) {
  const [error, setError] = useState<Failure | null>(null);
  const [activeLine, setActiveLine] = useState<Line>();
  const active = useRef<(() => void) | null>(null);
  const progress = useRef<number | undefined>(undefined);
  const reached = useCallback(() => progress.current, []);
  const stop = useCallback(() => {
    active.current?.();
    setActiveLine(undefined);
    setError(null);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') stop();
    });
    return () => {
      subscription.remove();
      active.current?.();
    };
  }, [stop]);

  function speak(lines: Line[], slow = false, track?: VoiceTrack) {
    stop();
    function play(index: number, mix?: ReturnType<typeof followTrack>) {
      if (index === lines.length) return setActiveLine(undefined);
      const line = lines[index];
      const clip = mix?.url ?? clips[clipKey(...line)];
      if (!clip) {
        setActiveLine(undefined);
        return setError('audio');
      }
      try {
        const uri = new URL(clip, process.env.EXPO_PUBLIC_MEDIA_BASE_URL).href;
        const player = createAudioPlayer(
          { uri },
          mix ? { updateInterval: cueInterval } : undefined
        );
        let timer = setTimeout(() => finish(true), mix ? trackTimeout : 60000);
        let subscription: ReturnType<typeof player.addListener> | undefined;
        function release() {
          active.current = null;
          progress.current = undefined;
          clearTimeout(timer);
          subscription?.remove();
          player.release();
        }
        function finish(failed: boolean) {
          if (active.current !== release) return;
          release();
          if (!failed) return mix ? setActiveLine(undefined) : play(index + 1);
          if (mix) return play(mix.index);
          setActiveLine(undefined);
          setError('audio');
        }
        active.current = release;
        setActiveLine(line);
        subscription = player.addListener('playbackStatusUpdate', (status) => {
          if (active.current !== release) return;
          if (status.didJustFinish) finish(false);
          else if (status.playbackState === 'failed') finish(true);
          else if (mix) {
            if (mix.sync(status.currentTime)) {
              clearTimeout(timer);
              timer = setTimeout(() => finish(true), trackTimeout);
            }
            progress.current = mix.reached(status);
          }
        });
        if (slow) {
          player.shouldCorrectPitch = true;
          player.setPlaybackRate(slowRate, 'high');
        }
        player.play();
      } catch {
        stop();
        if (mix) return play(mix.index);
        setError('audio');
      }
    }
    play(0, followTrack(lines, slow, track, setActiveLine));
  }

  return {
    speak,
    stop,
    reached,
    listen: (_continuing = false) => {
      stop();
      setError('mic');
    },
    activeActor: activeLine?.[0],
    activeLine,
    speaking: activeLine !== undefined,
    listening: false,
    hearing: '',
    countdown: 0,
    enough: stop,
    prepare: () => undefined,
    canListen: false,
    canRecord: false,
    canAssess: false,
    checking: false,
    reconnect: () => undefined,
    record: (_ready: (audio: Blob, signal: AbortSignal) => void) => setError('mic'),
    canReplay: false,
    replaying: false,
    replay: () => undefined,
    forgetTake: () => undefined,
    canSpeak: Object.keys(clips).length > 0,
    error,
  };
}
