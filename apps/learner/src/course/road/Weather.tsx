import type { Reach } from './Land';

/** Phones cannot draw yet, so it never snows there. */
export const Weather = (_: { reach: Reach }) => null;
