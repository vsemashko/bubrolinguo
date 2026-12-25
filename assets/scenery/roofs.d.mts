/**
 * The roof of a house, by who lives there and how wide it is. It goes 8 further on both sides, up to
 * 64 above the ridge and 40 below it.
 */
export declare function roof(
  host: string,
  width: number,
  scope: string,
  season?: { winter?: boolean }
): string;
/** What moves on it. The page needs it once. */
export declare const css: string;
/** The lower edge of the same roof, as wide as the page and 22 high. */
export declare function valance(host: string, width: number): string;
/** Snow or flowers at the foot of the wall, and the step to the road. The wall ends at y = 0. */
export declare function foot(width: number, scope: string, season?: { winter?: boolean }): string;
