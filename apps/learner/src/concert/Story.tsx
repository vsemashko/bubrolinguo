import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Performer } from '../mascots/Mascot';
import type { Cue } from '../mascots/show';
import { MainKey } from '../ui/Key';
import { motion, web } from '../ui/motion';
import { Text } from '../ui/Text';
import { useWide } from '../ui/Theme';
import { actors, local, type Actor, type Lang, type Line } from './schema';
import { progress, type Session, type Verdict } from './engine';
import { Choices } from './Choices';
import { Flaw } from './Flaw';
import { Foot, Outcome, Why } from './Foot';
import { useGloss } from './Gloss';
import { Pair, Scene, Sheet } from './Scene';
import { Spoken } from './Spoken';
import { LessonHead, s } from './design';
import { focus, release, useKeys } from './keys';
import { praise } from './praise';
import { reveal } from './reveal';
import type { useSounds } from './useSounds';
import { useVoice } from './voice';

const ignore = () => undefined;

/** The one who speaks now, and the last one who said something else. */
function partners(lines: Line[]): [Actor, Actor | undefined] {
  const [speaker] = lines[lines.length - 1];
  return [speaker, lines.findLast(([actor]) => actor !== speaker)?.[0]];
}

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
  const wide = useWide();
  const fresh = { index, shown: 1, misses: [] as number[], solved: false, why: false };
  const [last, setLast] = useState(fresh);
  // It belongs to one question, and goes away together with it: not a moment earlier, because the
  // browser is still taking a picture of the old question then.
  const now = last.index === index ? last : fresh;
  const { shown, misses, solved, why } = now;
  const set = (patch: Partial<typeof fresh>) => setLast({ ...now, ...patch });
  const scroll = useRef<ScrollView>(null);
  const voice = useVoice(ignore, clips);
  const { frame, gloss, tooltip, open, hide, touch } = useGloss(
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
  const first = task.lines?.[0];
  const opening = useRef(speak);
  useEffect(() => {
    // Asked only when a line opens: nothing starts to talk because a pause is over.
    opening.current = (line) => {
      if (!quiet) speak(line);
    };
  });
  useEffect(() => {
    if (first) opening.current(first);
  }, [first]);
  function pick([i]: number[]) {
    if (!('correct' in task) || misses.includes(i)) return;
    const right = task.correct.includes(i);
    sounds.cue(right ? 'right' : 'wrong');
    set(right ? { solved: true } : { misses: [...misses, i] });
  }
  function step() {
    // The text moves, and a translation would stand above another word.
    hide();
    if (!ready) {
      set({ shown: shown + 1 });
      if (!quiet) speak(task.lines![shown]);
      return;
    }
    if (!solved) return;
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
  const cue: Cue | undefined = solved
    ? { act: 'correct', id: 'right' + index }
    : misses.length
      ? { act: 'try_again', id: index + '-' + misses.length }
      : undefined;
  const lines = [...past, ...current];
  const [speaker, other] = partners(lines);
  // The one who has spoken first in the story stays on the left.
  const cast = [...new Set(lines.map(([actor]) => actor))];
  const [left, right] = [speaker, other]
    .filter((actor) => actor !== undefined)
    .sort((a, b) => cast.indexOf(a) - cast.indexOf(b));
  const figure = (actor: Actor) => (
    <Performer
      key={actor}
      presenter={{ id: actors[actor], reduced }}
      size="fill"
      talking={voice.speaking && voice.activeActor === actor}
      cue={cue}
      busy={solved ? 'glad' : undefined}
      start={actor === speaker ? 0 : 2}
      onPoke={release}
    />
  );
  const { value, total } = progress(session);
  const explained = why || misses.length > 0;
  // A new line grows the text, and the answer panel takes room from it.
  const toEnd = () => scroll.current?.scrollToEnd({ animated: !reduced });
  return (
    <View ref={frame} style={[s.body, motion.screen]} onStartShouldSetResponderCapture={touch}>
      <Scene
        id={actors[lesson.actor]}
        reduced={reduced}
        size="high"
        head={
          <LessonHead
            {...{ lang, onExit, sounds, total }}
            floats={!wide}
            value={value + (solved ? 1 : 0)}
            label={local(lesson.title, lang)}
          />
        }
      >
        <Pair left={figure(left)} right={right && figure(right)} />
      </Scene>
      <Sheet content={lines.length + ' ' + String(ready)}>
        <ScrollView
          ref={scroll}
          style={ui.scroll}
          contentContainerStyle={[ui.lines, wide && ui.wideLines]}
          onScroll={open ? hide : undefined}
          onContentSizeChange={toEnd}
          onLayout={toEnd}
        >
          <Text style={s.tag}>
            {preview ? tr('Предпросмотр · ', 'Preview · ') : ''}
            {local(lesson.title, lang)}
          </Text>
          {lines.map((line, i) => (
            <Spoken
              key={i}
              line={line}
              reduced={reduced}
              fresh={i === lines.length - 1}
              whole={ready}
              talking={voice.speaking && voice.activeLine === line}
              reached={voice.reached}
              onPlay={() => speak(line)}
            >
              {(upTo) => gloss(line[1], upTo)}
            </Spoken>
          ))}
          {ready ? (
            <View style={[ui.question, motion.appear]}>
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
            </View>
          ) : null}
        </ScrollView>
      </Sheet>
      {ready && !solved ? null : (
        <Foot
          low
          mood={solved ? 'right' : undefined}
          opened={why}
          action={<MainKey onPress={step}>{tr('Дальше', 'Continue')}</MainKey>}
        >
          {solved ? (
            <Outcome
              mood="right"
              title={praise(speaker, index, 1)}
              paper={misses.length ? 0 : 9}
              aside={
                <>
                  {explained ? null : (
                    <Why label={tr('Почему?', 'Why?')} onPress={() => set({ why: true })} />
                  )}
                  <Flaw
                    key={task.id}
                    task={task.id}
                    answer={misses.map((i) => i + 1).join(' ')}
                    verdict={misses.length ? 'retry' : 'correct'}
                    lang={lang}
                  />
                </>
              }
            >
              {explained ? (
                <Text selectable style={s.text}>
                  {local(task.why, lang)}
                </Text>
              ) : null}
            </Outcome>
          ) : null}
        </Foot>
      )}
      {tooltip}
    </View>
  );
}

const ui = StyleSheet.create({
  // What has been read goes away softly under the upper edge.
  scroll: {
    flexGrow: 0,
    ...web({ maskImage: 'linear-gradient(transparent, black 22px)' }),
  },
  lines: { gap: 14, paddingTop: 18, paddingHorizontal: 16, paddingBottom: 18 },
  wideLines: { paddingHorizontal: 0 },
  question: { gap: 14, paddingTop: 8 },
});
