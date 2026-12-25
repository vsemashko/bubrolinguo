import React, { memo } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { web } from '../../ui/motion';
import { c } from '../../ui/paint';
import { hasPicture, Picture } from '../../ui/Picture';
import { Text } from '../../ui/Text';
import { useTheme } from '../../ui/Theme';
import { useStory } from '../onstage';

const stages = [
  { ground: c.goldSoft, ink: c.goldText },
  { ground: c.freshSoft, ink: c.fresh },
  { ground: c.soundSoft, ink: c.soundText },
  { ground: c.wrong, ink: c.wrongInk },
  { ground: c.right, ink: c.rightInk },
];

/** React puts a drawing in anew each time it renders one, and a story would jump to its beginning. */
const Drawing = memo(Picture);

/** The picture of a word. Until somebody has drawn it, its first letter stands on the stage. */
export function WordPicture({
  name,
  live = false,
  asleep = false,
  style,
}: {
  name: string;
  /** Tells its story, again and again, with a rest in between. */
  live?: boolean;
  /** It is night there: the light is off, and the moon shines on what is behind. */
  asleep?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { theme } = useTheme();
  const drawn = hasPicture(name);
  const plays = useStory(name, live && drawn && !asleep);
  const look = asleep ? sleeps[theme] : style;
  const { ground, ink } =
    stages[[...name].reduce((n, l) => n + l.charCodeAt(0), 0) % stages.length];
  const picture = drawn ? (
    <Drawing name={name} live={plays} style={look} />
  ) : (
    <View aria-hidden style={[ui.stage, ui.middle, { backgroundColor: ground }, look]}>
      <Text style={[ui.letter, { color: ink }]}>{name[0]}</Text>
    </View>
  );
  return asleep ? <View style={[ui.stage, ui.night, style]}>{picture}</View> : picture;
}

const ui = StyleSheet.create({
  stage: { width: '100%', aspectRatio: 4 / 3 },
  middle: { alignItems: 'center', justifyContent: 'center' },
  night: { overflow: 'hidden', backgroundColor: c.night },
  sleeps: {
    height: '100%',
    borderRadius: 0,
    opacity: 0.5,
    ...web({ filter: 'saturate(0.5)' }),
  },
  dim: { opacity: 0.32 },
  letter: { fontSize: 72, lineHeight: 88, fontWeight: '800', opacity: 0.45 },
});
const sleeps = { light: ui.sleeps, dark: [ui.sleeps, ui.dim] };
