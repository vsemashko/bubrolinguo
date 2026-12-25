import React, { useEffect, useId, useMemo, useRef } from 'react';
import { css as paints } from '../../../../../assets/scenery/brush.mjs';
import { css as edge } from '../../../../../assets/scenery/edge.mjs';
import { css as ground } from '../../../../../assets/scenery/land.mjs';
import { css as along } from '../../../../../assets/scenery/road.mjs';
import { css as roofs } from '../../../../../assets/scenery/roofs.mjs';
import { css as site } from '../../../../../assets/scenery/site.mjs';
import { css as air } from '../../../../../assets/scenery/town.mjs';
import type { DrawnProps } from './Drawn';

const style = document.createElement('style');
style.textContent = paints + air + ground + edge + along + roofs + site;
document.head.append(style);

/** A picture made in code. Only our own drawings get in here, never the text of a lesson. */
export function Drawn({ art, box, width, height, color, stretch }: DrawnProps) {
  const scope = 'd' + useId().replace(/[^a-zA-Z0-9_-]/g, '') + '-';
  const html = useMemo(() => ({ __html: art(scope) }), [art, scope]);
  const drawing = useRef<SVGSVGElement>(null);
  // What moves in it keeps still while nobody can see it, so that a phone keeps cool.
  useEffect(() => {
    const node = drawing.current;
    if (!node?.querySelector('.sc-alive')) return;
    const watch = new IntersectionObserver(([{ isIntersecting }]) =>
      node.classList.toggle('sc-away', !isIntersecting)
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, [html]);
  return (
    <svg
      ref={drawing}
      viewBox={box}
      width={width}
      height={height}
      preserveAspectRatio={stretch ? 'none' : undefined}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flexShrink: 0, overflow: stretch ? 'hidden' : 'visible', color }}
      dangerouslySetInnerHTML={html}
    />
  );
}
