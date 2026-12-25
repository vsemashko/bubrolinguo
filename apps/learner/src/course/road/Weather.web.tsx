import React from 'react';
import type { Reach } from './Land';

/**
 * Snow falls over the hills, slowly and only a little of it. It stays on the screen while the street
 * moves, and it never comes in front of a text. The browser does all the work.
 */
export function Weather({ reach: { left, width } }: { reach: Reach }) {
  return (
    <div aria-hidden className="sc-sky">
      <div style={{ left: -left, width }}>
        {Array.from({ length: Math.round(4 + width / 60) }, (_, i) => {
          // Spread like the seeds of a sunflower: nowhere a row, nowhere a gap.
          const spot = (i * 0.618034) % 1;
          const near = (i * 0.381966 + 0.2) % 1;
          const time = 22 - near * 11;
          return (
            <i
              key={i}
              style={{
                left: `${(spot * 100).toFixed(1)}%`,
                width: 3 + near * 4,
                height: 3 + near * 4,
                opacity: 0.6 + near * 0.4,
                animationDuration: `${time.toFixed(1)}s`,
                animationDelay: `${(-time * ((i * 0.754878) % 1)).toFixed(1)}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
