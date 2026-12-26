import { ownServer } from './own-server.ts';
import { createSharing, type Ask } from './sharing.ts';
import { load, save } from './store.web.ts';

/** The learner answers, goes on, and only then it is sent. */
const SOON = 800;
/** While they are here, the server is asked no more often than this. */
const OFTEN = 10_000;
/** Signs that the learner is at this device and not at another one. */
const signs = ['pointermove', 'pointerdown', 'keydown', 'focus', 'online'];
/** A browser sends no more than this after its page has gone. */
const SMALL = 60_000;

const ask: Ask = async (question) => {
  const body = new Blob([JSON.stringify(question)], { type: 'application/json' });
  const response = await fetch('/course/progress', {
    method: 'POST',
    body,
    keepalive: body.size < SMALL,
    signal: AbortSignal.timeout(OFTEN),
  });
  if (response.status === 204) return undefined;
  if (response.ok) return response.json();
  throw Error('No shared progress: ' + response.status);
};

/**
 * Keeps the progress in the store of this browser the same as on the learner's other devices. It
 * looks for news when the learner comes back and never by itself: a page that is left open would
 * otherwise read aloud what is being answered on another device.
 */
export function share(key: string, act: (from: string, to: string) => void) {
  // An automated browser is testing something. Its answers are not the learner's.
  if (!ownServer(window.location.hostname) || navigator.webdriver)
    return { changed: () => undefined, stop: () => undefined };
  const { look } = createSharing({ key, load, save, ask, act });
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last = 0;
  function now() {
    clearTimeout(timer);
    timer = undefined;
    last = Date.now();
    void look();
  }
  const here = () => {
    if (Math.abs(Date.now() - last) >= OFTEN) now();
  };
  /** A page that is put away may never wake up again, so what is waiting goes out at once. */
  const turned = () => {
    if (!document.hidden || timer) now();
  };
  for (const sign of signs) window.addEventListener(sign, here, { passive: true });
  document.addEventListener('visibilitychange', turned);
  now();
  return {
    changed() {
      clearTimeout(timer);
      timer = setTimeout(now, SOON);
    },
    stop() {
      clearTimeout(timer);
      for (const sign of signs) window.removeEventListener(sign, here);
      document.removeEventListener('visibilitychange', turned);
    },
  };
}
