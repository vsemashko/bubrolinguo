import { useLayoutEffect, useRef, type RefObject } from 'react';
import type { View } from 'react-native';
import { gentle } from './motion';

/** When the content changes, the box grows to its new height, and what is above it moves up. */
export function useGrowth(box: RefObject<View | null>, content: unknown) {
  const height = useRef<number>(undefined);
  const before = useRef(content);
  useLayoutEffect(() => {
    const el = box.current as unknown as HTMLElement | null;
    if (!el) return;
    const to = el.offsetHeight;
    const from = height.current;
    height.current = to;
    if (before.current === content || from === undefined || from === to) return;
    before.current = content;
    el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 260, easing: gentle });
  });
}
