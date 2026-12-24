import React, { useId, useState } from 'react';
import {
  castMembers,
  pose,
  stillPhase,
} from '../../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { durations } from './cast';
import { type ArtworkProps, usePlayback } from './motion';

/** Only the local, authored vector drawings produce markup. No lesson text enters this SVG. */
export function Artwork({ id, reaction, take, reduced, size }: ArtworkProps) {
  const [phase, setPhase] = useState(0);
  const scope = 'mascot-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const member = castMembers.find((item) => item.id === id);
  usePlayback(durations[reaction], !!member && reduced === false, setPhase);
  if (!member) return null;
  const t = reduced ? stillPhase(member, reaction) : phase;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 540"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
      dangerouslySetInnerHTML={{
        __html: pose(member, reaction, t, { scope, take: take + 1, shadow: false }),
      }}
    />
  );
}
