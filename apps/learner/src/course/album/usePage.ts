import { useEffect, useReducer, useState } from 'react';
import type { Topic } from '../course';
import { bringPages, pageOf } from './pages';

/** The page of a word. `lost`: it did not come, because there is no connection. */
export function usePage(topics: Topic[], name: string) {
  const page = pageOf(topics, name);
  const [lost, setLost] = useState(false);
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const here = !!page;
  useEffect(() => {
    if (here) return;
    let open = true;
    bringPages(topics).then(
      () => open && redraw(),
      () => open && setLost(true)
    );
    return () => {
      open = false;
    };
  }, [here, topics, name]);
  return { page, lost: lost && !here };
}
