import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { createAudioPlayer } from 'expo-audio';
import { clipKey, slowRate } from './voice-profiles';
import type { Line } from './schema';

export type Listening = {
  /** Keep just the latest take in memory for replay during this exercise. */
  keepTake?: boolean;
  /** One local recording and its original transcript. Discarding the take aborts its analysis. */
  onTake?: (blob: Blob, words: string, signal: AbortSignal) => void;
  /** Silence between sentences before the microphone finishes a longer answer, in ms. */
  pause?: number;
  /** Tells whether what has been heard is a whole answer. Then nobody has to wait for silence. */
  complete?: (text: string) => boolean;
  /** The microphone stays open after a pause, and the learner can go on. */
  stays?: boolean;
  /** What the browser has heard, and what the second listener has. */
  compare?: (browser: string, own: string) => void;
};

/** No voice, no microphone, or a microphone that has heard nothing. */
export type Failure = 'audio' | 'mic' | 'silent';

/** Recordings on a phone do not say how far they are. */
const reached = (): number | undefined => undefined;

/** Native uses the exported Polish clips. Keyboard dictation stays in the editable input. */
export function useVoice(
  _onText: (text: string) => void,
  clips: Record<string, string> = {},
  _how?: Listening
) {
  const [error, setError] = useState<Failure | null>(null);
  const [activeLine, setActiveLine] = useState<Line>();
  const active = useRef<(() => void) | null>(null);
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

  function speak(lines: Line[], slow = false) {
    stop();
    function play(index: number) {
      if (index === lines.length) return setActiveLine(undefined);
      const line = lines[index];
      const clip = clips[clipKey(...line)];
      if (!clip) {
        setActiveLine(undefined);
        return setError('audio');
      }
      try {
        const uri = new URL(clip, process.env.EXPO_PUBLIC_MEDIA_BASE_URL).href;
        const player = createAudioPlayer({ uri });
        const timer = setTimeout(() => finish(true), 60000);
        let subscription: ReturnType<typeof player.addListener> | undefined;
        function release() {
          active.current = null;
          clearTimeout(timer);
          subscription?.remove();
          player.release();
        }
        function finish(failed: boolean) {
          if (active.current !== release) return;
          release();
          if (!failed) return play(index + 1);
          setActiveLine(undefined);
          setError('audio');
        }
        active.current = release;
        setActiveLine(line);
        subscription = player.addListener('playbackStatusUpdate', (status) => {
          if (status.didJustFinish) finish(false);
          else if (status.playbackState === 'failed') finish(true);
        });
        if (slow) {
          player.shouldCorrectPitch = true;
          player.setPlaybackRate(slowRate, 'high');
        }
        player.play();
      } catch {
        stop();
        setError('audio');
      }
    }
    play(0);
  }

  return {
    speak,
    stop,
    reached,
    listen: () => {
      stop();
      setError('mic');
    },
    activeActor: activeLine?.[0],
    activeLine,
    speaking: activeLine !== undefined,
    listening: false,
    hearing: '',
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
