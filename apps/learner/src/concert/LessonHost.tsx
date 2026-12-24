import React, { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Button } from '../Button';
import { Celebration } from '../mascots/Mascot';
import { actors, local, type Lang } from './schema';
import { currentTask, score, type Session } from './engine';
import { Player } from './Player';
import { Story } from './Story';
import { s, Tap } from './design';
import type { Sessions } from './useSessions';

function Summary({
  session,
  lang,
  reduced,
  onClose,
  onNext,
  onSecond,
}: {
  session: Session;
  lang: Lang;
  reduced?: boolean;
  onClose: () => void;
  onNext?: () => void;
  onSecond: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { lesson, log, expired, preview, firstScore } = session;
  const jump = lesson.id === 'jump';
  const duel = lesson.id === 'duel';
  const pending = log.filter((a) => a.verdict === 'compare');
  const own = score(session);
  const checked = log.length - pending.length + (expired ? session.queue.length : 0);
  const wrong = log.filter((a) => a.verdict === 'retry');
  const handoff = duel && firstScore === undefined;
  return (
    <ScrollView contentContainerStyle={[s.center, { justifyContent: 'center' }]}>
      <View style={[s.wrap, { paddingVertical: 16 }]}>
        <Celebration presenter={{ id: actors[lesson.actor], reduced }} language={lang} />
        <Text style={[s.tag, { textAlign: 'center' }]}>{local(lesson.title, lang)}</Text>
        <Text style={[s.title, { textAlign: 'center' }]}>
          {jump
            ? own >= 8
              ? tr('Открыт раздел 4', 'Unit 4 unlocked')
              : tr('Продолжай со своего места', 'Keep going from your current lesson')
            : handoff
              ? tr('Передай устройство второму игроку', 'Pass the device to player two')
              : duel
                ? firstScore === own
                  ? tr('Ничья!', 'A tie!')
                  : tr('Победил игрок ', 'Winner · Player ') + (own > firstScore! ? '2' : '1')
                : expired
                  ? tr('Время вышло', 'Time’s up')
                  : preview
                    ? tr('Предпросмотр завершён', 'Preview complete')
                    : tr('Готово!', 'All done!')}
        </Text>
        <View style={s.card}>
          {checked > 0 ? (
            <Text style={s.name}>
              {duel ? tr('Игра', 'Score') : tr('Верно без подсказки', 'Correct without help')} ·{' '}
              {duel && firstScore !== undefined ? firstScore + ' — ' + own : own + ' / ' + checked}
            </Text>
          ) : null}
          {jump ? (
            <Text style={s.text}>
              {tr(
                'Для перехода нужно 8 из 10. Пропущенные уроки можно пройти позже.',
                'You need 8 out of 10 to jump. Skipped lessons are still available.'
              )}
            </Text>
          ) : null}
          {preview ? (
            <Text style={s.small}>
              {tr('Точка на пути не изменилась.', 'Your place on the path is unchanged.')}
            </Text>
          ) : null}
          {pending.length ? (
            <Text style={s.text}>
              {tr('Самопроверка без оценки', 'Ungraded comparisons')} · {pending.length}
            </Text>
          ) : null}
          {wrong.length > 0 && !duel ? (
            <Text style={s.text}>
              {tr('Ошибки', 'Mistakes')} · {wrong.length}
            </Text>
          ) : null}
          {jump
            ? wrong.map((a) => (
                <Text key={a.id} style={s.text}>
                  {a.id} · {local(lesson.tasks.find((t) => t.id === a.id)!.why, lang)}
                </Text>
              ))
            : null}
          {lesson.kind === 'call' || lesson.kind === 'guided' || lesson.kind === 'roleplay'
            ? log.map((a, i) => {
                const q = lesson.tasks.find((t) => t.id === a.id)!;
                return (
                  <View style={{ gap: 4 }} key={i}>
                    <Text style={s.small}>{q.lines?.at(-1)?.[1] ?? local(q.prompt, lang)}</Text>
                    <Text style={s.name}>{a.text}</Text>
                    {a.reply ? <Text style={s.text}>{a.reply}</Text> : null}
                  </View>
                );
              })
            : null}
        </View>
        {handoff ? (
          <Button onPress={onSecond}>{tr('Начать второй раунд', 'Start round two')}</Button>
        ) : null}
        {onNext ? <Button onPress={onNext}>{tr('Следующий урок', 'Next lesson')}</Button> : null}
        <Tap icon="footsteps" onPress={onClose} label={tr('К занятиям', 'Back to lessons')} />
      </View>
    </ScrollView>
  );
}

/** The open lesson, its result, or the list of lessons passed as children. */
export function LessonHost({
  course,
  clips,
  reduced,
  onNext,
  children,
}: {
  course: Sessions;
  clips?: Record<string, string>;
  reduced?: boolean;
  onNext?: () => void;
  children: ReactNode;
}) {
  const { profile, sounds, active, done, failed, open, update, answer, leave } = course;
  const { lang } = profile;
  const shared = { sounds, lang, reduced, onExit: leave };
  return (
    <SafeAreaView style={s.root}>
      <KeyboardAvoidingView style={s.body} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {failed ? (
          <Text accessibilityRole="alert" style={s.error}>
            {lang === 'ru'
              ? 'Не удалось сохранить прогресс на устройстве.'
              : 'Unable to save progress on this device.'}
          </Text>
        ) : null}
        {!clips && active ? (
          <Text style={s.small}>{lang === 'ru' ? 'Загружаем голоса…' : 'Loading voices…'}</Text>
        ) : active && clips ? (
          active.lesson.kind === 'story' && active.lesson.once ? (
            <Story
              key={active.lesson.id}
              {...shared}
              session={active}
              clips={clips}
              advance={answer}
            />
          ) : (
            <Player
              key={active.lesson.id + '/' + active.log.length}
              {...shared}
              session={active}
              clips={clips}
              update={update}
              accepted={profile.accepted?.[currentTask(active).id]}
              advance={answer}
              expire={() => update({ ...active, expired: true })}
            />
          )
        ) : done ? (
          <Summary
            session={done}
            lang={lang}
            reduced={reduced}
            onClose={leave}
            onNext={onNext}
            onSecond={() => open(done.lesson, { firstScore: score(done) })}
          />
        ) : (
          children
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
