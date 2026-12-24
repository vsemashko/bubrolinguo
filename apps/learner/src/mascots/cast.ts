import meta from '../../../../assets/mascots/pocket-pals/studio/learner/cast/meta.json';
import type { MascotId } from './assignment';
import { presenceMs } from './show';

export type Reaction = keyof typeof meta.durations;
/** Between its scenes a character rests or speaks. */
export type Act = Reaction | 'rest' | 'talk';
export const { grids } = meta;
export const durations: Record<Act, number> = { ...meta.durations, ...presenceMs };
export const cast = Object.fromEntries(meta.members.map((member) => [member.id, member])) as Record<
  MascotId,
  (typeof meta.members)[number]
>;
