import React, { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Performer } from '../mascots/Mascot';
import { Place } from '../mascots/Place';
import type { Cue, Mood } from '../mascots/show';
import { motion, web } from '../ui/motion';
import { useWide } from '../ui/Theme';
import { release } from './keys';
import { actors, type Actor, type Speaker, type Stage, type Where } from './schema';
import { everybodyOn, faces, placeOf } from './tale';

/** Whoever is not alone needs more of a divided stage. */
const part = (on: Actor[]) => ({ flexGrow: 3 + on.length });

/** Where it happens. The next place opens like an eye over the last one. */
function Backdrop({
  at,
  moving,
  dark,
  room,
}: {
  at: Where;
  moving: boolean;
  dark?: boolean;
  room: object;
}) {
  const wide = useWide();
  const [places, setPlaces] = useState([at]);
  if (places.at(-1) !== at) setPlaces([places.at(-1)!, at]);
  return places.map((place, i) => (
    <View key={place} style={[StyleSheet.absoluteFill, i > 0 && motion.unveils]}>
      <View style={wide ? StyleSheet.absoluteFill : room}>
        <Place id={placeOf(place)} moving={moving && i === places.length - 1} {...{ wide, dark }} />
      </View>
    </View>
  ));
}

/** The places of a story. Somebody far away brings his own one, and it takes half of the stage. */
export function Backdrops({
  stage: { at, on, far, dark },
  reduced,
  room,
}: {
  stage: Stage;
  reduced?: boolean;
  /** How a place stands on the floor of the stage on a phone. */
  room: object;
}) {
  const shared = { moving: reduced === false, room, dark };
  return (
    <View style={ui.halves}>
      <View style={[ui.half, part(on)]}>
        <Backdrop at={at} {...shared} />
      </View>
      {far ? (
        <View style={[ui.half, ui.far, part(far.on), motion.enter]}>
          <View style={ui.edge} />
          <View style={ui.beyond}>
            <Backdrop at={far.at} {...shared} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

/**
 * Everybody who is there, from the first line on. The one who speaks steps forward into the light,
 * and the others look at him.
 */
export function Troupe({
  stage,
  speaker,
  talking,
  reduced,
  cue,
  busy,
  apart,
  guest,
}: {
  stage: Stage;
  speaker: Speaker;
  talking: boolean;
  reduced?: boolean;
  cue?: Cue;
  busy?: Mood;
  /** At the edges of the stage. */
  apart?: boolean;
  /** The other end of a live radio exchange. */
  guest?: ReactNode;
}) {
  const everybody = everybodyOn(stage);
  const many = everybody.length > 2;
  const here = everybody.includes(speaker as Actor);
  function row(on: Actor[], sides: ReturnType<typeof faces>): ReactNode {
    return on.map((actor, i) => {
      const speaks = actor === speaker;
      return (
        <View key={actor} style={[ui.cell, apart && ui.edgeCell, motion.enter, speaks && ui.first]}>
          <View style={[ui.light, motion.dim, speaks && ui.lit]} />
          <View
            style={[
              ui.figure,
              many && ui.close,
              motion.steps,
              here && !speaks ? ui.back : speaks && ui.front,
            ]}
          >
            <View style={[ui.whole, motion.steps, sides[i] === 'left' && ui.turned]}>
              <Performer
                presenter={{ id: actors[actor], reduced }}
                size="fill"
                talking={talking && speaks}
                // A wrong answer is the business of the one who has asked.
                cue={cue?.act === 'try_again' && here && !speaks ? undefined : cue}
                busy={busy}
                start={i * 3}
                onPoke={release}
              />
            </View>
          </View>
        </View>
      );
    });
  }
  const { on, far } = stage;
  return (
    <View style={ui.halves}>
      <View style={[ui.row, apart && ui.apart, part(on)]}>
        {row(on, faces(on, speaker, far || guest ? 'right' : undefined))}
        {guest}
      </View>
      {far ? (
        <View style={[ui.row, ui.other, part(far.on), motion.enter]}>
          {row(far.on, faces(far.on, speaker, 'left'))}
        </View>
      ) : null}
    </View>
  );
}

const SLANT = 14;
const ui = StyleSheet.create({
  halves: { ...StyleSheet.absoluteFillObject, flexDirection: 'row' },
  half: { flex: 1, overflow: 'hidden' },
  // Its edge leans a little to the left and lies on the other half.
  far: { marginLeft: -SLANT, overflow: 'visible' },
  edge: {
    ...StyleSheet.absoluteFillObject,
    left: -5,
    backgroundColor: 'white',
    ...web({ clipPath: `polygon(${SLANT}px 0, 100% 0, 100% 100%, 0 100%)` }),
  },
  beyond: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    ...web({ clipPath: `polygon(${SLANT}px 0, 100% 0, 100% 100%, 0 100%)` }),
  },
  row: { flex: 1, flexDirection: 'row', justifyContent: 'center', paddingHorizontal: 6 },
  apart: { justifyContent: 'space-between', paddingHorizontal: 0 },
  other: { paddingLeft: SLANT },
  cell: { flex: 1, maxWidth: 230 },
  edgeCell: { maxWidth: 178 },
  first: { zIndex: 1 },
  figure: { ...StyleSheet.absoluteFillObject, transformOrigin: 'bottom' },
  // Many stand close together.
  close: { left: '-22%', right: '-22%' },
  back: { transform: [{ scale: 0.92 }] },
  front: { transform: [{ scale: 1.05 }] },
  whole: { flex: 1 },
  turned: { transform: [{ scaleX: -1 }] },
  light: {
    position: 'absolute',
    left: '-30%',
    right: '-30%',
    top: 0,
    bottom: -10,
    opacity: 0,
    ...web({
      backgroundImage:
        'radial-gradient(50% 60% at 50% 62%, rgba(255,246,214,0.62), rgba(255,246,214,0) 72%)',
    }),
  },
  lit: { opacity: 1 },
});
