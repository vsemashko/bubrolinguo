import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Button } from '../Button';
import { local, type Lesson } from '../concert/schema';
import type { Profile } from '../concert/engine';
import { useVoice } from '../concert/voice';
import { Close, green, line, s } from '../concert/design';
import { STEPS } from '../concert/memory';
import type { Topic } from './course';
import { knownWords, level } from './vocabulary';

/** Every word met so far, with its translation, its sound and how well it is known. */
export function WordsView({
  topics,
  profile,
  lesson,
  clips,
  onOpen,
  onBack,
}: {
  topics: Topic[];
  profile: Profile;
  lesson: Lesson;
  clips: Record<string, string>;
  onOpen: (l: Lesson) => void;
  onBack: () => void;
}) {
  const { lang } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const voice = useVoice(() => {}, clips);
  const words = knownWords(topics, profile);
  const units = [...new Set(words.map((w) => w.unit))].reverse();
  const learned = words.filter((w) => level(profile, w.name)).length;
  const started = !!profile.sessions[lesson.id];

  function strength(name: string) {
    const known = level(profile, name);
    return (
      <View
        accessibilityLabel={tr('Знание: ', 'Strength: ') + known + ' / ' + STEPS.length}
        style={ui.dots}
      >
        {STEPS.map((_, i) => (
          <View key={i} style={[ui.dot, i < known && { backgroundColor: green }]} />
        ))}
      </View>
    );
  }

  return (
    <>
      <View style={s.head}>
        <Close label={tr('В центр занятий', 'Back to the practice hub')} onPress={onBack} />
        <Text style={[s.title, { flex: 1 }]}>{tr('Слова', 'Words')}</Text>
        <Text style={s.small}>
          {learned} / {words.length}
        </Text>
      </View>
      <ScrollView style={s.body} contentContainerStyle={s.center}>
        <View style={s.wrap}>
          <Button onPress={() => onOpen(lesson)}>
            {started ? tr('Продолжить', 'Continue') : tr('Учить 5 слов', 'Learn 5 words')}
          </Button>
          {units.map((unit) => (
            <View key={unit.id} style={{ gap: 6 }}>
              <Text style={[s.tag, { marginTop: 8 }]}>{local(unit.title, lang)}</Text>
              {words
                .filter((w) => w.unit === unit)
                .map((w) => (
                  <Pressable
                    key={w.pl}
                    accessibilityRole="button"
                    accessibilityLabel={tr('Послушать · ', 'Hear · ') + w.pl}
                    onPress={() => voice.speak([['karolina', w.pl]])}
                    style={({ pressed }) => [ui.word, pressed && { opacity: 0.6 }]}
                  >
                    <Ionicons name="volume-medium" size={20} color={green} />
                    <View style={{ flex: 1 }}>
                      <Text style={s.name}>{w.pl}</Text>
                      <Text style={s.small}>{lang === 'ru' ? w.ru : w.en}</Text>
                    </View>
                    {strength(w.name)}
                  </Pressable>
                ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </>
  );
}

const ui = StyleSheet.create({
  word: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderColor: line,
  },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: line },
});
