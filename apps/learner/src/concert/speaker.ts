import { cast } from '../mascots/cast';
import { actors, guestNames, isGuest, type Speaker } from './schema';
import { isActor } from './tale';

/** The same in both languages. */
export const nameOf = (who: Speaker) =>
  isGuest(who) ? guestNames[who] : isActor(who) ? cast[actors[who]].short : 'Narrator';
