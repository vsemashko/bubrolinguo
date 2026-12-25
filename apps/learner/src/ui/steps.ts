type Close = (moved?: boolean) => void;

/**
 * As many steps in the history of the browser as there are pages over the first one, the top one
 * last. So its own way back closes a page and does not leave the app.
 */
export function stepsFor(browser: Pick<History, 'state' | 'go' | 'pushState'>) {
  const pages: { current: Close }[] = [];
  /** The browser keeps the number with every step, also when the app starts anew. */
  const taken = () => (typeof browser.state === 'number' ? browser.state : 0);
  return {
    pages,
    /** After a page has come or gone. If the next one has already taken its place, all is well. */
    settle() {
      const missing = pages.length - taken();
      if (missing < 0) browser.go(missing);
      else if (missing) browser.pushState(taken() + 1, '');
    },
    /** The browser has gone back. `moved` says that it has already shown the change. */
    back(moved?: boolean) {
      if (taken() < pages.length) pages.at(-1)!.current(moved);
    },
  };
}
