import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { green, line, muted, pale, type Glyph } from '../concert/design';
import type { Lang } from '../concert/schema';

export type Tab = 'path' | 'practice';

/** The path and the practice beside it. The badge counts the mistakes that are left. */
export function Tabs({
  tab,
  lang,
  mistakes,
  onTab,
}: {
  tab: Tab;
  lang: Lang;
  mistakes: number;
  onTab: (tab: Tab) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  function item(id: Tab, icon: Glyph, label: string, count = 0) {
    const selected = id === tab;
    return (
      <Pressable
        accessibilityRole="tab"
        accessibilityLabel={
          label + (count ? ' · ' + tr('ошибок: ', 'mistakes: ') + String(count) : '')
        }
        accessibilityState={{ selected }}
        onPress={() => onTab(id)}
        style={[ui.tab, selected && ui.selected]}
      >
        <Ionicons name={icon} size={22} color={selected ? green : muted} />
        <Text style={[ui.label, selected && { color: green }]}>{label}</Text>
        {count ? <Text style={ui.badge}>{count}</Text> : null}
      </Pressable>
    );
  }
  return (
    <View style={ui.bar}>
      <View accessibilityRole="tablist" style={ui.tabs}>
        {item('path', 'map', tr('Учиться', 'Learn'))}
        {item('practice', 'barbell', tr('Практика', 'Practice'), mistakes)}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  bar: { borderTopWidth: 1, borderColor: line, backgroundColor: 'white', padding: 8 },
  tabs: { flexDirection: 'row', gap: 8, width: '100%', maxWidth: 420, alignSelf: 'center' },
  tab: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 14,
  },
  selected: { backgroundColor: pale },
  label: { fontSize: 16, fontWeight: '700', color: muted },
  badge: {
    minWidth: 24,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 12,
    overflow: 'hidden',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '800',
    color: 'white',
    backgroundColor: '#a34f25',
  },
});
