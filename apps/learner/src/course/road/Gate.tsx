import React, { useCallback, useMemo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { cap, post, town } from '../../../../../assets/scenery/town.mjs';
import { Meter, s } from '../../concert/design';
import type { Lang } from '../../concert/schema';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Verge } from './Beside';
import { Drawn } from './Drawn';
import { gapUnder } from './Home';
import { flat, Land, type Reach } from './Land';
import { Tape } from './Paper';
import { margins } from './road.ts';
import { Lane, LANE } from './RoadLine';

/** The sky over the first part of the town, and where the ground begins under it. */
const SKY = 170;
const HORIZON = 138;

/** A sign over the road says where a part of the street begins, and how much of it is done. */
export function Gate({
  number,
  title,
  done = 0,
  total = 0,
  planned = false,
  lang,
  walked = false,
  first = false,
  under,
  reach,
  width,
  winter,
  onPress,
}: {
  number: number;
  title: string;
  done?: number;
  total?: number;
  /** It is still being built. */
  planned?: boolean;
  lang: Lang;
  walked?: boolean;
  /** The street begins here. One sees the town and the sky. */
  first?: boolean;
  /** How far its ground goes on under the next house. */
  under: number;
  reach: Reach;
  width: number;
  winter: boolean;
  /** Shows the whole course. */
  onPress: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const sky = useCallback(
    (scope: string) => town(scope, reach.width, { winter }),
    [reach.width, winter]
  );
  const pole = useCallback((scope: string) => post(scope, { winter }), [winter]);
  const hill = useMemo(() => [{ x: width / 2, y: 20, fall: 16 }], [width]);
  // The street opens with somebody on the card of the day, so nothing stands behind them.
  const beyond = useMemo(
    () => margins([{ y: 150 }], reach.strips.slice(0, 2), number * 4 + 2),
    [reach, number]
  );
  return (
    <View style={[ui.gate, flat, { paddingTop: first ? 84 : 44 }]}>
      {first ? (
        <View style={[ui.sky, { left: -reach.left }]}>
          <Drawn art={sky} width={reach.width} height={SKY} />
        </View>
      ) : null}
      <Land
        {...{ reach, winter }}
        column={width}
        top={first ? HORIZON - 20 : 60}
        bottom={-under}
        hills={hill}
      />
      <View style={ui.beyond}>
        <Verge far={beyond} {...{ width, winter }} height={1} />
      </View>
      <View
        style={[
          ui.road,
          { bottom: planned ? -1 : gapUnder(winter) },
          first ? ui.begins : ui.goesOn,
        ]}
      >
        <Lane walked={walked} />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityHint={tr('Показать весь курс', 'Show the whole course')}
        onPress={onPress}
        style={({ pressed }) => [
          { maxWidth: '100%' },
          pressed && { transform: [{ translateY: 2 }] },
        ]}
      >
        {[ui.left, ui.right].map((side, i) => (
          <View key={i} pointerEvents="none" style={[ui.post, side]}>
            <Drawn art={pole} box="0 0 28 100" width={34} height={122} />
          </View>
        ))}
        <Plate winter={winter}>
          <Text style={[s.tag, ui.ink]}>
            {tr('Тема ', 'Topic ')}
            {number}
          </Text>
          <Text accessibilityRole="header" style={[s.title, ui.ink]}>
            {title}
          </Text>
        </Plate>
        <View style={ui.hooks}>
          <View style={ui.hook} />
          <View style={ui.hook} />
        </View>
        {planned ? (
          <View style={ui.built}>
            <Tape />
            <Text style={ui.lessons}>{tr('Строится', 'Being built')}</Text>
          </View>
        ) : (
          <View style={ui.count}>
            <Meter value={done} total={total} label={tr('Пройдено уроков', 'Lessons done')} />
            <Text style={ui.lessons}>{tr(`${done} из ${total}`, `${done} of ${total}`)}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

/** Blue enamel with a white line close to its edge, as on every street sign. Snow lies on it. */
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
  gate: { alignItems: 'center', paddingBottom: 116 },
  sky: { position: 'absolute', top: -12, height: 170, overflow: 'hidden', zIndex: -1 },
  beyond: { position: 'absolute', left: 0, top: 0 },
  road: { position: 'absolute', left: '50%', marginLeft: -LANE / 2 },
  goesOn: { top: -1 },
  // The sign hides where it begins.
  begins: { top: 130 },
  post: { position: 'absolute', bottom: -52 },
  left: { left: 14 },
  right: { right: 14 },
  plate: {
    padding: 4,
    borderRadius: 14,
    backgroundColor: c.enamel,
    boxShadow: '0 8px 14px -4px rgba(16,32,48,0.35)',
  },
  smallPlate: { padding: 3, borderRadius: 10 },
  line: {
    alignItems: 'center',
    minWidth: 220,
    paddingTop: 9,
    paddingBottom: 10,
    paddingHorizontal: 24,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: c.enamelInk,
  },
  smallLine: {
    minWidth: 0,
    paddingTop: 2,
    paddingBottom: 3,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  ink: { textAlign: 'center', color: c.enamelInk },
  snow: { position: 'absolute', left: 3, right: 3, top: -8 },
  hooks: { flexDirection: 'row', justifyContent: 'space-between', width: 120, alignSelf: 'center' },
  hook: { width: 3, height: 9, backgroundColor: 'rgba(98,107,144,1)' },
  count: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: 186,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: c.enamel,
    backgroundColor: c.card,
    ...web({ boxShadow: '0 6px 12px -4px rgba(16,32,48,0.3)' }),
  },
  built: {
    alignSelf: 'center',
    width: 150,
    gap: 4,
    paddingBottom: 6,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: c.card,
    ...web({ boxShadow: '0 6px 12px -4px rgba(16,32,48,0.3)' }),
  },
  lessons: { fontSize: 15, lineHeight: 20, fontWeight: '800', textAlign: 'center' },
});
