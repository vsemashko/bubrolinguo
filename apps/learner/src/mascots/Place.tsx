import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { MascotId } from './assignment';
import { cast } from './cast';
import { roomColors } from './plain-room';

/** The rooms are drawn for browsers. A phone shows a plain one in the character's colour. */
export function Place({
  id,
}: {
  id: MascotId;
  moving: boolean;
  wide?: boolean;
  blurred?: boolean;
}) {
  const { wall, light, skirting, floor } = roomColors(cast[id].color);
  return (
    <View aria-hidden style={[ui.room, { backgroundColor: wall[0] }]}>
      <View style={[ui.light, { backgroundColor: light }]} />
      <View style={[ui.floor, { backgroundColor: floor[0], borderColor: skirting }]} />
    </View>
  );
}

const ui = StyleSheet.create({
  room: { ...StyleSheet.absoluteFillObject, overflow: 'hidden', alignItems: 'center' },
  light: {
    position: 'absolute',
    top: '4%',
    height: '62%',
    aspectRatio: 1,
    borderRadius: 9999,
    opacity: 0.55,
  },
  floor: { position: 'absolute', bottom: 0, width: '100%', height: '18%', borderTopWidth: 16 },
});
