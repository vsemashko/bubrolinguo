import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Measure, Scroller, Target, Where } from './scrolling';

const dom = (target: Target) => target.current as unknown as HTMLElement | null;
const boxOf = (scroller: Scroller) =>
  scroller.current?.getScrollableNode() as HTMLElement | undefined;

/** Lessons take the place of the page, so this is remembered outside of it. */
let kept: { y: number; mark: unknown } | undefined;

export function useOpening(scroller: Scroller, where: Where, mark: unknown) {
  const place = useRef(where);
  useEffect(() => {
    place.current = where;
  });
  const show = useRef((smooth: boolean, opens = false) => {
    const box = boxOf(scroller);
    if (!box) return;
    const top = box.getBoundingClientRect().top - box.scrollTop;
    const at: Measure = (target) => {
      const rect = dom(target)?.getBoundingClientRect();
      return rect && { y: rect.top - top, height: rect.height };
    };
    const y = place.current(at, box.clientHeight, opens);
    scroller.current?.scrollTo({ y, animated: smooth });
  });
  const [again] = useState(() => (kept?.mark === mark ? kept : undefined));
  // Before the first picture, so nobody sees the page jump.
  useLayoutEffect(() => {
    const box = boxOf(scroller);
    if (box && again) box.scrollTop = again.y;
    else show.current(false, true);
    kept = undefined;
  }, [scroller, again]);
  return {
    again: !!again,
    show: (smooth: boolean) => show.current(smooth),
    keep: () => {
      kept = { y: boxOf(scroller)?.scrollTop ?? 0, mark };
    },
  };
}

export function useAway(target: Target) {
  const [away, setAway] = useState(false);
  useEffect(() => {
    const node = dom(target);
    if (!node) return;
    const watch = new IntersectionObserver(([{ isIntersecting }]) => setAway(!isIntersecting));
    watch.observe(node);
    return () => watch.disconnect();
  }, [target]);
  return away;
}

export function useGone(target: Target, scroller: Scroller, rest: number) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const node = dom(target);
    if (!node) return;
    // The page may jump over it. Everything below counts as seen, so the browser notices that too.
    const watch = new IntersectionObserver(([{ isIntersecting }]) => setGone(!isIntersecting), {
      root: boxOf(scroller),
      rootMargin: `${-rest}px 0px 999999px 0px`,
    });
    watch.observe(node);
    return () => watch.disconnect();
  }, [target, scroller, rest]);
  return gone;
}

export function useSide(target: Target, shown: unknown, scroller: Scroller) {
  const [side, setSide] = useState<'up' | 'down'>();
  useEffect(() => {
    const node = dom(target);
    const box = boxOf(scroller);
    if (!node || !box) return;
    let y = 0;
    const look = () => {
      const pages = (y - box.scrollTop) / box.clientHeight;
      setSide(pages < -0.7 ? 'up' : pages > 1.7 ? 'down' : undefined);
    };
    const measure = () => {
      y = node.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
      look();
    };
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    box.addEventListener('scroll', look, { passive: true });
    return () => {
      watch.disconnect();
      box.removeEventListener('scroll', look);
    };
  }, [target, shown, scroller]);
  return side;
}
