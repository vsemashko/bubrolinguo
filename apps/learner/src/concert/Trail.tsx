import React, { useState } from 'react';
import { Text, View, ScrollView, Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Performer } from '../mascots/Mascot';
import { release } from './keys';
import { cast } from '../mascots/cast';
import { VoicePreview } from './VoicePreview';
import { actors, local, type Lesson } from './schema';
import { lessons, nextIndex, placement, practice, timers, type Profile } from './engine';
import { green, muted, gold, pale, line, s, icons, Tap, Close, Meter } from './design';
import { c, display } from '../ui/paint';

export type Tab = 'trail' | 'practice' | 'all';
export function Trail({
  profile,
  clips,
  tab,
  onTab,
  onOpen,
  onClose,
  onLang,
  reduced,
}: {
  profile: Profile;
  clips?: Record<string, string>;
  tab: Tab;
  onTab: (t: Tab) => void;
  onOpen: (l: Lesson, opts?: { preview?: boolean; timed?: boolean }) => void;
  onClose: () => void;
  onLang: () => void;
  reduced?: boolean;
}) {
  const { lang, completed, skipped, sessions } = profile;
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const index = nextIndex(profile);
  const last = sessions[profile.last ?? ''];
  const [unit, setUnit] = useState(Math.min(8, Math.floor(index / 3)));
  const visible = lessons.slice(unit * 3, unit * 3 + 3);
  const current = visible.find((l) => l.id === lessons[index]?.id) ?? visible[0];
  const actor = actors[current.actor];
  const extra = practice(profile, new Date().toDateString());
  const canOpen = (l: Lesson) => lessons.indexOf(l) <= index || completed.includes(l.id);
  const heading = [
    tr('Первая репетиция', 'The first rehearsal'),
    tr('Дорога в клуб', 'Getting to the club'),
    tr('План Теодора', 'Teodor’s plan'),
    tr('Меняем планы', 'A change of plans'),
    tr('Объезд', 'On a detour'),
    tr('Пять звёзд от Рудека', 'Five stars from Rudek'),
    tr('Переговоры с Бочаной', 'Making plans with Bociana'),
    tr('Проводим профессора', 'Guiding the professor'),
    tr('Концерт для соседей', 'A neighbourhood concert'),
  ][unit];
  const library = lessons.filter(
    (l) =>
      completed.includes(l.id) &&
      ['story', 'advanced', 'radio', 'adventure', 'voiceAdventure'].includes(l.kind)
  );
  const actions: [Tab, string][] = [
    ['trail', tr('Курс', 'Course')],
    ['all', tr('Все уроки', 'All lessons')],
    ['practice', tr('Практика', 'Practice')],
  ];
  const node = (l: Lesson, i: number) => {
    const n = lessons.indexOf(l);
    const done = completed.includes(l.id);
    const active = n === index;
    const locked = !canOpen(l);
    const label = active
      ? sessions[l.id]
        ? tr('Продолжить', 'Continue')
        : tr('Начать', 'Start')
      : done
        ? tr('Повторить', 'Review')
        : locked
          ? tr('Посмотреть', 'Preview')
          : tr('Пройти', 'Play');
    return (
      <View
        key={l.id}
        style={[ui.node, { alignSelf: i === 0 ? 'center' : i === 1 ? 'flex-end' : 'center' }]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label + ' · ' + local(l.title, lang)}
          onPress={() => onOpen(l, { preview: locked })}
          style={({ pressed }) => [ui.step, pressed && { opacity: 0.7 }]}
        >
          {active ? <Text style={ui.start}>{label}</Text> : null}
          <View style={[ui.ring, active && { borderColor: gold }]}>
            <View style={[ui.disc, locked && ui.locked, done && ui.done]}>
              <Ionicons
                name={done ? 'checkmark' : icons[l.kind]}
                size={29}
                color={locked ? muted : done ? c.goldInk : c.mainInk}
              />
            </View>
          </View>
          <Text style={[s.name, { fontSize: 16, textAlign: 'center' }, locked && { color: muted }]}>
            {local(l.title, lang)}
          </Text>
          {locked ? <Text style={s.small}>{tr('Предпросмотр', 'Preview')}</Text> : null}
        </Pressable>
      </View>
    );
  };
  function row(l: Lesson) {
    const n = lessons.indexOf(l);
    const paused = sessions[l.id];
    const preview = n >= 0 && !canOpen(l);
    const title = local(l.title, lang);
    const seconds = timers[l.id];
    return (
      <View key={l.id} style={ui.listItem}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onOpen(l, { preview })}
          style={({ pressed }) => [s.row, { padding: 14 }, pressed && { opacity: 0.6 }]}
        >
          <View style={ui.badge}>
            <Ionicons name={icons[l.kind]} size={22} color={green} />
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={s.name}>{title}</Text>
            <Text style={s.small}>{local(l.goal, lang)}</Text>
            <Text style={s.link}>
              {paused
                ? tr('Продолжить', 'Resume')
                : preview
                  ? tr('Предпросмотр', 'Preview')
                  : completed.includes(l.id)
                    ? tr('Повторить', 'Review')
                    : seconds
                      ? seconds + tr(' сек', ' sec')
                      : tr('Заданий · ', 'Tasks · ') + l.tasks.length}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={19} color={muted} />
        </Pressable>
        {seconds && !paused && l.id !== 'duel' ? (
          <Tap label={tr('Без таймера', 'No timer')} onPress={() => onOpen(l, { timed: false })} />
        ) : null}
      </View>
    );
  }
  return (
    <>
      <View style={s.head}>
        <Close label={tr('К курсу', 'Back to the course')} onPress={onClose} />
        <Text style={[s.title, { fontSize: 22, color: green, flex: 1 }]}>bubrolinguo</Text>
        <Tap label={lang.toUpperCase()} icon="language" onPress={onLang} />
      </View>
      <View style={[s.head, { paddingTop: 0, paddingHorizontal: 19 }]}>
        <Text style={s.small}>{tr('На устройстве', 'On device')}</Text>
        <Meter
          value={completed.length}
          total={lessons.length}
          label={tr('Пройдено', 'Completed')}
        />
        <Text style={s.small}>
          {completed.length} / {lessons.length}
        </Text>
      </View>
      <ScrollView key={tab + unit} style={s.body} contentContainerStyle={s.center}>
        <View style={[s.wrap, tab === 'trail' && { gap: 9 }]}>
          {tab === 'trail' ? (
            <>
              <View style={ui.banner}>
                <View style={s.row}>
                  <View style={{ flex: 1, gap: 5 }}>
                    <Text style={[s.tag, ui.onBanner]}>Cichy koncert · {unit + 1} / 9</Text>
                    <Text style={[s.title, ui.onBanner]}>{heading}</Text>
                  </View>
                  <Ionicons name="musical-notes" color={c.mainInk} size={32} />
                </View>
                <Text style={[s.text, ui.onBanner]}>{local(current.goal, lang)}</Text>
              </View>
              {last && !visible.some((l) => l.id === last.lesson.id) ? (
                <Tap
                  selected
                  icon="play"
                  label={tr('Продолжить · ', 'Resume · ') + local(last.lesson.title, lang)}
                  onPress={() => onOpen(last.lesson, { preview: last.preview })}
                />
              ) : null}
              {index === lessons.length ? (
                <Text style={s.name}>
                  {tr(
                    'Финал! В практике открыто повторение дня.',
                    'You reached the finale! Daily refresh is now available.'
                  )}
                </Text>
              ) : null}
              <View style={ui.trail}>
                {node(visible[0], 0)}
                <View style={ui.middle}>
                  <View style={ui.host}>
                    <Performer
                      key={actor}
                      presenter={{ id: actor, reduced }}
                      size={107}
                      onPoke={release}
                    />
                    <Text style={s.small}>{cast[actor].short}</Text>
                  </View>
                  {node(visible[1], 1)}
                </View>
                {node(visible[2], 2)}
              </View>
              <View style={[s.row, { justifyContent: 'space-between' }]}>
                <Tap
                  icon="chevron-back"
                  disabled={!unit}
                  label={tr('Назад', 'Back')}
                  onPress={() => setUnit(unit - 1)}
                />
                {unit !== Math.min(8, Math.floor(index / 3)) ? (
                  <Tap
                    icon="locate"
                    label={tr('Мой урок', 'Current')}
                    onPress={() => setUnit(Math.min(8, Math.floor(index / 3)))}
                  />
                ) : null}
                <Tap
                  disabled={unit === 8}
                  label={tr('Дальше →', 'Next →')}
                  onPress={() => setUnit(unit + 1)}
                />
              </View>
              {!skipped && index < 9 ? (
                <Tap
                  label={tr('Тест для перехода к разделу 4', 'Test out to unit 4')}
                  icon="play-forward"
                  onPress={() => onOpen(placement)}
                />
              ) : null}
            </>
          ) : tab === 'all' ? (
            <>
              <Text style={s.title}>{tr('Все уроки', 'All lessons')}</Text>
              <Text style={s.small}>
                {tr(
                  'Будущие уроки можно попробовать без зачёта.',
                  'You can try upcoming lessons without course credit.'
                )}
              </Text>
              {lessons.map((l, i) => (
                <React.Fragment key={l.id}>
                  {i % 3 === 0 ? (
                    <Text style={[s.tag, { marginTop: 10 }]}>
                      {tr('Раздел ', 'Unit ')}
                      {1 + i / 3} · {['Spotkania', 'Miasto', 'Sąsiedzi'][(i / 3) % 3]}
                    </Text>
                  ) : null}
                  {row(l)}
                </React.Fragment>
              ))}
            </>
          ) : (
            <>
              <Text style={s.title}>{tr('Практика', 'Practice')}</Text>
              {clips ? (
                <VoicePreview clips={clips} lang={lang} reduced={reduced} />
              ) : (
                <Text style={s.small}>{tr('Загружаем голоса…', 'Loading voices…')}</Text>
              )}
              {extra.filter((l) => !timers[l.id]).map(row)}
              {library.length > 0 ? (
                <>
                  <Text style={s.tag}>{tr('Библиотека', 'Library')}</Text>
                  {library.map(row)}
                </>
              ) : null}
              <Text style={s.tag}>{tr('Испытания', 'Challenges')}</Text>
              {extra.filter((l) => timers[l.id]).map(row)}
              {row(placement)}
            </>
          )}
        </View>
      </ScrollView>
      <View
        style={[
          s.head,
          { borderTopWidth: 1, borderColor: line, justifyContent: 'space-around', gap: 0 },
        ]}
      >
        {actions.map(([key, label]) => (
          <Tap
            key={key}
            label={label}
            selected={key === tab}
            onPress={() => onTab(key)}
            style={{ paddingHorizontal: 9 }}
          />
        ))}
      </View>
    </>
  );
}

const ui = StyleSheet.create({
  banner: {
    borderRadius: 21,
    padding: 16,
    gap: 8,
    backgroundColor: green,
    borderBottomWidth: 5,
    borderColor: c.mainLip,
  },
  onBanner: { color: c.mainInk },
  trail: { width: '100%', alignSelf: 'center', maxWidth: 368, gap: 5 },
  middle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  node: { width: '58%', maxWidth: 202 },
  step: { alignItems: 'center', gap: 3 },
  start: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    backgroundColor: gold,
    color: c.goldInk,
    ...display,
    borderRadius: 11,
    overflow: 'hidden',
  },
  host: { width: '40%', alignItems: 'center' },
  ring: {
    width: 88,
    height: 83,
    borderRadius: 46,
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
    borderColor: c.mainLip,
    backgroundColor: green,
  },
  locked: { backgroundColor: c.soft, borderColor: line },
  done: { backgroundColor: gold, borderColor: c.goldLip },
  badge: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItem: {
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: line,
    backgroundColor: c.card,
    overflow: 'hidden',
  },
});
