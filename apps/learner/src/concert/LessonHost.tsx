import React, { useState, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, View } from 'react-native';
import { go } from '../ui/go';
import { Text } from '../ui/Text';
import { useWayBack } from '../ui/useWayBack';
import { currentTask, score, type Session } from './engine';
import { Call } from './call/Call';
import { callWords } from './call/call-phrases';
import { Finish } from './finish/Finish';
import type { Learned } from './finish/finish-facts';
import { Opening } from './finish/Opening';
import { opens } from './finish/opening-facts';
import { Player } from './Player';
import { Story } from './Story';
import { s } from './design';
import { Dictionary } from './Gloss';
import type { Skill } from './pause';
import type { Words } from './words';
import type { Sessions } from './useSessions';

const none: Words = {};

/** The way back of the browser leaves the lesson. It waits where it was left, like after the ×. */
function WayBack({ onBack }: { onBack: () => void }) {
  useWayBack(() => onBack());
  return null;
}

/** The open lesson, its result, or the list of lessons passed as children. */
export function LessonHost({
  course,
  clips,
  reduced,
  words = none,
  learned,
  onNext,
  nextLabel,
  followUp,
  children,
}: {
  course: Sessions;
  clips?: Record<string, string>;
  reduced?: boolean;
  /** Translations for the words of every lesson. */
  words?: Words;
  /** The new words of the lesson that has just ended. */
  learned?: Learned[];
  onNext?: () => void;
  nextLabel?: string;
  followUp?: React.ComponentProps<typeof Finish>['followUp'];
  children: ReactNode;
}) {
  const { profile, sounds, active, done, failed, notice, open, update, answer, leave } = course;
  const [talked, setTalked] = useState(0);
  /** The lesson whose title has been seen. */
  const [begun, setBegun] = useState<string>();
  if (!active && begun) setBegun(undefined);
  const { lang, paused = {} } = profile;
  const shared = { sounds, lang, reduced, onExit: leave, quiet: !!paused.listen };
  // On the path the pause explains why some lessons are passed over.
  const pauses = active ? [notice] : done ? [] : (['listen', 'speak'] as const);
  function until(skill: Skill, end: number) {
    const time = new Date(end).toLocaleTimeString(lang === 'ru' ? 'ru' : 'en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
    if (lang === 'ru')
      return (
        (skill === 'listen' ? 'Без заданий на слух до ' : 'Без заданий на говорение до ') + time
      );
    return (skill === 'listen' ? 'No listening until ' : 'No speaking until ') + time;
  }
  function play(session: Session, clips: Record<string, string>) {
    const { lesson } = session;
    const player = { ...shared, session, clips, advance: answer };
    if (lesson.kind === 'call')
      return <Call key={lesson.id} {...player} update={update} onTime={setTalked} />;
    if (lesson.kind === 'story' && lesson.once) return <Story key={lesson.id} {...player} />;
    return (
      <Player
        key={lesson.id + '/' + session.log.length + '/' + session.queue[0]}
        {...player}
        update={update}
        accepted={profile.accepted?.[currentTask(session).id]}
        noSpeaking={!!paused.speak}
        cannot={course.cannot}
        expire={() => update({ ...session, expired: true })}
      />
    );
  }
  const calling = active?.lesson.kind === 'call';
  const opening = !!active && opens(active) && begun !== active.lesson.id;
  // The picture of a call goes from edge to edge. Only its buttons keep away from the notch.
  const Frame = calling || opening ? View : SafeAreaView;
  return (
    <Dictionary.Provider value={calling ? { ...callWords, ...words } : words}>
      <Frame style={s.root}>
        <KeyboardAvoidingView
          style={s.body}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {active || done ? <WayBack onBack={leave} /> : null}
          {failed ? (
            <Text accessibilityRole="alert" style={s.error}>
              {lang === 'ru'
                ? 'Не удалось сохранить прогресс на устройстве.'
                : 'Unable to save progress on this device.'}
            </Text>
          ) : null}
          {pauses.map((skill) =>
            skill && paused[skill] ? (
              <Text key={skill} accessibilityLiveRegion="polite" style={s.notice}>
                {until(skill, paused[skill])}
              </Text>
            ) : null
          )}
          {!clips && active ? (
            <Text style={s.small}>{lang === 'ru' ? 'Загружаем голоса…' : 'Loading voices…'}</Text>
          ) : active && opening ? (
            <Opening
              lesson={active.lesson}
              lang={lang}
              reduced={reduced}
              onStart={() => go('next', () => setBegun(active.lesson.id))}
              onExit={leave}
            />
          ) : active && clips ? (
            play(active, clips)
          ) : done ? (
            <Finish
              session={done}
              profile={profile}
              before={done.before}
              learned={learned}
              clips={clips ?? {}}
              talked={talked}
              lang={lang}
              reduced={reduced}
              onClose={leave}
              onNext={onNext}
              nextLabel={nextLabel}
              followUp={followUp}
              onSecond={() => open(done.lesson, { firstScore: score(done) })}
            />
          ) : (
            children
          )}
        </KeyboardAvoidingView>
      </Frame>
    </Dictionary.Provider>
  );
}
