import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Performer } from '../mascots/Mascot';
import { release } from '../concert/keys';
import { actors, local, type Lang, type Lesson } from '../concert/schema';
import { green, icons, line, muted, pale, s, type Glyph } from '../concert/design';
import { counted } from './counted';
import type { Practice } from './practice';

const glyphs: Record<string, Glyph> = {
  mistakes: 'construct',
  recall: 'alarm',
  listen: 'headset',
  speak: 'mic',
};

/** Practice at any time. It never moves the path. */
export function PracticeView({
  sets,
  replays,
  started,
  lang,
  onOpen,
  reduced,
}: {
  sets: Practice[];
  /** Stories and broadcasts the learner has finished. */
  replays: Lesson[];
  started: (id: string) => boolean;
  lang: Lang;
  onOpen: (l: Lesson) => void;
  reduced?: boolean;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const count = (id: string) => sets.find((set) => set.lesson.id === id)?.count ?? 0;
  const mistakes = count('mistakes');
  const due = count('recall');
  const words = counted(
    due,
    lang,
    ['выражение', 'выражения', 'выражений'],
    ['expression', 'expressions']
  );
  const empty = sets.every((set) => !set.lesson.tasks.length);
  const greeting = empty
    ? tr('Пройди первый урок, и тут будет что повторить.', 'Finish a lesson and come back to me.')
    : mistakes
      ? tr('Накопились ошибки: ', 'Mistakes to fix: ') + mistakes + tr('. Разберём?', '. Shall we?')
      : due
        ? tr('Ошибок нет! Сегодня пора вспомнить ', 'No mistakes! Due today: ') + words + '.'
        : tr('Ошибок нет! Послушаем или поговорим?', 'No mistakes! Shall we listen or talk?');
  const about: Record<string, string> = {
    mistakes: mistakes
      ? tr(
          'Ошибка уходит, когда ответишь верно с первого раза.',
          'A mistake leaves the list once you get it right at the first try.'
        )
      : tr('Здесь появятся задания с ошибками.', 'Exercises you get wrong will show up here.'),
    recall: due
      ? words + tr(' на сегодня', ' for today')
      : tr('На сегодня всё. Можно повторить пройденное.', 'Nothing is due. You can still review.'),
    listen: tr('Собери фразу на слух, пойми разговор.', 'Build what you hear, follow a talk.'),
    speak: tr('Скажи фразы по-польски.', 'Say the phrases in Polish.'),
  };

  function row(l: Lesson, icon: Glyph, note: string, number = 0) {
    const off = !l.tasks.length;
    return (
      <Pressable
        key={l.id}
        accessibilityRole="button"
        disabled={off}
        onPress={() => onOpen(l)}
        style={({ pressed }) => [ui.row, off && ui.off, pressed && { opacity: 0.7 }]}
      >
        <View style={ui.icon}>
          <Ionicons name={icon} size={24} color={off ? muted : green} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[s.name, off && { color: muted }]}>
            {local(l.title, lang)}
            {number ? ' · ' + String(number) : ''}
          </Text>
          <Text style={s.small}>{started(l.id) ? tr('Продолжить', 'Continue') : note}</Text>
        </View>
        {off ? null : <Ionicons name="chevron-forward" size={19} color={muted} />}
      </Pressable>
    );
  }

  return (
    <ScrollView style={s.body} contentContainerStyle={s.center}>
      <View style={s.wrap}>
        <View style={s.row}>
          <Performer
            presenter={{ id: actors.professor, reduced }}
            size={120}
            onPoke={release}
            cue={mistakes || empty ? undefined : { act: 'correct', id: 'clean' }}
          />
          <View style={ui.bubble}>
            <View style={ui.tail} />
            <Text style={s.name}>{greeting}</Text>
          </View>
        </View>
        {sets.map(({ lesson }) =>
          row(lesson, glyphs[lesson.id], about[lesson.id], lesson.id === 'mistakes' ? mistakes : 0)
        )}
        {replays.length ? (
          <>
            <Text style={[s.tag, { marginTop: 10 }]}>
              {tr('Истории и радио', 'Stories and radio')}
            </Text>
            {replays.map((l) => row(l, icons[l.kind], local(l.goal, lang)))}
          </>
        ) : null}
      </View>
    </ScrollView>
  );
}

const ui = StyleSheet.create({
  bubble: {
    flex: 1,
    padding: 16,
    borderWidth: 1.5,
    borderRadius: 18,
    borderColor: line,
    backgroundColor: 'white',
  },
  tail: {
    position: 'absolute',
    left: -7,
    top: '50%',
    marginTop: -6,
    width: 12,
    height: 12,
    transform: [{ rotate: '45deg' }],
    backgroundColor: 'white',
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: line,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    borderColor: line,
    backgroundColor: 'white',
  },
  off: { backgroundColor: 'transparent', borderBottomWidth: 1.5, borderStyle: 'dashed' },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: pale,
  },
});
