import { useEffect, useMemo, useState } from 'react';
import { clipKey, profiles } from './voice-profiles.ts';
import type { Actor, Line } from './schema.ts';

type Mode = 'speaking' | 'listening' | 'audio' | 'mic' | null;
type Recognition = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: () => void;
  onend: () => void;
};
type Browser = Partial<
  Pick<typeof window, 'Audio' | 'speechSynthesis' | 'SpeechSynthesisUtterance'>
> & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

/** One audio owner per lesson. A cancelled request must never update a later answer. */
export function browserVoice(
  browser: Browser,
  update: (mode: Mode, actor?: Actor, line?: Line) => void
) {
  const { Audio, speechSynthesis: synth, SpeechSynthesisUtterance: Utterance } = browser;
  const Recognizer = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
  let cancel: (() => void) | undefined;

  function stop() {
    cancel?.();
    update(null);
  }

  function start(mode: 'speaking' | 'listening', cleanup: () => void, line?: Line) {
    cancel?.();
    update(mode, line?.[0], line);
    const dispose = () => {
      cancel = undefined;
      clearTimeout(timer);
      cleanup();
    };
    cancel = dispose;
    const current = () => cancel === dispose;
    function finish(error: Mode = null) {
      if (!current()) return;
      dispose();
      update(error);
    }
    // Permission prompts and some WebViews can leave an operation without an end event.
    const timer = setTimeout(() => finish(mode === 'speaking' ? 'audio' : 'mic'), 60000);
    return { current, finish };
  }

  function speak(lines: Line[], slow = false, clips: Record<string, string> = {}) {
    if (!lines.length) return stop();
    const rate = slow ? 0.72 : 1;
    // Reuse the element unlocked by the first tap across the entire radio dialogue.
    let audio: HTMLAudioElement | undefined;
    function play(index: number, fallback = false) {
      const line = lines[index];
      const [actor, text] = line;
      const clip = clips[clipKey(actor, text)];
      if (clip && Audio && !fallback) {
        const playback = start('speaking', () => audio?.pause(), line);
        const retry = () => {
          if (playback.current()) play(index, true);
        };
        try {
          audio ??= new Audio();
          audio.onended = () => next(playback);
          audio.onerror = retry;
          audio.src = clip;
          audio.preservesPitch = true;
          audio.playbackRate = rate;
          void audio.play().catch(retry);
        } catch {
          retry();
        }
        return;
      }
      if (!synth || !Utterance) {
        cancel?.();
        update('audio');
        return;
      }
      const playback = start('speaking', () => synth.cancel(), line);
      try {
        const utterance = new Utterance(text);
        const polish = synth.getVoices?.().filter((v) => /^pl(?:[-_]|$)/i.test(v.lang)) ?? [];
        const device = polish.find((v) => v.localService) ?? polish[0];
        if (device) utterance.voice = device;
        utterance.lang = 'pl-PL';
        utterance.pitch = profiles[actor].pitch;
        utterance.rate = profiles[actor].rate * rate;
        utterance.onend = () => next(playback);
        utterance.onerror = () => playback.finish('audio');
        synth.speak(utterance);
      } catch {
        playback.finish('audio');
      }

      function next(turn: ReturnType<typeof start>) {
        if (!turn.current()) return;
        if (index + 1 < lines.length) play(index + 1);
        else turn.finish();
      }
    }
    play(0);
  }

  function listen(onText: (text: string) => void) {
    if (!Recognizer) {
      cancel?.();
      update('mic');
      return;
    }
    let recognition: Recognition | undefined;
    const capture = start('listening', () => recognition?.abort());
    try {
      recognition = new Recognizer();
      recognition.lang = 'pl-PL';
      recognition.onresult = ({ results }) => {
        if (!capture.current()) return;
        const text = results[0]?.[0]?.transcript.trim();
        capture.finish(text ? null : 'mic');
        if (text) onText(text);
      };
      recognition.onend = recognition.onerror = () => capture.finish('mic');
      recognition.start();
    } catch {
      capture.finish('mic');
    }
  }

  return {
    speak,
    listen,
    stop,
    dispose: () => cancel?.(),
    canListen: !!Recognizer,
    canSynthesize: !!(synth && Utterance),
  };
}

export function useVoice(onText: (text: string) => void, clips: Record<string, string> = {}) {
  const [mode, setMode] = useState<Mode>(null);
  const [activeLine, setActiveLine] = useState<Line>();
  const voice = useMemo(
    () =>
      browserVoice(typeof window === 'undefined' ? {} : window, (state, _actor, line) => {
        setMode(state);
        setActiveLine(line);
      }),
    []
  );
  useEffect(() => {
    const pause = () => {
      if (document.hidden) voice.stop();
    };
    document.addEventListener('visibilitychange', pause);
    return () => {
      document.removeEventListener('visibilitychange', pause);
      voice.dispose();
    };
  }, [voice]);

  return {
    speak: (lines: Line[], slow?: boolean) => voice.speak(lines, slow, clips),
    activeActor: activeLine?.[0],
    activeLine,
    stop: voice.stop,
    listen: () => voice.listen(onText),
    speaking: mode === 'speaking',
    listening: mode === 'listening',
    canListen: voice.canListen,
    canSpeak: voice.canSynthesize || Object.keys(clips).length > 0,
    error: mode === 'mic' || mode === 'audio' ? mode : null,
  };
}
