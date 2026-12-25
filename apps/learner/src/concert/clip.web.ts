import { hush, read } from './reader.ts';

/** A missing optional clip should never turn into a lesson error. */
export function playClip(
  path: string | undefined,
  word: string | undefined,
  ended: () => void,
  /** Faster is higher. */
  rate = 1
) {
  let audio: HTMLAudioElement | undefined;
  let speech: SpeechSynthesisUtterance | undefined;
  let stopped = false;
  const timer = setTimeout(finish, 6000);
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    audio?.pause();
    if (speech) hush(window.speechSynthesis);
  }
  function finish() {
    if (stopped) return;
    stop();
    ended();
  }
  function fallback() {
    if (stopped || speech) return;
    if (!word || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return finish();
    try {
      speech = new SpeechSynthesisUtterance(word);
      speech.lang = 'pl-PL';
      speech.onend = speech.onerror = () => {
        // There is nothing left to cut off, and perhaps somebody else is already reading.
        speech = undefined;
        finish();
      };
      read(window.speechSynthesis, speech, () => !stopped);
    } catch {
      finish();
    }
  }
  if (path) {
    try {
      audio = new Audio(path);
      audio.preservesPitch = rate === 1;
      audio.playbackRate = rate;
      audio.onended = finish;
      audio.onerror = fallback;
      void audio.play().catch(fallback);
    } catch {
      fallback();
    }
  } else fallback();
  return stop;
}
