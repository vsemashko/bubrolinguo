import { pictures as practice } from './practice.mjs';
import { pictures as samples } from './topic-01/samples.mjs';
import { pictures as unit1a } from './topic-01/unit-1-a.mjs';
import { pictures as unit1b } from './topic-01/unit-1-b.mjs';
import { pictures as unit2a } from './topic-01/unit-2-a.mjs';
import { pictures as unit2b } from './topic-01/unit-2-b.mjs';
import { pictures as unit3a } from './topic-01/unit-3-a.mjs';
import { pictures as unit3b } from './topic-01/unit-3-b.mjs';
import { pictures as unit4a } from './topic-01/unit-4-a.mjs';
import { pictures as unit4b } from './topic-01/unit-4-b.mjs';
import { pictures as unit5a } from './topic-01/unit-5-a.mjs';
import { pictures as unit5b } from './topic-01/unit-5-b.mjs';
import { pictures as unit6a } from './topic-02/unit-1-a.mjs';
import { pictures as unit6b } from './topic-02/unit-1-b.mjs';
import { pictures as unit7a } from './topic-02/unit-2-a.mjs';
import { pictures as unit7b } from './topic-02/unit-2-b.mjs';
import { pictures as unit8a } from './topic-02/unit-3-a.mjs';
import { pictures as unit8b } from './topic-02/unit-3-b.mjs';
import { pictures as unit9a } from './topic-02/unit-4-a.mjs';
import { pictures as unit9b } from './topic-02/unit-4-b.mjs';
import { pictures as unit10a } from './topic-02/unit-5-a.mjs';
import { pictures as unit10b } from './topic-02/unit-5-b.mjs';

const scenes = {
  ...practice,
  ...samples,
  ...unit1a,
  ...unit1b,
  ...unit2a,
  ...unit2b,
  ...unit3a,
  ...unit3b,
  ...unit4a,
  ...unit4b,
  ...unit5a,
  ...unit5b,
  ...unit6a,
  ...unit6b,
  ...unit7a,
  ...unit7b,
  ...unit8a,
  ...unit8b,
  ...unit9a,
  ...unit9b,
  ...unit10a,
  ...unit10b,
};

// A pair of paws or a mirrored character can reuse an entire outline. Keep its definition once
// in the finished frame. An earlier copy may have been left out of the picture by a hidden group.
function sharedPaints(frame) {
  const seen = new Set();
  return frame.replace(/<(clipPath|linearGradient) id="[^"]+"[^>]*>.*?<\/\1>/gs, (part) => {
    if (seen.has(part)) return '';
    seen.add(part);
    return part;
  });
}

/** The units and practice hub can be shown before the full dictionary loads. */
export const pictures = Object.fromEntries(
  Object.entries(scenes).map(([name, { draw, ...timing }]) => [
    name,
    { ...timing, draw: (t, kit) => sharedPaints(draw(t, kit)) },
  ])
);
