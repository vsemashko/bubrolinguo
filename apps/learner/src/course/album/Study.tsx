import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { Lang } from '../../concert/schema';
import { motion } from '../../ui/motion';
import { c } from '../../ui/paint';
import { Text } from '../../ui/Text';

type Props = {
  /** The basic form of the word. */
  name: string;
  /** It is among the words to learn. */
  on: boolean;
  lang: Lang;
  onChange: (on: boolean) => void;
};
const labelOf = ({ name, on, lang }: Pick<Props, 'name' | 'on' | 'lang'>) => {
  if (lang === 'ru') return (on ? 'Не учить: ' : 'Учить: ') + name;
  return (on ? 'Stop learning ' : 'Learn ') + name;
};

/** A round key on the corner of a picture: a plus, and a tick once the word is being learned. */
export const StudyMark = ({ onChange, ...props }: Props) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={labelOf(props)}
    onPress={() => onChange(!props.on)}
    style={ui.reach}
  >
    {({ pressed }) => (
      <View
        style={[
          ui.mark,
          motion.key,
          props.on && ui.chosen,
          pressed && { transform: [{ scale: 0.86 }] },
        ]}
      >
        <Ionicons
          accessible={false}
          name={props.on ? 'checkmark' : 'add'}
          size={props.on ? 19 : 23}
          color={props.on ? c.mainInk : c.ink}
        />
      </View>
    )}
  </Pressable>
);

/** The same choice in words, on the page of a word. */
export const StudyKey = ({ onChange, ...props }: Props) => {
  const { on, lang } = props;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={labelOf(props)}
      onPress={() => onChange(!on)}
      style={({ pressed }) => [
        ui.key,
        motion.key,
        on && ui.learned,
        pressed && { transform: [{ scale: 0.95 }] },
      ]}
    >
      <Ionicons
        accessible={false}
        name={on ? 'checkmark' : 'add'}
        size={20}
        color={on ? c.rightInk : c.ink}
      />
      <Text style={[ui.label, on && { color: c.rightInk }]}>
        {on ? (lang === 'ru' ? 'Учу' : 'Learning') : lang === 'ru' ? 'Учить' : 'Learn'}
      </Text>
    </Pressable>
  );
};

const ui = StyleSheet.create({
  // A finger needs more room than the sign.
  reach: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  mark: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: c.card,
    boxShadow: '0 1px 5px rgba(16,32,24,0.28)',
  },
  chosen: { backgroundColor: c.main },
  key: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingLeft: 11,
    paddingRight: 15,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: c.edge,
    backgroundColor: c.card,
  },
  learned: { borderColor: c.right, backgroundColor: c.right },
  label: { fontSize: 16, lineHeight: 21, fontWeight: '700' },
});
