import React, { useCallback, useState } from 'react';
import { Platform, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { c } from '../../ui/paint';
import { Drawn } from './Drawn';
import { outline, prints, ROAD, STEP, type Spot } from './road.ts';

const EDGE = 3;
/** How wide a straight piece is with its edges. */
export const LANE = ROAD + 2 * EDGE;
/** One line of the road: its edge, and the ground on it. */
const layer = (d: string, ground: string, edge: string, more = '') =>
  `<path d="${d}" stroke="${edge}" stroke-width="${LANE}" ${more}/>` +
  `<path d="${d}" stroke="${ground}" stroke-width="${ROAD}" ${more}/>`;
/** From one mark of the quiet road to the next. */
const MARK = 22;
/** Nobody has walked here yet: in winter the snow is fresh. The marks come out even at the end. */
function quiet(line: Spot[], bare?: boolean) {
  const d = outline(line);
  if (bare) return layer(d, 'var(--freshRoad)', 'var(--freshEdge)');
  const marks = Math.round((prints(line, line.at(-1)!.y).length * STEP) / MARK);
  return (
    layer(d, 'var(--freshRoad)', 'var(--freshEdge)') +
    `<path d="${d}" pathLength="${marks * MARK}" stroke="var(--dash)" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 ${MARK - 7}"/>`
  );
}
/** A paw on its way down. */
const PAW =
  '<path d="M-4-2a4 3.6 0 0 1 8 0C4 1-4 1-4-2ZM-5.4 2.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0M-1.7 4.4a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0M2 2.6a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0"/>';

/**
 * Where the learner has been. The way to the current stone comes last: its last piece is drawn when
 * the page opens, and somebody runs along it.
 */
function trodden(line: Spot[], walked: number, scope: string) {
  const arrives = walked < line.length - 1;
  const end = line[walked].y;
  const all = prints(line, end);
  const upTo = (limit: number) => all.filter(({ y }) => y <= limit);
  const steps = upTo(end - (arrives ? 54 : 9));
  const old = arrives ? upTo(line[walked - 1].y).length : steps.length;
  const left = 1 - old / all.length;
  const comes = `pathLength="1" class="sc-arrive" style="--left:${left.toFixed(3)}"`;
  const paws = steps.map(({ x, y, angle }, i) => {
    const wait = 0.12 + (0.28 * (i - old)) / (steps.length - old);
    return (
      `<use href="#${scope}paw" transform="translate(${x} ${y}) rotate(${angle})"` +
      (i < old
        ? '/>'
        : ` class="sc-step" style="animation-delay:calc(${wait.toFixed(2)}s + var(--late,0s))"/>`)
    );
  });
  return (
    `<defs><g id="${scope}paw">${PAW}</g></defs>` +
    `<g fill="none">${layer(outline(line, walked), c.goldSoft, 'var(--trodden)', arrives ? comes : '')}</g>` +
    `<g fill="${c.gold}" opacity=".75">${paws.join('')}</g>`
  );
}

/**
 * The road between the stones. It is quiet ahead of the learner. Behind them it is warm, and there
 * are the prints of somebody who has walked here.
 */
export function RoadLine({
  line,
  width,
  walked = 0,
  bare,
}: {
  line: Spot[];
  width: number;
  /** The last point of the line that the learner has reached. */
  walked?: number;
  /** Nobody has painted the marks yet. */
  bare?: boolean;
}) {
  const height = line.at(-1)!.y;
  const whole = walked === line.length - 1;
  const art = useCallback(
    (scope: string) =>
      (whole ? '' : `<g fill="none">${quiet(line, bare)}</g>`) +
      (walked ? trodden(line, walked, scope) : ''),
    [line, walked, whole, bare]
  );
  return (
    <View style={ui.line} pointerEvents="none">
      <Drawn art={art} box={`0 0 ${width} ${height}`} width={width} height={height}>
        {Platform.OS === 'web'
          ? null
          : prints(line, height).map(({ x, y }) => (
              <View
                key={y}
                style={[
                  ui.dot,
                  { left: x - 5, top: y - 5 },
                  walked > 0 && y <= line[walked].y && { backgroundColor: c.gold },
                ]}
              />
            ))}
      </Drawn>
    </View>
  );
}

/** A straight piece of it, as long as whatever stands beside it. */
export function Lane({ walked }: { walked: boolean }) {
  const [height, setHeight] = useState(0);
  const measure = (e: LayoutChangeEvent) => setHeight(Math.round(e.nativeEvent.layout.height));
  const art = useCallback(
    (scope: string) => {
      const middle = LANE / 2;
      const line = (color: string, wide: number, more = '') =>
        `<line x1="${middle}" x2="${middle}" y2="100%" stroke="${color}" stroke-width="${wide}" ${more}/>`;
      /** As many marks as fit, so none is cut in half and the road goes on with the next one. */
      const every = (step: number) => height / Math.max(1, Math.round(height / step));
      const pair = every(2 * STEP);
      const paw = (side: number, y: number) =>
        `<g transform="translate(${middle + side} ${y})">${PAW}</g>`;
      if (!walked)
        return (
          line('var(--freshEdge)', LANE) +
          line('var(--freshRoad)', ROAD) +
          (height
            ? line(
                'var(--dash)',
                4,
                `stroke-linecap="round" stroke-dasharray="7 ${every(MARK) - 7}"`
              )
            : '')
        );
      return (
        line('var(--trodden)', LANE) +
        line(c.goldSoft, ROAD) +
        (height
          ? `<defs><pattern id="${scope}steps" width="${LANE}" height="${pair}" patternUnits="userSpaceOnUse">` +
            `<g fill="${c.gold}" opacity=".75">${paw(-7, 10)}${paw(7, 10 + pair / 2)}</g></pattern></defs>` +
            `<rect width="100%" height="100%" fill="url(#${scope}steps)"/>`
          : '')
      );
    },
    [walked, height]
  );
  return (
    <View style={ui.lane} onLayout={measure}>
      <Drawn art={art} width={LANE} height="100%" />
    </View>
  );
}

const ui = StyleSheet.create({
  line: { position: 'absolute', left: 0, top: 0 },
  lane: { height: '100%' },
  dot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: c.outline,
  },
});
