import React, { type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type ViewStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { Glyph } from '../../ui/Key';
import { after, motion, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { release } from '../keys';

/** A screen reader reads these texts with a Polish voice. */
export const polish = { lang: 'pl', accessibilityLanguage: 'pl' } as object;

/** After a click with the mouse Enter belongs to the call again. A keyboard keeps its place. */
export const onClick = (act: () => void) => (e: GestureResponderEvent) => {
  if ((e.nativeEvent as { detail?: number }).detail) release();
  act();
};

export const night = (alpha: number) => `rgba(10,38,29,${alpha})`;
/** The shadows on the picture. They run out softly, so nobody sees where they end. */
const shades = {
  top: `linear-gradient(to bottom, ${night(0.6)}, ${night(0.5)} 22%, ${night(0.3)} 48%, ${night(0.1)} 76%, ${night(0)})`,
  bottom: `linear-gradient(to bottom, ${night(0)}, ${night(0.14)} 45px, ${night(0.5)} 110px, ${night(0.78)} 170px, ${night(0.9)} 240px, ${night(0.96)})`,
  side: `linear-gradient(to left, ${night(0.88)} 40%, ${night(0.7)} 55%, ${night(0)} 78%)`,
  // Thin where the portrait is, so every home shows its own colour while it rings.
  all: `linear-gradient(to bottom, ${night(0.72)}, ${night(0.64)} 24%, ${night(0.46)} 50%, ${night(0.88)} 82%)`,
};
/** Darkens a part of the picture, so that white text can be read on it. Without text it can go. */
export function Shade({ part, gone }: { part: keyof typeof shades; gone?: boolean }) {
  const image = shades[part];
  return (
    <View
      style={[
        ui.shade,
        ui[part],
        gone && ui.gone,
        Platform.select({
          web: { backgroundImage: image },
          default: { experimental_backgroundImage: image },
        }) as ViewStyle,
      ]}
    />
  );
}

/** Where the rings are when nothing moves. */
const standing = [
  { opacity: 0 },
  { opacity: 0.22, transform: [{ scale: 1.25 }] },
  { opacity: 0.12, transform: [{ scale: 1.5 }] },
];
/** Rings that go out from a portrait. Without motion two of them just stand around it. */
export function Rings({ size, color = c.bright }: { size: number; color?: string }) {
  const ring = { width: size, height: size, borderRadius: size / 2, backgroundColor: color };
  return standing.map((still, i) => (
    <View key={i} aria-hidden style={[ui.ring, ring, still, motion.spread, after(-i, 1000)]} />
  ));
}

/** How high each bar goes. Uneven, like speech. */
const loud = [0.5, 0.85, 0.65, 1, 0.55];
/** Sound waves of an open microphone. */
export function Waves({ height }: { height: number }) {
  return (
    <View aria-hidden style={[ui.waves, { height, gap: height / 9 }]}>
      {loud.map((part, i) => {
        const bar = { width: height / 8, height: height * part, borderRadius: height / 16 };
        return <View key={i} style={[ui.bar, bar, motion.wave, after(-i, 130)]} />;
      })}
    </View>
  );
}

/** The icon font has only the dial pad of a phone, and in a call that means numbers. */
function Keyboard({ color }: { color: string }) {
  const key = { height: 2, borderRadius: 1, backgroundColor: color };
  return (
    <View style={[ui.keyboard, { borderColor: color }]}>
      {[0, 1].map((row) => (
        <View key={row} style={ui.letters}>
          {[0, 1, 2, 3, 4].map((i) => (
            <View key={i} style={[key, { width: 2 }]} />
          ))}
        </View>
      ))}
      <View style={[key, { width: 10 }]} />
    </View>
  );
}

const tones = {
  glass: { body: 'rgba(255,255,255,0.2)', lip: 'rgba(0,0,0,0.3)', ink: c.bright },
  dark: { body: night(0.74), lip: night(0.9), ink: c.bright },
  bright: { body: c.bright, lip: c.brightLip, ink: c.brightInk },
  live: { body: c.live, lip: c.liveLip, ink: c.liveInk },
  hang: { body: c.hang, lip: c.hangLip, ink: c.bright },
  gold: { body: c.gold, lip: c.goldLip, ink: c.goldInk },
};
type Tone = keyof typeof tones;

/** A round key of the call. Its name stands under it or is only read aloud. */
export function Round({
  icon,
  label,
  caption,
  tone = 'glass',
  size = 56,
  turned,
  checked,
  disabled,
  onPress,
  children,
}: {
  icon: Glyph | 'keyboard';
  label: string;
  /** The text under the key. */
  caption?: string;
  tone?: Tone;
  size?: number;
  /** The receiver is put down. */
  turned?: boolean;
  /** Makes it a switch. */
  checked?: boolean;
  disabled?: boolean;
  onPress: () => void;
  /** What moves behind the key. */
  children?: ReactNode;
}) {
  const { body, lip: side, ink } = tones[tone];
  const lip = Math.round(size / 14);
  return (
    <Pressable
      accessibilityRole={checked === undefined ? 'button' : 'switch'}
      accessibilityLabel={label}
      aria-checked={checked}
      disabled={disabled}
      onPress={onClick(onPress)}
      style={[ui.round, disabled && ui.off]}
    >
      {({ pressed }) => (
        <>
          <View style={[ui.center, { marginBottom: lip }]}>
            {children}
            <View
              style={[
                ui.center,
                motion.key,
                { width: size, height: size, borderRadius: size, backgroundColor: body },
                {
                  boxShadow: `0 ${pressed ? 0 : lip}px 0 ${side}`,
                  transform: [{ translateY: pressed ? lip : 0 }],
                },
              ]}
            >
              {icon === 'keyboard' ? (
                <Keyboard color={ink} />
              ) : (
                <Ionicons
                  name={icon}
                  size={size * 0.46}
                  color={ink}
                  style={turned && { transform: [{ rotate: '135deg' }] }}
                />
              )}
            </View>
          </View>
          {caption ? <Text style={ui.caption}>{caption}</Text> : null}
        </>
      )}
    </Pressable>
  );
}

/** A quiet action on the picture. */
export function Chip({
  icon,
  label,
  name = label,
  tone = 'glass',
  disabled,
  onPress,
}: {
  icon: Glyph;
  label: string;
  /** What a screen reader says, when that is more. */
  name?: string;
  tone?: Tone;
  disabled?: boolean;
  onPress: () => void;
}) {
  const { body, ink } = tones[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      disabled={disabled}
      onPress={onClick(onPress)}
      style={({ pressed }) => [
        ui.chip,
        motion.key,
        { backgroundColor: body, transform: [{ scale: pressed ? 0.95 : 1 }] },
        disabled && ui.off,
      ]}
    >
      <Ionicons name={icon} size={21} color={ink} />
      <Text style={[ui.label, { color: ink }]}>{label}</Text>
    </Pressable>
  );
}

const ui = StyleSheet.create({
  shade: {
    position: 'absolute',
    left: 0,
    right: 0,
    pointerEvents: 'none',
    ...web({ transition: 'opacity 400ms' }),
  },
  gone: { opacity: 0 },
  top: { top: 0, height: 210 },
  // It begins above its parent, whose text needs the full shadow, and is wider than any parent.
  bottom: { top: -170, bottom: 0, left: '-100%', right: '-100%' },
  side: { top: 0, bottom: 0 },
  all: { top: 0, bottom: 0 },
  ring: { position: 'absolute', pointerEvents: 'none' },
  bar: { backgroundColor: c.bright },
  waves: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  keyboard: { gap: 2, padding: 2, borderWidth: 2, borderRadius: 5, alignItems: 'center' },
  letters: { flexDirection: 'row', gap: 2, marginHorizontal: 1 },
  round: { alignItems: 'center', gap: 6, minWidth: 44, borderRadius: 18 },
  center: { alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
  caption: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: c.bright,
    textAlign: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: 23,
    // In front of the shadow that the keys cast upwards.
    zIndex: 1,
  },
  label: { fontSize: 15, lineHeight: 20, fontWeight: '800' },
});
