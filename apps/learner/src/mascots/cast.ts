import meta from '../../../../assets/mascots/pocket-pals/studio/learner/cast/meta.json';
import type { MascotId } from './assignment';
import { doingMs, moodMs, presenceMs, type Doing, type Mood } from './show';

export type Reaction = keyof typeof meta.durations;
/** Between its scenes a character rests, speaks or does what the exercise is about. */
export type Act = Reaction | 'rest' | 'talk' | Doing | Mood;
export const { grids } = meta;
export const durations: Record<Act, number> = {
  ...meta.durations,
  ...presenceMs,
  ...doingMs,
  ...moodMs,
};
export const cast = Object.fromEntries(meta.members.map((member) => [member.id, member])) as Record<
  MascotId,
  (typeof meta.members)[number]
>;
