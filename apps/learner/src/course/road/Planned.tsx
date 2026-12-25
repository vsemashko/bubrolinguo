import React, { useMemo, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { s } from '../../concert/design';
import { local, type Lang } from '../../concert/schema';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import type { AtlasTopic, AtlasUnit } from '../atlas.ts';
import { useNear } from '../onstage';
import { Sign } from '../Signs';
import { Verge } from './Beside';
import { Gate } from './Gate';
import { flat, Land, type Reach } from './Land';
import { Tape } from './Paper';
import { look, margins, sketch, type Side } from './road.ts';
import { RoadLine } from './RoadLine';
import type { Scroller } from './scrolling';

/** The place of a lesson, drawn on the road with chalk. */
const CHALK = 36;

/**
 * A topic that is still being built. The road is there already, the places of its lessons are marked
 * on it, and signs tell what will stand here. It is light, for there are many of them.
 */
export function Planned({
  topic,
  number,
  place,
  lang,
  width,
  reach,
  winter,
  under,
  scroller,
  onGuide,
  onAtlas,
}: {
  topic: AtlasTopic;
  number: number;
  /** How many units are before it on the whole road. */
  place: number;
  lang: Lang;
  width: number;
  reach: Reach;
  winter: boolean;
  /** How far its ground goes on under what comes next. */
  under: number;
  /** The page it is on. It takes its place there, and is drawn when somebody comes near. */
  scroller: Scroller;
  onGuide: (unit: AtlasUnit) => void;
  onAtlas: () => void;
}) {
  const street = useRef<View>(null);
  const far = !useNear(street, scroller, false);
  const ways = useMemo(
    () => topic.units.map((_, i) => sketch(width, ((place + i) % 2 ? -1 : 1) as Side)),
    [topic.units, place, width]
  );
  const hills = useMemo(
    () =>
      ways.map(({ height }, i) => ({
        x: width * (i % 2 ? 0.28 : 0.72),
        y: 30 + i * height,
        side: (i % 2 ? 1 : -1) as Side,
        fall: 20,
      })),
    [ways, width]
  );
  const beyond = useMemo(
    () =>
      ways.map(({ height }, i) => margins([{ y: height * 0.3 }], reach.strips, (place + i) * 4)),
    [ways, reach, place]
  );
  return (
    <View style={flat}>
      <Gate
        {...{ lang, reach, width, winter, number, under }}
        title={local(topic.title, lang)}
        planned
        onPress={onAtlas}
      />
      <View ref={street} style={flat}>
        {far ? null : <Land {...{ reach, winter, hills }} column={width} top={0} bottom={-under} />}
        {topic.units.map((unit, i) => {
          const { height, line, stones, room } = ways[i];
          const right = (place + i) % 2 === 0;
          return (
            <View
              key={unit.id}
              style={[
                ui.way,
                {
                  height,
                  marginLeft: -reach.left,
                  marginRight: reach.left + width - reach.width,
                  paddingLeft: reach.left,
                },
              ]}
            >
              {far ? null : (
                <View style={{ width, height }}>
                  <Verge far={beyond[i]} {...{ width, winter, height }} />
                  <RoadLine line={line} width={width} bare />
                  {stones.map(({ x, y }, j) => {
                    const { sign } = look(unit.lessons[j].kind, j === stones.length - 1);
                    return (
                      <View key={j} style={[ui.chalk, { left: x - CHALK / 2, top: y - CHALK / 2 }]}>
                        <Sign name={sign} size={19} color={c.trail} />
                      </View>
                    );
                  })}
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => onGuide(unit)}
                    style={({ pressed }) => [
                      ui.sign,
                      { width: Math.min(room, 330) },
                      right ? { right: width - room } : { left: width - room },
                      pressed && { transform: [{ translateY: 2 }] },
                    ]}
                  >
                    <Tape />
                    <View style={ui.words}>
                      <Text style={s.tag}>
                        {lang === 'ru' ? `Раздел ${unit.n} · строится` : `Unit ${unit.n} · to come`}
                      </Text>
                      <Text style={s.name}>{unit.title ? local(unit.title, lang) : ''}</Text>
                      <Text style={s.small}>{unit.example}</Text>
                    </View>
                  </Pressable>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  // The browser does not draw what is out of sight.
  way: web({ contentVisibility: 'auto' }),
  chalk: {
    position: 'absolute',
    width: CHALK,
    height: CHALK,
    borderRadius: CHALK / 2,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: c.trail,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.75,
  },
  sign: {
    position: 'absolute',
    top: 62,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: c.outline,
    overflow: 'hidden',
    backgroundColor: c.card,
  },
  words: { gap: 4, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 13 },
});
