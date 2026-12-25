import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Performer } from '../../mascots/Mascot';
import { Key } from '../../ui/Key';
import { after, motion, theatre, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { Art } from './Art';
import { night, polish, Round } from '../call/call-parts';
import { icons, s } from '../design';
import { many, tied } from './finish-facts';
import { focus, useKeys } from '../keys';
import { audience, castOf, hostOf, minutesOf } from './opening-facts';
import { actors, local, type Label, type Lang, type Lesson } from '../schema';
import { linesOf, placeOf, stageAfter } from '../tale';
import { amplifier, beam, desk, glow, head, seated, seats, sign } from './stage-art';
import { across, isLow } from './stage-frame';
import { apron, Theatre } from './Theatre';

/** The drawing in front of the stage is this high, and the edge of the stage is at this height. */
const FRONT = 130;
const EDGE = 84;
/** How high the bars of the desk jump. Uneven, like speech. */
const loud = [0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.75, 1, 0.55, 0.85, 0.5, 0.7, 0.4];

/** The lamp over the studio goes on. */
const OnAir = () => (
  <View style={ui.sign}>
    <Art box="0 0 200 90" draw={sign} />
    <View style={[StyleSheet.absoluteFill, theatre.flickers]}>
      <Art box="0 0 200 90" draw={glow} />
      <Text {...polish} style={ui.live}>
        NA ŻYWO
      </Text>
    </View>
  </View>
);

/** The first row, seen from the second one. Whoever does not play today has come to watch. */
function Hall({ lesson, width }: { lesson: Lesson; width: number }) {
  const who = audience(lesson);
  const places = seated(who.length, width);
  return (
    <>
      {who.map((actor, i) => (
        <View
          key={actor}
          style={[ui.head, { left: places[i] - 60 }, theatre.watches, after(-i, 1100)]}
        >
          <Art box="0 0 120 130" draw={head(actor)} />
        </View>
      ))}
      <View style={ui.seats}>
        <Art draw={(scope) => seats(scope, width)} />
      </View>
    </>
  );
}

/** The desk of a studio, with the voices on its display. */
const Desk = ({ width }: { width: number }) => (
  <>
    <Art draw={(scope) => desk(scope, width)} />
    <View style={ui.waves}>
      {loud.map((part, i) => (
        <View key={i} style={[ui.bar, { height: 34 * part }, motion.wave, after(-i, 130)]} />
      ))}
    </View>
  </>
);

/**
 * The title of a story or a broadcast. The lights go down, the curtain opens, and the cast looks at
 * the learner, who sits in the dark with everybody who does not play today.
 */
export function Opening({
  lesson,
  lang,
  reduced,
  onStart,
  onExit,
}: {
  lesson: Lesson;
  lang: Lang;
  reduced?: boolean;
  onStart: () => void;
  onExit: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const line = (label: Label) => (lang === 'ru' ? tied(local(label, lang)) : local(label, lang));
  const wide = useWide();
  const box = useWindowDimensions();
  const flat = isLow(box);
  const radio = lesson.kind === 'radio';
  const cast = castOf(lesson);
  const first = stageAfter(linesOf(lesson.tasks[0]).slice(0, 1));
  const questions = lesson.tasks.length;
  const minutes = minutesOf(lesson);
  const facts = [
    radio ? tr('В эфире', 'On air') : tr('История', 'Story'),
    tr(
      `${questions} ${many(questions, 'вопрос', 'вопроса', 'вопросов')}`,
      `${questions} ${questions === 1 ? 'question' : 'questions'}`
    ),
    tr(
      `${minutes} ${many(minutes, 'минута', 'минуты', 'минут')}`,
      `${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`
    ),
  ];
  /** What is in front of the stage is drawn bigger on a big screen. */
  const near = wide ? 1.35 : 1;
  const width = (flat ? across(box) : box.width) / near;
  useKeys((key) => {
    if (key === 'Escape') onExit();
    else if (key === 'Enter' && focus() !== 'control') onStart();
    else return;
    return true;
  });
  return (
    <View style={[s.body, motion.screen, ui.dark]}>
      <Pressable
        accessible={false}
        tabIndex={-1}
        onPress={onStart}
        style={[ui.page, flat && ui.flat]}
      >
        <View style={flat ? apron.beside : ui.show}>
          <Theatre
            id={placeOf(first?.at ?? hostOf(lesson))}
            dark={first?.dark}
            reduced={reduced}
            count={cast.length}
            covered={(radio ? 46 : 58) * near}
            curtain={!radio}
            stand={radio ? amplifier : undefined}
            figure={(i) => (
              <Performer
                presenter={{ id: actors[cast[i]], reduced }}
                size="fill"
                doing={radio ? 'listen' : undefined}
                cue={i ? undefined : { act: 'welcome', id: 'hello' }}
                start={i * 3}
              />
            )}
          >
            {radio ? <OnAir /> : null}
            <View style={ui.shade} />
          </Theatre>
          <View style={{ height: FRONT * near, marginTop: -EDGE * near }} aria-hidden>
            <View style={[ui.front, { width, transform: [{ scale: near }] }]}>
              {radio ? <Desk width={width} /> : <Hall lesson={lesson} width={width} />}
              <View style={ui.dusk} />
            </View>
          </View>
        </View>
        <SafeAreaView style={flat && ui.words}>
          <View style={[ui.text, wide && ui.wideText]}>
            <Text role="heading" style={[ui.title, wide && ui.wideTitle]}>
              {line(lesson.title)}
            </Text>
            <Text style={ui.hook}>{line(lesson.goal)}</Text>
            <View style={ui.facts}>
              <Ionicons aria-hidden name={icons[lesson.kind]} size={18} color={c.gold} />
              <Text style={ui.fact}>{facts.join(' · ')}</Text>
            </View>
            <Key tone="main" onPress={onStart} style={[ui.key, wide && ui.wideKey]}>
              <Text style={ui.start}>{tr('Начать', 'Start')}</Text>
            </Key>
          </View>
        </SafeAreaView>
      </Pressable>
      <SafeAreaView style={ui.close}>
        <Round icon="close" size={44} label={tr('К урокам', 'Back to lessons')} onPress={onExit} />
      </SafeAreaView>
    </View>
  );
}

const percent = (part: number) => `${Math.round(part * 1000) / 10}%` as const;
const ui = StyleSheet.create({
  // The hall is dark in both themes, so what is written on it is always light.
  dark: { backgroundColor: night(1) },
  page: { flex: 1, minHeight: 0 },
  flat: { flexDirection: 'row', alignItems: 'center' },
  show: { flex: 1 },
  words: { flex: 1 },
  shade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
    ...web({ backgroundImage: `linear-gradient(to bottom, ${night(0)}, ${night(0.6)})` }),
  },
  // The seats begin at the edge of the stage, and the heads stand out against its light.
  front: { height: FRONT, overflow: 'hidden', pointerEvents: 'none', transformOrigin: '0 0' },
  head: { position: 'absolute', top: 10, width: 120, height: 130 },
  seats: { position: 'absolute', top: 80, left: 0, right: 0, bottom: 0 },
  dusk: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '34%',
    ...web({ backgroundImage: `linear-gradient(to bottom, ${night(0)}, ${night(1)})` }),
  },
  waves: {
    position: 'absolute',
    // The middle of the display on the desk.
    top: percent(94 / FRONT),
    height: 0,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  bar: { width: 6, borderRadius: 3, backgroundColor: beam },
  sign: { position: 'absolute', top: 0, alignSelf: 'center', width: 200, height: 90 },
  live: {
    position: 'absolute',
    top: 37,
    width: '100%',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
    color: 'white',
  },
  text: { alignItems: 'center', paddingTop: 4, paddingHorizontal: 16, paddingBottom: 18, gap: 6 },
  wideText: { paddingBottom: 34, gap: 8 },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    color: 'white',
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  wideTitle: { fontSize: 44, lineHeight: 52 },
  hook: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '500',
    color: 'white',
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  facts: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 4 },
  fact: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: 'rgba(255,255,255,0.78)' },
  // The brightest thing in the dark, in both themes.
  key: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    minHeight: 54,
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.live,
    borderColor: c.live,
  },
  wideKey: { maxWidth: 300 },
  start: { fontSize: 18, lineHeight: 24, fontWeight: '800', color: c.liveInk },
  close: { position: 'absolute', top: 10, left: 10 },
});
