import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { s } from '../../concert/design';
import { tied } from '../../concert/finish/finish-facts';
import { actors, local, type Lang, type Lesson } from '../../concert/schema';
import { Key, toneInk } from '../../ui/Key';
import { motion } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Alive } from './Alive';
import { even } from './Aside';
import { useAway } from './scrolling';
import { Sign } from '../Signs';
import { Window } from '../hub/Window';

const HIGH = 148;

/**
 * Somebody is calling. One looks into their home as through a camera, and there is a key to answer.
 * It does not ring for ever and holds nobody up: the road goes on below it.
 */
export function Calling({
  lesson,
  tag,
  action,
  lang,
  wide,
  rings,
  reduced,
  onOpen,
}: {
  lesson: Lesson;
  /** What is going on, short enough to leave the face free, and what a press does. */
  tag: string;
  action: string;
  lang: Lang;
  /** The words stand beside the picture and not under it. */
  wide: boolean;
  /** Nobody has answered yet. */
  rings: boolean;
  reduced?: boolean;
  onOpen: () => void;
}) {
  const id = actors[lesson.actor];
  const picture = useRef<View>(null);
  const away = useAway(picture);
  const title = local(lesson.title, lang);
  return (
    <View style={[ui.card, wide && ui.row]}>
      <View ref={picture} style={wide ? ui.beside : ui.above}>
        <Window id={id} moving={!away && reduced === false} style={ui.picture}>
          <View style={[ui.caller, !wide && ui.aside]}>
            <Alive presenter={{ id, reduced }} size={HIGH * 1.02} doing="chat" />
          </View>
        </Window>
        <View style={ui.tag}>
          <View style={ui.live}>
            {rings ? <View style={[ui.light, ui.spread, motion.ring]} /> : null}
            <View style={ui.light} />
          </View>
          <Text style={s.tag}>{tag}</Text>
        </View>
      </View>
      <View style={[ui.words, wide && ui.middle]}>
        <Text accessibilityRole="header" style={s.name}>
          {title}
        </Text>
        <Text style={[s.small, even]}>{tied(local(lesson.goal, lang))}</Text>
        <Key
          tone="main"
          accessibilityLabel={[action, title, tag].join(' · ')}
          onPress={onOpen}
          style={ui.key}
        >
          <View style={rings && motion.trembles}>
            <Sign name="call" size={24} color={toneInk('main')} />
          </View>
          <Text style={ui.label}>{action}</Text>
        </Key>
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 2,
    borderColor: c.outline,
    backgroundColor: c.card,
    boxShadow: '0 10px 22px -10px rgba(16,32,48,0.35)',
  },
  row: { flexDirection: 'row' },
  above: { height: HIGH },
  beside: { width: '43%', minHeight: HIGH + 26 },
  picture: { flex: 1, margin: 5, borderRadius: 18 },
  caller: { position: 'absolute', left: 0, right: 0, bottom: -4, alignItems: 'center' },
  // The tag does not cover the head.
  aside: { left: 92 },
  tag: {
    position: 'absolute',
    left: 14,
    top: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 4,
    paddingLeft: 9,
    paddingRight: 11,
    borderRadius: 13,
    backgroundColor: c.card,
  },
  live: { width: 9, height: 9 },
  light: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 5,
    backgroundColor: c.hang,
  },
  spread: { left: -5, right: -5, top: -5, bottom: -5, borderRadius: 10 },
  words: { gap: 4, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 14 },
  middle: { flex: 1, justifyContent: 'center', paddingTop: 14, paddingLeft: 12 },
  key: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    minHeight: 50,
    marginTop: 8,
    paddingHorizontal: 18,
  },
  label: { fontSize: 18, lineHeight: 24, ...display, color: c.mainInk },
});
