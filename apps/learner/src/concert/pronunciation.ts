import { sameWords, split } from './grade.ts';
import type { Task } from './schema.ts';

const reasons = ['quiet', 'noise', 'short', 'long', 'different', 'uncertain'] as const;
type Unclear = { band: 'unclear'; reason: (typeof reasons)[number] };
export type Rating =
  | { band: 'pending' | 'unavailable' }
  | Unclear
  | { band: 'close' | 'fair' | 'practice'; word?: string };

/** Choose a reference for this recording only. Text alone never earns a rating. */
export function pronunciationFor(t: Task, raw: string, accepted: string[] = []): string | Unclear {
  if (raw.length > 2000) return { band: 'unclear', reason: 'long' };
  const words = split(raw);
  if (words.length > 50) return { band: 'unclear', reason: 'long' };
  const phrase = words.join(' ');
  if (phrase.length > 320) return { band: 'unclear', reason: 'long' };
  if (!/^[a-ząćęłńóśźż ]+$/.test(phrase)) return { band: 'unclear', reason: 'uncertain' };
  if (phrase.replaceAll(' ', '').length < 3) return { band: 'unclear', reason: 'short' };
  // Free replies have no single script. In a fixed exercise, never score one phrase against another.
  if ('answers' in t && ![...t.answers, ...accepted].some((answer) => sameWords(answer, phrase)))
    return { band: 'unclear', reason: 'different' };
  return phrase;
}

/** Never display a word or coaching text supplied by an untrusted response. */
export function assessment(value: unknown, phrase: string): Rating | undefined {
  if (!value || typeof value !== 'object') return;
  const { band, word, reason } = value as Record<string, unknown>;
  if (band === 'unclear') {
    const known = reasons.find((r) => r === reason);
    return known && { band, reason: known };
  }
  if (band !== 'close' && band !== 'fair' && band !== 'practice') return;
  if (word === undefined) return { band };
  if (typeof word !== 'number' || !Number.isInteger(word)) return;
  const focus = phrase.split(' ')[word];
  if (!focus) return;
  // Single letters such as w and z sound different when read in isolation.
  return focus.length < 3 ? { band } : { band, word: focus };
}

type Post = (url: string, options: RequestInit) => Promise<Response>;

/** This runs alongside editing and grading. Replacing the take invalidates even a completed rating. */
export async function rateTake(
  blob: Blob,
  reference: string | Unclear,
  signal: AbortSignal,
  show: (value?: Rating) => void,
  post: Post = fetch
) {
  if (signal.aborted) return;
  signal.addEventListener('abort', () => show(undefined), { once: true });
  if (typeof reference !== 'string') return show(reference);
  const request = new AbortController();
  const cancel = () => request.abort();
  signal.addEventListener('abort', cancel, { once: true });
  // Give the local worker its 20 s cold-start window plus time for transport.
  const timer = setTimeout(cancel, 22_000);
  show({ band: 'pending' });
  let result: Rating | undefined;
  try {
    const compare = () =>
      post('/speech/pronunciation', {
        method: 'POST',
        redirect: 'error',
        cache: 'no-store',
        headers: { 'Content-Type': blob.type, 'x-polish-reference': encodeURIComponent(reference) },
        body: blob,
        signal: request.signal,
      });
    let response = await compare();
    // The local voice can fail once on a cold start. Keep one deadline across both attempts.
    if (response.status === 503 && !request.signal.aborted) response = await compare();
    if (response.ok) result = assessment((await response.json())?.pronunciation, reference);
  } catch {
    // A missing model, interruption or timeout leaves the transcript editable.
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
  }
  if (!signal.aborted) show(result ?? { band: 'unavailable' });
}

/** One short read-aloud check, usable even before the first lesson. */
export const readings = [
  ['teodor', 'Pasuje mi czwartek.'],
  ['bociana', 'Wczoraj długo szukaliśmy kluczy.'],
  ['professor', 'Mam okienko między drugą a trzecią.'],
  ['rudek', 'Spotkamy się najwcześniej o dziewiątej.'],
  ['karolina', 'Przepraszam, dziś nie dam rady przyjść.'],
] as const;

/** A skipped or noisy take gives no evidence about the speaker. */
export function tally(ratings: (Rating | undefined)[]) {
  const close = ratings.filter((r) => r?.band === 'close').length;
  const judged = ratings.filter((r) => r && ['close', 'fair', 'practice'].includes(r.band)).length;
  return { close, judged, skipped: ratings.length - judged };
}
