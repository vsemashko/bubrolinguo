import type { SessionSlot } from './session-slots';

type FeedbackReaction = 'correct' | 'try_again' | 'lesson_complete';
type Take = { id: string; index: number };
type Rotation = { next: number } & Partial<Record<SessionSlot, Take>>;
export type ReactionTakes = Partial<Record<FeedbackReaction, Rotation>>;

export const takeCount = 3;

/** Remember just the latest event per slot so resuming a saved session keeps its take. */
export function recordTake(
  history: ReactionTakes,
  reaction: FeedbackReaction,
  slot: SessionSlot,
  id: string
): ReactionTakes {
  const rotation = history[reaction];
  if (rotation?.[slot]?.id === id) return history;
  const index = rotation?.next ?? 0;
  return {
    ...history,
    [reaction]: { ...rotation, [slot]: { id, index }, next: (index + 1) % takeCount },
  };
}
