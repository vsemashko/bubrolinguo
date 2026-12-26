import React, { useRef, useState, type ReactNode, type RefObject } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { hasKeys } from '../../concert/keys';
import type { Lang } from '../../concert/schema';
import { web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';

/** Between two covers. */
export const GAP = 12;

/** Covers side by side. The row goes on beyond the edge of the screen. */
export function Row({
  title,
  count,
  width,
  lang,
  row,
  above,
  children,
}: {
  title: string;
  /** How many covers there are. */
  count: number;
  /** How wide one of them is. */
  width: number;
  lang: Lang;
  row: RefObject<ScrollView | null>;
  /** What stands between the title and the covers. */
  above?: ReactNode;
  children: ReactNode;
}) {
  const wide = useWide();
  const x = useRef(0);
  const [ends, setEnds] = useState({ first: true, last: false });
  function onScroll({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) {
    const { contentOffset, contentSize, layoutMeasurement } = nativeEvent;
    x.current = contentOffset.x;
    const first = x.current < 4;
    const last = x.current + layoutMeasurement.width > contentSize.width - 4;
    if (first !== ends.first || last !== ends.last) setEnds({ first, last });
  }
  const push = (way: 1 | -1) =>
    row.current?.scrollTo({ x: Math.max(0, x.current + way * 2 * (width + GAP)), animated: true });
  const arrow = (way: 1 | -1, label: string, done: boolean): ReactNode => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label + ' · ' + title}
      disabled={done}
      onPress={() => push(way)}
      style={({ pressed }) => [ui.arrow, (pressed || done) && { opacity: done ? 0.35 : 0.6 }]}
    >
      <Ionicons
        accessible={false}
        name={way > 0 ? 'chevron-forward' : 'chevron-back'}
        size={20}
        color={c.muted}
      />
    </Pressable>
  );
  return (
    <View style={{ gap: 12 }}>
      <View style={ui.head}>
        <Text accessibilityRole="header" style={[s.name, ui.title]}>
          {title}
        </Text>
        {hasKeys && count > 3 ? (
          <>
            {arrow(-1, lang === 'ru' ? 'Назад' : 'Back', ends.first)}
            {arrow(1, lang === 'ru' ? 'Дальше' : 'More', ends.last)}
          </>
        ) : null}
      </View>
      {above}
      <ScrollView
        ref={row}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={50}
        onScroll={onScroll}
        style={[ui.row, wide && soft(ends)]}
        contentContainerStyle={ui.covers}
      >
        {children}
      </ScrollView>
    </View>
  );
}

/** On a laptop the row ends in the middle of the page, so its edges are soft where it goes on. */
const soft = ({ first, last }: { first: boolean; last: boolean }) =>
  web({
    maskImage: `linear-gradient(to right, ${first ? '#000' : 'transparent'}, #000 16px 94%, ${last ? '#000' : 'transparent'})`,
  });

const ui = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', minHeight: 32 },
  title: { flex: 1, fontSize: 22, lineHeight: 29, ...display },
  arrow: {
    width: 44,
    height: 44,
    marginVertical: -6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // The covers leave the screen at its edge, and not before.
  row: { marginHorizontal: -16 },
  covers: { gap: GAP, paddingHorizontal: 16, alignItems: 'stretch' },
});
