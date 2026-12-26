import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { s } from '../../concert/design';
import { local, type Lang } from '../../concert/schema';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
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

/** Show one part at a time, with the selected topic open at its units. */
export function Atlas({
  parts,
  lang,
  selected,
  onSelect,
  onGuide,
  onClose,
}: {
  parts: AtlasPart[];
  lang: Lang;
  selected: string;
  onSelect: (id: string) => void;
  onGuide: (unit: AtlasUnit) => void;
  onClose: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const wide = useWide();
  const matches = (t: AtlasTopic) => t.units.some((u) => u.id === selected);
  const [index, setIndex] = useState(() => parts.findIndex((p) => p.topics.some(matches)));
  const part = parts[index];
  const units = part.topics.flatMap((t) => t.units);
  const available = units.filter((u) => u.unit).length;
  const [open, setOpen] = useState(() => part.topics.find(matches)?.id);
  const { whole, ready, done } = sums(parts);
  const long = (n: number) => n.toLocaleString(lang === 'ru' ? 'ru' : 'en');
  const months = Math.round(whole.units / DAYS_IN_MONTH);
  const legend: [AtlasState, string][] = [
    ['done', tr('Пройдено: ', 'Done: ') + done],
    ['ahead', tr('Готово: ', 'Ready: ') + ready.lessons],
    ['planned', tr('Строится: ', 'To come: ') + long(whole.lessons - ready.lessons)],
  ];
  return (
    <Paper
      lang={lang}
      width={680}
      onClose={onClose}
      header={
        <Text accessibilityRole="header" style={[s.title, ui.title, wide && ui.wideTitle]}>
          {tr('Модули курса', 'Course modules')}
        </Text>
      }
    >
      <View style={[ui.page, wide && ui.widePage]}>
        <View accessibilityRole="tablist" style={ui.parts}>
          {parts.map(({ n }, i) => (
            <Pressable
              key={n}
              accessibilityRole="tab"
              aria-selected={index === i}
              onPress={() => {
                setIndex(i);
                setOpen(parts[i].topics.find(matches)?.id);
              }}
              style={({ pressed }) => [
                ui.part,
                index === i && ui.chosen,
                pressed && { opacity: 0.75 },
              ]}
            >
              <Text style={[ui.partText, index === i && ui.onChosen]}>
                {tr('Модуль ', 'Module ') + n}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={{ gap: 3 }}>
          <Text style={s.tag}>
            {local(part.level, lang)} ·{' '}
            {tr(
              `Доступно ${available} из ${units.length} разделов`,
              `${available} of ${units.length} units available`
            )}
          </Text>
          <Text accessibilityRole="header" style={s.title}>
            {local(part.title, lang)}
          </Text>
          <Text style={s.text}>{local(part.doing, lang)}</Text>
        </View>
        <View style={{ gap: 10 }}>
          {part.topics.filter((topic) => topic.ready).length > 1 ? (
            <Text style={s.small}>
              {tr(
                'Номера показывают порядок разделов на пути.',
                'Unit numbers follow the learning path.'
              )}
            </Text>
          ) : null}
          {part.topics.map((topic) => (
            <TopicCard
              key={topic.id}
              {...{ topic, lang, selected, onSelect, onGuide }}
              open={open === topic.id}
              onPress={() => setOpen(open === topic.id ? undefined : topic.id)}
            />
          ))}
        </View>
        <View style={{ gap: 10 }}>
          <Text accessibilityRole="header" style={s.name}>
            {tr('Весь курс', 'The whole course')}
          </Text>
          <Text style={s.small}>
            {tr(
              `${whole.topics} тем, ${whole.units} разделов и ${long(whole.lessons)} уроков. По разделу в день – примерно ${months} месяцев.`,
              `${whole.topics} topics, ${whole.units} units and ${long(whole.lessons)} lessons. About ${months} months at a unit a day.`
            )}
          </Text>
          <Mosaic parts={parts} />
          <View style={ui.legend}>
            {legend.map(([state, text]) => (
              <View key={state} style={ui.entry}>
                <View style={[ui.square, { backgroundColor: colors[state] }]} />
                <Text style={s.small}>{text}</Text>
              </View>
            ))}
          </View>
        </View>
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
              .sort((a, b) => a.n - b.n)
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
  selected,
  onSelect,
  onPress,
  onGuide,
}: {
  topic: AtlasTopic;
  lang: Lang;
  open: boolean;
  selected: string;
  onSelect: (id: string) => void;
  onPress: () => void;
  onGuide: (unit: AtlasUnit) => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const { n, title, about, units, ready, exam, example } = topic;
  const heading = useRef<View>(null);
  useLayoutEffect(() => {
    // Closing a topic above this one can move the tapped heading out of sight.
    const node = heading.current as unknown as HTMLElement | null;
    if (open) node?.scrollIntoView?.({ block: 'nearest' });
  }, [open]);
  const known = units.some((u) => u.title);
  const lessons = units.flatMap((u) => u.lessons);
  const done = lessons.filter((l) => l.state === 'done').length;
  return (
    <View style={[ui.card, ready && { borderColor: c.rightLine }]}>
      <Pressable
        ref={heading}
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
              ? tr(`Пройдено ${done} из ${lessons.length}`, `${done} of ${lessons.length} done`)
              : about
                ? tr('В планах · ', 'Planned · ') + local(about, lang)
                : tr('В планах', 'Planned')}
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
            units.map((unit) => {
              const selectedUnit = selected === unit.id;
              const here = unit.lessons.some((l) => l.state === 'now');
              const name = local(unit.title!, lang);
              return (
                <View key={unit.id} style={[ui.unit, selectedUnit && ui.selected]}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedUnit }}
                    accessibilityLabel={tr('Раздел ', 'Unit ') + unit.n + ' · ' + name}
                    onPress={() => (unit.unit ? onSelect(unit.id) : onGuide(unit))}
                    style={({ pressed }) => [ui.pick, pressed && { opacity: 0.65 }]}
                  >
                    <Text style={[ui.digit, ui.order]}>{unit.n}</Text>
                    <View style={ui.grow}>
                      {here ? <Text style={s.link}>{tr('Мой урок', 'My lesson')}</Text> : null}
                      <Text style={s.text}>{name}</Text>
                      {!ready && unit.grammar ? (
                        <Text style={s.small}>
                          <Polish text={local(unit.grammar, lang)} />
                        </Text>
                      ) : null}
                      {ready ? <Signs unit={unit} /> : null}
                    </View>
                  </Pressable>
                  {unit.unit ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={tr('О разделе · ', 'About this unit · ') + name}
                      onPress={() => onGuide(unit)}
                      style={({ pressed }) => [ui.info, pressed && { opacity: 0.65 }]}
                    >
                      <Ionicons
                        accessible={false}
                        name="information-circle-outline"
                        size={23}
                        color={c.main}
                      />
                    </Pressable>
                  ) : null}
                </View>
              );
            })
          ) : (
            <Text style={s.small}>
              {tr(
                '5 разделов, 30 уроков. Подробности распишем перед началом модуля.',
                '5 units, 30 lessons. The details are written before the module begins.'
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
      const color = state === 'done' ? c.goldInk : state === 'now' ? c.mainInk : c[ink];
      const body = state === 'done' ? c.gold : state === 'now' ? c.main : c[ground];
      return (
        <View key={i} style={[ui.sign, { backgroundColor: body }]}>
          <Sign name={sign} size={15} color={color} />
        </View>
      );
    })}
  </View>
);

const ui = StyleSheet.create({
  title: { paddingLeft: 14, paddingRight: 68, paddingTop: 20, paddingBottom: 14, minHeight: 68 },
  wideTitle: { paddingLeft: 26, paddingTop: 26, paddingBottom: 20 },
  page: { gap: 16, paddingHorizontal: 14, paddingBottom: 30 },
  widePage: { gap: 20, paddingHorizontal: 26, paddingBottom: 32 },
  parts: { flexDirection: 'row', gap: 3, borderRadius: 16, padding: 4, backgroundColor: c.soft },
  part: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 40,
    borderRadius: 12,
  },
  chosen: { backgroundColor: c.main },
  partText: { fontWeight: '800', color: c.muted, fontSize: 14 },
  onChosen: { color: c.mainInk },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 4 },
  entry: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  square: { width: 13, height: 13, borderRadius: 4 },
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
  unit: { flexDirection: 'row', alignItems: 'center', borderRadius: 14 },
  pick: { flex: 1, flexDirection: 'row', gap: 6, paddingVertical: 10 },
  selected: { backgroundColor: c.right },
  info: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  order: { width: 30, textAlign: 'center', paddingTop: 2 },
  signs: { flexDirection: 'row', gap: 4, marginTop: 6 },
  sign: {
    width: 25,
    height: 25,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
