import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import type { Lang } from '../../concert/schema';
import { Key, type Glyph } from '../../ui/Key';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { counted } from '../album/collection';

/** How many answers AI has not read yet. */
export const unread = (n: number, lang: Lang) =>
  lang === 'ru'
    ? counted(n, 'текст ждёт', 'текста ждут', 'текстов ждут') + ' преподавателя'
    : counted(n, 'text is', 'texts are', 'texts are') + ' waiting for the teacher';

/** Something that waits only now and then. It is a row, because on most days there is none. */
export function Waiting({
  icon,
  title,
  note,
  onPress,
}: {
  icon: Glyph;
  title: string;
  note: string;
  onPress: () => void;
}) {
  return (
    <Key lip={3} round={20} onPress={onPress} style={ui.row}>
      <View style={ui.sign}>
        <Ionicons aria-hidden name={icon} size={22} color={c.goldText} />
      </View>
      <View style={ui.words}>
        <Text style={ui.name}>{title}</Text>
        <Text style={s.small}>{note}</Text>
      </View>
      <Ionicons aria-hidden name="chevron-forward" size={20} color={c.muted} />
    </Key>
  );
}

const ui = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, minHeight: 68 },
  sign: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.goldSoft,
  },
  words: { flex: 1, gap: 2 },
  name: { fontSize: 17, lineHeight: 22, fontWeight: '700' },
});
