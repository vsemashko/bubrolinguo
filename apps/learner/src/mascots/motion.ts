import { useEffect, useState } from 'react';
import { AccessibilityInfo, AppState } from 'react-native';
import type { MascotId } from './assignment';
import type { Reaction } from './cast';

export type ArtworkProps = {
  id: MascotId;
  reaction: Reaction;
  take: number;
  size: number;
  reduced: boolean | undefined;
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
export function usePlayback(durationMs: number, enabled: boolean, draw: (phase: number) => void) {
  useEffect(() => {
    if (!enabled) return;
    let request = 0;
    let started = false;
    function start() {
      started = true;
      const startTime = performance.now();
      const tick = () => {
        const phase = Math.min(1, (performance.now() - startTime) / durationMs);
        draw(phase);
        if (phase < 1) request = requestAnimationFrame(tick);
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
      }
    });
    return () => {
      cancelAnimationFrame(request);
      subscription?.remove();
    };
  }, [durationMs, enabled, draw]);
}
