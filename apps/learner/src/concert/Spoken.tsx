import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Mascot, Performer } from '../mascots/Mascot';
import { cast } from '../mascots/cast';
import { Bubble, Said } from '../ui/Bubble';
import { motion } from '../ui/motion';
import { c } from '../ui/paint';
import { Following } from './Following';
import { actors, type Line } from './schema';
import { nameOf } from './speaker';
import { isActor } from './tale';

/**
 * One line of a talk beside the face of who says it. A tap plays it, a tap on a word translates.
 * What the narrator says has no face and no bubble.
 */
export function Spoken({
  line: [who, text],
  reduced,
  talking = false,
  reached,
  fresh = false,
  whole = false,
  small = false,
  onPlay,
  children,
}: {
  line: Line;
  reduced?: boolean;
  /** The line is being read aloud. */
  talking?: boolean;
  reached: () => number | undefined;
  /** It has just been said. */
  fresh?: boolean;
  /** There is a question about it, so its words do not wait for the voice. */
  whole?: boolean;
  /** Many lines have to share a phone with the answers. */
  small?: boolean;
  onPlay: () => void;
  /** The text, with the part that has been read already. */
  children: (upTo?: number) => ReactNode;
}) {
  const id = isActor(who) && actors[who];
  const size = small ? 58 : 76;
  const words = (
    <Said length={small ? 200 : Math.max(100, text.length)}>
      <Ionicons
        accessible={false}
        name={talking ? 'volume-high' : 'volume-medium'}
        size={19}
        color={c.sound}
      />{' '}
      <Following talking={talking && !whole} {...{ reached, children }} />
    </Said>
  );
  return (
    <Pressable
      style={[ui.row, fresh && motion.appear]}
      accessibilityRole="button"
      accessibilityLabel={nameOf(who) + ' · ' + text}
      onPress={onPlay}
    >
      {id ? (
        <>
          <View style={[ui.face, small && ui.smallFace, { backgroundColor: cast[id].color }]}>
            {talking ? (
              <Performer presenter={{ id, reduced }} size={size} talking />
            ) : (
              <Mascot presenter={{ id, reduced: true }} size={size} reaction="welcome" />
            )}
          </View>
          <Bubble style={[ui.bubble, small && ui.smallBubble]}>{words}</Bubble>
        </>
      ) : (
        <View style={ui.told}>{words}</View>
      )}
    </Pressable>
  );
}

const ui = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  // The head and the shoulders of the figure.
  face: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', overflow: 'hidden' },
  smallFace: { width: 42, height: 42 },
  bubble: { flexShrink: 1, paddingVertical: 10 },
  smallBubble: { paddingVertical: 6 },
  told: { flexShrink: 1, paddingHorizontal: 4 },
});
