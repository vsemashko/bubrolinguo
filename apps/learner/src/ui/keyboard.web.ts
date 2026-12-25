/** A keyboard is at least this high. The bars of a browser are lower. */
const LEAST = 120;

/** The keyboard of a phone covers the page. The app shrinks to what is left above it. */
export function followKeyboard() {
  const seen = window.visualViewport;
  const root = document.getElementById('root');
  if (!seen || !root) return () => {};
  function fit() {
    const hidden = document.documentElement.clientHeight - seen!.height;
    const open = seen!.scale < 1.01 && hidden > LEAST;
    root!.style.height = open ? seen!.height + 'px' : '';
    // The browser has moved the page up to show the field, which is in sight now anyway.
    if (open) window.scrollTo(0, 0);
  }
  seen.addEventListener('resize', fit);
  return () => seen.removeEventListener('resize', fit);
}
