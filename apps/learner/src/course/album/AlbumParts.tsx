import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { release } from '../../concert/keys';
import { actors, bi, local, type Label, type Lang } from '../../concert/schema';
import type { MascotId } from '../../mascots/assignment';
import { cast } from '../../mascots/cast';
import { Mascot, Performer } from '../../mascots/Mascot';
import type { Doing } from '../../mascots/show';
import { Bubble, Said } from '../../ui/Bubble';
import { motion, web } from '../../ui/motion';
import { c, display, displaySmall } from '../../ui/paint';
import { Span, Text, TextInput } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import { hundreds } from '../themes/index';
import { filters, shelves, type AlbumUnit, type Filter } from './collection';

const kinds: Record<Filter, { name: Label; ground: string; ink: string }> = {
  all: { name: bi('Все', 'All'), ground: c.soft, ink: c.ink },
  fresh: { name: bi('Новые', 'New'), ground: c.freshSoft, ink: c.fresh },
  due: { name: bi('Вспомнить', 'Recall'), ground: c.goldSoft, ink: c.goldText },
  known: { name: bi('Знаю', 'Known'), ground: c.right, ink: c.rightInk },
};

export function Search({
  text,
  lang,
  onText,
  onSubmit,
}: {
  text: string;
  lang: Lang;
  onText: (text: string) => void;
  onSubmit: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  return (
    <View>
      <TextInput
        value={text}
        onChangeText={onText}
        onSubmitEditing={onSubmit}
        accessibilityLabel={tr('Найти слово', 'Find a word')}
        placeholder={tr('Слово, форма или перевод', 'Word, form or translation')}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        maxLength={60}
        style={[ui.input, !text && ui.empty]}
      />
      <View style={ui.lens} pointerEvents="none">
        <Ionicons accessible={false} name="search" size={21} color={c.muted} />
      </View>
      {text ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={tr('Очистить', 'Clear')}
          onPress={() => onText('')}
          style={ui.clear}
        >
          <Ionicons accessible={false} name="close-circle" size={22} color={c.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** How many words there are of each kind. A press shows only these. */
export function Filters({
  value,
  units,
  lang,
  onValue,
}: {
  value: Filter;
  units: AlbumUnit[];
  lang: Lang;
  onValue: (f: Filter) => void;
}) {
  const wide = useWide();
  return (
    <View accessibilityRole="radiogroup" style={ui.filters}>
      {filters.map((f) => {
        const checked = f === value;
        const count = shelves(units, f).reduce((n, u) => n + u.words.length, 0);
        const { name, ground, ink } = kinds[f];
        return (
          <Pressable
            key={f}
            accessibilityRole="radio"
            aria-checked={checked}
            accessibilityLabel={local(name, lang) + ', ' + count}
            onPress={() => onValue(f)}
            style={({ pressed }) => [
              ui.filter,
              wide && ui.wideFilter,
              motion.key,
              { backgroundColor: ground, borderColor: checked ? ink : ground },
              pressed && { transform: [{ scale: 0.95 }] },
            ]}
          >
            <Text style={[ui.count, { color: ink }]}>{count}</Text>
            <Text style={[ui.kind, wide && ui.wideKind, { color: ink }]}>{local(name, lang)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/**
 * The unit with the face of its host, and how many of its words are known. It stays at the top while
 * one looks at the pictures of the unit.
 */
export function UnitHead({ unit: { unit, n, words }, lang }: { unit: AlbumUnit; lang: Lang }) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const id = actors[unit.lessons[0]?.actor ?? 'szarlotka'];
  const asleep = words.every((w) => w.stage === 'asleep');
  const learned = words.filter((w) => w.level).length;
  return (
    <View style={ui.unit}>
      <View style={[ui.face, { backgroundColor: cast[id].color }]}>
        <Mascot
          presenter={{ id, reduced: true }}
          size={58}
          reaction={asleep ? 'doze' : 'welcome'}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.tag}>
          {n
            ? tr('Раздел ', 'Unit ') + n
            : hundreds.some((t) => t.id === unit.id)
              ? tr('Самые нужные', 'Most used')
              : tr('Из темы', 'From the theme')}
        </Text>
        <Text
          accessibilityRole="header"
          numberOfLines={1}
          style={[s.name, displaySmall, asleep && { color: c.muted }]}
        >
          {local(unit.title, lang)}
        </Text>
      </View>
      {asleep ? (
        <Ionicons accessible={false} name="moon" size={19} color={c.muted} />
      ) : (
        <View
          accessible
          accessibilityLabel={tr(
            'В памяти ' + learned + ' из ' + words.length,
            learned + ' of ' + words.length + ' in memory'
          )}
          style={ui.learned}
        >
          <Text style={ui.part}>
            {learned}
            <Span style={ui.whole}>{tr(' из ', ' of ') + words.length}</Span>
          </Text>
          <View style={ui.track}>
            <View style={[ui.fill, { width: `${(100 * learned) / words.length}%` }]} />
          </View>
        </View>
      )}
    </View>
  );
}

/** Somebody who says something below the words, or instead of them. */
export function Companion({
  id,
  doing,
  reduced,
  said,
}: {
  id: MascotId;
  doing: Doing;
  reduced?: boolean;
  said: string;
}) {
  return (
    <View style={ui.companion}>
      <Performer key={id} presenter={{ id, reduced }} size={170} doing={doing} onPoke={release} />
      <Bubble style={{ flexShrink: 1 }}>
        <Said length={100}>{said}</Said>
      </Bubble>
    </View>
  );
}

const ui = StyleSheet.create({
  input: {
    minHeight: 50,
    borderWidth: 2,
    borderColor: c.outline,
    borderRadius: 16,
    paddingVertical: 11,
    paddingLeft: 46,
    paddingRight: 48,
    fontSize: 17,
    fontWeight: '600',
    backgroundColor: c.card,
  },
  // The clear button only occupies space once typing has begun.
  empty: web({ paddingRight: 12 }),
  lens: { position: 'absolute', left: 15, top: 0, bottom: 0, justifyContent: 'center' },
  clear: {
    position: 'absolute',
    right: 3,
    top: 3,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Two of them are as wide as a picture, on a laptop each of them.
  filters: { flexDirection: 'row', gap: 8 },
  // A longer word gets a wider key.
  filter: {
    flexGrow: 1,
    flexBasis: 'auto',
    paddingHorizontal: 9,
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 2,
  },
  wideFilter: { flexDirection: 'row', alignItems: 'baseline', gap: 8, paddingTop: 14 },
  count: {
    fontSize: 20,
    lineHeight: 25,
    ...display,
    fontVariant: ['tabular-nums'],
  },
  kind: { fontSize: 14, lineHeight: 17, fontWeight: '600' },
  wideKind: { fontSize: 15, lineHeight: 21 },
  unit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingVertical: 7,
    backgroundColor: c.page,
    // The pictures go under it softly.
    ...web({ position: 'sticky', top: 0, zIndex: 2, boxShadow: '0 5px 6px var(--page)' }),
  },
  face: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', overflow: 'hidden' },
  learned: { alignItems: 'flex-end', gap: 5 },
  part: { fontSize: 15, lineHeight: 20, fontWeight: '800' },
  whole: { fontWeight: '600', color: c.muted },
  track: {
    width: 64,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: c.outline,
  },
  fill: { height: '100%', borderRadius: 3, backgroundColor: c.gold },
  companion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'center',
    maxWidth: 480,
  },
});
