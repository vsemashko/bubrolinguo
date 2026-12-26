import React, { useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../concert/design';
import { bi, type Lang, type Line } from '../concert/schema';
import { useVoice, type Failure } from '../concert/voice';
import { clipKey } from '../concert/voice-profiles';
import { Key, type Tone } from '../ui/Key';
import { c, display } from '../ui/paint';
import { Span, Text } from '../ui/Text';
import { parts, type Example, type Group } from './training';

export const say = (lang: Lang) => (ru: string, en: string) => (lang === 'ru' ? ru : en);
export const line = ({ word }: Example): Line => ['karolina', word];
/** The fragment is the marked consonant and the start of the vowel, e.g. sa, sza, sia. */
export function fragment(item: Example): Line {
  const [, letters, after] = parts(item);
  return ['karolina', letters + after[0]];
}
const ignore = () => undefined;
export function useExamples(group: Group) {
  // Two groups can share a syllable, each taken from its own model word.
  const clips = useMemo(
    () =>
      Object.fromEntries(
        group.words.flatMap((w) => [
          [clipKey(...line(w)), w.clip],
          [clipKey(...fragment(w)), w.fragment],
        ])
      ),
    [group]
  );
  return useVoice(ignore, clips);
}
export type Voice = ReturnType<typeof useExamples>;

export const tips = {
  s: bi(
    'Оставь кончик языка у нижних зубов. Выпусти воздух узкой струйкой.',
    'Keep the tip of your tongue by your lower teeth. Let a thin stream of air through.'
  ),
  sz: bi(
    'Подними кончик языка за верхние зубы и слегка округли губы.',
    'Raise the tip of your tongue behind your upper teeth and round your lips slightly.'
  ),
  ś: bi(
    'Кончик языка оставь внизу, а середину подними к нёбу. Здесь ś пишется si.',
    'Keep the tip down and lift the middle of your tongue towards the roof of your mouth. Here ś is spelled si.'
  ),
};

export function VoiceError({ error, lang }: { error: Failure | null; lang: Lang }) {
  if (!error) return null;
  const tr = say(lang);
  return (
    <Text accessibilityRole="alert" style={s.error}>
      {error === 'mic'
        ? tr(
            'Разреши доступ к микрофону и попробуй снова.',
            'Allow microphone access and try again.'
          )
        : error === 'silent'
          ? tr('Не слышно голоса. Попробуй ещё раз.', 'No voice detected. Try again.')
          : tr('Не получилось воспроизвести запись.', 'Playback unavailable.')}
    </Text>
  );
}

export function Word({ item, large }: { item: Example; large?: boolean }) {
  const [before, letters, after] = parts(item);
  return (
    <Text style={[ui.word, large && ui.large]} accessibilityLabel={item.word}>
      {before}
      <Span style={ui.focus}>{letters}</Span>
      {after}
    </Text>
  );
}

/** In a blind trial each row is an answer. After the reveal it plays that word again. */
export function ExampleKey({
  item,
  lang,
  tone = 'plain',
  playing,
  answer,
  disabled,
  onPress,
}: {
  item: Example;
  lang: Lang;
  tone?: Tone;
  playing?: boolean;
  answer?: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  const tr = say(lang);
  const compact = useWindowDimensions().height < 680;
  const mark = tone === 'right' || tone === 'wrong';
  return (
    <Key
      lip={3}
      style={[ui.key, compact && ui.smallKey]}
      tone={tone}
      disabled={disabled}
      accessibilityLabel={
        (answer ? '' : tr('Послушать ', 'Listen to ')) +
        item.word +
        ' · ' +
        item[lang] +
        (tone === 'right'
          ? tr(' · верно', ' · correct')
          : tone === 'wrong'
            ? tr(' · мой ответ', ' · my choice')
            : '')
      }
      onPress={onPress}
    >
      {answer ? null : (
        <View style={[ui.icon, compact && ui.smallIcon]}>
          <Ionicons
            accessible={false}
            color={c.soundText}
            size={22}
            name={playing ? 'volume-high' : 'volume-medium'}
          />
        </View>
      )}
      <View style={s.body}>
        <Word item={item} />
      </View>
      <Text style={[s.small, ui.meaning]}>{item[lang]}</Text>
      {mark ? (
        <Ionicons
          accessible={false}
          color={tone === 'right' ? c.rightInk : c.wrongInk}
          size={24}
          name={tone === 'right' ? 'checkmark-circle' : 'close-circle'}
        />
      ) : null}
    </Key>
  );
}

const ui = StyleSheet.create({
  word: { fontSize: 23, lineHeight: 31, ...display },
  large: { fontSize: 29, lineHeight: 36 },
  focus: { color: c.soundText, textDecorationLine: 'underline' },
  key: {
    minHeight: 62,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  smallKey: { minHeight: 47, paddingVertical: 5, gap: 8, paddingHorizontal: 10 },
  smallIcon: { width: 30, height: 30 },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: c.soundSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  meaning: { maxWidth: '41%', textAlign: 'right', flexShrink: 1 },
});
