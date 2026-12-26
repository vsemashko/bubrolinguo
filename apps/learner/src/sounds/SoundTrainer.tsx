import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Close, s } from '../concert/design';
import { useKeys } from '../concert/keys';
import { actors, type Lang } from '../concert/schema';
import { load, save } from '../concert/store';
import { Window } from '../course/hub/Window';
import { Performer } from '../mascots/Mascot';
import { Bubble, Loud } from '../ui/Bubble';
import { Key, Pill } from '../ui/Key';
import { c, display, displaySmall } from '../ui/paint';
import { Text } from '../ui/Text';
import { useFlat } from '../ui/Theme';
import { useWayBack } from '../ui/useWayBack';
import { ExampleKey, fragment, line, say, tip, useExamples, VoiceError } from './Examples';
import { Round } from './Round';
import {
  adjacent,
  families,
  familyOf,
  groups,
  remember,
  reminderKey,
  reminders,
  review,
  targets,
  type Family,
  type Group,
  type Mode,
  type Turn,
} from './training';

type Props = { lang: Lang; reduced?: boolean; onClose: () => void };
type Run = { mode: Mode; order: number[] };
const karolina = actors.karolina;

/** No lesson, answer log, course grade or course profile is opened by the trainer. */
export function SoundTrainer({ owner, ...props }: Props & { owner: string }) {
  const key = reminderKey(owner);
  const [notes, setNotes] = useState(() => {
    try {
      return reminders(load(key));
    } catch {
      return [];
    }
  });
  const [group, setGroup] = useState(() => {
    const requested =
      typeof window !== 'undefined' && new URLSearchParams(window.location?.search).get('sounds');
    return groups.find((g) => g.id === requested) ?? review(notes, Date.now())?.group ?? groups[0];
  });
  const family = familyOf(group);
  const due = review(notes, Date.now(), family.groups);
  const [run, setRun] = useState<Run>();
  const [saved, setSaved] = useState(true);
  const leave = () => setRun(undefined);
  useWayBack(props.onClose);
  useKeys((key) => {
    if (key !== 'Escape') return;
    if (run) leave();
    else props.onClose();
    return true;
  });
  function start(mode: Mode, first = 0) {
    setRun({ mode, order: targets(group, mode, first) });
  }
  function keep(turn: Turn) {
    const next = remember(notes, group, turn, Date.now());
    if (next === notes) return;
    setNotes(next);
    try {
      save(key, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  return (
    <SafeAreaView style={s.root}>
      {run ? (
        <Round
          {...props}
          {...run}
          group={group}
          onClose={leave}
          start={start}
          keep={keep}
          saved={saved}
          nextGroup={() => {
            setGroup(groups[(groups.indexOf(group) + 1) % groups.length]);
            leave();
          }}
        />
      ) : (
        <Explore
          key={group.id}
          {...props}
          group={group}
          family={family}
          start={start}
          choose={(f) => setGroup(review(notes, Date.now(), f.groups)?.group ?? f.groups[0])}
          move={(step) => setGroup(adjacent(group, step))}
          due={due?.group === group ? due : undefined}
        />
      )}
    </SafeAreaView>
  );
}

function Explore({
  group,
  family,
  choose,
  start,
  move,
  lang,
  reduced,
  onClose,
  due,
}: Props & {
  group: Group;
  family: Family;
  choose: (family: Family) => void;
  start: (mode: Mode, first?: number) => void;
  move: (step: number) => void;
  due: ReturnType<typeof review>;
}) {
  const tr = say(lang);
  const voice = useExamples(group);
  const { width, height } = useWindowDimensions();
  const compact = height < 735;
  const flat = useFlat();
  const low = !flat && height < 640;
  const [first, select] = useState<number | undefined>(due?.first);
  const { words } = group;
  const picked = first === undefined ? undefined : words[first];
  const active = voice.activeLine?.[1];
  const playing = words.findIndex((w) => active === w.word || active === fragment(w)[1]);
  const number = family.groups.indexOf(group) + 1;
  const playAll = (slow = false) => voice.speak(words.map(line), slow);
  const sounds = words.map((w) => w.sound).join(' · ');
  const compare = {
    accessibilityRole: 'button' as const,
    accessibilityLabel: tr('Послушать все слова', 'Play all words'),
    onPress: () => playAll(),
  };
  function pick(i: number) {
    select(i);
    voice.speak([line(words[i])]);
  }
  return (
    <>
      <ScrollView contentContainerStyle={[s.center, compact && ui.shortPage]}>
        <View style={[s.wrap, ui.wrap, compact && ui.short, flat && ui.columns]}>
          <View style={[ui.wrap, compact && ui.short, flat && s.body]}>
            <View style={s.row}>
              <Close label={tr('К занятиям', 'Back to practice')} onPress={onClose} />
              <Text style={[s.title, s.body]} accessibilityRole="header">
                {tr('Тренажёр звуков', 'Sound trainer')}
              </Text>
            </View>
            <View
              accessibilityRole="radiogroup"
              accessibilityLabel={tr('Выбери звуки', 'Choose sounds')}
              style={ui.tabs}
            >
              {families.map((f) => {
                const current = family === f;
                return (
                  <Pressable
                    accessibilityRole="radio"
                    accessibilityLabel={f.sounds.join(' · ')}
                    aria-checked={current}
                    key={f.sounds[0]}
                    onPress={() => {
                      if (!current) choose(f);
                    }}
                    style={[ui.tab, current && ui.selected]}
                  >
                    <Text
                      numberOfLines={1}
                      style={[ui.tabName, width < 360 && ui.tightTab, current && ui.selectedText]}
                    >
                      {f.sounds.join('·')}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {low ? null : (
              <Window
                id={karolina}
                moving={reduced === false}
                below={42}
                style={[ui.window, compact && ui.shortWindow]}
              >
                <View style={[ui.figure, compact && ui.shortFigure]}>
                  <Performer
                    presenter={{ id: karolina, reduced }}
                    size="fill"
                    doing="mic"
                    talking={voice.speaking}
                  />
                </View>
                <Pressable {...compare}>
                  <Bubble style={ui.bubble}>
                    <Text style={ui.sounds}>{sounds}</Text>
                    <View style={ui.line}>
                      <Loud on={voice.speaking} />
                      <Text style={ui.listen}>{tr('Сравнить', 'Compare')}</Text>
                    </View>
                  </Bubble>
                </Pressable>
              </Window>
            )}
            <View style={ui.pager}>
              <Pill
                bare
                icon="chevron-back"
                label={tr('Предыдущая группа', 'Previous group')}
                onPress={() => move(-1)}
                color={c.main}
              />
              {low ? (
                <Pressable {...compare} style={[ui.line, ui.smallCompare]}>
                  <Loud on={voice.speaking} />
                  <Text style={ui.listen}>{sounds}</Text>
                </Pressable>
              ) : null}
              <Text style={s.small} accessibilityLiveRegion="polite">
                {low
                  ? number + '/' + family.groups.length
                  : tr('Набор ', 'Set ') + number + tr(' из ', ' of ') + family.groups.length}
              </Text>
              <Pill
                bare
                icon="chevron-forward"
                label={tr('Следующая группа', 'Next group')}
                onPress={() => move(1)}
                color={c.main}
              />
            </View>
          </View>
          <View style={[ui.wrap, compact && ui.short, flat && s.body]}>
            {due ? (
              <Text style={ui.reminder}>
                {tr('Пора повторить ', 'Time to practise ') +
                  due.due.sound +
                  tr(' в другом слове.', ' in a different word.')}
              </Text>
            ) : null}
            {words.map((word, i) => (
              <ExampleKey
                key={word.word}
                item={word}
                lang={lang}
                tone={(active ? playing === i : i === first) ? 'chosen' : 'plain'}
                playing={playing === i}
                onPress={() => pick(i)}
              />
            ))}
            <View style={ui.actions}>
              <Pill
                label={tr('Медленно', 'Slowly')}
                icon="speedometer-outline"
                onPress={() => (picked ? voice.speak([line(picked)], true) : playAll(true))}
                color={c.soundText}
              />
              <Pill
                label={
                  picked
                    ? tr('Звук «' + picked.sound + '»', 'Sound “' + picked.sound + '”')
                    : tr('По звукам', 'Sound by sound')
                }
                icon="pulse"
                color={c.soundText}
                onPress={() => voice.speak((picked ? [picked, picked] : words).map(fragment))}
              />
            </View>
            <VoiceError error={voice.error} lang={lang} />
            <View style={ui.tip}>
              <Ionicons accessible={false} color={c.goldText} name="bulb-outline" size={22} />
              <Text style={[s.small, s.body]} accessibilityLiveRegion="polite">
                {!picked
                  ? tr(
                      'Нажми на слово, чтобы услышать его и увидеть подсказку.',
                      'Tap a word to hear it and see a pronunciation tip.'
                    )
                  : tip(picked, lang)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={s.bottom}>
        <View style={[s.wrap, ui.actions]}>
          <Key
            tone="chosen"
            accessibilityLabel={tr('На слух', 'Listen')}
            onPress={() => start('hear')}
            style={[ui.action, width < 360 && ui.narrow]}
          >
            {width >= 360 ? (
              <Ionicons accessible={false} name="ear" color={c.soundText} size={22} />
            ) : null}
            <Text style={[ui.label, { color: c.soundText }]}>{tr('На слух', 'Listen')}</Text>
          </Key>
          <Key
            tone="main"
            accessibilityLabel={tr('Произнести', 'Speak')}
            onPress={() => start('say', first)}
            style={[ui.action, width < 360 && ui.narrow]}
          >
            {width >= 360 ? (
              <Ionicons accessible={false} name="mic" color={c.mainInk} size={22} />
            ) : null}
            <Text style={[ui.label, { color: c.mainInk }]}>{tr('Произнести', 'Speak')}</Text>
          </Key>
        </View>
      </View>
    </>
  );
}

const ui = StyleSheet.create({
  wrap: { gap: 10 },
  shortPage: { paddingVertical: 4 },
  short: { gap: 6 },
  columns: { maxWidth: 940, flexDirection: 'row', gap: 22 },
  narrow: { paddingHorizontal: 3 },
  tabs: { flexDirection: 'row', backgroundColor: c.soft, borderRadius: 17, padding: 3, gap: 2 },
  tab: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    minHeight: 42,
    paddingHorizontal: 3,
  },
  tabName: { fontSize: 17, lineHeight: 22, ...displaySmall, color: c.muted },
  tightTab: { fontSize: 15 },
  selected: { backgroundColor: c.main },
  selectedText: { color: c.mainInk },
  shortWindow: { minHeight: 114, paddingVertical: 8 },
  shortFigure: { maxWidth: 148 },
  window: {
    borderRadius: 26,
    minHeight: 170,
    justifyContent: 'center',
    paddingLeft: '45%',
    paddingRight: 12,
    paddingVertical: 18,
  },
  figure: {
    position: 'absolute',
    width: '61%',
    aspectRatio: 0.96,
    left: '-9%',
    bottom: '-34%',
    maxWidth: 230,
  },
  bubble: { alignSelf: 'stretch', alignItems: 'center', paddingHorizontal: 6, gap: 4 },
  sounds: { ...display, fontSize: 29, lineHeight: 39 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  smallCompare: {
    minHeight: 44,
    backgroundColor: c.soundSoft,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  listen: { fontSize: 16, fontWeight: '700', color: c.soundText },
  pager: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  action: {
    flex: 1,
    minHeight: 54,
    padding: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  label: { ...displaySmall, fontSize: 17, lineHeight: 23, textAlign: 'center', flexShrink: 1 },
  tip: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    paddingHorizontal: 6,
    paddingBottom: 8,
  },
  reminder: {
    ...StyleSheet.flatten(s.small),
    backgroundColor: c.goldSoft,
    color: c.goldText,
    padding: 10,
    borderRadius: 12,
  },
});
