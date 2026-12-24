import React, { useState } from 'react';
import type { Lang, Lesson } from '../concert/schema';
import type { Profile } from '../concert/engine';
import { LessonHost } from '../concert/LessonHost';
import { useClips, useSessions } from '../concert/useSessions';
import { nextLesson, path, unitOf } from './course';
import { recallLesson, reviewTasks } from './review';
import { topic01 } from './topic-01';
import { PathView } from './PathView';

const topics = [topic01];
const lessons = path(topics);
const packs = ['concert-audio'];
const canOpen = (p: Profile, l: Lesson) =>
  p.completed.includes(l.id) || nextLesson(topics, p.completed)?.id === l.id;

/** Reviews are written by what the learner has already done. */
function fill(l: Lesson, p: Profile): Lesson {
  const unit = unitOf(topics, l.id);
  return l.tasks.length || !unit ? l : { ...l, tasks: reviewTasks(topics, unit.id, p) };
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
  const next = nextLesson(topics, profile.completed);
  const goNext = !!done && !!next && !done.preview && !!unitOf(topics, done.lesson.id);
  return (
    <LessonHost
      course={course}
      clips={clips}
      reduced={reduced}
      onNext={goNext ? () => open(next) : undefined}
    >
      <PathView
        topics={topics}
        profile={profile}
        next={next}
        recall={recallLesson(topics, profile, opened)}
        onOpen={open}
        onConcert={onConcert}
        onLang={course.switchLang}
        reduced={reduced}
      />
    </LessonHost>
  );
}
