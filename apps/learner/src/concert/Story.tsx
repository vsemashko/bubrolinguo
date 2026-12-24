import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from '../Button';
import { local, type Lang, type Line } from './schema';
import type { Session, Verdict } from './engine';
import { Choices } from './Choices';
import { Flaw } from './Flaw';
import { useGloss } from './Gloss';
import { Spoken } from './Spoken';
import { LessonHead, Tap, green, pale, s } from './design';
import { focus, useKeys } from './keys';
import type { Cue } from '../mascots/show';
import { reveal } from './reveal';
import type { useSounds } from './useSounds';
import { useVoice } from './voice';

const ignore = () => undefined;

/** A dialogue that opens line by line and stops for a question. A wrong option can be tried again. */
export function Story({
  session,
  sounds,
  lang,
  clips,
  reduced,
  quiet,
  onExit,
  advance,
}: {
  session: Session;
  sounds: ReturnType<typeof useSounds>;
  lang: Lang;
  clips: Record<string, string>;
  reduced?: boolean;
  /** The learner cannot listen now, so a line is read aloud only on a tap. */
  quiet?: boolean;
  onExit: () => void;
  advance: (r: Verdict) => void;
}) {
  const { lesson, log, preview } = session;
  // A story never repeats a question, so the log is also the place in it.
  const index = log.length;
  const task = lesson.tasks[index];
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [shown, setShown] = useState(1);
  const [misses, setMisses] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [why, setWhy] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const voice = useVoice(ignore, clips);
  const { frame, gloss, tooltip, open, hide } = useGloss(
    lesson,
    solved ? { ...task, noGloss: undefined } : task,
    lang,
    sounds.word
  );
  const { past, current, ready } = reveal(lesson.tasks, index, shown);
  const { setBusy } = sounds;
  React.useLayoutEffect(() => setBusy(voice.speaking), [setBusy, voice.speaking, voice.error]);
  useEffect(() => () => setBusy(false), [setBusy]);
  function speak(line: Line) {
    setBusy(true);
    voice.speak([line]);
  }
  const first = quiet ? undefined : task.lines?.[0];
  const opening = useRef(speak);
  useEffect(() => {
    opening.current = speak;
  });
  useEffect(() => {
    if (first) opening.current(first);
  }, [first]);
  function pick([i]: number[]) {
    if (!('correct' in task) || misses.includes(i)) return;
    const right = task.correct.includes(i);
    sounds.cue(right ? 'right' : 'wrong');
    if (right) setSolved(true);
    else setMisses([...misses, i]);
  }
  function step() {
    if (!ready) {
      setShown(shown + 1);
      if (!quiet) speak(task.lines![shown]);
      return;
    }
    if (!solved) return;
    setShown(1);
    setMisses([]);
    setSolved(false);
    setWhy(false);
    hide();
    advance({ verdict: misses.length ? 'retry' : 'correct' });
  }
  useKeys((key) => {
    if (key === 'Escape' && open) {
      hide();
      return true;
    }
    if (key !== 'Enter' || focus() === 'control') return;
    step();
    return true;
  });
  const total = lesson.tasks.length;
  const cue: Cue | undefined = solved
    ? { act: 'correct', id: 'right' + index }
    : misses.length
      ? { act: 'try_again', id: index + '-' + misses.length }
      : undefined;
  const last = past.length + current.length - 1;
  // A new line grows the text, and the answer panel takes room from it.
  const toEnd = () => scroll.current?.scrollToEnd({ animated: !reduced });
  return (
    <View
      ref={frame}
      style={s.body}
      onStartShouldSetResponderCapture={() => {
        if (open) hide();
        return false;
      }}
    >
      <LessonHead
        {...{ lang, onExit, sounds, total }}
        value={index}
        label={local(lesson.title, lang)}
      />
      <ScrollView
        ref={scroll}
        style={s.body}
        contentContainerStyle={s.center}
        onScroll={open ? hide : undefined}
        onContentSizeChange={toEnd}
        onLayout={toEnd}
      >
        <View style={s.wrap}>
          <Text style={s.tag}>
            {preview ? tr('Предпросмотр · ', 'Preview · ') : ''}
            {local(lesson.title, lang)}
          </Text>
          {[...past, ...current].map((line, i) => (
            <Spoken
              key={i}
              line={line}
              size={i === last ? 92 : undefined}
              reduced={reduced}
              talking={voice.speaking && voice.activeActor === line[0] && i >= past.length}
              cue={i === last ? cue : undefined}
              start={i * 3}
              onPlay={() => speak(line)}
            >
              {gloss(line[1])}
            </Spoken>
          ))}
          {ready ? (
            <>
              <Text style={s.title}>
                {typeof task.prompt === 'string' ? gloss(task.prompt) : local(task.prompt, lang)}
              </Text>
              <Choices
                task={task}
                picks={solved && 'correct' in task ? task.correct : []}
                gone={misses}
                onPicks={pick}
                lang={lang}
                disabled={solved}
                play={ignore}
                say={sounds.word}
                pairSound={ignore}
                showText
              />
            </>
          ) : null}
        </View>
      </ScrollView>
      {ready && !solved ? null : (
        <View style={[s.bottom, solved && { backgroundColor: pale }]}>
          <View style={[s.wrap, { gap: 10 }]}>
            {solved ? (
              <View style={[s.row, { alignItems: 'flex-start' }]}>
                <Ionicons accessible={false} name="checkmark-circle" size={30} color={green} />
                <View style={{ flex: 1, gap: 6 }}>
                  <Text accessibilityLiveRegion="polite" style={[s.name, { lineHeight: 30 }]}>
                    {tr('Верно!', 'Correct!')}
                  </Text>
                  {why || misses.length ? (
                    <Text selectable style={s.small}>
                      {local(task.why, lang)}
                    </Text>
                  ) : (
                    <Tap
                      label={tr('Почему?', 'Why?')}
                      onPress={() => setWhy(true)}
                      style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
                    />
                  )}
                  <Flaw
                    key={task.id}
                    task={task.id}
                    answer={misses.map((i) => i + 1).join(' ')}
                    verdict={misses.length ? 'retry' : 'correct'}
                    lang={lang}
                  />
                </View>
              </View>
            ) : null}
            <Button onPress={step}>{tr('Дальше', 'Continue')}</Button>
          </View>
        </View>
      )}
      {tooltip}
    </View>
  );
}
