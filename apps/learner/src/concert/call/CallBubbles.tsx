import React, { useLayoutEffect, useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { gentle, motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { COLUMN } from './call-frame';
import { night, onClick, polish } from './call-parts';
import type { Bubble } from './call-steps';
import { Following } from '../Following';
import { HOLD } from './useCall';

const GAP = 8;

/** A new bubble comes from below and pushes the older ones up. */
function useLift(newest: number, moving: boolean) {
  const stack = useRef<View>(null);
  const before = useRef(newest);
  // Before the first paint, so the older lines never jump.
  useLayoutEffect(() => {
    const added = newest > before.current;
    before.current = newest;
    const box = stack.current as unknown as HTMLElement | null;
    const row = box?.lastElementChild as HTMLElement | null;
    if (!added || !moving || !box?.animate || !row) return;
    const below = `translateY(${row.offsetHeight + GAP}px)`;
    box.animate([{ transform: below }, { transform: 'none' }], { duration: 340, easing: gentle });
  }, [newest, moving]);
  return stack;
}

/**
 * The learner's words. They appear as they are spoken. Until they go off, a tap takes them back, and
 * a fuse shows how long.
 */
function Mine({
  text,
  hint,
  short,
  onRetype,
}: {
  text: string;
  hint?: string;
  short: boolean;
  /** Nothing while the learner is still speaking. */
  onRetype?: () => void;
}) {
  // A whole speech would cover the face. All of it is in the review.
  const words = (
    <Text
      {...polish}
      selectable={!hint}
      numberOfLines={6}
      style={[ui.text, short && ui.small, ui.own]}
    >
      {text}
    </Text>
  );
  if (!hint) return <View style={[ui.bubble, ui.mine]}>{words}</View>;
  return (
    <Pressable
      accessibilityRole={onRetype && 'button'}
      accessibilityLabel={text + ' · ' + hint}
      disabled={!onRetype}
      onPress={onRetype}
      style={[ui.bubble, ui.mine, ui.pending]}
    >
      {words}
      <View style={ui.change}>
        <Ionicons name={onRetype ? 'pencil' : 'mic'} size={14} color={c.mainInk} />
        <Text style={ui.hint}>{hint}</Text>
      </View>
      {onRetype ? (
        <View style={[ui.fuse, motion.burn, web({ animationDuration: HOLD + 'ms' })]} />
      ) : null}
    </Pressable>
  );
}

/** The subtitles: what was said last, and above it the lines before. */
export function CallBubbles({
  lines,
  live,
  pending,
  reading,
  reached,
  hint,
  repeat,
  onRepeat,
  onRetype,
  moving,
  short,
  drop,
  children,
}: {
  lines: Bubble[];
  /** The last line is what the learner says now. */
  live: boolean;
  /** They have finished, and it can still be changed. */
  pending: boolean;
  /** The last line of the character is read aloud, or it will be in a moment. */
  reading: boolean;
  reached: () => number | undefined;
  /** Stands under the words of the learner. */
  hint: string;
  /** The name of the loudspeaker. */
  repeat: string;
  onRepeat: (text: string) => void;
  onRetype: () => void;
  moving: boolean;
  /** There is little room, so the letters are smaller. */
  short: boolean;
  /** How far down they go when the keys have left. */
  drop: number;
  /** Makes the words of a line open their translation, and lights up those that have been said. */
  children: (text: string, upTo?: number) => ReactNode;
}) {
  const newest = lines.at(-1)?.id ?? -1;
  const stack = useLift(newest, moving);
  const spoken = lines.findLast((l) => l.actor)?.id ?? 0;
  return (
    <View
      ref={stack}
      role="log"
      style={[ui.stack, short && ui.clipped, web({ translate: `0 ${drop}px` })]}
    >
      {lines.map(({ id, actor, text, gone }) => {
        // The line that waits for an answer stays bright. What came before it steps back.
        const last = id === spoken;
        return (
          <View key={id} aria-hidden={gone} style={[ui.row, !actor && ui.right, gone && ui.gone]}>
            {actor ? (
              <View style={[ui.bubble, ui.dims, ui.theirs, last ? ui.last : ui.past]}>
                <Text
                  {...polish}
                  style={[ui.text, short && ui.small, ui.dims, !last && { color: c.bright }]}
                >
                  <Following reached={reached} talking={reading && last}>
                    {(upTo) => children(text, upTo)}
                  </Following>
                </Text>
                {last ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={repeat}
                    hitSlop={8}
                    onPress={onClick(() => onRepeat(text))}
                    style={({ pressed }) => [ui.speaker, pressed && ui.pressed]}
                  >
                    <Ionicons name="volume-high" size={21} color={c.soundInk} />
                  </Pressable>
                ) : null}
              </View>
            ) : (
              <Mine
                {...{ text, short }}
                hint={live && id === newest ? hint : undefined}
                onRetype={pending ? onRetype : undefined}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

const ui = StyleSheet.create({
  stack: {
    gap: GAP,
    width: '100%',
    maxWidth: COLUMN,
    alignSelf: 'center',
    paddingHorizontal: 16,
    // In front of the shadow that the keys cast upwards.
    zIndex: 1,
    pointerEvents: 'box-none',
    ...web({ transition: `translate 400ms ${gentle}` }),
  },
  // On a low screen the first rows give way instead of the name and the keys. The loudspeaker of a
  // bubble with one row is higher than the bubble.
  clipped: {
    flexShrink: 1,
    minHeight: 0,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    paddingTop: 10,
    marginTop: -10,
  },
  row: { flexDirection: 'row', ...web({ transition: 'opacity 340ms' }) },
  right: { justifyContent: 'flex-end' },
  // It fades where it was: above the others.
  gone: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: '100%',
    marginBottom: GAP,
    opacity: 0,
  },
  bubble: { maxWidth: '92%', borderRadius: 22, paddingVertical: 11, paddingHorizontal: 17 },
  dims: web({ transitionProperty: 'background-color, color', transitionDuration: '320ms' }),
  theirs: { borderBottomLeftRadius: 7 },
  // The outline is for the dark theme, where the bubble is as dark as the shadow behind it.
  last: { backgroundColor: c.card, boxShadow: `0 0 0 1.5px ${c.outline}`, paddingRight: 28 },
  past: { backgroundColor: night(0.74) },
  mine: { borderBottomRightRadius: 7, backgroundColor: c.main },
  pending: { overflow: 'hidden', paddingBottom: 14 },
  text: { fontSize: 18, lineHeight: 26, fontWeight: '700' },
  small: { fontSize: 16, lineHeight: 23 },
  own: { color: c.mainInk },
  // Hangs on the edge of the bubble.
  speaker: {
    position: 'absolute',
    right: -20,
    bottom: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 3,
    borderColor: c.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.sound,
  },
  pressed: { transform: [{ scale: 0.92 }] },
  change: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 },
  hint: { fontSize: 15, lineHeight: 20, fontWeight: '600', color: c.mainInk },
  fuse: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
    opacity: 0.7,
    backgroundColor: c.mainInk,
  },
});
