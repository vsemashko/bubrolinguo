import React, { useState, type ReactNode } from 'react';
import {
  StyleSheet,
  View,
  type LayoutRectangle,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { PlaceId } from '../../mascots/sets';
import { Place } from '../../mascots/Place';
import { after, motion, theatre, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Art } from './Art';
import { night } from '../call/call-parts';
import { drape, drum, hem, panel, valance } from './stage-art';
import { FEET, ROOM, SHOW, standing, sunken, type Box } from './stage-frame';
import { useBar } from '../useBar';

/** The bubble keeps away from the upper edge, and its tail from the head. */
const TOP = 12;
const TAIL = 14;
/** The top of a head in a drawing. */
const CROWN = 0.97;

/**
 * Somebody's home as a stage. The curtain has just opened, and everybody stands on one line of the
 * floor, the first one in front. It fills its parent.
 */
export function Theatre({
  id,
  reduced,
  count,
  dark,
  covered = 0,
  curtain = true,
  stand = drum,
  figure,
  speech,
  aside = 12,
  children,
}: {
  /** Whose home it is, or where the story begins. */
  id: PlaceId;
  reduced?: boolean;
  /** How many stand on the stage, from one to four. */
  count: number;
  /** It is evening there whatever the theme. */
  dark?: boolean;
  /** How much of its lower edge lies behind something else. */
  covered?: number;
  curtain?: boolean;
  /** What somebody in the back stands on, 120 × 90. */
  stand?: (scope: string) => string;
  figure: (i: number) => ReactNode;
  /** What the first one says: over the heads, or beside the head when there is room for it. */
  speech?: ReactNode;
  /** The free room to the left of the bubble. */
  aside?: number;
  /** What hangs or stands in front of them. */
  children?: ReactNode;
}) {
  useBar(curtain ? hem : night(1));
  const [box, setBox] = useState<Box>();
  const [said, setSaid] = useState<LayoutRectangle>();
  const beside = !!box && box.width >= 700 && box.width > box.height * 1.5;
  const above = speech && said && !beside ? TOP + said.height + TAIL : undefined;
  const spots = box ? standing(box, count, { covered, above }) : [];
  const [first] = spots;
  const middle = first ? first.left + (first.size * 250) / 540 : 0;
  const start = beside ? middle + first.size * 0.21 : aside + (said?.x ?? 0);
  const tail = said && Math.max(22, Math.min(said.width - 40, middle - start - 9));
  const both = (half: ReactNode, style: StyleProp<ViewStyle>) => (
    <>
      <View style={[ui.half, style]}>{half}</View>
      <View style={ui.mirror}>
        <View style={[ui.half, style]}>{half}</View>
      </View>
    </>
  );
  return (
    <View style={ui.stage} onLayout={({ nativeEvent }) => setBox(nativeEvent.layout)}>
      <View style={ui.fill} aria-hidden>
        <View style={[ui.room, box && { bottom: -sunken(box, covered) }]}>
          <Place {...{ id, dark }} moving={reduced === false} />
        </View>
        <View style={[ui.fill, ui.light]} />
        {curtain ? both(<Art box="0 0 100 600" stretch draw={drape} />, ui.drape) : null}
        {[...spots.entries()].reverse().map(([i, { size, left, bottom, turned, lift }]) => (
          <View
            key={i}
            style={[
              ui.figure,
              i > 0 && (turned ? motion.fromRight : motion.fromLeft),
              { left, bottom, width: (size * 500) / 540, height: size },
            ]}
          >
            {lift ? (
              // The feet are in the middle of its lid, and its own foot is on the floor.
              <View
                style={[
                  ui.stand,
                  { width: lift * 1.57, height: lift * 1.18, bottom: size * FEET - lift },
                ]}
              >
                <Art box="0 0 120 90" draw={stand} />
              </View>
            ) : null}
            <View style={[ui.whole, turned && ui.turned]}>{figure(i)}</View>
          </View>
        ))}
        {children}
        {curtain ? (
          <>
            {both(<Art box="0 0 100 600" stretch draw={panel} />, [ui.panel, theatre.opens])}
            <View style={ui.cloth}>
              <Art draw={valance} />
            </View>
          </>
        ) : null}
      </View>
      {speech && first ? (
        <View
          style={[
            ui.speech,
            beside
              ? { left: start, right: 16, bottom: first.bottom + first.size * 0.8 }
              : { left: aside, right: 12, bottom: first.bottom + first.size * CROWN + TAIL },
            !beside && ui.over,
          ]}
        >
          <View
            onLayout={({ nativeEvent }) => setSaid(nativeEvent.layout)}
            style={[ui.bubble, theatre.speaks, after(1, 330)]}
          >
            <View style={[ui.tail, { left: tail }]} />
            {speech}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const percent = (part: number) => `${Math.round(part * 1000) / 10}%` as const;
const beside = percent((1 - ROOM.over) / 2);

/** The front of the stage bends towards what is in front of it, and it has a gold edge. */
export const apron = StyleSheet.create({
  /** That is below the stage. */
  below: web({
    borderBottomLeftRadius: '50% 18px',
    borderBottomRightRadius: '50% 18px',
    overflow: 'hidden',
    boxShadow: '0 5px 0 var(--goldLip)',
  }),
  /** Or beside it. */
  beside: {
    width: percent(SHOW.part),
    alignSelf: 'stretch',
    ...web({
      maxWidth: `calc(100% - ${SHOW.leaves}px)`,
      borderTopRightRadius: '18px 50%',
      borderBottomRightRadius: '18px 50%',
      overflow: 'hidden',
      boxShadow: '5px 0 0 var(--goldLip)',
    }),
  },
});
const ui = StyleSheet.create({
  stage: { flexGrow: 1, overflow: 'hidden' },
  fill: StyleSheet.absoluteFillObject,
  whole: { width: '100%', height: '100%' },
  room: {
    position: 'absolute',
    left: beside,
    right: beside,
    aspectRatio: 1,
    minHeight: percent(ROOM.high),
  },
  // Falls from above and lies on the floor around the first one.
  light: web({
    backgroundImage:
      'radial-gradient(58% 62% at 50% 92%, rgba(255,240,196,0.62), rgba(255,240,196,0) 100%)',
  }),
  half: { position: 'absolute', top: 0, bottom: 0, left: 0 },
  mirror: { ...StyleSheet.absoluteFillObject, transform: [{ scaleX: -1 }], pointerEvents: 'none' },
  drape: { width: '13%', maxWidth: 130, bottom: -8 },
  panel: { width: '50.5%', transform: [{ translateX: '-101%' }] },
  figure: { position: 'absolute' },
  turned: { transform: [{ scaleX: -1 }] },
  stand: { position: 'absolute', alignSelf: 'center' },
  cloth: { position: 'absolute', left: 0, right: 0, top: 0, height: 54, pointerEvents: 'none' },
  speech: { position: 'absolute', alignItems: 'flex-start', pointerEvents: 'box-none' },
  over: { alignItems: 'center' },
  bubble: {
    maxWidth: '100%',
    borderRadius: 20,
    backgroundColor: c.card,
    boxShadow: '0 3px 0 rgba(16,32,24,0.16), 0 8px 24px rgba(16,32,24,0.18)',
  },
  // The same corner as on the bubbles of a lesson, only that it points down.
  tail: {
    position: 'absolute',
    bottom: -8,
    width: 20,
    height: 20,
    borderRadius: 4,
    backgroundColor: c.card,
    transform: [{ rotate: '45deg' }, { skewX: '12deg' }, { skewY: '12deg' }],
  },
});
