export type Hill = {
  /** Its top. Something stands there. */
  x: number;
  y: number;
  /** Where the road is: the hill falls to that side. */
  side?: -1 | 1;
  /** How far it falls. */
  fall?: number;
};
/** The ground of a piece of the street. `scope` starts every id. */
export declare function land(
  scope: string,
  options: {
    /** Of the page, and of the piece. */
    width: number;
    height: number;
    /** The edges of the column. */
    from: number;
    to: number;
    hills: Hill[];
    /** Whose house stands there. Its tiles give the grass a touch of colour. */
    host?: string;
    winter: boolean;
  }
): string;
/** A pool of light on the ground around x, y. */
export declare function pool(
  scope: string,
  place: { x: number; y: number; wide: number; high: number }
): string;
/** Light and shade on the ground. The page needs this once. */
export declare const css: string;
