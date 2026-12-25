import React, { useEffect, useState } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Mascot } from '../mascots/Mascot';
import { cast } from '../mascots/cast';
import { actors, type Lang } from './schema';
import { isActor } from './tale';
import { c } from '../ui/paint';
import { useVoice } from './voice';
import { examples, soundcheck } from './voice-profiles';
import { green, pale, s, Tap } from './design';

type Props = { clips: Record<string, string>; lang: Lang; reduced?: boolean };

export function VoicePreview({ clips, lang, reduced }: Props) {
  const voice = useVoice(() => {}, clips);
  const [scene, setScene] = useState(true);
  const lines = scene ? soundcheck : examples;
  const [index, setIndex] = useState(0);
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const active = voice.activeLine ? lines.indexOf(voice.activeLine) : -1;
  const current = active < 0 ? index : active;
  useEffect(() => {
    if (active >= 0) setIndex(active);
  }, [active]);
  const [who, line] = lines[current];
  const actor = isActor(who) ? who : 'karolina';
  const id = actors[actor];
  const name = cast[id].short;

  function move(delta: number) {
    const next = (current + delta + lines.length) % lines.length;
    setIndex(next);
    voice.speak([lines[next]]);
  }
  return (
    <View style={s.card}>
      <View style={s.row}>
        <Text style={[s.name, { flex: 1 }]}>{tr('Голоса героев', 'Meet the voices')}</Text>
        <Tap
          icon={voice.speaking ? 'stop' : 'play'}
          selected
          label={voice.speaking ? tr('Стоп', 'Stop') : tr('Слушать всех', 'Play all')}
          onPress={voice.speaking ? voice.stop : () => voice.speak(lines)}
        />
      </View>
      <View style={styles.switcher}>
        {[true, false].map((isScene) => (
          <Pressable
            key={String(isScene)}
            accessibilityRole="tab"
            aria-selected={scene === isScene}
            onPress={() => {
              if (scene === isScene) return;
              voice.stop();
              setIndex(0);
              setScene(isScene);
            }}
            style={[styles.tab, scene === isScene && styles.selected]}
          >
            <Text style={[s.small, { textAlign: 'center' }, scene === isScene && s.link]}>
              {isScene ? tr('Проверка звука', 'Sound check') : tr('Из уроков', 'Lesson clips')}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={tr('Послушать · ', 'Hear · ') + name}
        onPress={() => voice.speak([lines[current]])}
        style={({ pressed }) => [s.row, { minHeight: 116, opacity: pressed ? 0.7 : 1 }]}
      >
        <View style={[styles.badge, { backgroundColor: cast[id].color }]}>
          <Mascot
            key={actor}
            presenter={{ id, reduced }}
            size={82}
            reaction={voice.speaking ? 'welcome' : 'idle'}
          />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <View style={s.row}>
            <Text style={s.tag} accessibilityLiveRegion="polite">
              {name}
            </Text>
            <Ionicons accessible={false} color={green} name="volume-medium" size={18} />
          </View>
          <Text style={s.text}>{line}</Text>
        </View>
      </Pressable>
      <View style={[s.row, { justifyContent: 'center' }]}>
        {([-1, 1] as const).map((delta) => (
          <React.Fragment key={delta}>
            {delta === 1 ? (
              <Text style={[s.small, { minWidth: 52, textAlign: 'center' }]}>
                {current + 1} / {lines.length}
              </Text>
            ) : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                delta === 1
                  ? tr('Следующий голос', 'Next voice')
                  : tr('Предыдущий голос', 'Previous voice')
              }
              onPress={() => move(delta)}
              style={({ pressed }) => [
                s.close,
                { borderRadius: 22, backgroundColor: pressed ? pale : 'transparent' },
              ]}
            >
              <Ionicons
                color={green}
                size={22}
                name={delta === 1 ? 'chevron-forward' : 'chevron-back'}
              />
            </Pressable>
          </React.Fragment>
        ))}
      </View>
      {voice.error ? (
        <Text accessibilityRole="alert" style={s.error}>
          {tr('Не удалось воспроизвести запись.', 'Audio unavailable.')}
        </Text>
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  switcher: { flexDirection: 'row', borderRadius: 13, backgroundColor: c.soft, padding: 3 },
  tab: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderRadius: 11,
  },
  selected: { backgroundColor: c.card, borderColor: c.outline, borderWidth: 1 },
  badge: {
    width: 84,
    height: 84,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
