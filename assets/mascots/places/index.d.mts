/** One frame of a room on a canvas of 900 × 900, with the floor at 760. `scope` starts every paint id. */
export type Place = {
  ms: number;
  /** It can also be drawn for the wide stage of a laptop. */
  wide?: true;
  draw: (t: number, scope: string, options?: { night?: boolean; wide?: boolean }) => string;
};
/**
 * What is seen of a room, as a viewBox. The wide stage shows all of the width, and as much of the
 * height as there is, from the lower edge: 604 units when it is 348 px high, 278 when it is 160.
 */
export declare const canvas: { square: string; wide: string };
export declare const places: Partial<Record<string, Place>>;
