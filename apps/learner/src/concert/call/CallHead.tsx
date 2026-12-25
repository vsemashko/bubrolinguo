import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { c, display } from '../../ui/paint';
import { Text } from '../../ui/Text';
import { night, Round, Waves } from './call-parts';
import { clock } from './call-steps';
import type { Lang } from '../schema';

function Clock({ time }: { time: () => number }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => tick((n) => n + 1), 500);
    return () => clearInterval(timer);
  }, []);
  return (
    <View style={ui.time}>
      <View style={ui.live} />
      <Text role="timer" style={ui.clock}>
        {clock(time())}
      </Text>
    </View>
  );
}

/** Who is on the phone and for how long, the subtitles, and the way out. */
export function CallHead({
  name,
  time,
  lang,
  subtitles,
  onSubtitles,
  onHangUp,
}: {
  name: string;
  time: () => number;
  lang: Lang;
  subtitles: boolean;
  /** Without it there is no voice, and the subtitles have to stay. */
  onSubtitles?: () => void;
  onHangUp: () => void;
}) {
  const tr = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  return (
    <View style={ui.head}>
      <View style={{ flex: 1 }}>
        <Text accessibilityRole="header" numberOfLines={1} style={ui.name}>
          {name}
        </Text>
        <Clock time={time} />
      </View>
      <Round
        icon="logo-closed-captioning"
        size={44}
        label={tr('Субтитры', 'Subtitles')}
        checked={subtitles}
        tone={subtitles ? 'bright' : 'glass'}
        disabled={!onSubtitles}
        onPress={() => onSubtitles?.()}
      />
      <Round
        icon="call"
        turned
        size={44}
        tone="hang"
        label={tr('Положить трубку', 'Hang up')}
        onPress={onHangUp}
      />
    </View>
  );
}

/** The learner's own small picture. Its waves show that the microphone is open. */
export function Self({ name, speaks }: { name: string; speaks: boolean }) {
  return (
    <View style={[ui.tile, speaks && ui.speaks]}>
      <View style={ui.self}>
        {speaks ? <Waves height={30} /> : <Ionicons name="happy" size={31} color={c.bright} />}
      </View>
      <Text style={ui.you}>{name}</Text>
    </View>
  );
}

const ui = StyleSheet.create({
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 12,
    paddingHorizontal: 16,
    // The way out stays free, however long the subtitles are.
    zIndex: 1,
  },
  name: { fontSize: 22, lineHeight: 27, ...display, color: c.bright },
  time: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginTop: 3,
    marginLeft: -2,
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: night(0.5),
  },
  live: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.live },
  clock: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
    color: c.bright,
  },
  tile: {
    position: 'absolute',
    right: 16,
    top: 74,
    width: 62,
    height: 66,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    backgroundColor: night(0.72),
  },
  speaks: { borderColor: c.live, backgroundColor: c.brightInk },
  self: { height: 33, justifyContent: 'center' },
  you: { fontSize: 15, lineHeight: 18, fontWeight: '700', color: c.bright },
});
