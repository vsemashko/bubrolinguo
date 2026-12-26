import React, { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { local, type Lang } from '../../concert/schema';
import { s } from '../../concert/design';
import { motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Span, Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import type { Forms } from '../dictionary';
import { ending, isLong, tables, type Cell } from './paradigm';
import type { Say } from './WordParts';

/** Every form of a word, each in a few words of its own. A tap reads them aloud. */
export function FormsTable({
  name,
  forms,
  lang,
  say,
}: {
  name: string;
  forms: Forms;
  lang: Lang;
  say: Say;
}) {
  const split = useMemo(() => ending(forms), [forms]);
  const all = useMemo(() => tables(forms, name), [forms, name]);
  const wide = useWide();
  // Long phrases are broken in the same place everywhere: before the form.
  const apart = !wide && all.some(isLong);

  function one({ before, forms: usual, after }: Cell, bare: boolean) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[before, usual.join(' / '), after].filter(Boolean).join(' ')}
        onPress={() => say([before, usual[0], after].filter(Boolean).join(' '))}
        style={({ pressed }) => [ui.cell, bare && ui.bare, motion.key, pressed && ui.pressed]}
      >
        {apart && !bare && before ? <Text style={ui.before}>{before}</Text> : null}
        {usual.map((form, i) => (
          <Text key={form} style={ui.phrase}>
            {apart || bare || !before ? null : before + ' '}
            <Changing parts={split(form)} />
            {after ? ' ' + after : ''}
            {i ? <Span style={ui.also}>{lang === 'ru' ? '  тоже' : '  also'}</Span> : null}
          </Text>
        ))}
      </Pressable>
    );
  }

  return (
    <View style={ui.tables}>
      {all.map((table) => (
        <View key={local(table.title, 'en')} style={ui.table}>
          {table.columns ? (
            <View style={[ui.row, ui.columns]}>
              {table.columns.map((column) => (
                <Text key={local(column, 'en')} style={[s.tag, ui.column]}>
                  {local(column, lang)}
                </Text>
              ))}
            </View>
          ) : (
            <Text style={ui.title}>{local(table.title, lang)}</Text>
          )}
          {table.rows.map((row, i) => (
            <View key={i} style={[ui.line, i > 0 && ui.ruled]}>
              {row.ask ? (
                <Text style={ui.ask}>
                  {row.ask}
                  <Span style={ui.before}>
                    {'  ' + [...new Set(row.cells.map((cell) => cell!.before))].join(' / ') + '…'}
                  </Span>
                </Text>
              ) : null}
              <View style={ui.row}>
                {row.cells.map((cell, n) => (
                  <View key={n} style={ui.column}>
                    {cell ? one(cell, !!row.ask) : null}
                  </View>
                ))}
              </View>
            </View>
          ))}
          {table.note ? <Text style={[s.small, ui.note]}>{local(table.note, lang)}</Text> : null}
        </View>
      ))}
    </View>
  );
}

/** What stays the same in ink, and what changes in colour. */
const Changing = ({ parts }: { parts: [string, string][] }) => (
  <>
    {parts.map(([stem, end], i) => (
      <Span key={i} style={ui.stem}>
        {(i ? ' ' : '') + stem}
        <Span style={ui.end}>{end}</Span>
      </Span>
    ))}
  </>
);

const ui = StyleSheet.create({
  tables: { gap: 12 },
  table: { borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, backgroundColor: c.soft },
  title: { fontSize: 15, lineHeight: 21, fontWeight: '800', paddingBottom: 4 },
  row: { flexDirection: 'row', gap: 12 },
  columns: { paddingBottom: 4 },
  column: { flex: 1, minWidth: 0 },
  line: { paddingVertical: 1 },
  ruled: { borderTopWidth: 1.5, borderColor: c.outline },
  ask: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: c.muted, paddingTop: 7 },
  cell: { minHeight: 44, paddingVertical: 4, justifyContent: 'center', borderRadius: 10 },
  bare: { justifyContent: 'flex-start', paddingTop: 1 },
  pressed: { opacity: 0.6 },
  phrase: { fontSize: 17, lineHeight: 23, fontWeight: '500', color: c.muted },
  before: { fontSize: 15, lineHeight: 20, fontWeight: '500', color: c.muted },
  stem: { fontWeight: '700', color: c.ink },
  end: { fontWeight: '800', color: c.fresh },
  also: { fontSize: 14, fontWeight: '600' },
  note: { paddingTop: 6 },
});
