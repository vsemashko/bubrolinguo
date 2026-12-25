import { cast } from '../mascots/cast';
import { actors, type Speaker } from './schema';
import { isActor } from './tale';

/** The same in both languages. */
export const nameOf = (who: Speaker) => (isActor(who) ? cast[actors[who]].short : 'Narrator');
