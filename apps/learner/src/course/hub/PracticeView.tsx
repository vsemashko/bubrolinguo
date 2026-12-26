import React, { useRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { release } from '../../concert/keys';
import { kinds, minutesOf } from '../../concert/finish/opening-facts';
import type { Paused } from '../../concert/pause';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import { Performer } from '../../mascots/Mascot';
import { Bubble, Said } from '../../ui/Bubble';
import { MainKey } from '../../ui/Key';
import { after, motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { cardId } from '../album/collection';
import { advice, isAwake, noteOf, type Advice, type Counts } from './hub';
import { usePlaying } from '../onstage';
import { Badge, Name, Note, PhotoKey } from './PhotoKey';
import type { Practice } from '../practice';
import { Shelf } from './Shelf';
import { WORDS } from '../word-lesson';
import { unread, Waiting } from './Waiting';
import { Window } from './Window';
import { WordPicture } from '../album/WordPicture';

const grounds: Record<Advice['about'], string> = {
  mistakes: c.wrong,
  due: c.goldSoft,
  fresh: c.freshSoft,
  sound: c.soundSoft,
  nothing: c.soft,
};

/** Practice at any time. It never moves the path. */
export function PracticeView({
  sets: made,
  extras,
  recallTurns,
  counts,
  onPronunciation,
  onTrainer,
  replays,
  calls,
  paused,
  recall,
  started,
  lang,
  onOpen,
  onPath,
  reduced,
}: {
  sets: Practice[];
  extras: Lesson[];
  recallTurns?: Lesson;
  counts: Counts;
  onPronunciation?: () => void;
  onTrainer?: () => void;
  /** Stories and broadcasts the learner has finished. */
  replays: Lesson[];
  /** Video calls that have been taken. */
  calls: Lesson[];
  /** What the learner cannot do right now. */
  paused?: Paused;
  /** Ten expressions from memory, a week after a topic. */
  recall?: Lesson;
  started: (id: string) => boolean;
  lang: Lang;
  onOpen: (l: Lesson) => void;
  /** Back to the lessons, when there is nothing to practise yet. */
  onPath: () => void;
  reduced?: boolean;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const broad = useWindowDimensions().width >= 640;
  const scroller = useRef<ScrollView>(null);
  // Answers without a check are rare. They get a row of their own and no card.
  const waiting = made.find(({ lesson: l }) => l.id === 'drafts');
  const sets = made.filter((set) => set !== waiting);
  const { playing, play } = usePlaying(scroller, made);
  const { about, said, action, lesson, doing } = advice(sets, counts, paused);
  const awake = isAwake(sets);
  const badges: Record<string, number> = {
    mistakes: sets.find((set) => set.lesson.id === 'mistakes')!.count,
    [WORDS]: counts.due,
  };
  const key = (
    <MainKey onPress={lesson ? () => onOpen(lesson) : onPath}>
      {lesson && started(lesson.id) ? tr('Продолжить', 'Continue') : local(action, lang)}
    </MainKey>
  );
  return (
    <ScrollView
      ref={scroller}
      style={s.body}
      contentContainerStyle={[ui.page, wide && ui.widePage]}
    >
      <View style={ui.column}>
        <View style={[ui.hero, { backgroundColor: grounds[about] }]}>
          <Window
            id={actors.professor}
            moving={reduced === false}
            below={broad ? 46 : 39}
            style={broad ? ui.broadStage : ui.stage}
          >
            <View style={[ui.figure, broad && ui.bigFigure]}>
              <Performer
                presenter={{ id: actors.professor, reduced }}
                size="fill"
                doing={doing}
                onPoke={release}
                cue={badges.mistakes || !awake ? undefined : { act: 'correct', id: 'no mistakes' }}
              />
            </View>
            <Bubble style={broad ? ui.broadBubble : ui.bubble}>
              <Said length={broad ? 0 : 100}>{local(said, lang)}</Said>
              {broad ? key : null}
            </Bubble>
          </Window>
          {broad ? null : <View style={ui.foot}>{key}</View>}
        </View>
        {onTrainer ? (
          <Waiting
            icon="ear"
            title={tr('Тренажёр звуков', 'Sound trainer')}
            note={tr('Различай и произноси s, sz и ś', 'Hear and pronounce s, sz and ś')}
            onPress={onTrainer}
          />
        ) : null}
        {onPronunciation ? (
          <Waiting
            icon="mic"
            title={tr('Проверить произношение', 'Check pronunciation')}
            note={tr(
              'Пять коротких фраз и разбор звучания',
              'Read five lines and compare the sound'
            )}
            onPress={onPronunciation}
          />
        ) : null}
        {recall ? (
          <Waiting
            icon="sparkles"
            title={tr('Проверка памяти', 'Memory check')}
            note={tr('Прошла неделя. Что осталось в голове?', 'It’s been a week. What has stayed?')}
            onPress={() => onOpen(recall)}
          />
        ) : null}
        {recallTurns ? (
          <Waiting
            icon="chatbubbles"
            title={local(recallTurns.title, lang)}
            note={local(recallTurns.goal, lang)}
            onPress={() => onOpen(recallTurns)}
          />
        ) : null}
        {waiting ? (
          <Waiting
            icon="create"
            title={local(waiting.lesson.title, lang)}
            note={unread(waiting.lesson.tasks.length, lang)}
            onPress={() => onOpen(waiting.lesson)}
          />
        ) : null}
        <View style={{ gap: 12 }}>
          {awake ? null : (
            <View style={ui.asleep}>
              <Ionicons accessible={false} name="moon" size={16} color={c.muted} />
              <Text style={s.small}>
                {tr('Всё это разбудит первый урок', 'The first lesson will wake all this')}
              </Text>
            </View>
          )}
          <View style={ui.grid}>
            {sets.map(({ lesson: l }, i) => (
              <View key={l.id} style={[ui.seat, broad && ui.quarter, motion.appear, after(i)]}>
                <Kind
                  lesson={l}
                  clean={l.id === 'mistakes' && awake && !l.tasks.length}
                  count={badges[l.id]}
                  note={
                    started(l.id)
                      ? tr('Продолжить', 'Continue')
                      : local(noteOf(l, sets, counts, paused), lang)
                  }
                  {...{ lang, broad, playing }}
                  onLook={play}
                  onOpen={onOpen}
                />
              </View>
            ))}
          </View>
        </View>
        {extras.length ? (
          <Shelf
            title={tr('Своими словами', 'In your own words')}
            lessons={extras}
            note={(l) =>
              started(l.id) ? tr('Продолжить', 'Continue') : kinds[l.kind][lang === 'ru' ? 0 : 1]
            }
            lang={lang}
            onOpen={onOpen}
          />
        ) : null}
        {replays.length ? (
          <Shelf
            title={tr('Истории и радио', 'Stories and radio')}
            lessons={replays}
            note={(l) =>
              kinds[l.kind][lang === 'ru' ? 0 : 1] +
              ' · ' +
              minutesOf(l) +
              tr('\u00a0мин', '\u00a0min')
            }
            lang={lang}
            onOpen={onOpen}
          />
        ) : null}
        {calls.length ? (
          <Shelf
            title={tr('Видеозвонки', 'Video calls')}
            lessons={calls}
            note={() => tr('Можно перезвонить', 'Call back any time')}
            lang={lang}
            onOpen={onOpen}
          />
        ) : null}
      </View>
    </ScrollView>
  );
}

/** One kind of practice: a picture that moves, a name and one line. */
function Kind({
  lesson,
  clean,
  count,
  note,
  lang,
  broad,
  playing,
  onLook,
  onOpen,
}: {
  lesson: Lesson;
  /** There is nothing to correct, and that is good news. */
  clean: boolean;
  /** How many mistakes or words wait. */
  count?: number;
  note: string;
  lang: Lang;
  broad: boolean;
  playing?: string;
  onLook: (name?: string) => void;
  onOpen: (l: Lesson) => void;
}) {
  const name = 'practice.' + (clean ? 'clean' : lesson.id);
  const title = local(lesson.title, lang);
  const asleep = !clean && !lesson.tasks.length;
  const look = () => onLook(name);
  return (
    <PhotoKey
      testID={cardId(name)}
      accessibilityLabel={title + ' · ' + note + (count ? ' · ' + count : '')}
      ratio={broad ? 4 / 3 : 1.5}
      flat={!lesson.tasks.length}
      disabled={!lesson.tasks.length}
      onPress={() => onOpen(lesson)}
      onPressIn={look}
      onHoverIn={look}
      onHoverOut={() => onLook()}
      onFocus={look}
      picture={
        <WordPicture name={name} live={playing === name} asleep={asleep} style={ui.picture} />
      }
      corner={
        count ? <Badge tone={lesson.id === 'mistakes' ? 'warm' : 'gold'}>{count}</Badge> : null
      }
    >
      <Name>{title}</Name>
      <Note>{note}</Note>
    </PhotoKey>
  );
}

const ui = StyleSheet.create({
  page: { paddingHorizontal: 16, paddingTop: 6, paddingBottom: 28 },
  widePage: { paddingTop: 20 },
  column: { width: '100%', maxWidth: 760, alignSelf: 'center', gap: 24 },
  hero: { borderRadius: 28, overflow: 'hidden' },
  stage: { height: 188, paddingLeft: '47%', paddingRight: 12, justifyContent: 'center' },
  broadStage: { minHeight: 320, paddingLeft: 340, justifyContent: 'center' },
  figure: { position: 'absolute', left: -52, bottom: -84, width: 256, height: 267 },
  bigFigure: { left: -4, bottom: -92, width: 380, height: 396 },
  bubble: { alignSelf: 'stretch', paddingHorizontal: 14 },
  broadBubble: { maxWidth: 380, padding: 20, gap: 16 },
  foot: { padding: 14 },
  asleep: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: -6 },
  seat: { width: '50%', padding: 6 },
  quarter: { width: '25%' },
  picture: { width: '100%', height: '100%', borderRadius: 0 },
});
