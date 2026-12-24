import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  KeyboardAvoidingView,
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
import { CoursePath } from './src/CoursePath';
import { Concert } from './src/concert/Concert';
import { CourseScreen } from './src/course/CourseScreen';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from './src/Button';
import { PracticeOverview, type PracticeMistake } from './src/PracticeOverview';
import {
  ExercisePrompt,
  ActivityMascot,
  Celebration,
  WelcomeStrip,
  type Presenter,
} from './src/mascots/Mascot';
import { exerciseIndex, mascotFor, shuffledCast } from './src/mascots/assignment';
import { useReducedMotion } from './src/mascots/motion';
import { recordTake, type ReactionTakes } from './src/reaction-takes';
import { slotForKind, type SessionSlot } from './src/session-slots';

type MainPage = 'course' | 'words' | 'practice';
type Page = MainPage | 'account' | 'session';
type SessionMap = Record<SessionSlot, StoredSession | null>;
function LanguageOptions({
  language,
  onChange,
}: {
  language: SourceLanguage;
  onChange: (language: SourceLanguage) => void;
}) {
  return (
    <View style={s.languages}>
      {(['en', 'ru'] as const).map((value) => (
        <Pressable
          key={value}
          accessibilityRole="radio"
          accessibilityLabel={value === 'en' ? 'English' : 'Русский'}
          accessibilityState={{ checked: language === value }}
          aria-checked={language === value}
          onPress={() => onChange(value)}
          style={[s.language, language === value && s.languageActive]}
        >
          <Text style={s.languageText}>{value === 'en' ? 'English' : 'Русский'}</Text>
        </Pressable>
      ))}
    </View>
  );
}
/** Courses that live on the device and open without an account. */
const localCourses = ['course', 'concert'] as const;
type LocalCourse = (typeof localCourses)[number];
const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
export default function App() {
  const [local, setLocal] = useState<LocalCourse | null>(() => {
    if (Platform.OS !== 'web') return null;
    const query = new URLSearchParams(window.location.search);
    return localCourses.find((name) => query.has(name)) ?? null;
  });
  const [lang, setLang] = useState<SourceLanguage>('en');
  const t = copy[lang];
  const [user, setUser] = useState<User | null>(null),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false);
  const [page, setPage] = useState<Page>('course'),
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
  const [sessions, setSessions] = useState<SessionMap>({ learning: null, practice: null });
  const [activeSlot, setActiveSlot] = useState<SessionSlot>('learning');
  const [takes, setTakes] = useState<ReactionTakes>({});
  const reduced = useReducedMotion();
  const [mainPage, setMainPage] = useState<MainPage>('course');
  const [mistakes, setMistakes] = useState<PracticeMistake[] | null>(null);
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [practiceError, setPracticeError] = useState('');
  const stored = sessions[activeSlot];
  const identity = useRef<string | null>(null);
  const generation = useRef(0);
  const operation = useRef(false);
  const practiceRequest = useRef(0);
  const navigationRevision = useRef(0);
  const sessionRefs = useRef<SessionMap>({ learning: null, practice: null });
  const assignStored = (value: StoredSession | null, slot: SessionSlot) => {
    sessionRefs.current = { ...sessionRefs.current, [slot]: value };
    setSessions(sessionRefs.current);
  };
  const clearSessions = () => {
    sessionRefs.current = { learning: null, practice: null };
    setTakes({});
    setSessions(sessionRefs.current);
    setActiveSlot('learning');
    setMainPage('course');
    setMistakes(null);
    setPracticeError('');
    setPracticeLoading(false);
    practiceRequest.current++;
  };
  const current = stored?.value;
  const [visitors] = useState(() => {
    const [course, words, practice] = shuffledCast(String(Math.random()));
    return { course, words, practice };
  });
  const activeScene =
    current &&
    (page === 'session' ||
      (!current.acknowledgement &&
        current.bundle.kind === (mainPage === 'course' ? 'lesson' : mainPage)));
  const presenter: Presenter = {
    id: activeScene ? mascotFor(current) : visitors[mainPage],
    reduced,
  };
  const reaction = current?.completion
    ? 'lesson_complete'
    : feedback?.correct
      ? 'correct'
      : 'try_again';
  const reactionId =
    current?.completion?.eventId ?? (feedback ? current?.pendingAttemptId : undefined);
  const activeTakes =
    page === 'session' && reactionId && presenter.id === 'teodor-mostowski'
      ? recordTake(takes, reaction, activeSlot, reactionId)
      : takes;
  useEffect(() => {
    if (activeTakes !== takes) setTakes(activeTakes);
  }, [activeTakes, takes]);
  const take = presenter.id === 'teodor-mostowski' ? activeTakes[reaction]?.[activeSlot]?.index : 0;
  const exercise = current && current.bundle.exercises[exerciseIndex(current)];
  const resetAnswer = () => {
    setAnswer('');
    setFeedback(null);
    setExplanation(false);
    setPlayed(false);
  };
  const reload = useCallback(async (id: string, slot: SessionSlot) => {
    const version = generation.current;
    const revisionBefore = sessionRefs.current[slot]?.revision;
    const saved = await readSession(id, slot);
    if (
      identity.current !== id ||
      generation.current !== version ||
      sessionRefs.current[slot]?.revision !== revisionBefore
    )
      return;
    if (saved) {
      validateBundle(saved.value.bundle);
      if (saved.value.bundle.accountId !== id || slotForKind(saved.value.bundle.kind) !== slot)
        throw new Error('Saved session account or slot mismatch');
    }
    assignStored(saved, slot);
    if (saved && !saved.value.acknowledgement) {
      try {
        const mediaUris = await ensureMedia(saved.value.bundle.media, false);
        const ready = await shellReady();
        if (
          identity.current === id &&
          generation.current === version &&
          sessionRefs.current[slot]?.revision === saved.revision
        )
          assignStored(
            { ...saved, value: { ...saved.value, mediaUris, offlineReady: ready } },
            slot
          );
      } catch (e) {
        if (
          identity.current === id &&
          generation.current === version &&
          sessionRefs.current[slot]?.revision === saved.revision
        ) {
          assignStored({ ...saved, value: { ...saved.value, offlineReady: false } }, slot);
          setError(message(e));
        }
      }
    }
  }, []);
  const loadMistakes = useCallback(async () => {
    const id = identity.current;
    const version = generation.current;
    if (!id || !supabase) return;
    const request = ++practiceRequest.current;
    setPracticeLoading(true);
    setPracticeError('');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const { data, error } = await supabase
        .rpc('list_practice_mistakes')
        .abortSignal(controller.signal);
      if (
        identity.current !== id ||
        generation.current !== version ||
        practiceRequest.current !== request
      )
        return;
      if (error) throw error;
      if (!Array.isArray(data)) throw new Error('Unexpected mistake list');
      setMistakes(data);
    } catch (e) {
      if (
        identity.current === id &&
        generation.current === version &&
        practiceRequest.current === request
      )
        setPracticeError(message(e));
    } finally {
      clearTimeout(timeout);
      if (
        identity.current === id &&
        generation.current === version &&
        practiceRequest.current === request
      )
        setPracticeLoading(false);
    }
  }, []);
  const changeUser = useCallback(
    (u: User | null) => {
      if (identity.current !== u?.id) {
        generation.current++;
        identity.current = u?.id ?? null;
        clearSessions();
        setPage('course');
        resetAnswer();
        setCompleted(false);
        setError('');
        setNotice('');
        setNewWords('10');
      }
      setUser(u);
      if (u) {
        void Promise.all([reload(u.id, 'learning'), reload(u.id, 'practice')]).catch((e) => {
          if (identity.current === u.id) setError(message(e));
        });
        void loadMistakes();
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
    [reload, loadMistakes]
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
  async function persist(value: ActiveSession, expectedRevision: number) {
    const id = identity.current;
    const version = generation.current;
    if (!id || id !== value.bundle.accountId) throw new Error(t.needsAuth);
    const slot = slotForKind(value.bundle.kind);
    const saved = await saveSession(id, value, expectedRevision, slot);
    if (identity.current === id && generation.current === version) assignStored(saved, slot);
    return saved;
  }
  async function sync() {
    const id = identity.current;
    const version = generation.current;
    if (!supabase || !id) return;
    let failure: Error | null = null;
    for (const slot of ['learning', 'practice'] as const) {
      const state = sessionRefs.current[slot];
      if (!state?.value.completion || state.value.acknowledgement) continue;
      try {
        const token = await supabase.auth.getSession();
        if (
          token.data.session?.user.id !== id ||
          state.value.bundle.accountId !== id ||
          identity.current !== id ||
          generation.current !== version
        )
          throw new Error(t.needsAuth);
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
        await persist(
          {
            ...state.value,
            acknowledgement: { eventId: data.eventId, sessionId: data.sessionId },
          },
          state.revision
        );
        if (identity.current !== id || generation.current !== version) return;
        setNotice(t.synced);
        if (state.value.bundle.kind === 'lesson') setCompleted(true);
      } catch (e) {
        if (identity.current !== id || generation.current !== version) return;
        failure ??= new Error(message(e));
      }
    }
    await loadMistakes();
    if (failure) throw failure;
  }
  useEffect(() => {
    const attemptSync = () => {
      if (
        Object.values(sessionRefs.current).some(
          (state) => state?.value.completion && !state.value.acknowledgement
        )
      )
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
    setActiveSlot('learning');
    if (sessionRefs.current.learning && !sessionRefs.current.learning.value.acknowledgement) {
      resetAnswer();
      setPage('session');
      return;
    }
    setNotice(t.download);
    const id = user.id;
    const version = generation.current;
    const destinationRevision = navigationRevision.current;
    const expectedRevision = sessionRefs.current.learning?.revision ?? 0;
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
    await persist(
      {
        bundle: b,
        attempts: [],
        cursor: 0,
        retryIds: [],
        mediaUris,
        offlineReady: ready,
      },
      expectedRevision
    );
    if (identity.current !== id || generation.current !== version) return;
    if (navigationRevision.current === destinationRevision) {
      setActiveSlot('learning');
      setPage('session');
      resetAnswer();
    }
    setNotice('');
  }
  async function startPractice() {
    if (!supabase || !user) return;
    setActiveSlot('practice');
    if (sessionRefs.current.practice && !sessionRefs.current.practice.value.acknowledgement) {
      setPage('session');
      resetAnswer();
      return;
    }
    const id = user.id;
    const version = generation.current;
    const destinationRevision = navigationRevision.current;
    const expectedRevision = sessionRefs.current.practice?.revision ?? 0;
    setNotice(t.download);
    const { data, error } = await supabase.rpc('begin_practice_session', {
      p_source_language: lang,
      p_timezone: timezone,
      p_limit: 10,
    });
    if (error) {
      await loadMistakes();
      throw error;
    }
    const bundle = await verifyCanonicalBundle(data);
    validateBundle(bundle);
    if (bundle.accountId !== id || bundle.kind !== 'practice')
      throw new Error('Practice bundle account mismatch');
    const mediaUris = await ensureMedia(bundle.media, true);
    const ready = await shellReady();
    if (identity.current !== id || generation.current !== version) return;
    await persist(
      {
        bundle,
        attempts: [],
        cursor: 0,
        retryIds: [],
        mediaUris,
        offlineReady: ready,
      },
      expectedRevision
    );
    if (identity.current !== id || generation.current !== version) return;
    if (navigationRevision.current === destinationRevision) {
      setActiveSlot('practice');
      setPage('session');
      resetAnswer();
    }
    setNotice('');
  }
  async function submit() {
    if (!current || !exercise) return;
    const ownerGeneration = generation.current;
    const destinationRevision = navigationRevision.current;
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
    await persist(
      {
        ...current,
        attempts: [...current.attempts, a],
        pendingAttemptId: a.attemptId,
      },
      stored?.revision ?? 0
    );
    if (
      identity.current === current.bundle.accountId &&
      generation.current === ownerGeneration &&
      navigationRevision.current === destinationRevision
    )
      setFeedback(result);
  }
  async function next() {
    if (!current || !exercise || !feedback) return;
    const ownerGeneration = generation.current;
    const destinationRevision = navigationRevision.current;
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
    await persist(updated, stored?.revision ?? 0);
    if (identity.current !== current.bundle.accountId || generation.current !== ownerGeneration)
      return;
    if (navigationRevision.current === destinationRevision) resetAnswer();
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
    clearSessions();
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
  const sessionOrigin: MainPage =
    current?.bundle.kind === 'practice'
      ? 'practice'
      : current?.bundle.kind === 'words'
        ? 'words'
        : 'course';
  const nav = (destination: Page) => {
    navigationRevision.current++;
    if (destination === 'course' || destination === 'words' || destination === 'practice') {
      setMainPage(destination);
      setActiveSlot(destination === 'practice' ? 'practice' : 'learning');
      if (destination === 'practice') void loadMistakes();
    }
    setPage(destination);
    setError('');
    setNotice('');
  };
  function showLocal(name: LocalCourse | null) {
    setLocal(name);
    if (Platform.OS === 'web') {
      const url = new URL(window.location.href);
      for (const param of localCourses) url.searchParams.delete(param);
      if (name) url.searchParams.set(name, '1');
      window.history.replaceState(window.history.state, '', url.href);
    }
  }
  if (local && !loading && !recovering) {
    const Screen = local === 'course' ? CourseScreen : Concert;
    return (
      <Screen
        key={user?.id ?? 'guest'}
        owner={user?.id ?? 'guest'}
        language={user ? lang : 'ru'}
        reduced={reduced}
        onExit={() => showLocal(null)}
      />
    );
  }
  const onCourse = page === 'course' && user !== null && !recovering && !loading && configured;
  return (
    <SafeAreaView style={s.root}>
      {page === 'session' && current ? (
        <View style={s.focusHeader}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              sessionOrigin === 'practice'
                ? t.backToPractice
                : sessionOrigin === 'words'
                  ? t.backToWords
                  : t.backToCourse
            }
            onPress={() => nav(sessionOrigin)}
            style={s.exitButton}
          >
            <Ionicons accessible={false} aria-hidden name="close" size={27} color="#87937e" />
          </Pressable>
          <View style={[s.progressTrack, s.focusProgress]}>
            <View
              style={[
                s.progressFill,
                {
                  width: `${Math.min(100, (current.cursor / current.bundle.exercises.length) * 100)}%`,
                },
              ]}
            />
          </View>
          <Text style={s.focusCount}>
            {Math.min(current.cursor + 1, current.bundle.exercises.length)}/
            {current.bundle.exercises.length}
          </Text>
        </View>
      ) : null}
      <KeyboardAvoidingView
        style={s.viewport}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={s.viewport}
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={[s.container, onCourse && s.courseContainer]}>
            {page !== 'session' ? (
              <View style={[s.header, onCourse && s.courseHeader]}>
                <Text style={s.brand}>bubrolinguo</Text>
                <View style={s.headerActions}>
                  <Text style={s.badge}>{t.fixture}</Text>
                  {user && !recovering ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={t.settings}
                      accessibilityState={{ selected: page === 'account' }}
                      aria-pressed={page === 'account'}
                      onPress={() => nav(page === 'account' ? mainPage : 'account')}
                      style={[s.accountButton, page === 'account' && s.accountButtonSelected]}
                    >
                      <Ionicons
                        accessible={false}
                        aria-hidden
                        name="person-circle-outline"
                        size={30}
                        color="#547761"
                      />
                    </Pressable>
                  ) : null}
                </View>
              </View>
            ) : null}
            {!loading && !recovering && page === 'course' ? (
              <>
                <Button onPress={() => showLocal('course')}>
                  {lang === 'ru' ? 'Встречи и планы · B1' : 'Meetings and plans · B1'}
                </Button>
                <Button secondary onPress={() => showLocal('concert')}>
                  {lang === 'ru' ? 'Тихий концерт · 27 уроков' : 'Cichy koncert · 27 lessons'}
                </Button>
              </>
            ) : null}
            {loading ? (
              <Text>{t.loading}</Text>
            ) : !configured ? (
              <View style={s.card}>
                <Text style={s.heading}>{t.intro}</Text>
                <Text style={s.body}>{t.config}</Text>
              </View>
            ) : !user || recovering ? (
              <View style={s.auth}>
                {!recovering && <WelcomeStrip />}
                <Text style={s.heading}>{recovering ? t.updatePassword : t.signIn}</Text>
                <LanguageOptions
                  language={lang}
                  onChange={(language) => {
                    setLang(language);
                    setNotice('');
                  }}
                />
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
                    <Button
                      secondary
                      disabled={busy}
                      onPress={() => void run(() => auth('signup'))}
                    >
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
                {page === 'course' ? (
                  <CoursePath
                    language={lang}
                    presenter={presenter}
                    completed={completed}
                    busy={busy}
                    pendingKind={
                      current && !current.acknowledgement && current.bundle.kind !== 'practice'
                        ? current.bundle.kind
                        : undefined
                    }
                    onLesson={() => void run(() => start('lesson'))}
                    onResume={() => {
                      setPage('session');
                      resetAnswer();
                    }}
                  />
                ) : null}
                {page === 'words' ? (
                  <>
                    <Text style={s.heading}>{t.wordTitle}</Text>
                    <View style={s.card}>
                      <View style={s.practiceHeader}>
                        <ActivityMascot presenter={presenter} />
                        <View style={s.practiceHeading}>
                          <Text style={s.lessonTitle}>{t.wordPractice}</Text>
                          <Text style={s.footnote}>{t.wordPacks}</Text>
                        </View>
                      </View>
                      <Text style={s.wordLemma}>dom</Text>
                      <Text style={s.body}>
                        {lang === 'en' ? 'house · home' : 'дом'} ·{' '}
                        {lang === 'en' ? 'noun' : 'существительное'}
                      </Text>
                      {current && !current.acknowledgement && current.bundle.kind !== 'words' ? (
                        <Text style={s.footnote}>{t.savedLessonNote}</Text>
                      ) : null}
                      <Button disabled={busy} onPress={() => void run(() => start('words'))}>
                        {current && !current.acknowledgement
                          ? current.bundle.kind === 'words'
                            ? t.continue
                            : t.resumeLesson
                          : t.wordFixture}
                      </Button>
                    </View>
                  </>
                ) : null}
                {page === 'practice' ? (
                  <PracticeOverview
                    language={lang}
                    presenter={presenter}
                    mistakes={mistakes}
                    loading={practiceLoading}
                    error={practiceError}
                    busy={busy}
                    session={sessions.practice?.value}
                    onStart={() => void run(startPractice)}
                    onResume={() => {
                      setActiveSlot('practice');
                      setPage('session');
                      resetAnswer();
                    }}
                    onRefresh={() => void loadMistakes()}
                  />
                ) : null}
                {page === 'account' ? (
                  <View style={s.card}>
                    <Text style={s.heading}>{t.settings}</Text>
                    <Text style={s.body}>{user.email}</Text>
                    <Text style={s.label}>{t.language}</Text>
                    <LanguageOptions
                      language={lang}
                      onChange={(language) => {
                        setLang(language);
                        setNotice('');
                      }}
                    />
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
                    <Text style={s.footnote}>{t.preferenceNote}</Text>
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
                      {t.savePreferences}
                    </Button>
                    <Button secondary disabled={busy} onPress={() => void run(signOut)}>
                      {t.signOut}
                    </Button>
                    <Text style={s.footnote}>{t.contentGate}</Text>
                  </View>
                ) : null}
                {page === 'session' && current ? (
                  <>
                    <View style={s.sessionHeader}>
                      <Text style={s.heading}>
                        {current.bundle.kind === 'practice'
                          ? t.practice
                          : current.bundle.kind === 'words'
                            ? t.words
                            : t.first}
                      </Text>
                      {!current.completion && (
                        <Text style={s.footnote}>
                          {current.offlineReady ? t.offline : t.onlineOnly}
                        </Text>
                      )}
                    </View>
                    {current.completion ? (
                      <View style={s.card}>
                        <Celebration
                          key={current.completion.eventId}
                          presenter={presenter}
                          language={lang}
                          take={take}
                        />
                        <View style={s.completion}>
                          <Text style={[s.heading, s.center]}>{t.done}</Text>
                          <Text accessibilityLiveRegion="polite" style={[s.body, s.center]}>
                            {current.acknowledgement ? t.synced : `${t.saved} · ${t.waiting}`}
                          </Text>
                        </View>
                        {!current.acknowledgement ? (
                          <Button disabled={busy} onPress={() => void run(sync)}>
                            {t.sync}
                          </Button>
                        ) : null}
                        <Button
                          secondary={!current.acknowledgement}
                          onPress={() => nav(sessionOrigin)}
                        >
                          {t.back}
                        </Button>
                      </View>
                    ) : exercise ? (
                      <View style={s.card}>
                        {current.cursor >= current.bundle.exercises.length && !feedback ? (
                          <Text style={s.footnote}>{t.retry}</Text>
                        ) : null}
                        <ExercisePrompt
                          key={exercise.exerciseId}
                          presenter={presenter}
                          prompt={exercise.prompt[lang]}
                          reaction={
                            feedback ? (feedback.correct ? 'correct' : 'try_again') : 'signature'
                          }
                          take={feedback ? take : 0}
                        />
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
                                aria-checked={answer === o.id}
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
                            <View style={s.reactionCopy} accessibilityLiveRegion="polite">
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
                            </View>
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
                    {(!current.offlineReady || error) && !current.acknowledgement ? (
                      <View style={s.utility}>
                        <Button
                          secondary
                          disabled={busy}
                          onPress={() =>
                            void run(async () => {
                              if (user) await reload(user.id, activeSlot);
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
                              const state = sessionRefs.current[activeSlot];
                              if (!state) return;
                              const mediaUris = await ensureMedia(state.value.bundle.media, true);
                              const ready = await shellReady();
                              await persist(
                                { ...state.value, mediaUris, offlineReady: ready },
                                state.revision
                              );
                              setNotice(ready ? t.offline : t.onlineOnly);
                            })
                          }
                        >
                          {t.repair}
                        </Button>
                      </View>
                    ) : null}
                  </>
                ) : null}
              </>
            )}
            {busy ? (
              <Text accessibilityLiveRegion="polite" style={s.footnote}>
                {t.loading}
              </Text>
            ) : null}
            {notice &&
            !(
              page === 'session' &&
              current?.completion &&
              (notice === t.waiting || notice === t.synced)
            ) ? (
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
      </KeyboardAvoidingView>
      {user && !recovering && page !== 'session' ? (
        <View style={s.navBar}>
          <View style={s.nav} accessibilityRole="tablist">
            {(['course', 'words', 'practice'] as const).map((destination) => {
              const selected = page === destination;
              const label =
                destination === 'course' ? t.path : destination === 'words' ? t.words : t.practice;
              return (
                <Pressable
                  key={destination}
                  accessibilityRole="tab"
                  accessibilityLabel={label}
                  accessibilityState={{ selected }}
                  aria-selected={selected}
                  onPress={() => nav(destination)}
                  style={s.navItem}
                >
                  <View
                    style={[s.iconWell, selected && s.iconWellSelected]}
                    aria-hidden
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                  >
                    <Ionicons
                      accessible={false}
                      aria-hidden
                      name={
                        destination === 'course'
                          ? 'home'
                          : destination === 'words'
                            ? 'layers'
                            : 'barbell'
                      }
                      size={28}
                      color={
                        destination === 'course'
                          ? '#4b915a'
                          : destination === 'words'
                            ? '#a77923'
                            : '#4f83a3'
                      }
                    />
                  </View>
                  <Text style={[s.navText, selected && s.navTextSelected]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  accountButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountButtonSelected: { backgroundColor: '#e8f2e4' },
  focusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  exitButton: { minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  focusProgress: { flex: 1 },
  focusCount: { color: '#65735f', fontSize: 13, fontWeight: '700', minWidth: 30 },
  iconWell: {
    width: 53,
    height: 41,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  iconWellSelected: { backgroundColor: '#edf6e7', borderColor: '#c5deb3' },
  practiceHeader: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  practiceHeading: { flex: 1, minWidth: 0, gap: 4 },
  wordLemma: { fontSize: 25, fontWeight: '700', color: '#35543e' },
  viewport: { flex: 1, minHeight: 0, backgroundColor: '#fafbf8' },
  scroll: { flexGrow: 1 },
  container: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 28,
    gap: 14,
  },
  courseContainer: { paddingTop: 6, paddingHorizontal: 16, gap: 10 },
  courseHeader: { marginBottom: 0 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  brand: { fontSize: 22, fontWeight: '800', letterSpacing: -0.7, color: '#214f3e', flexShrink: 1 },
  badge: {
    fontSize: 11,
    fontWeight: '600',
    color: '#746748',
    backgroundColor: '#f2eedf',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },
  languages: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  language: {
    minHeight: 44,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d9e1d6',
  },
  languageActive: { backgroundColor: '#e8f1e8', borderColor: '#387552' },
  languageText: { color: '#214f3e', fontWeight: '600', fontSize: 15 },
  heading: {
    fontSize: 26,
    lineHeight: 33,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: '#203f32',
    flexShrink: 1,
  },
  body: { fontSize: 15, lineHeight: 23, color: '#526357', flexShrink: 1 },
  footnote: { fontSize: 13, lineHeight: 20, color: '#667267', flexShrink: 1 },
  navBar: {
    borderTopWidth: 1,
    borderColor: '#e1e6dd',
    backgroundColor: '#fff',
    flexShrink: 0,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'web' ? 12 : 4,
  },
  nav: { flexDirection: 'row', width: '100%', maxWidth: 640, alignSelf: 'center', gap: 8 },
  navItem: {
    flex: 1,
    minWidth: 0,
    minHeight: 58,
    paddingVertical: 7,
    gap: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  navText: { fontWeight: '700', fontSize: 11, color: '#65735f', letterSpacing: 0.3 },
  navTextSelected: { color: '#3a6f48', fontWeight: '800' },
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dce4d7',
    borderRadius: 18,
    padding: 18,
    gap: 16,
    minWidth: 0,
  },
  auth: { maxWidth: 440, width: '100%', alignSelf: 'center', gap: 14, paddingVertical: 12 },
  label: { fontSize: 14, fontWeight: '600', color: '#294e3d' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#acbdaa',
    padding: 14,
    borderRadius: 10,
    fontSize: 17,
    minHeight: 50,
    color: '#173d32',
    minWidth: 0,
  },
  lessonTitle: { fontSize: 19, lineHeight: 26, fontWeight: '700', color: '#35543e', flexShrink: 1 },
  sessionHeader: { gap: 4 },
  progressTrack: { height: 8, backgroundColor: '#e4e9dd', borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: 8, backgroundColor: '#65a56b' },
  options: { gap: 10 },
  option: { borderWidth: 1.5, borderColor: '#c7d1c1', padding: 16, borderRadius: 12 },
  optionSelected: { borderColor: '#2e7155', backgroundColor: '#eef5e8' },
  optionText: { fontSize: 18, lineHeight: 25, color: '#234b39', flexShrink: 1 },
  feedback: { padding: 16, backgroundColor: '#e7f2df', borderRadius: 14, gap: 12 },
  reactionCopy: { gap: 4 },
  completion: { alignItems: 'center', gap: 4 },
  center: { textAlign: 'center' },
  incorrect: { backgroundColor: '#fff0d8' },
  utility: { gap: 10 },
  notice: { fontSize: 14, lineHeight: 21, color: '#235538', padding: 10 },
  error: {
    padding: 14,
    backgroundColor: '#fff0df',
    borderWidth: 1,
    borderColor: '#bd8e62',
    borderRadius: 10,
  },
  errorText: { color: '#783d1e', fontSize: 14, lineHeight: 21 },
});
