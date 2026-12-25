import { useEffect, useMemo, useRef, useState } from 'react';
import { sameWords } from './grade.ts';
import { hush, read } from './reader.ts';
import type { Failure, Listening } from './voice.ts';
import { clipKey, profiles } from './voice-profiles.ts';
import type { Actor, Line } from './schema.ts';

type Mode = 'speaking' | 'listening' | Failure | null;
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  abort(): void;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: (event?: { error?: string }) => void;
  onend: () => void;
};
type Browser = Partial<
  Pick<typeof window, 'Audio' | 'speechSynthesis' | 'SpeechSynthesisUtterance'>
> & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
  navigator?: { userAgent: string };
};
/** Whoever looks for a word in a foreign language is silent for longer than a browser waits. */
const PAUSE = 1400;
/** Nobody has to wait for an operation that never ends. */
const LIMIT = 60000;
/** So long the slowest voice may take for a line. */
const enoughFor = (text: string, rate: number) => 8000 + (text.length * 250) / rate;

/** One audio owner per lesson. A cancelled request must never update a later answer. */
export function browserVoice(
  browser: Browser,
  update: (mode: Mode, actor?: Actor, line?: Line) => void,
  /** What has been understood while the learner is still speaking. */
  hear: (text: string) => void = () => undefined
) {
  const { Audio, speechSynthesis: synth, SpeechSynthesisUtterance: Utterance } = browser;
  const Recognizer = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
  let cancel: (() => void) | undefined;
  /** How many letters of the current line have been said, as far as the voice can tell. */
  let said: () => number | undefined = () => undefined;
  let enough: (() => void) | undefined;

  function stop() {
    cancel?.();
    update(null);
  }

  function start(
    mode: 'speaking' | 'listening',
    cleanup: () => void,
    { line, limit = LIMIT, late }: { line?: Line; limit?: number; late?: () => void } = {}
  ) {
    cancel?.();
    update(mode, line?.[0], line);
    const dispose = () => {
      cancel = undefined;
      said = () => undefined;
      enough = undefined;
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
    const timer = setTimeout(late ?? (() => finish('audio')), limit);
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
        const playback = start('speaking', () => audio?.pause(), { line });
        const retry = () => {
          if (playback.current()) play(index, true);
        };
        said = () => {
          const { currentTime = 0, duration = 0 } = audio ?? {};
          return duration > 0 ? (text.length * currentTime) / duration : undefined;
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
      const speed = profiles[actor].rate * rate;
      let over = false;
      // A line that has come to its end is not cut off: somebody else may be reading already.
      const playback = start('speaking', () => over || hush(synth), {
        line,
        limit: enoughFor(text, speed),
      });
      try {
        const utterance = new Utterance(text);
        const polish = synth.getVoices?.().filter((v) => /^pl(?:[-_]|$)/i.test(v.lang)) ?? [];
        const device = polish.find((v) => v.localService) ?? polish[0];
        if (device) utterance.voice = device;
        utterance.lang = 'pl-PL';
        utterance.pitch = profiles[actor].pitch;
        utterance.rate = speed;
        utterance.onboundary = ({ charIndex, charLength }) => {
          if (playback.current()) said = () => charIndex + (charLength || 1);
        };
        utterance.onend = () => {
          over = true;
          next(playback);
        };
        utterance.onerror = () => {
          over = true;
          playback.finish('audio');
        };
        read(synth, utterance, playback.current);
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

  /**
   * Takes down what the learner says, and hands it over at a pause. Chrome on Android repeats the same
   * words again and again in a long recording, so there the browser itself stops at the first pause.
   */
  function listen(onText: (text: string) => void, { complete, stays }: Listening = {}) {
    if (!Recognizer) {
      cancel?.();
      update('mic');
      return;
    }
    const patient = !/Android/.test(browser.navigator?.userAgent ?? '');
    let recognition: Recognition | undefined;
    let silence: ReturnType<typeof setTimeout> | undefined;
    let text = '';
    let told = '';
    function tell() {
      if (sameWords(text, told)) return;
      told = text;
      onText(text);
    }
    function close(event?: { error?: string }) {
      if (!capture.current()) return;
      const refused = event?.error && event.error !== 'no-speech';
      capture.finish(text ? null : refused ? 'mic' : 'silent');
      tell();
    }
    const release = () => {
      clearTimeout(silence);
      recognition?.abort();
    };
    const capture = start('listening', release, { late: close });
    enough = () => (text ? close() : stop());
    try {
      recognition = new Recognizer();
      recognition.lang = 'pl-PL';
      recognition.continuous = recognition.interimResults = patient;
      recognition.onresult = ({ results }) => {
        if (!capture.current()) return;
        const before = text;
        text = Array.from(results, (piece) => piece[0]?.transcript ?? '')
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (complete?.(text)) return close();
        hear(text);
        // The browser goes over the last words once more. That is not speech.
        if (sameWords(text, before)) return;
        // Even words that were told already are new after a stray one that the browser took back.
        told = '';
        clearTimeout(silence);
        silence = setTimeout(stays ? tell : close, PAUSE);
      };
      recognition.onerror = close;
      recognition.onend = () => close();
      recognition.start();
    } catch {
      close({ error: 'not-allowed' });
    }
  }

  return {
    speak,
    listen,
    stop,
    /** The learner has finished speaking and does not want to wait. */
    enough: () => enough?.(),
    reached: () => said(),
    dispose: () => cancel?.(),
    canListen: !!Recognizer,
    canSynthesize: !!(synth && Utterance),
  };
}

export function useVoice(
  onText: (text: string) => void,
  clips: Record<string, string> = {},
  how?: Listening
) {
  const [mode, setMode] = useState<Mode>(null);
  const [hearing, setHearing] = useState('');
  const [activeLine, setActiveLine] = useState<Line>();
  // The learner can ask for a hint while speaking, and the end of the recording must know of it.
  const latest = useRef({ onText, how });
  useEffect(() => {
    latest.current = { onText, how };
  });
  const voice = useMemo(
    () =>
      browserVoice(
        typeof window === 'undefined' ? {} : window,
        (state, _actor, line) => {
          setMode(state);
          setActiveLine(line);
          setHearing('');
        },
        setHearing
      ),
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
    reached: voice.reached,
    listen: () =>
      voice.listen((text) => latest.current.onText(text), {
        complete: (text) => !!latest.current.how?.complete?.(text),
        stays: how?.stays,
      }),
    enough: voice.enough,
    /** What has been understood so far. It can still change. */
    hearing,
    speaking: mode === 'speaking',
    listening: mode === 'listening',
    canListen: voice.canListen,
    canSpeak: voice.canSynthesize || Object.keys(clips).length > 0,
    error: mode === 'speaking' || mode === 'listening' ? null : mode,
  };
}
