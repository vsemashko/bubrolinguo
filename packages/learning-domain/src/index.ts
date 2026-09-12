import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { Exercise, Attempt, LearningKey } from '../../content-contracts/src/index.ts';
export const schedulerVersion = 'ts-fsrs-5.4.2-bubro-v1';
export const parameters = {
  request_retention: 0.9,
  maximum_interval: 36500,
  w: [
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835,
    0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
  ],
  enable_fuzz: false,
  enable_short_term: true,
  learning_steps: ['1m', '10m'] as `${number}m`[],
  relearning_steps: ['10m'] as `${number}m`[],
};
const scheduler = fsrs(parameters);
const marks: Record<string, string> = {
  ą: 'a',
  ć: 'c',
  ę: 'e',
  ł: 'l',
  ń: 'n',
  ó: 'o',
  ś: 's',
  ź: 'z',
  ż: 'z',
};
export const normalize = (s: string) =>
  s
    .normalize('NFC')
    .toLocaleLowerCase('pl')
    .trim()
    .replace(/\s+/gu, ' ')
    .replace(/[.!?]+$/u, '')
    .trim();
export function gradeText(input: string, accepted: string[], language = 'pl') {
  const typed = normalize(input);
  for (const answer of accepted) {
    const expected = normalize(answer);
    if (typed === expected) return { correct: true, spellingFeedback: false, canonical: answer };
    if (
      language === 'pl' &&
      [...typed].length === [...expected].length &&
      [...typed].every(
        (c, i) => c === [...expected][i] || (!marks[c] && c === marks[[...expected][i]])
      )
    )
      return { correct: true, spellingFeedback: true, canonical: answer };
  }
  return { correct: false, spellingFeedback: false, canonical: accepted[0] ?? '' };
}
export function gradeExercise(e: Exercise, response: Attempt['response']) {
  if (e.type === 'choice' || e.responseMode === 'choice') {
    if (typeof response !== 'string' || !e.options?.some((o) => o.id === response))
      throw new Error('Unknown option');
    return {
      correct: e.answer.correctOptionIds?.includes(response) === true,
      spellingFeedback: false,
      canonical: e.answer.canonical,
    };
  }
  if (e.type === 'matching') {
    if (!Array.isArray(response)) throw new Error('Expected pairs');
    const key = (p: { leftId: string; rightId: string }) => `${p.leftId}\u0000${p.rightId}`;
    return {
      correct:
        response.length === e.answer.correctPairs?.length &&
        new Set(response.map((p) => p.leftId)).size === response.length &&
        new Set(response.map((p) => p.rightId)).size === response.length &&
        response.every((p) => e.answer.correctPairs?.some((x) => key(x) === key(p))),
      spellingFeedback: false,
      canonical: e.answer.canonical,
    };
  }
  if (typeof response !== 'string') throw new Error('Expected text');
  return gradeText(response, [e.answer.canonical, ...e.answer.accepted], e.targetLanguage);
}
export function recallGrade(
  e: Exercise,
  a: Attempt,
  correct: boolean,
  existing = false
): Grade | null {
  if (!correct)
    return existing || ['typed', 'recall', 'fill_blank'].includes(e.type) ? Rating.Again : null;
  if (e.type === 'recall' && a.revealed && a.selfRating)
    return ({ again: 1, hard: 2, good: 3, easy: 4 } as const)[a.selfRating];
  if (a.hintUsed || a.revealed || !['typed', 'recall'].includes(e.type)) return null;
  return Rating.Good;
}
export type Review = { eventId: string; at: string; grade: Grade | null };
export function replayReviews(events: Review[]) {
  let card: Card | undefined;
  const unique = new Map<string, Review>();
  for (const e of events) {
    const old = unique.get(e.eventId);
    if (old && JSON.stringify(old) !== JSON.stringify(e))
      throw new Error('Conflicting event identity');
    unique.set(e.eventId, e);
  }
  for (const e of [...unique.values()].sort(
    (a, b) =>
      Date.parse(a.at) - Date.parse(b.at) ||
      (a.eventId < b.eventId ? -1 : a.eventId > b.eventId ? 1 : 0)
  )) {
    if (e.grade === null) continue;
    const at = new Date(e.at);
    if (!Number.isFinite(+at)) throw new Error('Invalid review time');
    if (card && at < card.due && e.grade !== Rating.Again) continue;
    card = scheduler.next(card ?? createEmptyCard(at), at, e.grade).card;
  }
  return card;
}
export const learningKey = (k: LearningKey) => JSON.stringify([k.wordId, k.meaningId]);
export function queueWords(
  packs: LearningKey[][],
  due: Map<string, string>,
  introduced: Set<string>,
  allowance: number,
  now: string
) {
  const unique = [...new Map(packs.flat().map((k) => [learningKey(k), k])).values()];
  return [
    ...unique
      .filter(
        (k) => due.has(learningKey(k)) && Date.parse(due.get(learningKey(k))!) <= Date.parse(now)
      )
      .sort((a, b) => Date.parse(due.get(learningKey(a))!) - Date.parse(due.get(learningKey(b))!)),
    ...unique
      .filter((k) => !introduced.has(learningKey(k)))
      .slice(0, Math.max(0, Math.floor(allowance))),
  ];
}
export function assessmentResult(
  score: number,
  implementedIds: string[],
  assessedIds: string[],
  nextLessonId: string,
  existing: string[]
) {
  if (!Number.isInteger(score) || score < 0 || score > 10) throw new Error('Invalid score');
  const allowed = [...assessedIds, nextLessonId];
  if (allowed.some((x) => !implementedIds.includes(x)))
    throw new Error('Planned assessment target');
  const last = Math.max(...assessedIds.map((id) => implementedIds.indexOf(id)));
  if (implementedIds[last + 1] !== nextLessonId) throw new Error('Non-adjacent target');
  return score >= 8 ? [...new Set([...existing, ...allowed])] : [...existing];
}
