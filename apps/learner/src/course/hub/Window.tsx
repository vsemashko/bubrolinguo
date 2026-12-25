import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { MascotId } from '../../mascots/assignment';
import { Mascot } from '../../mascots/Mascot';
import { Place } from '../../mascots/Place';
import { c } from '../../ui/paint';

/** A window into somebody's home. What is inside stands on the same floor. */
export function Window({
  id,
  moving = false,
  below = 6,
  style,
  children,
}: {
  id: MascotId;
  moving?: boolean;
  /** How many percent of the room are out of sight. With many, one sees faces and what is on the wall. */
  below?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  return (
    <View style={[ui.window, style]}>
      <View style={[ui.room, { marginBottom: `${-below}%` }]}>
        <Place id={id} moving={moving} />
      </View>
      {children}
    </View>
  );
}

/** Somebody at home with the phone in the hand. */
export const CallerCover = ({ id }: { id: MascotId }) => (
  <View style={[ui.window, ui.cover]}>
    <View style={[ui.room, ui.closer]}>
      <Place id={id} moving={false} />
    </View>
    <View style={ui.caller}>
      <Mascot presenter={{ id, reduced: true }} size="fill" reaction="chat" />
    </View>
  </View>
);

/** The place where somebody talks, and one or two of those who do. */
export const Cover = ({ id, cast }: { id: MascotId; cast: MascotId[] }) => (
  <Window id={id} style={ui.cover}>
    <View style={ui.cast}>
      {cast.map((who, i) => (
        <View key={who} style={[ui.one, i > 0 && ui.turned]}>
          <Mascot presenter={{ id: who, reduced: true }} size="fill" reaction="welcome" />
        </View>
      ))}
    </View>
  </Window>
);

const ui = StyleSheet.create({
  window: { overflow: 'hidden', backgroundColor: c.soft },
  // A square that is as wide as the window. A high window has no gap above.
  room: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    aspectRatio: 1,
    minHeight: '112%',
  },
  closer: { left: '-16%', right: '-16%', marginBottom: '-52%' },
  cover: { width: '100%', height: '100%', borderRadius: 14 },
  cast: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '1%',
    height: '86%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  caller: { position: 'absolute', left: '10%', right: '10%', bottom: '-34%', aspectRatio: 0.96 },
  one: { width: '54%', marginHorizontal: '-2%' },
  turned: { transform: [{ scaleX: -1 }] },
});
