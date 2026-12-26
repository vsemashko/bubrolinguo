import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Performer } from '../../mascots/Mascot';
import type { Cue } from '../../mascots/show';
import { rain } from '../../ui/burst';
import { MainKey, Pill } from '../../ui/Key';
import { after, motion, web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useRoom, useWide } from '../../ui/Theme';
import { onClick, polish } from '../call/call-parts';
import { CallReview } from '../call/CallReview';
import { Close, icons, s } from '../design';
import type { Profile, Session } from '../engine';
import { endingOf, factsOf, firstTries, moodOf, type Learned } from './finish-facts';
import { headline, type Saying } from './finish-lines';
import { Fold, listsOf, NewWords } from './finish-parts';
import { Foot } from '../Foot';
import { focus, release, useKeys } from '../keys';
import { hostOf, troupeOf } from './opening-facts';
import { local, type Lang, type Lesson } from '../schema';
import { load, save } from '../store';
import { isWide } from './stage-frame';
import { apron, Theatre } from './Theatre';
import { Ticket, type Entry } from './Ticket';
import { useVoice } from '../voice';

const ignore = () => undefined;
const SAID = 'bubrolinguo:finish';

/** Another line than the last time. Without storage it may be the same one. */
function choose({ lesson }: Session, mood: ReturnType<typeof moodOf>) {
  try {
    const saying = headline(hostOf(lesson), mood, load(SAID) ?? undefined);
    save(SAID, saying[0]);
    return saying;
  } catch {
    return headline(hostOf(lesson), mood, undefined);
  }
}

/** The special ends say in the learner's language what they are. */
function newsOf(session: Session, lang: Lang): { title: string; note?: string } | undefined {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { right } = firstTries(session);
  const { firstScore = 0 } = session;
  switch (endingOf(session)) {
    case 'jump':
      return right >= 8
        ? {
            title: tr('Открыт раздел 4!', 'Unit 4 unlocked!'),
            note: tr(
              'К пропущенным урокам можно вернуться.',
              'You can come back to the lessons you skipped.'
            ),
          }
        : {
            title: tr('Идём дальше по порядку', 'Let’s go step by step'),
            note: tr(
              'Чтобы перейти к разделу 4, нужно 8 из 10.',
              'You need 8 out of 10 to jump to unit 4.'
            ),
          };
    case 'handoff':
      return {
        title: tr('Очередь второго игрока!', 'Player two’s turn!'),
        note: tr('Передай устройство.', 'Pass the device on.'),
      };
    case 'duel':
      if (firstScore === right) return { title: tr('Ничья!', 'A tie!') };
      return {
        title: tr(
          `Побеждает игрок ${right > firstScore ? 2 : 1}!`,
          `Player ${right > firstScore ? 2 : 1} wins!`
        ),
      };
    case 'expired':
      return { title: tr('Время вышло!', 'Time’s up!') };
    case 'preview':
      return {
        title: tr('Предпросмотр окончен', 'That was the preview'),
        note: tr('Твоё место на пути не изменилось.', 'Your place on the path is unchanged.'),
      };
  }
}

/** What the host says, with its translation. A tap plays it. */
const Spoken = ({
  saying: [pl, ru, en],
  lang,
  low,
  speaking,
  say,
}: {
  saying: Saying;
  lang: Lang;
  low: boolean;
  speaking: boolean;
  say: (text: string) => void;
}) => (
  <Pressable
    accessibilityRole="button"
    onPress={onClick(() => say(pl))}
    style={[ui.said, low && ui.lowSaid]}
  >
    <Text {...polish} style={[ui.line, low && ui.lowLine]}>
      <Ionicons
        aria-hidden
        name={speaking ? 'volume-high' : 'volume-medium'}
        size={low ? 20 : 22}
        color={c.sound}
        style={ui.loud}
      />{' '}
      {pl}
    </Text>
    <Text style={[ui.note, low && ui.lowNote]}>{lang === 'ru' ? ru : en}</Text>
  </Pressable>
);

/** The ticket hangs over the edge of the stage. */
const HANGS = 38;
/** The ticket and the words come one after another, in milliseconds. */
const FIRST = 420;
const NEXT = 150;
/** An Enter that was meant for the last exercise does not skip the applause. */
const APPLAUSE = 500;

/** The end of a lesson is a curtain call: who has played, how it went, and what comes next. */
export function Finish({
  session,
  profile,
  before = profile,
  learned = [],
  clips,
  talked,
  lang,
  reduced,
  onClose,
  onNext,
  nextLabel,
  followUp,
  onSecond,
}: {
  session: Session;
  /** The profile after the lesson, and as it was when the lesson was opened. */
  profile: Profile;
  before?: Session['before'];
  /** The new words of this lesson. Three of them are shown. */
  learned?: Learned[];
  clips: Record<string, string>;
  /** How long a call was. */
  talked: number;
  lang: Lang;
  reduced?: boolean;
  onClose: () => void;
  onNext?: () => void;
  nextLabel?: string;
  followUp?: { lesson: Lesson; open: () => void };
  onSecond: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const box = useWindowDimensions();
  /** The stage is on the left, and the result beside it. */
  const flat = isWide(box);
  /** Beside the bars of a phone browser everything still fits without scrolling. */
  const low = useRoom() !== 'full' && !wide;
  const still = reduced !== false;
  const { lesson, firstScore } = session;
  const call = lesson.kind === 'call';
  const ending = endingOf(session);
  const news = newsOf(session, lang);
  const { right } = firstTries(session);
  const mood = moodOf(session);
  const [saying] = useState(() => choose(session, mood));
  const [came] = useState(() => ({ on: Date.now(), at: performance.now() }));
  const voice = useVoice(ignore, clips);
  const say = (text: string) => voice.speak([[hostOf(lesson), text]]);

  /** Somebody jumps for joy and stays glad. Whoever only has news to tell bows. */
  const glad = !news || ending === 'duel' || (ending === 'jump' && right >= 8);
  const cue: Cue = { act: glad ? 'lesson_complete' : 'correct', id: 'end' };
  useEffect(() => {
    if (!glad || still) return;
    const paper = setTimeout(rain, 260);
    return () => clearTimeout(paper);
  }, [glad, still]);
  const troupe = troupeOf(lesson);

  const duel = lesson.id === 'duel';
  const players = [firstScore ?? right, ...(ending === 'duel' ? [right] : [])];
  const entries: Entry[] = duel
    ? players.map((value, i) => ({
        fact: { kind: 'first', value },
        label: tr('игрок ', 'player ') + (i + 1),
        won: value > Math.min(...players),
      }))
    : factsOf(session, before, profile, talked).map((fact) => ({ fact }));
  const wait = (i: number) => (still ? 0 : FIRST + i * NEXT);

  const lists = listsOf(session, profile, lang, came.on, { voice, say, reduced });
  const [opened, setOpened] = useState<string>();
  const scroll = useRef<ScrollView>(null);
  /**
   * Something goes on below, and there is no line between it and the button: a long text, and on a phone
   * that lies on its side nearly everything.
   */
  const fades = (flat || !wide) && (call || !!opened || (flat && low));
  /** The stage takes the room that is left. It keeps it when a list opens under it. */
  const [stage, setStage] = useState(0);
  function toggle(id: string) {
    if (opened !== id) return setOpened(id);
    // Back to the top first, so that nothing jumps when the list goes.
    scroll.current?.scrollTo({ y: 0, animated: !still });
    setTimeout(() => setOpened((now) => (now === id ? undefined : now)), still ? 0 : 320);
  }

  const lessons = tr('К урокам', 'Back to lessons');
  const next =
    ending === 'handoff'
      ? { label: tr('Начать второй раунд', 'Start round two'), go: onSecond }
      : onNext && { label: nextLabel ?? tr('Следующий урок', 'Next lesson'), go: onNext };
  const { label, go } = next ?? { label: lessons, go: onClose };
  /** The way back is on the stage, when it is not beside the button. */
  const closes = next && (flat || !wide);
  useKeys((key) => {
    if (key === 'Escape') onClose();
    else if (key !== 'Enter' || focus() === 'control') return;
    else if (performance.now() - came.at > APPLAUSE) go();
    return true;
  });

  // What was said in a call takes many screens, and the stage does not shrink for it.
  const least = call ? box.height / 2 : Math.min(wide ? 360 : 300, box.height * 0.44);
  const words =
    learned.length && !duel ? (
      <NewWords words={learned} wait={wait(3)} {...{ low, still, say }} />
    ) : null;
  const key = (
    <>
      {followUp ? (
        <Pill
          icon={followUp.lesson.kind === 'speaking' ? 'mic' : 'create'}
          label={local(followUp.lesson.title, lang)}
          color={c.soundText}
          onPress={followUp.open}
          style={ui.follow}
        />
      ) : null}
      <MainKey onPress={go}>{label}</MainKey>
    </>
  );
  const show = (
    <View
      style={
        flat
          ? apron.beside
          : [
              ui.stage,
              apron.below,
              { minHeight: least },
              !!opened && { flexGrow: 0, height: stage },
            ]
      }
      onLayout={({ nativeEvent }) => opened || setStage(nativeEvent.layout.height)}
    >
      <Theatre
        id={troupe[0]}
        reduced={reduced}
        count={troupe.length}
        covered={flat ? 0 : HANGS}
        aside={closes ? 58 : undefined}
        figure={(i) => (
          <Performer
            presenter={{ id: troupe[i], reduced }}
            size="fill"
            cue={cue}
            busy={glad ? 'glad' : undefined}
            talking={i === 0 && voice.speaking}
            start={i * 2}
            onPoke={release}
          />
        )}
        speech={
          news ? (
            <View style={[ui.said, low && ui.lowSaid]}>
              <Text role="heading" style={[ui.line, low && ui.lowLine]}>
                {news.title}
              </Text>
              {news.note ? <Text style={[ui.note, low && ui.lowNote]}>{news.note}</Text> : null}
            </View>
          ) : (
            <View role="heading">
              <Spoken {...{ saying, lang, low, say }} speaking={voice.speaking} />
            </View>
          )
        }
      />
      {closes ? (
        <View style={ui.close}>
          <Close floats label={lessons} onPress={onClose} />
        </View>
      ) : null}
    </View>
  );
  return (
    <View style={[s.body, motion.screen, flat && ui.halves]}>
      {flat ? show : null}
      <View style={[s.body, flat && ui.middle, flat && wide && ui.airy]}>
        <ScrollView
          ref={scroll}
          style={[flat ? ui.fits : s.body, fades && ui.fades]}
          contentContainerStyle={[ui.page, fades && ui.end]}
        >
          {flat ? null : show}
          <View style={[ui.result, !flat && ui.hangs, ui.column]}>
            <Ticket
              title={local(lesson.title, lang)}
              icon={icons[lesson.kind]}
              clean={!news && mood === 'clean'}
              wait={still ? 0 : 240}
              {...{ entries, lang, still }}
            />
          </View>
          {words ? <View style={[ui.part, ui.column]}>{words}</View> : null}
          {lists.map((list) => (
            <View
              key={list.id}
              style={[ui.part, ui.column, motion.appear, after(1, wait(4))]}
              onLayout={({ nativeEvent }) => {
                if (opened !== list.id) return;
                scroll.current?.scrollTo({ y: nativeEvent.layout.y, animated: !still });
              }}
            >
              <Fold list={list} open={opened === list.id} onPress={() => toggle(list.id)} />
              {opened === list.id ? list.content : null}
            </View>
          ))}
          {call ? (
            <View style={[ui.part, ui.review]}>
              <CallReview {...{ session, lang, voice }} />
            </View>
          ) : null}
        </ScrollView>
        {flat ? (
          <View style={[ui.result, ui.column]}>{key}</View>
        ) : (
          <Foot low action={<View style={ui.key}>{key}</View>}>
            {wide && next ? <Pill label={lessons} onPress={onClose} style={ui.away} /> : null}
          </Foot>
        )}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  page: { flexGrow: 1, paddingBottom: 14 },
  fades: web({ maskImage: 'linear-gradient(black calc(100% - 26px), transparent)' }),
  end: { paddingBottom: 28 },
  stage: { flexGrow: 1 },
  halves: { flexDirection: 'row' },
  middle: { justifyContent: 'center', paddingVertical: 14 },
  airy: { paddingHorizontal: 8 },
  fits: { flexGrow: 0 },
  close: { position: 'absolute', top: 9, left: 8 },
  said: { paddingTop: 10, paddingBottom: 11, paddingHorizontal: 16, alignItems: 'center' },
  lowSaid: { paddingTop: 7, paddingBottom: 8, paddingHorizontal: 14 },
  line: {
    fontSize: 20,
    lineHeight: 27,
    ...display,
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  lowLine: { fontSize: 18, lineHeight: 24 },
  // A sign stands on the line like a capital letter.
  loud: { position: 'relative', top: 2 },
  note: { ...StyleSheet.flatten(s.small), textAlign: 'center', ...web({ textWrap: 'balance' }) },
  lowNote: { fontSize: 14, lineHeight: 18 },
  result: { paddingHorizontal: 16 },
  hangs: { marginTop: -HANGS },
  // Everything under the stage has one width.
  column: { width: '100%', maxWidth: 552, alignSelf: 'center' },
  part: { gap: 12, paddingHorizontal: 16, paddingTop: 16 },
  review: { width: '100%', maxWidth: 672, alignSelf: 'center' },
  key: { width: '100%', maxWidth: 520, alignSelf: 'center' },
  away: { alignSelf: 'flex-start', paddingHorizontal: 10 },
  follow: { backgroundColor: c.soundSoft, marginBottom: 8 },
});
