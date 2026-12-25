import React, { useCallback, useId, useLayoutEffect, useRef } from 'react';
import {
  castMembers,
  pose,
  stillPhase,
} from '../../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { redraw } from '../ui/redraw';
import { durations } from './cast';
import { type ArtworkProps, usePlayback, useRounds } from './motion';
import { gazeAt, isDoing, type Gaze } from './show';
import { lastSpot } from './spot';

const quiet = 1000 / 30;
/** The moment of an act that shows best what it is, for people who switch motion off. */
const telling = 0.4;
const sigh = [{ transform: 'scale(1.015, 0.965)' }, { transform: 'none' }];

/** Only the local, authored vector drawings produce markup. No lesson text enters this SVG. */
export function Artwork({
  id,
  reaction,
  take,
  reduced,
  size,
  eyes,
  turn,
  until,
  deep,
  stays,
  onEnd,
}: ArtworkProps) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'mascot-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const member = castMembers.find((item) => item.id === id);
  const at = useCallback(
    (t: number, gaze?: Gaze, on = 1) =>
      member ? pose(member, reaction, t, { scope, take: take + 1, shadow: true, gaze, on }) : '',
    [member, reaction, scope, take]
  );
  const busy = isDoing(reaction);
  const present = busy || reaction === 'rest' || reaction === 'talk';
  const seen = useRef<{ at: number; box: DOMRect }>(undefined);
  // Frames go straight to the drawing. React only sets the first one.
  const draw = useCallback(
    (t: number, on?: number) => {
      const svg = stage.current;
      if (!svg) return;
      const look = eyes?.current;
      if (look) {
        const spot = lastSpot();
        if (spot && spot.at !== seen.current?.at)
          seen.current = { at: spot.at, box: svg.getBoundingClientRect() };
        const goal = present
          ? gazeAt(turn, performance.now(), spot, seen.current?.box)
          : { x: 0, y: 0 };
        look.x += (goal.x - look.x) * 0.16;
        look.y += (goal.y - look.y) * 0.16;
      }
      redraw(svg, at(t, look, on));
    },
    [at, eyes, present, turn]
  );
  const moving = !!member && reduced === false;
  usePlayback(durations[reaction], moving && !busy, draw, onEnd, present ? quiet : 0, until);
  useRounds(durations[reaction], moving && busy, draw, stays, onEnd, quiet, deep);
  // The cut from one sad pose to another is hidden in a small sigh.
  useLayoutEffect(() => {
    if (moving && deep) stage.current?.animate(sigh, { duration: 260, easing: 'ease-out' });
  }, [moving, deep]);
  if (!member) return null;
  const still = busy ? telling : present ? 0 : stillPhase(member, reaction);
  return (
    <svg
      ref={stage}
      width={size ?? '100%'}
      height={size ?? '100%'}
      viewBox="0 0 500 540"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', transformOrigin: '50% 100%' }}
      dangerouslySetInnerHTML={{
        __html: at(reduced ? still : 0, undefined, reduced || deep ? 1 : 0),
      }}
    />
  );
}
