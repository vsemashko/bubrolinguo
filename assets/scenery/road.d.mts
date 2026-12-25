type Season = { winter?: boolean; hour?: number; minute?: number };
/** How much room a thing beside the road needs, in pixels of a phone. */
export declare const sizes: Record<string, { width: number; height: number }>;
/**
 * A thing beside the road. Its feet are at 0,0, up is negative, and the ground goes 12 below them.
 * `scope` starts every id.
 */
export declare function thing(name: string, scope: string, season?: Season): string;
/** Movements, the ground and the lights of the dark theme. The page needs them once. */
export declare const css: string;
