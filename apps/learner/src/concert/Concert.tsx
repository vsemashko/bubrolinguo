import React, { useEffect, useState } from 'react';
import { SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { Button } from '../Button';
import { Celebration } from '../mascots/Mascot';
import { actors, local, type Lang, type Lesson } from './schema';
import {
  advance,
  currentTask,
  initial,
  lessons,
  nextIndex,
  restore,
  score,
  start,
  type Session,
  type Profile,
} from './engine';
import { load, save } from './store';
import { useSounds } from './useSounds';
import { Player } from './Player';
import { Trail, type Tab } from './Trail';
import { s, Tap } from './design';

type Options = NonNullable<Parameters<typeof start>[2]>;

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
  const key = 'bubrolinguo:concert:v1:' + owner;
  const [loaded] = useState(() => {
    try {
      return { profile: restore(load(key), language), failed: false };
    } catch {
      return { profile: initial(language), failed: true };
    }
  });
  const sounds = useSounds();
  const [profile, setProfile] = useState<Profile>(loaded.profile);
  const [failed, setFailed] = useState(loaded.failed);
  const [tab, setTab] = useState<Tab>(() =>
    Platform.OS === 'web' && new URLSearchParams(window.location.search).get('concert') === 'voices'
      ? 'practice'
      : 'trail'
  );
  const [id, setId] = useState<string>();
  const [done, setDone] = useState<Session>();
  const [clips, setClips] = useState<Record<string, string>>();
  const active = id ? profile.sessions[id] : undefined;
  const lang = profile.lang;
  useEffect(() => {
    const abort = new AbortController();
    const base = Platform.OS === 'web' ? '' : process.env.EXPO_PUBLIC_MEDIA_BASE_URL;
    if (base === undefined) {
      setClips({});
      return;
    }
    const timer = setTimeout(() => abort.abort(), 4000);
    let mounted = true;
    void fetch(base + '/concert-audio/index.json', { signal: abort.signal })
      .then(async (r) => (r.ok ? await r.json() : {}))
      .catch(() => ({})) // A missing optional pack still allows device speech.
      .then((data) => {
        clearTimeout(timer);
        if (mounted) setClips(data ?? {});
      });
    return () => {
      mounted = false;
      clearTimeout(timer);
      abort.abort();
    };
  }, []);
  useEffect(() => {
    if (loaded.failed) return;
    try {
      save(key, JSON.stringify(profile));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [key, profile, loaded.failed]);
  function update(session: Session, p = profile) {
    const lessonId = session.lesson.id;
    const sessions = { ...p.sessions };
    if (session.queue.length && !session.expired) {
      sessions[lessonId] = session;
      setId(lessonId);
      setDone(undefined);
    } else {
      delete sessions[lessonId];
      sounds.cue('finished');
      setDone(session);
      setId(undefined);
    }
    setProfile({
      ...p,
      sessions,
      last: sessions[lessonId] ? lessonId : Object.keys(sessions).at(-1),
    });
  }
  function open(l: Lesson, opts: Options = {}) {
    sounds.clear();
    const existing = profile.sessions[l.id];
    const position = lessons.findIndex((lesson) => lesson.id === l.id);
    const preview = position > nextIndex(profile) && !profile.completed.includes(l.id);
    update(
      existing
        ? { ...existing, lesson: l.glossary ? l : existing.lesson, preview }
        : start(l, profile, { ...opts, preview })
    );
  }
  const next = lessons[nextIndex(profile)];
  const goNext = !!done && next && !done.preview && lessons.some((l) => l.id === done.lesson.id);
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
          <Player
            key={active.lesson.id + '/' + active.log.length}
            session={active}
            sounds={sounds}
            lang={lang}
            clips={clips}
            reduced={reduced}
            update={update}
            accepted={profile.accepted?.[currentTask(active).id]}
            advance={(result, input) => {
              const out = advance(profile, input ? { ...active, input } : active, result);
              update(out.session, out.profile);
            }}
            expire={() => update({ ...active, expired: true })}
            onExit={() => {
              sounds.clear();
              setId(undefined);
            }}
          />
        ) : done ? (
          <Summary
            session={done}
            lang={lang}
            reduced={reduced}
            onClose={() => {
              sounds.clear();
              setDone(undefined);
            }}
            onNext={goNext ? () => open(next) : undefined}
            onSecond={() => open(done.lesson, { firstScore: score(done) })}
          />
        ) : (
          <Trail
            profile={profile}
            clips={clips}
            tab={tab}
            onTab={setTab}
            onOpen={open}
            onClose={onExit}
            onLang={() => setProfile({ ...profile, lang: lang === 'ru' ? 'en' : 'ru' })}
            reduced={reduced}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
