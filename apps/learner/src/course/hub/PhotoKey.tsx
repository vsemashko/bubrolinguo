import React, { type ComponentProps, type ReactNode, type Ref } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { motion, web } from '../../ui/motion';
import { c, displaySmall } from '../../ui/paint';
import { Text } from '../../ui/Text';

const LIP = 5;

/** A picture that is a key: it gives way under the finger. Its name stands under it, or beside it. */
export function PhotoKey({
  picture,
  frame,
  frameStyle,
  corner,
  part = 0,
  ratio = 4 / 3,
  flat,
  beside,
  children,
  style,
  ...props
}: Omit<ComponentProps<typeof Pressable>, 'children' | 'style'> & {
  picture: ReactNode;
  frame?: Ref<View>;
  /** Of the picture together with its side and its sign. */
  frameStyle?: StyleProp<ViewStyle>;
  /** A sign on the edge of the picture. */
  corner?: ReactNode;
  /** From 0 to 1. So much of the side of the key is gold. */
  part?: number;
  /** How wide the picture is for its height. */
  ratio?: number;
  /** It lies on the page and has no side: not yet a word one knows, or nothing to press. */
  flat?: boolean;
  /** The words have as much room as the picture. */
  beside?: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      {...({ delayPressIn: 0 } as object)}
      style={[ui.key, beside && ui.row, style]}
    >
      {({ pressed }) => (
        <>
          <View style={[beside && ui.half, frameStyle]}>
            {flat ? null : (
              <View style={ui.side}>
                <View style={[ui.gold, { width: `${100 * part}%` }]} />
              </View>
            )}
            <View style={[motion.key, pressed && !flat && { transform: [{ translateY: LIP }] }]}>
              <View ref={frame} style={[ui.frame, { aspectRatio: ratio }]}>
                {picture}
              </View>
              {corner}
            </View>
          </View>
          <View style={[ui.text, beside && [ui.half, ui.besideText]]}>{children}</View>
        </>
      )}
    </Pressable>
  );
}

/** The first line under the picture, and the quieter ones after it. */
export const Name = ({
  color = c.ink,
  large,
  children,
}: {
  color?: string;
  large?: boolean;
  children: ReactNode;
}) => <Text style={[ui.name, large && ui.large, { color }]}>{children}</Text>;
export const Note = ({ lines, children }: { lines?: number; children: ReactNode }) => (
  <Text numberOfLines={lines} style={ui.note}>
    {children}
  </Text>
);

/** How many things wait, or a sign. It hangs over the corner of a picture. */
export const Badge = ({
  tone,
  left,
  children,
}: {
  tone: 'warm' | 'gold';
  left?: boolean;
  children: ReactNode;
}) => (
  <View
    style={[
      ui.badge,
      left ? { left: -5 } : { right: -5 },
      { backgroundColor: tone === 'warm' ? c.wrongInk : c.gold },
    ]}
  >
    {typeof children === 'number' ? (
      <Text style={[ui.count, { color: tone === 'warm' ? c.wrong : c.goldInk }]}>
        {children > 99 ? '99+' : children}
      </Text>
    ) : (
      children
    )}
  </View>
);

const ui = StyleSheet.create({
  // The ring of the keyboard goes around the picture and its words.
  key: { borderRadius: 20 },
  // When the longest word and a legible thumbnail cannot share a row, put the words below.
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, ...web({ flexWrap: 'wrap' }) },
  half: { flex: 1, ...web({ minWidth: 'min(136px, 100%)' }) },
  frame: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: c.soft,
    // The shapes of a living picture come and go. A press on a shape that is gone would be lost.
    pointerEvents: 'none',
  },
  // Under the picture lies a second shape of the same size. One sees only its lower edge.
  side: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    bottom: -LIP,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    backgroundColor: c.lip,
  },
  gold: { height: '100%', backgroundColor: c.goldLip },
  text: { paddingTop: LIP + 6, paddingHorizontal: 3, gap: 1 },
  besideText: {
    paddingTop: 0,
    paddingHorizontal: 0,
    ...web({ minWidth: 'min-content', maxWidth: '100%' }),
  },
  name: {
    fontSize: 17,
    lineHeight: 22,
    ...displaySmall,
    flexShrink: 1,
    ...web({ minWidth: 0, overflowWrap: 'anywhere' }),
  },
  large: { fontSize: 20, lineHeight: 26, ...web({ overflowWrap: 'break-word' }) },
  // Two lines are about equally long, so no word stands alone in the second one.
  note: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600',
    color: c.muted,
    ...web({ textWrap: 'balance' }),
  },
  badge: {
    position: 'absolute',
    top: -7,
    minWidth: 31,
    height: 31,
    paddingHorizontal: 6,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: c.page,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  count: { fontSize: 14, lineHeight: 18, fontWeight: '800' },
});
