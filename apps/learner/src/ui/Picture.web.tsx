import React, { useEffect, useId, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { kit } from '../../../../assets/words/kit.mjs';
import type { PictureProps } from './Picture';
import { pictures } from './illustrations.web';
import { c } from './paint';
import { redraw } from './redraw';

const GAP = 1000 / 30;
export const hasPicture = (name: string) => Object.hasOwn(pictures, name);

/** The picture of a word, drawn by hand in code. It fills the width it gets, 4 to 3. */
export function Picture({ name, live, style }: PictureProps) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'picture-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const helpers = useMemo(() => kit(scope), [scope]);
  const found = hasPicture(name) ? pictures[name] : undefined;
  const still = useMemo(() => found?.draw(found.still, helpers) ?? '', [found, helpers]);
  useEffect(() => {
    const svg = stage.current;
    if (!found || !live || !svg) return;
    const quiet = matchMedia('(prefers-reduced-motion: reduce)');
    let request: number | undefined;
    // A word in repose needs its chosen frame, even when stopped in the middle of a gesture.
    const stop = () => {
      if (request === undefined) return;
      cancelAnimationFrame(request);
      request = undefined;
      if (stage.current === svg) svg.innerHTML = still;
    };
    const follow = () => {
      if (quiet.matches || document.hidden) return stop();
      if (request !== undefined) return;
      const since = performance.now() - found.still * found.ms;
      let drawn = -Infinity;
      request = requestAnimationFrame(function tick(now) {
        if (now - drawn >= GAP) {
          redraw(svg, found.draw(((now - since) % found.ms) / found.ms, helpers));
          drawn = now;
        }
        request = requestAnimationFrame(tick);
      });
    };
    quiet.addEventListener('change', follow);
    document.addEventListener('visibilitychange', follow);
    follow();
    return () => {
      quiet.removeEventListener('change', follow);
      document.removeEventListener('visibilitychange', follow);
      stop();
    };
  }, [found, helpers, live, still]);
  return (
    <View style={[picture.stage, style]} aria-hidden>
      <svg
        key={name}
        ref={stage}
        viewBox="0 0 480 360"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        focusable="false"
        // A living picture changes under the pointer, and a press that began on a leaf that is gone
        // would be lost. So the press belongs to what the picture lies on.
        style={{ display: 'block', pointerEvents: 'none' }}
        dangerouslySetInnerHTML={{ __html: still }}
      />
    </View>
  );
}

const picture = StyleSheet.create({
  stage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: c.soft,
  },
});
