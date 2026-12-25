import React, { useId, useMemo } from 'react';
import type { ArtProps } from './Art';

/** A small drawing made in code, as large as its parent. No text of a lesson enters it. */
export function Art({ box, stretch, draw }: ArtProps) {
  const scope = 'art-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const inside = useMemo(() => ({ __html: draw(scope) }), [draw, scope]);
  return (
    <svg
      viewBox={box}
      preserveAspectRatio={stretch ? 'none' : undefined}
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', overflow: 'visible' }}
      dangerouslySetInnerHTML={inside}
    />
  );
}
