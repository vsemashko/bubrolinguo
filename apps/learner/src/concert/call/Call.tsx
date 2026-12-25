import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { cast } from '../../mascots/cast';
import { Place } from '../../mascots/Place';
import { motion, web } from '../../ui/motion';
import { BESIDE, isFlat, isShort, isTight, room } from './call-frame';
import { Chip, night, Shade } from './call-parts';
import { takesAnswer, visible } from './call-steps';
import { CallBubbles } from './CallBubbles';
import { CallDock } from './CallDock';
import { Caller } from './Caller';
import { CallHead, Self } from './CallHead';
import { currentTask, type Input, type Session, type Verdict } from '../engine';
import { useGloss } from '../Gloss';
import { focus, useKeys } from '../keys';
import { Ringing } from './Ringing';
import { actors, type Lang } from '../schema';
import { useBar } from '../useBar';
import { useCall } from './useCall';
import type { useSounds } from '../useSounds';

/** The screen shrinks to a point first. */
const CLOSE = 420;
/** A tap on a key or on a word leaves the keyboard of the phone open. */
const keepsKeyboard = {
  onMouseDown(e: { target: Element; preventDefault: () => void }) {
    if (focus() === 'text' && e.target.closest('button, [role=switch]')) e.preventDefault();
  },
} as object;

/** A video call with a character. Nothing is graded here, the review comes when it is over. */
export function Call({
  session,
  sounds,
  lang,
  clips,
  reduced,
  quiet,
  onExit,
  update,
  advance,
  onTime,
}: {
  session: Session;
  sounds: ReturnType<typeof useSounds>;
  lang: Lang;
  clips: Record<string, string>;
  reduced?: boolean;
  /** The learner cannot listen now, so nothing is read aloud. */
  quiet?: boolean;
  onExit: () => void;
  update: (s: Session) => void;
  advance: (r: Verdict, input?: Input) => void;
  /** How long the call was, for the review. */
  onTime: (ms: number) => void;
}) {
  const { lesson } = session;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const id = actors[lesson.actor];
  const name = cast[id].short;
  const task = currentTask(session);
  const moving = reduced === false;
  const talk = useCall({ session, sounds, lang, clips, quiet, update, advance });
  const { call, voice, mute } = talk;
  const [wanted, setWanted] = useState(true);
  const subtitles = wanted || mute;
  const [box, setBox] = useState<{ width: number; height: number }>(useWindowDimensions());
  const [keys, setKeys] = useState(200);
  // The word would come late, after the character or the learner has finished.
  const say = (word: string) => {
    if (!voice.speaking && !voice.listening) sounds.word(word);
  };
  const { frame, gloss, tooltip, open, hide, touch } = useGloss(lesson, task, lang, say);
  const ringing = call.step === 'ringing';
  const over = call.step === 'over';
  const pending = call.step === 'sending';
  const lastLine = call.said.findLast((l) => l.actor)?.text;
  useBar(night(1));

  useEffect(() => {
    if (!over) return;
    sounds.cue('hangup');
    onTime(talk.time());
    const close = () => (session.result ? advance(session.result) : onExit());
    const timer = setTimeout(close, CLOSE);
    return () => clearTimeout(timer);
  }, [over]);

  function answer() {
    sounds.clear();
    sounds.cue('pickup');
    talk.answer();
  }
  useKeys((key) => {
    if (key === 'Escape') {
      if (open) hide();
      else if (pending) talk.retype();
      else if (ringing) onExit();
      else return;
      return true;
    }
    // Whoever begins to type wants to write.
    if (key.trim().length === 1 && focus() === 'none' && takesAnswer(call)) {
      if (pending) talk.retype();
      else talk.write(key);
      return true;
    }
    if (key !== 'Enter' || focus() === 'control') return;
    if (ringing) answer();
    else if (pending) void talk.submit(call.heard);
    else if (focus() === 'text' || (talk.writes && talk.draft.trim())) void talk.submit(talk.draft);
    else if (voice.canListen && takesAnswer(call)) talk.speak();
    return true;
  });

  const [short, flat] = [isShort(box), isFlat(box)];
  const tight = talk.writes && isTight(box);
  // The learner sees at once what has been understood, and can still go on or change it.
  const own = pending ? call.heard : voice.hearing;
  const said = own ? [...call.said, { text: own }] : call.said;
  const space = room(box, keys);
  const lines = space ? visible(said, subtitles ? space : { rows: 0, chars: 1 }) : [];
  const bell = (
    <>
      <Shade part="all" />
      <SafeAreaView style={ui.body}>
        <Ringing
          {...{ lesson, lang, reduced, flat }}
          height={box.height}
          onRing={() => !quiet && sounds.cue('ring')}
          onAnswer={answer}
          onLater={onExit}
        />
      </SafeAreaView>
    </>
  );
  const controls = (
    <SafeAreaView style={[ui.body, ui.appears, ui.open]}>
      <CallHead
        {...{ name, lang, subtitles }}
        time={talk.time}
        onSubtitles={mute ? undefined : () => setWanted(!wanted)}
        onHangUp={talk.hangUp}
      />
      {flat || tight ? null : <Self name={tr('Ты', 'You')} speaks={voice.listening} />}
      <View style={[ui.lower, ui.open, flat && ui.beside]}>
        {!subtitles && lastLine && call.step === 'turn' ? (
          <Chip
            icon="volume-high"
            tone="dark"
            label={tr('Повторить', 'Repeat')}
            onPress={() => talk.play(lastLine)}
          />
        ) : null}
        <CallBubbles
          {...{ pending, live: !!own, moving, short }}
          drop={call.last ? keys - 12 : 0}
          lines={subtitles ? lines : lines.filter((l) => !l.actor)}
          reading={
            (call.step === 'speaking' && !mute) ||
            (voice.speaking && voice.activeLine?.[1] === lastLine)
          }
          reached={voice.reached}
          hint={
            pending ? tr('Нажми, чтобы исправить', 'Tap to correct') : tr('Слушаю…', 'Listening…')
          }
          repeat={tr('Повторить', 'Repeat')}
          onRepeat={talk.play}
          onRetype={talk.retype}
        >
          {gloss}
        </CallBubbles>
        <View onLayout={({ nativeEvent }) => setKeys(nativeEvent.layout.height)}>
          <CallDock {...{ talk, task, lang, name, short, flat, tight }} />
        </View>
      </View>
    </SafeAreaView>
  );
  return (
    <View
      ref={frame}
      {...keepsKeyboard}
      style={ui.root}
      onLayout={({ nativeEvent }) => setBox(nativeEvent.layout)}
      onStartShouldSetResponderCapture={touch}
    >
      <View style={[ui.screen, over && moving && motion.hangUp]}>
        <Place id={id} moving={moving && !ringing} blurred={ringing} />
        {ringing ? (
          bell
        ) : (
          <>
            <Caller
              {...{ id, call, box, reduced }}
              talking={call.step === 'speaking' || voice.speaking}
              listens={voice.listening && !pending}
              covered={talk.help > 1}
              onPoke={talk.poke}
            />
            <Shade part="top" />
            {flat ? <Shade part="side" gone={call.last} /> : null}
            {controls}
          </>
        )}
      </View>
      {tooltip}
    </View>
  );
}

const ui = StyleSheet.create({
  root: { flex: 1, minHeight: 0, overflow: 'hidden' },
  // The character and the shadows are wider than a phone. What is only hidden can still be scrolled
  // there by a browser that looks for a key, so newer ones cut it off.
  screen: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    ...web({ overflow: ['hidden', 'clip'] }),
  },
  body: { flex: 1, minHeight: 0 },
  // The character behind it takes taps.
  open: { pointerEvents: 'box-none' },
  appears: web({
    animationKeyframes: { from: { opacity: 0 } },
    animationDuration: '320ms',
    animationDelay: '200ms',
    animationFillMode: 'backwards',
  }),
  // What does not fit grows upwards, so the keys are always there.
  lower: { flex: 1, minHeight: 0, justifyContent: 'flex-end', gap: 12 },
  beside: { width: `${(1 - BESIDE) * 100}%`, alignSelf: 'flex-end' },
});
