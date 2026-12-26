import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import {
  advance,
  currentTask,
  enter,
  initial,
  open,
  pause,
  restore,
  type Input,
  type Profile,
  type Session,
  type Verdict,
} from './engine';
import type { Lang, Lesson } from './schema';
import { log } from './log';
import { remember } from './memory';
import { merge } from './merge';
import { still, type Skill } from './pause';
import { share } from './share';
import { answerTime, record } from './stats';
import { load, onSaved, save } from './store';
import { useSounds } from './useSounds';

export type Options = NonNullable<Parameters<typeof open>[3]>;
export type Sessions = ReturnType<typeof useSessions>;

/** Progress of one course: paused lessons, the open one and the last result. */
export function useSessions(
  key: string,
  language: Lang,
  path: Lesson[],
  canOpen: (p: Profile, l: Lesson) => boolean,
  /** What the course learns about the learner from an answer. */
  rate: (p: Profile, s: Session, verdict: Verdict['verdict']) => Profile = (p) => p,
  /** The same progress on all devices of the learner that open the local server. */
  everywhere = false,
  schedule: (p: Profile, s: Session, result: Verdict, now: number) => Profile = (
    p,
    s,
    result,
    now
  ) => remember(p, currentTask(s), result.verdict, now)
) {
  const [loaded] = useState(() => {
    try {
      const raw = load(key);
      const profile = restore(raw, language);
      const paused = still(profile.paused, Date.now());
      return { profile: { ...profile, paused }, raw, failed: false };
    } catch {
      return { profile: initial(language), raw: null, failed: true };
    }
  });
  /** What lies in the store, as far as this tab knows. */
  const known = useRef(loaded.raw);
  const shared = useRef<ReturnType<typeof share>>(undefined);
  const [profile, setProfile] = useState<Profile>(loaded.profile);
  const sounds = useSounds(!!profile.paused?.listen);
  const [failed, setFailed] = useState(loaded.failed);
  const [id, setId] = useState<string>();
  const [done, setDone] = useState<Session>();
  /** The pause that has just begun. The lesson says so until the next answer. */
  const [notice, setNotice] = useState<Skill>();
  const active = id ? profile.sessions[id] : undefined;
  // Another tab has finished it. The next time it is opened there, it does not open here.
  if (id && !active) setId(undefined);
  const shown = useRef(0);
  const place = active && active.lesson.id + '/' + active.log.length + '/' + active.queue[0];
  const { paused } = profile;
  useEffect(() => {
    const ends = Object.values(paused ?? {});
    if (!ends.length) return;
    const timer = setTimeout(
      () => setProfile((p) => ({ ...p, paused: still(p.paused, Date.now()) })),
      Math.max(0, Math.min(...ends) - Date.now())
    );
    return () => clearTimeout(timer);
  }, [paused]);
  useEffect(() => {
    shown.current = Date.now();
  }, [place]);
  useEffect(() => {
    if (loaded.failed) return;
    const raw = JSON.stringify(profile);
    if (raw === known.current) return;
    try {
      save(key, raw);
      known.current = raw;
      shared.current?.changed();
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [key, profile, loaded.failed]);
  // Another tab has gone on. This one follows it, or it would write its old progress over the new.
  useEffect(() => {
    if (loaded.failed) return;
    return onSaved(key, (raw) => {
      if (raw === known.current) return;
      try {
        setProfile(restore(raw, language));
        known.current = raw;
      } catch {
        // Something this version cannot read.
      }
    });
  }, [key, language, loaded.failed]);
  // Another device has gone on. What has been answered here in this very moment goes on top of it.
  useEffect(() => {
    if (loaded.failed || !everywhere) return;
    const own = share(key, (from, to) => {
      known.current = to;
      const [before, after] = [restore(from, language), restore(to, language)];
      setProfile((p) => (JSON.stringify(p) === from ? after : merge(before, p, after)));
    });
    shared.current = own;
    return () => {
      shared.current = undefined;
      own.stop();
    };
  }, [key, language, loaded.failed, everywhere]);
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
  /** Save a step of a lesson. Its first finish is measured. */
  function settle(out: { profile: Profile; session: Session }, now: number) {
    const measured = record(out.profile, out.session, now);
    const lesson = out.session.lesson;
    const stat = measured.stats?.[lesson.id];
    if (stat && measured !== out.profile)
      void log({
        kind: 'lesson',
        lesson: lesson.id,
        ms: stat.ms,
        tasks: lesson.tasks.length,
        wrong: stat.wrong,
      });
    update(out.session, measured);
  }
  return {
    profile,
    sounds,
    active,
    done,
    failed,
    notice,
    update,
    open(l: Lesson, opts: Options = {}) {
      sounds.begin();
      setNotice(undefined);
      const ahead = path.some((lesson) => lesson.id === l.id) && !canOpen(profile, l);
      const out = enter(profile, open(profile, l, ahead, opts), Date.now());
      update(out.session, out.profile);
    },
    answer(result: Verdict, input?: Input) {
      if (!active) return;
      const now = Date.now();
      const ms = (active.ms ?? 0) + answerTime(shown.current, now);
      const current = { ...active, ...(input && { input }), ms };
      setNotice(undefined);
      const out = advance(profile, current, result, path);
      if (!active.preview)
        out.profile = rate(schedule(out.profile, current, result, now), current, result.verdict);
      settle(out, now);
    },
    /** "I can't listen now" or "I can't speak now". */
    cannot(skill: Skill) {
      if (!active) return;
      if (skill === 'listen') sounds.clear();
      const now = Date.now();
      const out = pause(profile, active, skill, now, path);
      setNotice(skill);
      if (!out.leave) return settle(out, now);
      sounds.end();
      setProfile(out.profile);
      setId(undefined);
    },
    /** Pause the open lesson, or close the result. */
    leave() {
      sounds.end();
      setNotice(undefined);
      setId(undefined);
      setDone(undefined);
    },
    /** A choice of the learner outside the lessons. */
    change: (to: (p: Profile) => Profile) => setProfile(to),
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
