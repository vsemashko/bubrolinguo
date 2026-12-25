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
  /** Without it the figure is as high as its parent. */
  size?: number;
  reduced: boolean | undefined;
  /** The character's own eyes. They keep their place from one scene to the next. */
  eyes?: Eyes;
  /** How many scenes it has played, so that its look wanders on. */
  turn: number;
  /** Where a scene stops, from 0 to 1. */
  until?: number;
  /** An act that goes on from another pose of the same kind, and does not begin at rest. */
  deep?: boolean;
  /** Whether an act that goes round has to go on. `since` is when it began. */
  stays?: (rounds: number, since: number) => boolean;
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

/** How long a character takes to pick up its prop, and to put it away. */
const SLIP = 420;

/**
 * An act that goes round until it is no longer needed. It slips in from the resting pose and back
 * into it, then breathes until the round is over, so the next scene starts without a jump.
 */
export function useRounds(
  roundMs: number,
  enabled: boolean,
  draw: (phase: number, on: number) => void,
  stays: ((rounds: number, since: number) => boolean) | undefined,
  onEnd?: () => void,
  gapMs = 0,
  /** It is in the middle of the act from the first frame. */
  deep = false
) {
  const latest = useRef({ stays, onEnd });
  useEffect(() => {
    latest.current = { stays, onEnd };
  });
  useLayoutEffect(() => {
    if (!enabled) return;
    let request = 0;
    let started = false;
    function start() {
      started = true;
      const since = performance.now();
      let last = since;
      let drawn = -Infinity;
      let on = deep ? 1 : 0;
      let leaving = false;
      const tick = () => {
        const now = performance.now();
        const rounds = (now - since) / roundMs;
        leaving ||= latest.current.stays?.(rounds, since) === false;
        const before = Math.floor((last - since) / roundMs);
        on = Math.max(0, Math.min(1, on + ((leaving ? -1 : 1) * (now - last)) / SLIP));
        last = now;
        if (leaving && !on && Math.floor(rounds) > before) return latest.current.onEnd?.();
        if (now - drawn >= gapMs) {
          draw(rounds % 1, on * on * (3 - 2 * on));
          drawn = now;
        }
        request = requestAnimationFrame(tick);
      };
      tick();
    }
    if (AppState.currentState === 'active') start();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        if (!started) start();
      } else if (started) {
        cancelAnimationFrame(request);
        draw(0, 0);
        latest.current.onEnd?.();
      }
    });
    return () => {
      cancelAnimationFrame(request);
      subscription?.remove();
    };
  }, [roundMs, enabled, draw, gapMs, deep]);
}

/** Play once in elapsed time, and settle immediately if the learner leaves the app. */
export function usePlayback(
  durationMs: number,
  enabled: boolean,
  draw: (phase: number) => void,
  onEnd?: () => void,
  /** Quiet scenes need fewer frames, and run for as long as the screen is open. */
  gapMs = 0,
  until = 1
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
        const phase = Math.min(until, (now - startTime) / durationMs);
        if (phase === until || now - drawn >= gapMs) {
          draw(phase);
          drawn = now;
        }
        if (phase < until) request = requestAnimationFrame(tick);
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
        draw(until);
        ended.current?.();
      }
    });
    return () => {
      cancelAnimationFrame(request);
      subscription?.remove();
    };
  }, [durationMs, enabled, draw, gapMs, until]);
}
