import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pill, type Glyph } from '../ui/Key';
import { motion } from '../ui/motion';
import { c, face } from '../ui/paint';
import { Text } from '../ui/Text';
import { release } from './keys';
import type { Lang, LessonKind } from './schema';

export type { Glyph };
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
export const green = c.main,
  ink = c.ink,
  muted = c.muted,
  line = c.outline,
  pale = c.right,
  gold = c.gold;

export function Tap({
  selected,
  style,
  ...props
}: {
  onPress: () => void;
  label: string;
  icon?: Glyph;
  selected?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pill
      {...props}
      color={c.main}
      style={[s.tap, selected && { backgroundColor: c.right }, style]}
    />
  );
}
export function Close({
  label,
  onPress,
  floats,
}: {
  label: string;
  onPress: () => void;
  /** Over a picture it needs ground of its own. */
  floats?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[s.close, floats && s.round]}
    >
      <Ionicons name="close" size={floats ? 27 : 30} color={floats ? c.ink : c.muted} />
    </Pressable>
  );
}

/** The light on the bar makes it a tube and not a stripe. */
export function Meter({
  value,
  total,
  label,
  floats,
}: {
  value: number;
  total: number;
  label: string;
  floats?: boolean;
}) {
  return (
    <View
      style={[s.track, floats && s.framed]}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
    >
      <View style={[s.fill, motion.grow, { width: `${Math.min(1, value / total) * 100}%` }]}>
        <View style={s.shine} />
      </View>
    </View>
  );
}

/** Close, progress and the sound switch above every lesson. */
export function LessonHead({
  lang,
  onExit,
  sounds,
  value,
  total,
  label,
  seconds,
  run = 0,
  floats,
}: {
  lang: Lang;
  onExit: () => void;
  sounds: { enabled: boolean; toggle: () => void };
  /** How many exercises are done, the one just answered included. */
  value: number;
  total: number;
  label: string;
  seconds?: number;
  /** Right answers in a row. */
  run?: number;
  /** On a phone it lies over the picture of the place. */
  floats?: boolean;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  return (
    <View style={[s.head, motion.head]}>
      <Close label={tr('К урокам', 'Back to lessons')} onPress={onExit} floats={floats} />
      <View style={s.progress}>
        {run > 1 ? (
          <Text key={run} style={[s.run, floats && s.tied, motion.pop]}>
            {tr(run + ' подряд', run + ' in a row')}
          </Text>
        ) : null}
        <Meter value={value} total={total} label={label} floats={floats} />
      </View>
      {seconds === undefined ? null : (
        <Text style={[s.name, floats && s.clock]}>
          {seconds}
          {tr(' с', ' s')}
        </Text>
      )}
      <Pressable
        accessibilityRole="switch"
        accessibilityLabel={tr('Звуки и озвучка слов', 'Sounds and word audio')}
        aria-checked={sounds.enabled}
        style={[s.close, floats && s.round]}
        onPress={() => {
          release();
          sounds.toggle();
        }}
      >
        <Ionicons
          name={sounds.enabled ? 'volume-medium' : 'volume-mute'}
          color={floats ? c.ink : c.muted}
          size={floats ? 22 : 24}
        />
      </Pressable>
    </View>
  );
}

export const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: c.page },
  body: { flex: 1, minHeight: 0 },
  center: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  wrap: { width: '100%', alignSelf: 'center', maxWidth: 640, gap: 16 },
  head: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7 },
  card: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
    padding: 16,
    gap: 10,
  },
  bottom: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.page,
  },
  title: { ...face, fontSize: 25, lineHeight: 31, fontWeight: '800', color: c.ink },
  name: { ...face, fontSize: 18, lineHeight: 24, fontWeight: '700', color: c.ink },
  text: { ...face, fontSize: 17, lineHeight: 24, fontWeight: '500', color: c.ink },
  small: { ...face, fontSize: 15, lineHeight: 21, fontWeight: '600', color: c.muted },
  tag: {
    ...face,
    fontWeight: '800',
    fontSize: 13,
    lineHeight: 18,
    color: c.muted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  notice: {
    ...face,
    alignSelf: 'center',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: c.goldSoft,
    color: c.goldText,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
  link: { ...face, fontSize: 15, lineHeight: 21, fontWeight: '700', color: c.main, flexShrink: 1 },
  tap: { paddingHorizontal: 10 },
  close: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' },
  round: {
    borderRadius: 22,
    backgroundColor: c.card,
    boxShadow: '0 3px 0 rgba(16,32,24,0.18)',
  },
  progress: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  run: {
    position: 'absolute',
    left: 4,
    bottom: 17,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
    color: c.goldText,
  },
  /** Hangs from the bar. */
  tied: {
    bottom: 'auto',
    top: 24,
    left: 10,
    paddingHorizontal: 9,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: c.goldSoft,
  },
  clock: { paddingHorizontal: 9, borderRadius: 12, overflow: 'hidden', backgroundColor: c.card },
  framed: {
    height: 22,
    borderWidth: 3,
    borderColor: c.card,
    borderRadius: 11,
    boxShadow: '0 3px 0 rgba(16,32,24,0.18)',
  },
  track: {
    flex: 1,
    height: 16,
    borderRadius: 8,
    backgroundColor: c.soft,
    overflow: 'hidden',
  },
  fill: { height: '100%', minWidth: 16, borderRadius: 8, backgroundColor: c.main },
  shine: {
    position: 'absolute',
    top: 4,
    left: 8,
    right: 8,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  error: { ...face, color: c.wrongInk, fontWeight: '600', lineHeight: 21, fontSize: 15 },
});
