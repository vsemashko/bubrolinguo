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
import { parts, syllable, type Example, type Group, type Sound } from './training';

export const say = (lang: Lang) => (ru: string, en: string) => (lang === 'ru' ? ru : en);
export const line = ({ word }: Example): Line => ['karolina', word];
export const fragment = (item: Example): Line => ['karolina', syllable(item)];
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

const tips = {
  s: bi(
    'Оставь кончик языка у нижних зубов. Выпусти воздух узкой струйкой.',
    'Keep the tip of your tongue by your lower teeth. Let a thin stream of air through.'
  ),
  sz: bi(
    'Подними кончик языка за верхние зубы и слегка округли губы.',
    'Raise the tip of your tongue behind your upper teeth and round your lips slightly.'
  ),
  ś: bi(
    'Кончик языка оставь внизу, а середину подними к нёбу.',
    'Keep the tip down and lift the middle of your tongue towards the roof of your mouth.'
  ),
  c: bi(
    'Произнеси «ц». Коротко задержи воздух у зубов и сразу выпусти со свистом.',
    'Make a quick ts sound, as at the end of cats. Keep the two parts together.'
  ),
  cz: bi(
    'Подними кончик языка за верхние зубы. Произнеси твёрдое «ч», слегка округлив губы.',
    'Move your tongue a little farther back than for English ch. Round your lips slightly.'
  ),
  ć: bi(
    'Подними середину языка к нёбу и произнеси короткое мягкое «ч».',
    'Lift the middle of your tongue towards the roof of your mouth for a softer ch.'
  ),
  z: bi(
    'Произнеси s с голосом. Кончик языка держи у нижних зубов.',
    'Add your voice to s. Keep the tip of your tongue by your lower teeth.'
  ),
  ż: bi(
    'Добавь голос к sz. Слегка округли губы, как для твёрдого «ж».',
    'Add your voice to sz. Keep your tongue back and your lips slightly rounded.'
  ),
  ź: bi(
    'Подними середину языка к нёбу, как для ś, и добавь голос.',
    'Lift the middle of your tongue as for ś, then add your voice.'
  ),
  l: bi(
    'Коснись кончиком языка бугорка за верхними зубами. Воздух идёт по бокам языка.',
    'Touch the ridge behind your upper teeth with your tongue tip. Let air flow around the sides.'
  ),
  ł: bi(
    'Округли губы, как для «у», и сразу перейди к гласной. Язык не касается зубов.',
    'Round your lips as for the w in we and glide straight into the vowel.'
  ),
  y: bi(
    'Начни с i. Чуть опусти язык и сдвинь его назад. Губы оставь расслабленными.',
    'Start with i. Lower your tongue a little and move it back. Keep your lips relaxed.'
  ),
  i: bi(
    'Слегка растяни губы и подними переднюю часть языка высоко к нёбу.',
    'Spread your lips slightly and raise the front of your tongue high, as for ee in see.'
  ),
} satisfies Record<Sound, ReturnType<typeof bi>>;

export function tip(item: Example, lang: Lang) {
  const sound = item.sound;
  const letters = parts(item)[1];
  if (item.word === 'płac')
    return say(lang)(
      'Закончи слово коротким «ц». Wzrost płac значит «рост зарплат».',
      'End the word with a short ts. Wzrost płac means a rise in wages.'
    );
  const text = tips[sound][lang];
  if (letters === sound) return text;
  return (
    text +
    say(lang)(
      ' Здесь ' + sound + ' пишется ' + letters + '.',
      ' Here ' + sound + ' is spelled ' + letters + '.'
    )
  );
}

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
