import React, { useCallback, useId, useRef } from 'react';
import {
  castMembers,
  pose,
  stillPhase,
} from '../../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { durations } from './cast';
import { type ArtworkProps, usePlayback } from './motion';
import { gazeAt, type Gaze } from './show';
import { lastSpot } from './spot';

const quiet = 1000 / 30;

/** Only the local, authored vector drawings produce markup. No lesson text enters this SVG. */
export function Artwork({ id, reaction, take, reduced, size, eyes, turn, onEnd }: ArtworkProps) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'mascot-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const member = castMembers.find((item) => item.id === id);
  const at = useCallback(
    (t: number, gaze?: Gaze) =>
      member ? pose(member, reaction, t, { scope, take: take + 1, shadow: false, gaze }) : '',
    [member, reaction, scope, take]
  );
  const present = reaction === 'rest' || reaction === 'talk';
  const seen = useRef<{ at: number; box: DOMRect }>(undefined);
  // Frames go straight to the drawing. React only sets the first one.
  const draw = useCallback(
    (t: number) => {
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
      svg.innerHTML = at(t, look);
    },
    [at, eyes, present, turn]
  );
  usePlayback(durations[reaction], !!member && reduced === false, draw, onEnd, present ? quiet : 0);
  if (!member) return null;
  const still = present ? 0 : stillPhase(member, reaction);
  return (
    <svg
      ref={stage}
      width={size}
      height={size}
      viewBox="0 0 500 540"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
      dangerouslySetInnerHTML={{ __html: at(reduced ? still : 0) }}
    />
  );
}
