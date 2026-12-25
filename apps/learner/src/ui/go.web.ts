import { flushSync } from 'react-dom';
import type { Way } from './go';

let last: ViewTransition | undefined;

/** Change the screen: the browser moves the old picture out and the new one in. */
export function go(way: Way, change: () => void) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !document.startViewTransition) return change();
  const { dataset } = document.documentElement;
  dataset.go = way;
  const move = document.startViewTransition(() => flushSync(change));
  last = move;
  // A quick learner goes on before the movement is over. The browser then drops the rest of it.
  move.ready.catch(() => undefined);
  void move.finished
    .catch(() => undefined)
    .then(() => {
      if (last === move) delete dataset.go;
    });
}
