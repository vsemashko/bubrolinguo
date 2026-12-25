type Season = { winter?: boolean };
/** The sky and the roofs of the town on `width` × 170. The ground begins at 150. */
export declare function town(scope: string, width: number, season?: Season): string;
/** One post of the sign over the road, on 28 × 100. Its foot is at 14,96. */
export declare function post(scope: string, season?: Season): string;
/** Snow on the upper edge of a sign, on 200 × 14, to be stretched. */
export declare const cap: string;
/** The air over the town. The page needs this once. */
export declare const css: string;
