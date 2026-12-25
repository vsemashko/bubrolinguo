import React, { useCallback, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { foot, roof } from '../../../../../assets/scenery/roofs.mjs';
import { s } from '../../concert/design';
import type { MascotId } from '../../mascots/assignment';
import { Mascot } from '../../mascots/Mascot';
import { Place } from '../../mascots/Place';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Alive } from './Alive';
import { Drawn } from './Drawn';
import { useAway } from './scrolling';
import { Sign } from '../Signs';

/** The roof is a part of the house, and what stands on it reaches into the gap above. */
const ROOF = 40;
/** So much room is over it for a mast with its light, or for smoke. */
const SKY = 84;
export const homeHeight = (wide: boolean) => ROOF + (wide ? 188 : 162);
/** The road ends just under the snow of the roof, because one can look through a roof far ahead. */
export const gapUnder = (winter: boolean) => (winter ? 4 : 0);

/**
 * A unit begins at the house of its host. Through the window one sees the room, and beside the host
 * stands what the unit is about.
 */
export function Home({
  host,
  tag,
  doneLabel,
  title,
  goal,
  state,
  width,
  wide,
  winter,
  reduced,
  about,
  onPress,
}: {
  host: MascotId;
  tag: string;
  /** What the ribbon says to those who cannot see it. */
  doneLabel: string;
  title: string;
  goal: string;
  /** Behind the learner, where they are now, or still ahead. */
  state: 'done' | 'now' | 'ahead';
  width: number;
  wide: boolean;
  winter: boolean;
  reduced?: boolean;
  /** What a press shows, in words. */
  about: string;
  onPress: () => void;
}) {
  const top = useCallback(
    (scope: string) => roof(host, width, scope, { winter }),
    [host, width, winter]
  );
  const base = useCallback((scope: string) => foot(width, scope, { winter }), [width, winter]);
  const room = useRef<View>(null);
  const away = useAway(room);
  const high = homeHeight(wide) - ROOF;
  const here = state === 'now';
  const presenter = { id: host, reduced: here ? reduced : true };
  const size = high * 1.02;
  const info = (
    <Ionicons accessible={false} name="information-circle-outline" size={20} color={c.muted} />
  );
  return (
    <View style={s.body}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[tag, title, about].join(' · ')}
        onPress={onPress}
        style={[ui.window, { height: high }]}
      >
        <View ref={room} style={[ui.room, wide && ui.wideRoom]}>
          <Place id={host} moving={here && !away && reduced === false} />
        </View>
        <View style={ui.light} />
        <View style={[ui.host, wide && ui.wideHost, { width: size, height: size }]}>
          {here ? (
            <Alive presenter={presenter} size={size} />
          ) : (
            <Mascot
              presenter={presenter}
              size={size}
              reaction={state === 'done' ? 'welcome' : 'idle'}
            />
          )}
        </View>
        {state === 'ahead' ? <View style={ui.veil} /> : null}
        <View style={[ui.words, wide && ui.wideWords]}>
          {state === 'done' ? (
            <View style={[ui.ribbon, wide ? ui.wideRibbon : ui.narrowRibbon]}>
              <Sign name="check" size={16} color={c.goldInk} />
              <Text
                accessibilityLabel={tag + ' · ' + doneLabel}
                style={[s.tag, { color: c.goldInk }]}
              >
                {tag}
              </Text>
            </View>
          ) : (
            <View style={ui.about}>
              <Text style={s.tag}>{tag}</Text>
              {wide ? null : info}
            </View>
          )}
          <Text accessibilityRole="header" style={[s.title, wide && ui.wideTitle]}>
            {title}
          </Text>
          <Text style={[s.small, wide && s.text]}>{goal}</Text>
          {/* On a phone there is only room for a sign. */}
          {wide ? (
            <View style={ui.about}>
              <Text style={s.link}>{about}</Text>
              <Ionicons accessible={false} name="chevron-forward" size={15} color={c.main} />
            </View>
          ) : state === 'done' ? (
            <View style={ui.corner}>{info}</View>
          ) : null}
        </View>
      </Pressable>
      <View style={ui.foot}>
        <Drawn art={base} width={width} height={1} />
      </View>
      <View style={[ui.roof, { width: width + 16 }, state === 'ahead' && { opacity: 0.55 }]}>
        <Drawn
          art={top}
          box={`0 ${-SKY} ${width + 16} ${SKY + 44}`}
          width={width + 16}
          height={SKY + 44}
        />
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  window: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    backgroundColor: c.card,
  },
  // The room is a square, and the middle of it, where its owner stands, is on the right.
  room: { position: 'absolute', left: '16%', width: '122%', aspectRatio: 1, bottom: -38 },
  wideRoom: { left: '35%', width: '84%', bottom: -48 },
  host: { position: 'absolute', right: -18, bottom: 0 },
  wideHost: { right: 16 },
  veil: { ...StyleSheet.absoluteFillObject, backgroundColor: c.page, opacity: 0.5 },
  // The words stand on a clear ground, and the room begins behind the host.
  light: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: c.card,
    ...web({
      maskImage: 'linear-gradient(to right, #000 42%, rgba(0,0,0,0.8) 58%, transparent 78%)',
    }),
  },
  words: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '59%',
    paddingLeft: 18,
    paddingTop: 4,
    justifyContent: 'center',
    gap: 5,
    ...web({ textWrap: 'balance' }),
  },
  wideWords: { width: '58%', paddingLeft: 28, gap: 8 },
  about: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  // Beside the ribbon.
  corner: { position: 'absolute', right: 6, top: 12 },
  wideTitle: { fontSize: 32, lineHeight: 39 },
  ribbon: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 7,
    paddingVertical: 5,
    paddingRight: 22,
    backgroundColor: c.gold,
    ...web({ clipPath: 'polygon(0 0, 100% 0, calc(100% - 11px) 50%, 100% 100%, 0 100%)' }),
  },
  // It is folded round the edge of the house.
  narrowRibbon: { marginLeft: -18, paddingLeft: 14 },
  wideRibbon: { marginLeft: -28, paddingLeft: 24 },
  foot: { position: 'absolute', left: 0, bottom: -1 },
  // The browser cuts it at its edges.
  roof: {
    position: 'absolute',
    left: -8,
    top: -SKY,
    height: SKY + 44,
    ...web({ contentVisibility: 'auto' }),
  },
});
