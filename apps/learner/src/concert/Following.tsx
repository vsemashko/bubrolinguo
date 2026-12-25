import { useEffect, useState, type ReactNode } from 'react';

/** Whether the voice of this browser tells which word it is at. The last line has shown it. */
let tells = true;
const PATIENCE = 2000;

/**
 * Words light up as they are said. `children` gets the number of letters that have been said. A line
 * is grey before the voice has begun, because a text that turns grey under the eyes of the reader
 * looks like a mistake.
 */
export function Following({
  talking,
  reached,
  children,
}: {
  /** This text is being read aloud, or it will be in a moment. */
  talking: boolean;
  reached: () => number | undefined;
  children: (upTo?: number) => ReactNode;
}) {
  const [upTo, setUpTo] = useState<number>();
  useEffect(() => {
    if (!talking) return;
    const since = Date.now();
    const timer = setInterval(() => {
      const at = reached();
      if (at !== undefined) tells = true;
      else if (Date.now() - since > PATIENCE) tells = false;
      setUpTo(at ?? (tells ? 0 : Infinity));
    }, 90);
    return () => {
      clearInterval(timer);
      setUpTo(undefined);
    };
  }, [talking, reached]);
  return children(talking ? (upTo ?? (tells ? 0 : undefined)) : undefined);
}
