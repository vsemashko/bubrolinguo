import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { c } from './paint';

export type PictureProps = {
  /** The word it shows. */
  name: string;
  /** Plays its little story. Otherwise it shows the moment that says it all. */
  live?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const hasPicture = (_name: string) => false;
export const doubles = (_name: string): readonly string[] | undefined => undefined;

/** Phones have no pictures yet. */
export const Picture = ({ style }: PictureProps) => <View style={[picture.stage, style]} />;

export const picture = StyleSheet.create({
  stage: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: c.soft,
  },
});
