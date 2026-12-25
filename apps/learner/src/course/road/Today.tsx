import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Meter, s } from '../../concert/design';
import type { Lang } from '../../concert/schema';
import { Key } from '../../ui/Key';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { counted } from '../album/collection.ts';
import { Sign } from '../Signs';

/**
 * How far the learner is, and what waits for them. No points and nothing to lose. `figure` stands on
 * the card. A phone has no room for it: there the numbers are on the tabs.
 */
export function Today({
  lang,
  done,
  total,
  due,
  mistakes,
  small,
  figure,
  onRoad,
  onAtlas,
  onWords,
  onMistakes,
}: {
  lang: Lang;
  done: number;
  total: number;
  /** Words that are due, and mistakes that are left. */
  due: number;
  mistakes: number;
  /** It stands under the tabs, where it is narrow. */
  small: boolean;
  figure?: ReactNode;
  onRoad: () => void;
  /** The whole course on one sheet. */
  onAtlas: () => void;
  onWords: () => void;
  onMistakes: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const lessons = tr(`${done} из ${total}`, `${done} of ${total}`);
  const way = tr('Уроки', 'Lessons');
  const link = (
    sign: string,
    ink: string,
    ground: string,
    title: string,
    note: string,
    act: () => void
  ) => (
    <Key
      round={small ? 15 : 18}
      accessibilityLabel={title + ' · ' + note}
      onPress={act}
      style={[ui.link, small && ui.smallLink]}
    >
      <View style={[ui.icon, small && ui.smallIcon, { backgroundColor: ground }]}>
        <Sign name={sign} size={small ? 20 : 26} color={ink} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.name}>{title}</Text>
        {small ? null : <Text style={s.small}>{note}</Text>}
      </View>
    </Key>
  );
  return (
    <View>
      {figure}
      <View style={[ui.card, small && ui.smallCard]}>
        <Text accessibilityRole="header" style={small ? s.name : s.title}>
          {tr('Твой курс', 'Your course')}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={way + ' · ' + lessons + ' · ' + tr('к следующему', 'to the next one')}
          onPress={onRoad}
          style={ui.lessons}
        >
          <View style={ui.line}>
            <Text style={[s.small, { flex: 1 }]}>{way}</Text>
            <Text style={ui.count}>{lessons}</Text>
          </View>
          <View style={ui.line}>
            <Meter value={done} total={total} label={way} />
          </View>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onAtlas} style={ui.atlas}>
          <Ionicons accessible={false} name="map-outline" size={19} color={c.main} />
          <Text style={s.link}>
            {small ? tr('Весь курс', 'Whole course') : tr('Весь курс: 80 тем', 'All 80 topics')}
          </Text>
        </Pressable>
        {due
          ? link(
              'words',
              c.fresh,
              c.freshSoft,
              tr(counted(due, 'слово', 'слова', 'слов'), due + (due === 1 ? ' word' : ' words')),
              tr('Пора вспомнить', 'Due today'),
              onWords
            )
          : null}
        {mistakes
          ? link(
              'review',
              c.wrongInk,
              c.wrong,
              tr(
                counted(mistakes, 'ошибка', 'ошибки', 'ошибок'),
                mistakes + (mistakes === 1 ? ' mistake' : ' mistakes')
              ),
              tr('Разобрать спокойно', 'Take your time'),
              onMistakes
            )
          : null}
        {due || mistakes || small ? null : (
          <Text style={s.small}>
            {done === total
              ? tr('Всё пройдено, повторять нечего.', 'All done, and nothing to review.')
              : tr('Повторять пока нечего.', 'Nothing to review yet.')}
          </Text>
        )}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  card: {
    gap: 14,
    padding: 18,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.page,
  },
  smallCard: { gap: 10, padding: 12, borderRadius: 22 },
  lessons: { gap: 6 },
  line: { flexDirection: 'row', alignItems: 'center' },
  atlas: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 26 },
  count: { fontSize: 15, lineHeight: 20, fontWeight: '800' },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10 },
  smallLink: { gap: 9, padding: 6 },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallIcon: { width: 34, height: 34, borderRadius: 11 },
});
