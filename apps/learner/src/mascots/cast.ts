import meta from '../../../../assets/mascots/pocket-pals/studio/learner/cast/meta.json';
import type { MascotId } from './assignment';

export type Reaction = keyof typeof meta.durations;
export const { durations, grids } = meta;
export const cast = Object.fromEntries(meta.members.map((member) => [member.id, member])) as Record<
  MascotId,
  (typeof meta.members)[number]
>;
