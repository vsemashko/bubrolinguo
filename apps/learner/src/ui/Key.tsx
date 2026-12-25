import React, { type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { motion } from './motion';
import { c, displaySmall } from './paint';
import { Text } from './Text';

export type Glyph = React.ComponentProps<typeof Ionicons>['name'];

const tones = {
  plain: { body: c.card, line: c.edge, lip: c.lip, ink: c.ink },
  chosen: { body: c.soundSoft, line: c.sound, lip: c.sound, ink: c.soundText },
  right: { body: c.right, line: c.rightLine, lip: c.rightLine, ink: c.rightInk },
  wrong: { body: c.wrong, line: c.wrongLine, lip: c.wrongLine, ink: c.wrongInk },
  main: { body: c.main, line: c.main, lip: c.mainLip, ink: c.mainInk },
  /** The way on after a mistake. */
  warm: { body: c.wrongInk, line: c.wrongInk, lip: c.wrongLip, ink: c.wrong },
  sound: { body: c.sound, line: c.sound, lip: c.soundLip, ink: c.soundInk },
  gold: { body: c.gold, line: c.gold, lip: c.goldLip, ink: c.goldInk },
  /** Not yet: it has no side, so nobody tries to press it. */
  off: { body: c.soft, line: c.soft, lip: 'transparent', ink: c.muted },
} as const;
export type Tone = keyof typeof tones;
export const toneInk = (tone: Tone) => tones[tone].ink;
export const toneLine = (tone: Tone) => tones[tone].line;

/** A key with a body. It stands on a lip, and a press pushes it down. */
export function Key({
  tone = 'plain',
  lip = 4,
  round = 16,
  style,
  children,
  ...props
}: Omit<PressableProps, 'style' | 'children'> & {
  tone?: Tone;
  lip?: number;
  round?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  const { body, line, lip: side } = tones[tone];
  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      {...({ delayPressIn: 0 } as object)}
      style={({ pressed }) => [
        ui.key,
        motion.key,
        {
          borderRadius: round,
          backgroundColor: body,
          borderColor: line,
          marginBottom: lip,
          boxShadow: `0 ${pressed ? 0 : lip}px 0 ${side}`,
          transform: [{ translateY: pressed ? lip : 0 }],
        },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

/** The one button that leads on. */
export function MainKey({
  children,
  tone = 'main',
  disabled = false,
  onPress,
  style,
}: {
  children: ReactNode;
  tone?: Tone;
  disabled?: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const shown = disabled ? 'off' : tone;
  return (
    <Key tone={shown} disabled={disabled} onPress={onPress} style={[ui.main, style]}>
      <Text style={[ui.label, { color: toneInk(shown) }]}>{children}</Text>
    </Key>
  );
}

/** A quiet action beside the exercise: a hint, "I can't listen now". */
export function Pill({
  icon,
  label,
  onPress,
  disabled,
  color = c.muted,
  stacked,
  bare,
  style,
}: {
  icon?: Glyph;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  /** The word stands under its sign, so that four of them fit side by side on a phone. */
  stacked?: boolean;
  /** Only the sign, where there is no room for the word. */
  bare?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        ui.pill,
        stacked && ui.stacked,
        bare && ui.bare,
        motion.key,
        pressed && { backgroundColor: c.soft, transform: [{ scale: 0.96 }] },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      {icon ? (
        <Ionicons
          accessible={false}
          name={icon}
          size={bare ? 26 : stacked ? 23 : 20}
          color={color}
        />
      ) : null}
      {bare ? null : <Text style={[ui.quiet, stacked && ui.caption, { color }]}>{label}</Text>}
    </Pressable>
  );
}

const ui = StyleSheet.create({
  key: { borderWidth: 2 },
  main: {
    minHeight: 54,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 18, lineHeight: 24, ...displaySmall, textAlign: 'center' },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    minHeight: 44,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  stacked: { flexDirection: 'column', gap: 2, minHeight: 52, paddingHorizontal: 8 },
  bare: { minWidth: 46, paddingHorizontal: 0 },
  quiet: { fontSize: 15, lineHeight: 20, fontWeight: '700', flexShrink: 1 },
  caption: { fontSize: 14, lineHeight: 17, textAlign: 'center' },
});
