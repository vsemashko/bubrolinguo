import React from 'react';
import { StyleSheet, View } from 'react-native';
import { placeColor } from './place-color';
import { roomColors } from './plain-room';
import type { PlaceId } from './sets';

/** The rooms are drawn for browsers. A phone shows a plain one in the character's colour. */
export function Place({
  id,
}: {
  id: PlaceId;
  moving: boolean;
  wide?: boolean;
  dark?: boolean;
  blurred?: boolean;
}) {
  const { wall, light, skirting, floor } = roomColors(placeColor(id));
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
