import React, { useState } from 'react';
import { Platform } from 'react-native';
import { lessons, nextIndex, type Profile } from './engine';
import type { Lang, Lesson } from './schema';
import { LessonHost } from './LessonHost';
import { nextName } from './finish/opening-facts';
import { Trail, type Tab } from './Trail';
import { useClips, useSessions } from './useSessions';
import { useWayBack } from '../ui/useWayBack';

const packs = ['concert-audio'];
const canOpen = (p: Profile, l: Lesson) =>
  p.completed.includes(l.id) || lessons.findIndex((x) => x.id === l.id) <= nextIndex(p);

export function Concert({
  owner,
  language,
  onExit,
  reduced,
}: {
  owner: string;
  language: Lang;
  onExit: () => void;
  reduced?: boolean;
}) {
  const course = useSessions('bubrolinguo:concert:v1:' + owner, language, lessons, canOpen);
  const clips = useClips(packs);
  useWayBack(onExit);
  const [tab, setTab] = useState<Tab>(() =>
    Platform.OS === 'web' && new URLSearchParams(window.location.search).get('concert') === 'voices'
      ? 'practice'
      : 'trail'
  );
  const { profile, done, open } = course;
  const next = lessons[nextIndex(profile)];
  const goNext = !!done && next && !done.preview && lessons.some((l) => l.id === done.lesson.id);
  return (
    <LessonHost
      course={course}
      clips={clips}
      reduced={reduced}
      onNext={goNext ? () => open(next) : undefined}
      nextLabel={goNext ? nextName(next, profile.lang) : undefined}
    >
      <Trail
        profile={profile}
        clips={clips}
        tab={tab}
        onTab={setTab}
        onOpen={open}
        onClose={onExit}
        onLang={course.switchLang}
        reduced={reduced}
      />
    </LessonHost>
  );
}
