import { useCallback, useLayoutEffect, useRef } from 'react';
import type { View } from 'react-native';
import { gentle } from './motion';

/**
 * Tiles fly from where they were to where they are now. Every place has a name, `seat` tells in
 * which of them a tile sits, and '' ends the list. The place called "frame" holds all the others.
 */
export function useFlight(seat: (tile: number) => string) {
  const views = useRef(new Map<string, HTMLElement>());
  const last = useRef(new Map<number, { x: number; y: number }>());
  useLayoutEffect(() => {
    const frame = views.current.get('frame')?.getBoundingClientRect();
    if (!frame) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (let tile = 0, name = seat(0); name; name = seat(++tile)) {
      const el = views.current.get(name);
      if (!el) continue;
      // Measured by its parent, because the tile itself may still be in the air.
      const row = (el.offsetParent as HTMLElement).getBoundingClientRect();
      const x = row.x - frame.x + el.offsetLeft;
      const y = row.y - frame.y + el.offsetTop;
      const from = last.current.get(tile);
      last.current.set(tile, { x, y });
      if (still || !from || (Math.abs(from.x - x) < 2 && Math.abs(from.y - y) < 2)) continue;
      el.animate(
        [{ transform: `translate(${from.x - x}px,${from.y - y}px)` }, { transform: 'none' }],
        { duration: 230, easing: gentle }
      );
    }
  });
  return useCallback(
    (place: string) => (view: View | null) => {
      if (view) views.current.set(place, view as unknown as HTMLElement);
      else views.current.delete(place);
    },
    []
  );
}
