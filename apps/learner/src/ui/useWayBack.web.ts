import { useEffect, useRef } from 'react';
import { stepsFor } from './steps';

const { pages, settle, back } = stepsFor(history);
addEventListener('popstate', (e) => back(e.hasUAVisualTransition));

/**
 * The browser's own way back, on a phone a swipe from the edge, closes this page. It is the same as
 * its own key, except that the browser may have shown the change already: `moved`.
 */
export function useWayBack(close: (moved?: boolean) => void) {
  const latest = useRef(close);
  useEffect(() => {
    latest.current = close;
  });
  useEffect(() => {
    pages.push(latest);
    // The page that opens instead of another one comes a moment after it has gone.
    setTimeout(settle);
    return () => {
      pages.splice(pages.indexOf(latest), 1);
      setTimeout(settle);
    };
  }, []);
}
