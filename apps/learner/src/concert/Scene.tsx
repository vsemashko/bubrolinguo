import React, { useRef, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import type { MascotId } from '../mascots/assignment';
import { Place } from '../mascots/Place';
import { motion, web } from '../ui/motion';
import { c } from '../ui/paint';
import { useFlat, useRoom, useTheme, useWide } from '../ui/Theme';
import { useGrowth } from '../ui/useGrowth';

/** A lesson on the screen. On a phone that lies on its side the stage is beside the answers. */
export function useBody() {
  return useFlat() ? ui.beside : undefined;
}

/** How high the stage may grow on a laptop, and how high the one of a story always is. */
const heights = { low: 252, usual: 300, high: 348 } as const;
const STORY = 224;

/**
 * A small stage: a character at home, and beside it what it says. The picture takes all the room
 * that the answers leave. On a phone it reaches the edges and goes on behind the progress bar.
 */
export function Scene({
  id,
  places,
  reduced,
  lit = true,
  held = false,
  size = 'usual',
  narrow = false,
  head,
  figure,
  children,
}: {
  /** Whose home it is. */
  id: MascotId;
  /** Other places, for a story that goes on somewhere else. It gets the size of a room on a phone. */
  places?: (room: object) => ReactNode;
  reduced?: boolean;
  /** The light is low while the learner thinks. It goes up when the answer is right. */
  lit?: boolean;
  /** The answer is in: on a phone the stage keeps its height, as long as there is room for it. */
  held?: boolean;
  size?: keyof typeof heights;
  /** There is much to read, so on a phone the character makes room for it. */
  narrow?: boolean;
  head: ReactNode;
  figure?: ReactNode;
  children: ReactNode;
}) {
  const wide = useWide();
  const flat = useFlat();
  const room = useRoom();
  const night = useTheme().theme === 'dark';
  const { height: page } = useWindowDimensions();
  const [last, setLast] = useState<{ height: number; page: number }>();
  // When the keyboard goes away, there is room for a higher stage than the one above it.
  const kept = held && !wide && !flat && last?.page === page ? last.height : undefined;
  return (
    <>
      {wide ? head : null}
      <View
        testID="stage"
        onLayout={held ? undefined : (e) => setLast({ height: e.nativeEvent.layout.height, page })}
        style={[
          ui.scene,
          wide && [ui.framed, { maxHeight: room === 'tight' ? 128 : heights[size] }],
          kept !== undefined && [ui.held, { flexBasis: kept }],
          flat && ui.flat,
        ]}
      >
        {places ? (
          places(ui.room)
        ) : (
          <View style={wide ? StyleSheet.absoluteFill : ui.room}>
            <Place id={id} moving={reduced === false} wide={wide} />
          </View>
        )}
        <View
          pointerEvents="none"
          style={[ui.veil, motion.dim, night && ui.nightVeil, lit && ui.lit]}
        />
        <View pointerEvents="none" style={ui.shade} />
        {wide ? null : head}
        <View
          style={[
            ui.stage,
            wide && ui.wideStage,
            wide && size === 'high' && { minHeight: STORY },
            (narrow || room !== 'full') && ui.lowStage,
            room === 'tight' && ui.tightStage,
          ]}
        >
          {figure ? (
            <>
              <View style={[ui.cell, narrow && ui.narrowCell, wide && ui.wideCell]}>
                <View style={[ui.figure, wide && ui.wideFigure]}>{figure}</View>
              </View>
              <View style={ui.side}>{children}</View>
            </>
          ) : (
            children
          )}
        </View>
      </View>
    </>
  );
}

/** Somebody in the middle of the stage who has nothing to say. */
export const Alone = ({ children }: { children: ReactNode }) => (
  <View style={ui.middle}>
    <View style={ui.alone}>
      <View style={StyleSheet.absoluteFill}>{children}</View>
    </View>
  </View>
);

/** Those who talk stand on both sides of what one hears. */
export function Between({ sides, children }: { sides: ReactNode; children: ReactNode }) {
  const wide = useWide();
  return (
    <View style={ui.between}>
      <View style={[ui.sides, wide && ui.wideSides]}>{sides}</View>
      <View style={[ui.center, wide && ui.wideCenter]}>{children}</View>
    </View>
  );
}

/** A picture of a comic: the words hang over those who say them. */
export function Frame({
  people,
  crowd,
  beside,
  children,
}: {
  people: ReactNode;
  /** Three of them take the whole width. */
  crowd: boolean;
  /** Two of them stand at the edges, for their words need the middle down to the floor. */
  beside?: boolean;
  children: ReactNode;
}) {
  const wide = useWide();
  if (beside)
    return (
      <View style={ui.between}>
        <View style={[ui.sides, ui.wideSides]}>{people}</View>
        <View style={[ui.words, ui.wideWords, ui.middleWords]}>{children}</View>
      </View>
    );
  return (
    <View style={ui.frame}>
      <View style={[ui.words, wide && ui.wideWords, wide && !crowd && ui.closeWords]}>
        {children}
      </View>
      <View style={ui.ground}>
        <View style={ui.people}>{people}</View>
      </View>
    </View>
  );
}

/**
 * Under the stage: the question and the answers, near the thumb. When the content changes, the
 * sheet grows to its new height, and the stage above it gives way.
 */
export function Sheet({
  content,
  dense,
  children,
}: {
  content?: unknown;
  /** Every pixel counts. */
  dense?: boolean;
  children: ReactNode;
}) {
  const wide = useWide();
  const tight = useRoom() === 'tight';
  const flat = useFlat();
  const box = useRef<View>(null);
  useGrowth(box, content);
  return (
    <View
      ref={box}
      style={[
        ui.sheet,
        dense && ui.denseSheet,
        wide && ui.wideSheet,
        wide && (tight || dense) && ui.tightSheet,
        flat && ui.flatSheet,
      ]}
    >
      {children}
    </View>
  );
}

const ui = StyleSheet.create({
  beside: web({
    display: 'grid',
    gridTemplateColumns: '43% 57%',
    gridTemplateRows: 'minmax(0, 1fr) auto',
  }),
  flat: web({ gridRow: '1 / span 2', gridColumn: '1' }),
  flatSheet: { marginTop: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 },
  // The sheet under it gets a crumb of the spare room, and all of it while the stage is held.
  scene: { flexGrow: 10000, flexShrink: 0, overflow: 'hidden' },
  held: {
    flexGrow: 0,
    flexShrink: 1000,
    minHeight: 200,
    // The text of a recording opens after the answer and may need more.
    ...web({ minHeight: 'min-content' }),
  },
  framed: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    // On a high window the exercise stands in the middle, between the head and the foot.
    marginTop: 'auto',
    borderRadius: 28,
  },
  // A square that stands on the floor of the stage, a little wider than it.
  room: {
    position: 'absolute',
    left: '-6%',
    right: '-6%',
    bottom: 0,
    marginBottom: '-7%',
    aspectRatio: 1,
    minHeight: '116%',
  },
  veil: { ...StyleSheet.absoluteFillObject, backgroundColor: c.page, opacity: 0.32 },
  nightVeil: { opacity: 0.44 },
  lit: { opacity: 0 },
  // The progress bar stands on quiet ground, and nothing is cut off sharply at the upper edge.
  shade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 96,
    opacity: 0.72,
    ...web({ backgroundImage: 'linear-gradient(var(--page), transparent)' }),
  },
  stage: { flexGrow: 1, flexDirection: 'row', minHeight: 176, paddingBottom: 28 },
  wideStage: { minHeight: 160, paddingBottom: 10, paddingHorizontal: 24 },
  lowStage: { minHeight: 128 },
  tightStage: { minHeight: 118 },
  cell: { width: 142 },
  narrowCell: { width: 108 },
  wideCell: { width: 236 },
  // Wider than its cell: the drawings have air on both sides.
  figure: { position: 'absolute', top: 4, bottom: 0, left: -24, right: -26 },
  wideFigure: { top: 10, left: -44, right: -44 },
  middle: { flex: 1, flexDirection: 'row', justifyContent: 'center', paddingHorizontal: 8 },
  alone: { flex: 1, maxWidth: 340 },
  between: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  // On a phone they stand at the edges, for the drawings have air on both sides.
  sides: { position: 'absolute', top: 4, bottom: 0, left: -54, right: -54 },
  wideSides: { top: 10, left: 0, right: 0 },
  // Below the faces.
  center: { zIndex: 1, paddingTop: 48 },
  wideCenter: { paddingTop: 12 },
  frame: { flex: 1 },
  words: { gap: 11, paddingHorizontal: 16, paddingTop: 8, zIndex: 1 },
  wideWords: { gap: 10, paddingHorizontal: 0, paddingTop: 12 },
  // Two stand near the middle of a wide stage, and their words stay over them.
  closeWords: { width: '100%', maxWidth: 580, alignSelf: 'center' },
  middleWords: { width: '100%', maxWidth: 420, paddingBottom: 12 },
  // At least the heads and the shoulders. With more room they are seen whole.
  ground: { flexGrow: 1, minHeight: 100 },
  people: { position: 'absolute', top: 2, left: 0, right: 0, height: '100%', minHeight: 176 },
  // A little lower than the middle, so that the sentence is near the answers.
  side: { flex: 1, justifyContent: 'center', paddingRight: 16, paddingTop: 12, zIndex: 1 },
  sheet: {
    marginTop: -24,
    paddingTop: 20,
    flexGrow: 1,
    flexShrink: 1,
    minHeight: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: c.page,
  },
  denseSheet: { paddingTop: 14 },
  // As wide as the stage, with air above the line of the foot.
  wideSheet: {
    width: '100%',
    maxWidth: 760,
    flexGrow: 0,
    alignSelf: 'center',
    marginTop: 0,
    paddingTop: 20,
    paddingBottom: 28,
    backgroundColor: 'transparent',
  },
  tightSheet: { paddingTop: 12, paddingBottom: 12 },
});
