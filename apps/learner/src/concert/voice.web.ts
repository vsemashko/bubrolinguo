import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PAUSE, SILENCE, THINKING, type Ear } from './ear.ts';
import { findEar, localEar, localRecorder, localTake, wakeEar } from './ear.web.ts';
import { sameWords } from './grade.ts';
import { hush, read } from './reader.ts';
import type { Failure, Listening } from './voice.ts';
import { clipKey, profiles, slowRate, voiceOf } from './voice-profiles.ts';
import { cueInterval, followTrack, trackTimeout, type VoiceTrack } from './voice-track.ts';
import type { Line, Speaker } from './schema.ts';

type Mode = 'speaking' | 'listening' | 'replaying' | Failure | null;
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  abort(): void;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onerror: (event?: { error?: string }) => void;
  onend: () => void;
  onspeechstart?: () => void;
  onspeechend?: () => void;
};
type Browser = Partial<
  Pick<typeof window, 'Audio' | 'speechSynthesis' | 'SpeechSynthesisUtterance'>
> & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
  navigator?: { userAgent: string };
};
/** So long the second listener may think. */
const SECOND = 12000;
/** Nobody has to wait for an operation that never ends. */
const LIMIT = 60000;
/** A brief hesitation should not flash a timer. */
const SHOW_AFTER = 2000;
const PREVIEW_AFTER = 900;
/** So long the slowest voice may take for a line. */
const enoughFor = (text: string, rate: number) => 8000 + (text.length * 250) / rate;

/** One audio owner per lesson. A cancelled request must never update a later answer. */
export function browserVoice(
  browser: Browser,
  update: (mode: Mode, actor?: Speaker, line?: Line) => void,
  /** What has been understood while the learner is still speaking. */
  hear: (text: string) => void = () => undefined,
  /** The second listener, where there is one. */
  ear: () => Ear | undefined = () => undefined,
  available: (canReplay: boolean) => void = () => undefined,
  /** A known word can be recorded even if the server probe failed. */
  microphone: () => Ear | undefined = ear
) {
  const { Audio, speechSynthesis: synth, SpeechSynthesisUtterance: Utterance } = browser;
  const Recognizer = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
  let cancel: (() => void) | undefined;
  /** How many letters of the current line have been said, as far as the voice can tell. */
  let said: () => number | undefined = () => undefined;
  let enough: (() => void) | undefined;
  let attempt: AbortController | undefined;
  let take: Blob | undefined;
  let replaying = false;

  function stop() {
    cancel?.();
    update(null);
  }

  function start(
    mode: 'speaking' | 'listening' | 'replaying',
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
    const timeout = late ?? (() => finish('audio'));
    let timer = setTimeout(timeout, limit);
    function renew() {
      if (!current()) return;
      clearTimeout(timer);
      timer = setTimeout(timeout, limit);
    }
    return { current, finish, renew };
  }

  /** A delayed 'stop' event from a discarded attempt must not restore its recording. */
  function forgetTake() {
    attempt?.abort();
    attempt = undefined;
    if (replaying) stop();
    if (take) {
      take = undefined;
      available(false);
    }
  }

  /** The blob stays in this exercise. Only an active player needs an object URL. */
  function replay() {
    if (!take || !Audio) return;
    let url: string | undefined;
    let audio: HTMLAudioElement | undefined;
    const playback = start('replaying', () => {
      replaying = false;
      audio?.pause();
      if (url) URL.revokeObjectURL(url);
    });
    replaying = true;
    function failed() {
      playback.finish('audio');
    }
    try {
      audio = new Audio();
      audio.onended = () => playback.finish();
      audio.onerror = failed;
      audio.src = url = URL.createObjectURL(take);
      void audio.play().catch(failed);
    } catch {
      failed();
    }
  }

  /** A known line needs only audio. It never starts the browser's speech-to-text service. */
  function record(ready: (audio: Blob, signal: AbortSignal) => void) {
    forgetTake();
    const local = microphone();
    if (!local) {
      cancel?.();
      update('mic');
      return;
    }
    attempt = new AbortController();
    const { signal } = attempt;
    let recording: ReturnType<Ear['open']> | undefined;
    let finishing = false;
    async function finish() {
      if (finishing || !capture.current()) return;
      finishing = true;
      const audio = await recording?.take?.().catch(() => undefined);
      if (!capture.current() || signal.aborted) return;
      if (!audio?.size) return capture.finish('silent');
      capture.finish();
      take = audio;
      available(true);
      ready(audio, signal);
    }
    const capture = start('listening', () => recording?.drop(), { limit: 20000, late: finish });
    enough = finish;
    recording = local.open((notice) => {
      if (notice === 'pause') void finish();
      else capture.finish(notice === 'refused' ? 'mic' : 'silent');
    });
  }

  function speak(
    lines: Line[],
    slow = false,
    clips: Record<string, string> = {},
    track?: VoiceTrack
  ) {
    if (!lines.length) return stop();
    const rate = slow ? slowRate : 1;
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
        const own = voiceOf(actor, synth.getVoices?.() ?? []);
        if (own) utterance.voice = own.voice;
        utterance.lang = 'pl-PL';
        utterance.pitch = own?.pitch ?? profiles[actor].pitch;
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
    const mix = followTrack(lines, slow, track, (line) => update('speaking', line[0], line));
    if (!mix || !Audio) return play(0);

    // Keep the failed source's events separate from any dry clips that take its place.
    let player: HTMLAudioElement | undefined;
    let timer: ReturnType<typeof setInterval> | undefined;
    const retry = () => {
      if (playback.current()) play(mix.index);
    };
    const playback = start(
      'speaking',
      () => {
        clearInterval(timer);
        player?.pause();
      },
      { line: lines[0], limit: trackTimeout, late: retry }
    );
    const sync = () => {
      if (playback.current() && player && mix.sync(player.currentTime)) playback.renew();
    };
    try {
      player = new Audio();
      said = () => player && mix.reached(player);
      player.onended = () => playback.finish();
      player.onerror = retry;
      player.ontimeupdate = sync;
      timer = setInterval(sync, cueInterval);
      player.src = mix.url;
      void player.play().catch(retry);
    } catch {
      retry();
    }
  }

  /**
   * Takes down what the learner says, and hands it over at a pause. Chrome on Android repeats the same
   * words again and again in a long recording, so there the browser itself stops at the first pause.
   * With a second listener on this computer the browser only shows the words while they are said.
   */
  function listen(
    onText: (text: string) => void,
    { complete, stays, compare, keepTake, onTake, phrase, countdown, pause = PAUSE }: Listening = {}
  ) {
    forgetTake();
    const second = ear();
    if (!Recognizer && !second) {
      cancel?.();
      update('mic');
      return;
    }
    attempt = new AbortController();
    const { signal } = attempt;
    const patient = !/Android/.test(browser.navigator?.userAgent ?? '');
    const save =
      keepTake &&
      Audio &&
      typeof globalThis.URL?.createObjectURL === 'function' &&
      typeof URL.revokeObjectURL === 'function';
    let recognition: Recognition | undefined;
    let recording: ReturnType<Ear['open']> | undefined;
    let solo: ReturnType<typeof localTake>;
    let silence: ReturnType<typeof setTimeout> | undefined;
    let warning: ReturnType<typeof setTimeout> | undefined;
    let counting = 0;
    let duration = phrase?.('') ?? pause;
    const metered = () => recording && recording.metered !== false;
    let preview: Promise<string> | undefined;
    let previewText = '';
    function clearPause() {
      clearTimeout(silence);
      clearTimeout(warning);
      if (counting) countdown?.(0);
      counting = 0;
    }
    function showPause(elapsed: number) {
      if (elapsed < SHOW_AFTER || elapsed >= duration || counting === duration) return;
      counting = duration;
      countdown?.(duration - elapsed);
    }
    let text = '';
    let told = '';
    /** The second listener is at work on what has been said up to here. */
    let working = false;
    /** What it has made of the words of the browser. */
    let better: { of: string; text: string } | undefined;
    const shown = () => (better && sameWords(better.of, text) ? better.text : text);
    function tell(words = text) {
      if (sameWords(words, told)) return;
      told = words;
      onText(words);
    }
    /** Ask for the last chunk before releasing the recorder. Only the local Ear can be assessed. */
    async function deliver(words: string) {
      const assess = recording && !stays ? onTake : undefined;
      if (!save && !assess) return;
      const blob = await (recording ?? solo)?.take?.();
      if (signal.aborted || !blob?.size) return;
      if (save) {
        take = blob;
        available(true);
      }
      if (!signal.aborted && told === words) return assess?.(blob, words, signal);
    }
    function finish(words: string, refused = false) {
      if (words && !refused) void deliver(words).catch(() => undefined);
      capture.finish(words ? null : refused ? 'mic' : 'silent');
      if (words) tell(words);
    }
    /** The opinion of the second listener, or nothing when it takes too long. */
    async function taken({ text: takeDown }: NonNullable<typeof recording>, last: boolean) {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const late = new Promise<string>((done) => (timer = setTimeout(done, SECOND, '')));
      const words = await Promise.race([takeDown(last).catch(() => ''), late]);
      clearTimeout(timer);
      return words;
    }
    /** Somebody has come to an end, or only takes a breath. */
    async function settle(over: boolean) {
      if (!capture.current() || working) return;
      clearPause();
      if (!recording) return over ? finish(text) : tell();
      working = true;
      if (over) {
        const last = recognition;
        recognition = undefined;
        last?.abort();
      }
      const of = text;
      if (!of || phrase) hear(THINKING);
      const own = await taken(recording, over);
      if (!capture.current()) return;
      working = false;
      if (own) {
        compare?.(of, own);
        better = { of, text: own };
      }
      // Somebody has gone on speaking meanwhile, and the next pause brings all of it.
      if (!over && !sameWords(of, text)) return wait();
      if (over) return finish(own || previewText || of);
      hear(own || of);
      if (own || of) tell(own || of);
    }
    // A browser without a microphone meter can only report speech events and transcript changes.
    function wait() {
      clearPause();
      if (phrase) warning = setTimeout(showPause, SHOW_AFTER, SHOW_AFTER);
      silence = setTimeout(settle, duration, !stays);
    }
    // Without live browser text, ask the local recognizer at the first breath, keeping
    // the recording open. A late reply must not finish a phrase the learner has resumed.
    function quiet(elapsed: number) {
      if (!phrase || !capture.current() || working) return duration;
      if (!elapsed) {
        if (counting) clearPause();
        preview = undefined;
        previewText = '';
        return duration;
      }
      if (
        elapsed >= PREVIEW_AFTER &&
        elapsed < duration &&
        !preview &&
        recording &&
        (!recognition || !text)
      ) {
        const request = taken(recording, false);
        preview = request;
        const before = text;
        void request.then((words) => {
          if (!capture.current() || working || preview !== request || before !== text || !words)
            return;
          if (complete?.(words)) return finish(words);
          previewText = words;
          duration = phrase(words);
          hear(words);
        });
      }
      showPause(elapsed);
      return duration;
    }
    function close(event?: { error?: string }) {
      if (!capture.current()) return;
      const refused = !!event?.error && event.error !== 'no-speech';
      if (recording && event?.error !== 'not-allowed') {
        // The second listener goes on alone. It notices the end by itself.
        recognition = undefined;
        if (text && !phrase) void settle(true);
        return;
      }
      finish(text, refused);
    }
    const release = () => {
      clearPause();
      recognition?.abort();
      recording?.drop();
      solo?.drop();
    };
    const capture = start('listening', release, { late: () => void settle(true) });
    enough = () => (text || recording ? void settle(true) : stop());
    recording = second?.open(
      (notice) => {
        if (!capture.current()) return;
        if (notice === 'refused') {
          recording = undefined;
          if (!recognition) return finish(previewText || text, true);
          if (phrase) {
            if (text) wait();
            else silence = setTimeout(settle, SILENCE, true);
          }
          return;
        }
        if (phrase && notice === 'silence' && !text) return finish('');
        // A stalled browser transcript is not silence. For a phrase, trust the microphone.
        if (phrase || !text) void settle(notice === 'silence' || !stays);
      },
      phrase ? quiet : pause
    );
    if (phrase && !metered()) silence = setTimeout(settle, SILENCE, true);
    if (save && !second) solo = localTake();
    function recognize(prefix: string) {
      if (!Recognizer) return;
      try {
        const current = new Recognizer();
        recognition = current;
        current.lang = 'pl-PL';
        current.continuous = current.interimResults = patient;
        if (phrase) {
          current.onspeechstart = () => {
            if (capture.current() && recognition === current && !metered()) clearPause();
          };
          current.onspeechend = () => {
            if (capture.current() && recognition === current && !metered()) wait();
          };
        }
        current.onresult = ({ results }) => {
          if (!capture.current() || recognition !== current) return;
          const before = text;
          text = [prefix, ...Array.from(results, (piece) => piece[0]?.transcript ?? '')]
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
          if (complete?.(text)) {
            const done = recording;
            const words = text;
            if (done && compare) void taken(done, true).then((own) => own && compare(words, own));
            finish(words);
            return;
          }
          hear(shown());
          // The browser goes over the last words once more. That is not speech.
          if (sameWords(text, before)) return;
          // Even words that were told already are new after a stray one that the browser took back.
          told = '';
          previewText = '';
          duration = phrase?.(text) ?? pause;
          if (!phrase || !metered()) wait();
        };
        current.onerror = (event) => {
          if (recognition === current) close(event);
        };
        current.onend = () => {
          if (!capture.current() || recognition !== current) return;
          // Some mobile browsers end a recognition session at the first breath. Keep the
          // original silence deadline and only continue if this session added words.
          if (phrase && !recording && text && text !== prefix) return recognize(text);
          close();
        };
        current.start();
      } catch {
        close({ error: 'not-allowed' });
      }
    }
    recognize('');
  }

  return {
    speak,
    listen,
    record,
    stop,
    replay,
    forgetTake,
    get canReplay() {
      return !!take;
    },
    /** The learner has finished speaking and does not want to wait. */
    enough: () => enough?.(),
    reached: () => said(),
    dispose() {
      cancel?.();
      attempt?.abort();
      attempt = undefined;
      take = undefined;
    },
    get canListen() {
      return !!Recognizer || !!ear();
    },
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
  const [countdown, setCountdown] = useState(0);
  const [canReplay, setCanReplay] = useState(false);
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
        setHearing,
        localEar,
        setCanReplay,
        localRecorder
      ),
    []
  );
  const [found, setFound] = useState<boolean | undefined>(() => (localEar() ? true : undefined));
  const reconnect = useCallback(() => {
    if (!localEar()) setFound(undefined);
    void findEar().then(setFound);
  }, []);
  useEffect(() => {
    reconnect();
    window.addEventListener('online', reconnect);
    return () => window.removeEventListener('online', reconnect);
  }, [reconnect]);
  useEffect(() => {
    const pause = () => {
      if (document.hidden) {
        voice.stop();
        voice.forgetTake();
      }
    };
    document.addEventListener('visibilitychange', pause);
    return () => {
      document.removeEventListener('visibilitychange', pause);
      voice.dispose();
    };
  }, [voice]);

  return {
    speak: (lines: Line[], slow?: boolean, track?: VoiceTrack) =>
      voice.speak(lines, slow, clips, track),
    activeActor: activeLine?.[0],
    activeLine,
    stop: voice.stop,
    reached: voice.reached,
    listen: (continuing = false) =>
      voice.listen((text) => latest.current.onText(text), {
        complete: (text) => !!latest.current.how?.complete?.(text),
        stays: how?.stays,
        phrase: how?.phrase,
        countdown: setCountdown,
        keepTake: !continuing && how?.keepTake,
        onTake: continuing ? undefined : how?.onTake,
        pause: how?.pause,
        compare: continuing
          ? undefined
          : (browser, own) => latest.current.how?.compare?.(browser, own),
      }),
    enough: voice.enough,
    record: voice.record,
    /** The second listener needs some seconds to get ready. */
    prepare: wakeEar,
    /** What has been understood so far. It can still change. */
    hearing,
    countdown,
    canReplay,
    replay: voice.replay,
    replaying: mode === 'replaying',
    forgetTake: voice.forgetTake,
    speaking: mode === 'speaking' || mode === 'replaying',
    listening: mode === 'listening',
    canListen: voice.canListen,
    canRecord: !!localRecorder(),
    canAssess: !!localEar(),
    checking: found === undefined,
    reconnect,
    canSpeak: voice.canSynthesize || Object.keys(clips).length > 0,
    error: mode === 'speaking' || mode === 'listening' || mode === 'replaying' ? null : mode,
  };
}
