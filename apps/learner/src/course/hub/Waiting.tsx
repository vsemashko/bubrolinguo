import React from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { local, type Lang, type Lesson } from '../../concert/schema';
import { Key } from '../../ui/Key';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { counted } from '../album/collection';

/** Answers that AI has not read yet. Only a row, because on most days there are none. */
export function Waiting({
  lesson,
  lang,
  onOpen,
}: {
  lesson: Lesson;
  lang: Lang;
  onOpen: (l: Lesson) => void;
}) {
  const n = lesson.tasks.length;
  return (
    <Key lip={3} round={20} onPress={() => onOpen(lesson)} style={ui.row}>
      <View style={ui.sign}>
        <Ionicons aria-hidden name="create" size={22} color={c.goldText} />
      </View>
      <View style={ui.words}>
        <Text style={ui.name}>{local(lesson.title, lang)}</Text>
        <Text style={s.small}>
          {lang === 'ru'
            ? counted(n, 'текст ждёт', 'текста ждут', 'текстов ждут') + ' преподавателя'
            : counted(n, 'text is', 'texts are', 'texts are') + ' waiting for the teacher'}
        </Text>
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
