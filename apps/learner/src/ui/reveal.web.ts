import type { View } from 'react-native';

/**
 * Scrolls so far that the view can be seen, and again whenever its list gets another height,
 * because the explanation below was opened. The result ends it.
 */
export function reveal(view: View | null) {
  const el = view as unknown as HTMLElement | null;
  let list = el?.parentElement;
  while (list && !/auto|scroll/.test(getComputedStyle(list).overflowY)) list = list.parentElement;
  if (!el || !list) return;
  let timer: ReturnType<typeof setTimeout>;
  const seen = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 300);
  });
  seen.observe(list);
  return () => {
    clearTimeout(timer);
    seen.disconnect();
  };
}
