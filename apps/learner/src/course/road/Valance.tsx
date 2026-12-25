import React, { useCallback, type RefObject } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { valance } from '../../../../../assets/scenery/roofs.mjs';
import { s } from '../../concert/design';
import type { MascotId } from '../../mascots/assignment';
import { spring, web } from '../../ui/motion';
import { c, displaySmall } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Drawn } from './Drawn';
import type { Reach } from './Land';
import type { StoneState } from './road.ts';
import { useGone, type Scroller } from './scrolling';

/** A laptop has nothing above it, so there it needs some air. */
const highOf = (wide: boolean) => (wide ? 58 : 50);
const FRILL = 22;
/** How deep the snow at the house goes down. */
export const FOOT = 12;
/** How much of the top of the page it hides. */
export const valanceOf = (wide: boolean) => highOf(wide) + 14;

/**
 * The name of a unit hangs over the street like the valance over a stage, with the edge of the roof
 * in the colour of the house. It comes down when it can hide what is left of the house, and goes up
 * when the house is back.
 * Screen readers have read all of this at the house already.
 */
export function Valance({
  house,
  scroller,
  host,
  number,
  title,
  steps,
  reach,
  width,
  wide,
  onGuide,
  onAtlas,
}: {
  house: RefObject<View | null>;
  /** The page that it is on. */
  scroller: Scroller;
  host: MascotId;
  number: number;
  title: string;
  /** One piece of the line for every lesson. */
  steps: StoneState[];
  reach: Reach;
  /** Of the column. */
  width: number;
  wide: boolean;
  /** What the unit is about, and the whole course. */
  onGuide: () => void;
  onAtlas: () => void;
}) {
  const down = useGone(house, scroller, valanceOf(wide) - FOOT + 2);
  const art = useCallback(() => valance(host, reach.width), [host, reach.width]);
  return (
    <View
      aria-hidden
      pointerEvents="box-none"
      style={[ui.track, { left: -reach.left, width: reach.width }]}
    >
      {/* A tap on it does not open a lesson that is hidden behind it. */}
      <View pointerEvents={down ? 'auto' : 'none'} style={[ui.valance, down ? ui.down : ui.up]}>
        <View style={[ui.board, { paddingLeft: reach.left, height: highOf(wide) + SPARE }]}>
          <View style={{ width, gap: 6 }}>
            {/* The keyboard finds both at the house and at the sign of the topic. */}
            <View style={ui.words}>
              <Pressable tabIndex={-1} onPress={onGuide} style={ui.unit}>
                <View style={ui.number}>
                  <Text style={ui.digit}>{number}</Text>
                </View>
                <Text numberOfLines={1} style={[s.name, ui.title]}>
                  {title}
                </Text>
                <Ionicons name="information-circle-outline" size={21} color={c.muted} />
              </Pressable>
              <Pressable tabIndex={-1} onPress={onAtlas} style={ui.map}>
                <Ionicons name="map-outline" size={22} color={c.muted} />
              </Pressable>
            </View>
            <View style={ui.steps}>
              {steps.map((state, i) => (
                <View
                  key={i}
                  style={[
                    ui.step,
                    state === 'done' && { backgroundColor: c.gold },
                    state === 'now' && { backgroundColor: c.main },
                  ]}
                />
              ))}
            </View>
          </View>
        </View>
        <View style={ui.frill}>
          <Drawn art={art} width={reach.width} height={FRILL} />
        </View>
      </View>
    </View>
  );
}

/** It falls a little too far and comes back, so there is more of it above the edge of the screen. */
const SPARE = 24;

const ui = StyleSheet.create({
  // It lies over its house, and ends long before the next one begins.
  track: { position: 'absolute', top: 100, bottom: 150, zIndex: 3 },
  valance: {
    display: 'none',
    ...web({
      position: 'sticky',
      display: 'flex',
      top: -SPARE,
      transitionProperty: 'transform, opacity',
      transitionDuration: '300ms',
      transitionTimingFunction: spring,
    }),
  },
  down: { opacity: 1 },
  up: { opacity: 0, transform: [{ translateY: -90 }] },
  board: { justifyContent: 'flex-end', paddingBottom: 6, backgroundColor: c.page },
  words: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 30 },
  unit: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9, height: 40 },
  map: { width: 34, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  number: {
    minWidth: 26,
    height: 26,
    paddingHorizontal: 6,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.soft,
  },
  digit: { fontSize: 15, lineHeight: 20, fontWeight: '800', color: c.muted },
  title: { flexShrink: 1, ...displaySmall },
  steps: { flexDirection: 'row', gap: 5 },
  step: { flex: 1, height: 6, borderRadius: 3, backgroundColor: c.outline },
  frill: { height: FRILL },
});
