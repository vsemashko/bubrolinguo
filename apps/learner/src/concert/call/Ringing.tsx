import React, { useEffect, useRef, useState } from 'react';
import { AppState, Platform, StyleSheet, Vibration, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { MascotId } from '../../mascots/assignment';
import { cast } from '../../mascots/cast';
import { Performer } from '../../mascots/Mascot';
import { Place } from '../../mascots/Place';
import { motion, web } from '../../ui/motion';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { Rings, Round } from './call-parts';
import { s } from '../design';
import { actors, local, type Lang, type Lesson } from '../schema';

/** One ring and the pause after it. */
const RING = 3000;

/** The caller at home, seen through a round window. There is room for the paw that waves. */
function Portrait({
  id,
  size,
  wave,
  reduced,
}: {
  id: MascotId;
  size: number;
  /** A new number starts the next wave. In between the character looks at its phone. */
  wave: number;
  reduced?: boolean;
}) {
  /** A square, `large` times the window, that has this point of its picture in the middle. */
  const square = (large: number, x: number, y: number) => ({
    position: 'absolute' as const,
    width: size * large,
    height: size * large,
    left: size * (0.5 - x * large),
    top: size * (0.5 - y * large),
  });
  const color = { backgroundColor: cast[id].color };
  return (
    <View>
      <Rings size={size} color={cast[id].color} />
      <View style={[ui.frame, color, { width: size, height: size, borderRadius: size }]}>
        <View style={square(2, 0.5, 0.42)}>
          <Place id={id} moving={false} />
        </View>
        <View style={square(1.3, 0.47, 0.38)}>
          <Performer
            presenter={{ id, reduced }}
            size={size * 1.3}
            doing="chat"
            cue={{ act: 'welcome', id: 'ring' + wave }}
          />
        </View>
      </View>
      <View style={[ui.edge, { borderRadius: size }]} />
    </View>
  );
}

/** Somebody is calling. It rings until the learner decides. */
export function Ringing({
  lesson,
  lang,
  reduced,
  height,
  flat,
  onRing,
  onAnswer,
  onLater,
}: {
  lesson: Lesson;
  lang: Lang;
  reduced?: boolean;
  /** The room there is for everything. */
  height: number;
  /** A phone that lies on its side. */
  flat: boolean;
  onRing: () => void;
  onAnswer: () => void;
  onLater: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const id = actors[lesson.actor];
  const [rings, setRings] = useState(0);
  const ring = useRef(onRing);
  useEffect(() => {
    function start() {
      if (AppState.currentState !== 'active') return;
      setRings((n) => n + 1);
      ring.current();
      if (Platform.OS === 'web') Vibration.vibrate([160, 90, 160]);
    }
    start();
    const timer = setInterval(start, RING);
    return () => {
      clearInterval(timer);
      if (Platform.OS === 'web') Vibration.cancel();
    };
  }, []);
  const size = Math.min(270, Math.round(height * (height < 640 ? 0.28 : 0.32)));
  return (
    <View style={[ui.screen, flat && ui.flat]}>
      <View style={ui.who}>
        <View style={ui.kind}>
          <Ionicons name="videocam" size={17} color={c.bright} />
          <Text style={ui.tag}>{tr('Видеозвонок', 'Video call')}</Text>
        </View>
        <Text accessibilityRole="header" style={[ui.name, flat && ui.small]}>
          {cast[id].name}
        </Text>
        <Text style={ui.goal}>{local(lesson.goal, lang)}</Text>
      </View>
      <Portrait {...{ id, size, reduced }} wave={Math.floor(rings / 3)} />
      <View style={ui.buttons}>
        <Round
          icon="call"
          turned
          tone="hang"
          size={74}
          label={tr('Позже', 'Later')}
          caption={tr('Позже', 'Later')}
          onPress={onLater}
        />
        <View style={motion.trembles}>
          <Round
            icon="videocam"
            tone="live"
            size={74}
            label={tr('Ответить', 'Answer')}
            caption={tr('Ответить', 'Answer')}
            onPress={onAnswer}
          />
        </View>
      </View>
    </View>
  );
}

const ui = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 44,
    paddingBottom: 40,
    paddingHorizontal: 28,
  },
  flat: { maxWidth: 620, paddingTop: 12, paddingBottom: 10 },
  who: { alignItems: 'center', gap: 8 },
  kind: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  tag: { ...StyleSheet.flatten(s.tag), color: c.bright },
  name: { fontSize: 36, lineHeight: 43, ...display, color: c.bright, textAlign: 'center' },
  goal: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '600',
    color: c.bright,
    textAlign: 'center',
    ...web({ textWrap: 'balance' }),
  },
  small: { fontSize: 25, lineHeight: 31 },
  frame: { overflow: 'hidden' },
  edge: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 4,
    borderColor: c.bright,
    pointerEvents: 'none',
  },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', maxWidth: 270 },
});
