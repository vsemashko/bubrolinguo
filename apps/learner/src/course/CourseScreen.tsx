import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { green, s, Tap } from '../concert/design';
import type { Lang, Lesson, Task } from '../concert/schema';
import type { Profile } from '../concert/engine';
import { blocked, waits } from '../concert/pause';
import { LessonHost } from '../concert/LessonHost';
import { useClips, useSessions } from '../concert/useSessions';
import { isOpen, nextLesson, path, unitOf } from './course';
import { recallLesson, reviewTasks } from './review';
import { topic01 } from './topic-01';
import { PathView } from './PathView';
import { PracticeView } from './PracticeView';
import { practiceSets } from './practice';
import { Tabs, type Tab } from './Tabs';
import { lemmas, wordCounts, WORDS } from './vocabulary';
import { WordsView } from './WordsView';

const topics = [topic01];
const lessons = path(topics);
const packs = ['concert-audio'];
const words = Object.assign(lemmas(topics), ...topics.map((t) => t.words));
/** Radio does not hold up the path while the learner cannot listen. */
const later = (p: Profile) => (l: Lesson) => waits(l, p.paused);
const canOpen = (p: Profile, l: Lesson) => isOpen(topics, p.completed, l, later(p));

/** Reviews are written by what the learner has already done. */
function fill(l: Lesson, p: Profile): Lesson {
  const unit = unitOf(topics, l.id);
  if (l.tasks.length || !unit) return l;
  const fits = (t: Task) => !blocked(t, l.kind, p.paused);
  return { ...l, tasks: reviewTasks(topics, unit.id, p, Date.now(), fits) };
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
  const course = useSessions('bubrolinguo:course:v1:' + owner, language, lessons, canOpen);
  const clips = useClips(packs);
  const { profile, done, active } = course;
  const { lang, completed } = profile;
  const [opened] = useState(Date.now);
  const [tab, setTab] = useState<Tab>('path');
  const [listed, setListed] = useState(false);
  // New sets are made when a lesson has been closed, not after every answer.
  const [made, setMade] = useState({ profile, now: opened });
  if (!active && made.profile !== profile) setMade({ profile, now: Date.now() });
  const showTab = (to: Tab) => {
    setTab(to);
    setListed(false);
    setMade({ profile, now: Date.now() });
  };
  const { sets, counts } = useMemo(
    () => ({
      sets: practiceSets(topics, made.profile, made.now),
      counts: wordCounts(topics, made.profile, made.now),
    }),
    [made]
  );
  const wordSet = sets.find(({ lesson }) => lesson.id === WORDS)!.lesson;
  const open = (l: Lesson) => course.open(fill(l, profile));
  const next = nextLesson(topics, profile.completed, later(profile));
  const goNext = !!done && !!next && !done.preview && !!unitOf(topics, done.lesson.id);
  // More of the same: the mistakes that are left, or five more words.
  const more =
    done?.lesson.id === WORDS && counts.fresh + counts.due > 0
      ? { label: lang === 'ru' ? 'Ещё слова' : 'More words', lesson: wordSet }
      : done?.lesson.id === 'mistakes' && sets[0].count > 0
        ? { label: lang === 'ru' ? 'Ещё ошибки' : 'More mistakes', lesson: sets[0].lesson }
        : undefined;
  return (
    <LessonHost
      course={course}
      clips={clips}
      reduced={reduced}
      words={words}
      onNext={goNext ? () => open(next) : more && (() => open(more.lesson))}
      nextLabel={more?.label}
    >
      <View style={s.head}>
        <Text style={[s.title, { fontSize: 22, color: green, flex: 1 }]}>bubrolinguo</Text>
        <Tap label={lang.toUpperCase()} icon="language" onPress={course.switchLang} />
      </View>
      {tab === 'path' ? (
        <PathView
          topics={topics}
          profile={profile}
          next={next}
          canOpen={(l) => canOpen(profile, l)}
          recall={recallLesson(topics, profile, opened)}
          onOpen={open}
          onConcert={onConcert}
          reduced={reduced}
        />
      ) : listed ? (
        <WordsView
          topics={topics}
          profile={profile}
          lesson={wordSet}
          clips={clips ?? {}}
          onOpen={open}
          onBack={() => setListed(false)}
        />
      ) : (
        <PracticeView
          sets={sets}
          counts={counts}
          onWords={() => setListed(true)}
          replays={lessons.filter((l) => l.once && completed.includes(l.id))}
          started={(id) => !!profile.sessions[id]}
          lang={lang}
          onOpen={open}
          reduced={reduced}
        />
      )}
      <Tabs tab={tab} lang={lang} mistakes={sets[0].count} onTab={showTab} />
    </LessonHost>
  );
}
