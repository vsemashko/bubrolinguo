import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { s } from '../concert/design';
import type { Lang, Lesson, Task } from '../concert/schema';
import { begunIn, type Profile } from '../concert/engine';
import { blocked, waits } from '../concert/pause';
import { learnedIn } from '../concert/finish/finish-facts';
import { Pages } from '../concert/Gloss';
import { LessonHost } from '../concert/LessonHost';
import { localServer } from '../concert/log';
import { PronunciationCheck } from '../concert/PronunciationCheck';
import { moving } from '../concert/moving';
import { nextName } from '../concert/finish/opening-facts';
import { useClips, useSessions } from '../concert/useSessions';
import { loadWordPictures } from '../ui/illustrations';
import { motion } from '../ui/motion';
import { Text } from '../ui/Text';
import { Pill } from '../ui/Key';
import { useWide } from '../ui/Theme';
import { isOpen, nextLesson, route, unitOf } from './course';
import { roadPage } from './atlas';
import { recallLesson, reviewTasks } from './review';
import { compose, rate, renew } from './variety';
import { topic01 } from './topic-01';
import { topic02 } from './topic-02';
import { followUp, practiceAfter, rememberAnswer, transfer, withTransfer } from './production';
import { RoadView } from './road/RoadView';
import { Paper } from './road/Paper';
import { WordMark } from './Signs';
import { Rail, Settings, Tabs, type Tab } from './Tabs';
import { useToday } from './useToday';
import { study } from './study';

/** Where the progress is kept, with the name of the learner behind it. */
export const COURSE = 'bubrolinguo:course:v1:';
const SoundTrainer = React.lazy(() =>
  import('../sounds/SoundTrainer').then(({ SoundTrainer }) => ({ default: SoundTrainer }))
);
const topics = [topic01, topic02];
const { lessons, sections } = route(topics);
const calls = sections.flatMap(({ unit }) => unit.call ?? []);
const packs = ['concert-audio', 'course-audio', 'radio-audio'];
const basicWords = Object.assign({}, ...topics.map((t) => t.words));
type Library = ReturnType<typeof import('./library').libraryFor>;
let ready: Library | undefined;

/** Keep the dictionary, word exercises and practice screens off the critical path. */
function useLibrary(needed: boolean) {
  const [library, setLibrary] = useState(ready);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!needed || library || failed) return;
    let live = true;
    void Promise.all([import('./library'), loadWordPictures()])
      .then(([{ libraryFor }]) => {
        ready ??= libraryFor(topics);
        if (live) setLibrary(ready);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [needed, library, failed]);
  return { library, failed, retry: () => setFailed(false) };
}
/** Radio does not hold up the path while the learner cannot listen. */
const later = (p: Profile) => (l: Lesson) => waits(l, p.paused);
const canOpen = (p: Profile, l: Lesson) => isOpen(topics, p.completed, l, later(p));

/** A lesson picks its exercises when it opens. A review is written by what has been done so far. */
function fill(l: Lesson, p: Profile): Lesson {
  const unit = unitOf(topics, l.id);
  const saved = begunIn(p, l, !canOpen(p, l));
  if (l.variants || l.debut) return saved ? renew(saved.lesson, l) : compose(l, p);
  if (!unit || l.id !== unit.lessons[4]?.id) return l;
  if (saved) return saved.lesson;
  const now = Date.now();
  // A question with a written alternative can still be the most urgent mistake.
  const fits = (t: Task) => !!t.byEar || !blocked(t, l.kind, p.paused);
  const tasks = l.tasks.length ? l.tasks : reviewTasks(topics, unit.id, p, now, fits);
  return { ...l, tasks: withTransfer(tasks, transfer(topics, p, now), p) };
}

export function CourseScreen({
  owner,
  language,
  onConcert,
  reduced,
}: {
  owner: string;
  language: Lang;
  onConcert: () => void;
  reduced?: boolean;
}) {
  const course = moving(
    useSessions(COURSE + owner, language, lessons, canOpen, rate, true, (p, s, r, now) =>
      rememberAnswer(topics, p, s, r, now)
    )
  );
  const clips = useClips(packs);
  const wide = useWide();
  const { profile, done, active } = course;
  const { lang, completed } = profile;
  const today = useToday();
  const [check, setCheck] = useState<'sounds' | 'phrases' | undefined>(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location?.search).has('sounds')
      ? 'sounds'
      : undefined
  );
  const [tab, setTab] = useState<Tab>(check === 'sounds' ? 'practice' : 'path');
  /** A page of the dictionary that lies over a lesson. */
  const [card, setCard] = useState<string>();
  const next = nextLesson(topics, completed, later(profile));
  const { library, failed, retry } = useLibrary(
    tab !== 'path' ||
      !!active ||
      !!done ||
      !!card ||
      !next ||
      !!profile.mistakes.length ||
      !!profile.memory ||
      !!profile.study
  );
  const pages = useMemo(
    () => ({ find: (name: string) => library?.find(name), open: setCard }),
    [library]
  );
  // New sets are made when a lesson has been closed, not after every answer, and on a new day.
  const [made, setMade] = useState({ profile, today, now: today });
  const renewed = () => setMade({ profile, today, now: Date.now() });
  if (!active && (made.profile !== profile || made.today !== today)) renewed();
  const showTab = (to: Tab) => {
    setTab(to);
    renewed();
  };
  const practice = useMemo(() => library?.practice(made.profile, made.now), [library, made]);
  const extra = useMemo(
    () =>
      tab === 'practice' && {
        extras: practiceAfter(lessons, made.profile),
        recallTurns: transfer(topics, made.profile, made.now),
      },
    [tab, made]
  );
  const mistakes = practice?.sets[0];
  const due = practice?.counts.due ?? 0;
  const open = (l: Lesson) => course.open(fill(l, profile));
  // Keep the page through a preview or review. New progress takes us back to the next lesson.
  const [browsing, setBrowsing] = useState<{ unit: string; at?: string }>();
  if (browsing && browsing.at !== next?.id) setBrowsing(undefined);
  const page = useMemo(() => roadPage(topics, next, browsing?.unit), [next, browsing]);
  const original = done && lessons.find((l) => l.id === done.lesson.id);
  const further = original && followUp(original, profile, done);
  const goNext =
    !!done && !!next && !done.preview && !!unitOf(topics, done.lesson.id.replace(/^after-/, ''));
  const moreWords = done && library?.more(profile, made.now, done.lesson.id);
  // More of the same: the mistakes that are left, or ten more words.
  const more = moreWords
    ? { label: lang === 'ru' ? 'Ещё слова' : 'More words', lesson: moreWords }
    : done?.lesson.id === 'mistakes' && mistakes && mistakes.count > 0
      ? { label: lang === 'ru' ? 'Ещё ошибки' : 'More mistakes', lesson: mistakes.lesson }
      : undefined;
  /** Ten expressions from memory, a week after a topic. */
  const recall = recallLesson(topics, profile, made.now);
  const tabs = {
    tab,
    lang,
    mistakes: mistakes?.count ?? 0,
    due,
    recall: !!recall,
    onTab: showTab,
  };
  if (check === 'sounds')
    return (
      <React.Suspense fallback={<ActivityIndicator style={s.body} />}>
        <SoundTrainer
          owner={owner}
          lang={lang}
          reduced={reduced}
          onClose={() => setCheck(undefined)}
        />
      </React.Suspense>
    );
  if (check === 'phrases')
    return (
      <PronunciationCheck
        clips={clips ?? {}}
        lang={lang}
        reduced={reduced}
        onClose={() => setCheck(undefined)}
      />
    );
  const waiting = (
    <View style={ui.waiting}>
      <Text style={s.text}>
        {failed
          ? lang === 'ru'
            ? 'Не удалось загрузить материалы.'
            : 'Unable to load materials.'
          : lang === 'ru'
            ? 'Загружаем материалы…'
            : 'Loading materials…'}
      </Text>
      {failed ? (
        <Pill onPress={retry} label={lang === 'ru' ? 'Попробовать ещё раз' : 'Try again'} />
      ) : null}
    </View>
  );
  const views = {
    path: () => (
      <RoadView
        key={page.unit.id}
        page={page}
        onSelect={(unit) =>
          setBrowsing(unit === page.current.id ? undefined : { unit, at: next?.id })
        }
        topics={topics}
        profile={profile}
        next={next}
        canOpen={(l) => canOpen(profile, l)}
        recall={recall}
        practice={practice}
        clips={clips ?? {}}
        onOpen={open}
        onConcert={onConcert}
        reduced={reduced}
      />
    ),
    practice: () =>
      !library || !practice || !extra ? (
        waiting
      ) : (
        <library.PracticeView
          onTrainer={() => setCheck('sounds')}
          onPronunciation={localServer ? () => setCheck('phrases') : undefined}
          {...extra}
          sets={practice.sets}
          counts={practice.counts}
          replays={lessons.filter((l) => l.once && completed.includes(l.id))}
          calls={calls.filter((l) => profile.stats?.[l.id])}
          paused={profile.paused}
          recall={recall}
          started={(id) => !!profile.sessions[id]}
          lang={lang}
          onOpen={open}
          onPath={() => showTab('path')}
          reduced={reduced}
        />
      ),
    words: () =>
      !library || !practice ? (
        waiting
      ) : (
        <library.Album
          topics={library.topics}
          profile={profile}
          clips={clips ?? {}}
          lesson={practice.wordSet}
          now={made.now}
          onOpen={open}
          onPath={() => showTab('path')}
          onStudy={(list, on) => course.change((p) => study(p, list, on))}
        />
      ),
  };
  return (
    <Pages.Provider value={pages}>
      <LessonHost
        course={course}
        clips={clips}
        reduced={reduced}
        words={library?.words ?? basicWords}
        learned={
          done &&
          library &&
          learnedIn(library.vocabulary, done, done.before ?? profile, profile, lang)
        }
        onNext={goNext ? () => open(next) : more && (() => open(more.lesson))}
        nextLabel={goNext ? nextName(next, lang) : more?.label}
        followUp={further && { lesson: further, open: () => open(further) }}
      >
        <View style={[s.body, motion.screen, wide && ui.wide]}>
          {wide ? (
            <Rail {...tabs} onLang={course.switchLang} />
          ) : (
            <View style={ui.head}>
              <WordMark height={34} />
              <Settings lang={lang} onLang={course.switchLang} />
            </View>
          )}
          <View style={s.body}>{views[tab]()}</View>
          {wide ? null : <Tabs {...tabs} />}
        </View>
      </LessonHost>
      {card && !library ? (
        <Paper lang={lang} width={480} onClose={() => setCard(undefined)}>
          <View style={{ padding: 48 }}>{waiting}</View>
        </Paper>
      ) : null}
      {card && library ? (
        <library.WordCard
          name={card}
          topics={library.topics}
          clips={clips ?? {}}
          lang={lang}
          onClose={() => setCard(undefined)}
        />
      ) : null}
    </Pages.Provider>
  );
}

const ui = StyleSheet.create({
  waiting: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  wide: { flexDirection: 'row' },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 52,
    paddingLeft: 14,
    paddingRight: 16,
  },
});
