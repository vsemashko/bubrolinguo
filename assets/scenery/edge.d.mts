export type Far = {
  x: number;
  y: number;
  name: 'houses' | 'grove' | 'birches' | 'tower' | 'pond';
  size?: number;
};
/**
 * Small things at the edge of the road, up to 50 wide and 38 high at these spots, and larger ones
 * further away, up to 90 wide and 110 high. `scope` starts every id.
 */
export declare function edge(
  spots: { x: number; y: number }[],
  far: Far[],
  scope: string,
  options?: { winter?: boolean; scale?: number; turn?: number }
): string;
/** A wood from edge to edge, up to 100 high, with its feet at 0. */
export declare function woods(
  scope: string,
  width: number,
  options?: { winter?: boolean; scale?: number }
): string;
/** The page needs this once. */
export declare const css: string;
