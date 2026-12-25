import type { ReactNode } from 'react';

export type DrawnProps = {
  /** The markup inside the drawing. `scope` starts every id, so that several live on one page. */
  art: (scope: string) => string;
  /** The part of the canvas that is shown. Without it one unit is one pixel. */
  box?: string;
  width: number | string;
  height: number | string;
  /** What `currentColor` means in it. */
  color?: string;
  /** Pulled into shape. Otherwise it fits in. */
  stretch?: boolean;
  /** What stands in for it where nothing can be drawn. */
  children?: ReactNode;
};

/** Phones cannot draw yet, so they show something simple instead. */
export const Drawn = ({ children }: DrawnProps) => children ?? null;
