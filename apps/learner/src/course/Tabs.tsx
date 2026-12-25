import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { Lang } from '../concert/schema';
import { motion, web } from '../ui/motion';
import { c } from '../ui/paint';
import { Text } from '../ui/Text';
import { useTheme } from '../ui/Theme';
import { TabSign, WordMark, type Tab } from './Signs';

export type { Tab };
/** How wide the tabs are when they stand at the side of the page. */
export const RAIL = 228;

type Props = {
  tab: Tab;
  lang: Lang;
  /** How many mistakes are left, and how many words are due. */
  mistakes: number;
  due: number;
  /** The memory check after a topic is waiting. */
  recall: boolean;
  onTab: (tab: Tab) => void;
};

/** The road, practice, and the dictionary: under the page on a phone, beside it on a laptop. */
export function Tabs({
  tab,
  lang,
  mistakes,
  due,
  recall,
  onTab,
  rail,
}: Props & { rail?: boolean }) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const [chosen, setChosen] = useState<Tab>();
  const names: Record<Tab, string> = {
    path: tr('Учиться', 'Learn'),
    practice: tr('Центр занятий', 'Practice hub'),
    words: tr('Словарь', 'Dictionary'),
  };
  /** What waits behind a tab. */
  const waits: Partial<Record<Tab, { count: number; label: string }>> = {
    practice: {
      count: mistakes + (recall ? 1 : 0),
      label: [
        mistakes && tr('ошибок: ', 'mistakes: ') + mistakes,
        recall && tr('проверка памяти', 'memory check'),
      ]
        .filter(Boolean)
        .join(', '),
    },
    words: { count: due, label: tr('пора вспомнить: ', 'due today: ') + due },
  };
  return (
    <View accessibilityRole="tablist" style={rail ? ui.column : ui.bar}>
      {(Object.keys(names) as Tab[]).map((id) => {
        const selected = id === tab;
        const { count = 0, label = '' } = waits[id] ?? {};
        return (
          <Pressable
            key={id}
            accessibilityRole="tab"
            accessibilityLabel={names[id] + (count ? ' · ' + label : '')}
            aria-selected={selected}
            onPress={() => {
              setChosen(id);
              onTab(id);
            }}
            style={({ pressed }) => [
              rail ? ui.row : ui.tab,
              selected && ui.selected,
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={chosen === id && motion.hop}>
              <TabSign name={id} size={rail ? 34 : 32} />
            </View>
            <Text style={[rail ? ui.word : ui.caption, selected && ui.on]}>{names[id]}</Text>
            {count ? (
              <View style={[ui.badge, id === 'words' && ui.due, rail ? ui.edge : ui.corner]}>
                <Text style={[ui.count, id === 'words' && { color: c.goldInk }]}>
                  {count > 99 ? '99+' : count}
                </Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

/** The language of the interface, and day or night. */
export function Settings({ lang, onLang }: { lang: Lang; onLang: () => void }) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { theme, toggle } = useTheme();
  return (
    <View style={ui.settings}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={tr(
          'Язык: русский. Switch to English',
          'Language: English. Перейти на русский'
        )}
        onPress={onLang}
        style={({ pressed }) => [ui.setting, pressed && { opacity: 0.6 }]}
      >
        <View style={ui.lang}>
          <Text style={ui.code}>{lang.toUpperCase()}</Text>
        </View>
      </Pressable>
      {toggle ? (
        <Pressable
          accessibilityRole="switch"
          accessibilityLabel={tr('Тёмная тема', 'Dark theme')}
          aria-checked={theme === 'dark'}
          onPress={toggle}
          style={({ pressed }) => [ui.setting, pressed && { opacity: 0.6 }]}
        >
          <Ionicons
            accessible={false}
            name={theme === 'dark' ? 'sunny' : 'moon'}
            size={24}
            color={c.muted}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

/** On a laptop everything around the page stands at its left. */
export function Rail({ onLang, ...props }: Props & { onLang: () => void }) {
  return (
    <View style={ui.rail}>
      <WordMark height={34} />
      <Tabs rail {...props} />
      <Settings lang={props.lang} onLang={onLang} />
    </View>
  );
}

const ui = StyleSheet.create({
  bar: {
    height: 66,
    flexDirection: 'row',
    borderTopWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.page,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 3,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  caption: { fontSize: 13, lineHeight: 17, fontWeight: '700', color: c.muted },
  rail: {
    width: RAIL,
    paddingTop: 22,
    paddingBottom: 16,
    paddingHorizontal: 14,
    alignItems: 'flex-start',
    borderRightWidth: 2,
    borderColor: c.outline,
  },
  column: { flex: 1, alignSelf: 'stretch', gap: 6, marginTop: 26 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    minHeight: 54,
    paddingHorizontal: 10,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { backgroundColor: c.card, borderColor: c.outline },
  word: { flex: 1, fontSize: 17, lineHeight: 24, fontWeight: '700', color: c.muted },
  on: { color: c.ink, fontWeight: '800' },
  badge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.wrongInk,
  },
  due: { backgroundColor: c.gold },
  // The name keeps the whole line.
  edge: { position: 'absolute', left: 30, top: 3 },
  corner: { position: 'absolute', left: '50%', top: 1, marginLeft: 13 },
  count: { fontSize: 13, lineHeight: 17, fontWeight: '800', color: c.wrong },
  settings: { flexDirection: 'row', alignItems: 'center', marginLeft: -3, marginRight: -10 },
  // The ring of the keyboard stays inside: there is no room for it above.
  setting: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    ...web({ outlineOffset: -3 }),
  },
  lang: {
    minWidth: 34,
    height: 26,
    paddingHorizontal: 5,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: c.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: { fontSize: 14, lineHeight: 18, fontWeight: '800', color: c.muted },
});
