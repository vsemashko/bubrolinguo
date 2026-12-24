import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { release } from './keys';
import type { Lang, LessonKind } from './schema';

export type Glyph = React.ComponentProps<typeof Ionicons>['name'];
export const icons: Record<LessonKind, Glyph> = {
  mixed: 'star',
  story: 'book',
  advanced: 'newspaper',
  grammar: 'text',
  radio: 'headset',
  speaking: 'mic',
  sounds: 'ear',
  words: 'layers',
  adventure: 'compass',
  voiceAdventure: 'navigate',
  review: 'refresh',
  roleplay: 'chatbubbles',
  call: 'videocam',
  guided: 'call',
  writing: 'pencil',
  listen: 'headset',
  challenge: 'flash',
};
export const green = '#246e51',
  ink = '#244437',
  muted = '#597066',
  line = '#dce6de',
  pale = '#e8f5ed',
  gold = '#ffd77d';
export function Tap({
  onPress,
  label,
  icon,
  selected,
  disabled,
  style,
}: {
  onPress: () => void;
  label: string;
  icon?: Glyph;
  selected?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.tap,
        selected && { backgroundColor: pale },
        style,
        (pressed || disabled) && { opacity: 0.6 },
      ]}
    >
      {icon && <Ionicons name={icon} size={19} color={green} />}
      <Text style={s.link}>{label}</Text>
    </Pressable>
  );
}
export function Close({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={s.close}
    >
      <Ionicons name="close" size={27} color={muted} />
    </Pressable>
  );
}
export function Meter({ value, total, label }: { value: number; total: number; label: string }) {
  return (
    <View
      style={s.track}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: total, now: value }}
    >
      <View
        style={{
          backgroundColor: '#53ac7d',
          height: '100%',
          borderRadius: 9,
          width: `${(value / total) * 100}%`,
        }}
      />
    </View>
  );
}
/** Close, sound switch and progress above every lesson. */
export function LessonHead({
  lang,
  onExit,
  sounds,
  value,
  total,
  label,
  seconds,
}: {
  lang: Lang;
  onExit: () => void;
  sounds: { enabled: boolean; toggle: () => void };
  value: number;
  total: number;
  label: string;
  seconds?: number;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  return (
    <View style={s.head}>
      <Close label={tr('К урокам', 'Back to lessons')} onPress={onExit} />
      <Pressable
        accessibilityRole="switch"
        accessibilityLabel={tr('Звуки и озвучка слов', 'Sounds and word audio')}
        accessibilityState={{ checked: sounds.enabled }}
        style={s.close}
        onPress={() => {
          release();
          sounds.toggle();
        }}
      >
        <Ionicons name={sounds.enabled ? 'volume-medium' : 'volume-mute'} color={muted} size={23} />
      </Pressable>
      <Meter value={value} total={total} label={label} />
      <Text style={s.name}>
        {value + 1}/{total}
      </Text>
      {seconds === undefined ? null : (
        <Text style={s.name}>
          {seconds}
          {tr(' с', ' s')}
        </Text>
      )}
    </View>
  );
}
export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fcfdf9' },
  body: { flex: 1, minHeight: 0 },
  center: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  wrap: { width: '100%', alignSelf: 'center', maxWidth: 582, gap: 16 },
  head: {
    width: '100%',
    maxWidth: 642,
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7 },
  card: {
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: line,
    backgroundColor: '#fff',
    padding: 16,
    gap: 10,
  },
  bottom: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderColor: line,
    backgroundColor: 'white',
  },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '800', color: ink, letterSpacing: -0.55 },
  name: { fontSize: 17, fontWeight: '700', lineHeight: 23, color: ink },
  text: { fontSize: 16, lineHeight: 23, color: ink },
  small: { fontSize: 14, lineHeight: 19, color: muted },
  tag: {
    fontWeight: '800',
    fontSize: 12,
    color: green,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  notice: {
    alignSelf: 'center',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff5db',
    color: ink,
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600',
  },
  link: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: green, flexShrink: 1 },
  tap: {
    flexDirection: 'row',
    gap: 6,
    minHeight: 42,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  close: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' },
  track: { flex: 1, height: 13, borderRadius: 9, backgroundColor: '#e4eee6' },
  error: { color: '#93442b', lineHeight: 21, fontSize: 15 },
});
