import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { edge } from '../../../../../assets/scenery/edge.mjs';
import { sizes, thing } from '../../../../../assets/scenery/road.mjs';
import type { MascotId } from '../../mascots/assignment';
import type { Doing } from '../../mascots/show';
import { motion } from '../../ui/motion';
import { Alive } from './Alive';
import { Drawn } from './Drawn';
import { grown, isWinter, type Far, type Spot, type Stand } from './road.ts';

/** Something of the town in a bend of the road. The clock at the tram stop is right. It likes taps. */
export function Thing({ name, at, now }: { name: string; at: Stand; now: Date }) {
  const { width, height } = sizes[name];
  const [taps, setTaps] = useState(0);
  const scale = Math.min(1.15, at.wide / width, at.high / height);
  const art = useCallback(
    (scope: string) =>
      thing(name, scope, {
        winter: isWinter(now.getMonth()),
        hour: now.getHours(),
        minute: now.getMinutes(),
      }),
    [name, now]
  );
  return (
    <View
      key={taps}
      aria-hidden
      {...({ onClick: () => setTaps(taps + 1) } as object)}
      style={[
        ui.stand,
        { left: at.x - (width * scale) / 2, top: at.y - height * scale },
        taps > 0 && [motion.hop, ui.feet],
      ]}
    >
      <Drawn
        art={art}
        box={`${-width / 2} ${-height} ${width} ${height + 12}`}
        width={width * scale}
        height={(height + 12) * scale}
      />
    </View>
  );
}

const none: Spot[] = [];

/** What lives and grows at the edge of the road, in one drawing for all of it. */
export function Verge({
  spots = none,
  far,
  turn = 0,
  width,
  height,
  winter,
}: {
  spots?: Spot[];
  far: Far[];
  /** Every unit begins the round of small things at another place. */
  turn?: number;
  width: number;
  height: number;
  winter: boolean;
}) {
  const art = useCallback(
    (scope: string) => edge(spots, far, scope, { winter, scale: grown(width), turn }),
    [spots, far, turn, width, winter]
  );
  return (
    <View pointerEvents="none" style={ui.whole}>
      <Drawn art={art} width={width} height={height} />
    </View>
  );
}

/** Somebody who waits at the current stone and looks towards it. */
export function Waiting({
  id,
  doing,
  at,
  glad,
  reduced,
}: {
  id: MascotId;
  doing: Doing;
  at: Stand;
  /** A lesson has just been done. */
  glad: boolean;
  reduced?: boolean;
}) {
  // The figure fills six sevenths of its square, and its feet are a little above the lower edge.
  const size = at.high * 1.16;
  return (
    <>
      <View style={[ui.ground, { left: at.x - 56, top: at.y - 9 }]} />
      <View
        style={[
          ui.stand,
          { left: at.x - size / 2, top: at.y - size * 0.935 },
          at.side > 0 && { transform: [{ scaleX: -1 }] },
        ]}
      >
        <Alive
          presenter={{ id, reduced }}
          size={size}
          doing={doing}
          cue={glad ? { act: 'correct', id: 'came' } : undefined}
        />
      </View>
    </>
  );
}

const ui = StyleSheet.create({
  stand: { position: 'absolute' },
  feet: { transformOrigin: '50% 100%' },
  whole: { position: 'absolute', left: 0, top: 0 },
  ground: {
    position: 'absolute',
    width: 112,
    height: 20,
    borderRadius: '50%',
    backgroundColor: 'rgba(16,36,44,0.1)',
  },
});
