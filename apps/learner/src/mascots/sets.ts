import { mascotIds, type MascotId } from './assignment.ts';

/** The places of the stories that belong to nobody, and the colour of their walls. */
export const sets = {
  stairs: '#cfe0d2',
  cellar: '#d9b99b',
  bathroom: '#cfe8ea',
  flood: '#b9dbe6',
  puddle: '#b9dbe6',
  cafe: '#e8d3b4',
  train: '#c9d8e8',
  flat: '#d3d3e2',
} as const;
export type SetId = keyof typeof sets;
export type PlaceId = MascotId | SetId;
export const placeIds = [...mascotIds, ...(Object.keys(sets) as SetId[])];
