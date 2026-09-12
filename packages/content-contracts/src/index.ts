export type SourceLanguage = 'en' | 'ru';
export type Bilingual = Record<SourceLanguage, string>;
export type LearningKey = { wordId: string; meaningId: string };
export type ExerciseType =
  | 'typed'
  | 'choice'
  | 'matching'
  | 'fill_blank'
  | 'listening'
  | 'letters'
  | 'recall';
export interface AnswerRule {
  ruleVersion: 'pl-normalize-v1';
  canonical: string;
  accepted: string[];
  correctOptionIds?: string[];
  correctPairs?: { leftId: string; rightId: string }[];
}
export interface Exercise {
  exerciseId: string;
  status: 'fixture' | 'draft' | 'reviewed';
  type: ExerciseType;
  prompt: Bilingual;
  targetLanguage: 'pl' | SourceLanguage;
  answer: AnswerRule;
  explanation: Bilingual;
  mediaIds: string[];
  learningKey?: LearningKey;
  options?: { id: string; text: string }[];
  responseMode?: 'choice' | 'typed';
  pairs?: { leftId: string; rightId: string; left: string; right: string }[];
  letters?: string[];
}
export interface Media {
  mediaId: string;
  contentVersion: string;
  kind: 'audio' | 'image' | 'animation';
  uri: string;
  mimeType: string;
  bytes: number;
  sha256: string;
  alt: Bilingual;
  license: string;
  source: string;
}
export interface Bundle {
  contractVersion: '0.1.0';
  bundleId: string;
  bundleSha256: string;
  accountId: string;
  sessionId: string;
  contentVersion: string;
  kind: 'lesson' | 'words' | 'assessment' | 'practice';
  lessonId?: string;
  practiceSources?: { exerciseId: string; mistakeId: string }[];
  sourceLanguage: SourceLanguage;
  issuedAt: string;
  timezone: string;
  dayBucketId: string;
  newWordReservations: (LearningKey & { reservationId: string; dayBucketId: string })[];
  schedulerVersion: string;
  gradingVersion: 'pl-normalize-v1';
  exercises: Exercise[];
  media: Media[];
}
export interface Attempt {
  attemptId: string;
  exerciseId: string;
  sequence: number;
  response: string | { leftId: string; rightId: string }[];
  occurredAt: string;
  hintUsed: boolean;
  revealed: boolean;
  playbackConfirmed?: boolean;
  selfRating?: 'again' | 'hard' | 'good' | 'easy';
}
export interface Completion {
  eventId: string;
  accountId: string;
  sessionId: string;
  bundleId: string;
  contentVersion: string;
  kind: 'completion';
  attempts: Attempt[];
  completedAt: string;
}
export interface ActiveSession {
  bundle: Bundle;
  attempts: Attempt[];
  cursor: number;
  retryIds: string[];
  mediaUris: Record<string, string>;
  offlineReady: boolean;
  pendingAttemptId?: string;
  completion?: Completion;
  acknowledgement?: { eventId: string; sessionId: string };
}
export interface MascotReactionEvent {
  eventId: string;
  sessionId: string;
  attemptId?: string;
  characterRoleId: string;
  reaction: 'welcome' | 'correct' | 'try_again' | 'lesson_complete' | 'review_due' | 'idle';
  intensity: 'small' | 'celebration';
  text: Bilingual;
  reducedMotion: boolean;
}
const nonempty = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
export function validateBundle(value: unknown): asserts value is Bundle {
  const b = value as Bundle;
  if (
    !b ||
    b.contractVersion !== '0.1.0' ||
    !nonempty(b.accountId) ||
    !nonempty(b.sessionId) ||
    !nonempty(b.bundleId) ||
    !nonempty(b.contentVersion) ||
    b.gradingVersion !== 'pl-normalize-v1' ||
    !['en', 'ru'].includes(b.sourceLanguage) ||
    !['lesson', 'words', 'assessment', 'practice'].includes(b.kind) ||
    !nonempty(b.timezone) ||
    !nonempty(b.dayBucketId) ||
    !nonempty(b.schedulerVersion) ||
    !Array.isArray(b.newWordReservations) ||
    !Number.isFinite(Date.parse(b.issuedAt))
  )
    throw new Error('Unsupported session bundle');
  if (
    !Array.isArray(b.exercises) ||
    b.exercises.length < 1 ||
    b.exercises.length > 100 ||
    !Array.isArray(b.media)
  )
    throw new Error('Empty or oversized session');
  if (
    b.kind === 'practice' &&
    (!Array.isArray(b.practiceSources) ||
      b.practiceSources.length !== b.exercises.length ||
      new Set(b.practiceSources.map((s) => s.exerciseId)).size !== b.exercises.length ||
      new Set(b.practiceSources.map((s) => s.mistakeId)).size !== b.exercises.length ||
      b.practiceSources.some(
        (s) => !nonempty(s.mistakeId) || !b.exercises.some((e) => e.exerciseId === s.exerciseId)
      ))
  )
    throw new Error('Invalid practice source mapping');
  try {
    new Intl.DateTimeFormat('en', { timeZone: b.timezone }).format();
  } catch {
    throw new Error('Invalid account timezone');
  }
  if (new Set(b.media.map((m) => m.mediaId)).size !== b.media.length)
    throw new Error('Duplicate media identity');
  if (
    b.newWordReservations.some(
      (r) =>
        !nonempty(r.reservationId) ||
        !nonempty(r.wordId) ||
        !nonempty(r.meaningId) ||
        !nonempty(r.dayBucketId)
    )
  )
    throw new Error('Invalid reservation');
  if (new Set(b.exercises.map((e) => e.exerciseId)).size !== b.exercises.length)
    throw new Error('Duplicate exercise identity');
  for (const m of b.media)
    if (
      !nonempty(m.mediaId) ||
      !nonempty(m.uri) ||
      !['audio', 'image', 'animation'].includes(m.kind) ||
      !nonempty(m.mimeType) ||
      !nonempty(m.alt?.en) ||
      !nonempty(m.alt?.ru) ||
      !Number.isInteger(m.bytes) ||
      m.bytes < 1 ||
      !/^[a-f0-9]{64}$/.test(m.sha256) ||
      /^0+$/.test(m.sha256)
    )
      throw new Error('Invalid required media');
  for (const e of b.exercises) {
    if (
      !['typed', 'choice', 'matching', 'fill_blank', 'listening', 'letters', 'recall'].includes(
        e.type
      ) ||
      !nonempty(e.exerciseId) ||
      !['fixture', 'draft', 'reviewed'].includes(e.status) ||
      !['pl', 'en', 'ru'].includes(e.targetLanguage) ||
      !nonempty(e.explanation?.en) ||
      !nonempty(e.explanation?.ru) ||
      !nonempty(e.prompt?.en) ||
      !nonempty(e.prompt?.ru) ||
      e.answer?.ruleVersion !== 'pl-normalize-v1' ||
      !nonempty(e.answer.canonical) ||
      !Array.isArray(e.answer.accepted) ||
      e.answer.accepted.some((a) => !nonempty(a))
    )
      throw new Error('Unsupported exercise');
    if (
      !Array.isArray(e.mediaIds) ||
      e.mediaIds.some((id) => !b.media.some((m) => m.mediaId === id))
    )
      throw new Error('Unresolved required media');
    if (
      e.type === 'listening' &&
      (!e.mediaIds.some((id) => b.media.some((m) => m.mediaId === id && m.kind === 'audio')) ||
        !['choice', 'typed'].includes(e.responseMode ?? ''))
    )
      throw new Error('Listening requires audio and response mode');
    if (e.type === 'choice' || e.responseMode === 'choice') {
      const ids = e.options?.map((o) => o.id) ?? [];
      if (
        e.options?.some((o) => !nonempty(o.id) || !nonempty(o.text)) ||
        ids.length < 2 ||
        new Set(ids).size !== ids.length ||
        e.answer.correctOptionIds?.length !== 1 ||
        !ids.includes(e.answer.correctOptionIds[0])
      )
        throw new Error('Invalid choice answer');
    }
    if (
      e.type === 'matching' &&
      (!e.pairs?.length || e.answer.correctPairs?.length !== e.pairs.length)
    )
      throw new Error('Invalid matching exercise');
  }
}
