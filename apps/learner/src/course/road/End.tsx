import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { pool } from '../../../../../assets/scenery/land.mjs';
import { site, size } from '../../../../../assets/scenery/site.mjs';
import { woods } from '../../../../../assets/scenery/edge.mjs';
import { s } from '../../concert/design';
import { actors, type Lang } from '../../concert/schema';
import { Mascot } from '../../mascots/Mascot';
import { MainKey } from '../../ui/Key';
import { steps, web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Alive } from './Alive';
import { Verge } from './Beside';
import { Drawn } from './Drawn';
import { Plate } from './Gate';
import type { Reach } from './Land';
import { margins } from './road.ts';
import { Lane, LANE } from './RoadLine';

/** On a phone the building site goes from edge to edge. */
const scaleOf = (page: number) => Math.max(0.68, Math.min(0.92, page / 512));
/** How far down the road ends, from the top of the crane. */
export const groundOf = (page: number) => Math.round((size.high + 26) * scaleOf(page));

/** The road ends where the next street is being built. When all is done, there is a way on. */
export function End({
  number,
  place,
  walked,
  reach,
  width,
  lang,
  next,
  winter,
  reduced,
}: {
  /** Of the topic that comes next. */
  number: number;
  /** How many units are behind it. */
  place: number;
  walked: boolean;
  reach: Reach;
  width: number;
  lang: Lang;
  /** The best thing to do when no lesson is left. */
  next?: { label: string; open: () => void };
  winter: boolean;
  reduced?: boolean;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const scale = scaleOf(reach.width);
  const ground = groundOf(reach.width);
  const middle = width / 2;
  const figure = 238 * scale;
  const presenter = { id: actors.teodor, reduced: next ? reduced : true };
  const building = useCallback((scope: string) => site(scope, { winter }), [winter]);
  const beyond = useMemo(
    () => margins([{ y: ground + 40 }], reach.strips, place * 4),
    [ground, reach, place]
  );
  return (
    <View style={ui.end}>
      <Verge far={beyond} {...{ width, winter }} height={ground} />
      <View
        style={[
          ui.scene,
          {
            height: ground + size.low * scale,
            marginLeft: -reach.left,
            marginRight: reach.left + width - reach.width,
            paddingLeft: reach.left,
          },
        ]}
      >
        <View style={{ width }}>
          {next ? (
            <View style={[ui.at, { left: middle, top: ground }]}>
              <Drawn art={light} box="0 0 100 100" width={100 * scale} height={100 * scale} />
            </View>
          ) : null}
          <View style={[ui.at, { left: middle - LANE / 2, top: -1, height: ground + 8 }]}>
            <Lane walked={walked} />
          </View>
          <View style={[ui.at, { left: middle, top: ground }]}>
            <Drawn art={building} box="0 0 100 100" width={100 * scale} height={100 * scale} />
          </View>
          <View
            style={[
              ui.hanging,
              { left: middle - 80, top: ground - size.hook * scale },
              steps.swings,
            ]}
          >
            <Drawn art={ropes} box="0 0 72 22" width={72} height={22} />
            <Plate small winter={winter}>
              <Text style={[s.name, ui.ink]}>
                {tr('Тема ', 'Topic ')}
                {number}
              </Text>
            </Plate>
          </View>
          <View
            style={[
              ui.at,
              {
                left: middle - 152 * scale - figure / 2,
                top: ground + 16 * scale - figure * 0.935,
              },
            ]}
          >
            {next ? (
              <Alive presenter={presenter} size={figure} start={4} />
            ) : (
              <Mascot presenter={presenter} size={figure} reaction="signature" />
            )}
          </View>
        </View>
      </View>
      {next ? (
        <View style={ui.words}>
          <Text accessibilityRole="header" style={[s.title, ui.middle]}>
            {tr('Дальше строим', 'More road is on its way')}
          </Text>
          <Text style={[s.text, ui.middle]}>
            {tr(
              'Теодор уже чертит следующую улицу. А пока есть чем заняться здесь.',
              'Teodor is already drawing the next street. Meanwhile, there’s something to do here.'
            )}
          </Text>
          <MainKey onPress={next.open} style={ui.key}>
            {next.label}
          </MainKey>
        </View>
      ) : (
        <Text style={[s.small, ui.middle, { color: c.trail }]}>
          {tr('Здесь Теодор строит следующую тему.', 'Teodor is building the next topic here.')}
        </Text>
      )}
    </View>
  );
}

/** The page ends at a wood. */
export function Woods({
  reach: { left, width },
  winter,
  wide,
}: {
  reach: Reach;
  winter: boolean;
  wide: boolean;
}) {
  const scale = wide ? 1 : 0.72;
  const art = useCallback(
    (scope: string) => woods(scope, width, { winter, scale }),
    [width, winter, scale]
  );
  const high = 112 * scale;
  return (
    <View pointerEvents="none" style={[ui.woods, { left: -left, width, height: high + 11 }]}>
      <Drawn art={art} box={`0 ${-high} ${width} ${high}`} width={width} height={high} />
    </View>
  );
}

/** From the hook of the crane to both ends of the sign. */
const ropes = () =>
  '<path d="M36-3V4L8 23M36 4L64 23" fill="none" stroke="var(--sc-iron1)" stroke-width="2.4" stroke-linecap="round"/><circle cx="36" cy="3" r="3.4" fill="var(--sc-iron2)"/>';
const light = (scope: string) => pool(scope, { x: -40, y: -110, wide: 330, high: 130 });

const ui = StyleSheet.create({
  end: { gap: 14 },
  // The browser draws this and the wood only when they are in sight. They are cut at their edges.
  scene: web({ contentVisibility: 'auto' }),
  at: { position: 'absolute' },
  woods: { position: 'absolute', bottom: 0, ...web({ contentVisibility: 'auto' }) },
  hanging: { position: 'absolute', width: 160, alignItems: 'center' },
  ink: { color: c.enamelInk },
  words: { gap: 8 },
  middle: { textAlign: 'center', ...web({ textWrap: 'balance' }) },
  key: { marginTop: 8, alignSelf: 'center', width: '100%', maxWidth: 360 },
});
