import React, { useEffect, useRef, useState, type ComponentProps } from 'react';
import {
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type TextInput,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { doingFor } from '../mascots/doing';
import { Performer } from '../mascots/Mascot';
import { Bubble, Said } from '../ui/Bubble';
import type { Cue } from '../mascots/show';
import { MainKey, Pill } from '../ui/Key';
import { motion } from '../ui/motion';
import { c, face } from '../ui/paint';
import { Mixed, Span, Text } from '../ui/Text';
import { useRoom, useWide } from '../ui/Theme';
import { acted, arriving, echoOf, isLetter } from './aloud';
import { keyText } from './answer-text';
import { Choices } from './Choices';
import { LessonHead, s } from './design';
import { dictate, phrasePause, spokenAnswer, speechFirst } from './dictation';
import { PAUSE, THINKING } from './ear';
import {
  arguable,
  currentTask,
  evaluate,
  instant,
  modeOf,
  progress,
  ready,
  said,
  tiles,
  type Input,
  type Session,
  type Verdict as Result,
} from './engine';
import { Field, Microphone } from './Field';
import { Foot, Friends, Tool, type Mood } from './Foot';
import { hostOf } from './finish/opening-facts';
import { useGloss } from './Gloss';
import { sameWords } from './grade';
import { focus, release, useKeys } from './keys';
import { localServer, log as note } from './log';
import { marks, spokenWords } from './marks';
import { hasClips, isHeard, needs, type Skill } from './pause';
import { pictures } from './pictures';
import { pronunciationFor, rateTake, type Rating } from './pronunciation';
import { PronunciationNote } from './PronunciationNote';
import { GuestSignal, ListeningLine, OnAir, Recording } from './Recording';
import { Alone, Frame, Scene, Sheet, Talkers, useBody } from './Scene';
import { Scroller } from './Scroller';
import { actors, isGuest, local, type Lang, type Line } from './schema';
import { Letter, Sentence, SpokenLine } from './Speech';
import { cardInput, wordToSpell } from './spelling';
import { Spoken } from './Spoken';
import { completed, framed, isActor, onAir } from './tale';
import { Troupe } from './Troupe';
import { withBlanks } from './Blank';
import { tileRows } from './tile-rows';
import type { useSounds } from './useSounds';
import { useTutor } from './useTutor';
import { Verdict } from './Verdict';
import { useVoice } from './voice';
import { clipKey, companion, taskActor } from './voice-profiles';
import { tracks } from './radio-tracks';
import { savedWordMode, WordAnswer } from './WordAnswer';
import { tileWord } from './words';

/** An exercise has slid in, and then there is a breath. */
const ARRIVAL = 480;
/** From here on nothing has to share its line. */
const AIRY = 810;
/** The verdict has been heard. */
const ECHO = 480;
/** While a new exercise slides in, a tap decides nothing. */
const STRAY = 250;

/** Polish inside a question in another language stands out. */
const quoted = (text: string) =>
  text.split(/(„[^”]+”)/).map((part, i) =>
    i % 2 ? (
      <Span key={i} style={{ color: c.fresh }}>
        {part}
      </Span>
    ) : (
      part
    )
  );

type Props = {
  session: Session;
  sounds: ReturnType<typeof useSounds>;
  lang: Lang;
  clips: Record<string, string>;
  reduced?: boolean;
  onExit: () => void;
  update: (x: Session) => void;
  advance: (r: Result, input?: Input) => void;
  /** Wordings already accepted for this task. */
  accepted?: string[];
  /** The learner cannot listen now, so nothing starts by itself. */
  quiet?: boolean;
  /** Answer spoken turns in writing during a speaking pause. */
  noSpeaking?: boolean;
  cannot: (skill: Skill) => void;
  expire: () => void;
};
export function Player({
  session,
  sounds,
  lang,
  clips,
  reduced,
  accepted,
  quiet,
  noSpeaking,
  onExit,
  update,
  advance,
  cannot,
  expire,
}: Props) {
  const { lesson, result, log, deadline, preview } = session;
  const task = currentTask(session);
  const spelling = wordToSpell(task);
  const [preferred] = useState(() => (spelling ? savedWordMode() : null));
  const input = cardInput(session.input, spelling, preferred);
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { width, height } = useWindowDimensions();
  const wide = useWide();
  const body = useBody();
  const room = useRoom();
  const [heard, setHeard] = useState<{ text: string; continued?: boolean }>();
  const [rating, setRating] = useState<Rating>();
  const assess = !deadline && lesson.id !== 'jump' && !task.expansion;
  const [keyboardMic, setKeyboardMic] = useState(false);
  const [model, setModel] = useState(false);
  const [editing, setEditing] = useState<Result>();
  const [unfold, setUnfold] = useState(false);
  const [showTask, setShowTask] = useState(false);
  const field = useRef<TextInput>(null);
  const beforeTake = useRef('');
  const replaceTake = useRef(false);
  /** The tools that few need are open too. */
  const [more, setMore] = useState(false);
  const [why, setWhy] = useState(false),
    [transcript, setTranscript] = useState(false),
    [hinted, setHinted] = useState(input.helped),
    [typing, setTyping] = useState(false);
  const echo = useRef<ReturnType<typeof setTimeout>>(undefined);
  const setInput = (patch: Partial<typeof input>) => {
    const next = { ...input, ...patch };
    // Typing the same words back must never bring a discarded assessment back.
    if (patch.text !== undefined || patch.mode !== undefined) {
      delete next.partial;
      voice.forgetTake();
      setHeard(undefined);
      setRating(undefined);
    }
    update({ ...session, input: next });
  };
  const isOpen = 'sample' in task;
  const draft = (): Input =>
    replaceTake.current ? { ...input, text: beforeTake.current, partial: undefined } : input;
  const voice = useVoice(
    (text) => {
      if (result || waiting) return;
      const base = draft();
      const { input: next, result: match } = spokenAnswer(task, base, text, accepted);
      if (!base.partial) beforeTake.current = base.text;
      replaceTake.current = false;
      // The audio of a continuation covers only the last part, not the combined sentence.
      setHeard({ text: next.text, continued: base.partial });
      if (match) return answer(match, next);
      update({ ...session, input: next });
    },
    clips,
    {
      keepTake: assess,
      onTake:
        assess && localServer
          ? (blob, words, signal) =>
              void rateTake(blob, pronunciationFor(task, words, accepted), signal, setRating)
          : undefined,
      phrase:
        'answers' in task && !task.transcribe
          ? (text) => phrasePause(task, dictate(task, draft(), text).text)
          : undefined,
      pause: isOpen ? 2 * PAUSE : undefined,
      complete: (text) => !!spokenAnswer(task, draft(), text, accepted).result,
      compare(browser, own) {
        const expected =
          task.kind === 'speak' ? task.answers[0] : (task.expansion ?? spelling ?? '');
        if (expected) void note({ kind: 'speech', task: task.id, expected, browser, own });
      },
    }
  );
  // A pause can arrive from another tab. A playback failure affects this question alone.
  const reading =
    task.byEar &&
    lesson.kind !== 'listen' &&
    lesson.kind !== 'radio' &&
    !(task.transcribe && result) &&
    (quiet || !voice.canSpeak || voice.error === 'audio');
  const t = reading ? currentTask(session, true) : task;
  const { setBusy } = sounds;
  React.useLayoutEffect(() => {
    setBusy(voice.speaking || voice.listening);
  }, [setBusy, voice.speaking, voice.listening, voice.error]);
  useEffect(() => () => setBusy(false), [setBusy]);
  const { prepare } = voice;
  const isText = !('options' in t) && t.kind !== 'pairs';
  useEffect(() => {
    if (isText && !noSpeaking && !t.transcribe) prepare();
  }, [isText, noSpeaking, prepare, t.transcribe]);
  function speak(lines: Line[], slow = false, clean = false) {
    sounds.setBusy(true);
    // Isolated turns, hints and slow replays always use the clear studio takes.
    voice.speak(lines, slow, !clean && lines === sound ? track : undefined);
  }
  /** Whoever taps a word wants to hear it now, and not the rest of the sentence. */
  function tapped(word: string) {
    clearTimeout(echo.current);
    setSoon(false);
    if (voice.speaking) voice.stop();
    sounds.setBusy(false);
    sounds.word(word);
  }
  // The expression in question can be translated once the answer is in.
  const asked = result ? { ...t, noGloss: undefined } : t;
  const { frame, gloss, tooltip, open, hide, touch } = useGloss(lesson, asked, lang, tapped);
  const [remaining, setRemaining] = useState(() =>
    deadline ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : 0
  );
  useEffect(() => {
    if (!deadline) return;
    const interval = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) expire();
    }, 250);
    return () => clearInterval(interval);
  }, [deadline, expire]);
  useEffect(() => () => clearTimeout(echo.current), []);
  const isAudio = isHeard(t, lesson.kind);
  // The one the learner sees is the one who reads.
  const alone = !t.listen && !t.lines && !hasClips(t);
  const actor = alone ? companion(t) : taskActor(t, lesson);
  const sound: Line[] | undefined = t.listen ? [[actor, t.listen]] : isAudio ? t.lines : undefined;
  const track = sound && tracks[t.id];
  const guest = sound?.find(([who]) => isGuest(who))?.[0];
  /** A broadcast comes from one studio, whoever is talking. */
  const host = lesson.kind === 'radio' ? hostOf(lesson) : undefined;
  const pair = sound && onAir(sound, host);
  const home = pair?.at ?? host;
  const onStage = actors[isAudio && isActor(sound?.[0][0]) ? sound[0][0] : actor];
  const check = lesson.id === 'jump';
  const [born] = useState(() => Date.now());
  const timed = !!deadline;
  const first = sound ? undefined : arriving(t);
  /** The character is about to say its sentence. */
  const [soon, setSoon] = useState(
    !!first && !result && !quiet && !check && !timed && sounds.enabled && voice.canSpeak
  );
  // Stop the current line and pending autoplay once, leaving manual replay available.
  useEffect(() => {
    if (!quiet) return;
    clearTimeout(echo.current);
    setSoon(false);
    if (voice.speaking) voice.stop();
  }, [quiet]);
  /** A talk is acted by those who have a voice of their own. */
  const talking =
    check || timed || !voice.canSpeak || !sounds.enabled
      ? undefined
      : acted(t, (...line) => !!clips[clipKey(...line)]);
  const opening = useRef(() => {
    if (soon) {
      echo.current = setTimeout(() => {
        setSoon(false);
        speak([[actor, first!]]);
      }, ARRIVAL);
    } else if (sound && !result && !quiet && (!t.byEar || sounds.enabled)) speak(sound);
    else if (talking && !result && !quiet) echo.current = setTimeout(() => speak(talking), ARRIVAL);
  });
  // A recording starts by itself, and so does a sentence. The player is mounted anew for every
  // exercise.
  useEffect(() => opening.current(), []);
  const hasAudioChoice = hasClips(t);
  const tutor = useTutor(isOpen);
  const { waiting } = tutor;
  const dialogue = t.kind === 'talk' || t.byVoice || !!t.previous;
  const disabled = waiting || !!result;
  const words = tiles(t);
  const mode = modeOf(t, input);
  const paired = t.kind === 'pairs';
  const oneTap = instant(t) || paired;
  const canCheck = ready(t, input, accepted);
  const unfinished = input.partial && !result && !voice.listening;
  const resume = unfinished && voice.canListen;
  const retry = result?.verdict === 'retry';
  const forgot = spelling && retry && !input.text.trim();
  const compare = result?.verdict === 'compare';
  /** Right answers in a row before this one. */
  const before = log.length - 1 - log.findLastIndex((a) => a.verdict !== 'correct');
  function reveal() {
    setTranscript(true);
    if (!result) setInput({ helped: true });
  }
  function answer(r: Result, next: Input = input) {
    Keyboard.dismiss();
    clearTimeout(echo.current);
    // The verdict does not wait for the end of a talk.
    if (voice.listening || (voice.speaking && !sound)) voice.stop();
    if (!sound) sounds.setBusy(false);
    setSoon(false);
    hide();
    if (deadline && Date.now() >= deadline) return expire();
    if (t.kind !== 'pairs' && r.verdict !== 'compare' && !(sound && voice.speaking)) {
      if (r.verdict === 'correct') sounds.cue('right', before + 1);
      else sounds.cue('wrong');
    }
    if (check || timed) return advance(r, next);
    update({ ...session, input: next, result: r });
    // The whole sentence is worth hearing, with the right word in it.
    const recorded = (text: string) => !!clips[clipKey(actor, text)];
    const whole = echoOf(t, r.answer ?? said(t, next), recorded);
    // The character says the line that the learner has chosen for him.
    const line: Line | undefined = r.reply
      ? [actor, r.reply]
      : (completed(t) ?? (whole ? [actor, whole] : undefined));
    if (line && (r.verdict === 'correct' || r.reply) && sounds.enabled && !quiet && voice.canSpeak)
      echo.current = setTimeout(() => speak([line]), ECHO);
    // Otherwise the chosen word is heard, after the verdict.
    else if (instant(t) && 'options' in t && !t.expansion) {
      const word = tileWord(t.options[next.picks[0]]);
      if (word) sounds.word(word);
    }
  }
  function pick(picks: number[]) {
    // Nobody has read it yet: this tap was meant for the exercise before.
    if (instant(t) && Date.now() - born < STRAY) return;
    const next =
      reading && task.transcribe ? { text: '', helped: input.helped, picks } : { ...input, picks };
    if (oneTap && ready(t, next)) return answer(evaluate(t, next), next);
    setInput({ picks });
  }
  function revise() {
    voice.stop();
    setEditing(result);
    setWhy(false);
    update({ ...session, input: { ...input, helped: input.helped || why }, result: undefined });
    requestAnimationFrame(() => field.current?.focus());
  }
  function submit() {
    if (result) return advance(result);
    if (waiting || voice.listening || !canCheck) return;
    const r = evaluate(t, input, accepted);
    if (r.verdict === 'correct' || !localServer || !arguable(t, input) || (timed && !isOpen))
      return answer(r);
    // The local check could not accept this wording, so AI decides. Without it the local result
    // stands, unless there is none, or the learner has put the check off.
    void tutor.ask(session, lang, (opinion, skipped) => {
      if (opinion) return answer({ ...opinion, learn: opinion.verdict === 'correct' && !dialogue });
      // Here the answers wait for a check, so without one they go on waiting.
      if (!isOpen && !skipped && lesson.id !== 'drafts') return answer(r);
      const feedback = [
        skipped ? '' : tr('AI сейчас недоступен.', 'AI is unavailable now.'),
        preview
          ? ''
          : tr(
              'Проверить ответ позже можно в Центре занятий.',
              'You can have your answer checked later in Practice.'
            ),
      ];
      answer({ verdict: 'compare', feedback: feedback.join(' ').trim() || undefined });
    });
  }
  useKeys((key) => {
    if (key === 'Escape' && open) {
      hide();
      return true;
    }
    if (key !== 'Enter' || focus() === 'control') return;
    if ((aloud || voice.listening) && !result) listen();
    else submit();
    return true;
  });
  const repeating = t.kind === 'speak' && !!t.listen;
  const withText =
    !!result || transcript || (repeating && (!voice.canSpeak || voice.error === 'audio'));
  const bank =
    isText && mode === 'bank' && 'answers' in t
      ? tileRows(words, t.answers, wide ? 744 : width - 32, room !== 'full' && !wide)
      : undefined;
  const unread = !!sound && !transcript && !(t.listen && !t.transcribe && result);
  const right = result?.verdict === 'correct';
  const run = result ? (right ? before + 1 : 0) : before;
  const party = right && run > 0 && run % 5 === 0;
  // Every fourth right answer in a row is worth a leap, and so is a full five.
  const cue: Cue | undefined =
    !result || compare
      ? undefined
      : {
          act: retry ? 'try_again' : party || run % 4 === 0 ? 'lesson_complete' : 'correct',
          id: 'answer',
        };
  // After the reaction the character stays glad or sorry until the learner goes on.
  const feels = cue && (retry ? 'sorry' : 'glad');
  const busy = voice.listening ? 'hear' : waiting ? 'think' : feels;
  const shared = { cue, busy, doing: doingFor(t, lesson.kind), start: log.length * 3 } as const;
  const figure = (
    <Performer
      key={onStage}
      presenter={{ id: onStage, reduced }}
      size="fill"
      talking={voice.speaking && !voice.replaying}
      {...shared}
      onPoke={release}
    />
  );
  const play = (text: string) => speak([[actor, text]]);
  const master = lesson.id === '09c' && t.id === '09.11';

  // In a short window the written alternative must leave room for the answers.
  const compactReading = !wide && room !== 'full' && t.kind === 'choice' && !!(quiet || reading);
  // One line usually fits beside the character. In compact mode even one gets the full width.
  const told = [...(t.lines ?? []), ...(t.fill ? [(result && completed(t)) || t.fill] : [])];
  const talk = !isAudio && told.length > (compactReading ? 0 : 1) ? told : undefined;
  const spoken = t.lines && !talk && !isAudio ? t.lines[0] : undefined;
  const letter = isLetter(t, compactReading);
  const readBelow = compactReading && talk && (talk.length > 2 || !framed(talk));
  const cast = pair ?? (readBelow ? onAir(talk) : undefined);
  /** Two lines of a headline would push the answers off a phone. */
  const headline = local(t.prompt, lang).length;
  /** So many lines that a phone needs all its room. */
  const crowd = !wide && !!talk && (talk.length > 2 || compactReading);
  /** A story above three answers: on a phone all of them have to be in sight. */
  const story = !wide && oneTap && !paired && (!!talk || letter);
  /** With enough room a short talk is a picture of a comic. */
  const picture = talk && room === 'full' ? framed(talk) : undefined;
  /** On a laptop two people make room for a longer talk between them. */
  const beside = wide && picture?.on.length === 2 && talk!.length > 2;
  const tallest = !!picture && (picture.on.length > 2 || (beside && talk!.length > 3));
  /** The window of a laptop is not high enough for the talk and for three big options. */
  const snug = wide && (!!talk || letter) && height < 860;
  const lowWindow = wide && height < 780;
  const low = crowd || room !== 'full' || ((!!picture || letter) && headline > 26);
  const list = (lines: Line[], sides?: NonNullable<typeof picture>['sides']) =>
    lines.map((line, i) => (
      <Spoken
        key={i}
        line={line}
        reduced={reduced}
        talking={voice.speaking && voice.activeLine === line}
        reached={voice.reached}
        small={crowd}
        under={sides?.[i]}
        beside={beside}
        onPlay={() => speak([line])}
      >
        {(upTo) => withBlanks(line[1], (part) => gloss(part, upTo, !!sound && width < 450))}
      </Spoken>
    ));
  const title =
    t.kind === 'order' && mode === 'keys' && t.part === 'tiles'
      ? t.listen
        ? tr('Повтори услышанное.', 'Repeat what you hear.')
        : tr('Как это по-польски?', 'How do you say it in Polish?')
      : typeof t.prompt === 'string'
        ? gloss(t.prompt)
        : quoted(local(t.prompt, lang));
  const again = log.findLast((a) => a.id === t.id);
  const tip = editing ?? (isOpen && again?.verdict === 'retry' ? again : undefined);
  // A long note in a narrow bubble can push even the Check button off a phone.
  const compact = isText && !wide && (room !== 'full' || width < 375);
  const brief =
    isOpen &&
    !sound &&
    !talk &&
    !t.context &&
    ((!spoken && (compact || headline > 120)) ||
      (compact && (result || tip || (spoken?.[1].length ?? 0) > 85)));
  const collapsed = compact && isOpen && (result || (tip && !showTask));

  const heardIn = (sound: Line[]) => ({
    ...{ lang, sound, voice, speak },
    onClean: track?.effects ? () => speak(sound, false, true) : undefined,
    // On a phone it is one of the tools under the answers, until the verdict takes their place.
    onText: unread && (wide || check || timed || result || repeating) ? reveal : undefined,
    note: check ? tr('без балла', 'no point') : undefined,
  });
  /** What the character says. */
  function speech() {
    const shared = { lang, voice, speak, gloss, soon };
    if (brief)
      return (
        <Bubble>
          <Said length={200}>{local(lesson.title, lang)}</Said>
        </Bubble>
      );
    if (sound && t.listen && withText && !t.transcribe && (!repeating || result))
      return <SpokenLine {...shared} line={sound[0]} onSlow={() => speak(sound, true)} />;
    if (sound) return <Recording {...heardIn(sound)} />;
    if (spoken) return <SpokenLine {...shared} line={spoken} />;
    return (
      <Sentence
        {...shared}
        {...{ task: t, actor, reduced }}
        word={
          right && 'answers' in t ? (result.answer ?? said(t, input)) : result && keyText(t, lang)
        }
        small={bank?.small || (!!spelling && !wide && height < (result ? AIRY : 620))}
      />
    );
  }
  // Without anything else to say, the character reads out the task itself.
  const inBubble = !brief && !sound && !spoken && !talk && !t.context && !paired;

  function write(withMic = false) {
    voice.stop();
    setKeyboardMic(withMic);
    setTyping(true);
    setInput({ mode: 'keys' });
    requestAnimationFrame(() => field.current?.focus());
  }
  function listen() {
    if (voice.listening) return voice.enough();
    beginTake(false);
  }
  function beginTake(replace: boolean) {
    clearTimeout(echo.current);
    setSoon(false);
    if (!voice.canListen) return write(true);
    replaceTake.current = replace;
    setRating(undefined);
    Keyboard.dismiss();
    sounds.clear();
    setKeyboardMic(false);
    if (mode === 'bank') {
      setTyping(true);
      setInput({ mode: 'keys' });
    }
    voice.listen(!!input.partial && !replace);
  }
  const oral = speechFirst(t) && !noSpeaking && !t.transcribe;
  const hasTake = heard?.text === input.text;
  const review = hasTake && !isOpen && !result && !unfinished && !voice.listening;
  const showRating =
    assess && hasTake && !heard?.continued && !unfinished && !review && !voice.listening;
  // The browser can finish a word before the local recorder receives microphone permission.
  // If no final audio chunk arrives, explain why this transcript has no acoustic result.
  useEffect(() => {
    if (!showRating || rating || !voice.canAssess) return;
    const timer = setTimeout(() => setRating({ band: 'unavailable' }), 1500);
    return () => clearTimeout(timer);
  }, [showRating, rating, voice.canAssess]);
  const assessment =
    showRating && mode === 'keys'
      ? (rating ??
        (!localServer || !voice.canAssess ? { band: 'unavailable' as const } : undefined))
      : undefined;
  function replay() {
    clearTimeout(echo.current);
    if (voice.replaying) voice.stop();
    else voice.replay();
  }
  const example = 'answers' in t ? t.answers[0] : 'sample' in t ? t.sample : undefined;
  const showModel = model || (repeating && withText);
  const hearing = voice.listening
    ? voice.hearing && voice.hearing !== THINKING
      ? dictate(t, draft(), voice.hearing).text
      : voice.hearing
    : hasTake || unfinished
      ? input.text
      : '';
  const matches =
    !result && oral && 'answers' in t && hearing && hearing !== THINKING
      ? spokenWords(hearing, t.answers, showModel)
      : undefined;
  // Show the raw transcript under the microphone only if it adds something to the highlighted line.
  const matched = matches
    ?.filter((word) => !word.missed)
    .map((word) => word.text)
    .join(' ');
  /** Asking for a model before submitting counts as a hint. Listening to yourself does not. */
  function hearExample() {
    if (!example) return;
    clearTimeout(echo.current);
    if (!result) {
      setInput({ helped: true });
      setModel(true);
    }
    if (voice.activeLine?.[1] === example) voice.stop();
    else play(example);
  }
  /** An exercise for speaking begins with the microphone. The text field opens when it is needed. */
  const aloud =
    oral &&
    mode === 'keys' &&
    voice.canListen &&
    !typing &&
    !input.text &&
    !result &&
    voice.error !== 'mic';
  const hint = (
    <View style={[ui.hint, motion.appear]}>
      <Ionicons accessible={false} name="bulb" size={20} color={c.goldText} />
      <Mixed style={[s.text, { flexShrink: 1 }]}>{local(t.hint, lang)}</Mixed>
    </View>
  );
  /** What helps in this exercise. `spare`: only a few need it. */
  function tools() {
    if (timed || check || master) return [];
    const all: (ComponentProps<typeof Tool> & { spare?: boolean })[] = [];
    const emptyCard = t.kind === 'flash' && !input.text.trim();
    if (emptyCard)
      all.push({
        icon: 'refresh',
        label: tr('Не помню', 'I forgot'),
        onPress: () => answer({ verdict: 'retry' }),
        disabled: voice.listening || waiting,
      });
    if (!hinted && (!emptyCard || spelling))
      all.push({
        icon: 'bulb-outline',
        label: tr('Подсказка', 'Hint'),
        onPress: () => {
          setHinted(true);
          setInput({ helped: true });
        },
        disabled: waiting,
      });
    if (mode === 'bank' && isText && !waiting)
      all.push({
        icon: 'mic',
        label: tr('Сказать', 'Speak'),
        color: c.soundText,
        onPress: listen,
      });
    if (aloud)
      all.push({
        icon: 'pencil',
        label: tr('Написать', 'Type it'),
        onPress: () => write(),
      });
    if (isText && words.length > 0 && !waiting)
      all.push({
        icon: mode === 'bank' ? 'pencil' : 'apps',
        label: mode === 'bank' ? tr('Написать', 'Type it') : tr('Из слов', 'Word bank'),
        onPress: () => {
          if (mode === 'bank') return write();
          voice.stop();
          Keyboard.dismiss();
          setKeyboardMic(false);
          setInput({ mode: 'bank' });
        },
        spare: true,
      });
    if ((hasAudioChoice && !withText) || (unread && !wide && !repeating))
      all.push({
        icon: 'document-text-outline',
        label: wide ? tr('Показать текст', 'Show text') : tr('Текст', 'Text'),
        onPress: reveal,
        spare: true,
      });
    if (needs(t, lesson.kind, 'listen'))
      all.push({
        icon: 'volume-mute-outline',
        label: tr('Не могу слушать', 'Can’t listen now'),
        spare: repeating,
        onPress: () => {
          voice.stop();
          cannot('listen');
        },
        disabled: waiting,
      });
    if (aloud || needs(t, lesson.kind, 'speak'))
      all.push({
        icon: 'mic-off-outline',
        label: tr('Не могу говорить', 'Can’t speak now'),
        spare: repeating || !!words.length,
        onPress: () => {
          voice.stop();
          cannot('speak');
        },
        disabled: waiting,
      });
    // Four of them are a crowd on a phone.
    if (wide || more || all.length < 4) return all;
    const open = { icon: 'ellipsis-horizontal' as const, label: tr('Ещё', 'More') };
    return [...all.filter((x) => !x.spare), { ...open, onPress: () => setMore(true) }];
  }
  /** `bare`: only the signs, for a low phone. */
  const help = (bare: boolean) => (
    <View style={[ui.pills, wide && ui.widePills]}>
      {tools().map(({ spare: _, ...tool }) => (
        <Tool key={tool.icon} {...tool} bare={bare} flat={story} />
      ))}
    </View>
  );

  const mood: Mood | undefined = result && (retry ? 'wrong' : compare ? 'calm' : 'right');
  // In a wrong sentence only the mistake is marked, not everything around it.
  const marked =
    retry && isText && 'answers' in t
      ? marks(mode === 'bank' ? input.picks.map((i) => words[i]) : [input.text], t.answers)
      : undefined;
  const action = resume ? (
    <MainKey tone="sound" onPress={listen}>
      {tr('Договорить', 'Continue speaking')}
    </MainKey>
  ) : (oneTap || (aloud && !waiting)) && !result ? undefined : (
    <MainKey
      tone={retry ? 'warm' : 'main'}
      disabled={!result && (!canCheck || waiting || voice.listening)}
      onPress={submit}
    >
      {result
        ? retry && isOpen
          ? tr('Исправить', 'Revise')
          : tr('Дальше', 'Continue')
        : waiting
          ? tr('Проверяю…', 'Checking…')
          : tr('Проверить', 'Check')}
    </MainKey>
  );
  /** Most phones have room for three rows of an answer and for the big key too. */
  const airy = height >= AIRY && (bank?.rows ?? 0) < 4;
  const tall =
    room !== 'full' ||
    crowd ||
    story ||
    (paired && !wide) ||
    (!!bank && (bank.small || bank.rows > 2) && !airy);
  const inline = tall && !wide && !!action && !result && !tutor.slow && !more;
  /** While the learner is typing on a phone, there is no room for anything but the button. */
  const typed = room === 'tight' && !wide && !!action && !bank && !t.transcribe;
  /** Tiles say themselves what to do with them. */
  const cramped = !wide && room !== 'full' && !!bank?.small;
  // The more there is to read, the more of the stage belongs to it.
  const narrow =
    compact ||
    bank?.small ||
    (!!spelling && width < 370) ||
    (!sound && local(t.context ?? '', lang).length > 110);
  return (
    <View
      ref={frame}
      style={[s.body, body, motion.screen]}
      onStartShouldSetResponderCapture={touch}
    >
      <Scene
        id={home ? actors[home] : onStage}
        reduced={reduced}
        lit={!!mood && mood !== 'wrong'}
        held={!!result && !spelling}
        size={paired ? 'low' : tallest ? 'high' : 'usual'}
        narrow={narrow}
        figure={talk || paired || pair || letter ? undefined : figure}
        head={
          <LessonHead
            {...{ lang, onExit, sounds, run }}
            floats={!wide}
            {...progress(session)}
            label={local(lesson.title, lang)}
            seconds={timed ? remaining : undefined}
          />
        }
      >
        {talk && picture ? (
          <Frame
            crowd={picture.on.length > 2}
            beside={beside}
            people={
              <Troupe
                stage={{ at: picture.on[0], on: picture.on }}
                apart={beside}
                speaker={voice.activeActor ?? picture.on[0]}
                talking={voice.speaking}
                {...{ reduced, cue }}
                busy={feels || undefined}
              />
            }
          >
            {list(talk, picture.sides)}
          </Frame>
        ) : talk && !readBelow ? (
          <View style={[ui.talk, crowd && ui.crowd]}>{list(talk)}</View>
        ) : letter ? (
          <View style={ui.talk}>
            <Letter task={t} {...{ actor, lang, voice, speak, gloss }} />
          </View>
        ) : paired || (readBelow && !cast) ? (
          <Alone>{figure}</Alone>
        ) : cast ? (
          <Talkers>
            <Troupe
              stage={cast}
              speaker={voice.activeActor ?? 'narrator'}
              talking={voice.speaking}
              guest={
                isGuest(guest) ? (
                  <GuestSignal
                    name={guest}
                    on={voice.activeActor === guest}
                    {...{ lang, reduced }}
                  />
                ) : null
              }
              {...{ reduced, cue }}
              busy={feels || undefined}
            />
          </Talkers>
        ) : (
          speech()
        )}
      </Scene>
      <Sheet content={transcript} dense={bank?.small || room === 'tight' || snug}>
        {sound && pair ? <OnAir {...heardIn(sound)} /> : null}
        <Scroller
          testID="answers"
          style={wide && ui.wideScroll}
          contentContainerStyle={[ui.answers, wide && ui.wideAnswers, !!result && ui.done]}
          onScroll={open ? hide : undefined}
          keyboardShouldPersistTaps="handled"
        >
          {again && !isOpen && !result ? (
            <View style={s.row}>
              <Ionicons accessible={false} name="refresh-circle" size={22} color={c.goldText} />
              <Text style={[s.tag, { color: c.goldText }]}>
                {tr('Ещё раз: здесь была ошибка', 'Once more: this one went wrong')}
              </Text>
            </View>
          ) : null}
          {preview ? <Text style={s.tag}>{tr('Предпросмотр', 'Preview')}</Text> : null}
          {lesson.id === 'duel' ? (
            <Text style={s.tag}>
              {tr('Игрок ', 'Player ') + (session.firstScore === undefined ? '1' : '2')}
            </Text>
          ) : null}
          {readBelow
            ? list(talk)
            : sound && (isAudio || t.transcribe) && transcript
              ? list(sound)
              : null}
          {compact && tip && !result ? (
            <Pill
              icon={showTask ? 'chevron-up' : 'chevron-down'}
              label={
                showTask ? tr('Скрыть задание', 'Hide task') : tr('Показать задание', 'Show task')
              }
              onPress={() => setShowTask(!showTask)}
              style={{ alignSelf: 'flex-start' }}
            />
          ) : null}
          {brief && spoken && !collapsed ? list([spoken]) : null}
          {inBubble || cramped || collapsed || (result && t.transcribe && compact) ? null : (
            <Text
              style={[
                s.title,
                wide && room !== 'tight' ? ui.wideTitle : low && ui.lowTitle,
                headline > 60 && ui.longTitle,
                compact && headline > 60 && ui.shortTitle,
              ]}
            >
              {title}
            </Text>
          )}
          {t.transcribe && sound && t.kind === 'type' ? (
            <ListeningLine task={t} {...{ sound, lang, speak }} answered={!!result} />
          ) : null}
          {t.picture ? (
            <Image
              source={pictures[t.picture]}
              style={ui.image}
              resizeMode="contain"
              accessibilityLabel={tr('Иллюстрация к заданию', 'Exercise illustration')}
            />
          ) : null}
          {voice.error && !(result && voice.error === 'audio') ? (
            <Text accessibilityRole="alert" style={s.error}>
              {
                {
                  audio: reading
                    ? tr(
                        'Звук недоступен. Прочитай текст.',
                        'Audio unavailable. Read the text instead.'
                      )
                    : tr(
                        'Не удалось воспроизвести. Можно открыть текст.',
                        'Audio unavailable. You can read the transcript.'
                      ),
                  mic: spelling
                    ? tr(
                        'Микрофон недоступен. Впиши ответ или собери его по буквам.',
                        'Microphone unavailable. Type your answer or use the letters.'
                      )
                    : tr(
                        'Микрофон недоступен. Впиши ответ.',
                        'Microphone unavailable. Type your answer.'
                      ),
                  silent: tr(
                    'Ничего не слышно. Попробуй ещё раз или напиши ответ.',
                    'Nothing was heard. Try again or type your answer.'
                  ),
                }[voice.error]
              }
            </Text>
          ) : null}
          {t.kind === 'order' &&
          mode === 'keys' &&
          !t.context &&
          !t.listen &&
          !t.lines &&
          !result ? (
            <Text selectable loose style={s.text}>
              {t.words.join(' · ')}
            </Text>
          ) : null}
          {t.previous && !collapsed && !result ? (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: unfold }}
              style={[ui.previous, compact && ui.smallPrevious]}
              onPress={() => setUnfold(!unfold)}
            >
              <View style={s.row}>
                <Text style={[s.tag, { flex: 1 }]}>{tr('Твой ответ', 'Your reply')}</Text>
                <Ionicons
                  accessible={false}
                  color={c.muted}
                  name={unfold ? 'chevron-up' : 'chevron-down'}
                  size={18}
                />
              </View>
              <Text loose numberOfLines={unfold ? undefined : compact ? 1 : 3} style={s.text}>
                {t.previous.answer}
              </Text>
            </Pressable>
          ) : null}
          {tip && !result ? (
            <View
              style={[ui.previous, compact && ui.smallPrevious, { backgroundColor: c.soundSoft }]}
            >
              {tip.reply ? <Text style={s.name}>{tip.reply}</Text> : null}
              <Mixed style={s.text}>
                {tip.verdict === 'compare'
                  ? local(t.hint, lang)
                  : (tip.feedback ?? local(t.hint, lang))}
              </Mixed>
            </View>
          ) : null}
          {matches || (showModel && !result && example) ? (
            <Text selectable style={s.name} accessibilityLiveRegion="polite">
              {matches
                ? matches.map(({ text, missed }, i) => (
                    <React.Fragment key={i}>
                      {i ? ' ' : ''}
                      <Span style={missed ? ui.missing : ui.recognized}>{text}</Span>
                    </React.Fragment>
                  ))
                : example}
            </Text>
          ) : null}
          {!isText || mode === 'bank' ? (
            <Choices
              task={t}
              picks={input.picks}
              onPicks={pick}
              dense={story || snug || lowWindow}
              words={isText ? words : undefined}
              bank={bank}
              right={result ? right : undefined}
              marked={marked?.right}
              lang={lang}
              disabled={disabled}
              play={play}
              say={sounds.word}
              pairSound={(match, n) => sounds.cue(match ? 'right' : 'wrong', n)}
              showText={withText}
            />
          ) : spelling && !disabled ? (
            <WordAnswer
              {...{ lang, input, voice, mode, hearing }}
              answer={spelling}
              spares={t.kind === 'flash' ? t.spares : undefined}
              say={sounds.word}
              ready={canCheck}
              heard={review}
              onInput={setInput}
              onListen={listen}
              onSubmit={submit}
            />
          ) : forgot || (right && t.transcribe && t.context) ? null : aloud ? (
            <Microphone
              lang={lang}
              listening={voice.listening}
              hearing={matched && sameWords(matched, hearing) ? '' : voice.hearing}
              countdown={voice.countdown}
              onPress={listen}
            />
          ) : (
            <Field
              lang={lang}
              inputRef={field}
              text={hearing === THINKING ? tr('Разбираю…', 'One moment…') : hearing || input.text}
              long={isOpen || words.length > 0 || !!(t.transcribe && !t.context)}
              mark={mood}
              heard={review}
              listening={voice.listening}
              countdown={voice.countdown}
              disabled={waiting}
              onText={(text) => {
                setKeyboardMic(false);
                setInput({ text, mode: 'keys' });
              }}
              onSubmit={submit}
              onListen={t.transcribe || unfinished ? undefined : listen}
              loud={oral}
            />
          )}
          {unfinished ? (
            <Text style={s.small} accessibilityLiveRegion="polite">
              {resume
                ? tr(
                    'Записана часть фразы. Договори или допиши ответ.',
                    'Only part of the phrase was recorded. Finish by voice or type the rest.'
                  )
                : tr(
                    'Записана часть фразы. Допиши ответ.',
                    'Only part of the phrase was recorded. Type the rest.'
                  )}
            </Text>
          ) : assessment ? (
            <PronunciationNote
              rating={assessment}
              lang={lang}
              repeat={!result && !waiting && voice.canListen ? () => beginTake(true) : undefined}
              hear={voice.canSpeak ? (word) => speak([[actor, word]], true) : undefined}
              replay={spelling && voice.canReplay ? replay : undefined}
              replaying={voice.replaying}
            />
          ) : hasTake && isOpen && !voice.listening && !result ? (
            <Text style={s.small} accessibilityLiveRegion="polite">
              {tr(
                'Поправь текст или добавь фразу голосом.',
                'Edit the text or dictate another sentence.'
              )}
            </Text>
          ) : null}
          {keyboardMic && mode === 'keys' && !result ? (
            <Text style={s.small} accessibilityLiveRegion="polite">
              {tr(
                'Используй диктовку на польской клавиатуре.',
                'Use dictation on your Polish keyboard.'
              )}
            </Text>
          ) : null}
          {isText &&
          (!spelling || (voice.canReplay && (unfinished || review))) &&
          mode === 'keys' &&
          !voice.listening &&
          !waiting &&
          !timed &&
          !check &&
          (voice.canReplay || (hasTake && !result) || (oral && !isOpen)) ? (
            <View style={ui.takes}>
              {voice.canReplay ? (
                <Pill
                  icon={voice.replaying ? 'stop' : 'play'}
                  label={voice.replaying ? tr('Стоп', 'Stop') : tr('Моя запись', 'My recording')}
                  color={c.soundText}
                  onPress={replay}
                />
              ) : null}
              {example &&
              !spelling &&
              !repeating &&
              voice.canSpeak &&
              (!isOpen || (!result && voice.canReplay)) ? (
                <Pill
                  icon="volume-medium"
                  label={
                    aloud
                      ? tr('Повторить за героем', 'Repeat after me')
                      : tr('Образец', 'Model answer')
                  }
                  color={c.soundText}
                  onPress={hearExample}
                />
              ) : null}
              {hasTake && !result ? (
                <Pill
                  icon="arrow-undo"
                  label={tr('Отменить диктовку', 'Undo dictation')}
                  bare={!wide && (voice.canReplay || width < 375)}
                  onPress={() => {
                    setInput({ text: beforeTake.current });
                  }}
                />
              ) : null}
            </View>
          ) : null}
        </Scroller>
      </Sheet>
      {party ? <Friends of={onStage} reduced={reduced} /> : null}
      <Foot
        mood={mood}
        low={room === 'tight'}
        slim={(story || lowWindow) && oneTap && !result}
        dense={tall}
        opened={why}
        action={action}
        inline={inline}
        above={hinted && !result && !typed ? hint : undefined}
      >
        {result && mood ? (
          <Verdict
            {...{ task: t, lang, result, mood, input, marked, actor, run }}
            place={log.length}
            why={why || master}
            onWhy={() => setWhy(true)}
            onEdit={isOpen && !retry && !master ? revise : undefined}
            play={voice.canSpeak ? play : undefined}
            speaking={voice.speaking}
            onProtest={
              retry &&
              isText &&
              !t.transcribe &&
              canCheck &&
              (mode !== 'bank' || arguable(t, input)) &&
              !preview
                ? () => advance({ verdict: 'correct', learn: true })
                : undefined
            }
          />
        ) : resume ? (
          <Pill icon="refresh" label={tr('Заново', 'Start over')} onPress={() => beginTake(true)} />
        ) : tutor.slow ? (
          <Pill
            icon="time-outline"
            label={
              preview
                ? tr('Не ждать', 'Don’t wait')
                : tr('Не ждать, проверить позже', 'Don’t wait, check later')
            }
            onPress={tutor.skip}
          />
        ) : typed ? null : (
          help(inline || (!wide && (more || room === 'tight')))
        )}
      </Foot>
      {tooltip}
    </View>
  );
}

const ui = StyleSheet.create({
  // Room for the ring around the field that is being written in.
  wideScroll: { marginHorizontal: -8 },
  answers: { gap: 14, paddingHorizontal: 16, paddingBottom: 6 },
  wideAnswers: { gap: 16, paddingHorizontal: 8 },
  // Air between the last answer and the verdict.
  done: { paddingBottom: 16 },
  recognized: { color: c.rightInk, fontWeight: '800', textDecorationLine: 'underline' },
  missing: { color: c.muted },
  takes: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' },
  previous: { gap: 4, padding: 14, borderRadius: 16, backgroundColor: c.soft },
  smallPrevious: { paddingVertical: 8, paddingHorizontal: 10 },
  shortTitle: { fontSize: 17, lineHeight: 23 },
  wideTitle: { fontSize: 28, lineHeight: 37 },
  lowTitle: { fontSize: 22, lineHeight: 29 },
  // A whole instruction, and not a headline: it is read like a sentence.
  longTitle: { ...face, fontSize: 20, lineHeight: 27, fontWeight: '700' },
  talk: { flex: 1, gap: 10, paddingHorizontal: 16, paddingTop: 8 },
  crowd: { gap: 6, paddingTop: 4 },
  image: { width: '100%', height: 150, borderRadius: 20 },
  pills: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  // The sign, and not the air around it, stands under the answers.
  widePills: { justifyContent: 'flex-start', marginLeft: -12 },
  hint: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: c.goldSoft,
  },
});
