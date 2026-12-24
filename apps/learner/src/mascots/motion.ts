import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';
import type { MascotId } from './assignment';
import type { Act } from './cast';
import type { Gaze } from './show';

export type Eyes = { current: Gaze };

export type ArtworkProps = {
  id: MascotId;
  reaction: Act;
  take: number;
  size: number;
  reduced: boolean | undefined;
  /** The character's own eyes. They keep their place from one scene to the next. */
  eyes?: Eyes;
  /** How many scenes it has played, so that its look wanders on. */
  turn: number;
  /** The scene has been played to its end. */
  onEnd?: () => void;
};

/** Leave motion off until the platform answers, and prefer live updates over a stale read. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState<boolean>();
  useEffect(() => {
    let pending = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (value) => {
      pending = false;
      setReduced(value);
    });
    AccessibilityInfo.isReduceMotionEnabled().then(
      (value) => {
        if (pending) setReduced(value);
      },
      () => {
        if (pending) setReduced(true);
      }
    );
    return () => {
      pending = false;
      subscription?.remove();
    };
  }, []);
  return reduced;
}

/** Play once in elapsed time, and settle immediately if the learner leaves the app. */
export function usePlayback(
  durationMs: number,
  enabled: boolean,
  draw: (phase: number) => void,
  onEnd?: () => void,
  /** Quiet scenes need fewer frames, and run for as long as the screen is open. */
  gapMs = 0
) {
  const ended = useRef(onEnd);
  useEffect(() => {
    ended.current = onEnd;
  });
  // Before the first paint, so a scene takes over exactly where the last one stopped.
  useLayoutEffect(() => {
    if (!enabled) return;
    let request = 0;
    let started = false;
    function start() {
      started = true;
      const startTime = performance.now();
      let drawn = -Infinity;
      const tick = () => {
        const now = performance.now();
        const phase = Math.min(1, (now - startTime) / durationMs);
        if (phase === 1 || now - drawn >= gapMs) {
          draw(phase);
          drawn = now;
        }
        if (phase < 1) request = requestAnimationFrame(tick);
        else ended.current?.();
      };
      tick();
    }
    if (AppState.currentState === 'active') start();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        if (!started) start();
      } else if (started) {
        cancelAnimationFrame(request);
        draw(1);
        ended.current?.();
      }
    });
    return () => {
      cancelAnimationFrame(request);
      subscription?.remove();
    };
  }, [durationMs, enabled, draw, gapMs]);
}
