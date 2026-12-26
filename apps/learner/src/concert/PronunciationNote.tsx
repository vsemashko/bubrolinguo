import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pill } from '../ui/Key';
import { web } from '../ui/motion';
import { c } from '../ui/paint';
import { Text } from '../ui/Text';
import { s } from './design';
import type { Rating } from './pronunciation';
import type { Lang } from './schema';

/** A separate, optional assessment of one recording. The exercise grade stays in the footer. */
export function PronunciationNote({
  rating,
  lang,
  repeat,
  hear,
  replay,
  replaying,
  scripted,
}: {
  rating: Rating;
  lang: Lang;
  repeat?: () => void;
  hear?: (word: string) => void;
  replay?: () => void;
  replaying?: boolean;
  scripted?: boolean;
}) {
  const [more, expand] = useState(false);
  const box = useRef<View>(null);
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { band } = rating;
  // A phone can have just a few lines left below the transcript.
  useEffect(() => {
    if (band === 'pending') return;
    const node = box.current as unknown as HTMLElement | null;
    const id = requestAnimationFrame(() =>
      node?.scrollIntoView?.({ block: more ? 'start' : 'nearest' })
    );
    return () => cancelAnimationFrame(id);
  }, [band, more]);
  const title = tr('Произношение', 'Pronunciation');
  if (band === 'pending')
    return (
      <View style={ui.pending} accessibilityLiveRegion="polite">
        <ActivityIndicator size="small" color={c.soundText} />
        <Text style={s.small}>{tr('Сравниваю звучание…', 'Comparing the recording…')}</Text>
      </View>
    );
  const points = band === 'close' ? 3 : band === 'fair' ? 2 : band === 'practice' ? 1 : 0;
  const ink =
    points === 3 ? c.rightInk : points === 1 ? c.goldText : points ? c.soundText : c.muted;
  const backgroundColor =
    points === 3 ? c.right : points === 1 ? c.goldSoft : points ? c.soundSoft : c.soft;
  const word = 'word' in rating ? rating.word : undefined;
  const label =
    rating.band === 'unclear'
      ? {
          quiet: tr('Говори чуть громче', 'Speak a little louder'),
          noise: tr('Запись с помехами', 'Noisy recording'),
          short: tr('Запись слишком короткая', 'Too short to compare'),
          long: tr('Раздели ответ на части', 'Try shorter takes'),
          different: scripted
            ? tr('Повтори всю фразу', 'Repeat the whole phrase')
            : tr('Речь распознана иначе', 'The transcript differs'),
          uncertain: tr('Не удалось сравнить', 'Unable to compare'),
        }[rating.reason]
      : points === 3
        ? tr('Близко к образцу', 'Close to the model')
        : points === 2
          ? tr('Есть различия', 'Some differences')
          : points === 1
            ? tr('Стоит повторить', 'Worth another try')
            : tr('Оценка недоступна', 'Assessment unavailable');
  const focus = word && tr('Сравни слово «' + word + '»', 'Compare “' + word + '”');
  return (
    <View ref={box} style={[ui.note, { backgroundColor }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[title, label, focus].filter(Boolean).join('. ')}
        accessibilityState={{ expanded: more }}
        onPress={() => expand(!more)}
        style={ui.top}
      >
        {points ? (
          <View style={ui.bars} aria-hidden>
            {[10, 17, 24].map((height, i) => (
              <View
                key={height}
                style={[ui.bar, { height, backgroundColor: ink, opacity: i < points ? 1 : 0.22 }]}
              />
            ))}
          </View>
        ) : (
          <Ionicons accessible={false} name="information-circle-outline" color={ink} size={24} />
        )}
        <View style={ui.caption} accessibilityLiveRegion="polite">
          <Text style={[s.tag, { color: ink }]}>{title}</Text>
          <Text style={[ui.label, { color: ink }]}>{label}</Text>
          {focus ? <Text style={s.small}>{focus}</Text> : null}
        </View>
        <Ionicons
          accessible={false}
          name={more ? 'chevron-up' : 'chevron-down'}
          color={ink}
          size={18}
        />
      </Pressable>
      {more ? (
        <View style={ui.details}>
          <Text style={s.small}>
            {points
              ? scripted
                ? tr(
                    'Сравниваем с польским синтезатором. Оценка примерная. Говори в своём темпе.',
                    'This is a rough comparison with a Polish voice. Speak at your own pace.'
                  )
                : tr(
                    'Сравниваем последнюю запись с польским синтезатором. Проверь расшифровку. На баллы это не влияет.',
                    'We compare your last take with a synthetic Polish voice. Check the transcript. Your score is unaffected.'
                  )
              : scripted
                ? tr(
                    'Сравни запись с образцом на слух. Можно повторить или пропустить фразу.',
                    'Compare your recording with the model by ear. Try again or skip this line.'
                  )
                : band === 'unclear' && rating.reason === 'different'
                  ? tr(
                      'Произношение не оценено. Если запись оборвалась, повтори фразу или поправь текст.',
                      'Pronunciation wasn’t scored. If the recording ended early, repeat the phrase or edit the text.'
                    )
                  : band === 'unavailable'
                    ? tr(
                        'Можно проверить ответ без оценки произношения.',
                        'You can check your answer without a pronunciation rating.'
                      )
                    : tr(
                        'Для надёжного сравнения нужна чёткая запись той же фразы. Баллы за ответ сохраняются.',
                        'We need a clear recording of the same phrase. Your exercise score is unaffected.'
                      )}
          </Text>
          <View style={ui.actions}>
            {word && hear ? (
              <Pill
                icon="volume-medium"
                label={tr('Слово медленно', 'Word slowly')}
                color={ink}
                onPress={() => hear(word)}
              />
            ) : null}
            {replay ? (
              <Pill
                icon={replaying ? 'stop' : 'play'}
                label={replaying ? tr('Стоп', 'Stop') : tr('Моя запись', 'My recording')}
                color={ink}
                onPress={replay}
              />
            ) : null}
            {repeat ? (
              <Pill
                icon="mic"
                label={tr('Записать заново', 'Record again')}
                color={ink}
                onPress={repeat}
              />
            ) : null}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const ui = StyleSheet.create({
  pending: { flexDirection: 'row', gap: 8, alignItems: 'center', minHeight: 44 },
  note: { borderRadius: 16, ...web({ scrollMarginBottom: 28 }) },
  top: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  caption: { flex: 1, gap: 1 },
  label: { fontWeight: '800', fontSize: 17, lineHeight: 22 },
  bars: { flexDirection: 'row', gap: 3, alignItems: 'flex-end' },
  bar: { width: 6, borderRadius: 3 },
  details: { gap: 6, paddingHorizontal: 14, paddingBottom: 8 },
  actions: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', marginHorizontal: -10 },
});
