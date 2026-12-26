import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { local, type Actor, type Lang } from '../../concert/schema';
import { s } from '../../concert/design';
import { Key, Pill, type Glyph } from '../../ui/Key';
import { motion, web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Span, Text } from '../../ui/Text';
import { LEVELS, strengths, type AlbumWord, type Stage } from './collection';
import type { Forms } from '../dictionary';
import { Drawn } from '../road/Drawn';
import { themesWith } from '../themes/index';
import { kindOf } from './paradigm';
import type { Word } from '../vocabulary';

/** Who reads single words and phrases: a voice from the radio. */
export const READER: Actor = 'karolina';
/** Says a text aloud. */
export type Say = (text: string, slow?: boolean) => void;
/**
 * A page takes the keyboard when it opens, and needs no ring for that. This is not in a style sheet,
 * because there the ring of index.html would win.
 */
export const noRing = web({ outlineStyle: 'none' });

/** Polish text with one form in colour. The form stands between asterisks. */
export const Marked = ({ text }: { text: string }) => (
  <>
    {text.split('*').map((part, i) =>
      i % 2 ? (
        <Span key={i} style={ui.form}>
          {part}
        </Span>
      ) : (
        part
      )
    )}
  </>
);

/** All themes in which a word stands. Each of them opens. */
export function InThemes({
  name,
  lang,
  onTheme,
}: {
  name: string;
  lang: Lang;
  onTheme: (id: string) => void;
}) {
  const themes = themesWith(name);
  if (!themes.length) return null;
  return (
    <View style={ui.themes}>
      {themes.map(({ id, title }) => (
        <Pressable
          key={id}
          testID={'in-' + id}
          accessibilityRole="link"
          accessibilityLabel={(lang === 'ru' ? 'Тема: ' : 'Theme: ') + local(title, lang)}
          onPress={() => onTheme(id)}
          style={({ pressed }) => [ui.theme, motion.key, pressed && ui.pressed]}
        >
          <Text style={ui.themeName}>{local(title, lang)}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const TURN = 2 * Math.PI * 20;
/** Between two pieces with round ends. */
const GAP = 11;
/** A ring of five pieces. As many of them shine as the word has already been recalled. */
const ring = (level: number) => () =>
  Array.from(
    { length: LEVELS },
    (_, i) =>
      `<circle cx="24" cy="24" r="20" fill="none" stroke="${i < level ? c.gold : c.outline}" ` +
      `stroke-width="6" stroke-linecap="round" stroke-dasharray="${TURN / LEVELS - GAP} ${TURN}" ` +
      `transform="rotate(${(360 * i) / LEVELS - 90 + (180 * GAP) / TURN} 24 24)"/>`
  ).join('');
const rings = Array.from({ length: LEVELS + 1 }, (_, level) => ring(level));
const signs: Partial<Record<Stage, Glyph>> = { asleep: 'moon', fresh: 'sparkles', due: 'alarm' };

/** How well a word is known. */
export function Strength({ word: { level, stage }, lang }: { word: AlbumWord; lang: Lang }) {
  const sign = signs[stage];
  return (
    <View
      accessible
      accessibilityLabel={local(strengths[level], lang) + ', ' + level + ' / ' + LEVELS}
    >
      <Drawn art={rings[level]} box="0 0 48 48" width={48} height={48} />
      <View style={ui.inside} aria-hidden>
        {sign ? (
          <Ionicons accessible={false} name={sign} size={19} color={level ? c.goldText : c.muted} />
        ) : (
          <Text style={ui.level}>{level}</Text>
        )}
      </View>
    </View>
  );
}

/** The word, its sound, what kind of word it is, and what it means. */
export function WordHead({
  word,
  forms,
  lang,
  speaking,
  say,
}: {
  word: Word;
  forms: Record<string, Forms>;
  lang: Lang;
  /** The text that is being read aloud. */
  speaking?: string;
  say: Say;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { label, sample, pair } = kindOf(word, forms);
  const spoken = word.expansion ?? word.pl;
  return (
    <View style={ui.head}>
      <View style={ui.line}>
        <Text accessibilityRole="header" style={[ui.word, word.pl.length > 11 && ui.long]}>
          {word.pl}
        </Text>
        <View style={ui.sounds}>
          <Key
            tone="sound"
            accessibilityLabel={tr('Послушать', 'Listen')}
            onPress={() => say(spoken)}
            style={ui.play}
          >
            <Ionicons
              accessible={false}
              name={speaking === spoken ? 'volume-high' : 'volume-medium'}
              size={28}
              color={c.soundInk}
            />
          </Key>
          <Key
            tone="sound"
            accessibilityLabel={tr('Медленно', 'Slowly')}
            onPress={() => say(spoken, true)}
            style={ui.slow}
          >
            <Text style={ui.half}>½</Text>
          </Key>
        </View>
      </View>
      <Text style={ui.meaning}>{lang === 'ru' ? word.ru : word.en}</Text>
      <View style={ui.labels}>
        <View style={ui.label}>
          <Text style={s.small}>
            {sample ? <Span style={ui.sample}>{sample + '  '}</Span> : null}
            {local(label, lang)}
          </Text>
        </View>
        {pair ? (
          <Pill
            icon="volume-medium"
            color={c.soundText}
            label={pair.pl + ' · ' + local(pair.label, lang)}
            onPress={() => say(pair.pl)}
            style={ui.pair}
          />
        ) : null}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  themes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: -12 },
  theme: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 13,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
  },
  pressed: { transform: [{ scale: 0.95 }] },
  themeName: { fontSize: 15, lineHeight: 20, fontWeight: '700', color: c.soundText },
  form: { color: c.fresh, fontWeight: '800' },
  inside: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  level: { fontSize: 18, lineHeight: 24, fontWeight: '800', color: c.goldText },
  head: { gap: 6 },
  // On a narrow phone the keys make room for a long word.
  line: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  word: {
    flex: 1,
    fontSize: 34,
    lineHeight: 41,
    ...display,
    ...web({ minWidth: 'min-content', textWrap: 'balance' }),
  },
  long: { fontSize: 27, lineHeight: 33 },
  sounds: { flexDirection: 'row', gap: 8 },
  play: { width: 60, height: 50, alignItems: 'center', justifyContent: 'center' },
  slow: { width: 46, height: 50, alignItems: 'center', justifyContent: 'center' },
  half: { fontSize: 22, lineHeight: 27, fontWeight: '800', color: c.soundInk },
  meaning: { fontSize: 20, lineHeight: 27, fontWeight: '700' },
  labels: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, paddingTop: 4 },
  label: {
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: c.soft,
  },
  sample: { fontWeight: '800', color: c.ink },
  pair: { borderRadius: 14, backgroundColor: c.soundSoft },
});
