import { Platform } from 'react-native';
import type { Verdict } from './engine';
import type { Lang } from './schema';

type Entry =
  | { kind: 'task'; task: string; answer: string; verdict: Verdict['verdict']; lang: Lang }
  | { kind: 'speech'; task: string; expected: string; browser: string; own: string }
  | { kind: 'lesson'; lesson: string; ms: number; tasks: number; wrong: string[] };

/** The page was opened from the local server, which also runs the AI check and keeps the log. */
export const localServer =
  Platform.OS === 'web' && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

export async function log(entry: Entry) {
  if (!localServer) return false;
  try {
    const response = await fetch('/course/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    return response.ok;
  } catch {
    return false;
  }
}
