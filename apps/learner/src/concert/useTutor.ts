import { useEffect, useRef, useState } from 'react';
import { tutorRequest, type Session, type Verdict } from './engine';
import { localServer } from './log';
import type { Lang } from './schema';

const SLOW = 4_000;
const LIMIT = 30_000;

/** AI gives a second opinion on an answer that the local check could not accept. */
export function useTutor(open: boolean) {
  const [state, setState] = useState<'idle' | 'waiting' | 'slow'>('idle');
  const running = useRef<AbortController>(undefined);
  const skipped = useRef(false);
  useEffect(() => {
    // The connection opens while the learner is still reading the task.
    if (localServer && open)
      void fetch('/concert/tutor/warm', { method: 'POST' }).catch(() => undefined);
  }, [open]);
  useEffect(
    () => () => {
      const request = running.current;
      // Who has left the exercise needs no answer any more.
      running.current = undefined;
      request?.abort();
    },
    []
  );
  /**
   * Nothing comes back when AI is out of reach, or when the learner has not waited for it. `done` is
   * not called after the exercise is closed.
   */
  async function ask(session: Session, lang: Lang, done: (r?: Verdict, skipped?: boolean) => void) {
    if (running.current) return;
    const request = new AbortController();
    running.current = request;
    skipped.current = false;
    setState('waiting');
    const patience = setTimeout(() => setState('slow'), SLOW);
    const limit = setTimeout(() => request.abort(), LIMIT);
    let r: Verdict | undefined;
    try {
      const response = await fetch('/concert/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tutorRequest(session, lang)),
        signal: request.signal,
      });
      const data = response.ok ? await response.json() : null;
      if (['retry', 'correct'].includes(data?.verdict) && typeof data.feedback === 'string')
        r = {
          verdict: data.verdict,
          feedback: data.feedback,
          focus: ['meaning', 'grammar', 'naturalness', 'register'].includes(data.focus)
            ? data.focus
            : undefined,
          reply: typeof data.reply === 'string' ? data.reply : undefined,
        };
    } catch {
      // The local check has an honest result already.
    }
    clearTimeout(patience);
    clearTimeout(limit);
    if (running.current !== request) return;
    running.current = undefined;
    setState('idle');
    done(r, skipped.current);
  }
  return {
    waiting: state !== 'idle',
    slow: state === 'slow',
    ask,
    /** The learner does not want to wait. */
    skip() {
      skipped.current = true;
      running.current?.abort();
    },
  };
}
