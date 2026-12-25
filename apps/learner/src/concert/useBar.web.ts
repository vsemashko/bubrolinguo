import { useLayoutEffect } from 'react';

/** The bars of a phone browser take the colour of a picture that fills the whole screen. */
export function useBar(color: string) {
  useLayoutEffect(() => {
    const bars = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')];
    const before = bars.map((bar) => bar.content);
    for (const bar of bars) bar.content = color;
    return () => bars.forEach((bar, i) => (bar.content = before[i]));
  }, [color]);
}
