import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { c } from './paint';
import { Text } from './Text';
import { useRoom, useWide } from './Theme';

/** Over the head of somebody who stands on this side. */
type Hangs = 'over-left' | 'over-middle' | 'over-right';
/** What a character says. The tail points at the one who speaks. */
export function Bubble({
  children,
  tail = 'left',
  style,
}: {
  children: ReactNode;
  tail?: 'left' | 'right' | 'none' | Hangs;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[ui.bubble, style]}>
      {tail === 'none' ? null : <View style={[ui.tail, tails[tail]]} />}
      {children}
    </View>
  );
}

/** Long sentences are set smaller, so that the bubble stays a bubble. */
export function Said({ length, children }: { length: number; children: ReactNode }) {
  const wide = useWide();
  const low = useRoom() !== 'full' && !wide;
  const [medium, long] = low ? [60, 110] : [95, 170];
  return (
    <Text
      style={[ui.text, wide && ui.large, length > long ? ui.long : length > medium && ui.medium]}
    >
      {children}
    </Text>
  );
}

/** In front of a sentence that can be heard. A tap on the bubble plays it. */
export const Loud = ({ on }: { on: boolean }) => (
  <Ionicons
    accessible={false}
    name={on ? 'volume-high' : 'volume-medium'}
    size={24}
    color={c.sound}
  />
);

const ui = StyleSheet.create({
  bubble: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingVertical: 13,
    paddingHorizontal: 16,
    gap: 8,
    borderRadius: 20,
    backgroundColor: c.card,
    boxShadow: '0 3px 0 rgba(16,32,24,0.12), 0 8px 24px rgba(16,32,24,0.08)',
  },
  tail: {
    position: 'absolute',
    top: '50%',
    width: 18,
    height: 18,
    marginTop: -9,
    borderRadius: 4,
    backgroundColor: c.card,
    transform: [{ rotate: '45deg' }],
  },
  left: { left: -7 },
  right: { right: -7 },
  overLeft: { top: 'auto', bottom: -7, left: 34 },
  overMiddle: { top: 'auto', bottom: -7, left: '50%', marginLeft: -9 },
  overRight: { top: 'auto', bottom: -7, right: 34 },
  text: { fontSize: 20, lineHeight: 30, fontWeight: '500' },
  // On a laptop the sentence must not be drowned out by the title.
  large: { fontSize: 23, lineHeight: 34 },
  medium: { fontSize: 18, lineHeight: 28 },
  long: { fontSize: 16, lineHeight: 25 },
});

const tails = {
  left: ui.left,
  right: ui.right,
  'over-left': ui.overLeft,
  'over-middle': ui.overMiddle,
  'over-right': ui.overRight,
};
