export type ArtProps = {
  /** The viewBox. Without it a unit of the drawing is a pixel. */
  box?: string;
  /** It takes the shape of its parent, whatever that does to the proportions. */
  stretch?: boolean;
  /** The inside of an SVG. The name it gets starts the ids of its paints. */
  draw: (scope: string) => string;
};

/** Phones have no drawings made in code yet. What stands around them says it all. */
export const Art = (_: ArtProps) => null;
