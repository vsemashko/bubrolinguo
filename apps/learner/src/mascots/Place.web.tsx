import React, { useEffect, useId, useMemo, useRef } from 'react';
import { canvas, places, type Place as Room } from '../../../../assets/mascots/places/index.mjs';
import { redraw } from '../ui/redraw';
import { useTheme } from '../ui/Theme';
import { placeColor } from './place-color';
import { plainRoom } from './plain-room';
import type { PlaceId } from './sets';

/** Curtains, steam and lamps are slow, so half the frames of a character are plenty. */
const GAP = 1000 / 16;
/** The lower part of a room that has no wide drawing. */
const LOW = '0 425 900 412';

/** The place where a character lives, or where a story happens, from edge to edge of its parent. In the dark theme it is evening. */
export function Place({
  id,
  moving,
  wide,
  dark,
  blurred,
}: {
  id: PlaceId;
  moving: boolean;
  /** For a stage that is much wider than high. */
  wide?: boolean;
  /** It is evening there whatever the theme. */
  dark?: boolean;
  /** Out of focus: something in front of it matters more. */
  blurred?: boolean;
}) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'place-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const evening = useTheme().theme === 'dark';
  const night = evening || !!dark;
  const room = useMemo((): Room => places[id] ?? plainRoom(placeColor(id)), [id]);
  const broad = !!wide && !!room.wide;
  const first = useMemo(
    () => ({ __html: room.draw(0, scope, { night, wide: broad }) }),
    [room, scope, night, broad]
  );
  useEffect(() => {
    if (!moving || !room.ms) return;
    const since = performance.now();
    let drawn = since;
    let request = requestAnimationFrame(function tick(now) {
      if (stage.current && now - drawn >= GAP) {
        const t = ((now - since) % room.ms) / room.ms;
        redraw(stage.current, room.draw(t, scope, { night, wide: broad }));
        drawn = now;
      }
      request = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(request);
  }, [room, scope, night, broad, moving]);
  return (
    <svg
      ref={stage}
      viewBox={broad ? canvas.wide : wide ? LOW : canvas.square}
      preserveAspectRatio={wide ? 'xMidYMax slice' : 'xMidYMid slice'}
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
