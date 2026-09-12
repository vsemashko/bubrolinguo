import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
  AppState,
} from 'react-native';
import type { User } from '@supabase/supabase-js';
import * as Crypto from 'expo-crypto';
import * as Linking from 'expo-linking';
import {
  validateBundle,
  type ActiveSession,
  type Attempt,
  type SourceLanguage,
} from '@bubrolinguo/content-contracts';
import { gradeExercise } from '@bubrolinguo/learning-domain';
import { supabase, configured, signInGoogle, redirectTo, handleCallback } from './src/auth';
import { readSession, saveSession, type StoredSession } from './src/storage';
import { ensureMedia, shellReady } from './src/media';
import { verifyCanonicalBundle } from './src/hash';
import { copy } from './src/copy';
import { AudioControl } from './src/AudioControl';

type Page = 'course' | 'words' | 'account' | 'session';
function Button({
  children,
  onPress,
  disabled = false,
  secondary = false,
}: {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[s.button, secondary && s.secondary, disabled && s.disabled]}
    >
      <Text style={[s.buttonText, secondary && s.secondaryText]}>{children}</Text>
    </Pressable>
  );
}
const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
export default function App() {
  const [lang, setLang] = useState<SourceLanguage>('en');
  const t = copy[lang];
  const [user, setUser] = useState<User | null>(null),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false);
  const [page, setPage] = useState<Page>('course'),
    [stored, setStored] = useState<StoredSession | null>(null),
    [notice, setNotice] = useState(''),
    [error, setError] = useState('');
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [recovering, setRecovering] = useState(false);
  const [answer, setAnswer] = useState(''),
    [feedback, setFeedback] = useState<ReturnType<typeof gradeExercise> | null>(null),
    [explanation, setExplanation] = useState(false),
    [played, setPlayed] = useState(false);
  const [newWords, setNewWords] = useState('10'),
    [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'),
    [completed, setCompleted] = useState(false);
  const identity = useRef<string | null>(null);
  const generation = useRef(0);
  const operation = useRef(false);
  const sessionRef = useRef<StoredSession | null>(null);
  const assignStored = (v: StoredSession | null) => {
    sessionRef.current = v;
    setStored(v);
  };
  const current = stored?.value;
  const exercise =
    current &&
    (current.cursor < current.bundle.exercises.length
      ? current.bundle.exercises[current.cursor]
      : current.bundle.exercises.find((e) => e.exerciseId === current.retryIds[0]));
  const resetAnswer = () => {
    setAnswer('');
    setFeedback(null);
    setExplanation(false);
    setPlayed(false);
  };
  const reload = useCallback(async (id: string) => {
    const version = generation.current;
    const saved = await readSession(id);
    if (identity.current !== id || generation.current !== version) return;
    assignStored(saved);
    if (saved && !saved.value.acknowledgement) {
      try {
        const mediaUris = await ensureMedia(saved.value.bundle.media, false);
        const ready = await shellReady();
        if (identity.current === id && generation.current === version)
          assignStored({ ...saved, value: { ...saved.value, mediaUris, offlineReady: ready } });
      } catch (e) {
        if (identity.current === id && generation.current === version) {
          assignStored({ ...saved, value: { ...saved.value, offlineReady: false } });
          setError(message(e));
        }
      }
    }
  }, []);
  const changeUser = useCallback(
    (u: User | null) => {
      if (identity.current !== u?.id) {
        generation.current++;
        identity.current = u?.id ?? null;
        assignStored(null);
        setPage('course');
        resetAnswer();
        setCompleted(false);
        setError('');
        setNotice('');
        setNewWords('10');
      }
      setUser(u);
      if (u) {
        void reload(u.id).catch((e) => setError(message(e)));
        setTimeout(() => {
          void (async () => {
            const id = u.id;
            const result = await supabase!.from('account_settings').select('*').maybeSingle();
            if (identity.current === id && result.data) {
              setTimezone(result.data.timezone);
              if (result.data.source_language) setLang(result.data.source_language);
              if (result.data.new_words_per_day !== undefined)
                setNewWords(String(result.data.new_words_per_day));
            }
            const progress = await supabase!.from('lesson_progress').select('lesson_id');
            if (identity.current === id) setCompleted(Boolean(progress.data?.length));
          })();
        }, 0);
      }
      setLoading(false);
    },
    [reload]
  );
  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    let live = true;
    void supabase.auth
      .getSession()
      .then(({ data }) => {
        if (live) changeUser(data.session?.user ?? null);
      })
      .catch((e) => {
        setError(message(e));
        setLoading(false);
      });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!live) return;
      if (event === 'PASSWORD_RECOVERY') setRecovering(true);
      changeUser(session?.user ?? null);
    });
    const link = Linking.addEventListener('url', (e) => {
      void handleCallback(e.url).catch((err) => setError(message(err)));
    });
    void Linking.getInitialURL()
      .then((url) => {
        if (url && Platform.OS !== 'web') return handleCallback(url);
      })
      .catch((e) => setError(message(e)));
    return () => {
      live = false;
      data.subscription.unsubscribe();
      link.remove();
    };
  }, [changeUser]);
  useEffect(() => {
    if (Platform.OS === 'web' && 'serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch(() => {
        /* Development server has no exported offline shell. */
      });
    }
  }, []);
  async function run(task: () => Promise<void>) {
    if (operation.current) return;
    operation.current = true;
    setBusy(true);
    setError('');
    try {
      await task();
    } catch (e) {
      setError(message(e));
    } finally {
      operation.current = false;
      setBusy(false);
    }
  }
  async function persist(value: ActiveSession) {
    const id = identity.current;
    if (!id || id !== value.bundle.accountId) throw new Error(t.needsAuth);
    const before = sessionRef.current;
    const saved = await saveSession(id, value, before?.revision ?? 0);
    if (identity.current === id) assignStored(saved);
    return saved;
  }
  async function sync() {
    const state = sessionRef.current;
    const id = identity.current;
    if (!supabase || !state?.value.completion || state.value.acknowledgement || !id) return;
    const token = await supabase.auth.getSession();
    if (
      token.data.session?.user.id !== id ||
      state.value.bundle.accountId !== id ||
      identity.current !== id
    )
      throw new Error(t.needsAuth);
    const version = generation.current;
    const { data, error } = await supabase.rpc('complete_session', {
      p_event: state.value.completion,
    });
    if (error) throw new Error(error.code === 'PGRST301' ? t.needsAuth : error.message);
    if (identity.current !== id || generation.current !== version) return;
    if (
      data?.eventId !== state.value.completion.eventId ||
      data?.sessionId !== state.value.bundle.sessionId
    )
      throw new Error('Unexpected sync acknowledgement');
    await persist({
      ...state.value,
      acknowledgement: { eventId: data.eventId, sessionId: data.sessionId },
    });
    setNotice(t.synced);
    if (state.value.bundle.kind === 'lesson') setCompleted(true);
  }
  useEffect(() => {
    const attemptSync = () => {
      if (sessionRef.current?.value.completion && !sessionRef.current.value.acknowledgement)
        void run(sync);
    };
    if (Platform.OS === 'web') {
      window.addEventListener('online', attemptSync);
      return () => window.removeEventListener('online', attemptSync);
    }
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'active') attemptSync();
    });
    return () => listener.remove();
  });
  async function start(kind: 'lesson' | 'words') {
    if (!supabase || !user) return;
    if (sessionRef.current && !sessionRef.current.value.acknowledgement) {
      setPage('session');
      return;
    }
    setNotice(t.download);
    const id = user.id;
    const version = generation.current;
    const { data, error } = await supabase.rpc('begin_session', {
      p_source_language: lang,
      p_timezone: timezone,
      p_kind: kind,
    });
    if (error) throw error;
    const b = await verifyCanonicalBundle(data);
    validateBundle(b);
    if (b.accountId !== id) throw new Error('Session account mismatch');
    const mediaUris = await ensureMedia(b.media, true);
    const ready = await shellReady();
    if (identity.current !== id || generation.current !== version) return;
    await persist({
      bundle: b,
      attempts: [],
      cursor: 0,
      retryIds: [],
      mediaUris,
      offlineReady: ready,
    });
    setPage('session');
    resetAnswer();
    setNotice('');
  }
  async function submit() {
    if (!current || !exercise) return;
    if (answer.length > 1000)
      throw new Error(
        lang === 'en'
          ? 'Answer must be 1000 characters or fewer.'
          : 'Ответ должен быть не длиннее 1000 символов.'
      );
    const result = gradeExercise(exercise, answer);
    const a: Attempt = {
      attemptId: Crypto.randomUUID(),
      exerciseId: exercise.exerciseId,
      sequence: current.attempts.length + 1,
      response: answer,
      occurredAt: new Date().toISOString(),
      hintUsed: explanation,
      revealed: false,
      ...(exercise.type === 'listening' ? { playbackConfirmed: played } : {}),
    };
    await persist({
      ...current,
      attempts: [...current.attempts, a],
      pendingAttemptId: a.attemptId,
    });
    setFeedback(result);
  }
  async function next() {
    if (!current || !exercise || !feedback) return;
    let retries = [...current.retryIds];
    let cursor = current.cursor;
    if (cursor < current.bundle.exercises.length) {
      cursor++;
      if (!feedback.correct && !retries.includes(exercise.exerciseId))
        retries.push(exercise.exerciseId);
    } else {
      retries.shift();
      if (!feedback.correct) retries.push(exercise.exerciseId);
    }
    const updated = { ...current, cursor, retryIds: retries, pendingAttemptId: undefined };
    if (cursor >= current.bundle.exercises.length && retries.length === 0) {
      updated.completion = {
        eventId: Crypto.randomUUID(),
        accountId: current.bundle.accountId,
        sessionId: current.bundle.sessionId,
        bundleId: current.bundle.bundleId,
        contentVersion: current.bundle.contentVersion,
        kind: 'completion',
        attempts: current.attempts,
        completedAt: new Date().toISOString(),
      };
    }
    await persist(updated);
    resetAnswer();
    if (updated.completion) {
      setNotice(t.waiting);
      try {
        await sync();
      } catch (e) {
        setError(message(e));
      }
    }
  }
  async function auth(action: 'login' | 'signup' | 'recovery' | 'update') {
    if (!supabase) return;
    if (action === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setPassword('');
    }
    if (action === 'signup') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectTo() },
      });
      if (error) throw error;
      setNotice(
        lang === 'en'
          ? 'Check your email to confirm your account.'
          : 'Подтвердите аккаунт по ссылке в письме.'
      );
    }
    if (action === 'recovery') {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectTo(),
      });
      if (error) throw error;
      setNotice(
        lang === 'en'
          ? 'Check your email for the recovery link.'
          : 'Проверьте письмо со ссылкой для восстановления.'
      );
    }
    if (action === 'update') {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setPassword('');
      setRecovering(false);
      setNotice(t.savedSettings);
    }
  }
  async function signOut() {
    generation.current++;
    identity.current = null;
    assignStored(null);
    setUser(null);
    resetAnswer();
    setPage('course');
    const { error } = await supabase!.auth.signOut({ scope: 'local' });
    if (error) throw error;
  }
  useEffect(() => {
    const a = stored?.value.attempts.find((a) => a.attemptId === stored.value.pendingAttemptId);
    const e = stored?.value.bundle.exercises.find((e) => e.exerciseId === a?.exerciseId);
    if (a && e && page === 'session') {
      setAnswer(typeof a.response === 'string' ? a.response : '');
      setFeedback(gradeExercise(e, a.response));
      setPlayed(Boolean(a.playbackConfirmed));
    }
  }, [stored?.value.pendingAttemptId, page]);
  const onPlayed = useCallback(() => setPlayed(true), []);
  const nav = (destination: Page) => {
    setPage(destination);
    setError('');
    setNotice('');
  };
  return (
    <SafeAreaView style={s.root}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
        <View style={s.container}>
          <View style={s.header}>
            <View>
              <Text style={s.brand}>
                bubrolinguo<Text style={{ color: '#c17a28' }}> ●</Text>
              </Text>
              <Text style={s.tag}>{t.tag}</Text>
            </View>
            <View style={s.languages}>
              {(['en', 'ru'] as SourceLanguage[]).map((l) => (
                <Pressable
                  key={l}
                  accessibilityRole="button"
                  accessibilityLabel={l === 'en' ? 'English' : 'Русский'}
                  accessibilityState={{ selected: lang === l }}
                  onPress={() => {
                    setLang(l);
                    setNotice('');
                  }}
                  style={[s.language, lang === l && s.languageActive]}
                >
                  <Text style={s.languageText}>{l.toUpperCase()}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <Text style={s.badge}>{t.fixture}</Text>
          {loading ? (
            <Text>{t.loading}</Text>
          ) : !configured ? (
            <View style={s.card}>
              <Text style={s.heading}>{t.intro}</Text>
              <Text style={s.body}>{t.config}</Text>
            </View>
          ) : !user || recovering ? (
            <View style={s.auth}>
              <Text style={s.heading}>{recovering ? t.updatePassword : t.signIn}</Text>
              {!recovering ? (
                <>
                  <Text style={s.label}>{t.email}</Text>
                  <TextInput
                    accessibilityLabel={t.email}
                    autoCapitalize="none"
                    autoComplete="email"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    style={s.input}
                  />
                </>
              ) : null}
              <Text style={s.label}>{t.password}</Text>
              <TextInput
                accessibilityLabel={t.password}
                secureTextEntry
                autoCapitalize="none"
                autoComplete={recovering ? 'new-password' : 'current-password'}
                value={password}
                onChangeText={setPassword}
                style={s.input}
              />
              <Button
                disabled={busy}
                onPress={() => void run(() => auth(recovering ? 'update' : 'login'))}
              >
                {recovering ? t.updatePassword : t.signIn}
              </Button>
              {!recovering ? (
                <>
                  <Button secondary disabled={busy} onPress={() => void run(() => auth('signup'))}>
                    {t.signUp}
                  </Button>
                  <Button secondary disabled={busy} onPress={() => void run(signInGoogle)}>
                    {t.google}
                  </Button>
                  <Button
                    secondary
                    disabled={busy || !email}
                    onPress={() => void run(() => auth('recovery'))}
                  >
                    {t.recovery}
                  </Button>
                </>
              ) : null}
            </View>
          ) : (
            <>
              <View style={s.nav}>
                {(['course', 'words', 'account'] as Page[]).map((p) => (
                  <Pressable
                    key={p}
                    accessibilityRole="button"
                    accessibilityState={{ selected: page === p }}
                    onPress={() => nav(p)}
                    style={[s.navItem, page === p && s.navSelected]}
                  >
                    <Text style={s.navText}>
                      {p === 'course' ? t.path : p === 'words' ? t.words : t.settings}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {page === 'course' ? (
                <>
                  <Text style={s.heading}>{t.intro}</Text>
                  <Text style={s.body}>{t.sub}</Text>
                  {current && !current.acknowledgement ? (
                    <View style={s.resume}>
                      <Text style={s.label}>
                        {t.saved} · {current.completion ? t.waiting : t.resume}
                      </Text>
                      <Button
                        onPress={() => {
                          setPage('session');
                          resetAnswer();
                        }}
                      >
                        {t.resume}
                      </Button>
                    </View>
                  ) : null}
                  <View style={s.path}>
                    <View style={s.pathLine} />
                    <View style={s.lesson}>
                      <Text style={s.lessonNumber}>{completed ? '✓' : '1'}</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={s.lessonTitle}>{t.first}</Text>
                        <Text style={s.body}>
                          {lang === 'en'
                            ? '3 fixture exercises · typed, choice, audio'
                            : '3 тестовых задания · ввод, выбор, звук'}
                        </Text>
                        <Button disabled={busy} onPress={() => void run(() => start('lesson'))}>
                          {t.start}
                        </Button>
                      </View>
                    </View>
                    <View style={[s.lesson, s.planned]}>
                      <Text style={[s.lessonNumber, s.plannedNumber]}>2</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={s.lessonTitle}>{t.next}</Text>
                        <Text style={s.body}>{t.planned}</Text>
                      </View>
                    </View>
                    {['A2', 'B1', 'B2'].map((level) => (
                      <View key={level} style={[s.lesson, s.planned]}>
                        <Text style={[s.lessonNumber, s.plannedNumber]}>{level}</Text>
                        <Text style={s.body}>{t.planned}</Text>
                      </View>
                    ))}
                  </View>
                  <Text style={s.footnote}>{t.contentGate}</Text>
                </>
              ) : null}
              {page === 'words' ? (
                <>
                  <Text style={s.heading}>{t.wordTitle}</Text>
                  <Text style={s.body}>{t.wordSub}</Text>
                  <View style={s.card}>
                    <Text style={s.lessonTitle}>dom</Text>
                    <Text style={s.body}>
                      {lang === 'en' ? 'house · home' : 'дом'} ·{' '}
                      {lang === 'en' ? 'noun' : 'существительное'}
                    </Text>
                    <Text style={s.body}>
                      {lang === 'en'
                        ? 'Example of overlapping packs: Everyday + Home.'
                        : 'Пример пересечения наборов: Каждый день + Дом.'}
                    </Text>
                    <Text style={s.footnote}>{t.fixture}</Text>
                    <Button disabled={busy} onPress={() => void run(() => start('words'))}>
                      {t.wordFixture}
                    </Button>
                  </View>
                  <Text style={s.footnote}>{t.contentGate}</Text>
                </>
              ) : null}
              {page === 'account' ? (
                <View style={s.card}>
                  <Text style={s.heading}>{t.settings}</Text>
                  <Text style={s.body}>{user.email}</Text>
                  <Text style={s.label}>{t.timezone}</Text>
                  <Text style={s.body}>{timezone}</Text>
                  <Text style={s.label}>{t.newWords}</Text>
                  <TextInput
                    style={s.input}
                    accessibilityLabel={t.newWords}
                    keyboardType="number-pad"
                    value={newWords}
                    onChangeText={setNewWords}
                  />
                  <Text style={s.footnote}>
                    {lang === 'en'
                      ? 'Stored preference; this fixture does not allocate new words.'
                      : 'Настройка сохраняется; тестовое занятие не распределяет новые слова.'}
                  </Text>
                  <Button
                    disabled={busy}
                    onPress={() =>
                      void run(async () => {
                        const n = Number(newWords);
                        if (!Number.isInteger(n) || n < 0 || n > 50) throw new Error('0–50');
                        const { error } = await supabase!.rpc('update_preferences', {
                          p_source_language: lang,
                          p_new_words_per_day: n,
                          p_timezone: timezone,
                        });
                        if (error) throw error;
                        setNotice(t.savedSettings);
                      })
                    }
                  >
                    {lang === 'en' ? 'Save preferences' : 'Сохранить настройки'}
                  </Button>
                  <Button secondary disabled={busy} onPress={() => void run(signOut)}>
                    {t.signOut}
                  </Button>
                </View>
              ) : null}
              {page === 'session' && current ? (
                <>
                  <View style={s.sessionHeader}>
                    <Text style={s.lessonTitle}>{t.session}</Text>
                    <Text style={s.footnote}>
                      {current.acknowledgement
                        ? t.synced
                        : current.completion
                          ? t.waiting
                          : current.offlineReady
                            ? t.offline
                            : t.onlineOnly}
                    </Text>
                  </View>
                  {current.completion ? (
                    <View style={s.card}>
                      <Text style={s.heading}>{t.done}</Text>
                      <Text style={s.body}>
                        {current.acknowledgement ? t.synced : `${t.saved} · ${t.waiting}`}
                      </Text>
                      <Text style={s.footnote}>{t.fixture}</Text>
                      {!current.acknowledgement ? (
                        <Button disabled={busy} onPress={() => void run(sync)}>
                          {t.sync}
                        </Button>
                      ) : null}
                      <Button secondary onPress={() => nav('course')}>
                        {t.back}
                      </Button>
                    </View>
                  ) : exercise ? (
                    <View style={s.card}>
                      <View style={s.progressTrack}>
                        <View
                          style={[
                            s.progressFill,
                            {
                              width: `${Math.min(100, (current.cursor / current.bundle.exercises.length) * 100)}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text style={s.footnote}>
                        {Math.min(current.cursor + 1, current.bundle.exercises.length)} /{' '}
                        {current.bundle.exercises.length}
                        {current.retryIds.length ? ` · ${t.retry}` : ''}
                      </Text>
                      <Text style={s.question}>{exercise.prompt[lang]}</Text>
                      {exercise.type === 'listening' ? (
                        <>
                          <AudioControl
                            key={exercise.exerciseId}
                            uri={current.mediaUris[exercise.mediaIds[0]]}
                            label={t.play}
                            onPlayed={onPlayed}
                          />
                          {played ? <Text style={s.footnote}>{t.played}</Text> : null}
                        </>
                      ) : null}
                      {exercise.type === 'choice' || exercise.responseMode === 'choice' ? (
                        <View style={s.options}>
                          {exercise.options?.map((o) => (
                            <Pressable
                              key={o.id}
                              disabled={Boolean(feedback)}
                              accessibilityRole="radio"
                              accessibilityState={{ checked: answer === o.id }}
                              onPress={() => setAnswer(o.id)}
                              style={[s.option, answer === o.id && s.optionSelected]}
                            >
                              <Text style={s.optionText}>{o.text}</Text>
                            </Pressable>
                          ))}
                        </View>
                      ) : (
                        <TextInput
                          accessibilityLabel={t.answer}
                          maxLength={1000}
                          editable={!feedback}
                          style={s.input}
                          value={answer}
                          onChangeText={setAnswer}
                          autoCapitalize="none"
                          autoCorrect={false}
                          onSubmitEditing={() => {
                            if (!busy && answer && !feedback) void run(submit);
                          }}
                        />
                      )}
                      {feedback ? (
                        <View style={[s.feedback, !feedback.correct && s.incorrect]}>
                          <Text style={s.lessonTitle}>
                            {feedback.correct
                              ? feedback.spellingFeedback
                                ? t.spelling
                                : t.correct
                              : t.retry}
                          </Text>
                          {!feedback.correct || feedback.spellingFeedback ? (
                            <Text style={s.body}>{feedback.canonical}</Text>
                          ) : null}
                          <Button secondary onPress={() => setExplanation(!explanation)}>
                            {t.explain}
                          </Button>
                          {explanation ? (
                            <Text style={s.body}>{exercise.explanation[lang]}</Text>
                          ) : null}
                          <Button disabled={busy} onPress={() => void run(next)}>
                            {t.continue}
                          </Button>
                        </View>
                      ) : (
                        <Button
                          disabled={busy || !answer || (exercise.type === 'listening' && !played)}
                          onPress={() => void run(submit)}
                        >
                          {t.check}
                        </Button>
                      )}
                    </View>
                  ) : null}
                  <View style={s.utility}>
                    <Button
                      secondary
                      disabled={busy}
                      onPress={() =>
                        void run(async () => {
                          if (user) await reload(user.id);
                          resetAnswer();
                        })
                      }
                    >
                      {t.refresh}
                    </Button>
                    <Button
                      secondary
                      disabled={busy}
                      onPress={() =>
                        void run(async () => {
                          const state = sessionRef.current;
                          if (!state) return;
                          const mediaUris = await ensureMedia(state.value.bundle.media, true);
                          const ready = await shellReady();
                          await persist({ ...state.value, mediaUris, offlineReady: ready });
                          setNotice(ready ? t.offline : t.onlineOnly);
                        })
                      }
                    >
                      {t.repair}
                    </Button>
                  </View>
                </>
              ) : null}
            </>
          )}
          {busy ? (
            <Text accessibilityLiveRegion="polite" style={s.footnote}>
              {t.loading}
            </Text>
          ) : null}
          {notice ? (
            <Text accessibilityLiveRegion="polite" style={s.notice}>
              {notice}
            </Text>
          ) : null}
          {error ? (
            <View style={s.error}>
              <Text accessibilityRole="alert" style={s.errorText}>
                {error}
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#faf8f2' },
  scroll: { flexGrow: 1 },
  container: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    padding: 24,
    paddingBottom: 64,
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  brand: { fontSize: 28, fontWeight: '800', letterSpacing: -1, color: '#18493e' },
  tag: { fontSize: 12, color: '#52655d', marginTop: 4 },
  languages: { flexDirection: 'row', gap: 4 },
  language: { padding: 10, borderRadius: 10 },
  languageActive: { backgroundColor: '#e0eadd' },
  languageText: { color: '#18493e', fontWeight: '700' },
  badge: {
    fontSize: 12,
    color: '#785921',
    backgroundColor: '#f3e8cb',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  heading: { fontSize: 32, lineHeight: 40, fontWeight: '800', color: '#183f35' },
  body: { fontSize: 16, lineHeight: 25, color: '#46594f' },
  footnote: { fontSize: 13, lineHeight: 20, color: '#59675d' },
  nav: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#d4dcd0', gap: 6 },
  navItem: { flex: 1, paddingVertical: 16, alignItems: 'center' },
  navSelected: { borderBottomWidth: 4, borderColor: '#2e7155' },
  navText: { fontWeight: '700', fontSize: 16, color: '#18493e' },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d8dfd2',
    borderRadius: 24,
    padding: 24,
    gap: 18,
  },
  auth: { maxWidth: 480, width: '100%', alignSelf: 'center', gap: 14, paddingVertical: 24 },
  label: { fontSize: 15, fontWeight: '700', color: '#294e3d' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#aab9aa',
    padding: 16,
    borderRadius: 12,
    fontSize: 19,
    minHeight: 56,
    color: '#173d32',
  },
  button: {
    backgroundColor: '#2e7155',
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 54,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#20533d',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  secondary: {
    backgroundColor: '#f6f8f2',
    borderWidth: 1,
    borderColor: '#bdcbbb',
    borderBottomWidth: 2,
    borderBottomColor: '#bdcbbb',
  },
  secondaryText: { color: '#22513d' },
  disabled: { opacity: 0.45 },
  path: { position: 'relative', gap: 28, paddingVertical: 10 },
  pathLine: {
    position: 'absolute',
    top: 40,
    bottom: 50,
    left: 32,
    width: 4,
    backgroundColor: '#d8dfd2',
  },
  lesson: { flexDirection: 'row', gap: 22, alignItems: 'center' },
  lessonNumber: {
    width: 64,
    height: 64,
    textAlign: 'center',
    lineHeight: 64,
    borderRadius: 32,
    overflow: 'hidden',
    fontWeight: '800',
    fontSize: 24,
    backgroundColor: '#2e7155',
    color: '#fff',
  },
  lessonTitle: { fontSize: 20, fontWeight: '700', color: '#214a39', marginBottom: 6 },
  planned: { paddingVertical: 12 },
  plannedNumber: { backgroundColor: '#e3e6dc', color: '#6c7869' },
  resume: { padding: 20, borderRadius: 20, backgroundColor: '#e7efdf', gap: 12 },
  sessionHeader: { gap: 4 },
  progressTrack: { height: 10, backgroundColor: '#e4e9dd', borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: 10, backgroundColor: '#65a56b' },
  question: { fontSize: 24, lineHeight: 32, fontWeight: '700', color: '#243f33' },
  options: { gap: 12 },
  option: { borderWidth: 2, borderColor: '#c7d1c1', padding: 18, borderRadius: 14 },
  optionSelected: { borderColor: '#2e7155', backgroundColor: '#eef5e8' },
  optionText: { fontSize: 20, color: '#234b39' },
  feedback: { padding: 20, backgroundColor: '#e7f2df', borderRadius: 18, gap: 12 },
  incorrect: { backgroundColor: '#fff0d8' },
  utility: { gap: 10 },
  notice: { fontSize: 15, color: '#235538', padding: 12 },
  error: {
    padding: 16,
    backgroundColor: '#fff0df',
    borderWidth: 1,
    borderColor: '#bd8e62',
    borderRadius: 12,
  },
  errorText: { color: '#783d1e', fontSize: 15, lineHeight: 23 },
});
