import type { MascotId } from './assignment';
import { cast } from './cast';
import { sets, type PlaceId, type SetId } from './sets';

/** The walls of a place that has not been drawn. */
export const placeColor = (id: PlaceId) =>
  id in sets ? sets[id as SetId] : cast[id as MascotId].color;
