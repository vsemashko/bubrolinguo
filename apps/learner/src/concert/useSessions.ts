import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import {
  advance,
  initial,
  restore,
  resume,
  start,
  type Input,
  type Profile,
  type Session,
  type Verdict,
} from './engine';
import type { Lang, Lesson } from './schema';
import { log } from './log';
import { answerTime, record } from './stats';
import { load, save } from './store';
import { useSounds } from './useSounds';

export type Options = NonNullable<Parameters<typeof start>[2]>;
export type Sessions = ReturnType<typeof useSessions>;

/** Progress of one course on this device: paused lessons, the open one and the last result. */
export function useSessions(
  key: string,
  language: Lang,
  path: Lesson[],
  canOpen: (p: Profile, l: Lesson) => boolean
) {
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
  const [id, setId] = useState<string>();
  const [done, setDone] = useState<Session>();
  const active = id ? profile.sessions[id] : undefined;
  const shown = useRef(0);
  const place = active && active.lesson.id + '/' + active.log.length;
  useEffect(() => {
    shown.current = Date.now();
  }, [place]);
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
  return {
    profile,
    sounds,
    active,
    done,
    failed,
    update,
    open(l: Lesson, opts: Options = {}) {
      sounds.clear();
      const existing = profile.sessions[l.id];
      const inPath = path.some((lesson) => lesson.id === l.id);
      const preview = inPath && !canOpen(profile, l);
      update(
        existing ? { ...resume(existing, l), preview } : start(l, profile, { ...opts, preview })
      );
    },
    answer(result: Verdict, input?: Input) {
      if (!active) return;
      const now = Date.now();
      const ms = (active.ms ?? 0) + answerTime(shown.current, now);
      const current = { ...active, ...(input && { input }), ms };
      const out = advance(profile, current, result, path);
      const measured = record(out.profile, out.session, now);
      const lesson = active.lesson.id;
      const stat = measured.stats?.[lesson];
      if (stat && measured !== out.profile)
        void log({
          kind: 'lesson',
          lesson,
          ms,
          tasks: active.lesson.tasks.length,
          wrong: stat.wrong,
        });
      update(out.session, measured);
    },
    /** Pause the open lesson, or close the result. */
    leave() {
      sounds.clear();
      setId(undefined);
      setDone(undefined);
    },
    switchLang: () => setProfile({ ...profile, lang: profile.lang === 'ru' ? 'en' : 'ru' }),
  };
}

/** Recorded lines from several packs. Without them the browser voice reads the line. */
export function useClips(packs: readonly string[]) {
  const [clips, setClips] = useState<Record<string, string>>();
  const list = packs.join(' ');
  useEffect(() => {
    const abort = new AbortController();
    const base = Platform.OS === 'web' ? '' : process.env.EXPO_PUBLIC_MEDIA_BASE_URL;
    if (base === undefined) {
      setClips({});
      return;
    }
    const timer = setTimeout(() => abort.abort(), 4000);
    let mounted = true;
    const packs = list.split(' ').map((pack) =>
      fetch(base + '/' + pack + '/index.json', { signal: abort.signal })
        .then(async (r) => (r.ok ? await r.json() : {}))
        .catch(() => ({}))
    );
    void Promise.all(packs).then((found) => {
      clearTimeout(timer);
      if (mounted) setClips(Object.assign({}, ...found));
    });
    return () => {
      mounted = false;
      clearTimeout(timer);
      abort.abort();
    };
  }, [list]);
  return clips;
}
