type Close = (moved?: boolean) => void;

/**
 * As many steps in the history of the browser as there are pages over the first one, the top one
 * last. So its own way back closes a page and does not leave the app.
 */
export function stepsFor(browser: Pick<History, 'state' | 'go' | 'pushState'>) {
  const pages: { current: Close }[] = [];
  /** The browser keeps the number with every step, also when the app starts anew. */
  const taken = () => (typeof browser.state === 'number' ? browser.state : 0);
  /** The app itself has sent the browser back, and the browser has not arrived yet. */
  let onWay = false;
  /** After a page has come or gone. If the next one has already taken its place, all is well. */
  function settle() {
    if (onWay) return;
    const missing = pages.length - taken();
    if (missing < 0) {
      onWay = true;
      browser.go(missing);
    } else if (missing) browser.pushState(taken() + 1, '');
  }
  return {
    pages,
    settle,
    /** The browser has gone back. `moved` says that it has already shown the change. */
    back(moved?: boolean) {
      if (onWay) {
        // It was not the learner. A page that has come in the meantime takes its step now.
        onWay = false;
        settle();
      } else if (taken() < pages.length) pages.at(-1)!.current(moved);
    },
  };
}
