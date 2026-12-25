import React, { useCallback } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { mark, signs, tab } from '../../../../assets/scenery/signs.mjs';
import type { Glyph } from '../ui/Key';
import { c } from '../ui/paint';
import { Text } from '../ui/Text';
import { Drawn } from './road/Drawn';

/** Phones show these until they can draw. */
const glyphs: Record<string, Glyph> = {
  mixed: 'chatbubble',
  story: 'book',
  grammar: 'extension-puzzle',
  words: 'layers',
  radio: 'radio',
  review: 'refresh',
  cup: 'trophy',
  speaking: 'mic',
  writing: 'pencil',
  roleplay: 'chatbubbles',
  listen: 'headset',
  call: 'videocam',
  check: 'checkmark',
  path: 'home',
  practice: 'barbell',
};

/** What a lesson is about, in two tones of one colour. */
export function Sign({ name, size, color }: { name: string; size: number; color: string }) {
  const art = useCallback(() => signs[name] ?? signs.star, [name]);
  return (
    <Drawn art={art} box="0 0 40 40" width={size} height={size} color={color}>
      <Ionicons accessible={false} name={glyphs[name] ?? 'star'} size={size} color={color} />
    </Drawn>
  );
}

export type Tab = 'path' | 'practice' | 'words';
/** The picture of a tab. */
export function TabSign({ name, size }: { name: Tab; size: number }) {
  const art = useCallback(() => tab(name), [name]);
  return (
    <Drawn art={art} box="0 0 40 40" width={size} height={size}>
      <Ionicons accessible={false} name={glyphs[name]} size={size} color={c.main} />
    </Drawn>
  );
}

const word = () => mark;
/** The name of the app, with a beaver in it. */
export const WordMark = ({ height }: { height: number }) => (
  <Drawn art={word} box="0 0 330 72" width={(height * 330) / 72} height={height} color={c.ink}>
    <Text style={{ fontSize: height * 0.62, fontWeight: '900' }}>bubrolinguo</Text>
  </Drawn>
);
