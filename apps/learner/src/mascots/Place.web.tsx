import React, { useEffect, useId, useMemo, useRef } from 'react';
import { places, type Place as Room } from '../../../../assets/mascots/places/index.mjs';
import { redraw } from '../ui/redraw';
import { useTheme } from '../ui/Theme';
import type { MascotId } from './assignment';
import { cast } from './cast';
import { plainRoom } from './plain-room';

/** Curtains, steam and lamps are slow, so half the frames of a character are plenty. */
const GAP = 1000 / 16;

/** The place where a character lives, from edge to edge of its parent. In the dark theme it is evening. */
export function Place({
  id,
  moving,
  blurred,
}: {
  id: MascotId;
  moving: boolean;
  /** Out of focus: something in front of it matters more. */
  blurred?: boolean;
}) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'place-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const night = useTheme().theme === 'dark';
  const room = useMemo((): Room => places[id] ?? plainRoom(cast[id].color), [id]);
  const first = useMemo(() => ({ __html: room.draw(0, scope, { night }) }), [room, scope, night]);
  useEffect(() => {
    if (!moving || !room.ms) return;
    const since = performance.now();
    let drawn = since;
    let request = requestAnimationFrame(function tick(now) {
      if (stage.current && now - drawn >= GAP) {
        const t = ((now - since) % room.ms) / room.ms;
        redraw(stage.current, room.draw(t, scope, { night }));
        drawn = now;
      }
      request = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(request);
  }, [room, scope, night, moving]);
  return (
    <svg
      ref={stage}
      viewBox="0 0 900 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        transition: moving ? 'filter 0.4s ease, transform 0.4s ease' : undefined,
        // Larger than the screen, because a blur is transparent along its edge.
        ...(blurred && { filter: 'blur(14px) saturate(1.5)', transform: 'scale(1.12)' }),
      }}
      dangerouslySetInnerHTML={first}
    />
  );
}
