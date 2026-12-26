import { useEffect, useReducer, useState } from 'react';
import type { Topic } from '../course';
import { bringPages, pageOf } from './pages';

/**
 * The page of a word. `lost`: it did not come, because there is no connection. The pages beside it
 * are on their way as well, so that nobody waits for them when the page turns.
 */
export function usePage(topics: Topic[], name: string, beside: (string | undefined)[] = []) {
  const page = pageOf(topics, name);
  const [lost, setLost] = useState(false);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const here = !!page;
  useEffect(() => {
    if (here) return;
    let open = true;
    bringPages(topics, name).then(
      () => open && redraw(),
      () => open && setLost(true)
    );
    return () => {
      open = false;
    };
  }, [here, topics, name]);
  const [before, next] = beside;
  useEffect(() => {
    if (here)
      for (const pl of [before, next]) if (pl) void bringPages(topics, pl).catch(() => undefined);
  }, [here, topics, before, next]);
  return { page, lost: lost && !here };
}
