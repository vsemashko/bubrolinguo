import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Mascot, Performer } from '../mascots/Mascot';
import type { Cue } from '../mascots/show';
import { cast } from '../mascots/cast';
import { actors, type Line } from './schema';
import { green, line as border, s } from './design';

/** One line of a dialogue. A tap plays it, a tap on an underlined word translates the word. */
export function Spoken({
  line: [actor, text],
  size,
  reduced,
  talking = false,
  cue,
  start,
  onPlay,
  children,
}: {
  line: Line;
  /** Shows the moving character. Other lines get a small still portrait. */
  size?: number;
  reduced?: boolean;
  /** The line is being read aloud. */
  talking?: boolean;
  /** What the character makes of the answer. */
  cue?: Cue;
  start?: number;
  onPlay: () => void;
  children: ReactNode;
}) {
  const id = actors[actor];
  return (
    <Pressable
      style={s.row}
      accessibilityRole="button"
      accessibilityLabel={cast[id].short + ' · ' + text}
      onPress={onPlay}
    >
      {size ? (
        <Performer presenter={{ id, reduced }} {...{ size, talking, cue, start }} />
      ) : (
        <View style={[ui.face, { backgroundColor: cast[id].color }]}>
          {talking ? (
            <Performer presenter={{ id, reduced }} size={56} talking />
          ) : (
            <Mascot presenter={{ id, reduced: true }} size={56} reaction="welcome" />
          )}
        </View>
      )}
      <View style={ui.bubble}>
        <View style={s.row}>
          <Text style={[s.tag, { flex: 1 }]}>{cast[id].short}</Text>
          <Ionicons name="volume-medium" size={18} color={green} />
        </View>
        <Text style={s.name}>{children}</Text>
      </View>
    </Pressable>
  );
}

const ui = StyleSheet.create({
  face: { width: 65, height: 62, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  bubble: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: 'white',
    borderWidth: 1.5,
    borderColor: border,
    padding: 13,
    gap: 5,
  },
});
