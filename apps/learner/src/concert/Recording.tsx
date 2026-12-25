import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Bubble } from '../ui/Bubble';
import { Key, Pill } from '../ui/Key';
import { after, motion } from '../ui/motion';
import { c } from '../ui/paint';
import { s } from './design';
import type { Lang, Line } from './schema';
import { nameOf } from './speaker';
import { Text } from '../ui/Text';
import { useRoom } from '../ui/Theme';
import type { useVoice } from './voice';

/** Heights of a voice, from edge to edge. */
const bars = [12, 26, 38, 20, 32, 16];

/** A voice instead of a text: a big key to hear it, a smaller one to hear it slowly. */
export function Recording({
  lang,
  sound,
  voice,
  speak,
  onText,
  note,
}: {
  lang: Lang;
  sound: Line[];
  voice: ReturnType<typeof useVoice>;
  speak: (lines: Line[], slow?: boolean) => void;
  /** Opens the words. */
  onText?: () => void;
  note?: string;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const speaker = nameOf(voice.activeActor ?? sound[0][0]);
  const full = useRoom() === 'full';
  const label = voice.speaking ? tr('Стоп', 'Stop') : tr('Слушать', 'Play');
  return (
    <Bubble style={motion.appear}>
      {full ? <Text style={s.tag}>{speaker}</Text> : null}
      <View style={ui.keys}>
        <Key
          tone="sound"
          lip={6}
          round={26}
          accessibilityLabel={label}
          onPress={() => (voice.speaking ? voice.stop() : speak(sound))}
          style={ui.play}
        >
          <Ionicons
            accessible={false}
            name={voice.speaking ? 'stop' : 'volume-high'}
            size={38}
            color={c.soundInk}
          />
        </Key>
        <View style={ui.voice} aria-hidden>
          {bars.map((height, i) => (
            <View
              key={i}
              style={[ui.bar, { height }, voice.speaking ? [motion.wave, after(i, 70)] : ui.quiet]}
            />
          ))}
        </View>
        <Key
          tone="sound"
          lip={4}
          round={18}
          accessibilityLabel={tr('Медленно', 'Slow')}
          onPress={() => speak(sound, true)}
          style={ui.slow}
        >
          <Text style={ui.half}>½</Text>
        </Key>
      </View>
      {onText ? (
        <Pill
          icon="document-text-outline"
          label={tr('Показать текст', 'Show text') + (note ? ' · ' + note : '')}
          onPress={onText}
          style={ui.text}
        />
      ) : null}
    </Bubble>
  );
}

const ui = StyleSheet.create({
  keys: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  play: { width: 74, height: 68, alignItems: 'center', justifyContent: 'center' },
  slow: { width: 48, height: 46, alignItems: 'center', justifyContent: 'center' },
  half: { fontSize: 23, lineHeight: 28, fontWeight: '800', color: c.soundInk },
  // On a small phone the keys need the room.
  voice: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 1,
    overflow: 'hidden',
  },
  bar: { width: 5, borderRadius: 3, backgroundColor: c.sound },
  quiet: { opacity: 0.35, transform: [{ scaleY: 0.4 }] },
  text: { alignSelf: 'flex-start', paddingHorizontal: 0, minHeight: 36 },
});
