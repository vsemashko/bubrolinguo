/** A missing optional clip should never turn into a lesson error. */
export function playClip(path: string | undefined, word: string | undefined, ended: () => void) {
  let audio: HTMLAudioElement | undefined;
  let speech: SpeechSynthesisUtterance | undefined;
  let stopped = false;
  const timer = setTimeout(finish, 6000);
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    audio?.pause();
    if (speech) window.speechSynthesis?.cancel();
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
      speech.onend = speech.onerror = finish;
      window.speechSynthesis.speak(speech);
    } catch {
      finish();
    }
  }
  if (path) {
    try {
      audio = new Audio(path);
      audio.onended = finish;
      audio.onerror = fallback;
      void audio.play().catch(fallback);
    } catch {
      fallback();
    }
  } else fallback();
  return stop;
}
