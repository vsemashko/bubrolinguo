import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { cap } from '../../../../../assets/scenery/town.mjs';
import { local, type Lang } from '../../concert/schema';
import { c, displaySmall } from '../../ui/paint';
import { Text } from '../../ui/Text';
import type { roadPage } from '../atlas';
import { Drawn } from './Drawn';

/** The street sign stays in reach even at the last lesson of a unit. */
export function Gate({
  page,
  n,
  completed,
  lang,
  winter,
  onGuide,
  onAtlas,
  side,
  onBack,
}: {
  page: ReturnType<typeof roadPage>;
  n: number;
  completed: string[];
  lang: Lang;
  winter: boolean;
  onGuide: () => void;
  onAtlas: () => void;
  side?: 'up' | 'down';
  onBack: () => void;
}) {
  const { topic, unit } = page.sections[n];
  const ru = lang === 'ru';
  const narrow = useWindowDimensions().width < 360;
  const position = ru
    ? `Модуль ${page.module} · Раздел ${n + 1}`
    : `Module ${page.module} · Unit ${n + 1}`;
  const title = local(topic.title, lang);
  return (
    <Plate winter={winter}>
      <View style={ui.row}>
        {side ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={ru ? 'К следующему шагу' : 'Go to the next step'}
            onPress={onBack}
            style={({ pressed }) => [ui.arrow, pressed && ui.pressed]}
          >
            <Ionicons
              accessible={false}
              name={side === 'up' ? 'arrow-up' : 'arrow-down'}
              size={25}
              color={c.enamelInk}
            />
          </Pressable>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={[ru ? 'Модули курса' : 'Course modules', position, title].join(' · ')}
          onPress={onAtlas}
          style={({ pressed }) => [ui.pick, pressed && ui.pressed]}
        >
          {side ? null : (
            <View style={ui.arrow}>
              <Ionicons accessible={false} name="map-outline" size={23} color={c.enamelInk} />
            </View>
          )}
          <View style={ui.center}>
            <View style={ui.position}>
              <Text style={ui.label}>{position}</Text>
              <Ionicons accessible={false} name="chevron-down" size={16} color={c.enamelInk} />
            </View>
            <Text numberOfLines={2} style={[ui.title, narrow && ui.narrow]}>
              {title}
            </Text>
            <View style={ui.steps}>
              {unit.lessons.map(({ id }) => (
                <View key={id} style={[ui.step, completed.includes(id) && ui.done]} />
              ))}
            </View>
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={(ru ? 'О разделе · ' : 'Unit guide · ') + local(unit.title, lang)}
          onPress={onGuide}
          style={({ pressed }) => [ui.arrow, pressed && ui.pressed]}
        >
          <Ionicons accessible={false} name="book-outline" size={23} color={c.enamelInk} />
        </Pressable>
      </View>
    </Plate>
  );
}

/** Blue enamel with a white line close to its edge, as on every street sign. */
export function Plate({
  winter,
  small,
  children,
}: {
  winter: boolean;
  small?: boolean;
  children: ReactNode;
}) {
  return (
    <View style={[ui.plate, small && ui.smallPlate]}>
      <View style={[ui.line, small && ui.smallLine]}>{children}</View>
      {winter ? (
        <View pointerEvents="none" style={[ui.snow, small && { top: -5 }]}>
          <Drawn art={snow} box="0 0 200 14" stretch width="100%" height={small ? 9 : 13} />
        </View>
      ) : null}
    </View>
  );
}
const snow = () => cap;

const ui = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 3 },
  arrow: {
    width: 44,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pick: { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 9 },
  pressed: { backgroundColor: 'rgba(255,255,255,0.12)' },
  center: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 9 },
  position: { flexDirection: 'row', gap: 5, alignItems: 'center' },
  label: { color: c.enamelInk, fontWeight: '700', fontSize: 14, lineHeight: 18 },
  title: { ...displaySmall, color: c.enamelInk, textAlign: 'center', fontSize: 19, lineHeight: 25 },
  narrow: { fontSize: 16, lineHeight: 21 },
  steps: { width: '100%', maxWidth: 250, flexDirection: 'row', gap: 4, marginTop: 5 },
  step: { flex: 1, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.32)' },
  done: { backgroundColor: c.gold },
  plate: {
    padding: 4,
    borderRadius: 14,
    backgroundColor: c.enamel,
    boxShadow: '0 6px 12px -4px rgba(16,32,48,0.35)',
  },
  smallPlate: { padding: 3, borderRadius: 10 },
  line: { borderRadius: 11, borderWidth: 2, borderColor: c.enamelInk },
  smallLine: { alignItems: 'center', paddingVertical: 3, paddingHorizontal: 12, borderRadius: 8 },
  snow: { position: 'absolute', left: 3, right: 3, top: -8 },
});
