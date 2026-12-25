/** One frame of a room on a canvas of 900 × 900, with the floor at 760. `scope` starts every paint id. */
export type Place = {
  ms: number;
  draw: (t: number, scope: string, options?: { night?: boolean }) => string;
};
export declare const places: Partial<Record<string, Place>>;
