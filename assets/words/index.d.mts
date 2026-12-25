/** One frame of a picture on a stage of 480 × 360. `still` is the moment that says it all. */
export type LivingPicture = { ms: number; still: number; draw: (t: number, k: unknown) => string };
export declare const pictures: Record<string, LivingPicture>;
