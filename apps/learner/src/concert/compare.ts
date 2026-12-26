import { contrastWait } from '../sounds/contrast.ts';

export type Post = (url: string, options: RequestInit) => Promise<Response>;

/** Both local comparisons have the same cold-start budget. Discarding a take cancels both tries. */
export async function compareTake(
  blob: Blob,
  signal: AbortSignal,
  prompt: { reference: string } | { group: string },
  post: Post = fetch
): Promise<unknown> {
  if (signal.aborted) return;
  const request = new AbortController();
  const cancel = () => request.abort();
  signal.addEventListener('abort', cancel, { once: true });
  // Give the worker its cold-start window plus two seconds for transport.
  const timer = setTimeout(cancel, ('group' in prompt ? contrastWait : 20_000) + 2_000);
  const kind = 'group' in prompt ? 'contrast' : 'pronunciation';
  const headers: Record<string, string> = { 'Content-Type': blob.type };
  if ('group' in prompt) headers['x-polish-group'] = prompt.group;
  else headers['x-polish-reference'] = encodeURIComponent(prompt.reference);
  try {
    const compare = () =>
      post('/speech/' + kind, {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',
        headers,
        body: blob,
        signal: request.signal,
      });
    let response = await compare().catch(() => undefined);
    // The local worker or its tailnet proxy may be restarting. Never queue a recording for later.
    if ((!response || [502, 503, 504].includes(response.status)) && !request.signal.aborted) {
      if (response?.status !== 503) await new Promise((done) => setTimeout(done, 600));
      if (!request.signal.aborted) response = await compare();
    }
    if (response?.ok && !request.signal.aborted) return (await response.json())?.[kind];
  } catch {
    // A missing model, interruption or timeout leaves the learner free to continue.
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
  }
}
