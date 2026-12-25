import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { local, type Lang } from '../../concert/schema';
import { web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { useWide } from '../../ui/Theme';
import {
  sums,
  type AtlasPart,
  type AtlasState,
  type AtlasTopic,
  type AtlasUnit,
} from '../atlas.ts';
import { Sign } from '../Signs';
import { Drawn } from './Drawn';
import { Polish } from './Guide';
import { Paper } from './Paper';
import { look } from './road.ts';

const colors: Record<AtlasState, string> = {
  done: c.gold,
  now: c.main,
  open: c.rightLine,
  ahead: c.rightLine,
  planned: c.outline,
};
/** A unit a day, as the plan has it. */
const DAYS_IN_MONTH = 30.4;

/** The whole course on one sheet: what is done, what is ready, and what is still being built. */
export function Atlas({
  parts,
  lang,
  onGuide,
  onClose,
}: {
  parts: AtlasPart[];
  lang: Lang;
  onGuide: (unit: AtlasUnit) => void;
  onClose: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const [open, setOpen] = useState<string>();
  const { whole, ready, done } = sums(parts);
  const long = (n: number) => n.toLocaleString(lang === 'ru' ? 'ru' : 'en');
  const months = Math.round(whole.units / DAYS_IN_MONTH);
  const numbers: [number, string][] = [
    [whole.topics, tr('тем', 'topics')],
    [whole.units, tr('разделов', 'units')],
    [whole.lessons, tr('уроков', 'lessons')],
    [Math.round(whole.tasks / 1000) * 1000, tr('заданий', 'exercises')],
  ];
  const legend: [AtlasState, string][] = [
    ['done', tr('Пройдено: ', 'Done: ') + done],
    ['ahead', tr('Готово: ', 'Ready: ') + ready.lessons],
    ['planned', tr('Строится: ', 'To come: ') + long(whole.lessons - ready.lessons)],
  ];
  const card = (topic: AtlasTopic) => (
    <TopicCard
      key={topic.id}
      {...{ topic, lang }}
      open={open === topic.id}
      onPress={() => setOpen(open === topic.id ? undefined : topic.id)}
      onGuide={onGuide}
    />
  );
  return (
    <Paper lang={lang} width={1080} onClose={onClose}>
      <View style={[ui.page, wide && ui.widePage]}>
        <View style={{ gap: 4, paddingRight: 48 }}>
          <Text accessibilityRole="header" style={s.title}>
            {tr('Весь курс', 'The whole course')}
          </Text>
          <Text style={s.text}>
            {tr(
              `От уверенного B1 до верхнего B2. По разделу в день – примерно ${months} месяцев.`,
              `From a solid B1 to upper B2. At a unit a day it takes about ${months} months.`
            )}
          </Text>
        </View>
        <View style={ui.numbers}>
          {numbers.map(([n, name]) => (
            <View key={name} style={ui.number}>
              <Text style={[ui.digits, wide && ui.wideDigits]}>{long(n)}</Text>
              <Text style={s.small}>{name}</Text>
            </View>
          ))}
        </View>
        <View style={{ gap: 10 }}>
          <Mosaic parts={parts} />
          <View style={ui.legend}>
            {legend.map(([state, text]) => (
              <View key={state} style={ui.entry}>
                <View style={[ui.square, { backgroundColor: colors[state] }]} />
                <Text style={s.small}>{text}</Text>
              </View>
            ))}
            <Text style={s.small}>{tr('Квадратик – один урок.', 'One square is one lesson.')}</Text>
          </View>
        </View>
        {parts.map((part) => (
          <View key={part.n} style={{ gap: 14 }}>
            <View style={{ gap: 3 }}>
              <Text style={s.tag}>
                {tr('Часть ', 'Part ')}
                {part.n} · {local(part.level, lang)}
              </Text>
              <Text accessibilityRole="header" style={s.title}>
                {local(part.title, lang)}
              </Text>
              <Text style={s.text}>{local(part.doing, lang)}</Text>
            </View>
            {wide ? (
              <View style={ui.columns}>
                {[0, 1].map((side) => (
                  <View key={side} style={ui.column}>
                    {part.topics.filter((_, i) => i % 2 === side).map(card)}
                  </View>
                ))}
              </View>
            ) : (
              <View style={{ gap: 10 }}>{part.topics.map(card)}</View>
            )}
          </View>
        ))}
      </View>
    </Paper>
  );
}

const CELL = 10;
/**
 * Every lesson of the course as a small square: a part is a band, a unit is a column in it, and its
 * six lessons go down.
 */
function Mosaic({ parts }: { parts: AtlasPart[] }) {
  const columns = parts[0].topics.length * parts[0].topics[0].units.length;
  const rows = parts[0].topics[0].units[0].lessons.length;
  const band = rows * CELL + 8;
  const [width, height] = [columns * CELL, parts.length * band - 8];
  const art = useCallback(
    (scope: string) => {
      const cell = (color: string, x: number, y: number) =>
        `<rect x="${x + 1}" y="${y + 1}" width="${CELL - 2}" height="${CELL - 2}" rx="2" fill="${color}"/>`;
      return (
        `<defs><pattern id="${scope}cell" width="${CELL}" height="${CELL}" patternUnits="userSpaceOnUse">` +
        cell(colors.planned, 0, 0) +
        '</pattern></defs>' +
        parts
          .map(({ topics }, i) => {
            const built = topics
              .flatMap((t) => t.units)
              .flatMap(({ lessons }, x) =>
                lessons.map(({ state }, y) =>
                  state === 'planned' ? '' : cell(colors[state], x * CELL, y * CELL)
                )
              );
            // What is ready lies on a clear ground, not on the pattern.
            const ready = built.findLastIndex(Boolean) + 1;
            const from = Math.ceil(ready / rows) * CELL;
            return (
              `<g transform="translate(0 ${i * band})">` +
              `<rect x="${from}" width="${width - from}" height="${rows * CELL}" fill="url(#${scope}cell)"/>` +
              built.join('') +
              '</g>'
            );
          })
          .join('')
      );
    },
    [parts, band, rows, width]
  );
  return (
    <View aria-hidden style={{ width: '100%', aspectRatio: width / height }}>
      <Drawn art={art} box={`0 0 ${width} ${height}`} width="100%" height="100%" />
    </View>
  );
}

/** A topic, and when it is pressed, its units. */
function TopicCard({
  topic,
  lang,
  open,
  onPress,
  onGuide,
}: {
  topic: AtlasTopic;
  lang: Lang;
  open: boolean;
  onPress: () => void;
  onGuide: (unit: AtlasUnit) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { n, title, about, units, ready, exam, example } = topic;
  const known = units.some((u) => u.title);
  const lessons = units.flatMap((u) => u.lessons);
  const done = lessons.filter((l) => l.state === 'done').length;
  return (
    <View style={[ui.card, ready && { borderColor: c.rightLine }]}>
      <Pressable
        accessibilityRole="button"
        aria-expanded={open}
        onPress={onPress}
        style={({ pressed }) => [ui.head, pressed && { backgroundColor: c.soft }]}
      >
        <View style={[ui.place, ready && { backgroundColor: c.right }]}>
          <Text style={[ui.digit, ready && { color: c.rightInk }]}>{n}</Text>
        </View>
        <View style={ui.grow}>
          <Text style={s.name}>{local(title, lang)}</Text>
          <Text style={s.small}>
            {ready
              ? tr(
                  `Готово · пройдено ${done} из ${lessons.length}`,
                  `Ready · ${done} of ${lessons.length} done`
                )
              : about
                ? local(about, lang)
                : tr('Строится', 'To come')}
          </Text>
          {exam ? <Text style={ui.exam}>{tr('тема экзамена B2', 'a B2 exam topic')}</Text> : null}
        </View>
        <Ionicons
          accessible={false}
          name={open ? 'chevron-up' : 'chevron-down'}
          size={20}
          color={c.muted}
        />
      </Pressable>
      {open ? (
        <View style={ui.units}>
          {example ? <Text style={[s.text, ui.example]}>{example}</Text> : null}
          {known ? (
            units.map((unit) => (
              <Pressable
                key={unit.id}
                accessibilityRole="button"
                onPress={() => onGuide(unit)}
                style={({ pressed }) => [ui.unit, pressed && { backgroundColor: c.soft }]}
              >
                <Text style={[ui.digit, ui.order]}>{unit.n}</Text>
                <View style={ui.grow}>
                  <Text style={s.text}>{local(unit.title!, lang)}</Text>
                  {unit.grammar ? (
                    <Text style={s.small}>
                      <Polish text={local(unit.grammar, lang)} />
                    </Text>
                  ) : null}
                  <Signs unit={unit} />
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={s.small}>
              {tr(
                '5 разделов, 30 уроков. Подробности распишем перед началом части.',
                '5 units, 30 lessons. The details are written before the part begins.'
              )}
            </Text>
          )}
        </View>
      ) : null}
    </View>
  );
}

/** The six lessons of a unit by their signs. */
const Signs = ({ unit: { lessons } }: { unit: AtlasUnit }) => (
  <View style={ui.signs}>
    {lessons.map(({ kind, state }, i) => {
      const { sign, ink, ground } = look(kind, i === lessons.length - 1);
      const planned = state === 'planned';
      const color = state === 'done' ? c.goldInk : state === 'now' ? c.mainInk : c[ink];
      const body = state === 'done' ? c.gold : state === 'now' ? c.main : c[ground];
      return (
        <View key={i} style={[ui.sign, planned ? ui.chalk : { backgroundColor: body }]}>
          <Sign name={sign} size={15} color={planned ? c.muted : color} />
        </View>
      );
    })}
  </View>
);

const ui = StyleSheet.create({
  page: { gap: 26, paddingHorizontal: 16, paddingTop: 22, paddingBottom: 30 },
  widePage: { gap: 32, paddingHorizontal: 36, paddingTop: 30, paddingBottom: 40 },
  numbers: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 },
  number: { flexGrow: 1, flexBasis: '22%', minWidth: 80 },
  digits: { fontSize: 25, lineHeight: 32, ...display, color: c.ink },
  wideDigits: { fontSize: 38, lineHeight: 46 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 4 },
  entry: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  square: { width: 13, height: 13, borderRadius: 4 },
  columns: { flexDirection: 'row', gap: 14 },
  column: { flex: 1, gap: 12 },
  card: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: c.outline,
    overflow: 'hidden',
    backgroundColor: c.card,
    // The browser does not draw what is out of sight.
    ...web({ contentVisibility: 'auto', containIntrinsicSize: 'auto 82px' }),
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  place: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.soft,
  },
  digit: { fontSize: 16, lineHeight: 21, fontWeight: '800', color: c.muted },
  grow: { flex: 1 },
  exam: { fontSize: 14, lineHeight: 19, fontWeight: '700', color: c.goldText },
  units: { gap: 4, paddingHorizontal: 12, paddingBottom: 14 },
  example: { paddingBottom: 4, fontWeight: '700' },
  unit: { flexDirection: 'row', gap: 10, padding: 6, borderRadius: 14 },
  order: { width: 26, textAlign: 'center', paddingTop: 2 },
  signs: { flexDirection: 'row', gap: 6, marginTop: 6 },
  sign: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chalk: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.edge },
});
