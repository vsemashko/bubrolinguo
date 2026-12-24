import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  StyleSheet,
  Image,
  Platform,
  Keyboard,
  type GestureResponderEvent,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from '../Button';
import { Mascot } from '../mascots/Mascot';
import { cast } from '../mascots/cast';
import { actors, local, type Lang, type Line, type Task, type Option } from './schema';
import { taskActor } from './voice-profiles';
import {
  arguable,
  currentTask,
  evaluate,
  instant,
  modeOf,
  ready,
  tiles,
  tutorRequest,
  type Input,
  type Session,
  type Verdict,
} from './engine';
import { glossParts } from './words';
import type { useSounds } from './useSounds';
import { focus, hasKeys, release, useKeys } from './keys';
import { Choices } from './Choices';
import { useVoice } from './voice';
import { pictures } from './pictures';
import { Close, Meter, Tap, s, pale, ink, green, line, muted } from './design';

function keyText(t: Task, lang: Lang) {
  const opt = (o: Option) =>
    typeof o === 'object' && 'audio' in o
      ? o.audio
      : typeof o === 'object' && 'image' in o
        ? {
            bus: 'autobus',
            train: 'pociąg',
            bike: 'rower',
            bag: 'plecak',
            book: 'książka',
            chair: 'krzesło',
            phone: 'telefon',
            window: 'okno',
            door: 'drzwi',
            table: 'stół',
          }[o.image]
        : local(o, lang);
  if ('options' in t) return t.correct.map((i) => opt(t.options[i])).join(' · ');
  if ('pairs' in t) return t.pairs.map(([a, b]) => opt(a) + ' → ' + opt(b)).join('\n');
  if ('answers' in t) return t.answers[0];
  return t.sample;
}
type Props = {
  session: Session;
  sounds: ReturnType<typeof useSounds>;
  lang: Lang;
  clips: Record<string, string>;
  reduced?: boolean;
  onExit: () => void;
  update: (x: Session) => void;
  advance: (r: Verdict, input?: Input) => void;
  /** Wordings already accepted for this task. */
  accepted?: string[];
  expire: () => void;
};
export function Player({
  session,
  sounds,
  lang,
  clips,
  reduced,
  accepted,
  onExit,
  update,
  advance,
  expire,
}: Props) {
  const { lesson, input, result, log, deadline, preview } = session;
  const t = currentTask(session);
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [waiting, setWaiting] = useState(false),
    [slow, setSlow] = useState(false),
    [heard, setHeard] = useState('');
  const [why, setWhy] = useState(false),
    [transcript, setTranscript] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const setInput = (patch: Partial<typeof input>) =>
    update({ ...session, input: { ...input, ...patch } });
  const voice = useVoice((text) => {
    const next: Input = { ...input, text, mode: 'keys' };
    const r = evaluate(t, next, accepted);
    // A misheard word is not a mistake, so only a match is graded without asking.
    if (t.kind === 'speak' && r.verdict === 'correct') return answer(r, next);
    setHeard(text);
    setInput(next);
  }, clips);
  const { setBusy } = sounds;
  React.useLayoutEffect(() => {
    setBusy(voice.speaking || voice.listening);
  }, [setBusy, voice.speaking, voice.listening, voice.error]);
  useEffect(() => () => setBusy(false), [setBusy]);
  function speak(lines: Line[], slow = false) {
    sounds.setBusy(true);
    voice.speak(lines, slow);
  }
  const frame = useRef<View>(null);
  const [bubble, setBubble] = useState<{ label: string; left: number; top: number }>();
  function showWord(e: GestureResponderEvent, key: string) {
    e.stopPropagation();
    release();
    sounds.word(key);
    const { pageX, pageY } = e.nativeEvent;
    const label = lesson.glossary![key][lang];
    frame.current?.measureInWindow((x, y, width) => {
      const left = Math.max(8, Math.min(width - 216, pageX - x - 104));
      const top = pageY - y;
      setBubble({ label, left, top: top < 120 ? top + 18 : top - 100 });
    });
  }
  function gloss(text: string) {
    return glossParts(text, lesson, t).map(({ text: part, key }, i) =>
      key ? (
        <Text key={i} accessibilityRole="button" style={ui.gloss} onPress={(e) => showWord(e, key)}>
          {part}
        </Text>
      ) : (
        part
      )
    );
  }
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
  useEffect(
    () => () => {
      controller.current?.abort();
    },
    []
  );
  const actor = taskActor(t, lesson);
  const speaker = actors[actor];
  const radioSpeaker = actors[voice.activeActor ?? actor];
  const tutor = t.actor ?? lesson.actor;
  const isAudio =
    lesson.kind === 'radio' ||
    lesson.kind === 'listen' ||
    t.id === '05.01' ||
    t.id === '05.02' ||
    t.id === '05.03' ||
    t.id === '02.10' ||
    t.id === '02.11';
  const sound: Line[] | undefined = t.listen ? [[actor, t.listen]] : isAudio ? t.lines : undefined;
  const hasAudioChoice = ('options' in t ? t.options : 'pairs' in t ? t.pairs.flat() : []).some(
    (o) => typeof o === 'object' && 'audio' in o
  );
  const speaking = ['speak', 'flash', 'respond', 'talk'].includes(t.kind);
  const isOpen = 'sample' in t;
  const dialogue = t.kind === 'talk';
  const check = lesson.id === 'jump';
  const timed = !!deadline;
  const disabled = waiting || !!result;
  const words = tiles(t);
  const mode = modeOf(t, input);
  const isText = !('options' in t) && t.kind !== 'pairs';
  const oneTap = instant(t) || t.kind === 'pairs';
  const canCheck = ready(t, input);
  const retry = result?.verdict === 'retry';
  const compare = result?.verdict === 'compare';
  const webTutor =
    Platform.OS === 'web' && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  useEffect(() => {
    // Open the AI connection while the learner is still reading the task.
    if (webTutor && isOpen)
      void fetch('/concert/tutor/warm', { method: 'POST' }).catch(() => undefined);
  }, [webTutor, isOpen]);
  function reveal() {
    setTranscript(true);
    if (!result) setInput({ helped: true });
  }
  function answer(r: Verdict, next: Input = input) {
    Keyboard.dismiss();
    if (voice.listening) voice.stop();
    setBubble(undefined);
    if (deadline && Date.now() >= deadline) return expire();
    if (t.kind !== 'pairs' && r.verdict !== 'compare')
      sounds.cue(r.verdict === 'correct' ? 'right' : 'wrong');
    if (check || timed) return advance(r, next);
    update({ ...session, input: next, result: r });
  }
  function pick(picks: number[]) {
    const next = { ...input, picks };
    if (oneTap && ready(t, next)) return answer(evaluate(t, next), next);
    setInput({ picks });
  }
  function submit() {
    if (result) return advance(result);
    if (waiting || voice.listening || !canCheck) return;
    const r = evaluate(t, input, accepted);
    if (r.verdict === 'correct' || !webTutor || !arguable(t, input) || (timed && !isOpen))
      return answer(r);
    void ask(r);
  }
  /** The local check could not accept this wording, so AI decides. Without it the local result stands. */
  async function ask(local: Verdict) {
    if (controller.current) return;
    if (voice.listening) voice.stop();
    const request = new AbortController();
    controller.current = request;
    setWaiting(true);
    const patience = setTimeout(() => setSlow(true), 4000);
    const timer = setTimeout(() => request.abort(), 30000);
    let r: Verdict = isOpen
      ? {
          verdict: 'compare',
          feedback: tr(
            'AI сейчас недоступен. Ответ сохранён, проверить его можно позже в практике.',
            'AI is unavailable. Your answer is saved and can be checked later in Practice.'
          ),
        }
      : local;
    try {
      const response = await fetch('/concert/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tutorRequest(session, lang)),
        signal: request.signal,
      });
      const data = response.ok ? await response.json() : null;
      if (['retry', 'correct'].includes(data?.verdict) && typeof data.feedback === 'string')
        r = {
          verdict: data.verdict,
          feedback: data.feedback,
          reply: typeof data.reply === 'string' ? data.reply : undefined,
          learn: data.verdict === 'correct' && !dialogue,
        };
    } catch {
      // The fallback above is already an honest result.
    }
    clearTimeout(patience);
    clearTimeout(timer);
    if (controller.current !== request) return;
    controller.current = null;
    setWaiting(false);
    setSlow(false);
    answer(r);
  }
  useKeys((key) => {
    if (key === 'Escape' && bubble) {
      setBubble(undefined);
      return true;
    }
    if (key !== 'Enter' || focus() === 'control') return;
    submit();
    return true;
  });
  const turn = log.length + 1;
  const total = log.length + session.queue.length;
  const feedbackColor = retry ? '#fff1dc' : compare ? '#eef2fc' : pale;
  const withText = !!result || transcript;
  const play = (text: string) => speak([[actor, text]]);
  const master = lesson.id === '09c' && t.id === '09.11';
  return (
    <View
      ref={frame}
      style={s.body}
      onStartShouldSetResponderCapture={() => {
        if (bubble) setBubble(undefined);
        return false;
      }}
    >
      <View style={s.head}>
        <Close label={tr('К урокам', 'Back to lessons')} onPress={onExit} />
        <Pressable
          accessibilityRole="switch"
          accessibilityLabel={tr('Звуки и озвучка слов', 'Sounds and word audio')}
          accessibilityState={{ checked: sounds.enabled }}
          style={s.close}
          onPress={() => {
            release();
            sounds.toggle();
          }}
        >
          <Ionicons
            name={sounds.enabled ? 'volume-medium' : 'volume-mute'}
            color={muted}
            size={23}
          />
        </Pressable>
        <Meter value={turn - 1} total={total} label={local(lesson.title, lang)} />
        <Text style={s.name}>
          {turn}/{total}
        </Text>
        {timed ? (
          <Text style={s.name}>
            {remaining}
            {tr(' с', ' s')}
          </Text>
        ) : null}
      </View>
      <ScrollView
        style={s.body}
        contentContainerStyle={s.center}
        onScroll={bubble ? () => setBubble(undefined) : undefined}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[s.wrap, { flexGrow: 1 }]}>
          <Text style={s.tag}>
            {preview ? tr('Предпросмотр · ', 'Preview · ') : ''}
            {local(lesson.title, lang)}
            {lesson.id === 'duel'
              ? tr(' · Игрок ', ' · Player ') + (session.firstScore === undefined ? '1' : '2')
              : ''}
          </Text>
          <Text style={s.title}>{local(t.prompt, lang)}</Text>
          {t.context ? (
            <View style={ui.context}>
              <Text selectable style={s.name}>
                {typeof t.context === 'string' ? gloss(t.context) : local(t.context, lang)}
              </Text>
            </View>
          ) : null}
          {t.picture ? (
            <Image
              source={pictures[t.picture]}
              style={ui.image}
              resizeMode="contain"
              accessibilityLabel={tr('Иллюстрация к заданию', 'Exercise illustration')}
            />
          ) : null}
          {sound ? (
            <View style={[s.card, s.row]}>
              <Mascot presenter={{ id: radioSpeaker, reduced }} size={82} reaction="idle" />
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={s.tag}>{cast[radioSpeaker].short}</Text>
                <View style={s.flow}>
                  <Tap
                    icon={voice.speaking ? 'stop' : 'volume-high'}
                    selected
                    label={voice.speaking ? tr('Стоп', 'Stop') : tr('Слушать', 'Play')}
                    onPress={() => (voice.speaking ? voice.stop() : speak(sound))}
                  />
                  <Tap
                    icon="speedometer-outline"
                    label={tr('Медленно', 'Slow')}
                    onPress={() => speak(sound, true)}
                  />
                </View>
              </View>
            </View>
          ) : null}
          {t.listen && withText ? (
            <Text style={s.text} selectable>
              {gloss(t.listen)}
            </Text>
          ) : null}
          {t.lines && (!isAudio || withText) ? (
            <View style={{ gap: 9 }}>
              {t.lines.map(([a, line], i) => {
                const id = actors[a];
                return (
                  <Pressable
                    key={i}
                    style={s.row}
                    accessibilityRole="button"
                    accessibilityLabel={cast[id].short + ' · ' + line}
                    onPress={() => speak([[a, line]])}
                  >
                    {i === 0 ? (
                      <Mascot
                        presenter={{ id, reduced }}
                        size={dialogue ? 97 : t.lines!.length === 1 ? 89 : 65}
                        reaction="idle"
                      />
                    ) : (
                      <View style={[ui.face, { backgroundColor: cast[id].color }]}>
                        <Mascot presenter={{ id, reduced: true }} size={56} reaction="welcome" />
                      </View>
                    )}
                    <View style={ui.bubble}>
                      <View style={s.row}>
                        <Text style={[s.tag, { flex: 1 }]}>{cast[id].short}</Text>
                        <Ionicons name="volume-medium" size={18} color={green} />
                      </View>
                      <Text style={s.name}>{gloss(line)}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
          {(sound || hasAudioChoice) && !withText ? (
            <Tap
              icon="document-text-outline"
              label={
                check
                  ? tr('Текст · без балла', 'Transcript · no point')
                  : tr('Показать текст', 'Show transcript')
              }
              onPress={reveal}
            />
          ) : null}
          {voice.error ? (
            <Text accessibilityRole="alert" style={s.error}>
              {voice.error === 'audio'
                ? tr(
                    'Не удалось воспроизвести. Можно открыть текст.',
                    'Audio unavailable. You can read the transcript.'
                  )
                : tr(
                    'Микрофон недоступен. Впиши ответ.',
                    'Microphone unavailable. Type your answer.'
                  )}
            </Text>
          ) : null}
          {!isText || mode === 'bank' ? (
            <Choices
              task={t}
              picks={input.picks}
              onPicks={pick}
              words={isText ? words : undefined}
              lang={lang}
              disabled={disabled}
              play={play}
              say={sounds.word}
              pairSound={(correct) => sounds.cue(correct ? 'right' : 'wrong')}
              showText={withText}
            />
          ) : (
            <View style={{ gap: 9 }}>
              <View>
                <TextInput
                  value={input.text}
                  autoFocus={hasKeys}
                  editable={!disabled && !voice.listening}
                  autoCorrect={false}
                  autoCapitalize="none"
                  maxLength={2000}
                  placeholderTextColor="#728678"
                  accessibilityLabel={tr('Ответ на польском', 'Answer in Polish')}
                  placeholder={
                    voice.listening
                      ? tr('Слушаю…', 'Listening…')
                      : tr('Напиши по-польски', 'Type in Polish')
                  }
                  style={[
                    ui.input,
                    (isOpen || words.length > 0) && { minHeight: 108, textAlignVertical: 'top' },
                    voice.canListen && { paddingRight: 66 },
                  ]}
                  multiline={isOpen || words.length > 0}
                  onChangeText={(text) => setInput({ text, mode: 'keys' })}
                  onSubmitEditing={Platform.OS === 'web' ? undefined : submit}
                />
                {voice.canListen && !result ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      voice.listening
                        ? tr('Остановить', 'Stop listening')
                        : tr('Сказать вместо набора', 'Speak instead of typing')
                    }
                    disabled={waiting}
                    onPress={
                      voice.listening
                        ? voice.stop
                        : () => {
                            sounds.clear();
                            voice.listen();
                          }
                    }
                    style={[ui.mic, (speaking || voice.listening) && { backgroundColor: green }]}
                  >
                    <Ionicons
                      name={voice.listening ? 'stop' : 'mic'}
                      size={22}
                      color={speaking || voice.listening ? 'white' : green}
                    />
                  </Pressable>
                ) : null}
              </View>
              {heard && heard === input.text && !result ? (
                <Text style={s.small}>
                  {tr(
                    'Так расслышал браузер. Можно поправить или сказать ещё раз.',
                    'This is what the browser heard. Edit it or say it again.'
                  )}
                </Text>
              ) : null}
            </View>
          )}
          {!result && !timed && t.kind === 'flash' && !input.text ? (
            <Tap
              label={tr('Не помню · повторить позже', 'Forgot · try again later')}
              onPress={() => answer({ verdict: 'retry' })}
            />
          ) : null}
          {!result && !timed && !check && !master ? (
            <View>
              {input.helped ? (
                <Text style={[s.text, ui.hint]}>{local(t.hint, lang)}</Text>
              ) : (
                <Tap
                  icon="bulb-outline"
                  label={tr('Подсказка', 'Hint')}
                  onPress={() => setInput({ helped: true })}
                  disabled={waiting}
                />
              )}
            </View>
          ) : null}
        </View>
      </ScrollView>
      {oneTap && !result ? null : (
        <View style={[s.bottom, result && { backgroundColor: feedbackColor }]}>
          <View style={[s.wrap, { gap: 10 }]}>
            {result ? (
              <ScrollView style={{ maxHeight: 260, flexGrow: 0 }}>
                <View style={[s.row, { alignItems: 'flex-start' }]}>
                  <Ionicons
                    accessible={false}
                    name={
                      retry ? 'close-circle' : compare ? 'information-circle' : 'checkmark-circle'
                    }
                    size={30}
                    color={retry ? '#a24f21' : compare ? '#4a62a8' : green}
                  />
                  <View style={{ flex: 1, gap: 6 }}>
                    <Text accessibilityLiveRegion="polite" style={[s.name, { lineHeight: 30 }]}>
                      {retry
                        ? tr('Правильный ответ:', 'Correct answer:')
                        : compare
                          ? tr('Можно, например, так:', 'One way to say it:')
                          : result.note === 'marks'
                            ? tr('Верно! С польскими буквами:', 'Correct! With Polish letters:')
                            : result.note === 'typo'
                              ? tr('Верно, только описка:', 'Correct, just a typo:')
                              : result.note === 'form'
                                ? tr('Почти! Правильная форма:', 'Almost! The right form:')
                                : tr('Верно!', 'Correct!')}
                    </Text>
                    {compare || retry || result.answer ? (
                      <Text selectable style={s.text}>
                        {result.answer ?? keyText(t, lang)}
                      </Text>
                    ) : null}
                    {result.reply ? (
                      <Pressable
                        accessibilityRole="button"
                        onPress={() => speak([[tutor, result.reply!]])}
                        style={s.row}
                      >
                        <Mascot presenter={{ id: speaker, reduced }} size={52} reaction="correct" />
                        <Text style={[s.name, { flex: 1 }]}>{result.reply}</Text>
                        <Ionicons name="volume-medium" size={18} color={green} />
                      </Pressable>
                    ) : null}
                    {result.feedback ? (
                      <Text selectable style={s.text}>
                        {result.feedback}
                      </Text>
                    ) : null}
                    {(retry && !result.feedback) || why || master ? (
                      <Text selectable style={s.small}>
                        {local(t.why, lang)}
                      </Text>
                    ) : (
                      <Tap
                        label={tr('Почему?', 'Why?')}
                        onPress={() => setWhy(true)}
                        style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
                      />
                    )}
                    {retry && isText && mode === 'keys' && !preview ? (
                      <Tap
                        label={tr('Мой ответ тоже верный', 'My answer is also correct')}
                        onPress={() => advance({ verdict: 'correct', learn: true })}
                        style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
                      />
                    ) : null}
                  </View>
                </View>
              </ScrollView>
            ) : null}
            {!result && isText && words.length > 0 && !waiting ? (
              <Tap
                icon={mode === 'bank' ? 'pencil' : 'apps'}
                label={
                  mode === 'bank'
                    ? tr('Напечатать или сказать', 'Type or speak')
                    : tr('Собрать из слов', 'Use word bank')
                }
                onPress={() => setInput({ mode: mode === 'bank' ? 'keys' : 'bank', picks: [] })}
              />
            ) : null}
            {slow ? (
              <Tap
                label={tr('Не ждать, проверить позже', 'Don’t wait, check later')}
                onPress={() => controller.current?.abort()}
              />
            ) : null}
            <Button
              disabled={!result && (!canCheck || waiting || voice.listening)}
              onPress={submit}
            >
              {result
                ? tr('Дальше', 'Continue')
                : waiting
                  ? tr('Проверяю…', 'Checking…')
                  : tr('Проверить', 'Check')}
            </Button>
          </View>
        </View>
      )}
      {bubble ? (
        <View pointerEvents="none" style={[ui.tooltip, { left: bubble.left, top: bubble.top }]}>
          <Text accessibilityLiveRegion="polite" style={ui.translation}>
            {bubble.label}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const ui = StyleSheet.create({
  gloss: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationColor: '#769786',
    ...Platform.select({ web: { textUnderlineOffset: 4, cursor: 'pointer' } }),
  },
  tooltip: {
    position: 'absolute',
    width: 208,
    height: 64,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  translation: {
    backgroundColor: ink,
    color: 'white',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: line,
    borderRadius: 16,
    padding: 16,
    fontSize: 19,
    lineHeight: 26,
    color: ink,
  },
  mic: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: pale,
  },
  image: { width: '100%', height: 175, borderRadius: 20 },
  face: { width: 65, height: 62, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  bubble: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: line,
    padding: 13,
    gap: 5,
  },
  context: {
    padding: 16,
    borderLeftWidth: 4,
    borderColor: '#efb33d',
    borderRadius: 10,
    backgroundColor: '#fff5db',
  },
  hint: { padding: 14, borderRadius: 15, color: muted, backgroundColor: '#eef4ee' },
});
