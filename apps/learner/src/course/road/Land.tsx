import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { land, type Hill } from '../../../../../assets/scenery/land.mjs';
import type { MascotId } from '../../mascots/assignment';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Drawn } from './Drawn';
import type { Strip } from './road.ts';

export type { Hill };
/**
 * How far the ground goes on both sides of the column: from edge to edge of the page. Something can
 * stand in the strips on its left and on its right, and in the one behind the card of the day.
 */
export type Reach = { left: number; width: number; strips: Strip[] };

/**
 * For the pieces of the street, so that all of the ground lies behind all of the street. What falls
 * from the sky comes between them.
 */
export const flat = web({ zIndex: 'auto' });

/** Longer than any piece of the street. What is too much is cut. */
const DEEP = 2600;

/** The hills under a piece of the street. `hills` are measured in the column, from `top` down. */
export function Land({
  reach: { left, width },
  column,
  top,
  bottom,
  hills,
  host,
  winter,
}: {
  reach: Reach;
  /** How wide the column is. */
  column: number;
  /** From the edges of the piece. The last hill reaches under the next house. */
  top: number;
  bottom: number;
  hills: Hill[];
  host?: MascotId;
  winter: boolean;
}) {
  const art = useCallback(
    (scope: string) =>
      land(scope, {
        width,
        height: DEEP,
        from: left,
        to: left + column,
        hills: hills.map((hill) => ({ ...hill, x: hill.x + left })),
        host,
        winter,
      }),
    [width, left, column, hills, host, winter]
  );
  return (
    <View pointerEvents="none" style={[ui.land, { left: -left, width, top, bottom }]}>
      <Drawn art={art} width={width} height={DEEP}>
        <View style={{ flex: 1, backgroundColor: winter ? c.snow : c.grass }} />
      </Drawn>
    </View>
  );
}

const ui = StyleSheet.create({ land: { position: 'absolute', overflow: 'hidden', zIndex: -1 } });
