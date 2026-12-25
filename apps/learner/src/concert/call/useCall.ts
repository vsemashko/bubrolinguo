import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import {
  heard,
  interrupted,
  missed,
  nodded,
  open,
  pickedUp,
  poked,
  react,
  replied,
  resumed,
  retyped,
  sent,
  settled,
  spoken,
  takesAnswer,
  waved,
} from './call-steps';
import type { Input, Session, Verdict } from '../engine';
import { localServer } from '../log';
import type { Lang, Line } from '../schema';
import type { useSounds } from '../useSounds';
import { useVoice } from '../voice';

/** The first words wait until the picture is there. */
const HELLO = 700;
/** What was heard can be taken back for so long. It is also time enough for a nod. */
export const HOLD = 2200;
/** It takes the headphones off before it nods. */
const SLIP = 400;
/** A thought that is over at once does not look like one. */
const THOUGHT = 1200;
/** How long it waves, and how much of the last wave is seen before the call ends. */
const WAVE = 1900;
const LAST_WAVE = 1300;
/** The learner can go on after a pause, until what was heard has gone off. */
const patient = { stays: true };
/** Nobody has been silent for so short a time: the browser has refused the microphone. */
const AT_ONCE = 400;
/** A microphone that works waits longer than this for the first word. */
const SILENCE = 3000;
/** How long a line stays when no voice reads it. */
const reading = (text: string) => 900 + text.length * 62;
const nap = (ms: number) => new Promise((done) => setTimeout(done, ms));
/** Does something in a while. The effect that is left behind calls it off. */
function later(ms: number, act: () => void) {
  const timer = setTimeout(act, ms);
  return () => clearTimeout(timer);
}

async function post(body: object, signal: AbortSignal) {
  const response = await fetch('/concert/tutor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  return response.ok ? await response.json() : null;
}

/** Opens the AI connection ahead of the question. A question that was dropped closes it. */
const warm = () => {
  if (localServer) void fetch('/concert/tutor/warm', { method: 'POST' }).catch(() => undefined);
};

type Question = { text: string; reply: Promise<Verdict>; done?: boolean; stop: () => void };

/** The course of a call: when somebody speaks, listens or thinks. call-steps.ts knows what comes next. */
export function useCall({
  session,
  sounds,
  lang,
  clips,
  quiet,
  update,
  advance,
}: {
  session: Session;
  sounds: ReturnType<typeof useSounds>;
  lang: Lang;
  clips: Record<string, string>;
  /** The learner cannot listen now, so the lines are only read. */
  quiet?: boolean;
  update: (s: Session) => void;
  advance: (r: Verdict, input?: Input) => void;
}) {
  const { actor } = session.lesson;
  const [call, setCall] = useState(() => open(session));
  const [since, setSince] = useState(() => (call.step === 'ringing' ? undefined : Date.now()));
  const [before] = useState(session.ms ?? 0);
  const [mute, setMute] = useState(!!quiet);
  const [away, setAway] = useState(false);
  /** The microphone opens by itself once the learner has pressed it. */
  const [presses, setPresses] = useState(0);
  /** The learner has switched it off, perhaps because somebody has come in. It waits for a tap. */
  const [off, setOff] = useState(false);
  /** The text field: for one correction, or instead of the microphone. */
  const [typing, setTyping] = useState<'once' | 'always'>();
  const [draft, setDraft] = useState('');
  /** A new field takes the keyboard. */
  const [field, setField] = useState(0);
  const [help, setHelp] = useState(0);
  const question = useRef<Question>(undefined);
  const voice = useVoice(understand, clips, patient);
  const writes = !!typing || !voice.canListen;

  const { setBusy } = sounds;
  useLayoutEffect(() => {
    setBusy(voice.speaking || voice.listening);
  }, [setBusy, voice.speaking, voice.listening, voice.error]);
  useEffect(
    () => () => {
      setBusy(false);
      forget();
    },
    [setBusy]
  );
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) =>
      setAway(state !== 'active')
    );
    return () => subscription.remove();
  }, []);
  useEffect(warm, [session.log.length]);
  const { prepare } = voice;
  useEffect(() => prepare(), [prepare]);

  const line = call.step === 'speaking' ? call.lines[call.at] : undefined;
  useEffect(() => {
    if (!line || away) return;
    const pause = call.said.length > 1 ? 0 : HELLO;
    const timer = setTimeout(
      () => (mute ? setCall(spoken) : say(line)),
      pause + (mute ? reading(line[1]) : 0)
    );
    return () => clearTimeout(timer);
  }, [line, away, mute]);
  const talked = useRef(false);
  useEffect(() => {
    const over = talked.current && !voice.speaking;
    talked.current = voice.speaking;
    // The call goes on without a voice, as subtitles.
    if (voice.error === 'audio') setMute(true);
    else if (over && !away) setCall(spoken);
  }, [voice.speaking, voice.error]);

  const listens =
    call.step === 'turn' && presses > 0 && !off && !writes && !voice.speaking && !away;
  const opened = useRef({ presses, byItself: false, at: 0 });
  useEffect(() => {
    if (!listens || voice.listening) return;
    opened.current = { presses, byItself: presses === opened.current.presses, at: Date.now() };
    voice.listen();
  }, [listens, presses]);
  useEffect(() => {
    if (voice.error !== 'mic' && voice.error !== 'silent') return;
    const { byItself, at } = opened.current;
    const lasted = Date.now() - at;
    // Some browsers want a tap before every answer. The key waits for it.
    if (!call.missed && byItself && lasted < AT_ONCE) return;
    // Whoever reads the hint or is still thinking is not asked again. The key waits here as well.
    if (lasted > SILENCE && (help || call.missed)) return;
    if (call.missed) setTyping('always');
    setCall((c) => missed(c, actor));
  }, [voice.error]);

  const goesOn = resumed(call, voice.hearing) !== call;
  useEffect(() => {
    if (!goesOn) return;
    forget();
    warm();
    setCall((c) => resumed(c, voice.hearing));
  }, [goesOn]);

  useEffect(() => {
    if (call.step === 'waving') return later(LAST_WAVE, () => setCall(waved));
    if (call.step === 'sending') return later(HOLD, () => void submit(call.heard));
  }, [call.step]);
  useEffect(() => {
    if (call.step === 'sending') return later(SLIP, () => setCall(nodded));
  }, [call.step]);
  useEffect(() => {
    if (call.cue?.act === 'welcome') return later(WAVE, () => setCall(settled));
  }, [call.cue]);

  /** A word that is still being read makes room first. Later it would take the line with it. */
  function say(line: Line) {
    setBusy(true);
    voice.speak([line]);
  }
  function hush() {
    if (voice.speaking || voice.listening) voice.stop();
  }
  function forget() {
    question.current?.stop();
    question.current = undefined;
  }
  /** The tutor starts to read before the answer goes off, so the character thinks for less time. */
  function ask(text: string) {
    question.current?.stop();
    const request = new AbortController();
    const asked = { ...session, input: { ...session.input, text } };
    const reply = react(asked, lang, localServer ? post : undefined, { signal: request.signal });
    const mine: Question = { text, reply, stop: () => request.abort() };
    void reply.then(() => (mine.done = true));
    question.current = mine;
    return mine;
  }
  function understand(text: string) {
    ask(text);
    setCall((c) => heard(c, text));
  }
  async function submit(text: string) {
    const said = text.trim();
    if (!said || !takesAnswer(call)) return;
    hush();
    const mine = question.current?.text === said ? question.current : ask(said);
    setCall((c) => sent(c, said));
    setDraft('');
    setHelp(0);
    if (typing === 'once') setTyping(undefined);
    const [verdict] = await Promise.all([mine.reply, nap(mine.done ? 0 : THOUGHT)]);
    // The learner has hung up meanwhile.
    if (question.current !== mine) return;
    question.current = undefined;
    const input = { ...session.input, text: said, helped: help > 0 };
    setCall((c) => replied(c, session, verdict));
    // After the last answer the session stays open until the goodbye is over.
    if (session.queue.length > 1) advance(verdict, input);
    else update({ ...session, input, result: verdict });
  }
  /** What was heard goes into the text field instead of to the character. */
  function retype(field: 'once' | 'always') {
    forget();
    hush();
    warm();
    setDraft(call.heard);
    setTyping(field);
    setCall(retyped);
  }
  return {
    call,
    voice,
    mute,
    writes,
    draft,
    setDraft,
    field,
    help,
    setHelp,
    submit,
    /** Reads a line once more, or the sample. */
    play: (text: string) => say([actor, text]),
    /** A tap on the character. It keeps its mouth shut while somebody speaks. */
    poke: () => setCall((c) => poked(c, actor, !voice.speaking && !voice.listening)),
    /** Time of the call so far, without the ringing. */
    time: () => (since ? before + Date.now() - since : 0),
    answer() {
      setSince(Date.now());
      setCall((c) => pickedUp(c, session));
    },
    /**
     * The microphone button. It cuts the character short or takes an answer back. While it is on,
     * a tap sends what has been heard without waiting for a pause.
     */
    speak() {
      if (voice.listening && voice.hearing) return void submit(voice.hearing);
      setOff(voice.listening);
      if (voice.listening) return voice.stop();
      hush();
      forget();
      setTyping(undefined);
      setPresses(presses + 1);
      setCall((c) => (c.step === 'sending' ? retyped(c) : interrupted(c)));
    },
    /** Opens the text field. The microphone closes it again. */
    type() {
      if (call.step === 'sending') return retype('always');
      if (voice.hearing) setDraft(voice.hearing);
      if (voice.listening) voice.stop();
      setTyping('always');
    },
    /** A letter that was typed beside the field goes into it. */
    write(letter: string) {
      if (voice.listening) voice.stop();
      setDraft((writes ? draft : voice.hearing && voice.hearing + ' ') + letter);
      setTyping(typing ?? 'always');
      setField(field + 1);
    },
    retype: () => retype('once'),
    hangUp() {
      forget();
      hush();
      setCall((c) => ({ ...c, step: 'over' }));
    },
  };
}
