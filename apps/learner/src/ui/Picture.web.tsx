import React, { useEffect, useId, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { clear } from '../../../../assets/words/clear.mjs';
import { pictures } from '../../../../assets/words/index.mjs';
import { kit } from '../../../../assets/words/kit.mjs';
import type { PictureProps } from './Picture';
import { c } from './paint';
import { redraw } from './redraw';

const GAP = 1000 / 30;
export const hasPicture = (name: string) => Object.hasOwn(pictures, name);
/** Pictures one could take for this one. Nothing when it does not say by itself which word it is. */
export const doubles = (name: string) => (hasPicture(name) ? clear[name] : undefined);

/** The picture of a word, drawn by hand in code. It fills the width it gets, 4 to 3. */
export function Picture({ name, live, style }: PictureProps) {
  const stage = useRef<SVGSVGElement>(null);
  const scope = 'picture-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const helpers = useMemo(() => kit(scope), [scope]);
  const found = hasPicture(name) ? pictures[name] : undefined;
  const still = useMemo(() => found?.draw(found.still, helpers) ?? '', [found, helpers]);
  useEffect(() => {
    const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!found || !live || quiet) return;
    // The story goes on from the moment that is already on the screen.
    const since = performance.now() - found.still * found.ms;
    let drawn = 0;
    let request = requestAnimationFrame(function tick(now) {
      if (stage.current && now - drawn >= GAP) {
        redraw(stage.current, found.draw(((now - since) % found.ms) / found.ms, helpers));
        drawn = now;
      }
      request = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(request);
  }, [found, helpers, live]);
  return (
    <View style={[picture.stage, style]} aria-hidden>
      <svg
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
