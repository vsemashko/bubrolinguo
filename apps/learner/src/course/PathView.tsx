import React, { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Mascot, Performer } from '../mascots/Mascot';
import { release } from '../concert/keys';
import { actors, local, type Lesson } from '../concert/schema';
import type { Profile } from '../concert/engine';
import { Meter, Tap, gold, green, icons, ink, line, muted, s, type Glyph } from '../concert/design';
import { path, type Topic, type Unit } from './course';

/** The path winds, and the unit's host stands in the bend. */
const bends = [0, 46, 70, 46, 0, -38];

export function PathView({
  topics,
  profile,
  next,
  canOpen,
  recall,
  onOpen,
  onConcert,
  onLang,
  reduced,
}: {
  topics: Topic[];
  profile: Profile;
  next?: Lesson;
  canOpen: (l: Lesson) => boolean;
  /** Ten expressions from memory, a week after a topic. */
  recall?: Lesson;
  onOpen: (l: Lesson) => void;
  onConcert: () => void;
  onLang: () => void;
  reduced?: boolean;
}) {
  const { lang, completed, sessions } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const scroll = useRef<ScrollView>(null);
  const lessons = path(topics);
  const done = lessons.filter((l) => completed.includes(l.id)).length;

  function step(l: Lesson, i: number, all: Lesson[]) {
    const passed = completed.includes(l.id);
    const current = l.id === next?.id;
    const locked = !canOpen(l);
    const icon: Glyph = passed ? 'checkmark' : i === all.length - 1 ? 'trophy' : icons[l.kind];
    const action = current
      ? sessions[l.id]
        ? tr('Продолжить', 'Continue')
        : tr('Начать', 'Start')
      : passed
        ? tr('Повторить', 'Review')
        : locked
          ? tr('Посмотреть', 'Preview')
          : tr('Пройти', 'Play');
    return (
      <Pressable
        key={l.id}
        accessibilityRole="button"
        accessibilityLabel={action + ' · ' + local(l.title, lang)}
        onPress={() => onOpen(l)}
        style={({ pressed }) => [
          ui.step,
          { transform: [{ translateX: bends[i] }] },
          pressed && { opacity: 0.7 },
        ]}
      >
        {current ? <Text style={ui.start}>{action}</Text> : null}
        <View style={[ui.ring, current && { borderColor: gold }]}>
          <View style={[ui.disc, locked && ui.locked, passed && ui.done]}>
            <Ionicons name={icon} size={28} color={locked ? muted : passed ? ink : 'white'} />
          </View>
        </View>
        <Text style={[s.name, ui.label, locked && { color: muted }]}>{local(l.title, lang)}</Text>
      </Pressable>
    );
  }

  /** A lesson beside the path. It never blocks it. */
  function offer(l: Lesson, before = '') {
    const title = local(l.title, lang);
    return (
      <Pressable
        accessibilityRole="button"
        onPress={() => onOpen(l)}
        style={({ pressed }) => [ui.extra, pressed && { opacity: 0.7 }]}
      >
        <Ionicons name={icons[l.kind]} size={24} color={green} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={s.name}>
            {before + (before ? title.charAt(0).toLowerCase() + title.slice(1) : title)}
          </Text>
          <Text style={s.small}>{local(l.goal, lang)}</Text>
        </View>
        <Ionicons name="chevron-forward" size={19} color={muted} />
      </Pressable>
    );
  }

  function section(topic: Topic, unit: Unit, n: number) {
    const host = unit.lessons.find((l) => l.id === next?.id) ?? unit.lessons[0];
    const here = unit.lessons.includes(host) && host.id === next?.id;
    const { extra } = unit;
    return (
      <View
        key={unit.id}
        style={{ gap: 12 }}
        onLayout={({ nativeEvent }) => {
          if (here && n) scroll.current?.scrollTo({ y: nativeEvent.layout.y, animated: false });
        }}
      >
        <View style={ui.banner}>
          <Text style={[s.tag, { color: '#def3dd' }]}>
            {local(topic.title, lang)} · {tr('раздел', 'unit')} {n + 1}
          </Text>
          <Text style={[s.title, { color: 'white' }]}>{local(unit.title, lang)}</Text>
          <Text style={[s.text, { color: '#f4fff5' }]}>{local(unit.goal, lang)}</Text>
        </View>
        <View style={ui.trail}>
          <View style={ui.host} pointerEvents="box-none">
            {here ? (
              <Performer
                presenter={{ id: actors[host.actor], reduced }}
                size={132}
                onPoke={release}
              />
            ) : (
              <Mascot
                presenter={{ id: actors[host.actor], reduced: true }}
                size={112}
                reaction="idle"
              />
            )}
          </View>
          {unit.lessons.map(step)}
        </View>
        {extra ? offer(extra, tr('По желанию: ', 'Optional: ')) : null}
      </View>
    );
  }

  return (
    <>
      <View style={s.head}>
        <Text style={[s.title, { fontSize: 22, color: green, flex: 1 }]}>bubrolinguo</Text>
        <Tap label={lang.toUpperCase()} icon="language" onPress={onLang} />
      </View>
      <View style={[s.head, { paddingTop: 0, paddingHorizontal: 19 }]}>
        <Meter value={done} total={lessons.length} label={tr('Пройдено', 'Completed')} />
        <Text style={s.small}>
          {done} / {lessons.length}
        </Text>
      </View>
      <ScrollView ref={scroll} style={s.body} contentContainerStyle={s.center}>
        <View style={[s.wrap, { gap: 28 }]}>
          {recall ? offer(recall) : null}
          {topics.flatMap((topic) => topic.units.map((unit, n) => section(topic, unit, n)))}
          {next ? null : (
            <Text style={[s.text, { textAlign: 'center' }]}>
              {tr(
                'Готовые разделы пройдены. Следующий появится здесь.',
                'You’ve finished every unit so far. The next one will appear here.'
              )}
            </Text>
          )}
          <Tap
            icon="musical-notes-outline"
            label={tr('Тихий концерт: все типы заданий', 'Cichy koncert: every exercise type')}
            onPress={onConcert}
          />
        </View>
      </ScrollView>
    </>
  );
}

const ui = StyleSheet.create({
  banner: {
    borderRadius: 21,
    padding: 16,
    gap: 6,
    backgroundColor: green,
    borderBottomWidth: 5,
    borderColor: '#19543d',
  },
  trail: { alignSelf: 'center', width: '100%', maxWidth: 380, alignItems: 'center', gap: 12 },
  host: { position: 'absolute', left: 6, top: 168 },
  step: { alignItems: 'center', gap: 3, width: 176 },
  label: { fontSize: 16, textAlign: 'center' },
  start: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    backgroundColor: gold,
    color: ink,
    fontWeight: '800',
    borderRadius: 11,
    overflow: 'hidden',
  },
  ring: {
    width: 84,
    height: 79,
    borderRadius: 44,
    padding: 5,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  disc: {
    flex: 1,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 6,
    borderColor: '#155138',
    backgroundColor: '#32855e',
  },
  locked: { backgroundColor: '#e8efe7', borderColor: '#d0dbd1' },
  done: { backgroundColor: gold, borderColor: '#d7a646' },
  extra: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: line,
  },
});
