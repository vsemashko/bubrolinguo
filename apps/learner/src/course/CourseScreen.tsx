import React, { useState } from 'react';
import type { Lang, Lesson, Task } from '../concert/schema';
import type { Profile } from '../concert/engine';
import { blocked, waits } from '../concert/pause';
import { LessonHost } from '../concert/LessonHost';
import { useClips, useSessions } from '../concert/useSessions';
import { isOpen, nextLesson, path, unitOf } from './course';
import { recallLesson, reviewTasks } from './review';
import { topic01 } from './topic-01';
import { PathView } from './PathView';

const topics = [topic01];
const lessons = path(topics);
const packs = ['concert-audio'];
const words = Object.assign({}, ...topics.map((t) => t.words));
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
  const { profile, done } = course;
  const [opened] = useState(Date.now);
  const open = (l: Lesson) => course.open(fill(l, profile));
  const next = nextLesson(topics, profile.completed, later(profile));
  const goNext = !!done && !!next && !done.preview && !!unitOf(topics, done.lesson.id);
  return (
    <LessonHost
      course={course}
      clips={clips}
      reduced={reduced}
      words={words}
      onNext={goNext ? () => open(next) : undefined}
    >
      <PathView
        topics={topics}
        profile={profile}
        next={next}
        canOpen={(l) => canOpen(profile, l)}
        recall={recallLesson(topics, profile, opened)}
        onOpen={open}
        onConcert={onConcert}
        onLang={course.switchLang}
        reduced={reduced}
      />
    </LessonHost>
  );
}
